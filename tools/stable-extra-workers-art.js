'use strict';
// Banner for stable-matchings-with-a-few-extra-workers (DOI 10.5281/zenodo.25091515).
// "This image helps the reader understand" that once one side of a random market is slightly larger, almost every firm has a
// single stable partner and the few firms with alternatives sit in a few knots, while the average number of stable matchings is
// carried by rare markets: a broad low hump of typical markets far below a tall thin spike of rare ones (Theorem 1.1: S/E S -> 0
// in probability and D/N -> Exp(1); Theorem 1.3: near the transition, N^2/n bounded, reaching the average has probability N^(-0.086+o(1))).
// Everything here is schematic, not to scale and not data: the hump and spike show where the probability and where the
// contribution to the average sit, on a logarithmic count axis; the rows show one market with n firms and n + 2 workers.
// Reference: finite-sample affine diversification (contrasting regions carry the explanation), docs/ART_DIRECTION.md.
const ink = '#f4f0e8', dim = '#c9c2cf';
const GOLD = '#f0c987', MINT = '#9fe0c3', ROSE = '#f2a7b5';
const colors = [GOLD, MINT, ROSE];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// One schematic market: NF firms, NF + D_EXTRA workers. PARTNER[i] is the worker of firm i in the firm-optimal matching.
// KNOTS lists the firms with more than one stable partner (a few, as in D/N -> Exp(1)); each knot is one rotation, so every firm in it has exactly one alternative (Theorem 10.1).
const NF = 26, D_EXTRA = 2, NW = NF + D_EXTRA;
const PARTNER = Array.from({ length: NF }, (_, i) => i + 1);
[[3, 4], [9, 10], [15, 16], [21, 22]].forEach(([a, b]) => { [PARTNER[a], PARTNER[b]] = [PARTNER[b], PARTNER[a]]; });
const KNOTS = [
  { firms: [6, 7, 8], workers: [6, 7, 8, 9] },
  { firms: [17, 18], workers: [17, 18, 19, 20] },
];
function check() {
  if (new Set(PARTNER).size !== NF || PARTNER.some((w) => w < 0 || w >= NW)) throw new Error('matching');
  const unmatched = NW - NF;
  if (unmatched !== D_EXTRA) throw new Error('extra workers');
  const choosy = KNOTS.reduce((s, k) => s + k.firms.length, 0);
  if (!(choosy > 0 && choosy * 4 < NF)) throw new Error('only a few firms have alternatives');
  for (const k of KNOTS) for (const f of k.firms) if (!k.workers.includes(PARTNER[f])) throw new Error('knot holds the partner');
  return true;
}

const X0 = 486, X1 = 1166;
const fx = (i) => X0 + 13 + i * (X1 - X0 - 26) / (NF - 1);
const wx = (j) => X0 + j * (X1 - X0) / (NW - 1);
const FY = 300, WY = 360;
function market(labels) {
  let o = '';
  for (const k of KNOTS) {
    const cx = (fx(k.firms[0]) + fx(k.firms[k.firms.length - 1])) / 2;
    o += `<ellipse cx="${cx.toFixed(1)}" cy="${(FY + WY) / 2}" rx="${(22 + 12 * k.firms.length).toFixed(1)}" ry="44" fill="${GOLD}" fill-opacity="0.10"/>`;
    k.firms.forEach((f, idx) => {
      const w = PARTNER[k.firms[(idx + 1) % k.firms.length]];
      o += `<path d="M${fx(f).toFixed(1)} ${FY}C${fx(f).toFixed(1)} ${FY + 34} ${wx(w).toFixed(1)} ${WY - 34} ${wx(w).toFixed(1)} ${WY}" stroke="${GOLD}" stroke-width="1.3" stroke-opacity="0.55" fill="none"/>`;
    });
  }
  for (let i = 0; i < NF; i++) {
    const knot = KNOTS.some((k) => k.firms.includes(i));
    o += `<path d="M${fx(i).toFixed(1)} ${FY}L${wx(PARTNER[i]).toFixed(1)} ${WY}" stroke="${knot ? GOLD : MINT}" stroke-width="${knot ? 2.2 : 1.8}" stroke-opacity="0.9"/>`;
  }
  const taken = new Set(PARTNER);
  for (let i = 0; i < NF; i++) o += `<circle cx="${fx(i).toFixed(1)}" cy="${FY}" r="5" fill="${ink}"/>`;
  for (let j = 0; j < NW; j++) o += taken.has(j) ? `<circle cx="${wx(j).toFixed(1)}" cy="${WY}" r="5" fill="${MINT}"/>` : `<circle cx="${wx(j).toFixed(1)}" cy="${WY}" r="5" fill="none" stroke="${MINT}" stroke-width="2"/>`;
  if (labels) {
    o += text(X0 - 14, FY + 5, 'firms', 14, ink, 'end') + text(X0 - 14, WY + 5, 'workers', 14, ink, 'end');
    o += text(X1, WY + 30, 'a few extra workers stay unmatched', 13, dim, 'end');
    o += text(X0, WY + 30, 'most firms: one stable partner', 13, MINT);
    o += text((fx(17) + fx(18)) / 2, FY - 12, 'a second stable partner', 13, GOLD, 'middle');
  }
  return o;
}

// Distribution sketch: x is the logarithm of the number of stable matchings (schematic), hump = typical markets, spike = the rare
// markets that carry the average. Areas are not to scale.
const BASE = 232;
function distribution(labels) {
  let hump = `M${X0} ${BASE}`;
  for (let x = X0; x <= 900; x += 4) {
    const u = (x - 690) / 78;
    hump += `L${x} ${(BASE - 92 * Math.exp(-u * u / 2)).toFixed(1)}`;
  }
  hump += `L900 ${BASE}Z`;
  const sx = 1082;
  let spike = `M${sx - 22} ${BASE}`;
  for (let x = sx - 22; x <= sx + 22; x += 1) {
    const u = (x - sx) / 5.5;
    spike += `L${x} ${(BASE - 168 * Math.exp(-u * u / 2)).toFixed(1)}`;
  }
  spike += `L${sx + 22} ${BASE}Z`;
  let o = `<path d="${hump}" fill="${MINT}" fill-opacity="0.32" stroke="${MINT}" stroke-width="2"/>`;
  o += `<path d="${spike}" fill="${ROSE}" fill-opacity="0.45" stroke="${ROSE}" stroke-width="2"/>`;
  o += `<path d="M${X0} ${BASE}H${X1}" stroke="${ink}" stroke-opacity="0.55" stroke-width="1.5"/>`;
  if (labels) {
    o += text(690, BASE - 104, 'typical markets', 15, MINT, 'middle', 'bold');
    o += text(1060, 54, 'rare markets carry the average', 15, ROSE, 'end', 'bold');
    o += text(X1, BASE + 22, 'number of stable matchings (log scale) →', 13, dim, 'end');
    o += text(X0, BASE + 22, 'schematic, not to scale', 12, dim);
  }
  return o;
}
function scene(labels = true) {
  check();
  return { svg: distribution(labels) + market(labels) };
}

const draw = () => {
  let s = text(40, 86, 'Typical is far', 36, ink, 'start', 'bold') + text(40, 128, 'below average', 36, ink, 'start', 'bold');
  ['With a few extra workers, almost', 'every firm has one stable partner.', 'Rare markets with many stable', 'matchings carry the average,', 'so a typical market sits far below it.'].forEach((l, i) => { s += text(40, 174 + i * 24, l, 18); });
  s += text(40, 320, 'Above: where markets fall.', 13, dim) + text(40, 338, 'Below: one market, firms and workers.', 13, dim);
  return s + scene().svg;
};

const description = 'Banner for a paper on how many stable matchings a random market has when there are a few more workers than firms. Headline: Typical is far below average. Above, on a schematic logarithmic axis of the number of stable matchings, a broad low mint hump labelled typical markets sits far to the left of a tall thin rose spike labelled rare markets carry the average; the drawing is marked schematic, not to scale. Below, a row of firm dots faces a slightly longer row of worker dots: most firms are joined to one worker by a single mint line, labelled most firms: one stable partner; two small gold knots of firms each have one faint gold line to a second worker, labelled a second stable partner; two hollow workers at the ends stay unmatched. No numbers.';

const thumbnailHero = () => `<div class="eq-label">RANDOM MATCHING MARKETS · STABLE MATCHINGS</div>
  <svg viewBox="470 40 710 350" style="width:100%;height:230px" aria-label="A broad low hump of typical markets far below a tall thin spike of rare markets; below, firms joined mostly by single lines to a slightly longer row of workers, with two small knots of alternatives.">${scene(false).svg}</svg>
  <div class="eq">typical is far below average</div>
  <div class="note">random preferences · unrefereed candidate</div>`;

module.exports = { draw, colors, description, thumbnailHero, check, scene };
