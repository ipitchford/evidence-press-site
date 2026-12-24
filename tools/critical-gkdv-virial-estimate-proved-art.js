'use strict';
// Banner for critical-gkdv-virial-estimate-proved.
// "This image helps the reader understand" what was proved and which published results lean on it: the certified
// inequalities (176)-(178) of Martel-Merle (2000) feed their virial estimate (Proposition 4, proved here as printed,
// Theorem 1(iv)), and arrows lead from the estimate to the published proofs that use it (Section 3 of the paper: C1, C2, C3,
// a grouped box for C4-C10, and a muted box for R1-R5, which need one routine step not written out).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), following the
// newest labelled research modules (zakharov-kuznetsov-spectral-hypotheses-proved-art.js).
// Source: paper, Theorem 1(iv) and Table 4 (enclosures of (176)-(178) and the sharp constant), Section 3 and Table 1.
// check() verifies the certified signs and the sharp-constant label behind the diagram.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', ARROW = '#f0c674';
const colors = [PROVED, ARROW, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Certified enclosures quoted from the paper (midpoint, radius) and the bracket of the sharp constant.
const HT_Q3 = [-13.0593554224864, 3.2e-14];       // (176): H~(Q^3, Q^3) < 0
const LEFT177 = [-0.689161119277240, 6.2e-17];    // (177): (Q^3, Q)^2 / H~(Q^3, Q^3)
const PHI1_Q = [-0.485571267160231, 3.9e-16];     // (177): (phi_1, Q), between the left side and 0
const PHI2_YLQ = [-0.25437259848206, 5.1e-15];    // (178): (phi_2, y Lambda Q) < 0
const KAPPA = [0.1664369768, 0.1664369769];       // Theorem 1(iv)(d): sharp constant in place of 1/10, [lo, hi)
function check() {
  const hi = ([m, r]) => m + r, lo = ([m, r]) => m - r;
  if (!(hi(HT_Q3) < 0)) throw new Error('(176) sign');
  if (!(hi(LEFT177) < lo(PHI1_Q) && hi(PHI1_Q) < 0)) throw new Error('(177) order');
  if (!(hi(PHI2_YLQ) < 0)) throw new Error('(178) sign');
  // closed form of the left side of (177): -45 / (12 pi sqrt 3) (paper, Table 6)
  if (Math.abs(-45 / (12 * Math.PI * Math.sqrt(3)) - LEFT177[0]) > 1e-12) throw new Error('(177) closed form');
  if (!(0.1 < KAPPA[0] && KAPPA[0] < KAPPA[1])) throw new Error('sharp constant above 1/10');
  if (KAPPA[0].toFixed(5) !== '0.16644' || KAPPA[1].toFixed(5) !== '0.16644') throw new Error('sharp constant label');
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
function formula(x, y, parts, size, color, col = 'R', record = true, weight = 'normal') {
  let body = '', n = 0;
  for (const p of parts) {
    if (typeof p === 'string') { body += esc(p); n += plainLen(p); continue; }
    const d = p[1] === '^' ? -0.38 : 0.3;
    body += `<tspan dy="${f(size * d)}" font-size="${f(size * 0.7)}">${esc(p[0])}</tspan><tspan dy="${f(-size * d)}">\u200b</tspan>`;
    n += 0.7 * p[0].length;
  }
  if (record) TEXTS.push({ x: +x, y: +y, n, size, anchor: 'start', weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}">${body}</text>`;
}
const PROP4 = ['H', ['MM'], '(w, w) ≥ (1/10)(Lw, w)'];

// ---- right: the certificate feeds the estimate; arrows lead to the published proofs that use it ----
const NX = 586, NW = 246;                       // left part of the diagram: certificate box and estimate node
const CB = { top: 58, h: 64 }, EN = { top: 160, h: 104 };
const TX = 886, GX = 876;                       // published results: text column and grouped boxes
const SRC = { x: NX + NW, y: EN.top + EN.h / 2 };
const TARGETS = [
  { y: 74, head: 'Stability of the blow-up profile', lines: ['Martel–Merle, Annals 2002 (C1)'] },
  { y: 146, head: 'Blow-up near the soliton', lines: ['Martel–Merle–Raphaël, Acta 2014,', 'via Lemma A.2 (C2)'] },
  { y: 228, head: 'A continuum of blow-up rates', lines: ['Martel–Pilod 2026 (C3)'] },
];
const GROUP = { top: 270, h: 60, y: 300 };      // C4-C10
const MUTED = { top: 344, h: 40, y: 364 };      // R1-R5
function arrow(x0, y0, x1, y1, color, w, dashed) {
  const a = Math.atan2(y1 - y0, x1 - x0), L = 11, s = 6;
  const bx = x1 - L * Math.cos(a), by = y1 - L * Math.sin(a);
  const px = -Math.sin(a) * s, py = Math.cos(a) * s;
  return `<line x1="${f(x0)}" y1="${f(y0)}" x2="${f(bx)}" y2="${f(by)}" stroke="${color}" stroke-width="${f(w)}"${dashed ? ' stroke-dasharray="5 4"' : ''}/>` +
    `<path d="M ${f(x1)} ${f(y1)} L ${f(bx + px)} ${f(by + py)} L ${f(bx - px)} ${f(by - py)} Z" fill="${color}"/>`;
}
function diagram() {
  let o = '';
  o += text(NX, 44, 'PROVED HERE, IN BALL ARITHMETIC', 10.5, PROVED, 'start', 'bold', 'R');
  o += text(TX, 44, 'PUBLISHED PROOFS THAT USE IT', 10.5, ARROW, 'start', 'bold', 'C');
  // certificate box
  o += `<rect x="${NX}" y="${CB.top}" width="${NW}" height="${CB.h}" rx="9" fill="${PROVED}" fill-opacity="0.10" stroke="${PROVED}" stroke-width="1.2"/>`;
  o += text(NX + 12, CB.top + 24, 'Certified: (176)–(178)', 13, ink, 'start', 'bold', 'N');
  o += text(NX + 12, CB.top + 46, 'sharp constant 0.16644… &gt; 1/10', 11, dim, 'start', 'normal', 'N');
  o += arrow(NX + NW / 2, CB.top + CB.h + 2, NX + NW / 2, EN.top - 3, PROVED, 2, false);
  // estimate node
  o += `<rect x="${NX}" y="${EN.top}" width="${NW}" height="${EN.h}" rx="11" fill="${PROVED}" fill-opacity="0.18" stroke="${PROVED}" stroke-width="2.2"/>`;
  o += text(NX + 12, EN.top + 26, 'Martel–Merle virial estimate', 14, ink, 'start', 'bold', 'N');
  o += text(NX + 12, EN.top + 45, '(2000, Proposition 4), as printed', 11.5, dim, 'start', 'normal', 'N');
  o += formula(NX + 12, EN.top + 72, PROP4, 15, PROVED, 'N');
  o += text(NX + 12, EN.top + 92, 'for every w ⊥ Q, yΛQ', 11.5, dim, 'start', 'normal', 'N');
  // arrows to the published results
  for (const t of TARGETS) o += arrow(SRC.x + 6, SRC.y, TX - 10, t.y - 4, ARROW, 2, false);
  o += arrow(SRC.x + 6, SRC.y, GX - 4, GROUP.y, ARROW, 2, false);
  o += arrow(SRC.x + 6, SRC.y, GX - 4, MUTED.y, faint, 1.5, true);
  for (const t of TARGETS) {
    o += text(TX, t.y, t.head, 13.5, ink, 'start', 'bold', 'C');
    t.lines.forEach((l, i) => { o += text(TX, t.y + 16 + 14 * i, l, 11, dim, 'start', 'normal', 'C'); });
  }
  o += `<rect x="${GX}" y="${GROUP.top}" width="${W - 12 - GX}" height="${GROUP.h}" rx="9" fill="${ARROW}" fill-opacity="0.07" stroke="${ARROW}" stroke-width="1.2"/>`;
  o += text(GX + 10, GROUP.top + 21, 'Seven more (C4–C10)', 13.5, ink, 'start', 'bold', 'G');
  o += text(GX + 10, GROUP.top + 38, 'multi-bubble, finite- and infinite-point', 11, dim, 'start', 'normal', 'G');
  o += text(GX + 10, GROUP.top + 52, 'blow-up; instability of the soliton', 11, dim, 'start', 'normal', 'G');
  o += `<rect x="${GX}" y="${MUTED.top}" width="${W - 12 - GX}" height="${MUTED.h}" rx="9" fill="none" stroke="${faint}" stroke-width="1" stroke-dasharray="4 4"/>`;
  o += text(GX + 10, MUTED.top + 17, 'Five more (R1–R5)', 11.5, faint, 'start', 'bold', 'G');
  o += text(GX + 10, MUTED.top + 32, 'need one routine step not written out', 11, faint, 'start', 'normal', 'G');
  // definitions under the estimate node
  o += formula(NX, 300, ['L = −∂² + 1 − 5Q⁴,  Q = 3', ['1/4', '^'], ' sech', ['1/2', '^'], '(2y)'], 10.5, faint, 'R');
  o += formula(NX, 318, ['H', ['MM'], '(w, w) = −((Lw)', ['y'], ', yw)'], 10.5, faint, 'R');
  o += text(NX, 346, 'Each arrow: the numerical step of that', 10.5, faint, 'start', 'normal', 'R');
  o += text(NX, 361, 'proof is replaced; its other steps', 10.5, faint, 'start', 'normal', 'R');
  o += text(NX, 376, 'were not re-checked.', 10.5, faint, 'start', 'normal', 'R');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, TX - 16], C: [TX - 6, W - 8], N: [NX + 6, NX + NW - 6], G: [GX + 6, W - 18] };
  for (const t of TEXTS) {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // the text blocks of consecutive targets must not overlap vertically, nor the last one the grouped box
  const bottoms = TARGETS.map((t) => t.y + 16 + 14 * (t.lines.length - 1));
  for (let i = 0; i + 1 < TARGETS.length; i++) if (bottoms[i] + 4 > TARGETS[i + 1].y - 13.5) throw new Error('targets overlap: ' + TARGETS[i].head);
  if (bottoms[TARGETS.length - 1] + 4 > GROUP.top) throw new Error('last target overlaps the grouped box');
  if (GROUP.top + GROUP.h + 6 > MUTED.top || MUTED.top + MUTED.h > H - 8) throw new Error('boxes overlap');
}

function render() {
  let s = '';
  s += text(40, 70, 'A 2000 inequality,', 30, ink, 'start', 'bold');
  s += text(40, 106, 'now proved', 30, ink, 'start', 'bold');
  const body = ['Solutions of the critical generalized KdV equation can',
    'blow up in finite time close to the soliton. Since 2000,',
    'the proofs of the stability of the blow-up profile and of',
    'the blow-up dynamics near the soliton have rested on a',
    'virial estimate of Martel and Merle whose proof ended in',
    'a numerical computation. The estimate is proved here with',
    'ball arithmetic, as printed and with explicit constants.'];
  body.forEach((l, i) => { s += text(40, 152 + 22 * i, l, 15, ink); });
  s += text(40, 336, 'Computer-assisted (ball arithmetic). Only the numerical step of the published', 12, dim);
  s += text(40, 352, 'proofs is replaced; their other steps were not re-checked. AI-assisted;', 12, dim);
  s += text(40, 368, 'not peer reviewed.', 12, dim);
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the virial estimate of Martel and Merle for the critical generalized KdV equation. Headline: A 2000 inequality, now proved. Text: solutions of the critical generalized KdV equation can blow up in finite time close to the soliton; since 2000, the proofs of the stability of the blow-up profile and of the blow-up dynamics near the soliton have rested on a virial estimate of Martel and Merle whose proof ended in a numerical computation; the estimate is proved here with ball arithmetic, as printed and with explicit constants. A note says the proof is computer-assisted with ball arithmetic, that only the numerical step of the published proofs is replaced and their other steps were not re-checked, and that the work is AI-assisted and not peer reviewed. Right, a diagram: a box marked certified, inequalities (176) to (178) and the sharp constant 0.16644 in place of 1/10, has an arrow into a larger box, the Martel-Merle virial estimate (2000, Proposition 4) as printed, H_MM(w, w) at least (1/10)(Lw, w) for every w orthogonal to Q and y Lambda Q. Arrows lead from it to the published proofs that use it: stability of the blow-up profile (Martel and Merle, Annals 2002, C1), blow-up near the soliton (Martel, Merle and Raphael, Acta 2014, via Lemma A.2, C2), a continuum of blow-up rates (Martel and Pilod 2026, C3), and a box of seven more (C4 to C10: multi-bubble, finite- and infinite-point blow-up, instability of the soliton). A dashed grey arrow leads to a dashed box of five more (R1 to R5) that need one routine step not written out. Footnotes define L = -d^2 + 1 - 5Q^4 with Q = 3^(1/4) sech^(1/2)(2y) and H_MM(w, w) = -((Lw)_y, yw), and say that for each arrow the numerical step of that proof is replaced and its other steps were not re-checked.';

// Thumbnail hero: certificate, estimate and three arrows with short, large labels (no small text).
const thumbnailHero = () => {
  check();
  let o = '';
  o += `<rect x="8" y="14" width="236" height="64" rx="10" fill="${PROVED}" fill-opacity="0.12" stroke="${PROVED}" stroke-width="2"/>`;
  o += `<text x="22" y="54" fill="${ink}" font-family="${SANS}" font-size="21" font-weight="bold">(176)–(178) certified</text>`;
  o += `<line x1="126" y1="80" x2="126" y2="110" stroke="${PROVED}" stroke-width="3"/><path d="M 126 124 L 118 110 L 134 110 Z" fill="${PROVED}"/>`;
  o += `<rect x="8" y="128" width="236" height="118" rx="12" fill="${PROVED}" fill-opacity="0.2" stroke="${PROVED}" stroke-width="3"/>`;
  o += `<text x="22" y="166" fill="${ink}" font-family="${SANS}" font-size="22" font-weight="bold">Martel–Merle</text>`;
  o += `<text x="22" y="194" fill="${ink}" font-family="${SANS}" font-size="22" font-weight="bold">virial estimate</text>`;
  o += `<text x="22" y="226" fill="${PROVED}" font-family="${SANS}" font-size="19">2000, Prop. 4</text>`;
  const heads = [['blow-up profile', 60], ['near the soliton', 132], ['blow-up rates', 204], ['+ 7 more', 270]];
  for (const [h, y] of heads) {
    const a = Math.atan2(y - 187, 300 - 250), bx = 300 - 14 * Math.cos(a), by = y - 14 * Math.sin(a);
    o += `<line x1="250" y1="187" x2="${f(bx)}" y2="${f(by)}" stroke="${ARROW}" stroke-width="3"/>`;
    o += `<path d="M 300 ${y} L ${f(bx - Math.sin(a) * 7)} ${f(by + Math.cos(a) * 7)} L ${f(bx + Math.sin(a) * 7)} ${f(by - Math.cos(a) * 7)} Z" fill="${ARROW}"/>`;
    o += `<text x="310" y="${y + 8}" fill="${ink}" font-family="${SANS}" font-size="22" font-weight="bold">${h}</text>`;
  }
  return `<div class="eq-label">CRITICAL gKdV · VIRIAL ESTIMATE</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="The certified inequalities feed the Martel–Merle virial estimate, proved as printed, with arrows to the published blow-up results that use it.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">a 2000 inequality, now proved</div>
  <div class="note">computer-assisted · other steps not re-checked · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
