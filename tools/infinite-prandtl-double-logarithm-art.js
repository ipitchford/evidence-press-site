'use strict';
// Banner for infinite-prandtl-double-logarithm (DOI 10.5281/zenodo.25135618).
// "This image helps the reader understand" that the proven bound on heat transport at infinite Prandtl number carries
// an extra factor above the cube-root law R^(1/3); that this paper halves the exponent of that factor, from
// (log log R)^(1/3) (Otto and Seis 2011) to (log log R)^(1/6) (Theorem 1); that fields obeying every ingredient of the
// proof reach the new curve (Theorem 4), so the ingredients go no further; and that the flat cube-root law itself is
// still unproved.
// Source: Figure 1(a) of the paper and Table 4: the factors (log log R)^(1/3) and (log log R)^(1/6), natural logarithms,
// for R from 10^9 to 10^100 (here unscaled, so the flat line at 1 is the R^(1/3) law). check() asserts the curve formulas
// at every plotted point, that the new curve lies between the law and the earlier bound, that its exponent is half the
// earlier one, and that its end values equal the (log log R)^(1/6) column of Table 4 at 10^9 and 10^100 (1.203, 1.326).
// The markers on the new curve stand for the matching construction of Theorem 4, which attains the order, not the
// constant: they are schematic in height. checkLabels() keeps every label on the canvas, clear of every other label, and
// the left column clear of the diagram.
// Layout: the house banner layout (headline, plain-English finding and caveat on the left, labelled diagram on the right),
// after tools/discoveries-groups-art.js and tools/rayleigh-benard-wall-art.js.
const ink = '#f4f0e8', dim = '#c9c2cf', GROUND = '#1a1420';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#a9cdf2';
const colors = [AMBER, SKY, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const esc = (s) => { if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
// text with optional superscripts: parts are strings or ['sup', s]
const text = (x, y, parts, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  const body = (Array.isArray(parts) ? parts : [parts]).map((p) => (Array.isArray(p)
    ? `<tspan dy="${(-0.38 * size).toFixed(1)}" font-size="${(0.68 * size).toFixed(1)}">${esc(p[1])}</tspan><tspan dy="${(0.38 * size).toFixed(1)}">${' '}</tspan>`
    : esc(p))).join('');
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
};
const plain = (parts) => (Array.isArray(parts) ? parts : [parts]).map((p) => (Array.isArray(p) ? p[1] : p)).join('');

// ---- the curves (Figure 1(a), Theorem 1, Table 4) ----
const LOG10_MIN = 9, LOG10_MAX = 100;
const factor = (log10R, e) => Math.log(log10R * Math.LN10) ** e;               // (log log R)^e, natural logarithms
const E_OLD = 1 / 3, E_NEW = 1 / 6;
const TABLE4 = { 9: 1.203, 100: 1.326 };                                          // (log log R)^(1/6) column of Table 4

// ---- diagram geometry ----
const X0 = 620, X1 = 1120, Y_TOP = 70, Y_BOT = 318;                              // plot frame
const F_LO = 0.9, F_HI = 1.85;                                                   // factor range on the vertical axis
const xOf = (l) => X0 + ((l - LOG10_MIN) / (LOG10_MAX - LOG10_MIN)) * (X1 - X0);
const yOf = (f) => Y_BOT - ((f - F_LO) / (F_HI - F_LO)) * (Y_BOT - Y_TOP);
const STEPS = 120;
const pts = (e) => Array.from({ length: STEPS + 1 }, (_, i) => {
  const l = LOG10_MIN + (i / STEPS) * (LOG10_MAX - LOG10_MIN);
  return { l, f: factor(l, e), x: xOf(l), y: yOf(factor(l, e)) };
});
const OLD = pts(E_OLD), NEW = pts(E_NEW);
const MARKS = [18, 40, 62, 84];                                                  // schematic markers for Theorem 4

function check() {
  if (Math.abs(E_NEW / E_OLD - 0.5) > 1e-12) throw new Error('the new exponent must be half the earlier one');
  for (let i = 0; i <= STEPS; i++) {
    const o = OLD[i], n = NEW[i];
    if (Math.abs(o.f - Math.log(o.l * Math.LN10) ** (1 / 3)) > 1e-12) throw new Error('earlier curve formula');
    if (Math.abs(n.f - Math.log(n.l * Math.LN10) ** (1 / 6)) > 1e-12) throw new Error('new curve formula');
    if (!(1 < n.f && n.f < o.f)) throw new Error('new curve must lie between the law and the earlier bound');
    if (!(n.f > F_LO && o.f < F_HI)) throw new Error('curve outside the axis range');
    if (Math.abs(o.y - yOf(o.f)) > 1e-9 || Math.abs(n.y - yOf(n.f)) > 1e-9) throw new Error('curve not drawn at its value');
  }
  for (const [l, v] of Object.entries(TABLE4)) {
    if (Math.abs(factor(Number(l), E_NEW) - v) > 5e-4) throw new Error(`Table 4 value at 1e${l}`);
  }
  if (Math.abs(NEW[0].f - TABLE4[9]) > 5e-4 || Math.abs(NEW[STEPS].f - TABLE4[100]) > 5e-4) throw new Error('end values');
  if (!(yOf(1) < Y_BOT && yOf(1) > Y_TOP)) throw new Error('the R^(1/3) line must be inside the frame');
  for (const m of MARKS) if (!(m > LOG10_MIN && m < LOG10_MAX)) throw new Error('marker outside range');
}

// ---- labels: estimated boxes, no overlaps, on canvas, left column clear of the diagram ----
const LEFT = [];
const LABELS = [];
function box(x, y, parts, size, anchor) {
  const w = plain(parts).length * size * 0.54, h = size;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return { x0, x1: x0 + w, y0: y - h * 0.75, y1: y + h * 0.22, s: plain(parts) };
}
function checkLabels() {
  const all = LEFT.concat(LABELS);
  for (const b of all) if (b.x0 < 8 || b.x1 > 1192 || b.y0 < 6 || b.y1 > 394) throw new Error('label off canvas: ' + b.s);
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: ${a.s} / ${b.s}`);
  }
  for (const b of LEFT) if (b.x1 > X0 - 70) throw new Error('left column runs into the diagram: ' + b.s);
}

const path = (P) => P.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('');

function scene(labels = true) {
  let o = '';
  // frame and axes
  o += `<rect x="${X0}" y="${Y_TOP}" width="${X1 - X0}" height="${Y_BOT - Y_TOP}" fill="#231b2b" stroke="${dim}" stroke-opacity="0.35" stroke-width="1"/>`;
  // band between the law and the new curve: the part these ingredients cannot remove
  const band = `M${NEW[0].x.toFixed(1)} ${yOf(1).toFixed(1)}` + NEW.map((p) => `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('') + `L${NEW[STEPS].x.toFixed(1)} ${yOf(1).toFixed(1)}Z`;
  o += `<path d="${band}" fill="${MINT}" fill-opacity="0.13"/>`;
  // the R^(1/3) law: flat line at 1, dashed (unproved)
  o += `<line x1="${X0}" y1="${yOf(1).toFixed(1)}" x2="${X1}" y2="${yOf(1).toFixed(1)}" stroke="${ink}" stroke-opacity="0.85" stroke-width="2" stroke-dasharray="8 6"/>`;
  // earlier bound and this paper
  o += `<path d="${path(OLD)}" fill="none" stroke="${SKY}" stroke-width="3" stroke-linejoin="round"/>`;
  o += `<path d="${path(NEW)}" fill="none" stroke="${AMBER}" stroke-width="4" stroke-linejoin="round"/>`;
  for (const m of MARKS) {
    const x = xOf(m), y = yOf(factor(m, E_NEW));
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${MINT}" stroke="${GROUND}" stroke-width="1.5"/>`;
  }
  // halving arrow at the right end
  const ax = X1 - 26, ay0 = OLD[STEPS].y + 6, ay1 = NEW[STEPS].y - 6;
  o += `<line x1="${ax}" y1="${ay0.toFixed(1)}" x2="${ax}" y2="${ay1.toFixed(1)}" stroke="${ink}" stroke-opacity="0.8" stroke-width="1.6"/>`;
  o += `<path d="M${ax - 5} ${(ay1 - 7).toFixed(1)}L${ax} ${ay1.toFixed(1)}L${ax + 5} ${(ay1 - 7).toFixed(1)}" fill="none" stroke="${ink}" stroke-opacity="0.8" stroke-width="1.6"/>`;
  if (!labels) return o;
  const L = (x, y, parts, size, color, anchor = 'start', weight = 'normal') => { LABELS.push(box(x, y, parts, size, anchor)); return text(x, y, parts, size, color, anchor, weight); };
  o += L(X0 + 14, OLD[30].y - 14, ['earlier bound, (log log R)', ['sup', '1/3']], 14, SKY, 'start', 'bold');
  o += L(X0 + 150, NEW[60].y - 14, ['this paper, (log log R)', ['sup', '1/6']], 14, AMBER, 'start', 'bold');
  o += L(X0 + 14, yOf(1) + 22, ['R', ['sup', '1/3'], ' law, expected: still open'], 13, ink, 'start', 'bold');
  o += L(X0 + 240, yOf(1) - 12, 'matched by a construction', 12, MINT, 'start');
  o += L(ax - 10, (ay0 + ay1) / 2 + 5, 'exponent halved', 12, ink, 'end');
  o += L((X0 + X1) / 2, Y_BOT + 26, ['heating strength R, from 10', ['sup', '9'], ' to 10', ['sup', '100'], ' (log scale)'], 12.5, dim, 'middle');
  o += L(X0 + 4, Y_TOP - 12, ['extra factor above R', ['sup', '1/3']], 12.5, dim, 'start');
  return o;
}

const draw = () => {
  check();
  LEFT.length = 0; LABELS.length = 0;
  const T = (x, y, parts, size, color = ink, weight = 'normal') => { LEFT.push(box(x, y, parts, size, 'start')); return text(x, y, parts, size, color, 'start', weight); };
  let s = '';
  s += T(40, 72, 'Half the logarithm,', 32, ink, 'bold');
  s += T(40, 108, 'and no further', 32, ink, 'bold');
  s += T(40, 152, 'At infinite Prandtl number, heat transport', 15);
  s += T(40, 173, ['between rigid plates is now bounded by R', ['sup', '1/3']], 15);
  s += T(40, 194, ['times (log log R)', ['sup', '1/6'], '. A matching construction'], 15);
  s += T(40, 215, 'shows that the ingredients of the proof cannot', 15);
  s += T(40, 236, ['do better. The physically expected R', ['sup', '1/3'], ' law'], 15);
  s += T(40, 257, 'remains unproved.', 15);
  s += T(40, 332, 'AI-assisted; internally checked; not peer reviewed.', 12, dim);
  s += scene(true);
  checkLabels();
  return s;
};

const description = 'Banner for a paper on how fast heat can cross a very viscous fluid layer heated from below between rigid plates. Headline: Half the logarithm, and no further. Text: at infinite Prandtl number, heat transport between rigid plates is now bounded by R to the one-third times (log log R) to the one-sixth; a matching construction shows that the ingredients of the proof cannot do better; the physically expected R to the one-third law remains unproved. A note says: AI-assisted; internally checked; not peer reviewed. On the right, a plot of the extra factor above R to the one-third against the heating strength R, from 10 to the 9 to 10 to the 100 on a log scale. A blue curve labelled "earlier bound, (log log R) to the 1/3" rises highest; an amber curve labelled "this paper, (log log R) to the 1/6" rises more slowly beneath it, and an arrow between their right ends is labelled "exponent halved". A dashed flat line at one is labelled "R to the 1/3 law, expected: still open". The pale green region between the flat line and the amber curve carries four green dots labelled "matched by a construction". The curves follow Figure 1(a) and Table 4 of the paper.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">RAYLEIGH–BÉNARD · INFINITE PRANDTL NUMBER · NUSSELT BOUNDS</div>
  <svg viewBox="600 50 540 290" style="width:100%;height:200px" aria-label="Two rising curves above a dashed flat line: a blue curve for the earlier bound and a lower amber curve for the new bound, with green dots on the amber curve for the matching construction.">${scene(false)}</svg>
  <div class="eq">N ≲ R<sup>1/3</sup>(log log R)<sup>1/6</sup>, and no further with these ingredients</div>
  <div class="note">matching construction · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
