'use strict';
// Banner for airy-edge-replica-moments (DOI 10.5281/zenodo.24747834).
// "This image helps the reader understand" that knowing every whole-number power of the partition function Z(1)
// does not fix the quenched free energy: over laws of Z(1) with the Airy integer moments the finite free energies fill a
// half-line [F*(1), ∞) whose start is at least 1.295 (two-node Gauss bound 1.29517; Jensen 1.1822) (Corollary 8 and
// "Numbers at b = 1"); adding pair correlations caps the free energy below 6.98 (Proposition 12), giving the window
// [1.29516, 6.98] (the "Scale" paragraph); the Airy ensemble's own value is one point, about 1.544 (numerical, not
// certified). Values: results/gauss_bounds.txt and results/airy_scale.json.
// Reference: finite-sample-affine-diversification (an uncertainty region carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c2b8c6';
const HALF = '#f0c987', PAIR = '#9fd3ff', AIRY = '#f2a7b5';
const colors = [HALF, PAIR, AIRY];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
// Source values (b = 1).
const V = { jensen: 1.1822, gauss: 1.29517, window: 1.29516, pairCap: 6.98, airy: 1.54439 };
function check() {
  if (!(V.jensen < V.window && V.window < V.gauss && V.gauss < V.airy && V.airy < V.pairCap)) throw new Error('ordering must match the paper');
  if (V.pairCap !== 6.98 || V.gauss !== 1.29517) throw new Error('values must match gauss_bounds.txt');
}

// One free-energy axis from 0 to 7.6, then a break and an arrow towards infinity.
function axis(X0, Y0, W, small = false) {
  const xMax = 7.6;
  const X = (v) => X0 + (v / xMax) * W;
  const end = X0 + W + (small ? 70 : 90);
  const bandH = small ? 22 : 16;
  const yHalf = Y0 - (small ? 86 : 100), yPair = Y0 - (small ? 44 : 50);
  let s = '';
  // axis with break
  s += `<path d="M${X0} ${Y0}L${f(X0 + W)} ${Y0}" stroke="${dim}" stroke-width="2"/>`;
  s += `<path d="M${f(X0 + W + 8)} ${Y0 + 7}L${f(X0 + W + 16)} ${Y0 - 7}M${f(X0 + W + 16)} ${Y0 + 7}L${f(X0 + W + 24)} ${Y0 - 7}" stroke="${dim}" stroke-width="2"/>`;
  s += `<path d="M${f(X0 + W + 30)} ${Y0}L${f(end)} ${Y0}M${f(end - 10)} ${Y0 - 6}L${f(end)} ${Y0}L${f(end - 10)} ${Y0 + 6}" stroke="${dim}" stroke-width="2" fill="none"/>`;
  if (!small) {
    for (let t = 0; t <= 7; t++) {
      s += `<path d="M${f(X(t))} ${Y0}L${f(X(t))} ${Y0 + 7}" stroke="${dim}" stroke-width="1.5"/>`;
      s += text(f(X(t)), Y0 + 26, String(t), 14, dim, 'middle');
    }
    s += text(f(end), Y0 + 26, '∞', 16, dim, 'middle');
  }
  // half-line: integer moments only (start F* is at least 1.295; drawn from 1.295)
  s += `<rect x="${f(X(V.gauss))}" y="${yHalf - bandH / 2}" width="${f(end - X(V.gauss))}" height="${bandH}" rx="${bandH / 2}" fill="${HALF}" fill-opacity="0.85"/>`;
  s += `<path d="M${f(end)} ${yHalf - bandH / 2 - 4}L${f(end + 14)} ${yHalf}L${f(end)} ${yHalf + bandH / 2 + 4}Z" fill="${HALF}"/>`;
  // window with pair correlations
  s += `<rect x="${f(X(V.window))}" y="${yPair - bandH / 2}" width="${f(X(V.pairCap) - X(V.window))}" height="${bandH}" rx="3" fill="${PAIR}" fill-opacity="0.85"/>`;
  s += `<path d="M${f(X(V.pairCap))} ${yPair - bandH / 2 - 6}L${f(X(V.pairCap))} ${yPair + bandH / 2 + 6}" stroke="${PAIR}" stroke-width="3"/>`;
  // Jensen tick and Gauss start
  s += `<path d="M${f(X(V.jensen))} ${Y0 - 6}L${f(X(V.jensen))} ${yHalf + 14}" stroke="${dim}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  s += `<path d="M${f(X(V.gauss))} ${Y0}L${f(X(V.gauss))} ${yHalf - bandH / 2 - 8}" stroke="${HALF}" stroke-width="2"/>`;
  // the Airy ensemble's own value
  s += `<circle cx="${f(X(V.airy))}" cy="${Y0}" r="${small ? 10 : 8}" fill="${AIRY}" stroke="#1d1420" stroke-width="2"/>`;
  if (!small) {
    s += text(f(X(V.gauss) + 6), yHalf - bandH / 2 - 10, 'every integer moment of Z matches: starts at F* ≥ 1.295, runs to ∞', 14, HALF, 'start', 'bold');
    s += text(f(X(V.pairCap)), yPair - bandH / 2 - 8, '+ pair correlations: below 6.98', 14, PAIR, 'end', 'bold');
    s += text(f(X(V.airy) + 12), Y0 - 12, 'Airy ensemble ≈ 1.544', 14, AIRY, 'start', 'bold');
    s += text(f(X(V.jensen) - 4), Y0 + 46, 'Jensen 1.18', 12, dim, 'end');
    s += text(X0 + W / 2, Y0 + 50, 'quenched free energy at b = 1 (edge units)', 13, dim, 'middle');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 86, 'Same integer replicas,', 34, ink, 'start', 'bold');
  s += text(48, 128, 'different free energy.', 34, HALF, 'start', 'bold');
  s += text(48, 180, 'At the Airy edge of JT gravity, every whole-number', 17, ink);
  s += text(48, 204, 'power of the partition function leaves a whole', 17, ink);
  s += text(48, 228, 'half-line of free energies open.', 17, ink);
  s += text(48, 284, 'Continuous boundary lengths restore uniqueness;', 15, dim);
  s += text(48, 306, 'the Airy ensemble itself has one value.', 15, dim);
  s += text(48, 350, 'pink dot: numerical, not certified · bands: proved ranges', 13, dim);
  s += axis(560, 290, 500);
  return s;
};

const description = 'Banner for a paper on the replica trick at the Airy edge of JT gravity. Headline: Same integer replicas, different free energy. At the Airy edge of JT gravity, every whole-number power of the partition function leaves a whole half-line of free energies open; continuous boundary lengths restore uniqueness, and the Airy ensemble itself has one value. A horizontal axis of quenched free energy at b = 1 runs from 0 to 7, then breaks and points to infinity. An amber band starting at 1.295 and running to infinity marks the free energies allowed when every integer moment of Z matches (its start F* is at least 1.295, the two-node Gauss bound; a dashed tick marks the weaker Jensen bound 1.18). A shorter blue band from 1.295 to 6.98 marks the range left once pair correlations are also fixed. A pink dot at about 1.544 marks the Airy ensemble’s own free energy, a numerical value that is not certified.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">QUENCHED FREE ENERGY AT b = 1</div>
  <svg viewBox="540 150 660 160" style="width:100%;height:200px" aria-label="A half-line of free energies from 1.295 to infinity, a band from 1.295 to 6.98 with pair correlations, and the Airy value about 1.544">${axis(560, 280, 500, true)}</svg>
  <div class="eq"><span class="hl">[F*, ∞), F* ≥ 1.295</span></div>
  <div class="note">free energies left open by every integer replica; Airy itself ≈ 1.544</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
