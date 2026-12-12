'use strict';
// Banner for when-one-queue-always-goes-first (DOI 10.5281/zenodo.25107988).
// "This image helps the reader understand" that one server at one doorway must choose between a line of impatient jobs
// (hourglasses with sand running low) and a line of quicker jobs of varying length (short and long cards), and that the
// answer is a region of rates: behind the lines a soft field is split by a diagonal into a teal region (one class first at
// every backlog) and a plum region, with a thin plum wedge along the boundary where a reward premium is needed.
// Sources. The field is the right panel of Figure 1 of the paper (Theorem 1(2) at equal reward rates, m = 1, n = 1.25, axes
// 1/a and 1/b on [0, 3]); check() re-derives every polygon from the two inequalities of (3) on a grid of sample points.
// The two lines are a state of Figure 2 (right panel): 7 Retail node 3 jobs (cards; the faster, more patient group) and
// 5 Platinum jobs (hourglasses; the more impatient group), at which the optimal first action is Platinum, so the lead
// hourglass is at the doorway. check() recomputes that action with the first-event optimality equations (Section 2) at the
// printed hourly rates, unit rewards, and compares it with the recorded exact value. Card lengths and sand levels are
// schematic (service and patience times are random); no numbers or text appear in the banner.
// Reference: house style of earlier banners (dark ground, soft ink, one readable relationship over exact structure).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const TEAL = '#3f8f87', PLUM = '#7d3f5c', WEDGE = '#e08fb4';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;

// ---- Figure 1, right panel: equal reward rates, time in units of the class-1 mean service time ----
const FIG1 = { m: 1, n: 1.25, span: 3 };
// Theorem 1(2): with p = q, class 1 first at every backlog iff 1/a + 1/n <= 1/b + 1/m and min(a, n) >= min(b, m).
// With x = 1/a and y = 1/b the second condition reads max(x, 1/n) <= max(y, 1/m).
function region(x, y) {
  const { m, n } = FIG1;
  if (x + 1 / n > y + 1 / m) return 'fails';      // the two-job comparison already fails (grey in Figure 1)
  if (Math.max(x, 1 / n) > Math.max(y, 1 / m)) return 'wedge';  // premium needed (plum in Figure 1)
  return 'teal';                                   // class 1 first at every backlog
}
// The same regions as polygons in (x, y); vertices from the lines y = x - (1/n - 1/m), x = 1 and y = x.
const POLY = {
  teal: [[0, 0], [0.2, 0], [1, 0.8], [1, 1], [3, 3], [0, 3]],
  wedge: [[1, 0.8], [3, 2.8], [3, 3], [1, 1]],
  fails: [[0.2, 0], [3, 0], [3, 2.8]],
};
const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// ---- Figure 2, right panel: Retail node 3 (class 1) and Platinum (class 2), printed hourly rates, unit rewards ----
const BANK = { m: 17.25, a: 5.22, n: 17.20, b: 7.50 };
const CARDS = [1.0, 0.55, 1.35, 0.75, 1.15, 0.5, 0.9];     // 7 Retail jobs; lengths schematic
const SAND = [0.2, 0.32, 0.24, 0.38, 0.28];                 // 5 Platinum jobs; sand left schematic
const RECORDED_GAP = -0.0693259288318419;                   // Retail-first minus Platinum-first at (7, 5), exact DP
function firstActionGap(I, J) {
  const { m, a, n, b } = BANK;
  const V = new Map(), S = new Map();
  const v = (i, j) => {
    const key = i + ',' + j;
    if (V.has(key)) return V.get(key);
    let best = 0;
    if (i > 0 || j > 0) best = Math.max(i > 0 ? 1 + s(1, i - 1, j) : -Infinity, j > 0 ? 1 + s(2, i, j - 1) : -Infinity);
    V.set(key, best); return best;
  };
  // value at the service completion of a class-k job started with i class-1 and j class-2 jobs waiting
  const s = (k, i, j) => {
    const key = k + ':' + i + ',' + j;
    if (S.has(key)) return S.get(key);
    const mu = k === 1 ? m : n, tot = mu + i * a + j * b;
    let r = mu * v(i, j);
    if (i > 0) r += i * a * s(k, i - 1, j);
    if (j > 0) r += j * b * s(k, i, j - 1);
    S.set(key, r / tot); return r / tot;
  };
  return (1 + s(1, I - 1, J)) - (1 + s(2, I, J - 1));
}

function check() {
  // Figure 1: the drawn polygons are exactly the regions of Theorem 1(2) (sampled off the boundaries)
  let n = 0;
  for (let p = 0; p < 61; p++) for (let q = 0; q < 61; q++) {
    const x = 0.0007 + p * 0.0499, y = 0.0013 + q * 0.0499;
    const want = region(x, y);
    const got = Object.keys(POLY).filter((k) => inside(POLY[k], x, y));
    if (got.length !== 1 || got[0] !== want) throw new Error(`Figure 1 region mismatch at (${x}, ${y}): ${got} vs ${want}`);
    n++;
  }
  if (n !== 3721) throw new Error('sample count');
  if (region(2, 1.85) !== 'wedge' || region(0.5, 0.6) !== 'teal' || region(0.5, 0.2) !== 'fails' || region(0.9, 0.75) !== 'teal') throw new Error('region spot checks');
  // Figure 2: at 7 Retail and 5 Platinum jobs the optimal first action is Platinum (the hourglass line goes first)
  if (CARDS.length !== 7 || SAND.length !== 5) throw new Error('line lengths must be the Figure 2 state (7, 5)');
  const { m, a, n: nn, b } = BANK;
  if (!(m > nn && a < b && m * a < nn * b)) throw new Error('Retail must be faster and more patient, with the smaller product');
  const g = firstActionGap(7, 5);
  if (!(g < -0.01) || Math.abs(g - RECORDED_GAP) > 1e-9) throw new Error('first action at (7, 5) differs from the recorded value: ' + g);
  if (Math.max(...CARDS) / Math.min(...CARDS) < 2) throw new Error('cards must read as short and long');
  if (SAND.some((l) => l <= 0 || l >= 0.5)) throw new Error('sand must be running low');
}

// ---- drawing ----
const f = (v) => v.toFixed(1);
const X = (x) => (W * x) / FIG1.span, Y = (y) => H - (H * y) / FIG1.span;
const pts = (poly) => poly.map(([x, y]) => `${f(X(x))},${f(Y(y))}`).join(' ');

function field(id) {
  let o = `<defs><filter id="${id}-soft" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.2"/></filter>`;
  o += `<linearGradient id="${id}-veil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${GROUND}" stop-opacity="0.05"/><stop offset="0.62" stop-color="${GROUND}" stop-opacity="0.35"/><stop offset="1" stop-color="${GROUND}" stop-opacity="0.8"/></linearGradient>`;
  o += `<radialGradient id="${id}-glow" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stop-color="${AMBER}" stop-opacity="0.42"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient></defs>`;
  o += `<g filter="url(#${id}-soft)">`;
  o += `<polygon points="${pts(POLY.teal)}" fill="${TEAL}" fill-opacity="0.42"/>`;
  o += `<polygon points="${pts(POLY.fails)}" fill="${PLUM}" fill-opacity="0.5"/>`;
  o += `<polygon points="${pts(POLY.wedge)}" fill="${WEDGE}" fill-opacity="0.62"/>`;
  o += '</g>';
  o += `<rect width="${W}" height="${H}" fill="url(#${id}-veil)"/>`;
  return o;
}

function hourglass(cx, base, h, level, glow = false) {
  const w = h * 0.62, top = base - h, mid = base - h / 2, half = h / 2 - 3;
  let o = '';
  if (glow) o += `<ellipse cx="${f(cx)}" cy="${f(mid)}" rx="${f(h * 0.75)}" ry="${f(h * 0.8)}" fill="${AMBER}" fill-opacity="0.14"/>`;
  // sand left in the upper bulb, the thin stream and the pile below
  const tl = half * level, tw = (w / 2 - 2) * level;
  o += `<path d="M${f(cx - tw)} ${f(mid - tl - 1.5)}L${f(cx + tw)} ${f(mid - tl - 1.5)}L${f(cx)} ${f(mid - 1)}Z" fill="${AMBER}"/>`;
  o += `<line x1="${f(cx)}" y1="${f(mid - 1)}" x2="${f(cx)}" y2="${f(base - 3 - half * (1 - level) * 0.7)}" stroke="${AMBER}" stroke-width="1.2" stroke-opacity="0.9"/>`;
  const ph = half * (1 - level) * 0.72;
  o += `<path d="M${f(cx - w / 2 + 2.5)} ${f(base - 3)}Q${f(cx)} ${f(base - 3 - ph * 1.6)} ${f(cx + w / 2 - 2.5)} ${f(base - 3)}Z" fill="${AMBER}"/>`;
  // glass and frame
  o += `<path d="M${f(cx - w / 2)} ${f(top + 3)}L${f(cx + w / 2)} ${f(top + 3)}L${f(cx + 2)} ${f(mid)}L${f(cx + w / 2)} ${f(base - 3)}L${f(cx - w / 2)} ${f(base - 3)}L${f(cx - 2)} ${f(mid)}Z" fill="${ROSE}" fill-opacity="0.08" stroke="${ROSE}" stroke-width="1.6" stroke-linejoin="round"/>`;
  o += `<line x1="${f(cx - w / 2 - 3)}" y1="${f(top + 1.5)}" x2="${f(cx + w / 2 + 3)}" y2="${f(top + 1.5)}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  o += `<line x1="${f(cx - w / 2 - 3)}" y1="${f(base - 1.5)}" x2="${f(cx + w / 2 + 3)}" y2="${f(base - 1.5)}" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  return o;
}

function card(x, base, len, h) {
  const w = 20 + 44 * len;
  let o = `<rect x="${f(x - w)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" rx="4" fill="${MINT}" fill-opacity="0.78" stroke="${ink}" stroke-opacity="0.7" stroke-width="1.2"/>`;
  o += `<line x1="${f(x - w + 6)}" y1="${f(base - h + 9)}" x2="${f(x - 6)}" y2="${f(base - h + 9)}" stroke="${GROUND}" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>`;
  return [o, w];
}

// The doorway and the two lines. The hourglass line runs on the upper lane, the card line on the lower lane; the lead
// hourglass stands in the doorway (the optimal first start at this backlog).
function scene(s = 1) {
  const door = { x: 884, base: 372, w: 124, h: 224 };
  const dx = door.x, top = door.base - door.h, r = door.w / 2, lane = 318;
  let o = '';
  o += `<line x1="200" y1="${door.base}" x2="1140" y2="${door.base}" stroke="${ink}" stroke-opacity="0.22" stroke-width="1.4"/>`;
  // lanes: two faint guides that meet at the threshold
  o += `<path d="M300 ${lane + 3}H${dx - 86}Q${dx - 40} ${lane + 3} ${dx - 24} ${door.base - 4}" fill="none" stroke="${dim}" stroke-opacity="0.32" stroke-width="1.3" stroke-dasharray="5 6"/>`;
  o += `<path d="M260 ${door.base - 2}H${dx - 24}" fill="none" stroke="${dim}" stroke-opacity="0.32" stroke-width="1.3" stroke-dasharray="5 6"/>`;
  // the doorway: warm light inside an arched frame
  const arch = `M${dx - r} ${door.base}V${top + r}A${r} ${r} 0 0 1 ${dx + r} ${top + r}V${door.base}Z`;
  o += `<path d="${arch}" fill="url(#__ID__-glow)"/>`;
  o += `<path d="${arch}" fill="${AMBER}" fill-opacity="0.07" stroke="${ink}" stroke-opacity="0.85" stroke-width="${f(2.6 * s)}" stroke-linejoin="round"/>`;
  o += `<line x1="${dx - r - 16}" y1="${door.base}" x2="${dx + r + 16}" y2="${door.base}" stroke="${ink}" stroke-opacity="0.85" stroke-width="2.8" stroke-linecap="round"/>`;
  // hourglass line: the first one in the doorway, the rest waiting on the upper lane
  o += hourglass(dx, door.base - 6, 66, SAND[0], true);
  for (let k = 1; k < SAND.length; k++) o += hourglass(dx - 118 - (k - 1) * 64, lane, 54, SAND[k]);
  // card line on the lower lane, waiting behind the threshold
  let x = dx - 84;
  for (const len of CARDS) { const [c, w] = card(x, door.base - 5, len, 30); o += c; x -= w + 12; }
  return o;
}

const draw = () => {
  check();
  let s = field('oqf');
  s += scene().replace(/__ID__/g, 'oqf');
  if (/<(text|tspan|title|desc|foreignObject)\b/.test(s)) throw new Error('the banner carries no text or numbers');
  return s;
};

const description = 'Banner for a paper on when one class of jobs should always be served first when waiting jobs give up. On a dark ground, a soft field is split by a shallow diagonal: teal above and to the left, deep plum below and to the right, and a thin bright plum wedge running along part of the boundary. The field follows the right panel of Figure 1 of the paper, where teal marks rates at which one class goes first at every backlog and the plum wedge marks rates at which a reward premium is needed. In front of it, two short lines of figures wait at one arched doorway lit from within. The upper line is five small hourglasses with their sand running low, standing for impatient jobs; the first hourglass already stands in the doorway. The lower line is seven cards of different lengths, short and long, standing for jobs that differ in service time. The lines match a backlog in Figure 2 of the paper at which the more impatient group should start first. There are no numbers or words.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">STOCHASTIC SCHEDULING · ABANDONMENT · STRICT PRIORITY</div>
  <svg viewBox="290 110 700 300" style="width:100%;height:200px" aria-label="Two short lines waiting at an arched doorway: small hourglasses with sand running low on the upper lane, the first already in the doorway, and cards of different lengths on the lower lane, over a soft teal and plum field with a thin plum wedge along the boundary."><rect width="${W}" height="${H}" fill="${GROUND}"/>${field('oqt')}${scene(1.2).replace(/__ID__/g, 'oqt')}</svg>
  <div class="eq">quick jobs or impatient jobs first?</div>
  <div class="note">exact priority conditions · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
