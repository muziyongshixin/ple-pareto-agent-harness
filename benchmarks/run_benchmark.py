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

"""Local 12-task multi-discipline PLE Pareto benchmark runner.

Compares four harness policies across 12 physically exact engineering tasks
spanning Structural, Civil/Geotech/Hydraulics, Electrical, and Mechanical/Thermal:
  1. naive_flash_only      - Cheap fast tier, single pass, no verifier loop.
  2. naive_pro_only        - Expensive frontier tier on every task, no verifier.
  3. paretoguard_effort    - Official PLE single-model effort-tier router + verifier.
  4. paretoguard_verified  - Multi-tier (flash -> pro) router + deterministic verifier.

Outputs:
  - benchmarks/benchmark_report.json (full metrics + Pareto frontier + task traces)
  - benchmarks/traces.jsonl          (append-only JSONL execution ledger)
"""

from __future__ import annotations

import json
import pathlib
import sys
from typing import Any

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
if str(SRC) not in sys.path:
  sys.path.insert(0, str(SRC))

from ple_paretoguard import (  # noqa: E402
    DynamicTierRouter,
    ParetoGuardHarness,
    PolicyPoint,
    SimulatedEngineeringBackend,
    TraceLedger,
    compute_pareto_frontier,
    pareto_dominates,
    pareto_hypervolume_2d,
)


def load_tasks(path: pathlib.Path | None = None) -> list[dict[str, Any]]:
  tasks_path = path or (ROOT / "benchmarks" / "sample_ple_tasks.json")
  return json.loads(tasks_path.read_text(encoding="utf-8"))


def run_benchmark(
    tasks_path: pathlib.Path | None = None,
    report_path: pathlib.Path | None = None,
    traces_path: pathlib.Path | None = None,
) -> dict[str, Any]:
  """Runs all 4 policies over the 12-task suite and computes Pareto metrics."""
  tasks = load_tasks(tasks_path)
  out_traces = traces_path or (ROOT / "benchmarks" / "traces.jsonl")
  if out_traces.exists():
    out_traces.unlink()

  ledger = TraceLedger(out_traces)
  backend = SimulatedEngineeringBackend()

  policy_configs = [
      (
          "naive_flash_only",
          "Naive Cheap Tier (Flash Only)",
          DynamicTierRouter(mode="flash_only"),
          False,
          1,
      ),
      (
          "naive_pro_only",
          "Naive Single-Tier Frontier (Pro Only)",
          DynamicTierRouter(mode="pro_only"),
          False,
          1,
      ),
      (
          "paretoguard_effort",
          "PLE-ParetoGuard (Single-Model Effort Router)",
          DynamicTierRouter(mode="effort_tier", escalation_threshold=0.58),
          True,
          3,
      ),
      (
          "paretoguard_verified",
          "PLE-ParetoGuard (Verified Multi-Tier Router)",
          DynamicTierRouter(mode="multi_model", escalation_threshold=0.58),
          True,
          3,
      ),
  ]

  policy_summaries: list[dict[str, Any]] = []
  policy_points: list[PolicyPoint] = []
  detailed_task_runs: dict[str, list[dict[str, Any]]] = {}

  for policy_id, label, router, enable_verify, max_rounds in policy_configs:
    harness = ParetoGuardHarness(
        policy_id=policy_id,
        router=router,
        backend=backend,
        enable_verification_loop=enable_verify,
        max_rounds=max_rounds,
        max_cost_usd=0.25,
        ledger=ledger,
    )
    results = [harness.run_task(t) for t in tasks]
    n = len(results)
    mean_score = sum(r.ple_score for r in results) / n
    total_cost = sum(r.total_cost_usd for r in results)
    mean_cost = total_cost / n
    pass_rate = sum(1 for r in results if r.passed) / n
    hard_gate_rate = sum(1 for r in results if r.hard_gate_ok) / n
    escalation_rate = sum(1 for r in results if r.escalated) / n
    verifier_catches = sum(1 for r in results if r.verifier_caught_error)
    total_tokens = sum(r.total_input_tokens + r.total_output_tokens for r in results)
    total_cache_tokens = sum(r.total_cache_read_tokens for r in results)

    # Discipline breakdown
    by_disc: dict[str, dict[str, Any]] = {}
    for disc in ("structural", "civil", "electrical", "mechanical"):
      sub = [r for r in results if r.discipline == disc]
      by_disc[disc] = {
          "tasks": len(sub),
          "mean_ple_score": round(sum(r.ple_score for r in sub) / max(len(sub), 1), 4),
          "pass_count": sum(1 for r in sub if r.passed),
          "total_cost_usd": round(sum(r.total_cost_usd for r in sub), 6),
      }

    pt = PolicyPoint(
        policy_id=policy_id,
        label=label,
        mean_ple_score=round(mean_score, 4),
        mean_cost_usd=round(mean_cost, 6),
        pass_rate=round(pass_rate, 4),
        hard_gate_rate=round(hard_gate_rate, 4),
        stage2_eligible=mean_score >= 0.138,
    )
    policy_points.append(pt)

    summary = {
        "policy_id": policy_id,
        "label": label,
        "router_mode": router.mode,
        "verification_enabled": enable_verify,
        "tasks_evaluated": n,
        "mean_ple_score": round(mean_score, 4),
        "pass_count": sum(1 for r in results if r.passed),
        "pass_rate": round(pass_rate, 4),
        "hard_gate_rate": round(hard_gate_rate, 4),
        "total_cost_usd": round(total_cost, 6),
        "mean_cost_usd": round(mean_cost, 6),
        "total_tokens": total_tokens,
        "total_cache_read_tokens": total_cache_tokens,
        "escalation_rate": round(escalation_rate, 4),
        "verifier_catches": verifier_catches,
        "stage2_eligible": mean_score >= 0.138,
        "by_discipline": by_disc,
    }
    policy_summaries.append(summary)

    detailed_task_runs[policy_id] = [
        {
            "task_id": r.task_id,
            "discipline": r.discipline,
            "ple_score": r.ple_score,
            "passed": r.passed,
            "hard_gate_ok": r.hard_gate_ok,
            "complexity_score": r.complexity.score,
            "complexity_signals": r.complexity.signals,
            "initial_tier": r.initial_tier,
            "final_tier": r.final_tier,
            "escalated": r.escalated,
            "verifier_caught_error": r.verifier_caught_error,
            "rounds_executed": r.rounds_executed,
            "total_cost_usd": r.total_cost_usd,
            "total_input_tokens": r.total_input_tokens,
            "total_output_tokens": r.total_output_tokens,
            "total_cache_read_tokens": r.total_cache_read_tokens,
            "deliverables": r.final_deliverables,
            "trace_events": r.trace_events,
        }
        for r in results
    ]

  frontier = compute_pareto_frontier(policy_points)
  frontier_ids = {p.policy_id for p in frontier}
  hv = pareto_hypervolume_2d(frontier, ref_cost_usd=0.15, ref_score=0.0)

  # Annotate Pareto dominance relationships
  by_id = {p.policy_id: p for p in policy_points}
  naive_pro = by_id["naive_pro_only"]
  pg_multi = by_id["paretoguard_verified"]
  pg_effort = by_id["paretoguard_effort"]

  for s in policy_summaries:
    pid = s["policy_id"]
    p_obj = by_id[pid]
    s["on_pareto_frontier"] = pid in frontier_ids
    s["dominates"] = [
        other.policy_id
        for other in policy_points
        if other.policy_id != pid and pareto_dominates(p_obj, other)
    ]

  cost_reduction_vs_pro_pct = round(
      (1.0 - (pg_multi.mean_cost_usd / max(naive_pro.mean_cost_usd, 1e-9))) * 100.0,
      2,
  )
  effort_cost_reduction_pct = round(
      (1.0 - (pg_effort.mean_cost_usd / max(naive_pro.mean_cost_usd, 1e-9))) * 100.0,
      2,
  )

  # Run deterministic threshold sweep across escalation_threshold tau
  threshold_sweep: list[dict[str, Any]] = []
  for tau in (0.30, 0.38, 0.44, 0.52, 0.58, 0.70):
    sweep_harness = ParetoGuardHarness(
        policy_id=f"sweep_tau_{tau:.2f}",
        router=DynamicTierRouter(mode="multi_model", escalation_threshold=tau),
        backend=backend,
        enable_verification_loop=True,
        max_rounds=3,
        max_cost_usd=0.25,
    )
    s_res = [sweep_harness.run_task(t) for t in tasks]
    s_score = sum(r.ple_score for r in s_res) / len(s_res)
    s_total_cost = sum(r.total_cost_usd for r in s_res)
    s_mean_cost = s_total_cost / len(s_res)
    proactive_pro = sum(1 for r in s_res if r.initial_tier == "pro")
    reactive_esc = sum(1 for r in s_res if r.initial_tier == "flash" and r.final_tier == "pro")
    flash_only_solved = sum(1 for r in s_res if r.final_tier == "flash" and r.passed)
    threshold_sweep.append({
        "tau": tau,
        "mean_ple_score": round(s_score, 4),
        "mean_cost_usd": round(s_mean_cost, 6),
        "total_cost_usd": round(s_total_cost, 6),
        "cost_savings_vs_pro_pct": round((1.0 - s_mean_cost / max(naive_pro.mean_cost_usd, 1e-9)) * 100.0, 2),
        "proactive_pro_tasks": proactive_pro,
        "reactive_escalated_tasks": reactive_esc,
        "flash_solved_tasks": flash_only_solved,
    })

  report: dict[str, Any] = {
      "benchmark": "PLE-ParetoGuard Local 12-Task Engineering Suite",
      "ple_scoring_formula": "s = 0.4 * p + 0.6 * G * O'",
      "stage2_min_score_threshold": 0.138,
      "tasks_count": len(tasks),
      "disciplines": ["structural", "civil", "electrical", "mechanical"],
      "policies": policy_summaries,
      "pareto_frontier": [
          {
              "policy_id": p.policy_id,
              "label": p.label,
              "mean_ple_score": p.mean_ple_score,
              "mean_cost_usd": p.mean_cost_usd,
              "pass_rate": p.pass_rate,
          }
          for p in frontier
      ],
      "pareto_hypervolume_2d": hv,
      "threshold_sweep": threshold_sweep,
      "headline_comparisons": {
          "paretoguard_verified_dominates_naive_pro": pareto_dominates(pg_multi, naive_pro),
          "paretoguard_verified_cost_savings_vs_naive_pro_pct": cost_reduction_vs_pro_pct,
          "paretoguard_verified_score_gain_vs_naive_pro": round(
              pg_multi.mean_ple_score - naive_pro.mean_ple_score, 4
          ),
          "paretoguard_verified_score_gain_vs_naive_flash": round(
              pg_multi.mean_ple_score - by_id["naive_flash_only"].mean_ple_score, 4
          ),
          "paretoguard_effort_dominates_naive_pro": pareto_dominates(pg_effort, naive_pro),
          "paretoguard_effort_cost_savings_vs_naive_pro_pct": effort_cost_reduction_pct,
      },
      "tasks_metadata": [
          {
              "task_id": t["task_id"],
              "title": t["title"],
              "discipline": t["discipline"],
              "physics_checker": t["physics_checker"],
              "expected_units": t["expected_units"],
              "hard_constraints": t["hard_constraints"],
          }
          for t in tasks
      ],
      "task_runs": detailed_task_runs,
  }

  out_report = report_path or (ROOT / "benchmarks" / "benchmark_report.json")
  out_report.parent.mkdir(parents=True, exist_ok=True)
  out_report.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
  return report


def main() -> None:
  report = run_benchmark()
  print("=" * 86)
  print("PLE-ParetoGuard Local 12-Task Engineering Benchmark Summary")
  print("=" * 86)
  header = f"{'Policy':<44} {'PLE Score':>9} {'Pass':>7} {'$/Task':>10} {'Total $':>9} {'Pareto':>7}"
  print(header)
  print("-" * 86)
  for p in report["policies"]:
    mark = "FRONT" if p["on_pareto_frontier"] else "dom"
    print(
        f"{p['label']:<44} {p['mean_ple_score']:>9.4f} "
        f"{p['pass_count']:>2}/{p['tasks_evaluated']:<4} "
        f"${p['mean_cost_usd']:>9.5f} ${p['total_cost_usd']:>8.5f} {mark:>7}"
    )
  print("-" * 86)
  hc = report["headline_comparisons"]
  print(
      f"PLE-ParetoGuard (Multi-Tier) vs Naive Pro: "
      f"Dominates={hc['paretoguard_verified_dominates_naive_pro']} | "
      f"Score +{hc['paretoguard_verified_score_gain_vs_naive_pro']:.4f} | "
      f"Cost {hc['paretoguard_verified_cost_savings_vs_naive_pro_pct']:+.2f}%"
  )
  print(f"2D Pareto Hypervolume: {report['pareto_hypervolume_2d']:.6f}")


if __name__ == "__main__":
  main()
