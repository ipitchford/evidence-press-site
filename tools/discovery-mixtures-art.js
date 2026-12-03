'use strict';
// Banner for discovery-matrices-product-mixtures (DOI 10.5281/zenodo.24789614).
// "This image helps the reader understand" that for the mixture (5U_1 + 2U_3)/7 and six e-values the fast monotone
// search settles on the wrong candidate column and reports 418/21 (about 19.9) where the exact entry is 55/7 (about 7.9),
// so at an evidence threshold of 10 the two reach different conclusions.
// Source: manuscript Section 3 and Table 2 (long candidates for e = (23, 21, 1, 1, 0, 0), r = 2; columns count total
// size m); code/recorded/verify_search.txt in the archive.
// Reference: finite-sample-affine-diversification (contrasting conclusions carry the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Table 2: long candidates [numerator, denominator] by core (1, 2) and total size m = 3..6; null = outside the range.
const E = [23, 21, 1, 1, 0, 0];
const COLS = [3, 4, 5, 6];
const TABLE = [
  [null, [5, 1], [55, 14], [136, 35]],
  [[220, 21], [55, 7], [708, 35], [418, 21]]
];
const EXACT = [55, 7], FAST = [418, 21], THRESHOLD = 10;
const val = (q) => q[0] / q[1];

function check() {
  if (E.join() !== '23,21,1,1,0,0') throw new Error('six e-values');
  // Core 1: column 5 beats column 4, so SMAWK discards column 4; core 2: column 4 is the unique minimiser.
  if (!(val(TABLE[0][2]) < val(TABLE[0][1]))) throw new Error('core 1: column 5 beats column 4');
  const row2 = TABLE[1].map(val);
  if (row2.indexOf(Math.min(...row2)) !== 1 || val(TABLE[1][1]) !== val(EXACT)) throw new Error('core 2 minimiser 55/7 at column 4');
  if (val(TABLE[1][3]) !== val(FAST)) throw new Error('search returns column 6');
  if (!(val(EXACT) < THRESHOLD && val(FAST) > THRESHOLD)) throw new Error('threshold separates the two values');
  // Ratio 38/15 (Section 3).
  if (Math.abs(val(FAST) / val(EXACT) - 38 / 15) > 1e-12) throw new Error('ratio 38/15');
}

// Log axis for evidence values.
const V0 = 3, V1 = 25;
const axis = (x, w) => (v) => x + (Math.log(v) - Math.log(V0)) / (Math.log(V1) - Math.log(V0)) * w;

function grid(x0, y0) {
  const cw = 94, ch = 60;
  let s = text(x0, y0 - 46, 'Candidate scores, row r = 2', 16, ink, 'start', 'bold');
  s += text(x0, y0 - 26, 'columns: total size m', 13, dim);
  COLS.forEach((m, j) => { s += text(f(x0 + 70 + j * cw + cw / 2), f(y0 - 4), `m = ${m}`, 13, dim, 'middle'); });
  TABLE.forEach((row, i) => {
    const y = y0 + 6 + i * ch;
    s += text(f(x0), f(y + ch / 2 + 5), `core ${i + 1}`, 13, dim);
    row.forEach((q, j) => {
      const x = x0 + 70 + j * cw;
      const isExact = i === 1 && j === 1, isFast = i === 1 && j === 3, dropped = j === 1;
      const stroke = isExact ? SKY : isFast ? ROSE : dim;
      const fill = isExact ? SKY : isFast ? ROSE : ink;
      s += `<rect x="${f(x + 4)}" y="${f(y + 4)}" width="${cw - 8}" height="${ch - 8}" rx="8" fill="${fill}" fill-opacity="${isExact || isFast ? 0.16 : 0.05}" stroke="${stroke}" stroke-opacity="${isExact || isFast ? 0.95 : 0.35}" stroke-width="${isExact || isFast ? 2.2 : 1}"/>`;
      s += text(f(x + cw / 2), f(y + ch / 2 + 6), q ? (q[1] === 1 ? String(q[0]) : `${q[0]}/${q[1]}`) : '–', 17, isExact ? SKY : isFast ? ROSE : ink, 'middle', isExact || isFast ? 'bold' : 'normal');
      if (dropped) s += `<path d="M${f(x + 14)} ${f(y + ch - 14)}L${f(x + cw - 14)} ${f(y + 14)}" stroke="${GOLD}" stroke-width="1.6" stroke-opacity="0.7" stroke-dasharray="5 4"/>`;
    });
  });
  const yb = y0 + 6 + 2 * ch + 22;
  s += `<path d="M${f(x0 + 70 + cw + 14)} ${f(yb - 6)}l${cw - 28} 0" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  s += text(f(x0 + 70 + 2 * cw - 4), f(yb), 'column 4 discarded after core 1', 13, GOLD);
  return s;
}

function line(x, y, w) {
  const X = axis(x, w);
  let s = text(x, y - 126, 'Entry D(2, 0) reported', 16, ink, 'start', 'bold');
  s += text(x, y - 106, 'evidence that at least one of', 13, dim);
  s += text(x, y - 89, 'the top two is a real discovery', 13, dim);
  s += `<path d="M${f(x)} ${f(y)}H${f(x + w)}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.4"/>`;
  for (const t of [5, 10, 20]) {
    s += `<path d="M${f(X(t))} ${f(y)}v6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(f(X(t)), f(y + 24), String(t), 13, dim, 'middle');
  }
  s += `<path d="M${f(X(THRESHOLD))} ${f(y - 14)}V${f(y + 8)}" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  s += text(f(X(THRESHOLD)), f(y + 46), 'threshold 10', 13, GOLD, 'middle');
  const dot = (v, c, label, sub, dy) => `<circle cx="${f(X(v))}" cy="${f(y)}" r="9" fill="${c}"/>` +
    text(f(X(v)), f(y + dy), label, 16, c, 'middle', 'bold') + text(f(X(v)), f(y + dy + 17), sub, 12.5, c, 'middle');
  s += dot(val(EXACT), SKY, 'exact 55/7', '≈ 7.9', -44);
  s += dot(val(FAST), ROSE, 'fast 418/21', '≈ 19.9', -44);
  return s;
}

const draw = () => {
  check();
  let s = text(40, 84, 'Fast search: ', 30, ink, 'start', 'bold');
  s += text(222, 84, '418/21', 30, ROSE, 'start', 'bold');
  s += text(40, 122, 'Exact: ', 30, ink, 'start', 'bold');
  s += text(144, 122, '55/7', 30, SKY, 'start', 'bold');
  s += text(40, 164, 'Merging six e-values with the mixture', 14, ink);
  s += text(40, 184, '(5U₁ + 2U₃)/7 skips order two. The fast', 14, ink);
  s += text(40, 204, 'monotone search drops the column that', 14, ink);
  s += text(40, 224, 'holds the minimum and overstates the', 14, ink);
  s += text(40, 244, 'entry by a factor 38/15.', 14, ink);
  s += text(40, 290, 'e = (23, 21, 1, 1, 0, 0)', 15, GOLD, 'start', 'bold');
  s += text(40, 340, 'Safe for three orders iff', 12.5, dim);
  s += text(40, 358, '(p+1)² w²ₚ₊₁ ≥ p(p+2) wₚ wₚ₊₂.', 12.5, dim);
  s += grid(400, 130);
  s += line(905, 262, 240);
  s += text(1160, 372, 'Exact values from Table 2 of the paper.', 12.5, dim, 'end');
  return s;
};

const description = 'Banner for a paper on product mixtures in discovery matrices for e-values. Headline: Fast search: 418/21. Exact: 55/7. Text: merging six e-values with the mixture (5U1 + 2U3)/7 skips order two; the fast monotone search drops the column that holds the minimum and overstates the entry by a factor 38/15. The six e-values are 23, 21, 1, 1, 0 and 0. A grid shows the long candidate scores for row r = 2 by core and total size m from 3 to 6: core 1 has no cell at m = 3, then 5, 55/14 and 136/35; core 2 has 220/21, 55/7, 708/35 and 418/21. The column m = 4 is struck through, marked as discarded after core 1. The exact minimum 55/7 in core 2 at m = 4 is highlighted in blue and the returned value 418/21 at m = 6 in pink. A logarithmic number line shows the exact value 55/7, about 7.9, below a dashed evidence threshold of 10, and the fast value 418/21, about 19.9, above it. A note gives the rule that three consecutive orders are safe if and only if (p+1) squared times w(p+1) squared is at least p(p+2) w(p) w(p+2). Exact values from Table 2 of the paper.';

const thumbnailHero = () => {
  check();
  const x = 30, w = 320, X = axis(x, w);
  let p = `<path d="M${f(x)} 120H${f(x + w)}" stroke="${dim}" stroke-width="2"/>`;
  p += `<path d="M${f(X(THRESHOLD))} 60V140" stroke="${GOLD}" stroke-width="2.4" stroke-dasharray="6 6"/>`;
  p += `<circle cx="${f(X(val(EXACT)))}" cy="120" r="14" fill="${SKY}"/><circle cx="${f(X(val(FAST)))}" cy="120" r="14" fill="${ROSE}"/>`;
  return `<div class="eq-label">SIX E-VALUES · MIXTURE OF ORDERS 1 AND 3</div>
  <svg viewBox="0 0 380 170" style="width:100%;height:170px" aria-label="Exact entry 55/7 lies below the evidence threshold 10; the fast search's 418/21 lies above it">${p}</svg>
  <div class="eq">418/21 instead of 55/7</div>
  <div class="note">fast search above the threshold of 10, exact entry below</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
