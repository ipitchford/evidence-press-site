'use strict';
// Banner for autocatalytic-core-washout (DOI 10.5281/zenodo.25244031).
// "This image helps the reader understand" that one flow rate (washout) separates survival from extinction, and that far
// below it there is a band of flow rates in which the mixture survives although its steady state is unstable.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled chart. All text goes through text().
// Sources: band ends from results/window.json (Theorem 5.1); washout rate from results/exact_checks.json; stability on
// either side of the band is certified for flow rates 0.01 to 41. The curve is results/branch.csv (share of the inlet food
// held in the mixture at the steady state), an ordinary floating-point computation, so it is labelled "computed".
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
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

// ---- data, copied by the stage-A build script ----
const LO = 0.2631897884, HI = 2.4152408204, MU = 41.043992813632;   // ends of the unstable window, washout rate
const CURVE = [[0.01, 97.3396], [0.0120338, 97.0473], [0.0144812, 96.7164], [0.0174263, 96.3399], [0.0209705, 95.91], [0.0252354, 95.4168], [0.0303677, 94.8486], [0.0365438, 94.1915], [0.043976, 93.4286], [0.0529198, 92.5403], [0.0636825, 91.5032], [0.0766341, 90.2905], [0.0922198, 88.8713], [0.110975, 87.2105], [0.133545, 85.2695], [0.160705, 83.0063], [0.193389, 80.3774], [0.23272, 77.3392], [0.28005, 73.8517], [0.337006, 69.8831], [0.405546, 65.416], [0.488025, 60.455], [0.587279, 55.0358], [0.706718, 49.2334], [0.850449, 43.1682], [1.01375, 37.3207], [1.13081, 33.7132], [1.26138, 30.182], [1.40704, 26.7713], [1.56951, 23.5229], [1.75074, 20.4734], [1.95289, 17.6524], [2.17839, 15.0805], [2.42993, 12.7691], [2.71051, 10.7203], [3.0235, 8.9277], [3.37262, 7.37792], [3.76205, 6.05267], [4.19645, 4.93049], [4.68102, 3.98852], [5.22153, 3.20387], [5.82446, 2.55473], [6.49701, 2.021], [7.24721, 1.58471], [8.08405, 1.23019], [9.01751, 0.943957], [10.0588, 0.714621], [11.2202, 0.532611], [12.5158, 0.389889], [13.961, 0.279653], [15.5731, 0.196068], [17.3713, 0.134049], [19.3772, 0.0891421], [21.6146, 0.0574659], [24.1105, 0.0357183], [26.8945, 0.0211843], [30.0, 0.0117231], [33.1754, 0.0060992], [35.4377, 0.00354511], [37.0496, 0.00220537], [38.1981, 0.00143284], [39.0163, 0.000957982], [39.5993, 0.000652996], [40.0147, 0.000451039], [40.3106, 0.000314415], [40.5215, 0.000220584], [40.6717, 0.000155454], [40.7788, 0.000109902], [40.855, 7.7873e-05], [40.9094, 5.52662e-05], [40.9481, 3.92666e-05], [40.9756, 2.79213e-05], [40.9953, 1.98653e-05], [41.0093, 1.41394e-05], [41.0193, 1.00669e-05], [41.024, 8.142e-06]];   // [flow rate, share of inlet food held in the mixture, %]

function check() {
  if (LO.toFixed(4) !== '0.2632' || HI.toFixed(4) !== '2.4152' || MU.toFixed(3) !== '41.044') throw new Error('band ends or washout rate');
  if (!(CURVE.length > 40 && CURVE[0][0] === 0.01)) throw new Error('curve');
  for (let i = 1; i < CURVE.length; i++) if (!(CURVE[i][0] > CURVE[i - 1][0] && CURVE[i][1] < CURVE[i - 1][1] && CURVE[i][0] < MU)) throw new Error('curve must fall, below washout, at ' + i);
  return 3;
}

// ---- chart geometry (right side), logarithmic flow-rate axis ----
const C = { x0: 640, x1: 1170, y0: 118, y1: 306, dmin: 0.01, dmax: 400 };
const f = (v) => v.toFixed(1);
const X = (d) => C.x0 + (Math.log(d / C.dmin) / Math.log(C.dmax / C.dmin)) * (C.x1 - C.x0);
const Y = (v) => C.y1 - (v / 108) * (C.y1 - C.y0);
const band = (a, b, c, o) => `<rect x="${f(X(a))}" y="${C.y0}" width="${f(X(b) - X(a))}" height="${C.y1 - C.y0}" fill="${c}" fill-opacity="${o}"/>`;
const frame = () => band(C.dmin, LO, MINT, 0.12) + band(LO, HI, AMBER, 0.32) + band(HI, MU, MINT, 0.12) + band(MU, C.dmax, ROSE, 0.16)
  + `<line x1="${f(X(MU))}" y1="${C.y0}" x2="${f(X(MU))}" y2="${C.y1}" stroke="${ROSE}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
const pts = () => CURVE.map(([d, v]) => `${f(X(d))},${f(Y(v))}`).concat([`${f(X(MU))},${f(Y(0))}`]);
const curves = () => `<polyline points="${pts().join(' ')}" fill="none" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`
  + `<line x1="${f(X(MU))}" y1="${f(Y(0))}" x2="${C.x1}" y2="${f(Y(0))}" stroke="${ROSE}" stroke-width="4"/>`;

// generous Arial widths, as in the house modules: bold about 0.6 em per character, regular about 0.53 em
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  if (L.rotate === -90) return { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 575;   // the left column must end before this x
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
  // no label may touch the curve
  const P = pts().map((p) => p.split(',').map(Number));
  for (const { L, b } of boxes) for (let i = 1; i < P.length; i++) for (let s = 0; s <= 1; s += 0.1) {
    const x = P[i - 1][0] + s * (P[i][0] - P[i - 1][0]), y = P[i - 1][1] + s * (P[i][1] - P[i - 1][1]);
    if (x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2) throw new Error(`label "${L.s}" touches the curve`);
  }
  return boxes.length;
}

const mid = (a, b) => f((X(a) + X(b)) / 2);
function chart() {
  let o = frame() + curves();
  o += `<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-width="1.3"/>`;
  for (const v of [0, 50, 100]) {
    o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 9, f(Y(v) + 4.5), String(v), 13, dim, 'end');
  }
  for (const [d, s, c] of [[0.01, '0.01', dim], [LO, '0.263', AMBER], [HI, '2.415', AMBER], [MU, '41.04', ROSE]]) {
    o += `<line x1="${f(X(d))}" y1="${C.y1}" x2="${f(X(d))}" y2="${C.y1 + 6}" stroke="${c}" stroke-width="1.6"/>`;
    o += text(f(X(d)), C.y1 + 22, s, 14, c, 'middle', c === dim ? 'normal' : 'bold');
  }
  o += text((C.x0 + C.x1) / 2, C.y1 + 46, 'Flow rate of the pump (log scale, model units)', 14, dim, 'middle');
  o += text(C.x0 - 44, (C.y0 + C.y1) / 2, '% of food in mixture', 13, dim, 'middle', 'normal', -90);
  o += text(C.x0, 50, 'One worked reactor: only the pump speed changes', 15, ink, 'start', 'bold');
  const z = (a, b, l1, l2, c) => text(mid(a, b), C.y0 - 26, l1, 14, c, 'middle', 'bold') + text(mid(a, b), C.y0 - 9, l2, 14, c, 'middle', 'bold');
  o += z(C.dmin, LO, 'steady state', 'stable', MINT) + z(LO, HI, 'steady state', 'unstable', AMBER) + z(HI, MU, 'steady state', 'stable', MINT) + z(MU, C.dmax, 'washed', 'out', ROSE);
  o += text(f(X(3.4)), f(Y(45)), 'computed', 13, ink, 'start') + text(f(X(3.4)), f(Y(45) + 16), 'steady state', 13, ink, 'start');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'Outrun the pump,', 30, ink, 'start', 'bold');
  s += text(40, 110, 'or wash away', 30, ink, 'start', 'bold');
  const body = ['A self-copying chemical mixture in a flow reactor survives', 'only if a tiny seed of it grows faster than the pump', 'removes it. For a defined class of minimal networks that rule',
    'is exact, and a bigger seed makes no difference. But', 'surviving is not settling: in one worked reactor the steady', 'state is unstable between flow rates 0.263 and 2.415, far', 'below its washout rate of 41.04.'];
  body.forEach((t, i) => { s += text(40, 150 + 22 * i, t, 16, ink); });
  s += text(40, 330, 'Proved for a model; example rate constants are illustrative.', 13, dim);
  s += text(40, 348, 'AI-assisted, internally checked, not peer reviewed.', 13, dim);
  return s + chart();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on self-copying chemical mixtures in flow reactors. Headline: Outrun the pump, or wash away. Text: a self-copying chemical mixture in a flow reactor survives only if a tiny seed of it grows faster than the pump removes it; for a defined class of minimal networks that rule is exact, and a bigger seed makes no difference; but surviving is not settling: in one worked reactor the steady state is unstable between flow rates 0.263 and 2.415, far below its washout rate of 41.04. A note says: proved for a model; example rate constants are illustrative; AI-assisted, internally checked, not peer reviewed. On the right, a chart titled "One worked reactor: only the pump speed changes" has a logarithmic flow-rate axis in model units. From 0.01 to 0.263 a band is labelled "steady state stable", from 0.263 to 2.415 "steady state unstable", from 2.415 to 41 "steady state stable", and beyond 41.04 "washed out". A computed curve shows the share of the food held in the mixture at the steady state, falling from about 97 per cent at the slowest flow to zero at washout.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SELF-COPYING CHEMISTRY · FLOW REACTORS</div>
  <svg viewBox="625 106 560 212" style="width:100%;height:200px" aria-label="Four coloured bands along a flow-rate axis: stable, unstable, stable, washed out. A curve falls from near the top on the left to zero at the last band."><rect x="625" y="106" width="560" height="212" fill="${GROUND}"/>${frame()}${curves()}<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-width="1.3"/></svg>
  <div class="eq">survival is not steadiness</div>
  <div class="note">model result · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: { LO, HI, MU, CURVE } };
