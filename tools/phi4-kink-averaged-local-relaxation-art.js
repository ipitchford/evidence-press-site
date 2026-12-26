'use strict';
// Banner for phi4-kink-averaged-local-relaxation.
// "This image helps the reader understand" what Theorem 1 measures and why the problem is hard: the kink h = tanh x
// drawn to scale with the observation window |z| < R_* d^{-2} for one sample size (d = 0.3, R_* = 1, radius 11.1,
// against a kink core of width about 2), and, below, the three special profiles of the linearized operator
// L = -d^2/dx^2 + 4 - 6 sech^2 x: the translation mode V = sech^2 x (eigenvalue 0, even), the internal mode
// Y = tanh x sech x (eigenvalue 3, frequency sqrt 3, odd) and the threshold resonance R = 1 - (3/2) sech^2 x
// (L R = 4 R, bounded and not in L^2, even). Odd symmetry removes V and R; perturbations of either parity keep them.
// No solution is drawn: the theorem is about time averages, and no simulated data appear.
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), with the
// module structure, text helpers and column checks of the 24 Dec research modules.
// Source: paper/phi4-kink-averaged-relaxation.md, Section 1 (units, h = tanh x, V = h', the window radius R_* d^{-2},
// Theorem 1 and (1.1)), Section 2 (L = -d^2 + 4 - 6 sech^2 x, eigenvalues 0 and 3, threshold 4) and Section 5.3
// (Y = h sech x, R = 1 - 3V/2, L V = 0, L Y = 3Y, L R = 4R). check() verifies these facts numerically.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', GOLD = '#f0c674', ROSE = '#e8a0a8';
const colors = [PROVED, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const sech = (x) => 1 / Math.cosh(x);
const h = (x) => Math.tanh(x);
const V = (x) => sech(x) ** 2;
const Yf = (x) => Math.tanh(x) * sech(x);
const Rf = (x) => 1 - 1.5 * sech(x) ** 2;
const D = 0.3, RSTAR = 1, RAD = RSTAR / (D * D);    // window radius R_* d^{-2} = 11.1 at the sample size
const XMAX = 14;                                     // top panel: x in [-14, 14]

// top panel (kink and window), to scale in x
const TX0 = 604, TX1 = 1184, TYC = 104, TAMP = 34;
const TX = (x) => TX0 + (TX1 - TX0) * (x + XMAX) / (2 * XMAX);
const TY = (y) => TYC - TAMP * y;
const WIN_TOP = 58, WIN_BOT = 150;
// lower panel (modes), x in [-5, 5]
const MX0 = 604, MX1 = 884, MYC = 300, MAMP = 44, MXMAX = 5;
const MX = (x) => MX0 + (MX1 - MX0) * (x + MXMAX) / (2 * MXMAX);
const MY = (y) => MYC - MAMP * y;
const HEAD1 = 30, WINLAB = 168, AVG = 196, HEAD2 = 226, FOOT = [352, 366, 380, 394];

function check() {
  // operator facts of Sections 2 and 5.3, by central differences: L V = 0, L Y = 3 Y, L R = 4 R
  const L = (g, x, e = 1e-3) => -(g(x + e) - 2 * g(x) + g(x - e)) / (e * e) + (4 - 6 * V(x)) * g(x);
  for (const x of [-2.3, -0.7, 0.4, 1.9]) {
    if (Math.abs(L(V, x)) > 1e-5) throw new Error('L V = 0');
    if (Math.abs(L(Yf, x) - 3 * Yf(x)) > 1e-5) throw new Error('L Y = 3Y');
    if (Math.abs(L(Rf, x) - 4 * Rf(x)) > 1e-5) throw new Error('L R = 4R');
    if (Math.abs(V(x) - (h(x + 1e-6) - h(x - 1e-6)) / 2e-6) > 1e-6) throw new Error('V = h\'');
    // parities: V and R even, Y odd
    if (Math.abs(V(-x) - V(x)) > 1e-15 || Math.abs(Rf(-x) - Rf(x)) > 1e-15 || Math.abs(Yf(-x) + Yf(x)) > 1e-15) throw new Error('parity');
  }
  if (!(Math.abs(Rf(30) - 1) < 1e-12)) throw new Error('R bounded, tends to 1 (not in L^2)');
  if (Math.abs(RAD - 1 / 0.09) > 1e-12 || !(RAD < XMAX - 1)) throw new Error('window radius');
  if (Math.abs(h(XMAX) - 1) > 1e-10 || Math.abs(h(-XMAX) + 1) > 1e-10) throw new Error('vacua');
  // layout rows
  if (!(WIN_TOP > HEAD1 + 6 && WIN_BOT < WINLAB - 12 && AVG < HEAD2 - 12 && MY(1) > HEAD2 + 8 && MY(-0.5) < FOOT[0] - 14)) throw new Error('rows');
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
  o += text(586, HEAD1, 'THE KINK h = tanh x AND THE WINDOW OF THEOREM 1, TO SCALE (d = 0.3, R* = 1)', 10.5, PROVED, 'start', 'bold', 'R');
  // window |x| < R_* d^{-2}
  const wx0 = TX(-RAD), wx1 = TX(RAD);
  o += `<rect x="${f(wx0)}" y="${WIN_TOP}" width="${f(wx1 - wx0)}" height="${WIN_BOT - WIN_TOP}" fill="${PROVED}" fill-opacity="0.10" stroke="${PROVED}" stroke-width="1.3" stroke-dasharray="5 4"/>`;
  // axes: the vacua and the centre line
  for (const v of [1, -1]) o += `<line x1="${TX0}" y1="${f(TY(v))}" x2="${TX1}" y2="${f(TY(v))}" stroke="${faint}" stroke-width="0.8" stroke-dasharray="2 4"/>`;
  o += `<line x1="${f(TX(0))}" y1="${WIN_TOP}" x2="${f(TX(0))}" y2="${WIN_BOT}" stroke="${faint}" stroke-width="0.8"/>`;
  o += `<path d="${curve(h, TX, TY, -XMAX, XMAX, 400)}" fill="none" stroke="${ink}" stroke-width="2.6"/>`;
  o += text(TX1, f(TY(1) - 6), 'φ = +1', 10.5, dim, 'end', 'normal', 'P');
  o += text(TX0, f(TY(-1) + 15), 'φ = −1', 10.5, dim, 'start', 'normal', 'P');
  // core bracket |x| < 1 and the window label
  o += `<path d="M ${f(TX(-1))} ${WIN_BOT - 9} L ${f(TX(-1))} ${WIN_BOT - 4} L ${f(TX(1))} ${WIN_BOT - 4} L ${f(TX(1))} ${WIN_BOT - 9}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>`;
  o += text(f(TX(1) + 6), WIN_BOT - 2, 'kink core |x| &lt; 1', 10.5, GOLD, 'start', 'bold', 'P');
  o += formula(f((wx0 + wx1) / 2), WINLAB, ['window |z| &lt; R* d', ['−2', '^'], ' about the moving centre: radius 11.1 here, against a core of width about 2'], 11, PROVED, 'P', 'middle', 'bold');
  o += formula(586, AVG, ['Theorem 1:  mean over [t*, t* + T] of ℰ(t) / d', ['2', '^'], '  →  0   (T → ∞ first, then d → 0), uniformly'], 11.5, ink, 'R');
  o += text(586, HEAD2, 'SPECIAL PROFILES OF THE LINEARIZED OPERATOR  L = −∂² + 4 − 6 sech² x  (§§2, 5.3)', 10.5, PROVED, 'start', 'bold', 'R');
  // modes panel
  o += `<line x1="${MX0}" y1="${MYC}" x2="${MX1}" y2="${MYC}" stroke="${faint}" stroke-width="0.8"/>`;
  o += `<line x1="${f(MX(0))}" y1="${f(MY(1.05))}" x2="${f(MX(0))}" y2="${f(MY(-0.55))}" stroke="${faint}" stroke-width="0.8"/>`;
  o += `<path d="${curve(V, MX, MY, -MXMAX, MXMAX)}" fill="none" stroke="${GOLD}" stroke-width="2.2"/>`;
  o += `<path d="${curve(Yf, MX, MY, -MXMAX, MXMAX)}" fill="none" stroke="${PROVED}" stroke-width="2.2"/>`;
  o += `<path d="${curve(Rf, MX, MY, -MXMAX, MXMAX)}" fill="none" stroke="${ROSE}" stroke-width="2.2"/>`;
  const LX = 906, LY = [252, 274, 296];
  const key = (y, c) => `<line x1="${LX}" y1="${y - 4}" x2="${LX + 22}" y2="${y - 4}" stroke="${c}" stroke-width="2.4"/>`;
  o += key(LY[0], GOLD) + text(LX + 30, LY[0], 'V: translation, L V = 0 (even)', 11, dim, 'start', 'normal', 'P');
  o += key(LY[1], PROVED) + text(LX + 30, LY[1], 'Y: internal mode, L Y = 3Y (odd)', 11, dim, 'start', 'normal', 'P');
  o += key(LY[2], ROSE) + text(LX + 30, LY[2], 'R: threshold resonance, L R = 4R (even)', 11, dim, 'start', 'normal', 'P');
  o += text(LX, 320, 'odd symmetry removes V and R;', 10.5, GOLD, 'start', 'bold', 'P');
  o += text(LX, 334, 'data of either parity keep them', 10.5, GOLD, 'start', 'bold', 'P');
  const FN = [
    ['Units: both coordinates divided by √2. V = sech² x, Y = tanh x sech x, R = 1 − (3/2) sech² x.'],
    ['L has eigenvalues 0 and 3; R is bounded and not in L²: a resonance at the threshold 4. ℰ(t): squared local'],
    ['energy distance on the window to the kink moving at the measured speed. On the scale d', ['−2', '^'], ' a cubic'],
    ['Schrödinger limit appears. Schematic of the definitions; no solution is plotted.']];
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
  for (const b of right) if (b.x1 > MX0 && b.x0 < MX1 && b.y1 > MY(1.05) && b.y0 < MY(-0.55)) throw new Error('label inside the modes panel: ' + b.s);
}

function render() {
  let s = '';
  s += text(40, 64, 'The φ⁴ kink settles, on average,', 27, ink, 'start', 'bold');
  s += text(40, 98, 'after kicks of either parity', 27, ink, 'start', 'bold');
  s += text(40, 128, 'uniform time-averaged local relaxation, proved', 16, PROVED);
  const body = ['Disturb the kink by a small d in the energy norm, odd or even.',
    'On a window of radius R* d⁻² around its centre, the long-time',
    'mean of its squared local distance from the moving kink is',
    'o(d²) as d → 0, uniformly in the kick and the starting time.',
    'Odd kicks were settled by Kowalczyk, Martel and Muñoz (2017).'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  const caveat = ['A time average, with the long-time limit taken first. Not asymptotic',
    'stability: no pointwise convergence and no limiting speed, so PC-90524',
    'remains open. Analytic proof; exact identities machine-checked;',
    'AI-assisted adversarial review; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 332 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the one-dimensional phi^4 kink. Headline: The phi^4 kink settles, on average, after kicks of either parity. Below it: uniform time-averaged local relaxation, proved. Text: disturb the kink by a small amount d in the energy norm, odd or even; on a window of radius R* d^-2 around its centre, the long-time mean of its squared local distance from the moving kink is o(d^2) as d tends to 0, uniformly in the kick and the starting time; odd kicks were settled by Kowalczyk, Martel and Munoz (2017). A note says that this is a time average with the long-time limit taken first, that it is not asymptotic stability, with no pointwise convergence and no limiting speed, so the question PC-90524 remains open, and that the proof is analytic, its exact identities machine-checked, checked by AI-assisted adversarial review and not peer reviewed. Right, under the heading the kink h = tanh x and the window of Theorem 1, to scale (d = 0.3, R* = 1): the kink profile rises from the vacuum phi = -1 on the left to phi = +1 on the right across a narrow core, marked with a gold bracket labelled kink core |x| < 1; a pale teal dashed rectangle covers x from -11.1 to 11.1, labelled window |z| < R* d^-2 about the moving centre: radius 11.1 here, against a core of width about 2. A line below states Theorem 1: the mean over [t*, t* + T] of E(t)/d^2 tends to 0, with T to infinity first and then d to 0, uniformly. Lower right, under the heading special profiles of the linearized operator L = -d^2/dx^2 + 4 - 6 sech^2 x, three curves on x from -5 to 5: V = sech^2 x, the translation mode with L V = 0, even, in gold; Y = tanh x sech x, the internal mode with L Y = 3Y, odd, in teal; and R = 1 - (3/2) sech^2 x, the threshold resonance with L R = 4R, even, in rose, which dips to -1/2 at the centre and tends to 1 far away. A gold note reads: odd symmetry removes V and R; data of either parity keep them. Footnotes: units with both coordinates divided by sqrt 2; R is bounded and not in L^2, so L has eigenvalues 0 and 3 and a resonance at the threshold 4; E(t) is the squared local energy distance on the window between the solution and the kink moving at the measured speed; the radius d^-2 is the scale on which a cubic Schrodinger limit appears; schematic of the definitions, no solution is plotted.';

// Thumbnail hero: the kink with the wide shaded window, and the three mode profiles small below.
const thumbnailHero = () => {
  check();
  const x = (t) => 280 + 19 * t, y = (v) => 96 - 46 * v;
  let o = `<rect x="${f(x(-RAD))}" y="26" width="${f(x(RAD) - x(-RAD))}" height="140" fill="${PROVED}" fill-opacity="0.14" stroke="${PROVED}" stroke-width="2.5" stroke-dasharray="9 6"/>`;
  o += `<path d="${curve(h, x, y, -XMAX, XMAX, 300)}" fill="none" stroke="${ink}" stroke-width="4"/>`;
  const mx = (t) => 280 + 26 * t, my = (v) => 250 - 34 * v;
  o += `<path d="${curve(V, mx, my, -5, 5)}" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
  o += `<path d="${curve(Yf, mx, my, -5, 5)}" fill="none" stroke="${PROVED}" stroke-width="3"/>`;
  o += `<path d="${curve(Rf, mx, my, -5, 5)}" fill="none" stroke="${ROSE}" stroke-width="3"/>`;
  o += `<text x="${f(x(RAD))}" y="192" fill="${PROVED}" font-family="${SANS}" font-size="22" font-weight="bold" text-anchor="end">window radius R* d⁻²</text>`;
  return `<div class="eq-label">φ⁴ KINK · AVERAGED LOCAL RELAXATION</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="The kink profile tanh x with a wide shaded observation window of radius R* d^-2 about its centre, and below it the translation mode, the internal mode and the threshold resonance of the linearized operator.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">either parity, on average</div>
  <div class="note">time-averaged · not asymptotic stability · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
