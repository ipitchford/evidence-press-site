'use strict';
// Banner for renyi-uniform-threshold-three-fifths (DOI 10.5281/zenodo.24725892).
// Source: Theorem 1 and Corollary 8 of the paper: C_q = 12 for q ≤ 3/5, strictly decreasing on [3/5, 1], C_1 = e²
// (Melbourne–Nayar–Roberto); Section 8 (tilt f_t ∝ e^{−tx} on [0, 1]); plotted points above 3/5 are Table 1
// (results/explore_supercritical.stdout), numerical only, so the falling part is drawn dashed as conjectured shape.
const ink = '#f4f0e8', muted = '#d6cfc1', dim = '#b3ab9c';
const colors = ['#9fd0c4', '#f0b871'];
const SANS = 'Arial,Helvetica,sans-serif';
const f = v => (+v).toFixed(1);
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const E2 = Math.exp(2);
// Table 1 (q, C_q), numerical.
const TABLE1 = [[0.61, 11.9765], [0.62, 11.9126], [0.65, 11.5603], [0.7, 10.7637], [0.75, 9.9880], [0.8, 9.3132], [0.85, 8.7313], [0.9, 8.2253]];
function check() {
  const pts = [[0.6, 12], ...TABLE1, [1, E2]];
  for (let i = 1; i < pts.length; i++) if (!(pts[i][1] < pts[i - 1][1])) throw new Error('C_q must fall strictly on [3/5, 1]');
  if (TABLE1.some(([, c]) => !(c < 12 && c > E2))) throw new Error('Table 1 values must lie strictly between e² and 12');
}

function plot(X0, X1, Y0, Y1, a, b, small = false) {
  const x = q => X0 + q * (X1 - X0);
  const y = c => Y1 - (c - 6.6) / (12.8 - 6.6) * (Y1 - Y0);
  const fs = small ? 0.8 : 1;
  let s = '';
  s += `<path d="M${X0} ${Y1}H${X1 + 12}M${X0} ${Y1}V${Y0 - 6}" stroke="${ink}" stroke-width="1.6" fill="none"/>`;
  for (const [c, l] of [[12, '12'], [E2, 'e²']]) s += `<path d="M${X0} ${f(y(c))}H${X1}" stroke="${muted}" stroke-width=".7" opacity=".25"/>` + text(X0 - 10, f(y(c) + 5), l, 15 * fs, dim, 'end');
  for (const [q, l] of [[0, '0'], [0.6, '3/5'], [1, '1']]) s += `<path d="M${f(x(q))} ${Y1}v7" stroke="${ink}"/>` + text(f(x(q)), Y1 + 24 * fs, l, 15 * fs, q === 0.6 ? a : dim, 'middle', q === 0.6 ? 'bold' : 'normal');
  s += `<path d="M${f(x(0.6))} ${Y0 - 4}V${Y1}" stroke="${a}" stroke-width="1.4" stroke-dasharray="3 4" opacity=".8"/>`;
  s += `<path d="M${f(x(0))} ${f(y(12))}H${f(x(0.6))}" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`;
  const pts = [[0.6, 12], ...TABLE1, [1, E2]].map(([q, c]) => `${f(x(q))} ${f(y(c))}`);
  s += `<path d="M${pts.join(' L')}" stroke="${b}" stroke-width="3" fill="none" stroke-dasharray="8 6"/>`;
  for (const [q, c] of TABLE1) s += `<circle cx="${f(x(q))}" cy="${f(y(c))}" r="${small ? 3 : 4}" fill="${b}"/>`;
  s += `<circle cx="${f(x(1))}" cy="${f(y(E2))}" r="${small ? 4.5 : 6}" fill="${ink}"/><circle cx="${f(x(0.6))}" cy="${f(y(12))}" r="${small ? 4.5 : 6}" fill="${a}"/>`;
  return { s, x, y };
}

const draw = (a = colors[0], b = colors[1]) => {
  check();
  let s = text(48, 50, 'Uniform wins up to order 3/5', 32, ink, 'start', 'bold');
  s += text(48, 78, 'least Rényi entropy for a given variance among log-concave densities: the sharp constant C_q against the order q', 15, dim);
  const { s: p, x, y } = plot(110, 760, 118, 340, a, b);
  s += p;
  s += text(f(x(0.3)), f(y(12) - 14), 'proved: uniform is best, C_q = 12', 15, a, 'middle', 'bold');
  s += text(f(x(0.8) + 10), f(y(10.6)), 'conjectured shape', 14, b, 'start', 'bold');
  s += text(f(x(0.8) + 10), f(y(10.6) + 18), 'between the proved bounds', 14, b, 'start');
  s += text(f(x(1) - 4), f(y(E2) + 26), 'Shannon: e²', 14, ink, 'end', 'bold');
  s += text(f(x(0.5)), 380, 'order q →', 14, dim, 'middle');
  // inset: flat and tilted densities on [0, 1]
  const IX = 860, IY = 150, W = 280, H = 140;
  s += text(IX, IY - 18, 'Why 3/5: a small tilt', 17, ink, 'start', 'bold');
  s += `<path d="M${IX} ${IY + H}H${IX + W}" stroke="${ink}" stroke-width="1.4"/>`;
  s += `<path d="M${IX + 20} ${IY + H}V${IY + 60}H${IX + W - 20}V${IY + H}" stroke="${a}" stroke-width="3" fill="${a}" fill-opacity=".12"/>`;
  const t = 0.9, Z = (1 - Math.exp(-t)) / t, tilt = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20; tilt.push(`${f(IX + 20 + u * (W - 40))} ${f(IY + H - 80 * Math.exp(-t * u) / Z)}`); }
  s += `<path d="M${IX + 20} ${IY + H}L${tilt.join(' L')}L${IX + W - 20} ${IY + H}" stroke="${b}" stroke-width="2.4" fill="none" stroke-dasharray="6 4"/>`;
  s += text(IX, IY + H + 30, 'entropy drops ≈ q t²/24, half log-variance ≈ t²/40:', 13.5, muted);
  s += text(IX, IY + H + 50, 'the tilt pays only when q > 3/5', 13.5, b, 'start', 'bold');
  return s;
};

const description = 'Banner for a paper on the least Rényi entropy of a log-concave density with given variance. Headline: uniform wins up to order 3/5. Main plot: the sharp constant C_q against the Rényi order q from 0 to 1. A solid flat segment at height 12 from q = 0 to q = 3/5 is labelled proved: uniform is best. From 3/5 to 1 a dashed falling curve through the numerical points of Table 1 of the paper ends at e² at order 1 (Shannon, proved by Melbourne, Nayar and Roberto); it is labelled conjectured shape between the proved bounds. A dotted vertical marker stands at 3/5. Inset: a flat density on an interval and a slightly tilted, exponentially decreasing one; the tilt lowers the entropy by about q t²/24 and half the log-variance by about t²/40, so it pays only when q exceeds 3/5.';

const thumbnailHero = () => {
  check();
  const { s } = plot(30, 400, 14, 150, colors[0], colors[1], true);
  return `<div class="eq-label">SHARP CONSTANT C<sub>q</sub> AGAINST ORDER q</div>
  <svg viewBox="0 0 430 185" style="width:100%;height:185px" aria-label="C_q flat at 12 up to order 3/5, then falling towards e squared">${s}</svg>
  <div class="eq">(∫ f<sup>3/5</sup>)<sup>5</sup> ≥ <span class="hl">12 Var f</span></div>
  <div class="note">flat density is optimal exactly up to order three fifths</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
