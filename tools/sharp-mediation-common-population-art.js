'use strict';
// Banner for sharp-mediation-common-population (DOI 10.5281/zenodo.25136227).
// "This image helps the reader understand" that in a randomised trial one hidden factor U, shared in the same way by both
// arms, can sit behind both the mediator and the outcome; that the published sensitivity bound for the cross-world risk
// treats each mediator group separately and is therefore wider than the data allow; and that the sharp bound, which keeps
// one population for both arms, stays below the "zero direct effect" line for longer: at a common cap of 2 the published
// upper limit admits a zero direct effect and the sharp one excludes it.
// Layout: house layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement and
// caveat in the left column; on the right a labelled causal diagram and a labelled chart. All text goes through text().
// Sources. The diagram is Figure 1 of the paper (A -> M -> Y, A -> Y, dashed U -> M and U -> Y, one law of U in both arms),
// with the school example's names for A, M and Y (Section 3). The chart is panel A of Figure 2 (school example, published
// aggregate counts of Rijnhart et al. 2023): upper limits of theta against the common cap, for the published bound of
// Sjolander and Waernbaum (method SW) and the sharp one-direction bound (method sharp), with the control risk 83/371.
// The 35 values per curve (cap 1 to 2.7 in steps of 0.05) were computed with examples.endpoint() of the frozen package and
// rounded to six decimals. check() asserts the control risk, the two endpoints at cap 2 (0.234209 published; 0.212719 =
// 473/5441 + 20/159 sharp, Section 3), the crossing caps 1.864 and 2.223 (Figure 2 caption) bracketed by the grid, that
// both curves rise and that the sharp curve never lies above the published one. Values are identification at the reported
// proportions, not estimates with sampling error.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const labels = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  const w = s.length * size * (weight === 'bold' ? 0.56 : 0.5);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  labels.push({ s, x0, x1: x0 + w, y0: y - size * 0.8, y1: y + size * 0.22 });
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- Figure 2, panel A (school example): upper limit of theta against the common cap ----
const CAPS = Array.from({ length: 35 }, (_, i) => 1 + 0.05 * i);
const PUBLISHED = [0.175657, 0.176056, 0.17712, 0.178697, 0.180675, 0.182976, 0.185537, 0.188314, 0.19127, 0.194378, 0.197614,
  0.200959, 0.2044, 0.207924, 0.21152, 0.215179, 0.218895, 0.222661, 0.226471, 0.230322, 0.234209, 0.238128, 0.242077, 0.246052,
  0.250052, 0.254075, 0.258117, 0.262179, 0.266258, 0.270353, 0.274463, 0.278587, 0.282723, 0.286872, 0.291031];
const SHARP = [0.175657, 0.176039, 0.17703, 0.178187, 0.179565, 0.181117, 0.182807, 0.18461, 0.186504, 0.188474, 0.190506,
  0.192591, 0.194719, 0.196885, 0.199083, 0.201308, 0.203555, 0.205823, 0.208107, 0.210407, 0.212719, 0.215042, 0.217491, 0.220015,
  0.222555, 0.225111, 0.227682, 0.230266, 0.232863, 0.235471, 0.23809, 0.240719, 0.243357, 0.246004, 0.248659];
const CONTROL = 83 / 371;           // control risk: theta at a zero direct effect
const CROSS = { published: 1.864, sharp: 2.223 };   // Figure 2 caption
const AT2 = { published: 0.234209, sharp: 473 / 5441 + 20 / 159 };

function check() {
  if (PUBLISHED.length !== CAPS.length || SHARP.length !== CAPS.length) throw new Error('curve length');
  if (Math.abs(CONTROL - 0.223720) > 5e-7) throw new Error('control risk');
  const i2 = 20;
  if (Math.abs(CAPS[i2] - 2) > 1e-12) throw new Error('cap grid');
  if (Math.abs(PUBLISHED[i2] - AT2.published) > 1e-6 || Math.abs(SHARP[i2] - AT2.sharp) > 1e-6) throw new Error('values at cap 2');
  if (Math.abs(AT2.sharp - 0.212719) > 5e-7) throw new Error('473/5441 + 20/159');
  if (!(PUBLISHED[i2] > CONTROL && SHARP[i2] < CONTROL)) throw new Error('cap-2 verdicts');
  for (const [key, ys] of [['published', PUBLISHED], ['sharp', SHARP]]) {
    for (let i = 1; i < ys.length; i++) if (!(ys[i] > ys[i - 1])) throw new Error(key + ' not rising');
    const j = ys.findIndex((y) => y > CONTROL);
    if (!(CAPS[j - 1] < CROSS[key] && CROSS[key] < CAPS[j])) throw new Error(key + ' crossing not bracketed');
  }
  for (let i = 0; i < CAPS.length; i++) if (SHARP[i] > PUBLISHED[i] + 1e-12) throw new Error('sharp above published');
  return true;
}

// chart frame
const CH = { x0: 842, x1: 1150, y0: 70, y1: 318, cmin: 1, cmax: 2.7, vmin: 0.17, vmax: 0.26 };
const cx = (c) => CH.x0 + (c - CH.cmin) / (CH.cmax - CH.cmin) * (CH.x1 - CH.x0);
const vy = (v) => CH.y1 - (v - CH.vmin) / (CH.vmax - CH.vmin) * (CH.y1 - CH.y0);
const path = (ys) => {
  const pts = [];
  for (let i = 0; i < CAPS.length; i++) if (ys[i] <= CH.vmax) pts.push([cx(CAPS[i]), vy(ys[i])]);
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
};

function chart(showLabels = true) {
  let o = '';
  o += `<rect x="${CH.x0}" y="${CH.y0}" width="${CH.x1 - CH.x0}" height="${CH.y1 - CH.y0}" fill="#221a29" rx="4"/>`;
  for (const v of [0.18, 0.22, 0.26]) o += `<line x1="${CH.x0}" x2="${CH.x1}" y1="${vy(v).toFixed(1)}" y2="${vy(v).toFixed(1)}" stroke="${dim}" stroke-opacity="0.18"/>`;
  // cap 2 marker
  o += `<line x1="${cx(2).toFixed(1)}" x2="${cx(2).toFixed(1)}" y1="${CH.y0}" y2="${CH.y1}" stroke="${dim}" stroke-opacity="0.45" stroke-dasharray="3 4"/>`;
  // zero direct effect line (control risk)
  o += `<line x1="${CH.x0}" x2="${CH.x1}" y1="${vy(CONTROL).toFixed(1)}" y2="${vy(CONTROL).toFixed(1)}" stroke="${AMBER}" stroke-width="2" stroke-dasharray="7 5"/>`;
  o += `<path d="${path(PUBLISHED)}" fill="none" stroke="${ROSE}" stroke-width="3"/>`;
  o += `<path d="${path(SHARP)}" fill="none" stroke="${MINT}" stroke-width="3"/>`;
  for (const [key, col] of [['published', ROSE], ['sharp', MINT]]) {
    o += `<circle cx="${cx(CROSS[key]).toFixed(1)}" cy="${vy(CONTROL).toFixed(1)}" r="5.5" fill="${col}" stroke="${GROUND}" stroke-width="1.5"/>`;
  }
  o += `<circle cx="${cx(2).toFixed(1)}" cy="${vy(AT2.published).toFixed(1)}" r="4.5" fill="${ROSE}"/>`;
  o += `<circle cx="${cx(2).toFixed(1)}" cy="${vy(AT2.sharp).toFixed(1)}" r="4.5" fill="${MINT}"/>`;
  if (showLabels) {
    o += text(CH.x0, CH.y0 - 30, 'Upper limit, school example', 14, ink, 'start', 'bold');
    o += text(CH.x0, CH.y0 - 12, 'published counts, caps G = H', 12, dim);
    o += text(cx(1.62), vy(0.246), 'Published bound', 13, ROSE, 'end', 'bold');
    o += text(cx(2.68), vy(0.2105), 'Sharp bound', 13, MINT, 'end', 'bold');
    o += text(cx(1.04), vy(CONTROL) - 8, 'Zero direct effect', 12.5, AMBER, 'start', 'bold');
    o += text(cx(2) + 7, CH.y1 - 41, 'at cap 2:', 11.5, ink);
    o += text(cx(2) + 7, CH.y1 - 26, 'published 23.4%', 11.5, ROSE);
    o += text(cx(2) + 7, CH.y1 - 11, 'sharp 21.3%', 11.5, MINT);
    for (const c of [1, 1.5, 2, 2.5]) o += text(cx(c), CH.y1 + 17, String(c), 11.5, dim, 'middle');
    o += text((CH.x0 + CH.x1) / 2, CH.y1 + 35, 'common cap on the hidden factor', 12, dim, 'middle');
    for (const v of [0.18, 0.22, 0.26]) o += text(CH.x0 - 6, vy(v) + 4, Math.round(v * 100) + '%', 11.5, dim, 'end');
  }
  return o;
}

// ---- Figure 1: causal diagram ----
const NODE = { A: [578, 268], M: [672, 268], Y: [766, 268], U: [719, 150] };
function arrow(p, q, col, width = 2, dash = '', r = 21) {
  const [x1, y1] = p, [x2, y2] = q, d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  const ax = x1 + ux * r, ay = y1 + uy * r, bx = x2 - ux * (r + 2), by = y2 - uy * (r + 2);
  const hx = bx - ux * 9, hy = by - uy * 9;
  return `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${col}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>` +
    `<path d="M${bx.toFixed(1)} ${by.toFixed(1)}L${(hx - uy * 5).toFixed(1)} ${(hy + ux * 5).toFixed(1)}L${(hx + uy * 5).toFixed(1)} ${(hy - ux * 5).toFixed(1)}Z" fill="${col}"/>`;
}
function diagram(showLabels = true) {
  let o = '';
  const [ax, ay] = NODE.A, [yx, yy] = NODE.Y;
  // direct effect: curved A -> Y below the row
  o += `<path d="M${ax + 14} ${ay + 16}Q${(ax + yx) / 2} ${ay + 78} ${yx - 16} ${yy + 18}" fill="none" stroke="${SKY}" stroke-width="2"/>`;
  o += `<path d="M${yx - 13} ${yy + 21}L${yx - 27} ${yy + 22}L${yx - 20} ${yy + 33}Z" fill="${SKY}"/>`;
  o += arrow(NODE.A, NODE.M, SKY);
  o += arrow(NODE.M, NODE.Y, SKY);
  o += arrow(NODE.U, NODE.M, AMBER, 2, '6 4');
  o += arrow(NODE.U, NODE.Y, AMBER, 2, '6 4');
  for (const k of ['A', 'M', 'Y']) {
    const [x, y] = NODE[k];
    o += `<circle cx="${x}" cy="${y}" r="21" fill="#2a2231" stroke="${SKY}" stroke-width="2"/>`;
    o += text(x, y + 6, k, 17, ink, 'middle', 'bold');
  }
  const [ux, uy] = NODE.U;
  o += `<circle cx="${ux}" cy="${uy}" r="21" fill="none" stroke="${AMBER}" stroke-width="2" stroke-dasharray="5 4"/>`;
  o += text(ux, uy + 6, 'U', 17, AMBER, 'middle', 'bold');
  if (showLabels) {
    o += text(ax, ay + 40, 'programme', 12, dim, 'middle');
    o += text(NODE.M[0] - 14, ay - 30, 'intention', 12, dim, 'end');
    o += text(yx + 27, ay + 5, 'smoking', 12, dim, 'start');
    o += text((ax + yx) / 2, ay + 72, 'direct', 12, SKY, 'middle');
    o += text(ux, uy - 46, 'hidden factor,', 13, AMBER, 'middle', 'bold');
    o += text(ux, uy - 29, 'same in both arms', 13, AMBER, 'middle', 'bold');
  }
  return o;
}

function checkLabels() {
  const L = labels.filter((l) => l.s.length > 1);
  for (const l of L) if (l.x0 < 8 || l.x1 > W - 8 || l.y0 < 6 || l.y1 > H - 6) throw new Error('label off canvas: ' + l.s);
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: ${a.s} / ${b.s}`);
  }
  const left = L.filter((l) => l.x0 < 520);
  if (left.some((l) => l.x1 > 540)) throw new Error('left column runs into the diagram');
}

const draw = () => {
  check();
  labels.length = 0;
  let s = '';
  s += text(40, 66, 'One population, two arms.', 30, ink, 'start', 'bold');
  s += text(40, 102, 'Tighter bounds for mediation.', 30, ink, 'start', 'bold');
  s += text(40, 146, 'Mediation analysis asks how much of a programme’s', 15, ink);
  s += text(40, 167, 'effect runs through an intermediate step. Hidden', 15, ink);
  s += text(40, 188, 'common causes can distort the answer. Published', 15, ink);
  s += text(40, 209, 'bounds treat each mediator group separately and', 15, ink);
  s += text(40, 230, 'can give the two randomised arms different', 15, ink);
  s += text(40, 251, 'populations. One shared population gives bounds', 15, ink);
  s += text(40, 272, 'as narrow as the data allow.', 15, ink);
  s += text(40, 322, 'Identification at reported proportions only: not a', 12, dim);
  s += text(40, 338, 'confidence interval, and not a finding about the', 12, dim);
  s += text(40, 354, 'programme. AI-assisted, not peer reviewed.', 12, dim);
  s += diagram();
  s += chart();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on sensitivity bounds in causal mediation analysis. Headline: One population, two arms. Tighter bounds for mediation. Text: mediation analysis asks how much of a programme’s effect runs through an intermediate step; hidden common causes can distort the answer; published bounds treat each mediator group separately and can give the two randomised arms different populations; one shared population gives bounds as narrow as the data allow. A note says the results are identification at reported proportions only, not a confidence interval and not a finding about the programme, and that the work is AI-assisted and not peer reviewed. In the middle, a causal diagram: circles A (programme), M (intention) and Y (smoking) joined by arrows A to M to Y and a curved arrow A to Y labelled direct; above, a dashed amber circle U labelled "hidden factor, same in both arms" with dashed arrows to M and Y. On the right, a chart titled "Upper limit, school example" plots the upper limit against the common cap on the hidden factor from 1 to 2.7: a rose curve labelled "Published bound" and a lower mint curve labelled "Sharp bound" both rise and cross a dashed amber line labelled "Zero direct effect", the rose curve at a cap of about 1.86 and the mint curve at about 2.22. A dotted vertical line at cap 2 is labelled "at cap 2: published 23.4%, sharp 21.3%". The diagram follows Figure 1 of the paper and the chart follows panel A of Figure 2.';

const thumbnailHero = () => {
  check();
  labels.length = 0;
  return `<div class="eq-label">CAUSAL MEDIATION · SENSITIVITY ANALYSIS · SHARP BOUNDS</div>
  <svg viewBox="540 40 640 330" style="width:100%;height:200px" aria-label="A causal diagram with a programme, an intermediate step and an outcome, and a dashed hidden factor pointing at the last two; beside it, two rising curves, the lower one sharp, crossing a dashed horizontal line later than the upper published one.">${diagram(false)}${chart(false)}</svg>
  <div class="eq">one hidden population, shared by both arms</div>
  <div class="note">sharp risk-ratio bounds · identification only · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
