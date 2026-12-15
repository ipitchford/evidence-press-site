'use strict';
// Banner for sharp-schwarz-constant-source-free-fields.
// "This image helps the reader understand" that in a ball with no magnets or currents one field changes as fast at the
// centre as its peak strength allows: it is zero at the centre and equally strong at every point of the surface, and at
// each distance from the zero it sets the limit for every other field (proved up to nine tenths of the radius).
// Layout: house layout of the banners since late September (tools/discoveries-groups-art.js): headline, plain statement
// and caveat in the left column; on the right a labelled slice of the field and the labelled growth profile.
// Sources. The slice follows Figure 1(a) of the paper and the curve Figure 2, both computed here from the first 60 stored
// coefficients of code/b.txt (the number used by code/figures.py). check() verifies unit strength on the whole sphere, the
// printed constant, the six printed values of the profile (Section 7), and that the profile stays below the linear bound.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', SKY = '#9cc9ee';
const colors = [AMBER, SKY, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const B = [
  1.3576192518141772,-0.5187878494173535,0.23619601630807077,-0.11028814139529244,0.051895474649501165,-0.024496759420798132,
  0.011581446116036842,-0.005480082811364979,0.0025943677183971137,-0.0012286126366822534,0.0005819565058493461,-0.0002756953646330475,
  0.00013062112353879945,-6.189138255543852e-05,2.932725538638382e-05,-1.3897326285401298e-05,6.585753320624352e-06,-3.1209796538650096e-06,
  1.4790585710862937e-06,-7.009499482700073e-07,3.321960716658738e-07,-1.5743698811956002e-07,7.461446327025974e-08,-3.5362468308536906e-08,
  1.675964818261095e-08,-7.943091550656428e-09,3.764577401679621e-09,-1.7842043598520419e-09,8.456184000145676e-10,-4.007795145377341e-10,
  1.8994930113014684e-10,-9.002659781621772e-11,4.266824783415013e-11,-2.0222717282486642e-11,9.584619019449034e-12,-4.54266558468013e-12,
  2.1530156243713657e-12,-1.0204319376250313e-12,4.836389856502242e-13,-2.2922338178868097e-13,1.0864177361879741e-13,-5.1491443092130013e-14,
  2.4404703522246762e-14,-1.1566773712337269e-14,5.482152984295842e-15,-2.5983057260163717e-15,1.2314861177989017e-15,-5.836721149403548e-16,
  2.7663588169031213e-16,-1.3111373939664996e-16,6.214239876012278e-17,-2.945289095580255e-17,1.3959438274942323e-17,-6.616191162150307e-18,
  3.1357990801377763e-18,-1.4862384294402663e-18,7.044153535807639e-19,-3.3386370080380985e-19,1.5823758670009513e-19,-7.499808113278504e-20,
];
const CSTAR = 1.3576192518141772;
const TABLE = [[0.1, 0.13525], [0.3, 0.39383], [0.5, 0.62057], [0.7, 0.80470], [0.8, 0.88009], [0.9, 0.94493]];
const f = (v) => v.toFixed(1);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// ---- the extremal field F = sum b_i g_{2i}, g_l = grad(|x|^l P_l)/l, in the half-plane (distance from axis, height) ----
function field(X, Z) {
  const r = Math.hypot(X, Z) + 1e-12, c = Z / r, s = X / r;
  const P = [1, c];
  for (let l = 1; l < 2 * B.length; l++) P.push(((2 * l + 1) * c * P[l] - l * P[l - 1]) / (l + 1));
  let fr = 0, ft = 0, rp = r;                                  // rp = r^(l-1) for l = 2i
  B.forEach((b, k) => {
    const l = 2 * (k + 1);
    fr += b * rp * P[l];
    if (Math.abs(s) > 1e-9) ft -= (b * rp * (P[l - 1] - c * P[l])) / s;
    rp *= r * r;
  });
  return [fr * s + ft * c, fr * c - ft * s];
}
const strength = (X, Z) => Math.hypot(...field(X, Z));
const phi = (r) => B.reduce((a, b, i) => a + b * r ** (2 * i + 1), 0);

function check() {
  if (B.length !== 60 || Math.abs(B[0] - CSTAR) > 1e-15) throw new Error('coefficients');
  for (let k = 0; k <= 180; k++) {
    const t = (k * Math.PI) / 180, m = strength(Math.sin(t), Math.cos(t));
    if (Math.abs(m - 1) > 1e-7) throw new Error('strength on the sphere is not 1: ' + m);
  }
  if (strength(0, 0) > 1e-9) throw new Error('the field must vanish at the centre');
  for (const [r, v] of TABLE) {
    if (Math.abs(phi(r) - v) > 5.1e-6) throw new Error(`profile at ${r}: ${phi(r)} vs printed ${v}`);
    if (Math.abs(field(0, r)[1] - phi(r)) > 1e-9) throw new Error('profile is not the field on the axis');
  }
  for (let r = 0.01; r <= 1; r += 0.01) if (!(phi(r) < CSTAR * r)) throw new Error('profile above the linear bound');
}

// ---- slice ----
const S = { cx: 640, cy: 206, R: 112 };
const LEVELS = [0.2, 0.4, 0.6, 0.8];
const FILL = ['#241d33', '#33334f', '#44527a', '#5c7aa6', '#7ba5d2'];
// radius at which the strength first reaches a level, along the direction at angle t from the axis
function reach(t, level) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (strength(m * Math.sin(t), m * Math.cos(t)) < level) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
function slice(id, withArrows = true) {
  const { cx, cy, R } = S;
  let o = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${FILL[4]}"/>`;
  for (let k = LEVELS.length - 1; k >= 0; k--) {
    const p = [];
    for (let a = 0; a < 360; a += 6) {
      const t = (a * Math.PI) / 180, q = reach(Math.acos(Math.cos(t)), LEVELS[k]);
      p.push(`${f(cx + R * q * Math.sin(t))},${f(cy - R * q * Math.cos(t))}`);
    }
    o += `<polygon points="${p.join(' ')}" fill="${FILL[k]}"/>`;
  }
  if (withArrows) {
    const n = 9, L = 17;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = -0.88 + (1.76 * i) / (n - 1), z = -0.88 + (1.76 * j) / (n - 1), m = Math.hypot(x, z);
      if (m > 0.9 || m < 0.1) continue;
      const [a, b] = field(Math.abs(x), z), u = x < 0 ? -a : a, s = Math.hypot(u, b), l = L * s;
      const ux = u / s, uy = -b / s, px = cx + R * x, py = cy - R * z, tx = px + (ux * l) / 2, ty = py + (uy * l) / 2, h = 2 + 3 * s;
      o += `<line x1="${f(px - (ux * l) / 2)}" y1="${f(py - (uy * l) / 2)}" x2="${f(tx)}" y2="${f(ty)}" stroke="${ink}" stroke-width="1.5"/>`;
      o += `<path d="M${f(tx + ux * h)} ${f(ty + uy * h)}L${f(tx - uy * h * 0.7)} ${f(ty + ux * h * 0.7)}L${f(tx + uy * h * 0.7)} ${f(ty - ux * h * 0.7)}Z" fill="${ink}"/>`;
    }
  }
  o += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${AMBER}" stroke-width="3.4"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="4.6" fill="${GROUND}" stroke="${ROSE}" stroke-width="2.4"/>`;
  return o;
}

// ---- profile ----
const C = { x0: 872, x1: 1140, y0: 94, y1: 310, top: 1.06 };
const X = (r) => C.x0 + (C.x1 - C.x0) * r, Y = (v) => C.y1 - ((C.y1 - C.y0) * v) / C.top;
const path = (a, b, g) => { const p = []; for (let i = 0; i <= 60; i++) { const r = a + ((b - a) * i) / 60; p.push(`${f(X(r))},${f(Y(g(r)))}`); } return p.join(' '); };
function curves(w = 1) {
  let o = `<polygon points="${f(X(0))},${f(Y(0))} ${path(0, 0.9, phi)} ${f(X(0.9))},${f(Y(0))}" fill="${SKY}" fill-opacity="0.16"/>`;
  o += `<polyline points="${f(X(0))},${f(Y(0))} ${f(X(1 / CSTAR))},${f(Y(1))}" fill="none" stroke="${AMBER}" stroke-width="${1.8 * w}" stroke-dasharray="6 4"/>`;
  o += `<polyline points="${path(0, 0.9, phi)}" fill="none" stroke="${SKY}" stroke-width="${3 * w}"/>`;
  o += `<polyline points="${path(0.9, 1, phi)}" fill="none" stroke="${SKY}" stroke-width="${2.2 * w}" stroke-dasharray="2 3"/>`;
  return o;
}

function diagram() {
  const { cx, cy, R } = S;
  let o = text(cx, 40, 'The extremal field, cut through its axis', 13, ink, 'middle', 'bold');
  o += slice('b');
  // labels of the slice
  o += text(cx, 66, 'equal strength all over the surface', 12.5, AMBER, 'middle', 'bold');
  o += `<line x1="${cx}" y1="71" x2="${cx}" y2="${cy - R - 3}" stroke="${AMBER}" stroke-width="1.2"/>`;
  o += `<path d="M${cx + 2} ${cy + 6}L${cx + 34} ${cy + R + 20}" stroke="${ROSE}" stroke-width="1.2"/>`;
  o += text(cx, cy + R + 34, 'zero at the centre', 12.5, ROSE, 'middle', 'bold');
  o += text(cx, cy + R + 54, 'arrows: direction; lighter blue: stronger', 12, dim, 'middle');
  // axes of the profile
  const xm = (C.x0 + C.x1) / 2;
  o += text(xm, 40, 'How strong can a field be near a zero?', 13, ink, 'middle', 'bold');
  o += curves();
  o += `<path d="M${C.x0} ${C.y0 - 8}V${C.y1}H${C.x1 + 8}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.4"/>`;
  for (const [r, s] of [[0, '0'], [0.5, '0.5'], [0.9, '0.9'], [1, '1']]) {
    o += `<line x1="${f(X(r))}" y1="${C.y1}" x2="${f(X(r))}" y2="${C.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(X(r)), C.y1 + 19, s, 12, dim, 'middle');
  }
  for (const [v, s] of [[0.5, 'half'], [1, 'peak']]) {
    o += `<line x1="${C.x0 - 5}" y1="${f(Y(v))}" x2="${C.x0}" y2="${f(Y(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(C.x0 - 9, f(Y(v) + 4), s, 12, dim, 'end');
  }
  o += `<line x1="${C.x0}" y1="${f(Y(1))}" x2="${C.x1}" y2="${f(Y(1))}" stroke="${dim}" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="2 4"/>`;
  o += text(xm, C.y1 + 38, 'distance from the zero (ball radius = 1)', 12, dim, 'middle');
  // labels of the curves
  o += text(X(0.04), 76, '1.3576… × distance: never exceeded', 12.5, AMBER, 'start', 'bold');
  o += `<line x1="${f(X(0.3))}" y1="81" x2="${f(X(0.56))}" y2="${f(Y(0.56 * CSTAR) - 3)}" stroke="${AMBER}" stroke-width="1.1"/>`;
  o += text(X(0.46), Y(0.36), 'limit on the field', 12.5, SKY, 'start', 'bold');
  o += text(X(0.46), Y(0.36) + 16, '(exact up to 0.9)', 12, SKY, 'start');
  o += `<line x1="${f(X(0.56))}" y1="${f(Y(0.36) - 13)}" x2="${f(X(0.5))}" y2="${f(Y(phi(0.5)) + 4)}" stroke="${SKY}" stroke-width="1.1"/>`;
  return o;
}

// every label inside the image, and the two panels and the left column kept apart (generous Arial widths)
function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 480 ? [8, 505] : t.x < 800 ? [486, 806] : [806, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Zero at the centre,', 32, ink, 'start', 'bold');
  s += text(40, 108, 'full strength at the edge', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Take a ball with no magnets or currents inside.', 15, ink);
  s += text(40, 173, 'A magnetic field there cannot change arbitrarily', 15, ink);
  s += text(40, 194, 'fast. One field, drawn here, changes at the centre', 15, ink);
  s += text(40, 215, 'as fast as the peak strength allows: 1.3576… times', 15, ink);
  s += text(40, 236, 'the peak divided by the radius. Its strength is the', 15, ink);
  s += text(40, 257, 'same at every point of the surface.', 15, ink);
  s += text(40, 316, 'Computer-assisted proof. Not peer reviewed.', 12, dim);
  s += text(40, 332, 'Idealised ball with no sources inside.', 12, dim);
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on how fast a magnetic field can vary where there are no magnets or currents. Headline: Zero at the centre, full strength at the edge. Text: take a ball with no magnets or currents inside; a magnetic field there cannot change arbitrarily fast; one field, drawn here, changes at the centre as fast as the peak strength allows, 1.3576… times the peak divided by the radius, and its strength is the same at every point of the surface. A note says: computer-assisted proof, not peer reviewed, idealised ball with no sources inside. In the middle, a disc titled "The extremal field, cut through its axis" follows Figure 1(a) of the paper: arrows point outwards along the vertical axis and inwards at the equator, the blue shading grows lighter outwards, the amber rim is labelled "equal strength all over the surface", and a pink ring at the middle is labelled "zero at the centre". On the right, a chart titled "How strong can a field be near a zero?" follows Figure 2: against the distance from the zero, from 0 to the ball radius, a blue curve labelled "limit on the field (exact up to 0.9)" rises to the peak and is dotted beyond 0.9; above it a dashed amber line is labelled "1.3576… × distance: never exceeded".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SCHWARZ LEMMA · MAGNETIC FIELDS · COMPUTER-ASSISTED PROOF</div>
  <svg viewBox="500 70 660 284" style="width:100%;height:200px" aria-label="Left, a disc with arrows that point outwards along the vertical axis and inwards at the equator, with a ring at the centre and a bright rim. Right, a rising blue curve below a dashed amber line."><rect x="500" y="70" width="660" height="284" fill="${GROUND}"/>${slice('t')}<path d="M${C.x0} ${C.y0 - 8}V${C.y1}H${C.x1 + 8}" fill="none" stroke="${dim}" stroke-width="2"/>${curves(1.5)}</svg>
  <div class="eq">zero at the centre, full strength at the edge</div>
  <div class="note">sharp constant 1.3576… · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
