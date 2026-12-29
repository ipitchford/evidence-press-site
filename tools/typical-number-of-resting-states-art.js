'use strict';
// Banner for typical-number-of-resting-states.
// "This image helps the reader understand" why an average can mislead, and that here it does not: the number of resting states in one large
// random network grows at the same exponential rate as the average over all networks.
// Source: Section 1.1 and Theorem 1.1 of the paper. Each disc is one random network and each dot one resting state. Both scenes use the same
// discs at the same scale. The numbers of dots are chosen for the sketch and are not data.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#1f3340', FEW = '#a8481a', MANY = '#1c6b5a';
const colors = ['#1c6b5a', '#a8481a'];
const f = (v) => (+v).toFixed(1);
const COLS = 5, ROWS = 4, R = 27, STEP = 66, RARE = 13;
const LEFT = Array.from({ length: COLS * ROWS }, (_, i) => (i === RARE ? 420 : 1));                  // one exceptional network carries the average
const RIGHT = [22, 19, 25, 20, 23, 18, 24, 21, 26, 19, 23, 20, 22, 25, 18, 21, 24, 20, 23, 19];       // all are well filled, not all alike
function check() {
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  if (LEFT.length !== RIGHT.length || LEFT.filter((v) => v === 1).length !== 19) throw new Error('scenes');
  if (Math.abs(mean(LEFT) - mean(RIGHT)) > 1) throw new Error('the two averages of the sketch should agree');
  if (new Set(RIGHT).size < 5 || Math.min(...RIGHT) < 0.75 * mean(RIGHT)) throw new Error('second scene');
  return [mean(LEFT), mean(RIGHT)];
}
const defs = () => '<defs><linearGradient id="tnDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f3f8"/><stop offset="1" stop-color="#fdf3d9"/></linearGradient></defs>';
const GOLD = Math.PI * (3 - Math.sqrt(5));
function dots(cx, cy, n, r, size, col) {                 // sunflower arrangement: an even filling of the disc
  let o = ''; for (let k = 0; k < n; k++) { const q = n === 1 ? 0 : r * Math.sqrt((k + 0.5) / n), a = k * GOLD; o += `<circle cx="${f(cx + q * Math.cos(a))}" cy="${f(cy + q * Math.sin(a))}" r="${size}" fill="${col}"/>`; } return o;
}
function scene(x0, y0, N, col) {
  let o = '', big = '';
  N.forEach((n, i) => {
    const cx = x0 + STEP * (i % COLS) + R, cy = y0 + STEP * Math.floor(i / COLS) + R;
    if (n > 100) big = `<circle cx="${f(cx)}" cy="${f(cy)}" r="60" fill="#fff7ea" stroke="${col}" stroke-width="3"/>` + dots(cx, cy, n, 56, 2.3, col);
    else o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${R}" fill="#ffffff" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.8"/>` + dots(cx, cy, n, 22, n === 1 ? 4.2 : 3.1, col);
  });
  return o + big;
}
const X1 = 418, X2 = 822, Y0 = 82;
const picture = () => scene(X1, Y0, LEFT, FEW) + `<path d="M 782 40 L 782 362" stroke="${INK}" stroke-opacity="0.3" stroke-width="1.6"/>` + scene(X2, Y0, RIGHT, MANY);
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#tnDay)"/>` + picture();
  ['How many resting', 'states does one', 'network have?'].forEach((l, i) => { o += text(32, 58 + 39 * i, l, 35, INK, 'start', 'bold'); });
  ['Very many, growing at the', 'exponential rate of the', 'average over all networks.'].forEach((l, i) => { o += text(32, 186 + 29 * i, l, 23, MANY, 'start', 'bold'); });
  o += text(32, 290, 'one disc: one random network', 18, INK) + text(32, 315, 'one dot: one resting state', 18, INK);
  o += text(32, 354, 'large networks, no input,', 17, INK) + text(32, 377, 'strong connections; a sketch, not data', 17, INK);
  o += text(X1, 36, 'An average can come', 20, FEW, 'start', 'bold') + text(X1, 61, 'from a few exceptions', 20, FEW, 'start', 'bold');
  o += text(X2, 36, 'Proved: here one typical', 20, MANY, 'start', 'bold') + text(X2, 61, 'network keeps pace with it', 20, MANY, 'start', 'bold');
  o += text(X1, 382, 'what could have happened', 18, INK) + text(X2, 382, 'what does happen', 18, INK);
  return o;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: How many resting states does one network have? Very many, growing at the exponential rate of the average over all networks. Large networks, no input, strong connections; a sketch, not data. Two scenes with twenty discs each. One disc is one random network, and one dot is one resting state. In the first scene, headed An average can come from a few exceptions, nineteen discs hold a single dot and one swollen disc holds several hundred; this is what could have happened. In the second scene, headed Proved: here one typical network keeps pace with it, all twenty discs are well filled, with somewhat different numbers of dots; this is what does happen. The average number of dots is the same in both scenes.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">ONE DISC: ONE NETWORK · ONE DOT: ONE RESTING STATE</div>
  <svg viewBox="404 74 760 278" style="width:100%;height:240px;border-radius:14px" aria-label="Left: nineteen networks with one resting state and one with hundreds. Right: twenty networks that all have many.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#tnDay)"/>${picture()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
