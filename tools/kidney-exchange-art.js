'use strict';
// Banner for waiting-for-a-compatible-kidney (DOI 10.5281/zenodo.25068400).
// "This image helps the reader understand" that the exchange mechanism with the shorter mean wait can still leave more
// hard-to-match patients waiting at a later deadline: the two survival curves start apart, cross exactly once and swap order
// (Theorem 7.2, Proposition 7.5, Figure 2 of the paper).
// Source: case (lambda, p, u, d) = (3/5, 1/4, 1, 2), both mechanisms with longest-waiting priority. S_CHAIN and S_UNPAIRED are
// Poisson mixtures of the certified tagged-arrival sequences of code/deadline-ag/certify.py (midpoints), at scaled times
// t = 0, 0.05, ..., 6; check() asserts the certified values at t = 0, 1, 2, 3, 4, 6 and the single crossing near t = 1.390.
// Drawing: logarithmic vertical scale, and the gap between the curves is magnified (MAG times the log-ratio about their geometric
// mean). Magnification preserves the order of the curves at every t and the crossing point; the banner and description say so.
// The faint chain of linked pairs beneath is a schematic of a donation chain, not data.
// Reference: finite-sample affine diversification (contrasting regions carry the explanation), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const PLUM = '#f2a7d8', MINT = '#9fe0c3', AMBER = '#f0c987';
const colors = [PLUM, MINT, AMBER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const T_STEP = 0.05;
const S_CHAIN = [0.5625,0.5440591,0.526006493,0.508348012,0.491088364,0.474231183,0.457779083,0.441733712,0.426095803,0.410865229,0.396041059,0.381621605,0.367604479,0.353986644,0.340764459,0.327933732,0.315489769,0.303427412,0.291741092,0.280424863,0.269472448,0.258877276,0.248632518,0.238731122,0.229165848,0.219929295,0.211013935,0.202412138,0.194116198,0.186118358,0.178410831,0.170985822,0.163835546,0.156952247,0.150328214,0.143955794,0.137827408,0.131935562,0.126272858,0.120832002,0.115605817,0.110587249,0.10576937,0.10114539,0.0967086574,0.0924526654,0.0883710547,0.0844576169,0.080706296,0.0771111904,0.0736665536,0.0703667951,0.0672064801,0.0641803295,0.0612832187,0.0585101771,0.055856386,0.0533171778,0.0508880332,0.0485645797,0.0463425889,0.0442179742,0.0421867879,0.0402452186,0.0383895884,0.0366163496,0.0349220819,0.0333034892,0.0317573964,0.0302807463,0.0288705962,0.0275241149,0.0262385797,0.0250113724,0.023839977,0.022721976,0.0216550477,0.0206369625,0.0196655807,0.0187388486,0.0178547964,0.0170115346,0.0162072518,0.0154402116,0.0147087498,0.014011272,0.0133462511,0.0127122245,0.0121077918,0.0115316127,0.0109824042,0.0104589388,0.00996004199,0.0094845906,0.00903151031,0.00859977396,0.00818839955,0.00779644845,0.00742302361,0.00706726784,0.00672836217,0.00640552427,0.00609800687,0.00580509636,0.00552611127,0.00526040099,0.0050073444,0.00476634859,0.00453684771,0.00431830173,0.00411019533,0.00391203684,0.0037233572,0.00354370895,0.00337266527,0.0032098191,0.00305478221,0.00290718439,0.00276667267,0.00263291047,0.00250557693];
const S_UNPAIRED = [0.62136548,0.5988408,0.576868899,0.555458089,0.534614332,0.514341414,0.494641132,0.475513459,0.456956712,0.438967705,0.421541895,0.404673526,0.388355759,0.372580791,0.357339977,0.342623935,0.328422645,0.314725546,0.301521619,0.288799466,0.276547386,0.264753443,0.253405522,0.242491391,0.231998746,0.221915262,0.212228633,0.202926607,0.193997023,0.185427836,0.177207147,0.169323225,0.161764527,0.154519713,0.147577664,0.140927493,0.134558558,0.128460464,0.122623078,0.117036529,0.111691212,0.106577794,0.101687211,0.0970106704,0.0925396502,0.0882658977,0.0841814264,0.0802785137,0.0765496974,0.0729877712,0.0695857811,0.0663370198,0.0632350223,0.0602735601,0.0574466357,0.0547484772,0.052173532,0.0497164614,0.0473721338,0.0451356195,0.043002184,0.0409672825,0.0390265532,0.0371758121,0.0354110465,0.0337284096,0.0321242144,0.0305949284,0.0291371678,0.0277476924,0.0264233998,0.025161321,0.0239586146,0.0228125623,0.0217205643,0.020680134,0.0196888945,0.0187445732,0.0178449983,0.0169880945,0.016171879,0.0153944577,0.0146540216,0.0139488431,0.0132772727,0.0126377356,0.0120287286,0.0114488171,0.0108966318,0.0103708662,0.00987027389,0.00939366572,0.00893990737,0.00850791697,0.00809666273,0.00770516073,0.00733247281,0.00697770447,0.00664000295,0.00631855536,0.00601258681,0.00572135878,0.00544416738,0.00518034185,0.00492924296,0.00469026165,0.0044628176,0.00424635789,0.00404035579,0.0038443095,0.00365774102,0.00348019503,0.00331123786,0.00315045644,0.00299745738,0.00285186604,0.00271332564,0.00258149642,0.00245605485,0.00233669287,0.00222311715];
const MAG = 6;
const CERT = { 0: [0.5625, 0.621365480011], 1: [0.269472448021, 0.276547386445], 2: [0.115605817439, 0.111691212469],
  3: [0.046342588922, 0.043002184019], 4: [0.017854796366, 0.016171878999], 6: [0.002505576933, 0.002223117154] };
const CROSS = [1.390198216307, 1.390198216541];
function check() {
  if (S_CHAIN.length !== 121 || S_UNPAIRED.length !== 121) throw new Error('curve length');
  for (const [t, [c, u]] of Object.entries(CERT)) {
    const i = Math.round(Number(t) / T_STEP);
    if (Math.abs(S_CHAIN[i] - c) > 2e-9 || Math.abs(S_UNPAIRED[i] - u) > 2e-9) throw new Error('certified value at t=' + t);
  }
  let changes = 0;
  for (let i = 1; i < S_CHAIN.length; i++) {
    if (!(S_CHAIN[i] < S_CHAIN[i - 1] && S_UNPAIRED[i] < S_UNPAIRED[i - 1])) throw new Error('curves must descend');
    const a = Math.sign(S_CHAIN[i - 1] - S_UNPAIRED[i - 1]), b = Math.sign(S_CHAIN[i] - S_UNPAIRED[i]);
    if (a !== b) { changes++; if (!(i * T_STEP > CROSS[0] && (i - 1) * T_STEP < CROSS[1])) throw new Error('crossing location'); }
  }
  if (changes !== 1 || !(S_CHAIN[0] < S_UNPAIRED[0])) throw new Error('exactly one crossing, Chain lower first');
}
// Magnified pair: geometric mean times the ratio to the power MAG/2 on each side.
function magnified(i) {
  const c = S_CHAIN[i], u = S_UNPAIRED[i], g = Math.sqrt(c * u), r = Math.sqrt(c / u) ** MAG;
  return [g * r, g / r];
}
function crossingT() {
  for (let i = 1; i < S_CHAIN.length; i++) {
    const a = Math.log(S_CHAIN[i - 1] / S_UNPAIRED[i - 1]), b = Math.log(S_CHAIN[i] / S_UNPAIRED[i]);
    if (a < 0 && b >= 0) return (i - 1 + a / (a - b)) * T_STEP;
  }
  throw new Error('no crossing');
}

// Panel of the two curves. Box [x0,x1] x [y0,y1].
function curves(x0, x1, y0, y1, s = 1, labels = true) {
  const n = S_CHAIN.length, tMax = (n - 1) * T_STEP;
  const M = Array.from({ length: n }, (_, i) => magnified(i));
  const lo = Math.log(Math.min(...M.flat())) - 0.15, hi = Math.log(Math.max(...M.flat())) + 0.1;
  const X = (t) => x0 + t / tMax * (x1 - x0), Y = (v) => y1 - (Math.log(v) - lo) / (hi - lo) * (y1 - y0);
  const path = (k) => M.map((m, i) => `${i ? 'L' : 'M'}${X(i * T_STEP).toFixed(1)} ${Y(m[k]).toFixed(1)}`).join('');
  const tc = crossingT(), ic = Math.floor(tc / T_STEP);
  const f = tc / T_STEP - ic, mc = magnified(ic).map((v, k) => Math.exp((1 - f) * Math.log(v) + f * Math.log(magnified(ic + 1)[k])));
  const xc = X(tc), yc = Y(Math.sqrt(mc[0] * mc[1]));
  // Regions between the curves: before the crossing Chain is lower (mint band), after it Chain is higher (plum band).
  const band = (from, to, col) => {
    const idx = []; for (let i = 0; i < n; i++) { const t = i * T_STEP; if (t >= from && t <= to) idx.push(i); }
    const top = idx.map((i) => `${X(i * T_STEP).toFixed(1)} ${Y(Math.max(...M[i])).toFixed(1)}`);
    const bot = idx.slice().reverse().map((i) => `${X(i * T_STEP).toFixed(1)} ${Y(Math.min(...M[i])).toFixed(1)}`);
    return `<path d="M${top.join('L')}L${xc.toFixed(1)} ${yc.toFixed(1)}L${bot.join('L')}Z" fill="${col}" fill-opacity="0.16"/>`;
  };
  let o = `<path d="M${x0} ${y1}H${x1}" stroke="${dim}" stroke-opacity="0.5" stroke-width="${(1.2 * s).toFixed(1)}"/>`;
  o += `<path d="M${x0} ${y1}V${y0}" stroke="${dim}" stroke-opacity="0.5" stroke-width="${(1.2 * s).toFixed(1)}"/>`;
  o += band(0, tc, MINT) + band(tc, tMax, PLUM);
  o += `<path d="${path(1)}" fill="none" stroke="${MINT}" stroke-width="${(3 * s).toFixed(1)}" stroke-linecap="round"/>`;
  o += `<path d="${path(0)}" fill="none" stroke="${PLUM}" stroke-width="${(3 * s).toFixed(1)}" stroke-linecap="round"/>`;
  o += `<path d="M${xc.toFixed(1)} ${(y1).toFixed(1)}V${(yc + 9 * s).toFixed(1)}" stroke="${AMBER}" stroke-width="${(1.4 * s).toFixed(1)}" stroke-dasharray="${(3 * s).toFixed(1)} ${(4 * s).toFixed(1)}"/>`;
  o += `<circle cx="${xc.toFixed(1)}" cy="${yc.toFixed(1)}" r="${(6 * s).toFixed(1)}" fill="${AMBER}" stroke="#1a1420" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
  if (labels) {
    o += text(x0 + 8, Y(M[0][1]) - 12, 'Unpaired', 16, MINT, 'start', 'bold');
    o += text(x0 + 8, Y(M[0][0]) + 28, 'Chain', 16, PLUM, 'start', 'bold');
    o += text(xc + 12, yc - 14, 'one crossing', 14, AMBER, 'start', 'bold');
    const i2 = Math.round(3.0 / T_STEP);
    o += text(x0 + 8, Y(M[0][0]) + 70, 'fewer waiting in Chain', 13, MINT, 'start');
    o += text(X(3.0), Y(Math.max(...M[i2])) - 22, 'more waiting in Chain', 13, PLUM, 'start');
    o += text(x0 - 12, y0 + 8, 'still', 12.5, dim, 'end'); o += text(x0 - 12, y0 + 24, 'waiting', 12.5, dim, 'end');
    o += text(x1, y1 + 20, 'later deadline →', 12.5, dim, 'end');
    o += text(x1, y0 - 8, 'log scale, gap magnified', 11.5, dim, 'end');
  }
  return o;
}

// Faint chain of linked pairs: a bridge donor, then patient-donor pairs linked donor to next patient.
function chainOfPairs(x0, x1, y, s = 1, opacity = 0.42) {
  const n = 7, step = (x1 - x0) / n, r = 5.5 * s;
  let o = `<g opacity="${opacity}">`;
  o += `<circle cx="${x0.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${AMBER}" stroke-width="${(1.8 * s).toFixed(1)}"/>`;
  let prev = x0;
  for (let k = 1; k <= n; k++) {
    const cx = x0 + k * step, pX = cx - 9 * s, dX = cx + 9 * s;
    o += `<rect x="${(pX - r - 4 * s).toFixed(1)}" y="${(y - r - 4 * s).toFixed(1)}" width="${(dX - pX + 2 * r + 8 * s).toFixed(1)}" height="${(2 * r + 8 * s).toFixed(1)}" rx="${(r + 4 * s).toFixed(1)}" fill="none" stroke="${dim}" stroke-width="${(1 * s).toFixed(1)}"/>`;
    o += `<circle cx="${pX.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${dim}"/>`;
    o += `<circle cx="${dX.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${AMBER}" stroke-width="${(1.8 * s).toFixed(1)}"/>`;
    const a = prev + r + 3 * s, b = pX - r - 7 * s;
    o += `<path d="M${a.toFixed(1)} ${y.toFixed(1)}H${b.toFixed(1)}" stroke="${AMBER}" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
    o += `<path d="M${b.toFixed(1)} ${(y - 4 * s).toFixed(1)}l${(6 * s).toFixed(1)} ${(4 * s).toFixed(1)}l${(-6 * s).toFixed(1)} ${(4 * s).toFixed(1)}z" fill="${AMBER}"/>`;
    prev = dX;
  }
  return o + '</g>';
}

const draw = () => {
  check();
  let s = text(40, 72, 'Shorter wait on average,', 30, ink, 'start', 'bold');
  s += text(40, 106, 'more still waiting later', 30, ink, 'start', 'bold');
  s += text(40, 150, 'In a kidney exchange model, a chain of', 15, ink);
  s += text(40, 171, 'donations can give hard-to-match patients', 15, ink);
  s += text(40, 192, 'a shorter mean wait than unpaired exchange', 15, ink);
  s += text(40, 213, 'and still leave more of them waiting at a', 15, ink);
  s += text(40, 234, 'late deadline. The two curves cross once.', 15, ink);
  s += text(40, 300, 'Model with certain easy matches and', 12, dim);
  s += text(40, 316, 'longest-waiting priority (Proposition 7.5).', 12, dim);
  s += text(40, 332, 'Beneath: a chain of patient–donor pairs.', 12, dim);
  s += curves(560, 1150, 46, 300);
  s += chainOfPairs(560, 1150, 352);
  return s;
};

const description = 'Banner for a paper comparing two kidney exchange mechanisms in a mathematical model. Headline: Shorter wait on average, more still waiting later. Text: in a kidney exchange model, a chain of donations can give hard-to-match patients a shorter mean wait than unpaired exchange and still leave more of them waiting at a late deadline; the two curves cross once. On the right, two descending curves show the share of hard-to-match patients still waiting against a later and later deadline, for Chain (pink) and Unpaired (green). Chain starts lower, the curves meet at a single amber point labelled "one crossing", and afterwards Chain is higher; the region before the crossing is labelled "fewer waiting in Chain" and the region after it "more waiting in Chain". The curves are computed from the paper\'s certified example (60 per cent hard-to-match arrivals, compatibility 1 in 4, two bridge positions, longest-waiting priority, certain easy matches) and drawn on a logarithmic scale with the gap between them magnified, as noted on the image; the order of the curves and the crossing point are unchanged. Beneath, a faint schematic chain: one bridge donor gives to the patient of a patient-donor pair, whose donor gives to the next pair, and so on. The banner shows a model, not data on real patients.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">KIDNEY EXCHANGE · MEAN WAIT VS DEADLINE</div>
  <svg viewBox="540 30 630 345" style="width:100%;height:200px" aria-label="Two descending curves of the share of hard-to-match patients still waiting, Chain starting lower and ending higher than Unpaired after one crossing, above a faint chain of linked patient-donor pairs.">${curves(560, 1150, 46, 300, 1.4, false)}${chainOfPairs(560, 1150, 352, 1.2, 0.5)}</svg>
  <div class="eq">shorter mean, later risk</div>
  <div class="note">model result · one crossing when easy matches are certain</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
