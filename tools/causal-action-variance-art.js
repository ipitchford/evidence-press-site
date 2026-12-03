'use strict';
// Banner for causal-set-action-fluctuations (DOI 10.5281/zenodo.24770870).
// "This image helps the reader understand" that the variance of the raw (unsmeared) two-dimensional causal-set action
// on a flat diamond grows like 104 T log T (Theorem 1, C(1) = 104), and that finite samples approach this limit very
// slowly: Var/(T log T) is 42.85 at T = 64, 75.47 at T = 16,384 and still 98.85 at T = 10^24 (Section 14, Figure 1).
// Sources: manuscript Theorem 1 (c1, C(p)), Corollary 2 (threshold), Section 14 and Figure 1; checks/finite_matched.txt
// (T = 64 ... 16384) and checks/finite_spectrum.txt (T = 1e5, 1e12, 1e24), ranks 2-32 (2-28 at 1e24).
// The sprinkled diamond on the left is schematic (deterministic pseudo-random points, labelled so); the plotted values
// on the right are the recorded outputs, joined by straight segments as a visual guide only.
// Reference: finite-sample-affine-diversification (one quantitative relationship carried by a curve and its bound).
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5';
const colors = [GOLD, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
const SUB1 = '<tspan baseline-shift="sub" font-size="70%">1</tspan>';

// Theorem 1: c1 = (26 - 32 log 2)/3; C(p) = r^2 [12/(1-r)^5 + 16/(1-r)], r = p/2.
const C1 = (26 - 32 * Math.log(2)) / 3;
const Cp = (p) => { const r = p / 2; return r * r * (12 / (1 - r) ** 5 + 16 / (1 - r)); };
// Recorded raw variance/(T log T) (checks/finite_matched.txt, checks/finite_spectrum.txt).
const DATA = [
  [64, 42.851513], [256, 55.589383], [1024, 64.496908], [4096, 70.810855], [16384, 75.474562],
  [1e5, 79.951444], [1e12, 93.893591], [1e24, 98.853325]
];
const LIMIT = 104;

function check() {
  if (Math.abs(Cp(1) - LIMIT) > 1e-12) throw new Error('C(1) must be 104');
  if (Math.abs(C1 - 1.27309674) > 1e-8) throw new Error('c1 must be 1.27309674');
  if (Math.abs(Cp(0.1) - 0.080876) > 5e-6) throw new Error('C(0.1) must be 0.080876');
  for (let i = 1; i < DATA.length; i++) if (!(DATA[i][1] > DATA[i - 1][1] && DATA[i][0] > DATA[i - 1][0])) throw new Error('recorded values must increase');
  if (!(DATA[DATA.length - 1][1] < LIMIT)) throw new Error('recorded values stay below the limit');
  if (Math.round((LIMIT / DATA[4][1] - 1) * 100) !== 38) throw new Error('limit overstates by about 38% at T = 16384');
}

// Deterministic pseudo-random sprinkling of a diamond (schematic only).
function sprinkle(n, seed) {
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const pts = [];
  for (let i = 0; i < n; i++) pts.push([rnd(), rnd()]); // null coordinates (u, v) in [0, 1]^2
  return pts;
}

function diamond(cx, cy, half, n, seed, showLinks = true) {
  // Null coordinates map to the diamond: x = cx + (u - v) half, y = cy - (u + v - 1) half.
  const P = ([u, v]) => [cx + (u - v) * half, cy - (u + v - 1) * half];
  const pts = sprinkle(n, seed);
  let s = `<path d="M${f(cx)} ${f(cy - half)}L${f(cx + half)} ${f(cy)}L${f(cx)} ${f(cy + half)}L${f(cx - half)} ${f(cy)}Z" fill="${SKY}" fill-opacity="0.06" stroke="${SKY}" stroke-opacity="0.7" stroke-width="1.6"/>`;
  if (showLinks) {
    // Links: related pairs (both null coordinates larger) with no event between them, among close pairs only.
    const links = [];
    for (let i = 0; i < pts.length; i++) for (let j = 0; j < pts.length; j++) {
      const [a, b] = [pts[i], pts[j]];
      if (!(b[0] > a[0] && b[1] > a[1])) continue;
      if (b[0] - a[0] + b[1] - a[1] > 0.32) continue;
      let between = false;
      for (const c of pts) if (c !== a && c !== b && c[0] > a[0] && c[1] > a[1] && c[0] < b[0] && c[1] < b[1]) { between = true; break; }
      if (!between) links.push([a, b]);
    }
    for (const [a, b] of links) {
      const [x1, y1] = P(a), [x2, y2] = P(b);
      s += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${GOLD}" stroke-opacity="0.55" stroke-width="1.1"/>`;
    }
  }
  for (const p of pts) { const [x, y] = P(p); s += `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="${ink}"/>`; }
  return s;
}

// Plot of recorded Var/(T log T) against log10 T with the limit 104.
function plot(x, y, w, h, opts = {}) {
  const lx0 = 1, lx1 = 25, vy0 = 0, vy1 = 112;
  const sx = (T) => x + ((Math.log10(T) - lx0) / (lx1 - lx0)) * w;
  const sy = (v) => y + ((vy1 - v) / (vy1 - vy0)) * h;
  const big = !opts.mini;
  let s = '';
  // Axes and grid.
  s += `<path d="M${f(x)} ${f(y)}V${f(y + h)}H${f(x + w)}" fill="none" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.4"/>`;
  if (big) {
    for (const v of [25, 50, 75, 100]) {
      s += `<path d="M${f(x)} ${f(sy(v))}H${f(x + w)}" stroke="${dim}" stroke-opacity="0.16" stroke-width="1"/>`;
      s += text(f(x - 8), f(sy(v) + 4), String(v), 12, dim, 'end');
    }
    for (const e of [2, 6, 12, 18, 24]) {
      s += `<path d="M${f(sx(10 ** e))} ${f(y + h)}v5" stroke="${dim}" stroke-width="1"/>`;
      s += text(f(sx(10 ** e)), f(y + h + 19), `10<tspan baseline-shift="super" font-size="70%">${e}</tspan>`, 12, dim, 'middle');
    }
    s += text(f(x + w), f(y + h + 38), 'T, expected number of events (log scale)', 12, dim, 'end');
  }
  // Limit.
  s += `<path d="M${f(x)} ${f(sy(LIMIT))}H${f(x + w)}" stroke="${GOLD}" stroke-width="${big ? 2 : 2.5}" stroke-dasharray="7 6"/>`;
  // Recorded values.
  const d = DATA.map(([T, v], i) => (i ? 'L' : 'M') + f(sx(T)) + ' ' + f(sy(v))).join('');
  s += `<path d="${d}" fill="none" stroke="${SKY}" stroke-width="${big ? 2.2 : 3}" stroke-opacity="0.85" stroke-linejoin="round"/>`;
  for (const [T, v] of DATA) s += `<circle cx="${f(sx(T))}" cy="${f(sy(v))}" r="${big ? 5 : 5.5}" fill="${SKY}" stroke="#1d1420" stroke-width="1.5"/>`;
  if (big) {
    s += text(f(x + w), f(sy(LIMIT) - 10), 'limit 104 (Theorem 1)', 14, GOLD, 'end', 'bold');
    s += `<circle cx="${f(sx(16384))}" cy="${f(sy(75.47))}" r="9" fill="none" stroke="${SKY}" stroke-width="1.5"/>`;
    s += `<path d="M${f(sx(16384) + 6)} ${f(sy(75.47) + 8)}L${f(sx(16384) + 34)} ${f(sy(75.47) + 44)}" stroke="${SKY}" stroke-width="1.2"/>`;
    s += text(f(sx(16384) + 38), f(sy(75.47) + 58), '75.47 at T = 16,384', 13, SKY, 'start', 'bold');
    s += text(f(sx(1e24) - 4), f(sy(98.85) + 24), '98.85 at T = 10<tspan baseline-shift="super" font-size="70%">24</tspan>', 13, SKY, 'end', 'bold');
    s += text(f(sx(64) + 8), f(sy(42.85) + 20), '42.85 at T = 64', 13, SKY, 'start', 'bold');
    s += text(f(x + 2), f(y - 12), 'Var S / (T log T), raw action, recorded finite-density values', 13, ink);
  }
  return s;
}

const draw = () => {
  check();
  // Left: claim, scope and a schematic sprinkled diamond.
  let s = text(48, 72, 'Raw causal-set action:', 26, ink, 'start', 'bold');
  s += text(48, 106, 'variance ~ 104 T log T', 30, GOLD, 'start', 'bold');
  s += text(48, 140, 'Flat two-dimensional causal diamond, Poisson sampling.', 14, ink);
  s += text(48, 160, `Smearing with retention p gives [c${SUB1}p + T C(p)] log T.`, 14, ink);
  s += text(48, 180, 'One sample estimates the mean only when T³ log T = o(n²).', 14, ink);
  s += diamond(150, 274, 78, 44, 20261203);
  s += text(150, 372, 'schematic sprinkling and its', 12, dim, 'middle');
  s += text(150, 387, 'shortest order links', 12, dim, 'middle');
  s += text(262, 250, 'Finite samples sit', 13, SKY, 'start', 'bold');
  s += text(262, 268, 'well below the limit:', 13, SKY, 'start', 'bold');
  s += text(262, 286, 'the law is approached', 13, SKY, 'start', 'bold');
  s += text(262, 304, 'only logarithmically.', 13, SKY, 'start', 'bold');
  s += text(262, 336, 'No timelike boundaries;', 12, dim);
  s += text(262, 352, 'two dimensions only.', 12, dim);
  // Right: the recorded approach to 104.
  s += plot(560, 64, 590, 270);
  return s;
};

const description = 'Banner for a paper on fluctuations of the two-dimensional causal-set action. Headline: Raw causal-set action: variance ~ 104 T log T. Text: flat two-dimensional causal diamond, Poisson sampling; smearing with retention p gives [c1 p + T C(p)] log T; one sample estimates the mean only when T³ log T = o(n²). On the left a schematic diamond sprinkled with points, with short gold links between related points that have no point between them; a caption says the sprinkling is schematic. A note says finite samples sit well below the limit because the law is approached only logarithmically, and that there are no timelike boundaries and two dimensions only. On the right a plot of the recorded finite-density values of Var S / (T log T) for the raw action against T on a logarithmic scale: blue points rise from 42.85 at T = 64 through 75.47 at T = 16,384 to 98.85 at T = 10^24, below a dashed gold line at the limit 104 from Theorem 1.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">RAW ACTION · FLAT 2D DIAMOND</div>
  <svg viewBox="0 0 380 230" style="width:100%;height:210px" aria-label="Recorded values of the variance divided by T log T rising slowly towards the limit 104">${plot(24, 20, 340, 190, { mini: true })}<text x="364" y="${f(20 + ((112 - 104) / 112) * 190 - 8)}" fill="${GOLD}" font-family="${SANS}" font-size="18" font-weight="bold" text-anchor="end">104</text></svg>
  <div class="eq">Var S ~ 104 T log T</div>
  <div class="note">75.5 T log T at T = 16,384; 98.85 at 10<sup>24</sup></div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
