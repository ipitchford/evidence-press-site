'use strict';
// Banner for one-threshold-random-arrival-variance (DOI 10.5281/zenodo.25212479).
// "This image helps the reader understand" that one acceptance bar fixed in advance, with offers arriving in random
// order, can guarantee more of the expected best offer when the best offer is predictable: the exact guarantee C(V)
// falls from near 100% to the classical 1 - 1/e (about 63.2%) as the relative variance V of the best offer grows, with
// 86.80% at V = 0.01, 76.52% at V = 0.1 and 66.93% at V = 1, and the hardest instances change character at V_c ~ 0.1344.
// Layout: house layout of the banners (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain
// statement and caveat in the left column; on the right a labelled plot. All text goes through text().
// Sources. The curve is Figure 1 of the paper: the 26 plotted coordinates of note/graph.tex (x = log10 V + 4,
// y = 10 C - 6), which verified/replay.py certifies ("PASS plotted coordinates 26"). check() re-derives each x from its
// budget, confirms the three marked values and the V_c point against the certified table (verified/reference.log) and
// the floor 1 - 1/e; checkLabels() keeps every label on the canvas, clear of the left column, of every other label and
// of the plotted curve, including the rotated axis label.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#9cc9f2';
const colors = [SKY, AMBER, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// ---- Figure 1 of the paper (note/graph.tex), budgets as in verified/replay.py ----
const BUDGETS = ['0.0001', '0.001', '0.005', '0.01', '0.02', '0.04', '0.05', '0.1', 'critical', '0.15', '0.2', '0.25',
  '0.3', '0.5', '0.75', '1', '1.5', '2', '3', '5', '10', '20', '50', '100', '250', '1000'];
const PTS = [[0.000000, 3.67987610], [1.000000, 3.33489408], [1.698970, 2.91798900], [2.000000, 2.67993216],
  [2.301030, 2.40452032], [2.602060, 2.09511375], [2.698970, 1.98966820], [3.000000, 1.65178302], [3.128387, 1.50672452],
  [3.176091, 1.45330549], [3.301030, 1.31577066], [3.397940, 1.21250684], [3.477121, 1.13111061], [3.698970, 0.92176551],
  [3.875061, 0.77971220], [4.000000, 0.69348658], [4.176091, 0.59277589], [4.301030, 0.53535000], [4.477121, 0.47193965],
  [4.698970, 0.41600517], [5.000000, 0.37043020], [5.301030, 0.34630971], [5.698970, 0.33137032], [6.000000, 0.32630891],
  [6.397940, 0.32325199], [7.000000, 0.32171783]];
const VC = 0.134396235881451122694617559897808757617462;   // V_c, lower end of the certified bracket (reference.log)
const CC = 0.750672451739204281097949256938172841920248;   // C(V_c) (reference.log)
// Certified table rows of reference.log (lower ends) and the rounded values printed in Table 1 and on the banner.
const MARKS = [
  { V: '0.01', C: 0.86799321634, label: '86.80%', at: 'V = 0.01' },
  { V: '0.1', C: 0.76517830219, label: '76.52%', at: 'V = 0.1', below: true },
  { V: '1', C: 0.66934865814, label: '66.93%', at: 'V = 1' },
];
const FLOOR = 1 - Math.exp(-1);
const share = (y) => 0.6 + y / 10;  // y = 10 C - 6

function check() {
  if (PTS.length !== 26 || BUDGETS.length !== 26) throw new Error('Figure 1 has 26 plotted points');
  PTS.forEach(([x, y], i) => {
    const V = BUDGETS[i] === 'critical' ? VC : Number(BUDGETS[i]);
    if (Math.abs(x - (Math.log10(V) + 4)) > 5e-7) throw new Error('x coordinate of point ' + i + ' does not match its budget');
    if (i > 0 && !(x > PTS[i - 1][0] && y < PTS[i - 1][1])) throw new Error('the curve must fall as V grows');
    if (!(share(y) > FLOOR && share(y) < 1)) throw new Error('every point lies between 1 - 1/e and 1');
  });
  for (const m of MARKS) {
    const i = BUDGETS.indexOf(m.V), c = share(PTS[i][1]);
    if (Math.abs(c - m.C) > 1e-8) throw new Error('plotted value at V = ' + m.V + ' differs from the certified table');
    if ((100 * m.C).toFixed(2) + '%' !== m.label) throw new Error('rounded label at V = ' + m.V);
  }
  const ic = BUDGETS.indexOf('critical');
  if (Math.abs(share(PTS[ic][1]) - CC) > 1e-8 || (100 * CC).toFixed(2) !== '75.07' || VC.toFixed(4) !== '0.1344') throw new Error('V_c point');
  if ((100 * FLOOR).toFixed(1) !== '63.2' || share(PTS[25][1]) - FLOOR > 0.006) throw new Error('floor 1 - 1/e');
  return true;
}

// ---- plot geometry: log10 V from -4 to 3, share from 60% to 100% ----
const P = { x0: 650, x1: 1150, top: 74, bot: 318 };
const PX = (x) => P.x0 + ((P.x1 - P.x0) * x) / 7;              // x = log10 V + 4
const PY = (s) => P.bot - ((P.bot - P.top) * (s - 0.6)) / 0.4;  // s = share
const curvePts = () => PTS.map(([x, y]) => [PX(x), PY(share(y))]);

// Every text item of the banner as {x, y, s, size, weight, anchor, rot}; rot = -90 rotates about (x, y).
const LEFT = [
  { x: 40, y: 72, s: 'Predictable offers', size: 32, weight: 'bold' },
  { x: 40, y: 108, s: 'buy a better bar', size: 32, weight: 'bold' },
  { x: 40, y: 152, s: 'A seller who fixes one price before buyers arrive in', size: 15 },
  { x: 40, y: 173, s: 'random order can be sure of only 63.2% of the best', size: 15 },
  { x: 40, y: 194, s: 'offer. If the best offer varies by about 10% of its', size: 15 },
  { x: 40, y: 215, s: 'typical size, the guarantee rises to 86.80%. The paper', size: 15 },
  { x: 40, y: 236, s: 'computes the exact guarantee for every level of', size: 15 },
  { x: 40, y: 257, s: 'predictability, and the price rule that achieves it.', size: 15 },
  { x: 40, y: 316, s: 'Worst-case guarantees, partly computer-assisted. The', size: 12, color: dim },
  { x: 40, y: 332, s: 'gain over the best earlier bound is under one', size: 12, color: dim },
  { x: 40, y: 348, s: 'percentage point. AI-assisted, not peer reviewed.', size: 12, color: dim },
];
const XTICKS = ['10⁻⁴', '10⁻³', '10⁻²', '10⁻¹', '1', '10', '10²', '10³'];
const YTICKS = [0.6, 0.7, 0.8, 0.9, 1.0];
function rightLabels() {
  const L = [];
  XTICKS.forEach((s, i) => L.push({ x: PX(i), y: P.bot + 18, s, size: 12, color: dim, anchor: 'middle', axis: true }));
  YTICKS.forEach((v) => L.push({ x: P.x0 - 8, y: PY(v) + 4, s: Math.round(100 * v) + '%', size: 12, color: dim, anchor: 'end', axis: true }));
  L.push({ x: (P.x0 + P.x1) / 2, y: P.bot + 40, s: 'variance of the best offer ÷ its squared mean (log scale)', size: 12.5, color: dim, anchor: 'middle', axis: true });
  L.push({ x: P.x0 - 48, y: (P.top + P.bot) / 2, s: 'guaranteed share of the best offer', size: 12.5, color: dim, anchor: 'middle', rot: -90, axis: true });
  for (const m of MARKS) {
    const i = BUDGETS.indexOf(m.V), [cx, cy] = [PX(PTS[i][0]), PY(share(PTS[i][1]))];
    if (m.below) {  // below and to the left of the dot, under the curve, clear of the dotted V_c line
      L.push({ x: cx - 10, y: cy + 21, s: m.label, size: 14, weight: 'bold', color: AMBER, anchor: 'end' });
      L.push({ x: cx - 10, y: cy + 37, s: m.at, size: 12, color: dim, anchor: 'end' });
    } else {
      L.push({ x: cx + 10, y: cy - 7, s: m.label, size: 14, weight: 'bold', color: AMBER });
      L.push({ x: cx + 10, y: cy - 24, s: m.at, size: 12, color: dim });
    }
  }
  L.push({ x: PX(Math.log10(VC) + 4) + 7, y: P.top + 14, s: 'hardest cases change', size: 12, color: ROSE, weight: 'bold' });
  L.push({ x: PX(Math.log10(VC) + 4) + 7, y: P.top + 29, s: 'shape at V ≈ 0.134', size: 12, color: ROSE, weight: 'bold' });
  L.push({ x: P.x1 - 2, y: PY(FLOOR) + 14, s: '1 − 1/e ≈ 63.2%: no variance bound', size: 11.5, color: dim, anchor: 'end' });
  return L;
}

// Generous Arial box of a label: bold about 0.6 em per character, regular about 0.53 em; height 0.75 em above the
// baseline and 0.25 em below. A rotation of -90 degrees about (x, y) turns the box on its side.
function box(t) {
  const w = t.s.length * t.size * (t.weight === 'bold' ? 0.6 : 0.53);
  const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
  const b = { x0, x1: x0 + w, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
  if (t.rot === -90) return { x0: t.x - (t.y - b.y0), x1: t.x + (b.y1 - t.y), y0: t.y - (b.x1 - t.x), y1: t.y + (t.x - b.x0) };
  return b;
}
const overlap = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
function checkLabels() {
  const R = rightLabels(), all = LEFT.concat(R), boxes = all.map(box);
  boxes.forEach((b, i) => {
    if (b.x0 < 4 || b.x1 > W - 4 || b.y0 < 4 || b.y1 > H - 4) throw new Error('label "' + all[i].s + '" leaves the image');
  });
  const leftEdge = Math.max(...LEFT.map((t) => box(t).x1));
  R.forEach((t, i) => { if (box(t).x0 < leftEdge + 30) throw new Error('label "' + t.s + '" runs into the left column'); });
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    if (overlap(boxes[i], boxes[j])) throw new Error('labels "' + all[i].s + '" and "' + all[j].s + '" overlap');
  }
  // keep every non-axis label off the dotted V_c line, except its own label to the right of it
  const xc = PX(Math.log10(VC) + 4);
  R.filter((t) => !t.axis).forEach((t) => { const b = box(t); if (b.x0 - 3 < xc && xc < b.x1 + 3) throw new Error('label "' + t.s + '" crosses the V_c line'); });
  // sample the curve densely and keep every non-axis label off it (2 px margin)
  const c = curvePts(), samples = [];
  for (let k = 1; k < c.length; k++) for (let s = 0; s <= 20; s++) samples.push([c[k - 1][0] + ((c[k][0] - c[k - 1][0]) * s) / 20, c[k - 1][1] + ((c[k][1] - c[k - 1][1]) * s) / 20]);
  R.filter((t) => !t.axis).forEach((t) => {
    const b = box(t);
    if (samples.some(([x, y]) => x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2)) throw new Error('label "' + t.s + '" touches the curve');
  });
  return true;
}

function plot() {
  let o = '';
  // grid and axes
  for (const v of YTICKS) o += `<line x1="${P.x0}" y1="${f(PY(v))}" x2="${P.x1}" y2="${f(PY(v))}" stroke="${dim}" stroke-opacity="${v === 0.6 ? 0.8 : 0.16}" stroke-width="1"/>`;
  for (let i = 0; i < 8; i++) o += `<line x1="${f(PX(i))}" y1="${P.bot}" x2="${f(PX(i))}" y2="${P.bot + 5}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1"/>`;
  o += `<line x1="${P.x0}" y1="${P.top - 6}" x2="${P.x0}" y2="${P.bot}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1"/>`;
  // floor 1 - 1/e and the phase change V_c
  o += `<line x1="${P.x0}" y1="${f(PY(FLOOR))}" x2="${P.x1}" y2="${f(PY(FLOOR))}" stroke="${dim}" stroke-width="1.3" stroke-dasharray="6 5"/>`;
  const xc = PX(Math.log10(VC) + 4);
  o += `<line x1="${f(xc)}" y1="${P.top}" x2="${f(xc)}" y2="${P.bot}" stroke="${ROSE}" stroke-width="1.5" stroke-dasharray="2 4"/>`;
  // shaded area under the guarantee, then the curve
  const c = curvePts();
  o += `<path d="M${f(c[0][0])} ${P.bot}` + c.map(([x, y]) => `L${f(x)} ${f(y)}`).join('') + `L${f(c[c.length - 1][0])} ${P.bot}Z" fill="${SKY}" fill-opacity="0.12"/>`;
  o += `<path d="` + c.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('') + `" fill="none" stroke="${SKY}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const m of MARKS) {
    const i = BUDGETS.indexOf(m.V);
    o += `<circle cx="${f(c[i][0])}" cy="${f(c[i][1])}" r="5" fill="${AMBER}" stroke="${GROUND}" stroke-width="1.5"/>`;
  }
  const ic = BUDGETS.indexOf('critical');
  o += `<circle cx="${f(c[ic][0])}" cy="${f(c[ic][1])}" r="4" fill="${ROSE}" stroke="${GROUND}" stroke-width="1.5"/>`;
  for (const t of rightLabels()) {
    const s = text(f(t.x), f(t.y), t.s, t.size, t.color || ink, t.anchor || 'start', t.weight || 'normal');
    o += t.rot ? `<g transform="rotate(${t.rot} ${f(t.x)} ${f(t.y)})">${s}</g>` : s;
  }
  return o;
}

const draw = () => {
  check();
  checkLabels();
  let s = '';
  for (const t of LEFT) s += text(t.x, t.y, t.s, t.size, t.color || ink, 'start', t.weight || 'normal');
  s += plot();
  return s;
};

const description = 'Banner for a paper on how much of the best offer one fixed acceptance bar can guarantee when offers arrive in random order and the best offer is predictable. Headline: Predictable offers buy a better bar. Text: a seller who fixes one price before buyers arrive in random order can be sure of only 63.2% of the best offer; if the best offer varies by about 10% of its typical size, the guarantee rises to 86.80%; the paper computes the exact guarantee for every level of predictability, and the price rule that achieves it. A note says that these are worst-case guarantees, partly computer-assisted, that the gain over the best earlier bound is under one percentage point, and that the work is AI-assisted and not peer reviewed. On the right, Figure 1 of the paper: a falling sky-blue curve, shaded beneath, plots the guaranteed share of the best offer, from 60% to 100%, against the variance of the best offer divided by its squared mean on a logarithmic scale from 10⁻⁴ to 10³. Three amber dots are labelled 86.80% (V = 0.01), 76.52% (V = 0.1) and 66.93% (V = 1). A dotted rose vertical line with a rose dot on the curve marks where the hardest cases change shape, at V ≈ 0.134, and a dashed grey line near the bottom marks 1 − 1/e ≈ 63.2%, the guarantee with no variance bound, which the curve approaches on the right.';

const thumbnailHero = () => {
  check();
  const c = curvePts(), ic = BUDGETS.indexOf('critical');
  let o = `<line x1="${P.x0}" y1="${f(PY(FLOOR))}" x2="${P.x1}" y2="${f(PY(FLOOR))}" stroke="${dim}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  o += `<path d="M${f(c[0][0])} ${P.bot}` + c.map(([x, y]) => `L${f(x)} ${f(y)}`).join('') + `L${f(c[c.length - 1][0])} ${P.bot}Z" fill="${SKY}" fill-opacity="0.16"/>`;
  o += `<path d="` + c.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('') + `" fill="none" stroke="${SKY}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const m of MARKS) { const i = BUDGETS.indexOf(m.V); o += `<circle cx="${f(c[i][0])}" cy="${f(c[i][1])}" r="7" fill="${AMBER}"/>`; }
  o += `<circle cx="${f(c[ic][0])}" cy="${f(c[ic][1])}" r="5.5" fill="${ROSE}"/>`;
  return `<div class="eq-label">PROPHET SECRETARY · ONE THRESHOLD · VARIANCE BOUND</div>
  <svg viewBox="630 60 540 280" style="width:100%;height:200px" aria-label="A falling sky-blue curve over a dashed floor line, with three amber dots and one rose dot on it: the guaranteed share of the best offer falls towards 63.2% as the best offer becomes less predictable."><rect x="630" y="60" width="540" height="280" fill="${GROUND}"/>${o}</svg>
  <div class="eq">more predictable best offer, higher guarantee</div>
  <div class="note">exact guarantee · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
