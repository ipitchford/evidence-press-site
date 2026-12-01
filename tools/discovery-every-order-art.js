'use strict';
// Banner for discovery-matrices-every-product-order (DOI 10.5281/zenodo.24727669).
// Source: Theorem 3.2 and Remark 3.5 (degree crossing; at least n-1 values above the slot, sharp), Theorem 2.2
// (O(nK) rows) and Figure 1B / Section 8 (K = 1,024, row 512, order 64: 34,187 rectangular versus 4,986
// total-length evaluations; full grid 262,656). The bar heights of the sorted list are a schematic, not data.
const ink = '#f4f0e8', muted = '#d6cfc1', dim = '#b3ab9c';
const colors = ['#9fd0c4', '#f0b871'];
const SANS = 'Arial,Helvetica,sans-serif';
const f = v => (+v).toFixed(1);
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const RECT = 34187, TOTAL = 4986, GRID = 262656;
function check() {
  if (!(TOTAL < RECT && RECT < GRID)) throw new Error('evaluation counts must satisfy 4,986 < 34,187 < 262,656');
}

// Sorted list: top block (n-1 or more values), slotted middle values, bottom block.
const TOP = [1, 0.9, 0.82, 0.75, 0.69], MID = [0.55, 0.5, 0.46], LOW = [0.3, 0.24, 0.19, 0.15];

function list(X, base, H, w, gap, a, b, small = false) {
  let s = '', x = X;
  const bar = (v, c, op) => { const r = `<rect x="${f(x)}" y="${f(base - v * H)}" width="${w}" height="${f(v * H)}" fill="${c}" fill-opacity="${op}" rx="2"/>`; x += w + gap; return r; };
  const x0 = x; for (const v of TOP) s += bar(v, a, 0.85); const x1 = x - gap;
  x += gap; const m0 = x; for (const v of MID) s += bar(v, b, 0.9); const m1 = x - gap; x += gap;
  for (const v of LOW) s += bar(v, a, 0.85);
  s += `<path d="M${X - 6} ${base}H${f(x)}" stroke="${ink}" stroke-width="1.6"/>`;
  // bracket over the top block, dashed frame around the slot
  const by = base - H - 14;
  s += `<path d="M${f(x0)} ${by + 8}V${by}H${f(x1)}V${by + 8}" stroke="${a}" stroke-width="2" fill="none"/>`;
  s += `<rect x="${f(m0 - 6)}" y="${f(base - 0.62 * H)}" width="${f(m1 - m0 + 12)}" height="${f(0.62 * H + 6)}" fill="none" stroke="${b}" stroke-width="1.6" stroke-dasharray="4 4" rx="4"/>`;
  return { s, x0, x1, m0, m1, by, end: x };
}

const draw = (a = colors[0], b = colors[1]) => {
  check();
  let s = text(48, 52, 'Linear-time discovery-matrix rows for every product order', 30, ink, 'start', 'bold');
  s += text(48, 80, 'one fact about averages of products of n e-values lets a fast search find each row', 15, dim);
  const L = list(70, 300, 150, 34, 10, a, b);
  s += L.s;
  s += text(f((L.x0 + L.x1) / 2), L.by - 10, 'at least n−1 values above the slot', 15, a, 'middle', 'bold');
  s += text(f((L.m0 + L.m1) / 2), 170, 'slotted-in', 15, b, 'middle', 'bold');
  s += text(f((L.m0 + L.m1) / 2), 187, 'middle values', 15, b, 'middle', 'bold');
  s += text(70, 334, 'sorted e-values, largest first (schematic)', 13.5, dim);
  s += text(70, 366, 'then U<tspan font-size="12" dy="5">n</tspan><tspan dy="-5" dx="5">cannot fall while U</tspan><tspan font-size="12" dy="5">n−1</tspan><tspan dy="-5" dx="5">rises</tspan>', 17, ink, 'start', 'bold');
  // Right third: evaluations for one row, to scale against the rectangular method.
  const RX = 790, RW = 330, scale = RW / RECT;
  s += text(RX, 150, 'one row, K = 1,024, order 64', 15, muted, 'start', 'bold');
  s += text(RX, 168, 'candidate evaluations (full grid 262,656)', 13.5, dim);
  s += `<rect x="${RX}" y="190" width="${f(RECT * scale)}" height="34" fill="${muted}" fill-opacity=".55" rx="2"/>`;
  s += text(RX, 244, 'rectangular method  34,187', 15, muted);
  s += `<rect x="${RX}" y="268" width="${f(TOTAL * scale)}" height="34" fill="${b}" rx="2"/>`;
  s += text(RX, 322, 'total-length method  4,986', 16, b, 'start', 'bold');
  return s;
};

const description = 'Banner for a paper on computing e-value discovery matrices. Headline: linear-time discovery-matrix rows for every product order. On the left a sorted list of e-values is drawn as descending bars, largest first. A bracket over the tallest bars is labelled at least n−1 values above the slot; a few lighter bars in a dashed frame in the middle are labelled slotted-in middle values. Beneath: then U_n cannot fall while U_(n−1) rises. On the right, two bars to scale compare candidate evaluations for one row with K = 1,024 at order 64: rectangular method 34,187 and total-length method 4,986 (full grid 262,656).';

const thumbnailHero = () => {
  check();
  const L = list(30, 150, 110, 26, 6, colors[0], colors[1], true);
  return `<div class="eq-label">SORTED LIST · SLOTTED MIDDLE VALUES</div>
  <svg viewBox="0 0 430 185" style="width:100%;height:185px" aria-label="Descending bars of a sorted list with lighter values slotted into the middle">${L.s}</svg>
  <div class="eq"><span class="hl">4,986</span> vs 34,187</div>
  <div class="note">evaluations for one row · K = 1,024 · order 64</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
