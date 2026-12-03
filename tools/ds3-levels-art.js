'use strict';
// Banner for ds3-static-patch-repeated-levels (DOI 10.5281/zenodo.24767291).
// "This image helps the reader understand" that when the infinitely many labels (n, m) sharing a level n/m of the
// proposed de Sitter static-patch spectrum are summed by the rule the spectrum came from (the contour rule), they give
// no separate levels but a continuous weight W(x) that dips below zero, certified below -0.44 on the whole stretch
// 0.29 <= x <= 0.68 (Theorem 3.1; results/verify.txt "Interval certificate: W(x) < -0.44103 < -0.441 on [0.29, 0.68]").
// The curve redraws Figure 1 of the paper (contour-density.pdf) from the same 44-term Taylor series as
// code/make_figure.py; check() also compares W(1/2) with the totient-sieve diagnostic -2.607454 in verify.txt.
// The fan on the right is a schematic of the repeated labels (1,2), (2,4), (3,6), (4,8) with weights mu(m); it carries no
// new numbers. Reference: finite-sample-affine-diversification (one shared chart carries the explanation; colour,
// restrained labels and spacing do the work).
const ink = '#f4f0e8', dim = '#c9c2cf';
const CURVE = '#9fd3ff', NEG = '#f2a7b5', BAR = '#f0c987';
const colors = [CURVE, NEG, BAR];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values (Theorem 3.1, Figure 1 and results/verify.txt).
const CERT = [0.29, 0.68], CERT_BOUND = -0.44, SIEVE_HALF = -2.607454, FIVE_TERM = -0.5302, XMAX = 1.55;

function zeta(k) { // k >= 2, Euler-Maclaurin tail
  const N = 1000;
  let s = 0;
  for (let n = 1; n < N; n++) s += n ** -k;
  return s + N ** (1 - k) / (k - 1) + N ** -k / 2 + k * N ** (-k - 1) / 12;
}
const COEF = (() => { // W(x) = 12 + sum_j 2 (-1)^j (2 pi)^(2j) zeta(2j) / ((2j)! zeta(2j+1)) x^(2j-1), j = 1..44
  const c = [];
  let fact = 1;
  for (let j = 1; j <= 44; j++) {
    fact *= (2 * j - 1) * (2 * j);
    c.push(2 * (-1) ** j * (2 * Math.PI) ** (2 * j) * zeta(2 * j) / (fact * zeta(2 * j + 1)));
  }
  return c;
})();
const W = (x) => COEF.reduce((s, c, i) => s + c * x ** (2 * i + 1), 12);
const mu = (m) => {
  let r = 1;
  for (let p = 2; p * p <= m; p++) if (m % p === 0) { m /= p; if (m % p === 0) return 0; r = -r; }
  return m > 1 ? -r : r;
};
const LABELS = [[1, 2], [2, 4], [3, 6], [4, 8]];

function check() {
  if (W(0) !== 12) throw new Error('W(0) must be 12');
  if (Math.abs(W(0.5) - SIEVE_HALF) > 1e-3) throw new Error('W(1/2) must match the totient-sieve value -2.607454');
  if (!(W(0.5) < FIVE_TERM)) throw new Error('W(1/2) must lie below the five-term bound -0.5302');
  for (let i = 0; i <= 390; i++) {
    const x = CERT[0] + (CERT[1] - CERT[0]) * i / 390;
    if (!(W(x) < CERT_BOUND)) throw new Error('W must be below -0.44 on [0.29, 0.68]');
  }
  const mus = LABELS.map(([, m]) => mu(m)).join(',');
  if (mus !== '-1,0,1,0') throw new Error('mu(2), mu(4), mu(6), mu(8) must be -1, 0, +1, 0');
  if (LABELS.some(([n, m]) => n / m !== 0.5)) throw new Error('every pictured label must sit at level 1/2');
}

// Chart geometry: x in [0, 1.55] -> [X0, X1]; W in [WLO, WHI] -> [Y1, Y0].
function chart(X0, X1, Y0, Y1, WLO, WHI, opts = {}) {
  const px = (x) => X0 + (X1 - X0) * x / XMAX, py = (w) => Y0 + (Y1 - Y0) * (WHI - w) / (WHI - WLO);
  const pts = Array.from({ length: 311 }, (_, i) => { const x = XMAX * i / 310; return [x, W(x)]; });
  let s = '';
  // negative regions: fill between curve and zero line
  let run = [];
  const flush = () => {
    if (run.length > 1) {
      s += `<path d="M${f(px(run[0][0]))} ${f(py(0))}${run.map(([x, w]) => `L${f(px(x))} ${f(py(w))}`).join('')}L${f(px(run[run.length - 1][0]))} ${f(py(0))}Z" fill="${NEG}" opacity="0.38"/>`;
    }
    run = [];
  };
  for (const p of pts) { if (p[1] < 0) run.push(p); else flush(); }
  flush();
  s += `<path d="M${f(X0)} ${f(py(0))}L${f(X1)} ${f(py(0))}" stroke="${dim}" stroke-width="1.5"/>`;
  s += `<path d="${pts.map(([x, w], i) => `${i ? 'L' : 'M'}${f(px(x))} ${f(py(w))}`).join('')}" fill="none" stroke="${CURVE}" stroke-width="${opts.w || 3.5}" stroke-linejoin="round"/>`;
  const yb = py(WLO) - (opts.barGap || 6);
  s += `<path d="M${f(px(CERT[0]))} ${f(yb)}L${f(px(CERT[1]))} ${f(yb)}" stroke="${BAR}" stroke-width="${opts.bw || 7}" stroke-linecap="butt"/>`;
  return { s, px, py, yb };
}

const draw = () => {
  check();
  let s = text(48, 84, 'Counting the repeated', 28, ink, 'start', 'bold');
  s += text(48, 120, 'levels gives negative weight', 28, NEG, 'start', 'bold');
  const body = ['In the proposed static-patch spectrum of',
    'three-dimensional de Sitter gravity, infinitely',
    'many labels (n, m) share each level n/m.',
    'Summed by the contour rule, they give no',
    'separate levels but a continuous weight W,',
    'certified below −0.44 on [0.29, 0.68].'];
  body.forEach((l, i) => { s += text(48, 168 + i * 23, l, 16, ink); });
  s += text(48, 330, 'Contour rule, spin-zero primary spectrum,', 13, dim);
  s += text(48, 350, 'before boundary gravitons are restored.', 13, dim);
  // Figure 1 redrawn
  const X0 = 480, X1 = 890;
  const c = chart(X0, X1, 60, 340, -4.4, 12.5);
  s += c.s;
  s += text(c.px(0.36), 112, 'W(x), the contour weight', 15, CURVE, 'start', 'bold');
  s += text(f(c.px(CERT[1]) + 10), f(c.yb + 5), 'certified: W &lt; −0.44', 15, BAR, 'start', 'bold');
  s += text(f(c.px(0) - 6), f(c.py(0) + 5), '0', 13, dim, 'end');
  s += text(f(c.px(0) - 6), f(c.py(12) + 5), '12', 13, dim, 'end');
  [[0, '0'], [0.5, '0.5'], [1, '1'], [1.5, '1.5']].forEach(([x, l]) => {
    s += `<path d="M${f(c.px(x))} 352L${f(c.px(x))} 358" stroke="${dim}" stroke-width="1.5"/>`;
    s += text(f(c.px(x)), 372, l, 13, dim, 'middle');
  });
  s += text(f((c.px(1) + c.px(1.5)) / 2), 372, 'level x = n/m', 13, dim, 'middle');
  s += `<path d="M${f(X0)} 352L${f(X1)} 352" stroke="${dim}" stroke-width="1" opacity="0.6"/>`;
  // Fan: many labels, one level (schematic)
  const FX = 1128, FY = 214;
  s += text(1046, 80, 'Many labels, one level', 15, ink, 'middle', 'bold');
  LABELS.forEach(([n, m], i) => {
    const y = 124 + i * 50, w = mu(m), wl = w > 0 ? '+1' : w < 0 ? '−1' : '0';
    s += `<path d="M1030 ${y - 5}L${FX - 8} ${FY}" stroke="${dim}" stroke-width="1.5" opacity="0.7"/>`;
    s += text(938, y, `(${n}, ${m})`, 15, ink);
    s += text(1004, y, wl, 15, w < 0 ? NEG : w > 0 ? CURVE : dim, 'start', 'bold');
  });
  s += text(938, 322, '…', 15, dim);
  s += `<circle cx="${FX}" cy="${FY}" r="7" fill="${BAR}"/>`;
  s += text(FX, FY + 30, 'x = 1/2', 15, BAR, 'middle', 'bold');
  s += text(1046, 352, 'weights μ(m); schematic', 13, dim, 'middle');
  return s;
};

const description = 'Banner for a paper on the repeated levels of the proposed static-patch spectrum of three-dimensional de Sitter gravity. Headline: Counting the repeated levels gives negative weight. Text: in the proposed static-patch spectrum of three-dimensional de Sitter gravity, infinitely many labels (n, m) share each level n/m; summed by the contour rule, they give no separate levels but a continuous weight W, certified below −0.44 on [0.29, 0.68]. A caption notes the scope: contour rule, spin-zero primary spectrum, before boundary gravitons are restored. In the centre, Figure 1 of the paper is redrawn: the curve W(x) for x = n/m from 0 to 1.55 starts at 12, falls below zero, rises above zero and dips below zero again; negative regions are shaded, and a bar under the first dip marks the certified interval, labelled certified: W below −0.44. On the right, a schematic fan shows the labels (1, 2), (2, 4), (3, 6), (4, 8) with weights −1, 0, +1, 0 converging on the single level x = 1/2.';

const thumbnailHero = () => {
  check();
  const c = chart(20, 600, 20, 225, -4.6, 12.5, { w: 6, bw: 10, barGap: 4 });
  return `<div class="eq-label">SUMMING THE REPEATED LEVELS</div>
  <svg viewBox="0 0 620 240" style="width:100%;height:220px" aria-label="The contour weight W against x = n/m, negative on a certified interval marked by a bar">${c.s}</svg>
  <div class="eq">W <span class="hl">&lt; −0.44</span> on [0.29, 0.68]</div>
  <div class="note">no separate levels: a continuous weight that goes negative</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
