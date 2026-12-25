'use strict';
// Banner for plane-poiseuille-subcritical-bifurcation.
// "This image helps the reader understand" what was certified: the laminar flow U = 1 - y^2 in the channel, with a
// faint travelling wave drawn to scale (one wavelength 2 pi / alpha_c); the nose of the neutral curve in the (R, alpha)
// plane, drawn from R_c and R_*'' (schematic away from the nose), with a magnifier on the certified wavenumber interval
// [a, b] of width 3.5e-512; and an inset of the branch of small waves R = R_c - 1.76e7 s^2, which lies to the left of
// R_c (subcritical).
// Layout: house banner layout (two-line headline, plain statement and caveat on the left; labelled diagram on the
// right), with the module structure, text helpers and column checks of the 24-25 Dec research banners
// (kelvin-stuart-islands-coalescence-art.js). Colours: pale sky blue for the water, its velocity profile and the
// travelling wave; warm amber for the neutral curve, the certified interval and the branch of small waves; grey for
// frames and footnotes.
// Source: paper/poiseuille-subcritical.tex. Section 1 (setting, U = 1 - y^2, Table 1); Theorems A-C (R2 = -Re Lambda /
// Re sigma_R, eigenvalue 2 Re Lambda s^2); Theorem D (alpha0 = 10205474/10^7, R_*, c_*); Theorem E and Table 3
// (alpha_c, R_c, R_*'' on [a, b], the interval width 3.5e-512, Re sigma_R, Lambda_PG, R2_PG at the local minimum);
// Section 10.4 (alpha = 1, 21/20).
// check() verifies the numbers behind every element drawn.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const SKY = '#a9d8f5', AMBER = '#f2b45a';
const colors = [SKY, AMBER, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const PI = Math.PI;

// Certified values (Theorem E, Table 3; Theorem D for c_* at alpha0). Decimals as printed in the paper.
const ALPHA_C = 1.02054744928533350624946400664;     // Theorem E(iv), Table 3
const RC_TEXT = '5772.22181620969823713375856640';    // Theorem E(iv), Table 3 (R_c to 30 decimals)
const R_C = Number(RC_TEXT);
const RPP = 221947.998033406055341764288506;          // R_*'' on [a, b] (Theorem E(iii), Table 3)
const RE_LPG = 29.6878206132076001987648820180;       // Re Lambda_PG at the minimum (Table 3)
const RE_SR = 1.68250623075713396257485251227e-6;     // Re sigma_R at the minimum (Table 3: 10^6 Re sigma_R)
const R2_PG = -17644998.91322718742739170;           // R2_PG at the minimum (Theorem E(v), Table 3)
const TWO_RE_LPG = 59.3756412264152003975297640360;   // 2 Re Lambda_PG (Table 3)
const OMEGA_C = -0.269424792442301389908322110091;    // omega = Im sigma at the minimum (Table 3)
const C_C = 0.264000260478798443339340265062;         // c = -omega/alpha at the minimum (Table 3)
const WIDTH_TEXT = '3.5·10⁻⁵¹²';                      // width of [a, b] (Section 1, Theorem E, Table 1)
const R2_TEXT = '1.76·10⁷';                           // |R2_PG| rounded to three digits
const LAMBDA_HW = 2 * PI / ALPHA_C;                    // one wavelength in channel half-widths (6.1566...)

// Panel (i): the channel, to scale in x and y. Walls at y = +-1, HW pixels per half-width.
const CX0 = 596, CX1 = 836, CY = 140, HW = 36;
const cy = (y) => CY - HW * y;
const AX0 = 604, AU = 190;                            // arrows start at x = AX0; U = 1 is AU pixels long
const PROFILE = [-0.8, -0.4, 0, 0.4, 0.8];
const WAVE_AMP = 0.18, WAVE_LINES = [-0.5, 0, 0.5];   // faint streamlines of a sinuous (even-streamfunction) wave
const wave = (x, y0) => y0 + WAVE_AMP * Math.cos(ALPHA_C * (x - AX0) / HW) * (1 - y0 * y0) ** 2;

// Panel (ii): the nose of the neutral curve, R horizontal and alpha vertical. Near the nose
// R_*(alpha) = R_c + (1/2) R_*'' (alpha - alpha_c)^2 (exact at second order; schematic away from the nose).
const NX = 904, NY = 134, SA = 360, SR = 0.0622;      // nose position; pixels per unit alpha, per unit R
const DA_MAX = 0.19;                                  // drawn for |alpha - alpha_c| <= 0.19
const AXX = 868, AXY = 208;                           // the alpha axis (x = AXX) and the R axis (y = AXY)
const nose = (da) => [NX + SR * 0.5 * RPP * da * da, NY - SA * da];
const ZX = 1000, ZY = 134, ZR = 30, MR = 6;           // magnifier: zoom circle and the small circle at the nose

// Inset: the branch of small waves, R horizontal and s^2 vertical (schematic scale in s^2).
const IX0 = 872, IX1 = 1188, IY0 = 246, IY1 = 384;
const IRC = 1110, IAX = 356;                          // R_c tick and the axis s = 0 (the laminar flow)
const ITOP = [904, 272];                              // upper end of the drawn branch
const FOOT = [236, 251, 266, 281, 296, 311, 326, 341, 356];

function check() {
  const near = (a, b, tol, what) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)))) throw new Error(`check failed: ${what}: ${a} vs ${b}`); };
  // Theorems A-C: R2 = -Re Lambda / Re sigma_R, and the growth coefficient 2 Re Lambda, from the printed decimals
  near(-RE_LPG / RE_SR, R2_PG, 1e-12, 'R2 = -Re Lambda / Re sigma_R');
  near(2 * RE_LPG, TWO_RE_LPG, 1e-14, '2 Re Lambda');
  if (!(RE_LPG > 0 && RE_SR > 0 && R2_PG < 0)) throw new Error('check failed: signs (subcritical needs Re Lambda > 0 and Re sigma_R > 0)');
  near(-OMEGA_C / ALPHA_C, C_C, 1e-14, 'c = -omega / alpha');
  // rounded labels
  if ((-R2_PG / 1e7).toFixed(2) !== '1.76' || R2_TEXT !== '1.76·10⁷') throw new Error('check failed: R2 label');
  if (Math.round(RPP) !== 221948) throw new Error('check failed: R_*\'\' ~ 221948');
  if (!RC_TEXT.startsWith('5772.2218') || R_C <= 5772.2218 || R_C >= 5772.2219) throw new Error('check failed: R_c label');
  if (WIDTH_TEXT !== '3.5·10⁻⁵¹²') throw new Error('check failed: interval width label');
  near(LAMBDA_HW, 6.1566, 1e-4, 'one wavelength 2 pi / alpha_c in half-widths');
  // panel (i): arrows proportional to U = 1 - y^2; the wave stays inside the walls; the bracket is one wavelength
  for (const y of PROFILE) near(arrowLen(y) / AU, 1 - y * y, 1e-12, 'arrow length');
  for (const y0 of WAVE_LINES) for (let x = CX0; x <= CX1; x += 2) { const y = wave(x, y0); if (!(y > -0.95 && y < 0.95)) throw new Error('check failed: wave leaves the channel'); }
  if (!(AX0 + HW * LAMBDA_HW < CX1)) throw new Error('check failed: one wavelength fits in the channel');
  if (!(AX0 + AU < CX1 && CX1 < AXX - 20)) throw new Error('check failed: panel (i) columns');
  // panel (ii): the drawn curve has its leftmost point at the nose and the curvature R_*'' in data units
  let xmin = Infinity;
  for (let i = -40; i <= 40; i++) {
    const da = DA_MAX * i / 40, [x, y] = nose(da);
    xmin = Math.min(xmin, x);
    const R = R_C + (x - NX) / SR, A = ALPHA_C + (NY - y) / SA;
    near(R - R_C, 0.5 * RPP * (A - ALPHA_C) ** 2, 1e-9, 'neutral curve R_c + R_*\'\' (alpha - alpha_c)^2 / 2');
    if (!(x > AXX + 10 && x < W - 8 && y > 56 && y < AXY - 2)) throw new Error('check failed: neutral curve leaves panel (ii)');
  }
  if (xmin !== NX) throw new Error('check failed: the nose is the leftmost point');
  const [ex] = nose(DA_MAX);
  if (!(ex > ZX + ZR + 60)) throw new Error('check failed: the curve reaches past the magnifier');
  // the zoom circle lies inside the curve (to the right of it, in the unstable side near the nose) and in the panel
  for (let t = 0; t < 2 * PI; t += PI / 36) {
    const x = ZX + ZR * Math.cos(t), y = ZY + ZR * Math.sin(t), da = (NY - y) / SA;
    if (!(x > nose(da)[0] + 2)) throw new Error('check failed: zoom circle crosses the neutral curve');
  }
  // inset: the branch starts at R_c on the axis s = 0 and goes to smaller R as s^2 grows (R2 < 0)
  if (!(ITOP[0] < IRC && ITOP[1] < IAX && R2_PG < 0)) throw new Error('check failed: branch to the left of R_c');
  if (!(IX0 < ITOP[0] && IRC < IX1 && IY0 < ITOP[1] && IAX < IY1)) throw new Error('check failed: inset frame');
  // rows of the layout
  if (!(FOOT[FOOT.length - 1] < H - 30 && FOOT[0] > CY + HW + 50)) throw new Error('check failed: footnote rows');
  return true;
}
function arrowLen(y) { return AU * (1 - y * y); }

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
const arrow = (x0, y0, x1, y1, color, wdt, head = 5) => {
  const a = Math.atan2(y1 - y0, x1 - x0), h1 = a + 2.7, h2 = a - 2.7;
  return `<path d="M ${f(x0)} ${f(y0)} L ${f(x1)} ${f(y1)}" stroke="${color}" stroke-width="${wdt}" fill="none"/>` +
    `<path d="M ${f(x1)} ${f(y1)} L ${f(x1 + head * Math.cos(h1))} ${f(y1 + head * Math.sin(h1))} L ${f(x1 + head * Math.cos(h2))} ${f(y1 + head * Math.sin(h2))} Z" fill="${color}"/>`;
};

function channel() {
  let o = '';
  o += text((CX0 + CX1) / 2, 70, 'plane Poiseuille flow', 15, ink, 'middle', 'bold', 'R');
  o += formula(CX1, 94, ['U = 1 − y', ['2', '^']], 13, SKY, 'R', 'end');
  // water between the walls, then the walls
  o += `<rect x="${CX0}" y="${f(cy(1))}" width="${CX1 - CX0}" height="${2 * HW}" fill="${SKY}" fill-opacity="0.08"/>`;
  for (const y of [1, -1]) o += `<path d="M ${CX0} ${f(cy(y))} L ${CX1} ${f(cy(y))}" stroke="${faint}" stroke-width="3.5"/>`;
  // the faint travelling wave (streamlines displaced sinuously), to scale: wavelength 2 pi / alpha_c half-widths
  for (const y0 of WAVE_LINES) {
    const p = []; for (let x = CX0 + 2; x <= CX1 - 2; x += 2) p.push(`${f(x)} ${f(cy(wave(x, y0)))}`);
    o += `<path d="M ${p.join(' L ')}" fill="none" stroke="${SKY}" stroke-opacity="0.38" stroke-width="1.3"/>`;
  }
  // the velocity profile: arrows of length proportional to 1 - y^2, and the parabola through their tips
  o += `<path d="M ${AX0} ${f(cy(1))} L ${AX0} ${f(cy(-1))}" stroke="${SKY}" stroke-opacity="0.6" stroke-width="1"/>`;
  for (const y of PROFILE) o += arrow(AX0, cy(y), AX0 + arrowLen(y), cy(y), SKY, 1.6, 6);
  const par = []; for (let i = 0; i <= 40; i++) { const y = -1 + i / 20; par.push(`${f(AX0 + arrowLen(y))} ${f(cy(y))}`); }
  o += `<path d="M ${par.join(' L ')}" fill="none" stroke="${SKY}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  // one wavelength, to scale
  const bx1 = AX0 + HW * LAMBDA_HW, by = cy(-1) + 12;
  o += `<path d="M ${AX0} ${f(by - 4)} L ${AX0} ${f(by)} L ${f(bx1)} ${f(by)} L ${f(bx1)} ${f(by - 4)}" fill="none" stroke="${faint}" stroke-width="1.2"/>`;
  o += formula((AX0 + bx1) / 2, by + 15, ['one wavelength 2π/α', ['c'], ' (to scale)'], 11, faint, 'R', 'middle');
  return o;
}

function noseCurve() {
  let o = '';
  // axes
  o += arrow(AXX, AXY, W - 14, AXY, faint, 1.2, 6) + arrow(AXX, AXY, AXX, 58, faint, 1.2, 6);
  o += text(W - 10, AXY + 4, 'R', 13, faint, 'end', 'normal', 'R');
  o += text(AXX + 8, 64, 'α', 14, faint, 'start', 'normal', 'R');
  // the neutral curve near its nose
  const p = []; for (let i = -60; i <= 60; i++) { const [x, y] = nose(DA_MAX * i / 60); p.push(`${f(x)} ${f(y)}`); }
  o += `<path d="M ${p.join(' L ')}" fill="none" stroke="${AMBER}" stroke-width="2.6"/>`;
  o += text(1060, 62, 'neutral curve', 13, AMBER, 'middle', 'bold', 'R');
  o += text(1030, AXY + 18, 'schematic away from the nose', 11, faint, 'middle', 'normal', 'R');
  o += formula(NX, AXY + 18, ['R', ['c']], 12, ink, 'R', 'middle');
  o += `<path d="M ${NX} ${AXY - 4} L ${NX} ${AXY + 4}" stroke="${faint}" stroke-width="1.2"/>`;
  // the magnifier: a small circle at the nose and the zoom circle, joined by the two outer tangents
  const d = ZX - NX, s = (ZR - MR) / d, c = Math.sqrt(1 - s * s);
  for (const sg of [1, -1]) {
    const nxv = -s, nyv = sg * c; // unit normal of the tangent line
    o += `<path d="M ${f(NX + MR * nxv)} ${f(NY + MR * nyv)} L ${f(ZX + ZR * nxv)} ${f(ZY + ZR * nyv)}" stroke="${ink}" stroke-opacity="0.55" stroke-width="1"/>`;
  }
  o += `<circle cx="${NX}" cy="${NY}" r="${MR}" fill="none" stroke="${ink}" stroke-width="1.2"/>`;
  o += `<circle cx="${ZX}" cy="${ZY}" r="${ZR}" fill="#0b1015" fill-opacity="0.55" stroke="${ink}" stroke-width="1.4"/>`;
  // inside: at this magnification the curve is a vertical line; the certified interval [a, b] on it, with the minimum
  o += `<path d="M ${ZX} ${ZY - ZR + 3} L ${ZX} ${ZY + ZR - 3}" stroke="${AMBER}" stroke-opacity="0.6" stroke-width="1.4"/>`;
  o += `<path d="M ${ZX} ${ZY - 13} L ${ZX} ${ZY + 13}" stroke="${AMBER}" stroke-width="4"/>`;
  for (const y of [ZY - 13, ZY + 13]) o += `<path d="M ${ZX - 6} ${y} L ${ZX + 6} ${y}" stroke="${AMBER}" stroke-width="1.6"/>`;
  o += `<circle cx="${ZX}" cy="${ZY}" r="3.2" fill="${ink}"/>`;
  o += text(ZX + 9, ZY - 10, 'b', 11, ink, 'start', 'normal', 'Z');
  o += text(ZX + 9, ZY + 19, 'a', 11, ink, 'start', 'normal', 'Z');
  o += `<circle cx="${NX}" cy="${NY}" r="2.6" fill="${ink}"/>`;
  o += text(ZX + ZR + 8, ZY - 3, 'interval width', 12, ink, 'start', 'normal', 'R');
  o += text(ZX + ZR + 8, ZY + 13, WIDTH_TEXT, 12, ink, 'start', 'bold', 'R');
  return o;
}

function inset() {
  let o = '';
  o += `<rect x="${IX0}" y="${IY0}" width="${IX1 - IX0}" height="${IY1 - IY0}" rx="6" fill="#0b1015" fill-opacity="0.25" stroke="${faint}" stroke-opacity="0.6" stroke-width="1"/>`;
  o += text(IX0 + 8, IY0 + 14, 'at the local minimum (fixed pressure gradient)', 11, faint, 'start', 'normal', 'I');
  o += arrow(IX0 + 8, IAX, IX1 - 18, IAX, faint, 1.2, 5);
  o += text(IX1 - 12, IAX + 4, 'R', 12, faint, 'start', 'normal', 'I');
  o += arrow(IRC, IAX, IRC, IY0 + 26, faint, 1, 5);
  o += formula(IRC + 6, IY0 + 34, ['s', ['2', '^']], 12, faint, 'I');
  // the branch of small waves: R = R_c + R2 s^2, R2 < 0, from R_c on the axis s = 0 up and to the left
  o += `<path d="M ${IRC} ${IAX} L ${ITOP[0]} ${ITOP[1]}" stroke="${AMBER}" stroke-width="3"/>`;
  o += `<circle cx="${IRC}" cy="${IAX}" r="4" fill="${ink}"/>`;
  o += text(980, 292, 'small waves', 13, AMBER, 'start', 'bold', 'I');
  o += formula(IX0 + 26, 344, ['R = R', ['c'], ' − ' + R2_TEXT + ' s', ['2', '^']], 12, AMBER, 'I');
  o += formula(IRC, 375, ['R', ['c'], ' = 5772.2218…'], 12, ink, 'I', 'middle');
  o += text(IX0 + 26, 375, 'laminar flow, s = 0', 11, faint, 'start', 'normal', 'I');
  return o;
}

function footnotes() {
  let o = '';
  const x = 592, sz = 11;
  const lines = [
    ['R(s) = R', ['*'], ' + R', ['2'], 's', ['2', '^'], ' + O(s', ['4', '^'], '), where'],
    ['R', ['2'], ' = −Re Λ / Re σ', ['R'], '. Certified: Re σ', ['R'], ' &gt; 0'],
    ['and Re Λ &gt; 0, so R', ['2'], ' &lt; 0 (subcritical), and'],
    ['each small wave is spectrally unstable.'],
    ['α', ['0'], ' = 1.0205474: two separately written'],
    ['implementations sharing one arithmetic'],
    ['library. The interval, α = 1 and α = 21/20:'],
    ['one implementation. R', ['c'], ' is not proved to be'],
    ['the critical Reynolds number of the flow.'],
  ];
  lines.forEach((l, i) => { o += formula(x, FOOT[i], l, sz, faint, 'F'); });
  return o;
}

function diagram() { return channel() + noseCurve() + inset() + footnotes(); }

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], Z: [ZX - ZR, ZX + ZR], I: [IX0 + 2, IX1 - 2], F: [588, IX0 - 8] };
  const box = (t) => {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x;
    return { s: t.s, col: t.col, x0, x1: x0 + wdt, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
  };
  for (const t of TEXTS) {
    const b = box(t);
    if (b.x0 < 8 || b.x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (b.x0 < col[0] || b.x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(b.x0)} to ${f(b.x1)})`);
    if (t.col === 'I' && (b.y0 < IY0 || b.y1 > IY1)) throw new Error('label leaves the inset: ' + t.s);
  }
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
  for (const b of right) {
    // no label inside the channel, on the neutral curve, inside the zoom circle (except its own) or on the branch
    if (b.x0 < CX1 && b.x1 > CX0 && b.y1 > cy(1) && b.y0 < cy(-1)) throw new Error('label inside the channel: ' + b.s);
    for (let i = -60; i <= 60; i++) { const [x, y] = nose(DA_MAX * i / 60); if (x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2) throw new Error('label on the neutral curve: ' + b.s); }
    if (b.col !== 'Z') {
      const nx = Math.max(b.x0, Math.min(ZX, b.x1)), ny = Math.max(b.y0, Math.min(ZY, b.y1));
      if (Math.hypot(nx - ZX, ny - ZY) < ZR + 2) throw new Error('label inside the zoom circle: ' + b.s);
      if (b.col !== 'I' && b.x1 > IX0 && b.y1 > IY0) throw new Error('label inside the inset: ' + b.s);
    }
    for (let i = 0; i <= 40; i++) { const x = IRC + (ITOP[0] - IRC) * i / 40, y = IAX + (ITOP[1] - IAX) * i / 40; if (x > b.x0 - 1 && x < b.x1 + 1 && y > b.y0 - 1 && y < b.y1 + 1) throw new Error('label on the branch line: ' + b.s); }
  }
  return true;
}

function render() {
  let s = '';
  s += text(40, 64, 'Small channel waves appear', 27, ink, 'start', 'bold');
  s += text(40, 98, 'below the threshold', 27, ink, 'start', 'bold');
  s += text(40, 128, 'subcritical bifurcation from plane Poiseuille flow', 16, SKY);
  // the publication brief's statement; "the sign of one complex constant" reads "the sign of the real part of one
  // complex constant" (a complex number has no sign; the paper's condition is Re Lambda > 0, with Re sigma_R > 0)
  const body = ['Water pushed between two flat plates flows in smooth layers',
    'until, near Reynolds number 5772, a travelling wave can grow.',
    'Whether small waves of this kind exist just below or just',
    'above that number depends on the sign of the real part of',
    'one complex constant. A computer-assisted proof certifies the',
    'sign: they exist below it, and each is unstable in the',
    'linearised sense.'];
  body.forEach((l, i) => { s += text(40, 162 + 22 * i, l, 16, ink); });
  // the brief's caveat; "one wavenumber" reads "three wavenumbers" (Theorem D and Section 10.4) and the interval
  // width is given as in the paper
  const caveat = ['Spectral, not nonlinear, instability. Certified at three wavenumbers and on an',
    'interval of width ' + WIDTH_TEXT + ' around a local minimum of the neutral curve.',
    'AI-assisted; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 328 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on travelling waves that branch off plane Poiseuille flow. Headline: Small channel waves appear below the threshold. Below it: subcritical bifurcation from plane Poiseuille flow. Text: water pushed between two flat plates flows in smooth layers until, near Reynolds number 5772, a travelling wave can grow; whether small waves of this kind exist just below or just above that number depends on the sign of the real part of one complex constant; a computer-assisted proof certifies the sign: they exist below it, and each is unstable in the linearised sense. A note says that the instability is spectral, not nonlinear, that the result is certified at three wavenumbers and on an interval of width 3.5 times 10 to the power -512 around a local minimum of the neutral curve, and that the work is AI-assisted and not peer reviewed. Right, three drawings. On the left, labelled plane Poiseuille flow: a side view of the channel between two grey walls, with the velocity profile U = 1 - y squared drawn as five pale blue arrows, longest at the centre, and a dashed parabola through their tips; three faint wavy streamlines show a travelling wave, and a bracket under the channel marks one wavelength, 2 pi over alpha_c, to scale. To its right, the plane of the Reynolds number R (horizontal) and the wavenumber alpha (vertical): an amber curve labelled neutral curve, opening to the right from its nose at R_c, drawn from the certified curvature and marked schematic away from the nose. A small circle at the nose is joined to a magnifying circle, inside which the curve is a vertical line carrying a short thick bar from a to b with a dot at the minimum; beside it: interval width 3.5 times 10 to the power -512. Below it, an inset headed at the local minimum (fixed pressure gradient): the horizontal axis R is the laminar flow, s = 0, with a dot at R_c = 5772.2218...; an amber line labelled small waves rises from that dot to the upper left, R = R_c - 1.76 times 10 to the power 7 times s squared, so the waves exist at Reynolds numbers below R_c. Footnotes: R(s) = R_* + R_2 s squared + O(s to the fourth), where R_2 = -Re Lambda / Re sigma_R; certified: Re sigma_R > 0 and Re Lambda > 0, so R_2 < 0 (subcritical), and each small wave is spectrally unstable; at alpha_0 = 1.0205474 two separately written implementations sharing one arithmetic library; the interval, alpha = 1 and alpha = 21/20: one implementation; R_c is not proved to be the critical Reynolds number of the flow.';

// Thumbnail hero: the nose of the neutral curve and the branch of small waves to the left of R_c.
const thumbnailHero = () => {
  check();
  let o = '';
  const nx = 300, ny = 120, sa = 520, sr = 0.05;
  const p = []; for (let i = -60; i <= 60; i++) { const da = 0.2 * i / 60; p.push(`${f(nx + sr * 0.5 * RPP * da * da)} ${f(ny - sa * da)}`); }
  o += `<path d="M ${p.join(' L ')}" fill="none" stroke="${AMBER}" stroke-width="5"/>`;
  o += `<path d="M 40 232 L 540 232" stroke="${faint}" stroke-width="2.5"/>`;
  o += `<path d="M ${nx} 232 L 70 70" stroke="${SKY}" stroke-width="6"/>`;
  o += `<path d="M ${nx} ${ny} L ${nx} 232" stroke="${faint}" stroke-width="2" stroke-dasharray="6 6"/>`;
  o += `<circle cx="${nx}" cy="${ny}" r="9" fill="${ink}"/>`;
  o += `<circle cx="${nx}" cy="232" r="9" fill="${ink}"/>`;
  o += `<text x="150" y="276" fill="${SKY}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">small waves</text>`;
  o += `<text x="430" y="276" fill="${AMBER}" font-family="${SANS}" font-size="24" font-weight="bold" text-anchor="middle">neutral curve</text>`;
  return `<div class="eq-label">PLANE POISEUILLE FLOW · SUBCRITICAL BRANCH</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="The nose of the neutral curve of plane Poiseuille flow, and a line from its Reynolds number up and to the left: the branch of small travelling waves lies at lower Reynolds numbers.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">small waves below R<sub>c</sub></div>
  <div class="note">spectral instability · a local minimum of the neutral curve · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
