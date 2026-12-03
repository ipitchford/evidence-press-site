'use strict';
// Banner for nested-region-operator-valued-weights (DOI 10.5281/zenodo.24763739).
// "This image helps the reader understand" that for two nested round balls on one time slice of a conformal field
// theory with the split property, an operator-valued weight (an averaging map between their algebras) exists while a
// gap separates the boundaries, s + r < R, and is lost as soon as the smaller ball touches the larger one at a single
// point, s + r = R; a spherical lens cut from a ball by a second, crossing ball admits none either.
// Source: Theorem 4.3 (nested balls: weight exactly when s + r < R; at s + r = R neither a weight nor a compatible
// embedding), Corollary 4.6 (spherical lenses) and Figure 1 (contact.pdf: three time-zero sections, gold outer ball,
// plum smaller region). The circles are schematic sections with illustrative radii, not computed data.
// Reference: finite-sample-affine-diversification (contrasting conclusions carry the explanation; colour, restrained
// labels and spacing make it readable).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', PLUM = '#d7a6e8', YES = '#9fd3ff', NO = '#f2a7b5';
const colors = [GOLD, PLUM, YES, NO];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Schematic configurations in integer units (outer radius R = 80 in every panel, so only the contact changes).
const R = 80;
const GAP = { r: 46, s: 14 };          // s + r = 60 < R: closed small ball inside the open large ball
const TANGENT = { r: 50, s: 30 };      // s + r = 80 = R: internal tangency at one point
const LENS = { r: 60, d: 70 };         // second ball crossing the outer sphere transversely: |R - r| < d < R + r

function check() {
  // Theorem 4.3: a weight exists exactly when s + r < R; tangency is s + r = R.
  if (!(GAP.s + GAP.r < R)) throw new Error('gap panel must satisfy s + r < R');
  if (GAP.s + GAP.r === R) throw new Error('gap panel must not be tangent');
  if (TANGENT.s + TANGENT.r !== R) throw new Error('tangent panel must satisfy s + r = R exactly');
  if (!(TANGENT.r < R)) throw new Error('tangent panel must be a proper nested ball');
  // Corollary 4.6: the boundary spheres meet transversely, and part of the outer ball lies outside the second ball.
  if (!(Math.abs(R - LENS.r) < LENS.d && LENS.d < R + LENS.r)) throw new Error('lens spheres must cross transversely');
  if (!(R + LENS.d > LENS.r)) throw new Error('some point of the outer ball must lie outside the second ball');
  // The tangency point lies on both circles (exact integers).
  const contact = TANGENT.s + TANGENT.r;
  if (contact !== R) throw new Error('contact point must lie on the outer circle');
}

const circle = (cx, cy, r, stroke, w, fill = 'none', extra = '') =>
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" stroke="${stroke}" stroke-width="${w}" fill="${fill}"${extra}/>`;

function panelGap(cx, cy, k = 1) {
  let s = circle(cx, cy, R * k, GOLD, 3 * k, GOLD, ' fill-opacity="0.10"');
  s += circle(cx - GAP.s * k, cy, GAP.r * k, PLUM, 3 * k, PLUM, ' fill-opacity="0.35"');
  return s;
}

function panelTangent(cx, cy, k = 1) {
  let s = circle(cx, cy, R * k, GOLD, 3 * k, GOLD, ' fill-opacity="0.10"');
  s += circle(cx + TANGENT.s * k, cy, TANGENT.r * k, PLUM, 3 * k, PLUM, ' fill-opacity="0.35"');
  const px = cx + R * k;
  s += circle(px, cy, 11 * k, NO, 2 * k);
  s += circle(px, cy, 5 * k, NO, 0, NO);
  return s;
}

function panelLens(cx, cy, k = 1) {
  const r = LENS.r * k, d = LENS.d * k, RR = R * k;
  const x0 = cx + (d * d + RR * RR - r * r) / (2 * d);
  const h = Math.sqrt(RR * RR - (x0 - cx) * (x0 - cx));
  let s = circle(cx, cy, RR, GOLD, 3 * k, GOLD, ' fill-opacity="0.10"');
  s += circle(cx + d, cy, r, PLUM, 1.6 * k, 'none', ` stroke-dasharray="${f(6 * k)} ${f(6 * k)}" opacity="0.7"`);
  // Lens = intersection: arc of the second ball inside the outer one, then arc of the outer ball inside the second.
  s += `<path d="M${f(x0)} ${f(cy - h)}A${f(r)} ${f(r)} 0 0 0 ${f(x0)} ${f(cy + h)}A${f(RR)} ${f(RR)} 0 0 0 ${f(x0)} ${f(cy - h)}Z" fill="${PLUM}" fill-opacity="0.35" stroke="${PLUM}" stroke-width="${3 * k}"/>`;
  s += circle(x0, cy - h, 5 * k, NO, 0, NO) + circle(x0, cy + h, 5 * k, NO, 0, NO);
  return s;
}

const draw = () => {
  check();
  let s = text(48, 84, 'Touching at one point', 28, ink, 'start', 'bold');
  s += text(48, 118, 'is enough: no averaging', 28, NO, 'start', 'bold');
  s += text(48, 152, 'map between the algebras', 28, NO, 'start', 'bold');
  s += text(48, 196, 'In a conformal field theory with the split', 15, ink);
  s += text(48, 216, 'property, nested round balls on one time', 15, ink);
  s += text(48, 236, 'slice admit an operator-valued weight exactly', 15, ink);
  s += text(48, 256, 'when s + r &lt; R. At tangency, s + r = R, there', 15, ink);
  s += text(48, 276, 'is none; a spherical lens admits none either.', 15, ink);
  s += text(48, 318, 'R, r: radii · s: distance between centres', 13, dim);
  s += text(48, 338, 'Theorem 4.3 and Corollary 4.6 of the paper', 13, dim);

  s += text(800, 62, 'Schematic time-zero sections (after Figure 1)', 13, dim, 'middle');
  const cy = 178;
  s += panelGap(585, cy);
  s += panelTangent(800, cy);
  s += panelLens(990, cy);

  s += text(585, 292, 'gap', 16, ink, 'middle', 'bold');
  s += text(585, 314, 'weight exists', 15, YES, 'middle', 'bold');
  s += text(585, 336, 's + r &lt; R', 14, dim, 'middle');

  s += text(800, 292, 'touching at one point', 16, ink, 'middle', 'bold');
  s += text(800, 314, 'no weight', 15, NO, 'middle', 'bold');
  s += text(800, 336, 's + r = R', 14, dim, 'middle');

  s += text(1025, 292, 'lens', 16, ink, 'middle', 'bold');
  s += text(1025, 314, 'no weight', 15, NO, 'middle', 'bold');
  s += text(1025, 336, 'boundaries cross', 14, dim, 'middle');
  return s;
};

const description = 'Banner for a paper on operator-valued weights between the algebras of nested regions in quantum field theory. Headline: Touching at one point is enough: no averaging map between the algebras. Text: in a conformal field theory with the split property, nested round balls on one time slice admit an operator-valued weight exactly when s + r is less than R (R and r the radii, s the distance between centres); at tangency, s + r = R, there is none, and a spherical lens admits none either (Theorem 4.3 and Corollary 4.6). Three schematic time-zero sections after Figure 1 of the paper, each with the same gold outer ball: a plum smaller ball strictly inside with a gap all round, labelled gap, weight exists; a plum ball touching the outer circle internally at one marked point, labelled touching at one point, no weight; and a plum lens formed by a dashed second ball crossing the outer circle at two marked points, labelled lens, no weight.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">GAP vs TOUCHING AT ONE POINT</div>
  <svg viewBox="480 85 440 190" style="width:100%;height:220px" aria-label="A small ball inside a larger one with a gap, and a small ball touching the larger one at one marked point">${panelGap(590, 180, 1.05)}${panelTangent(810, 180, 1.05)}</svg>
  <div class="eq">s + r &lt; R → <span class="hl">s + r = R</span></div>
  <div class="note">a gap admits a weight; one point of contact removes it</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
