'use strict';
// Banner for regge-triangle-areas-unique-metric (DOI 10.5281/zenodo.24748164).
// "This image helps the reader understand" that the ten triangle areas of one four-simplex leave 64 sets of squared
// edge lengths, but once two four-simplices share even one edge, generic compatible areas leave only two, the true
// assignment x and its global sign flip -x (Theorem 1 and Table 1 of the paper: degree 64 for one simplex, 4096 for two
// meeting at a vertex, 2 for two sharing an edge, a triangle or a tetrahedron; 19 edges and 20 triangles for one shared
// edge). The 8 x 8 dots are a schematic count of the 64 solutions, not 64 computed shapes.
// Reference: finite-sample-affine-diversification (one shared structure carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const MANY = '#f2a7b5', TRUE = '#9fd3ff', EDGE = '#f0c987';
const colors = [MANY, TRUE, EDGE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values (Table 1 of the paper; results/certificate.txt and homotopy_check.txt).
const LADDER = [['one four-simplex', 10, 10, 64], ['two meeting at a vertex', 20, 20, 4096],
  ['two sharing an edge', 19, 20, 2], ['two sharing a triangle', 17, 19, 2], ['two sharing a tetrahedron', 14, 16, 2]];

// Projected four-simplex: five vertices of a regular pentagon, all ten edges (pentagon and inner pentagram).
const pentagon = (cx, cy, R, rot) => Array.from({ length: 5 }, (_, k) => {
  const a = rot + (2 * Math.PI * k) / 5;
  return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
});
const edgesOf = (n) => { const e = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) e.push([i, j]); return e; };
const key = ([x, y]) => `${Math.round(x * 1000) + 0},${Math.round(y * 1000) + 0}`;

function pairGeometry(cx, cy, R) {
  // Two pentagons sharing one side (a vertical segment at x = cx): the left one has a vertex pointing left, the right
  // one a vertex pointing right. Each draws its complete graph K5, so the pair has exactly one shared edge.
  const ap = R * Math.cos(Math.PI / 5);
  const L = pentagon(cx - ap, cy, R, Math.PI);
  const Rr = pentagon(cx + ap, cy, R, 0);
  return { L, R: Rr };
}

function check() {
  // Table 1: edge and triangle counts of the pictured complexes, and the degrees 64, 64^2 and 2.
  if (LADDER[1][3] !== 64 * 64) throw new Error('vertex-sharing pair must have degree 64^2 = 4096');
  const { L, R } = pairGeometry(0, 0, 100);
  const all = new Set();
  for (const P of [L, R]) for (const [i, j] of edgesOf(5)) all.add([key(P[i]), key(P[j])].sort().join('|'));
  const shared = L.filter((p) => R.some((q) => key(q) === key(p)));
  if (shared.length !== 2) throw new Error('the pictured pair must share exactly two vertices (one edge)');
  if (all.size !== LADDER[2][1]) throw new Error('two four-simplices sharing one edge must have 19 edges');
  if (edgesOf(5).length !== LADDER[0][1]) throw new Error('a four-simplex has ten edges');
}

function simplex(P, color, w, dot, r) {
  let s = '';
  for (const [i, j] of edgesOf(5)) s += `<path d="M${f(P[i][0])} ${f(P[i][1])}L${f(P[j][0])} ${f(P[j][1])}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  for (const [x, y] of P) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${dot}"/>`;
  return s;
}

function single(cx, cy, R, small = false) {
  let s = simplex(pentagon(cx, cy, R, -Math.PI / 2), MANY, small ? 3.5 : 2.5, ink, small ? 6 : 5);
  // schematic count: 8 x 8 dots, one per solution
  const gx = cx + R + (small ? 34 : 26), step = small ? 15 : 11, gy = cy - 3.5 * step;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    s += `<circle cx="${f(gx + j * step)}" cy="${f(gy + i * step)}" r="${small ? 4.2 : 3.2}" fill="${MANY}" opacity="${i === 0 && j === 0 ? 1 : 0.55}"/>`;
  }
  if (!small) {
    s += text(f(gx + 3.5 * step), f(gy - 14), '64 solutions', 15, MANY, 'middle', 'bold');
  }
  return s;
}

function pair(cx, cy, R, small = false) {
  const { L, R: Rr } = pairGeometry(cx, cy, R);
  let s = simplex(L, TRUE, small ? 3.5 : 2.5, ink, small ? 6 : 5) + simplex(Rr, TRUE, small ? 3.5 : 2.5, ink, small ? 6 : 5);
  const sh = L.filter((p) => Rr.some((q) => key(q) === key(p)));
  s += `<path d="M${f(sh[0][0])} ${f(sh[0][1])}L${f(sh[1][0])} ${f(sh[1][1])}" stroke="${EDGE}" stroke-width="${small ? 9 : 6.5}" stroke-linecap="round"/>`;
  for (const [x, y] of sh) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${small ? 7 : 6}" fill="${EDGE}" stroke="#1d1420" stroke-width="1.5"/>`;
  if (!small) {
    s += text(f(cx), f(cy - R - 14), 'shared edge e', 14, EDGE, 'middle', 'bold');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 78, 'One four-simplex: 64 shapes.', 30, MANY, 'start', 'bold');
  s += text(48, 116, 'Two sharing an edge: 2.', 30, TRUE, 'start', 'bold');
  s += text(48, 164, 'The ten triangle areas of one block allow 64 sets', 16, ink);
  s += text(48, 186, 'of squared edge lengths. Glue two blocks along even', 16, ink);
  s += text(48, 208, 'one edge and generic compatible areas leave only', 16, ink);
  s += text(48, 230, 'the true lengths x and their global sign flip −x.', 16, ink);
  // Table 1 as a ladder
  s += text(48, 272, 'Solutions for generic compatible areas (Table 1):', 14, dim, 'start', 'bold');
  LADDER.forEach(([lab, , , deg], i) => {
    const y = 296 + i * 21, c = deg === 64 ? MANY : deg === 4096 ? dim : TRUE;
    s += text(64, y, lab, 14, dim);
    s += text(330, y, String(deg), 14, c, 'end', 'bold');
  });
  // single simplex with its schematic 64
  s += single(575, 200, 72);
  s += text(640, 318, 'one four-simplex: same', 14, dim, 'middle');
  s += text(640, 337, '10 areas, 64 solutions', 14, dim, 'middle');
  s += text(640, 356, '(dots: a count, not shapes)', 12, dim, 'middle');
  // arrow: glue
  s += `<path d="M790 200L830 200M822 192L830 200L822 208" stroke="${dim}" stroke-width="2.5" fill="none"/>`;
  s += text(810, 188, 'glue', 13, dim, 'middle');
  // the glued pair
  s += pair(990, 205, 72);
  s += text(990, 318, 'two sharing one edge (19 edges, 20 areas):', 14, dim, 'middle');
  s += text(990, 337, 'only x and −x remain', 14, TRUE, 'middle', 'bold');
  s += text(990, 356, '(−x is negative-definite, not a second Euclidean shape)', 12, dim, 'middle');
  return s;
};

const description = 'Banner for a paper on triangle areas in four-dimensional Regge calculus. Headline: One four-simplex: 64 shapes. Two sharing an edge: 2. The ten triangle areas of one block allow 64 sets of squared edge lengths; glue two blocks along even one edge and generic compatible areas leave only the true lengths x and their global sign flip −x. A small table repeats Table 1 of the paper: one four-simplex 64; two meeting at a vertex 4096; two sharing an edge, a triangle or a tetrahedron 2. In the centre, one four-simplex is drawn as a pentagon with its inner pentagram (five vertices, ten edges) beside an 8 by 8 grid of 64 dots, a schematic count of the solutions rather than 64 computed shapes. An arrow labelled glue leads to two such simplices sharing one highlighted edge e (19 edges, 20 areas), labelled: only x and −x remain; −x is negative-definite, not a second Euclidean shape.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">ONE BLOCK vs TWO SHARING AN EDGE</div>
  <svg viewBox="470 110 640 200" style="width:100%;height:220px" aria-label="One four-simplex beside 64 dots, and two four-simplices sharing one highlighted edge">${single(560, 210, 72, true)}${pair(950, 210, 72, true)}</svg>
  <div class="eq"><span class="hl">64</span> → 2</div>
  <div class="note">generic compatible areas fix the glued metric up to sign</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
