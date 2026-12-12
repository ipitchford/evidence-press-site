'use strict';
// Banner for compositions-tangent-to-the-identity (v0.1.1, DOI 10.5281/zenodo.25097947; concept DOI 10.5281/zenodo.25091667).
// "This image helps the reader understand" that every vanishing coefficient of a composite tangent to the identity is an
// independent condition, so special solution sets are reduced and counted exactly; and, as one such set, that the extreme
// solution set in the double-pole case is a finite set of simple points on which rotation acts in orbits: for D = 6 there
// are 26 = 2^5 - 6 solutions, 24 of them in four rotation orbits of six and two with x_1 = 0 (Theorems 18 and 22,
// Figure 2 of the paper).
// Source: ROOTS are the 25 roots of the squarefree x_1-eliminant for D = 6, computed by the method of code/figure.py
// (lexicographic Groebner basis in SymPy, numerical roots); 0 is shared by two solutions. check() asserts the counts, the
// three moduli and invariance of the set under rotation by 60 degrees.
// Spokes at 60-degree steps mark the rotation. In the banner a single arrow turns one outer point onto the next (the
// 60-degree rotation of the page's figure caption); in the thumbnail a single spiral turn is a schematic of a map that
// returns to itself, not data.
// Layout: house layout of recent banners (headline, plain-English statement and caveat on the left; the scene on the right
// with words-only labels). Every claim in the text and labels is taken from the release page (body.md, meta.json).
// Reference: combined support and moment atlas (a source-backed set of mathematical objects as one composition),
// docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const TEAL = '#8fe0cf', ROSE = '#f2a7c3', AMBER = '#f0c987', LILAC = '#c7b5f5';
const colors = [TEAL, ROSE, AMBER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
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

// spiral = false (banner only) leaves out the schematic spiral turn; the thumbnail keeps it.
function rosette(cx, cy, scale, sc = 1, spokeLen = 900, spiral = true) {
  let o = '';
  for (let k = 0; k < 6; k++) {
    const t = (30 + 60 * k) * Math.PI / 180;
    o += `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${(cx + spokeLen * Math.cos(t)).toFixed(1)} ${(cy - spokeLen * Math.sin(t)).toFixed(1)}" stroke="${dim}" stroke-opacity="0.16" stroke-width="${(1.1 * sc).toFixed(1)}"/>`;
  }
  for (const m of MODULI) o += `<circle cx="${cx}" cy="${cy}" r="${(m * scale).toFixed(1)}" fill="none" stroke="${dim}" stroke-opacity="0.13" stroke-width="${(1 * sc).toFixed(1)}"/>`;
  // One spiral turn from near the centre to beyond the outer ring.
  if (spiral) {
    const pts = [];
    const r0 = 0.18 * scale, r1 = 2.42 * scale, th0 = 0.55;
    for (let i = 0; i <= 160; i++) {
      const f = i / 160, th = th0 + 2 * Math.PI * f, r = r0 + (r1 - r0) * f;
      pts.push(`${(cx + r * Math.cos(th)).toFixed(1)} ${(cy - r * Math.sin(th)).toFixed(1)}`);
    }
    o += `<path d="M${pts.join('L')}" fill="none" stroke="${AMBER}" stroke-opacity="0.55" stroke-width="${(1.6 * sc).toFixed(1)}" stroke-linecap="round"/>`;
  }
  for (const r of nonzero()) {
    const x = cx + r[0] * scale, y = cy - r[1] * scale, col = ORBIT_COLORS[orbit(r)];
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(10 * sc).toFixed(1)}" fill="${col}" fill-opacity="0.18"/>`;
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(5.6 * sc).toFixed(1)}" fill="${col}"/>`;
  }
  o += `<circle cx="${cx}" cy="${cy}" r="${(9 * sc).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="${(2.2 * sc).toFixed(1)}"/>`;
  return o;
}

// Banner scene: the rosette without the spiral, an arrow turning one outer point onto the next, and labels on the right.
const CX = 700, CY = 205, SCALE = 66;
function scene() {
  let o = rosette(CX, CY, SCALE, 1, 2.3 * SCALE, false);
  // The 60-degree turn: an arc just outside the outer ring, from the outer point at -30 degrees towards the one at -90.
  // Like the leader and key dots below, the arrow carries class og-hide: on the social card its label is hidden and the
  // bare arrow would run into the card's footer.
  const R = 2.42 * SCALE, a0 = -35, a1 = -83;
  const at = (deg) => [CX + R * Math.cos(deg * Math.PI / 180), CY - R * Math.sin(deg * Math.PI / 180)];
  const arc = [];
  for (let i = 0; i <= 40; i++) arc.push(at(a0 + (a1 - a0) * i / 40));
  o += `<path class="og-hide" d="${arc.map((p, j) => (j ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('')}" fill="none" stroke="${AMBER}" stroke-width="2" stroke-linecap="round"/>`;
  // Arrowhead at the end of the arc, along the clockwise tangent (screen coordinates).
  const [ex, ey] = at(a1), tr = a1 * Math.PI / 180;
  const tx = Math.sin(tr), ty = Math.cos(tr), nx = -ty, ny = tx, L = 9, Wd = 5;
  o += `<path class="og-hide" d="M${(ex + tx * L).toFixed(1)} ${(ey + ty * L).toFixed(1)}L${(ex + nx * Wd).toFixed(1)} ${(ey + ny * Wd).toFixed(1)}L${(ex - nx * Wd).toFixed(1)} ${(ey - ny * Wd).toFixed(1)}Z" fill="${AMBER}"/>`;
  // Leader from the hollow centre (first coordinate 0) out between the dots to its label.
  const LX = 872;
  o += `<path class="og-hide" d="M${CX + 13} ${CY}L${LX - 10} ${CY}" stroke="${ink}" stroke-opacity="0.55" stroke-width="1"/>`;
  o += text(LX, 62, '26 solutions, none counted twice', 13, ink, 'start', 'bold');
  o += text(LX, 80, 'Laurent constant terms, double pole, D = 6', 12.5, dim);
  ORBIT_COLORS.forEach((c, i) => { o += `<circle class="og-hide" cx="${LX + 5 + 15 * i}" cy="140" r="5" fill="${c}"/>`; });
  o += text(LX + 64, 144.5, 'four rotation orbits of six', 13, ink, 'start', 'bold');
  o += text(LX, CY + 4.5, 'two solutions share first coordinate 0', 13, ink);
  o += text(LX, 322, 'a 60-degree turn', 13, AMBER, 'start', 'bold');
  o += text(LX, 340, 'maps the set to itself', 13, AMBER, 'start', 'bold');
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Every vanishing term', 32, ink, 'start', 'bold');
  s += text(40, 108, 'is a new condition', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Compose polynomials that fix 0 and, near 0, do', 15, ink);
  s += text(40, 173, 'nothing to first order. If the result is not the', 15, ink);
  s += text(40, 194, 'identity but its first terms vanish, each is a new,', 15, ink);
  s += text(40, 215, 'independent condition. So no solution is counted', 15, ink);
  s += text(40, 236, 'twice, and the solution sets can be counted exactly.', 15, ink);
  s += text(40, 257, 'Both clauses of the Polydegree Ideal Conjecture hold.', 15, ink);
  s += text(40, 316, 'The constant-term result is proved only when one pole', 12, dim);
  s += text(40, 332, 'has order two; with both orders three or more it is open.', 12, dim);
  s += text(40, 348, 'Not peer reviewed; scripts check finitely many cases.', 12, dim);
  s += scene();
  return s;
};

const description = 'Banner for a paper on compositions of polynomials tangent to the identity and on constant terms of Laurent polynomials. Headline: Every vanishing term is a new condition. Text: compose polynomials that fix 0 and, near 0, do nothing to first order; if the result is not the identity but its first terms vanish, each is a new, independent condition, so no solution is counted twice and the solution sets can be counted exactly; both clauses of the Polydegree Ideal Conjecture hold. A note says that the constant-term result is proved only when one pole has order two, that with both orders three or more it is open, and that the paper is not peer reviewed and its scripts check finitely many cases. On the right is a rosette of 24 coloured dots around one hollow dot, with faint spokes at 60-degree steps and faint circles through the dots. The dots are the actual solutions, plotted by their first coordinate, of the paper\'s double-pole system for D = 6 (Figure 2 of the paper), labelled "26 solutions, none counted twice" and "Laurent constant terms, double pole, D = 6". The 24 nonzero values fall into four rotation orbits of six, coloured by orbit (an inner ring, two interleaved orbits on the middle circle, and an outer ring), as a key of four coloured dots labelled "four rotation orbits of six" shows. A thin line runs from the hollow centre dot to the label "two solutions share first coordinate 0". An amber arrow just outside the outer ring turns one outer dot onto the next, labelled "a 60-degree turn maps the set to itself".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DOUBLE POLE · D = 6</div>
  <svg viewBox="370 0 460 400" style="width:100%;height:200px" aria-label="Rosette of 24 solution points in four rotation orbits of six around a hollow centre point, with faint spokes at 60-degree steps and one spiral turn.">${rosette(600, 200, 76, 1.2, 260)}</svg>
  <div class="eq">26 solutions, all simple</div>
  <div class="note">proved for every D · checked exactly for D up to 7</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
