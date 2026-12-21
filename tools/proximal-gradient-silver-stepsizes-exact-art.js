'use strict';
// Banner for proximal-gradient-silver-stepsizes-exact (DOI 10.5281/zenodo.25491691), which completes the long-step study of
// long-proximal-gradient-steps (DOI 10.5281/zenodo.25459830); companion of proximal-gradient-constant-step-every-horizon
// (DOI 10.5281/zenodo.25465397).
// "This image helps the reader understand" what the silver schedule looks like (a recursive list with one long bridge step in
// the middle of each block) and that its exact worst-case error after every complete block, LR^2/[4(rho^k - 1)] = LR^2/(4T),
// lies below the best earlier proved bound at every level.
// Layout: house banner layout (structure of proximal-gradient-constant-step-every-horizon-art.js and the newest labelled
// research modules): two-line headline, plain statement and caveat on the left; on the right two labelled panels.
// Source: Figure 1 of the paper (the level-4 list pi_4: left copy of pi_3, bridge 1 + rho^2, right copy; "prefix rebuilt at each
// doubling", "certified child kept intact"); Theorem 1 (exact value 1/[4(rho^k - 1)] in units of L R^2); Table 1 (exact and
// previous all-level bound rho/[sqrt2 (4 rho^k - 2)] for k = 1..7); Section 1.1 (factor 1.26 at k = 1, tending to rho/sqrt2).
// check() recomputes all of these.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const LEFT = '#6cc3c0', BRIDGE = '#e8a26a', RIGHT = '#8fb8e8', EXACT = '#f0c987';
const colors = [BRIDGE, LEFT, RIGHT, EXACT];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

const RHO = 1 + Math.SQRT2;
const nu2 = (i) => { let v = 0; while (i % 2 === 0) { i /= 2; v++; } return v; };
const silver = (k) => Array.from({ length: 2 ** k - 1 }, (_, j) => 1 + RHO ** (nu2(j + 1) - 1));
const exact = (k) => 1 / (4 * (RHO ** k - 1));                    // Theorem 1, units of L R^2
const earlier = (k) => RHO / (Math.SQRT2 * (4 * RHO ** k - 2));     // previous all-level bound (Table 1)

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  const near = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
  // Figure 1: pi_4 has 15 steps, pi_{k+1} = (pi_k, 1 + rho^{k-1}, pi_k), bridge 1 + rho^2 at step 8, total T = rho^k - 1
  const p3 = silver(3), p4 = silver(4);
  if (p4.length !== 15) throw new Error('pi_4 length');
  const joined = [...p3, 1 + RHO ** 2, ...p3];
  if (joined.some((h, i) => !near(h, p4[i], 1e-12))) throw new Error('doubling recursion');
  if (!near(p4[7], 6.8284, 1e-4) || !near(p3[0], Math.SQRT2, 1e-12) || !near(p3[1], 2, 1e-12)) throw new Error('step values');
  for (let k = 1; k <= 7; k++) {
    const T = silver(k).reduce((a, b) => a + b, 0);
    if (!near(T, RHO ** k - 1, 1e-12)) throw new Error('total step length at k = ' + k);
    if (!near(exact(k), 1 / (4 * T), 1e-12)) throw new Error('LR^2/(4T) at k = ' + k);
    if (!(earlier(k) > exact(k))) throw new Error('earlier bound not larger at k = ' + k);
  }
  // Table 1 (rounded values)
  const t1 = { 1: [0.1768, 0.2230], 2: [0.05178, 0.08009], 3: [0.01913, 0.03145], 4: [0.007583, 0.01275], 5: [0.003086, 0.005236],
    6: [0.001269, 0.002161], 7: [0.0005241, 0.0008938] };
  for (const [k, [e, b]] of Object.entries(t1)) {
    if (!near(exact(+k), e, 6e-4)) throw new Error('Table 1 exact at k = ' + k);
    if (!near(earlier(+k), b, 6e-4)) throw new Error('Table 1 earlier at k = ' + k);
  }
  // Section 1.1: ratio 1.26 at k = 1, 1.55 at k = 2, tending to rho/sqrt2 ~ 1.71
  if (Math.abs(earlier(1) / exact(1) - 1.26) > 0.005 || Math.abs(earlier(2) / exact(2) - 1.55) > 0.005) throw new Error('ratios');
  if (Math.abs(earlier(40) / exact(40) - RHO / Math.SQRT2) > 1e-9 || Math.abs(RHO / Math.SQRT2 - 1.7071) > 1e-4) throw new Error('limit ratio');
  return true;
}

// ---- panel A: the 15 normalized steps of pi_4 ----
const A = { x0: 600, x1: 885, y0: 74, y1: 262, hmax: 7.2 };
const slot = (A.x1 - A.x0) / 15;
const BX = (i) => A.x0 + slot * (i - 0.5);
const BY = (h) => A.y1 - ((A.y1 - A.y0) * h) / A.hmax;
function bars(w = 1) {
  return silver(4).map((h, j) => {
    const i = j + 1, c = i < 8 ? LEFT : i === 8 ? BRIDGE : RIGHT;
    return `<rect x="${f(BX(i) - slot * 0.31)}" y="${f(BY(h))}" width="${f(slot * 0.62)}" height="${f(A.y1 - BY(h))}" fill="${c}" fill-opacity="${w > 1 ? 1 : 0.95}"/>`;
  }).join('') + `<line x1="${A.x0}" y1="${A.y1}" x2="${A.x1}" y2="${A.y1}" stroke="${dim}" stroke-opacity="0.9" stroke-width="${w}"/>`;
}
function panelA() {
  let o = '';
  for (const h of [2, 4, 6]) {
    o += `<line x1="${A.x0}" y1="${f(BY(h))}" x2="${A.x1}" y2="${f(BY(h))}" stroke="${dim}" stroke-opacity="0.2" stroke-width="1"/>`;
    o += text(A.x0 - 7, f(BY(h) + 4), String(h), 11.5, dim, 'end');
  }
  o += bars();
  for (const i of [1, 8, 15]) o += text(f(BX(i)), A.y1 + 15, String(i), 11, dim, 'middle');
  o += text(A.x0 - 22, A.y0 - 26, 'silver steps hᵢ, block of 15 (level 4)', 11.5, dim, 'start');
  o += text(f(BX(8) + 13), f(BY(6.83) + 12), 'bridge', 12.5, BRIDGE, 'start', 'bold');
  o += text(f(BX(8) + 13), f(BY(6.83) + 27), '1 + ρ² ≈ 6.83', 11.5, BRIDGE, 'start');
  const br = (i0, i1, c, l1, l2) => {
    const x0 = BX(i0) - slot * 0.4, x1 = BX(i1) + slot * 0.4, y = A.y1 + 24;
    return `<path d="M${f(x0)} ${y} L${f(x0)} ${y + 5} L${f(x1)} ${y + 5} L${f(x1)} ${y}" fill="none" stroke="${c}" stroke-width="1.6"/>` +
      text(f((x0 + x1) / 2), y + 22, l1, 11.5, c, 'middle', 'bold') + text(f((x0 + x1) / 2), y + 37, l2, 11.5, c, 'middle');
  };
  o += br(1, 8, LEFT, 'prefix rebuilt', 'at each doubling');
  o += br(9, 15, RIGHT, 'certified block', 'kept intact');
  return o;
}

// ---- panel B: worst error after each complete block, k = 1..7 (log scale) ----
const B = { x0: 955, x1: 1150, y0: 74, y1: 262, lo: Math.log10(3e-4), hi: Math.log10(0.4) };
const KX = (k) => B.x0 + ((B.x1 - B.x0) * (k - 1)) / 6;
const VY = (v) => B.y1 - ((B.y1 - B.y0) * (Math.log10(v) - B.lo)) / (B.hi - B.lo);
function lines(w = 1) {
  const path = (fn) => Array.from({ length: 7 }, (_, j) => `${j ? 'L' : 'M'}${f(KX(j + 1))} ${f(VY(fn(j + 1)))}`).join(' ');
  return `<path d="${path(earlier)}" fill="none" stroke="${dim}" stroke-width="${2 * w}" stroke-dasharray="6 4"/>` +
    `<path d="${path(exact)}" fill="none" stroke="${EXACT}" stroke-width="${3.2 * w}" stroke-linejoin="round"/>` +
    Array.from({ length: 7 }, (_, j) => `<circle cx="${f(KX(j + 1))}" cy="${f(VY(exact(j + 1)))}" r="${3.6 * w}" fill="${EXACT}"/>`).join('');
}
function panelB() {
  let o = '';
  for (const v of [0.001, 0.01, 0.1]) {
    o += `<line x1="${B.x0}" y1="${f(VY(v))}" x2="${B.x1}" y2="${f(VY(v))}" stroke="${dim}" stroke-opacity="0.2" stroke-width="1"/>`;
    o += text(B.x0 - 7, f(VY(v) + 4), String(v), 11, dim, 'end');
  }
  o += `<line x1="${B.x0}" y1="${B.y1}" x2="${B.x1}" y2="${B.y1}" stroke="${dim}" stroke-opacity="0.9" stroke-width="1"/>`;
  o += lines();
  for (const k of [1, 4, 7]) o += text(f(KX(k)), B.y1 + 15, String(k), 11, dim, 'middle');
  o += text(f((B.x0 + B.x1) / 2), B.y1 + 31, 'level k (2ᵏ − 1 steps)', 11.5, dim, 'middle');
  o += text(B.x0 - 40, B.y0 - 26, 'worst error ÷ LR², log scale', 11.5, dim, 'start');
  o += text(f(KX(4) + 4), f(VY(earlier(4)) - 12), 'earlier bound', 11.5, dim, 'start');
  o += text(f(KX(1) + 4), 198, 'exact,', 12.5, EXACT, 'start', 'bold');
  o += text(f(KX(1) + 4), 213, 'proved here', 12.5, EXACT, 'start', 'bold');
  o += text(f(KX(1) + 4), 228, 'LR²/(4T)', 11.5, EXACT, 'start');
  o += text(B.x1, B.y1 + 50, 'earlier bound up to 1.71 times larger', 11, dim, 'end');
  return o;
}

function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 540 ? [8, 545] : [560, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'One absolute value is', 27, ink, 'start', 'bold');
  s += text(40, 106, 'the worst at every level', 27, ink, 'start', 'bold');
  s += text(40, 150, 'Proximal gradient with the silver schedule takes', 15, ink);
  s += text(40, 171, 'occasional very long steps and still converges fast.', 15, ink);
  s += text(40, 192, 'After each complete block of the schedule, its worst', 15, ink);
  s += text(40, 213, 'error is exactly LR²/(4T), where T is the total step', 15, ink);
  s += text(40, 234, 'length: the error of a one-dimensional absolute-value', 15, ink);
  s += text(40, 255, 'penalty. This was known from experiments and checked', 15, ink);
  s += text(40, 276, 'up to 31 steps; it is now proved for every block.', 15, ink);
  s += text(40, 322, 'Complete blocks only: stopping right after a long bridge', 12, dim);
  s += text(40, 338, 'step can be worse. Computer-assisted; AI-assisted; not peer', 12, dim);
  s += text(40, 354, 'reviewed.', 12, dim);
  s += panelA();
  s += panelB();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on the exact worst case of proximal gradient with silver stepsizes. Headline: One absolute value is the worst at every level. Text: proximal gradient with the silver schedule takes occasional very long steps and still converges fast; after each complete block of the schedule its worst error is exactly L R squared over 4T, where T is the total step length, which is the error of a one-dimensional absolute-value penalty; this was known from experiments and checked up to 31 steps and is now proved for every block. A note says the guarantee holds for complete blocks only, that stopping right after a long bridge step can be worse, and that the work is computer-assisted, AI-assisted and not peer reviewed. On the right, a bar chart of the 15 silver steps of level 4: seven teal bars (a copy of the level-3 block, bracketed "prefix rebuilt at each doubling"), a tall orange bar at step 8 labelled "bridge, 1 + ρ² ≈ 6.83", and seven blue bars (bracketed "certified block kept intact"). Beside it, a log-scale chart of the worst error divided by L R squared for levels 1 to 7: a gold line with dots labelled "exact, proved here: LR²/(4T)" lies below a dashed line labelled "earlier bound", with the note that the earlier bound is up to 1.71 times larger.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">PROXIMAL GRADIENT · SILVER STEPS</div>
  <svg viewBox="580 50 590 240" style="width:100%;height:170px" aria-label="The fifteen silver steps of level four, with a long bridge step in the middle, and the exact worst error after each complete block lying below the earlier bound."><rect x="580" y="50" width="590" height="240" fill="${GROUND}"/>${bars(1.4)}${lines(1.3)}</svg>
  <div class="eq" style="font-size:30px;line-height:1.3">worst error = LR²/(4T)</div>
  <div class="note">every complete block · computer-assisted · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
