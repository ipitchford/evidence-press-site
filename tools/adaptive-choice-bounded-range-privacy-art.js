'use strict';
// Banner for adaptive-choice-bounded-range-privacy (DOI 10.5281/zenodo.25136479).
// "This image helps the reader understand" that choosing each private selection after seeing earlier answers costs very
// little (938 adaptive against 939 predetermined calls in the certified example), that the extra epsilon caused by
// feedback grows slowly, like log n, and that the choice of accountant matters far more: convolving the sharp one-call
// worst case certifies only 706 calls, fewer than standard Renyi or zero-concentrated accounting.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js,
// tools/one-queue-first-art.js): headline, plain statement and caveat in the left column; on the right a labelled bar
// chart and a labelled inset. All text goes through text().
// Sources. The bars are data/capacities.csv of the release (Table 4 and Figure 1(b) of the paper): largest number of
// calls of range h = 0.1 within (eps, delta) = (8, 1e-6); solid bars are certified, pale bars are uncertified
// high-precision evaluations, as in the paper. The inset is data/fixed_h1_gaps.csv (Table 3 and Figure 1(a)): certified
// enclosures of the extra epsilon at h = 1 for n = 25 ... 800, plotted at interval midpoints on a log-n axis; the dotted
// line has the asymptotic slope a(h) log n of Corollary 2.2, anchored at the last point, as in Figure 1(a).
// check() asserts the transcribed values, their certification flags and orderings, recomputes a(1) = 0.013812 from the
// constants (2.2) of the paper, and checks that the gaps rise with n. checkLabels() keeps every label on the canvas, the
// left column clear of the chart, and each bar label clear of its bar and value.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const TEAL = '#7fd1c4', PALE = '#7fd1c4', AMBER = '#f0c987', ROSE = '#f2a7c3';
const colors = [TEAL, AMBER, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// ---- data/capacities.csv (Table 4), in the order of the paper's Figure 1(b) ----
const CAPS = [
  { label: 'pure DP', calls: 238, certified: false },
  { label: 'one-call convolution', calls: 706, certified: true },
  { label: 'zCDP, standard', calls: 727, certified: false },
  { label: 'zCDP, improved', calls: 841, certified: false },
  { label: 'Rényi', calls: 843, certified: false },
  { label: 'adaptive', calls: 938, certified: true },
  { label: 'predetermined', calls: 939, certified: true },
];
// ---- data/fixed_h1_gaps.csv (Table 3): certified enclosures [lo, hi] of the extra epsilon at h = 1 ----
const NS = [25, 50, 100, 200, 400, 800];
const GAPS = {
  '0.01': [[0.0568141, 0.0568162], [0.0651854, 0.0651885], [0.0705179, 0.0705220], [0.0764662, 0.0764723], [0.0829702, 0.0829793], [0.0896272, 0.0896423]],
  '1e-6': [[0.0710098, 0.0710119], [0.0874152, 0.0874183], [0.0921580, 0.0921621], [0.0952131, 0.0952202], [0.0991062, 0.0991173], [0.1025141, 0.1025322]],
};
// a(h) from the constants (2.2): p = 1/h - 1/(e^h - 1), b^2 = h^2 p (1 - p), d = h (1 - 2p) / (2 b^2), a = b^2 d^2 / 2
function coefA(h) {
  const p = 1 / h - 1 / Math.expm1(h), b2 = h * h * p * (1 - p), d = (h * (1 - 2 * p)) / (2 * b2);
  return (b2 * d * d) / 2;
}
const mid = ([lo, hi]) => (lo + hi) / 2;

function check() {
  const want = [[238, 'no'], [706, 'yes'], [727, 'no'], [841, 'no'], [843, 'no'], [938, 'yes'], [939, 'yes']];
  if (CAPS.length !== 7) throw new Error('seven accountants');
  CAPS.forEach((c, i) => {
    if (c.calls !== want[i][0] || (c.certified ? 'yes' : 'no') !== want[i][1]) throw new Error('capacities.csv row ' + i);
    if (i && !(c.calls > CAPS[i - 1].calls)) throw new Error('bars must increase');
  });
  const by = (l) => CAPS.find((c) => c.label === l).calls;
  if (by('predetermined') - by('adaptive') !== 1) throw new Error('feedback must cost exactly one call');
  const loss = 1 - by('one-call convolution') / by('predetermined');
  if (!(loss > 0.24 && loss < 0.26)) throw new Error('one-call convolution must lose about a quarter: ' + loss);
  if (!(by('one-call convolution') < by('zCDP, standard') && by('one-call convolution') < by('Rényi'))) throw new Error('convolution below Renyi');
  const a = coefA(1);
  if (Math.abs(a - 0.013812) > 5e-7) throw new Error('a(1) differs from the paper: ' + a);
  if (Math.abs(coefA(0.1) / (0.1 * 0.1 / 72) - 1) > 0.002) throw new Error('a(h) = h^2/72 + O(h^4) at h = 0.1');
  for (const k of Object.keys(GAPS)) {
    const g = GAPS[k];
    if (g.length !== NS.length) throw new Error('six horizons');
    g.forEach(([lo, hi], i) => {
      if (!(lo < hi && hi - lo < 2e-5)) throw new Error('enclosure ' + k + ' ' + i);
      if (i && !(lo > g[i - 1][1])) throw new Error('certified gap must rise with n at delta ' + k);
    });
  }
  if (Math.abs(mid(GAPS['0.01'][0]) - 0.057) > 0.0005 || Math.abs(mid(GAPS['0.01'][5]) - 0.090) > 0.0006) throw new Error('0.057 to 0.090');
  return true;
}

// ---- bar chart (right side) ----
const BAR = { labelX: 724, x0: 732, scale: 0.40, top: 74, step: 26, h: 16 };
const barW = (n) => n * BAR.scale;
const rowY = (i) => BAR.top + i * BAR.step;
function bars() {
  let o = '';
  o += text(BAR.x0, 46, 'Calls of range 0.1 that fit in (ε, δ) = (8, 10⁻⁶)', 14, ink, 'start', 'bold');
  // light guide at 939 calls
  const x939 = BAR.x0 + barW(939);
  o += `<line x1="${f(x939)}" y1="${rowY(0) - 14}" x2="${f(x939)}" y2="${rowY(6) + 10}" stroke="${dim}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 4"/>`;
  CAPS.forEach((c, i) => {
    const y = rowY(i), w = barW(c.calls);
    const fill = c.certified ? TEAL : PALE, op = c.certified ? 0.95 : 0.28;
    o += `<rect x="${BAR.x0}" y="${f(y - BAR.h + 4)}" width="${f(w)}" height="${BAR.h}" rx="2" fill="${fill}" fill-opacity="${op}" stroke="${TEAL}" stroke-opacity="${c.certified ? 1 : 0.7}" stroke-width="1"/>`;
    const lc = c.label === 'adaptive' ? AMBER : c.label === 'one-call convolution' ? ROSE : ink;
    o += text(BAR.labelX, y, c.label, 13, lc, 'end', c.certified ? 'bold' : 'normal');
    o += text(f(BAR.x0 + w + 6), y, String(c.calls), 13, c.certified ? ink : dim, 'start', c.certified ? 'bold' : 'normal');
  });
  // legend
  const ly = rowY(6) + 30;
  o += `<rect x="${BAR.x0}" y="${ly - 11}" width="18" height="12" rx="2" fill="${TEAL}" fill-opacity="0.95" stroke="${TEAL}"/>`;
  o += text(BAR.x0 + 24, ly, 'certified', 12, ink);
  o += `<rect x="${BAR.x0 + 100}" y="${ly - 11}" width="18" height="12" rx="2" fill="${PALE}" fill-opacity="0.28" stroke="${TEAL}" stroke-opacity="0.7"/>`;
  o += text(BAR.x0 + 124, ly, 'uncertified evaluation', 12, dim);
  return o;
}

// ---- inset: extra epsilon from feedback at h = 1 (Table 3), log-n axis ----
const IN = { x0: 600, x1: 1110, y0: 300, y1: 372, gmin: 0.038, gmax: 0.107 };
const IX = (n) => IN.x0 + ((Math.log(n) - Math.log(25)) / (Math.log(800) - Math.log(25))) * (IN.x1 - IN.x0);
const IY = (g) => IN.y1 - ((g - IN.gmin) / (IN.gmax - IN.gmin)) * (IN.y1 - IN.y0);
function inset() {
  let o = '';
  o += text(IN.x0 - 40, IN.y0 - 18, 'Extra ε from feedback grows like log n', 13, AMBER, 'start', 'bold');
  o += text(IN.x0 + 266, IN.y0 - 18, '(range 1, certified; dotted: slope a log n)', 12, dim);
  o += `<path d="M${IN.x0} ${IN.y1}H${IN.x1}" stroke="${dim}" stroke-opacity="0.6" stroke-width="1"/>`;
  const a = coefA(1);
  const series = [['0.01', AMBER, 'δ = 0.01'], ['1e-6', ROSE, 'δ = 10⁻⁶']];
  for (const [k, col, lab] of series) {
    const g = GAPS[k].map(mid), last = g[g.length - 1];
    // dotted: slope a(h) log n anchored at the last point (as in Figure 1(a))
    o += `<path d="M${f(IX(25))} ${f(IY(last + a * Math.log(25 / 800)))}L${f(IX(800))} ${f(IY(last))}" stroke="${col}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="2 4"/>`;
    o += `<path d="${g.map((v, i) => (i ? 'L' : 'M') + f(IX(NS[i])) + ' ' + f(IY(v))).join('')}" fill="none" stroke="${col}" stroke-width="2"/>`;
    g.forEach((v, i) => { o += `<circle cx="${f(IX(NS[i]))}" cy="${f(IY(v))}" r="2.8" fill="${col}"/>`; });
    o += text(f(IX(800) + 8), f(IY(last) + 4), lab, 12, col);
  }
  o += text(IN.x0 - 40, IN.y1 + 2, '25', 12, dim);
  o += text(IN.x0 - 40, IN.y1 + 18, 'calls', 12, dim);
  o += text(f(IX(800)), IN.y1 + 16, '800 calls', 12, dim, 'middle');
  return o;
}

// ---- left column ----
const LEFT = [
  ['Feedback costs one query.', 40, 68, 27, ink, 'bold'],
  ['The accountant costs a quarter.', 40, 102, 27, ink, 'bold'],
  ['Choosing each private selection after seeing earlier', 40, 150, 15, ink, 'normal'],
  ['answers makes the worst case slightly worse. The extra', 40, 171, 15, ink, 'normal'],
  ['ε grows only like log n, roughly (log n)/9 queries.', 40, 192, 15, ink, 'normal'],
  ['Certified example, range 0.1 and budget (8, 10⁻⁶): 938', 40, 220, 15, ink, 'normal'],
  ['adaptive selections fit, against 939 fixed in advance.', 40, 241, 15, ink, 'normal'],
  ["Convolving each query's worst case separately certifies", 40, 262, 15, ink, 'normal'],
  ['only 706, fewer than standard Rényi accounting.', 40, 283, 15, ink, 'normal'],
  ['AI-assisted, internally checked, not peer reviewed.', 40, 330, 12, dim, 'normal'],
  ['Worst cases for an idealised homogeneous model;', 40, 346, 12, dim, 'normal'],
  ['pale bars are uncertified evaluations.', 40, 362, 12, dim, 'normal'],
];
// generous Arial widths: bold about 0.6 em per character, regular about 0.53 em
const width = (s, size, weight) => s.length * size * (weight === 'bold' ? 0.6 : 0.53);
function checkLabels() {
  for (const [s, x, y, size, , weight] of LEFT) {
    if (x + width(s, size, weight) > 560) throw new Error('left column text runs into the chart: ' + s);
    if (y > H - 20) throw new Error('left column below canvas');
  }
  CAPS.forEach((c, i) => {
    const w = width(c.label, 13, c.certified ? 'bold' : 'normal');
    if (BAR.labelX - w < 565) throw new Error('bar label too long: ' + c.label);
    const end = BAR.x0 + barW(c.calls) + 6 + width(String(c.calls), 13, 'bold');
    if (end > W - 20) throw new Error('bar value off canvas: ' + c.calls);
    if (rowY(i) + 8 > IN.y0 - 40) throw new Error('bars overlap the inset');
  });
  if (IX(800) + 8 + width('δ = 10⁻⁶', 12, 'normal') > W - 10) throw new Error('inset label off canvas');
  const yA = IY(mid(GAPS['0.01'][5])), yB = IY(mid(GAPS['1e-6'][5]));
  if (Math.abs(yA - yB) < 13) throw new Error('inset end labels collide');
  for (const k of Object.keys(GAPS)) for (const g of GAPS[k]) { const y = IY(mid(g)); if (y < IN.y0 - 2 || y > IN.y1) throw new Error('inset point outside its box'); }
  for (const k of Object.keys(GAPS)) { const last = mid(GAPS[k][5]); if (IY(last + coefA(1) * Math.log(25 / 800)) > IN.y1) throw new Error('reference line below the axis'); }
  if (IN.x0 + 266 + width('(range 1, certified; dotted: slope a log n)', 12, 'normal') > W - 10) throw new Error('inset subtitle off canvas');
  return true;
}

const draw = () => {
  check();
  checkLabels();
  let s = '';
  for (const [str, x, y, size, color, weight] of LEFT) s += text(x, y, str, size, color, 'start', weight);
  s += bars();
  s += inset();
  return s;
};

const description = 'Banner for a paper on the cost of choosing private selections adaptively in bounded-range differential privacy. Headline: Feedback costs one query. The accountant costs a quarter. Text: choosing each private selection after seeing earlier answers makes the worst case slightly worse; the extra epsilon grows only like log n, roughly (log n)/9 queries. In a certified example with range 0.1 and budget (8, 10 to the minus 6), 938 adaptive selections fit, against 939 fixed in advance; convolving each query\'s worst case separately certifies only 706, fewer than standard Rényi accounting. A note says the work is AI-assisted, internally checked and not peer reviewed, that the figures are worst cases for an idealised homogeneous model, and that pale bars are uncertified evaluations. On the right, a horizontal bar chart titled "Calls of range 0.1 that fit in (ε, δ) = (8, 10⁻⁶)" follows Figure 1(b) and Table 4 of the paper: pure DP 238, one-call convolution 706, zCDP standard 727, zCDP improved 841, Rényi 843, adaptive 938 and predetermined 939 calls; the certified bars (one-call convolution, adaptive, predetermined) are solid teal and the others pale, with a legend. Below, a small inset titled "Extra ε from feedback grows like log n (range 1, certified; dotted: slope a log n)" follows Figure 1(a): two rising lines of certified gaps for δ = 0.01 and δ = 10⁻⁶ between 25 and 800 calls on a logarithmic axis, each with a dotted reference line of slope a log n.';

const thumbnailHero = () => {
  check();
  let b = '';
  CAPS.forEach((c, i) => {
    b += `<rect x="40" y="${30 + i * 34}" width="${f(c.calls * 0.62)}" height="22" rx="3" fill="${TEAL}" fill-opacity="${c.certified ? 0.95 : 0.28}" stroke="${TEAL}" stroke-opacity="${c.certified ? 1 : 0.7}"/>`;
  });
  return `<div class="eq-label">DIFFERENTIAL PRIVACY · ADAPTIVE COMPOSITION · CERTIFIED ACCOUNTING</div>
  <svg viewBox="0 0 700 300" style="width:100%;height:200px" aria-label="Seven horizontal bars of increasing length, the number of calls each privacy accountant allows; three solid certified bars, including the two longest, which differ by one call, and four pale uncertified bars."><rect width="700" height="300" fill="${GROUND}"/>${b}</svg>
  <div class="eq">feedback costs one query; the accountant costs a quarter</div>
  <div class="note">certified call limits · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
