'use strict';
// Banner for kinetic-undercooling-finger-selection.
// "This image helps the reader understand" what the release proves: for the inner equation that the chain (4.4) + (4.6)
// of Xie's 2018 paper yields (form D, which is Chapman and King's (133)), the Stokes multiplier S(alpha) crosses zero
// once, cleanly, inside the certified interval I_D = [1.429219, 1.4292195]. The right half is the form-D curve of
// Figure 1 of the paper, Im psi0(24; alpha)/Phi(24; alpha) on 0 <= alpha <= 2.3, which has the sign and the zeros of S,
// drawn through the 47 floating-point samples of expected/figure_data.out; a band, far wider than I_D, marks the
// certified zero; gold triangles on the alpha-axis mark the two certified zeros of the printed equation (form P).
// The samples change sign a second time near alpha = 2.15; that crossing is drawn as sampled and is not certified
// (a footnote says so).
// Layout: house banner layout (headline, plain statement and caveat on the left; labelled diagram on the right), with
// the module structure, text helpers and column checks of the 24 and 25 Dec research banners. Colours: teal for the
// form-D curve, gold for the form-P zeros, ink for the certified band and its label, grey for frames and notes.
// Sources: paper/main.tex, Main Theorem (form D, I_D, S' < 0), Theorem B (form P, I_P1 = [0.257857, 0.2578576],
// I_P2 = [1.5524535, 1.5524536]), the width remark ((1/4)(2 pi)^(2/3) alpha_0 in [1.21663050, 1.21663094]), Figure 1
// and Section 12; expected/figure_data.out (the form-D and form-P ratio columns, copied verbatim).
// check() verifies the numbers behind every element drawn.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const TEAL = '#8fd3c1', GOLD = '#f0c674';
const colors = [TEAL, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const PI = Math.PI;

// Certified intervals (Main Theorem and Theorem B).
const ID = [1.429219, 1.4292195], IP1 = [0.257857, 0.2578576], IP2 = [1.5524535, 1.5524536];
const mid = (I) => (I[0] + I[1]) / 2;
const A0 = mid(ID);

// g/Phi24 at 24 in floating point (NOT certified): the alpha and ratio columns of expected/figure_data.out,
// copied verbatim (47 rows per form).
const DATA_D_TEXT = `0.00 0.89476439;0.05 1.0014138;0.10 1.1156242;0.15 1.2369295;0.20 1.3646175;0.25 1.4976979;0.30 1.6348725;
0.35 1.7745098;0.40 1.9146246;0.45 2.0528669;0.50 2.1865204;0.55 2.3125143;0.60 2.4274507;0.65 2.5276504;0.70 2.6092183;
0.75 2.6681311;0.80 2.7003480;0.85 2.7019447;0.90 2.6692700;0.95 2.5991213;1.00 2.4889378;1.05 2.3370036;1.10 2.1426533;
1.15 1.9064729;1.20 1.6304820;1.25 1.3182863;1.30 0.97518643;1.35 0.60822749;1.40 0.22617557;1.45 -0.16059239;
1.50 -0.54029703;1.55 -0.90007120;1.60 -1.2263842;1.65 -1.5055732;1.70 -1.7244718;1.75 -1.8711185;1.80 -1.9355174;
1.85 -1.9104160;1.90 -1.7920554;1.95 -1.5808418;2.00 -1.2818808;2.05 -0.90531697;2.10 -0.46641893;2.15 0.014640566;
2.20 0.51335063;2.25 1.0017975;2.30 1.4499698`;
const DATA_P_TEXT = `0.00 -0.20897780;0.05 -0.15893798;0.10 -0.11262611;0.15 -0.071063808;0.20 -0.034863491;0.25 -0.0042905606;
0.30 0.020672106;0.35 0.040261163;0.40 0.054874060;0.45 0.065016444;0.50 0.071256789;0.55 0.074188721;0.60 0.074400984;
0.65 0.072454630;0.70 0.068866762;0.75 0.064099996;0.80 0.058556734;0.85 0.052577346;0.90 0.046441375;0.95 0.040370981;
1.00 0.034535922;1.05 0.029059458;1.10 0.024024719;1.15 0.019481120;1.20 0.015450562;1.25 0.011933187;1.30 0.0089125800;
1.35 0.0063603211;1.40 0.0042398768;1.45 0.0025098323;1.50 0.0011265044;1.55 4.5984951e-5;1.60 -0.00077431853;
1.65 -0.0013745785;1.70 -0.0017918100;1.75 -0.0020594340;1.80 -0.0022070804;1.85 -0.0022605761;1.90 -0.0022420704;
1.95 -0.0021702566;2.00 -0.0020606560;2.05 -0.0019259388;2.10 -0.0017762578;2.15 -0.0016195815;2.20 -0.0014620132;
2.25 -0.0013080887;2.30 -0.0011610476`;
const parse = (t) => t.split(';').map((r) => r.trim().split(/\s+/).map(Number));
const DATA = parse(DATA_D_TEXT), DATA_P = parse(DATA_P_TEXT);

// The plot: alpha in [0, AMAX] -> x in [PX0, PX1]; ratio in [YLO, YHI] -> y in [PYB, PYT].
const AMAX = 2.3, PX0 = 626, PX1 = 1166, PYT = 62, PYB = 228, YHI = 3.0, YLO = -2.2;
const PXa = (a) => PX0 + (PX1 - PX0) * a / AMAX, PYv = (v) => PYT + (PYB - PYT) * (YHI - v) / (YHI - YLO);
const Y0 = PYv(0);
const BAND = 5;    // drawn width of the band in px; I_D itself is 5e-7 wide, about 1e-4 px
const TRI = 7;     // height of the gold triangles
const CAPTION = 50, LEGEND = 258, FOOT = [278, 292, 306, 320, 334, 348, 362];

function signChanges(data) {
  const out = [];
  for (let i = 1; i < data.length; i++) if (Math.sign(data[i][1]) !== Math.sign(data[i - 1][1])) out.push([data[i - 1][0], data[i][0]]);
  return out;
}

function check() {
  const near = (a, b, t = 1e-12) => Math.abs(a - b) <= t;
  // the data: 47 rows per form, alpha = 0.05 i, finite, non-zero ratios
  for (const d of [DATA, DATA_P]) {
    if (d.length !== 47 || d.some((r) => r.length !== 2 || !r.every(Number.isFinite) || r[1] === 0)) throw new Error('data rows');
    d.forEach((r, i) => { if (r[0].toFixed(2) !== (0.05 * i).toFixed(2)) throw new Error('alpha grid at row ' + i); });
  }
  // spot values against the reference output (as encoded): the maximum, the minimum and the samples either side of
  // each sign change
  if (!(DATA[17][1] === 2.7019447 && DATA[36][1] === -1.9355174)) throw new Error('form D extremes');
  if (!(DATA[28][1] === 0.22617557 && DATA[29][1] === -0.16059239 && DATA[42][1] === -0.46641893 && DATA[43][1] === 0.014640566)) throw new Error('form D samples at the sign changes');
  // form D: exactly two sampled sign changes on [0, 2.3]; the one near 1.43 brackets the certified interval I_D, the second
  // (near 2.15) is the uncertified one named in the footnote
  const sD = signChanges(DATA);
  if (sD.length !== 2 || !(near(sD[0][0], 1.40) && near(sD[0][1], 1.45)) || !(near(sD[1][0], 2.10) && near(sD[1][1], 2.15))) throw new Error('form D sign changes');
  if (!(ID[0] > sD[0][0] && ID[1] < sD[0][1] && ID[0] < ID[1] && near(ID[1] - ID[0], 5e-7, 1e-15))) throw new Error('I_D');
  // the sign of S' on I_D is negative: positive samples before, negative after
  if (!(DATA[28][1] > 0 && DATA[29][1] < 0)) throw new Error("sign of S' at the certified zero");
  // form P: exactly two sampled sign changes on [0, 2.3], bracketing I_P1 (rising) and I_P2 (falling)
  const sP = signChanges(DATA_P);
  if (sP.length !== 2 || !(IP1[0] > sP[0][0] && IP1[1] < sP[0][1]) || !(IP2[0] > sP[1][0] && IP2[1] < sP[1][1])) throw new Error('form P sign changes');
  if (!(DATA_P[5][1] < 0 && DATA_P[6][1] > 0 && DATA_P[31][1] > 0 && DATA_P[32][1] < 0)) throw new Error("form P slopes");
  // the banner digits: 1.429219 to 1.4292195; 0.2579 and 1.5525 are the form-P zeros to four decimals
  if (A0.toFixed(4) !== '1.4292' || mid(IP1).toFixed(4) !== '0.2579' || mid(IP2).toFixed(4) !== '1.5525') throw new Error('banner digits');
  if (!(IP1[0].toFixed(4) === '0.2579' && IP1[1].toFixed(4) === '0.2579' && IP2[0].toFixed(4) === '1.5525' && IP2[1].toFixed(4) === '1.5525')) throw new Error('form P digits');
  // the width coefficient (1/4)(2 pi)^(2/3) alpha_0 over I_D lies in [1.21663050, 1.21663094] (footnote)
  const c = Math.pow(2 * PI, 2 / 3) / 4;
  if (!(c * ID[0] >= 1.2166305 && c * ID[1] <= 1.21663094)) throw new Error('width coefficient');
  // every sample lies in the plot box
  for (const [a, v] of DATA) if (!(v < YHI && v > YLO && PXa(a) >= PX0 && PXa(a) <= PX1)) throw new Error('plot box');
  // the band is centred on the midpoint of I_D and is wider than I_D (so it is visible), and it stays off the samples
  // either side
  if (!(PXa(A0) - BAND / 2 > PXa(1.40) && PXa(A0) + BAND / 2 < PXa(1.45))) throw new Error('band');
  // rows and columns of the layout
  if (!(PYT > CAPTION + 8 && PYB + 15 + 3 < LEGEND - 8 && PX1 < W - 20 && PX0 - 40 >= 580)) throw new Error('plot rows');
  if (!(LEGEND + 4 < FOOT[0] - 8 && FOOT[FOOT.length - 1] + 4 < H)) throw new Error('footnote rows');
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
    const d = p[1] === '^' ? -0.38 : 0.3, sc = p[2] || 0.7;
    body += `<tspan dy="${f(size * d)}" font-size="${f(size * sc)}">${esc(p[0])}</tspan><tspan dy="${f(-size * d)}">\u200b</tspan>`;
    n += sc * plainLen(p[0]);
  }
  TEXTS.push({ x: +x, y: +y, n, size, anchor, weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}

const triangle = (x, yb, h, color) => `<path d="M ${f(x - h * 0.6)} ${f(yb)} L ${f(x)} ${f(yb - h)} L ${f(x + h * 0.6)} ${f(yb)} Z" fill="${color}"/>`;

function plot() {
  let o = '';
  // frame, zero line, ticks
  o += `<rect x="${PX0}" y="${PYT}" width="${PX1 - PX0}" height="${PYB - PYT}" fill="none" stroke="${faint}" stroke-width="0.8" stroke-opacity="0.7"/>`;
  o += `<line x1="${PX0}" y1="${f(Y0)}" x2="${PX1}" y2="${f(Y0)}" stroke="${faint}" stroke-width="1.2"/>`;
  for (const a of [0, 1, 2]) o += `<line x1="${f(PXa(a))}" y1="${PYB}" x2="${f(PXa(a))}" y2="${PYB + 4}" stroke="${faint}" stroke-width="1"/>`;
  for (const v of [2, -2]) o += `<line x1="${PX0 - 4}" y1="${f(PYv(v))}" x2="${PX0}" y2="${f(PYv(v))}" stroke="${faint}" stroke-width="1"/>`;
  o += text(PX0 - 6, f(Y0 + 4), '0', 10, dim, 'end', 'normal', 'A');
  o += text(PX0 - 6, f(PYv(2) + 4), '2', 10, dim, 'end', 'normal', 'A');
  o += text(PX0 - 6, f(PYv(-2) + 4), '−2', 10, dim, 'end', 'normal', 'A');
  o += text(f(PXa(0)), PYB + 15, 'α = 0', 10, dim, 'middle', 'normal', 'A');
  o += text(f(PXa(1)), PYB + 15, '1', 10, dim, 'middle', 'normal', 'A');
  o += text(f(PXa(2)), PYB + 15, '2', 10, dim, 'middle', 'normal', 'A');
  // the certified band (drawn far wider than I_D), under the curve
  const zx = PXa(A0);
  o += `<rect x="${f(zx - BAND / 2)}" y="${PYT}" width="${BAND}" height="${PYB - PYT}" fill="${ink}" fill-opacity="0.32"/>`;
  // the floating-point form-D curve through the 47 samples
  o += `<path d="M ${DATA.map(([a, v]) => `${f(PXa(a))} ${f(PYv(v))}`).join(' L ')}" fill="none" stroke="${TEAL}" stroke-width="2.2"/>`;
  // the certified zero on the axis, and its label in the empty upper-right part of the plot
  o += `<circle cx="${f(zx)}" cy="${f(Y0)}" r="4.5" fill="none" stroke="${ink}" stroke-width="2"/>`;
  o += text(f(zx + 9), f(PYv(2.45)), 'certified: one simple zero,', 10.5, ink, 'start', 'bold', 'P');
  o += text(f(zx + 9), f(PYv(2.45) + 14), '1.429219 to 1.4292195', 10.5, ink, 'start', 'bold', 'P');
  // the printed equation: gold triangles on the alpha-axis at its two certified zeros, and a side label
  for (const I of [IP1, IP2]) o += triangle(PXa(mid(I)), PYB, TRI, GOLD);
  o += text(PX0 + 8, PYB - 14, 'printed equation: zeros at 0.2579 and 1.5525', 10.5, GOLD, 'start', 'bold', 'P');
  return o;
}

function diagram() {
  let o = '';
  o += text(586, 30, 'THE SELECTION CONDITION FOR THE DERIVED INNER EQUATION, 0 ≤ α ≤ 2.3', 10.5, TEAL, 'start', 'bold', 'R');
  o += formula(f((PX0 + PX1) / 2), CAPTION, ['Im ψ', ['0'], '(24; α) / Φ(24; α) has the sign and the zeros of S(α)'], 11, GOLD, 'R', 'middle', 'bold');
  o += plot();
  // legend row
  const ly = LEGEND - 3.5;
  o += `<line x1="588" y1="${ly}" x2="610" y2="${ly}" stroke="${TEAL}" stroke-width="2.2"/>` + text(616, LEGEND, 'curve: 47 floating-point samples, not certified', 10.5, dim, 'start', 'normal', 'F');
  o += `<rect x="878" y="${f(ly - 6)}" width="${BAND}" height="12" fill="${ink}" fill-opacity="0.45"/>` + text(890, LEGEND, 'certified interval, drawn far wider', 10.5, dim, 'start', 'normal', 'F');
  o += triangle(1080, ly + 4, TRI, GOLD) + text(1090, LEGEND, 'form-P zeros', 10.5, dim, 'start', 'normal', 'F');
  // footnotes
  const FN = [
    ['Curve: Im ψ', ['0'], '(24; α)/Φ(24; α) for the inner equation that the chain (4.4) + (4.6) of the 2018 paper yields'],
    ['(form D, Chapman–King (133)); it has the sign and zeros of the Stokes multiplier S(α), not its size. Ball'],
    ['arithmetic proves exactly one zero of S in [1.429219, 1.4292195], simple, with S′ &lt; 0; the band is far wider'],
    ['than that interval. The samples change sign again near α ≈ 2.15; that crossing is not certified. Gold: the two'],
    ['certified simple zeros of the inner equation printed in the 2018 paper (form P). For form D, a finger branch'],
    ['follows only under the hypothesis of Corollary C, which is not proved, and so does the width'],
    ['λ = 1/2 + 1.21663… c', ['2/3', '^'], ' + O(c). Data: expected/figure_data.out of the evidence package.']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10.5, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], P: [PX0, PX1], A: [PX0 - 40, PX1 + 10], F: [580, W - 8] };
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
  // no label inside the plot touches the curve (sampled densely between the data points), the band, the zero marker
  // or a gold triangle
  const zx = PXa(A0);
  for (const b of TEXTS.filter((t) => t.col === 'P').map(box)) {
    for (let i = 1; i < DATA.length; i++) for (let s = 0; s <= 20; s++) {
      const a = DATA[i - 1][0] + (DATA[i][0] - DATA[i - 1][0]) * s / 20, v = DATA[i - 1][1] + (DATA[i][1] - DATA[i - 1][1]) * s / 20;
      const x = PXa(a), y = PYv(v);
      if (x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2) throw new Error('label touches the curve: ' + b.s);
    }
    if (zx + BAND / 2 + 2 > b.x0 && zx - BAND / 2 - 2 < b.x1) throw new Error('label touches the band: ' + b.s);
    for (const I of [IP1, IP2]) {
      const tx = PXa(mid(I));
      if (tx + TRI > b.x0 && tx - TRI < b.x1 && PYB > b.y0 - 2 && PYB - TRI < b.y1 + 2) throw new Error('label touches a triangle: ' + b.s);
    }
  }
  return true;
}

function render() {
  let s = '';
  s += text(40, 64, 'Kinetic undercooling:', 27, ink, 'start', 'bold');
  s += text(40, 98, 'the selection zero, certified', 27, ink, 'start', 'bold');
  // the publication brief's statement
  s += text(40, 128, 'the Stokes multiplier of the derived inner equation has', 16, TEAL);
  s += text(40, 148, 'exactly one zero in [1.429219, 1.4292195], and it is simple', 16, TEAL);
  // the brief's plain sentences
  const body = ['A 2018 theorem says that air fingers selected by kinetic',
    'undercooling exist wherever a certain number crosses zero',
    'cleanly. A computer-checked calculation, with every',
    'rounding accounted for, shows that it does, once, near',
    '1.4292. Two clean crossings are certified as well for the',
    'slightly different equation printed in the 2018 paper.'];
  body.forEach((l, i) => { s += text(40, 180 + 21 * i, l, 16, ink); });
  // the brief's caveat, then the status line
  const caveat = ['The finger branch is conditional on a derived-form reading of the 2018 proof.',
    'Not peer reviewed. Prepared with AI assistance; the hand proofs and the programs',
    'are not formally verified.'];
  caveat.forEach((l, i) => { s += text(40, 320 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the selection of Saffman-Taylor fingers by kinetic undercooling. Headline: Kinetic undercooling: the selection zero, certified. Below it: the Stokes multiplier of the derived inner equation has exactly one zero in [1.429219, 1.4292195], and it is simple. Text: a 2018 theorem says that air fingers selected by kinetic undercooling exist wherever a certain number crosses zero cleanly; a computer-checked calculation, with every rounding accounted for, shows that it does, once, near 1.4292; two clean crossings are certified as well for the slightly different equation printed in the 2018 paper. A note says that the finger branch is conditional on a derived-form reading of the 2018 proof, and that the work is not peer reviewed, was prepared with AI assistance, and that the hand proofs and the programs are not formally verified. Right, under the heading the selection condition for the derived inner equation, 0 <= alpha <= 2.3, and the caption Im psi0(24; alpha) / Phi(24; alpha) has the sign and the zeros of S(alpha), is a graph against alpha from 0 to 2.3, with ticks 2, 0 and -2 on the vertical axis. A teal curve starts near 0.9 at alpha = 0, rises to about 2.7 near alpha = 0.85, falls and crosses the zero line near alpha = 1.43, reaches about -1.9 near alpha = 1.8, and rises again, crossing the zero line a second time near alpha = 2.15 and ending near 1.45 at alpha = 2.3. A narrow pale vertical band runs through the crossing near alpha = 1.43, with a ring on the zero line, and the label certified: one simple zero, 1.429219 to 1.4292195. Two small gold triangles on the alpha-axis, near 0.26 and 1.55, carry the label printed equation: zeros at 0.2579 and 1.5525. A legend says that the curve is 47 floating-point samples, not certified, that the band is the certified interval, drawn far wider, and that the triangles are the form-P zeros. Footnotes: the curve is Im psi0(24; alpha)/Phi(24; alpha) for the inner equation that the chain (4.4) + (4.6) of the 2018 paper yields (form D, Chapman-King (133)); it has the sign and zeros of the Stokes multiplier S(alpha), not its size; ball arithmetic proves exactly one zero of S in [1.429219, 1.4292195], simple, with S\' < 0, and the band is far wider than that interval; the samples change sign again near alpha = 2.15, and that crossing is not certified; gold marks the two certified simple zeros of the inner equation printed in the 2018 paper (form P); for form D, a finger branch follows only under the hypothesis of Corollary C, which is not proved, and so does the width lambda = 1/2 + 1.21663... c^(2/3) + O(c); the data are expected/figure_data.out of the evidence package.';

// Thumbnail hero: the form-D curve crossing zero, the certified band and ring, and the two gold form-P triangles.
const thumbnailHero = () => {
  check();
  let o = '';
  const px0 = 20, px1 = 540, pt = 30, pb = 214;
  const px = (a) => px0 + (px1 - px0) * a / AMAX, py = (v) => pt + (pb - pt) * (YHI - v) / (YHI - YLO), y0 = py(0);
  o += `<line x1="${px0}" y1="${f(y0)}" x2="${px1}" y2="${f(y0)}" stroke="${faint}" stroke-width="2"/>`;
  o += `<rect x="${f(px(A0) - 4)}" y="${pt}" width="8" height="${pb - pt}" fill="${ink}" fill-opacity="0.3"/>`;
  o += `<path d="M ${DATA.map(([a, v]) => `${f(px(a))} ${f(py(v))}`).join(' L ')}" fill="none" stroke="${TEAL}" stroke-width="3.4"/>`;
  o += `<circle cx="${f(px(A0))}" cy="${f(y0)}" r="8" fill="none" stroke="${ink}" stroke-width="3.2"/>`;
  for (const I of [IP1, IP2]) o += triangle(px(mid(I)), pb, 13, GOLD);
  o += `<text x="280" y="266" fill="${TEAL}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">one simple zero near 1.4292</text>`;
  return `<div class="eq-label">KINETIC UNDERCOOLING · THE SELECTION ZERO</div>
  <svg viewBox="0 0 560 290" style="width:100%;height:200px" aria-label="A teal curve that crosses a horizontal zero line, with a pale band and a ring marking the certified crossing near 1.4292, and two gold triangles on the axis marking the zeros of the printed equation.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">exactly one zero in [1.429219, 1.4292195]</div>
  <div class="note">derived inner equation · finger branch conditional · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
