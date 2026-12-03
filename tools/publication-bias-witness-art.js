'use strict';
// Banner for two-precision-publication-bias (DOI 10.5281/zenodo.24786476).
// "This image helps the reader understand" that three different effect distributions, with means -0.691, 0 and 0.691,
// paired with their own publication rules, give exactly the same published results at standard errors 1 and 2.
// Source: manuscript Theorem 5, exact instance s = 1, t = 2, v = 4 (Section 4, equations (4)-(8), Figure 1):
// f_d(theta) = phi_v(theta){1 + d H(k theta)}, k^2 = 3/4; w_d(z) = (1 + 3h/4) / (4(1 + d h)), h = H(K* z), K*^2 = 3/10;
// conditional published density at precision a: phi_{1 + v a^2}(z){1 + (3/4) H(K* z)}, the same for every d; means d sqrt(6/pi).
// Every curve is computed here from these closed forms (H(x) = 2 Phi(x) - 1); check() also confirms the equality of the
// published densities by direct numerical convolution. Reference: finite-sample-affine-diversification.
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// erf with |error| < 1.2e-7 (Numerical Recipes erfc Chebyshev form).
function erf(x) {
  const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
  const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 +
    t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
  return x >= 0 ? 1 - r : r - 1;
}
const H = (x) => erf(x / Math.SQRT2);
const phiVar = (x, v) => Math.exp(-x * x / (2 * v)) / Math.sqrt(2 * Math.PI * v);
const V = 4, K = Math.sqrt(3 / 4), KSTAR = Math.sqrt(3 / 10);
const DS = [-0.5, 0, 0.5];
const effect = (d) => (t) => phiVar(t, V) * (1 + d * H(K * t));
const rule = (d) => (z) => { const h = H(KSTAR * z); return (1 + 0.75 * h) / (4 * (1 + d * h)); };
const published = (a) => (z) => phiVar(z, 1 + V * a * a) * (1 + 0.75 * H(KSTAR * z));
const mean = (d) => d * Math.sqrt(6 / Math.PI);

function check() {
  if (Math.abs(mean(0.5) - 0.690988) > 5e-7) throw new Error('mean at d = 1/2 must be 0.690988');
  // Direct convolution: w_d(z) * integral phi(z - a theta) f_d(theta) d theta, normalised by 1/4, equals published(a)(z).
  for (const a of [1, 0.5]) for (const z of [-3, -1, 0.4, 2, 4]) {
    const target = published(a)(z);
    for (const d of DS) {
      let s = 0; const n = 4000, lo = -14, hi = 14, step = (hi - lo) / n;
      for (let i = 0; i <= n; i++) { const t = lo + i * step; const wgt = (i === 0 || i === n) ? 0.5 : 1; s += wgt * phiVar(z - a * t, 1) * effect(d)(t); }
      const got = 4 * rule(d)(z) * s * step;
      if (Math.abs(got - target) > 2e-6) throw new Error(`published density differs at a=${a}, z=${z}, d=${d}`);
    }
  }
  for (const d of DS) for (let z = -8; z <= 8; z += 0.5) { const w = rule(d)(z); if (!(w >= 1 / 24 - 1e-12 && w <= 7 / 8 + 1e-12)) throw new Error('rule outside [1/24, 7/8]'); }
}

function curve(fn, x0, x1, X, Y, n = 160) {
  let d = '';
  for (let i = 0; i <= n; i++) { const u = x0 + (x1 - x0) * i / n; d += (i ? 'L' : 'M') + f(X(u)) + ' ' + f(Y(fn(u))); }
  return d;
}

// One panel: axes box (x, y, w, h), domain [u0, u1], range [0, ymax].
function panel(x, y, w, h, u0, u1, ymax, title, sub, draws, axisLabel) {
  const X = (u) => x + (u - u0) / (u1 - u0) * w, Y = (v) => y + h - v / ymax * h;
  let s = `<path d="M${f(x)} ${f(y + h)}H${f(x + w)}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.3"/>`;
  s += `<path d="M${f(X(0))} ${f(y + h)}v6" stroke="${dim}" stroke-width="1.2"/>`;
  s += text(f(X(0)), f(y + h + 20), '0', 13, dim, 'middle');
  s += text(f(x + w), f(y + h + 20), axisLabel, 13, dim, 'end');
  s += text(f(x), f(y - 30), title, 17, ink, 'start', 'bold');
  s += text(f(x), f(y - 11), sub, 13, dim);
  for (const dr of draws) s += dr(X, Y);
  return s;
}

const draw = () => {
  check();
  let s = text(40, 88, 'Same published', 30, ink, 'start', 'bold');
  s += text(40, 124, 'results, opposite', 30, ink, 'start', 'bold');
  s += text(40, 160, 'mean effects', 30, GOLD, 'start', 'bold');
  s += text(40, 202, 'Studies with standard errors 1 and 2.', 14, ink);
  s += text(40, 222, 'Three effect distributions, each with', 14, ink);
  s += text(40, 242, 'its own publication rule (Theorem 5):', 14, ink);
  const key = [['mean −0.691', GOLD], ['mean 0', SKY], ['mean 0.691', ROSE]];
  key.forEach(([lab, c], i) => {
    s += `<path d="M${40} ${276 + i * 24}h26" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`;
    s += text(76, 281 + i * 24, lab, 14, c, 'start', 'bold');
  });
  s += text(40, 370, 'Without the condition on E exp(Θ²/2st),', 12.5, dim);
  s += text(40, 387, 'even the sign of the mean can stay open.', 12.5, dim);

  // Panel 1: effect densities, with mean ticks.
  s += panel(372, 96, 224, 210, -7, 7, 0.27, 'True effects', 'three effect laws', DS.map((d, i) => (X, Y) =>
    `<path d="${curve(effect(d), -7, 7, X, Y)}" fill="none" stroke="${colors[i]}" stroke-width="2.6" stroke-opacity="0.95"/>` +
    `<path d="M${f(X(mean(d)))} ${f(Y(0) + 2)}V${f(Y(0) + 14)}" stroke="${colors[i]}" stroke-width="3"/>`), 'effect θ');
  // Arrow.
  s += `<path d="M612 210h26m-8 -6l8 6l-8 6" fill="none" stroke="${dim}" stroke-width="1.6"/>`;
  // Panel 2: publication rules.
  s += panel(654, 96, 224, 210, -6, 6, 0.9, 'Publication rules', 'probability of publication', DS.map((d, i) => (X, Y) =>
    `<path d="${curve(rule(d), -6, 6, X, Y)}" fill="none" stroke="${colors[i]}" stroke-width="2.6" stroke-opacity="0.95"/>`), 'signed z');
  s += `<path d="M894 210h26m-8 -6l8 6l-8 6" fill="none" stroke="${dim}" stroke-width="1.6"/>`;
  // Panel 3: published z at both standard errors; the three models' curves coincide (interleaved dashes).
  const pubDraw = (a, lab, ly, lx) => (X, Y) => {
    let o = '';
    DS.forEach((d, i) => { o += `<path d="${curve(published(a), -7, 7, X, Y)}" fill="none" stroke="${colors[i]}" stroke-width="3" stroke-dasharray="9 18" stroke-dashoffset="${i * 9}"/>`; });
    o += text(f(X(lx)), f(Y(ly)), lab, 13, ink, 'start', 'bold');
    return o;
  };
  s += panel(936, 96, 224, 210, -7, 7, 0.29, 'Published results', 'identical for all three', [pubDraw(0.5, 'SE 2', 0.255, 1.2), pubDraw(1, 'SE 1', 0.135, 3.0)], 'z');
  s += text(1160, 352, 'Exact curves from the paper’s closed forms.', 12.5, dim, 'end');
  return s;
};

const description = 'Banner for a paper on what two study precisions reveal about publication bias. Headline: Same published results, opposite mean effects. Text: studies with standard errors 1 and 2; three effect distributions, each with its own publication rule (Theorem 5); a key gives their colours: gold for mean −0.691, blue for mean 0, pink for mean 0.691. Three panels, computed exactly from the paper’s formulas, are linked by arrows. Left, True effects: three bell-shaped effect densities, two of them skewed in opposite directions, with tick marks at their means. Middle, Publication rules: three S-shaped curves giving the probability of publication against the signed z-statistic, all increasing. Right, Published results: the published densities of z at standard error 1 (wider) and standard error 2 (narrower); each is drawn in all three colours as interleaved dashes because the three models give exactly the same curve. A note says that without the condition on E exp(Θ²/2st) even the sign of the mean can fail to be identified.';

const thumbnailHero = () => {
  check();
  const x = 24, y = 18, w = 332, h = 180, X = (u) => x + (u + 7) / 14 * w, Y = (v) => y + h - v / 0.27 * h;
  let p = `<path d="M${x} ${y + h}H${x + w}" stroke="${dim}" stroke-width="1.5"/>`;
  DS.forEach((d, i) => {
    p += `<path d="${curve(effect(d), -7, 7, X, Y)}" fill="none" stroke="${colors[i]}" stroke-width="3.5"/>`;
    p += `<path d="M${f(X(mean(d)))} ${f(y + h + 2)}V${f(y + h + 16)}" stroke="${colors[i]}" stroke-width="4"/>`;
  });
  return `<div class="eq-label">SE 1 AND 2 · ONE PUBLISHED RECORD</div>
  <svg viewBox="0 0 380 220" style="width:100%;height:200px" aria-label="Three effect densities with means minus 0.691, 0 and 0.691 that give the same published results">${p}</svg>
  <div class="eq">−0.691 · 0 · 0.691</div>
  <div class="note">three mean effects, identical published results</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
