'use strict';
// Banner for proximal-gradient-constant-step-every-horizon (DOI 10.5281/zenodo.25465397), which completes
// long-proximal-gradient-steps (DOI 10.5281/zenodo.25459830).
// "This image helps the reader understand" that the best constant step of proximal gradient is now known for every
// number of iterations n: it is a_n*/L, the root in (3/2, 2) of (1+2na)(a-1)^{2n} = 1; the earlier release proved this for
// 2 <= n <= 10 and this release proves it for every n >= 11; a_n* climbs towards 2 as n grows.
// Layout: house banner layout (structure of long-proximal-gradient-steps-art.js and the newest labelled research modules):
// two-line headline, plain statement and caveat on the left; on the right a_n* against n (log scale, n = 2..100).
// Source: Theorem 1 and Section 12 of the paper (a_n* is the unique optimal constant step for every n >= 2, defined by
// (1+2na)(a-1)^{2n} = 1); Table 1 (a_2* = 1.60583, a_5* = 1.74705, a_10* = 1.83405, a_20* = 1.89713, a_100* = 1.97055);
// Section 1 (a_11* = 1.84415); asymptotics (5): a_n* = 2 - log(4n)/(2n) + O(log^2 n/n^2). check() recomputes all of these.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const CURVE = '#f4f0e8', EARLY = '#8fb8e8', NEW = '#e8a26a', DOT = '#f0c987';
const colors = [NEW, EARLY, DOT];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

function bisect(fn, lo, hi) {
  let flo = fn(lo);
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2, fm = fn(m);
    if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m;
  }
  return (lo + hi) / 2;
}
// a_n*: root in (3/2, 2) of (1+2na)(a-1)^{2n} = 1 (Theorem 1, Section 12).
const astar = (n) => bisect((a) => (1 + 2 * n * a) * (a - 1) ** (2 * n) - 1, 1.5, 2);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  const table = { 2: 1.60583, 5: 1.74705, 10: 1.83405, 11: 1.84415, 20: 1.89713, 100: 1.97055 };
  for (const [n, v] of Object.entries(table)) if (Math.abs(astar(+n) - v) > 6e-6) throw new Error(`a_${n}* ${astar(+n)}`);
  for (let n = 2; n <= 100; n++) {
    const a = astar(n);
    if (!(a > 1.5 && a < 2)) throw new Error('a_n* outside (3/2, 2) at n = ' + n);
    if (n > 2 && !(a > astar(n - 1))) throw new Error('a_n* not increasing at n = ' + n);
  }
  // asymptotics (5): the error of 2 - log(4n)/(2n) is O(log^2 n / n^2)
  for (const n of [50, 100, 1000]) {
    const e = Math.abs(astar(n) - (2 - Math.log(4 * n) / (2 * n)));
    if (!(e < Math.log(n) ** 2 / n ** 2)) throw new Error('asymptotics at n = ' + n);
  }
  // guarantee at a_2*: 1/(4 n a_n*) = 0.07784 (Table 1)
  if (Math.abs(1 / (8 * astar(2)) - 0.07784) > 5e-6) throw new Error('guarantee at n = 2');
  return true;
}

// ---- plot: n in [2, 100] on a log scale, a in [1.55, 2.00] ----
const P = { x0: 610, x1: 1140, y0: 56, y1: 268 };
const NMIN = 2, NMAX = 100, AMIN = 1.55, AMAX = 2.0, NCUT = 10.5;
const X = (n) => P.x0 + ((P.x1 - P.x0) * Math.log(n / NMIN)) / Math.log(NMAX / NMIN);
const Y = (a) => P.y1 - ((P.y1 - P.y0) * (a - AMIN)) / (AMAX - AMIN);
function curve(w = 1) {
  let d = '';
  for (let n = NMIN; n <= NMAX; n++) d += `${n === NMIN ? 'M' : 'L'}${f(X(n))} ${f(Y(astar(n)))} `;
  return `<path d="${d.trim()}" fill="none" stroke="${CURVE}" stroke-width="${3.6 * w}" stroke-linejoin="round"/>`;
}
function bands(w = 1) {
  return `<rect x="${P.x0}" y="${P.y0}" width="${f(X(NCUT) - P.x0)}" height="${P.y1 - P.y0}" fill="${EARLY}" fill-opacity="${0.13 * w}"/>` +
    `<rect x="${f(X(NCUT))}" y="${P.y0}" width="${f(P.x1 - X(NCUT))}" height="${P.y1 - P.y0}" fill="${NEW}" fill-opacity="${0.15 * w}"/>` +
    `<line x1="${f(X(NCUT))}" y1="${P.y0}" x2="${f(X(NCUT))}" y2="${P.y1}" stroke="${NEW}" stroke-opacity="0.75" stroke-width="${1.2 * w}"/>`;
}
function limit(w = 1) {
  return `<line x1="${P.x0}" y1="${f(Y(2))}" x2="${P.x1}" y2="${f(Y(2))}" stroke="${dim}" stroke-width="${1.4 * w}" stroke-dasharray="6 5"/>`;
}
const MARKS = [2, 11, 100];
function dots(w = 1) {
  return MARKS.map((n) => `<circle cx="${f(X(n))}" cy="${f(Y(astar(n)))}" r="${6.5 * w}" fill="${DOT}" stroke="${GROUND}" stroke-width="${2 * w}"/>`).join('');
}
function plot() {
  let o = '';
  for (const a of [1.6, 1.7, 1.8, 1.9, 2.0]) {
    o += `<line x1="${P.x0}" y1="${f(Y(a))}" x2="${P.x1}" y2="${f(Y(a))}" stroke="${dim}" stroke-opacity="0.2" stroke-width="1"/>`;
    o += text(P.x0 - 8, f(Y(a) + 4), a.toFixed(1), 11.5, dim, 'end');
  }
  o += `<line x1="${P.x0}" y1="${P.y1}" x2="${P.x1}" y2="${P.y1}" stroke="${dim}" stroke-opacity="0.9" stroke-width="1"/>`;
  o += text(P.x0 - 36, P.y0 - 20, 'best constant step a* (in units of 1/L)', 11.5, dim, 'start');
  o += bands();
  o += limit();
  o += curve();
  o += dots();
  for (const n of [2, 5, 10, 20, 50, 100]) {
    o += `<line x1="${f(X(n))}" y1="${P.y1}" x2="${f(X(n))}" y2="${P.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(n)), P.y1 + 20, String(n), 11.5, dim, n === 100 ? 'end' : n === 2 ? 'start' : 'middle');
  }
  o += text((P.x0 + P.x1) / 2, P.y1 + 40, 'number of iterations n (log scale)', 12, dim, 'middle');
  o += text(f((P.x0 + X(NCUT)) / 2), P.y0 + 20, 'proved earlier', 12.5, EARLY, 'middle', 'bold');
  o += text(f((P.x0 + X(NCUT)) / 2), P.y0 + 36, 'n = 2 to 10', 11.5, EARLY, 'middle');
  o += text(f((X(NCUT) + P.x1) / 2), P.y1 - 30, 'proved here', 13, NEW, 'middle', 'bold');
  o += text(f((X(NCUT) + P.x1) / 2), P.y1 - 14, 'every n from 11 on', 11.5, NEW, 'middle');
  o += text(f(P.x1 - 6), f(Y(2) - 8), 'limit 2/L', 11.5, dim, 'end');
  o += text(f(X(2) + 12), f(Y(astar(2)) + 22), 'a₂* ≈ 1.606', 12.5, DOT, 'start', 'bold');
  o += text(f(X(11) - 12), f(Y(astar(11)) - 10), 'a₁₁* ≈ 1.844', 12.5, DOT, 'end', 'bold');
  o += text(f(X(100) - 12), f(Y(astar(100)) + 26), 'a₁₀₀* ≈ 1.971', 12.5, DOT, 'end', 'bold');
  o += text(f(X(30)), f(Y(1.79)), '(1+2na)(a−1)²ⁿ = 1', 13, CURVE, 'middle', 'bold');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 540 ? [8, 545] : [546, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  if ('proved earlier'.length * 12.5 * 0.58 > X(NCUT) - P.x0 - 6) throw new Error('left band label too wide');
}

function render() {
  let s = '';
  s += text(40, 72, 'One step length,', 27, ink, 'start', 'bold');
  s += text(40, 106, 'every horizon', 27, ink, 'start', 'bold');
  s += text(40, 150, 'Proximal gradient has one tuning knob, the step', 15, ink);
  s += text(40, 171, 'length. For every number of iterations, this paper', 15, ink);
  s += text(40, 192, 'finds the constant step with the best worst-case', 15, ink);
  s += text(40, 213, 'guarantee and computes that guarantee exactly. The', 15, ink);
  s += text(40, 234, 'best step balances the two textbook examples for', 15, ink);
  s += text(40, 255, 'gradient descent; for long runs it approaches 2/L', 15, ink);
  s += text(40, 276, 'and nearly halves the error bound of the step 1/L.', 15, ink);
  s += text(40, 322, 'Worst case over smooth convex plus convex problems with a', 12, dim);
  s += text(40, 338, 'known distance to a solution. Computer-assisted; AI-assisted;', 12, dim);
  s += text(40, 354, 'not peer reviewed.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on the best constant step of proximal gradient for every number of iterations. Headline: One step length, every horizon. Text: proximal gradient has one tuning knob, the step length; for every number of iterations the paper finds the constant step with the best worst-case guarantee and computes that guarantee exactly; the best step balances the two textbook examples for gradient descent, approaches 2/L for long runs and nearly halves the error bound of the step 1/L. A note says the guarantee is a worst case over smooth convex plus convex problems with a known distance to a solution, and that the work is computer-assisted, AI-assisted and not peer reviewed. On the right, the best constant step a* in units of 1/L, from 1.55 to 2.0, against the number of iterations n from 2 to 100 on a log scale. A thick rising curve, labelled with its defining equation (1+2na)(a−1) to the power 2n equals 1, passes gold dots labelled a₂* ≈ 1.606, a₁₁* ≈ 1.844 and a₁₀₀* ≈ 1.971 and approaches a dashed line labelled "limit 2/L". A blue shaded region for n from 2 to 10 is labelled "proved earlier"; an orange region for every n from 11 on is labelled "proved here".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">PROXIMAL GRADIENT · EVERY HORIZON</div>
  <svg viewBox="570 40 590 250" style="width:100%;height:170px" aria-label="The best constant step against the number of iterations: a rising curve approaching 2/L, with the range up to ten iterations shaded as proved earlier and the range from eleven on shaded as proved here."><rect x="570" y="40" width="590" height="250" fill="${GROUND}"/>${bands(1.4)}${limit(1.4)}${curve(1.5)}${dots(1.4)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">best step a*: (1+2na)(a−1)<sup>2n</sup> = 1</div>
  <div class="note">every n ≥ 2 · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
