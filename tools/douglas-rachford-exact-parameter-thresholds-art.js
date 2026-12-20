'use strict';
// Banner for douglas-rachford-exact-parameter-thresholds.
// "This image helps the reader understand" where, in the plane of the two Douglas-Rachford settings (proximal ratio
// theta = gamma/beta, relaxation lambda), the exact proximal-point worst-case bound is proved to survive a smooth term:
// the proved-safe rectangle theta <= 1, lambda <= lambda* and the segment lambda = 1, theta <= theta*, with the two exact
// boundary points (1, lambda*) and (theta*, 1); the line lambda = sqrt 2 above which it always fails; and the numerical
// boundary between the two points, coloured by the step count N that breaks the bound first.
// Layout: house banner layout (structure of tools/discoveries-groups-art.js and the previous release's module): two-line
// headline, plain statement and caveat on the left; labelled, source-backed diagram on the right.
// Source: Figure 1 of the paper; Theorem 1 (lambda* in (1.3966414523312319, 1.3966414523312320), root of F), Theorem 2
// (theta* in (2.838388204771799191305150785606, ...607)), Corollary 3 (lambda = sqrt 2), and the row minima of Table 4
// (paper/tab_map.tex, from verify/numerics/postcheck.json). check() verifies these numbers.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const SAFE = '#8d8796';
const HCOL = { 2: '#6fb3e0', 3: '#5cc8b4', 4: '#a8d08d', 5: '#f0c060', 6: '#f08a6c', 7: '#c49ae8' };
const colors = [SAFE, HCOL[2], HCOL[6]];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const LSTAR = 1.3966414523312320, TSTAR = 2.8383882047717991, RT2 = Math.SQRT2;
// numerical boundary among N <= 10: [theta, row minimum lambda, deciding N] from Table 4 (bold entries), theta <= 3
const BOUNDARY = [[0.1, 1.414, 2], [0.25, 1.414, 2], [0.5, 1.414, 2], [0.75, 1.407, 2], [0.9, 1.401, 2], [1, 1.397, 2],
  [1.1, 1.392, 2], [1.25, 1.385, 2], [1.5, 1.372, 2], [1.75, 1.325, 3], [2, 1.267, 4], [2.25, 1.196, 4], [2.5, 1.111, 5],
  [2.6, 1.082, 5], [2.7, 1.052, 6], [2.75, 1.031, 6], [2.8, 1.013, 6], [2.8384, 1.0, 6], [2.9, 0.982, 6], [3, 0.946, 7]];
const f = (v) => (+v).toFixed(1);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  const F = (L) => 5 * L ** 9 + 5 * L ** 8 - 38 * L ** 7 + 10 * L ** 6 + 49 * L ** 5 - 103 * L ** 4 + 336 * L ** 3 - 232 * L ** 2 - 144 * L + 16;
  if (!(F(1.39664) < 0 && F(1.39665) > 0)) throw new Error('lambda* is not the sign change of F');
  if (Math.abs(LSTAR - 1.39664145233) > 1e-10 || Math.abs(TSTAR - 2.83838820477) > 1e-10) throw new Error('printed endpoints');
  if (!(1 < LSTAR && LSTAR < RT2 && 71 / 25 > TSTAR)) throw new Error('order of thresholds');
  // the numerical boundary passes through both exact points to table accuracy (0.005)
  const at = (t) => BOUNDARY.find((b) => b[0] === t);
  if (Math.abs(at(1)[1] - LSTAR) > 0.005 || Math.abs(at(2.8384)[1] - 1) > 0.005 || at(2.8384)[2] !== 6 || at(1)[2] !== 2) throw new Error('boundary vs theorems');
  for (const [, l] of BOUNDARY) if (l > RT2 + 0.001) throw new Error('boundary above sqrt 2');
  return true;
}

// ---- (theta, lambda) diagram ----
const A = { x0: 600, x1: 1150, y0: 318, y1: 92 };
const TMAX = 3.1, LMIN = 0.9, LMAX = 1.46;
const X = (t) => A.x0 + ((A.x1 - A.x0) * t) / TMAX;
const Y = (l) => A.y0 - ((A.y0 - A.y1) * (l - LMIN)) / (LMAX - LMIN);
function plot(w = 1) {
  let o = '';
  // proved-safe rectangle theta <= 1, lambda <= lambda* (clipped at the bottom of the frame)
  o += `<rect x="${f(X(0))}" y="${f(Y(LSTAR))}" width="${f(X(1) - X(0))}" height="${f(Y(LMIN) - Y(LSTAR))}" fill="${SAFE}" fill-opacity="0.55"/>`;
  // lambda = sqrt 2 dashed
  o += `<line x1="${f(X(0))}" y1="${f(Y(RT2))}" x2="${f(X(TMAX))}" y2="${f(Y(RT2))}" stroke="${ink}" stroke-width="${1.2 * w}" stroke-dasharray="5 4" stroke-opacity="0.8"/>`;
  // numerical boundary: thin line, dots coloured by deciding N
  o += `<polyline points="${BOUNDARY.map(([t, l]) => `${f(X(t))},${f(Y(l))}`).join(' ')}" fill="none" stroke="${dim}" stroke-width="${1.1 * w}" stroke-opacity="0.6"/>`;
  for (const [t, l, n] of BOUNDARY) o += `<circle cx="${f(X(t))}" cy="${f(Y(l))}" r="${3.6 * w}" fill="${HCOL[n]}"/>`;
  // proved segment lambda = 1, theta <= theta*
  o += `<line x1="${f(X(0))}" y1="${f(Y(1))}" x2="${f(X(TSTAR))}" y2="${f(Y(1))}" stroke="${ink}" stroke-width="${3.2 * w}"/>`;
  // exact boundary points
  for (const [t, l] of [[1, LSTAR], [TSTAR, 1]]) o += `<circle cx="${f(X(t))}" cy="${f(Y(l))}" r="${6.5 * w}" fill="${ink}" stroke="${GROUND}" stroke-width="${2 * w}"/>`;
  return o;
}
function diagram() {
  let o = text((A.x0 + A.x1) / 2, 34, 'Where the exact bound survives a smooth term', 13.5, ink, 'middle', 'bold');
  // legend for deciding step
  let lx = 606; const ly = 60;
  o += text(lx, ly, 'numerical edge, first failing step N:', 11.5, dim);
  lx += 205;
  for (const n of [2, 3, 4, 5, 6, 7]) {
    o += `<circle cx="${lx}" cy="${ly - 4}" r="4.5" fill="${HCOL[n]}"/>`;
    o += text(lx + 8, ly, String(n), 11.5, dim);
    lx += 26;
  }
  // frame and axes
  o += `<line x1="${A.x0}" y1="${A.y0}" x2="${A.x1}" y2="${A.y0}" stroke="${dim}" stroke-width="1.2"/>`;
  o += `<line x1="${A.x0}" y1="${A.y0}" x2="${A.x0}" y2="${A.y1}" stroke="${dim}" stroke-width="1.2"/>`;
  o += plot();
  for (const [t, s] of [[0, '0'], [1, '1'], [2, '2'], [3, '3']]) {
    o += `<line x1="${f(X(t))}" y1="${A.y0}" x2="${f(X(t))}" y2="${A.y0 + 5}" stroke="${dim}" stroke-width="1.1"/>`;
    o += text(f(X(t)), A.y0 + 19, s, 12, dim, 'middle');
  }
  for (const [l, s] of [[1, '1'], [1.2, '1.2'], [RT2, '√2']]) {
    o += `<line x1="${A.x0 - 5}" y1="${f(Y(l))}" x2="${A.x0}" y2="${f(Y(l))}" stroke="${dim}" stroke-width="1.1"/>`;
    o += text(A.x0 - 8, f(Y(l) + 4), s, 12, dim, 'end');
  }
  o += text((A.x0 + A.x1) / 2, A.y0 + 40, 'proximal step γ / smoothness scale β', 12, dim, 'middle');
  o += text(A.x0 - 8, A.y1 - 8, 'relaxation λ', 12, dim, 'start');
  // labels
  o += text(f(X(0.5)), f(Y(1.12)), 'proved safe', 13, GROUND, 'middle', 'bold');
  o += text(f(X(1) + 10), f(Y(LSTAR) + 22), 'λ* = 1.39664…', 13, ink, 'start', 'bold');
  o += text(f(X(TSTAR) - 4), f(Y(1) + 26), 'θ* = 2.83839…', 13, ink, 'end', 'bold');
  o += text(f(X(TMAX)), f(Y(RT2) - 7), 'above √2: fails for every γ', 11.5, ink, 'end');
  o += text(f(X(1.55)), f(Y(1) - 8), 'proved safe at λ = 1', 11.5, ink, 'middle');
  return o;
}

// every label inside the image and inside its column (generous Arial widths)
function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 540 ? [8, 545] : [550, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  const lab = 'proved safe'.length * 13 * 0.58;
  if (lab > X(1) - X(0) - 6) throw new Error('rectangle label too wide');
}

function render() {
  let s = '';
  s += text(40, 72, 'Where the smooth term', 28, ink, 'start', 'bold');
  s += text(40, 108, 'starts to cost', 28, ink, 'start', 'bold');
  s += text(40, 150, 'Douglas–Rachford splitting has two dials: the', 15, ink);
  s += text(40, 171, 'relaxation and the proximal step. For the proximal', 15, ink);
  s += text(40, 192, 'point method an exact formula says how fast its', 15, ink);
  s += text(40, 213, 'steps shrink. This work finds exactly how far each', 15, ink);
  s += text(40, 234, 'dial can turn before a smooth term can break that', 15, ink);
  s += text(40, 255, 'formula: relaxation 1.39664…, and a proximal step', 15, ink);
  s += text(40, 276, '2.83839… times the smoothness scale.', 15, ink);
  s += text(40, 316, 'Beyond either limit it fails only slightly; the method still converges.', 12, dim);
  s += text(40, 333, 'Computer-assisted proofs; internally checked; not peer reviewed.', 12, dim);
  s += text(40, 350, 'The edge between the two exact points is numerical.', 12, dim);
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on the exact parameter limits of Douglas–Rachford splitting with a smooth term. Headline: Where the smooth term starts to cost. Text: Douglas–Rachford splitting has two dials, the relaxation and the proximal step; for the proximal point method an exact formula says how fast its steps shrink; this work finds exactly how far each dial can turn before a smooth term can break that formula: relaxation 1.39664…, and a proximal step 2.83839… times the smoothness scale. Notes: beyond either limit the formula fails only slightly and the method still converges; the proofs are computer-assisted, internally checked and not peer reviewed; the edge between the two exact points is numerical. On the right, following Figure 1 of the paper, a plot with the proximal step over the smoothness scale on the horizontal axis (0 to 3) and the relaxation on the vertical axis. A grey rectangle up to 1 and up to λ* is labelled "proved safe"; a bold horizontal line at relaxation 1 up to θ* is labelled "proved safe at λ = 1"; two white dots mark the exact points λ* = 1.39664… and θ* = 2.83839…; a dashed line at the square root of 2 is labelled "above √2: fails for every γ". Coloured dots trace the numerical edge of the safe region, falling from about 1.41 to below 1 as the proximal step grows, coloured by the step count that fails first (2 through 7, explained in a legend).';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DOUGLAS–RACHFORD · EXACT PARAMETER LIMITS</div>
  <svg viewBox="585 80 580 250" style="width:100%;height:200px" aria-label="The plane of proximal step and relaxation: a grey proved-safe rectangle, a bold proved-safe line at relaxation 1, two exact boundary points, and coloured dots tracing the numerical edge."><rect x="585" y="80" width="580" height="250" fill="${GROUND}"/>${plot(1.4)}</svg>
  <div class="eq">λ* = 1.39664… · θ* = 2.83839…</div>
  <div class="note">exact limits, computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
