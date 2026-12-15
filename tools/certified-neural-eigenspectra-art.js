'use strict';
// Banner for certified-neural-eigenspectra (DOI 10.5281/zenodo.25244384).
// "This image helps the reader understand" that a test of chosen patterns certifies 65 reproducible response patterns in one
// recording (the lower edge of the band stays above zero up to rank 65), while one error bar for all patterns certifies none
// (it lies above the whole estimated spectrum).
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled chart. All text goes through text().
// Source: Figure 1 of the paper, recording MP034 2017-09-11, results/natimg2800_M170717_MP034_2017-09-11.json: lower, upper,
// estimate (positive values, ranks 1 to 300), global_radius, certified_modes; copied verbatim by the stage-A build script.
// The ranges 42 to 65 and 29 to 63 in the text are the certified and cautious counts over all seven result files (COUNTS).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const SKY = '#9cc8e8', AMBER = '#f0c987';
const colors = [SKY, AMBER, ink];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = null, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate === null ? t : `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>`;
};

// ---- data, verbatim from the result files ----
const D = {
  certified: 65,
  radius: 0.035211,
  radiusModes: 0,
  lower: [0.011327, 0.0095665, 0.0069062, 0.0064193, 0.0054039, 0.0043179, 0.0039113, 0.0033623, 0.0031798, 0.0030265, 0.0027223, 0.0026101, 0.0022376, 0.0020598, 0.0018972, 0.0017618, 0.0014416, 0.0013368, 0.0012706, 0.0011318, 0.0010667, 0.0010567, 0.00094721, 0.00089695, 0.00085579, 0.00077525, 0.0007613, 0.00073804, 0.00069263, 0.00062589, 0.00059369, 0.00057678, 0.00052349, 0.00049547, 0.00046879, 0.00040058, 0.00039655, 0.00036708, 0.00033286, 0.00031802, 0.00030424, 0.00028501, 0.00025522, 0.0002411, 0.00022856, 0.0001984, 0.00018071, 0.00016486, 0.00015595, 0.00013393, 0.00012445, 0.00011927, 0.00010145, 9.9624e-05, 8.0504e-05, 6.9131e-05, 5.5782e-05, 5.4604e-05, 4.4874e-05, 3.7424e-05, 2.4509e-05, 2.251e-05, 1.8313e-05, 7.5966e-06, 4.2508e-06, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  upper: [0.04656, 0.041073, 0.038544, 0.035916, 0.03364, 0.031756, 0.030151, 0.02875, 0.027408, 0.026273, 0.025311, 0.02441, 0.023603, 0.022832, 0.02214, 0.021515, 0.02094, 0.02041, 0.019919, 0.019451, 0.019008, 0.018585, 0.018182, 0.017804, 0.017443, 0.017102, 0.016783, 0.01648, 0.016192, 0.015911, 0.015643, 0.015385, 0.015137, 0.014896, 0.014668, 0.014447, 0.014231, 0.014025, 0.013827, 0.013634, 0.013446, 0.013265, 0.013088, 0.012918, 0.012755, 0.012597, 0.012445, 0.012295, 0.012149, 0.012008, 0.011872, 0.011739, 0.011611, 0.011485, 0.011364, 0.011243, 0.011125, 0.01101, 0.010897, 0.010787, 0.010679, 0.010574, 0.010472, 0.010372, 0.010274, 0.010179, 0.010086, 0.0099953, 0.0099069, 0.0098206, 0.0097362, 0.0096537, 0.0095725, 0.009492, 0.0094131, 0.009336, 0.0092604, 0.0091864, 0.0091135, 0.0090421],
  estimate: [0.03174, 0.027506, 0.022858, 0.021463, 0.018734, 0.016031, 0.015339, 0.014673, 0.012805, 0.01269, 0.011632, 0.011164, 0.010593, 0.0096365, 0.0093708, 0.0091324, 0.0087804, 0.0082296, 0.0079431, 0.0072965, 0.007224, 0.0070768, 0.0067621, 0.0064659, 0.0063732, 0.006307, 0.0062386, 0.005909, 0.0057251, 0.0055552, 0.0054673, 0.0052545, 0.0051935, 0.0050585, 0.0050058, 0.0048447, 0.0047434, 0.0046947, 0.0046275, 0.0044685, 0.0043339, 0.0042798, 0.0041974, 0.0040958, 0.0040771, 0.0039838, 0.0038843, 0.0038686, 0.003799, 0.0037344, 0.0036765, 0.0036229, 0.0036034, 0.003562, 0.003481, 0.0034074, 0.0033584, 0.0033046, 0.0032641, 0.0032092, 0.0031834, 0.0031346, 0.0030988, 0.0030655, 0.0030117, 0.0029795, 0.0029376, 0.0029155, 0.0028915, 0.0028622, 0.0028179, 0.0027857, 0.0027829, 0.0027461, 0.0027232, 0.0026977, 0.0026686, 0.0026547, 0.0026112, 0.002587, 0.0025814, 0.0025586, 0.0025533, 0.0025025, 0.0024686, 0.0024614, 0.0024458, 0.0024161, 0.0023929, 0.0023807, 0.0023504, 0.0023428, 0.0023284, 0.0023152, 0.0023093, 0.0022919, 0.0022636, 0.0022437, 0.002228, 0.0022197, 0.0022071, 0.0022043, 0.002167, 0.0021505, 0.0021317, 0.002125, 0.0021084, 0.0020971, 0.0020856, 0.0020752, 0.0020641, 0.0020461, 0.0020409, 0.0020205, 0.002018, 0.0020088, 0.0019984, 0.0019871, 0.0019773, 0.0019711, 0.001954, 0.0019464, 0.0019201, 0.0019163, 0.0019042, 0.0018963, 0.0018791, 0.0018736, 0.0018675, 0.0018587, 0.001852, 0.0018382, 0.0018347, 0.0018137, 0.0018013, 0.0017874, 0.0017807, 0.0017716, 0.0017661, 0.0017548, 0.0017449, 0.0017425, 0.0017257, 0.0017169, 0.0017124, 0.0017091, 0.0017012, 0.0016926, 0.0016905, 0.0016824, 0.0016741, 0.0016725, 0.001663, 0.0016476, 0.0016422, 0.0016351, 0.0016234, 0.0016187, 0.0016112, 0.0016069, 0.0015943, 0.0015905, 0.0015837, 0.0015751, 0.0015704, 0.0015677, 0.001564, 0.0015524, 0.0015468, 0.0015424, 0.0015378, 0.0015335, 0.0015242, 0.0015194, 0.0015069, 0.0015035, 0.0015004, 0.0014977, 0.0014894, 0.0014868, 0.0014841, 0.0014742, 0.0014699, 0.0014617, 0.0014588, 0.0014507, 0.0014487, 0.001443, 0.001434, 0.0014284, 0.0014253, 0.0014217, 0.0014129, 0.0014101, 0.0014087, 0.0014007, 0.0013983, 0.0013906, 0.0013871, 0.0013837, 0.001377, 0.0013733, 0.0013675, 0.0013642, 0.0013578, 0.0013555, 0.0013497, 0.0013443, 0.0013387, 0.0013368, 0.0013296, 0.0013223, 0.0013194, 0.0013149, 0.0013129, 0.0013114, 0.0013049, 0.0012995, 0.0012932, 0.0012906, 0.001287, 0.0012845, 0.0012791, 0.0012754, 0.0012694, 0.0012668, 0.0012641, 0.0012583, 0.0012535, 0.0012474, 0.0012464, 0.0012412, 0.0012369, 0.0012354, 0.0012332, 0.0012312, 0.0012267, 0.0012243, 0.0012216, 0.0012178, 0.0012134, 0.0012124, 0.0012096, 0.0012033, 0.001198, 0.0011942, 0.0011936, 0.0011902, 0.0011878, 0.0011848, 0.0011814, 0.0011768, 0.0011724, 0.0011685, 0.0011657, 0.0011625, 0.0011608, 0.0011591, 0.0011552, 0.0011513, 0.0011508, 0.0011476, 0.0011443, 0.0011429, 0.00114, 0.0011374, 0.0011364, 0.0011306, 0.0011293, 0.0011215, 0.001121, 0.0011181, 0.0011146, 0.0011135, 0.0011065, 0.0011047, 0.0011028, 0.0011024, 0.0010973, 0.0010968, 0.0010933, 0.0010899, 0.0010879, 0.0010864, 0.0010861, 0.0010799, 0.0010787, 0.0010731, 0.0010722, 0.0010706, 0.0010671, 0.0010614, 0.0010595, 0.0010574, 0.0010542, 0.0010508, 0.0010499, 0.0010477, 0.0010442, 0.0010409],
};
const COUNTS = [[50, 47], [42, 35], [48, 40], [42, 29], [52, 45], [65, 63], [65, 63]];   // per recording: [certified, cautious]

function check() {
  if (D.certified !== 65 || D.lower.length !== 80 || D.upper.length !== 80 || D.estimate.length !== 300) throw new Error('series lengths');
  if (D.lower.filter((v) => v > 0).length !== 65 || !(D.lower[64] > 0) || D.lower[65] !== 0) throw new Error('certified count');
  for (let i = 0; i < 80; i++) if (!(D.lower[i] < D.upper[i])) throw new Error('band order at rank ' + (i + 1));
  for (let i = 1; i < 80; i++) if (D.lower[i] > D.lower[i - 1] || D.upper[i] > D.upper[i - 1]) throw new Error('band must fall');
  if (D.radiusModes !== 0 || D.estimate.some((v) => v > D.radius)) throw new Error('the single error bar must lie above the whole estimate');
  const c = COUNTS.map((r) => r[0]), k = COUNTS.map((r) => r[1]);
  if (COUNTS.length !== 7 || Math.min(...c) !== 42 || Math.max(...c) !== 65 || Math.min(...k) !== 29 || Math.max(...k) !== 63) throw new Error('count ranges');
  return COUNTS.length;
}

// ---- chart geometry (right side), both axes logarithmic ----
const C = { x0: 664, x1: 1160, y0: 70, y1: 326, jmax: 300, lo: 3e-6, hi: 0.1 };
const f = (v) => v.toFixed(1);
const X = (j) => C.x0 + (Math.log(j) / Math.log(C.jmax)) * (C.x1 - C.x0);
const Y = (v) => C.y1 - (Math.log(v / C.lo) / Math.log(C.hi / C.lo)) * (C.y1 - C.y0);
const line = (a, n) => a.slice(0, n).map((v, i) => (v > 0 ? `${f(X(i + 1))},${f(Y(v))}` : null)).filter(Boolean);
const curves = () => {
  const n = D.certified, up = line(D.upper, n), low = line(D.lower, n);
  let o = `<polygon points="${up.concat(low.slice().reverse()).join(' ')}" fill="${SKY}" fill-opacity="0.30"/>`;
  o += `<polyline points="${line(D.upper, n).join(' ')}" fill="none" stroke="${SKY}" stroke-width="2.4" stroke-linejoin="round"/>`;
  o += `<polyline points="${low.join(' ')}" fill="none" stroke="${SKY}" stroke-width="2.4" stroke-linejoin="round"/>`;
  o += `<line x1="${f(X(n))}" y1="${f(Y(D.upper[n - 1]))}" x2="${f(X(n))}" y2="${C.y1}" stroke="${SKY}" stroke-width="1.4" stroke-dasharray="3 4"/>`;
  o += `<polyline points="${line(D.estimate, 300).join(' ')}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
  o += `<line x1="${C.x0}" y1="${f(Y(D.radius))}" x2="${C.x1}" y2="${f(Y(D.radius))}" stroke="${AMBER}" stroke-width="2.4" stroke-dasharray="9 5"/>`;
  return o;
};
const axes = () => `<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-width="1.3"/>`;

// generous Arial widths, as in the house modules: bold about 0.6 em per character, regular about 0.53 em
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  if (L.rotate === -90) return { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 600;   // the left column must end before this x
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
  // no label may touch a curve (band edges up to the certified rank, estimate, single error bar)
  const curvesAt = [[D.upper, D.certified], [D.lower, D.certified], [D.estimate, 300]];
  for (const { L, b } of boxes) {
    for (const [a, n] of curvesAt) for (let i = 0; i < n - 1; i++) {
      if (!(a[i] > 0 && a[i + 1] > 0)) continue;
      for (let t = 0; t <= 1; t += 0.05) {
        const x = X(i + 1) + t * (X(i + 2) - X(i + 1)), y = Y(a[i]) + t * (Y(a[i + 1]) - Y(a[i]));
        if (x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2) throw new Error(`label "${L.s}" touches a curve`);
      }
    }
    const r = Y(D.radius);
    if (b.x1 > C.x0 && b.x0 < C.x1 && r > b.y0 - 2 && r < b.y1 + 2) throw new Error(`label "${L.s}" touches the single error bar`);
  }
  return boxes.length;
}

function chart() {
  let o = curves() + axes();
  for (const [v, s] of [[1e-5, '0.00001'], [1e-4, '0.0001'], [1e-3, '0.001'], [1e-2, '0.01'], [1e-1, '0.1']]) {
    o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 8, f(Y(v) + 4), s, 11.5, dim, 'end');
  }
  for (const j of [1, 10, 65, 300]) {
    o += `<line x1="${f(X(j))}" y1="${C.y1}" x2="${f(X(j))}" y2="${C.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(j)), C.y1 + 19, String(j), 13, j === 65 ? SKY : dim, 'middle', j === 65 ? 'bold' : 'normal');
  }
  o += text((C.x0 + C.x1) / 2, C.y1 + 41, 'Response patterns, ranked from strongest to weakest', 14, dim, 'middle');
  o += text(C.x0, C.y0 - 26, 'Strength of each pattern in one recording (MP034)', 15, ink, 'start', 'bold');
  o += text(C.x1, f(Y(D.radius) - 8), 'one error bar for all patterns: certifies none', 14, AMBER, 'end', 'bold');
  o += text(f(X(1.25)), f(Y(6.5e-4)), 'certified: 65 patterns', 15, SKY, 'start', 'bold');
  o += text(f(X(1.25)), f(Y(6.5e-4) + 18), 'lower edge stays above zero', 13, SKY, 'start');
  o += text(f(X(88)), f(Y(5.2e-3)), 'estimate', 14, ink, 'start', 'bold');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'Seen twice:', 32, ink, 'start', 'bold');
  s += text(40, 112, 'which patterns are real?', 32, ink, 'start', 'bold');
  const body = ['Mice saw thousands of images, each shown twice. Part of the', 'brain’s response repeats and the rest is noise.',
    'A test finds at least 42 to 65 repeating response patterns', 'per recording, if the noise behaves as assumed.',
    'The exact shape of the spectrum stays open.'];
  [154, 176, 206, 228, 258].forEach((y, i) => { s += text(40, y, body[i], 16, ink); });
  s += text(40, 308, 'Nominal 95% level. The recordings depart from the noise assumption;', 13, dim);
  s += text(40, 326, 'a cautious correction, without proof, gives 29 to 63.', 13, dim);
  s += text(40, 344, 'Seven recordings. AI-assisted, internally checked, not peer reviewed.', 13, dim);
  return s + chart();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on how many response patterns in a neural recording can be certified as signal when every image is shown twice. Headline: Seen twice: which patterns are real? Text: mice saw thousands of images, each shown twice; part of the brain’s response repeats and the rest is noise; a test finds at least 42 to 65 repeating response patterns per recording, if the noise behaves as assumed; the exact shape of the spectrum stays open. A note says: nominal 95% level; the recordings depart from the noise assumption, and a cautious correction, without proof, gives 29 to 63; seven recordings; AI-assisted, internally checked, not peer reviewed. On the right, a chart with logarithmic axes titled "Strength of each pattern in one recording (MP034)" follows Figure 1 of the paper: eigenvalue against rank, from the strongest pattern to rank 300. A shaded blue band, labelled "certified: 65 patterns, lower edge stays above zero", falls from left to right and ends at rank 65. A light line labelled "estimate" runs inside the band and continues beyond it. A dashed amber line lies above the whole estimate and is labelled "one error bar for all patterns: certifies none".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">NEURAL RECORDINGS · REPEATED IMAGES · SIGNAL AND NOISE</div>
  <svg viewBox="650 60 524 276" style="width:100%;height:200px" aria-label="A shaded blue band falls from left to right and ends part of the way along; a light line runs through it and continues; a dashed amber line lies above both."><rect x="650" y="60" width="524" height="276" fill="${GROUND}"/>${curves()}${axes()}</svg>
  <div class="eq">which patterns are real?</div>
  <div class="note">nominal 95% level · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: D };
