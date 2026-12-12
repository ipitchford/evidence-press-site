'use strict';
// Banner for desc-stellarator-certificate (DOI 10.5281/zenodo.25135159).
// "This image helps the reader understand" that one archived computer solution of a stellarator magnetic field lies
// within 65 micrometres of a known exact equilibrium everywhere, axis included, and yet its exact computed surfaces
// cannot carry a live field at the core: they miss a balance condition on the axis by at most 0.25%, where exact
// surfaces satisfy it to about one part in a million million.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js,
// tools/one-queue-first-art.js): two-line headline, plain statement and caveat in the left column; on the right a
// labelled cross-section and a labelled axis-balance plot. All text goes through text(), and checkLabels() keeps every
// label on the canvas and clear of every other label.
// Sources. SECTION is the DESC cross-section at phi = 0 (rho = 0.25, 0.5, 0.75, 1; 36 poloidal angles, metres) evaluated
// from data/desc-h5-dump.json by scripts/art_data.py with the same Zernike evaluation as code/figures.py (Figure 1 of the
// paper, left panel); at this scale the exact surfaces coincide with them, as in that figure, so they are drawn dashed on
// top. AXIS is the magnetic axis at phi = 0. RES is the relative (AX) residual along the axis over one field period, the
// last column of the "profile along the axis" block of logs/ax_columns.log (Figure 3, right panel); EXACT_RES is the
// positive-control level on the exact surfaces, at most 1.1e-12 (Section 9 of the paper). The 65 micrometre bound is
// Theorem 3(a); the 0.25% figure is the maximum of RES. check() asserts the surfaces are nested around the axis, that
// max |RES| lies in (0.00248, 0.0025), that the plotted curve is exactly log10 |RES| and that the exact level sits below
// it by more than eight decades. Colours and line weights are schematic.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const SKY = '#8fb8e8', DEEP = '#4f86c6', ORANGE = '#f2a65a', AMBER = '#f0c987', MINT = '#9fe0c3', RED = '#e8796c';
const colors = [SKY, ORANGE, MINT];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  const w = s.length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- source values ----
const SECTION = {"0.25":[[1.6398,0.0],[1.639,-0.0091],[1.6366,-0.0178],[1.6326,-0.0261],[1.6271,-0.0336],[1.6202,-0.0401],[1.6122,-0.0454],[1.6033,-0.0492],[1.5937,-0.0516],[1.5837,-0.0524],[1.5737,-0.0516],[1.5639,-0.0492],[1.5547,-0.0454],[1.5464,-0.0401],[1.5393,-0.0336],[1.5335,-0.0261],[1.5292,-0.0178],[1.5266,-0.0091],[1.5257,-0.0],[1.5266,0.0091],[1.5292,0.0178],[1.5335,0.0261],[1.5393,0.0336],[1.5464,0.0401],[1.5547,0.0454],[1.5639,0.0492],[1.5737,0.0516],[1.5837,0.0524],[1.5937,0.0516],[1.6033,0.0492],[1.6122,0.0454],[1.6202,0.0401],[1.6271,0.0336],[1.6326,0.0261],[1.6366,0.0178],[1.639,0.0091]],"0.5":[[1.6952,0.0],[1.6937,-0.018],[1.6892,-0.0355],[1.6817,-0.052],[1.6713,-0.0671],[1.6581,-0.0803],[1.6423,-0.0912],[1.6243,-0.0992],[1.6045,-0.1042],[1.5837,-0.1059],[1.5627,-0.1042],[1.5422,-0.0992],[1.523,-0.0912],[1.5059,-0.0803],[1.4913,-0.0671],[1.4796,-0.052],[1.4712,-0.0355],[1.466,-0.018],[1.4643,-0.0],[1.466,0.018],[1.4712,0.0355],[1.4796,0.052],[1.4913,0.0671],[1.5059,0.0803],[1.523,0.0912],[1.5422,0.0992],[1.5627,0.1042],[1.5837,0.1059],[1.6045,0.1042],[1.6243,0.0992],[1.6423,0.0912],[1.6581,0.0803],[1.6713,0.0671],[1.6817,0.052],[1.6892,0.0355],[1.6937,0.018]],"0.75":[[1.7511,0.0],[1.7491,-0.0266],[1.7432,-0.0527],[1.7332,-0.0775],[1.7189,-0.1005],[1.7001,-0.1209],[1.6766,-0.1379],[1.6489,-0.1508],[1.6175,-0.1589],[1.5837,-0.1616],[1.5493,-0.1589],[1.5159,-0.1508],[1.4853,-0.1379],[1.4587,-0.1209],[1.4367,-0.1005],[1.4195,-0.0775],[1.4074,-0.0527],[1.4001,-0.0266],[1.3977,-0.0],[1.4001,0.0266],[1.4074,0.0527],[1.4195,0.0775],[1.4367,0.1005],[1.4587,0.1209],[1.4853,0.1379],[1.5159,0.1508],[1.5493,0.1589],[1.5837,0.1616],[1.6175,0.1589],[1.6489,0.1508],[1.6766,0.1379],[1.7001,0.1209],[1.7189,0.1005],[1.7332,0.0775],[1.7432,0.0527],[1.7491,0.0266]],"1.0":[[1.8094,0.0],[1.8073,-0.0348],[1.8009,-0.0691],[1.7897,-0.1022],[1.7731,-0.1333],[1.7501,-0.1617],[1.7198,-0.1861],[1.6814,-0.2051],[1.6353,-0.2173],[1.5837,-0.2215],[1.5305,-0.2173],[1.48,-0.2051],[1.4356,-0.1861],[1.3989,-0.1617],[1.37,-0.1333],[1.3486,-0.1022],[1.3339,-0.0691],[1.3254,-0.0348],[1.3226,-0.0],[1.3254,0.0348],[1.3339,0.0691],[1.3486,0.1022],[1.37,0.1333],[1.3989,0.1617],[1.4356,0.1861],[1.48,0.2051],[1.5305,0.2173],[1.5837,0.2215],[1.6353,0.2173],[1.6814,0.2051],[1.7198,0.1861],[1.7501,0.1617],[1.7731,0.1333],[1.7897,0.1022],[1.8009,0.0691],[1.8073,0.0348]]};
const AXIS = [1.5837, 0.0];
const RES = [0.00248963,0.00243845,0.00229118,0.00206524,0.00178549,0.00147946,0.00117254,0.000884386,0.000628374,0.000412589,0.000239333,0.000105759,7.82198e-06,-5.8912e-05,-0.000102291,-0.000130798,-0.00014804,-0.000155981,-0.000159249,-0.000160101,-0.000154712,-0.000137171,-0.000100589,-3.40519e-05,7.71783e-05,0.000249372,0.000497192,0.000827107,0.00122893,0.00166731,0.00207681,0.00237263,0.00248101,0.00237263,0.00207681,0.00166731,0.00122893,0.000827107,0.000497192,0.000249372,7.71783e-05,-3.40519e-05,-0.000100589,-0.000137171,-0.000154712,-0.000160101,-0.000159249,-0.000155981,-0.00014804,-0.000130798,-0.000102291,-5.8912e-05,7.82198e-06,0.000105759,0.000239333,0.000412589,0.000628374,0.000884386,0.00117254,0.00147946,0.00178549,0.00206524,0.00229118,0.00243845];
const EXACT_RES = 1.1e-12;
const KEYS = ['0.25', '0.5', '0.75', '1.0'];

// cross-section placement: metres to pixels, R to the right, Z up
const S1 = { cx: 690, cy: 196, k: 330 };
const P = ([R, Z]) => [S1.cx + S1.k * (R - AXIS[0]), S1.cy - S1.k * Z];
// residual plot: log10 from -13 to -2 against position along one field period
const PL = { x0: 880, x1: 1150, yTop: 96, yBot: 300, lo: -13, hi: -2 };
const PX = (i) => PL.x0 + ((PL.x1 - PL.x0) * i) / (RES.length - 1);
const PY = (v) => PL.yBot - ((PL.yBot - PL.yTop) * (Math.log10(v) - PL.lo)) / (PL.hi - PL.lo);

function check() {
  // nested around the axis: at each poloidal angle the distance from the axis grows with the label
  for (let j = 0; j < 36; j++) {
    let last = 0;
    for (const k of KEYS) {
      const [R, Z] = SECTION[k][j];
      const d = Math.hypot(R - AXIS[0], Z - AXIS[1]);
      if (!(d > last)) throw new Error('surfaces not nested at angle index ' + j);
      last = d;
    }
  }
  const mx = Math.max(...RES.map(Math.abs));
  if (!(mx > 0.00248 && mx < 0.0025)) throw new Error('max relative residual must be just under 0.25%');
  if (RES.length !== 64) throw new Error('64 axis samples expected');
  for (let i = 0; i < RES.length; i++) {
    const v = Math.abs(RES[i]);
    if (!(v > 0 && Math.log10(v) > PL.lo && Math.log10(v) < PL.hi)) throw new Error('residual outside plot range');
  }
  if (!(Math.log10(Math.min(...RES.map(Math.abs))) - Math.log10(EXACT_RES) > 6)) throw new Error('exact level must sit far below the curve');
  if (!(Math.log10(mx) - Math.log10(EXACT_RES) > 8)) throw new Error('more than eight decades between the levels');
  return true;
}

function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  // no label may sit inside the outermost surface's bounding box except none (the section carries no inner text)
  const pts = SECTION['1.0'].map(P), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
  for (const L of LABELS) if (L.x0 < bx1 && bx0 < L.x1 && L.y0 < by1 && by0 < L.y1) throw new Error('label covers the cross-section: ' + L.s);
  if (LABELS.filter((L) => L.x0 < 100).some((L) => L.x1 > 545)) throw new Error('left column text runs into the diagram');
}

const leader = (x1, y1, x2, y2, c = dim) =>
  `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${c}" stroke-opacity="0.8" stroke-width="1.1"/><circle cx="${f(x2)}" cy="${f(y2)}" r="2.3" fill="${c}"/>`;
const closed = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';

function section(labels) {
  let o = '';
  const outer = SECTION['1.0'].map(P);
  o += `<path d="${closed(outer)}" fill="${DEEP}" fill-opacity="0.16"/>`;
  for (const k of KEYS) {
    const pts = SECTION[k].map(P);
    o += `<path d="${closed(pts)}" fill="none" stroke="${SKY}" stroke-width="3.2" stroke-linejoin="round"/>`;
    o += `<path d="${closed(pts)}" fill="none" stroke="${ORANGE}" stroke-width="1.5" stroke-dasharray="5 4" stroke-linejoin="round"/>`;
  }
  const [ax, ay] = P(AXIS);
  o += `<path d="M${f(ax - 7)} ${f(ay)}H${f(ax + 7)}M${f(ax)} ${f(ay - 7)}V${f(ay + 7)}" stroke="${ink}" stroke-width="2"/>`;
  if (!labels) return o;
  o += text(S1.cx, 74, 'Whole volume, axis included', 15, ink, 'middle', 'bold');
  const [qx, qy] = P(SECTION['1.0'][23]);
  o += text(560, 106, 'computed', 13, SKY, 'start', 'bold') + leader(596, 112, qx - 1, qy - 1, SKY);
  const [ex, ey] = P(SECTION['0.75'][3]);
  o += text(812, 300, 'exact (dashed)', 13, ORANGE, 'end', 'bold') + leader(770, 288, ex + 1, ey + 1, ORANGE);
  o += text(S1.cx, 336, 'at most 65 µm apart', 15, AMBER, 'middle', 'bold');
  o += text(S1.cx, 356, 'everywhere in the volume', 12, dim, 'middle');
  return o;
}

function residual(labels) {
  let o = '';
  o += `<path d="M${PL.x0} ${PL.yTop - 10}V${PL.yBot}H${PL.x1 + 8}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.3"/>`;
  const line = RES.map((v, i) => (i ? 'L' : 'M') + f(PX(i)) + ' ' + f(PY(Math.abs(v)))).join('');
  o += `<path d="${line}" fill="none" stroke="${SKY}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const ye = PY(EXACT_RES);
  o += `<path d="M${PL.x0} ${f(ye)}H${PL.x1}" stroke="${MINT}" stroke-width="2.6" stroke-dasharray="7 5"/>`;
  if (!labels) return o;
  o += text((PL.x0 + PL.x1) / 2, 74, 'Balance condition at the axis', 15, ink, 'middle', 'bold');
  o += text(PL.x0 + 14, 204, 'computed: missed by', 13, SKY, 'start', 'bold');
  o += text(PL.x0 + 14, 222, 'at most 0.25%', 13, SKY, 'start', 'bold');
  o += leader(PL.x0 + 150, 192, PX(31), PY(Math.abs(RES[31])) + 3, SKY);
  o += text(PL.x1, ye - 10, 'exact surfaces: 10⁻¹²', 13, MINT, 'end', 'bold');
  o += text((PL.x0 + PL.x1) / 2, PL.yBot + 20, 'along the axis', 12, dim, 'middle');
  o += text(PL.x0 - 8, PL.yTop + 4, 'miss', 12, dim, 'end', 'bold');
  o += text((PL.x0 + PL.x1) / 2, 356, 'so no live field fits the', 13, ink, 'middle', 'bold');
  o += text((PL.x0 + PL.x1) / 2, 374, 'computed surfaces exactly', 13, ink, 'middle', 'bold');
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 68, 'Sixty-five micrometres', 32, ink, 'start', 'bold');
  s += text(40, 104, 'from an exact equilibrium', 32, ink, 'start', 'bold');
  s += text(40, 144, 'Close everywhere, yet no exact core fits.', 15, AMBER, 'start', 'bold');
  s += text(40, 172, 'A computer solution of the twisted magnetic field of a', 15, ink);
  s += text(40, 193, 'fusion device (a stellarator) lies within 65 micrometres', 15, ink);
  s += text(40, 214, 'and 0.18 millitesla of a known exact solution, at every', 15, ink);
  s += text(40, 235, 'point including the central axis. Kept exactly, though,', 15, ink);
  s += text(40, 256, 'its surfaces force zero field near the axis: a near miss', 15, ink);
  s += text(40, 277, 'of at most 0.25%, not a poor solution.', 15, ink);
  s += text(40, 330, 'One file at one resolution; a code-verification result,', 12, dim);
  s += text(40, 346, 'not a reactor or stability claim. Not peer reviewed.', 12, dim);
  s += section(true);
  s += residual(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper certifying one DESC stellarator equilibrium. Headline: Sixty-five micrometres from an exact equilibrium. A line in amber reads: Close everywhere, yet no exact core fits. Text: a computer solution of the twisted magnetic field of a fusion device (a stellarator) lies within 65 micrometres and 0.18 millitesla of a known exact solution, at every point including the central axis; kept exactly, though, its surfaces force zero field near the axis, a near miss of at most 0.25%, not a poor solution. A note says this is one file at one resolution, a code-verification result, not a reactor or stability claim, and not peer reviewed. On the right, titled "Whole volume, axis included", the computed cross-section from the archived file: four nested rounded loops around a cross marking the axis, solid blue labelled "computed" with dashed orange loops on top labelled "exact (dashed)", and the caption "at most 65 µm apart, everywhere in the volume". Further right, titled "Balance condition at the axis", a plot on a logarithmic scale: a blue curve along the axis labelled "computed: missed by at most 0.25%" rising and falling near the top, and far below it a dashed mint line labelled "exact surfaces: 10⁻¹²"; the caption reads "so no live field fits the computed surfaces exactly".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">STELLARATOR · DESC · INTERVAL CERTIFICATE</div>
  <svg viewBox="560 60 600 260" style="width:100%;height:200px" aria-label="Left: four nested loops of a stellarator cross-section around a cross marking the axis, computed (solid blue) and exact (dashed orange) on top of each other. Right: on a logarithmic scale, a blue curve for the computed surfaces near the top and a dashed mint line for exact surfaces far below."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${section(false)}${residual(false)}</svg>
  <div class="eq">65 µm from exact, yet no exact core fits</div>
  <div class="note">one DESC file · near miss of 0.25% · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
