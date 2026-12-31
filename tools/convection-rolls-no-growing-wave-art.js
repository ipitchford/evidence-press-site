'use strict';
// Banner for convection-rolls-no-growing-wave.
// "This image helps the reader understand" how a pattern of convection rolls loses its evenness when the rolls are too wide or too narrow, and that a band of widths lies between.
// Source: Figure 1 (top) of the paper and top() in paper/figures/figures.py. The phase of the rolls is ph = x - 0.85 sin(d x + b y), lengths in roll widths, wave ten rolls long.
// Too wide: (d, b) along x, across the rolls. Too narrow: (d, b) at 40.257 degrees from x. Middle: no wave. Here the three roll widths are also drawn to one scale:
// 1.65, 1.22 and 0.93 depths, so one lies on each side of the proved band (0.9935 to 1.5190 depths, that is pi/q at q = 3.16222 and 2.06826) and one inside it.
// Orange is centred on the lines of rising warm fluid, blue on the lines of sinking cool fluid. The front face is one depth high.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#1d3040', HOT = '#b93c0b', COLD = '#1769a5';
const colors = ['#c2410c', '#1769a5'];
const S = 22, PW = 330, TOP = 96, PH = 186, X = [30, 435, 840], ANG = 40.257 * Math.PI / 180, K = 2 * Math.PI / 10, EPS = 0.85;
const KIND = [{ w: 1.65, a: 0, e: EPS, s: 7.5 }, { w: 1.22, a: 0, e: 0, s: 0 }, { w: 0.93, a: ANG, e: EPS, s: 1.5 }];
const WARM = [[0.5, '#fbd9b8'], [0.41, '#f8bd8b'], [0.32, '#f29a5a'], [0.23, '#e67830'], [0.13, '#cf5614']];
const COOL = [[0.5, '#cfe5f2'], [0.41, '#a6cee6'], [0.32, '#74b0d6'], [0.23, '#4590c3'], [0.13, '#2473ab']];
const f = (v) => (+v).toFixed(1);
// position x (in roll widths) at which the phase equals c, on the line y
function at(k, c, y) {
  const g = (x) => x - k.e * Math.sin(K * (Math.cos(k.a) * x + Math.sin(k.a) * y) + k.s) - c;
  let p = c - 1, q = c + 1; for (let i = 0; i < 40; i++) { const m = (p + q) / 2; if (g(m) > 0) q = m; else p = m; } return (p + q) / 2;
}
function check() {
  const band = [Math.PI / 3.1622185, Math.PI / 2.0682586];
  if (Math.abs(band[0] - 0.99) > 0.005 || Math.abs(band[1] - 1.52) > 0.005) throw new Error('band');
  if (!(KIND[0].w > band[1] && KIND[1].w < band[1] && KIND[1].w > band[0] && KIND[2].w < band[0])) throw new Error('widths');
  if (!(EPS * K < 1)) throw new Error('phase not invertible');
  if (Math.abs(at(KIND[1], 3, 2) - 3) > 1e-9) throw new Error('straight rolls');
}
function panel(i, x0) {
  const k = KIND[i], u = S * k.w, n1 = Math.ceil(PW / u) + 2, id = 'cr' + i, bot = TOP + PH; let o = '', face = '', curls = '';
  const edge = (c, up) => { const r = []; for (let j = 0; j <= 24; j++) { const y = PH * (up ? j : 24 - j) / 24; r.push(f(x0 + u * at(k, c, (PH - y) / u)) + ' ' + f(TOP + y)); } return r.join('L'); };
  for (let l = 0; l < 5; l++) for (const [par, set] of [[0, WARM], [1, COOL]]) {
    const h = set[l][0]; let d = '', e = '';
    for (let n = -2; n <= n1; n++) if (((n % 2) + 2) % 2 === par) { d += 'M' + edge(n - h, true) + 'L' + edge(n + h, false) + 'Z'; e += `M${f(x0 + u * at(k, n - h, 0))} ${bot}H${f(x0 + u * at(k, n + h, 0))}V${bot + S}H${f(x0 + u * at(k, n - h, 0))}Z`; }
    o += `<path d="${d}" fill="${set[l][1]}"/>`; face += `<path d="${e}" fill="${set[l][1]}"/>`;
  }
  for (let n = -1; n <= n1; n++) {
    const a = x0 + u * at(k, n, 0), b = x0 + u * at(k, n + 1, 0), m = (a + b) / 2, r = Math.min((b - a) * 0.33, 12), t = n % 2 === 0 ? 1 : -1;
    curls += `<path d="M${f(m - t * r)} ${bot + 15}V${bot + 11}Q${f(m - t * r)} ${bot + 5} ${f(m)} ${bot + 5}T${f(m + t * r)} ${bot + 13}"/><path d="M${f(m + t * r - 3.4)} ${bot + 11.5}L${f(m + t * r)} ${bot + 16.5}L${f(m + t * r + 3.4)} ${bot + 11.5}"/>`;
  }
  return `<rect x="${x0 + 5}" y="${TOP + 8}" width="${PW}" height="${PH + S}" rx="9" fill="#5d7885" opacity=".25"/><clipPath id="${id}"><rect x="${x0}" y="${TOP}" width="${PW}" height="${PH + S}" rx="9"/></clipPath><g clip-path="url(#${id})">${o}${face}<rect x="${x0}" y="${bot}" width="${PW}" height="${S}" fill="#142b39" opacity=".42"/><g fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${curls}</g><path d="M${x0} ${bot}H${x0 + PW}" stroke="#ffffff" stroke-width="1.5" opacity=".7"/></g><rect x="${x0}" y="${TOP}" width="${PW}" height="${PH + S}" rx="9" fill="none" stroke="#4d6472" stroke-width="2"/>`;
}
const defs = () => '<defs><linearGradient id="crDay" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf5"/><stop offset=".6" stop-color="#eff6f1"/><stop offset="1" stop-color="#d9e9f1"/></linearGradient></defs>';
// double arrow through the point (x, y), at the given angle, showing the direction along which the wave varies
const arrow = (x, y, deg, L) => { const d = `M${-L} 0H${L}M${-L + 13} -11L${-L} 0L${-L + 13} 11M${L - 13} -11L${L} 0L${L - 13} 11`; return `<g transform="translate(${x} ${y}) rotate(${deg})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#ffffff" stroke-width="12"/><path d="${d}" stroke="${INK}" stroke-width="5.5"/></g>`; };
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#crDay)"/>` + X.map((x, i) => panel(i, x)).join('');
  o += arrow(X[0] + PW / 2, TOP + PH / 2, 0, 74) + arrow(X[2] + PW / 2, TOP + PH / 2, -40.257, 74);
  o += text(30, 44, 'How wide can a roll of fluid be?', 36, INK, 'start', 'bold') + text(30, 76, 'A thin layer heated from below, seen from above', 21, INK);
  o += text(1170, 38, 'orange: warm fluid rises', 20, HOT, 'end', 'bold') + text(1170, 68, 'blue: cool fluid sinks', 20, COLD, 'end', 'bold');
  for (const [x, v] of [[397.5, '1.52'], [802.5, '0.99']]) o += text(x, 176, v, 27, INK, 'middle', 'bold') + text(x, 202, 'depths', 19, INK, 'middle') + text(x, 224, 'across', 19, INK, 'middle');
  o += text(X[0] + PW / 2, 337, 'too wide', 27, INK, 'middle', 'bold') + text(X[1] + PW / 2, 337, 'in between', 27, INK, 'middle', 'bold') + text(X[2] + PW / 2, 337, 'too narrow', 27, INK, 'middle', 'bold');
  o += text(X[0] + PW / 2, 363, 'stretching and squeezing grows', 22, INK, 'middle') + text(X[1] + PW / 2, 363, 'no wave grows', 22, INK, 'middle') + text(X[2] + PW / 2, 363, 'a slanting wave grows', 22, INK, 'middle');
  o += text(W / 2, 389, 'Waves drawn much shorter and stronger than in the proof. Arrows: the direction along which the wave varies.', 18, INK, 'middle');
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
const description = 'Banner. Text: How wide can a roll of fluid be? A thin layer heated from below, seen from above. Orange: warm fluid rises. Blue: cool fluid sinks. Three rectangular pieces of the layer, each covered by orange and blue stripes, with a narrow front face, one depth high, on which small arrows show the turning of the rolls. Left, too wide, beyond 1.52 depths across: the stripes are stretched in one place and squeezed in another, and a level arrow shows that this wave runs across the rolls. Middle, in between: straight even stripes, no wave grows. Right, too narrow, below 0.99 depths across: the stripes bend in a wave whose arrow slants at about 40 degrees. The three roll widths are drawn to one scale. The waves are drawn much shorter and stronger than in the proof, which concerns very long and very weak waves at the ends of the band. The picture illustrates the result and is not part of the proof.';
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TOO WIDE · IN BETWEEN · TOO NARROW</div>
  <svg viewBox="20 84 1164 232" style="width:100%;height:auto;border-radius:14px" aria-label="Three patterns of orange and blue stripes seen from above: unevenly spaced wide stripes, straight even stripes, and narrow stripes bent by a slanting wave.">${defs()}<rect x="20" y="84" width="1164" height="232" fill="url(#crDay)"/>${X.map((x, i) => panel(i, x)).join('')}${arrow(X[0] + PW / 2, TOP + PH / 2, 0, 74)}${arrow(X[2] + PW / 2, TOP + PH / 2, -40.257, 74)}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
