'use strict';
// Banner for stellarator-winding-surface-offset.
// "This image helps the reader understand" that the usual quick number for coil distance depends on how the sheet current is
// chosen, and that an offset surface can cross itself, so that the number is not a distance.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement and
// caveat in the left column; on the right a labelled diagram. All text goes through text().
// Sources: Table 3 of the paper (target 38, precise quasi-axisymmetric) for the bars; the middle sketch of Figure 1
// (code/make_fig.py, function bean, offset 1.5 times the clearance limit) for the crossing curve, which is illustrative.
const GROUND = '#141a22', ink = '#f4f0e8', dim = '#c3c9d1';
const BLUE = '#9cc8e8', GOLD = '#f0c987', GREEN = '#a9d8b0', RED = '#f2a08f';
const colors = [BLUE, GOLD, GREEN];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = null, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate === null ? t : `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>`;
};
const f = (v) => v.toFixed(1);

// ---- bars: Table 3, precise QA (target 38), metres from the plasma edge ----
const D = { benchmark: 2.875, peak: 3.22, certified: 3.1625 };
const BARS = [
  { v: D.benchmark, c: BLUE, label: 'benchmark offset', val: '2.87 m' },
  { v: D.peak, c: GOLD, label: 'peak-limited offset (computed)', val: '3.22 m' },
  { v: D.certified, c: GREEN, label: 'certified gap (proved)', val: 'over 3.16 m' },
];
const B = { x0: 648, scale: 74, y0: 108, step: 62, h: 20 };

// ---- crossing sketch: the plane curve of Figure 1 ----
const bean = (t) => {
  const x = 0.9 * Math.cos(t) + 0.8 * Math.cos(2 * t), y = 1.35 * Math.sin(t);
  const dx = -0.9 * Math.sin(t) - 1.6 * Math.sin(2 * t), dy = 1.35 * Math.cos(t), s = Math.hypot(dx, dy);
  return { x, y, nx: dy / s, ny: -dx / s };
};
const N = 720;
const P = Array.from({ length: N }, (_, i) => bean((2 * Math.PI * i) / N));
const limit = () => {
  let c = Infinity;
  for (const a of P) for (const b of P) {
    const dx = b.x - a.x, dy = b.y - a.y, nd = a.nx * dx + a.ny * dy;
    if (nd > 1e-6) c = Math.min(c, (dx * dx + dy * dy) / (2 * nd));
  }
  return c;
};
const CLIM = limit(), HOFF = 1.5 * CLIM;
const O = P.map((p) => ({ x: p.x + HOFF * p.nx, y: p.y + HOFF * p.ny }));
const gap = () => {
  let best = { d: Infinity };
  for (const a of O) for (const b of P) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < best.d) best = { d, a, b }; }
  return best;
};
const crossings = () => {
  const o = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  let n = 0;
  for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) {
    if (i === 0 && j === N - 1) continue;
    const a = O[i], b = O[(i + 1) % N], c = O[j], d = O[(j + 1) % N];
    if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) n++;
  }
  return n;
};
const G = gap();

function check() {
  if (!(D.benchmark === 2.875 && D.peak === 3.22 && D.certified === 3.1625)) throw new Error('Table 3 values');
  if (!(D.benchmark < D.certified && D.certified < D.peak)) throw new Error('order');
  if (!(G.d < HOFF * 0.98)) throw new Error('sketch: the gap must be smaller than the offset');
  if (crossings() < 1) throw new Error('sketch: the offset curve must cross itself');
  return 3;
}

const K = { cx: 1062, cy: 198, s: 36 };
const sx = (p) => f(K.cx + K.s * p.x), sy = (p) => f(K.cy - K.s * p.y);
const path = (Q) => 'M' + Q.map((p) => `${sx(p)} ${sy(p)}`).join('L') + 'Z';
const sketch = () => `<path d="${path(P)}" fill="#43362f" stroke="${ink}" stroke-width="1.6"/><path d="${path(O)}" fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linejoin="round"/>`
  + `<line x1="${sx(G.a)}" y1="${sy(G.a)}" x2="${sx(G.b)}" y2="${sy(G.b)}" stroke="${RED}" stroke-width="4"/>`;
const bars = () => `<rect x="612" y="${B.y0 - 12}" width="${B.x0 - 612}" height="${2 * B.step + B.h + 24}" fill="#43362f" stroke="${ink}" stroke-width="1.3"/>`
  + BARS.map((b, i) => `<rect x="${B.x0}" y="${B.y0 + i * B.step}" width="${f(b.v * B.scale)}" height="${B.h}" fill="${b.c}"/>`).join('')
  + `<line x1="${f(B.x0 + D.benchmark * B.scale)}" y1="${B.y0 - 6}" x2="${f(B.x0 + D.benchmark * B.scale)}" y2="${B.y0 + 2 * B.step + B.h + 10}" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="3 4"/>`;

// generous Arial widths, as in the house modules
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  if (L.rotate === -90) return { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 600;
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    if (L.x < LEFT_EDGE && b.x1 > LEFT_EDGE) throw new Error('left-column text "' + L.s + '" crosses into the diagram');
    if (L.s !== 'plasma') for (const p of O) {
      const x = +sx(p), y = +sy(p);
      if (x > b.x0 - 3 && x < b.x1 + 3 && y > b.y0 - 3 && y < b.y1 + 3) throw new Error(`label "${L.s}" touches the offset curve`);
    }
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, b = boxes[j].b;
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" / "${boxes[j].L.s}"`);
  }
  return boxes.length;
}

function diagram() {
  let o = bars() + sketch();
  o += text(612, 56, 'One shape, three numbers', 16, ink, 'start', 'bold');
  o += text(635, B.y0 + B.step + B.h / 2, 'plasma', 14, ink, 'middle', 'normal', -90);
  BARS.forEach((b, i) => {
    o += text(B.x0 + 6, B.y0 + i * B.step - 7, b.label, 13, b.c);
    o += text(B.x0 + 8, B.y0 + i * B.step + 15.5, b.val, 15, GROUND, 'start', 'bold');
  });
  o += text(612, 302, 'Distance from the plasma edge,', 13, dim);
  o += text(612, 319, 'precise quasi-axisymmetric shape', 13, dim);
  o += text(K.cx, 56, 'Offset crosses itself', 16, BLUE, 'middle', 'bold');
  o += text(f(K.cx + K.s * 0.85), K.cy + 5, 'plasma', 14, ink, 'middle');
  o += text(K.cx, 319, 'red: the true gap is smaller', 13, RED, 'middle');
  o += text(K.cx, 336, 'illustrative curve', 13, dim, 'middle');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'Room for the magnets?', 29, ink, 'start', 'bold');
  s += text(40, 110, 'Check what was measured', 29, ink, 'start', 'bold');
  const body = ['Stellarator designers estimate coil distance by pushing an', 'ideal current sheet outwards until it fails. Limiting the peak', 'current directly moves the sheet about 12 per cent farther',
    'on the same surfaces (a grid estimate). On two of 45', 'benchmark shapes the surface crosses itself, so the', 'number is not a distance.'];
  body.forEach((t, i) => { s += text(40, 150 + 23 * i, t, 16.5, ink); });
  s += text(40, 304, 'Ideal sheets, not finite coils.', 16, ink, 'start', 'bold');
  s += text(40, 328, 'Nothing here shows that real coils could stand this far out.', 13, dim);
  s += text(40, 346, 'AI-assisted, checked internally, not peer reviewed.', 13, dim);
  return s + diagram();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on stellarator coil distance. Headline: Room for the magnets? Check what was measured. Text: stellarator designers estimate coil distance by pushing an ideal current sheet outwards until it fails; limiting the peak current directly moves the sheet about 12 per cent farther on the same surfaces (a grid estimate); on two of 45 benchmark shapes the surface crosses itself, so the number is not a distance. A note says: ideal sheets, not finite coils; nothing here shows that real coils could stand this far out; AI-assisted, checked internally, not peer reviewed. On the right, three bars start at the plasma edge of the precise quasi-axisymmetric shape: benchmark offset 2.87 m, peak-limited offset 3.22 m (computed) and certified gap over 3.16 m (proved). Beside them, an illustrative bean-shaped plasma is surrounded by an offset curve that crosses itself near the hollow side; a short red line marks the true gap, which is smaller than the offset.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">STELLARATORS · COIL DISTANCE · CURRENT SHEETS</div>
  <svg viewBox="604 84 570 216" style="width:100%;height:200px" aria-label="Three bars of different length start at the plasma edge; beside them an offset curve around a bean-shaped plasma crosses itself."><rect x="604" y="84" width="570" height="216" fill="${GROUND}"/>${bars()}${sketch()}</svg>
  <div class="eq">one shape, more than one distance</div>
  <div class="note">ideal sheets, not coils · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: D };
