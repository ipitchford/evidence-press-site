'use strict';
// Banner for bilayer-causal-set-path-sums (DOI 10.5281/zenodo.24751936).
// "This image helps the reader understand" that at four couplings where the Loomis-Carlip leading-entropy estimate
// predicts that two-level causal-set histories cancel (a negative quadratic rate (1/4) log|1+zeta|), the exact
// unit-weight path sum computed at the same couplings has a positive rate n^-2 log|U_n|: predicted decay, computed
// growth. Source: Table 1 of the paper and results/numerics.txt Part A (50-digit numerics at n = 26, rounded to 4 d.p.),
// phi/pi = 0.68, 0.75, 0.85, 0.95; Theorem 1 for the rate (log 2)/8 at the alternating phase; Theorems 1-2 for the
// symmetry-weighted rate 0 (stated in words only: the finite-n values 26^-2 log|G_26| are deliberately not charted,
// because they are dominated by the 1/n! factor, whose quadratic rate tends to 0). The two-level order on the right is
// a schematic, not computed data.
// Reference: finite-sample-affine-diversification (one shared chart carries the explanation; colour, restrained labels
// and spacing do the work).
const ink = '#f4f0e8', dim = '#c9c2cf';
const COMP = '#f0c987', PRED = '#9fd3ff', SYM = '#f2a7b5';
const colors = [COMP, PRED, SYM];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values: Table 1 / results/numerics.txt Part A.
const ROWS = [
  // phi/pi, y = cos phi, predicted (LC) rate, computed unit-weight rate at n = 26
  [0.68, -0.5358, -0.0093, 0.0366],
  [0.75, -0.7071, -0.0668, 0.0298],
  [0.85, -0.8910, -0.1904, 0.0423],
  [0.95, -0.9877, -0.4630, 0.0550]
];
const LOG2_8 = 0.0866; // (log 2)/8 = 0.086643398 (numerics.txt Part C)
const RHO_STAR = 0.98844323; // Loomis-Carlip range |1+zeta| < rho_* (numerics.txt Part C)

function check() {
  for (const [p, y, pred, comp] of ROWS) {
    const phi = p * Math.PI;
    if (Math.abs(Math.cos(phi) - y) > 5e-5) throw new Error('y must equal cos(phi) at phi/pi = ' + p);
    const mod = 2 * Math.cos(phi / 2); // |1 + e^{-i phi}|
    if (!(mod < RHO_STAR)) throw new Error('coupling must lie in the Loomis-Carlip range: ' + p);
    if (Math.abs(Math.log(mod) / 4 - pred) > 5e-5) throw new Error('predicted rate must be (1/4) log|1+zeta| at ' + p);
    if (!(pred < 0 && comp > 0)) throw new Error('predicted rate must be negative and computed rate positive at ' + p);
    if (!(comp < LOG2_8)) throw new Error('finite-n unit-weight rate must lie below (log 2)/8 at ' + p);
  }
  if (Math.abs(Math.log(2) / 8 - LOG2_8) > 5e-5) throw new Error('(log 2)/8 must round to 0.0866');
}

const sgn = (v, d) => (v > 0 ? '+' : '−') + Math.abs(v).toFixed(d);

// Paired bars on one shared scale: predicted below zero, computed above.
function chart(X0, Y0, GW, scale, BW, small = false) {
  let s = '';
  const XE = X0 + ROWS.length * GW;
  s += `<path d="M${f(X0 - 10)} ${f(Y0)}L${f(XE)} ${f(Y0)}" stroke="${dim}" stroke-width="2"/>`;
  ROWS.forEach(([p, , pred, comp], i) => {
    const cx = X0 + i * GW + GW / 2;
    const hp = -pred * scale, hc = comp * scale;
    s += `<rect x="${f(cx - BW - 3)}" y="${f(Y0)}" width="${BW}" height="${f(hp)}" rx="2" fill="${PRED}" fill-opacity="0.85"/>`;
    s += `<rect x="${f(cx + 3)}" y="${f(Y0 - hc)}" width="${BW}" height="${f(hc)}" rx="2" fill="${COMP}"/>`;
    if (!small) {
      s += text(f(cx), f(Y0 - 62), `φ/π = ${p.toFixed(2)}`, 14, ink, 'middle', 'bold');
      s += text(f(cx + 3 + BW / 2), f(Y0 - hc - 8), sgn(comp, 4), 13, COMP, 'middle', 'bold');
      s += text(f(cx - 3 - BW / 2), f(Y0 + hp + 17), sgn(pred, 4), 13, PRED, 'middle', 'bold');
    }
  });
  return s;
}

function order(x0, yTop, yBot, step, small = false) {
  // Schematic two-level order: a past layer of 5 events and a future layer of 4, with a few links upward.
  const bot = [0, 1, 2, 3, 4].map((k) => [x0 + k * step, yBot]);
  const top = [0.5, 1.5, 2.5, 3.5].map((k) => [x0 + k * step, yTop]);
  const links = [[0, 0], [1, 0], [1, 1], [2, 2], [3, 2], [3, 3], [4, 3], [2, 1], [0, 2], [4, 1]];
  let s = '';
  for (const [b, t] of links) s += `<path d="M${f(bot[b][0])} ${f(bot[b][1])}L${f(top[t][0])} ${f(top[t][1])}" stroke="${dim}" stroke-width="${small ? 3 : 2}"/>`;
  for (const [x, y] of bot) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${small ? 8 : 7}" fill="${PRED}"/>`;
  for (const [x, y] of top) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${small ? 8 : 7}" fill="${COMP}"/>`;
  return s;
}

const draw = () => {
  check();
  let s = `<text class="og-hide" x="48" y="74" font-family="${SANS}" font-size="31" font-weight="bold"><tspan fill="${PRED}">Predicted: decay.</tspan><tspan fill="${COMP}"> Computed: growth.</tspan></text>`;
  s += text(48, 104, 'Same histories, different counting: decay with the symmetry factor, growth without it.', 16, ink);
  // shared-scale paired bars (Table 1)
  s += chart(120, 200, 150, 300, 34);
  s += text(100, 196, '0', 13, dim, 'end');
  // legend in the empty space below the short bars
  s += `<rect x="130" y="281" width="14" height="14" rx="2" fill="${PRED}" fill-opacity="0.85"/>`;
  s += text(152, 293, 'predicted rate ¼ log|1+ζ| (Loomis–Carlip)', 14, dim);
  s += `<rect x="130" y="305" width="14" height="14" rx="2" fill="${COMP}"/>`;
  s += text(152, 317, 'computed rate n⁻² log|Uₙ|, unit weight, n = 26', 14, dim);
  s += text(130, 343, 'Table 1: 50-digit numerics, same scale', 13, dim);
  // divider and right panel
  s += `<path d="M770 140L770 360" stroke="${dim}" stroke-opacity="0.35" stroke-width="1.5"/>`;
  s += text(965, 150, 'one two-level order (schematic)', 14, dim, 'middle');
  s += text(800, 205, 'future', 14, COMP, 'start', 'bold');
  s += text(800, 285, 'past', 14, PRED, 'start', 'bold');
  s += order(880, 200, 280, 62);
  s += text(800, 326, 'unit weight, ζ = −1: rate (log 2)/8 ≈ 0.0866', 14, COMP);
  s += text(800, 350, 'symmetry factor 1/|Aut|: rate 0, slow decay', 14, SYM);
  return s;
};

const description = 'Banner for a paper on exact two-level causal-set path sums. Headline: Predicted: decay. Computed: growth. Subline: Same histories, different counting: decay with the symmetry factor, growth without it. A paired bar chart on one shared scale repeats Table 1 of the paper at four couplings, φ/π = 0.68, 0.75, 0.85 and 0.95: the Loomis–Carlip leading-entropy rate, drawn below zero (−0.0093, −0.0668, −0.1904, −0.4630), beside the computed unit-weight rate n⁻² log|Uₙ| at n = 26, drawn above zero (+0.0366, +0.0298, +0.0423, +0.0550). On the right a schematic two-level order shows a past layer of five events linked upward to a future layer of four, with two notes: unit weight at ζ = −1 has rate (log 2)/8 ≈ 0.0866; with the symmetry factor 1/|Aut| the rate is 0, a slow decay.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">PREDICTED vs COMPUTED RATE</div>
  <svg viewBox="90 120 640 240" style="width:100%;height:220px" aria-label="Paired bars at four couplings: predicted rates below zero, computed unit-weight rates above zero">${chart(120, 200, 150, 300, 40, true)}</svg>
  <div class="eq"><span class="hl">−0.4630</span> vs +0.0550</div>
  <div class="note">at φ/π = 0.95: predicted decay, computed growth (unit weight, n = 26)</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
