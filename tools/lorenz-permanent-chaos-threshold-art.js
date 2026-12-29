'use strict';
// Banner for lorenz-permanent-chaos-threshold.
// "This image helps the reader understand" where chaos stops being temporary: the furthest reach of the chaotic motion, set by the path that
// leaves the origin, passes the wall (the saddle cycle and its stable surface) on one side of r* and falls short of it on the other.
// Source: Theorem A, Section 1.1 and Figure 1 of the paper. Middle: orbits of the Lorenz equations (sigma = 10, b = 8/3) seen from the side
// (x across, z up), integrated here by the classical Runge-Kutta rule: a chaotic orbit at r = 24.0579 (pale), the two saddle cycles (red), and the
// unstable branch of the origin at r* (dark blue), which lands on a cycle. Right: the data of the enlargement in Figure 1
// (package/figures/data/section.txt): S, ordinate of the saddle cycle; T, ordinate of the second crossing of the unstable branch.
// Ordinary floating-point computation, an illustration and not part of the proof.
const S = [[23.93,4.519963],[23.94,4.540340],[23.95,4.560866],[23.96,4.581545],[23.97,4.602378],[23.98,4.623369],[23.99,4.644521],[24.0,4.665837],[24.01,4.687319],[24.02,4.708972],[24.03,4.730798],[24.04,4.752801],[24.05,4.774985],[24.06,4.797353],[24.07,4.819910],[24.08,4.842659],[24.09,4.865605],[24.1,4.888752],[24.11,4.912104],[24.12,4.935666],[24.13,4.959443],[24.14,4.983440],[24.15,5.007663],[24.16,5.032117],[24.17,5.056807],[24.18,5.081741],[24.19,5.106923]];
const T = [[23.93,4.726128],[23.94,4.731327],[23.95,4.736527],[23.96,4.741731],[23.97,4.746936],[23.98,4.752144],[23.99,4.757355],[24.0,4.762568],[24.01,4.767783],[24.02,4.773001],[24.03,4.778221],[24.04,4.783443],[24.05,4.788668],[24.06,4.793896],[24.07,4.799125],[24.08,4.804358],[24.09,4.809592],[24.1,4.814829],[24.11,4.820069],[24.12,4.825311],[24.13,4.830555],[24.14,4.835802],[24.15,4.841051],[24.16,4.846302],[24.17,4.851556],[24.18,4.856813],[24.19,4.862072]];
const RSTAR = 24.0579003880105;
const DARK = '#17323b', WALL = '#c8412b', BRANCH = '#14538a', OUT = '#f0a58b', IN = '#8fcbd6', EQ = '#2f7d4a';
const colors = ['#c8412b', '#8fcbd6'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
// Lorenz equations, one step of the classical Runge-Kutta rule (only + - * /, so the result does not depend on the platform)
const F = (r, p) => [10 * (p[1] - p[0]), r * p[0] - p[1] - p[0] * p[2], p[0] * p[1] - (8 / 3) * p[2]];
function step(r, p, h) {
  const add = (q, k, c) => [q[0] + c * k[0], q[1] + c * k[1], q[2] + c * k[2]];
  const a = F(r, p), b = F(r, add(p, a, h / 2)), c = F(r, add(p, b, h / 2)), d = F(r, add(p, c, h));
  return [0, 1, 2].map((i) => p[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
}
function orbit(r, p, h, n, every) { const o = [p]; for (let i = 1; i <= n; i++) { p = step(r, p, h); if (i % every === 0) o.push(p); } return o; }
const lerp = (D, r) => { const i = D.findIndex((q) => q[0] >= r); const [a, b] = [D[i - 1], D[i]]; return a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0]); };
const LAM = (Math.sqrt(81 + 40 * RSTAR) - 11) / 2;
const branch = () => orbit(RSTAR, [1e-4, 1e-4 * (1 + LAM / 10), 0], 0.0005, 5600, 10);   // leaves the origin with x > 0
const cycle = () => orbit(RSTAR, [6.1083828, 4.7926899, RSTAR - 1], 0.0005, 1356, 6);    // one turn of the cycle around C+
const chaos = () => orbit(24.0579, [2.1, 1.0, 20], 0.001, 60000, 14).slice(150);

function check() {
  const gap = (r) => lerp(T, r) - lerp(S, r);
  if (!(gap(24.0) > 0 && gap(24.05) > 0 && gap(24.07) < 0 && gap(24.15) < 0)) throw new Error('order of the two lines');
  const x0 = 24.05 + 0.02 * gap(24.05) / (gap(24.05) - gap(24.07));
  if (Math.abs(x0 - RSTAR) > 2e-4) throw new Error('crossing at ' + x0);
  const c = cycle(), e = c[c.length - 1];
  if (Math.hypot(e[0] - c[0][0], e[1] - c[0][1], e[2] - c[0][2]) > 0.05) throw new Error('cycle does not close');
  const b = branch(), tail = b.slice(-130);                                              // about one turn: the branch must be on the cycle around C-
  const far = Math.max(...tail.map((p) => Math.min(...c.map((q) => Math.hypot(p[0] + q[0], p[1] + q[1], p[2] - q[2])))));
  if (far > 0.12) throw new Error('branch misses the cycle: ' + far);
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const defs = () => '<defs><linearGradient id="lpDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff0f7"/><stop offset="0.62" stop-color="#f6f7ec"/><stop offset="1" stop-color="#ffeccb"/></linearGradient></defs>';
const CX = 622, X = (x) => CX + 11.6 * x, Z = (z) => 384 - 9.15 * z;
const path = (P) => 'M ' + P.map((p) => `${f(X(p[0]))} ${f(Z(p[2]))}`).join(' L ');
function butterfly() {
  let o = '';
  const P = chaos(); let run = [P[0]];
  const flush = () => { if (run.length > 1) o += `<path d="${path(run)}" fill="none" stroke="${run[run.length >> 1][0] < 0 ? '#e0913a' : '#3f9fb0'}" stroke-opacity="0.42" stroke-width="1.1"/>`; };
  for (let i = 1; i < P.length; i++) { run.push(P[i]); if ((P[i][0] < 0) !== (P[i - 1][0] < 0)) { flush(); run = [P[i]]; } }
  flush();
  const c = cycle(), m = c.map((p) => [-p[0], -p[1], p[2]]), a = Math.sqrt(8 / 3 * (RSTAR - 1));
  o += `<path d="${path(branch())}" fill="none" stroke="#ffffff" stroke-width="6" stroke-opacity="0.75" stroke-linejoin="round"/>`;
  for (const q of [c, m]) o += `<path d="${path(q)} Z" fill="#fffdf6" fill-opacity="0.8" stroke="${WALL}" stroke-width="8" stroke-linejoin="round"/>`;
  o += `<path d="${path(branch())}" fill="none" stroke="${BRANCH}" stroke-width="3" stroke-linejoin="round"/>`;
  for (const s of [-a, a]) o += `<circle cx="${f(X(s))}" cy="${f(Z(RSTAR - 1))}" r="5.5" fill="${EQ}"/>`;
  o += `<circle cx="${X(0)}" cy="${Z(0)}" r="5.5" fill="${BRANCH}"/>`;
  return o;
}
const GX0 = 876, GX1 = 1168, GY0 = 104, GY1 = 318, gx = (r) => GX0 + (GX1 - GX0) * (r - 23.95) / 0.22, gy = (y) => GY1 - (GY1 - GY0) * (y - 4.56) / 0.47;
function graph() {
  const cut = (D, a, b) => [[a, lerp(D, a)], ...D.filter((q) => q[0] > a && q[0] < b), [b, lerp(D, b)]];
  const line = (D) => D.map((q) => `${f(gx(q[0]))} ${f(gy(q[1]))}`).join(' L ');
  const area = (a, b, col) => `<path d="M ${line(cut(S, a, b))} L ${line(cut(T, a, b).reverse())} Z" fill="${col}"/>`;
  let o = area(23.95, RSTAR, OUT) + area(RSTAR, 24.17, IN);
  o += `<path d="M ${f(gx(RSTAR))} ${GY0 - 6} L ${f(gx(RSTAR))} ${GY1 + 8}" stroke="${DARK}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  o += `<path d="M ${line(cut(S, 23.95, 24.17))}" fill="none" stroke="${WALL}" stroke-width="5"/><path d="M ${line(cut(T, 23.95, 24.17))}" fill="none" stroke="${BRANCH}" stroke-width="3.5"/>`;
  o += `<circle cx="${f(gx(RSTAR))}" cy="${f(gy(lerp(S, RSTAR)))}" r="6.5" fill="#ffffff" stroke="${DARK}" stroke-width="2.5"/>`;
  o += `<path d="M ${GX0} ${GY1 + 8} L ${GX1} ${GY1 + 8}" stroke="${DARK}" stroke-width="1.6"/>`;
  for (const r of [24, 24.1]) o += `<path d="M ${f(gx(r))} ${GY1 + 8} l 0 6" stroke="${DARK}" stroke-width="1.6"/>` + text(gx(r), GY1 + 32, r.toFixed(1), 17, DARK, 'middle');
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#lpDay)"/>` + butterfly() + graph();
  o += text(36, 54, 'When does chaos', 34, DARK, 'start', 'bold') + text(36, 93, 'last for ever?', 34, DARK, 'start', 'bold');
  ['In the Lorenz equations, just', 'above r ≈ 24.0579.'].forEach((l, i) => { o += text(36, 128 + 26 * i, l, 20, DARK); });
  o += text(36, 200, 'A path from the origin', 18, BRANCH, 'start', 'bold') + text(36, 223, 'sets the furthest reach of', 18, BRANCH, 'start', 'bold') + text(36, 246, 'the chaos.', 18, BRANCH, 'start', 'bold');
  o += text(36, 281, 'A wall: beyond it the motion', 18, WALL, 'start', 'bold') + text(36, 304, 'settles to a steady state.', 18, WALL, 'start', 'bold');
  o += text(36, 339, 'At the border the path lands', 18, DARK) + text(36, 362, 'exactly on the wall.', 18, DARK);
  o += text(X(0) - 12, 390, 'origin', 17, BRANCH, 'end', 'bold');
  o += text(GX0, 40, 'it leaks out', 18, WALL, 'start', 'bold') + text(GX1, 40, 'it is trapped', 18, '#1b6d7c', 'end', 'bold');
  o += text(GX0, 64, 'temporary chaos', 17, DARK) + text(GX1, 64, 'permanent chaos', 17, DARK, 'end');
  o += text(GX1 - 52, gy(4.985), 'wall', 18, WALL, 'end', 'bold') + text(GX1, gy(4.752), 'furthest reach', 18, BRANCH, 'end', 'bold');
  o += text(gx(RSTAR) + 8, GY1 - 6, 'border', 17, DARK) + text(GX1, GY1 + 32, 'r', 18, DARK, 'end', 'bold');
  o += text(GX1, 384, 'computed picture, not the proof', 17, DARK, 'end');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: When does chaos last for ever? In the Lorenz equations, just above r ≈ 24.0579. Middle: the butterfly-shaped tangle of a chaotic orbit, seen from the side, with one wing around each of two steady states. In each wing a red ring marks an unstable periodic orbit, which acts as a wall: motion that gets beyond it settles to the steady state. A dark blue path leaves the origin, swings round the right wing and lands exactly on the ring in the left wing. This is what happens at the border value of r. Right: a graph against r, from 23.95 to 24.17. A blue line shows the furthest reach of the chaotic motion, a steeper red line the wall. Left of the border the reach passes the wall, and the chaos leaks out: it is temporary. Right of the border the reach falls short of the wall, and the chaos is trapped: it is permanent. The lines cross at r = 24.0579…. The picture was computed in ordinary arithmetic. It illustrates the theorems and is not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">LORENZ EQUATIONS · r* = 24.0579…</div>
  <svg viewBox="410 0 425 400" style="width:100%;height:270px;border-radius:14px" aria-label="A butterfly-shaped chaotic orbit; a path from the origin lands exactly on the red ring that acts as a wall.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#lpDay)"/>${butterfly()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
