'use strict';
// Banner for sharp-free-order-prophet (DOI 10.5281/zenodo.25213190).
// "This image helps the reader understand" that when one item is sold to independent offers inspected in an order chosen
// in advance, a fixed order with fixed thresholds always secures at least gamma ~ 74.54% of the expected best offer, that
// no rule can promise more, and where this sits among other guarantees: one half for any fixed order, 1 - 1/e for the
// correlation-gap bound, 4/5 for exactly two offers, and the earlier free-order guarantees 0.7251, 0.7258 and 0.74500001.
// Layout: house layout of the banners (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain
// statement and caveat in the left column; on the right a labelled, source-backed diagram. All text goes through text().
// Source. Figure 1 of the paper (paper/manuscript.tex, label fig:scale): a linear 0-100% scale (12 TikZ units) with marks
// at 50% (any fixed order), 1 - 1/e, gamma and 4/5 (two offers), and a strip magnifying 72%-75% (12 units) with 0.7251
// (Peng and Tang 2022), 0.7258 (Bubna and Chiplunkar), 0.74500001 (Peng and Tang 2026) and gamma. check() recomputes
// every TikZ coordinate of that figure from the printed value and requires agreement to 1e-3 units; gamma is the
// certified bracket of proof/constant.py (checks/constant-v3.log). checkLabels() keeps every label inside the image,
// clear of the left column and of every other label, including the rotated caption.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#9cc9f2';
const colors = [AMBER, SKY, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// ---- the sources ----
const GAMMA_LO = 0.74544033211423, GAMMA_HI = 0.74544033211424;   // checks/constant-v3.log
const GAMMA = (GAMMA_LO + GAMMA_HI) / 2;
const E1 = 1 - Math.exp(-1);
// Figure 1 of the paper, upper scale: value -> TikZ x in [0, 12]; lower strip: value -> TikZ x = 400 (v - 0.72).
const UPPER = [
  { v: 0.5, tikz: 6.000, top: 'any fixed order', bot: '50%' },
  { v: E1, tikz: 7.585, top: '1 − 1/e', bot: '63.2%' },
  { v: GAMMA, tikz: 8.945, gamma: true },
  { v: 0.8, tikz: 9.600, top: 'two offers', bot: '80%' },
  { v: 1.0, tikz: 12.000, top: 'prophet', bot: '100%' },
];
const STRIP = [
  { v: 0.7251, tikz: 2.040, s: '72.51%', who: 'Peng–Tang 2022', above: true },
  { v: 0.7258, tikz: 2.320, s: '72.58%', who: 'Bubna–Chiplunkar', above: false },
  { v: 0.74500001, tikz: 10.000, s: '74.500001%', who: 'Peng–Tang 2026', above: true },
  { v: GAMMA, tikz: 10.176, s: '74.544%', who: 'this paper: γ', above: false, gamma: true },
];
const SHADE = [0.72, 0.75];   // the magnified range, shaded on the upper scale (TikZ 8.640 to 9.000)

function check() {
  if (!(GAMMA_LO < GAMMA_HI && GAMMA_HI - GAMMA_LO < 2e-14)) throw new Error('gamma bracket');
  for (const m of UPPER) if (Math.abs(12 * m.v - m.tikz) > 1e-3) throw new Error('upper scale coordinate of ' + m.v);
  for (const m of STRIP) if (Math.abs(400 * (m.v - 0.72) - m.tikz) > 1e-3) throw new Error('strip coordinate of ' + m.v);
  if (Math.abs(12 * SHADE[0] - 8.64) > 1e-9 || Math.abs(12 * SHADE[1] - 9.0) > 1e-9) throw new Error('shaded range');
  if ((100 * GAMMA).toFixed(2) !== '74.54' || (100 * GAMMA).toFixed(3) !== '74.544' || (100 * GAMMA).toFixed(1) !== '74.5') throw new Error('gamma rounding');
  if ((100 * E1).toFixed(1) !== '63.2') throw new Error('1 - 1/e rounding');
  for (const m of STRIP) if (!m.gamma && (100 * m.v).toPrecision(m.s.length - 2) + '%' !== m.s) throw new Error('strip label ' + m.s);
  // the ordering the figure shows: every earlier guarantee lies below gamma, gamma below 4/5
  const earlier = STRIP.filter((m) => !m.gamma).map((m) => m.v);
  if (!(earlier.every((v) => v < GAMMA_LO) && GAMMA_HI < 0.8 && E1 < 0.7251)) throw new Error('ordering');
  return true;
}

// ---- geometry ----
const U = { x0: 640, x1: 1150, y: 150 };    // upper scale, 0% to 100%
const S = { x0: 640, x1: 1150, y: 300 };    // strip, 72% to 75%
const UX = (v) => U.x0 + (U.x1 - U.x0) * v;
const SX = (v) => S.x0 + ((S.x1 - S.x0) * (v - 0.72)) / 0.03;

const LEFT = [
  { x: 40, y: 70, s: 'Choose the order, keep 74.5%', size: 30, weight: 'bold' },
  { x: 40, y: 106, s: '— and no one can promise more', size: 30, weight: 'bold' },
  { x: 40, y: 150, s: 'Offers arrive one at a time and must be taken or lost', size: 15 },
  { x: 40, y: 171, s: 'on the spot. If you may choose the order in advance,', size: 15 },
  { x: 40, y: 192, s: 'a fixed order and fixed thresholds always secure at', size: 15 },
  { x: 40, y: 213, s: 'least 74.54% of the expected best offer. Offers that', size: 15 },
  { x: 40, y: 234, s: 'differ from one another never make the worst case', size: 15 },
  { x: 40, y: 255, s: 'worse than identical offers.', size: 15 },
  { x: 40, y: 318, s: 'A fraction of an expected value, not a chance of', size: 12, color: dim },
  { x: 40, y: 334, s: 'picking the best. The proof is computer-assisted and', size: 12, color: dim },
  { x: 40, y: 350, s: 'has not been peer reviewed.', size: 12, color: dim },
];

function rightLabels() {
  const L = [];
  L.push({ x: U.x0, y: 44, s: 'Guaranteed share of the expected best offer', size: 13, color: dim, axis: true });
  for (const m of UPPER) {
    const x = UX(m.v);
    if (m.gamma) {
      L.push({ x, y: U.y + 62, s: 'γ ≈ 74.54%', size: 17, weight: 'bold', color: AMBER, anchor: 'middle' });
      L.push({ x, y: U.y + 80, s: 'order chosen in advance', size: 12, color: AMBER, anchor: 'middle' });
      continue;
    }
    const anchor = m.v === 1 || m.v === 0.5 ? 'end' : 'middle', xx = m.v === 1 || m.v === 0.5 ? x + 4 : x;
    L.push({ x: xx, y: U.y - 30, s: m.top, size: 12.5, color: ink, anchor });
    L.push({ x: xx, y: U.y - 14, s: m.bot, size: 12, color: dim, anchor });
  }
  L.push({ x: U.x0, y: U.y + 20, s: '0%', size: 12, color: dim, anchor: 'middle', axis: true });
  L.push({ x: S.x0, y: S.y + 34, s: '72%', size: 11.5, color: dim, anchor: 'middle', axis: true });
  L.push({ x: S.x1, y: S.y + 34, s: '75%', size: 11.5, color: dim, anchor: 'middle', axis: true });
  L.push({ x: (S.x0 + S.x1) / 2, y: S.y + 70, s: 'magnified 72%–75%: guarantees when the order is chosen', size: 12.5, color: dim, anchor: 'middle', axis: true });
  for (const m of STRIP) {
    const x = SX(m.v), col = m.gamma ? AMBER : ink;
    if (m.above) {
      const anchor = m.v > 0.74 ? 'end' : 'start', dx = m.v > 0.74 ? -4 : -4;
      L.push({ x: x + dx, y: S.y - 34, s: m.s, size: 13, weight: 'bold', color: col, anchor });
      L.push({ x: x + dx, y: S.y - 18, s: m.who, size: 11.5, color: dim, anchor });
    } else {
      const anchor = m.gamma ? 'end' : 'start', dx = m.gamma ? 8 : 4;
      L.push({ x: x + dx, y: S.y + 28, s: m.s, size: 13, weight: 'bold', color: col, anchor });
      L.push({ x: x + dx, y: S.y + 44, s: m.who, size: 11.5, color: m.gamma ? AMBER : dim, anchor });
    }
  }
  return L;
}

// Generous Arial box of a label: bold about 0.6 em per character, regular about 0.53 em; height 0.75 em above the
// baseline and 0.25 em below.
function box(t) {
  const w = [...t.s].length * t.size * (t.weight === 'bold' ? 0.6 : 0.53);
  const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
  return { x0, x1: x0 + w, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
}
const overlap = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
function checkLabels() {
  const R = rightLabels(), all = LEFT.concat(R), boxes = all.map(box);
  boxes.forEach((b, i) => {
    if (b.x0 < 4 || b.x1 > W - 4 || b.y0 < 4 || b.y1 > H - 4) throw new Error('label "' + all[i].s + '" leaves the image');
  });
  const leftEdge = Math.max(...LEFT.map((t) => box(t).x1));
  R.forEach((t) => { if (box(t).x0 < leftEdge + 20) throw new Error('label "' + t.s + '" runs into the left column'); });
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    if (overlap(boxes[i], boxes[j])) throw new Error('labels "' + all[i].s + '" and "' + all[j].s + '" overlap');
  }
  // labels stay off both scale lines (the bands y +- 6 around each line)
  R.forEach((t) => {
    const b = box(t);
    for (const y of [U.y, S.y]) if (b.y0 < y + 6 && b.y1 > y - 6) throw new Error('label "' + t.s + '" crosses a scale line');
    // and off the two dashed connectors and the gamma leader (sampled, 2 px margin)
    for (const [x1, y1, x2, y2] of LINES()) for (let k = 0; k <= 200; k++) {
      const x = x1 + ((x2 - x1) * k) / 200, y = y1 + ((y2 - y1) * k) / 200;
      if (x > b.x0 - 2 && x < b.x1 + 2 && y > b.y0 - 2 && y < b.y1 + 2) throw new Error('label "' + t.s + '" crosses a connector');
    }
  });
  return true;
}

// the dashed connectors from the shaded range to the strip ends, and the leader from gamma to its label
const LINES = () => [[UX(SHADE[0]), U.y + 9, S.x0, S.y - 54], [UX(SHADE[1]), U.y + 9, S.x1, S.y - 54], [UX(GAMMA), U.y + 17, UX(GAMMA), U.y + 44]];
function diagram() {
  let o = '';
  // upper scale with the shaded magnified range
  o += `<rect x="${f(UX(SHADE[0]))}" y="${U.y - 9}" width="${f(UX(SHADE[1]) - UX(SHADE[0]))}" height="18" fill="${AMBER}" fill-opacity="0.28"/>`;
  o += `<line x1="${U.x0}" y1="${U.y}" x2="${U.x1}" y2="${U.y}" stroke="${dim}" stroke-width="2"/>`;
  o += `<line x1="${U.x0}" y1="${U.y - 6}" x2="${U.x0}" y2="${U.y + 6}" stroke="${dim}" stroke-width="1.5"/>`;
  for (const m of UPPER) {
    const x = UX(m.v);
    if (m.gamma) o += `<line x1="${f(x)}" y1="${U.y - 15}" x2="${f(x)}" y2="${U.y + 15}" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/>`;
    else o += `<line x1="${f(x)}" y1="${U.y - 7}" x2="${f(x)}" y2="${U.y + 7}" stroke="${ink}" stroke-width="2"/>`;
  }
  // connectors from the shaded range to the strip
  const [c0, c1, lead] = LINES();
  for (const [x1, y1, x2, y2] of [c0, c1]) o += `<line x1="${f(x1)}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${dim}" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4 4"/>`;
  o += `<line x1="${f(lead[0])}" y1="${lead[1]}" x2="${f(lead[2])}" y2="${lead[3]}" stroke="${AMBER}" stroke-width="1.5"/>`;
  // magnified strip
  o += `<rect x="${S.x0}" y="${S.y - 9}" width="${S.x1 - S.x0}" height="18" fill="${AMBER}" fill-opacity="0.10"/>`;
  o += `<line x1="${S.x0}" y1="${S.y}" x2="${S.x1}" y2="${S.y}" stroke="${dim}" stroke-width="2"/>`;
  for (const v of [0.72, 0.73, 0.74, 0.75]) o += `<line x1="${f(SX(v))}" y1="${S.y}" x2="${f(SX(v))}" y2="${S.y + 8}" stroke="${dim}" stroke-width="1.2"/>`;
  for (const m of STRIP) {
    const x = SX(m.v);
    if (m.gamma) o += `<line x1="${f(x)}" y1="${S.y - 14}" x2="${f(x)}" y2="${S.y + 14}" stroke="${AMBER}" stroke-width="4" stroke-linecap="round"/>`;
    else o += `<line x1="${f(x)}" y1="${S.y - 10}" x2="${f(x)}" y2="${S.y + 10}" stroke="${SKY}" stroke-width="2.5"/>`;
  }
  for (const t of rightLabels()) o += text(f(t.x), f(t.y), t.s, t.size, t.color || ink, t.anchor || 'start', t.weight || 'normal');
  return o;
}

const draw = () => {
  check();
  checkLabels();
  let s = '';
  for (const t of LEFT) s += text(t.x, t.y, t.s, t.size, t.color || ink, 'start', t.weight || 'normal');
  s += diagram();
  return s;
};

const description = 'Banner for a paper on the free-order prophet inequality. Headline: Choose the order, keep 74.5%, and no one can promise more. Text: offers arrive one at a time and must be taken or lost on the spot; if you may choose the order in advance, a fixed order and fixed thresholds always secure at least 74.54% of the expected best offer; offers that differ from one another never make the worst case worse than identical offers. A note says that this is a fraction of an expected value, not a chance of picking the best, and that the proof is computer-assisted and has not been peer reviewed. On the right, Figure 1 of the paper: a scale of the guaranteed share of the expected best offer from 0% to 100%, with marks at 50% (any fixed order), 63.2% (1 − 1/e), 80% (two offers) and 100% (the prophet), and a thick amber mark at γ ≈ 74.54% for an order chosen in advance. A shaded band from 72% to 75% is magnified in a strip below, which shows the earlier guarantees 72.51% (Peng–Tang 2022), 72.58% (Bubna–Chiplunkar) and 74.500001% (Peng–Tang 2026), and γ = 74.544% from this paper.';

const thumbnailHero = () => {
  check();
  let o = `<line x1="${U.x0}" y1="${U.y}" x2="${U.x1}" y2="${U.y}" stroke="${dim}" stroke-width="3"/>`;
  o += `<rect x="${f(UX(SHADE[0]))}" y="${U.y - 11}" width="${f(UX(SHADE[1]) - UX(SHADE[0]))}" height="22" fill="${AMBER}" fill-opacity="0.3"/>`;
  for (const m of UPPER) {
    const x = UX(m.v);
    o += m.gamma ? `<line x1="${f(x)}" y1="${U.y - 20}" x2="${f(x)}" y2="${U.y + 20}" stroke="${AMBER}" stroke-width="6" stroke-linecap="round"/>`
      : `<line x1="${f(x)}" y1="${U.y - 9}" x2="${f(x)}" y2="${U.y + 9}" stroke="${ink}" stroke-width="3"/>`;
  }
  o += `<line x1="${S.x0}" y1="${S.y}" x2="${S.x1}" y2="${S.y}" stroke="${dim}" stroke-width="3"/>`;
  for (const m of STRIP) {
    const x = SX(m.v);
    o += m.gamma ? `<line x1="${f(x)}" y1="${S.y - 20}" x2="${f(x)}" y2="${S.y + 20}" stroke="${AMBER}" stroke-width="6" stroke-linecap="round"/>`
      : `<line x1="${f(x)}" y1="${S.y - 12}" x2="${f(x)}" y2="${S.y + 12}" stroke="${SKY}" stroke-width="3.5"/>`;
  }
  o += `<line x1="${f(UX(SHADE[0]))}" y1="${U.y + 11}" x2="${S.x0}" y2="${S.y - 14}" stroke="${dim}" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  o += `<line x1="${f(UX(SHADE[1]))}" y1="${U.y + 11}" x2="${S.x1}" y2="${S.y - 14}" stroke="${dim}" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  return `<div class="eq-label">PROPHET INEQUALITY · FREE ORDER · SHARP CONSTANT</div>
  <svg viewBox="620 100 550 240" style="width:100%;height:200px" aria-label="Two scales: an amber mark at 74.54% on a scale from 0% to 100%, and below it a magnified strip from 72% to 75% where three earlier guarantees sit just below the amber mark."><rect x="620" y="100" width="550" height="240" fill="${GROUND}"/>${o}</svg>
  <div class="eq">choose the order: γ ≈ 74.54% of the expected best offer</div>
  <div class="note">sharp constant · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
