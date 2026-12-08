'use strict';
// Banner for two-store-hindsight-capacity (DOI 10.5281/zenodo.24978709).
// "This image helps the reader understand" that doubling the shorter store always suffices for a real-time operator of two
// lossless stores to match perfect hindsight (Theorem 1: the exact addition is min{a, H} <= a), and why the addition is needed:
// after a long moderate drain the hindsight schedule forks into a sharp-demand future (short store must be full) and a
// sharp-surplus future (short store must have room), and the operator must choose before the fork (Section 5).
// Sources: manuscript Theorem 1, Section 2.4 and Table 3 ((a,b,p,q) = (2,10,1,1): H = 4, threshold 2), Figure 1 (flat segment
// min{1,(r-1)/2} = 1 for r >= 3), introduction "Why causality costs capacity". Schematic: tank sizes are not to scale.
// Reference: txgraffiti-order48-successor (intricate object balanced with an immediately readable statement).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5', MINT = '#9fe0c3';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Exact values asserted from the paper (Theorem 1, Table 3, Figure 1), in rational arithmetic on integers.
const H = (a, b, p, q) => (p * b - q * a) / (p + q);
const threshold = (a, b, p, q) => Math.min(a, H(a, b, p, q));
function check() {
  if (H(2, 10, 1, 1) !== 4 || threshold(2, 10, 1, 1) !== 2) throw new Error('2 h + 10 h, equal power: H = 4, threshold 2');
  for (const r of [3, 5, 10, 100]) if (Math.min(1, (r - 1) / 2) !== 1) throw new Error('Figure 1: flat at 1 for r >= 3');
  for (const [a, b, p, q] of [[1, 2, 1, 1], [1, 10, 1, 1], [2, 24, 1, 2], [3, 7, 2, 1]]) {
    if (!(threshold(a, b, p, q) <= a)) throw new Error('threshold never exceeds a');
  }
}

function tanks(ox = 0, oy = 0, s = 1, labels = true) {
  const X = (x) => (ox + x * s).toFixed(1), Y = (y) => (oy + y * s).toFixed(1), L = (v) => (v * s).toFixed(1);
  let o = '';
  // Busbar and connections.
  o += `<path d="M${X(500)} ${Y(372)}H${X(1150)}" stroke="${ink}" stroke-width="${L(5)}" stroke-linecap="round" stroke-opacity="0.85"/>`;
  o += `<path d="M${X(650)} ${Y(342)}V${Y(372)}M${X(905)} ${Y(342)}V${Y(372)}" stroke="${ink}" stroke-width="${L(4)}" stroke-opacity="0.85"/>`;
  o += `<path d="M${X(752)} ${Y(330)}H${X(872)}" stroke="${dim}" stroke-width="${L(3)}" stroke-dasharray="${L(6)} ${L(5)}"/>`;
  // Short store: wide and shallow (high power, little energy), full.
  o += `<rect x="${X(548)}" y="${Y(290)}" width="${L(204)}" height="${L(52)}" rx="${L(5)}" fill="${GOLD}" fill-opacity="0.82" stroke="${ink}" stroke-width="${L(2.5)}"/>`;
  // The addition: a translucent copy of the same size stacked on top.
  o += `<rect x="${X(548)}" y="${Y(232)}" width="${L(204)}" height="${L(52)}" rx="${L(5)}" fill="${GOLD}" fill-opacity="0.13" stroke="${GOLD}" stroke-width="${L(2.5)}" stroke-dasharray="${L(9)} ${L(6)}"/>`;
  // Long store: tall and narrow.
  o += `<rect x="${X(872)}" y="${Y(150)}" width="${L(66)}" height="${L(192)}" rx="${L(5)}" fill="${SKY}" fill-opacity="0.78" stroke="${ink}" stroke-width="${L(2.5)}"/>`;
  if (labels) {
    o += text(X(650), Y(322), 'short store  a', 16 * s, '#1d1a24', 'middle', 'bold');
    o += text(X(650), Y(264), '+ a  always suffices', 16 * s, GOLD, 'middle', 'bold');
    o += text(X(860), Y(214), 'long store  b', 15 * s, SKY, 'end', 'bold');
    o += text(X(812), Y(322), 'transfer', 12.5 * s, dim, 'middle');
    o += text(X(1150), Y(394), 'one shared connection', 12.5 * s, dim, 'end');
  }
  return o;
}

function fork(ox = 0, oy = 0, s = 1, labels = true) {
  const X = (x) => (ox + x * s).toFixed(1), Y = (y) => (oy + y * s).toFixed(1), L = (v) => (v * s).toFixed(1);
  let o = '';
  // Zero-residual baseline and a long moderate drain that forks into two futures.
  o += `<path d="M${X(480)} ${Y(108)}H${X(1160)}" stroke="${dim}" stroke-width="${L(1.2)}" stroke-dasharray="${L(3)} ${L(5)}" stroke-opacity="0.8"/>`;
  o += `<path d="M${X(480)} ${Y(124)}C${X(560)} ${Y(118)} ${X(640)} ${Y(130)} ${X(720)} ${Y(124)}S${X(840)} ${Y(122)} ${X(900)} ${Y(124)}" stroke="${ink}" stroke-width="${L(3)}" fill="none"/>`;
  o += `<path d="M${X(900)} ${Y(124)}H${X(960)}V${Y(40)}H${X(1010)}V${Y(108)}H${X(1150)}" stroke="${MINT}" stroke-width="${L(3.5)}" fill="none" stroke-linejoin="round"/>`;
  o += `<path d="M${X(900)} ${Y(124)}H${X(960)}V${Y(208)}H${X(1010)}V${Y(108)}H${X(1150)}" stroke="${ROSE}" stroke-width="${L(3.5)}" fill="none" stroke-linejoin="round" stroke-dasharray="${L(10)} ${L(6)}"/>`;
  o += `<circle cx="${X(900)}" cy="${Y(124)}" r="${L(7)}" fill="${ink}"/>`;
  if (labels) {
    o += text(X(690), Y(152), 'long spell of moderate demand', 13 * s, dim, 'middle');
    o += text(X(895), Y(76), 'operator must', 14 * s, ink, 'end', 'bold');
    o += text(X(895), Y(92), 'choose here', 14 * s, ink, 'end', 'bold');
    o += text(X(1020), Y(46), 'surplus pulse', 13.5 * s, MINT, 'start', 'bold');
    o += text(X(1020), Y(63), 'short store needs room', 11.5 * s, MINT, 'start');
    o += text(X(1020), Y(196), 'demand spike', 13.5 * s, ROSE, 'start', 'bold');
    o += text(X(1020), Y(213), 'short store must be full', 11.5 * s, ROSE, 'start');
  }
  return o;
}

const draw = () => {
  check();
  let s = text(40, 82, 'Doubling the shorter', 30, ink, 'start', 'bold');
  s += text(40, 116, 'store always suffices', 30, ink, 'start', 'bold');
  s += text(40, 160, 'Two lossless stores on one connection.', 15, ink);
  s += text(40, 181, 'A real-time operator never does worse', 15, ink);
  s += text(40, 202, 'than perfect hindsight once the short', 15, ink);
  s += text(40, 223, 'store gains min{a, H}, which is at most a.', 15, ink);
  s += text(40, 262, 'Example: 2 h and 10 h stores, equal power:', 14, dim);
  s += text(40, 282, '+2 needed; a proportional design needs +4.', 14, dim);
  s += text(40, 322, 'Hindsight can wait to see which future', 14, dim);
  s += text(40, 342, 'comes; the operator must choose first.', 14, dim);
  s += text(40, 372, 'Schematic, not to scale.', 12, dim);
  s += fork() + tanks();
  return s;
};

const description = 'Banner for a paper on how much energy capacity a real-time operator of two storage units needs to match a perfectly informed schedule. Headline: Doubling the shorter store always suffices. Text: two lossless stores on one connection; a real-time operator never does worse than perfect hindsight once the short store gains min{a, H}, which is at most a; example: 2-hour and 10-hour stores of equal power need 2 extra units, while a proportional design needs 4; hindsight can wait to see which future comes, the operator must choose first. The schematic, not to scale, shows a wide shallow gold tank (the short store, energy a) with a dashed translucent tank of the same size stacked on top labelled "+ a always suffices", and a tall narrow blue tank (the long store, energy b), both piped to one busbar with a dashed transfer line between them. Above them a residual-demand trace runs through a long spell of moderate demand to a fork labelled "operator must choose here": one branch rises into a surplus pulse (the short store needs room), the other drops into a demand spike (the short store must be full).';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TWO STORES · REAL TIME VS HINDSIGHT</div>
  <svg viewBox="470 20 700 390" style="width:100%;height:200px" aria-label="A short store with a same-size addition stacked on top, a long store, one busbar, and a demand trace that forks into a surplus pulse and a demand spike">${fork(0, 0, 1, false)}${tanks(0, 0, 1, false)}</svg>
  <div class="eq">extra needed = min{a, H} ≤ a</div>
  <div class="note">doubling the shorter store always suffices (lossless)</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
