'use strict';
// Banner for klein-gordon-three-point-oscillators.
// "This image helps the reader understand" how three point oscillators on a massive Klein-Gordon string can hold
// infinitely many radiating harmonics: in the explicit trapped wave of Theorem 5.1 (F1 = F3 = v/(1+v^2), Omega = 3/2,
// equal gaps d = pi, q1 = q3 = (1/2) cos(Omega t)) every harmonic j >= 3 lies above the threshold 2, vanishes outside
// [x1, x3] and is a sine wave sin(k_j (x - x1)) between x1 and x2, reflected in x2, so it vanishes again at x3; the
// harmonic j = 1 lies below the threshold and decays outside like exp(-kappa |x - x1|), kappa = sqrt(4 - Omega^2).
// Lower right, the three verdicts of the paper: unequal gaps (Theorem 3.1) and equal gaps with a meromorphic middle
// force (Theorems 4.2, 4.3) allow only static solutions; equal gaps with a real-analytic middle force can trap
// (Theorems 5.1, 5.3).
// Layout: house banner layout (headline, plain statement and caveat on the left; labelled diagram on the right),
// with the module structure, text helpers and column checks of phi4-kink-secant-speeds-pointwise-relaxation-art.js.
// Source: paper/threesite.tex, Section 2 (rows u_j, threshold |j| Omega >= 2, k_j = sqrt(Omega^2 j^2 - 4)), Section 5
// (Theorem 5.1 and its proof: rows solved from x1 and reflected in x2), Theorems 3.1, 4.2, 4.3, 5.3.
// check() verifies the numbers drawn. Row amplitudes are normalised to the same height (the true amplitudes fall like
// rho^j / k_j, rho = sqrt5 - 2); the footnote says so.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', GOLD = '#f0c674', ROSE = '#e8a0a8';
const colors = [PROVED, GOLD, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const OMEGA = 1.5, D = Math.PI;
const kOf = (j) => Math.sqrt(OMEGA * OMEGA * j * j - 4);
const KAPPA = Math.sqrt(4 - OMEGA * OMEGA);    // decay rate of the j = 1 row outside, 1.3229
const K3 = kOf(3), K5 = kOf(5);                // 4.0311, 7.2284
const X1 = -D, X2 = 0, X3 = D, XMAX = 1.75 * D;

// string panel, x to scale
const SX0 = 600, SX1 = 1184;
const SX = (x) => SX0 + (SX1 - SX0) * (x + XMAX) / (2 * XMAX);
const ROWS = { j1: 86, j3: 140, j5: 192 };     // baselines of the three rows
const AMP = 18;
const HEAD1 = 30, XLAB = 58, HEAD2 = 250;
const BOX = { y: 262, h: 86, x: [586, 790, 994], w: 196 };
const FOOT = [366, 380, 394];

// row profiles (unit height): j >= 3 vanishes outside and is sin(k_j (x - x1)) on [x1, x2], reflected in x2
const rowHigh = (k) => (x) => {
  if (x <= X1 || x >= X3) return 0;
  const y = x <= X2 ? x - X1 : (2 * X2 - x) - X1;
  return Math.sin(k * y);
};
const tail = (x) => Math.exp(-KAPPA * (x <= X1 ? X1 - x : x - X3)); // used only outside [x1, x3]

function check() {
  if (Math.abs(KAPPA - Math.sqrt(1.75)) > 1e-12 || Math.abs(KAPPA - 1.3229) > 5e-5) throw new Error('kappa');
  if (Math.abs(K3 - Math.sqrt(16.25)) > 1e-12 || Math.abs(K5 - Math.sqrt(52.25)) > 1e-12) throw new Error('k_j');
  // threshold: j = 1 below 2, j >= 3 above
  if (!(1 * OMEGA < 2 && 3 * OMEGA >= 2)) throw new Error('threshold');
  // equal gaps and the reflection: each high row vanishes at x1 and x3 and is continuous at x2
  if (Math.abs(X2 - X1 - (X3 - X2)) > 1e-12) throw new Error('gaps');
  for (const k of [K3, K5]) {
    const g = rowHigh(k);
    if (Math.abs(g(X1 + 1e-9)) > 1e-6 || Math.abs(g(X3 - 1e-9)) > 1e-6) throw new Error('row ends');
    if (Math.abs(g(X2 - 1e-9) - g(X2 + 1e-9)) > 1e-6) throw new Error('row continuity');
  }
  // the j = 1 tail decays by the factor exp(-kappa * 0.75 pi) at the panel edge
  if (!(tail(-XMAX) < 0.05 && Math.abs(tail(X1) - 1) < 1e-12)) throw new Error('tail');
  // rho = sqrt5 - 2 and (sqrt5 + 2) rho = 1 (amplitude ratio quoted in the footnote)
  const rho = Math.sqrt(5) - 2;
  if (Math.abs((Math.sqrt(5) + 2) * rho - 1) > 1e-12) throw new Error('rho');
  // layout rows
  if (!(ROWS.j1 - AMP > HEAD1 + 12 && ROWS.j5 + AMP < HEAD2 - 6 && HEAD2 < BOX.y - 4 && BOX.y + BOX.h < FOOT[0] - 10)) throw new Error('rows');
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
const path = (g, base, a, b, n = 400) => {
  const p = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; p.push(`${f(SX(x))} ${f(base - AMP * g(x))}`); }
  return 'M ' + p.join(' L ');
};

function diagram() {
  let o = '';
  o += text(586, HEAD1, 'THE TRAPPED WAVE OF THEOREM 5.1, ROW BY ROW (Ω = 3/2, equal gaps d = π, x to scale)', 10.5, PROVED, 'start', 'bold', 'R');
  // the three points and the region between them
  o += `<rect x="${f(SX(X1))}" y="${XLAB + 6}" width="${f(SX(X3) - SX(X1))}" height="${ROWS.j5 + AMP + 4 - XLAB - 6}" fill="${PROVED}" fill-opacity="0.07" stroke="none"/>`;
  for (const [x, lab] of [[X1, 'x₁'], [X2, 'x₂'], [X3, 'x₃']]) {
    o += `<line x1="${f(SX(x))}" y1="${XLAB + 6}" x2="${f(SX(x))}" y2="${ROWS.j5 + AMP + 4}" stroke="${dim}" stroke-width="0.8" stroke-dasharray="2 3"/>`;
    o += text(f(SX(x)), XLAB, lab, 11, dim, 'middle', 'bold', 'P');
  }
  // baselines
  for (const b of Object.values(ROWS)) o += `<line x1="${SX0}" y1="${b}" x2="${SX1}" y2="${b}" stroke="${faint}" stroke-width="0.6"/>`;
  // j = 1: below threshold, decays outside (drawn only outside the points)
  o += `<path d="${path(tail, ROWS.j1, -XMAX, X1, 120)}" fill="none" stroke="${GOLD}" stroke-width="2.2"/>`;
  o += `<path d="${path(tail, ROWS.j1, X3, XMAX, 120)}" fill="none" stroke="${GOLD}" stroke-width="2.2"/>`;
  o += formula(f(SX(X2)), ROWS.j1 - 4, ['j = 1, below the threshold: decays outside at rate √(4 − Ω²) = 1.32'], 10.5, GOLD, 'P', 'middle', 'bold');
  // j = 3 and j = 5: above threshold, zero outside, trapped between x1 and x3
  for (const [k, b, lab] of [[K3, ROWS.j3, 'j = 3'], [K5, ROWS.j5, 'j = 5']]) {
    o += `<path d="${path(rowHigh(k), b, -XMAX, XMAX, 600)}" fill="none" stroke="${PROVED}" stroke-width="2.2"/>`;
    o += text(SX0 + 2, b - 6, lab, 10.5, PROVED, 'start', 'bold', 'P');
  }
  o += formula(SX1, ROWS.j3 - 6, ['k', ['3'], ' = 4.03'], 10.5, PROVED, 'P', 'end', 'bold');
  o += formula(SX1, ROWS.j5 - 6, ['k', ['5'], ' = 7.23 …'], 10.5, PROVED, 'P', 'end', 'bold');
  o += text(SX1, ROWS.j5 + AMP + 18, 'every j ≥ 3: above the threshold, zero outside', 10.5, PROVED, 'end', 'bold', 'P');
  o += text(586, HEAD2, 'WHEN CAN THREE POINTS TRAP THEM? (outer forces rational, not polynomials)', 10.5, PROVED, 'start', 'bold', 'R');
  const boxes = [
    [ROSE, ['unequal gaps,', 'any middle force'], 'only static', 'Theorem 3.1'],
    [ROSE, ['equal gaps, middle force', 'meromorphic on ℂ'], 'only static', 'Theorems 4.2, 4.3'],
    [PROVED, ['equal gaps, middle force', 'real-analytic on ℝ'], 'can trap, any gap', 'Theorems 5.1, 5.3']];
  boxes.forEach(([c, l, v, th], i) => {
    const x = BOX.x[i];
    o += `<rect x="${x}" y="${BOX.y}" width="${BOX.w}" height="${BOX.h}" rx="6" fill="${c}" fill-opacity="0.08" stroke="${c}" stroke-width="1.2"/>`;
    o += text(x + 10, BOX.y + 20, l[0], 11, ink, 'start', 'normal', 'B');
    o += text(x + 10, BOX.y + 36, l[1], 11, ink, 'start', 'normal', 'B');
    o += text(x + 10, BOX.y + 58, v, 14, c, 'start', 'bold', 'B');
    o += text(x + 10, BOX.y + 77, th, 10, dim, 'start', 'normal', 'B');
  });
  const FN = [
    ['Equation u', ['tt'], ' − u', ['xx'], ' + 4u = forces at x', ['1'], ', x', ['2'], ', x', ['3'], '; row j: the harmonic e', ['ijΩt', '^'], ', above the threshold when |j|Ω ≥ 2.'],
    ['Outer force v/(1 + v²), q', ['1'], ' = q', ['3'], ' = ½ cos Ωt. Each row drawn at the same height (true heights fall like (√5 − 2)', ['j', '^'], '/j);'],
    ['the j = 1 row is drawn only outside the points. Static solutions may exist in every case.']];
  FN.forEach((p, i) => { o += formula(586, FOOT[i], p, 10, faint, 'F'); });
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], P: [596, W - 8], F: [580, W - 8], B: [586, W - 8] };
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
    if (t.col === 'B') { // inside its box
      const i = BOX.x.findIndex((x) => t.x >= x && t.x < x + BOX.w);
      if (i < 0 || b.x1 > BOX.x[i] + BOX.w - 4) throw new Error('label leaves its box: ' + t.s);
    }
  }
  const right = TEXTS.filter((t) => t.col !== 'L').map(box);
  for (let i = 0; i < right.length; i++) for (let j = i + 1; j < right.length; j++) {
    const a = right[i], b = right[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
}

function render() {
  let s = '';
  s += text(40, 64, 'Three point oscillators can', 27, ink, 'start', 'bold');
  s += text(40, 98, 'trap infinitely many harmonics', 27, ink, 'start', 'bold');
  s += text(40, 128, 'when they can, and when they cannot, proved', 16, PROVED);
  const body = ['A massive string radiates every harmonic above a threshold.',
    'With rational, nonpolynomial forces at the two outer points',
    'and unequal gaps, or a meromorphic middle force, nothing but',
    'a static state survives. A real-analytic middle force can',
    'hold a wave whose radiating harmonics all stay inside.'];
  body.forEach((l, i) => { s += text(40, 166 + 22 * i, l, 16, ink); });
  const caveat = ['Exactly periodic solutions only; the Komech–Komech question on',
    'attraction for nonpolynomial forces is not answered in general.',
    'Analytic proofs; example checked in ball arithmetic; AI-assisted',
    'adversarial review; not peer reviewed.'];
  caveat.forEach((l, i) => { s += text(40, 332 + 16 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on time-periodic waves trapped by three nonlinear point oscillators in a one-dimensional Klein-Gordon field. Headline: Three point oscillators can trap infinitely many harmonics. Below it: when they can, and when they cannot, proved. Text: a massive string radiates every harmonic above a threshold; with rational, nonpolynomial forces at the two outer points and unequal gaps, or a meromorphic middle force, nothing but a static state survives; a real-analytic middle force can hold a wave whose radiating harmonics all stay inside. A note says that only exactly periodic solutions are treated, that the Komech-Komech question on attraction for nonpolynomial forces is not answered in general, and that the proofs are analytic, the example checked in ball arithmetic, the work checked by AI-assisted adversarial review and not peer reviewed. Upper right, the trapped wave of Theorem 5.1 row by row, with frequency 3/2, equal gaps pi and x to scale: three dashed vertical lines mark the points x1, x2 and x3, with the region between them shaded. The row j = 1, below the threshold, is drawn in gold only outside the points, decaying at rate sqrt(4 - Omega^2) = 1.32. The rows j = 3 and j = 5, above the threshold, are drawn in teal: they are zero outside the points and oscillate between them as sine waves that start at x1, are mirrored in x2 and return to zero at x3, with wavenumbers 4.03 and 7.23; a label says that every row j >= 3 lies above the threshold and is zero outside. Lower right, three boxes answer when three points can trap them, with rational, nonpolynomial outer forces: unequal gaps with any middle force, only static (Theorem 3.1); equal gaps with a middle force meromorphic on the complex plane, only static (Theorems 4.2 and 4.3); equal gaps with a middle force real-analytic on the real line, can trap, for any gap (Theorems 5.1 and 5.3). Footnotes: the equation u_tt - u_xx + 4u equals the forces at the three points; row j is the harmonic exp(i j Omega t), above the threshold when |j| Omega >= 2; the outer force is v/(1 + v^2) with q1 = q3 = (1/2) cos(Omega t); each row is drawn at the same height, while the true heights fall like (sqrt 5 - 2)^j / j; the j = 1 row is drawn only outside the points; static solutions may exist in every case.';

// Thumbnail hero: the three points with one trapped row between them and the decaying tails outside.
const thumbnailHero = () => {
  check();
  const x = (t) => 280 + 70 * t, base = 120, amp = 60;
  const g = rowHigh(K3);
  const p = []; for (let i = 0; i <= 400; i++) { const t = X1 + (X3 - X1) * i / 400; p.push(`${f(x(t))} ${f(base - amp * g(t))}`); }
  let o = `<rect x="${f(x(X1))}" y="40" width="${f(x(X3) - x(X1))}" height="160" fill="${PROVED}" fill-opacity="0.12"/>`;
  o += `<line x1="20" y1="${base}" x2="540" y2="${base}" stroke="${faint}" stroke-width="1.5"/>`;
  o += `<path d="M ${p.join(' L ')}" fill="none" stroke="${PROVED}" stroke-width="5"/>`;
  for (const [a, b] of [[-XMAX - 0.5, X1], [X3, XMAX + 0.5]]) {
    const q = []; for (let i = 0; i <= 80; i++) { const t = a + (b - a) * i / 80; q.push(`${f(x(t))} ${f(base - 50 * tail(t))}`); }
    o += `<path d="M ${q.join(' L ')}" fill="none" stroke="${GOLD}" stroke-width="4"/>`;
  }
  for (const t of [X1, X2, X3]) o += `<circle cx="${f(x(t))}" cy="${base}" r="9" fill="${ink}"/>`;
  return `<div class="eq-label">KLEIN–GORDON · THREE POINT OSCILLATORS</div>
  <svg viewBox="0 0 560 240" style="width:100%;height:200px" aria-label="Three points on a line with a sine wave trapped between the outer two and vanishing outside, and a decaying curve outside each outer point.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">radiating harmonics, all trapped</div>
  <div class="note">equal gaps · real-analytic middle force · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
