'use strict';
// Banner for douglas-rachford-smooth-residual-bound.
// "This image helps the reader understand" that with a smooth term, relaxed Douglas-Rachford splitting keeps the exact
// proximal-point worst-case bound for relaxation up to 11/10 (proved), loses it from 2797/2000 = 1.3985 (explicit examples),
// while the proximal point method keeps it up to sqrt 2; between 1.1 and 1.3985 the question is open.
// Layout: house banner layout (structure of tools/discoveries-groups-art.js and tools/one-queue-first-art.js): two-line
// headline, plain statement and caveat on the left; on the right a labelled status diagram along the relaxation axis.
// Source: Figure 1 of the paper (figures/fig_status.pdf, drawn by figures/make_figures.py), Theorem 2.1 (11/10),
// Theorem 2.2 (2797/2000), the proximal-point theorem of Wang, Ma, Yang and Zhou (sqrt 2) and the numerical threshold
// 1.3969 of Section 9 (data/pep_map.json). check() verifies these numbers and their order.
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const GREEN = '#7fc8a0', GREY = '#8d8796', ROSE = '#f2a7c3', AMBER = '#f0c987';
const colors = [GREEN, GREY, ROSE];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const PROVED = 11 / 10, FAILS = 2797 / 2000, NUMERIC = 1.3969, PPA = Math.SQRT2, LMAX = 2;
const f = (v) => (+v).toFixed(1);

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

function check() {
  if (Math.abs(FAILS - 1.3985) > 1e-12) throw new Error('2797/2000');
  if (!(0 < PROVED && PROVED < NUMERIC && NUMERIC < FAILS && FAILS < PPA && PPA < LMAX)) throw new Error('order of thresholds');
  if (Math.abs(PPA - 1.41421356) > 1e-8) throw new Error('sqrt 2');
  // the bound itself: lambda^2 D^2 / [1+(N-1) lambda]^2 reduces to lambda^2 D^2 at N = 1 and to D^2/N^2 at lambda = 1
  const bound = (N, l) => (l * l) / (1 + (N - 1) * l) ** 2;
  if (Math.abs(bound(1, 1.1) - 1.21) > 1e-12 || Math.abs(bound(4, 1) - 1 / 16) > 1e-12) throw new Error('bound formula');
  return true;
}

// ---- status diagram ----
const A = { x0: 548, x1: 1148 };
const X = (l) => A.x0 + ((A.x1 - A.x0) * l) / LMAX;
const BAR = 30, Y1 = 150, Y2 = 262;
function bars(w = 1) {
  let o = '';
  const seg = (a, b, y, col, op = 1) => `<rect x="${f(X(a))}" y="${y}" width="${f(X(b) - X(a))}" height="${BAR}" fill="${col}" fill-opacity="${op}"/>`;
  o += seg(0, PROVED, Y1, GREEN) + seg(PROVED, FAILS, Y1, GREY, 0.75) + seg(FAILS, LMAX, Y1, ROSE);
  o += seg(0, PPA, Y2, GREEN) + seg(PPA, LMAX, Y2, ROSE);
  o += `<line x1="${f(X(NUMERIC))}" y1="${Y1 - 6}" x2="${f(X(NUMERIC))}" y2="${Y1 + BAR + 6}" stroke="${AMBER}" stroke-width="${2.2 * w}" stroke-dasharray="3 2"/>`;
  return o;
}
function diagram() {
  let o = text((A.x0 + A.x1) / 2, 40, 'Does the exact worst-case bound hold? (by relaxation)', 13, ink, 'middle', 'bold');
  o += text(A.x0, Y1 - 12, 'Smooth term plus convex term (this paper)', 12.5, ink, 'start', 'bold');
  o += text(A.x0, Y2 - 12, 'Proximal point method (no smooth term; known)', 12.5, ink, 'start', 'bold');
  o += bars();
  o += text(X(PROVED / 2), Y1 + 20, 'proved', 13, GROUND, 'middle', 'bold');
  o += text(X((PROVED + FAILS) / 2), Y1 + 20, 'open', 13, GROUND, 'middle', 'bold');
  o += text(X((FAILS + LMAX) / 2), Y1 + 20, 'fails (exact examples)', 13, GROUND, 'middle', 'bold');
  o += text(X(PPA / 2), Y2 + 20, 'proved (Wang et al.)', 13, GROUND, 'middle', 'bold');
  o += text(X((PPA + LMAX) / 2), Y2 + 20, 'fails', 13, GROUND, 'middle', 'bold');
  // numerical threshold label, above the top bar's open segment
  o += text(X(NUMERIC) - 4, Y1 + BAR + 22, 'numerically ≈ 1.397', 11.5, AMBER, 'end');
  // axis
  const ya = 318;
  o += `<line x1="${A.x0}" y1="${ya}" x2="${A.x1}" y2="${ya}" stroke="${dim}" stroke-width="1.3"/>`;
  for (const [l, s, dy, anc] of [[0, '0', 0, 'middle'], [1, '1', 0, 'middle'], [PROVED, '1.1', 0, 'middle'], [FAILS, '1.398', 0, 'end'], [PPA, '√2', 0, 'start'], [LMAX, '2', 0, 'middle']]) {
    o += `<line x1="${f(X(l))}" y1="${ya}" x2="${f(X(l))}" y2="${ya + 6}" stroke="${dim}" stroke-width="1.2"/>`;
    o += `<line x1="${f(X(l))}" y1="${Y1}" x2="${f(X(l))}" y2="${ya}" stroke="${dim}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 3"/>`;
    o += text(f(X(l) + (anc === 'end' ? -1 : anc === 'start' ? 3 : 0)), ya + 21 + dy, s, 12.5, dim, anc);
  }
  o += text((A.x0 + A.x1) / 2, ya + 44, 'relaxation λ (common ADMM defaults are about 1.5 to 1.6)', 12, dim, 'middle');
  return o;
}

// every label inside the image and inside its column (generous Arial widths)
function checkLabels() {
  if (!TEXTS.length) render();
  for (const t of TEXTS) {
    const w = t.s.length * t.size * (t.weight === 'bold' ? 0.58 : 0.53);
    const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x, x1 = x0 + w;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 8 || t.y + 0.25 * t.size > H - 8) throw new Error('label leaves the image: ' + t.s);
    const col = t.x < 500 ? [8, 515] : [520, W - 8];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // labels inside bars must fit their segment
  const fit = [['proved', 0, PROVED], ['open', PROVED, FAILS], ['fails (exact examples)', FAILS, LMAX], ['proved (Wang et al.)', 0, PPA], ['fails', PPA, LMAX]];
  for (const [s, a, b] of fit) if (s.length * 13 * 0.58 > X(b) - X(a) - 6) throw new Error('bar label too wide: ' + s);
}

function render() {
  let s = '';
  s += text(40, 72, 'A smooth term costs nothing,', 28, ink, 'start', 'bold');
  s += text(40, 108, 'up to a point', 28, ink, 'start', 'bold');
  s += text(40, 152, 'Douglas–Rachford splitting and ADMM are stopped', 15, ink);
  s += text(40, 173, 'when successive iterates stop changing. For the', 15, ink);
  s += text(40, 194, 'proximal point method the exact worst case of that', 15, ink);
  s += text(40, 215, 'change is known. The same exact bound holds with a', 15, ink);
  s += text(40, 236, 'smooth term for relaxation up to 1.1, at every', 15, ink);
  s += text(40, 257, 'iteration count. Explicit three-dimensional', 15, ink);
  s += text(40, 278, 'examples break it from relaxation 1.3985.', 15, ink);
  s += text(40, 322, 'Between 1.1 and 1.3985 the question is open.', 12, dim);
  s += text(40, 338, 'AI-assisted; internally checked; not peer reviewed.', 12, dim);
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a paper on worst-case stopping behaviour of Douglas–Rachford splitting and ADMM. Headline: A smooth term costs nothing, up to a point. Text: these methods are stopped when successive iterates stop changing; for the proximal point method the exact worst case of that change is known; the same exact bound holds with a smooth term for relaxation up to 1.1, at every iteration count, and explicit three-dimensional examples break it from relaxation 1.3985. A note says the range between 1.1 and 1.3985 is open, and that the work is AI-assisted, internally checked and not peer reviewed. On the right, following Figure 1 of the paper, two horizontal bars along the relaxation axis from 0 to 2. The upper bar, "Smooth term plus convex term (this paper)", is green and labelled "proved" up to 1.1, grey and labelled "open" up to 1.398, and pink and labelled "fails (exact examples)" beyond; a dashed amber mark inside the open part is labelled "numerically ≈ 1.397". The lower bar, "Proximal point method (no smooth term; known)", is green and labelled "proved (Wang et al.)" up to the square root of 2 and pink and labelled "fails" beyond. The axis notes that common ADMM defaults are about 1.5 to 1.6.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DOUGLAS–RACHFORD · ADMM · EXACT WORST CASE</div>
  <svg viewBox="530 120 640 190" style="width:100%;height:200px" aria-label="Two horizontal bars along the relaxation axis. Upper bar: green to 1.1, grey to about 1.4, pink beyond. Lower bar: green to the square root of 2, pink beyond."><rect x="530" y="120" width="640" height="190" fill="${GROUND}"/>${bars(1.5)}</svg>
  <div class="eq">proved up to 1.1 · fails from 1.3985</div>
  <div class="note">exact bound with a smooth term · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
