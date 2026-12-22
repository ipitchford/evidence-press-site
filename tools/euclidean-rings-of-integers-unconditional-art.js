'use strict';
// Banner for euclidean-rings-of-integers-unconditional (DOI 10.5281/zenodo.25540640).
// "This image helps the reader understand" how a Lean proof of the extended Riemann hypothesis turns Weinberger's and
// Lenstra's conditional theorems on Euclidean rings into unconditional ones: the chain of the note's argument, step by step,
// and (as an illustration only) the primitive-root counts for Q(sqrt 14) quoted in Section 6.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules, most
// recently levin-may-conjecture-delay-two-art.js). Sources: Sections 1-5 of the note (Lean statement, Proposition 4,
// Theorem 1, Theorems A and B) and verify/expected/check-2000000.txt (counts by q mod 8).
// check() verifies the illustration counts and ratios, that eps = 15 + 4 sqrt 14 is a unit and that 2 eps = (4 + sqrt 14)^2.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const LEAN = '#9fb7f0', STEP = '#6cc3c0', GOAL = '#f0c987', BAR = '#e8a26a';
const colors = [LEAN, STEP, GOAL, BAR];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// verify/expected/check-2000000.txt: split primes q <= 2,000,000 at which eps is a primitive root, by q mod 8
const COUNTS = [{ r: 1, good: 0, n: 18495 }, { r: 3, good: 13622, n: 18663 }, { r: 5, good: 14295, n: 18639 }, { r: 7, good: 0, n: 18640 }];
const TOTAL = { good: 27917, n: 74437 };

const STEPS = [ // the note's chain of argument
  { col: LEAN, head: 'Lean ERH, every number field F', sub: ['zeros of ζ_F with Re s > 0 lie on Re s = ½', '(Alpöge–Anonymous–Claude, December 2026)'] },
  { col: STEP, head: 'Kummer fields L_n = K(ζ_n, W^(1/n))', sub: ['primes splitting completely: Li(x)/[L_n:K]', 'with error O(√x log nx)   (Proposition 4)'] },
  { col: STEP, head: 'Hooley’s argument over K   (Theorem 1)', sub: ['units generate (O_K/p)^× for a positive', 'density of primes p (Lenstra’s density a)'] },
  { col: GOAL, head: 'Euclidean   (Theorems A and B)', sub: ['via Lenstra (9.1) and Graves (2013):', 'O_K Euclidean ⇔ principal ideal domain'] }];

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (15 * 15 - 14 * 16 !== 1) throw new Error('eps = 15 + 4 sqrt 14 is a unit');
  if ((4 * 4 + 14) !== 2 * 15 || 2 * 4 !== 2 * 4) throw new Error('(4 + sqrt 14)^2 = 30 + 8 sqrt 14 = 2 eps');
  if (COUNTS.reduce((a, c) => a + c.n, 0) !== TOTAL.n || COUNTS.reduce((a, c) => a + c.good, 0) !== TOTAL.good) throw new Error('totals');
  const ratio = (c) => c.good / c.n;
  if ((ratio(TOTAL)).toFixed(4) !== '0.3750' || ratio(COUNTS[1]).toFixed(4) !== '0.7299' || ratio(COUNTS[2]).toFixed(4) !== '0.7669') throw new Error('ratios');
  if (STEPS.length !== 4) throw new Error('four steps');
  return true;
}

// ---- right: the chain of argument ----
const BX = 568, BW = 360, BH = 66, GAP = 24, BY0 = 22;
function chain(w = 1, labels = true) {
  let o = '';
  STEPS.forEach((s, k) => {
    const y = BY0 + k * (BH + GAP);
    o += `<rect x="${BX}" y="${y}" width="${BW}" height="${BH}" rx="8" fill="${s.col}" fill-opacity="0.12" stroke="${s.col}" stroke-width="${f(1.4 * w)}"/>`;
    if (labels) {
      o += text(BX + 14, y + 22, s.head, 13.5, s.col, 'start', 'bold', 'R');
      o += text(BX + 14, y + 41, s.sub[0], 12, ink, 'start', 'normal', 'R');
      o += text(BX + 14, y + 57, s.sub[1], 12, dim, 'start', 'normal', 'R');
    }
    if (k < STEPS.length - 1) {
      const ax = BX + BW / 2, y0 = y + BH + 3, y1 = y + BH + GAP - 3;
      o += `<line x1="${ax}" y1="${y0}" x2="${ax}" y2="${y1 - 6}" stroke="${dim}" stroke-width="${f(1.6 * w)}"/>`;
      o += `<path d="M${f(ax - 5)} ${f(y1 - 7)} L${f(ax + 5)} ${f(y1 - 7)} L${ax} ${y1} Z" fill="${dim}"/>`;
    }
  });
  return o;
}

// ---- far right: the illustration of Section 6 ----
const CX0 = 978, CX1 = 1180, CY0 = 150, CY1 = 300;
function bars(w = 1, labels = true) {
  const bw = 34, step = (CX1 - CX0) / COUNTS.length;
  let o = `<line x1="${CX0}" y1="${CY1}" x2="${CX1}" y2="${CY1}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  COUNTS.forEach((c, k) => {
    const x = CX0 + step * k + (step - bw) / 2, h = (CY1 - CY0) * c.good / c.n;
    if (h > 0) o += `<rect x="${f(x)}" y="${f(CY1 - h)}" width="${bw}" height="${f(h)}" fill="${BAR}" fill-opacity="0.9"/>`;
    if (labels) {
      o += text(f(x + bw / 2), f(CY1 - h - 6), (c.good / c.n).toFixed(2), 11.5, h > 0 ? BAR : dim, 'middle', 'bold', 'C');
      o += text(f(x + bw / 2), CY1 + 16, String(c.r), 11.5, dim, 'middle', 'normal', 'C');
    }
  });
  return o;
}
function panelC() {
  let o = text(958, 40, 'Illustration, not evidence', 13, ink, 'start', 'bold', 'C');
  o += text(958, 60, 'K = Q(√14), unit ε = 15 + 4√14:', 11.5, dim, 'start', 'normal', 'C');
  o += text(958, 76, 'share of split primes q ≤ 2·10⁶', 11.5, dim, 'start', 'normal', 'C');
  o += text(958, 92, 'at which ε is a primitive root,', 11.5, dim, 'start', 'normal', 'C');
  o += text(958, 108, 'by q mod 8 (overall 0.375)', 11.5, dim, 'start', 'normal', 'C');
  o += bars();
  o += text(1079, CY1 + 34, 'q mod 8', 11.5, dim, 'middle', 'normal', 'C');
  o += text(958, 360, 'Zeros where 2 is a square mod q:', 11.5, dim, 'start', 'normal', 'C');
  o += text(958, 376, '2ε = (4 + √14)². Lenstra’s density', 11.5, dim, 'start', 'normal', 'C');
  o += text(958, 392, 'accounts for such entanglement.', 11.5, dim, 'start', 'normal', 'C');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 545], R: [BX, BX + BW], C: [950, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.25 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Principal means Euclidean,', 27, ink, 'start', 'bold');
  s += text(40, 106, 'with no hypothesis left', 27, ink, 'start', 'bold');
  s += text(40, 150, 'In every number field with infinitely many units,', 15, ink);
  s += text(40, 171, 'the ring of integers is Euclidean exactly when it', 15, ink);
  s += text(40, 192, 'is a principal ideal domain. Weinberger proved this', 15, ink);
  s += text(40, 213, 'in 1973 assuming Riemann hypotheses for certain', 15, ink);
  s += text(40, 234, 'zeta functions; a Lean proof of the extended Riemann', 15, ink);
  s += text(40, 255, 'hypothesis for every number field now supplies them.', 15, ink);
  s += text(40, 306, 'Relative to that Lean proof, which was not rebuilt here. AI-assisted,', 12, dim);
  s += text(40, 322, 'internally checked; not peer reviewed; the deduction is not formalised.', 12, dim);
  s += text(40, 338, 'No new idea or priority is claimed.', 12, dim);
  s += chain();
  s += panelC();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a note showing that Weinberger’s theorem on Euclidean rings of integers, and Lenstra’s extensions, hold without unproved hypotheses relative to a Lean proof of the extended Riemann hypothesis. Headline: Principal means Euclidean, with no hypothesis left. Text: in every number field with infinitely many units, the ring of integers is Euclidean exactly when it is a principal ideal domain; Weinberger proved this in 1973 assuming Riemann hypotheses for certain zeta functions, and a Lean proof of the extended Riemann hypothesis for every number field now supplies them. A note says the result is relative to that Lean proof, which was not rebuilt; it is AI-assisted, internally checked, not peer reviewed, the deduction is not formalised, and no new idea or priority is claimed. Right, a chain of four boxes joined by downward arrows: Lean ERH for every number field F, zeros of zeta_F with positive real part on the critical line (Alpöge–Anonymous–Claude, December 2026); Kummer fields L_n = K(zeta_n, W^(1/n)), primes splitting completely counted as Li(x)/[L_n:K] with error O(√x log nx), Proposition 4; Hooley’s argument over K, Theorem 1, units generate the residue field’s unit group for a positive density of primes; Euclidean, Theorems A and B, via Lenstra (9.1) and Graves (2013), O_K Euclidean if and only if a principal ideal domain. Far right, an illustration labelled not evidence: for Q(√14) and the unit 15 + 4√14, bars give the share of split primes up to two million at which the unit is a primitive root, by q mod 8: 0 for 1, 0.73 for 3, 0.77 for 5, 0 for 7, overall 0.375; the zeros occur where 2 is a square because 2ε = (4 + √14)², the kind of entanglement Lenstra’s density accounts for.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">WEINBERGER · LENSTRA · LEAN ERH</div>
  <svg viewBox="560 14 376 372" style="width:100%;height:200px" aria-label="Chain of the argument: Lean extended Riemann hypothesis, split primes in Kummer fields, Hooley density over K, Euclidean rings."><rect x="560" y="14" width="376" height="372" fill="${GROUND}"/>${chain(1.4, false)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">O_K Euclidean ⇔ PID</div>
  <div class="note">unit rank ≥ 1 · relative to the Lean ERH · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
