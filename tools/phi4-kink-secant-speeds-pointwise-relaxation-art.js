'use strict';
// Banner for phi4-kink-secant-speeds-pointwise-relaxation.
// "This image helps the reader understand" what the two theorems say. Upper right, a schematic of Theorem 1 (no
// solution is drawn): the kink centre y(t) stays within a band about the ray y = c+ t whose width is o(t), the secant
// over [s, s + H] has slope v_y([s, s + H]) close to c+, and the ordered disjoint intervals I1 < J1 < I2 < J2 < ...
// of the alternation count, with n <= C d^2 / eta. Lower right, to scale at the sample size d = 0.3, the kink
// h = tanh x with the two observation windows: Theorem 2 controls single late times on radius B d^(-1/96)
// (3.04 for B = 3), while the companion release controls time averages on the much larger radius R* d^(-2)
// (11.1 for R* = 1). Neither conclusion subsumes the other (Section 1 of the paper).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), with the
// module structure, text helpers and column checks of the companion module phi4-kink-averaged-local-relaxation-art.js.
// Source: paper/phi4-kink-secant-speeds.md, Section 1 (units, h = tanh x, B_d, v_y, E_K, Theorem 1 (1)-(2),
// Theorem 2 (3)-(4) with radius B d^(-1/96) and bound d^(2+1/48), the companion's radius R* d^(-2), Quantifiers),
// and Section 5 (y(t) = c t + o(t)). check() verifies the numbers drawn.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', GOLD = '#f0c674', ROSE = '#e8a0a8';
const colors = [PROVED, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const h = (x) => Math.tanh(x);
const D = 0.3, B = 3, RSTAR = 1;
const R_THIS = B * D ** (-1 / 96);       // Theorem 2 window radius B d^(-1/96) = 3.04 at the sample size
const R_COMP = RSTAR / (D * D);          // companion window radius R* d^(-2) = 11.1
const XMAX = 14;

// upper panel: schematic spacetime picture, t to the right, y upward
const SX0 = 610, SX1 = 1180, SY0 = 150;  // origin of the ray at (SX0, SY0)
const SLOPE = 0.11;                      // drawn slope of the ray (schematic)
const RAY = (px) => SY0 - SLOPE * (px - SX0);
const BAND = (px) => 3 + 2.2 * Math.pow(Math.max(px - SX0, 0), 0.5) / 3; // half-width, growing sublinearly
const TAXIS = 168;                       // time axis with the intervals
const HEAD1 = 30, SEC = 196, HEAD2 = 226;
// lower panel: kink and windows, to scale in x
const KX0 = 604, KX1 = 1184, KYC = 286, KAMP = 24;
const KX = (x) => KX0 + (KX1 - KX0) * (x + XMAX) / (2 * XMAX);
const KY = (y) => KYC - KAMP * y;
const WTOP = 248, WBOT = 324, LAB1 = 340, FOOT = [366, 380, 394];

function check() {
  // window radii of Theorem 2 and of the companion at the sample size
  if (Math.abs(R_THIS - 3 * Math.pow(0.3, -1 / 96)) > 1e-12 || Math.abs(R_THIS - 3.0377) > 5e-4) throw new Error('Theorem 2 radius');
  if (Math.abs(R_COMP - 1 / 0.09) > 1e-12) throw new Error('companion radius');
  if (!(R_THIS < R_COMP && R_COMP < XMAX - 1)) throw new Error('window order');
  // exponents of Theorem 2: d^(2+1/48) = (d^(1+1/96))^2
  if (Math.abs(2 + 1 / 48 - 2 * (1 + 1 / 96)) > 1e-15) throw new Error('exponent');
  if (Math.abs(h(XMAX) - 1) > 1e-10 || Math.abs(h(-XMAX) + 1) > 1e-10) throw new Error('vacua');
  // the band is sublinear: its half-width divided by elapsed time decreases
  if (!(BAND(SX0 + 400) / 400 < BAND(SX0 + 100) / 100)) throw new Error('band not sublinear');
  // layout rows
  if (!(RAY(SX1) - BAND(SX1) > HEAD1 + 8 && SY0 + BAND(SX0) < TAXIS - 4 && SEC < HEAD2 - 12 && WTOP > HEAD2 + 8 && LAB1 < FOOT[0] - 12)) throw new Error('rows');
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
const curve = (g, X, Yy, a, b, n = 240) => {
  const p = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; p.push(`${f(X(x))} ${f(Yy(g(x)))}`); }
  return 'M ' + p.join(' L ');
};

function diagram() {
  let o = '';
  o += text(586, HEAD1, 'THEOREM 1: LONG SECANT SPEEDS, SCHEMATIC (t to the right, kink centre y upward)', 10.5, PROVED, 'start', 'bold', 'R');
  // band about the ray, of width o(t)
  const up = [], lo = [];
  for (let i = 0; i <= 60; i++) { const px = SX0 + (SX1 - SX0) * i / 60; up.push(`${f(px)} ${f(RAY(px) - BAND(px))}`); lo.push(`${f(px)} ${f(RAY(px) + BAND(px))}`); }
  o += `<path d="M ${up.join(' L ')} L ${lo.reverse().join(' L ')} Z" fill="${PROVED}" fill-opacity="0.12" stroke="none"/>`;
  o += `<line x1="${SX0}" y1="${SY0}" x2="${SX1}" y2="${f(RAY(SX1))}" stroke="${PROVED}" stroke-width="1.6" stroke-dasharray="6 4"/>`;
  o += formula(1000, f(RAY(1000) - BAND(1000) - 8), ['ray y = c', ['+'], 't; band of width o(t)'], 10.5, PROVED, 'P', 'start', 'bold');
  // a secant over [s, s + H]: endpoints inside the band, slope close to c+
  const s0 = 700, s1 = 900, e0 = RAY(s0) + 0.5 * BAND(s0), e1 = RAY(s1) - 0.6 * BAND(s1);
  o += `<line x1="${s0}" y1="${f(e0)}" x2="${s1}" y2="${f(e1)}" stroke="${GOLD}" stroke-width="2.4"/>`;
  for (const [px, py] of [[s0, e0], [s1, e1]]) o += `<circle cx="${px}" cy="${f(py)}" r="3.2" fill="${GOLD}"/>`;
  o += formula(610, 96, ['secant slope v', ['y'], '([s, s + H]) → c', ['+'], ' as H → ∞, uniformly in s ≥ 0'], 10.5, GOLD, 'P', 'start', 'bold');
  // time axis with ordered disjoint intervals I1 < J1 < I2 < J2 < ...
  o += `<line x1="${SX0}" y1="${TAXIS}" x2="${SX1}" y2="${TAXIS}" stroke="${faint}" stroke-width="0.8"/>`;
  const iv = [[620, 690, 'I₁'], [712, 790, 'J₁'], [830, 900, 'I₂'], [930, 1010, 'J₂']];
  for (const [a, b, lab] of iv) {
    o += `<line x1="${a}" y1="${TAXIS}" x2="${b}" y2="${TAXIS}" stroke="${lab[0] === 'I' ? dim : ROSE}" stroke-width="4"/>`;
    o += text(f((a + b) / 2), TAXIS + 14, lab, 10.5, lab[0] === 'I' ? dim : ROSE, 'middle', 'bold', 'P');
  }
  o += text(1030, TAXIS + 4, '…', 12, dim, 'start', 'normal', 'P');
  o += formula(1052, TAXIS + 4, ['|v', ['y'], '(J', ['i'], ') − v', ['y'], '(I', ['i'], ')| ≥ η'], 10.5, ROSE, 'P');
  o += formula(586, SEC, ['Lengths ≥ Cη', ['−3', '^'], ':  at most  n ≤ C d', ['2', '^'], '/η  such alternations;  |c', ['±'], '| ≤ C d'], 11.5, ink, 'R');
  o += formula(586, HEAD2, ['THEOREM 2 AND THE COMPANION, WINDOWS TO SCALE (d = 0.3, B = 3, R* = 1)'], 10.5, PROVED, 'R', 'start', 'bold');
  // lower panel: the companion's averaged window and this paper's pointwise window
  const c0 = KX(-R_COMP), c1 = KX(R_COMP), t0 = KX(-R_THIS), t1 = KX(R_THIS);
  o += `<rect x="${f(c0)}" y="${WTOP}" width="${f(c1 - c0)}" height="${WBOT - WTOP}" fill="${GOLD}" fill-opacity="0.06" stroke="${GOLD}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  o += `<rect x="${f(t0)}" y="${WTOP + 6}" width="${f(t1 - t0)}" height="${WBOT - WTOP - 12}" fill="${PROVED}" fill-opacity="0.16" stroke="${PROVED}" stroke-width="1.6"/>`;
  for (const v of [1, -1]) o += `<line x1="${KX0}" y1="${f(KY(v))}" x2="${KX1}" y2="${f(KY(v))}" stroke="${faint}" stroke-width="0.8" stroke-dasharray="2 4"/>`;
  o += `<path d="${curve(h, KX, KY, -XMAX, XMAX, 400)}" fill="none" stroke="${ink}" stroke-width="2.4"/>`;
  o += text(KX1, f(KY(1) - 5), 'φ = +1', 10, dim, 'end', 'normal', 'P');
  o += text(KX0, f(KY(-1) + 13), 'φ = −1', 10, dim, 'start', 'normal', 'P');
  o += formula(f(t1 + 6), KYC + 2, ['this paper: single late times,'], 10.5, PROVED, 'P', 'start', 'bold');
  o += formula(f(t1 + 6), KYC + 17, ['radius B d', ['−1/96', '^'], ' = 3.04; bound C', ['B'], ' d', ['2+1/48', '^']], 10.5, PROVED, 'P', 'start', 'bold');
  o += formula(600, LAB1, ['companion: time averages on radius R* d', ['−2', '^'], ' = 11.1.  Neither conclusion subsumes the other.'], 10.5, GOLD, 'P', 'start', 'bold');
  const FN = [
    ['Units: both coordinates divided by √2; kink h = tanh x; d: size of the perturbation in H¹ × L²; y(t): kink centre;'],
    ['v', ['y'], ': mean speed of y over an interval. Upper panel: schematic of the definitions, no solution is plotted;'],
    ['the limit in Theorem 2 is taken for each solution separately.']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], P: [596, W - 8], F: [580, W - 8] };
  const box = (t) => {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x;
    return { s: t.s, x0, x1: x0 + wdt, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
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
  s += text(40, 64, 'The φ⁴ kink has a long-run speed', 27, ink, 'start', 'bold');
  s += text(40, 98, 'and settles at late times', 27, ink, 'start', 'bold');
  s += text(40, 128, 'secant speeds and pointwise local relaxation, proved', 16, PROVED);
  const body = ['Disturb the kink by a small d in the energy norm, odd or even.',
    'Its mean speed over long intervals tends to a limit c₊ and',
    'can change by η only about d²/η times. At late times, its',
    'squared local distance from the moving kink is o(d²).',
    'Odd kicks were settled by Kowalczyk, Martel and Muñoz (2017).'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  const caveat = ['Mean speeds, not the instantaneous speed; a late upper limit for',
    'each solution, not asymptotic stability, so PC-90524 remains open.',
    'Analytic proof; identities machine-checked; AI-assisted adversarial',
    'review; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 332 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the one-dimensional phi^4 kink. Headline: The phi^4 kink has a long-run speed and settles at late times. Below it: secant speeds and pointwise local relaxation, proved. Text: disturb the kink by a small amount d in the energy norm, odd or even; its mean speed over long intervals tends to a limit c+ and can change by eta only about d^2/eta times; at late times, its squared local distance from the moving kink is o(d^2); odd kicks were settled by Kowalczyk, Martel and Munoz (2017). A note says that these are mean speeds, not the instantaneous speed, and a late upper limit for each solution, not asymptotic stability, so the question PC-90524 remains open, and that the proof is analytic, its identities machine-checked, checked by AI-assisted adversarial review and not peer reviewed. Upper right, a schematic of Theorem 1 with time to the right and the kink centre y upward: a dashed teal ray y = c+ t inside a shaded band whose width grows more slowly than t, labelled ray y = c+ t, band of width o(t); a gold chord between two points in the band, labelled secant slope v_y([s, s + H]) tends to c+ as H tends to infinity, uniformly in s >= 0; on the time axis below, ordered disjoint intervals I1, J1, I2, J2 and so on, with the condition that the mean speeds on J_i and I_i differ by at least eta; a line states that for lengths at least C eta^-3 there are at most n <= C d^2/eta such alternations, and |c+-| <= C d. Lower right, to scale at d = 0.3, B = 3 and R* = 1: the kink profile tanh x rising from the vacuum phi = -1 to phi = +1, with a solid teal window of radius B d^(-1/96) = 3.04 labelled this paper: single late times, bound C_B d^(2+1/48), inside a much wider dashed gold window of radius R* d^-2 = 11.1 labelled companion: time averages; neither conclusion subsumes the other. Footnotes: units with both coordinates divided by sqrt 2, kink tanh x, d the size of the perturbation, y(t) the kink centre, v_y its mean speed over an interval; the upper panel is a schematic of the definitions and no solution is plotted; the limit in Theorem 2 is taken for each solution separately.';

// Thumbnail hero: the ray with its band and a secant, and the two windows small below.
const thumbnailHero = () => {
  check();
  const ray = (x) => 150 - 0.2 * (x - 40);
  const band = (x) => 4 + 1.6 * Math.sqrt(Math.max(x - 40, 0));
  const up = [], lo = [];
  for (let i = 0; i <= 40; i++) { const x = 40 + 480 * i / 40; up.push(`${f(x)} ${f(ray(x) - band(x))}`); lo.push(`${f(x)} ${f(ray(x) + band(x))}`); }
  let o = `<path d="M ${up.join(' L ')} L ${lo.reverse().join(' L ')} Z" fill="${PROVED}" fill-opacity="0.16"/>`;
  o += `<line x1="40" y1="150" x2="520" y2="${f(ray(520))}" stroke="${PROVED}" stroke-width="3" stroke-dasharray="10 6"/>`;
  o += `<line x1="160" y1="${f(ray(160) + 6)}" x2="400" y2="${f(ray(400) - 8)}" stroke="${GOLD}" stroke-width="5"/>`;
  const x = (t) => 280 + 18 * t, y = (v) => 240 - 22 * v;
  o += `<rect x="${f(x(-R_COMP))}" y="205" width="${f(x(R_COMP) - x(-R_COMP))}" height="70" fill="${GOLD}" fill-opacity="0.08" stroke="${GOLD}" stroke-width="2" stroke-dasharray="8 6"/>`;
  o += `<rect x="${f(x(-R_THIS))}" y="211" width="${f(x(R_THIS) - x(-R_THIS))}" height="58" fill="${PROVED}" fill-opacity="0.2" stroke="${PROVED}" stroke-width="2.5"/>`;
  o += `<path d="${curve(h, x, y, -XMAX, XMAX, 300)}" fill="none" stroke="${ink}" stroke-width="4"/>`;
  return `<div class="eq-label">φ⁴ KINK · SECANT SPEEDS · LATE TIMES</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="A ray with a band of sublinear width and a secant of nearly the same slope, for the long secant speed of the kink; below, the kink profile tanh x with a small solid window for single late times inside a wider dashed window for time averages.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">a long-run speed, either parity</div>
  <div class="note">mean speeds · late upper limit · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
