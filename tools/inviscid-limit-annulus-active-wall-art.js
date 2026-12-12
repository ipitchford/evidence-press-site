'use strict';
// Banner for inviscid-limit-annulus-active-wall (DOI 10.5281/zenodo.25134155).
// "This image helps the reader understand" that as viscosity shrinks, flow between two fixed circular walls carrying
// small spinning eddies approaches ideal (frictionless) flow even where an eddy touches a wall, while a wall that pushes
// the fluid with a levelling-off force keeps the ideal picture only until a delay (gap divided by the push slope) and
// then lets it fail.
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js,
// tools/one-queue-first-art.js): headline, plain statement and caveat in the left column; on the right two labelled
// annuli and a labelled time axis. All text goes through text(), and checkLabels() keeps every label on the canvas and
// clear of every other label and of the drawings it does not point at.
// Sources. The two annuli follow Figure 1 of the paper (page 4): (a) Theorem N, both walls no slip, eddies on a band that
// rotates rigidly, one eddy touching a wall, thin strips at both walls; (b) Theorem W, an active outer wall with traction
// F(v), a swirl at gap d from it, and a thin layer at that wall after the delay d/a. The time axis is the limit curve of
// Figure 2 of the paper (page 21): the squared error K(t - d/a)+ on 0 <= t <= 1 for the example of Section 11 (rho = 1/2,
// a = P = 1, d = 1/4), with K = 0.753549519719539 and G = 0.623225240140231 as printed in Section "Computational checks"
// and recorded in logs/verify_constants.txt. check() asserts K/2 + G = P, G > P/3, that the swirl ring ends at gap d from
// the outer wall, that the eddies lie in the rigid band with disjoint interiors and that one touches the outer wall, and
// that the drawn curve is exactly K(t - d/a)+ with its kink at the d/a tick. Wall and layer thicknesses, eddy sizes and
// colours are schematic (the paper's figure is "not to scale"); no number is printed on the banner.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const SKY = '#8fb8e8', DEEP = '#4f86c6', RED = '#e8796c', ORANGE = '#f2a65a', AMBER = '#f0c987', MINT = '#9fe0c3';
const colors = [SKY, ORANGE, RED];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  // generous Arial widths: bold about 0.6 em per character, regular about 0.53 em
  const w = s.length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- source values ----
const SRC = { K: 0.753549519719539, G: 0.623225240140231, P: 1, a: 1, d: 0.25, rho: 0.5 };
const DELAY = SRC.d / SRC.a;
// Theorem N geometry in units of the outer radius: a rigid band [BAND, 1] at the outer wall, eddies inside it.
const BAND = 0.66;
const EDDIES = [ // [angle in degrees, screen orientation; centre radius; eddy radius]
  [-40, 0.865, 0.135],   // touches the outer wall: 0.865 + 0.135 = 1
  [70, 0.8, 0.11],
  [160, 0.79, 0.12],
  [245, 0.82, 0.1],
];
const SWIRL = [0.58, 1 - SRC.d]; // Theorem W swirl support in units of the outer radius; outer edge at gap d
const A1 = { cx: 662, cy: 168, R: 82 }, A2 = { cx: 930, cy: 168, R: 82 };
const AX = { x0: 846, x1: 1146, y: 340, h: 52 }; // time axis: t in [0, 1]
const TX = (t) => AX.x0 + (AX.x1 - AX.x0) * t;
const errLimit = (t) => SRC.K * Math.max(t - DELAY, 0);
const TY = (v) => AX.y - (AX.h * v) / errLimit(1);
const CURVE = [0, DELAY, 1].map((t) => [TX(t), TY(errLimit(t))]);
const pol = (A, ang, r) => [A.cx + A.R * r * Math.cos((ang * Math.PI) / 180), A.cy - A.R * r * Math.sin((ang * Math.PI) / 180)];

function check() {
  const { K, G, P, rho } = SRC;
  if (Math.abs(K / 2 + G - P) > 1e-12) throw new Error('K/2 + G must equal P');
  if (!(G > P / 3 && K > 0)) throw new Error('G > P/3 and K > 0 (Theorem W)');
  if (Math.abs(DELAY - 0.25) > 1e-15) throw new Error('delay of the Figure 2 example is d/a = 1/4');
  if (!(SWIRL[0] > rho && Math.abs(1 - SWIRL[1] - SRC.d) < 1e-15)) throw new Error('swirl must lie in (rho, 1) and end at gap d from the outer wall');
  if (!(BAND > rho)) throw new Error('the rigid band lies inside the annulus');
  let touching = 0;
  EDDIES.forEach(([ang, c, r], i) => {
    if (c - r < BAND - 1e-12 || c + r > 1 + 1e-12) throw new Error('eddy ' + i + ' leaves the rigid band');
    if (Math.abs(c + r - 1) < 1e-12) touching++;
    EDDIES.forEach(([ang2, c2, r2], j) => {
      if (j <= i) return;
      const p = pol({ cx: 0, cy: 0, R: 1 }, ang, c), q = pol({ cx: 0, cy: 0, R: 1 }, ang2, c2);
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) < r + r2) throw new Error('eddies ' + i + ' and ' + j + ' overlap');
    });
  });
  if (touching !== 1) throw new Error('exactly one eddy should touch the outer wall');
  // the drawn polyline is K(t - d/a)+ : flat to the d/a tick, then slope K
  if (CURVE[0][1] !== AX.y || CURVE[1][1] !== AX.y || CURVE[1][0] !== TX(DELAY)) throw new Error('error must be zero up to d/a');
  const slope = (AX.y - CURVE[2][1]) / (CURVE[2][0] - CURVE[1][0]);
  const want = (AX.h / errLimit(1)) * K / (AX.x1 - AX.x0);
  if (Math.abs(slope - want) > 1e-9) throw new Error('slope must be K in plot units');
  return true;
}

// Labels may not overlap each other, leave the canvas, or (outside the text column) cross the annuli they do not name.
function checkLabels() {
  for (const L of LABELS) if (L.x0 < 20 || L.x1 > W - 10 || L.y0 < 8 || L.y1 > H - 6) throw new Error('label off canvas: ' + L.s);
  LABELS.forEach((L, i) => LABELS.forEach((M, j) => {
    if (j <= i) return;
    if (L.x0 < M.x1 && M.x0 < L.x1 && L.y0 < M.y1 && M.y0 < L.y1) throw new Error('labels overlap: ' + L.s + ' / ' + M.s);
  }));
  for (const L of LABELS) {
    if (L.x1 <= 540) continue; // the left text column
    for (const A of [A1, A2]) {
      const nx = Math.min(Math.max(A.cx, L.x0), L.x1), ny = Math.min(Math.max(A.cy, L.y0), L.y1);
      const inside = L.x0 > A.cx - 0.5 * A.R && L.x1 < A.cx + 0.5 * A.R && L.y0 > A.cy - 0.3 * A.R && L.y1 < A.cy + 0.3 * A.R;
      if (Math.hypot(nx - A.cx, ny - A.cy) < A.R + 4 && !inside) throw new Error('label crosses an annulus: ' + L.s);
    }
  }
  const left = LABELS.filter((L) => L.x0 < 100);
  if (left.some((L) => L.x1 > 540)) throw new Error('left column text runs into the diagram');
}

const ring = (A, r0, r1, fill, op) =>
  `<path d="M${f(A.cx + A.R * r1)} ${f(A.cy)}A${f(A.R * r1)} ${f(A.R * r1)} 0 1 0 ${f(A.cx - A.R * r1)} ${f(A.cy)}A${f(A.R * r1)} ${f(A.R * r1)} 0 1 0 ${f(A.cx + A.R * r1)} ${f(A.cy)}ZM${f(A.cx + A.R * r0)} ${f(A.cy)}A${f(A.R * r0)} ${f(A.R * r0)} 0 1 1 ${f(A.cx - A.R * r0)} ${f(A.cy)}A${f(A.R * r0)} ${f(A.R * r0)} 0 1 1 ${f(A.cx + A.R * r0)} ${f(A.cy)}Z" fill="${fill}" fill-opacity="${op}" fill-rule="evenodd"/>`;
const circle = (cx, cy, r, stroke, w, op = 1, fill = 'none') =>
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-opacity="${op}"/>`;
const leader = (x1, y1, x2, y2, c = dim) =>
  `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${c}" stroke-opacity="0.8" stroke-width="1.1"/><circle cx="${f(x2)}" cy="${f(y2)}" r="2.3" fill="${c}"/>`;
// small arrowhead tangent to a circle at angle ang (degrees), pointing counterclockwise on screen
function tangentArrow(A, ang, r, c, s = 7) {
  const [x, y] = pol(A, ang, r), t = (ang * Math.PI) / 180;
  const ux = -Math.sin(t), uy = -Math.cos(t), nx = Math.cos(t), ny = -Math.sin(t);
  const p = (a, b) => `${f(x + a * ux + b * nx)} ${f(y + a * uy + b * ny)}`;
  return `<path d="M${p(s, 0)}L${p(-s * 0.7, s * 0.65)}L${p(-s * 0.7, -s * 0.65)}Z" fill="${c}"/>`;
}

// Theorem N: both walls no slip; eddies ride on a rigid band at the outer wall; thin strips at both walls.
function noSlip(labels) {
  const A = A1;
  let o = ring(A, SRC.rho, 1, SKY, 0.1);
  o += ring(A, BAND, 1, SKY, 0.26);
  for (const [ang, c, r] of EDDIES) {
    const [x, y] = pol(A, ang, c);
    o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(A.R * r * 1.35)}" fill="${DEEP}" fill-opacity="0.18"/>`;
    o += circle(x, y, A.R * r, ink, 1, 0.65, DEEP);
    o += tangentArrow({ cx: x, cy: y, R: A.R * r }, 90, 0.55, ink, 3.2);
  }
  o += circle(A.cx, A.cy, A.R - 1.6, RED, 3.2, 0.9) + circle(A.cx, A.cy, A.R * SRC.rho + 1.6, RED, 3.2, 0.9);
  o += circle(A.cx, A.cy, A.R, ink, 1.6, 0.9) + circle(A.cx, A.cy, A.R * SRC.rho, ink, 1.6, 0.9);
  // rotation of the band
  o += tangentArrow(A, 112, 0.83, AMBER, 6) + tangentArrow(A, 292, 0.73, AMBER, 6);
  if (!labels) return o;
  o += text(A.cx, 58, 'No-slip walls', 15, ink, 'middle', 'bold');
  const [ex, ey] = pol(A, 160, 0.79 + 0.12);
  o += text(560, 92, 'eddies', 13, SKY, 'start', 'bold') + leader(596, 97, ex - 2, ey - 3, SKY);
  const [bx, by] = pol(A, 205, 0.73);
  o += text(576, 226, 'rotating', 13, AMBER, 'end', 'bold') + text(576, 242, 'band', 13, AMBER, 'end', 'bold') + leader(580, 230, bx, by, AMBER);
  const [tx, ty] = pol(A, -40, 1);
  o += text(758, 248, 'touches', 13, SKY, 'start', 'bold') + text(758, 264, 'the wall', 13, SKY, 'start', 'bold') + leader(770, 236, tx + 1, ty + 1, SKY);
  const [rx, ry] = pol(A, 268, 1);
  o += text(A.cx, 282, 'boundary layer', 13, RED, 'middle', 'bold') + leader(A.cx, 269, rx, ry + 1, RED);
  o += text(A.cx, 304, 'ideal flow is reached', 12, dim, 'middle');
  return o;
}

// Theorem W: inner no slip; the outer wall pushes the fluid along (traction F(v)); swirl at gap d from it.
function active(labels) {
  const A = A2;
  let o = ring(A, SWIRL[0], SWIRL[1], SKY, 0.34);
  o += `<circle cx="${f(A.cx)}" cy="${f(A.cy)}" r="${f(A.R + 3)}" fill="none" stroke="${ORANGE}" stroke-width="7" stroke-opacity="0.12"/>`;
  o += circle(A.cx, A.cy, A.R, ORANGE, 4.2, 0.95) + circle(A.cx, A.cy, A.R * SRC.rho, ink, 1.6, 0.9);
  for (const ang of [30, 120, 210, 300]) o += tangentArrow(A, ang, 1.12, ORANGE, 7);
  o += tangentArrow(A, 150, (SWIRL[0] + SWIRL[1]) / 2, ink, 4.5) + tangentArrow(A, 330, (SWIRL[0] + SWIRL[1]) / 2, ink, 4.5);
  // the gap d between the swirl and the active wall, at angle 0
  const g0 = A.cx + A.R * SWIRL[1], g1 = A.cx + A.R - 2.5;
  o += `<path d="M${f(g0 + 1)} ${A.cy}H${f(g1)}" stroke="${ink}" stroke-width="1.4"/>`;
  o += `<path d="M${f(g0)} ${A.cy}l6 -3.5v7zM${f(g1 + 1)} ${A.cy}l-6 -3.5v7z" fill="${ink}"/>`;
  if (!labels) return o;
  o += text(A.cx, 58, 'Active outer wall', 15, ink, 'middle', 'bold');
  const [px, py] = pol(A, 30, 1.12);
  o += text(1036, 86, 'wall push F(v)', 13, ORANGE, 'start', 'bold') + leader(1040, 92, px + 4, py - 2, ORANGE);
  o += text(1040, 172, 'gap d', 13, ink, 'start', 'bold');
  const [sx, sy] = pol(A, 228, SWIRL[1] - 0.04);
  o += text(842, 268, 'swirl', 13, SKY, 'middle', 'bold') + leader(852, 256, sx, sy, SKY);
  return o;
}

function timeAxis() {
  let o = '';
  o += `<path d="M${AX.x0} ${AX.y}H${AX.x1 + 10}M${AX.x0} ${AX.y}V${AX.y - AX.h - 12}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.3"/>`;
  o += `<path d="M${AX.x1 + 14} ${AX.y}l-8 -4v8z" fill="${dim}"/><path d="M${AX.x0} ${AX.y - AX.h - 16}l-4 8h8z" fill="${dim}"/>`;
  const [k0, k1, k2] = CURVE;
  o += `<path d="M${f(k0[0])} ${f(k0[1])}L${f(k1[0])} ${f(k1[1])}" stroke="${MINT}" stroke-width="3" stroke-linecap="round"/>`;
  o += `<path d="M${f(k1[0])} ${f(k1[1])}L${f(k2[0])} ${f(k2[1])}" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`;
  o += `<path d="M${f(k1[0])} ${AX.y - 6}V${AX.y + 6}" stroke="${ink}" stroke-width="1.6"/>`;
  o += text(AX.x0 - 8, AX.y - AX.h + 4, 'error', 13, dim, 'end', 'bold');
  o += text(k1[0], AX.y + 20, 'd/a', 13, ink, 'middle', 'bold');
  o += text(AX.x1 + 18, AX.y + 5, 'time', 12, dim, 'start');
  o += text(1010, 300, 'error grows', 13, RED, 'end', 'bold');
  o += text(TX(0.12), AX.y - 10, 'ideal', 12, MINT, 'middle', 'bold');
  o += text(1010, 384, 'delay = gap ÷ push slope', 13, ink, 'middle', 'bold');
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 68, 'When does a thin fluid', 32, ink, 'start', 'bold');
  s += text(40, 104, 'forget its walls?', 32, ink, 'start', 'bold');
  s += text(40, 144, 'Exactly on time, until a pushing wall makes it late.', 15, AMBER, 'start', 'bold');
  s += text(40, 172, 'As viscosity shrinks, flow between two fixed circular', 15, ink);
  s += text(40, 193, 'walls carrying small spinning eddies approaches ideal,', 15, ink);
  s += text(40, 214, 'frictionless flow, even where an eddy touches a wall.', 15, ink);
  s += text(40, 235, 'If the outer wall pushes the fluid with a force that', 15, ink);
  s += text(40, 256, 'levels off, the ideal picture holds until the gap', 15, ink);
  s += text(40, 277, 'divided by the push slope, and then fails.', 15, ink);
  s += text(40, 330, 'Exact results for special flows in an annulus; the', 12, dim);
  s += text(40, 346, 'general question for ordinary walls remains open.', 12, dim);
  s += noSlip(true);
  s += active(true);
  s += timeAxis();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on the inviscid limit in an annulus. Headline: When does a thin fluid forget its walls? A line in amber reads: Exactly on time, until a pushing wall makes it late. Text: as viscosity shrinks, flow between two fixed circular walls carrying small spinning eddies approaches ideal, frictionless flow, even where an eddy touches a wall; if the outer wall pushes the fluid with a force that levels off, the ideal picture holds until the gap divided by the push slope, and then fails. A note says these are exact results for special flows in an annulus, and that the general question for ordinary walls remains open. On the right, following Figure 1 of the paper, two annuli side by side. The left one, titled "No-slip walls", has thin red rims at both circles labelled "boundary layer", a pale blue band near the outer wall labelled "rotating band" with amber arrows, and four small dark blue disks labelled "eddies", one of them touching the outer wall and labelled "touches the wall"; below it, "ideal flow is reached". The right one, titled "Active outer wall", has a thick orange outer rim with orange arrows along it labelled "wall push F(v)", a pale blue ring labelled "swirl", and a short double arrow between the ring and the orange rim labelled "gap d". Below it, following the limit curve of Figure 2 of the paper, a small time axis labelled "error" and "time": a mint line marked "ideal" stays at zero up to a tick labelled "d/a", then a red line labelled "error grows" rises steadily. A caption reads "delay = gap ÷ push slope". No numbers are shown.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">INVISCID LIMIT · BOUNDARY LAYERS · ACTIVE WALL</div>
  <svg viewBox="560 60 500 216" style="width:100%;height:200px" aria-label="Two annuli side by side: on the left, small dark blue eddies on a pale band with thin red rims at both walls, one eddy touching the outer wall; on the right, a pale blue swirl ring separated by a gap from a thick orange outer wall with arrows along it."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${noSlip(false)}${active(false)}</svg>
  <div class="eq">when does a thin fluid forget its walls?</div>
  <div class="note">exact delay d/a at an active wall · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
