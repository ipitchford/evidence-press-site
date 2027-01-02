'use strict';
// Banner for undecidable-light-ray-threshold.
// "This image helps the reader understand" why waiting does not answer the question: two cases are identical for a long time; one value sinks to the threshold, the other stops just above it.
// Source: checks/light_rays.py, part 2, and Section 3 of the paper: after k inputs of a program have been seen to stop, the value is b + (u - b)/(1 + k). If all inputs stop it tends to the threshold b. If input 7 never stops it stays at b + (u - b)/8. check() recomputes both.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#eaf6f4';
const colors = ['#ffc247', '#7fd4ff'];
const X0 = 404, XA = 424, XB = 1180, YB = 322, K = 196;   // YB: the threshold; K: height of u - b in px
// stages at which the inputs 0, 1, 2, ... are seen to stop (illustrative; any increasing times give the same limits)
const TIMES = [3, 5, 9, 11, 16, 18, 23, 31, 34, 39, 41, 46, 49, 52, 57, 59, 64, 66, 70, 73, 75, 79, 82, 84, 88, 91, 94, 97];
const STAGES = 100, MISSING = 7;
const count = (n, never) => { let k = 0; while (k < TIMES.length && k !== never && TIMES[k] <= n) k++; return k; };
const value = (n, never) => 1 / (1 + count(n, never));
function check() {
  for (let n = 0; n <= STAGES; n++) {
    if (n < TIMES[MISSING] && value(n) !== value(n, MISSING)) throw new Error('identical until input 7 stops');
    if (n && (value(n) > value(n - 1) || value(n, MISSING) > value(n - 1, MISSING))) throw new Error('values never rise');
  }
  if (value(STAGES, MISSING) !== 1 / 8 || value(STAGES) !== 1 / 29) throw new Error('last values');
}
const px = (n) => XA + (XB - XA) * n / STAGES, py = (v) => YB - K * v;
const steps = (never, from = 0) => {
  let d = `M${px(from).toFixed(1)} ${py(value(from, never)).toFixed(1)}`;
  for (let n = from + 1; n <= STAGES; n++) if (value(n, never) !== value(n - 1, never) || n === STAGES) d += `H${px(n).toFixed(1)}V${py(value(n, never)).toFixed(1)}`;
  return d;
};
// the ray above the chart: neighbouring rays (illustrative shape) and the point where the ray ends
const RY = 62;
const side = (a) => { let d = ''; for (let i = 0; i <= 60; i++) { const t = i / 60; d += `${i ? 'L' : 'M'}${(XA + 30 + (XB - 44 - XA - 30) * t).toFixed(1)} ${(RY - a * (1 - t) ** 0.55 * (1 + 0.18 * Math.sin(9 * t))).toFixed(1)}`; } return d; };
function scene() {
  let o = '<defs><linearGradient id="lrSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06222b"/><stop offset="1" stop-color="#0e4650"/></linearGradient><linearGradient id="lrFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc247" stop-opacity="0.340"/><stop offset="1" stop-color="#ffc247" stop-opacity="0.050"/></linearGradient><radialGradient id="lrStar"><stop offset="0" stop-color="#fff6d8"/><stop offset="0.350" stop-color="#ffd76a"/><stop offset="1" stop-color="#ffc247" stop-opacity="0"/></radialGradient></defs>';
  o += `<rect width="${W}" height="${H}" fill="url(#lrSky)"/>`;
  for (let i = 0; i < 46; i++) { const x = X0 + 12 + (i * 367) % 776, y = 8 + (i * 131) % 104; if (Math.abs(y - RY) > 34) o += `<circle cx="${x}" cy="${y}" r="${(0.7 + (i * 7 % 5) / 5).toFixed(1)}" fill="#dff3f0" opacity="0.6"/>`; }
  for (const a of [30, 20, 10, -10, -20, -30]) o += `<path d="${side(a)}" fill="none" stroke="#ffd98a" stroke-width="1.800" opacity="${(0.75 - Math.abs(a) / 60).toFixed(2)}"/>`;
  o += `<path d="M${XA + 30} ${RY}H${XB - 44}" stroke="${colors[0]}" stroke-width="4"/><circle cx="${XA + 22}" cy="${RY}" r="30" fill="url(#lrStar)"/><circle cx="${XB - 44}" cy="${RY}" r="7" fill="#fff6d8"/>`;
  o += `<path d="${steps(MISSING)}V${YB}H${XA}Z" fill="url(#lrFill)"/>`;
  o += `<path d="M${XA} ${YB}H${XB}" stroke="#ffffff" stroke-width="2.500" stroke-dasharray="9 7"/>`;
  o += `<path d="${steps(undefined, TIMES[MISSING] - 1)}" fill="none" stroke="${colors[1]}" stroke-width="5" stroke-linejoin="round"/>`;
  o += `<path d="${steps(MISSING)}" fill="none" stroke="${colors[0]}" stroke-width="5" stroke-linejoin="round"/>`;
  return o;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function render() {
  let o = scene();
  o += `<rect x="0" y="0" width="${X0 - 6}" height="${H}" fill="#f4faf8"/><path d="M${X0 - 6} 0V${H}" stroke="#9cc4c1" stroke-width="2"/>`;
  const D = '#10323a', R = '#8a4b00';
  o += text(18, 50, 'Light rays that no', 36, D, 'start', 'bold') + text(18, 92, 'computer can judge', 36, D, 'start', 'bold');
  o += text(18, 138, 'Is there a light ray here whose', 23, D) + text(18, 168, 'exponent passes the threshold?', 23, D);
  o += `<path d="M18 192H${X0 - 26}" stroke="${D}" stroke-width="2.500"/>`;
  o += text(18, 228, 'No program can always tell', 25, R, 'start', 'bold');
  o += text(18, 260, 'even if it knows which', 24, R) + text(18, 289, 'programs stop.', 24, R);
  o += text(18, 340, 'Proved for a computable list of', 21, D) + text(18, 366, 'exact solutions for empty space', 21, D);
  o += text(XB, 24, 'the ray ends here', 21, INK, 'end');
  o += text(600, 146, 'One step down each time a program', 22, INK) + text(600, 173, 'has stopped on one more input', 22, INK);
  o += text(XB, 256, 'One input never stops: above for ever', 23, colors[0], 'end', 'bold');
  o += text(XB, 350, 'All inputs stop: it sinks to the threshold', 23, colors[1], 'end', 'bold');
  o += text(XA, 350, 'threshold', 22, INK, 'start', 'bold');
  o += text(XA, 384, 'exponent, estimated closer and closer to the end of the ray', 21, INK);
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > (b.x0 < X0 ? X0 - 8 : W - 6) || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves its place: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: Light rays that no computer can judge. Is there a light ray here whose exponent passes the threshold? No program can always tell, even if it knows which programs stop. Proved for a computable list of exact solutions for empty space. Right, above, a golden light ray runs from a star to the point where it ends, with neighbouring rays closing in on it. Below, two staircases show the exponent as it is estimated closer and closer to the end of the ray. Both go one step down each time a program has stopped on one more input, and at first they are identical. If one input never stops, the golden staircase stays above the dashed threshold for ever. If all inputs stop, the blue staircase sinks to the threshold. The heights follow the formula of the paper; the times of the steps and the shape of the rays are illustrative.';
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">TWO CASES · THE SAME FOR A LONG TIME</div>
  <svg viewBox="410 8 790 340" style="width:100%;height:auto;border-radius:14px" aria-label="Two staircases are identical at first; a golden one stays above a dashed threshold, a blue one sinks to it. A golden light ray runs above them.">${scene()}</svg>
  <div class="note">a computable list of exact vacuum spacetimes · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
