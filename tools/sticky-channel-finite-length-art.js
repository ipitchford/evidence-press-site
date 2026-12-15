'use strict';
// Banner for sticky-channel-finite-length (DOI 10.5281/zenodo.25214363).
// "This image helps the reader understand" that for the binary sticky channel with Bernoulli run stretching, blocks of
// practical length must stay a square-root amount below capacity when the stretching probability p lies off the
// plateau (p = 0.10 and p = 0.75), while on the plateau (p = 0.45) a zero-error code that uses only odd run lengths
// already sits on its capacity log2(phi) = 0.694 from n = 100 on (Theorems 6.1 and 6.4; Figure 1, left panel).
// Source of the curves: the left panel of Figure 1 of the paper (code/figure.py). For p = 0.10 and p = 0.75 the rate is
// the normal approximation C + z sqrt(V/n) + (1/2) log2(n)/n bits per written symbol at error 1e-3, with C and V as
// printed in data/figure_data.txt; for p = 0.45 it is the exact rate log2(2 F_n)/n of the zero-error odd-run code.
// check() recomputes all nine rates printed in data/figure_data.txt (labelled n = 100, 1000, 10000; figure.py evaluates
// them at its grid points n = 101, 1016, 10000) to their six printed significant figures, and the three capacities. checkLabels() keeps every label (including the rotated axis label)
// inside the 1200 x 400 canvas, clear of the left column, of the plot frame and of every other label, and checks that
// each curve label sits beside its own capacity line.
// Layout: house banner layout of tools/discoveries-groups-art.js and tools/one-queue-first-art.js (dark ground, sky,
// amber and rose ink; headline, statement and caveat on the left, a labelled source-backed diagram on the right).
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420', FRAME = '#4a3f55';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#a9cdf2';
const colors = [SKY, AMBER, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const W = 1200, H = 400;
const LN2 = Math.log(2);
const PHI = (1 + Math.sqrt(5)) / 2;
const Z = -3.090232306167813; // Phi^-1(1e-3)
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', extra = '', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${extra}>${s}</text>`;
};

// data/figure_data.txt (capacities in bits per written symbol, dispersions in bits^2, rates at the grid points 101, 1016, 10000).
const DATA = {
  0.1: { C: 0.819414, V: 0.225228, rates: ['0.706447', '0.77832', '0.805413'], color: SKY },
  0.75: { C: 0.758192, V: 0.269775, rates: ['0.631444', '0.712753', '0.742806'], color: ROSE },
};
const PLATEAU = { C: 0.694242, rates: ['0.692648', '0.694083', '0.694226'], color: AMBER };
const sig6 = (x) => Number(x.toPrecision(6)).toString();
const rateNormal = (p, n) => DATA[p].C + Z * Math.sqrt(DATA[p].V / n) + 0.5 * Math.log(n) / (n * LN2);
function logFib(n) { // log F_n, F_1 = F_2 = 1, exact recurrence in scaled floating point
  let a = 1, b = 1, s = 0;
  for (let i = 0; i < n - 2; i++) { [a, b] = [b, a + b]; if (b > 1e100) { a /= 1e100; b /= 1e100; s += 100 * Math.log(10); } }
  return Math.log(b) + s;
}
const ratePlateau = (n) => (LN2 + logFib(n)) / (n * LN2);

// figure.py prints the rate at the first point of its grid unique(round(logspace(1, 4, 300))) at or above 100, 1000 and
// 10000, that is at n = 101, 1016 and 10000; check() rebuilds that grid and asserts those three block lengths.
const FIGGRID = [...new Set(Array.from({ length: 300 }, (_, k) => Math.round(10 ** (1 + 3 * k / 299))))].sort((a, b) => a - b);
const atOrAbove = (k) => FIGGRID.find((n) => n >= k);
function check() {
  const NS = [100, 1000, 10000].map(atOrAbove);
  if (NS.join() !== '101,1016,10000') throw new Error('figure grid points ' + NS.join());
  for (const p of [0.1, 0.75]) NS.forEach((n, i) => {
    const r = rateNormal(p, n), want = Number(DATA[p].rates[i]);
    if (Math.abs(r - want) > 2e-6) throw new Error(`p=${p} n=${n}: ${r} vs ${want}`);
  });
  NS.forEach((n, i) => { if (sig6(ratePlateau(n)) !== PLATEAU.rates[i]) throw new Error(`plateau n=${n}: ${sig6(ratePlateau(n))}`); });
  if (sig6(Math.log(PHI) / LN2) !== String(PLATEAU.C)) throw new Error('plateau capacity log2(phi)');
  if (DATA[0.1].C.toFixed(3) !== '0.819' || DATA[0.75].C.toFixed(3) !== '0.758' || PLATEAU.C.toFixed(3) !== '0.694') throw new Error('printed capacities');
  // the plateau code is within 0.002 bits per symbol of capacity from n = 100, the off-plateau curves are not
  if (!(PLATEAU.C - ratePlateau(100) < 0.002 && DATA[0.1].C - rateNormal(0.1, 100) > 0.1 && DATA[0.75].C - rateNormal(0.75, 100) > 0.1)) throw new Error('back-off contrast');
  return 9;
}

// Plot geometry: log10 n from 2 to 4 across, rate from 0.58 to 0.84 bits upwards.
const P = { x0: 676, x1: 1000, y0: 78, y1: 322, lo: 0.58, hi: 0.84 };
const X = (n) => P.x0 + (Math.log10(n) - 2) / 2 * (P.x1 - P.x0);
const Y = (r) => P.y1 - (r - P.lo) / (P.hi - P.lo) * (P.y1 - P.y0);
const NGRID = Array.from({ length: 121 }, (_, k) => 10 ** (2 + k / 60));
const path = (f) => NGRID.map((n, k) => `${k ? 'L' : 'M'}${X(n).toFixed(1)},${Y(f(Math.round(n))).toFixed(1)}`).join('');

function plot() {
  let o = `<rect x="${P.x0}" y="${P.y0}" width="${P.x1 - P.x0}" height="${P.y1 - P.y0}" fill="none" stroke="${FRAME}" stroke-width="1"/>`;
  for (const r of [0.6, 0.7, 0.8]) o += `<line x1="${P.x0}" y1="${Y(r).toFixed(1)}" x2="${P.x1}" y2="${Y(r).toFixed(1)}" stroke="${FRAME}" stroke-width="0.6"/>`;
  for (const n of [1000]) o += `<line x1="${X(n).toFixed(1)}" y1="${P.y0}" x2="${X(n).toFixed(1)}" y2="${P.y1}" stroke="${FRAME}" stroke-width="0.6"/>`;
  const cap = (c, color) => `<line x1="${P.x0}" y1="${Y(c).toFixed(1)}" x2="${P.x1}" y2="${Y(c).toFixed(1)}" stroke="${color}" stroke-width="1.2" stroke-dasharray="4 4" stroke-opacity="0.8"/>`;
  o += cap(DATA[0.1].C, SKY) + cap(DATA[0.75].C, ROSE) + cap(PLATEAU.C, AMBER);
  o += `<path d="${path((n) => rateNormal(0.1, n))}" fill="none" stroke="${SKY}" stroke-width="3"/>`;
  o += `<path d="${path((n) => rateNormal(0.75, n))}" fill="none" stroke="${ROSE}" stroke-width="3"/>`;
  o += `<path d="${path(ratePlateau)}" fill="none" stroke="${AMBER}" stroke-width="3"/>`;
  return o;
}

function labels() {
  const L = [];
  const add = (x, y, s, size, color, anchor = 'start', weight = 'normal', rot = 0, kind = '') => L.push({ x, y, s, size, color, anchor, weight, rot, kind });
  add(P.x0, 50, 'Rate at error 10⁻³ against block length, binary runs', 15, ink, 'start', 'bold');
  for (const r of [0.6, 0.7, 0.8]) add(P.x0 - 8, Y(r) + 4, r.toFixed(2), 12, dim, 'end');
  add(636, (P.y0 + P.y1) / 2, 'bits per written letter', 13, dim, 'middle', 'bold', -90);
  add(X(100), P.y1 + 20, '100', 12, dim, 'middle');
  add(X(1000), P.y1 + 20, '1,000', 12, dim, 'middle');
  add(X(10000), P.y1 + 20, '10,000', 12, dim, 'middle');
  add((P.x0 + P.x1) / 2, P.y1 + 44, 'block length n (written letters, log scale)', 13, dim, 'middle', 'bold');
  add(P.x1 + 10, Y(DATA[0.1].C) + 4, 'p = 0.10: capacity 0.819', 12, SKY, 'start', 'bold', 0, 'cap0.1');
  add(P.x1 + 10, Y(DATA[0.75].C) + 4, 'p = 0.75: capacity 0.758', 12, ROSE, 'start', 'bold', 0, 'cap0.75');
  add(P.x1 + 10, Y(PLATEAU.C) + 4, 'p = 0.45: capacity 0.694', 12, AMBER, 'start', 'bold', 0, 'cap0.45');
  add(X(118), Y(0.598), 'square-root back-off', 12.5, ROSE, 'start', 'bold');
  add(X(700), Y(0.672), 'no back-off on the plateau', 11.5, AMBER, 'start', 'bold');
  add(X(700), Y(0.655), '(error-free odd-run code)', 11.5, AMBER, 'start', 'normal');
  return L;
}
const box = (l) => {
  const w = 0.56 * l.size * [...l.s].length, h = l.size;
  const x = l.anchor === 'middle' ? l.x - w / 2 : l.anchor === 'end' ? l.x - w : l.x;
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
  // in-plot labels stay inside the frame and clear of every curve; out-of-plot labels stay outside the frame
  const inPlot = (b) => b.x < P.x1 && b.x + b.w > P.x0 && b.y < P.y1 && b.y + b.h > P.y0;
  L.forEach((l, i) => {
    const b = B[i];
    if (!inPlot(b)) return;
    if (b.x < P.x0 || b.x + b.w > P.x1 || b.y < P.y0 || b.y + b.h > P.y1) throw new Error('label crosses the plot frame: ' + l.s);
    for (const f of [(n) => rateNormal(0.1, n), (n) => rateNormal(0.75, n), ratePlateau]) {
      for (const n of NGRID) {
        const x = X(n), y = Y(f(Math.round(n)));
        if (x > b.x - 2 && x < b.x + b.w + 2 && y > b.y - 2 && y < b.y + b.h + 2) throw new Error('label touches a curve: ' + l.s);
      }
    }
  });
  // capacity labels sit beside their own dashed line
  for (const [k, c] of [['cap0.1', DATA[0.1].C], ['cap0.75', DATA[0.75].C], ['cap0.45', PLATEAU.C]]) {
    const b = B[L.findIndex((l) => l.kind === k)];
    if (!(b.y < Y(c) && Y(c) < b.y + b.h)) throw new Error('capacity label off its line: ' + k);
  }
  return L.length;
}
function renderLabels() {
  return labels().map((l) => text(l.x.toFixed(1), l.y.toFixed(1), l.s, l.size, l.color, l.anchor, l.weight,
    l.rot ? ` transform="rotate(${l.rot} ${l.x.toFixed(1)} ${l.y.toFixed(1)})"` : '')).join('');
}

const draw = () => {
  check(); checkLabels();
  let s = '';
  s += text(40, 72, 'Stretched runs, short blocks:', 30, ink, 'start', 'bold');
  s += text(40, 108, 'when error-free is near-best', 30, ink, 'start', 'bold');
  s += text(40, 150, 'In a model of DNA storage and timing errors, a run of', 15, ink);
  s += text(40, 171, 'repeated letters may come out longer than written. For', 15, ink);
  s += text(40, 192, 'blocks of n letters at a fixed error rate, the usual', 15, ink);
  s += text(40, 213, 'square-root shortfall below capacity holds away from a', 15, ink);
  s += text(40, 234, 'middle band of stretching probabilities. Inside it, a code', 15, ink);
  s += text(40, 255, 'that uses only odd run lengths and never errs is within', 15, ink);
  s += text(40, 276, 'a constant factor of the best possible code.', 15, ink);
  s += text(40, 316, 'Mathematical models only; no real storage system is claimed', 12, dim);
  s += text(40, 332, 'to follow them. The p = 0.10 and 0.75 curves use the normal', 12, dim);
  s += text(40, 348, 'approximation. AI-assisted, internally checked, not peer reviewed.', 12, dim);
  s += plot() + renderLabels();
  return s;
};

const description = 'Banner for a paper on how many messages fit into a block of n letters when a channel may lengthen runs of repeated letters. Headline: Stretched runs, short blocks: when error-free is near-best. Text: in a model of DNA storage and timing errors, a run of repeated letters may come out longer than written; for blocks of n letters at a fixed error rate, the usual square-root shortfall below capacity holds away from a middle band of stretching probabilities; inside it, a code that uses only odd run lengths and never errs is within a constant factor of the best possible code. A note says that these are mathematical models only, that no real storage system is claimed to follow them, that the p = 0.10 and 0.75 curves use the normal approximation, and that the work is AI-assisted, internally checked and not peer reviewed. On the right, a chart titled "Rate at error 10⁻³ against block length, binary runs" plots bits per written letter (0.60 to 0.80) against block length n from 100 to 10,000 on a log scale. A blue curve for stretching probability p = 0.10 rises towards its dashed capacity line at 0.819, and a pink curve for p = 0.75 rises from about 0.63 towards its capacity 0.758; the pink curve is labelled "square-root back-off". An amber line for p = 0.45, labelled "no back-off on the plateau (error-free odd-run code)", lies almost on its dashed capacity line at 0.694 across the whole range. The curves are the left panel of Figure 1 of the paper.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">STICKY CHANNEL · FINITE BLOCK LENGTH · DISPERSION</div>
  <svg viewBox="650 60 380 290" style="width:100%;height:200px" aria-label="Three rate curves against block length: two rise towards their capacities with a square-root shortfall, while the amber curve of the error-free odd-run code lies on its capacity line from the start.">${plot()}</svg>
  <div class="eq">no square-root back-off on the plateau</div>
  <div class="note">fixed-error coding limits · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
