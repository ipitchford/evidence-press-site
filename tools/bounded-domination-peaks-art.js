'use strict';
// Banner for bounded-degree-domination-peaks (DOI 10.5281/zenodo.24733204).
// "This image helps the reader understand" that a dominating-set count sequence can rise, dip and rise again, and
// that at bounded degree each deep peak needs room: neighbouring peaks sit about sqrt(n log K) apart, so s peaks need
// about s^2 log K vertices (Theorem 1.2(a),(b)). Inset: the exactly certified 70,949-vertex valley (Theorem 1.5,
// results/verify_witness-output.txt): bounds 1,606,136 / 1,580,012 / 1,612,364 parts per billion at sizes
// 36,456 / 36,577 / 36,700, on a truncated axis that is marked as truncated.
// The multi-hump curve is SCHEMATIC ONLY and is captioned so.
// Reference: finite-sample-affine-diversification (one shared structure, colour and restrained labels).
const ink = '#f4f0e8', dim = '#b9b2a4';
const HUMP = '#f0c987', GAP = '#9fd3ff', DIP = '#f2a7b5';
const colors = [HUMP, GAP, DIP];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Released certified bounds (parts per billion of the total), results/verify_witness-output.txt.
const VALLEY = [[36456, 1606136, 'lo'], [36577, 1580012, 'hi'], [36700, 1612364, 'lo']];
function check() {
  const [a, b, c] = VALLEY;
  if (!(b[1] < a[1] && b[1] < c[1])) throw new Error('no strict valley');
  if (a[0] + c[0] !== 73156 || 3 * 1901 + 612 + 64634 !== 70949) throw new Error('witness mismatch');
}

// Schematic: four equal humps (Gaussian bumps), dips between them.
const HUMPS = 4;
const curve = (t) => { let v = 0; for (let i = 0; i < HUMPS; i++) v += Math.exp(-Math.pow((t - (i + 0.5) / HUMPS) * HUMPS * 3.0, 2)); return v; };

function humps(X0, Y0, W, H, small = false) {
  const f = (v) => v.toFixed(1);
  const sx = (t) => X0 + t * W, sy = (v) => Y0 + H - v * H * 0.92;
  let d = `M${X0} ${Y0 + H}`;
  for (let i = 0; i <= 240; i++) { const t = i / 240; d += `L${f(sx(t))} ${f(sy(curve(t)))}`; }
  d += `L${X0 + W} ${Y0 + H}Z`;
  let s = `<path d="M${X0} ${Y0 - 4}L${X0} ${Y0 + H}L${X0 + W + 8} ${Y0 + H}" fill="none" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  s += `<path d="${d}" fill="${HUMP}" fill-opacity="0.22" stroke="${HUMP}" stroke-width="${small ? 4 : 3.5}" stroke-linejoin="round"/>`;
  // gap bracket between peaks 2 and 3, dip arrow at the valley between them
  const p2 = sx(1.5 / HUMPS), p3 = sx(2.5 / HUMPS), top = sy(curve(1.5 / HUMPS)), vy = sy(curve(2 / HUMPS));
  s += `<path d="M${f(p2)} ${f(top - 14)}L${f(p2)} ${f(top - 24)}L${f(p3)} ${f(top - 24)}L${f(p3)} ${f(top - 14)}" fill="none" stroke="${GAP}" stroke-width="2.5"/>`;
  const vx = sx(2 / HUMPS);
  s += `<path d="M${f(vx)} ${f(top + 4)}L${f(vx)} ${f(vy - 8)}M${f(vx - 6)} ${f(vy - 16)}L${f(vx)} ${f(vy - 6)}L${f(vx + 6)} ${f(vy - 16)}" fill="none" stroke="${DIP}" stroke-width="2.5"/>`;
  if (!small) {
    s += text((p2 + p3) / 2, top - 32, 'gap ≈ √(n log K)', 16, GAP, 'middle', 'bold');
    s += text(vx, vy + 26, 'dip by a factor K', 15, DIP, 'middle', 'bold');
    s += text(X0 + W + 8, Y0 + H + 20, 'size k →', 14, dim, 'end');
    s += text(X0 - 8, Y0 + 10, 'count d', 13, dim, 'end');
    s += text(X0, Y0 + H + 20, 'schematic, not to scale', 13, dim);
  }
  return s;
}

function inset(X0, Y0, W, H) {
  const base = 1500000, top = 1625000;
  const sy = (v) => Y0 + H - (v - base) / (top - base) * H;
  let s = text(X0 + W / 2, Y0 - 30, '70,949 vertices, exact', 15, ink, 'middle', 'bold');
  s += `<path d="M${X0} ${Y0 - 8}L${X0} ${Y0 + H}L${X0 + W} ${Y0 + H}" fill="none" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  // truncation mark on the axis
  s += `<path d="M${X0 - 6} ${Y0 + H - 14}L${X0 + 6} ${Y0 + H - 18}M${X0 - 6} ${Y0 + H - 8}L${X0 + 6} ${Y0 + H - 12}" stroke="${ink}" stroke-width="1.5"/>`;
  const bw = W / 5;
  VALLEY.forEach(([k, v], i) => {
    const x = X0 + bw * (0.6 + i * 1.55), y = sy(v), c = i === 1 ? DIP : HUMP;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${(Y0 + H - y).toFixed(1)}" fill="${c}" fill-opacity="0.85"/>`;
    s += text(x + bw / 2, y - 6, (i === 1 ? '≤ ' : '≥ ') + v.toLocaleString('en-GB'), 11, c, 'middle');
    s += text(x + bw / 2, Y0 + H + 16, k.toLocaleString('en-GB'), 12, ink, 'middle');
  });
  s += text(X0 + W / 2, Y0 + H + 34, 'axis truncated · parts per billion', 11, dim, 'middle');
  return s;
}

const draw = () => {
  check();
  let s = text(48, 84, 'Peaks need room', 38, ink, 'start', 'bold');
  s += text(48, 132, 'Counting dominating sets by size', 17, dim);
  s += text(48, 156, 'can give many peaks. With every', 17, dim);
  s += text(48, 180, 'node of bounded degree, s peaks', 17, dim);
  s += text(48, 204, 'with dips by a factor K need about', 17, dim);
  s += text(48, 248, 's² log K nodes', 24, HUMP, 'start', 'bold');
  s += text(48, 290, 'and one fixed degree attains it.', 17, ink);
  s += humps(450, 110, 470, 220);
  s += inset(965, 150, 190, 180);
  return s;
};

const description = 'Banner for a paper on peaks of domination polynomials at bounded degree. Headline: Peaks need room. A schematic, not-to-scale curve of the number of dominating sets against size k has four equal humps; between two neighbouring peaks a blue bracket is labelled gap ≈ √(n log K) and a pink arrow marks a dip by a factor K. Text: with every node of bounded degree, s peaks with dips by a factor K need about s² log K nodes, and one fixed degree attains it. An inset titled 70,949 vertices, exact shows three bars on a truncated axis in parts per billion of the total: at least 1,606,136 at size 36,456, at most 1,580,012 at size 36,577 (lower, pink) and at least 1,612,364 at size 36,700.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SCHEMATIC · NOT TO SCALE</div>
  <svg viewBox="30 70 520 280" style="width:100%;height:230px" aria-label="A count curve with four equal humps separated by dips">${humps(50, 90, 480, 230, true)}</svg>
  <div class="eq"><span class="hl">s² log K nodes</span></div>
  <div class="note">for s peaks of depth K at bounded degree</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
