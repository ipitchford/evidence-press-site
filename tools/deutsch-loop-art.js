'use strict';
// Banner for deutsch-ctc-parity-quadratic-queries (DOI 10.5281/zenodo.25136353).
// "This image helps the reader understand" how a small quantum register can detect an odd count: its levels form two
// ladders, one fixed and one that slides with the number of ones read; the ladders share a level exactly when the count is
// odd, and that shared level protects the register from a leak, so it stays full for odd counts and empties for even ones.
// Layout: house layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): two-line headline, a short
// plain-English statement and a caveat in the left column; a labelled, source-backed diagram on the right.
// Source: Figure 1 and Section 4.2 of the paper, at m = 3 (N = 18 sampled bits, d = 6 active levels). Mean levels of the
// sliding list A are A_j = w - (2j + 1), j = 0, 1, 2; the fixed list B has B_k = 2mk = 6k, k = 0, 1, 2. The panels show
// w = 7 (odd: A_0 = 6 meets B_1 = 6) and w = 8 (even: no level meets). check() recomputes both ladders from these formulas
// and asserts, for every weight 0..18, exactly one coincidence at odd weight and none at even weight (Figure 1(b)), and
// that the drawn panels are w = 7 and w = 8. The vertical scale is the paper's mean energy level; no numbers are drawn.
// "Full" and "drains" paraphrase the paper's plain-English summary (Section 10); the leak is the loss direction u.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const M = 3, N = 2 * M * M;
const ladderA = (w) => Array.from({ length: M }, (_, j) => w - (2 * j + 1));   // slides with the count w
const ladderB = () => Array.from({ length: M }, (_, k) => 2 * M * k);           // fixed
const meets = (w) => ladderA(w).filter((a) => ladderB().includes(a));
const PANELS = [7, 8];
function check() {
  if (N !== 18) throw new Error('Figure 1 uses N = 18');
  for (let w = 0; w <= N; w++) {
    const c = meets(w).length;
    if (c !== (w % 2 ? 1 : 0)) throw new Error(`weight ${w}: ${c} coincidences`);
  }
  if (JSON.stringify(PANELS) !== '[7,8]') throw new Error('panels must be w = 7 and w = 8 as in Figure 1(a)');
  if (meets(7)[0] !== 6) throw new Error('at w = 7 the coincidence is at level 6');
}
// one panel: two ladders side by side on a shared vertical scale
function panel(cx, yTop, yBot, w, s = 1, labels = true) {
  const lo = -2, hi = 13, y = (v) => yBot - (v - lo) / (hi - lo) * (yBot - yTop);
  const xa = cx - 34 * s, xb = cx + 34 * s, half = 24 * s;
  const hit = meets(w);
  let o = '';
  // the leak: a faint arrow below the panel (loss direction)
  for (const b of ladderB()) o += `<line x1="${(xb - half).toFixed(1)}" x2="${(xb + half).toFixed(1)}" y1="${y(b).toFixed(1)}" y2="${y(b).toFixed(1)}" stroke="${MINT}" stroke-width="${(4 * s).toFixed(1)}" stroke-linecap="round"/>`;
  for (const a of ladderA(w)) o += `<line x1="${(xa - half).toFixed(1)}" x2="${(xa + half).toFixed(1)}" y1="${y(a).toFixed(1)}" y2="${y(a).toFixed(1)}" stroke="${ROSE}" stroke-width="${(4 * s).toFixed(1)}" stroke-linecap="round"/>`;
  for (const h of hit) {
    o += `<line x1="${(xa + half).toFixed(1)}" x2="${(xb - half).toFixed(1)}" y1="${y(h).toFixed(1)}" y2="${y(h).toFixed(1)}" stroke="${AMBER}" stroke-width="${(2 * s).toFixed(1)}" stroke-dasharray="${(4 * s).toFixed(1)} ${(3 * s).toFixed(1)}"/>`;
    o += `<circle cx="${cx.toFixed(1)}" cy="${y(h).toFixed(1)}" r="${(17 * s).toFixed(1)}" fill="${AMBER}" fill-opacity="0.16" stroke="${AMBER}" stroke-width="${(2.2 * s).toFixed(1)}"/>`;
  }
  // register fill gauge under the panel: full for odd, draining for even
  const gy = yBot + 52 * s, gw = 110 * s, gh = 12 * s, frac = hit.length ? 1 : 0.06;
  o += `<rect x="${(cx - gw / 2).toFixed(1)}" y="${gy.toFixed(1)}" width="${gw.toFixed(1)}" height="${gh.toFixed(1)}" rx="${(4 * s).toFixed(1)}" fill="none" stroke="${dim}" stroke-width="${(1.3 * s).toFixed(1)}"/>`;
  o += `<rect x="${(cx - gw / 2).toFixed(1)}" y="${gy.toFixed(1)}" width="${(gw * frac).toFixed(1)}" height="${gh.toFixed(1)}" rx="${(4 * s).toFixed(1)}" fill="${hit.length ? AMBER : ROSE}" fill-opacity="0.85"/>`;
  if (labels) {
    o += text(cx, yTop - 14, w % 2 ? 'odd count' : 'even count', 15, ink, 'middle', 'bold');
    o += text(cx, gy + gh + 20, hit.length ? 'register stays full' : 'register drains', 12.5, hit.length ? AMBER : dim, 'middle');
  }
  return { o, y, xa, xb, hit };
}
function scene(s = 1, labels = true) {
  let o = '';
  const p1 = panel(720, 104, 262, 7, s, labels), p2 = panel(960, 104, 262, 8, s, labels);
  o += p1.o + p2.o;
  if (labels) {
    for (const c of [720, 960]) {
      o += text(c - 34, 282, 'slides with', 11.5, ROSE, 'middle');
      o += text(c - 34, 295, 'the count', 11.5, ROSE, 'middle');
      o += text(c + 34, 282, 'fixed', 11.5, MINT, 'middle');
      o += text(c + 34, 295, 'ladder', 11.5, MINT, 'middle');
    }
    const yh = p1.y(p1.hit[0]);
    o += `<line x1="${(720 + 20).toFixed(1)}" y1="${(yh - 12).toFixed(1)}" x2="832" y2="140" stroke="${AMBER}" stroke-width="1.2"/>`;
    o += text(838, 138, 'levels coincide:', 12.5, AMBER, 'start', 'bold');
    o += text(838, 154, 'protected from the leak', 12.5, AMBER, 'start');
    o += text(1030, 156, 'no level', 12.5, dim, 'start');
    o += text(1030, 172, 'is shared', 12.5, dim, 'start');
  }
  return o;
}
const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'A notebook that must end', 32, ink, 'start', 'bold');
  s += text(40, 108, 'as it began', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Deutsch’s model of time travel demands that a register', 15, ink);
  s += text(40, 173, 'leave a computation exactly as it entered. Inside that', 15, ink);
  s += text(40, 194, 'model, an ordinary register of D states must read about', 15, ink);
  s += text(40, 215, 'n/D input bits per round to find a parity. A quantum', 15, ink);
  s += text(40, 236, 'register of the same size needs only about n/D², because', 15, ink);
  s += text(40, 257, 'its levels can be tuned to line up exactly when the count', 15, ink);
  s += text(40, 278, 'is odd.', 15, ink);
  s += text(40, 330, 'A theoretical model with no known physical realisation;', 12, dim);
  s += text(40, 346, 'counts are per round, not total work; noise tolerance is tiny.', 12, dim);
  s += scene();
  return s;
};
const description = 'Banner for a paper on computing parity inside Deutsch’s theoretical model of a closed timelike curve. Headline: A notebook that must end as it began. Text: Deutsch’s model of time travel demands that a register leave a computation exactly as it entered; inside that model an ordinary register of D states must read about n/D input bits per round to find a parity, while a quantum register of the same size needs only about n/D squared, because its levels can be tuned to line up exactly when the count is odd. A note says this is a theoretical model with no known physical realisation, that counts are per round rather than total work, and that the noise tolerance is tiny. On the right, two panels labelled odd count and even count each show two short ladders of horizontal levels: a pink ladder labelled "slides with the count" and a green fixed ladder. In the odd panel one pink level and one green level sit at the same height, circled in amber and labelled "levels coincide: protected from the leak", and a gauge below reads "register stays full". In the even panel no level is shared and the gauge reads "register drains". The ladders follow Figure 1 of the paper at weights 7 and 8 with 18 sampled bits. No numbers are shown.';
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">CLOSED TIMELIKE CURVES · QUERY COMPLEXITY · QUANTUM MEMORY</div>
  <svg viewBox="620 80 440 260" style="width:100%;height:200px" aria-label="Two panels of two short ladders of levels; in the left panel one level of each ladder sits at the same height and is circled; in the right panel no level is shared.">${scene(1, false)}</svg>
  <div class="eq">n/D queries per pass against n/D²</div>
  <div class="note">a theoretical model · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check };
