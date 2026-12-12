'use strict';
// Banner for gaussian-interference-channel-capacity-low-interference (DOI 10.5281/zenodo.25135672).
// "This image helps the reader understand" that for two radio links sharing a band, with weak interference, the whole
// region of rate pairs the two links can reach together is now known exactly: its boundary is a proved Gaussian
// superposition curve running from Costa's corner to the all-private point (and its mirror image), and that curve lies
// only slightly beyond simple time sharing between those two points (at most about 0.06 bit).
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js,
// tools/one-queue-first-art.js, read only from origin/main): headline, plain statement and caveat in the left column;
// on the right a labelled rate-region plot and a labelled inset. All text goes through text(), and checkLabels() keeps
// every label on the canvas, clear of every other label, and the left column clear of the diagram.
// Source: Figure 1(a) of the paper (page 4) and curve (2): the two-sided channel on the last row of Theorem 1, with
// p = Q = 150 and received interference aQ = bp = 1/5 (a = b = 1/750). The curve is computed here exactly as in (2):
// r1(T) = C(p/(1+aT)), r2(T) = C(T/(1+bp)) + C(a(Q-T)/(1+p+aT)), 0 <= T <= Q, C(t) = log2(1+t)/2, and its exchange.
// At T = 0 it is Costa's corner (C(p), C(aQ/(1+p))); at T = Q the all-private point (C(p/(1+aQ)), C(Q/(1+bp))).
// The inset is the inset of Figure 1(a): how far the boundary lies beyond the time-sharing chord between those two
// points, in millibits of R1, against R2 along the curve. check() asserts the parameters lie on row 6 of Table 1, the
// endpoints, monotonicity, a gain of zero at both ends and positive inside, and a maximum gain of about 0.06 bit
// (between 0.055 and 0.065) as the paper's caption states. No other number is printed except the inset's tick values.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2';
const colors = [SKY, AMBER, MINT];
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

// ---- source: curve (2) at the parameters of Figure 1(a) ----
const p = 150, Q = 150, a = 1 / 750, b = 1 / 750;
const C = (t) => Math.log2(1 + t) / 2;
const r1 = (T) => C(p / (1 + a * T));
const r2 = (T) => C(T / (1 + b * p)) + C((a * (Q - T)) / (1 + p + a * T));
const N = 240;
const CURVE = Array.from({ length: N + 1 }, (_, i) => { const T = (Q * i) / N; return { T, x: r1(T), y: r2(T) }; });
const CORNER = CURVE[0], TIN = CURVE[N];
const chordX = (y) => CORNER.x + ((y - CORNER.y) * (TIN.x - CORNER.x)) / (TIN.y - CORNER.y);
const GAIN = CURVE.map((P) => ({ y: P.y, g: P.x - chordX(P.y) })); // bits of R1 beyond time sharing

function check() {
  // row 6 of Table 1: min(p, Q) >= 150 and c = max(aQ, bp) <= 1/5 (here exactly 1/5)
  if (Math.min(p, Q) < 150 || Math.abs(Math.max(a * Q, b * p) - 0.2) > 1e-15) throw new Error('not the last row of Table 1');
  if (Math.abs(CORNER.x - C(p)) > 1e-12 || Math.abs(CORNER.y - C((a * Q) / (1 + p))) > 1e-12) throw new Error('Costa corner');
  if (Math.abs(TIN.x - C(p / (1 + a * Q))) > 1e-12 || Math.abs(TIN.y - C(Q / (1 + b * p))) > 1e-12) throw new Error('all-private point');
  for (let i = 1; i <= N; i++) if (!(CURVE[i].x < CURVE[i - 1].x && CURVE[i].y > CURVE[i - 1].y)) throw new Error('curve not monotone');
  if (Math.abs(GAIN[0].g) > 1e-12 || Math.abs(GAIN[N].g) > 1e-12) throw new Error('gain must vanish at both ends');
  if (GAIN.slice(1, N).some((G) => !(G.g > 0))) throw new Error('boundary must lie beyond time sharing inside');
  const gmax = Math.max(...GAIN.map((G) => G.g));
  if (!(gmax > 0.055 && gmax < 0.065)) throw new Error('maximum gain should be about 0.06 bit, got ' + gmax);
  return true;
}

// ---- geometry ----
const PLOT = { x0: 622, y0: 332, k: 50 }; // origin and pixels per bit
const PX = (x) => PLOT.x0 + PLOT.k * x, PY = (y) => PLOT.y0 - PLOT.k * y;
const INS = { x0: 958, x1: 1158, y0: 292, y1: 162, gTop: 0.07, rTop: 3.6 };
const IX = (r) => INS.x0 + ((INS.x1 - INS.x0) * r) / INS.rTop, IY = (g) => INS.y0 + ((INS.y1 - INS.y0) * g) / INS.gTop;

function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  const left = LABELS.filter((L) => L.x0 < 100);
  if (left.some((L) => L.x1 > 575)) throw new Error('left column text runs into the diagram');
  // right-hand labels stay off the plotted curves and the inset box
  const right = LABELS.filter((L) => L.x0 >= 590);
  for (const L of right) {
    const hit = (x, y) => x > L.x0 - 2 && x < L.x1 + 2 && y > L.y0 - 2 && y < L.y1 + 2;
    for (const P of CURVE) if (hit(PX(P.x), PY(P.y)) || hit(PX(P.y), PY(P.x))) throw new Error('label on the boundary curve: ' + L.s);
    if (L.x0 < INS.x1 && L.x1 > INS.x0 && L.y0 < INS.y0 && L.y1 > INS.y1) throw new Error('label inside the inset box: ' + L.s);
  }
}

const path = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1])).join('');

function region(labels) {
  let o = '';
  const top = 3.8;
  // axes
  o += `<path d="M${f(PX(0))} ${f(PY(top))}L${f(PX(0))} ${f(PY(0))}L${f(PX(top))} ${f(PY(0))}" fill="none" stroke="${dim}" stroke-width="1.8"/>`;
  // region fill: the downward closed hull of the curve and its exchange
  const hull = [[PX(0), PY(0)], [PX(0), PY(CORNER.x)]].concat(
    CURVE.map((P) => [PX(P.y), PY(P.x)]), CURVE.slice().reverse().map((P) => [PX(P.x), PY(P.y)]), [[PX(CORNER.x), PY(0)]]);
  o += `<path d="${path(hull)}Z" fill="${SKY}" fill-opacity="0.13"/>`;
  // time-sharing chords (dotted)
  o += `<path d="M${f(PX(CORNER.x))} ${f(PY(CORNER.y))}L${f(PX(TIN.x))} ${f(PY(TIN.y))}M${f(PX(CORNER.y))} ${f(PY(CORNER.x))}L${f(PX(TIN.y))} ${f(PY(TIN.x))}" stroke="${dim}" stroke-width="1.6" stroke-dasharray="2 4"/>`;
  // boundary: curve (2) and its exchange
  o += `<path d="${path(CURVE.map((P) => [PX(P.x), PY(P.y)]))}" fill="none" stroke="${SKY}" stroke-width="3"/>`;
  o += `<path d="${path(CURVE.map((P) => [PX(P.y), PY(P.x)]))}" fill="none" stroke="${AMBER}" stroke-width="3"/>`;
  // points
  o += `<circle cx="${f(PX(CORNER.x))}" cy="${f(PY(CORNER.y))}" r="5.5" fill="${ROSE}" stroke="${GROUND}" stroke-width="1.5"/>`;
  o += `<circle cx="${f(PX(TIN.x))}" cy="${f(PY(TIN.y))}" r="5.5" fill="${MINT}" stroke="${GROUND}" stroke-width="1.5"/>`;
  if (labels) {
    o += text(PX(0) - 4, PY(top) - 10, 'rate of link 2', 13, dim, 'start', 'bold');
    o += text(PX(top) + 4, PY(0) + 24, 'rate of link 1', 13, dim, 'end', 'bold');
    o += text(PX(CORNER.x) + 12, PY(0) - 8, 'Costa corner', 13, ROSE, 'start', 'bold');
    o += text(PX(TIN.x) + 12, PY(TIN.y) - 8, 'all-private point', 13, MINT, 'start', 'bold');
    o += text(PX(1.75), PY(1.95), 'proved capacity', 14, SKY, 'middle', 'bold');
    o += text(PX(1.75), PY(1.95) + 18, 'boundary', 14, SKY, 'middle', 'bold');
    o += text(PX(1.75), PY(1.95) + 40, 'exact on explicit', 12, dim, 'middle');
    o += text(PX(1.75), PY(1.95) + 55, 'low-interference sets', 12, dim, 'middle');
  }
  return o;
}

function inset(labels) {
  let o = '';
  o += `<rect x="${INS.x0}" y="${INS.y1}" width="${INS.x1 - INS.x0}" height="${INS.y0 - INS.y1}" fill="#2a2231" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.2"/>`;
  // zero line = time sharing
  o += `<path d="M${INS.x0} ${INS.y0}L${INS.x1} ${INS.y0}" stroke="${dim}" stroke-width="1.6" stroke-dasharray="2 4"/>`;
  o += `<path d="${path(GAIN.map((G) => [IX(G.y), IY(G.g)]))}" fill="none" stroke="${SKY}" stroke-width="2.6"/>`;
  // dashed pointer from the main plot's corner-to-point stretch to the inset
  o += `<path d="M${f(PX(CORNER.x) + 30)} ${f(PY(1.8))}L${INS.x0 - 8} ${f((INS.y0 + INS.y1) / 2)}" stroke="${dim}" stroke-opacity="0.5" stroke-width="1.2" stroke-dasharray="5 5"/>`;
  if (labels) {
    o += text((INS.x0 + INS.x1) / 2, INS.y1 - 30, 'boundary beyond time sharing', 13, ink, 'middle', 'bold');
    o += text((INS.x0 + INS.x1) / 2, INS.y1 - 12, 'at most about 0.06 bit', 12.5, SKY, 'middle', 'bold');
    for (const [g, s] of [[0, '0'], [0.03, '30'], [0.06, '60']]) {
      o += `<path d="M${INS.x0 - 4} ${f(IY(g))}L${INS.x0} ${f(IY(g))}" stroke="${dim}" stroke-width="1.2"/>`;
      o += text(INS.x0 - 7, IY(g) + 4, s, 11, dim, 'end');
    }
    o += text(INS.x0 - 7, INS.y0 + 22, 'millibits', 11, dim, 'start');
    o += text(INS.x1, INS.y0 + 20, 'dotted: time sharing', 11.5, dim, 'end');
    o += text(INS.x1, INS.y0 + 40, 'along the boundary', 11.5, dim, 'end');
  }
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 66, 'Two links, one band: where', 25, ink, 'start', 'bold');
  s += text(40, 98, 'the best code is now known exactly', 25, ink, 'start', 'bold');
  s += text(40, 144, 'When two radio links share a band, each receiver hears', 15, ink);
  s += text(40, 165, 'the other transmitter as interference. Which rates both', 15, ink);
  s += text(40, 186, 'pairs can reach together has been open since the 1970s.', 15, ink);
  s += text(40, 207, 'This release proves the exact answer on explicit low-', 15, ink);
  s += text(40, 228, 'interference ranges, finds the exact trade-off slope at', 15, ink);
  s += text(40, 249, 'one corner of the one-sided channel, and pins down the', 15, ink);
  s += text(40, 270, 'best total rate for two equal, weakly coupled links.', 15, ink);
  s += text(40, 326, 'Sufficient conditions only. AI-assisted, internally', 12, dim);
  s += text(40, 342, 'checked, not peer reviewed.', 12, dim);
  s += region(true);
  s += inset(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on the capacity of two radio links that share a frequency band. Headline: Two links, one band: where the best code is now known exactly. Text: when two radio links share a band, each receiver hears the other transmitter as interference; which rates both pairs can reach together has been open since the 1970s; this release proves the exact answer on explicit low-interference ranges, finds the exact trade-off slope at one corner of the one-sided channel, and pins down the best total rate for two equal, weakly coupled links. A note says: sufficient conditions only; AI-assisted, internally checked, not peer reviewed. On the right, a plot with axes labelled rate of link 1 and rate of link 2 shows a nearly square shaded region whose upper right edge is a blue curve and its amber mirror image, labelled proved capacity boundary, exact on explicit low-interference sets. A rose dot on the horizontal axis is labelled Costa corner and a mint dot where the two curves meet is labelled all-private point; dotted lines join them for time sharing. An inset box, titled boundary beyond time sharing, at most about 0.06 bit, plots a blue hump above a dotted baseline labelled time sharing, with ticks at 0, 30 and 60 millibits, against position along the boundary. The plot and inset are computed from the curve of Figure 1(a) of the paper, for powers 150 and received interference one fifth of the noise.';

const thumbnailHero = () => {
  check();
  LABELS.length = 0;
  return `<div class="eq-label">INTERFERENCE CHANNEL · CAPACITY REGION · HAN–KOBAYASHI</div>
  <svg viewBox="590 120 600 250" style="width:100%;height:200px" aria-label="A shaded rate region whose upper right edge is a blue curve and its amber mirror image, with a rose dot at Costa's corner and a mint dot at the all-private point; beside it, a small box shows a blue hump above a dotted time-sharing baseline.">${region(false)}${inset(false)}</svg>
  <div class="eq">two links, one band: the exact boundary</div>
  <div class="note">sufficient conditions · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
