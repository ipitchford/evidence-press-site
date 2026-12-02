'use strict';
// Banner for causal-set-action-boundary-joints (DOI 10.5281/zenodo.24749935).
// "This image helps the reader understand" that the causal set action counts each joint of a region by its angle,
// coth theta (Theorems 1-2: proved for curved lenses, kinks add nothing), and that when the two edges close to a common
// tangent the joint no longer gives a finite number: the mean action grows like the fourth root of the density. In the
// exact flat family of Section 4 (F(u) = [u(1-u)]^2, quadratic contact at both joints) E S / lambda^(1/4) -> 2K_j =
// 2.27201407718 (interval-certified, results/constants.json and certify_constants.txt). The chart plots the exact means
// of that family at densities 1e5, 1e6, 1e8 and 1e12 from results/tangency.txt (mellin_mean column) against the line
// 2.2720 lambda^(1/4). The three lenses are schematic (edges spacelike, i.e. less steep than the 45-degree light rays;
// sprinkled points are illustrative), not the paper's coordinates.
// Reference: finite-sample-affine-diversification (one shared structure carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const ANGLE = '#9fd3ff', CUSP = '#f0c987', DOT = '#f2a7b5';
const colors = [CUSP, ANGLE, DOT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
const sup = (s, size) => `<tspan dy="${-Math.round(size * 0.4)}" font-size="${Math.round(size * 0.62)}">${s}</tspan>`;

// Source values.
const TWO_KJ = 2.27201407718; // 2K_j for m = 2, certified ball [2.272014077182835528... +/- 6e-26]
const TANGENCY = [ // results/tangency.txt: density, mellin_mean, mean_over_density_quarter
  [1e5, 44.8060872543, 2.5196314483],
  [1e6, 76.1180604059, 2.4070644196],
  [1e8, 231.2929734412, 2.3129297344],
  [1e12, 2276.0232916780, 2.2760232917]
];
function check() {
  if (Math.abs(TWO_KJ - 2.272014077182835) > 1e-11) throw new Error('2K_j must match the certified value');
  let prev = Infinity;
  for (const [lam, mean, ratio] of TANGENCY) {
    if (Math.abs(mean / lam ** 0.25 - ratio) > 1e-9) throw new Error('tangency ratio mismatch at ' + lam);
    if (!(ratio > TWO_KJ && ratio < prev)) throw new Error('ratios must decrease towards 2K_j from above');
    prev = ratio;
  }
}

// Lens with joints at the left and right ends. mode 'angle': edges meet at a finite angle (sin profile);
// mode 'tangent': both edges leave each joint with a common tangent (profile 16[t(1-t)]^2, contact of order 2).
const profile = (mode, t) => (mode === 'tangent' ? 16 * (t * (1 - t)) ** 2 : Math.sin(Math.PI * t));
function lens(cx, cy, W, H, mode, opts = {}) {
  const { small = false, seed = 7 } = opts;
  const col = mode === 'tangent' ? CUSP : ANGLE;
  const up = (t) => cy - H * profile(mode, t), lo = (t) => cy + 0.75 * H * profile(mode, t);
  const X = (t) => cx - W / 2 + W * t;
  let top = '', bot = '';
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    top += `${i ? 'L' : 'M'}${f(X(t))} ${f(up(t))}`;
    bot += `${i ? 'L' : 'M'}${f(X(t))} ${f(lo(t))}`;
  }
  let s = `<path d="${top}" stroke="${col}" stroke-width="${small ? 4 : 3}" fill="none" stroke-linejoin="round"/>`;
  s += `<path d="${bot}" stroke="${col}" stroke-width="${small ? 4 : 3}" fill="none" stroke-linejoin="round"/>`;
  // illustrative sprinkled points inside the lens (deterministic)
  let r = seed;
  const rnd = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; };
  for (let i = 0; i < 140; i++) {
    const t = rnd(), y = cy - H + rnd() * 1.75 * H;
    if (t > 0.03 && t < 0.97 && y > up(t) + 2 && y < lo(t) - 2) s += `<circle cx="${f(X(t))}" cy="${f(y)}" r="${small ? 2.6 : 2}" fill="${DOT}" opacity="0.8"/>`;
  }
  // joints
  for (const t of [0, 1]) s += `<circle cx="${f(X(t))}" cy="${f(cy)}" r="${small ? 6 : 5}" fill="${col}"/>`;
  return s;
}

// Faint light-ray grid (45-degree lines) clipped to a box.
function rays(x0, y0, x1, y1, step) {
  let d = '';
  for (let c = -(y1 - y0); c <= x1 - x0; c += step) {
    // lines going up-right: x - x0 = c + (y1 - y), and up-left: x - x0 = c + (y - y0)
    for (const sgn of [1, -1]) {
      const pts = [];
      for (const y of [y0, y1]) {
        const x = sgn === 1 ? x0 + c + (y1 - y) : x0 + c + (y - y0);
        pts.push([x, y]);
      }
      let [[ax, ay], [bx, by]] = pts;
      const clip = (px, py, qx, qy) => {
        if (px < x0) { py += (x0 - px) * (qy - py) / (qx - px); px = x0; }
        if (px > x1) { py += (x1 - px) * (qy - py) / (qx - px); px = x1; }
        return [px, py];
      };
      [ax, ay] = clip(ax, ay, bx, by);
      [bx, by] = clip(bx, by, ax, ay);
      if (ax >= x0 && ax <= x1 && bx >= x0 && bx <= x1 && Math.abs(ay - by) > 1) d += `M${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}`;
    }
  }
  return `<path d="${d}" stroke="${dim}" stroke-width="1" opacity="0.16" fill="none"/>`;
}

// Log-log chart of the exact flat-family means (results/tangency.txt) against 2.2720 lambda^(1/4).
function chart(X0, Y0, W, Hgt) {
  const xl = [4.5, 12.5], yl = [1.4, 3.6];
  const X = (lx) => X0 + ((lx - xl[0]) / (xl[1] - xl[0])) * W;
  const Y = (ly) => Y0 - ((ly - yl[0]) / (yl[1] - yl[0])) * Hgt;
  let s = `<path d="M${X0} ${Y0}L${X0 + W} ${Y0}M${X0} ${Y0}L${X0} ${Y0 - Hgt}" stroke="${dim}" stroke-width="2" fill="none"/>`;
  const a = Math.log10(TWO_KJ);
  s += `<path d="M${f(X(4.6))} ${f(Y(a + 4.6 / 4))}L${f(X(12.4))} ${f(Y(a + 12.4 / 4))}" stroke="${CUSP}" stroke-width="3" stroke-dasharray="10 7"/>`;
  for (const [lam, mean] of TANGENCY) s += `<circle cx="${f(X(Math.log10(lam)))}" cy="${f(Y(Math.log10(mean)))}" r="5.5" fill="${DOT}"/>`;
  for (const [lx, lab] of [[5, '10'], [8, '10'], [12, '10']]) {
    s += `<path d="M${f(X(lx))} ${Y0}L${f(X(lx))} ${Y0 + 6}" stroke="${dim}" stroke-width="1.5"/>`;
    s += text(f(X(lx)), Y0 + 24, lab + sup(String(lx), 14), 14, dim, 'middle');
  }
  for (const [ly, lab] of [[2, '10'], [3, '10']]) {
    s += `<path d="M${X0 - 6} ${f(Y(ly))}L${X0} ${f(Y(ly))}" stroke="${dim}" stroke-width="1.5"/>`;
    s += text(X0 - 10, f(Y(ly) + 5), lab + sup(String(ly), 14), 14, dim, 'end');
  }
  s += text(f(X0 + W / 2), Y0 + 48, 'density λ (log scale)', 14, dim, 'middle');
  s += text(X0, Y0 - Hgt - 14, 'mean action, flat tangent family', 14, dim, 'start');
  s += text(f(X(8.6)), f(Y(a + 8.6 / 4) + 34), 'dashed: 2.2720 λ' + sup('1/4', 14), 14, CUSP, 'start', 'bold');
  s += text(f(X(8.6)), f(Y(a + 8.6 / 4) + 53), 'dots: exact means', 14, DOT, 'start');
  return s;
}

const draw = () => {
  check();
  let s = text(48, 84, 'When a joint closes', 32, ink, 'start', 'bold');
  s += text(48, 124, 'to a tangent: 2.2720 λ' + sup('1/4', 32), 32, CUSP, 'start', 'bold');
  s += text(48, 176, 'The causal set action counts each joint', 17, ink);
  s += text(48, 200, 'of a curved region by coth θ. When the', 17, ink);
  s += text(48, 224, 'angle closes, it grows like the fourth', 17, ink);
  s += text(48, 248, 'root of the density λ instead.', 17, ink);
  s += text(48, 300, 'Lenses: schematic; edges spacelike,', 14, dim);
  s += text(48, 320, 'faint lines are light rays.', 14, dim);
  s += text(48, 340, 'Coefficient: exact flat family, two', 14, dim);
  s += text(48, 360, 'tangent joints (contact order 2).', 14, dim);
  // three lenses on a light-ray grid
  s += rays(440, 90, 880, 290, 34);
  const LX = [515, 660, 805], LW = 116;
  s += lens(LX[0], 190, LW, 30, 'angle', { seed: 11 });
  s += lens(LX[1], 190, LW, 12, 'angle', { seed: 23 });
  s += lens(LX[2], 190, LW, 30, 'tangent', { seed: 37 });
  s += text(LX[0], 316, 'finite angle', 14, ANGLE, 'middle', 'bold');
  s += text(LX[0], 335, 'joint term coth θ', 14, ANGLE, 'middle');
  s += text(LX[1], 316, 'narrower angle', 14, ANGLE, 'middle', 'bold');
  s += text(LX[1], 335, 'larger coth θ', 14, ANGLE, 'middle');
  s += text(LX[2], 316, 'common tangent', 14, CUSP, 'middle', 'bold');
  s += text(LX[2], 335, 'grows like λ' + sup('1/4', 14), 14, CUSP, 'middle');
  s += text(660, 74, 'past edge below, future edge above, joints at the ends', 13, dim, 'middle');
  s += chart(958, 298, 190, 200);
  return s;
};

const description = 'Banner for a paper on what the causal set action measures at a spacetime boundary. Headline: When a joint closes to a tangent: 2.2720 λ^(1/4). Text: the causal set action counts each joint of a curved region by coth θ; when the angle closes, it grows like the fourth root of the density λ instead. In the middle, on a faint grid of 45-degree light rays, three schematic lens-shaped regions with sprinkled points: a blue lens whose past and future edges meet at a finite angle (joint term coth θ), a flatter blue lens with a narrower angle (larger coth θ), and an amber lens whose edges meet with a common tangent at both joints (grows like λ^(1/4)). On the right, a log-log chart of the mean action of the exact flat tangent family: pink dots at densities 10^5, 10^6, 10^8 and 10^12 approach a dashed amber line 2.2720 λ^(1/4) from above.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">A JOINT CLOSING TO A TANGENT</div>
  <svg viewBox="440 120 440 140" style="width:100%;height:220px" aria-label="Three lens-shaped regions: two with joints at a finite angle and one whose edges meet with a common tangent">${lens(515, 190, 116, 30, 'angle', { small: true, seed: 11 })}${lens(660, 190, 116, 12, 'angle', { small: true, seed: 23 })}${lens(805, 190, 116, 30, 'tangent', { small: true, seed: 37 })}</svg>
  <div class="eq">coth θ → <span class="hl">2.2720</span> λ<sup>1/4</sup></div>
  <div class="note">mean action, exact flat family with two tangent joints</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
