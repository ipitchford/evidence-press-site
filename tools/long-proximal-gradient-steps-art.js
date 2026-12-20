'use strict';
// Banner for long-proximal-gradient-steps (DOI 10.5281/zenodo.25459830).
// "This image helps the reader understand" that for two long constant steps a/L of proximal gradient the worst-case
// final error is not just the larger of the two classical examples (the sum rule 1/(8a) and the oscillating quadratic
// (a-1)^4/2): in a band of steps a third, two-dimensional example (quadratic plus hinge) is worse than both, and the lowest
// point of the exact worst-case curve, the best constant step a_2*, sits at the left edge of that band.
// Layout: house banner layout (structure of tools/gradient-descent-final-gradient-conjecture-art.js): two-line headline,
// plain statement and caveat on the left; on the right Figure 1 of the paper, W_2(a) for a in [1.59, 1.70].
// Source: equations (4)-(6) (A(k), B(k), the switches, H_n), Theorem 1 (W_n = H_n/2 for 2 <= n <= 10), Corollary 4
// (best constant step a_n* = 1 + l_n), Figure 1 (W_2(1.62) = 0.08169361...), AI_INDEX key numbers (a_2* = 1.6058295862,
// right switch 1.6877932506, largest excess 8.7% at n = 2). check() recomputes all of these.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const EXACT = '#f4f0e8', SUM = '#8fb8e8', QUAD = '#9fd4a8', BAND = '#e8a26a', DOT = '#f0c987';
const colors = [BAND, SUM, QUAD];
const W = 1200, H = 400, N = 2;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

function bisect(fn, lo, hi) {
  let flo = fn(lo);
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2, fm = fn(m);
    if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m;
  }
  return (lo + hi) / 2;
}
// Switches (5): (1+2an)p = 1 and 2a(n+z)p = (1+z)^2 with t = a-1, p = t^(2n), z = t^(2n-1), roots in 1/2 < t < 1.
const ELL = bisect((t) => (1 + 2 * N * (1 + t)) * t ** (2 * N) - 1, 0.5, 1);
const U = bisect((t) => 2 * (1 + t) * (N + t ** (2 * N - 1)) * t ** (2 * N) - (1 + t ** (2 * N - 1)) ** 2, 0.5, 1);
const ASTAR = 1 + ELL, ARIGHT = 1 + U;
const sumRule = (a) => 1 / (4 * N * a);
const quad = (a) => (a - 1) ** (2 * N) / 2;
function worst(a) { // H_n(t)/2 from (6); the middle piece is B(k) with A(k) = B(k), 0 < k < z
  const t = a - 1, p = t ** (2 * N), z = t ** (2 * N - 1);
  if (t <= ELL) return sumRule(a);
  if (t >= U) return quad(a);
  const A = (k) => p + (p - k * t) ** 2 / (1 + 2 * a * k - p), B = (k) => (1 + k) ** 2 / (2 * a * (N + k));
  return B(bisect((k) => A(k) - B(k), 0, z)) / 2;
}

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (Math.abs(ASTAR - 1.6058295862) > 1e-9) throw new Error('a_2* ' + ASTAR);
  if (Math.abs(ARIGHT - 1.6877932506) > 1e-9) throw new Error('right switch ' + ARIGHT);
  if (Math.abs(worst(1.62) - 0.0816936119896851) > 1e-12) throw new Error('W_2(1.62) ' + worst(1.62)); // Figure 1 caption
  let mx = 0;
  for (let a = ASTAR + 1e-4; a < ARIGHT; a += 1e-4) {
    const r = worst(a) / Math.max(sumRule(a), quad(a));
    if (!(r > 1)) throw new Error('middle value does not exceed both classical examples at a = ' + a);
    mx = Math.max(mx, r);
  }
  if (Math.abs(mx - 1.087) > 1e-3) throw new Error('largest excess ' + mx); // 8.7% at n = 2
  if (Math.abs(worst(ASTAR) - sumRule(ASTAR)) > 1e-12 || Math.abs(worst(ARIGHT) - quad(ARIGHT)) > 1e-9) throw new Error('continuity at the switches');
  for (let a = 1.5901; a < ASTAR; a += 1e-3) if (!(worst(a) > worst(ASTAR))) throw new Error('minimum is not at a_2*');
  for (let a = ASTAR + 1e-3; a < 1.70; a += 1e-3) if (!(worst(a) > worst(ASTAR))) throw new Error('minimum is not at a_2*');
  return true;
}

// ---- plot: a in [1.59, 1.70], value in [0.060, 0.120] ----
const P = { x0: 600, x1: 1140, y0: 52, y1: 268 };
const AMIN = 1.59, AMAX = 1.70, VMIN = 0.060, VMAX = 0.120;
const X = (a) => P.x0 + ((P.x1 - P.x0) * (a - AMIN)) / (AMAX - AMIN);
const Y = (v) => P.y1 - ((P.y1 - P.y0) * (v - VMIN)) / (VMAX - VMIN);
function path(fn, a, b, n = 220) {
  let d = '', pen = false;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n, v = fn(x);
    if (!(v >= VMIN && v <= VMAX)) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${f(X(x))} ${f(Y(v))} `; pen = true;
  }
  return d.trim();
}
function band(w = 1) {
  return `<rect x="${f(X(ASTAR))}" y="${P.y0}" width="${f(X(ARIGHT) - X(ASTAR))}" height="${P.y1 - P.y0}" fill="${BAND}" fill-opacity="${0.16 * w}"/>` +
    `<line x1="${f(X(ASTAR))}" y1="${P.y0}" x2="${f(X(ASTAR))}" y2="${P.y1}" stroke="${BAND}" stroke-opacity="0.7" stroke-width="${1.2 * w}"/>` +
    `<line x1="${f(X(ARIGHT))}" y1="${P.y0}" x2="${f(X(ARIGHT))}" y2="${P.y1}" stroke="${BAND}" stroke-opacity="0.7" stroke-width="${1.2 * w}"/>`;
}
function curves(w = 1) {
  let o = '';
  o += `<path d="${path(sumRule, AMIN, AMAX)}" fill="none" stroke="${SUM}" stroke-width="${2 * w}" stroke-dasharray="7 5"/>`;
  o += `<path d="${path(quad, AMIN, AMAX)}" fill="none" stroke="${QUAD}" stroke-width="${2.2 * w}" stroke-dasharray="2 4" stroke-linecap="round"/>`;
  o += `<path d="${path(worst, AMIN, AMAX, 440)}" fill="none" stroke="${EXACT}" stroke-width="${4 * w}" stroke-linejoin="round"/>`;
  o += `<circle cx="${f(X(ASTAR))}" cy="${f(Y(worst(ASTAR)))}" r="${7 * w}" fill="${DOT}" stroke="${GROUND}" stroke-width="${2 * w}"/>`;
  return o;
}
function plot() {
  let o = '';
  for (const v of [0.06, 0.08, 0.10, 0.12]) {
    o += `<line x1="${P.x0}" y1="${f(Y(v))}" x2="${P.x1}" y2="${f(Y(v))}" stroke="${dim}" stroke-opacity="${v === 0.06 ? 0.9 : 0.22}" stroke-width="1"/>`;
    o += text(P.x0 - 8, f(Y(v) + 4), v.toFixed(2), 11.5, dim, 'end');
  }
  o += text(P.x0 - 44, P.y0 - 18, 'worst-case error ÷ LR², two steps', 11.5, dim, 'start');
  o += band();
  o += curves();
  for (const a of [1.60, 1.65, 1.70]) {
    o += `<line x1="${f(X(a))}" y1="${P.y1}" x2="${f(X(a))}" y2="${P.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(a)), P.y1 + 20, a.toFixed(2), 11.5, dim, a === 1.70 ? 'end' : 'middle');
  }
  o += text((P.x0 + P.x1) / 2, P.y1 + 40, 'constant step a (in units of 1/L)', 12, dim, 'middle');
  o += text(f((X(ASTAR) + X(ARIGHT)) / 2), P.y0 + 18, 'hinge example wins', 13, BAND, 'middle', 'bold');
  o += text(f((X(ASTAR) + X(ARIGHT)) / 2), P.y0 + 34, '(two dimensions)', 11.5, BAND, 'middle');
  o += text(f(X(ASTAR) + 12), f(Y(worst(ASTAR)) + 44), 'best constant step a* ≈ 1.606', 12.5, DOT, 'start', 'bold');
  o += text(f(X(1.697)), f(Y(sumRule(1.697)) + 20), 'sum rule 1/(8a)', 12, SUM, 'end');
  o += text(f(X(1.646)), f(Y(quad(1.646)) + 26), 'oscillating quadratic (a−1)⁴/2', 12, QUAD, 'start');
  o += text(f(X(1.692)), f(Y(worst(1.692)) - 14), 'exact worst case', 13, EXACT, 'end', 'bold');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 520 ? [8, 545] : [546, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  const bw = X(ARIGHT) - X(ASTAR);
  if ('hinge example wins'.length * 13 * 0.58 > bw - 6) throw new Error('band label too wide');
}

function render() {
  let s = '';
  s += text(40, 72, 'A third worst case', 27, ink, 'start', 'bold');
  s += text(40, 106, 'for long steps', 27, ink, 'start', 'bold');
  s += text(40, 150, 'Proximal gradient handles problems with a smooth', 15, ink);
  s += text(40, 171, 'part and a simple nonsmooth part. For gradient', 15, ink);
  s += text(40, 192, 'descent, two simple examples give the worst case of', 15, ink);
  s += text(40, 213, 'every constant step. With a nonsmooth term, a third', 15, ink);
  s += text(40, 234, 'example takes over for a band of long steps. The best', 15, ink);
  s += text(40, 255, 'constant step sits at the edge of that band.', 15, ink);
  s += text(40, 322, 'Exact for up to ten steps; longer runs partly conjectural.', 12, dim);
  s += text(40, 338, 'Computer-assisted; AI-assisted; not peer reviewed.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on the worst-case error of proximal gradient with long constant steps. Headline: A third worst case for long steps. Text: proximal gradient handles problems with a smooth part and a simple nonsmooth part; for gradient descent, two simple examples give the worst case of every constant step; with a nonsmooth term, a third example takes over for a band of long steps; the best constant step sits at the edge of that band. A note says the result is exact for up to ten steps and partly conjectural for longer runs, and that the work is computer-assisted, AI-assisted and not peer reviewed. On the right, following Figure 1 of the paper, the worst-case error divided by L R squared after two steps, from 0.06 to 0.12, against the constant step a from 1.59 to 1.70 in units of 1/L. A dashed falling curve is labelled "sum rule 1/(8a)" and a dotted rising curve "oscillating quadratic (a−1)⁴/2". A thick curve labelled "exact worst case" follows the sum rule down to a gold dot at a ≈ 1.606, labelled "best constant step", then rises above both dashed curves across an orange shaded band from 1.606 to 1.688, labelled "hinge example wins (two dimensions)", and then follows the quadratic.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">PROXIMAL GRADIENT · LONG STEPS</div>
  <svg viewBox="560 40 600 250" style="width:100%;height:170px" aria-label="The exact worst case for two steps against the step length: it follows a falling curve to a minimum at the best constant step, marked by a dot, rises above both classical curves across a shaded band, then follows a rising curve."><rect x="560" y="40" width="600" height="250" fill="${GROUND}"/>${band(1.4)}${curves(1.5)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">best step a*: (1+2na)(a−1)<sup>2n</sup> = 1</div>
  <div class="note">exact for up to ten steps · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
