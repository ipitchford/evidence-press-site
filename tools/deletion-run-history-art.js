'use strict';
// Banner for deletion-channel-run-history (DOI 10.5281/zenodo.25110392).
// "This image helps the reader understand" that two strings of bits can be made of exactly the same runs (blocks of equal
// bits) placed in a different order, and that an optimal input for the deletion channel must still tell them apart, while
// in the channel itself bits simply go missing.
// Sources, asserted by check():
// - The two long rows are the witness words of Theorem 4 and Figure 3: U = w 101101 w and V = w 101011 w with
//   w = 00100 00100 00100, 36 cells each. Their interiors have runs 1,0,11,0,1 and 1,0,1,0,11: the same runs, symbol by
//   symbol, in a different order. check() rebuilds both words, compares their run multisets, and recomputes the exact
//   witness ratio e^Delta = 156250000/600362847 = 2^4 5^10 / (3^6 7^7) < 1 (so V gets more probability than U).
// - The faint third row is the input of Figure 1, 001110100011 (runs 2,3,1,1,3,2), with the two deleted bits (the middle of
//   the run of three and the lone 1) drawn as crossed-out empty cells; check() confirms that the survivors are the output
//   of Figure 1, 0011000011.
// Colours follow runs, not bits: in the framed interior each run keeps its colour in both rows (singleton 1 amber,
// singleton 0 rose, the double 11 mint), so the eye sees the same blocks in a different order. Thin brackets mark runs.
// No numbers or text, as the brief requires: draw() refuses output containing any text element.
// Reference: house style of earlier banners (dark ground, soft ink, one readable relationship over exact structure).
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [AMBER, ROSE, MINT];
const W = 1200, H = 400;
const f = (v) => (Math.round(v * 10) / 10).toString();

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

function row(word, x0, y, cell, pitch, id) {
  let o = '';
  for (let i = 0; i < word.length; i++) {
    const c = cellStyle(word, i), x = x0 + i * pitch;
    o += `<rect x="${f(x)}" y="${f(y)}" width="${f(cell)}" height="${f(cell)}" rx="3" fill="${c.fill}" fill-opacity="${c.op}" stroke="${ink}" stroke-opacity="0.22" stroke-width="1"/>`;
  }
  // brackets over runs
  let pos = 0;
  for (const r of runs(word)) {
    const a = x0 + pos * pitch + 2, b = x0 + (pos + r.length - 1) * pitch + cell - 2, yb = y - 9;
    const interior = pos >= 15 && pos < 21;
    const col = interior ? (r === '11' ? MINT : r === '1' ? AMBER : ROSE) : dim;
    const op = interior ? 0.9 : 0.35;
    o += `<path d="M${f(a)} ${f(yb + 5)}V${f(yb)}H${f(b)}V${f(yb + 5)}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    pos += r.length;
  }
  return o;
}

// The faint Figure 1 row: deleted cells are empty, dashed and crossed out.
function lostRow(x0, y, cell, pitch) {
  let o = '';
  for (let i = 0; i < FIG1_IN.length; i++) {
    const x = x0 + i * pitch;
    if (FIG1_DEL.includes(i)) {
      o += `<rect x="${f(x)}" y="${f(y)}" width="${f(cell)}" height="${f(cell)}" rx="3" fill="none" stroke="${ROSE}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 3"/>`;
      o += `<path d="M${f(x + 5)} ${f(y + 5)}L${f(x + cell - 5)} ${f(y + cell - 5)}M${f(x + cell - 5)} ${f(y + 5)}L${f(x + 5)} ${f(y + cell - 5)}" stroke="${ROSE}" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      const one = FIG1_IN[i] === '1';
      o += `<rect x="${f(x)}" y="${f(y)}" width="${f(cell)}" height="${f(cell)}" rx="3" fill="${one ? ink : dim}" fill-opacity="${one ? 0.22 : 0.07}" stroke="${ink}" stroke-opacity="0.12" stroke-width="1"/>`;
    }
  }
  let pos = 0;
  for (const r of runs(FIG1_IN)) {
    const a = x0 + pos * pitch + 2, b = x0 + (pos + r.length - 1) * pitch + cell - 2, yb = y - 8;
    o += `<path d="M${f(a)} ${f(yb + 4)}V${f(yb)}H${f(b)}V${f(yb + 4)}" fill="none" stroke="${dim}" stroke-opacity="0.22" stroke-width="1.2"/>`;
    pos += r.length;
  }
  return o;
}

function scene(id, s = 1) {
  const cell = 26, pitch = 30, x0 = (W - (35 * pitch + cell)) / 2;
  const yU = 112, yV = 196, yL = 300;
  let o = `<defs><radialGradient id="${id}-glow" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="${MINT}" stop-opacity="0.10"/><stop offset="1" stop-color="${GROUND}" stop-opacity="0"/></radialGradient></defs>`;
  o += `<rect width="${W}" height="${H}" fill="url(#${id}-glow)"/>`;
  // frame around the interior of both words, as in Figure 3
  const fx = x0 + 15 * pitch - 7, fw = 5 * pitch + cell + 14;
  o += `<rect x="${f(fx)}" y="${f(yU - 22)}" width="${f(fw)}" height="${f(yV + cell + 12 - (yU - 22))}" rx="10" fill="${MINT}" fill-opacity="0.04" stroke="${MINT}" stroke-opacity="0.45" stroke-width="${f(1.4 * s)}"/>`;
  o += row(U, x0, yU, cell, pitch, id) + row(V, x0, yV, cell, pitch, id);
  const lx = (W - (11 * pitch + cell)) / 2;
  o += lostRow(lx, yL, cell, pitch);
  return o;
}

const draw = () => {
  check();
  const s = scene('dch');
  if (/<(text|tspan|title|desc|foreignObject)\b/.test(s)) throw new Error('the banner carries no text or numbers');
  return s;
};

const description = 'Banner for a paper on how much run history an input to the binary deletion channel needs. On a dark ground, two long rows of 36 small square cells sit one above the other. They are the two witness words of the paper: their outer flanks are identical, in pale and faint cells, and a softly framed middle section holds the same coloured blocks in a different order. In the upper row the blocks read amber, rose, a mint double block, rose, amber; in the lower row amber, rose, amber, rose and then the mint double block. Thin brackets over each row mark the runs, the blocks of equal bits. Below, a third, faint row of twelve cells, the input of the paper\'s first figure, has two cells missing, drawn as dashed empty squares crossed out: bits lost in the channel. The picture shows that strings built from the same runs can differ in the order of those runs, which an optimal input must take into account. It carries no numbers or text.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">DELETION CHANNEL · KANORIA–MONTANARI CONJECTURE</div>
  <svg viewBox="300 60 600 300" style="width:100%;height:200px" aria-label="Two rows of small square cells with identical flanks and the same coloured blocks in a different order in a framed middle section, above a faint row with two crossed-out missing cells."><rect x="300" y="60" width="600" height="300" fill="${GROUND}"/>${scene('dct', 1)}</svg>
  <div class="eq">same runs, different order</div>
  <div class="note">proposed proof · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
