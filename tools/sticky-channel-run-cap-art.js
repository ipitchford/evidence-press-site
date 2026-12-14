'use strict';
// Banner for sticky-channel-run-cap (DOI 10.5281/zenodo.25213196).
// "This image helps the reader understand" that when runs are capped (here at N = 16) the best code for the binary
// sticky channel with Bernoulli extensions uses every run length except in a window of extension probabilities around
// the plateau [phi^-2, 1/2], where it uses odd lengths followed by one block of consecutive lengths at the top
// (Corollary 4.2(iii)); and that the closed form for small p of Bouette et al. is an upper bound above the capped
// capacity (0.4711576451 against 0.4004242372 bits at p = 1/4, N = 2; Table 3).
// Source of the grid: the right panel of Figure 1 of the paper, recomputed with the package's own rule
// (code/figure.py, used_lengths(p, 16), Corollary 4.2) for p = 0.30, 0.31, ..., 0.56 on the frozen candidate bytes.
// check() asserts: the p = 0.45 column equals the line "support at p=0.45, N=16: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16]"
// of data/figure.txt; every column outside the window uses all 16 lengths; inside the window only even lengths are
// missing, odd lengths are always used and the used lengths above the last odd singleton form one consecutive block
// ending at 16; the window lies between phi^-2 rounded down to the grid and 1/2; and the two printed numbers round
// the Table 3 enclosures. checkLabels() keeps every label inside the canvas (including the rotated axis label), clear
// of the left column and of every other label.
// Reference: house banner layout of tools/discoveries-groups-art.js and tools/one-queue-first-art.js (dark ground,
// sky, amber and rose ink; headline, statement and caveat on the left, a labelled source-backed diagram on the right).
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420', CELL_OFF = '#2c2434';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#a9cdf2';
const colors = [SKY, AMBER, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const W = 1200, H = 400;
const PHI = (1 + Math.sqrt(5)) / 2;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', extra = '', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${extra}>${s}</text>`;
};
// Support of the optimal input at N = 16 (Corollary 4.2), from code/figure.py used_lengths(p, 16); columns not listed use 1..16.
const N = 16;
const PS = Array.from({ length: 27 }, (_, k) => Math.round((0.30 + 0.01 * k) * 100) / 100);
const WINDOW = {
  0.39: [1, 3, 5, 7, 9, 11, 12, 13, 14, 15, 16], 0.40: [1, 3, 5, 7, 9, 11, 12, 13, 14, 15, 16],
  0.41: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16], 0.42: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16], 0.43: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16],
  0.44: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16], 0.45: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16], 0.46: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16],
  0.47: [1, 3, 5, 7, 9, 11, 13, 14, 15, 16], 0.48: [1, 3, 5, 7, 9, 11, 12, 13, 14, 15, 16], 0.49: [1, 3, 5, 7, 9, 11, 12, 13, 14, 15, 16],
};
const ALL = Array.from({ length: N }, (_, i) => i + 1);
const support = (p) => WINDOW[p] || ALL;
// Table 3, p = 1/4, N = 2 (bits per written symbol): capacity enclosure and eq. (26) root.
const CAP = 0.4004242372, EQ26 = 0.4711576451;

function check() {
  if (PS.length !== 27 || PS[0] !== 0.3 || PS[26] !== 0.56) throw new Error('p grid');
  if (JSON.stringify(support(0.45)) !== JSON.stringify([1, 3, 5, 7, 9, 11, 13, 14, 15, 16])) throw new Error('p = 0.45 column differs from data/figure.txt');
  const win = PS.filter((p) => support(p).length < N);
  if (Object.keys(WINDOW).length !== win.length) throw new Error('window keys must be grid points');
  const lo = Math.min(...win), hi = Math.max(...win);
  if (!(lo >= Math.floor(100 / PHI ** 2) / 100 && hi < 0.5)) throw new Error('window must lie in [phi^-2, 1/2) on the grid');
  for (const p of PS) {
    const s = support(p);
    if (p < lo || p > hi) { if (s.length !== N) throw new Error('full support expected at ' + p); continue; }
    for (let x = 1; x <= N; x += 2) if (!s.includes(x)) throw new Error('odd length missing at ' + p);
    if (s.some((x) => x < 1 || x > N)) throw new Error('length out of range');
    // terminal block: the used lengths from the first used even length onwards are consecutive up to N
    const firstEven = s.find((x) => x % 2 === 0);
    const block = s.filter((x) => x >= firstEven - 1);
    for (let i = 1; i < block.length; i++) if (block[i] !== block[i - 1] + 1) throw new Error('terminal block not consecutive at ' + p);
    if (block[block.length - 1] !== N) throw new Error('block must end at N');
    if (s.filter((x) => x < firstEven - 1).some((x) => x % 2 === 0)) throw new Error('even length below the block at ' + p);
  }
  if (CAP.toFixed(3) !== '0.400' || EQ26.toFixed(3) !== '0.471' || !(EQ26 > CAP)) throw new Error('Table 3 numbers');
  return win.length;
}

// Geometry of the grid.
const G = { x0: 668, y0: 92, cw: 16, ch: 14 };
const colX = (k) => G.x0 + k * G.cw;
const pX = (p) => G.x0 + ((p - 0.30) / 0.01 + 0.5) * G.cw;
const rowY = (len) => G.y0 + (N - len) * G.ch;
const gridBottom = G.y0 + N * G.ch;

function grid(s = 1, dx = 0, dy = 0) {
  let o = '';
  PS.forEach((p, k) => {
    const used = support(p);
    for (let len = 1; len <= N; len++) {
      const on = used.includes(len);
      o += `<rect x="${(dx + colX(k) + 1).toFixed(1)}" y="${(dy + rowY(len) + 1).toFixed(1)}" width="${G.cw - 2}" height="${G.ch - 2}" rx="${(2 * s).toFixed(1)}" fill="${on ? SKY : CELL_OFF}" fill-opacity="${on ? 0.92 : 1}"${on ? '' : ` stroke="${ROSE}" stroke-opacity="0.35" stroke-width="0.8"`}/>`;
    }
  });
  for (const p of [1 / PHI ** 2, 0.5]) {
    const x = dx + pX(p);
    o += `<line x1="${x.toFixed(1)}" y1="${(dy + G.y0 - 6).toFixed(1)}" x2="${x.toFixed(1)}" y2="${(dy + gridBottom + 6).toFixed(1)}" stroke="${ROSE}" stroke-width="${(1.6 * s).toFixed(1)}" stroke-dasharray="3 3"/>`;
  }
  return o;
}

// Labels with an estimated box for checkLabels(): [x, y, string, size, color, anchor, weight, rotate?]
function labels() {
  const L = [];
  const add = (x, y, s, size, color, anchor = 'start', weight = 'normal', rot = 0) => L.push({ x, y, s, size, color, anchor, weight, rot });
  add(G.x0 + 27 * G.cw / 2, 50, 'Run lengths the best code uses, cap N = 16', 15, ink, 'middle', 'bold');
  add(pX(0.44), 76, 'odd lengths, then one block at the top', 12.5, AMBER, 'middle', 'bold');
  for (const len of [1, 4, 8, 12, 16]) add(G.x0 - 8, rowY(len) + G.ch / 2 + 4, String(len), 12, dim, 'end');
  add(626, G.y0 + N * G.ch / 2, 'run length', 13, dim, 'middle', 'bold', -90);
  add(pX(0.30), gridBottom + 22, '0.30', 12, dim, 'middle');
  add(pX(1 / PHI ** 2) - 6, gridBottom + 22, 'φ⁻² ≈ 0.38', 12, ROSE, 'middle');
  add(pX(0.5) + 4, gridBottom + 22, '1/2', 12, ROSE, 'middle');
  add(pX(0.56), gridBottom + 22, '0.56', 12, dim, 'middle');
  add(G.x0 + 27 * G.cw / 2, gridBottom + 46, 'extension probability p', 13, dim, 'middle', 'bold');
  add(G.x0 + 27 * G.cw + 14, rowY(16) + 11, 'used', 12, SKY, 'start', 'bold');
  add(G.x0 + 27 * G.cw + 14, rowY(14) + 11, 'not used', 12, ROSE, 'start', 'bold');
  return L;
}
const box = (l) => {
  const w = 0.56 * l.size * [...l.s].length, h = l.size;
  let x = l.anchor === 'middle' ? l.x - w / 2 : l.anchor === 'end' ? l.x - w : l.x;
  if (l.rot) return { x: l.x - h, y: l.y - w / 2, w: h * 1.2, h: w };
  return { x, y: l.y - h, w, h: h * 1.25 };
};
function checkLabels() {
  const L = labels(), B = L.map(box);
  B.forEach((b, i) => {
    if (b.x < 4 || b.y < 4 || b.x + b.w > W - 4 || b.y + b.h > H - 4) throw new Error('label outside canvas: ' + L[i].s);
    if (b.x < 560) throw new Error('label enters the left column: ' + L[i].s);
  });
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    const a = B[i], b = B[j];
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) throw new Error(`labels overlap: ${L[i].s} / ${L[j].s}`);
  }
  // labels above the grid must not touch it; labels below must clear it
  L.forEach((l, i) => { const b = B[i]; if (!l.rot && b.y < gridBottom && b.y + b.h > G.y0 - 4 && b.x < G.x0 + 27 * G.cw && b.x + b.w > G.x0) throw new Error('label over grid: ' + l.s); });
  return L.length;
}
function renderLabels() {
  return labels().map((l) => text(l.x.toFixed(1), l.y.toFixed(1), l.s, l.size, l.color, l.anchor, l.weight,
    l.rot ? ` transform="rotate(${l.rot} ${l.x.toFixed(1)} ${l.y.toFixed(1)})"` : '')).join('');
}
function legend() {
  const x = G.x0 + 27 * G.cw + 14;
  return `<rect x="${x}" y="${rowY(16) + 17}" width="${G.cw - 2}" height="${G.ch - 2}" rx="2" fill="${SKY}"/>` +
    `<rect x="${x}" y="${rowY(14) + 17}" width="${G.cw - 2}" height="${G.ch - 2}" rx="2" fill="${CELL_OFF}" stroke="${ROSE}" stroke-opacity="0.35" stroke-width="0.8"/>`;
}

const draw = () => {
  check(); checkLabels();
  let s = '';
  s += text(40, 72, 'Odd runs, then one block', 32, ink, 'start', 'bold');
  s += text(40, 108, 'when long runs are capped', 32, ink, 'start', 'bold');
  s += text(40, 150, 'Some storage systems read a run of repeated letters', 15, ink);
  s += text(40, 171, 'as longer than it was. With runs capped at N and extra', 15, ink);
  s += text(40, 192, 'copies a little less likely than not, the best code', 15, ink);
  s += text(40, 213, 'uses odd lengths and, for even N, one block at the top.', 15, ink);
  s += text(40, 234, 'A published shortcut formula is an upper bound: at', 15, ink);
  s += text(40, 255, `p = 1/4 and N = 2 it gives ${EQ26.toFixed(3)} bits per symbol;`, 15, ink);
  s += text(40, 276, `the capacity is ${CAP.toFixed(3)}.`, 15, ink);
  s += text(40, 316, 'A mathematical model: no real storage or sequencing', 12, dim);
  s += text(40, 332, 'system is claimed to follow it. Builds on a formula', 12, dim);
  s += text(40, 348, 'proved by Metya and Mukherjee. Not peer reviewed.', 12, dim);
  s += grid() + legend() + renderLabels();
  return s;
};

const description = 'Banner for a paper on the capacity of sticky channels, where runs of repeated symbols may be read as longer than written, when the writer caps the run length. Headline: Odd runs, then one block when long runs are capped. Text: some storage systems read a run of repeated letters as longer than it was; with runs capped at N and extra copies a little less likely than not, the best code uses odd lengths and, for even N, one block of consecutive lengths at the top; a published shortcut formula is an upper bound: at p = 1/4 and N = 2 it gives 0.471 bits per symbol, while the capacity is 0.400. A note says the work is a mathematical model that no real storage or sequencing system is claimed to follow, that it builds on a formula proved by Metya and Mukherjee, and that it is not peer reviewed. On the right, a grid titled "Run lengths the best code uses, cap N = 16" has run lengths 1 to 16 upwards and extension probability p from 0.30 to 0.56 across. Blue cells mark lengths the best code uses; dark cells outlined in pink mark lengths it does not use. Every length is used except in a window between dashed pink lines at φ⁻² ≈ 0.38 and 1/2, where the even lengths 2 to 10 or 2 to 12 drop out, labelled "odd lengths, then one block at the top". The grid is the right panel of Figure 1 of the paper, recomputed with its rule.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">STICKY CHANNEL · RUN-LENGTH CAP · CAPACITY</div>
  <svg viewBox="640 80 470 250" style="width:100%;height:200px" aria-label="A grid of run lengths 1 to 16 against extension probability: blue cells for lengths the best code uses, dark cells for unused lengths; inside a window near the plateau the even lengths drop out, leaving odd lengths and one block at the top.">${grid()}</svg>
  <div class="eq">odd lengths, then one block at the top</div>
  <div class="note">exact capped capacities · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
