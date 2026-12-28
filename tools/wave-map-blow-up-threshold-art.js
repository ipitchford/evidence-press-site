'use strict';
// Banner for wave-map-blow-up-threshold.
// "This image helps the reader understand" Theorem 1.1: the data for which the unstable self-similar collapse f_1 happens
// form a dividing surface {a = 0}; from data on one side (a > 0) the collapse comes earlier and has the stable profile f_0,
// from data on the other side (a < 0) the solution is regular where f_1 would have become singular.
// Right: a schematic of the flow in similarity variables. In coordinates straightened along the surface it solves
//   b' = 3 b (1 - b / B0) for b > 0, b' = 3 b for b < 0, s' = -s, w' = -1.3 w,
// so the surface is invariant, f_1 is a saddle point on it and f_0 is a sink. The rates are chosen for the drawing; the
// image says that it is a schematic.
// Bottom left: the two profiles, computed here from y^2(1 - y^2) f'' + 2 y (1 - y^2) f' = sin 2f with f_0'(0) = 2 and
// f_1'(0) = 21.75741418187837883 (Computation 3.1). check() tests the plotted curves against f_0 = 2 arctan y, the light-cone value
// pi/2 and slope -0.30566 of f_1, and its single crossing of pi/2 inside the cone.
// Source: wavemap.tex, Theorem 1.1, equation (1.6), Computation 3.1.
// Daylight composition: the scene paints its own pale sky over the assigned background family.
const INK = '#1d3140', SOFT = '#40586a', GOLD = '#d9962b', DEEP = '#8a5606', CORAL = '#c8452f', TEAL = '#0f766a';
const colors = ['#f2c46f', '#8ed6ea'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// --- profiles -----------------------------------------------------------------------------------------------------------
const S1 = 21.75741418187837883;
function profile(slope, yEnd = 0.999, n = 24000) {
  const F = (y, u, v) => Math.sin(2 * u) / (y * y * (1 - y * y)) - 2 * v / y;
  const y0 = 1e-4; let y = y0, u = slope * y0, v = slope; const h = (yEnd - y0) / n, out = [[0, 0], [y, u]];
  // cubic term of the series f = s y + c y^3, 10 c = 2 s - 4 s^3 / 3
  const c = (2 * slope - 4 * slope ** 3 / 3) / 10; u += c * y0 ** 3; v += 3 * c * y0 * y0;
  let vEnd = v;
  for (let i = 0; i < n; i++) {
    const k1u = v, k1v = F(y, u, v), k2u = v + h * k1v / 2, k2v = F(y + h / 2, u + h * k1u / 2, k2u);
    const k3u = v + h * k2v / 2, k3v = F(y + h / 2, u + h * k2u / 2, k3u), k4u = v + h * k3v, k4v = F(y + h, u + h * k3u, k4u);
    u += h * (k1u + 2 * k2u + 2 * k3u + k4u) / 6; v += h * (k1v + 2 * k2v + 2 * k3v + k4v) / 6; y += h; vEnd = v;
    if (i % 60 === 59) out.push([y, u]);
  }
  return { pts: out, end: u, slope: vEnd };
}
const P0 = profile(2), P1 = profile(S1);

// --- flow ---------------------------------------------------------------------------------------------------------------
const B0 = 1.12, CX = 772, CY = 212;
const bend = (s, w) => 0.13 * s * s - 0.10 * s * w;                     // the surface is a = bend(s, w); f_1 at the origin
const X = (b, s, w) => CX + 232 * (b + bend(s, w)) + 104 * s, Y = (b, s, w) => CY - 116 * w - 40 * s;
function orbit(b, s, w, stop = 1.06) {
  const pts = []; const dt = 0.01;
  for (let i = 0; i < 1200; i++) {
    pts.push([X(b, s, w), Y(b, s, w), b]);
    if (b < -stop) break;
    b += dt * (b > 0 ? 3 * b * (1 - b / B0) : 3 * b); s -= dt * s; w -= dt * 1.3 * w;
    if (b > 0 && B0 - b < 0.02 && Math.abs(s) + Math.abs(w) < 0.03) break;
  }
  return pts;
}
const STARTS = [[0.95, 0.72], [0.95, -0.35], [-0.95, 0.55], [-0.9, -0.85]];
const EPS = [0.012, 0.05];

function check() {
  for (const [y, u] of P0.pts) if (Math.abs(u - 2 * Math.atan(y)) > 1e-6) throw new Error('f0 is not 2 arctan y');
  if (Math.abs(P1.end - (Math.PI / 2 + 0.30566 * 0.001)) > 4e-4 || Math.abs(P1.slope + 0.30566) > 0.02) throw new Error('f1 at the light cone: ' + P1.end + ' ' + P1.slope);
  let cross = 0; for (let i = 1; i < P1.pts.length; i++) if ((P1.pts[i - 1][1] - Math.PI / 2) * (P1.pts[i][1] - Math.PI / 2) < 0) cross++;
  if (cross !== 1) throw new Error('f1 must cross pi/2 once, found ' + cross);
  for (const [s, w] of STARTS) for (const e of EPS) {
    const r = orbit(e, s, w), l = orbit(-e, s, w), m = orbit(0, s, w);
    const q = r[r.length - 1]; if (Math.hypot(q[0] - X(B0, 0, 0), q[1] - Y(B0, 0, 0)) > 9) throw new Error('right orbit must reach f0');
    if (!(l[l.length - 1][2] < -1)) throw new Error('left orbit must leave');
    if (m.some((p) => p[2] !== 0)) throw new Error('surface must be invariant');
  }
  return true;
}

// --- drawing ------------------------------------------------------------------------------------------------------------
const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped: ' + s); return s; };
function text(x, y, parts, size, color, anchor = 'start', weight = 'normal') {
  let body = '', n = 0;
  for (const p of [].concat(parts)) {
    if (typeof p === 'string') { body += esc(p); n += p.replace(/&\w+;/g, 'x').length; continue; }
    body += `<tspan dy="${f(size * 0.28)}" font-size="${f(size * 0.7)}">${esc(p.sub)}</tspan><tspan dy="${f(-size * 0.28)}">\u200b</tspan>`; n += 0.7 * p.sub.length;
  }
  TEXTS.push({ x, y, n, size, anchor, weight, s: body });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}
const poly = (pts) => 'M ' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L ');
const thin = (pts, k = 4) => pts.filter((_, i) => i % k === 0 || i === pts.length - 1);
function arrow(pts, at, color, size = 7) {
  const i = Math.min(pts.length - 1, Math.max(3, Math.round(at * (pts.length - 1)))), a = pts[i - 3], b = pts[i];
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]), q = (d, r) => `${f(b[0] + r * Math.cos(t + d))} ${f(b[1] + r * Math.sin(t + d))}`;
  return `<path d="M ${q(0, size * 0.6)} L ${q(2.55, size)} L ${q(-2.55, size)} Z" fill="${color}"/>`;
}
function byX(pts, x) { let i = pts.findIndex((p, k) => k > 3 && (p[2] > 0 ? p[0] > x : p[0] < x) && Math.abs(p[2]) > 0.12); return i < 0 ? 0.6 : i / (pts.length - 1); }

function sheet() {
  let o = ''; const N = 10, at = (s, w) => [X(0, s, w), Y(0, s, w)];
  const edge = []; for (let i = 0; i <= 40; i++) edge.push(at(-1 + i / 20, 1)); for (let i = 0; i <= 40; i++) edge.push(at(1, 1 - i / 20));
  for (let i = 0; i <= 40; i++) edge.push(at(1 - i / 20, -1)); for (let i = 0; i <= 40; i++) edge.push(at(-1, -1 + i / 20));
  o += `<path d="${poly(edge)} Z" fill="url(#wmSheet)" stroke="${GOLD}" stroke-width="2"/>`;
  for (let j = 1; j < N; j++) { const c = -1 + 2 * j / N, r = [], q = []; for (let i = 0; i <= 30; i++) { r.push(at(-1 + i / 15, c)); q.push(at(c, -1 + i / 15)); } o += `<path d="${poly(r)} ${poly(q)}" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="0.9"/>`; }
  return o;
}
function scene() {
  let o = `<defs><linearGradient id="wmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f5"/><stop offset="0.62" stop-color="#eef8fb"/><stop offset="1" stop-color="#fdf6e6"/></linearGradient>
<linearGradient id="wmSheet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe39a" stop-opacity="0.92"/><stop offset="1" stop-color="#f0ae3c" stop-opacity="0.72"/></linearGradient>
<linearGradient id="wmL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#5cc7b2" stop-opacity="0.42"/><stop offset="1" stop-color="#5cc7b2" stop-opacity="0"/></linearGradient>
<linearGradient id="wmR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f08a6c" stop-opacity="0.40"/><stop offset="1" stop-color="#f08a6c" stop-opacity="0"/></linearGradient></defs>`;
  o += `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#wmSky)"/>`;
  // floor of the picture: the two open sides, tinted
  const fl = (b, s) => [X(b, s, -1), Y(b, s, -1)];
  o += `<path d="${poly([fl(0, -1), fl(-1.5, -1), fl(-1.5, 1), fl(0, 1)])} Z" fill="url(#wmL)"/>`;
  const e = []; for (let i = 0; i <= 20; i++) e.push(fl(0, -1 + i / 10));
  o += `<path d="${poly(e)} L ${poly([fl(1.6, 1), fl(1.6, -1)]).slice(2)} Z" fill="url(#wmR)"/>`;
  const L = [], R = [], M = [];
  for (const [s, w] of STARTS) { M.push(orbit(0, s, w)); for (const x of EPS) { L.push(orbit(-x, s, w)); R.push(orbit(x, s, w)); } }
  const line = (p, c, wd, op = 1) => `<path d="${poly(thin(p))}" fill="none" stroke="${c}" stroke-width="${wd}" stroke-opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const p of L) o += line(p, TEAL, 2.2, 0.85) + arrow(p, 1, TEAL, 9);
  o += sheet();
  for (const p of M) o += line(p, DEEP, 2.2) + arrow(p, 0.09, DEEP, 7);
  for (const p of R) o += line(p, CORAL, 2.2, 0.85);
  for (const p of R.filter((_, i) => i % 2 === 0)) o += arrow(p, byX(p, CX + 150), CORAL, 8);
  o += `<circle cx="${f(X(0, 0, 0))}" cy="${f(Y(0, 0, 0))}" r="9" fill="#fff" stroke="${DEEP}" stroke-width="3.5"/>`;
  o += `<circle cx="${f(X(B0, 0, 0))}" cy="${f(Y(B0, 0, 0))}" r="10" fill="${CORAL}" stroke="#fff" stroke-width="2.5"/>`;
  return o;
}
function labels() {
  let o = '';
  o += text(CX + 8, CY + 30, ['f', { sub: '1' }], 19, DEEP, 'start', 'bold');
  o += text(X(B0, 0, 0) + 17, CY + 7, ['f', { sub: '0' }], 19, CORAL, 'start', 'bold');
  o += text(912, 44, 'On the surface: collapse', 14, DEEP, 'start', 'bold');
  o += text(912, 62, ['with the unstable profile f', { sub: '1' }], 14, DEEP);
  o += text(1182, 290, 'On this side: an earlier', 14, CORAL, 'end', 'bold');
  o += text(1182, 308, ['collapse, with the stable'], 14, CORAL, 'end');
  o += text(1182, 326, ['profile f', { sub: '0' }], 14, CORAL, 'end');
  o += text(436, 76, 'On this side: no collapse at', 14, TEAL, 'start', 'bold');
  o += text(436, 94, ['the point where f', { sub: '1' }, ' would'], 14, TEAL);
  o += text(436, 112, 'have become singular', 14, TEAL);
  o += text(1182, 386, 'Schematic of the flow in rescaled variables', 10.5, SOFT, 'end');
  return o;
}
const GX0 = 62, GX1 = 330, GY0 = 366, GY1 = 246, YM = 3.0;
function plot() {
  const px = (y) => GX0 + (GX1 - GX0) * y, py = (u) => GY0 - (GY0 - GY1) * u / YM;
  const c = (P) => poly(P.pts.filter((_, i) => i < 40 || i % 4 === 0).concat([[1, Math.PI / 2]]).map(([y, u]) => [px(y), py(u)]));
  let o = `<line x1="${GX0}" y1="${GY0}" x2="${GX1}" y2="${GY0}" stroke="${SOFT}" stroke-width="1.2"/><line x1="${GX0}" y1="${GY0}" x2="${GX0}" y2="${GY1 - 4}" stroke="${SOFT}" stroke-width="1.2"/>`;
  o += `<line x1="${GX0}" y1="${f(py(Math.PI / 2))}" x2="${GX1}" y2="${f(py(Math.PI / 2))}" stroke="${SOFT}" stroke-width="1" stroke-dasharray="3 4"/>`;
  o += `<path d="${c(P0)}" fill="none" stroke="${CORAL}" stroke-width="3" stroke-linejoin="round"/><path d="${c(P1)}" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"/>`;
  o += text(GX0 - 6, py(Math.PI / 2) + 4, 'π/2', 11, SOFT, 'end');
  o += text(px(0.30), py(2.45), ['f', { sub: '1' }, ' crosses π/2 once'], 12.5, DEEP, 'start', 'bold');
  o += text(px(0.52), py(0.42), ['f', { sub: '0' }, ' = 2 arctan y'], 12.5, CORAL, 'start', 'bold');
  o += text(GX0, 386, 'centre', 10.5, SOFT); o += text(GX1, 386, 'light cone', 10.5, SOFT, 'end');
  return o;
}
function render() {
  let o = scene();
  o += text(40, 60, 'A wave on a knife edge', 29, INK, 'start', 'bold');
  ['Two ways for a wave map to collapse,', 'and the surface of starting states that', 'separates one fate from the other.'].forEach((l, i) => { o += text(40, 92 + 21 * i, l, 16, INK); });
  o += text(40, 164, 'Local theorem, computer-assisted proof.', 12.5, SOFT);
  o += text(40, 181, 'Unrefereed; not peer reviewed.', 12.5, SOFT);
  o += text(40, 226, 'THE TWO COLLAPSE PROFILES', 11, SOFT, 'start', 'bold');
  return o + plot() + labels();
}
function checkLabels() {
  const box = (t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size }; };
  const B = TEXTS.map(box);
  for (const b of B) if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the image: ' + b.s);
  B.forEach((a, i) => B.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Daylight banner titled: A wave on a knife edge. Text: two ways for a wave map to collapse, and the surface of starting states that separates one fate from the other; local theorem, computer-assisted proof; unrefereed, not peer reviewed. Right, a schematic of the flow in rescaled variables: a curved golden sheet, the dividing surface, stands between two sides. Four paths inside the sheet run into a white point on it, labelled f1, the unstable collapse profile: data on the surface collapse with the unstable profile f1. Red paths that start just to the right of the sheet pass near f1 and then run to a red point, labelled f0: on this side there is an earlier collapse, with the stable profile f0. Green paths that start just to the left of the sheet pass near f1 and leave to the left: on this side there is no collapse at the point where f1 would have become singular. Bottom left, a graph of the two collapse profiles from the centre to the light cone, computed from their differential equation: f0 = 2 arctan y rises steadily to pi/2; f1 rises steeply near the centre, crosses pi/2 once and returns to pi/2 at the light cone.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">WAVE MAPS · SELF-SIMILAR COLLAPSE</div>
  <svg viewBox="470 10 720 380" style="width:100%;height:250px;border-radius:14px" aria-label="A golden dividing surface between green paths that leave on one side and red paths that run to a point on the other.">${scene()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
