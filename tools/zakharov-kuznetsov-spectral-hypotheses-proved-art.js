'use strict';
// Banner for zakharov-kuznetsov-spectral-hypotheses-proved.
// "This image helps the reader understand" which published Zakharov-Kuznetsov theorems lose their numerical hypothesis:
// three spectral inputs proved here in ball arithmetic (Theorem 1: d = 2, p = 2, (L^-1 Lambda_C Q, Lambda_C Q) < 0;
// Theorem 6: d = 2, p = 3, the virial form is coercive in H^1; Theorem 8: d = 3, p = 2, the virial form is coercive in H^1),
// each with the cited theorems that assumed it (Corollaries 2, 7 and 9 of the paper), and one negative result (Remark 2.10:
// in R^3 the CMPS quantity is positive, so their two-dimensional route does not extend).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), structure of
// discoveries-groups-art.js and the newest labelled research modules (merle-raphael-spectral-property-dimension-threshold-art.js).
// Source: paper, Theorems 1, 6, 8, Corollaries 2, 7, 9 and Remark 2.10 (Table 4 for nu_3).
// check() verifies the certified signs and values behind the labels (Theorem 1, Theorem 8(a), Remark 2.10).
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', ARROW = '#f0c674', NEG = '#ef8a7a';
const colors = [PROVED, ARROW, NEG];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Certified enclosures quoted from the paper (midpoint, radius).
const NU_2D = [-0.476740917488979, 4.43e-16];          // Theorem 1: nu, d = 2, p = 2; (L^-1 Lc Q, Lc Q) = 2 pi nu
const CMPS_2D = [-2.99545152809807, 4.38e-15];         // Theorem 1: (L^-1 Lc Q, Lc Q), d = 2, p = 2
const BETA_3D = [-0.314167683840442, 4.97e-16];        // Theorem 8(a): beta, d = 3, p = 2
const FSTAR_3D = [-3.27460550050830, 4.24e-15];        // Theorem 8(a): <<f*, f>> = beta N_f
const NU_3D = [1.23286270911629, 3.58e-15];            // Remark 2.10: nu_3
const CMPS_3D = [15.4926097193781, 4.61e-14];          // Remark 2.10: (L^-1 Lc Q, Lc Q) = 4 pi nu_3
function check() {
  const hi = ([m, r]) => m + r, lo = ([m, r]) => m - r;
  if (!(hi(NU_2D) < 0 && hi(CMPS_2D) < 0)) throw new Error('Theorem 1 sign');
  if (Math.abs(2 * Math.PI * NU_2D[0] - CMPS_2D[0]) > 1e-12) throw new Error('Theorem 1: 2 pi nu');
  if (!(hi(BETA_3D) < 0 && hi(FSTAR_3D) < 0)) throw new Error('Theorem 8 sign');
  if (!(lo(NU_3D) > 0 && lo(CMPS_3D) > 0)) throw new Error('Remark 2.10 sign');
  if (Math.abs(4 * Math.PI * NU_3D[0] - CMPS_3D[0]) > 1e-11) throw new Error('Remark 2.10: 4 pi nu_3');
  if (CMPS_3D[0].toFixed(2) !== '15.49') throw new Error('Remark 2.10 label');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings; ['C'] = subscript C (Lambda_C); ['²', 'H¹'] = superscript 2 with subscript H¹ beneath it.
function formula(x, y, parts, size, color, col = 'R', record = true) {
  let body = '', n = 0;
  for (const p of parts) {
    if (typeof p === 'string') { body += esc(p); n += plainLen(p); continue; }
    if (p.length === 1) {
      body += `<tspan dy="${f(size * 0.3)}" font-size="${f(size * 0.7)}">${esc(p[0])}</tspan><tspan dy="${f(-size * 0.3)}">\u200b</tspan>`;
      n += 0.7 * p[0].length;
    } else {
      body += `${esc(p[0])}<tspan dx="${f(-size * 0.33)}" dy="${f(size * 0.36)}" font-size="${f(size * 0.62)}">${esc(p[1])}</tspan><tspan dy="${f(-size * 0.36)}">\u200b</tspan>`;
      n += 0.62 * p[1].length;
    }
  }
  if (record) TEXTS.push({ x: +x, y: +y, n, size, anchor: 'start', weight: 'normal', col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}">${body}</text>`;
}
const CMPS_NEG = ['(L⁻¹Λ', ['C'], 'Q, Λ', ['C'], 'Q) &lt; 0'], CMPS_POS = ['(L⁻¹Λ', ['C'], 'Q, Λ', ['C'], 'Q) &gt; 0'];
const COERCIVE = (c) => [`⟨Av, v⟩ ≥ ${c}‖v‖`, ['²', 'H¹']];

// ---- right: results proved here (boxes) and the cited theorems that assumed them (text) ----
const NX = 586, NW = 214, NH = 56, AX0 = NX + NW + 8, AX1 = 846, TX = 854;
const ROWS = [
  { y: 96, color: PROVED, where: 'R², p = 2 · Theorem 1', formula: CMPS_NEG,
    head: 'Asymptotic stability in R²', lines: ['Côte–Muñoz–Pilod–Simpson 2016;', 'two solitary waves: Pilod–Valet'] },
  { y: 172, color: PROVED, where: 'R², p = 3 · Theorem 6', formula: COERCIVE('μ'),
    head: 'Blow-up for negative energy', lines: ['Farah–Holmer–Roudenko–Yang 2025;', 'minimal-mass blow-up: Lan–Yuan;', 'near-soliton dynamics: Chen–Lan–Yuan'] },
  { y: 254, color: PROVED, where: 'R³, p = 2 · Theorem 8', formula: COERCIVE('ε'),
    head: 'Asymptotic stability in R³', lines: ['Farah–Holmer–Roudenko–Yang 2023;', 'two solitary waves: Pilod–Valet'] },
  { y: 340, color: NEG, where: 'R³, p = 2 · Remark 2.10', formula: CMPS_POS,
    head: 'The R² route does not extend', lines: ['to R³: the sign it needs is reversed', '(certified value 15.49…)'], neg: true },
];
function arrows(w) {
  let o = '';
  for (const r of ROWS) {
    const ay = r.y, c = r.neg ? NEG : ARROW;
    o += `<line x1="${AX0}" y1="${ay}" x2="${AX1 - 9}" y2="${ay}" stroke="${c}" stroke-width="${f((r.neg ? 2 : 2.2) * w)}"${r.neg ? ' stroke-dasharray="5 4"' : ''}/>`;
    o += `<path d="M ${AX1} ${ay} L ${AX1 - 11} ${ay - 6} L ${AX1 - 11} ${ay + 6} Z" fill="${c}"/>`;
    if (r.neg) {
      const cx = (AX0 + AX1) / 2;
      o += `<path d="M ${cx - 7} ${ay - 7} L ${cx + 7} ${ay + 7} M ${cx - 7} ${ay + 7} L ${cx + 7} ${ay - 7}" stroke="${NEG}" stroke-width="${f(2.6 * w)}" stroke-linecap="round"/>`;
    }
  }
  return o;
}
function diagram() {
  let o = '';
  o += text(NX, 44, 'PROVED HERE, IN BALL ARITHMETIC', 10.5, PROVED, 'start', 'bold', 'R');
  o += text(TX, 44, 'CITED THEOREMS THAT ASSUMED IT', 10.5, ARROW, 'start', 'bold', 'C');
  o += `<line x1="${NX}" y1="300" x2="${W - 18}" y2="300" stroke="${faint}" stroke-width="0.8" stroke-dasharray="3 5"/>`;
  for (const r of ROWS) {
    const top = r.y - NH / 2;
    o += `<rect x="${NX}" y="${top}" width="${NW}" height="${NH}" rx="9" fill="${r.color}" fill-opacity="${r.neg ? 0.10 : 0.13}" stroke="${r.color}" stroke-width="1.4"/>`;
    o += text(NX + 12, top + 21, r.where, 11.5, ink, 'start', 'bold', 'N');
    o += formula(NX + 12, top + 44, r.formula, 15, r.color, 'N');
    o += text(TX, r.y - 9, r.head, 13, r.neg ? NEG : ink, 'start', 'bold', 'C');
    r.lines.forEach((l, i) => { o += text(TX, r.y + 8 + 14 * i, l, 10.5, dim, 'start', 'normal', 'C'); });
  }
  o += arrows(1);
  o += formula(NX, 390, ['Λ', ['C'], 'Q = Q/(p−1) + x·∇Q/2;  A: the virial operator of the cited papers'], 10, faint, 'R');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, 1192], C: [848, W - 8], N: [NX + 6, NX + NW - 6] };
  for (const t of TEXTS) {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // the right-hand texts of consecutive rows must not overlap vertically
  for (let i = 0; i + 1 < ROWS.length; i++) {
    const last = ROWS[i].y + 8 + 14 * (ROWS[i].lines.length - 1), nextTop = ROWS[i + 1].y - 9 - 13;
    if (last + 4 > nextTop) throw new Error('rows overlap: ' + ROWS[i].head);
  }
}

function render() {
  let s = '';
  s += text(40, 70, 'From a numerical check', 30, ink, 'start', 'bold');
  s += text(40, 106, 'to a proof', 30, ink, 'start', 'bold');
  const body = ['The Zakharov–Kuznetsov equation describes ion-acoustic',
    'waves in a magnetised plasma. Theorems that its solitary',
    'waves are stable, that pairs of them are stable, and that',
    'some solutions blow up all assumed spectral properties of',
    'its linearisation that had only been checked numerically.',
    'Here those properties are proved with interval arithmetic,',
    'so those theorems no longer need the assumption.'];
  body.forEach((l, i) => { s += text(40, 152 + 22 * i, l, 15, ink); });
  s += text(40, 336, 'Computer-assisted (ball arithmetic). The cited papers’ nonlinear', 12, dim);
  s += text(40, 352, 'arguments are cited, not re-checked; some consequences are', 12, dim);
  s += text(40, 368, 'conditional. AI-assisted; not peer reviewed.', 12, dim);
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the spectral hypotheses behind stability and blow-up results for the Zakharov-Kuznetsov equation. Headline: From a numerical check to a proof. Text: the Zakharov-Kuznetsov equation describes ion-acoustic waves in a magnetised plasma; theorems that its solitary waves are stable, that pairs of them are stable, and that some solutions blow up all assumed spectral properties of its linearisation that had only been checked numerically; here those properties are proved with interval arithmetic, so those theorems no longer need the assumption. A note says the proofs are computer-assisted with ball arithmetic, that the nonlinear arguments of the cited papers are cited and not re-checked, that some consequences are conditional, and that the work is AI-assisted and not peer reviewed. Right, a diagram in four rows, each with a box for a result proved here and an arrow to the cited theorems that assumed it. Row 1: in R2 with p = 2, Theorem 1, the quantity (L inverse Lambda_C Q, Lambda_C Q) is negative; arrow to asymptotic stability in R2 (Cote, Munoz, Pilod and Simpson 2016) and two solitary waves (Pilod and Valet). Row 2: in R2 with p = 3, Theorem 6, the virial form is coercive in H1; arrow to blow-up for negative energy (Farah, Holmer, Roudenko and Yang 2025), minimal-mass blow-up (Lan and Yuan) and near-soliton dynamics (Chen, Lan and Yuan). Row 3: in R3 with p = 2, Theorem 8, the virial form is coercive in H1; arrow to asymptotic stability in R3 (Farah, Holmer, Roudenko and Yang 2023) and two solitary waves (Pilod and Valet). Row 4, below a dashed line, in red: in R3 with p = 2, Remark 2.10, the same quantity is positive (certified value about 15.49), so a crossed-out dashed arrow points to the statement that the two-dimensional route does not extend to R3. A footnote defines Lambda_C Q = Q/(p-1) + x.grad Q/2 and A as the virial operator of the cited papers.';

// Thumbnail hero: the four boxes and arrows with short, large labels (no small text).
const thumbnailHero = () => {
  check();
  const rows = [[CMPS_NEG, 'R² · p = 2', 'stable in R²', PROVED, ARROW], [COERCIVE('μ'), 'R² · p = 3', 'blow-up', PROVED, ARROW],
    [COERCIVE('ε'), 'R³ · p = 2', 'stable in R³', PROVED, ARROW], [CMPS_POS, 'R³ · p = 2', 'R² route fails', NEG, NEG]];
  let o = '';
  rows.forEach(([fm, where, head, c, a], i) => {
    const y = 40 + 72 * i + (i === 3 ? 10 : 0);
    o += `<rect x="8" y="${y - 30}" width="272" height="60" rx="10" fill="${c}" fill-opacity="0.13" stroke="${c}" stroke-width="2"/>`;
    o += `<text x="20" y="${y - 8}" fill="${ink}" font-family="${SANS}" font-size="15" font-weight="bold">${where}</text>`;
    o += formula(20, y + 18, fm, 19, c, 'R', false);
    o += `<line x1="290" y1="${y}" x2="336" y2="${y}" stroke="${a}" stroke-width="3"${i === 3 ? ' stroke-dasharray="6 4"' : ''}/><path d="M 350 ${y} L 336 ${y - 8} L 336 ${y + 8} Z" fill="${a}"/>`;
    o += `<text x="360" y="${y + 8}" fill="${i === 3 ? NEG : ink}" font-family="${SANS}" font-size="22" font-weight="bold">${head}</text>`;
  });
  return `<div class="eq-label">ZAKHAROV–KUZNETSOV · SPECTRAL HYPOTHESES</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="Three spectral inputs proved in ball arithmetic, each with an arrow to the cited results that assumed it; in three dimensions the two-dimensional route fails.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">three numerical hypotheses, now proved</div>
  <div class="note">computer-assisted · cited arguments not re-checked · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
