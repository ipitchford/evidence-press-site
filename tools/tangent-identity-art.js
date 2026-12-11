'use strict';
// Banner for compositions-tangent-to-the-identity (DOI 10.5281/zenodo.25091668).
// "This image helps the reader understand" that the extreme solution set in the double-pole case is a finite set of simple
// points on which rotation acts in orbits: for D = 6 there are 26 = 2^5 - 6 solutions, 24 of them in four rotation orbits of six
// and two with x_1 = 0 (Theorems 18 and 22, Figure 2 of the paper).
// Source: ROOTS are the 25 roots of the squarefree x_1-eliminant for D = 6, computed by the method of code/figure.py
// (lexicographic Groebner basis in SymPy, numerical roots); 0 is shared by two solutions. check() asserts the counts, the
// three moduli and invariance of the set under rotation by 60 degrees.
// Spokes at 60-degree steps mark the rotation; the single spiral turn is a schematic of a map that returns to itself, not data.
// Reference: combined support and moment atlas (a source-backed set of mathematical objects as one composition),
// docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const TEAL = '#8fe0cf', ROSE = '#f2a7c3', AMBER = '#f0c987', LILAC = '#c7b5f5';
const colors = [TEAL, ROSE, AMBER];
const ROOTS = [[0, 0], [-1.811756, -1.046018], [-1.811756, 1.046018], [-1.190689, -0.342945], [-1.190689, 0.342945],
  [-0.892344, -0.859694], [-0.892344, 0.859694], [-0.471838, -0.272416], [-0.471838, 0.272416], [-0.298345, -1.20264],
  [-0.298345, 1.20264], [0, -0.544831], [0, 0.544831], [0, -2.092036], [0, 2.092036], [0.298345, -1.20264], [0.298345, 1.20264],
  [0.471838, -0.272416], [0.471838, 0.272416], [0.892344, -0.859694], [0.892344, 0.859694], [1.190689, -0.342945],
  [1.190689, 0.342945], [1.811756, -1.046018], [1.811756, 1.046018]];
const MODULI = [0.544831, 1.239052, 2.092036];
const mod = ([a, b]) => Math.hypot(a, b);
const nonzero = () => ROOTS.filter((r) => mod(r) > 1e-9);
function check() {
  const nz = nonzero();
  if (ROOTS.length !== 25 || nz.length !== 24) throw new Error('expected 24 nonzero roots and 0');
  const counts = MODULI.map((m) => nz.filter((r) => Math.abs(mod(r) - m) < 1e-4).length);
  if (counts.join() !== '6,12,6') throw new Error('moduli counts ' + counts);
  const c = Math.cos(Math.PI / 3), s = Math.sin(Math.PI / 3);
  for (const [a, b] of nz) {
    const ra = a * c - b * s, rb = a * s + b * c;
    if (!nz.some(([x, y]) => Math.hypot(x - ra, y - rb) < 1e-4)) throw new Error('set not invariant under rotation by 60 degrees');
  }
}
// Orbit index: 0 inner ring, 1 and 2 the two orbits of modulus 1.239 (told apart by angle mod 60), 3 outer ring.
function orbit([a, b]) {
  const m = mod([a, b]);
  if (m < 0.9) return 0;
  if (m > 1.8) return 3;
  const ang = ((Math.atan2(b, a) * 180 / Math.PI) % 60 + 60) % 60;
  return ang < 30 ? 1 : 2;
}
const ORBIT_COLORS = [TEAL, ROSE, LILAC, AMBER];

function rosette(cx, cy, scale, sc = 1, spokeLen = 900) {
  let o = '';
  for (let k = 0; k < 6; k++) {
    const t = (30 + 60 * k) * Math.PI / 180;
    o += `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${(cx + spokeLen * Math.cos(t)).toFixed(1)} ${(cy - spokeLen * Math.sin(t)).toFixed(1)}" stroke="${dim}" stroke-opacity="0.16" stroke-width="${(1.1 * sc).toFixed(1)}"/>`;
  }
  for (const m of MODULI) o += `<circle cx="${cx}" cy="${cy}" r="${(m * scale).toFixed(1)}" fill="none" stroke="${dim}" stroke-opacity="0.13" stroke-width="${(1 * sc).toFixed(1)}"/>`;
  // One spiral turn from near the centre to beyond the outer ring.
  const pts = [];
  const r0 = 0.18 * scale, r1 = 2.42 * scale, th0 = 0.55;
  for (let i = 0; i <= 160; i++) {
    const f = i / 160, th = th0 + 2 * Math.PI * f, r = r0 + (r1 - r0) * f;
    pts.push(`${(cx + r * Math.cos(th)).toFixed(1)} ${(cy - r * Math.sin(th)).toFixed(1)}`);
  }
  o += `<path d="M${pts.join('L')}" fill="none" stroke="${AMBER}" stroke-opacity="0.55" stroke-width="${(1.6 * sc).toFixed(1)}" stroke-linecap="round"/>`;
  for (const r of nonzero()) {
    const x = cx + r[0] * scale, y = cy - r[1] * scale, col = ORBIT_COLORS[orbit(r)];
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(10 * sc).toFixed(1)}" fill="${col}" fill-opacity="0.18"/>`;
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(5.6 * sc).toFixed(1)}" fill="${col}"/>`;
  }
  o += `<circle cx="${cx}" cy="${cy}" r="${(9 * sc).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="${(2.2 * sc).toFixed(1)}"/>`;
  return o;
}

const draw = () => {
  check();
  return rosette(600, 200, 76);
};

const description = 'Banner for a paper on compositions of polynomials tangent to the identity and on constant terms of Laurent polynomials. The image has no text. At the centre is a rosette of 24 coloured dots around one hollow dot, with faint spokes at 60-degree steps and faint circles through the dots. The dots are the actual solutions, plotted by their first coordinate, of the paper\'s double-pole system for D = 6 (Figure 2 of the paper): 24 nonzero values falling into four rotation orbits of six, coloured by orbit (an inner ring, two interleaved orbits on the middle circle, and an outer ring), and the value 0, drawn hollow, which is shared by the remaining two of the 26 solutions. Rotating the picture by 60 degrees maps the set to itself, which is the rotation action the paper computes. A thin amber curve spirals once around the centre as a schematic of a map that returns to itself; it is not data.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DOUBLE POLE · D = 6</div>
  <svg viewBox="370 0 460 400" style="width:100%;height:200px" aria-label="Rosette of 24 solution points in four rotation orbits of six around a hollow centre point, with faint spokes at 60-degree steps and one spiral turn.">${rosette(600, 200, 76, 1.2, 260)}</svg>
  <div class="eq">26 solutions, all simple</div>
  <div class="note">proved for every D · checked exactly for D up to 7</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
