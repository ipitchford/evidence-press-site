'use strict';
// Banner for scientific-inference-limits-evidence-measurement (DOI 10.5281/zenodo.24846372).
// "This image helps the reader understand" that two experiments with the same first-order evidence rate can need very
// different numbers of observations: in Gaussian sequence models with sign spectra a_j = c j^(-s) and rate d = 1 (Paper 12,
// Sections 4-6), the optimal expected log evidence per observation, A(n)/n, rises towards the same limit 1 at speeds set by
// the second-order term. Curve values are 1 - B(n)/n computed by the collection's shipped figure code
// (code/figures/gaussian/reproduce.py: make_phi and power_deficit, midpoint of the tail interval; the left panel of
// sources/assets/gaussian_evidence_rates.pdf), sampled at 26 log-spaced n from 1 to 100,000 and rounded to 4 decimals.
// Thumbnail: Paper 5, Theorem 4: the least worst-case expected number of revisions for sparsest Gaussian causal graphs on
// p variables is p(p-1)/2 (approached, not attained).
// Reference: finite-sample-affine-diversification (contrasting conclusions carry the explanation).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5', MINT = '#a8e6c8';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

const N = [1.0, 1.58489, 2.51189, 3.98107, 6.30957, 10.0, 15.8489, 25.1189, 39.8107, 63.0957, 100.0, 158.489, 251.189, 398.107, 630.957, 1000.0, 1584.89, 2511.89, 3981.07, 6309.57, 10000.0, 15848.9, 25118.9, 39810.7, 63095.7, 100000.0];
const CURVES = {
  '0.6': [0.0336, 0.0478, 0.066, 0.0883, 0.1148, 0.145, 0.1783, 0.214, 0.2513, 0.2895, 0.3281, 0.3665, 0.4041, 0.4408, 0.4762, 0.5102, 0.5426, 0.5734, 0.6025, 0.6299, 0.6557, 0.6799, 0.7026, 0.7238, 0.7436, 0.762],
  '0.75': [0.1059, 0.1416, 0.1834, 0.2303, 0.281, 0.3341, 0.388, 0.4415, 0.4936, 0.5434, 0.5904, 0.6343, 0.6747, 0.7117, 0.7453, 0.7756, 0.8028, 0.8271, 0.8487, 0.8678, 0.8847, 0.8996, 0.9127, 0.9242, 0.9342, 0.943],
  '1': [0.1936, 0.2475, 0.3064, 0.3682, 0.4308, 0.4923, 0.5513, 0.6066, 0.6576, 0.7039, 0.7454, 0.7823, 0.8146, 0.8428, 0.8672, 0.8882, 0.9062, 0.9215, 0.9344, 0.9454, 0.9546, 0.9623, 0.9688, 0.9742, 0.9787, 0.9824],
  '1.5': [0.2828, 0.3495, 0.4183, 0.4866, 0.5522, 0.6134, 0.6693, 0.7193, 0.7635, 0.8019, 0.835, 0.8632, 0.8871, 0.9071, 0.9238, 0.9377, 0.9493, 0.9587, 0.9665, 0.9729, 0.9781, 0.9823, 0.9857, 0.9885, 0.9907, 0.9926]
};
const SERIES = [['1.5', GOLD], ['1', MINT], ['0.75', SKY], ['0.6', ROSE]];

// First n on the sampled grid at which A(n)/n reaches 0.9 (90% of the common rate).
const reach = (s, level) => N[CURVES[s].findIndex((v) => v >= level)];

function check() {
  if (N.length !== 26 || Object.values(CURVES).some((c) => c.length !== 26)) throw new Error('26 samples per curve');
  for (let i = 0; i < 26; i++) {
    if (Math.abs(Math.log10(N[i]) - i / 5) > 1e-5) throw new Error('log-spaced grid 1..1e5');
    const col = SERIES.map(([s]) => CURVES[s][i]);
    for (let k = 1; k < col.length; k++) if (!(col[k - 1] > col[k])) throw new Error('faster spectrum decay gives more evidence at every n');
  }
  for (const [s] of SERIES) {
    const c = CURVES[s];
    for (let i = 1; i < 26; i++) if (!(c[i] > c[i - 1])) throw new Error('A(n)/n increases');
    if (!(c[25] < 1)) throw new Error('the common rate d = 1 is a limit, not attained');
  }
  // Values as printed in the shipped figure code output (left panel of gaussian_evidence_rates.pdf).
  if (CURVES['0.6'][25] !== 0.762 || CURVES['1.5'][25] !== 0.9926 || CURVES['1.5'][10] !== 0.835) throw new Error('sampled values');
  if (reach('1.5', 0.9) !== 398.107 || reach('1', 0.9) !== 1584.89 || reach('0.75', 0.9) !== 25118.9 || reach('0.6', 0.9) !== undefined) throw new Error('first grid point at 90% of the rate');
}

const draw = () => {
  check();
  let s = text(40, 78, 'Same rate,', 31, ink, 'start', 'bold');
  s += text(40, 114, 'very different waits', 31, ink, 'start', 'bold');
  s += text(40, 156, 'Four Gaussian models whose evidence', 15, ink);
  s += text(40, 177, 'grows at the same first-order rate.', 15, ink);
  s += text(40, 198, 'The next term decides how many', 15, ink);
  s += text(40, 219, 'observations that rate costs.', 15, ink);
  s += text(40, 256, 'Optimal expected log evidence per', 13.5, dim);
  s += text(40, 275, 'observation; signal spectrum c·j<tspan baseline-shift="super" font-size="10">−s</tspan>', 13.5, dim);
  s += text(40, 294, '(Paper 12, from the shipped code).', 13.5, dim);
  // Legend.
  SERIES.forEach(([k, col], i) => {
    const y = 330 + (i % 2) * 24, x = 40 + Math.floor(i / 2) * 150;
    s += `<path d="M${x} ${y - 5}h24" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
    s += text(x + 32, y, `s = ${k}`, 13.5, col, 'start', 'bold');
  });

  // Plot: A(n)/n against n on a log axis.
  const x0 = 470, x1 = 1150, yTop = 58, yBot = 318;
  const X = (n) => x0 + Math.log10(n) / 5 * (x1 - x0);
  const Y = (v) => yBot - v * (yBot - yTop);
  s += `<path d="M${x0} ${yBot}H${x1}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  s += `<path d="M${x0} ${yBot}V${yTop - 8}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  const lab = ['1', '10', '100', '1,000', '10,000', '100,000'];
  for (let e = 0; e <= 5; e++) {
    s += `<path d="M${f(X(10 ** e))} ${yBot}v6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(f(X(10 ** e)), yBot + 22, lab[e], 12, dim, 'middle');
  }
  s += text(f((x0 + x1) / 2), yBot + 44, 'observations n (log scale)', 12.5, dim, 'middle');
  for (const t of [0, 0.5, 1]) {
    s += `<path d="M${x0 - 6} ${f(Y(t))}h6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(x0 - 10, f(Y(t) + 4), String(t), 12, dim, 'end');
  }
  s += `<path d="M${x0} ${f(Y(1))}H${x1}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 6" stroke-opacity="0.75"/>`;
  s += text(x0 + 8, f(Y(1) - 10), 'common rate d = 1', 13, ink, 'start', 'bold');
  s += `<path d="M${x0} ${f(Y(0.9))}H${x1}" stroke="${dim}" stroke-width="1" stroke-dasharray="2 6" stroke-opacity="0.6"/>`;
  s += text(x1, f(Y(0.9) + 16), '90% of the rate', 12, dim, 'end');
  for (const [k, col] of SERIES) {
    const pts = N.map((n, i) => `${f(X(n))} ${f(Y(CURVES[k][i]))}`).join(' L');
    s += `<path d="M${pts}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  // Where each curve first reaches 90% of the rate on the sampled grid.
  const marks = [['1.5', GOLD, 'about 400'], ['1', MINT, 'about 1,600'], ['0.75', SKY, 'about 25,000']];
  for (const [k, col, label] of marks) {
    const n = reach(k, 0.9);
    s += `<circle cx="${f(X(n))}" cy="${f(Y(CURVES[k][N.indexOf(n)]))}" r="6" fill="${col}" stroke="${ink}" stroke-width="1.6"/>`;
    s += text(f(X(n)), f(Y(0.42) + (k === '1' ? 22 : 0)), label, 13, col, 'middle', 'bold');
    s += `<path d="M${f(X(n))} ${f(Y(CURVES[k][N.indexOf(n)]) + 8)}V${f(Y(0.42) - 16 + (k === '1' ? 22 : 0))}" stroke="${col}" stroke-width="1" stroke-opacity="0.6"/>`;
  }
  s += text(f(X(10 ** 4.6)), f(Y(0.62)), 's = 0.6: still below', 12.5, ROSE, 'middle', 'bold');
  s += text(f(X(10 ** 4.6)), f(Y(0.62) + 17), '90% at 100,000', 12.5, ROSE, 'middle', 'bold');
  return s;
};

const description = 'Banner for a collection of twelve mathematical papers on scientific inference under limits on evidence and measurement. Headline: Same rate, very different waits. Text: four Gaussian models whose evidence grows at the same first-order rate; the next term decides how many observations that rate costs. The plot shows the optimal expected log evidence per observation against the number of observations on a log scale from 1 to 100,000, for Gaussian sequence models with signal spectrum c times j to the power minus s (Paper 12), computed by the collection\'s own figure code. All four curves rise towards the same dashed limit, the common rate d = 1, but at different speeds: with s = 1.5 the curve first reaches 90% of the rate at about 400 observations on the sampled grid, with s = 1 at about 1,600, with s = 0.75 at about 25,000, and with s = 0.6 it is still below 90% at 100,000.';

const thumbnailHero = () => {
  check();
  const P = [2, 3, 4, 5, 6], R = P.map((p) => p * (p - 1) / 2);
  if (R.join() !== '1,3,6,10,15') throw new Error('p(p-1)/2');
  let bars = '';
  P.forEach((p, i) => {
    const h = R[i] * 9, x = 28 + i * 68;
    bars += `<rect x="${x}" y="${160 - h}" width="40" height="${h}" rx="4" fill="${i === 4 ? GOLD : SKY}"/>`;
    bars += `<text x="${x + 20}" y="${152 - h}" fill="${ink}" font-family="${SANS}" font-size="18" font-weight="bold" text-anchor="middle">${R[i]}</text>`;
    bars += `<text x="${x + 20}" y="${182}" fill="${dim}" font-family="${SANS}" font-size="16" text-anchor="middle">p = ${p}</text>`;
  });
  return `<div class="eq-label">GAUSSIAN DATA · SPARSEST CAUSAL GRAPHS</div>
  <svg viewBox="0 0 380 190" style="width:100%;height:190px" aria-label="Least worst-case expected number of revisions p(p-1)/2 for p = 2 to 6: 1, 3, 6, 10, 15">${bars}</svg>
  <div class="eq">p(p−1)/2</div>
  <div class="note">changes of mind, approached but never attained</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
