'use strict';
// Banner for stones-turned.
// "This image helps the reader understand" what the report follows up: the 89 recommendations of No Stone Unturned
// (2012), one numbered stone each in the order of the review, filled by the government's reply of 2013 and ringed in
// gold where this report looks into the subject. Most have no ring, which is the honest measure of its scope.
// Source: Annex A of the report (evidence/statements.jsonl, C1-R01 to C1-R89): the opening words of each reply give the
// class, and the chapter column gives the ring. The report's Chapter 1 gives 81 accepted in full or in part.
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right). The stones'
// small offsets and tilts are decoration from a fixed seed and carry no meaning.
// a accepted, p accepted in part, r rejected, d left to the Spending Round; a capital means examined in this report.
const REPLY = 'AAaAAPaappRAppAAPapAaaaAaaaapaaaApaapaaaaaaappapaappaaPaAarRAaRPaaaaAapArapaapadDAdaaapaa';
const ink = '#f4f0e8', dim = '#d3cfc6';
const FILL = { a: '#e4ded0', p: '#9db594', r: '#d08073', d: 'none' };
const GOLD = '#e8c15a';
const colors = [FILL.p, GOLD, FILL.a];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const count = (c) => [...REPLY].filter((x) => x.toLowerCase() === c).length;
const EXAMINED = [...REPLY].filter((x) => x !== x.toLowerCase()).length;
function check() {
  if (REPLY.length !== 89) throw new Error('89 recommendations expected');
  if (count('a') + count('p') !== 81) throw new Error('the reply accepted 81 in full or in part');
  if (count('a') !== 60 || count('p') !== 21 || count('r') !== 5 || count('d') !== 3 || EXAMINED !== 23) throw new Error('counts differ from Annex A');
}

function rng(seed) { // mulberry32, for the decorative offsets only
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const TEXTS = [];
function text(x, y, s, size, color, weight = 'normal', col = 'L') {
  TEXTS.push({ x, y, s, size, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}">${esc(s)}</text>`;
}

// the stones: cols per row, origin, steps and scale; numbers optional (the thumbnail leaves them out)
function stones(cols, x0, y0, dx, dy, sc, numbers) {
  const r = rng(2012), u = (lo, hi) => lo + (hi - lo) * r();
  let o = '';
  [...REPLY].forEach((code, i) => {
    const k = code.toLowerCase(), ring = code !== k, row = Math.floor(i / cols);
    const cx = x0 + (i % cols) * dx + (row % 2 ? dx / 2 : 0) + u(-3, 3) * sc, cy = y0 + row * dy + u(-3, 3) * sc;
    const rx = u(16, 19) * sc, ry = u(12.5, 15) * sc, tilt = u(-18, 18);
    o += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(tilt)})">`;
    o += `<ellipse cx="${f(2 * sc)}" cy="${f(3.5 * sc)}" rx="${f(rx)}" ry="${f(ry)}" fill="#000" opacity="0.22"/>`;
    o += k === 'd'
      ? `<ellipse rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${FILL.a}" stroke-width="${f(1.6 * sc)}" stroke-dasharray="${f(3 * sc)} ${f(3 * sc)}"/>`
      : `<ellipse rx="${f(rx)}" ry="${f(ry)}" fill="${FILL[k]}"/><ellipse cx="${f(-0.25 * rx)}" cy="${f(-0.3 * ry)}" rx="${f(0.5 * rx)}" ry="${f(0.42 * ry)}" fill="#fff" opacity="0.13"/>`;
    if (ring) o += `<ellipse rx="${f(rx + 4.5 * sc)}" ry="${f(ry + 4.5 * sc)}" fill="none" stroke="${GOLD}" stroke-width="${f(2.6 * sc)}"/>`;
    o += '</g>';
    if (numbers) o += `<text class="og-hide" x="${f(cx)}" y="${f(cy + 3.7 * sc)}" text-anchor="middle" font-family="${SANS}" font-size="${f(10.5 * sc)}" font-weight="bold" fill="${k === 'd' ? FILL.a : '#1d2a2c'}">${i + 1}</text>`;
  });
  return o;
}

function render() {
  const X = 40;
  let s = '';
  s += text(X, 62, 'What became of the 89', 30, ink, 'bold');
  s += text(X, 98, 'growth proposals of 2012?', 30, ink, 'bold');
  s += text(X, 130, 'Heseltine’s No Stone Unturned, followed up', 17, FILL.p);
  s += text(X, 166, 'The government accepted 81, in full or in part.', 17, ink);
  const key = [['a', `${count('a')} accepted`, 0, 0], ['p', `${count('p')} in part`, 170, 0], ['r', `${count('r')} rejected`, 0, 1], ['d', `${count('d')} deferred`, 170, 1]];
  for (const [k, label, ox, row] of key) {
    const y = 200 + 28 * row;
    s += k === 'd' ? `<ellipse cx="${X + 11 + ox}" cy="${y - 6}" rx="10" ry="7.5" fill="none" stroke="${FILL.a}" stroke-width="1.6" stroke-dasharray="3 3"/>`
      : `<ellipse cx="${X + 11 + ox}" cy="${y - 6}" rx="10" ry="7.5" fill="${FILL[k]}"/>`;
    s += text(X + 30 + ox, y, label, 16, ink);
  }
  s += `<ellipse cx="${X + 11}" cy="262" rx="11" ry="8.5" fill="none" stroke="${GOLD}" stroke-width="2.6"/>`;
  s += text(X + 30, 268, `${EXAMINED} looked into in this report`, 16, GOLD, 'bold');
  ['Accepted does not mean carried out, or that it worked. The other',
    `${89 - EXAMINED} are listed in the report but not assessed. Written with`,
    'artificial intelligence; not peer reviewed.'].forEach((l, i) => { s += text(X, 316 + 18 * i, l, 13, dim); });
  s += stones(12, 530, 43, 53, 45, 1, true);
  return s;
}

// no DOM here: a conservative width table for Arial keeps labels inside the image and the left column
const WIDE = { i: 0.24, l: 0.24, j: 0.24, t: 0.3, f: 0.3, r: 0.35, ' ': 0.28, ',': 0.28, '.': 0.28, ';': 0.28, m: 0.84, w: 0.74, M: 0.84, W: 0.95 };
function checkLabels() {
  for (const t of TEXTS) {
    const w = [...t.s].reduce((a, c) => a + (WIDE[c] ?? (/[A-Z]/.test(c) ? 0.7 : 0.57)), 0) * t.size;
    if (t.x + w > 484) throw new Error(`label leaves the left column: ${t.s} (${f(t.x + w)})`);
    if (t.y + 0.3 * t.size > H - 4 || t.y - t.size < 6) throw new Error('label leaves the image: ' + t.s);
  }
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for Stones Turned, a report that follows up No Stone Unturned, the review of growth policy written by Michael Heseltine in 2012. Headline: What became of the 89 growth proposals of 2012? On the right are 89 numbered stones, one for each recommendation in the order of the review, coloured by the reply that the government gave in 2013: 60 accepted, 21 accepted in part, 5 rejected and 3 left to the Spending Round. Gold rings mark the 23 that the report looks into. Accepted does not mean carried out, or that it worked. The report was written with artificial intelligence and is not peer reviewed.';

// Thumbnail hero: the same 89 stones without numbers.
const thumbnailHero = () => {
  check();
  return `<div class="eq-label">HESELTINE’S 89 PROPOSALS OF 2012</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:230px" aria-label="Eighty-nine stones, one for each recommendation of 2012: 60 accepted, 21 in part, 5 rejected and 3 deferred by the government, with gold rings on the 23 that this report looks into.">${stones(12, 26, 22, 44, 37, 0.82, false)}</svg>
  <div class="eq" style="font-size:27px;line-height:1.3">81 accepted, in full or in part</div>
  <div class="note">gold ring: looked into here · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
