'use strict';
// Banner for stokes-waves-unstable-at-every-finite-depth.
// "This image helps the reader understand" why no depth escapes: along the depth axis (true scale; gravity 1,
// wavenumber 1) it shows the certified sign of the order-two isola coefficient beta_1^(2) (negative up to one simple
// zero h*, positive after: Theorems A and D), the depths where the order-two isola is unstable (every depth except h*,
// by the cited isola theorem) and where the Benjamin-Feir instability acts (depths above h_WB, by the cited theorem and
// the certified sign pattern of e_WB, Theorem B), and the division used in the proof of Corollary C (isola on (0, 9/5],
// Benjamin-Feir after 9/5).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), following
// the newest labelled research module (critical-gkdv-virial-estimate-proved-art.js).
// Source: cert/expected/ewb.out W2 (bracket of h_WB) and W1-W4, zeros_beta.out Z1-Z4 (bracket of h*), tail_beta.out S3d
// and range_beta.out R. check() verifies the signs, the order h_WB < 9/5 < h* and the labels behind the diagram.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', UNSTABLE = '#f0c674';
const colors = [PROVED, UNSTABLE, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Certified numbers, as printed in the reference outputs.
const HWB = ['1.362782756726', '1.362782756727'];                            // ewb.out W2: h_WB lies between
const EWB_AT = [[-5.4915e-13, -5.4914e-13], [7.5814e-13, 7.5815e-13]];       // W2: e_WB at the two ends
const HSTAR = ['1.849404083750567105290924951589', '1.849404083750567105290924951590'];  // zeros_beta.out Z2
const BETA_AT = [[-7.709e-33, -7.708e-33], [4.417e-32, 4.418e-32]];          // Z2: beta at the two ends
const MPRIME = 0.275822;              // tail_beta.out S3d: |sqrt(h) beta + 9/16| <= M' < 9/16 on (0, 1/2]
const R_MAX_UPPER = -8.19558e-5;      // range_beta.out R: largest upper bound of beta on [1/2, 9/5]
const Z1_DBETA = 0.029436;            // zeros_beta.out Z1: beta' >= 0.029436 on [9/5, 2]
const Z3_MIN_LOWER = 3.8145e-5;       // zeros_beta.out Z3: smallest lower bound of beta on [2, 14]
const Z4_RANGE = [0.048034, 0.11493]; // zeros_beta.out Z4: beta / q0 for h >= 14
const W4_RANGE = [0.870966, 1.00001]; // ewb.out W4: e_WB for h >= 8
const NINE_FIFTHS = 9 / 5;

// Depth axis at true scale: h = 0 .. 2.5, then a break and infinity.
const X0 = 752, S = 160, HMAX = 2.5, XB = X0 + S * HMAX, INF = 1188;
const X = (h) => X0 + S * h;

function check() {
  const [a, b] = EWB_AT, [c, d] = BETA_AT;
  if (!(a[0] < a[1] && a[1] < 0 && 0 < b[0] && b[0] < b[1])) throw new Error('W2: e_WB changes sign');
  if (!(c[0] < c[1] && c[1] < 0 && 0 < d[0] && d[0] < d[1])) throw new Error('Z2: beta changes sign');
  if (!(MPRIME < 9 / 16 && R_MAX_UPPER < 0)) throw new Error('beta < 0 on (0, 9/5]');
  if (!(Z1_DBETA > 0 && Z3_MIN_LOWER > 0 && Z4_RANGE[0] > 0 && W4_RANGE[0] > 0)) throw new Error('signs beyond 9/5');
  const hwb = HWB.map(Number), hs = HSTAR.map(Number);
  if (!(hwb[0] < hwb[1] && hwb[1] < NINE_FIFTHS && NINE_FIFTHS < hs[0] && hs[0] <= hs[1])) throw new Error('order h_WB < 9/5 < h*');
  // each bracket is one unit in its last printed digit: widths 1e-12 and 1e-30
  const unit = (lo, hi, n) => lo.split('.')[1].length === n && hi.split('.')[1].length === n &&
    BigInt(hi.replace('.', '')) - BigInt(lo.replace('.', '')) === 1n;
  if (!unit(HWB[0], HWB[1], 12)) throw new Error('h_WB bracket');
  if (!unit(HSTAR[0], HSTAR[1], 30)) throw new Error('h* bracket');
  if (hwb[0].toFixed(3) !== '1.363' || hwb[1].toFixed(3) !== '1.363') throw new Error('h_WB label');
  if (hs[0].toFixed(4) !== '1.8494' || hs[1].toFixed(4) !== '1.8494') throw new Error('h* label');
  // the drawing keeps the order at true scale, with 9/5 visibly below h*
  if (!(X(hwb[1]) < X(NINE_FIFTHS) && X(NINE_FIFTHS) + 5 < X(hs[0]) && X(hs[1]) < XB)) throw new Error('scale');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings, [s] for a subscript s, or [s, '^'] for a superscript s; an optional third entry sets
// the relative size (default 0.7), so that the asterisk of h_* stays legible.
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
const BETA = ['β', ['1'], ['(2)', '^']];
const EWB = ['e', ['WB']];

const ROW1 = { top: 80, h: 24 }, ROW2 = { top: 160, h: 18 }, ROW3 = { top: 206, h: 18 }, AXIS = 252;
const mid = (r) => r.top + r.h / 2;
function bar(x0, x1, r, color, op, tip) {
  const y0 = r.top, y1 = r.top + r.h, xe = tip ? x1 - 8 : x1;
  let o = `<rect x="${f(x0)}" y="${y0}" width="${f(xe - x0)}" height="${r.h}" rx="4" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-width="1.2"/>`;
  if (tip) o += `<path d="M ${f(xe + 1)} ${f(y0 - 3)} L ${f(x1)} ${f(mid(r))} L ${f(xe + 1)} ${f(y1 + 3)} Z" fill="${color}" fill-opacity="${Math.min(1, op + 0.45)}"/>`;
  return o;
}
function diagram() {
  const hwb = Number(HWB[0]), hs = Number(HSTAR[0]);
  const xw = X(hwb), x95 = X(NINE_FIFTHS), xs = X(hs);
  let o = '';
  // guides at h_WB, 9/5 and h* (true scale), from the axis to the first row
  for (const x of [xw, x95, xs]) o += `<line x1="${f(x)}" y1="${ROW1.top - 4}" x2="${f(x)}" y2="${AXIS}" stroke="${faint}" stroke-width="1" stroke-dasharray="3 3" stroke-opacity="0.8"/>`;
  // row 1: the certified sign of beta_1^(2)
  o += text(586, 44, 'CERTIFIED HERE, IN BALL ARITHMETIC', 10.5, PROVED, 'start', 'bold', 'R');
  o += formula(586, mid(ROW1) + 1, ['sign of '].concat(BETA), 13, ink, 'A', 'start', 'bold');
  o += text(586, mid(ROW1) + 17, 'Theorems A and D', 11, dim, 'start', 'normal', 'A');
  o += bar(X0, xs, ROW1, PROVED, 0.24, false) + bar(xs, INF, ROW1, PROVED, 0.10, true);
  o += formula((X0 + xs) / 2, mid(ROW1) + 4.5, BETA.concat([' &lt; 0']), 13, ink, 'P', 'middle', 'bold');
  o += formula((xs + INF) / 2 - 2, mid(ROW1) + 4.5, BETA.concat([' &gt; 0']), 13, ink, 'P', 'middle', 'bold');
  o += `<circle cx="${f(xs)}" cy="${mid(ROW1)}" r="5" fill="${ink}" stroke="${PROVED}" stroke-width="2"/>`;
  o += formula(xs, ROW1.top - 10, ['one simple zero, h', ['∗', '_', 1.05], ' ≈ 1.8494'], 11.5, ink, 'P', 'middle');
  // rows 2 and 3: instability from the cited theorems, with the certified signs
  o += text(586, 146, 'UNSTABLE, BY THE CITED THEOREMS', 10.5, UNSTABLE, 'start', 'bold', 'R');
  o += text(586, mid(ROW2) + 4, 'order-two isola', 13, ink, 'start', 'bold', 'A');
  o += formula(586, mid(ROW2) + 20, ['where '].concat(BETA, [' ≠ 0']), 11, dim, 'A');
  o += bar(X0, xs - 7, ROW2, UNSTABLE, 0.32, false) + bar(xs + 7, INF, ROW2, UNSTABLE, 0.32, true);
  o += `<circle cx="${f(xs)}" cy="${mid(ROW2)}" r="4.5" fill="none" stroke="${UNSTABLE}" stroke-width="1.6"/>`;
  o += text(586, mid(ROW3) + 4, 'Benjamin–Feir', 13, ink, 'start', 'bold', 'A');
  o += formula(586, mid(ROW3) + 20, ['where '].concat(EWB, [' &gt; 0']), 11, dim, 'A');
  o += `<line x1="${X0}" y1="${mid(ROW3) + 3}" x2="${f(xw - 5)}" y2="${mid(ROW3) + 3}" stroke="${faint}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  o += formula((X0 + xw) / 2, mid(ROW3) - 3, EWB.concat([' &lt; 0']), 11, faint, 'P', 'middle');
  o += bar(xw, INF, ROW3, UNSTABLE, 0.32, true);
  // depth axis, true scale, with a break before infinity
  o += `<line x1="${X0}" y1="${AXIS}" x2="${f(XB)}" y2="${AXIS}" stroke="${dim}" stroke-width="1.3"/>`;
  o += `<line x1="${f(XB + 14)}" y1="${AXIS}" x2="${INF}" y2="${AXIS}" stroke="${dim}" stroke-width="1.3"/>`;
  for (const dx of [3, 10]) o += `<line x1="${f(XB + dx - 3)}" y1="${AXIS + 6}" x2="${f(XB + dx + 3)}" y2="${AXIS - 6}" stroke="${dim}" stroke-width="1.3"/>`;
  for (const x of [X(0), X(1), xw, x95, xs]) o += `<line x1="${f(x)}" y1="${AXIS - 4}" x2="${f(x)}" y2="${AXIS + 4}" stroke="${dim}" stroke-width="1.3"/>`;
  o += text(X(0), AXIS + 18, '0', 11.5, dim, 'middle', 'normal', 'P');
  o += text(X(1), AXIS + 18, '1', 11.5, dim, 'middle', 'normal', 'P');
  o += formula(xw, AXIS + 18, ['h', ['WB'], ' ≈ 1.363'], 11.5, dim, 'P', 'middle');
  o += text(x95 - 3, AXIS + 18, '9/5', 11.5, dim, 'end', 'normal', 'P');
  o += formula(xs + 4, AXIS + 18, ['h', ['∗', '_', 1.05]], 11.5, dim, 'P');
  o += text(INF - 4, AXIS + 18, '∞', 12, dim, 'middle', 'normal', 'P');
  o += text(X0, AXIS + 35, 'depth h (wavenumber 1), at true scale', 11, faint, 'start', 'normal', 'P');
  // the division used in the proof of Corollary C
  const BY = 302;
  o += `<path d="M ${X0} ${BY - 5} L ${X0} ${BY} L ${f(x95 - 2)} ${BY} L ${f(x95 - 2)} ${BY - 5}" fill="none" stroke="${dim}" stroke-width="1.3"/>`;
  o += `<path d="M ${f(x95 + 2)} ${BY - 5} L ${f(x95 + 2)} ${BY} L ${INF} ${BY} L ${INF} ${BY - 5}" fill="none" stroke="${dim}" stroke-width="1.3"/>`;
  o += text(586, BY + 16, 'Used in the proof:', 11.5, ink, 'start', 'bold', 'A');
  o += text((X0 + x95) / 2, BY + 16, 'isola on (0, 9/5]', 11.5, ink, 'middle', 'normal', 'P');
  o += text((x95 + INF) / 2, BY + 16, 'Benjamin–Feir after 9/5', 11.5, ink, 'middle', 'normal', 'P');
  o += formula(586, 350, BETA.concat([': the order-two isola coefficient; ']).concat(EWB, [': the Whitham–Benjamin function.']), 10.5, faint, 'R');
  o += text(586, 366, 'Rows 2 and 3 apply cited theorems (the isola theorem is from an arXiv preprint)', 10.5, faint, 'start', 'normal', 'R');
  o += formula(586, 382, ['with the certified signs of '].concat(BETA, [' (Theorems A and D) and of '], EWB, [' (Theorem B).']), 10.5, faint, 'R');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], A: [580, X0 - 8], P: [X0 - 12, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // the band labels must fit inside their bands, and the axis labels must not touch each other
  const hs = Number(HSTAR[0]), xs = X(hs), xw = X(Number(HWB[0])), x95 = X(NINE_FIFTHS);
  const width = (n, size, bold) => n * size * (bold ? 0.58 : 0.52);
  const betaN = 1 + 0.7 + 0.7 * 3;
  if (width(betaN + 4, 13, true) > xs - X0 - 16 || width(betaN + 4, 13, true) > INF - xs - 16) throw new Error('row 1 labels');
  const axis = [[xw - width(1 + 1.4 + 8, 11.5) / 2, xw + width(1 + 1.4 + 8, 11.5) / 2], [x95 - 3 - width(3, 11.5), x95 - 3],
    [xs + 4, xs + 4 + width(2.05, 11.5)]];
  for (let i = 0; i + 1 < axis.length; i++) if (axis[i][1] + 3 > axis[i + 1][0]) throw new Error('axis labels overlap');
  if (ROW1.top + ROW1.h + 40 > ROW2.top || ROW2.top + ROW2.h + 20 > ROW3.top || ROW3.top + ROW3.h + 20 > AXIS) throw new Error('rows overlap');
}

function render() {
  let s = '';
  s += text(40, 70, 'Two routes to instability,', 30, ink, 'start', 'bold');
  s += text(40, 106, 'and no depth escapes both', 30, ink, 'start', 'bold');
  // plain English of the publication brief, verbatim
  const body = ['Small periodic waves on water of finite depth can become',
    'unstable in two known ways: the Benjamin–Feir instability,',
    'which acts once the depth passes a critical value, and an',
    '“isola” of unstable modes, which appears whenever one',
    'explicit coefficient is not zero. Computations had suggested',
    'that this coefficient vanishes at only one depth, already',
    'inside the Benjamin–Feir range. Certified ball-arithmetic',
    'computations, with written proofs, now show exactly that, so',
    'at every depth at least one of the two routes applies.'];
  body.forEach((l, i) => { s += text(40, 146 + 20 * i, l, 15, ink); });
  const caveat = ['Computer-assisted (ball arithmetic). Spectral instability of small irrotational',
    'waves under perturbations along the direction of travel; how small the wave',
    'must be depends on the depth. Relies on an isola theorem from an arXiv preprint',
    '(Berti, Corsi, Maspero and Ventura). AI-assisted; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 332 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the spectral instability of small Stokes waves in water of finite depth. Headline: Two routes to instability, and no depth escapes both. Text: small periodic waves on water of finite depth can become unstable in two known ways: the Benjamin-Feir instability, which acts once the depth passes a critical value, and an isola of unstable modes, which appears whenever one explicit coefficient is not zero; computations had suggested that this coefficient vanishes at only one depth, already inside the Benjamin-Feir range; certified ball-arithmetic computations, with written proofs, now show exactly that, so at every depth at least one of the two routes applies. A note says the proof is computer-assisted with ball arithmetic, that it concerns spectral instability of small irrotational waves under perturbations along the direction of travel, that how small the wave must be depends on the depth, that it relies on an isola theorem from an arXiv preprint by Berti, Corsi, Maspero and Ventura, and that the work is AI-assisted and not peer reviewed. Right, a diagram over a depth axis drawn at true scale from 0, with a break before infinity, and dashed guides at h_WB about 1.363, at 9/5 and at h* about 1.8494. Under the heading certified here, in ball arithmetic, the first row (sign of beta_1^(2), Theorems A and D) is a band marked beta_1^(2) less than 0 from 0 to h*, a dot at h* labelled one simple zero, h* about 1.8494, and a band marked greater than 0 from h* on. Under the heading unstable, by the cited theorems, the second row (order-two isola, where beta_1^(2) is not 0) is a bar over every depth with an open circle at h*, and the third row (Benjamin-Feir, where e_WB is greater than 0) is a dashed grey line marked e_WB less than 0 up to h_WB and a bar from h_WB on. Under the axis a bracket labelled used in the proof shows the isola on (0, 9/5] and Benjamin-Feir after 9/5. Footnotes define beta_1^(2) as the order-two isola coefficient and e_WB as the Whitham-Benjamin function, and say that rows 2 and 3 apply cited theorems, the isola theorem being from an arXiv preprint, with the certified signs of beta_1^(2) (Theorems A and D) and of e_WB (Theorem B).';

// Thumbnail hero: the two routes as two bars over a depth axis, with short, large labels (no small text).
const thumbnailHero = () => {
  check();
  const x = (h) => 24 + 196 * h, xw = x(Number(HWB[0])), xs = x(Number(HSTAR[0])), END = 536;
  let o = '';
  o += `<rect x="24" y="40" width="${f(xs - 32)}" height="54" rx="8" fill="${UNSTABLE}" fill-opacity="0.3" stroke="${UNSTABLE}" stroke-width="2.5"/>`;
  o += `<rect x="${f(xs + 8)}" y="40" width="${f(END - xs - 8)}" height="54" rx="8" fill="${UNSTABLE}" fill-opacity="0.3" stroke="${UNSTABLE}" stroke-width="2.5"/>`;
  o += `<circle cx="${f(xs)}" cy="67" r="6" fill="none" stroke="${UNSTABLE}" stroke-width="2.5"/>`;
  o += `<text x="40" y="76" fill="${ink}" font-family="${SANS}" font-size="24" font-weight="bold">isola</text>`;
  o += `<line x1="24" y1="153" x2="${f(xw - 8)}" y2="153" stroke="${faint}" stroke-width="3" stroke-dasharray="9 7"/>`;
  o += `<rect x="${f(xw)}" y="126" width="${f(END - xw)}" height="54" rx="8" fill="${UNSTABLE}" fill-opacity="0.3" stroke="${UNSTABLE}" stroke-width="2.5"/>`;
  o += `<text x="${f(xw + 16)}" y="162" fill="${ink}" font-family="${SANS}" font-size="24" font-weight="bold">Benjamin–Feir</text>`;
  o += `<line x1="24" y1="222" x2="${END}" y2="222" stroke="${dim}" stroke-width="2.5"/>`;
  for (const [xx, lab] of [[xw, 'h<tspan dy="6" font-size="16">WB</tspan>'], [xs, 'h<tspan dy="6" font-size="16">∗</tspan>']]) {
    o += `<line x1="${f(xx)}" y1="30" x2="${f(xx)}" y2="230" stroke="${faint}" stroke-width="2" stroke-dasharray="4 4"/>`;
    o += `<text x="${f(xx)}" y="262" fill="${ink}" font-family="${SANS}" font-size="24" text-anchor="middle">${lab}</text>`;
  }
  o += `<text x="${END}" y="262" fill="${dim}" font-family="${SANS}" font-size="24" text-anchor="end">depth →</text>`;
  return `<div class="eq-label">STOKES WAVES · FINITE DEPTH</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="Along the depth axis, the order-two isola is unstable at every depth except one point h*, and the Benjamin–Feir instability acts above h_WB, which is below h*, so every depth is covered.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">no depth escapes both routes</div>
  <div class="note">computer-assisted · spectral · small amplitude · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
