'use strict';
// Banner for nelder-mead-converges-in-the-plane (DOI 10.5281/zenodo.25503877).
// "This image helps the reader understand" how one Nelder-Mead step moves a triangle (the trial points r, e, o, i on the line
// through the worst vertex C and the midpoint D of A and B), and why the proof is hard: two reflections translate the triangle
// by d = A - C, so a flat triangle can roll along a level curve for any number of steps. The paper rules out stalling there.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules).
// Source: Figure 1 of the paper, panels (a) and (b), with the coordinates A(0,0), B(2.6,0.4), C(1,2) of its TikZ source; Table 6
// (branching nodes 87,841 and 87,870). Panel (b) is schematic, as in the paper; the reflections in it are computed. check()
// verifies the trial-point formulas, the translation identity and the counts' role as labels only.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const TRI = '#6cc3c0', MOVE = '#e8a26a', CURVE = '#f0c987';
const colors = [TRI, MOVE, CURVE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const NODES = [87841, 87870];   // Table 6: verify.py, gram.py

const add = (p, q, s = 1) => [p[0] + s * q[0], p[1] + s * q[1]];
const mix = (p, a, q, b) => [a * p[0] + b * q[0], a * p[1] + b * q[1]];
const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-9;
// Figure 1(a)
const A = [0, 0], B = [2.6, 0.4], C = [1, 2];
const D = mix(A, 0.5, B, 0.5);
const T = { r: mix(D, 2, C, -1), e: mix(D, 3, C, -2), o: mix(D, 1.5, C, -0.5), i: mix(D, 0.5, C, 0.5) };
// Figure 1(b): a flat triangle; step of type X: the reflected point r = A + B - C becomes the best vertex, so (A,B,C) -> (r,A,B)
const stepX = ([a, b, c]) => [add(add(a, b), c, -1), a, b];
const FLAT = [[0.74, 0.02], [0.42, 0.33], [0, 0]];

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  // reflection, expansion, outside and inside contraction with coefficients 1, 2, 1/2, 1/2 from the midpoint D
  for (const [k, c] of [['r', 1], ['e', 2], ['o', 0.5], ['i', -0.5]]) if (!near(T[k], add(D, add(D, C, -1), c))) throw new Error('trial point ' + k);
  // two reflections of type X translate all three vertices by d = A - C
  const t2 = stepX(stepX(FLAT)), d = add(FLAT[0], FLAT[2], -1);
  FLAT.forEach((p, k) => { if (!near(t2[k], add(p, d))) throw new Error('two reflections are not a translation by A - C'); });
  if (NODES[0] !== 87841 || NODES[1] !== 87870) throw new Error('Table 6');
  return true;
}

const poly = (pts, map, stroke, fillOp, w, dash = '') => `<path d="${pts.map((p, k) => (k ? 'L' : 'M') + map(p).map(f).join(' ')).join(' ')} Z" fill="${stroke}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${f(w)}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const dot = ([x, y], r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`;

// ---- panel (a): the trial points of one step ----
const PA = ([x, y]) => [598 + 46 * x, 172 - 46 * y];
function moves(w = 1) {
  const [c, e] = [PA(C), PA(T.e)];
  let o = poly([A, B, C], PA, TRI, 0.16, 2.2 * w);
  o += `<line x1="${f(c[0])}" y1="${f(c[1])}" x2="${f(e[0])}" y2="${f(e[1])}" stroke="${dim}" stroke-width="${f(1.3 * w)}" stroke-dasharray="5 4"/>`;
  for (const p of [A, B, C]) o += dot(PA(p), f(4 * w), TRI);
  o += dot(PA(D), f(3 * w), dim);
  for (const k of ['r', 'e', 'o', 'i']) o += dot(PA(T[k]), f(4 * w), MOVE);
  return o;
}
function panelA() {
  let o = text(568, 34, 'One step: the worst corner C moves', 13, ink, 'start', 'bold');
  o += moves();
  const at = (p, dx, dy, s, c, anc = 'start', wt = 'bold', sz = 13) => { const [x, y] = PA(p); return text(f(x + dx), f(y + dy), s, sz, c, anc, wt); };
  o += at(A, -9, 5, 'A', TRI, 'end') + at(B, 9, 5, 'B', TRI) + at(C, 0, -10, 'C', TRI, 'middle');
  o += at(D, -7, 17, 'D', dim, 'end');
  o += at(T.r, 11, 5, 'r', MOVE) + at(T.r, 24, 5, 'reflect', dim, 'start', 'normal', 12);
  o += at(T.e, 11, 5, 'e', MOVE) + at(T.e, 24, 5, 'expand', dim, 'start', 'normal', 12);
  o += at(T.o, 11, 6, 'o', MOVE) + at(T.o, 24, 6, 'contract outside', dim, 'start', 'normal', 12);
  { const [x, y] = PA(T.i); o += `<line x1="${f(x + 6)}" y1="${f(y - 1)}" x2="${f(x + 42)}" y2="${f(y - 10)}" stroke="${dim}" stroke-width="1" stroke-opacity="0.7"/>`; }
  o += at(T.i, 46, -8, 'i', MOVE) + at(T.i, 56, -8, 'contract inside', dim, 'start', 'normal', 12);
  o += text(568, 372, 'D is the midpoint of A and B', 11.5, dim);
  return o;
}

// ---- panel (b): two reflections = one translation; a flat triangle rolls along a level curve ----
const PB = ([x, y]) => [886 + 74 * x, 146 - 74 * y];
function roll(w = 1, n = 4) {
  let o = `<path d="M868 118 Q 1022 78 1184 124" fill="none" stroke="${CURVE}" stroke-width="${f(2 * w)}"/>`, t = FLAT;
  for (let k = 0; k < n; k++) {
    if (k) t = stepX(stepX(t));
    if (k < n - 1) o += poly(stepX(t), PB, MOVE, 0, 1.1 * w, '3 3');
    o += poly(t, PB, TRI, 0.28, 2 * w);
  }
  return o;
}
function panelB() {
  let o = text(868, 34, 'The hard case: a flat triangle can roll', 13, ink, 'start', 'bold');
  o += text(868, 51, 'along a level curve for any number of steps', 13, ink, 'start', 'bold');
  o += text(1184, 88, 'level curve f = ℓ', 11.5, CURVE, 'end');
  o += roll();
  const c = PB(FLAT[2]), a = PB(FLAT[0]), y = 22;
  o += `<line x1="${f(c[0])}" y1="${f(c[1] + y)}" x2="${f(a[0] - 7)}" y2="${f(a[1] + y + 0.9)}" stroke="${ink}" stroke-width="2"/>`;
  const u = [a[0] - c[0], a[1] - c[1]], L = Math.hypot(...u), e = [u[0] / L, u[1] / L], tip = [a[0], a[1] + y];
  o += `<path d="M${f(tip[0])} ${f(tip[1])} L${f(tip[0] - 9 * e[0] - 4 * e[1])} ${f(tip[1] - 9 * e[1] + 4 * e[0])} L${f(tip[0] - 9 * e[0] + 4 * e[1])} ${f(tip[1] - 9 * e[1] - 4 * e[0])} Z" fill="${ink}"/>`;
  o += text(f((a[0] + c[0]) / 2), f(c[1] + y + 16), 'd = A − C', 12.5, ink, 'middle', 'bold');
  o += text(960, 178, 'two reflections = one translation', 12.5, MOVE, 'start', 'bold');
  o += text(960, 195, 'dashed: after the first reflection', 11.5, dim);
  o += `<rect x="868" y="232" width="316" height="106" rx="8" fill="none" stroke="${dim}" stroke-opacity="0.45" stroke-width="1.2"/>`;
  o += text(884, 257, 'Could it roll and stall above the bottom?', 13, ink, 'start', 'bold');
  o += text(884, 278, 'No. Every branch of the limiting system closes,', 12.5, ink);
  o += text(884, 296, 'in two exact integer programs', 12.5, ink);
  o += text(884, 320, '87,841 and 87,870 branching nodes', 12.5, TRI, 'start', 'bold');
  o += text(868, 372, 'schematic (paper, Figure 1)', 11.5, dim);
  return o;
}

function checkLabels() {
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 545 ? [8, 545] : t.x < 860 ? [555, 860] : [862, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'The triangle', 27, ink, 'start', 'bold');
  s += text(40, 106, 'finds the bottom', 27, ink, 'start', 'bold');
  s += text(40, 150, 'The Nelder–Mead method looks for the lowest point of a', 15, ink);
  s += text(40, 171, 'function by moving a triangle. In 1998 McKinnon showed', 15, ink);
  s += text(40, 192, 'smooth bowls on which it stops short. This paper proves', 15, ink);
  s += text(40, 213, 'that in two dimensions the standard method does reach', 15, ink);
  s += text(40, 234, 'the bottom of every smooth bowl that curves upwards in', 15, ink);
  s += text(40, 255, 'every direction, except possibly at the bottom itself.', 15, ink);
  s += text(40, 306, 'Exact arithmetic, two variables and the standard rules only; no speed', 12, dim);
  s += text(40, 322, 'guarantee. Computer-assisted; AI-assisted; not formalised in a proof', 12, dim);
  s += text(40, 338, 'assistant; not peer reviewed.', 12, dim);
  s += panelA();
  s += panelB();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = "Banner for a paper proving that the standard Nelder–Mead method converges to the minimizer in two dimensions. Headline: The triangle finds the bottom. Text: the Nelder–Mead method looks for the lowest point of a function by moving a triangle; in 1998 McKinnon showed smooth bowls on which it stops short; this paper proves that in two dimensions the standard method does reach the bottom of every smooth bowl that curves upwards in every direction, except possibly at the bottom itself. A note says the result covers exact arithmetic, two variables and the standard rules only, gives no speed guarantee, and is computer-assisted, AI-assisted, not formalised in a proof assistant and not peer reviewed. On the right, a teal triangle A, B, C with D the midpoint of A and B, and four orange trial points on the dashed line through C and D: inside contraction i, outside contraction o, reflection r and expansion e. Beside it, a strip of identical flat triangles moves below a gold level curve, each shifted by the arrow d = A − C, labelled two reflections = one translation, with the intermediate reflected triangles dashed. A box asks whether the triangle could roll and stall above the bottom and answers no: every branch of the limiting system closes in two exact integer programs, with 87,841 and 87,870 branching nodes.";

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">NELDER–MEAD · TWO VARIABLES</div>
  <svg viewBox="570 60 200 280" style="width:100%;height:200px" aria-label="A triangle with the four trial points of one Nelder–Mead step on the line through its worst corner."><rect x="570" y="60" width="200" height="280" fill="${GROUND}"/>${moves(1.4)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">reaches the minimizer</div>
  <div class="note">exact arithmetic · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
