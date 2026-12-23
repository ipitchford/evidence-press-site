'use strict';
// Banner for merle-raphael-spectral-property-dimension-threshold.
// "This image helps the reader understand" where the Merle-Raphael spectral property stops holding: the certified
// coefficient alpha_d(inf) of the growing mode of the degree-two zero-energy solution of L1 (Table 1 of the paper) falls
// with the dimension d, stays positive up to d = 10 (the property holds) and is negative at d = 11, where a zero-energy
// resonance has crossed and the property fails; for every d >= 11 an exact certificate proves the failure.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules, most
// recently generalised-wright-conjecture-band-art.js). Sources: Table 1 and Theorems 2-5 of the paper; Remark 7 (d = 5, 6).
// check() verifies the ten source values, their signs and their decrease, and the symlog positions used for the ticks.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2', grid = '#3a4250';
const HOLD = '#6cc3c0', FAIL = '#e8826a', LINE = '#f2d16b', SHADE_H = '#2f6f6c', SHADE_F = '#7a3b2e';
const colors = [HOLD, FAIL, LINE, SHADE_H, SHADE_F];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Table 1 of the paper: alpha_d(inf), L1, l = 2, d = 2..11 (certified enclosures; midpoints as printed).
const ALPHA = [[2, 0.16328], [3, 0.0744], [4, 0.0330], [5, 0.01413], [6, 0.005780], [7, 0.0022154],
  [8, 7.6305e-4], [9, 2.0972e-4], [10, 2.10714e-5], [11, -2.94790e-5]];
const LIN = 1e-6; // symlog: Y = sign(a) log10(1 + |a| / LIN)
const sym = (a) => Math.sign(a) * Math.log10(1 + Math.abs(a) / LIN);
function check() {
  if (ALPHA.length !== 10 || ALPHA[0][0] !== 2 || ALPHA[9][0] !== 11) throw new Error('dimensions 2..11');
  for (let i = 0; i < 9; i++) if (!(ALPHA[i][1] > 0)) throw new Error('alpha positive for d <= 10');
  if (!(ALPHA[9][1] < 0)) throw new Error('alpha negative at d = 11');
  for (let i = 1; i < 10; i++) if (!(ALPHA[i][1] < ALPHA[i - 1][1])) throw new Error('alpha decreasing in d');
  if (Math.abs(sym(0.16328) - 5.2129) > 1e-3 || Math.abs(sym(-2.9479e-5) + 1.4848) > 1e-3) throw new Error('symlog');
  return true;
}

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- centre: alpha_d(inf) against d on a signed log scale ----
const PX0 = 620, PX1 = 950, PY0 = 318, PY1 = 78, D0 = 1.5, D1 = 12.2, YLO = -2.2, YHI = 5.6;
const px = (d) => PX0 + (d - D0) / (D1 - D0) * (PX1 - PX0);
const py = (y) => PY0 - (y - YLO) / (YHI - YLO) * (PY0 - PY1);
function chart(w = 1, labels = true) {
  let o = '';
  o += `<rect x="${f(px(D0))}" y="${PY1}" width="${f(px(10.5) - px(D0))}" height="${PY0 - PY1}" fill="${SHADE_H}" fill-opacity="0.35"/>`;
  o += `<rect x="${f(px(10.5))}" y="${PY1}" width="${f(px(D1) - px(10.5))}" height="${PY0 - PY1}" fill="${SHADE_F}" fill-opacity="0.45"/>`;
  const ticks = [[0.1, '1e−1'], [1e-3, '1e−3'], [1e-5, '1e−5'], [0, '0'], [-1e-5, '−1e−5']];
  for (const [a] of ticks) o += `<line x1="${PX0}" y1="${f(py(sym(a)))}" x2="${PX1}" y2="${f(py(sym(a)))}" stroke="${a === 0 ? dim : grid}" stroke-width="${f((a === 0 ? 1.3 : 0.8) * w)}"${a === 0 ? ' stroke-dasharray="6 4"' : ''}/>`;
  o += `<line x1="${PX0}" y1="${PY0}" x2="${PX1}" y2="${PY0}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  o += `<line x1="${PX0}" y1="${PY0}" x2="${PX0}" y2="${PY1}" stroke="${dim}" stroke-width="${f(1.2 * w)}"/>`;
  const pts = ALPHA.map(([d, a]) => `${f(px(d))},${f(py(sym(a)))}`).join(' ');
  o += `<polyline points="${pts}" fill="none" stroke="${LINE}" stroke-width="${f(2 * w)}"/>`;
  for (const [d, a] of ALPHA) {
    const c = a > 0 ? HOLD : FAIL;
    o += `<circle cx="${f(px(d))}" cy="${f(py(sym(a)))}" r="${f(4.6 * w)}" fill="${c}" stroke="${GROUND}" stroke-width="${f(1.2 * w)}"/>`;
  }
  if (labels) {
    for (const [a, s] of ticks) o += text(PX0 - 6, f(py(sym(a)) + 4), s, 10.5, a === 0 ? ink : dim, 'end', a === 0 ? 'bold' : 'normal', 'R');
    for (const d of [2, 4, 6, 8, 10, 11]) {
      o += `<line x1="${f(px(d))}" y1="${PY0}" x2="${f(px(d))}" y2="${PY0 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
      o += text(f(px(d)), PY0 + 19, String(d), 11, d === 11 ? FAIL : dim, 'middle', d === 11 ? 'bold' : 'normal', 'R');
    }
    o += text(f((PX0 + PX1) / 2), PY0 + 38, 'dimension d', 12, dim, 'middle', 'normal', 'R');
    o += text(PX0 - 40, 34, 'Growth coefficient α(∞) of the degree-two', 13, ink, 'start', 'bold', 'R');
    o += text(PX0 - 40, 52, 'zero-energy solution of L1 (signed log scale)', 13, ink, 'start', 'bold', 'R');
    o += text(f(px(3.2)), PY0 - 14, 'holds: d ≤ 10', 12, HOLD, 'start', 'bold', 'R');
    o += text(f(px(11.35)), PY1 + 16, 'fails', 12, FAIL, 'middle', 'bold', 'R');
    o += text(f(px(9.75)), f(py(0.62) - 4), 'zero-energy resonance', 11, ink, 'end', 'normal', 'R');
    o += text(f(px(9.75)), f(py(0.62) + 9), 'crosses between 10 and 11', 11, ink, 'end', 'normal', 'R');
  }
  return o;
}

// ---- far right: the three results ----
function panelC() {
  const X = 1004; let o = '';
  o += text(X, 44, 'd ≥ 11: fails, exactly', 13, FAIL, 'start', 'bold', 'C');
  o += text(X, 63, 'A degree-two perturbation', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 78, 'built from Q meets every', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 93, 'orthogonality condition and', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 108, 'gives H &lt; −(3/1000)∫|ε|².', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 140, '2 ≤ d ≤ 10: holds', 13, HOLD, 'start', 'bold', 'C');
  o += text(X, 159, 'In all three published forms;', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 174, 'also in d = 1, and for radial', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 189, 'data at d = 11.', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 221, 'd = 5, 6', 13, LINE, 'start', 'bold', 'C');
  o += text(X, 240, 'The original conditions', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 255, 'suffice; the opposite verdict', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 270, 'came from a box boundary', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 285, 'condition (Yang, Roudenko', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 300, 'and Zhao saw this numerically).', 10.5, dim, 'start', 'normal', 'C');
  o += text(X, 340, 'Points: certified values', 10.5, ink, 'start', 'normal', 'C');
  o += text(X, 355, '(Table 1 of the paper).', 10.5, ink, 'start', 'normal', 'C');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 556], R: [560, 990], C: [996, W - 8] };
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
  s += text(40, 72, 'Ten dimensions,', 30, ink, 'start', 'bold');
  s += text(40, 108, 'and no further', 30, ink, 'start', 'bold');
  s += text(40, 152, 'A key coercivity hypothesis behind the theory of how', 15, ink);
  s += text(40, 173, 'solutions of the focusing nonlinear Schrödinger', 15, ink);
  s += text(40, 194, 'equation blow up has rested on computer experiments', 15, ink);
  s += text(40, 215, 'since 2005. It is now proved for every dimension up to', 15, ink);
  s += text(40, 236, 'ten, and an explicit counterexample shows that it fails', 15, ink);
  s += text(40, 257, 'in every dimension from eleven on.', 15, ink);
  s += text(40, 322, 'Validity for d ≤ 10 is computer-assisted (ball arithmetic);', 12, dim);
  s += text(40, 338, 'failure for d ≥ 11 has an exact certificate. AI-assisted,', 12, dim);
  s += text(40, 354, 'internally checked; not peer reviewed.', 12, dim);
  s += chart();
  s += panelC();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release on the Merle-Raphael spectral property for the mass-critical nonlinear Schrodinger equation. Headline: Ten dimensions, and no further. Text: a key coercivity hypothesis behind the theory of how solutions of the focusing nonlinear Schrodinger equation blow up has rested on computer experiments since 2005; it is now proved for every dimension up to ten, and an explicit counterexample shows that it fails in every dimension from eleven on. A note says that validity for d at most 10 is computer-assisted with ball arithmetic, that failure for d at least 11 has an exact certificate, and that the work is AI-assisted, internally checked and not peer reviewed. Centre, a chart of the certified growth coefficient alpha of the degree-two zero-energy solution of L1 against the dimension d from 2 to 11, on a signed log scale with a dashed zero line: the points fall steadily and stay positive (teal) up to d = 10, in a shaded region labelled holds, and the d = 11 point is negative (orange), in a shaded region labelled fails; a label says the zero-energy resonance crosses between 10 and 11. Right, three short statements: for d at least 11 the property fails exactly, because a degree-two perturbation built from Q meets every orthogonality condition and gives H below -(3/1000) times the squared norm; for 2 to 10 it holds in all three published forms, and also in d = 1 and for radial data at d = 11; in d = 5 and 6 the original conditions suffice, and the opposite verdict came from a box boundary condition, as Yang, Roudenko and Zhao saw numerically.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">NONLINEAR SCHRÖDINGER · SPECTRAL PROPERTY</div>
  <svg viewBox="570 70 400 290" style="width:100%;height:200px" aria-label="The certified coefficient alpha falls with the dimension, stays positive up to d = 10 and is negative at d = 11."><rect x="570" y="70" width="400" height="290" fill="${GROUND}"/>${chart(1.4, false)}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">holds for d ≤ 10, fails for d ≥ 11</div>
  <div class="note">exact failure certificate · computer-assisted validity · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
