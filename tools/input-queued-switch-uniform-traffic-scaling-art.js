'use strict';
// Banner for input-queued-switch-uniform-traffic-scaling (DOI 10.5281/zenodo.25212400).
// "This image helps the reader understand" that a crossbar switch under evenly spread traffic can keep its mean backlog
// within a constant factor of n rho/(1 - rho), the unavoidable backlog of n separate single-server queues, and that the
// scheduler that shows this serves packets in nested blocks of doubling length and sends the rare leftovers to a lightly
// loaded terminal queue.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js, tools/one-queue-first-art.js):
// headline, plain statement and caveat in the left column; on the right a labelled diagram of the nested blocks and a
// labelled small plot. All text goes through text().
// Sources. The blocks are Figure 1 of the paper (m = 3: eight level-0 blocks, four level-1, two level-2, one last-level
// block; every level-j block is two level-(j - 1) blocks; base block b0 about 2^22/eps slots; leftovers of the last level go
// to the terminal queue served by maximal matchings). check() rebuilds the rows from b_j = 2^j b0 and asserts that each row
// covers the same span. The plot is Figure 2 of the paper (illustration only): the 15 rows of results/illustration.csv
// (MaxWeight, simulated, n = 4, 8, 16; scaled by (1 - rho)/(n rho)) and the scaled lower bound of Theorem 2.1 for n = 16,
// eps + (1 - 1/n) rho/2; check() recomputes the lower-bound column of the CSV from that formula and asserts every printed
// row. The banner prints no proof constant other than the caveat's 10^7-10^8 (Section 11, Appendix A).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#9cc8f0';
const TEAL = '#3f8f87';
const colors = [SKY, MINT, AMBER, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const LABELS = [];   // every text item drawn by draw(), for checkLabels()
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = 0, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  LABELS.push({ x: Number(x), y: Number(y), s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate ? `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>` : t;
};
const f = (v) => Number(v).toFixed(1);

// ---- Figure 2 data: results/illustration.csv (n, rho, scaled_mean, scaled_ci95, scaled_lower_bound) ----
const CSV = [
  [4, 0.5, 0.8571, 0.02082, 0.6875], [4, 0.7, 0.7756, 0.01288, 0.5625], [4, 0.8, 0.73, 0.01402, 0.5],
  [4, 0.9, 0.6786, 0.01884, 0.4375], [4, 0.95, 0.6548, 0.01235, 0.4063],
  [8, 0.5, 0.9254, 0.0169, 0.7188], [8, 0.7, 0.8532, 0.01561, 0.6063], [8, 0.8, 0.8228, 0.008901, 0.55],
  [8, 0.9, 0.8013, 0.01144, 0.4937], [8, 0.95, 0.7835, 0.006608, 0.4656],
  [16, 0.5, 0.945, 0.01143, 0.7344], [16, 0.7, 0.8617, 0.009443, 0.6281], [16, 0.8, 0.833, 0.009149, 0.575],
  [16, 0.9, 0.8117, 0.00968, 0.5219], [16, 0.95, 0.8332, 0.008595, 0.4953],
];
// Scaled lower bound of Theorem 2.1: n(rho + (1 - 1/n) rho^2/(2 eps)) times eps/(n rho) = eps + (1 - 1/n) rho/2.
const scaledLower = (n, rho) => (1 - rho) + (1 - 1 / n) * rho / 2;
// The CSV rounds to four significant figures (ties of the exact decimal may round either way in binary).

// ---- Figure 1: nested blocks, m = 3 ----
const M = 3;                      // last level in Figure 1
const SPAN = 2 ** M * 2;          // in units of half a base block: 8 base blocks of 2 units
const rows = () => {
  const out = [];
  for (let j = 0; j <= M; j++) {
    const len = 2 * 2 ** j, count = SPAN / len;   // b_j = 2^j b_0
    out.push({ j, len, count });
  }
  return out;
};

function check() {
  // Figure 1: each level-j block is two level-(j-1) blocks, and every row covers the same span
  const R = rows();
  if (R.map((r) => r.count).join(',') !== '8,4,2,1') throw new Error('Figure 1 rows must hold 8, 4, 2 and 1 blocks');
  for (let j = 1; j <= M; j++) if (R[j].len !== 2 * R[j - 1].len) throw new Error('block lengths must double');
  if (R.some((r) => r.len * r.count !== SPAN)) throw new Error('rows must cover the same span');
  // Figure 2: the CSV's lower-bound column is the formula of Theorem 2.1; spot values of Appendix B
  if (CSV.length !== 15) throw new Error('15 CSV rows');
  for (const [n, rho, mean, ci, lb] of CSV) {
    if (Math.abs(scaledLower(n, rho) - lb) > 5.0001e-5 * Math.max(1, lb)) throw new Error(`lower bound mismatch at n=${n}, rho=${rho}: ${scaledLower(n, rho)} vs ${lb}`);
    if (!(mean > lb && mean < 1 && ci > 0 && ci < 0.03)) throw new Error('simulated scaled backlog must lie above the bound and below 1');
  }
  const last = CSV[14];
  if (last[0] !== 16 || last[1] !== 0.95 || last[2] !== 0.8332 || last[3] !== 0.008595 || last[4] !== 0.4953) throw new Error('Appendix B example row');
  return true;
}

// ---- right side: the nested blocks ----
const BL = { x0: 772, x1: 1070, y0: 66, h: 22, gap: 9 };
const ux = (BL.x1 - BL.x0) / SPAN;
const rowY = (j) => BL.y0 + (M - j) * (BL.h + BL.gap);   // last level on top, level 0 at the bottom, as in Figure 1
const FILL = [0.18, 0.32, 0.46];
function blocks(labels = true) {
  let o = '';
  for (const { j, len, count } of rows()) {
    const y = rowY(j);
    for (let k = 0; k < count; k++) {
      const x = BL.x0 + k * len * ux;
      const fill = j === M ? ROSE : TEAL, op = j === M ? 0.55 : FILL[j];
      o += `<rect x="${f(x)}" y="${y}" width="${f(len * ux)}" height="${BL.h}" fill="${fill}" fill-opacity="${op}" stroke="${ink}" stroke-opacity="0.75" stroke-width="1.2"/>`;
    }
  }
  if (!labels) return o;
  const lab = ['level 0', 'level 1', 'level 2', 'last level'];
  for (let j = 0; j <= M; j++) o += text(BL.x0 - 10, rowY(j) + 15, lab[j], 13, j === M ? ROSE : dim, 'end', 'bold');
  o += text((BL.x0 + BL.x1) / 2, rowY(M) + 15.5, 'leftovers → terminal queue', 12.5, GROUND, 'middle', 'bold');
  o += text((BL.x0 + BL.x1) / 2, BL.y0 - 16, 'nested blocks of doubling length (Figure 1)', 13, ink, 'middle', 'bold');
  // base block marker under the first level-0 block
  const yb = rowY(0) + BL.h + 6;
  o += `<path d="M${BL.x0} ${yb}v5H${f(BL.x0 + 2 * ux)}v-5" fill="none" stroke="${AMBER}" stroke-width="1.3"/>`;
  o += text(BL.x0, yb + 19, 'base block b₀ ≈ 2²²/(1−ρ) slots', 12, AMBER, 'start');
  // arrow up: longer blocks, fewer packets
  const ax = BL.x1 + 16;
  o += `<path d="M${ax} ${rowY(0) + BL.h}V${rowY(M) + 4}" stroke="${dim}" stroke-width="1.4"/><path d="M${ax} ${rowY(M) - 2}l-4 8h8z" fill="${dim}"/>`;
  o += text(ax + 10, rowY(2) + 4, 'longer blocks,', 12, dim, 'start');
  o += text(ax + 10, rowY(2) + 20, 'fewer packets', 12, dim, 'start');
  return o;
}

// ---- right side: the small plot of Figure 2 (illustration only) ----
const PL = { x0: 800, x1: 1040, y0: 248, y1: 360, xmax: 22 };
const PX = (x) => PL.x0 + (x / PL.xmax) * (PL.x1 - PL.x0), PY = (y) => PL.y1 - y * (PL.y1 - PL.y0);
const SERIES = { 4: SKY, 8: MINT, 16: AMBER };
function plot() {
  let o = '';
  o += `<path d="M${PL.x0} ${PL.y0 - 6}V${PL.y1}H${PL.x1 + 6}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.3"/>`;
  // dashed: scaled lower bound for n = 16
  let d = '';
  for (let i = 0; i <= 60; i++) { const x = 2 + (i * 18) / 60, rho = 1 - 1 / x; d += `${i ? 'L' : 'M'}${f(PX(x))} ${f(PY(scaledLower(16, rho)))}`; }
  o += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  for (const n of [4, 8, 16]) {
    const pts = CSV.filter((r) => r[0] === n).map((r) => [PX(1 / (1 - r[1])), PY(r[2])]);
    o += `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`).join('')}" fill="none" stroke="${SERIES[n]}" stroke-width="1.6"/>`;
    for (const p of pts) o += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="2.8" fill="${SERIES[n]}"/>`;
  }
  o += text((PL.x0 + PL.x1) / 2, PL.y0 - 16, 'MaxWeight, small n (illustration only)', 13, ink, 'middle', 'bold');
  o += text(PX(2), PL.y1 + 15, '2', 11, dim, 'middle');
  o += text(PX(20), PL.y1 + 15, '20', 11, dim, 'middle');
  o += text((PL.x0 + PL.x1) / 2, PL.y1 + 31, '1/(1−ρ)', 12, dim, 'middle');
  o += text(PL.x0 - 6, PY(1) + 4, '1', 11, dim, 'end');
  o += text(PL.x0 - 6, PY(0) + 4, '0', 11, dim, 'end');
  o += text(PL.x0 - 22, (PL.y0 + PL.y1) / 2, 'backlog ÷ nρ/(1−ρ)', 11.5, dim, 'middle', 'normal', -90);
  o += text(PL.x1 + 14, PY(0.95), 'simulated:', 12, ink, 'start');
  [16, 8, 4].forEach((n, i) => { o += text(PL.x1 + 14, PY(0.95) + 14 * (i + 1), 'n = ' + n, 12, SERIES[n], 'start', 'bold'); });
  o += text(PL.x1 + 14, PY(0.43) + 4, 'lower bound', 12, ink, 'start');
  return o;
}

// ---- label geometry: inside the canvas, clear of each other, left column clear of the diagram ----
const LEFT_EDGE = 640;   // the diagram starts to the right of this
function bbox(L) {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.55), up = 0.78 * L.size, down = 0.24 * L.size;
  let x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  let b = { x0, x1: x0 + w, y0: L.y - up, y1: L.y + down };
  if (L.rotate === -90) b = { x0: L.x - up, x1: L.x + down, y0: L.y - (b.x1 - L.x), y1: L.y - (b.x0 - L.x) };
  else if (L.rotate) throw new Error('only -90 rotation is checked');
  return b;
}
function checkLabels() {
  const B = LABELS.map((L) => ({ L, b: bbox(L) }));
  for (const { L, b } of B) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 4 || b.y1 > H - 4) throw new Error('label leaves the image: ' + L.s);
    const left = L.x < LEFT_EDGE;
    if (left && b.x1 > LEFT_EDGE - 10) throw new Error('left-column text runs into the diagram: ' + L.s);
    if (!left && b.x0 < LEFT_EDGE) throw new Error('diagram label runs into the left column: ' + L.s);
  }
  for (let i = 0; i < B.length; i++) for (let k = i + 1; k < B.length; k++) {
    const a = B[i].b, c = B[k].b;
    if (a.x0 < c.x1 && c.x0 < a.x1 && a.y0 < c.y1 && c.y0 < a.y1) {
      // the one label drawn on a block (the terminal-queue text) sits on its own row; any other overlap fails
      throw new Error(`labels overlap: "${B[i].L.s}" and "${B[k].L.s}"`);
    }
  }
  // labels of the diagram stay off the plotted area and the blocks
  const plotArea = { x0: PL.x0 + 1, x1: PL.x1, y0: PL.y0 - 4, y1: PL.y1 - 1 };
  const blockArea = { x0: BL.x0, x1: BL.x1, y0: rowY(M), y1: rowY(0) + BL.h };
  for (const { L, b } of B) {
    for (const [name, A] of [['plot', plotArea], ['blocks', blockArea]]) {
      if (L.s === 'leftovers → terminal queue') continue;
      if (b.x0 < A.x1 && A.x0 < b.x1 && b.y0 < A.y1 && A.y0 < b.y1) throw new Error(`label "${L.s}" overlaps the ${name}`);
    }
  }
  const t = B.find((x) => x.L.s === 'leftovers → terminal queue').b;
  if (t.x0 < BL.x0 + 4 || t.x1 > BL.x1 - 4 || t.y0 < rowY(M) || t.y1 > rowY(M) + BL.h) throw new Error('terminal-queue text must sit inside the last-level block');
  return B.length;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 72, 'The crossbar costs only', 32, ink, 'start', 'bold');
  s += text(40, 108, 'a constant factor', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Each input of a switch on its own already forces about', 15, ink);
  s += text(40, 173, 'ρ/(2(1−ρ)) waiting packets. The question since 2011 was', 15, ink);
  s += text(40, 194, 'whether competition for outputs makes the total grow', 15, ink);
  s += text(40, 215, 'faster. For evenly spread traffic the paper proves that a', 15, ink);
  s += text(40, 236, 'scheduler looking only at the queues keeps the mean', 15, ink);
  s += text(40, 257, 'backlog within a constant factor of nρ/(1−ρ).', 15, ink);
  s += text(40, 316, 'Existence and scaling only: the proof’s constant is about', 12, dim);
  s += text(40, 332, '10⁷–10⁸; MaxWeight and uneven traffic remain open.', 12, dim);
  s += text(40, 348, 'AI-assisted, not peer reviewed.', 12, dim);
  s += blocks();
  s += plot();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on how small the queues of a crossbar switch can be kept under evenly spread traffic. Headline: The crossbar costs only a constant factor. Text: each input of a switch on its own already forces about rho/(2(1 - rho)) waiting packets; the question since 2011 was whether competition for outputs makes the total grow faster; for evenly spread traffic the paper proves that a scheduler looking only at the queues keeps the mean backlog within a constant factor of n rho/(1 - rho). A note says that this is an existence and scaling result, that the proof\'s constant is about ten million to a hundred million, that MaxWeight and uneven traffic remain open, and that the work is AI-assisted and not peer reviewed. On the right, a diagram titled "nested blocks of doubling length (Figure 1)" shows four stacked rows of equal total length: "level 0" with eight short teal blocks at the bottom, "level 1" with four, "level 2" with two, and at the top "last level", one long pink block marked "leftovers → terminal queue". A bracket under the first short block reads "base block b0 ≈ 2^22/(1−ρ) slots", and an upward arrow at the right is labelled "longer blocks, fewer packets". Below, a small plot titled "MaxWeight, small n (illustration only)" shows simulated scaled backlog for n = 4, 8 and 16 (labelled in their colours) against 1/(1−ρ) from 2 to 20, three nearly flat coloured lines between about 0.65 and 0.95, above a dashed curve labelled "lower bound"; the vertical axis reads "backlog ÷ nρ/(1−ρ)", from 0 to 1.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">INPUT-QUEUED SWITCHES · SCHEDULING · HEAVY TRAFFIC</div>
  <svg viewBox="740 40 400 120" style="width:100%;height:200px" aria-label="Four stacked rows of blocks of doubling length, eight short teal blocks at the bottom up to one long pink block at the top."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${blocks(false)}</svg>
  <div class="eq">backlog of order nρ/(1−ρ) is achievable</div>
  <div class="note">uniform traffic · existence and scaling · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
