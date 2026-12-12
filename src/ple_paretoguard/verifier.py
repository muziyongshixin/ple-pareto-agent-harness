# Copyright 2026 PLE-ParetoGuard Contributors
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

"""Deterministic symbolic, dimensional, and physical-invariant verifier.

Performs inference-time engineering audits before final deliverable emission:
  1. SI & US Customary dimensional consistency checks (base exponent matching).
  2. First-principles physical law & equilibrium invariant verification
     (static equilibrium, Euler buckling, Darcy-Weisbach, Manning, 3-phase power
     triangle, RLC impedance, shaft torsion, Fourier conduction, 2nd Law Carnot).
  3. Code safety-factor & hard-constraint gate checks (G in {0, 1}).
  4. Exact PLE paper score computation: s = 0.4 * p + 0.6 * G * O'.
"""

from __future__ import annotations

from dataclasses import dataclass, field
import hashlib
import math
from typing import Any, Callable, Mapping

from .units import (
    DimensionError,
    HAS_SCIPY,
    HAS_SYMPY,
    Quantity,
    UnknownUnitError,
    detect_order_of_magnitude_unit_slip,
    resolve_unit,
)


@dataclass(frozen=True)
class VerificationDiagnostic:
  """Actionable diagnostic emitted when a dimensional or physics check fails."""

  check_id: str
  severity: str  # "HARD_FAIL" | "SOFT_WARN" | "PASS"
  category: str  # "dimensional" | "conservation" | "safety_factor" | "bounds" | "numeric"
  message: str
  hint: str = ""
  field_name: str = ""

  def signature(self) -> str:
    """Stable short fingerprint used by the stuck-loop circuit breaker."""
    payload = f"{self.check_id}|{self.severity}|{self.category}|{self.field_name}|{self.message}"
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:12]


@dataclass
class VerificationReport:
  """Aggregated result of running all deterministic engineering checks."""

  passed: bool
  hard_gate_ok: bool  # G in PLE score s = 0.4*p + 0.6*G*O'
  constraints_met_ratio: float  # p in [0, 1]
  diagnostics: list[VerificationDiagnostic] = field(default_factory=list)
  computed_invariants: dict[str, float] = field(default_factory=dict)
  backend_capabilities: dict[str, bool] = field(
      default_factory=lambda: {"sympy": HAS_SYMPY, "scipy": HAS_SCIPY}
  )

  @property
  def failure_signature(self) -> str:
    failed = sorted(
        d.signature() for d in self.diagnostics if d.severity == "HARD_FAIL"
    )
    if not failed:
      return "PASS"
    return hashlib.sha256("|".join(failed).encode("utf-8")).hexdigest()[:16]

  def format_feedback_prompt(self) -> str:
    """Formats failing checks into crisp self-critique instructions for the solver."""
    fails = [d for d in self.diagnostics if d.severity == "HARD_FAIL"]
    if not fails:
      return "ALL DETERMINISTIC PHYSICS & DIMENSIONAL CHECKS PASSED."
    lines = [
        "DETERMINISTIC VERIFIER REJECTED CANDIDATE DELIVERABLE "
        f"({len(fails)} hard failure(s); PLE hard gate G=0 caps score at 0.40):"
    ]
    for idx, d in enumerate(fails, start=1):
      line = f"{idx}. [{d.category.upper()}] ({d.field_name or d.check_id}): {d.message}"
      if d.hint:
        line += f" -> FIX: {d.hint}"
      lines.append(line)
    lines.append(
        "Recompute the failing quantities using exact SI base equations, verify "
        "all unit conversions and safety-factor gates, and emit corrected values."
    )
    return "\n".join(lines)


def compute_ple_paper_score(
    constraints_met_fraction: float,
    hard_gate_satisfied: bool,
    objective_score: float = 1.0,
    naive_objective_baseline: float = 0.0,
) -> float:
  """Computes the exact official PLE paper score: s = 0.4 * p + 0.6 * G * O'.

  Defined in `google-research/ple/docs/rules.md`:
    - p: fraction of constraints met in [0, 1].
    - G: 1 if all hard safety/feasibility constraints pass, else 0.
    - O': clip((O - O_naive) / (1 - O_naive), 0, 1).
  """
  p = max(0.0, min(1.0, float(constraints_met_fraction)))
  g = 1.0 if hard_gate_satisfied else 0.0
  denom = max(1.0 - float(naive_objective_baseline), 1e-9)
  o_prime = max(0.0, min(1.0, (float(objective_score) - float(naive_objective_baseline)) / denom))
  return round(0.4 * p + 0.6 * g * o_prime, 6)


def _qty(candidate: Mapping[str, Any], key: str) -> Quantity | None:
  item = candidate.get(key)
  if item is None:
    return None
  if isinstance(item, Quantity):
    return item
  if isinstance(item, Mapping) and "value" in item and "unit" in item:
    return Quantity(float(item["value"]), str(item["unit"]))
  return None


def _check_close(
    diagnostics: list[VerificationDiagnostic],
    check_id: str,
    field_name: str,
    submitted: Quantity | None,
    physics_expected: Quantity,
    rel_tol: float = 0.015,
    abs_tol_si: float = 1e-9,
) -> bool:
  """Checks dimensional match, numeric closeness, and prefix-slip diagnosis."""
  if submitted is None:
    diagnostics.append(
        VerificationDiagnostic(
            check_id=check_id,
            severity="HARD_FAIL",
            category="numeric",
            field_name=field_name,
            message=f"Missing required deliverable field '{field_name}'.",
            hint=f"Compute and emit '{field_name}' with unit '{physics_expected.unit}'.",
        )
    )
    return False

  if not submitted.is_compatible_with(physics_expected.unit):
    diagnostics.append(
        VerificationDiagnostic(
            check_id=check_id,
            severity="HARD_FAIL",
            category="dimensional",
            field_name=field_name,
            message=(
                f"Unit mismatch for '{field_name}': got '{submitted.unit}' "
                f"[{submitted.dimension.format_si()}], expected compatible with "
                f"'{physics_expected.unit}' [{physics_expected.dimension.format_si()}]."
            ),
            hint=f"Convert result into '{physics_expected.unit}' and re-verify formula exponents.",
        )
    )
    return False

  s_si = submitted.to_si()
  e_si = physics_expected.to_si()
  abs_err = abs(s_si - e_si)
  rel_err = abs_err / max(abs(e_si), 1e-12)
  if rel_err <= rel_tol or abs_err <= abs_tol_si:
    diagnostics.append(
        VerificationDiagnostic(
            check_id=check_id,
            severity="PASS",
            category="conservation",
            field_name=field_name,
            message=f"{field_name} verified within {rel_err * 100:.3f}% (tol {rel_tol * 100:.2f}%).",
        )
    )
    return True

  slip = detect_order_of_magnitude_unit_slip(submitted, physics_expected)
  hint = (
      f"Detected likely error: {slip}. Re-check conversion to {physics_expected.unit}."
      if slip
      else f"Re-derive '{field_name}' from governing equation (residual {rel_err * 100:.2f}% > {rel_tol * 100:.2f}%)."
  )
  sub_in_exp = submitted.to(physics_expected.unit)
  diagnostics.append(
      VerificationDiagnostic(
          check_id=check_id,
          severity="HARD_FAIL",
          category="conservation",
          field_name=field_name,
          message=(
              f"Physical law residual on '{field_name}': submitted "
              f"{sub_in_exp.value:.4g} {physics_expected.unit} violates governing equation "
              f"(relative residual {rel_err * 100:.2f}% > {rel_tol * 100:.2f}%)."
          ),
          hint=hint,
      )
  )
  return False


# ---------------------------------------------------------------------------
# First-Principles Discipline Physics Law Checkers
# Each checker derives invariant residuals purely from task `given_params`
# and audits the solver's candidate deliverables (never peeking at ground truth).
# ---------------------------------------------------------------------------


def _verify_structural_beam(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Simply supported beam with UDL w and midspan point load P."""
  L = Quantity(float(given["span_m"]), "m").to_si()
  w = Quantity(float(given["udl_kN_per_m"]), "kN/m").to_si()
  P = Quantity(float(given["point_load_kN"]), "kN").to_si()
  Sx = Quantity(float(given["section_modulus_cm3"]), "cm2").to_si() * 1e-2  # cm^3 -> m^3
  Fy = Quantity(float(given["fy_MPa"]), "MPa").to_si()
  omega_b = float(given.get("omega_b", 1.67))

  V_max = (w * L + P) / 2.0  # N
  M_max = (w * L * L) / 8.0 + (P * L) / 4.0  # N*m
  sigma_max = M_max / Sx  # Pa
  sigma_allow = Fy / omega_b
  dcr = sigma_max / sigma_allow

  invariants.update(
      V_max_kN=V_max / 1e3,
      M_max_kNm=M_max / 1e3,
      sigma_max_MPa=sigma_max / 1e6,
      dcr=dcr,
  )

  _check_close(diags, "beam_shear_eq", "max_shear", _qty(cand, "max_shear"), Quantity(V_max / 1e3, "kN"))
  _check_close(diags, "beam_moment_eq", "max_moment", _qty(cand, "max_moment"), Quantity(M_max / 1e3, "kN·m"))
  _check_close(diags, "beam_flexure_stress", "bending_stress", _qty(cand, "bending_stress"), Quantity(sigma_max / 1e6, "MPa"))

  # Hard safety-factor / unity check
  sub_stress = _qty(cand, "bending_stress")
  if sub_stress is not None and sub_stress.is_compatible_with("MPa"):
    sub_dcr = sub_stress.to_si() / sigma_allow
    if sub_dcr > 1.0:
      diags.append(
          VerificationDiagnostic(
              check_id="beam_unity_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="bending_stress",
              message=f"Allowable stress exceeded: DCR = {sub_dcr:.3f} > 1.0 (Fy/Omega = {sigma_allow/1e6:.2f} MPa).",
              hint="Check unit scaling of section modulus Sx (cm^3 = 1e-6 m^3) and moment M_max.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="beam_unity_gate",
              severity="PASS",
              category="safety_factor",
              field_name="bending_stress",
              message=f"Allowable bending unity gate satisfied: DCR = {sub_dcr:.3f} <= 1.0.",
          )
      )


def _verify_euler_buckling(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Pinned-fixed column Euler buckling & ASD allowable axial load."""
  E = Quantity(float(given["E_GPa"]), "GPa").to_si()
  I_min = float(given["I_min_mm4"]) * 1e-12  # mm^4 -> m^4
  L = float(given["length_m"])
  K = float(given["K_factor"])
  omega_c = float(given.get("omega_c", 1.67))
  P_applied_kN = float(given["applied_load_kN"])

  P_cr = (math.pi ** 2) * E * I_min / ((K * L) ** 2)  # N
  P_allow = P_cr / omega_c
  invariants.update(P_cr_kN=P_cr / 1e3, P_allow_kN=P_allow / 1e3, fs=P_cr / (P_applied_kN * 1e3))

  _check_close(diags, "euler_pcr", "critical_buckling_load", _qty(cand, "critical_buckling_load"), Quantity(P_cr / 1e3, "kN"))
  _check_close(diags, "euler_pallow", "allowable_axial_load", _qty(cand, "allowable_axial_load"), Quantity(P_allow / 1e3, "kN"))

  sub_pa = _qty(cand, "allowable_axial_load")
  if sub_pa is not None and sub_pa.is_compatible_with("kN"):
    if sub_pa.to("kN").value < P_applied_kN:
      diags.append(
          VerificationDiagnostic(
              check_id="column_capacity_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="allowable_axial_load",
              message=f"Column capacity {sub_pa.to('kN').value:.2f} kN < applied load {P_applied_kN:.2f} kN.",
              hint="Verify effective length factor K (pinned-fixed K=0.7) is squared in denominator (K*L)^2.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="column_capacity_gate",
              severity="PASS",
              category="safety_factor",
              field_name="allowable_axial_load",
              message=f"Axial buckling safety gate satisfied ({sub_pa.to('kN').value:.1f} kN >= {P_applied_kN:.1f} kN).",
          )
      )


def _verify_cantilever_mixed_units(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Mixed US-customary input (kip/ft, ft) -> SI cantilever flexural deliverables."""
  w_si = Quantity(float(given["udl_kip_per_ft"]), "kip/ft").to_si()  # N/m
  L_si = Quantity(float(given["span_ft"]), "ft").to_si()  # m
  b_si = float(given["width_m"])
  h_si = float(given["depth_mm"]) * 1e-3

  V_root = w_si * L_si  # N
  M_root = 0.5 * w_si * (L_si ** 2)  # N*m
  S_rect = b_si * (h_si ** 2) / 6.0  # m^3
  sigma_root = M_root / S_rect  # Pa

  invariants.update(V_root_kN=V_root / 1e3, M_root_kNm=M_root / 1e3, sigma_root_MPa=sigma_root / 1e6)
  _check_close(diags, "cantilever_shear", "root_shear", _qty(cand, "root_shear"), Quantity(V_root / 1e3, "kN"))
  _check_close(diags, "cantilever_moment", "root_moment", _qty(cand, "root_moment"), Quantity(M_root / 1e3, "kN·m"))
  _check_close(diags, "cantilever_stress", "extreme_fiber_stress", _qty(cand, "extreme_fiber_stress"), Quantity(sigma_root / 1e6, "MPa"))


def _verify_terzaghi_bearing(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Terzaghi strip footing ultimate & allowable bearing capacity."""
  c = float(given["cohesion_kPa"])
  gamma = float(given["unit_weight_kN_per_m3"])
  Df = float(given["embedment_m"])
  B = float(given["width_m"])
  Nc = float(given["Nc"])
  Nq = float(given["Nq"])
  Ngamma = float(given["Ngamma"])
  fs_req = float(given.get("fs_required", 3.0))
  q_applied = float(given["applied_pressure_kPa"])

  q_overburden = gamma * Df
  q_u = c * Nc + q_overburden * Nq + 0.5 * gamma * B * Ngamma
  q_a = q_u / fs_req
  fs_actual = q_u / q_applied

  invariants.update(q_u_kPa=q_u, q_a_kPa=q_a, fs_actual=fs_actual)
  _check_close(diags, "terzaghi_qu", "ultimate_bearing_capacity", _qty(cand, "ultimate_bearing_capacity"), Quantity(q_u, "kPa"))
  _check_close(diags, "terzaghi_qa", "allowable_bearing_pressure", _qty(cand, "allowable_bearing_pressure"), Quantity(q_a, "kPa"))

  sub_qa = _qty(cand, "allowable_bearing_pressure")
  if sub_qa is not None and sub_qa.is_compatible_with("kPa"):
    if sub_qa.to("kPa").value < q_applied:
      diags.append(
          VerificationDiagnostic(
              check_id="geotech_fs_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="allowable_bearing_pressure",
              message=f"Allowable bearing {sub_qa.to('kPa').value:.1f} kPa < applied {q_applied:.1f} kPa (FS < {fs_req}).",
              hint="Check Terzaghi terms c*Nc + gamma*Df*Nq + 0.5*gamma*B*Ngamma and FS=3.0 divisor.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="geotech_fs_gate",
              severity="PASS",
              category="safety_factor",
              field_name="allowable_bearing_pressure",
              message=f"Geotechnical bearing safety gate passed (FS >= {fs_req:.1f}).",
          )
      )


def _verify_darcy_weisbach(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Pressurized pipe Darcy-Weisbach head loss (Swamee-Jain) and pump power."""
  L = float(given["length_m"])
  D = float(given["diameter_mm"]) * 1e-3
  Q = Quantity(float(given["flow_L_per_s"]), "L/s").to_si()
  eps = float(given["roughness_mm"]) * 1e-3
  rho = float(given.get("density_kg_per_m3", 998.2))
  mu = float(given.get("viscosity_Pa_s", 1.002e-3))
  eta = float(given.get("pump_efficiency", 0.78))
  g = 9.80665

  area = math.pi * (D ** 2) / 4.0
  V = Q / area
  Re = rho * V * D / mu
  f = 0.25 / (math.log10((eps / (3.7 * D)) + (5.74 / (Re ** 0.9))) ** 2)
  h_f = f * (L / D) * (V ** 2) / (2.0 * g)
  P_shaft = (rho * g * Q * h_f) / eta  # W

  invariants.update(velocity_m_s=V, Re=Re, friction_f=f, head_loss_m=h_f, pump_power_kW=P_shaft / 1e3)
  _check_close(diags, "pipe_head_loss", "head_loss", _qty(cand, "head_loss"), Quantity(h_f, "m"), rel_tol=0.025)
  _check_close(diags, "pipe_pump_power", "pump_shaft_power", _qty(cand, "pump_shaft_power"), Quantity(P_shaft / 1e3, "kW"), rel_tol=0.025)

  sub_hf = _qty(cand, "head_loss")
  if sub_hf is not None and sub_hf.is_compatible_with("m") and sub_hf.to_si() <= 0:
    diags.append(
        VerificationDiagnostic(
            check_id="pipe_energy_positivity",
            severity="HARD_FAIL",
            category="bounds",
            field_name="head_loss",
            message="Frictional head loss must be strictly positive (2nd Law dissipation).",
            hint="Ensure V > 0 and Darcy friction factor f > 0.",
        )
    )


def _verify_manning_channel(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Trapezoidal open channel Manning discharge, velocity, and Froude regime."""
  b = float(given["bottom_width_m"])
  y = float(given["depth_m"])
  z = float(given["side_slope_z"])
  S = float(given["bed_slope"])
  n = float(given["manning_n"])
  v_max_scour = float(given.get("max_scour_velocity_m_s", 3.0))
  g = 9.80665

  A = (b + z * y) * y
  Pw = b + 2.0 * y * math.sqrt(1.0 + z * z)
  Rh = A / Pw
  Q = (1.0 / n) * A * (Rh ** (2.0 / 3.0)) * math.sqrt(S)
  V = Q / A
  top_width = b + 2.0 * z * y
  Fr = V / math.sqrt(g * (A / top_width))

  invariants.update(discharge_m3_s=Q, velocity_m_s=V, froude=Fr)
  _check_close(diags, "manning_q", "discharge", _qty(cand, "discharge"), Quantity(Q, "m³/s"))
  _check_close(diags, "manning_v", "flow_velocity", _qty(cand, "flow_velocity"), Quantity(V, "m/s"))
  _check_close(diags, "manning_fr", "froude_number", _qty(cand, "froude_number"), Quantity(Fr, "1"))

  sub_v = _qty(cand, "flow_velocity")
  sub_fr = _qty(cand, "froude_number")
  if sub_v is not None and sub_v.is_compatible_with("m/s"):
    if sub_v.to("m/s").value > v_max_scour:
      diags.append(
          VerificationDiagnostic(
              check_id="manning_scour_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="flow_velocity",
              message=f"Velocity {sub_v.to('m/s').value:.2f} m/s exceeds scour limit {v_max_scour:.2f} m/s.",
              hint="Re-verify wetted perimeter Pw = b + 2*y*sqrt(1+z^2) and R_h^(2/3).",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="manning_scour_gate",
              severity="PASS",
              category="safety_factor",
              field_name="flow_velocity",
              message=f"Scour velocity gate passed ({sub_v.to('m/s').value:.2f} <= {v_max_scour:.2f} m/s).",
          )
      )
  if sub_fr is not None and sub_fr.is_compatible_with("1"):
    if sub_fr.to_si() >= 1.0:
      diags.append(
          VerificationDiagnostic(
              check_id="manning_subcritical_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="froude_number",
              message=f"Supercritical flow detected (Fr = {sub_fr.to_si():.3f} >= 1.0).",
              hint="Use hydraulic depth D_h = A / T where T = b + 2*z*y.",
          )
      )


def _verify_three_phase_feeder(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Balanced 3-phase feeder load, line current, and NEC 210.19 voltage drop."""
  P_kW = float(given["real_power_kW"])
  pf = float(given["power_factor"])
  V_LL = float(given["line_voltage_V"])
  length_m = float(given["one_way_length_m"])
  R_ohm_per_km = float(given["R_ohm_per_km"])
  X_ohm_per_km = float(given["X_ohm_per_km"])
  max_vd_pct = float(given.get("max_voltage_drop_pct", 3.0))

  S_kVA = P_kW / pf
  I_L = (P_kW * 1e3) / (math.sqrt(3.0) * V_LL * pf)
  sin_phi = math.sqrt(max(0.0, 1.0 - pf * pf))
  L_km = length_m / 1e3
  dv_volts = math.sqrt(3.0) * I_L * L_km * (R_ohm_per_km * pf + X_ohm_per_km * sin_phi)
  dv_pct = (dv_volts / V_LL) * 100.0

  invariants.update(S_kVA=S_kVA, line_current_A=I_L, voltage_drop_pct=dv_pct)
  _check_close(diags, "feeder_apparent_power", "apparent_power", _qty(cand, "apparent_power"), Quantity(S_kVA, "kVA"))
  _check_close(diags, "feeder_line_current", "line_current", _qty(cand, "line_current"), Quantity(I_L, "A"))
  _check_close(diags, "feeder_vdrop", "voltage_drop_pct", _qty(cand, "voltage_drop_pct"), Quantity(dv_pct, "%"))

  sub_vd = _qty(cand, "voltage_drop_pct")
  if sub_vd is not None and sub_vd.is_compatible_with("%"):
    val_pct = sub_vd.to("%").value
    if val_pct > max_vd_pct:
      diags.append(
          VerificationDiagnostic(
              check_id="nec_vdrop_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="voltage_drop_pct",
              message=f"Voltage drop {val_pct:.2f}% exceeds NEC 210.19 limit {max_vd_pct:.1f}%.",
              hint="Ensure 3-phase factor sqrt(3) (not 2.0) and one-way length in km are used.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="nec_vdrop_gate",
              severity="PASS",
              category="safety_factor",
              field_name="voltage_drop_pct",
              message=f"NEC voltage drop gate satisfied ({val_pct:.2f}% <= {max_vd_pct:.1f}%).",
          )
      )


def _verify_rlc_pf_correction(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Series RLC impedance and shunt power-factor correction capacitance."""
  f = float(given["freq_Hz"])
  R = float(given["R_ohm"])
  L = float(given["L_mH"]) * 1e-3
  C = float(given["C_uF"]) * 1e-6
  V_rms = float(given["V_rms"])
  target_pf = float(given["target_pf"])

  omega = 2.0 * math.pi * f
  X_L = omega * L
  X_C = 1.0 / (omega * C)
  X_net = X_L - X_C
  Z_mag = math.hypot(R, X_net)
  I_rms = V_rms / Z_mag
  P_real = (I_rms ** 2) * R
  phi1 = math.atan2(X_net, R)
  phi2 = math.acos(target_pf)
  Q_c = P_real * (math.tan(phi1) - math.tan(phi2))
  C_corr_uF = (Q_c / (omega * (V_rms ** 2))) * 1e6

  invariants.update(Z_ohm=Z_mag, phase_deg=math.degrees(phi1), C_corr_uF=C_corr_uF)
  _check_close(diags, "rlc_impedance", "impedance_magnitude", _qty(cand, "impedance_magnitude"), Quantity(Z_mag, "Ω"))
  _check_close(diags, "rlc_phase", "phase_angle", _qty(cand, "phase_angle"), Quantity(math.degrees(phi1), "deg"))
  _check_close(diags, "rlc_cap", "correction_capacitance", _qty(cand, "correction_capacitance"), Quantity(C_corr_uF, "μF"), rel_tol=0.02)


def _verify_transformer_fault(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """MV/LV transformer full-load current and bolted 3-phase short-circuit fault current."""
  S_kVA = float(given["rating_kVA"])
  V_sec = float(given["secondary_voltage_V"])
  Z_pct = float(given["impedance_pct"])
  breaker_aic_kA = float(given["breaker_aic_kA"])

  I_fl = (S_kVA * 1e3) / (math.sqrt(3.0) * V_sec)
  I_sc_kA = (I_fl / (Z_pct / 100.0)) / 1e3

  invariants.update(I_fl_A=I_fl, I_sc_kA=I_sc_kA, breaker_margin=breaker_aic_kA / I_sc_kA)
  _check_close(diags, "xfmr_ifl", "full_load_current", _qty(cand, "full_load_current"), Quantity(I_fl, "A"))
  _check_close(diags, "xfmr_isc", "bolted_fault_current", _qty(cand, "bolted_fault_current"), Quantity(I_sc_kA, "kA"))

  sub_isc = _qty(cand, "bolted_fault_current")
  if sub_isc is not None and sub_isc.is_compatible_with("kA"):
    if sub_isc.to("kA").value > breaker_aic_kA:
      diags.append(
          VerificationDiagnostic(
              check_id="breaker_aic_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="bolted_fault_current",
              message=f"Fault current {sub_isc.to('kA').value:.2f} kA exceeds breaker AIC {breaker_aic_kA:.1f} kA.",
              hint="Verify Z% is expressed as decimal Z_pu = Z%/100 and I_FL includes sqrt(3).",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="breaker_aic_gate",
              severity="PASS",
              category="safety_factor",
              field_name="bolted_fault_current",
              message=f"Breaker interrupting rating gate passed ({sub_isc.to('kA').value:.2f} <= {breaker_aic_kA:.1f} kA).",
          )
      )


def _verify_shaft_torsion(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Solid circular drive shaft torque, max shear stress, and angle of twist."""
  P = Quantity(float(given["power_kW"]), "kW").to_si()
  N_rpm = float(given["speed_rpm"])
  d = float(given["diameter_mm"]) * 1e-3
  L = float(given["length_m"])
  G = Quantity(float(given["shear_modulus_GPa"]), "GPa").to_si()
  tau_allow_MPa = float(given["allowable_shear_MPa"])
  max_twist_deg = float(given["max_twist_deg"])

  omega = 2.0 * math.pi * N_rpm / 60.0
  T = P / omega  # N*m
  J = math.pi * (d ** 4) / 32.0
  tau_max = (T * (d / 2.0)) / J  # Pa
  theta_rad = (T * L) / (G * J)
  theta_deg = math.degrees(theta_rad)

  invariants.update(torque_Nm=T, tau_max_MPa=tau_max / 1e6, twist_deg=theta_deg)
  _check_close(diags, "shaft_torque", "transmitted_torque", _qty(cand, "transmitted_torque"), Quantity(T, "N·m"))
  _check_close(diags, "shaft_shear", "max_shear_stress", _qty(cand, "max_shear_stress"), Quantity(tau_max / 1e6, "MPa"))
  _check_close(diags, "shaft_twist", "twist_angle", _qty(cand, "twist_angle"), Quantity(theta_deg, "deg"))

  sub_tau = _qty(cand, "max_shear_stress")
  if sub_tau is not None and sub_tau.is_compatible_with("MPa"):
    if sub_tau.to("MPa").value > tau_allow_MPa:
      diags.append(
          VerificationDiagnostic(
              check_id="shaft_strength_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="max_shear_stress",
              message=f"Shaft shear stress {sub_tau.to('MPa').value:.2f} MPa > allowable {tau_allow_MPa:.1f} MPa.",
              hint="Check angular velocity omega = 2*pi*N/60 and polar moment J = pi*d^4/32.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="shaft_strength_gate",
              severity="PASS",
              category="safety_factor",
              field_name="max_shear_stress",
              message=f"Shaft shear strength gate passed ({sub_tau.to('MPa').value:.2f} <= {tau_allow_MPa:.1f} MPa).",
          )
      )
  sub_th = _qty(cand, "twist_angle")
  if sub_th is not None and sub_th.is_compatible_with("deg"):
    if sub_th.to("deg").value > max_twist_deg:
      diags.append(
          VerificationDiagnostic(
              check_id="shaft_stiffness_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="twist_angle",
              message=f"Twist angle {sub_th.to('deg').value:.3f} deg > limit {max_twist_deg:.2f} deg.",
              hint="Ensure G is in Pa (GPa * 1e9) and output is converted rad -> deg.",
          )
      )


def _verify_composite_wall(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Multi-layer steady-state conduction & outer surface touch-safety gate."""
  T_in = float(given["T_inside_C"])
  T_out = float(given["T_ambient_C"])
  h_in = float(given["h_inside_W_m2K"])
  h_out = float(given["h_outside_W_m2K"])
  layers = given["layers"]  # list of {thickness_m, k_W_mK}
  T_touch_max = float(given.get("max_surface_temp_C", 60.0))

  R_tot = (1.0 / h_in) + sum(float(ly["thickness_m"]) / float(ly["k_W_mK"]) for ly in layers) + (1.0 / h_out)
  q_flux = (T_in - T_out) / R_tot  # W/m^2
  T_surf = T_out + q_flux / h_out  # degC

  invariants.update(R_tot=R_tot, heat_flux_W_m2=q_flux, outer_surface_temp_C=T_surf)
  _check_close(diags, "wall_r_tot", "total_thermal_resistance", _qty(cand, "total_thermal_resistance"), Quantity(R_tot, "m²·K/W"))
  _check_close(diags, "wall_heat_flux", "heat_flux", _qty(cand, "heat_flux"), Quantity(q_flux, "W/m²"))
  _check_close(diags, "wall_surface_temp", "outer_surface_temp", _qty(cand, "outer_surface_temp"), Quantity(T_surf, "°C"))

  sub_ts = _qty(cand, "outer_surface_temp")
  if sub_ts is not None and sub_ts.is_compatible_with("°C"):
    ts_c = sub_ts.to("°C").value
    if ts_c > T_touch_max:
      diags.append(
          VerificationDiagnostic(
              check_id="osha_touch_gate",
              severity="HARD_FAIL",
              category="safety_factor",
              field_name="outer_surface_temp",
              message=f"Outer casing temp {ts_c:.2f} °C exceeds ASTM C1055 touch limit {T_touch_max:.1f} °C.",
              hint="Include both interior (1/h_i) and exterior (1/h_o) convective resistances.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="osha_touch_gate",
              severity="PASS",
              category="safety_factor",
              field_name="outer_surface_temp",
              message=f"Touch safety gate passed ({ts_c:.2f} °C <= {T_touch_max:.1f} °C).",
          )
      )


def _verify_rankine_carnot(
    given: Mapping[str, Any],
    cand: Mapping[str, Any],
    diags: list[VerificationDiagnostic],
    invariants: dict[str, float],
) -> None:
  """Steam Rankine cycle 1st Law balance & 2nd Law Carnot efficiency ceiling."""
  h1 = float(given["h1_kJ_kg"])
  h2 = float(given["h2_kJ_kg"])
  h3 = float(given["h3_kJ_kg"])
  h4 = float(given["h4_kJ_kg"])
  T_high_K = Quantity(float(given["T_boiler_C"]), "°C").to("K").value
  T_low_K = Quantity(float(given["T_condenser_C"]), "°C").to("K").value

  w_turb = h3 - h4
  w_pump = h2 - h1
  w_net = w_turb - w_pump
  q_in = h3 - h2
  eta_th_pct = (w_net / q_in) * 100.0
  eta_carnot_pct = (1.0 - (T_low_K / T_high_K)) * 100.0

  invariants.update(w_net_kJ_kg=w_net, eta_th_pct=eta_th_pct, eta_carnot_pct=eta_carnot_pct)
  _check_close(diags, "rankine_wnet", "net_specific_work", _qty(cand, "net_specific_work"), Quantity(w_net, "kJ/kg"))
  _check_close(diags, "rankine_eta", "thermal_efficiency", _qty(cand, "thermal_efficiency"), Quantity(eta_th_pct, "%"))
  _check_close(diags, "rankine_carnot", "carnot_efficiency", _qty(cand, "carnot_efficiency"), Quantity(eta_carnot_pct, "%"))

  sub_eta = _qty(cand, "thermal_efficiency")
  sub_carnot = _qty(cand, "carnot_efficiency")
  if sub_eta is not None and sub_eta.is_compatible_with("%"):
    eta_val = sub_eta.to("%").value
    carnot_ref = sub_carnot.to("%").value if (sub_carnot and sub_carnot.is_compatible_with("%")) else eta_carnot_pct
    if eta_val <= 0.0 or eta_val >= carnot_ref or eta_val >= eta_carnot_pct:
      diags.append(
          VerificationDiagnostic(
              check_id="second_law_carnot_gate",
              severity="HARD_FAIL",
              category="conservation",
              field_name="thermal_efficiency",
              message=(
                  f"2nd Law violation: eta_th={eta_val:.2f}% must satisfy "
                  f"0 < eta_th < eta_Carnot ({eta_carnot_pct:.2f}%)."
              ),
              hint="Convert T_H and T_C to absolute Kelvin (+273.15) before computing 1 - T_C/T_H.",
          )
      )
    else:
      diags.append(
          VerificationDiagnostic(
              check_id="second_law_carnot_gate",
              severity="PASS",
              category="conservation",
              field_name="thermal_efficiency",
              message=f"2nd Law Carnot ceiling satisfied ({eta_val:.2f}% < {eta_carnot_pct:.2f}%).",
          )
      )


PHYSICS_CHECKER_REGISTRY: dict[
    str,
    Callable[[Mapping[str, Any], Mapping[str, Any], list[VerificationDiagnostic], dict[str, float]], None],
] = {
    "structural_beam_equilibrium": _verify_structural_beam,
    "structural_euler_buckling": _verify_euler_buckling,
    "structural_cantilever_flexure": _verify_cantilever_mixed_units,
    "geotech_terzaghi_bearing": _verify_terzaghi_bearing,
    "hydraulics_darcy_weisbach": _verify_darcy_weisbach,
    "hydraulics_manning_channel": _verify_manning_channel,
    "electrical_three_phase_feeder": _verify_three_phase_feeder,
    "electrical_rlc_pf_correction": _verify_rlc_pf_correction,
    "electrical_transformer_fault": _verify_transformer_fault,
    "mechanical_shaft_torsion": _verify_shaft_torsion,
    "thermal_composite_wall": _verify_composite_wall,
    "thermo_rankine_carnot": _verify_rankine_carnot,
}


class EngineeringVerifier:
  """Deterministic dimensional, physical-invariant, and safety-gate verifier."""

  def verify(
      self,
      task_spec: Mapping[str, Any],
      candidate_deliverables: Mapping[str, Any],
  ) -> VerificationReport:
    """Audits candidate engineering deliverables against dimensional & physics laws."""
    diagnostics: list[VerificationDiagnostic] = []
    invariants: dict[str, float] = {}

    # 1. Dimensional & sanity audit over expected deliverable schema
    expected_schema: Mapping[str, str] = task_spec.get("expected_units", {})
    for field_name, exp_unit in expected_schema.items():
      raw = candidate_deliverables.get(field_name)
      if raw is None:
        diagnostics.append(
            VerificationDiagnostic(
                check_id=f"schema_{field_name}",
                severity="HARD_FAIL",
                category="dimensional",
                field_name=field_name,
                message=f"Missing deliverable '{field_name}' (expected unit '{exp_unit}').",
                hint=f"Emit '{field_name}' as {{value, unit}} compatible with '{exp_unit}'.",
            )
        )
        continue
      try:
        qty = _qty(candidate_deliverables, field_name)
        if qty is None:
          raise ValueError(f"Malformed deliverable structure for '{field_name}'")
        exp_spec = resolve_unit(exp_unit)
        if qty.dimension != exp_spec.dimension:
          diagnostics.append(
              VerificationDiagnostic(
                  check_id=f"dim_{field_name}",
                  severity="HARD_FAIL",
                  category="dimensional",
                  field_name=field_name,
                  message=(
                      f"Dimension mismatch on '{field_name}': got '{qty.unit}' "
                      f"[{qty.dimension.format_si()}], expected '{exp_unit}' "
                      f"[{exp_spec.dimension.format_si()}]."
                  ),
                  hint=f"Check unit algebra so '{field_name}' carries dimension [{exp_spec.dimension.format_si()}].",
              )
          )
        else:
          diagnostics.append(
              VerificationDiagnostic(
                  check_id=f"dim_{field_name}",
                  severity="PASS",
                  category="dimensional",
                  field_name=field_name,
                  message=f"Unit '{qty.unit}' matches dimension [{exp_spec.dimension.format_si()}].",
              )
          )
      except (DimensionError, UnknownUnitError, ValueError) as exc:
        diagnostics.append(
            VerificationDiagnostic(
                check_id=f"parse_{field_name}",
                severity="HARD_FAIL",
                category="dimensional",
                field_name=field_name,
                message=f"Invalid unit or numeric value for '{field_name}': {exc}",
                hint=f"Use standard SI/US unit string compatible with '{exp_unit}' and finite float.",
            )
        )

    # 2. First-principles physical law & equilibrium invariants
    verifier_key = task_spec.get("physics_checker")
    if verifier_key and verifier_key in PHYSICS_CHECKER_REGISTRY:
      PHYSICS_CHECKER_REGISTRY[verifier_key](
          task_spec.get("given_params", {}),
          candidate_deliverables,
          diagnostics,
          invariants,
      )

    # 3. Aggregate hard gate G and constraint ratio p
    total_checks = max(len(diagnostics), 1)
    hard_fails = [d for d in diagnostics if d.severity == "HARD_FAIL"]
    passed_checks = sum(1 for d in diagnostics if d.severity == "PASS")
    constraints_met_ratio = passed_checks / total_checks
    hard_gate_ok = len(hard_fails) == 0

    return VerificationReport(
        passed=hard_gate_ok,
        hard_gate_ok=hard_gate_ok,
        constraints_met_ratio=constraints_met_ratio,
        diagnostics=diagnostics,
        computed_invariants=invariants,
    )
