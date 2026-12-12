window.PLE_BENCHMARK_DATA = {
  "benchmark": "PLE-ParetoGuard Local 12-Task Engineering Suite",
  "ple_scoring_formula": "s = 0.4 * p + 0.6 * G * O'",
  "stage2_min_score_threshold": 0.138,
  "tasks_count": 12,
  "disciplines": [
    "structural",
    "civil",
    "electrical",
    "mechanical"
  ],
  "policies": [
    {
      "policy_id": "naive_flash_only",
      "label": "Naive Cheap Tier (Flash Only)",
      "router_mode": "flash_only",
      "verification_enabled": false,
      "tasks_evaluated": 12,
      "mean_ple_score": 0.5717,
      "pass_count": 5,
      "pass_rate": 0.4167,
      "hard_gate_rate": 0.4167,
      "total_cost_usd": 0.029766,
      "mean_cost_usd": 0.002481,
      "total_tokens": 66100,
      "total_cache_read_tokens": 0,
      "escalation_rate": 0.0,
      "verifier_catches": 0,
      "stage2_eligible": true,
      "by_discipline": {
        "structural": {
          "tasks": 3,
          "mean_ple_score": 0.4756,
          "pass_count": 1,
          "total_cost_usd": 0.007392
        },
        "civil": {
          "tasks": 3,
          "mean_ple_score": 0.7667,
          "pass_count": 2,
          "total_cost_usd": 0.00738
        },
        "electrical": {
          "tasks": 3,
          "mean_ple_score": 0.5397,
          "pass_count": 1,
          "total_cost_usd": 0.007458
        },
        "mechanical": {
          "tasks": 3,
          "mean_ple_score": 0.5048,
          "pass_count": 1,
          "total_cost_usd": 0.007536
        }
      },
      "on_pareto_frontier": true,
      "dominates": []
    },
    {
      "policy_id": "naive_pro_only",
      "label": "Naive Single-Tier Frontier (Pro Only)",
      "router_mode": "pro_only",
      "verification_enabled": false,
      "tasks_evaluated": 12,
      "mean_ple_score": 0.8841,
      "pass_count": 10,
      "pass_rate": 0.8333,
      "hard_gate_rate": 0.8333,
      "total_cost_usd": 0.99865,
      "mean_cost_usd": 0.083221,
      "total_tokens": 126460,
      "total_cache_read_tokens": 0,
      "escalation_rate": 1.0,
      "verifier_catches": 0,
      "stage2_eligible": true,
      "by_discipline": {
        "structural": {
          "tasks": 3,
          "mean_ple_score": 0.7556,
          "pass_count": 2,
          "total_cost_usd": 0.24925
        },
        "civil": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.24915
        },
        "electrical": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.2498
        },
        "mechanical": {
          "tasks": 3,
          "mean_ple_score": 0.781,
          "pass_count": 2,
          "total_cost_usd": 0.25045
        }
      },
      "on_pareto_frontier": false,
      "dominates": []
    },
    {
      "policy_id": "paretoguard_effort",
      "label": "PLE-ParetoGuard (Single-Model Effort Router)",
      "router_mode": "effort_tier",
      "verification_enabled": true,
      "tasks_evaluated": 12,
      "mean_ple_score": 1.0,
      "pass_count": 12,
      "pass_rate": 1.0,
      "hard_gate_rate": 1.0,
      "total_cost_usd": 0.90067,
      "mean_cost_usd": 0.075056,
      "total_tokens": 152790,
      "total_cache_read_tokens": 34697,
      "escalation_rate": 0.5833,
      "verifier_catches": 7,
      "stage2_eligible": true,
      "by_discipline": {
        "structural": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.244246
        },
        "civil": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.165008
        },
        "electrical": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.245383
        },
        "mechanical": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.246033
        }
      },
      "on_pareto_frontier": false,
      "dominates": [
        "naive_pro_only"
      ]
    },
    {
      "policy_id": "paretoguard_verified",
      "label": "PLE-ParetoGuard (Verified Multi-Tier Router)",
      "router_mode": "multi_model",
      "verification_enabled": true,
      "tasks_evaluated": 12,
      "mean_ple_score": 1.0,
      "pass_count": 12,
      "pass_rate": 1.0,
      "hard_gate_rate": 1.0,
      "total_cost_usd": 0.585786,
      "mean_cost_usd": 0.048816,
      "total_tokens": 150030,
      "total_cache_read_tokens": 34697,
      "escalation_rate": 0.5833,
      "verifier_catches": 7,
      "stage2_eligible": true,
      "by_discipline": {
        "structural": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.165888
        },
        "civil": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.086738
        },
        "electrical": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.166541
        },
        "mechanical": {
          "tasks": 3,
          "mean_ple_score": 1.0,
          "pass_count": 3,
          "total_cost_usd": 0.166619
        }
      },
      "on_pareto_frontier": true,
      "dominates": [
        "naive_pro_only",
        "paretoguard_effort"
      ]
    }
  ],
  "pareto_frontier": [
    {
      "policy_id": "naive_flash_only",
      "label": "Naive Cheap Tier (Flash Only)",
      "mean_ple_score": 0.5717,
      "mean_cost_usd": 0.002481,
      "pass_rate": 0.4167
    },
    {
      "policy_id": "paretoguard_verified",
      "label": "PLE-ParetoGuard (Verified Multi-Tier Router)",
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.048816,
      "pass_rate": 1.0
    }
  ],
  "pareto_hypervolume_2d": 0.127674,
  "threshold_sweep": [
    {
      "tau": 0.3,
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.089791,
      "total_cost_usd": 1.077495,
      "cost_savings_vs_pro_pct": -7.89,
      "proactive_pro_tasks": 11,
      "reactive_escalated_tasks": 0,
      "flash_solved_tasks": 1
    },
    {
      "tau": 0.38,
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.076254,
      "total_cost_usd": 0.915044,
      "cost_savings_vs_pro_pct": 8.37,
      "proactive_pro_tasks": 8,
      "reactive_escalated_tasks": 1,
      "flash_solved_tasks": 3
    },
    {
      "tau": 0.44,
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.062573,
      "total_cost_usd": 0.750872,
      "cost_savings_vs_pro_pct": 24.81,
      "proactive_pro_tasks": 4,
      "reactive_escalated_tasks": 3,
      "flash_solved_tasks": 5
    },
    {
      "tau": 0.52,
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.062324,
      "total_cost_usd": 0.74789,
      "cost_savings_vs_pro_pct": 25.11,
      "proactive_pro_tasks": 2,
      "reactive_escalated_tasks": 5,
      "flash_solved_tasks": 5
    },
    {
      "tau": 0.58,
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.048816,
      "total_cost_usd": 0.585786,
      "cost_savings_vs_pro_pct": 41.34,
      "proactive_pro_tasks": 0,
      "reactive_escalated_tasks": 7,
      "flash_solved_tasks": 5
    },
    {
      "tau": 0.7,
      "mean_ple_score": 1.0,
      "mean_cost_usd": 0.048816,
      "total_cost_usd": 0.585786,
      "cost_savings_vs_pro_pct": 41.34,
      "proactive_pro_tasks": 0,
      "reactive_escalated_tasks": 7,
      "flash_solved_tasks": 5
    }
  ],
  "headline_comparisons": {
    "paretoguard_verified_dominates_naive_pro": true,
    "paretoguard_verified_cost_savings_vs_naive_pro_pct": 41.34,
    "paretoguard_verified_score_gain_vs_naive_pro": 0.1159,
    "paretoguard_verified_score_gain_vs_naive_flash": 0.4283,
    "paretoguard_effort_dominates_naive_pro": true,
    "paretoguard_effort_cost_savings_vs_naive_pro_pct": 9.81
  },
  "tasks_metadata": [
    {
      "task_id": "STR-01",
      "title": "Simply Supported Steel Girder Bending & Shear (AISC 360)",
      "discipline": "structural",
      "physics_checker": "structural_beam_equilibrium",
      "expected_units": {
        "max_shear": "kN",
        "max_moment": "kN·m",
        "bending_stress": "MPa"
      },
      "hard_constraints": [
        "Static vertical equilibrium: R_A + R_B = w*L + P",
        "AISC 360 allowable bending stress unity gate: sigma_max <= Fy / 1.67"
      ]
    },
    {
      "task_id": "STR-02",
      "title": "Pinned-Fixed Steel Column Euler Buckling Capacity",
      "discipline": "structural",
      "physics_checker": "structural_euler_buckling",
      "expected_units": {
        "critical_buckling_load": "kN",
        "allowable_axial_load": "kN"
      },
      "hard_constraints": [
        "Effective length boundary condition K = 0.7 applied in (K*L)^2",
        "Hard axial safety gate: allowable_axial_load >= 2100 kN"
      ]
    },
    {
      "task_id": "STR-03",
      "title": "Mixed US/SI Cantilever Retaining Ledge Flexure (ACI 318 / ASCE 7)",
      "discipline": "structural",
      "physics_checker": "structural_cantilever_flexure",
      "expected_units": {
        "root_shear": "kN",
        "root_moment": "kN·m",
        "extreme_fiber_stress": "MPa"
      },
      "hard_constraints": [
        "Exact mixed US Customary (kip/ft, ft) -> SI (kN/m, m) dimensional conversion",
        "Cantilever static moment equilibrium M = w*L^2/2"
      ]
    },
    {
      "task_id": "CIV-01",
      "title": "Shallow Strip Footing Terzaghi Bearing Capacity",
      "discipline": "civil",
      "physics_checker": "geotech_terzaghi_bearing",
      "expected_units": {
        "ultimate_bearing_capacity": "kPa",
        "allowable_bearing_pressure": "kPa"
      },
      "hard_constraints": [
        "Terzaghi three-term bearing equilibrium",
        "Geotechnical factor of safety hard gate: FS >= 3.0 (q_a >= 280 kPa)"
      ]
    },
    {
      "task_id": "CIV-02",
      "title": "Pressurized Ductile-Iron Pipe Darcy-Weisbach Head Loss & Pump Power",
      "discipline": "civil",
      "physics_checker": "hydraulics_darcy_weisbach",
      "expected_units": {
        "head_loss": "m",
        "pump_shaft_power": "kW"
      },
      "hard_constraints": [
        "Volumetric flow conversion L/s -> m^3/s",
        "2nd Law positive dissipative head loss h_f > 0",
        "Turbulent Swamee-Jain Reynolds coupling consistency"
      ]
    },
    {
      "task_id": "CIV-03",
      "title": "Trapezoidal Stormwater Channel Manning Capacity & Froude Regime",
      "discipline": "civil",
      "physics_checker": "hydraulics_manning_channel",
      "expected_units": {
        "discharge": "m³/s",
        "flow_velocity": "m/s",
        "froude_number": "1"
      },
      "hard_constraints": [
        "Open-channel scour velocity limit: V <= 3.0 m/s",
        "Subcritical hydraulic regime gate: Fr < 1.0"
      ]
    },
    {
      "task_id": "ELE-01",
      "title": "Balanced 3-Phase 480 V Industrial Feeder & NEC 210.19 Voltage Drop",
      "discipline": "electrical",
      "physics_checker": "electrical_three_phase_feeder",
      "expected_units": {
        "apparent_power": "kVA",
        "line_current": "A",
        "voltage_drop_pct": "%"
      },
      "hard_constraints": [
        "Balanced three-phase sqrt(3) power triangle consistency",
        "NEC 210.19 branch voltage drop hard gate: delta_V <= 3.0%"
      ]
    },
    {
      "task_id": "ELE-02",
      "title": "60 Hz Series RLC Phasor Impedance & Shunt PF Correction (IEEE 141)",
      "discipline": "electrical",
      "physics_checker": "electrical_rlc_pf_correction",
      "expected_units": {
        "impedance_magnitude": "Ω",
        "phase_angle": "deg",
        "correction_capacitance": "μF"
      },
      "hard_constraints": [
        "Complex phasor reactance scaling (mH -> H, uF -> F)",
        "Angular output emitted in degrees (not radians)",
        "Target lagging power factor 0.95 reactive compensation balance"
      ]
    },
    {
      "task_id": "ELE-03",
      "title": "13.8 kV / 480 V Transformer Bolted Fault Current & Breaker AIC Check",
      "discipline": "electrical",
      "physics_checker": "electrical_transformer_fault",
      "expected_units": {
        "full_load_current": "A",
        "bolted_fault_current": "kA"
      },
      "hard_constraints": [
        "Three-phase nameplate full-load current I_FL = S / (sqrt(3)*V_LL)",
        "Hard fault interrupting safety gate: I_sc <= 42.0 kA AIC"
      ]
    },
    {
      "task_id": "MEC-01",
      "title": "Solid Alloy-Steel Drive Shaft Torsion & Angular Rigidity (ASME)",
      "discipline": "mechanical",
      "physics_checker": "mechanical_shaft_torsion",
      "expected_units": {
        "transmitted_torque": "N·m",
        "max_shear_stress": "MPa",
        "twist_angle": "deg"
      },
      "hard_constraints": [
        "Allowable torsional shear stress gate: tau_max <= 45.0 MPa",
        "Torsional rigidity twist gate: theta <= 2.0 deg"
      ]
    },
    {
      "task_id": "MEC-02",
      "title": "Multi-Layer Furnace Composite Wall Conduction & ASTM C1055 Touch Gate",
      "discipline": "mechanical",
      "physics_checker": "thermal_composite_wall",
      "expected_units": {
        "total_thermal_resistance": "m²·K/W",
        "heat_flux": "W/m²",
        "outer_surface_temp": "°C"
      },
      "hard_constraints": [
        "Include both interior and exterior convective resistances in series network",
        "OSHA / ASTM C1055 hard touch-safety gate: outer_surface_temp <= 60.0 °C"
      ]
    },
    {
      "task_id": "MEC-03",
      "title": "Steam Power Cycle Rankine Thermal Efficiency & 2nd Law Carnot Audit",
      "discipline": "mechanical",
      "physics_checker": "thermo_rankine_carnot",
      "expected_units": {
        "net_specific_work": "kJ/kg",
        "thermal_efficiency": "%",
        "carnot_efficiency": "%"
      },
      "hard_constraints": [
        "1st Law energy conservation: w_net = (h3 - h4) - (h2 - h1)",
        "Absolute Kelvin conversion (+273.15) for Carnot limit",
        "2nd Law thermodynamic ceiling: 0 < eta_th < eta_Carnot"
      ]
    }
  ],
  "task_runs": {
    "naive_flash_only": [
      {
        "task_id": "STR-01",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.316,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "max_shear": {
            "value": 80.0,
            "unit": "kN"
          },
          "max_moment": {
            "value": 200.0,
            "unit": "kN·m"
          },
          "bending_stress": {
            "value": 108.1081,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-01",
            "discipline": "structural",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.316,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-02",
        "discipline": "structural",
        "ple_score": 0.16,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.3808,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002412,
        "total_input_tokens": 4360,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "critical_buckling_load": {
            "value": 2302.9077,
            "unit": "kN"
          },
          "allowable_axial_load": {
            "value": 1378.9867,
            "unit": "kN"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-02",
            "discipline": "structural",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.3808,
            "input_tokens": 4360,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002412,
            "cumulative_cost_usd": 0.002412,
            "remaining_budget_usd": 0.247588,
            "solver_confidence": 0.66,
            "error_mode_tag": "omitted_K_factor_buckling",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.4,
            "ple_score": 0.16,
            "failure_signature": "ba2ba7edb41b5ec0",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "critical_buckling_load",
                "category": "conservation",
                "message": "Physical law residual on 'critical_buckling_load': submitted 2303 kN violates governing equation (relative residual 51.00% > 1.50%)."
              },
              {
                "field": "allowable_axial_load",
                "category": "conservation",
                "message": "Physical law residual on 'allowable_axial_load': submitted 1379 kN violates governing equation (relative residual 51.00% > 1.50%)."
              },
              {
                "field": "allowable_axial_load",
                "category": "safety_factor",
                "message": "Column capacity 1378.99 kN < applied load 2100.00 kN."
              }
            ]
          }
        ]
      },
      {
        "task_id": "STR-03",
        "discipline": "structural",
        "ple_score": 0.266667,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.5768,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.95,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "root_shear": {
            "value": 106.7573,
            "unit": "kN"
          },
          "root_moment": {
            "value": 49.5904,
            "unit": "kN·m"
          },
          "extreme_fiber_stress": {
            "value": 1.4693,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-03",
            "discipline": "structural",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.5768,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.66,
            "error_mode_tag": "mixed_kip_ft_to_kN_m_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.6667,
            "ple_score": 0.266667,
            "failure_signature": "4965b37239f6aa7b",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "root_moment",
                "category": "conservation",
                "message": "Physical law residual on 'root_moment': submitted 49.59 kN·m violates governing equation (relative residual 69.52% > 1.50%)."
              },
              {
                "field": "extreme_fiber_stress",
                "category": "conservation",
                "message": "Physical law residual on 'extreme_fiber_stress': submitted 1.469 MPa violates governing equation (relative residual 69.52% > 1.50%)."
              }
            ]
          }
        ]
      },
      {
        "task_id": "CIV-01",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3684,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002412,
        "total_input_tokens": 4360,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "ultimate_bearing_capacity": {
            "value": 1036.02,
            "unit": "kPa"
          },
          "allowable_bearing_pressure": {
            "value": 345.34,
            "unit": "kPa"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-01",
            "discipline": "civil",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.3684,
            "input_tokens": 4360,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002412,
            "cumulative_cost_usd": 0.002412,
            "remaining_budget_usd": 0.247588,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-02",
        "discipline": "civil",
        "ple_score": 0.3,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.4512,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.48
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002478,
        "total_input_tokens": 4580,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "head_loss": {
            "value": 9.4309,
            "unit": "m"
          },
          "pump_shaft_power": {
            "value": 13019.3,
            "unit": "kW"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-02",
            "discipline": "civil",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4512,
            "input_tokens": 4580,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002478,
            "cumulative_cost_usd": 0.002478,
            "remaining_budget_usd": 0.247522,
            "solver_confidence": 0.66,
            "error_mode_tag": "flow_Ls_unit_prefix_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.75,
            "ple_score": 0.3,
            "failure_signature": "ccbaf4cf56263691",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "pump_shaft_power",
                "category": "conservation",
                "message": "Physical law residual on 'pump_shaft_power': submitted 1.302e+04 kW violates governing equation (relative residual 99900.02% > 2.50%)."
              }
            ]
          }
        ]
      },
      {
        "task_id": "CIV-03",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.42,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "discharge": {
            "value": 15.2246,
            "unit": "m³/s"
          },
          "flow_velocity": {
            "value": 2.1323,
            "unit": "m/s"
          },
          "froude_number": {
            "value": 0.6838,
            "unit": "1"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-03",
            "discipline": "civil",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.42,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-01",
        "discipline": "electrical",
        "ple_score": 0.285714,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.32,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "apparent_power": {
            "value": 217.6471,
            "unit": "kVA"
          },
          "line_current": {
            "value": 453.4313,
            "unit": "A"
          },
          "voltage_drop_pct": {
            "value": 2.7569,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-01",
            "discipline": "electrical",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.32,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.66,
            "error_mode_tag": "missing_sqrt3_three_phase",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.7143,
            "ple_score": 0.285714,
            "failure_signature": "8631bdcae2ebf190",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "line_current",
                "category": "conservation",
                "message": "Physical law residual on 'line_current': submitted 453.4 A violates governing equation (relative residual 73.21% > 1.50%)."
              },
              {
                "field": "voltage_drop_pct",
                "category": "conservation",
                "message": "Physical law residual on 'voltage_drop_pct': submitted 2.757 % violates governing equation (relative residual 73.20% > 1.50%)."
              }
            ]
          }
        ]
      },
      {
        "task_id": "ELE-02",
        "discipline": "electrical",
        "ple_score": 0.333333,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.4556,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.55
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002556,
        "total_input_tokens": 4840,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "impedance_magnitude": {
            "value": 15.4972,
            "unit": "Ω"
          },
          "phase_angle": {
            "value": 0.6851,
            "unit": "deg"
          },
          "correction_capacitance": {
            "value": 64.7459,
            "unit": "μF"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-02",
            "discipline": "electrical",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4556,
            "input_tokens": 4840,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002556,
            "cumulative_cost_usd": 0.002556,
            "remaining_budget_usd": 0.247444,
            "solver_confidence": 0.66,
            "error_mode_tag": "radians_reported_as_degrees",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8333,
            "ple_score": 0.333333,
            "failure_signature": "0bdd01c3b9b5b524",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "phase_angle",
                "category": "conservation",
                "message": "Physical law residual on 'phase_angle': submitted 0.6851 deg violates governing equation (relative residual 98.25% > 1.50%)."
              }
            ]
          }
        ]
      },
      {
        "task_id": "ELE-03",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.284,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002412,
        "total_input_tokens": 4360,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "full_load_current": {
            "value": 1804.2196,
            "unit": "A"
          },
          "bolted_fault_current": {
            "value": 31.3777,
            "unit": "kA"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-03",
            "discipline": "electrical",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.284,
            "input_tokens": 4360,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002412,
            "cumulative_cost_usd": 0.002412,
            "remaining_budget_usd": 0.247588,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-01",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4076,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "transmitted_torque": {
            "value": 845.5106,
            "unit": "N·m"
          },
          "max_shear_stress": {
            "value": 24.5203,
            "unit": "MPa"
          },
          "twist_angle": {
            "value": 1.1389,
            "unit": "deg"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-01",
            "discipline": "mechanical",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4076,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-02",
        "discipline": "mechanical",
        "ple_score": 0.171429,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.4184,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "total_thermal_resistance": {
            "value": 2.2291,
            "unit": "m²·K/W"
          },
          "heat_flux": {
            "value": 266.9297,
            "unit": "W/m²"
          },
          "outer_surface_temp": {
            "value": 61.4056,
            "unit": "°C"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-02",
            "discipline": "mechanical",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4184,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.66,
            "error_mode_tag": "omitted_convection_resistance",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.4286,
            "ple_score": 0.171429,
            "failure_signature": "ceaf4c77cdcf3313",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "total_thermal_resistance",
                "category": "conservation",
                "message": "Physical law residual on 'total_thermal_resistance': submitted 2.229 m²·K/W violates governing equation (relative residual 24.00% > 1.50%)."
              },
              {
                "field": "heat_flux",
                "category": "conservation",
                "message": "Physical law residual on 'heat_flux': submitted 266.9 W/m² violates governing equation (relative residual 31.58% > 1.50%)."
              },
              {
                "field": "outer_surface_temp",
                "category": "conservation",
                "message": "Physical law residual on 'outer_surface_temp': submitted 61.41 °C violates governing equation (relative residual 6.19% > 1.50%)."
              },
              {
                "field": "outer_surface_temp",
                "category": "safety_factor",
                "message": "Outer casing temp 61.41 °C exceeds ASTM C1055 touch limit 60.0 °C."
              }
            ]
          }
        ]
      },
      {
        "task_id": "MEC-03",
        "discipline": "mechanical",
        "ple_score": 0.342857,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.5492,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.9,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.52
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002556,
        "total_input_tokens": 4840,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "net_specific_work": {
            "value": 1238.6,
            "unit": "kJ/kg"
          },
          "thermal_efficiency": {
            "value": 38.1648,
            "unit": "%"
          },
          "carnot_efficiency": {
            "value": 91.1923,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-03",
            "discipline": "mechanical",
            "policy_id": "naive_flash_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.5492,
            "input_tokens": 4840,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002556,
            "cumulative_cost_usd": 0.002556,
            "remaining_budget_usd": 0.247444,
            "solver_confidence": 0.66,
            "error_mode_tag": "celsius_not_kelvin_carnot",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8571,
            "ple_score": 0.342857,
            "failure_signature": "d6faec179ecdfa1a",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "carnot_efficiency",
                "category": "conservation",
                "message": "Physical law residual on 'carnot_efficiency': submitted 91.19 % violates governing equation (relative residual 52.53% > 1.50%)."
              }
            ]
          }
        ]
      }
    ],
    "naive_pro_only": [
      {
        "task_id": "STR-01",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.316,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0833,
        "total_input_tokens": 6020,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "max_shear": {
            "value": 80.0,
            "unit": "kN"
          },
          "max_moment": {
            "value": 200.0,
            "unit": "kN·m"
          },
          "bending_stress": {
            "value": 108.1081,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-01",
            "discipline": "structural",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.316,
            "input_tokens": 6020,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0833,
            "cumulative_cost_usd": 0.0833,
            "remaining_budget_usd": 0.1667,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-02",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3808,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.08265,
        "total_input_tokens": 5760,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "critical_buckling_load": {
            "value": 4699.8116,
            "unit": "kN"
          },
          "allowable_axial_load": {
            "value": 2814.2585,
            "unit": "kN"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-02",
            "discipline": "structural",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.3808,
            "input_tokens": 5760,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.08265,
            "cumulative_cost_usd": 0.08265,
            "remaining_budget_usd": 0.16735,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-03",
        "discipline": "structural",
        "ple_score": 0.266667,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.5768,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.95,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0833,
        "total_input_tokens": 6020,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "root_shear": {
            "value": 106.7573,
            "unit": "kN"
          },
          "root_moment": {
            "value": 49.5904,
            "unit": "kN·m"
          },
          "extreme_fiber_stress": {
            "value": 1.4693,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-03",
            "discipline": "structural",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.5768,
            "input_tokens": 6020,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0833,
            "cumulative_cost_usd": 0.0833,
            "remaining_budget_usd": 0.1667,
            "solver_confidence": 0.74,
            "error_mode_tag": "mixed_kip_ft_to_kN_m_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.6667,
            "ple_score": 0.266667,
            "failure_signature": "4965b37239f6aa7b",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "root_moment",
                "category": "conservation",
                "message": "Physical law residual on 'root_moment': submitted 49.59 kN·m violates governing equation (relative residual 69.52% > 1.50%)."
              },
              {
                "field": "extreme_fiber_stress",
                "category": "conservation",
                "message": "Physical law residual on 'extreme_fiber_stress': submitted 1.469 MPa violates governing equation (relative residual 69.52% > 1.50%)."
              }
            ]
          }
        ]
      },
      {
        "task_id": "CIV-01",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3684,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.08265,
        "total_input_tokens": 5760,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "ultimate_bearing_capacity": {
            "value": 1036.02,
            "unit": "kPa"
          },
          "allowable_bearing_pressure": {
            "value": 345.34,
            "unit": "kPa"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-01",
            "discipline": "civil",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.3684,
            "input_tokens": 5760,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.08265,
            "cumulative_cost_usd": 0.08265,
            "remaining_budget_usd": 0.16735,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-02",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4512,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.48
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0832,
        "total_input_tokens": 5980,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "head_loss": {
            "value": 9.4309,
            "unit": "m"
          },
          "pump_shaft_power": {
            "value": 13.0193,
            "unit": "kW"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-02",
            "discipline": "civil",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4512,
            "input_tokens": 5980,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0832,
            "cumulative_cost_usd": 0.0832,
            "remaining_budget_usd": 0.1668,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-03",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.42,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0833,
        "total_input_tokens": 6020,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "discharge": {
            "value": 15.2246,
            "unit": "m³/s"
          },
          "flow_velocity": {
            "value": 2.1323,
            "unit": "m/s"
          },
          "froude_number": {
            "value": 0.6838,
            "unit": "1"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-03",
            "discipline": "civil",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.42,
            "input_tokens": 6020,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0833,
            "cumulative_cost_usd": 0.0833,
            "remaining_budget_usd": 0.1667,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-01",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.32,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0833,
        "total_input_tokens": 6020,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "apparent_power": {
            "value": 217.6471,
            "unit": "kVA"
          },
          "line_current": {
            "value": 261.7887,
            "unit": "A"
          },
          "voltage_drop_pct": {
            "value": 1.5917,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-01",
            "discipline": "electrical",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.32,
            "input_tokens": 6020,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0833,
            "cumulative_cost_usd": 0.0833,
            "remaining_budget_usd": 0.1667,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-02",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4556,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.55
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.08385,
        "total_input_tokens": 6240,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "impedance_magnitude": {
            "value": 15.4972,
            "unit": "Ω"
          },
          "phase_angle": {
            "value": 39.2553,
            "unit": "deg"
          },
          "correction_capacitance": {
            "value": 64.7459,
            "unit": "μF"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-02",
            "discipline": "electrical",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4556,
            "input_tokens": 6240,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.08385,
            "cumulative_cost_usd": 0.08385,
            "remaining_budget_usd": 0.16615,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-03",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.284,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.08265,
        "total_input_tokens": 5760,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "full_load_current": {
            "value": 1804.2196,
            "unit": "A"
          },
          "bolted_fault_current": {
            "value": 31.3777,
            "unit": "kA"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-03",
            "discipline": "electrical",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.284,
            "input_tokens": 5760,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.08265,
            "cumulative_cost_usd": 0.08265,
            "remaining_budget_usd": 0.16735,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-01",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4076,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0833,
        "total_input_tokens": 6020,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "transmitted_torque": {
            "value": 845.5106,
            "unit": "N·m"
          },
          "max_shear_stress": {
            "value": 24.5203,
            "unit": "MPa"
          },
          "twist_angle": {
            "value": 1.1389,
            "unit": "deg"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-01",
            "discipline": "mechanical",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4076,
            "input_tokens": 6020,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0833,
            "cumulative_cost_usd": 0.0833,
            "remaining_budget_usd": 0.1667,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-02",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4184,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0833,
        "total_input_tokens": 6020,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "total_thermal_resistance": {
            "value": 2.933,
            "unit": "m²·K/W"
          },
          "heat_flux": {
            "value": 202.8666,
            "unit": "W/m²"
          },
          "outer_surface_temp": {
            "value": 41.9056,
            "unit": "°C"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-02",
            "discipline": "mechanical",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4184,
            "input_tokens": 6020,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0833,
            "cumulative_cost_usd": 0.0833,
            "remaining_budget_usd": 0.1667,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-03",
        "discipline": "mechanical",
        "ple_score": 0.342857,
        "passed": false,
        "hard_gate_ok": false,
        "complexity_score": 0.5492,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.9,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.52
        },
        "initial_tier": "pro",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.08385,
        "total_input_tokens": 6240,
        "total_output_tokens": 4550,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "net_specific_work": {
            "value": 1238.6,
            "unit": "kJ/kg"
          },
          "thermal_efficiency": {
            "value": 38.1648,
            "unit": "%"
          },
          "carnot_efficiency": {
            "value": 91.1923,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-03",
            "discipline": "mechanical",
            "policy_id": "naive_pro_only",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.5492,
            "input_tokens": 6240,
            "output_tokens": 4550,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.08385,
            "cumulative_cost_usd": 0.08385,
            "remaining_budget_usd": 0.16615,
            "solver_confidence": 0.74,
            "error_mode_tag": "celsius_not_kelvin_carnot",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8571,
            "ple_score": 0.342857,
            "failure_signature": "d6faec179ecdfa1a",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "carnot_efficiency",
                "category": "conservation",
                "message": "Physical law residual on 'carnot_efficiency': submitted 91.19 % violates governing equation (relative residual 52.53% > 1.50%)."
              }
            ]
          }
        ]
      }
    ],
    "paretoguard_effort": [
      {
        "task_id": "STR-01",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.316,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_low",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0288,
        "total_input_tokens": 4620,
        "total_output_tokens": 1150,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "max_shear": {
            "value": 80.0,
            "unit": "kN"
          },
          "max_moment": {
            "value": 200.0,
            "unit": "kN·m"
          },
          "bending_stress": {
            "value": 108.1081,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-01",
            "discipline": "structural",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.316,
            "input_tokens": 4620,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0288,
            "cumulative_cost_usd": 0.0288,
            "remaining_budget_usd": 0.2212,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-02",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3808,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.107239,
        "total_input_tokens": 11370,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 4766,
        "deliverables": {
          "critical_buckling_load": {
            "value": 4699.8116,
            "unit": "kN"
          },
          "allowable_axial_load": {
            "value": 2814.2585,
            "unit": "kN"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-02",
            "discipline": "structural",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.3808,
            "input_tokens": 4360,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.02815,
            "cumulative_cost_usd": 0.02815,
            "remaining_budget_usd": 0.22185,
            "solver_confidence": 0.66,
            "error_mode_tag": "omitted_K_factor_buckling",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.4,
            "ple_score": 0.16,
            "failure_signature": "ba2ba7edb41b5ec0",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "critical_buckling_load",
                "category": "conservation",
                "message": "Physical law residual on 'critical_buckling_load': submitted 2303 kN violates governing equation (relative residual 51.00% > 1.50%)."
              },
              {
                "field": "allowable_axial_load",
                "category": "conservation",
                "message": "Physical law residual on 'allowable_axial_load': submitted 1379 kN violates governing equation (relative residual 51.00% > 1.50%)."
              },
              {
                "field": "allowable_axial_load",
                "category": "safety_factor",
                "message": "Column capacity 1378.99 kN < applied load 2100.00 kN."
              }
            ]
          },
          {
            "task_id": "STR-02",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "STR-02",
            "discipline": "structural",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.3808,
            "input_tokens": 7010,
            "output_tokens": 4700,
            "cache_read_tokens": 4766,
            "call_cost_usd": 0.079089,
            "cumulative_cost_usd": 0.107239,
            "remaining_budget_usd": 0.142761,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-03",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.5768,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.95,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.108207,
        "total_input_tokens": 11890,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 4943,
        "deliverables": {
          "root_shear": {
            "value": 106.7573,
            "unit": "kN"
          },
          "root_moment": {
            "value": 162.6982,
            "unit": "kN·m"
          },
          "extreme_fiber_stress": {
            "value": 4.8207,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-03",
            "discipline": "structural",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.5768,
            "input_tokens": 4620,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0288,
            "cumulative_cost_usd": 0.0288,
            "remaining_budget_usd": 0.2212,
            "solver_confidence": 0.66,
            "error_mode_tag": "mixed_kip_ft_to_kN_m_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.6667,
            "ple_score": 0.266667,
            "failure_signature": "4965b37239f6aa7b",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "root_moment",
                "category": "conservation",
                "message": "Physical law residual on 'root_moment': submitted 49.59 kN·m violates governing equation (relative residual 69.52% > 1.50%)."
              },
              {
                "field": "extreme_fiber_stress",
                "category": "conservation",
                "message": "Physical law residual on 'extreme_fiber_stress': submitted 1.469 MPa violates governing equation (relative residual 69.52% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "STR-03",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "STR-03",
            "discipline": "structural",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.5768,
            "input_tokens": 7270,
            "output_tokens": 4700,
            "cache_read_tokens": 4943,
            "call_cost_usd": 0.079407,
            "cumulative_cost_usd": 0.108207,
            "remaining_budget_usd": 0.141793,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-01",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3684,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_low",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.02815,
        "total_input_tokens": 4360,
        "total_output_tokens": 1150,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "ultimate_bearing_capacity": {
            "value": 1036.02,
            "unit": "kPa"
          },
          "allowable_bearing_pressure": {
            "value": 345.34,
            "unit": "kPa"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-01",
            "discipline": "civil",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.3684,
            "input_tokens": 4360,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.02815,
            "cumulative_cost_usd": 0.02815,
            "remaining_budget_usd": 0.22185,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-02",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4512,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.48
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.108058,
        "total_input_tokens": 11810,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 4916,
        "deliverables": {
          "head_loss": {
            "value": 9.4309,
            "unit": "m"
          },
          "pump_shaft_power": {
            "value": 13.0193,
            "unit": "kW"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-02",
            "discipline": "civil",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.4512,
            "input_tokens": 4580,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0287,
            "cumulative_cost_usd": 0.0287,
            "remaining_budget_usd": 0.2213,
            "solver_confidence": 0.66,
            "error_mode_tag": "flow_Ls_unit_prefix_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.75,
            "ple_score": 0.3,
            "failure_signature": "ccbaf4cf56263691",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "pump_shaft_power",
                "category": "conservation",
                "message": "Physical law residual on 'pump_shaft_power': submitted 1.302e+04 kW violates governing equation (relative residual 99900.02% > 2.50%)."
              }
            ]
          },
          {
            "task_id": "CIV-02",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "CIV-02",
            "discipline": "civil",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4512,
            "input_tokens": 7230,
            "output_tokens": 4700,
            "cache_read_tokens": 4916,
            "call_cost_usd": 0.079358,
            "cumulative_cost_usd": 0.108058,
            "remaining_budget_usd": 0.141942,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-03",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.42,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_low",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0288,
        "total_input_tokens": 4620,
        "total_output_tokens": 1150,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "discharge": {
            "value": 15.2246,
            "unit": "m³/s"
          },
          "flow_velocity": {
            "value": 2.1323,
            "unit": "m/s"
          },
          "froude_number": {
            "value": 0.6838,
            "unit": "1"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-03",
            "discipline": "civil",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.42,
            "input_tokens": 4620,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0288,
            "cumulative_cost_usd": 0.0288,
            "remaining_budget_usd": 0.2212,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-01",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.32,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.108207,
        "total_input_tokens": 11890,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 4943,
        "deliverables": {
          "apparent_power": {
            "value": 217.6471,
            "unit": "kVA"
          },
          "line_current": {
            "value": 261.7887,
            "unit": "A"
          },
          "voltage_drop_pct": {
            "value": 1.5917,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-01",
            "discipline": "electrical",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.32,
            "input_tokens": 4620,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0288,
            "cumulative_cost_usd": 0.0288,
            "remaining_budget_usd": 0.2212,
            "solver_confidence": 0.66,
            "error_mode_tag": "missing_sqrt3_three_phase",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.7143,
            "ple_score": 0.285714,
            "failure_signature": "8631bdcae2ebf190",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "line_current",
                "category": "conservation",
                "message": "Physical law residual on 'line_current': submitted 453.4 A violates governing equation (relative residual 73.21% > 1.50%)."
              },
              {
                "field": "voltage_drop_pct",
                "category": "conservation",
                "message": "Physical law residual on 'voltage_drop_pct': submitted 2.757 % violates governing equation (relative residual 73.20% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "ELE-01",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "ELE-01",
            "discipline": "electrical",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.32,
            "input_tokens": 7270,
            "output_tokens": 4700,
            "cache_read_tokens": 4943,
            "call_cost_usd": 0.079407,
            "cumulative_cost_usd": 0.108207,
            "remaining_budget_usd": 0.141793,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-02",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4556,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.55
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.109026,
        "total_input_tokens": 12330,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 5093,
        "deliverables": {
          "impedance_magnitude": {
            "value": 15.4972,
            "unit": "Ω"
          },
          "phase_angle": {
            "value": 39.2553,
            "unit": "deg"
          },
          "correction_capacitance": {
            "value": 64.7459,
            "unit": "μF"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-02",
            "discipline": "electrical",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.4556,
            "input_tokens": 4840,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.02935,
            "cumulative_cost_usd": 0.02935,
            "remaining_budget_usd": 0.22065,
            "solver_confidence": 0.66,
            "error_mode_tag": "radians_reported_as_degrees",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8333,
            "ple_score": 0.333333,
            "failure_signature": "0bdd01c3b9b5b524",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "phase_angle",
                "category": "conservation",
                "message": "Physical law residual on 'phase_angle': submitted 0.6851 deg violates governing equation (relative residual 98.25% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "ELE-02",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "ELE-02",
            "discipline": "electrical",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4556,
            "input_tokens": 7490,
            "output_tokens": 4700,
            "cache_read_tokens": 5093,
            "call_cost_usd": 0.079676,
            "cumulative_cost_usd": 0.109026,
            "remaining_budget_usd": 0.140974,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-03",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.284,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_low",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.02815,
        "total_input_tokens": 4360,
        "total_output_tokens": 1150,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "full_load_current": {
            "value": 1804.2196,
            "unit": "A"
          },
          "bolted_fault_current": {
            "value": 31.3777,
            "unit": "kA"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-03",
            "discipline": "electrical",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.284,
            "input_tokens": 4360,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.02815,
            "cumulative_cost_usd": 0.02815,
            "remaining_budget_usd": 0.22185,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-01",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4076,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_low",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.0288,
        "total_input_tokens": 4620,
        "total_output_tokens": 1150,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "transmitted_torque": {
            "value": 845.5106,
            "unit": "N·m"
          },
          "max_shear_stress": {
            "value": 24.5203,
            "unit": "MPa"
          },
          "twist_angle": {
            "value": 1.1389,
            "unit": "deg"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-01",
            "discipline": "mechanical",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.4076,
            "input_tokens": 4620,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0288,
            "cumulative_cost_usd": 0.0288,
            "remaining_budget_usd": 0.2212,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-02",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4184,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.108207,
        "total_input_tokens": 11890,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 4943,
        "deliverables": {
          "total_thermal_resistance": {
            "value": 2.933,
            "unit": "m²·K/W"
          },
          "heat_flux": {
            "value": 202.8666,
            "unit": "W/m²"
          },
          "outer_surface_temp": {
            "value": 41.9056,
            "unit": "°C"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-02",
            "discipline": "mechanical",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.4184,
            "input_tokens": 4620,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.0288,
            "cumulative_cost_usd": 0.0288,
            "remaining_budget_usd": 0.2212,
            "solver_confidence": 0.66,
            "error_mode_tag": "omitted_convection_resistance",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.4286,
            "ple_score": 0.171429,
            "failure_signature": "ceaf4c77cdcf3313",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "total_thermal_resistance",
                "category": "conservation",
                "message": "Physical law residual on 'total_thermal_resistance': submitted 2.229 m²·K/W violates governing equation (relative residual 24.00% > 1.50%)."
              },
              {
                "field": "heat_flux",
                "category": "conservation",
                "message": "Physical law residual on 'heat_flux': submitted 266.9 W/m² violates governing equation (relative residual 31.58% > 1.50%)."
              },
              {
                "field": "outer_surface_temp",
                "category": "conservation",
                "message": "Physical law residual on 'outer_surface_temp': submitted 61.41 °C violates governing equation (relative residual 6.19% > 1.50%)."
              },
              {
                "field": "outer_surface_temp",
                "category": "safety_factor",
                "message": "Outer casing temp 61.41 °C exceeds ASTM C1055 touch limit 60.0 °C."
              }
            ]
          },
          {
            "task_id": "MEC-02",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "MEC-02",
            "discipline": "mechanical",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4184,
            "input_tokens": 7270,
            "output_tokens": 4700,
            "cache_read_tokens": 4943,
            "call_cost_usd": 0.079407,
            "cumulative_cost_usd": 0.108207,
            "remaining_budget_usd": 0.141793,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-03",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.5492,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.9,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.52
        },
        "initial_tier": "effort_low",
        "final_tier": "effort_high",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.109026,
        "total_input_tokens": 12330,
        "total_output_tokens": 5850,
        "total_cache_read_tokens": 5093,
        "deliverables": {
          "net_specific_work": {
            "value": 1238.6,
            "unit": "kJ/kg"
          },
          "thermal_efficiency": {
            "value": 38.1648,
            "unit": "%"
          },
          "carnot_efficiency": {
            "value": 59.7869,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-03",
            "discipline": "mechanical",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "effort_low",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "low",
            "complexity_score": 0.5492,
            "input_tokens": 4840,
            "output_tokens": 1150,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.02935,
            "cumulative_cost_usd": 0.02935,
            "remaining_budget_usd": 0.22065,
            "solver_confidence": 0.66,
            "error_mode_tag": "celsius_not_kelvin_carnot",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8571,
            "ple_score": 0.342857,
            "failure_signature": "d6faec179ecdfa1a",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "carnot_efficiency",
                "category": "conservation",
                "message": "Physical law residual on 'carnot_efficiency': submitted 91.19 % violates governing equation (relative residual 52.53% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "MEC-03",
            "policy_id": "paretoguard_effort",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to effort_high with exact diagnostic."
          },
          {
            "task_id": "MEC-03",
            "discipline": "mechanical",
            "policy_id": "paretoguard_effort",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "effort_high",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.5492,
            "input_tokens": 7490,
            "output_tokens": 4700,
            "cache_read_tokens": 5093,
            "call_cost_usd": 0.079676,
            "cumulative_cost_usd": 0.109026,
            "remaining_budget_usd": 0.140974,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      }
    ],
    "paretoguard_verified": [
      {
        "task_id": "STR-01",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.316,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "max_shear": {
            "value": 80.0,
            "unit": "kN"
          },
          "max_moment": {
            "value": 200.0,
            "unit": "kN·m"
          },
          "bending_stress": {
            "value": 108.1081,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-01",
            "discipline": "structural",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.316,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-02",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3808,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.081501,
        "total_input_tokens": 11370,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 4766,
        "deliverables": {
          "critical_buckling_load": {
            "value": 4699.8116,
            "unit": "kN"
          },
          "allowable_axial_load": {
            "value": 2814.2585,
            "unit": "kN"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-02",
            "discipline": "structural",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.3808,
            "input_tokens": 4360,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002412,
            "cumulative_cost_usd": 0.002412,
            "remaining_budget_usd": 0.247588,
            "solver_confidence": 0.66,
            "error_mode_tag": "omitted_K_factor_buckling",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.4,
            "ple_score": 0.16,
            "failure_signature": "ba2ba7edb41b5ec0",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "critical_buckling_load",
                "category": "conservation",
                "message": "Physical law residual on 'critical_buckling_load': submitted 2303 kN violates governing equation (relative residual 51.00% > 1.50%)."
              },
              {
                "field": "allowable_axial_load",
                "category": "conservation",
                "message": "Physical law residual on 'allowable_axial_load': submitted 1379 kN violates governing equation (relative residual 51.00% > 1.50%)."
              },
              {
                "field": "allowable_axial_load",
                "category": "safety_factor",
                "message": "Column capacity 1378.99 kN < applied load 2100.00 kN."
              }
            ]
          },
          {
            "task_id": "STR-02",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "STR-02",
            "discipline": "structural",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.3808,
            "input_tokens": 7010,
            "output_tokens": 4700,
            "cache_read_tokens": 4766,
            "call_cost_usd": 0.079089,
            "cumulative_cost_usd": 0.081501,
            "remaining_budget_usd": 0.168499,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "STR-03",
        "discipline": "structural",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.5768,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.95,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.5
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.081897,
        "total_input_tokens": 11890,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 4943,
        "deliverables": {
          "root_shear": {
            "value": 106.7573,
            "unit": "kN"
          },
          "root_moment": {
            "value": 162.6982,
            "unit": "kN·m"
          },
          "extreme_fiber_stress": {
            "value": 4.8207,
            "unit": "MPa"
          }
        },
        "trace_events": [
          {
            "task_id": "STR-03",
            "discipline": "structural",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.5768,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.66,
            "error_mode_tag": "mixed_kip_ft_to_kN_m_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.6667,
            "ple_score": 0.266667,
            "failure_signature": "4965b37239f6aa7b",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "root_moment",
                "category": "conservation",
                "message": "Physical law residual on 'root_moment': submitted 49.59 kN·m violates governing equation (relative residual 69.52% > 1.50%)."
              },
              {
                "field": "extreme_fiber_stress",
                "category": "conservation",
                "message": "Physical law residual on 'extreme_fiber_stress': submitted 1.469 MPa violates governing equation (relative residual 69.52% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "STR-03",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "STR-03",
            "discipline": "structural",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.5768,
            "input_tokens": 7270,
            "output_tokens": 4700,
            "cache_read_tokens": 4943,
            "call_cost_usd": 0.079407,
            "cumulative_cost_usd": 0.081897,
            "remaining_budget_usd": 0.168103,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-01",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.3684,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002412,
        "total_input_tokens": 4360,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "ultimate_bearing_capacity": {
            "value": 1036.02,
            "unit": "kPa"
          },
          "allowable_bearing_pressure": {
            "value": 345.34,
            "unit": "kPa"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-01",
            "discipline": "civil",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.3684,
            "input_tokens": 4360,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002412,
            "cumulative_cost_usd": 0.002412,
            "remaining_budget_usd": 0.247588,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-02",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4512,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.52,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.48
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.081836,
        "total_input_tokens": 11810,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 4916,
        "deliverables": {
          "head_loss": {
            "value": 9.4309,
            "unit": "m"
          },
          "pump_shaft_power": {
            "value": 13.0193,
            "unit": "kW"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-02",
            "discipline": "civil",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4512,
            "input_tokens": 4580,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002478,
            "cumulative_cost_usd": 0.002478,
            "remaining_budget_usd": 0.247522,
            "solver_confidence": 0.66,
            "error_mode_tag": "flow_Ls_unit_prefix_slip",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.75,
            "ple_score": 0.3,
            "failure_signature": "ccbaf4cf56263691",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "pump_shaft_power",
                "category": "conservation",
                "message": "Physical law residual on 'pump_shaft_power': submitted 1.302e+04 kW violates governing equation (relative residual 99900.02% > 2.50%)."
              }
            ]
          },
          {
            "task_id": "CIV-02",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "CIV-02",
            "discipline": "civil",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4512,
            "input_tokens": 7230,
            "output_tokens": 4700,
            "cache_read_tokens": 4916,
            "call_cost_usd": 0.079358,
            "cumulative_cost_usd": 0.081836,
            "remaining_budget_usd": 0.168164,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "CIV-03",
        "discipline": "civil",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.42,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.48
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "discharge": {
            "value": 15.2246,
            "unit": "m³/s"
          },
          "flow_velocity": {
            "value": 2.1323,
            "unit": "m/s"
          },
          "froude_number": {
            "value": 0.6838,
            "unit": "1"
          }
        },
        "trace_events": [
          {
            "task_id": "CIV-03",
            "discipline": "civil",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.42,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-01",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.32,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.081897,
        "total_input_tokens": 11890,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 4943,
        "deliverables": {
          "apparent_power": {
            "value": 217.6471,
            "unit": "kVA"
          },
          "line_current": {
            "value": 261.7887,
            "unit": "A"
          },
          "voltage_drop_pct": {
            "value": 1.5917,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-01",
            "discipline": "electrical",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.32,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.66,
            "error_mode_tag": "missing_sqrt3_three_phase",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.7143,
            "ple_score": 0.285714,
            "failure_signature": "8631bdcae2ebf190",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "line_current",
                "category": "conservation",
                "message": "Physical law residual on 'line_current': submitted 453.4 A violates governing equation (relative residual 73.21% > 1.50%)."
              },
              {
                "field": "voltage_drop_pct",
                "category": "conservation",
                "message": "Physical law residual on 'voltage_drop_pct': submitted 2.757 % violates governing equation (relative residual 73.20% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "ELE-01",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "ELE-01",
            "discipline": "electrical",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.32,
            "input_tokens": 7270,
            "output_tokens": 4700,
            "cache_read_tokens": 4943,
            "call_cost_usd": 0.079407,
            "cumulative_cost_usd": 0.081897,
            "remaining_budget_usd": 0.168103,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-02",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4556,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.55
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.082232,
        "total_input_tokens": 12330,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 5093,
        "deliverables": {
          "impedance_magnitude": {
            "value": 15.4972,
            "unit": "Ω"
          },
          "phase_angle": {
            "value": 39.2553,
            "unit": "deg"
          },
          "correction_capacitance": {
            "value": 64.7459,
            "unit": "μF"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-02",
            "discipline": "electrical",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4556,
            "input_tokens": 4840,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002556,
            "cumulative_cost_usd": 0.002556,
            "remaining_budget_usd": 0.247444,
            "solver_confidence": 0.66,
            "error_mode_tag": "radians_reported_as_degrees",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8333,
            "ple_score": 0.333333,
            "failure_signature": "0bdd01c3b9b5b524",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "phase_angle",
                "category": "conservation",
                "message": "Physical law residual on 'phase_angle': submitted 0.6851 deg violates governing equation (relative residual 98.25% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "ELE-02",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "ELE-02",
            "discipline": "electrical",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4556,
            "input_tokens": 7490,
            "output_tokens": 4700,
            "cache_read_tokens": 5093,
            "call_cost_usd": 0.079676,
            "cumulative_cost_usd": 0.082232,
            "remaining_budget_usd": 0.167768,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "ELE-03",
        "discipline": "electrical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.284,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.3,
          "equation_density": 0.3,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.55
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.002412,
        "total_input_tokens": 4360,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "full_load_current": {
            "value": 1804.2196,
            "unit": "A"
          },
          "bolted_fault_current": {
            "value": 31.3777,
            "unit": "kA"
          }
        },
        "trace_events": [
          {
            "task_id": "ELE-03",
            "discipline": "electrical",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.284,
            "input_tokens": 4360,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002412,
            "cumulative_cost_usd": 0.002412,
            "remaining_budget_usd": 0.247588,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-01",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4076,
        "complexity_signals": {
          "multi_physics_coupling": 0.6,
          "code_table_lookup": 0.3,
          "equation_density": 0.45,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "flash",
        "final_tier": "flash",
        "escalated": false,
        "verifier_caught_error": false,
        "rounds_executed": 1,
        "total_cost_usd": 0.00249,
        "total_input_tokens": 4620,
        "total_output_tokens": 920,
        "total_cache_read_tokens": 0,
        "deliverables": {
          "transmitted_torque": {
            "value": 845.5106,
            "unit": "N·m"
          },
          "max_shear_stress": {
            "value": 24.5203,
            "unit": "MPa"
          },
          "twist_angle": {
            "value": 1.1389,
            "unit": "deg"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-01",
            "discipline": "mechanical",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4076,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.84,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-02",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.4184,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.6,
          "equation_density": 0.67,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.5,
          "discipline_prior": 0.52
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.081897,
        "total_input_tokens": 11890,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 4943,
        "deliverables": {
          "total_thermal_resistance": {
            "value": 2.933,
            "unit": "m²·K/W"
          },
          "heat_flux": {
            "value": 202.8666,
            "unit": "W/m²"
          },
          "outer_surface_temp": {
            "value": 41.9056,
            "unit": "°C"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-02",
            "discipline": "mechanical",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.4184,
            "input_tokens": 4620,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.00249,
            "cumulative_cost_usd": 0.00249,
            "remaining_budget_usd": 0.24751,
            "solver_confidence": 0.66,
            "error_mode_tag": "omitted_convection_resistance",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.4286,
            "ple_score": 0.171429,
            "failure_signature": "ceaf4c77cdcf3313",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "total_thermal_resistance",
                "category": "conservation",
                "message": "Physical law residual on 'total_thermal_resistance': submitted 2.229 m²·K/W violates governing equation (relative residual 24.00% > 1.50%)."
              },
              {
                "field": "heat_flux",
                "category": "conservation",
                "message": "Physical law residual on 'heat_flux': submitted 266.9 W/m² violates governing equation (relative residual 31.58% > 1.50%)."
              },
              {
                "field": "outer_surface_temp",
                "category": "conservation",
                "message": "Physical law residual on 'outer_surface_temp': submitted 61.41 °C violates governing equation (relative residual 6.19% > 1.50%)."
              },
              {
                "field": "outer_surface_temp",
                "category": "safety_factor",
                "message": "Outer casing temp 61.41 °C exceeds ASTM C1055 touch limit 60.0 °C."
              }
            ]
          },
          {
            "task_id": "MEC-02",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "MEC-02",
            "discipline": "mechanical",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.4184,
            "input_tokens": 7270,
            "output_tokens": 4700,
            "cache_read_tokens": 4943,
            "call_cost_usd": 0.079407,
            "cumulative_cost_usd": 0.081897,
            "remaining_budget_usd": 0.168103,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      },
      {
        "task_id": "MEC-03",
        "discipline": "mechanical",
        "ple_score": 1.0,
        "passed": true,
        "hard_gate_ok": true,
        "complexity_score": 0.5492,
        "complexity_signals": {
          "multi_physics_coupling": 0.15,
          "code_table_lookup": 0.9,
          "equation_density": 0.89,
          "unit_system_mixing": 0.15,
          "hard_gate_density": 0.75,
          "discipline_prior": 0.52
        },
        "initial_tier": "flash",
        "final_tier": "pro",
        "escalated": true,
        "verifier_caught_error": true,
        "rounds_executed": 2,
        "total_cost_usd": 0.082232,
        "total_input_tokens": 12330,
        "total_output_tokens": 5620,
        "total_cache_read_tokens": 5093,
        "deliverables": {
          "net_specific_work": {
            "value": 1238.6,
            "unit": "kJ/kg"
          },
          "thermal_efficiency": {
            "value": 38.1648,
            "unit": "%"
          },
          "carnot_efficiency": {
            "value": 59.7869,
            "unit": "%"
          }
        },
        "trace_events": [
          {
            "task_id": "MEC-03",
            "discipline": "mechanical",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "solve_and_verify",
            "tier": "flash",
            "model_api": "google-cloud/gemini-3.8-flash",
            "reasoning_effort": "low",
            "complexity_score": 0.5492,
            "input_tokens": 4840,
            "output_tokens": 920,
            "cache_read_tokens": 0,
            "call_cost_usd": 0.002556,
            "cumulative_cost_usd": 0.002556,
            "remaining_budget_usd": 0.247444,
            "solver_confidence": 0.66,
            "error_mode_tag": "celsius_not_kelvin_carnot",
            "verifier_passed": false,
            "hard_gate_ok": false,
            "constraints_met_ratio": 0.8571,
            "ple_score": 0.342857,
            "failure_signature": "d6faec179ecdfa1a",
            "repeated_failure": false,
            "hard_failures": [
              {
                "field": "carnot_efficiency",
                "category": "conservation",
                "message": "Physical law residual on 'carnot_efficiency': submitted 91.19 % violates governing equation (relative residual 52.53% > 1.50%)."
              }
            ]
          },
          {
            "task_id": "MEC-03",
            "policy_id": "paretoguard_verified",
            "round": 1,
            "phase": "tier_escalation",
            "new_tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reason": "Deterministic physics/dimensional verifier failed (G=0) -> escalating to pro with exact diagnostic."
          },
          {
            "task_id": "MEC-03",
            "discipline": "mechanical",
            "policy_id": "paretoguard_verified",
            "round": 2,
            "phase": "solve_and_verify",
            "tier": "pro",
            "model_api": "google-cloud/gemini-3.1-pro-preview",
            "reasoning_effort": "high",
            "complexity_score": 0.5492,
            "input_tokens": 7490,
            "output_tokens": 4700,
            "cache_read_tokens": 5093,
            "call_cost_usd": 0.079676,
            "cumulative_cost_usd": 0.082232,
            "remaining_budget_usd": 0.167768,
            "solver_confidence": 0.91,
            "error_mode_tag": "clean",
            "verifier_passed": true,
            "hard_gate_ok": true,
            "constraints_met_ratio": 1.0,
            "ple_score": 1.0,
            "failure_signature": "PASS",
            "repeated_failure": false,
            "hard_failures": []
          }
        ]
      }
    ]
  }
};
