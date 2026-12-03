'use strict';
// Banner for flux-cubic-discriminant-de-sitter (DOI 10.5281/zenodo.24768093).
// "This image helps the reader understand" that in the isotropic two-field flux model W = A(T) + U B(T), whether a
// fixed cubic B can ever give a valley (strict minimum) at positive energy is decided by B alone: if B has one real
// root and a complex pair (disc(B) < 0) a suitable A gives one; if B has three real roots (disc(B) >= 0) no A gives
// even a critical point at V > 0 (Theorem 1). Within the same two-field model the 29 flux patterns that Prieto, Quirant
// and Shukla left open split into 16 with valleys and 13 whose positive critical points are all saddles
// (Propositions 5 and 6).
// Sources: manuscript.tex eq. (2) (discriminant), eq. (3) and the C_i (energy and field equations at (i, i)),
// Theorem 1, eq. (5) and the Hessian blocks of Section 4 (witness), Propositions 5 and 6 and the inversion pairing of
// Section 6; results/verify.txt ("Positive-definite example in support(s): [3, 4, 5, 9, 16, 18, 20, ..., 29]"),
// results/extensions.txt (rows 1-2), results/saddles.txt (rows 6, 7, 8, 10-15, 17, 19).
// The two plotted cubics are real examples (x^3 - 3x + 3, disc -135; x^3 - 3x + 1, disc 81), checked below; their
// coefficients are not printed. The two energy curves are schematic (labelled so), not computed potentials.
// Reference: finite-sample-affine-diversification (two contrasting conclusions carry the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const YES = '#f0c987', NO = '#9fd3ff', SAD = '#f2a7b5';
const colors = [YES, NO, SAD];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
const SUP2 = '<tspan baseline-shift="super" font-size="70%">2</tspan>';

// Discriminant of B(z) = e + f z + g z^2 + h z^3 (manuscript eq. (2)).
const disc = (e, fc, g, h) => fc * fc * g * g - 4 * e * g ** 3 - 4 * h * fc ** 3 - 27 * e * e * h * h + 18 * e * fc * g * h;
// 3F and C_1..C_4 at (i, i) (manuscript eq. (3) and Section 2), coefficients (a, b, c, d; e, f, g, h).
const threeF = ([a, b, c, d, e, fc, g, h]) => 12 * (a * a + d * d) + 4 * (b * b + c * c) + 3 * (e * e + h * h) - 5 * (fc * fc + g * g) +
  18 * (e * g + fc * h) + 24 * (d * e - a * h) + 8 * (b * g - c * fc);
const Cs = ([a, b, c, d, e, fc, g, h]) => [
  3 * a * e + b * fc + c * g + 3 * d * h,
  12 * a * b + 8 * b * c + 12 * c * d + 3 * e * fc + 27 * e * h - fc * g + 3 * g * h,
  24 * a * a - 36 * a * h + 8 * b * b + 12 * b * g + 8 * c * c - 12 * c * fc + 24 * d * d + 36 * d * e +
    3 * e * e + 18 * e * g - 5 * fc * fc + 18 * fc * h - 5 * g * g + 3 * h * h,
  36 * a * a + 4 * b * b - 4 * c * c - 36 * d * d + 9 * e * e + 18 * e * g - 5 * fc * fc - 18 * fc * h + 5 * g * g - 9 * h * h
];

// Source values.
const WITNESS = [0, 341, 0, -377, 556, 0, 172, 0];  // eq. (5): A = 341T - 377T^3, B = 556 + 172T^2
const WITNESS_V = 36688;                             // Section 4: V = 36 688 at (i, i)
const HESS = [[7882544n, 3932480n, 7655936n, 44883853430784n], [25735184n, -9303040n, 3680960n, 8183629655040n]];
const VALLEY_ROWS = [3, 4, 5, 9, 16, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29];   // Prop. 5; results/verify.txt
const SADDLE_ROWS = [1, 2, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 19];               // Prop. 6
const INVERSION = [[1, 2], [6, 17], [7, 13], [8, 11], [10, 12], [14, 19], [15, 15]]; // Section 6
// Plotted real cubics B(x) = x^3 - 3x + k (examples, not printed).
const K_YES = 3, K_NO = 1;
const cubic = (k) => (x) => x * x * x - 3 * x + k;
const X0 = -2.45, X1 = 2.25, Y0 = -7.5, Y1 = 9;

function roots(k) {
  const p = cubic(k), out = [];
  const N = 4600;
  for (let i = 0; i < N; i++) {
    let lo = X0 + ((X1 - X0) * i) / N, hi = X0 + ((X1 - X0) * (i + 1)) / N;
    if (p(lo) === 0) { out.push(lo); continue; }
    if (p(lo) * p(hi) < 0) {
      for (let j = 0; j < 60; j++) { const m = (lo + hi) / 2; if (p(lo) * p(m) <= 0) hi = m; else lo = m; }
      out.push((lo + hi) / 2);
    }
  }
  return out;
}

function check() {
  const [a, b, c, d, e, fc, g, h] = WITNESS;
  const dw = disc(e, fc, g, h);
  if (dw !== -4 * 556 * 172 ** 3 || !(dw < 0)) throw new Error('witness disc(B) must be -4*556*172^3 < 0');
  if (threeF(WITNESS) !== 3 * WITNESS_V) throw new Error('witness energy must be V = 36688 at (i, i)');
  if (Cs(WITNESS).some((x) => x !== 0)) throw new Error('witness must be a critical point: C_1 = ... = C_4 = 0');
  for (const [p, q, r, det] of HESS) {
    if (!(p > 0n && r > 0n) || p * r - q * q !== det || !(det > 0n)) throw new Error('witness Hessian blocks must be positive definite');
  }
  if (Math.abs(556 / 172 - 139 / 43) > 1e-15) throw new Error('witness complex pair must be +-i sqrt(139/43)');
  if (a !== 0 || c !== 0 || b !== 341 || d !== -377) throw new Error('witness A must be 341T - 377T^3');
  // Plotted examples: one real root with disc < 0; three real roots with disc > 0.
  if (disc(K_YES, -3, 0, 1) !== -135 || roots(K_YES).length !== 1) throw new Error('yes-panel cubic: disc -135, one real root');
  for (const k of [K_YES, K_NO]) for (const x of [X0, X1, -1, 1]) if (cubic(k)(x) < Y0 || cubic(k)(x) > Y1) throw new Error('cubic leaves plot window');
  if (disc(K_NO, -3, 0, 1) !== 81 || roots(K_NO).length !== 3) throw new Error('no-panel cubic: disc 81, three real roots');
  // 29 patterns: 16 with strict minima, 13 saddle-only; inversion pairs stay within the saddle-only set.
  const all = [...VALLEY_ROWS, ...SADDLE_ROWS].sort((x, y) => x - y);
  if (VALLEY_ROWS.length !== 16 || SADDLE_ROWS.length !== 13 || all.join() !== Array.from({ length: 29 }, (_, i) => i + 1).join())
    throw new Error('rows 1-29 must split into 16 valley rows and 13 saddle-only rows');
  for (const [p, q] of INVERSION) if (!SADDLE_ROWS.includes(p) || !SADDLE_ROWS.includes(q)) throw new Error('inversion pairs saddle rows');
  // Section 7 filter count: 38 200 of 50 624 nonzero lattice cubics have disc < 0 (results/extensions.txt).
  let n = 0, neg = 0;
  for (let ee = -12; ee <= 12; ee++) for (let ff = -12; ff <= 12; ff += 3) for (let gg = -12; gg <= 12; gg += 3) for (let hh = -12; hh <= 12; hh++) {
    if (!ee && !ff && !gg && !hh) continue;
    n++; if (disc(ee, ff, gg, hh) < 0) neg++;
  }
  if (n !== 50624 || neg !== 38200) throw new Error('filter count must be 38200 of 50624');
}

// Real graph of B(x) in a box; dots at its real roots.
function cubicPlot(x, y, w, h, k, col, sw = 3, r = 5.5) {
  const sx = (v) => x + ((v - X0) / (X1 - X0)) * w, sy = (v) => y + ((Y1 - v) / (Y1 - Y0)) * h, p = cubic(k);
  let d = '';
  for (let i = 0; i <= 160; i++) {
    const v = X0 + ((X1 - X0) * i) / 160;
    d += (i ? 'L' : 'M') + f(sx(v)) + ' ' + f(sy(p(v)));
  }
  let s = `<path d="M${f(x)} ${f(sy(0))}H${f(x + w)}" stroke="${dim}" stroke-opacity="0.7" stroke-width="1.5"/>`;
  s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const z of roots(k)) s += `<circle cx="${f(sx(z))}" cy="${f(sy(0))}" r="${r}" fill="${col}" stroke="#1d1420" stroke-width="1.5"/>`;
  return s;
}

// Schematic energy landscapes above a dashed V = 0 line.
function landscape(x, y, w, h, valley, col) {
  const base = y + h;
  let s = `<path d="M${f(x)} ${f(base)}H${f(x + w)}" stroke="${dim}" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  s += text(f(x + w + 6), f(base + 5), 'V = 0', 12, dim);
  const pts = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const v = valley
      ? 0.32 + 2.6 * (t - 0.5) ** 2                              // a dip whose bottom stays above V = 0
      : 0.95 - 1.25 * t + 0.07 * Math.sin(2 * Math.PI * t);      // falls throughout (slope < 0): no flat point above V = 0
    pts.push([x + t * w, base - v * h]);
  }
  s += `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join('')}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`;
  if (valley) {
    const m = pts[40];
    s += `<circle cx="${f(m[0])}" cy="${f(m[1])}" r="5" fill="${col}"/>`;
  }
  return s;
}

// The 29 open patterns as a row of tiles: valleys in YES, saddle-only in SAD.
function tiles(x0, y0, w, h, gap, labels = false) {
  let s = '';
  for (let r = 1; r <= 29; r++) {
    const valley = VALLEY_ROWS.includes(r), x = x0 + (r - 1) * (w + gap);
    s += `<rect x="${f(x)}" y="${f(y0)}" width="${w}" height="${h}" rx="2.5" fill="${valley ? YES : SAD}" fill-opacity="${valley ? 0.95 : 0.8}"/>`;
    if (labels && (r === 1 || r === 29)) s += text(f(x + w / 2), f(y0 + h + 14), String(r), 11, dim, 'middle');
  }
  return s;
}

const draw = () => {
  check();
  // Left: claim and scope.
  let s = text(48, 78, 'A valley at positive energy', 30, ink, 'start', 'bold');
  s += text(48, 114, 'only if disc(B) &lt; 0', 30, YES, 'start', 'bold');
  s += text(48, 154, 'Two-field flux model W = A(T) + U B(T), tree level.', 15, ink);
  s += text(48, 175, 'For a fixed cubic B, some A gives a valley at V &gt; 0', 15, ink);
  s += text(48, 196, 'exactly when B has one real root and a complex pair.', 15, ink);
  s += text(48, 222, `Exact witness: B = 556 + 172T${SUP2}, V = 36,688 at T = U = i.`, 13, dim);
  s += text(48, 262, 'The 29 flux patterns Prieto, Quirant and Shukla left open:', 13, dim);
  s += tiles(48, 274, 10, 18, 3, true);
  s += `<rect x="48" y="314" width="12" height="12" rx="2" fill="${YES}"/>`;
  s += text(66, 325, '16 with valleys', 13, YES, 'start', 'bold');
  s += `<rect x="180" y="314" width="12" height="12" rx="2" fill="${SAD}"/>`;
  s += text(198, 325, '13 with saddles only', 13, SAD, 'start', 'bold');
  s += text(48, 356, 'Both results hold within the two-field model. Energy curves are', 12, dim);
  s += text(48, 373, 'schematic; no point is shown to be a de Sitter vacuum of string theory.', 12, dim);

  // Two contrasting panels.
  const panel = (x0, yes) => {
    const col = yes ? YES : NO, cx = x0 + 160;
    let p = `<rect x="${x0}" y="40" width="320" height="340" rx="14" fill="${col}" fill-opacity="0.06" stroke="${col}" stroke-opacity="0.45" stroke-width="1.5"/>`;
    p += text(cx, 76, yes ? 'disc(B) &lt; 0' : 'disc(B) ≥ 0', 22, col, 'middle', 'bold');
    p += text(cx, 98, yes ? 'one real root + complex pair' : 'three real roots', 14, ink, 'middle');
    p += cubicPlot(x0 + 30, 112, 260, 96, yes ? K_YES : K_NO, col);
    p += text(x0 + 30, 124, 'B(x)', 12, dim);
    p += text(x0 + 30, 228, 'energy along a path (schematic)', 12, dim);
    p += landscape(x0 + 30, 238, 222, 64, yes, col);
    p += text(cx, 340, yes ? 'a suitable A gives a valley at V &gt; 0' : 'no critical point at V &gt; 0,', 14, col, 'middle', 'bold');
    p += text(cx, 360, yes ? '(also with integer coefficients in A)' : 'whatever A is chosen', 13, yes ? dim : col, 'middle');
    return p;
  };
  s += panel(500, true);
  s += panel(848, false);
  return s;
};

const description = 'Banner for a paper on a two-field flux model of de Sitter space. Headline: A valley at positive energy only if disc(B) < 0. Text: in the tree-level two-field flux model W = A(T) + U B(T), for a fixed cubic B, some A gives a valley at V > 0 exactly when B has one real root and a complex pair; exact witness B = 556 + 172T², V = 36,688 at T = U = i. A row of 29 tiles shows the flux patterns that Prieto, Quirant and Shukla left open: 16 gold tiles with valleys and 13 pink tiles with saddles only. Both results hold within the two-field model; the energy curves are schematic and no point is shown to be a de Sitter vacuum of string theory. Two panels compare cubics. Left panel, gold: disc(B) < 0, one real root and a complex pair; the graph of an example cubic crosses zero once; below it a schematic energy curve along a path dips into a valley that stays above a dashed V = 0 line; caption: a suitable A gives a valley at V > 0, also with integer coefficients in A. Right panel, blue: disc(B) ≥ 0, three real roots; the graph crosses zero three times; the schematic energy curve falls steadily through V = 0 without levelling off above it; caption: no critical point at V > 0, whatever A is chosen.';

const thumbnailHero = () => {
  check();
  const mini = (x0, yes) => {
    const col = yes ? YES : NO;
    return `<rect x="${x0}" y="8" width="176" height="200" rx="10" fill="${col}" fill-opacity="0.08" stroke="${col}" stroke-opacity="0.5" stroke-width="1.5"/>` +
      `<text x="${x0 + 88}" y="40" fill="${col}" font-family="${SANS}" font-size="22" font-weight="bold" text-anchor="middle">${yes ? 'disc &lt; 0' : 'disc ≥ 0'}</text>` +
      cubicPlot(x0 + 12, 58, 152, 86, yes ? K_YES : K_NO, col, 4, 6.5) +
      `<text x="${x0 + 88}" y="184" fill="${ink}" font-family="${SANS}" font-size="17" text-anchor="middle">${yes ? 'valley possible' : 'no valley'}</text>`;
  };
  return `<div class="eq-label">FIXED CUBIC B · TWO-FIELD FLUX MODEL</div>
  <svg viewBox="0 0 380 250" style="width:100%;height:220px" aria-label="Two example cubics: one crossing zero once, where a valley at positive energy is possible, and one crossing zero three times, where none is">${mini(10, true)}${mini(194, false)}${tiles(16, 222, 9.5, 18, 2.8)}</svg>
  <div class="eq">disc(B) &lt; 0</div>
  <div class="note">29 open patterns: 16 valleys, 13 saddles only</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
