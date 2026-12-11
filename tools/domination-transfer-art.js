'use strict';
// Banner for domination-versus-maximal-matching (DOI 10.5281/zenodo.25091735).
// "This image helps the reader understand" that the paper's construction turns a small cubic graph H into a ring of identical
// blocks in which every edge that a best cut of H leaves uncut costs exactly one extra chosen vertex, so that the domination gap
// equals the number of uncut edges (Theorem 3.2 with k = 0; Lemma 2.2; Example 3.3 for H = K4, where a best cut leaves 2 edges uncut).
// Source: K4 and its best cut are checked by check() (all 16 two-colourings; the minimum number of uncut edges is 2). The ring is a
// schematic: 12 identical five-cycle blocks (girth five), filled vertices for a dominating set, thick edges for a matching; the two
// blocks fed by the uncut edges carry one extra filled vertex. Block sizes and counts are not to scale (each real block B has
// 24 vertices); the banner says "schematic".
// Reference: 48-vertex cubic counterexample (intricate exact graph with a clear hierarchy), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', MINT = '#9fe0c3', ROSE = '#f2a7b8';
const colors = [AMBER, MINT, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// K4 and its best cut (sides {0,1} and {2,3}): the uncut edges are 01 and 23.
const K4 = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
const SIDE = [0, 0, 1, 1];
function check() {
  let best = Infinity;
  for (let m = 0; m < 16; m++) best = Math.min(best, K4.filter(([a, b]) => ((m >> a) & 1) === ((m >> b) & 1)).length);
  const uncut = K4.filter(([a, b]) => SIDE[a] === SIDE[b]).length;
  if (best !== 2 || uncut !== 2) throw new Error('u(K4) must be 2 and the drawn cut optimal');
  if (PAID.length !== uncut) throw new Error('one paid block per uncut edge');
}
const NB = 12, PAID = [8, 10];

// Small graph H = K4 with a dashed cut line; uncut edges in rose.
function k4(cx, cy, R, s = 1, labels = true) {
  const P = [[cx - R, cy - R], [cx - R, cy + R], [cx + R, cy - R], [cx + R, cy + R]];
  let o = `<path d="M${f(cx)} ${f(cy - R - 34 * s)}V${f(cy + R + 34 * s)}" stroke="${AMBER}" stroke-width="${f(2 * s)}" stroke-dasharray="${f(7 * s)} ${f(6 * s)}"/>`;
  for (const [a, b] of K4) {
    const uncut = SIDE[a] === SIDE[b];
    o += `<path d="M${f(P[a][0])} ${f(P[a][1])}L${f(P[b][0])} ${f(P[b][1])}" stroke="${uncut ? ROSE : dim}" stroke-width="${f((uncut ? 3.4 : 1.6) * s)}" stroke-opacity="${uncut ? 1 : 0.75}"/>`;
  }
  for (let v = 0; v < 4; v++) o += `<circle cx="${f(P[v][0])}" cy="${f(P[v][1])}" r="${f(7 * s)}" fill="${SIDE[v] ? '#1a1420' : ink}" stroke="${ink}" stroke-width="${f(2 * s)}"/>`;
  if (labels) {
    o += text(cx, cy - R - 44 * s, 'a best cut of H', 14, AMBER, 'middle', 'bold');
    o += text(cx, cy + R + 56 * s, 'uncut edges', 13.5, ROSE, 'middle', 'bold');
  }
  return { svg: o, uncutMid: [[cx - R, cy], [cx + R, cy]] };
}

// Ring of identical five-cycle blocks joined through their ports.
function ring(cx, cy, R, s = 1, labels = true) {
  const r = 17 * s, blocks = [];
  for (let j = 0; j < NB; j++) {
    const a = -Math.PI / 2 + 2 * Math.PI * j / NB;
    const bx = cx + R * Math.cos(a), by = cy + R * Math.sin(a);
    const V = Array.from({ length: 5 }, (_, k) => { const t = a + Math.PI + 2 * Math.PI * k / 5; return [bx + r * Math.cos(t), by + r * Math.sin(t)]; });
    blocks.push({ a, bx, by, V });
  }
  let o = '';
  // Port links between consecutive blocks (vertex 2 of one to vertex 3 of the next, roughly facing each other).
  for (let j = 0; j < NB; j++) {
    const A = blocks[j], B = blocks[(j + 1) % NB];
    const pa = A.V.reduce((m, v) => (Math.hypot(v[0] - B.bx, v[1] - B.by) < Math.hypot(m[0] - B.bx, m[1] - B.by) ? v : m));
    const pb = B.V.reduce((m, v) => (Math.hypot(v[0] - A.bx, v[1] - A.by) < Math.hypot(m[0] - A.bx, m[1] - A.by) ? v : m));
    o += `<path d="M${f(pa[0])} ${f(pa[1])}L${f(pb[0])} ${f(pb[1])}" stroke="${dim}" stroke-width="${f(1.4 * s)}" stroke-opacity="0.7"/>`;
  }
  for (let j = 0; j < NB; j++) {
    const { V, bx, by } = blocks[j], paid = PAID.includes(j);
    if (paid) o += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(r + 11 * s)}" fill="${ROSE}" fill-opacity="0.16" stroke="${ROSE}" stroke-width="${f(1.4 * s)}" stroke-dasharray="${f(3 * s)} ${f(3 * s)}"/>`;
    for (let k = 0; k < 5; k++) {
      const p = V[k], q = V[(k + 1) % 5], matched = k === 1;
      o += `<path d="M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}" stroke="${matched ? MINT : dim}" stroke-width="${f((matched ? 4.2 : 1.3) * s)}" stroke-linecap="round" stroke-opacity="${matched ? 1 : 0.8}"/>`;
    }
    const chosen = paid ? [0, 2, 4] : [0, 3];
    for (let k = 0; k < 5; k++) {
      const on = chosen.includes(k), extra = paid && k === 4;
      o += `<circle cx="${f(V[k][0])}" cy="${f(V[k][1])}" r="${f((on ? 5.2 : 3.6) * s)}" fill="${on ? (extra ? ROSE : AMBER) : '#1a1420'}" stroke="${on ? (extra ? ROSE : AMBER) : dim}" stroke-width="${f(1.2 * s)}"/>`;
    }
  }
  if (labels) {
    o += text(cx, cy - 8, 'identical blocks', 14, ink, 'middle', 'bold');
    o += text(cx, cy + 12, 'joined in a ring', 13, dim, 'middle');
  }
  return { svg: o, paid: PAID.map((j) => blocks[j]) };
}

function arrow(x0, y0, x1, y1, s = 1) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
  const hx = x1 - 10 * s * ux, hy = y1 - 10 * s * uy;
  return `<path d="M${f(x0)} ${f(y0)}L${f(hx)} ${f(hy)}" stroke="${ROSE}" stroke-width="${f(1.6 * s)}" stroke-dasharray="${f(2 * s)} ${f(5 * s)}" stroke-linecap="round"/>`
    + `<path d="M${f(x1)} ${f(y1)}L${f(hx - 5 * s * uy)} ${f(hy + 5 * s * ux)}L${f(hx + 5 * s * uy)} ${f(hy - 5 * s * ux)}Z" fill="${ROSE}"/>`;
}

function scene(s = 1, labels = true) {
  const H = k4(600, 200, 46, s, labels), G = ring(925, 200, 132, s, labels);
  let o = H.svg + G.svg;
  // Uncut edge 01 (left side) feeds the lower paid block, edge 23 (right side) the upper one.
  const order = [...G.paid].sort((p, q) => q.by - p.by);
  const ends = [[H.uncutMid[0][0] + 6, H.uncutMid[0][1] + 62], [H.uncutMid[1][0] + 10, H.uncutMid[1][1] - 20]];
  o += arrow(ends[0][0], ends[0][1], order[0].bx - 30 * s, order[0].by + 6 * s, s);
  o += arrow(ends[1][0], ends[1][1], order[1].bx - 30 * s, order[1].by - 4 * s, s);
  if (labels) {
    o += text(1132, 46, 'dominating set', 13, AMBER, 'end', 'bold');
    o += text(1132, 64, 'matching', 13, MINT, 'end', 'bold');
    o += text(1132, 82, 'one extra vertex', 13, ROSE, 'end', 'bold');
    o += text(1132, 98, 'per uncut edge', 13, ROSE, 'end', 'bold');
    o += text(1160, 384, 'schematic, not to scale', 11.5, dim, 'end');
  }
  return o;
}

const draw = () => {
  check();
  let s = text(40, 70, 'A cut becomes', 30, ink, 'start', 'bold');
  s += text(40, 104, 'a domination gap', 30, ink, 'start', 'bold');
  s += text(40, 148, 'Any cubic graph H is rebuilt from small', 15, ink);
  s += text(40, 169, 'blocks of fixed cost. Each edge that a best', 15, ink);
  s += text(40, 190, 'cut of H leaves uncut forces one extra vertex', 15, ink);
  s += text(40, 211, 'into a smallest dominating set, so comparing', 15, ink);
  s += text(40, 232, 'it with a smallest maximal matching is at least', 15, ink);
  s += text(40, 253, 'as hard as Max Cut.', 15, ink);
  s += text(40, 316, 'Exact transfer, Theorem 3.2; here H is the', 12, dim);
  s += text(40, 332, 'complete graph on four vertices.', 12, dim);
  s += scene();
  return s;
};

const description = 'Banner for a paper on comparing domination with a smallest maximal matching in cubic graphs. Headline: A cut becomes a domination gap. Text: any cubic graph H is rebuilt from small blocks of fixed cost; each edge that a best cut of H leaves uncut forces one extra vertex into a smallest dominating set, so comparing it with a smallest maximal matching is at least as hard as Max Cut. In the middle, the complete graph on four vertices is split by a dashed amber line labelled "a best cut of H": four of its six edges cross the line and the two that do not are drawn in rose and labelled "uncut edges". Dotted rose arrows lead from these two edges to a ring of twelve identical five-vertex blocks labelled "identical blocks joined in a ring". In every block two vertices are filled in amber (a dominating set) and one edge is thickened in green (a matching); the two blocks reached by the arrows are circled in rose and carry one extra filled rose vertex, labelled "one extra vertex per uncut edge". The ring is a schematic and not to scale, as noted on the image: the real blocks have 24 or 26 vertices. The picture illustrates Theorem 3.2 of the paper with no offset, where the domination gap equals the number of uncut edges of a best cut.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DOMINATION · MATCHING · MAX CUT</div>
  <svg viewBox="520 40 660 330" style="width:100%;height:200px" aria-label="A four-vertex graph split by a best cut with two uncut edges, linked by dotted arrows to two highlighted blocks in a ring of identical blocks, each block showing a dominating set and a matching.">${scene(1.2, false)}</svg>
  <div class="eq">uncut edges = domination gap</div>
  <div class="note">exact transfer · NP-hard to compare on cubic graphs</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
