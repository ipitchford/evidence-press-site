'use strict';
// Banner for when-shifted-variables-collide (DOI 10.5281/zenodo.25091886).
// "This image helps the reader understand" the basic picture of the paper: each vertex of a graph carries a variable that can
// move; neighbours in the graph may never take the same value; a coincidence of non-neighbours is an allowed collision; and a
// common shift moves every variable by the same amount, which changes no coincidence (Section 1 and Figure 1 of the paper).
// Source: the graph is the complement of the hexagon (vertex i joined to i+2, i+3, i+4 mod 6; nine edges), the graph of
// Proposition 4.9. Its independent sets are pairs of hexagon neighbours, so the two highlighted beads (hexagon neighbours,
// not joined in the graph) may meet. The common shift is x_i -> x_i + z. check() asserts the edge count, that the meeting pair
// is not an edge, that no edge joins two beads at the same height, and that every bead moves by the same amount.
// Drawing only: bead heights are illustrative positions, not data. No numbers appear on the image.
// Reference: binary tomography / exact plotted geometry (one highlighted relation on a dark ground), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', SKY = '#9cc8f0', MINT = '#9fe0c3', PLUM = '#f2a7d8', CORAL = '#f0a08a', LILAC = '#c9b3f2';
const colors = [AMBER, SKY, MINT];
const VCOL = [AMBER, AMBER, SKY, MINT, PLUM, LILAC];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const N = 6;
// Complement of the hexagon: i ~ j iff their distance around the hexagon is 2 or 3.
const dist = (i, j) => Math.min((i - j + N) % N, (j - i + N) % N);
const EDGES = [];
for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(i, j) >= 2) EDGES.push([i, j]);
const MEET = [0, 1];
// Bead heights on a 0..1 scale (1 = top), after the shift; SHIFT is the common upward move.
const H = [0.66, 0.66, 0.38, 0.90, 0.26, 0.52];
const SHIFT = 0.22;
function check() {
  if (EDGES.length !== 9) throw new Error('complement of the hexagon has nine edges');
  if (EDGES.some(([a, b]) => a === MEET[0] && b === MEET[1])) throw new Error('meeting pair must not be an edge');
  if (dist(MEET[0], MEET[1]) !== 1) throw new Error('meeting pair must be hexagon neighbours');
  for (const [a, b] of EDGES) if (H[a] === H[b]) throw new Error('neighbours may not meet');
  const same = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (H[i] === H[j]) same.push([i, j]);
  if (same.length !== 1 || same[0][0] !== MEET[0] || same[0][1] !== MEET[1]) throw new Error('exactly one meeting, the highlighted pair');
  if (H.some((h) => h - SHIFT < 0.0 || h > 1)) throw new Error('beads stay on their wires');
}

// The graph on a circle, centre (cx, cy), radius r.
function graph(cx, cy, r, s = 1, labels = true) {
  const P = Array.from({ length: N }, (_, i) => {
    const a = (-90 - 30 + 60 * i) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  let o = '';
  for (const [a, b] of EDGES) {
    o += `<path d="M${P[a][0].toFixed(1)} ${P[a][1].toFixed(1)}L${P[b][0].toFixed(1)} ${P[b][1].toFixed(1)}" stroke="${dim}" stroke-opacity="0.55" stroke-width="${(1.6 * s).toFixed(1)}"/>`;
  }
  const [m0, m1] = MEET.map((k) => P[k]);
  o += `<path d="M${m0[0].toFixed(1)} ${m0[1].toFixed(1)}L${m1[0].toFixed(1)} ${m1[1].toFixed(1)}" stroke="${AMBER}" stroke-width="${(2.2 * s).toFixed(1)}" stroke-dasharray="${(5 * s).toFixed(1)} ${(5 * s).toFixed(1)}"/>`;
  P.forEach(([x, y], i) => {
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(9 * s).toFixed(1)}" fill="${VCOL[i]}" stroke="#1a1420" stroke-width="${(2 * s).toFixed(1)}"/>`;
  });
  if (labels) {
    o += text(cx, cy - r - 30, 'joined dots must not collide', 13, dim, 'middle');
    o += text((m0[0] + m1[0]) / 2, Math.min(m0[1], m1[1]) - 14, 'these two may', 13, AMBER, 'middle', 'bold');
  }
  return { svg: o, P };
}

// Six vertical wires with beads; faint ghosts show the positions before the common shift.
function wires(x0, x1, yTop, yBot, s = 1, labels = true) {
  const step = (x1 - x0) / (N - 1), Y = (h) => yBot - h * (yBot - yTop);
  let o = '';
  for (let i = 0; i < N; i++) {
    const x = x0 + i * step;
    o += `<path d="M${x.toFixed(1)} ${yTop.toFixed(1)}V${yBot.toFixed(1)}" stroke="${dim}" stroke-opacity="0.45" stroke-width="${(1.2 * s).toFixed(1)}"/>`;
  }
  // Common shift: equal parallel strokes from each ghost up to its bead.
  for (let i = 0; i < N; i++) {
    const x = x0 + i * step, y0 = Y(H[i] - SHIFT), y1 = Y(H[i]);
    o += `<circle cx="${x.toFixed(1)}" cy="${y0.toFixed(1)}" r="${(8 * s).toFixed(1)}" fill="none" stroke="${VCOL[i]}" stroke-opacity="0.35" stroke-width="${(1.4 * s).toFixed(1)}"/>`;
    o += `<path d="M${(x + 14 * s).toFixed(1)} ${(y0 - 2 * s).toFixed(1)}V${(y1 + 8 * s).toFixed(1)}" stroke="${ink}" stroke-opacity="0.32" stroke-width="${(1.3 * s).toFixed(1)}"/>`;
    o += `<path d="M${(x + 14 * s).toFixed(1)} ${(y1 + 2 * s).toFixed(1)}l${(-4 * s).toFixed(1)} ${(7 * s).toFixed(1)}h${(8 * s).toFixed(1)}z" fill="${ink}" fill-opacity="0.32"/>`;
  }
  const [a, b] = MEET, ya = Y(H[a]);
  o += `<path d="M${(x0 + a * step).toFixed(1)} ${ya.toFixed(1)}H${(x0 + b * step).toFixed(1)}" stroke="${AMBER}" stroke-width="${(2.2 * s).toFixed(1)}" stroke-dasharray="${(5 * s).toFixed(1)} ${(5 * s).toFixed(1)}"/>`;
  for (let i = 0; i < N; i++) {
    const x = x0 + i * step, y = Y(H[i]);
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(9 * s).toFixed(1)}" fill="${VCOL[i]}" stroke="#1a1420" stroke-width="${(2 * s).toFixed(1)}"/>`;
  }
  if (labels) {
    o += text((x0 + (a + b) / 2 * step), ya - 18, 'allowed collision', 13, AMBER, 'middle', 'bold');
    o += text(x1 + 24, Y(0.5) - 8, 'common', 13, dim, 'start');
    o += text(x1 + 24, Y(0.5) + 9, 'shift', 13, dim, 'start');
  }
  return o;
}

const draw = () => {
  check();
  let s = text(40, 72, 'When do colliding variables', 30, ink, 'start', 'bold');
  s += text(40, 106, 'tell the whole story?', 30, ink, 'start', 'bold');
  s += text(40, 150, 'Give each vertex of a graph a variable.', 15, ink);
  s += text(40, 171, 'Neighbours must not collide; other vertices', 15, ink);
  s += text(40, 192, 'may collide. Moving every variable by the', 15, ink);
  s += text(40, 213, 'same amount changes no collision. The paper', 15, ink);
  s += text(40, 234, 'asks when the obvious collision equations', 15, ink);
  s += text(40, 255, 'are the whole story.', 15, ink);
  s += text(40, 316, 'The graph is the complement of the hexagon', 12, dim);
  s += text(40, 332, '(Proposition 4.9). Bead heights are illustrative.', 12, dim);
  const g = graph(680, 215, 105);
  s += g.svg;
  s += wires(850, 1110, 60, 345);
  return s;
};

const description = 'Banner for a paper on collision ideals of graphs. Headline: When do colliding variables tell the whole story? Text: give each vertex of a graph a variable; neighbours must not collide, other vertices may collide; moving every variable by the same amount changes no collision; the paper asks when the obvious collision equations are the whole story. In the centre, six coloured dots on a circle form the complement of the hexagon: each dot is joined to the three dots that are not next to it around the circle, nine lines in all, with the note "joined dots must not collide". Two dots that sit next to each other on the circle are not joined; a dashed amber line between them is labelled "these two may". On the right, six vertical wires each carry one bead in the colour of a dot. The two amber beads sit at the same height, joined by a dashed amber line labelled "allowed collision"; every other bead is at a different height. Faint rings below each bead show where it was before, and equal faint upward arrows, labelled "common shift", show every bead moved up by the same amount. The bead heights are illustrative, not data; the graph is the one of Proposition 4.9.';

const thumbnailHero = () => {
  check();
  const g = graph(680, 215, 105, 1.2, false);
  return `<div class="eq-label">GRAPHS · COLLISIONS · COMMON SHIFT</div>
  <svg viewBox="550 40 620 320" style="width:100%;height:200px" aria-label="Six dots on a circle joined as the complement of the hexagon, two unjoined neighbours marked in amber, beside six vertical wires whose two amber beads meet at one height while all beads move up together.">${g.svg}${wires(850, 1110, 60, 345, 1.2, false)}</svg>
  <div class="eq">joined dots must not collide</div>
  <div class="note">proved for chordal and weakly chordal graphs · general class open</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
