'use strict';
// Banner for francis-double-shift-qr-open-sets (DOI 10.5281/zenodo.25501102).
// "This image helps the reader understand" that QR on a 3 x 3 Hessenberg matrix is meant to drive one of the two entries
// below the diagonal to zero, and that under the exact shift rule of LAPACK's DLAHQR (rule L of the paper) both entries
// instead repeat a 20-sweep cycle, with a top and a bottom exceptional shift in each cycle, and never fall below 0.037.
// Layout: house banner layout (structure of the newest labelled research modules, e.g. discoveries-groups-art.js and
// proximal-gradient-silver-stepsizes-exact-art.js): two-line headline, plain statement and caveat on the left; on the right a
// small labelled Hessenberg grid and one labelled chart.
// Source: Figure 1 of the paper (Section 15.2; experiments/phases.csv rows for sweeps 280-300, plotted by experiments/plot.py
// into paper/phase-plot.tex): 100-digit values joined by lines, binary64 Reference LAPACK values as circles, exceptional
// sweeps marked Bottom (280, 300) and Top (290). Theorem 2 / Section 13: rule L keeps both subdiagonals above b = 0.037 on a
// cube of radius 8e-18 and the limiting cycle has least period 20 with return word W^9 T W^9 B. check() verifies these.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const H21 = '#6cc3c0', H32 = '#e8a26a', FLOOR = '#f0c987', EXC = '#cdb8f4';
const colors = [H21, H32, FLOOR];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Figure 1 data, sweeps 280..300 (experiments/phases.csv): 100-digit full polynomial QR and binary64 Reference DLAHQR.
const SWEEP0 = 280;
const QR21 = [0.2029838114, 0.0576106093, 0.1856560397, 0.0573865035, 0.2158101683, 0.0566354611, 0.2669385201, 0.0554018357, 0.3807228181, 0.0533264210, 0.2029753251, 0.0576107754, 0.1856522629, 0.0573867986, 0.2158240378, 0.0566358242, 0.2668585284, 0.0554012883, 0.3807966632, 0.0533263004, 0.2029838114];
const QR32 = [0.2918519264, 0.0375617787, 0.2738560055, 0.0382694354, 0.2751479471, 0.0385577562, 0.2305109061, 0.0385943536, 0.1673275837, 0.0398281406, 0.2918640065, 0.0375620687, 0.2738946818, 0.0382700182, 0.2751428383, 0.0385566430, 0.2305684406, 0.0385967302, 0.1674208819, 0.0398282217, 0.2918519264];
const F64_21 = [0.2029838114, 0.0576106093, 0.1856560397, 0.0573865035, 0.2158101683, 0.0566354611, 0.2669385202, 0.0554018357, 0.3807228181, 0.0533264210, 0.2029753252, 0.0576107754, 0.1856522630, 0.0573867986, 0.2158240377, 0.0566358242, 0.2668585289, 0.0554012883, 0.3807966629, 0.0533263004, 0.2029838114];
const F64_32 = [0.2918519264, 0.0375617787, 0.2738560054, 0.0382694354, 0.2751479471, 0.0385577562, 0.2305109060, 0.0385943536, 0.1673275835, 0.0398281406, 0.2918640064, 0.0375620687, 0.2738946816, 0.0382700182, 0.2751428383, 0.0385566430, 0.2305684402, 0.0385967302, 0.1674208814, 0.0398282217, 0.2918519264];
const B_L = 0.037, PERIOD = 20, WORD = 'WWWWWWWWWTWWWWWWWWWB';   // Theorem 2 (rule L) and Section 11: W^9 T W^9 B
const EXCEPTIONAL = { 280: 'bottom', 290: 'top', 300: 'bottom' };  // Figure 1 labels

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  for (const a of [QR21, QR32, F64_21, F64_32]) if (a.length !== PERIOD + 1) throw new Error('Figure 1 has 21 points per curve');
  // every plotted subdiagonal stays above the certified floor b = 0.037 (both arithmetics)
  const all = [...QR21, ...QR32, ...F64_21, ...F64_32];
  if (Math.min(...all) <= B_L) throw new Error('a plotted value falls below 0.037');
  if (Math.abs(Math.min(...QR32) - 0.0375617787) > 1e-10) throw new Error('lowest second subdiagonal (0.037561778738 at the iteration limit, Section 15.2)');
  // period 20: the curve returns after 20 sweeps; after 10 sweeps it nearly repeats but is distinct (the half-period)
  if (Math.abs(QR21[20] - QR21[0]) > 1e-9 || Math.abs(QR32[20] - QR32[0]) > 1e-9) throw new Error('no return after 20 sweeps');
  if (Math.abs(QR21[10] - QR21[0]) < 1e-6) throw new Error('the half-period should be distinguishable from the return');
  // binary64 Reference values agree with the 100-digit values to about 5e-10 (Section 15.2: largest discrepancy 5.21e-10)
  for (let i = 0; i <= PERIOD; i++) if (Math.abs(QR21[i] - F64_21[i]) > 6e-10 || Math.abs(QR32[i] - F64_32[i]) > 6e-10) throw new Error('binary64 discrepancy at ' + (SWEEP0 + i));
  // the return word: 20 sweeps with the top exception at position 10 and the bottom exception at position 20
  if (WORD.length !== PERIOD || WORD.indexOf('T') !== 9 || WORD.indexOf('B') !== 19 || WORD.replace(/W/g, '').length !== 2) throw new Error('return word');
  if (EXCEPTIONAL[SWEEP0 + 10] !== 'top' || EXCEPTIONAL[SWEEP0 + 20] !== 'bottom' || EXCEPTIONAL[SWEEP0] !== 'bottom') throw new Error('exceptional sweep labels');
  return true;
}

// ---- inset: a 3 x 3 upper Hessenberg matrix, its two subdiagonal entries highlighted ----
const G = { x: 600, y: 150, c: 30 };
function grid(s = 1) {
  let o = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = G.x + j * G.c, y = G.y + i * G.c;
    const sub = i === j + 1, zero = i > j + 1;
    const fill = sub ? (i === 1 ? H21 : H32) : zero ? 'none' : dim;
    const op = sub ? 1 : zero ? 0 : 0.28;
    o += `<rect x="${f(x + 2)}" y="${f(y + 2)}" width="${G.c - 4}" height="${G.c - 4}" rx="${f(3 * s)}" fill="${fill}" fill-opacity="${op}" stroke="${dim}" stroke-opacity="${zero ? 0.35 : 0.6}" stroke-width="${f(1.2 * s)}"/>`;
  }
  return o;
}
function inset() {
  let o = grid();
  o += text(G.x + 1.5 * G.c, G.y - 40, '3 × 3 Hessenberg', 11.5, dim, 'middle');
  o += text(G.x + 1.5 * G.c, G.y - 24, 'matrix', 11.5, dim, 'middle');
  o += text(G.x + 0.5 * G.c, G.y + 3 * G.c - 9, '0', 12, dim, 'middle');
  o += text(G.x - 6, G.y + 1.5 * G.c + 5, 'h21', 12.5, H21, 'end', 'bold');
  o += text(G.x + G.c - 6, G.y + 2.5 * G.c + 26, 'h32', 12.5, H32, 'start', 'bold');
  o += text(G.x + 1.5 * G.c, G.y + 3 * G.c + 50, 'QR should drive', 11.5, ink, 'middle');
  o += text(G.x + 1.5 * G.c, G.y + 3 * G.c + 65, 'one of these to 0;', 11.5, ink, 'middle');
  o += text(G.x + 1.5 * G.c, G.y + 3 * G.c + 80, 'here neither', 11.5, ink, 'middle', 'bold');
  o += text(G.x + 1.5 * G.c, G.y + 3 * G.c + 95, 'ever gets there', 11.5, ink, 'middle', 'bold');
  return o;
}

// ---- chart: |h21| and |h32| over sweeps 280..300 (Figure 1) ----
const C = { x0: 770, x1: 1150, y0: 92, y1: 292, vmax: 0.4 };
const SX = (k) => C.x0 + ((C.x1 - C.x0) * k) / PERIOD;
const SY = (v) => C.y1 - ((C.y1 - C.y0) * v) / C.vmax;
function curves(w = 1, circles = true) {
  const path = (a) => a.map((v, k) => `${k ? 'L' : 'M'}${f(SX(k))} ${f(SY(v))}`).join(' ');
  let o = `<line x1="${f(C.x0)}" y1="${f(SY(B_L))}" x2="${f(C.x1)}" y2="${f(SY(B_L))}" stroke="${FLOOR}" stroke-width="${f(1.6 * w)}" stroke-dasharray="7 4"/>`;
  o += `<path d="${path(QR21)}" fill="none" stroke="${H21}" stroke-width="${f(2.2 * w)}" stroke-linejoin="round"/>`;
  o += `<path d="${path(QR32)}" fill="none" stroke="${H32}" stroke-width="${f(2.2 * w)}" stroke-linejoin="round"/>`;
  if (circles) for (const [a, c] of [[F64_21, H21], [F64_32, H32]]) {
    o += a.map((v, k) => `<circle cx="${f(SX(k))}" cy="${f(SY(v))}" r="${f(2.6 * w)}" fill="${GROUND}" stroke="${c}" stroke-width="${f(1.3 * w)}"/>`).join('');
  }
  return o;
}
function chart() {
  let o = '';
  for (const v of [0.1, 0.2, 0.3, 0.4]) {
    o += `<line x1="${C.x0}" y1="${f(SY(v))}" x2="${C.x1}" y2="${f(SY(v))}" stroke="${dim}" stroke-opacity="0.18" stroke-width="1"/>`;
    o += text(C.x0 - 7, f(SY(v) + 4), String(v), 11, dim, 'end');
  }
  o += text(C.x0 - 7, f(C.y1 + 4), '0', 11, dim, 'end');
  for (const k of [0, 10, 20]) {
    o += `<line x1="${f(SX(k))}" y1="${C.y1}" x2="${f(SX(k))}" y2="${C.y0 - 4}" stroke="${EXC}" stroke-opacity="0.8" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    o += text(f(SX(k)), C.y0 - 9, EXCEPTIONAL[SWEEP0 + k], 11, EXC, 'middle', 'bold');
    o += text(f(SX(k)), C.y1 + 16, String(SWEEP0 + k), 11, dim, 'middle');
  }
  o += text(f((SX(0) + SX(10)) / 2), C.y0 - 24, 'exceptional shifts', 11, EXC, 'middle');
  o += `<line x1="${C.x0}" y1="${C.y1}" x2="${C.x1}" y2="${C.y1}" stroke="${dim}" stroke-opacity="0.9" stroke-width="1"/>`;
  o += curves();
  o += text(f(SX(3)), f(SY(B_L) + 13), 'certified floor 0.037: never reached', 11, FLOOR, 'start', 'bold');
  // bracket: one period
  const y = C.y1 + 24;
  o += `<path d="M${f(SX(0))} ${y} L${f(SX(0))} ${y + 5} L${f(SX(20))} ${y + 5} L${f(SX(20))} ${y}" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
  o += text(f(SX(10)), y + 22, 'period 20 (certified): the cycle repeats forever', 11.5, ink, 'middle', 'bold');
  o += text(f(SX(10)), y + 38, 'sweep number; lines 100-digit, circles binary64 LAPACK', 10.5, dim, 'middle');
  // titles and legend
  o += text(C.x0 - 40, 30, "LAPACK's DLAHQR shift rule, size 3", 12.5, ink, 'start', 'bold');
  o += text(C.x0 - 40, 48, '|h21|', 12, H21, 'start', 'bold');
  o += text(C.x0 - 1, 48, 'and', 11.5, dim, 'start');
  o += text(C.x0 + 23, 48, '|h32|', 12, H32, 'start', 'bold');
  o += text(C.x0 + 63, 48, 'after each sweep', 11.5, dim, 'start');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 545 ? [8, 545] : [555, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'A hidden cycle that', 27, ink, 'start', 'bold');
  s += text(40, 106, 'QR never escapes', 27, ink, 'start', 'bold');
  s += text(40, 150, 'The QR iteration finds eigenvalues by reshaping a matrix', 15, ink);
  s += text(40, 171, 'until an entry just below the diagonal vanishes. For', 15, ink);
  s += text(40, 192, 'some matrices, and for every nearby one, the pure', 15, ink);
  s += text(40, 213, 'double-shift version instead cycles forever, with every', 15, ink);
  s += text(40, 234, 'such entry staying large, in every size from three up.', 15, ink);
  s += text(40, 255, "In size three, LAPACK's DLAHQR shift rule has the same", 15, ink);
  s += text(40, 276, 'kind of trap: an attracting cycle of 20 sweeps.', 15, ink);
  s += text(40, 322, 'Exact arithmetic; the trapping sets can be tiny. DLAHQR stops with an', 12, dim);
  s += text(40, 338, 'error near the trap, but the full LAPACK driver DHSEQR recovered in', 12, dim);
  s += text(40, 354, 'every test. Computer-assisted; AI-assisted; not peer reviewed.', 12, dim);
  s += inset();
  s += chart();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = "Banner for a paper showing that Francis double-shift QR can fail on open sets of matrices. Headline: A hidden cycle that QR never escapes. Text: the QR iteration finds eigenvalues by reshaping a matrix until an entry just below the diagonal vanishes; for some matrices, and for every nearby one, the pure double-shift version instead cycles forever with every such entry staying large, in every size from three up; in size three, LAPACK's DLAHQR shift rule has the same kind of trap, an attracting cycle of 20 sweeps. A note says the results are in exact arithmetic, the trapping sets can be tiny, DLAHQR stops with an error near the trap but the full LAPACK driver DHSEQR recovered in every test, and the work is computer-assisted, AI-assisted and not peer reviewed. On the right, a 3 by 3 Hessenberg matrix with its two subdiagonal entries h21 (teal) and h32 (orange) highlighted, captioned that QR should drive one of these to zero but here neither ever gets there. Beside it, a chart of the two subdiagonal magnitudes over sweeps 280 to 300 under LAPACK's DLAHQR shift rule: zigzag teal and orange lines (100-digit values) with circles (binary64 LAPACK values), dashed vertical lines marking the bottom exceptional shift at sweeps 280 and 300 and the top exceptional shift at sweep 290, a dashed gold line labelled certified floor 0.037, never reached, and a bracket labelled period 20 (certified): the cycle repeats forever.";

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">FRANCIS QR · DLAHQR SHIFT RULE</div>
  <svg viewBox="740 70 430 240" style="width:100%;height:170px" aria-label="The two subdiagonal entries of a 3 by 3 matrix under LAPACK's DLAHQR shift rule repeat a 20-sweep cycle and never fall below 0.037."><rect x="740" y="70" width="430" height="240" fill="${GROUND}"/>${curves(1.4, false)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">period 20 · never splits</div>
  <div class="note">exact arithmetic · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
