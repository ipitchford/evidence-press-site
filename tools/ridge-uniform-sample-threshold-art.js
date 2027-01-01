'use strict';
// Banner for ridge-uniform-sample-threshold.
// "This image helps the reader understand" which sample sizes are now settled. Horizontal: the best large-sample penalty in units of
// the smallest feature variance (large = weak signal). Vertical: observations per feature, n/d. The earlier threshold of Dusini and
// Patil (arXiv:2612.24121, Theorem 3.2) climbs without limit; the new one (Theorem 1 and Corollary 2 of the paper) is flat at 20,000.
// Source: both formulas, evaluated for d = 10 features of equal variance (so the effective rank is 10). check() re-evaluates the crossing.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#f4efe2', SOFT = '#c9d6e2';
const colors = ['#f2b134', '#58c4dd'];
const f = (v) => (+v).toFixed(1);
const D = 10, NEW = 20000;
const old = (l) => Math.max(200 * D * Math.max(1, l), 4 * D + 5 + (72 * D + 12) * l * l) / D;
const X0 = 96, X1 = 742, Y0 = 326, Y1 = 92, LX = [-1, 4], LY = [1, 7];
const px = (l) => X0 + (X1 - X0) * (Math.log10(l) - LX[0]) / (LX[1] - LX[0]);
const py = (v) => Y0 - (Y0 - Y1) * (Math.log10(v) - LY[0]) / (LY[1] - LY[0]);
const CROSS = Math.sqrt((NEW * D - 4 * D - 5) / (72 * D + 12));
const TOP = Math.sqrt((1e7 * D - 4 * D - 5) / (72 * D + 12));
function check() {
  if (Math.abs(old(CROSS) - NEW) > 1e-6 * NEW || CROSS < 15 || CROSS > 17) throw new Error('crossing is wrong');
  if (Math.abs(old(0.5) - 200) > 1e-9 || Math.abs(old(TOP) - 1e7) > 10) throw new Error('earlier threshold is wrong');
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function curve(a, b) {
  const p = []; for (let i = 0; i <= 120; i++) { const l = 10 ** (Math.log10(a) + (Math.log10(b) - Math.log10(a)) * i / 120); p.push(`${f(px(l))} ${f(py(old(l)))}`); }
  return p.join('L');
}
function regions() {
  const earlier = `M${f(X0)} ${f(Y1)}L${curve(0.1, TOP)}Z`;
  const fresh = `M${curve(CROSS, TOP)}L${f(X1)} ${f(Y1)}L${f(X1)} ${f(py(NEW))}Z`;
  return `<rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}" fill="#0d1a24" fill-opacity="0.62"/>` +
    `<path d="${earlier}" fill="#58c4dd" fill-opacity="0.42"/><path d="${fresh}" fill="#f2b134" fill-opacity="0.82"/>` +
    `<path d="M${curve(0.1, TOP)}" fill="none" stroke="#9fe3f2" stroke-width="3.5"/>` +
    `<path d="M${X0} ${f(py(NEW))}H${X1}" stroke="#ffd774" stroke-width="3.5" stroke-dasharray="11 7"/>` +
    `<path d="M${X0} ${Y1}V${Y0}H${X1}" fill="none" stroke="#e9e2cf" stroke-width="2"/>`;
}
function render() {
  let o = regions();
  o += text(40, 44, 'When is more data guaranteed to help?', 32, INK, 'start', 'bold');
  o += text(40, 72, 'Ridge regression with the best penalty, Gaussian features', 18, SOFT);
  for (const [v, s] of [[100, '100'], [1e4, '10,000'], [1e6, '1,000,000']]) o += `<path d="M${X0 - 6} ${f(py(v))}H${X0}" stroke="#e9e2cf" stroke-width="2"/>` + text(X0 - 10, py(v) + 5, s, 14, SOFT, 'end');
  o += text(X0, 352, 'strong signal', 16, SOFT) + text(X1, 352, 'weak signal', 16, SOFT, 'end');
  o += text((X0 + X1) / 2, 380, 'best penalty, relative to the smallest feature variance', 16, SOFT, 'middle');
  o += text(118, 150, 'proved in December 2026', 18, INK, 'start', 'bold');
  o += text(118, 172, 'bound climbs as the signal weakens', 16, INK);
  o += text(726, 150, 'proved here', 21, '#1b1405', 'end', 'bold');
  o += text(560, 268, 'still open', 20, INK, 'middle', 'bold');
  o += text(790, 130, 'Observations per feature', 17, SOFT);
  o += text(790, 182, '20,000', 50, '#ffd774', 'start', 'bold');
  o += text(790, 214, 'is enough for every model:', 20, INK);
  o += text(790, 240, 'any covariance, signal and noise.', 20, INK);
  o += text(790, 288, 'The new bound is flat. The earlier', 17, SOFT);
  o += text(790, 310, 'one is lower for strong signals.', 17, SOFT);
  o += text(790, 352, 'Curves: ten features of equal variance', 15, SOFT);
  return o;
}
function checkLabels() {
  const B = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of B) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  B.forEach((a, i) => B.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: When is more data guaranteed to help? Ridge regression with the best penalty, Gaussian features. A chart on logarithmic scales. Horizontal axis: best penalty, relative to the smallest feature variance, from strong signal to weak signal. Vertical axis: observations per feature, with marks at 100, 10,000 and 1,000,000. A blue curve, the threshold proved in December 2026, is level at 200 for strong signals and then climbs as the signal weakens; the region above it is shaded blue. A dashed gold line is flat at 20,000, and the region above that line and below the blue curve, on the weak-signal side, is shaded gold and labelled proved here. Below both the label is still open. At the right: Observations per feature, 20,000 is enough for every model: any covariance, signal and noise. The new bound is flat. The earlier one is lower for strong signals. Curves: ten features of equal variance.';
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">OBSERVATIONS PER FEATURE · WHAT IS PROVED</div>
  <svg viewBox="${X0 - 4} ${Y1 - 4} ${X1 - X0 + 8} ${Y0 - Y1 + 8}" style="width:100%;height:auto;border-radius:14px" aria-label="A climbing blue curve, the earlier threshold, and a flat dashed gold line, the new one; the gold region between them is newly proved.">${regions()}</svg>
  <div class="note">written proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
