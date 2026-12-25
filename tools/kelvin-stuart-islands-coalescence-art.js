'use strict';
// Banner for kelvin-stuart-islands-coalescence.
// "This image helps the reader understand" where the one growing mode comes from: the field lines of the
// Kelvin-Stuart islands at eps = 0.6 over one period 4 pi of the perturbation (two islands), and the same field lines
// on a hemisphere of the unit sphere, to which the developing map of the paper carries half a cell of the chain. The
// boundary circle of the hemisphere is split at the two branch points N and q, at angle d_eps = pi - 2 arcsin eps,
// into the image of the line x = 0 (through the X-point; Neumann data for potentials even in x) and the image of the
// line x = pi (through the O-point; Dirichlet data).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), with the
// module structure, text helpers and column checks of the 24 Dec research banners (kelvin-stuart-magnetic-islands-
// art.js, couette-threshold-rayleigh-claim-proved-art.js). Colours: gold for the line x = 0 and its arc, teal for the
// line x = pi and its arc, grey for footnotes.
// Source: paper/ks-islands-sphere.tex. Section 1 (phi_eps, Theorems A, C, D); Lemma 3.1 (developing map
// f(z) = (e^{iz} + eps)/sqrt(1 - eps^2), the points N and q, the angle d_eps, the images +m and -m of the X-point and
// the O-point, the chordal formula (c)); Section 4 (the arcs Gamma^+ and Gamma^-, Proposition 4.1, and the proof of
// Theorem 4.3(b): the half cell (0, pi) x R goes onto the hemisphere, x = 0 onto Gamma^+ and x = pi onto Gamma^-).
// check() verifies the formulas and numbers behind every element drawn.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const TEAL = '#8fd3c1', GOLD = '#f0c674';
const colors = [TEAL, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const PI = Math.PI;

// The islands, as in the paper: C_eps = cosh y + eps cos x, phi_eps = ln(C_eps / sqrt(1 - eps^2)).
const EPS = 0.6;   // then sqrt((1 + eps)/(1 - eps)) = 2: the separatrix is the level phi = ln 2, the O-points phi = -ln 2
const ROOT = Math.sqrt(1 - EPS * EPS);
const C = (x, y) => Math.cosh(y) + EPS * Math.cos(x);
const phi = (x, y) => Math.log(C(x, y) / ROOT);
const LN2 = Math.log(2), DPHI = LN2 / 2;               // field lines at equal steps of phi (equal flux between them)
const levelC = (p) => ROOT * Math.exp(p);               // the level of C on the line phi = p
const CLOSED = [-1, 0, 1].map((k) => levelC(k * DPHI)); // phi = -ln 2/2, 0, ln 2/2: closed lines inside the islands
const SEP = 1 + EPS;                                    // phi = ln 2: the separatrix through the X-points
const OPEN = [3, 4, 5, 6].map((k) => levelC(k * DPHI)); // phi = 3 ln 2/2, ..., 3 ln 2: open lines outside
const XPTS = [0, 2 * PI, 4 * PI], OPTS = [PI, 3 * PI];  // one period 4 pi of the perturbation: two islands
const YMAX = 2.8;

// The developing map of Lemma 3.1: P = X(f(z)), f(z) = (e^{iz} + eps)/sqrt(1 - eps^2), X = inverse stereographic
// projection from N = (0, 0, 1). Closed form from the proof of Lemma 3.1(b).
const sph = (x, y) => {
  const c = C(x, y), e = Math.exp(y);
  return [ROOT * (Math.cos(x) + EPS * e) / c, ROOT * Math.sin(x) / c, 1 - (1 - EPS * EPS) * e / c];
};
const NP = [0, 0, 1];                                   // N = X(infinity): the end y -> -infinity
const QP = [2 * EPS * ROOT, 0, 2 * EPS * EPS - 1];      // q = X(eps/sqrt(1 - eps^2)): the end y -> +infinity
const MP = [ROOT, 0, EPS];                              // m: the image of the X-point (0, 0); -m: of the O-point (pi, 0)
const DEPS = PI - 2 * Math.asin(EPS);                   // d_eps, the angle between N and q
const TN = PI / 2, TQ = Math.atan2(QP[2], QP[0]);       // angles of N and q on the circle Gamma (plane X_2 = 0)

// Panel (i), to scale: x in [0, 4 pi], |y| <= 2.8. Panel (ii): the hemisphere {X_2 > 0} projected along X_2 onto the
// plane of (X_1, X_3); its boundary circle Gamma is the outline of the disc.
const BX = 588, SC = 25.5, BY = 158;
const X = (x) => BX + SC * x, Y = (y) => BY - SC * y;
const CX = 998, CY = 158, R = 71.4;
const DX = (p) => CX + R * p[0], DY = (p) => CY - R * p[2];
const LBL = 1080;                                       // the label column to the right of the disc
const CAPTION = 56, BRACKET = 66, LEGEND = 252, FOOT = [278, 292, 306, 320, 334, 348, 362];

function check() {
  if (!(EPS > 0 && EPS < 1)) throw new Error('eps');
  const near = (a, b, t = 1e-12) => Math.abs(a - b) <= t;
  // the levels: separatrix phi = ln 2 through the X-points, O-points at phi = -ln 2 (at eps = 0.6)
  for (const x of XPTS) if (!near(phi(x, 0), LN2) || !near(C(x, 0), SEP)) throw new Error('separatrix level');
  for (const x of OPTS) if (!near(phi(x, 0), -LN2)) throw new Error('O-point level');
  if (!(CLOSED.every((c) => c > 1 - EPS && c < SEP) && OPEN.every((c) => c > SEP))) throw new Error('field-line levels');
  for (let i = 1; i < OPEN.length; i++) if (!near(Math.log(OPEN[i] / OPEN[i - 1]), DPHI)) throw new Error('equal flux steps');
  // X-points are saddles and O-points minima of phi (central differences)
  const h = 1e-4;
  const grad = (x, y) => [(phi(x + h, y) - phi(x - h, y)) / (2 * h), (phi(x, y + h) - phi(x, y - h)) / (2 * h)];
  const hess = (x, y) => {
    const fxx = (phi(x + h, y) - 2 * phi(x, y) + phi(x - h, y)) / (h * h), fyy = (phi(x, y + h) - 2 * phi(x, y) + phi(x, y - h)) / (h * h);
    const fxy = (phi(x + h, y + h) - phi(x + h, y - h) - phi(x - h, y + h) + phi(x - h, y - h)) / (4 * h * h);
    return fxx * fyy - fxy * fxy;
  };
  for (const x of XPTS) if (Math.hypot(...grad(x, 0)) > 1e-8 || !(hess(x, 0) < -0.1)) throw new Error('X-point');
  for (const x of OPTS) if (Math.hypot(...grad(x, 0)) > 1e-8 || !(hess(x, 0) > 0.1)) throw new Error('O-point');
  // the window is one period 4 pi: two O-points inside, X-points at both ends and between them; phi has period 2 pi
  if (!(OPTS.length === 2 && XPTS.length === 3 && XPTS[0] === 0 && near(XPTS[2], 4 * PI) && near(XPTS[1], 2 * PI))) throw new Error('period window');
  for (const [x, y] of [[0.3, 0.4], [2.5, -1.1], [4.4, 2.2]]) if (!near(phi(x + 2 * PI, y), phi(x, y))) throw new Error('period');
  // every drawn line stays inside |y| <= YMAX: the highest point of an open line is at cos x = -1
  if (!(Math.acosh(Math.max(...OPEN) + EPS) < YMAX)) throw new Error('box height');
  // Lemma 3.1. The closed form of P = X(f(z)) against complex arithmetic and stereographic projection; |P| = 1;
  // Liouville's identity e^{-2 phi} = 4 |f'|^2/(1 + |f|^2)^2; the chordal formula (c)
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  for (const [x, y] of [[0.7, 0.3], [2.1, -1.2], [1.0, 0.9], [2.9, 1.7], [0.2, -2.0]]) {
    const re = (Math.cos(x) * Math.exp(-y) + EPS) / ROOT, im = Math.sin(x) * Math.exp(-y) / ROOT, n2 = re * re + im * im;
    const direct = [2 * re / (1 + n2), 2 * im / (1 + n2), (n2 - 1) / (1 + n2)], p = sph(x, y);
    if (dist(direct, p) > 1e-12 || !near(dot(p, p), 1)) throw new Error('developing map');
    const fp2 = Math.exp(-2 * y) / (1 - EPS * EPS);
    if (!near(Math.exp(-2 * phi(x, y)), 4 * fp2 / ((1 + n2) * (1 + n2)), 1e-11)) throw new Error('Liouville identity');
    if (!near(Math.exp(-phi(x, y)), dist(p, NP) * dist(p, QP) / (2 * ROOT), 1e-11)) throw new Error('chordal formula');
    if (!(p[1] > 0)) throw new Error('the half cell 0 < x < pi goes to X_2 > 0');
  }
  // the points: q = X(eps/sqrt(1 - eps^2)); N.q = 2 eps^2 - 1, so the angle is d_eps = pi - 2 arcsin eps; the X-point
  // goes to m and the O-point to -m, and m is the midpoint of the short arc from q to N
  const qc = EPS / ROOT, qd = [2 * qc / (1 + qc * qc), 0, (qc * qc - 1) / (1 + qc * qc)];
  if (dist(qd, QP) > 1e-12 || !near(dot(NP, QP), 2 * EPS * EPS - 1) || !near(Math.acos(dot(NP, QP)), DEPS)) throw new Error('q and d_eps');
  if (!near(TN - TQ, DEPS)) throw new Error('arc length d_eps');
  if (dist(sph(0, 0), MP) > 1e-12 || dist(sph(PI, 0), MP.map((v) => -v)) > 1e-12) throw new Error('images of the X-point and the O-point');
  const mid = [NP[0] + QP[0], 0, NP[2] + QP[2]], ml = Math.hypot(mid[0], mid[2]);
  if (dist(mid.map((v) => v / ml), MP) > 1e-12) throw new Error('m is the midpoint of the short arc');
  // the ends: y -> -infinity goes to N and y -> +infinity to q
  if (dist(sph(1.3, -30), NP) > 1e-9 || dist(sph(1.3, 30), QP) > 1e-9) throw new Error('ends');
  // the line x = 0 goes to the short arc Gamma^+ (from q to N through m) and the line x = pi to the long arc Gamma^-
  for (const y of [-2.5, -0.8, 0, 0.6, 2.2]) {
    const a = sph(0, y), b = sph(PI, y), ta = Math.atan2(a[2], a[0]), tb = Math.atan2(b[2], b[0]);
    if (Math.abs(a[1]) > 1e-12 || !(ta > TQ && ta < TN)) throw new Error('x = 0 goes to the short arc');
    if (Math.abs(b[1]) > 1e-12 || (tb > TQ && tb < TN)) throw new Error('x = pi goes to the long arc');
  }
  // drawing: rows and columns
  if (!(Y(YMAX) > BRACKET + 8 && Y(-YMAX) + 6 < LEGEND - 10 && near(CY - R, Y(YMAX), 0.01) && near(CY + R, Y(-YMAX), 0.01))) throw new Error('rows');
  if (!(X(4 * PI) + 12 < CX - R && CX + R + 6 < LBL && LBL < W - 100)) throw new Error('columns');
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

// y(x) >= 0 on the field line C = c, where defined
const branch = (c, x) => Math.acosh(Math.max(1, c - EPS * Math.cos(x)));
const plane = (pts) => 'M ' + pts.map(([x, y]) => `${f(X(x))} ${f(Y(y))}`).join(' L ');
const disc = (pts) => 'M ' + pts.map(([x, y]) => { const p = sph(x, y); return `${f(DX(p))} ${f(DY(p))}`; }).join(' L ');
const cross = (px, py, r, wdt) =>
  `<path d="M ${f(px - r)} ${f(py - r)} L ${f(px + r)} ${f(py + r)} M ${f(px - r)} ${f(py + r)} L ${f(px + r)} ${f(py - r)}" stroke="${GOLD}" stroke-width="${wdt}"/>`;

// The field lines of the half cell 0 <= x <= pi, as lists of points (x, y): the same lists are drawn in both panels.
function halfCell() {
  const n = 120, lines = { open: [], closed: [], sep: [] };
  for (const c of OPEN) for (const s of [1, -1]) {
    const pts = []; for (let i = 0; i <= n; i++) { const x = PI * i / n; pts.push([x, s * branch(c, x)]); }
    lines.open.push(pts);
  }
  for (const c of CLOSED) {  // half of a closed line: from (pi, -y) round the tip (pi - a, 0) to (pi, +y)
    const a = Math.acos((1 - c) / EPS), pts = [];
    for (let i = 0; i <= n; i++) { const t = -PI / 2 + PI * i / n, x = PI - a * Math.cos(t); pts.push([x, Math.sign(t) * branch(c, x)]); }
    lines.closed.push(pts);
  }
  for (const s of [1, -1]) {
    const pts = []; for (let i = 0; i <= 2 * n; i++) { const x = PI * i / (2 * n); pts.push([x, s * branch(SEP, x)]); }
    lines.sep.push(pts);
  }
  return lines;
}

function islands() {
  let o = '';
  const N = 360, L = 4 * PI;
  // the half cell 0 < x < pi, shaded; its sides x = 0 (gold) and x = pi (teal)
  o += `<rect x="${f(X(0))}" y="${f(Y(YMAX))}" width="${f(SC * PI)}" height="${f(2 * SC * YMAX)}" fill="${TEAL}" fill-opacity="0.11"/>`;
  for (const c of OPEN) for (const s of [1, -1]) {
    const pts = []; for (let i = 0; i <= N; i++) { const x = L * i / N; pts.push([x, s * branch(c, x)]); }
    o += `<path d="${plane(pts)}" fill="none" stroke="${faint}" stroke-width="1.1" stroke-opacity="0.8"/>`;
  }
  for (const xc of OPTS) for (const c of CLOSED) {  // closed lines around each O-point
    const a = Math.acos((1 - c) / EPS), up = [], lo = [];
    for (let i = 0; i <= 64; i++) { const x = xc - a * Math.cos(PI * i / 64); const y = branch(c, x); up.push([x, y]); lo.push([x, -y]); }
    o += `<path d="${plane(up.concat(lo.reverse()))} Z" fill="none" stroke="${dim}" stroke-width="1.1" stroke-opacity="0.85"/>`;
  }
  for (const s of [1, -1]) {  // the separatrix through the X-points
    const pts = []; for (let i = 0; i <= 2 * N; i++) { const x = L * i / (2 * N); pts.push([x, s * branch(SEP, x)]); }
    o += `<path d="${plane(pts)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-opacity="0.95"/>`;
  }
  o += `<line x1="${f(X(0))}" y1="${f(Y(YMAX))}" x2="${f(X(0))}" y2="${f(Y(-YMAX))}" stroke="${GOLD}" stroke-width="2.6"/>`;
  o += `<line x1="${f(X(PI))}" y1="${f(Y(YMAX))}" x2="${f(X(PI))}" y2="${f(Y(-YMAX))}" stroke="${TEAL}" stroke-width="2.6"/>`;
  for (const x of OPTS) o += `<circle cx="${f(X(x))}" cy="${f(Y(0))}" r="3.8" fill="${ink}"/>`;
  for (const x of XPTS) o += cross(X(x), Y(0), 5, 2.2);
  return o;
}

function hemisphere() {
  let o = '';
  const arc = (t0, t1, r) => { const p = []; for (let i = 0; i <= 90; i++) { const t = t0 + (t1 - t0) * i / 90; p.push(`${f(CX + r * Math.cos(t))} ${f(CY - r * Math.sin(t))}`); } return 'M ' + p.join(' L '); };
  o += `<circle cx="${CX}" cy="${CY}" r="${R}" fill="${TEAL}" fill-opacity="0.11"/>`;
  const lines = halfCell();
  for (const pts of lines.open) o += `<path d="${disc(pts)}" fill="none" stroke="${faint}" stroke-width="1.1" stroke-opacity="0.8"/>`;
  for (const pts of lines.closed) o += `<path d="${disc(pts)}" fill="none" stroke="${dim}" stroke-width="1.1" stroke-opacity="0.85"/>`;
  for (const pts of lines.sep) o += `<path d="${disc(pts)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-opacity="0.95"/>`;
  // the angle d_eps at the centre: radii to q and to N, and the arc between them
  for (const p of [NP, QP]) o += `<line x1="${CX}" y1="${CY}" x2="${f(DX(p))}" y2="${f(DY(p))}" stroke="${GOLD}" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.8"/>`;
  o += `<path d="${arc(TQ, TN, 15)}" fill="none" stroke="${GOLD}" stroke-width="1.4"/>`;
  // the boundary circle Gamma: the long arc Gamma^- (image of x = pi) and the short arc Gamma^+ (image of x = 0)
  o += `<path d="${arc(TN, TQ + 2 * PI, R)}" fill="none" stroke="${TEAL}" stroke-width="3.2"/>`;
  o += `<path d="${arc(TQ, TN, R)}" fill="none" stroke="${GOLD}" stroke-width="3.2"/>`;
  // the images of the O-point (-m) and the X-point (m), and the two branch points
  o += `<circle cx="${f(CX - R * MP[0])}" cy="${f(CY + R * MP[2])}" r="3.8" fill="${ink}"/>`;
  o += cross(DX(MP), DY(MP), 5, 2.2);
  for (const p of [NP, QP]) o += `<circle cx="${f(DX(p))}" cy="${f(DY(p))}" r="4.4" fill="#1d2530" stroke="${ink}" stroke-width="1.8"/>`;
  o += text(CX, f(CY - R - 8), 'N', 11.5, ink, 'middle', 'bold', 'S');
  o += text(f(DX(QP) + 9), f(DY(QP) + 6), 'q', 11.5, ink, 'start', 'bold', 'S');
  // labels in the column to the right of the disc
  o += text(LBL, 100, 'Neumann arc', 11, GOLD, 'start', 'bold', 'S');
  o += text(LBL, 114, 'angle from q to N:', 10, dim, 'start', 'normal', 'S');
  o += formula(LBL, 128, ['d', ['ε'], ' = π − 2 arcsin ε'], 10.5, GOLD, 'S');
  o += text(LBL, 212, 'Dirichlet arc', 11, TEAL, 'start', 'bold', 'S');
  return o;
}

function diagram() {
  let o = '';
  o += text(586, 30, 'THE FIELD LINES AT ε = 0.6, IN THE PLANE AND ON A HEMISPHERE OF THE UNIT SPHERE', 10.5, TEAL, 'start', 'bold', 'R');
  // one period of the perturbation: the bracket over x in [0, 4 pi]
  const x0 = X(0), x1 = X(4 * PI);
  o += `<path d="M ${f(x0)} ${BRACKET + 5} L ${f(x0)} ${BRACKET} L ${f(x1)} ${BRACKET} L ${f(x1)} ${BRACKET + 5}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>`;
  o += text(f((x0 + x1) / 2), CAPTION, 'two islands, one period of the perturbation', 11.5, GOLD, 'middle', 'bold', 'P');
  o += text(CX, CAPTION, 'half a cell on the sphere', 11, GOLD, 'middle', 'bold', 'S');
  o += islands();
  o += hemisphere();
  // legend row
  const ly = LEGEND - 3.5;
  o += `<circle cx="594" cy="${ly}" r="3.5" fill="${ink}"/>` + text(602, LEGEND, 'O-point (island centre)', 10.5, dim, 'start', 'normal', 'F');
  o += cross(734, ly, 4, 2) + text(744, LEGEND, 'X-point', 10.5, dim, 'start', 'normal', 'F');
  o += `<line x1="798" y1="${ly}" x2="820" y2="${ly}" stroke="${ink}" stroke-width="1.8"/>` + text(826, LEGEND, 'separatrix', 10.5, dim, 'start', 'normal', 'F');
  o += `<rect x="896" y="${f(ly - 5)}" width="14" height="10" fill="${TEAL}" fill-opacity="0.3" stroke="${faint}" stroke-width="0.6"/>` +
    text(916, LEGEND, 'the half cell 0 &lt; x &lt; π, and its image', 10.5, dim, 'start', 'normal', 'F');
  // footnotes
  const PHI = ['φ', ['ε']];
  const FN = [
    PHI.concat([' = ln[(cosh y + ε cos x)/√(1 − ε', ['2', '^'], ')]; its level curves are the field lines. Two islands fill one period 4π.']),
    ['The map f(z) = (e', ['iz', '^'], ' + ε)/√(1 − ε', ['2', '^'], '), then stereographic projection, carries the shaded half cell onto a'],
    ['hemisphere of the unit sphere (Lemma 3.1): x = 0 goes to the gold arc, x = π to the teal arc, and the ends'],
    ['y → −∞, +∞ to N and q. A potential that changes sign under a shift by 2π and is even in x becomes a function'],
    ['on the hemisphere that is zero on the teal arc, with zero normal derivative on the gold arc. Exactly one'],
    ['eigenvalue of this problem lies below 2: the one negative direction (Theorem A). The reduction is known for'],
    ['any two points (Chen and He; Taubes and Wu).']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10.5, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], P: [X(0) - 2, X(4 * PI) + 2], S: [X(4 * PI) + 6, W - 8], F: [580, W - 8] };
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
  // no two labels on the right overlap; no label lies inside the island box or inside the disc
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
  for (const b of right) {
    if (b.y1 > Y(YMAX) - 2 && b.y0 < Y(-YMAX) + 2 && b.x0 < X(4 * PI) + 2 && b.x1 > X(0) - 2) throw new Error('label inside the island box: ' + b.s);
    const nx = Math.max(b.x0, Math.min(CX, b.x1)), ny = Math.max(b.y0, Math.min(CY, b.y1));
    if (Math.hypot(nx - CX, ny - CY) < R + 2) throw new Error('label inside the disc: ' + b.s);
  }
}

function render() {
  let s = '';
  s += text(40, 64, 'Merging magnetic islands:', 27, ink, 'start', 'bold');
  s += text(40, 98, 'exactly one growing mode', 27, ink, 'start', 'bold');
  s += text(40, 128, 'in the symmetric class, with an exit-or-breakdown alternative', 16, TEAL);
  // the publication brief's statement; its last sentence is limited to what Theorem D proves
  const body = ['Neighbouring magnetic islands in a plasma are expected to',
    'merge in pairs. In the symmetric setting of that merger the',
    'linearised equations have exactly one growing mode. Some',
    'arbitrarily small smooth disturbances of the chain must then',
    'either leave a fixed neighbourhood of it or lose smoothness.'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  // the brief's caveat, then cited inputs and the review status
  const caveat = ['Ideal incompressible MHD; perturbations of period 4π with the chain’s two',
    'reflection symmetries. Which alternative occurs, and strict nonlinear',
    'instability, remain open; that the islands merge is not proved. Cited inputs',
    'include the energy–Casimir functional of Liao, Lin and Zhu and Onofri’s',
    'inequality. AI-assisted; internally checked; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 318 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the Kelvin-Stuart magnetic islands under perturbations of twice the period of the chain. Headline: Merging magnetic islands: exactly one growing mode. Below it: in the symmetric class, with an exit-or-breakdown alternative. Text: neighbouring magnetic islands in a plasma are expected to merge in pairs; in the symmetric setting of that merger the linearised equations have exactly one growing mode; some arbitrarily small smooth disturbances of the chain must then either leave a fixed neighbourhood of it or lose smoothness. A note says that the setting is ideal incompressible MHD with perturbations of period 4 pi that have the two reflection symmetries of the chain, that which alternative occurs and strict nonlinear instability remain open, that it is not proved that the islands merge, that the cited inputs include the energy-Casimir functional of Liao, Lin and Zhu and Onofri\'s inequality, and that the work is AI-assisted, internally checked and not peer reviewed. Right, under the heading the field lines at epsilon = 0.6, in the plane and on a hemisphere of the unit sphere, are two panels. Panel one, labelled two islands, one period of the perturbation, shows the field lines for x from 0 to 4 pi and |y| up to 2.8: two islands of closed field lines around two O-points (dots), three X-points (gold crosses) at the ends and between the islands, where the separatrix, drawn brighter, crosses itself, and open field lines above and below. The half cell between the leftmost X-point and the leftmost O-point, 0 < x < pi, is shaded; its left side, the line x = 0, is gold and its right side, the line x = pi, is teal. The second panel, labelled half a cell on the sphere, is a disc: the hemisphere seen face on, with the same field lines drawn on it as arcs. Its boundary circle is divided at two small rings, the points N at the top and q on the right, into a short gold arc, labelled Neumann arc, angle from q to N: d_epsilon = pi - 2 arcsin epsilon, and a long teal arc, labelled Dirichlet arc. Dashed radii to N and q and a small arc at the centre mark the angle d_epsilon between them. A gold cross on the gold arc is the image of the X-point and a dot on the teal arc is the image of the O-point; the separatrix touches the gold arc at the cross. A legend names the O-point (island centre), the X-point, the separatrix, and the half cell 0 < x < pi and its image. Footnotes: phi_epsilon = ln[(cosh y + epsilon cos x)/sqrt(1 - epsilon^2)], whose level curves are the field lines, and two islands fill one period 4 pi; the map f(z) = (e^{iz} + epsilon)/sqrt(1 - epsilon^2), then stereographic projection, carries the shaded half cell onto a hemisphere of the unit sphere (Lemma 3.1): x = 0 goes to the gold arc, x = pi to the teal arc, and the ends y to minus and plus infinity to N and q; a potential that changes sign under a shift by 2 pi and is even in x becomes a function on the hemisphere that is zero on the teal arc, with zero normal derivative on the gold arc; exactly one eigenvalue of this problem lies below 2, which is the one negative direction (Theorem A); the reduction is known for any two points (Chen and He; Taubes and Wu).';

// Thumbnail hero: the separatrix of two islands with O-points and X-points, and the hemisphere with its two arcs.
const thumbnailHero = () => {
  check();
  const s = 26, x = (t) => 12 + s * t, y = (t) => 118 - s * t;
  const cx = 452, cy = 118, r = 94;
  const sep = (sg) => { const p = []; for (let i = 0; i <= 240; i++) { const t = 4 * PI * i / 240; p.push(`${f(x(t))} ${f(y(sg * branch(SEP, t)))}`); } return 'M ' + p.join(' L '); };
  const arc = (t0, t1) => { const p = []; for (let i = 0; i <= 90; i++) { const t = t0 + (t1 - t0) * i / 90; p.push(`${f(cx + r * Math.cos(t))} ${f(cy - r * Math.sin(t))}`); } return 'M ' + p.join(' L '); };
  const X2 = (px, py, a, wdt) => `<path d="M ${f(px - a)} ${f(py - a)} L ${f(px + a)} ${f(py + a)} M ${f(px - a)} ${f(py + a)} L ${f(px + a)} ${f(py - a)}" stroke="${GOLD}" stroke-width="${wdt}"/>`;
  let o = '';
  for (const sg of [1, -1]) o += `<path d="${sep(sg)}" fill="none" stroke="${ink}" stroke-width="2.8"/>`;
  for (const t of OPTS) o += `<circle cx="${f(x(t))}" cy="${f(y(0))}" r="6" fill="${ink}"/>`;
  for (const t of XPTS) o += X2(x(t), y(0), 8, 3.5);
  o += `<path d="M ${f(x(0))} 44 L ${f(x(0))} 36 L ${f(x(4 * PI))} 36 L ${f(x(4 * PI))} 44" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
  // the hemisphere: the separatrix on it, the two arcs, the images of the X-point and the O-point, N and q
  for (const sg of [1, -1]) {
    const p = []; for (let i = 0; i <= 200; i++) { const t = PI * i / 200, q = sph(t, sg * branch(SEP, t)); p.push(`${f(cx + r * q[0])} ${f(cy - r * q[2])}`); }
    o += `<path d="M ${p.join(' L ')}" fill="none" stroke="${ink}" stroke-width="2.4"/>`;
  }
  o += `<path d="${arc(TN, TQ + 2 * PI)}" fill="none" stroke="${TEAL}" stroke-width="6"/>`;
  o += `<path d="${arc(TQ, TN)}" fill="none" stroke="${GOLD}" stroke-width="6"/>`;
  o += `<circle cx="${f(cx - r * MP[0])}" cy="${f(cy + r * MP[2])}" r="6" fill="${ink}"/>` + X2(cx + r * MP[0], cy - r * MP[2], 8, 3.5);
  for (const p of [NP, QP]) o += `<circle cx="${f(cx + r * p[0])}" cy="${f(cy - r * p[2])}" r="6.5" fill="#1d2530" stroke="${ink}" stroke-width="2.6"/>`;
  o += `<text x="${f(x(2 * PI))}" y="262" fill="${GOLD}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">one period: two islands</text>`;
  o += `<text x="${cx}" y="262" fill="${TEAL}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">half a cell</text>`;
  return `<div class="eq-label">KELVIN–STUART MAGNETIC ISLANDS · THE COALESCENCE SECTOR</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="The separatrix of two Kelvin–Stuart magnetic islands over one period of the perturbation, with O-points and X-points; beside it a hemisphere of the unit sphere whose boundary circle is divided into a short gold arc and a long teal arc.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">exactly one growing mode</div>
  <div class="note">symmetric class · exit or breakdown · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
