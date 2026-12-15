'use strict';
// Banner for anytime-comparison-overlapping-forecasts (DOI 10.5281/zenodo.25215361).
// "This image helps the reader understand" that forecasts scored h days after issue can still be monitored every day:
// a pooled interval that allows for the h - 1 forecasts still open stays valid at every settlement and is narrower than
// splitting the comparison into h day-streams, while (on these data) it never excludes "no difference".
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled chart. All text goes through text().
// Source: Figure 1(a) of the paper, outputs/weather_path.csv (London Heathrow, lead h = 5 days, HCLR minus IDR, rho = 1):
// columns index, mean, pooled, split, sampled at every tenth settlement from 60 to 1120 plus 1124 (the last settlement
// with h - 1 = 4 forecasts open, mon_index in outputs/weather_summary.csv) and 1128 (the end of the archive). The values
// are copied verbatim (six significant figures) and checked against the CSV by the stage-A art check. check() asserts
// the facts the banner shows: pooled narrower than split at every sampled settlement, zero inside both intervals at every
// sampled settlement, and the monitoring half-widths 0.0259875 (pooled) and 0.0301697 (split) of the claim binding.
// The 11.5% in the statement is the median over the 48 delayed comparisons at rho = 1 (outputs/weather_replay.txt,
// "median monitoring open known 11.5048"); the chart itself shows one comparison.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#9cc8e8';
const colors = [AMBER, SKY, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = null, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate === null ? t : `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>`;
};

// ---- data: outputs/weather_path.csv, London Heathrow, lead 5 (index, running mean, pooled and split half-widths) ----
const T = [60,70,80,90,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300,310,320,330,340,350,360,370,380,390,400,410,420,430,440,450,460,470,480,490,500,510,520,530,540,550,560,570,580,590,600,610,620,630,640,650,660,670,680,690,700,710,720,730,740,750,760,770,780,790,800,810,820,830,840,850,860,870,880,890,900,910,920,930,940,950,960,970,980,990,1000,1010,1020,1030,1040,1050,1060,1070,1080,1090,1100,1110,1120,1124,1128];
const M = [-0.00242146,0.00984183,0.0151661,0.0139142,0.017399,0.0198409,0.0185961,0.0162466,0.0149698,0.0126012,0.0104694,0.00759771,0.00417135,0.0020118,0.000690065,0.00068886,-0.000684546,-0.00194861,-0.00268009,-0.0027181,-0.00359508,-0.00179836,-0.00192672,-0.00456491,-0.00468604,-0.00393407,-0.00298305,-0.00335116,-0.00564643,-0.00373999,-0.00340461,-0.00232413,-0.000706594,-0.000534313,-0.000848576,0.000711497,0.00125264,0.00142468,0.00285546,0.00498589,0.00599886,0.00558307,0.00687051,0.00668037,0.00710991,0.00728442,0.00701292,0.00687508,0.00662652,0.00548633,0.00500071,0.00469502,0.00430147,0.00474356,0.00455237,0.00450811,0.00546399,0.00568694,0.00497152,0.00451518,0.00408855,0.00393357,0.00421488,0.00496071,0.00427933,0.00402778,0.00449078,0.00484666,0.00551096,0.00538626,0.00586395,0.00557162,0.00660334,0.007003,0.00697828,0.0068751,0.00684469,0.00640859,0.006228,0.00586163,0.0055536,0.00564773,0.00537087,0.00568066,0.00524766,0.00481106,0.00480375,0.00567291,0.00555639,0.00565345,0.00535889,0.00508969,0.00512403,0.00465306,0.00442083,0.00413251,0.00423858,0.00422836,0.00383338,0.00363376,0.00363216,0.00372179,0.00363002,0.00455118,0.00480596,0.00457476,0.00428827,0.00439824,0.00486771];
const P = [0.237763,0.212352,0.181612,0.16809,0.15325,0.139791,0.128045,0.119655,0.11536,0.108027,0.102632,0.0975993,0.091795,0.0864156,0.0849751,0.0805074,0.0755665,0.0750692,0.076277,0.0715859,0.0700288,0.0658474,0.0651507,0.0630853,0.0606375,0.0614557,0.0591485,0.0572693,0.0552691,0.0541622,0.0541843,0.0526019,0.0512134,0.049426,0.05012,0.0486754,0.0486977,0.0481818,0.046552,0.0468764,0.0440793,0.0453456,0.0445547,0.0443801,0.0434606,0.0442803,0.0418698,0.0411498,0.0407153,0.0406111,0.0414165,0.0389704,0.0389409,0.0388973,0.038557,0.0378969,0.0381714,0.0372927,0.0371588,0.0377695,0.0366227,0.0356785,0.0353058,0.0348828,0.0346154,0.0340373,0.0340645,0.0336312,0.0340469,0.0328887,0.0334183,0.0323768,0.0316021,0.0318992,0.0320348,0.0316851,0.0316853,0.0316023,0.0307467,0.0302287,0.0301117,0.0297765,0.0306977,0.0301126,0.0299948,0.0293621,0.0288003,0.0285004,0.0285343,0.0284853,0.0283274,0.0285709,0.0282218,0.0282836,0.0280866,0.0280701,0.0276884,0.0272068,0.0269974,0.0273329,0.0268816,0.0268543,0.026585,0.0265253,0.0265498,0.02629,0.0260339,0.0259875,0.0251627];
const S = [0.275126,0.239669,0.212575,0.190769,0.175783,0.162285,0.150713,0.139782,0.13075,0.123734,0.117369,0.111852,0.106796,0.102136,0.0975606,0.0938607,0.0902055,0.0871455,0.0842416,0.0823478,0.0798825,0.077718,0.0754395,0.0734991,0.0713839,0.0696438,0.0679565,0.066758,0.065352,0.0642063,0.0626699,0.0613917,0.0602093,0.0589813,0.0578777,0.0568821,0.0559283,0.054913,0.0541292,0.0533628,0.0528392,0.0520661,0.0513744,0.050766,0.0503107,0.0496586,0.0491098,0.048372,0.0476675,0.0471236,0.0464923,0.0461065,0.0454816,0.0449397,0.0444689,0.0440735,0.0436058,0.0434179,0.042891,0.0425389,0.0421531,0.0417626,0.0412749,0.0408308,0.0403972,0.0399563,0.0395799,0.0391882,0.0388773,0.0385815,0.0381433,0.0378248,0.0375079,0.0371676,0.0368906,0.036633,0.0363086,0.0360425,0.0357879,0.035464,0.0351761,0.0349568,0.0346672,0.0345607,0.0343187,0.0340759,0.0338173,0.0337015,0.0333954,0.0331677,0.0330025,0.0328832,0.0327018,0.0325325,0.0323305,0.0321739,0.0320346,0.0318512,0.0316341,0.0314532,0.0312683,0.0310509,0.0308925,0.0307714,0.030566,0.0304126,0.0302329,0.0301697,0.0300971];
const LEAD = 5, MON = 1124, END = 1128;
const MEDIAN_MONITORING_GAIN = 11.5048;   // percent, outputs/weather_replay.txt, rho 1.0, 48 delayed comparisons

function check() {
  const n = T.length;
  if (n !== 109 || M.length !== n || P.length !== n || S.length !== n) throw new Error('series length');
  for (let i = 1; i < n; i++) if (!(T[i] > T[i - 1])) throw new Error('indices must increase');
  if (T[0] !== 60 || T[n - 2] !== MON || T[n - 1] !== END) throw new Error('sample points');
  for (let i = 0; i < n; i++) {
    if (!(P[i] > 0 && P[i] < S[i])) throw new Error('pooled must be narrower than split at ' + T[i]);
    if (!(Math.abs(M[i]) < P[i])) throw new Error('zero must lie inside the pooled interval at ' + T[i]);
  }
  const k = T.indexOf(MON);
  if (P[k] !== 0.0259875 || S[k] !== 0.0301697) throw new Error('monitoring half-widths differ from the claim binding');
  if (M[n - 1] !== 0.00486771) throw new Error('final mean gain differs from the claim binding');
  const gain = 100 * (1 - P[k] / S[k]);
  if (!(gain > 13 && gain < 14.5)) throw new Error('London monitoring gain ' + gain);
  if (Math.round(MEDIAN_MONITORING_GAIN * 10) / 10 !== 11.5) throw new Error('median gain');
  return n;
}

// ---- chart geometry (right side) ----
const C = { x0: 610, x1: 1150, y0: 64, y1: 318, tmin: 60, tmax: 1128, lim: 0.12 };
const f = (v) => v.toFixed(1);
const X = (t) => C.x0 + ((t - C.tmin) / (C.tmax - C.tmin)) * (C.x1 - C.x0);
const Y = (v) => C.y0 + ((C.lim - v) / (2 * C.lim)) * (C.y1 - C.y0);
const band = (half) => {
  const up = T.map((t, i) => `${f(X(t))},${f(Y(M[i] + half[i]))}`);
  const dn = T.map((t, i) => `${f(X(t))},${f(Y(M[i] - half[i]))}`).reverse();
  return up.concat(dn).join(' ');
};
// band edges at time t (linear interpolation between samples), for the label checks
const at = (arr, t) => {
  if (t <= T[0]) return arr[0];
  for (let i = 1; i < T.length; i++) if (t <= T[i]) { const w = (t - T[i - 1]) / (T[i] - T[i - 1]); return arr[i - 1] + w * (arr[i] - arr[i - 1]); }
  return arr[arr.length - 1];
};
const Tinv = (x) => C.tmin + ((x - C.x0) / (C.x1 - C.x0)) * (C.tmax - C.tmin);

// generous Arial widths, as in the house modules: bold about 0.6 em per character, regular about 0.53 em
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  let b = { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
  if (L.rotate === -90) b = { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  else if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  return b;
};
const LEFT_EDGE = 500;   // left column must end before this x
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    const left = L.x < LEFT_EDGE && L.rotate === null && L.inLeft !== false && b.x1 <= LEFT_EDGE;
    if (L.x < LEFT_EDGE && !left) throw new Error('left-column text "' + L.s + '" crosses into the chart');
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, b = boxes[j].b;
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" / "${boxes[j].L.s}"`);
  }
  // labels inside the plot frame must stay clear of the split band (the outer band) over their whole width
  for (const { L, b } of boxes) {
    if (L.rotate !== null || b.x1 <= C.x0 || b.x0 >= C.x1 || b.y1 <= C.y0 || b.y0 >= C.y1) continue;
    if (b.x0 < C.x0 || b.x1 > C.x1 || b.y0 < C.y0 || b.y1 > C.y1) throw new Error('label "' + L.s + '" crosses the plot frame');
    for (let x = b.x0; x <= b.x1; x += 2) {
      const t = Tinv(x), top = Y(Math.min(C.lim, at(M, t) + at(S, t))), bot = Y(Math.max(-C.lim, at(M, t) - at(S, t)));
      if (!(b.y1 < top - 2 || b.y0 > bot + 2)) throw new Error('label "' + L.s + '" overlaps the bands at settlement ' + Math.round(t));
    }
  }
  for (const s of INSET.open) if (!(s.y1 < Y(at(M, Tinv(s.x)) + at(S, Tinv(s.x))) - 2)) throw new Error('inset overlaps the bands');
  return boxes.length;
}

// ---- inset: one day at lead 5; one forecast settles, four are still open ----
const INSET = { x: 880, y: 92, step: 34, open: [] };
function inset() {
  let o = '';
  INSET.open = [];
  const y = INSET.y;
  o += text(INSET.x - 14, y + 5, 'today:', 12.5, dim, 'end');
  for (let k = 0; k < LEAD; k++) {
    const x = INSET.x + k * INSET.step;
    if (k === 0) o += `<circle cx="${x}" cy="${y}" r="7" fill="${ROSE}"/>`;
    else o += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${AMBER}" stroke-width="1.8"/>`;
    INSET.open.push({ x, y1: y + 8 });
  }
  o += `<path d="M${INSET.x + INSET.step - 10} ${y + 14}H${INSET.x + (LEAD - 1) * INSET.step + 10}" stroke="${AMBER}" stroke-width="1.2"/>`;
  o += text(INSET.x, y - 14, '1 settles', 12.5, ROSE, 'middle', 'bold');
  o += text(INSET.x + 2.5 * INSET.step, y - 14, '4 still open', 12.5, AMBER, 'middle', 'bold');
  return o;
}

function chart() {
  let o = '';
  o += `<defs><clipPath id="acof-clip"><rect x="${C.x0}" y="${C.y0}" width="${C.x1 - C.x0}" height="${C.y1 - C.y0}"/></clipPath></defs>`;
  o += `<g clip-path="url(#acof-clip)">`;
  o += `<polygon points="${band(S)}" fill="${SKY}" fill-opacity="0.6"/>`;
  o += `<polygon points="${band(P)}" fill="${AMBER}" fill-opacity="0.72"/>`;
  o += `<polyline points="${T.map((t, i) => `${f(X(t))},${f(Y(M[i]))}`).join(' ')}" fill="none" stroke="${ROSE}" stroke-width="2.6"/>`;
  o += '</g>';
  // zero line
  o += `<line x1="${C.x0}" y1="${f(Y(0))}" x2="${C.x1}" y2="${f(Y(0))}" stroke="${ink}" stroke-opacity="0.8" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  // axes
  o += `<path d="M${C.x0} ${C.y0 - 4}V${C.y1}H${C.x1 + 4}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.3"/>`;
  for (const v of [-0.1, 0, 0.1]) {
    o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 9, f(Y(v) + 4.5), v === 0 ? '0' : v.toFixed(1).replace('-', '−'), 12, dim, 'end');
  }
  for (const t of [200, 600, 1000]) {
    o += `<line x1="${f(X(t))}" y1="${C.y1}" x2="${f(X(t))}" y2="${C.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(t)), C.y1 + 19, String(t).replace(/\B(?=(\d{3})+$)/, ','), 12, dim, 'middle');
  }
  o += text((C.x0 + C.x1) / 2, C.y1 + 40, 'forecasts settled (London Heathrow, lead 5 days)', 12.5, dim, 'middle');
  o += text(C.x0 - 48, (C.y0 + C.y1) / 2, 'mean Brier gain', 12.5, dim, 'middle', 'normal', -90);
  o += text(C.x0, C.y0 - 26, 'Two rain forecasts compared: 95% intervals valid at every stop', 13, ink, 'start', 'bold');
  // labels with leaders (positions checked by checkLabels(): clear of both bands, inside the frame)
  o += text(740, 300, 'split into 5 day-streams', 13, SKY, 'start', 'bold');
  o += `<path d="M760 289L${f(X(330))} ${f(Y(at(M, 330) - at(S, 330)) + 2)}" stroke="${SKY}" stroke-width="1.2"/>`;
  o += text(900, 122, 'pooled, open forecasts included', 13, AMBER, 'start', 'bold');
  o += `<path d="M960 126L${f(X(860))} ${f(Y(at(M, 860) + at(P, 860)) + 2)}" stroke="${AMBER}" stroke-width="1.2"/>`;
  o += text(990, 262, 'no difference', 12.5, ink, 'start');
  o += `<path d="M1030 251L1030 ${f(Y(0) + 3)}" stroke="${ink}" stroke-opacity="0.7" stroke-width="1"/>`;
  o += text(1146, 302, 'running mean', 12.5, ROSE, 'end', 'bold');
  o += `<path d="M1110 290L${f(X(1090))} ${f(Y(at(M, 1090)) + 2)}" stroke="${ROSE}" stroke-width="1.1"/>`;
  o += inset();
  return o;
}

function render() {
  let s = '';
  s += text(40, 72, 'Scored h days later,', 32, ink, 'start', 'bold');
  s += text(40, 108, 'watched every day', 32, ink, 'start', 'bold');
  s += text(40, 150, 'Forecasts with lead h leave h − 1 predictions open at', 15, ink);
  s += text(40, 171, 'every moment. One published weak-null test can', 15, ink);
  s += text(40, 192, 'reject with certainty under the null for a family. A', 15, ink);
  s += text(40, 213, 'pooled interval that allows for the open forecasts', 15, ink);
  s += text(40, 234, 'stays valid whenever you stop. On airport rain', 15, ink);
  s += text(40, 255, 'forecasts it was a median 11.5% narrower than one', 15, ink);
  s += text(40, 276, 'interval per day-stream while monitoring.', 15, ink);
  s += text(40, 320, 'Worst-case guarantees. The weather comparison is', 12, dim);
  s += text(40, 336, 'descriptive, and no delayed comparison excluded zero.', 12, dim);
  s += text(40, 352, 'AI-assisted, internally checked, not peer reviewed.', 12, dim);
  s += chart();
  return s;
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on monitoring a comparison of two forecasters whose forecasts are scored days after they are made. Headline: Scored h days later, watched every day. Text: forecasts with lead h leave h minus 1 predictions open at every moment; one published weak-null test can reject with certainty under the null for a family of examples; a pooled interval that allows for the open forecasts stays valid whenever you stop, and on airport rain forecasts it was a median 11.5% narrower than one interval per day-stream while monitoring. A note says that the guarantees are worst-case, that the weather comparison is descriptive and that no delayed comparison excluded zero, and that the work is AI-assisted, internally checked and not peer reviewed. On the right, a chart titled "Two rain forecasts compared: 95% intervals valid at every stop" follows Figure 1(a) of the paper: against "forecasts settled (London Heathrow, lead 5 days)" from 60 to 1,128, a pink line labelled "running mean" wanders near zero; around it a wide pale blue band labelled "split into 5 day-streams" and a narrower amber band labelled "pooled, open forecasts included" both shrink as forecasts settle, and both always contain a dashed line labelled "no difference". The vertical axis, "mean Brier gain", runs from minus 0.1 to 0.1. A small inset above the bands shows one day at lead 5: one pink dot labelled "1 settles" and four amber circles labelled "4 still open".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">ANYTIME-VALID INFERENCE · FORECAST EVALUATION · DELAYED SCORES</div>
  <svg viewBox="590 40 580 300" style="width:100%;height:200px" aria-label="Two nested bands around a wandering pink line that stays near a dashed zero line: a wide pale blue band and a narrower amber band, both shrinking from left to right."><rect x="590" y="40" width="580" height="300" fill="${GROUND}"/>${chartPlain()}</svg>
  <div class="eq">scored days later, valid every day</div>
  <div class="note">pooled vs split intervals · not peer reviewed</div>`;
};
function chartPlain() {
  let o = `<defs><clipPath id="acoft-clip"><rect x="${C.x0}" y="${C.y0}" width="${C.x1 - C.x0}" height="${C.y1 - C.y0}"/></clipPath></defs>`;
  o += `<g clip-path="url(#acoft-clip)"><polygon points="${band(S)}" fill="${SKY}" fill-opacity="0.6"/><polygon points="${band(P)}" fill="${AMBER}" fill-opacity="0.72"/>`;
  o += `<polyline points="${T.map((t, i) => `${f(X(t))},${f(Y(M[i]))}`).join(' ')}" fill="none" stroke="${ROSE}" stroke-width="2.6"/></g>`;
  o += `<line x1="${C.x0}" y1="${f(Y(0))}" x2="${C.x1}" y2="${f(Y(0))}" stroke="${ink}" stroke-opacity="0.8" stroke-width="1.2" stroke-dasharray="5 4"/>`;
  return o;
}

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: { T, M, P, S } };
