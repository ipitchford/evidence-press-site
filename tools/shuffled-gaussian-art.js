'use strict';
// Banner for shuffled-gaussian-adaptive-queries (DOI 10.5281/zenodo.25102316).
// "This image helps the reader understand" that the conjectured worst-case pair for shuffled, adaptive private training is
// worst only to first order: certified upper and lower bounds on the true worst forward loss, each divided by the pair's
// leading term, sit far apart at small batch counts and close on that term as the number of batches grows.
// Source: Figure 2 of the paper (Proposition 5.1, Table 3) at noise multiplier 1, one pass, epsilon = 1. The nine points of
// each curve are the columns upper_over_lead_hi and lower_over_lead_lo of checks/bracket.txt for sigma = 1, T = 10^2 ... 10^12,
// plotted, as in Figure 2, on logarithmic axes; between points the curves are drawn as monotone interpolants, so only the
// marked points are certified. The faint horizontal line is ratio one (the leading term H_s(Tc) of Theorem 2.1, which the pair
// attains to first order). check() asserts the data, their monotone convergence and that upper > 1 > lower throughout.
// Nod to the setting (Section 2.1 and Lemma 3.1): a pale grid of equal batch tiles with one tile shaded, standing for the
// batch that holds the hidden record. The grid is schematic. No numbers or axis labels appear on the image.
// Reference: house style of earlier banners (dark ground from the palette resolver, mint, coral and amber ink, words-only
// labels, one readable relationship over exact structure); docs/ART_DIRECTION.md "finite-sample affine diversification"
// (an uncertainty region carries the explanation).
const ink = '#f4f0e8', dim = '#c9c2cf';
const CORAL = '#f0a08a', MINT = '#9fe0c3', AMBER = '#f0c987';
const colors = [MINT, CORAL, AMBER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// checks/bracket.txt, sigma = 1: log10 T, lower_over_lead_lo, upper_over_lead_hi (certified, rounded outwards).
const LOG10_T = [2, 3, 4, 5, 6, 7, 8, 10, 12];
const LOWER = [0.6066, 0.8066, 0.9171, 0.9671, 0.9875, 0.9954, 0.9983, 0.9997, 0.9999];
const UPPER = [3.5659, 2.1198, 1.3413, 1.1315, 1.0546, 1.0226, 1.0092, 1.0015, 1.0003];
// Batch tiles: COLS x ROWS equal tiles, one shaded (the batch holding the hidden record).
const COLS = 12, ROWS = 6, HIDDEN = [9, 1];

function check() {
  const n = LOG10_T.length;
  if (LOWER.length !== n || UPPER.length !== n) throw new Error('bracket columns differ in length');
  for (let i = 0; i < n; i++) {
    if (!(LOWER[i] < 1 && UPPER[i] > 1)) throw new Error('bracket must straddle ratio one at T = 10^' + LOG10_T[i]);
    if (i && !(LOG10_T[i] > LOG10_T[i - 1] && LOWER[i] > LOWER[i - 1] && UPPER[i] < UPPER[i - 1])) throw new Error('brackets must close monotonically');
  }
  // Ratio upper/lower at 10^3 and 10^6 must round to the published 2.63 and 1.07 (checks/bracket.txt prints 2.6277, 1.0678).
  const q = (i) => UPPER[i] / LOWER[i];
  if (Math.abs(q(1) - 2.6277) > 0.002 || Math.abs(q(4) - 1.0678) > 0.002) throw new Error('bracket ratios differ from Table 3');
  if (!(q(n - 1) < 1.001)) throw new Error('brackets must close by 10^12');
  if (!(HIDDEN[0] >= 0 && HIDDEN[0] < COLS && HIDDEN[1] >= 0 && HIDDEN[1] < ROWS)) throw new Error('hidden tile outside grid');
}

// Monotone cubic (Fritsch-Carlson) path through points with increasing x.
function monotonePath(pts) {
  const n = pts.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  m.push(d[0]);
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
  m.push(d[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], h = Math.hypot(a, b);
    if (h > 3) { const t = 3 / h; m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  const f = (v) => v.toFixed(1);
  let s = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = (x1 - x0) / 3;
    s += `C${f(x0 + dx)} ${f(y0 + m[i] * dx)} ${f(x1 - dx)} ${f(y1 - m[i + 1] * dx)} ${f(x1)} ${f(y1)}`;
  }
  return s;
}

// The scene: x from log10 T = 2 to 12 across [x0, x1]; y = yLine - k ln(ratio), so ratio one sits on yLine.
function scene(x0, x1, yTop, yBot, s = 1, labels = true) {
  const yLine = yTop + 0.72 * (yBot - yTop);
  const k = (yLine - yTop - 8 * s) / Math.log(UPPER[0]);
  const X = (lt) => x0 + (lt - LOG10_T[0]) / (LOG10_T[LOG10_T.length - 1] - LOG10_T[0]) * (x1 - x0);
  const Y = (r) => yLine - k * Math.log(r);
  const up = LOG10_T.map((lt, i) => [X(lt), Y(UPPER[i])]);
  const lo = LOG10_T.map((lt, i) => [X(lt), Y(LOWER[i])]);
  if (Y(LOWER[0]) > yBot) throw new Error('lower curve leaves the frame');
  let o = '';
  // pale batch tiles behind everything; one shaded
  const gx0 = x0 - 14 * s, gx1 = x1 + 14 * s, gy0 = yTop - 6 * s, gy1 = yBot + 6 * s, gap = 7 * s;
  const tw = (gx1 - gx0 - (COLS - 1) * gap) / COLS, th = (gy1 - gy0 - (ROWS - 1) * gap) / ROWS;
  let hidden = null;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const tx = gx0 + c * (tw + gap), ty = gy0 + r * (th + gap), isHidden = c === HIDDEN[0] && r === HIDDEN[1];
    if (isHidden) hidden = { x: tx, y: ty };
    o += `<rect x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" width="${tw.toFixed(1)}" height="${th.toFixed(1)}" rx="${(4 * s).toFixed(1)}" fill="${isHidden ? AMBER : ink}" fill-opacity="${isHidden ? 0.5 : 0.035}" stroke="${isHidden ? AMBER : ink}" stroke-opacity="${isHidden ? 0.9 : 0.09}" stroke-width="${(1 * s).toFixed(1)}"/>`;
  }
  // the region the true value is confined to: between the two certified curves
  const loPath = monotonePath(lo), upPath = monotonePath(up);
  const back = monotonePath([...lo].reverse()).replace(/^M/, 'L');
  o += `<path d="${upPath}${back}Z" fill="${ink}" fill-opacity="0.08"/>`;
  // ratio one: the pair's leading term
  o += `<line x1="${(x0 - 6 * s).toFixed(1)}" y1="${yLine.toFixed(1)}" x2="${(x1 + 6 * s).toFixed(1)}" y2="${yLine.toFixed(1)}" stroke="${ink}" stroke-opacity="0.55" stroke-width="${(1.3 * s).toFixed(1)}" stroke-dasharray="${(7 * s).toFixed(1)} ${(5 * s).toFixed(1)}"/>`;
  // the two certified curves, with their certified points marked
  o += `<path d="${upPath}" fill="none" stroke="${CORAL}" stroke-width="${(3 * s).toFixed(1)}" stroke-linecap="round"/>`;
  o += `<path d="${loPath}" fill="none" stroke="${MINT}" stroke-width="${(3 * s).toFixed(1)}" stroke-linecap="round"/>`;
  for (const [x, y] of up) o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4.2 * s).toFixed(1)}" fill="${CORAL}" stroke="#14141c" stroke-opacity="0.5" stroke-width="${(1 * s).toFixed(1)}"/>`;
  for (const [x, y] of lo) o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4.2 * s).toFixed(1)}" fill="${MINT}" stroke="#14141c" stroke-opacity="0.5" stroke-width="${(1 * s).toFixed(1)}"/>`;
  if (labels) {
    o += text(X(3.35), up[1][1] - 26, 'certified upper bound', 15, CORAL, 'start', 'bold');
    o += text(X(2.85), lo[1][1] + 34, 'certified lower bound', 15, MINT, 'start', 'bold');
    o += text(x1, yLine - 14, 'standard pair, to first order', 14, ink, 'end');
    o += text(x1, yLine + 30, 'the gap closes as batches grow', 13, dim, 'end');
    o += text(hidden.x + tw / 2, hidden.y + th + 22, 'hidden record', 12.5, AMBER, 'middle', 'bold');
  }
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'How far off is the', 32, ink, 'start', 'bold');
  s += text(40, 108, 'standard worst case?', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Shuffled private training may choose each', 15, ink);
  s += text(40, 173, 'query after seeing earlier noisy outputs.', 15, ink);
  s += text(40, 194, 'For one pass, certified bounds pin the true', 15, ink);
  s += text(40, 215, 'worst case between two curves that close', 15, ink);
  s += text(40, 236, 'on the standard pair as batches grow.', 15, ink);
  s += text(40, 300, 'At a thousand batches the gap can still be', 12, dim);
  s += text(40, 316, 'large: first-order accuracy is not a', 12, dim);
  s += text(40, 332, 'deployment guarantee.', 12, dim);
  s += scene(600, 1130, 56, 338);
  return s;
};

const description = 'Banner for a paper on the privacy accounting of shuffled, adaptive private training. Headline: How far off is the standard worst case? Text: shuffled private training may choose each query after seeing earlier noisy outputs; for one pass, certified bounds pin the true worst case between two curves that close on the standard pair as batches grow. A note says that at a thousand batches the gap can still be large, so first-order accuracy is not a deployment guarantee. On the right, over a pale grid of equal tiles standing for batches, with one amber tile labelled "hidden record", a coral curve labelled "certified upper bound" falls from high on the left and a mint curve labelled "certified lower bound" rises from below; the band between them is lightly shaded. Both close on a dashed horizontal line labelled "standard pair, to first order", with the note "the gap closes as batches grow". The marked points are the certified one-pass brackets of Figure 2 of the paper at noise multiplier 1 and epsilon 1, for 100 to a trillion batches on logarithmic axes; the curves between them are drawn for the eye. No numbers are shown.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DIFFERENTIAL PRIVACY · SHUFFLED BATCHES · ADAPTIVE QUERIES</div>
  <svg viewBox="580 40 580 320" style="width:100%;height:200px" aria-label="A coral upper curve and a mint lower curve close on a dashed horizontal line from left to right, over a pale grid of equal tiles with one amber tile.">${scene(600, 1130, 56, 338, 1.3, false)}</svg>
  <div class="eq">worst to first order, certified at finite sizes</div>
  <div class="note">one pass, ε = 1 · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
