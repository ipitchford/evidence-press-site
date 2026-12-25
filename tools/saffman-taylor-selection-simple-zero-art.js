'use strict';
// Banner for saffman-taylor-selection-simple-zero.
// "This image helps the reader understand" what the release proves and what it is about: on the left of the diagram,
// a Hele-Shaw cell seen from above, with one air finger, half the channel wide, pushing into amber oil; on the right,
// Im G0(4; C) against C on [0, 1], which has the sign of the Stokes multiplier S(C) (Theorem 6(c) of the paper). The
// ranges where ball arithmetic proves the sign are shaded, and the one zero C0, with its certified bracket of width
// 4.2 x 10^-6, is marked. The curve itself is the paper's floating-point computation (expected/figure_data.out) and is
// labelled as such.
// Layout: house banner layout (headline, plain statement and caveat on the left; labelled diagram on the right), with
// the module structure, text helpers and column checks of the 24 Dec research banners. Colours: amber for the oil,
// teal for the certified negative range, gold for the certified positive range and the zero, grey for frames and notes.
// Sources: paper/main.tex, Section 1 (the finger at about half the channel width), Section 2 (relation (1.23) of the
// 2003 paper, a = (2 lambda - 1)/(1 - lambda) eps^(-4/3)), Theorem 6(c) (the sign of Im G0(y; C) is the sign of S(C) for
// real y >= 3.9), the Main Theorem and Section 5.2 (c- = 13686713/2^24, c+ = 13686783/2^24, c+ - c- = 4.172e-6),
// Figure 1 (Im G0(4; C) in floating point); expected/figure_data.out (the 118 points drawn) and expected/cover_main.out
// (the certified ranges). The finger is the classical Saffman-Taylor (1958) profile of width one half,
// x = ((1 - lambda)/pi) ln[(1 + cos(pi y/lambda))/2] with lambda = 1/2, that is x = (1/pi) ln cos(pi y), in a channel
// with walls at y = +-1.
// check() verifies the numbers and formulas behind every element drawn.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const TEAL = '#8fd3c1', GOLD = '#f0c674', AMBER = '#d4973a', AIR = '#e9eef2';
const colors = [AMBER, TEAL, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const PI = Math.PI;

// The certified bracket (Main Theorem; expected/cover_main.out): Im G0(4; C) < 0 on [0, CM], > 0 on [CP, 1].
const CM_NUM = 13686713, CP_NUM = 13686783, TWO24 = 16777216;
const CM = CM_NUM / TWO24, CP = CP_NUM / TWO24;

// Im G0(4; C) in floating point (RK4 in 110-bit mpmath; NOT certified): the C and Im columns of
// expected/figure_data.out, copied verbatim (118 rows).
const DATA_TEXT = `0.00000 -1.51852791261e-4;0.01000 -1.48852406585e-4;0.02000 -1.45886093568e-4;0.03000 -1.42953617544e-4;
0.04000 -1.40054744652e-4;0.05000 -1.37189241828e-4;0.06000 -1.34356876811e-4;0.07000 -1.31557418142e-4;
0.08000 -1.28790635164e-4;0.09000 -1.26056298027e-4;0.10000 -1.23354177683e-4;0.11000 -1.20684045893e-4;
0.12000 -1.18045675223e-4;0.13000 -1.15438839046e-4;0.14000 -1.12863311547e-4;0.15000 -1.10318867716e-4;
0.16000 -1.07805283355e-4;0.17000 -1.05322335079e-4;0.18000 -1.02869800311e-4;0.19000 -1.00447457289e-4;
0.20000 -9.80550850627e-5;0.21000 -9.56924634958e-5;0.22000 -9.33593732668e-5;0.23000 -9.10555958691e-5;
0.24000 -8.87809136121e-5;0.25000 -8.65351096211e-5;0.26000 -8.43179678388e-5;0.27000 -8.21292730253e-5;
0.28000 -7.99688107588e-5;0.29000 -7.78363674361e-5;0.30000 -7.57317302733e-5;0.31000 -7.36546873062e-5;
0.32000 -7.16050273908e-5;0.33000 -6.95825402038e-5;0.34000 -6.7587016243e-5;0.35000 -6.56182468277e-5;
0.36000 -6.36760240993e-5;0.37000 -6.17601410216e-5;0.38000 -5.98703913811e-5;0.39000 -5.80065697874e-5;
0.40000 -5.61684716738e-5;0.41000 -5.43558932973e-5;0.42000 -5.2568631739e-5;0.43000 -5.08064849044e-5;
0.44000 -4.90692515237e-5;0.45000 -4.73567311523e-5;0.46000 -4.56687241704e-5;0.47000 -4.4005031784e-5;
0.48000 -4.23654560244e-5;0.49000 -4.0749799749e-5;0.50000 -3.91578666408e-5;0.51000 -3.75894612093e-5;
0.52000 -3.60443887901e-5;0.53000 -3.45224555452e-5;0.54000 -3.30234684629e-5;0.55000 -3.15472353582e-5;
0.56000 -3.00935648727e-5;0.57000 -2.86622664746e-5;0.58000 -2.72531504588e-5;0.59000 -2.58660279468e-5;
0.60000 -2.45007108869e-5;0.61000 -2.31570120538e-5;0.62000 -2.1834745049e-5;0.63000 -2.05337243006e-5;
0.64000 -1.92537650628e-5;0.65000 -1.79946834164e-5;0.66000 -1.67562962684e-5;0.67000 -1.55384213518e-5;
0.68000 -1.43408772257e-5;0.69000 -1.31634832749e-5;0.70000 -1.20060597096e-5;0.71000 -1.08684275656e-5;
0.72000 -9.75040870394e-6;0.73000 -8.65182581031e-6;0.74000 -7.57250239527e-6;0.75000 -6.51226279369e-6;
0.76000 -5.47093216458e-6;0.77000 -4.44833649075e-6;0.78000 -3.44430257847e-6;0.79000 -2.45865805714e-6;
0.80000 -1.49123137896e-6;0.81000 -5.41851818505e-7;0.81500 -7.38765805158e-8;0.81510 -6.45625171022e-8;
0.81520 -5.52502327698e-8;0.81530 -4.59397273495e-8;0.81540 -3.66310006721e-8;0.81550 -2.73240525688e-8;
0.81560 -1.80188828703e-8;0.81570 -8.71549140779e-9;0.81580 5.86121987896e-10;0.81590 9.88595748574e-9;
0.81600 1.91840152548e-8;0.81610 2.8480295464e-8;0.81620 3.77747982823e-8;0.81630 4.70675238789e-8;
0.81640 5.63584724225e-8;0.81650 6.56476440823e-8;0.81660 7.49350390271e-8;0.82000 3.8965052762e-7;
0.83000 1.30344474122e-6;0.84000 2.19969908293e-6;0.85000 3.07858099264e-6;0.86000 3.94025708998e-6;
0.87000 4.78489317477e-6;0.88000 5.61265422753e-6;0.89000 6.42370441e-6;0.90000 7.21820706563e-6;
0.91000 7.99632472015e-6;0.92000 8.75821908211e-6;0.93000 9.50405104351e-6;0.94000 1.02339806803e-5;
0.95000 1.0948167253e-5;0.96000 1.16467692076e-5;0.97000 1.23299441755e-5;0.98000 1.29978489752e-5;
0.99000 1.36506396119e-5;1.00000 1.42884712789e-5`;
const DATA = DATA_TEXT.split(';').map((r) => r.trim().split(/\s+/).map(Number));

// Panel (ii): the plot. C in [0, 1] -> x in [PX0, PX1]; Im G0 in [YLO, YHI] -> y in [PYB, PYT].
const PX0 = 884, PX1 = 1180, PYT = 84, PYB = 204, YHI = 4e-5, YLO = -1.6e-4;
const PXc = (c) => PX0 + (PX1 - PX0) * c, PYv = (v) => PYT + (PYB - PYT) * (YHI - v) / (YHI - YLO);
const Y0 = PYv(0);

// Panel (i): the cell. Channel walls at y = +-1 (unit U px), the finger tip at x = 0, at screen x = TIPX.
const CL = 588, CR = 800, CY = 146, U = 58, TIPX = 722;
const CX_ = (x) => TIPX + U * x, CY_ = (y) => CY - U * y;
const LAM = 0.5;
const st = (y, lam = LAM) => ((1 - lam) / PI) * Math.log((1 + Math.cos(PI * y / lam)) / 2);  // Saffman-Taylor profile
const fingerX = (y) => Math.log(Math.cos(PI * y)) / PI;                                        // the same at lam = 1/2
const XTAIL = (CL - TIPX) / U;   // the finger runs out of the frame on the left at x = XTAIL (about -2.3)

const CAPTION = 56, LEGEND = 252, FOOT = [278, 292, 306, 320, 334, 348, 362];

function check() {
  const near = (a, b, t = 1e-12) => Math.abs(a - b) <= t;
  // the bracket: c- and c+ as printed in the paper; width 70/2^24 = 4.172e-6, printed as 4.2 x 10^-6
  if (!(near(CM, 0.815791666507721, 1e-15) && near(CP, 0.815795838832855, 1e-15))) throw new Error('bracket end points');
  if (CP_NUM - CM_NUM !== 70 || !(Math.abs((CP - CM) - 4.172e-6) < 5e-10) || (CP - CM).toPrecision(2) !== '0.0000042') throw new Error('bracket width');
  if (!(CM > 0.8157916 && CP < 0.8157959)) throw new Error('banner digits of the bracket');
  // the data: 118 rows, C increasing from 0 to 1, Im increasing (the certified derivative is positive on [0, 1])
  if (DATA.length !== 118 || DATA.some((r) => r.length !== 2 || !r.every(Number.isFinite))) throw new Error('data rows');
  if (DATA[0][0] !== 0 || DATA[117][0] !== 1) throw new Error('data range');
  for (let i = 1; i < DATA.length; i++) if (!(DATA[i][0] > DATA[i - 1][0] && DATA[i][1] > DATA[i - 1][1])) throw new Error('data not increasing at row ' + i);
  // the floating-point curve agrees with the certified signs: negative for C <= c-, positive for C >= c+; one sign
  // change, and its linear interpolation lies inside the bracket
  for (const [c, v] of DATA) if ((c <= CM && !(v < 0)) || (c >= CP && !(v > 0))) throw new Error('curve sign outside the bracket at C = ' + c);
  const k = DATA.findIndex((r) => r[1] > 0), [c0, v0] = DATA[k - 1], [c1, v1] = DATA[k];
  if (DATA.slice(k).some((r) => !(r[1] > 0))) throw new Error('more than one sign change');
  const z = c0 - v0 * (c1 - c0) / (v1 - v0);
  if (!(z > CM && z < CP)) throw new Error('interpolated zero outside the bracket');
  // the end values agree with the separately written 60-digit check of the paper (Section 8)
  if (!(near(DATA[0][1], -1.51853e-4, 1e-9) && near(DATA[117][1], 1.42885e-5, 1e-10))) throw new Error('end values');
  // every point lies in the plot box
  for (const [c, v] of DATA) if (!(v < YHI && v > YLO && PXc(c) >= PX0 && PXc(c) <= PX1)) throw new Error('plot box');
  // the finger: the Saffman-Taylor profile at lambda = 1/2 is (1/pi) ln cos(pi y); tip at x = 0; symmetric; its
  // half-width tends to lambda = 1/2 of the half-channel 1 far behind the tip; it stays between the walls
  for (const y of [0, 0.1, 0.23, 0.37, 0.45, 0.499]) if (!near(st(y), fingerX(y), 1e-12) || !near(fingerX(-y), fingerX(y))) throw new Error('finger profile');
  if (fingerX(0) !== 0) throw new Error('tip');
  const halfAt = (x) => Math.acos(Math.exp(PI * x)) / PI;   // inverse of x = (1/pi) ln cos(pi y) on 0 <= y < 1/2
  if (!near(fingerX(halfAt(-1.3)), -1.3, 1e-12) || !(halfAt(XTAIL) > 0.4995 && halfAt(XTAIL) < 0.5)) throw new Error('finger half-width');
  if (!(XTAIL < -2 && XTAIL > -2.5)) throw new Error('finger length drawn');
  // rows and columns of the layout
  if (!(CY_(1) > CAPTION + 14 && CY_(-1) + 16 < LEGEND - 12 && CL >= 586 && CR < PX0 - 60)) throw new Error('cell box');
  if (!(PYT > CAPTION + 18 && PYB + 14 < LEGEND - 10 && PX1 < W - 10)) throw new Error('plot box rows');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings, [s] for a subscript s, or [s, '^'] for a superscript s.
function formula(x, y, parts, size, color, col = 'R', anchor = 'start', weight = 'normal') {
  let body = '', n = 0;
  for (const p of parts) {
    if (typeof p === 'string') { body += esc(p); n += plainLen(p); continue; }
    const d = p[1] === '^' ? -0.38 : p[1] === 'v' ? 0.14 : 0.3, sc = p[2] || 0.7;  // 'v': a raised subscript, so that c− does not read as c_
    body += `<tspan dy="${f(size * d)}" font-size="${f(size * sc)}">${esc(p[0])}</tspan><tspan dy="${f(-size * d)}">\u200b</tspan>`;
    n += sc * plainLen(p[0]);
  }
  TEXTS.push({ x: +x, y: +y, n, size, anchor, weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}

// the finger outline, from the lower edge of the frame round the tip to the upper edge
function fingerPath(X, Yf, xTail) {
  const pts = [], n = 160, yEnd = Math.acos(Math.exp(PI * xTail)) / PI;
  for (let i = 0; i <= n; i++) { const y = -yEnd + 2 * yEnd * i / n; pts.push(`${f(X(fingerX(y)))} ${f(Yf(y))}`); }
  return 'M ' + pts.join(' L ');
}

function cell() {
  let o = '';
  const top = CY_(1), bot = CY_(-1);
  // the oil between the plates, the glass (a faint sheen), the air finger, the side walls of the channel
  o += `<rect x="${CL}" y="${f(top)}" width="${CR - CL}" height="${f(bot - top)}" fill="${AMBER}" fill-opacity="0.62"/>`;
  for (const [a, b] of [[628, 20], [690, 12], [726, 24]]) o += `<path d="M ${a} ${f(bot)} L ${a + 46} ${f(top)} L ${a + 46 + b} ${f(top)} L ${a + b} ${f(bot)} Z" fill="#ffffff" fill-opacity="0.06"/>`;  // glass sheen, inside the cell
  const fp = fingerPath(CX_, CY_, XTAIL);
  o += `<path d="${fp} Z" fill="${AIR}" fill-opacity="0.9"/>`;
  o += `<path d="${fp}" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
  o += `<line x1="${CL}" y1="${f(top)}" x2="${CR}" y2="${f(top)}" stroke="${faint}" stroke-width="2.4"/>`;
  o += `<line x1="${CL}" y1="${f(bot)}" x2="${CR}" y2="${f(bot)}" stroke="${faint}" stroke-width="2.4"/>`;
  // flow direction, and the width of the finger against the channel
  o += `<path d="M 612 ${CY} L 652 ${CY} M 645 ${CY - 5} L 652 ${CY} L 645 ${CY + 5}" fill="none" stroke="#5b6573" stroke-width="1.8"/>`;
  // a dimension line across the finger, from edge to edge, near the left of the frame (half-width 0.4995 there)
  const wx = 600, wy0 = CY_(Math.acos(Math.exp(PI * (wx - TIPX) / U)) / PI), wy1 = 2 * CY - wy0;
  o += `<path d="M ${wx} ${f(wy0 + 1)} L ${wx} ${f(wy1 - 1)} M ${wx - 3.5} ${f(wy0 + 6)} L ${wx} ${f(wy0 + 1)} L ${wx + 3.5} ${f(wy0 + 6)} M ${wx - 3.5} ${f(wy1 - 6)} L ${wx} ${f(wy1 - 1)} L ${wx + 3.5} ${f(wy1 - 6)}" fill="none" stroke="#5b6573" stroke-width="1.4"/>`;
  o += text(668, CY + 4, 'air', 12, '#3a4350', 'start', 'bold', 'C');
  o += text(774, CY + 4, 'oil', 12, ink, 'middle', 'bold', 'C');
  o += text(f((CL + CR) / 2), f(bot + 16), 'one finger, half the channel wide', 10.5, dim, 'middle', 'normal', 'C');
  return o;
}

function plot() {
  let o = '';
  // certified ranges: Im G0(4; C) < 0 on [0, c-] (teal, below the axis) and > 0 on [c+, 1] (gold, above the axis)
  o += `<rect x="${f(PXc(0))}" y="${f(Y0)}" width="${f(PXc(CM) - PXc(0))}" height="${f(PYB - Y0)}" fill="${TEAL}" fill-opacity="0.16"/>`;
  o += `<rect x="${f(PXc(CP))}" y="${PYT}" width="${f(PXc(1) - PXc(CP))}" height="${f(Y0 - PYT)}" fill="${GOLD}" fill-opacity="0.22"/>`;
  // frame, axis C (Im G0 = 0), ticks
  o += `<rect x="${PX0}" y="${PYT}" width="${PX1 - PX0}" height="${PYB - PYT}" fill="none" stroke="${faint}" stroke-width="0.8" stroke-opacity="0.7"/>`;
  o += `<line x1="${PX0}" y1="${f(Y0)}" x2="${PX1}" y2="${f(Y0)}" stroke="${faint}" stroke-width="1.2"/>`;
  for (const c of [0, 0.5, 1]) o += `<line x1="${f(PXc(c))}" y1="${PYB}" x2="${f(PXc(c))}" y2="${PYB + 4}" stroke="${faint}" stroke-width="1"/>`;
  o += `<line x1="${PX0 - 4}" y1="${f(PYv(-1e-4))}" x2="${PX0}" y2="${f(PYv(-1e-4))}" stroke="${faint}" stroke-width="1"/>`;
  o += text(PX0 - 6, f(Y0 + 4), '0', 10, dim, 'end', 'normal', 'A');
  o += formula(PX0 - 6, f(PYv(-1e-4) + 4), ['−10', ['−4', '^']], 10, dim, 'A', 'end');
  o += text(f(PXc(0)), PYB + 15, 'C = 0', 10, dim, 'middle', 'normal', 'A');
  o += text(f(PXc(0.5)), PYB + 15, '0.5', 10, dim, 'middle', 'normal', 'A');
  o += text(f(PXc(1)), PYB + 15, '1', 10, dim, 'middle', 'normal', 'A');
  // the floating-point curve
  o += `<path d="M ${DATA.map(([c, v]) => `${f(PXc(c))} ${f(PYv(v))}`).join(' L ')}" fill="none" stroke="${ink}" stroke-width="2"/>`;
  // the zero and its bracket
  const zx = PXc((CM + CP) / 2);
  o += `<line x1="${f(zx)}" y1="${f(Y0 + 7)}" x2="${f(zx)}" y2="158" stroke="${GOLD}" stroke-width="1" stroke-opacity="0.85"/>`;
  o += `<circle cx="${f(zx)}" cy="${f(Y0)}" r="5" fill="none" stroke="${GOLD}" stroke-width="2.2"/>`;
  o += formula(f(zx + 4), 172, ['unique zero C', ['0']], 10.5, GOLD, 'P', 'end', 'bold');
  o += formula(f(zx + 4), 186, ['bracket width 4.2 × 10', ['−6', '^']], 10.5, GOLD, 'P', 'end');
  o += formula(PX0 + 5, f(Y0 + 15), ['certified &lt; 0 on [0, c', ['−', 'v', 0.9], ']'], 10, TEAL, 'P', 'start', 'bold');
  o += formula(PX1, PYT - 6, ['certified &gt; 0 on [c', ['+', 'v', 0.9], ', 1]'], 10, GOLD, 'R', 'end', 'bold');
  return o;
}

function diagram() {
  let o = '';
  o += text(586, 30, 'THE FINGER, AND THE SIGN OF THE STOKES MULTIPLIER ON 0 ≤ C ≤ 1', 10.5, TEAL, 'start', 'bold', 'R');
  o += text(f((CL + CR) / 2), CAPTION, 'a Hele-Shaw cell, seen from above', 11, GOLD, 'middle', 'bold', 'C');
  o += formula(f((PX0 + PX1) / 2), CAPTION, ['Im G', ['0'], '(4; C) has the sign of S(C)'], 11, GOLD, 'R', 'middle', 'bold');
  o += cell();
  o += plot();
  // legend row
  const ly = LEGEND - 3.5;
  o += `<line x1="588" y1="${ly}" x2="610" y2="${ly}" stroke="${ink}" stroke-width="2"/>` + text(616, LEGEND, 'curve: floating point, not certified', 10.5, dim, 'start', 'normal', 'F');
  o += `<rect x="806" y="${f(ly - 5)}" width="14" height="10" fill="${TEAL}" fill-opacity="0.35" stroke="${faint}" stroke-width="0.6"/>` +
    `<rect x="822" y="${f(ly - 5)}" width="14" height="10" fill="${GOLD}" fill-opacity="0.4" stroke="${faint}" stroke-width="0.6"/>` +
    text(842, LEGEND, 'sign proved in ball arithmetic', 10.5, dim, 'start', 'normal', 'F');
  o += `<circle cx="1009" cy="${ly}" r="4" fill="none" stroke="${GOLD}" stroke-width="2"/>` + text(1018, LEGEND, 'the one zero on [0, 1]', 10.5, dim, 'start', 'normal', 'F');
  // footnotes
  const G0 = ['G', ['0']];
  const FN = [
    ['Combescot’s equation y(yG′)′ + G', ['−2', '^'], ' = y', ['2', '^'], ' + C has one solution '].concat(G0, [' ~ 1/y on a sector; S(C): its Stokes multiplier.']),
    ['For real y ≥ 3.9, Im '].concat(G0, ['(y; C) has the sign of S(C) (Theorem 6). Ball arithmetic proves that Im '], G0, ['(4; C)']),
    ['is &lt; 0 on [0, c', ['−', 'v', 0.9], '], &gt; 0 on [c', ['+', 'v', 0.9], ', 1], with positive C-derivative between; c', ['−', 'v', 0.9], ' = 13686713/2', ['24', '^'], ', c', ['+', 'v', 0.9], ' = 13686783/2', ['24', '^'], '.'],
    ['So S has exactly one zero on 0 ≤ C ≤ 1, with positive slope there. The curve is a floating-point computation.'],
    ['Finger: the Saffman–Taylor (1958) shape x = (1/π) ln cos πy, half the channel wide (walls at y = ±1). Without'],
    ['surface tension any width is possible; at small surface tension ε the 2003 theory ties the width λ to a zero'],
    ['of the multiplier in a = 2', ['1/3', '^'], 'C by a = (2λ − 1)/(1 − λ) ε', ['−4/3', '^'], '; its other hypotheses remain as stated there.']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10.5, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], C: [CL, CR], P: [PX0, PX1], A: [PX0 - 40, PX1 + 10], F: [580, W - 8] };
  const box = (t) => {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x;
    return { s: t.s, x0, x1: x0 + wdt, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
  };
  for (const t of TEXTS) {
    const b = box(t);
    if (b.x0 < 8 || b.x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (b.x0 < col[0] || b.x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(b.x0)} to ${f(b.x1)})`);
  }
  // no two labels on the right overlap
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
  // no label inside the plot touches the curve (sampled densely between the data points) or the zero marker
  const inPlot = TEXTS.filter((t) => t.col === 'P').map(box);
  for (const b of inPlot) {
    for (let i = 1; i < DATA.length; i++) for (let s = 0; s <= 20; s++) {
      const c = DATA[i - 1][0] + (DATA[i][0] - DATA[i - 1][0]) * s / 20, v = DATA[i - 1][1] + (DATA[i][1] - DATA[i - 1][1]) * s / 20;
      const x = PXc(c), y = PYv(v);
      if (x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2) throw new Error('label touches the curve: ' + b.s);
    }
    const zx = PXc((CM + CP) / 2);
    if (zx + 6 > b.x0 && zx - 6 < b.x1 && Y0 + 6 > b.y0 && Y0 - 6 < b.y1) throw new Error('label touches the zero marker: ' + b.s);
  }
  // the labels in the cell stay off the finger outline, except the one inside the finger
  for (const t of TEXTS.filter((u) => u.col === 'C')) {
    const b = box(t);
    for (let i = 0; i <= 200; i++) {
      const y = -0.4999 + 0.9998 * i / 200, x = CX_(fingerX(y)), yy = CY_(y);
      if (x > b.x0 - 2 && x < b.x1 + 2 && yy > b.y0 - 2 && yy < b.y1 + 2) throw new Error('label touches the finger: ' + t.s);
    }
  }
}

function render() {
  let s = '';
  s += text(40, 64, 'Saffman–Taylor finger selection', 27, ink, 'start', 'bold');
  s += text(40, 98, 'One zero, one finger', 27, ink, 'start', 'bold');
  s += text(40, 128, 'exactly one zero on 0 ≤ C ≤ 1, and the zero is simple', 16, TEAL);
  // the publication brief's statement
  const body = ['In the 2003 selection theory, the narrowest',
    'Saffman–Taylor finger is tied to the zero of a Stokes',
    'multiplier, which that theory assumed, on numerical',
    'grounds, to be isolated and simple. This release',
    'proves it for 0 ≤ C ≤ 1: exactly one zero, between',
    '0.8157916 and 0.8157959, crossed with positive slope.'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  // the brief's caveat, exactly
  const caveat = ['Supplies one numerical hypothesis of the 2003 theorem for the narrowest finger;',
    'that theorem’s other hypotheses and its conclusions remain as stated there.',
    'Computer-assisted, AI-assisted, not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 310 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the selection of Saffman-Taylor fingers. Headline: Saffman-Taylor finger selection. One zero, one finger. Below it: exactly one zero on 0 <= C <= 1, and the zero is simple. Text: in the 2003 selection theory, the narrowest Saffman-Taylor finger is tied to the zero of a Stokes multiplier, which that theory assumed, on numerical grounds, to be isolated and simple; this release proves it for 0 <= C <= 1: exactly one zero, between 0.8157916 and 0.8157959, crossed with positive slope. A note says that the release supplies one numerical hypothesis of the 2003 theorem for the narrowest finger, that the theorem\'s other hypotheses and its conclusions remain as stated there, and that the work is computer-assisted, AI-assisted and not peer reviewed. Right, under the heading the finger, and the sign of the Stokes multiplier on 0 <= C <= 1, are two panels. Panel one, labelled a Hele-Shaw cell, seen from above, shows a horizontal channel between two grey side walls, filled with amber oil under a faint glass sheen. A pale air finger enters from the left and ends in a rounded tip about two thirds of the way along; a dark arrow inside it points in the direction of motion, and a vertical double arrow near its left end spans its width, half the channel. The finger is labelled air and the oil ahead of it oil; below the cell: one finger, half the channel wide. Panel two, labelled Im G0(4; C) has the sign of S(C), is a graph of Im G0(4; C) against C from 0 to 1, with ticks 0 and -10^-4 on the vertical axis. A single curve rises from about -1.5 x 10^-4 at C = 0, crosses the axis once near C = 0.816, and ends slightly above it at C = 1. The part of the plane below the axis from C = 0 to c- is shaded teal and labelled certified < 0 on [0, c-]; the part above the axis from c+ to 1 is shaded gold and labelled certified > 0 on [c+, 1]. A gold ring on the axis at the crossing, with a gold line down to two labels, marks the unique zero C0, bracket width 4.2 x 10^-6. A legend says that the curve is floating point and not certified, that the shading is the sign proved in ball arithmetic, and that the ring is the one zero on [0, 1]. Footnotes: Combescot\'s equation y(yG\')\' + G^-2 = y^2 + C has one solution G0 ~ 1/y on a sector, and S(C) is its Stokes multiplier; for real y >= 3.9, Im G0(y; C) has the sign of S(C) (Theorem 6); ball arithmetic proves that Im G0(4; C) is < 0 on [0, c-], > 0 on [c+, 1], with positive C-derivative between, where c- = 13686713/2^24 and c+ = 13686783/2^24; so S has exactly one zero on 0 <= C <= 1, with positive slope there; the curve is a floating-point computation. The finger is the Saffman-Taylor (1958) shape x = (1/pi) ln cos(pi y), half the channel wide, with walls at y = +-1; without surface tension any width is possible; at small surface tension epsilon the 2003 theory ties the width lambda to a zero of the multiplier in a = 2^(1/3) C by a = (2 lambda - 1)/(1 - lambda) epsilon^(-4/3); its other hypotheses remain as stated there.';

// Thumbnail hero: the cell with its finger, and the curve crossing zero once with the two certified ranges.
const thumbnailHero = () => {
  check();
  let o = '';
  const u = 52, tip = 205, cy = 120, l = 14, r = 262;
  const X = (x) => tip + u * x, Yc = (y) => cy - u * y, xt = (l - tip) / u;
  o += `<rect x="${l}" y="${f(Yc(1))}" width="${r - l}" height="${f(2 * u)}" fill="${AMBER}" fill-opacity="0.62"/>`;
  const fp = fingerPath(X, Yc, xt);
  o += `<path d="${fp} Z" fill="${AIR}" fill-opacity="0.9"/><path d="${fp}" fill="none" stroke="${ink}" stroke-width="2.4"/>`;
  for (const s of [1, -1]) o += `<line x1="${l}" y1="${f(Yc(s))}" x2="${r}" y2="${f(Yc(s))}" stroke="${faint}" stroke-width="3.5"/>`;
  const px0 = 300, px1 = 546, pt = 40, pb = 200, yhi = 4e-5, ylo = -1.6e-4;
  const px = (c) => px0 + (px1 - px0) * c, py = (v) => pt + (pb - pt) * (yhi - v) / (yhi - ylo), y0 = py(0);
  o += `<rect x="${px0}" y="${f(y0)}" width="${f(px(CM) - px0)}" height="${f(pb - y0)}" fill="${TEAL}" fill-opacity="0.25"/>`;
  o += `<rect x="${f(px(CP))}" y="${pt}" width="${f(px1 - px(CP))}" height="${f(y0 - pt)}" fill="${GOLD}" fill-opacity="0.32"/>`;
  o += `<line x1="${px0}" y1="${f(y0)}" x2="${px1}" y2="${f(y0)}" stroke="${faint}" stroke-width="2"/>`;
  o += `<path d="M ${DATA.map(([c, v]) => `${f(px(c))} ${f(py(v))}`).join(' L ')}" fill="none" stroke="${ink}" stroke-width="3.2"/>`;
  o += `<circle cx="${f(px((CM + CP) / 2))}" cy="${f(y0)}" r="8" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`;
  o += `<text x="${f((l + r) / 2)}" y="262" fill="${GOLD}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">one finger</text>`;
  o += `<text x="${f((px0 + px1) / 2)}" y="262" fill="${TEAL}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">one zero</text>`;
  return `<div class="eq-label">SAFFMAN–TAYLOR FINGERS · THE STOKES MULTIPLIER</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="A Hele-Shaw channel filled with amber oil, with one pale air finger half the channel wide; beside it a curve that crosses zero once, with the negative range shaded teal, the positive range shaded gold and the crossing marked by a gold ring.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">exactly one zero on 0 ≤ C ≤ 1</div>
  <div class="note">simple zero · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
