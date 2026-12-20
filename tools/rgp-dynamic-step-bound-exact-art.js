'use strict';
// Banner for rgp-dynamic-step-bound-exact.
// "This image helps the reader understand" that, for the dynamic step rule of Rotaru, Glineur and Patrinos, the worst-case
// run has two phases: while the steps grow towards the cap the gradient shrinks, and once the steps are capped every later
// gradient is exactly as small as the smallest one, which is what makes the guarantee (2.16) an equality.
// Layout: house banner layout (structure of tools/gradient-descent-final-gradient-conjecture-art.js): two-line headline, plain
// statement and caveat on the left; on the right two labelled panels after Figure 1 of the paper (paper/fig_schedule.pdf,
// drawn by verify/make_figure.py) for kappa = -1/1000 and N = 14.
// Source: Figure 1 caption (cap c* = 1.9387, switch m = 8, D_14/2 = 26.15); Section 2 (steps (5): -B(s_i) = A(s_{i-1}); cap (7):
// root of R_kappa in (1, 2)); Section 4 (p, q of (10); backward recursion (11)).
// check() recomputes the cap, the steps, the switch, the squared norms and D_14 and compares them with the caption.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const STEP = '#8fb8e8', CAP = '#e8a26a', GRAD = '#9fd4a8', SWITCH = '#f0c987';
const colors = [STEP, CAP, GRAD];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// ---- the schedule and the worst case (kappa = -1/1000, N = 14), as in verify/make_figure.py ----
const K = -1 / 1000, Aa = -K, N = 14;
const A = (t) => t / (2 - (1 + K) * t), P = (t) => A(t) * (2 - t) * (2 - K * t), B = (t) => P(t) - A(t);
const R = (t) => -K * (1 + K) * t ** 3 + (3 * K + (1 + K) ** 2) * t ** 2 - 4 * (1 + K) * t + 4;
function bis(fn, lo, hi) {
  let flo = fn(lo);
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; }
  return (lo + hi) / 2;
}
const CAPV = bis(R, 1.0001, 1.9999);
const S = []; { let prev = 0; for (let i = 0; i < N; i++) { const pv = prev; S.push(bis((t) => -B(t) - A(pv), 1 + 1e-12, 2 - 1e-12)); prev = S[i]; } }
const HS = S.map((t) => Math.min(t, CAPV));
const M = S.findIndex((t) => t >= CAPV);
const NORMS = (() => {
  const r = CAPV - 1, b = 1 + Aa * CAPV, p = (b * b - 1) / (b * b - r * r), q = (1 - r * r) / (b * b - r * r);
  const U = [], V = []; U[M] = p; V[M] = q;
  for (let i = M - 1; i >= 0; i--) { U[i] = U[i + 1] / (HS[i] - 1) ** 2; V[i] = V[i + 1] / (1 + Aa * HS[i]) ** 2; }
  const n = []; for (let i = 0; i <= M; i++) n.push(U[i] + V[i]); for (let i = M + 1; i <= N; i++) n.push(1);
  return n;
})();
const DN = 1 + HS.reduce((x, t) => x + P(t), 0);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (Math.abs(CAPV - 1.9387) > 5e-5) throw new Error('cap ' + CAPV);              // Figure 1: c* = 1.9387
  if (M !== 8) throw new Error('switch index ' + M);                                // Figure 1: m = 8
  if (Math.abs(DN / 2 - 26.15) > 5e-3) throw new Error('D_14/2 ' + DN / 2);         // Figure 1: D_14/2 = 26.15
  if (Math.abs(NORMS[M] - 1) > 1e-12) throw new Error('n_m = p + q must be 1');    // (10)
  for (let i = 0; i < M; i++) if (!(NORMS[i] > NORMS[i + 1])) throw new Error('prefix norms must decrease strictly');
  for (let i = M; i <= N; i++) if (Math.abs(NORMS[i] - 1) > 1e-12) throw new Error('tail norms must equal the minimum');
  for (let i = 1; i < N; i++) if (!(S[i] > S[i - 1])) throw new Error('steps must increase');
  if (!(S[M - 1] < CAPV && S[M] >= CAPV)) throw new Error('switch');
  return true;
}

// ---- two panels on the right ----
const LP = { x0: 590, x1: 845, y0: 92, y1: 272 };   // steps: iteration 0..13, value 1.4..2.0
const RP = { x0: 905, x1: 1160, y0: 92, y1: 272 };  // squared gradients: iteration 0..14, value 0.9..2.0
const LX = (i) => LP.x0 + ((LP.x1 - LP.x0) * i) / (N - 1);
const LY = (v) => LP.y1 - ((LP.y1 - LP.y0) * (v - 1.4)) / 0.6;
const RX = (i) => RP.x0 + ((RP.x1 - RP.x0) * i) / N;
const RY = (v) => RP.y1 - ((RP.y1 - RP.y0) * (v - 0.9)) / 1.1;

function stepMarks(w = 1) {
  let o = '';
  o += `<line x1="${LP.x0}" y1="${f(LY(CAPV))}" x2="${LP.x1}" y2="${f(LY(CAPV))}" stroke="${CAP}" stroke-width="${2.2 * w}"/>`;
  let d = '';
  for (let i = 0; i < N; i++) d += `${i ? 'L' : 'M'}${f(LX(i))} ${f(LY(HS[i]))} `;
  o += `<path d="${d.trim()}" fill="none" stroke="${STEP}" stroke-width="${2 * w}"/>`;
  for (let i = 0; i < N; i++) o += `<circle cx="${f(LX(i))}" cy="${f(LY(HS[i]))}" r="${4.6 * w}" fill="${i < M ? STEP : CAP}" stroke="${GROUND}" stroke-width="${1.2 * w}"/>`;
  return o;
}
function gradMarks(w = 1) {
  let o = '', d = '';
  for (let i = 0; i <= N; i++) d += `${i ? 'L' : 'M'}${f(RX(i))} ${f(RY(NORMS[i]))} `;
  o += `<path d="${d.trim()}" fill="none" stroke="${GRAD}" stroke-width="${2.4 * w}"/>`;
  for (let i = 0; i <= N; i++) o += `<circle cx="${f(RX(i))}" cy="${f(RY(NORMS[i]))}" r="${4.4 * w}" fill="${GRAD}" stroke="${GROUND}" stroke-width="${1.2 * w}"/>`;
  return o;
}
function switchLines() {
  return `<line x1="${f(LX(M - 0.5))}" y1="${LP.y0 - 4}" x2="${f(LX(M - 0.5))}" y2="${LP.y1}" stroke="${SWITCH}" stroke-width="1.4" stroke-dasharray="4 4"/>` +
    `<line x1="${f(RX(M))}" y1="${f(RY(1.45))}" x2="${f(RX(M))}" y2="${RP.y1}" stroke="${SWITCH}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
}
function axes() {
  let o = '';
  for (const p of [LP, RP]) {
    o += `<line x1="${p.x0}" y1="${p.y1}" x2="${p.x1}" y2="${p.y1}" stroke="${dim}" stroke-width="1"/>`;
    o += `<line x1="${p.x0}" y1="${p.y0}" x2="${p.x0}" y2="${p.y1}" stroke="${dim}" stroke-width="1"/>`;
  }
  for (const v of [1.5, 2.0]) o += text(LP.x0 - 6, f(LY(v) + 4), v.toFixed(1), 11, dim, 'end');
  for (const v of [1, 2]) o += text(RP.x0 - 6, f(RY(v) + 4), String(v), 11, dim, 'end');
  for (const i of [0, 8, 13]) o += text(f(LX(i)), LP.y1 + 16, String(i), 11, dim, 'middle');
  for (const i of [0, 8, 14]) o += text(f(RX(i)), RP.y1 + 16, String(i), 11, dim, 'middle');
  o += text((LP.x0 + LP.x1) / 2, LP.y1 + 34, 'iteration', 11.5, dim, 'middle');
  o += text((RP.x0 + RP.x1) / 2, RP.y1 + 34, 'iteration', 11.5, dim, 'middle');
  return o;
}
function plot() {
  let o = '';
  o += text(LP.x0, LP.y0 - 30, 'step size (units of 1/L)', 13, ink, 'start', 'bold');
  o += text(RP.x0, RP.y0 - 30, 'squared gradient, worst case', 13, ink, 'start', 'bold');
  o += axes() + switchLines() + stepMarks() + gradMarks();
  o += text(f(LX(0) + 6), f(LY(CAPV) - 7), 'RGP cap ≈ 1.939', 12, CAP, 'start', 'bold');
  o += text(f(LX(2.2)), f(LY(1.62)), 'growing steps', 12, STEP, 'start', 'bold');
  o += text(f(LX(M - 0.5) + 4), LP.y1 - 8, 'switch', 11.5, SWITCH, 'start');
  o += text(f(RX(0.7)), f(RY(NORMS[0]) - 2), 'shrinks while steps grow', 12, GRAD, 'start', 'bold');
  o += text(RP.x1, f(RY(1.75)), 'every later gradient', 12, GRAD, 'end', 'bold');
  o += text(RP.x1, f(RY(1.75) + 15), 'is the smallest', 12, GRAD, 'end', 'bold');
  o += `<line x1="${f(RX(11.5))}" y1="${f(RY(1.75) + 21)}" x2="${f(RX(11.5))}" y2="${f(RY(1) - 8)}" stroke="${GRAD}" stroke-width="1.2"/>`;
  o += text(f(RX(M) + 4), f(RY(1.45) + 8), 'switch', 11.5, SWITCH, 'start');
  o += text((LP.x0 + RP.x1) / 2, H - 22, 'κ = −1/1000, N = 14 (Figure 1 of the paper): the run that meets the guarantee exactly', 12, dim, 'middle');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 540 ? [8, 545] : [546, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Growing steps, then a ceiling:', 24, ink, 'start', 'bold');
  s += text(40, 105, 'the worst case is now known exactly', 24, ink, 'start', 'bold');
  s += text(40, 150, 'Gradient descent can take steps that grow each', 15, ink);
  s += text(40, 171, 'iteration and, for nonconvex problems, stop at a', 15, ink);
  s += text(40, 192, 'cap. Rotaru, Glineur and Patrinos proved a guarantee', 15, ink);
  s += text(40, 213, 'for this rule and conjectured it was exact. For every', 15, ink);
  s += text(40, 234, 'number of iterations, a function now meets it with', 15, ink);
  s += text(40, 255, 'equality, and their cap is the best cap for the rule.', 15, ink);
  s += text(40, 322, 'Worst case for one function class with known curvature bounds.', 12, dim);
  s += text(40, 338, 'AI-assisted; internally checked; not peer reviewed.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper proving that the dynamic step-size bound of Rotaru, Glineur and Patrinos for gradient descent is exact. Headline: Growing steps, then a ceiling: the worst case is now known exactly. Text: gradient descent can take steps that grow each iteration and, for nonconvex problems, stop at a cap; Rotaru, Glineur and Patrinos proved a guarantee for this rule and conjectured it was exact; for every number of iterations a function now meets it with equality, and their cap is the best cap for the rule. A note says this is a worst case for one function class with known curvature bounds, and that the work is AI-assisted, internally checked and not peer reviewed. On the right, after Figure 1 of the paper (curvature ratio −1/1000, 14 iterations), two panels. Left panel, step size against iteration: blue dots labelled "growing steps" rise from about 1.5 and meet an orange horizontal line labelled "RGP cap ≈ 1.939" at iteration 8, marked "switch"; after it the steps sit on the cap. Right panel, squared gradient of the worst case against iteration: green dots fall from about 1.9, labelled "shrinks while steps grow", to 1 at the switch, then stay flat at 1, labelled "every later gradient is the smallest".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">GROWING STEPS · EXACT WORST CASE</div>
  <svg viewBox="560 70 620 230" style="width:100%;height:170px" aria-label="Left: steps that grow and then sit on a cap from iteration 8. Right: the worst-case squared gradient, falling to its minimum at the switch and then flat."><rect x="560" y="70" width="620" height="230" fill="${GROUND}"/>${switchLines()}${stepMarks(1.3)}${gradMarks(1.3)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">min ‖∇f(x<sub>i</sub>)‖² = 2L(f(x<sub>0</sub>) − f<sub>*</sub>) / D<sub>N</sub></div>
  <div class="note">every horizon · any cap in (1, 2) · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
