'use strict';
// Banner for lorentzian-graviton-finite-energy-consistency (DOI 10.5281/zenodo.24767903).
// "This image helps the reader understand" that a positive graviton propagator allows its inverse only a fixed budget
// of absorption, set by the weight of its massless pole (Proposition 1), and that the printed zero-cutoff flow of ALR
// scheme (iii) spends that whole budget, and more than half as much again, on the single energy band from one to three
// Planck masses: the cumulative cost times the residue R = 1/Z crosses the unit-weight ceiling 0.375 at 1.1264 M_Pl and
// the pole-alone ceiling 1 at 1.9837 M_Pl (numerical), and rises by more than 1.558 between 1 and 3 M_Pl (exact
// rational certificate). On the spacelike side the integrated inverse crosses zero at 1.2496 M_Pl while the inverse of
// the positive reconstruction stays positive: the omitted spacelike pole (Section 4, Figure 1B).
// Sources: manuscript.tex Proposition 1, alr.tex Eqs. (alrcost), (finitecertificate), (alrH) and Figure 1;
// results/ordinary-check_alr.txt (crossings 1.126413183991 and 1.983663355936; pole 1.249594408266; residue
// 1.583727413975), results/ordinary-check_consequences.txt (band 1-3 full cost 1.558495477536) and
// results/ordinary-certify_band.txt (exact bounds). Curve points are the paper's own manuscript/make_figure.py
// functions cost(e) and subtracted(x) (256-point Gauss-Legendre), evaluated by the release stage-b curve.py and
// rounded to 6 decimals: evaluations of the printed flow, not data. Nothing on the banner is schematic except the
// bracket glyphs.
// Reference: finite-sample-affine-diversification (one shared chart carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const FLOW = '#f0c987', POS = '#9fd3ff', OVER = '#f2a7b5';
const colors = [FLOW, POS, OVER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => (+v).toFixed(1);
const MPL = 'M<tspan baseline-shift="sub" font-size="70%">Pl</tspan>';

// Source values.
const Z = 1.6;                                     // ALR Eq. (74); massless residue R = 1/Z
const UNIT_CEIL = (Z - 1) / Z;                     // unit total weight: C(S) <= Z - 1, i.e. C R <= 0.375
const POLE_CEIL = 1;                               // pole alone: C(S) <= Z, i.e. C R <= 1
const X_UNIT = 1.126413183991;                     // results/ordinary-check_alr.txt
const X_POLE = 1.983663355936;                     // results/ordinary-check_alr.txt
const SQRT_L = 1.249594408266;                     // results/ordinary-check_alr.txt (spacelike pole)
const MASS_RATIO = 1.583727413975;                 // results/ordinary-check_alr.txt (minus pole residue x Z)
const BAND_FULL = 1.558495477536;                  // results/ordinary-check_consequences.txt (band 1-3, quadrature)
const CERT_LO = [11771577479402533179886054776545n, 7553910119719390437434456014848n]; // results/ordinary-certify_band.txt
const CERT_HI = [2943473043680697120717101943325n, 1888477529929847609358614003712n];
const CERT_DEC = ['1.558342274', '1.558648699'];   // cost_decimal_outward
// make_figure.py cost(e) = C(e^2)/Z on e = 0, 0.05, ..., 3.00 (M_Pl).
const C = [0, 0.000809, 0.003234, 0.007269, 0.012904, 0.020128, 0.028922, 0.039268, 0.051142, 0.064517, 0.079365,
  0.095654, 0.11335, 0.132416, 0.152816, 0.174508, 0.197453, 0.221607, 0.246928, 0.273373, 0.300897, 0.329456,
  0.359005, 0.389501, 0.4209, 0.453158, 0.486233, 0.520082, 0.554665, 0.589941, 0.62587, 0.662416, 0.699539, 0.737206,
  0.775379, 0.814027, 0.853117, 0.892617, 0.932497, 0.972729, 1.013285, 1.054139, 1.095264, 1.136638, 1.178237,
  1.22004, 1.262024, 1.30417, 1.34646, 1.388875, 1.431398, 1.474013, 1.516705, 1.559458, 1.602259, 1.645096,
  1.687955, 1.730825, 1.773694, 1.816553, 1.859392];
const eOf = (k) => 0.05 * k;
// make_figure.py: 1 - subtracted(x^2) (integrated inverse / Zx) and the inverse of the positive reconstruction,
// on sqrt(x) = 0.05, 0.10, ..., 2.60 (M_Pl).
const INV = [0.993547, 0.978654, 0.957805, 0.932281, 0.902943, 0.870425, 0.83522, 0.797723, 0.758261, 0.717106,
  0.674486, 0.6306, 0.585616, 0.539682, 0.492927, 0.445462, 0.397387, 0.348791, 0.29975, 0.250335, 0.200608, 0.150622,
  0.100429, 0.050071, -0.00041, -0.050979, -0.101604, -0.152256, -0.202908, -0.253537, -0.304121, -0.354641, -0.40508,
  -0.455422, -0.505653, -0.555759, -0.60573, -0.655555, -0.705224, -0.754729, -0.804062, -0.853218, -0.902188,
  -0.950969, -0.999554, -1.047941, -1.096125, -1.144102, -1.191871, -1.239427, -1.28677, -1.333896];
const INVP = [0.996061, 0.988529, 0.979528, 0.969931, 0.960194, 0.950571, 0.941205, 0.932173, 0.923516, 0.915249,
  0.907373, 0.899879, 0.892755, 0.885983, 0.879547, 0.873427, 0.867606, 0.862065, 0.856788, 0.851758, 0.846961,
  0.842382, 0.838007, 0.833824, 0.829822, 0.82599, 0.822317, 0.818795, 0.815414, 0.812168, 0.809047, 0.806045,
  0.803156, 0.800373, 0.797691, 0.795105, 0.792609, 0.7902, 0.787872, 0.785621, 0.783445, 0.781339, 0.7793, 0.777325,
  0.775411, 0.773554, 0.771754, 0.770007, 0.76831, 0.766662, 0.765061, 0.763504];
const xOf = (k) => 0.05 * (k + 1);

const crossing = (ys, at, level) => {
  for (let k = 1; k < ys.length; k++) {
    if ((ys[k - 1] - level) * (ys[k] - level) <= 0 && ys[k - 1] !== ys[k]) {
      return at(k - 1) + ((level - ys[k - 1]) / (ys[k] - ys[k - 1])) * (at(k) - at(k - 1));
    }
  }
  return NaN;
};
// Exact comparison p/q against a decimal string, using integers only.
const fracVsDec = (p, q, dec) => {
  const [a, b = ''] = dec.split('.');
  const num = BigInt(a + b), den = 10n ** BigInt(b.length);
  return p * den === num * q ? 0 : (p * den > num * q ? 1 : -1);
};

function check() {
  if (C.length !== 61 || INV.length !== 52 || INVP.length !== 52) throw new Error('curve grids must match curve.py');
  if (Math.abs(UNIT_CEIL - 0.375) > 1e-12) throw new Error('unit-weight ceiling must be 3/8 at Z = 1.6');
  for (let k = 1; k < C.length; k++) if (!(C[k] > C[k - 1])) throw new Error('cumulative cost must increase strictly');
  if (Math.abs(crossing(C, eOf, UNIT_CEIL) - X_UNIT) > 0.003) throw new Error('unit-weight crossing must be 1.1264 M_Pl');
  if (Math.abs(crossing(C, eOf, POLE_CEIL) - X_POLE) > 0.003) throw new Error('pole-alone crossing must be 1.9837 M_Pl');
  const rise = C[60] - C[20];                       // D(3) - D(1)
  if (Math.abs(rise - BAND_FULL) > 3e-6) throw new Error('band 1-3 rise must match check_consequences.txt');
  if (fracVsDec(CERT_LO[0], CERT_LO[1], CERT_DEC[0]) !== 1) throw new Error('certified lower bound must exceed 1.558342274');
  if (fracVsDec(CERT_HI[0], CERT_HI[1], CERT_DEC[1]) !== -1) throw new Error('certified upper bound must be below 1.558648699');
  if (CERT_LO[0] * CERT_HI[1] >= CERT_HI[0] * CERT_LO[1]) throw new Error('certificate interval must be nonempty');
  if (!(+CERT_DEC[0] < rise && rise < +CERT_DEC[1])) throw new Error('drawn rise must lie inside the certified interval');
  if (CERT_LO[0] <= CERT_LO[1]) throw new Error('certified band cost must exceed the pole allowance 1');
  if (!(1 - POLE_CEIL / +CERT_DEC[0] > 0.358 && 1 - UNIT_CEIL / +CERT_DEC[0] > 0.759)) throw new Error('reductions must exceed 35.8% and 75.9%');
  if (Math.abs(crossing(INV, xOf, 0) - SQRT_L) > 0.002) throw new Error('integrated inverse must vanish at 1.2496 M_Pl');
  if (INVP.some((v) => !(v > 0))) throw new Error('inverse of the positive reconstruction must stay positive');
  // curve.py recomputed the residue ratio as 1.583727414; at Z = 1.6 the residue is -0.989829633734 (check_alr.txt).
  if (Math.abs(MASS_RATIO - 1.583727414) > 1e-9) throw new Error('pole residue must be -1.5837/Z');
  if (Math.abs(MASS_RATIO / Z - 0.989829633734) > 1e-9) throw new Error('residue at Z = 1.6 must be -0.98983');
}

// Timelike panel: cumulative inverse absorption x R against energy (Figure 1A, extended to 3 M_Pl).
function timelike(X0, Y0, W, H, small = false) {
  const eMax = 3, yMax = 2;
  const X = (e) => X0 + (e / eMax) * W, Y = (v) => Y0 - (v / yMax) * H;
  const sw = small ? 1.6 : 1;
  let s = '';
  // the band 1-3 M_Pl
  s += `<rect x="${f(X(1))}" y="${f(Y0 - H)}" width="${f(X(3) - X(1))}" height="${H}" fill="${OVER}" fill-opacity="0.09"/>`;
  // axes
  s += `<path d="M${X0} ${Y0}H${f(X0 + W)}M${X0} ${Y0}V${f(Y0 - H - 4)}" stroke="${dim}" stroke-width="${2 * sw}" fill="none"/>`;
  // ceilings
  s += `<path d="M${X0} ${f(Y(UNIT_CEIL))}H${f(X0 + W)}" stroke="${dim}" stroke-width="${2 * sw}" stroke-dasharray="7 6"/>`;
  s += `<path d="M${X0} ${f(Y(POLE_CEIL))}H${f(X0 + W)}" stroke="${POS}" stroke-width="${2.6 * sw}"/>`;
  // the curve
  let d = '';
  C.forEach((v, k) => { d += `${k ? 'L' : 'M'}${f(X(eOf(k)))} ${f(Y(v))}`; });
  s += `<path d="${d}" stroke="${FLOW}" stroke-width="${4 * sw}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const [e, v] of [[X_UNIT, UNIT_CEIL], [X_POLE, POLE_CEIL]]) {
    s += `<circle cx="${f(X(e))}" cy="${f(Y(v))}" r="${small ? 9 : 5.5}" fill="${FLOW}" stroke="#1d2440" stroke-width="2"/>`;
  }
  // the band's budget: allowance 1 (outline) beside the certified rise (filled), from the curve's value at 1 M_Pl
  const base = Y(C[20]), bw = small ? 26 : 17, bx = X0 + W + (small ? 16 : 12);
  s += `<path d="M${f(X(1))} ${f(base)}H${f(bx + 2 * bw + 4)}" stroke="${ink}" stroke-width="${1.2 * sw}" stroke-dasharray="3 4" opacity="0.7"/>`;
  s += `<rect x="${f(bx)}" y="${f(Y(C[20] + 1))}" width="${bw}" height="${f(base - Y(C[20] + 1))}" fill="${POS}" fill-opacity="0.18" stroke="${POS}" stroke-width="${2 * sw}"/>`;
  s += `<rect x="${f(bx + bw + 4)}" y="${f(Y(C[60]))}" width="${bw}" height="${f(base - Y(C[60]))}" fill="${OVER}" fill-opacity="0.85"/>`;
  s += `<path d="M${f(bx + bw + 4)} ${f(Y(C[20] + 1))}h${bw}" stroke="#1d2440" stroke-width="${2 * sw}"/>`;
  if (!small) {
    for (const e of [0, 1, 2, 3]) {
      s += `<path d="M${f(X(e))} ${Y0}V${Y0 + 6}" stroke="${dim}" stroke-width="1.5"/>`;
      s += text(f(X(e)), Y0 + 22, String(e), 13, dim, 'middle');
    }
    s += text(f(X0 + W / 2), Y0 + 42, `timelike energy, in units of ${MPL}`, 13, dim, 'middle');
    s += text(X0 - 2, f(Y0 - H - 12), 'inverse absorption used, cumulative', 13, dim, 'start');
    s += text(X0 + 8, f(Y(POLE_CEIL) - 8), 'pole alone allows 1', 13, POS, 'start', 'bold');
    s += text(X0 + 8, f(Y(UNIT_CEIL) - 8), 'unit total weight: 0.375', 13, dim, 'start');
    s += text(f(X(X_UNIT) + 9), f(Y(UNIT_CEIL) + 23), '1.126', 12, FLOW, 'start', 'bold');
    s += text(f(X(X_POLE) + 9), f(Y(POLE_CEIL) + 19), '1.984', 12, FLOW, 'start', 'bold');
    s += text(f(X(2)), f(Y0 - 12), `band 1–3 ${MPL}`, 13, OVER, 'middle', 'bold');
    s += text(f(bx + 2 * bw + 11), f(Y(C[60]) + 11), '1.558', 13, OVER, 'start', 'bold');
    s += text(f(bx + 2 * bw + 11), f(Y(C[60]) + 27), 'used', 12, OVER, 'start');
    s += text(f(bx + 2 * bw + 11), f(Y(C[20] + 1) + 11), '1', 13, POS, 'start', 'bold');
    s += text(f(bx + 2 * bw + 11), f(Y(C[20] + 1) + 27), 'allowed', 12, POS, 'start');
  }
  return s;
}

// Spacelike panel: the integrated inverse changes sign; the inverse of the positive reconstruction does not (Fig. 1B).
function spacelike(X0, Y0, W, H, small = false) {
  const xMax = 2.6, yMin = -1.4, yMax = 1.1;
  const X = (x) => X0 + (x / xMax) * W, Y = (v) => Y0 - ((v - yMin) / (yMax - yMin)) * H;
  const sw = small ? 1.6 : 1;
  let s = `<path d="M${X0} ${f(Y(0))}H${f(X0 + W)}" stroke="${dim}" stroke-width="${1.5 * sw}"/>`;
  s += `<path d="M${X0} ${f(Y0)}V${f(Y0 - H)}" stroke="${dim}" stroke-width="${2 * sw}"/>`;
  const line = (ys) => ys.map((v, k) => `${k ? 'L' : 'M'}${f(X(xOf(k)))} ${f(Y(v))}`).join('');
  s += `<path d="M${X0} ${f(Y(1))}L${line(INVP).slice(1)}" stroke="${POS}" stroke-width="${3 * sw}" stroke-dasharray="${small ? '12 7' : '8 5'}" fill="none"/>`;
  s += `<path d="M${X0} ${f(Y(1))}L${line(INV).slice(1)}" stroke="${FLOW}" stroke-width="${3.4 * sw}" fill="none" stroke-linejoin="round"/>`;
  s += `<circle cx="${f(X(SQRT_L))}" cy="${f(Y(0))}" r="${small ? 9 : 5.5}" fill="${OVER}" stroke="#1d2440" stroke-width="2"/>`;
  if (!small) {
    s += text(f(X(SQRT_L) - 8), f(Y(0) + 18), 'zero at', 12, OVER, 'end', 'bold');
    s += text(f(X(SQRT_L) - 8), f(Y(0) + 33), `1.25 ${MPL}`, 12, OVER, 'end', 'bold');
    s += text(f(X0 + W), f(Y(INVP[51]) + 20), 'positive', 12, POS, 'end', 'bold');
    s += text(f(X0 + W), f(Y(INVP[51]) + 35), 'reconstruction', 12, POS, 'end', 'bold');
    s += text(f(X0 + 6), f(Y(-1.05)), 'integrated', 12, FLOW, 'start', 'bold');
    s += text(f(X0 + 6), f(Y(-1.05) + 15), 'inverse', 12, FLOW, 'start', 'bold');
    s += text(f(X0 + W / 2), Y0 + 20, 'spacelike momentum', 12, dim, 'middle');
  }
  return s;
}

const draw = () => {
  check();
  let s = text(48, 76, 'Positivity sets a budget.', 28, ink, 'start', 'bold');
  s += text(48, 112, 'One band overspends it.', 28, OVER, 'start', 'bold');
  s += text(48, 160, 'A positive graviton spectrum lets the inverse', 15, ink);
  s += text(48, 181, 'propagator absorb only so much, set by the', 15, ink);
  s += text(48, 202, 'weight of its massless pole. In the printed', 15, ink);
  s += text(48, 223, 'zero-cutoff flow, energies from 1 to 3 Planck', 15, ink);
  s += text(48, 244, 'masses alone use more than 1.558 times that', 15, ink);
  s += text(48, 265, 'allowance (exact arithmetic certificate).', 15, ink);
  s += text(48, 310, 'Curves: evaluations of the printed on-shell', 13, dim);
  s += text(48, 328, 'transverse-traceless truncation (ALR 2026),', 13, dim);
  s += text(48, 346, 'unreduced Planck mass. Crossings are numerical.', 13, dim);
  s += text(48, 364, 'Not a verdict on quantum gravity as a whole.', 13, dim);
  s += timelike(505, 318, 330, 232);
  s += text(1072, 96, 'Spacelike side', 14, dim, 'middle', 'bold');
  s += spacelike(985, 300, 175, 170);
  s += text(1072, 348, 'its reciprocal has a pole that', 12, ink, 'middle');
  s += text(1072, 364, 'the timelike spectrum omits', 12, ink, 'middle');
  return s;
};

const description = 'Banner for a paper testing the Lorentzian graviton propagator with an inverse spectral sum rule. Headline: Positivity sets a budget. One band overspends it. Text: a positive graviton spectrum lets the inverse propagator absorb only so much, set by the weight of its massless pole; in the printed zero-cutoff flow, energies from 1 to 3 Planck masses alone use more than 1.558 times that allowance, by an exact arithmetic certificate. Centre: a chart redrawing Figure 1A of the paper, extended to 3 Planck masses. An amber curve, the cumulative inverse absorption used (multiplied by the massless residue), rises with timelike energy from 0 to 3 Planck masses. It crosses a dashed line at 0.375 (the ceiling for unit total spectral weight) at about 1.126 and a solid blue line at 1 (the ceiling the massless pole allows on its own) at about 1.984; both crossings are numerical. The band from 1 to 3 Planck masses is shaded. Beside the chart, two bars start from the curve’s value at 1 Planck mass: a blue outlined bar of height 1, the pole’s whole allowance, and a taller pink bar of height 1.558, the rise of the curve across the band. Right: a small chart of the spacelike side, after Figure 1B: the amber integrated inverse falls through zero at 1.25 Planck masses, marked with a pink dot, while the dashed blue inverse of the positive reconstruction stays positive; caption: its reciprocal has a pole that the timelike spectrum omits. Small print: curves are evaluations of the printed on-shell transverse-traceless truncation (Assant, Litim and Reichert 2026), unreduced Planck mass; crossings are numerical; not a verdict on quantum gravity as a whole.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">INVERSE ABSORPTION USED · PRINTED FLOW</div>
  <svg viewBox="470 60 450 300" style="width:100%;height:230px" aria-label="Cumulative inverse absorption of the printed graviton flow rising past the unit-weight and pole-alone ceilings, with bars comparing the pole allowance 1 with the band's rise of 1.558">${timelike(500, 330, 330, 250, true)}</svg>
  <div class="eq">1–3 M<sub>Pl</sub>: <span class="hl">&gt; 1.558</span> × allowance</div>
  <div class="note">exact certificate · printed truncation only</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
