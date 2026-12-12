'use strict';
// Banner for rayleigh-benard-wall-response (DOI 10.5281/zenodo.25110764).
// "This image helps the reader understand" why a temperature that is only known to be bounded can push extra heat
// through the slow layer next to a rigid wall: stacked bands of ripples sit above a heated wall, each band closer to the
// wall and with ripples five times finer than the one above, and their effects add up in a thin zone just above the wall.
// Source: the extremal fields of Theorem 6 of the paper, drawn schematically in its Figure 2. The temperature is
// theta(x, y) = sum_j D(lambda_j y) cos(lambda_j x) with lambda_j = 5^j (period 2 pi, beta = 5 > 4) and forcing layers
// [1/lambda_j, 2/lambda_j]; heights are on a logarithmic scale as in Figure 2. check() asserts the frequency ratio, that the
// layers are disjoint and below mid-depth, that every band is drawn exactly at the logarithmic image of its layer with
// period proportional to 1/lambda_j, and that the recorded fluxes in evidence/check_flux.out grow with the number of layers.
// The banner diagram shows a horizontal window of one period of the broadest layer, so the bands hold exactly 1, 5 and 25
// ripples; the zone above the wall draws the sum of the three cosines, g(x) of Figure 2, to which the layers' responses
// add near the wall. The ripple line inside a band is schematic in place of D, whose shape depends on a cut-off function;
// the gap between the deepest layer and the wall is schematic (the wall is at height zero).
// Layout: the house layout of the banners since late September (headline, plain-English finding and caveat on the left,
// labelled diagram on the right). Words are taken from the release page; the only numbers are the page's own.
// The thumbnail keeps the earlier full-width ripple scene unchanged.
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2', LILAC = '#cdb8f4', PEACH = '#f5b994';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- Theorem 6: frequencies and forcing layers (unit slab, horizontal period 2 pi) ----
const BETA = 5, J = 3;
const LAMBDA = Array.from({ length: J }, (_, j) => BETA * 5 ** j);          // 5, 25, 125
const LAYERS = LAMBDA.map((l) => [1 / l, 2 / l]);                            // [1/lambda_j, 2/lambda_j]
// Recorded normalised fluxes F_J (slab) for J = 1..7, evidence/check_flux.out, section C.
const RECORDED_F = [0.41325, 0.63771, 0.82703, 0.98496, 1.12563, 1.25223, 1.36863];
const log5inv = (z) => Math.log(1 / z) / Math.log(5);

// ---- thumbnail layout: u = log_5(1/z) grows towards the plate; the plate sits below the last layer, as in Figure 2 ----
const U_TOP = 0.25, U_PLATE = 3.75, PLATE_Y = 372;
const SCALE = PLATE_Y / (U_PLATE - U_TOP);
const yOf = (z) => (log5inv(z) - U_TOP) * SCALE;
const PERIOD = LAMBDA.map((l) => (W * BETA) / (l * 5));                       // one horizontal period 2 pi spans W: 240, 48, 9.6 px
const BANDS = LAYERS.map(([lo, hi], j) => ({ top: yOf(hi), bottom: yOf(lo), period: PERIOD[j], color: colors[j] }));

// ---- banner layout: the same logarithmic heights, compressed into the diagram on the right ----
const BX0 = 560, BX1 = 960;                                                   // diagram width: one period of the broadest layer
const PX_PER_2PI = (BX1 - BX0) * LAMBDA[0];                                   // a full horizontal period 2 pi would span 2000 px
const BU_TOP = log5inv(LAYERS[0][1]), BY_TOP = 66;                            // top of the broadest layer
const BU_ZONE = [3.25, 3.6], BU_WALL = 3.85, WALL_Y = 326;                    // zone near height delta, and the wall (schematic gap)
const BSCALE = (WALL_Y - BY_TOP) / (BU_WALL - BU_TOP);
const byOf = (u) => BY_TOP + (u - BU_TOP) * BSCALE;
const BCOLORS = [MINT, SKY, LILAC];
const BBANDS = LAYERS.map(([lo, hi], j) => ({ top: byOf(log5inv(hi)), bottom: byOf(log5inv(lo)), period: PX_PER_2PI / LAMBDA[j], color: BCOLORS[j] }));
const ZONE = { top: byOf(BU_ZONE[0]), bottom: byOf(BU_ZONE[1]) };
const BAND_NAMES = ['broad ripples', 'five times finer', 'five times finer again'];
const ARROW_X = [780, 860, 940];                                              // where each band's effect is carried down to the zone
const RIGHT_X = 990;                                                          // right-hand label column

function check() {
  if (!(BETA > 4)) throw new Error('Theorem 6 needs beta > 4');
  for (let j = 1; j < J; j++) {
    if (Math.abs(LAMBDA[j] / LAMBDA[j - 1] - 5) > 1e-12) throw new Error('each band must be five times finer');
    if (!(LAYERS[j][1] < LAYERS[j - 1][0])) throw new Error('forcing layers must be disjoint and ordered towards the wall');
    if (Math.abs(BANDS[j - 1].period / BANDS[j].period - 5) > 1e-9) throw new Error('drawn periods must shrink by five');
    if (!(BANDS[j].top > BANDS[j - 1].bottom)) throw new Error('drawn bands must not overlap');
    if (Math.abs(BBANDS[j - 1].period / BBANDS[j].period - 5) > 1e-9) throw new Error('banner periods must shrink by five');
    if (!(BBANDS[j].top > BBANDS[j - 1].bottom)) throw new Error('banner bands must not overlap');
  }
  if (!(LAYERS[0][1] <= 0.5)) throw new Error('layers must lie below mid-depth');
  for (let j = 0; j < J; j++) {
    const [lo, hi] = LAYERS[j];
    const b = BANDS[j];
    const want = [(log5inv(hi) - U_TOP) * SCALE, (log5inv(lo) - U_TOP) * SCALE];
    if (Math.abs(b.top - want[0]) > 1e-9 || Math.abs(b.bottom - want[1]) > 1e-9) throw new Error('band not at the image of its layer');
    if (!(b.top > 0 && b.bottom < PLATE_Y - 60)) throw new Error('bands must sit above the plate glow');
    if (Math.abs(W / b.period - LAMBDA[j]) > 1e-9) throw new Error('band must show lambda_j periods across the banner');
    // the banner diagram: same logarithmic image, lambda_j periods per horizontal period 2 pi
    const bb = BBANDS[j];
    const bwant = [BY_TOP + (log5inv(hi) - BU_TOP) * BSCALE, BY_TOP + (log5inv(lo) - BU_TOP) * BSCALE];
    if (Math.abs(bb.top - bwant[0]) > 1e-9 || Math.abs(bb.bottom - bwant[1]) > 1e-9) throw new Error('banner band not at the image of its layer');
    if (Math.abs(PX_PER_2PI / bb.period - LAMBDA[j]) > 1e-9) throw new Error('banner band must show lambda_j periods per period 2 pi');
    if (Math.abs((BX1 - BX0) / bb.period - 5 ** j) > 1e-9) throw new Error('banner window must hold 1, 5 and 25 ripples');
    if (!(ARROW_X[j] > BX0 && ARROW_X[j] < BX1)) throw new Error('arrow outside the diagram');
  }
  // the zone near height delta lies below the deepest layer and above the wall
  if (!(BU_ZONE[0] > log5inv(LAYERS[J - 1][0]) && BU_ZONE[1] < BU_WALL)) throw new Error('zone must lie between the deepest layer and the wall');
  if (!(ZONE.top > BBANDS[J - 1].bottom + 8 && ZONE.bottom < WALL_Y - 8)) throw new Error('drawn zone must sit clear of the bands and the wall');
  if (!(BBANDS[0].top >= 64)) throw new Error('room for the top band label');
  // the premise of the picture: more layers give more flux near the wall (recorded, Theorem 6 lower bound)
  for (let k = 0; k < RECORDED_F.length; k++) {
    if (k > 0 && !(RECORDED_F[k] > RECORDED_F[k - 1])) throw new Error('recorded fluxes must increase with J');
    if (!(RECORDED_F[k] >= Math.sqrt((k + 1) / 6) - 1)) throw new Error('recorded flux below sqrt(J/6) - 1');
  }
}

// ---- drawing ----
const f = (v) => v.toFixed(2);
const g1 = (v) => v.toFixed(1);

// thumbnail band: soft vertical stripes following cos(lambda_j x) inside a bump profile, and two ripple lines of the same period
function band(id, j, b) {
  const h = b.bottom - b.top, P = b.period;
  let d = `<linearGradient id="${id}-s${j}" x1="0" y1="0" x2="1" y2="0">`;
  for (let k = 0; k <= 8; k++) {
    const t = k / 8, c = (1 + Math.cos(2 * Math.PI * t)) / 2;
    d += `<stop offset="${f(t)}" stop-color="${b.color}" stop-opacity="${f(0.05 + 0.5 * c)}"/>`;
  }
  d += '</linearGradient>';
  d += `<pattern id="${id}-p${j}" patternUnits="userSpaceOnUse" x="0" y="0" width="${f(P)}" height="${f(h)}"><rect width="${f(P)}" height="${f(h)}" fill="url(#${id}-s${j})"/></pattern>`;
  d += `<linearGradient id="${id}-v${j}" x1="0" y1="0" x2="0" y2="1">`;
  for (let k = 0; k <= 8; k++) {
    const t = k / 8, w = Math.sin(Math.PI * t) ** 2;
    d += `<stop offset="${f(t)}" stop-color="#fff" stop-opacity="${f(w)}"/>`;
  }
  d += '</linearGradient>';
  d += `<mask id="${id}-m${j}" maskUnits="userSpaceOnUse" x="0" y="${f(b.top)}" width="${W}" height="${f(h)}"><rect x="0" y="${f(b.top)}" width="${W}" height="${f(h)}" fill="url(#${id}-v${j})"/></mask>`;
  let o = `<rect x="0" y="${f(b.top)}" width="${W}" height="${f(h)}" fill="url(#${id}-p${j})" mask="url(#${id}-m${j})"/>`;
  // ripple lines: parallel in-phase sines of period P (smooth quadratic segments), strongest mid-band
  const amp = Math.min(0.2 * P, 0.11 * h);
  for (const frac of [0.22, 0.4, 0.58, 0.76]) {
    const y0 = b.top + frac * h, w = Math.sin(Math.PI * frac) ** 2;
    let p = `M0 ${f(y0)}Q${f(P / 4)} ${f(y0 - 2 * amp * w)} ${f(P / 2)} ${f(y0)}`;
    for (let x = P; x <= W + P; x += P / 2) p += `T${f(x)} ${f(y0)}`;
    o += `<path d="${p}" fill="none" stroke="${b.color}" stroke-opacity="${f(0.2 + 0.6 * w)}" stroke-width="${f(0.9 + 0.6 * w)}" stroke-linejoin="round"/>`;
  }
  return [d, o];
}

// the full-width ripple scene used by the thumbnail
function thumbScene(id) {
  let defs = `<linearGradient id="${id}-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AMBER}" stop-opacity="0"/><stop offset="0.7" stop-color="${AMBER}" stop-opacity="0.16"/><stop offset="1" stop-color="${ROSE}" stop-opacity="0.34"/></linearGradient>`;
  defs += `<linearGradient id="${id}-plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AMBER}" stop-opacity="0.85"/><stop offset="1" stop-color="#b86a4a" stop-opacity="0.9"/></linearGradient>`;
  let body = '';
  BANDS.forEach((b, j) => { const [d, o] = band(id, j, b); defs += d; body += o; });
  let o = `<defs>${defs}</defs>`;
  o += `<rect x="0" y="${PLATE_Y - 70}" width="${W}" height="70" fill="url(#${id}-glow)"/>`;
  o += body;
  o += `<rect x="0" y="${PLATE_Y}" width="${W}" height="${H - PLATE_Y}" fill="url(#${id}-plate)"/>`;
  o += `<line x1="0" y1="${PLATE_Y}" x2="${W}" y2="${PLATE_Y}" stroke="${ink}" stroke-opacity="0.8" stroke-width="2"/>`;
  return o;
}

// a polyline through y = mid - amp * h(theta) across the diagram window, one point per pixel
function wave(mid, amp, h) {
  let p = '';
  for (let x = BX0; x <= BX1; x++) {
    const theta = ((x - BX0) / PX_PER_2PI) * 2 * Math.PI;
    p += `${x === BX0 ? 'M' : 'L'}${x} ${g1(mid - amp * h(theta))}`;
  }
  return p;
}

function arrowDown(x, y0, y1, color, opacity, width) {
  return `<path d="M${x} ${g1(y0)}V${g1(y1 - 7)}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}" fill="none"/>`
    + `<path d="M${x - 4.5} ${g1(y1 - 8)}L${x} ${g1(y1)}L${x + 4.5} ${g1(y1 - 8)}Z" fill="${color}" fill-opacity="${opacity}"/>`;
}

// the banner diagram: three bands at the logarithmic heights of their layers above a heated wall
function bannerScene() {
  let o = `<defs><linearGradient id="rbw-heat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PEACH}" stop-opacity="0.42"/><stop offset="1" stop-color="${PEACH}" stop-opacity="0"/></linearGradient></defs>`;
  // arrows from each band down to the zone near the wall (under the bands)
  BBANDS.forEach((b, j) => { o += arrowDown(ARROW_X[j], b.bottom + 2, ZONE.top - 2, b.color, 0.75, 1.4); });
  // the bands: lambda_j ripples per period 2 pi, the same height in every band (the temperature stays bounded)
  BBANDS.forEach((b, j) => {
    const h = b.bottom - b.top, mid = (b.top + b.bottom) / 2;
    o += `<rect x="${BX0}" y="${f(b.top)}" width="${BX1 - BX0}" height="${f(h)}" rx="6" fill="${b.color}" fill-opacity="0.11" stroke="${b.color}" stroke-opacity="0.45" stroke-width="1"/>`;
    o += `<path d="${wave(mid, 0.3 * h, (t) => Math.cos(LAMBDA[j] * t))}" fill="none" stroke="${b.color}" stroke-width="2.2" stroke-linejoin="round"/>`;
  });
  // the zone near the wall: the layers' responses add up to g(x) = sum of the three cosines
  const zh = ZONE.bottom - ZONE.top, zmid = (ZONE.top + ZONE.bottom) / 2;
  o += `<rect x="${BX0}" y="${f(ZONE.top)}" width="${BX1 - BX0}" height="${f(zh)}" rx="5" fill="${ROSE}" fill-opacity="0.16" stroke="${ROSE}" stroke-opacity="0.5" stroke-width="1"/>`;
  o += `<path d="${wave(zmid, 0.13 * zh, (t) => LAMBDA.reduce((s, l) => s + Math.cos(l * t), 0))}" fill="none" stroke="${ROSE}" stroke-width="1.8" stroke-linejoin="round"/>`;
  // the heated wall: a solid line with hatching and warmth below it
  o += `<rect x="${BX0 - 6}" y="${WALL_Y}" width="${BX1 - BX0 + 12}" height="26" fill="url(#rbw-heat)"/>`;
  let hatch = '';
  for (let x = BX0 + 6; x <= BX1 + 6; x += 10) hatch += `M${x} ${WALL_Y + 1}L${x - 10} ${WALL_Y + 13}`;
  o += `<path d="${hatch}" stroke="${PEACH}" stroke-opacity="0.8" stroke-width="1.4" fill="none"/>`;
  o += `<line x1="${BX0 - 6}" y1="${WALL_Y}" x2="${BX1 + 6}" y2="${WALL_Y}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  // finer and closer: one arrow down the right edge of the stack
  const yA = (BBANDS[0].top + BBANDS[0].bottom) / 2, yB = (BBANDS[J - 1].top + BBANDS[J - 1].bottom) / 2;
  o += arrowDown(RIGHT_X, yA, yB, ink, 0.85, 1.8);
  // labels
  BBANDS.forEach((b, j) => { o += text(BX0, f(b.top - 8), BAND_NAMES[j], 12.5, b.color, 'start', 'bold'); });
  const yMid = (yA + yB) / 2;
  o += text(RIGHT_X + 14, f(yMid - 4), 'finer and closer', 13, ink, 'start', 'bold');
  o += text(RIGHT_X + 14, f(yMid + 13), 'to the wall', 13, ink, 'start', 'bold');
  o += text(RIGHT_X + 14, f(zmid + 4.5), 'their effects add up', 13, ROSE, 'start', 'bold');
  o += text(RIGHT_X + 14, WALL_Y + 4.5, 'heated wall', 13, PEACH, 'start', 'bold');
  o += text(BX0, WALL_Y + 38, 'heights on a logarithmic scale', 12, dim);
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Heat near a rigid wall,', 32, ink, 'start', 'bold');
  s += text(40, 108, 'layer by layer', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Fluid cannot slide along a rigid wall, so heat', 15, ink);
  s += text(40, 173, 'must pass through thin, slowly moving layers.', 15, ink);
  s += text(40, 194, 'If the temperature is known only to be bounded,', 15, ink);
  s += text(40, 215, 'estimates of the heat carried near the wall lose', 15, ink);
  s += text(40, 236, 'a logarithmic factor, and no more. The worst', 15, ink);
  s += text(40, 257, 'cases stack ripples, finer the nearer the wall.', 15, ink);
  s += text(40, 316, 'These are snapshots: whether temperatures produced', 12, dim);
  s += text(40, 332, 'by the flow over time can do this is not decided.', 12, dim);
  s += text(40, 348, 'No exponent in the bounds on heat transport is improved.', 12, dim);
  s += bannerScene();
  return s;
};

const description = 'Banner for a paper on how much heat a convecting fluid layer can carry through the slow layer next to a rigid heated wall. Headline: Heat near a rigid wall, layer by layer. Text: fluid cannot slide along a rigid wall, so heat must pass through thin, slowly moving layers; if the temperature is known only to be bounded, estimates of the heat carried near the wall lose a logarithmic factor, and no more; the worst cases stack ripples, finer the nearer the wall. A note says that these are snapshots, that whether temperatures produced by the flow over time can do this is not decided, and that no exponent in the bounds on heat transport is improved. On the right, a diagram with heights on a logarithmic scale: a solid hatched wall along the bottom, labelled "heated wall". Above it three translucent horizontal bands each hold a wave. The top band, in pale green and labelled "broad ripples", holds one long ripple; the middle band, in blue and labelled "five times finer", sits closer to the wall and holds five ripples in the same width; the lowest band, in lilac and labelled "five times finer again", is closer still, with five ripples for each one in the band above. An arrow down the right of the bands is labelled "finer and closer to the wall". Thin arrows run down from each band to a rose strip just above the wall, labelled "their effects add up", which holds the jagged sum of the three waves. The bands follow the extremal temperature fields of Theorem 6, drawn in Figure 2 of the paper.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">RAYLEIGH–BÉNARD CONVECTION · NO-SLIP WALLS · HEAT TRANSPORT</div>
  <svg viewBox="150 20 887 380" style="width:100%;height:200px" aria-label="Three bands of ripples stacked above a flat warm plate, each band closer to the plate and with ripples five times finer than the one above, and a faint glow along the plate."><rect width="${W}" height="${H}" fill="${GROUND}"/>${thumbScene('rbt')}</svg>
  <div class="eq">how much heat can pass near the wall?</div>
  <div class="note">exact logarithmic loss · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
