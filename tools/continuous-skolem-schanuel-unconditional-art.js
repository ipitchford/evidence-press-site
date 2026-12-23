'use strict';
// Banner for continuous-skolem-schanuel-unconditional (DOI 10.5281/zenodo.25548129).
// "This image helps the reader understand" how a claimed (unrefereed) proof of Schanuel's conjecture would decide the
// bounded continuous Skolem problem: the single place the conjecture enters Chonev-Ouaknine-Worrell's procedure
// (Proposition 5), and how far the sixteen theorem-level results of Table 1 move, tier by tier.
// Layout: house banner layout (structure of discoveries-groups-art.js and the newest labelled research modules, most
// recently euclidean-rings-of-integers-unconditional-art.js). Sources: Sections 1-3 of the note (Theorem 1 = OAI-S,
// Theorem 2 and its proof, Remark 3, Theorem 5, Theorem 6 and Table 1).
// check() verifies the tier counts against the theorem-level rows of Table 1 and the rank computation of Proposition 5.
const GROUND = '#14181f', ink = '#f4f0e8', dim = '#c4c9d2';
const CLAIM = '#e8a26a', STEP = '#6cc3c0', GOAL = '#a9d48c', WAIT = '#b9a3e3';
const colors = [CLAIM, STEP, GOAL, WAIT];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Table 1 of the note, theorem by theorem.
const TABLE = {
  I: ['COW Thm 7', 'MSS Thm 1(2)', 'Xu et al. Thm 19', 'Guan-Yu Thm 2', 'Jiang et al. Thm 1'],
  R: ['Daviaud et al. Thm 17', 'Barthe et al. Thm 12', 'Barthe et al. Cor 13', 'Chistikov et al. Thm 8.1', 'Chistikov et al. Thm 9.2',
      'Czerwinski et al. Thm 3.4', 'Dantam-Pouly Prop 5.4'],
  T: ['MSS Thm 1(1)', 'Dantam-Pouly Prop 5.5', 'Dantam-Pouly Prop 5.7', 'Blanchard-Hieronymi Thm B'] };
const TIERS = [
  { key: 'I', col: GOAL, head: 'Tier I · direct', sub: 'decidable if the claim holds' },
  { key: 'R', col: GOAL, head: 'Tier R · real exp field', sub: 'decidable if the claim holds' },
  { key: 'T', col: WAIT, head: 'Tier T · restricted sin, cos', sub: 'need an unpublished result too' }];

const STEPS = [ // the note's chain of argument
  { col: CLAIM, head: 'Schanuel’s conjecture: claimed proof', sub: ['trdeg Q(z, e^z) ≥ rank of z   (OpenAI, Dec 2026)', 'unrefereed, not checked here; Lean file ends in sorry'] },
  { col: STEP, head: 'COW Proposition 5, the only use', sub: ['z = t(a_1, …, a_r, ib_1, …, ib_s) has rank r + s,', 'so the claimed theorem gives exactly what is needed'] },
  { col: GOAL, head: 'Bounded continuous Skolem', sub: ['decidable (Theorem 2; COW Theorem 7 + 2 repairs);', 'two unbounded cases follow (Theorem 5)'] }];

const TEXTS = [];
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  TEXTS.push({ x: +x, y: +y, s, size, anchor, weight, col });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};

// Rank of z = t(a, ib) over Q: a rational relation sum q_j a_j t + i sum p_k b_k t = 0 splits into real and imaginary
// parts; with t != 0 and each family independent, all coefficients vanish. Checked here on a small exact instance:
// a = (1, sqrt2) and b = (1) as rational vectors in the basis (1, sqrt2), t = 3.
function rankInstance() {
  const a = [[1, 0], [0, 1]], b = [[1, 0]], t = 3; // coordinates in the Q-basis (1, sqrt2)
  const rows = a.map((v) => [v[0] * t, v[1] * t, 0, 0]).concat(b.map((v) => [0, 0, v[0] * t, v[1] * t])); // (re | im)
  let r = 0; const m = rows.map((x) => x.slice());
  for (let c = 0; c < 4 && r < m.length; c++) {
    const p = m.findIndex((x, i) => i >= r && x[c] !== 0); if (p < 0) continue;
    [m[r], m[p]] = [m[p], m[r]];
    for (let i = 0; i < m.length; i++) if (i !== r && m[i][c] !== 0) { const q = m[i][c] / m[r][c]; m[i] = m[i].map((x, j) => x - q * m[r][j]); }
    r++;
  }
  return { r, want: a.length + b.length };
}

function check() {
  const n = TABLE.I.length + TABLE.R.length + TABLE.T.length;
  if (TABLE.I.length !== 5 || TABLE.R.length !== 7 || TABLE.T.length !== 4 || n !== 16) throw new Error('Table 1 tier counts');
  if (new Set([].concat(TABLE.I, TABLE.R, TABLE.T)).size !== n) throw new Error('duplicate rows');
  const k = rankInstance(); if (k.r !== k.want) throw new Error('rank of z must be r + s');
  if (STEPS.length !== 3 || TIERS.length !== 3) throw new Error('layout');
  return true;
}

// ---- right: the chain of argument ----
const BX = 560, BW = 372, BH = 70, GAP = 30, BY0 = 40;
function chain(w = 1, labels = true) {
  let o = '';
  STEPS.forEach((s, k) => {
    const y = BY0 + k * (BH + GAP);
    o += `<rect x="${BX}" y="${y}" width="${BW}" height="${BH}" rx="8" fill="${s.col}" fill-opacity="0.12" stroke="${s.col}" stroke-width="${f(1.4 * w)}"${k === 0 ? ' stroke-dasharray="7 4"' : ''}/>`;
    if (labels) {
      o += text(BX + 14, y + 23, s.head, 14, s.col, 'start', 'bold', 'R');
      o += text(BX + 14, y + 43, s.sub[0], 12, ink, 'start', 'normal', 'R');
      o += text(BX + 14, y + 60, s.sub[1], 12, dim, 'start', 'normal', 'R');
    }
    if (k < STEPS.length - 1) {
      const ax = BX + BW / 2, y0 = y + BH + 3, y1 = y + BH + GAP - 3;
      o += `<line x1="${ax}" y1="${y0}" x2="${ax}" y2="${y1 - 6}" stroke="${dim}" stroke-width="${f(1.6 * w)}"/>`;
      o += `<path d="M${f(ax - 5)} ${f(y1 - 7)} L${f(ax + 5)} ${f(y1 - 7)} L${ax} ${y1} Z" fill="${dim}"/>`;
    }
  });
  if (labels) o += text(BX, BY0 + 3 * BH + 2 * GAP + 30, 'Dashed: an unrefereed input. Every result depends on it.', 12, dim, 'start', 'normal', 'R');
  return o;
}

// ---- far right: Table 1 by tier, one square per theorem ----
const TX = 958, TY0 = 92, TSTEP = 92, SQ = 16, SGAP = 6;
function tiers(w = 1, labels = true) {
  let o = '';
  TIERS.forEach((t, k) => {
    const y = TY0 + k * TSTEP, rows = TABLE[t.key];
    if (labels) {
      o += text(TX, y, t.head, 13, t.col, 'start', 'bold', 'C');
      o += text(TX, y + 18, `${rows.length} results: ${t.sub}`, 11, dim, 'start', 'normal', 'C');
    }
    rows.forEach((_, j) => {
      const x = TX + j * (SQ + SGAP), yy = y + 28;
      o += t.key === 'T'
        ? `<rect x="${x}" y="${yy}" width="${SQ}" height="${SQ}" rx="2" fill="none" stroke="${t.col}" stroke-width="${f(1.5 * w)}" stroke-dasharray="3 2"/>`
        : `<rect x="${x}" y="${yy}" width="${SQ}" height="${SQ}" rx="2" fill="${t.col}" fill-opacity="0.85"/>`;
    });
  });
  return o;
}
function panelC() {
  let o = text(TX, 40, 'Table 1: sixteen results', 13, ink, 'start', 'bold', 'C');
  o += text(TX, 58, 'stated subject to Schanuel', 11.5, dim, 'start', 'normal', 'C');
  o += tiers();
  o += text(TX, 384, 'A checked sample, not a census', 11, dim, 'start', 'normal', 'C');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 540], R: [BX, BX + BW], C: [950, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.s.length * t.size * (t.weight === 'bold' ? 0.56 : 0.5);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.25 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
}

function render() {
  let s = '';
  s += text(40, 72, 'Zeros in a finite window,', 27, ink, 'start', 'bold');
  s += text(40, 106, 'decided if Schanuel holds', 27, ink, 'start', 'bold');
  s += text(40, 150, 'Does a solution of a linear differential equation', 15, ink);
  s += text(40, 171, 'with algebraic data vanish in a given time window?', 15, ink);
  s += text(40, 192, 'Chonev, Ouaknine and Worrell gave an algorithm in', 15, ink);
  s += text(40, 213, '2016 that is correct if Schanuel’s conjecture holds.', 15, ink);
  s += text(40, 234, 'A December 2026 claimed proof of the conjecture', 15, ink);
  s += text(40, 255, 'would remove that condition, here and elsewhere.', 15, ink);
  s += text(40, 306, 'Conditional on an unrefereed claimed proof, not checked here;', 12, dim);
  s += text(40, 322, 'its Lean file states the theorem and ends in sorry. AI-assisted,', 12, dim);
  s += text(40, 338, 'internally checked; not peer reviewed. No priority is claimed.', 12, dim);
  s += chain();
  s += panelC();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a corollary note on the bounded continuous Skolem problem, conditional on the December 2026 unrefereed claimed proof of Schanuel’s conjecture. Headline: Zeros in a finite window, decided if Schanuel holds. Text: does a solution of a linear differential equation with algebraic data vanish in a given time window? Chonev, Ouaknine and Worrell gave an algorithm in 2016 that is correct if Schanuel’s conjecture holds; a December 2026 claimed proof of the conjecture would remove that condition, here and elsewhere. A note says the result is conditional on an unrefereed claimed proof that was not checked, that its Lean file states the theorem and ends in sorry, that the work is AI-assisted, internally checked and not peer reviewed, and that no priority is claimed. Centre right, three boxes joined by downward arrows: a dashed box, Schanuel’s conjecture, claimed proof, trdeg Q(z, e^z) at least the rank of z (OpenAI, December 2026), unrefereed, not checked, Lean file ends in sorry; COW Proposition 5, the only use, the tuple t(a_1, …, a_r, i b_1, …, i b_s) has rank r + s, so the claimed theorem gives exactly what is needed; Bounded continuous Skolem, decidable (Theorem 2, COW Theorem 7 with two repairs), two unbounded cases follow (Theorem 5). Caption: dashed marks an unrefereed input on which every result depends. Far right, Table 1, sixteen results stated subject to Schanuel, one square per theorem: Tier I direct, 5 results, and Tier R real exponential field, 7 results, both decidable if the claim holds (filled squares); Tier T restricted sine and cosine, 4 results, which need an unpublished result too (dashed squares). A checked sample, not a census.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">CONTINUOUS SKOLEM · SCHANUEL (CLAIMED)</div>
  <svg viewBox="552 30 388 300" style="width:100%;height:200px" aria-label="Chain of the argument: the claimed proof of Schanuel's conjecture, Chonev-Ouaknine-Worrell Proposition 5, the bounded continuous Skolem problem decidable."><rect x="552" y="30" width="388" height="300" fill="${GROUND}"/>${chain(1.4, false)}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">bounded Skolem: decidable if Schanuel</div>
  <div class="note">conditional on an unrefereed claimed proof · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
