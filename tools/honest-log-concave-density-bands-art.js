'use strict';
// Banner for honest-log-concave-density-bands (DOI 10.5281/zenodo.25215028).
// "This image helps the reader understand" how two curves can trap a whole log-concave density: the masses of blocks of
// ordered data points give the guarantee. Two outer blocks whose mass is known from below fix a straight line T on the log
// scale, and concavity forces log f above T everywhere between them (a floor); the mass of a middle block, capped from
// above, then caps log f over that block at a little above T (a ceiling). These three-block comparisons are what the paper
// uses to prove the conjecture of Walther, Ali, Shen and Boyd (2022) and to compute a band directly.
// Layout: house layout of the banners (tools/discoveries-groups-art.js, tools/one-queue-first-art.js, read only from
// origin/main): headline, plain statement and caveat in the left column; on the right a labelled diagram. All text goes
// through text(), and checkLabels() keeps every label on the canvas, clear of every other label and of the drawn curve
// and line, and the left column clear of the diagram.
// Source: Figure 1 of the paper (the three-interval inequality, Lemma 1), a schematic that is not to scale. The curve,
// the line T, the three blocks and the cap use the coordinates of the figure's TikZ source: log f = 1.75 - 0.035 (x - 5.2)^2
// on [0, 10]; T from (0, 0.9) to (10, 1.25); outer blocks [0.3, 2.1] and [7.9, 9.7]; middle block [4.3, 5.7]; cap at
// T + 0.75 on the middle block. check() asserts the statement of Lemma 1 on these coordinates: the blocks are ordered and
// separated by gaps, log f is concave, log f >= T on the stretch D between the outer blocks, and log f stays below the cap on
// the middle block.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  // generous Arial widths: bold about 0.6 em per character, regular about 0.53 em
  const w = [...s].length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- source: Figure 1 of the paper (TikZ coordinates) ----
const logf = (x) => 1.75 - 0.035 * (x - 5.2) ** 2;
const T = (x) => 0.9 + 0.035 * x;
const LEFT = [0.3, 2.1], MID = [4.3, 5.7], RIGHT = [7.9, 9.7];
const CAPUP = 0.75; // cap = T + 0.75 on the middle block, as drawn in Figure 1
const cap = (x) => T(x) + CAPUP;
const D = [LEFT[1], RIGHT[0]];

function check() {
  if (!(LEFT[0] < LEFT[1] && LEFT[1] < MID[0] && MID[0] < MID[1] && MID[1] < RIGHT[0] && RIGHT[0] < RIGHT[1])) throw new Error('blocks not ordered with gaps');
  for (let i = 1; i < 100; i++) { // concavity: second difference negative
    const x = (10 * i) / 100, h = 0.05;
    if (!(logf(x + h) + logf(x - h) - 2 * logf(x) < 0)) throw new Error('log f not concave');
  }
  for (let i = 0; i <= 200; i++) { const x = D[0] + ((D[1] - D[0]) * i) / 200; if (!(logf(x) >= T(x))) throw new Error('floor fails at ' + x); }
  for (let i = 0; i <= 100; i++) { const x = MID[0] + ((MID[1] - MID[0]) * i) / 100; if (!(logf(x) <= cap(x))) throw new Error('cap fails at ' + x); }
  if (Math.abs(T(0) - 0.9) > 1e-12 || Math.abs(T(10) - 1.25) > 1e-12) throw new Error('T endpoints differ from Figure 1');
  return true;
}

// ---- geometry: x in [0, 10] -> px [640, 1160]; y in [0, 2.6] -> px [300, 66] ----
const X = (x) => 640 + 52 * x;
const Y = (y) => 300 - 90 * y;
const path = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1])).join('');
const CURVE = Array.from({ length: 101 }, (_, i) => { const x = (10 * i) / 100; return [X(x), Y(logf(x))]; });
const TLINE = Array.from({ length: 51 }, (_, i) => { const x = (10 * i) / 50; return [X(x), Y(T(x))]; });

function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  const left = LABELS.filter((L) => L.x0 < 100);
  if (left.some((L) => L.x1 > 590)) throw new Error('left column text runs into the diagram');
  // right-hand labels stay off the drawn curve and the line T
  for (const L of LABELS.filter((M) => M.x0 >= 600)) {
    for (const [x, y] of CURVE.concat(TLINE)) if (x > L.x0 - 3 && x < L.x1 + 3 && y > L.y0 - 3 && y < L.y1 + 3) throw new Error('label on a curve: ' + L.s);
  }
}

function diagram(labels) {
  let o = '';
  // blocks (shaded), as in Figure 1
  for (const [a, b] of [LEFT, RIGHT]) o += `<rect x="${f(X(a))}" y="${f(Y(1.9))}" width="${f(X(b) - X(a))}" height="${f(Y(0) - Y(1.9))}" fill="${MINT}" fill-opacity="0.2"/>`;
  o += `<rect x="${f(X(MID[0]))}" y="${f(Y(1.9))}" width="${f(X(MID[1]) - X(MID[0]))}" height="${f(Y(0) - Y(1.9))}" fill="${ROSE}" fill-opacity="0.2"/>`;
  // axis
  o += `<path d="M${f(X(-0.2))} ${f(Y(0))}L${f(X(10.2))} ${f(Y(0))}" stroke="${dim}" stroke-opacity="0.7" stroke-width="1.4"/>`;
  // T, dashed
  o += `<path d="${path(TLINE)}" fill="none" stroke="${AMBER}" stroke-width="2.6" stroke-dasharray="8 6"/>`;
  // log f
  o += `<path d="${path(CURVE)}" fill="none" stroke="${ink}" stroke-width="3"/>`;
  // cap over the middle block
  o += `<path d="M${f(X(MID[0]))} ${f(Y(cap(MID[0])))}L${f(X(MID[1]))} ${f(Y(cap(MID[1])))}" stroke="${ROSE}" stroke-width="4.5"/>`;
  // stretch D where log f >= T
  const yD = Y(2.42);
  o += `<path d="M${f(X(D[0]))} ${f(yD)}L${f(X(D[1]))} ${f(yD)}M${f(X(D[0]))} ${f(yD - 5)}L${f(X(D[0]))} ${f(yD + 5)}M${f(X(D[1]))} ${f(yD - 5)}L${f(X(D[1]))} ${f(yD + 5)}" stroke="${dim}" stroke-width="1.4"/>`;
  if (labels) {
    o += text((X(D[0]) + X(D[1])) / 2, yD - 8, 'between the outer blocks, log f lies above T', 13, dim, 'middle', 'bold');
    o += text(X(MID[0]) - 6, Y(2.02), 'height capped here', 13, ROSE, 'end', 'bold');
    o += text(X(0.35), Y(1.52), 'log f', 15, ink, 'start', 'bold');
    o += text(X(6.0), Y(0.82), 'dashed line T, set by', 12.5, AMBER, 'start', 'bold');
    o += text(X(6.0), Y(0.82) + 16, 'the two outer masses', 12.5, AMBER, 'start');
    for (const [[a, b], l1, l2, c] of [[LEFT, 'outer block:', 'mass known', MINT], [MID, 'middle block:', 'mass capped', ROSE], [RIGHT, 'outer block:', 'mass known', MINT]]) {
      o += text(X((a + b) / 2), Y(0) + 19, l1, 13, c, 'middle', 'bold');
      o += text(X((a + b) / 2), Y(0) + 35, l2, 13, c, 'middle');
    }
    o += text(900, 372, 'Schematic of the three-interval inequality (Lemma 1, Figure 1)', 11.5, dim, 'middle');
  }
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 62, 'A 95% band around a whole density,', 25, ink, 'start', 'bold');
  s += text(40, 94, 'valid at every sample size', 25, ink, 'start', 'bold');
  s += text(40, 140, 'If lifetimes or incomes follow a log-concave law, two', 15, ink);
  s += text(40, 161, 'curves can trap the entire density with a guaranteed', 15, ink);
  s += text(40, 182, 'probability. Walther and co-authors built such curves and', 15, ink);
  s += text(40, 203, 'guessed that they are as tight as possible where the', 15, ink);
  s += text(40, 224, 'density is smooth. This paper proves the guess for the', 15, ink);
  s += text(40, 245, 'exact curves their constraints define and gives a version', 15, ink);
  s += text(40, 266, 'computed directly. A crossing of the curves is itself a', 15, ink);
  s += text(40, 287, 'test of log-concavity.', 15, ink);
  s += text(40, 330, 'AI-assisted, internally checked, not peer reviewed; the numerical', 12, dim);
  s += text(40, 346, 'optimiser of the original method is not analysed.', 12, dim);
  s += diagram(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on confidence bands for log-concave densities. Headline: A 95% band around a whole density, valid at every sample size. Text: if lifetimes or incomes follow a log-concave law, two curves can trap the entire density with a guaranteed probability; Walther and co-authors built such curves and guessed that they are as tight as possible where the density is smooth; this paper proves the guess for the exact curves their constraints define and gives a version computed directly; a crossing of the curves is itself a test of log-concavity. A note says: AI-assisted, internally checked, not peer reviewed; the numerical optimiser of the original method is not analysed. On the right, a schematic of the three-interval inequality from Figure 1 of the paper: three shaded blocks on a horizontal axis, the outer two in mint labelled outer block: mass known, the middle one in rose labelled middle block: mass capped. A white hump-shaped curve labelled log f runs across them. A dashed amber line, labelled dashed line T, set by the two outer masses, runs below the curve. A bracket above the curve between the outer blocks is labelled between the outer blocks, log f lies above T, and a short rose bar just above the curve over the middle block is labelled height capped here.';

const thumbnailHero = () => {
  check();
  LABELS.length = 0;
  return `<div class="eq-label">LOG-CONCAVE DENSITY · HONEST BAND · THREE BLOCKS</div>
  <svg viewBox="610 50 580 300" style="width:100%;height:200px" aria-label="Three shaded blocks on an axis; a hump-shaped curve runs above a dashed straight line between the outer blocks, and a short rose bar caps the curve over the middle block.">${diagram(false)}</svg>
  <div class="eq">two outer masses set a floor; the middle mass sets a cap</div>
  <div class="note">schematic · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
