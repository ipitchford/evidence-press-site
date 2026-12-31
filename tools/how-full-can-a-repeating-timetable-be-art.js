'use strict';
// Banner for how-full-can-a-repeating-timetable-be.
// "This image helps the reader understand" how two inspectors who share seven sites with different intervals keep a four-week timetable in which no visit is ever late.
// Source: the worked example in Section 1 of the paper. check() tests the table for all time and recomputes the load on every draw.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#26303a';
const colors = ['#1f6fa8', '#c2571a'];
const SITE = { A: [2, '#b3401f'], B: [3, '#1f6fa8'], C: [3, '#0f7f86'], D: [4, '#7a4a9c'], E: [5, '#3b7a35'], F: [5, '#8a6a00'], G: [10, '#4a5563'] };
const WEEKS = ['AB CD AE BF AC', 'DG AB CE AF BD', 'AC BD AE CF AB', 'DG AC BE AF CD'].map((w) => w.split(' '));
function check() {
  const days = WEEKS.flat(), n = days.length;
  if (n !== 20 || days.some((d) => d.length !== 2 || d[0] === d[1])) throw new Error('two visits a day');
  for (const [s, [a]] of Object.entries(SITE)) for (let d = 0; d < n; d++) { let seen = false; for (let k = 0; k < a; k++) seen = seen || days[(d + k) % n].includes(s); if (!seen) throw new Error('late: ' + s); }
  if (Object.values(SITE).reduce((t, [a]) => t + 60 / a, 0) !== 115) throw new Error('load');   // 115/60 = 23/12
}
const g = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
// Each site is drawn with its foot on y = 0 and its middle at x = 0.
const bridge = () => '<path d="M-52 2Q0 14 52 2L52 14Q0 24 -52 14Z" fill="#7fbfdc"/><path d="M-54 -30H54V-20H44V4H30V-4A15 15 0 0 0 0 -4V4H-0A15 15 0 0 0 -30 -4V4H-44V-20H-54Z" fill="#a9774a"/><path d="M-54 -32H54M-46 -32V-42M-26 -32V-42M-6 -32V-42M14 -32V-42M34 -32V-42M48 -32V-42M-54 -42H54" fill="none" stroke="#6f4a2a" stroke-width="3.5"/>';
const pump = (c) => `<rect x="-26" y="-38" width="52" height="40" fill="#f6e3c3" stroke="#8a6f4c" stroke-width="2"/><path d="M-32 -36L0 -58L32 -36Z" fill="${c}"/><rect x="-7" y="-22" width="14" height="24" fill="#6f4a2a"/><path d="M26 -10H42V2" fill="none" stroke="#5f7683" stroke-width="7"/><circle cx="34" cy="-20" r="7" fill="none" stroke="#c0392b" stroke-width="3.5"/><path d="M34 -13V-10" stroke="#5f7683" stroke-width="4"/>`;
const lift = () => '<rect x="-22" y="-76" width="44" height="78" fill="#d9dfe6" stroke="#66707c" stroke-width="2"/><rect x="-13" y="-70" width="26" height="66" fill="#8ea3b5"/><path d="M0 -70V-44" stroke="#39434e" stroke-width="2"/><rect x="-11" y="-44" width="22" height="28" fill="#f7d36a" stroke="#39434e" stroke-width="2"/><path d="M0 -44V-16" stroke="#39434e" stroke-width="1.5"/>';
const turbine = (t) => `<path d="M-3.500 2L-2 -56H2L3.500 2Z" fill="#fff" stroke="#8b98a4" stroke-width="1.5"/><g transform="translate(0 -58) rotate(${t})" fill="#fff" stroke="#8b98a4" stroke-width="1.5">${[0, 120, 240].map((r) => `<path d="M-3 0L0 -33L4 0Z" transform="rotate(${r})"/>`).join('')}</g><circle cx="0" cy="-58" r="4" fill="#5f6b77"/>`;
const tower = () => '<path d="M-17 2L-11 -42M17 2L11 -42M-15 -12L13 -30M15 -12L-13 -30" stroke="#5f6b77" stroke-width="3.5"/><path d="M-24 -74H24V-46Q0 -34 -24 -46Z" fill="#7d8b99"/><path d="M-28 -73L0 -90L28 -73Z" fill="#525e6b"/><path d="M-24 -62H24" stroke="#a9b6c2" stroke-width="3"/>';
const PLACE = [['A', 72, 186, bridge()], ['B', 188, 186, pump('#1f6fa8')], ['C', 304, 186, pump('#0f7f86')], ['D', 420, 186, lift()], ['E', 90, 334, turbine(12)], ['F', 236, 334, turbine(48)], ['G', 376, 334, tower()]];
const X0 = 520, CW = 126, Y0 = 96, RH = 71;   // calendar grid
function scene() {
  let o = '<defs><linearGradient id="htSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9f7"/><stop offset="1" stop-color="#fdf6e3"/></linearGradient></defs>';
  o += `<rect width="${W}" height="${H}" fill="url(#htSky)"/><circle cx="440" cy="44" r="20" fill="#ffd45e"/>`;
  o += `<path d="M0 158Q110 128 230 152T470 142T${W} 150V400H0Z" fill="#c6e2ae"/><path d="M0 306Q140 276 270 300T560 292T${W} 300V400H0Z" fill="#a9d08b"/>`;
  return o + PLACE.map(([, x, y, b]) => g(x, y, 0.95, b)).join('');
}
const disc = (x, y, s, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SITE[s][1]}"/>`;
function calendar() {
  const right = X0 + 5 * CW, bottom = Y0 + 4 * RH;
  let o = `<rect x="${X0 - 18}" y="20" width="${5 * CW + 36}" height="370" rx="8" fill="#5b4630" opacity="0.18"/><rect x="${X0 - 22}" y="14" width="${5 * CW + 36}" height="370" rx="8" fill="#fffdf8" stroke="#d3c7b2" stroke-width="2"/><path d="M${X0 - 22} 62V22Q${X0 - 22} 14 ${X0 - 14} 14H${right + 6}Q${right + 14} 14 ${right + 14} 22V62Z" fill="#c2412d"/>`;
  for (let i = 0; i < 9; i++) o += `<circle cx="${X0 + 20 + i * 73}" cy="14" r="5" fill="#fffdf8" stroke="#8c949c" stroke-width="2.5"/>`;
  WEEKS.forEach((w, r) => w.forEach((d, c) => { const x = X0 - 4 + c * CW, y = Y0 + r * RH; o += `<rect x="${x + 3}" y="${y + 3}" width="${CW - 6}" height="${RH - 6}" rx="7" fill="${r % 2 ? '#f3efe4' : '#faf6ec'}"/>` + disc(x + 34, y + RH / 2, d[0], 26) + disc(x + 92, y + RH / 2, d[1], 26); }));
  if (bottom > 382) throw new Error('calendar too tall');
  return o;
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const weekdays = () => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, c) => text(X0 - 4 + c * CW + CW / 2, 87, d, 21, INK, 'middle', 'bold')).join('');
const letters = () => WEEKS.map((w, r) => w.map((d, c) => [0, 1].map((k) => text(X0 - 4 + c * CW + 34 + 58 * k, Y0 + r * RH + RH / 2 + 11, d[k], 31, '#ffffff', 'middle', 'bold')).join('')).join('')).join('');
function render() {
  let o = scene() + calendar();
  o += text(22, 46, 'Seven sites,', 35, INK, 'start', 'bold') + text(22, 86, 'two inspectors', 35, INK, 'start', 'bold');
  o += text(22, 116, 'Each is due again within:', 20, INK);
  o += text(X0 + 2, 48, 'Repeat for ever: no visit is late', 27, '#ffffff', 'start', 'bold');
  o += weekdays();
  for (const [s, x, y] of PLACE) o += disc(x - 34, y + 31, s, 15) + text(x - 34, y + 38, s, 20, '#ffffff', 'middle', 'bold') + text(x - 14, y + 38, SITE[s][0] + ' days', 21, INK, 'start', 'bold');
  return o + letters();
}
function checkLabels() {
  const Bx = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of Bx) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  Bx.forEach((a, i) => Bx.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: Seven sites, two inspectors. Each is due again within. Repeat for ever: no visit is late. Left, a sunny landscape with seven sites and the number of working days within which each must be visited again: A 2 days, B 3, C 3, D 4, E 5, F 5, G 10. The kinds of site shown (a bridge, two pumping stations, a lift, two wind turbines and a water tower) are illustrative. Right, a wall calendar with two visits on every working day. Week 1: AB, CD, AE, BF, AC. Week 2: DG, AB, CE, AF, BD. Week 3: AC, BD, AE, CF, AB. Week 4: DG, AC, BE, AF, CD.';
const thumbnailHero = () => {
  check(); TEXTS.length = 0;
  return `<div class="eq-label">TWO INSPECTORS · SEVEN SITES</div>
  <svg viewBox="494 8 682 382" style="width:100%;height:auto;border-radius:14px" aria-label="Wall calendar of four working weeks with two visits on every day, to sites A to G.">${calendar()}${text(X0 + 2, 48, 'Repeat for ever: no visit is late', 27, '#ffffff', 'start', 'bold').replace(' class="og-hide"', '')}${(weekdays() + letters()).replace(/ class="og-hide"/g, '')}</svg>
  <div class="note">proof partly computer-assisted · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
