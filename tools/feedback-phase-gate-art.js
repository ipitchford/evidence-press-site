'use strict';
// Banner for classical-feedback-gravity-phase-gate (DOI 10.5281/zenodo.24763416).
// "This image helps the reader understand" that a classical imitator of the noisy gravity-entanglement phase gate does
// best when the direction of its single classical bit is chosen at random: in the worked example (total coherence
// factor r = 0.40, theta = pi/8, equal arms) a simulator with messages in one fixed direction stays at least
// r_A|sin 2theta|/2 = 0.14142 from the true process for every final stage (Proposition 6, a proven floor, not an achieved
// value), while the randomised one-bit optimum (Theorems 2 and 5, Proposition 9, Figure 1B) falls to 0.04436 at
// final-stage factor s = 0.60 and to zero from s_crit = 0.77274 (Corollary 7). Curve values are the paper's own
// code/figure.py balanced_gap(0.4, s, pi/4) on s = 0.40, 0.41, ..., 1.00; spot values results/figure.txt,
// results/check_numbers.txt and results/referee_sdp.txt. The two-laboratory glyph on the right is schematic.
// Reference: finite-sample-affine-diversification (one shared chart carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const RAND = '#9fd3ff', FIXED = '#f2a7b5', CRIT = '#f0c987';
const colors = [RAND, FIXED, CRIT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values.
const R = 0.4, THETA = Math.PI / 8;
const FLOOR = R * Math.abs(Math.sin(2 * THETA)) / 2; // Proposition 6; check_numbers.txt 0.14142135623731
const Q = Math.abs(Math.sin(2 * THETA));
const SCRIT = R * (Math.sqrt(1 + Q * Q) + Q); // Corollary 7; check_numbers.txt 0.772740661031255
// code/figure.py balanced_gap(0.4, s, pi/4), s = 0.40 + 0.01 k (rounded to 6 decimals).
const GAP = [0.105793, 0.102628, 0.099473, 0.096329, 0.093194, 0.090069, 0.086953, 0.083848, 0.080753, 0.077667,
  0.074591, 0.071525, 0.068468, 0.065421, 0.062384, 0.059356, 0.056338, 0.053329, 0.050329, 0.047339, 0.044358,
  0.041411, 0.038989, 0.036651, 0.03428, 0.031877, 0.029443, 0.026979, 0.024484, 0.021959, 0.019406, 0.016824,
  0.014213, 0.011575, 0.00891, 0.006218, 0.0035, 0.000756].concat(new Array(23).fill(0));
const sOf = (k) => 0.4 + 0.01 * k;

function check() {
  if (GAP.length !== 61) throw new Error('curve must cover s = 0.40 to 1.00 in steps of 0.01');
  if (Math.abs(FLOOR - 0.14142135623731) > 1e-12) throw new Error('fixed-direction floor must be 0.14142');
  if (Math.abs(SCRIT - 0.772740661031255) > 1e-12) throw new Error('s_crit must be 0.77274');
  if (Math.abs(GAP[0] - 0.105792996) > 1e-6) throw new Error('gap at s = 0.40 must match figure.txt');
  if (Math.abs(GAP[20] - 0.0443577083) > 1e-6) throw new Error('gap at s = 0.60 must be 0.04436');
  if (GAP[40] !== 0 || GAP[60] !== 0) throw new Error('gap must vanish at s = 0.80 and 1.00');
  for (let k = 1; k < 61; k++) if (GAP[k] > GAP[k - 1]) throw new Error('gap must be nonincreasing in s');
  for (let k = 0; k < 61; k++) {
    if (GAP[k] >= FLOOR) throw new Error('randomised optimum must lie below the fixed-direction floor');
    if ((sOf(k) < SCRIT) !== (GAP[k] > 0)) throw new Error('gap must be positive exactly below s_crit');
  }
}

// Distance to the true process against the final-stage coherence factor s (Figure 1B with the Proposition 6 floor).
function chart(X0, Y0, W, Hgt, small = false) {
  const yMax = 0.16, sMin = 0.4, sMax = 1.0;
  const X = (s) => X0 + ((s - sMin) / (sMax - sMin)) * W;
  const Y = (v) => Y0 - (v / yMax) * Hgt;
  let s = '';
  // floor region: every fixed-direction simulator lies at or above this line
  s += `<rect x="${X0}" y="${f(Y0 - Hgt)}" width="${W}" height="${f(Y(FLOOR) - (Y0 - Hgt))}" fill="${FIXED}" fill-opacity="0.12"/>`;
  s += `<path d="M${X0} ${f(Y(FLOOR))}L${f(X0 + W)} ${f(Y(FLOOR))}" stroke="${FIXED}" stroke-width="${small ? 5 : 3.5}" stroke-dasharray="12 8"/>`;
  // axes
  s += `<path d="M${X0} ${Y0}L${f(X0 + W)} ${Y0}M${X0} ${Y0}L${X0} ${f(Y0 - Hgt - 6)}" stroke="${dim}" stroke-width="2" fill="none"/>`;
  // critical final-stage factor
  s += `<path d="M${f(X(SCRIT))} ${Y0}L${f(X(SCRIT))} ${f(Y(FLOOR) + 6)}" stroke="${CRIT}" stroke-width="2" stroke-dasharray="5 5"/>`;
  // randomised one-bit optimum
  let d = '';
  GAP.forEach((v, k) => { d += `${k ? 'L' : 'M'}${f(X(sOf(k)))} ${f(Y(v))}`; });
  s += `<path d="${d}" stroke="${RAND}" stroke-width="${small ? 6 : 4}" fill="none" stroke-linejoin="round"/>`;
  for (const k of [20, 40]) s += `<circle cx="${f(X(sOf(k)))}" cy="${f(Y(GAP[k]))}" r="${small ? 9 : 6.5}" fill="${CRIT}" stroke="#1d2440" stroke-width="2"/>`;
  if (!small) {
    for (const [v, lab] of [[0.4, '0.4'], [0.6, '0.6'], [0.8, '0.8'], [1.0, '1.0']]) {
      s += `<path d="M${f(X(v))} ${Y0}L${f(X(v))} ${Y0 + 7}" stroke="${dim}" stroke-width="1.5"/>`;
      s += text(f(X(v)), Y0 + 25, lab, 14, dim, 'middle');
    }
    for (const [v, lab] of [[0, '0'], [0.05, '0.05'], [0.1, '0.10']]) {
      s += `<path d="M${X0 - 7} ${f(Y(v))}L${X0} ${f(Y(v))}" stroke="${dim}" stroke-width="1.5"/>`;
      s += text(X0 - 12, f(Y(v) + 5), lab, 13, dim, 'end');
    }
    s += text(f(X0 + W / 2), Y0 + 48, 'final-stage coherence factor s', 14, dim, 'middle');
    s += text(X0 - 4, f(Y0 - Hgt - 14), 'distance to the true process', 14, dim, 'start');
    s += text(f(X0 + W - 6), f(Y(FLOOR) - 10), 'fixed direction: at least 0.14142', 15, FIXED, 'end', 'bold');
    s += text(f(X(0.6) - 12), f(Y(GAP[20]) + 26), '0.04436', 15, RAND, 'end', 'bold');
    s += text(f(X(0.46)), f(Y(GAP[6]) - 14), 'random direction', 14, RAND, 'start', 'bold');
    s += text(f(X(SCRIT) + 8), f(Y0 - 52), 'exact from', 13, CRIT, 'start');
    s += text(f(X(SCRIT) + 8), f(Y0 - 35), 's = 0.77274', 13, CRIT, 'start', 'bold');
  }
  return s;
}

// Schematic: two laboratories, each a mass split over two paths, joined by one bit whose direction a coin decides.
function labs(cx, cy, small = false) {
  const dx = small ? 92 : 78, w = small ? 34 : 28;
  let s = '';
  const lab = (x, name) => {
    let g = `<path d="M${f(x)} ${f(cy - w * 1.6)}C${f(x - w)} ${f(cy - w * 0.6)} ${f(x - w)} ${f(cy + w * 0.6)} ${f(x)} ${f(cy + w * 1.6)}C${f(x + w)} ${f(cy + w * 0.6)} ${f(x + w)} ${f(cy - w * 0.6)} ${f(x)} ${f(cy - w * 1.6)}Z" stroke="${ink}" stroke-width="${small ? 3.5 : 2.5}" fill="none"/>`;
    g += `<circle cx="${f(x - w * 0.75)}" cy="${f(cy)}" r="${small ? 8 : 6}" fill="${ink}" opacity="0.85"/>`;
    g += `<circle cx="${f(x + w * 0.75)}" cy="${f(cy)}" r="${small ? 8 : 6}" fill="${ink}" opacity="0.85"/>`;
    if (!small) g += text(f(x), f(cy + w * 1.6 + 24), name, 16, ink, 'middle', 'bold');
    return g;
  };
  s += lab(cx - dx, 'A') + lab(cx + dx, 'B');
  // the bit: a two-headed arrow (direction chosen at random)
  const y = cy - (small ? 64 : 76), x1 = cx - dx + 14, x2 = cx + dx - 14;
  s += `<path d="M${f(x1)} ${f(y)}L${f(x2)} ${f(y)}M${f(x1 + 10)} ${f(y - 8)}L${f(x1)} ${f(y)}L${f(x1 + 10)} ${f(y + 8)}M${f(x2 - 10)} ${f(y - 8)}L${f(x2)} ${f(y)}L${f(x2 - 10)} ${f(y + 8)}" stroke="${RAND}" stroke-width="${small ? 4 : 3}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(y)}" r="${small ? 13 : 11}" fill="${CRIT}" stroke="#1d2440" stroke-width="2"/>`;
  if (!small) {
    s += text(f(cx), f(y - 22), 'one bit, random direction', 14, RAND, 'middle', 'bold');
    s += text(f(cx), f(cy + w * 1.6 + 58), 'schematic: shared randomness', 13, dim, 'middle');
    s += text(f(cx), f(cy + w * 1.6 + 76), 'picks who sends the one bit', 13, dim, 'middle');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 80, 'Random direction: 0.04436', 28, RAND, 'start', 'bold');
  s += text(48, 116, 'Fixed direction: at least 0.14142', 28, FIXED, 'start', 'bold');
  s += text(48, 168, 'Could classical feedback between two labs', 16, ink);
  s += text(48, 190, 'imitate the noisy gravity phase gate? The best', 16, ink);
  s += text(48, 212, 'imitator sends one classical bit per run, in a', 16, ink);
  s += text(48, 234, 'random direction; a fixed direction is worse.', 16, ink);
  s += text(48, 292, 'Worked example: total coherence 0.40, θ = π/8.', 14, dim);
  s += text(48, 313, 'Model values, not data. The pink line is a', 14, dim);
  s += text(48, 334, 'proven floor, not an achieved distance.', 14, dim);
  s += chart(548, 318, 388, 222);
  s += labs(1068, 210);
  return s;
};

const description = 'Banner for a paper on whether classical feedback can reproduce a gravity-mediated entanglement experiment. Headline: Random direction: 0.04436. Fixed direction: at least 0.14142. Short text: the best classical imitator of the noisy gravity phase gate sends one classical bit per run, in a random direction; a fixed direction is worse. A chart redraws Figure 1B of the paper for the worked example (total coherence factor 0.40, θ = π/8): against the final-stage coherence factor s from 0.4 to 1.0, a blue curve, the least worst-case distance to a classical simulator with a randomly directed bit, falls from about 0.106 through a marked point at 0.04436 at s = 0.60 to zero at a dashed amber line at s = 0.77274, and stays at zero (marked point at s = 0.80). A pink dashed line with a shaded band above it at 0.14142 marks the proven floor for any simulator whose messages go in one fixed direction. On the right, a schematic shows two laboratories A and B, each a mass split over two paths, joined by a two-headed arrow with a coin: shared randomness picks who sends the one bit. Model values, not data.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">ONE CLASSICAL BIT: RANDOM vs FIXED DIRECTION</div>
  <svg viewBox="500 60 700 300" style="width:100%;height:220px" aria-label="Distance to the true process against the final-stage coherence factor: the random-direction curve falls to zero below a fixed-direction floor at 0.14142, beside two laboratories joined by a two-headed arrow">${chart(520, 330, 420, 250, true)}${labs(1075, 225, true)}</svg>
  <div class="eq"><span class="hl">0.044</span> vs ≥ 0.141</div>
  <div class="note">worked example; model values, not data</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
