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

"""Zero-dependency SI & US Customary dimensional algebra and unit conversion.

Supports optional SymPy / SciPy acceleration when installed while guaranteeing
100% deterministic offline execution using the Python standard library alone.
"""

from __future__ import annotations

from dataclasses import dataclass
import math
import re
from typing import Mapping

try:
  import sympy as _sympy  # type: ignore[import-not-found]

  HAS_SYMPY = True
except ImportError:  # pragma: no cover - optional acceleration
  _sympy = None
  HAS_SYMPY = False

try:
  import scipy as _scipy  # type: ignore[import-not-found]

  HAS_SCIPY = True
except ImportError:  # pragma: no cover - optional acceleration
  _scipy = None
  HAS_SCIPY = False


class DimensionError(ValueError):
  """Raised when two physical quantities have incompatible dimensions."""


class UnknownUnitError(ValueError):
  """Raised when a unit token cannot be parsed or resolved."""


@dataclass(frozen=True)
class Dimension:
  """SI base-dimension exponent vector: (M, L, T, I, Theta)."""

  mass: int = 0
  length: int = 0
  time: int = 0
  current: int = 0
  temperature: int = 0

  def __mul__(self, other: Dimension) -> Dimension:
    return Dimension(
        mass=self.mass + other.mass,
        length=self.length + other.length,
        time=self.time + other.time,
        current=self.current + other.current,
        temperature=self.temperature + other.temperature,
    )

  def __truediv__(self, other: Dimension) -> Dimension:
    return Dimension(
        mass=self.mass - other.mass,
        length=self.length - other.length,
        time=self.time - other.time,
        current=self.current - other.current,
        temperature=self.temperature - other.temperature,
    )

  def __pow__(self, power: int) -> Dimension:
    if not isinstance(power, int):
      raise TypeError("Dimension exponents must be integers")
    return Dimension(
        mass=self.mass * power,
        length=self.length * power,
        time=self.time * power,
        current=self.current * power,
        temperature=self.temperature * power,
    )

  @property
  def is_dimensionless(self) -> bool:
    return self == DIMENSIONLESS

  def format_si(self) -> str:
    """Formats the dimension vector as readable SI base notation."""
    symbols = (
        ("M", self.mass),
        ("L", self.length),
        ("T", self.time),
        ("I", self.current),
        ("Θ", self.temperature),
    )
    parts = []
    for sym, exp in symbols:
      if exp == 1:
        parts.append(sym)
      elif exp != 0:
        parts.append(f"{sym}^{exp}")
    return "·".join(parts) if parts else "1 (dimensionless)"


# Canonical physical dimensions
DIMENSIONLESS = Dimension()
MASS = Dimension(mass=1)
LENGTH = Dimension(length=1)
AREA = Dimension(length=2)
VOLUME = Dimension(length=3)
SECOND_MOMENT = Dimension(length=4)
TIME = Dimension(time=1)
FREQUENCY = Dimension(time=-1)
VELOCITY = Dimension(length=1, time=-1)
ACCELERATION = Dimension(length=1, time=-2)
VOLUMETRIC_FLOW = Dimension(length=3, time=-1)
DENSITY = Dimension(mass=1, length=-3)
FORCE = Dimension(mass=1, length=1, time=-2)
LINE_LOAD = Dimension(mass=1, time=-2)
SPECIFIC_WEIGHT = Dimension(mass=1, length=-2, time=-2)
PRESSURE = Dimension(mass=1, length=-1, time=-2)
ENERGY_TORQUE = Dimension(mass=1, length=2, time=-2)
SPECIFIC_ENERGY = Dimension(length=2, time=-2)
POWER = Dimension(mass=1, length=2, time=-3)
HEAT_FLUX = Dimension(mass=1, time=-3)
DYNAMIC_VISCOSITY = Dimension(mass=1, length=-1, time=-1)
CURRENT = Dimension(current=1)
VOLTAGE = Dimension(mass=1, length=2, time=-3, current=-1)
IMPEDANCE = Dimension(mass=1, length=2, time=-3, current=-2)
CAPACITANCE = Dimension(mass=-1, length=-2, time=4, current=2)
INDUCTANCE = Dimension(mass=1, length=2, time=-2, current=-2)
TEMPERATURE = Dimension(temperature=1)
THERMAL_CONDUCTIVITY = Dimension(mass=1, length=1, time=-3, temperature=-1)
HEAT_TRANSFER_COEFF = Dimension(mass=1, time=-3, temperature=-1)
THERMAL_RESISTANCE_AREA = Dimension(mass=-1, time=3, temperature=1)


@dataclass(frozen=True)
class UnitSpec:
  """Linear affine unit definition relative to SI coherent base unit."""

  symbol: str
  dimension: Dimension
  scale_to_si: float
  offset_to_si: float = 0.0
  category: str = "general"


# Exact conversion constants (NIST SP 811 / ISO 80000)
_LB_TO_KG = 0.45359237
_FT_TO_M = 0.3048
_IN_TO_M = 0.0254
_G0 = 9.80665
_LBF_TO_N = _LB_TO_KG * _G0
_KIP_TO_N = 1000.0 * _LBF_TO_N
_PSI_TO_PA = _LBF_TO_N / (_IN_TO_M ** 2)
_KSI_TO_PA = 1000.0 * _PSI_TO_PA
_PSF_TO_PA = _LBF_TO_N / (_FT_TO_M ** 2)
_BTU_TO_J = 1055.05585262
_HP_TO_W = 745.6998715822702
_GAL_TO_M3 = 0.003785411784


UNIT_REGISTRY: dict[str, UnitSpec] = {
    # Dimensionless / angle / ratio
    "": UnitSpec("", DIMENSIONLESS, 1.0, category="dimensionless"),
    "1": UnitSpec("1", DIMENSIONLESS, 1.0, category="dimensionless"),
    "dimensionless": UnitSpec("1", DIMENSIONLESS, 1.0, category="dimensionless"),
    "ratio": UnitSpec("ratio", DIMENSIONLESS, 1.0, category="dimensionless"),
    "rad": UnitSpec("rad", DIMENSIONLESS, 1.0, category="angle"),
    "deg": UnitSpec("deg", DIMENSIONLESS, math.pi / 180.0, category="angle"),
    "°": UnitSpec("deg", DIMENSIONLESS, math.pi / 180.0, category="angle"),
    "%": UnitSpec("%", DIMENSIONLESS, 0.01, category="ratio"),
    "percent": UnitSpec("%", DIMENSIONLESS, 0.01, category="ratio"),
    # Mass
    "kg": UnitSpec("kg", MASS, 1.0, category="mass"),
    "g": UnitSpec("g", MASS, 1e-3, category="mass"),
    "t": UnitSpec("t", MASS, 1e3, category="mass"),
    "lb": UnitSpec("lb", MASS, _LB_TO_KG, category="mass"),
    "lbm": UnitSpec("lbm", MASS, _LB_TO_KG, category="mass"),
    # Length
    "m": UnitSpec("m", LENGTH, 1.0, category="length"),
    "mm": UnitSpec("mm", LENGTH, 1e-3, category="length"),
    "cm": UnitSpec("cm", LENGTH, 1e-2, category="length"),
    "km": UnitSpec("km", LENGTH, 1e3, category="length"),
    "in": UnitSpec("in", LENGTH, _IN_TO_M, category="length"),
    "ft": UnitSpec("ft", LENGTH, _FT_TO_M, category="length"),
    # Area / Volume / Second moment
    "m2": UnitSpec("m²", AREA, 1.0, category="area"),
    "m^2": UnitSpec("m²", AREA, 1.0, category="area"),
    "m²": UnitSpec("m²", AREA, 1.0, category="area"),
    "mm2": UnitSpec("mm²", AREA, 1e-6, category="area"),
    "mm^2": UnitSpec("mm²", AREA, 1e-6, category="area"),
    "mm²": UnitSpec("mm²", AREA, 1e-6, category="area"),
    "cm2": UnitSpec("cm²", AREA, 1e-4, category="area"),
    "in2": UnitSpec("in²", AREA, _IN_TO_M ** 2, category="area"),
    "ft2": UnitSpec("ft²", AREA, _FT_TO_M ** 2, category="area"),
    "m3": UnitSpec("m³", VOLUME, 1.0, category="volume"),
    "m^3": UnitSpec("m³", VOLUME, 1.0, category="volume"),
    "m³": UnitSpec("m³", VOLUME, 1.0, category="volume"),
    "L": UnitSpec("L", VOLUME, 1e-3, category="volume"),
    "m4": UnitSpec("m⁴", SECOND_MOMENT, 1.0, category="section"),
    "m^4": UnitSpec("m⁴", SECOND_MOMENT, 1.0, category="section"),
    "mm4": UnitSpec("mm⁴", SECOND_MOMENT, 1e-12, category="section"),
    "in4": UnitSpec("in⁴", SECOND_MOMENT, _IN_TO_M ** 4, category="section"),
    # Time / Frequency
    "s": UnitSpec("s", TIME, 1.0, category="time"),
    "ms": UnitSpec("ms", TIME, 1e-3, category="time"),
    "min": UnitSpec("min", TIME, 60.0, category="time"),
    "h": UnitSpec("h", TIME, 3600.0, category="time"),
    "hr": UnitSpec("hr", TIME, 3600.0, category="time"),
    "Hz": UnitSpec("Hz", FREQUENCY, 1.0, category="frequency"),
    "kHz": UnitSpec("kHz", FREQUENCY, 1e3, category="frequency"),
    "rad/s": UnitSpec("rad/s", FREQUENCY, 1.0, category="angular_velocity"),
    "rpm": UnitSpec("rpm", FREQUENCY, 2.0 * math.pi / 60.0, category="angular_velocity"),
    # Velocity / Flow
    "m/s": UnitSpec("m/s", VELOCITY, 1.0, category="velocity"),
    "ft/s": UnitSpec("ft/s", VELOCITY, _FT_TO_M, category="velocity"),
    "m/s2": UnitSpec("m/s²", ACCELERATION, 1.0, category="acceleration"),
    "m/s^2": UnitSpec("m/s²", ACCELERATION, 1.0, category="acceleration"),
    "m3/s": UnitSpec("m³/s", VOLUMETRIC_FLOW, 1.0, category="flow"),
    "m^3/s": UnitSpec("m³/s", VOLUMETRIC_FLOW, 1.0, category="flow"),
    "m³/s": UnitSpec("m³/s", VOLUMETRIC_FLOW, 1.0, category="flow"),
    "L/s": UnitSpec("L/s", VOLUMETRIC_FLOW, 1e-3, category="flow"),
    "gpm": UnitSpec("gpm", VOLUMETRIC_FLOW, _GAL_TO_M3 / 60.0, category="flow"),
    "cfs": UnitSpec("cfs", VOLUMETRIC_FLOW, _FT_TO_M ** 3, category="flow"),
    # Density / Specific weight / Viscosity
    "kg/m3": UnitSpec("kg/m³", DENSITY, 1.0, category="density"),
    "kg/m^3": UnitSpec("kg/m³", DENSITY, 1.0, category="density"),
    "kg/m³": UnitSpec("kg/m³", DENSITY, 1.0, category="density"),
    "N/m3": UnitSpec("N/m³", SPECIFIC_WEIGHT, 1.0, category="specific_weight"),
    "kN/m3": UnitSpec("kN/m³", SPECIFIC_WEIGHT, 1e3, category="specific_weight"),
    "kN/m³": UnitSpec("kN/m³", SPECIFIC_WEIGHT, 1e3, category="specific_weight"),
    "pcf": UnitSpec("pcf", SPECIFIC_WEIGHT, _LBF_TO_N / (_FT_TO_M ** 3), category="specific_weight"),
    "Pa·s": UnitSpec("Pa·s", DYNAMIC_VISCOSITY, 1.0, category="viscosity"),
    "Pa*s": UnitSpec("Pa·s", DYNAMIC_VISCOSITY, 1.0, category="viscosity"),
    # Force & distributed line load
    "N": UnitSpec("N", FORCE, 1.0, category="force"),
    "kN": UnitSpec("kN", FORCE, 1e3, category="force"),
    "MN": UnitSpec("MN", FORCE, 1e6, category="force"),
    "lbf": UnitSpec("lbf", FORCE, _LBF_TO_N, category="force"),
    "kip": UnitSpec("kip", FORCE, _KIP_TO_N, category="force"),
    "kips": UnitSpec("kip", FORCE, _KIP_TO_N, category="force"),
    "N/m": UnitSpec("N/m", LINE_LOAD, 1.0, category="line_load"),
    "kN/m": UnitSpec("kN/m", LINE_LOAD, 1e3, category="line_load"),
    "kip/ft": UnitSpec("kip/ft", LINE_LOAD, _KIP_TO_N / _FT_TO_M, category="line_load"),
    "plf": UnitSpec("plf", LINE_LOAD, _LBF_TO_N / _FT_TO_M, category="line_load"),
    # Pressure / Stress / Modulus
    "Pa": UnitSpec("Pa", PRESSURE, 1.0, category="pressure"),
    "kPa": UnitSpec("kPa", PRESSURE, 1e3, category="pressure"),
    "MPa": UnitSpec("MPa", PRESSURE, 1e6, category="pressure"),
    "GPa": UnitSpec("GPa", PRESSURE, 1e9, category="pressure"),
    "bar": UnitSpec("bar", PRESSURE, 1e5, category="pressure"),
    "psi": UnitSpec("psi", PRESSURE, _PSI_TO_PA, category="pressure"),
    "ksi": UnitSpec("ksi", PRESSURE, _KSI_TO_PA, category="pressure"),
    "psf": UnitSpec("psf", PRESSURE, _PSF_TO_PA, category="pressure"),
    "ksf": UnitSpec("ksf", PRESSURE, 1000.0 * _PSF_TO_PA, category="pressure"),
    # Energy / Moment / Torque
    "J": UnitSpec("J", ENERGY_TORQUE, 1.0, category="energy"),
    "kJ": UnitSpec("kJ", ENERGY_TORQUE, 1e3, category="energy"),
    "MJ": UnitSpec("MJ", ENERGY_TORQUE, 1e6, category="energy"),
    "BTU": UnitSpec("BTU", ENERGY_TORQUE, _BTU_TO_J, category="energy"),
    "N·m": UnitSpec("N·m", ENERGY_TORQUE, 1.0, category="moment"),
    "N*m": UnitSpec("N·m", ENERGY_TORQUE, 1.0, category="moment"),
    "Nm": UnitSpec("N·m", ENERGY_TORQUE, 1.0, category="moment"),
    "kN·m": UnitSpec("kN·m", ENERGY_TORQUE, 1e3, category="moment"),
    "kN*m": UnitSpec("kN·m", ENERGY_TORQUE, 1e3, category="moment"),
    "kNm": UnitSpec("kN·m", ENERGY_TORQUE, 1e3, category="moment"),
    "lbf·ft": UnitSpec("lbf·ft", ENERGY_TORQUE, _LBF_TO_N * _FT_TO_M, category="moment"),
    "kip·ft": UnitSpec("kip·ft", ENERGY_TORQUE, _KIP_TO_N * _FT_TO_M, category="moment"),
    "kip*ft": UnitSpec("kip·ft", ENERGY_TORQUE, _KIP_TO_N * _FT_TO_M, category="moment"),
    "kJ/kg": UnitSpec("kJ/kg", SPECIFIC_ENERGY, 1e3, category="specific_energy"),
    "J/kg": UnitSpec("J/kg", SPECIFIC_ENERGY, 1.0, category="specific_energy"),
    # Power / Electrical apparent & reactive power
    "W": UnitSpec("W", POWER, 1.0, category="power"),
    "kW": UnitSpec("kW", POWER, 1e3, category="power"),
    "MW": UnitSpec("MW", POWER, 1e6, category="power"),
    "hp": UnitSpec("hp", POWER, _HP_TO_W, category="power"),
    "VA": UnitSpec("VA", POWER, 1.0, category="apparent_power"),
    "kVA": UnitSpec("kVA", POWER, 1e3, category="apparent_power"),
    "MVA": UnitSpec("MVA", POWER, 1e6, category="apparent_power"),
    "VAR": UnitSpec("VAR", POWER, 1.0, category="reactive_power"),
    "kVAR": UnitSpec("kVAR", POWER, 1e3, category="reactive_power"),
    "kvar": UnitSpec("kVAR", POWER, 1e3, category="reactive_power"),
    # Electrical core quantities
    "A": UnitSpec("A", CURRENT, 1.0, category="current"),
    "mA": UnitSpec("mA", CURRENT, 1e-3, category="current"),
    "kA": UnitSpec("kA", CURRENT, 1e3, category="current"),
    "V": UnitSpec("V", VOLTAGE, 1.0, category="voltage"),
    "mV": UnitSpec("mV", VOLTAGE, 1e-3, category="voltage"),
    "kV": UnitSpec("kV", VOLTAGE, 1e3, category="voltage"),
    "Ω": UnitSpec("Ω", IMPEDANCE, 1.0, category="impedance"),
    "ohm": UnitSpec("Ω", IMPEDANCE, 1.0, category="impedance"),
    "Ohm": UnitSpec("Ω", IMPEDANCE, 1.0, category="impedance"),
    "mΩ": UnitSpec("mΩ", IMPEDANCE, 1e-3, category="impedance"),
    "mohm": UnitSpec("mΩ", IMPEDANCE, 1e-3, category="impedance"),
    "kΩ": UnitSpec("kΩ", IMPEDANCE, 1e3, category="impedance"),
    "F": UnitSpec("F", CAPACITANCE, 1.0, category="capacitance"),
    "mF": UnitSpec("mF", CAPACITANCE, 1e-3, category="capacitance"),
    "uF": UnitSpec("μF", CAPACITANCE, 1e-6, category="capacitance"),
    "µF": UnitSpec("μF", CAPACITANCE, 1e-6, category="capacitance"),
    "μF": UnitSpec("μF", CAPACITANCE, 1e-6, category="capacitance"),
    "H": UnitSpec("H", INDUCTANCE, 1.0, category="inductance"),
    "mH": UnitSpec("mH", INDUCTANCE, 1e-3, category="inductance"),
    # Thermal
    "K": UnitSpec("K", TEMPERATURE, 1.0, 0.0, category="temperature"),
    "°C": UnitSpec("°C", TEMPERATURE, 1.0, 273.15, category="temperature"),
    "C": UnitSpec("°C", TEMPERATURE, 1.0, 273.15, category="temperature"),
    "degC": UnitSpec("°C", TEMPERATURE, 1.0, 273.15, category="temperature"),
    "°F": UnitSpec("°F", TEMPERATURE, 5.0 / 9.0, 273.15 - 32.0 * 5.0 / 9.0, category="temperature"),
    "F_temp": UnitSpec("°F", TEMPERATURE, 5.0 / 9.0, 273.15 - 32.0 * 5.0 / 9.0, category="temperature"),
    "degF": UnitSpec("°F", TEMPERATURE, 5.0 / 9.0, 273.15 - 32.0 * 5.0 / 9.0, category="temperature"),
    "W/m2": UnitSpec("W/m²", HEAT_FLUX, 1.0, category="heat_flux"),
    "W/m^2": UnitSpec("W/m²", HEAT_FLUX, 1.0, category="heat_flux"),
    "W/m²": UnitSpec("W/m²", HEAT_FLUX, 1.0, category="heat_flux"),
    "kW/m2": UnitSpec("kW/m²", HEAT_FLUX, 1e3, category="heat_flux"),
    "W/m·K": UnitSpec("W/(m·K)", THERMAL_CONDUCTIVITY, 1.0, category="thermal_conductivity"),
    "W/(m·K)": UnitSpec("W/(m·K)", THERMAL_CONDUCTIVITY, 1.0, category="thermal_conductivity"),
    "W/m-K": UnitSpec("W/(m·K)", THERMAL_CONDUCTIVITY, 1.0, category="thermal_conductivity"),
    "W/mK": UnitSpec("W/(m·K)", THERMAL_CONDUCTIVITY, 1.0, category="thermal_conductivity"),
    "W/m2·K": UnitSpec("W/(m²·K)", HEAT_TRANSFER_COEFF, 1.0, category="heat_transfer_coeff"),
    "W/(m²·K)": UnitSpec("W/(m²·K)", HEAT_TRANSFER_COEFF, 1.0, category="heat_transfer_coeff"),
    "W/m^2-K": UnitSpec("W/(m²·K)", HEAT_TRANSFER_COEFF, 1.0, category="heat_transfer_coeff"),
    "m2·K/W": UnitSpec("m²·K/W", THERMAL_RESISTANCE_AREA, 1.0, category="thermal_resistance"),
    "m²·K/W": UnitSpec("m²·K/W", THERMAL_RESISTANCE_AREA, 1.0, category="thermal_resistance"),
}


_UNIT_TOKEN_RE = re.compile(r"^([A-Za-z°µμΩ%]+)(?:\^?(-?\d+))?$")


def resolve_unit(unit_str: str) -> UnitSpec:
  """Resolves a canonical or compound unit string into a UnitSpec.

  Handles direct registry entries (e.g., ``MPa``, ``kN·m``, ``W/m·K``) as well
  as compound multiplicative/divisive expressions like ``kN*m`` or ``N/mm^2``.
  """
  cleaned = unit_str.strip()
  if cleaned in UNIT_REGISTRY:
    return UNIT_REGISTRY[cleaned]

  # Normalize middle dots, whitespace, and superscript digits
  normalized = (
      cleaned.replace(" ", "")
      .replace("·", "*")
      .replace("²", "^2")
      .replace("³", "^3")
      .replace("⁴", "^4")
      .replace("−", "-")
  )
  if normalized in UNIT_REGISTRY:
    return UNIT_REGISTRY[normalized]

  # Parse simple compound expressions A*B/C^2
  if "/" in normalized or "*" in normalized or "^" in normalized:
    parts = normalized.split("/")
    if len(parts) > 2:
      raise UnknownUnitError(f"Ambiguous nested division in unit: {unit_str!r}")
    num_tokens = [t for t in parts[0].strip("()").split("*") if t]
    den_tokens = (
        [t for t in parts[1].strip("()").split("*") if t] if len(parts) == 2 else []
    )
    dim = DIMENSIONLESS
    scale = 1.0
    for sign, tokens in ((1, num_tokens), (-1, den_tokens)):
      for tok in tokens:
        m = _UNIT_TOKEN_RE.match(tok)
        if not m:
          raise UnknownUnitError(f"Unrecognized unit token {tok!r} in {unit_str!r}")
        base_sym, exp_str = m.group(1), m.group(2)
        if base_sym not in UNIT_REGISTRY:
          raise UnknownUnitError(f"Unknown base unit {base_sym!r} in {unit_str!r}")
        spec = UNIT_REGISTRY[base_sym]
        if spec.offset_to_si != 0.0:
          raise UnknownUnitError(
              f"Affine temperature unit {base_sym!r} cannot appear in compound unit {unit_str!r}; use K"
          )
        exp = (int(exp_str) if exp_str else 1) * sign
        if exp > 0:
          dim = dim * (spec.dimension ** exp)
        elif exp < 0:
          dim = dim / (spec.dimension ** (-exp))
        scale *= spec.scale_to_si ** exp
    return UnitSpec(cleaned, dim, scale, 0.0, category="compound")

  raise UnknownUnitError(f"Unknown engineering unit: {unit_str!r}")


@dataclass(frozen=True)
class Quantity:
  """Physical scalar value paired with its unit and exact SI dimension."""

  value: float
  unit: str

  def __post_init__(self) -> None:
    if not math.isfinite(self.value):
      raise ValueError(f"Quantity value must be finite, got {self.value!r}")
    resolve_unit(self.unit)

  @property
  def spec(self) -> UnitSpec:
    return resolve_unit(self.unit)

  @property
  def dimension(self) -> Dimension:
    return self.spec.dimension

  def to_si(self) -> float:
    """Converts value into coherent SI base units."""
    s = self.spec
    return self.value * s.scale_to_si + s.offset_to_si

  def to(self, target_unit: str) -> Quantity:
    """Converts quantity into a dimensionally compatible target unit."""
    src = self.spec
    dst = resolve_unit(target_unit)
    if src.dimension != dst.dimension:
      raise DimensionError(
          f"Incompatible dimensions: {self.unit!r} [{src.dimension.format_si()}] "
          f"cannot convert to {target_unit!r} [{dst.dimension.format_si()}]"
      )
    si_val = self.to_si()
    converted = (si_val - dst.offset_to_si) / dst.scale_to_si
    return Quantity(converted, dst.symbol or target_unit)

  def is_compatible_with(self, target_unit: str) -> bool:
    """Returns True if this quantity shares exact SI base exponents with target_unit."""
    return self.dimension == resolve_unit(target_unit).dimension

  def relative_error_to(self, reference: Quantity) -> float:
    """Computes relative error after aligning dimensions into coherent SI units."""
    if self.dimension != reference.dimension:
      raise DimensionError(
          f"Cannot compare {self.unit!r} [{self.dimension.format_si()}] "
          f"with {reference.unit!r} [{reference.dimension.format_si()}]"
      )
    val_si = self.to_si()
    ref_si = reference.to_si()
    denom = max(abs(ref_si), 1e-12)
    return abs(val_si - ref_si) / denom

  def __add__(self, other: Quantity) -> Quantity:
    if self.dimension != other.dimension:
      raise DimensionError(
          f"Cannot add {self.unit!r} [{self.dimension.format_si()}] and "
          f"{other.unit!r} [{other.dimension.format_si()}]"
      )
    other_converted = other.to(self.unit)
    return Quantity(self.value + other_converted.value, self.unit)

  def __sub__(self, other: Quantity) -> Quantity:
    if self.dimension != other.dimension:
      raise DimensionError(
          f"Cannot subtract {other.unit!r} [{other.dimension.format_si()}] from "
          f"{self.unit!r} [{self.dimension.format_si()}]"
      )
    other_converted = other.to(self.unit)
    return Quantity(self.value - other_converted.value, self.unit)


def check_dimensional_equation(
    lhs_unit: str,
    rhs_units_and_powers: Mapping[str, int],
) -> tuple[bool, str]:
  """Verifies whether an engineering equation is dimensionally homogeneous.

  Args:
    lhs_unit: Expected unit of the left-hand side.
    rhs_units_and_powers: Mapping of unit strings to integer exponents on RHS.

  Returns:
    Tuple of (is_homogeneous, human_readable_diagnostic).
  """
  lhs_dim = resolve_unit(lhs_unit).dimension
  rhs_dim = DIMENSIONLESS
  for unit_str, exp in rhs_units_and_powers.items():
    spec = resolve_unit(unit_str)
    if exp > 0:
      rhs_dim = rhs_dim * (spec.dimension ** exp)
    elif exp < 0:
      rhs_dim = rhs_dim / (spec.dimension ** (-exp))

  if lhs_dim == rhs_dim:
    return True, f"Dimensionally homogeneous: {lhs_dim.format_si()}"
  return (
      False,
      f"Dimensional mismatch: LHS {lhs_unit!r} is [{lhs_dim.format_si()}], "
      f"RHS product is [{rhs_dim.format_si()}]",
  )


def detect_order_of_magnitude_unit_slip(
    submitted: Quantity,
    expected: Quantity,
) -> str | None:
  """Detects classic engineering prefix errors (10^3, 10^-3, 10^6, deg/rad, K/°C)."""
  if submitted.dimension != expected.dimension:
    return None
  s_si = submitted.to_si()
  e_si = expected.to_si()
  if abs(e_si) < 1e-12:
    return None
  ratio = s_si / e_si
  for factor, hint in (
      (1e3, "1000x too large (likely kN vs N, kPa vs Pa, or m vs mm prefix slip)"),
      (1e-3, "1000x too small (likely N vs kN, Pa vs kPa, or mm vs m prefix slip)"),
      (1e6, "10^6x too large (likely MPa vs Pa or mm^2 vs m^2 slip)"),
      (1e-6, "10^6x too small (likely Pa vs MPa or m^2 vs mm^2 slip)"),
      (math.sqrt(3.0), "off by factor sqrt(3) (3-phase line-to-line vs phase factor)"),
      (1.0 / math.sqrt(3.0), "off by factor 1/sqrt(3) (missing sqrt(3) in 3-phase power/current)"),
      (180.0 / math.pi, "off by factor 180/pi (radians reported as degrees)"),
      (math.pi / 180.0, "off by factor pi/180 (degrees reported as radians)"),
  ):
    if abs(ratio - factor) / factor < 0.03:
      return hint
  if submitted.dimension == TEMPERATURE and abs(abs(s_si - e_si) - 273.15) < 1.0:
    return "offset by 273.15 K (Celsius vs Kelvin conversion error)"
  return None
