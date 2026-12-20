'use strict';
// Banner for gradient-descent-averaging-two-steps.
// "This image helps the reader understand" that for one and two steps an average of the gradient-descent points beats the
// last point exactly when the last point misses the Luner-Grimmer benchmark, and that at four steps this fails on the real
// line: two runs end at the same point, and any weight put on earlier points makes one of them worse.
// Layout: house banner layout (structure of tools/gradient-descent-final-gradient-conjecture-art.js): two-line headline, plain
// statement and caveat on the left; on the right the two one-dimensional runs of Theorem 2 (Section 14 of the paper, table in
// the proof of part (i)), position on the line against the step index, with their 35:52 weighted mean.
// Source: Theorem 2 and the table in its proof (runs A and B for h = (2, 5/2, 1, 7/10), c = 27/52, v = 5/26); benchmark
// LR/(1+s) = 5LR/36 with s = 31/5.
// check() reruns both gradient-descent runs on g_A(x) = min(x, v) and g_B(x) = min(x, v) + (x - c)_+ and compares every point
// with the paper's table, the weighted mean with 17/87, and v with the benchmark.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const BLUE = '#8fb8e8', ORANGE = '#e8a26a', GREEN = '#9fd4a8', GOLD = '#f0c987';
const colors = [ORANGE, BLUE, GREEN];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const STEPS = [2, 5 / 2, 1, 7 / 10], C = 27 / 52, V = 5 / 26, BENCH = 1 / (1 + STEPS.reduce((a, b) => a + b, 0));
const gA = (x) => Math.min(x, V), gB = (x) => Math.min(x, V) + Math.max(x - C, 0);
function run(g, x0) { const xs = [x0]; for (const h of STEPS) xs.push(xs[xs.length - 1] - h * g(xs[xs.length - 1])); return xs; }
const RUN_A = run(gA, -1), RUN_B = run(gB, 1);
const MEAN = RUN_A.map((a, k) => (35 * a + 52 * RUN_B[k]) / 87);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  const close = (a, b) => Math.abs(a - b) < 1e-12;
  const A = [-1, 1, 27 / 52, 17 / 52, 5 / 26], B = [1, -9 / 26, 27 / 52, 17 / 52, 5 / 26]; // table in the proof of Theorem 2(i)
  A.forEach((a, k) => { if (!close(RUN_A[k], a)) throw new Error(`run A x${k}: ${RUN_A[k]}`); });
  B.forEach((b, k) => { if (!close(RUN_B[k], b)) throw new Error(`run B x${k}: ${RUN_B[k]}`); });
  if (!close(MEAN[0], 17 / 87) || !close(MEAN[1], 17 / 87)) throw new Error('mean row 17/87');
  for (let k = 0; k < 4; k++) if (!(MEAN[k] > V)) throw new Error('mean not right of v at ' + k);
  if (!close(BENCH, 5 / 36) || !(V > BENCH)) throw new Error('benchmark 5/36 below v');
  if (!close(gA(RUN_A[4]), V) || !close(gB(RUN_B[4]), V)) throw new Error('final gradient v');
  return true;
}

// ---- plot: position x in [-1.1, 1.1] across, step index k = 0..4 down ----
const P = { x0: 600, x1: 1130, y0: 78, dy: 50 };
const X = (x) => P.x0 + ((P.x1 - P.x0) * (x + 1.1)) / 2.2;
const Y = (k) => P.y0 + P.dy * k;
function runs(w = 1, labels = true) {
  let o = '';
  const line = (xs, col, dash) => `<path d="${xs.map((x, k) => `${k ? 'L' : 'M'}${f(X(x))} ${f(Y(k))}`).join(' ')}" fill="none" stroke="${col}" stroke-width="${2.6 * w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  o += `<line x1="${f(X(V))}" y1="${Y(0) - 18}" x2="${f(X(V))}" y2="${Y(4) + 12}" stroke="${GOLD}" stroke-width="${1.4 * w}" stroke-dasharray="4 4"/>`;
  o += line(RUN_A, ORANGE) + line(RUN_B, BLUE, '7 4');
  for (let k = 0; k < 2; k++) o += `<rect x="${f(X(MEAN[k]) + 3 * w)}" y="${f(Y(k) - 4 * w)}" width="${8 * w}" height="${8 * w}" fill="${GREEN}" transform="rotate(45 ${f(X(MEAN[k]) + 7 * w)} ${f(Y(k))})"/>`;
  for (const [xs, col] of [[RUN_A, ORANGE], [RUN_B, BLUE]]) xs.forEach((x, k) => { o += `<circle cx="${f(X(x))}" cy="${f(Y(k))}" r="${5 * w}" fill="${col}" stroke="${GROUND}" stroke-width="${1.5 * w}"/>`; });
  o += `<circle cx="${f(X(V))}" cy="${f(Y(4))}" r="${7.5 * w}" fill="${GOLD}" stroke="${GROUND}" stroke-width="${2 * w}"/>`;
  return o;
}
function plot() {
  let o = '';
  const yAxis = Y(4) + 30;
  o += `<line x1="${X(-1.1)}" y1="${yAxis}" x2="${X(1.1)}" y2="${yAxis}" stroke="${dim}" stroke-width="1"/>`;
  for (const [x, s] of [[-1, '−1'], [0, '0'], [1, '1']]) {
    o += `<line x1="${f(X(x))}" y1="${yAxis}" x2="${f(X(x))}" y2="${yAxis + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(x)), yAxis + 19, s, 11.5, dim, 'middle');
  }
  o += `<line x1="${f(X(0))}" y1="${Y(0) - 18}" x2="${f(X(0))}" y2="${yAxis}" stroke="${dim}" stroke-opacity="0.3" stroke-width="1"/>`;
  o += text(f(X(0) - 6), yAxis + 36, 'position on the line (minimiser at 0)', 12, dim, 'middle');
  for (let k = 0; k <= 4; k++) o += text(P.x0 - 16, f(Y(k) + 4), k === 0 ? 'start' : `step ${k}`, 11.5, dim, 'end');
  o += runs();
  o += text(f(X(-1) + 12), Y(0) - 10, 'run A', 13, ORANGE, 'start', 'bold');
  o += text(f(X(1) - 12), Y(0) - 10, 'run B', 13, BLUE, 'end', 'bold');
  o += text(f(X(C) + 14), Y(2) + 4, 'both runs meet at 27/52', 12, ink, 'start');
  o += text(f(X(V) + 14), Y(4) - 2, 'both runs end at 5/26, with gradient', 12, GOLD, 'start', 'bold');
  o += text(f(X(V) + 14), Y(4) + 13, '5/26: above the benchmark 5/36', 12, GOLD, 'start', 'bold');
  o += text(f(X(-0.06)), Y(1) + 26, '35:52 mean of the runs stays right of 5/26,', 11.5, GREEN, 'end');
  o += text(f(X(-0.06)), Y(1) + 41, 'so weight on any earlier point hurts one run', 11.5, GREEN, 'end');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = [...t.s].length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 520 ? [8, 525] : [526, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Averaging versus the last point:', 25, ink, 'start', 'bold');
  s += text(40, 105, 'exact at two steps, fails in 1-D', 25, ink, 'start', 'bold');
  s += text(40, 150, 'Gradient descent could report an average of the', 15, ink);
  s += text(40, 171, 'points it visited instead of the last one. For one', 15, ink);
  s += text(40, 192, 'and two steps, some average does better exactly', 15, ink);
  s += text(40, 213, 'when the last point misses the Luner–Grimmer', 15, ink);
  s += text(40, 234, 'benchmark. At four steps this fails on the line:', 15, ink);
  s += text(40, 255, 'the last point misses it, yet every average is worse.', 15, ink);
  s += text(40, 306, 'Smooth convex functions. Three or more steps in the', 12, dim);
  s += text(40, 322, 'dimension-free sense remain open (conjecture).', 12, dim);
  s += text(40, 338, 'AI-assisted; internally checked; not peer reviewed.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on when a fixed average of gradient-descent points beats the last point. Headline: Averaging versus the last point: exact at two steps, fails in 1-D. Text: gradient descent could report an average of the points it visited instead of the last one; for one and two steps, some average does better exactly when the last point misses the Luner–Grimmer benchmark; at four steps this fails on the line: the last point misses it, yet every average is worse. A note says the setting is smooth convex functions, that three or more steps in the dimension-free sense remain open as a conjecture, and that the work is AI-assisted, internally checked and not peer reviewed. On the right, from Theorem 2 of the paper, two runs of four gradient steps (2, 5/2, 1, 7/10) on the real line, drawn as position against the step index: run A, in orange, starts at −1 and jumps to 1; run B, dashed blue, starts at 1 and jumps to −9/26; both meet at 27/52, pass 17/52 and end at 5/26, marked by a gold dot on a dashed gold line and labelled "both runs end at 5/26, with gradient 5/26: above the benchmark 5/36". Small green diamonds just right of the gold line mark the 35:52 weighted mean of the two runs at the first two points (afterwards the runs coincide), labelled "35:52 mean of the runs stays right of 5/26, so weight on any earlier point hurts one run".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">AVERAGING GRADIENT DESCENT · EXACT AT TWO STEPS</div>
  <svg viewBox="560 40 600 260" style="width:100%;height:170px" aria-label="Two gradient-descent runs on the real line, starting at −1 and 1, meeting at 27/52 and ending together at 5/26, marked by a gold dot."><rect x="560" y="40" width="600" height="260" fill="${GROUND}"/>${runs(1.4)}</svg>
  <div class="eq" style="font-size:26px;line-height:1.3">two steps: averaging helps ⇔ max{Q, M, m} &gt; H</div>
  <div class="note">four steps: fails on the line · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
