'use strict';
// Banner for deletion-channel-run-history (DOI 10.5281/zenodo.25110392).
// "This image helps the reader understand" that two strings of bits can be made of exactly the same runs (blocks of equal
// bits) placed in a different order, that any input close enough to the capacity of the deletion channel must still give
// them different probabilities (which no source with independent run lengths does), and that in the channel itself bits
// simply go missing.
// Sources, asserted by check():
// - The two long rows are the witness words of Theorem 4 and Figure 3: U = w 101101 w and V = w 101011 w with
//   w = 00100 00100 00100, 36 cells each. Their interiors have runs 1,0,11,0,1 and 1,0,1,0,11: the same runs, symbol by
//   symbol, in a different order. check() rebuilds both words, compares their run multisets, and recomputes the exact
//   witness ratio e^Delta = 156250000/600362847 = 2^4 5^10 / (3^6 7^7) < 1 (so V gets more probability than U, which the
//   label "V more likely" states).
// - The third, shorter row is the input of Figure 1, 001110100011 (runs 2,3,1,1,3,2), with the two deleted bits (the middle of
//   the run of three and the lone 1) drawn as crossed-out empty cells; check() confirms that the survivors are the output
//   of Figure 1, 0011000011.
// Colours follow runs, not bits: in the framed interior each run keeps its colour in both rows (singleton 1 amber,
// singleton 0 rose, the double 11 mint), so the eye sees the same blocks in a different order. Thin brackets mark runs.
// House layout: headline, plain statement and caveat on the left (all claims from the release page), the scene rescaled
// on the right with short labels. All text goes through text() (class og-hide, hidden on the social card).
// Reference: house style of earlier banners (dark ground, soft ink, one readable relationship over exact structure).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const W = 1200, H = 400;
const f = (v) => (Math.round(v * 10) / 10).toString();
const op = (v) => (Math.round(v * 1000) / 1000).toString();
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

const OMEGA = '00100'.repeat(3);
const U = OMEGA + '101101' + OMEGA, V = OMEGA + '101011' + OMEGA;
const FIG1_IN = '001110100011', FIG1_DEL = [3, 6], FIG1_OUT = '0011000011';
const runs = (w) => w.match(/0+|1+/g);

function check() {
  if (U.length !== 36 || V.length !== 36 || U === V) throw new Error('witness words');
  if (U !== '001000010000100' + '101101' + '001000010000100') throw new Error('U as printed');
  const key = (w) => runs(w).sort().join(',');
  if (key(U) !== key(V)) throw new Error('U and V must have the same runs, symbol by symbol');
  if (runs(U.slice(15, 21)).join(',') !== '1,0,11,0,1' || runs(V.slice(15, 21)).join(',') !== '1,0,1,0,11') throw new Error('interior runs');
  const num = 2n ** 4n * 5n ** 10n, den = 3n ** 6n * 7n ** 7n;
  if (num !== 156250000n || den !== 600362847n || !(num < den)) throw new Error('witness ratio');
  if (runs(FIG1_IN).map((r) => r.length).join(',') !== '2,3,1,1,3,2') throw new Error('Figure 1 runs');
  const out = [...FIG1_IN].filter((_, i) => !FIG1_DEL.includes(i)).join('');
  if (out !== FIG1_OUT) throw new Error('Figure 1 output');
  return true;
}

// Geometry of the scene. The default is the full-width layout used by the thumbnail; the banner passes BANNER.
// k scales offsets and corner radii, sw scales stroke widths.
function geometry(cell, pitch, cx, yU, yV, yL, sw) {
  return { cell, pitch, x0: cx - (35 * pitch + cell) / 2, lx: cx - (11 * pitch + cell) / 2, yU, yV, yL, k: cell / 26, sw };
}
const THUMB = Object.assign(geometry(26, 30, W / 2, 112, 196, 300, 1), { glowCx: '50%', lostOp: 1 });
const BANNER = Object.assign(geometry(15, 17.5, 840, 118, 166, 284, 0.8), { glowCx: '70%', lostOp: 2 });

// Run-based colouring of a 36-cell word: flank cells subdued; interior runs coloured by run type.
function cellStyle(word, i) {
  const inInterior = i >= 15 && i < 21;
  if (!inInterior) return word[i] === '1' ? { fill: ink, op: 0.5 } : { fill: dim, op: 0.13 };
  const rs = runs(word.slice(15, 21)); let pos = 15;
  for (const r of rs) {
    if (i < pos + r.length) return r === '11' ? { fill: MINT, op: 0.95 } : r === '1' ? { fill: AMBER, op: 0.92 } : { fill: ROSE, op: 0.55 };
    pos += r.length;
  }
  throw new Error('cell');
}

function row(word, x0, y, G) {
  const { cell, pitch, k, sw } = G;
  let o = '';
  for (let i = 0; i < word.length; i++) {
    const c = cellStyle(word, i), x = x0 + i * pitch;
    o += `<rect x="${f(x)}" y="${f(y)}" width="${f(cell)}" height="${f(cell)}" rx="${f(3 * k)}" fill="${c.fill}" fill-opacity="${c.op}" stroke="${ink}" stroke-opacity="0.22" stroke-width="${f(1 * sw)}"/>`;
  }
  // brackets over runs
  let pos = 0;
  for (const r of runs(word)) {
    const a = x0 + pos * pitch + 2 * k, b = x0 + (pos + r.length - 1) * pitch + cell - 2 * k, yb = y - 9 * k;
    const interior = pos >= 15 && pos < 21;
    const col = interior ? (r === '11' ? MINT : r === '1' ? AMBER : ROSE) : dim;
    const op = interior ? 0.9 : 0.35;
    o += `<path d="M${f(a)} ${f(yb + 5 * k)}V${f(yb)}H${f(b)}V${f(yb + 5 * k)}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${f(1.4 * sw)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    pos += r.length;
  }
  return o;
}

// The faint Figure 1 row: deleted cells are empty, dashed and crossed out.
function lostRow(x0, y, G) {
  const { cell, pitch, k, sw, lostOp: q } = G;
  let o = '';
  for (let i = 0; i < FIG1_IN.length; i++) {
    const x = x0 + i * pitch;
    if (FIG1_DEL.includes(i)) {
      o += `<rect x="${f(x)}" y="${f(y)}" width="${f(cell)}" height="${f(cell)}" rx="${f(3 * k)}" fill="none" stroke="${ROSE}" stroke-opacity="${op(0.45 * q)}" stroke-width="${f(1.2 * sw)}" stroke-dasharray="${f(3 * k)} ${f(3 * k)}"/>`;
      o += `<path d="M${f(x + 5 * k)} ${f(y + 5 * k)}L${f(x + cell - 5 * k)} ${f(y + cell - 5 * k)}M${f(x + cell - 5 * k)} ${f(y + 5 * k)}L${f(x + 5 * k)} ${f(y + cell - 5 * k)}" stroke="${ROSE}" stroke-opacity="${op(Math.min(1, 0.7 * q))}" stroke-width="${f(2 * sw)}" stroke-linecap="round"/>`;
    } else {
      const one = FIG1_IN[i] === '1';
      o += `<rect x="${f(x)}" y="${f(y)}" width="${f(cell)}" height="${f(cell)}" rx="${f(3 * k)}" fill="${one ? ink : dim}" fill-opacity="${op((one ? 0.22 : 0.07) * q)}" stroke="${ink}" stroke-opacity="${op(0.12 * q)}" stroke-width="${f(1 * sw)}"/>`;
    }
  }
  let pos = 0;
  for (const r of runs(FIG1_IN)) {
    const a = x0 + pos * pitch + 2 * k, b = x0 + (pos + r.length - 1) * pitch + cell - 2 * k, yb = y - 8 * k;
    o += `<path d="M${f(a)} ${f(yb + 4 * k)}V${f(yb)}H${f(b)}V${f(yb + 4 * k)}" fill="none" stroke="${dim}" stroke-opacity="${op(0.22 * q)}" stroke-width="${f(1.2 * sw)}"/>`;
    pos += r.length;
  }
  return o;
}

function scene(id, s = 1, G = THUMB) {
  const { cell, pitch, x0, lx, yU, yV, yL, k } = G;
  let o = `<defs><radialGradient id="${id}-glow" cx="${G.glowCx}" cy="45%" r="55%"><stop offset="0" stop-color="${MINT}" stop-opacity="0.10"/><stop offset="1" stop-color="${GROUND}" stop-opacity="0"/></radialGradient></defs>`;
  o += `<rect width="${W}" height="${H}" fill="url(#${id}-glow)"/>`;
  // frame around the interior of both words, as in Figure 3
  const fx = x0 + 15 * pitch - 7 * k, fw = 5 * pitch + cell + 14 * k;
  o += `<rect x="${f(fx)}" y="${f(yU - 22 * k)}" width="${f(fw)}" height="${f(yV + cell + 12 * k - (yU - 22 * k))}" rx="${f(10 * k)}" fill="${MINT}" fill-opacity="0.04" stroke="${MINT}" stroke-opacity="0.45" stroke-width="${f(1.4 * s)}"/>`;
  o += row(U, x0, yU, G) + row(V, x0, yV, G);
  o += lostRow(lx, yL, G);
  return o;
}

// Labels naming the objects and the relationship, placed from the banner geometry.
function labels(G) {
  const { cell, pitch, x0, lx, yU, yV, yL, k } = G;
  const mid = x0 + (35 * pitch + cell) / 2;
  const flankL = x0 + (14 * pitch + cell) / 2, flankR = x0 + 21 * pitch + (14 * pitch + cell) / 2;
  const top = yU - 22 * k - 11, below = yV + cell + 12 * k;
  let o = '';
  o += text(f(flankL), f(top), 'two 36-bit words', 13, dim, 'middle', 'bold');
  o += text(f(mid), f(top), 'same runs, different order', 13, MINT, 'middle', 'bold');
  o += text(f(flankR), f(top), 'identical flanks', 12.5, dim, 'middle');
  o += text(f(x0 - 12), f(yU + cell / 2 + 4.5), 'U', 13, ink, 'end', 'bold');
  o += text(f(x0 - 12), f(yV + cell / 2 + 4.5), 'V', 13, ink, 'end', 'bold');
  o += text(f(mid), f(below + 24), 'a source with independent run lengths: U and V equally likely', 13, ink, 'middle');
  o += text(f(mid), f(below + 44), 'any input close enough to capacity: V more likely than U', 13, AMBER, 'middle', 'bold');
  const del = FIG1_DEL.map((i) => lx + i * pitch + cell / 2);
  o += text(f(lx - 14), f(yL + cell / 2 + 4.5), 'runs: blocks of equal bits', 12.5, dim, 'end');
  o += text(f((del[0] + del[1]) / 2), f(yL + cell + 22), 'in the channel, bits vanish without trace', 13, ROSE, 'middle', 'bold');
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Optimal inputs must', 32, ink, 'start', 'bold');
  s += text(40, 108, 'remember past runs', 32, ink, 'start', 'bold');
  s += text(40, 152, 'A deletion channel loses bits without trace. Any', 15, ink);
  s += text(40, 173, 'input close enough to capacity must favour one of', 15, ink);
  s += text(40, 194, 'two words with the same runs in a different order,', 15, ink);
  s += text(40, 215, 'which no source with independent run lengths does.', 15, ink);
  s += text(40, 236, 'Remembering a fixed number of past run lengths', 15, ink);
  s += text(40, 257, 'narrows the gap to capacity but does not close it.', 15, ink);
  s += text(40, 316, 'A proposed proof, not peer reviewed. All results are', 12, dim);
  s += text(40, 332, 'limits as the deletion rate tends to zero; constants are', 12, dim);
  s += text(40, 348, 'not explicit, so no capacity bound at a fixed rate follows.', 12, dim);
  s += scene('dch', 1, BANNER);
  s += labels(BANNER);
  return s;
};

const description = 'Banner for a paper on how much run history an input to the binary deletion channel needs. Headline: Optimal inputs must remember past runs. Text: a deletion channel loses bits without trace; any input close enough to capacity must favour one of two words with the same runs in a different order, which no source with independent run lengths does; remembering a fixed number of past run lengths narrows the gap to capacity but does not close it. A note says that this is a proposed proof, not peer reviewed, that all results are limits as the deletion rate tends to zero, and that the constants are not explicit, so no capacity bound at a fixed rate follows. On the right, two long rows of 36 small square cells, labelled U and V and "two 36-bit words", sit one above the other. They are the two witness words of the paper: their outer flanks, labelled "identical flanks", match cell for cell in pale and faint cells, and a softly framed middle section, labelled "same runs, different order", holds the same coloured blocks in a different order. In the upper row the blocks read amber, rose, a mint double block, rose, amber; in the lower row amber, rose, amber, rose and then the mint double block. Thin brackets over each row mark the runs. Below the rows, one label reads "a source with independent run lengths: U and V equally likely" and a second, in amber, reads "any input close enough to capacity: V more likely than U". Lower down, a shorter row of twelve cells, the input of the paper\'s first figure, has two cells drawn as dashed empty squares crossed out; a label on its left reads "runs: blocks of equal bits" and one beneath it, in rose, reads "in the channel, bits vanish without trace". The only number shown is the word length, 36.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DELETION CHANNEL · KANORIA–MONTANARI CONJECTURE</div>
  <svg viewBox="300 60 600 300" style="width:100%;height:200px" aria-label="Two rows of small square cells with identical flanks and the same coloured blocks in a different order in a framed middle section, above a faint row with two crossed-out missing cells."><rect x="300" y="60" width="600" height="300" fill="${GROUND}"/>${scene('dct', 1)}</svg>
  <div class="eq">same runs, different order</div>
  <div class="note">proposed proof · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
