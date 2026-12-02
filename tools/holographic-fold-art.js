'use strict';
// Banner for holographic-contraction-proof-extension (DOI 10.5281/zenodo.24752793).
// "This image helps the reader understand" that a contraction proof given only on the realizable bit strings extends
// to the whole cube: in the smallest example (two left-hand regions, the first inside the second) the strings 00, 01
// and 11 are realizable and 10 is not; with equal weights the missing corner 10 simply takes the value at 01 (a fold,
// no change of scale), and with weights 2 and 1 it takes the average of the values at 01 and 11, which is why a
// bounded rescaling (here by D = lcm(2, 1) = 2) is needed.
// Source: Section 3 of the paper (the two-term example before Theorem 3.1; the updates and thresholds in the proof of
// Theorem 3.1(a), (b); Corollary 3.5) and Corollary 4.2 with results/f7_extension.json for the single F7 number.
// The squares are schematic drawings of the 2-bit cube; check() recomputes the fold and the average from the paper's
// update rule and threshold formula.
// Reference: finite-sample-affine-diversification (one clean diagram carries the explanation; colour, restrained
// labels and spacing do the work).
const ink = '#f4f0e8', dim = '#c9c2cf';
const REAL = '#9fd3ff', MISS = '#f2a7b5', FOLD = '#f0c987';
const colors = [REAL, MISS, FOLD];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => (+v).toFixed(1);

// Source values. F7: 20 coordinates, 2^19 edges per coordinate (Corollary 4.2; results/f7_extension.json).
const F7_EDGES = 10485760, F7_SCALE = 4, F7_DIM = 20;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => (a * b) / gcd(a, b);

// Two-term example: I1 strictly inside I2. A word is [x1, x2]; realizable words obey x1 <= x2.
const WORDS = ['00', '01', '11', '10'];
const realizable = (w) => !(w[0] === '1' && w[1] === '0');
const dist = (u, v, a) => (u[0] !== v[0] ? a[0] : 0) + (u[1] !== v[1] ? a[1] : 0);

// The paper's construction for one nested pair: c = alpha * x, nested update, then thresholds z^t, t in (0, 1].
// Returns the list of D threshold words whose uniform average is the extension at x.
function extensionWords(w, a) {
  let c1 = a[0] * +w[0], c2 = a[1] * +w[1];
  const s = c1 + c2;
  c1 = Math.max(s - a[1], 0); c2 = Math.min(s, a[1]); // nested update: donor I1, receiver I2
  const g = gcd(a[0], a[1]), D = lcm(a[0] / g, a[1] / g); // D = lcm of the reduced coefficients
  const out = [];
  for (let m = 1; m <= D; m++) {
    const t = m / D;
    out.push(`${c1 >= t * a[0] ? 1 : 0}${c2 >= t * a[1] ? 1 : 0}`);
  }
  return out;
}

function check() {
  if (WORDS.filter(realizable).join() !== '00,01,11') throw new Error('realizable words must be 00, 01, 11');
  // equal weights: 10 folds onto 01, which has the same distances to 00 and 11
  const eq = extensionWords('10', [1, 1]);
  if (eq.length !== 1 || eq[0] !== '01') throw new Error('equal weights must fold 10 onto 01');
  if (dist('10', '00', [1, 1]) !== dist('01', '00', [1, 1]) || dist('10', '11', [1, 1]) !== dist('01', '11', [1, 1])) throw new Error('fold distances');
  // weights (2, 1): folding fails, the average of 01 and 11 works, D = 2
  const w = [2, 1];
  if (!(dist('10', '11', w) === 1 && dist('01', '11', w) === 2)) throw new Error('weights 2,1: d(10,11)=1 but d(01,11)=2');
  const av = extensionWords('10', w).slice().sort();
  if (av.join() !== '01,11') throw new Error('weights 2,1 must average the values at 01 and 11');
  if (lcm(2, 1) !== 2) throw new Error('D = lcm(2, 1) = 2');
  for (const r of ['00', '01', '11']) {
    const e = extensionWords(r, w);
    if (!e.every((z) => z === r)) throw new Error('realizable words must be fixed');
  }
  if (F7_DIM * 2 ** (F7_DIM - 1) !== F7_EDGES || F7_SCALE !== 4) throw new Error('F7: 20 * 2^19 = 10,485,760 edges at scale 4');
}

// Square with 00 bottom-left, 01 top-left, 11 top-right, 10 bottom-right. Horizontal edges flip the first bit.
function corners(cx, cy, s) {
  const h = s / 2;
  return { '00': [cx - h, cy + h], '01': [cx - h, cy - h], '11': [cx + h, cy - h], '10': [cx + h, cy + h] };
}

function square(cx, cy, s, mode, small = false) {
  const P = corners(cx, cy, s);
  const thin = small ? 3 : 2.5, thick = small ? 9 : 7.5;
  const hw = mode === 'avg' ? thick : thin; // first-bit edges have weight 2 in the right-hand example
  const r = small ? 11 : 9.5;
  const line = (a, b, w, col = dim, extra = '') => {
    const [x1, y1] = P[a], [x2, y2] = P[b], L = Math.hypot(x2 - x1, y2 - y1), k = (r + 3) / L;
    return `<path d="M${f(x1 + (x2 - x1) * k)} ${f(y1 + (y2 - y1) * k)}L${f(x2 - (x2 - x1) * k)} ${f(y2 - (y2 - y1) * k)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${extra}/>`;
  };
  let g = '';
  g += line('00', '10', hw, dim, ' opacity="0.55"') + line('01', '11', hw, dim, ' opacity="0.55"');
  g += line('00', '01', thin, dim, ' opacity="0.55"') + line('10', '11', thin, dim, ' opacity="0.55"');
  // arrows from the missing corner
  const arrow = (from, to, bend, col, w) => {
    const [x1, y1] = from, [x2, y2] = to;
    const mx = (x1 + x2) / 2 + bend[0], my = (y1 + y2) / 2 + bend[1];
    // stop short of the target dot
    const dx = x2 - mx, dy = y2 - my, L = Math.hypot(dx, dy), stop = small ? 17 : 15;
    const ex = x2 - (dx / L) * stop, ey = y2 - (dy / L) * stop;
    const ux = (ex - mx) / Math.hypot(ex - mx, ey - my), uy = (ey - my) / Math.hypot(ex - mx, ey - my);
    const ah = small ? 13 : 11;
    const hx1 = ex - ux * ah - uy * ah * 0.55, hy1 = ey - uy * ah + ux * ah * 0.55;
    const hx2 = ex - ux * ah + uy * ah * 0.55, hy2 = ey - uy * ah - ux * ah * 0.55;
    return `<path d="M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>` +
      `<path d="M${f(hx1)} ${f(hy1)}L${f(ex)} ${f(ey)}L${f(hx2)} ${f(hy2)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const aw = small ? 4 : 3;
  if (mode === 'fold') {
    g += arrow(P['10'], P['01'], [s * 0.16, s * 0.16], FOLD, aw);
  } else {
    g += arrow(P['10'], P['01'], [s * 0.12, s * 0.32], FOLD, aw);
    g += arrow(P['10'], P['11'], [s * 0.2, 0], FOLD, aw);
  }
  for (const k of ['00', '01', '11']) g += `<circle cx="${f(P[k][0])}" cy="${f(P[k][1])}" r="${r}" fill="${REAL}"/>`;
  g += `<circle cx="${f(P['10'][0])}" cy="${f(P['10'][1])}" r="${r}" fill="none" stroke="${MISS}" stroke-width="${small ? 4 : 3.5}"/>`;
  if (!small) {
    const lab = (k, dx, dy, col = ink) => text(f(P[k][0] + dx), f(P[k][1] + dy), k, 17, col, dx < 0 ? 'end' : 'start', 'bold');
    g += lab('00', -16, 6) + lab('01', -16, 6) + lab('11', 16, 6) + lab('10', 16, 6, MISS);
  }
  return g;
}

const draw = () => {
  check();
  let s = text(48, 84, 'Partial proofs', 34, ink, 'start', 'bold');
  s += text(48, 124, 'extend to the full cube', 34, ink, 'start', 'bold');
  s += text(48, 164, 'exactly for equal weights,', 20, REAL, 'start', 'bold');
  s += text(48, 190, 'up to scale D otherwise', 20, FOLD, 'start', 'bold');
  s += text(48, 236, 'Two nested regions: the bit strings', 15, dim);
  s += text(48, 257, '00, 01, 11 can label a bulk piece;', 15, dim);
  s += text(48, 278, '10 never can (hollow corner).', 15, dim);
  s += text(48, 299, 'A proof table on the three real strings', 15, dim);
  s += text(48, 320, 'still has to give 10 a value.', 15, dim);

  // left square: equal weights, fold
  const S = 150, cy = 222;
  s += text(560, 104, 'equal weights (1, 1)', 17, ink, 'middle', 'bold');
  s += square(560, cy, S, 'fold');
  s += text(560, 336, '10 takes the value at 01', 15, FOLD, 'middle', 'bold');
  s += text(560, 358, 'fold: scale × 1', 15, dim, 'middle');

  // right square: weights 2 and 1, average
  s += text(860, 104, 'weights 2 and 1', 17, ink, 'middle', 'bold');
  s += text(860, 128, 'horizontal edges cost 2', 13, dim, 'middle');
  s += square(860, cy, S, 'avg');
  s += text(860, 336, '10 averages the values at 01 and 11', 15, FOLD, 'middle', 'bold');
  s += text(860, 358, 'average: scale × D, here D = 2', 15, dim, 'middle');

  // right column
  s += text(1160, 196, 'realizable table', 15, REAL, 'end', 'bold');
  s += text(1160, 220, '↓', 18, dim, 'end');
  s += text(1160, 244, 'full cube', 15, ink, 'end', 'bold');
  s += text(1160, 316, 'F₇: 10,485,760 cube edges', 13, dim, 'end');
  s += text(1160, 336, 'checked at scale 4', 13, dim, 'end');
  s += text(1160, 358, '(schematic squares)', 12, dim, 'end');
  return s;
};

const description = 'Banner for a paper on contraction proofs of holographic entropy inequalities. Headline: Partial proofs extend to the full cube, exactly for equal weights, up to scale D otherwise. Two nested regions: the bit strings 00, 01, 11 can label a bulk piece; 10 never can. Two schematic squares show the two-bit cube with 00 bottom left, 01 top left, 11 top right and 10 bottom right; the three realizable corners are filled blue and the missing corner 10 is hollow pink. In the left square, equal weights (1, 1), a gold arrow sends 10 to 01: 10 takes the value at 01, a fold with scale times 1. In the right square, weights 2 and 1, the horizontal edges are drawn thick because they cost 2, and two gold arrows lead from 10 to 01 and to 11: 10 takes the average of the values at 01 and 11 (one half each), an average needing scale times D, here D = 2. A side note reads: realizable table, then full cube; F7: 10,485,760 cube edges checked at scale 4.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">THE MISSING CORNER 10</div>
  <svg viewBox="460 120 500 210" style="width:100%;height:220px" aria-label="Two squares of bit strings: equal weights fold the missing corner 10 onto 01; weights 2 and 1 average 01 and 11">${square(560, 222, 150, 'fold', true)}${square(860, 222, 150, 'avg', true)}</svg>
  <div class="eq"><span class="hl">× 1</span> | × D</div>
  <div class="note">equal weights: fold; unequal weights: average after rescaling</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
