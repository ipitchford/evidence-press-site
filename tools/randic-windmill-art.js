'use strict';
// Banner for randic-index-matching-number-minimisers (DOI 10.5281/zenodo.25091134).
// "This image helps the reader understand" the shape of the graphs that minimise the general Randić index at a given matching
// number for large k (Theorem 2.1; Figure 1 left of the paper): a clique of r hubs, each joined to both ends of the k - r
// remaining matching edges and carrying one private pendant leaf; the pairs and the hub-leaf edges together form a perfect matching.
// The drawing is the exact graph W(k, r) with r = 5 hubs and k - r = 8 pairs (check() asserts the edge counts and that the
// highlighted edges form a perfect matching); the hub count is illustrative, not the optimum for this k. No numbers are shown.
// Reference: 48-vertex cubic counterexample (an exact graph with a clear hierarchy), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const HUB = '#f0c987', MATCH = '#f2a7d8', PAIR = '#9fe0c3';
const colors = [MATCH, PAIR, HUB];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const R_HUBS = 5, PAIRS = 8;

// Exact W(k, r): vertices and edges, with the perfect matching marked.
function graph(cx, cy, rx, ry, px0, px1, py, gap, leafLen) {
  const hubs = [], leaves = [], pv = [];
  for (let i = 0; i < R_HUBS; i++) {
    const th = -Math.PI / 2 + 2 * Math.PI * i / R_HUBS; // ring of hubs (ellipse)
    const x = cx + rx * Math.cos(th), y = cy + ry * Math.sin(th);
    hubs.push([x, y]);
    const dx = (x - cx) * 1.6, dy = y - cy - 1.4 * ry, n = Math.hypot(dx, dy);
    leaves.push([x + leafLen * dx / n, y + leafLen * dy / n]);
  }
  for (let j = 0; j < PAIRS; j++) {
    const t = j / (PAIRS - 1), mx = px0 + t * (px1 - px0), my = py - 26 * Math.sin(Math.PI * t);
    pv.push([mx - gap / 2, my], [mx + gap / 2, my]);
  }
  const E = [];
  for (let a = 0; a < R_HUBS; a++) for (let b = a + 1; b < R_HUBS; b++) E.push(['clique', hubs[a], hubs[b], a, b]);
  for (let a = 0; a < R_HUBS; a++) E.push(['leaf', hubs[a], leaves[a], a, -1 - a]);
  for (let a = 0; a < R_HUBS; a++) pv.forEach((v, q) => E.push(['spoke', hubs[a], v, a, 100 + q]));
  for (let j = 0; j < PAIRS; j++) E.push(['pair', pv[2 * j], pv[2 * j + 1], 100 + 2 * j, 101 + 2 * j]);
  return { hubs, leaves, pv, E };
}
function check(g = graph(860, 128, 78, 44, 600, 1120, 330, 26, 50)) {
  const k = R_HUBS + PAIRS, nV = g.hubs.length + g.leaves.length + g.pv.length;
  if (nV !== 2 * k) throw new Error('W(k,r) has 2k vertices');
  const count = (t) => g.E.filter((e) => e[0] === t).length;
  if (count('clique') !== R_HUBS * (R_HUBS - 1) / 2 || count('leaf') !== R_HUBS || count('spoke') !== R_HUBS * 2 * PAIRS || count('pair') !== PAIRS) throw new Error('edge classes');
  const matched = new Set(); let m = 0;
  for (const e of g.E) if (e[0] === 'leaf' || e[0] === 'pair') { for (const v of [e[3], e[4]]) { if (matched.has(v)) throw new Error('not a matching'); matched.add(v); } m++; }
  if (m !== k || matched.size !== 2 * k) throw new Error('highlighted edges must form a perfect matching of size k');
}

function drawGraph(g, s = 1, labels = true) {
  check(g);
  const L = (a, b, col, w, op) => `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${col}" stroke-width="${(w * s).toFixed(2)}" stroke-opacity="${op}" stroke-linecap="round"/>`;
  let o = '';
  for (const e of g.E) if (e[0] === 'spoke') o += L(e[1], e[2], dim, 0.9, 0.32);
  for (const e of g.E) if (e[0] === 'clique') o += L(e[1], e[2], HUB, 2.2, 0.9);
  for (const e of g.E) if (e[0] === 'leaf' || e[0] === 'pair') o += L(e[1], e[2], MATCH, 4.6, 1);
  for (const v of g.pv) o += `<circle cx="${v[0].toFixed(1)}" cy="${v[1].toFixed(1)}" r="${(5.2 * s).toFixed(1)}" fill="${PAIR}"/>`;
  for (const v of g.leaves) o += `<circle cx="${v[0].toFixed(1)}" cy="${v[1].toFixed(1)}" r="${(5.6 * s).toFixed(1)}" fill="#1a1420" stroke="${PAIR}" stroke-width="${(2 * s).toFixed(1)}"/>`;
  for (const v of g.hubs) o += `<circle cx="${v[0].toFixed(1)}" cy="${v[1].toFixed(1)}" r="${(10 * s).toFixed(1)}" fill="${HUB}" stroke="#1a1420" stroke-width="${(2 * s).toFixed(1)}"/>`;
  if (labels) {
    const top = Math.min(...g.leaves.map((v) => v[1]));
    const hl = Math.min(...g.hubs.map((v) => v[0]));
    o += text(hl - 75, g.hubs[0][1] + 34, 'hubs, all joined', 14, HUB, 'end', 'bold');
    o += text(hl - 75, g.hubs[0][1] + 52, 'to each other', 14, HUB, 'end', 'bold');
    o += text(Math.max(...g.leaves.map((v) => v[0])) + 14, top + 22, 'one private leaf', 14, PAIR, 'start', 'bold');
    o += text(Math.max(...g.leaves.map((v) => v[0])) + 14, top + 40, 'per hub', 14, PAIR, 'start', 'bold');
    const last = g.pv[g.pv.length - 1];
    o += text(last[0], last[1] + 34, 'every hub meets both ends of every pair', 13, dim, 'end');
    o += text(g.pv[0][0], g.pv[0][1] + 34, 'thick: a perfect matching', 13, MATCH, 'start', 'bold');
  }
  return o;
}

const draw = () => {
  let s = text(40, 72, 'Hubs, pairs and', 32, ink, 'start', 'bold');
  s += text(40, 108, 'private leaves', 32, ink, 'start', 'bold');
  s += text(40, 152, 'For a large matching number, the graphs', 15, ink);
  s += text(40, 173, 'with the smallest Randić index have this', 15, ink);
  s += text(40, 194, 'shape: a small clique of hubs, each joined', 15, ink);
  s += text(40, 215, 'to both ends of the remaining matching', 15, ink);
  s += text(40, 236, 'edges and to one leaf of its own.', 15, ink);
  s += text(40, 300, 'Main theorem, for each fixed exponent', 12, dim);
  s += text(40, 316, 'between 0 and 1 and all large matching numbers.', 12, dim);
  s += text(40, 332, 'Schematic: the number of hubs grows with the matching.', 12, dim);
  s += drawGraph(graph(860, 128, 78, 44, 600, 1120, 330, 26, 50));
  return s;
};

const description = 'Banner for a paper on which graphs minimise the Randić index, a sum over edges used in chemistry to measure branching, when the size of the largest set of disjoint edges (the matching number) is fixed. Headline: Hubs, pairs and private leaves. Text: for a large matching number, the graphs with the smallest Randić index have this shape: a small clique of hubs, each joined to both ends of the remaining matching edges and to one leaf of its own. On the right is an exact drawing of such a graph with five amber hub vertices arranged in a ring and all joined to each other; each hub has one pendant leaf (an open green circle) attached by a thick pink edge. Below, eight pairs of green vertices lie along a gentle arc, each pair joined by a thick pink edge, and thin grey lines join every hub to both ends of every pair. The thick pink edges together form a perfect matching. Labels: hubs, all joined to each other; one private leaf per hub; every hub meets both ends of every pair; thick: a perfect matching. The note says this is the main theorem for each fixed exponent between 0 and 1 and all large matching numbers, and that the drawing is schematic because the number of hubs grows with the matching number.';

const thumbnailHero = () => {
  const g = graph(860, 128, 78, 44, 600, 1120, 330, 26, 50);
  return `<div class="eq-label">GRAPH THEORY · RANDIĆ INDEX</div>
  <svg viewBox="570 30 580 330" style="width:100%;height:200px" aria-label="A ring of five joined hub vertices, each with one pendant leaf, above eight matched pairs whose ends are all joined to every hub; the leaf edges and pair edges form a perfect matching.">${drawGraph(g, 1.3, false)}</svg>
  <div class="eq">windmills with private leaves</div>
  <div class="note">proved for large matching number · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
