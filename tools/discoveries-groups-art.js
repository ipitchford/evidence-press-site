'use strict';
// Banner for when-discoveries-come-in-groups (DOI 10.5281/zenodo.25101130).
// "This image helps the reader understand" that a survey records kinds in groups: each plot lists every kind found in it,
// a kind seen in several plots is tied to all of them (one hub kind is tied to many), so whether different kinds have been
// seen are linked events; and that the question is how many kinds a further survey will add.
// Source of the structure: Figure 1 of the paper (Section 2.2), the dependence diagram with row types {1,7}, {1,8}, {1,9},
// {2,9} and {3,4,5} (here drawn as plots) and labels 1-5, 7, 8 and 9 (here drawn as kinds), with B = 3; label 1 is the hub
// shared by three row types. check() asserts exactly that structure: 5 plots, at most 3 kinds per plot, 8 kinds, 11 threads,
// the hub in 3 plots and no other kind in more than 2. The dashed square (the next survey) and its unseen kinds are
// schematic: the figure has no future sample, and no count, rate or coverage is drawn. No numbers appear in the banner.
// Reference: house style of earlier banners (dark ground, amber, rose and mint ink, words-only labels, one readable
// relationship over exact structure).
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2', LILAC = '#cdb8f4', PEACH = '#f5b994', LIME = '#d4e79e';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Figure 1 of the paper: row types (plots) and the labels (kinds) each contains; B = 3; label 1 is the hub.
const ROWS = [[1, 7], [1, 8], [1, 9], [2, 9], [3, 4, 5]];
const B = 3, HUB = 1;
// Kinds left to right along the lower row, placed under the plots that contain them to keep threads short.
const ORDER = [7, 1, 8, 9, 2, 3, 4, 5];
const KIND_COLOR = { 1: AMBER, 7: ROSE, 8: MINT, 9: SKY, 2: LILAC, 3: PEACH, 4: LIME, 5: ink };
function check() {
  const want = [[1, 7], [1, 8], [1, 9], [2, 9], [3, 4, 5]];
  if (JSON.stringify(ROWS) !== JSON.stringify(want)) throw new Error('plots differ from Figure 1');
  if (ROWS.some((r) => r.length > B)) throw new Error('a plot holds more than B kinds');
  const uses = {};
  for (const r of ROWS) for (const k of r) uses[k] = (uses[k] || 0) + 1;
  const kinds = Object.keys(uses).map(Number).sort((a, b) => a - b);
  if (JSON.stringify(kinds) !== JSON.stringify([1, 2, 3, 4, 5, 7, 8, 9])) throw new Error('kinds differ from Figure 1');
  if (JSON.stringify([...ORDER].sort((a, b) => a - b)) !== JSON.stringify(kinds)) throw new Error('every kind needs one node');
  if (uses[HUB] !== 3 || kinds.some((k) => k !== HUB && uses[k] > 2)) throw new Error('hub structure');
  if (ROWS.reduce((s, r) => s + r.length, 0) !== 11) throw new Error('thread count');
  for (const k of kinds) if (!KIND_COLOR[k]) throw new Error('colour for kind ' + k);
  if (new Set(kinds.map((k) => KIND_COLOR[k])).size !== kinds.length) throw new Error('each kind needs its own colour');
}

// Geometry of the scene: plots in a row above, kinds in a row below, threads between them.
function layout(x0, x1, yPlot, yKind, size) {
  const gap = (x1 - x0 - ROWS.length * size) / (ROWS.length - 1);
  const plots = ROWS.map((r, i) => {
    const px = x0 + i * (size + gap);
    // small dots inside the plot, one per kind, spread on a shallow diagonal like a cluster
    const dots = r.map((k, j) => {
      const n = r.length, fx = (j + 1) / (n + 1);
      return { k, x: px + fx * size, y: yPlot + size * (0.38 + 0.26 * ((j % 2) ? 1 : 0)) + (n === 3 && j === 2 ? -size * 0.1 : 0) };
    });
    return { x: px, y: yPlot, size, dots };
  });
  const kx = (i) => x0 + 18 + i * (x1 - x0 - 36) / (ORDER.length - 1);
  const kinds = ORDER.map((k, i) => ({ k, x: kx(i), y: yKind }));
  return { plots, kinds };
}

function scene(x0, x1, yPlot, yKind, size, s = 1, labels = true) {
  const { plots, kinds } = layout(x0, x1, yPlot, yKind, size);
  const node = Object.fromEntries(kinds.map((n) => [n.k, n]));
  let o = '';
  // threads: from each kind to every plot it appears in (drawn first, under everything)
  for (const p of plots) for (const d of p.dots) {
    const n = node[d.k], hub = d.k === HUB;
    const cy = (d.y + n.y) / 2;
    o += `<path d="M${n.x.toFixed(1)} ${n.y.toFixed(1)}C${n.x.toFixed(1)} ${cy.toFixed(1)} ${d.x.toFixed(1)} ${(cy + 20 * s).toFixed(1)} ${d.x.toFixed(1)} ${d.y.toFixed(1)}" fill="none" stroke="${KIND_COLOR[d.k]}" stroke-opacity="${hub ? 0.95 : 0.55}" stroke-width="${((hub ? 2.4 : 1.3) * s).toFixed(1)}"/>`;
  }
  // plots: small squares with their clusters of kinds
  for (const p of plots) {
    o += `<rect x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" width="${p.size}" height="${p.size}" rx="${(5 * s).toFixed(1)}" fill="#2a2231" stroke="${dim}" stroke-opacity="0.75" stroke-width="${(1.4 * s).toFixed(1)}"/>`;
    for (const d of p.dots) o += `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${((d.k === HUB ? 6.5 : 5.2) * s).toFixed(1)}" fill="${KIND_COLOR[d.k]}" stroke="${GROUND}" stroke-width="${(1.2 * s).toFixed(1)}"/>`;
  }
  // kinds: one node each; the hub larger
  for (const n of kinds) {
    const hub = n.k === HUB;
    if (hub) o += `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(15 * s).toFixed(1)}" fill="${AMBER}" fill-opacity="0.18"/>`;
    o += `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${((hub ? 9.5 : 6.5) * s).toFixed(1)}" fill="${KIND_COLOR[n.k]}" stroke="${GROUND}" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
  }
  // the next survey: a faint dashed square to the right, with two kinds not yet seen and one familiar kind
  const nx = x1 + 46 * s, ny = yPlot - 6 * s, ns = size + 12 * s;
  o += `<rect x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" width="${ns.toFixed(1)}" height="${ns.toFixed(1)}" rx="${(6 * s).toFixed(1)}" fill="none" stroke="${ink}" stroke-opacity="0.55" stroke-width="${(1.5 * s).toFixed(1)}" stroke-dasharray="${(6 * s).toFixed(1)} ${(5 * s).toFixed(1)}"/>`;
  o += `<circle cx="${(nx + ns * 0.3).toFixed(1)}" cy="${(ny + ns * 0.36).toFixed(1)}" r="${(6.5 * s).toFixed(1)}" fill="${AMBER}"/>`;
  for (const [fx, fy] of [[0.66, 0.34], [0.5, 0.7]]) {
    o += `<circle cx="${(nx + ns * fx).toFixed(1)}" cy="${(ny + ns * fy).toFixed(1)}" r="${(7 * s).toFixed(1)}" fill="none" stroke="${ink}" stroke-width="${(1.6 * s).toFixed(1)}" stroke-dasharray="${(2.5 * s).toFixed(1)} ${(2.5 * s).toFixed(1)}"/>`;
  }
  if (labels) {
    o += text(x0 - 16, yPlot + size / 2 + 5, 'plots', 13, dim, 'end', 'bold');
    o += text(x0 - 16, yKind + 5, 'kinds', 13, dim, 'end', 'bold');
    o += text(node[HUB].x, yKind + 34, 'a kind seen in many plots', 13, AMBER, 'middle', 'bold');
    o += text(nx + ns / 2, ny - 14, 'next survey', 13, ink, 'middle', 'bold');
    o += text(nx + ns / 2, ny + ns + 22, 'not yet seen', 12.5, dim, 'middle');
  }
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'When discoveries', 32, ink, 'start', 'bold');
  s += text(40, 108, 'come in groups', 32, ink, 'start', 'bold');
  s += text(40, 152, 'A survey plot lists every kind found in it,', 15, ink);
  s += text(40, 173, 'so kinds that share plots are seen together.', 15, ink);
  s += text(40, 194, 'The number of kinds found still follows a bell', 15, ink);
  s += text(40, 215, 'curve once its spread is large, and a range for', 15, ink);
  s += text(40, 236, 'the new kinds a second survey will add holds', 15, ink);
  s += text(40, 257, 'in the long run.', 15, ink);
  s += text(40, 316, 'Unreliable in small surveys. When the second', 12, dim);
  s += text(40, 332, 'survey is as large as the first, a standard', 12, dim);
  s += text(40, 348, 'ecological formula gives a better single guess.', 12, dim);
  s += scene(560, 1040, 92, 292, 64);
  return s;
};

const description = 'Banner for a paper on counting the kinds found in surveys that record kinds in groups. Headline: When discoveries come in groups. Text: a survey plot lists every kind found in it, so kinds that share plots are seen together; the number of kinds found still follows a bell curve once its spread is large, and a range for the new kinds a second survey will add holds in the long run. A note says that the range is unreliable in small surveys and that, when the second survey is as large as the first, a standard ecological formula gives a better single guess. On the right, five small square plots in a row each hold a cluster of two or three coloured dots, one per kind found there. Below them a row of eight coloured dots stands for the kinds, and thin threads join each kind to every plot it appears in; one larger amber kind, labelled "a kind seen in many plots", is joined to three plots. The plots and kinds follow the dependence diagram in Figure 1 of the paper. To the right, a faint dashed square labelled "next survey" holds one familiar amber dot and two hollow dashed dots labelled "not yet seen". No numbers are shown.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">OCCUPANCY · UNSEEN SPECIES · EDGE EXCHANGEABLE GRAPHS</div>
  <svg viewBox="540 40 640 320" style="width:100%;height:200px" aria-label="Five small square plots, each holding a few coloured dots, joined by thin threads to a row of coloured dots below; one larger amber dot is joined to three plots; a dashed square to the right holds hollow dots for kinds not yet seen.">${scene(560, 1040, 92, 292, 64, 1.25, false)}</svg>
  <div class="eq">kinds seen together, counted apart</div>
  <div class="note">limit theorems and prediction intervals · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
