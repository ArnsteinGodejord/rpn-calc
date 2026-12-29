const IN_PER_M = 1 / 0.0254;
const KG_PER_LB = 0.45359237;
const N_PER_LBF = 4.4482216152605;
const SCALE_N = IN_PER_M;
const SCALE_LBF = SCALE_N * N_PER_LBF;
const SCALE_PA = 1 / IN_PER_M;

const LENGTH = { l: 1, m: 0, t: 0 };
const AREA = { l: 2, m: 0, t: 0 };
const VOLUME = { l: 3, m: 0, t: 0 };
const MASS = { l: 0, m: 1, t: 0 };
const FORCE = { l: 1, m: 1, t: -2 };
const PRESSURE = { l: -1, m: 1, t: -2 };
const LINE = { l: 0, m: 1, t: -2 };
const MOMENT = { l: 2, m: 1, t: -2 };
const DENSITY = { l: -3, m: 1, t: 0 };
const SPECWT = { l: -2, m: 1, t: -2 };
const TIME = { l: 0, m: 0, t: 1 };
const SPEED = { l: 1, m: 0, t: -1 };
const ACCEL = { l: 1, m: 0, t: -2 };
const PACE = { l: -1, m: 0, t: 1 };
const TF_PER_KN = 9.80665;
const MILE_M = 1609.344;
const NMI_M = 1852;

const UNITS = {
  ft: spec("ft", LENGTH, 12),
  in: spec("in", LENGTH, 1),
  m: spec("m", LENGTH, IN_PER_M),
  mm: spec("mm", LENGTH, IN_PER_M / 1000),
  ftin: spec("ftin", LENGTH, 1),
  km: spec("km", LENGTH, IN_PER_M * 1000),
  mi: spec("mi", LENGTH, IN_PER_M * MILE_M),
  nmi: spec("nmi", LENGTH, IN_PER_M * NMI_M),
  "ft^2": spec("ft^2", AREA, 144),
  "in^2": spec("in^2", AREA, 1),
  "m^2": spec("m^2", AREA, IN_PER_M ** 2),
  "mm^2": spec("mm^2", AREA, (IN_PER_M / 1000) ** 2),
  "km^2": spec("km^2", AREA, (IN_PER_M * 1000) ** 2),
  "mi^2": spec("mi^2", AREA, (IN_PER_M * MILE_M) ** 2),
  acre: spec("acre", AREA, 43560 * 144),
  ha: spec("ha", AREA, 10000 * IN_PER_M ** 2),
  "in^3": spec("in^3", VOLUME, 1),
  "ft^3": spec("ft^3", VOLUME, 12 ** 3),
  "yd^3": spec("yd^3", VOLUME, 36 ** 3),
  "mm^3": spec("mm^3", VOLUME, (IN_PER_M / 1000) ** 3),
  "cm^3": spec("cm^3", VOLUME, (IN_PER_M / 100) ** 3),
  "m^3": spec("m^3", VOLUME, IN_PER_M ** 3),
  L: spec("L", VOLUME, IN_PER_M ** 3 / 1000),
  gal: spec("gal", VOLUME, 231),
  s: spec("s", TIME, 1),
  min: spec("min", TIME, 60),
  hr: spec("hr", TIME, 3600),
  d: spec("d", TIME, 86400),
  N: spec("N", FORCE, SCALE_N),
  kN: spec("kN", FORCE, SCALE_N * 1000),
  MN: spec("MN", FORCE, SCALE_N * 1e6),
  lbf: spec("lbf", FORCE, SCALE_LBF),
  kip: spec("kip", FORCE, SCALE_LBF * 1000),
  tf: spec("tf", FORCE, SCALE_N * 1000 * TF_PER_KN),
  "kip-ft": spec("kip-ft", MOMENT, SCALE_LBF * 1000 * 12),
  "kip-in": spec("kip-in", MOMENT, SCALE_LBF * 1000),
  "lbf-ft": spec("lbf-ft", MOMENT, SCALE_LBF * 12),
  "lbf-in": spec("lbf-in", MOMENT, SCALE_LBF),
  kNm: spec("kNm", MOMENT, SCALE_N * 1000 * IN_PER_M),
  MNm: spec("MNm", MOMENT, SCALE_N * 1e6 * IN_PER_M),
  Pa: spec("Pa", PRESSURE, SCALE_PA),
  kPa: spec("kPa", PRESSURE, SCALE_PA * 1000),
  MPa: spec("MPa", PRESSURE, SCALE_PA * 1e6),
  psi: spec("psi", PRESSURE, SCALE_LBF),
  ksi: spec("ksi", PRESSURE, SCALE_LBF * 1000),
  psf: spec("psf", PRESSURE, SCALE_LBF / 144),
  ksf: spec("ksf", PRESSURE, (SCALE_LBF * 1000) / 144),
  "lb/ft": spec("lb/ft", LINE, SCALE_LBF / 12),
  "kip/ft": spec("kip/ft", LINE, (SCALE_LBF * 1000) / 12),
  "kN/m": spec("kN/m", LINE, 1000),
  "kN/ft": spec("kN/ft", LINE, (SCALE_N * 1000) / 12),
  "N/m": spec("N/m", LINE, 1),
  g: spec("g", MASS, 0.001),
  kg: spec("kg", MASS, 1),
  lb: spec("lb", MASS, KG_PER_LB),
  t: spec("t", MASS, 1000),
  ton: spec("ton", MASS, KG_PER_LB * 2000),
  lton: spec("lton", MASS, KG_PER_LB * 2240),
  "kg/m^3": spec("kg/m^3", DENSITY, 1 / IN_PER_M ** 3),
  "lb/ft^3": spec("lb/ft^3", DENSITY, KG_PER_LB / 12 ** 3),
  "g/cm^3": spec("g/cm^3", DENSITY, 1000 / IN_PER_M ** 3),
  "t/m^3": spec("t/m^3", DENSITY, 1000 / IN_PER_M ** 3),
  "kN/m^3": spec("kN/m^3", SPECWT, (SCALE_N * 1000) / IN_PER_M ** 3),
  "N/m^3": spec("N/m^3", SPECWT, SCALE_N / IN_PER_M ** 3),
  pcf: spec("pcf", SPECWT, SCALE_LBF / 12 ** 3),
  "kip/ft^3": spec("kip/ft^3", SPECWT, (SCALE_LBF * 1000) / 12 ** 3),
};

const ALIAS = {
  ft: "ft",
  foot: "ft",
  feet: "ft",
  in: "in",
  inch: "in",
  inches: "in",
  m: "m",
  meter: "m",
  metre: "m",
  mm: "mm",
  millimeter: "mm",
  millimetre: "mm",
  "'": "'",
  '"': '"',
  n: "N",
  newton: "N",
  newtons: "N",
  kn: "kN",
  kilonewton: "kN",
  kilonewtons: "kN",
  lbf: "lbf",
  kip: "kip",
  kips: "kip",
  "kip-ft": "kip-ft",
  "kip ft": "kip-ft",
  kipft: "kip-ft",
  "ft-kip": "kip-ft",
  "ft kip": "kip-ft",
  "kip-in": "kip-in",
  "kip in": "kip-in",
  kipin: "kip-in",
  "in-kip": "kip-in",
  "in kip": "kip-in",
  "lbf-ft": "lbf-ft",
  "lbf ft": "lbf-ft",
  "lb-ft": "lbf-ft",
  "lb ft": "lbf-ft",
  "ft-lbf": "lbf-ft",
  "ft-lb": "lbf-ft",
  "ft lb": "lbf-ft",
  "lbf-in": "lbf-in",
  "lbf in": "lbf-in",
  "lb-in": "lbf-in",
  "lb in": "lbf-in",
  "in-lbf": "lbf-in",
  "in-lb": "lbf-in",
  "in lb": "lbf-in",
  knm: "kNm",
  "kn-m": "kNm",
  "kn m": "kNm",
  mnm: "MNm",
  "mn-m": "MNm",
  "mn m": "MNm",
  tf: "tf",
  pa: "Pa",
  pascal: "Pa",
  pascals: "Pa",
  kpa: "kPa",
  mpa: "MPa",
  psi: "psi",
  ksi: "ksi",
  psf: "psf",
  ksf: "ksf",
  "lb/ft": "lb/ft",
  "lbs/ft": "lb/ft",
  "lbf/ft": "lb/ft",
  plf: "lb/ft",
  "kip/ft": "kip/ft",
  "kips/ft": "kip/ft",
  klf: "kip/ft",
  "kip/ft^2": "ksf",
  "kip/ft2": "ksf",
  "kn/m": "kN/m",
  "kn/ft": "kN/ft",
  "n/m": "N/m",
  g: "g",
  gram: "g",
  grams: "g",
  kg: "kg",
  kilogram: "kg",
  kilograms: "kg",
  lb: "lb",
  lbs: "lb",
  t: "t",
  tonne: "t",
  tonnes: "t",
  "metric ton": "t",
  "metric tons": "t",
  ton: "ton",
  tons: "ton",
  "short ton": "ton",
  "short tons": "ton",
  lton: "lton",
  "long ton": "lton",
  "long tons": "lton",
  "kg/m^3": "kg/m^3",
  "kg/m3": "kg/m^3",
  "lb/ft^3": "lb/ft^3",
  "lb/ft3": "lb/ft^3",
  "g/cm^3": "g/cm^3",
  "g/cm3": "g/cm^3",
  "t/m^3": "t/m^3",
  "t/m3": "t/m^3",
  "kN/m^3": "kN/m^3",
  "kn/m^3": "kN/m^3",
  "kn/m3": "kN/m^3",
  "N/m^3": "N/m^3",
  "n/m^3": "N/m^3",
  "n/m3": "N/m^3",
  pcf: "pcf",
  "lbf/ft^3": "pcf",
  "lbf/ft3": "pcf",
  "kip/ft^3": "kip/ft^3",
  "kip/ft3": "kip/ft^3",
  km: "km",
  kilometer: "km",
  kilometers: "km",
  kilometre: "km",
  kilometres: "km",
  mi: "mi",
  mile: "mi",
  miles: "mi",
  nmi: "nmi",
  "ft^2": "ft^2",
  "ft²": "ft^2",
  "sq ft": "ft^2",
  "sqft": "ft^2",
  "in^2": "in^2",
  "in²": "in^2",
  "sq in": "in^2",
  "m^2": "m^2",
  "m²": "m^2",
  "sq m": "m^2",
  "mm^2": "mm^2",
  "mm²": "mm^2",
  "km^2": "km^2",
  "km²": "km^2",
  "mi^2": "mi^2",
  "mi²": "mi^2",
  acre: "acre",
  acres: "acre",
  ha: "ha",
  hectare: "ha",
  hectares: "ha",
  "ft^3": "ft^3",
  "ft³": "ft^3",
  "ft3": "ft^3",
  "cu ft": "ft^3",
  cuft: "ft^3",
  "in^3": "in^3",
  "in³": "in^3",
  "in3": "in^3",
  "cu in": "in^3",
  "yd^3": "yd^3",
  "yd³": "yd^3",
  "yd3": "yd^3",
  "cu yd": "yd^3",
  "m^3": "m^3",
  "m³": "m^3",
  "m3": "m^3",
  "cu m": "m^3",
  "cm^3": "cm^3",
  "cm³": "cm^3",
  "cm3": "cm^3",
  "mm^3": "mm^3",
  "mm³": "mm^3",
  "mm3": "mm^3",
  l: "L",
  liter: "L",
  litre: "L",
  liters: "L",
  litres: "L",
  gal: "gal",
  gallon: "gal",
  gallons: "gal",
  s: "s",
  sec: "s",
  second: "s",
  seconds: "s",
  min: "min",
  minute: "min",
  minutes: "min",
  hr: "hr",
  hour: "hr",
  hours: "hr",
  d: "d",
  day: "d",
  days: "d",
  mn: "MN",
  meganewton: "MN",
  meganewtons: "MN",
  knot: "knot",
  knots: "knot",
  "nmi/hr": "knot",
  "nmi/h": "knot",
  "km/h": "km/hr",
  "m/h": "m/hr",
  "mi/h": "mi/hr",
  mph: "mi/hr",
};

for (const lengthName of ["ft", "in", "mm", "m", "km", "mi", "nmi"]) {
  for (const [timeName, seconds] of [["s", 1], ["min", 60], ["hr", 3600]]) {
    if (lengthName === "nmi" && timeName === "hr") continue;
    const label = `${lengthName}/${timeName}`;
    UNITS[label] = spec(label, SPEED, UNITS[lengthName].scale / seconds);
    ALIAS[label] = label;
  }
}
UNITS.knot = spec("knot", SPEED, UNITS.nmi.scale / 3600);
UNITS["min/mi"] = spec("min/mi", PACE, 60 / UNITS.mi.scale);
UNITS["min/km"] = spec("min/km", PACE, 60 / UNITS.km.scale);
UNITS["ft/s^2"] = spec("ft/s^2", ACCEL, UNITS.ft.scale);
UNITS["m/s^2"] = spec("m/s^2", ACCEL, UNITS.m.scale);
UNITS.g0 = spec("g", ACCEL, TF_PER_KN * UNITS.m.scale);
ALIAS["ft/s^2"] = "ft/s^2";
ALIAS["ft/s2"] = "ft/s^2";
ALIAS["m/s^2"] = "m/s^2";
ALIAS["m/s2"] = "m/s^2";
ALIAS.g0 = "g0";
ALIAS.gn = "g0";
ALIAS["min/mi"] = "min/mi";
ALIAS["min/mile"] = "min/mi";
ALIAS["min/miles"] = "min/mi";
ALIAS["min/km"] = "min/km";

const TOKEN_SOURCE = [
  "ft\\^3",
  "ft3",
  "in\\^3",
  "in3",
  "yd\\^3",
  "yd3",
  "mm\\^3",
  "mm3",
  "cm\\^3",
  "cm3",
  "m\\^3",
  "m3",
  "cu ft",
  "cu in",
  "cu yd",
  "cu m",
  "liters?",
  "litres?",
  "liter",
  "litre",
  "gallons?",
  "gallon",
  "ft\\^2",
  "in\\^2",
  "mm\\^2",
  "km\\^2",
  "mi\\^2",
  "m\\^2",
  "sq ft",
  "sq in",
  "sq m",
  "hectares?",
  "hectare",
  "acres?",
  "kip-ft",
  "kip ft",
  "kipft",
  "ft-kip",
  "ft kip",
  "kip-in",
  "kip in",
  "kipin",
  "in-kip",
  "in kip",
  "lbf-ft",
  "lbf ft",
  "lb-ft",
  "lb ft",
  "ft-lbf",
  "ft-lb",
  "ft lb",
  "lbf-in",
  "lbf in",
  "lb-in",
  "lb in",
  "in-lbf",
  "in-lb",
  "in lb",
  "kn-m",
  "kn m",
  "knm",
  "mn-m",
  "mn m",
  "mnm",
  "kilonewtons?",
  "newtons?",
  "pascals?",
  "kilograms?",
  "kilogram",
  "millimet(?:re|er)s?",
  "meters?",
  "metres?",
  "inches",
  "inch",
  "metric tons?",
  "short tons?",
  "long tons?",
  "lton",
  "tonnes?",
  "tons?",
  "grams?",
  "feet",
  "foot",
  "kips?",
  "meganewtons?",
  "meganewton",
  "kilometres?",
  "kilometers?",
  "kilometre",
  "kilometer",
  "min/miles",
  "min/mile",
  "min/mi",
  "min/km",
  "minutes?",
  "minute",
  "seconds?",
  "second",
  "hours?",
  "hour",
  "days?",
  "day",
  "knots?",
  "knot",
  "miles?",
  "mile",
  "nmi/min",
  "nmi/s",
  "nmi/hr",
  "nmi/h",
  "nmi",
  "km/min",
  "km/hr",
  "km/h",
  "km/s",
  "km",
  "mi/min",
  "mi/hr",
  "mi/h",
  "mph",
  "mi/s",
  "mi",
  "mm/min",
  "mm/hr",
  "mm/s",
  "ft/s\\^2",
  "ft/s2",
  "ft/min",
  "ft/hr",
  "ft/s",
  "in/min",
  "in/hr",
  "in/s",
  "m/s\\^2",
  "m/s2",
  "m/min",
  "m/hr",
  "m/h",
  "m/s",
  "min",
  "sec",
  "mn",
  "hr",
  "d",
  "s",
  "kg/m\\^3",
  "kg/m3",
  "t/m\\^3",
  "t/m3",
  "lb/ft\\^3",
  "lb/ft3",
  "g/cm\\^3",
  "g/cm3",
  "kip/ft\\^3",
  "kip/ft3",
  "lbf/ft\\^3",
  "lbf/ft3",
  "kn/m\\^3",
  "kn/m3",
  "n/m\\^3",
  "n/m3",
  "pcf",
  "kip/ft\\^2",
  "kip/ft2",
  "kips/ft",
  "kip/ft",
  "lbs/ft",
  "lbf/ft",
  "lb/ft",
  "kn/ft",
  "kn/m",
  "n/m",
  "lbf",
  "ksf",
  "ksi",
  "psf",
  "psi",
  "plf",
  "klf",
  "mpa",
  "kpa",
  "kn",
  "kg",
  "mm",
  "pa",
  "gal",
  "ha",
  "ft",
  "in",
  "lb",
  "n",
  "g0",
  "gn",
  "g",
  "tf",
  "t",
  "l",
  "m",
  "'",
  '"',
].join("|");

const NUMBER = String.raw`((?:\d+\s+\d+\s*\/\s*\d+)|(?:\d+-\d+\s*\/\s*\d+)|(?:\d+\s*\/\s*\d+)|(?:\d+(?:\.\d+)?)|(?:\.\d+))`;
const CARET_POWER = String.raw`\^\s*([+-]?\d+)`;
const BARE_POWER = String.raw`(?<=[A-Za-z])\s*([2-9])`;
const SINGLE = new RegExp(`^${NUMBER}(?:e([+-]?\\d+))?(?:\\s*(${TOKEN_SOURCE})(?:${CARET_POWER}|${BARE_POWER})?)?$`, "i");
const TRAILING_UNIT = new RegExp(`\\s*(?:${TOKEN_SOURCE})(?:\\^\\s*[+-]?\\d+|(?<=[A-Za-z])\\s*[2-9])?\\s*$`, "i");
const END_UNIT = new RegExp(`(?:${TOKEN_SOURCE})$`, "i");

export const DENOMINATIONS = [2, 4, 8, 16, 32, 64, 128];
export const DISPLAY_UNITS = ["ftin", "ft", "in", "m", "mm"];

export function parseInput(raw) {
  const prepared = prepare(raw);
  if (!prepared.ok) return prepared;

  const single = parseSingle(prepared.text);
  if (single) return ok(prepared.sign * single.value, single.dim, single.unit);

  const clock = parseClock(prepared.text);
  if (clock != null) return ok(prepared.sign * clock, TIME, "hms");
  if (/^\d+(?::\d+){3,}/.test(prepared.text)) return fail("Days use d");
  const dayClock = parseDayClock(prepared.text);
  if (dayClock != null) return ok(prepared.sign * dayClock, TIME, "hms");

  const spoken = parseSpokenTime(prepared.text);
  if (spoken != null) return ok(prepared.sign * spoken, TIME, "hms");

  if (prepared.text.includes("^")) return fail("Use one unit before the power");

  const compound = parseCompound(prepared.text);
  if (compound) return ok(prepared.sign * compound, { l: 1, m: 0, t: 0 }, "ftin");
  return fail("Cannot read that number");
}

export function add(a, b) {
  const complex = complexResult(a, b, (left, right) => left + right, (left, right) => left + right);
  if (complex) return complex;
  if (!sameDim(a.dim, b.dim)) return fail("Those units cannot be added");
  return ok(a.value + b.value, a.dim, keptUnit(a, b, a.dim));
}

export function sub(a, b) {
  const complex = complexResult(a, b, (left, right) => left - right, (left, right) => left - right);
  if (complex) return complex;
  if (!sameDim(a.dim, b.dim)) return fail("Those units cannot be subtracted");
  return ok(a.value - b.value, a.dim, keptUnit(a, b, a.dim));
}

export function mul(a, b) {
  if (hasImag(a) || hasImag(b)) {
    if (!isZeroDim(a.dim) || !isZeroDim(b.dim)) return fail("Complex numbers have no unit");
    return ok(a.value * b.value - imagOf(a) * imagOf(b), zeroDim(), null, a.value * imagOf(b) + imagOf(a) * b.value);
  }
  const dimension = addDim(a.dim, b.dim);
  return ok(a.value * b.value, dimension, volumeUnit(a, b, dimension) ?? areaUnit(a, b, dimension) ?? keptUnit(a, b, dimension) ?? momentUnit(a, b, dimension) ?? forceUnit(a, b, dimension));
}

export function div(a, b) {
  if (hasImag(a) || hasImag(b)) {
    if (!isZeroDim(a.dim) || !isZeroDim(b.dim)) return fail("Complex numbers have no unit");
    const den = b.value * b.value + imagOf(b) * imagOf(b);
    if (den === 0) return fail("Divide by zero");
    return ok((a.value * b.value + imagOf(a) * imagOf(b)) / den, zeroDim(), null, (imagOf(a) * b.value - a.value * imagOf(b)) / den);
  }
  if (b.value === 0) return fail("Divide by zero");
  const dimension = subDim(a.dim, b.dim);
  return ok(a.value / b.value, dimension, keptUnit(a, b, dimension) ?? lineLoadUnit(a, b, dimension) ?? momentUnit(a, b, dimension) ?? forceUnit(a, b, dimension) ?? speedUnit(a, b, dimension) ?? accelUnit(a, b, dimension) ?? paceUnit(a, b, dimension));
}

export function formatQuantity(quantity, options = {}) {
  if (Math.abs(quantity.imag || 0) > 1e-8) return formatComplex(quantity.value, quantity.imag);
  const denom = options.denom ?? 16;
  const mode = options.mode ?? "fraction";
  const display = options.unit ?? "ftin";
  const system = options.system === "us" ? "us" : "iso";
  if (!Number.isFinite(quantity.value)) return "Error";
  if (isZeroDim(quantity.dim)) return formatPlain(quantity.value);
  if (quantity.unit === "hms" && isTime1(quantity.dim)) return formatClock(quantity.value);
  if (quantity.unit === "clock" && isTime1(quantity.dim)) return formatHourClock(quantity.value);

  let preferred = quantity.unit;
  if (!preferred || !UNITS[preferred] || displayPower(quantity.dim, UNITS[preferred].dim) == null) {
    preferred = isPureLength(quantity.dim) ? display : defaultLabel(quantity.dim, system);
  }
  if (preferred === "ftin" && isLength1(quantity.dim)) {
    return mode === "decimal" ? formatLengthDecimal(quantity.value) : formatLengthFraction(quantity.value, denom);
  }
  if (preferred === "in" && isLength1(quantity.dim) && mode === "fraction") {
    return formatInchFraction(quantity.value, denom);
  }

  const shown = preferred === "ftin" ? "ft" : preferred;
  const spec = UNITS[shown];
  if (!spec) return formatFallback(quantity);
  const power = displayPower(quantity.dim, spec.dim);
  if (power == null) return formatFallback(quantity);
  const measure = quantity.value / spec.scale ** power;
  const suffix = power === 1 ? "" : `^${power}`;
  return `${formatPlain(measure)} ${spec.label}${suffix}`;
}

export function stripTrailingUnit(text) {
  return String(text).replace(TRAILING_UNIT, "");
}

export function hasTrailingUnit(text) {
  return END_UNIT.test(String(text).trim());
}

export function convertTarget(token) {
  if (token === "hms" || token === "clock") return token;
  if (token === "'" || token === "ftin" || token === "ft-in") return "ftin";
  if (token === '"') return "in";
  const name = canonicalUnit(token);
  if (name === "'") return "ftin";
  if (name === '"') return "in";
  return name && UNITS[name] ? name : null;
}

export function unitMatches(quantityDim, unitName) {
  if (unitName === "hms" || unitName === "clock") return isTime1(quantityDim);
  const spec = UNITS[unitName];
  return !!spec && sameDim(quantityDim, spec.dim);
}

export function compatible(quantityDim, unitName) {
  if (unitName === "hms" || unitName === "clock") return isTime1(quantityDim);
  const spec = UNITS[unitName];
  if (!spec || !quantityDim) return false;
  return displayPower(quantityDim, spec.dim) != null;
}

export function unitRejectMessage(unitName) {
  if (unitName === "hms" || unitName === "clock") return "Not a time";
  const spec = UNITS[unitName];
  if (!spec) return "Unknown unit";
  if (sameDim(spec.dim, VOLUME)) return "Not a volume";
  if (sameDim(spec.dim, AREA)) return "Not an area";
  if (sameDim(spec.dim, LENGTH)) return "Not a length";
  if (sameDim(spec.dim, FORCE)) return "Not a force";
  if (sameDim(spec.dim, MOMENT)) return "Not a moment";
  if (sameDim(spec.dim, PRESSURE)) return "Not a pressure";
  if (sameDim(spec.dim, LINE)) return "Not a line load";
  if (sameDim(spec.dim, MASS)) return "Not a mass";
  if (sameDim(spec.dim, DENSITY)) return "Not a density";
  if (sameDim(spec.dim, SPECWT)) return "Not a specific weight";
  if (sameDim(spec.dim, TIME)) return "Not a time";
  if (sameDim(spec.dim, SPEED)) return "Not a speed";
  if (sameDim(spec.dim, ACCEL)) return "Not an acceleration";
  if (sameDim(spec.dim, PACE)) return "Not a pace";
  return "Those units do not match";
}

function spec(label, dimension, scale) {
  return { label, dim: dimension, scale };
}

function canonicalUnit(token) {
  return ALIAS[String(token).toLowerCase()] ?? null;
}

function parseSingle(text) {
  const match = text.match(SINGLE);
  if (!match) return null;
  const magnitude = parseMagnitude(match[1]);
  if (magnitude == null) return null;
  const scaled = magnitude * 10 ** (match[2] == null ? 0 : Number(match[2]));
  const token = match[3];
  if (!token) return { value: scaled, dim: { l: 0, m: 0, t: 0 }, unit: null };
  const power = match[4] != null ? Number(match[4]) : match[5] != null ? Number(match[5]) : 1;
  const name = canonicalUnit(token);
  if (!name) return null;
  if (name === "'") return { value: scaled * 12 ** power, dim: { l: power, m: 0, t: 0 }, unit: "ftin" };
  if (name === '"') return { value: scaled, dim: { l: power, m: 0, t: 0 }, unit: "ftin" };
  const unitSpec = UNITS[name];
  return { value: scaled * unitSpec.scale ** power, dim: scaleDim(unitSpec.dim, power), unit: name };
}

function prepare(raw) {
  if (raw == null) return fail("Enter a value");
  let text = String(raw).trim();
  if (!text) return fail("Enter a value");
  text = text.replace(/[\u2032\u2019\u02B9]/g, "'").replace(/[\u2033\u201C\u201D\u02BA]/g, '"');

  let sign = 1;
  if (text[0] === "-" || text[0] === "\u2212") {
    sign = -1;
    text = text.slice(1).trim();
  } else if (text[0] === "+") {
    text = text.slice(1).trim();
  }
  if (!text) return fail("Enter a value");

  text = text.toLowerCase().replace(/\s+/g, " ").trim();
  text = text.replace(/\s+'/g, "'").replace(/\s+"/g, '"');
  text = text.replace(/\bmillimet(?:re|er)s?\b/g, "mm").replace(/\bmet(?:re|er)s?\b/g, "m");
  return { ok: true, text, sign };
}

function parseCompound(text) {
  let body = text
    .replace(/(feet|foot|ft)\b/g, "'")
    .replace(/(inches|inch|in)\b/g, '"')
    .replace(/\s+'/g, "'")
    .replace(/\s+"/g, '"')
    .replace(/\s+/g, " ")
    .trim();
  if (!body.includes("'") && !body.includes('"')) return null;

  let feet = 0;
  let rest = body;
  const feetMatch = rest.match(/^(\d+(?:\.\d+)?)'/);
  if (feetMatch) {
    feet = Number(feetMatch[1]);
    rest = rest.slice(feetMatch[0].length).trim();
  }
  if (rest.endsWith('"')) rest = rest.slice(0, -1).trim();
  else if (rest.includes('"') || !feetMatch) return null;

  const inches = parseInches(rest);
  if (inches == null) return null;
  return feet * 12 + inches;
}

function parseMagnitude(text) {
  return parseInches(text.trim());
}

function parseInches(text) {
  if (!text) return 0;
  let match = text.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (match) return mixedNumber(match[1], match[2], match[3]);
  match = text.match(/^(\d+)-(\d+)\s*\/\s*(\d+)$/);
  if (match) return mixedNumber(match[1], match[2], match[3]);
  match = text.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (match) {
    const denominator = Number(match[2]);
    if (denominator === 0) return null;
    return Number(match[1]) / denominator;
  }
  match = text.match(/^(?:\d+(?:\.\d+)?|\.\d+)$/);
  if (match) return Number(text);
  return null;
}

function mixedNumber(whole, numerator, denominator) {
  const bottom = Number(denominator);
  if (bottom === 0) return null;
  return Number(whole) + Number(numerator) / bottom;
}

function formatLengthFraction(inches, denom) {
  const negative = inches < 0;
  const ticks = Math.round(Math.abs(inches) * denom);
  const perFoot = 12 * denom;
  const feet = Math.floor(ticks / perFoot);
  const remainder = ticks - feet * perFoot;
  const wholeInches = Math.floor(remainder / denom);
  const numerator = remainder - wholeInches * denom;
  const divisor = gcd(numerator, denom);
  const parts = [];
  if (feet) parts.push(`${feet}'`);
  const inchBits = [];
  if (wholeInches) inchBits.push(String(wholeInches));
  if (numerator) inchBits.push(`${numerator / divisor}/${denom / divisor}`);
  if (inchBits.length) parts.push(`${inchBits.join(" ")}"`);
  if (!parts.length) return `${negative ? "\u2212" : ""}0"`;
  return `${negative ? "\u2212" : ""}${parts.join(" ")}`;
}

function formatInchFraction(inches, denom) {
  const negative = inches < 0;
  const ticks = Math.round(Math.abs(inches) * denom);
  const whole = Math.floor(ticks / denom);
  const numerator = ticks - whole * denom;
  const divisor = gcd(numerator, denom);
  const bits = [];
  if (whole) bits.push(String(whole));
  if (numerator) bits.push(`${numerator / divisor}/${denom / divisor}`);
  return `${negative ? "\u2212" : ""}${bits.length ? bits.join(" ") : "0"} in`;
}

function formatLengthDecimal(inches) {
  const negative = inches < 0;
  const magnitude = Math.abs(inches);
  const feet = Math.floor((magnitude + 1e-9) / 12);
  const inchPart = magnitude - feet * 12;
  const parts = [];
  if (feet) parts.push(`${feet}'`);
  if (inchPart > 1e-8) parts.push(`${trimNumber(inchPart)}"`);
  if (!parts.length) return `${negative ? "\u2212" : ""}0"`;
  return `${negative ? "\u2212" : ""}${parts.join(" ")}`;
}

function formatComplex(re, im) {
  const real = Math.abs(re) < 1e-8 ? 0 : re;
  const imag = Math.abs(im) < 1e-8 ? 0 : im;
  const imagText = `${trimNumber(Math.abs(imag))}i`;
  if (real === 0) return imag < 0 ? `\u2212${imagText}` : imagText;
  return `${formatPlain(real)} ${imag < 0 ? "\u2212" : "+"} ${imagText}`;
}

function formatPlain(value) {
  if (Object.is(value, -0)) return "0";
  const negative = value < 0;
  return `${negative ? "\u2212" : ""}${trimNumber(Math.abs(value))}`;
}

function parseClock(text) {
  const bare = text.endsWith(":") ? text.slice(0, -1) : text;
  if (text.endsWith(":") && /^\d+$/.test(bare)) return clockSeconds(0, bare, 0, 0);
  const three = bare.match(/^(\d+):([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/);
  if (three) return clockSeconds(0, three[1], three[2], three[3]);
  const two = bare.match(/^(\d+):([0-5]?\d(?:\.\d+)?)$/);
  if (two) return clockSeconds(0, two[1], two[2], 0);
  const minutes = bare.match(/^:([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/);
  if (minutes) return clockSeconds(0, 0, minutes[1], minutes[2]);
  const minute = bare.match(/^:([0-5]?\d(?:\.\d+)?)$/);
  if (minute) return clockSeconds(0, 0, minute[1], 0);
  return null;
}

function parseDayClock(text) {
  const bare = text.endsWith(":") ? text.slice(0, -1) : text;
  const hours = bare.match(/^(\d+(?:\.\d+)?)\s*d(?:ays?)?\s+(\d+)$/i);
  if (text.endsWith(":") && hours) return clockSeconds(hours[1], hours[2], 0, 0);
  const three = bare.match(/^(\d+(?:\.\d+)?)\s*d(?:ays?)?\s+(\d+):([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/i);
  if (three) return clockSeconds(three[1], three[2], three[3], three[4]);
  const two = bare.match(/^(\d+(?:\.\d+)?)\s*d(?:ays?)?\s+(\d+):([0-5]?\d(?:\.\d+)?)$/i);
  if (two) return clockSeconds(two[1], two[2], two[3], 0);
  const minutes = bare.match(/^(\d+(?:\.\d+)?)\s*d(?:ays?)?\s*:([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/i);
  if (minutes) return clockSeconds(minutes[1], 0, minutes[2], minutes[3]);
  const minute = bare.match(/^(\d+(?:\.\d+)?)\s*d(?:ays?)?\s*:([0-5]?\d(?:\.\d+)?)$/i);
  if (minute) return clockSeconds(minute[1], 0, minute[2], 0);
  return null;
}

function clockSeconds(days, hours, minutes, seconds) {
  return Number(days) * 86400 + Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

function parseSpokenTime(text) {
  const part = String.raw`(\d+(?:\.\d+)?)\s*(days?|hours?|hrs?|minutes?|mins?|seconds?|secs?|sec|hr|min|d|h|s)`;
  if (!new RegExp(`^${part}(?:\\s+${part})+$`, "i").test(text)) return null;
  let total = 0;
  for (const match of text.matchAll(new RegExp(part, "gi"))) {
    const name = match[2].toLowerCase();
    const scale = name.startsWith("d") ? 86400 : name === "h" || name.startsWith("ho") || name.startsWith("hr") ? 3600 : name.startsWith("m") ? 60 : 1;
    total += Number(match[1]) * scale;
  }
  return total;
}

function formatClock(seconds) {
  const negative = seconds < 0;
  let magnitude = Math.abs(seconds);
  const days = Math.floor((magnitude + 1e-8) / 86400);
  magnitude -= days * 86400;
  const hours = Math.floor((magnitude + 1e-8) / 3600);
  magnitude -= hours * 3600;
  const minutes = Math.floor((magnitude + 1e-8) / 60);
  const secs = magnitude - minutes * 60;
  const pad = (value) => String(value).padStart(2, "0");
  const clock = `${hours}:${pad(minutes)}:${formatClockSeconds(secs)}`;
  const body = days ? `${days} d ${clock}` : clock;
  return `${negative ? "\u2212" : ""}${body}`;
}

function formatHourClock(seconds) {
  const negative = seconds < 0;
  let magnitude = Math.abs(seconds);
  const hours = Math.floor((magnitude + 1e-8) / 3600);
  magnitude -= hours * 3600;
  const minutes = Math.floor((magnitude + 1e-8) / 60);
  const secs = magnitude - minutes * 60;
  const pad = (value) => String(value).padStart(2, "0");
  return `${negative ? "\u2212" : ""}${hours}:${pad(minutes)}:${formatClockSeconds(secs)}`;
}

function formatClockSeconds(seconds) {
  const rounded = Math.round(seconds * 1e8) / 1e8;
  const whole = Math.floor(rounded + 1e-9);
  const fraction = rounded - whole;
  const head = String(whole).padStart(2, "0");
  if (fraction < 5e-9) return head;
  return head + trimNumber(fraction).slice(1);
}

function formatFallback(quantity) {
  let l = quantity.dim.l;
  let m = quantity.dim.m;
  let t = quantity.dim.t;
  let number = quantity.value * 0.0254 ** l;
  let newtons = 0;
  if (m > 0 && l > 0 && t < 0 && (-t) % 2 === 0) {
    const count = Math.min(m, l, (-t) / 2);
    if (Number.isInteger(count) && count > 0) {
      newtons = count;
      m -= count;
      l -= count;
      t += 2 * count;
    }
  }
  const numerator = [];
  const denominator = [];
  const place = (name, power) => {
    if (!power) return;
    const label = Math.abs(power) === 1 ? name : `${name}^${Math.abs(power)}`;
    (power > 0 ? numerator : denominator).push(label);
  };
  place("N", newtons);
  place("kg", m);
  place("m", l);
  place("s", t);
  const top = numerator.join(" ") || "1";
  const unit = denominator.length ? `${top}/${denominator.join(" ")}` : top;
  return `${formatPlain(number)} ${unit}`.trim();
}

function trimNumber(value) {
  if (Object.is(value, -0)) return "0";
  const text = value.toFixed(8).replace(/\.?0+$/, "");
  return text === "" ? "0" : text;
}

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const next = y;
    y = x % y;
    x = next;
  }
  return x || 1;
}

function defaultLabel(dimension, system) {
  const us = system === "us";
  if (sameDim(dimension, FORCE)) return us ? "kip" : "kN";
  if (sameDim(dimension, MOMENT)) return us ? "kip-ft" : "kNm";
  if (sameDim(dimension, PRESSURE)) return us ? "psi" : "kPa";
  if (sameDim(dimension, LINE)) return us ? "kip/ft" : "kN/m";
  if (sameDim(dimension, MASS)) return us ? "lb" : "kg";
  if (sameDim(dimension, VOLUME)) return us ? "ft^3" : "m^3";
  if (sameDim(dimension, DENSITY)) return us ? "lb/ft^3" : "kg/m^3";
  if (sameDim(dimension, SPECWT)) return us ? "pcf" : "kN/m^3";
  if (sameDim(dimension, TIME)) return "s";
  if (sameDim(dimension, SPEED)) return us ? "ft/s" : "m/s";
  if (sameDim(dimension, ACCEL)) return us ? "ft/s^2" : "m/s^2";
  if (sameDim(dimension, PACE)) return us ? "min/mi" : "min/km";
  if (isPureLength(dimension)) return dimension.l === 1 ? "ftin" : us ? "ft" : "m";
  return null;
}

function displayPower(quantityDim, unitDim) {
  let power = null;
  for (const key of ["l", "m", "t"]) {
    if (unitDim[key] === 0) {
      if (quantityDim[key] !== 0) return null;
      continue;
    }
    const next = quantityDim[key] / unitDim[key];
    if (!Number.isInteger(next)) return null;
    if (power == null) power = next;
    else if (power !== next) return null;
  }
  if (power == null || power === 0) return null;
  return power;
}

function forceUnit(a, b, result) {
  if (!sameDim(result, FORCE)) return null;
  const accel = sameDim(a.dim, ACCEL) ? a.unit : sameDim(b.dim, ACCEL) ? b.unit : null;
  if (accel === "m/s^2") return "N";
  if (accel === "ft/s^2") return "lbf";
  return null;
}

function momentUnit(a, b, result) {
  if (sameDim(result, MOMENT)) {
    const force = sameDim(a.dim, FORCE) ? a.unit : sameDim(b.dim, FORCE) ? b.unit : null;
    const lengthName = isLength1(a.dim) ? a.unit : isLength1(b.dim) ? b.unit : null;
    const length = lengthName === "ftin" ? "ft" : lengthName;
    const pairs = {
      "kip|ft": "kip-ft",
      "kip|in": "kip-in",
      "lbf|ft": "lbf-ft",
      "lbf|in": "lbf-in",
      "kN|m": "kNm",
      "MN|m": "MNm",
    };
    return pairs[`${force}|${length}`] ?? null;
  }
  if (sameDim(a.dim, MOMENT) && isLength1(b.dim) && sameDim(result, FORCE)) {
    const length = b.unit === "ftin" ? "ft" : b.unit;
    const pairs = {
      "kip-ft|ft": "kip",
      "kip-in|in": "kip",
      "lbf-ft|ft": "lbf",
      "lbf-in|in": "lbf",
      "kNm|m": "kN",
      "MNm|m": "MN",
    };
    return pairs[`${a.unit}|${length}`] ?? null;
  }
  if (sameDim(a.dim, MOMENT) && sameDim(b.dim, FORCE) && isLength1(result)) {
    const pairs = {
      "kip-ft|kip": "ft",
      "kip-in|kip": "in",
      "lbf-ft|lbf": "ft",
      "lbf-in|lbf": "in",
      "kNm|kN": "m",
      "MNm|MN": "m",
    };
    return pairs[`${a.unit}|${b.unit}`] ?? null;
  }
  return null;
}

function lineLoadUnit(a, b, result) {
  if (!sameDim(result, LINE)) return null;
  const force = sameDim(a.dim, FORCE) ? a.unit : sameDim(b.dim, FORCE) ? b.unit : null;
  const lengthName = isLength1(a.dim) ? a.unit : isLength1(b.dim) ? b.unit : null;
  const length = lengthName === "ftin" ? "ft" : lengthName;
  const pairs = {
    "kip|ft": "kip/ft",
    "lbf|ft": "lb/ft",
    "kN|m": "kN/m",
    "N|m": "N/m",
    "kN|ft": "kN/ft",
    "kN|ftin": "kN/ft",
  };
  return pairs[`${force}|${length}`] ?? null;
}

function speedUnit(a, b, result) {
  if (!sameDim(result, SPEED) || !isLength1(a.dim) || !isTime1(b.dim)) return null;
  const length = a.unit === "ftin" ? "ft" : a.unit;
  const time = b.unit;
  if (!length || !time) return null;
  if (length === "nmi" && time === "hr") return "knot";
  const label = `${length}/${time}`;
  return UNITS[label] ? label : null;
}

function accelUnit(a, b, result) {
  if (!sameDim(result, ACCEL) || !sameDim(a.dim, SPEED) || !isTime1(b.dim)) return null;
  if (a.unit === "ft/s" && b.unit === "s") return "ft/s^2";
  if (a.unit === "m/s" && b.unit === "s") return "m/s^2";
  return null;
}

function paceUnit(a, b, result) {
  if (!sameDim(result, PACE) || !isTime1(a.dim) || !isLength1(b.dim)) return null;
  const length = b.unit;
  const time = a.unit;
  if (time === "min" && length === "mi") return "min/mi";
  if (time === "min" && length === "km") return "min/km";
  return null;
}

function volumeUnit(a, b, result) {
  if (!sameDim(result, VOLUME)) return null;
  const area = sameDim(a.dim, AREA) ? a : sameDim(b.dim, AREA) ? b : null;
  const length = sameDim(a.dim, LENGTH) ? a : sameDim(b.dim, LENGTH) ? b : null;
  if (!area || !length) return null;
  const lengthName = length.unit === "ftin" ? "ft" : length.unit;
  if (area.unit === `${lengthName}^2` && UNITS[`${lengthName}^3`]) return `${lengthName}^3`;
  return null;
}

function areaUnit(a, b, result) {
  if (!sameDim(result, AREA) || !isLength1(a.dim) || !isLength1(b.dim)) return null;
  const left = a.unit === "ftin" ? "ft" : a.unit;
  const right = b.unit === "ftin" ? "ft" : b.unit;
  if (!left || left !== right) return null;
  const name = `${left}^2`;
  return UNITS[name] ? name : null;
}

function keptUnit(a, b, result) {
  if (isZeroDim(result)) return null;
  if (sameDim(result, TIME) && sameDim(a.dim, TIME) && sameDim(b.dim, TIME) && a.unit !== b.unit) return "hms";
  if (isZeroDim(a.dim)) return b.unit ?? null;
  if (isZeroDim(b.dim)) return a.unit ?? null;
  if (a.unit && a.unit === b.unit) return a.unit;
  return null;
}

function addDim(a, b) {
  return { l: a.l + b.l, m: a.m + b.m, t: a.t + b.t };
}

function subDim(a, b) {
  return { l: a.l - b.l, m: a.m - b.m, t: a.t - b.t };
}

function scaleDim(dimension, power) {
  return { l: norm(dimension.l * power), m: norm(dimension.m * power), t: norm(dimension.t * power) };
}

function norm(value) {
  return Object.is(value, -0) ? 0 : value;
}

function sameDim(a, b) {
  return !!a && !!b && a.l === b.l && a.m === b.m && a.t === b.t;
}

function isZeroDim(dimension) {
  return !!dimension && dimension.l === 0 && dimension.m === 0 && dimension.t === 0;
}

function isPureLength(dimension) {
  return !!dimension && dimension.m === 0 && dimension.t === 0 && dimension.l !== 0;
}

function isLength1(dimension) {
  return !!dimension && dimension.l === 1 && dimension.m === 0 && dimension.t === 0;
}

function isTime1(dimension) {
  return !!dimension && dimension.l === 0 && dimension.m === 0 && dimension.t === 1;
}

export function raise(y, x) {
  if (!isZeroDim(x.dim)) return fail("Power must be a plain number");
  const exponent = x.value;
  const whole = Number.isInteger(exponent);
  if (!whole && !isZeroDim(y.dim)) return fail("Power must be a whole number");
  const value = y.value ** exponent;
  if (!Number.isFinite(value)) return fail("Undefined");
  const dim = whole ? scaleDim(y.dim, exponent) : { l: 0, m: 0, t: 0 };
  return ok(value, dim, isZeroDim(dim) ? null : y.unit ?? null);
}

export function squareRoot(quantity) {
  if (hasImag(quantity)) return fail("Real numbers only");
  if (quantity.value < 0) return fail("Undefined");
  for (const key of ["l", "m", "t"]) {
    if (quantity.dim[key] % 2 !== 0) return fail("Needs a square");
  }
  const dim = { l: quantity.dim.l / 2, m: quantity.dim.m / 2, t: quantity.dim.t / 2 };
  return ok(Math.sqrt(quantity.value), dim, isZeroDim(dim) ? null : fittedUnit(quantity.unit, dim));
}

export function reciprocal(quantity) {
  if (quantity.value === 0) return fail("Divide by zero");
  const value = 1 / quantity.value;
  if (!Number.isFinite(value)) return fail("Undefined");
  const dim = scaleDim(quantity.dim, -1);
  return ok(value, dim, isZeroDim(dim) ? null : pairedUnit(quantity.unit, dim));
}

function pairedUnit(unit, dimension) {
  const pairs = { "mi/hr": "min/mi", "km/hr": "min/km", "min/mi": "mi/hr", "min/km": "km/hr" };
  const paired = pairs[unit];
  if (paired && sameDim(UNITS[paired].dim, dimension)) return paired;
  if (sameDim(dimension, PACE) || sameDim(dimension, SPEED)) return null;
  return unit ?? null;
}

export function logarithm(quantity, base) {
  if (!isZeroDim(quantity.dim)) return fail("Needs a plain number");
  if (!(quantity.value > 0)) return fail("Out of range");
  const value = base === 10 ? Math.log10(quantity.value) : Math.log(quantity.value);
  if (!Number.isFinite(value)) return fail("Undefined");
  return ok(value, { l: 0, m: 0, t: 0 });
}

export function exponential(quantity, base) {
  if (!isZeroDim(quantity.dim)) return fail("Needs a plain number");
  const value = base === 10 ? 10 ** quantity.value : Math.exp(quantity.value);
  if (!Number.isFinite(value)) return fail("Undefined");
  return ok(value, { l: 0, m: 0, t: 0 });
}

export function trig(name, value, angle = "deg") {
  const degrees = angle !== "rad";
  if (!Number.isFinite(value)) return fail("Undefined");
  if (name === "tan" && degrees && nearRightAngle(value)) return fail("Undefined");
  const radians = (degrees ? value * Math.PI : value) / (degrees ? 180 : 1);
  let result;
  if (name === "sin") result = Math.sin(radians);
  else if (name === "cos") result = Math.cos(radians);
  else if (name === "tan") result = Math.tan(radians);
  else if (name === "asin" || name === "acos") {
    if (value < -1 || value > 1) return fail("Out of range");
    result = name === "asin" ? Math.asin(value) : Math.acos(value);
    if (degrees) result *= 180 / Math.PI;
  } else if (name === "atan") {
    result = Math.atan(value);
    if (degrees) result *= 180 / Math.PI;
  } else if (name === "sinh") result = Math.sinh(value);
  else if (name === "cosh") result = Math.cosh(value);
  else if (name === "tanh") result = Math.tanh(value);
  else return fail("Unknown function");
  if (!Number.isFinite(result)) return fail("Undefined");
  return ok(result, { l: 0, m: 0, t: 0 });
}

function nearRightAngle(degrees) {
  const wrapped = ((degrees % 180) + 180) % 180;
  return Math.abs(wrapped - 90) < 1e-8;
}

function imagOf(quantity) {
  return Number.isFinite(quantity.imag) ? quantity.imag : 0;
}

function hasImag(quantity) {
  return Math.abs(imagOf(quantity)) > 1e-12;
}

function zeroDim() {
  return { l: 0, m: 0, t: 0 };
}

function complexResult(a, b, reals, imags) {
  if (!hasImag(a) && !hasImag(b)) return null;
  if (!isZeroDim(a.dim) || !isZeroDim(b.dim)) return fail("Complex numbers have no unit");
  return ok(reals(a.value, b.value), zeroDim(), null, imags(imagOf(a), imagOf(b)));
}

function fittedUnit(unit, dim) {
  if (unit && UNITS[unit] && displayPower(dim, UNITS[unit].dim) != null) return unit;
  if (typeof unit === "string" && unit.endsWith("^2") && sameDim(dim, LENGTH)) {
    const base = unit.slice(0, -2);
    if (UNITS[base] && sameDim(UNITS[base].dim, LENGTH)) return base;
  }
  return null;
}

function ok(value, dimension, unit = null, imag = 0) {
  return { ok: true, value, imag, dim: dimension, unit };
}

function fail(error) {
  return { ok: false, error };
}
