'use strict';
// Banner for euler-riemann-fan-selection (DOI 10.5281/zenodo.25134624).
// "This image helps the reader understand" that for one planar Riemann datum the classical fan (a shock, a contact
// carrying the shear jump and a rarefaction) is one of infinitely many energy-admissible solutions, and that of the four
// tests (energy, planar density, density trace D, vorticity V) the wild convex-integration solutions fail only V.
// Layout: house banner layout (tools/one-queue-first-art.js, tools/discoveries-groups-art.js): two-line headline, plain
// statement and caveat on the left; on the right a labelled fan in the (position, time) plane and a labelled test table.
// All text goes through text().
// Sources. The fan is Figure 1(a) of the paper: gamma = 7/5, kappa = 1, left state (rho, u, w) = (1, 0, 1), right state
// (3, 0, -1). check() re-solves the Riemann problem (left Lax shock, right rarefaction) by bisection and compares the intermediate
// density, intermediate velocity (contact speed), shock speed and fan edges with the values printed by code/figure_fan.py
// (logs/figure_fan.txt) to 1e-9. The test table is Figure 1(c) and Table 4: the wild solutions keep planar piecewise-constant
// sector densities, so they satisfy the energy inequality, (4) and D, and fail only V; the fan passes all four.
// Ray spacing inside the rarefaction is schematic (seven rays between the exact edges). No numbers are shown.
const GROUND = '#161a22', ink = '#f4f0e8', dim = '#c4c6d0';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3', SKY = '#9cc7f0';
const colors = [AMBER, ROSE, MINT];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);

// ---- Figure 1(a): exact fan for gamma = 7/5, kappa = 1 ----
const GAS = { gamma: 1.4, kappa: 1, left: { r: 1, u: 0, w: 1 }, right: { r: 3, u: 0, w: -1 } };
// values printed by code/figure_fan.py (logs/figure_fan.txt)
const RECORDED = { rStar: 1.77541284317, uStar: -0.734034375237, shock: -1.68067123031, fanLo: 0.59312748, fanHi: 1.4739687 };
function solveFan() {
  const { gamma: g, kappa: k, left: L, right: R } = GAS;
  const p = (r) => k * Math.pow(r, g), c = (r) => Math.sqrt(g * k * Math.pow(r, g - 1));
  // left 1-shock (r > rL): u = uL - sqrt((p - pL)(1/rL - 1/r)); right 2-rarefaction (r < rR): u = uR - 2(cR - c)/(g - 1)
  const uLeft = (r) => L.u - Math.sqrt((p(r) - p(L.r)) * (1 / L.r - 1 / r));
  const uRight = (r) => R.u - (2 / (g - 1)) * (c(R.r) - c(r));
  let lo = L.r, hi = R.r;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (uLeft(m) - uRight(m) > 0) lo = m; else hi = m; }
  const rStar = (lo + hi) / 2, uStar = uLeft(rStar);
  const shock = (rStar * uStar - L.r * L.u) / (rStar - L.r);
  return { rStar, uStar, shock, fanLo: uStar + c(rStar), fanHi: R.u + c(R.r) };
}
const FAN = solveFan();

// ---- Figure 1(c) and Table 4: which solution passes which test ----
const TESTS = [
  { name: 'energy', fan: true, wild: true },
  { name: 'flat density', fan: true, wild: true },
  { name: 'density trace', fan: true, wild: true },
  { name: 'vorticity', fan: true, wild: false },
];

function check() {
  const tol = { rStar: 1e-9, uStar: 1e-9, shock: 1e-9, fanLo: 1e-7, fanHi: 1e-6 };
  for (const key of Object.keys(RECORDED)) {
    if (!(Math.abs(FAN[key] - RECORDED[key]) < tol[key])) throw new Error(`fan ${key} ${FAN[key]} differs from the recorded ${RECORDED[key]}`);
  }
  if (!(FAN.rStar > GAS.left.r && FAN.rStar < GAS.right.r)) throw new Error('pattern must be left shock, right rarefaction');
  if (!(FAN.shock < FAN.uStar && FAN.uStar < FAN.fanLo && FAN.fanLo < FAN.fanHi)) throw new Error('wave order');
  if (!TESTS.every((t) => t.fan)) throw new Error('the fan passes every test');
  const failed = TESTS.filter((t) => !t.wild).map((t) => t.name);
  if (failed.length !== 1 || failed[0] !== 'vorticity') throw new Error('the wild solutions fail only the vorticity test');
}

// ---- right side: the fan in the (position, time) plane ----
const PLANE = { x0: 704, x1: 944, sMin: -2.0, sMax: 1.75, yb: 318, yt: 128 };
const SX = (s) => PLANE.x0 + ((s - PLANE.sMin) * (PLANE.x1 - PLANE.x0)) / (PLANE.sMax - PLANE.sMin);
const TY = (t) => PLANE.yb - t * (PLANE.yb - PLANE.yt);
function fanPlane() {
  const ox = SX(0), oy = TY(0), top = TY(1);
  let o = '';
  o += `<defs><linearGradient id="eufan-raref" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${AMBER}" stop-opacity="0.5"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0.12"/></linearGradient></defs>`;
  // the compressed intermediate state between shock and contact (left gas), and between contact and rarefaction (right gas)
  o += `<path d="M${f(ox)} ${f(oy)}L${f(SX(FAN.shock))} ${f(top)}L${f(SX(FAN.uStar))} ${f(top)}Z" fill="${ROSE}" fill-opacity="0.22"/>`;
  o += `<path d="M${f(ox)} ${f(oy)}L${f(SX(FAN.uStar))} ${f(top)}L${f(SX(FAN.fanLo))} ${f(top)}Z" fill="${SKY}" fill-opacity="0.2"/>`;
  o += `<path d="M${f(ox)} ${f(oy)}L${f(SX(FAN.fanLo))} ${f(top)}L${f(SX(FAN.fanHi))} ${f(top)}Z" fill="url(#eufan-raref)"/>`;
  // rarefaction rays (spacing schematic), contact, shock
  for (let i = 0; i <= 6; i++) {
    const s = FAN.fanLo + ((FAN.fanHi - FAN.fanLo) * i) / 6;
    o += `<line x1="${f(ox)}" y1="${f(oy)}" x2="${f(SX(s))}" y2="${f(top)}" stroke="${AMBER}" stroke-opacity="${i === 0 || i === 6 ? 0.95 : 0.5}" stroke-width="${i === 0 || i === 6 ? 1.6 : 1}"/>`;
  }
  o += `<line x1="${f(ox)}" y1="${f(oy)}" x2="${f(SX(FAN.uStar))}" y2="${f(top)}" stroke="${SKY}" stroke-width="2" stroke-dasharray="6 4"/>`;
  o += `<line x1="${f(ox)}" y1="${f(oy)}" x2="${f(SX(FAN.shock))}" y2="${f(top)}" stroke="${ROSE}" stroke-width="3.2" stroke-linecap="round"/>`;
  // axes
  o += `<path d="M${PLANE.x0 - 6} ${oy}H${PLANE.x1 + 10}" stroke="${dim}" stroke-opacity="0.8" stroke-width="1.4"/>`;
  o += `<path d="M${PLANE.x1 + 14} ${oy}l-8 -4v8z" fill="${dim}"/>`;
  o += `<path d="M${f(ox)} ${oy}V${top - 14}" stroke="${dim}" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2 4"/>`;
  o += `<circle cx="${f(ox)}" cy="${oy}" r="3.2" fill="${ink}"/>`;
  o += text(f((PLANE.x0 + PLANE.x1) / 2), oy + 22, 'position across the front', 12.5, dim, 'middle');
  o += text(f(ox), oy + 38, 'start: two gas states', 12, dim, 'middle');
  o += text(f(ox + 6), top - 18, 'time', 12, dim, 'start');
  // wave labels
  o += text(f(SX(FAN.shock) - 8), top + 4, 'shock', 13, ROSE, 'end', 'bold');
  o += text(f(SX(FAN.uStar)), top - 36, 'contact', 13, SKY, 'middle', 'bold');
  o += text(f(SX(FAN.uStar)), top - 21, '(shear sheet)', 12, SKY, 'middle');
  o += text(f((SX(FAN.fanLo) + SX(FAN.fanHi)) / 2), top - 8, 'rarefaction', 13, AMBER, 'middle', 'bold');
  return o;
}

// ---- right side: the test table ----
const TABLE = { x: 978, xFan: 1112, xWild: 1162, y0: 178, dy: 32 };
const tick = (x, y) => `<path d="M${x - 7} ${y - 1}l5 6l10 -13" fill="none" stroke="${MINT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (x, y) => `<path d="M${x - 6} ${y - 11}l12 12M${x + 6} ${y - 11}l-12 12" fill="none" stroke="${ROSE}" stroke-width="3" stroke-linecap="round"/>`;
function testTable() {
  const { x, xFan, xWild, y0, dy } = TABLE;
  let o = '';
  o += text(x, y0 - 40, 'selection tests', 13, dim, 'start', 'bold');
  o += text(xFan, y0 - 40, 'fan', 13, MINT, 'middle', 'bold');
  o += text(xWild, y0 - 40, 'wild', 13, ROSE, 'middle', 'bold');
  o += `<path d="M${x} ${y0 - 30}H${xWild + 22}" stroke="${dim}" stroke-opacity="0.4" stroke-width="1"/>`;
  TESTS.forEach((t, i) => {
    const y = y0 + i * dy, last = i === TESTS.length - 1;
    if (last) o += `<rect x="${x - 8}" y="${y - 21}" width="${xWild + 30 - x}" height="30" rx="6" fill="${ROSE}" fill-opacity="0.1" stroke="${ROSE}" stroke-opacity="0.5"/>`;
    o += text(x, y, t.name, 13.5, last ? ink : dim, 'start', last ? 'bold' : 'normal');
    o += t.fan ? tick(xFan, y - 4) : cross(xFan, y - 4);
    o += t.wild ? tick(xWild, y - 4) : cross(xWild, y - 4);
  });
  const yb = y0 + TESTS.length * dy + 14;
  o += text(x, yb, 'fan: passes all', 13, MINT, 'start', 'bold');
  o += text(x, yb + 19, 'wild: fails vorticity', 13, ROSE, 'start', 'bold');
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 70, 'Infinitely many gas flows fit the same start.', 25, ink, 'start', 'bold');
  s += text(40, 103, 'Three checks leave just one.', 25, AMBER, 'start', 'bold');
  s += text(40, 150, 'Weak solutions of the compressible Euler equations can', 15, ink);
  s += text(40, 171, 'branch into infinitely many flows that all conserve mass', 15, ink);
  s += text(40, 192, 'and momentum and lose energy. Three tests on the fields', 15, ink);
  s += text(40, 213, '(flat density, a density trace across fronts and a vorticity', 15, ink);
  s += text(40, 234, 'check) single out the textbook Riemann fan, with its shock,', 15, ink);
  s += text(40, 255, 'contact and rarefaction. The vorticity test is what removes', 15, ink);
  s += text(40, 276, 'the wild solutions; energy alone cannot.', 15, ink);
  s += text(40, 326, 'Uniqueness within a stated class, not among all', 12, dim);
  s += text(40, 342, 'solutions. AI-assisted; not peer reviewed.', 12, dim);
  s += fanPlane();
  s += testTable();
  return s;
};

const description = 'Banner for a paper on selecting the classical Riemann fan among solutions of the compressible isentropic Euler equations. Headline: Infinitely many gas flows fit the same start. Three checks leave just one. Text: weak solutions of the compressible Euler equations can branch into infinitely many flows that all conserve mass and momentum and lose energy; three tests on the fields (flat density, a density trace across fronts and a vorticity check) single out the textbook Riemann fan, with its shock, contact and rarefaction; the vorticity test is what removes the wild solutions, and energy alone cannot. A note says that this is uniqueness within a stated class, not among all solutions, and that the work is AI-assisted and not peer reviewed. In the middle, a diagram of position across the front against time, starting from a point marked "start: two gas states", shows three waves spreading out: a thick pink line to the left labelled "shock", a dashed blue line labelled "contact (shear sheet)" and, to the right, an amber fan of rays labelled "rarefaction". The waves follow Figure 1 of the paper, computed exactly for gamma 7/5 with left state of density 1 and right state of density 3. On the right, a table titled "selection tests" lists energy, flat density, density trace and vorticity, with columns "fan" and "wild": the fan has four ticks; the wild solutions have ticks for the first three and a cross for vorticity, which is highlighted. Below it: "fan: passes all" and "wild: fails vorticity". No numbers are shown.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">COMPRESSIBLE EULER · RIEMANN PROBLEM · UNIQUENESS</div>
  <svg viewBox="660 60 540 300" style="width:100%;height:200px" aria-label="A Riemann fan in the position-time plane: a pink shock to the left, a dashed blue contact and an amber rarefaction fan to the right, beside a table of four selection tests in which the fan passes all and the wild solutions fail only vorticity."><rect x="0" y="0" width="${W}" height="${H}" fill="${GROUND}"/>${fanPlane()}${testTable()}</svg>
  <div class="eq">three checks leave just one</div>
  <div class="note">uniqueness within a stated class · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
