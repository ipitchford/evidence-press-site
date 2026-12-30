'use strict';
// Banner for replenishment-turnover-hardness.
// "This image helps the reader understand" what a schedule with fixed turnover times is, and why its cheapest form is
// awkward: on a road from a depot, each stop must be visited at least once every tau days, a tour that reaches a far stop
// passes the nearer ones, and the cheapest calendar can have uneven gaps. Finding that cheapest calendar is NP-hard on a
// road and #P-hard on a two-level tree (Theorems 1 and 2 of the paper).
// Source of the example: stops with turnover times 2, 3, 7 and edge costs 1, 1, 4 from the depot outwards. Its exact
// optimum, 11/7 per day (one-way cost), was computed by brute force over all nested periodic calendars with period at most
// 12 and agrees with the exact infinite-horizon dynamic program opt_line of code/check_line.py in the release package.
// The optimal period is 7 with visit days {0,2,4,5}, {0,2,4}, {0} modulo 7; check() below re-verifies gaps, nesting and cost.
const W = 1200, H = 400, SANS = 'Arial,Helvetica,sans-serif', INK = '#f4efe2', SOFT = '#c9d6e2';
const colors = ['#f2b134', '#58c4dd'];
const f = (v) => (+v).toFixed(1);
const TAU = [2, 3, 7], COST = [1, 1, 4], PERIOD = 7, VISITS = [[0, 2, 4, 5], [0, 2, 4], [0]], DAYS = 14;
const STOP_COLORS = ['#58c4dd', '#8fd9a8', '#f2b134'];
const visited = (i, day) => VISITS[i].includes(day % PERIOD);
function check() {
  for (let i = 0; i < 3; i++) {
    const days = [];
    for (let d = 0; d < 3 * PERIOD; d++) if (visited(i, d)) days.push(d);
    for (let k = 1; k < days.length; k++) if (days[k] - days[k - 1] > TAU[i]) throw new Error('gap too long for stop ' + i);
    if (i) for (const d of VISITS[i]) if (!VISITS[i - 1].includes(d)) throw new Error('a far visit must pass the nearer stop');
  }
  const num = VISITS.reduce((s, v, i) => s + COST[i] * v.length, 0);
  if (num !== 11 || PERIOD !== 7) throw new Error('cost is not 11/7');
}
const TEXTS = [];
function text(x, y, s, size, color, anchor = 'start', weight = 'normal') {
  if (/[<&]/.test(s)) throw new Error('unescaped: ' + s);
  TEXTS.push({ x, y, n: s.length, size, anchor, weight, s });
  return `<text class="og-hide" x="${f(x)}" y="${f(y)}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
}
const ROAD_Y = 150, DEPOT_X = 60, UNIT = 118;             // one unit of edge cost = 118 px along the road
const stopX = (i) => DEPOT_X + UNIT * COST.slice(0, i + 1).reduce((a, b) => a + b, 0);
function road() {
  let o = `<path d="M${DEPOT_X} ${ROAD_Y}H${f(stopX(2) + 30)}" stroke="#7d8fa0" stroke-width="10" stroke-linecap="round"/>`;
  o += `<path d="M${DEPOT_X} ${ROAD_Y}H${f(stopX(2) + 30)}" stroke="#e9e2cf" stroke-width="1.6" stroke-dasharray="10 9"/>`;
  o += `<rect x="${DEPOT_X - 22}" y="${ROAD_Y - 22}" width="44" height="44" rx="6" fill="#e9e2cf"/>` + text(DEPOT_X, ROAD_Y + 46, 'depot', 17, SOFT, 'middle');
  for (let i = 0; i < 3; i++) {
    const x = stopX(i);
    o += `<circle cx="${f(x)}" cy="${ROAD_Y}" r="15" fill="${STOP_COLORS[i]}" stroke="#10202c" stroke-width="3"/>`;
    o += text(x, ROAD_Y - 26, 'every ' + TAU[i] + ' days', 17, STOP_COLORS[i], 'middle', 'bold');
  }
  for (let i = 0; i < 3; i++) o += text((i ? stopX(i - 1) : DEPOT_X) / 2 + stopX(i) / 2, ROAD_Y + 26, 'cost ' + COST[i], 15, SOFT, 'middle');
  return o;
}
const GX = 132, GY = 214, CW = 41, CH = 30;                // calendar grid: 14 days, one row per stop
function calendar() {
  let o = '';
  for (let d = 0; d < DAYS; d++) o += text(GX + CW * d + CW / 2, GY - 8, String(d + 1), 14, SOFT, 'middle');
  for (let i = 0; i < 3; i++) {
    o += text(GX - 12, GY + CH * i + 21, 'τ = ' + TAU[i], 16, STOP_COLORS[i], 'end', 'bold');
    for (let d = 0; d < DAYS; d++) {
      const on = visited(i, d + 1);
      o += `<rect x="${f(GX + CW * d + 3)}" y="${f(GY + CH * i + 4)}" width="${CW - 6}" height="${CH - 8}" rx="5" fill="${on ? STOP_COLORS[i] : '#ffffff'}" fill-opacity="${on ? 0.95 : 0.07}"/>`;
    }
  }
  return o;
}
function tree() {                                          // the hard case of Theorem 2: a trunk edge, then a star
  const cx = 1000, root = [cx, 150], hub = [cx, 232];
  let o = `<path d="M${root[0]} ${root[1]}L${hub[0]} ${hub[1]}" stroke="#e9e2cf" stroke-width="7"/>`;
  const leaves = [-120, -60, 0, 60, 120].map((dx) => [cx + dx, 300]);
  for (const [x, y] of leaves) o += `<path d="M${hub[0]} ${hub[1]}L${x} ${y}" stroke="#7d8fa0" stroke-width="4"/><circle cx="${x}" cy="${y}" r="11" fill="#f2b134" stroke="#10202c" stroke-width="3"/>`;
  o += `<rect x="${root[0] - 18}" y="${root[1] - 18}" width="36" height="36" rx="5" fill="#e9e2cf"/><circle cx="${hub[0]}" cy="${hub[1]}" r="9" fill="#e9e2cf"/>`;
  return o;
}
function render() {
  let o = road() + calendar() + tree();
  o += text(40, 50, 'Which days should the van go out?', 34, INK, 'start', 'bold');
  o += text(40, 80, 'Each stop must be visited at least once every τ days; a trip to a far stop passes the near ones.', 19, SOFT);
  o += text(GX, 330, 'A cheapest calendar for this road: uneven gaps, 11/7 per day.', 18, INK, 'start', 'bold');
  o += text(GX, 356, 'Exact optimum of this small example; the gaps repeat every 7 days.', 16, SOFT);
  o += text(1000, 118, 'trunk, then a star', 17, SOFT, 'middle');
  o += text(1000, 344, 'road: NP-hard', 21, INK, 'middle', 'bold');
  o += text(1000, 372, 'two-level tree: #P-hard', 21, INK, 'middle', 'bold');
  return o;
}
function checkLabels() {
  const B = TEXTS.map((t) => { const w = t.n * t.size * (t.weight === 'bold' ? 0.56 : 0.5), x0 = t.anchor === 'end' ? t.x - w : t.anchor === 'middle' ? t.x - w / 2 : t.x; return { s: t.s, x0, x1: x0 + w, y0: t.y - 0.74 * t.size, y1: t.y + 0.22 * t.size }; });
  for (const b of B) if (b.x0 < 8 || b.x1 > W - 6 || b.y0 < 6 || b.y1 > H - 4) throw new Error('label leaves the picture: ' + b.s);
  B.forEach((a, i) => B.slice(i + 1).forEach((b) => { if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s); }));
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };
const description = 'Banner. Text: Which days should the van go out? Each stop must be visited at least once every τ days; a trip to a far stop passes the near ones. A road runs right from a depot past three stops, labelled every 2 days, every 3 days and every 7 days, with edge costs 1, 1 and 4. Below, a 14-day calendar with one row per stop shows a cheapest schedule: the nearest stop on days 2, 4, 5, 7, 9, 11, 12 and 14; the middle stop on days 2, 4, 7, 9, 11 and 14; the far stop on days 7 and 14. Caption: A cheapest calendar for this road: uneven gaps, 11/7 per day. Exact optimum of this small example; the gaps repeat every 7 days. On the right, a small tree made of a trunk edge and then a star of five leaves, with the labels road: NP-hard and two-level tree: #P-hard.';
const thumbnailHero = () => {
  check();
  let cells = '';
  for (let i = 0; i < 3; i++) for (let d = 0; d < DAYS; d++) {
    const on = visited(i, d + 1);
    cells += `<rect x="${f(70 + 30 * d)}" y="${f(40 + 46 * i)}" width="24" height="36" rx="4" fill="${on ? STOP_COLORS[i] : '#ffffff'}" fill-opacity="${on ? 0.95 : 0.1}"/>`;
  }
  const labels = TAU.map((t, i) => `<text x="60" y="${f(66 + 46 * i)}" fill="${STOP_COLORS[i]}" font-family="${SANS}" font-size="20" font-weight="bold" text-anchor="end">τ=${t}</text>`).join('');
  return `<div class="eq-label">VISIT EVERY τ DAYS · CHEAPEST CALENDAR</div>
  <svg viewBox="0 0 500 190" style="width:100%;height:auto;border-radius:14px" aria-label="A 14-day calendar with three rows: stops visited at least every 2, 3 and 7 days, with uneven gaps.">${labels}${cells}</svg>
  <div class="note">written proofs · not peer reviewed</div>`;
};
module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
