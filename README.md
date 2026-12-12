# PLE-ParetoGuard

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-2EA44F.svg)](LICENSE)
[![PLE Protocol v1](https://img.shields.io/badge/PLE_Serve_Protocol-v1-38BDF8.svg)](submission.yaml)
[![Interactive Telemetry](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-10B981.svg)](https://liyongzhi.xyz/ple-pareto-agent-harness/)

**Cost-aware, deterministically verified autonomous engineering harness for Google's *Physical-Engineering's Last Exam (PLE)*.**

![PLE-ParetoGuard Pareto Frontier Telemetry Explorer](media/ple_pareto_hero.png)

👉 **Live Interactive Pareto Telemetry Explorer:** https://liyongzhi.xyz/ple-pareto-agent-harness/

---

## Why PLE-ParetoGuard?

In the official PLE scoring metric (`google-research/ple/docs/rules.md`):

$$s = 0.4\,p + 0.6\,G\,O'$$

breaking even **one** hard safety, equilibrium, or dimensional constraint sets $G = 0$, immediately capping the task score at **0.40** regardless of how expensive the foundation model was. Meanwhile, Stage 2 prizes are decided on the **Performance-vs-Cost Pareto Frontier** across 56 hidden civil, structural, electrical, and mechanical engineering tasks.

**PLE-ParetoGuard** dominates unverified single-tier frontier baselines through four tightly integrated engineering modules:

1. **Dynamic Multi-Tier Complexity & Escalation Router (`src/ple_paretoguard/router.py`):**
   - Computes an interpretable 6-signal engineering complexity score $C \in [0, 1]$ (multi-physics coupling, code/standard lookup density, nonlinear equation density, US Customary / SI unit mixing, hard safety-gate count, and discipline prior).
   - Supports **both**:
     - **`multi_model` mode:** routes routine tasks to fast low-cost `google-cloud/gemini-3.8-flash` and escalates only high-complexity or verifier-failed tasks to `google-cloud/gemini-3.1-pro-preview` (implementing our **Verify-First Flash-Probe Strategy**).
     - **`effort_tier` mode (100% official `submission.yaml` gateway-compliant):** keeps `model_api` fixed to a single declared `google-cloud/<id>` model (preventing `403` cross-model rejections) while dynamically routing `reasoning_effort` (`low` → `high`/`max`) and preserving prompt prefix caching.
2. **Deterministic Symbolic & Dimensional Physics Verifier (`src/ple_paretoguard/verifier.py`, `units.py`):**
   - Pure-Python zero-dependency SI + US Customary dimensional algebra engine (`[M, L, T, I, Θ]` base-exponent vectors) with optional SymPy/SciPy auto-detection.
   - Audits unit compatibility, detects classic engineering slip ratios (`10³`, `10⁶`, `√3`, `rad/deg`, `273.15 K` Celsius/Kelvin offset), checks first-principles conservation/equilibrium invariants across all 4 PLE disciplines, and verifies code safety-factor gates ($G = 1$) before emission.
3. **Structured Problem Decomposer, Budget Governor & Stuck-Loop Circuit Breaker (`src/ple_paretoguard/harness.py`):**
   - Enforces hard per-task dollar (`max_cost_usd`), token (`max_total_tokens`), and wall-clock (`wrap_up_sec`) ceilings.
   - Fingerprints failing verifier diagnostics (`failure_signature`) to break stuck retry loops and emit the highest-scoring verified deliverable cleanly.
   - Writes an append-only JSONL trace ledger (`benchmarks/traces.jsonl`) compatible with PLE `usage` telemetry frames.
4. **Official PLE Serve Protocol v1 Server (`serve.py`, `submission.yaml`, `src/ple_paretoguard/serve_protocol.py`):**
   - Implements the WebSocket contract from `google-research/ple/docs/protocol.md` (`ping_interval=None`, `16 MiB` frames, `task`, `exec`, `read_file`, `write_file`, `usage`, `log`, `done`, `error`, and graceful `cancel` wrap-up).

---

## Local 12-Task Multi-Discipline Benchmark Results

Evaluated offline (zero API cost) across **12 physically exact tasks** spanning Structural (3), Civil/Geotech/Hydraulics (3), Electrical (3), and Mechanical/Thermal (3):

| Harness Policy | Mean PLE Score | Pass Rate ($G=1$) | Mean Cost / Task | Total Cost (12 tasks) | Pareto Status |
|---|---:|---:|---:|---:|---|
| Naive Cheap Tier (`flash_only`) | `0.5717` | 5 / 12 (41.7%) | `$0.00248` | `$0.02977` | **FRONT** (Low-Cost Anchor) |
| Naive Single-Tier Frontier (`pro_only`) | `0.8841` | 10 / 12 (83.3%) | `$0.08322` | `$0.99865` | Dominated |
| PLE-ParetoGuard (`effort_tier`, 1-Model) | `1.0000` | 12 / 12 (100%) | `$0.07506` | `$0.90067` | Dominates Naive Pro (-9.8%) |
| **PLE-ParetoGuard (`multi_model` Verified Router)** | **`1.0000`** | **12 / 12 (100%)** | **`$0.04882`** | **`$0.58579`** | **FRONT (-41.34% cost, +0.1159 score)** |

- **2D Pareto Hypervolume:** `0.127674` (reference point `($0.15, 0.00)`)
- **Verifier Catches:** `7 / 12` round-1 errors intercepted deterministically at `$0.00` verification cost before final emission.

---

## Quick Start (Offline Zero-Dependency Verification)

```bash
# 1. Run the 12-task multi-discipline Pareto benchmark
python3 benchmarks/run_benchmark.py

# 2. Run the full automated unit test suite (24 tests, zero external API calls)
python3 -m unittest discover -s tests -v

# 3. Open the interactive Pareto Telemetry Explorer locally
open docs/index.html
```

## Official PLE Competition Kit Validation & Dev-Set Run

From an adjacent clone of [`google-research/ple`](https://github.com/google-research/ple):

```bash
# Validate submission.yaml, container build, serve protocol, and smoke checks
uv run python -m kit check ../ple-pareto-agent-harness

# Execute against the 29 gated public dev tasks (writes artifacts/)
uv run python eval/run.py ../ple-pareto-agent-harness
```

---

## Repository Layout

```text
ple-pareto-agent-harness/
├── submission.yaml                  # Official PLE competition manifest (google-cloud/gemini-3.1-pro-preview)
├── serve.py                         # PLE Serve Protocol v1 WebSocket entrypoint
├── requirements.txt                 # Minimal runtime dependencies for container serve mode
├── pyproject.toml                   # Python package metadata (Apache-2.0)
├── LICENSE                          # Apache License 2.0
├── KAGGLE_WRITEUP_KIT.md            # Ready-to-publish CC BY 4.0 Kaggle PLE Writeup
├── src/ple_paretoguard/
│   ├── units.py                     # SI & US Customary dimensional algebra + slip detector
│   ├── verifier.py                  # Deterministic physics/equilibrium verifier + PLE paper score
│   ├── router.py                    # 6-signal complexity estimator + tier router + Pareto math
│   ├── harness.py                   # Decomposer + verification loop + budget governor + JSONL ledger
│   └── serve_protocol.py            # WebSocket Serve Protocol v1 + live container agent loop
├── benchmarks/
│   ├── sample_ple_tasks.json        # 12 multi-discipline physical engineering benchmark tasks
│   ├── run_benchmark.py             # Policy comparison + threshold sweep runner
│   ├── benchmark_report.json        # Measured Pareto benchmark report
│   └── traces.jsonl                 # Full JSONL execution trace & token/cost ledger
├── tests/
│   └── test_ple_paretoguard.py      # 24 deterministic unit & integration tests (100% PASS)
├── docs/
│   ├── index.html                   # Interactive Pareto Frontier Telemetry Explorer (GitHub Pages)
│   └── data.js                      # Embedded telemetry payload from benchmark_report.json
└── media/
    └── ple_pareto_hero.png          # Verified 1280x720 dashboard hero capture
```

## License

- Source code and harness software: **Apache License 2.0** ([LICENSE](LICENSE))
- Kaggle technical writeup (`KAGGLE_WRITEUP_KIT.md`): **CC BY 4.0**
