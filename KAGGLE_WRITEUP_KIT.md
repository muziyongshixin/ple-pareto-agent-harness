# PLE-ParetoGuard: Verify-First Multi-Tier Routing & Deterministic Physics Verification for Physical-Engineering's Last Exam

> **License:** This technical writeup is published under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. All accompanying source code in [`muziyongshixin/ple-pareto-agent-harness`](https://github.com/muziyongshixin/ple-pareto-agent-harness) is open-sourced under **Apache License 2.0**.  
> **Live Interactive Pareto Telemetry Explorer:** https://liyongzhi.xyz/ple-pareto-agent-harness/

---

## 1. Executive Summary

**Physical-Engineering's Last Exam (PLE)** evaluates autonomous engineering agents across 85 long-horizon tasks (29 public dev, 56 hidden test) spanning Structural, Civil, Electrical, and Mechanical engineering. Two structural properties of PLE make naive "always-call-frontier" agent harnesses severely suboptimal:

1. **The Hard-Constraint Cliff ($G = 0$):** Under PLE's official grading formula (`google-research/ple/docs/rules.md`),

   $$s = 0.4\,p + 0.6\,G\,O'$$

   failing even **one** hard safety, unit-conversion, or physical feasibility constraint flips $G = 1 \to 0$, capping the deliverable score at $s \le 0.40$ even when $90\%$ of downstream calculations are accurate.
2. **Stage 2 Performance-vs-Cost Pareto Frontier Ranking:** Winning entries must qualify past the Stage 2 mean score floor ($\ge 0.138$) and sit on the **non-dominated Accuracy-vs-Cost Pareto Frontier**, where unverified single-tier frontier runs burn expensive thinking tokens on routine subtasks yet still commit avoidable dimensional or physical-law slips.

We introduce **PLE-ParetoGuard**, an open-source (Apache-2.0) autonomous verification harness built around the **Verify-First Flash-Probe Strategy**:

- **Dynamic Multi-Tier / Effort-Tier Routing:** A deterministic 6-signal complexity estimator routes routine tasks to low-cost inference (`flash` in multi-model mode, or `reasoning_effort="low"` in strict single-model PLE gateway mode) while reserving frontier compute exclusively for complex or verifier-rejected tasks.
- **Deterministic Symbolic & Dimensional Physics Verification:** A zero-dependency SI/US Customary dimensional algebra engine (`[M, L, T, I, Θ]`) and discipline-specific conservation/equilibrium verifier audits every candidate deliverable at **$0.00 inference cost** before final emission, feeding exact physical residuals and unit-slip diagnostics back into the solver.
- **Budget Governance & Stuck-Loop Circuit Breaking:** Hard per-task cost, token, and wall-clock ceilings paired with cryptographic failure-signature hashing prevent runaway retry loops while guaranteeing graceful `done` emission under PLE Serve Protocol v1.

On our local 12-task multi-discipline benchmark (Structural, Civil/Geotech/Hydraulics, Electrical, Mechanical/Thermal), **PLE-ParetoGuard** raises mean PLE score from **`0.8841` → `1.0000` (+0.1159, 12/12 hard gates satisfied)** while cutting inference cost by **41.34%** vs an unverified Naive Frontier baseline (`$0.04882/task` vs `$0.08322/task`), strictly **Pareto-dominating** single-tier frontier execution with a 2D Pareto hypervolume of **`0.127674`**.

---

## 2. System Architecture

```mermaid
flowchart LR
    T["PLE Task Package<br/>(Prompt + Workspace + Limits)"] --> D["ProblemDecomposer<br/>Unit Conversions & G=1 Gates"]
    D --> C["6-Signal Complexity Estimator<br/>C in [0, 1]"]
    C -->|"C < tau (Probe)"| F["Low-Cost Tier<br/>Flash / Effort=Low"]
    C -->|"C >= tau"| P["Frontier Tier<br/>Pro / Effort=High"]
    F --> V{"Deterministic Verifier<br/>SI Units + Physics Laws + FS Gates"}
    P --> V
    V -->|"PASS (G=1) & High Conf"| OUT["Emit Verified Deliverable<br/>+ JSONL Trace & Usage Frame"]
    V -->|"HARD_FAIL (G=0)"| BG{"Budget Governor &<br/>Stuck-Loop Breaker"}
    BG -->|"Headroom OK"| ESC["Inject Exact Residual Diagnostic<br/>Escalate -> Frontier Tier (Cached)"]
    ESC --> P
    BG -->|"Ceiling / Repeat Hash"| OUT
```

### Official PLE Competition Compliance (`submission.yaml` & `serve.py`)

A subtle engineering constraint documented in `google-research/ple/docs/models.md` is that during official cloud evaluation, each entry declares **one** Google-sponsored `model_api` (e.g., `google-cloud/gemini-3.1-pro-preview`), and requests for any other model name return `HTTP 403`. PLE-ParetoGuard cleanly bridges local multi-model research and official Stage 2 execution via two first-class router modes:

| Mode | Configuration | Gateway Safety | Mechanism |
|---|---|---|---|
| `effort_tier` (Stage 2 default in `submission.yaml`) | Single `google-cloud/gemini-3.1-pro-preview` | **100% 403-safe** | Dynamically routes `reasoning_effort` (`low` → `high`/`max`) + output token caps while preserving prompt prefix caching |
| `multi_model` (Multi-tier proxy / Pareto benchmark) | `gemini-3.8-flash` + `gemini-3.1-pro-preview` | Local / Multi-model proxy | Routes routine & probe passes to `flash` ($0.30/$1.20 per 1M) and escalates failures to `pro` ($2.50/$15.00 per 1M) |

Our `serve.py` implements the exact **PLE Serve Protocol v1** (`docs/protocol.md`): `0.0.0.0:$PORT`, `max_size=16 MiB`, `ping_interval=None`, tool bridge over `exec` / `read_file` / `write_file`, explicit `cache_control: {"type": "ephemeral"}` prefix marking on Claude endpoints, `usage` telemetry frames, and graceful `done` emission upon `cancel` timeouts.

---

## 3. Pareto Routing Math & The Verify-First Flash-Probe Theorem

### 3.1 Six-Signal Engineering Complexity Estimator

Before invoking any model, `estimate_complexity()` extracts a deterministic feature vector $\mathbf{x} \in [0, 1]^6$ directly from the engineering task specification:

$$C(\text{task}) = 0.20\,x_{\text{coupling}} + 0.16\,x_{\text{codes}} + 0.24\,x_{\text{equations}} + 0.20\,x_{\text{mixed\_units}} + 0.12\,x_{\text{hard\_gates}} + 0.08\,x_{\text{prior}}$$

- $x_{\text{coupling}}$: cross-discipline coupling count (e.g. hydraulic head loss coupled with mechanical pump shaft power, or thermal conduction coupled with OSHA casing touch limits).
- $x_{\text{codes}}$: referenced engineering standards (`AISC 360`, `ASCE 7`, `ACI 318`, `NEC 210.19`, `IEEE 141`, `ASME`, `ASTM C1055`).
- $x_{\text{equations}}$: deliverable cardinality and nonlinear solver indicators (`Swamee-Jain`, `phasor`, `buckling`, `Carnot`, `Froude`).
- $x_{\text{mixed\_units}}$: detects mixed US Customary (`kip/ft`, `ft`, `psi`, `ksi`) and SI (`kN·m`, `MPa`, `mm`) quantities using numeric-anchored regexes to eliminate English preposition false positives.
- $x_{\text{hard\_gates}}$: density of $G=1$ safety-factor / feasibility gates.
- $x_{\text{prior}}$: empirical discipline prior aligned to PLE's 85-task distribution (10 Structural, 18 Civil, 27 Electrical, 30 Mechanical).

### 3.2 Why Verify-First Flash-Probing Beats Proactive Frontier Routing

Let $c_F \approx \$0.0025$ be the cost of a cheap probe pass, $c_P \approx \$0.083$ be an unguided frontier pass, and $c_{P,\text{cached}} \approx \$0.075$ be a prompt-cached follow-up pass. Suppose a task contains a subtle dimensional trap (such as mixed `kip/ft` → `kN·m` conversion in `STR-03` or Celsius-vs-Kelvin Carnot evaluation in `MEC-03`) where even an unguided frontier model slips on Round 1 with probability $q_P$:

- **Proactive Frontier + Verify expected cost:** $E[\text{Cost}_{\text{proactive}}] = c_P + q_P \cdot c_{P,\text{cached}} \approx \$0.158$ when $q_P = 1$.
- **Verify-First Flash-Probe expected cost:** $E[\text{Cost}_{\text{probe}}] = c_F + c_V + c_P \approx \$0.0025 + \$0.0000 + \$0.079 = \$0.0815$, because the deterministic verifier ($c_V = 0$) catches the exact residual on the cheap probe and injects the precise fix diagnostic *before* the frontier tier spends its first dollar!

Empirical threshold sweep on our 12-task suite confirms this directly:

| Threshold $\tau$ | Mean PLE Score | Mean Cost / Task | Savings vs Naive Pro | Proactive Pro | Reactive Escalated | Flash 1-Shot Solved |
|---:|---:|---:|---:|---:|---:|---:|
| `0.30` | `1.0000` | `$0.08979` | `-7.89%` | 11 | 0 | 1 |
| `0.38` | `1.0000` | `$0.07625` | `+8.37%` | 8 | 1 | 3 |
| `0.44` | `1.0000` | `$0.06257` | `+24.81%` | 4 | 3 | 5 |
| `0.52` | `1.0000` | `$0.06232` | `+25.11%` | 2 | 5 | 5 |
| **`0.58` (Default)** | **`1.0000`** | **`$0.04882`** | **`+41.34%`** | **0** | **7** | **5** |

---

## 4. Deterministic Symbolic & Dimensional Physics Verifier

`EngineeringVerifier` runs purely on the task inputs and candidate deliverables (never peeking at hidden reference answers, strictly honoring PLE Fair Play rules):

1. **Exact SI Base-Exponent Algebra (`units.py`):** Every physical quantity maps to an integer vector $(M, L, T, I, \Theta)$ plus affine SI scale/offset (handling `Pa`/`MPa`/`ksi`, `kN·m`/`kip·ft`, `L/s`/`m³/s`/`gpm`, `W/m·K`, `Ω`, `μF`, `°C`/`°F`/`K`, and compound expressions like `N/mm^2`). Adding, subtracting, or emitting incompatible dimensions immediately raises `DimensionError` and flags $G = 0$.
2. **Engineering Slip Classifier:** Automatically diagnoses the 5 most frequent LLM engineering errors when dimensional vectors match but numeric residuals exceed tolerance (`1.5%`):
   - `10³` / `10⁻³` prefix slips (`L/s` vs `m³/s`, `kN` vs `N`, `mm` vs `m`)
   - `10⁶` / `10⁻⁶` area/modulus slips (`mm²` vs `m²`, `MPa` vs `Pa`)
   - $\sqrt{3}$ / $1/\sqrt{3}$ three-phase line-to-line factor slips
   - $180/\pi$ or $\pi/180$ radian-vs-degree labeling errors
   - `273.15 K` Celsius-vs-Kelvin thermodynamic offset traps
3. **Discipline Invariants & Hard-Gate Audits (`verifier.py`):**
   - **Structural:** Beam vertical equilibrium ($\sum F_y = 0$), midspan moment consistency, AISC 360 unity gate ($\sigma_{\max} \le F_y / 1.67$), Euler buckling with effective length factor $K$ ($P_{cr} = \pi^2 EI/(KL)^2$), mixed imperial-to-SI cantilever equilibrium.
   - **Civil / Geotech / Hydraulics:** Terzaghi 3-term strip bearing capacity & $\text{FS} \ge 3.0$, Swamee-Jain Darcy-Weisbach dissipative head loss ($h_f > 0$) + pump shaft power, Manning open-channel scour velocity ($V \le 3.0\text{ m/s}$) & subcritical Froude gate ($\text{Fr} < 1.0$).
   - **Electrical:** Balanced 3-phase power triangle ($S = \sqrt{3} V_L I_L$), NEC 210.19 branch voltage drop ($\Delta V\% \le 3.0\%$), complex RLC phasor impedance & shunt PF capacitor sizing, transformer bolted fault current vs breaker AIC interrupting rating ($I_{\text{sc}} \le I_{\text{AIC}}$).
   - **Mechanical / Thermal:** Shaft torsional shear ($\tau_{\max} \le \tau_{\text{allow}}$) and rigidity ($\theta \le \theta_{\max}$), multi-layer composite wall series thermal network & OSHA/ASTM C1055 outer surface touch safety ($T_{\text{surf}} \le 60^\circ\text{C}$), and Steam Rankine 1st Law balance + strict 2nd Law Carnot ceiling ($0 < \eta_{\text{th}} < 1 - T_C(\text{K})/T_H(\text{K})$).

---

## 5. Local 12-Task Benchmark Results

All 4 policies were evaluated deterministically across all 12 tasks (`benchmarks/run_benchmark.py`, reproducible offline with zero paid API keys):

| Policy | Mean PLE Score | Pass ($G=1$) | Mean Cost / Task | Total Cost | Verifier Catches | Pareto Status |
|---|---:|---:|---:|---:|---:|---|
| Naive Cheap Tier (`flash_only`) | `0.5717` | 5 / 12 | `$0.00248` | `$0.02977` | 0 | **FRONT** (Min-Cost) |
| Naive Single-Tier Frontier (`pro_only`) | `0.8841` | 10 / 12 | `$0.08322` | `$0.99865` | 0 | Dominated |
| PLE-ParetoGuard (`effort_tier`, 1-Model) | `1.0000` | 12 / 12 | `$0.07506` | `$0.90067` | 7 | Dominates Naive Pro (-9.81%) |
| **PLE-ParetoGuard (`multi_model` Verified)** | **`1.0000`** | **12 / 12** | **`$0.04882`** | **`$0.58579`** | **7** | **FRONT (-41.34% cost, +0.1159 score)** |

### Discipline Breakdown (`paretoguard_verified` vs `naive_pro_only` vs `naive_flash_only`)

| Discipline (3 tasks each) | Naive Flash Score | Naive Pro Score | **PLE-ParetoGuard Score** | PLE-ParetoGuard Cost |
|---|---:|---:|---:|---:|
| Structural (`STR-01..03`) | `0.5067` (1/3) | `0.8190` (2/3) | **`1.0000` (3/3)** | `$0.16589` |
| Civil / Fluids (`CIV-01..03`) | `0.7667` (2/3) | `1.0000` (3/3) | **`1.0000` (3/3)** | `$0.08674` |
| Electrical (`ELE-01..03`) | `0.5333` (1/3) | `1.0000` (3/3) | **`1.0000` (3/3)** | `$0.16654` |
| Mechanical / Thermal (`MEC-01..03`) | `0.4800` (1/3) | `0.7175` (2/3) | **`1.0000` (3/3)** | `$0.16662` |

---

## 6. Stage 2 Reproducibility & Submission Checklist

1. **Offline Unit Tests & Local Benchmark (Zero API Cost):**
   ```bash
   git clone https://github.com/muziyongshixin/ple-pareto-agent-harness.git
   cd ple-pareto-agent-harness
   python3 -m unittest discover -s tests -v    # 24/24 PASS
   python3 benchmarks/run_benchmark.py         # Regenerates benchmark_report.json + traces.jsonl
   ```
2. **Official PLE Dev-Set Container Evaluation (`google-research/ple`):**
   ```bash
   # Ensure Docker, uv, Harbor==0.20.0, HF_TOKEN, and local Vertex/LiteLLM proxy are configured
   uv run python -m kit check ../ple-pareto-agent-harness
   uv run python eval/run.py ../ple-pareto-agent-harness
   git add artifacts/ && git commit -m "Add official PLE dev-set artifacts"
   uv run python -m kit check ../ple-pareto-agent-harness  # Confirm 'ready to submit'
   ```
3. **Compliance Verification:**
   - Code License: **Apache-2.0** (`LICENSE`)
   - Writeup License: **CC BY 4.0**
   - Allowed Model: `google-cloud/gemini-3.1-pro-preview` (no API keys stored in repository; zero external egress outside evaluator proxy; no task hardcoding or artifact hand-editing).
