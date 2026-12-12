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

"""PLE-ParetoGuard: Cost-aware engineering verification harness for PLE."""

from .harness import (
    BudgetGovernor,
    DecompositionPlan,
    ParetoGuardHarness,
    ProblemDecomposer,
    SimulatedEngineeringBackend,
    SolverResponse,
    TaskExecutionResult,
    TraceLedger,
    format_ple_usage_frame,
)
from .router import (
    ComplexityAssessment,
    DynamicTierRouter,
    EFFORT_HIGH_TIER,
    EFFORT_LOW_TIER,
    FLASH_TIER,
    ModelTierSpec,
    OFFICIAL_PLE_MODELS,
    PRO_TIER,
    PolicyPoint,
    RoutingDecision,
    compute_pareto_frontier,
    estimate_complexity,
    pareto_dominates,
    pareto_hypervolume_2d,
)
from .units import (
    Dimension,
    DimensionError,
    HAS_SCIPY,
    HAS_SYMPY,
    Quantity,
    UnknownUnitError,
    check_dimensional_equation,
    detect_order_of_magnitude_unit_slip,
    resolve_unit,
)
from .verifier import (
    EngineeringVerifier,
    PHYSICS_CHECKER_REGISTRY,
    VerificationDiagnostic,
    VerificationReport,
    compute_ple_paper_score,
)

__version__ = "1.0.0"

__all__ = [
    "BudgetGovernor",
    "ComplexityAssessment",
    "DecompositionPlan",
    "Dimension",
    "DimensionError",
    "DynamicTierRouter",
    "EFFORT_HIGH_TIER",
    "EFFORT_LOW_TIER",
    "EngineeringVerifier",
    "FLASH_TIER",
    "HAS_SCIPY",
    "HAS_SYMPY",
    "ModelTierSpec",
    "OFFICIAL_PLE_MODELS",
    "PHYSICS_CHECKER_REGISTRY",
    "PRO_TIER",
    "ParetoGuardHarness",
    "PolicyPoint",
    "ProblemDecomposer",
    "Quantity",
    "RoutingDecision",
    "SimulatedEngineeringBackend",
    "SolverResponse",
    "TaskExecutionResult",
    "TraceLedger",
    "UnknownUnitError",
    "VerificationDiagnostic",
    "VerificationReport",
    "__version__",
    "check_dimensional_equation",
    "compute_pareto_frontier",
    "compute_ple_paper_score",
    "detect_order_of_magnitude_unit_slip",
    "estimate_complexity",
    "format_ple_usage_frame",
    "pareto_dominates",
    "pareto_hypervolume_2d",
    "resolve_unit",
]
