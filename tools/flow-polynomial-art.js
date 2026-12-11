'use strict';
// Banner for negative-flow-polynomials-above-six (DOI 10.5281/zenodo.25091140).
// "This image helps the reader understand" that a flow polynomial, though positive at every whole number from six up
// (Seymour), can dip just below zero between two real roots and rise again, and that the paper's graphs are built from
// rounds that each add a two-vertex rung (Figure 1).
// Source of the curve: the exact degree-17 flow polynomial of the generalised Petersen graph G(16,6), coefficients copied
// from evidence/petersen_16_6.txt (Theorem 6, Figure 2), evaluated for q in [3.98, 4.28] and drawn as Phi/1000 on a linear
// scale, as in Figure 2. check() asserts the recorded signs (+ at 4, 4.3 and 10583/2500; - at 4.1, 40253/10000 and
// 42331/10000) and exactly two sign changes on the plotted range, inside (4.0252, 4.0253) and (4.2331, 4.2332).
// The witness above six is NOT drawn: none is known; the curve stands for the phenomenon. The faint honeycomb (every vertex
// of degree three) and the highlighted rung are schematic.
// Reference: 48-vertex cubic counterexample (exact graph detail balanced by one readable relationship), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// q^0 .. q^17, from evidence/petersen_16_6.txt.
const COEF = [-467261664, 2102620856, -4444083942, 5963040905, -5744219492, 4231960800, -2469503756, 1163808872, -447347808,
  140697622, -36125038, 7513832, -1248368, 161956, -15824, 1096, -48, 1];
// Exact sign by rational arithmetic (BigInt): q = a/b.
function signAt(a, b) {
  let num = 0n; const A = BigInt(a), B = BigInt(b);
  for (let k = COEF.length - 1; k >= 0; k--) num = num * A + BigInt(COEF[k]) * B ** BigInt(COEF.length - 1 - k);
  return num > 0n ? 1 : num < 0n ? -1 : 0;
}
// Float value for drawing: shifted Horner in t = q - 4 avoids cancellation (coefficients re-expanded exactly with BigInt).
const SHIFT = (() => {
  const c = COEF.map(BigInt), n = c.length; // Taylor shift by 4
  for (let i = 0; i < n; i++) for (let j = n - 2; j >= i; j--) c[j] += 4n * c[j + 1];
  return c.map(Number);
})();
const phi = (q) => { const t = q - 4; let v = 0; for (let k = SHIFT.length - 1; k >= 0; k--) v = v * t + SHIFT[k]; return v; };
const Q0 = 3.98, Q1 = 4.28, STEPS = 300;
function check() {
  const want = [[4, 1, 1], [43, 10, 1], [10583, 2500, 1], [41, 10, -1], [40253, 10000, -1], [42331, 10000, -1], [10063, 2500, 1]];
  for (const [a, b, s] of want) if (signAt(a, b) !== s) throw new Error(`sign at ${a}/${b}`);
  if (Math.abs(phi(4) - 480) > 1e-6 || Math.abs(phi(4.1) + 997.8) > 0.1) throw new Error('float evaluation');
  let changes = 0;
  for (let i = 1; i <= STEPS; i++) {
    const q0 = Q0 + (i - 1) * (Q1 - Q0) / STEPS, q1 = Q0 + i * (Q1 - Q0) / STEPS;
    if (Math.sign(phi(q0)) !== Math.sign(phi(q1))) {
      changes++;
      if (!((q1 > 4.0252 && q0 < 4.0253) || (q1 > 4.2331 && q0 < 4.2332))) throw new Error('root location');
    }
  }
  if (changes !== 2) throw new Error('exactly two sign changes');
}
const root = (lo, hi) => { for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (Math.sign(phi(m)) === Math.sign(phi(lo))) lo = m; else hi = m; } return (lo + hi) / 2; };

// Faint honeycomb: every interior vertex meets three edges (a cubic lattice).
function honeycomb(x0, x1, y0, y1, a, opacity) {
  const h = a * Math.sqrt(3) / 2; let d = '';
  for (let row = -1; y0 + row * 1.5 * a < y1 + a; row++) {
    const y = y0 + row * 1.5 * a, off = (row & 1) ? h : 0;
    for (let x = x0 - 2 * h + off; x < x1 + h; x += 2 * h) {
      // three edges from the top vertex of each hexagon cell: up, down-left, down-right
      const vx = x, vy = y;
      d += `M${vx.toFixed(1)} ${vy.toFixed(1)}v${(-a).toFixed(1)}`;
      d += `M${vx.toFixed(1)} ${vy.toFixed(1)}l${(-h).toFixed(1)} ${(a / 2).toFixed(1)}`;
      d += `M${vx.toFixed(1)} ${vy.toFixed(1)}l${h.toFixed(1)} ${(a / 2).toFixed(1)}`;
    }
  }
  return `<clipPath id="nf-clip"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath>` +
    `<path clip-path="url(#nf-clip)" d="${d}" stroke="${dim}" stroke-opacity="${opacity}" stroke-width="1.1" fill="none"/>`;
}

// The two-vertex rung of Figure 1: x and y below, new vertices r and s joined, hub and socket stubs above.
function rung(cx, cy, s = 1, labels = true) {
  const r = [cx - 34 * s, cy - 30 * s], q = [cx + 34 * s, cy - 30 * s], x = [cx - 48 * s, cy + 20 * s], y = [cx + 48 * s, cy + 20 * s];
  const L = (p, u, col, w) => `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${u[0].toFixed(1)} ${u[1].toFixed(1)}" stroke="${col}" stroke-width="${(w * s).toFixed(1)}" stroke-linecap="round"/>`;
  let o = L(x, r, MINT, 2.6) + L(y, q, MINT, 2.6) + L(r, q, MINT, 3.2);
  o += L(x, [x[0] - 22 * s, x[1] + 16 * s], dim, 1.4) + L(x, [x[0] + 6 * s, x[1] + 26 * s], dim, 1.4) + L(y, [y[0] + 22 * s, y[1] + 16 * s], dim, 1.4);
  o += L(r, [r[0], r[1] - 30 * s], MINT, 1.8) + L(q, [q[0], q[1] - 30 * s], MINT, 1.8);
  o += `<path d="M${(r[0] - 4 * s).toFixed(1)} ${(r[1] - 26 * s).toFixed(1)}l${(4 * s).toFixed(1)} ${(-8 * s).toFixed(1)}l${(4 * s).toFixed(1)} ${(8 * s).toFixed(1)}z" fill="${MINT}"/>`;
  o += `<path d="M${(q[0] - 4 * s).toFixed(1)} ${(q[1] - 26 * s).toFixed(1)}l${(4 * s).toFixed(1)} ${(-8 * s).toFixed(1)}l${(4 * s).toFixed(1)} ${(8 * s).toFixed(1)}z" fill="${MINT}"/>`;
  for (const p of [x, y]) o += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(4.5 * s).toFixed(1)}" fill="${dim}"/>`;
  for (const p of [r, q]) o += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(6 * s).toFixed(1)}" fill="${MINT}" stroke="#1a1420" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
  if (labels) o += text(cx, cy + 58 * s, 'one round adds a rung', 13, MINT, 'middle', 'bold');
  return o;
}

// The curve panel. Zero line at y = yz; px per unit of Phi/1000 = k.
function curve(x0, x1, yz, k, s = 1, labels = true) {
  const X = (q) => x0 + (q - Q0) / (Q1 - Q0) * (x1 - x0), Y = (q) => yz - phi(q) / 1000 * k;
  const pts = []; for (let i = 0; i <= STEPS; i++) { const q = Q0 + i * (Q1 - Q0) / STEPS; pts.push([X(q), Y(q), q]); }
  const r1 = root(4.0252, 4.0253), r2 = root(4.2331, 4.2332);
  const neg = pts.filter((p) => p[2] > r1 && p[2] < r2);
  let o = `<path d="M${X(r1).toFixed(1)} ${yz}${neg.map((p) => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')}L${X(r2).toFixed(1)} ${yz}Z" fill="${ROSE}" fill-opacity="0.22"/>`;
  o += `<path d="M${(x0 - 10).toFixed(1)} ${yz}H${(x1 + 18).toFixed(1)}" stroke="${ink}" stroke-opacity="0.75" stroke-width="${(1.6 * s).toFixed(1)}"/>`;
  o += `<path d="M${(x1 + 18).toFixed(1)} ${(yz - 5 * s).toFixed(1)}l${(9 * s).toFixed(1)} ${(5 * s).toFixed(1)}l${(-9 * s).toFixed(1)} ${(5 * s).toFixed(1)}z" fill="${ink}" fill-opacity="0.75"/>`;
  o += `<path d="${pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')}" fill="none" stroke="${AMBER}" stroke-width="${(3.2 * s).toFixed(1)}" stroke-linecap="round"/>`;
  for (const r of [r1, r2]) o += `<circle cx="${X(r).toFixed(1)}" cy="${yz}" r="${(5.5 * s).toFixed(1)}" fill="${AMBER}" stroke="#1a1420" stroke-width="${(1.5 * s).toFixed(1)}"/>`;
  if (labels) {
    const qm = 4.14;
    o += text(X(qm), (yz + Y(qm)) / 2 + 6, 'negative', 15, ROSE, 'middle', 'bold');
    o += text(x1 + 34, yz + 5, 'q', 17, ink, 'start', 'bold');
    o += text(x0 - 14, yz - 10, 'zero', 13, dim, 'end');
    o += text(X(r1) - 6, yz - 14, 'root', 12.5, AMBER, 'end');
    o += text(X(r2) + 8, yz - 14, 'root', 12.5, AMBER, 'start');
  }
  return o;
}

const draw = () => {
  check();
  let s = honeycomb(560, 1200, 0, 400, 30, 0.16);
  s += text(40, 72, 'Negative flow', 32, ink, 'start', 'bold');
  s += text(40, 108, 'polynomials above six', 32, ink, 'start', 'bold');
  s += text(40, 152, 'The flow polynomial of a network is positive', 15, ink);
  s += text(40, 173, 'at every whole number from six up. Between', 15, ink);
  s += text(40, 194, 'whole numbers it can still dip below zero:', 15, ink);
  s += text(40, 215, 'some network is negative just above six, so', 15, ink);
  s += text(40, 236, 'the Jacobsen–Salas conjecture is false.', 15, ink);
  s += text(40, 300, 'Existence is certified by exact arithmetic;', 12, dim);
  s += text(40, 316, 'no explicit network is named. The curve is the', 12, dim);
  s += text(40, 332, 'exact flow polynomial of a generalised Petersen', 12, dim);
  s += text(40, 348, 'graph dipping below zero above four.', 12, dim);
  s += curve(600, 1120, 150, 52);
  s += rung(760, 320);
  return s;
};

const description = 'Banner for a paper showing that flow polynomials can be negative above six. Headline: Negative flow polynomials above six. Text: the flow polynomial of a network is positive at every whole number from six up; between whole numbers it can still dip below zero; some network is negative just above six, so the Jacobsen–Salas conjecture is false. A note says that existence is certified by exact arithmetic and no explicit network is named. On the right, over a faint honeycomb of junctions where three links meet, a thin amber curve crosses a horizontal zero line at a point marked "root", dips just below it into a shaded region labelled "negative", and rises back through a second "root". The curve is the exact flow polynomial of the generalised Petersen graph G(16,6), drawn on a linear scale between q = 3.98 and 4.28, where it is negative between its two real roots above four; it illustrates the phenomenon and is not the unnamed network above six. Below, a highlighted two-vertex rung, labelled "one round adds a rung", shows the step from which the paper builds its family of networks.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">FLOW POLYNOMIALS · JACOBSEN–SALAS CONJECTURE</div>
  <svg viewBox="560 40 640 330" style="width:100%;height:200px" aria-label="A curve crossing a horizontal zero line, dipping below it between two roots and rising again, over a faint honeycomb lattice, with a highlighted two-vertex rung below.">${honeycomb(560, 1200, 40, 370, 30, 0.2)}${curve(600, 1120, 150, 52, 1.4, false)}${rung(760, 300, 1.2, false)}</svg>
  <div class="eq">negative above six</div>
  <div class="note">certified existence · no explicit graph named</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, phi };
