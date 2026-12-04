'use strict';
// Banner for equal-shares-virtual-budget-complexity (DOI 10.5281/zenodo.24836860).
// "This image helps the reader understand" that spending under the Method of Equal Shares is a step function of the
// virtual budget that is not monotone: on the 2022 Lodz-Mileszki ballot (approval utilities, counterfactual) Add-One
// climbs a PLN 619 grid from the real budget, sees PLN 22,900, and stops at its first overspend (step k = 191), while the
// global optimum PLN 252,900 lies further along the same axis (first grid hit k = 331, about 48% extra virtual money).
// Sources: manuscript Section 9 (exact outcome ranges of the total virtual budget, Add-One grid v = 422000 + 619k,
// k = 191 and k = 331, 5.43% and 59.93%), Figure 2 (spending-paths.pdf), examples/mileszki-approval-cells.json.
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

// Manuscript Section 9, approval utilities, ties in source-file order.
const BUDGET = 422000, VOTERS = 619;
const B1 = 41034190900 / 76041;      // sports projects -> + asphalt (overspends)
const B2 = 297389373325 / 474759;    // + asphalt -> + gravel (included in the asphalt range)
const B3 = 58492312150 / 76041;      // + gravel -> all four (overspends)
const RANGES = [[BUDGET, B1, 22900], [B1, B2, 443900], [B2, B3, 252900], [B3, 840000, 673900]];
const K_STOP = 191, K_OPT = 331;
const spendAt = (v) => RANGES.find(([lo, hi]) => (v >= lo && v < hi) || (hi === B2 && v === B2))[2];

function check() {
  const grid = (k) => BUDGET + VOTERS * k;
  for (let k = 0; k < K_STOP; k++) if (spendAt(grid(k)) !== 22900) throw new Error('Add-One sees only PLN 22,900 before k = 191');
  if (spendAt(grid(K_STOP)) !== 443900) throw new Error('first overspend at k = 191');
  if (spendAt(grid(K_OPT)) !== 252900 || spendAt(grid(K_OPT - 1)) === 252900) throw new Error('optimum first on the grid at k = 331');
  if (252900 - 22900 !== 230000) throw new Error('difference is the gravel project');
  if ((22900 / BUDGET * 100).toFixed(2) !== '5.43' || (252900 / BUDGET * 100).toFixed(2) !== '59.93') throw new Error('shares of the budget');
  if (Math.round((B2 / BUDGET - 1) * 100) !== 48) throw new Error('about 48% extra virtual money');
}

const draw = () => {
  check();
  let s = text(40, 82, 'More virtual money,', 30, ink, 'start', 'bold');
  s += text(40, 116, 'less or more spent', 30, ink, 'start', 'bold');
  s += text(40, 158, 'Equal Shares on the 2022', 15, ink);
  s += text(40, 179, 'Łódź–Mileszki ballot, replayed', 15, ink);
  s += text(40, 200, 'counterfactually (approval utilities).', 15, ink);
  s += text(40, 240, 'Spending is not monotone in the', 14, dim);
  s += text(40, 260, 'virtual budget. Choosing the best', 14, dim);
  s += text(40, 280, 'one is NP-hard to approximate in', 14, dim);
  s += text(40, 300, 'general (cost utilities, binary costs).', 14, dim);
  s += `<path d="M40 336h26" stroke="${SKY}" stroke-width="8" stroke-linecap="round"/>`;
  s += text(76, 341, 'feasible outcome', 13.5, SKY, 'start', 'bold');
  s += `<path d="M40 362h26" stroke="${ROSE}" stroke-width="8" stroke-linecap="round" stroke-dasharray="6 5"/>`;
  s += text(76, 367, 'overspends the real budget', 13.5, ROSE, 'start', 'bold');

  // Plot: spending (PLN thousands) against total virtual budget (PLN thousands).
  const x0 = 470, x1 = 1150, yTop = 60, yBot = 320;
  const X = (v) => x0 + (v - 400000) / (840000 - 400000) * (x1 - x0);
  const Y = (c) => yBot - c / 700000 * (yBot - yTop);
  s += `<path d="M${x0} ${yBot}H${x1}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  s += `<path d="M${x0} ${yBot}V${yTop - 6}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  for (const t of [400, 500, 600, 700, 800]) {
    s += `<path d="M${f(X(t * 1000))} ${yBot}v6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(f(X(t * 1000)), yBot + 22, String(t), 12, dim, 'middle');
  }
  s += text(f((x0 + x1) / 2), yBot + 44, 'total virtual budget (PLN thousands)', 12.5, dim, 'middle');
  for (const t of [0, 200, 400, 600]) {
    s += `<path d="M${x0 - 6} ${f(Y(t * 1000))}h6" stroke="${dim}" stroke-width="1.2"/>`;
    s += text(x0 - 10, f(Y(t * 1000) + 4), String(t), 12, dim, 'end');
  }
  s += text(x0 - 10, yTop - 18, 'spent (PLN k)', 12.5, dim, 'start');
  // Real budget line.
  s += `<path d="M${x0} ${f(Y(BUDGET))}H${x1}" stroke="${GOLD}" stroke-width="1.4" stroke-dasharray="3 5" stroke-opacity="0.85"/>`;
  s += text(x1, f(Y(BUDGET) - 8), 'real budget 422', 12.5, GOLD, 'end');
  // Steps.
  for (const [lo, hi, c] of RANGES) {
    const over = c > BUDGET, col = over ? ROSE : SKY;
    s += `<path d="M${f(X(lo))} ${f(Y(c))}H${f(X(hi))}" stroke="${col}" stroke-width="7" stroke-linecap="butt"${over ? ' stroke-dasharray="10 6"' : ''}/>`;
  }
  // Add-One stop and the optimum.
  const vStop = BUDGET + VOTERS * K_STOP;
  s += `<path d="M${f(X(vStop))} ${f(Y(22900) - 10)}V${f(Y(443900) + 10)}" stroke="${ink}" stroke-width="1.4" stroke-opacity="0.7"/>`;
  s += `<circle cx="${f(X(vStop) - 14)}" cy="${f(Y(22900))}" r="7" fill="${SKY}" stroke="${ink}" stroke-width="2"/>`;
  s += text(f(X(BUDGET) + 6), f(Y(22900) - 42), 'Add-One stops here:', 13.5, ink, 'start', 'bold');
  s += text(f(X(BUDGET) + 6), f(Y(22900) - 18), 'PLN 22,900', 18, SKY, 'start', 'bold');
  const vOpt = (B2 + B3) / 2;
  s += `<circle cx="${f(X(B2) + 10)}" cy="${f(Y(252900))}" r="8" fill="${GOLD}" stroke="${ink}" stroke-width="2"/>`;
  s += text(f(X(vOpt)), f(Y(252900) - 40), 'best: PLN 252,900', 18, GOLD, 'middle', 'bold');
  s += text(f(X(vOpt)), f(Y(252900) - 20), 'needs about 48% extra virtual money', 12.5, ink, 'middle');
  return s;
};

const description = 'Banner for a paper on the complexity of choosing a virtual budget in the Method of Equal Shares for participatory budgeting. Headline: More virtual money, less or more spent. Text: Equal Shares on the 2022 Łódź–Mileszki ballot, replayed counterfactually with approval utilities; spending is not monotone in the virtual budget, and choosing the best one is NP-hard to approximate in general (cost utilities, binary costs). The plot shows money spent, in thousands of złoty, as a step function of the total virtual budget from 400 to 840 thousand, with the real budget of 422 thousand as a dashed gold line. Feasible outcomes are solid blue, overspending ones dashed pink: PLN 22,900 from 422,000 to about 539,600; 443,900, overspending, to about 626,400; 252,900 to about 769,200; then 673,900, overspending. The Add-One completion, raising the virtual budget by one złoty per voter at a time, stops at its first overspend with PLN 22,900. The best feasible outcome, PLN 252,900, lies further along the axis and needs about 48% extra virtual money. The city used a different rule.';

const thumbnailHero = () => {
  check();
  const x = 20, w = 340;
  const X = (v) => x + (v - 400000) / (840000 - 400000) * w, Y = (c) => 170 - c / 700000 * 150;
  let p = `<path d="M${x} ${f(Y(BUDGET))}H${x + w}" stroke="${GOLD}" stroke-width="2" stroke-dasharray="4 5"/>`;
  for (const [lo, hi, c] of RANGES) {
    const over = c > BUDGET;
    p += `<path d="M${f(X(lo))} ${f(Y(c))}H${f(X(hi))}" stroke="${over ? ROSE : SKY}" stroke-width="10"${over ? ' stroke-dasharray="12 7"' : ''}/>`;
  }
  return `<div class="eq-label">MILESZKI 2022 · SPENDING VS VIRTUAL BUDGET</div>
  <svg viewBox="0 0 380 190" style="width:100%;height:190px" aria-label="Spending as a step function of the virtual budget: Add-One stops at PLN 22,900; the best virtual budget spends PLN 252,900">${p}</svg>
  <div class="eq">22,900 vs 252,900</div>
  <div class="note">Add-One vs best virtual budget, PLN</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
