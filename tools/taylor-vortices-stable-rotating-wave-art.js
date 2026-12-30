'use strict';
// Banner for taylor-vortices-stable-rotating-wave.
// "This image helps the reader understand" the two changes of flow between two cylinders as the inner one turns faster: smooth circular flow, a stack
// of level rings, and rings with a ripple that travels round.
// Source: Figure 1 of the paper and paper/figures/amplitudes.csv (harmonics 0 to 11): radial velocity halfway across the gap, over two axial repeats.
// Rings: sum of A[j] cos(2 pi j z). Ripple: 0.215 Re[exp(i theta) sum (B[j] + i C[j]) sin(2 pi j z)] is added, which enlarges it. z counts repeats.
// Each coloured region is a level set of that function on the front half of the cylinder. The vertical scale is stretched.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#1d3040', OUT = '#c2410c', IN = '#1769a5';
const colors = ['#c2410c', '#1769a5'];
const A = [0.0, 0.05909439, 0.01339377, 0.001208066, 0.0001660021, 2.655892e-05, 4.04698e-06, 5.900317e-07, 8.451066e-08, 1.19644e-08, 1.666052e-09, 2.284505e-10];
const B = [0.0, 0.2484509, 0.1122164, 0.0145512, 0.00263651, 0.0005317518, 9.733615e-05, 1.657675e-05, 2.71735e-06, 4.335098e-07, 6.717856e-08, 1.014592e-08];
const C = [0.0, -0.01197267, -0.01716164, -0.004954231, -0.0007804282, -0.0001396514, -2.426238e-05, -4.059194e-06, -6.540585e-07, -1.022669e-07, -1.563848e-08, -2.340259e-09];
const f = (v) => (+v).toFixed(1);
const sum = (c, g, z) => c.reduce((s, x, j) => s + x * g(2 * Math.PI * j * z), 0);
const speed = (z, th, a) => sum(A, Math.cos, z) + a * (Math.cos(th) * sum(B, Math.sin, z) - Math.sin(th) * sum(C, Math.sin, z));
const UP = [[0, '#fde3cc'], [0.015, '#fbc79c'], [0.03, '#f6a56b'], [0.045, '#ee8342'], [0.06, '#dd6323'], [0.085, '#c2410c'], [0.11, '#9a3107']];
const DOWN = [[0.015, '#c4dff0'], [0.03, '#8fc1e2'], [0.045, '#5a9fcf'], [0.065, '#2f7fb8']];
const BASE = '#e6f2f8', R = 104, TILT = 0.2, TOP = 142, BOT = 334;
function check() {
  if (Math.abs(speed(0, 0, 0) - 0.0738) > 2e-3 || Math.abs(speed(0.5, 0, 0) + 0.0468) > 2e-3) throw new Error('ring amplitudes');
  let hi = -1, lo = 1; for (let i = 0; i <= 200; i++) for (let k = 0; k <= 60; k++) { const u = speed(i / 100, -Math.PI * k / 60, 0.215); hi = Math.max(hi, u); lo = Math.min(lo, u); }
  if (!(hi < 0.131 && hi > 0.1 && lo > -0.091 && lo < -0.06)) throw new Error('range of the paper figure ' + [lo, hi]);
}
// level region {sign * u > level} around the axial position n, as one or more closed outlines on the front half, theta from -pi to 0
function region(n, level, sign, a, cx) {
  const N = 90, runs = []; let run = null;
  for (let k = 0; k <= N; k++) {
    const th = -Math.PI * (1 - k / N), u = (z) => sign * speed(z, th, a) - level; let m = n, best = -9;
    for (let z = n - 0.3; z <= n + 0.3; z += 0.005) { const v = u(z); if (v > best) { best = v; m = z; } }
    if (best <= 0) { run = null; continue; }
    const edge = (d) => { let p = m, q = m; while (u(q) > 0) { q += d * 0.01; if (Math.abs(q - n) > 0.7) throw new Error('region does not close'); } p = q - d * 0.01; for (let i = 0; i < 24; i++) { const c = (p + q) / 2; if (u(c) > 0) p = c; else q = c; } return p; };
    if (!run) { run = [[], []]; runs.push(run); }
    const x = cx + R * Math.cos(th), y = (z) => BOT - z / 2 * (BOT - TOP) - TILT * R * Math.sin(th);
    run[0].push([x, y(edge(1))]); run[1].push([x, y(edge(-1))]);
  }
  return runs.filter((r) => r[0].length > 1).map((r) => 'M' + r[0].concat(r[1].reverse()).map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z').join('');
}
const wall = (cx, r) => `M${f(cx - r)} ${TOP}V${BOT}A${f(r)} ${f(TILT * R)} 0 0 0 ${f(cx + r)} ${BOT}V${TOP}`;
function cylinder(cx, kind) {
  const id = 'tv' + kind, a = kind === 3 ? 0.215 : 0, ry = TILT * R;
  let o = `<ellipse cx="${cx}" cy="${BOT + 8}" rx="128" ry="27" fill="#6f8b98" opacity=".28"/><path d="${wall(cx, R * 5 / 4.5)}" fill="#ffffff" opacity=".55"/>`;
  o += `<clipPath id="${id}"><path d="${wall(cx, R)}A${R} ${f(ry)} 0 0 1 ${cx - R} ${TOP}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${cx - R}" y="${TOP - 5}" width="${2 * R}" height="${BOT - TOP + 40}" fill="${kind === 1 ? '#d5e8ec' : BASE}"/>`;
  if (kind > 1) {
    for (const [l, c] of DOWN) o += `<path d="${[-0.5, 0.5, 1.5, 2.5].map((n) => region(n, l, -1, a, cx)).join('')}" fill="${c}"/>`;
    for (const [l, c] of UP) o += `<path d="${[0, 1, 2].map((n) => region(n, l, 1, a, cx)).join('')}" fill="${c}"/>`;
  } else for (const y of [0.18, 0.5, 0.82]) {
    const h = BOT - y * (BOT - TOP), p = (d) => `${f(cx + R * Math.cos(d))} ${f(h - ry * Math.sin(d))}`;
    let s = ''; for (let i = 0; i <= 30; i++) s += (i ? 'L' : 'M') + p(-2.75 + 2.3 * i / 30);
    o += `<path d="${s}" fill="none" stroke="#4d7f8e" stroke-width="5" stroke-linecap="round"/><path d="M-13 -9L4 0L-13 9" transform="translate(${p(-0.45)}) rotate(-21)" fill="none" stroke="#4d7f8e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  o += `<rect x="${cx - R}" y="${TOP - 5}" width="${2 * R}" height="${BOT - TOP + 40}" fill="url(#tvRound)"/></g>`;
  const el = (r, fill, sw, c) => `<ellipse cx="${cx}" cy="${TOP}" rx="${f(r)}" ry="${f(TILT * r)}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
  o += `<path d="${wall(cx, R * 5 / 4.5)}" fill="none" stroke="#7795a3" stroke-width="2"/>` + el(R * 5 / 4.5, '#f7fcfd', 2, '#7795a3') + el(R, kind === 1 ? '#bfdbe2' : '#cfe4ec', 0, 'none') + el(R * 4 / 4.5, 'url(#tvSteel)', 2, '#4d6472');
  let s = ''; for (let i = 0; i <= 30; i++) { const d = -2.75 + 2.35 * i / 30; s += (i ? 'L' : 'M') + f(cx + 62 * Math.cos(d)) + ' ' + f(TOP - 11 * Math.sin(d)); }
  return o + `<path d="${s}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M-10 -8L4 0L-10 8" transform="translate(${f(cx + 62 * Math.cos(-0.4))} ${f(TOP - 11 * Math.sin(-0.4))}) rotate(-28)" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const defs = () => '<defs><linearGradient id="tvDay" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf5"/><stop offset=".6" stop-color="#eff6f1"/><stop offset="1" stop-color="#d9e9f1"/></linearGradient><linearGradient id="tvRound"><stop offset="0" stop-color="#16323f" stop-opacity=".34"/><stop offset=".22" stop-color="#16323f" stop-opacity=".04"/><stop offset=".36" stop-color="#ffffff" stop-opacity=".22"/><stop offset=".6" stop-color="#16323f" stop-opacity="0"/><stop offset="1" stop-color="#16323f" stop-opacity=".36"/></linearGradient><linearGradient id="tvSteel"><stop offset="0" stop-color="#b9c7ce"/><stop offset=".4" stop-color="#f4f7f8"/><stop offset="1" stop-color="#a9bac3"/></linearGradient></defs>';
const X = [190, 600, 1010];
const step = (x) => `<path d="M${x - 62} 262H${x + 54}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 40} 248L${x + 58} 262L${x + 40} 276" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#tvDay)"/>` + X.map((x, i) => cylinder(x, i + 1)).join('');
  o += '<g class="og-hide">' + step(395) + step(805) + '</g>';
  o += text(40, 46, 'How does smooth flow become rippled?', 36, INK, 'start', 'bold');
  o += text(40, 78, 'Fluid between two cylinders, with the inner one turning faster from left to right', 20, INK);
  o += text(1160, 38, 'orange: fluid moves outwards', 19, OUT, 'end', 'bold') + text(1160, 64, 'blue: fluid moves inwards', 19, IN, 'end', 'bold');
  o += text(395, 206, 'at 94.73', 24, INK, 'middle', 'bold') + text(395, 236, 'rings appear', 21, INK, 'middle') + text(805, 206, 'at 110.24', 24, INK, 'middle', 'bold') + text(805, 236, 'a ripple starts', 21, INK, 'middle');
  o += text(395, 306, 'Reynolds', 18, INK, 'middle') + text(395, 328, 'number', 18, INK, 'middle') + text(805, 306, 'drawn enlarged,', 18, INK, 'middle') + text(805, 328, 'it travels round', 18, INK, 'middle');
  o += text(X[0], 389, 'smooth', 25, INK, 'middle', 'bold') + text(X[1], 389, 'ringed', 25, INK, 'middle', 'bold') + text(X[2], 389, 'rippled', 25, INK, 'middle', 'bold');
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
const description = 'Banner. Text: How does smooth flow become rippled? Fluid between two cylinders, with the inner one turning faster from left to right. Orange: fluid moves outwards. Blue: fluid moves inwards. Three cut-away cylinders in daylight, each with an arrow for the turning inner cylinder. Left, smooth: plain horizontal flow. At Reynolds number 94.73 rings appear. Middle, ringed: level orange and blue bands. At 110.24 a ripple starts. Right, rippled: the same bands tilt up and down once round the cylinder. The bands show the radial velocity halfway across the gap, drawn from the data of Figure 1 of the paper over two axial repeats. The ripple is drawn larger than at birth, and the vertical scale is stretched. The picture illustrates the result and is not part of the proof; the paper treats a repeating pattern without end walls.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">RINGED · THEN RIPPLED</div>
  <svg viewBox="430 104 750 276" style="width:100%;height:auto;border-radius:14px" aria-label="Two cylinders of fluid: on the left level orange and blue rings, on the right the same rings with a ripple that travels round.">${defs()}<rect x="430" y="104" width="750" height="276" fill="url(#tvDay)"/>${cylinder(600, 2)}${cylinder(1010, 3)}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
