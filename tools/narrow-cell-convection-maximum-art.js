'use strict';
// Banner for narrow-cell-convection-maximum (DOI 10.5281/zenodo.25135947).
// "This image helps the reader understand" that in very narrow rigid-plate cells driven just past their own onset, the
// largest possible extra heat flux over every steady flow tends to one number M for each offset above onset (Theorem 1);
// that near onset it grows like twice the offset (the slope-2 law, Theorem 1, equation (7)); and that the unsteady result
// (Theorem 3) is proved only in a narrow window next to onset.
// Source: Figure 1 of the paper and data/mass.csv (code/mass.py): M against lambda - 3 pi^2 from 0 to 30 in steps of 0.5,
// the dotted near-onset line of slope 2 and the vertical line at lambda - 3 pi^2 = 1/2. check() asserts the plotted values
// equal data/mass.csv to 1e-4, that M(4 pi^2) = 22.41 (equation (8) example, lambda - 3 pi^2 = pi^2), that M is
// increasing and convex and lies on or above the slope-2 line, that M(eps)/(2 eps) at eps = 0.5 is 1.0064, and that each
// point is drawn at its value. checkLabels() keeps every label on the canvas, clear of every other label, and the left
// column clear of the diagram.
// Layout: the house banner layout (headline, plain-English finding and caveat on the left, labelled diagram on the right),
// after tools/discoveries-groups-art.js and tools/one-queue-first-art.js.
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const AMBER = '#f0c987', MINT = '#9fe0c3', SKY = '#a9cdf2';
const colors = [AMBER, SKY, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const esc = (s) => { if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const text = (x, y, parts, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  const body = (Array.isArray(parts) ? parts : [parts]).map((p) => (Array.isArray(p)
    ? `<tspan dy="${(-0.38 * size).toFixed(1)}" font-size="${(0.68 * size).toFixed(1)}">${esc(p[1])}</tspan><tspan dy="${(0.38 * size).toFixed(1)}">${' '}</tspan>`
    : esc(p))).join('');
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
};
const plain = (parts) => (Array.isArray(parts) ? parts : [parts]).map((p) => (Array.isArray(p) ? p[1] : p)).join('');

// ---- data/mass.csv: M at lambda - 3 pi^2 = 0, 0.5, ..., 30 (rounded to 1e-4) ----
const M = [0, 1.0064, 2.0255, 3.0577, 4.1030, 5.1617, 6.2337, 7.3195, 8.4189, 9.5324, 10.6599, 11.8017, 12.9579, 14.1287,
  15.3141, 16.5145, 17.7299, 18.9604, 20.2063, 21.4676, 22.7445, 24.0372, 25.3458, 26.6705, 28.0113, 29.3684, 30.7420,
  32.1321, 33.5390, 34.9626, 36.4033, 37.8610, 39.3360, 40.8283, 42.3380, 43.8652, 45.4102, 46.9729, 48.5535, 50.1521,
  51.7688, 53.4037, 55.0569, 56.7285, 58.4185, 60.1271, 61.8544, 63.6004, 65.3652, 67.1489, 68.9516, 70.7734, 72.6143,
  74.4743, 76.3537, 78.2524, 80.1704, 82.1080, 84.0650, 86.0416, 88.0379];
const EPS = M.map((_, i) => i / 2);
const CSV_CHECK = { 2: 2.0255441476, 20: 22.7445498103, 60: 88.0379034914 };       // exact rows of data/mass.csv
const M_4PI2 = 22.41;                                                               // M(4 pi^2), eps = pi^2
const WINDOW = 0.5;                                                                 // Theorem 3: eps < 1/2

// ---- diagram geometry ----
const X0 = 640, X1 = 1130, Y_TOP = 62, Y_BOT = 318;
const E_MAX = 30, M_MAX = 92;
const xOf = (e) => X0 + (e / E_MAX) * (X1 - X0);
const yOf = (m) => Y_BOT - (m / M_MAX) * (Y_BOT - Y_TOP);
const PTS = EPS.map((e, i) => ({ e, m: M[i], x: xOf(e), y: yOf(M[i]) }));
const interp = (e) => { const i = Math.min(Math.floor(e * 2), M.length - 2), t = e * 2 - i; return M[i] * (1 - t) + M[i + 1] * t; };

function check() {
  if (M.length !== 61) throw new Error('mass.csv has 61 rows');
  for (const [i, v] of Object.entries(CSV_CHECK)) if (Math.abs(M[i] - v) > 1e-4) throw new Error(`mass.csv row ${i}`);
  for (let i = 1; i < M.length; i++) {
    if (!(M[i] > M[i - 1])) throw new Error('M must increase');
    if (M[i] < 2 * EPS[i] - 1e-9) throw new Error('M must lie on or above the slope-2 line');
    if (i < M.length - 1 && !(M[i + 1] - 2 * M[i] + M[i - 1] > -1e-3)) throw new Error('M must be convex');
  }
  if (Math.abs(interp(Math.PI ** 2) - M_4PI2) > 0.02) throw new Error('M(4 pi^2) = 22.41');
  if (Math.abs(M[1] / (2 * 0.5) - 1.0064) > 1e-4) throw new Error('near-onset ratio at 0.5');
  for (const p of PTS) if (Math.abs(p.y - yOf(p.m)) > 1e-9 || p.y < Y_TOP || p.y > Y_BOT) throw new Error('point not drawn at its value');
  if (2 * E_MAX > M_MAX + 1e-9 && yOf(2 * E_MAX) < Y_TOP - 1) throw new Error('slope-2 line leaves the frame');
}

// ---- labels ----
const LEFT = [];
const LABELS = [];
function box(x, y, parts, size, anchor) {
  const w = plain(parts).length * size * 0.54, h = size;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return { x0, x1: x0 + w, y0: y - h * 0.75, y1: y + h * 0.22, s: plain(parts) };
}
function checkLabels() {
  const all = LEFT.concat(LABELS);
  for (const b of all) if (b.x0 < 8 || b.x1 > 1192 || b.y0 < 6 || b.y1 > 394) throw new Error('label off canvas: ' + b.s);
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: ${a.s} / ${b.s}`);
  }
  for (const b of LEFT) if (b.x1 > X0 - 60) throw new Error('left column runs into the diagram: ' + b.s);
}

const path = (P) => P.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('');

function scene(labels = true) {
  let o = '';
  o += `<rect x="${X0}" y="${Y_TOP}" width="${X1 - X0}" height="${Y_BOT - Y_TOP}" fill="#231b2b" stroke="${dim}" stroke-opacity="0.35" stroke-width="1"/>`;
  // window of Theorem 3 (shaded strip) and its edge
  o += `<rect x="${X0}" y="${Y_TOP}" width="${(xOf(WINDOW) - X0).toFixed(1)}" height="${Y_BOT - Y_TOP}" fill="${MINT}" fill-opacity="0.25"/>`;
  o += `<line x1="${xOf(WINDOW).toFixed(1)}" y1="${Y_TOP}" x2="${xOf(WINDOW).toFixed(1)}" y2="${Y_BOT}" stroke="${MINT}" stroke-width="2"/>`;
  // near-onset slope-2 line, dotted
  o += `<line x1="${xOf(0).toFixed(1)}" y1="${yOf(0).toFixed(1)}" x2="${xOf(E_MAX).toFixed(1)}" y2="${yOf(2 * E_MAX).toFixed(1)}" stroke="${SKY}" stroke-width="2.4" stroke-dasharray="3 6" stroke-linecap="round"/>`;
  // M(lambda)
  o += `<path d="${path(PTS)}" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linejoin="round"/>`;
  // example point M(4 pi^2)
  const ex = xOf(Math.PI ** 2), ey = yOf(M_4PI2);
  o += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="5.5" fill="${AMBER}" stroke="${GROUND}" stroke-width="1.5"/>`;
  if (!labels) return o;
  const L = (x, y, parts, size, color, anchor = 'start', weight = 'normal') => { LABELS.push(box(x, y, parts, size, anchor)); return text(x, y, parts, size, color, anchor, weight); };
  o += L(xOf(16.5) - 12, yOf(interp(16.5)) - 16, 'largest extra heat flux, M', 14, AMBER, 'end', 'bold');
  o += L(xOf(19), yOf(38) + 30, 'near onset: slope 2', 14, SKY, 'start', 'bold');
  o += L(ex + 10, ey + 22, ['M = 22.41 at λ = 4π', ['sup', '2']], 12, ink, 'start');
  o += L(xOf(WINDOW) + 8, Y_TOP + 20, 'unsteady result holds to here', 12.5, MINT, 'start', 'bold');
  o += L((X0 + X1) / 2, Y_BOT + 26, ['offset above the cell’s onset, λ − 3π', ['sup', '2'], ', from 0 to 30'], 12.5, dim, 'middle');
  o += L(X0 + 4, Y_TOP - 12, ['k', ['sup', '2'], '(N − 1) as cells narrow (k → ∞)'], 12.5, dim, 'start');
  return o;
}

const draw = () => {
  check();
  LEFT.length = 0; LABELS.length = 0;
  const T = (x, y, parts, size, color = ink, weight = 'normal') => { LEFT.push(box(x, y, parts, size, 'start')); return text(x, y, parts, size, color, 'start', weight); };
  let s = '';
  s += T(40, 72, 'The best a narrow cell', 32, ink, 'bold');
  s += T(40, 108, 'can do', 32, ink, 'bold');
  s += T(40, 150, 'Squeeze convection into very narrow cells and', 15);
  s += T(40, 171, 'drive it just past onset. Among every possible', 15);
  s += T(40, 192, 'steady flow, the largest extra heat flux is fixed', 15);
  s += T(40, 213, 'by one equation for the vertical profile, and', 15);
  s += T(40, 234, 'simple rolls reach it. Near onset no time-', 15);
  s += T(40, 255, 'dependent flow does better.', 15);
  s += T(40, 318, 'Weak transport only (N tends to 1);', 12, dim);
  s += T(40, 336, 'AI-assisted, not peer reviewed.', 12, dim);
  s += scene(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on the largest heat flux convection can carry in very narrow cells between rigid plates. Headline: The best a narrow cell can do. Text: squeeze convection into very narrow cells and drive it just past onset; among every possible steady flow, the largest extra heat flux is fixed by one equation for the vertical profile, and simple rolls reach it; near onset no time-dependent flow does better. A note says: weak transport only (N tends to 1); AI-assisted, not peer reviewed. On the right, a plot of k squared times (N minus 1) as the cells narrow, against the offset above the cell’s onset, lambda minus 3 pi squared, from 0 to 30. An amber curve labelled "largest extra heat flux, M" rises from the origin and bends upwards; a dot on it is labelled "M = 22.41 at lambda = 4 pi squared". A dotted blue straight line from the origin, labelled "near onset: slope 2", lies just below the curve. A thin green strip at the far left, ending at offset one half, is labelled "unsteady result holds to here". The curve follows Figure 1 of the paper and its data file.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">RAYLEIGH–BÉNARD · NARROW NO-SLIP CELLS · MAXIMAL HEAT TRANSPORT</div>
  <svg viewBox="620 40 530 300" style="width:100%;height:200px" aria-label="An amber curve rising from the origin and bending upwards above a dotted straight line of slope two, with a thin green strip at the left edge.">${scene(false)}</svg>
  <div class="eq">k<sup>2</sup>(N<sub>max</sub> − 1) → M(λ), attained by rolls</div>
  <div class="note">weak transport near onset · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
