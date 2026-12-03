'use strict';
// Banner for win-ratio-four-curve-bounds (DOI 10.5281/zenodo.24788083).
// "This image helps the reader understand" that the same four survival curves allow a whole interval of win ratios,
// and that whether the interval clears one decides whether the curves alone settle the direction: the colon cancer
// ranges lie above one at every horizon, the HF-ACTION ranges straddle one at three and four years.
// Source: manuscript Theorem 1, Table 1 (sharp bounds from the four rebuilt Kaplan-Meier curves) and Figure 1;
// certificates/results.csv (raw_km rows) in the archive, values rounded to three decimals as in Table 1.
// Worked example: Section 2, four patients per arm, range [7/3, 4] (code/toy_example.py).
// Reference: finite-sample-affine-diversification (an uncertainty region and contrasting conclusions carry the explanation).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Table 1 sharp bounds (lower, upper) at the published horizons (years).
const COLON = [[1, 1.576, 1.721], [2, 1.355, 1.543], [4, 1.491, 1.552], [7, 1.470, 1.478]];
const HF = [[1, 1.173, 1.399], [2, 1.066, 1.747], [3, 0.922, 1.906], [4, 0.874, 2.010]];

function check() {
  for (const [, lo, hi] of COLON.concat(HF)) if (!(lo > 0 && lo < hi)) throw new Error('bad interval');
  const above = (r) => r[1] > 1;
  if (!COLON.every(above)) throw new Error('every colon range lies above one (Table 1)');
  if (!(above(HF[0]) && above(HF[1]) && !above(HF[2]) && !above(HF[3]))) throw new Error('HF-ACTION: above one at 1 and 2 years only');
  if (Math.abs(7 / 3 - 2.3333) > 1e-4) throw new Error('worked example');
}

// Log-scale ratio axis.
const R0 = 0.8, R1 = 2.2;
const axis = (x, w) => (r) => x + (Math.log(r) - Math.log(R0)) / (Math.log(R1) - Math.log(R0)) * w;

function study(x, y, w, rows, name, sub, color) {
  const X = axis(x, w), rowH = 34;
  let s = text(f(x), f(y - 30), name, 18, ink, 'start', 'bold');
  s += text(f(x), f(y - 11), sub, 13, dim);
  const bottom = y + rows.length * rowH + 4;
  // Reference line at a ratio of one.
  s += `<path d="M${f(X(1))} ${f(y - 2)}V${f(bottom)}" stroke="${ink}" stroke-opacity="0.75" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  rows.forEach(([yr, lo, hi], i) => {
    const yy = y + 18 + i * rowH;
    const clears = lo > 1;
    const c = clears ? color : ROSE;
    s += text(f(x - 12), f(yy + 5), `${yr} y`, 13, dim, 'end');
    s += `<path d="M${f(X(lo))} ${f(yy)}H${f(X(hi))}" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-opacity="0.95"/>`;
    s += text(f(X(hi) + 12), f(yy + 5), `${lo.toFixed(3)}–${hi.toFixed(3)}`, 12.5, clears ? ink : ROSE);
  });
  s += `<path d="M${f(x)} ${f(bottom)}H${f(x + w)}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  for (const t of [1, 1.5, 2]) {
    s += `<path d="M${f(X(t))} ${f(bottom)}v6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(f(X(t)), f(bottom + 21), String(t), 13, dim, 'middle');
  }
  s += text(f(x + w / 2), f(bottom + 42), 'win ratio (log scale)', 13, dim, 'middle');
  return s;
}

const draw = () => {
  check();
  let s = text(40, 88, 'Four curves,', 32, ink, 'start', 'bold');
  s += text(40, 126, 'one range', 32, GOLD, 'start', 'bold');
  s += text(40, 170, 'Overall and event-free survival for', 14, ink);
  s += text(40, 190, 'each arm fix the death comparison, not', 14, ink);
  s += text(40, 210, 'the linkage of events to later deaths.', 14, ink);
  s += text(40, 230, 'Every linkage gives a win ratio in a', 14, ink);
  s += text(40, 250, 'sharp range (Theorem 1).', 14, ink);
  s += `<path d="M40 284h26" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>`;
  s += text(76, 289, 'range above one: direction settled', 13.5, GOLD, 'start', 'bold');
  s += `<path d="M40 310h26" stroke="${ROSE}" stroke-width="8" stroke-linecap="round"/>`;
  s += text(76, 315, 'range straddles one: not settled', 13.5, ROSE, 'start', 'bold');
  s += text(40, 360, 'Four patients per arm: range [7/3, 4].', 12.5, dim);

  s += study(452, 104, 260, COLON, 'Colon cancer', 'levamisole + fluorouracil vs observation', GOLD);
  s += study(826, 104, 260, HF, 'HF-ACTION subgroup', 'exercise training vs usual care', GOLD);
  s += text(1160, 372, 'Plug-in sharp ranges from rebuilt curves (Table 1).', 12.5, dim, 'end');
  return s;
};

const description = 'Banner for a paper on what two survival curves per trial arm determine about a win ratio. Headline: Four curves, one range. Text: overall and event-free survival for each arm fix the death comparison but not the linkage of nonfatal events to later deaths; every linkage gives a win ratio in a sharp range (Theorem 1). A key shows gold bars for ranges above one, where the direction is settled, and pink bars for ranges that straddle one. Two panels plot the ranges as horizontal bars on a logarithmic win-ratio axis with a dashed line at one. Colon cancer, levamisole plus fluorouracil against observation: 1.576 to 1.721 at 1 year, 1.355 to 1.543 at 2 years, 1.491 to 1.552 at 4 years and 1.470 to 1.478 at 7 years, all gold. HF-ACTION subgroup, exercise training against usual care: 1.173 to 1.399 at 1 year and 1.066 to 1.747 at 2 years in gold; 0.922 to 1.906 at 3 years and 0.874 to 2.010 at 4 years in pink, crossing the line at one. Notes: four patients per arm already give the range 7/3 to 4; the ranges are plug-in sharp ranges from rebuilt curves, as in Table 1 of the paper.';

const thumbnailHero = () => {
  check();
  const x = 30, w = 320, X = axis(x, w);
  let p = `<path d="M${f(X(1))} 8V196" stroke="${ink}" stroke-opacity="0.8" stroke-width="2" stroke-dasharray="5 5"/>`;
  COLON.concat(HF).forEach(([, lo, hi], i) => {
    const y = 18 + i * 22 + (i >= 4 ? 12 : 0);
    p += `<path d="M${f(X(lo))} ${y}H${f(X(hi))}" stroke="${lo > 1 ? GOLD : ROSE}" stroke-width="10" stroke-linecap="round"/>`;
  });
  return `<div class="eq-label">COLON · HF-ACTION · SHARP RANGES</div>
  <svg viewBox="0 0 380 210" style="width:100%;height:200px" aria-label="Win-ratio ranges for two trials: all colon ranges above one; two HF-ACTION ranges straddle one">${p}</svg>
  <div class="eq">1.470–1.478</div>
  <div class="note">colon win ratio at 7 years, from four curves alone</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
