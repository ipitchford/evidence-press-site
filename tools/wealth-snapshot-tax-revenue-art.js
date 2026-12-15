'use strict';
// Banner for wealth-snapshot-tax-revenue (DOI 10.5281/zenodo.25242392).
// "This image helps the reader understand" that economies with identical wealth statistics today can yield very different
// wealth-tax revenue later, because the statistics do not show whether the same people stay rich.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled chart. All text goes through text().
// Source: Figure 2 of the paper, results/revenue_paths.csv (one snapshot, variance 0.073, 2% tax above US$50 million),
// values copied verbatim at whole years by the stage-A build script. check() asserts the values of Table 3 (year 10, year 30)
// and Table 4 (layered types, width 0.1, 16 types). The 18% to 51% in the statement is results/speed_bands.csv (speeds
// between one tenth and ten times the average): 17.6 and 50.6. Layered types are a contrived construction, so labelled.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#9cc8e8', MINT = '#9fe0c3';
const colors = [MINT, AMBER, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = null, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate === null ? t : `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>`;
};

// ---- data: results/revenue_paths.csv, revenue as a percentage of static at years 0, 1, 2, ... ----
const D = {
  home: [100.00, 98.89, 98.51, 98.33, 98.21, 98.11, 98.02, 97.94, 97.86, 97.78, 97.71, 97.64, 97.57, 97.51, 97.45, 97.39, 97.33, 97.28, 97.23, 97.18, 97.13, 97.08, 97.04, 97.00, 96.96, 96.92, 96.88, 96.85, 96.81, 96.78, 96.75],
  one: [100.00, 98.06, 96.21, 94.44, 92.75, 91.13, 89.57, 88.08, 86.65, 85.28, 83.97, 82.71, 81.49, 80.33, 79.21, 78.14, 77.11, 76.12, 75.17, 74.25, 73.37, 72.53, 71.71, 70.93, 70.18, 69.46, 68.76, 68.09, 67.45, 66.83, 66.24],
  mixed: [100.00, 98.06, 96.20, 94.41, 92.70, 91.05, 89.45, 87.92, 86.43, 85.00, 83.62, 82.28, 80.98, 79.73, 78.51, 77.33, 76.19, 75.08, 74.01, 72.97, 71.96, 70.98, 70.03, 69.10, 68.20, 67.33, 66.48, 65.65, 64.85, 64.07, 63.31],
  frozen: [100.00, 98.02, 96.08, 94.18, 92.31, 90.48, 88.69, 86.94, 85.21, 83.53, 81.87, 80.25, 78.66, 77.11, 75.58, 74.08, 72.61, 71.18, 69.77, 68.39, 67.03, 65.70, 64.40, 63.13, 61.88, 60.65, 59.45, 58.27, 57.12, 55.99, 54.88],
  layered: [100.00, 86.60, 74.92, 64.87, 56.20, 48.72, 42.27, 36.71, 31.91, 27.78, 24.22],
};
const LONG_RUN = [17.6, 50.6];   // results/speed_bands.csv, variance 0.073, speeds 0.1 to 10

function check() {
  for (const k of ['home', 'one', 'mixed', 'frozen']) if (D[k].length !== 31) throw new Error('series length ' + k);
  if (D.layered.length !== 11) throw new Error('layered series length');
  for (const k of Object.keys(D)) {
    if (Math.abs(D[k][0] - 100) > 0.01) throw new Error(k + ' must start at static');
    for (let i = 1; i < D[k].length; i++) if (!(D[k][i] < D[k][i - 1] && D[k][i] > 0)) throw new Error(k + ' must fall at year ' + i);
  }
  const want = { home: [97.7, 96.8], one: [84.0, 66.2], mixed: [83.6, 63.3], frozen: [81.9, 54.9] };   // Table 3
  for (const k of Object.keys(want)) for (const [i, y] of [[0, 10], [1, 30]]) if (Math.abs(D[k][y] - want[k][i]) > 0.0501) throw new Error(`${k} year ${y}: ${D[k][y]}`);
  if (Math.round(D.layered[10]) !== 24) throw new Error('layered year 10');                                  // Table 4
  if (Math.round(LONG_RUN[0]) !== 18 || Math.round(LONG_RUN[1]) !== 51) throw new Error('long-run band');
  return Object.keys(D).length;
}

// ---- chart geometry (right side) ----
const C = { x0: 640, x1: 1030, y0: 66, y1: 318, tmax: 30, vmax: 105 };
const f = (v) => v.toFixed(1);
const X = (t) => C.x0 + (t / C.tmax) * (C.x1 - C.x0);
const Y = (v) => C.y1 - (v / C.vmax) * (C.y1 - C.y0);
const LINES = [['layered', ROSE, '7 4'], ['frozen', AMBER, ''], ['mixed', SKY, '8 4'], ['one', ink, ''], ['home', MINT, '']];
const curves = () => LINES.map(([k, c, dash]) =>
  `<polyline points="${D[k].map((v, t) => `${f(X(t))},${f(Y(v))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="3"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round"/>`).join('');
const frame = () => `<rect x="${f(X(0))}" y="${C.y0}" width="${f(X(10) - X(0))}" height="${C.y1 - C.y0}" fill="${ink}" fill-opacity="0.09"/>`
  + `<line x1="${C.x0}" y1="${f(Y(100))}" x2="${C.x1}" y2="${f(Y(100))}" stroke="${dim}" stroke-width="1.2" stroke-dasharray="2 4"/>`;

// generous Arial widths, as in the house modules: bold about 0.6 em per character, regular about 0.53 em
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  if (L.rotate === -90) return { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 560;   // the left column must end before this x
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    if (L.x < LEFT_EDGE && b.x1 > LEFT_EDGE) throw new Error('left-column text "' + L.s + '" crosses into the chart');
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, b = boxes[j].b;
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" / "${boxes[j].L.s}"`);
  }
  // no label may touch a curve
  for (const { L, b } of boxes) for (const [k] of LINES) for (let t = 0; t <= D[k].length - 1; t += 0.1) {
    const i = Math.min(Math.floor(t), D[k].length - 2), v = D[k][i] + (t - i) * (D[k][i + 1] - D[k][i]);
    if (X(t) > b.x0 - 2 && X(t) < b.x1 + 2 && Y(v) > b.y0 - 2 && Y(v) < b.y1 + 2) throw new Error(`label "${L.s}" touches the ${k} curve`);
  }
  return boxes.length;
}

function chart() {
  let o = frame() + curves();
  o += `<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-width="1.3"/>`;
  for (const v of [0, 50, 100]) {
    o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 9, f(Y(v) + 4.5), String(v), 13, dim, 'end');
  }
  for (const t of [0, 10, 20, 30]) {
    o += `<line x1="${f(X(t))}" y1="${C.y1}" x2="${f(X(t))}" y2="${C.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(t)), C.y1 + 20, String(t), 13, dim, 'middle');
  }
  o += text((C.x0 + C.x1) / 2, C.y1 + 42, 'Years since the tax began', 14, dim, 'middle');
  o += text(C.x0 - 46, (C.y0 + C.y1) / 2, 'Revenue, % of static', 14, dim, 'middle', 'normal', -90);
  o += text(C.x0, C.y0 - 24, 'One wealth snapshot, five computed revenue paths', 15, ink, 'start', 'bold');
  o += text(f(X(5)), f(Y(5)), 'ten-year window', 13, dim, 'middle');
  const e = C.x1 + 9;
  o += text(e, f(Y(94.5)), 'home ranges', 14, MINT, 'start', 'bold');
  o += text(e, f(Y(67.5)), 'one type', 14, ink, 'start', 'bold');
  o += text(e, f(Y(59.8)), 'mixed speeds', 14, SKY, 'start', 'bold');
  o += text(e, f(Y(51)), 'nearly frozen', 14, AMBER, 'start', 'bold');
  o += text(f(X(10.8)), f(Y(22)), 'layered (contrived)', 14, ROSE, 'start', 'bold');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'Same wealth statistics today.', 27, ink, 'start', 'bold');
  s += text(40, 108, 'Very different tax takes later.', 27, ink, 'start', 'bold');
  const body = ['A wealth tax can raise less over time if it falls on the', 'same people every year. Statistics on who owns how', 'much do not show whether they are the same people.',
    'In one worked example where people differ only in how', 'fast their wealth moves, ten-year revenue barely', 'changes, but long-run revenue runs from 18% to 51%', 'of the simple “static” estimate.'];
  body.forEach((t, i) => { s += text(40, 148 + 22 * i, t, 16, ink); });
  s += text(40, 326, 'Illustrative economy, 2% tax above US$50 million. Not a forecast for', 13, dim);
  s += text(40, 343, 'any country, and no view on whether to tax wealth.', 13, dim);
  s += text(40, 360, 'AI-assisted, internally checked, not peer reviewed.', 13, dim);
  return s + chart();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on what wealth statistics can say about wealth-tax revenue. Headline: Same wealth statistics today. Very different tax takes later. Text: a wealth tax can raise less over time if it falls on the same people every year; statistics on who owns how much do not show whether they are the same people; in one worked example where people differ only in how fast their wealth moves, ten-year revenue barely changes, but long-run revenue runs from 18% to 51% of the simple static estimate. A note says: illustrative economy, 2% tax above US$50 million, not a forecast for any country, and no view on whether to tax wealth; AI-assisted, internally checked, not peer reviewed. On the right, a chart titled "One wealth snapshot, five computed revenue paths" follows Figure 2 of the paper: revenue as a percentage of the static figure against years since the tax began, from 0 to 30, with the first ten years shaded and labelled "ten-year window". All five lines start at 100. After 30 years "home ranges" is at 97, "one type" at 66, "mixed speeds" at 63 and "nearly frozen" at 55. A dashed line labelled "layered (contrived)", computed for ten years only, falls to 24 at year ten.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">WEALTH TAX · REVENUE FORECASTS · WHO STAYS RICH</div>
  <svg viewBox="620 56 430 270" style="width:100%;height:200px" aria-label="Five lines start at the same point on the left and fan out to the right: one stays nearly level, three fall gently, and one dashed line falls steeply."><rect x="620" y="56" width="430" height="270" fill="${GROUND}"/>${frame()}${curves()}<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-width="1.3"/></svg>
  <div class="eq">same snapshot, different tax takes</div>
  <div class="note">illustrative economy · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: D };
