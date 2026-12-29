'use strict';
// Banner for equal-traffic-waves-instability.
// "This image helps the reader understand" what alternation means: in a row of equal stop-and-go waves the boundaries between neighbours move
// in turn, so that one wave grows while the next shrinks; and that in the middle range one sharp length decides whether this can grow.
// Source: Theorem A and Table 2.2 of the paper (sonic density 200/3 vehicles/km, switch between 83.47 and 83.50 metres). SPACING is the road per
// vehicle, in metres, at 41 equally spaced points of waves of 52, 70 and 88 metres, from the profile program of the paper (code/numerics/wave.py).
// Traffic moves to the right and brakes at each boundary, as in Figure 1.2. The growth between the two roads is a sketch, not a simulation.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#22313c', GROW = '#c2500f', SHRINK = '#1f6a94';
const colors = ['#1f6a94', '#c2500f'];
const f = (v) => (+v).toFixed(1);
const SPACING = {
  52: [10.729, 10.913, 11.107, 11.312, 11.528, 11.754, 11.991, 12.239, 12.498, 12.767, 13.048, 13.339, 13.641, 13.953, 14.274, 14.605, 14.944, 15.291, 15.645, 16.005, 16.37, 16.74, 17.113, 17.488, 17.865, 18.241, 18.616, 18.988, 19.357, 19.722, 20.08, 20.433, 20.778, 21.116, 21.445, 21.766, 22.078, 22.381, 22.675, 22.959, 23.235],
  70: [10.18, 10.387, 10.612, 10.854, 11.113, 11.392, 11.69, 12.007, 12.345, 12.702, 13.079, 13.475, 13.89, 14.322, 14.771, 15.234, 15.711, 16.198, 16.694, 17.197, 17.703, 18.209, 18.713, 19.213, 19.705, 20.187, 20.657, 21.113, 21.555, 21.981, 22.39, 22.783, 23.16, 23.52, 23.864, 24.193, 24.507, 24.806, 25.092, 25.365, 25.626],
  88: [9.854, 10.084, 10.338, 10.618, 10.925, 11.262, 11.628, 12.025, 12.454, 12.914, 13.405, 13.925, 14.473, 15.046, 15.641, 16.253, 16.879, 17.513, 18.15, 18.784, 19.41, 20.022, 20.616, 21.189, 21.739, 22.262, 22.76, 23.232, 23.678, 24.1, 24.497, 24.872, 25.226, 25.559, 25.874, 26.171, 26.452, 26.717, 26.967, 27.204, 27.428]
};
const TOP = [70, 70, 70, 70], LOW = [88, 52, 88, 52], SWITCH = 83.5, M = 3, X0 = 40, ROAD = 34, Y1 = 142, Y2 = 304;
const X = (m) => X0 + M * m;
function cars(waves) {                                   // vehicle k sits where the number of vehicles counted from the left is k - 1/2
  const out = []; let n = 0, start = 0, next = 0.5;
  for (const D of waves) {
    const v = SPACING[D], K = 400;
    for (let i = 0; i < K; i++) {
      const t = 40 * (i + 0.5) / K, j = Math.floor(t), s = v[j] + (t - j) * (v[Math.min(40, j + 1)] - v[j]);
      n += D / K / s; if (n >= next) { out.push({ x: start + D * (i + 0.5) / K, s }); next += 1; }
    }
    start += D;
  }
  return { list: out, vehicles: n, length: start };
}
function check() {
  const a = cars(TOP), b = cars(LOW);
  if (TOP.length !== 4 || LOW.length !== 4 || a.length !== 280 || b.length !== 280) throw new Error('waves or road length');
  if (Math.abs(a.vehicles / b.vehicles - 1) > 0.015 || a.list.length !== b.list.length) throw new Error('vehicles ' + a.vehicles + ' ' + b.vehicles);
  if (!(TOP[0] < SWITCH)) throw new Error('the drawn row must be shorter than the switch');
  for (const v of Object.values(SPACING)) v.forEach((s, i) => { if (i && !(s > v[i - 1])) throw new Error('spacing must increase to the right'); });
}
const defs = () => '<defs><linearGradient id="etDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff1fa"/><stop offset="1" stop-color="#fff3d6"/></linearGradient></defs>';
const mix = (a, b, t) => '#' + [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t).toString(16).padStart(2, '0')).join('');
function road(waves, y) {
  let o = `<rect x="${X0}" y="${y}" width="${M * 280}" height="${ROAD}" fill="#66727a"/>`;
  for (const c of cars(waves).list) {
    const t = Math.max(0, Math.min(1, (c.s - 10) / 16)), x = X(c.x), m = y + ROAD / 2, col = mix([232, 78, 40], [255, 226, 120], t);
    o += `<rect x="${f(x - 12)}" y="${f(m - 6.5)}" width="24" height="13" rx="4.5" fill="${col}" stroke="#1d272e" stroke-width="1"/><rect x="${f(x + 2)}" y="${f(m - 4.5)}" width="4.5" height="9" rx="1.5" fill="#34444f"/>`;
  }
  return o;
}
const shift = (t) => 18 * (Math.exp(3 * t) - 1) / (Math.exp(3) - 1);
function bands() {
  const y1 = Y1 + ROAD, y2 = Y2, n = 40;
  const edge = (k) => Array.from({ length: n + 1 }, (_, i) => [X(70 * k + (k % 2 ? shift(i / n) : 0)), y1 + (y2 - y1) * i / n]);
  let o = '';
  for (let k = 0; k < 4; k++) {
    const p = edge(k).concat(edge(k + 1).reverse());
    o += `<path d="M${p.map((q) => f(q[0]) + ' ' + f(q[1])).join('L')}Z" fill="${k % 2 ? '#a9d3ea' : '#ffc48c'}"/>`;
  }
  for (let k = 0; k <= 4; k++) o += `<path d="M${edge(k).map((q) => f(q[0]) + ' ' + f(q[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  return o;
}
const picture = () => bands() + road(TOP, Y1) + road(LOW, Y2);
function ruler() {                                       // length of one wave, 40 to 127 metres, upwards
  const x = 922, top = 140, bot = 338, y = (m) => bot - (bot - top) * (m - 40) / 87, s = y(SWITCH);
  let o = `<rect x="${x}" y="${f(s)}" width="20" height="${f(bot - s)}" fill="#ffc48c"/><rect x="${x}" y="${top}" width="20" height="${f(s - top)}" fill="#a9d3ea"/>`;
  o += `<path d="M${x} ${top}V${bot}h20V${top}" fill="none" stroke="${INK}" stroke-width="2"/><path d="M${x - 8} ${f(s)}h36" stroke="${INK}" stroke-width="4"/>`;
  o += text(x + 36, s + 9, '83.5 m', 27, INK, 'start', 'bold');
  o += text(x + 36, top + 20, 'longer: no such', 20, SHRINK, 'start', 'bold') + text(x + 36, top + 43, 'disturbance grows', 20, SHRINK, 'start', 'bold');
  o += text(x + 36, bot - 47, 'shorter: neighbours', 20, GROW, 'start', 'bold') + text(x + 36, bot - 24, 'trade length and the', 20, GROW, 'start', 'bold') + text(x + 36, bot - 1, 'difference grows', 20, GROW, 'start', 'bold');
  return o;
}
function render() {
  let o = defs() + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#etDay)"/>` + picture() + ruler();
  o += text(X0, 50, 'When equal traffic jams fall out of step', 38, INK, 'start', 'bold');
  o += text(X0, 84, 'One jam grows as its neighbour shrinks. In a middle range of densities, one sharp length decides.', 21, INK);
  o += text(X0, 130, 'first: four equal waves, 70 m each', 20, INK, 'start', 'bold') + text(X(280), 130, 'traffic moves this way →', 18, INK, 'end');
  o += text(912, 124, 'length of one wave', 20, INK, 'start', 'bold');
  [[44, 'grows', GROW], [114, 'shrinks', SHRINK], [184, 'grows', GROW], [254, 'shrinks', SHRINK]].forEach(([m, s, c]) => { o += text(X(m), 250, s, 25, c, 'middle', 'bold'); });
  o += text(X0, 362, 'later: long, short, long, short', 20, INK, 'start', 'bold') + text(X(280), 362, 'red: slow cars · yellow: faster cars', 18, INK, 'end');
  o += text(X0, 388, 'A sketch, not a simulation. Example: sonic density 200/3 vehicles per km, which is not the road average.', 17, INK);
  return o;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: When equal traffic jams fall out of step. One jam grows as its neighbour shrinks. In a middle range of densities, one sharp length decides. On the left, two roads seen from above, one below the other, with traffic moving to the right. The upper road, marked first, carries four equal waves of 70 metres each; in every wave the cars are close together and slow at the left and further apart and faster to the right. The lower road, marked later, has the same length and as many cars, but its waves are long, short, long, short. Between the roads, orange bands widen and blue bands narrow in turn, marked grows, shrinks, grows, shrinks. On the right, a scale for the length of one wave with a mark at 83.5 metres: shorter, neighbours trade length and the difference grows; longer, no such disturbance grows. A sketch, not a simulation. Example: sonic density 200/3 vehicles per kilometre, which is not the road average.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">ORANGE WAVES GROW · BLUE WAVES SHRINK</div>
  <svg viewBox="28 132 864 216" style="width:100%;height:auto;border-radius:14px" aria-label="Four equal waves of traffic on one road; on the road below, later, the waves are long, short, long, short.">${defs()}<rect x="0" y="0" width="1200" height="400" fill="url(#etDay)"/>${picture()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
