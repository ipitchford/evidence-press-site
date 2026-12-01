'use strict';
// Banner for weighted-lottery-group-requests (DOI 10.5281/zenodo.24723337).
// Source: Theorem 3.2 (whole-group request uniquely optimal for T <= 1), Theorem 4.1 (best size about
// (3/2)(T - 1)^(-1) near the threshold) and Figure 1 of the paper. DATA is figures/plot-data.json of the release
// archive (sha256 99be4a1e...98c1), reduced to [T, r_best, r_c rounded to 3 decimals]; nothing is invented.
const DATA = [[1.1,17,16.561],[1.11,15,15.198],[1.12,14,14.062],[1.13,13,13.101],[1.14,12,12.277],[1.15,12,11.564],[1.16,11,10.939],[1.17,10,10.388],[1.18,10,9.898],[1.19,9,9.46],[1.2,9,9.066],[1.21,9,8.71],[1.22,8,8.385],[1.23,8,8.089],[1.24,8,7.818],[1.25,8,7.569],[1.26,7,7.339],[1.27,7,7.125],[1.28,7,6.927],[1.29,7,6.743],[1.3,7,6.571],[1.31,6,6.411],[1.32,6,6.26],[1.33,6,6.118],[1.34,6,5.985],[1.35,6,5.86],[1.36,6,5.741],[1.37,6,5.629],[1.38,6,5.523],[1.39,5,5.422],[1.4,5,5.327],[1.41,5,5.236],[1.42,5,5.149],[1.43,5,5.066],[1.44,5,4.988],[1.45,5,4.912],[1.46,5,4.841],[1.47,5,4.772],[1.48,5,4.706],[1.49,5,4.642],[1.5,5,4.582],[1.51,5,4.523],[1.52,5,4.467],[1.53,4,4.413],[1.54,4,4.362],[1.55,4,4.312],[1.56,4,4.263],[1.57,4,4.217],[1.58,4,4.172],[1.59,4,4.129],[1.6,4,4.087],[1.61,4,4.046],[1.62,4,4.007],[1.63,4,3.969],[1.64,4,3.933],[1.65,4,3.897],[1.66,4,3.863],[1.67,4,3.829],[1.68,4,3.797],[1.69,4,3.765],[1.7,4,3.735],[1.71,4,3.705],[1.72,4,3.676],[1.73,4,3.648],[1.74,4,3.621],[1.75,4,3.594],[1.76,4,3.568],[1.77,4,3.543],[1.78,4,3.519],[1.79,4,3.495],[1.8,4,3.472],[1.81,4,3.449],[1.82,3,3.427],[1.83,3,3.405],[1.84,3,3.384],[1.85,3,3.364],[1.86,3,3.344],[1.87,3,3.324],[1.88,3,3.305],[1.89,3,3.287],[1.9,3,3.268],[1.91,3,3.251],[1.92,3,3.233],[1.93,3,3.216],[1.94,3,3.199],[1.95,3,3.183],[1.96,3,3.167],[1.97,3,3.152],[1.98,3,3.136],[1.99,3,3.121],[2,3,3.107],[2.01,3,3.092],[2.02,3,3.078],[2.03,3,3.064],[2.04,3,3.051],[2.05,3,3.038],[2.06,3,3.025],[2.07,3,3.012],[2.08,3,2.999],[2.09,3,2.987],[2.1,3,2.975],[2.11,3,2.963],[2.12,3,2.952],[2.13,3,2.94],[2.14,3,2.929],[2.15,3,2.918],[2.16,3,2.907],[2.17,3,2.897],[2.18,3,2.886],[2.19,3,2.876],[2.2,3,2.866],[2.21,3,2.856],[2.22,3,2.847],[2.23,3,2.837],[2.24,3,2.828],[2.25,3,2.818],[2.26,3,2.809],[2.27,3,2.801],[2.28,3,2.792],[2.29,3,2.783],[2.3,3,2.775],[2.31,3,2.766],[2.32,3,2.758],[2.33,3,2.75],[2.34,3,2.742],[2.35,3,2.734],[2.36,3,2.727],[2.37,3,2.719],[2.38,3,2.712],[2.39,3,2.704],[2.4,3,2.697],[2.41,3,2.69],[2.42,3,2.683],[2.43,3,2.676],[2.44,3,2.669],[2.45,3,2.662],[2.46,3,2.656],[2.47,3,2.649],[2.48,3,2.643],[2.49,3,2.636],[2.5,3,2.63],[2.51,3,2.624],[2.52,3,2.618],[2.53,3,2.612],[2.54,3,2.606],[2.55,3,2.6],[2.56,3,2.594],[2.57,3,2.589],[2.58,3,2.583],[2.59,3,2.578],[2.6,3,2.572],[2.61,3,2.567],[2.62,3,2.561],[2.63,3,2.556],[2.64,3,2.551],[2.65,3,2.546],[2.66,3,2.541],[2.67,3,2.536],[2.68,3,2.531],[2.69,3,2.526],[2.7,3,2.521],[2.71,3,2.517],[2.72,3,2.512],[2.73,3,2.507],[2.74,3,2.503],[2.75,3,2.498],[2.76,3,2.494],[2.77,3,2.49],[2.78,3,2.485],[2.79,3,2.481],[2.8,3,2.477],[2.81,3,2.473],[2.82,3,2.469],[2.83,3,2.465],[2.84,3,2.46],[2.85,3,2.457],[2.86,3,2.453],[2.87,3,2.449],[2.88,3,2.445],[2.89,3,2.441],[2.9,3,2.437],[2.91,3,2.434],[2.92,3,2.43],[2.93,3,2.426],[2.94,3,2.423],[2.95,3,2.419],[2.96,3,2.416],[2.97,3,2.412],[2.98,3,2.409],[2.99,3,2.406],[3,2,2.402]];
const ink = '#f3efe6', muted = '#cfc8ba', dim = '#aaa293';
const colors = ['#93c8d9', '#f2b46b'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

function draw(a = colors[0], b = colors[1]) {
  if (DATA.length !== 191 || DATA[0][1] !== 17 || DATA.at(-1)[1] !== 2) throw new Error('plot data changed');
  const X0 = 90, X1 = 1110, Y0 = 336, Y1 = 128, RMAX = 18;
  const x = T => X0 + (T / 3) * (X1 - X0);
  const y = r => Y0 - (r / RMAX) * (Y0 - Y1);
  const x1 = x(1);
  let s = '';
  s += text(48, 50, 'Under 63% odds, everyone asks for the whole group', 30, ink, 'start', 'bold');
  s += text(48, 78, 'Weighted individual lottery: the best request size for a group, against the cutoff T', 15.5, dim);

  // left regime, tinted
  s += `<rect x="${X0}" y="${Y1 - 8}" width="${x1 - X0}" height="${Y0 - Y1 + 8}" fill="${a}" opacity="0.13"/>`;
  // group glyph: five members, each tagged n
  for (let i = 0; i < 5; i++) {
    const cx = X0 + 38 + i * 48, cy = 200;
    s += `<circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="${a}" stroke-width="2.2"/>`;
    s += text(cx, cy + 6, 'n', 17, a, 'middle', 'bold');
  }
  s += text(X0 + 16, 252, 'Everyone asks for', 17, ink, 'start', 'bold');
  s += text(X0 + 16, 274, 'the whole group', 17, ink, 'start', 'bold');
  s += text(X0 + 16, 298, 'the unique best plan', 14.5, a);

  // threshold rule
  s += `<path d="M${x1} ${Y1 - 14} V${Y0}" stroke="${ink}" stroke-width="2.2"/>`;
  s += text(x1 - 10, Y1 + 8, 'T = 1', 16, ink, 'end', 'bold');
  s += text(x1 - 10, Y1 + 27, 'about 63% success', 13.5, muted, 'end');

  // right regime: smooth optimum (faint) and exact best integer size (step)
  const right = DATA.filter(p => p[0] > 1);
  s += `<path d="M${right.map(p => x(p[0]).toFixed(1) + ' ' + y(p[2]).toFixed(1)).join(' L')}" stroke="${muted}" stroke-width="1.4" stroke-dasharray="4 4" fill="none" opacity="0.8"/>`;
  let d = `M${x(right[0][0]).toFixed(1)} ${y(right[0][1]).toFixed(1)}`;
  for (let i = 1; i < right.length; i++) {
    d += ` H${x(right[i][0]).toFixed(1)}`;
    if (right[i][1] !== right[i - 1][1]) d += ` V${y(right[i][1]).toFixed(1)}`;
  }
  s += `<path d="${d}" stroke="${b}" stroke-width="3" fill="none"/>`;
  for (const r of [2, 3, 5, 17]) {
    const p = right.find(q => q[1] === r);
    s += `<circle cx="${x(p[0]).toFixed(1)}" cy="${y(r).toFixed(1)}" r="3.5" fill="${b}"/>`;
    s += text(x(p[0]) + 9, y(r) - 7, String(r), 14, b, 'start', 'bold');
  }
  s += text(640, 196, 'Large groups split:', 18, ink, 'start', 'bold');
  s += text(640, 220, 'about 1.5/(T − 1) tickets each near T = 1', 18, b, 'start', 'bold');
  s += text(640, 244, 'best request size (step) and its smooth optimum (dashed)', 13.5, muted);

  // axis
  s += `<path d="M${X0} ${Y0} H${X1}" stroke="${muted}" stroke-width="1.6"/>`;
  for (const T of [0, 1, 2, 3]) {
    s += `<path d="M${x(T)} ${Y0} v7" stroke="${muted}" stroke-width="1.6"/>`;
    s += text(x(T), Y0 + 25, String(T), 14, dim, 'middle');
  }
  s += text(X1, Y0 + 48, 'cutoff T: less competitive to the right →', 13.5, muted, 'end');
  s += text(X0, Y0 + 48, 'one group\u2019s best response, others fixed', 13.5, muted, 'start');
  return s;
}

const description = 'Banner for a paper proving Arnosti and Bonet\u2019s conjecture on group requests in the weighted individual lottery. Headline: under 63% odds, everyone asks for the whole group. A horizontal axis shows the cutoff T from 0 to 3, with a vertical rule at T = 1 labelled about 63% success. The region left of the rule is tinted and shows five group members each tagged n, labelled: everyone asks for the whole group, the unique best plan. Right of the rule a step curve, taken from the paper\u2019s figure data, shows the best request size falling from 17 near T = 1.1 through 5 and 3 to 2 at T = 3, with the smooth real optimum dashed beside it; the label reads: large groups split, about 1.5/(T \u2212 1) tickets each near T = 1. Footer: one group\u2019s best response with the other applicants fixed.';

const thumbnailHero = () => {
  const right = DATA.filter(p => p[0] > 1);
  const X0 = 10, X1 = 420, W = X1 - X0, sx = T => X0 + (T / 3) * W, sy = r => 82 - (r / 18) * 70;
  let d = `M${sx(right[0][0]).toFixed(1)} ${sy(right[0][1]).toFixed(1)}`;
  for (let i = 1; i < right.length; i++) {
    d += ` H${sx(right[i][0]).toFixed(1)}`;
    if (right[i][1] !== right[i - 1][1]) d += ` V${sy(right[i][1]).toFixed(1)}`;
  }
  return `<div class="eq-label">BEST REQUEST SIZE AGAINST THE CUTOFF T</div>
  <svg viewBox="0 0 430 100" style="width:100%;height:100px" aria-label="Whole-group requests up to T = 1; above it the best request size falls as a step curve">
    <rect x="${X0}" y="8" width="${sx(1) - X0}" height="74" fill="currentColor" opacity=".15"/>
    <path d="M${sx(1)} 4 V82" stroke="currentColor" stroke-width="2"/>
    <path d="${d}" stroke="#f2b46b" stroke-width="3" fill="none"/>
    <path d="M${X0} 82 H${X1}" stroke="currentColor" stroke-width="1.4" opacity=".7"/>
    <text x="${(X0 + sx(1)) / 2}" y="50" fill="currentColor" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="bold" text-anchor="middle">whole group</text>
    <text x="${sx(1)}" y="98" fill="currentColor" font-family="Arial,Helvetica,sans-serif" font-size="13" text-anchor="middle">T = 1</text>
  </svg>
  <div class="eq">T ≤ 1: ask for <span class="hl">n</span></div>
  <div class="note">above it, large groups split into requests of about 1.5/(T − 1)</div>
  <div class="eq-foot">success chance 1 − e<sup>−T</sup> ≤ 63%</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
