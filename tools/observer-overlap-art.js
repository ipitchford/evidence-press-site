'use strict';
// Banner for observer-rule-closed-universes (DOI 10.5281/zenodo.24763828).
// "This image helps the reader understand" that two observers with exactly the same purity can preserve a growing
// matter space very differently: with many equal weights the images of orthogonal matter states stay at right angles
// (worst squared overlap tends to 0), but one heavy record weight stretches one direction by a factor tending to 2 and
// leaves orthogonal states whose normalised images keep squared overlap 1/9. Source: Theorem 2 (uniform preservation
// iff k/n -> 0 and k p* -> 0) and the same-purity construction of Section 6 (k = h, n = h^3, R = h^4 records, purity
// h^-2 for both observers; extreme eigenvalues 2 and 1; limit 1/9); finite example from capacity_simulation.csv
// (k = 256, 100 draws: median worst probability 0.0150 flat, 0.1129 heavy). The bars are the two weight vectors of the
// construction drawn to scale at h = 4; the arrows and ellipse are a schematic of the limiting Gram matrix.
// Reference: finite-sample-affine-diversification (one comparison carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const FLAT = '#9fd3ff', HEAVY = '#f2a7b5', RULE = '#f0c987';
const colors = [FLAT, HEAVY, RULE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Same-purity construction (Section 6): R = h^4 records; flat observer: h^2 equal weights; heavy observer: weight a on
// one record and (1 - a)/(R - 1) on each of the others.
const H = 4;
function weights(h) {
  const R = h ** 4;
  const flat = Array(h * h).fill(1 / (h * h));
  const a = (1 + Math.sqrt((R - 1) * (R / (h * h) - 1))) / R;
  return { R, flat, a, rest: (1 - a) / (R - 1) };
}
// capacity_simulation.csv, k = 256, 100 runs, median_max_orthogonal_probability
const FINITE = { flat: 0.014997065632379968, heavy: 0.11285535355591103 };
// Limiting extreme eigenvalues of K for the heavy observer (Section 6): 2 and 1.
const M = 2, m = 1;

function check() {
  const { R, flat, a, rest } = weights(H);
  const s2flat = flat.reduce((t, p) => t + p * p, 0);
  const s2heavy = a * a + (R - 1) * rest * rest;
  if (Math.abs(s2flat - H ** -2) > 1e-12 || Math.abs(s2heavy - H ** -2) > 1e-12) throw new Error('both observers must have purity h^-2');
  if (Math.abs(a + (R - 1) * rest - 1) > 1e-12) throw new Error('heavy weights must sum to one');
  const big = weights(1000);
  if (Math.abs(1000 * big.a - 1) > 1e-3) throw new Error('h a must tend to one');
  // Sharp angle formula: worst squared overlap ((M - m)/(M + m))^2 = 1/9; the drawn images reproduce it.
  if (Math.abs(((M - m) / (M + m)) ** 2 - 1 / 9) > 1e-15) throw new Error('worst squared overlap must be 1/9');
  const [u, v] = images(M, m);
  const c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v));
  if (Math.abs(c * c - 1 / 9) > 1e-12) throw new Error('drawn heavy images must have squared cosine 1/9');
  const [p, q] = images(1, 1);
  if (Math.abs(p[0] * q[0] + p[1] * q[1]) > 1e-12) throw new Error('drawn flat images must be orthogonal');
  if (FINITE.flat.toFixed(4) !== '0.0150' || FINITE.heavy.toFixed(4) !== '0.1129') throw new Error('finite medians');
}

// Images under K^(1/2) of the two bisectors of the eigenvectors; the heavy (eigenvalue M) direction points up.
function images(Mx, mx) {
  const s = Math.SQRT1_2;
  return [[-s * Math.sqrt(mx), s * Math.sqrt(Mx)], [s * Math.sqrt(mx), s * Math.sqrt(Mx)]];
}

function arrow(x0, y0, x1, y1, color, w) {
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 11;
  const a1 = ang + Math.PI - 0.4, a2 = ang + Math.PI + 0.4;
  return `<path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<path d="M${f(x1 + L * Math.cos(a1))} ${f(y1 + L * Math.sin(a1))}L${f(x1)} ${f(y1)}L${f(x1 + L * Math.cos(a2))} ${f(y1 + L * Math.sin(a2))}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Encoded images of two orthogonal states, with the image of the unit circle (dashed).
function fan(cx, cy, Mx, mx, color, scale, w = 3) {
  // upper half of the image of the unit circle under K^(1/2) (schematic)
  const rx = scale * Math.sqrt(mx), ry = scale * Math.sqrt(Mx);
  let s = `<path d="M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(cy)}" fill="none" stroke="${dim}" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.7"/>`;
  s += `<path d="M${f(cx - rx - 14)} ${f(cy)}L${f(cx + rx + 14)} ${f(cy)}" stroke="${dim}" stroke-width="1" opacity="0.5"/>`;
  for (const [x, y] of images(Mx, mx)) s += arrow(cx, cy, cx + scale * x, cy - scale * y, color, w);
  s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${w + 1}" fill="${ink}"/>`;
  return s;
}

function bars(x0, base, width, ws, color, hmax, wmax) {
  // one bar per weight, drawn to scale (height proportional to weight)
  const step = width / ws.length;
  let s = `<path d="M${f(x0)} ${f(base)}L${f(x0 + width)} ${f(base)}" stroke="${dim}" stroke-width="1"/>`;
  ws.forEach((p, i) => {
    const hgt = Math.max(1, (hmax * p) / wmax);
    s += `<rect x="${f(x0 + i * step + step * 0.12)}" y="${f(base - hgt)}" width="${f(Math.max(0.35, step * 0.76))}" height="${f(hgt)}" fill="${color}"/>`;
  });
  return s;
}

const draw = () => {
  check();
  const { flat, a, rest } = weights(H);
  const wmax = a;
  let s = text(48, 80, 'Same purity,', 32, ink, 'start', 'bold');
  s += text(48, 120, 'different errors.', 32, HEAVY, 'start', 'bold');
  s += text(48, 166, 'An observer encodes matter states in a', 16, ink);
  s += text(48, 188, 'closed-universe model. Two observers whose', 16, ink);
  s += text(48, 210, 'records look equally mixed can protect a', 16, ink);
  s += text(48, 232, 'growing matter space very differently:', 16, ink);
  s += text(48, 254, 'one heavy record weight is enough.', 16, ink);
  s += `<path d="M48 280L410 280" stroke="${RULE}" stroke-width="1.5" opacity="0.8"/>`;
  s += text(48, 306, 'As k → ∞, every state is preserved exactly when', 15, RULE, 'start', 'bold');
  s += text(48, 330, 'k/n → 0  and  k × (largest weight) → 0', 16, RULE, 'start', 'bold');
  s += text(48, 354, 'k: matter dimension · n: sector size (Theorem 2)', 13, dim);

  // bracket over both panels
  s += `<path d="M470 66L470 58L1150 58L1150 66" stroke="${dim}" stroke-width="1.3" fill="none"/>`;
  s += text(810, 50, 'two observers with the same purity', 14, dim, 'middle', 'bold');

  // left panel: flat weights
  const LX = 470, RX = 840, PW = 310;
  s += text(LX + PW / 2, 92, 'many equal weights', 17, FLAT, 'middle', 'bold');
  s += bars(LX + 40, 172, PW - 80, flat, FLAT, 64, wmax);
  s += fan(LX + PW / 2, 292, 1, 1, FLAT, 74);
  s += `<path d="M${f(LX + PW / 2 - 12)} ${f(292 - 12)}L${f(LX + PW / 2)} ${f(292 - 24)}L${f(LX + PW / 2 + 12)} ${f(292 - 12)}" stroke="${FLAT}" stroke-width="1.5" fill="none"/>`;
  s += text(LX + PW / 2, 322, 'worst squared overlap → 0', 15, FLAT, 'middle', 'bold');
  s += text(LX + PW / 2, 344, 'finite example, k = 256: median 0.0150', 13, dim, 'middle');

  // right panel: one heavy weight
  s += text(RX + PW / 2, 92, 'one heavy weight', 17, HEAVY, 'middle', 'bold');
  // one heavy bar, then the other R - 1 equal tiny weights as one band (each bar would be under a pixel wide)
  s += `<path d="M${f(RX + 40)} 172L${f(RX + PW - 40)} 172" stroke="${dim}" stroke-width="1"/>`;
  s += `<rect x="${f(RX + 40)}" y="${f(172 - 64)}" width="12" height="64" fill="${HEAVY}"/>`;
  s += `<rect x="${f(RX + 58)}" y="${f(172 - Math.max(2, (64 * rest) / wmax))}" width="${f(PW - 98)}" height="${f(Math.max(2, (64 * rest) / wmax))}" fill="${HEAVY}" opacity="0.85"/>`;
  s += text(RX + 64, 158, 'and many tiny ones', 13, dim);
  s += fan(RX + PW / 2, 292, M, m, HEAVY, 74);
  s += text(RX + PW / 2, 322, 'worst squared overlap → 1/9', 15, HEAVY, 'middle', 'bold');
  s += text(RX + PW / 2, 344, 'finite example, k = 256: median 0.1129', 13, dim, 'middle');

  s += text(810, 366, 'bars: weights to scale for one case · arrows: images of two orthogonal states (schematic limit)', 12, dim, 'middle');
  return s;
};

const description = 'Banner for a paper on normalised observer overlaps in a closed-universe model. Headline: Same purity, different errors. An observer encodes matter states in a closed-universe model; two observers whose records look equally mixed can protect a growing matter space very differently, and one heavy record weight is enough. A rule states the criterion of Theorem 2: as k grows without bound, every state is preserved exactly when k/n tends to 0 and k times the largest weight tends to 0, where k is the matter dimension and n the sector size. On the right, under the caption two observers with the same purity, two panels compare the observers of the paper\'s construction. The left panel shows many equal weights as a row of equal bars, and below them two arrows at right angles, the images of two orthogonal states, labelled worst squared overlap tends to 0. The right panel shows one tall bar beside a dense strip of tiny bars, and two arrows pulled together inside a vertically stretched dashed ellipse, labelled worst squared overlap tends to 1/9. Small labels give the finite example at k = 256: median worst probability 0.0150 for the flat observer and 0.1129 for the heavy one. A footnote says the bars are weights drawn to scale for one case and the arrows are a schematic of the limit.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SAME PURITY, DIFFERENT ERRORS</div>
  <svg viewBox="0 20 400 150" style="width:100%;height:200px" aria-label="Two orthogonal states keep a right angle for a flat observer and are pulled together for an observer with one heavy weight">${fan(100, 160, 1, 1, FLAT, 78, 5)}${fan(300, 160, M, m, HEAVY, 78, 5)}</svg>
  <div class="eq">0 vs <span class="hl">1/9</span></div>
  <div class="note">limiting worst squared overlap: equal weights vs one heavy weight</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
