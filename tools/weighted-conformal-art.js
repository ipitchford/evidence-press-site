'use strict';
// Banner for weighted-conformal-shared-calibration (DOI 10.5281/zenodo.25107894).
// "This image helps the reader understand" that many tests ranked against one shared, reweighted reference sample can push
// a test slightly above its nominal level; that the sharp first-order constant of that excess stays on Lim's conjectured
// value up to one level (log 2) and then bends upward (Figure 1 of the paper); and that in the worked 100-test design the
// worst case is pinned to a narrow bracket, far below the earlier bound (Figure 3).
// Data (copied by scripts/make_art.py from the package, not typed): checks/independent/logs/figures-data.tex, the plotted
// points of C(q)/(1 - q) and of Lim's band-construction curve, with log 2 and q2; checks/extension/family_search.log, the
// best law found (lower end of the bracket); checks/independent/logs/constants.txt, the finite bound (upper end) and the
// first-order optimum; checks/logs/lim-comparison.txt, the bound from Lim's Theorem 17 with the same information.
// Drawn: 100 thin test marks (m = 100 in the worked design) standing on one shared reference strip whose ticks take two
// widths (raw weights 1 and 2, weight ratio B = 2). Their positions are schematic. Below, the curve of Figure 1 on a linear
// level axis with the conjectured value dashed and the bend marked. Bottom left, the axis of Figure 3 (excess above the
// nominal level, linear, 0 to 17.3 units of 1e-5) with the bracket shaded. No numbers appear in the image.
// Reference: "Finite-sample affine diversification" (docs/ART_DIRECTION.md house style): the uncertainty region and the
// contrasting conclusions carry the explanation, with restrained labels and colour.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', SKY = '#9cc9f0', MINT = '#9fe0c3', ROSE = '#f2a7c3';
const colors = [SKY, AMBER, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const DATA = {"curve":[[0.005,0.5],[0.01,0.5],[0.015,0.5],[0.02,0.5],[0.025,0.5],[0.03,0.5],[0.035,0.5],[0.04,0.5],[0.045,0.5],[0.05,0.5],[0.055,0.5],[0.06,0.5],[0.065,0.5],[0.07,0.5],[0.075,0.5],[0.08,0.5],[0.085,0.5],[0.09,0.5],[0.095,0.5],[0.1,0.5],[0.105,0.5],[0.11,0.5],[0.115,0.5],[0.12,0.5],[0.125,0.5],[0.13,0.5],[0.135,0.5],[0.14,0.5],[0.145,0.5],[0.15,0.5],[0.155,0.5],[0.16,0.5],[0.165,0.5],[0.17,0.5],[0.175,0.5],[0.18,0.5],[0.185,0.5],[0.19,0.5],[0.195,0.5],[0.2,0.5],[0.205,0.5],[0.21,0.5],[0.215,0.5],[0.22,0.5],[0.225,0.5],[0.23,0.5],[0.235,0.5],[0.24,0.5],[0.245,0.5],[0.25,0.5],[0.255,0.5],[0.26,0.5],[0.265,0.5],[0.27,0.5],[0.275,0.5],[0.28,0.5],[0.285,0.5],[0.29,0.5],[0.295,0.5],[0.3,0.5],[0.305,0.5],[0.31,0.5],[0.315,0.5],[0.32,0.5],[0.325,0.5],[0.33,0.5],[0.335,0.5],[0.34,0.5],[0.345,0.5],[0.35,0.5],[0.355,0.5],[0.36,0.5],[0.365,0.5],[0.37,0.5],[0.375,0.5],[0.38,0.5],[0.385,0.5],[0.39,0.5],[0.395,0.5],[0.4,0.5],[0.405,0.5],[0.41,0.5],[0.415,0.5],[0.42,0.5],[0.425,0.5],[0.43,0.5],[0.435,0.5],[0.44,0.5],[0.445,0.5],[0.45,0.5],[0.455,0.5],[0.46,0.5],[0.465,0.5],[0.47,0.5],[0.475,0.5],[0.48,0.5],[0.485,0.5],[0.49,0.5],[0.495,0.5],[0.5,0.5],[0.505,0.5],[0.51,0.5],[0.515,0.5],[0.52,0.5],[0.525,0.5],[0.53,0.5],[0.535,0.5],[0.54,0.5],[0.545,0.5],[0.55,0.5],[0.555,0.5],[0.56,0.5],[0.565,0.5],[0.57,0.5],[0.575,0.5],[0.58,0.5],[0.585,0.5],[0.59,0.5],[0.595,0.5],[0.6,0.5],[0.605,0.5],[0.61,0.5],[0.615,0.5],[0.62,0.5],[0.625,0.5],[0.63,0.5],[0.635,0.5],[0.64,0.5],[0.645,0.5],[0.65,0.5],[0.655,0.5],[0.66,0.5],[0.665,0.5],[0.67,0.5],[0.675,0.5],[0.68,0.5],[0.685,0.5],[0.69,0.5],[0.695,0.50093],[0.7,0.50341],[0.705,0.50589],[0.71,0.50836],[0.715,0.51081],[0.72,0.51325],[0.725,0.51568],[0.73,0.51809],[0.735,0.52049],[0.74,0.52289],[0.745,0.52527],[0.75,0.52763],[0.755,0.52999],[0.76,0.53233],[0.765,0.53467],[0.77,0.53699],[0.775,0.5393],[0.78,0.54159],[0.785,0.54388],[0.79,0.54616],[0.795,0.54842],[0.8,0.55067],[0.805,0.55291],[0.81,0.55514],[0.815,0.55736],[0.82,0.55957],[0.825,0.56177],[0.83,0.56516],[0.835,0.56919],[0.84,0.57321],[0.845,0.57723],[0.85,0.58123],[0.855,0.58523],[0.86,0.58921],[0.865,0.59319],[0.87,0.59715],[0.875,0.60111],[0.88,0.60506],[0.885,0.61033],[0.89,0.61585],[0.895,0.62137],[0.9,0.62688],[0.905,0.63239],[0.91,0.63801],[0.915,0.64494],[0.92,0.65188],[0.925,0.65883],[0.93,0.66646],[0.935,0.67473],[0.94,0.68316],[0.945,0.6927],[0.95,0.70271],[0.955,0.71355],[0.96,0.72553],[0.965,0.7388],[0.97,0.75349],[0.975,0.77026],[0.98,0.78963],[0.985,0.81284],[0.99,0.84211],[0.995,0.88338]],"lim":[[0.005,0.00499],[0.01,0.00995],[0.015,0.01489],[0.02,0.0198],[0.025,0.02469],[0.03,0.02955],[0.035,0.03439],[0.04,0.03921],[0.045,0.044],[0.05,0.04877],[0.055,0.05351],[0.06,0.05824],[0.065,0.06293],[0.07,0.06761],[0.075,0.07226],[0.08,0.07688],[0.085,0.08149],[0.09,0.08607],[0.095,0.09063],[0.1,0.09516],[0.105,0.09968],[0.11,0.10417],[0.115,0.10863],[0.12,0.11308],[0.125,0.1175],[0.13,0.1219],[0.135,0.12628],[0.14,0.13064],[0.145,0.13498],[0.15,0.13929],[0.155,0.14358],[0.16,0.14786],[0.165,0.15211],[0.17,0.15634],[0.175,0.16054],[0.18,0.16473],[0.185,0.1689],[0.19,0.17304],[0.195,0.17717],[0.2,0.18127],[0.205,0.18535],[0.21,0.18942],[0.215,0.19346],[0.22,0.19748],[0.225,0.20148],[0.23,0.20547],[0.235,0.20943],[0.24,0.21337],[0.245,0.2173],[0.25,0.2212],[0.255,0.22508],[0.26,0.22895],[0.265,0.23279],[0.27,0.23662],[0.275,0.24043],[0.28,0.24422],[0.285,0.24799],[0.29,0.25174],[0.295,0.25547],[0.3,0.25918],[0.305,0.26288],[0.31,0.26655],[0.315,0.27021],[0.32,0.27385],[0.325,0.27747],[0.33,0.28108],[0.335,0.28466],[0.34,0.28823],[0.345,0.29178],[0.35,0.29531],[0.355,0.29883],[0.36,0.30232],[0.365,0.3058],[0.37,0.30927],[0.375,0.31271],[0.38,0.31614],[0.385,0.31955],[0.39,0.32294],[0.395,0.32632],[0.4,0.32968],[0.405,0.33302],[0.41,0.33635],[0.415,0.33966],[0.42,0.34295],[0.425,0.34623],[0.43,0.34949],[0.435,0.35274],[0.44,0.35596],[0.445,0.35918],[0.45,0.36237],[0.455,0.36555],[0.46,0.36872],[0.465,0.37186],[0.47,0.375],[0.475,0.37811],[0.48,0.38122],[0.485,0.3843],[0.49,0.38737],[0.495,0.39043],[0.5,0.39347],[0.505,0.39649],[0.51,0.3995],[0.515,0.4025],[0.52,0.40548],[0.525,0.40844],[0.53,0.4114],[0.535,0.41433],[0.54,0.41725],[0.545,0.42016],[0.55,0.42305],[0.555,0.42593],[0.56,0.42879],[0.565,0.43164],[0.57,0.43447],[0.575,0.4373],[0.58,0.4401],[0.585,0.44289],[0.59,0.44567],[0.595,0.44844],[0.6,0.45119],[0.605,0.45393],[0.61,0.45665],[0.615,0.45936],[0.62,0.46206],[0.625,0.46474],[0.63,0.46741],[0.635,0.47006],[0.64,0.47271],[0.645,0.47534],[0.65,0.47795],[0.655,0.48056],[0.66,0.48315],[0.665,0.48573],[0.67,0.48829],[0.675,0.49084],[0.68,0.49338],[0.685,0.49591],[0.69,0.49842],[0.695,0.50093],[0.7,0.50341],[0.705,0.50589],[0.71,0.50836],[0.715,0.51081],[0.72,0.51325],[0.725,0.51568],[0.73,0.51809],[0.735,0.52049],[0.74,0.52289],[0.745,0.52527],[0.75,0.52763],[0.755,0.52999],[0.76,0.53233],[0.765,0.53467],[0.77,0.53699],[0.775,0.5393],[0.78,0.54159],[0.785,0.54388],[0.79,0.54616],[0.795,0.54842],[0.8,0.55067],[0.805,0.55291],[0.81,0.55514],[0.815,0.55736],[0.82,0.55957],[0.825,0.56177],[0.83,0.56395],[0.835,0.56613],[0.84,0.56829],[0.845,0.57044],[0.85,0.57259],[0.855,0.57472],[0.86,0.57684],[0.865,0.57895],[0.87,0.58105],[0.875,0.58314],[0.88,0.58522],[0.885,0.58729],[0.89,0.58934],[0.895,0.59139],[0.9,0.59343],[0.905,0.59546],[0.91,0.59748],[0.915,0.59948],[0.92,0.60148],[0.925,0.60347],[0.93,0.60545],[0.935,0.60741],[0.94,0.60937],[0.945,0.61132],[0.95,0.61326],[0.955,0.61519],[0.96,0.61711],[0.965,0.61902],[0.97,0.62092],[0.975,0.62281],[0.98,0.62469],[0.985,0.62656],[0.99,0.62842],[0.995,0.63028]],"log2":0.6931,"q2":0.8268,"bracket":{"lower":0.050082475755346,"upper":0.0501576679113,"optimum":0.000117440740491},"limBound":[0.05729236,0.05729237]};
const M_TESTS = 100;          // tests in the worked design (Section 10)
const N_TICKS = 90;           // reference ticks drawn (the design has 19,999; the strip is schematic)
const CY_LO = 0.45, CY_HI = 0.92; // vertical range of C(q)/(1 - q) shown
const AX_HI = 17.3;           // Figure 3 axis, units of 1e-5 above the nominal level

// Deterministic, evenly spread schematic positions (additive recurrences with irrational steps).
const frac = (x) => x - Math.floor(x);
const testPos = (i) => frac(0.5 + i * 0.6180339887498949);
const tickPos = (j) => frac(0.25 + j * 0.7548776662466927);
const tickWeight = (j) => (frac(j * 0.5698402909980532) < 0.3 ? 2 : 1); // about three in ten ticks carry the larger weight

function check() {
  const c = DATA.curve, l = DATA.lim;
  if (c.length !== 199 || l.length !== 199) throw new Error('figure 1 point counts');
  if (DATA.log2 !== 0.6931 || DATA.q2 !== 0.8268) throw new Error('log 2 and q2 markers');
  for (const [q, v] of c) if (q <= DATA.log2 && v !== 0.5) throw new Error('flat at one half up to log 2');
  const above = c.filter(([q]) => q > DATA.log2);
  for (let i = 1; i < above.length; i++) if (!(above[i][1] > above[i - 1][1])) throw new Error('increasing above log 2');
  for (let i = 0; i < c.length; i++) {
    if (c[i][0] !== l[i][0]) throw new Error('aligned grids');
    if (c[i][0] > DATA.log2 && c[i][0] <= DATA.q2 && Math.abs(c[i][1] - l[i][1]) > 1e-5) throw new Error('agrees with Lim construction up to q2');
    if (c[i][0] > DATA.q2 + 0.004 && !(c[i][1] > l[i][1])) throw new Error('strictly above Lim construction beyond q2');
  }
  if (!(Math.max(...c.map((p) => p[1])) < CY_HI && 0.5 > CY_LO)) throw new Error('curve range');
  const b = DATA.bracket;
  if (b.lower !== 0.050082475755346 || b.upper !== 0.0501576679113 || b.optimum !== 0.000117440740491) throw new Error('bracket values');
  if (!(b.lower < 0.05 + b.optimum && 0.05 + b.optimum < b.upper)) throw new Error('optimum inside bracket');
  if (!((b.upper - 0.05) * 1e5 < AX_HI)) throw new Error('bracket on axis');
  if (!(DATA.limBound[0] === 0.05729236 && (DATA.limBound[0] - 0.05) * 1e5 > 40 * AX_HI)) throw new Error('earlier bound far off the axis');
}

// Many test marks on one shared reference strip; tick width encodes the weight.
function strip(x0, x1, yTop, yStrip, s = 1, labels = true) {
  const W = x1 - x0;
  let o = `<rect x="${x0}" y="${yStrip}" width="${W}" height="${(16 * s).toFixed(1)}" fill="${AMBER}" fill-opacity="0.10"/>`;
  for (let j = 0; j < N_TICKS; j++) {
    const x = x0 + 4 + tickPos(j) * (W - 8), w = tickWeight(j);
    o += `<rect x="${(x - 1.0 * w * s).toFixed(1)}" y="${yStrip}" width="${(2.0 * w * s).toFixed(1)}" height="${(16 * s).toFixed(1)}" fill="${AMBER}" fill-opacity="0.9"/>`;
  }
  let d = '';
  for (let i = 0; i < M_TESTS; i++) {
    const x = x0 + 4 + testPos(i) * (W - 8), h = yStrip - yTop - 10 * s;
    d += `M${x.toFixed(1)} ${(yStrip - 3 * s).toFixed(1)}V${(yStrip - 3 * s - h).toFixed(1)}`;
  }
  o += `<path d="${d}" stroke="${ink}" stroke-opacity="0.72" stroke-width="${(1.1 * s).toFixed(1)}"/>`;
  if (labels) {
    o += text(x0, yTop - 8, 'many tests', 13, ink, 'start', 'bold');
    o += text(x0, yStrip + 16 * s + 17, 'one shared reference sample: wider ticks carry more weight', 12, AMBER);
  }
  return o;
}

// Figure 1: C(q)/(1 - q) against the level q, the conjectured value dashed, the bend at log 2 marked.
function curve(x0, x1, yTop, yBot, s = 1, labels = true) {
  const X = (q) => x0 + q * (x1 - x0), Y = (v) => yBot - (v - CY_LO) / (CY_HI - CY_LO) * (yBot - yTop);
  let o = `<path d="M${X(DATA.log2).toFixed(1)} ${Y(0.5).toFixed(1)}H${X(1).toFixed(1)}" stroke="${dim}" stroke-opacity="0.85" stroke-width="${(1.6 * s).toFixed(1)}" stroke-dasharray="${(7 * s).toFixed(1)} ${(5 * s).toFixed(1)}"/>`;
  const pts = [[0, 0.5], ...DATA.curve];
  o += `<path d="M${pts.map(([q, v]) => `${X(q).toFixed(1)} ${Y(v).toFixed(1)}`).join('L')}" fill="none" stroke="${SKY}" stroke-width="${(3.2 * s).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`;
  o += `<circle cx="${X(DATA.log2).toFixed(1)}" cy="${Y(0.5).toFixed(1)}" r="${(5.5 * s).toFixed(1)}" fill="${ROSE}"/>`;
  if (labels) {
    o += text(X(0.02), Y(0.5) - 12, 'the sharp constant, across testing levels', 13, SKY, 'start', 'bold');
    o += text(X(DATA.log2) - 10, Y(0.5) + 24, 'the conjectured value holds up to here', 12, ROSE, 'end');
    o += text(X(1), Y(0.5) - 10, 'conjectured', 12, dim, 'end');
    const top = DATA.curve[DATA.curve.length - 1];
    o += text(X(top[0]) - 12, Y(top[1]) + 5, 'then it bends upward', 12, SKY, 'end');
  }
  return o;
}

// Figure 3: the excess of the worst false-alarm probability above the nominal level in the worked design.
function bracket(x0, x1, y, s = 1, labels = true) {
  const X = (u) => x0 + u / AX_HI * (x1 - x0), b = DATA.bracket;
  const lo = (b.lower - 0.05) * 1e5, hi = (b.upper - 0.05) * 1e5, mid = b.optimum * 1e5;
  let o = `<path d="M${x0} ${y}H${x1}" stroke="${dim}" stroke-opacity="0.75" stroke-width="${(1.4 * s).toFixed(1)}"/>`;
  o += `<path d="M${x1 - 8 * s} ${y - 5 * s}L${x1} ${y}L${x1 - 8 * s} ${y + 5 * s}" fill="none" stroke="${dim}" stroke-opacity="0.75" stroke-width="${(1.4 * s).toFixed(1)}"/>`;
  o += `<rect x="${X(lo).toFixed(1)}" y="${(y - 16 * s).toFixed(1)}" width="${(X(hi) - X(lo)).toFixed(1)}" height="${(13 * s).toFixed(1)}" fill="${MINT}" fill-opacity="0.35"/>`;
  for (const u of [lo, hi]) o += `<path d="M${X(u).toFixed(1)} ${(y - 22 * s).toFixed(1)}V${(y + 5 * s).toFixed(1)}" stroke="${MINT}" stroke-width="${(2.6 * s).toFixed(1)}"/>`;
  o += `<path d="M${X(mid).toFixed(1)} ${(y - 16 * s).toFixed(1)}V${(y + 3 * s).toFixed(1)}" stroke="${dim}" stroke-opacity="0.7" stroke-width="1" stroke-dasharray="3 2"/>`;
  if (labels) {
    o += text(x0, y - 34, 'In the worked design the worst case lies in this bracket', 13, MINT, 'start', 'bold');
    o += text(x0, y + 22, 'excess above the nominal level', 12, dim);
    o += text(x1, y + 22, 'the earlier bound lies far off this line', 12, dim, 'end');
  }
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Shared calibration in', 32, ink, 'start', 'bold');
  s += text(40, 108, 'weighted conformal tests', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Many tests are ranked against one reweighted', 15, ink);
  s += text(40, 173, 'reference sample, so their p-values move together', 15, ink);
  s += text(40, 194, 'and a test can drift slightly above its nominal', 15, ink);
  s += text(40, 215, 'level. The worst drift has an exact constant, and', 15, ink);
  s += text(40, 236, 'a finite bound brackets it for real sample sizes.', 15, ink);
  s += bracket(40, 520, 330);
  s += text(40, 380, 'Marks and ticks are schematic; curve and bracket follow the paper.', 11, dim);
  s += strip(600, 1160, 46, 150);
  s += curve(600, 1160, 236, 352);
  return s;
};

const description = 'Banner for a paper on weighted conformal multiple testing with a shared calibration sample. Headline: Shared calibration in weighted conformal tests. Text: many tests are ranked against one reweighted reference sample, so their p-values move together and a test can drift slightly above its nominal level; the worst drift has an exact constant, and a finite bound brackets it for real sample sizes. Top right: a hundred thin vertical marks, labelled many tests, all standing on one horizontal strip of amber ticks, labelled one shared reference sample, where wider ticks carry more weight; the positions are schematic. Bottom right: a blue line, labelled the sharp constant across testing levels, runs flat along a dashed line marked conjectured, reaches a pink dot labelled the conjectured value holds up to here, and then bends upward. Bottom left: a horizontal axis of the excess above the nominal level with a narrow mint bracket, labelled in the worked design the worst case lies in this bracket, and a note that the earlier bound lies far off this line. No numbers appear in the image.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">WEIGHTED CONFORMAL · SHARED CALIBRATION</div>
  <svg viewBox="585 20 590 360" style="width:100%;height:200px" aria-label="A hundred thin test marks standing on one shared strip of reference ticks of two widths; below, a line that runs flat along a dashed conjectured value, reaches a marked point and then bends upward.">${strip(600, 1160, 46, 150, 1.2, false)}${curve(600, 1160, 236, 352, 1.2, false)}</svg>
  <div class="eq">on the conjectured line, then above it</div>
  <div class="note">exact constants · finite bound · offline calculator</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
