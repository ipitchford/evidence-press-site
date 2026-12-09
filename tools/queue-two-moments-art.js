'use strict';
// Banner for worst-case-queueing-delay-two-moments (DOI 10.5281/zenodo.25017923).
// "This image helps the reader understand" that a queue fed by a three-value arrival rhythm can wait slightly longer on average
// than one fed by any two-value rhythm with the same mean gap and variance (Theorem 4.3; Figure 2, L100 above D2*), and that the
// true worst case lies inside a narrow certified bracket well below the classical bound 3/4 (Theorem 8.1; Figure 2).
// Sources: Theorem 4.1 (D2*(1/2,1) = 0.59574394197655933), Theorem 4.3 (witness gaps 0, 23/12, 33/16 with
// probabilities 379/759, 36/161, 64/231), Section 4.1 (two-point law at a = 0: gaps 0 and 2, equal probability), Theorem 8.1
// (L100 = 0.59737385978015148, U* = 0.63556906521874509), Daley's bound 3/4. Arrival rows and workload traces are schematic
// sample paths of the stated laws at load 1/2 (service 1/2 per arrival); only the level scale on the right is numerical.
// Reference: 48-vertex cubic counterexample (intricate object with an immediately readable comparison), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7b5', MINT = '#9fe0c3', SKY = '#9fd3ff';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Exact rationals for the two laws (mean 1, variance 1).
const TWO = { gaps: [[0, 1], [2, 1]], probs: [[1, 2], [1, 2]] };
const THREE = { gaps: [[0, 1], [23, 12], [33, 16]], probs: [[379, 759], [36, 161], [64, 231]] };
const LEVELS = { two: 0.59574394197655933, lower: 0.59737385978015148, upper: 0.63556906521874509, classical: 0.75 };
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
function add(p, q) { const n = p[0] * q[1] + q[0] * p[1], d = p[1] * q[1], g = gcd(n, d); return [n / g, d / g]; }
function mul(p, q) { const n = p[0] * q[0], d = p[1] * q[1], g = gcd(n, d); return [n / g, d / g]; }
function moments(law) {
  let s = [0, 1], m = [0, 1], m2 = [0, 1];
  law.gaps.forEach((g, i) => { const p = law.probs[i]; s = add(s, p); m = add(m, mul(p, g)); m2 = add(m2, mul(p, mul(g, g))); });
  return { s, m, m2 };
}
function check() {
  for (const law of [TWO, THREE]) {
    const { s, m, m2 } = moments(law);
    if (s.join() !== '1,1' || m.join() !== '1,1' || m2.join() !== '2,1') throw new Error('law must have mean 1 and variance 1');
  }
  const L = LEVELS;
  if (!(L.two < L.lower && L.lower < L.upper && L.upper < L.classical)) throw new Error('level order');
  if (Math.abs(L.upper - L.lower - 0.0381952) > 1e-7) throw new Error('bracket width 0.0381952');
  if (!(L.two < 2383 / 4000 && L.lower > 11931 / 20000)) throw new Error('Theorem 4.1 / 4.3 rational separators');
}

// Deterministic sample path of gaps from a law.
function rand(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function sample(law, n, seed) {
  const r = rand(seed), cum = []; let c = 0;
  law.probs.forEach((p) => { c += p[0] / p[1]; cum.push(c); });
  const out = [];
  for (let i = 0; i < n; i++) { const u = r(); const k = cum.findIndex((x) => u < x); out.push(law.gaps[k < 0 ? cum.length - 1 : k]); }
  return out.map((g) => g[0] / g[1]);
}

// One arrival row: ticks on a time line, stacked dots for simultaneous arrivals, and the workload sawtooth (service 1/2 each).
function row(x0, x1, base, gaps, col, label, caption, s = 1, showLabel = true) {
  const pxu = 22 * s, hu = 46 * s, SERV = 0.5;
  let o = `<path d="M${x0.toFixed(1)} ${base.toFixed(1)}H${x1.toFixed(1)}" stroke="${ink}" stroke-width="${(1.6 * s).toFixed(1)}" stroke-opacity="0.7"/>`;
  let t = 0.6, w = 0, d = `M${x0.toFixed(1)} ${base.toFixed(1)}`, stack = 0, lastT = -1;
  const X = (tt) => x0 + tt * pxu;
  for (const g of gaps) {
    if (X(t) > x1 - 4 * s) break;
    // Drain from previous point to the arrival.
    const drained = Math.max(0, w - (t - (lastT < 0 ? t : lastT)));
    if (lastT >= 0 && t > lastT) {
      const tz = lastT + w; // time the workload would hit zero
      if (tz < t) { d += `L${X(tz).toFixed(1)} ${base.toFixed(1)}L${X(t).toFixed(1)} ${base.toFixed(1)}`; }
      else d += `L${X(t).toFixed(1)} ${(base - drained * hu).toFixed(1)}`;
    } else if (lastT < 0) d += `L${X(t).toFixed(1)} ${base.toFixed(1)}`;
    w = drained + SERV;
    d += `L${X(t).toFixed(1)} ${(base - w * hu).toFixed(1)}`;
    stack = (lastT === t) ? stack + 1 : 0;
    o += `<path d="M${X(t).toFixed(1)} ${(base + 3 * s).toFixed(1)}v${(9 * s).toFixed(1)}" stroke="${col}" stroke-width="${(1.8 * s).toFixed(1)}"/>`;
    o += `<circle cx="${X(t).toFixed(1)}" cy="${(base + (17 + 6.5 * stack) * s).toFixed(1)}" r="${(2.6 * s).toFixed(1)}" fill="${col}"/>`;
    lastT = t; t += g;
  }
  const tz = lastT + w, tEnd = (x1 - x0) / pxu;
  d += tz < tEnd ? `L${X(tz).toFixed(1)} ${base.toFixed(1)}L${x1.toFixed(1)} ${base.toFixed(1)}` : `L${x1.toFixed(1)} ${(base - (w - (tEnd - lastT)) * hu).toFixed(1)}`;
  o += `<path d="${d}L${x1.toFixed(1)} ${base.toFixed(1)}Z" fill="${col}" fill-opacity="0.16" stroke="none"/>`;
  o += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${(2 * s).toFixed(1)}" stroke-linejoin="round"/>`;
  if (showLabel) { o += text(x0 - 14 * s, base - 8 * s, label, 15 * s, col, 'end', 'bold'); o += text(x0 - 14 * s, base + 10 * s, caption, 12 * s, dim, 'end'); }
  return o;
}

// Level scale: two-point maximum, certified bracket, classical bound.
function scale(ox, top, bottom, s = 1, labels = true) {
  const lo = 0.575, hi = 0.765, Y = (v) => bottom - (v - lo) / (hi - lo) * (bottom - top);
  const L = LEVELS, a = ox, b = ox + 62 * s;
  let o = `<path d="M${(a - 8 * s).toFixed(1)} ${bottom.toFixed(1)}V${top.toFixed(1)}" stroke="${dim}" stroke-width="${(1.2 * s).toFixed(1)}" stroke-opacity="0.6"/>`;
  o += `<path d="M${a.toFixed(1)} ${Y(L.classical).toFixed(1)}H${b.toFixed(1)}" stroke="${dim}" stroke-width="${(2 * s).toFixed(1)}" stroke-dasharray="${(2 * s).toFixed(1)} ${(4 * s).toFixed(1)}" stroke-opacity="0.8"/>`;
  o += `<rect x="${a.toFixed(1)}" y="${Y(L.upper).toFixed(1)}" width="${(b - a).toFixed(1)}" height="${(Y(L.lower) - Y(L.upper)).toFixed(1)}" fill="${MINT}" fill-opacity="0.28" stroke="${MINT}" stroke-width="${(1.6 * s).toFixed(1)}"/>`;
  o += `<path d="M${a.toFixed(1)} ${Y(L.two).toFixed(1)}H${b.toFixed(1)}" stroke="${AMBER}" stroke-width="${(2.2 * s).toFixed(1)}" stroke-dasharray="${(6 * s).toFixed(1)} ${(3 * s).toFixed(1)}"/>`;
  o += `<circle cx="${(a + (b - a) / 2).toFixed(1)}" cy="${Y(L.lower).toFixed(1)}" r="${(4 * s).toFixed(1)}" fill="${ROSE}"/>`;
  if (labels) {
    o += text(b + 8 * s, Y(L.classical) + 4 * s, 'classical bound', 12.5 * s, dim);
    o += text(b + 8 * s, (Y(L.upper) + Y(L.lower)) / 2 - 2 * s, 'certified', 12.5 * s, MINT, 'start', 'bold');
    o += text(b + 8 * s, (Y(L.upper) + Y(L.lower)) / 2 + 13 * s, 'bracket', 12.5 * s, MINT, 'start', 'bold');
    o += text(a - 14 * s, Y(L.lower) - 4 * s, 'three-point', 12.5 * s, ROSE, 'end', 'bold');
    o += text(a - 14 * s, Y(L.two) + 15 * s, 'two-point', 12.5 * s, AMBER, 'end', 'bold');
    o += text(a + (b - a) / 2, bottom + 18 * s, 'mean wait', 11.5 * s, dim, 'middle');
  }
  return o;
}

const TWO_GAPS = sample(TWO, 40, 11), THREE_GAPS = sample(THREE, 40, 11);
function panels(ox = 0, oy = 0, s = 1, labels = true) {
  const X = (x) => ox + x * s, Y = (y) => oy + y * s;
  let o = row(X(490), X(930), Y(160), TWO_GAPS, AMBER, 'two-point', 'gaps 0 or 2', s, labels);
  o += row(X(490), X(930), Y(310), THREE_GAPS, ROSE, 'three-point', 'gaps 0, 23/12 or 33/16', s, labels);
  if (labels) o += text(X(930), Y(362), 'time', 12 * s, dim, 'end');
  o += scale(X(1040), Y(46), Y(330), s, labels);
  return o;
}

const draw = () => {
  check();
  let s = text(40, 76, 'A third gap waits', 30, ink, 'start', 'bold');
  s += text(40, 110, 'a little longer', 30, ink, 'start', 'bold');
  s += text(40, 154, 'Only the mean and variance of the gaps', 15, ink);
  s += text(40, 175, 'between arrivals are known. Two-value', 15, ink);
  s += text(40, 196, 'gap patterns were conjectured to give the', 15, ink);
  s += text(40, 217, 'longest mean wait. A three-value pattern', 15, ink);
  s += text(40, 238, 'waits slightly longer, and the true worst', 15, ink);
  s += text(40, 259, 'case lies in a certified bracket below 3/4.', 15, ink);
  s += text(40, 320, 'Load 1/2, constant service. Rows are sample', 12, dim);
  s += text(40, 336, 'arrival paths with their workload; the scale', 12, dim);
  s += text(40, 352, 'on the right follows Theorems 4.1 and 8.1.', 12, dim);
  s += panels();
  return s;
};

const description = 'Banner for a paper on the worst mean wait in a single-server queue with constant service when only the mean and variance of the gaps between arrivals are known. Headline: A third gap waits a little longer. Text: two-value gap patterns were conjectured to give the longest mean wait; a three-value pattern waits slightly longer, and the true worst case lies in a certified bracket below 3/4. Two arrival rows run along a time axis. The upper amber row, labelled "two-point" with gaps 0 or 2, has arrivals either together (stacked dots) or two time units apart; the lower rose row, labelled "three-point" with gaps 0, 23/12 or 33/16, splits the long gap into two nearby lengths. Above each row a shaded sawtooth shows the work waiting in the queue, rising by one half at each arrival and draining at unit rate. On the right, a vertical mean-wait scale shows a dashed amber line for the best two-point law, a rose dot just above it for the three-point law, a green band labelled "certified bracket" that contains the true worst case, and a faint dotted line higher up labelled "classical bound". The rows are schematic sample paths at load one half; only the scale on the right is numerical.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">QUEUEING · WORST-CASE MEAN WAIT</div>
  <svg viewBox="460 30 760 340" style="width:100%;height:200px" aria-label="Two arrival rows with their queue workload, a two-value pattern above a three-value pattern, beside a mean-wait scale showing the two-point level, a slightly higher three-point level and a certified bracket below the classical bound.">${panels(0, 0, 1, false)}</svg>
  <div class="eq">three gaps beat two</div>
  <div class="note">worst case bracketed, not solved · below 3/4</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
