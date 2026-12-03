'use strict';
// Banner for n8-supergravity-four-graviton-cut-all-loop (DOI 10.5281/zenodo.24763616).
// "This image helps the reader understand" what is cut and what was proved: the four-graviton amplitude is split into
// two tree amplitudes (legs 1, 2 on the left, 3, 4 on the right) joined by L + 1 on-shell cut lines whose momenta are
// pushed to infinity with t, and the complete cut of maximal (N = 8) supergravity decays one power faster than any
// single integral, t^-5 instead of t^-4, at every loop order; a small table gives the leading powers for the other
// theories. Source: Section 2 of the paper (the balanced cut and the deformation; Theorems 1 and 3), Section 4 (the
// shared supersymmetry translation cancels the double pole) and the Theorem 3 table (t^(3 - nu) for nu <= 6, t^-5 for
// nu = 7, 8; Einstein gravity t^3 in arrangement A and t^4 from three loops in arrangement B); results/run_checks.txt
// (check_arrangements.py) reproduces those powers at two and three loops. The trees and cut lines are a schematic,
// not a computed object; the number of drawn cut lines is illustrative.
// Reference: finite-sample-affine-diversification (one clean diagram carries the explanation; colour, restrained
// labels and spacing do the work).
const ink = '#f4f0e8', dim = '#c9c2cf';
const TREE = '#9fd3ff', CUT = '#f0c987', HI = '#f2a7b5';
const colors = [TREE, CUT, HI];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
const sup = (s, size) => `<tspan baseline-shift="super" font-size="${Math.round(size * 0.68)}">${s}</tspan>`;
const pw = (n, size) => 't' + sup(n < 0 ? '−' + (-n) : String(n), size);

// Source values: Theorem 3 table of the paper (leading power of t; rows nu = 0..6 and 7, 8) and Theorem 1.
const THM3 = {
  nu: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  A: [3, 2, 1, 0, -1, -2, -3, -5, -5], // arrangement A, all L >= 2
  BL2: [3, 2, 1, 0, -1, -2, -3, -5, -5], // arrangement B, L = 2
  BL3: [4, 2, 1, 0, -1, -2, -3, -5, -5] // arrangement B, L >= 3
};
const ONE_INTEGRAL = -4; // each Feynman integral in a basis for the N = 8 integrand (Edison et al., credited in Sec. 1)
const N8 = THM3.A[8];
const EINSTEIN_A = THM3.A[0], EINSTEIN_B = THM3.BL3[0];

function check() {
  for (let k = 0; k <= 6; k++) {
    if (THM3.A[k] !== 3 - THM3.nu[k]) throw new Error('arrangement A must give t^(3-nu) for nu <= 6');
    if (k >= 1 && (THM3.BL2[k] !== THM3.A[k] || THM3.BL3[k] !== THM3.A[k])) throw new Error('arrangement B equals A for nu >= 1');
  }
  if (THM3.A[7] !== -5 || THM3.A[8] !== -5) throw new Error('nu = 7, 8 must give t^-5');
  if (N8 !== ONE_INTEGRAL - 1) throw new Error('the complete N = 8 cut is one power better than one integral');
  if (EINSTEIN_A !== 3 || THM3.BL2[0] !== 3 || EINSTEIN_B !== 4) throw new Error('Einstein gravity: t^3 (A), t^4 from three loops (B)');
}

// Two trees joined by cut lines. Returns SVG markup; `labels` adds the text annotations.
function cutDiagram(cx, cy, scale = 1, labels = true, nLines = 6) {
  const s = scale, gap = 330 * s, rx = 58 * s, ry = 78 * s;
  const xl = cx - gap / 2, xr = cx + gap / 2;
  let o = '';
  // cut lines
  const span = 2 * ry * 0.72;
  for (let k = 0; k < nLines; k++) {
    const y = cy - span / 2 + (span * k) / (nLines - 1);
    const hw = rx * Math.sqrt(1 - ((y - cy) / ry) ** 2);
    o += `<path d="M${f(xl + hw)} ${f(y)}L${f(xr - hw)} ${f(y)}" stroke="${CUT}" stroke-width="${f(3 * s)}" stroke-linecap="round"/>`;
  }
  // dashed vertical stroke marking the cut (all lines on shell)
  o += `<path d="M${f(cx)} ${f(cy - span / 2 - 22 * s)}L${f(cx)} ${f(cy + span / 2 + 22 * s)}" stroke="${HI}" stroke-width="${f(2.5 * s)}" stroke-dasharray="${f(9 * s)} ${f(7 * s)}"/>`;
  // external legs
  const leg = (x1, y1, x2, y2) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${ink}" stroke-width="${f(3 * s)}" stroke-linecap="round"/>`;
  const lx = xl - rx * 0.7, rxp = xr + rx * 0.7, d = 62 * s;
  o += leg(lx, cy - ry * 0.45, lx - d, cy - ry * 0.45 - d * 0.75) + leg(lx, cy + ry * 0.45, lx - d, cy + ry * 0.45 + d * 0.75);
  o += leg(rxp, cy - ry * 0.45, rxp + d, cy - ry * 0.45 - d * 0.75) + leg(rxp, cy + ry * 0.45, rxp + d, cy + ry * 0.45 + d * 0.75);
  // trees
  for (const x of [xl, xr]) {
    o += `<ellipse cx="${f(x)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="#1d2440" fill-opacity="0.85" stroke="${TREE}" stroke-width="${f(3.5 * s)}"/>`;
  }
  if (labels) {
    o += text(f(xl), f(cy + 6), 'tree', 17, TREE, 'middle', 'bold');
    o += text(f(xr), f(cy + 6), 'tree', 17, TREE, 'middle', 'bold');
    o += text(f(lx - d - 12), f(cy - ry * 0.45 - d * 0.75 + 5), '1', 18, ink, 'end', 'bold');
    o += text(f(lx - d - 12), f(cy + ry * 0.45 + d * 0.75 + 5), '2', 18, ink, 'end', 'bold');
    o += text(f(rxp + d + 12), f(cy - ry * 0.45 - d * 0.75 + 5), '3', 18, ink, 'start', 'bold');
    o += text(f(rxp + d + 12), f(cy + ry * 0.45 + d * 0.75 + 5), '4', 18, ink, 'start', 'bold');
    // arrow t -> infinity above the cut lines
    const ay = cy - span / 2 - 34;
    o += `<path d="M${f(cx - 70)} ${f(ay)}L${f(cx + 64)} ${f(ay)}M${f(cx + 56)} ${f(ay - 7)}L${f(cx + 66)} ${f(ay)}L${f(cx + 56)} ${f(ay + 7)}" stroke="${CUT}" stroke-width="2.5" fill="none"/>`;
    o += text(f(cx), f(ay - 12), 't → ∞ on the cut lines', 15, CUT, 'middle', 'bold');
    // bracket below
    const by = cy + span / 2 + 34;
    o += `<path d="M${f(cx - 110)} ${f(by - 8)}L${f(cx - 110)} ${f(by)}L${f(cx + 110)} ${f(by)}L${f(cx + 110)} ${f(by - 8)}" stroke="${dim}" stroke-width="2" fill="none"/>`;
    o += text(f(cx), f(by + 22), 'L + 1 cut lines (schematic)', 14, dim, 'middle');
  }
  return o;
}

const draw = () => {
  check();
  let s = text(48, 72, 'Every loop, not just seven:', 30, ink, 'start', 'bold');
  s += text(48, 110, 'maximal supergravity cuts fall as ' + pw(N8, 30), 30, HI, 'start', 'bold');
  s += text(48, 140, 'A shared supersymmetry cancels the double pole.', 16, dim);
  // main element: the cut
  s += cutDiagram(380, 262, 1, true, 6);
  // secondary element: leading-power table (Theorem 3)
  const x0 = 790, x1 = 1150;
  s += text(x0, 150, 'Leading power of t', 15, dim, 'start', 'bold');
  const rows = [
    ['one integral', pw(ONE_INTEGRAL, 22), ink, false],
    ['N = 8 cut, every loop', pw(N8, 22), HI, true],
    ['ν ≤ 6 supersymmetries', 't' + sup('3−ν', 22), ink, false],
    ['Einstein gravity', pw(EINSTEIN_A, 22) + ' or ' + pw(EINSTEIN_B, 22), ink, false]
  ];
  rows.forEach(([lab, val, c, hl], i) => {
    const y = 196 + i * 44;
    if (hl) s += `<rect x="${x0 - 12}" y="${y - 28}" width="${x1 - x0 + 24}" height="40" rx="8" fill="${HI}" fill-opacity="0.14" stroke="${HI}" stroke-opacity="0.6"/>`;
    s += text(x0, y, lab, 17, hl ? HI : ink, 'start', hl ? 'bold' : 'normal');
    s += text(x1, y, val, 22, c, 'end', 'bold');
    if (i < rows.length - 1 && !hl && !rows[i + 1][3]) s += `<path d="M${x0} ${y + 16}L${x1} ${y + 16}" stroke="${dim}" stroke-opacity="0.35"/>`;
  });
  s += text(x0, 352, 'Einstein gravity: t³ with equal helicities on each side,', 13, dim);
  s += text(x0, 369, 't⁴ from three loops with one of each.', 13, dim);
  return s;
};

const description = 'Banner for a paper on four-graviton cuts in maximal (N = 8) supergravity. Headline: Every loop, not just seven: maximal supergravity cuts fall as t to the power −5. Subline: A shared supersymmetry cancels the double pole. On the left, a schematic of the cut: two oval tree amplitudes labelled tree, the left one carrying external legs 1 and 2 and the right one legs 3 and 4, joined by parallel cut lines crossed by a dashed line marking the cut, with a bracket labelled L + 1 cut lines (schematic) and an arrow labelled t → ∞ on the cut lines. On the right, a table of leading powers of t (Theorem 3 of the paper): one integral t^−4; N = 8 cut, every loop t^−5 (highlighted); ν ≤ 6 supersymmetries t^(3−ν); Einstein gravity t^3 or t^4, with a note that Einstein gravity gives t^3 with equal helicities on each side and t^4 from three loops with one helicity of each kind on each side.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TWO TREES, L + 1 CUT LINES, t → ∞</div>
  <svg viewBox="110 160 540 210" style="width:100%;height:200px" aria-label="Two tree amplitudes joined by cut lines, legs 1 and 2 on the left and 3 and 4 on the right">${cutDiagram(380, 265, 1, false, 6)}</svg>
  <div class="eq">t<sup>−4</sup> → <span class="hl">t<sup>−5</sup></span></div>
  <div class="note">the complete N = 8 cut, at every loop order</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
