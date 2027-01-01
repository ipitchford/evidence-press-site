'use strict';
// Banner for how-much-time-must-one-inspector-waste.
// "This image helps the reader understand" how delaying one half of the clocks a little cancels the ripple of the other half, so that the queue of visits becomes calmer.
// Source: Figure 1 of the paper (checks/clocks.py: 840 sites, 120 clocks), days 0 to 1,200 in steps of 6, in hundredths of a tick. check() adds the two upper curves again on every draw.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#1d3040';
const colors = ['#d9622b', '#0f7f86'];
const NOISE = [494,395,296,-4,197,298,198,-1,100,-200,-499,-598,-498,-597,-196,204,505,305,206,7,-93,8,309,9,-90,-89,11,12,112,113,114,214,115,116,-84,-183,-282,-182,-181,120,-80,-379,-78,322,323,124,24,25,25,226,227,127,28,-171,-371,-270,-269,131,32,132,133,34,-66,-65,-64,36,237,438,238,39,-60,-160,-159,-358,142,-157,-156,-156,-55,45,-54,-153,-353,248,149,249,250,251,251,152,152,53,-246,-46,55,-44,-144,-243,-342,-142,-141,-340,-140,-39,-38,162,263,164,164,265,265,366,167,-33,-32,-231,-231,-430,-429,-429,-228,272,173,474,274,175,276,76,-23,-122,-322,-21,-120,-120,-19,-218,-318,-217,-16,-116,-15,-115,-14,387,387,288,289,189,90,91,-109,-208,-308,-407,-206,-406,-305,-204,296,197,98,98,199,0,100,101,101,102,3,-96,-196,-295,5,106,207,107,8,9,9,10,-189,-189,12,-88,113,214,114,115,-84,-84,117,-182,-182,-81,20,-180,21,-78,122,123,324];
const CHANGE = [-399,-342,-248,-172,-147,-158,-155,-82,82,301,494,577,508,312,66,-140,-250,-257,-201,-132,-81,-48,-13,36,86,107,70,-24,-142,-226,-235,-162,-39,79,146,154,124,96,93,112,126,106,44,-41,-118,-160,-163,-142,-118,-100,-74,-20,68,170,243,246,168,38,-84,-140,-112,-29,46,54,-20,-141,-243,-265,-190,-52,88,173,182,138,85,62,77,112,137,131,95,45,-3,-46,-90,-144,-203,-247,-253,-209,-125,-32,38,69,70,70,92,144,208,254,258,212,131,37,-49,-118,-173,-218,-254,-275,-270,-234,-161,-57,73,213,340,421,425,333,156,-63,-259,-375,-383,-296,-163,-40,38,63,59,54,67,98,135,165,184,189,178,142,70,-42,-175,-297,-369,-370,-305,-203,-99,-11,65,146,240,332,389,375,276,116,-52,-176,-227,-213,-169,-132,-118,-117,-100,-50,32,117,169,162,99,3,-87,-138,-134,-78,8,94,150,153,100,9,-86,-148,-151,-96,-9,73,120,124,104,83,76,76,60,10,-72,-160,-219];
const REST = [96,53,48,-176,50,140,43,-83,182,101,-5,-22,11,-285,-130,64,255,49,5,-125,-174,-40,296,45,-4,18,81,-13,-29,-113,-122,53,76,194,63,-30,-158,-86,-88,232,46,-273,-34,281,205,-37,-138,-117,-93,126,153,107,96,-2,-128,-24,-102,169,-52,-8,21,5,-20,-10,-84,-104,-6,173,48,-13,28,13,23,-221,227,-96,-80,-44,82,176,41,-108,-356,202,59,106,47,4,-2,-57,28,21,-209,23,126,26,-52,-99,-135,112,117,-128,-9,-2,-87,44,90,-55,-90,-10,-5,133,5,-89,41,-19,109,-9,-4,-96,-72,210,-86,99,-108,-121,112,37,15,-59,-263,33,-54,-22,116,-53,-134,-28,162,26,55,-156,-189,90,18,-82,-16,-14,-9,80,-43,-62,-68,-74,183,-31,-29,-88,244,21,-129,-114,30,-132,-18,-16,1,52,35,20,-27,-133,104,110,120,-31,-126,-70,17,104,-40,-36,112,-78,27,66,-37,19,-93,-11,237,-58,-78,2,96,-104,81,-68,50,-38,105];
const rms = (v) => Math.sqrt(v.reduce((t, x) => t + x * x, 0) / v.length);
function check() {
  if (NOISE.length !== 201 || CHANGE.length !== 201 || REST.length !== 201) throw new Error('201 points');
  NOISE.forEach((x, i) => { if (Math.abs(x + CHANGE[i] - REST[i]) > 2) throw new Error('sum at point ' + i); });
  const q = rms(REST) / rms(NOISE); if (!(q > 0.4 && q < 0.56)) throw new Error('about half: ' + q);
}
const X0 = 396, X1 = 1200, K = 0.125, YA = 126, YB = 318;   // one vertical scale for all three curves: 12.5 px a tick
const px = (i) => (X0 + (X1 - X0) * i / 200).toFixed(1);
const path = (v, y0) => 'M' + v.map((y, i) => px(i) + ' ' + (y0 - K * y).toFixed(1)).join('L');
const area = (v, y0, yEnd) => `${path(v, y0)}L${X1} ${yEnd}L${X0} ${yEnd}Z`;
function clock(x, y, r, color, hour, minute, ghost) {
  const hand = (a, l, w, c, o = 1) => `<path d="M${x} ${y}L${(x + l * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(y - l * Math.cos(a * Math.PI / 180)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  let o = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf6" stroke="${color}" stroke-width="5"/>`;
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; o += `<circle cx="${(x + (r - 6) * Math.sin(a)).toFixed(1)}" cy="${(y - (r - 6) * Math.cos(a)).toFixed(1)}" r="${k % 3 ? 0.9 : 1.7}" fill="${INK}"/>`; }
  if (ghost) o += hand(minute - 34, r - 8, 3, color, 0.35);
  return o + hand(hour, r * 0.45, 4, INK) + hand(minute, r - 8, 3, INK) + `<circle cx="${x}" cy="${y}" r="2.8" fill="${color}"/>`;
}
// a rowing boat with the inspector; the keel is at y = 0, the middle at x = 0
const boat = () => '<path d="M-2 -14V-62" stroke="#6b4a2c" stroke-width="3"/><path d="M0 -62L30 -54L0 -45Z" fill="#d9622b"/><path d="M-46 -16H50Q42 6 24 8H-22Q-40 6 -46 -16Z" fill="#a4592f" stroke="#6b3719" stroke-width="2"/><path d="M-42 -9H46" stroke="#e8b98a" stroke-width="2.500"/><path d="M-31 -16Q-32 -38 -21 -39Q-10 -38 -11 -16Z" fill="#f4c21f" stroke="#a37c00" stroke-width="1.500"/><path d="M-30 -27H-12" stroke="#ffffff" stroke-width="3"/><circle cx="-21" cy="-47" r="8" fill="#c98a5e"/><path d="M-31 -48Q-30 -59 -21 -59Q-12 -59 -11 -48Z" fill="#ffffff" stroke="#8c98a3" stroke-width="1.500"/><path d="M-13 -33L4 -27" stroke="#f4c21f" stroke-width="5" stroke-linecap="round"/><rect x="2" y="-37" width="13" height="17" rx="1.500" fill="#ffffff" stroke="#51606d" stroke-width="1.500"/><path d="M5 -32H12M5 -28H12M5 -24H10" stroke="#51606d" stroke-width="1.300"/>';
function waves() {
  const mid = `<path d="M${X0} ${YA}H${X1}" stroke="${INK}" stroke-width="1.500" stroke-dasharray="3 6" opacity="0.5"/>`;
  return mid + `<path d="${area(NOISE, YA, YA)}" fill="${colors[0]}" opacity="0.28"/><path d="${area(CHANGE, YA, YA)}" fill="${colors[1]}" opacity="0.28"/><path d="${path(CHANGE, YA)}" fill="none" stroke="${colors[1]}" stroke-width="3.500" stroke-linejoin="round"/><path d="${path(NOISE, YA)}" fill="none" stroke="${colors[0]}" stroke-width="2.500" stroke-linejoin="round"/>`;
}
const BOAT = 118;
function lake() {
  return `<path d="${area(REST, YB, H)}" fill="url(#hmLake)"/><path d="${path(REST, YB)}" fill="none" stroke="#1767a5" stroke-width="3" stroke-linejoin="round"/>` + `<g transform="translate(${px(BOAT)} ${YB + 2})">${boat()}</g>` +
    `<path d="M${+px(BOAT) - 58} ${YB + 11}Q${+px(BOAT) - 30} ${YB + 17} ${px(BOAT)} ${YB + 11}T${+px(BOAT) + 60} ${YB + 11}" fill="none" stroke="#e6f4fc" stroke-width="3.500" stroke-linecap="round"/>`;
}
function scene() {
  let o = '<defs><linearGradient id="hmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8edf8"/><stop offset="1" stop-color="#fff6e2"/></linearGradient><linearGradient id="hmLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b9fd8"/><stop offset="1" stop-color="#1f6ea9"/></linearGradient></defs>';
  o += `<rect width="${W}" height="${H}" fill="url(#hmSky)"/>`;
  return o + waves() + lake();
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function render() {
  let o = scene();
  o += `<rect x="0" y="0" width="${X0 - 6}" height="${H}" fill="#fffaf0"/><path d="M${X0 - 6} 0V${H}" stroke="#d9ccb0" stroke-width="2"/>`;
  o += clock(48, 126, 30, colors[0], 60, 150) + clock(48, 212, 30, colors[1], 75, 184, true);
  o += text(18, 42, 'Ripples that cancel', 34, INK, 'start', 'bold') + text(18, 72, 'One inspector, 840 sites, 120 clocks', 18.500, INK);
  o += text(92, 121, 'One half of the clocks:', 21, '#a8431a', 'start', 'bold') + text(92, 147, 'their ticks bunch up', 21, INK);
  o += text(92, 207, 'The other half, delayed', 21, '#0b666c', 'start', 'bold') + text(92, 233, 'a little: near mirror image', 21, INK);
  o += `<path d="M18 262H${X0 - 26}" stroke="${INK}" stroke-width="2.500"/>` + text(18, 304, 'Together: calmer water,', 27, '#145a92', 'start', 'bold') + text(18, 336, 'about half the ripple', 27, '#145a92', 'start', 'bold') + text(18, 372, 'Less bunching, less wasted time', 21, INK);
  o += text(1184, 386, '1,200 days', 21, '#ffffff', 'end', 'bold');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > (b.x0 < X0 ? X0 - 8 : W - 6) || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves its place: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: Ripples that cancel. One inspector, 840 sites, 120 clocks. One half of the clocks: their ticks bunch up. The other half, delayed a little: near mirror image. Together: calmer water, about half the ripple. Less bunching, less wasted time. Right, computed curves over 1,200 days of one timetable. Above, an orange wavy line, the irregularity of 60 clocks, and a teal wavy line, the change made by delaying the other 60, which is close to its mirror image. Below, on the same scale, their sum: a much flatter line, drawn as the surface of a lake, with an inspector in a small boat. The boat and the lake are illustrative.';
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TWO RIPPLES · ONE CALMER SUM</div>
  <svg viewBox="404 8 620 392" style="width:100%;height:auto;border-radius:14px" aria-label="Two wavy lines that nearly mirror each other, and below them their much flatter sum, drawn as calm water with an inspector in a boat.">${scene()}</svg>
  <div class="note">proved only for enormous intervals · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
