'use strict';
// Banner for tree-log-concavity-linear-gap (DOI 10.5281/zenodo.24726700).
// Source: Theorem 2.1 and Corollary 2.2 (theta_11 = 0.94626..., 17/25 <= b_lc <= 0.9463), Table 1 (earlier families
// fail within a vanishing fraction of alpha below the top), Proposition 4.2 and the idea paragraph of Section 1
// (separated humps with a dip at the special activity). The two-hump curve is a schematic, not data.
const ink = '#f4f0e8', muted = '#d6cfc1', dim = '#b3ab9c';
const colors = ['#9fd0c4', '#f0b871'];
const SANS = 'Arial,Helvetica,sans-serif';
const f = v => (+v).toFixed(1);
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const FANG = 17 / 25, THETA = 0.94626088511933;
function check() {
  if (!(FANG < THETA && THETA < 0.9463 && 1 - THETA > 0.05)) throw new Error('theta_11 must lie in (0.68, 0.9463) and more than 5% below the top');
}

// Schematic two-hump density with its dip at u = 0.
const hump = u => Math.exp(-((u + 1) ** 2) / 0.18) + 0.85 * Math.exp(-((u - 1) ** 2) / 0.18);

function axis(X0, X1, Y, a, b, small = false) {
  const x = t => X0 + t * (X1 - X0);
  const fs = small ? 0.85 : 1;
  let s = '';
  s += `<rect x="${f(x(0))}" y="${Y - 16}" width="${f(x(FANG) - x(0))}" height="16" fill="${a}" fill-opacity=".28"/>`;
  s += `<rect x="${f(x(0.985))}" y="${Y - 16}" width="${f(x(1) - x(0.985))}" height="16" fill="${muted}" fill-opacity=".85"/>`;
  s += `<path d="M${X0} ${Y}H${X1}" stroke="${ink}" stroke-width="1.8"/>`;
  for (const [t, l, c, w] of [[0, '0', dim, 'normal'], [FANG, '0.68 α', a, 'bold'], [THETA, '0.946 α', b, 'bold'], [1, 'α', ink, 'bold']]) {
    s += `<path d="M${f(x(t))} ${Y}v8" stroke="${ink}" stroke-width="1.4"/>`;
    if (!small || t !== THETA) s += text(f(x(t)), Y + 26 * fs, l, 15 * fs, c, t === THETA ? 'end' : 'middle', w);
  }
  s += `<path d="M${f(x(THETA))} ${Y - 26}V${Y + 4}" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`;
  return { s, x };
}

function humps(cx, base, halfW, height, b) {
  const pts = [];
  for (let i = 0; i <= 60; i++) { const u = -2.2 + 4.4 * i / 60; pts.push(`${f(cx + u * halfW / 2.2)} ${f(base - height * hump(u))}`); }
  return `<path d="M${pts.join(' L')}" stroke="${b}" stroke-width="3" fill="${b}" fill-opacity=".12"/>`;
}

const draw = (a = colors[0], b = colors[1]) => {
  check();
  let s = text(48, 52, 'Tree log-concavity fails 5% below the top', 31, ink, 'start', 'bold');
  s += text(48, 80, 'independent-set counts by size, 0 to the largest size α, in trees of maximum degree 12', 15, dim);
  const { s: ax, x } = axis(80, 1120, 318, a, b);
  s += ax;
  s += text(f(x(FANG / 2)), 290, 'log-concave in every large forest (Fang et al.)', 15, a, 'middle', 'bold');
  // earlier failures at the top
  s += text(f(x(1)), 112, 'earlier failures:', 14, muted, 'end', 'bold');
  s += text(f(x(1)), 129, 'right at the top', 14, muted, 'end');
  s += `<path d="M${f(x(0.9925))} 136V296" stroke="${muted}" stroke-width="1" stroke-dasharray="2 4"/>`;
  // two humps with the dip over the marker
  const cx = x(THETA);
  s += humps(cx, 286, 110, 125, b);
  s += `<path d="M${f(cx)} 200V292" stroke="${b}" stroke-width="1.4" stroke-dasharray="3 4"/>`;
  s += text(f(cx - 125), 175, 'dip → failure', 17, b, 'end', 'bold');
  s += text(f(cx - 125), 195, 'size law at one large activity', 13.5, dim, 'end');
  s += text(f(cx - 125), 212, '(schematic, not to scale)', 13.5, dim, 'end');
  s += text(f(x(THETA) - 10), 372, 'new: fails here, 5% below the top', 15, b, 'end', 'bold');
  return s;
};

const description = 'Banner for a paper on log-concavity of independent-set counts of trees. Headline: tree log-concavity fails 5% below the top. A horizontal axis of sizes runs from 0 to the largest size α. A shaded band from 0 to 0.68 α is labelled log-concave in every large forest (Fang et al.). A thin pale sliver at the very top, near α, is labelled earlier failures: right at the top. A bold marker at 0.946 α is labelled new: fails here, 5% below the top. Above the marker a schematic two-hump curve, the size distribution at one large activity, has its dip directly over the marker, labelled dip → failure (schematic, not to scale).';

const thumbnailHero = () => {
  check();
  const { s: ax, x } = axis(20, 410, 150, colors[0], colors[1], true);
  const s = ax + humps(x(THETA), 128, 36, 95, colors[1]);
  return `<div class="eq-label">SIZES FROM 0 TO α · DIP AT 0.946 α</div>
  <svg viewBox="0 0 430 185" style="width:100%;height:185px" aria-label="Two-hump size distribution with its dip at 0.946 alpha, beyond the 0.68 alpha log-concave band">${s}</svg>
  <div class="eq">fails at <span class="hl">0.946 α</span></div>
  <div class="note">trees of maximum degree 12 · answers Galvin's Question 3.1</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
