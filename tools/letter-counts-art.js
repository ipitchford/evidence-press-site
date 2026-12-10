'use strict';
// Banner for when-letter-counts-decide-the-spectrum (DOI 10.5281/zenodo.25058668).
// "This image helps the reader understand" that the same letter counts can hide a rotation or lose it, depending on the order of the letters.
// Sources: Section 1.2, Figure 1 (paths; here the Fibonacci word with 13 a and 8 b, and the same letters sorted) and Figure 2, left panel
// (relative heights of the sorted-order distribution, exponents 8, 2, 16, in 36 equal bins, recomputed with code/figures.py).
// Reference: finite-sample affine diversification (contrasting regions carry the explanation), docs/ART_DIRECTION.md.
const HUMP = [0.06, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.76, 0.85, 0.94, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.98, 0.95, 0.91, 0.87, 0.83, 0.79, 0.76, 0.71, 0.68, 0.64, 0.58, 0.53, 0.47, 0.4, 0.34, 0.28, 0.22, 0.15, 0.09, 0.04];
const ink = '#f4f0e8', dim = '#c9c2cf';
const MINT = '#9fe0c3', ROSE = '#f2a7b5', GOLD = '#f0c987';
const colors = [MINT, ROSE, GOLD];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const PHI = (1 + Math.sqrt(5)) / 2;

function words() {
  let w = 'a';
  for (let i = 0; i < 6; i++) w = [...w].map((c) => (c === 'a' ? 'ab' : 'a')).join('');
  const sorted = [...w].sort().join('');
  return { w, sorted };
}
function check() {
  const { w, sorted } = words(), n = (s, c) => [...s].filter((x) => x === c).length;
  if (!w.startsWith('abaababa') || n(w, 'a') !== 13 || n(w, 'b') !== 8 || sorted !== 'a'.repeat(13) + 'b'.repeat(8)) throw new Error('words');
  const range = (s) => { let d = 0, lo = 0, hi = 0; for (const c of s) { d += c === 'a' ? 1 - 1 / PHI : -1 / PHI; lo = Math.min(lo, d); hi = Math.max(hi, d); } return hi - lo; };
  if (!(range(w) < 1 + 1e-9) || !(range(sorted) > 4)) throw new Error('ranges');
  if (HUMP.length !== 36 || Math.max(...HUMP) !== 1) throw new Error('hump');
  return true;
}

const U = 25, FLOOR = 306, XA = 442, XB = 826;
const panel = (x0, word, color) => {
  let x = x0, y = FLOOR, d = `M${x} ${y}`, dots = '';
  for (const c of word) { if (c === 'a') x += U; else y -= U; d += `L${x} ${y}`; dots += `<circle cx="${x}" cy="${y}" r="3.6" fill="${color}"/>`; }
  const line = `<path d="M${x0} ${FLOOR}L${x0 + 13 * U} ${(FLOOR - 13 * U / PHI).toFixed(1)}" stroke="${ink}" stroke-opacity="0.75" stroke-width="2" stroke-dasharray="7 7"/>`;
  const ends = `<circle cx="${x0}" cy="${FLOOR}" r="7" fill="${ink}"/><circle cx="${x}" cy="${y}" r="7" fill="${ink}"/>`;
  return `${line}<path d="${d}" stroke="${color}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${dots}${ends}`;
};
function scene(labels = true) {
  check();
  const { w, sorted } = words();
  let o = '';
  // A circle with one marked arc: the arc has the share of the letter b.
  const cx = XA + 6.5 * U, cy = 196, r = 122, t = 2 * Math.PI / (PHI * PHI), p = (a) => `${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}`;
  o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${MINT}" fill-opacity="0.07" stroke="${MINT}" stroke-opacity="0.5" stroke-width="2"/>`;
  o += `<path d="M${p(-t / 2)}A${r} ${r} 0 0 1 ${p(t / 2)}" stroke="${GOLD}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  // The broad low hump (distribution in sorted order).
  const X0 = XB - 8, W = 13 * U + 16, b = W / HUMP.length;
  let h = `M${X0} ${FLOOR}`;
  HUMP.forEach((v, i) => { const y = (FLOOR - 104 * v).toFixed(1); h += `L${(X0 + i * b).toFixed(1)} ${y}L${(X0 + (i + 1) * b).toFixed(1)} ${y}`; });
  o += `<path d="${h}L${X0 + W} ${FLOOR}Z" fill="${ROSE}" fill-opacity="0.2" stroke="${ROSE}" stroke-opacity="0.45" stroke-width="1.5"/>`;
  o += panel(XA, w, MINT) + panel(XB, sorted, ROSE);
  if (labels) {
    o += text(XA + 6.5 * U, 50, 'letters in turn', 20, MINT, 'middle', 'bold') + text(XB + 6.5 * U, 50, 'the same letters, sorted', 20, ROSE, 'middle', 'bold');
    o += text(XA + 6.5 * U, 342, 'stays by the line: a rotation in disguise', 15, dim, 'middle') + text(XB + 6.5 * U, 342, 'strays far: repeated, the rotation is lost', 15, dim, 'middle');
  }
  return { svg: o };
}

const draw = () => {
  let s = text(40, 82, 'Same letters,', 34, ink, 'start', 'bold') + text(40, 122, 'different order', 34, ink, 'start', 'bold');
  ['Each a is a step right, each b a', 'step up. Both paths end at the', 'same point. When do the counts', 'alone reveal a hidden rotation?', 'For typical rules, not for all.'].forEach((l, i) => { s += text(40, 166 + i * 24, l, 18); });
  s += text(40, 318, 'Dashed: the expected proportion.', 13, dim) + text(40, 336, 'Hump: how far a sorted example strays.', 13, dim);
  return s + scene().svg;
};

const description = 'Banner for a paper on the S-adic Pisot conjecture. Headline: Same letters, different order. Two staircase paths are drawn from the same 21 letters, with a step right for each a and a step up for each b. On the left, labelled "letters in turn", the mint path stays beside a dashed slanted line; behind it is a thin circle with one marked gold arc, standing for the hidden rotation. On the right, labelled "the same letters, sorted", the rose path runs along the bottom and then climbs to the same end point, far from the dashed line; behind it is a broad low hump, the distribution of the deviation in a larger sorted example.';

const thumbnailHero = () => `<div class="eq-label">SYMBOLIC DYNAMICS · PISOT CONJECTURES</div>
  <svg viewBox="424 62 744 256" style="width:100%;height:230px" aria-label="Two staircase paths with the same end points. One stays by a slanted dashed line in front of a circle; the other runs along the bottom and then climbs, in front of a broad low hump.">${scene(false).svg}</svg>
  <div class="eq">same letters, different order</div>
  <div class="note">unimodular substitutions · unrefereed proofs</div>`;

module.exports = { draw, colors, description, thumbnailHero, check, scene };
