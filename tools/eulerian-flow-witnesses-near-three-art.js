'use strict';
// Banner for eulerian-flow-witnesses-near-three.
// "This image helps the reader understand" that the random-cluster bunkbed inequality fails (conditionally on an earlier
// transfer theorem) for every q in [2.75, 3.8] except 3 and at five points up to 4.05, and that witnesses close to 3 must
// grow, but only logarithmically: in the paper's graph family the first negative round grows by exactly 18 per decimal place.
// Layout: house banner layout (structure of tools/discoveries-groups-art.js and tools/one-queue-first-art.js): two-line
// headline, plain statement and caveat on the left; on the right two labelled panels.
// Sources: Theorem 1 and Tables 3-4 of the paper (range and points); Section 1.1 (q = 2 holds, Haggstrom; earlier release
// excludes (2, 2.764]); Figure 2 and data/threshold_table.csv (first negative T at q = 3 + 10^-j, j = 1..12);
// Theorem 2 constants 1/log 12 and 1/log(193/171). check() verifies these numbers.
const GROUND = '#1e1912', ink = '#f5efe4', dim = '#cbbfae';
const CORAL = '#f08a6c', SAND = '#b98b6e', GOLD = '#f2c35a', TEAL = '#72c6b6';
const colors = [CORAL, GOLD, TEAL];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
// Theorem 1 and the earlier release
const LO = 2.75, HI = 3.8, EARLIER = 2.764, POINTS = [3.9, 3.95, 3.99, 4.01, 4.05];
// Figure 2: first T with A_{12,T}(3 + 10^-j) < 0 (data/threshold_table.csv, column k3plus)
const T3 = [194, 126, 138, 156, 174, 192, 210, 228, 246, 264, 282, 300];

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (T3.length !== 12 || T3[11] !== 300 || T3[0] !== 194) throw new Error('threshold table');
  for (let j = 3; j < 12; j++) if (T3[j] - T3[j - 1] !== 18) throw new Error('18 rounds per decade');
  const up = Math.log(10) / Math.log(193 / 171), low = Math.log(10) / Math.log(12);
  if (Math.abs(up - 19.0) > 0.1 || Math.abs(low - 0.927) > 0.001) throw new Error('per-decade constants');
  if (Math.abs(1 / Math.log(193 / 171) - 8.26) > 0.005) throw new Error('leading constant');
  if (!(2 < LO && LO < EARLIER && EARLIER < 3 && 3 < HI && HI < POINTS[0])) throw new Error('order of the range');
  if (POINTS.length !== 5 || POINTS.some((p, i) => i && p <= POINTS[i - 1])) throw new Error('points');
  return true;
}

// ---- top panel: the q axis ----
const QA = { x0: 560, x1: 1160, q0: 1.9, q1: 4.15 };
const X = (q) => QA.x0 + ((QA.x1 - QA.x0) * (q - QA.q0)) / (QA.q1 - QA.q0);
const YA = 112, BH = 18;
function qaxis(w = 1) {
  let o = `<line x1="${QA.x0}" y1="${YA}" x2="${QA.x1}" y2="${YA}" stroke="${dim}" stroke-width="${1.3 * w}"/>`;
  o += `<rect x="${f(X(QA.q0))}" y="${YA - BH / 2}" width="${f(X(EARLIER) - X(QA.q0))}" height="${BH}" fill="${SAND}" fill-opacity="0.75"/>`;
  o += `<rect x="${f(X(LO))}" y="${YA - BH / 2}" width="${f(X(HI) - X(LO))}" height="${BH}" fill="${CORAL}"/>`;
  for (const p of POINTS) o += `<circle cx="${f(X(p))}" cy="${YA}" r="${3.6 * w}" fill="${CORAL}"/>`;
  o += `<circle cx="${f(X(3))}" cy="${YA}" r="${6 * w}" fill="${GROUND}" stroke="${GOLD}" stroke-width="${2.2 * w}"/>`;
  o += `<circle cx="${f(X(2))}" cy="${YA}" r="${6 * w}" fill="${TEAL}" stroke="${GROUND}" stroke-width="${1.5 * w}"/>`;
  return o;
}
function top() {
  let o = text((QA.x0 + QA.x1) / 2, 34, 'Where the bunkbed rule fails, by cluster weight q', 13, ink, 'middle', 'bold');
  o += qaxis();
  o += text(X((LO + HI) / 2), YA - 18, 'fails: certified here', 12.5, CORAL, 'middle', 'bold');
  o += text(X((QA.q0 + EARLIER) / 2), YA - 18, 'fails: earlier release', 12, SAND, 'middle');
  o += text(X(4.0), YA - 18, '5 points', 12, CORAL, 'middle', 'bold');
  o += text(X(3), YA + 30, 'q = 3: open', 12, GOLD, 'middle', 'bold');
  o += text(X(2), YA + 30, 'holds at 2', 12, TEAL, 'middle', 'bold');
  for (const [q, s] of [[2.75, '2.75'], [3.8, '3.8'], [4, '4']]) {
    o += `<line x1="${f(X(q))}" y1="${YA + BH / 2 + 2}" x2="${f(X(q))}" y2="${YA + BH / 2 + 7}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(q)), YA + 30, s, 12, dim, 'middle');
  }
  return o;
}

// ---- bottom panel: Figure 2 near 3 ----
const P = { x0: 610, x1: 1140, y0: 345, y1: 232, t0: 100, t1: 320 };
const PX = (j) => P.x0 + ((P.x1 - P.x0) * (j - 1)) / 11;
const PY = (t) => P.y0 - ((P.y0 - P.y1) * (t - P.t0)) / (P.t1 - P.t0);
function plot(w = 1) {
  let o = `<line x1="${P.x0 - 12}" y1="${P.y0}" x2="${P.x1 + 8}" y2="${P.y0}" stroke="${dim}" stroke-width="${1.2 * w}"/>`;
  o += `<line x1="${P.x0 - 12}" y1="${P.y0}" x2="${P.x0 - 12}" y2="${P.y1 - 8}" stroke="${dim}" stroke-width="${1.2 * w}"/>`;
  o += `<polyline points="${T3.slice(2).map((t, i) => `${f(PX(i + 3))},${f(PY(t))}`).join(' ')}" fill="none" stroke="${GOLD}" stroke-width="${2 * w}"/>`;
  T3.forEach((t, i) => { o += `<circle cx="${f(PX(i + 1))}" cy="${f(PY(t))}" r="${3.4 * w}" fill="${GOLD}"/>`; });
  return o;
}
function bottom() {
  let o = text((QA.x0 + QA.x1) / 2, 196, 'Closer to 3, the graphs must be larger (exact, Figure 2)', 13, ink, 'middle', 'bold');
  o += text(P.x0 - 12, 218, 'rounds until negative (one vertex per round)', 11.5, dim, 'start');
  o += plot();
  for (const t of [100, 200, 300]) {
    o += `<line x1="${P.x0 - 17}" y1="${f(PY(t))}" x2="${P.x0 - 12}" y2="${f(PY(t))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(P.x0 - 21, f(PY(t) + 4), String(t), 11.5, dim, 'end');
  }
  for (const j of [1, 4, 8, 12]) {
    o += `<line x1="${f(PX(j))}" y1="${P.y0}" x2="${f(PX(j))}" y2="${P.y0 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(PX(j)), P.y0 + 19, String(j), 11.5, dim, 'middle');
  }
  o += text((P.x0 + P.x1) / 2, P.y0 + 39, 'digits of closeness j, for q = 3 + 10⁻ʲ', 12, dim, 'middle');
  o += text(PX(6.3), PY(250), '+18 rounds per', 12.5, GOLD, 'end', 'bold');
  o += text(PX(6.3), PY(250) + 16, 'decimal place', 12.5, GOLD, 'end', 'bold');
  return o;
}

// every label inside the image and inside its column (generous Arial widths); no rotated labels
function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 500 ? [8, 515] : [520, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // the slope label must sit above the data line, clear of the points to its left
  const lx = PX(6.3), ly = PY(250) + 16;
  for (let j = 1; j <= 6; j++) if (PX(j) < lx && PX(j) > lx - 120 && PY(T3[j - 1]) < ly + 4) throw new Error('slope label overlaps data at j=' + j);
}

function render() {
  let s = '';
  s += text(40, 72, 'Near three, obstructions', 28, ink, 'start', 'bold');
  s += text(40, 108, 'grow only logarithmically', 28, ink, 'start', 'bold');
  s += text(40, 152, 'A doubled network can break the bunkbed rule for', 15, ink);
  s += text(40, 173, 'every cluster weight q from 2.75 to 3.8, except 3.', 15, ink);
  s += text(40, 194, 'Each break comes from a graph with all degrees', 15, ink);
  s += text(40, 215, 'even whose flow polynomial turns negative. At 3', 15, ink);
  s += text(40, 236, 'it never can, so graphs that work just beside 3', 15, ink);
  s += text(40, 257, 'must be finely balanced: each factor of ten closer', 15, ink);
  s += text(40, 278, 'costs at least nearly one vertex more, at most about 19.', 15, ink);
  s += text(40, 322, 'Bunkbed failure relies on an earlier unrefereed transfer', 12, dim);
  s += text(40, 338, 'theorem; nothing is proved at q = 3. Size bounds are for', 12, dim);
  s += text(40, 354, 'maximum degree four. AI-assisted; not peer reviewed.', 12, dim);
  s += top() + bottom();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on negative flow polynomials of even-degree graphs and the random-cluster bunkbed problem. Headline: Near three, obstructions grow only logarithmically. Text: a doubled network can break the bunkbed rule for every cluster weight q from 2.75 to 3.8, except 3; each break comes from a graph with all degrees even whose flow polynomial turns negative; at 3 it never can, so graphs that work just beside 3 must be finely balanced, and each factor of ten closer costs at least nearly one vertex more and at most about 19. A note says the bunkbed failure relies on an earlier unrefereed transfer theorem, nothing is proved at q = 3, the size bounds are for maximum degree four, and the work is AI-assisted and not peer reviewed. On the right, a q axis from about 2 to 4: a teal dot at 2 labelled "holds at 2", a lighter band to 2.764 on both sides of it labelled "fails: earlier release", a coral band from 2.75 to 3.8 labelled "fails: certified here" with an open gold circle at 3 labelled "q = 3: open", and five coral dots between 3.9 and 4.05 labelled "5 points". Below, following Figure 2 of the paper, gold dots show the number of rounds until the family sum turns negative at q = 3 + 10^-j for j from 1 to 12, rising from 138 at j = 3 to 300 at j = 12 in steps of 18 (the first two points lie off that line), labelled "+18 rounds per decimal place".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">BUNKBED · FLOW POLYNOMIALS · NEAR q = 3</div>
  <svg viewBox="540 60 640 300" style="width:100%;height:200px" aria-label="A q axis with a coral band from 2.75 to 3.8 broken by an open circle at 3, and below it gold dots rising in equal steps as q approaches 3."><rect x="540" y="60" width="640" height="300" fill="${GROUND}"/>${qaxis(1.5)}${plot(1.5)}</svg>
  <div class="eq">fails on [2.75, 3.8] except 3 · size Θ(log 1/|q−3|)</div>
  <div class="note">conditional on an earlier transfer theorem · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
