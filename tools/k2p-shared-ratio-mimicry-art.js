'use strict';
// Banner for k2p-shared-ratio-mimicry.
// "This image helps the reader understand" that, when every branch shares one transition/transversion ratio, a network's
// site-pattern distribution can equal a one-ratio tree's only if the tree's ratio kappa' lies strictly between the network's
// ratio kappa and 1: the shaded region of the ratio plane, with the diagonal kappa' = kappa and the line kappa' = 1 excluded.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): two-line headline, plain
// statement and caveat in the left column; on the right a labelled diagram. All text goes through text().
// Source: Figure 1 of the paper (code/make_figures.py, figures/ratio-region.pdf): axes 0 to 6 for the network ratio kappa
// and the tree ratio kappa'; region {kappa > 1, 1 < kappa' < kappa} and {kappa < 1, kappa < kappa' < 1} (Theorem 2(c),
// boundaries excluded); the two marked points are the explicit examples of Appendix A (kappa = 3, kappa' = 5/2 with two
// reticulations; kappa = 1/2, kappa' = 3/4). check() tests the region rule against the drawn polygons and the points;
// checkLabels() keeps every label (rotated axis label included) inside the canvas, apart from the others, out of the
// diagram for left-column text, and each region label inside the region it names.
const GROUND = '#10202a', ink = '#f2f4f0', dim = '#b9c6cc';
const BLUE = '#8ec5ff', ORANGE = '#f6b26b', LILAC = '#c6b4f2';
const colors = [BLUE, ORANGE, LILAC];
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

// ---- Figure 1: the allowed ratio pairs (Theorem 2(c)), axes 0..6 ----
const SPAN = 6;
const allowed = (k, kp) => k !== 1 && Math.min(1, k) < kp && kp < Math.max(1, k);
const HIGH = [[1, 1], [SPAN, 1], [SPAN, SPAN]];   // kappa > 1, 1 < kappa' < kappa
const LOW = [[0, 0], [1, 1], [0, 1]];             // kappa < 1, kappa < kappa' < 1
const EXAMPLES = [
  { k: 3, kp: 2.5, label: 'κ = 3, κ′ = 5/2', note: 'two reticulations' },
  { k: 0.5, kp: 0.75, label: 'κ = 1/2, κ′ = 3/4', note: null },
];
const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

function check() {
  let n = 0;
  for (let p = 0; p < 61; p++) for (let q = 0; q < 61; q++) {
    const x = 0.0007 + p * 0.0999, y = 0.0013 + q * 0.0999;
    const want = allowed(x, y), got = inside(HIGH, x, y) || inside(LOW, x, y);
    if (want !== got) throw new Error(`region mismatch at (${x}, ${y})`);
    n++;
  }
  if (n !== 3721) throw new Error('sample count');
  for (const e of EXAMPLES) if (!allowed(e.k, e.kp)) throw new Error('example outside the region: ' + e.label);
  if (allowed(3, 3) || allowed(3, 1) || allowed(1, 0.5) || allowed(3, 3.5) || allowed(0.5, 0.4)) throw new Error('boundary or outside point allowed');
  return 2;
}

// ---- plot geometry ----
const P = { x0: 724, y0: 338, s: 45 };  // pixel origin (kappa = 0, kappa' = 0) and pixels per unit
const PX = (k) => P.x0 + k * P.s, PY = (kp) => P.y0 - kp * P.s;
const pts = (poly) => poly.map(([x, y]) => `${f(PX(x))},${f(PY(y))}`).join(' ');

function plot(s = 1, labels = true) {
  let o = '';
  o += `<rect x="${f(PX(0))}" y="${f(PY(SPAN))}" width="${f(SPAN * P.s)}" height="${f(SPAN * P.s)}" fill="#16303d" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.2"/>`;
  o += `<polygon points="${pts(HIGH)}" fill="${BLUE}" fill-opacity="0.42"/>`;
  o += `<polygon points="${pts(LOW)}" fill="${ORANGE}" fill-opacity="0.55"/>`;
  // excluded boundaries: the diagonal kappa' = kappa (dashed) and the line kappa' = 1 (dotted)
  o += `<line x1="${f(PX(0))}" y1="${f(PY(0))}" x2="${f(PX(SPAN))}" y2="${f(PY(SPAN))}" stroke="${ink}" stroke-width="${f(1.6 * s)}" stroke-dasharray="7 5"/>`;
  o += `<line x1="${f(PX(0))}" y1="${f(PY(1))}" x2="${f(PX(SPAN))}" y2="${f(PY(1))}" stroke="${ink}" stroke-width="${f(1.6 * s)}" stroke-dasharray="2 4"/>`;
  for (const e of EXAMPLES) o += `<circle cx="${f(PX(e.k))}" cy="${f(PY(e.kp))}" r="${f(5.5 * s)}" fill="${e.k > 1 ? '#1f3b63' : '#8a4a0b'}" stroke="${ink}" stroke-width="${f(1.6 * s)}"/>`;
  if (!labels) return o;
  // ticks
  for (const t of [0, 1, 2, 3, 4, 5, 6]) {
    o += `<line x1="${f(PX(t))}" y1="${f(PY(0))}" x2="${f(PX(t))}" y2="${f(PY(0) + 5)}" stroke="${dim}" stroke-width="1"/>`;
    o += `<line x1="${f(PX(0) - 5)}" y1="${f(PY(t))}" x2="${f(PX(0))}" y2="${f(PY(t))}" stroke="${dim}" stroke-width="1"/>`;
    o += text(f(PX(t)), f(PY(0) + 18), String(t), 11, dim, 'middle');
    if (t > 0) o += text(f(PX(0) - 9), f(PY(t) + 4), String(t), 11, dim, 'end');
  }
  o += text(f(PX(3)), f(PY(0) + 40), 'network ratio κ (every network edge)', 13, dim, 'middle');
  o += text(f(PX(0) - 30), f(PY(3)), 'tree ratio κ′ (every tree edge)', 13, dim, 'middle', 'normal', -90);
  return o;
}

// Labels in plot units. Region labels must lie in the shaded region they name; other labels inside the plot must lie in the
// excluded (unshaded) area; labels in the right margin sit beyond the plot (all checked in checkLabels()).
const REGION_LABELS = [
  { x: 2.9, y: 1.55, lines: ['tree ratio pulled', 'towards 1'], size: 13, weight: 'bold', color: '#dcecff' },
];
const IN_PLOT = [
  { x: 3.25, y: 2.2, s: 'κ = 3, κ′ = 5/2', size: 13, weight: 'bold', color: '#dcecff', shaded: true },
  { x: 3.25, y: 1.86, s: 'two reticulations', size: 12, weight: 'normal', color: dim, shaded: true },
  { x: 1.25, y: 0.45, s: 'κ = 1/2, κ′ = 3/4', size: 12, weight: 'bold', color: ORANGE, shaded: false },
];
const LINE = 1.4;

function diagramLabels() {
  let o = '';
  o += text(f(PX(0) - 4), 40, 'Where a one-ratio tree can match exactly', 16, ink, 'start', 'bold');
  for (const L of REGION_LABELS) L.lines.forEach((s, i) => { o += text(f(PX(L.x)), f(PY(L.y) + i * L.size * LINE), s, L.size, L.color, 'start', L.weight); });
  for (const L of IN_PLOT) o += text(f(PX(L.x)), f(PY(L.y)), L.s, L.size, L.color, 'start', L.weight);
  // leader from the low example point to its label
  const B = EXAMPLES[1];
  o += `<line x1="${f(PX(B.k) + 6)}" y1="${f(PY(B.kp) + 3)}" x2="${f(PX(1.25) - 3)}" y2="${f(PY(0.45) - 5)}" stroke="${ORANGE}" stroke-opacity="0.85" stroke-width="1"/>`;
  // right margin: the two excluded lines, named at their ends, and the key
  const rx = PX(SPAN) + 14;
  o += text(f(rx), f(PY(SPAN) + 5), 'κ′ = κ: impossible', 13, ink, 'start', 'bold');
  o += text(f(rx), f(PY(SPAN) + 20), 'with a 3-point blob', 12, dim, 'start');
  o += text(f(rx), f(PY(1) + 5), 'κ′ = 1: impossible', 13, ink, 'start', 'bold');
  o += text(f(rx), f(PY(4.3)), 'shaded: an exact', 12, dim, 'start');
  o += text(f(rx), f(PY(4.3) + 15), 'tie is possible;', 12, dim, 'start');
  o += text(f(rx), f(PY(4.3) + 30), 'edges excluded', 12, dim, 'start');
  o += text(f(rx), f(PY(0.25)), 'Figure 1 of the paper', 11, dim, 'start');
  return o;
}

function render() {
  let s = '';
  s += text(40, 72, 'Hybrid histories can hide behind a tree', 25, ink, 'start', 'bold');
  s += text(40, 104, 'of another ratio only if it is nearer 1', 25, ink, 'start', 'bold');
  const body = ['Under the Kimura two-parameter model with one shared', 'transition/transversion ratio, a network’s DNA pattern',
    'distribution can equal that of a tree with a different ratio', 'only if the tree’s ratio lies strictly between the network’s',
    'ratio and 1. Every such pair occurs on every tree shape once', 'two-terminal loops are allowed. Exact hiding needs at least', 'one reticulation per taxon, less one.'];
  body.forEach((t, i) => { s += text(40, 146 + 22 * i, t, 16, ink); });
  s += text(40, 324, 'Exact population distributions; independent per-site', 13, dim);
  s += text(40, 341, 'switching; not peer reviewed.', 13, dim);
  return s + plot() + diagramLabels();
}

// generous Arial widths, as in the house modules
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  if (L.rotate === -90) return { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 640;
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    if (L.x < LEFT_EDGE && b.x1 > LEFT_EDGE && L.rotate === null) throw new Error('left-column text "' + L.s + '" crosses into the diagram');
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, b = boxes[j].b;
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" / "${boxes[j].L.s}"`);
  }
  // region labels inside the shaded region; other in-plot labels in the excluded area; margin labels beyond the plot
  const ux = (x) => (x - P.x0) / P.s, uy = (y) => (P.y0 - y) / P.s;
  for (const { L, b } of boxes) {
    const reg = REGION_LABELS.some((R) => R.lines.includes(L.s));
    const inp = IN_PLOT.find((R) => R.s === L.s);
    if (!reg && !inp) {
      if (L.x >= P.x0 && L.x <= PX(SPAN) && L.y >= PY(SPAN) && L.y <= P.y0 && !/^\d$/.test(L.s)) throw new Error('unexpected label inside the plot: ' + L.s);
      continue;
    }
    const shaded = reg || inp.shaded;
    for (const x of [b.x0, (b.x0 + b.x1) / 2, b.x1]) for (const y of [b.y0, b.y1]) {
      const k = ux(x), kp = uy(y);
      if (k < 0 || k > SPAN || kp < 0 || kp > SPAN) throw new Error('label "' + L.s + '" leaves the plot');
      if (shaded && !inside(HIGH, k, kp)) throw new Error('label "' + L.s + '" leaves the shaded region');
      if (!shaded && allowed(k, kp)) throw new Error('label "' + L.s + '" sits on the shaded region');
    }
  }
  for (const { L, b } of boxes) if (L.x > PX(SPAN) && b.x0 < PX(SPAN) + 4) throw new Error('margin label touches the plot: ' + L.s);
  // every example point is clear of every label
  for (const e of EXAMPLES) for (const { L, b } of boxes) {
    const x = PX(e.k), y = PY(e.kp);
    if (x > b.x0 - 6 && x < b.x1 + 6 && y > b.y0 - 6 && y < b.y1 + 6) throw new Error(`label "${L.s}" covers an example point`);
  }
  return boxes.length;
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on when a phylogenetic network can look exactly like a tree under the Kimura two-parameter model with one shared transition/transversion ratio. Headline: Hybrid histories can hide behind a tree of another ratio only if it is nearer 1. Text: under the Kimura two-parameter model with one shared transition/transversion ratio, a network’s DNA pattern distribution can equal that of a tree with a different ratio only if the tree’s ratio lies strictly between the network’s ratio and 1; every such pair occurs on every tree shape once two-terminal loops are allowed; exact hiding needs at least one reticulation per taxon, less one. A note says: exact population distributions; independent per-site switching; not peer reviewed. On the right, a square plot titled "Where a one-ratio tree can match exactly" has the network ratio kappa on the horizontal axis and the tree ratio kappa prime on the vertical axis, both from 0 to 6. A large blue triangle between the horizontal line at 1 and the diagonal is labelled "tree ratio pulled towards 1"; a small orange triangle below 1 mirrors it. The dashed diagonal is labelled "kappa prime = kappa: impossible", with a note that this needs a blob attached at three points, and the dotted line at 1 "kappa prime = 1: impossible". Two marked points are the explicit examples of the paper: kappa = 3, kappa prime = 5/2 with two reticulations, and kappa = 1/2, kappa prime = 3/4. The plot follows Figure 1 of the paper.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">PHYLOGENETIC NETWORKS · KIMURA TWO-PARAMETER · IDENTIFIABILITY</div>
  <svg viewBox="700 50 300 300" style="width:100%;height:200px" aria-label="A square plot of tree ratio against network ratio: a blue triangle between the line at 1 and the diagonal, a small orange triangle below 1, and two marked example points."><rect x="700" y="50" width="300" height="300" fill="${GROUND}"/>${plot(1.2, false)}</svg>
  <div class="eq">κ′ ≠ κ: κ′ strictly between κ and 1</div>
  <div class="note">exact distributions · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: { EXAMPLES, SPAN } };
