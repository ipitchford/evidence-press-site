'use strict';
// Banner for storage-fleet-standing-loss (DOI 10.5281/zenodo.24981445).
// "This image helps the reader understand" that a crowd of batteries without standing loss is replaced exactly by three
// virtual batteries at every horizon (Theorem 1; Figure 1 left, flat line at 3), while with any standing loss the number of
// virtual batteries needed grows with the planning horizon (Theorem 3, Corollary 4; Figure 1 left, rising bounds), and that the
// scaled lossless planning model keeps a share gamma^(T-1) that falls from 1 toward 0 as the horizon lengthens (Theorem 8; Figure 1 right).
// Sources: manuscript Theorems 1, 3, 8, Corollary 4, Table 3 (gamma = 1: 3 for T >= 3; gamma = 4/5 upper bounds 2, 4, 5, 8, 11, 13 at
// T = 2..7), Section 6 (0.999^23 = 0.97725, 0.999^167 = 0.84613). Schematic: tank sizes and the floor curve are not to scale.
// Reference: 48-vertex cubic counterexample (intricate object balanced with an immediately readable statement), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', SKY = '#9fd3ff', ROSE = '#f2a7b5', MINT = '#9fe0c3';
const colors = [AMBER, SKY, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Values from the paper (Table 3, Theorem 1, Section 6).
const LOSSLESS = [3, 3, 3, 3, 3];            // gamma = 1 at T = 3..7: at most three (Theorem 1, every horizon)
const LEAKY = [2, 4, 5, 8, 11, 13];          // gamma = 4/5 computed upper bounds at T = 2..7 (Table 3)
function check() {
  const table1 = [2, 3, 3, 3, 3];            // Table 3, gamma = 1, T = 2..6
  if (table1.slice(1).some((v) => v !== 3) || LOSSLESS.some((v) => v !== 3)) throw new Error('lossless count is 3 for T >= 3');
  if (LEAKY.join() !== '2,4,5,8,11,13') throw new Error('Table 3, gamma = 4/5');
  for (let i = 1; i < LEAKY.length; i++) if (!(LEAKY[i] > LEAKY[i - 1])) throw new Error('bounds rise with T');
  if (Math.abs(Math.pow(0.999, 23) - 0.97725) > 5e-6 || Math.abs(Math.pow(0.999, 167) - 0.84613) > 5e-6) throw new Error('gamma^(T-1) values');
}

// Deterministic pseudo-random crowd of battery cells.
function rand(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function crowd(cx, cy, n, s, seed, leak) {
  const r = rand(seed); let o = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = cx + Math.cos(a) * d * 62 * s, y = cy + Math.sin(a) * d * 26 * s;
    const w = (7 + r() * 9) * s, h = (10 + r() * 14) * s, lvl = 0.35 + r() * 0.5;
    const col = [AMBER, SKY, MINT, ROSE][i % 4];
    o += `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(1.8 * s).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(1.3 * s).toFixed(1)}" stroke-opacity="0.9"/>`;
    o += `<rect x="${(x - w / 2 + 1.2 * s).toFixed(1)}" y="${(y + h / 2 - h * lvl).toFixed(1)}" width="${(w - 2.4 * s).toFixed(1)}" height="${(h * lvl - 1.2 * s).toFixed(1)}" fill="${col}" fill-opacity="0.55"/>`;
    o += `<rect x="${(x - w / 6).toFixed(1)}" y="${(y - h / 2 - 2.2 * s).toFixed(1)}" width="${(w / 3).toFixed(1)}" height="${(2.2 * s).toFixed(1)}" fill="${col}" fill-opacity="0.9"/>`;
    if (leak) for (let k = 0; k < 2; k++) {
      const dx = x + (k ? 2.5 : -2) * s, dy = y + h / 2 + (4 + k * 5 + r() * 3) * s, rr = (1.3 - k * 0.3) * s;
      o += `<path d="M${dx.toFixed(1)} ${(dy - 2.6 * rr).toFixed(1)}Q${(dx + rr).toFixed(1)} ${(dy - rr).toFixed(1)} ${dx.toFixed(1)} ${(dy + rr).toFixed(1)}Q${(dx - rr).toFixed(1)} ${(dy - rr).toFixed(1)} ${dx.toFixed(1)} ${(dy - 2.6 * rr).toFixed(1)}Z" fill="${SKY}" fill-opacity="${(0.75 - k * 0.25).toFixed(2)}"/>`;
    }
  }
  return o;
}
function tower(x, base, n, w, h, gap, col, s) {
  let o = '';
  for (let i = 0; i < n; i++) {
    const y = base - (i + 1) * (h + gap) * s;
    o += `<rect x="${(x - w * s / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${(w * s).toFixed(1)}" height="${(h * s).toFixed(1)}" rx="${(3 * s).toFixed(1)}" fill="${col}" fill-opacity="0.2" stroke="${col}" stroke-width="${(1.6 * s).toFixed(1)}"/>`;
    o += `<rect x="${(x - w * s / 2 + 2 * s).toFixed(1)}" y="${(y + h * s * 0.42).toFixed(1)}" width="${((w - 4) * s).toFixed(1)}" height="${(h * s * 0.58 - 2 * s).toFixed(1)}" rx="${(1.5 * s).toFixed(1)}" fill="${col}" fill-opacity="0.55"/>`;
  }
  return o;
}
function flow(x0, y0, xs, tops, col, s) {
  return xs.map((x, i) => { const yTop = Array.isArray(tops) ? tops[i] : tops; return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}C${x0.toFixed(1)} ${((y0 + yTop) / 2).toFixed(1)} ${x.toFixed(1)} ${(yTop - 30 * s).toFixed(1)} ${x.toFixed(1)} ${(yTop - 4 * s).toFixed(1)}" stroke="${col}" stroke-width="${(1.2 * s).toFixed(1)}" fill="none" stroke-opacity="0.35"/>`; }).join('');
}

function panels(ox = 0, oy = 0, s = 1, labels = true) {
  const X = (x) => ox + x * s, Y = (y) => oy + y * s;
  let o = '';
  const base = Y(338);
  // Shared horizon axis.
  o += `<path d="M${X(470).toFixed(1)} ${base.toFixed(1)}H${X(1172).toFixed(1)}" stroke="${ink}" stroke-width="${(2.4 * s).toFixed(1)}" stroke-opacity="0.85"/>`;
  o += `<path d="M${X(1172).toFixed(1)} ${base.toFixed(1)}l${(-9 * s).toFixed(1)} ${(-5 * s).toFixed(1)}v${(10 * s).toFixed(1)}z" fill="${ink}" fill-opacity="0.85"/>`;
  o += `<path d="M${X(812).toFixed(1)} ${Y(30).toFixed(1)}V${base.toFixed(1)}" stroke="${dim}" stroke-width="${(1 * s).toFixed(1)}" stroke-dasharray="${(3 * s).toFixed(1)} ${(5 * s).toFixed(1)}" stroke-opacity="0.6"/>`;
  // Left: no leakage, three tanks at every tick.
  const lx = [530, 588, 646, 704, 762].map(X);
  o += crowd(X(640), Y(70), 26, s, 7, false);
  o += flow(X(640), Y(98), lx, base - 3 * 21 * s - 6 * s, AMBER, s);
  lx.forEach((x, i) => { o += tower(x, base - 4 * s, LOSSLESS[i], 24, 17, 4, AMBER, s); o += `<path d="M${x.toFixed(1)} ${base.toFixed(1)}v${(6 * s).toFixed(1)}" stroke="${ink}" stroke-width="${(1.6 * s).toFixed(1)}"/>`; });
  // Right: with leakage, the row of tanks lengthens with the horizon.
  const rx = [850, 902, 954, 1006, 1058, 1110].map(X);
  // Floor curve: share gamma^(T-1) kept by the scaled lossless model, fading from 1 toward 0 (schematic decay).
  let d = ''; for (let k = 0; k <= 60; k++) { const t = k / 60, x = X(836) + t * (X(1150) - X(836)), y = base - 6 * s - 46 * s * Math.pow(0.12, t); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  o += `<defs><linearGradient id="fleetFade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${MINT}" stop-opacity="0.9"/><stop offset="1" stop-color="${MINT}" stop-opacity="0.15"/></linearGradient></defs>`;
  o += `<path d="${d}" stroke="url(#fleetFade)" stroke-width="${(2.4 * s).toFixed(1)}" fill="none"/>`;
  o += crowd(X(985), Y(58), 26, s, 7, true);
  o += flow(X(985), Y(92), rx, LEAKY.map((n) => base - 4 * s - n * 16.9 * s), SKY, s);
  rx.forEach((x, i) => { o += tower(x, base - 4 * s, LEAKY[i], 22, 12.5, 4.4, SKY, s); o += `<path d="M${x.toFixed(1)} ${base.toFixed(1)}v${(6 * s).toFixed(1)}" stroke="${ink}" stroke-width="${(1.6 * s).toFixed(1)}"/>`; });
  if (labels) {
    o += text(X(560), Y(30), 'no leakage', 16 * s, AMBER, 'middle', 'bold');
    o += text(X(646), Y(184), '3 virtual batteries at every horizon', 12.5 * s, AMBER, 'middle', 'bold');
    o += text(X(1150), Y(26), 'with leakage', 16 * s, SKY, 'end', 'bold');
    o += text(X(836), Y(214), 'count grows', 12.5 * s, SKY, 'start', 'bold');
    o += text(X(836), Y(230), 'with the horizon', 12.5 * s, SKY, 'start', 'bold');
    o += text(X(836), Y(362), 'kept share γ<tspan baseline-shift="super" font-size="8">T−1</tspan> (scaled lossless model)', 11.5 * s, MINT, 'start');
    o += text(X(1172), Y(362), 'planning horizon', 13 * s, dim, 'end');
  }
  return o;
}

const draw = () => {
  check();
  let s = text(40, 76, 'A few virtual batteries,', 30, ink, 'start', 'bold');
  s += text(40, 110, 'or ever more of them', 30, ink, 'start', 'bold');
  s += text(40, 154, 'Replacing a battery fleet exactly by', 15, ink);
  s += text(40, 175, 'model batteries of the same kind.', 15, ink);
  s += text(40, 196, 'Without standing loss, three suffice at', 15, ink);
  s += text(40, 217, 'every horizon. With any standing loss,', 15, ink);
  s += text(40, 238, 'the number needed grows with the horizon.', 15, ink);
  s += text(40, 276, 'A lossless model scaled by the leakage', 14, dim);
  s += text(40, 296, 'keeps a share γ<tspan baseline-shift="super" font-size="10">T−1</tspan> of the flexibility.', 14, dim);
  s += text(40, 336, 'Schematic. Right-hand tank rows follow the', 12, dim);
  s += text(40, 352, 'computed bounds for retention 4/5 (T = 2 to 7).', 12, dim);
  s += panels();
  return s;
};

const description = 'Banner for a paper on how many model batteries are needed to replace a battery fleet exactly. Headline: A few virtual batteries, or ever more of them. Text: replacing a battery fleet exactly by model batteries of the same kind; without standing loss, three suffice at every horizon; with any standing loss, the number needed grows with the horizon; a lossless model scaled by the leakage keeps a share gamma to the power T minus 1 of the flexibility. The schematic has two panels over one planning-horizon axis. Left, labelled "no leakage": a crowd of small battery cells of assorted sizes flows into columns of exactly three amber tanks at each of five horizon ticks, labelled "3 virtual batteries at every horizon". Right, labelled "with leakage": the same crowd, each cell shedding small blue droplets, flows into blue tank columns that lengthen from 2 to 13 tanks across six ticks, labelled "count grows with the horizon"; the column heights follow the computed bounds for retention 4/5 at horizons 2 to 7. Along the right panel floor a faint green curve falls from high to low, labelled "kept share gamma".';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">BATTERY FLEETS · EXACT VIRTUAL BATTERIES</div>
  <svg viewBox="460 10 720 370" style="width:100%;height:200px" aria-label="Left: a crowd of battery cells flowing into columns of three tanks at every horizon tick. Right: leaking cells flowing into tank columns that grow with the horizon.">${panels(0, 0, 1, false)}</svg>
  <div class="eq">3, or ever more</div>
  <div class="note">no leakage: 3 at any horizon · leakage: count grows</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
