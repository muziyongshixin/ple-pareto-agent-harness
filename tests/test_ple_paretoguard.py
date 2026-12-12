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

"""Comprehensive deterministic test suite for PLE-ParetoGuard (zero API calls)."""

from __future__ import annotations

import json
import math
import pathlib
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
if str(SRC) not in sys.path:
  sys.path.insert(0, str(SRC))

from ple_paretoguard import (  # noqa: E402
    BudgetGovernor,
    DimensionError,
    DynamicTierRouter,
    EngineeringVerifier,
    FLASH_TIER,
    OFFICIAL_PLE_MODELS,
    PRO_TIER,
    ParetoGuardHarness,
    PolicyPoint,
    Quantity,
    SolverResponse,
    TraceLedger,
    UnknownUnitError,
    check_dimensional_equation,
    compute_pareto_frontier,
    compute_ple_paper_score,
    detect_order_of_magnitude_unit_slip,
    estimate_complexity,
    format_ple_usage_frame,
    pareto_dominates,
    pareto_hypervolume_2d,
    resolve_unit,
)
from ple_paretoguard.serve_protocol import (  # noqa: E402
    build_container_tools,
    mark_prompt_cache,
)

sys.path.insert(0, str(ROOT / "benchmarks"))
import run_benchmark as bench_mod  # noqa: E402


class TestDimensionalAlgebraAndUnits(unittest.TestCase):
  """Tests SI/US customary dimensional algebra, compound units, and slip detection."""

  def test_pressure_and_stress_conversions(self) -> None:
    q = Quantity(250.0, "MPa")
    self.assertAlmostEqual(q.to("kPa").value, 250_000.0, places=3)
    self.assertAlmostEqual(q.to("Pa").value, 250_000_000.0, places=1)
    # 1 ksi = 6.894757 MPa
    q_ksi = Quantity(36.0, "ksi")
    self.assertAlmostEqual(q_ksi.to("MPa").value, 248.21126, places=3)

  def test_mixed_us_si_moment_and_line_load(self) -> None:
    w = Quantity(2.4, "kip/ft")
    # 1 kip/ft = 14.593903 kN/m
    self.assertAlmostEqual(w.to("kN/m").value, 35.02537, places=3)
    m = Quantity(100.0, "kip·ft")
    self.assertAlmostEqual(m.to("kN·m").value, 135.58179, places=3)

  def test_compound_unit_parsing_and_compatibility(self) -> None:
    q = Quantity(108.1, "N/mm^2")
    self.assertTrue(q.is_compatible_with("MPa"))
    self.assertAlmostEqual(q.to("MPa").value, 108.1, places=6)
    k = Quantity(1.15, "W/m·K")
    self.assertEqual(k.dimension, resolve_unit("W/(m·K)").dimension)

  def test_affine_temperature_conversions(self) -> None:
    t_c = Quantity(520.0, "°C")
    self.assertAlmostEqual(t_c.to("K").value, 793.15, places=4)
    t_f = Quantity(212.0, "°F")
    self.assertAlmostEqual(t_f.to("°C").value, 100.0, places=4)

  def test_incompatible_dimensions_raise_dimension_error(self) -> None:
    moment = Quantity(200.0, "kN·m")
    with self.assertRaises(DimensionError):
      moment.to("MPa")
    with self.assertRaises(DimensionError):
      _ = Quantity(10.0, "kN") + Quantity(5.0, "kN·m")

  def test_unknown_unit_raises(self) -> None:
    with self.assertRaises(UnknownUnitError):
      Quantity(5.0, "furlongs_per_fortnight")

  def test_dimensional_equation_homogeneity(self) -> None:
    # Euler buckling: P_cr = pi^2 * E * I / L^2 -> Force [N]
    ok, msg = check_dimensional_equation("kN", {"GPa": 1, "m4": 1, "m": -2})
    self.assertTrue(ok, msg)
    # Wrong exponent on L -> must fail
    bad, _ = check_dimensional_equation("kN", {"GPa": 1, "m4": 1, "m": -1})
    self.assertFalse(bad)

  def test_order_of_magnitude_and_sqrt3_slip_detector(self) -> None:
    hint_1000 = detect_order_of_magnitude_unit_slip(Quantity(13070.0, "kW"), Quantity(13.07, "kW"))
    self.assertIsNotNone(hint_1000)
    self.assertIn("1000x", hint_1000 or "")

    hint_s3 = detect_order_of_magnitude_unit_slip(
        Quantity(261.79 * math.sqrt(3.0), "A"), Quantity(261.79, "A")
    )
    self.assertIsNotNone(hint_s3)
    self.assertIn("sqrt(3)", hint_s3 or "")

    hint_rad = detect_order_of_magnitude_unit_slip(
        Quantity(math.radians(39.25), "deg"), Quantity(39.25, "deg")
    )
    self.assertIsNotNone(hint_rad)
    self.assertIn("radians", hint_rad or "")


class TestEngineeringVerifierAndPLEScore(unittest.TestCase):
  """Tests deterministic physics verification across disciplines and PLE paper scoring."""

  def setUp(self) -> None:
    self.verifier = EngineeringVerifier()
    self.tasks = {t["task_id"]: t for t in bench_mod.load_tasks()}

  def test_ple_paper_score_hard_gate_cliff(self) -> None:
    # G=1, p=1, O=1 -> 1.0
    self.assertEqual(compute_ple_paper_score(1.0, True, 1.0), 1.0)
    # G=0 caps score strictly at <= 0.4 even with O=1.0
    self.assertEqual(compute_ple_paper_score(1.0, False, 1.0), 0.4)
    self.assertAlmostEqual(compute_ple_paper_score(0.75, False, 0.9), 0.3, places=6)
    # Normalized baseline O_naive = 0.5, O = 0.75 -> O' = 0.5 -> s = 0.4*1 + 0.6*1*0.5 = 0.7
    self.assertAlmostEqual(compute_ple_paper_score(1.0, True, 0.75, 0.5), 0.7, places=6)

  def test_structural_beam_passes_exact_and_rejects_wrong_unit(self) -> None:
    task = self.tasks["STR-01"]
    good = {
        "max_shear": {"value": 80.0, "unit": "kN"},
        "max_moment": {"value": 200.0, "unit": "kN·m"},
        "bending_stress": {"value": 108.108, "unit": "MPa"},
    }
    rep_ok = self.verifier.verify(task, good)
    self.assertTrue(rep_ok.passed)
    self.assertTrue(rep_ok.hard_gate_ok)

    # Wrong unit dimension (kN·m reported where MPa required)
    bad = dict(good)
    bad["bending_stress"] = {"value": 108.108, "unit": "kN·m"}
    rep_bad = self.verifier.verify(task, bad)
    self.assertFalse(rep_bad.passed)
    self.assertFalse(rep_bad.hard_gate_ok)
    self.assertIn("Unit mismatch", rep_bad.format_feedback_prompt())

  def test_carnot_second_law_violation_caught(self) -> None:
    task = self.tasks["MEC-03"]
    # Claims eta_th = 65% > eta_Carnot (59.79%) -> violates 2nd Law
    bad = {
        "net_specific_work": {"value": 1238.6, "unit": "kJ/kg"},
        "thermal_efficiency": {"value": 65.0, "unit": "%"},
        "carnot_efficiency": {"value": 59.79, "unit": "%"},
    }
    rep = self.verifier.verify(task, bad)
    self.assertFalse(rep.passed)
    self.assertTrue(any(d.check_id == "second_law_carnot_gate" and d.severity == "HARD_FAIL" for d in rep.diagnostics))

  def test_furnace_touch_safety_gate_caught(self) -> None:
    task = self.tasks["MEC-02"]
    bad = {
        "total_thermal_resistance": {"value": 2.23, "unit": "m²·K/W"},
        "heat_flux": {"value": 266.8, "unit": "W/m²"},
        "outer_surface_temp": {"value": 64.2, "unit": "°C"},
    }
    rep = self.verifier.verify(task, bad)
    self.assertFalse(rep.passed)
    self.assertTrue(any(d.check_id == "osha_touch_gate" and d.severity == "HARD_FAIL" for d in rep.diagnostics))

  def test_three_phase_nec_voltage_drop_and_sqrt3_catch(self) -> None:
    task = self.tasks["ELE-01"]
    bad = {
        "apparent_power": {"value": 217.647, "unit": "kVA"},
        "line_current": {"value": 261.787 * math.sqrt(3.0), "unit": "A"},
        "voltage_drop_pct": {"value": 3.45, "unit": "%"},
    }
    rep = self.verifier.verify(task, bad)
    self.assertFalse(rep.passed)
    self.assertTrue(any(d.check_id == "nec_vdrop_gate" and d.severity == "HARD_FAIL" for d in rep.diagnostics))
    self.assertIn("sqrt(3)", rep.format_feedback_prompt())

  def test_hydraulics_manning_scour_and_froude_gates(self) -> None:
    task = self.tasks["CIV-03"]
    bad = {
        "discharge": {"value": 15.22, "unit": "m³/s"},
        "flow_velocity": {"value": 3.4, "unit": "m/s"},
        "froude_number": {"value": 1.15, "unit": "1"},
    }
    rep = self.verifier.verify(task, bad)
    self.assertFalse(rep.passed)
    ids = {d.check_id for d in rep.diagnostics if d.severity == "HARD_FAIL"}
    self.assertIn("manning_scour_gate", ids)
    self.assertIn("manning_subcritical_gate", ids)

  def test_shaft_torsion_strength_and_stiffness_gates(self) -> None:
    task = self.tasks["MEC-01"]
    bad = {
        "transmitted_torque": {"value": 845.51, "unit": "N·m"},
        "max_shear_stress": {"value": 52.0, "unit": "MPa"},
        "twist_angle": {"value": 2.6, "unit": "deg"},
    }
    rep = self.verifier.verify(task, bad)
    self.assertFalse(rep.passed)
    ids = {d.check_id for d in rep.diagnostics if d.severity == "HARD_FAIL"}
    self.assertIn("shaft_strength_gate", ids)
    self.assertIn("shaft_stiffness_gate", ids)

  def test_darcy_weisbach_negative_head_loss_rejected(self) -> None:
    task = self.tasks["CIV-02"]
    bad = {
        "head_loss": {"value": -2.5, "unit": "m"},
        "pump_shaft_power": {"value": 13.07, "unit": "kW"},
    }
    rep = self.verifier.verify(task, bad)
    self.assertFalse(rep.passed)
    self.assertTrue(any(d.check_id == "pipe_energy_positivity" and d.severity == "HARD_FAIL" for d in rep.diagnostics))


class TestRouterBudgetAndCircuitBreaker(unittest.TestCase):
  """Tests complexity routing, escalation logic, budget governor, and stuck-loop breaker."""

  def setUp(self) -> None:
    self.tasks = {t["task_id"]: t for t in bench_mod.load_tasks()}

  def test_complexity_estimator_distinguishes_mixed_units_from_routine(self) -> None:
    routine = estimate_complexity(self.tasks["CIV-01"])
    mixed = estimate_complexity(self.tasks["STR-03"])
    self.assertTrue(mixed.mixed_unit_systems)
    self.assertFalse(routine.mixed_unit_systems)
    self.assertGreater(mixed.score, routine.score)

  def test_router_escalation_on_verifier_failure_and_budget_hold(self) -> None:
    router = DynamicTierRouter(mode="multi_model", escalation_threshold=0.58)
    esc = router.maybe_escalate(
        current_tier=FLASH_TIER,
        verifier_passed=False,
        solver_confidence=0.85,
        repeated_failure=False,
        remaining_budget_usd=0.10,
    )
    self.assertTrue(esc.escalated)
    self.assertEqual(esc.selected_tier.tier_name, "pro")

    # Insufficient budget reserve holds tier at flash
    held = router.maybe_escalate(
        current_tier=FLASH_TIER,
        verifier_passed=False,
        solver_confidence=0.85,
        repeated_failure=False,
        remaining_budget_usd=0.001,
    )
    self.assertFalse(held.escalated)
    self.assertEqual(held.selected_tier.tier_name, "flash")

  def test_budget_governor_enforces_hard_cost_ceiling(self) -> None:
    gov = BudgetGovernor(max_cost_usd=0.01, max_rounds=5)
    gov.record_usage(PRO_TIER, input_tokens=5000, output_tokens=2000)
    self.assertGreater(gov.spent_cost_usd, 0.01)
    can_go, reason = gov.can_continue(1)
    self.assertFalse(can_go)
    self.assertTrue(gov.circuit_breaker_tripped)
    self.assertIn("cost ceiling", reason.lower())

  def test_stuck_loop_circuit_breaker_halts_repeated_identical_failure(self) -> None:
    class StubAlwaysWrongBackend:
      def solve_round(self, task_spec, plan, tier, round_idx, feedback_prompt=None):
        return SolverResponse(
            deliverables={
                "max_shear": {"value": 999.0, "unit": "kN"},
                "max_moment": {"value": 999.0, "unit": "kN·m"},
                "bending_stress": {"value": 999.0, "unit": "MPa"},
            },
            confidence=0.90,
            input_tokens=2000,
            output_tokens=500,
            error_mode_tag="persistent_bug",
        )

    harness = ParetoGuardHarness(
        policy_id="test_breaker",
        router=DynamicTierRouter(mode="pro_only"),
        backend=StubAlwaysWrongBackend(),
        enable_verification_loop=True,
        max_rounds=5,
        max_cost_usd=1.0,
    )
    res = harness.run_task(self.tasks["STR-01"])
    self.assertTrue(res.circuit_breaker_tripped)
    self.assertEqual(res.rounds_executed, 2)  # Halts immediately on 2nd identical failure
    self.assertIn("Stuck-loop circuit breaker", res.circuit_breaker_reason)

  def test_pareto_frontier_and_hypervolume_math(self) -> None:
    pts = [
        PolicyPoint("cheap", "Cheap", mean_ple_score=0.55, mean_cost_usd=0.004),
        PolicyPoint("dominated", "Dominated", mean_ple_score=0.80, mean_cost_usd=0.080),
        PolicyPoint("pareto_win", "ParetoWin", mean_ple_score=1.00, mean_cost_usd=0.045),
    ]
    self.assertTrue(pareto_dominates(pts[2], pts[1]))
    self.assertFalse(pareto_dominates(pts[1], pts[2]))
    front = compute_pareto_frontier(pts)
    self.assertEqual([p.policy_id for p in front], ["cheap", "pareto_win"])
    hv = pareto_hypervolume_2d(front, ref_cost_usd=0.15, ref_score=0.0)
    self.assertGreater(hv, 0.10)


class TestPLEProtocolAndBenchmarkEndToEnd(unittest.TestCase):
  """Tests official PLE serve contract compliance and end-to-end 12-task benchmark."""

  def test_submission_yaml_matches_official_ple_spec(self) -> None:
    sub_text = (ROOT / "submission.yaml").read_text(encoding="utf-8")
    self.assertIn("name: ple-paretoguard", sub_text)
    self.assertIn("model_api: google-cloud/gemini-3.1-pro-preview", sub_text)
    self.assertIn("google-cloud/gemini-3.1-pro-preview", OFFICIAL_PLE_MODELS)
    self.assertIn("{src}/serve.py", sub_text)

  def test_usage_frame_and_claude_cache_markers(self) -> None:
    frame = format_ple_usage_frame("gemini-3.1-pro-preview", 4200, 1100, 2100)
    self.assertEqual(frame["type"], "usage")
    self.assertEqual(frame["cache_read_tokens"], 2100)

    msgs = [
        {"role": "system", "content": "sys"},
        {"role": "user", "content": "hello"},
    ]
    marked_claude = mark_prompt_cache(msgs, "claude-opus-5-5")
    self.assertIsInstance(marked_claude[0]["content"], list)
    self.assertEqual(marked_claude[0]["content"][0]["cache_control"]["type"], "ephemeral")
    marked_gemini = mark_prompt_cache(msgs, "gemini-3.1-pro-preview")
    self.assertEqual(marked_gemini[0]["content"], "sys")
    self.assertEqual(len(build_container_tools()), 3)

  def test_full_12_task_benchmark_pareto_dominance(self) -> None:
    with tempfile.TemporaryDirectory() as tmpdir:
      rep_path = pathlib.Path(tmpdir) / "report.json"
      trace_path = pathlib.Path(tmpdir) / "traces.jsonl"
      report = bench_mod.run_benchmark(report_path=rep_path, traces_path=trace_path)

      self.assertEqual(report["tasks_count"], 12)
      self.assertTrue(rep_path.exists())
      self.assertTrue(trace_path.exists())

      by_id = {p["policy_id"]: p for p in report["policies"]}
      pg = by_id["paretoguard_verified"]
      pro = by_id["naive_pro_only"]
      flash = by_id["naive_flash_only"]

      # PLE-ParetoGuard achieves 1.0000 PLE score (12/12 hard gates) and dominates Naive Pro!
      self.assertEqual(pg["pass_count"], 12)
      self.assertAlmostEqual(pg["mean_ple_score"], 1.0, places=4)
      self.assertGreater(pg["mean_ple_score"], pro["mean_ple_score"])
      self.assertGreater(pg["mean_ple_score"], flash["mean_ple_score"])
      self.assertLess(pg["mean_cost_usd"], pro["mean_cost_usd"])
      self.assertTrue(pg["on_pareto_frontier"])
      self.assertFalse(pro["on_pareto_frontier"])
      self.assertTrue(report["headline_comparisons"]["paretoguard_verified_dominates_naive_pro"])

      # Verify JSONL trace ledger is valid JSON per line
      lines = trace_path.read_text(encoding="utf-8").strip().splitlines()
      self.assertGreaterEqual(len(lines), 48)
      parsed_first = json.loads(lines[0])
      self.assertIn("task_id", parsed_first)


if __name__ == "__main__":
  unittest.main()
