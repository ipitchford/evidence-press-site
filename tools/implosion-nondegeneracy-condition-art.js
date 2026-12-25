'use strict';
// Banner for implosion-nondegeneracy-condition.
// "This image helps the reader understand" where the non-vanishing condition S_inf(d, l) != 0 of the implosion profiles
// is now proved, and where it fails: the grid of certified signs of K (Figure 1 of the paper), with the nine proved
// cases marked by triangles and the two intervals that contain at least one zero marked by bars.
// Layout: house banner layout (two-line headline, plain statement and caveat on the left; labelled diagram on the
// right), with the module structure, text helpers and column checks of the 24 Dec research banners
// (kelvin-stuart-islands-coalescence-art.js). Colours: teal for K > 0 (circles), gold for K < 0 (squares), grey for
// undecided points and footnotes, ink for the proved cases and the zeros.
// Source: paper/sections/sec-results.tex (Theorem 5 and Table 3, Theorem 6 and Table 7, Section 8.3, Table 8 and
// Figure 1), from the reference outputs expected/full/scan_d2.out ... scan_d10.out (encoded by scripts/grid_data.py:
// character k-1 of row d is the grid point l = d k / n; A: K > 0 and nu_inf > -2; a: K > 0 and nu_inf <= -2;
// B: K < 0 and nu_inf > -2; b: K < 0 and nu_inf <= -2; '.': no sign certified at N = 600).
// check() verifies the counts of Table 8, the signs of Table 3 at the cases that are grid points, and the position of
// the two zero intervals of Table 7 between grid points of opposite sign.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const TEAL = '#8fd3c1', GOLD = '#f0c674';
const colors = [TEAL, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const GRID = {
  2: [40, 'AAAAAAAAAAAAAAA........................'],
  3: [30, 'AAAAAAAAAAAA.................'],
  4: [80, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA............................................'],
  5: [40, 'AAAABBBBBBBBBBBBB......................'],
  6: [80, 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB............................................'],
  7: [80, 'BBBBBBBBBBBBBBBBBBBBBBBAAAAAAAAAAA.............................................'],
  8: [40, 'AAAAAAAAAAAAAAAAA......................'],
  9: [80, 'aaaaaAAAAAAAAAAAAAAAAAAAAAAAAAAAA..............................................'],
  10: [80, 'bbbbbbbbbBBBBBBBBBBBBBBBBBBBBBBBB..............................................'],
};
// Table 8 of the paper: d, n, points, +, -, undecided, nu_inf <= -2
const TABLE8 = [[2, 40, 39, 15, 0, 24, 0], [3, 30, 29, 12, 0, 17, 0], [4, 80, 79, 35, 0, 44, 0], [5, 40, 39, 4, 13, 22, 0],
  [6, 80, 79, 0, 35, 44, 0], [7, 80, 79, 11, 23, 45, 0], [8, 40, 39, 17, 0, 22, 0], [9, 80, 79, 33, 0, 46, 5],
  [10, 80, 79, 0, 33, 46, 9]];
// Table 3: the nine cases (d, numerator, denominator of l) and the certified sign
const CASES = [[2, 1, 10, 1], [3, 1, 10, 1], [5, 1, 2, 1], [5, 4, 9, 1], [6, 1, 1, -1], [7, 4, 3, -1], [8, 2, 1, 1], [9, 2, 1, 1], [5, 3, 5, -1]];
// Table 7: the two intervals [a, b] of l, each containing at least one zero; the sign of K at a and at b
const ZEROS = [[5, 0.567180005798948, 0.567180005798951, 1, -1], [7, 2.091020224093, 2.091020224094, -1, 1]];

// Plot: u = l/d from 0 to 1, rows d = 2 (bottom) to 10 (top).
const PX0 = 636, PW = 544, ROW0 = 224, DY = 21;
const X = (u) => PX0 + PW * u, Y = (d) => ROW0 - DY * (d - 2);
const AXIS = 236, TICKS = 249, LEGEND = 267, FOOT = [287, 301, 315, 329, 343, 357, 371];
const LABX = 626;   // right edge of the row labels

function check() {
  const near = (a, b, t = 1e-12) => Math.abs(a - b) <= t;
  let all = 0, plus = 0, minus = 0, und = 0, low = 0;
  for (const [d, n, pts, p, m, u, lo] of TABLE8) {
    const [gn, s] = GRID[d];
    const cnt = (re) => (s.match(re) || []).length;
    if (gn !== n || s.length !== pts || s.length !== n - 1) throw new Error('grid size d=' + d);
    if (cnt(/[Aa]/g) !== p || cnt(/[Bb]/g) !== m || cnt(/\./g) !== u || cnt(/[ab]/g) !== lo) throw new Error('Table 8 row d=' + d);
    all += pts; plus += p; minus += m; und += u; low += lo;
  }
  if (all !== 541 || plus !== 127 || minus !== 104 || und !== 310 || low !== 14 || plus + minus !== 231) throw new Error('Table 8 totals');
  if (Object.keys(GRID).length !== 9) throw new Error('rows d = 2..10');
  // the nine cases: nu_inf > 0 in all nine; where a case is a grid point, the grid shows the same sign
  if (CASES.length !== 9) throw new Error('nine cases');
  let onGrid = 0;
  for (const [d, a, b, sg] of CASES) {
    const [n, s] = GRID[d], k = (a * n) / (b * d);
    if (!(a / b < d)) throw new Error('l < d');
    if (Number.isInteger(k)) { onGrid++; const c = s[k - 1]; if ((sg > 0 ? 'A' : 'B') !== c) throw new Error('case sign on the grid d=' + d); }
  }
  if (onGrid !== 4) throw new Error('four of the nine cases are grid points');
  // the zeros: length at most 1e-12; signs at the ends opposite; the interval lies between neighbouring grid points of
  // opposite sign (d = 5: l = 1/2 and 5/8; d = 7: l = 161/80 and 21/10)
  for (const [d, a, b, sa, sb] of ZEROS) {
    if (!(b > a && b - a <= 1e-12 + 4 * Number.EPSILON * b && sa === -sb)) throw new Error('zero interval d=' + d);
    const [n, s] = GRID[d], k = Math.floor((a / d) * n);
    if (Math.floor((b / d) * n) !== k) throw new Error('zero interval within one grid step d=' + d);
    const lo = s[k - 1], hi = s[k];
    if (!((sa > 0 ? 'A' : 'B') === lo && (sb > 0 ? 'A' : 'B') === hi)) throw new Error('grid signs round the zero d=' + d);
  }
  if (!(near(ZEROS[0][1] * 40 / 5 - 4, 0.53744, 1e-5) && near(ZEROS[1][1] * 80 / 7 - 23, 0.897, 1e-3))) throw new Error('zero positions');
  // rows and columns of the drawing
  if (!(Y(10) - 11 > 40 && Y(2) + 4 < AXIS && AXIS + 4 < TICKS - 7.5 && TICKS + 2.5 < LEGEND - 8 && LEGEND + 2.7 < FOOT[0] - 7.9)) throw new Error('rows');
  if (!(LABX + 6 < PX0 && X(1) + 4 < W - 8)) throw new Error('columns');
  return true;
}

const TEXTS = [], MARKS = [];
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

// markers: circle (K > 0), square (K < 0), filled when nu_inf > -2 (then S_inf has the sign of K), open when
// nu_inf <= -2 (sign of K only); cross: no sign certified at N = 600
const circle = (x, y, r, filled) => filled
  ? `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${TEAL}"/>`
  : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r - 0.6)}" fill="none" stroke="${TEAL}" stroke-width="1.2"/>`;
const square = (x, y, r, filled) => filled
  ? `<rect x="${f(x - r)}" y="${f(y - r)}" width="${f(2 * r)}" height="${f(2 * r)}" fill="${GOLD}"/>`
  : `<rect x="${f(x - r + 0.6)}" y="${f(y - r + 0.6)}" width="${f(2 * r - 1.2)}" height="${f(2 * r - 1.2)}" fill="none" stroke="${GOLD}" stroke-width="1.2"/>`;
const cross = (x, y, a) => `<path d="M ${f(x - a)} ${f(y - a)} L ${f(x + a)} ${f(y + a)} M ${f(x - a)} ${f(y + a)} L ${f(x + a)} ${f(y - a)}" stroke="${faint}" stroke-width="1" stroke-opacity="0.75"/>`;
const tri = (x, yTip, hw, h) => `<path d="M ${f(x - hw)} ${f(yTip - h)} L ${f(x + hw)} ${f(yTip - h)} L ${f(x)} ${f(yTip)} Z" fill="${ink}"/>`;

function grid() {
  let o = '';
  for (let d = 2; d <= 10; d++) {
    const [n, s] = GRID[d], y = Y(d), dense = n > 40;
    const r = dense ? 2.4 : 3.4, a = dense ? 1.6 : 2.3;
    o += `<line x1="${f(X(0))}" y1="${y}" x2="${f(X(1))}" y2="${y}" stroke="${faint}" stroke-width="0.5" stroke-opacity="0.35"/>`;
    for (let k = 1; k < n; k++) {
      const x = X(k / n), c = s[k - 1];
      if (c === '.') o += cross(x, y, a);
      else if (c === 'A' || c === 'a') o += circle(x, y, r, c === 'A');
      else o += square(x, y, r, c === 'B');
      MARKS.push({ x0: x - r, x1: x + r, y0: y - r, y1: y + r });
    }
    o += text(LABX, f(y + 3.6), 'd = ' + d, 10.5, dim, 'end', 'normal', 'D');
  }
  // the nine proved cases: triangles above their rows
  for (const [d, a, b] of CASES) {
    const x = X(a / b / d), yTip = Y(d) - 5;
    o += tri(x, yTip, 3, 6);
    MARKS.push({ x0: x - 3, x1: x + 3, y0: yTip - 6, y1: yTip });
  }
  o += text(f(X(2 / 9) + 8), f(Y(9) - 6), 'nine proved cases', 10, ink, 'start', 'bold', 'P');
  // the two zeros: bars at the midpoints of the intervals (their width is below the drawing's resolution)
  for (const [d, a, b] of ZEROS) {
    const x = X((a + b) / 2 / d);
    o += `<line x1="${f(x)}" y1="${f(Y(d) - 9)}" x2="${f(x)}" y2="${f(Y(d) + 5)}" stroke="${ink}" stroke-width="2.2"/>`;
    o += text(f(x), f(Y(d) + 14.5), 'at least one zero here', 10, ink, 'middle', 'bold', 'P');
  }
  // axis
  o += `<line x1="${f(X(0))}" y1="${AXIS}" x2="${f(X(1))}" y2="${AXIS}" stroke="${faint}" stroke-width="1"/>`;
  for (const [u, lab] of [[0, '0'], [0.25, '0.25'], [0.5, '0.5'], [0.75, '0.75'], [1, '1']]) {
    o += `<line x1="${f(X(u))}" y1="${AXIS}" x2="${f(X(u))}" y2="${AXIS + 4}" stroke="${faint}" stroke-width="1"/>`;
    o += text(f(X(u)), TICKS, lab, 10, dim, 'middle', 'normal', 'P');
  }
  o += text(LABX, TICKS, 'ℓ/d', 10.5, dim, 'end', 'bold', 'D');
  return o;
}

function diagram() {
  let o = '';
  o += text(586, 30, 'THE SIGN OF K AT 541 GRID POINTS ℓ = dk/n, 2 ≤ d ≤ 10, CERTIFIED IN BALL ARITHMETIC', 10.5, TEAL, 'start', 'bold', 'R');
  o += grid();
  // legend row
  const ly = LEGEND - 3.5;
  o += circle(594, ly, 3.4, true) + text(602, LEGEND, 'K &gt; 0', 10.5, dim, 'start', 'normal', 'F');
  o += square(652, ly, 3.4, true) + text(660, LEGEND, 'K &lt; 0', 10.5, dim, 'start', 'normal', 'F');
  o += circle(712, ly, 3.4, false) + square(724, ly, 3.4, false) + text(732, LEGEND, 'open: ν∞ ≤ −2, the sign of K only', 10.5, dim, 'start', 'normal', 'F');
  o += cross(916, ly, 2.6) + text(924, LEGEND, 'no sign certified at N = 600', 10.5, dim, 'start', 'normal', 'F');
  // footnotes
  const S = ['S', ['∞']], NU = ['ν', ['∞']];
  const FN = [
    ['Each marker is a statement about one grid point only; nothing is claimed between grid points. K is the'],
    ['growth constant of the formal invariant curve at the saddle-node P', ['2'], ' of the limiting problem at the speed'],
    ['r*. Its sign is certified at 231 of 541 points (N = 600; one implementation). Where '].concat(NU, [' &gt; −2, '], S, [' is a']),
    ['positive multiple of K (Theorem 4) and has its sign. Triangles: the nine pairs of Theorem 5, certified by'],
    ['two separately written implementations that share one arithmetic library. Bars: intervals of length at'],
    ['most 10', ['−12', '^'], ' in which '].concat(S, [' has at least one zero (Theorem 6; d = 5, ℓ ≈ 0.5672 and d = 7, ℓ ≈ 2.0910). For the']),
    ['reading of the source’s definitions fixed in the paper; data: Figure 1 and Tables 3, 7 and 8 of the paper.']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10.5, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], D: [578, LABX + 1], P: [PX0 - 4, X(1) + 8], F: [580, W - 8] };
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
  // no two labels on the right overlap, and no label on the right covers a marker or a triangle
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
  for (const b of right) for (const m of MARKS) {
    if (b.x0 < m.x1 && m.x0 < b.x1 && b.y0 < m.y1 && m.y0 < b.y1) throw new Error('label covers a marker: ' + b.s);
  }
}

function render() {
  let s = '';
  s += text(40, 64, 'When can a gas implode smoothly?', 27, ink, 'start', 'bold');
  s += text(40, 98, 'A number that must not be zero', 27, ink, 'start', 'bold');
  s += text(40, 128, 'a computer-assisted proof in nine cases, and two zeros', 16, TEAL);
  // the publication brief's statement
  const body = ['Smooth implosion profiles for a compressible gas are',
    'constructed under one condition: a number called S∞',
    'must not be zero. The source supports this by numerical',
    'computation. This release proves that S∞ is non-zero in',
    'nine cases with a rigorous computer check, and that it',
    'vanishes at least once in dimensions five and seven.'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  // the brief's caveat, then the status line
  const caveat = ['For the reading of the source’s definitions fixed in the paper. Uniqueness of the',
    'zeros is not proved; the second-speed results rest on unverified conditions.',
    'AI-assisted; checked internally through AI-model passes, which are not independent',
    'human checks; is not peer reviewed; not formalised in a proof assistant.'];
  caveat.forEach((l, i) => { s += text(40, 310 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; MARKS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the non-vanishing condition for smooth implosion profiles of a compressible gas. Headline: When can a gas implode smoothly? A number that must not be zero. Below it: a computer-assisted proof in nine cases, and two zeros. Text: smooth implosion profiles for a compressible gas are constructed under one condition, that a number called S-infinity must not be zero; the source supports this by numerical computation; this release proves that S-infinity is non-zero in nine cases with a rigorous computer check, and that it vanishes at least once in dimensions five and seven. A note says that this holds for the reading of the source\'s definitions fixed in the paper, that uniqueness of the zeros is not proved, that the second-speed results rest on unverified conditions, and the status: AI-assisted; checked internally through AI-model passes, which are not independent human checks; is not peer reviewed; not formalised in a proof assistant. Right, under the heading the sign of K at 541 grid points l = dk/n, 2 <= d <= 10, certified in ball arithmetic, is a chart with nine rows, one for each dimension d from 2 at the bottom to 10 at the top, and a horizontal axis l/d from 0 to 1. Teal circles mark points where K is positive and gold squares points where K is negative; grey crosses mark points where no sign was certified at N = 600. On every row the certified markers fill the left part of the axis, up to l/d of about 0.3 to 0.44, and crosses fill the rest. Rows 2, 3, 4 and 8 are all circles; row 6 is all squares; row 5 has four circles and then squares; row 7 has squares and then circles; row 9 has circles, the five leftmost open; row 10 has squares, the nine leftmost open. Open markers are points where nu-infinity is at most -2, where only the sign of K is certified. Small white triangles above the rows mark the nine proved cases, labelled nine proved cases: at d = 2 and 3 near l/d = 0.05 and 0.03, three at d = 5 near l/d = 0.1, and one each at d = 6, 7, 8 and 9 between l/d = 0.17 and 0.25. Two short white vertical bars, each labelled at least one zero here, sit where the signs change: on row 5 at l/d of about 0.113, between the last circle and the next square, and on row 7 at l/d of about 0.299, between the last square and the next circle. A legend explains the circles, squares, open markers and crosses. Footnotes: each marker is a statement about one grid point only, and nothing is claimed between grid points; K is the growth constant of the formal invariant curve at the saddle-node P2 of the limiting problem at the speed r*; its sign is certified at 231 of 541 points (N = 600, one implementation); where nu-infinity > -2, S-infinity is a positive multiple of K (Theorem 4) and has its sign; the triangles are the nine pairs of Theorem 5, certified by two separately written implementations that share one arithmetic library; the bars are intervals of length at most 10^-12 in which S-infinity has at least one zero (Theorem 6; d = 5, l about 0.5672, and d = 7, l about 2.0910); for the reading of the source\'s definitions fixed in the paper; data from Figure 1 and Tables 3, 7 and 8 of the paper.';

// Thumbnail hero: the rows d = 2 to 10 of signs, with the nine triangles and the two bars.
const thumbnailHero = () => {
  check();
  const x = (u) => 40 + 500 * u, y = (d) => 250 - 24 * (d - 2);
  let o = '';
  for (let d = 2; d <= 10; d++) {
    const [n, s] = GRID[d], r = n > 40 ? 2.4 : 4.4;   // dense rows: squares narrower than the spacing 500/80
    for (let k = 1; k < n; k++) {
      const c = s[k - 1], px = x(k / n), py = y(d);
      if (c === '.') o += `<path d="M ${f(px - 2)} ${f(py - 2)} L ${f(px + 2)} ${f(py + 2)} M ${f(px - 2)} ${f(py + 2)} L ${f(px + 2)} ${f(py - 2)}" stroke="${faint}" stroke-width="1.2"/>`;
      else if (c === 'A' || c === 'a') o += `<circle cx="${f(px)}" cy="${f(py)}" r="${r}" fill="${TEAL}"/>`;
      else o += `<rect x="${f(px - r)}" y="${f(py - r)}" width="${f(2 * r)}" height="${f(2 * r)}" fill="${GOLD}"/>`;
    }
  }
  for (const [d, a, b] of CASES) o += `<path d="M ${f(x(a / b / d) - 4.5)} ${f(y(d) - 16)} L ${f(x(a / b / d) + 4.5)} ${f(y(d) - 16)} L ${f(x(a / b / d))} ${f(y(d) - 7)} Z" fill="${ink}"/>`;
  for (const [d, a, b] of ZEROS) o += `<line x1="${f(x((a + b) / 2 / d))}" y1="${f(y(d) - 13)}" x2="${f(x((a + b) / 2 / d))}" y2="${f(y(d) + 9)}" stroke="${ink}" stroke-width="3.5"/>`;
  return `<div class="eq-label">SMOOTH IMPLOSION PROFILES · THE CONDITION S∞ ≠ 0</div>
  <svg viewBox="0 0 560 280" style="width:100%;height:200px" aria-label="Nine rows of markers, one for each dimension from 2 to 10: teal circles where the growth constant K is positive, gold squares where it is negative, grey crosses where no sign was certified; white triangles mark the nine proved cases and two white bars mark the intervals that contain at least one zero.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">S∞ ≠ 0 in nine cases</div>
  <div class="note">at least one zero for d = 5 and d = 7 · AI-assisted, unrefereed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
