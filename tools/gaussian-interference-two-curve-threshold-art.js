'use strict';
// Banner for gaussian-interference-two-curve-threshold (DOI 10.5281/zenodo.25212236).
// "This image helps the reader understand" exactly which interference levels keep the simple two-curve Gaussian codes
// optimal for two radio links sharing a band: the shaded set of received-interference pairs (u, w) where the two curves
// give the whole capacity region, its sharp edge (crossed on the diagonal at d* = 2.148, 3.32 dB above noise), the much
// smaller square u, w <= 1/5 covered by the earlier release of 12 December 2026, and the region beyond the edge where
// power switching does better.
// Layout: house layout of the banners (tools/discoveries-groups-art.js, tools/one-queue-first-art.js, read only from
// origin/main): headline, plain statement and caveat in the left column; on the right a labelled diagram. All text goes
// through text(), and checkLabels() keeps every label on the canvas, clear of every other label and of the plotted edge,
// and the left column clear of the diagram.
// Source: Figure 1(A) of the paper and condition (2.3) of Theorem 1: the two curves give the capacity region for small
// gains iff w(u/(1+u))^2 < 1 and u(w/(1+w))^2 < 1. The edge is computed here from (2.3) as w = min(((1+u)/u)^2, edge2(u)),
// where edge2(u) = 1/(sqrt(u) - 1) for u > 1 solves u(w/(1+w))^2 = 1. Axes are logarithmic from 0.01 to 100 noise units,
// as in Figure 1(A). check() asserts that d* solves d^3 = (1+d)^2 and equals 2.147899 to six decimals, that both edge
// branches satisfy the equalities, that the edge is decreasing and meets the diagonal at d*, that the shading agrees with
// (2.3) on a test grid, and that the earlier release's square u, w <= 1/5 lies inside the shaded set.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2';
const colors = [SKY, AMBER, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  // generous Arial widths: bold about 0.6 em per character, regular about 0.53 em
  const w = [...s].length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- source: condition (2.3) of Theorem 1 ----
const ok = (u, w) => w * (u / (1 + u)) ** 2 < 1 && u * (w / (1 + w)) ** 2 < 1;
const edge1 = (u) => ((1 + u) / u) ** 2; // w(u/(1+u))^2 = 1
const edge2 = (u) => (u > 1 ? 1 / (Math.sqrt(u) - 1) : Infinity); // u(w/(1+w))^2 = 1
const edge = (u) => Math.min(edge1(u), edge2(u));
let DSTAR = 2;
for (let i = 0; i < 80; i++) DSTAR -= (DSTAR ** 3 - (1 + DSTAR) ** 2) / (3 * DSTAR ** 2 - 2 * (1 + DSTAR)); // Newton
const LO = -2, HI = 2; // log10 range of both axes, as in Figure 1(A)
const N = 400;
const EDGE = Array.from({ length: N + 1 }, (_, i) => { const u = 10 ** (LO + ((HI - LO) * i) / N); return { u, w: edge(u) }; });

function check() {
  if (Math.abs(DSTAR ** 3 - (1 + DSTAR) ** 2) > 1e-9 || Math.abs(DSTAR - 2.147899) > 5e-7) throw new Error('d* is not the root of d^3 = (1+d)^2');
  for (const u of [0.05, 0.5, 1, 2, 5, 50]) {
    if (Math.abs(edge1(u) * (u / (1 + u)) ** 2 - 1) > 1e-12) throw new Error('edge1 off the equality');
    if (u > 1 && Math.abs(u * (edge2(u) / (1 + edge2(u))) ** 2 - 1) > 1e-12) throw new Error('edge2 off the equality');
  }
  for (let i = 1; i <= N; i++) if (!(EDGE[i].w < EDGE[i - 1].w)) throw new Error('edge not decreasing');
  if (Math.abs(edge(DSTAR) - DSTAR) > 1e-9) throw new Error('edge does not meet the diagonal at d*');
  // the shading (below the edge) is exactly the set where (2.3) holds, on a test grid away from the edge itself
  for (let i = 0; i <= 40; i++) for (let j = 0; j <= 40; j++) {
    const u = 10 ** (LO + (HI - LO) * i / 40), w = 10 ** (LO + (HI - LO) * j / 40);
    if (Math.abs(Math.log10(w / edge(u))) < 1e-9) continue;
    if ((w < edge(u)) !== ok(u, w)) throw new Error('shading disagrees with (2.3) at ' + u + ', ' + w);
  }
  if (!ok(0.2, 0.2)) throw new Error('earlier square must lie inside');
  return true;
}

// ---- geometry ----
const PL = { x0: 652, x1: 952, y0: 345, y1: 45 }; // plot box; 75 px per decade
const PX = (u) => PL.x0 + ((PL.x1 - PL.x0) * (Math.log10(u) - LO)) / (HI - LO);
const PY = (w) => PL.y0 - ((PL.y0 - PL.y1) * (Math.log10(w) - LO)) / (HI - LO);
const clampY = (y) => Math.max(PL.y1, Math.min(PL.y0, y));
const path = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1])).join('');
const EDGEPTS = EDGE.map((P) => [PX(P.u), clampY(PY(P.w))]);
// the drawn edge starts where it enters the plot (w = 100); above that the shaded set continues off the top, as in Figure 1(A)
const EDGELINE = EDGE.filter((P) => P.w <= 10 ** HI).map((P) => [PX(P.u), PY(P.w)]);

function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  const left = LABELS.filter((L) => L.x0 < 100);
  if (left.some((L) => L.x1 > 575)) throw new Error('left column text runs into the diagram');
  // right-hand labels stay off the plotted edge
  for (const L of LABELS.filter((M) => M.x0 >= 590)) {
    for (const [x, y] of EDGEPTS) if (x > L.x0 - 3 && x < L.x1 + 3 && y > L.y0 - 3 && y < L.y1 + 3) throw new Error('label on the edge: ' + L.s);
  }
}

function plot(labels) {
  let o = '';
  // shaded set where (2.3) holds: below the edge
  const fill = [[PL.x0, PL.y0]].concat(EDGEPTS, [[PL.x1, PL.y0]]);
  o += `<path d="${path(fill)}Z" fill="${SKY}" fill-opacity="0.22"/>`;
  // frame and decade ticks
  o += `<rect x="${PL.x0}" y="${PL.y1}" width="${PL.x1 - PL.x0}" height="${PL.y0 - PL.y1}" fill="none" stroke="${dim}" stroke-opacity="0.7" stroke-width="1.4"/>`;
  for (let k = LO; k <= HI; k++) {
    const x = PX(10 ** k), y = PY(10 ** k);
    o += `<path d="M${f(x)} ${PL.y0}L${f(x)} ${PL.y0 + 5}M${PL.x0 - 5} ${f(y)}L${PL.x0} ${f(y)}" stroke="${dim}" stroke-width="1.2"/>`;
  }
  // earlier release: u, w <= 1/5 (dashed square)
  o += `<path d="M${PL.x0} ${f(PY(0.2))}L${f(PX(0.2))} ${f(PY(0.2))}L${f(PX(0.2))} ${PL.y0}" fill="none" stroke="${AMBER}" stroke-width="2" stroke-dasharray="6 5"/>`;
  // the edge (2.3) with equality: the formula fails on it
  o += `<path d="${path(EDGELINE)}" fill="none" stroke="${SKY}" stroke-width="3"/>`;
  // diagonal u = w (faint) and the cutoff d*
  o += `<path d="M${PL.x0} ${PL.y0}L${PL.x1} ${PL.y1}" stroke="${dim}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 4"/>`;
  o += `<circle cx="${f(PX(DSTAR))}" cy="${f(PY(DSTAR))}" r="6" fill="${GROUND}" stroke="${ROSE}" stroke-width="2.6"/>`;
  if (labels) {
    for (const [k, s] of [[-2, '0.01'], [0, '1'], [2, '100']]) {
      o += text(PX(10 ** k), PL.y0 + 20, s, 12, dim, 'middle');
      o += text(PL.x0 - 9, PY(10 ** k) + 4, s, 12, dim, 'end');
    }
    o += text((PL.x0 + PL.x1) / 2, PL.y0 + 41, 'interference at receiver 2 (u, noise units)', 12.5, dim, 'middle', 'bold');
    o += text(PL.x1 + 14, PL.y1 + 10, 'interference at', 12.5, dim, 'start', 'bold');
    o += text(PL.x1 + 14, PL.y1 + 26, 'receiver 1 (w)', 12.5, dim, 'start', 'bold');
    o += text(PL.x1 + 14, PL.y1 + 42, 'up the side', 12, dim, 'start');
    o += text(PX(0.02), 212, 'two curves give', 14, SKY, 'start', 'bold');
    o += text(PX(0.02), 230, 'the capacity region', 14, SKY, 'start', 'bold');
    o += text(PX(9), PY(60), 'power switching', 14, ROSE, 'middle', 'bold');
    o += text(PX(9), PY(60) + 18, 'does better', 14, ROSE, 'middle', 'bold');
    o += text(PX(DSTAR) + 14, PY(DSTAR) - 10, 'd* = 2.148', 14, ROSE, 'start', 'bold');
    o += text(PX(DSTAR) + 14, PY(DSTAR) + 7, '(3.32 dB above noise)', 12, ROSE, 'start');
    o += text(PL.x0 + 8, PY(0.2) + 22, 'earlier release:', 12, AMBER, 'start', 'bold');
    o += text(PL.x0 + 8, PY(0.2) + 38, 'u, w up to 1/5', 12, AMBER, 'start');
    o += text(PL.x1 + 14, PL.y0 - 60, 'edge: w(u/(1+u))² = 1', 12, SKY, 'start', 'bold');
    o += text(PL.x1 + 14, PL.y0 - 44, 'or its mirror image;', 12, SKY, 'start', 'bold');
    o += text(PL.x1 + 14, PL.y0 - 28, 'the formula fails on it', 12, SKY, 'start');
    o += text(PL.x1 + 14, PL.y0 - 8, 'axes: logarithmic', 11.5, dim, 'start');
  }
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 62, 'Two links, one band: exactly where', 25, ink, 'start', 'bold');
  s += text(40, 94, 'simple codes stop being optimal', 25, ink, 'start', 'bold');
  s += text(40, 140, 'Two radio links that share a band each hear the other', 15, ink);
  s += text(40, 161, 'faintly. A release on 12 December showed that a simple', 15, ink);
  s += text(40, 182, 'family of Gaussian codes is exactly optimal while that', 15, ink);
  s += text(40, 203, 'interference stays below a fifth of the noise. This paper', 15, ink);
  s += text(40, 224, 'finds the exact edge: for equal links the simple codes', 15, ink);
  s += text(40, 245, 'stay optimal up to about 2.15 times the noise (3.3 dB),', 15, ink);
  s += text(40, 266, 'and from there on alternating loud and soft phases wins.', 15, ink);
  s += text(40, 322, 'Small-gain limit; the gains beyond the edge are minute.', 12, dim);
  s += text(40, 338, 'AI-assisted, internally checked, not peer reviewed.', 12, dim);
  s += plot(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on two radio links that share a frequency band. Headline: Two links, one band: exactly where simple codes stop being optimal. Text: two radio links that share a band each hear the other faintly; a release on 12 December showed that a simple family of Gaussian codes is exactly optimal while that interference stays below a fifth of the noise; this paper finds the exact edge: for equal links the simple codes stay optimal up to about 2.15 times the noise (3.3 dB), and from there on alternating loud and soft phases wins. A note says: small-gain limit; the gains beyond the edge are minute; AI-assisted, internally checked, not peer reviewed. On the right, a square plot with logarithmic axes from 0.01 to 100, interference at receiver 2 (u, noise units) across and interference at receiver 1 (w) up the side. A light blue shaded region in the lower left, labelled two curves give the capacity region, is bounded by a blue edge curve, labelled edge: w(u/(1+u)) squared = 1 or its mirror image; the formula fails on it, that falls from the top of the plot to the right side. A small dashed amber square in the bottom left corner is labelled earlier release: u, w up to 1/5. A rose open circle on the edge where it crosses the diagonal is labelled d* = 2.148 (3.32 dB above noise). The unshaded upper right is labelled power switching does better. The edge is computed from condition (2.3) of Theorem 1, as in Figure 1(A) of the paper.';

const thumbnailHero = () => {
  check();
  LABELS.length = 0;
  return `<div class="eq-label">INTERFERENCE CHANNEL · CAPACITY REGION · SHARP THRESHOLD</div>
  <svg viewBox="620 30 400 340" style="width:100%;height:200px" aria-label="A shaded region in the lower left of a logarithmic plot of the two received interference levels, bounded by a blue edge curve; a small dashed amber square marks the earlier range and a rose open circle marks where the edge crosses the diagonal.">${plot(false)}</svg>
  <div class="eq">two curves are optimal up to d* ≈ 2.148</div>
  <div class="note">small-gain limit · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
