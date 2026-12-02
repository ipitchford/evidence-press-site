'use strict';
// Banner for consecutive-pattern-popularity-deletion (DOI 10.5281/zenodo.24735020).
// "This image helps the reader understand" that forbidding a pattern which is almost never seen per position can still
// change every frequency: in the width-four class of Theorem 3.2 the shape 1243 has popularity zero, yet deleting it
// moves the popularity of the increasing shape 1234 from 1/2 to 1/3 (|A_n(P)| = n before, 3 after), because 1243 occurs
// once in almost every member (probability t/(t + 3) -> 1; remark after Theorem 3.2).
// Reference: finite-sample-affine-diversification (one shared structure, colour and restrained labels).
const ink = '#f4f0e8', dim = '#b9b2a4';
const UP = '#f0c987', RARE = '#f2a7b5', OTHER = '#9fd3ff';
const colors = [UP, OTHER, RARE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
// Popularities from Theorem 3.2: before (class P) and after deleting 1243 (class P').
const BEFORE = [['1234', 1 / 2, UP], ['1243', 0, RARE], ['1324', 1 / 4, OTHER], ['2143', 1 / 4, OTHER]];
const AFTER = [['1234', 1 / 3, UP], ['1324', 1 / 3, OTHER], ['2143', 1 / 3, OTHER]];
function check() {
  const sum = (a) => a.reduce((s, r) => s + r[1], 0);
  if (Math.abs(sum(BEFORE) - 1) > 1e-12 || Math.abs(sum(AFTER) - 1) > 1e-12) throw new Error('popularities sum to one');
}

function bars(X0, base, H, rows, small = false) {
  const w = small ? 46 : 38, gap = small ? 22 : 18;
  let s = `<path d="M${X0 - 8} ${base}L${X0 + rows.length * (w + gap) - gap + 8} ${base}" stroke="${dim}" stroke-opacity="0.6" stroke-width="1.5"/>`;
  rows.forEach(([lab, v, c], i) => {
    const x = X0 + i * (w + gap), h = v * H;
    if (v === 0) s += `<rect x="${x}" y="${base - 6}" width="${w}" height="6" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 3"/>`;
    else s += `<rect x="${x}" y="${f(base - h)}" width="${w}" height="${f(h)}" fill="${c}" fill-opacity="0.85"/>`;
    if (!small) {
      s += text(x + w / 2, base + 20, lab, 14, c, 'middle', 'bold');
      s += text(x + w / 2, f(base - h - 8), v === 0 ? '0' : v === 0.5 ? '1/2' : v === 0.25 ? '1/4' : '1/3', 14, ink, 'middle');
    }
  });
  return s;
}

function panel(X0, Y0, small = false) {
  const H = small ? 300 : 280, base = Y0 + (small ? 170 : 160);
  let s = bars(X0, base, H, BEFORE, small);
  const ax = X0 + (small ? 290 : 240);
  s += `<path d="M${ax} ${base - 70}L${ax + 60} ${base - 70}M${ax + 50} ${base - 78}L${ax + 60} ${base - 70}L${ax + 50} ${base - 62}" fill="none" stroke="${RARE}" stroke-width="${small ? 4 : 2.5}"/>`;
  s += bars(ax + 90, base, H, AFTER, small);
  if (!small) {
    s += text(ax + 30, base - 84, 'forbid 1243', 15, RARE, 'middle', 'bold');
    s += text(X0 - 8, Y0 - 6, 'class P: n members', 14, dim);
    s += text(ax + 82, Y0 - 6, 'class P′: 3 members', 14, dim);
    s += text(X0 - 8, base + 48, 'popularity of each width-four shape (Theorem 3.2)', 13, dim);
  }
  return s;
}

// A typical member: a long increasing run with one 1243 window highlighted.
function strip(X0, Y0) {
  const vals = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 11, 13, 14];
  let s = '', pts = vals.map((v, i) => [X0 + i * 26, Y0 + 70 - v * 4.6]);
  s += `<rect x="${f(pts[8][0] - 9)}" y="${f(Y0 + 2)}" width="${f(pts[11][0] - pts[8][0] + 18)}" height="66" rx="6" fill="${RARE}" fill-opacity="0.16" stroke="${RARE}" stroke-width="1.5"/>`;
  s += `<path d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('')}" fill="none" stroke="${UP}" stroke-width="2"/>`;
  pts.forEach(([x, y], i) => { s += `<circle cx="${f(x)}" cy="${f(y)}" r="4" fill="${i >= 8 && i <= 11 ? RARE : UP}"/>`; });
  s += text(X0, Y0 + 92, 'one 1243 window per member: rare per position, present in almost every member', 13, dim);
  return s;
}

const draw = () => {
  check();
  let s = text(48, 70, 'Forbid a pattern that almost never shows up', 30, ink, 'start', 'bold');
  s += text(48, 106, 'and every frequency moves: 1/2 → 1/3', 26, UP, 'start', 'bold');
  s += text(48, 138, 'width four fails; at width three the rule holds', 17, dim);
  s += strip(56, 190);
  s += text(48, 340, 'one open width-three class: 4/π² of triples run downhill', 15, ink);
  s += panel(700, 96);
  return s;
};

const description = 'Banner for a paper on popularities of consecutive patterns in permutations. Headline: Forbid a pattern that almost never shows up, and every frequency moves: one half to one third; width four fails, at width three the rule holds. A zig-zag strip of a typical member shows a long increasing run with one highlighted 1243 window, captioned rare per position, present in almost every member. The main chart shows the popularities of the width-four shapes in the class of Theorem 3.2: before, 1234 has one half, 1243 has zero (an empty dashed bar), 1324 and 2143 have one quarter each; an arrow labelled forbid 1243 leads to the class with three members, where 1234, 1324 and 2143 each have one third. A footnote says that in one open width-three class 4 over pi squared of triples run downhill.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">POPULARITIES: FORBID 1243</div>
  <svg viewBox="680 0 600 290" style="width:100%;height:230px" aria-label="Bars one half, zero, one quarter, one quarter become three bars of one third">${panel(700, 96, true)}</svg>
  <div class="eq"><span class="hl">1/2 → 1/3</span></div>
  <div class="note">a shape of popularity zero, yet deleting it moves every frequency</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
