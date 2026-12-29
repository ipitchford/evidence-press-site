'use strict';
// Banner for lorenz-attractor-smooth-averages.
// "This image helps the reader understand" the difference between the state of a chaotic system, which cannot be forecast far ahead, and its
// long-run average, which moves smoothly when the system is changed.
// Source: Section 1.1, Theorem A and Figure 1 of the paper. Middle: x against time for two solutions of the Lorenz equations (sigma = 10,
// b = 8/3, r = 28) whose starting points differ by 0.0001 in x, integrated here by the classical Runge-Kutta rule. Right: the averages of z in
// paper/figures/means.txt, for 25 values of r from 24.1 to 30. Ordinary floating-point computation, an illustration and not part of the proof.
const MEANS = [[24.10,19.735607],[24.25,19.874304],[24.50,20.104607],[24.75,20.339438],[25.00,20.580488],[25.25,20.821625],[25.50,21.064908],[25.75,21.310419],[26.00,21.556903],[26.25,21.803038],[26.50,22.051799],[26.75,22.299945],[27.00,22.549348],[27.25,22.798452],[27.50,23.048898],[27.75,23.298491],[28.00,23.549525],[28.25,23.799789],[28.50,24.051752],[28.75,24.304095],[29.00,24.552997],[29.25,24.805236],[29.50,25.058855],[29.75,25.309032],[30.00,25.560754]];
const DARK = '#17323b', ONE = '#c8512b', TWO = '#1f6f9c', AVG = '#2f7d4a';
const colors = ['#c8512b', '#1f6f9c'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
// Lorenz equations, one step of the classical Runge-Kutta rule (only + - * /, so the result does not depend on the platform)
const F = (r, p) => [10 * (p[1] - p[0]), r * p[0] - p[1] - p[0] * p[2], p[0] * p[1] - (8 / 3) * p[2]];
function step(r, p, h) {
  const add = (q, k, c) => [q[0] + c * k[0], q[1] + c * k[1], q[2] + c * k[2]];
  const a = F(r, p), b = F(r, add(p, a, h / 2)), c = F(r, add(p, b, h / 2)), d = F(r, add(p, c, h));
  return [0, 1, 2].map((i) => p[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
}
const HS = 0.002, EVERY = 10, TMAX = 26;
function trace(dx) {                                                             // x at times 0, 0.02, ... after a common approach to the attractor
  let p = [1, 2.1, 0]; for (let i = 0; i < 10000; i++) p = step(28, p, HS);
  p = [p[0] + dx, p[1], p[2]]; const o = [p[0]];
  for (let i = 1; i <= TMAX / HS; i++) { p = step(28, p, HS); if (i % EVERY === 0) o.push(p[0]); }
  return o;
}
const dt = HS * EVERY;
let cache; const pair = () => cache || (cache = [trace(0), trace(1e-4)]);
function split() { const [a, b] = pair(); return a.findIndex((v, i) => Math.abs(v - b[i]) > 1) * dt; }   // first time at which x differs by more than 1
function check() {
  const [a, b] = pair(), s = split();
  if (!(s > 6 && s < 20)) throw new Error('separation at time ' + s);
  if (!(Math.max(...a.slice(Math.ceil((s + 1) / dt)).map((v, i) => Math.abs(v - b[i + Math.ceil((s + 1) / dt)]))) > 15)) throw new Error('no separation');
  if (MEANS.length !== 25 || MEANS[0][0] !== 24.1 || MEANS[24][0] !== 30) throw new Error('data of Figure 1');
  for (let i = 1; i < 25; i++) { const m = (MEANS[i][1] - MEANS[i - 1][1]) / (MEANS[i][0] - MEANS[i - 1][0]); if (!(m > 0.9 && m < 1.03)) throw new Error('slope ' + m); }
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const defs = () => '<defs><linearGradient id="laDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff0f7"/><stop offset="0.62" stop-color="#f6f7ec"/><stop offset="1" stop-color="#ffeccb"/></linearGradient></defs>';
const SX0 = 396, SX1 = 796, sx = (t) => SX0 + (SX1 - SX0) * t / TMAX, sy = (x) => 214 - 5.6 * x;
function state() {
  const [a, b] = pair(), P = (o) => 'M ' + o.map((v, i) => `${f(sx(i * dt))} ${f(sy(v))}`).join(' L ');
  let o = `<rect x="${f(sx(split()))}" y="92" width="${f(SX1 - sx(split()))}" height="244" fill="#f4c9a4" fill-opacity="0.45"/>`;
  o += `<path d="M ${SX0} ${sy(0)} L ${SX1} ${sy(0)}" stroke="${DARK}" stroke-opacity="0.35" stroke-width="1"/>`;
  o += `<path d="${P(a)}" fill="none" stroke="${ONE}" stroke-width="4.6" stroke-linejoin="round"/><path d="${P(b)}" fill="none" stroke="${TWO}" stroke-width="2.2" stroke-linejoin="round"/>`;
  return o + `<path d="M ${SX0} 344 L ${SX1} 344 m -8 -4 l 8 4 l -8 4" fill="none" stroke="${DARK}" stroke-width="1.6"/>`;
}
const GX0 = 868, GX1 = 1160, GY0 = 104, GY1 = 330, gx = (r) => GX0 + (GX1 - GX0) * (r - 24) / 6.1, gy = (m) => GY1 - (GY1 - GY0) * (m - 19.4) / 6.4;
function average() {
  let o = `<path d="M ${GX0} ${GY0 - 8} L ${GX0} 344 L ${GX1 + 8} 344" fill="none" stroke="${DARK}" stroke-width="1.6"/>`;
  o += `<path d="M ${MEANS.map((q) => `${f(gx(q[0]))} ${f(gy(q[1]))}`).join(' L ')}" fill="none" stroke="${AVG}" stroke-width="5" stroke-linejoin="round"/>`;
  for (const q of MEANS.filter((_, i) => i % 2 === 0)) o += `<circle cx="${f(gx(q[0]))}" cy="${f(gy(q[1]))}" r="4.6" fill="#fffdf6" stroke="${AVG}" stroke-width="2.4"/>`;
  for (const r of [25, 28, 30]) o += `<path d="M ${f(gx(r))} 344 l 0 6" stroke="${DARK}" stroke-width="1.6"/>` + text(gx(r), 368, String(r), 17, DARK, 'middle');
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#laDay)"/>` + state() + average();
  o += text(36, 58, 'Can the averages', 34, DARK, 'start', 'bold') + text(36, 97, 'of chaos jump?', 34, DARK, 'start', 'bold');
  ['Not in the Lorenz equations:', 'for r from 24.058 to 30,', 'long-run averages', 'move smoothly.'].forEach((l, i) => { o += text(36, 140 + 27 * i, l, 21, DARK); });
  o += text(36, 268, 'Two almost equal starts', 18, ONE, 'start', 'bold') + text(36, 291, 'soon have nothing in common.', 18, TWO, 'start', 'bold');
  o += text(36, 325, 'Almost all starts share', 18, AVG, 'start', 'bold') + text(36, 348, 'one long-run average.', 18, AVG, 'start', 'bold');
  o += text(SX0, 42, 'The state', 21, DARK, 'start', 'bold') + text(SX0, 68, 'no forecast far ahead', 18, DARK);
  o += text(SX0, 368, 'time', 17, DARK);
  o += text(GX0, 42, 'The average', 21, DARK, 'start', 'bold') + text(GX0, 68, 'moves smoothly with r', 18, DARK);
  o += text(GX0 + 12, 122, 'average of z', 17, AVG, 'start', 'bold') + text(GX0 + 4, 368, 'r', 18, DARK, 'start', 'bold');
  o += text(1168, 391, 'computed picture, not the proof', 16, DARK, 'end');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: Can the averages of chaos jump? Not in the Lorenz equations: for r from 24.058 to 30, long-run averages move smoothly. Middle, under the heading The state, no forecast far ahead: a graph against time of one coordinate of two solutions at r = 28 whose starting points are almost equal. At first the two curves lie on top of each other. Then, in the shaded part, they swing between left and right in different ways and have nothing in common. Right, under the heading The average, moves smoothly with r: the long-run average of the variable z against r, from 24.1 to 30, computed at 25 values of r. The points lie on a smooth rising line, from about 19.7 to about 25.6. The picture was computed in ordinary arithmetic. It illustrates the theorem and is not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">LORENZ EQUATIONS · 24.058 ≤ r ≤ 30</div>
  <svg viewBox="380 76 800 280" style="width:100%;height:270px;border-radius:14px" aria-label="Left: two solutions that start almost equal and then separate. Right: the long-run average rises smoothly with r.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#laDay)"/>${state()}${average()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, split };
