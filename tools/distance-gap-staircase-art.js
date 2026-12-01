'use strict';
// Banner for normalised-distance-laplacian-arithmetic-gap (DOI 10.5281/zenodo.24724037).
// Source: Corollary 4.3 and Table 1 of the paper. STEPS are results/constants.json of the release archive,
// key least_prime_factor_infimum (infimum_gap, rounded to 4 decimals for labels), plus P0 = 2 (2/3, Table 1);
// LIMIT is constants.json one_minus_c (0.78276637178877834259). Nothing is invented.
const STEPS = [[2, 2 / 3, '2/3'], [3, 0.75, '3/4'], [5, 0.7753020396], [7, 0.7753020396], [11, 0.7804164318],
  [13, 0.7818983748], [17, 0.7818983748], [19, 0.7825233011], [23, 0.7825233011], [29, 0.7825233011], [31, 0.7825233011]];
const LIMIT = 0.78276637178877834259;
const LABELLED = new Set([2, 3, 5, 7, 11, 13, 17, 19, 31]);
const ink = '#f3efe6', muted = '#cfc8ba', dim = '#aaa293';
const colors = ['#93c8d9', '#f2b46b'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

function check() {
  if (STEPS.length !== 11 || STEPS.some((s, i) => i && s[1] < STEPS[i - 1][1]) || STEPS.at(-1)[1] >= LIMIT)
    throw new Error('Table 1 data changed');
}
// Broken vertical scale: the two low steps sit below a marked break; the cluster near the limit is zoomed.
const ZLO = 0.7745, ZHI = 0.7832;
function yOf(v) {
  if (v < 0.7) return 350;
  if (v < 0.76) return 326;
  return 300 - ((v - ZLO) / (ZHI - ZLO)) * 160;
}
const val = s => s[2] || s[1].toFixed(4);

function draw(a = colors[0], b = colors[1]) {
  check();
  const X0 = 100, SLOT = 78, xs = i => X0 + i * SLOT, XEND = xs(STEPS.length) + 20, AXIS = 366;
  let s = '';
  s += text(48, 46, 'Avoiding small primes: the gap tends to 0.7828, not 1', 29, ink, 'start', 'bold');
  s += text(48, 72, 'Smallest distance-walk gap on abelian Cayley graphs whose size has no prime factor below the threshold', 15, dim);

  // ceiling at 1, separated by a break
  s += `<path d="M${X0} 100 H${XEND}" stroke="${muted}" stroke-width="1.6" stroke-dasharray="2 6" opacity="0.9"/>`;
  s += text(X0 + 4, 93, 'gap 1: never reached by excluding primes', 14.5, muted);
  const brk = y => `<path d="M${X0 - 30} ${y + 4} l10 -8 M${X0 - 24} ${y + 9} l10 -8" stroke="${dim}" stroke-width="1.6"/>`;
  s += `<path d="M${X0 - 20} 100 V${AXIS}" stroke="${dim}" stroke-width="1.2" opacity="0.7"/>`;
  s += brk(118) + brk(312);
  s += text(X0 - 26, 104, '1', 13, dim, 'end');

  // limit line
  const yl = yOf(LIMIT);
  s += `<path d="M${X0} ${yl.toFixed(1)} H${XEND}" stroke="${b}" stroke-width="2.4" stroke-dasharray="9 6"/>`;
  s += text(XEND, yl - 10, 'limit 0.7828', 17, b, 'end', 'bold');

  // staircase
  let d = '';
  STEPS.forEach((p, i) => {
    const y = yOf(p[1]).toFixed(1);
    d += (i ? ` V${y}` : `M${xs(i)} ${y}`) + ` H${xs(i + 1)}`;
  });
  s += `<path d="${d}" stroke="${a}" stroke-width="3.2" fill="none" stroke-linejoin="round"/>`;
  STEPS.forEach((p, i) => {
    if (i && STEPS[i - 1][1] === p[1]) return;
    const x = xs(i), y = yOf(p[1]);
    s += `<circle cx="${x}" cy="${y.toFixed(1)}" r="4" fill="${a}"/>`;
    const below = p[1] > 0.78;
    s += text(x + 6, below ? y + 22 : y - 9, val(p), 14.5, a, 'start', 'bold');
  });

  // axis
  s += `<path d="M${X0} ${AXIS} H${XEND}" stroke="${muted}" stroke-width="1.6"/>`;
  STEPS.forEach((p, i) => {
    s += `<path d="M${xs(i)} ${AXIS} v6" stroke="${muted}" stroke-width="1.4"/>`;
    if (LABELLED.has(p[0])) s += text(xs(i), AXIS + 22, String(p[0]), 14, dim, 'middle');
  });
  s += text(XEND, AXIS + 22, '→ ∞', 14, dim, 'end');
  s += text((xs(8) + xs(9)) / 2, AXIS + 22, 'prime threshold', 13, muted, 'middle');
  return s;
}

const description = 'Banner for a paper on the normalised distance Laplacian of Cayley graphs on finite abelian groups. Headline: avoiding small primes, the gap tends to 0.7828, not 1. A staircase, plotted from Table 1 of the paper, shows the smallest possible gap as the prime threshold rises: 2/3 at threshold 2, 3/4 at 3, 0.7753 at 5 and 7, 0.7804 at 11, 0.7819 at 13 and 17, and 0.7825 from 19 to 31. A dashed line marks the limit 0.7828, which the staircase approaches from below; a dotted ceiling at 1, above a marked axis break, is labelled: gap 1, never reached by excluding primes.';

const thumbnailHero = () => {
  check();
  const X0 = 10, SL = 36, sx = i => X0 + i * SL, sy = v => (v < 0.7 ? 86 : v < 0.76 ? 74 : 62 - ((v - ZLO) / (ZHI - ZLO)) * 44);
  let d = '';
  STEPS.forEach((p, i) => { d += (i ? ` V${sy(p[1]).toFixed(1)}` : `M${sx(i)} ${sy(p[1]).toFixed(1)}`) + ` H${sx(i + 1)}`; });
  const yl = sy(LIMIT).toFixed(1);
  return `<div class="eq-label">SMALLEST GAP AGAINST THE PRIME THRESHOLD</div>
  <svg viewBox="0 0 430 100" style="width:100%;height:100px" aria-label="Staircase of the smallest gap rising towards the limit 0.7828, well below 1">
    <path d="M${X0} 6 H420" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 5" opacity=".7"/>
    <path d="M${X0} ${yl} H420" stroke="#f2b46b" stroke-width="2" stroke-dasharray="7 5"/>
    <path d="${d}" stroke="currentColor" stroke-width="3" fill="none"/>
    <text x="420" y="${+yl + 16}" fill="#f2b46b" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="bold" text-anchor="end">0.7828</text>
  </svg>
  <div class="eq">gap → <span class="hl">0.7828</span>, not 1</div>
  <div class="note">exact for every prime threshold; prime circulants reach the limit</div>
  <div class="eq-foot">1 − c, c = 1/√(1 + v²), tan v = v</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
