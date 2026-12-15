'use strict';
// Banner for one-vote-guidance-certificates (DOI 10.5281/zenodo.25213477).
// "This image helps the reader understand" that a network may be trained on the very records that later certify it,
// provided each record is consulted once, through one yes-or-no vote, and that the certified bound is the error on those
// records plus two small, known allowances; and that in the experiment every bound stayed above the true error.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js, tools/one-queue-first-art.js):
// headline, plain statement and caveat in the left column; on the right a labelled flow diagram, a labelled formula strip
// and a labelled small scatter plot. All text goes through text().
// Sources. The flow is the training rule of Section 2 and Theorem 1 (each guidance record answers one question with K = 2
// values, fixed before it is seen; the gradient pool is unrestricted; the final network is scored on the same records).
// The formula strip is Theorem 1 at n = 24,576, K = 2, delta = 0.05: adaptivity term 0.5*sqrt(1/n) = 0.0032 and total
// radius 0.01423 (results/theory_numbers.txt: [T1] leading K-term 0.00318944; [TAIL] x=2.996 radius=0.01423), so the
// confidence term is sqrt(log(20)/n) = 0.0110; check() recomputes all three. The scatter is the left panel of Figure 3 for
// the main direct-vote panel I (96 networks, direct/logs/fits.csv, rounded to 0.01 points): certified bound against exact
// error; check() asserts the means 11.32 and 8.86 (results/verify_results.txt: [direct I main] meanB%=11.3234
// risk%=8.86094), the largest bound 21.64 and that every point lies above the diagonal.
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

// ---- Theorem 1 at the experiment's size ----
const N = 24576, K = 2, DELTA = 0.05;
const ADAPT = 0.5 * Math.sqrt((K - 1) / N);          // 0.00318944
const CONF = Math.sqrt(Math.log(1 / DELTA) / N);     // 0.01105...
const RADIUS_TN = 0.01423;                           // theory_numbers.txt [TAIL] x=2.996 radius=0.01423

// ---- Figure 3, left panel, direct votes on panel I: [certified bound %, exact error %] per network ----
const PTS = [[12.41, 9.56], [10.41, 7.71], [10.99, 8.4], [9.32, 6.62], [9.95, 7.37], [8.79, 6.16], [9.56, 7.0], [7.91, 5.24], [12.77, 10.15], [21.64, 18.74], [11.58, 8.73], [14.12, 11.2],
  [11.82, 8.91], [10.53, 7.71], [10.18, 7.38], [9.24, 6.47], [10.85, 7.88], [9.3, 6.48], [10.28, 7.39], [7.95, 5.24], [13.19, 10.64], [20.17, 17.64], [11.77, 9.11], [15.12, 12.2],
  [11.5, 9.17], [9.86, 7.59], [9.95, 7.56], [8.67, 6.28], [9.36, 6.94], [8.42, 6.0], [9.95, 7.43], [7.68, 5.13], [11.84, 9.36], [20.48, 18.27], [11.92, 9.46], [14.32, 12.08],
  [11.48, 9.03], [10.18, 7.75], [9.71, 7.2], [8.68, 6.26], [9.46, 7.12], [8.29, 6.06], [9.47, 7.24], [7.48, 5.2], [13.08, 10.76], [21.43, 18.97], [11.11, 8.87], [14.79, 12.16],
  [12.87, 10.68], [10.25, 7.74], [10.7, 8.4], [8.78, 6.21], [10.63, 8.34], [9.02, 6.52], [10.09, 7.7], [7.37, 4.91], [11.96, 9.5], [21.32, 19.01], [11.92, 9.48], [14.08, 11.98],
  [12.39, 9.87], [9.94, 7.53], [10.25, 7.82], [9.38, 6.89], [9.68, 7.11], [9.29, 6.59], [9.49, 7.05], [8.02, 5.45], [12.74, 10.08], [21.34, 18.91], [11.61, 9.16], [14.16, 11.92],
  [11.16, 8.97], [9.62, 7.42], [9.4, 7.25], [8.56, 6.28], [9.43, 7.29], [8.34, 5.91], [9.02, 6.74], [7.42, 4.98], [11.17, 8.95], [19.59, 17.43], [10.87, 8.61], [13.0, 10.7],
  [11.86, 9.34], [9.8, 7.58], [9.98, 7.73], [8.4, 6.19], [10.33, 7.89], [8.48, 6.17], [9.91, 7.55], [7.4, 5.08], [11.48, 9.03], [20.03, 17.95], [11.12, 8.87], [14.42, 12.07]];

function check() {
  if (Math.abs(ADAPT - 0.00318944) > 5e-9) throw new Error('adaptivity term must be 0.00318944 (theory_numbers.txt [T1])');
  if (Math.abs(ADAPT + CONF - RADIUS_TN) > 5e-6) throw new Error('adaptivity + confidence must equal the [TAIL] radius 0.01423');
  if (ADAPT.toFixed(4) !== '0.0032' || CONF.toFixed(4) !== '0.0110') throw new Error('printed terms must be 0.0032 and 0.0110');
  if (PTS.length !== 96) throw new Error('96 networks on the main I panel');
  const mB = PTS.reduce((s, p) => s + p[0], 0) / 96, mR = PTS.reduce((s, p) => s + p[1], 0) / 96;
  if (Math.abs(mB - 11.3234) > 0.006 || Math.abs(mR - 8.86094) > 0.006) throw new Error(`means ${mB} ${mR}`);
  if (Math.max(...PTS.map((p) => p[0])) !== 21.64) throw new Error('largest bound 21.64');
  if (PTS.some(([b, r]) => !(b > r))) throw new Error('every bound must lie above its exact error');
  return true;
}

// ---- right side, top: the training rule ----
const FL = { y0: 58, recX: 690, recW: 54, recH: 13, recGap: 5, nRec: 6, trX: 872, trW: 112, trY: 84, trH: 50, netX: 1052, netW: 112 };
const recY = (i) => FL.y0 + 14 + i * (FL.recH + FL.recGap);
function flow() {
  let o = '';
  o += text(FL.recX - 6, FL.y0 - 16, 'one vote per record (Theorem 1)', 13, ink, 'start', 'bold');
  // stack of guidance records
  for (let i = 0; i < FL.nRec; i++) {
    o += `<rect x="${FL.recX}" y="${recY(i)}" width="${FL.recW}" height="${FL.recH}" rx="2" fill="${SKY}" fill-opacity="0.35" stroke="${SKY}" stroke-width="1.1"/>`;
  }
  const recBottom = recY(FL.nRec - 1) + FL.recH;
  o += text(FL.recX + FL.recW / 2, recBottom + 21, 'guidance records', 12, SKY, 'middle', 'bold');
  // one thin arrow from each record into training
  const tx = FL.trX, tyc = FL.trY + FL.trH / 2;
  for (let i = 0; i < FL.nRec; i++) {
    const y = recY(i) + FL.recH / 2, ey = tyc - 15 + (i * 30) / (FL.nRec - 1);
    o += `<path d="M${FL.recX + FL.recW + 2} ${f(y)}L${tx - 6} ${f(ey)}" stroke="${AMBER}" stroke-width="1.1" stroke-opacity="0.9"/>`;
    o += `<path d="M${tx - 1} ${f(ey)}l-6 -3v6z" fill="${AMBER}"/>`;
  }
  o += text((FL.recX + FL.recW + tx) / 2 + 14, FL.y0 - 1, 'one yes/no vote each,', 12, AMBER, 'middle', 'bold');
  o += text((FL.recX + FL.recW + tx) / 2 + 14, FL.y0 + 13, 'asked before it is seen', 12, AMBER, 'middle');
  // training box, fed also by an unrestricted gradient pool from below
  o += `<rect x="${tx}" y="${FL.trY}" width="${FL.trW}" height="${FL.trH}" rx="6" fill="${TEAL}" fill-opacity="0.55" stroke="${ink}" stroke-opacity="0.8" stroke-width="1.2"/>`;
  o += text(tx + FL.trW / 2, tyc + 5, 'training', 14, ink, 'middle', 'bold');
  const poolY = 172;
  o += `<path d="M${tx + FL.trW / 2} ${poolY - 14}V${FL.trY + FL.trH + 7}" stroke="${dim}" stroke-width="1.3"/><path d="M${tx + FL.trW / 2} ${FL.trY + FL.trH + 1}l-4 7h8z" fill="${dim}"/>`;
  o += text(tx + FL.trW / 2, poolY, 'gradient pool (no limit)', 12, dim, 'middle');
  // trained network
  const nx = FL.netX;
  o += `<path d="M${tx + FL.trW + 2} ${tyc}H${nx - 7}" stroke="${ink}" stroke-width="1.4"/><path d="M${nx - 1} ${tyc}l-7 -4v8z" fill="${ink}"/>`;
  o += `<rect x="${nx}" y="${FL.trY}" width="${FL.netW}" height="${FL.trH}" rx="6" fill="${MINT}" fill-opacity="0.3" stroke="${MINT}" stroke-width="1.3"/>`;
  o += text(nx + FL.netW / 2, tyc - 3, 'trained', 13, ink, 'middle', 'bold');
  o += text(nx + FL.netW / 2, tyc + 13, 'network', 13, ink, 'middle', 'bold');
  // scored on the same records
  const ry = recBottom + 17, ex = FL.recX + FL.recW / 2 + 66;
  o += `<path d="M${nx + FL.netW / 2} ${FL.trY + FL.trH + 2}V${ry}H${ex + 7}" fill="none" stroke="${MINT}" stroke-width="1.4" stroke-dasharray="5 3"/>`;
  o += `<path d="M${ex} ${ry}l7 -4v8z" fill="${MINT}"/>`;
  o += text(940, ry + 19, 'its mistakes on the same records = guidance error', 12, MINT, 'middle', 'bold');
  return o;
}

// ---- right side, bottom left: Theorem 1 as a formula strip ----
const FX = 672, FY = 252;
function formula() {
  let o = '';
  o += text(FX, FY, 'true error ≤ guidance error', 15, ink, 'start', 'bold');
  o += text(FX + 12, FY + 26, '+ ' + ADAPT.toFixed(4), 15, AMBER, 'start', 'bold');
  o += text(FX + 92, FY + 26, 'adaptivity (one vote each)', 12, AMBER, 'start');
  o += text(FX + 12, FY + 50, '+ ' + CONF.toFixed(4), 15, SKY, 'start', 'bold');
  o += text(FX + 92, FY + 50, 'confidence (95%)', 12, SKY, 'start');
  o += text(FX, FY + 78, 'n = 24,576 records, K = 2 answers', 12, dim, 'start');
  o += text(FX, FY + 94, 'Theorem 1, any data distribution', 12, dim, 'start');
  return o;
}

// ---- right side, bottom right: bound against exact error (Figure 3, left; main panel I) ----
const PL = { x0: 1000, x1: 1150, y0: 244, y1: 344, max: 25 };
const PX = (v) => PL.x0 + (v / PL.max) * (PL.x1 - PL.x0), PY = (v) => PL.y1 - (v / PL.max) * (PL.y1 - PL.y0);
function scatter() {
  let o = '';
  o += `<path d="M${PL.x0} ${PL.y0 - 4}V${PL.y1}H${PL.x1 + 4}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.3"/>`;
  o += `<path d="M${PL.x0} ${PL.y1}L${f(PX(PL.max))} ${f(PY(PL.max))}" stroke="${ink}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  for (const [b, r] of PTS) o += `<circle cx="${f(PX(r))}" cy="${f(PY(b))}" r="2.2" fill="${MINT}" fill-opacity="0.85"/>`;
  o += text((PL.x0 + PL.x1) / 2 - 8, PL.y0 - 16, '96 networks: every bound held', 12.5, ink, 'middle', 'bold');
  o += text(PL.x0 - 5, PY(0) + 4, '0', 11, dim, 'end');
  o += text(PL.x0 - 5, PY(25) + 4, '25%', 11, dim, 'end');
  o += text(PX(25), PL.y1 + 15, '25%', 11, dim, 'middle');
  o += text((PL.x0 + PL.x1) / 2, PL.y1 + 30, 'true error', 12, dim, 'middle');
  o += text(PL.x0 - 32, (PL.y0 + PL.y1) / 2 + 6, 'certified bound', 11.5, dim, 'middle', 'normal', -90);
  o += text(PX(14), PY(8.5), 'bound =', 11, dim, 'start');
  o += text(PX(14), PY(8.5) + 13, 'error', 11, dim, 'start');
  return o;
}

// ---- label geometry: inside the canvas, clear of each other, left column clear of the diagram ----
const LEFT_EDGE = 655;   // the diagram starts to the right of this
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
    if (a.x0 < c.x1 && c.x0 < a.x1 && a.y0 < c.y1 && c.y0 < a.y1) throw new Error(`labels overlap: "${B[i].L.s}" and "${B[k].L.s}"`);
  }
  // labels stay off the plotted area, the record stack and the boxes, except the labels written inside the boxes
  const INBOX = new Set(['training', 'trained', 'network']);
  const DIAG = new Set(['bound =', 'error']);
  const areas = [['plot', { x0: PL.x0 + 1, x1: PL.x1, y0: PL.y0 - 4, y1: PL.y1 - 1 }],
    ['records', { x0: FL.recX, x1: FL.recX + FL.recW, y0: recY(0), y1: recY(FL.nRec - 1) + FL.recH }],
    ['training box', { x0: FL.trX, x1: FL.trX + FL.trW, y0: FL.trY, y1: FL.trY + FL.trH }],
    ['network box', { x0: FL.netX, x1: FL.netX + FL.netW, y0: FL.trY, y1: FL.trY + FL.trH }]];
  for (const { L, b } of B) {
    for (const [name, A] of areas) {
      const hit = b.x0 < A.x1 && A.x0 < b.x1 && b.y0 < A.y1 && A.y0 < b.y1;
      if (name === 'plot' && DIAG.has(L.s)) continue;
      if (INBOX.has(L.s)) {
        if (name.endsWith('box') && hit && !(b.x0 >= A.x0 + 3 && b.x1 <= A.x1 - 3 && b.y0 >= A.y0 && b.y1 <= A.y1)) throw new Error(`"${L.s}" must sit inside its box`);
        continue;
      }
      if (hit) throw new Error(`label "${L.s}" overlaps the ${name}`);
    }
  }
  // the two labels of the dashed line sit inside the plot below it (the region bound < error, which no network reaches),
  // clear of every point
  for (const { L, b } of B) {
    if (!DIAG.has(L.s)) continue;
    const lineY = (x) => PL.y1 - ((x - PL.x0) * (PL.y1 - PL.y0)) / (PL.x1 - PL.x0);   // the diagonal bound = error
    if (!(b.y0 > lineY(b.x0) + 2 && b.x1 < PL.x1 && b.y1 < PL.y1)) throw new Error(`"${L.s}" must sit below the diagonal inside the plot`);
    for (const [bb, r] of PTS) { const x = PX(r), y = PY(bb); if (x > b.x0 - 3 && x < b.x1 + 3 && y > b.y0 - 3 && y < b.y1 + 3) throw new Error(`"${L.s}" covers a point`); }
  }
  return B.length;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 72, 'Train on the records', 32, ink, 'start', 'bold');
  s += text(40, 108, 'that grade the model', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Each guidance record may be consulted once during', 15, ink);
  s += text(40, 173, 'training, through one yes-or-no vote. The network’s error', 15, ink);
  s += text(40, 194, 'on those same records, plus a small known allowance, is', 15, ink);
  s += text(40, 215, 'then a guaranteed upper bound on its true error, for any', 15, ink);
  s += text(40, 236, 'data distribution. Across 768 networks on handwritten', 15, ink);
  s += text(40, 257, 'digits every bound held: about 11% against a true 9%.', 15, ink);
  s += text(40, 316, 'An untouched holdout gave slightly tighter bounds in the', 12, dim);
  s += text(40, 332, 'matched comparison; ordinary full-gradient training is not', 12, dim);
  s += text(40, 348, 'covered. AI-assisted, not peer reviewed.', 12, dim);
  s += flow();
  s += formula();
  s += scatter();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on certifying a neural network\'s error with records that were also used in training. Headline: Train on the records that grade the model. Text: each guidance record may be consulted once during training, through one yes-or-no vote; the network\'s error on those same records, plus a small known allowance, is then a guaranteed upper bound on its true error, for any data distribution; across 768 networks on handwritten digits every bound held, about 11% against a true 9%. A note says that an untouched holdout gave slightly tighter bounds in the matched comparison, that ordinary full-gradient training is not covered, and that the work is AI-assisted and not peer reviewed. On the right, a diagram titled "one vote per record (Theorem 1)": a stack of six blue boxes labelled "guidance records" sends six thin amber arrows, labelled "one yes/no vote each, asked before it is seen", into a teal box labelled "training", which is also fed from below by a "gradient pool (no limit)"; an arrow leads to a green box "trained network", and a dashed green line returns from it to the records, labelled "its mistakes on the same records = guidance error". Below left, a formula strip: "true error ≤ guidance error + 0.0032 adaptivity (one vote each) + 0.0110 confidence (95%)", with "n = 24,576 records, K = 2 answers" and "Theorem 1, any data distribution". Below right, a small scatter plot titled "96 networks: every bound held": certified bound against true error, both from 0 to 25%, with all 96 green points above the dashed line marked "bound = error".';

const thumbnailHero = () => {
  check();
  LABELS.length = 0;
  const svg = flow();
  LABELS.length = 0;
  return `<div class="eq-label">LEARNING THEORY · GENERALISATION BOUNDS · NEURAL NETWORKS</div>
  <svg viewBox="670 30 510 190" style="width:100%;height:200px" aria-label="Six guidance records each send one yes-or-no vote into training; the trained network is scored on the same records."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${svg}</svg>
  <div class="eq">true error ≤ guidance error + 0.0032 + 0.0110</div>
  <div class="note">n = 24,576 votes · 95% confidence · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
