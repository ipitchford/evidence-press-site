'use strict';
// Banner for opacity-line-core-ceiling-test.
// "This image helps the reader understand" that thermal motion sets a greatest possible height for a spectral line, and
// that the tabulated sodium values lie above that height at low pressure and below it at high pressure.
// Layout: house layout (tools/one-queue-first-art.js): headline, plain statement and caveat on the left; on the right a
// labelled chart. Source: Figure 1, left panel, of the paper: the largest tabulated sodium D value at 600 K at each of the
// 22 pressures (data/Na_D_xsec.npz) and the thermal ceiling (results/audit.json, 1.2866e-11 cm2).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const ORANGE = '#f2a65e', BLUE = '#8fc4f2', YELLOW = '#f5dc7a';
const colors = [ORANGE, BLUE, YELLOW];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const P = [1e-5, 2.154e-5, 4.642e-5, 1e-4, 2.154e-4, 4.642e-4, 1e-3, 2.154e-3, 4.642e-3, 1e-2, 2.154e-2, 4.642e-2, 0.1, 0.2154, 0.4642, 1, 2.154, 4.642, 10, 21.54, 46.42, 100];
const PEAK = [6.668e-8, 3.095e-8, 1.437e-8, 6.668e-9, 3.095e-9, 1.437e-9, 6.668e-10, 3.095e-10, 1.437e-10, 6.668e-11, 3.095e-11, 1.437e-11,
  6.671e-12, 3.1e-12, 1.448e-12, 6.88e-13, 3.38e-13, 1.654e-13, 7.85e-14, 3.714e-14, 1.916e-14, 9.978e-15];
const CEIL = 1.2866e-11;
const f = (v) => v.toFixed(1), lg = Math.log10;

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', turn = 0) => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, turn });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ''}>${s}</text>`;
};

const crossing = () => {
  const i = PEAK.findIndex((v) => v < CEIL), t = lg(PEAK[i - 1] / CEIL) / lg(PEAK[i - 1] / PEAK[i]);
  return 10 ** (lg(P[i - 1]) + t * lg(P[i] / P[i - 1]));
};
function check() {
  if (P.length !== 22 || PEAK.length !== 22) throw new Error('22 tabulated pressures expected');
  for (let i = 1; i < 22; i++) if (!(P[i] > P[i - 1] && PEAK[i] < PEAK[i - 1])) throw new Error('order');
  // ratios printed in Table 3 of the paper
  for (const [p, r, tol] of [[1e-5, 5180, 5], [1e-3, 51.8, 0.05], [1e-2, 5.18, 0.005], [0.1, 0.52, 0.005], [1, 0.053, 0.0005], [10, 0.006, 0.0005]]) {
    const q = PEAK[P.indexOf(p)] / CEIL; if (Math.abs(q - r) > tol) throw new Error(`ratio at ${p} bar: ${q} vs printed ${r}`);
  }
  if (Math.abs(crossing() - 0.052) > 0.001) throw new Error('crossing pressure ' + crossing());
}

const C = { x0: 640, x1: 1140, y0: 66, y1: 318, lo: -14.4, hi: -6.8 };
const X = (p) => C.x0 + ((C.x1 - C.x0) * (lg(p) + 5.15)) / 7.3, Y = (v) => C.y1 - ((C.y1 - C.y0) * (lg(v) - C.lo)) / (C.hi - C.lo);
function plot(w = 1) {
  const xc = X(crossing()), yc = Y(CEIL), n = PEAK.findIndex((v) => v < CEIL);
  const pts = P.map((p, i) => `${f(X(p))},${f(Y(PEAK[i]))}`);
  let o = `<rect x="${C.x0}" y="${C.y0}" width="${C.x1 - C.x0}" height="${f(yc - C.y0)}" fill="${BLUE}" fill-opacity="0.07"/>`;
  o += `<polygon points="${f(X(P[0]))},${f(yc)} ${pts.slice(0, n).join(' ')} ${f(xc)},${f(yc)}" fill="${ORANGE}" fill-opacity="0.2"/>`;
  o += `<line x1="${C.x0}" y1="${f(yc)}" x2="${C.x1}" y2="${f(yc)}" stroke="${BLUE}" stroke-width="${3 * w}"/>`;
  o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${ORANGE}" stroke-width="${2.6 * w}"/>`;
  P.forEach((p, i) => { o += `<circle cx="${f(X(p))}" cy="${f(Y(PEAK[i]))}" r="${3.6 * w}" fill="${ORANGE}"/>`; });
  o += `<circle cx="${f(xc)}" cy="${f(yc)}" r="${7 * w}" fill="none" stroke="${YELLOW}" stroke-width="${2.4 * w}"/>`;
  return o;
}
const axes = (w = 1.4) => `<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="${w}"/>`;

function diagram() {
  const xm = (C.x0 + C.x1) / 2, yc = Y(CEIL), xc = X(crossing());
  let o = text(xm, 40, 'Sodium’s yellow lines at 600 K: tallest value in the table', 14, ink, 'middle', 'bold');
  o += plot() + axes();
  for (const [p, s] of [[1e-5, '0.00001'], [1e-3, '0.001'], [0.1, '0.1'], [1, '1'], [100, '100']]) {
    o += `<line x1="${f(X(p))}" y1="${C.y1}" x2="${f(X(p))}" y2="${C.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(p)), C.y1 + 20, s, 12.5, dim, 'middle');
  }
  o += text(xm, C.y1 + 42, 'pressure (bar), from thin gas to dense gas', 13, dim, 'middle');
  for (const [v, s] of [[CEIL, '1'], [CEIL * 1e3, '1000'], [CEIL / 1e3, '1/1000']]) {
    if (v !== CEIL) o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 9, f(Y(v) + 4), s, 12.5, v === CEIL ? BLUE : dim, 'end');
  }
  o += text(570, (C.y0 + C.y1) / 2, 'height ÷ highest possible', 13, dim, 'middle', 'normal', -90);
  o += text(X(6e-4), Y(1.1e-8), 'table', 17, ORANGE, 'start', 'bold');
  o += text(C.x1 - 6, f(yc - 10), 'highest possible', 15, BLUE, 'end', 'bold');
  o += text(f(xc + 14), f(yc - 62), 'they cross at', 13.5, YELLOW, 'start', 'bold');
  o += text(f(xc + 14), f(yc - 45), 'about 0.05 bar', 13.5, YELLOW, 'start', 'bold');
  o += `<line x1="${f(xc + 18)}" y1="${f(yc - 40)}" x2="${f(xc + 5)}" y2="${f(yc - 8)}" stroke="${YELLOW}" stroke-width="1.2"/>`;
  return o;
}

// every label inside the image, and the left column and the chart kept apart (generous Arial widths)
function checkLabels() {
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    let x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w, y0 = t.y - t.size, y1 = t.y + 0.25 * t.size;
    if (t.turn) { x0 = t.x - t.size; x1 = t.x + 0.25 * t.size; y0 = t.y - w / 2; y1 = t.y + w / 2; }
    if (x0 < 8 || x1 > W - 8 || y0 < 8 || y1 > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 480 ? [8, 530] : [540, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'How tall can', 34, ink, 'start', 'bold');
  s += text(40, 112, 'a spectral line be?', 34, ink, 'start', 'bold');
  ['Atoms in a warm gas are always moving, and that motion',
    'limits how tall a spectral line can be. We compared',
    'a widely used set of tables with that limit. At low',
    'pressure the sodium and potassium values rise above it,',
    'by up to about 35,000 times. At high pressure they',
    'agree with known line strengths.'].forEach((l, i) => { s += text(40, 154 + 22 * i, l, 15, ink); });
  s += text(40, 310, 'The paper describes the values and does not say how', 12.5, dim);
  s += text(40, 327, 'they arose. Not peer reviewed.', 12.5, dim);
  return s + diagram();
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper that tests opacity tables, the lists of absorption strengths used to read the spectra of planets. Headline: How tall can a spectral line be? Text: atoms in a warm gas are always moving, and that motion limits how tall a spectral line can be; we compared a widely used set of tables with that limit; at low pressure the sodium and potassium values rise above it, by up to about 35,000 times; at high pressure they agree with known line strengths. A note says: the paper describes the values and does not say how they arose; not peer reviewed. On the right, a chart follows the left panel of Figure 1 of the paper, for sodium at 600 K. Against pressure, from 0.00001 to 100 bar, a falling orange line of 22 points labelled "table" starts about 5,000 times above a flat blue line labelled "highest possible", crosses it at about 0.05 bar, marked with a yellow ring, and ends more than 1,000 times below it.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SPECTRAL LINES · OPACITY TABLES · EXOPLANETS</div>
  <svg viewBox="600 58 560 270" style="width:100%;height:200px" aria-label="A falling orange line of points crosses a flat blue line; the crossing is ringed in yellow."><rect x="600" y="58" width="560" height="270" fill="${GROUND}"/>${plot(1.5)}${axes(2)}</svg>
  <div class="eq">how tall can a spectral line be?</div>
  <div class="note">a test for opacity tables · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
