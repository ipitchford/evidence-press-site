'use strict';
// Banner for counts-certify-spare-capacity (DOI 10.5281/zenodo.25051607).
// "This image helps the reader understand" why widely spaced counts that all agree can miss a pile-up of very short visits,
// and how a probe (count, next arrival, second count) examines a single visitor.
// Source: Figure 1 (left) and Section 3.2 of the paper. Schematic: no data, no numbers; lengths are not to scale.
// Reference: finite-sample affine diversification (contrasting conclusions carried by the picture), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const SKY = '#9fd3ff', ROSE = '#f2a7b5', AMBER = '#f0c987', MINT = '#9fe0c3';
const colors = [SKY, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped character in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Geometry in banner units. Visits are [start, end, row y].
const X0 = 470, X1 = 1165, AXIS = 318;
const COUNTS = [520, 690, 860];                       // widely spaced counts
const PROBE = { first: 985, arrival: 1025, second: 1085 };
const LONG = [[X0, X1, 112], [X0, X1, 134], [X0, X1, 156]]; // the same long visits cross every mark
const BURST = [[738, 790, 288], [747, 801, 270], [754, 794, 252], [761, 816, 234], [768, 806, 216], [774, 828, 198]]; // a pile-up between two counts
const BRIEF = [[560, 567], [598, 603], [640, 648], [712, 718], [838, 845], [893, 899], [930, 936]].map(([a, b], i) => [a, b, [288, 252, 270, 288, 252, 270, 234][i]]);
const PROBED = [PROBE.arrival, 1062, 236];
const at = (v, t) => v[0] <= t && t < v[1];
function check() {
  const visits = [...LONG, ...BURST, ...BRIEF, PROBED];
  const n = (t) => visits.filter((v) => at(v, t)).length;
  for (const t of [...COUNTS, PROBE.first, PROBE.second]) if (n(t) !== LONG.length) throw new Error('every count must read the same: ' + t);
  if (Math.max(...BURST.map((v) => v[0])) >= Math.min(...BURST.map((v) => v[1]))) throw new Error('burst must overlap');
  if (![...BURST].every((v) => v[0] > COUNTS[1] && v[1] < COUNTS[2])) throw new Error('burst must lie between two counts');
  if (visits.some((v) => v[0] > PROBE.first && v[0] < PROBE.arrival)) throw new Error('probed visit must be the next arrival');
}
const bar = (v, col, h, op = 1) => `<rect x="${v[0]}" y="${v[2] - h / 2}" width="${v[1] - v[0]}" height="${h}" rx="${Math.min(h / 2, (v[1] - v[0]) / 2)}" fill="${col}" fill-opacity="${op}"/>`;
const mark = (x, col, w = 3) => `<path d="M${x} 88V${AXIS + 10}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>` + LONG.map((v) => `<circle cx="${x}" cy="${v[2]}" r="5" fill="${col}"/>`).join('');

function scene(labels = true) {
  let o = `<path d="M${X0} ${AXIS}H${X1}" stroke="${ink}" stroke-width="1.8" stroke-opacity="0.75"/><path d="M${X1 - 2} ${AXIS - 6}l11 6l-11 6z" fill="${ink}" fill-opacity="0.75"/>`;
  o += LONG.map((v) => bar(v, SKY, 10, 0.62)).join('');
  // Moment when the whole burst overlaps.
  const a = Math.max(...BURST.map((v) => v[0])), b = Math.min(...BURST.map((v) => v[1]));
  o += `<rect x="${a}" y="184" width="${b - a}" height="${AXIS - 184}" fill="${ROSE}" fill-opacity="0.22"/>`;
  o += BRIEF.map((v) => bar(v, ROSE, 10, 0.55)).join('') + BURST.map((v) => bar(v, ROSE, 13)).join('');
  // Probe window: detector on from the first count to the next arrival.
  o += `<rect x="${PROBE.first}" y="${AXIS - 16}" width="${PROBE.arrival - PROBE.first}" height="16" fill="${MINT}" fill-opacity="0.35"/>`;
  o += `<path d="M${PROBE.arrival} ${PROBED[2]}V${AXIS}" stroke="${AMBER}" stroke-width="2" stroke-dasharray="3 4"/>` + bar(PROBED, AMBER, 12) + `<circle cx="${PROBE.arrival}" cy="${AXIS}" r="5.5" fill="${AMBER}"/>`;
  o += COUNTS.map((x) => mark(x, ink)).join('') + mark(PROBE.first, MINT) + mark(PROBE.second, MINT);
  if (labels) {
    o += text(690, 70, 'spaced counts: all the same', 18, ink, 'middle', 'bold');
    o += text(1035, 70, 'a probe: count, arrival, count', 18, MINT, 'middle', 'bold');
    o += text(776, 350, 'pile-up no count sees', 18, ROSE, 'middle', 'bold');
    o += text(1035, 350, 'is this visitor still here?', 18, AMBER, 'middle', 'bold');
    o += text(X0 + 2, 350, 'time', 14, dim);
  }
  return o;
}

const draw = () => {
  check();
  let s = text(40, 84, 'Equal counts can', 32, ink, 'start', 'bold');
  s += text(40, 121, 'hide a pile-up', 32, ink, 'start', 'bold');
  s += text(40, 168, 'Counts far apart reveal long visits.', 17, ink);
  s += text(40, 192, 'Probes examine short ones. What both', 17, ink);
  s += text(40, 216, 'can miss decides whether a few records', 17, ink);
  s += text(40, 240, 'are enough to promise spare room.', 17, ink);
  s += text(40, 318, 'Each bar is one visit. Schematic, not to scale.', 14, dim);
  return s + scene();
};

const description = 'Banner for a paper on how many counts are needed to promise spare capacity when lengths of stay are unknown. Headline: Equal counts can hide a pile-up. A time line runs from left to right. Three long blue bars, the long visits, run across the whole picture. Three widely spaced white vertical marks, the counts, each cross the same three bars, so they all read the same. Between the second and third marks, six short rose bars overlap in a small stack that no mark touches, labelled "pile-up no count sees"; a few isolated short bars also fall between marks. On the right, two green marks close together form a probe: a first count, then a detector switched on until the next arrival, shown as one amber bar, then a second count that shows whether that visitor is still present. The picture is schematic and shows no data.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">A TIME LINE OF VISITS</div>
  <svg viewBox="460 80 720 256" style="width:100%;height:215px" aria-label="Widely spaced counts cross the same three long visits while a stack of short visits between two counts goes unseen; on the right a close pair of counts brackets one arriving visit.">${scene(false)}</svg>
  <div class="eq">equal counts, hidden pile-up</div>
  <div class="note">schematic · no service data used</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
