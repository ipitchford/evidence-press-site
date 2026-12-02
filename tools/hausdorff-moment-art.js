'use strict';
// Banner for integrated-hausdorff-moment-singular-values (DOI 10.5281/zenodo.24734348).
// "This image helps the reader understand" that when only the moments of a curve are measured and the target is its
// slope, the recoverable features fall off like e^(-pi sqrt n), and that keeping only the first M = delta^(-kappa)
// moments retains the fraction 1 - (1 - m kappa)_+^2 of what full data would give: three quarters at kappa = 1/(2m),
// everything once kappa >= 1/m (Theorem 1, eqs. (1) and (2); Figure 1, drawn from the formula alone).
// Reference: finite-sample-affine-diversification (one shared structure, colour and restrained labels).
const ink = '#f4f0e8', dim = '#b9b2a4';
const CURVE = '#f0c987', BAR = '#9fd3ff', FLOOR = '#f2a7b5';
const colors = [CURVE, BAR, FLOOR];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
// Surviving fraction of recoverable features, x = m kappa (Theorem 1).
const share = (x) => 1 - Math.max(0, 1 - x) ** 2;
function check() {
  if (share(0.5) !== 0.75) throw new Error('three quarters at kappa = 1/(2m)');
  if (share(1) !== 1 || share(1.3) !== 1 || share(0) !== 0) throw new Error('truncation endpoints');
}

function curve(X0, Y0, W, H, small = false) {
  const XMAX = 1.3, sx = (x) => X0 + x / XMAX * W, sy = (v) => Y0 + H - v * H;
  const pts = [];
  for (let i = 0; i <= 130; i++) pts.push([i / 100, share(i / 100)]);
  const d = pts.map(([x, v], i) => `${i ? 'L' : 'M'}${f(sx(x))} ${f(sy(v))}`).join('');
  let s = `<path d="M${X0} ${Y0 - 6}L${X0} ${Y0 + H}L${X0 + W + 8} ${Y0 + H}" fill="none" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  s += `<path d="${d}L${f(sx(XMAX))} ${Y0 + H}L${X0} ${Y0 + H}Z" fill="${CURVE}" fill-opacity="0.18" stroke="${CURVE}" stroke-width="${small ? 5 : 3.5}" stroke-linejoin="round"/>`;
  s += `<path d="M${f(sx(0.5))} ${Y0 + H}L${f(sx(0.5))} ${f(sy(0.75))}L${X0} ${f(sy(0.75))}" fill="none" stroke="${ink}" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  s += `<path d="M${f(sx(1))} ${Y0 + H}L${f(sx(1))} ${f(sy(1))}" fill="none" stroke="${ink}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  s += `<circle cx="${f(sx(0.5))}" cy="${f(sy(0.75))}" r="${small ? 8 : 6}" fill="${CURVE}"/>`;
  s += `<circle cx="${f(sx(1))}" cy="${f(sy(1))}" r="${small ? 8 : 6}" fill="${ink}"/>`;
  if (!small) {
    s += text(sx(0.5) + 12, sy(0.75) + 24, 'three quarters at κ = 1/(2m)', 15, CURVE, 'start', 'bold');
    s += text(sx(1), sy(1) - 14, 'all kept once κ ≥ 1/m', 15, ink, 'middle', 'bold');
    s += text(X0 - 8, sy(0.75) + 5, '¾', 14, dim, 'end');
    s += text(X0 - 8, sy(1) + 5, '1', 14, dim, 'end');
    s += text(X0 + W + 8, Y0 + H + 22, 'moments kept, M = δ^(−κ): mκ from 0 to 1.3 →', 13, dim, 'end');
    s += text(X0, Y0 - 14, 'share of recoverable features kept: 1 − (1 − mκ)₊²', 13, dim);
  }
  return s;
}

// Problem schematic: a slope curve, "integrate", then moment bars falling towards a noise floor.
function schematic(X0, Y0) {
  let s = `<path d="M${X0} ${Y0 + 40}C${X0 + 20} ${Y0 - 10} ${X0 + 40} ${Y0 + 70} ${X0 + 70} ${Y0 + 20}" fill="none" stroke="${BAR}" stroke-width="3"/>`;
  s += text(X0 + 35, Y0 + 74, 'slope f', 13, BAR, 'middle');
  s += `<path d="M${X0 + 88} ${Y0 + 30}L${X0 + 128} ${Y0 + 30}M${X0 + 120} ${Y0 + 24}L${X0 + 128} ${Y0 + 30}L${X0 + 120} ${Y0 + 36}" fill="none" stroke="${dim}" stroke-width="2"/>`;
  s += text(X0 + 108, Y0 + 16, 'integrate', 12, dim, 'middle');
  const B0 = X0 + 150, base = Y0 + 62, floor = base - 14;
  for (let j = 0; j < 9; j++) {
    const h = 58 * Math.exp(-0.9 * Math.sqrt(j));
    s += `<rect x="${B0 + j * 16}" y="${f(base - h)}" width="10" height="${f(h)}" fill="${h > 14 ? BAR : dim}" fill-opacity="${h > 14 ? 0.85 : 0.35}"/>`;
  }
  s += `<path d="M${B0 - 6} ${floor}L${B0 + 150} ${floor}" stroke="${FLOOR}" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += text(B0 + 152, floor + 4, 'noise δ', 12, FLOOR);
  s += text(B0 + 70, Y0 + 80, 'moments x, x², x³, …', 12, dim, 'middle');
  return s;
}

const draw = () => {
  check();
  let s = text(48, 74, 'Moments of an antiderivative', 34, ink, 'start', 'bold');
  s += text(48, 112, 'singular values fall like e^(−π√n)', 24, CURVE, 'start', 'bold');
  s += text(48, 144, 'about log²(1/δ)/(mπ²) features survive noise δ', 17, dim);
  s += schematic(56, 186);
  s += text(48, 314, 'exact rate exp(−π√(mn)), with a matching lower bound', 15, ink);
  s += curve(640, 96, 500, 210);
  return s;
};

const description = 'Banner for a paper on the integrated Hausdorff moment problem. Headline: Moments of an antiderivative; singular values fall like e to the minus pi root n; about log squared of 1 over delta, divided by m pi squared, features survive noise delta. A small sketch shows a blue slope curve, an arrow labelled integrate, and a row of moment bars for x, x squared, x cubed that shrink quickly below a pink dashed noise floor delta. The main chart is the truncation curve of Figure 1: the share of recoverable features kept, 1 minus (1 minus m kappa) squared, against m kappa from 0 to 1.3, when only the first M = delta to the minus kappa moments are measured. A gold point marks three quarters at kappa = 1/(2m); a white point marks that all features are kept once kappa is at least 1/m.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SHARE OF FEATURES KEPT WITH M = δ^(−κ) MOMENTS</div>
  <svg viewBox="620 80 540 240" style="width:100%;height:230px" aria-label="Truncation curve rising to one at m kappa equal to one, three quarters at one half">${curve(640, 96, 500, 210, true)}</svg>
  <div class="eq"><span class="hl">s<sub>n</sub> ≈ e<sup>−π√(mn)</sup></span></div>
  <div class="note">three quarters of the features at κ = 1/(2m), all of them once κ ≥ 1/m</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
