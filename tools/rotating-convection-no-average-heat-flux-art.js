'use strict';
// Banner for rotating-convection-no-average-heat-flux.
// "This image helps the reader understand" that three patterns of rolls take turns for longer and longer spells, and that the running average of the
// heat current therefore keeps moving between two values and never settles.
// Source: the leading-order amplitude equations of the paper (as in Figure 1), Pr = 10, tau = 100, d = (0.955, 1.045, 1.045), started at the
// logarithms (-0.1, -3, -8). The logarithmic time axis runs from 100 to 60000. The limits 0.97857... and 1.04150... are those of Table 2.
const B = 0.7302016637, C = 2.0843320080, D = [0.955, 1.045, 1.045], LO = 0.978577324244, HI = 1.041501454957, T0 = 100, T1 = 6e4;
const INK = '#1d2f3a', COL = ['#e07b39', '#2f8f9d', '#7a62b3'], PALE = ['#fbe0cb', '#d3ecee', '#e3dcf2'];
const colors = ['#2f8f9d', '#e07b39'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
let RUN = null;
function run() {                                         // classical fourth-order steps for the logarithms and the integral of the heat current
  if (RUN) return RUN;
  const g = (y) => { const s = [0, 1, 2].map((i) => Math.exp(2 * y[i])); return [0, 1, 2].map((i) => D[i] - s[i] - B * s[(i + 2) % 3] - C * s[(i + 1) % 3]).concat(s[0] + s[1] + s[2]); };
  const h = 0.1, add = (y, k, a) => y.map((v, i) => v + a * k[i]); let y = [-0.1, -3, -8, 0], cur = 0; const visits = [{ i: 0, t: 0 }], pts = []; let next = T0;
  for (let n = 1; n * h <= T1 + 1e-6; n++) {
    const a = g(y), b = g(add(y, a, h / 2)), c = g(add(y, b, h / 2)), d = g(add(y, c, h)); y = y.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
    const t = n * h, m = y[0] > y[1] ? (y[0] > y[2] ? 0 : 2) : (y[1] > y[2] ? 1 : 2);
    if (m !== cur) { cur = m; visits.push({ i: m, t }); }
    if (t >= next) { pts.push([t, y[3] / t]); next *= 1.012; }
  }
  RUN = { visits, pts }; return RUN;
}
function check() {
  const { visits, pts } = run(), p = [0, 1, 2].map((i) => (C * D[i] - D[(i + 2) % 3]) / (D[(i + 2) % 3] - B * D[(i + 1) % 3]));
  if (p.some((v, i) => Math.abs(v - [3.35369, 6.37247, 3.25932][i]) > 1e-4)) throw new Error('ratios');
  const V = [0, 1, 2].map((i) => { const a = p[(i + 1) % 3], b = p[(i + 2) % 3]; return (a * b * D[i] + a * D[(i + 2) % 3] + D[(i + 1) % 3]) / (a * b + a + 1); });
  if (Math.abs(Math.min(...V) - LO) > 1e-5 || Math.abs(Math.max(...V) - HI) > 1e-5) throw new Error('limits');
  if (visits.some((v, k) => k && v.i !== (visits[k - 1].i + 1) % 3)) throw new Error('order of the visits');
  const L = pts.filter((q) => q[0] > 2000).map((q) => q[1]); if (Math.min(...L) < LO - 0.01 || Math.max(...L) > HI + 0.01) throw new Error('average outside');
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const PX = 440, PR = 1172, YT = 40, YB = 112, GT = 150, GB = 336, VLO = 0.96, VHI = 1.062;
const px = (t) => PX + (PR - PX) * Math.log(t / T0) / Math.log(T1 / T0), py = (v) => GB - (GB - GT) * (v - VLO) / (VHI - VLO);
const defs = () => `<defs><linearGradient id="rcDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f3fa"/><stop offset="1" stop-color="#fff3df"/></linearGradient>${[0, 60, 120].map((a, i) =>
  `<pattern id="rcRoll${i}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><rect width="16" height="16" fill="${PALE[i]}"/><rect width="8" height="16" fill="${COL[i]}"/></pattern>`).join('')}</defs>`;
function spells() { const v = run().visits; return v.map((q, k) => ({ i: q.i, a: Math.max(q.t, T0), b: k + 1 < v.length ? v[k + 1].t : T1 })).filter((s) => s.b > T0); }
function plot() {
  let o = '';
  for (const s of spells()) {
    const x0 = px(s.a), w = px(s.b) - x0;
    o += `<rect x="${f(x0)}" y="${YB}" width="${f(w)}" height="${GB - YB}" fill="${PALE[s.i]}" fill-opacity="0.6"/>`;
    o += `<rect x="${f(x0)}" y="${YT}" width="${f(w)}" height="${YB - YT}" fill="url(#rcRoll${s.i})" stroke="${INK}" stroke-width="2"/>`;
  }
  for (const v of [LO, HI]) o += `<path d="M ${PX} ${f(py(v))} L ${PR} ${f(py(v))}" stroke="${INK}" stroke-width="1.8" stroke-dasharray="8 6"/>`;
  o += `<path d="M ${run().pts.map((q) => `${f(px(q[0]))} ${f(py(q[1]))}`).join(' L ')}" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>`;
  return o + `<path d="M ${PX} ${GB} L ${PR} ${GB}" stroke="${INK}" stroke-width="2"/>`;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#rcDay)"/>` + plot();
  o += text(32, 60, 'How much heat', 36, INK, 'start', 'bold') + text(32, 101, 'on average?', 36, INK, 'start', 'bold') + text(32, 142, 'No such number.', 36, '#b4511a', 'start', 'bold');
  o += text(32, 188, 'In a warmed, rotating layer of', 20, INK) + text(32, 214, 'fluid, rolls in three directions', 20, INK) + text(32, 240, 'take turns, for ever longer.', 20, INK);
  o += text(32, 282, 'One kind carries less heat, so the', 18, INK) + text(32, 305, 'average is pulled down and up again.', 18, INK);
  o += text(32, 364, 'a proof, extremely close to the', 17, INK) + text(32, 386, 'onset of motion, in a tuned cell', 17, INK);
  o += text(PX, 28, 'Which rolls are present', 18, INK, 'start', 'bold') + text(PR, 28, 'orange: carries less heat', 17, '#a34a14', 'end', 'bold');
  o += text(PX, 138, 'Average heat carried by the motion, up to now', 18, INK, 'start', 'bold');
  o += text(PX + 6, py(HI) - 8, 'upper limit value', 16, INK) + text(PX + 6, py(LO) + 20, 'lower limit value', 16, INK);
  o += text(PX, 360, 'time (equal steps multiply it by the same factor)', 17, INK) + text(PR, 360, 'later', 17, INK, 'end');
  o += text(PX, 386, 'computed from the leading-order equations, an illustration', 17, INK);
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: How much heat on average? No such number. In a warmed, rotating layer of fluid, rolls in three directions take turns, for ever longer. One kind carries less heat, so the average is pulled down and up again. A proof, extremely close to the onset of motion, in a tuned cell. Right, top: a strip of striped blocks shows which rolls are present as time goes on. The stripes have three directions and three colours, orange, blue-green and violet, always in the same order. The orange rolls carry less heat. The time axis is logarithmic, so blocks of similar width stand for longer and longer spells. Right, below: the average, up to each moment, of the heat that the motion carries. The curve falls during the orange spells and rises during the others, and it keeps moving between two dashed limit values without settling. The picture is computed from the leading-order equations and is an illustration, not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">THREE ROLL PATTERNS IN TURN · THE AVERAGE HEAT UP TO NOW</div>
  <svg viewBox="424 30 764 318" style="width:100%;height:232px;border-radius:14px" preserveAspectRatio="none" aria-label="Rolls in three directions take turns for longer and longer spells. The average heat current below them moves between two values and does not settle.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#rcDay)"/>${plot()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
