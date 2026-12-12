'use strict';
// Banner for nested-equilibria-generic-walls (DOI 10.5281/zenodo.25134660).
// "This image helps the reader understand" that once the pressure and twist profiles are fixed, smooth nested equilibria
// fit only an exceptional (meagre) set of wall shapes, and that this holds for a set of edge twist values built from short
// good intervals just to the right of every rational, intersected over countably many tests: a dense set that may have
// zero total length and contains no rational.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js,
// tools/one-queue-first-art.js, read only from origin/main): headline, plain statement and caveat in the left column; on
// the right a labelled inset (a wavy wall and a crossed-out nested-surface icon) and a labelled number line. All text goes
// through text(), and checkLabels() keeps every label on the canvas, clear of every other label, and the left column clear
// of the diagram.
// Sources. The number line follows the bottom panel of Figure 1 of the paper (page 8) and Section 9, P.1: for one finite
// test the good edge values are right intervals (m/n, m/n + delta_{m/n}) at the rationals, whose union is open and dense;
// G is the intersection over all tests with the rationals removed, a dense G_delta set possibly of measure zero. The ticks
// 1/4, 1/3, 1/2, 2/3, 3/4 are those of the paper's figure and of the publish brief. check() asserts that every interval
// starts exactly at its rational, lies to its right inside (0, 1), that the intervals are disjoint, and that every rational
// with denominator at most 6 carries one. Interval lengths are illustrative only, as the paper's caption says (here
// 0.16/n^2 for denominator n). The inset follows Theorem 1: for fixed profiles (p, iota) a residual set of smooth walls
// bounds no smooth nested equilibrium collar; the wall drawn is one schematic non-symmetric torus outline, and the nested
// surfaces are a schematic icon. No number other than the tick fractions is printed on the banner.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2', RED = '#e8796c';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide', style = '') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  // generous Arial widths: bold about 0.6 em per character, regular about 0.53 em
  const w = [...s].length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${style}>${s}</text>`;
};

// ---- source structure: rationals with denominator <= 6 in (0, 1); illustrative right intervals ----
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const RATIONALS = [];
for (let n = 2; n <= 6; n++) for (let m = 1; m < n; m++) if (gcd(m, n) === 1) RATIONALS.push({ m, n, v: m / n });
RATIONALS.sort((a, b) => a.v - b.v);
const DELTA = (n) => 0.16 / (n * n); // illustrative lengths (the paper: "Interval lengths are illustrative only")
const INTERVALS = RATIONALS.map((q) => ({ ...q, a: q.v, b: q.v + DELTA(q.n) }));
const TICKS = [[1, 4], [1, 3], [1, 2], [2, 3], [3, 4]]; // labelled ticks of Figure 1 (bottom panel) and of the brief
const LINE = { x0: 600, x1: 1140, y: 300 };
const LX = (v) => LINE.x0 + (LINE.x1 - LINE.x0) * v;
// inset: a wavy (non-symmetric) torus wall seen from above, and a nested-surface icon crossed out
const TORUS = { cx: 712, cy: 132, rx: 92, ry: 56, hx: 38, hy: 18 };
const NEST = { cx: 960, cy: 132, rx: 74, ry: 46 };
const wall = (t) => 1 + 0.07 * Math.sin(5 * t) + 0.04 * Math.cos(3 * t + 0.6) + 0.03 * Math.sin(8 * t + 1.1);

function check() {
  const want = [[1, 6], [1, 5], [1, 4], [1, 3], [2, 5], [1, 2], [3, 5], [2, 3], [3, 4], [4, 5], [5, 6]];
  if (JSON.stringify(RATIONALS.map((q) => [q.m, q.n])) !== JSON.stringify(want)) throw new Error('rationals with denominator <= 6');
  for (const I of INTERVALS) {
    if (I.a !== I.m / I.n || !(I.b > I.a)) throw new Error('interval must start exactly at its rational and lie to its right');
    if (!(I.a > 0 && I.b < 1)) throw new Error('interval outside (0, 1)');
  }
  for (let i = 1; i < INTERVALS.length; i++) if (!(INTERVALS[i - 1].b < INTERVALS[i].a)) throw new Error('intervals overlap');
  for (const [m, n] of TICKS) if (!INTERVALS.some((I) => I.m === m && I.n === n)) throw new Error('tick without interval ' + m + '/' + n);
  // the wall is non-symmetric (radius genuinely varies) and stays outside the hole
  const rs = Array.from({ length: 360 }, (_, i) => wall((i * Math.PI) / 180));
  if (Math.max(...rs) - Math.min(...rs) < 0.1) throw new Error('wall should be visibly wavy');
  if (Math.min(...rs) * TORUS.rx <= TORUS.hx * 1.5 || Math.min(...rs) * TORUS.ry <= TORUS.hy * 1.5) throw new Error('wall meets the hole');
  return true;
}

function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  const left = LABELS.filter((L) => L.x0 < 100);
  if (left.some((L) => L.x1 > 560)) throw new Error('left column text runs into the diagram');
  // labels on the right stay clear of the two inset drawings and of the number line band
  for (const L of LABELS) {
    if (L.x1 <= 560) continue;
    for (const [cx, cy, rx, ry] of [[TORUS.cx, TORUS.cy, TORUS.rx * 1.15, TORUS.ry * 1.15], [NEST.cx, NEST.cy, NEST.rx * 1.05, NEST.ry * 1.05]]) {
      const nx = Math.min(Math.max(cx, L.x0), L.x1), ny = Math.min(Math.max(cy, L.y0), L.y1);
      if (((nx - cx) / rx) ** 2 + ((ny - cy) / ry) ** 2 < 1) throw new Error('label crosses an inset drawing: ' + L.s);
    }
    if (L.y0 < LINE.y + 9 && L.y1 > LINE.y - 9 && L.x1 > LINE.x0 - 4 && L.x0 < LINE.x1 + 4) throw new Error('label on the number line: ' + L.s);
  }
}

function wallPath(T, s = 1) {
  let d = '';
  for (let i = 0; i <= 180; i++) {
    const t = (i / 180) * 2 * Math.PI, r = wall(t);
    const x = T.cx + T.rx * s * r * Math.cos(t), y = T.cy + T.ry * s * r * Math.sin(t);
    d += (i ? 'L' : 'M') + f(x) + ' ' + f(y);
  }
  return d + 'Z';
}

function inset(labels) {
  let o = '';
  const T = TORUS;
  // the wall: a wavy torus outline with its hole
  o += `<path d="${wallPath(T)}" fill="${ROSE}" fill-opacity="0.16" stroke="${ROSE}" stroke-width="2.6"/>`;
  o += `<ellipse cx="${T.cx}" cy="${T.cy}" rx="${T.hx}" ry="${T.hy}" fill="${GROUND}" stroke="${ROSE}" stroke-width="2"/>`;
  // arrow from the wall to the nested-surface test
  const ax0 = T.cx + T.rx * 1.18, ax1 = NEST.cx - NEST.rx * 1.12;
  o += `<path d="M${f(ax0)} ${T.cy}L${f(ax1 - 8)} ${T.cy}" stroke="${dim}" stroke-width="2"/>`;
  o += `<path d="M${f(ax1)} ${T.cy}l-11 -6v12z" fill="${dim}"/>`;
  // nested surfaces: concentric rings shrinking to an axis, crossed out
  for (const k of [1, 0.74, 0.5, 0.27]) {
    o += `<ellipse cx="${NEST.cx}" cy="${NEST.cy}" rx="${f(NEST.rx * k)}" ry="${f(NEST.ry * k)}" fill="none" stroke="${SKY}" stroke-opacity="0.85" stroke-width="2"/>`;
  }
  o += `<circle cx="${NEST.cx}" cy="${NEST.cy}" r="3.2" fill="${SKY}"/>`;
  const cr = 0.78;
  o += `<path d="M${f(NEST.cx - NEST.rx * cr)} ${f(NEST.cy - NEST.ry * cr)}L${f(NEST.cx + NEST.rx * cr)} ${f(NEST.cy + NEST.ry * cr)}M${f(NEST.cx - NEST.rx * cr)} ${f(NEST.cy + NEST.ry * cr)}L${f(NEST.cx + NEST.rx * cr)} ${f(NEST.cy - NEST.ry * cr)}" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`;
  if (labels) {
    o += text(T.cx, T.cy - T.ry * 1.32, 'almost every wall', 15, ROSE, 'middle', 'bold');
    o += text((ax0 + ax1) / 2, T.cy - 14, 'fix p, ι', 13, dim, 'middle');
    o += text(NEST.cx, NEST.cy - NEST.ry * 1.32, 'nested surfaces', 15, SKY, 'middle', 'bold');
    o += text(NEST.cx, NEST.cy + NEST.ry * 1.25 + 14, 'same p, ι: no smooth nested fit', 14, RED, 'middle', 'bold');
  }
  return o;
}

function numberLine(labels) {
  let o = '';
  o += `<path d="M${LINE.x0} ${LINE.y}L${LINE.x1} ${LINE.y}" stroke="${dim}" stroke-width="2"/>`;
  for (const v of [0, 1]) o += `<path d="M${f(LX(v))} ${LINE.y - 9}L${f(LX(v))} ${LINE.y + 9}" stroke="${dim}" stroke-width="2"/>`;
  for (const I of INTERVALS) {
    const x0 = LX(I.a), x1 = LX(I.b);
    o += `<rect x="${f(x0)}" y="${LINE.y - 7}" width="${f(Math.max(x1 - x0, 1.6))}" height="14" rx="2" fill="${MINT}" fill-opacity="0.9"/>`;
    o += `<path d="M${f(x0)} ${LINE.y - 11}L${f(x0)} ${LINE.y + 11}" stroke="${ink}" stroke-width="${TICKS.some(([m, n]) => m === I.m && n === I.n) ? 2 : 1}" stroke-opacity="${TICKS.some(([m, n]) => m === I.m && n === I.n) ? 1 : 0.55}"/>`;
  }
  if (labels) {
    o += text(LX(0), LINE.y + 30, '0', 14, dim, 'middle');
    o += text(LX(1), LINE.y + 30, '1', 14, dim, 'middle');
    for (const [m, n] of TICKS) o += text(LX(m / n), LINE.y + 30, `${m}/${n}`, 14, ink, 'middle');
    // pointer to the interval just right of 1/2
    const half = INTERVALS.find((I) => I.m === 1 && I.n === 2), px = (LX(half.a) + LX(half.b)) / 2;
    o += `<path d="M${f(px)} ${LINE.y - 34}L${f(px)} ${LINE.y - 13}" stroke="${MINT}" stroke-width="1.8"/>`;
    o += text(px, LINE.y - 42, 'good just right of each rational', 14, MINT, 'middle', 'bold');
    o += text(LINE.x1, LINE.y + 56, 'edge twist ι(0)', 14, dim, 'end', 'bold');
    o += text(LINE.x0, LINE.y + 82, 'intersect over all tests → 𝒢 (dense, may have zero length)', 14, AMBER, 'start', 'bold');
  }
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 66, 'Fix the profiles first.', 27, ink, 'start', 'bold');
  s += text(40, 100, 'Then almost every wall says no.', 27, ink, 'start', 'bold');
  s += text(40, 146, 'Stellarators are designed on the assumption that', 15, ink);
  s += text(40, 167, 'field lines lie on nested doughnut-shaped surfaces.', 15, ink);
  s += text(40, 188, 'Once the pressure and the twist of the field lines', 15, ink);
  s += text(40, 209, 'are fixed, smooth nested equilibria fit only an', 15, ink);
  s += text(40, 230, 'exceptional, meagre set of wall shapes. That holds', 15, ink);
  s += text(40, 251, 'for a large but non-explicit set of edge twist values.', 15, ink);
  s += text(40, 318, '"Typical" here is topological, not probabilistic. No specific', 12, dim);
  s += text(40, 334, 'twist value is decided, and islands or current sheets are', 12, dim);
  s += text(40, 350, 'not covered.', 12, dim);
  s += inset(true);
  s += numberLine(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on Grad\'s question about smooth nested magnetic equilibria. Headline: Fix the profiles first. Then almost every wall says no. Text: stellarators are designed on the assumption that field lines lie on nested doughnut-shaped surfaces; once the pressure and the twist of the field lines are fixed, smooth nested equilibria fit only an exceptional, meagre set of wall shapes, and that holds for a large but non-explicit set of edge twist values. A note says that "typical" here is topological, not probabilistic, that no specific twist value is decided, and that islands or current sheets are not covered. On the right, top: a wavy, non-symmetric torus outline in rose labelled "almost every wall", an arrow labelled "fix p, ι" pointing to a set of blue nested rings shrinking to a central axis, labelled "nested surfaces", which is crossed out in red and captioned "same p, ι: no smooth nested fit". Bottom, following the bottom panel of Figure 1 of the paper: a number line from 0 to 1 labelled "edge twist ι(0)", with ticks at 1/4, 1/3, 1/2, 2/3 and 3/4 and smaller unlabelled ticks at the other fractions with denominator up to six; a short mint bar sits just to the right of every tick, longer for smaller denominators, and a pointer labels them "good just right of each rational". A caption in amber reads "intersect over all tests → 𝒢 (dense, may have zero length)". Interval lengths are illustrative.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">GRAD'S QUESTION · NESTED FLUX SURFACES · BAIRE CATEGORY</div>
  <svg viewBox="580 40 600 300" style="width:100%;height:200px" aria-label="A wavy torus outline with an arrow to a set of nested rings that is crossed out in red; below, a number line from 0 to 1 with short mint bars just to the right of the fractions 1/4, 1/3, 1/2, 2/3 and 3/4 and of other simple fractions."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${inset(false)}${numberLine(false)}</svg>
  <div class="eq">fixed profiles: almost every wall says no</div>
  <div class="note">residual, not probabilistic · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
