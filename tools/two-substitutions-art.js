'use strict';
// Banner for two-substitutions-refute-s-adic-pisot-conjectures (DOI 10.5281/zenodo.25068130).
// "This image helps the reader understand" that alternating long runs of two rules make the two transverse stretch factors
// rise and fall in turn, and that one piece of the resulting Rauzy fractal spreads far beyond the area of one lattice cell,
// which a tiling would require (Theorem A).
// Sources: Figure 1 and Section 2.3 (per rule, d changes the two log-multipliers by -alpha and +beta, e by +gamma and -phi;
// in each stage of Theorem A a run of T rules d is followed by 5T/3 rules e; drawn per stage relative to its start, in units of T,
// copies omitted); Figure 2, right panel (sampled points of the subtile of 0 for the reduced schedule, seed 20261210, in the
// detail window around the median, and one lattice cell to scale), recomputed with code/figures.py of the release.
// Reference: finite-sample affine diversification (contrasting regions carry the explanation), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const MINT = '#9fe0c3', ROSE = '#f2a7b5', GOLD = '#f0c987';
const colors = [MINT, ROSE, GOLD];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Per-rule log-multiplier steps (natural logarithms of the transverse eigenvalues; Section 2.3).
const r = [0.19806226419516163, 1.5549581320873711]; // two smallest roots of t^3 - 5t^2 + 6t - 1
const STEP = { d: [2 * Math.log(r[0]), 2 * Math.log(r[1])], e: [6 * Math.log(1 - r[0]) - 2 * Math.log(r[0]), 6 * Math.log(r[1] - 1) - 2 * Math.log(r[1])] };
// Figure 2 detail: subtile points relative to the median (xi, eta), and one lattice cell centred there (area 3.80).
const POINTS = [[1.214,3.218],[2.505,7.958],[0.075,5.406],[0.848,-10.412],[-1.429,-6.128],[-0.566,-0.668],[-0.397,-0.265],[1.128,3.191],[0.276,2.298],[-0.949,7.32],[-1.946,5.654],[-0.017,1.878],[-1.464,-3.382],[2.504,-9.576],[0.427,-3.578],[1.531,6.981],[0.461,1.858],[0.829,-8.106],[0.128,7.864],[1.147,-5.252],[-0.479,5.517],[0.625,-10.377],[0.564,-0.825],[0.324,1.757],[0.414,9.225],[0.533,-3.637],[0.163,4.627],[2.081,-11.457],[-0.242,-5.391],[0.867,10.529],[0.501,-4.619],[-0.257,-11.207],[-0.646,8.414],[0.097,9.146],[-1.331,2.043],[0.925,-2.61],[1.132,-0.154],[-0.932,-8.335],[0.392,3.166],[0.995,4.001],[1.221,2.639],[-1.848,5.658],[0.307,11.799],[0.021,-3.425],[-0.851,7.233],[-0.07,-8.317],[-0.854,-5.807],[-0.201,0.0],[-0.729,-4.899],[-0.74,4.604],[0.086,8.611],[1.466,-0.162],[-2.234,3.787],[-1.111,-1.091],[-0.36,-11.096],[0.123,4.391],[-1.195,-10.229],[-1.13,10.474],[-1.32,7.055],[-0.366,2.195],[0.418,-11.486],[-0.49,6.496],[2.525,-8.412],[-1.418,-3.037],[0.046,-4.916],[1.975,3.942],[0.089,-9.039],[-0.601,-5.903],[-0.627,-0.442],[-1.122,-6.19],[1.653,5.059],[-0.218,9.659],[-1.697,11.695],[1.515,2.778],[-0.778,-11.242],[2.069,-10.368],[1.16,-8.638],[-0.603,-4.41],[-0.083,-8.587],[-0.262,10.021],[-0.869,-5.624],[-1.804,2.954],[-1.621,2.843],[0.071,-1.549],[-0.564,-2.903],[0.952,-0.763],[2.498,7.98],[0.471,6.434],[1.159,9.851],[-0.339,-8.438],[-0.869,-4.521],[-0.962,-9.136],[3.278,-0.504],[-0.972,-3.574],[0.747,-7.457],[-0.662,-3.48],[0.349,6.698],[0.438,-0.292],[0.561,-5.715],[1.304,-5.788],[-0.822,-6.375],[0.04,10.999],[1.275,-1.165],[-0.56,-8.793],[-1.346,4.028],[0.066,2.394],[2.713,-2.217],[-0.634,-0.533],[0.59,0.073],[-1.062,-6.543],[0.238,11.746],[0.621,10.01],[-0.444,-8.672],[1.731,-11.057],[-0.931,11.032],[-1.025,-10.062],[-1.96,9.312],[1.422,-0.465],[0.122,-4.813],[1.385,10.606],[-0.543,7.032],[0.97,-5.137],[1.884,4.585],[-0.911,-1.878],[-0.11,-1.096],[0.791,-1.848],[-1.136,5.46],[2.628,10.877],[0.398,-3.245],[-1.443,7.136],[0.33,9.487],[-0.441,-6.123],[0.241,2.497],[-0.481,-10.273],[-1.156,-6.431],[-1.201,-4.943],[2.636,0.118],[-0.3,4.298],[-1.819,-4.494],[-0.705,-7.574],[0.898,4.892],[1.006,-0.671],[0.403,1.768],[0.265,-2.369],[-1.389,-10.548],[0.424,-2.873],[-1.055,9.659],[1.277,-4.629],[-0.383,1.227],[1.358,-1.942],[2.409,-11.372],[-1.017,-9.891]];
const CELL = [[1.1784479339461047, 1.346010735815046], [-0.6234898018587336, 0.9009688679024161], [-1.1784479339461047, -1.3460107358150462], [0.6234898018587336, -0.9009688679024164]];
function check() {
  const p = (t) => t ** 3 - 5 * t * t + 6 * t - 1;
  if (Math.abs(p(r[0])) > 1e-12 || Math.abs(p(r[1])) > 1e-12) throw new Error('roots');
  const [a, b] = [-STEP.d[0], STEP.d[1]], [g, f] = [STEP.e[0], -STEP.e[1]];
  if (!(a > 3.238 && a < 3.239 && b > 0.882 && b < 0.883 && g > 1.913 && g < 1.915 && f > 4.416 && f < 4.417)) throw new Error('constants (3)');
  const area = Math.abs((CELL[1][0] - CELL[0][0]) * (CELL[3][1] - CELL[0][1]) - (CELL[1][1] - CELL[0][1]) * (CELL[3][0] - CELL[0][0]));
  if (Math.abs(area - 3.8019) > 1e-3 || POINTS.length !== 152) throw new Error('cell or points');
  return true;
}
function zigzag(x0, y0, w, ky) {
  // one stage: T rules d then 5T/3 rules e, from the stage start, x in units of T scaled to width w
  const kx = w / (1 + 5 / 3), pts = (i) => [[0, 0], [1, STEP.d[i]], [1 + 5 / 3, STEP.d[i] + 5 / 3 * STEP.e[i]]];
  const path = (i) => pts(i).map(([u, v], k) => `${k ? 'L' : 'M'}${(x0 + kx * u).toFixed(1)} ${(y0 - ky * v).toFixed(1)}`).join('');
  return `<path d="${path(0)}" stroke="${ROSE}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="${path(1)}" stroke="${MINT}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function scene(labels = true) {
  check();
  let o = '';
  // Breathing: three stages, each at its own scale.
  const ZX = 430, ZY = 128, SW = 118, GAP = 22, KY = 21;
  o += `<path d="M${ZX - 6} ${ZY}H${ZX + 3 * SW + 2 * GAP + 6}" stroke="${ink}" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 6"/>`;
  for (let j = 0; j < 3; j++) o += zigzag(ZX + j * (SW + GAP), ZY, SW, KY);
  // The plane: sampled points of one piece of the fractal and one lattice cell.
  const PX = 1010, PY = 205, K = 12.8;
  o += `<rect x="${PX - 6 * K}" y="${PY - 12 * K}" width="${12 * K}" height="${24 * K}" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-opacity="0.18"/>`;
  for (const [x, y] of POINTS) o += `<circle cx="${(PX + K * x).toFixed(1)}" cy="${(PY - K * y).toFixed(1)}" r="2.6" fill="${MINT}" fill-opacity="0.85"/>`;
  o += `<path d="M${CELL.map(([x, y]) => `${(PX + K * x).toFixed(1)} ${(PY - K * y).toFixed(1)}`).join('L')}Z" fill="${GOLD}" fill-opacity="0.35" stroke="${GOLD}" stroke-width="3"/>`;
  if (labels) {
    o += text(ZX + 1.5 * SW + GAP, 52, 'run of one rule, then the other', 18, ink, 'middle', 'bold');
    o += text(ZX + 1.5 * SW + GAP, 76, 'the two stretch factors rise and fall in turn', 15, dim, 'middle');
    o += text(ZX, 300, 'rose and green: the two sideways', 15, dim) + text(ZX, 320, 'stretch factors on a log scale; later', 15, dim) + text(ZX, 340, 'stages are longer, drawn at one width', 15, dim);
    o += text(PX, 32, 'points of one piece', 15, ink, 'middle', 'bold') + text(PX + 6 * K + 14, PY + 4, 'gold:', 15, GOLD, 'start', 'bold') + text(PX + 6 * K + 14, PY + 24, 'one grid', 15, GOLD) + text(PX + 6 * K + 14, PY + 44, 'cell', 15, GOLD);
  }
  return { svg: o };
}
const draw = () => {
  let s = text(40, 82, 'Two rules,', 34, ink, 'start', 'bold') + text(40, 122, 'no tiling', 34, ink, 'start', 'bold');
  ['Alternate long runs of two fixed', 'rules on three letters. One piece', 'of the fractal spreads far beyond', 'the single grid cell that a', 'tiling of the plane allows.'].forEach((l, i) => { s += text(40, 166 + i * 24, l, 18); });
  return s + scene().svg;
};
const description = 'Banner for a paper refuting two S-adic Pisot conjectures with two substitutions. Headline: Two rules, no tiling. In the middle, two zigzag lines, rose and green, rise and fall in turn over three stages above a dashed level line: during a run of the first rule one stretch factor falls while the other rises, and during the following run of the second rule the roles reverse. On the right, a tall loose cloud of green dots, sampled points of one piece of the Rauzy fractal, spreads far beyond a small slanted gold parallelogram, one grid cell drawn to the same scale.';
const thumbnailHero = () => `<div class="eq-label">SYMBOLIC DYNAMICS · PISOT CONJECTURES</div>
  <svg viewBox="410 20 760 370" style="width:100%;height:230px" aria-label="Two zigzag lines rising and falling in turn, and a tall loose cloud of dots far larger than one small slanted parallelogram.">${scene(false).svg}</svg>
  <div class="eq">two rules, no tiling</div>
  <div class="note">substitutions on three letters · unrefereed proofs</div>`;
module.exports = { draw, colors, description, thumbnailHero, check, scene };
