const IN_PER_M = 1 / 0.0254;
const KG_PER_LB = 0.45359237;
const N_PER_LBF = 4.4482216152605;
const SCALE_N = IN_PER_M;
const SCALE_LBF = SCALE_N * N_PER_LBF;
const SCALE_PA = 1 / IN_PER_M;

const LENGTH = { l: 1, m: 0, t: 0 };
const MASS = { l: 0, m: 1, t: 0 };
const FORCE = { l: 1, m: 1, t: -2 };
const PRESSURE = { l: -1, m: 1, t: -2 };
const LINE = { l: 0, m: 1, t: -2 };
const DENSITY = { l: -3, m: 1, t: 0 };

const UNITS = {
  ft: spec("ft", LENGTH, 12),
  in: spec("in", LENGTH, 1),
  m: spec("m", LENGTH, IN_PER_M),
  mm: spec("mm", LENGTH, IN_PER_M / 1000),
  ftin: spec("ftin", LENGTH, 1),
  N: spec("N", FORCE, SCALE_N),
  kN: spec("kN", FORCE, SCALE_N * 1000),
  lbf: spec("lbf", FORCE, SCALE_LBF),
  kip: spec("kip", FORCE, SCALE_LBF * 1000),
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
  "kg/m^3": spec("kg/m^3", DENSITY, 1 / IN_PER_M ** 3),
  "lb/ft^3": spec("lb/ft^3", DENSITY, KG_PER_LB / 12 ** 3),
  "g/cm^3": spec("g/cm^3", DENSITY, 1000 / IN_PER_M ** 3),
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
  "kg/m^3": "kg/m^3",
  "kg/m3": "kg/m^3",
  "lb/ft^3": "lb/ft^3",
  "lb/ft3": "lb/ft^3",
  "g/cm^3": "g/cm^3",
  "g/cm3": "g/cm^3",
};

const TOKEN_SOURCE = [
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
  "tonnes?",
  "grams?",
  "feet",
  "foot",
  "kips?",
  "kg/m\\^3",
  "kg/m3",
  "lb/ft\\^3",
  "lb/ft3",
  "g/cm\\^3",
  "g/cm3",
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
  "ft",
  "in",
  "lb",
  "n",
  "g",
  "t",
  "m",
  "'",
  '"',
].join("|");

const NUMBER = String.raw`((?:\d+\s+\d+\s*\/\s*\d+)|(?:\d+-\d+\s*\/\s*\d+)|(?:\d+\s*\/\s*\d+)|(?:\d+(?:\.\d+)?)|(?:\.\d+))`;
const SINGLE = new RegExp(`^${NUMBER}(?:e([+-]?\\d+))?(?:\\s*(${TOKEN_SOURCE})(?:\\^([+-]?\\d+))?)?$`, "i");
const TRAILING_UNIT = new RegExp(`\\s*(?:${TOKEN_SOURCE})\\s*$`, "i");
const END_UNIT = new RegExp(`(?:${TOKEN_SOURCE})$`, "i");

export const DENOMINATIONS = [2, 4, 8, 16, 32, 64, 128];
export const DISPLAY_UNITS = ["ftin", "ft", "in", "m", "mm"];

export function parseInput(raw) {
  const prepared = prepare(raw);
  if (!prepared.ok) return prepared;

  const single = parseSingle(prepared.text);
  if (single) return ok(prepared.sign * single.value, single.dim, single.unit);

  if (prepared.text.includes("^")) return fail("Use one unit before the power");

  const compound = parseCompound(prepared.text);
  if (compound) return ok(prepared.sign * compound, { l: 1, m: 0, t: 0 }, "ftin");
  return fail("Cannot read that number");
}

export function add(a, b) {
  if (!sameDim(a.dim, b.dim)) return fail("Those units cannot be added");
  return ok(a.value + b.value, a.dim, keptUnit(a, b, a.dim));
}

export function sub(a, b) {
  if (!sameDim(a.dim, b.dim)) return fail("Those units cannot be subtracted");
  return ok(a.value - b.value, a.dim, keptUnit(a, b, a.dim));
}

export function mul(a, b) {
  const dimension = addDim(a.dim, b.dim);
  return ok(a.value * b.value, dimension, keptUnit(a, b, dimension));
}

export function div(a, b) {
  if (b.value === 0) return fail("Divide by zero");
  const dimension = subDim(a.dim, b.dim);
  return ok(a.value / b.value, dimension, keptUnit(a, b, dimension) ?? lineLoadUnit(a, b, dimension));
}

export function formatQuantity(quantity, options = {}) {
  const denom = options.denom ?? 16;
  const mode = options.mode ?? "fraction";
  const display = options.unit ?? "ftin";
  const system = options.system === "us" ? "us" : "iso";
  if (!Number.isFinite(quantity.value)) return "Error";
  if (isZeroDim(quantity.dim)) return formatPlain(quantity.value);

  let preferred = quantity.unit;
  if (!preferred || !UNITS[preferred]) preferred = isPureLength(quantity.dim) ? display : defaultLabel(quantity.dim, system);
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

export function convertTarget(token, options = {}) {
  if (token === "'") return "ftin";
  if (token === '"') return "in";
  const name = canonicalUnit(token);
  if (name === "'") return "ftin";
  if (name === '"') return "in";
  if (!name || !UNITS[name]) return null;
  if (name === "ft" && options.mode === "fraction" && isLength1(options.dim)) return "ftin";
  return name;
}

export function compatible(quantityDim, unitName) {
  const spec = UNITS[unitName];
  if (!spec || !quantityDim) return false;
  return displayPower(quantityDim, spec.dim) != null;
}

export function unitRejectMessage(unitName) {
  const spec = UNITS[unitName];
  if (!spec) return "Unknown unit";
  if (sameDim(spec.dim, LENGTH)) return "Not a length";
  if (sameDim(spec.dim, FORCE)) return "Not a force";
  if (sameDim(spec.dim, PRESSURE)) return "Not a pressure";
  if (sameDim(spec.dim, LINE)) return "Not a line load";
  if (sameDim(spec.dim, MASS)) return "Not a mass";
  if (sameDim(spec.dim, DENSITY)) return "Not a density";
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
  const power = match[4] == null ? 1 : Number(match[4]);
  const name = canonicalUnit(token);
  if (!name) return null;
  if (name === "'") return { value: scaled * 12 ** power, dim: { l: power, m: 0, t: 0 }, unit: "ftin" };
  if (name === '"') return { value: scaled, dim: { l: power, m: 0, t: 0 }, unit: "ftin" };
  const unitSpec = UNITS[name];
  return { value: scaled * unitSpec.scale ** power, dim: scaleDim(unitSpec.dim, power), unit: unitSpec.label };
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

function formatPlain(value) {
  if (Object.is(value, -0)) return "0";
  const negative = value < 0;
  return `${negative ? "\u2212" : ""}${trimNumber(Math.abs(value))}`;
}

function formatFallback(quantity) {
  const metres = quantity.value * 0.0254 ** quantity.dim.l;
  const bits = [];
  if (quantity.dim.m) bits.push(powerLabel("kg", quantity.dim.m));
  if (quantity.dim.l) bits.push(powerLabel("m", quantity.dim.l));
  if (quantity.dim.t) bits.push(powerLabel("s", quantity.dim.t));
  return `${formatPlain(metres)} ${bits.join(" ")}`.trim();
}

function powerLabel(name, power) {
  return power === 1 ? name : `${name}^${power}`;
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
  if (sameDim(dimension, PRESSURE)) return us ? "psi" : "kPa";
  if (sameDim(dimension, LINE)) return us ? "kip/ft" : "kN/m";
  if (sameDim(dimension, MASS)) return us ? "lb" : "kg";
  if (sameDim(dimension, DENSITY)) return us ? "lb/ft^3" : "kg/m^3";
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

function keptUnit(a, b, result) {
  if (isZeroDim(result)) return null;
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

function ok(value, dimension, unit = null) {
  return { ok: true, value, dim: dimension, unit };
}

function fail(error) {
  return { ok: false, error };
}
