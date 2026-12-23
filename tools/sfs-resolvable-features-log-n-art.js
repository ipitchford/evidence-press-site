'use strict';
// Banner for sfs-resolvable-features-log-n (DOI 10.5281/zenodo.25551231).
// "This image helps the reader understand" that the number of population-history features a site-frequency spectrum can
// resolve grows like the logarithm of the sample size, with a slope set by the noise level through the symbol
// 2 pi omega / sinh(pi omega), and how closely exact eigenvalue counts up to n = 6400 follow that law.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules, most
// recently continuous-skolem-schanuel-unconditional-art.js). Sources: Theorem 1 and its table (omega_eta, slopes),
// Section 5 (exact counts, n = 10 to 6400; expected/counts_*.txt of the release) and Section 6 (limitations).
// check() recomputes omega_eta from the symbol, the slopes omega_eta/pi, and the count-minus-law band [0.8, 2.8].
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2', grid = '#3a4250';
const E2 = '#a9d48c', E4 = '#6cc3c0', E6 = '#e8a26a', SYM = '#b9a3e3';
const colors = [E2, E4, E6, SYM];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Theorem 1 table: eta, omega_eta, slope omega_eta/pi.
const ETAS = [
  { eta: 1e-2, label: 'η = 10⁻²', omega: 2.57226, slope: 0.81877, col: E2 },
  { eta: 1e-4, label: 'η = 10⁻⁴', omega: 4.19372, slope: 1.33490, col: E4 },
  { eta: 1e-6, label: 'η = 10⁻⁶', omega: 5.76064, slope: 1.83367, col: E6 }];
// Section 5: exact eigenvalue counts of the Fisher matrix at eta = 1e-2, 1e-4, 1e-6 (expected/counts_*.txt).
const COUNTS = [[10, [3, 5, 6]], [20, [4, 6, 8]], [40, [4, 7, 9]], [80, [5, 8, 10]], [160, [5, 9, 12]], [200, [6, 9, 12]],
  [400, [6, 10, 13]], [800, [7, 11, 15]], [1600, [7, 12, 16]], [3200, [8, 13, 17]], [6400, [8, 14, 18]]];

const sym = (w) => (w === 0 ? 2 : 2 * Math.PI * w / Math.sinh(Math.PI * w));
function omegaOf(eta) { let a = 0, b = 50; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (sym(m) > eta) a = m; else b = m; } return (a + b) / 2; }

function check() {
  for (const e of ETAS) {
    const w = omegaOf(e.eta);
    if (Math.abs(w - e.omega) > 1e-4) throw new Error('omega_eta ' + e.label);
    if (Math.abs(w / Math.PI - e.slope) > 1e-4) throw new Error('slope ' + e.label);
  }
  let lo = Infinity, hi = -Infinity;
  for (const [n, c] of COUNTS) ETAS.forEach((e, k) => { const d = c[k] - e.slope * Math.log(n); lo = Math.min(lo, d); hi = Math.max(hi, d); });
  if (lo < 0.8 - 0.01 || hi > 2.8 + 0.01) throw new Error(`count minus law outside [0.8, 2.8]: ${lo} ${hi}`);
  if (Math.abs(ETAS[1].slope * Math.LN2 - 0.925) > 0.001) throw new Error('per doubling at 1e-4');
  return true;
}

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- centre right: count against ln n ----
const PX0 = 600, PX1 = 990, PY0 = 330, PY1 = 52, LX0 = 2, LX1 = 9.3, CMAX = 19;
const px = (l) => PX0 + (l - LX0) / (LX1 - LX0) * (PX1 - PX0);
const py = (c) => PY0 - c / CMAX * (PY0 - PY1);
function plot(w = 1, labels = true) {
  let o = '';
  for (const c of [5, 10, 15]) o += `<line x1="${PX0}" y1="${f(py(c))}" x2="${PX1}" y2="${f(py(c))}" stroke="${grid}" stroke-width="${f(0.8 * w)}"/>`;
  o += `<line x1="${PX0}" y1="${PY0}" x2="${PX1}" y2="${PY0}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  o += `<line x1="${PX0}" y1="${PY0}" x2="${PX0}" y2="${PY1}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  ETAS.forEach((e, k) => {
    o += `<line x1="${f(px(LX0))}" y1="${f(py(e.slope * LX0))}" x2="${f(px(LX1))}" y2="${f(py(e.slope * LX1))}" stroke="${e.col}" stroke-width="${f(1.8 * w)}" stroke-opacity="0.9"/>`;
    for (const [n, c] of COUNTS) o += `<circle cx="${f(px(Math.log(n)))}" cy="${f(py(c[k]))}" r="${f(3.6 * w)}" fill="${GROUND}" stroke="${e.col}" stroke-width="${f(1.6 * w)}"/>`;
  });
  if (labels) {
    for (const [n, s] of [[10, '10'], [100, '100'], [1000, '1,000']]) {
      const x = px(Math.log(n));
      o += `<line x1="${f(x)}" y1="${PY0}" x2="${f(x)}" y2="${PY0 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
      o += text(f(x), PY0 + 19, s, 11, dim, 'middle', 'normal', 'R');
    }
    o += text(f(px(Math.log(6400))), PY0 + 19, '6,400', 11, dim, 'middle', 'normal', 'R');
    for (const c of [0, 5, 10, 15]) o += text(PX0 - 6, f(py(c) + 4), String(c), 11, dim, 'end', 'normal', 'R');
    o += text(795, PY0 + 40, 'genomes in the sample, n (log scale)', 12, dim, 'middle', 'normal', 'R');
    o += text(PX0, 36, 'Resolvable features (eigenvalues above η)', 13, ink, 'start', 'bold', 'R');
    ETAS.slice().reverse().forEach((e, k) => {
      o += text(PX0 + 14, 74 + k * 18, `${e.label}: slope ${e.slope.toFixed(3)} per unit of ln n`, 12, e.col, 'start', 'bold', 'R');
    });
    o += text(PX0 + 14, 128, 'lines: the law c(η) · ln n · circles: exact counts', 11, dim, 'start', 'normal', 'R');
  }
  return o;
}

// ---- far right: the symbol ----
const SX0 = 1030, SX1 = 1180, SY0 = 200, SY1 = 92, WMAX = 7;
const sx = (w) => SX0 + w / WMAX * (SX1 - SX0);
const sy = (v) => SY0 - v / 2 * (SY0 - SY1);
function symbol(w = 1, labels = true) {
  let o = `<line x1="${SX0}" y1="${SY0}" x2="${SX1}" y2="${SY0}" stroke="${dim}" stroke-width="${f(1.1 * w)}"/>`;
  o += `<line x1="${SX0}" y1="${SY0}" x2="${SX0}" y2="${SY1 - 6}" stroke="${dim}" stroke-width="${f(1.1 * w)}"/>`;
  o += `<line x1="${SX0}" y1="${f(sy(2))}" x2="${SX1}" y2="${f(sy(2))}" stroke="${grid}" stroke-width="${f(0.9 * w)}" stroke-dasharray="3 3"/>`;
  let d = '';
  for (let i = 0; i <= 140; i++) { const ww = WMAX * i / 140; d += (i ? ' L' : 'M') + f(sx(ww)) + ' ' + f(sy(sym(ww))); }
  o += `<path d="${d}" fill="none" stroke="${SYM}" stroke-width="${f(2 * w)}"/>`;
  for (const e of ETAS) o += `<line x1="${f(sx(e.omega))}" y1="${SY0 - 9}" x2="${f(sx(e.omega))}" y2="${SY0 + 6}" stroke="${e.col}" stroke-width="${f(2.2 * w)}"/>`;
  if (labels) {
    o += text(SX0 - 4, f(sy(2) + 4), '2', 10.5, dim, 'end', 'normal', 'C');
    o += text(SX0 - 4, SY0 + 4, '0', 10.5, dim, 'end', 'normal', 'C');
    o += text(SX1, SY0 + 18, 'ω', 11, dim, 'end', 'normal', 'C');
  }
  return o;
}
function panelC() {
  let o = text(1022, 40, 'Symbol 2πω / sinh(πω)', 12.5, SYM, 'start', 'bold', 'C');
  o += text(1022, 58, 'c(η) = ω/π where it falls to η', 10.5, dim, 'start', 'normal', 'C');
  o += symbol();
  o += text(1022, 238, 'Coloured ticks: that ω for', 10.5, dim, 'start', 'normal', 'C');
  o += text(1022, 253, 'the three noise levels.', 10.5, dim, 'start', 'normal', 'C');
  o += text(1022, 276, 'Its maximum is 2, so', 10.5, ink, 'start', 'normal', 'C');
  o += text(1022, 291, 'above η = 2 the count', 10.5, ink, 'start', 'normal', 'C');
  o += text(1022, 306, 'stays bounded.', 10.5, ink, 'start', 'normal', 'C');
  o += text(1022, 340, 'Counts exceed the law', 10.5, dim, 'start', 'normal', 'C');
  o += text(1022, 355, 'by 0.8 to 2.8 for', 10.5, dim, 'start', 'normal', 'C');
  o += text(1022, 370, '10 ≤ n ≤ 6,400.', 10.5, dim, 'start', 'normal', 'C');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 556], R: [560, 1006], C: [1012, W - 8] };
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
  s += text(40, 72, 'Twice the genomes,', 27, ink, 'start', 'bold');
  s += text(40, 106, 'about one more feature', 27, ink, 'start', 'bold');
  s += text(40, 150, 'How many separate features of past population size', 15, ink);
  s += text(40, 171, 'can a site-frequency spectrum of n genomes resolve?', 15, ink);
  s += text(40, 192, 'Counting Fisher-information eigenvalues above a', 15, ink);
  s += text(40, 213, 'noise level η gives c(η) · ln n plus a smaller error:', 15, ink);
  s += text(40, 234, 'at η = 10⁻⁴, 1.33 per unit of ln n, about 0.93 more', 15, ink);
  s += text(40, 255, 'features each time the sample size doubles.', 15, ink);
  s += text(40, 306, 'Proved for small changes around a constant population;', 12, dim);
  s += text(40, 322, 'error constant not evaluated. The continuum counting law is', 12, dim);
  s += text(40, 338, 'classical. AI-assisted, internally checked; not peer reviewed.', 12, dim);
  s += plot();
  s += panelC();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a theorem on how many features of population history a site-frequency spectrum can resolve. Headline: Twice the genomes, about one more feature. Text: how many separate features of past population size can a site-frequency spectrum of n genomes resolve? Counting Fisher-information eigenvalues above a noise level eta gives c(eta) ln n plus a smaller error, where c(eta) = omega/pi and the symbol equals eta at omega; at eta = 10^-4 that is 1.33 per unit of ln n, about 0.93 more features each time the sample size doubles. A note says the result is proved for small changes around a constant population, that the error constant is not evaluated, that the continuum counting law is classical, and that the work is AI-assisted, internally checked and not peer reviewed. Centre right, a chart of resolvable features (eigenvalues above the noise level) against the sample size n on a log scale from 10 to 6,400: three straight lines, the law with slopes 0.819, 1.335 and 1.834 for eta = 10^-2, 10^-4 and 10^-6, and circles for the exact eigenvalue counts at eleven sample sizes, which lie slightly above each line. Far right, a small plot of the symbol 2 pi omega / sinh(pi omega), which falls from 2 at omega = 0 towards zero, with coloured ticks at omega_eta for the three noise levels; its maximum is 2, so above eta = 2 the count stays bounded. Counts exceed the law by 0.8 to 2.8 for n from 10 to 6,400.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SITE-FREQUENCY SPECTRUM · FISHER INFORMATION</div>
  <svg viewBox="590 40 410 300" style="width:100%;height:200px" aria-label="Resolvable features against the logarithm of the sample size: three straight lines for three noise levels, with exact eigenvalue counts as circles."><rect x="590" y="40" width="410" height="300" fill="${GROUND}"/>${plot(1.4, false)}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">features ≈ (ω/π) ln n</div>
  <div class="note">proved theorem · AI-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
