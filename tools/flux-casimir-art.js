'use strict';
// Banner for flux-casimir-three-dimensional-instability (DOI 10.5281/zenodo.24763969).
// "This image helps the reader understand" that a compactification can balance its internal volume while a combined
// change of size and shape still lowers the energy, so the balance point is a saddle rather than a stable de Sitter
// minimum; on the eight-torus the lightest mass obeys m_min^2/H^2 <= -kappa_*, kappa_* = 5098/385 - 6 sqrt(24950409)/4235
// (6.16476254 < kappa_* < 6.16476255), the crossing of the bounds j(r) and g(r).
// Sources: Theorem 3 and equations (12), (15), (16) of the paper (the right-hand curves are those exact formulas, as in
// its Figure 1, mass_bounds.pdf); results/verify_extension.txt for the enclosures of r_* and kappa_*; Theorem 1 and
// results/verify_main.txt for -120/(D+6); Section 4.1 for the 4.3-5.7 reduced Planck lengths. The left contour panel is
// a schematic saddle (positive curvature along each axis, negative along the diagonal, like the Hessian (3) of the
// paper), not a computed potential.
// Reference: finite-sample-affine-diversification (one shared structure carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const DOWN = '#f2a7b5', UP = '#9fd3ff', ACC = '#f0c987', JC = '#d9b8ff', GC = '#8fe0c4';
const colors = [DOWN, UP, ACC];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source formulas (paper eqs. (12), (15), (16); Theorem 3).
const SQ = Math.sqrt(24950409);
const KAPPA = 5098 / 385 - (6 * SQ) / 4235;
const R_CROSS = (27 * SQ - 4745) / 181384;
const jB = (r) => (2 * (6308 * r * r - 331 * r - 4681)) / (253 * (1 - r) * (5 * r + 4));
const gB = (r) => (-16 * (3262 * r * r + 397 * r - 1391)) / (693 * (5 * r + 4) * (1 - r));
const fB = (r) => (9 * (90 * r - 72)) / (72 * (1 - r));
// Schematic saddle: Q = X^2 + Y^2 - 4XY (positive diagonal, negative determinant).
const Q = (X, Y) => X * X + Y * Y - 4 * X * Y;

function check() {
  if (!(KAPPA > 6.16476254 && KAPPA < 6.16476255)) throw new Error('kappa_* must lie in (6.16476254, 6.16476255)');
  if (!(R_CROSS > 0.7173788 && R_CROSS < 0.71737882)) throw new Error('r_* must lie in (0.71737880, 0.71737882)');
  if (Math.abs(jB(R_CROSS) + KAPPA) > 1e-9 || Math.abs(gB(R_CROSS) + KAPPA) > 1e-9) throw new Error('j and g must cross at -kappa_*');
  for (let i = 0; i < 2000; i++) {
    const r = i / 2000;
    if (Math.min(jB(r), gB(r)) > -KAPPA + 1e-9) throw new Error('envelope min(j, g) must stay at or below -kappa_*');
  }
  if (Math.abs(fB(0) + 9) > 1e-12) throw new Error('radial bound at r = 0 must be -9');
  if (Math.abs(jB(0) + 9362 / 1012) > 1e-12) throw new Error('j(0) must be -4681/506');
  const half = [7, 8, 9, 10].map((D) => -120 / (D + 6));
  const want = [-120 / 13, -60 / 7, -8, -15 / 2];
  half.forEach((v, i) => { if (Math.abs(v - want[i]) > 1e-12) throw new Error('Theorem 1 values must be -120/13, -60/7, -8, -15/2'); });
  // schematic saddle: both axes curve up, the mixed diagonal curves down
  if (!(Q(1, 0) > 0 && Q(0, 1) > 0 && Q(1, 1) < 0)) throw new Error('schematic must be a saddle with positive diagonal');
}

// Contour panel: centre (cx, cy), radius R. Rotated coordinates u = (X+Y)/sqrt2 (downhill), v = (X-Y)/sqrt2 (uphill):
// Q = -u^2 + 3v^2.
function saddle(cx, cy, R, small = false) {
  let s = '';
  const P = (X, Y) => [cx + X * R, cy - Y * R];
  const path = (pts) => {
    const inside = pts.filter(([X, Y]) => X * X + Y * Y <= 1.0001);
    if (inside.length < 2) return '';
    return 'M' + inside.map(([X, Y]) => { const [a, b] = P(X, Y); return `${f(a)} ${f(b)}`; }).join('L');
  };
  const N = 120, s2 = Math.SQRT1_2;
  const levels = [0.1, 0.3, 0.6, 1.0];
  for (const c of levels) {
    // c > 0 (uphill): v = +-sqrt((c + u^2)/3), parameterised by u
    for (const sg of [1, -1]) {
      const pts = [];
      for (let k = 0; k <= N; k++) {
        const u = -1.5 + (3 * k) / N, v = sg * Math.sqrt((c + u * u) / 3);
        pts.push([s2 * (u + v), s2 * (u - v)]);
      }
      s += `<path d="${path(pts)}" stroke="${UP}" stroke-width="${small ? 3 : 2}" fill="none" opacity="0.6"/>`;
    }
    // c < 0 (downhill): u = +-sqrt(c' + 3v^2), c' = c > 0 depth
    for (const sg of [1, -1]) {
      const pts = [];
      for (let k = 0; k <= N; k++) {
        const v = -1.5 + (3 * k) / N, u = sg * Math.sqrt(c + 3 * v * v);
        pts.push([s2 * (u + v), s2 * (u - v)]);
      }
      s += `<path d="${path(pts)}" stroke="${DOWN}" stroke-width="${small ? 3 : 2}" fill="none" opacity="0.6"/>`;
    }
  }
  // axes
  s += `<path d="M${f(cx - R)} ${f(cy)}L${f(cx + R + 8)} ${f(cy)}M${f(cx)} ${f(cy + R)}L${f(cx)} ${f(cy - R - 8)}" stroke="${dim}" stroke-width="${small ? 2.5 : 1.6}" fill="none" opacity="0.8"/>`;
  // mixed direction: double arrow along the downhill diagonal
  const a = 0.78 * s2;
  const [x1, y1] = P(-a, -a), [x2, y2] = P(a, a);
  const head = (x, y, dx, dy) => `<path d="M${f(x)} ${f(y)}L${f(x - 13 * dx + 7 * dy)} ${f(y - 13 * dy - 7 * dx)}M${f(x)} ${f(y)}L${f(x - 13 * dx - 7 * dy)} ${f(y - 13 * dy + 7 * dx)}" stroke="${ACC}" stroke-width="${small ? 5 : 3.5}" stroke-linecap="round" fill="none"/>`;
  s += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${ACC}" stroke-width="${small ? 5 : 3.5}" stroke-linecap="round"/>`;
  s += head(x2, y2, s2, -s2) + head(x1, y1, -s2, s2);
  s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${small ? 9 : 7}" fill="${ink}" stroke="#1d2440" stroke-width="2"/>`;
  return s;
}

// Bounds panel: j(r) rising, g(r) falling, crossing at -kappa_* (Figure 1 of the paper).
function bounds(X0, Y0, W, Hgt, small = false) {
  const yMin = -12, yMax = 4;
  const X = (r) => X0 + r * W;
  const Y = (v) => Y0 - ((v - yMin) / (yMax - yMin)) * Hgt;
  let s = '';
  s += `<path d="M${X0} ${Y0}L${f(X0 + W)} ${Y0}M${X0} ${Y0}L${X0} ${f(Y0 - Hgt)}" stroke="${dim}" stroke-width="${small ? 3 : 2}" fill="none"/>`;
  s += `<path d="M${X0} ${f(Y(0))}L${f(X0 + W)} ${f(Y(0))}" stroke="${dim}" stroke-width="1" stroke-dasharray="3 5" fill="none" opacity="0.7"/>`;
  s += `<path d="M${X0} ${f(Y(-KAPPA))}L${f(X0 + W)} ${f(Y(-KAPPA))}" stroke="${ACC}" stroke-width="${small ? 2.5 : 1.5}" stroke-dasharray="6 5" fill="none" opacity="0.9"/>`;
  const curve = (fn, color) => {
    const pts = [];
    for (let k = 0; k <= 400; k++) {
      const r = (0.97 * k) / 400, v = fn(r);
      if (v >= yMin && v <= yMax) pts.push(`${f(X(r))} ${f(Y(v))}`);
    }
    return `<path d="M${pts.join('L')}" stroke="${color}" stroke-width="${small ? 5 : 3.5}" fill="none" stroke-linecap="round"/>`;
  };
  s += curve(jB, JC) + curve(gB, GC);
  s += `<circle cx="${f(X(R_CROSS))}" cy="${f(Y(-KAPPA))}" r="${small ? 9 : 6.5}" fill="${ACC}" stroke="#1d2440" stroke-width="2"/>`;
  return { s, X, Y };
}

const draw = () => {
  check();
  let s = text(48, 76, 'A stationary volume can', 31, ink, 'start', 'bold');
  s += text(48, 114, 'hide an unstable shape', 31, ACC, 'start', 'bold');
  s += text(48, 158, 'Flux and Casimir energy can balance the size', 16, ink);
  s += text(48, 180, 'of a compact internal space. On the eight-torus,', 16, ink);
  s += text(48, 202, 'a combined change of size and shape still lowers', 16, ink);
  s += text(48, 224, 'the energy, so no balance point is a stable minimum.', 16, ink);
  s += text(48, 260, 'Half-maximal parents, D = 7–10: m²/H² ≤ −120/(D+6)', 14, dim);
  s += text(48, 281, 'Type II, flat internal space: curvature forced to zero', 14, dim);
  s += text(48, 318, 'Leading-order model only. Unit-flux cubic torus: cycles', 13, dim);
  s += text(48, 337, 'about 4.3–5.7 reduced Planck lengths, only a few Planck', 13, dim);
  s += text(48, 356, 'lengths per cycle; no control claimed.', 13, dim);

  // schematic saddle
  const cx = 612, cy = 212, R = 118;
  s += saddle(cx, cy, R);
  s += text(cx + R + 14, cy + 5, 'size', 15, dim, 'start', 'bold');
  s += text(cx, cy - R - 16, 'shape', 15, dim, 'middle', 'bold');
  s += `<rect x="${cx - 126}" y="${cy + 11}" width="114" height="19" rx="3" fill="#000" fill-opacity="0.5"/>`;
  s += text(cx - 16, cy + 25, 'stationary point', 13, ink, 'end');
  s += text(cx + 78, cy - 140, 'mixed size–shape change:', 14, ACC, 'start', 'bold');
  s += text(cx + 78, cy - 122, 'energy falls', 14, ACC, 'start', 'bold');
  s += text(cx, cy + R + 22, 'blue: energy rises · pink: energy falls', 13, dim, 'middle');
  s += text(cx, cy + R + 40, '(schematic contours, not computed)', 12, dim, 'middle');

  // bounds from Theorem 3
  const X0 = 880, Y0 = 318, W = 260, Hgt = 228;
  const b = bounds(X0, Y0, W, Hgt);
  s += b.s;
  s += text(1010, 66, 'Eight-torus bounds (Theorem 3)', 15, ink, 'middle', 'bold');
  s += text(X0 - 8, f(b.Y(0) + 5), '0', 13, dim, 'end');
  s += text(X0 - 8, f(b.Y(-KAPPA) + 5), '−6.16', 13, ACC, 'end', 'bold');
  s += text(X0 - 8, f(b.Y(-12) + 5), '−12', 13, dim, 'end');
  s += text(f(b.X(0.04)), f(b.Y(-2.6)), 'g: shape changes', 13, GC, 'start', 'bold');
  s += text(f(b.X(0.06)), f(b.Y(-10.6)), 'j: mixed size–shape', 13, JC, 'start', 'bold');
  s += text(f(b.X(0.04)), f(b.Y(-KAPPA) + 18), 'peak of the lower envelope', 12, ACC, 'start');
  s += text(X0, Y0 + 20, '0', 13, dim, 'middle');
  s += text(X0 + W, Y0 + 20, '1', 13, dim, 'middle');
  s += text(X0 + W / 2, Y0 + 20, 'electric/magnetic energy ratio r', 13, dim, 'middle');
  s += text(X0 + W / 2, Y0 + 42, 'm²/H² ≤ −6.16 at every r', 14, ACC, 'middle', 'bold');
  return s;
};

const description = 'Banner for a paper on de Sitter candidates in flux and Casimir compactifications with three large dimensions. Headline: A stationary volume can hide an unstable shape. Text: flux and Casimir energy can balance the size of a compact internal space; on the eight-torus a combined change of size and shape still lowers the energy, so no balance point is a stable minimum. Smaller lines: half-maximal parents, D = 7 to 10, m²/H² ≤ −120/(D+6); type II on a flat internal space, curvature forced to zero; leading-order model only, with unit-flux cubic torus cycles of about 4.3 to 5.7 reduced Planck lengths, only a few Planck lengths per cycle, and no control claimed. In the centre, schematic energy contours around a stationary point on axes labelled size and shape: blue contours where energy rises along each axis, pink where it falls, and a gold double arrow along the diagonal labelled mixed size–shape change: energy falls. On the right, the two eight-torus bounds of Theorem 3 against the electric-to-magnetic energy ratio r: the shape-change bound g falls, the mixed size–shape bound j rises, and they cross at −κ*, about −6.16, so m²/H² ≤ −6.16 at every r.';

const thumbnailHero = () => {
  check();
  const b = bounds(80, 200, 300, 180, true);
  return `<div class="eq-label">SIZE BALANCED · MIXED SIZE–SHAPE CHANGE FALLS</div>
  <svg viewBox="-150 0 560 220" style="width:100%;height:220px" aria-label="Schematic saddle with a downhill mixed size-shape direction, and the eight-torus bounds j and g crossing at minus 6.16">${saddle(-60, 110, 92, true)}${b.s}</svg>
  <div class="eq">m²/H² ≤ <span class="hl">−6.16</span></div>
  <div class="note">eight-torus, leading-order model; no control claimed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
