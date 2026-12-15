'use strict';
// Banner for ridge-one-more-observation (DOI 10.5281/zenodo.25243797).
// "This image helps the reader understand" that the same extra data can make a badly tuned ridge regression much worse
// while the best-tuned one does not get worse.
// Layout: house banner layout (tools/discoveries-groups-art.js, tools/one-queue-first-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled chart. All text goes through text().
// Source: Figure 1(a) of the paper, results/risk_curves.json, panel "weak", copied verbatim (seven Gaussian features, six
// with variance 1 and one with variance 0.01, signal only in the last, no noise, fixed penalty 0.01, 40,000 designs).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const RED = '#f2a08f', BLUE = '#9cc8e8';
const colors = [BLUE, RED, '#f0c987'];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', rotate = null, cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, rotate });
  const t = `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
  return rotate === null ? t : `<g transform="rotate(${rotate} ${x} ${y})">${t}</g>`;
};

// ---- data: results/risk_curves.json, excess_risk.weak, at 1, 2, ..., 14 observations ----
const D = {
  fixed: [1.24, 1.6, 2.22, 3.39, 5.3, 7.18, 3.1, 1.23, 0.541, 0.27, 0.154, 0.0934, 0.0614, 0.0428],
  tuned: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.225, 0.0447, 0.0121, 0.00477, 0.00212, 0.00116, 0.000719],
};

function check() {
  for (const k of ['fixed', 'tuned']) if (D[k].length !== 14 || !D[k].every((v) => v > 0)) throw new Error('series ' + k);
  if (D.fixed[0] !== 1.24 || D.fixed[5] !== 7.18 || Math.max(...D.fixed) !== 7.18 || D.fixed[13] !== 0.0428) throw new Error('fixed values');
  for (let i = 1; i < 6; i++) if (!(D.fixed[i] > D.fixed[i - 1])) throw new Error('fixed must rise to 6');
  for (let i = 0; i < 7; i++) if (D.tuned[i] !== 1) throw new Error('tuned must be 1 up to 7');
  for (let i = 1; i < 14; i++) if (D.tuned[i] > D.tuned[i - 1]) throw new Error('tuned must not rise');
  if (D.tuned[13] !== 0.000719) throw new Error('tuned end');
  return 2;
}

// ---- chart geometry (right side, logarithmic error axis) ----
const C = { x0: 660, x1: 1150, y0: 70, y1: 318, lo: -3.4, hi: 1.15 };
const f = (v) => v.toFixed(1);
const X = (n) => C.x0 + 16 + ((n - 1) / 13) * (C.x1 - C.x0 - 26);
const Y = (v) => C.y1 - ((Math.log10(v) - C.lo) / (C.hi - C.lo)) * (C.y1 - C.y0);
const curve = (k, c) => `<polyline points="${D[k].map((v, i) => `${f(X(i + 1))},${f(Y(v))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linejoin="round"/>`
  + D[k].map((v, i) => `<circle cx="${f(X(i + 1))}" cy="${f(Y(v))}" r="4" fill="${c}"/>`).join('');
const curves = () => `<line x1="${C.x0}" y1="${f(Y(1))}" x2="${C.x1}" y2="${f(Y(1))}" stroke="${dim}" stroke-width="1.4" stroke-dasharray="2 5"/>`
  + curve('fixed', RED) + curve('tuned', BLUE);
const axes = () => `<path d="M${C.x0} ${C.y0}V${C.y1}H${C.x1}" fill="none" stroke="${dim}" stroke-width="1.3"/>`;

// generous Arial widths, as in the house modules
const box = (L) => {
  const w = L.s.length * L.size * (L.weight === 'bold' ? 0.6 : 0.53);
  const x0 = L.anchor === 'middle' ? L.x - w / 2 : L.anchor === 'end' ? L.x - w : L.x;
  if (L.rotate === -90) return { x0: L.x - 0.75 * L.size, x1: L.x + 0.22 * L.size, y0: L.y - w / 2, y1: L.y + w / 2 };
  if (L.rotate !== null) throw new Error('only -90 rotation is checked');
  return { x0, x1: x0 + w, y0: L.y - 0.75 * L.size, y1: L.y + 0.22 * L.size };
};
const LEFT_EDGE = 580;
function checkLabels() {
  TEXTS.length = 0;
  render();
  const boxes = TEXTS.map((L) => ({ L, b: box(L) }));
  for (const { L, b } of boxes) {
    if (b.x0 < 8 || b.x1 > W - 8 || b.y0 < 8 || b.y1 > H - 8) throw new Error('label "' + L.s + '" leaves the canvas');
    if (L.x < LEFT_EDGE && b.x1 > LEFT_EDGE) throw new Error('left-column text "' + L.s + '" crosses into the chart');
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i].b, b = boxes[j].b;
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error(`labels overlap: "${boxes[i].L.s}" / "${boxes[j].L.s}"`);
  }
  for (const { L, b } of boxes) for (const k of ['fixed', 'tuned']) for (let t = 0; t < 13; t += 0.02) {
    const i = Math.floor(t), y = Y(D[k][i]) + (t - i) * (Y(D[k][i + 1]) - Y(D[k][i])), x = X(1 + t);
    if (x > b.x0 - 4 && x < b.x1 + 4 && y > b.y0 - 4 && y < b.y1 + 4) throw new Error(`label "${L.s}" touches the ${k} curve`);
  }
  return boxes.length;
}

function chart() {
  let o = axes() + curves();
  for (const [v, s] of [[10, '10'], [1, '1'], [0.1, '0.1'], [0.01, '0.01'], [0.001, '0.001']]) {
    o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 9, f(Y(v) + 4.5), s, 13, dim, 'end');
  }
  for (const n of [1, 4, 7, 10, 14]) {
    o += `<line x1="${f(X(n))}" y1="${C.y1}" x2="${f(X(n))}" y2="${C.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(n)), C.y1 + 20, String(n), 13, dim, 'middle');
  }
  o += text((C.x0 + C.x1) / 2, C.y1 + 42, 'number of observations', 14, dim, 'middle');
  o += text(C.x0 - 56, (C.y0 + C.y1) / 2, 'expected error', 14, dim, 'middle', 'normal', -90);
  o += text(C.x0, C.y0 - 22, 'One simulated example, two ways to set the penalty', 15, ink, 'start', 'bold');
  o += text(f(X(7.1)), f(Y(6.6)), 'fixed small penalty', 15, RED, 'start', 'bold');
  o += text(f(X(8.1)), f(Y(0.0115)), 'best penalty', 15, BLUE, 'end', 'bold');
  o += text(C.x1, f(Y(1) - 7), 'predict zero', 13, dim, 'end');
  return o;
}

function render() {
  let s = '';
  s += text(40, 74, 'More data can hurt.', 29, ink, 'start', 'bold');
  s += text(40, 110, 'Not if the penalty is right?', 29, ink, 'start', 'bold');
  const body = ['Ridge regression with a badly chosen penalty can get', 'worse after one more observation. Two matrix', 'inequalities were proposed to show that the best penalty',
    'prevents this. They fail at every sample size. In the', 'same cases, the best-tuned error still goes down.'];
  body.forEach((t, i) => { s += text(40, 152 + 23 * i, t, 16.5, ink); });
  s += text(40, 296, 'The general conjecture is open.', 16, ink, 'start', 'bold');
  s += text(40, 320, 'Proved for a family of feature covariances and for weak signals.', 13, dim);
  s += text(40, 338, 'AI-assisted, internally checked, not peer reviewed.', 13, dim);
  return s + chart();
}

const draw = () => {
  check();
  checkLabels();
  TEXTS.length = 0;
  return render();
};

const description = 'Banner for a paper on ridge regression and extra data. Headline: More data can hurt. Not if the penalty is right? Text: ridge regression with a badly chosen penalty can get worse after one more observation; two matrix inequalities were proposed to show that the best penalty prevents this; they fail at every sample size; in the same cases, the best-tuned error still goes down. A note says: the general conjecture is open; proved for a family of feature covariances and for weak signals; AI-assisted, internally checked, not peer reviewed. On the right, a chart titled "One simulated example, two ways to set the penalty" follows Figure 1(a) of the paper: expected error on a logarithmic axis against the number of observations, from 1 to 14. The red line, "fixed small penalty", starts at 1.24, rises to 7.18 at six observations and falls to 0.0428 at fourteen. The blue line, "best penalty", stays at 1 up to seven observations and then falls to 0.000719. A dotted line at 1 is labelled "predict zero".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">RIDGE REGRESSION · MORE DATA · BEST PENALTY</div>
  <svg viewBox="640 56 530 276" style="width:100%;height:200px" aria-label="A red line rises to a peak and then falls; a blue line stays level and then falls."><rect x="640" y="56" width="530" height="276" fill="${GROUND}"/>${axes()}${curves()}</svg>
  <div class="eq">more data can hurt a badly tuned model</div>
  <div class="note">general conjecture open · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels, data: D };
