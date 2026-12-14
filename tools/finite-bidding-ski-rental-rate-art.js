'use strict';
// Banner for finite-bidding-ski-rental-rate (DOI 10.5281/zenodo.25213734).
// "This image helps the reader understand" that with n purchase options the best deterministic worst-case guarantee for
// multislope ski rental stays below 4 by a gap that shrinks like n^(-2/3): the gap is pinned between a certified lower
// curve and hard menus / Meng's upper bound, both parallel to slope -2/3 on log-log axes.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js, tools/one-queue-first-art.js):
// headline, plain statement and caveat in the left column; on the right a labelled log-log plot. All text goes through text().
// Sources (Figure 1 of the paper, rental model; every number below is asserted by check()):
// - certified lower bound: results/explicit.txt, rental rows n = 1 ... 1e5 (eps_n and n^(2/3) eps_n; Table 4);
// - hard menus: results/construct.txt, rental certificates (eps, first unreachable m; Table 5): gap_m <= eps;
// - exact values: results/smalln.txt, Meng's exact v_{n+1} for n = 1 ... 12 (Table 6), gap = 4 - v_{n+1};
// - upper bound: Meng's 12.71 n^(-2/3) (Corollary 6), drawn dashed and clipped at gap 3;
// - clean corollary: gap >= (1/5) n^(-2/3) for all n >= 1 (Corollary 5).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#9cc8f0';
const TEAL = '#3f8f87';
const colors = [SKY, MINT, AMBER, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const LABELS = [];   // every text item drawn by draw(), for checkLabels()
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = 0, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  LABELS.push({ x: Number(x), y: Number(y), s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate ? `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>` : t;
};
const f = (v) => Number(v).toFixed(1);

// ---- data ----
// results/explicit.txt, rental: [n, eps_n, n^(2/3) eps_n]
const LOWER = [
  [1, 0.280916, 0.28092], [2, 0.23032, 0.36561], [3, 0.201659, 0.41947], [4, 0.182125, 0.45893], [5, 0.167559, 0.48995],
  [6, 0.156092, 0.51540], [7, 0.146729, 0.53693], [8, 0.138878, 0.55551], [9, 0.132161, 0.57183], [10, 0.126322, 0.58633],
  [11, 0.121181, 0.59937], [12, 0.116606, 0.61119], [15, 0.105401, 0.64107], [20, 0.0920835, 0.67848], [30, 0.0754619, 0.72858],
  [50, 0.0579539, 0.78656], [100, 0.0396905, 0.85511], [200, 0.0266646, 0.91192], [500, 0.0154085, 0.97067],
  [1000, 0.0100469, 1.00469], [2000, 0.00649806, 1.03150], [5000, 0.00361927, 1.05828], [10000, 0.00231279, 1.07350],
  [100000, 0.000512491, 1.10413]];
// results/construct.txt, rental: [eps denominator, m (first unreachable), m^(2/3) eps]
const HARD = [
  [4, 92, 5.09486], [6, 177, 5.25409], [8, 293, 5.51428], [12, 576, 5.76900], [16, 889, 5.77849], [24, 1691, 5.91404],
  [32, 2663, 6.00386], [48, 4968, 6.06568], [64, 7604, 6.04201], [96, 14120, 6.08535], [128, 22193, 6.16975],
  [192, 41295, 6.22248], [256, 62788, 6.17084]];
// results/smalln.txt, rental: Meng's exact v_{n+1}, n = 1 ... 12
const EXACT = [2.000000000, 2.465571231, 2.754877666, 2.947891872, 3.083024803, 3.181230683, 3.254786954, 3.311275333,
  3.355579677, 3.390958670, 3.419652698, 3.443242357];
const MENG_UPPER = 12.71;   // Corollary 6: gap <= 12.71 n^(-2/3) (Meng, Theorem 1.3)
const CLEAN = 1 / 5;        // Corollary 5: gap >= (1/5) n^(-2/3) for every n >= 1

function check() {
  if (LOWER.length !== 24 || HARD.length !== 13 || EXACT.length !== 12) throw new Error('row counts');
  for (const [n, e, s] of LOWER) {
    if (Math.abs(e * n ** (2 / 3) - s) > 6e-5 * s) throw new Error(`explicit.txt normalised column at n=${n}`);
    if (!(e >= CLEAN * n ** (-2 / 3))) throw new Error(`clean corollary fails at n=${n}`);
  }
  for (let i = 1; i < LOWER.length; i++) if (!(LOWER[i][1] < LOWER[i - 1][1])) throw new Error('lower bound must decrease');
  for (const [d, m, s] of HARD) {
    if (Math.abs(m ** (2 / 3) / d - s) > 6e-5 * s) throw new Error(`construct.txt normalised column at eps=1/${d}`);
    if (!(1 / d <= MENG_UPPER * m ** (-2 / 3))) throw new Error('hard menu above the upper bound');
    if (!(1 / d >= lowerAt(m))) throw new Error(`hard menu below the certified lower bound at m=${m}`);
  }
  EXACT.forEach((v, i) => {
    const n = i + 1, g = 4 - v;
    if (!(g >= LOWER[i][1] && g <= Math.min(3, MENG_UPPER * n ** (-2 / 3)))) throw new Error(`exact value outside the band at n=${n}`);
  });
  if (HARD[12][1] !== 62788 || LOWER[19][1] !== 0.0100469) throw new Error('quoted values (Table 5, Table 4)');
  return true;
}
// certified lower bound between table rows: the gap is non-increasing in n, so use the value at the next listed n above
function lowerAt(n) {
  for (const [k, e] of LOWER) if (k >= n) return e;
  throw new Error('n beyond table');
}

// ---- right side: log-log plot ----
const PL = { x0: 760, x1: 1120, y0: 74, y1: 330 };
const LX = { lo: 0, hi: 5 }, LY = { lo: -3.3, hi: Math.log10(3) };   // n from 1 to 1e5; gap from 5e-4 to 3
const PX = (n) => PL.x0 + ((Math.log10(n) - LX.lo) / (LX.hi - LX.lo)) * (PL.x1 - PL.x0);
const PY = (g) => PL.y1 - ((Math.log10(g) - LY.lo) / (LY.hi - LY.lo)) * (PL.y1 - PL.y0);
const upper = (n) => Math.min(3, MENG_UPPER * n ** (-2 / 3));
function plot(labels = true) {
  let o = '';
  // band: certified lower curve up to Meng's upper bound
  const ns = LOWER.map((r) => r[0]);
  let band = ns.map((n, i) => `${i ? 'L' : 'M'}${f(PX(n))} ${f(PY(LOWER[i][1]))}`).join('');
  const us = [];
  for (let i = 0; i <= 50; i++) us.push(10 ** (5 - i / 10));
  band += us.map((n) => `L${f(PX(n))} ${f(PY(upper(n)))}`).join('') + 'Z';
  o += `<path d="${band}" fill="${TEAL}" fill-opacity="0.28" stroke="none"/>`;
  // axes and ticks
  o += `<path d="M${PL.x0} ${PL.y0 - 6}V${PL.y1}H${PL.x1 + 6}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.3"/>`;
  // upper: Meng 12.71 n^(-2/3), dashed
  o += `<path d="${us.map((n, i) => `${i ? 'L' : 'M'}${f(PX(n))} ${f(PY(upper(n)))}`).join('')}" fill="none" stroke="${AMBER}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  // certified lower curve
  o += `<path d="${ns.map((n, i) => `${i ? 'L' : 'M'}${f(PX(n))} ${f(PY(LOWER[i][1]))}`).join('')}" fill="none" stroke="${MINT}" stroke-width="2.2"/>`;
  // hard menus (squares)
  for (const [d, m] of HARD) o += `<rect x="${f(PX(m) - 3.2)}" y="${f(PY(1 / d) - 3.2)}" width="6.4" height="6.4" fill="${ROSE}"/>`;
  // exact values (circles)
  EXACT.forEach((v, i) => { o += `<circle cx="${f(PX(i + 1))}" cy="${f(PY(4 - v))}" r="3" fill="${SKY}"/>`; });
  if (!labels) return o;
  for (const [n, s] of [[1, '1'], [10, '10'], [100, '100'], [1000, '10³'], [10000, '10⁴'], [100000, '10⁵']]) {
    o += `<path d="M${f(PX(n))} ${PL.y1}v4" stroke="${dim}" stroke-width="1"/>`;
    o += text(f(PX(n)), PL.y1 + 17, s, 11.5, dim, 'middle');
  }
  for (const [g, s] of [[0.001, '0.001'], [0.01, '0.01'], [0.1, '0.1'], [1, '1']]) {
    o += `<path d="M${PL.x0 - 4} ${f(PY(g))}h4" stroke="${dim}" stroke-width="1"/>`;
    o += text(PL.x0 - 7, f(PY(g) + 4), s, 11.5, dim, 'end');
  }
  o += text((PL.x0 + PL.x1) / 2, PL.y1 + 35, 'purchase options n (log scale)', 12.5, dim, 'middle');
  o += text(PL.x0 - 46, (PL.y0 + PL.y1) / 2, 'gap to 4 (log scale)', 12.5, dim, 'middle', 'normal', -90);
  o += text((PL.x0 + PL.x1) / 2, PL.y0 - 30, 'Ski rental with n options: gap to 4 (Figure 1)', 13, ink, 'middle', 'bold');
  // legend in the empty lower-left corner of the plot, below the certified lower curve
  const LG = { x: 772, y: 250, dy: 15 };
  const rows = [
    [`<path d="M${LG.x} ${LG.y - 4}h18" stroke="${MINT}" stroke-width="2.2"/>`, 'certified lower bound', MINT],
    [`<path d="M${LG.x} ${LG.y + LG.dy - 4}h18" stroke="${AMBER}" stroke-width="1.5" stroke-dasharray="5 4"/>`, 'upper bound (Meng)', AMBER],
    [`<rect x="${LG.x + 6}" y="${LG.y + 2 * LG.dy - 7.2}" width="6.4" height="6.4" fill="${ROSE}"/>`, 'hard menus (exact)', ROSE],
    [`<circle cx="${LG.x + 9}" cy="${LG.y + 3 * LG.dy - 4}" r="3" fill="${SKY}"/>`, 'exact values (Meng)', SKY],
    [`<rect x="${LG.x}" y="${LG.y + 4 * LG.dy - 10}" width="18" height="11" fill="${TEAL}" fill-opacity="0.5"/>`, 'true gap lies in the band', ink]];
  rows.forEach(([mark, s, c], i) => { o += mark + text(LG.x + 24, LG.y + i * LG.dy, s, 12, c, 'start', i === 4 ? 'bold' : 'normal'); });
  // slope marker: a short segment of slope -2/3 in the empty area above the upper line
  const sx0 = 3000, sx1 = 30000, sy0 = 0.6;
  const sy1 = sy0 * (sx1 / sx0) ** (-2 / 3);
  o += `<path d="M${f(PX(sx0))} ${f(PY(sy0))}L${f(PX(sx1))} ${f(PY(sy1))}L${f(PX(sx1))} ${f(PY(sy0))}Z" fill="none" stroke="${ink}" stroke-width="1.2"/>`;
  o += text(f(PX(sx1) + 6), f((PY(sy0) + PY(sy1)) / 2 + 4), 'slope −2/3', 12, ink, 'start', 'bold');
  return o;
}

// ---- label geometry: inside the canvas, clear of each other, left column clear of the diagram ----
const LEFT_EDGE = 640;   // the diagram starts to the right of this
function bbox(L) {
  const w = [...L.s].length * L.size * (L.weight === 'bold' ? 0.6 : 0.55), up = 0.78 * L.size, down = 0.24 * L.size;
  let x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  let b = { x0, x1: x0 + w, y0: L.y - up, y1: L.y + down };
  if (L.rotate === -90) b = { x0: L.x - up, x1: L.x + down, y0: L.y - (b.x1 - L.x), y1: L.y - (b.x0 - L.x) };
  else if (L.rotate) throw new Error('only -90 rotation is checked');
  return b;
}
function checkLabels() {
  const B = LABELS.map((L) => ({ L, b: bbox(L) }));
  for (const { L, b } of B) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 4 || b.y1 > H - 4) throw new Error('label leaves the image: ' + L.s);
    const left = L.x < LEFT_EDGE;
    if (left && b.x1 > LEFT_EDGE - 10) throw new Error('left-column text runs into the diagram: ' + L.s);
    if (!left && b.x0 < LEFT_EDGE) throw new Error('diagram label runs into the left column: ' + L.s);
  }
  for (let i = 0; i < B.length; i++) for (let k = i + 1; k < B.length; k++) {
    const a = B[i].b, c = B[k].b;
    if (a.x0 < c.x1 && c.x0 < a.x1 && a.y0 < c.y1 && c.y0 < a.y1) throw new Error(`labels overlap: "${B[i].L.s}" and "${B[k].L.s}"`);
  }
  // series labels must stay clear of every plotted mark (squares, circles, lower curve)
  const marks = [];
  for (const [d, m] of HARD) marks.push([PX(m), PY(1 / d)]);
  EXACT.forEach((v, i) => marks.push([PX(i + 1), PY(4 - v)]));
  for (let i = 0; i < 200; i++) { const n = 10 ** (5 * i / 199); marks.push([PX(n), PY(lowerAt(Math.max(1, n)))]); }
  for (const { L, b } of B) for (const [x, y] of marks) {
    if (x > b.x0 - 3 && x < b.x1 + 3 && y > b.y0 - 3 && y < b.y1 + 3) throw new Error(`label "${L.s}" covers a plotted mark`);
  }
  return B.length;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 72, 'Four is the wall.', 32, ink, 'start', 'bold');
  s += text(40, 110, 'The approach goes as n⁻²⁄³', 32, ink, 'start', 'bold');
  s += text(40, 154, 'When you must commit without knowing how long you will', 15, ink);
  s += text(40, 175, 'need something, a doubling rule never pays more than four', 15, ink);
  s += text(40, 196, 'times the hindsight cost. With only n tariffs on offer you', 15, ink);
  s += text(40, 217, 'can do a little better than four. This note proves how', 15, ink);
  s += text(40, 238, 'much: the margin shrinks like n⁻²⁄³, with explicit', 15, ink);
  s += text(40, 259, 'numbers for every n.', 15, ink);
  s += text(40, 316, 'Worst case over all menus; deterministic strategies.', 12, dim);
  s += text(40, 332, 'Proves two conjectures of Meng (2026), whose upper bound it uses.', 12, dim);
  s += text(40, 348, 'AI-assisted and internally checked, not peer reviewed.', 12, dim);
  s += plot();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on how fast finite online bidding and multislope ski rental approach competitive ratio four. Headline: Four is the wall. The approach goes as n to the minus two thirds. Text: when you must commit without knowing how long you will need something, a doubling rule never pays more than four times the hindsight cost; with only n tariffs on offer you can do a little better than four; the note proves how much: the margin shrinks like n to the minus two thirds, with explicit numbers for every n. A note says the statements are worst case over all menus for deterministic strategies, that the paper proves two conjectures of Meng (2026) and uses Meng\'s upper bound, and that the work is AI-assisted, internally checked and not peer reviewed. On the right, a log-log plot titled "Multislope ski rental: worst case = 4 − gap (Figure 1)" shows the gap to 4 (vertical axis, 0.001 to 1) against the number of purchase options n (horizontal axis, 1 to 100,000). A shaded band runs from a solid mint curve labelled "certified lower bound (at least n^(−2/3)/5 for every n)" up to a dashed amber line labelled "upper bound 12.71·n^(−2/3) (Meng)"; both fall with slope −2/3, marked by a small triangle "slope −2/3". Blue dots at the top left, labelled "exact values (Meng)", show the exact gaps for 1 to 12 options; pink squares labelled "hard menus (exact)" show certified hard menus from about 90 to 63,000 options; text inside the band reads "the true gap lies in the band".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">ONLINE ALGORITHMS · SKI RENTAL · ONLINE BIDDING</div>
  <svg viewBox="740 40 400 320" style="width:100%;height:200px" aria-label="Log-log plot: a shaded band between a certified lower curve and a dashed upper line, both falling with slope minus two thirds, with pink squares for hard menus and blue dots for exact values."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${plot(false)}</svg>
  <div class="eq">gap to 4 ≍ n⁻²⁄³</div>
  <div class="note">worst case, deterministic · explicit constants · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
