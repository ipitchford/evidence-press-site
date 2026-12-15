'use strict';
// Banner for prophet-secretary-upper-bound (DOI 10.5281/zenodo.25213527).
// "This image helps the reader understand" where the new upper bound C < 0.722637 sits among the known bounds on the
// prophet secretary constant C: lower bounds come from algorithms, upper bounds from hard instances, and the open gap
// between them narrows from above; for the one-sure-offer family the worst case C_P is pinned between 0.72263 and
// 0.722637, a statement about that family only.
// Layout: house layout of the banners (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain
// statement and caveat in the left column; on the right a labelled diagram. All text goes through text().
// Sources. Figure 1 of the paper (evidence/diagnostics/figures.py, lists lo and up, and the marker at 0.722637):
// lower bounds 1 - 1/e, 0.688 (refereed) and 0.7005 (preprint); upper bounds 0.75, 0.732, 0.7254, 0.72349 (printed
// 0.7235) and 0.722637 (Theorem 1); Theorem 2 gives 0.72263 <= C_P < 0.722637. check() asserts the values, their order,
// the certified quotient 0.7226367132 of evidence/upper.log below 0.722637, and the printed roundings; checkLabels()
// keeps every label on the canvas, clear of the left column and of every other label.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#9cc9f2';
const colors = [SKY, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  const esc = String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');  // escape < in SVG text
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc}</text>`;
};
const f = (v) => v.toFixed(1);

// ---- Figure 1 of the paper (evidence/diagnostics/figures.py) ----
const LOWER = [  // algorithms: every instance gets at least this share
  { v: 1 - Math.exp(-1), label: '1 − 1/e' },
  { v: 0.688, label: '0.688' },
  { v: 0.7005, label: '0.7005', note: 'preprint' },
];
const UPPER = [  // hard instances: no policy can be sure of more
  { v: 0.75, label: '0.75', top: true },
  { v: 0.732, label: '0.732', top: true },
  { v: 0.7254, label: '0.7254', note: '2023' },
  { v: 0.72349, label: '0.7235', note: 'previous bound' },
];
const NEW = 0.722637;            // Theorem 1: C < 0.722637
const QUOT = 0.7226367132;       // certified quotient, evidence/upper.log line 1
const CP_LO = 0.72263;           // Theorem 2: 0.72263 <= C_P < 0.722637

function check() {
  const lo = LOWER.map((p) => p.v), up = UPPER.map((p) => p.v);
  const fig = { lo: [0.6321, 0.669, 0.6724, 0.688, 0.7005], up: [0.75, 0.732, 0.7254, 0.72349] };  // figures.py
  if (Math.abs(lo[0] - fig.lo[0]) > 5e-5 || lo[1] !== fig.lo[3] || lo[2] !== fig.lo[4]) throw new Error('lower bounds differ from Figure 1');
  if (up.join() !== fig.up.join()) throw new Error('upper bounds differ from Figure 1');
  if (!(QUOT < NEW && NEW < Math.min(...up) && Math.max(...lo) < CP_LO && CP_LO < NEW)) throw new Error('order of the bounds');
  if ((100 * NEW).toFixed(4) !== '72.2637' || (100 * CP_LO).toFixed(3) !== '72.263') throw new Error('printed percentages');
  if (UPPER[3].v.toFixed(4) !== '0.7235' || (UPPER[3].v - NEW).toFixed(5) !== '0.00085') throw new Error('previous bound and improvement');
  return true;
}

// ---- geometry: a full strip 0.63..0.76 and a close-up 0.7222..0.7258 ----
const T = { x0: 640, x1: 1160, y: 126, lo: 0.63, hi: 0.76 };
const Z = { x0: 650, x1: 1150, y: 268, lo: 0.7222, hi: 0.7258, fx0: 628, fx1: 1172, fy0: 176, fy1: 336 };
const TX = (v) => T.x0 + ((T.x1 - T.x0) * (v - T.lo)) / (T.hi - T.lo);
const ZX = (v) => Z.x0 + ((Z.x1 - Z.x0) * (v - Z.lo)) / (Z.hi - Z.lo);

const LEFT = [
  { x: 40, y: 70, s: 'Random order caps every rule', size: 30, weight: 'bold' },
  { x: 40, y: 106, s: 'below 72.2637% of the best', size: 30, weight: 'bold' },
  { x: 40, y: 148, s: 'Offers arrive one at a time in random order and must', size: 15 },
  { x: 40, y: 169, s: 'be taken or refused on the spot. One sure offer plus', size: 15 },
  { x: 40, y: 190, s: '250,000 long-shot offers holds every policy below', size: 15 },
  { x: 40, y: 211, s: '72.2637% of the expected best offer. For markets of', size: 15 },
  { x: 40, y: 232, s: 'that shape the exact worst case lies between 72.263%', size: 15 },
  { x: 40, y: 253, s: 'and 72.2637%.', size: 15 },
  { x: 40, y: 312, s: 'Computer-assisted, internally checked, not peer', size: 12, color: dim },
  { x: 40, y: 328, s: 'reviewed. The general constant is still open; the', size: 12, color: dim },
  { x: 40, y: 344, s: '72.263% floor holds for that family only.', size: 12, color: dim },
];
function rightLabels() {
  const L = [];
  // legend
  L.push({ x: T.x0 + 12, y: 52, s: 'lower bounds (algorithms)', size: 12, color: SKY, key: 'circle' });
  L.push({ x: T.x0 + 192, y: 52, s: 'upper bounds (hard instances)', size: 12, color: ROSE, key: 'square' });
  L.push({ x: T.x0 + 396, y: 52, s: 'this paper', size: 12, color: AMBER, weight: 'bold', key: 'diamond' });
  // full strip: values above the line, ticks below
  for (const p of LOWER.concat(UPPER.filter((u) => u.top))) {
    const col = LOWER.includes(p) ? SKY : ROSE;
    L.push({ x: TX(p.v), y: T.y - 13, s: p.label, size: 12, color: col, anchor: 'middle' });
    if (p.note) L.push({ x: TX(p.v), y: T.y - 28, s: p.note, size: 11, color: dim, anchor: 'middle' });
  }
  for (let k = 0; k <= 6; k++) { const v = 0.64 + 0.02 * k; L.push({ x: TX(v), y: T.y + 17, s: v.toFixed(2), size: 11, color: dim, anchor: 'middle', axis: true }); }
  L.push({ x: (TX(0.7005) + TX(NEW)) / 2 - 8, y: T.y + 17, s: 'open gap', size: 11, color: AMBER, anchor: 'middle' });
  // close-up
  L.push({ x: Z.fx0 + 10, y: Z.fy0 + 17, s: 'close-up of 0.7222 to 0.7258 (dashed box above)', size: 12, color: dim });
  L.push({ x: ZX(NEW), y: Z.y - 32, s: 'this paper', size: 12, color: AMBER, anchor: 'middle' });
  L.push({ x: ZX(NEW), y: Z.y - 15, s: 'C < 0.722637', size: 14, color: AMBER, anchor: 'middle', weight: 'bold' });
  for (const p of UPPER.filter((u) => !u.top)) {
    L.push({ x: ZX(p.v), y: Z.y - 32, s: p.note, size: 12, color: dim, anchor: 'middle' });
    L.push({ x: ZX(p.v), y: Z.y - 15, s: p.label, size: 14, color: ROSE, anchor: 'middle', weight: 'bold' });
  }
  for (const v of [0.7225, 0.7235, 0.7245, 0.7255]) L.push({ x: ZX(v), y: Z.y + 18, s: v.toFixed(4), size: 11, color: dim, anchor: 'middle', axis: true });
  L.push({ x: ZX(CP_LO) - 4, y: Z.y + 42, s: 'one-sure-offer family: worst case between 0.72263 and 0.722637', size: 12, color: AMBER });
  L.push({ x: (T.x0 + T.x1) / 2, y: 366, s: 'share of the expected best offer that the best policy can be sure of', size: 12.5, color: dim, anchor: 'middle', axis: true });
  return L;
}

// Generous Arial box of a label: bold about 0.6 em per character, regular about 0.53 em; height 0.75 em above the
// baseline and 0.25 em below. Legend labels carry a 14 px key to their left.
function box(t) {
  const w = t.s.length * t.size * (t.weight === 'bold' ? 0.6 : 0.53);
  const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
  return { x0: x0 - (t.key ? 14 : 0), x1: x0 + w, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
}
const overlap = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
function checkLabels() {
  const R = rightLabels(), all = LEFT.concat(R), boxes = all.map(box);
  boxes.forEach((b, i) => {
    if (b.x0 < 4 || b.x1 > W - 4 || b.y0 < 4 || b.y1 > H - 4) throw new Error('label "' + all[i].s + '" leaves the image');
  });
  const leftEdge = Math.max(...LEFT.map((t) => box(t).x1));
  R.forEach((t) => { if (box(t).x0 < leftEdge + 30) throw new Error('label "' + t.s + '" runs into the left column'); });
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    if (overlap(boxes[i], boxes[j])) throw new Error('labels "' + all[i].s + '" and "' + all[j].s + '" overlap');
  }
  // close-up labels stay inside the close-up frame; strip labels stay above it
  R.forEach((t) => {
    const b = box(t), inZoom = t.y > Z.fy0 && t.y < Z.fy1;
    if (inZoom && (b.x0 < Z.fx0 + 2 || b.x1 > Z.fx1 - 2 || b.y0 < Z.fy0 + 2 || b.y1 > Z.fy1 - 2)) throw new Error('label "' + t.s + '" crosses the close-up frame');
    if (!inZoom && t.y < Z.fy0 && b.y1 > Z.fy0 - 2) throw new Error('label "' + t.s + '" touches the close-up frame');
  });
  return true;
}

const circle = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="${GROUND}" stroke-width="1.5"/>`;
const square = (x, y, r, c) => `<rect x="${f(x - r)}" y="${f(y - r)}" width="${2 * r}" height="${2 * r}" fill="${c}" stroke="${GROUND}" stroke-width="1.5"/>`;
const diamond = (x, y, r, c) => `<path d="M${f(x)} ${f(y - r)}L${f(x + r)} ${f(y)}L${f(x)} ${f(y + r)}L${f(x - r)} ${f(y)}Z" fill="${c}" stroke="${GROUND}" stroke-width="1.5"/>`;

function diagram() {
  let o = '';
  // full strip
  o += `<rect x="${f(TX(0.7005))}" y="${T.y - 6}" width="${f(TX(NEW) - TX(0.7005))}" height="12" fill="${AMBER}" fill-opacity="0.28"/>`;
  o += `<line x1="${T.x0}" y1="${T.y}" x2="${T.x1}" y2="${T.y}" stroke="${dim}" stroke-width="1.4"/>`;
  for (let k = 0; k <= 6; k++) { const x = TX(0.64 + 0.02 * k); o += `<line x1="${f(x)}" y1="${T.y}" x2="${f(x)}" y2="${T.y + 5}" stroke="${dim}" stroke-width="1"/>`; }
  for (const p of LOWER) o += circle(TX(p.v), T.y, 5.5, SKY);
  for (const p of UPPER) o += square(TX(p.v), T.y, 4.5, ROSE);
  o += diamond(TX(NEW), T.y, 7, AMBER);
  o += `<rect x="${f(TX(Z.lo))}" y="${T.y - 11}" width="${f(TX(Z.hi) - TX(Z.lo))}" height="22" fill="none" stroke="${dim}" stroke-width="1" stroke-dasharray="3 3"/>`;
  // close-up
  o += `<rect x="${Z.fx0}" y="${Z.fy0}" width="${Z.fx1 - Z.fx0}" height="${Z.fy1 - Z.fy0}" rx="6" fill="#ffffff" fill-opacity="0.03" stroke="${dim}" stroke-width="1" stroke-dasharray="3 3"/>`;
  o += `<line x1="${Z.x0}" y1="${Z.y}" x2="${Z.x1}" y2="${Z.y}" stroke="${dim}" stroke-width="1.4"/>`;
  for (const v of [0.7225, 0.7235, 0.7245, 0.7255]) o += `<line x1="${f(ZX(v))}" y1="${Z.y}" x2="${f(ZX(v))}" y2="${Z.y + 5}" stroke="${dim}" stroke-width="1"/>`;
  o += `<rect x="${f(ZX(Z.lo))}" y="${Z.y - 5}" width="${f(ZX(NEW) - ZX(Z.lo))}" height="10" fill="${AMBER}" fill-opacity="0.28"/>`;
  o += `<rect x="${f(ZX(CP_LO) - 1)}" y="${Z.y + 4}" width="${f(Math.max(2, ZX(NEW) - ZX(CP_LO) + 2))}" height="20" fill="${AMBER}"/>`;
  for (const p of UPPER.filter((u) => !u.top)) o += square(ZX(p.v), Z.y, 6, ROSE);
  o += diamond(ZX(NEW), Z.y, 9, AMBER);
  // legend keys and labels
  for (const t of rightLabels()) {
    if (t.key === 'circle') o += circle(t.x - 8, t.y - 4, 5, SKY);
    if (t.key === 'square') o += square(t.x - 8, t.y - 4, 4.5, ROSE);
    if (t.key === 'diamond') o += diamond(t.x - 8, t.y - 4, 6.5, AMBER);
    o += text(f(t.x), f(t.y), t.s, t.size, t.color || ink, t.anchor || 'start', t.weight || 'normal');
  }
  return o;
}

const draw = () => {
  check();
  checkLabels();
  let s = '';
  for (const t of LEFT) s += text(t.x, t.y, t.s, t.size, t.color || ink, 'start', t.weight || 'normal');
  s += diagram();
  return s;
};

const description = 'Banner for a paper on the prophet secretary constant, the share of the expected best offer that the best policy can be sure of when offers arrive one at a time in random order. Headline: Random order caps every rule below 72.2637% of the best. Text: offers arrive one at a time in random order and must be taken or refused on the spot; one sure offer plus 250,000 long-shot offers holds every policy below 72.2637% of the expected best offer; for markets of that shape the exact worst case lies between 72.263% and 72.2637%. A note says the work is computer-assisted, internally checked and not peer reviewed, that the general constant is still open, and that the 72.263% floor holds for that family only. On the right, a number line from 0.63 to 0.76 redraws Figure 1 of the paper: sky-blue circles mark lower bounds from algorithms (1 − 1/e, 0.688 and 0.7005 from a preprint), rose squares mark upper bounds from hard instances (0.75, 0.732 and, close together, 0.7254 and 0.7235), an amber diamond marks the new upper bound 0.722637, and an amber band marks the open gap between 0.7005 and 0.722637. A dashed box around 0.7222 to 0.7258 is enlarged below: the amber diamond C < 0.722637 sits left of the previous bound 0.7235 and of 0.7254, and a short amber bar under it marks the one-sure-offer family, whose worst case lies between 0.72263 and 0.722637.';

const thumbnailHero = () => {
  check();
  let o = `<rect x="${f(TX(0.7005))}" y="${T.y - 7}" width="${f(TX(NEW) - TX(0.7005))}" height="14" fill="${AMBER}" fill-opacity="0.3"/>`;
  o += `<line x1="${T.x0}" y1="${T.y}" x2="${T.x1}" y2="${T.y}" stroke="${dim}" stroke-width="2"/>`;
  for (const p of LOWER) o += circle(TX(p.v), T.y, 7, SKY);
  for (const p of UPPER) o += square(TX(p.v), T.y, 6, ROSE);
  o += diamond(TX(NEW), T.y, 9, AMBER);
  o += `<line x1="${Z.x0}" y1="${Z.y}" x2="${Z.x1}" y2="${Z.y}" stroke="${dim}" stroke-width="2"/>`;
  for (const p of UPPER.filter((u) => !u.top)) o += square(ZX(p.v), Z.y, 8, ROSE);
  o += diamond(ZX(NEW), Z.y, 12, AMBER);
  return `<div class="eq-label">PROPHET SECRETARY · RANDOM ORDER · UPPER BOUND</div>
  <svg viewBox="620 60 560 290" style="width:100%;height:200px" aria-label="Two number lines: on the upper one, blue circles for lower bounds and rose squares for upper bounds on the prophet secretary constant, with an amber diamond for the new upper bound and an amber band for the open gap; the lower line enlarges the cluster where the amber diamond sits left of the previous rose squares."><rect x="620" y="60" width="560" height="290" fill="${GROUND}"/>${o}</svg>
  <div class="eq">C &lt; 0.722637</div>
  <div class="note">computer-assisted · internally checked · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
