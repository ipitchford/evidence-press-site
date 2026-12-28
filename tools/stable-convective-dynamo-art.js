'use strict';
// Banner for stable-convective-dynamo.
// "This image helps the reader understand" how a weak magnetic field grows in steady convection and why it then lasts: at leading
// order the field cannot change the total energy of the two sets of rolls, it only moves energy from one set to the other.
// Source: Theorems A and B and Section 1.1 of the paper; Figure 1. The two curves are the truncated full equations of Figure 1
// (package/illustration/data/run_1000_1e-05_8.csv: k = 1000, p = q = 1, lambda = 12, seed 1e-5), an illustration and not part of the proof.
//   Upper band: shares (1 + D)/2 and (1 - D)/2 of the kinetic energy. Lower curve: field strength, logarithmic scale.
// Tiles: the reduced cycle at the times when |D| is largest, a quarter of a period apart. Widths of the stripes follow the shares with
// D = +-0.8308; the arrow is the direction of the horizontal mean field at the lower wall, 123.5 degrees and then a quarter-turn
// clockwise each time, computed from the reduced equations. D > 0: the rolls whose flow varies along x carry more energy.
// Lower left: sketch of the vertical motion cos X + cos Y of two equal perpendicular sets of rolls.
const INK = '#fbf6ea', SOFT = '#dccfb8', DARK = '#17323b', A = '#d8583f', B = '#eeb03c', F = '#1f6f9c';
const colors = ['#eeb03c', '#7cc0dc'];
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const T_END = 4.6, D0 = 2.48, DT = 0.01, DMAX = 0.8308, DIR = 123.5;
const DS = [.002,.001,-.000,-.002,-.003,-.004,-.005,-.006,-.006,-.006,-.004,-.002,.000,.003,.007,.010,.012,.014,.015,.014,.011,.007,.001,-.007,-.014,-.022,-.029,-.033,-.035,-.033,-.026,-.016,-.002,.015,.033,.051,.067,.077,.080,.075,.059,.033,-.002,-.043,-.087,-.127,-.159,-.177,-.176,-.151,-.103,-.030,.060,.157,.247,.317,.353,.349,.296,.190,.032,-.157,-.338,-.475,-.553,-.570,-.520,-.386,-.154,.148,.423,.605,.696,.716,.668,.526,.244,-.147,-.486,-.680,-.764,-.778,-.726,-.573,-.253,.194,.547,.727,.797,.802,.740,.565,.202,-.272,-.605,-.760,-.815,-.808,-.731,-.524,-.115,.361,.656,.784,.824,.805,.708,.461,.010,-.446,-.698,-.801,-.828,-.795,-.673,-.379,.103,.522,.732,.814,.827,.778,.626,.283,-.215,-.587,-.760,-.823,-.822,-.756,-.569,-.176,.319,.641,.782,.828,.815,.728,.499,.060,-.413,-.686,-.799,-.830,-.803,-.692,-.417,.058,.495,.722,.811,.829,.787,.647,.322,-.173,-.565,-.751,-.821,-.825,-.766,-.592,-.217,.282,.623,.775,.827,.818,.739,.526,.103,-.381,-.671,-.793,-.830,-.808,-.706,-.448,.015,.467,.710,.807,.830,.793,.664,.358,-.133,-.541,-.742,-.818,-.827,-.774,-.613,-.256,.244,.603,.767,.825,.821,.750,.551,.144,-.347,-.655,-.787,-.829,-.812,-.719,-.478,-.027,.438,.697,.803];
const QS = [0.005,1.232e-05,0.045,2.156e-05,0.085,2.591e-05,0.125,3.067e-05,0.165,3.628e-05,0.205,4.292e-05,0.245,5.078e-05,0.285,6.007e-05,0.325,7.107e-05,0.365,8.407e-05,0.405,9.946e-05,0.445,0.0001177,0.485,0.0001392,0.525,0.0001647,0.565,0.0001948,0.605,0.0002305,0.645,0.0002726,0.685,0.0003225,0.725,0.0003816,0.765,0.0004514,0.805,0.000534,0.845,0.0006318,0.885,0.0007474,0.925,0.0008842,0.965,0.001046,1.005,0.001237,1.045,0.001464,1.085,0.001732,1.125,0.002049,1.165,0.002424,1.205,0.002867,1.245,0.003392,1.285,0.004013,1.325,0.004747,1.365,0.005616,1.405,0.006644,1.445,0.00786,1.485,0.009299,1.525,0.011,1.565,0.01301,1.605,0.0154,1.645,0.01821,1.685,0.02155,1.725,0.02549,1.765,0.03016,1.805,0.03568,1.845,0.04221,1.885,0.04993,1.925,0.05907,1.965,0.06988,2.005,0.08267,2.045,0.0978,2.085,0.1157,2.125,0.1369,2.165,0.1619,2.205,0.1916,2.245,0.2267,2.285,0.2682,2.325,0.3173,2.365,0.3754,2.405,0.4442,2.425,0.4832,2.445,0.5257,2.465,0.572,2.485,0.6222,2.505,0.6767,2.525,0.7362,2.545,0.8013,2.565,0.8723,2.585,0.9491,2.605,1.032,2.625,1.123,2.645,1.224,2.665,1.333,2.685,1.452,2.705,1.579,2.725,1.719,2.745,1.875,2.765,2.049,2.785,2.234,2.805,2.429,2.825,2.645,2.845,2.896,2.865,3.178,2.885,3.473,2.905,3.773,2.925,4.113,2.945,4.519,2.965,4.983,2.985,5.447,3.005,5.9,3.025,6.399,3.045,6.957,3.065,7.631,3.085,8.277,3.105,8.783,3.125,9.01,3.145,9.568,3.165,10.45,3.185,10.89,3.205,10.46,3.225,10.63,3.245,11.66,3.265,12.07,3.285,11.19,3.305,11.18,3.325,12.3,3.345,12.61,3.365,11.49,3.385,11.48,3.405,12.67,3.425,12.79,3.445,11.58,3.465,11.68,3.485,12.92,3.505,12.8,3.525,11.58,3.545,11.84,3.565,13.09,3.585,12.71,3.605,11.56,3.625,11.99,3.645,13.2,3.665,12.57,3.685,11.54,3.705,12.14,3.725,13.27,3.745,12.41,3.765,11.53,3.785,12.3,3.805,13.3,3.825,12.25,3.845,11.54,3.865,12.47,3.885,13.28,3.905,12.09,3.925,11.58,3.945,12.63,3.965,13.23,3.985,11.95,4.005,11.63,4.025,12.79,4.045,13.14,4.065,11.82,4.085,11.71,4.105,12.94,4.125,13.02,4.145,11.72,4.165,11.81,4.185,13.07,4.205,12.88,4.225,11.64,4.245,11.92,4.265,13.17,4.285,12.72,4.305,11.58,4.325,12.05,4.345,13.25,4.365,12.54,4.385,11.55,4.405,12.2,4.425,13.29,4.445,12.37,4.465,11.54,4.485,12.35,4.505,13.3,4.525,12.21,4.545,11.55,4.565,12.52,4.585,13.28];
const X0 = 456, X1 = 1156, tx = (t) => X0 + (X1 - X0) * t / T_END;
const BY = 146, BH = 68;                                   // energy band
const QB = 376, QH = 112, qy = (v) => QB - QH * (Math.log10(v) + 5.3) / 6.4; // field curve

function check() {
  if (Math.max(...DS.map(Math.abs)) > 0.86 || Math.max(...DS) < 0.8 || Math.min(...DS) > -0.8) throw new Error('range of D');
  if (Math.abs(DS[0]) > 0.005) throw new Error('D must start from equal shares');
  const ups = []; for (let i = 1; i < DS.length; i++) if (DS[i - 1] < 0 && DS[i] >= 0) ups.push(D0 + DT * (i - DS[i] / (DS[i] - DS[i - 1])));
  const last = ups.slice(-5), per = (last[4] - last[0]) / 4;
  if (Math.abs(per / (0.313093 / 2) - 1) > 0.03) throw new Error('D must repeat twice in a period: ' + per);
  const g = Math.log(QS[2 * 40 + 1] / QS[2 * 20 + 1]) / (QS[2 * 40] - QS[2 * 20]);
  if (!(g > 4.1 && g < 4.6)) throw new Error('growth rate ' + g); // the limit is 4.55; at k = 1000 the truncated equations give 4.20
  return true;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const defs = () => '<defs><linearGradient id="cdDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2f8"/><stop offset="1" stop-color="#fff5df"/></linearGradient><linearGradient id="cdField" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8cc7e0" stop-opacity="0.35"/><stop offset="0.7" stop-color="#4b9cc4" stop-opacity="0.85"/><stop offset="1" stop-color="#1f6f9c"/></linearGradient></defs>';
function tile(x, y, s, d, deg) { // seen from above; d = D
  const n = 4, p = s / n, wa = p * 0.94 * (1 + d) / 2, wb = p * 0.94 * (1 - d) / 2;
  let o = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="8" fill="#ffffff"/>`;
  for (let i = 0; i < n; i++) {
    o += `<rect x="${f(x + p * (i + 0.5) - wa / 2)}" y="${y + 3}" width="${f(wa)}" height="${s - 6}" rx="${f(Math.min(3, wa / 2))}" fill="${A}" fill-opacity="0.82"/>`;
    o += `<rect x="${x + 3}" y="${f(y + p * (i + 0.5) - wb / 2)}" width="${s - 6}" height="${f(wb)}" rx="${f(Math.min(3, wb / 2))}" fill="${B}" fill-opacity="0.88"/>`;
  }
  const a = -deg * Math.PI / 180, c = Math.cos(a), t = Math.sin(a), cx = x + s / 2, cy = y + s / 2, L = s * 0.37;
  const P = (u, v) => `${f(cx + u * c - v * t)} ${f(cy + u * t + v * c)}`;
  const arrow = `M ${P(-L, -4)} L ${P(L - 14, -4)} L ${P(L - 14, -12)} L ${P(L + 6, 0)} L ${P(L - 14, 12)} L ${P(L - 14, 4)} L ${P(-L, 4)} Z`;
  return o + `<path d="${arrow}" fill="${F}" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>`;
}
function panel() {
  let o = `<rect x="436" y="12" width="740" height="376" rx="16" fill="url(#cdDay)"/>`;
  // one cycle
  o += text(X0, 44, 'The rhythm, seen from above', 18, DARK, 'start', 'bold') + text(X0, 68, 'Two sets of rolls swap roles.', 17, DARK) + text(X0, 91, 'The field turns by a quarter.', 17, F, 'start', 'bold');
  const S = 86, G = 28, TX = X1 - 4 * S - 3 * G;
  for (let k = 0; k < 4; k++) {
    o += tile(TX + k * (S + G), 22, S, k % 2 ? -DMAX : DMAX, DIR - 90 * k);
    if (k) { const x = TX + k * (S + G) - G / 2; o += `<path d="M ${x - 6} 57 L ${x + 6} 65 L ${x - 6} 73 Z" fill="${DARK}" fill-opacity="0.65"/>`; }
  }
  // energy shares
  o += text(X0, 137, 'Energy of the two sets of rolls: the total hardly changes, the shares swing', 17, DARK, 'start', 'bold');
  const edge = [[0, 0], [D0, DS[0]], ...DS.map((d, i) => [D0 + DT * i, d])].map(([t, d]) => `${f(tx(t))} ${f(BY + BH * (1 + d) / 2)}`).join(' L ');
  o += `<rect x="${X0}" y="${BY}" width="${X1 - X0}" height="${BH}" fill="${B}"/><path d="M ${X0} ${BY} L ${edge} L ${X1} ${BY} Z" fill="${A}"/>`;
  o += text(X0 + 12, BY + 24, 'rolls one way', 18, '#ffffff', 'start', 'bold') + text(X0 + 12, BY + 57, 'rolls the other way', 18, DARK, 'start', 'bold');
  // field strength
  const pts = []; for (let i = 0; i < QS.length; i += 2) pts.push(`${f(tx(QS[i]))} ${f(qy(QS[i + 1]))}`);
  o += `<path d="M ${f(tx(QS[0]))} ${QB} L ${pts.join(' L ')} L ${X1} ${QB} Z" fill="url(#cdField)"/><path d="M ${pts.join(' L ')}" fill="none" stroke="${F}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${f(tx(QS[0]))}" cy="${f(qy(QS[1]))}" r="5" fill="${F}"/>`;
  o += text(X0, 242, 'Strength of the magnetic field', 17, DARK, 'start', 'bold') + text(X0 + 4, 338, 'faint seed', 17, F, 'start', 'bold');
  o += text(X1 - 12, 330, 'it lasts', 20, '#ffffff', 'end', 'bold') + text(X1 - 12, 366, 'time', 17, '#ffffff', 'end') ;
  return o;
}
function slab() { // two equal perpendicular sets of rolls, vertical motion cos X + cos Y
  const n = 36, P = 4 * Math.PI, cx = 222, cy = 301, sx = 4.75, sy = 1.42, hz = 7;
  const h = (i, j) => (Math.cos(P * i / n) + Math.cos(P * j / n)) / 2, pt = (i, j) => [cx + (i - j) * sx, cy + (i + j - n) * sy - hz * h(i, j)];
  const mix = (u) => { const a = u < 0 ? [120, 178, 200] : [226, 104, 70], m = [250, 232, 196], v = Math.min(1, Math.abs(u) * 1.15); return `rgb(${m.map((c, k) => Math.round(c + (a[k] - c) * v)).join(',')})`; };
  const L = pt(0, n), B0 = pt(n, n), R = pt(n, 0), d = 20;
  let o = `<path d="M ${f(L[0])} ${f(L[1])} L ${f(B0[0])} ${f(B0[1])} L ${f(R[0])} ${f(R[1])} L ${f(R[0])} ${f(R[1] + d)} L ${f(B0[0])} ${f(B0[1] + d)} L ${f(L[0])} ${f(L[1] + d)} Z" fill="#c8744a"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], c = mix(h(i + 0.5, j + 0.5));
    o += `<path d="M ${q.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L ')} Z" fill="${c}" stroke="${c}" stroke-width="0.6"/>`;
  }
  return o;
}
function render() {
  let o = defs() + slab();
  o += text(40, 52, 'A magnetic field', 34, INK, 'start', 'bold') + text(40, 90, 'from almost nothing', 34, INK, 'start', 'bold');
  ['How a rotating, heated layer of', 'conducting fluid can start a field,', 'and why the field then lasts.'].forEach((l, i) => { o += text(40, 121 + 25 * i, l, 20, INK); });
  o += text(40, 206, 'Stable within the periodic cell.', 17, SOFT) + text(40, 228, 'Computer-assisted, not peer reviewed.', 17, SOFT);
  o += text(40, 386, 'Curves: a simulation, not the proof', 17, SOFT);
  return o + panel();
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4 || (b.x0 < 430 && b.x1 > 430)) throw new Error('label leaves its area: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner. Text: A magnetic field from almost nothing. How a rotating, heated layer of conducting fluid can start a field, and why the field then lasts. Stable within the periodic cell; computer-assisted, not peer reviewed. Lower left, a sketch of the layer with two equal, perpendicular sets of convection rolls. Right, a daylight panel in three parts. Top: four views from above of one cycle of the lasting rhythm, a quarter of a period apart. The two sets of rolls swap roles each time, and the arrow of the magnetic field turns by a right angle. Middle: a band of constant height for the energy of the two sets of rolls. The shares are equal at first and later swing back and forth. Bottom: the strength of the magnetic field on a logarithmic scale. It grows steadily from a faint seed, a hundred-thousandth of a unit, and then settles into a rhythm that lasts. The two curves come from a simulation of a truncated form of the full equations. They illustrate the theorems and are not part of the proof.';

const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">CONVECTION · MAGNETIC FIELD</div>
  <svg viewBox="436 12 740 376" style="width:100%;height:250px;border-radius:14px" aria-label="Two sets of convection rolls trade energy while a magnetic field grows from a faint seed and then lasts.">${defs()}${panel()}</svg>
  <div class="note">computer-assisted proof · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
