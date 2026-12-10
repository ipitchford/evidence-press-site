'use strict';
// Banner for how-many-can-benefit-and-by-how-much (DOI 10.5281/zenodo.25068951).
// "This image helps the reader understand" that two trial arms fix how outcomes are spread but not who is paired with whom, and that the
// pairing in which most people improve forces survival to cross over in both directions.
// Sources: Section 1.1 (control 25% good, 25% poor, 50% dead; treatment 50% good, 25% poor, 25% dead; the pairing that reaches 75%)
// and Figure 1 (the deletion stages of the fat Cantor set of Example 4.2, mass 1/4 + 1/(4*2^n) at stage n).
// Reference: finite-sample affine diversification (contrasting regions carry the explanation), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const MINT = '#9fe0c3', ROSE = '#f2a7b5', GOLD = '#f0c987';
const colors = [MINT, ROSE, GOLD];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Shares in quarters, top to bottom: good, poor, dead.
const CONTROL = [1, 1, 2], TREAT = [2, 1, 1];
// The pairing that reaches 75% (Section 1.1), as [control level, treated level, quarters], in rank order within each column.
const PAIRING = [[1, 0, 1], [2, 0, 1], [2, 1, 1], [0, 2, 1]];
const better = (c, t) => t < c;
function check() {
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  if (sum(CONTROL) !== 4 || sum(TREAT) !== 4) throw new Error('margins');
  for (let i = 0; i < 3; i++) {
    if (sum(PAIRING.filter((p) => p[0] === i).map((p) => p[2])) !== CONTROL[i]) throw new Error('control margin ' + i);
    if (sum(PAIRING.filter((p) => p[1] === i).map((p) => p[2])) !== TREAT[i]) throw new Error('treated margin ' + i);
  }
  const improve = sum(PAIRING.filter((p) => better(p[0], p[1])).map((p) => p[2]));
  const opposite = sum(PAIRING.filter((p) => (p[0] === 2) !== (p[1] === 2)).map((p) => p[2]));
  if (improve !== 3 || opposite !== 3) throw new Error('75% pairing');
  // Figure 1 stage masses.
  let A = [[0.25, 0.75]];
  for (let n = 0; n < 6; n++) {
    const m = A.reduce((s, [u, v]) => s + v - u, 0);
    if (Math.abs(m - (0.25 + 1 / (4 * 2 ** n))) > 1e-12) throw new Error('cantor stage ' + n);
    const g = 1 / (2 * 4 ** (n + 1));
    A = A.flatMap(([l, r]) => [[l, (l + r - g) / 2], [(l + r + g) / 2, r]]);
  }
  return true;
}

const TOP = 74, H = 252, Q = H / 4, XC = 560, XT = 960, BW = 58;
function comb() {
  let o = '', A = [[0.25, 0.75]];
  const x = (u) => 470 + (u - 0.25) * 1260, rowH = 9;
  for (let n = 0; n < 6; n++) {
    const y = TOP + 12 + n * 44;
    for (const [u, v] of A) o += `<rect x="${x(u).toFixed(1)}" y="${y}" width="${Math.max(0.6, x(v) - x(u)).toFixed(1)}" height="${rowH}" fill="${ink}" fill-opacity="0.07"/>`;
    const g = 1 / (2 * 4 ** (n + 1));
    A = A.flatMap(([l, r]) => [[l, (l + r - g) / 2], [(l + r + g) / 2, r]]);
  }
  return o;
}
function column(x, shares, label) {
  const fills = [MINT, '#b9b4d6', '#3a3550'], names = ['good', 'poor', 'dead'];
  let o = '', y = TOP;
  shares.forEach((s, i) => {
    o += `<rect x="${x}" y="${y.toFixed(1)}" width="${BW}" height="${(s * Q - 3).toFixed(1)}" rx="5" fill="${fills[i]}" fill-opacity="${i === 2 ? 1 : 0.85}" stroke="${ink}" stroke-opacity="0.35"/>`;
    o += `<text class="og-hide" x="${x + BW / 2}" y="${(y + s * Q / 2 + 6).toFixed(1)}" fill="${i === 2 ? ink : '#1b1830'}" font-family="${SANS}" font-size="16" font-weight="bold" text-anchor="middle">${names[i]}</text>`;
    y += s * Q;
  });
  return o + text(x + BW / 2, TOP - 16, label, 19, ink, 'middle', 'bold');
}
function threads() {
  let o = '', cy = [TOP, TOP, TOP], ty = [TOP, TOP, TOP];
  const start = (arr, i) => TOP + arr.slice(0, i).reduce((a, b) => a + b, 0) * Q;
  const used = { c: [0, 0, 0], t: [0, 0, 0] };
  for (const [c, t, q] of PAIRING) {
    const color = c === 2 && t !== 2 ? GOLD : (c !== 2 && t === 2 ? ROSE : MINT);
    const k = 7 * q;
    for (let j = 0; j < k; j++) {
      const f = (j + 0.5) / k;
      const y1 = start(CONTROL, c) + (used.c[c] + f * q) * Q - 1.5, y2 = start(TREAT, t) + (used.t[t] + f * q) * Q - 1.5;
      const x1 = XC + BW, x2 = XT;
      o += `<path d="M${x1} ${y1.toFixed(1)}C${x1 + 170} ${y1.toFixed(1)} ${x2 - 170} ${y2.toFixed(1)} ${x2} ${y2.toFixed(1)}" stroke="${color}" stroke-width="1.6" stroke-opacity="0.8" fill="none"/>`;
    }
    used.c[c] += q; used.t[t] += q;
  }
  return o;
}
function scene(labels = true) {
  check();
  let o = comb() + threads() + column(XC, CONTROL, labels ? 'control arm' : '') + column(XT, TREAT, labels ? 'treatment arm' : '');
  if (labels) {
    const lx = 1046;
    [[MINT, 'improves, alive'], [GOLD, 'dead → alive'], [ROSE, 'alive → dead']].forEach(([c, s], i) => {
      o += `<path d="M${lx} ${150 + i * 34}h26" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` + text(lx + 34, 156 + i * 34, s, 15, ink);
    });
    o += text(XC + BW / 2 + (XT - XC) / 2, 362, 'one pairing of the same two arms, the one in which most improve', 14, dim, 'middle');
  }
  return { svg: o };
}

const draw = () => {
  let s = text(40, 86, 'A best case', 36, ink, 'start', 'bold') + text(40, 128, 'has conditions', 36, ink, 'start', 'bold');
  ['A trial fixes how outcomes are', 'spread in each arm, not who is', 'paired with whom. Where most', 'improve, survival must cross', 'over in both directions.'].forEach((l, i) => { s += text(40, 172 + i * 24, l, 18); });
  s += text(40, 320, 'Threads: who is paired with whom.', 13, dim) + text(40, 338, 'Behind: a contact set with no interval.', 13, dim);
  return s + scene().svg;
};

const description = 'Banner for a paper on how many patients can benefit from treatment, and by how much. Headline: A best case has conditions. Two columns of coloured bands, labelled control arm and treatment arm, show the outcomes good, poor and dead; the control arm has a large dead band and the treatment arm a large good band. Thin curved threads pair the bands across the columns in the pairing in which most people improve: mint threads rise from poor to good, gold threads run from the control dead band to good or poor treated outcomes, and rose threads run from control good to treated dead, so survival crosses over in both directions. Faintly behind is a comb of shrinking bars, the stages of a fat Cantor set from the paper. No numbers.';

const thumbnailHero = () => `<div class="eq-label">TRIAL STATISTICS · WHO BENEFITS</div>
  <svg viewBox="440 40 760 300" style="width:100%;height:230px" aria-label="Two columns of outcome bands, control and treatment, joined by threads; most rise to a better outcome, some cross the dead band in both directions.">${scene(false).svg}</svg>
  <div class="eq">a best case has conditions</div>
  <div class="note">hypothetical pairings · unrefereed candidate</div>`;

module.exports = { draw, colors, description, thumbnailHero, check, scene };
