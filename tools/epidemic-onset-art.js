'use strict';
// Banner for epidemic-onset-not-sharp (DOI 10.5281/zenodo.25133920).
// "This image helps the reader understand" that a person's single recovery clock, shared by all of their contacts, makes
// infection cross a small undirected graph slightly more easily one way than the other; that chaining such connectors
// between many satellite communities and two centres turns this into a random global outcome; and that, at one and the
// same infection rate, the outbreak is then either negligible or reaches about 43% of people, each with a fixed chance.
// Sources: Figure 1(b) of the paper (the seven-vertex connector: K7 minus the triangle 012, the 4-cycle 3456 and the edge
// 03; terminals 0 and 3) and equation (5) (crossing probabilities 22326/41472 from 0 to 3 and 22319/41472 from 3 to 0 at
// r = 1); Figure 2 (satellites, left and right centres, two ordinary edges crossed with probability G); Theorem 2 and
// Section 4.4 (limits 0 and B4/2 = 0.42705 with probabilities 1 - G and G, G = 0.397437 at r = 1). check() rebuilds the
// connector, recomputes both crossing probabilities exactly by the closed-cut recursion (6) and recomputes G and B4/2 from
// the closed forms u = (sqrt 5 - 1)/2 and z = sqrt 2 - 1. Counts of satellites and chains are schematic.
// Reference: house layout of tools/discoveries-groups-art.js (two-line headline, short text and caveat on the left;
// labelled diagram on the right; dark ground; amber, rose and mint ink).
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [MINT, AMBER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Figure 1(b): K7 minus triangle 012, 4-cycle 3456 and edge 03.
const EDGES = [[0, 4], [0, 5], [0, 6], [1, 3], [1, 4], [1, 5], [1, 6], [2, 3], [2, 4], [2, 5], [2, 6], [3, 5], [4, 6]];
const ANGLE = [180, 128.6, 77.1, 25.7, -25.7, -77.1, -128.6];

// exact rationals with BigInt
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const fr = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
const add = (x, y) => fr(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const sub = (x, y) => fr(x[0] * y[1] - y[0] * x[1], x[1] * y[1]);
const mul = (x, y) => fr(x[0] * y[0], x[1] * y[1]);
// Probability that infection started at x reaches y inside the connector, at contact rate r = 1 (recursion (6)).
function reach(x, y) {
  const n = 7, nb = Array.from({ length: n }, () => new Set());
  for (const [a, b] of EDGES) { nb[a].add(b); nb[b].add(a); }
  const Q = (D, U) => { let q = fr(1n); for (let v = 0; v < n; v++) if (D & (1 << v)) { let k = 0; for (const w of nb[v]) if (U & (1 << w)) k++; q = mul(q, fr(1n, BigInt(1 + k))); } return q; };
  const all = (1 << n) - 1, f = new Map();
  const sets = []; for (let W = 0; W <= all; W++) if ((W & (1 << x)) && !(W & (1 << y))) sets.push(W);
  sets.sort((a, b) => popc(a) - popc(b));
  let total = fr(0n);
  for (const W of sets) {
    let v = Q(W, all & ~W);
    for (const [S, fs] of f) if ((S & W) === S && S !== W) v = sub(v, mul(fs, Q(W & ~S, all & ~W)));
    f.set(W, v); total = add(total, v);
  }
  return sub(fr(1n), total);
}
function popc(m) { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; }
function constants() {
  const u = (Math.sqrt(5) - 1) / 2, z = Math.SQRT2 - 1, p = 0.5;
  const B3 = 1 - u ** 3, B4 = 1 - u ** 4, A3 = 1 - (1 - z ** 4) / (4 * (1 - z)); // P uniform on [0,1] at r = 1
  const G = 1 - (1 - B3 * p * A3) ** 2;
  return { G, large: B4 / 2 };
}
function check() {
  const deg = Array(7).fill(0); for (const [a, b] of EDGES) { deg[a]++; deg[b]++; }
  if (EDGES.length !== 13 || JSON.stringify(deg) !== JSON.stringify([3, 4, 4, 3, 4, 4, 4])) throw new Error('connector differs from Figure 1(b)');
  const hp = reach(0, 3), hm = reach(3, 0);
  if (hp[0] * 41472n !== 22326n * hp[1] || hm[0] * 41472n !== 22319n * hm[1]) throw new Error('crossing probabilities differ from equation (5)');
  const { G, large } = constants();
  if (Math.abs(G - 0.397437) > 5e-7 || Math.abs(large - 0.42705) > 5e-6) throw new Error('G or B4/2 differ from Section 4.4');
  if ((1 - G).toFixed(2) !== '0.60' || G.toFixed(2) !== '0.40' || Math.round(100 * large) !== 43) throw new Error('outcome labels');
  return { G, large };
}

function connector(cx, cy, R, s = 1, labels = true) {
  const P = ANGLE.map((a) => [cx + R * Math.cos(a * Math.PI / 180), cy - R * Math.sin(a * Math.PI / 180)]);
  let o = '';
  // the two directions: an upper arc from 0 to 3 (slightly more likely) and a lower arc from 3 to 0
  const [x0, y0] = P[0], [x3, y3] = P[3];
  o += `<path d="M${(x0 - 4 * s).toFixed(1)} ${(y0 - 16 * s).toFixed(1)}Q${cx.toFixed(1)} ${(cy - R - 46 * s).toFixed(1)} ${(x3 + 6 * s).toFixed(1)} ${(y3 - 16 * s).toFixed(1)}" fill="none" stroke="${MINT}" stroke-width="${(2.6 * s).toFixed(1)}"/>`;
  o += `<path d="M${(x3 + 6 * s).toFixed(1)} ${(y3 - 16 * s).toFixed(1)}l${(-11 * s).toFixed(1)} ${(-3 * s).toFixed(1)}l${(5 * s).toFixed(1)} ${(-8 * s).toFixed(1)}z" fill="${MINT}"/>`;
  o += `<path d="M${(x3 + 8 * s).toFixed(1)} ${(y3 + 22 * s).toFixed(1)}Q${cx.toFixed(1)} ${(cy + R + 46 * s).toFixed(1)} ${(x0 - 4 * s).toFixed(1)} ${(y0 + 16 * s).toFixed(1)}" fill="none" stroke="${ROSE}" stroke-width="${(2.0 * s).toFixed(1)}" stroke-dasharray="${(5 * s).toFixed(1)} ${(4 * s).toFixed(1)}"/>`;
  o += `<path d="M${(x0 - 4 * s).toFixed(1)} ${(y0 + 16 * s).toFixed(1)}l${(3 * s).toFixed(1)} ${(-10 * s).toFixed(1)}l${(7 * s).toFixed(1)} ${(7 * s).toFixed(1)}z" fill="${ROSE}"/>`;
  for (const [a, b] of EDGES) o += `<line x1="${P[a][0].toFixed(1)}" y1="${P[a][1].toFixed(1)}" x2="${P[b][0].toFixed(1)}" y2="${P[b][1].toFixed(1)}" stroke="${dim}" stroke-opacity="0.7" stroke-width="${(1.3 * s).toFixed(1)}"/>`;
  // external edges of the terminals
  o += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 - 22 * s).toFixed(1)}" y2="${y0.toFixed(1)}" stroke="${AMBER}" stroke-width="${(2 * s).toFixed(1)}"/>`;
  o += `<line x1="${x3.toFixed(1)}" y1="${y3.toFixed(1)}" x2="${(x3 + 22 * s).toFixed(1)}" y2="${(y3 - 6 * s).toFixed(1)}" stroke="${AMBER}" stroke-width="${(2 * s).toFixed(1)}"/>`;
  P.forEach(([x, y], i) => {
    const term = i === 0 || i === 3;
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((term ? 7.5 : 5.5) * s).toFixed(1)}" fill="${term ? AMBER : '#2a2231'}" stroke="${term ? GROUND : dim}" stroke-width="${(1.4 * s).toFixed(1)}"/>`;
  });
  if (labels) {
    o += text(x0 + 1, y0 + 4.5, '0', 11, GROUND, 'middle', 'bold');
    o += text(x3 + 1, y3 + 4.5, '3', 11, GROUND, 'middle', 'bold');
    o += text(cx, cy - R - 34, '0 to 3: 22326/41472', 13, MINT, 'middle', 'bold');
    o += text(cx, cy + R + 44, '3 to 0: 22319/41472', 13, ROSE, 'middle', 'bold');
    o += text(cx, cy + R + 62, 'one connector, crossed', 12, dim, 'middle');
    o += text(cx, cy + R + 77, 'slightly more easily one way', 12, dim, 'middle');
  }
  return o;
}

function construction(x0, yMid, s = 1, labels = true) {
  let o = '';
  const sw = 56 * s, sh = 22 * s, cw = 70 * s, ch = 30 * s, rows = [-44, 0, 44].map((d) => yMid + d * s);
  const lx = x0, lc = x0 + 84 * s, rc = lc + cw + 40 * s, rx = rc + cw + 28 * s;
  const box = (x, y, w, h, c, fill = '#2a2231') => `<rect x="${x.toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(5 * s).toFixed(1)}" fill="${fill}" stroke="${c}" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
  const arrow = (xa, ya, xb, yb, c) => {
    const ang = Math.atan2(yb - ya, xb - xa), L = 8 * s;
    const p1 = [xb - L * Math.cos(ang - 0.45), yb - L * Math.sin(ang - 0.45)], p2 = [xb - L * Math.cos(ang + 0.45), yb - L * Math.sin(ang + 0.45)];
    return `<line x1="${xa.toFixed(1)}" y1="${ya.toFixed(1)}" x2="${xb.toFixed(1)}" y2="${yb.toFixed(1)}" stroke="${c}" stroke-width="${(2.2 * s).toFixed(1)}"/><path d="M${xb.toFixed(1)} ${yb.toFixed(1)}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}z" fill="${c}"/>`;
  };
  for (const y of rows) {
    o += arrow(lx + sw, y, lc - 2 * s, yMid + (y - yMid) * 0.25, MINT);
    o += arrow(rc + cw, yMid + (y - yMid) * 0.25, rx - 2 * s, y, MINT);
  }
  for (const y of rows) { o += box(lx, y, sw, sh, dim); o += box(rx, y, sw, sh, dim); }
  o += box(lc, yMid, cw, ch, MINT, '#22302c'); o += box(rc, yMid, cw, ch, MINT, '#22302c');
  for (const d of [-4, 4]) o += `<line x1="${(lc + cw).toFixed(1)}" y1="${(yMid + d * s).toFixed(1)}" x2="${rc.toFixed(1)}" y2="${(yMid + d * s).toFixed(1)}" stroke="${AMBER}" stroke-width="${(2.2 * s).toFixed(1)}"/>`;
  if (labels) {
    o += text(lx + sw / 2, rows[0] - 22, 'satellites', 12.5, dim, 'middle', 'bold');
    o += text(rx + sw / 2, rows[0] - 22, 'satellites', 12.5, dim, 'middle', 'bold');
    o += text(lc + cw / 2, yMid + 4, 'left centre', 11, ink, 'middle');
    o += text(rc + cw / 2, yMid + 4, 'right centre', 11, ink, 'middle');
    o += text((lc + cw + rc) / 2, yMid - 40, 'two edges,', 12, AMBER, 'middle', 'bold');
    o += text((lc + cw + rc) / 2, yMid - 25, 'crossed with prob. G', 12, AMBER, 'middle', 'bold');
    o += text((lx + rx + sw) / 2, rows[2] + 34, 'chains of connectors carry infection inwards', 12, dim, 'middle');
    o += text((lx + rx + sw) / 2, rows[2] + 49, 'on the left and outwards on the right', 12, dim, 'middle');
  }
  return o;
}

function outcomes(x0, x1, y, G, large, s = 1, labels = true) {
  const w = x1 - x0, ws = w * (1 - G), h = 24 * s;
  let o = `<rect x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${(ws - 3 * s).toFixed(1)}" height="${h.toFixed(1)}" rx="${(4 * s).toFixed(1)}" fill="${MINT}" fill-opacity="0.35" stroke="${MINT}" stroke-width="${(1.2 * s).toFixed(1)}"/>`;
  o += `<rect x="${(x0 + ws).toFixed(1)}" y="${y.toFixed(1)}" width="${(w - ws).toFixed(1)}" height="${h.toFixed(1)}" rx="${(4 * s).toFixed(1)}" fill="${ROSE}" fill-opacity="0.75"/>`;
  if (labels) {
    o += text(x0, y - 30, 'One infection rate, two outcomes in the limit', 13, ink, 'start', 'bold');
    o += text(x0, y - 9, `small outbreak (prob. ${(1 - G).toFixed(2)})`, 12.5, MINT, 'start', 'bold');
    o += text(x0 + ws, y - 9, `about ${Math.round(100 * large)}% infected (prob. ${G.toFixed(2)})`, 12.5, ROSE, 'start', 'bold');
  }
  return o;
}

const draw = () => {
  const { G, large } = check();
  let s = '';
  s += text(40, 72, 'One shared recovery clock', 32, ink, 'start', 'bold');
  s += text(40, 108, 'tips a network both ways', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Aldous asked whether every contact network has', 15, ink);
  s += text(40, 173, 'one predictable tipping point for an epidemic.', 15, ink);
  s += text(40, 194, 'With exactly four contacts each, it need not: at', 15, ink);
  s += text(40, 215, 'one infection rate an outbreak can stay tiny or', 15, ink);
  s += text(40, 236, 'reach about 43% of people. One recovery clock per', 15, ink);
  s += text(40, 257, 'person makes some routes slightly one-way. With', 15, ink);
  s += text(40, 278, 'three contacts or fewer this cannot happen.', 15, ink);
  s += text(40, 320, 'An existence proof on astronomically large, finely', 12, dim);
  s += text(40, 336, 'tuned networks of identical people with exponential', 12, dim);
  s += text(40, 352, 'recovery; not a model of any real population.', 12, dim);
  s += connector(655, 140, 44);
  s += construction(800, 136);
  s += outcomes(600, 1150, 330, G, large);
  return s;
};

const description = 'Banner for a paper on whether every contact network has a sharp epidemic threshold. Headline: One shared recovery clock tips a network both ways. Text: Aldous asked whether every contact network has one predictable tipping point for an epidemic; with exactly four contacts each it need not, since at one infection rate an outbreak can stay tiny or reach about 43% of people; one recovery clock per person makes some routes slightly one-way; with three contacts or fewer this cannot happen. A note says that this is an existence proof on astronomically large, finely tuned networks of identical people with exponential recovery, not a model of any real population. On the right, a seven-point graph (the connector of Figure 1 of the paper) has two amber end points marked 0 and 3; an arc labelled "0 to 3: 22326/41472" runs over it and a dashed arc labelled "3 to 0: 22319/41472" under it, with the caption "one connector, crossed slightly more easily one way". Beside it, after Figure 2 of the paper, three boxes labelled satellites on each side are joined by arrows into a box labelled left centre and out of a box labelled right centre; the two centres are joined by two amber edges labelled "two edges, crossed with prob. G". Below, a bar split into a mint part labelled "small outbreak (prob. 0.60)" and a rose part labelled "about 43% infected (prob. 0.40)", under the heading "One infection rate, two outcomes in the limit".';

const thumbnailHero = () => {
  const { G, large } = check();
  return `<div class="eq-label">SIR EPIDEMICS · NETWORKS · THRESHOLDS</div>
  <svg viewBox="572 36 598 330" style="width:100%;height:200px" aria-label="A seven-point graph with arcs showing it is crossed slightly more easily one way; beside it satellites joined to two centres by arrows, the centres linked by two edges; below, a bar split into a larger part for a small outbreak and a smaller part for a large one.">${connector(655, 140, 44, 1, false)}${construction(800, 136, 1, false)}${outcomes(600, 1150, 330, G, large, 1, false)}</svg>
  <div class="eq">same rate, small or large outbreak</div>
  <div class="note">four-regular counterexample · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
