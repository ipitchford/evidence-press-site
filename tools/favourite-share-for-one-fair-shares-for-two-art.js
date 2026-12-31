'use strict';
// Banner for favourite-share-for-one-fair-shares-for-two.
// "This image helps the reader understand" how six things from a shared flat can be divided among three people so that Casey envies nobody and the envy that remains concerns a single thing.
// Source: the example in Section 1 of the paper. The points below are its table; check() recomputes the comparisons by the definition.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#2b2a33';
const ASH = '#a8430f', CASEY = '#1f6b4a', BLAKE = '#5a3f97';
const colors = ['#1f6b4a', '#a8430f'];
const V = { Ash: [15, 20, 10, 40, 5, 10], Blake: [5, 40, 20, 10, 15, 10], Casey: [5, 30, 5, 40, 5, 15] };   // bookcase, sofa, record player, bicycle, coffee maker, rug
const SHARE = { Ash: [0, 1], Blake: [2, 4, 5], Casey: [3] };
const val = (p, s) => s.reduce((t, g) => t + V[p][g], 0);
function check() {
  const P = Object.keys(V), all = P.flatMap((p) => SHARE[p]).sort().join();
  if (all !== '0,1,2,3,4,5' || P.some((p) => val(p, [0, 1, 2, 3, 4, 5]) !== 100)) throw new Error('table');
  for (const p of P) for (const q of P) if (p !== q) {
    const envy = val(p, SHARE[q]) > val(p, SHARE[p]);
    if (envy !== (p === 'Ash' && q === 'Casey')) throw new Error('envy');
    if (envy && SHARE[q].some((g) => val(p, SHARE[q].filter((h) => h !== g)) > val(p, SHARE[p]))) throw new Error('EFX');
  }
  if (V.Ash[3] !== 40 || V.Casey[3] !== 40) throw new Error('bicycle');
}
const g = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
// Each thing is drawn with its foot on y = 0 and its middle at x = 0.
const bookcase = () => {
  const C = ['#b5473c', '#2f6f8f', '#d9a441', '#4b7a55', '#7a5a93', '#c9743a']; let o = '<rect x="-46" y="-168" width="92" height="168" rx="3" fill="#9a6a3c"/><rect x="-39" y="-161" width="78" height="154" fill="#6d4524"/>';
  [-112, -60, -10].forEach((y, r) => { let x = -37; for (let i = 0; x < 28; i++) { const w = 7 + ((i * 5 + r * 3) % 4) * 1.6, h = 33 + ((i * 7 + r * 5) % 4) * 3; o += `<rect x="${x.toFixed(1)}" y="${y - h}" width="${w.toFixed(1)}" height="${h}" fill="${C[(i * 2 + r + (i >> 1)) % 6]}"/>`; x += w + 0.9; } o += `<rect x="-39" y="${y}" width="78" height="5" fill="#b9854f"/>`; });
  return o;
};
const sofa = () => '<g fill="#4e2f22"><rect x="-82" y="-10" width="9" height="10"/><rect x="73" y="-10" width="9" height="10"/></g><rect x="-80" y="-88" width="160" height="66" rx="16" fill="#c4622d"/><rect x="-72" y="-48" width="71" height="26" rx="7" fill="#e08a4f"/><rect x="1" y="-48" width="71" height="26" rx="7" fill="#e08a4f"/><rect x="-86" y="-25" width="172" height="16" rx="5" fill="#ab4f20"/><rect x="-96" y="-62" width="25" height="53" rx="11" fill="#d27238"/><rect x="71" y="-62" width="25" height="53" rx="11" fill="#d27238"/><rect x="-58" y="-79" width="36" height="34" rx="6" fill="#f3dca6" transform="rotate(-9 -40 -60)"/>';
const bicycle = () => {
  const wheel = (x) => { let s = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 8; s += `M${(x - 41 * Math.cos(a)).toFixed(1)} ${(-46 - 41 * Math.sin(a)).toFixed(1)}L${(x + 41 * Math.cos(a)).toFixed(1)} ${(-46 + 41 * Math.sin(a)).toFixed(1)}`; } return `<path d="${s}" stroke="#8c9aa0" stroke-width="1.2"/><circle cx="${x}" cy="-46" r="43" stroke="#23282c" stroke-width="6"/><circle cx="${x}" cy="-46" r="4" fill="#23282c"/>`; };
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${wheel(-67)}${wheel(67)}<g stroke="#1f7d55" stroke-width="7"><path d="M-67 -46L-32 -108L-10 -46Z"/><path d="M-32 -108H42L-10 -46"/><path d="M67 -46L42 -108L37 -126"/></g><path d="M-32 -108L-37 -124" stroke="#23282c" stroke-width="5"/><path d="M-56 -127H-20" stroke="#4e2f22" stroke-width="9"/><path d="M37 -126L31 -137H50Q61 -137 58 -124" stroke="#23282c" stroke-width="5"/><circle cx="-10" cy="-46" r="11" stroke="#23282c" stroke-width="4" fill="#fff"/><path d="M-10 -46L2 -27M-5 -26H10" stroke="#23282c" stroke-width="4.5"/></g>`;
};
const player = () => '<rect x="-54" y="-34" width="108" height="28" rx="4" fill="#8a5a33"/><rect x="-54" y="-34" width="108" height="8" rx="3" fill="#a9733f"/><rect x="-46" y="-6" width="12" height="6" fill="#3b2a1e"/><rect x="34" y="-6" width="12" height="6" fill="#3b2a1e"/><circle cx="36" cy="-15" r="4" fill="#f3dca6"/><ellipse cx="-10" cy="-40" rx="38" ry="10" fill="#1f1f27"/><ellipse cx="-10" cy="-40" rx="25" ry="6.4" fill="none" stroke="#5b5b69" stroke-width="1.2"/><ellipse cx="-10" cy="-40" rx="11" ry="3" fill="#7d5ab8"/><path d="M42 -34V-54L12 -43" fill="none" stroke="#8c9aa0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const coffee = () => '<rect x="-31" y="-88" width="62" height="17" rx="5" fill="#3a3f4b"/><rect x="11" y="-80" width="20" height="78" fill="#4c5362"/><rect x="-34" y="-11" width="68" height="11" rx="4" fill="#3a3f4b"/><path d="M-22 -71H4L-3 -58H-15Z" fill="#667085"/><path d="M-26 -51H6L9 -13H-29Z" fill="#dcebf0" stroke="#7f98a3" stroke-width="2"/><path d="M-27.500 -34H7.500L9 -13H-29Z" fill="#6b3d1e"/><circle cx="21" cy="-42" r="4" fill="#e8b33c"/>';
const rug = () => '<rect x="-52" y="-34" width="104" height="34" rx="17" fill="#3f7f93"/><path d="M-22 -34V0M-8 -34V0M20 -34V0M32 -34V0" stroke="#f1d9a0" stroke-width="5"/><path d="M6 -34V0" stroke="#c8553d" stroke-width="9"/><circle cx="-36" cy="-17" r="16" fill="#8fc0cc"/><path d="M-36 -17m-10 0a10 10 0 1 1 10 10a6 6 0 1 1 -5 -9" fill="none" stroke="#2c5c6b" stroke-width="3"/>';
const MAT = [['Ash', 205, 178, ASH, '#f3c9ac'], ['Casey', 600, 150, CASEY, '#b9dcc6'], ['Blake', 995, 178, BLAKE, '#d3c6ec']];
function room() {
  let o = '<defs><linearGradient id="fsWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f7ecd9"/></linearGradient><linearGradient id="fsFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd2a8"/><stop offset="1" stop-color="#f7e8cd"/></linearGradient></defs>';
  o += `<rect width="${W}" height="${H}" fill="url(#fsWall)"/><rect y="226" width="${W}" height="${H - 226}" fill="url(#fsFloor)"/><rect y="221" width="${W}" height="6" fill="#ffffff"/>`;
  o += '<path d="M420 400L560 227M780 400L640 227M120 400L330 227M1080 400L870 227" stroke="#dcbd8c" stroke-width="1.5"/>';
  return o + MAT.map(([, x, r, c, l]) => `<ellipse cx="${x}" cy="270" rx="${r}" ry="29" fill="${l}" stroke="${c}" stroke-width="3"/>`).join('');
}
const things = () => g(100, 270, 0.98, bookcase()) + g(258, 276, 1.02, sofa()) + g(600, 278, 1.12, bicycle()) + g(890, 268, 1.02, player()) + g(1002, 266, 1.02, coffee()) + g(1096, 280, 0.98, rug());
const want = () => `<path d="M352 196C400 158 424 158 462 190" fill="none" stroke="${ASH}" stroke-width="5" stroke-dasharray="11 8" stroke-linecap="round"/><path d="M448 189L465 193L463 175" fill="none" stroke="${ASH}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
function render() {
  let o = room() + things() + want();
  o += text(30, 46, 'Three people, six things, no money', 36, INK, 'start', 'bold') + text(1170, 44, 'Casey was promised', 23, CASEY, 'end', 'bold') + text(1170, 70, 'freedom from envy', 23, CASEY, 'end', 'bold');
  o += text(600, 98, 'Ash and Casey both give the bicycle 40 points', 21, INK, 'middle');
  const L = { Ash: 'envies one thing: the bicycle', Casey: 'envies nobody', Blake: 'envies nobody' };
  for (const [p, x, , c] of MAT) o += text(x, 339, `${p}: ${val(p, SHARE[p])} points`, 29, c, 'middle', 'bold') + text(x, 371, L[p], 23, INK, 'middle');
  return o;
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: Three people, six things, no money. Casey was promised freedom from envy. Ash and Casey both give the bicycle 40 points. A daylit room with six things on three coloured mats. Left, the mat of Ash: a bookcase and a sofa; 35 points; envies one thing: the bicycle. A dashed arrow leads from Ash’s things to the bicycle. Middle, the mat of Casey: the bicycle; 40 points; envies nobody. Right, the mat of Blake: a record player, a coffee maker and a rolled-up rug; 45 points; envies nobody. The points are those that each person gives to the own share, out of 100 for all six things.';
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">ASH · CASEY · BLAKE</div>
  <svg viewBox="16 84 1168 232" style="width:100%;height:auto;border-radius:14px" aria-label="Six things from a flat on three mats: a bookcase and a sofa, a bicycle, and a record player with a coffee maker and a rug. A dashed arrow leads from the first mat to the bicycle.">${room()}${things()}${want()}</svg>
  <div class="note">main theorem checked in Lean · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
