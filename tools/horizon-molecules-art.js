'use strict';
// Banner for horizon-molecules-single-sprinkling (DOI 10.5281/zenodo.24752581).
// "This image helps the reader understand" that the sign puzzle in black-hole causal-set simulations came from a missing
// area factor: with the factor restored, the predicted Schwarzschild link coefficient c1 is +0.38945, not -0.0558, and
// it sits where the simulations put it (fit 0.4 +- 0.2; refit of the archived means, standard-error reading,
// 0.385 +- 0.012). Redraws Figure 2 of the paper (schwarzschild.pdf; Section 8 and Table 2). Values:
// results/schwarzschild_check.txt (c1 = +0.3894498835; published constants give -0.0556, quoted by Homsak and Veroni as
// -0.0558, their eq. 38), Homsak and Veroni eq. 40 (0.4 +- 0.2), results/schwarzschild_archive_refit.txt (0.385 +- 0.012).
// The right-hand molecule is a schematic in the style of Figure 1 (molecule.pdf), not a computed configuration.
// Reference: finite-sample-affine-diversification (one shared chart carries the explanation; colour, restrained labels
// and spacing make it readable).
const ink = '#f4f0e8', dim = '#c9c2cf';
const OLD = '#f2a7b5', NEW = '#9fd3ff', SIM = '#f0c987';
const colors = [NEW, SIM, OLD];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// Source values (Section 8, Table 2 and Figure 2 of the paper).
const GAMMA34 = 1.2254167024651776; // Gamma(3/4)
const PUBLISHED = -0.0558; // Homsak and Veroni eq. (38), from the published constants
const CORRECTED = 0.38945; // results/schwarzschild_check.txt: c_1 = +0.3894498835
const FIT = [0.4, 0.2]; // Homsak and Veroni eq. (40)
const REFIT = [0.385, 0.012]; // results/schwarzschild_archive_refit.txt: 0.38471 +- 0.01226 (standard-error reading)

function check() {
  // c1 = b* K sqrt(A) with b* = -21 Gamma(3/4) / (200 (pi/3)^(3/4)), K = -5 sqrt2/(16M), sqrt(A) = 4 sqrt(pi) M.
  const bstar = -21 * GAMMA34 / (200 * (Math.PI / 3) ** 0.75);
  if (Math.abs(bstar + 0.12429442) > 1e-8) throw new Error('b* must be -0.12429442');
  const c1 = bstar * (-5 * Math.SQRT2 / 16) * 4 * Math.sqrt(Math.PI);
  if (Math.abs(c1 - 0.3894498835) > 1e-9) throw new Error('corrected c1 must be +0.3894498835');
  if (Math.abs(CORRECTED - c1) > 5e-6) throw new Error('drawn corrected value must round c1');
  // Published constants (Table 1, printed): (b11 K + b21 K11) sqrt(A) = -0.0556, quoted as -0.0558.
  const old = (-0.0355127 * (-5 * Math.SQRT2 / 16) + -0.0887817 * (3 * Math.SQRT2 / 16)) * 4 * Math.sqrt(Math.PI);
  if (Math.abs(old + 0.0556) > 5e-5) throw new Error('published constants must give -0.0556');
  if (Math.abs(PUBLISHED - old) > 5e-4) throw new Error('quoted -0.0558 must agree with -0.0556 up to rounding');
  if (!(Math.abs(CORRECTED - REFIT[0]) < 0.5 * REFIT[1])) throw new Error('corrected value must lie within half a s.e. of the refit');
  if (!(Math.abs(CORRECTED - FIT[0]) < FIT[1] && PUBLISHED < 0)) throw new Error('fit must cover the corrected value; published must be negative');
}

// Coefficient axis: -0.2 .. +0.7 mapped to x0 .. x1.
const axis = (x0, x1) => (v) => x0 + ((v + 0.2) / 0.9) * (x1 - x0);
const diamond = (x, y, r, fill, stroke) => `<path d="M${f(x)} ${f(y - r)}L${f(x + r)} ${f(y)}L${f(x)} ${f(y + r)}L${f(x - r)} ${f(y)}Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
const bar = (X, y, c, e, color, w) => `<path d="M${f(X(c - e))} ${f(y)}L${f(X(c + e))} ${f(y)}M${f(X(c - e))} ${f(y - 7)}L${f(X(c - e))} ${f(y + 7)}M${f(X(c + e))} ${f(y - 7)}L${f(X(c + e))} ${f(y + 7)}" stroke="${color}" stroke-width="${w}" fill="none"/>`;

// The four-row chart. rows: y positions; withLabels draws row and value labels (banner only).
function chart(x0, x1, rows, yAxis, withLabels, big = false) {
  const X = axis(x0, x1);
  const r = big ? 11 : 9, w = big ? 3.5 : 2.5;
  let s = '';
  // zero line and guide through the corrected value
  s += `<path d="M${f(X(0))} ${f(rows[0] - 22)}L${f(X(0))} ${f(yAxis)}" stroke="${dim}" stroke-width="1.5"/>`;
  s += `<path d="M${f(X(CORRECTED))} ${f(rows[0] - 22)}L${f(X(CORRECTED))} ${f(yAxis)}" stroke="${NEW}" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.6"/>`;
  // axis with ticks
  s += `<path d="M${f(x0)} ${f(yAxis)}L${f(x1)} ${f(yAxis)}" stroke="${dim}" stroke-width="1.5"/>`;
  for (const t of [-0.2, 0, 0.2, 0.4, 0.6]) {
    s += `<path d="M${f(X(t))} ${f(yAxis)}L${f(X(t))} ${f(yAxis + 6)}" stroke="${dim}" stroke-width="1.5"/>`;
    if (withLabels) s += text(f(X(t)), f(yAxis + 22), t === 0 ? '0' : (t < 0 ? '−' : '+') + Math.abs(t).toFixed(1), 13, dim, 'middle');
  }
  // rows
  s += diamond(X(PUBLISHED), rows[0], r, 'none', OLD);
  s += diamond(X(CORRECTED), rows[1], r, NEW, NEW);
  s += bar(X, rows[2], FIT[0], FIT[1], SIM, w) + `<circle cx="${f(X(FIT[0]))}" cy="${f(rows[2])}" r="${r - 2}" fill="${SIM}"/>`;
  s += bar(X, rows[3], REFIT[0], REFIT[1], SIM, w) + `<circle cx="${f(X(REFIT[0]))}" cy="${f(rows[3])}" r="${r - 2}" fill="${SIM}"/>`;
  // the gap: restoring the area factor moves the prediction across zero
  const ya = (rows[0] + rows[1]) / 2;
  s += `<path d="M${f(X(PUBLISHED) + r + 6)} ${f(ya)}L${f(X(CORRECTED) - r - 8)} ${f(ya)}M${f(X(CORRECTED) - r - 16)} ${f(ya - 6)}L${f(X(CORRECTED) - r - 8)} ${f(ya)}L${f(X(CORRECTED) - r - 16)} ${f(ya + 6)}" stroke="${NEW}" stroke-width="2" fill="none"/>`;
  if (withLabels) {
    s += text(f((X(PUBLISHED) + X(CORRECTED)) / 2 + 4), f(ya - 6), 'restore the missing area factor', 13, NEW, 'middle', 'bold');
    s += text(48, f(rows[0] + 5), 'published constants', 14, OLD);
    s += text(48, f(rows[1] + 5), 'corrected constants', 14, NEW, 'start', 'bold');
    s += text(48, f(rows[2] + 5), 'simulation fit (Homšak–Veroni)', 14, SIM);
    s += text(48, f(rows[3] + 5), 'refit, standard-error reading', 14, SIM);
    s += text(f(X(PUBLISHED) - r - 8), f(rows[0] + 5), '−0.0558', 14, OLD, 'end', 'bold');
    s += text(f(X(CORRECTED) + r + 8), f(rows[1] + 5), '+0.38945', 14, NEW, 'start', 'bold');
    s += text(f(X(FIT[0] + FIT[1]) + 12), f(rows[2] + 5), '0.4 ± 0.2', 14, SIM);
    s += text(f(X(REFIT[0]) + r + 18), f(rows[3] + 5), '0.385 ± 0.012', 14, SIM);
  }
  return s;
}

// Schematic one-molecule (section through time t and the normal a; directions along the cut suppressed).
// Slice t = 0, horizon t = a with the far side a < t; anchor at (a, t) = (0.4, -2); one successor in the far-side part.
function molecule(cx, ys, u) {
  const P = (a, t) => [cx + a * u, ys - t * u];
  const pt = (q) => `${f(q[0])} ${f(q[1])}`;
  const apex = P(0.4, -2), L = P(-1.6, 0), R = P(2.4, 0);
  let s = `<path d="M${pt(apex)}L${pt(L)}L${pt(R)}Z" fill="${ink}" fill-opacity="0.07" stroke="${dim}" stroke-width="2"/>`;
  // far-side part of the capped cone: vertices (-0.8,-0.8), (0,0), (-1.6,0)
  s += `<path d="M${pt(P(-0.8, -0.8))}L${pt(P(0, 0))}L${pt(P(-1.6, 0))}Z" fill="${NEW}" fill-opacity="0.35"/>`;
  // slice and horizon
  s += `<path d="M${pt(P(-2.6, 0))}L${pt(P(2.6, 0))}" stroke="${ink}" stroke-width="2.5"/>`;
  s += `<path d="M${pt(P(-2.4, -2.4))}L${pt(P(0.5, 0.5))}" stroke="${SIM}" stroke-width="2.5"/>`;
  // anchor and its one successor
  s += `<circle cx="${f(apex[0])}" cy="${f(apex[1])}" r="6" fill="${ink}"/>`;
  const succ = P(-0.8, -0.27);
  s += `<circle cx="${f(succ[0])}" cy="${f(succ[1])}" r="6" fill="${NEW}" stroke="#1d2440" stroke-width="1.5"/>`;
  return { s, P, apex, succ };
}

const draw = () => {
  check();
  let s = text(48, 76, 'The sign puzzle was a missing area factor', 30, ink, 'start', 'bold');
  s += text(48, 108, 'One causal set measures a horizon. Schwarzschild link coefficient: +0.389, not −0.056.', 17, dim);
  s += text(48, 146, 'First-order coefficient c₁ of the Schwarzschild link count (Figure 2)', 14, dim, 'start', 'bold');
  s += chart(330, 790, [182, 228, 274, 316], 338, true, true);
  // right: one horizon molecule, schematic
  const m = molecule(1010, 150, 55);
  s += text(1010, 76, 'One horizon molecule (schematic)', 15, dim, 'middle', 'bold');
  s += m.s;
  s += text(1150, 140, 'slice', 13, ink, 'end');
  const hz = m.P(-2.4, -2.4);
  s += text(f(hz[0] + 4), f(hz[1] + 20), 'horizon', 13, SIM);
  s += text(f(m.apex[0]), f(m.apex[1] + 24), 'anchor', 13, ink, 'middle');
  s += text(872, 178, 'far side', 13, NEW);
  s += text(1078, 262, 'near side', 13, dim);
  s += text(1010, 342, 'its only successor before the slice', 13, dim, 'middle');
  s += text(1010, 360, 'lies inside the horizon', 13, dim, 'middle');
  return s;
};

const description = 'Banner for a paper on horizon molecules in causal set theory. Headline: The sign puzzle was a missing area factor. Subline: One causal set measures a horizon; Schwarzschild link coefficient +0.389, not −0.056. The main element redraws Figure 2 of the paper, a four-row chart of the first-order coefficient c₁ of the Schwarzschild link count on one axis from −0.2 to +0.7 with zero marked: a hollow diamond at −0.0558 for the published constants; a filled diamond at +0.38945 for the corrected constants, reached by an arrow labelled restore the missing area factor; a circle at 0.4 with an error bar from 0.2 to 0.6 for the simulation fit of Homšak and Veroni; and a circle at 0.385 with a short bar of ±0.012 for the refit of their archived means under the standard-error reading. A dashed guide through +0.389 shows that the corrected value, the fit and the refit line up while the published value lies on the other side of zero. On the right, a schematic horizon molecule: a horizontal slice, a diagonal horizon, an anchor event on the near side below the slice, its future cone capped by the slice, and one successor in the shaded far-side part of the cone.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SCHWARZSCHILD LINK COEFFICIENT</div>
  <svg viewBox="300 150 520 200" style="width:100%;height:220px" aria-label="Four-row chart: published constants give −0.0558; corrected constants +0.38945, matching the simulation fit 0.4 ± 0.2 and the refit 0.385 ± 0.012">${chart(330, 790, [182, 228, 274, 316], 338, false, true)}</svg>
  <div class="eq"><span class="hl">+0.389</span>, not −0.056</div>
  <div class="note">a missing area factor explained the sign puzzle</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
