'use strict';
// Banner for kelvin-stuart-vortex-rows-instability-complete-proofs.
// "This image helps the reader understand" what the explicit negative direction is and why it settles the pairing
// question: over two periods of a Kelvin-Stuart flow (true geometry, eps = 0.5) it shows the cat's-eye streamlines,
// the translation mode tau_eps = sin x/(cosh y + eps cos x) of the cores with opposite signs in neighbouring cells
// (the Bloch phase at alpha = 1/2), which vanishes on the saddle lines where the sign switches, and, in an inset, the
// bound pi - 4K_eps < -pi of Theorem 1.4(a) for every eps, rising from -7.27 at eps = 0 to -pi as eps -> 1.
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), following
// the 24 Dec research modules (stokes-waves-unstable-at-every-finite-depth-art.js).
// Source: paper/kelvin-stuart.tex, (1.1)-(1.2) (psi_eps, C_eps), Theorem 1.4 and (1.5) (p_eps = e^{-ix/2}(tau + G_*)),
// the paragraph after Theorem 1.4 (translation mode, kink on x = 0, the harmonic term that relaxes it), Proposition 4.1 (eps -> 1).
// check() verifies the numbers and identities behind every element of the drawing.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', MODE = '#f0c674';
const colors = [PROVED, MODE, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const PI = Math.PI;

// The flow, as in the paper: C_eps = cosh y + eps cos x, psi_eps = ln(C_eps / sqrt(1 - eps^2)).
const EPS = 0.5;
const C = (x, y, e = EPS) => Math.cosh(y) + e * Math.cos(x);
const psi = (x, y, e = EPS) => Math.log(C(x, y, e) / Math.sqrt(1 - e * e));
const tau = (x, y, e = EPS) => Math.sin(x) / C(x, y, e);
const Gs = (x, y) => Math.cos(x / 2) / (Math.sin(x / 2) + Math.cosh(y / 2));
const K = (e) => 2 * PI / (1 + e + Math.sqrt(2 * (1 + e)));
const BOUND = (e) => PI - 4 * K(e);  // Theorem 1.4(a): Q_{eps,1/2}[p_eps] <= pi - 4K_eps < -pi
const SEP = 1 + EPS;                  // level of C through the saddle points (2 pi j, 0)
const EYES = [0.25, 0.5, 0.75].map((t) => 1 - EPS + 2 * EPS * t);  // closed streamlines inside the eyes
const OPEN = [SEP + 0.5, SEP + 1.3];  // open streamlines outside the eyes

// Streamline box, true geometry: x in [0, 4 pi], equal scales.
const BX = 604, SC = 45, BY = 147, YMAX = 1.95;
const X = (x) => BX + SC * x, Y = (y) => BY - SC * y;
// Inset of the bound, eps in [0, 1].
const IX0 = 958, IX1 = 1172, IY0 = 296, IS = 10.5;
const IXe = (e) => IX0 + (IX1 - IX0) * e, IYq = (q) => IY0 - IS * q;

function check() {
  if (!(EPS > 0 && EPS < 1)) throw new Error('eps');
  // tau is the x-translation mode of the cores: tau = -(1/eps) d psi/dx (central differences)
  for (const [x, y] of [[0.7, 0.3], [2.1, -1.2], [4.0, 0.9], [5.5, 1.7]]) {
    const h = 1e-5, d = (psi(x + h, y) - psi(x - h, y)) / (2 * h);
    if (Math.abs(tau(x, y) + d / EPS) > 1e-6) throw new Error('translation mode');
  }
  // tau vanishes on the saddle lines; G_* is sech(y/2) at x = 0 and -sech(y/2) at x = 2 pi, so the direction, with
  // the opposite sign in the next cell, is continuous across the saddle line
  for (const y of [-1.5, -0.4, 0, 0.8, 1.9]) {
    if (Math.abs(tau(0, y)) > 1e-15 || Math.abs(tau(2 * PI, y)) > 1e-12) throw new Error('tau on the saddle lines');
    if (Math.abs(Gs(0, y) - 1 / Math.cosh(y / 2)) > 1e-12 || Math.abs(Gs(2 * PI, y) + 1 / Math.cosh(y / 2)) > 1e-12) throw new Error('G_* on x = 0, 2 pi');
  }
  // saddles and cores: C = 1 + eps at (0, 0) and (2 pi, 0), C = 1 - eps at the cores (pi, 0), (3 pi, 0)
  if (Math.abs(C(0, 0) - SEP) > 1e-15 || Math.abs(C(2 * PI, 0) - SEP) > 1e-12 || Math.abs(C(PI, 0) - (1 - EPS)) > 1e-12) throw new Error('levels');
  if (!(EYES.every((c) => c > 1 - EPS && c < SEP) && OPEN.every((c) => c > SEP))) throw new Error('streamline levels');
  // every drawn streamline stays inside the box: the highest point of each is at x = pi
  if (!(Math.acosh(Math.max(...OPEN) + EPS) < YMAX)) throw new Error('box height');
  // Theorem 1.4(a) bound: -7.27 at eps = 0, increasing, below -pi for every eps < 1, -pi in the limit eps -> 1
  if (BOUND(0).toFixed(2) !== '-7.27') throw new Error('label -7.27');
  let prev = -Infinity;
  for (let i = 0; i < 1000; i++) {
    const e = i / 1000, b = BOUND(e);
    if (!(b < -PI && b > prev)) throw new Error('bound at eps = ' + e);
    prev = b;
  }
  if (Math.abs(BOUND(1) + PI) > 1e-12) throw new Error('limit -pi');
  // Proposition 4.1(c): tau_1 + G_* = 2 cos(x/2) cosh(y/2)/(cosh y + cos x) = Re sec(z/2)
  for (const [x, y] of [[0.4, 0.2], [1.3, -0.7], [2.2, 1.1], [5.1, 0.6]]) {
    const lhs = tau(x, y, 1) + Gs(x, y), mid = 2 * Math.cos(x / 2) * Math.cosh(y / 2) / (Math.cosh(y) + Math.cos(x));
    const re = Math.cos(x / 2) * Math.cosh(y / 2), im = -Math.sin(x / 2) * Math.sinh(y / 2);
    if (Math.abs(lhs - mid) > 1e-12 || Math.abs(mid - re / (re * re + im * im)) > 1e-12) throw new Error('point-vortex limit');
  }
  // the inset keeps the curve visibly below the line -pi except near eps = 1
  if (!(IYq(BOUND(0.8)) > IYq(-PI) + 4 && IYq(BOUND(0)) < IYq(-8) && X(4 * PI) < W - 20)) throw new Error('inset scale');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings, [s] for a subscript s, or [s, '^'] for a superscript s; an optional third entry sets
// the relative size (default 0.7), so that the asterisk of G_* stays legible.
function formula(x, y, parts, size, color, col = 'R', anchor = 'start', weight = 'normal') {
  let body = '', n = 0;
  for (const p of parts) {
    if (typeof p === 'string') { body += esc(p); n += plainLen(p); continue; }
    const d = p[1] === '^' ? -0.38 : 0.3, sc = p[2] || 0.7;
    body += `<tspan dy="${f(size * d)}" font-size="${f(size * sc)}">${esc(p[0])}</tspan><tspan dy="${f(-size * d)}">\u200b</tspan>`;
    n += sc * p[0].length;
  }
  TEXTS.push({ x: +x, y: +y, n, size, anchor, weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}
const TAU = ['τ', ['ε']], GSTAR = ['G', ['∗', '_', 1.05]], PSI = ['ψ', ['ε']];

// y(x) on the streamline C = c (upper branch), where defined
const branch = (c, x) => Math.acosh(Math.max(1, c - EPS * Math.cos(x)));
const path = (pts) => 'M ' + pts.map(([x, y]) => `${f(X(x))} ${f(Y(y))}`).join(' L ');
function streamlines() {
  let o = '';
  const N = 240;
  for (const c of OPEN) for (const s of [1, -1]) {
    const pts = []; for (let i = 0; i <= N; i++) { const x = 4 * PI * i / N; pts.push([x, s * branch(c, x)]); }
    o += `<path d="${path(pts)}" fill="none" stroke="${faint}" stroke-width="1.1" stroke-opacity="0.75"/>`;
  }
  for (const s of [1, -1]) {  // the separatrix through the saddle points
    const pts = []; for (let i = 0; i <= 2 * N; i++) { const x = 4 * PI * i / (2 * N); pts.push([x, s * branch(SEP, x)]); }
    o += `<path d="${path(pts)}" fill="none" stroke="${ink}" stroke-width="1.6" stroke-opacity="0.9"/>`;
  }
  for (const xc of [PI, 3 * PI]) for (const c of EYES) {  // closed streamlines around the cores
    const a = PI - Math.acos((c - 1) / EPS), up = [], lo = [];
    for (let i = 0; i <= 60; i++) { const x = xc - a * Math.cos(PI * i / 60); const y = branch(c, x); up.push([x, y]); lo.push([x, -y]); }
    o += `<path d="${path(up.concat(lo.reverse()))} Z" fill="none" stroke="${dim}" stroke-width="1.1" stroke-opacity="0.8"/>`;
  }
  return o;
}
function arrow(x0, x1, y, color) {  // horizontal arrow from x0 to x1 (pixels)
  const s = Math.sign(x1 - x0), xe = x1 - s * 9;
  return `<line x1="${f(x0)}" y1="${f(y)}" x2="${f(xe)}" y2="${f(y)}" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>` +
    `<path d="M ${f(xe)} ${f(y - 6.5)} L ${f(x1)} ${f(y)} L ${f(xe)} ${f(y + 6.5)} Z" fill="${color}"/>`;
}
function diagram() {
  let o = '';
  o += text(586, 34, 'THE EXPLICIT NEGATIVE DIRECTION AT α = 1/2 (THEOREM 1.4(a)), DRAWN AT ε = 0.5', 10.5, PROVED, 'start', 'bold', 'R');
  // the saddle lines, where tau vanishes and the sign of the mode switches
  for (const x of [0, 2 * PI, 4 * PI]) o += `<line x1="${f(X(x))}" y1="${f(Y(YMAX) + 4)}" x2="${f(X(x))}" y2="${f(Y(-YMAX))}" stroke="${MODE}" stroke-width="1.3" stroke-dasharray="4 4" stroke-opacity="0.75"/>`;
  o += streamlines();
  // cores and the opposite slides of neighbouring cores (the tau part, signs + and - in neighbouring cells)
  for (const xc of [PI, 3 * PI]) o += `<circle cx="${f(X(xc))}" cy="${f(Y(0))}" r="4.5" fill="${ink}"/>`;
  o += arrow(X(PI) + 8, X(PI) + 50, Y(0), MODE) + arrow(X(3 * PI) - 8, X(3 * PI) - 50, Y(0), MODE);
  o += formula(X(PI), 52, ['+'].concat(TAU, [': this core slides right']), 11.5, MODE, 'P', 'middle', 'bold');
  o += formula(X(3 * PI), 52, ['−'].concat(TAU, [': this core slides left']), 11.5, MODE, 'P', 'middle', 'bold');
  // x axis under the box
  [['0', 0], ['π', PI], ['2π', 2 * PI], ['3π', 3 * PI], ['4π', 4 * PI]].forEach(([s, x]) => { o += text(X(x), Y(-YMAX) + 14, s, 11.5, dim, 'middle', 'normal', 'P'); });
  o += formula(586, Y(-YMAX) + 31, ['Saddle lines (dashed): '].concat(TAU, [' = 0 there and its sign switches; the harmonic '], GSTAR, [' relaxes the kink.']), 11, ink, 'R');
  // footnotes
  const FN = [
    PSI.concat([' = ln[(cosh y + ε cos x)/√(1 − ε', ['2', '^'], ')], drawn at ε = 0.5.']),
    TAU.concat([' = sin x/(cosh y + ε cos x): the translation mode']),
    ['of the cores; '].concat(GSTAR, [': a harmonic term (Theorem 1.4(a)).']),
    ['The index theorem of Lin and Zeng turns a negative'],
    ['direction of the form into an exponentially growing mode.'],
    ['Theorem 1.4(b): for every α in (0, 1), Q &lt; −4πα(1 − α).']];
  FN.forEach((p, i) => { o += formula(586, 290 + 16 * i, p, 10.5, faint, 'F'); });
  // inset: the bound of Theorem 1.4(a) for every eps
  o += formula(940, 282, ['Theorem 1.4(a): Q ≤ π − 4K', ['ε'], ' &lt; −π'], 11, PROVED, 'I', 'start', 'bold');
  o += `<line x1="${IX0}" y1="${IY0}" x2="${IX1}" y2="${IY0}" stroke="${dim}" stroke-width="1.2"/>`;
  o += `<line x1="${IX0}" y1="${IY0}" x2="${IX0}" y2="${f(IYq(-8))}" stroke="${dim}" stroke-width="1.2"/>`;
  o += `<line x1="${IX1}" y1="${IY0 - 4}" x2="${IX1}" y2="${IY0 + 4}" stroke="${dim}" stroke-width="1.2"/>`;
  o += `<line x1="${IX0}" y1="${f(IYq(-PI))}" x2="${IX1}" y2="${f(IYq(-PI))}" stroke="${faint}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  const pts = []; for (let i = 0; i <= 100; i++) { const e = Math.min(i / 100, 0.9999); pts.push(`${f(IXe(e))} ${f(IYq(BOUND(e)))}`); }
  o += `<path d="M ${pts.join(' L ')}" fill="none" stroke="${PROVED}" stroke-width="2.4"/>`;
  o += text(IX0 - 5, IY0 + 4, '0', 11, dim, 'end', 'normal', 'I');
  o += text(IX0 - 5, f(IYq(-PI) + 4), '−π', 11, dim, 'end', 'normal', 'I');
  o += text(IX0 - 5, f(IYq(BOUND(0)) + 4), BOUND(0).toFixed(2).replace('-', '−'), 11, PROVED, 'end', 'normal', 'I');
  o += text(IX1, IY0 - 7, '1', 10.5, dim, 'middle', 'normal', 'I');
  o += text(IX1 + 6, IY0 + 4, 'ε', 11.5, dim, 'start', 'normal', 'I');
  o += text(IX1 - 2, 360, '→ −π as ε → 1', 11, dim, 'end', 'normal', 'I');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], P: [BX - 20, W - 8], F: [580, 905], I: [915, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // the two cell labels must not touch, the box must clear the labels above and below it, and the footnotes must
  // clear the inset
  const half = (n) => n * 11.5 * 0.58 / 2;
  if (X(PI) + half(25) + 6 > X(3 * PI) - half(24)) throw new Error('cell labels overlap');
  if (!(Y(YMAX) > 52 + 4 && 52 - 11.5 > 34 + 0.3 * 10.5 + 2)) throw new Error('box and labels');
  if (!(282 > Y(-YMAX) + 31 + 4 && 290 - 10.5 > Y(-YMAX) + 31 + 2)) throw new Error('rows below the box');
}

function render() {
  let s = '';
  s += text(40, 70, 'Sliding cores, twisted phase:', 30, ink, 'start', 'bold');
  s += text(40, 106, 'every vortex row is unstable', 30, ink, 'start', 'bold');
  // plain English of the publication brief, without its dashes
  const body = ['Kelvin–Stuart flows model a row of co-rotating vortices. A',
    'published proof that every such row is unstable to pairing',
    'and to modulation has gaps. An explicit perturbation, in which',
    'the cores slide sideways with a phase twist along the saddle',
    'line, completes the proof for every row, with no computation.',
    'As the cores shrink to points, it tends to the classical',
    'pairing mode of a row of point vortices.'];
  body.forEach((l, i) => { s += text(40, 146 + 20 * i, l, 15, ink); });
  const caveat = ['The gaps do not show that any theorem of Liao, Lin and Zhu is false; their',
    'two instability theorems are true. Linear instability only; uses one cited',
    'index theorem (Lin and Zeng, 2022). Gap A is shown by a ball-arithmetic',
    'certificate. AI-assisted; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 332 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the instability of Kelvin-Stuart vortex rows. Headline: Sliding cores, twisted phase: every vortex row is unstable. Text: Kelvin-Stuart flows model a row of co-rotating vortices; a published proof that every such row is unstable to pairing and to modulation has gaps; an explicit perturbation, in which the cores slide sideways with a phase twist along the saddle line, completes the proof for every row, with no computation; as the cores shrink to points, it tends to the classical pairing mode of a row of point vortices. A note says that the gaps do not show that any theorem of Liao, Lin and Zhu is false and that their two instability theorems are true, that the result is linear instability only, that it uses one cited index theorem (Lin and Zeng, 2022), that gap A is shown by a ball-arithmetic certificate, and that the work is AI-assisted and not peer reviewed. Right, under the heading the explicit negative direction at alpha = 1/2 (Theorem 1.4(a)), drawn at epsilon = 0.5, the cat\'s-eye streamlines of the flow over two periods, x from 0 to 4 pi, at true scale: closed streamlines around two cores at x = pi and 3 pi, the separatrix through the saddle points at x = 0, 2 pi and 4 pi, and open streamlines above and below. Dashed vertical lines mark the saddle lines. Gold arrows at the two cores point toward each other, labelled plus tau_epsilon: this core slides right, and minus tau_epsilon: this core slides left. A line below says that on the saddle lines tau_epsilon is 0 and its sign switches, and that the harmonic term G* relaxes the kink. Footnotes define psi_epsilon = ln[(cosh y + epsilon cos x)/sqrt(1 - epsilon^2)] and tau_epsilon = sin x/(cosh y + epsilon cos x), the translation mode of the cores, and G* as a harmonic term; they say that the index theorem of Lin and Zeng turns a negative direction of the form into an exponentially growing mode, and that by Theorem 1.4(b), for every alpha in (0, 1), the form is below -4 pi alpha (1 - alpha). An inset, headed Theorem 1.4(a): Q at most pi - 4K_epsilon, below -pi, plots this bound against epsilon from 0 to 1: it rises from -7.27 at epsilon = 0 toward a dashed line at -pi, which it reaches only as epsilon tends to 1.';

// Thumbnail hero: two cat's eyes with the cores sliding toward each other, short large labels (no small text).
const thumbnailHero = () => {
  check();
  const s = 40.7, x = (t) => 24 + s * t, y = (t) => 128 - s * t;
  const sep = (sg) => { const p = []; for (let i = 0; i <= 160; i++) { const t = 4 * PI * i / 160; p.push(`${f(x(t))} ${f(y(sg * branch(SEP, t)))}`); } return 'M ' + p.join(' L '); };
  let o = '';
  for (const t of [0, 2 * PI, 4 * PI]) o += `<line x1="${f(x(t))}" y1="44" x2="${f(x(t))}" y2="212" stroke="${MODE}" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.8"/>`;
  for (const sg of [1, -1]) o += `<path d="${sep(sg)}" fill="none" stroke="${ink}" stroke-width="2.6"/>`;
  for (const t of [PI, 3 * PI]) o += `<circle cx="${f(x(t))}" cy="${f(y(0))}" r="7" fill="${ink}"/>`;
  const ar = (a, b) => { const sg = Math.sign(b - a), e = b - sg * 14; return `<line x1="${f(a)}" y1="${f(y(0))}" x2="${f(e)}" y2="${f(y(0))}" stroke="${MODE}" stroke-width="6" stroke-linecap="round"/><path d="M ${f(e)} ${f(y(0) - 11)} L ${f(b)} ${f(y(0))} L ${f(e)} ${f(y(0) + 11)} Z" fill="${MODE}"/>`; };
  o += ar(x(PI) + 12, x(PI) + 70) + ar(x(3 * PI) - 12, x(3 * PI) - 70);
  o += `<text x="${f(x(PI))}" y="34" fill="${MODE}" font-family="${SANS}" font-size="26" font-weight="bold" text-anchor="middle">+</text>`;
  o += `<text x="${f(x(3 * PI))}" y="34" fill="${MODE}" font-family="${SANS}" font-size="26" font-weight="bold" text-anchor="middle">−</text>`;
  o += `<text x="536" y="262" fill="${dim}" font-family="${SANS}" font-size="24" text-anchor="end">x →</text>`;
  return `<div class="eq-label">KELVIN–STUART VORTEX ROWS</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="Cat's-eye streamlines of a Kelvin–Stuart vortex row over two periods, with arrows showing neighbouring cores sliding toward each other: the explicit negative direction that completes the proof of instability to pairing.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">every vortex row is unstable</div>
  <div class="note">complete proofs · linear instability · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
