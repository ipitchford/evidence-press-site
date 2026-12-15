'use strict';
// Banner for protolunar-wind-sodium-energy-budget (DOI 10.5281/zenodo.25244829).
// "This image helps the reader understand" that hydrogen-rich gas without sodium has energy to spare, and that each extra
// share of sodium lowers the energy available until it falls below what is needed to leave Earth.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled bar chart. All text goes through text().
// Sources: results/wind.json (sodium_free, states[].available.nine, need), launch at 2 Earth radii, 3000 K, nine gases:
// the paper's Section 3, Table 3 and Figure 1.
const GROUND = '#111b2b', ink = '#f3f1ea', dim = '#c3cad6';
const GOLD = '#f2cf7a', CORAL = '#f09a7e', SKY = '#8fd0e8';
const colors = [SKY, CORAL, GOLD];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- data, copied from results/wind.json by the stage-A build script: [sodium %, energy available in MJ/kg] ----
const NEED = 15.209;
const GROUPS = [{"name": "higher oxygen level", "bars": [[0, 25.307], [10, 16.999], [15, 14.745]]}, {"name": "lower oxygen level", "bars": [[0, 31.897], [20, 14.187], [25, 12.644]]}];

function check() {
  if (NEED.toFixed(2) !== '15.21') throw new Error('need');
  const flat = GROUPS.map((g) => g.bars.map(([p, e]) => `${p}:${e.toFixed(1)}`).join(' ')).join(' | ');
  if (flat !== '0:25.3 10:17.0 15:14.7 | 0:31.9 20:14.2 25:12.6') throw new Error('bars: ' + flat);
  for (const g of GROUPS) for (let i = 1; i < g.bars.length; i++) if (!(g.bars[i][1] < g.bars[i - 1][1])) throw new Error('bars must fall with sodium');
  return 3;
}

// ---- chart geometry (right side) ----
const C = { x0: 650, x1: 1170, y0: 92, y1: 306, top: 34 };
const BW = 58, GAP = 18;
const f = (v) => v.toFixed(1);
const Y = (v) => C.y1 - (v / C.top) * (C.y1 - C.y0);
const X0 = [676, 936];
const bx = (g, i) => X0[g] + i * (BW + GAP);
const bars = () => GROUPS.map((g, gi) => g.bars.map(([, e], i) => `<rect x="${bx(gi, i)}" y="${f(Y(e))}" width="${BW}" height="${f(C.y1 - Y(e))}" fill="${e > NEED ? SKY : CORAL}"/>`).join('')).join('');
const needLine = () => `<line x1="${C.x0}" y1="${f(Y(NEED))}" x2="${C.x1}" y2="${f(Y(NEED))}" stroke="${GROUND}" stroke-width="7"/><line x1="${C.x0}" y1="${f(Y(NEED))}" x2="${C.x1}" y2="${f(Y(NEED))}" stroke="${GOLD}" stroke-width="3.5"/>`;
const base = () => `<line x1="${C.x0}" y1="${C.y1}" x2="${C.x1}" y2="${C.y1}" stroke="${dim}" stroke-width="1.4"/>`;

// generous Arial widths, as in the house modules: bold about 0.6 em per character, regular about 0.53 em
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 600;   // the left column must end before this x
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  const lineY = Y(NEED);
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    if (L.x < LEFT_EDGE && b.x1 > LEFT_EDGE) throw new Error('left-column text "' + L.s + '" crosses into the chart');
    if (L.x > LEFT_EDGE && b.y0 < lineY + 3 && b.y1 > lineY - 3) throw new Error('label "' + L.s + '" touches the need line');
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, b = boxes[j].b;
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" / "${boxes[j].L.s}"`);
  }
  return boxes.length;
}

function chart() {
  let o = bars() + base() + needLine();
  o += text(C.x0, 40, 'Energy one kilogram of gas can release (MJ)', 16, ink, 'start', 'bold');
  o += text(C.x0, 60, 'Launch at 2 Earth radii, 3000 K, nine gases', 13.5, dim);
  GROUPS.forEach((g, gi) => {
    g.bars.forEach(([p, e], i) => {
      const cx = bx(gi, i) + BW / 2;
      o += text(cx, e > NEED && e < 20 ? f(Y(e) - 7) : f(Y(e) + 24), e.toFixed(1), 16, e > NEED && e < 20 ? ink : GROUND, 'middle', 'bold');
      o += text(cx, C.y1 + 21, p === 0 ? 'none' : p + '%', 15, e > NEED ? SKY : CORAL, 'middle', 'bold');
    });
    o += text(bx(gi, 1) + BW / 2, C.y1 + 41, g.name, 13.5, dim, 'middle');
  });
  o += text((C.x0 + C.x1) / 2, C.y1 + 66, 'Share of the disc’s sodium carried in the gas', 14, ink, 'middle');
  o += text(C.x1, f(Y(NEED) - 30), 'needed to', 14, GOLD, 'end', 'bold') + text(C.x1, f(Y(NEED) - 13), 'escape: 15.2', 14, GOLD, 'end', 'bold');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'A hydrogen wind', 32, ink, 'start', 'bold');
  s += text(40, 112, 'with sodium aboard', 32, ink, 'start', 'bold');
  const body = ['A hot hydrogen wind may have carried sodium away while', 'the Moon was forming. We added up the energy such a gas', 'can release. Without sodium it has plenty. With sodium the',
    'budget gets tight: the gas can lift at most about a', 'sixth of the disc’s sodium from close in, and nearly half', 'from farther out.'];
  body.forEach((t, i) => { s += text(40, 156 + 24 * i, t, 17, ink); });
  s += text(40, 310, '3000 K, nine gases. Hotter gas or droplets raise the limits;', 13, dim);
  s += text(40, 327, 'cooler gas lowers them.', 13, dim);
  s += text(40, 344, 'AI-assisted, internally checked, not peer reviewed.', 13, dim);
  return s + chart();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on the energy of a hydrogen wind from the disc that formed the Moon. Headline: A hydrogen wind with sodium aboard. Text: a hot hydrogen wind may have carried sodium away while the Moon was forming; we added up the energy such a gas can release; without sodium it has plenty; with sodium the budget gets tight, and the gas can lift at most about a sixth of the disc’s sodium from close in and nearly half from farther out. A note says: 3000 K, nine gases; hotter gas or droplets raise the limits and cooler gas lowers them; AI-assisted, internally checked, not peer reviewed. On the right, a bar chart shows the energy one kilogram of gas can release for launch at 2 Earth radii, against a line marked "needed to escape: 15.2" megajoules. At the higher oxygen level the bars are 25.3 with no sodium, 17.0 with 10 per cent of the disc’s sodium and 14.7 with 15 per cent. At the lower oxygen level they are 31.9 with no sodium, 14.2 with 20 per cent and 12.6 with 25 per cent. Bars above the line are blue and bars below it are orange.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">THE MOON’S MISSING SODIUM</div>
  <svg viewBox="640 86 540 226" style="width:100%;height:200px" aria-label="Two groups of three bars. The tall first bar in each group stands well above a horizontal line; the bars get shorter until they fall below it."><rect x="640" y="86" width="540" height="226" fill="${GROUND}"/>${bars()}${base()}${needLine()}</svg>
  <div class="eq">enough energy to leave Earth?</div>
  <div class="note">energy budget · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: { NEED, GROUPS } };
