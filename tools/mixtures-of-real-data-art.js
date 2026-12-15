'use strict';
// Banner for mixtures-of-real-data-and-earlier-estimates (DOI 10.5281/zenodo.25213559).
// "This image helps the reader understand" that when a training batch of n draws contains f fresh draws and the rest are
// copies of earlier estimates, it is worth only about f^2/n real observations if real and copied draws cannot be told
// apart, about f if the copies are labelled, and only a little more than f^2/n with designed masks (Proposition 13).
// Layout: house banner layout (structure copied from tools/one-queue-first-art.js on site main, read with git show):
// two-line headline, plain statement and caveat in the left column; on the right a labelled log-log plot. All text goes
// through text().
// Source: Figure 3(a) of the paper, values in results/rule_of_thumb.csv of the release (panel a, written by
// code/rule_of_thumb.py, exact solver of Proposition 13): initial real batch n0 = 100, 10^6 draws per generation with
// fresh fraction 1/1000, so f = 1000 fresh draws and f^2/n = 1 per generation. Columns: generation t, effective sample
// size with designed masks S_t, unlabelled A_t = 1 + n0 + sum f^2/n, labelled 1 + n0 + sum f (printed to 6 significant
// figures). The table below is that CSV panel verbatim. check() asserts the design arithmetic, A_t = 101 + t exactly,
// the labelled column to its printed precision, A_t <= S_t <= labelled, and the end values 12707.5, 10101 and 10000100
// (rule_of_thumb-log: "at t=10000 S=12707.5, A=10101.0, labelled=10000100.0").
const FIG3A = [
  [1, 103.02, 102.0, 1101.0],
  [2, 105.06, 103.0, 2101.0],
  [3, 107.12, 104.0, 3101.0],
  [4, 109.2, 105.0, 4101.0],
  [6, 113.42, 107.0, 6101.0],
  [7, 115.56, 108.0, 7101.0],
  [10, 122.1, 111.0, 10101.0],
  [13, 128.82, 114.0, 13101.0],
  [18, 140.42, 119.0, 18101.0],
  [24, 155.0, 125.0, 24101.0],
  [32, 175.56, 133.0, 32101.0],
  [42, 203.06, 143.0, 42101.0],
  [56, 244.92, 157.0, 56101.0],
  [75, 308.0, 176.0, 75101.0],
  [100, 402.0, 201.0, 100101.0],
  [133, 545.22, 234.0, 133101.0],
  [178, 775.62, 279.0, 178101.0],
  [237, 1041.44, 338.0, 237101.0],
  [316, 1191.25, 417.0, 316101.0],
  [422, 1379.76, 523.0, 422101.0],
  [562, 1613.38, 663.0, 562101.0],
  [750, 1908.25, 851.0, 750101.0],
  [1000, 2277.83, 1101.0, 1000100.0],
  [1334, 2745.0, 1435.0, 1334100.0],
  [1778, 3335.28, 1879.0, 1778100.0],
  [2371, 4088.34, 2472.0, 2371100.0],
  [3162, 5052.79, 3263.0, 3162100.0],
  [4217, 6294.2, 4318.0, 4217100.0],
  [5623, 7898.89, 5724.0, 5623100.0],
  [7499, 9985.35, 7600.0, 7499100.0],
  [10000, 12707.5, 10101.0, 10000100.0],
];
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [MINT, AMBER, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f1 = (v) => Number(v).toFixed(1);

function check() {
  // design of Figure 3(a): n0 = 100, n = 10^6, alpha = 1/1000 -> f = 1000 fresh draws, f^2/n = 1 (integers)
  const n = 1000000n, f = n / 1000n;
  if (f !== 1000n || (f * f) % n !== 0n || (f * f) / n !== 1n) throw new Error('design arithmetic');
  if (FIG3A.length !== 31 || FIG3A[0][0] !== 1 || FIG3A[30][0] !== 10000) throw new Error('grid');
  for (const [t, S, A, L] of FIG3A) {
    if (A !== 101 + t) throw new Error('unlabelled A_t = 1 + n0 + t at ' + t);
    const exact = 101 + 1000 * t;
    if (Math.abs(L - exact) > 0.5 * Math.pow(10, Math.floor(Math.log10(exact)) - 5) + 1e-9) throw new Error('labelled at ' + t);
    if (!(A <= S && S <= L)) throw new Error('ordering at ' + t);
  }
  const last = FIG3A[30];
  if (last[1] !== 12707.5 || last[2] !== 10101 || last[3] !== 10000100) throw new Error('end values ' + last);
  return { t: 10000, masks: last[1], unlabelled: last[2], labelled: last[3], freshPerGeneration: 1000, unlabelledPerGeneration: 1 };
}

// ---- log-log plot of Figure 3(a): x = generation 1..10^4, y = effective sample size 10^2..10^7 ----
const PL = { x0: 650, x1: 960, y0: 78, y1: 300, xd: 4, ylo: 2, yhi: 7 };
const PX = (t) => PL.x0 + ((PL.x1 - PL.x0) * Math.log10(t)) / PL.xd;
const PY = (v) => PL.y1 - ((PL.y1 - PL.y0) * (Math.log10(v) - PL.ylo)) / (PL.yhi - PL.ylo);
const line = (j) => FIG3A.map((r) => `${f1(PX(r[0]))},${f1(PY(r[j]))}`).join(' ');
const LEG = [
  [MINT, 3, '', 'labelled copies: f per batch', 'about 10 million at t = 10⁴'],
  [AMBER, 2.4, '', 'unlabelled + designed masks', 'S_t = 12,707.5 at t = 10⁴'],
  [ROSE, 2.2, '7 4', 'unlabelled: f²/n per batch', '10,101 at t = 10⁴'],
];
function plot() {
  let o = '';
  o += text((PL.x0 + PL.x1) / 2, 50, 'effective sample size, 0.1% fresh draws', 14, ink, 'middle', 'bold');
  o += `<path d="M${PL.x0} ${PL.y1}H${PL.x1 + 8}M${PL.x0} ${PL.y1}V${PL.y0 - 10}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.4"/>`;
  for (const [t, lab] of [[1, '1'], [10, '10'], [100, '100'], [1000, '1000'], [10000, '10⁴']]) {
    o += `<line x1="${f1(PX(t))}" y1="${PL.y1}" x2="${f1(PX(t))}" y2="${PL.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f1(PX(t)), PL.y1 + 19, lab, 11.5, dim, 'middle');
  }
  for (const e of [2, 3, 4, 5, 6, 7]) {
    const y = f1(PY(Math.pow(10, e)));
    o += `<line x1="${PL.x0 - 5}" y1="${y}" x2="${PL.x0}" y2="${y}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(PL.x0 - 9, f1(PY(Math.pow(10, e)) + 4), '10' + '⁰¹²³⁴⁵⁶⁷'[e], 11.5, dim, 'end');
  }
  o += text((PL.x0 + PL.x1) / 2, PL.y1 + 40, 'generation t (log scale)', 12.5, dim, 'middle');
  o += `<g transform="rotate(-90 ${PL.x0 - 50} ${(PL.y0 + PL.y1) / 2})">${text(PL.x0 - 50, (PL.y0 + PL.y1) / 2, 'real observations it is worth', 12.5, dim, 'middle')}</g>`;
  o += `<polyline points="${line(3)}" fill="none" stroke="${MINT}" stroke-width="3"/>`;
  o += `<polyline points="${line(1)}" fill="none" stroke="${AMBER}" stroke-width="2.4"/>`;
  o += `<polyline points="${line(2)}" fill="none" stroke="${ROSE}" stroke-width="2.2" stroke-dasharray="7 4"/>`;
  for (const [j, c] of [[3, MINT], [1, AMBER], [2, ROSE]]) o += `<circle cx="${f1(PX(10000))}" cy="${f1(PY(FIG3A[30][j]))}" r="4" fill="${c}" stroke="${ink}" stroke-width="1.1"/>`;
  LEG.forEach(([c, w, dash, a, b], i) => {
    const y = 92 + i * 62;
    o += `<line x1="1000" y1="${y}" x2="1040" y2="${y}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    o += text(1000, y + 18, a, 12, c, 'start', 'bold');
    o += text(1000, y + 33, b, 11.5, dim, 'start');
  });
  o += text(1000, 300, '100 real draws first, then', 11, dim, 'start');
  o += text(1000, 314, '10⁶ draws per generation', 11, dim, 'start');
  o += text(1000, 328, '(Figure 3a, Proposition 13)', 11, dim, 'start');
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 70, 'Copies dilute data quadratically.', 27, ink, 'start', 'bold');
  s += text(40, 104, 'Labels turn f²/n back into f.', 27, ink, 'start', 'bold');
  s += text(40, 146, 'A training batch of n draws holds f fresh ones; the rest', 15, ink);
  s += text(40, 167, 'are copies of earlier estimates. If the two cannot be told', 15, ink);
  s += text(40, 188, 'apart, the batch is worth only about f²/n real observations.', 15, ink);
  s += text(40, 209, 'Labelling the copies restores the full f. Coordinated masks', 15, ink);
  s += text(40, 230, 'add a little, and only when each generation is worth less', 15, ink);
  s += text(40, 251, 'than about one observation.', 15, ink);
  s += text(40, 300, 'A categorical model with known mixing proportions; the', 12, dim);
  s += text(40, 316, 'constants are large. Not a prediction about neural models.', 12, dim);
  s += text(40, 332, 'AI-assisted; not peer reviewed.', 12, dim);
  s += plot();
  return s;
};

const description = 'Banner for a paper on learning from mixtures of real data and earlier estimates. Headline: Copies dilute data quadratically. Labels turn f squared over n back into f. Text: a training batch of n draws holds f fresh ones and the rest are copies of earlier estimates; if the two cannot be told apart, the batch is worth only about f squared over n real observations; labelling the copies restores the full f; coordinated masks add a little, and only when each generation is worth less than about one observation. A note says that this is a categorical model with known mixing proportions, that the constants are large, that it is not a prediction about neural models, and that the work is AI-assisted and not peer reviewed. On the right, Figure 3(a) of the paper on log-log axes: the number of real observations a growing data set is worth (vertical, 100 to 10 million) against the generation (horizontal, 1 to 10,000), for an initial real batch of 100 and a million draws per generation of which 0.1% are fresh. A thick mint line for labelled copies rises steadily to about 10 million at generation 10,000. A dashed rose curve without labels stays near 100 for the first generations and reaches 10,101 at generation 10,000. An amber curve with designed masks runs slightly above it and reaches 12,707.5. A legend on the right names the three curves with their end values.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SYNTHETIC DATA · PROVENANCE · MINIMAX ESTIMATION</div>
  <svg viewBox="580 20 600 360" style="width:100%;height:200px" aria-label="Effective sample size against generation on log-log axes: with labelled copies it reaches about 10 million at generation 10,000; without labels 10,101; with designed masks 12,707.5."><rect x="580" y="20" width="600" height="360" fill="${GROUND}"/>${plot()}</svg>
  <div class="eq">a batch is worth f²/n without labels, f with them</div>
  <div class="note">rule of thumb from a categorical model · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
