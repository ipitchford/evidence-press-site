'use strict';
// Banner for clique-corona-unimodality-thresholds (DOI 10.5281/zenodo.24733843).
// "This image helps the reader understand" that when every node of a network gets a private clique of p extra nodes,
// the independent-set counts have a single peak once p is about the cube root of n (unimodal if 4p(p+1)^2 >= n;
// Corollary 2(a)), and that below that scale two equally weighted families of independent sets with different typical
// sizes split the counts into two humps with a dip between them (Section 6, Figure 1).
// Curve: relative counts s_k of the corona of 6144K_3 v 3072K_9 (p = 2, 138,240 vertices) at k = 31,300..31,900 in
// steps of 10, computed from I = (1+2x)^39936 (1+5x)^6144 + (1+2x)^43008 (1+11x)^3072 - (1+2x)^46080 (the two products
// have equal weight; the correction is negligible). Strict maxima 31,500 and 31,733 and strict minimum 31,616 are the
// exact values in results/verification.json. The two broken traces are the two products.
// Reference: finite-sample-affine-diversification (one shared structure, colour and restrained labels).
const ink = '#f4f0e8', dim = '#b9b2a4';
const SUM = '#f0c987', PART_A = '#9fd3ff', PART_B = '#f2a7b5';
const colors = [SUM, PART_A, PART_B];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

const K0 = 31300, STEP = 10;
const TOTAL = [0.158, 0.19, 0.227, 0.268, 0.313, 0.363, 0.415, 0.471, 0.529, 0.588, 0.647, 0.705, 0.761, 0.813, 0.86, 0.901, 0.936, 0.963, 0.982, 0.993, 0.997, 0.993, 0.983, 0.968, 0.949, 0.928, 0.905, 0.884, 0.864, 0.848, 0.837, 0.831, 0.83, 0.835, 0.846, 0.861, 0.88, 0.902, 0.924, 0.946, 0.966, 0.983, 0.994, 1.0, 0.998, 0.989, 0.971, 0.946, 0.913, 0.872, 0.826, 0.774, 0.719, 0.661, 0.601, 0.542, 0.483, 0.426, 0.372, 0.322, 0.276];
// second product (1+2x)^43008 (1+11x)^3072, the lower-mean family
const LOW = [0.158, 0.19, 0.227, 0.268, 0.313, 0.362, 0.415, 0.47, 0.528, 0.586, 0.645, 0.702, 0.756, 0.807, 0.851, 0.89, 0.92, 0.943, 0.955, 0.958, 0.952, 0.936, 0.91, 0.877, 0.836, 0.788, 0.736, 0.681, 0.623, 0.564, 0.506, 0.449, 0.394, 0.343, 0.295, 0.251, 0.212, 0.177, 0.146, 0.119, 0.096, 0.077, 0.061, 0.048, 0.037, 0.029, 0.022, 0.016, 0.012, 0.009, 0.007, 0.005, 0.003, 0.002, 0.002, 0.001, 0.001, 0.001, 0, 0, 0];
const HIGH = TOTAL.map((v, i) => Math.max(0, +(v - LOW[i]).toFixed(3)));
const MAX = [31500, 31733], MIN = 31616; // exact, results/verification.json
function check() {
  if (TOTAL.length !== 61 || LOW.length !== 61) throw new Error('window length');
  const peaks = [], dips = [];
  for (let i = 1; i < 60; i++) {
    if (TOTAL[i] > TOTAL[i - 1] && TOTAL[i] > TOTAL[i + 1]) peaks.push(K0 + STEP * i);
    if (TOTAL[i] < TOTAL[i - 1] && TOTAL[i] < TOTAL[i + 1]) dips.push(K0 + STEP * i);
  }
  if (peaks.length !== 2 || dips.length !== 1) throw new Error('expected two humps and one dip');
  if (Math.abs(peaks[0] - MAX[0]) > STEP || Math.abs(peaks[1] - MAX[1]) > STEP || Math.abs(dips[0] - MIN) > STEP) throw new Error('extrema mismatch');
  if (6144 * 3 + 3072 * 9 !== 46080 || 3 * 46080 !== 138240) throw new Error('order mismatch');
}

function humps(X0, Y0, W, H, small = false) {
  const f = (v) => v.toFixed(1);
  const sx = (k) => X0 + (k - K0) / 600 * W, sy = (v) => Y0 + H - v * H * 0.9;
  const line = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${f(sx(K0 + STEP * i))} ${f(sy(v))}`).join('');
  let s = `<path d="M${X0} ${Y0 - 4}L${X0} ${Y0 + H}L${X0 + W + 8} ${Y0 + H}" fill="none" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  s += `<path d="${line(LOW)}" fill="none" stroke="${PART_A}" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<path d="${line(HIGH)}" fill="none" stroke="${PART_B}" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<path d="${line(TOTAL)}L${f(sx(K0 + 600))} ${Y0 + H}L${X0} ${Y0 + H}Z" fill="${SUM}" fill-opacity="0.2" stroke="${SUM}" stroke-width="${small ? 4.5 : 3.5}" stroke-linejoin="round"/>`;
  const at = (k) => TOTAL[Math.round((k - K0) / STEP)];
  for (const k of MAX) s += `<circle cx="${f(sx(k))}" cy="${f(sy(at(k)))}" r="${small ? 6 : 5}" fill="${SUM}"/>`;
  s += `<circle cx="${f(sx(MIN))}" cy="${f(sy(at(MIN)))}" r="${small ? 6 : 5}" fill="${ink}"/>`;
  if (!small) {
    s += text(sx(MAX[0]), sy(at(MAX[0])) - 14, '31,500', 14, SUM, 'middle', 'bold');
    s += text(sx(MAX[1]), sy(at(MAX[1])) - 14, '31,733', 14, SUM, 'middle', 'bold');
    s += text(sx(MIN), sy(at(MIN)) + 24, 'dip at 31,616', 14, ink, 'middle', 'bold');
    s += text(sx(31360), sy(0.62), 'family A', 13, PART_A, 'end');
    s += text(sx(31840), sy(0.62), 'family B', 13, PART_B, 'start');
    s += text(X0 + W + 8, Y0 + H + 20, 'size k, from 31,300 to 31,900 →', 13, dim, 'end');
    s += text(X0, Y0 + H + 20, 'p = 2 example, 138,240 vertices', 13, dim);
  }
  return s;
}

// small corona schematic: base nodes with a private triangle (p = 2 clique plus its owner)
function corona(X0, Y0) {
  let s = '';
  const xs = [0, 70, 140];
  s += `<path d="M${X0} ${Y0}L${X0 + 140} ${Y0}" stroke="${dim}" stroke-width="2"/>`;
  s += `<path d="M${X0} ${Y0}Q${X0 + 70} ${Y0 + 30} ${X0 + 140} ${Y0}" fill="none" stroke="${dim}" stroke-width="2"/>`;
  for (const dx of xs) {
    const x = X0 + dx, a = [x - 16, Y0 - 38], b = [x + 16, Y0 - 38];
    s += `<path d="M${x} ${Y0}L${a[0]} ${a[1]}L${b[0]} ${b[1]}Z" fill="${PART_A}" fill-opacity="0.12" stroke="${PART_A}" stroke-width="2"/>`;
    s += `<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="${PART_A}"/><circle cx="${b[0]}" cy="${b[1]}" r="5" fill="${PART_A}"/>`;
    s += `<circle cx="${x}" cy="${Y0}" r="7" fill="${ink}"/>`;
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 78, 'One peak once p ≈ ∛n', 36, ink, 'start', 'bold');
  s += text(48, 120, 'Give every node of an n-node network', 17, dim);
  s += text(48, 144, 'a private clique of p extra nodes.', 17, dim);
  s += corona(80, 214);
  s += text(48, 252, 'base nodes (white), private cliques (blue)', 13, dim);
  s += text(48, 290, 'unimodal if 4p(p+1)² ≥ n', 20, SUM, 'start', 'bold');
  s += text(48, 316, 'two humps possible once n ≥ 2²⁰ p(p+1)²', 16, ink);
  s += humps(520, 96, 640, 230);
  return s;
};

const description = 'Banner for a paper on clique coronas. Headline: One peak once p is about the cube root of n. A small sketch shows three base nodes in white, joined to each other, each with its own private clique of two blue nodes. Text: give every node of an n-node network a private clique of p extra nodes; the counts are unimodal if 4p(p+1)² ≥ n, and two humps are possible once n ≥ 2²⁰ p(p+1)². The main chart plots the computed relative number of independent sets of size k, from 31,300 to 31,900, for the p = 2 example with 138,240 vertices: a gold curve with two humps, maxima at 31,500 and 31,733 and a dip at 31,616; two dashed traces, family A in blue and family B in pink, are the two equally weighted families whose sum is the gold curve.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">P = 2 EXAMPLE · 138,240 VERTICES</div>
  <svg viewBox="500 70 700 280" style="width:100%;height:230px" aria-label="Counts of independent sets by size with two humps and a dip">${humps(520, 90, 660, 230, true)}</svg>
  <div class="eq"><span class="hl">4p(p+1)² ≥ n</span></div>
  <div class="note">forces one peak; two humps can appear below that scale</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
