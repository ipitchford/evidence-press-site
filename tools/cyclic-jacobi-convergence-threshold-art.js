'use strict';
// Banner for cyclic-jacobi-convergence-threshold.
// "This image helps the reader understand" where the cyclic Jacobi method stops converging for every cyclic ordering:
// for real symmetric matrices of order n <= 5 every cyclic ordering converges (n <= 3: Forsythe and Henrici 1960;
// n = 4: Begovic Kovac and Hari 2018; n = 5: Theorem A), at n = 6 the explicit ordering w6 fails from some starting
// matrix (Theorem B), and a diagonal direct summand carries the failure to every n >= 7 (Corollary 1). The failing
// orbit has no diagonal limit: its sweep starts alternate between B = K (+) [s] and DBD (Theorem B), whose off-diagonal
// sum of squares is 4.
// Layout: house banner layout, copying the structure of the newest labelled research module
// (merle-raphael-spectral-property-dimension-threshold-art.js, 23 Dec 2026). Sources: Section 1.3 of the paper
// (Theorems A and B, Corollary 1 and the paragraph after it) and Table 1 (3,628,800 words, 356 oriented classes).
// check() verifies the matrix K of Theorem B (symmetric, zero diagonal, off-diagonal sum of squares 4, characteristic
// polynomial (x+2)(x+1)(x-1)^3, i.e. eigenvalues -2, -1, 1, 1, 1), the entries where B and DBD differ (02 and 03), the
// word w6 (all 15 pairs of 0..5 once each) and 10! = 3,628,800.
const ink = '#f4f0e8', dim = '#c4c9d2', grid = '#3a4250';
const CONV = '#78b7ea', FAIL = '#f0a050', POS = '#f2d16b', NEG = '#b79cf0', SCELL = '#e9e4da', ZERO = '#232a3a';
const colors = [CONV, FAIL, POS, NEG];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Theorem B: K with h = 1/sqrt(2); B = K (+) [s] with 5 < s < 6; D = diag(1, -1, -1, -1, -1, 1).
const h = Math.SQRT1_2;
const K = [[0, 0, h, 1, 0], [0, 0, -h, 0, -1], [h, -h, 0, -h, -h], [1, 0, -h, 0, 0], [0, -1, -h, 0, 0]];
const DG = [1, -1, -1, -1, -1, 1];
const W6 = '01 02 45 15 05 35 03 13 14 04 24 25 12 23 34';
const B = (i, j) => (i < 5 && j < 5 ? K[i][j] : i === 5 && j === 5 ? 's' : 0);
const DBD = (i, j) => { const v = B(i, j); return v === 's' ? 's' : DG[i] * DG[j] * v; };
const differs = (i, j) => i !== j && B(i, j) !== 0 && DG[i] * DG[j] < 0;

function charpoly(A) { // Faddeev-LeVerrier: det(xI - A) = x^n + c[1] x^(n-1) + ... + c[n]
  const n = A.length, c = [1];
  let M = A.map((r, i) => r.map((_, j) => (i === j ? 1 : 0)));
  for (let k = 1; k <= n; k++) {
    const AM = A.map((r, i) => M[0].map((_, j) => r.reduce((s, a, l) => s + a * M[l][j], 0)));
    const ck = -AM.reduce((s, r, i) => s + r[i], 0) / k;
    c.push(ck);
    M = AM.map((r, i) => r.map((v, j) => v + (i === j ? ck : 0)));
  }
  return c;
}
function check() {
  for (let i = 0; i < 5; i++) {
    if (K[i][i] !== 0) throw new Error('K has zero diagonal');
    for (let j = 0; j < 5; j++) if (K[i][j] !== K[j][i]) throw new Error('K symmetric');
  }
  let s2 = 0;
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) s2 += K[i][j] ** 2;
  if (Math.abs(s2 - 4) > 1e-12) throw new Error('off-diagonal sum of squares of B is 4');
  const want = [1, 0, -4, 2, 3, -2]; // (x+2)(x+1)(x-1)^3
  charpoly(K).forEach((c, k) => { if (Math.abs(c - want[k]) > 1e-9) throw new Error('eigenvalues of K are -2, -1, 1, 1, 1'); });
  const diff = [];
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (differs(i, j)) diff.push(`${i}${j}`);
  if (diff.join(' ') !== '02 03') throw new Error('B and DBD differ exactly at 02 and 03');
  const pairs = W6.split(' ');
  const all = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) all.push(`${i}${j}`);
  if (pairs.length !== 15 || new Set(pairs).size !== 15 || [...pairs].sort().join() !== all.join()) throw new Error('w6 is a cyclic ordering');
  let fact = 1; for (let k = 2; k <= 10; k++) fact *= k;
  if (fact !== 3628800) throw new Error('10! = 3,628,800 words at n = 5');
  return true;
}

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- centre: the ladder of matrix orders ----
const RUNGS = [
  { n: 'n ≤ 3', ok: true, status: 'every ordering converges', src: 'Forsythe and Henrici, 1960', fresh: false },
  { n: 'n = 4', ok: true, status: 'every ordering converges', src: 'Begović Kovač and Hari, 2018', fresh: false },
  { n: 'n = 5', ok: true, status: 'every ordering converges', src: 'Theorem A: 3,628,800 orderings, 356 classes', fresh: true },
  { n: 'n = 6', ok: false, status: 'one ordering fails for some matrix', src: 'Theorem B: off-diagonal mass → 4, not 0', fresh: true },
  { n: 'n ≥ 7', ok: false, status: 'some ordering fails for some matrix', src: 'Corollary 1: add a diagonal block', fresh: false },
];
const LX0 = 612, LX1 = 914, RH = 44, TOPS = [84, 134, 184, 250, 300], THR = 239;
function ladder(w = 1, labels = true) {
  let o = '';
  RUNGS.forEach((r, k) => {
    const y = TOPS[k], c = r.ok ? CONV : FAIL;
    o += `<rect x="${LX0}" y="${y}" width="${LX1 - LX0}" height="${RH}" rx="6" fill="${c}" fill-opacity="${r.ok ? 0.16 : 0.2}" stroke="${c}" stroke-width="${f(1.3 * w)}"/>`;
    o += `<rect x="${LX0}" y="${y}" width="${f(5 * w)}" height="${RH}" fill="${c}"/>`;
    if (labels) {
      o += text(LX0 + 13, y + 21, r.n, 15, c, 'start', 'bold', 'R');
      if (r.fresh) o += text(LX0 + 13, y + 37, 'NEW', 9.5, POS, 'start', 'bold', 'R');
      o += text(LX0 + 64, y + 19, r.status, 12, ink, 'start', 'bold', 'R');
      o += text(LX0 + 64, y + 35, r.src, 10.5, dim, 'start', 'normal', 'R');
    }
  });
  o += `<line x1="${LX0 - 6}" y1="${THR}" x2="${labels ? 718 : LX1 + 6}" y2="${THR}" stroke="${ink}" stroke-width="${f(1.4 * w)}" stroke-dasharray="7 5"/>`;
  if (labels) {
    o += `<line x1="796" y1="${THR}" x2="${LX1 + 6}" y2="${THR}" stroke="${ink}" stroke-width="${f(1.4 * w)}" stroke-dasharray="7 5"/>`;
    o += text(757, THR + 4, 'threshold', 10.5, ink, 'middle', 'bold', 'R');
    o += text(LX0, 44, 'Does every cyclic ordering converge?', 13, ink, 'start', 'bold', 'R');
    o += text(LX0, 62, 'By the order n of the real symmetric matrix', 10.5, dim, 'start', 'normal', 'R');
  }
  return o;
}

// ---- far right: the two limits of the failing 6 x 6 orbit ----
const CELL = 14, MY = 100, MX = [938, 1062];
function matrix(x0, g, w = 1) {
  let o = '';
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    const v = g(i, j), x = x0 + j * CELL, y = MY + i * CELL;
    let fill = ZERO, op = 0.9;
    if (v === 's') { fill = SCELL; op = 1; } else if (v > 0) { fill = POS; op = v > 0.9 ? 0.95 : 0.6; } else if (v < 0) { fill = NEG; op = v < -0.9 ? 0.95 : 0.6; }
    o += `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" fill="${fill}" fill-opacity="${op}" stroke="${grid}" stroke-width="${f(0.6 * w)}"/>`;
  }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (differs(i, j))
    o += `<rect x="${x0 + j * CELL + 1}" y="${MY + i * CELL + 1}" width="${CELL - 2}" height="${CELL - 2}" fill="none" stroke="${ink}" stroke-width="${f(1.6 * w)}"/>`;
  o += `<text x="${x0 + 5 * CELL + CELL / 2}" y="${MY + 5 * CELL + 10.5}" fill="#14181f" font-family="${SANS}" font-size="10" font-weight="bold" text-anchor="middle">s</text>`;
  return o;
}
function arrows(w = 1) {
  const xa = MX[0] + 6 * CELL + 8, xb = MX[1] - 8, y1 = MY + 26, y2 = MY + 58;
  let o = '';
  o += `<line x1="${xa}" y1="${y1}" x2="${xb - 6}" y2="${y1}" stroke="${ink}" stroke-width="${f(1.4 * w)}"/><path d="M${xb} ${y1} l-7 -4 v8 z" fill="${ink}"/>`;
  o += `<line x1="${xa + 6}" y1="${y2}" x2="${xb}" y2="${y2}" stroke="${ink}" stroke-width="${f(1.4 * w)}"/><path d="M${xa} ${y2} l7 -4 v8 z" fill="${ink}"/>`;
  return o;
}
function panelC() {
  const X = 934, cB = MX[0] + 3 * CELL, cD = MX[1] + 3 * CELL; let o = '';
  o += text(X, 44, 'At n = 6: no diagonal limit', 13, FAIL, 'start', 'bold', 'C');
  o += text(X, 62, 'Sweep starts alternate between', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 77, 'two limits (Theorem B):', 10.5, dim, 'start', 'normal', 'C');
  o += matrix(MX[0], B) + matrix(MX[1], DBD) + arrows();
  o += text(f((MX[0] + 6 * CELL + MX[1]) / 2), MY + 20, 'sweep', 9, dim, 'middle', 'normal', 'C');
  o += text(f(cB), MY + 6 * CELL + 17, 'B', 12, ink, 'middle', 'bold', 'C');
  o += text(f(cD), MY + 6 * CELL + 17, 'DBD', 12, ink, 'middle', 'bold', 'C');
  o += text(f(cB), MY + 6 * CELL + 31, 'even sweeps', 10, dim, 'middle', 'normal', 'C');
  o += text(f(cD), MY + 6 * CELL + 31, 'odd sweeps', 10, dim, 'middle', 'normal', 'C');
  o += text(X, 244, 'Off-diagonal sum of squares → 4, not 0;', 10.5, ink, 'start', 'normal', 'C');
  o += text(X, 259, 'the limits differ in the outlined entries.', 10.5, ink, 'start', 'normal', 'C');
  const LY = 288;
  [[POS, 0.95, 'positive (1 or 1/√2)'], [NEG, 0.95, 'negative (−1 or −1/√2)'], [SCELL, 1, 's, between 5 and 6']].forEach(([c, op, s], k) => {
    o += `<rect x="${X}" y="${LY + 16 * k - 9}" width="10" height="10" fill="${c}" fill-opacity="${op}"/>`;
    o += text(X + 16, LY + 16 * k, s, 10.5, dim, 'start', 'normal', 'C');
  });
  o += text(X, 352, 'All other entries are 0, including', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 367, 'five of the six diagonal entries.', 10.5, dim, 'start', 'normal', 'C');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 598], R: [600, 924], C: [928, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.25 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Every ordering converges up to 5×5.', 27, ink, 'start', 'bold');
  s += text(40, 106, 'At 6×6, one can fail.', 27, ink, 'start', 'bold');
  s += text(40, 150, 'The cyclic Jacobi method finds the eigenvalues of a symmetric', 15, ink);
  s += text(40, 171, 'matrix by rotating away its off-diagonal entries, one pair at a', 15, ink);
  s += text(40, 192, 'time, in a fixed repeating order. Since 1960 it has been asked', 15, ink);
  s += text(40, 213, 'whether every such ordering works. For matrices up to 5×5 every', 15, ink);
  s += text(40, 234, 'ordering converges; for 6×6 an explicit ordering fails from some', 15, ink);
  s += text(40, 255, 'starting matrix, so six is the threshold.', 15, ink);
  s += text(40, 322, 'Both proofs are computer-assisted (exact algebra; interval arithmetic).', 12, dim);
  s += text(40, 338, 'Larger nonconvergent examples were announced by Mascarenhas in 1995.', 12, dim);
  s += text(40, 354, 'AI-assisted, internally checked; not peer reviewed.', 12, dim);
  s += ladder();
  s += panelC();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the convergence of the cyclic Jacobi method for real symmetric matrices. Headline: Every ordering converges up to 5x5. At 6x6, one can fail. Text: the cyclic Jacobi method finds the eigenvalues of a symmetric matrix by rotating away its off-diagonal entries, one pair at a time, in a fixed repeating order; since 1960 it has been asked whether every such ordering works; for matrices up to 5x5 every ordering converges, and for 6x6 an explicit ordering fails from some starting matrix, so six is the threshold. A note says that both proofs are computer-assisted (exact algebra; interval arithmetic), that larger nonconvergent examples were announced by Mascarenhas in 1995, and that the work is AI-assisted, internally checked and not peer reviewed. Centre, a ladder of matrix orders: n at most 3, every ordering converges (Forsythe and Henrici, 1960); n = 4, every ordering converges (Begovic Kovac and Hari, 2018); n = 5, every ordering converges (new, Theorem A: 3,628,800 orderings in 356 classes); a dashed line marks the threshold; n = 6, one ordering fails for some matrix (new, Theorem B: the off-diagonal mass tends to 4, not 0); n at least 7, some ordering fails for some matrix (Corollary 1: add a diagonal block). The converging rungs are blue and the failing rungs orange. Right, the two limits of the failing 6x6 orbit from Theorem B, drawn as 6x6 grids: the matrices at even sweep starts tend to B and those at odd sweep starts tend to DBD, with arrows for one sweep each way; positive entries 1 or 1/sqrt 2 are gold, negative entries violet, the last diagonal entry is s between 5 and 6, and all other entries, including five of the six diagonal entries, are 0. The two limits differ in the outlined entries 02 and 03; the off-diagonal sum of squares is 4, not 0.';

// Thumbnail: the ladder as a horizontal strip of five tiles with the threshold between 5 and 6.
const thumbnailHero = () => {
  check();
  const TX = [10, 88, 166, 262, 340], TW = 70;
  let g = '';
  RUNGS.forEach((r, k) => {
    const c = r.ok ? CONV : FAIL, x = TX[k];
    g += `<rect x="${x}" y="22" width="${TW}" height="88" rx="8" fill="${c}" fill-opacity="${r.ok ? 0.2 : 0.26}" stroke="${c}" stroke-width="2"/>`;
    g += `<text x="${x + TW / 2}" y="62" fill="${c}" font-family="${SANS}" font-size="19" font-weight="bold" text-anchor="middle">${r.n}</text>`;
    g += `<text x="${x + TW / 2}" y="88" fill="#f4f0e8" font-family="${SANS}" font-size="11" text-anchor="middle">${r.ok ? 'converges' : 'can fail'}</text>`;
  });
  g += '<line x1="249" y1="10" x2="249" y2="122" stroke="#f4f0e8" stroke-width="2" stroke-dasharray="7 5"/>';
  return `<div class="eq-label">CYCLIC JACOBI · BY MATRIX ORDER n</div>
  <svg viewBox="0 0 420 132" style="width:100%;height:200px" aria-label="Every cyclic ordering converges for matrices of order at most five; from order six some ordering can fail.">${g}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">converges for n ≤ 5,<br>can fail for n ≥ 6</div>
  <div class="note">computer-assisted proofs · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
