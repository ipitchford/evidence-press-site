'use strict';
// Banner for steady-input-single-resting-state.
// "This image helps the reader understand" that for a given strength of the connections there is a critical amount of steady input: above it the
// circuit has one stable resting place, below it a typical circuit has very many, all unstable.
// Source: the line sqrt(v_c(g)) of Section 1.1 of the paper, computed here: c solves g^2 A(c) = 1, v_c = c - g^2 b(c), with b(q) = E tanh^2 X,
// A(q) = E sech^4 X, X ~ N(0,q). The resting places on the right are a sketch and not a computation.
const INK = '#23303f', BLUE = '#1f6f9c', RED = '#b8432f', SKY = '#cfe6f4', SAND = '#f8d3b4', GREEN = '#7fb77e', ROCK = '#e2976b';
const colors = [BLUE, RED];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
let LINE = null;
const mean = (fn, q) => { let s = 0, w = 0; const h = 0.01, r = Math.sqrt(q); for (let z = -10; z <= 10 + 1e-9; z += h) { const p = Math.exp(-z * z / 2); s += p * fn(r * z); w += p; } return s / w; };
const A = (q) => mean((x) => Math.cosh(x) ** -4, q), b = (q) => mean((x) => Math.tanh(x) ** 2, q);
function vc(g) { let lo = 0, hi = 60; for (let i = 0; i < 48; i++) { const m = (lo + hi) / 2; if (g * g * A(m) > 1) lo = m; else hi = m; } return lo - g * g * b(lo); }
function line() { if (!LINE) { LINE = [[1, 0]]; for (let k = 1; k <= 40; k++) { const g = 1 + k / 20; LINE.push([g, Math.sqrt(vc(g))]); } } return LINE; }
function check() {                                      // Table 1.1
  for (const [g, v] of [[1.5, 0.18614374], [2, 1.63595724], [2.5, 5.94947860], [3, 15.0806586]]) if (Math.abs(vc(g) - v) > 1e-6 * (1 + v)) throw new Error('critical input at gain ' + g + ': ' + vc(g));
  if (line().some((p, i) => i && p[1] <= line()[i - 1][1])) throw new Error('line not increasing');
  if (!(HIGH > Math.sqrt(vc(2)) && LOW < Math.sqrt(vc(2)))) throw new Error('marks on the wrong side');
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const HIGH = 2.55, LOW = 0.55, X0 = 452, X1 = 742, Y0 = 338, Y1 = 48, gx = (g) => X0 + (X1 - X0) * (g - 1) / 2, sy = (s) => Y0 - (Y0 - Y1) * s / 4;
const defs = () => '<defs><linearGradient id="siDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6fc"/><stop offset="1" stop-color="#fff6e6"/></linearGradient></defs>';
function chart() {
  const pts = line().map((p) => `${f(gx(p[0]))} ${f(sy(p[1]))}`).join(' L ');
  let o = `<rect x="${X0}" y="${Y1}" width="${X1 - X0}" height="${Y0 - Y1}" fill="${SKY}"/><path d="M ${pts} L ${X1} ${Y0} Z" fill="${SAND}"/>`;
  o += `<path d="M ${pts}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M ${X0} ${Y1} L ${X0} ${Y0} L ${X1} ${Y0}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  return o;
}
const PX = 806, PR = 1176;
function links() {                                      // the same gain with more and with less input
  const x = gx(2);
  return `<path d="M ${f(x)} ${f(sy(HIGH))} L ${PX} 108" stroke="${BLUE}" stroke-width="2.6" stroke-dasharray="7 5"/><path d="M ${f(x)} ${f(sy(LOW))} L ${PX} 284" stroke="${RED}" stroke-width="2.6" stroke-dasharray="7 5"/>` +
    `<path d="M ${f(x)} ${f(sy(LOW) - 13)} L ${f(x)} ${f(sy(HIGH) + 13)}" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="${f(x)}" cy="${f(sy(HIGH))}" r="9" fill="${BLUE}" stroke="#ffffff" stroke-width="2.4"/><circle cx="${f(x)}" cy="${f(sy(LOW))}" r="9" fill="${RED}" stroke="#ffffff" stroke-width="2.4"/>`;
}
const valley = (x) => 148 - 72 * ((x - (PX + PR) / 2) / ((PR - PX) / 2)) ** 2;
const ridge = (x) => { const u = (x - PX) / (PR - PX) * 9; return 306 - 24 * Math.cos(2 * Math.PI * (u - 0.5)); };   // crests in the middle of nine equal pieces
const curve = (fn) => { const a = []; for (let x = PX; x <= PR; x += 2) a.push(`${x} ${f(fn(x))}`); return a.join(' L '); };
function places() {
  let o = `<rect x="${PX}" y="48" width="${PR - PX}" height="122" fill="#f3fafd"/><path d="M ${curve(valley)} L ${PR} 170 L ${PX} 170 Z" fill="${GREEN}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  o += `<circle cx="${(PX + PR) / 2}" cy="${148 - 14.5}" r="13" fill="${BLUE}" stroke="${INK}" stroke-width="2"/>`;
  o += `<rect x="${PX}" y="236" width="${PR - PX}" height="112" fill="#fff7ee"/><path d="M ${curve(ridge)} L ${PR} 348 L ${PX} 348 Z" fill="${ROCK}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  for (let k = 0; k < 9; k++) o += `<circle cx="${f(PX + (PR - PX) * (k + 0.5) / 9)}" cy="${282 - 10}" r="9" fill="${RED}" stroke="${INK}" stroke-width="1.8"/>`;
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#siDay)"/>` + chart() + places() + links();
  o += text(32, 58, 'How much steady', 34, INK, 'start', 'bold') + text(32, 97, 'input until just one', 34, INK, 'start', 'bold') + text(32, 136, 'resting state?', 34, INK, 'start', 'bold');
  o += text(32, 184, 'A large circuit, wired at random.', 20, INK) + text(32, 214, 'Enough input: exactly one', 20, BLUE, 'start', 'bold') + text(32, 239, 'resting state, and it is stable.', 20, BLUE, 'start', 'bold');
  o += text(32, 272, 'Slightly too little: very many,', 20, RED, 'start', 'bold') + text(32, 297, 'and every one is unstable.', 20, RED, 'start', 'bold');
  o += text(32, 364, 'a proof for large circuits; the line was', 17, INK) + text(32, 386, 'predicted earlier by calculation', 17, INK);
  o += text(X0, 32, 'more steady input', 18, INK, 'start', 'bold') + text(X1, 364, 'stronger connections', 18, INK, 'end', 'bold') + text(X0 + 12, 78, 'one', 20, BLUE, 'start', 'bold') + text(X1 - 10, 322, 'very many', 20, RED, 'end', 'bold');
  o += text(PX, 32, 'One resting place, and it holds', 18, BLUE, 'start', 'bold') + text(PX, 222, 'Very many, and none of them holds', 18, RED, 'start', 'bold');
  o += text(PR, 386, 'line computed from the formula; resting places are a sketch', 17, INK, 'end');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const q of Bx) if (q.x0 < 8 || q.x1 > W - 6 || q.y0 < 6 || q.y1 > H - 4) throw new Error('label leaves the picture: ' + q.s);
  Bx.forEach((p, i) => Bx.slice(i + 1).forEach((q) => { if (p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1) throw new Error('labels overlap: ' + p.s + ' / ' + q.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: How much steady input until just one resting state? A large circuit, wired at random. Enough input: exactly one resting state, and it is stable. Slightly too little: very many, and every one is unstable. A proof for large circuits; the line was predicted earlier by calculation. Middle: a chart. To the right the connections are stronger, and upwards there is more steady input. A dark line rises from the lower left to the upper right. The blue region above it is marked one, the sand-coloured region below it very many. Two dots mark the same circuit strength with more and with less input. Right, above, joined to the upper dot: a single ball at the bottom of a wide green valley. Right, below, joined to the lower dot: nine red balls, each balanced on the top of a hill. The line is computed from the formula of the paper. The resting places are a sketch and not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">STEADY INPUT · STRENGTH OF THE CONNECTIONS</div>
  <svg viewBox="440 40 748 316" style="width:100%;height:236px;border-radius:14px" preserveAspectRatio="none" aria-label="A rising line separates a region with one stable resting place from a region with very many unstable ones.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#siDay)"/>${chart()}${places()}${links()}</svg>
  <div class="note">mathematical proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
