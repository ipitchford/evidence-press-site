'use strict';
// Banner for predicting-discoveries-overlapping-observations (DOI 10.5281/zenodo.25107949).
// "This image helps the reader understand" that each observation records several labels at once, so the same label
// can sit inside several observations; that some labels have not been seen yet; and that the least error any forecast
// can guarantee grows with the size of the next survey, up to a survey as large as the first.
// Source of the curve: the fixed-size constant C_F(r) of Theorem 1, as tabulated beside Figure 1 of the paper
// (Section 3): C_F = 0.029458, 0.092645, 0.262937, 0.545258, 0.993681 at r = 0.10, 0.25, 0.50, 0.75, 1.00, and
// C_F(0) = 0. The curve is a monotone cubic through exactly these points; check() asserts the points, that the curve
// is increasing and that it reaches the top of its band only at r = 1. No numbers are drawn.
// The ovals and labels are schematic (no figure of the paper draws them); check() computes from the geometry which
// ovals contain each label and asserts that every seen label lies in at least one oval, at least three labels lie in
// two or more, no oval holds more than B = 4 labels, and every unseen label lies outside all ovals.
// Reference: house style of earlier banners (dark ground; amber, rose and mint ink; words-only labels).
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2', LILAC = '#cdb8f4', PEACH = '#f5b994';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Theorem 1 / Figure 1: fixed-size constant C_F(r), with C_F(0) = 0.
const CF = [[0, 0], [0.10, 0.029458], [0.25, 0.092645], [0.50, 0.262937], [0.75, 0.545258], [1.00, 0.993681]];
const B = 4;
// Observations (ovals): centre, radii, rotation in degrees, colour.
const OVALS = [
  { cx: 690, cy: 140, rx: 88, ry: 54, rot: -14, c: AMBER },
  { cx: 800, cy: 112, rx: 92, ry: 50, rot: 9, c: ROSE },
  { cx: 772, cy: 196, rx: 96, ry: 46, rot: -6, c: MINT },
  { cx: 910, cy: 158, rx: 90, ry: 56, rot: 18, c: SKY },
  { cx: 1020, cy: 124, rx: 80, ry: 52, rot: -10, c: LILAC },
  { cx: 996, cy: 212, rx: 88, ry: 44, rot: 6, c: PEACH },
];
// Labels seen so far, and labels not yet seen (just outside every oval).
const SEEN = [[640, 150], [742, 124], [728, 170], [790, 88], [842, 98], [860, 132], [838, 190], [790, 222],
  [880, 170], [948, 134], [962, 182], [1000, 160], [1050, 110], [1040, 214], [980, 236]];
const POINTED = 2; // the shared label (amber and mint ovals) that the caption points to
const UNSEEN = [[600, 216], [1128, 168], [1098, 74], [872, 252]];

function inside(o, [x, y]) {
  const t = -o.rot * Math.PI / 180, dx = x - o.cx, dy = y - o.cy;
  const u = dx * Math.cos(t) - dy * Math.sin(t), v = dx * Math.sin(t) + dy * Math.cos(t);
  return (u / o.rx) ** 2 + (v / o.ry) ** 2 < 0.92; // a margin so a dot is visibly inside
}
function outsideAll([x, y]) {
  return OVALS.every((o) => {
    const t = -o.rot * Math.PI / 180, dx = x - o.cx, dy = y - o.cy;
    const u = dx * Math.cos(t) - dy * Math.sin(t), v = dx * Math.sin(t) + dy * Math.cos(t);
    return (u / o.rx) ** 2 + (v / o.ry) ** 2 > 1.12;
  });
}
const memberships = () => SEEN.map((p) => OVALS.filter((o) => inside(o, p)).length);

// Monotone cubic (Fritsch–Carlson) through the C_F points.
function curve(n = 80) {
  const xs = CF.map((p) => p[0]), ys = CF.map((p) => p[1]), k = xs.length;
  const d = [], m = new Array(k);
  for (let i = 0; i < k - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[k - 1] = d[k - 2];
  for (let i = 1; i < k - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < k - 1; i++) {
    const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b;
    if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  const out = [];
  for (let j = 0; j <= n; j++) {
    const x = j / n; let i = 0;
    while (i < k - 2 && x > xs[i + 1]) i++;
    const hh = xs[i + 1] - xs[i], t = (x - xs[i]) / hh;
    const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2;
    out.push([x, h00 * ys[i] + h10 * hh * m[i] + h01 * ys[i + 1] + h11 * hh * m[i + 1]]);
  }
  return out;
}

function check() {
  const want = [[0, 0], [0.1, 0.029458], [0.25, 0.092645], [0.5, 0.262937], [0.75, 0.545258], [1, 0.993681]];
  if (JSON.stringify(CF) !== JSON.stringify(want)) throw new Error('curve points differ from Theorem 1 / Figure 1');
  const c = curve();
  for (let j = 1; j < c.length; j++) if (!(c[j][1] > c[j - 1][1])) throw new Error('curve must increase');
  for (const [x, y] of CF) {
    const q = c.find((p) => Math.abs(p[0] - x) < 1e-9);
    if (q && Math.abs(q[1] - y) > 1e-9) throw new Error('curve misses a table point');
  }
  const mem = memberships();
  if (mem.some((v) => v < 1)) throw new Error('a seen label lies outside every oval');
  if (mem.filter((v) => v >= 2).length < 5) throw new Error('fewer than five labels shared by several ovals');
  if (mem[POINTED] < 2) throw new Error('the caption must point to a shared label');
  for (const o of OVALS) if (SEEN.filter((p) => inside(o, p)).length > B) throw new Error('an oval holds more than B labels');
  if (OVALS.some((o) => SEEN.filter((p) => inside(o, p)).length < 2)) throw new Error('every oval should hold at least two labels');
  if (!UNSEEN.every(outsideAll)) throw new Error('an unseen label overlaps an oval');
}

function scene(s = 1, labels = true) {
  const mem = memberships();
  let o = '';
  for (const v of OVALS) {
    o += `<ellipse cx="${v.cx}" cy="${v.cy}" rx="${v.rx}" ry="${v.ry}" transform="rotate(${v.rot} ${v.cx} ${v.cy})" fill="${v.c}" fill-opacity="0.13" stroke="${v.c}" stroke-opacity="0.8" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
  }
  SEEN.forEach(([x, y], i) => {
    const shared = mem[i] >= 2;
    if (shared) o += `<circle cx="${x}" cy="${y}" r="${(11 * s).toFixed(1)}" fill="${ink}" fill-opacity="0.14"/>`;
    o += `<circle cx="${x}" cy="${y}" r="${((shared ? 6.2 : 5) * s).toFixed(1)}" fill="${ink}" stroke="${GROUND}" stroke-width="${(1.3 * s).toFixed(1)}"/>`;
  });
  for (const [x, y] of UNSEEN) {
    o += `<circle cx="${x}" cy="${y}" r="${(6 * s).toFixed(1)}" fill="none" stroke="${ink}" stroke-opacity="0.6" stroke-width="${(1.5 * s).toFixed(1)}" stroke-dasharray="${(2.5 * s).toFixed(1)} ${(2.5 * s).toFixed(1)}"/>`;
  }
  // The curve: least worst-case error against the size of the next survey, up to as large as the first.
  const X0 = 640, X1 = 1100, Y0 = 352, Y1 = 282;
  const pts = curve().map(([r, c]) => [X0 + r * (X1 - X0), Y0 - (c / CF[CF.length - 1][1]) * (Y0 - Y1)]);
  o += `<path d="M${X0} ${Y0}H${X1}" stroke="${dim}" stroke-opacity="0.35" stroke-width="${(1 * s).toFixed(1)}"/>`;
  o += `<path d="${pts.map((p, j) => (j ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('')}" fill="none" stroke="${AMBER}" stroke-width="${(2.4 * s).toFixed(1)}" stroke-linecap="round"/>`;
  o += `<circle cx="${X1}" cy="${Y1}" r="${(4.5 * s).toFixed(1)}" fill="${AMBER}"/>`;
  if (labels) {
    o += text(800, 50, 'each oval: one observation', 13, dim, 'middle', 'bold');
    const [px, py] = SEEN[POINTED];
    o += `<path d="M${px} ${py + 12}L${px - 18} 254" stroke="${ink}" stroke-opacity="0.55" stroke-width="1"/>`;
    o += text(px - 18, 270, 'a label in several observations', 13, ink, 'middle', 'bold');
    o += text(1128, 200, 'not yet seen', 12.5, dim, 'middle');
    o += text(X1 - 14, Y1 - 4, 'least error any forecast can guarantee', 13, AMBER, 'end', 'bold');
    o += text(X0, Y0 + 20, 'next survey small', 12, dim, 'start');
    o += text(X1, Y0 + 20, 'as large as the first', 12, dim, 'end');
  }
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Predicting discoveries', 32, ink, 'start', 'bold');
  s += text(40, 108, 'from overlapping observations', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Each observation records several labels at', 15, ink);
  s += text(40, 173, 'once: species in a plot, positions in a read,', 15, ink);
  s += text(40, 194, 'products on an invoice. Up to doubling the', 15, ink);
  s += text(40, 215, 'survey, the least error any forecast of new', 15, ink);
  s += text(40, 236, 'labels can guarantee is now known to first', 15, ink);
  s += text(40, 257, 'order, with an explicit constant.', 15, ink);
  s += text(40, 316, 'Worst case and long run only. When the second', 12, dim);
  s += text(40, 332, 'survey was genuinely later or separate, the', 12, dim);
  s += text(40, 348, 'intervals missed in four of five comparisons.', 12, dim);
  s += scene();
  return s;
};

const description = 'Banner for a paper on forecasting how many new labels a second survey will find when each observation records several labels at once. Headline: Predicting discoveries from overlapping observations. Text: each observation records several labels at once, such as species in a plot, positions in a read or products on an invoice; up to doubling the survey, the least error any forecast of new labels can guarantee is now known to first order, with an explicit constant. A note says that this is a worst-case, long-run statement, and that when the second survey was genuinely later or separate the intervals missed in four of five comparisons. On the right, six overlapping translucent ovals in amber, rose, mint, blue, lilac and peach stand for observations, labelled "each oval: one observation". Small light dots inside them stand for labels; five dots sit where two ovals overlap and carry a soft halo; a thin line joins one of them to the caption "a label in several observations". A few hollow dashed dots just outside the ovals are labelled "not yet seen". Along the bottom a thin amber curve rises ever more steeply from left to right, labelled "least error any forecast can guarantee", between the words "next survey small" and "as large as the first"; it follows the fixed-size constant of Theorem 1 as plotted in Figure 1 of the paper. No numbers are shown.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">UNSEEN SPECIES · MINIMAX FORECASTING · PREDICTION INTERVALS</div>
  <svg viewBox="580 40 580 330" style="width:100%;height:200px" aria-label="Six overlapping translucent ovals with small light dots inside, several in the overlaps; hollow dashed dots just outside; a thin amber curve rising along the bottom.">${scene(1.25, false)}</svg>
  <div class="eq">the least error any forecast can guarantee</div>
  <div class="note">sharp limits up to doubling · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
