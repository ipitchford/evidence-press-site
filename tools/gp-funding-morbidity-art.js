'use strict';
// Banner for gp-funding-index-morbidity-robust-tests (DOI 10.5281/zenodo.24833184).
// "This image helps the reader understand" that the six published percentages are a rescaled transform of robust test
// statistics, and that recorded morbidity ranks at opposite ends depending on the question asked: its gain when added
// after the other five groups is at most 1.44 points of R² (published slope and SD), yet alone it explains 43-46% of the
// variation in public 2016/17 data, and in a public five-group refit it is last when entered last but takes 27-30% of the
// explained variation when gains are averaged over all orders of entry.
// Sources: manuscript Table 2 (published shares 19/11/15/18/19/19 and the bound 1.44), Section 3 (morbidity alone
// 45.9/45.0/43.6/42.8%, certificates/public-refit.txt), Section 4 and Table 4 (last 0.30-0.65 points; shares 27-30%).
// Reference: finite-sample-affine-diversification (contrasting conclusions carry the explanation).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Supplement Table A4.1 as printed, in the study's order of rank (manuscript Section 2 and Table 2).
const SHARES = [['Age 65+', 19], ['Deprivation', 19], ['Health authority', 19], ['Rurality', 18], ['Staff costs', 15], ['Morbidity', 11]];
const RAW = [0.995, 0.557, 0.774, 0.961, 0.988, 1.000]; // age, morbidity, staff costs, rurality, deprivation, HA
const LAST_CAP = 1.44;              // points of R², morbidity added last (Table 2)
const ALONE = [42.8, 45.9];         // % of variation, morbidity alone, whole public frames (Section 3)
const REFIT_LAST = [0.30, 0.65];    // points, public refit, morbidity entered last (Table 4)
const REFIT_SHARE = [27, 30];       // % of explained variation, average over orders (Table 4)

function check() {
  const sum = RAW.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 5.275) > 5e-4) throw new Error('raw values sum to 5.275 (Section 2)');
  const pct = RAW.map((v) => Math.round(100 * v / sum));
  const printed = [19, 11, 15, 18, 19, 19];
  if (pct.join() !== printed.join()) throw new Error('normalised raw values reproduce the printed shares');
  if (RAW.filter((v) => v > 0.7695).length !== 5) throw new Error('five raw values exceed .7695');
  if (SHARES.reduce((a, [, p]) => a + p, 0) !== 101) throw new Error('printed shares total 101 after rounding');
  if (!(LAST_CAP < REFIT_SHARE[0] && LAST_CAP < ALONE[0])) throw new Error('ordering of displayed values');
  if (!(REFIT_LAST[1] < LAST_CAP)) throw new Error('refit last-entered gain is under the published-data cap');
}

const draw = () => {
  check();
  let s = text(40, 86, 'Last or first?', 34, ink, 'start', 'bold');
  s += text(40, 124, 'Recorded morbidity in the', 15, ink);
  s += text(40, 145, 'English GP funding index', 15, ink);
  s += text(40, 186, 'The same public data rank it at', 14, dim);
  s += text(40, 206, 'opposite ends under two standard', 14, dim);
  s += text(40, 226, 'rules for sharing out explained', 14, dim);
  s += text(40, 246, 'variation.', 14, dim);
  s += `<path d="M40 286h26" stroke="${ROSE}" stroke-width="8" stroke-linecap="round"/>`;
  s += text(76, 291, 'morbidity', 13.5, ROSE, 'start', 'bold');
  s += `<path d="M40 312h26" stroke="${SKY}" stroke-width="8" stroke-linecap="round"/>`;
  s += text(76, 317, 'other groups', 13.5, SKY, 'start', 'bold');

  // Panel 1: the six published percentages (rescaled transform of robust t and F statistics).
  const x1 = 400, y1 = 80, barW = 190, rowH = 36;
  s += text(x1, y1 - 24, 'Published percentages', 18, ink, 'start', 'bold');
  s += text(x1, y1 - 5, 'normalised t²/(t²+13) of robust tests', 13, dim);
  SHARES.forEach(([name, p], i) => {
    const yy = y1 + 26 + i * rowH, morb = name === 'Morbidity';
    const c = morb ? ROSE : SKY;
    s += text(f(x1 + 118), f(yy + 5), name, 13.5, morb ? ROSE : ink, 'end', morb ? 'bold' : 'normal');
    s += `<path d="M${f(x1 + 130)} ${f(yy)}H${f(x1 + 130 + barW * p / 20)}" stroke="${c}" stroke-width="14" stroke-linecap="butt" stroke-opacity="0.92"/>`;
    s += text(f(x1 + 140 + barW * p / 20), f(yy + 5), `${p}%`, 13.5, morb ? ROSE : ink, 'start', morb ? 'bold' : 'normal');
  });
  s += text(x1, 330, 'Five of the six raw values exceed', 12.5, dim);
  s += text(x1, 348, 'the model R² of .769.', 12.5, dim);

  // Panel 2: morbidity under three questions, on a common axis of percentage points of variance.
  const x2 = 790, w2 = 330, y2 = 80, X = (v) => x2 + v / 50 * w2;
  s += text(x2, y2 - 24, 'Morbidity, three questions', 18, ink, 'start', 'bold');
  s += text(x2, y2 - 5, 'points of the variance of the index', 13, dim);
  const rows = [
    ['Added after the other five', 'at most 1.44 (published summaries)', [0, LAST_CAP], GOLD],
    ['Public refit, entered last', '0.30–0.65: last of five groups', REFIT_LAST, ROSE],
    ['On its own, public 2016/17', '43–46% of the variation', ALONE, ROSE],
  ];
  rows.forEach(([head, note, [lo, hi], c], i) => {
    const yy = y2 + 24 + i * 66;
    s += text(x2, f(yy - 8), head, 13.5, ink, 'start', 'bold');
    s += `<path d="M${f(x2)} ${f(yy + 8)}H${f(x2 + w2)}" stroke="${dim}" stroke-opacity="0.25" stroke-width="12"/>`;
    // Solid up to the lower end of the reported range, lighter across the range itself.
    if (lo > 0) s += `<path d="M${f(x2)} ${f(yy + 8)}H${f(X(lo))}" stroke="${c}" stroke-width="12"/>`;
    s += `<path d="M${f(X(lo))} ${f(yy + 8)}H${f(Math.max(X(hi), X(lo) + 3))}" stroke="${c}" stroke-width="12" stroke-opacity="${lo > 0 ? 0.55 : 1}"/>`;
    s += text(f(x2), f(yy + 30), note, 12.5, c === GOLD ? GOLD : dim);
  });
  const axisY = y2 + 206;
  s += `<path d="M${f(x2)} ${f(axisY)}H${f(x2 + w2)}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  for (const t of [0, 10, 20, 30, 40, 50]) {
    s += `<path d="M${f(X(t))} ${f(axisY)}v6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(f(X(t)), f(axisY + 21), String(t), 12, dim, 'middle');
  }
  s += text(x2, 346, 'Averaged over all orders of entry, the refit gives', 12.5, ink);
  s += text(x2, 364, 'morbidity 27–30% of explained variation: first or second.', 12.5, GOLD, 'start', 'bold');
  return s;
};

const description = 'Banner for a paper on what the published relative-importance table of a 2026 BMJ Open study says about recorded morbidity in the English GP funding index. Headline: Last or first? Text: recorded morbidity in the English GP funding index; the same public data rank it at opposite ends under two standard rules for sharing out explained variation. The middle panel shows the six published percentages as horizontal bars: age 65 and over 19%, deprivation 19%, health authority 19%, rurality 18%, staff costs 15% and morbidity 11% in pink. They are normalised values of t squared over t squared plus 13 applied to cluster-robust test statistics, and five of the six raw values exceed the model R squared of .769. The right panel shows morbidity under three questions on a common axis from 0 to 50 points of the variance of the index: added after the other five groups, at most 1.44 points from the published summaries (gold); in a public 2016/17 five-group refit entered last, 0.30 to 0.65 points, the last of five groups; on its own in public 2016/17 data, 43 to 46% of the variation. A closing line notes that, averaged over all orders of entry, the refit gives morbidity 27 to 30% of the explained variation, first or second. Public frames are not the study cohort and the refit omits the Market Forces Factor.';

const thumbnailHero = () => {
  check();
  const x = 20, w = 340, X = (v) => x + v / 50 * w;
  let p = '';
  const bars = [[LAST_CAP, GOLD], [ALONE[1], ROSE]];
  bars.forEach(([hi, c], i) => {
    const y = 50 + i * 80;
    p += `<path d="M${f(x)} ${y}H${f(x + w)}" stroke="#ffffff" stroke-opacity="0.16" stroke-width="26"/>`;
    p += `<path d="M${f(X(0))} ${y}H${f(Math.max(X(hi), X(0) + 6))}" stroke="${c}" stroke-width="26"/>`;
  });
  return `<div class="eq-label">MORBIDITY · ADDED LAST VS ALONE</div>
  <svg viewBox="0 0 380 190" style="width:100%;height:190px" aria-label="Morbidity: at most 1.44 points of variance when added last; 43-46% of the variation alone">${p}</svg>
  <div class="eq">≤ 1.44 vs 43–46%</div>
  <div class="note">added last vs alone, points of variance</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
