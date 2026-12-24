'use strict';
// Banner for energy-critical-wave-4d-coercivity-proved.
// "This image helps the reader understand" which spectral facts about one operator, B_delta = -Delta + V_delta, are
// proved here, and which published blow-up theorems rest on them: at delta = 0 (Theorem A, Hillairet-Raphael Appendix B)
// the radial index is exactly 2, there is no zero-energy resonance and the 2 x 2 matrix M_0 is negative definite, which
// gives HR Lemma 4.7 and through it HR Theorem 1.1 and Collot-Li Theorem 1.1; at delta = 0.1 (Theorem B, Collot-Li
// Lemma A.3) the indices are 2, 1, 0, (A.27) and (A.28) hold, which gives the statement behind CL Corollary A.4 and
// CL Theorem 1.2; a bar joins the two stacks for Theorem C (every delta in [0, 0.1]).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), structure
// of the newest labelled research modules (zakharov-kuznetsov-spectral-hypotheses-proved-art.js).
// Source: paper, Theorems A, B and C (Section 2) and Section 6 (Consequences and scope).
// check() verifies the certified values and signs behind the labels, and det M = a11 a22 - a12^2 at both delta.
const ink = '#f3efe6', dim = '#c8cdd5', faint = '#98a1ad';
const CERT = '#9cc9f0', USE = '#f2b47e', UNI = '#c3aef0';
const colors = [CERT, USE, UNI];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Certified enclosures quoted from the paper (midpoint, radius).
const LIM_U = [0.32101180303491563, 1e-17];                 // Theorem A(2): lim U
const A0 = { a11: [-4.6050730770, 2.00e-11], a12: [-32.654944823, 1.68e-10],
  a22: [-574.1837191274229778192, 2.57e-20], det: [1577.8125648, 3.32e-8] };   // Theorem A(3), delta = 0
const A1 = { a11: [-4.1975882788, 3.10e-11], a12: [-29.358573330, 4.18e-10],
  a22: [-531.4835619762162432111, 3.87e-20], det: [1369.0233421, 6.29e-8] };   // Theorem B(2), delta = 0.1
const B01 = [-24.05384388393319241265, 4.48e-21];         // Theorem B(3): b_0.1, (A.28)
const LABELS = { det0: '1577.81', det1: '1369.02', b01: '−24.054' };
function check() {
  const hi = ([m, r]) => m + r, lo = ([m, r]) => m - r;
  if (!(lo(LIM_U) > 0)) throw new Error('Theorem A(2): lim U > 0');
  for (const [name, A] of [['A', A0], ['B', A1]]) {
    if (!(hi(A.a11) < 0 && lo(A.det) > 0)) throw new Error(`Theorem ${name}: M negative definite`);
    const det = A.a11[0] * A.a22[0] - A.a12[0] ** 2;
    if (Math.abs(det - A.det[0]) > 1e-6) throw new Error(`Theorem ${name}: det = a11 a22 - a12^2 (${det})`);
  }
  if (!(hi(B01) < 0)) throw new Error('Theorem B(3): b_0.1 < 0');
  if (A0.det[0].toFixed(2) !== LABELS.det0 || A1.det[0].toFixed(2) !== LABELS.det1) throw new Error('det labels');
  if (B01[0].toFixed(3).replace('-', '−') !== LABELS.b01) throw new Error('b label');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings; ['δ'] = subscript; ['²', 'x'] = superscript 2 with subscript x beneath it.
function formula(x, y, parts, size, color, col = 'R', record = true, weight = 'normal') {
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
  if (record) TEXTS.push({ x: +x, y: +y, n, size, anchor: 'start', weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}">${body}</text>`;
}
const OPERATOR = ['B', ['δ'], ' = −Δ + V', ['δ']];

// ---- right: two stacks of certified facts (boxes), joined by the Theorem C bar, and the results that rest on them ----
const NX = 600, NW = 252, AX0 = NX + NW + 8, AX1 = 898, TX = 906;
const STACKS = [
  { top: 50, title: 'δ = 0 · Theorem A', facts: ['radial index exactly 2', 'no zero-energy resonance',
    '2×2 matrix negative definite', `(det ${LABELS.det0})`],
  chain: [['Hillairet–Raphaël Lemma 4.7', null], ['Smooth type II blow-up', 'Hillairet–Raphaël 2012, Thm 1.1'],
    ['Boosted travelling waves', 'Collot–Li 2026, Thm 1.1']], ys: [88, 122, 172] },
  { top: 226, title: 'δ = 0.1 · Theorem B', facts: ['indices 2, 1, 0 (l = 0, 1, ≥ 2)', `(A.27) det ${LABELS.det1} &gt; 0`,
    `(A.28) ${LABELS.b01} &lt; 0`, 'every kernel trivial'],
  chain: [['Collot–Li Lemma A.3 → Cor. A.4', null], ['Two collapsing solitons', 'Collot–Li 2026, Thm 1.2']], ys: [268, 302] },
];
const BOXH = 118;
// Chain geometry: a head line (13 px) with an optional source line 15 px below it; the small arrow between two items
// runs from just below the current item to just above the next head, so it never crosses a label.
const itemBottom = (y, sub) => y + (sub ? 22 : 7), nextTop = (y) => y - 14;
function stack(s) {
  let o = '';
  o += `<rect x="${NX}" y="${s.top}" width="${NW}" height="${BOXH}" rx="10" fill="${CERT}" fill-opacity="0.12" stroke="${CERT}" stroke-width="1.4"/>`;
  o += text(NX + 14, s.top + 22, s.title, 12.5, ink, 'start', 'bold', 'N');
  s.facts.forEach((t, i) => { o += text(NX + 14, s.top + 44 + 19 * i, t, 12, i === 3 && t.startsWith('(det') ? CERT : dim, 'start', 'normal', 'N'); });
  // arrow from the box to the first published result that rests on it
  const ay = s.ys[0] - 4;
  o += `<line x1="${AX0}" y1="${ay}" x2="${AX1 - 10}" y2="${ay}" stroke="${USE}" stroke-width="2.2"/>`;
  o += `<path d="M ${AX1} ${ay} L ${AX1 - 11} ${ay - 6} L ${AX1 - 11} ${ay + 6} Z" fill="${USE}"/>`;
  s.chain.forEach(([head, sub], i) => {
    const y = s.ys[i];
    o += text(TX, y, head, i === 0 ? 13 : 12.5, ink, 'start', 'bold', 'C');
    if (sub) o += text(TX, y + 15, sub, 10.5, dim, 'start', 'normal', 'C');
    if (i + 1 < s.chain.length) {
      const y0 = itemBottom(y, sub), y1 = nextTop(s.ys[i + 1]);
      o += `<line x1="${TX + 8}" y1="${y0}" x2="${TX + 8}" y2="${y1 - 6}" stroke="${USE}" stroke-width="1.6"/>`;
      o += `<path d="M ${TX + 8} ${y1} L ${TX + 4} ${y1 - 7} L ${TX + 12} ${y1 - 7} Z" fill="${USE}"/>`;
    }
  });
  return o;
}
function diagram() {
  let o = '';
  o += formula(NX, 34, OPERATOR, 16, CERT, 'R', true, 'bold');
  o += text(NX + 116, 34, 'CERTIFIED IN BALL ARITHMETIC', 10.5, CERT, 'start', 'bold', 'R');
  o += text(TX, 34, 'PUBLISHED RESULTS THAT REST ON IT', 10.5, USE, 'start', 'bold', 'C');
  for (const s of STACKS) o += stack(s);
  // Theorem C: a bar joining the two stacks
  const y0 = STACKS[0].top + BOXH, y1 = STACKS[1].top, bx = NX + 22;
  o += `<rect x="${bx - 4}" y="${y0}" width="8" height="${y1 - y0}" fill="${UNI}" fill-opacity="0.85"/>`;
  o += text(bx + 14, (y0 + y1) / 2 + 4, 'uniform for 0 ≤ δ ≤ 0.1 (Theorem C)', 12, UNI, 'start', 'bold', 'G');
  o += formula(NX, 372, ['V', ['δ'], ' = Q²(18Q − 12 − δ), where Q = 8/(8 + r²) is the ground state; index = number of negative directions'],
    10, faint, 'R');
  o += text(NX, 389, 'Proved here: the boxes, Lemma 4.7 and Lemma A.3. Later steps are cited, not re-checked.', 10, faint, 'start', 'normal', 'R');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, 1192], C: [TX - 2, W - 8], N: [NX + 6, NX + NW - 4], G: [NX + 6, TX - 8] };
  for (const t of TEXTS) {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // the facts stay inside their boxes, and the right-hand chains of the two stacks do not overlap
  for (const s of STACKS) {
    const last = s.top + 44 + 19 * (s.facts.length - 1);
    if (last + 6 > s.top + BOXH) throw new Error('facts leave the box: ' + s.title);
  }
  for (const s of STACKS) s.chain.forEach(([, sub], i) => {
    if (i + 1 < s.chain.length && nextTop(s.ys[i + 1]) - 6 - itemBottom(s.ys[i], sub) < 6) throw new Error('chain arrow too short: ' + s.title);
  });
  const endA = STACKS[0].ys[STACKS[0].ys.length - 1] + 18, topB = STACKS[1].ys[0] - 13;
  if (endA + 8 > topB) throw new Error('right-hand chains overlap');
  if (STACKS[1].top + BOXH + 4 > 372 - 10) throw new Error('lower box meets the footnote');
}

function render() {
  let s = '';
  s += text(40, 70, 'The numerical step,', 30, ink, 'start', 'bold');
  s += text(40, 106, 'now a proof', 30, ink, 'start', 'bold');
  const body = ['In four dimensions the focusing wave equation has',
    'solutions that blow up in finite time by concentrating',
    'its ground state. Two constructions of such solutions,',
    'by Hillairet and Raphaël (2012) and by Collot and Li',
    '(2026), depend on spectral facts about one linear',
    'operator that had been checked only numerically. Those',
    'facts are proved here with ball arithmetic, and they stay',
    'true for every value of the perturbation parameter',
    'between the two papers’ cases.'];
  body.forEach((l, i) => { s += text(40, 146 + 20.5 * i, l, 15, ink); });
  s += text(40, 340, 'Computer-assisted (ball arithmetic). Only the numerical steps', 12, dim);
  s += text(40, 356, 'are certified; the rest of both papers was not re-checked.', 12, dim);
  s += text(40, 372, 'AI-assisted; not peer reviewed.', 12, dim);
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the spectral conditions behind two constructions of blow-up for the four-dimensional energy-critical wave equation. Headline: The numerical step, now a proof. Text: in four dimensions the focusing wave equation has solutions that blow up in finite time by concentrating its ground state; two constructions of such solutions, by Hillairet and Raphael (2012) and by Collot and Li (2026), depend on spectral facts about one linear operator that had been checked only numerically; those facts are proved here with ball arithmetic, and they stay true for every value of the perturbation parameter between the two papers\' cases. A note says the proofs are computer-assisted with ball arithmetic, that only the numerical steps are certified and the rest of both papers was not re-checked, and that the work is AI-assisted and not peer reviewed. Right, a diagram headed by the operator B_delta = -Delta + V_delta, certified in ball arithmetic. Two boxes of certified facts: for delta = 0 (Theorem A), radial index exactly 2, no zero-energy resonance, and a negative definite 2 by 2 matrix with determinant 1577.81; for delta = 0.1 (Theorem B), indices 2, 1, 0 in the classes l = 0, 1, 2 and above, condition (A.27) with determinant 1369.02 > 0, condition (A.28) with value -24.054 < 0, and every kernel trivial. A violet bar joins the two boxes: uniform for 0 <= delta <= 0.1 (Theorem C). Orange arrows lead from the boxes to the published results that rest on them: from delta = 0 to Hillairet-Raphael Lemma 4.7, then smooth type II blow-up (Hillairet-Raphael 2012, Theorem 1.1), then boosted travelling waves (Collot-Li 2026, Theorem 1.1); from delta = 0.1 to Collot-Li Lemma A.3 and Corollary A.4, then two collapsing solitons (Collot-Li 2026, Theorem 1.2). A footnote defines V_delta = Q^2(18Q - 12 - delta), with the ground state Q = 8/(8 + r^2), and the index as the number of negative directions, and says that the boxes, Lemma 4.7 and Lemma A.3 are proved here while the later steps are cited and were not re-checked.';

// Thumbnail hero: the two boxes, the bar and the arrows with short, large labels (no small text).
const thumbnailHero = () => {
  check();
  let o = '';
  const rows = [['δ = 0', `det ${LABELS.det0}`, 'HR blow-up', 60], ['δ = 0.1', `${LABELS.b01} &lt; 0`, 'two solitons', 226]];
  for (const [d, v, head, y] of rows) {
    o += `<rect x="8" y="${y - 44}" width="272" height="88" rx="12" fill="${CERT}" fill-opacity="0.13" stroke="${CERT}" stroke-width="2"/>`;
    o += `<text x="24" y="${y - 10}" fill="${ink}" font-family="${SANS}" font-size="22" font-weight="bold">${d}</text>`;
    o += `<text x="24" y="${y + 24}" fill="${CERT}" font-family="${SANS}" font-size="20">${v}</text>`;
    o += `<line x1="290" y1="${y}" x2="336" y2="${y}" stroke="${USE}" stroke-width="3"/><path d="M 350 ${y} L 336 ${y - 8} L 336 ${y + 8} Z" fill="${USE}"/>`;
    o += `<text x="360" y="${y + 8}" fill="${ink}" font-family="${SANS}" font-size="24" font-weight="bold">${head}</text>`;
  }
  o += `<rect x="30" y="104" width="10" height="78" fill="${UNI}"/><text x="52" y="150" fill="${UNI}" font-family="${SANS}" font-size="18" font-weight="bold">every 0 ≤ δ ≤ 0.1</text>`;
  return `<div class="eq-label">ENERGY-CRITICAL WAVE · 4D · SPECTRAL CONDITIONS</div>
  <svg viewBox="0 0 560 290" style="width:100%;height:200px" aria-label="Two stacks of certified spectral facts, joined by a bar for every delta between 0 and 0.1, with arrows to the blow-up results of Hillairet-Raphael and Collot-Li that rest on them.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">the numerical step, now a proof</div>
  <div class="note">computer-assisted · rest of both papers not re-checked · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
