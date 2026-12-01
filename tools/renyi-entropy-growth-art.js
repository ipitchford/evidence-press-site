'use strict';
// Banner for renyi-entropy-growth-exponential-transition (DOI 10.5281/zenodo.24730188).
// Source: Theorems 2.1-2.2 and Figure 1 (left panel). Curve: two summands, figures/threshold_curves.csv
// (p = 0.25 ... 0.9, every third row) and figures/threshold_table_90digits.csv (p = 0.95, 0.99); the points
// past 0.9 are joined by a dashed line (computed values only at the dots). Order p >= 1: no kink helps (Thm 2.1a).
const ink = '#f4f0e8', dim = '#b3ab9c';
const colors = ['#8fd3c2', '#e3a0c8', '#f0c987'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

// [order p, threshold t(p, 2)] from the release data files.
const CURVE = [[0.25, 0.415007], [0.2810, 0.589356], [0.3119, 0.800596], [0.3429, 1.05391], [0.3738, 1.35642],
  [0.4048, 1.71772], [0.4357, 2.15071], [0.4667, 2.67287], [0.4976, 3.30813], [0.5286, 4.08996], [0.5595, 5.06629],
  [0.5905, 6.30794], [0.6214, 7.92357], [0.6524, 10.088], [0.6833, 13.1001], [0.7143, 17.5111], [0.7452, 24.4454],
  [0.7762, 36.5096], [0.8071, 60.7978], [0.8381, 121.219], [0.8690, 331.121], [0.8897, 882.4], [0.9, 1676.88]];
const EXTRA = [[0.95, 1.65734e6], [0.99, 1.94793e30]];
const MARKS = [[0.5, 3.36256, '3.36'], [0.9, 1676.88, '1677'], [0.99, 1.94793e30, '1.95 × 10³⁰']];
function check() {
  for (let i = 1; i < CURVE.length; i++) if (!(CURVE[i][1] > CURVE[i - 1][1])) throw new Error('threshold must increase');
  if (Math.abs(CURVE[CURVE.length - 1][1] - 1676.88) > 0.01) throw new Error('p = 0.9 value');
}

// Plot: p across [0.25, 1.12], log10 threshold up [-0.5, 31].
function plot(X, Y, w, h, c, small = false) {
  const P0 = 0.25, P1 = 1.12, L0 = -0.5, L1 = 31;
  const px = (p) => X + (p - P0) / (P1 - P0) * w, py = (t) => Y + h - (Math.log10(t) - L0) / (L1 - L0) * h;
  const [help, hurt, none] = c;
  let s = `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${ink}" fill-opacity="0.05" stroke="${ink}" stroke-opacity="0.45"/>`;
  const pts = CURVE.concat(EXTRA);
  const line = pts.map(([p, t]) => `${px(p).toFixed(1)} ${py(t).toFixed(1)}`);
  // below the curve: kink hurts; above: kink helps (left of p = 1)
  s += `<path d="M${px(P0)} ${Y + h}L${line.join('L')}L${px(0.99)} ${Y + h}Z" fill="${hurt}" fill-opacity="0.45"/>`;
  s += `<path d="M${px(P0)} ${Y}L${px(P0)} ${py(CURVE[0][1])}L${line.join('L')}L${px(0.99)} ${Y}Z" fill="${help}" fill-opacity="0.45"/>`;
  s += `<rect x="${px(0.99)}" y="${Y}" width="${px(1) - px(0.99)}" height="${h}" fill="${ink}" fill-opacity="0.08"/>`;
  s += `<rect x="${px(1)}" y="${Y}" width="${X + w - px(1)}" height="${h}" fill="${none}" fill-opacity="0.55"/>`;
  s += `<path d="M${px(1)} ${Y}V${Y + h}" stroke="${ink}" stroke-width="${small ? 2 : 3}" stroke-dasharray="${small ? '4 3' : '7 5'}"/>`;
  s += `<path d="M${CURVE.map(([p, t]) => `${px(p).toFixed(1)} ${py(t).toFixed(1)}`).join('L')}" fill="none" stroke="${ink}" stroke-width="${small ? 3 : 4}"/>`;
  s += `<path d="M${px(0.9).toFixed(1)} ${py(1676.88).toFixed(1)}L${EXTRA.map(([p, t]) => `${px(p).toFixed(1)} ${py(t).toFixed(1)}`).join('L')}" fill="none" stroke="${ink}" stroke-width="${small ? 2 : 3}" stroke-dasharray="5 4"/>`;
  for (const [p, t] of MARKS) s += `<circle cx="${px(p).toFixed(1)}" cy="${py(t).toFixed(1)}" r="${small ? 4 : 6}" fill="${ink}" stroke="#1d1a16" stroke-width="1.5"/>`;
  return { s, px, py };
}

const draw = (a = colors[0], b = colors[1], m = colors[2]) => {
  check();
  let s = text(48, 72, 'Rényi order one is the', 36, ink, 'start', 'bold');
  s += text(48, 116, 'tipping point for the', 36, ink, 'start', 'bold');
  s += text(48, 160, 'exponential law', 36, ink, 'start', 'bold');
  s += text(48, 200, 'Can a small reshaping of the exponential make', 16, dim);
  s += text(48, 222, 'entropy grow faster when copies are added?', 16, dim);
  const L = (y, col, op, label) => `<rect x="48" y="${y - 15}" width="26" height="18" rx="3" fill="${col}" fill-opacity="${op}"/>` + text(86, y, label, 17, ink);
  s += L(262, a, 0.6, 'kink beyond the threshold: <tspan font-weight="bold">helps</tspan>');
  s += L(292, b, 0.6, 'kink nearer than the threshold: <tspan font-weight="bold">hurts</tspan>');
  s += L(322, m, 0.7, 'order ≥ 1: <tspan font-weight="bold">cannot be locally improved</tspan>');
  s += text(48, 360, 'two summands · threshold in mean waiting times', 15, dim);
  const X = 650, Y = 34, w = 490, h = 300;
  const p = plot(X, Y, w, h, [a, b, m]);
  s += p.s;
  s += text(p.px(0.42), p.py(1e18), 'helps', 24, ink, 'middle', 'bold');
  s += text(p.px(0.83), Y + h - 6, 'hurts', 15, ink, 'middle', 'bold');
  s += text(p.px(1.06), Y + h / 2 - 10, 'no kink', 15, '#1d1a16', 'middle', 'bold');
  s += text(p.px(1.06), Y + h / 2 + 10, 'helps', 15, '#1d1a16', 'middle', 'bold');
  s += text(p.px(0.5), p.py(3.36) - 12, '3.36', 15, ink, 'middle', 'bold');
  s += text(p.px(0.9) + 10, p.py(1676.88) + 18, '1677', 15, ink, 'start', 'bold');
  s += text(p.px(0.99) - 12, p.py(1.94793e30) + 6, '1.95 × 10³⁰', 15, ink, 'end', 'bold');
  [['0.25', 0.25], ['0.5', 0.5], ['0.9', 0.9], ['1', 1]].forEach(([t, v]) => { s += text(p.px(v), Y + h + 22, t, 15, ink, v === 0.25 ? 'start' : 'middle'); });
  s += text(X + w / 2, Y + h + 46, 'Rényi order p →', 16, dim, 'middle');
  [['1', 1], ['10¹⁰', 1e10], ['10²⁰', 1e20], ['10³⁰', 1e30]].forEach(([t, v]) => { s += text(X - 8, p.py(v) + 5, t, 14, ink, 'end'); });
  s += `<text class="og-hide" x="${X - 50}" y="${Y + h / 2}" fill="${dim}" font-family="${SANS}" font-size="16" text-anchor="middle" transform="rotate(-90 ${X - 50} ${Y + h / 2})">kink location</text>`;
  return s;
};

const description = 'Banner for a paper on how much Rényi entropy grows when independent copies of a log-concave random quantity are added. Headline: Rényi order one is the tipping point for the exponential law. A plot with the Rényi order p across, from 0.25 to beyond 1, and the location of a kink in the tail of the exponential up, on a logarithmic scale. For orders below one a single curve, the threshold for two summands, rises explosively: about 3.36 mean waiting times at order 0.5, about 1677 at order 0.9 and about 1.95 times ten to the thirty at order 0.99. A kink beyond the curve helps; a kink nearer than it hurts. To the right of a dashed line at order one the region is shaded: there the exponential cannot be locally improved.';

const thumbnailHero = () => {
  check();
  const p = plot(30, 10, 380, 150, colors, true);
  return `<div class="eq-label">ORDER p ACROSS · KINK LOCATION UP (LOG)</div>
  <svg viewBox="0 0 430 170" style="width:100%;height:170px" aria-label="Threshold kink location against Rényi order, exploding as the order approaches one">${p.s}</svg>
  <div class="eq">order <span class="hl">one</span> is the tipping point</div>
  <div class="note">1.95 × 10³⁰ mean waiting times at p = 0.99</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
