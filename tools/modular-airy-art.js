'use strict';
// Banner for modular-airy-covariance-obstruction (DOI 10.5281/zenodo.24767253).
// "This image helps the reader understand" that a formula proposed as the covariance of two random partition
// functions fails the one test every covariance must pass: at inverse temperatures 3/8 and 3/2 (edge units) it
// implies a correlation of about 1.027, above the bound 1, so the combination (3/5)X(3/8) − X(3/2) would have negative
// variance (Theorem 2 and Table 1 of the paper; certificate-output.json diagnostics; the sign itself is certified in
// exact rational arithmetic, −0.018385 < 4π wᵀMw < −0.018384). The bars are drawn to scale except the negative
// bar, which is magnified 20 times and labelled so. The full modular-lift result (conditional) is not drawn.
// Reference: finite-sample-affine-diversification (one clean diagram carries the explanation; colour, restrained
// labels and spacing do the work).
const ink = '#f4f0e8', dim = '#c9c2cf';
const POS = '#9fd3ff', NEG = '#f2a7b5', ACC = '#f0c987';
const colors = [POS, NEG, ACC];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values: Table 1 of the paper (K at inverse temperatures u = 3/8, v = 3/2), weights w = (3/5, −1).
const U = 3 / 8, V = 3 / 2, W1 = 3 / 5, W2 = -1;
const A = 0.0768661673, B = 0.0468940810, D = 0.0271381083;
const VAR = W1 * W1 * A + 2 * W1 * W2 * B + W2 * W2 * D; // ≈ −0.00146296865 (paper, Appendix A)
const CORR = B / Math.sqrt(A * D); // ≈ 1.02674035
const MAG = 20; // magnification of the negative bar (labelled in the image)

// K(u,v) = (2√(uv)/(u+v)) F(uv(u+v)) / (4π), F(q) = ∫_0^1 exp(−q t²) dt (equation (10) of the paper).
const Fq = (q) => { let s = 0, t = 1; for (let k = 0; k < 60; k++) { s += t / (2 * k + 1); t *= -q / (k + 1); } return s; };
const K = (u, v) => (2 * Math.sqrt(u * v) / (u + v)) * Fq(u * v * (u + v)) / (4 * Math.PI);

function check() {
  const near = (x, y, tol) => Math.abs(x - y) < tol;
  if (!near(K(U, U), A, 1e-9) || !near(K(U, V), B, 1e-9) || !near(K(V, V), D, 1e-9)) throw new Error('Table 1 entries do not match K');
  if (!near(CORR, 1.02674035, 1e-7)) throw new Error('correlation must be about 1.02674035');
  if (!near(VAR, -0.00146296865, 1e-9)) throw new Error('witness variance must be about −0.00146296865');
  const four = 4 * Math.PI * VAR;
  if (!(four > -0.018385 && four < -0.018384)) throw new Error('4π wᵀMw must lie in (−0.018385, −0.018384)');
  const eps = (B * B - A * D) / (A + D + 2 * B);
  if (!(eps > 0.00057157118 && eps < 0.00057157120)) throw new Error('sharp repair must be about 0.000571571188');
}

// Bars: Var X(3/8) = A, Var X(3/2) = D (to scale), Var of the combination = VAR (magnified MAG times).
function bars(x0, zeroY, px, small = false) {
  const bw = small ? 70 : 54, gap = small ? 44 : 32;
  const items = [[A, POS], [D, POS], [VAR * MAG, NEG]];
  let s = '';
  items.forEach(([val, c], i) => {
    const x = x0 + i * (bw + gap), h = Math.abs(val) * px;
    const y = val >= 0 ? zeroY - h : zeroY;
    s += `<rect x="${f(x)}" y="${f(y)}" width="${bw}" height="${f(h)}" rx="3" fill="${c}" opacity="${i === 2 ? 1 : 0.85}"/>`;
  });
  const x1 = x0 - 16, x2 = x0 + 3 * bw + 2 * gap + 16;
  s += `<path d="M${f(x1)} ${f(zeroY)}L${f(x2)} ${f(zeroY)}" stroke="${ACC}" stroke-width="${small ? 4 : 2.5}"/>`;
  // shaded forbidden region below zero
  s += `<rect x="${f(x1)}" y="${f(zeroY)}" width="${f(x2 - x1)}" height="${small ? 70 : 62}" fill="${NEG}" opacity="0.10"/>`;
  return { s, bw, gap };
}

const draw = () => {
  check();
  // Left: headline and plain explanation
  let s = text(48, 80, 'A proposed covariance', 32, ink, 'start', 'bold');
  s += text(48, 120, 'gives negative variance', 32, NEG, 'start', 'bold');
  s += text(48, 168, 'Random partition functions at two inverse', 16, ink);
  s += text(48, 190, 'temperatures must have a covariance: every', 16, ink);
  s += text(48, 212, 'combination of them has variance ≥ 0. The', 16, ink);
  s += text(48, 234, 'real-temperature Airy seed of a modular RMT₂', 16, ink);
  s += text(48, 256, 'amplitude fails this test at every finite entropy.', 16, ink);
  s += text(48, 300, 'Certified: −0.018385 &lt; 4π wᵀMw &lt; −0.018384', 15, ACC, 'start', 'bold');
  s += text(48, 324, 'with weights w = (3/5, −1), exact rational bounds.', 14, dim);
  s += text(48, 356, 'For the modular lift the failure is conditional on a genus-zero premise.', 13, dim);

  // Centre: the 2×2 matrix (Table 1)
  const mx = 560, my = 120, cw = 112, ch = 52;
  s += text(mx + cw, 66, 'Proposed covariance (Table 1)', 15, dim, 'middle', 'bold');
  s += text(mx + cw / 2, my - 18, 'u = 3/8', 14, dim, 'middle');
  s += text(mx + 1.5 * cw, my - 18, 'v = 3/2', 14, dim, 'middle');
  s += text(mx - 12, my + ch / 2 + 5, '3/8', 14, dim, 'end');
  s += text(mx - 12, my + 1.5 * ch + 5, '3/2', 14, dim, 'end');
  s += `<path d="M${mx - 2} ${my - 4}h-8v${2 * ch + 8}h8M${mx + 2 * cw + 2} ${my - 4}h8v${2 * ch + 8}h-8" stroke="${ink}" stroke-width="2" fill="none"/>`;
  [[A, 0, 0, POS], [B, 1, 0, ACC], [B, 0, 1, ACC], [D, 1, 1, POS]].forEach(([v, c, r, col]) => {
    s += text(mx + c * cw + cw / 2, my + r * ch + ch / 2 + 7, v.toFixed(4), 20, col, 'middle', 'bold');
  });
  s += text(mx + cw, my + 2 * ch + 30, 'inverse temperatures in Airy edge units', 13, dim, 'middle');
  // correlation gauge: allowed range up to 1, needle at ≈ 1.027
  const gx0 = 540, gx1 = 860, gy = 308, lo = 0.9, hi = 1.06;
  const gxOf = (r) => gx0 + (r - lo) / (hi - lo) * (gx1 - gx0);
  s += `<rect x="${gx0}" y="${gy - 7}" width="${f(gxOf(1) - gx0)}" height="14" rx="3" fill="${POS}" opacity="0.35"/>`;
  s += `<path d="M${f(gxOf(1))} ${gy - 16}V${gy + 16}" stroke="${ink}" stroke-width="2.5"/>`;
  s += `<path d="M${f(gxOf(CORR))} ${gy - 18}V${gy + 18}" stroke="${NEG}" stroke-width="4" stroke-linecap="round"/>`;
  s += text(f(gxOf(1)), gy + 34, '1 = largest possible correlation', 13, dim, 'end');
  s += text(f(gxOf(CORR)), gy - 26, 'implied ≈ 1.027', 14, NEG, 'middle', 'bold');
  s += text(gx0, gy - 26, 'correlation', 14, dim, 'start');

  // Right: variance bars
  const zeroY = 250, px = 1500;
  const { s: bs, bw, gap } = bars(916, zeroY, px);
  s += bs;
  s += text(1029, 66, 'Variances', 15, dim, 'middle', 'bold');
  s += text(916 + bw / 2, zeroY - A * px - 10, A.toFixed(4), 13, POS, 'middle');
  s += text(916 + bw + gap + bw / 2, zeroY - D * px - 10, D.toFixed(4), 13, POS, 'middle');
  s += text(916 + bw / 2, zeroY + 22, 'X(3/8)', 13, dim, 'middle');
  s += text(916 + bw + gap + bw / 2, zeroY + 22, 'X(3/2)', 13, dim, 'middle');
  s += text(1150, zeroY - 8, 'variance must be ≥ 0', 13, ACC, 'end', 'bold');
  const nx = 916 + 2 * (bw + gap) + bw / 2;
  s += text(nx, zeroY + Math.abs(VAR) * MAG * px + 20, '≈ −0.00146', 14, NEG, 'middle', 'bold');
  s += text(1150, 352, '(3/5)X(3/8) − X(3/2); negative bar shown ×20', 12, dim, 'end');
  return s;
};

const description = 'Banner for a paper on covariance positivity in a modular random-matrix (RMT2) amplitude. Headline: A proposed covariance gives negative variance. Plain text explains that random partition functions at two inverse temperatures must have a covariance, so every combination has variance at least zero, and that the real-temperature Airy seed of a modular RMT2 amplitude fails this test at every finite entropy; the certified bound −0.018385 < 4π wᵀMw < −0.018384 with weights (3/5, −1) is quoted, and a note says the modular lift fails only conditionally, on the cited genus-zero premise. In the centre, the proposed 2 by 2 covariance matrix of Table 1 at inverse temperatures 3/8 and 3/2 in Airy edge units (0.0769, 0.0469, 0.0469, 0.0271), above a correlation gauge whose allowed range ends at 1, with the implied correlation of about 1.027 marked just beyond it. On the right, variance bars: the two diagonal variances to scale above a zero line labelled variance must be at least 0, and the variance of (3/5)X(3/8) − X(3/2), about −0.00146, dipping below the line, drawn 20 times magnified and labelled so.';

const thumbnailHero = () => {
  check();
  const { s } = bars(40, 130, 1100, true);
  return `<div class="eq-label">TWO INVERSE TEMPERATURES: 3/8 AND 3/2</div>
  <svg viewBox="0 0 400 220" style="width:100%;height:220px" aria-label="Two positive variance bars and a third bar dipping below the zero line">${s}</svg>
  <div class="eq">correlation ≈ <span class="hl">1.027</span> &gt; 1</div>
  <div class="note">so one combination has negative variance (bar ×20)</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
