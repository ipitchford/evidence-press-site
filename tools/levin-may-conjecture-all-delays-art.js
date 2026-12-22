'use strict';
// Banner for levin-may-conjecture-all-delays (DOI 10.5281/zenodo.25544168).
// "This image helps the reader understand" that the sharp stability threshold A(d) = 2 sin(pi/(4d+2)) is now proved to be the
// exact boundary of global stability at every delay, which delays rest on which proof, and how the threshold approaches
// Wright's limit pi/2 in the scaled variable (d + 1/2) alpha.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules, most recently
// euclidean-rings-of-integers-unconditional-art.js). Sources: the Main Theorem and Table 2 of the paper (which delays rest on
// which proof), equation (A) for A(d), Corollary 1.1 (1.5412), Liz-Tkachenko-Trofimchuk 2006 ((d+1) alpha <= 3/2, Section 1.2)
// and the Wright limit d A(d) -> pi/2 (Section 1.2).
// check() verifies A(d) = 2 cos(d pi/(2d+1)), A(2) = (sqrt5 - 1)/2, A(23) < .067, the monotone approach of (d+1/2)A(d) to pi/2,
// and that the corollary and the earlier criterion lie strictly below the threshold at every plotted delay.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const CITED = '#9fb7f0', CERT = '#6cc3c0', UNIF = '#f0c987', OLD = '#8a93a3', COR = '#e8a26a';
const colors = [CITED, CERT, UNIF, COR];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const A = (d) => 2 * Math.sin(Math.PI / (4 * d + 2));
const scaledA = (d) => (d + 0.5) * A(d);
const alphaB = (d) => -(d + 0.5) + Math.sqrt((d + 0.5) ** 2 + 2 * 1.5412); // (d+1/2)a + a^2/2 = 1.5412
const scaledCor = (d) => (d + 0.5) * alphaB(d);
const scaledLTT = (d) => (d + 0.5) * 1.5 / (d + 1);
const DMAX = 80;

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  for (let d = 1; d <= 500; d++) {
    if (Math.abs(A(d) - 2 * Math.cos(d * Math.PI / (2 * d + 1))) > 1e-12) throw new Error('A(d) identity');
    if (d > 1 && !(scaledA(d) > scaledA(d - 1))) throw new Error('(d+1/2)A(d) increases');
    if (!(scaledA(d) < Math.PI / 2)) throw new Error('below pi/2');
    if (!(scaledCor(d) < scaledA(d)) || !(scaledLTT(d) < scaledA(d))) throw new Error('criteria below the threshold');
  }
  if (Math.abs(A(2) - (Math.sqrt(5) - 1) / 2) > 1e-15) throw new Error('A(2)');
  if (!(A(23) < 0.067)) throw new Error('A(23) < .067 (paper, Section 4.3)');
  if (Math.abs(scaledA(1) - 1.5) > 1e-12) throw new Error('A(1) = 1');
  if (!(Math.PI / 2 - scaledA(DMAX) < 2e-4)) throw new Error('approach to pi/2');
  return true;
}

// ---- right: the scaled threshold against the delay ----
const PX0 = 620, PX1 = 1150, PY0 = 66, PY1 = 316, YMIN = 1.10, YMAX = 1.60;
const xd = (d) => PX0 + (PX1 - PX0) * Math.log(d) / Math.log(DMAX);
const yv = (v) => PY1 - (PY1 - PY0) * (v - YMIN) / (YMAX - YMIN);
const path = (fn, d0, d1) => { let s = ''; for (let k = 0; k <= 200; k++) { const d = d0 * (d1 / d0) ** (k / 200); s += (k ? 'L' : 'M') + f(xd(d)) + ' ' + f(yv(fn(d))); } return s; };
function plot(w = 1, labels = true) {
  let o = '';
  // region below the threshold (proved stable) and above (unstable)
  let area = `M${f(xd(1))} ${f(yv(YMIN))}`;
  for (let d = 1; d <= DMAX; d++) area += `L${f(xd(d))} ${f(yv(scaledA(d)))}`;
  area += `L${f(xd(DMAX))} ${f(yv(YMIN))} Z`;
  o += `<path d="${area}" fill="${CERT}" fill-opacity="0.10"/>`;
  // axes
  o += `<line x1="${PX0}" y1="${PY1}" x2="${PX1}" y2="${PY1}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  o += `<line x1="${PX0}" y1="${PY0 - 8}" x2="${PX0}" y2="${PY1}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  // Wright limit pi/2
  o += `<line x1="${PX0}" y1="${f(yv(Math.PI / 2))}" x2="${PX1}" y2="${f(yv(Math.PI / 2))}" stroke="${ink}" stroke-width="${f(1.1 * w)}" stroke-dasharray="6 5"/>`;
  // earlier criterion and the corollary
  o += `<path d="${path(scaledLTT, 1, DMAX)}" fill="none" stroke="${OLD}" stroke-width="${f(1.6 * w)}"/>`;
  o += `<path d="${path(scaledCor, 1, DMAX)}" fill="none" stroke="${COR}" stroke-width="${f(1.8 * w)}"/>`;
  // the sharp threshold, one dot per delay, coloured by proof
  for (let d = 1; d <= DMAX; d++) {
    const col = d <= 2 ? CITED : d <= 22 ? CERT : UNIF;
    o += `<circle cx="${f(xd(d))}" cy="${f(yv(scaledA(d)))}" r="${f((d <= 22 ? 4.2 : 3.2) * w)}" fill="${col}"/>`;
  }
  if (labels) {
    o += text(PX0 - 8, f(yv(1.1) + 4), '1.10', 11, dim, 'end', 'normal', 'Y');
    o += text(PX0 - 8, f(yv(1.3) + 4), '1.30', 11, dim, 'end', 'normal', 'Y');
    o += text(PX0 - 8, f(yv(1.5) + 4), '1.50', 11, dim, 'end', 'normal', 'Y');
    o += text(PX0 - 8, f(yv(Math.PI / 2) + 4), 'π/2', 12, ink, 'end', 'bold', 'Y');
    for (const d of [1, 2, 3, 5, 10, 22, 50]) o += text(f(xd(d)), PY1 + 17, String(d), 11.5, dim, 'middle', 'normal', 'R');
    o += text(f((PX0 + PX1) / 2), PY1 + 36, 'delay d (log scale)', 12, dim, 'middle', 'normal', 'R');
    o += text(PX0, 26, 'Scaled threshold (d + ½)·A(d), one dot per delay', 14, ink, 'start', 'bold', 'R');
    o += text(PX0, 46, 'Below the dots: global stability, now proved. Above: unstable.', 12, dim, 'start', 'normal', 'R');
    o += text(PX1, f(yv(Math.PI / 2) - 7), 'Wright limit π/2', 12, ink, 'end', 'normal', 'R');
    o += text(f(xd(8)), f(yv(scaledLTT(8)) + 20), 'earlier criterion (d + 1)α ≤ 3/2', 11.5, OLD, 'start', 'normal', 'R');
    o += text(f(xd(4.2)), f(yv(scaledCor(4.2)) + 34), 'Corollary 1.1: (d + ½)α + α²/2 ≤ 1.5412', 11.5, COR, 'start', 'normal', 'R');
    // legend
    const ly = PY1 + 62; let lx = PX0;
    for (const [col, lab] of [[CITED, 'cited (d ≤ 2)'], [CERT, 'certificates (d = 3 to 22, Pielou 2)'], [UNIF, 'one argument (d ≥ 23)']]) {
      o += `<circle cx="${lx + 5}" cy="${ly - 4}" r="5" fill="${col}"/>`;
      o += text(lx + 15, ly, lab, 12, col, 'start', 'normal', 'R');
      lx += lab.length * 6.2 + 34;
    }
  }
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 575], R: [PX0 - 12, W - 8], Y: [570, PX0] };
  for (const t of TEXTS) {
    const wdt = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.25 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Locally stable means', 27, ink, 'start', 'bold');
  s += text(40, 106, 'globally stable, at every delay', 27, ink, 'start', 'bold');
  s += text(40, 150, 'In 1976 Levin and May conjectured that a delayed', 15, ink);
  s += text(40, 171, 'population model settles to its steady level whenever', 15, ink);
  s += text(40, 192, 'small disturbances die out. This is now proved for', 15, ink);
  s += text(40, 213, 'every delay, and also for the delayed logistic and', 15, ink);
  s += text(40, 234, 'Pielou models: below the threshold every history', 15, ink);
  s += text(40, 255, 'converges; above it the steady level is unstable.', 15, ink);
  s += text(40, 306, 'Computer-assisted proof with interval arithmetic; AI-assisted, internally', 12, dim);
  s += text(40, 322, 'checked and attacked numerically; not peer reviewed or formally verified.', 12, dim);
  s += text(40, 338, 'Delays 1 and 2 are cited. Wright’s conjecture is not reproved here.', 12, dim);
  s += plot();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper proving the Levin–May conjecture for every delay, together with Dudás’s delayed logistic conjecture and the Pielou analogue. Headline: Locally stable means globally stable, at every delay. Text: in 1976 Levin and May conjectured that a delayed population model settles to its steady level whenever small disturbances die out; this is now proved for every delay, and also for the delayed logistic and Pielou models: below the threshold every history converges, above it the steady level is unstable. A note says the proof is computer-assisted with interval arithmetic, AI-assisted, internally checked and attacked numerically, not peer reviewed or formally verified; delays 1 and 2 are cited, and Wright’s conjecture is not reproved. Right, a chart of the scaled threshold (d + ½) times A(d), with A(d) = 2 sin(π/(4d+2)), against the delay d on a log scale from 1 to 80 and a vertical range from 1.10 to 1.60, one dot per delay: blue dots for the cited delays 1 and 2 (for Pielou, delay 2 is a certificate), teal dots for the certificates from 3 to 22, gold dots for every delay from 23 settled by one uniform argument. The dots rise from 1.5 towards a dashed line at π/2 labelled Wright limit. The region below the dots is shaded as proved global stability; above is unstable. Two curves lie below the dots: the earlier criterion (d + 1)α ≤ 3/2 in grey, and the paper’s Corollary 1.1, (d + ½)α + α²/2 ≤ 1.5412, in orange.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">LEVIN–MAY · DUDÁS · PIELOU</div>
  <svg viewBox="600 56 560 280" style="width:100%;height:200px" aria-label="Scaled stability threshold against the delay, one dot per delay, coloured by proof, approaching Wright's limit pi/2."><rect x="600" y="56" width="560" height="280" fill="${GROUND}"/>${plot(1.4, false)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">stable ⇔ α ≤ 2 sin(π/(4d+2))</div>
  <div class="note">every delay d ≥ 1 · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
