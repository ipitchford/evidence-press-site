'use strict';
// Banner for status-updates-without-acknowledgements (DOI 10.5281/zenodo.25136092).
// "This image helps the reader understand" that a transmitter without delivery feedback watches the age of the receiver's
// information grow until a packet gets through, and that for the five published code lengths alternating lengths beats the
// best single length only in three narrow ranges of the staleness penalty, by at most about 2%.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement and
// caveat in the left column; on the right two labelled panels. All text goes through text().
// Sources. Left panel: Figure 1 of the paper (every transmission 350 channel uses; the printed pattern of losses
// lost, delivered x4, lost x2, delivered, lost; a delivered update resets the age to 350). check() rebuilds the age path
// from that rule. Right panel: Theorem 9 of the paper (entry, exit and tie values of alpha and the peak savings
// 0.1310991%, 0.9869398%, 2.1079525%; successive best single lengths 350, 375, 400, 425); peaks are drawn as triangles
// from entry to tie to exit, the shape of Figure 3 (schematic between the certified points). check() asserts ordering,
// proportional heights and the rounded labels; checkLabels() asserts that no two labels overlap and all stay on the canvas.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', TEAL = '#3f8f87';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const LABELS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  const w = s.length * size * (weight === 'bold' ? 0.6 : 0.53);
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  LABELS.push({ s, x0, x1: x0 + w, y0: y - 0.75 * size, y1: y + 0.22 * size });
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// ---- Figure 1: age at the receiver, packet length 350, the printed loss pattern ----
const FIG1 = { n: 350, outcomes: ['lost', 'delivered', 'delivered', 'delivered', 'delivered', 'lost', 'lost', 'delivered', 'lost'] };
function agePath() {
  // [time, age] vertices: age grows at unit rate; at the end of a delivered transmission it drops to n
  const { n, outcomes } = FIG1, v = [[0, n]];
  let t = 0, a = n;
  for (const o of outcomes) {
    t += n; a += n; v.push([t, a]);
    if (o === 'delivered') { a = n; v.push([t, a]); }
  }
  return v;
}
const SAW = { x0: 606, x1: 836, yb: 292, h: 150 };
const SX = (t) => SAW.x0 + (t / (FIG1.n * FIG1.outcomes.length)) * (SAW.x1 - SAW.x0);
const SY = (a) => SAW.yb - (a / 1400) * SAW.h;

// ---- Theorem 9: the five published codes, mixing intervals in alpha and peak savings ----
const T9 = [
  { pair: '350, 375', entry: 0.0030119741, exit: 0.0032169427, tie: 0.0031063988, peak: 0.1310991, label: '0.13%' },
  { pair: '375, 400', entry: 0.0084742366, exit: 0.0088256398, tie: 0.0086259057, peak: 0.9869398, label: '0.99%' },
  { pair: '400, 425', entry: 0.0120415384, exit: 0.0124568936, tie: 0.0122113288, peak: 2.1079525, label: '2.11%' },
];
const BEST = ['350', '375', '400', '425'];
const GP = { x0: 884, x1: 1166, yb: 292, h: 150, amax: 0.014 };
const GX = (a) => GP.x0 + (a / GP.amax) * (GP.x1 - GP.x0);
const GY = (p) => GP.yb - (p / T9[2].peak) * GP.h;

function check() {
  // Figure 1 rule: the path rises with slope one and drops to n exactly at delivered ends; maxima as printed (1050, 1400)
  const v = agePath();
  for (let i = 1; i < v.length; i++) {
    const [t0, a0] = v[i - 1], [t1, a1] = v[i];
    if (t1 > t0 && Math.abs((a1 - a0) - (t1 - t0)) > 1e-9) throw new Error('age must grow at unit rate');
    if (t1 === t0 && a1 !== FIG1.n) throw new Error('a delivered update must reset the age to the packet length');
  }
  const peaks = v.filter((p, i) => i + 1 < v.length && v[i + 1][0] === p[0]).map((p) => p[1]);
  if (JSON.stringify(peaks) !== JSON.stringify([1050, 700, 700, 700, 1400])) throw new Error('age maxima differ from Figure 1');
  if (Math.max(...v.map((p) => p[1])) > 1400) throw new Error('age axis');
  // Theorem 9: intervals ordered and disjoint, tie inside each, peaks increasing, labels are the rounded peaks
  let prev = 0;
  for (const r of T9) {
    if (!(prev < r.entry && r.entry < r.tie && r.tie < r.exit)) throw new Error('interval order ' + r.pair);
    if (r.label !== r.peak.toFixed(2) + '%') throw new Error('label ' + r.label);
    prev = r.exit;
  }
  if (!(T9[0].peak < T9[1].peak && T9[1].peak < T9[2].peak)) throw new Error('peaks must increase');
  if (!(T9[2].exit < GP.amax && GP.amax < Math.log(1000) / 425)) throw new Error('axis must end before every schedule has infinite cost');
  // each interval is narrow: below 7% of its tie value (Theorem 9 text: about 6.6%, 4.1%, 3.4%)
  for (const r of T9) if ((r.exit - r.entry) / r.tie > 0.07) throw new Error('interval width');
  if (Math.abs((GP.yb - GY(T9[1].peak)) / (GP.yb - GY(T9[2].peak)) - T9[1].peak / T9[2].peak) > 1e-12) throw new Error('heights must be proportional');
  return true;
}

function checkLabels() {
  for (let i = 0; i < LABELS.length; i++) {
    const a = LABELS[i];
    if (a.x0 < 20 || a.x1 > W - 12 || a.y0 < 14 || a.y1 > H - 10) throw new Error('label leaves the canvas: ' + a.s);
    for (let j = 0; j < i; j++) {
      const b = LABELS[j];
      if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${a.s}" and "${b.s}"`);
    }
  }
  // left-column text stays clear of the diagrams
  for (const a of LABELS) if (a.x0 < 560 && a.x1 > 572) throw new Error('left text runs into the diagrams: ' + a.s);
  return true;
}

function sawtooth() {
  const v = agePath(), { x0, x1, yb } = SAW;
  let o = '';
  o += text((x0 + x1) / 2, 104, "age of the receiver's news", 13, ink, 'middle', 'bold');
  o += `<path d="M${x0} ${yb}H${x1 + 10}M${x0} ${yb}V${SY(1400) - 10}" fill="none" stroke="${dim}" stroke-opacity="0.7" stroke-width="1.3"/>`;
  o += `<path d="M${x1 + 14} ${yb}l-8 -4v8z" fill="${dim}"/>`;
  // transmissions as faint slots along the time axis
  FIG1.outcomes.forEach((o_, k) => {
    const a = SX(k * FIG1.n) + 1.5, b = SX((k + 1) * FIG1.n) - 1.5;
    o += `<rect x="${f(a)}" y="${yb + 5}" width="${f(b - a)}" height="7" rx="2" fill="${o_ === 'delivered' ? MINT : ROSE}" fill-opacity="${o_ === 'delivered' ? 0.8 : 0.55}"/>`;
  });
  o += `<path d="${v.map(([t, a], i) => (i ? 'L' : 'M') + f(SX(t)) + ' ' + f(SY(a))).join('')}" fill="none" stroke="${AMBER}" stroke-width="2.4" stroke-linejoin="round"/>`;
  // ends of transmissions: dot = delivered (age drops), ring = lost (age keeps growing)
  let t = 0;
  for (const o_ of FIG1.outcomes) {
    t += FIG1.n;
    const top = v.find((p) => p[0] === t)[1];
    o += o_ === 'delivered'
      ? `<circle cx="${f(SX(t))}" cy="${f(SY(FIG1.n))}" r="3.4" fill="${MINT}"/>`
      : `<circle cx="${f(SX(t))}" cy="${f(SY(top))}" r="3.6" fill="${GROUND}" stroke="${ROSE}" stroke-width="1.6"/>`;
  }
  o += text(SX(4.5 * FIG1.n), yb + 30, 'delivered', 12.5, MINT, 'middle', 'bold');
  o += text(SX(1 * FIG1.n) - 4, yb + 30, 'lost', 12.5, ROSE, 'end', 'bold');
  o += text(SX(7.5 * FIG1.n) + 22, yb + 30, 'lost', 12.5, ROSE, 'middle', 'bold');
  o += text((x0 + x1) / 2, yb + 50, 'time, one 350-unit packet each slot', 12, dim, 'middle');
  return o;
}

function savings() {
  const { x0, x1, yb } = GP;
  let o = '';
  o += text((x0 + x1) / 2, 104, 'saving from alternating', 13, ink, 'middle', 'bold');
  o += `<path d="M${x0} ${yb}H${x1 + 10}M${x0} ${yb}V${GY(T9[2].peak) - 12}" fill="none" stroke="${dim}" stroke-opacity="0.7" stroke-width="1.3"/>`;
  o += `<path d="M${x1 + 14} ${yb}l-8 -4v8z" fill="${dim}"/>`;
  // the saving curve: zero except on the three intervals, peaking at the ties (Theorem 9; shape after Figure 3)
  let d = `M${x0} ${yb}`;
  for (const r of T9) d += `L${f(GX(r.entry))} ${yb}L${f(GX(r.tie))} ${f(GY(r.peak))}L${f(GX(r.exit))} ${yb}`;
  d += `L${x1} ${yb}`;
  o += `<path d="${d}" fill="${ROSE}" fill-opacity="0.25" stroke="${ROSE}" stroke-width="2.2" stroke-linejoin="round"/>`;
  for (const r of T9) {
    const cx = GX(r.tie), cy = GY(r.peak);
    o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="2.8" fill="${ROSE}"/>`;
    o += text(cx, cy - 10, r.label, 13, ROSE, 'middle', 'bold');
  }
  // the flat stretches: one length is best; which one, as the penalty grows (Theorem 9)
  const bounds = [0, ...T9.flatMap((r) => [r.entry, r.exit]), GP.amax];
  BEST.forEach((s, k) => { o += text(GX((bounds[2 * k] + bounds[2 * k + 1]) / 2), yb + 22, s, 12.5, MINT, 'middle', 'bold'); });
  o += `<line x1="${x0 + 2}" y1="${yb - 1.6}" x2="${f(GX(T9[0].entry))}" y2="${yb - 1.6}" stroke="${MINT}" stroke-width="3" stroke-linecap="round"/>`;
  for (let k = 0; k < 2; k++) o += `<line x1="${f(GX(T9[k].exit))}" y1="${yb - 1.6}" x2="${f(GX(T9[k + 1].entry))}" y2="${yb - 1.6}" stroke="${MINT}" stroke-width="3" stroke-linecap="round"/>`;
  o += `<line x1="${f(GX(T9[2].exit))}" y1="${yb - 1.6}" x2="${x1}" y2="${yb - 1.6}" stroke="${MINT}" stroke-width="3" stroke-linecap="round"/>`;
  o += text(GX(0.0058), yb - 34, 'one length', 12.5, MINT, 'middle', 'bold');
  o += text(GX(0.0058), yb - 18, 'is best', 12.5, MINT, 'middle', 'bold');
  o += text((x0 + x1) / 2, yb + 50, 'heavier penalty for stale news', 12, dim, 'middle');
  return o;
}

const draw = () => {
  check();
  LABELS.length = 0;
  let s = '';
  s += text(40, 72, 'Stick with one length,', 32, ink, 'start', 'bold');
  s += text(40, 108, 'or alternate?', 32, ink, 'start', 'bold');
  s += text(40, 150, 'A sensor sends readings and never learns which arrive.', 15, AMBER);
  s += text(40, 175, 'Short packets are quick but often lost; long ones are', 15, ink);
  s += text(40, 196, 'slow but reliable. For average staleness, alternating', 15, ink);
  s += text(40, 217, 'lengths can never beat the best single length by more', 15, ink);
  s += text(40, 238, 'than about 4%. Under a heavy penalty for very stale', 15, ink);
  s += text(40, 259, 'data it can, and the paper says exactly when.', 15, ink);
  s += text(40, 322, 'Model results on five published simulated error', 12, dim);
  s += text(40, 338, 'rates; not peer reviewed.', 12, dim);
  s += sawtooth();
  s += savings();
  checkLabels();
  return s;
};

const description = 'Banner for a paper on choosing packet lengths for status updates sent without acknowledgements. Headline: Stick with one length, or alternate? Text: a sensor sends readings and never learns which arrive; short packets are quick but often lost, long ones slow but reliable; for average staleness, alternating lengths can never beat the best single length by more than about 4%; under a heavy penalty for very stale data it can, and the paper says exactly when. A note says these are model results on five published simulated error rates, not peer reviewed. Middle panel, titled "age of the receiver\'s news", follows Figure 1 of the paper: an amber sawtooth line rises steadily and drops back to the packet length each time an update is delivered; a row of slots under the time axis is mint for delivered packets and pink for lost ones, with mint dots where the age drops and pink rings where it keeps growing, labelled "delivered" and "lost"; the axis note reads "time, one 350-unit packet each slot". Right panel, titled "saving from alternating", follows Theorem 9 and Figure 3: along an axis labelled "heavier penalty for stale news" the saving is zero almost everywhere, marked by a mint line labelled "one length is best", with the best single length written underneath in four stretches, 350, 375, 400 and 425; three narrow pink peaks rise between them, labelled 0.13%, 0.99% and 2.11%.';

const thumbnailHero = () => {
  check();
  const yb = 250, x0 = 340, x1 = 940, amax = GP.amax, top = 140;
  const X = (a) => x0 + (a / amax) * (x1 - x0), Y = (p) => yb - (p / T9[2].peak) * top;
  let d = `M${x0} ${yb}`;
  for (const r of T9) d += `L${f(X(r.entry))} ${yb}L${f(X(r.tie))} ${f(Y(r.peak))}L${f(X(r.exit))} ${yb}`;
  d += `L${x1} ${yb}`;
  return `<div class="eq-label">AGE OF INFORMATION · NO FEEDBACK · CODE LENGTHS</div>
  <svg viewBox="290 90 700 200" style="width:100%;height:200px" aria-label="A flat mint baseline with three narrow pink peaks of increasing height: the saving from alternating code lengths for five published codes, nonzero only in three narrow ranges of the staleness penalty."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/><path d="${d}" fill="${ROSE}" fill-opacity="0.3" stroke="${ROSE}" stroke-width="4" stroke-linejoin="round"/><line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${MINT}" stroke-width="5" stroke-linecap="round"/></svg>
  <div class="eq">stick with one length, or alternate?</div>
  <div class="note">exact decision rule and sharp limits · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
