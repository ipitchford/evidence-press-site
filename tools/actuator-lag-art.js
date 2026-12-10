'use strict';
// Banner for price-of-actuator-lag-collision-avoidance (DOI 10.5281/zenodo.25053154).
// "This image helps the reader understand" why raising the limit of a last-moment push is a poor cure for a slow actuator: the push is
// confined to a thin layer at the wall and the force that arrives comes too late, while a ramp spreads the braking over the range.
// Sources: equations (2.1) and (2.2), Section 3.5 (ramp), Section 9 and Table 4 (range 1, kappa 0.05, T1 0.1, T2 0.01, speed 3; the
// limit 425 that just suffices with one stage makes contact with both; a ramp limit of 15.5 just suffices with both). The command and
// the delivered force are computed from the equations; past the wall line the mathematical continuation of (2.2) is drawn.
// The ramp is drawn on its own, taller scale, and the banner says so.
// Reference: finite-sample affine diversification (contrasting regions carry the explanation), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7b5', MINT = '#9fe0c3';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

const P = { l: 1, kappa: 0.05, T1: 0.1, T2: 0.01, V: 3, B: 425 };
const khatib = (B) => (d) => d > P.l ? 0 : d <= 0 ? B : Math.min(B, P.kappa * (1 / d ** 3 - 1 / (P.l * d * d)));
const ramp = (B) => (d) => d > P.l ? 0 : d <= 0 ? B : B * (1 - d / P.l);
// Fourth-order Runge-Kutta for (2.1) until the body turns; T2 = 0 means one stage.
function encounter(q, T2) {
  const f = ([d, u, z, a]) => { const acc = T2 ? a : z; return [-u, -acc, (q(d) - z) / P.T1, T2 ? (z - a) / T2 : 0]; };
  const h = 1e-5; let y = [P.l, P.V, 0, 0], hit = null; const path = [];
  for (let i = 0; i < 400000 && y[1] > 0; i++) {
    if (i % 20 === 0) path.push([y[0], T2 ? y[3] : y[2]]);
    const s = (k, c) => y.map((v, j) => v + c * k[j]);
    const a = f(y), b = f(s(a, h / 2)), c = f(s(b, h / 2)), e = f(s(c, h));
    y = y.map((v, j) => v + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + e[j]));
    if (hit === null && y[0] <= 0) hit = y[1];
  }
  path.push([y[0], T2 ? y[3] : y[2]]);
  return { gap: y[0], hit, path };
}
let cached;
function check() {
  if (cached) return cached;
  if (encounter(khatib(430), 0).hit !== null || encounter(khatib(420), 0).hit === null) throw new Error('one-stage limit is not 425');
  if (encounter(ramp(15.6), P.T2).hit !== null || encounter(ramp(15.4), P.T2).hit === null) throw new Error('ramp limit is not 15.5');
  const late = encounter(khatib(P.B), P.T2);
  if (!(late.hit > 0)) throw new Error('both stages must make contact at 425');
  return (cached = late);
}

const FLOOR = 322, X0 = 424, WALL = 918;
function scene(labels = true) {
  const late = check(), X = (d) => WALL - d / P.l * (WALL - X0), H = 262 / P.B, n = (v) => v.toFixed(1);
  let o = '';
  // Wall.
  o += `<rect x="${WALL}" y="34" width="${1168 - WALL}" height="${FLOOR - 34}" fill="${ink}" fill-opacity="0.09"/>`;
  for (let k = 0; k < 11; k++) { const y = 60 + k * 26; o += `<path d="M1154 ${y}L1168 ${y - 14}" stroke="${ink}" stroke-opacity="0.45" stroke-width="1.6"/>`; }
  // Ramp, on its own scale.
  o += `<path d="M${X0} ${FLOOR}L${WALL} 178V${FLOOR}Z" fill="${MINT}" fill-opacity="0.24"/><path d="M${X0} ${FLOOR}L${WALL} 178" stroke="${MINT}" stroke-width="3" fill="none"/>`;
  // Clipped force, computed.
  const q = khatib(P.B); let d = `M${X0} ${FLOOR}`;
  for (let i = 1; i <= 600; i++) { const g = P.l * (1 - i / 600); d += `L${n(X(g))} ${n(FLOOR - q(g) * H)}`; }
  o += `<path d="${d}V${FLOOR}Z" fill="${AMBER}" fill-opacity="0.5"/><path d="${d}" stroke="${AMBER}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
  // Delivered force, computed, up to the turn.
  let r = ''; late.path.forEach(([g, a]) => { if (g < 0.3) r += `${r ? 'L' : 'M'}${n(X(g))} ${n(FLOOR - a * H)}`; });
  const end = late.path.at(-1);
  o += `<path d="${r}V${FLOOR}H${n(X(0.3))}Z" fill="${ROSE}" fill-opacity="0.45"/>`;
  // Wall line and floor.
  o += `<path d="M${WALL} 34V${FLOOR}" stroke="${ink}" stroke-width="4"/><path d="M${X0 - 30} ${FLOOR}H1168" stroke="${ink}" stroke-opacity="0.7" stroke-width="1.6"/>`;
  o += `<path d="${r}" stroke="${ROSE}" stroke-width="4.5" fill="none" stroke-linejoin="round"/><circle cx="${n(X(end[0]))}" cy="${n(FLOOR - end[1] * H)}" r="6" fill="${ROSE}"/>`;
  // Body.
  for (const [y, w] of [[188, 34], [204, 46], [220, 34]]) o += `<path class="og-hide" d="M${X0 + 6 - w} ${y}h${w - 8}" stroke="${ink}" stroke-opacity="0.5" stroke-width="3" stroke-linecap="round"/>`;
  o += `<circle class="og-hide" cx="${X0 + 28}" cy="204" r="24" fill="${ink}"/><path class="og-hide" d="M${X0 + 64} 204h62m-12 -8l12 8l-12 8" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (labels) {
    o += text(WALL - 44, 76, 'last-moment push', 19, AMBER, 'end', 'bold') + text(WALL - 44, 98, 'a thin spike at the wall', 14, dim, 'end');
    o += text(728, 290, 'early braking', 19, MINT, 'middle', 'bold');
    o += text(WALL + 28, 238, 'the push that', 17, ROSE, 'start', 'bold') + text(WALL + 28, 259, 'arrives is late', 17, ROSE, 'start', 'bold');
    o += text(X0, 350, 'the push begins here', 13, dim) + text(WALL, 350, 'wall', 13, dim, 'middle');
  }
  return { svg: o, end: [X(end[0]), FLOOR - end[1] * H], late };
}

const draw = () => {
  let s = text(40, 82, 'Brake earlier,', 34, ink, 'start', 'bold') + text(40, 122, 'not just harder', 34, ink, 'start', 'bold');
  ['A slow actuator delays the push that', 'keeps a robot off a wall. Raising the', 'force limit adds push only in a thin', 'layer at the wall, where it comes too', 'late. A ramp spreads it over the range.'].forEach((l, i) => { s += text(40, 166 + i * 23, l, 17); });
  s += text(40, 320, 'Computed for one illustrative approach.', 13, dim) + text(40, 338, 'The ramp is drawn on a taller scale.', 13, dim);
  return s + scene().svg;
};

const description = 'Banner for a paper on actuator lag in repulsive collision avoidance. Headline: Brake earlier, not just harder. A round body moves from the left towards a wall on the right. Hard against the wall stands a thin amber spike labelled "last-moment push": the classical repulsive force, clipped at its limit. A long green wedge labelled "early braking" rises gently across the whole range: the ramp command. A rose curve labelled "the push that arrives is late" shows the force actually delivered after the actuator delay; it is still growing when the body reaches the wall and continues past the wall line. The spike and the delivered force are computed for one illustrative approach; the ramp is drawn on its own, taller scale.';

const thumbnailHero = () => `<div class="eq-label">ROBOT SAFETY · ACTUATOR LAG</div>
  <svg viewBox="370 24 810 310" style="width:100%;height:230px" aria-label="A body approaches a wall. A thin spike of force stands at the wall, a long gentle wedge of force covers the whole range, and a rose curve shows the delayed force continuing past the wall.">${scene(false).svg}</svg>
  <div class="eq">earlier beats harder</div>
  <div class="note">one head-on approach · no device modelled</div>`;

module.exports = { draw, colors, description, thumbnailHero, check, scene };
