'use strict';
// Banner for schatten-strict-dimension-growth (DOI 10.5281/zenodo.24732498).
// Source: Theorem 1 (C_p(m,n+1) > C_p(m,n) for 1 < p < 2), Corollary 5 (c_p(m) is attained in no finite size),
// Remark 7 (p >= 2: the constant is reached at n = m and stays there).
// SCHEMATIC ONLY: step heights are not known and are not drawn as data.
const ink = '#f4f0e8', dim = '#b3ab9c', dark = '#1d1a16';
const RISE = '#f0c987', FLAT = '#8fd3c2';
const colors = [RISE, FLAT, '#e3a0c8'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const N = 10, M = 3; // schematic: ten sizes, the marked size n = m drawn at the third step
// Schematic heights in [0,1): strictly increasing, gaps shrinking, never reaching 1.
const level = (n) => 1 - 0.62 * Math.pow(0.7, n - 1);
const flat = (n) => 0.42 * Math.min(n, M) / M; // p >= 2: rises to n = m, then flat

function check() {
  for (let n = 1; n < N; n++) {
    if (!(level(n + 1) > level(n)) || !(level(n + 1) < 1)) throw new Error('staircase must rise strictly below the ceiling');
    if (n >= M && flat(n + 1) !== flat(n)) throw new Error('p >= 2 line must be flat from n = m');
  }
}

function plot(X0, Y0, W, H, small = false) {
  const f = (v) => v.toFixed(1);
  const sx = (n) => X0 + (n - 1) * W / N;
  const sy = (v) => Y0 + H - v * H;
  let s = '';
  // axes
  s += `<path d="M${X0} ${Y0 - 6}L${X0} ${Y0 + H}L${X0 + W + 10} ${Y0 + H}" fill="none" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  // ceiling c_p(m)
  s += `<path d="M${X0} ${f(sy(1))}L${X0 + W + 10} ${f(sy(1))}" stroke="${ink}" stroke-opacity="0.85" stroke-width="2" stroke-dasharray="8 7"/>`;
  // p >= 2 line (quiet)
  let d = '';
  for (let n = 1; n <= N; n++) d += `${n === 1 ? 'M' : 'L'}${f(sx(n))} ${f(sy(flat(n)))}L${f(sx(n + 1))} ${f(sy(flat(n)))}`;
  s += `<path d="${d}" fill="none" stroke="${FLAT}" stroke-opacity="0.85" stroke-width="${small ? 3 : 3}" stroke-linejoin="round"/>`;
  // 1 < p < 2 staircase
  d = '';
  for (let n = 1; n <= N; n++) d += `${n === 1 ? 'M' : 'L'}${f(sx(n))} ${f(sy(level(n)))}L${f(sx(n + 1))} ${f(sy(level(n)))}`;
  s += `<path d="${d}" fill="none" stroke="${RISE}" stroke-width="${small ? 4 : 5}" stroke-linejoin="round" stroke-linecap="round"/>`;
  // n = m marker
  s += `<path d="M${f(sx(M))} ${f(sy(level(M)) - 4)}L${f(sx(M))} ${Y0 + H}" stroke="${ink}" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  if (!small) {
    s += text(X0 + W + 6, sy(1) - 10, 'ceiling c<tspan baseline-shift="sub" font-size="13">p</tspan>(m), never reached', 15, ink, 'end');
    s += text(sx(1) + 4, sy(level(1)) - 10, 'C(m,1)', 14, RISE);
    s += text(sx(2) + 4, sy(level(2)) - 10, 'C(m,2)', 14, RISE);
    s += text(sx(3) + 4, sy(level(3)) - 10, 'C(m,3) …', 14, RISE);
    s += text(sx(8), sy(level(8)) + 30, '1 &lt; p &lt; 2', 18, RISE, 'middle', 'bold');
    s += text(sx(8), sy(flat(8)) + 26, 'p ≥ 2: flat from n = m', 16, FLAT, 'middle', 'bold');
    s += text(sx(M), Y0 + H + 20, 'n = m', 14, ink, 'middle');
    s += text(X0 + W + 10, Y0 + H + 20, 'matrix size n →', 14, dim, 'end');
    s += text(X0 - 10, Y0 + 4, 'best', 13, dim, 'end');
    s += text(X0 - 10, Y0 + 20, 'constant', 13, dim, 'end');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 84, 'Bigger matrices', 36, ink, 'start', 'bold');
  s += text(48, 128, 'always do worse', 36, ink, 'start', 'bold');
  s += text(48, 182, 'For Schatten exponents 1 &lt; p &lt; 2 the', 17, dim);
  s += text(48, 206, 'best constant in the matrix triangle', 17, dim);
  s += text(48, 230, 'inequality rises at every matrix size', 17, dim);
  s += text(48, 254, 'and is reached by no finite size.', 17, dim);
  s += text(48, 306, 'For p ≥ 2 it stops at n = m.', 17, ink, 'start', 'bold');
  s += text(48, 360, 'schematic, not to scale', 14, dim);
  s += plot(560, 70, 580, 260);
  return s;
};

const description = 'Banner for a paper on Lee\'s Schatten-norm constant. Headline: Bigger matrices always do worse. On the right, a schematic plot of best constant against matrix size n: a gold staircase labelled 1 < p < 2, with steps C(m,1), C(m,2), C(m,3) and so on, rises at every size with ever shorter steps towards a dashed ceiling c_p(m) that it never reaches; a quieter green line labelled p ≥ 2 rises until the marked size n = m and is flat after it. A caption says the plot is schematic, not to scale: the step heights are not known.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SCHEMATIC · NOT TO SCALE</div>
  <svg viewBox="40 50 600 270" style="width:100%;height:230px" aria-label="A staircase rising at every step towards a ceiling it never reaches">${plot(60, 60, 560, 240, true)}</svg>
  <div class="eq"><span class="hl">C(m,n+1) &gt; C(m,n)</span></div>
  <div class="note">1 &lt; p &lt; 2: the constant never stops growing</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
