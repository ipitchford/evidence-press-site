'use strict';
// Banner for one-qubit-memory-coin-bias (DOI 10.5281/zenodo.25136304).
// "This image helps the reader understand" that a clock-free device estimating a coin's bias with D memory states has
// worst-case error falling only like 1/D, that making one binary part of the memory a qubit (same total dimension D)
// makes it fall like 1/D², and that dephasing eventually undoes the gain for a design tuned for perfect coherence.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js,
// tools/one-queue-first-art.js): headline, plain statement and caveat in the left column; on the right one labelled
// log-log plot. All text goes through text(), and checkLabels() keeps every label on the canvas, clear of every other
// label and clear of every curve.
// Sources. The plot is Figure 1 of the paper (fig-risk), redrawn from the recorded values in code/figures.txt (grid
// maxima over 1,025 biases at D = 16, 32, ..., 4096). check() asserts that the classical curve equals the closed-form
// lower bound of Theorem 1 that Figure 1 plots, 1/(sqrt(6(D-1))+3)^2; that the quantum floor is 1/(12D^2); that every
// one-qubit value lies below the proved bound 161/(48K^2), D = 2(K+1), and above the floor; that the noiseless
// one-qubit curve crosses below the classical curve between D = 64 and D = 128 (only the second setting separates at
// D = 128); that the dephased curve (nu = 1e-5 per toss) lies above the noiseless one and returns above the classical
// curve for D >= 1024; and that the guaranteed reduction at D = 256 is at least 63.1%. Axes are logarithmic; no number
// is printed on the banner.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const RED = '#e8796c', GREEN = '#7fd6b6', PURPLE = '#b9a0f0', AMBER = '#f0c987';
const colors = [GREEN, RED, PURPLE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  // generous Arial widths: bold about 0.6 em per character, regular about 0.53 em
  const w = s.length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- source values: code/figures.txt (recorded output of code/figures.py) ----
const DS = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096];
const QUBIT = [5.064302e-02, 1.398322e-02, 3.458883e-03, 8.441036e-04, 2.079281e-04, 5.158177e-05, 1.284523e-05, 3.205038e-06, 8.004771e-07];
const NOISY = [5.070592e-02, 1.405635e-02, 3.543902e-03, 9.325836e-04, 3.031457e-04, 1.729079e-04, 2.387207e-04, 6.472938e-04, 2.308564e-03];
const CLASSICAL = [6.413504e-03, 3.612337e-03, 1.985493e-03, 1.067662e-03, 5.637960e-04, 2.934936e-04, 1.511242e-04, 7.718464e-05, 3.918574e-05];
const classicalLower = (D) => 1 / (Math.sqrt(6 * (D - 1)) + 3) ** 2; // the bound plotted in Figure 1 (figures.py)
const quantumFloor = (D) => 1 / (12 * D * D);
const FLOOR = DS.map(quantumFloor);

// plot frame: log2 D from 4 to 12, log10 error from -8.6 to -1
const P = { x0: 640, x1: 1150, y0: 44, y1: 334 };
const PX = (D) => P.x0 + ((Math.log2(D) - 4) / 8) * (P.x1 - P.x0);
const PY = (e) => P.y0 + ((-1 - Math.log10(e)) / 7.6) * (P.y1 - P.y0);
const SERIES = { classical: CLASSICAL, qubit: QUBIT, noisy: NOISY, floor: FLOOR };
const line = (vals) => DS.map((D, i) => [PX(D), PY(vals[i])]);

function check() {
  if (DS.length !== 9 || [QUBIT, NOISY, CLASSICAL].some((a) => a.length !== 9)) throw new Error('nine memory sizes');
  DS.forEach((D, i) => {
    if (Math.abs(CLASSICAL[i] / classicalLower(D) - 1) > 1e-6) throw new Error('classical curve is the Theorem 1 lower bound at D = ' + D);
    const K = D / 2 - 1;
    if (!(QUBIT[i] <= 161 / (48 * K * K) * (1 + 1e-6))) throw new Error('one-qubit value above the proved bound at D = ' + D);
    if (!(QUBIT[i] > quantumFloor(D))) throw new Error('one-qubit value below the quantum floor at D = ' + D);
    if (!(NOISY[i] >= QUBIT[i])) throw new Error('dephasing cannot help at D = ' + D);
  });
  const below = DS.map((D, i) => QUBIT[i] < CLASSICAL[i]);
  if (below.join() !== 'false,false,false,true,true,true,true,true,true') throw new Error('crossing must lie between D = 64 and 128');
  const noisyBelow = DS.map((D, i) => NOISY[i] < CLASSICAL[i]);
  if (noisyBelow.join() !== 'false,false,false,true,true,true,false,false,false') throw new Error('dephased curve: advantage only for 128 <= D <= 512');
  const K = 127, red = 1 - (161 / (48 * K * K)) / classicalLower(256);
  if (!(red >= 0.631)) throw new Error('guaranteed reduction at D = 256 must be at least 63.1%: ' + red);
  return true;
}

// a polyline crosses a label box?
const segHitsBox = ([ax, ay], [bx, by], B) => {
  for (let k = 0; k <= 40; k++) {
    const x = ax + ((bx - ax) * k) / 40, y = ay + ((by - ay) * k) / 40;
    if (x > B.x0 - 3 && x < B.x1 + 3 && y > B.y0 - 3 && y < B.y1 + 3) return true;
  }
  return false;
};
function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  for (const L of LABELS) {
    if (L.x1 <= 560) continue; // the left text column
    for (const k of Object.keys(SERIES)) {
      const pts = line(SERIES[k]);
      for (let i = 1; i < pts.length; i++) if (segHitsBox(pts[i - 1], pts[i], L)) throw new Error('label crosses a curve: ' + L.s + ' / ' + k);
    }
  }
  if (LABELS.filter((L) => L.x0 < 100).some((L) => L.x1 > 600)) throw new Error('left column text runs into the plot');
}

const path = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L');
function plot(labels) {
  let o = '';
  // frame: two axes with arrowheads
  o += `<path d="M${P.x0} ${P.y1 + 6}H${P.x1 + 14}M${P.x0} ${P.y1 + 6}V${P.y0 - 10}" fill="none" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.3"/>`;
  o += `<path d="M${P.x1 + 18} ${P.y1 + 6}l-8 -4v8z" fill="${dim}"/><path d="M${P.x0} ${P.y0 - 14}l-4 8h8z" fill="${dim}"/>`;
  // shaded gap between the classical curve and the noiseless one-qubit curve where the qubit wins
  const win = DS.map((D, i) => i).filter((i) => i >= 3);
  const top = win.map((i) => [PX(DS[i]), PY(CLASSICAL[i])]), bot = win.map((i) => [PX(DS[i]), PY(QUBIT[i])]).reverse();
  const cross = [PX(Math.SQRT2 * 64), PY(Math.sqrt(CLASSICAL[2] * CLASSICAL[3]) * 1.04)];
  o += `<path d="${path([cross, ...top, ...bot])}Z" fill="${GREEN}" fill-opacity="0.10"/>`;
  o += `<path d="${path(line(FLOOR))}" fill="none" stroke="${GREEN}" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/>`;
  o += `<path d="${path(line(CLASSICAL))}" fill="none" stroke="${RED}" stroke-width="3.2" stroke-linecap="round"/>`;
  o += `<path d="${path(line(NOISY))}" fill="none" stroke="${PURPLE}" stroke-width="2.2" stroke-dasharray="7 5" stroke-linecap="round"/>`;
  o += `<path d="${path(line(QUBIT))}" fill="none" stroke="${GREEN}" stroke-width="3.6" stroke-linecap="round"/>`;
  for (const [x, y] of line(QUBIT)) o += `<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="${GREEN}"/>`;
  if (!labels) return o;
  o += text(P.x0 + 14, P.y0 - 8, 'worst-case error (log scale)', 12, dim, 'start', 'bold');
  o += text(P.x1 + 6, P.y1 + 28, 'memory size D (log scale)', 12, dim, 'end', 'bold');
  const [lx, ly] = [968, PY(classicalLower(Math.pow(2, 4 + ((968 - P.x0) / (P.x1 - P.x0)) * 8)))];
  o += `<path d="M960 84L${f(lx)} ${f(ly - 3)}" stroke="${RED}" stroke-opacity="0.8" stroke-width="1.1"/><circle cx="${f(lx)}" cy="${f(ly)}" r="2.6" fill="${RED}"/>`;
  o += text(870, 62, 'ordinary memory, best possible', 13, RED, 'start', 'bold');
  o += text(870, 78, 'error ~ 1/D', 13, RED, 'start');
  o += text(1150, 96, 'with dephasing', 13, PURPLE, 'end', 'bold');
  o += text(1150, 262, 'one qubit + counter', 13, GREEN, 'end', 'bold');
  o += text(1150, 278, 'error ~ 1/D²', 12, GREEN, 'end');
  o += text(1050, 180, 'qubit wins', 11, ink, 'middle', 'bold');
  o += text(1100, 326, 'floor for any quantum memory', 12, GREEN, 'end');
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 68, 'One bit becomes a qubit:', 30, ink, 'start', 'bold');
  s += text(40, 104, 'the error falls with the square', 30, ink, 'start', 'bold');
  s += text(40, 144, 'Error of order 1/D² instead of 1/D, at the same memory size.', 14, AMBER, 'start', 'bold');
  s += text(40, 174, 'A device with no clock watches coin tosses and keeps a', 15, ink);
  s += text(40, 195, 'running estimate of the bias in D memory states. Making', 15, ink);
  s += text(40, 216, 'one binary part of that memory a qubit lets the error', 15, ink);
  s += text(40, 237, 'fall like 1/D² rather than 1/D, the best any quantum', 15, ink);
  s += text(40, 258, 'memory of that size can do, while dephasing stays small.', 15, ink);
  s += text(40, 318, 'Theoretical comparison by memory dimension. The qubit acts', 12, dim);
  s += text(40, 334, 'as one continuous quantity, so analogue memory could match it,', 12, dim);
  s += text(40, 350, 'and keeping a qubit coherent has real costs.', 12, dim);
  s += plot(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on estimating a coin\'s bias with one qubit of memory. Headline: One bit becomes a qubit: the error falls with the square. A line in amber reads: Error of order 1/D² instead of 1/D, at the same memory size. Text: a device with no clock watches coin tosses and keeps a running estimate of the bias in D memory states; making one binary part of that memory a qubit lets the error fall like 1/D² rather than 1/D, the best any quantum memory of that size can do, while dephasing stays small. A note says this is a theoretical comparison by memory dimension, that the qubit acts as one continuous quantity so analogue memory could match it, and that keeping a qubit coherent has real costs. On the right, following Figure 1 of the paper, a log-log plot of worst-case error against memory size D. A thick red line labelled "ordinary memory, best possible, error ~ 1/D" falls slowly. A green line with dots labelled "one qubit + counter, error ~ 1/D²" falls steeply and crosses below the red line; the gap between them is shaded and labelled "qubit wins". A dashed purple line labelled "with dephasing" follows the green line at first, then turns upward and rises above the red line at large D. A faint dotted green line at the bottom is labelled "floor for any quantum memory". No numbers are shown.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">FINITE MEMORY · QUANTUM ESTIMATION · DEPHASING</div>
  <svg viewBox="600 30 580 330" style="width:100%;height:200px" aria-label="A log-log plot: a red line for ordinary memory falls slowly, a green line for one qubit plus a counter falls steeply and crosses below it, and a dashed purple line for the same design under dephasing turns back upward at large memory sizes."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${plot(false)}</svg>
  <div class="eq">error ~ 1/D² with one qubit, ~ 1/D without</div>
  <div class="note">comparison by memory dimension · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
