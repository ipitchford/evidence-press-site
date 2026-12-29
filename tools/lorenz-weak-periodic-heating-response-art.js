'use strict';
// Banner for lorenz-weak-periodic-heating-response.
// "This image helps the reader understand" that a gentle steady push leaves no visible trace in a single chaotic run, while the average carries a
// clear rhythm whose size can be computed from the undisturbed system.
// Source: Section 16 and Figure 1 of the paper. Left: the heating 28 + 0.1 cos(8.3 t). Middle: z against time with and without the push, from the
// same start, integrated here by the classical Runge-Kutta rule. Right: CHI is the size of the prediction, computed from paper/figures/kernel.txt
// with the quadrature of paper/figures/figure.py; POINTS are the eight records at strength 0.1 in paper/figures/comparison.txt.
// Ordinary floating-point simulation, an illustration and not part of the proof.
const CHI = [[6,1.346],[6.1,1.341],[6.2,1.411],[6.3,1.363],[6.4,1.553],[6.5,1.505],[6.6,1.564],[6.7,1.632],[6.8,1.766],[6.9,1.801],[7,1.785],[7.1,1.970],[7.2,2.238],[7.3,2.224],[7.4,2.475],[7.5,2.613],[7.55,2.846],[7.6,2.928],[7.65,3.116],[7.7,3.537],[7.75,3.767],[7.8,3.849],[7.85,4.287],[7.9,4.821],[7.95,5.127],[8,5.864],[8.05,7.179],[8.1,8.332],[8.15,9.862],[8.2,12.945],[8.25,16.446],[8.3,18.060],[8.35,16.663],[8.4,13.056],[8.45,9.419],[8.5,7.410],[8.55,6.287],[8.6,5.093],[8.65,4.278],[8.7,3.921],[8.75,3.409],[8.8,2.868],[8.85,2.662],[8.9,2.461],[8.95,2.125],[9,1.988],[9.1,1.684],[9.2,1.427],[9.3,1.195],[9.4,1.068],[9.5,0.813],[9.6,0.642],[9.7,0.449],[9.8,0.203],[9.9,0.165],[10,0.258],[10.1,0.520],[10.2,0.617],[10.3,0.607],[10.4,0.690],[10.5,0.649],[10.6,0.646],[10.7,0.533],[10.8,0.542],[10.9,0.580],[11,0.535]];
const REC = [[7,1.605,0.921],[7.5,2.389,1.378],[8,4.526,3.916],[8.25,1.764,16.765],[8.5,-7.406,0.190],[8.75,-3.223,-0.751],[9,-1.923,-0.657],[10,0.144,0.199]];
const POINTS = REC.map((q) => [q[0], Math.sqrt(q[1] * q[1] + q[2] * q[2])]);
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#1b3440', PUSH = '#b7480f', CALM = '#1d6a96', AVG = '#2b7340';
const colors = ['#1d6a96', '#b7480f'];
const f = (v) => (+v).toFixed(1);
const OM = 8.3, EPS = 0.1, HS = 0.002, EVERY = 10, TMAX = 24;
const F = (e, t, p) => [10 * (p[1] - p[0]), (28 + e * Math.cos(OM * t)) * p[0] - p[1] - p[0] * p[2], p[0] * p[1] - (8 / 3) * p[2]];
function step(e, t, p, h) {
  const add = (q, k, c) => [q[0] + c * k[0], q[1] + c * k[1], q[2] + c * k[2]];
  const a = F(e, t, p), b = F(e, t + h / 2, add(p, a, h / 2)), c = F(e, t + h / 2, add(p, b, h / 2)), d = F(e, t + h, add(p, c, h));
  return [0, 1, 2].map((i) => p[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
}
function trace(e) {
  let p = [1, 2.1, 0]; for (let i = 0; i < 10000; i++) p = step(0, 0, p, HS);
  const o = [p[2]]; for (let i = 1; i <= TMAX / HS; i++) { p = step(e, (i - 1) * HS, p, HS); if (i % EVERY === 0) o.push(p[2]); }
  return o;
}
const dt = HS * EVERY;
let cache; const pair = () => cache || (cache = [trace(0), trace(EPS)]);
function split() { const [a, b] = pair(); return a.findIndex((v, i) => Math.abs(v - b[i]) > 2) * dt; }   // first time at which z differs by more than 2
function check() {
  const [a, b] = pair(), s = split();
  if (!(s > 2 && s < 16)) throw new Error('the runs part at time ' + s);
  if (!(Math.max(...a.map((v, i) => Math.abs(v - b[i]))) > 10)) throw new Error('the runs do not part');
  const top = CHI.reduce((m, q) => (q[1] > m[1] ? q : m));
  if (top[0] !== 8.3 || Math.abs(top[1] - 18) > 0.2) throw new Error('maximum of the prediction');
  if (POINTS.length !== 8) throw new Error('records');
  for (const q of POINTS) { const c = CHI.find((x) => x[0] === q[0]); if (!c || Math.abs(c[1] - q[1]) > 0.5) throw new Error('record at ' + q[0]); }
  return s;
}
const defs = () => '<defs><linearGradient id="lwDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcf0fa"/><stop offset="0.6" stop-color="#f3f8ee"/><stop offset="1" stop-color="#ffeec9"/></linearGradient></defs>';
const SX0 = 396, SX1 = 786, sx = (t) => SX0 + (SX1 - SX0) * t / TMAX, sy = (z) => 364 - 5.9 * z;
function push() {                                        // the steady push, drawn over the same stretch of time as the first quarter of the runs
  const o = []; for (let i = 0; i <= 160; i++) { const t = i * 0.0375; o.push(`${f(36 + i * 1.9)} ${f(296 - 13 * Math.cos(OM * t))}`); }
  return `<path d="M 36 296 L 340 296" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.2"/><path d="M ${o.join(' L ')}" fill="none" stroke="${PUSH}" stroke-width="3.4" stroke-linejoin="round"/>`;
}
function state() {
  const [a, b] = pair(), P = (o) => 'M ' + o.map((v, i) => `${f(sx(i * dt))} ${f(sy(v))}`).join(' L ');
  let o = `<rect x="${f(sx(split()))}" y="96" width="${f(SX1 - sx(split()))}" height="244" fill="#ffffff" fill-opacity="0.65"/>`;
  o += `<path d="${P(a)}" fill="none" stroke="${CALM}" stroke-width="4.4" stroke-linejoin="round"/><path d="${P(b)}" fill="none" stroke="${PUSH}" stroke-width="2.2" stroke-linejoin="round"/>`;
  return o + `<path d="M ${SX0} 346 L ${SX1} 346 m -8 -4 l 8 4 l -8 4" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
}
const GX0 = 858, GX1 = 1164, GY1 = 346, gx = (w) => GX0 + (GX1 - GX0) * (w - 6) / 5, gy = (m) => GY1 - 12.4 * m;
function response() {
  const L = CHI.map((q) => `${f(gx(q[0]))} ${f(gy(q[1]))}`).join(' L ');
  let o = `<path d="M ${GX0} ${GY1} L ${L} L ${GX1} ${GY1} Z" fill="${AVG}" fill-opacity="0.14"/><path d="M ${L}" fill="none" stroke="${AVG}" stroke-width="4.6" stroke-linejoin="round"/>`;
  o += `<path d="M ${GX0} 106 L ${GX0} ${GY1} L ${GX1 + 6} ${GY1}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  for (const q of POINTS) o += `<circle cx="${f(gx(q[0]))}" cy="${f(gy(q[1]))}" r="6" fill="#fffdf6" stroke="${PUSH}" stroke-width="2.8"/>`;
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#lwDay)"/>` + push() + state() + response();
  o += text(32, 56, 'Push chaos gently,', 34, INK, 'start', 'bold') + text(32, 95, 'in a steady rhythm.', 34, INK, 'start', 'bold');
  ['By eye, a run shows no trace.', 'The average keeps a rhythm', 'that can be predicted.'].forEach((l, i) => { o += text(32, 138 + 28 * i, l, 22, AVG, 'start', 'bold'); });
  o += text(32, 266, 'the push: heating 28 ± 0.1', 19, PUSH, 'start', 'bold');
  o += text(32, 352, 'Lorenz equations of 1963, not the', 17, INK) + text(32, 375, 'weather; simulation, not the proof', 17, INK);
  o += text(SX0, 40, 'One run', 21, INK, 'start', 'bold') + text(SX0, 66, 'with the push', 18, PUSH, 'start', 'bold') + text(SX0 + 134, 66, 'and without it', 18, CALM, 'start', 'bold');
  o += text(SX0, 372, 'time', 17, INK) + text(SX1, 372, 'they part, no rhythm to see', 17, INK, 'end');
  o += text(GX0, 40, 'The average', 21, INK, 'start', 'bold') + text(GX0, 66, 'size of its rhythm', 18, INK);
  o += text(gx(8.3) + 32, 136, 'prediction from', 17, AVG, 'start', 'bold') + text(gx(8.3) + 32, 157, 'runs without it', 17, AVG, 'start', 'bold');
  o += text(gx(8.3) + 32, 192, 'measured', 17, PUSH, 'start', 'bold') + text(gx(8.3) + 32, 213, 'with the push', 17, PUSH, 'start', 'bold');
  o += text(GX0, 372, 'slow push', 17, INK) + text(GX1, 372, 'fast push', 17, INK, 'end');
  return o;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: Push chaos gently, in a steady rhythm. By eye, a run shows no trace. The average keeps a rhythm that can be predicted. Lorenz equations of 1963, not the weather; simulation, not the proof. Left: a small regular wave, the heating, which goes up and down by 0.1 around 28. Middle, under the heading One run: the variable z against time, from the same start, with the push and without it. The two curves agree at first and then part, and the rhythm of the push cannot be seen in them. Right, under the heading The average: the size of the rhythm in the average of z, per unit of strength of the push, against the frequency of the push from 6 to 11. The prediction, a curve computed from runs without the push, has a sharp maximum of about 18 near frequency 8.3. Eight points measured in runs with the push lie close to it.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">HEATING 28 + ε cos ωt</div>
  <svg viewBox="384 90 792 264" style="width:100%;height:258px;border-radius:14px" aria-label="Left: one run with and one without the push, which part. Right: the size of the rhythm in the average, with a sharp maximum.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#lwDay)"/>${state()}${response()}</svg>
  <div class="note">mathematical proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, split };
