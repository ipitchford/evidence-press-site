'use strict';
// Banner for couette-threshold-rayleigh-claim-proved.
// "This image helps the reader understand" what was proved. Lower right: the boundary layer that the heat equation builds
// at the wall of a plane Couette channel (the icon on its left), magnified: the profile V against the distance Y from the
// wall at t0 = 7.65, with its dip, its two inflection points and its overshoot above the limit V_inf. Upper right: the plane
// of the eigenvalue c of the Rayleigh problem for V at wave number sqrt(0.1). The real axis carries the range of V, joined
// by dashed guides to the smallest and largest values of the profile; off the axis is the certified circle |c - c_s| = 0.05,
// which contains exactly one eigenvalue c* (Theorem A), marked by a cross. Re c and V share one horizontal scale, and Im c
// is drawn at the same scale, so the circle, its height above the axis and the range of V are all at true scale.
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), following the
// newest labelled research module (stokes-waves-unstable-at-every-finite-depth-art.js, 24 Dec 2026).
// Sources: cert/expected/B200_segments.out (lines 3, 11 and 19-21: phi(t0), the Krawczyk box, the enclosure of c*),
// cert/expected/A96_arcs.out (circle centre and radius 0.05, lower bound 0.050835 for |E| on it), and, in floating point
// and not part of the proof, float/expected/fd_probe.out (range of V on the grid, inflection points) and the samples of V
// below (float/rayleigh_fd_probe.py, function profile, at Y = 0, 0.1, ..., 11.5). check() verifies the labels against them.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', AMBER = '#f0c674', PLATE = '#5b6573';
const colors = [PROVED, AMBER, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Certified numbers, as printed in the reference outputs.
const CS = [0.15177534184, 0.14642082750];                 // A96_arcs.out: centre c_s of the circle
const RADIUS = 0.05;                                       // A96_arcs.out: radius
const MIN_ABS_E = 0.050835;                                // A96_arcs.out: lower bound for |E| on the circle
const CSTAR_RE = ['0.1517753418402', 5.09e-14];            // B200_segments.out line 19: Re c* in [mid +/- rad]
const CSTAR_IM = ['0.1464208275047', 2.57e-14];            // B200_segments.out line 20: Im c* in [mid +/- rad]
const PHI_T0 = ['-0.73484663155551245629', 3.61e-21];      // B200_segments.out line 3: phi(t0)
const CSTAR_LABEL = ['0.15178', '0.14642'];                // the label: c* rounded to five decimals
// Floating point (not part of the proof): float/expected/fd_probe.out.
const VMIN = [-0.209563, 0.6487], VMAX = [0.773857, 5.7924];        // grid range of V on [0, 30]: value, Y
const INFL = [[1.8652, 0.119595], [7.0912, 0.762253]];               // inflection points: Y, V there
const DY = 0.1;                                                       // samples of V at Y = 0, 0.1, ..., 11.5
const VS = [0.0000, -0.0652, -0.1167, -0.1557, -0.1832, -0.2005, -0.2086, -0.2086, -0.2013, -0.1878, -0.1688, -0.1452,
  -0.1177, -0.0870, -0.0537, -0.0185, 0.0183, 0.0561, 0.0944, 0.1330, 0.1715, 0.2096, 0.2471, 0.2837, 0.3192, 0.3536,
  0.3867, 0.4183, 0.4485, 0.4772, 0.5043, 0.5299, 0.5539, 0.5763, 0.5972, 0.6166, 0.6345, 0.6510, 0.6661, 0.6799, 0.6925,
  0.7039, 0.7141, 0.7233, 0.7315, 0.7387, 0.7451, 0.7506, 0.7554, 0.7596, 0.7630, 0.7659, 0.7683, 0.7702, 0.7716, 0.7727,
  0.7734, 0.7737, 0.7739, 0.7737, 0.7734, 0.7728, 0.7721, 0.7713, 0.7704, 0.7694, 0.7683, 0.7671, 0.7659, 0.7647, 0.7634,
  0.7621, 0.7609, 0.7596, 0.7584, 0.7572, 0.7560, 0.7548, 0.7537, 0.7526, 0.7516, 0.7505, 0.7496, 0.7486, 0.7478, 0.7469,
  0.7461, 0.7453, 0.7446, 0.7439, 0.7433, 0.7427, 0.7421, 0.7416, 0.7411, 0.7406, 0.7402, 0.7397, 0.7394, 0.7390, 0.7387,
  0.7384, 0.7381, 0.7378, 0.7376, 0.7373, 0.7371, 0.7369, 0.7367, 0.7366, 0.7364, 0.7363, 0.7362, 0.7360, 0.7359, 0.7358];

// One horizontal scale for Re c and V, the same scale for Im c: true scale.
const S = 380, XV0 = 820, X = (v) => XV0 + S * v;
const XL = 722, XR = 1186;                 // plot columns
const AX = 178, TOP = 66;                  // real axis and top of the plane of c
const PL = 372, K = 11;                    // wall of the magnified layer, and pixels per unit of Y
const FR = 244;                            // top of the frame of the magnified layer
const Yy = (y) => PL - K * y;

function check() {
  const re = Number(CSTAR_RE[0]), im = Number(CSTAR_IM[0]);
  // c* inside the open disc |c - c_s| < 0.05 with its whole enclosure, and Im c* > 0.1464 (Theorem A (ii))
  const d = Math.hypot(re - CS[0], im - CS[1]) + Math.hypot(CSTAR_RE[1], CSTAR_IM[1]);
  if (!(d < RADIUS && im - CSTAR_IM[1] > 0.1464)) throw new Error('c* inside the circle, above 0.1464');
  if (!(MIN_ABS_E > 0.049)) throw new Error('|E| > 0.049 on the circle');
  // the circle stays in the upper half-plane: the disc lies above the axis
  if (!(CS[1] - RADIUS > 0.09)) throw new Error('circle above the axis');
  // the label is the rounding of both ends of each enclosure
  for (const [[mid, rad], lab] of [[CSTAR_RE, CSTAR_LABEL[0]], [CSTAR_IM, CSTAR_LABEL[1]]])
    for (const e of [Number(mid) - rad, Number(mid) + rad]) if (e.toFixed(5) !== lab) throw new Error('c* label ' + lab);
  // V_inf = -phi(t0), printed as 0.735
  const vinf = -Number(PHI_T0[0]);
  if (vinf.toFixed(3) !== '0.735') throw new Error('V_inf label');
  // the samples: V(0) = 0, the dip, the overshoot above V_inf and the decay towards it, two inflection points
  if (VS.length !== 116 || VS[0] !== 0) throw new Error('samples');
  const lo = Math.min(...VS), hi = Math.max(...VS);
  if (!(Math.abs(lo - VMIN[0]) < 0.002 && Math.abs(hi - VMAX[0]) < 0.001)) throw new Error('range of V vs probe');
  if (!(hi > vinf + 0.03 && VS[VS.length - 1] > vinf && VS[VS.length - 1] < vinf + 0.002)) throw new Error('overshoot');
  // first inflection point: the one sign change of the second difference on [0, 4] (beyond Y = 6 the second differences
  // of four-decimal samples are below their rounding error, so the second point is checked against the probe instead)
  const sec = VS.slice(1, 40).map((v, i) => VS[i] - 2 * v + VS[i + 2]);
  const flips = sec.map((s, i) => (i && Math.sign(s) !== Math.sign(sec[i - 1]) ? (i + 0.5) * DY : null)).filter((x) => x !== null);
  if (!(flips.length === 1 && Math.abs(flips[0] - INFL[0][0]) < 0.15)) throw new Error('first inflection point ' + flips);
  const at = (y) => { const i = Math.floor(y / DY), t = y / DY - i; return VS[i] * (1 - t) + VS[i + 1] * t; };
  for (const [y, v] of INFL) if (!(Math.abs(at(y) - v) < 1e-3)) throw new Error('inflection value at ' + y);
  if (!(INFL[1][0] > VMAX[1] && Math.abs(at(VMIN[1]) - VMIN[0]) < 2e-3 && Math.abs(at(VMAX[1]) - VMAX[0]) < 1e-3)) throw new Error('extremes');
  // the drawing: true scale, the circle and labels inside the plane, the guides at the ends of the range of V
  if (!(X(VMIN[0]) > XL + 10 && X(VMAX[0]) < XR - 60 && X(CS[0]) - S * RADIUS > X(0) + 10)) throw new Error('horizontal scale');
  if (!(AX - S * (CS[1] + RADIUS) > TOP + 8)) throw new Error('circle inside the plane');
  if (!(Yy(11.5) > FR)) throw new Error('profile inside its frame');
  return true;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const plainLen = (s) => s.replace(/&lt;|&gt;|&amp;/g, 'x').length;
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L') => {
  esc(s); TEXTS.push({ x: +x, y: +y, n: plainLen(s), size, anchor, weight, col, s });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings, [s] for a subscript s, [s, '^'] for a superscript s, or [s, 'it'] for s in a serif
// italic at full size (the viscosity nu, which reads as a v in the sans-serif face); an optional third entry sets the
// relative size of a subscript or superscript (default 0.7), so that the asterisk of c_* stays legible.
function formula(x, y, parts, size, color, col = 'R', anchor = 'start', weight = 'normal') {
  let body = '', n = 0;
  for (const p of parts) {
    if (typeof p === 'string') { body += esc(p); n += plainLen(p); continue; }
    if (p[1] === 'it') { body += `<tspan font-family="Georgia,'Times New Roman',serif" font-style="italic">${esc(p[0])}</tspan>`; n += p[0].length; continue; }
    const dd = p[1] === '^' ? -0.38 : 0.3, sc = p[2] || 0.7;
    body += `<tspan dy="${f(size * dd)}" font-size="${f(size * sc)}">${esc(p[0])}</tspan><tspan dy="${f(-size * dd)}">\u200b</tspan>`;
    n += sc * p[0].length;
  }
  TEXTS.push({ x: +x, y: +y, n, size, anchor, weight, col, s: body });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}
const CSTAR = ['c', ['∗', '_', 1.05]];
const T0 = ['t', ['0']];
const NU = ['ν', 'it'];

function arrow(x0, x1, y, color, w = 1.6) {
  const dir = Math.sign(x1 - x0), hx = x1 - 7 * dir;
  return `<line x1="${f(x0)}" y1="${y}" x2="${f(hx)}" y2="${y}" stroke="${color}" stroke-width="${w}"/>` +
    `<path d="M ${f(x1)} ${y} L ${f(hx)} ${f(y - 4)} L ${f(hx)} ${f(y + 4)} Z" fill="${color}"/>`;
}

function plane() {
  let o = '';
  const cx = X(CS[0]), cy = AX - S * CS[1], r = S * RADIUS;
  o += `<rect x="${XL}" y="${TOP}" width="${XR - XL}" height="${AX - TOP}" rx="6" fill="${ink}" fill-opacity="0.05"/>`;
  o += text(586, 52, 'CERTIFIED HERE, IN BALL ARITHMETIC', 10.5, PROVED, 'start', 'bold', 'R');
  o += text(586, 100, 'eigenvalues c', 13, ink, 'start', 'bold', 'A');
  o += text(586, 116, 'of the Rayleigh', 11, dim, 'start', 'normal', 'A');
  o += text(586, 131, 'problem for V,', 11, dim, 'start', 'normal', 'A');
  o += text(586, 146, 'wave number √0.1', 11, dim, 'start', 'normal', 'A');
  // axes: the real axis with the range of V, and the imaginary axis at Re c = 0
  o += `<line x1="${f(X(0))}" y1="${AX}" x2="${f(X(0))}" y2="${TOP + 6}" stroke="${faint}" stroke-width="1" stroke-dasharray="3 3"/>`;
  o += formula(X(0) + 6, TOP + 17, ['Im c'], 11, dim, 'P');
  o += `<line x1="${XL}" y1="${AX}" x2="${XR}" y2="${AX}" stroke="${dim}" stroke-width="1.3"/>`;
  o += `<line x1="${f(X(VMIN[0]))}" y1="${AX}" x2="${f(X(VMAX[0]))}" y2="${AX}" stroke="${AMBER}" stroke-width="5" stroke-opacity="0.85"/>`;
  o += text(X(0), AX + 17, '0', 11, dim, 'middle', 'normal', 'P');
  o += text(X(0.30), AX + 17, 'range of V', 11, AMBER, 'middle', 'normal', 'P');
  o += text(XR, AX + 17, 'Re c', 11, dim, 'end', 'normal', 'P');
  // the certified circle and the eigenvalue
  o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${PROVED}" fill-opacity="0.12" stroke="${PROVED}" stroke-width="2"/>`;
  o += `<path d="M ${f(cx - 5)} ${f(cy - 5)} L ${f(cx + 5)} ${f(cy + 5)} M ${f(cx - 5)} ${f(cy + 5)} L ${f(cx + 5)} ${f(cy - 5)}" stroke="${ink}" stroke-width="2"/>`;
  const lx = cx + r + 10;
  o += text(lx, cy - 8, 'exactly one eigenvalue inside the circle', 11.5, ink, 'start', 'bold', 'P');
  o += formula(lx, cy + 8, CSTAR.concat([' ≈ ' + CSTAR_LABEL[0] + ' + ' + CSTAR_LABEL[1] + ' i']), 11.5, ink, 'P');
  o += text(lx, cy + 23, 'a simple zero of the Evans function', 10.5, dim, 'start', 'normal', 'P');
  return o;
}

function layer() {
  let o = '';
  // the channel: two plates sliding in opposite directions, the linear Couette profile, the layer at the lower wall
  const ix0 = 590, ix1 = 706, up = 262, lo = 362, mid = (up + 6 + lo) / 2, xm = (ix0 + ix1) / 2;
  o += text(586, 224, 'the boundary layer', 12, AMBER, 'start', 'bold', 'A');
  o += formula(586, 239, ['profile V at '].concat(T0, [' = 7.65']), 11, dim, 'A');
  o += `<rect x="${ix0}" y="${up}" width="${ix1 - ix0}" height="6" fill="${PLATE}"/>`;
  o += `<rect x="${ix0}" y="${lo}" width="${ix1 - ix0}" height="6" fill="${PLATE}"/>`;
  o += arrow(xm - 26, xm + 26, up - 8, dim) + arrow(xm + 26, xm - 26, lo + 15, dim);
  o += `<line x1="${xm}" y1="${up + 6}" x2="${xm}" y2="${lo}" stroke="${faint}" stroke-width="1"/>`;
  for (const y of [278, 296, 314, 332]) { const u = 36 * (mid - y) / (mid - up - 6); if (Math.abs(u) > 9) o += arrow(xm, xm + u, y, faint, 1.2); }
  o += `<rect x="${ix0}" y="${lo - 7}" width="${ix1 - ix0}" height="7" fill="${AMBER}" fill-opacity="0.6"/>`;
  o += text(586, 392, 'plane Couette flow', 10.5, dim, 'start', 'normal', 'A');
  // the magnified layer: frame, callout lines, wall, axis V = 0
  o += `<rect x="${XL}" y="${FR}" width="${XR - XL}" height="${PL + 8 - FR}" rx="4" fill="none" stroke="${faint}" stroke-width="1" stroke-opacity="0.7"/>`;
  o += `<line x1="${ix1}" y1="${lo - 7}" x2="${XL}" y2="${FR}" stroke="${faint}" stroke-width="1" stroke-opacity="0.7"/>`;
  o += `<line x1="${ix1}" y1="${lo}" x2="${XL}" y2="${PL + 8}" stroke="${faint}" stroke-width="1" stroke-opacity="0.7"/>`;
  o += `<rect x="${XL}" y="${PL}" width="${XR - XL}" height="8" fill="${PLATE}"/>`;
  o += `<line x1="${X(0)}" y1="${PL}" x2="${X(0)}" y2="${FR + 6}" stroke="${faint}" stroke-width="1" stroke-dasharray="3 3"/>`;
  o += text(X(0) + 6, FR - 6, 'magnified: V against the distance Y from the wall', 10.5, dim, 'start', 'normal', 'P');
  // the profile, with the area between it and the axis V = 0
  const pts = VS.map((v, i) => `${f(X(v))} ${f(Yy(i * DY))}`);
  o += `<path d="M ${f(X(0))} ${PL} L ${pts.join(' L ')} L ${f(X(0))} ${f(Yy(11.5))} Z" fill="${AMBER}" fill-opacity="0.13"/>`;
  o += `<path d="M ${pts.join(' L ')}" fill="none" stroke="${AMBER}" stroke-width="2.4" stroke-linejoin="round"/>`;
  // guides from the smallest and largest values of V to the ends of the range of V on the real axis
  for (const [v, y] of [VMIN, VMAX]) o += `<line x1="${f(X(v))}" y1="${AX + 3}" x2="${f(X(v))}" y2="${f(Yy(y) - 4)}" stroke="${AMBER}" stroke-width="1" stroke-dasharray="4 3" stroke-opacity="0.8"/>`;
  // inflection points and overshoot
  for (const [y, v] of INFL) o += `<circle cx="${f(X(v))}" cy="${f(Yy(y))}" r="3.6" fill="${ink}" stroke="${AMBER}" stroke-width="1.5"/>`;
  o += text(X(INFL[0][1]) + 10, Yy(INFL[0][0]) + 13, 'inflection point', 11, ink, 'start', 'normal', 'P');
  o += text(X(INFL[1][1]) - 10, Yy(INFL[1][0]) + 4, 'inflection point', 11, ink, 'end', 'normal', 'P');
  o += text(X(VMAX[0]) + 9, Yy(VMAX[1]) + 4, 'overshoot', 11, ink, 'start', 'normal', 'P');
  o += formula(X(VS[VS.length - 1]) - 7, Yy(11.5) + 12, ['V', ['∞'], ' ≈ ' + (-Number(PHI_T0[0])).toFixed(3)], 11, dim, 'P', 'end');
  o += text(XR, 392, 'V = 0 at the wall', 10.5, dim, 'end', 'normal', 'P');
  return o;
}

function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8], A: [580, 716], P: [XL - 8, W - 8] };
  for (const t of TEXTS) {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x, x1 = x0 + wdt;
    if (x0 < 8 || x1 > W - 8 || t.y - t.size < 6 || t.y + 0.3 * t.size > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  }
  // labels in the plot must not cross the guides, the curve or each other
  const boxes = TEXTS.filter((t) => t.col === 'P').map((t) => {
    const wdt = t.n * t.size * (t.weight === 'bold' ? 0.58 : 0.52);
    const x0 = t.anchor === 'middle' ? t.x - wdt / 2 : t.anchor === 'end' ? t.x - wdt : t.x;
    return { s: t.s, x0, x1: x0 + wdt, y0: t.y - 0.75 * t.size, y1: t.y + 0.25 * t.size };
  });
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) throw new Error('labels overlap: ' + a.s + ' / ' + b.s);
  }
  const guides = [[X(VMIN[0]), AX + 3, Yy(VMIN[1]) - 4], [X(VMAX[0]), AX + 3, Yy(VMAX[1]) - 4]];
  for (const b of boxes) for (const [gx, gy0, gy1] of guides) if (b.x0 - 2 < gx && gx < b.x1 + 2 && b.y0 < gy1 && gy0 < b.y1) throw new Error('label crosses a guide: ' + b.s);
  const curve = VS.map((v, i) => [X(v), Yy(i * DY)]);
  for (const b of boxes) for (const [px, py] of curve) if (b.x0 - 2 < px && px < b.x1 + 2 && b.y0 - 2 < py && py < b.y1 + 2) throw new Error('label touches the curve: ' + b.s);
}

function render() {
  let s = '';
  s += text(40, 64, 'An eigenvalue off the line', 30, ink, 'start', 'bold');
  s += formula(40, 94, ['the claim behind the ', NU, ['1/2', '^'], ' threshold for Couette flow, proved'], 16, PROVED, 'L');
  const body = ['Plane Couette flow, a viscous fluid sheared between two walls',
    'sliding in opposite directions, is linearly stable at every',
    'Reynolds number. Bian, Grenier, Masmoudi and Zhao showed that',
    null,
    'but their proof of instability assumed a claim supported only',
    'numerically: one boundary layer built by the heat equation has',
    'a Rayleigh eigenvalue off the real line. Two independent',
    'certificates in ball arithmetic now prove the claim, with',
    'exactly one eigenvalue inside the circle drawn on the right.'];
  body.forEach((l, i) => {
    s += l === null ? formula(40, 134 + 20 * i, ['its threshold of instability in high Sobolev norms is ', NU, ['1/2', '^'], ','], 15, ink, 'L')
      : text(40, 134 + 20 * i, l, 15, ink);
  });
  s += text(40, 330, 'Computer-assisted (ball arithmetic) and AI-assisted; not peer reviewed.', 12, dim);
  s += formula(40, 346, ['Only the profile at '].concat(T0, [' = 7.65 and wave number √0.1; how many unstable']), 12, dim, 'L');
  s += text(40, 362, 'eigenvalues it has is not determined. The threshold theorem itself rests on', 12, dim);
  s += text(40, 378, 'the cited proof of Bian, Grenier, Masmoudi and Zhao, not re-checked here.', 12, dim);
  s += plane() + layer();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = 'Banner for a release proving the claim behind the threshold of instability of plane Couette flow. Headline: An eigenvalue off the line; below it, the claim behind the nu to the one-half threshold for Couette flow, proved. Text: plane Couette flow, a viscous fluid sheared between two walls sliding in opposite directions, is linearly stable at every Reynolds number; Bian, Grenier, Masmoudi and Zhao showed that its threshold of instability in high Sobolev norms is nu to the one-half, but their proof of instability assumed a claim supported only numerically: one boundary layer built by the heat equation has a Rayleigh eigenvalue off the real line; two independent certificates in ball arithmetic now prove the claim, with exactly one eigenvalue inside the circle drawn on the right. A note says the work is computer-assisted with ball arithmetic and AI-assisted and not peer reviewed, that only the profile at t0 = 7.65 and wave number root 0.1 is treated, that how many unstable eigenvalues it has is not determined, and that the threshold theorem itself rests on the cited proof of Bian, Grenier, Masmoudi and Zhao, which was not re-checked. Right, below, a small channel with two plates sliding in opposite directions, the straight Couette profile between them and a thin amber layer at the lower plate, with lines to a magnified panel: the profile V against the distance Y from the wall, starting at 0 on the wall, dipping to negative values, rising through an inflection point, overshooting its limit V infinity of about 0.735 and settling back, with a second inflection point on the way down. Right, above, the plane of the eigenvalue c of the Rayleigh problem for V at wave number root 0.1, under the heading certified here, in ball arithmetic: the real axis carries the range of V, joined by dashed amber guides to the smallest and largest values of the profile below, and above the axis a teal circle with a cross at its centre, labelled exactly one eigenvalue inside the circle, c* about 0.15178 + 0.14642 i, a simple zero of the Evans function. Re c and V share one horizontal scale and Im c is drawn at the same scale.';

// Thumbnail hero: the real axis with the range of V and the circle with its cross, with short, large labels.
const thumbnailHero = () => {
  check();
  const x = (v) => 110 + 400 * v, ax = 214, cx = x(CS[0]), cy = ax - 400 * CS[1], r = 400 * RADIUS;
  let o = '';
  o += `<line x1="20" y1="${ax}" x2="540" y2="${ax}" stroke="${dim}" stroke-width="2.5"/>`;
  o += `<line x1="${f(x(VMIN[0]))}" y1="${ax}" x2="${f(x(VMAX[0]))}" y2="${ax}" stroke="${AMBER}" stroke-width="9" stroke-opacity="0.85"/>`;
  o += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${PROVED}" fill-opacity="0.15" stroke="${PROVED}" stroke-width="3.5"/>`;
  o += `<path d="M ${f(cx - 8)} ${f(cy - 8)} L ${f(cx + 8)} ${f(cy + 8)} M ${f(cx - 8)} ${f(cy + 8)} L ${f(cx + 8)} ${f(cy - 8)}" stroke="${ink}" stroke-width="3.5"/>`;
  o += `<text x="${f(cx + r + 18)}" y="${f(cy + 9)}" fill="${ink}" font-family="${SANS}" font-size="26" font-weight="bold">c<tspan dy="7" font-size="20">∗</tspan></text>`;
  o += `<text x="${f(x(0.28))}" y="${ax + 34}" fill="${AMBER}" font-family="${SANS}" font-size="22" text-anchor="middle">range of V</text>`;
  o += `<text x="540" y="${ax + 34}" fill="${dim}" font-family="${SANS}" font-size="22" text-anchor="end">Re c</text>`;
  return `<div class="eq-label">PLANE COUETTE FLOW · RAYLEIGH PROBLEM</div>
  <svg viewBox="0 0 560 270" style="width:100%;height:200px" aria-label="The real axis carries the range of the boundary-layer profile V; above it, a certified circle contains exactly one eigenvalue c*, off the real line.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">an eigenvalue off the line</div>
  <div class="note">computer-assisted · ball arithmetic · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
