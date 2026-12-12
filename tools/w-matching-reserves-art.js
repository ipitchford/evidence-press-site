'use strict';
// Banner for w-matching-optimal-reserves (DOI 10.5281/zenodo.25136914).
// "This image helps the reader understand" that in the W matching model two supplies each serve their own dedicated
// customers and share one flexible class; that the optimal rule (when dedicated customers cost at least as much to keep
// waiting) is to serve dedicated customers first and give flexible customers only the stock above a fixed reserve on each
// supply; and that the reserve trades a shorter wait for dedicated customers against a much longer wait for flexible ones.
// Layout: house layout of the banners since late September (copied from tools/one-queue-first-art.js on site main):
// headline, plain statement and caveat in the left column; on the right a labelled W graph with the two reserves and a
// labelled trade-off curve. All text goes through text().
// Sources. The W graph is Figure 1 of the paper (customers D1, F, D2 on top, supplies S1, S2 below, edges D1-S1, S1-F,
// F-S2, S2-D2); the reserve brackets illustrate the policy of equation (1) (Definition 11 of Cadas, Doncel and Bušić).
// Unit counts in the stacks are schematic. The curve is Figure 3 of the paper: the symmetric model with flexible share
// eps = 0.04, mean waits of a dedicated and a flexible customer at common reserve T from equation (18),
// D_T = 2 m r^T / (1 - r), F_T = 2T - 2 m (1 - r^{2T}) / (1 - r), m = r / (1 + r^{2T+1}), r = (1 - eps) / (1 + eps),
// waits D_T / (1 - eps) and F_T / eps (Little's law); adjacent reserves are joined by straight segments (Theorem 10:
// mixing two adjacent reserves attains the segment). check() recomputes the points in exact rational arithmetic and
// asserts the Table 5 values (reserves 0, 4, 5, 9, 11) and the optimal reserve 11 at c = 0.5 (Corollary 9).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [MINT, ROSE, AMBER];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => Number(v).toFixed(1);

// ---- exact rationals (BigInt) for equation (18) ----
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const Q = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
const add = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const sub = (a, b) => Q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const mul = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
const div = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
const pow = (a, k) => { let r = Q(1n); for (let i = 0; i < k; i++) r = mul(r, a); return r; };
const num = (a) => Number(a[0] * 10n ** 12n / a[1]) / 1e12;
const EPS = Q(1n, 25n), ONE = Q(1n);
const R = div(sub(ONE, EPS), add(ONE, EPS));          // 12/13
function waits(T) {
  const m = div(R, add(ONE, pow(R, 2 * T + 1)));
  const D = div(mul(Q(2n), mul(m, pow(R, T))), sub(ONE, R));
  const F = sub(Q(BigInt(2 * T)), div(mul(Q(2n), mul(m, sub(ONE, pow(R, 2 * T)))), sub(ONE, R)));
  return { T, D, F, ded: num(div(D, sub(ONE, EPS))), flex: num(div(F, EPS)) };
}
const TMAX = 13;
const PTS = Array.from({ length: TMAX + 1 }, (_, T) => waits(T));
// Table 5 of the paper (eps = 0.04, c = 0.5): reserve, dedicated wait, flexible wait, normalised cost
const TABLE5 = [[0, 13.000, 0.000, 12.4800], [4, 12.210, 9.135, 11.9041], [5, 11.844, 16.351, 11.6973], [9, 9.983, 74.178, 11.0668], [11, 8.945, 121.169, 11.0110]];
const C = Q(1n, 2n);
const cost = (p) => num(add(p.D, mul(C, p.F)));

function check() {
  if (R[0] !== 12n || R[1] !== 13n) throw new Error('r must be 12/13');
  for (const [T, d, fl, c] of TABLE5) {
    const p = PTS[T];
    if (Math.abs(p.ded - d) > 6e-4 || Math.abs(p.flex - fl) > 6e-4 || Math.abs(cost(p) - c) > 6e-5) throw new Error(`Table 5 mismatch at T=${T}: ${p.ded} ${p.flex} ${cost(p)}`);
  }
  // Corollary 9: the optimal common reserve at c = 0.5 is floor(arsinh(1/(2c)) / log(1/r)) = 11, and it minimises cost
  const z = Math.asinh(1 / (2 * 0.5)) / Math.log(13 / 12);
  if (Math.floor(z) !== 11) throw new Error('closed-form reserve');
  let best = 0; for (let T = 1; T <= TMAX; T++) if (cost(PTS[T]) < cost(PTS[best])) best = T;
  if (best !== 11) throw new Error('optimal reserve on the drawn range must be 11');
  // monotone trade-off: dedicated waits fall, flexible waits rise
  for (let T = 1; T <= TMAX; T++) if (!(PTS[T].ded < PTS[T - 1].ded && PTS[T].flex > PTS[T - 1].flex)) throw new Error('not a trade-off');
  // W graph of Figure 1: five nodes, four edges, the flexible class joined to both supplies
  const deg = {}; for (const [a, b] of EDGES) { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; }
  if (EDGES.length !== 4 || deg.F !== 2 || deg.D1 !== 1 || deg.D2 !== 1 || deg.S1 !== 2 || deg.S2 !== 2) throw new Error('W graph');
  return { r: '12/13', optimalReserve: best, pointsChecked: TABLE5.length, t11: [PTS[11].ded.toFixed(3), PTS[11].flex.toFixed(3)] };
}

// ---- W graph (Figure 1) with the two reserves ----
const NODE = { D1: [548, 92], F: [668, 92], D2: [788, 92], S1: [608, 196], S2: [728, 196] };
const EDGES = [['D1', 'S1'], ['S1', 'F'], ['F', 'S2'], ['S2', 'D2']];
const STACK = 6, HELD = 3, UNIT = 13, UW = 30; // units on each supply (schematic), of which the bottom HELD are the reserve
function wGraph() {
  let o = '';
  for (const [a, b] of EDGES) {
    const [x1, y1] = NODE[a], [x2, y2] = NODE[b];
    const flex = a === 'F' || b === 'F';
    o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${flex ? ROSE : MINT}" stroke-width="2.6" stroke-opacity="0.9"${flex ? ' stroke-dasharray="7 5"' : ''}/>`;
  }
  for (const k of ['D1', 'F', 'D2']) {
    const [x, y] = NODE[k];
    o += `<circle cx="${x}" cy="${y}" r="9" fill="${k === 'F' ? ROSE : MINT}" stroke="${ink}" stroke-width="1.4"/>`;
  }
  o += text(NODE.D1[0], 70, 'dedicated 1', 13, MINT, 'middle', 'bold');
  o += text(NODE.F[0], 70, 'flexible', 13, ROSE, 'middle', 'bold');
  o += text(NODE.D2[0], 70, 'dedicated 2', 13, MINT, 'middle', 'bold');
  for (const k of ['S1', 'S2']) {
    const [x, y] = NODE[k];
    o += `<circle cx="${x}" cy="${y}" r="9" fill="${AMBER}" stroke="${ink}" stroke-width="1.4"/>`;
    // a stack of supply units under the node; the bottom HELD units are the reserve
    const top = y + 18;
    for (let i = 0; i < STACK; i++) {
      const yy = top + i * UNIT, held = i >= STACK - HELD;
      o += `<rect x="${x - UW / 2}" y="${yy}" width="${UW}" height="${UNIT - 3}" rx="2" fill="${AMBER}" fill-opacity="${held ? 0.9 : 0.32}" stroke="${AMBER}" stroke-width="1"/>`;
    }
    const b0 = top + (STACK - HELD) * UNIT - 2, b1 = top + STACK * UNIT - 3;
    const bx = k === 'S1' ? x - UW / 2 - 7 : x + UW / 2 + 7, dir = k === 'S1' ? -1 : 1;
    o += `<path d="M${bx - dir * 0} ${b0}h${dir * 6}V${b1}h${-dir * 6}" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
    o += text(bx + dir * 10, (b0 + b1) / 2 + 4, 'reserve', 12.5, AMBER, k === 'S1' ? 'end' : 'start', 'bold');
    o += text(x, top + STACK * UNIT + 16, k === 'S1' ? 'supply 1' : 'supply 2', 13, AMBER, 'middle', 'bold');
  }
  o += text(668, 330, 'dedicated matches first; flexible', 12.5, dim, 'middle');
  o += text(668, 346, 'customers get only stock above', 12.5, dim, 'middle');
  o += text(668, 362, 'the reserve on each supply', 12.5, dim, 'middle');
  return o;
}

// ---- trade-off curve (Figure 3) ----
const PL = { x0: 904, x1: 1150, y0: 92, y1: 300, fmax: 190, dmin: 8, dmax: 13.5 };
const PX = (v) => PL.x0 + ((PL.x1 - PL.x0) * v) / PL.fmax;
const PY = (v) => PL.y1 - ((PL.y1 - PL.y0) * (v - PL.dmin)) / (PL.dmax - PL.dmin);
function curve() {
  let o = '';
  o += text((PL.x0 + PL.x1) / 2, 64, 'symmetric example, flexible share 4%', 13, ink, 'middle', 'bold');
  // axes and ticks
  o += `<path d="M${PL.x0} ${PL.y1}H${PL.x1 + 10}M${PL.x0} ${PL.y1}V${PL.y0 - 10}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.4"/>`;
  for (const v of [0, 50, 100, 150]) {
    o += `<line x1="${f(PX(v))}" y1="${PL.y1}" x2="${f(PX(v))}" y2="${PL.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(PX(v)), PL.y1 + 19, String(v), 11.5, dim, 'middle');
  }
  for (const v of [9, 11, 13]) {
    o += `<line x1="${PL.x0 - 5}" y1="${f(PY(v))}" x2="${PL.x0}" y2="${f(PY(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(PL.x0 - 9, f(PY(v) + 4), String(v), 11.5, dim, 'end');
  }
  o += text((PL.x0 + PL.x1) / 2, PL.y1 + 38, 'flexible customer: mean wait (slots)', 12.5, dim, 'middle');
  o += `<g transform="rotate(-90 ${PL.x0 - 30} ${(PL.y0 + PL.y1) / 2})">${text(PL.x0 - 30, (PL.y0 + PL.y1) / 2, 'dedicated customer: mean wait', 12.5, dim, 'middle')}</g>`;
  // the frontier through adjacent reserves, and the reserves as dots
  o += `<polyline points="${PTS.map((p) => `${f(PX(p.flex))},${f(PY(p.ded))}`).join(' ')}" fill="none" stroke="${MINT}" stroke-width="2.6" stroke-linejoin="round"/>`;
  for (const p of PTS) o += `<circle cx="${f(PX(p.flex))}" cy="${f(PY(p.ded))}" r="${p.T === 11 || p.T === 0 ? 6 : 3.2}" fill="${p.T === 11 ? AMBER : p.T === 0 ? ROSE : MINT}" stroke="${p.T === 11 || p.T === 0 ? ink : 'none'}" stroke-width="1.4"/>`;
  const p0 = PTS[0], p11 = PTS[11];
  o += text(f(PX(p0.flex) + 12), f(PY(p0.ded) + 4), 'no reserve: 13 and 0', 12.5, ROSE, 'start', 'bold');
  o += text(f(PX(p11.flex) - 12), f(PY(p11.ded) + 8), 'cost-optimal reserve 11:', 12.5, AMBER, 'end', 'bold');
  o += text(f(PX(p11.flex) - 12), f(PY(p11.ded) + 24), '8.9 and 121', 12.5, AMBER, 'end', 'bold');
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Serve the loyal first,', 30, ink, 'start', 'bold');
  s += text(40, 108, 'then hold a fixed reserve', 30, ink, 'start', 'bold');
  s += text(40, 150, 'Two kinds of stock each serve their own dedicated', 15, ink);
  s += text(40, 171, 'customers and share a third group who can take either.', 15, ink);
  s += text(40, 192, 'Holding some stock back for dedicated customers who', 15, ink);
  s += text(40, 213, 'have not yet arrived can lower the total cost of', 15, ink);
  s += text(40, 234, 'waiting. Two fixed reserves are proved to be the best', 15, ink);
  s += text(40, 255, 'rule when dedicated customers cost at least as much', 15, ink);
  s += text(40, 276, 'to keep waiting; flexible customers then wait far longer.', 15, ink);
  s += text(40, 320, 'A stylised queueing model with known arrival rates;', 12, dim);
  s += text(40, 336, 'results concern mean waits and costs.', 12, dim);
  s += text(40, 352, 'Not peer reviewed.', 12, dim);
  s += wGraph();
  s += curve();
  return s;
};

const description = 'Banner for a paper on optimal reserves in the W matching model. Headline: Serve the loyal first, then hold a fixed reserve. Text: two kinds of stock each serve their own dedicated customers and share a third group who can take either; holding some stock back for dedicated customers who have not yet arrived can lower the total cost of waiting; two fixed reserves are proved to be the best rule when dedicated customers cost at least as much to keep waiting, and flexible customers then wait far longer. A note says that this is a stylised queueing model with known arrival rates, that the results concern mean waits and costs, and that the work is not peer reviewed. In the middle, the W-shaped compatibility graph of Figure 1 of the paper: three customer dots on top labelled "dedicated 1", "flexible" and "dedicated 2", two supply dots below labelled "supply 1" and "supply 2"; solid lines join each dedicated class to its own supply and dashed lines join the flexible class to both. Under each supply a stack of six small units, the bottom three shaded and bracketed as "reserve" (the unit counts are schematic); a caption reads: dedicated matches first; flexible customers get only stock above the reserve on each supply. On the right, the trade-off of Figure 3 of the paper for the symmetric model with flexible share 4%: mean wait of a dedicated customer (vertical, 9 to 13) against mean wait of a flexible customer in slots (horizontal, 0 to 150), a falling curve through dots for reserves 0 to 13. The dot at the top left is labelled "no reserve: 13 and 0"; an amber dot lower right is labelled "cost-optimal reserve 11" with "8.9 and 121".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">MATCHING QUEUES · RESERVES · OPTIMAL CONTROL</div>
  <svg viewBox="500 40 680 340" style="width:100%;height:200px" aria-label="The W-shaped compatibility graph with a bracketed reserve under each supply, beside a falling curve showing dedicated waits shrinking from 13 to about 9 slots as flexible waits grow from 0 to about 121 slots."><rect x="500" y="40" width="680" height="340" fill="${GROUND}"/>${wGraph()}${curve()}</svg>
  <div class="eq">serve the loyal first, then hold a reserve</div>
  <div class="note">proof of a conjecture · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
