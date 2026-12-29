'use strict';
// Banner for faraday-waves-in-a-tank.
// "This image helps the reader understand" what repeats only every two shakes, where the threshold lies, and why the side of resonance decides
// whether the small wave attracts nearby motions.
// Source: Theorem 1.1 and Corollary 1.2 of the paper. Middle: a standing wave cos(3 pi x/L) cos(omega t) at three moments, one shake apart
// (a drawing; its height is exaggerated). Right: the explicit tank (g = sigma = 1, L1 = pi, depth (1/2) log 3, longest wave), where
// mu* = 3/sqrt(2) and tau = -497/80. The curve is the leading term a_c = 2 sqrt(nu) sqrt(e^2 + mu*^2), with a/(2 sqrt(nu)) upwards and -e to the
// right, so that faster shaking lies to the right. The point e = 0 is left out of the theorem.
const MU = 3 / Math.SQRT2, TAU = -497 / 80;
const INK = '#17323b', WARN = '#b83a24', GOOD = '#2f7d4a', WATER = '#3f9fbd', DEEP = '#1f6f8b';
const colors = ['#1f6f8b', '#f3b65b'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const ac = (e) => Math.hypot(e, MU);                    // a_c / (2 sqrt(nu)), leading term
const EMAX = 4;
function check() {
  const h = Math.log(3) / 2, om = 1;
  if (Math.abs(Math.pow(om, 1.5) / (Math.SQRT2 * Math.sinh(h) ** 2) - MU) > 1e-12) throw new Error('mu*');
  const c = 1 / Math.tanh(h), s = 1;
  const tau = -(81 * s ** 3 * c + 36 * s * s * c ** 4 + 27 * s * s * c * c - 27 * s * s + 45 * s * c ** 5 - 18 * s * c ** 3 + 9 * c ** 6 - 12 * c ** 4 - 3 * c * c - 2) / (16 * (3 * s + c) * (3 * s * c - 1));
  if (Math.abs(tau - TAU) > 1e-12) throw new Error('tau');
  if (!(-1 * TAU > 0 && 1 * TAU < 0)) throw new Error('side of the branch');  // e < 0 (faster): above and attracting; e > 0 (slower): below, unstable
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const defs = () => '<defs><linearGradient id="fwDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff0f7"/><stop offset="0.62" stop-color="#f6f7ec"/><stop offset="1" stop-color="#ffeccb"/></linearGradient><linearGradient id="fwWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6da"/><stop offset="1" stop-color="#2f86a3"/></linearGradient></defs>';
// middle: three tanks, one shake apart
const TX = 398, TW = 356, TH = 78, TOP = [62, 166, 270];
const path = (y0, amp) => Array.from({ length: 73 }, (_, i) => `${f(TX + TW * i / 72)} ${f(y0 - amp * Math.cos(3 * Math.PI * i / 72))}`).join(' L ');
function tanks() {
  let o = '';
  TOP.forEach((t, j) => {
    const y0 = t + 30, a = j % 2 ? -17 : 17, b = t + TH;
    o += `<path d="M ${TX} ${b} L ${path(y0, a)} L ${TX + TW} ${b} Z" fill="url(#fwWater)"/>`;
    o += `<path d="M ${TX} ${f(y0)} L ${TX + TW} ${f(y0)}" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="7 6"/>`;
    o += `<path d="M ${path(y0, a)}" fill="none" stroke="${INK}" stroke-width="3.2"/>`;
    o += `<path d="M ${TX} ${t - 2} L ${TX} ${b} L ${TX + TW} ${b} L ${TX + TW} ${t - 2}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  });
  return o;
}
function shaker() {   // up and down
  const x = 380, y1 = 92, y2 = 318;
  return `<path d="M ${x} ${y1 + 12} L ${x} ${y2 - 12}" stroke="#d08a2e" stroke-width="5"/><path d="M ${x - 9} ${y1 + 14} L ${x} ${y1} L ${x + 9} ${y1 + 14} Z M ${x - 9} ${y2 - 14} L ${x} ${y2} L ${x + 9} ${y2 - 14} Z" fill="#d08a2e"/>`;
}
// right: threshold curve
const PX = 832, PW = 340, PY = 338, PT = 62, YM = 5.0, px = (e) => PX + PW / 2 - PW / 2 * e / EMAX, py = (v) => PY - (PY - PT) * v / YM;
function curve(e0, e1, d = 0) { return Array.from({ length: 61 }, (_, i) => { const e = e0 + (e1 - e0) * i / 60; return `${f(px(e))} ${f(py(ac(e)) + d)}`; }); }
function plot() {
  const all = curve(EMAX, -EMAX), g = 0.16, B = 24;
  let o = `<rect x="${PX}" y="${PT}" width="${PW}" height="${PY - PT}" fill="#ffffff" fill-opacity="0.75"/>`;
  o += `<path d="M ${PX} ${PT} L ${all.join(' L ')} L ${PX + PW} ${PT} Z" fill="#fce3b4"/>`;
  o += `<path d="M ${curve(EMAX, g).join(' L ')} L ${curve(g, EMAX, B).join(' L ')} Z" fill="#eda08f"/>`;
  o += `<path d="M ${curve(-g, -EMAX, -B).join(' L ')} L ${curve(-EMAX, -g).join(' L ')} Z" fill="#8cc79c"/>`;
  o += `<path d="M ${all.join(' L ')}" fill="none" stroke="${INK}" stroke-width="3.4"/>`;
  o += `<path d="M ${PX} ${PT} L ${PX} ${PY} L ${PX + PW} ${PY}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  o += `<path d="M ${f(px(0))} ${PY} L ${f(px(0))} ${PY - 9}" stroke="${INK}" stroke-width="2"/>`;
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#fwDay)"/>` + tanks() + shaker() + plot();
  o += text(32, 58, 'Shake a tank.', 34, INK, 'start', 'bold') + text(32, 97, 'When do standing', 34, INK, 'start', 'bold') + text(32, 136, 'waves appear?', 34, INK, 'start', 'bold');
  o += text(32, 180, 'At a definite strength. The', 20, INK) + text(32, 206, 'friction and the tuning set it.', 20, INK);
  o += text(32, 250, 'The tuning also decides whether', 18, INK) + text(32, 273, 'the first small wave attracts', 18, INK) + text(32, 296, 'the motions near it.', 18, INK);
  o += text(32, 365, 'a proof for small viscosity and', 17, INK) + text(32, 386, 'side walls without friction', 17, INK);
  o += text(TX, 38, 'The wave repeats only every two shakes', 18, DEEP, 'start', 'bold');
  o += text(TX + TW / 2, TOP[0] + 68, 'start', 17, '#ffffff', 'middle', 'bold') + text(TX + TW / 2, TOP[1] + 68, 'one shake later', 17, '#ffffff', 'middle', 'bold') + text(TX + TW / 2, TOP[2] + 68, 'two shakes later', 17, '#ffffff', 'middle', 'bold');
  o += text(TX, 380, 'a drawing, height exaggerated', 17, INK);
  o += text(PX, 28, 'One tank, worked out exactly:', 17, INK) + text(PX, 50, 'shaking strength', 17, INK);
  o += text(px(0), 96, 'flat surface unstable', 18, '#8a5a10', 'middle', 'bold');
  o += text(px(0), 268, 'flat surface stable', 18, DEEP, 'middle', 'bold');
  o += text(PX + 8, 302, 'small wave: unstable', 16, WARN, 'start', 'bold');
  o += text(PX + PW - 8, 326, 'small wave: attracts', 16, GOOD, 'end', 'bold');
  o += text(PX, 360, 'shaken slower', 17, INK) + text(px(0), 360, 'tuned', 17, INK, 'middle') + text(PX + PW, 360, 'faster', 17, INK, 'end');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: Shake a tank. When do standing waves appear? At a definite strength. The friction and the tuning set it. The tuning also decides whether the first small wave attracts the motions near it. A proof for small viscosity and side walls without friction. Middle: a tank of water at three moments, one shake apart. Where the surface has crests at the start it has troughs one shake later, and crests again after two shakes, so the wave repeats only every two shakes. This is a drawing with exaggerated height. Right: a chart for one tank that is worked out exactly. The horizontal direction is the shaking frequency, from slower to faster, and the vertical direction is the shaking strength. A curve that is lowest where the tank is tuned separates a flat surface that is stable, below, from one that is unstable, above. On the slower side a red band just below the curve marks small waves that are unstable. On the faster side a green band just above the curve marks small waves that attract nearby motions. The curve is the leading term of the formula in the theorem; the point of exact tuning is left out of the theorem.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">FARADAY WAVES · THREE MOMENTS, ONE SHAKE APART</div>
  <svg viewBox="366 48 400 308" style="width:100%;height:290px;border-radius:14px" aria-label="A tank of water at three moments, one shake apart. Crests become troughs after one shake and crests again after two.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#fwDay)"/>${tanks()}${shaker()}</svg>
  <div class="note">mathematical proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
