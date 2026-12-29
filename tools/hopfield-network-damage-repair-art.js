'use strict';
// Banner for hopfield-network-damage-repair.
// "This image helps the reader understand" what repair means in this network: a badly damaged pattern goes in, all units update together four
// times, and an almost clean pattern comes out, although the same table of connections holds many other patterns.
// Source: Tables 2.1 and 2.3 of the paper (load .10, damage 26 per cent, four updates, below 0.8 per cent, later below 3 per cent). RATES are the
// limiting shares of wrong units after 0 to 4 updates in package/expected/programs-points-first.txt. The picture is a sketch of these values.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#22313c', BAD = '#cf4a12', GOOD = '#1d6b57';
const colors = ['#2f6f9f', '#cf4a12'];
const f = (v) => (+v).toFixed(1);
const RATES = [0.26, 0.0645, 0.0305, 0.0144, 0.0061], NX = 40, NY = 25, N = NX * NY;
const COUNTS = [260, 65, 30, 14, 6];
function random(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const PATTERN = (() => { const r = random(7); return Array.from({ length: N }, () => r() < 0.5); })();
const ORDER = (() => { const r = random(29), o = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; })();
const wrongIn = (k) => new Set(ORDER.slice(0, COUNTS[k]));
function check() {
  COUNTS.forEach((c, k) => { if (Math.abs(c - N * RATES[k]) > 0.5 || wrongIn(k).size !== c) throw new Error('panel ' + k); });
  if (!(COUNTS[4] > 0 && RATES[4] < 0.008)) throw new Error('last panel');
}
const defs = () => '<defs><linearGradient id="hnDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f4fa"/><stop offset="1" stop-color="#fff2d8"/></linearGradient></defs>';
const S = 4.9, PW = NX * S, PH = NY * S, GAP = 38, X0 = 34, Y0 = 138, px = (k) => X0 + k * (PW + GAP);
function tiles(x, y, k) {
  const bad = k >= 0 ? wrongIn(k) : new Set(); let dark = '', red = '';
  for (let i = 0; i < N; i++) { const d = `M${f(x + S * (i % NX))} ${f(y + S * Math.floor(i / NX))}h${S}v${S}h-${S}z`; if (bad.has(i)) red += d; else if (PATTERN[i]) dark += d; }
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(PW)}" height="${f(PH)}" fill="#f4fafc"/><path d="${dark}" fill="#8fbcd6"/><path d="${red}" fill="${BAD}"/><rect x="${f(x)}" y="${f(y)}" width="${f(PW)}" height="${f(PH)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
}
function panels() {
  let o = '';
  for (let k = 0; k < 5; k++) {
    o += tiles(px(k), Y0, k);
    if (k < 4) { const x = px(k) + PW + 6, y = Y0 + PH / 2; o += `<path d="M ${f(x)} ${f(y)} l 24 0 m -10 -8 l 10 8 l -10 8" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`; }
  }
  return o;
}
function others() {                                      // edges of the other stored patterns, a row of cards
  let o = ''; const r = random(5);
  for (let i = 0; i < 26; i++) { const x = 432 + 28 * i; o += `<g transform="translate(${x} 326)"><rect x="0" y="0" width="22" height="26" fill="#f4fafc" stroke="${INK}" stroke-width="1.1"/>`; let d = ''; for (let j = 0; j < 30; j++) if (r() < 0.5) d += `M${f(1 + 4 * (j % 5))} ${f(1 + 4 * Math.floor(j / 5))}h4v4h-4z`; o += `<path d="${d}" fill="#b9a6cf"/></g>`; }
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#hnDay)"/>` + panels() + others();
  o += text(X0, 52, 'A memory that repairs a quarter of its input', 37, INK, 'start', 'bold');
  o += text(X0, 88, 'All units update together, four times. Proved for random damage, in large networks.', 21, INK);
  const lab = ['26% wrong', 'round 1', 'round 2', 'round 3', 'round 4: under 0.8%'];
  lab.forEach((l, k) => { o += text(px(k), Y0 - 10, l, 19, k === 0 ? '#b03c0c' : k === 4 ? GOOD : INK, 'start', 'bold'); });
  o += text(px(4), Y0 + PH + 25, 'later: stays', 19, GOOD, 'start', 'bold') + text(px(4), Y0 + PH + 48, 'under 3%', 19, GOOD, 'start', 'bold');
  o += text(X0, Y0 + PH + 25, 'orange: wrong units', 18, '#b03c0c', 'start', 'bold');
  o += text(X0, 334, 'The same connections also hold', 18, INK) + text(X0, 357, 'one pattern for every ten units:', 18, INK);
  o += text(X0, 386, 'a sketch of the limiting values, not a simulation', 17, INK);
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
const description = 'Banner. Text: A memory that repairs a quarter of its input. All units update together, four times. Proved for random damage, in large networks. Five panels from left to right show the same pattern of one thousand light and dark tiles, with the wrong tiles in orange. In the first, 26 per cent are wrong. After rounds one, two and three there are far fewer: 65, 30 and 14 of the thousand. After round four, under 0.8 per cent; 6 orange tiles are left in the picture. Below it: later, the share stays under 3 per cent. A row of small cards at the bottom stands for the other patterns that the same connections hold, one for every ten units. The picture is a sketch of the limiting values, not a simulation.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">ORANGE: WRONG UNITS · FOUR ROUNDS OF REPAIR</div>
  <svg viewBox="20 128 1162 146" style="width:100%;height:150px;border-radius:14px" aria-label="Five panels: 26 per cent of the tiles are wrong at first, and under one per cent after four rounds.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#hnDay)"/>${panels()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
