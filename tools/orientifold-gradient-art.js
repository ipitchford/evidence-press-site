'use strict';
// Banner for rigid-orientifold-gradient-bound (DOI 10.5281/zenodo.24763574).
// "This image helps the reader understand" that in Shukla's rigid type IIA orientifold potential every
// Bianchi-compatible flux choice is too steep for a positive stationary point: wherever V > 0 the normalised slope
// epsilon_V is at least 27/13 (Theorem 1), so a de Sitter point, which needs epsilon_V = 0 at V > 0, is excluded on
// every branch, including the generic class S8 that Shukla's analytic tests excluded only for S1-S7; the constant is
// attained by an integer example (Proposition 1); and a correction would need its value or one of two flux-dependent
// slopes to exceed c* = 3/(37 + 4 sqrt 37) ~ 4.89% of the positive flux energy to change this (Theorem 2).
// Sources: orientifold.tex Theorem 1, Proposition 1, Section 1 (S1-S7 vs S8); robustness.tex Theorem 2;
// results/verify.txt ("epsilon_V >= 27/13") and results/verify_robustness.txt (Infimum = 0.04891486439693869).
// The epsilon_V axis is schematic: no computed potential values are plotted.
// Reference: finite-sample-affine-diversification (one shared structure carries the explanation; restrained labels).
const ink = '#f4f0e8', dim = '#c9c2cf';
const OPEN = '#f0c987', BAND = '#f2a7b5', BOUND = '#9fd3ff';
const colors = [OPEN, BAND, BOUND];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') => {
  if (/<|&(?!(lt|gt|amp|#\d+);)/.test(s.replace(/<\/?tspan[^>]*>/g, ''))) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => v.toFixed(1);
const EPS = 'ε<tspan baseline-shift="sub" font-size="72%">V</tspan>';

// Source values.
const BOUND_NUM = 27, BOUND_DEN = 13;              // Theorem 1
const X_NORM_SQ = 39 / 2, X_WEIGHT = 9;             // Section 4: ||X||^2 = 39/2, XV0 >= 9 V0
const CSTAR = 3 / (37 + 4 * Math.sqrt(37));         // Theorem 2; results/verify_robustness.txt 0.04891486439693869
const CLASSES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'];
const OPEN_CLASS = 'S8';                            // Section 1: S8 escaped Shukla's analytic tests

function check() {
  // Cauchy-Schwarz: epsilon_V >= (9^2 / ||X||^2) / 2 = 27/13.
  if (Math.abs((X_WEIGHT * X_WEIGHT) / X_NORM_SQ / 2 - BOUND_NUM / BOUND_DEN) > 1e-12) throw new Error('81/(2 * 39/2) must equal 27/13');
  // c* is the smaller root of 259 c^2 - 74 c + 3 and lies in (489/10000, 490/10000).
  if (Math.abs(259 * CSTAR * CSTAR - 74 * CSTAR + 3) > 1e-12) throw new Error('c* must solve 259c^2 - 74c + 3 = 0');
  if (!(CSTAR > 0.0489 && CSTAR < 0.0490)) throw new Error('c* must be about 4.89%');
  if (Math.abs(CSTAR - 0.04891486439693869) > 1e-15) throw new Error('c* must match results/verify_robustness.txt');
  if (CLASSES.length !== 8 || CLASSES[7] !== OPEN_CLASS) throw new Error('eight flux classes, S8 the open one');
}

// Flux classes as a 4 x 2 grid of tiles.
function tiles(x0, y0, w, h, gap, small = false) {
  let s = '';
  CLASSES.forEach((c, k) => {
    const x = x0 + (k % 4) * (w + gap), y = y0 + Math.floor(k / 4) * (h + gap), open = c === OPEN_CLASS;
    s += `<rect x="${f(x)}" y="${f(y)}" width="${w}" height="${h}" rx="7" fill="${open ? OPEN : dim}" fill-opacity="${open ? 0.95 : 0.22}" stroke="${open ? OPEN : dim}" stroke-width="${open ? 3 : 1.5}"/>`;
    s += small
      ? `<text x="${f(x + w / 2)}" y="${f(y + h / 2 + 9)}" fill="${open ? '#1d1420' : ink}" font-family="${SANS}" font-size="26" font-weight="bold" text-anchor="middle">${c}</text>`
      : text(f(x + w / 2), f(y + h / 2 + 7), c, 20, open ? '#1d1420' : ink, 'middle', 'bold');
  });
  return s;
}

// Schematic epsilon_V axis from 0 to 3 with the excluded band [0, 27/13).
function axis(x0, x1, y, small = false) {
  const sx = (v) => x0 + ((x1 - x0) * v) / 3, xb = sx(BOUND_NUM / BOUND_DEN);
  const bh = small ? 54 : 44;
  let s = `<rect x="${f(x0)}" y="${f(y - bh)}" width="${f(xb - x0)}" height="${bh}" fill="${BAND}" fill-opacity="0.32"/>`;
  s += `<path d="M${f(x0)} ${y}H${f(x1)}" stroke="${ink}" stroke-width="${small ? 3 : 2}"/>`;
  s += `<path d="M${f(xb)} ${f(y - bh - 8)}V${y + 8}" stroke="${BOUND}" stroke-width="${small ? 5 : 4}" stroke-linecap="round"/>`;
  s += `<circle cx="${f(x0)}" cy="${y}" r="${small ? 9 : 7}" fill="${ink}"/>`;
  if (!small) {
    for (const v of [0, 1, 3]) {
      s += `<path d="M${f(sx(v))} ${y}V${y + 6}" stroke="${ink}" stroke-width="2"/>`;
      s += text(f(sx(v)), y + 24, String(v), 14, dim, 'middle');
    }
    s += text(f(xb), y + 24, '27/13', 15, BOUND, 'middle', 'bold');
  }
  return { s, xb, bh };
}

const draw = () => {
  check();
  let s = text(48, 80, 'Every flux branch is too steep.', 30, ink, 'start', 'bold');
  s += text(48, 118, 'The open class S8 is closed.', 30, OPEN, 'start', 'bold');
  s += text(48, 166, 'In Shukla’s rigid type IIA orientifold potential,', 16, ink);
  s += text(48, 188, `every Bianchi-compatible flux gives ${EPS} ≥ 27/13`, 16, ink);
  s += text(48, 210, 'wherever V &gt; 0, so there is no positive stationary', 16, ink);
  s += text(48, 232, 'point, not even a saddle.', 16, ink);
  s += text(48, 284, 'A correction must exceed about 4.89% of the', 14, dim);
  s += text(48, 304, 'positive flux energy, in its value or in one of', 14, dim);
  s += text(48, 324, 'two specified slopes, to create such a point.', 14, dim);
  s += text(48, 356, 'Tree-level eight-field model only; not all of string theory.', 13, dim);

  // Middle: the eight flux classes.
  s += text(684, 108, 'Flux classes of the model', 15, dim, 'middle', 'bold');
  s += tiles(560, 128, 56, 50, 12);
  s += `<rect x="560" y="268" width="16" height="16" rx="3" fill="${dim}" fill-opacity="0.22" stroke="${dim}" stroke-width="1.5"/>`;
  s += text(586, 282, 'S1–S7: excluded earlier', 14, dim);
  s += text(586, 300, '(Shukla 2021)', 14, dim);
  s += `<rect x="560" y="320" width="16" height="16" rx="3" fill="${OPEN}"/>`;
  s += text(586, 334, 'S8: closed here', 14, OPEN, 'start', 'bold');

  // Right: schematic epsilon_V axis.
  const y = 226, { s: ax, xb, bh } = axis(880, 1140, y);
  s += text(1010, 108, `Schematic ${EPS} axis, where V &gt; 0`, 15, dim, 'middle', 'bold');
  s += ax;
  s += text(f((880 + xb) / 2), y - bh - 12, 'no positive stationary point', 13, BAND, 'middle', 'bold');
  s += text(f(xb), 150, 'attained', 13, BOUND, 'middle');
  s += text(1010, 290, `A de Sitter point needs ${EPS} = 0 (dot):`, 13, ink, 'middle');
  s += text(1010, 309, 'inside the excluded band on every branch.', 13, ink, 'middle');
  s += text(1010, 334, `${EPS} = 27/13 is attained by an`, 13, BOUND, 'middle');
  s += text(1010, 353, 'integer-coefficient example.', 13, BOUND, 'middle');
  return s;
};

const description = 'Banner for a paper on a rigid type IIA orientifold potential. Headline: Every flux branch is too steep. The open class S8 is closed. Text: in Shukla’s rigid type IIA orientifold potential, every Bianchi-compatible flux gives epsilon_V at least 27/13 wherever V is positive, so there is no positive stationary point, not even a saddle; a correction must exceed about 4.89% of the positive flux energy, in its value or in one of two specified slopes, to create such a point; tree-level eight-field model only, not all of string theory. In the centre, eight tiles for the flux classes S1 to S8: S1–S7 muted, excluded earlier (Shukla 2021); S8 highlighted, closed here. On the right, a schematic epsilon_V axis from 0 to 3 with a shaded band from 0 to 27/13 labelled no positive stationary point; a dot at 0 marks where a de Sitter point would need to sit, inside the band; a line at 27/13 is labelled attained, by an integer-coefficient example.';

const thumbnailHero = () => {
  check();
  const { s: ax } = axis(30, 350, 250, true);
  return `<div class="eq-label">FLUX CLASSES S1–S8 · ALL CLOSED</div>
  <svg viewBox="0 0 380 290" style="width:100%;height:240px" aria-label="Eight flux classes with S8 highlighted, above a schematic slope axis whose band below 27/13 is excluded">${tiles(19, 20, 78, 62, 10, true)}${ax}</svg>
  <div class="eq">ε<sub>V</sub> ≥ 27/13</div>
  <div class="note">wherever V &gt; 0, on every flux branch</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
