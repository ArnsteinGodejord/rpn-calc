import assert from "node:assert/strict";
import { add, compatible, convertTarget, div, exponential, formatQuantity, logarithm, mul, parseInput, raise, reciprocal, squareRoot, sub, trig } from "../src/quantity.js";

const L = (l) => ({ l, m: 0, t: 0 });
const ZERO = { l: 0, m: 0, t: 0 };

function length(text) {
  const parsed = parseInput(text);
  assert.equal(parsed.ok, true, parsed.error);
  return parsed;
}

assert.equal(length("5' 2 3/16\"").value, 62.1875);
assert.deepEqual(length("5' 2 3/16\"").dim, L(1));
assert.equal(length("23\"").value, 23);
assert.equal(length("5'").value, 60);
assert.equal(length("2 3/16\"").value, 2.1875);
assert.equal(length("3/16\"").value, 0.1875);
assert.equal(length("2.125786\"").value, 2.125786);
assert.equal(length("5.25'").value, 63);
assert.equal(length("5' 2.125786\"").value, 62.125786);
assert.equal(length("5ft 2in").value, 62);
assert.equal(length("5'2\"").value, 62);
assert.equal(length("5'2").value, 62);
assert.equal(length("5' 2").value, 62);
assert.equal(length("2-3/16\"").value, 2.1875);
assert.equal(length("-5' 2\"").value, -62);

const plain = parseInput("2");
assert.deepEqual(plain.dim, ZERO);
assert.equal(plain.value, 2);
assert.equal(parseInput("1/2").value, 0.5);
assert.equal(parseInput(".5").value, 0.5);
assert.equal(parseInput("5' 2\"").ok, true);
assert.equal(parseInput("abc").ok, false);

const sum = add(length("5' 2 3/16\""), length("23\""));
assert.equal(sum.ok, true);
assert.equal(formatQuantity(sum, { denom: 16, mode: "fraction" }), "7' 1 3/16\"");

assert.equal(formatQuantity(length("2.2\""), { denom: 16 }), "2 3/16\"");
assert.equal(formatQuantity(length("2.125786\""), { denom: 16, mode: "decimal" }), "2.125786\"");
assert.equal(formatQuantity(length("5.25'"), { denom: 16 }), "5' 3\"");
assert.equal(formatQuantity({ value: 2.125, dim: L(1) }, { denom: 16 }), "2 1/8\"");
assert.equal(formatQuantity({ value: 0, dim: L(1) }, { denom: 16 }), "0\"");
assert.equal(formatQuantity({ value: -62.1875, dim: L(1) }, { denom: 16 }), "\u22125' 2 3/16\"");

const scaled = mul(length("5' 2\""), parseInput("2"));
assert.equal(formatQuantity(scaled, { denom: 16 }), "10' 4\"");

const area = mul(length("5'"), length("4'"));
assert.deepEqual(area.dim, L(2));
assert.equal(formatQuantity(area), "20 ft^2");

const ratio = div(length("10'"), length("2'"));
assert.deepEqual(ratio.dim, ZERO);
assert.equal(formatQuantity(ratio), "5");

assert.equal(add(length("5'"), parseInput("2")).ok, false);
assert.equal(sub(length("5'"), length("2'")).value, 36);
assert.equal(div(parseInput("1"), parseInput("0")).ok, false);

assert.equal(length("5 ft").value, 60);
assert.deepEqual(length("10 mm").dim, L(1));
assert.deepEqual(parseInput("5 ft^2").dim, L(2));
assert.equal(formatQuantity(parseInput("5 ft^2")), "5 ft^2");
assert.equal(formatQuantity(parseInput("5 ft2")), "5 ft^2");
assert.equal(formatQuantity(parseInput("5ft2")), "5 ft^2");
assert.equal(parseInput("5 ft2").value, parseInput("5 ft^2").value);
assert.equal(formatQuantity(parseInput("2 ft3")), "2 ft^3");
assert.equal(formatQuantity(parseInput("4 m2")), "4 m^2");
assert.equal(formatQuantity(parseInput("3 mm2")), "3 mm^2");
assert.equal(formatQuantity(parseInput("5 ft")), "5 ft");
assert.equal(formatQuantity(parseInput("10 mm")), "10 mm");
assert.equal(formatQuantity(parseInput("2 m")), "2 m");
assert.equal(formatQuantity(parseInput("2 m^2")), "2 m^2");
assert.equal(formatQuantity(mul(parseInput("5 ft"), parseInput("4 ft"))), "20 ft^2");
assert.equal(parseInput("5E2").value, 500);
assert.deepEqual(parseInput("5E2").dim, ZERO);
assert.equal(parseInput("5E2 ft").value, 6000);
assert.deepEqual(parseInput("4 mm^-1").dim, L(-1));
assert.equal(formatQuantity(add(length("5 ft"), length("10 mm")), { unit: "mm" }), "1534 mm");

const converted = length("5' 2 3/16\"");
assert.equal(formatQuantity({ ...converted, unit: "m" }), "1.5795625 m");
assert.equal(formatQuantity({ ...converted, unit: "mm" }), "1579.5625 mm");
assert.equal(formatQuantity({ ...converted, unit: "ft" }), "5.18229167 ft");
assert.equal(convertTarget("ft"), "ft");
assert.equal(convertTarget("ftin"), "ftin");
assert.equal(formatQuantity({ ...converted, unit: "ftin" }, { denom: 16, mode: "fraction" }), "5' 2 3/16\"");
assert.equal(formatQuantity({ ...converted, unit: "ftin" }, { denom: 16, mode: "decimal" }), "5' 2.1875\"");
assert.equal(formatQuantity({ ...converted, unit: "in" }, { denom: 16, mode: "fraction" }), "62 3/16 in");
assert.equal(formatQuantity({ ...converted, unit: "in" }, { denom: 16, mode: "decimal" }), "62.1875 in");

const volume = mul(mul(parseInput("2 ft"), parseInput("3 ft")), parseInput("4 ft"));
assert.equal(formatQuantity(volume), "24 ft^3");
assert.equal(formatQuantity(add(parseInput("2 kN"), parseInput("3 kN"))), "5 kN");
assert.equal(add(parseInput("1 kN"), parseInput("1 m")).ok, false);

const pressure = div(parseInput("10 kN"), parseInput("2 ft^2"));
assert.equal(pressure.ok, true);
assert.deepEqual(pressure.dim, { l: -1, m: 1, t: -2 });
assert.match(formatQuantity(pressure), / kPa$/);
assert.match(formatQuantity(pressure, { system: "us" }), / psi$/);
assert.match(formatQuantity(pressure, { system: "iso" }), / kPa$/);
assert.match(formatQuantity({ ...pressure, unit: "psi" }), / psi$/);
assert.match(formatQuantity({ ...pressure, unit: "ksi" }), / ksi$/);
near(formatQuantity({ ...pressure, unit: "psi" }), 10000 / 4.4482216152605 / 288);

const density = div(parseInput("2500 kg"), parseInput("1 m^3"));
assert.deepEqual(density.dim, { l: -3, m: 1, t: 0 });
assert.equal(formatQuantity(density), "2500 kg/m^3");
assert.equal(formatQuantity({ ...density, unit: "lb/ft^3" }).endsWith(" lb/ft^3"), true);
const mass = mul({ ...density, unit: "kg/m^3" }, parseInput("2 m^3"));
assert.deepEqual(mass.dim, { l: 0, m: 1, t: 0 });
assert.equal(formatQuantity(mass), "5000 kg");
assert.equal(formatQuantity(div(parseInput("5000 kg"), parseInput("2 m^3")), { }), "2500 kg/m^3");

assert.equal(formatQuantity(parseInput("2 kip-ft")), "2 kip-ft");
assert.equal(formatQuantity(parseInput("3 kip ft")), "3 kip-ft");
assert.equal(formatQuantity(parseInput("4 kip-in")), "4 kip-in");
assert.equal(formatQuantity(parseInput("5 lbf-ft")), "5 lbf-ft");
assert.equal(formatQuantity(parseInput("6 ft-lb")), "6 lbf-ft");
assert.equal(formatQuantity(parseInput("7 lbf-in")), "7 lbf-in");
assert.equal(formatQuantity(parseInput("8 in-lb")), "8 lbf-in");
assert.equal(formatQuantity(parseInput("9 kNm")), "9 kNm");
assert.equal(formatQuantity(parseInput("9 kn-m")), "9 kNm");
assert.equal(formatQuantity(parseInput("2 MNm")), "2 MNm");
assert.equal(formatQuantity(parseInput("2 mn m")), "2 MNm");
assert.equal(formatQuantity(mul(parseInput("2 kip"), parseInput("3 ft"))), "6 kip-ft");
assert.equal(formatQuantity(mul(parseInput("2 kip"), parseInput("36 in"))), "72 kip-in");
assert.equal(formatQuantity(mul(parseInput("4 lbf"), parseInput("2 ft"))), "8 lbf-ft");
assert.equal(formatQuantity(mul(parseInput("4 lbf"), parseInput("3 in"))), "12 lbf-in");
assert.equal(formatQuantity(mul(parseInput("2 kN"), parseInput("4 m"))), "8 kNm");
assert.equal(formatQuantity(mul(parseInput("2 MN"), parseInput("3 m"))), "6 MNm");
assert.equal(formatQuantity(div(parseInput("6 kip-ft"), parseInput("3 ft"))), "2 kip");
assert.equal(formatQuantity(div(parseInput("6 kip-ft"), parseInput("2 kip"))), "3 ft");
assert.equal(formatQuantity(div(parseInput("8 kNm"), parseInput("4 m"))), "2 kN");
assert.equal(formatQuantity(div(parseInput("6 MNm"), parseInput("2 MN"))), "3 m");
assert.equal(formatQuantity({ ...parseInput("12 kip-in"), unit: "kip-ft" }), "1 kip-ft");
assert.equal(formatQuantity({ ...parseInput("1 kip-ft"), unit: "lbf-ft" }), "1000 lbf-ft");
assert.equal(formatQuantity({ ...parseInput("1 kip-ft"), unit: "lbf-in" }), "12000 lbf-in");
assert.ok(Math.abs(parseInput("1 MNm").value / parseInput("1 kNm").value - 1000) < 1e-6);
near(formatQuantity({ ...parseInput("1 kip-ft"), unit: "kNm" }), 4.4482216152605 * 0.3048);
assert.equal(formatQuantity({ ...parseInput("1 kip-ft"), unit: "ft" }, { system: "us" }), "1 kip-ft");
assert.equal(formatQuantity({ value: (1 / 0.0254) ** 3, dim: { l: 3, m: 1, t: -2 }, unit: null }), "1 N m^2");
assert.equal(formatQuantity(mul(parseInput("10 kg"), parseInput("2 m/s^2")), { system: "iso" }), "20 N");
assert.equal(formatQuantity(parseInput("2 kip/ft")), "2 kip/ft");
assert.equal(formatQuantity(parseInput("3 lbs/ft")), "3 lb/ft");
assert.equal(formatQuantity(parseInput("4 kN/m")), "4 kN/m");
assert.equal(formatQuantity(div(parseInput("10 kip"), parseInput("5 ft"))), "2 kip/ft");
assert.equal(formatQuantity(div(parseInput("10 kN"), parseInput("2 m"))), "5 kN/m");
assert.equal(formatQuantity(parseInput("1 ksf")), "1 ksf");
assert.equal(formatQuantity({ ...parseInput("1 ksf"), unit: "psf" }), "1000 psf");
near(formatQuantity({ ...parseInput("1 kip/ft"), unit: "kN/m" }), 4.4482216152605 / 0.3048);

assert.equal(formatQuantity(parseInput("2 MN")), "2 MN");
assert.ok(Math.abs(parseInput("1 MN").value / parseInput("1 kN").value - 1000) < 1e-6);
assert.equal(formatQuantity(parseInput("2 kn")), "2 kN");
assert.ok(Math.abs(parseInput("1 km").value / parseInput("1 m").value - 1000) < 1e-6);
near(formatQuantity({ ...parseInput("1 mi"), unit: "m" }), 1609.344);
near(formatQuantity({ ...parseInput("1 nmi"), unit: "m" }), 1852);
assert.equal(formatQuantity(parseInput("3 miles")), "3 mi");
assert.equal(formatQuantity(div(parseInput("10 m"), parseInput("2 s"))), "5 m/s");
assert.equal(formatQuantity(div(parseInput("12 ft"), parseInput("2 s"))), "6 ft/s");
assert.equal(formatQuantity(div(parseInput("1 nmi"), parseInput("1 hr"))), "1 knot");
assert.equal(formatQuantity(parseInput("2 t")), "2 t");
assert.equal(formatQuantity(parseInput("2 tonne")), "2 t");
assert.equal(formatQuantity(parseInput("2 metric ton")), "2 t");
assert.equal(formatQuantity(parseInput("2 ton")), "2 ton");
assert.equal(formatQuantity(parseInput("2 tons")), "2 ton");
assert.equal(formatQuantity(parseInput("2 short ton")), "2 ton");
assert.equal(formatQuantity(parseInput("2 lton")), "2 lton");
assert.equal(formatQuantity(parseInput("2 long ton")), "2 lton");
near(formatQuantity({ ...parseInput("1 t"), unit: "kg" }), 1000);
near(formatQuantity({ ...parseInput("1 ton"), unit: "lb" }), 2000);
near(formatQuantity({ ...parseInput("1 lton"), unit: "lb" }), 2240);
assert.equal(formatQuantity(parseInput("2 tf")), "2 tf");
assert.ok(Math.abs(parseInput("1 tf").value / parseInput("1 kN").value - 9.80665) < 1e-6);
assert.equal(formatQuantity(parseInput("2 g")), "2 g");
assert.equal(parseInput("2 g").dim.m, 1);
assert.equal(formatQuantity(parseInput("1 g0")), "1 g");
assert.equal(parseInput("1 g0").dim.t, -2);
assert.equal(formatQuantity(parseInput("3 ft/s2")), "3 ft/s^2");
assert.equal(formatQuantity(parseInput("3 ft/s^2")), "3 ft/s^2");
assert.equal(formatQuantity(parseInput("4 m/s2")), "4 m/s^2");
assert.equal(formatQuantity(div(parseInput("10 ft/s"), parseInput("2 s"))), "5 ft/s^2");
assert.equal(formatQuantity(div(parseInput("10 m/s"), parseInput("2 s"))), "5 m/s^2");
assert.ok(Math.abs(parseInput("1 g0").value / parseInput("1 m/s^2").value - 9.80665) < 1e-6);
assert.equal(formatQuantity(parseInput("6 min/mi")), "6 min/mi");
assert.equal(formatQuantity(parseInput("5 min/mile")), "5 min/mi");
assert.equal(formatQuantity(parseInput("5 min/km")), "5 min/km");
assert.equal(formatQuantity(div(parseInput("30 min"), parseInput("5 mi"))), "6 min/mi");
assert.equal(formatQuantity(div(parseInput("25 min"), parseInput("5 km"))), "5 min/km");
assert.equal(formatQuantity(reciprocal(parseInput("10 mph"))), "6 min/mi");
assert.equal(formatQuantity(reciprocal(parseInput("6 min/mi"))), "10 mi/hr");
assert.equal(formatQuantity(reciprocal(parseInput("5 min/km"))), "12 km/hr");
assert.equal(formatQuantity(reciprocal(parseInput("12 km/h"))), "5 min/km");
assert.equal(formatQuantity(parseInput("60 mph")), "60 mi/hr");
assert.equal(formatQuantity(parseInput("10 km/h")), "10 km/hr");
near(formatQuantity({ ...parseInput("1 knot"), unit: "m/s" }), 1852 / 3600);
assert.equal(formatQuantity(parseInput("4 mm/s")), "4 mm/s");
assert.equal(add(parseInput("1 m/s"), parseInput("1 s")).ok, false);

assert.equal(formatQuantity(trig("sin", 30, "deg")), "0.5");
assert.equal(formatQuantity(trig("cos", 60, "deg")), "0.5");
assert.equal(formatQuantity(trig("tan", 45, "deg")), "1");
assert.equal(formatQuantity(trig("asin", 0.5, "deg")), "30");
assert.equal(formatQuantity(trig("acos", 0.5, "deg")), "60");
assert.equal(formatQuantity(trig("atan", 1, "deg")), "45");
assert.equal(formatQuantity(trig("sin", Math.PI / 2, "rad")), "1");
assert.equal(formatQuantity(trig("sinh", 0, "deg")), "0");
assert.equal(formatQuantity(trig("cosh", 0, "deg")), "1");
assert.equal(formatQuantity(trig("tanh", 0, "deg")), "0");
assert.equal(trig("asin", 2, "deg").ok, false);
assert.equal(trig("tan", 90, "deg").ok, false);

assert.equal(formatQuantity(raise(parseInput("4 ft"), parseInput("2"))), "16 ft^2");
assert.equal(formatQuantity(squareRoot(parseInput("16 ft^2"))), "4 ft");
assert.equal(formatQuantity(squareRoot(parseInput("9"))), "3");
assert.equal(formatQuantity(reciprocal(parseInput("4"))), "0.25");
assert.equal(formatQuantity(logarithm(parseInput("100"), 10)), "2");
assert.equal(formatQuantity(logarithm(parseInput(String(Math.E)), Math.E)), "1");
assert.equal(formatQuantity(exponential(parseInput("2"), 10)), "100");
assert.equal(formatQuantity(exponential(parseInput("0"), Math.E)), "1");
assert.equal(logarithm(parseInput("-1"), 10).ok, false);
assert.equal(squareRoot(parseInput("-4")).ok, false);
assert.equal(raise(parseInput("4 ft"), parseInput("1.5")).ok, false);

assert.equal(formatQuantity(parseInput("2:23:12.56")), "2:23:12.56");
assert.equal(formatQuantity(parseInput("2:3")), "2:03:00");
assert.equal(formatQuantity(parseInput("10:")), "10:00:00");
assert.equal(formatQuantity(parseInput("10:20:")), "10:20:00");
assert.equal(formatQuantity(parseInput("12 d 10:")), "12 d 10:00:00");
assert.equal(formatQuantity(parseInput(":2:3")), "0:02:03");
assert.equal(formatQuantity(parseInput(":4")), "0:04:00");
assert.equal(formatQuantity(parseInput("12 d :4")), "12 d 0:04:00");
assert.equal(formatQuantity(parseInput("12 d :2:3")), "12 d 0:02:03");
assert.equal(formatQuantity(parseInput("12:32")), "12:32:00");
assert.equal(formatQuantity(parseInput("12 d 3:04")), "12 d 3:04:00");
assert.equal(formatQuantity(parseInput("12:32:00")), "12:32:00");
assert.equal(formatQuantity(parseInput("0:12:32")), "0:12:32");
assert.equal(formatQuantity(parseInput("2 hr 3s")), "2:00:03");
assert.equal(formatQuantity(parseInput("2 hr 3 min 4 s")), "2:03:04");
assert.equal(formatQuantity(parseInput("12 d 3 hr 4 min 3.12 s")), "12 d 3:04:03.12");
assert.equal(formatQuantity(parseInput("12 days 3 hours 4 minutes 3.12 seconds")), "12 d 3:04:03.12");
assert.equal(parseInput("12:03:04:03.12").error, "Days use d");
assert.equal(formatQuantity(parseInput("12 d 3:04:03.12")), "12 d 3:04:03.12");
assert.equal(formatQuantity(parseInput("26:00:00")), "1 d 2:00:00");
assert.equal(formatQuantity(parseInput("3 hr")), "3 hr");
assert.equal(formatQuantity(parseInput("12 d")), "12 d");
assert.equal(
  formatQuantity(add(parseInput("12 d"), add(parseInput("3 hr"), add(parseInput("4 min"), parseInput("3.12 s"))))),
  "12 d 3:04:03.12",
);
assert.equal(formatQuantity(add(parseInput("2 s"), parseInput("3 s"))), "5 s");
assert.equal(convertTarget("hms"), "hms");
assert.equal(compatible(parseInput("3 hr").dim, "hms"), true);
assert.equal(compatible(parseInput("3 ft").dim, "hms"), false);
assert.equal(formatQuantity({ ...parseInput("1.5 d"), unit: "hms" }), "1 d 12:00:00");
assert.equal(formatQuantity({ ...parseInput("12 d 3:04:03.12"), unit: "hr", }, { mode: "decimal" }).endsWith(" hr"), true);
assert.equal(formatQuantity({ ...parseInput("12 d 3:04:03.12"), unit: "hms" }), "12 d 3:04:03.12");
assert.equal(convertTarget("clock"), "clock");
assert.equal(formatQuantity({ ...parseInput("1.5 d"), unit: "clock" }), "36:00:00");
assert.equal(formatQuantity({ ...parseInput("12 d 3:04:03.12"), unit: "clock" }), "291:04:03.12");

assert.equal(formatQuantity({ ...parseInput("1 ft3"), unit: "in^3" }, { mode: "decimal" }), "1728 in^3");
assert.equal(formatQuantity({ ...parseInput("1 L"), unit: "cm^3" }, { mode: "decimal" }), "1000 cm^3");
assert.equal(formatQuantity({ ...parseInput("1 gal"), unit: "in^3" }, { mode: "decimal" }), "231 in^3");
assert.equal(formatQuantity(parseInput("2 m3"), { mode: "decimal" }), "2 m^3");
assert.equal(mul(parseInput("4 ft^2"), parseInput("3 ft")).unit, "ft^3");
assert.equal(formatQuantity({ ...parseInput("1 T/m3"), unit: "kg/m^3" }, { mode: "decimal" }), "1000 kg/m^3");
assert.equal(formatQuantity(parseInput("1 t/m3"), { mode: "decimal" }), "1 t/m^3");
assert.equal(formatQuantity(parseInput("9.81 kN/m3"), { mode: "decimal" }), "9.81 kN/m^3");
assert.equal(parseInput("1 kN/m3").dim.l, -2);
assert.equal(add(parseInput("1 t/m3"), parseInput("1 kN/m3")).ok, false);
assert.equal(formatQuantity({ ...parseInput("1 acre"), unit: "ft^2" }, { mode: "decimal" }), "43560 ft^2");
assert.equal(formatQuantity({ ...parseInput("1 ha"), unit: "m^2" }, { mode: "decimal" }), "10000 m^2");
assert.equal(convertTarget("acre"), "acre");
assert.equal(convertTarget("ft^2"), "ft^2");
assert.equal(mul(parseInput("5 ft"), parseInput("4 ft")).unit, "ft^2");
assert.equal(formatQuantity({ value: 0, imag: 1, dim: ZERO }), "1i");
assert.equal(formatQuantity({ value: 2, imag: -3, dim: ZERO }), "2 \u2212 3i");
const complex = mul({ value: 0, imag: 1, dim: ZERO }, { value: 0, imag: 1, dim: ZERO });
assert.equal(complex.ok, true);
assert.ok(Math.abs(complex.value + 1) < 1e-12);
assert.ok(Math.abs(complex.imag) < 1e-12);

console.log("quantity tests passed");

function near(text, expected) {
  const value = Number(text.split(" ")[0]);
  assert.ok(Math.abs(value - expected) < 1e-5, `${text} ~ ${expected}`);
}
