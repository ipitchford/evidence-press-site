'use strict';
// Banner for levin-may-conjecture-delay-two (DOI 10.5281/zenodo.25522565).
// "This image helps the reader understand" which growth rates of the delay-two Ricker model were already known to give global
// stability, which band the paper adds, and why the range cannot go further: at alpha* = (sqrt5 - 1)/2 local stability is lost.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules).
// Source: Figure 1 of the paper. Panel (a): the four proved ranges (Kocic-Ladas 1/3, Liz-Tkachenko-Trofimchuk 1/2,
// Tkachenko-Trofimchuk 5/9, this paper alpha*), the band [5/9, alpha*] and the dashed critical line. Panel (b): one orbit from
// (y_-2, y_-1, y_0) = (0.3, 0, -0.15) in log coordinates, iterated here exactly as in paper/figures/make_figure.py (numerical
// illustration, not proof). Counts from Proposition 5.2 / CLAIM_BINDING.md: box [-7/5, 3/4]^3, 2,750 leaves, two programs.
// check() verifies alpha* = 2 cos(2 pi / 5), its characteristic equation, the ordering of the bounds and the decay contrast.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const NEW = '#6cc3c0', OLD = '#8a93a3', CRIT = '#f0c987', ORBIT = '#e8a26a';
const colors = [NEW, OLD, CRIT, ORBIT];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const ASTAR = (Math.sqrt(5) - 1) / 2;
const LEAVES = 2750;

const RANGES = [ // Figure 1(a)
  { hi: 1 / 3, op: '≤', tag: '1/3', who: 'Kocić–Ladas 1992', col: OLD, op_: 0.55 },
  { hi: 1 / 2, op: '≤', tag: '1/2', who: 'Liz–Tkachenko–Trofimchuk 2006', col: OLD, op_: 0.7 },
  { hi: 5 / 9, op: '&lt;', tag: '5/9', who: 'Tkachenko–Trofimchuk 2006', col: OLD, op_: 0.85 },
  { hi: ASTAR, op: '≤', tag: 'α*', who: 'this paper (sharp)', col: NEW, op_: 1 }];

// Figure 1(b): max(|y_{n-2}|, |y_{n-1}|, |y_n|) at logarithmic times, start (0.3, 0, -0.15)
function amplitude(alpha, steps, every = 8) {
  let [u, v, w] = [0.3, 0, -0.15];
  const targets = [...new Set(Array.from({ length: every * 7 + 1 }, (_, k) => Math.round(10 ** (k / every))))].filter((t) => t >= 1 && t <= steps).sort((a, b) => a - b);
  const out = []; let ti = 0;
  for (let n = 1; n <= steps; n++) {
    [u, v, w] = [v, w, w - alpha * Math.expm1(u)];
    if (ti < targets.length && n === targets[ti]) { out.push([n, Math.max(Math.abs(u), Math.abs(v), Math.abs(w))]); ti++; }
  }
  return out;
}
let ORB = null;
const orbits = () => (ORB = ORB || { crit: amplitude(ASTAR, 1e6), sub: amplitude(0.55, 1e3) });

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (Math.abs(ASTAR - 2 * Math.cos(2 * Math.PI / 5)) > 1e-15) throw new Error('alpha* = 2 cos(2 pi/5)');
  // at alpha*, z = e^{i pi/5} solves z^3 - z^2 + alpha* = 0 (linearisation u_{n+1} = u_n - alpha u_{n-2})
  const t = Math.PI / 5, re = Math.cos(3 * t) - Math.cos(2 * t) + ASTAR, im = Math.sin(3 * t) - Math.sin(2 * t);
  if (Math.hypot(re, im) > 1e-12) throw new Error('characteristic root on the unit circle');
  for (let k = 1; k < RANGES.length; k++) if (!(RANGES[k].hi > RANGES[k - 1].hi)) throw new Error('bounds out of order');
  if (Math.abs(RANGES[2].hi - (3 / 6 + 1 / 18)) > 1e-15) throw new Error('5/9 = 3/(2(d+1)) + 1/(2(d+1)^2)');
  if (LEAVES !== 2750) throw new Error('Proposition 5.2');
  const { crit, sub } = orbits(), [n0, r0] = crit[crit.length - 1];
  if (!(r0 * Math.sqrt(n0) > 0.05 && r0 * Math.sqrt(n0) < 5)) throw new Error('critical orbit is not of order n^(-1/2)');
  if (!(sub[sub.length - 1][1] < 1e-12)) throw new Error('alpha = 0.55 orbit should decay geometrically');
  return true;
}

// ---- panel (a): proved ranges on the alpha axis ----
const AX = (a) => 600 + (560 / 0.75) * a, AY = 186;
function ranges(w = 1, labels = true) {
  let o = `<rect x="${f(AX(5 / 9))}" y="40" width="${f(AX(ASTAR) - AX(5 / 9))}" height="${AY - 40}" fill="${NEW}" fill-opacity="0.2"/>`;
  RANGES.forEach((r, k) => {
    const y = 66 + 32 * k;
    o += `<rect x="${f(AX(0))}" y="${f(y)}" width="${f(AX(r.hi) - AX(0))}" height="${f(10 * w)}" fill="${r.col}" fill-opacity="${r.op_}"/>`;
    if (labels) o += text(AX(0), f(y - 6), `α ${r.op} ${r.tag} · ${r.who}`, 12, k === 3 ? NEW : dim, 'start', k === 3 ? 'bold' : 'normal', 'R');
  });
  o += `<line x1="${f(AX(ASTAR))}" y1="40" x2="${f(AX(ASTAR))}" y2="${AY}" stroke="${CRIT}" stroke-width="${f(1.6 * w)}" stroke-dasharray="5 4"/>`;
  o += `<line x1="${f(AX(0))}" y1="${AY}" x2="${f(AX(0.75))}" y2="${AY}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  return o;
}
function panelA() {
  let o = text(568, 26, 'Growth rates with a proof that every population settles (delay two)', 13, ink, 'start', 'bold', 'R');
  o += ranges();
  o += text(f(AX((5 / 9 + ASTAR) / 2)), 36, 'new', 12, NEW, 'middle', 'bold', 'R');
  o += text(f(AX(ASTAR) + 7), 56, 'α* = (√5 − 1)/2', 12, CRIT, 'start', 'bold', 'R');
  o += text(f(AX(ASTAR) + 7), 71, 'local stability', 11.5, CRIT, 'start', 'normal', 'R');
  o += text(f(AX(ASTAR) + 7), 85, 'lost beyond', 11.5, CRIT, 'start', 'normal', 'R');
  for (const [a, s] of [[0, '0'], [1 / 3, '0.333'], [1 / 2, '0.5'], [5 / 9, '0.556'], [ASTAR, '0.618'], [0.75, '0.75']]) {
    o += `<line x1="${f(AX(a))}" y1="${AY}" x2="${f(AX(a))}" y2="${AY + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    const anc = a === 5 / 9 ? 'end' : a === ASTAR ? 'start' : 'middle', dx = a === 5 / 9 ? 2 : a === ASTAR ? -2 : 0;
    o += text(f(AX(a) + dx), AY + 19, s, 11.5, a === ASTAR ? CRIT : dim, anc, 'normal', 'R');
  }
  o += text(1184, AY + 36, 'growth rate α', 11.5, dim, 'end', 'normal', 'R');
  return o;
}

// ---- lower left: how it is proved ----
function method() {
  let o = `<rect x="568" y="236" width="280" height="118" rx="8" fill="none" stroke="${dim}" stroke-opacity="0.45" stroke-width="1.2"/>`;
  o += text(582, 259, 'How the gap is closed', 13, ink, 'start', 'bold', 'M');
  o += text(582, 280, 'Every orbit enters the box [−7/5, 3/4]³', 12, ink, 'start', 'normal', 'M');
  o += text(582, 297, '(log scale). One quartic formula falls', 12, ink, 'start', 'normal', 'M');
  o += text(582, 314, 'along the map there for all α in [1/3, α*],', 12, ink, 'start', 'normal', 'M');
  o += text(582, 338, 'exact check: 2,750 boxes, two programs', 12, NEW, 'start', 'bold', 'M');
  return o;
}

// ---- lower right: one orbit (numerical illustration) ----
const LX = (n) => 902 + (270 / 6) * Math.log10(n), LY = (r) => 252 + (100 / 6) * (-Math.log10(Math.max(r, 1e-6)));
function decay(w = 1) {
  const { crit, sub } = orbits();
  let o = `<path d="M902 252 L902 352 L1172 352" fill="none" stroke="${dim}" stroke-width="${f(1.1 * w)}"/>`;
  const [n0, r0] = crit[crit.length - 1];
  o += `<line x1="${f(LX(30))}" y1="${f(LY(r0 * Math.sqrt(n0 / 30)))}" x2="${f(LX(n0))}" y2="${f(LY(r0))}" stroke="${ink}" stroke-width="${f(0.9 * w)}" stroke-dasharray="4 3" stroke-opacity="0.7"/>`;
  for (const [n, r] of crit) o += `<circle cx="${f(LX(n))}" cy="${f(LY(r))}" r="${f(1.9 * w)}" fill="${CRIT}"/>`;
  for (const [n, r] of sub) if (r >= 1e-6) { const [x, y] = [LX(n), LY(r)]; o += `<path d="M${f(x - 2.2)} ${f(y - 2.2)} L${f(x + 2.2)} ${f(y + 2.2)} M${f(x - 2.2)} ${f(y + 2.2)} L${f(x + 2.2)} ${f(y - 2.2)}" stroke="${ORBIT}" stroke-width="${f(1.3 * w)}"/>`; }
  return o;
}
function panelB() {
  let o = text(882, 236, 'One disturbance, iterated (illustration)', 13, ink, 'start', 'bold', 'B');
  o += decay();
  o += text(1172, 324, 'at α*: fades slowly, like 1/√n', 11.5, CRIT, 'end', 'bold', 'B');
  o += text(1040, 343, 'α = 0.55: fades fast', 11.5, ORBIT, 'start', 'bold', 'B');
  o += text(896, 258, '1', 10.5, dim, 'end', 'normal', 'B');
  o += text(896, 356, '10⁻⁶', 10.5, dim, 'end', 'normal', 'B');
  o += text(902, 368, '1', 10.5, dim, 'middle', 'normal', 'B');
  o += text(1172, 368, '10⁶ steps', 10.5, dim, 'end', 'normal', 'B');
  o += text(882, 388, 'size of disturbance, log scales; not part of the proof', 10.5, dim, 'start', 'normal', 'B');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 545], R: [555, W - 8], M: [568, 848], B: [862, W - 8] };
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.25 * t.size > H - 6) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Steady at the', 27, ink, 'start', 'bold');
  s += text(40, 106, 'golden threshold', 27, ink, 'start', 'bold');
  s += text(40, 150, 'In a population model where crowding acts two', 15, ink);
  s += text(40, 171, 'generations late, every population settles to its', 15, ink);
  s += text(40, 192, 'steady level whenever the growth rate is at most', 15, ink);
  s += text(40, 213, '(√5 − 1)/2 ≈ 0.618. Beyond that value small', 15, ink);
  s += text(40, 234, 'disturbances grow, so the range is sharp. Published', 15, ink);
  s += text(40, 255, 'proofs had stopped at 5/9 ≈ 0.556.', 15, ink);
  s += text(40, 306, 'Levin–May conjecture, delay two. Computer-assisted, AI-assisted,', 12, dim);
  s += text(40, 322, 'internally checked; not peer reviewed or formalised. Delay three', 12, dim);
  s += text(40, 338, 'or more is not addressed.', 12, dim);
  s += panelA();
  s += method();
  s += panelB();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper proving the Levin–May conjecture for the delayed Ricker population model with delay two. Headline: Steady at the golden threshold. Text: in a population model where crowding acts two generations late, every population settles to its steady level whenever the growth rate is at most (√5 − 1)/2 ≈ 0.618; beyond that value small disturbances grow, so the range is sharp; published proofs had stopped at 5/9 ≈ 0.556. A note says the proof is computer-assisted, AI-assisted and internally checked, not peer reviewed or formalised, and that delay three or more is not addressed. Top right, a growth-rate axis from 0 to 0.75 with four bars from zero: α ≤ 1/3 (Kocić–Ladas 1992), α ≤ 1/2 (Liz–Tkachenko–Trofimchuk 2006), α < 5/9 (Tkachenko–Trofimchuk 2006) in greys, and α ≤ α* (this paper, sharp) in teal; the band from 0.556 to 0.618 is shaded and labelled new, and a dashed gold line at α* = (√5 − 1)/2 is labelled local stability lost beyond. Bottom middle, a box: every orbit enters the box [−7/5, 3/4]³ on a log scale, one quartic formula falls along the map there for all α in [1/3, α*], exact check on 2,750 boxes by two programs. Bottom right, a log-log plot of one disturbance over a million steps: at α* it fades slowly, like one over the square root of n (gold dots with a dashed reference line), while at α = 0.55 it fades fast (orange crosses); labelled as an illustration, not part of the proof.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">LEVIN–MAY · DELAY TWO</div>
  <svg viewBox="590 30 600 170" style="width:100%;height:200px" aria-label="Bars of the growth rates with proved global stability: 1/3, 1/2, 5/9 and, new, up to the sharp value (√5 − 1)/2."><rect x="590" y="30" width="600" height="170" fill="${GROUND}"/>${ranges(1.4, false)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">settles for all α ≤ (√5 − 1)/2</div>
  <div class="note">computer-assisted · exact arithmetic · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
