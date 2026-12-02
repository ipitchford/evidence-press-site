'use strict';
// Banner for causal-order-curvature-precision (DOI 10.5281/zenodo.24750790).
// "This image helps the reader understand" that the noise of the causal-set wave operator (and so of the curvature
// estimate -2B1) on a single sprinkling now has an exact leading formula, Var(B1) ~ 96(2 - p)^-5 (K^3/rho) log(KV)
// (Theorem 1), and that with the second-order constant beta = gamma + log 2 - 13/12 = 0.187 (Proposition 5) the formula
// comes within a few per cent of the exact variance at realistic sizes, where the leading term alone is up to 14% off.
// Sources: Theorem 1, Proposition 5, Section 9 and results/check_second_order.txt (exact Poisson-mixture variance divided
// by 3K^2p log T and by 3K^2p(log T + beta) at (p, T) = (1/64, 8), (1/100, 100), (1e-3, 100), (1e-4, 1000)); Figure 1
// (layers.pdf). The sprinkling on the right is a schematic of Figure 1 (a seeded toy sample, not data from the paper):
// it shows the marked tip, the first three layers, and a distant point that is still in layer 0.
// Reference: finite-sample-affine-diversification (one shared structure carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const LEAD = '#f2a7b5', CORR = '#9fd3ff', L0 = '#f0c987', L1 = '#9fd3ff', L2 = '#c7a6f0';
const colors = [LEAD, CORR, L0];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values: results/check_second_order.txt, first table (rows used in Section 9 of the paper).
const SIZES = [
  { T: '8', p: '1/64', lead: 1.137283, corr: 1.043434 },
  { T: '100', p: '1/100', lead: 1.068102, corr: 1.026416 },
  { T: '100', p: '10⁻³', lead: 1.043327, corr: 1.002608 },
  { T: '1000', p: '10⁻⁴', lead: 1.027339, corr: 1.000257 },
];
const BETA = 0.1870295121281448; // results/check_second_order.txt: beta = gamma + log 2 - 13/12
const EULER_GAMMA = 0.5772156649015329;

function check() {
  if (Math.abs(EULER_GAMMA + Math.log(2) - 13 / 12 - BETA) > 1e-12) throw new Error('beta must equal gamma + log 2 - 13/12');
  if (BETA.toFixed(3) !== '0.187') throw new Error('beta rounds to 0.187');
  for (const s of SIZES) {
    if (!(s.lead > 1 && s.corr > 1 && Math.abs(s.corr - 1) < Math.abs(s.lead - 1))) throw new Error('corrected ratio must be closer to 1 at T = ' + s.T);
  }
  // Theorem 1 constant: 96(2 - p)^-5 runs from 3 (p -> 0) to 96 (p = 1); Lemma 16: sum_r f_p(r)^2 = 6/[p(2 - p)^5].
  const c = (p) => 96 / Math.pow(2 - p, 5);
  if (c(1) !== 96 || Math.abs(c(1e-12) - 3) > 1e-9) throw new Error('96(2 - p)^-5 must run from 3 to 96');
  const p = 0.5, q = 1 - p;
  let A = 0;
  for (let r = 0; r < 400; r++) {
    const fr = Math.pow(q, r) - 2 * p * r * Math.pow(q, r - 1) + (r >= 2 ? p * p * (r * (r - 1) / 2) * Math.pow(q, r - 2) : 0);
    A += fr * fr;
  }
  if (Math.abs(A - 6 / (p * Math.pow(2 - p, 5))) > 1e-9) throw new Error('sum f_p(r)^2 must equal 6/[p(2-p)^5]');
  // 1/1.137283 = 0.879 and 1/1.043434 = 0.958 (the 88% / 96% of the practical summary)
  if (Math.round(100 / SIZES[0].lead) !== 88 || Math.round(100 / SIZES[0].corr) !== 96) throw new Error('88% / 96% at Sorkin size');
  const pts = sprinkle();
  if (!pts.some((q2) => q2.layer === 0 && q2.u + q2.v > 1.0)) throw new Error('schematic needs a distant layer-0 point');
}

// Seeded toy sprinkling in null coordinates (u, v) in [0,1]^2, both increasing into the past of the tip.
function sprinkle() {
  let s = 20261202;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const P = [];
  for (let i = 0; i < 46; i++) P.push({ u: 0.03 + 0.94 * rnd(), v: 0.03 + 0.94 * rnd() });
  for (const a of P) a.layer = P.filter((b) => b.u < a.u && b.v < a.v).length;
  return P;
}

function chart(x0, y0, w, h, small = false) {
  const lo = 0.98, hi = 1.16;
  const Y = (r) => y0 + h - ((r - lo) / (hi - lo)) * h;
  const X = (i) => x0 + w * (0.14 + 0.24 * i);
  let s = '';
  for (const r of [1.05, 1.1, 1.15]) {
    s += `<path d="M${x0} ${f(Y(r))}H${x0 + w}" stroke="${dim}" stroke-width="1" opacity="0.25"/>`;
    if (!small) s += text(x0 - 8, f(Y(r) + 5), r.toFixed(2), 13, dim, 'end');
  }
  s += `<path d="M${x0} ${f(Y(1))}H${x0 + w}" stroke="${ink}" stroke-width="2"/>`;
  if (!small) s += text(x0 - 8, f(Y(1) + 5), '1', 13, ink, 'end', 'bold');
  SIZES.forEach((d, i) => {
    const x = X(i);
    s += `<path d="M${f(x)} ${f(Y(d.lead))}V${f(Y(d.corr))}" stroke="${dim}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    s += `<circle cx="${f(x)}" cy="${f(Y(d.lead))}" r="${small ? 9 : 7}" fill="none" stroke="${LEAD}" stroke-width="${small ? 4 : 3}"/>`;
    s += `<circle cx="${f(x)}" cy="${f(Y(d.corr))}" r="${small ? 9 : 7}" fill="${CORR}"/>`;
    if (!small) {
      s += text(f(x), y0 + h + 22, 'T = ' + d.T, 14, ink, 'middle', 'bold');
      s += text(f(x), y0 + h + 40, 'p = ' + d.p, 13, dim, 'middle');
    }
  });
  return s;
}

function diamond(cx, ty, hh) {
  // tip at (cx, ty); a point (u, v) sits at x = cx + (v - u) hh, y = ty + (u + v) hh
  const P = sprinkle();
  const col = (l) => (l === 0 ? L0 : l === 1 ? L1 : l === 2 ? L2 : null);
  let s = `<path d="M${cx} ${ty}L${cx + hh} ${ty + hh}L${cx} ${ty + 2 * hh}L${cx - hh} ${ty + hh}Z" fill="none" stroke="${dim}" stroke-width="1.5" opacity="0.6"/>`;
  for (const a of P) {
    const x = cx + (a.v - a.u) * hh, y = ty + (a.u + a.v) * hh, c = col(a.layer);
    s += c ? `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${c}"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="${dim}" opacity="0.45"/>`;
  }
  s += `<path d="M${cx} ${ty - 8}L${cx + 8} ${ty}L${cx} ${ty + 8}L${cx - 8} ${ty}Z" fill="${ink}"/>`;
  return s;
}

const draw = () => {
  check();
  let s = text(48, 74, 'One causal set, one curvature estimate', 32, ink, 'start', 'bold');
  s += text(48, 112, 'Var(B1) ≈ 96(2 − p)<tspan baseline-shift="super" font-size="15">−5</tspan> (K<tspan baseline-shift="super" font-size="15">3</tspan>/ρ) log(KV)', 24, CORR, 'start', 'bold');
  s += text(48, 166, 'On a single sprinkled causal set the wave', 16, ink);
  s += text(48, 188, 'operator at the tip of a 2D diamond is noisy.', 16, ink);
  s += text(48, 210, 'Its variance is now exact to leading order,', 16, ink);
  s += text(48, 232, 'for every smearing fraction p = K/ρ; the', 16, ink);
  s += text(48, 254, 'curvature estimate −2B1 has four times it.', 16, ink);
  s += text(48, 292, 'With the second-order constant 0.187 the', 16, ink);
  s += text(48, 314, 'formula is within a few per cent of the', 16, ink);
  s += text(48, 336, 'exact variance (chart).', 16, ink);
  // chart
  s += text(520, 160, 'exact variance ÷ formula', 14, dim, 'start', 'bold');
  s += `<circle cx="532" cy="183" r="6" fill="none" stroke="${LEAD}" stroke-width="3"/>` + text(546, 188, 'leading term', 14, LEAD);
  s += `<circle cx="672" cy="183" r="6" fill="${CORR}"/>` + text(686, 188, 'with 0.187', 14, CORR);
  s += chart(520, 200, 330, 120);
  // schematic sprinkling
  s += diamond(1015, 150, 92);
  s += text(1015, 132, 'tip', 14, ink, 'middle', 'bold');
  s += `<circle cx="918" cy="356" r="5" fill="${L0}"/>` + text(928, 361, 'layer 0', 13, L0);
  s += `<circle cx="1003" cy="356" r="5" fill="${L1}"/>` + text(1013, 361, '1', 13, L1);
  s += `<circle cx="1036" cy="356" r="5" fill="${L2}"/>` + text(1046, 361, '2', 13, L2);
  s += text(1068, 361, '(schematic)', 13, dim);
  return s;
};

const description = 'Banner for a paper on the noise of the causal-set wave operator on one sprinkled causal set. Headline: One causal set, one curvature estimate. Formula: Var(B1) ≈ 96(2 − p)⁻⁵ (K³/ρ) log(KV). Text: on a single sprinkled causal set the wave operator at the tip of a two-dimensional diamond is noisy; its variance is now exact to leading order for every smearing fraction p = K/ρ, and the curvature estimate −2B1 has four times it; with the second-order constant 0.187 the formula is within a few per cent of the exact variance. A chart plots exact variance divided by the formula at four sizes (T = 8, p = 1/64; T = 100, p = 1/100; T = 100, p = 10⁻³; T = 1000, p = 10⁻⁴): hollow markers for the leading term at 1.137, 1.068, 1.043 and 1.027, and filled markers with the constant 0.187 at 1.043, 1.026, 1.0026 and 1.0003, each closer to the line at 1. On the right, a schematic sprinkling in a causal diamond below a marked tip, with layers 0, 1 and 2 coloured and a distant point still in layer 0.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">EXACT VARIANCE ÷ FORMULA, FOUR SIZES</div>
  <svg viewBox="500 180 370 160" style="width:100%;height:200px" aria-label="Exact variance divided by the formula at four sizes: hollow leading-term markers above the line at 1, filled corrected markers close to it">${chart(520, 200, 330, 120, true)}</svg>
  <div class="eq">Var ≈ <span class="hl">96(2−p)⁻⁵</span> (K³/ρ) log(KV)</div>
  <div class="note">one sprinkled causal set, a two-dimensional diamond; filled markers include the constant 0.187</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
