'use strict';
// Banner for king-cluster-oscillation-threshold.
// "This image helps the reader understand" that one number, the depth of the gravity well, decides whether a disturbed cluster can ring for ever.
// Source: Theorem A of the paper (0 < k <= 2.75, 2.03 < k* < 2.07). Wells: Poisson's equation for King's law (Section 3.1), Y'' + 2Y'/x = -f(Y), f(Y) = Y^(5/2) B(kY)/B(k),
// integrated here by the classical Runge-Kutta rule for k = 1 and k = 2.5; one vertical scale for both, each against its own radius. Stars: places from the computed
// density, energies from King's distribution e^u - 1 at that place, by a fixed pseudo-random sequence. The two signals are sketches.
// Ordinary floating-point computation, an illustration and not part of the proof.
const DARK = '#17323b', RING = '#c8412b', FADE = '#14538a', WELL1 = '#f7c59b', WELL2 = '#a9d3e6', STAR = '#fff8d8';
const colors = ['#c8412b', '#14538a'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const K = [1, 2.5], BRACKET = [2.03, 2.07], KMAX = 2.75;
const f = (v) => (+v).toFixed(1);
const B = (s) => { let b = 1, t = 1; for (let i = 1; i < 60; i++) { b *= s / (i + 2.5); t += b; } return t; };
function profile(k) { // rows [x, Y] from the centre to the surface
  const Bk = B(k), F = (y) => y > 0 ? y * y * Math.sqrt(y) * B(k * y) / Bk : 0, h = 0.01;
  const G = (x, y, m) => [x > 0 ? -m / (x * x) : 0, x * x * F(y)];
  let x = 0, y = 1, m = 0; const o = [[0, 1]];
  while (y > 0 && x < 60) {
    const a = G(x, y, m), b = G(x + h / 2, y + h / 2 * a[0], m + h / 2 * a[1]), c = G(x + h / 2, y + h / 2 * b[0], m + h / 2 * b[1]), d = G(x + h, y + h * c[0], m + h * c[1]);
    const y1 = y + h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); m += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    if (y1 <= 0) { x += h * y / (y - y1); y = 0; } else { x += h; y = y1; }
    o.push([x, y]);
  }
  return { rows: o, F, X: x };
}
const P = K.map(profile);
const at = (p, x) => { const i = Math.min(p.rows.length - 2, Math.floor(x / 0.01)), [a, b] = [p.rows[i], p.rows[i + 1]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
function stars(k, p, n) {
  let s = 20261229; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const top = Math.max(...p.rows.map(([x, y]) => x * x * p.F(y))), out = [];
  while (out.length < n) {
    const x = p.X * rnd(), y = at(p, x);
    if (rnd() * top > x * x * p.F(y)) continue;
    let u, q = k * y; // density of u at this place: (e^u - 1) sqrt(q - u), 0 < u < q
    do { u = q * rnd(); } while (rnd() * (Math.exp(q) - 1) * Math.sqrt(q) > (Math.exp(u) - 1) * Math.sqrt(q - u));
    out.push([(rnd() < 0.5 ? -1 : 1) * x / p.X, u, q]);
  }
  return out;
}
const S = K.map((k, i) => stars(k, P[i], i ? 95 : 70));
const AX0 = 452, AX1 = 1160, ax = (k) => AX0 + (AX1 - AX0) * k / KMAX;
function check() {
  P.forEach((p) => { if (p.rows[0][1] !== 1 || !(p.X > 1 && p.X < 50) || !p.rows.every((r, i) => !i || r[1] < p.rows[i - 1][1])) throw new Error('profile'); });
  if (!(P[1].X > P[0].X)) throw new Error('deeper model must be more concentrated');
  S.forEach((a) => a.forEach(([, u, q]) => { if (!(u > 0 && u < q)) throw new Error('star outside its well'); }));
  if (!(K[0] < BRACKET[0] && BRACKET[1] < K[1] && K[1] < KMAX)) throw new Error('depths');
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const defs = () => '<defs><linearGradient id="kcDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff0f7"/><stop offset="0.62" stop-color="#f8f7ec"/><stop offset="1" stop-color="#ffeccb"/></linearGradient>'
  + '<linearGradient id="kcA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3c4"/><stop offset="1" stop-color="#e58a4e"/></linearGradient><linearGradient id="kcB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3ebf4"/><stop offset="1" stop-color="#2f7fae"/></linearGradient></defs>';
const RIM = 148, UNIT = 64, HALF = 128, CXS = [592, 996]; // one vertical scale: 64 px per unit of depth
function well(i) {
  const p = P[i], k = K[i], c = CXS[i], pts = [];
  for (let j = 0; j <= 90; j++) { const t = -1 + j / 45; pts.push(`${f(c + HALF * t)} ${f(RIM + UNIT * k * at(p, Math.abs(t) * p.X * 0.99999))}`); }
  const col = i ? FADE : RING;
  let o = `<path d="M ${pts.join(' L ')} Z" fill="url(#${i ? 'kcB' : 'kcA'})"/>`;
  for (const [x, u] of S[i]) o += `<circle cx="${f(c + HALF * x)}" cy="${f(RIM + UNIT * u)}" r="2.6" fill="${STAR}" stroke="${DARK}" stroke-width="0.7"/>`;
  o += `<path d="M ${pts.join(' L ')}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  return o + `<path d="M ${c - HALF - 14} ${RIM} L ${c + HALF + 14} ${RIM}" stroke="${DARK}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
}
function signal(i) { // sketch: a steady oscillation is left on one side, nothing on the other
  const c = CXS[i], pts = [];
  for (let j = 0; j <= 260; j++) { const t = j / 260, s = 2 * Math.PI * 9 * t; const a = i ? 24 / (1 + 9 * t) * (1 - t * t) * Math.cos(s) : 15 * Math.cos(s) + 9 * Math.exp(-6 * t) * Math.cos(1.5 * s); pts.push(`${f(c - HALF + 2 * HALF * t)} ${f(101 - a)}`); }
  return `<path d="M ${pts.join(' L ')}" fill="none" stroke="${i ? FADE : RING}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>`;
}
const scene = () => [0, 1].map((i) => signal(i) + well(i)).join('');
function axis() {
  const y = 350, a = ax(BRACKET[0]), b = ax(BRACKET[1]);
  let o = `<path d="M ${AX0} ${y} L ${f(a)} ${y}" stroke="${RING}" stroke-width="9"/><path d="M ${f(b)} ${y} L ${AX1} ${y}" stroke="${FADE}" stroke-width="9"/>`;
  o += `<rect x="${f(a)}" y="${y - 15}" width="${f(b - a)}" height="30" fill="${DARK}"/>`;
  for (const k of [0, 1, 2.5, 2.75]) o += text(ax(k), y + 31, String(k), 18, DARK, 'middle', k === 1 || k === 2.5 ? 'bold' : 'normal');
  for (const k of K) o += `<circle cx="${f(ax(k))}" cy="${y}" r="8" fill="#ffffff" stroke="${DARK}" stroke-width="2.5"/>`;
  return o + text((a + b) / 2 - 16, y - 24, 'critical depth', 18, DARK, 'end', 'bold') + text((a + b) / 2, y + 31, '2.03 to 2.07', 18, DARK, 'middle', 'bold');
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#kcDay)"/>` + scene() + axis();
  o += text(36, 58, 'When does a star', 36, DARK, 'start', 'bold') + text(36, 100, 'cluster stop ringing?', 36, DARK, 'start', 'bold');
  ['In King’s models one number', 'decides: the depth of the', 'gravity well.'].forEach((l, i) => { o += text(36, 144 + 28 * i, l, 22, DARK); });
  o += text(36, 246, 'Each dot is a star. Its height', 18, DARK) + text(36, 270, 'shows its energy. The dashed', 18, DARK) + text(36, 294, 'line is the energy limit.', 18, DARK);
  o += text(36, 336, 'Wells computed; signals are', 17, DARK) + text(36, 358, 'sketches. Not the proof.', 17, DARK);
  o += text(CXS[0], 34, 'shallower: one lasting', 20, RING, 'middle', 'bold') + text(CXS[0], 58, 'oscillation is possible', 20, RING, 'middle', 'bold');
  o += text(CXS[1], 34, 'deeper: none lasts,', 20, FADE, 'middle', 'bold') + text(CXS[1], 58, 'its pull dies away', 20, FADE, 'middle', 'bold');
  o += text(AX0 - 14, 356, 'depth', 18, DARK, 'end', 'bold');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: When does a star cluster stop ringing? In King’s models one number decides: the depth of the gravity well. Two gravity wells computed from King’s equations are drawn on the same vertical scale, at depth 1 and at depth 2.5. Dots in them are stars; the height of a dot shows its energy, and a dashed line at the rim marks the energy limit. Above the shallower well a red signal settles into a steady oscillation: one lasting oscillation is possible. Above the deeper well a blue signal fades: no oscillation lasts, and the pull of the disturbance dies away. Below, an axis of depth runs from 0 to 2.75, with the critical depth marked between 2.03 and 2.07. The wells were computed in ordinary arithmetic, and the two signals are sketches. The picture illustrates the theorem and is not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">KING’S MODELS · CRITICAL DEPTH 2.03 TO 2.07</div>
  <svg viewBox="440 66 710 250" style="width:100%;height:250px;border-radius:14px" aria-label="Two gravity wells with stars. Above the shallower one a signal keeps oscillating; above the deeper one it fades.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#kcDay)"/>${scene()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
