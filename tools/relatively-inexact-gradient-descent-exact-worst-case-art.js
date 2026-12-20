'use strict';
// Banner for relatively-inexact-gradient-descent-exact-worst-case.
// "This image helps the reader understand" that for gradient descent with relatively inexact gradients the exact worst case
// (Theorem 1) agrees with the two classical one-dimensional examples (Huber, quadratic) only outside a window of steps
// (h_L, h_R); inside the window it lies strictly above both, the best constant step lies inside it (Proposition 2), and the
// step that balances the two examples is markedly worse than the best step.
// Layout: house banner layout (structure of tools/gradient-descent-final-gradient-conjecture-art.js and
// tools/discoveries-groups-art.js): two-line headline, plain statement and caveat on the left; on the right Figure 1(a) of the
// paper (N = 8, delta = 0.3): worst case against the step, window shaded, Huber dashed, quadratic dotted, exact solid.
// Source: the exact curve, h_L, h_R, the best step and the balancing step are tabulated by the functions of
// verify/numerics/stepsize.py (cn, h_opt, h_bal), which draw Figure 1(a); the same values are in stepsize_table.csv
// (row N = 8, delta = 0.3). Floating-point evaluation of the exact formulas, as in the paper.
// check() recomputes the Huber and quadratic values in closed form, requires the exact curve to equal them outside the window
// and to exceed both inside it, and compares the marked points with stepsize_table.csv.
const DATA = {"source":"verify/numerics/stepsize.py functions cn, huber, quad, h_opt, h_bal, h_linf, Phi (Figure 1(a): N = 8, delta = 0.3)","N":8,"delta":0.3,"hL":1.1653929411703865,"hR":1.4371486596937257,"top":1.5384615384615383,"hOpt":1.2406319993142578,"cOpt":0.13794413552849782,"hBal":1.4140160804251358,"cBal":0.1801567596814255,"h":[0.9,0.903187,0.906375,0.909562,0.912749,0.915937,0.919124,0.922311,0.925498,0.928686,0.931873,0.93506,0.938248,0.941435,0.944622,0.94781,0.950997,0.954184,0.957372,0.960559,0.963746,0.966933,0.970121,0.973308,0.976495,0.979683,0.98287,0.986057,0.989245,0.992432,0.995619,0.998807,1.001994,1.005181,1.008368,1.011556,1.014743,1.01793,1.021118,1.024305,1.027492,1.03068,1.033867,1.037054,1.040242,1.043429,1.046616,1.049803,1.052991,1.056178,1.059365,1.062553,1.06574,1.068927,1.072115,1.075302,1.078489,1.081677,1.084864,1.088051,1.091238,1.094426,1.097613,1.1008,1.103988,1.107175,1.110362,1.11355,1.116737,1.119924,1.123112,1.126299,1.129486,1.132673,1.135861,1.139048,1.142235,1.145423,1.14861,1.151797,1.154985,1.158172,1.161359,1.164547,1.167734,1.170921,1.174108,1.177296,1.180483,1.18367,1.186858,1.190045,1.193232,1.19642,1.199607,1.202794,1.205982,1.209169,1.212356,1.215543,1.218731,1.221918,1.225105,1.228293,1.23148,1.234667,1.237855,1.241042,1.244229,1.247417,1.250604,1.253791,1.256978,1.260166,1.263353,1.26654,1.269728,1.272915,1.276102,1.27929,1.282477,1.285664,1.288852,1.292039,1.295226,1.298413,1.301601,1.304788,1.307975,1.311163,1.31435,1.317537,1.320725,1.323912,1.327099,1.330287,1.333474,1.336661,1.339848,1.343036,1.346223,1.34941,1.352598,1.355785,1.358972,1.36216,1.365347,1.368534,1.371722,1.374909,1.378096,1.381283,1.384471,1.387658,1.390845,1.394033,1.39722,1.400407,1.403595,1.406782,1.409969,1.413157,1.416344,1.419531,1.422718,1.425906,1.429093,1.43228,1.435468,1.438655,1.441842,1.44503,1.448217,1.451404,1.454592,1.457779,1.460966,1.464153,1.467341,1.470528,1.473715,1.476903,1.48009,1.483277,1.486465,1.489652,1.492839,1.496027,1.499214,1.502401,1.505588,1.508776,1.511963,1.51515,1.518338,1.521525,1.524712,1.5279,1.531087,1.534274,1.537462],"exact":[0.180505,0.179926,0.17935,0.178777,0.178209,0.177644,0.177082,0.176524,0.17597,0.175419,0.174871,0.174327,0.173786,0.173249,0.172715,0.172184,0.171657,0.171132,0.170611,0.170093,0.169578,0.169067,0.168558,0.168052,0.16755,0.16705,0.166554,0.16606,0.165569,0.165081,0.164596,0.164114,0.163635,0.163158,0.162685,0.162214,0.161745,0.16128,0.160817,0.160356,0.159899,0.159444,0.158991,0.158541,0.158094,0.157649,0.157207,0.156767,0.156329,0.155894,0.155462,0.155032,0.154604,0.154178,0.153755,0.153334,0.152916,0.1525,0.152086,0.151674,0.151265,0.150857,0.150452,0.150049,0.149648,0.14925,0.148853,0.148459,0.148066,0.147676,0.147288,0.146902,0.146518,0.146135,0.145755,0.145377,0.145001,0.144626,0.144254,0.143884,0.143515,0.143148,0.142783,0.142421,0.142063,0.141719,0.14139,0.141075,0.140774,0.140488,0.140217,0.13996,0.139719,0.139492,0.139279,0.139082,0.138901,0.138735,0.138584,0.138449,0.13833,0.138226,0.138139,0.138067,0.138012,0.137973,0.13795,0.137944,0.137955,0.137982,0.138026,0.138088,0.138166,0.138262,0.138376,0.138508,0.138659,0.138828,0.139016,0.139224,0.139451,0.139698,0.139966,0.140255,0.140566,0.1409,0.141256,0.141635,0.142039,0.142468,0.142923,0.143408,0.143922,0.144466,0.145042,0.145651,0.146292,0.146969,0.147681,0.14843,0.149218,0.150046,0.150916,0.15183,0.152789,0.153798,0.154859,0.155977,0.157152,0.158388,0.159688,0.161055,0.162491,0.164002,0.165594,0.167273,0.169045,0.170913,0.172885,0.174966,0.17717,0.179504,0.181977,0.184598,0.187389,0.190357,0.19353,0.19718,0.202941,0.216444,0.233535,0.251885,0.27158,0.292712,0.315378,0.339682,0.365732,0.393648,0.423551,0.455573,0.489855,0.526544,0.565798,0.607782,0.652674,0.700659,0.751938,0.806718,0.865223,0.927689,0.994363,1.065509,1.141407,1.222351,1.308653,1.400643,1.498668,1.603096,1.714318,1.832742,1.958803]};
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const EXACT = '#f4f0e8', HUBER = '#f0c987', QUAD = '#9fe0c3', WINDOW = '#a9cdf2', BEST = '#f2a7c3';
const colors = [HUBER, QUAD, WINDOW];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const { N, delta: D } = DATA;
const huber = (h) => 1 / (0.5 + N * h * (1 - D));
const quad = (h) => 2 * Math.abs(h * (1 + D) - 1) ** (2 * N);
// stepsize_table.csv, row N = 8, delta = 0.3
const CSV = { hL: 1.1653929411703865, hR: 1.4371486596937257, hOpt: 1.2406319993142578, cOpt: 0.13794413552849782,
  hBal: 1.4140160804251358, cBal: 0.1801567596814255 };

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (N !== 8 || D !== 0.3) throw new Error('Figure 1(a) is N = 8, delta = 0.3');
  for (const k of Object.keys(CSV)) if (Math.abs(DATA[k] - CSV[k]) > 1e-6 * Math.max(1, Math.abs(CSV[k]))) throw new Error('differs from stepsize_table.csv: ' + k);
  if (Math.abs(DATA.top - 2 / 1.3) > 1e-12) throw new Error('stability limit');
  if (!(DATA.hL < DATA.hOpt && DATA.hOpt < DATA.hR && DATA.hL < DATA.hBal && DATA.hBal < DATA.hR)) throw new Error('Proposition 2: both steps lie in the window');
  let inside = 0;
  DATA.h.forEach((h, i) => {
    const e = DATA.exact[i], m = Math.max(huber(h), quad(h));
    if (h <= DATA.hL - 1e-9 || h >= DATA.hR + 1e-9) { if (Math.abs(e - m) > Math.max(2e-6, 2e-5 * m)) throw new Error('outside the window the exact value is the larger example, h = ' + h); }
    else if (h > DATA.hL + 1e-3 && h < DATA.hR - 1e-3) { inside++; if (!(e > m)) throw new Error('inside the window the exact value beats both examples, h = ' + h); }
    if (e < DATA.cOpt - 1e-6) throw new Error('tabulated value below the best step value at h = ' + h);
  });
  if (inside < 40) throw new Error('too few samples inside the window');
  if (Math.abs(DATA.cBal / DATA.cOpt - 1.306012459255341) > 1e-6) throw new Error('loss at the balancing step (Table 2: 1.306)');
  return true;
}

// ---- plot: h in [0.9, 2/(1+delta)], value in [0, 0.4] ----
const P = { x0: 585, x1: 1150, y0: 58, y1: 290 };
const HMIN = 0.9, VMAX = 0.4;
const X = (h) => P.x0 + ((P.x1 - P.x0) * (h - HMIN)) / (DATA.top - HMIN);
const Y = (v) => P.y1 - ((P.y1 - P.y0) * v) / VMAX;
function path(pts) {
  let d = '', pen = false;
  for (const [h, v] of pts) {
    if (!(v <= VMAX)) { if (pen) { d += `L${f(X(h))} ${f(P.y0)} `; } pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${f(X(h))} ${f(Y(v))} `; pen = true;
  }
  return d.trim();
}
const grid = (fn) => DATA.h.map((h) => [h, fn(h)]);
function curves(w = 1) {
  let o = '';
  o += `<rect x="${f(X(DATA.hL))}" y="${P.y0}" width="${f(X(DATA.hR) - X(DATA.hL))}" height="${P.y1 - P.y0}" fill="${WINDOW}" fill-opacity="0.16"/>`;
  o += `<path d="${path(grid(huber))}" fill="none" stroke="${HUBER}" stroke-width="${1.8 * w}" stroke-dasharray="7 5"/>`;
  o += `<path d="${path(grid(quad))}" fill="none" stroke="${QUAD}" stroke-width="${2 * w}" stroke-dasharray="1.5 4" stroke-linecap="round"/>`;
  o += `<path d="${path(DATA.h.map((h, i) => [h, DATA.exact[i]]))}" fill="none" stroke="${EXACT}" stroke-width="${3.6 * w}" stroke-linejoin="round"/>`;
  o += `<circle cx="${f(X(DATA.hOpt))}" cy="${f(Y(DATA.cOpt))}" r="${6.5 * w}" fill="${BEST}" stroke="${GROUND}" stroke-width="${2 * w}"/>`;
  const s = 11 * w;
  o += `<rect x="${f(X(DATA.hBal) - s / 2)}" y="${f(Y(DATA.cBal) - s / 2)}" width="${f(s)}" height="${f(s)}" fill="${QUAD}" stroke="${GROUND}" stroke-width="${2 * w}"/>`;
  return o;
}
function plot() {
  let o = '';
  for (const v of [0, 0.1, 0.2, 0.3, 0.4]) {
    o += `<line x1="${P.x0}" y1="${f(Y(v))}" x2="${P.x1}" y2="${f(Y(v))}" stroke="${dim}" stroke-opacity="${v === 0 ? 0.9 : 0.22}" stroke-width="1"/>`;
    o += text(P.x0 - 8, f(Y(v) + 4), v === 0 ? '0' : v.toFixed(1), 11.5, dim, 'end');
  }
  o += text(P.x0 - 34, P.y0 - 22, 'worst case of min ‖∇f‖² ÷ LΔ, N = 8 steps, δ = 0.3', 11.5, dim, 'start');
  o += curves();
  for (const [h, s] of [[1, '1'], [1.2, '1.2'], [1.4, '1.4']]) {
    o += `<line x1="${f(X(h))}" y1="${P.y1}" x2="${f(X(h))}" y2="${P.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(h)), P.y1 + 20, s, 11.5, dim, 'middle');
  }
  o += text(f(X(DATA.top)), P.y1 + 20, '2/(1+δ)', 11.5, dim, 'middle');
  o += `<line x1="${f(X(DATA.top))}" y1="${P.y1}" x2="${f(X(DATA.top))}" y2="${P.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
  o += text((P.x0 + P.x1) / 2, P.y1 + 42, 'constant step h (in units of 1/L)', 12, dim, 'middle');
  o += text(f((X(DATA.hL) + X(DATA.hR)) / 2), P.y0 + 18, 'both classical examples beaten', 12.5, WINDOW, 'middle', 'bold');
  o += text(f(X(0.93)), f(Y(huber(0.93)) - 12), 'Huber example', 12, HUBER, 'start', 'bold');
  o += text(f(X(1.30)), f(Y(0.025)), 'quadratic example', 12, QUAD, 'end', 'bold');
  o += text(f(X(0.93)), f(Y(0.135)), 'exact (Theorem 1)', 13, EXACT, 'start', 'bold');
  o += text(f(X(DATA.hOpt)), f(Y(DATA.cOpt) + 30), 'best step', 12.5, BEST, 'middle', 'bold');
  o += text(f(X(DATA.hBal) - 12), f(Y(DATA.cBal) - 14), 'balancing the two examples', 12, QUAD, 'end');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 520 ? [8, 525] : [526, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'The best step lives where', 26, ink, 'start', 'bold');
  s += text(40, 106, 'the textbook examples fail', 26, ink, 'start', 'bold');
  s += text(40, 150, 'Gradient descent often runs on gradients that are', 15, ink);
  s += text(40, 171, 'only approximately right. This release computes', 15, ink);
  s += text(40, 192, 'exactly how bad that can get, for every number of', 15, ink);
  s += text(40, 213, 'steps and every stable step. The best step always', 15, ink);
  s += text(40, 234, 'lies in a window where the two classical worst-case', 15, ink);
  s += text(40, 255, 'examples are wrong; tuning the step to them can cost', 15, ink);
  s += text(40, 276, 'an arbitrarily large factor on long runs.', 15, ink);
  s += text(40, 322, 'Proofs written and machine-checked in part; not peer reviewed.', 12, dim);
  s += text(40, 338, 'Asymptotic optimality for small error levels is conjectured.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on gradient descent with relatively inexact gradients. Headline: The best step lives where the textbook examples fail. Text: gradient descent often runs on gradients that are only approximately right; this release computes exactly how bad that can get, for every number of steps and every stable step; the best step always lies in a window where the two classical worst-case examples are wrong, and tuning the step to them can cost an arbitrarily large factor on long runs. A note says the proofs are written and machine-checked in part, the work is not peer reviewed, and asymptotic optimality for small error levels is conjectured. On the right, following Figure 1(a) of the paper, the worst case of the smallest squared gradient norm divided by L times the initial gap, for N = 8 steps and relative error 0.3, against the constant step from 0.9 to the stability limit 2/(1+δ). A dashed gold curve labelled Huber example falls and a dotted green curve labelled quadratic example rises. A thick light curve labelled exact (Theorem 1) follows the Huber curve on the left and the quadratic curve on the right, and between them, in a shaded window labelled both classical examples beaten, lies above both. A pink dot labelled best step marks the minimum of the exact curve inside the window, near step 1.24; a green square labelled balancing the two examples, near step 1.41, sits higher on the exact curve.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">INEXACT GRADIENTS · EXACT WORST CASE</div>
  <svg viewBox="560 40 610 270" style="width:100%;height:170px" aria-label="The exact worst case against the step for N = 8 and relative error 0.3: it follows the two classical examples outside a shaded window and rises above both inside it, where the best step lies."><rect x="560" y="40" width="610" height="270" fill="${GROUND}"/>${curves(1.4)}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">best constant step ∈ [h<sub>L</sub>, h<sub>R</sub>]</div>
  <div class="note">every horizon · AI-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
