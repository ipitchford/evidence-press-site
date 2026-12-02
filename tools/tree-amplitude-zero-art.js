'use strict';
// Banner for tree-amplitude-zeros-path-modulus-bound (DOI 10.5281/zenodo.24731711).
// Source: Theorem 3.1 and Table 1 (ten-vertex planar zero; coordinates in the plane y = 0), equation (3.2)
// (hub permanent of [[3,3,0],[0,3,3],[-3,0,3]] = 27 - 27), Theorem 5.2 (every path has |A| >= 1).
// The tree is drawn exactly from Table 1; the chain is a schematic bent path.
const ink = '#f4f0e8', dim = '#b3ab9c', dark = '#1d1a16';
const BRANCH = ['#8fd3c2', '#f0c987', '#e3a0c8'];
const colors = ['#8fd3c2', '#f0c987', '#e3a0c8'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const r3 = Math.sqrt(3);
// Table 1: (x, z) for o, v_j, w_{j,1}, w_{j,2}.
const ROOT = [0, 0];
const BRANCHES = [
  { v: [0, 1], w1: [r3 / 2, 3 / 2], w2: [r3, 2] },
  { v: [r3 / 2, -1 / 2], w1: [r3 / 2, -3 / 2], w2: [r3 / 2, -5 / 2] },
  { v: [-r3 / 2, -1 / 2], w1: [-r3, 0], w2: [-3 * r3 / 2, 1 / 2] }
];
const M = [[3, 3, 0], [0, 3, 3], [-3, 0, 3]];
const PLUS = [[0, 0], [1, 1], [2, 2]];   // identity: 3*3*3 = 27
const MINUS = [[0, 1], [1, 2], [2, 0]];  // 3-cycle: 3*3*(-3) = -27

function check() {
  // Table 1 geometry: |v_j| = 1, |w_{j,1}| = sqrt 3, |w_{j,2}| = sqrt 7, leaves on one ray from v_j at lengths 1 and 2.
  const n = (p) => Math.hypot(p[0], p[1]);
  for (const b of BRANCHES) {
    if (Math.abs(n(b.v) - 1) > 1e-12 || Math.abs(n(b.w1) - r3) > 1e-12 || Math.abs(n(b.w2) - Math.sqrt(7)) > 1e-12) throw new Error('Table 1 radii');
    const d1 = [b.w1[0] - b.v[0], b.w1[1] - b.v[1]], d2 = [b.w2[0] - b.v[0], b.w2[1] - b.v[1]];
    if (Math.abs(d2[0] - 2 * d1[0]) > 1e-12 || Math.abs(d2[1] - 2 * d1[1]) > 1e-12) throw new Error('leaf ray');
  }
  // Permanent of M: sum over permutations of products.
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const prods = perms.map(p => M[0][p[0]] * M[1][p[1]] * M[2][p[2]]).filter(v => v !== 0).sort((a, b) => b - a);
  if (prods.length !== 2 || prods[0] !== 27 || prods[1] !== -27) throw new Error('permanent products');
}

function tree(cx, cy, s, small = false) {
  const P = (p) => [cx + p[0] * s, cy - p[1] * s];
  const f = (v) => v.toFixed(1);
  let out = '';
  BRANCHES.forEach((b, j) => {
    const [o, v, w2] = [P(ROOT), P(b.v), P(b.w2)];
    out += `<path d="M${f(o[0])} ${f(o[1])}L${f(v[0])} ${f(v[1])}L${f(w2[0])} ${f(w2[1])}" fill="none" stroke="${BRANCH[j]}" stroke-width="${small ? 3 : 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  BRANCHES.forEach((b, j) => {
    for (const p of [b.v, b.w1, b.w2]) {
      const q = P(p);
      out += `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${small ? 5 : 7}" fill="${BRANCH[j]}" stroke="${dark}" stroke-width="1.5"/>`;
    }
  });
  const o = P(ROOT);
  out += `<circle cx="${f(o[0])}" cy="${f(o[1])}" r="${small ? 7 : 9}" fill="${ink}" stroke="${dark}" stroke-width="2"/>`;
  return out;
}

function matrix(X, Y, c) {
  let s = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const plus = PLUS.some(([a, b]) => a === i && b === j), minus = MINUS.some(([a, b]) => a === i && b === j);
    const col = plus ? '#8fd3c2' : minus ? '#f19c84' : null;
    s += `<rect x="${X + j * c}" y="${Y + i * c}" width="${c - 4}" height="${c - 4}" rx="4" fill="${col || ink}" fill-opacity="${col ? 0.22 : 0.04}" stroke="${col || ink}" stroke-opacity="${col ? 0.95 : 0.35}" stroke-width="${col ? 2 : 1}"/>`;
    const v = M[i][j];
    s += text(X + j * c + (c - 4) / 2, Y + i * c + (c - 4) / 2 + 7, v < 0 ? '−' + (-v) : String(v), 20, col ? ink : dim, 'middle', col ? 'bold' : 'normal');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 78, 'Branching cancels;', 36, ink, 'start', 'bold');
  s += text(48, 122, 'chains cannot', 36, ink, 'start', 'bold');
  s += text(48, 176, 'A flat ten-point tree with three', 17, dim);
  s += text(48, 200, 'two-leaf branches has amplitude', 17, dim);
  s += text(48, 224, 'exactly zero: its calculation', 17, dim);
  s += text(48, 248, 'collapses to two products.', 17, dim);
  s += text(48, 300, 'Every chain of points keeps', 17, ink);
  s += text(48, 324, 'amplitude of size ≥ 1.', 17, ink, 'start', 'bold');
  s += text(48, 368, 'tree drawn from Table 1 · chain schematic', 14, dim);
  // Tree (Table 1, plane y = 0).
  s += tree(585, 205, 62);
  s += text(585, 382, 'ten points, one plane', 15, dim, 'middle');
  // Hub table and the two surviving products.
  const X = 790, Y = 92, c = 50;
  s += text(X + 73, Y - 22, 'hub table', 15, dim, 'middle');
  s += matrix(X, Y, c);
  s += text(X + 73, Y + 3 * c + 34, '<tspan fill="#8fd3c2">27</tspan> − <tspan fill="#f19c84">27</tspan> = 0', 26, ink, 'middle', 'bold');
  // Contrast: a bent chain, secondary.
  const chain = [[1010, 300], [1048, 262], [1094, 280], [1112, 232], [1158, 214]];
  s += `<path d="M${chain.map(p => p.join(' ')).join('L')}" fill="none" stroke="${ink}" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const p of chain) s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${ink}" stroke="${dark}" stroke-width="1.5"/>`;
  s += text(1084, 186, 'any chain', 15, dim, 'middle');
  s += text(1084, 336, 'size ≥ 1', 20, ink, 'middle', 'bold');
  return s;
};

const description = 'Banner for a paper on Malkoun\'s tree amplitudes. Headline: Branching cancels; chains cannot. In the centre a ten-point tree drawn flat from the paper\'s Table 1: a central point with three coloured branches at 120 degrees, each a middle point carrying two leaves along one ray. Beside it a three-by-three hub table with entries 3, 3, 0 / 0, 3, 3 / minus 3, 0, 3; the diagonal cells are highlighted in green and the cells of one cyclic pattern in red, and below it reads 27 minus 27 equals 0, the two surviving products whose cancellation makes the amplitude zero. On the right a small bent chain of points labelled size at least 1, because every chain keeps amplitude of size at least one.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TEN POINTS · ONE PLANE</div>
  <svg viewBox="25 30 240 245" style="width:100%;height:230px" aria-label="A ten-point tree with three two-leaf branches">${tree(165, 140, 50, true)}</svg>
  <div class="eq"><span class="hl">27 − 27 = 0</span></div>
  <div class="note">every chain keeps size ≥ 1</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
