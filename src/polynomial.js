const MAX_DEGREE = 8;

export function solvePolynomial(coeffs) {
  if (!Array.isArray(coeffs) || coeffs.length < 2) return { ok: false, error: "Enter the coefficients, highest power first" };
  if (coeffs.length - 1 > MAX_DEGREE) return { ok: false, error: "Up to degree 8" };
  if (coeffs.some((coef) => !Number.isFinite(coef))) return { ok: false, error: "Cannot read that number" };
  if (Math.abs(coeffs[0]) < 1e-12) return { ok: false, error: "Leading coefficient is zero" };

  const monic = coeffs.map((coef) => coef / coeffs[0]);
  const degree = monic.length - 1;
  let roots;
  if (degree === 1) roots = [{ re: -monic[1], im: 0 }];
  else if (degree === 2) roots = quadratic(monic[1], monic[2]);
  else roots = laguerreAll(monic.map((coef) => ({ re: coef, im: 0 })));

  if (!roots || roots.length !== degree) return { ok: false, error: "No solution found" };
  const scale = monic.reduce((max, coef) => Math.max(max, Math.abs(coef)), 1);
  for (const root of roots) {
    if (Math.abs(pevalReal(monic, root).re) + Math.abs(pevalReal(monic, root).im) > 1e-6 * scale) {
      return { ok: false, error: "No solution found" };
    }
  }
  for (const root of roots) snap(root);
  roots.sort((left, right) => left.re - right.re || left.im - right.im);
  return { ok: true, roots };
}

function quadratic(b, c) {
  const disc = b * b - 4 * c;
  if (disc < 0) {
    const root = Math.sqrt(-disc);
    return [
      { re: -b / 2, im: root / 2 },
      { re: -b / 2, im: -root / 2 },
    ];
  }
  const root = Math.sqrt(disc);
  const q = -0.5 * (b + (b < 0 ? -root : root));
  if (q === 0) return [{ re: 0, im: 0 }, { re: -b, im: 0 }];
  return [
    { re: q, im: 0 },
    { re: c / q, im: 0 },
  ];
}

function laguerreAll(original) {
  const degree = original.length - 1;
  const roots = [];
  let poly = original.map((coef) => ({ ...coef }));
  for (let k = 0; k < degree; k++) {
    if (poly.length === 3 && poly.every((coef) => Math.abs(coef.im) < 1e-10)) {
      const lead = poly[0].re || 1;
      roots.push(...quadratic(poly[1].re / lead, poly[2].re / lead));
      break;
    }
    const start = { re: 0.4 * Math.cos(k), im: 0.9 * Math.sin(k + 0.7) };
    let root = laguerre(poly, start);
    root = newton(original, root);
    snap(root);
    roots.push(root);
    poly = deflate(poly, root);
    poly = poly.map((coef) => (Math.abs(coef.im) < 1e-10 ? { re: coef.re, im: 0 } : coef));
  }
  return roots;
}

function laguerre(poly, start) {
  const n = poly.length - 1;
  if (n <= 1) return cneg(cdiv(poly[1], poly[0]));
  if (n === 2 && poly.every((coef) => Math.abs(coef.im) < 1e-10)) {
    const lead = poly[0].re || 1;
    return quadratic(poly[1].re / lead, poly[2].re / lead)[0];
  }
  let z = start;
  const first = derivative(poly);
  const second = derivative(first);
  for (let iter = 0; iter < 50; iter++) {
    const value = peval(poly, z);
    if (cabs(value) < 1e-14) return z;
    const d1 = peval(first, z);
    const d2 = peval(second, z);
    const g = cdiv(d1, value);
    const h = csub(cmul(g, g), cdiv(d2, value));
    const disc = csqrt(cmul({ re: n - 1, im: 0 }, csub(cmul({ re: n, im: 0 }, h), cmul(g, g))));
    const plus = cadd(g, disc);
    const minus = csub(g, disc);
    const denom = cabs(plus) >= cabs(minus) ? plus : minus;
    if (cabs(denom) < 1e-16) break;
    const step = cdiv({ re: n, im: 0 }, denom);
    z = csub(z, step);
    if (cabs(step) < 1e-14) break;
  }
  return z;
}

function newton(poly, start) {
  const slope = derivative(poly);
  let best = start;
  let bestRes = cabs(peval(poly, start));
  const maxMultiplicity = Math.min(poly.length - 1, 6);
  for (let multiplicity = 1; multiplicity <= maxMultiplicity; multiplicity++) {
    let z = start;
    for (let iter = 0; iter < 30; iter++) {
      const value = peval(poly, z);
      const d1 = peval(slope, z);
      if (cabs(d1) < 1e-18) break;
      const step = cmul({ re: multiplicity, im: 0 }, cdiv(value, d1));
      const next = csub(z, step);
      if (!Number.isFinite(next.re) || !Number.isFinite(next.im)) break;
      z = next;
      if (cabs(step) < 1e-14) break;
    }
    const residual = cabs(peval(poly, z));
    if (residual < bestRes) {
      best = z;
      bestRes = residual;
    }
  }
  return best;
}

function derivative(poly) {
  const n = poly.length - 1;
  const out = [];
  for (let k = 0; k < n; k++) out.push(cmul(poly[k], { re: n - k, im: 0 }));
  return out;
}

function deflate(poly, root) {
  const out = [];
  let acc = { re: 0, im: 0 };
  for (let i = 0; i < poly.length - 1; i++) {
    acc = cadd(poly[i], cmul(acc, root));
    out.push(acc);
  }
  return out;
}

function peval(poly, z) {
  let acc = { re: 0, im: 0 };
  for (const coef of poly) acc = cadd(cmul(acc, z), coef);
  return acc;
}

function pevalReal(coeffs, z) {
  return peval(coeffs.map((coef) => ({ re: coef, im: 0 })), z);
}

function snap(z) {
  const mag = Math.hypot(z.re, z.im);
  if (mag === 0) return z;
  if (Math.abs(z.im) <= 1e-9 * mag) z.im = 0;
  if (Math.abs(z.re) <= 1e-9 * mag) z.re = 0;
  return z;
}

function cadd(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

function csub(a, b) {
  return { re: a.re - b.re, im: a.im - b.im };
}

function cmul(a, b) {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}

function cdiv(a, b) {
  const den = b.re * b.re + b.im * b.im;
  if (den === 0) return { re: 0, im: 0 };
  return { re: (a.re * b.re + a.im * b.im) / den, im: (a.im * b.re - a.re * b.im) / den };
}

function cneg(a) {
  return { re: -a.re, im: -a.im };
}

function cabs(a) {
  return Math.hypot(a.re, a.im);
}

function csqrt(z) {
  const radius = Math.sqrt(cabs(z));
  const angle = Math.atan2(z.im, z.re) / 2;
  return { re: radius * Math.cos(angle), im: radius * Math.sin(angle) };
}
