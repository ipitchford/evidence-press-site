'use strict';
// Banner for rayleigh-benard-wall-response (DOI 10.5281/zenodo.25110764).
// "This image helps the reader understand" why a temperature that is only known to be bounded can push extra heat
// through the slow layer next to a rigid wall: stacked bands of ripples sit above a flat warm plate, each band closer to
// the plate and with ripples five times finer than the one above, and their effects add up in a faint glow along the plate.
// Source: the extremal fields of Theorem 6 of the paper, drawn schematically in its Figure 2. The temperature is
// theta(x, y) = sum_j D(lambda_j y) cos(lambda_j x) with lambda_j = 5^j (period 2 pi, beta = 5 > 4) and forcing layers
// [1/lambda_j, 2/lambda_j]; heights are on a logarithmic scale as in Figure 2. check() asserts the frequency ratio, that the
// layers are disjoint and below mid-depth, that every band is drawn exactly at the logarithmic image of its layer with
// period proportional to 1/lambda_j, and that the recorded fluxes in evidence/check_flux.out grow with the number of layers.
// The ripple profile inside a band is a schematic bump in place of D, whose shape depends on a cut-off function.
// No numbers or text appear in the banner. House style: dark ground, soft mint, rose and amber ink.
const GROUND = '#1a1420', ink = '#f4f0e8';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;

// ---- Theorem 6: frequencies and forcing layers (unit slab, horizontal period 2 pi) ----
const BETA = 5, J = 3;
const LAMBDA = Array.from({ length: J }, (_, j) => BETA * 5 ** j);          // 5, 25, 125
const LAYERS = LAMBDA.map((l) => [1 / l, 2 / l]);                            // [1/lambda_j, 2/lambda_j]
// Recorded normalised fluxes F_J (slab) for J = 1..7, evidence/check_flux.out, section C.
const RECORDED_F = [0.41325, 0.63771, 0.82703, 0.98496, 1.12563, 1.25223, 1.36863];

// ---- layout: u = log_5(1/z) grows towards the plate; the plate sits below the last layer, as in Figure 2 ----
const U_TOP = 0.25, U_PLATE = 3.75, PLATE_Y = 372;
const SCALE = PLATE_Y / (U_PLATE - U_TOP);
const yOf = (z) => (Math.log(1 / z) / Math.log(5) - U_TOP) * SCALE;
const PERIOD = LAMBDA.map((l) => (W * BETA) / (l * 5));                       // one horizontal period 2 pi spans W: 240, 48, 9.6 px
const BANDS = LAYERS.map(([lo, hi], j) => ({ top: yOf(hi), bottom: yOf(lo), period: PERIOD[j], color: colors[j] }));

function check() {
  if (!(BETA > 4)) throw new Error('Theorem 6 needs beta > 4');
  for (let j = 1; j < J; j++) {
    if (Math.abs(LAMBDA[j] / LAMBDA[j - 1] - 5) > 1e-12) throw new Error('each band must be five times finer');
    if (!(LAYERS[j][1] < LAYERS[j - 1][0])) throw new Error('forcing layers must be disjoint and ordered towards the wall');
    if (Math.abs(BANDS[j - 1].period / BANDS[j].period - 5) > 1e-9) throw new Error('drawn periods must shrink by five');
    if (!(BANDS[j].top > BANDS[j - 1].bottom)) throw new Error('drawn bands must not overlap');
  }
  if (!(LAYERS[0][1] <= 0.5)) throw new Error('layers must lie below mid-depth');
  for (let j = 0; j < J; j++) {
    const b = BANDS[j], [lo, hi] = LAYERS[j];
    const want = [(Math.log(1 / hi) / Math.log(5) - U_TOP) * SCALE, (Math.log(1 / lo) / Math.log(5) - U_TOP) * SCALE];
    if (Math.abs(b.top - want[0]) > 1e-9 || Math.abs(b.bottom - want[1]) > 1e-9) throw new Error('band not at the image of its layer');
    if (!(b.top > 0 && b.bottom < PLATE_Y - 60)) throw new Error('bands must sit above the plate glow');
    if (Math.abs(W / b.period - LAMBDA[j]) > 1e-9) throw new Error('band must show lambda_j periods across the banner');
  }
  // the premise of the picture: more layers give more flux near the wall (recorded, Theorem 6 lower bound)
  for (let k = 0; k < RECORDED_F.length; k++) {
    if (k > 0 && !(RECORDED_F[k] > RECORDED_F[k - 1])) throw new Error('recorded fluxes must increase with J');
    if (!(RECORDED_F[k] >= Math.sqrt((k + 1) / 6) - 1)) throw new Error('recorded flux below sqrt(J/6) - 1');
  }
}

// ---- drawing ----
const f = (v) => v.toFixed(2);

// one band: soft vertical stripes following cos(lambda_j x) inside a bump profile, and two ripple lines of the same period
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

function scene(id) {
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

const draw = () => {
  check();
  const s = scene('rbw');
  if (/<(text|tspan|title|desc|foreignObject)\b/.test(s)) throw new Error('the banner carries no text or numbers');
  return s;
};

const description = 'Banner for a paper on how much heat a convecting fluid layer can carry through the slow layer next to a rigid heated wall. On a dark ground, a flat warm plate runs along the bottom edge with a faint glow just above it. Three horizontal bands of ripples are stacked above the plate. The highest band, in pale green, has broad ripples; the band below it, in rose, sits closer to the plate and its ripples are five times finer; the lowest band, in amber, is closer still and five times finer again. The bands follow the extremal temperature fields of the paper, in which each finer layer of ripples sits nearer the wall and adds to the heat its slow flow carries close to the wall. There are no numbers or words.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">RAYLEIGH–BÉNARD CONVECTION · NO-SLIP WALLS · HEAT TRANSPORT</div>
  <svg viewBox="150 20 887 380" style="width:100%;height:200px" aria-label="Three bands of ripples stacked above a flat warm plate, each band closer to the plate and with ripples five times finer than the one above, and a faint glow along the plate."><rect width="${W}" height="${H}" fill="${GROUND}"/>${scene('rbt')}</svg>
  <div class="eq">how much heat can pass near the wall?</div>
  <div class="note">exact logarithmic loss · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
