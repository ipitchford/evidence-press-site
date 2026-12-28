'use strict';
// Banner for larson-penston-collapse-without-symmetry.
// "This image helps the reader understand" how many exact conditions small data must satisfy (Table 1 of the paper):
//   without vorticity 5 (bar); with vorticity 11 (bar 5, spin 3, skew vorticity gradient 3) to stay near the Larson-Penston
//   collapse, and 16 (these and the symmetric vorticity gradient, 5) to stay near it and converge to it.
// Every filled tile is one condition, a balance over the whole starting state; it does not say that the sketched flow is absent
// at the start. For 11 the drift must vanish in the limit only (Section 18.5); for 16 drift and twist vanish at the central particle
// at all times. The totals are checked against the tiles.
// Upper row: sketches of the four kinds of disturbance. Bar: polar quadrupole. Spin: axial dipole. Drift: skew vorticity
// gradient, a flow whose vortex lines are rings about an axis. Twist: symmetric vorticity gradient, axial quadrupole; the axisymmetric
// case is drawn, whose two halves turn in opposite senses. "Drift" and "twist" are names for this picture and the page.
// Lower left: three moments of the self-similar collapse. Size is proportional to T - t, central density to (T - t)^-2.
// Shading: the Larson-Penston density q(r), integrated here from the profile equations (Section 2.2) with the constants of
// Proposition 2.1, and faded out at the rim. check() tests it at the sonic radius.
// Source: lp4.tex, Section 1.2, Table 1; Theorems 1.3, 1.6, 1.7; Table 2; Proposition 2.1.
const INK = '#fbf6ea', SOFT = '#b9cfd1', BAR = '#ffc45c', SPIN = '#ff8f78', DRIFT = '#c9a7ff', TWIST = '#74dcc4';
const colors = ['#ffc45c', '#74dcc4'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// --- density profile ----------------------------------------------------------------------------------------------------
const RS = 2.341117280580046, Q0 = 1.665816104938494, UI = -3.278009732574893, QI = 8.853543537408773;
function rk(F, x, y, x1, n) {
  const h = (x1 - x) / n, out = [[x, ...y]], add = (a, b, c) => a.map((v, i) => v + c * b[i]);
  for (let i = 0; i < n; i++) {
    const k1 = F(x, y), k2 = F(x + h / 2, add(y, k1, h / 2)), k3 = F(x + h / 2, add(y, k2, h / 2)), k4 = F(x + h, add(y, k3, h));
    y = y.map((v, j) => v + h * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]) / 6); x += h; out.push([x, ...y]);
  }
  return out;
}
const inner = (r, [w, q]) => { const dw = (1 - 2 * w / r + q * w * w - w * w) / (1 - w * w); return [dw, q * w * (1 - dw - q)]; };
const outer = (x, [U, Q]) => { const A = 1 + x * U, dU = A * (Q * A - 2) / (A * A - x * x); return [dU, -x * Q * dU / A]; };
const IN = rk(inner, 1e-3, [1e-3 / 3, Q0], 2.0, 4000), OUT = rk(outer, 0, [UI, QI], 1 / 2.8, 4000);
const LOG = IN.filter((_, i) => i % 40 === 0).map(([r, , q]) => [r, Math.log(q)]).concat(OUT.filter((_, i) => i && i % 40 === 0).map(([x, , Q]) => [1 / x, Math.log(Q * x * x)]).reverse());
function dens(r) { // log-density interpolated; the gap around the sonic radius by the cubic through four neighbours
  if (r <= LOG[0][0]) return Q0;
  let i = LOG.findIndex((p) => p[0] >= r); i = Math.min(LOG.length - 3, Math.max(2, i));
  const P = [LOG[i - 2], LOG[i - 1], LOG[i], LOG[i + 1]];
  return Math.exp(P.reduce((s, p, a) => s + p[1] * P.reduce((t, q, b) => a === b ? t : t * (r - q[0]) / (p[0] - q[0]), 1), 0));
}

// --- the counts ---------------------------------------------------------------------------------------------------------
const KIND = [
  { n: 5, name: 'Bar', note: 'long or flat', c: BAR },
  { n: 3, name: 'Spin', note: 'core turns', c: SPIN },
  { n: 3, name: 'Drift', note: 'smoke ring', c: DRIFT },
  { n: 5, name: 'Twist', note: 'opposite halves', c: TWIST }];
const ROWS = [
  { label: 'No swirl: stays near the classic collapse, ends in it', on: [1, 0, 0, 0], total: 5 },
  { label: 'Swirl allowed: stays near it', on: [1, 1, 1, 0], total: 11 },
  { label: 'Swirl allowed: stays near it, ends in it', on: [1, 1, 1, 1], total: 16 }];
const PITCH = 28, GAP = 34, X0 = 462, TILE = 22;
const GX = []; KIND.reduce((x, k) => { GX.push(x); return x + k.n * PITCH + GAP; }, X0);
const CX = KIND.map((k, i) => GX[i] + (k.n * PITCH - (PITCH - TILE)) / 2);

function check() {
  for (const r of ROWS) if (r.on.reduce((s, v, i) => s + v * KIND[i].n, 0) !== r.total) throw new Error('count: ' + r.label);
  if (ROWS[2].total - ROWS[1].total !== 5) throw new Error('16 - 11 must be the five twist directions');
  if (Math.abs(dens(RS) / (2 / RS) - 1) > 3e-3) throw new Error('density at the sonic radius: ' + dens(RS) + ' expected ' + 2 / RS);
  for (let r = 0.1; r < 12; r += 0.1) if (!(dens(r) < dens(r - 0.1))) throw new Error('density must decrease at ' + r);
  return true;
}

// --- drawing ------------------------------------------------------------------------------------------------------------
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const RIM = 7; // radius of the drawn cloud in units of the similarity variable
function defs() {
  let s = ''; const e = dens(RIM) / Q0;
  for (let i = 0; i <= 14; i++) { const u = i / 14, a = Math.pow((dens(RIM * u) / Q0 - e) / (1 - e), 0.62); s += `<stop offset="${u.toFixed(3)}" stop-color="${u < 0.16 ? '#fff6dc' : u < 0.4 ? '#ffd79a' : '#f2a36b'}" stop-opacity="${Math.max(0, a).toFixed(3)}"/>`; }
  return `<defs><radialGradient id="lpCloud">${s}</radialGradient></defs>`;
}
const cloud = (x, y, rx, ry = rx, tilt = 0) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#lpCloud)"${tilt ? ` transform="rotate(${tilt} ${f(x)} ${f(y)})"` : ''}/>`;
const head = (x, y, a, c, s = 8) => { const q = (d, r) => `${f(x + r * Math.cos(a + d))} ${f(y + r * Math.sin(a + d))}`; return `<path d="M ${q(0, s * 0.7)} L ${q(2.5, s)} L ${q(-2.5, s)} Z" fill="${c}"/>`; };
// front half of a circle about the vertical axis, seen slightly from above; dir = 1 runs to the right
function turn(x, y, rx, ry, dir, c, wd = 2.6) {
  const a = 0.13 * Math.PI, p = (t) => [x - dir * rx * Math.cos(t), y + ry * Math.sin(t)], u = p(a), v = p(Math.PI - a), b = p(Math.PI - a - 0.12);
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="1.1" stroke-opacity="0.45" stroke-dasharray="3 4"/><path d="M ${f(u[0])} ${f(u[1])} A ${rx} ${ry} 0 0 ${dir > 0 ? 0 : 1} ${f(v[0])} ${f(v[1])}" fill="none" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>` + head(v[0], v[1], Math.atan2(v[1] - b[1], v[0] - b[0]), c);
}
const CY = 70;
function sketches() {
  let o = cloud(CX[0], CY, 78, 40, -18);
  o += `<line x1="${f(CX[0] - 58)}" y1="${f(CY + 18.8)}" x2="${f(CX[0] + 58)}" y2="${f(CY - 18.8)}" stroke="${BAR}" stroke-width="2.4"/>` + head(CX[0] + 62, CY - 20.1, -0.314, BAR) + head(CX[0] - 62, CY + 20.1, Math.PI - 0.314, BAR);
  for (const i of [1, 2, 3]) o += cloud(CX[i], CY, 56);
  const axis = (i) => `<line x1="${f(CX[i])}" y1="${CY - 52}" x2="${f(CX[i])}" y2="${CY + 48}" stroke="${KIND[i].c}" stroke-width="1.2" stroke-opacity="0.6" stroke-dasharray="2 4"/>`;
  o += axis(1) + turn(CX[1], CY, 36, 12, 1, SPIN);
  // drift: up along the axis, back down outside, on both sides
  for (const d of [-1, 1]) o += `<ellipse cx="${f(CX[2] + d * 20)}" cy="${CY}" rx="14" ry="26" fill="none" stroke="${DRIFT}" stroke-width="2.2"/>` + head(CX[2] + d * 34, CY + 3, Math.PI / 2, DRIFT, 7) + head(CX[2] + d * 6, CY - 3, -Math.PI / 2, DRIFT, 7);
  o += axis(3) + turn(CX[3], CY - 19, 32, 10, 1, TWIST) + turn(CX[3], CY + 19, 32, 10, -1, TWIST);
  KIND.forEach((k, i) => { o += text(CX[i], 144, k.name, 22, k.c, 'middle', 'bold') + text(CX[i], 163, k.note, 17, INK, 'middle'); });
  return o;
}
function counts() {
  let o = '';
  ROWS.forEach((r, j) => {
    const y = 203 + 62 * j, t = y + 9;
    o += text(X0, y, r.label, 18, INK, 'start', 'bold');
    KIND.forEach((k, i) => {
      if (!r.on[i] && j === 0) return;
      for (let m = 0; m < k.n; m++) o += `<rect x="${GX[i] + m * PITCH}" y="${t}" width="${TILE}" height="${TILE}" rx="5" ${r.on[i] ? `fill="${k.c}"` : `fill="none" stroke="${k.c}" stroke-width="1.6" stroke-dasharray="3 3"`}/>`;
    });
    if (j === 0) o += text(GX[1], t + 17, 'none of these can occur', 17, SOFT);
    if (j === 1) o += text(GX[2], y, 'must fade out', 17, DRIFT) + text(GX[3], y, 'the twist is free', 17, TWIST);
    o += text(1160, t + 24, String(r.total), 54, INK, 'end', 'bold');
  });
  return o + text(1160, 385, '1 tile = 1 balance of the whole start. Sketches only.', 17, SOFT, 'end');
}
function collapse() {
  const y = 290, S = [[102, 62], [214, 31], [278, 15.5]];
  let o = '';
  for (const [x, R] of S) o += cloud(x, y, R);
  o += `<circle cx="214" cy="${y}" r="8" fill="#fff6dc" fill-opacity="0.35"/><circle cx="278" cy="${y}" r="6" fill="#fff6dc" fill-opacity="0.75"/>`;
  o += `<line x1="310" y1="${y}" x2="376" y2="${y}" stroke="${SOFT}" stroke-width="2"/>` + head(380, y, 0, SOFT, 9) + text(343, y - 11, 'time', 17, SOFT, 'middle');
  return o + text(40, 385, 'The classic collapse keeps its shape', 17, SOFT);
}
function render() {
  let o = defs();
  o += `<line x1="438" y1="34" x2="438" y2="370" stroke="${SOFT}" stroke-opacity="0.3" stroke-width="1"/>`;
  o += text(40, 52, 'How many things must', 33, INK, 'start', 'bold') + text(40, 89, 'be exactly right', 33, INK, 'start', 'bold');
  ['for a cloud that is not quite round', 'to collapse in the classic way?'].forEach((l, i) => { o += text(40, 119 + 24 * i, l, 20, INK); });
  ['Small disturbances, idealised gas.', 'Computer-assisted, not peer reviewed.'].forEach((l, i) => { o += text(40, 174 + 21 * i, l, 17, SOFT); });
  return o + collapse() + sketches() + counts();
}
function checkLabels() {
  const B = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of B) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the image: ' + b.s);
  B.forEach((a, i) => B.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: How many things must be exactly right for a cloud that is not quite round to collapse in the classic way? Small disturbances, idealised gas; computer-assisted, not peer reviewed. Lower left, three moments of the classic Larson–Penston collapse, which keeps its shape: a round cloud, each time half as wide and four times as dense at the centre. Upper right, four sketches of disturbances: bar, a ball turns long or flat; spin, the core turns; drift, a flow like a smoke ring; twist, the two halves turn in opposite senses. Below them, one tile for each exact condition, which is a balance of the whole starting state. First row, no swirl, the cloud stays near the classic collapse and ends in it: five bar tiles, total 5. Second row, swirl allowed, the cloud stays near it: five bar, three spin and three drift tiles, total 11. The drift may be present at the start but must fade out in the end. The five twist tiles are only outlined, because the twist is free and the cloud may end in a twisted relative. Third row, swirl allowed, the cloud stays near the classic collapse and ends in it: five, three, three and five tiles, total 16. The drawings are sketches, not simulations.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">GAS CLOUDS · GRAVITATIONAL COLLAPSE</div>
  <svg viewBox="440 14 750 368" style="width:100%;height:250px;border-radius:14px" aria-label="Four sketches of disturbances of a round cloud, and three rows of tiles with the totals 5, 11 and 16.">${defs()}${sketches()}${counts()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
