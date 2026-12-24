'use strict';
// Banner for generalised-wright-conjecture-band (DOI 10.5281/zenodo.25554609).
// "This image helps the reader understand" where the new global-attractivity results sit: in the plane of the feedback
// parameter c and the delay strength kappa = -g'(0), the band -0.3 <= c <= 0.15 now reaches the linear-stability boundary
// kappa = pi/2, beyond the 37/24 proved earlier for c < 0, with Wright's case c = 0 known; and, for the food-limited
// equation with 0 <= c alpha <= 0.1, the sharp threshold alpha r = (pi/2)(1 + c alpha) above the earlier 3/2 and 37/24 criteria.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules, most
// recently sfs-resolvable-features-log-n-art.js). Sources: Theorems 1.1 and 1.3, Corollaries 1.2 and 1.4-1.6 and Section 1.1
// of the paper (3/2, 37/24, pi/2, the band -0.3 <= c <= 0.15, 13A(23)/3 = 0.28960).
// check() recomputes 37/24, pi/2, A(23) and 13A(23)/3 and the food-limited thresholds at c alpha = 0 and 0.1.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2', grid = '#3a4250';
const OLD = '#5d6b80', NEW = '#e8a26a', BAND = '#6cc3c0', WRIGHT = '#f2d16b', FOOD = '#a9d48c';
const colors = [NEW, BAND, WRIGHT, FOOD, OLD];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const K32 = 1.5, K3724 = 37 / 24, KPI = Math.PI / 2;
const A = (d) => 2 * Math.sin(Math.PI / (4 * d + 2));
function check() {
  if (Math.abs(K3724 - 1.541667) > 1e-6) throw new Error('37/24');
  if (Math.abs(KPI - 1.570796) > 1e-6) throw new Error('pi/2');
  if (!(K32 < K3724 && K3724 < KPI)) throw new Error('order of thresholds');
  const t = 13 * A(23) / 3;
  if (Math.abs(t - 0.28960) > 5e-6) throw new Error('13A(23)/3 = ' + t);
  if (Math.abs(KPI * 1.1 - 1.727876) > 1e-6) throw new Error('food-limited threshold at c alpha = 0.1');
  return true;
}

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- centre: the (c, kappa) plane ----
const PX0 = 610, PX1 = 930, PY0 = 318, PY1 = 70, C0 = -0.35, C1 = 0.2, KLO = 1.40, KHI = 1.60;
const px = (c) => PX0 + (c - C0) / (C1 - C0) * (PX1 - PX0);
const py = (k) => PY0 - (k - KLO) / (KHI - KLO) * (PY0 - PY1);
const rect = (c0, c1, k0, k1, fill, op) => `<rect x="${f(px(c0))}" y="${f(py(k1))}" width="${f(px(c1) - px(c0))}" height="${f(py(k0) - py(k1))}" fill="${fill}" fill-opacity="${op}"/>`;
function plane(w = 1, labels = true) {
  let o = '';
  o += rect(-0.3, 0.15, KLO, KPI, BAND, 0.28);
  o += rect(-0.3, 0, KLO, K3724, OLD, 0.85);
  o += rect(-0.3, 0, K3724, KPI, NEW, 0.9);
  o += `<line x1="${f(px(0))}" y1="${PY0}" x2="${f(px(0))}" y2="${f(py(KPI))}" stroke="${WRIGHT}" stroke-width="${f(2.6 * w)}"/>`;
  for (const [k, dash] of [[K32, '4 4'], [K3724, '2 3'], [KPI, '7 4']]) o += `<line x1="${PX0}" y1="${f(py(k))}" x2="${PX1}" y2="${f(py(k))}" stroke="${dim}" stroke-width="${f(0.9 * w)}" stroke-dasharray="${dash}"/>`;
  o += `<line x1="${PX0}" y1="${PY0}" x2="${PX1}" y2="${PY0}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  o += `<line x1="${PX0}" y1="${PY0}" x2="${PX0}" y2="${PY1}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  if (labels) {
    for (const c of [-0.3, 0, 0.15]) {
      o += `<line x1="${f(px(c))}" y1="${PY0}" x2="${f(px(c))}" y2="${PY0 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
      o += text(f(px(c)), PY0 + 19, c === 0 ? '0' : c.toFixed(c === 0.15 ? 2 : 1).replace('-', '−'), 11, dim, 'middle', 'normal', 'R');
    }
    o += text(f((PX0 + PX1) / 2), PY0 + 38, 'feedback parameter c', 12, dim, 'middle', 'normal', 'R');
    o += text(PX0 - 6, f(py(K32) + 4), '3/2', 11, dim, 'end', 'normal', 'R');
    o += text(PX0 - 6, f(py(K3724) + 4), '37/24', 11, dim, 'end', 'normal', 'R');
    o += text(PX0 - 6, f(py(KPI) - 2), 'π/2', 11, ink, 'end', 'bold', 'R');
    o += text(PX0, 34, 'Strength κ = −g′(0) up to which every solution', 13, ink, 'start', 'bold', 'R');
    o += text(PX0, 52, 'tends to equilibrium (continuous time)', 13, ink, 'start', 'bold', 'R');
    o += text(f(px(-0.15)), f(py((K3724 + KPI) / 2) + 4), 'this release', 11.5, GROUND, 'middle', 'bold', 'R');
    o += text(f(px(-0.15)), f(py(1.47) + 4), 'known (37/24)', 11, ink, 'middle', 'normal', 'R');
    o += text(f(px(0.075)), f(py(1.47) + 4), 'band', 11, ink, 'middle', 'normal', 'R');
    o += text(f(px(0) + 5), f(py(1.425) + 4), 'Wright, c = 0', 10.5, WRIGHT, 'start', 'bold', 'R');
  }
  return o;
}

// ---- far right: food-limited thresholds ----
const FX0 = 1010, FX1 = 1170, FY0 = 240, FY1 = 92, FLO = 1.45, FHI = 1.75;
const fx = (C) => FX0 + C / 0.1 * (FX1 - FX0);
const fy = (v) => FY0 - (v - FLO) / (FHI - FLO) * (FY0 - FY1);
function food(w = 1, labels = true) {
  let o = `<line x1="${FX0}" y1="${FY0}" x2="${FX1}" y2="${FY0}" stroke="${dim}" stroke-width="${f(1.1 * w)}"/>`;
  o += `<line x1="${FX0}" y1="${FY0}" x2="${FX0}" y2="${FY1}" stroke="${dim}" stroke-width="${f(1.1 * w)}"/>`;
  for (const [k, col, sw, dash] of [[K32, OLD, 1.6, '4 3'], [K3724, OLD, 1.6, '2 3'], [KPI, FOOD, 2.6, '']])
    o += `<line x1="${FX0}" y1="${f(fy(k))}" x2="${FX1}" y2="${f(fy(k * 1.1))}" stroke="${col}" stroke-width="${f(sw * w)}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  if (labels) {
    o += text(FX0 - 4, FY0 + 14, '0', 10.5, dim, 'middle', 'normal', 'C');
    o += text(FX1, FY0 + 14, '0.1', 10.5, dim, 'middle', 'normal', 'C');
    o += text(f((FX0 + FX1) / 2), FY0 + 30, 'cα', 11, dim, 'middle', 'normal', 'C');
    o += text(FX1 + 2, f(fy(KPI * 1.1) - 6), 'π/2', 10.5, FOOD, 'end', 'bold', 'C');
  }
  return o;
}
function panelC() {
  let o = text(1002, 40, 'Food-limited equation:', 12.5, FOOD, 'start', 'bold', 'C');
  o += text(1002, 58, 'bound on αr up to which all', 10.5, dim, 'start', 'normal', 'C');
  o += text(1002, 74, 'solutions tend to 0; green: sharp', 10.5, dim, 'start', 'normal', 'C');
  o += food();
  o += text(1002, 300, 'Grey: the earlier 3/2 and', 10.5, dim, 'start', 'normal', 'C');
  o += text(1002, 315, '37/24 sufficient criteria.', 10.5, dim, 'start', 'normal', 'C');
  o += text(1002, 345, 'Discrete time: for d ≥ 23,', 10.5, ink, 'start', 'normal', 'C');
  o += text(1002, 360, 'stable iff α ≤ A(d) =', 10.5, ink, 'start', 'normal', 'C');
  o += text(1002, 375, '2 sin(π/(4d+2)) in the band.', 10.5, ink, 'start', 'normal', 'C');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 556], R: [560, 990], C: [996, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.25 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Stable right up to the edge,', 27, ink, 'start', 'bold');
  s += text(40, 106, 'for a whole band of feedbacks', 27, ink, 'start', 'bold');
  s += text(40, 150, 'Populations pushed back by a delayed feedback settle to', 15, ink);
  s += text(40, 171, 'equilibrium wherever linear theory says they are stable:', 15, ink);
  s += text(40, 192, 'for every delay d ≥ 23 in discrete time, and up to κ = π/2', 15, ink);
  s += text(40, 213, 'in continuous time. This gives cases of the generalised', 15, ink);
  s += text(40, 234, 'Wright conjecture beyond 37/24, and the exact threshold', 15, ink);
  s += text(40, 255, 'for the food-limited equation when cα ≤ 0.1.', 15, ink);
  s += text(40, 306, 'Only the certified band. A proposed proof of the strict range κ &lt; π/2 for the', 12, dim);
  s += text(40, 322, 'whole class was posted publicly on 3 December 2026; not assessed here.', 12, dim);
  s += text(40, 338, 'Wright (c = 0) was proved by van den Berg and Jaquette. At π/2', 12, dim);
  s += text(40, 354, 'attractivity only. Computer-assisted, AI-assisted, internally', 12, dim);
  s += text(40, 370, 'checked; not peer reviewed.', 12, dim);
  s += plane();
  s += panelC();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on global stability of delayed feedback equations. Headline: Stable right up to the edge, for a whole band of feedbacks. Text: populations pushed back by a delayed feedback settle to equilibrium wherever linear theory says they are stable: for every delay d of at least 23 in discrete time, and up to kappa = pi/2 in continuous time. This gives cases of the generalised Wright conjecture beyond 37/24, and the exact threshold for the food-limited equation when c alpha is at most 0.1. A note says that only the certified band is covered, that a proposed proof of the strict range for the whole class was posted publicly on 3 December 2026 and is not assessed here, that Wright\'s case c = 0 was proved by van den Berg and Jaquette, that at pi/2 only attractivity is proved, and that the work is computer-assisted, AI-assisted, internally checked and not peer reviewed. Centre, a chart of the feedback parameter c from -0.3 to 0.15 against the strength kappa = -g\'(0), with dashed levels at 3/2, 37/24 and pi/2: a pale band for -0.3 to 0.15 reaches pi/2; for negative c the part below 37/24 is grey (known) and the strip from 37/24 to pi/2 is orange (this release); a yellow vertical line marks Wright\'s case c = 0. Right, a small chart for the food-limited equation over c alpha from 0 to 0.1: a green line at (pi/2)(1 + c alpha), sharp, above grey lines for the earlier 3/2 and 37/24 criteria. Below, discrete time: for d at least 23, stable if and only if alpha is at most A(d) = 2 sin(pi/(4d+2)) in the band.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DELAY EQUATIONS · GENERALISED WRIGHT CONJECTURE</div>
  <svg viewBox="560 20 400 330" style="width:100%;height:200px" aria-label="The band of feedbacks reaches the stability boundary pi/2; for negative c the strip between 37/24 and pi/2 is proved in this release, and Wright's case c = 0 is marked."><rect x="560" y="20" width="400" height="330" fill="${GROUND}"/>${plane(1.4, false)}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">attractive for κ ≤ π/2</div>
  <div class="note">computer-assisted proof · AI-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
