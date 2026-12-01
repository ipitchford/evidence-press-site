'use strict';
// Banner for cachin-renyi-information-combining (DOI 10.5281/zenodo.24728473).
// Source: Theorem 2.4 and Table 1 (phase diagram over all orders), Theorems 2.1-2.2 (mixture shapes), Section 9
// (order 3/2, x = y = L/2: minimum 0.74826 < BEC 0.75 < BSC 0.7504 bits). Thresholds alpha_c = (sqrt 13 - 1)/2 and
// 2 log 2 from results/numerics.json. The alpha axis is ordered but not to scale.
const ink = '#f4f0e8', dim = '#b3ab9c', dark = '#1d1a16';
const colors = ['#9fd0c4', '#f0b871', '#c7b3e6'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const AC = (Math.sqrt(13) - 1) / 2, TWO_LOG2 = 2 * Math.log(2);
function check() {
  if (!(Math.abs(AC - 1.3028) < 5e-5 && Math.abs(TWO_LOG2 - 1.3863) < 5e-5 && AC < TWO_LOG2 && TWO_LOG2 < 2)) {
    throw new Error('thresholds must be 1.3028 < 1.3863 < 2');
  }
  if (!(0.74826 < 0.75 && 0.75 < 0.7504)) throw new Error('worked example ordering');
}

// Bands in order of alpha: [least, most] winner keys.
const BANDS = [['S', 'E'], ['SE', 'E'], ['SE', 'SP'], ['E', 'S']];
const NAME = { S: 'symmetric', E: 'erasure', SE: 'symmetric + erasure', SP: 'symmetric + perfect view' };
const SHORT = { S: 'symmetric', E: 'erasure', SE: 'mix + erasure', SP: 'mix + perfect' };
const TICKS = ['1.3028', '2 log 2 ≈ 1.3863', '2'];

function strip(X, Y, bw, rh, gap, c, small = false) {
  const fill = { S: c[0], E: c[1], SE: c[2], SP: c[2] };
  const fs = small ? 13 : 17;
  let s = '';
  BANDS.forEach((pair, i) => pair.forEach((k, r) => {
    const x = X + i * bw, y = Y + r * (rh + gap);
    s += `<rect x="${x + 2}" y="${y}" width="${bw - 4}" height="${rh}" fill="${fill[k]}" fill-opacity="${k.length > 1 ? 0.8 : 0.92}" rx="4"/>`;
    if (k.length > 1) s += `<rect x="${x + 2}" y="${y + rh - 8}" width="${(bw - 4) / 2}" height="8" fill="${c[0]}"/><rect x="${x + 2 + (bw - 4) / 2}" y="${y + rh - 8}" width="${(bw - 4) / 2}" height="8" fill="${k === 'SE' ? c[1] : ink}"/>`;
    s += text(x + bw / 2, y + rh / 2 + fs / 3, (small ? SHORT : NAME)[k], fs, dark, 'middle', 'bold');
  }));
  const ay = Y + 2 * rh + gap + 18;
  s += `<path d="M${X} ${ay}H${X + 4 * bw + 10}" stroke="${ink}" stroke-width="1.6"/><path d="M${X + 4 * bw + 10} ${ay - 5}l9 5l-9 5z" fill="${ink}"/>`;
  TICKS.forEach((t, i) => {
    const x = X + (i + 1) * bw;
    s += `<path d="M${x} ${Y - 6}V${ay + 6}" stroke="${ink}" stroke-width="1.4" stroke-dasharray="${i === 1 ? '4 3' : 'none'}"/>`;
    s += text(x, ay + (small ? 20 : 26), t, small ? 13 : 17, ink, 'middle', 'bold');
  });
  return { s, ay };
}

const draw = (a = colors[0], b = colors[1], m = colors[2]) => {
  check();
  let s = text(48, 52, 'Rényi information combining: who wins at each order', 30, ink, 'start', 'bold');
  s += text(48, 80, 'channels that make a parity least and most uncertain under Cachin’s Rényi entropy, by order α', 15, dim);
  const X = 150, Y = 118, bw = 250, rh = 62, gap = 14;
  s += text(X - 14, Y + rh / 2 + 6, 'least', 18, ink, 'end', 'bold');
  s += text(X - 14, Y + rh + gap + rh / 2 + 6, 'most', 18, ink, 'end', 'bold');
  const st = strip(X, Y, bw, rh, gap, [a, b, m]);
  s += st.s;
  s += text(X + 4 * bw + 14, st.ay + 26, 'order α', 15, dim, 'end');
  s += text(X, 370, 'order 3/2, half a bit on each input: least 0.74826 bits, below erasure 0.75 and symmetric 0.7504 (axis not to scale)', 14, dim);
  return s;
};

const description = 'Banner for a paper on Rényi information combining. Headline: Rényi information combining, who wins at each order. A horizontal axis of the Rényi order alpha is split into four bands by ticks at 1.3028, 2 log 2 ≈ 1.3863 and 2 (ordered, not to scale). Two rows give the channel that makes a parity least and most uncertain. Up to 1.3028: least symmetric, most erasure. From 1.3028 to 1.3863: least symmetric + erasure mixture, most erasure. From 1.3863 to 2: least symmetric + erasure mixture, most symmetric + perfect view mixture. From 2: least erasure, most symmetric. Caption: at order 3/2 with half a bit on each input, the least value 0.74826 bits is below erasure 0.75 and symmetric 0.7504.';

const thumbnailHero = () => {
  check();
  const st = strip(20, 14, 100, 44, 8, colors, true);
  return `<div class="eq-label">LEAST / MOST UNCERTAIN · BY ORDER α</div>
  <svg viewBox="0 0 430 170" style="width:100%;height:170px" aria-label="Four bands over the Rényi order with the winning channels">${st.s}</svg>
  <div class="eq"><span class="hl">mixtures</span> in between</div>
  <div class="note">thresholds 1.3028 · 2 log 2 ≈ 1.3863 · 2</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
