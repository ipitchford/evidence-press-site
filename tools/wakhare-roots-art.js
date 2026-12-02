'use strict';
// Banner for wakhare-entropy-polynomial-root-counts (DOI 10.5281/zenodo.24735481).
// "This image helps the reader understand" that a proof route meant to need exactly two roots is unboundedly far from
// the truth: for Yuster's whole-number case (r = 1) the certified number of roots climbs 4, 4, 6, 8, 12, 16 as k goes
// 48, 100, 200, 400, 800, 1600 (Theorem C(iii) and Proposition 6.1; results/sign_certificates.json, no undetermined
// points), tracking the comparison scale sqrt(k / log k) of Theorem B, while the inequality itself is true (Ho).
// Reference: finite-sample-affine-diversification (one shared structure, colour and restrained labels).
const ink = '#f4f0e8', dim = '#b9b2a4';
const ROOT = '#f0c987', CONJ = '#9fd3ff', SCALE = '#f2a7b5';
const colors = [ROOT, CONJ, SCALE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
// Certified root counts for r = 1 (exact at k = 48; certified lower bounds from k = 100).
const COUNTS = [[48, 4, true], [100, 4, false], [200, 6, false], [400, 8, false], [800, 12, false], [1600, 16, false]];
function check() {
  const want = [4, 4, 6, 8, 12, 16];
  COUNTS.forEach(([, c], i) => { if (c !== want[i]) throw new Error('counts must match Proposition 6.1'); });
}

function chart(X0, Y0, W, H, small = false) {
  const kMin = 40, kMax = 2000, yMax = 18;
  const X = (k) => X0 + (Math.log(k / kMin) / Math.log(kMax / kMin)) * W;
  const Y = (v) => Y0 + H - (v / yMax) * H;
  const sw = small ? 3 : 2;
  let s = `<path d="M${X0} ${Y0 + H}L${X0 + W} ${Y0 + H}M${X0} ${Y0}L${X0} ${Y0 + H}" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  // conjectured: exactly 2
  s += `<path d="M${X0} ${f(Y(2))}L${X0 + W} ${f(Y(2))}" stroke="${CONJ}" stroke-width="${sw}" stroke-dasharray="8 6"/>`;
  // comparison scale sqrt(k / log k)
  let d = '';
  for (let i = 0; i <= 80; i++) {
    const k = kMin * Math.pow(kMax / kMin, i / 80);
    d += `${i ? 'L' : 'M'}${f(X(k))} ${f(Y(Math.sqrt(k / Math.log(k))))}`;
  }
  s += `<path d="${d}" fill="none" stroke="${SCALE}" stroke-width="${sw}" stroke-opacity="0.9"/>`;
  // certified counts as a rising staircase of dots
  COUNTS.forEach(([k, c, exact], i) => {
    const x = X(k), y = Y(c);
    s += `<path d="M${f(x)} ${f(Y(2))}L${f(x)} ${f(y)}" stroke="${ROOT}" stroke-opacity="0.35" stroke-width="${small ? 6 : 10}"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${small ? 9 : 7}" fill="${exact ? 'none' : ROOT}" stroke="${ROOT}" stroke-width="3"/>`;
    if (!small) {
      s += text(f(x - 8), f(y - 12), exact ? '4' : '≥ ' + c, 15, ROOT, 'end', 'bold');
      s += text(f(x), Y0 + H + 20, String(k), 13, dim, 'middle');
    }
  });
  if (!small) {
    s += text(X0 + W, f(Y(2) + 22), 'conjectured: exactly 2', 14, CONJ, 'end', 'bold');
    s += text(X0 + W / 2, Y0 + H + 42, 'exponent k (whole numbers, log scale)', 13, dim, 'middle');
    s += text(X0 - 10, Y0 - 10, 'roots in (0, 1)', 13, dim, 'start');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 84, 'Meant to have 2 roots.', 34, CONJ, 'start', 'bold');
  s += text(48, 126, 'At exponent 1600: at least 16.', 34, ROOT, 'start', 'bold');
  s += text(48, 178, 'Yuster’s polynomials, whose having exactly two roots', 17, ink);
  s += text(48, 202, 'would prove a binary-entropy inequality, have more', 17, ink);
  s += text(48, 226, 'and more roots as the exponent grows.', 17, ink);
  s += text(48, 282, 'The inequality is true (Ho); the two-root route', 15, dim);
  s += text(48, 304, 'to it fails without bound.', 15, dim);
  s += text(48, 344, 'open dot: exact count at k = 48 · filled: certified lower bounds', 13, dim);
  s += text(48, 366, 'pink curve: √(k / log k), the growth scale of Theorem B (not a fit)', 13, SCALE);
  s += chart(640, 70, 500, 250);
  return s;
};

const description = 'Banner for a paper on the two-root conjectures of Yuster and Wakhare. Headline: Meant to have 2 roots. At exponent 1600: at least 16. Yuster’s polynomials, whose having exactly two roots would prove a binary-entropy inequality, have more and more roots as the exponent grows; the inequality is true (Ho), but the two-root route to it fails without bound. A chart on a logarithmic exponent axis shows root counts in (0, 1) for whole-number exponents: exactly 4 at k = 48 (open dot), and certified lower bounds of at least 4, 6, 8, 12 and 16 at k = 100, 200, 400, 800 and 1600 (filled dots), rising above a dashed line at 2 labelled conjectured: exactly 2, alongside a comparison curve square root of k over log k, the growth scale of Theorem B (not a fit).';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">ROOTS OF YUSTER’S POLYNOMIALS</div>
  <svg viewBox="620 50 540 300" style="width:100%;height:230px" aria-label="Root counts 4, 4, 6, 8, 12, 16 at exponents 48 to 1600, far above the conjectured 2">${chart(640, 70, 500, 250, true)}</svg>
  <div class="eq"><span class="hl">2 → ≥ 16</span></div>
  <div class="note">certified roots at exponent 1600; the inequality itself is true</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
