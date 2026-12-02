'use strict';
// Banner for causal-set-growth-percolation-density (DOI 10.5281/zenodo.24748076).
// "This image helps the reader understand" that after a cosmic bounce (a post) causal-set growth usually looks like
// percolation, but at rare exceptional epochs it is visibly different: in one model the stretch between two
// consecutive posts is a four-event diamond 15.44% of the time (Corollary 6.2, theta = 0.154442318074...), while every
// percolation law gives probability p^4(1 - p), at most 256/3125 = 8.192% at p = 4/5 (eq. (12)), and so does every
// mixture. Redraws Figure 2 of the paper (epoch-diamond.pdf). Values: results/diamond.txt.
// Reference: finite-sample-affine-diversification (one shared structure carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const EXC = '#f0c987', PERC = '#9fd3ff', POST = '#f2a7b5';
const colors = [EXC, PERC, POST];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
// Source values.
const THETA = 0.15444231807491425; // results/diamond.txt: 0.1544423180749142 < theta < 0.1544423180749143
const PSTAR = 4 / 5;
const perc = (p) => p ** 4 * (1 - p);
function check() {
  const peak = perc(PSTAR);
  if (Math.abs(peak - 256 / 3125) > 1e-15) throw new Error('percolation peak must be 256/3125');
  for (let i = 0; i <= 1000; i++) if (perc(i / 1000) > peak + 1e-15) throw new Error('p = 4/5 must maximise p^4(1-p)');
  if (!(THETA > 0.1544423180749142 && THETA < 0.1544423180749143)) throw new Error('theta must match diamond.txt');
  if (!(peak < THETA && THETA < 0.5)) throw new Error('ordering 8.192% < 15.44% < 1/2 must hold');
}

// Figure 2 redrawn: probability of a diamond between consecutive posts against the percolation parameter p.
function chart(X0, Y0, W, Hgt, small = false) {
  const yMax = 0.18;
  const X = (p) => X0 + p * W;
  const Y = (v) => Y0 - (v / yMax) * Hgt;
  let s = '';
  // axes
  s += `<path d="M${X0} ${Y0}L${f(X0 + W)} ${Y0}M${X0} ${Y0}L${X0} ${f(Y0 - Hgt - 6)}" stroke="${dim}" stroke-width="2" fill="none"/>`;
  // gap between the percolation ceiling and the exceptional value (the message)
  s += `<rect x="${X0}" y="${f(Y(THETA))}" width="${W}" height="${f(Y(perc(PSTAR)) - Y(THETA))}" fill="${EXC}" fill-opacity="0.10"/>`;
  // percolation curve p^4(1-p)
  let d = '';
  for (let i = 0; i <= 200; i++) { const p = i / 200; d += `${i ? 'L' : 'M'}${f(X(p))} ${f(Y(perc(p)))}`; }
  s += `<path d="${d}" stroke="${PERC}" stroke-width="${small ? 5 : 3.5}" fill="none" stroke-linejoin="round"/>`;
  // percolation ceiling (dotted) and exceptional value (dashed)
  s += `<path d="M${X0} ${f(Y(perc(PSTAR)))}L${f(X0 + W)} ${f(Y(perc(PSTAR)))}" stroke="${PERC}" stroke-width="1.5" stroke-dasharray="2 5" opacity="0.8"/>`;
  s += `<path d="M${X0} ${f(Y(THETA))}L${f(X0 + W)} ${f(Y(THETA))}" stroke="${EXC}" stroke-width="${small ? 5 : 3.5}" stroke-dasharray="12 8"/>`;
  // peak marker and the gap arrow at p = 4/5
  s += `<circle cx="${f(X(PSTAR))}" cy="${f(Y(perc(PSTAR)))}" r="${small ? 8 : 6}" fill="${PERC}"/>`;
  const ax = X(PSTAR), y1 = Y(perc(PSTAR)) - 9, y2 = Y(THETA) + 9;
  s += `<path d="M${f(ax)} ${f(y1)}L${f(ax)} ${f(y2)}M${f(ax - 6)} ${f(y2 + 8)}L${f(ax)} ${f(y2)}L${f(ax + 6)} ${f(y2 + 8)}" stroke="${EXC}" stroke-width="2.5" fill="none"/>`;
  if (!small) {
    for (const [p, lab] of [[0, '0'], [0.5, '1/2'], [PSTAR, '4/5'], [1, '1']]) {
      s += `<path d="M${f(X(p))} ${Y0}L${f(X(p))} ${Y0 + 7}" stroke="${dim}" stroke-width="1.5"/>`;
      s += text(f(X(p)), Y0 + 26, lab, 14, dim, 'middle');
    }
    s += text(f(X0 + W / 2), Y0 + 50, 'percolation parameter p', 14, dim, 'middle');
    s += text(f(X0 + 8), f(Y(THETA) - 12), 'exceptional epochs, one model: 15.44%', 15, EXC, 'start', 'bold');
    s += text(f(X(0.06)), f(Y(perc(PSTAR)) - 10), 'every percolation law: at most 8.192%', 14, PERC, 'start', 'bold');
    s += text(f(X(0.47)), f(Y(perc(0.5)) - 10), 'p⁴(1 − p)', 14, PERC, 'end');
  }
  return s;
}

// Schematic history: an earlier era, a post (bounce), the four-event diamond, the next post, then growth again.
function diamond(cx, yTop, small = false) {
  const r = small ? 9 : 7, gap = small ? 46 : 40, half = small ? 30 : 26;
  const yPost2 = yTop + gap, yMid = yTop + 2 * gap, yPost1 = yTop + 3 * gap;
  let s = '';
  const line = (x1, y1, x2, y2, c = dim, w = 2) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${c}" stroke-width="${w}"/>`;
  // earlier era below the first post and later growth above the second (faint)
  const below = [[cx - half, yPost1 + gap * 0.8], [cx + half, yPost1 + gap * 0.8], [cx - half * 0.4, yPost1 + gap * 1.45]];
  for (const [x, y] of below) s += line(x, y, cx, yPost1, dim, 1.5);
  s += line(below[2][0], below[2][1], below[0][0], below[0][1], dim, 1.5);
  s += line(cx, yPost2, cx - half * 0.7, yTop - gap * 0.2, dim, 1.5) + line(cx, yPost2, cx + half * 0.7, yTop - gap * 0.35, dim, 1.5);
  for (const [x, y] of below) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${r - 2}" fill="${dim}" opacity="0.7"/>`;
  s += `<circle cx="${f(cx - half * 0.7)}" cy="${f(yTop - gap * 0.2)}" r="${r - 2}" fill="${dim}" opacity="0.7"/>`;
  s += `<circle cx="${f(cx + half * 0.7)}" cy="${f(yTop - gap * 0.35)}" r="${r - 2}" fill="${dim}" opacity="0.7"/>`;
  // the diamond: post, two incomparable events, next post (four order links)
  s += line(cx, yPost1, cx - half, yMid, EXC, 3) + line(cx, yPost1, cx + half, yMid, EXC, 3);
  s += line(cx - half, yMid, cx, yPost2, EXC, 3) + line(cx + half, yMid, cx, yPost2, EXC, 3);
  s += `<circle cx="${f(cx - half)}" cy="${f(yMid)}" r="${r}" fill="${EXC}"/><circle cx="${f(cx + half)}" cy="${f(yMid)}" r="${r}" fill="${EXC}"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(yPost1)}" r="${r + 2}" fill="${POST}" stroke="#1d1420" stroke-width="2"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(yPost2)}" r="${r + 2}" fill="${POST}" stroke="#1d1420" stroke-width="2"/>`;
  if (!small) {
    s += text(f(cx + 14), f(yPost1 + 5), 'post', 13, POST, 'start', 'bold');
    s += text(f(cx + 14), f(yPost2 + 5), 'post', 13, POST, 'start', 'bold');
    s += text(f(cx), f(yPost1 + gap * 1.45 + 30), 'diamond between', 13, EXC, 'middle', 'bold');
    s += text(f(cx), f(yPost1 + gap * 1.45 + 47), 'two posts', 13, EXC, 'middle', 'bold');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 82, 'Diamonds between bounces:', 32, ink, 'start', 'bold');
  s += text(48, 122, '15.44% vs at most 8.192%', 32, EXC, 'start', 'bold');
  s += text(48, 174, 'After a cosmic bounce, causal-set growth looks', 17, ink);
  s += text(48, 198, 'like percolation except at a logarithmically', 17, ink);
  s += text(48, 222, 'rare set of epochs, and the exceptions show.', 17, ink);
  s += text(48, 278, 'Dashed line: the diamond frequency at specified', 14, dim);
  s += text(48, 299, 'exceptional posts in one constructed model.', 14, dim);
  s += text(48, 320, 'Curve: the same probability under percolation.', 14, dim);
  s += chart(540, 318, 400, 230);
  s += diamond(1080, 92);
  return s;
};

const description = 'Banner for a paper on cosmic bounces in causal-set growth. Headline: Diamonds between bounces: 15.44% vs at most 8.192%. After a cosmic bounce, causal-set growth looks like percolation except at a logarithmically rare set of epochs, and the exceptions show. A chart redraws Figure 2 of the paper: against the percolation parameter p from 0 to 1, a blue curve p⁴(1 − p) gives the probability that the stretch between two consecutive posts is a four-event diamond under percolation; it peaks at 8.192% at p = 4/5, and no percolation law or mixture exceeds that. An amber dashed line at 15.44% lies above the whole curve: the limiting frequency of such diamonds at specified exceptional posts in one constructed model. An arrow at p = 4/5 marks the gap. On the right, a schematic history shows an earlier era, a post (pink), the diamond (two amber events between two posts) and later growth.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DIAMOND BETWEEN TWO POSTS</div>
  <svg viewBox="520 70 700 280" style="width:100%;height:220px" aria-label="Percolation curve p^4(1-p) peaking at 8.192 percent, a dashed line at 15.44 percent above it, and a diamond between two posts">${chart(540, 318, 400, 230, true)}${diamond(1100, 110, true)}</svg>
  <div class="eq"><span class="hl">15.44%</span> vs ≤ 8.192%</div>
  <div class="note">one model's exceptional epochs vs every percolation law</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
