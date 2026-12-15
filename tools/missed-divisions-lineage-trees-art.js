'use strict';
// Banner for missed-divisions-lineage-trees (DOI 10.5281/zenodo.25244160).
// "This image helps the reader understand" that when one daughter branch ends or becomes unreadable, the division that
// started it disappears from the reconstructed family tree, and two cell cycles look like one long one.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right two labelled family trees. All text goes through text().
// Source: Figure 1 of the paper (code/figures.py, hidden_division): first division 36 hours before the end, a second
// at 12 hours on the left-hand branch, the hidden division at 24.5 hours, its lost branch stopping at 11 hours.
// Proposition 6: an ended lineage and one that permanently loses its readout leave the same trees (rates unrestricted).
// Numbers in the statement: results/benchmark.json (106 colonies; 0.139 against 0.098, a ratio of 1.42).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#9cc8e8', MINT = '#9fe0c3';
const colors = [MINT, SKY, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- Figure 1 of the paper: horizontal positions and hours before the end ----
const FIG = { stem: 44, top: 36, hidden: 24.5, first: 12, stop: 11, xA: 0, xB: 1, xAB: 0.5, xRoot: 1.5, xHid: 2.6, xC: 2.1, xLost: 3.2 };
const FITS = { ignored: 0.139, films: 0.098, colonies: 106 };   // results/benchmark.json
function check() {
  const g = FIG;
  if (!(g.stem > g.top && g.top > g.hidden && g.hidden > g.first && g.first > g.stop && g.stop > 0)) throw new Error('order of events');
  if (g.top !== 36 || g.hidden !== 24.5 || g.first !== 12 || g.stop !== 11) throw new Error('times differ from Figure 1');
  if (Math.abs((g.xC + g.xLost) / 2 - 2.65) > 1e-9 || (g.xA + g.xB) / 2 !== g.xAB) throw new Error('layout differs from Figure 1');
  const pct = 100 * (FITS.ignored / FITS.films - 1);
  if (!(pct > 37.5 && pct < 42.5)) throw new Error('about 40% more often: ' + pct);
  if (FITS.colonies !== 106) throw new Error('colonies');
  return 'ok';
}

// ---- geometry ----
const f = (v) => v.toFixed(1);
const Y = (h) => 334 - h * (252 / 44);
const LEFT = { x0: 640, k: 64 }, RIGHT = { x0: 930, k: 64 };
const X = (P, u) => P.x0 + u * P.k;
const ln = (P, u1, h1, u2, h2, c = ink, w = 4) => `<line x1="${f(X(P, u1))}" y1="${f(Y(h1))}" x2="${f(X(P, u2))}" y2="${f(Y(h2))}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot = (P, u) => `<circle cx="${f(X(P, u))}" cy="${f(Y(0))}" r="7.5" fill="${MINT}"/>`;
function common(P, right) {
  const g = FIG;
  return ln(P, g.xRoot, g.stem, g.xRoot, g.top) + ln(P, g.xAB, g.top, right, g.top) + ln(P, g.xAB, g.top, g.xAB, g.first)
    + ln(P, g.xA, g.first, g.xB, g.first) + ln(P, g.xA, g.first, g.xA, 0) + ln(P, g.xB, g.first, g.xB, 0);
}
function happened(P) {
  const g = FIG, cx = X(P, g.xLost), cy = Y(g.stop);
  return common(P, g.xHid) + ln(P, g.xHid, g.top, g.xHid, g.hidden) + ln(P, g.xC, g.hidden, g.xLost, g.hidden, SKY)
    + ln(P, g.xC, g.hidden, g.xC, 0) + ln(P, g.xLost, g.hidden, g.xLost, g.stop, AMBER)
    + `<circle cx="${f(X(P, g.xHid))}" cy="${f(Y(g.hidden))}" r="6" fill="${SKY}"/>`
    + `<path d="M${f(cx - 8)} ${f(cy - 8)}L${f(cx + 8)} ${f(cy + 8)}M${f(cx - 8)} ${f(cy + 8)}L${f(cx + 8)} ${f(cy - 8)}" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/>`
    + dot(P, g.xA) + dot(P, g.xB) + dot(P, g.xC);
}
function recorded(P) {
  const g = FIG;
  return common(P, g.xC) + ln(P, g.xC, g.top, g.xC, 0, SKY, 5) + dot(P, g.xA) + dot(P, g.xB) + dot(P, g.xC);
}
const trees = () => happened(LEFT) + recorded(RIGHT)
  + `<line x1="896" y1="60" x2="896" y2="340" stroke="${dim}" stroke-width="1" stroke-dasharray="2 5"/>`;

// generous Arial widths, as in the house modules: bold about 0.6 em per character, regular about 0.53 em
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 590;   // the left column must end before this x
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    if (L.x < LEFT_EDGE && b.x1 > LEFT_EDGE) throw new Error('left-column text "' + L.s + '" crosses into the diagram');
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, c = boxes[j].b;
    if (a.x0 < c.x1 && c.x0 < a.x1 && a.y0 < c.y1 && c.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" and "${boxes[j].L.s}"`);
  }
  return boxes.length;
}

function diagram() {
  const g = FIG;
  let o = trees();
  o += text(742, 46, 'What happened', 18, ink, 'middle', 'bold');
  o += text(1040, 46, 'What the tree shows', 18, ink, 'middle', 'bold');
  o += text(X(LEFT, g.xHid) + 10, Y(31.5), 'division', 15, SKY);
  o += text(X(LEFT, g.xHid) + 10, Y(31.5) + 17, 'here', 15, SKY);
  o += text(X(LEFT, g.xLost), Y(g.stop) + 28, 'ends, or', 15, AMBER, 'middle');
  o += text(X(LEFT, g.xLost), Y(g.stop) + 45, 'is unread', 15, AMBER, 'middle');
  o += text(X(RIGHT, g.xC) + 12, Y(22), 'no division', 15, SKY);
  o += text(X(RIGHT, g.xC) + 12, Y(22) + 17, 'recorded', 15, SKY);
  o += text(X(LEFT, 1.05), 364, 'cells read at the end', 15, MINT, 'middle');
  o += text(X(RIGHT, 1.05), 364, 'the same cells', 15, MINT, 'middle');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'Did the branch end,', 30, ink, 'start', 'bold');
  s += text(40, 110, 'or become unreadable?', 30, ink, 'start', 'bold');
  const body = ['A family tree of cells is rebuilt from the cells that could be', 'read at the end. When a branch is missing, the division that', 'started it vanishes too.',
    'In 106 filmed colonies, cells that were not read came in', 'families. Treating them as random misses made lineages', 'seem to end about 40% more often than the films show.'];
  body.forEach((t, i) => { s += text(40, 150 + 23 * i + (i > 2 ? 8 : 0), t, 16.5, ink); });
  s += text(40, 322, 'One cell type and one recording system; correct trees assumed.', 13, dim);
  s += text(40, 340, 'An ended branch is not always a dead cell.', 13, dim);
  s += text(40, 358, 'AI-assisted, internally checked, not peer reviewed.', 13, dim);
  return s + diagram();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on what a cell family tree can show. Headline: Did the branch end, or become unreadable? Text: a family tree of cells is rebuilt from the cells that could be read at the end; when a branch is missing, the division that started it vanishes too. In 106 filmed colonies, cells that were not read came in families, and treating them as random misses made lineages seem to end about 40% more often than the films show. A note says: one cell type and one recording system, correct trees assumed; an ended branch is not always a dead cell; AI-assisted, internally checked, not peer reviewed. On the right are two family trees, following Figure 1 of the paper. The first, "What happened", has a division marked "division here", after which one daughter branch reaches the end and the other stops at a cross marked "ends, or is unread". The second, "What the tree shows", has the same three cells at the bottom, but one long unbroken line where that division was, marked "no division recorded".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">CELL FAMILY TREES · HIDDEN DIVISIONS · MISSING BRANCHES</div>
  <svg viewBox="620 70 470 280" style="width:100%;height:200px" aria-label="Two family trees side by side. In the first, a branch splits and one side stops at a cross. In the second, the same branch is one unbroken line."><rect x="620" y="70" width="470" height="280" fill="${GROUND}"/>${trees()}</svg>
  <div class="eq">a missing branch hides a division</div>
  <div class="note">one cell type, one recorder · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: { FIG, FITS } };
