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

"""Dynamic complexity estimator, multi-tier cost-aware router, and Pareto math.

Supports two execution modes:
  - ``multi_model``: routes routine engineering tasks to a fast low-cost tier
    (``google-cloud/gemini-3.8-flash``) and escalates complex, low-confidence,
    or verifier-failed tasks to a frontier tier (``google-cloud/gemini-3.1-pro-preview``).
  - ``effort_tier``: 100% compliant with PLE's single-``model_api`` gateway
    constraint (no 403 cross-model errors), dynamically routing reasoning effort
    (``low`` -> ``medium`` -> ``high``/``max``) and thinking-token budgets on one
    declared ``google-cloud/<id>`` model.
"""

from __future__ import annotations

from dataclasses import dataclass, field
import re
from typing import Any, Mapping, Sequence


@dataclass(frozen=True)
class ModelTierSpec:
  """Pricing and capability profile for a model or reasoning-effort tier."""

  tier_name: str  # "flash" | "pro" | "effort_low" | "effort_high"
  model_api: str  # Official google-cloud/<id> identifier
  model_name: str  # Bare <id> passed to API
  reasoning_effort: str  # "low" | "medium" | "high" | "max"
  input_usd_per_1m: float
  output_usd_per_1m: float
  cache_read_usd_per_1m: float
  max_output_tokens: int

  def compute_cost_usd(
      self,
      input_tokens: int,
      output_tokens: int,
      cache_read_tokens: int = 0,
  ) -> float:
    """Computes exact USD inference cost including prompt-cache read discounts."""
    billable_input = max(0, input_tokens - cache_read_tokens)
    cost = (
        (billable_input / 1_000_000.0) * self.input_usd_per_1m
        + (cache_read_tokens / 1_000_000.0) * self.cache_read_usd_per_1m
        + (output_tokens / 1_000_000.0) * self.output_usd_per_1m
    )
    return round(cost, 6)


# Official Google-sponsored PLE model tiers (from google-research/ple/docs/models.md)
OFFICIAL_PLE_MODELS: tuple[str, ...] = (
    "google-cloud/gemini-4-argon",
    "google-cloud/gemini-4-carbon",
    "google-cloud/gemini-4-neon",
    "google-cloud/gemini-4-hydrogen",
    "google-cloud/gemini-3.8-flash",
    "google-cloud/gemini-3.1-pro-preview",
    "google-cloud/claude-opus-5-5",
    "google-cloud/gpt-oss-120b",
    "google-cloud/glm-5.2",
    "google-cloud/gemma-4-26b",
    "google-cloud/llama-4-maverick",
)

FLASH_TIER = ModelTierSpec(
    tier_name="flash",
    model_api="google-cloud/gemini-3.8-flash",
    model_name="gemini-3.8-flash",
    reasoning_effort="low",
    input_usd_per_1m=0.30,
    output_usd_per_1m=1.20,
    cache_read_usd_per_1m=0.075,
    max_output_tokens=4096,
)

PRO_TIER = ModelTierSpec(
    tier_name="pro",
    model_api="google-cloud/gemini-3.1-pro-preview",
    model_name="gemini-3.1-pro-preview",
    reasoning_effort="high",
    input_usd_per_1m=2.50,
    output_usd_per_1m=15.00,
    cache_read_usd_per_1m=0.625,
    max_output_tokens=16384,
)

EFFORT_LOW_TIER = ModelTierSpec(
    tier_name="effort_low",
    model_api="google-cloud/gemini-3.1-pro-preview",
    model_name="gemini-3.1-pro-preview",
    reasoning_effort="low",
    input_usd_per_1m=2.50,
    output_usd_per_1m=15.00,
    cache_read_usd_per_1m=0.625,
    max_output_tokens=3072,
)

EFFORT_HIGH_TIER = ModelTierSpec(
    tier_name="effort_high",
    model_api="google-cloud/gemini-3.1-pro-preview",
    model_name="gemini-3.1-pro-preview",
    reasoning_effort="high",
    input_usd_per_1m=2.50,
    output_usd_per_1m=15.00,
    cache_read_usd_per_1m=0.625,
    max_output_tokens=16384,
)


@dataclass(frozen=True)
class ComplexityAssessment:
  """Interpretable 6-signal engineering complexity profile."""

  score: float  # Normalized in [0, 1]
  signals: dict[str, float]
  detected_codes: list[str]
  mixed_unit_systems: bool
  recommended_initial_tier: str
  rationale: str


@dataclass(frozen=True)
class RoutingDecision:
  """Concrete tier selection returned by DynamicTierRouter."""

  selected_tier: ModelTierSpec
  escalated: bool
  reason: str
  complexity_score: float


_CODE_STANDARD_RE = re.compile(
    r"\b(ASCE\s*7|AISC\s*360|ACI\s*318|NEC\s*\d+|ASME|ASHRAE|ASTM|OSHA|IEEE|NFPA|"
    r"Eurocode|Terzaghi|Swamee-Jain|Colebrook|Manning|Rankine|Carnot|Euler)\b",
    re.IGNORECASE,
)

_IMPERIAL_UNIT_RE = re.compile(
    r"(?:\b(?:kip/ft|kip·ft|kip|kips|lbf|psi|ksi|psf|ksf|gpm|cfs|BTU|°F|pcf)\b"
    r"|\b\d+(?:\.\d+)?\s*(?:ft|in|hp)\b)"
)

_SI_UNIT_RE = re.compile(
    r"\b(kN·m|kN/m|kN|MPa|GPa|kPa|Pa|mm|cm|m/s|m³/s|L/s|kW|kVA|kA|W/m²|W/m·K|°C|kJ/kg)\b"
)

_MULTIPHYSICS_DOMAINS: tuple[tuple[str, re.Pattern[str]], ...] = (
    ("structural", re.compile(r"\b(beam|column|buckling|bending|shear|moment|flexur|footing)\b", re.I)),
    ("geotech", re.compile(r"\b(bearing|cohesion|soil|terzaghi|embedment|overburden)\b", re.I)),
    ("hydraulics", re.compile(r"\b(darcy|reynolds|head\s+loss|pump|manning|froude|pipe|channel)\b", re.I)),
    ("electrical", re.compile(r"\b(3-phase|three-phase|impedance|phasor|fault\s+current|voltage\s+drop|capacitor|power\s+factor|transformer)\b", re.I)),
    ("mechanical", re.compile(r"\b(shaft|torsion|torque|rpm|polar\s+moment|twist)\b", re.I)),
    ("thermal", re.compile(r"\b(conduction|convection|heat\s+flux|rankine|carnot|enthalpy|boiler|condenser|thermal)\b", re.I)),
)


def estimate_complexity(
    task_spec: Mapping[str, Any],
    escalation_threshold: float = 0.58,
) -> ComplexityAssessment:
  """Estimates engineering problem complexity from prompt text & task metadata."""
  prompt = str(task_spec.get("prompt", ""))
  discipline = str(task_spec.get("discipline", "mechanical")).lower()
  expected_units = task_spec.get("expected_units", {})
  hard_constraints = task_spec.get("hard_constraints", [])

  # Signal 1: Multi-physics domain coupling
  matched_domains = [
      name for name, pat in _MULTIPHYSICS_DOMAINS if pat.search(prompt)
  ]
  coupling_score = min(1.0, max(0.0, (len(matched_domains) - 1) * 0.45 + 0.15))

  # Signal 2: Engineering codes / standards / table lookups
  detected_codes = sorted({m.group(0) for m in _CODE_STANDARD_RE.finditer(prompt)})
  code_score = min(1.0, len(detected_codes) * 0.30)

  # Signal 3: Equation / deliverable dimensionality & nonlinear couplings
  num_outputs = len(expected_units) if isinstance(expected_units, Mapping) else 1
  nonlinear_hits = len(
      re.findall(
          r"\b(iterative|swamee|colebrook|phasor|correction|composite|carnot|buckling|froude|mixed)\b",
          prompt,
          re.IGNORECASE,
      )
  )
  equation_score = min(1.0, 0.15 * num_outputs + 0.22 * nonlinear_hits)

  # Signal 4: Mixed US Customary + SI dimensional ambiguity
  has_imperial = bool(_IMPERIAL_UNIT_RE.search(prompt))
  has_si = bool(_SI_UNIT_RE.search(prompt))
  mixed_units = has_imperial and has_si
  unit_ambiguity_score = 0.95 if mixed_units else (0.35 if has_imperial else 0.15)

  # Signal 5: Hard safety-factor / code gate density (triggers PLE G=0 cliff)
  gate_count = len(hard_constraints) if isinstance(hard_constraints, Sequence) else 0
  gate_score = min(1.0, 0.25 * gate_count)

  # Signal 6: Discipline empirical complexity prior (PLE 85-task distribution)
  discipline_priors = {
      "structural": 0.50,
      "civil": 0.48,
      "electrical": 0.55,
      "mechanical": 0.52,
  }
  prior_score = discipline_priors.get(discipline, 0.50)

  weights = {
      "multi_physics_coupling": 0.20,
      "code_table_lookup": 0.16,
      "equation_density": 0.24,
      "unit_system_mixing": 0.20,
      "hard_gate_density": 0.12,
      "discipline_prior": 0.08,
  }
  signals = {
      "multi_physics_coupling": round(coupling_score, 4),
      "code_table_lookup": round(code_score, 4),
      "equation_density": round(equation_score, 4),
      "unit_system_mixing": round(unit_ambiguity_score, 4),
      "hard_gate_density": round(gate_score, 4),
      "discipline_prior": round(prior_score, 4),
  }

  weighted_score = sum(signals[k] * weights[k] for k in weights)
  score = round(max(0.0, min(1.0, weighted_score)), 4)

  rec_tier = "pro" if score >= escalation_threshold else "flash"
  rationale = (
      f"C={score:.3f} ({'>=' if score >= escalation_threshold else '<'} τ={escalation_threshold:.2f}); "
      f"domains={matched_domains or [discipline]}, codes={detected_codes or ['none']}, "
      f"mixed_units={mixed_units}, outputs={num_outputs}, hard_gates={gate_count}"
  )

  return ComplexityAssessment(
      score=score,
      signals=signals,
      detected_codes=detected_codes,
      mixed_unit_systems=mixed_units,
      recommended_initial_tier=rec_tier,
      rationale=rationale,
  )


class DynamicTierRouter:
  """Cost-aware multi-tier router optimizing PLE's accuracy-vs-cost Pareto front."""

  def __init__(
      self,
      mode: str = "multi_model",  # "multi_model" | "effort_tier" | "flash_only" | "pro_only"
      escalation_threshold: float = 0.58,
      confidence_threshold: float = 0.78,
      cheap_tier: ModelTierSpec | None = None,
      frontier_tier: ModelTierSpec | None = None,
  ) -> None:
    if mode not in ("multi_model", "effort_tier", "flash_only", "pro_only"):
      raise ValueError(f"Unsupported router mode: {mode!r}")
    self.mode = mode
    self.escalation_threshold = escalation_threshold
    self.confidence_threshold = confidence_threshold

    if mode == "effort_tier":
      self.cheap_tier = cheap_tier or EFFORT_LOW_TIER
      self.frontier_tier = frontier_tier or EFFORT_HIGH_TIER
    else:
      self.cheap_tier = cheap_tier or FLASH_TIER
      self.frontier_tier = frontier_tier or PRO_TIER

  def select_initial_tier(self, assessment: ComplexityAssessment) -> RoutingDecision:
    """Chooses the initial tier prior to first solver execution."""
    if self.mode == "flash_only":
      return RoutingDecision(
          selected_tier=self.cheap_tier,
          escalated=False,
          reason="Policy locked to cheap tier (flash_only).",
          complexity_score=assessment.score,
      )
    if self.mode == "pro_only":
      return RoutingDecision(
          selected_tier=self.frontier_tier,
          escalated=True,
          reason="Policy locked to frontier tier (pro_only).",
          complexity_score=assessment.score,
      )

    if assessment.score >= self.escalation_threshold:
      return RoutingDecision(
          selected_tier=self.frontier_tier,
          escalated=True,
          reason=(
              f"Initial complexity C={assessment.score:.3f} >= τ={self.escalation_threshold:.2f} "
              f"-> routing directly to {self.frontier_tier.tier_name} ({self.frontier_tier.model_name})."
          ),
          complexity_score=assessment.score,
      )

    return RoutingDecision(
        selected_tier=self.cheap_tier,
        escalated=False,
        reason=(
            f"Initial complexity C={assessment.score:.3f} < τ={self.escalation_threshold:.2f} "
            f"-> starting on low-cost {self.cheap_tier.tier_name} ({self.cheap_tier.model_name})."
        ),
        complexity_score=assessment.score,
    )

  def maybe_escalate(
      self,
      current_tier: ModelTierSpec,
      verifier_passed: bool,
      solver_confidence: float,
      repeated_failure: bool,
      remaining_budget_usd: float,
      min_pro_reserve_usd: float = 0.008,
  ) -> RoutingDecision:
    """Decides whether to escalate tier after verifier feedback or low confidence."""
    if self.mode in ("flash_only", "pro_only"):
      return RoutingDecision(
          selected_tier=current_tier,
          escalated=False,
          reason=f"Fixed-tier policy ({self.mode}) does not escalate.",
          complexity_score=0.0,
      )

    if current_tier.tier_name == self.frontier_tier.tier_name:
      return RoutingDecision(
          selected_tier=current_tier,
          escalated=False,
          reason="Already operating on frontier reasoning tier.",
          complexity_score=1.0,
      )

    if remaining_budget_usd < min_pro_reserve_usd:
      return RoutingDecision(
          selected_tier=current_tier,
          escalated=False,
          reason=(
              f"Budget governor held tier at {current_tier.tier_name} "
              f"(remaining ${remaining_budget_usd:.4f} < reserve ${min_pro_reserve_usd:.4f})."
          ),
          complexity_score=0.5,
      )

    if repeated_failure:
      return RoutingDecision(
          selected_tier=self.frontier_tier,
          escalated=True,
          reason=(
              "Stuck-loop circuit breaker detected repeated verifier failure signature "
              f"-> escalating to {self.frontier_tier.tier_name}."
          ),
          complexity_score=0.95,
      )

    if not verifier_passed:
      return RoutingDecision(
          selected_tier=self.frontier_tier,
          escalated=True,
          reason=(
              "Deterministic physics/dimensional verifier failed (G=0) "
              f"-> escalating to {self.frontier_tier.tier_name} with exact diagnostic."
          ),
          complexity_score=0.85,
      )

    if solver_confidence < self.confidence_threshold:
      return RoutingDecision(
          selected_tier=self.frontier_tier,
          escalated=True,
          reason=(
              f"Solver self-confidence {solver_confidence:.2f} < {self.confidence_threshold:.2f} "
              f"-> escalating to {self.frontier_tier.tier_name} for verification."
          ),
          complexity_score=0.75,
      )

    return RoutingDecision(
        selected_tier=current_tier,
        escalated=False,
        reason="Verifier passed with high confidence; staying on low-cost tier.",
        complexity_score=0.25,
    )


@dataclass(frozen=True)
class PolicyPoint:
  """Summary point in the PLE Performance-vs-Cost plane."""

  policy_id: str
  label: str
  mean_ple_score: float  # Higher is better (in [0, 1])
  mean_cost_usd: float  # Lower is better (USD per task)
  pass_rate: float = 0.0
  hard_gate_rate: float = 0.0
  stage2_eligible: bool = False  # Official Kaggle PLE threshold >= 0.138
  extra: dict[str, Any] = field(default_factory=dict)


def pareto_dominates(a: PolicyPoint, b: PolicyPoint) -> bool:
  """Returns True if policy A Pareto-dominates policy B (higher/equal score AND lower/equal cost, strictly better on at least one)."""
  no_worse = (a.mean_ple_score >= b.mean_ple_score) and (a.mean_cost_usd <= b.mean_cost_usd)
  strictly_better = (a.mean_ple_score > b.mean_ple_score) or (a.mean_cost_usd < b.mean_cost_usd)
  return no_worse and strictly_better


def compute_pareto_frontier(points: Sequence[PolicyPoint]) -> list[PolicyPoint]:
  """Computes the exact non-dominated Performance-vs-Cost Pareto frontier.

  Returns frontier points sorted by ascending cost (and ascending score).
  """
  frontier: list[PolicyPoint] = []
  for candidate in points:
    dominated = any(
        pareto_dominates(other, candidate)
        for other in points
        if other.policy_id != candidate.policy_id
    )
    if not dominated:
      frontier.append(candidate)
  return sorted(frontier, key=lambda p: (p.mean_cost_usd, -p.mean_ple_score))


def pareto_hypervolume_2d(
    frontier: Sequence[PolicyPoint],
    ref_cost_usd: float = 0.25,
    ref_score: float = 0.0,
) -> float:
  """Computes 2D hypervolume dominated by the frontier relative to (ref_cost, ref_score).

  Higher hypervolume indicates a strictly stronger Accuracy-vs-Cost tradeoff.
  """
  valid = sorted(
      [p for p in frontier if p.mean_cost_usd <= ref_cost_usd and p.mean_ple_score >= ref_score],
      key=lambda p: p.mean_cost_usd,
  )
  if not valid:
    return 0.0

  hv = 0.0
  best_score_so_far = ref_score
  for idx, pt in enumerate(valid):
    next_cost = valid[idx + 1].mean_cost_usd if idx + 1 < len(valid) else ref_cost_usd
    best_score_so_far = max(best_score_so_far, pt.mean_ple_score)
    width = max(0.0, next_cost - pt.mean_cost_usd)
    height = max(0.0, best_score_so_far - ref_score)
    hv += width * height
  return round(hv, 6)
