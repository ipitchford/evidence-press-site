'use strict';
// Banner for kelvin-stuart-magnetic-islands.
// "This image helps the reader understand" what a chain of magnetic islands is, what one span of m islands is, and how
// the flat sheet differs: the field lines of the Kelvin-Stuart islands at eps = 0.6, drawn to scale over one span of
// m = 3 islands (x in [0, 6 pi], from one X-point to the next X-point but two), with the O-points, the X-points and the
// separatrix; below them the Harris sheet (eps = 0), whose straight field lines reverse across the null line y = 0,
// where ideal MHD freezes the flux.
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), following
// the 24 Dec research modules (kelvin-stuart-vortex-rows-instability-complete-proofs-art.js, couette-threshold-
// rayleigh-claim-proved-art.js): the same module structure, text helpers, column checks and colours (teal for the
// header and for what is stable, gold for the span and its growing modes, grey for footnotes).
// Window: the publication brief proposed x in [-3 pi, 3 pi]. The O-points are at (pi + 2 pi k, 0), so that window cuts
// the two end islands in half; the same width 6 pi is drawn between X-points, so that three whole islands show.
// Source: paper/ks-mhd-islands.tex, Section 1 (phi_eps, the O-points (pi + 2 pi k, 0) and the X-points (2 pi k, 0), the
// Harris sheet phi_0 = ln cosh y, Theorem A, Corollary B, Theorem C), (F2) (B_eps = (sinh y, eps sin x)/C_eps) and the
// paragraph on flux freezing on the null line. check() verifies the formulas and numbers behind every element drawn.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', GOLD = '#f0c674';
const colors = [PROVED, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const PI = Math.PI;

// The islands, as in the paper: C_eps = cosh y + eps cos x, phi_eps = ln(C_eps / sqrt(1 - eps^2)).
const EPS = 0.6;   // then sqrt((1 + eps)/(1 - eps)) = 2: the separatrix is the level phi = ln 2, the O-points phi = -ln 2
const M = 3;       // one span of m = 3 islands: x in [0, 2 m pi]
const C = (x, y, e = EPS) => Math.cosh(y) + e * Math.cos(x);
const phi = (x, y, e = EPS) => Math.log(C(x, y, e) / Math.sqrt(1 - e * e));
const LN2 = Math.log(2), DPHI = LN2 / 2;                  // field lines at equal steps of phi (equal flux between them)
const levelC = (p) => Math.sqrt(1 - EPS * EPS) * Math.exp(p);  // the level of C on the line phi = p
const CLOSED = [-1, 0, 1].map((k) => levelC(k * DPHI));    // phi = -ln 2/2, 0, ln 2/2: closed lines inside the islands
const SEP = 1 + EPS;                                       // phi = ln 2: the separatrix through the X-points
const OPEN = [3, 4, 5, 6, 7].map((k) => levelC(k * DPHI)); // phi = 3 ln 2/2, ..., 7 ln 2/2: open lines outside
const XPTS = [0, 1, 2, 3].map((k) => 2 * PI * k), OPTS = [0, 1, 2].map((k) => PI + 2 * PI * k);
const YMAX = 3;
const HARRIS = [0.35, 0.7, 1.0];                           // the straight field lines y = +/- h drawn at eps = 0
const ALEN = 34;                                           // arrow length at |B| = 1 (|B_0| = tanh|y|)

// Island box, to scale: x in [0, 6 pi], |y| <= 3. Harris strip below it at the same vertical scale, |y| <= 1.
const BX = 626, SC = 28.6, BY = 152;
const X = (x) => BX + SC * x, Y = (y) => BY - SC * y;
const SX0 = 704, SX1 = 1040, SY = 299;
const Ys = (y) => SY - SC * y;
const BRACKET = 58, LEGEND = 256, FOOT = [344, 358, 372, 386];

function check() {
  if (!(EPS > 0 && EPS < 1)) throw new Error('eps');
  // the levels: separatrix phi = ln 2 through the X-points, O-points at phi = -ln 2 (at eps = 0.6)
  for (const x of XPTS) if (Math.abs(phi(x, 0) - LN2) > 1e-12 || Math.abs(C(x, 0) - SEP) > 1e-12) throw new Error('separatrix level');
  for (const x of OPTS) if (Math.abs(phi(x, 0) + LN2) > 1e-12) throw new Error('O-point level');
  if (!(CLOSED.every((c) => c > 1 - EPS && c < SEP) && OPEN.every((c) => c > SEP))) throw new Error('field-line levels');
  for (let i = 1; i < OPEN.length; i++) if (Math.abs(Math.log(OPEN[i] / OPEN[i - 1]) - DPHI) > 1e-12) throw new Error('equal flux steps');
  // X-points are saddles and O-points minima of phi (central differences: gradient 0, sign of the Hessian determinant)
  const h = 1e-4;
  const grad = (x, y) => [(phi(x + h, y) - phi(x - h, y)) / (2 * h), (phi(x, y + h) - phi(x, y - h)) / (2 * h)];
  const hess = (x, y) => {
    const fxx = (phi(x + h, y) - 2 * phi(x, y) + phi(x - h, y)) / (h * h), fyy = (phi(x, y + h) - 2 * phi(x, y) + phi(x, y - h)) / (h * h);
    const fxy = (phi(x + h, y + h) - phi(x + h, y - h) - phi(x - h, y + h) + phi(x - h, y - h)) / (4 * h * h);
    return fxx * fyy - fxy * fxy;
  };
  for (const x of XPTS) if (Math.hypot(...grad(x, 0)) > 1e-8 || !(hess(x, 0) < -0.1)) throw new Error('X-point');
  for (const x of OPTS) if (Math.hypot(...grad(x, 0)) > 1e-8 || !(hess(x, 0) > 0.1)) throw new Error('O-point');
  // the window holds one span of m islands: m O-points strictly inside, X-points at both ends, period 2 pi
  if (!(OPTS.length === M && XPTS.length === M + 1 && XPTS[0] === 0 && Math.abs(XPTS[M] - 2 * M * PI) < 1e-12)) throw new Error('span');
  for (const [x, y] of [[0.3, 0.4], [2.5, -1.1], [4.4, 2.2]]) if (Math.abs(phi(x + 2 * PI, y) - phi(x, y)) > 1e-12) throw new Error('period');
  // (F2): the field is B = grad-perp phi = (d_y phi, -d_x phi) = (sinh y, eps sin x)/C; the arrows above the chain
  // point in +x and those below in -x
  for (const [x, y] of [[0.7, 0.3], [2.1, -1.2], [4.0, 0.9], [5.5, 1.7]]) {
    const [px, py] = grad(x, y), c = C(x, y);
    if (Math.abs(py - Math.sinh(y) / c) > 1e-7 || Math.abs(-px - EPS * Math.sin(x) / c) > 1e-7) throw new Error('field (F2)');
  }
  // every drawn line stays inside |y| <= 3: the highest point of an open line is at cos x = -1
  if (!(Math.acosh(Math.max(...OPEN) + EPS) < YMAX)) throw new Error('box height');
  // eps = 0: phi_0 = ln cosh y does not depend on x (straight lines), B_0 = (tanh y, 0) vanishes on y = 0
  for (const [x, y] of [[0.4, 0.9], [3.3, -0.5]]) {
    if (Math.abs(phi(x, y, 0) - Math.log(Math.cosh(y))) > 1e-12 || Math.abs(phi(x + 1, y, 0) - phi(x, y, 0)) > 1e-12) throw new Error('Harris phi');
    const d = (phi(x, y + h, 0) - phi(x, y - h, 0)) / (2 * h);
    if (Math.abs(d - Math.tanh(y)) > 1e-7) throw new Error('Harris field');
  }
  if (Math.tanh(0) !== 0) throw new Error('null line');
  // drawing: the box and the strip fit between their label rows
  if (!(Y(YMAX) > BRACKET + 4 && Y(-YMAX) + 6 < LEGEND - 8 && Ys(1.0) > LEGEND + 10 && Ys(-1.0) + 6 < FOOT[0] - 9)) throw new Error('rows');
  if (!(X(2 * M * PI) < W - 20 && SX1 < 1046)) throw new Error('columns');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings, [s] for a subscript s, or [s, '^'] for a superscript s.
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
const PHI = ['φ', ['ε']];

// y(x) >= 0 on the field line C = c, where defined
const branch = (c, x) => Math.acosh(Math.max(1, c - EPS * Math.cos(x)));
const path = (pts) => 'M ' + pts.map(([x, y]) => `${f(X(x))} ${f(Y(y))}`).join(' L ');
function fieldLines() {
  let o = '';
  const N = 360, L = 2 * M * PI;
  for (const c of OPEN) for (const s of [1, -1]) {
    const pts = []; for (let i = 0; i <= N; i++) { const x = L * i / N; pts.push([x, s * branch(c, x)]); }
    o += `<path d="${path(pts)}" fill="none" stroke="${faint}" stroke-width="1.1" stroke-opacity="0.8"/>`;
  }
  for (const xc of OPTS) for (const c of CLOSED) {  // closed lines around each O-point
    const a = Math.acos((1 - c) / EPS), up = [], lo = [];
    for (let i = 0; i <= 64; i++) { const x = xc - a * Math.cos(PI * i / 64); const y = branch(c, x); up.push([x, y]); lo.push([x, -y]); }
    o += `<path d="${path(up.concat(lo.reverse()))} Z" fill="none" stroke="${dim}" stroke-width="1.1" stroke-opacity="0.85"/>`;
  }
  for (const s of [1, -1]) {  // the separatrix through the X-points
    const pts = []; for (let i = 0; i <= 2 * N; i++) { const x = L * i / (2 * N); pts.push([x, s * branch(SEP, x)]); }
    o += `<path d="${path(pts)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-opacity="0.95"/>`;
  }
  // field direction on the second open line: +x above the chain, -x below it (B_x = sinh y / C)
  for (const xc of OPTS) for (const s of [1, -1]) o += head(X(xc), Y(s * branch(OPEN[1], xc)), s, faint, 5);
  return o;
}
// arrowhead at (px, py) pointing in +x (s = 1) or -x (s = -1)
const head = (px, py, s, color, r) =>
  `<path d="M ${f(px + s * r)} ${f(py)} L ${f(px - s * r)} ${f(py - r * 0.8)} L ${f(px - s * r)} ${f(py + r * 0.8)} Z" fill="${color}"/>`;
function arrow(x0, len, y, s, color) {  // arrow of length len from x0 in the direction s
  const x1 = x0 + s * len, xe = x1 - s * 6;
  return `<line x1="${f(x0)}" y1="${f(y)}" x2="${f(xe)}" y2="${f(y)}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M ${f(xe)} ${f(y - 4.5)} L ${f(x1)} ${f(y)} L ${f(xe)} ${f(y + 4.5)} Z" fill="${color}"/>`;
}
function diagram() {
  let o = '';
  o += text(586, 30, 'FIELD LINES OF THE KELVIN–STUART MAGNETIC ISLANDS AT ε = 0.6, TO SCALE', 10.5, PROVED, 'start', 'bold', 'R');
  // one span: the bracket over x in [0, 6 pi] and the period lines at its ends
  const x0 = X(0), x1 = X(2 * M * PI);
  o += `<path d="M ${f(x0)} ${BRACKET + 5} L ${f(x0)} ${BRACKET} L ${f(x1)} ${BRACKET} L ${f(x1)} ${BRACKET + 5}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>`;
  for (const x of [x0, x1]) o += `<line x1="${f(x)}" y1="${BRACKET + 5}" x2="${f(x)}" y2="${f(Y(-YMAX))}" stroke="${GOLD}" stroke-width="1" stroke-dasharray="3 4" stroke-opacity="0.55"/>`;
  o += text(f((x0 + x1) / 2), BRACKET - 8, `one span of m = ${M} islands: at least m − 1 = ${M - 1} growing modes (Corollary B)`, 11.5, GOLD, 'middle', 'bold', 'P');
  o += fieldLines();
  for (const x of OPTS) o += `<circle cx="${f(X(x))}" cy="${f(Y(0))}" r="3.8" fill="${ink}"/>`;
  for (const x of XPTS) o += `<path d="M ${f(X(x) - 5)} ${f(Y(0) - 5)} L ${f(X(x) + 5)} ${f(Y(0) + 5)} M ${f(X(x) - 5)} ${f(Y(0) + 5)} L ${f(X(x) + 5)} ${f(Y(0) - 5)}" stroke="${GOLD}" stroke-width="2.2"/>`;
  // legend row
  const ly = LEGEND - 3.5;
  o += `<circle cx="632" cy="${ly}" r="3.5" fill="${ink}"/>` + text(640, LEGEND, 'O-point (island centre)', 10.5, dim, 'start', 'normal', 'P');
  o += `<path d="M 782 ${f(ly - 4)} L 790 ${f(ly + 4)} M 782 ${f(ly + 4)} L 790 ${f(ly - 4)}" stroke="${GOLD}" stroke-width="2"/>` + text(796, LEGEND, 'X-point', 10.5, dim, 'start', 'normal', 'P');
  o += `<line x1="852" y1="${ly}" x2="874" y2="${ly}" stroke="${ink}" stroke-width="1.8"/>` + text(880, LEGEND, 'separatrix', 10.5, dim, 'start', 'normal', 'P');
  o += head(966, ly, 1, faint, 5) + text(978, LEGEND, 'field direction', 10.5, dim, 'start', 'normal', 'P');
  // the Harris sheet: straight field lines y = +/- h, field (tanh y, 0), null line y = 0 dashed
  o += `<line x1="${SX0}" y1="${SY}" x2="${SX1}" y2="${SY}" stroke="${PROVED}" stroke-width="2" stroke-dasharray="6 4"/>`;
  for (const hh of HARRIS) for (const s of [1, -1]) {
    const y = Ys(s * hh);
    o += `<line x1="${SX0}" y1="${f(y)}" x2="${SX1}" y2="${f(y)}" stroke="${dim}" stroke-width="1.1" stroke-opacity="0.85"/>`;
    for (const xa of [742, 872, 1002]) o += arrow(xa - s * ALEN * Math.tanh(hh) / 2, ALEN * Math.tanh(hh), y, s, faint);
  }
  o += text(586, 289, 'ε = 0: the flat', 11.5, ink, 'start', 'bold', 'A');
  o += text(586, 304, 'Harris sheet is', 11, dim, 'start', 'normal', 'A');
  o += text(586, 319, 'stable (Thm C)', 11, PROVED, 'start', 'bold', 'A');
  o += text(1050, 295, 'null line y = 0:', 10.5, dim, 'start', 'normal', 'P');
  o += text(1050, 310, 'flux frozen here', 11.5, PROVED, 'start', 'bold', 'P');
  // footnotes
  const FN = [
    PHI.concat([' = ln[(cosh y + ε cos x)/√(1 − ε', ['2', '^'], ')]. Its level curves are the field lines.']),
    ['Theorem A: for every Bloch number α that is not an integer there is also a growing modulational mode.'],
    ['At ε = 0 the field (tanh y, 0) reverses across the null line y = 0. Ideal MHD freezes the flux there,'],
    ['and tearing needs resistivity. Stable means spectrally stable (Theorem C).']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10.5, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], P: [600, W - 8], A: [580, SX0 - 6], F: [580, W - 8] };
  const box = (t) => {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x;
    return { s: t.s, x0, x1: x0 + wdt, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
  };
  for (const t of TEXTS) {
    const b = box(t);
    if (b.x0 < 8 || b.x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (b.x0 < col[0] || b.x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(b.x0)} to ${f(b.x1)})`);
  }
  // no two labels on the right overlap; the right-hand labels of the strip start after its end
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
  for (const b of right) {
    if (b.y1 > Y(YMAX) - 2 && b.y0 < Y(-YMAX) + 2 && b.x1 > X(0) - 2) throw new Error('label inside the island box: ' + b.s);
    if (b.y1 > Ys(1.0) - 6 && b.y0 < Ys(-1.0) + 6 && b.x0 < SX1 + 6 && b.x1 > SX0 - 6) throw new Error('label inside the strip: ' + b.s);
  }
}

function render() {
  let s = '';
  s += text(40, 64, 'Island chains break at every span', 27, ink, 'start', 'bold');
  s += text(40, 98, 'The flat sheet holds', 27, ink, 'start', 'bold');
  s += text(40, 128, 'an answer to Remark 7.1 of Liao, Lin and Zhu', 16, PROVED);
  // the publication brief's statement
  const body = ['A current sheet in a plasma can bead into a chain of magnetic',
    'islands. Liao, Lin and Zhu’s theorem covers spans of two',
    'islands; they asked about odd spans. Over any span of two or',
    'more islands, odd or even, the chain has a growing mode for',
    'each extra island. The flat Harris sheet is stable.'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  // the brief's caveat, then the cited inputs and the review status
  const caveat = ['Linear (spectral) results for ideal incompressible MHD. Growth rates, exact',
    'counts and nonlinear instability remain open. Cited inputs: the index theorem',
    'of Lin and Zeng, and Theorem 1.5(2) of Liao, Lin and Zhu for the co-periodic',
    'sector at ε = 0. AI-assisted; internally checked; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 332 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the instability of Kelvin-Stuart magnetic islands and the stability of the Harris sheet. Headline: Island chains break at every span. The flat sheet holds. Below it: an answer to Remark 7.1 of Liao, Lin and Zhu. Text: a current sheet in a plasma can bead into a chain of magnetic islands; Liao, Lin and Zhu\'s theorem covers spans of two islands, and they asked about odd spans; over any span of two or more islands, odd or even, the chain has a growing mode for each extra island; the flat Harris sheet is stable. A note says that these are linear (spectral) results for ideal incompressible MHD, that growth rates, exact counts and nonlinear instability remain open, that the cited inputs are the index theorem of Lin and Zeng and Theorem 1.5(2) of Liao, Lin and Zhu for the co-periodic sector at epsilon = 0, and that the work is AI-assisted, internally checked and not peer reviewed. Right, under the heading field lines of the Kelvin-Stuart magnetic islands at epsilon = 0.6, to scale: the field lines over one span of three islands, x from 0 to 6 pi, |y| up to 3. Three islands of closed field lines sit around three O-points (dots, the island centres) on the line y = 0; between them and at both ends are four X-points (gold crosses), where the separatrix, drawn brighter, crosses itself; open field lines run above and below the chain, with arrowheads pointing right above it and left below it. A gold bracket over the whole span, with dashed lines down its ends, is labelled one span of m = 3 islands: at least m - 1 = 2 growing modes (Corollary B). A legend names the O-point (island centre), the X-point, the separatrix and the field direction. Below, a strip labelled epsilon = 0: the flat Harris sheet is stable (Thm C) shows straight horizontal field lines, with arrows pointing right above a dashed teal centre line and left below it, the arrows shorter near the centre line; the centre line is labelled null line y = 0: flux frozen here. Footnotes: phi_epsilon = ln[(cosh y + epsilon cos x)/sqrt(1 - epsilon^2)], whose level curves are the field lines; Theorem A: for every Bloch number alpha that is not an integer there is also a growing modulational mode; at epsilon = 0 the field (tanh y, 0) reverses across the null line y = 0, ideal MHD freezes the flux there, and tearing needs resistivity; stable means spectrally stable (Theorem C).';

// Thumbnail hero: the separatrix of three islands with O-points and X-points, and the flat sheet below; large labels.
const thumbnailHero = () => {
  check();
  const s = 28.2, x = (t) => 14 + s * t, y = (t) => 112 - s * t;
  const sep = (sg) => { const p = []; for (let i = 0; i <= 240; i++) { const t = 2 * M * PI * i / 240; p.push(`${f(x(t))} ${f(y(sg * branch(SEP, t)))}`); } return 'M ' + p.join(' L '); };
  let o = '';
  for (const sg of [1, -1]) o += `<path d="${sep(sg)}" fill="none" stroke="${ink}" stroke-width="2.8"/>`;
  for (const t of OPTS) o += `<circle cx="${f(x(t))}" cy="${f(y(0))}" r="6" fill="${ink}"/>`;
  for (const t of XPTS) o += `<path d="M ${f(x(t) - 8)} ${f(y(0) - 8)} L ${f(x(t) + 8)} ${f(y(0) + 8)} M ${f(x(t) - 8)} ${f(y(0) + 8)} L ${f(x(t) + 8)} ${f(y(0) - 8)}" stroke="${GOLD}" stroke-width="3.5"/>`;
  o += `<path d="M ${f(x(0))} 20 L ${f(x(0))} 12 L ${f(x(2 * M * PI))} 12 L ${f(x(2 * M * PI))} 20" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
  o += `<line x1="${f(x(0))}" y1="232" x2="${f(x(2 * M * PI))}" y2="232" stroke="${PROVED}" stroke-width="3.5" stroke-dasharray="10 7"/>`;
  for (const yy of [212, 252]) o += `<line x1="${f(x(0))}" y1="${yy}" x2="${f(x(2 * M * PI))}" y2="${yy}" stroke="${dim}" stroke-width="2.2"/>`;
  o += `<text x="${f(x(2 * M * PI))}" y="290" fill="${PROVED}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="end">flux frozen here</text>`;
  return `<div class="eq-label">KELVIN–STUART MAGNETIC ISLANDS · HARRIS SHEET</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="Field lines of a chain of three Kelvin–Stuart magnetic islands, with O-points and X-points, over one span; below it the flat Harris sheet, whose null line is marked flux frozen here.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">island chains break at every span</div>
  <div class="note">linear (spectral) · ideal MHD · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
