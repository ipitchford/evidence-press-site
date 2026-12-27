'use strict';
// Banner for cubic-schrodinger-blow-up-mode-stability.
// "This image helps the reader understand" where the eigenvalues of the linearized operator around the
// Donninger-Schoerkhuber profile can lie below the essential line, and that only the three symmetry eigenvalues
// 0 (phase), -ib (translation) and -2ib (scaling) are there, with ranks 1, 3, 1: the energy identity confines degrees 0
// and 1 to the rectangle [-24, 24] + i[-33/8, 1/8] (Proposition 4.3) and excludes degrees j >= 2; on the rectangle the
// zero counts of the matching determinants are certified by winding numbers 2 (degree 0) and 1 (degree 1, each of the
// three harmonics) along a half-contour of 364 validated discs (Proposition 8.1, table "Coverage and lift"); the
// symmetry modes account for every zero (Section 9).
// Layout: house banner layout (headline, plain statement and caveat on the left; labelled diagram on the right), with
// the module structure, text helpers and column checks of klein-gordon-three-point-oscillators-art.js.
// Source: nls.tex, Theorem 1.1, Section 2 ((2.1): 0.917 < b < 0.918), Proposition 4.3, Proposition 8.1 and its
// coverage table, Section 9 (table (9.1) of symmetry modes).
// check() verifies the numbers drawn: the coverage table sums to 364 segments ending at i/8 after passing
// 24 - 33i/8 and 24 + i/8; the eigenvalues lie strictly inside the rectangle; the windings equal the number of
// symmetry zeros per degree. The two axes are drawn at different scales; the footnote says so.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', GOLD = '#f0c674', ROSE = '#e8a0a8';
const colors = [PROVED, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const B = 0.9175;                                    // 0.917 < b < 0.918 (paper (2.1)); drawn at the midpoint
const RE = 24, IM_TOP = 1 / 8, IM_BOT = -33 / 8;     // the rectangle of Proposition 4.3
// coverage table of Proposition 8.1: [step, repetitions], from -33i/8 right, up, then left to i/8
const STEPS = [[[0.25, 0], 96], [[0, 0.25], 14], [[0, 0.125], 6], [[-0.125, 0], 168], [[-1 / 16, 0], 32], [[-1 / 32, 0], 16], [[-1 / 64, 0], 32]];
const EIG = [
  { im: 0, label: 'phase', z: 'z = 0', rank: 'rank 1', deg: 0 },
  { im: -B, label: 'translation', z: 'z = −ib', rank: 'rank 3', deg: 1 },
  { im: -2 * B, label: 'scaling', z: 'z = −2ib', rank: 'rank 1', deg: 0 }];
const WINDING = { 0: 2, 1: 1 };

// plane panel: x to 11.75 px per unit, y three times that
const PX0 = 606, PXU = 11.75, PY0 = 66, PYU = 3 * PXU;
const PX = (re) => PX0 + PXU * (re + RE);
const PY = (im) => PY0 + PYU * (IM_TOP - im);
const HEAD1 = 30, HEAD2 = 262;
const VERD = [282, 302, 322];
const FOOT = [352, 368, 384];

function contour() {
  const pts = [[0, IM_BOT]];
  for (const [[dx, dy], n] of STEPS) for (let i = 0; i < n; i++) { const [x, y] = pts[pts.length - 1]; pts.push([x + dx, y + dy]); }
  return pts;
}

function check() {
  const pts = contour();
  const n = STEPS.reduce((s, [, k]) => s + k, 0);
  if (n !== 364 || pts.length !== 365) throw new Error('364 discs');
  const end = pts[pts.length - 1];
  if (Math.abs(end[0]) > 1e-12 || Math.abs(end[1] - IM_TOP) > 1e-12) throw new Error('half-contour must end at i/8');
  if (!pts.some(([x, y]) => Math.abs(x - RE) < 1e-12 && Math.abs(y - IM_BOT) < 1e-12)) throw new Error('corner 24 - 33i/8');
  if (!pts.some(([x, y]) => Math.abs(x - RE) < 1e-12 && Math.abs(y - IM_TOP) < 1e-12)) throw new Error('corner 24 + i/8');
  if (!(B > 0.917 && B < 0.918)) throw new Error('b');
  for (const e of EIG) if (!(e.im > IM_BOT && e.im < IM_TOP)) throw new Error('eigenvalue outside the rectangle');
  // windings equal the symmetry zeros per degree: degree 0 has 0 and -2ib; degree 1 has -ib for each harmonic
  for (const d of [0, 1]) if (EIG.filter((e) => e.deg === d).length !== WINDING[d]) throw new Error('winding ' + d);
  // ranks 1, 3, 1 sum to the five symmetry modes
  if (EIG.map((e) => +e.rank.slice(5)).reduce((a, c) => a + c, 0) !== 5) throw new Error('ranks');
  // layout
  if (!(PY(IM_TOP) > HEAD1 + 22 && PY(IM_BOT) < HEAD2 - 22 && VERD[2] < FOOT[0] - 14 && PX(RE) < W - 12)) throw new Error('rows');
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
    n += sc * p[0].length;
  }
  TEXTS.push({ x: +x, y: +y, n, size, anchor, weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}

function diagram() {
  let o = '';
  o += text(590, HEAD1, 'THE SPECTRAL PLANE BELOW THE ESSENTIAL LINE: EVERY EIGENVALUE THAT COULD EXIST', 10.5, PROVED, 'start', 'bold', 'R');
  // the rectangle, its certified half-contour (right half, traversed from -33i/8) and the mirrored half
  const x0 = PX(-RE), x1 = PX(RE), y0 = PY(IM_TOP), y1 = PY(IM_BOT);
  o += `<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(y1 - y0)}" fill="${PROVED}" fill-opacity="0.06" stroke="none"/>`;
  o += `<path d="M ${f(PX(0))} ${f(y1)} L ${f(x0)} ${f(y1)} L ${f(x0)} ${f(y0)} L ${f(PX(0))} ${f(y0)}" fill="none" stroke="${PROVED}" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  const pts = contour();
  o += `<path d="M ${pts.map(([x, y]) => `${f(PX(x))} ${f(PY(y))}`).join(' L ')}" fill="none" stroke="${PROVED}" stroke-width="2.4"/>`;
  // segment ends along the right edge (20 discs there), to show the covering
  for (const [x, y] of pts) if (Math.abs(x - RE) < 1e-12) o += `<circle cx="${f(PX(x))}" cy="${f(PY(y))}" r="2" fill="${PROVED}"/>`;
  // direction arrows on the bottom and right edges
  o += `<path d="M ${f(PX(12) - 6)} ${f(y1 - 5)} L ${f(PX(12) + 4)} ${f(y1)} L ${f(PX(12) - 6)} ${f(y1 + 5)}" fill="none" stroke="${PROVED}" stroke-width="2"/>`;
  // essential line, within b * 1e-4 above Im z = 0
  o += `<line x1="${f(x0 - 6)}" y1="${f(PY(0) - 1.5)}" x2="${f(x1 + 6)}" y2="${f(PY(0) - 1.5)}" stroke="${GOLD}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  o += text(f(x0), f(y0 - 8), 'essential line Im z = b(σ − ½), just above 0', 10, GOLD, 'start', 'bold', 'R');
  o += text(f(x1), f(y0 - 8), 'Re z = 24', 10, dim, 'end', 'normal', 'R');
  // imaginary axis and the three symmetry eigenvalues
  o += `<line x1="${f(PX(0))}" y1="${f(y0 - 2)}" x2="${f(PX(0))}" y2="${f(y1 + 2)}" stroke="${faint}" stroke-width="0.8"/>`;
  for (const e of EIG) {
    const cy = PY(e.im);
    o += `<circle cx="${f(PX(0))}" cy="${f(cy)}" r="6" fill="${GOLD}" stroke="${ink}" stroke-width="1"/>`;
    // the phase dot sits just below the essential line and the top edge, so its label goes below the dot
    o += text(f(PX(0) + 14), f(cy + (e.im === 0 ? 15 : 4)), `${e.label}, ${e.z}, ${e.rank}`, 11.5, ink, 'start', 'bold', 'P');
  }
  o += text(f(x0 + 6), f(y1 - 8), 'Im z = −33/8', 10, dim, 'start', 'normal', 'P');
  o += text(f(x1 - 8), f(PY(-2.9)), '364 validated discs', 10.5, PROVED, 'end', 'bold', 'P');
  o += text(f(x1 - 8), f(PY(-2.9) + 14), 'on the half-contour', 10.5, PROVED, 'end', 'bold', 'P');
  // verdicts by angular degree
  o += text(590, HEAD2, 'EVERY ANGULAR DEGREE ACCOUNTED FOR', 10.5, PROVED, 'start', 'bold', 'R');
  const V = [
    [ROSE, 'degree j ≥ 2:', 'no eigenvalue anywhere below the line (energy identity, Proposition 4.3)'],
    [PROVED, 'degree 0:', 'winding 2 on the rectangle, the zeros at 0 and −2ib (Proposition 8.1)'],
    [PROVED, 'degree 1:', 'winding 1 for each of three harmonics, the zero at −ib']];
  V.forEach(([c, a, b], i) => { o += text(590, VERD[i], a, 12, c, 'start', 'bold', 'R'); o += text(684, VERD[i], b, 12, ink, 'start', 'normal', 'R'); });
  const FN = [
    ['Spectral parameter z; rectangle [−24, 24] + i[−33/8, 1/8]; 0.917 &lt; b &lt; 0.918.'],
    ['Vertical axis stretched threefold. Solid: certified half-contour; dashed: its mirror image.'],
    ['Dots: ends of the 20 discs on the right edge; the other 344 are too small to draw.']];
  FN.forEach((p, i) => { o += formula(590, FOOT[i], p, 10, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [580, W - 8], P: [596, W - 8], F: [580, W - 8] };
  const box = (t) => {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x;
    return { s: t.s, x0, x1: x0 + wdt, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size, col: t.col };
  };
  for (const t of TEXTS) {
    const b = box(t);
    if (b.x0 < 8 || b.x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 2) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (b.x0 < col[0] || b.x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(b.x0)} to ${f(b.x1)})`);
  }
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
}

function render() {
  let s = '';
  s += text(40, 64, 'Cubic NLS blowup: only the', 27, ink, 'start', 'bold');
  s += text(40, 98, 'symmetry modes remain', 27, ink, 'start', 'bold');
  s += text(40, 128, 'full mode stability, by a computer-assisted proof', 16, PROVED);
  const body = ['The 3D cubic Schrödinger equation blows up by',
    'concentrating a self-similar profile Q. Below the',
    'essential line, the operator linearized around Q has',
    'only the phase, translation and scaling eigenvalues,',
    'with ranks 1, 3, 1. Li\'s stability theorems then hold',
    'for this profile with no spectral hypothesis.'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  const caveat = ['Not the first stability result: finite-codimension stability is Li\'s.',
    'Trusts Arb ball arithmetic and the profile enclosure of Donninger and',
    'Schörkhuber; AI-assisted adversarial review; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 324 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release proving full mode stability of the Donninger-Schoerkhuber self-similar blowup profile for the three-dimensional cubic Schroedinger equation. Headline: Cubic NLS blowup: only the symmetry modes remain. Below it: full mode stability, by a computer-assisted proof. Text: the 3D cubic Schroedinger equation blows up by concentrating a self-similar profile Q; below the essential line, the operator linearized around Q has only the phase, translation and scaling eigenvalues, with ranks 1, 3, 1; Li\'s stability theorems then hold for this profile with no spectral hypothesis. A note says that this is not the first stability result, since finite-codimension stability is Li\'s, that the proof trusts Arb ball arithmetic and the profile enclosure of Donninger and Schoerkhuber, and that it was checked by AI-assisted adversarial review and is not peer reviewed. Right, the plane of the spectral parameter z below the essential line: a long shaded rectangle from real part -24 to 24 and imaginary part -33/8 to 1/8, the region to which the energy identity confines every eigenvalue of angular degree 0 or 1. Its right half is outlined by a solid teal path, the certified half-contour, which starts at the bottom of the imaginary axis, runs right, up the right edge, where dots mark the ends of 20 validated discs, and back left along the top; the left half is dashed, its mirror image. A dashed gold line just above the real axis is the essential line, Im z = b(sigma - 1/2). On the imaginary axis three gold dots are labelled: phase, z = 0, rank 1; translation, z = -ib, rank 3; scaling, z = -2ib, rank 1. A label says 364 validated discs on the half-contour. Below, under the heading every angular degree accounted for: degree j >= 2, no eigenvalue anywhere below the line (energy identity, Proposition 4.3); degree 0, winding 2 on the rectangle, the zeros at 0 and -2ib (Proposition 8.1); degree 1, winding 1 for each of three harmonics, the zero at -ib. Footnotes: the spectral parameter z, the rectangle [-24, 24] + i[-33/8, 1/8] and 0.917 < b < 0.918; the vertical axis is stretched threefold; solid is the certified half-contour and dashed its mirror image; the dots are the ends of the 20 discs on the right edge, and the other 344 discs are too small to draw.';

// Thumbnail hero: the rectangle with its half-contour and the three symmetry eigenvalues with their ranks.
const thumbnailHero = () => {
  check();
  const x = (re) => 280 + 9 * re, y = (im) => 50 + 34 * (IM_TOP - im);
  let o = `<rect x="${f(x(-RE))}" y="${f(y(IM_TOP))}" width="${f(x(RE) - x(-RE))}" height="${f(y(IM_BOT) - y(IM_TOP))}" fill="${PROVED}" fill-opacity="0.12" stroke="${PROVED}" stroke-width="4"/>`;
  o += `<line x1="20" y1="${f(y(0) - 2)}" x2="540" y2="${f(y(0) - 2)}" stroke="${GOLD}" stroke-width="2" stroke-dasharray="6 5"/>`;
  for (const e of EIG) {
    o += `<circle cx="${f(x(0))}" cy="${f(y(e.im))}" r="10" fill="${GOLD}"/>`;
    o += `<text x="${f(x(0) + 20)}" y="${f(y(e.im) + 8)}" fill="${ink}" font-family="${SANS}" font-size="24" font-weight="bold">${e.rank.slice(5)}</text>`;
  }
  return `<div class="eq-label">CUBIC NLS · SELF-SIMILAR BLOWUP</div>
  <svg viewBox="0 0 560 240" style="width:100%;height:200px" aria-label="A long rectangle in the complex plane with three dots on the imaginary axis, labelled with the ranks 1, 3 and 1, below a dashed essential line.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">only phase, translation, scaling</div>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
