'use strict';
// Banner for shifted-cyclotomic-quotient-counterexamples (DOI 10.5281/zenodo.24723263).
// Source: Example 3.2 and Lemma 2.1 of the paper. The quotient
// (1 - q^25)(1 - q^36)(1 - q^40)(1 - q^42) / ((1 - q^3)(1 - q^14)(1 - q^18)(1 - q^20)), shift 22, is a polynomial of
// degree 88 whose coefficient of q^25 is -1, because 25 is not a sum of 3, 14, 18 and 20 (a gap of the semigroup they
// generate). The reachable set below is computed exactly here, not copied.
const ink = '#f3efe6', muted = '#cfc8ba', dim = '#aaa293';
const colors = ['#93c8d9', '#f2b46b'];
const SANS = 'Arial,Helvetica,sans-serif';
const COINS = [3, 14, 18, 20];
const MAX = 45, GAP = 25;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

function reachable(max = MAX) {
  const ok = Array(max + 1).fill(false);
  ok[0] = true;
  for (let v = 1; v <= max; v++) ok[v] = COINS.some(c => v >= c && ok[v - c]);
  return ok;
}

function draw(a = colors[0], b = colors[1]) {
  const ok = reachable();
  if (ok[GAP] || !ok[26] || !ok[28]) throw new Error('semigroup computation wrong');
  const X0 = 94, STEP = 22, CELL = 17, LY = 214;
  const cx = v => X0 + v * STEP + CELL / 2;
  let s = '';
  s += text(48, 52, 'Degree 88: the first counterexample', 30, ink, 'start', 'bold');
  s += text(48, 80, 'Gatzweiler–Krattenthaler Conjecture 4 fails at shift m = 22', 15.5, dim);

  // the fraction, numerator factor (1 - q^25) tinted
  const FX = 650;
  s += `<text class="og-hide" x="${FX}" y="62" fill="${ink}" font-family="${SANS}" font-size="23"><tspan fill="${b}" font-weight="bold">(1 − q²⁵)</tspan>(1 − q³⁶)(1 − q⁴⁰)(1 − q⁴²)</text>`;
  s += `<path d="M${FX} 74 L${FX + 372} 74" stroke="${ink}" stroke-width="1.8"/>`;
  s += text(FX + 10, 100, '(1 − q³)(1 − q¹⁴)(1 − q¹⁸)(1 − q²⁰)', 23, ink);
  // arrow from the tinted factor to the cell at 25
  const gx = cx(GAP);
  s += `<path d="M${FX - 6} 54 C ${FX - 70} 60, ${gx - 40} 150, ${gx} ${LY - 6}" stroke="${b}" stroke-width="2" fill="none"/>`;
  s += `<path d="M${gx - 6} ${LY - 15} L${gx} ${LY - 5} L${gx + 7} ${LY - 13}" stroke="${b}" stroke-width="2" fill="none"/>`;

  // number line of sums of 3, 14, 18, 20
  for (let v = 0; v <= MAX; v++) {
    const x = X0 + v * STEP;
    if (v === GAP) s += `<rect x="${x - 2}" y="${LY - 2}" width="${CELL + 4}" height="${CELL + 4}" rx="3" fill="${b}"/>`;
    else if (ok[v]) s += `<rect x="${x}" y="${LY}" width="${CELL}" height="${CELL}" rx="2" fill="${a}"/>`;
    else s += `<rect x="${x + 0.75}" y="${LY + 0.75}" width="${CELL - 1.5}" height="${CELL - 1.5}" rx="2" fill="none" stroke="${muted}" stroke-width="1.5"/>`;
  }
  for (const v of [0, 10, 30, 40, 45]) s += text(cx(v), LY + 40, String(v), 13.5, dim, 'middle');
  for (const v of COINS) s += text(cx(v), LY + 40, String(v), 15, a, 'middle', 'bold');
  s += text(cx(GAP), LY + 40, '25', 16, b, 'middle', 'bold');
  s += text(cx(GAP), LY + 66, 'not a sum of 3, 14, 18, 20,', 15.5, ink, 'middle', 'bold');
  s += text(cx(GAP), LY + 87, 'so the coefficient of q²⁵ is −1', 15.5, b, 'middle', 'bold');

  // legend
  s += `<rect x="94" y="${LY + 120}" width="14" height="14" rx="2" fill="${a}"/>`;
  s += text(116, LY + 132, 'a sum of 3, 14, 18, 20', 13.5, muted);
  s += `<rect x="290.75" y="${LY + 120.75}" width="12.5" height="12.5" rx="2" fill="none" stroke="${muted}" stroke-width="1.5"/>`;
  s += text(312, LY + 132, 'a gap', 13.5, muted);
  s += text(1150, 388, 'Coefficient sum 100 · no linear threshold restores positivity: shifts of order n^(3/2)', 12.5, muted, 'end');
  return s;
}

const description = 'Banner for a paper refuting a positivity conjecture of Gatzweiler and Krattenthaler for shifted cyclotomic quotients. Headline: degree 88, the first counterexample; the conjecture fails at shift m = 22. At the top right the quotient (1 − q^25)(1 − q^36)(1 − q^40)(1 − q^42) over (1 − q^3)(1 − q^14)(1 − q^18)(1 − q^20) is set as a fraction, with the factor (1 − q^25) in a warm highlight colour. An arrow runs from that factor to a number line of cells from 0 to 45. Cells that are sums of 3, 14, 18 and 20 are filled in a cool colour; the others are empty outlines (gaps). The cell at 25 is highlighted: 25 is not a sum of 3, 14, 18 and 20, so nothing positive can cancel the −1 there and the coefficient of q^25 is −1. The four bottom degrees 3, 14, 18 and 20 are labelled under the line. Footer: coefficient sum 100; no linear threshold restores positivity, since there are counterexamples with shifts of order n^(3/2).';

const thumbnailHero = () => {
  const ok = reachable(30);
  let cells = '';
  for (let v = 0; v <= 30; v++) {
    const x = 6 + v * 13.6;
    if (v === GAP) cells += `<rect x="${x - 1.5}" y="38" width="14" height="14" rx="2" fill="#f2b46b"/>`;
    else if (ok[v]) cells += `<rect x="${x}" y="39.5" width="11" height="11" rx="2" fill="currentColor"/>`;
    else cells += `<rect x="${x + 0.75}" y="40.25" width="9.5" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"/>`;
  }
  return `<div class="eq-label">SUMS OF 3, 14, 18, 20</div>
  <svg viewBox="0 0 430 90" style="width:100%;height:90px" aria-label="Number line of sums of 3, 14, 18 and 20 with the gap at 25 highlighted">
    ${cells}
    <text x="${6 + GAP * 13.6 + 5.5}" y="76" fill="#f2b46b" font-family="Arial,Helvetica,sans-serif" font-size="16" font-weight="bold" text-anchor="middle">25</text>
  </svg>
  <div class="eq">[q<sup>25</sup>] = <span class="hl">−1</span></div>
  <div class="note">nothing positive can cancel the −1 at q<sup>25</sup></div>
  <div class="eq-foot">degree 88 · shift 22</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, reachable };
