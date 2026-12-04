import assert from "node:assert/strict";
import { add, convertTarget, div, formatQuantity, mul, parseInput, sub } from "../src/quantity.js";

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
assert.equal(convertTarget("ft", { mode: "fraction", dim: L(1) }), "ftin");
assert.equal(convertTarget("ft", { mode: "decimal", dim: L(1) }), "ft");
assert.equal(convertTarget("ft", { mode: "fraction", dim: L(2) }), "ft");
assert.equal(formatQuantity({ ...converted, unit: convertTarget("ft", { mode: "fraction", dim: L(1) }) }, { denom: 16, mode: "fraction" }), "5' 2 3/16\"");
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

assert.equal(formatQuantity(parseInput("2 kip/ft")), "2 kip/ft");
assert.equal(formatQuantity(parseInput("3 lbs/ft")), "3 lb/ft");
assert.equal(formatQuantity(parseInput("4 kN/m")), "4 kN/m");
assert.equal(formatQuantity(div(parseInput("10 kip"), parseInput("5 ft"))), "2 kip/ft");
assert.equal(formatQuantity(div(parseInput("10 kN"), parseInput("2 m"))), "5 kN/m");
assert.equal(formatQuantity(parseInput("1 ksf")), "1 ksf");
assert.equal(formatQuantity({ ...parseInput("1 ksf"), unit: "psf" }), "1000 psf");
near(formatQuantity({ ...parseInput("1 kip/ft"), unit: "kN/m" }), 4.4482216152605 / 0.3048);

console.log("quantity tests passed");

function near(text, expected) {
  const value = Number(text.split(" ")[0]);
  assert.ok(Math.abs(value - expected) < 1e-5, `${text} ~ ${expected}`);
}
