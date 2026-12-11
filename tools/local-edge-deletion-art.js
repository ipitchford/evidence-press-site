'use strict';
// Banner for local-edge-deletion-chromatic-budgets (DOI 10.5281/zenodo.25091168).
// "This image helps the reader understand" that one block of the expanding-layer graph (Theorem 5.1, a = 1, Figure 2 of the
// paper) needs four colours, yet deleting the edges incident with the coarse middle layer leaves it bipartite: every remaining
// edge joins the two sides (negative heights with the pole P-, positive heights with the pole P+).
// Source: the block is built exactly by the rule of code/indep_checks.py (layers(1, 4, 2)): heights h = -2..2, mesh points of
// the square boundary with L = 2^|h| M, M = 4; vertices at heights h, k with |h + k| <= 1 adjacent when
// |u_c L' + v_c L| min(L, L') <= 3 L L' in both coordinates; P+ joined to height -2, P- to height 2, poles adjacent.
// check() asserts the recorded counts (418 vertices, 4713 edges, 1160 edges incident with height 0; code/results/indep_checks.txt)
// and that every edge not incident with height 0 joins the two sides. Not 3-colourable and 4-colourable are SAT results recorded
// in the same file; the banner does not recompute them. All vertices, all pole edges and all edges inside the middle layer are
// drawn; other edges are a deterministic sample (every edge from every fourth vertex of the coarser layer), stated in the description.
// Reference: 48-vertex cubic counterexample (an exact graph with a clear hierarchy), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const PLUM = '#f2a7d8', MINT = '#9fe0c3', AMBER = '#f0c987';
const colors = [PLUM, MINT, AMBER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

const M = 4, R = 2;
function build() {
  const pts = [], byh = new Map();
  for (let h = -R; h <= R; h++) {
    const L = 2 ** Math.abs(h) * M;
    for (let x = -L; x <= L; x++) for (let y = -L; y <= L; y++) {
      if (Math.max(Math.abs(x), Math.abs(y)) !== L) continue;
      if (!byh.has(h)) byh.set(h, []);
      byh.get(h).push(pts.length); pts.push({ u: [x, y], h, L });
    }
  }
  const n = pts.length, E = [];
  for (let i = 0; i < n; i++) {
    const { u, h, L } = pts[i];
    for (const k of [-h - 1, -h, -h + 1]) {
      for (const j of byh.get(k) || []) {
        if (j <= i) continue;
        const v = pts[j].u, L2 = pts[j].L, m = Math.min(L, L2);
        if (u.every((uc, c) => Math.abs(uc * L2 + v[c] * L) * m <= 3 * L * L2)) E.push([i, j]);
      }
    }
  }
  const Pp = n, Pm = n + 1;
  for (const i of byh.get(-R)) E.push([i, Pp]);
  for (const i of byh.get(R)) E.push([i, Pm]);
  E.push([Pp, Pm]);
  return { pts, byh, E, Pp, Pm, n: n + 2 };
}
const G = build();
const side = (i) => (i === G.Pp ? 1 : i === G.Pm ? -1 : Math.sign(G.pts[i].h));
const isCut = ([a, b]) => (a < G.pts.length && G.pts[a].h === 0) || (b < G.pts.length && G.pts[b].h === 0);
function check() {
  if (G.n !== 418 || G.E.length !== 4713) throw new Error('block size differs from code/results/indep_checks.txt');
  const cut = G.E.filter(isCut);
  if (cut.length !== 1160) throw new Error('height-0 edge count');
  for (const e of G.E) if (!isCut(e) && side(e[0]) * side(e[1]) !== -1) throw new Error('remaining edge inside one side');
}

// Geometry: square centres left to right for h = -2..2, poles at the ends.
function layout(x0, x1, cy, sq) {
  const gap = (x1 - x0 - 2 * 0.55 * sq - 5 * sq) / 4 - 0.0;
  const cx = {}; let x = x0 + 0.55 * sq + sq / 2;
  for (let h = -R; h <= R; h++) { cx[h] = x; x += sq + Math.max(gap, 0); }
  const pos = (i) => {
    if (i === G.Pp) return [x0, cy];
    if (i === G.Pm) return [x1, cy];
    const { u, h, L } = G.pts[i];
    return [cx[h] + (u[0] / L) * sq / 2, cy - (u[1] / L) * sq / 2];
  };
  return { cx, pos };
}
const f1 = (v) => v.toFixed(1);
function block(x0, x1, cy, sq, s = 1, labels = true) {
  check();
  const { cx, pos } = layout(x0, x1, cy, sq);
  const col = (i) => (i < G.pts.length && G.pts[i].h === 0 ? AMBER : side(i) > 0 ? PLUM : MINT);
  let o = '';
  // Cut band behind the middle layer.
  o += `<rect x="${f1(cx[0] - sq / 2 - 9 * s)}" y="${f1(cy - sq / 2 - 26 * s)}" width="${f1(sq + 18 * s)}" height="${f1(sq + 52 * s)}" rx="${f1(10 * s)}" fill="${AMBER}" fill-opacity="0.10" stroke="${AMBER}" stroke-opacity="0.45" stroke-width="${f1(1.2 * s)}" stroke-dasharray="${f1(4 * s)} ${f1(4 * s)}"/>`;
  // Pole-pole edge: arc over the row.
  const [ax, ay] = pos(G.Pp), [bx, by] = pos(G.Pm);
  o += `<path d="M${f1(ax)} ${f1(ay)}C${f1(ax + 40 * s)} ${f1(cy - sq * 1.55)} ${f1(bx - 40 * s)} ${f1(cy - sq * 1.55)} ${f1(bx)} ${f1(by)}" fill="none" stroke="${dim}" stroke-opacity="0.55" stroke-width="${f1(1.3 * s)}"/>`;
  // Edges: pole fans (all), middle-layer chords (all), others sampled from every fourth vertex of the coarser layer.
  const coarse = ([a, b]) => (G.pts[a].L <= G.pts[b].L ? a : b);
  const idx = new Map(); for (const [, list] of G.byh) list.forEach((i, k) => idx.set(i, k));
  let fans = '', chords = '', arcs = '', cutArcs = '';
  const seen = new Set();
  for (const e of G.E) {
    const [a, b] = e;
    const [xa, ya] = pos(a), [xb, yb] = pos(b);
    if (a >= G.pts.length || b >= G.pts.length) {
      if (a === G.Pp && b === G.Pm) continue;
      fans += `M${f1(xa)} ${f1(ya)}L${f1(xb)} ${f1(yb)}`; continue;
    }
    const ha = G.pts[a].h, hb = G.pts[b].h;
    if (ha === 0 && hb === 0) { chords += `M${f1(xa)} ${f1(ya)}L${f1(xb)} ${f1(yb)}`; continue; }
    const c = coarse(e);
    if (idx.get(c) % 4 !== 0 || seen.has(c + ':' + (ha + hb))) continue;
    seen.add(c + ':' + (ha + hb));
    const dip = cy + sq / 2 + (16 + 0.20 * Math.abs(xb - xa)) * s;
    const d = `M${f1(xa)} ${f1(ya)}Q${f1((xa + xb) / 2)} ${f1(dip)} ${f1(xb)} ${f1(yb)}`;
    if (isCut(e)) cutArcs += d; else arcs += d;
  }
  o += `<path d="${fans}" stroke="${dim}" stroke-opacity="0.22" stroke-width="${f1(0.6 * s)}" fill="none"/>`;
  o += `<path d="${arcs}" stroke="${ink}" stroke-opacity="0.20" stroke-width="${f1(0.7 * s)}" fill="none"/>`;
  o += `<path d="${cutArcs}" stroke="${AMBER}" stroke-opacity="0.55" stroke-width="${f1(0.8 * s)}" fill="none"/>`;
  o += `<path d="${chords}" stroke="${AMBER}" stroke-opacity="0.38" stroke-width="${f1(0.7 * s)}" fill="none"/>`;
  // Vertices.
  for (let i = 0; i < G.pts.length; i++) {
    const [x, y] = pos(i), r = (G.pts[i].L === 4 ? 2.6 : G.pts[i].L === 8 ? 2.0 : 1.5) * s;
    o += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${col(i)}"/>`;
  }
  for (const p of [G.Pp, G.Pm]) {
    const [x, y] = pos(p);
    o += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(7 * s)}" fill="${col(p)}" stroke="#1a1420" stroke-width="${f1(1.5 * s)}"/>`;
  }
  if (labels) {
    o += text(ax, ay + 30, 'P+', 15, PLUM, 'middle', 'bold');
    o += text(bx, by + 30, 'P−', 15, MINT, 'middle', 'bold');
    o += text(cx[0], cy - sq / 2 - 34, 'cut: delete these edges', 14, AMBER, 'middle', 'bold');
    o += text(cx[-2], cy - sq / 2 - 12, 'finer', 12.5, dim, 'middle');
    o += text(cx[2], cy - sq / 2 - 12, 'finer', 12.5, dim, 'middle');
    o += text(cx[0], cy + sq / 2 + 21, 'coarse', 12.5, AMBER, 'middle');
    o += text((cx[-2] + cx[-1]) / 2, 372, 'one side (with P−)', 13, MINT, 'middle', 'bold');
    o += text((cx[1] + cx[2]) / 2, 372, 'other side (with P+)', 13, PLUM, 'middle', 'bold');
    o += text(cx[0], 372, 'arcs: nearly opposite points', 12, dim, 'middle');
  }
  return o;
}

const draw = () => {
  let s = text(40, 72, 'Infinitely many colours,', 30, ink, 'start', 'bold');
  s += text(40, 106, 'almost bipartite locally', 30, ink, 'start', 'bold');
  s += text(40, 150, 'One block of the expanding-layer graph:', 15, ink);
  s += text(40, 171, 'square meshes refine away from the centre,', 15, ink);
  s += text(40, 192, 'and edges join nearly opposite points of', 15, ink);
  s += text(40, 213, 'mirror-image layers. It needs four colours,', 15, ink);
  s += text(40, 234, 'yet deleting every edge that touches the', 15, ink);
  s += text(40, 255, 'coarse middle layer leaves it bipartite.', 15, ink);
  s += text(40, 316, 'Exact vertices and pole edges; other', 12, dim);
  s += text(40, 332, 'edges sampled. Blocks with finer meshes', 12, dim);
  s += text(40, 348, 'keep four colours after finite deletion.', 12, dim);
  s += block(520, 1165, 190, 92);
  return s;
};

const description = 'Banner for a paper classifying the edge-deletion budgets that allow a graph of infinite chromatic number. Headline: Infinitely many colours, almost bipartite locally. Text: one block of the expanding-layer graph; square meshes refine away from the centre, and edges join nearly opposite points of mirror-image layers; it needs four colours, yet deleting every edge that touches the coarse middle layer leaves it bipartite. On the right, five square rings of dots in a row (the layers at heights minus two to two), coarse in the middle and finer towards both ends, with a pole at each end: the left pole P+ is joined by a fan of lines to every vertex of the leftmost layer, the right pole P− to every vertex of the rightmost layer, and an arc over the row joins the two poles. The middle layer and its edges are amber inside a dashed band labelled "cut: delete these edges"; chords through the middle square join nearly opposite points. Arcs below the row join nearly opposite points of mirror-image layers. Left-hand layers and P− are green ("one side (with P−)"), right-hand layers and P+ are pink ("other side (with P+)"); labels below the row say so, and a middle caption reads "arcs: nearly opposite points"; after the cut every remaining edge joins the two sides. Vertices, pole edges and middle-layer chords are drawn exactly from the construction checked in the paper (mesh parameter four, two heights on each side: 418 vertices and 4713 edges, 1160 of them touching the middle layer); the other edges are a deterministic sample. A finite check found this block not 3-colourable and 4-colourable. Together, blocks with finer and finer meshes keep four colours after any finite edge deletion under a logarithmic budget.';

const thumbnailHero = () => `<div class="eq-label">GRAPH THEORY · LOCAL EDGE DELETION</div>
  <svg viewBox="500 70 685 260" style="width:100%;height:200px" aria-label="Five square rings of dots in a row, coarse in the middle and finer towards the ends, with a pole at each end; the middle ring and its edges are highlighted as the cut that leaves the rest bipartite.">${block(520, 1165, 190, 92, 1.2, false)}</svg>
  <div class="eq">β(f) = 0 decides</div>
  <div class="note">exact classification · ⌊t⌋ + 3 colours under power budgets</div>`;

module.exports = { draw, colors, description, thumbnailHero, check };
