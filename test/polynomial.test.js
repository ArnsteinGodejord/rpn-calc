import assert from "node:assert/strict";
import { solvePolynomial } from "../src/polynomial.js";

function check(coeffs, expected) {
  const solved = solvePolynomial(coeffs);
  assert.equal(solved.ok, true, solved.error);
  assert.equal(solved.roots.length, expected.length);
  const roots = [...solved.roots].sort((a, b) => a.re - b.re || a.im - b.im);
  const want = [...expected].sort((a, b) => a.re - b.re || a.im - b.im);
  for (let i = 0; i < want.length; i++) {
    assert.ok(Math.abs(roots[i].re - want[i].re) < 1e-6, `${roots[i].re} != ${want[i].re}`);
    assert.ok(Math.abs(roots[i].im - want[i].im) < 1e-6, `${roots[i].im} != ${want[i].im}`);
  }
}

check([1, -3, 2], [
  { re: 1, im: 0 },
  { re: 2, im: 0 },
]);
check([1, 0, 1], [
  { re: 0, im: 1 },
  { re: 0, im: -1 },
]);
check([1, -6, 11, -6], [
  { re: 1, im: 0 },
  { re: 2, im: 0 },
  { re: 3, im: 0 },
]);
const half = 0.5;
const root3 = Math.sqrt(3) / 2;
check([1, 0, 0, 1], [
  { re: -1, im: 0 },
  { re: half, im: root3 },
  { re: half, im: -root3 },
]);
check([1, 0, -5, 0, 4], [
  { re: -2, im: 0 },
  { re: -1, im: 0 },
  { re: 1, im: 0 },
  { re: 2, im: 0 },
]);
check([1, -4, 6, -4, 1], [
  { re: 1, im: 0 },
  { re: 1, im: 0 },
  { re: 1, im: 0 },
  { re: 1, im: 0 },
]);
const s = Math.SQRT1_2;
check([1, 0, 0, 0, 1], [
  { re: s, im: s },
  { re: -s, im: s },
  { re: -s, im: -s },
  { re: s, im: -s },
]);
assert.equal(solvePolynomial([0, 1, 1]).ok, false);
const wide = solvePolynomial([1, -1e8, 1]);
assert.equal(wide.ok, true);
assert.ok(Math.abs(wide.roots[0].re * wide.roots[1].re - 1) < 1e-6);
assert.ok(Math.abs(wide.roots[0].re) > 1e-12);

console.log("polynomial tests passed");
