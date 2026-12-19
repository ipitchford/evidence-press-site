'use strict';
// Banner for gradient-descent-final-gradient-conjecture.
// "This image helps the reader understand" that the exact worst case of the final gradient of constant-step gradient
// descent, max{1/(1+Nh), |1-h|^N} times L R, was known only at the optimal step hbar_N (where its two branches meet) and is
// now proved along the whole range of steps 0 < h < 2, by three routes that cover different parts of that range.
// Layout: house banner layout (structure of tools/douglas-rachford-smooth-residual-bound-art.js): two-line headline, plain
// statement and caveat on the left; on the right the worst-case curve for N = 3 on a log scale, as in Figure 1 of the paper
// (figures/fig_phi.pdf, drawn by figures/make_figure.py), with the proof routes as bands under the axis.
// Source: Theorem 1.1; Propositions 3.1-3.2 (uneven restart, h >= hbar_{N+1}); Lemma 5.1 (rescaling, h <= hbar_N); Theorem 5.5
// and Sections 6-8 (band hbar_N < h <= hbar_{N+1}); Table 3 and Figure 1 (hbar_3 = 1.560, hbar_4 = 1.606).
// check() recomputes hbar_3 and hbar_4 as roots and verifies the band order and continuity at hbar_3.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const CURVE = '#f4f0e8', HUBER = '#8fb8e8', QUAD = '#9fd4a8', DOT = '#f0c987';
const BLUE = '#5b84b8', ORANGE = '#e8a26a', GREEN = '#6fae7f';
const colors = [BLUE, ORANGE, GREEN];
const W = 1200, H = 400, N = 3;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const huber = (h, n = N) => 1 / (1 + n * h);
const quad = (h, n = N) => Math.abs(1 - h) ** n;
const phi = (h) => Math.max(huber(h), quad(h));
function root(n) { // the switch step: 1/(1+nh) = (h-1)^n on (1, 2), by bisection
  let a = 1, b = 2;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (quad(m, n) - huber(m, n) < 0) a = m; else b = m; }
  return (a + b) / 2;
}
const HB3 = root(3), HB4 = root(4);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (Math.abs(HB3 - 1.56043) > 5e-5) throw new Error('hbar_3 ' + HB3); // Table 3: 1.56043
  if (Math.abs(HB4 - 1.606) > 5e-4) throw new Error('hbar_4 ' + HB4);   // Figure 1: 1.606
  if (Math.abs(root(2) - 1.5) > 1e-9 || Math.abs(root(5) - 1.64147) > 5e-5) throw new Error('Table 3 check (N = 2, 5)');
  if (!(0 < HB3 && HB3 < HB4 && HB4 < 2)) throw new Error('band order');
  if (Math.abs(huber(HB3) - quad(HB3)) > 1e-12 || Math.abs(huber(HB3) - 0.17602) > 5e-5) throw new Error('continuity at hbar_3');
  return true;
}

// ---- plot: h in [0, 2], log10 phi in [-2, 0] ----
const P = { x0: 560, x1: 1140, y0: 62, y1: 262 };
const LMIN = -2;
const X = (h) => P.x0 + ((P.x1 - P.x0) * h) / 2;
const Y = (v) => P.y0 + ((P.y1 - P.y0) * (0 - Math.log10(v))) / (0 - LMIN);
function path(fn, a, b, n = 240) {
  let d = '', pen = false;
  for (let i = 0; i <= n; i++) {
    const h = a + ((b - a) * i) / n, v = fn(h);
    if (!(v >= 10 ** LMIN)) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${f(X(h))} ${f(Y(v))} `; pen = true;
  }
  return d.trim();
}
function bands(w = 1) {
  const yb = P.y1 + 14, hb = 14 * w;
  const seg = (a, b, col) => `<rect x="${f(X(a))}" y="${yb}" width="${f(X(b) - X(a))}" height="${hb}" fill="${col}"/>`;
  return seg(0, HB3, BLUE) + seg(HB3, HB4, ORANGE) + seg(HB4, 2, GREEN);
}
function curves(w = 1) {
  let o = '';
  o += `<path d="${path(huber, 0, 2)}" fill="none" stroke="${HUBER}" stroke-width="${1.6 * w}" stroke-dasharray="5 4"/>`;
  o += `<path d="${path(quad, 0, 2, 480)}" fill="none" stroke="${QUAD}" stroke-width="${1.6 * w}" stroke-dasharray="5 4"/>`;
  o += `<path d="${path(phi, 0.002, 2)}" fill="none" stroke="${CURVE}" stroke-width="${4 * w}" stroke-linejoin="round"/>`;
  o += `<circle cx="${f(X(HB3))}" cy="${f(Y(huber(HB3)))}" r="${7 * w}" fill="${DOT}" stroke="${GROUND}" stroke-width="${2 * w}"/>`;
  return o;
}
function plot() {
  let o = '';
  // frame and grid
  for (const v of [1, 0.1, 0.01]) {
    o += `<line x1="${P.x0}" y1="${f(Y(v))}" x2="${P.x1}" y2="${f(Y(v))}" stroke="${dim}" stroke-opacity="${v === 0.01 ? 0.9 : 0.25}" stroke-width="1"/>`;
    o += text(P.x0 - 8, f(Y(v) + 4), v === 1 ? '1' : String(v), 11.5, dim, 'end');
  }
  o += text(P.x0 - 8, P.y0 - 16, 'worst case ÷ LR', 11.5, dim, 'start');
  o += bands();
  o += curves();
  // axis ticks
  const ya = P.y1;
  for (const [h, s, anc] of [[0, '0', 'middle'], [0.5, '0.5', 'middle'], [1, '1', 'middle'], [HB3, '1.56', 'end'], [HB4, '1.61', 'start'], [2, '2', 'middle']]) {
    o += `<line x1="${f(X(h))}" y1="${ya}" x2="${f(X(h))}" y2="${ya + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(h) + (anc === 'end' ? -2 : anc === 'start' ? 2 : 0)), ya + 44, s, 11.5, dim, anc);
  }
  // band labels inside bands
  o += text(X(HB3 / 2), P.y1 + 25, 'rescaling to the band (§5)', 11, GROUND, 'middle', 'bold');
  o += text(X((HB4 + 2) / 2), P.y1 + 25, 'restart (§3)', 11, GROUND, 'middle', 'bold');
  o += text(X((HB3 + HB4) / 2), P.y1 + 62, 'band: deformed certificate (§6–8)', 11, ORANGE, 'end');
  o += `<line x1="${f(X((HB3 + HB4) / 2))}" y1="${P.y1 + 30}" x2="${f(X((HB3 + HB4) / 2) - 4)}" y2="${P.y1 + 51}" stroke="${ORANGE}" stroke-width="1.2"/>`;
  o += text((P.x0 + P.x1) / 2, P.y1 + 82, 'step h (in units of 1/L), shown for N = 3 steps', 12, dim, 'middle');
  // curve labels
  o += text(X(0.30), Y(phi(0.30)) - 12, 'exact worst case, now proved for every step', 13, CURVE, 'start', 'bold');
  o += text(X(HB3) - 12, Y(huber(HB3)) + 30, 'known before: optimal step (Zhao; Chikhi)', 12, DOT, 'end', 'bold');
  o += text(X(0.62), Y(huber(0.62)) + 22, '1/(1+Nh)', 11.5, HUBER, 'start');
  { const x = X(0.66), y = Y(quad(0.66)) + 4; TEXTS.push({ x, y, s: '|1−h|N', size: 11.5, anchor: 'end', weight: 'normal' });
    o += `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${QUAD}" font-family="${SANS}" font-size="11.5" text-anchor="end">|1−h|<tspan dy="-5" font-size="8.5">N</tspan></text>`; }
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 520 ? [8, 525] : [526, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  const fit = [['rescaling to the band (§5)', 0, HB3], ['restart (§3)', HB4, 2]];
  for (const [s, a, b] of fit) if (s.length * 11 * 0.58 > X(b) - X(a) - 6) throw new Error('band label too wide: ' + s);
}

function render() {
  let s = '';
  s += text(40, 72, 'Gradient descent’s last gradient,', 25, ink, 'start', 'bold');
  s += text(40, 105, 'now exact at every step size', 25, ink, 'start', 'bold');
  s += text(40, 150, 'Gradient descent is usually stopped once the', 15, ink);
  s += text(40, 171, 'gradient is small. In 2017 Taylor, Hendrickx and', 15, ink);
  s += text(40, 192, 'Glineur conjectured its exact worst case after N', 15, ink);
  s += text(40, 213, 'steps of any constant size. It was proved only at', 15, ink);
  s += text(40, 234, 'the optimal step. It now holds for every step size', 15, ink);
  s += text(40, 255, 'and every number of steps, and it is attained.', 15, ink);
  s += text(40, 322, 'Smooth convex functions; computer-assisted proof.', 12, dim);
  s += text(40, 338, 'AI-assisted; internally checked; not peer reviewed.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on the exact worst case of the final gradient of gradient descent with a constant step. Headline: Gradient descent’s last gradient, now exact at every step size. Text: gradient descent is usually stopped once the gradient is small; in 2017 Taylor, Hendrickx and Glineur conjectured its exact worst case after N steps of any constant size; it was proved only at the optimal step; it now holds for every step size and every number of steps, and it is attained. A note says the result is for smooth convex functions, the proof is computer-assisted, and the work is AI-assisted, internally checked and not peer reviewed. On the right, following Figure 1 of the paper, the worst case divided by L R for N = 3 steps, on a logarithmic scale from 0.01 to 1, against the step h from 0 to 2. A thick curve, labelled "exact worst case, now proved for every step", falls along the dashed branch 1/(1+Nh) to a minimum at the optimal step h ≈ 1.56, marked by a gold dot labelled "known before: optimal step (Zhao; Chikhi)", and then rises along the dashed branch |1−h| to the power N. Under the axis, three coloured bands show the proof routes: blue "rescaling to the band (§5)" for steps up to 1.56, a narrow orange band from 1.56 to 1.61 labelled "band: deformed certificate (§6–8)", and green "restart (§3)" from 1.61 to 2.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">FINAL GRADIENT · EXACT WORST CASE</div>
  <svg viewBox="540 50 620 250" style="width:100%;height:170px" aria-label="The worst-case curve for N = 3 against the step size, falling to a minimum at the optimal step, marked by a dot, then rising; coloured bands below show three proof routes."><rect x="540" y="50" width="620" height="250" fill="${GROUND}"/>${bands(1.4)}${curves(1.5)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">‖∇f(x<sub>N</sub>)‖ ≤ LR·max{1/(1+Nh), |1−h|<sup>N</sup>}</div>
  <div class="note">every step size · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
