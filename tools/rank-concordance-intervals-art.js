'use strict';
// Banner for order-statistic-rank-concordance-shifted-strips (DOI 10.5281/zenodo.24724638).
// Source: Theorem 2.3 / Theorem A(a) of the paper: G_ij = 3τ_ij − 2ρ_ij = P(E_3(i, j)), where E_3(i, j) is the event that
// three independent samples have pairwise disjoint intervals [X_(r), X_(r+1)] at every step r = i, …, j − 1; overlapping
// words pair up by swapping the tails of two samples and cancel. The coordinates are a schematic configuration, not data.
const ink = '#f3efe6', muted = '#cfc8ba', dim = '#aaa293';
const colors = ['#93c8d9', '#f2b46b'];
const ROWS = ['#93c8d9', '#f2b46b', '#c9a6e8'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

// Values of ranks i, i+1, i+2, i+3 for samples 1–3 (schematic positions on a 0..330 scale).
const APART = [[0, 60, 120, 180], [75, 135, 195, 255], [150, 210, 270, 330]];
const OVERLAP = [[0, 60, 170, 185], [75, 135, 195, 255], [150, 210, 270, 330]];
const disjoint = (v, k) => { const iv = v.map(r => [r[k], r[k + 1]]);
  return iv.every((p, a) => iv.every((q, b) => a === b || p[1] < q[0] || q[1] < p[0])); };
function check() {
  if (![0, 1, 2].every(k => disjoint(APART, k))) throw new Error('left panel must be disjoint at every step');
  if (disjoint(OVERLAP, 1) === true || !disjoint(OVERLAP, 0) || !disjoint(OVERLAP, 2)) throw new Error('right panel must overlap at step 2 only');
}
const STEP = ['i → i+1', 'i+1 → i+2', 'i+2 → i+3'];

function panel(vals, x0, y0, bad) {
  const sc = 1.12, X = v => x0 + 70 + v * sc;
  let s = '';
  for (let k = 0; k < 3; k++) {
    const y = y0 + k * 62;
    s += text(x0, y + 5, STEP[k], 14, dim);
    s += `<path d="M${X(-8)} ${y + 18} H${X(340)}" stroke="${dim}" stroke-width="1" opacity="0.6"/>`;
    vals.forEach((r, a) => {
      const yy = y - 12 + a * 10;
      s += `<path d="M${X(r[k]).toFixed(1)} ${yy} H${X(r[k + 1]).toFixed(1)}" stroke="${ROWS[a]}" stroke-width="6" stroke-linecap="round"/>`;
    });
    if (k === bad) {
      const l = X(Math.max(vals[0][k], vals[1][k])), r = X(Math.min(vals[0][k + 1], vals[1][k + 1]));
      s += `<rect x="${(l - 4).toFixed(1)}" y="${y - 22}" width="${(r - l + 8).toFixed(1)}" height="32" rx="5" fill="none" stroke="#ef8f8f" stroke-width="2" stroke-dasharray="4 3"/>`;
    }
  }
  return s;
}

function draw() {
  check();
  let s = '';
  s += text(48, 50, '3τ − 2ρ = P(three samples never overlap)', 32, ink, 'start', 'bold');
  s += text(48, 78, 'Order statistics X(i) and X(j) of one sample: draw three independent samples and compare their intervals between consecutive ranks', 15, dim);
  // left: apart
  s += text(48, 122, 'Intervals stay apart at every step: counts +1', 19, colors[0], 'start', 'bold');
  s += panel(APART, 48, 166, -1);
  // right: overlap and swap
  s += text(640, 122, 'Overlap at some step: pairs cancel', 19, colors[1], 'start', 'bold');
  s += panel(OVERLAP, 640, 166, 1);
  s += `<path d="M1110 196 C1150 214 1150 246 1110 262" stroke="#ef8f8f" stroke-width="2" fill="none" marker-end="url(#rc-arr)" marker-start="url(#rc-arr)"/>`;
  s += text(1160, 222, 'swap', 14, '#ef8f8f', 'middle');
  s += text(1160, 240, 'tails', 14, '#ef8f8f', 'middle');
  s += `<path d="M600 112 V352" stroke="${dim}" stroke-width="1" opacity="0.4"/>`;
  s += text(48, 380, 'A probability is positive, and more steps mean more conditions: the gap is positive and shrinks as the ranks move apart.', 15.5, muted);
  return `<defs><marker id="rc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#ef8f8f"/></marker></defs>` + s;
}

const description = 'Banner for a paper on Kendall\'s tau and Spearman\'s rho for two order statistics. Headline: 3τ − 2ρ equals the probability that three samples never overlap. Left panel: for three steps between consecutive ranks i to i+3, three coloured bars, one per independent sample, show each sample\'s interval between consecutive ranks; at every step the three bars are pairwise disjoint, and such configurations count +1. Right panel: the same layout, but at the second step two samples\' intervals overlap (circled); a curved double arrow marked swap tails indicates the sign-reversing exchange that pairs such configurations so that they cancel. Footnote: a probability is positive, and more steps mean more conditions, so the gap is positive and shrinks as the ranks move apart. The positions are schematic, not data.';

const thumbnailHero = () => {
  check();
  const bars = (vals, k, y) => vals.map((r, a) => `<path d="M${10 + r[k] * 1.2} ${y + a * 9} H${10 + r[k + 1] * 1.2}" stroke="${ROWS[a]}" stroke-width="6" stroke-linecap="round"/>`).join('');
  return `<div class="eq-label">THREE SAMPLES, INTERVALS BETWEEN CONSECUTIVE RANKS</div>
  <svg viewBox="0 0 430 100" style="width:100%;height:100px" aria-label="Three coloured interval bars that stay apart at each of three steps">
    ${bars(APART, 0, 6)}${bars(APART, 1, 38)}${bars(APART, 2, 70)}
  </svg>
  <div class="eq">3τ − 2ρ = <span class="hl">P(never overlap)</span></div>
  <div class="note">so Chen's inequality holds strictly and the gap shrinks as ranks separate</div>
  <div class="eq-foot">at the extremes it counts shifted-strip tableaux</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
