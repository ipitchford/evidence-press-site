'use strict';
// Banner for pooled-testing-imperfect-detectors (DOI 10.5281/zenodo.25136640).
// "This image helps the reader understand" that for a pooled assay whose chance of a positive reading rises with the
// number of positives in a pool, the steepest stretch of that response (on a square-root scale) is what sizes the pools
// and sets how many tests are needed, and that on the published benchmark the certified best fixed budget lies between
// 3,578 tests (no strategy, even with feedback, can do with fewer) and 19,457 (one batch with joint decoding suffices).
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js, tools/one-queue-first-art.js):
// headline, plain statement and caveat in the left column; on the right two labelled panels. All text goes through text().
// Sources, asserted by check():
// - Left panel: the capped linear response f(k) = min(k/25, 1) of the benchmark (n = 1,250, d = 125; Section 8.1, Table 3).
//   check() recomputes the local square-root modulus M of Section 3 by brute force over all windows of path length at most
//   two (edge lengths 1/sqrt(min(k + 1, d - k))) and asserts the maximising window is [16, 25] with M = 0.6, and that its
//   midpoint design q0 = (16 + 25)/(2d) = 0.164 is the q0 of Table 3 (Table 4 caption: q = 41/250 from the window [16, 25]).
// - Right panel: Figure 1 of the paper, plotted from the rows of evidence/figure_data.txt (copied below verbatim).
//   check() asserts the row n = 1,250 equals the certified values of Table 3 (3,578 adaptive lower bound, 2,642 one-batch
//   lower bound, 19,457 joint decoding, 77,083 separate decisions), that every column grows with n, and that the order of
//   the four lines is as in the figure. The bracket at n = 1,250 is labelled with 3,578 and 19,457 only.
// - checkLabels() keeps every label on the canvas, clear of every other label and of the plotted lines, and the left column
//   clear of the diagram.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#9cc9f0';
const colors = [AMBER, ROSE, MINT, SKY];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f1 = (v) => v.toFixed(1);

// ---------------------------------------------------------------- sources
const BENCH = { n: 1250, d: 125, cap: 25 };
const resp = (k) => Math.min(k / BENCH.cap, 1);
// evidence/figure_data.txt (Figure 1 of the paper): n, feedback_lower, one_batch_lower, joint_upper, separate_upper
const FIG1 = [
  [250, 1845, 1436, 16856, 69042], [499, 2683, 1969, 18153, 73053], [996, 3367, 2475, 19154, 76146],
  [1250, 3578, 2642, 19457, 77083], [1988, 3995, 2985, 20055, 78929], [3969, 4598, 3505, 20913, 81579],
  [7921, 5190, 4032, 21752, 84167], [15811, 5776, 4565, 22581, 86725], [31560, 6359, 5101, 23406, 89269],
  [62996, 6940, 5639, 24230, 91806], [125743, 7521, 6179, 25052, 94338], [250990, 8102, 6720, 25876, 96870],
  [500989, 8682, 7261, 26700, 99400], [1000000, 9263, 7802, 27526, 101929],
];

function modulus(f, d) {
  const edge = (k) => 1 / Math.sqrt(Math.min(k + 1, d - k));
  let best = { M: -1, i: -1, j: -1 };
  for (let i = 0; i < d; i++) {
    let s = 0;
    for (let j = i + 1; j <= d; j++) {
      s += edge(j - 1);
      if (s > 2 + 1e-12) break;
      const ch = Math.max(Math.abs(Math.sqrt(f(j)) - Math.sqrt(f(i))), Math.abs(Math.sqrt(1 - f(j)) - Math.sqrt(1 - f(i))));
      if (ch > best.M + 1e-12) best = { M: ch, i, j };
    }
  }
  return best;
}

function check() {
  const m = modulus(resp, BENCH.d);
  if (m.i !== 16 || m.j !== 25 || Math.abs(m.M - 0.6) > 1e-12) throw new Error(`steep window ${m.i}-${m.j}, M ${m.M}`);
  const q0 = (m.i + m.j) / (2 * BENCH.d);
  if (Math.abs(q0 - 0.164) > 1e-12 || Math.abs(q0 - 41 / 250) > 1e-12) throw new Error('q0 differs from Table 3');
  const row = FIG1.find((r) => r[0] === BENCH.n);
  if (!row || row.join() !== [1250, 3578, 2642, 19457, 77083].join()) throw new Error('n = 1,250 row differs from Table 3');
  for (let c = 0; c < 5; c++) for (let i = 1; i < FIG1.length; i++) if (!(FIG1[i][c] > FIG1[i - 1][c])) throw new Error('column not increasing');
  for (const r of FIG1) if (!(r[2] < r[1] && r[1] < r[3] && r[3] < r[4])) throw new Error('line order differs from Figure 1');
  return true;
}

// ---------------------------------------------------------------- text and label registry
let LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide', keep = true) => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  if (keep) {
    const w = s.length * size * (weight === 'bold' ? 0.6 : 0.53);
    const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  }
  return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---------------------------------------------------------------- left panel: the response curve
const A = { x0: 650, x1: 860, yTop: 92, yBot: 292, kMax: 40 };
const AX = (k) => A.x0 + ((A.x1 - A.x0) * k) / A.kMax, AY = (v) => A.yBot - (A.yBot - A.yTop) * v;
function responsePanel(labels = true) {
  const m = modulus(resp, BENCH.d);
  let o = '';
  o += `<rect x="${f1(AX(m.i))}" y="${A.yTop - 6}" width="${f1(AX(m.j) - AX(m.i))}" height="${A.yBot - A.yTop + 6}" fill="${AMBER}" fill-opacity="0.2"/>`;
  o += `<line x1="${f1(AX(m.i))}" y1="${A.yTop - 6}" x2="${f1(AX(m.i))}" y2="${A.yBot}" stroke="${AMBER}" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  o += `<line x1="${f1(AX(m.j))}" y1="${A.yTop - 6}" x2="${f1(AX(m.j))}" y2="${A.yBot}" stroke="${AMBER}" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  o += `<path d="M${A.x0} ${A.yBot}H${A.x1 + 10}M${A.x0} ${A.yBot}V${A.yTop - 14}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.4"/>`;
  let p = '';
  for (let k = 0; k <= A.kMax; k++) p += `${k ? 'L' : 'M'}${f1(AX(k))} ${f1(AY(resp(k)))}`;
  o += `<path d="${p}" fill="none" stroke="${SKY}" stroke-width="3" stroke-linejoin="round"/>`;
  for (let k = 0; k <= A.kMax; k += 2) o += `<circle cx="${f1(AX(k))}" cy="${f1(AY(resp(k)))}" r="2.1" fill="${SKY}"/>`;
  if (labels) {
    o += text((A.x0 + A.x1) / 2, A.yTop - 30, 'detector response', 13, ink, 'middle', 'bold');
    o += text(AX(5.5), AY(0.5), 'f(k)', 13, SKY, 'end', 'bold');
    o += text(AX(m.i), A.yBot + 16, '16', 11.5, AMBER, 'middle');
    o += text(AX(m.j), A.yBot + 16, '25', 11.5, AMBER, 'middle');
    o += text((A.x0 + A.x1) / 2, A.yBot + 34, 'positives in the pool, k', 12.5, dim, 'middle');
    o += `<g transform="rotate(-90 ${A.x0 - 12} ${f1((A.yTop + A.yBot) / 2)})">${text(A.x0 - 12, (A.yTop + A.yBot) / 2, 'chance of a positive reading', 12.5, dim, 'middle', 'normal', 'og-hide', false)}</g>`;
    o += text(AX(m.j) + 8, AY(0.33), 'steep window', 13, AMBER, 'start', 'bold');
    o += text(AX(m.j) + 8, AY(0.33) + 17, '→ pool size', 13, AMBER, 'start', 'bold');
  }
  return o;
}

// ---------------------------------------------------------------- right panel: tests against population size
const B = { x0: 922, x1: 1168, yTop: 92, yBot: 292, n0: 250, n1: 1e6, t0: 1000, t1: 130000 };
const BX = (n) => B.x0 + ((B.x1 - B.x0) * Math.log(n / B.n0)) / Math.log(B.n1 / B.n0);
const BY = (t) => B.yBot - ((B.yBot - B.yTop) * Math.log(t / B.t0)) / Math.log(B.t1 / B.t0);
const LINES = [
  { c: 4, color: ROSE, dash: '', width: 2.6, label: ['one batch, item by item'], dy: -7 },
  { c: 3, color: MINT, dash: '', width: 2.6, label: ['one batch, joint search'], dy: -7 },
  { c: 1, color: ink, dash: '2 4', width: 2.2, label: ['any adaptive strategy', '(lower bound)'], dy: -22 },
  { c: 2, color: dim, dash: '7 4', width: 1.6, label: ['any one batch', '(lower bound)'], dy: 30 },
];
const polyline = (c) => FIG1.map((r) => [BX(r[0]), BY(r[c])]);
function scalingPanel(labels = true) {
  let o = '';
  o += `<path d="M${B.x0} ${B.yBot}H${B.x1 + 10}M${B.x0} ${B.yBot}V${B.yTop - 14}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.4"/>`;
  for (const L of LINES) {
    const d = polyline(L.c).map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
    o += `<path d="${d}" fill="none" stroke="${L.color}" stroke-width="${L.width}"${L.dash ? ` stroke-dasharray="${L.dash}"` : ''} stroke-linecap="round"/>`;
  }
  // bracket at n = 1,250 from the adaptive lower bound to the joint-decoding budget
  const xb = BX(1250), ya = BY(3578), yj = BY(19457);
  o += `<path d="M${f1(xb - 5)} ${f1(yj)}H${f1(xb)}V${f1(ya)}H${f1(xb - 5)}" fill="none" stroke="${AMBER}" stroke-width="1.8"/>`;
  o += `<circle cx="${f1(xb)}" cy="${f1(ya)}" r="3" fill="${AMBER}"/><circle cx="${f1(xb)}" cy="${f1(yj)}" r="3" fill="${AMBER}"/>`;
  if (labels) {
    o += text((B.x0 + B.x1) / 2, B.yTop - 30, 'tests needed, 125 positives', 13, ink, 'middle', 'bold');
    for (const L of LINES) {
      const y = BY(FIG1[FIG1.length - 1][L.c]) + L.dy;
      L.label.forEach((t, i) => { o += text(B.x1, y + i * 14, t, 11.5, L.color, 'end', 'bold'); });
    }
    o += text((B.x0 + B.x1) / 2, B.yBot + 16, 'population size (log scale)', 12.5, dim, 'middle');
    o += text(B.x0 - 8, B.yBot + 36, 'bracket at n = 1,250: best budget', 12, AMBER, 'start', 'bold');
    o += text(B.x0 - 8, B.yBot + 52, 'between 3,578 and 19,457 tests', 12, AMBER, 'start', 'bold');
    o += `<g transform="rotate(-90 ${B.x0 - 12} ${f1((B.yTop + B.yBot) / 2)})">${text(B.x0 - 12, (B.yTop + B.yBot) / 2, 'tests (log scale)', 12.5, dim, 'middle', 'normal', 'og-hide', false)}</g>`;
  }
  return o;
}

function checkLabels() {
  const ov = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  for (const a of LABELS) {
    if (a.x0 < 8 || a.x1 > W - 8 || a.y0 < 8 || a.y1 > H - 8) throw new Error('label off canvas: ' + a.s);
    const left = a.x0 < 600;
    if (left && a.x1 > 600) throw new Error('left column runs into the diagram: ' + a.s);
  }
  for (let i = 0; i < LABELS.length; i++) for (let j = i + 1; j < LABELS.length; j++)
    if (ov(LABELS[i], LABELS[j])) throw new Error(`labels overlap: "${LABELS[i].s}" / "${LABELS[j].s}"`);
  // panel B labels must not sit on any plotted line (sampled densely)
  const segs = [];
  for (const L of LINES) { const p = polyline(L.c); for (let i = 1; i < p.length; i++) segs.push([p[i - 1], p[i]]); }
  const xb = BX(1250); segs.push([[xb, BY(3578)], [xb, BY(19457)]]);
  for (const a of LABELS.filter((l) => l.x0 >= B.x0 - 4 && l.y1 <= B.yBot)) {
    for (const [[x0, y0], [x1, y1]] of segs) for (let t = 0; t <= 1; t += 0.01) {
      const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      if (x > a.x0 && x < a.x1 && y > a.y0 - 1 && y < a.y1 + 1) throw new Error('label on a line: ' + a.s);
    }
  }
  // panel A labels must not sit on the response curve
  for (const a of LABELS.filter((l) => l.x0 >= A.x0 - 60 && l.x1 <= A.x1 + 80 && l.y1 <= A.yBot)) {
    for (let k = 0; k <= A.kMax; k += 0.05) {
      const x = AX(k), y = AY(resp(k));
      if (x > a.x0 && x < a.x1 && y > a.y0 - 1 && y < a.y1 + 1) throw new Error('label on the curve: ' + a.s);
    }
  }
  return true;
}

const draw = () => {
  check();
  LABELS = [];
  let s = '';
  s += text(40, 72, 'One steep stretch of the curve', 30, ink, 'start', 'bold');
  s += text(40, 108, 'sets how many tests you need', 30, ink, 'start', 'bold');
  s += text(40, 152, 'A pooled assay reads positive more often as a pool holds', 15, ink);
  s += text(40, 173, 'more positives. The steepest local rise of that response,', 15, ink);
  s += text(40, 194, 'on a square-root scale, fixes the order of the number of', 15, ink);
  s += text(40, 215, 'tests. One batch of pools sized to hit that steep stretch', 15, ink);
  s += text(40, 236, 'is as good, up to a constant, as any step-by-step strategy.', 15, ink);
  s += text(40, 257, 'Not knowing where a threshold detector switches on is', 15, ink);
  s += text(40, 278, 'what costs; a small preliminary batch recovers most of it.', 15, ink);
  s += text(40, 322, 'Orders of growth with large constants. On the published', 12, dim);
  s += text(40, 338, 'benchmark the best fixed budget lies between 3,578 and', 12, dim);
  s += text(40, 354, '19,457 tests. AI-assisted, not peer reviewed.', 12, dim);
  s += responsePanel();
  s += scalingPanel();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on how many pooled tests an imperfect detector needs. Headline: One steep stretch of the curve sets how many tests you need. Text: a pooled assay reads positive more often as a pool holds more positives; the steepest local rise of that response, on a square-root scale, fixes the order of the number of tests; one batch of pools sized to hit that steep stretch is as good, up to a constant, as any step-by-step strategy; not knowing where a threshold detector switches on is what costs, and a small preliminary batch recovers most of it. A note says the results are orders of growth with large constants, that on the published benchmark the best fixed budget lies between 3,578 and 19,457 tests, and that the work is AI-assisted and not peer reviewed. On the right, a panel titled "detector response" plots the chance of a positive reading against the number of positives in the pool, k: a blue line rises straight from zero to one at 25 positives and then stays flat. A shaded amber band between 16 and 25 positives is labelled "steep window → pool size". A second panel titled "tests needed, 125 positives" follows Figure 1 of the paper on log scales: two solid lines near the top, labelled "one batch, item by item" and "one batch, joint search", and two broken lines lower down, labelled "any adaptive strategy (lower bound)" and "any one batch (lower bound)", all rising slowly with population size. An amber bracket at a population of 1,250 joins the adaptive lower bound to the joint-search budget; a caption under the panel reads "bracket at n = 1,250: best budget between 3,578 and 19,457 tests".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">GROUP TESTING · IMPERFECT DETECTORS · EXPERIMENTAL DESIGN</div>
  <svg viewBox="610 50 580 300" style="width:100%;height:200px" aria-label="A detector response rising in a straight line to one at 25 positives, with the steep stretch from 16 to 25 shaded amber, beside four slowly rising lines of tests needed against population size, two solid near the top and two broken lower down, joined at one population size by an amber bracket."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${responsePanel(false)}${scalingPanel(false)}</svg>
  <div class="eq">one steep stretch sets the test count</div>
  <div class="note">orders of growth · certified benchmark budgets · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
