'use strict';
// Banner for tree-independence-polynomial-antichains (DOI 10.5281/zenodo.24730850).
// Source: Theorem 1 (2^m pairwise incomparable subcubic trees whose independence polynomials share one value at
// alpha ~ -0.1329 with pairwise distinct derivatives) and Proposition 10 (one evaluation point on each side of alpha
// ranks the family in opposite orders). Schematic: the curves are not to scale and carry no numerical y-axis.
const ink = '#f4f0e8', dim = '#b3ab9c';
const colors = ['#8fd3c2', '#e3a0c8', '#f0c987'];
const CURVE_COLORS = ['#8fd3c2', '#9fb8ec', '#f0c987', '#e3a0c8', '#f19c84'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

// Schematic slopes at the common point (pairwise distinct, as Theorem 1 requires) and a shared mild curvature.
const SLOPES = [-1.0, -0.5, 0.0, 0.5, 1.0];
function check() {
  const s = new Set(SLOPES);
  if (s.size !== SLOPES.length) throw new Error('slopes must be pairwise distinct');
}

// Plot over u in [-1, 1] (u = 0 is the crossing point alpha); value v = slope*u + 0.25*u^2.
function plot(X, Y, w, h, cols, small = false) {
  const px = (u) => X + (u + 1) / 2 * w, py = (v) => Y + h / 2 - v * h * 0.4;
  const uL = -0.72, uR = 0.72;
  let s = `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${ink}" fill-opacity="0.05" stroke="${ink}" stroke-opacity="0.45"/>`;
  for (const u of [uL, uR]) s += `<path d="M${px(u).toFixed(1)} ${Y}V${Y + h}" stroke="${ink}" stroke-opacity="0.55" stroke-width="${small ? 1.5 : 2}" stroke-dasharray="${small ? '4 3' : '6 5'}"/>`;
  SLOPES.forEach((k, i) => {
    const pts = [];
    for (let j = 0; j <= 40; j++) { const u = -1 + j / 20; pts.push(`${px(u).toFixed(1)} ${py(k * u + 0.25 * u * u).toFixed(1)}`); }
    s += `<path d="M${pts.join('L')}" fill="none" stroke="${cols[i]}" stroke-width="${small ? 3 : 4}" stroke-linecap="round"/>`;
  });
  for (const u of [uL, uR]) SLOPES.forEach((k, i) => {
    s += `<circle cx="${px(u).toFixed(1)}" cy="${py(k * u + 0.25 * u * u).toFixed(1)}" r="${small ? 4 : 6}" fill="${cols[i]}" stroke="#1d1a16" stroke-width="1.5"/>`;
  });
  s += `<circle cx="${px(0)}" cy="${py(0)}" r="${small ? 6 : 9}" fill="${ink}" stroke="#1d1a16" stroke-width="2"/>`;
  return { s, px, py, uL, uR };
}

const draw = () => {
  check();
  let s = text(48, 72, '2<tspan baseline-shift="super" font-size="24">m</tspan> trees that', 36, ink, 'start', 'bold');
  s += text(48, 116, 'cannot be ranked', 36, ink, 'start', 'bold');
  s += text(48, 166, 'Every pair of their independence', 17, dim);
  s += text(48, 190, 'polynomials crosses at one point,', 17, dim);
  s += text(48, 214, 'so the order on the left is', 17, dim);
  s += text(48, 238, 'reversed on the right.', 17, dim);
  s += text(48, 286, 'Before: one incomparable pair at 8 nodes.', 17, ink);
  s += text(48, 314, 'Now: exponentially many at every size from 20.', 17, ink, 'start', 'bold');
  s += text(48, 360, 'schematic · curves not to scale', 15, dim);
  const X = 640, Y = 40, w = 500, h = 290;
  const p = plot(X, Y, w, h, CURVE_COLORS);
  s += p.s;
  s += `<path d="M${p.px(0)} ${p.py(0) + 12}V${Y + h - 34}" stroke="${ink}" stroke-opacity="0.6" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  s += text(p.px(0), Y + h - 12, "x ≈ −0.133", 18, ink, "middle", "bold");
  s += text(p.px(p.uL), Y - 10, 'one ranking', 15, ink, 'middle', 'bold');
  s += text(p.px(p.uR), Y - 10, 'ranking reversed', 15, ink, 'middle', 'bold');
  s += text(X + w / 2, Y + h + 26, 'negative x near zero →', 16, dim, 'middle');
  return s;
};

const description = 'Banner for a paper on trees whose independence polynomials cannot be compared. Headline: 2 to the m trees that cannot be ranked. A schematic plot, not to scale, shows five coloured curves over a short stretch of negative numbers, all passing through one marked point labelled x approximately minus 0.133. Each curve has a different slope there, so at a dashed marker on the left the curves are stacked in one order and at a dashed marker on the right the same coloured dots are stacked in exactly the reverse order. Text: before, one incomparable pair of trees at 8 nodes was known; now there are exponentially many at every size from 20.';

const thumbnailHero = () => {
  check();
  const p = plot(20, 10, 390, 150, CURVE_COLORS, true);
  return `<div class="eq-label">SCHEMATIC · CURVES NOT TO SCALE</div>
  <svg viewBox="0 0 430 170" style="width:100%;height:170px" aria-label="Five polynomial curves crossing at one point, their order reversed from left to right">${p.s}</svg>
  <div class="eq">every pair crosses at <span class="hl">x ≈ −0.133</span></div>
  <div class="note">2<sup>m</sup> trees, pairwise incomparable</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
