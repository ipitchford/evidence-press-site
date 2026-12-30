'use strict';
// Banner for equal-roll-waves-persistence.
// "This image helps the reader understand" that evenly spaced surges last only within a band of spacings: too close and neighbours trade length
// in alternation, too far apart and a growing oscillation sets in, and in between the equal train persists.
// Source: Theorems C and D, Section 1.2 and Table 2.1 of the paper at Froude number 4 (stable wavelengths from 0.7455 to 4.072 sonic depths,
// ratio about 5.46). The depth along each surge solves the profile equation (2.3) of the paper, H' = F^2 (H-a)(H-z)/(H^2+H+1), between the
// depths L and R of (2.4); it is integrated here. Lengths in the three scenes share one scale. Water runs down to the right: the depth rises
// smoothly along the flow and drops at the front, which is the steep, downhill side. The disturbances (left: alternate lengths with the total
// unchanged; right: ripples) are a sketch, not a computed mode.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#1d3040', BAD = '#b8430b', GOOD = '#0b6b57';
const colors = ['#1f7fa8', '#b8430b'];
const f = (v) => (+v).toFixed(1);
const F = 4, A = (1 + 2 * F + Math.sqrt(1 + 4 * F)) / (2 * F * F), Z = (1 + 2 * F - Math.sqrt(1 + 4 * F)) / (2 * F * F);
const LOW = 0.745541, HIGH = 4.072;                      // Table 2.1, F = 4
function profile(length) {                               // finds the wave of this length; returns depth as a function of the position s in [0,1]
  const xs = (L) => {
    const R = Math.sqrt(L * L / 4 + 2 / L) - L / 2, n = 4000, u0 = Math.log(L - A), u1 = Math.log(R - A);
    const g = (u) => { const h = A + Math.exp(u); return (h * h + h + 1) / (F * F * (h - Z)); };   // dx/du with u = log(H - a)
    const x = [0], h = [L];
    for (let i = 0; i < n; i++) { const d = (u1 - u0) / n, u = u0 + i * d; x.push(x[i] + d * (g(u) + 4 * g(u + d / 2) + g(u + d)) / 6); h.push(A + Math.exp(u + d)); }
    return { x, h, L, R };
  };
  let lo = -40, hi = Math.log(1 - A) - 1e-9;             // u of the lowest depth; the length decreases as u increases
  for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2, w = xs(A + Math.exp(m)); if (w.x[w.x.length - 1] > length) lo = m; else hi = m; }
  const w = xs(A + Math.exp((lo + hi) / 2)), X = w.x[w.x.length - 1];
  const at = (s) => { let a = 0, b = w.x.length - 1; const t = s * X; while (b - a > 1) { const m = (a + b) >> 1; if (w.x[m] <= t) a = m; else b = m; } return w.h[a] + (w.h[b] - w.h[a]) * (t - w.x[a]) / (w.x[b] - w.x[a]); };
  return { at, X, L: w.L, R: w.R };
}
const PX = 90, PY = 42, SLOPE = 0.045, BED = 262;        // pixels per sonic depth along and across the channel; tilt of the bed; bed level at the left end
const SHORT = 0.62, MID = 1.5, LONG = 4.35;
const SCENES = [
  { x: 40, base: SHORT, waves: [0.46, 0.78, 0.46, 0.78], kind: 'close' },
  { x: 296, base: MID, waves: [1.5, 1.5, 1.5], kind: 'last' },
  { x: 736, base: LONG, waves: [LONG], kind: 'far', tail: 0.3 }
];
const memo = {};
const prof = (l) => memo[l] || (memo[l] = profile(l));
function check() {
  if (!(SHORT < LOW && LOW < MID && MID < HIGH && HIGH < LONG)) throw new Error('lengths and the band disagree');
  if (Math.abs(HIGH / LOW - 5.46) > 0.005) throw new Error('ratio');
  const w = SCENES[0].waves; if (w.length !== 4 || Math.abs(w.reduce((a, b) => a + b, 0) - 4 * SHORT) > 1e-9 || !(w[0] < SHORT && w[1] > SHORT && w[2] < SHORT && w[3] > SHORT)) throw new Error('left scene');
  for (const l of [SHORT, MID, LONG]) { const p = prof(l); if (Math.abs(p.X - l) > 1e-6 || Math.abs(p.L * p.R * (p.L + p.R) - 2) > 1e-9 || !(p.at(0.2) < p.at(0.8))) throw new Error('profile ' + l); }
}
const width = (s) => PX * ((s.tail || 0) + s.waves.reduce((a, b) => a + b, 0));
function surface(s) {                                    // points of the water surface, left (uphill) to right (downhill); fronts are the vertical drops
  const p = prof(s.base), pts = [], fronts = []; let x = s.x;
  const y = (xx, h) => BED + SLOPE * (xx - s.x) - PY * h;
  if (s.tail) { for (let i = 0; i <= 12; i++) { const t = 1 - (s.tail / s.base) * (1 - i / 12), xx = x + PX * s.tail * i / 12; pts.push([xx, y(xx, p.at(t))]); } x += PX * s.tail; fronts.push([x, y(x, p.R), y(x, p.L)]); }
  for (const l of s.waves) {
    const n = s.kind === 'far' ? 260 : 60;
    for (let i = 0; i <= n; i++) {
      const t = i / n, xx = x + PX * l * t;
      const r = s.kind === 'far' ? 0.017 * Math.exp(2.4 * t) * Math.sin(2 * Math.PI * 11 * t) * Math.min(1, 14 * (1 - t)) : 0;
      pts.push([xx, y(xx, p.at(t) + r)]);
    }
    x += PX * l; fronts.push([x, y(x, p.R), y(x, p.L)]);
  }
  return { pts, fronts, end: x };
}
const DX = 13, DY = -15;                                 // the far edge of the water, seen slightly from above
const line = (p) => p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L');
function chute(s) {
  const { pts, fronts, end } = surface(s), b0 = BED, b1 = BED + SLOPE * (end - s.x), back = pts.map((q) => [q[0] + DX, q[1] + DY]);
  let o = `<path d="M${line([[s.x + DX, b0 - 104], [end + DX, b1 - 104], [end + DX, b1 + DY], [s.x + DX, b0 + DY]])}Z" fill="#d9d3c4"/><path d="M${line([[s.x + DX, b0 - 104], [end + DX, b1 - 104]])}" stroke="#f6f1e4" stroke-width="4"/>`;
  for (let x = s.x + DX + 40; x < end; x += 56) o += `<path d="M${f(x)} ${f(b0 + SLOPE * (x - s.x) - 101)}V${f(b0 + SLOPE * (x - s.x) - 20)}" stroke="#c3bcaa" stroke-width="1.5"/>`;
  o += `<path d="M${line(pts)}L${line(back.slice().reverse())}Z" fill="#9fdcec"/>`;
  o += `<path d="M${f(s.x)} ${f(b0)}L${line(pts)}L${f(end)} ${f(b1)}Z" fill="url(#rwWater)"/>`;
  for (const [x, yt, yb] of fronts) {                    // the front: steep face on the downhill side, with foam along its crest
    o += `<path d="M${line([[x, yt], [x + DX, yt + DY], [x + DX, yb + DY], [x, yb]])}Z" fill="#ffffff" fill-opacity=".92"/><path d="M${line([[x, yb], [x, yt], [x + DX, yt + DY]])}" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  o += `<path d="M${line(pts)}" fill="none" stroke="#0f5f86" stroke-width="2.2" stroke-linejoin="round"/>`;
  o += `<path d="M${line([[s.x - 4, b0], [end + 4, b1], [end + 4, b1 + 15], [s.x - 4, b0 + 15]])}Z" fill="#8d8778"/><path d="M${line([[s.x - 4, b0], [end + 4, b1]])}" stroke="#5f5a4e" stroke-width="2.5"/>`;
  if (s.kind === 'close') {                              // lengths of the four surges: short, long, short, long
    let x = s.x; s.waves.forEach((l, i) => { const y0 = b0 + SLOPE * (x - s.x), y1 = b0 + SLOPE * (x + PX * l - s.x); o += `<path d="M${line([[x + 2, y0 + 5], [x + PX * l - 2, y1 + 5], [x + PX * l - 2, y1 + 12], [x + 2, y0 + 12]])}Z" fill="${i % 2 ? '#ffe08a' : '#ff9a4d'}"/>`; x += PX * l; });
  }
  return o;
}
const defs = () => '<defs><linearGradient id="rwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfeafa"/><stop offset=".62" stop-color="#fdf6df"/><stop offset="1" stop-color="#f3ecd2"/></linearGradient><linearGradient id="rwWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46b0d2"/><stop offset="1" stop-color="#176b95"/></linearGradient></defs>';
const land = () => '<path d="M0 214C120 168 230 190 350 176S600 148 760 172S1040 150 1200 184V400H0Z" fill="#cfe0b2"/><path d="M0 252C200 226 420 244 640 232S1000 236 1200 222V400H0Z" fill="#b5cf95"/><path d="M0 312H1200V400H0Z" fill="#f7f2e0"/>';
const picture = () => SCENES.map(chute).join('');
const RX = 40, RU = 1120 / 5;                            // ruler: length of one surge from 0 to 5 sonic depths
function ruler() {
  const y = 334, x = (l) => RX + RU * l;
  let o = `<rect x="${RX}" y="${y}" width="${f(x(LOW) - RX)}" height="26" fill="#ffb27a"/><rect x="${f(x(LOW))}" y="${y}" width="${f(x(HIGH) - x(LOW))}" height="26" fill="#8fd9c0"/><rect x="${f(x(HIGH))}" y="${y}" width="${f(x(5) - x(HIGH))}" height="26" fill="#ffb27a"/>`;
  for (const l of [LOW, HIGH]) o += `<path d="M${f(x(l))} ${y - 6}v38" stroke="${INK}" stroke-width="4"/>`;
  o += text(RX + 83, y + 19, 'too close', 19, BAD, 'middle', 'bold') + text((x(LOW) + x(HIGH)) / 2, y + 19, 'equal surges last: one unbroken band of lengths', 19, GOOD, 'middle', 'bold') + text((x(HIGH) + x(5)) / 2, y + 19, 'too long', 19, BAD, 'middle', 'bold');
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#rwSky)"/>` + land() + picture() + '<g class="og-hide">' + ruler() + '</g>';
  o += text(40, 48, 'How far apart must equal surges be to last?', 36, INK, 'start', 'bold');
  o += text(40, 78, 'Roll waves run down a steep channel. Neither too close together nor too far apart.', 20, INK);
  o += text(1160, 48, 'water runs downhill →', 19, INK, 'end');
  const lab = (x, a, b, c) => text(x, 114, a, 21, c, 'start', 'bold') + text(x, 138, b, 19, c, 'start', 'bold');
  o += lab(40, 'too close', 'neighbours trade length', BAD) + lab(309, 'in between', 'evenly spaced surges that last', GOOD) + lab(749, 'too long', 'an oscillation grows', BAD);
  o += text(40, 387, 'Example: Froude number 4, longest stable wave about 5.5 times the shortest. A sketch, not a simulation.', 18, INK);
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
const description = 'Banner. Text: How far apart must equal surges be to last? Roll waves run down a steep channel. Neither too close together nor too far apart. Three stretches of a concrete channel in daylight, seen from the side, with water running downhill to the right. Each surge has a steep front on its downhill side, and behind the front, uphill, the depth falls away smoothly. Left, too close: four surges, alternately short and long, with the same total length as four equal ones; neighbours trade length. Middle: three equal, evenly spaced surges that last. Right, too long: one very long surge with ripples that grow along it; an oscillation grows. Below, a scale for the length of one surge with one unbroken green band marked equal surges last, between too close and too long. Example: Froude number 4, longest stable wave about 5.5 times the shortest. A sketch, not a simulation.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">TOO CLOSE · THEY LAST · TOO LONG</div>
  <svg viewBox="-65 0 580 408" style="width:100%;height:auto;border-radius:14px" aria-label="Three stretches of a steep channel, one below the other: four crowded surges of alternating length, three equal surges, and one very long surge with ripples.">${defs()}<rect x="-65" y="0" width="580" height="408" fill="url(#rwSky)"/>${SCENES.map((s, i) => `<g transform="translate(${f(225 - s.x - width(s) / 2)} ${134 * i - 148})">${chute(s)}</g>`).join('')}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
