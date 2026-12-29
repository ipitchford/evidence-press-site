'use strict';
// Banner for small-imperfection-selects-heat-current.
// "This image helps the reader understand" that the average heat current of a perfect layer keeps wandering, that with a tiny fixed unevenness it
// settles, and that weaker unevenness settles closer to one value, very slowly.
// Source: leading-order amplitude equations of the paper with d = (0.955, 1.045, 1.045) and a steady drive of the same strength e for all three rolls;
// e = 0 (perfect), 1e-4, 1e-12, 1e-40. All four start at the logarithms (-0.1, -3, -8). Time axis logarithmic, 30 to 200000.
const B = 0.7302016637, C = 2.0843320080, D = [0.955, 1.045, 1.045], LO = 0.978577324244, HI = 1.041501454957, SEL = 1.0227469089903, T0 = 30, T1 = 2e5;
const INK = '#1d2f3a', PERFECT = '#7d8b94';
const CASES = [{ e: 0, col: PERFECT, w: 3.4 }, { e: 1e-4, col: '#c2571a', w: 4.2 }, { e: 1e-12, col: '#1f7f8c', w: 4.2 }, { e: 1e-40, col: '#6a4fb0', w: 4.2 }];
const colors = ['#1f7f8c', '#c2571a'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
let RUN = null;
function integrate(e) {                                  // classical fourth-order steps for the logarithms and the integral of the heat current
  const g = (y) => { const s = [0, 1, 2].map((i) => Math.exp(2 * y[i])); return [0, 1, 2].map((i) => D[i] - s[i] - B * s[(i + 2) % 3] - C * s[(i + 1) % 3] + (e ? e * Math.exp(-y[i]) : 0)).concat(s[0] + s[1] + s[2]); };
  const h = 0.1, add = (y, k, a) => y.map((v, i) => v + a * k[i]), pts = [], visits = []; let y = [-0.1, -3, -8, 0], next = T0, cur = 0;
  for (let n = 1; n * h <= T1 + 1e-6; n++) {
    const a = g(y), b = g(add(y, a, h / 2)), c = g(add(y, b, h / 2)), d = g(add(y, c, h)); y = y.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
    const t = n * h, m = y[0] > y[1] ? (y[0] > y[2] ? 0 : 2) : (y[1] > y[2] ? 1 : 2);
    if (m !== cur) { cur = m; visits.push({ i: m, t }); }
    if (t >= next) { pts.push([t, y[3] / t]); next *= 1.012; }
  }
  return { pts, visits, end: y[3] / T1 };
}
function run() { if (!RUN) RUN = CASES.map((c) => integrate(c.e)); return RUN; }
function check() {
  const R = run(), rate = [0, 1, 2].map((i) => D[(i + 1) % 3] - B * D[i]), S = rate.reduce((s, x) => s + 1 / x, 0);
  if (Math.abs(rate.reduce((s, x, i) => s + D[i] / x, 0) / S - SEL) > 1e-8) throw new Error('selected value');
  const late = R[0].pts.filter((q) => q[0] > 2000).map((q) => q[1]);
  if (Math.min(...late) < LO - 0.01 || Math.max(...late) > HI + 0.01 || Math.max(...late) - Math.min(...late) < 0.04) throw new Error('perfect layer');
  for (let k = 1; k < 4; k++) {                          // period close to S |log e|; end value below the selected one and closer for smaller e
    const v = R[k].visits.filter((q) => q.i === 0), L = -Math.log(CASES[k].e), P = (v[v.length - 1].t - v[v.length - 6].t) / 5;
    if (Math.abs(P - S * L) > 40) throw new Error('period ' + P + ' ' + S * L);
    if (!(R[k].end < SEL) || (k > 1 && !(R[k].end > R[k - 1].end))) throw new Error('order of the settled values');
  }
  return R.map((r) => r.end);
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const PX = 452, PR = 1030, GT = 48, GB = 338, VLO = 0.965, VHI = 1.052;
const px = (t) => PX + (PR - PX) * Math.log(t / T0) / Math.log(T1 / T0), py = (v) => Math.max(GT, Math.min(GB, GB - (GB - GT) * (v - VLO) / (VHI - VLO)));
const defs = () => '<defs><linearGradient id="siDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf5f7"/><stop offset="1" stop-color="#fff1dc"/></linearGradient></defs>';
function plot() {
  const R = run(), path = (r) => { const q = r.pts.filter((p) => p[1] > VLO && p[1] < VHI); return 'M ' + q.map((p) => `${f(px(p[0]))} ${f(py(p[1]))}`).join(' L '); };
  let o = `<rect x="${PX}" y="${f(py(HI))}" width="${PR - PX}" height="${f(py(LO) - py(HI))}" fill="#ffffff" fill-opacity="0.75"/>`;
  o += `<path d="M ${PX} ${f(py(SEL))} L ${PR + 6} ${f(py(SEL))}" stroke="${INK}" stroke-width="2.4" stroke-dasharray="9 6"/>`;
  R.forEach((r, k) => { o += `<path d="${path(r)}" fill="none" stroke="${CASES[k].col}" stroke-width="${CASES[k].w}" stroke-linejoin="round"/>`; });
  return o + `<path d="M ${PX} ${GB} L ${PR} ${GB}" stroke="${INK}" stroke-width="2"/>`;
}
function render() {
  const R = run();
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#siDay)"/>` + plot();
  o += text(32, 60, 'Perfect layer:', 34, '#5d6b74', 'start', 'bold') + text(32, 98, 'no average heat.', 34, '#5d6b74', 'start', 'bold');
  o += text(32, 146, 'Typical slight flaw:', 34, '#b4511a', 'start', 'bold') + text(32, 184, 'an average appears.', 34, '#b4511a', 'start', 'bold');
  o += text(32, 228, 'Weaken a typical flaw of fixed', 20, INK) + text(32, 253, 'shape: the average creeps to one', 20, INK) + text(32, 278, 'value, the same for all such flaws.', 20, INK);
  o += text(32, 362, 'a proof, extremely close to the', 17, INK) + text(32, 384, 'onset of motion, in a tuned cell', 17, INK);
  o += text(PX, 32, 'Average heat carried by the motion, up to now', 18, INK, 'start', 'bold');
  const X = PR + 14;
  o += text(X, py(SEL) - 12, 'selected value', 16, INK, 'start', 'bold');
  o += text(X, py(SEL) + 14, 'flaw 10⁻⁴⁰', 17, CASES[3].col, 'start', 'bold') + text(X, py(SEL) + 38, 'flaw 10⁻¹²', 17, CASES[2].col, 'start', 'bold') + text(X, py(R[1].end) + 10, 'flaw 10⁻⁴', 17, CASES[1].col, 'start', 'bold');
  o += text(PX + 8, py(HI) - 10, 'grey: the perfect layer keeps wandering', 17, '#5d6b74', 'start', 'bold');
  o += text(PX, 360, 'time (equal steps multiply it by the same factor)', 17, INK) + text(PR, 360, 'later', 17, INK, 'end');
  o += text(PX, 384, 'computed from the leading-order equations, an illustration', 17, INK);
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: Perfect layer: no average heat. Typical slight flaw: an average appears. Weaken a typical flaw of fixed shape: the average creeps to one value, the same for all such flaws. A proof, extremely close to the onset of motion, in a tuned cell. Right: four curves show the average, up to each moment, of the heat that the motion carries, against time on a logarithmic axis. All four start together. The grey curve belongs to the perfect layer; it keeps moving up and down inside a white band and never settles. The other three belong to layers with a steady flaw of strength ten to the minus 4, ten to the minus 12 and ten to the minus 40. Each leaves the grey curve and settles. The smaller the flaw, the later it settles and the closer to a dashed line, the selected value, but the approach is very slow. The picture is computed from the leading-order equations and is an illustration, not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">GREY: PERFECT LAYER · COLOURS: LAYERS WITH A TINY FLAW</div>
  <svg viewBox="440 38 602 308" style="width:100%;height:232px;border-radius:14px" preserveAspectRatio="none" aria-label="The average heat current of a perfect layer keeps wandering. With a tiny flaw it settles, and smaller flaws settle closer to one value.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#siDay)"/>${plot()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
