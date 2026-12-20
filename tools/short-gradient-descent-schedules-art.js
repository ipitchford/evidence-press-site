'use strict';
// Banner for short-gradient-descent-schedules.
// "This image helps the reader understand" that two steps of gradient descent can go wrong in four distinct ways, that the
// exact worst case for every pair of step lengths is the largest of the four, that only the square where both steps are at
// most 1.5 was known before, and that the best pair (sqrt 2, 1.877) is far better than the same pair reversed.
// Layout: house banner layout (structure of tools/gradient-descent-final-gradient-conjecture-art.js): two-line headline,
// plain statement and caveat on the left; on the right the left panel of Figure 1 of the paper (figures/fig_twostep.pdf,
// drawn by figures/make_figures.py): the square of step pairs (a, b) at kappa = 0 coloured by the largest of H, Q, M, m.
// Source: Theorem 2 and its kappa = 0 formula (Section 1.2); Corollary 3 (ratio (5+4 sqrt 2)/7); Proposition 4 (optimal pair,
// quartic 16x^4+8x^3+17x^2-10x+1); Grimmer and Shen for the value on [0, 3/2]^2 (Section 1.3).
// check() recomputes the optimal pair, its value as a root of the quartic, the three-way tie, the reversal ratio, and that
// each region label sits in its own region.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const CH = '#d9e6ef', CQ = '#8fb3c7', CM = '#e9c46a', Cm = '#c97b63', MARK = '#f4f0e8';
const colors = [CQ, CM, Cm];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const rates = (a, b) => [1 / (1 + 2 * a + 2 * b), (1 - a) ** 2 * (1 - b) ** 2, (1 - b) ** 2 / (1 + a) ** 2, (1 - a) ** 2 / (1 + 2 * b)];
const NAMES = ['H', 'Q', 'M', 'm'], FILL = [CH, CQ, CM, Cm];
const val = (a, b) => Math.max(...rates(a, b));
const win = (a, b) => { const r = rates(a, b); return r.indexOf(Math.max(...r)); };
const A0 = Math.SQRT2, B0 = (3 + Math.sqrt(9 + 8 * Math.SQRT2)) / 4;
const RATIO = (5 + 4 * Math.SQRT2) / 7;
const LABEL_AT = [[0.6, 0.6], [1.8, 1.93], [0.42, 1.8], [1.78, 0.75]]; // as in make_figures.py

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  const v = val(A0, B0), r = rates(A0, B0);
  if (Math.abs(B0 - 1.8767682908) > 1e-9) throw new Error('b0 ' + B0);                      // Proposition 4
  if (Math.abs(v - 0.1318919529) > 1e-9) throw new Error('v* ' + v);                          // RECEIPTS.md
  if (Math.abs(16 * v ** 4 + 8 * v ** 3 + 17 * v ** 2 - 10 * v + 1) > 1e-12) throw new Error('quartic');
  if (Math.abs(r[0] - r[1]) > 1e-12 || Math.abs(r[0] - r[2]) > 1e-12 || !(r[3] < r[0])) throw new Error('three-way tie H = Q = M > m');
  if (Math.abs(val(B0, A0) / v - RATIO) > 1e-9 || Math.abs(RATIO - 1.5224) > 1e-4) throw new Error('reversal ratio');
  if (Math.abs(val(1.5, 1.5) - 1 / 7) > 1e-12 || win(1.4, 1.4) !== 0) throw new Error('H on [0, 1.5]^2');
  LABEL_AT.forEach(([a, b], i) => { if (win(a, b) !== i) throw new Error('label not in its region: ' + NAMES[i]); });
  return true;
}

// ---- square [0, 2]^2, a to the right, b upwards ----
const P = { x0: 600, x1: 868, y0: 52, y1: 320 };
const X = (a) => P.x0 + ((P.x1 - P.x0) * a) / 2;
const Y = (b) => P.y1 - ((P.y1 - P.y0) * b) / 2;
function regions(n = 134) { // merge equal cells along each row
  let o = '';
  const s = 2 / n;
  for (let j = 0; j < n; j++) {
    const b = (j + 0.5) * s; let i = 0;
    while (i < n) {
      const k = win((i + 0.5) * s, b); let e = i + 1;
      while (e < n && win((e + 0.5) * s, b) === k) e++;
      o += `<rect x="${f(X(i * s))}" y="${f(Y((j + 1) * s))}" width="${f(X(e * s) - X(i * s) + 0.4)}" height="${f(Y(j * s) - Y((j + 1) * s) + 0.9)}" fill="${FILL[k]}"/>`;
      i = e;
    }
  }
  return o;
}
function marks(w = 1) {
  let o = `<path d="M${f(X(0))} ${f(Y(1.5))} L${f(X(1.5))} ${f(Y(1.5))} L${f(X(1.5))} ${f(Y(0))}" fill="none" stroke="${GROUND}" stroke-width="${2 * w}" stroke-dasharray="${4 * w} ${4 * w}"/>`;
  const cx = X(A0), cy = Y(B0), R = 9 * w, r = 3.8 * w;
  let pts = '';
  for (let i = 0; i < 10; i++) { const t = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R; pts += `${f(cx + q * Math.cos(t))},${f(cy + q * Math.sin(t))} `; }
  o += `<polygon points="${pts.trim()}" fill="${GROUND}" stroke="${GROUND}" stroke-width="${1 * w}"/>`;
  o += `<circle cx="${f(X(B0))}" cy="${f(Y(A0))}" r="${6 * w}" fill="none" stroke="${GROUND}" stroke-width="${2.4 * w}"/>`;
  return o;
}
function plot() {
  let o = regions();
  o += `<rect x="${P.x0}" y="${P.y0}" width="${P.x1 - P.x0}" height="${P.y1 - P.y0}" fill="none" stroke="${dim}" stroke-width="1"/>`;
  o += marks();
  LABEL_AT.forEach(([a, b], i) => { o += text(f(X(a)), f(Y(b) + 6), NAMES[i], 17, GROUND, 'middle', 'bold'); });
  for (const [t, s] of [[0, '0'], [1, '1'], [1.5, '1.5'], [2, '2']]) {
    o += `<line x1="${f(X(t))}" y1="${P.y1}" x2="${f(X(t))}" y2="${P.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(t)), P.y1 + 20, s, 11.5, dim, 'middle');
    o += `<line x1="${P.x0 - 5}" y1="${f(Y(t))}" x2="${P.x0}" y2="${f(Y(t))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(P.x0 - 8, f(Y(t) + 4), s, 11.5, dim, 'end');
  }
  o += text((P.x0 + P.x1) / 2, P.y1 + 40, 'first step a (units of 1/L); convex case, κ = 0', 12, dim, 'middle');
  o += text(P.x0 - 8, P.y0 - 14, 'second step b', 12, dim, 'start');
  // legend
  const lx = 890; let y = 70;
  o += text(lx, y, 'Worst of four mechanisms', 13, ink, 'start', 'bold'); y += 26;
  const items = [['H', 'nearly flat function', CH], ['Q', 'bowl that the steps overshoot', CQ], ['M', 'one bend: short step, then long', CM], ['m', 'one bend: long step, then short', Cm]];
  for (const [n, s, c] of items) {
    o += `<rect x="${lx}" y="${y - 12}" width="22" height="16" fill="${c}"/>`;
    o += text(lx + 11, y + 1, n, 12, GROUND, 'middle', 'bold');
    o += text(lx + 30, y + 1, s, 12, dim); y += 24;
  }
  y += 10;
  o += `<path d="M${lx} ${y - 4} L${lx + 22} ${y - 4}" stroke="${dim}" stroke-width="2" stroke-dasharray="4 4"/>`;
  o += text(lx + 30, y + 1, 'known before: both steps ≤ 1.5', 12, dim); y += 26;
  { let pts = ''; const cx = lx + 11, cy = y - 4;
    for (let i = 0; i < 10; i++) { const t = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 3.8 : 9; pts += `${f(cx + q * Math.cos(t))},${f(cy + q * Math.sin(t))} `; }
    o += `<polygon points="${pts.trim()}" fill="${MARK}"/>`; }
  o += text(lx + 30, y + 1, 'best pair: 1.41, then 1.88', 12, ink, 'start', 'bold'); y += 26;
  o += `<circle cx="${lx + 11}" cy="${y - 4}" r="6" fill="none" stroke="${MARK}" stroke-width="2.2"/>`;
  o += text(lx + 30, y + 1, 'same pair reversed:', 12, dim); y += 17;
  o += text(lx + 30, y + 1, `about ${RATIO.toFixed(2)} times worse`, 12, dim);
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 520 ? [8, 525] : [526, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
    if (t.x >= 880 && x0 < 880) throw new Error('legend label enters the plot: ' + t.s);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Two gradient steps, now exact:', 25, ink, 'start', 'bold');
  s += text(40, 105, 'take the shorter one first', 25, ink, 'start', 'bold');
  s += text(40, 150, 'Two steps of gradient descent can go wrong in four', 15, ink);
  s += text(40, 171, 'distinct ways. The exact worst case is now proved for', 15, ink);
  s += text(40, 192, 'every pair of step lengths. Taking the shorter step', 15, ink);
  s += text(40, 213, 'first is never worse; the wrong order can cost up to', 15, ink);
  s += text(40, 234, 'about 1.5 times as much. The best pair is about 1.41', 15, ink);
  s += text(40, 255, 'then 1.88. With three steps, worst cases can need', 15, ink);
  s += text(40, 276, 'three dimensions, and shorter-first no longer holds.', 15, ink);
  s += text(40, 322, 'Smooth convex functions, prescribed steps; the three-step', 12, dim);
  s += text(40, 338, 'results use exact computer certificates. AI-assisted;', 12, dim);
  s += text(40, 354, 'internally checked; not peer reviewed.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on short gradient-descent schedules. Headline: Two gradient steps, now exact: take the shorter one first. Text: two steps of gradient descent can go wrong in four distinct ways; the exact worst case is now proved for every pair of step lengths; taking the shorter step first is never worse, and the wrong order can cost up to about 1.5 times as much; the best pair is about 1.41 then 1.88; with three steps, worst cases can need three dimensions, and shorter-first no longer holds. A note says the results are for smooth convex functions with prescribed steps, the three-step results use exact computer certificates, and the work is AI-assisted, internally checked and not peer reviewed. On the right, following Figure 1 of the paper, the square of step pairs: first step a from 0 to 2 across, second step b from 0 to 2 upwards, in units of 1/L, coloured by which of four worst-case mechanisms is largest: H, a nearly flat function, fills the lower left; Q, a bowl that the steps overshoot, the top right corner; M, one bend punishing a short step then a long one, the upper left; m, one bend punishing a long step then a short one, the lower right. A dashed line marks the square where both steps are at most 1.5, the only part known before. A five-pointed marker shows the best pair, 1.41 then 1.88, and a circle marks the same pair reversed, about 1.52 times worse.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TWO STEPS · EXACT WORST CASE</div>
  <svg viewBox="590 42 290 290" style="width:100%;height:170px" aria-label="The square of two step lengths coloured by which of four worst-case mechanisms is largest, with the best pair shown by a five-pointed marker and its reverse by a circle."><rect x="590" y="42" width="290" height="290" fill="${GROUND}"/>${regions()}${marks(1.3)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">2V(a, b) = max{H, Q, M, m}</div>
  <div class="note">shorter step first · best pair (√2, 1.877) · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
