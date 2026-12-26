#!/usr/bin/env node
'use strict';
// One dot per work in Kimball Martin's December 2026 list of declared
// AI-generated mathematics (4,002); lit dots are the 688 for which it records a
// later work that uses, extends, explains or checks them. Counts are exact;
// which dots are lit is arbitrary (seeded shuffle).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const { palettes } = require('./banner-palettes');
const slug = 'second-hand-mathematics', name = 'plum', [bg1, bg2] = palettes[name];
const COLS = 87, ROWS = 46, LIT = 688, STEP = 8, X0 = 492, Y0 = 20;
let state = 20261226;
const random = () => {
  state = (state + 0x6D2B79F5) | 0;
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const order = Array.from({ length: COLS * ROWS }, (_, i) => i);
for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [order[i], order[j]] = [order[j], order[i]];
}
const dots = list => list.sort((a, b) => a - b)
  .map(i => `M${X0 + (i % COLS) * STEP} ${Y0 + Math.floor(i / COLS) * STEP}h0`).join('');
const lit = order.slice(0, LIT), unlit = order.slice(LIT);
if (lit.length + unlit.length !== 4002) throw new Error('dot count must be 4,002');
const text = (y, s, size, fill, weight = 400) =>
  `<text x="44" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}">${s}</text>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" role="img" aria-labelledby="title desc" data-banner-palette="${name}">
<title id="title">4,002 mathematical works made by AI, 688 followed up</title>
<desc id="desc">A field of 4,002 dots, one for each work in Kimball Martin's December 2026 list of declared AI-generated mathematics. 688 are lit: those for which the list records a later work that uses, extends, explains or checks them.</desc>
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs>
<rect width="1200" height="400" fill="url(#bg)"/>
<g fill="none" stroke-linecap="round"><path stroke="#b9a5c9" stroke-opacity=".42" stroke-width="4" d="${dots(unlit)}"/><path stroke="#ffc861" stroke-width="6.4" d="${dots(lit)}"/></g>
<g font-family="Arial,Helvetica,sans-serif">
${text(112, '4,002', 96, '#fff9ed', 700)}${text(160, 'mathematical works', 38, '#e4d9ec')}${text(203, 'made by AI', 38, '#e4d9ec')}
${text(312, '688', 96, '#ffc861', 700)}${text(360, 'followed up so far', 38, '#e4d9ec')}
</g></svg>\n`;
fs.writeFileSync(path.join(root, 'assets/articles', `${slug}-banner.svg`), svg);
fs.writeFileSync(path.join(root, 'articles', slug, 'art-palette.json'), JSON.stringify({
  slug, palette: name, colors: [bg1, bg2],
  allocation: 'Next in the article rotation after bronze.',
  reference: 'finite-sample-affine-diversification'
}, null, 2) + '\n');
