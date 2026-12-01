'use strict';
// Banner for absolute-stable-portfolio-crossings (DOI 10.5281/zenodo.24729341).
// Source: Corollary 2.6 and Figure 1 (phase picture, drawn by code/phase_figure.py): the order holds for
// |beta| <= tan(pi alpha/6)/tan(pi alpha/2), for every beta when alpha <= alpha* (0.688 < alpha* < 3/4, Simon), and
// for |beta| = 1; Corollary 2.2: it fails for each fixed 0 < |beta| < 1 in an unspecified left neighbourhood of
// alpha = 1 (drawn qualitatively); Section 6: certified crossings at (0.99, 0.3) and (0.98, 0.6).
const ink = '#f4f0e8', dim = '#b3ab9c';
const colors = ['#8fd3c2', '#e3a0c8', '#f0c987'];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

const g = (al) => (al <= 1e-9 ? 1 / 3 : Math.tan(Math.PI * al / 6) / Math.tan(Math.PI * al / 2));
const ALOW = 0.688, AHIGH = 0.75;
function check() {
  if (!(Math.abs(g(1e-6) - 1 / 3) < 1e-6 && g(0.999999) < 1e-5 && g(0.5) < g(0.2))) throw new Error('boundary curve');
  if (!(g(0.99) < 0.3 && g(0.98) < 0.6)) throw new Error('certified points must lie outside the proved region');
}

// Phase plot in a box: alpha across [0,1], |beta| up [0,1].
function plot(X, Y, w, h, c, small = false) {
  const px = (al) => X + al * w, py = (b) => Y + h - b * h;
  const [hold, fail, band] = c;
  let s = '';
  s += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${ink}" fill-opacity="0.06" stroke="${ink}" stroke-opacity="0.5"/>`;
  s += `<rect x="${X}" y="${Y}" width="${px(ALOW) - X}" height="${h}" fill="${hold}" fill-opacity="0.38"/>`;
  s += `<rect x="${px(ALOW)}" y="${Y}" width="${px(AHIGH) - px(ALOW)}" height="${h}" fill="${band}" fill-opacity="0.22"/>`;
  let d = `M${px(0)} ${py(0)}`;
  for (let i = 0; i <= 200; i++) { const al = i / 200 * 0.9995; d += `L${px(al).toFixed(1)} ${py(g(al)).toFixed(1)}`; }
  d += `L${px(1)} ${py(0)}Z`;
  s += `<path d="${d}" fill="${hold}" fill-opacity="0.75"/>`;
  // fails: a narrow qualitative strip hugging alpha = 1, strictly between the curve and |beta| = 1
  const a0 = 0.955;
  let f = `M${px(a0)} ${py(0.97)}L${px(1)} ${py(0.97)}L${px(1)} ${py(0.03)}`;
  for (let i = 40; i >= 0; i--) { const al = a0 + (1 - a0) * i / 40; f += `L${px(al).toFixed(1)} ${py(Math.max(g(al), 0) + 0.03).toFixed(1)}`; }
  s += `<path d="${f}Z" fill="${fail}" fill-opacity="0.9"/>`;
  s += `<path d="M${X} ${Y}H${X + w}" stroke="${hold}" stroke-width="${small ? 4 : 6}"/>`;
  s += `<path d="M${X} ${Y + h}H${X + w}" stroke="${hold}" stroke-width="${small ? 3 : 4}"/>`;
  for (const [al, b] of [[0.99, 0.3], [0.98, 0.6]]) s += `<circle cx="${px(al)}" cy="${py(b)}" r="${small ? 4 : 5.5}" fill="${ink}" stroke="#1d1a16" stroke-width="1.5"/>`;
  return { s, px, py };
}

const draw = (a = colors[0], b = colors[1], m = colors[2]) => {
  check();
  let s = text(48, 70, 'Balancing heavy-tailed risks:', 34, ink, 'start', 'bold');
  s += text(48, 112, 'true here, false near index one', 34, ink, 'start', 'bold');
  s += text(48, 150, 'Does splitting exposure evenly make the total size of', 16, dim);
  s += text(48, 172, 'stable shocks stochastically larger? Proved map:', 16, dim);
  const L = (y, col, op, label) => `<rect x="48" y="${y - 15}" width="26" height="18" rx="3" fill="${col}" fill-opacity="${op}"/>` + text(86, y, label, 17, ink);
  s += L(214, a, 0.75, '<tspan font-weight="bold">holds</tspan>: symmetric, mild skew, one-sided');
  s += L(244, a, 0.38, '<tspan font-weight="bold">holds</tspan>: every skewness for index α ≤ 0.688');
  s += L(274, m, 0.4, 'threshold α* lies between 0.688 and 0.75');
  s += L(304, b, 0.9, '<tspan font-weight="bold">fails</tspan>: skewed shocks close to index one');
  s += `<circle cx="61" cy="328" r="5.5" fill="${ink}" stroke="#1d1a16" stroke-width="1.5"/>` + text(86, 334, 'certified crossings at (0.99, 0.3) and (0.98, 0.6)', 17, ink);
  s += text(48, 372, 'unshaded: <tspan font-weight="bold">open</tspan>   ·   curve: skewness angle π/6', 15, dim);
  const X = 640, Y = 40, w = 500, h = 290;
  const p = plot(X, Y, w, h, [a, b, m]);
  s += p.s;
  s += text(p.px(0.84), p.py(0.62), 'open', 22, ink, 'middle', 'bold');
  s += text(p.px(0.3), p.py(0.6), 'holds', 24, '#1d1a16', 'middle', 'bold');
  s += text(p.px(0.93), p.py(0.82), 'fails', 18, ink, 'end', 'bold');
  s += text(X + w - 6, Y - 10, 'one-sided |β| = 1', 14, dim, 'end');
  s += text(p.px(0.5), Y + h - 8, 'symmetric β = 0', 14, '#1d1a16', 'middle', 'bold');
  [['0', 0], ['0.688', ALOW], ['1', 1]].forEach(([t, al]) => { s += text(p.px(al), Y + h + 22, t, 15, ink, al === 0 ? 'start' : al === 1 ? 'end' : 'middle'); });
  s += text(X + w / 2 + 60, Y + h + 46, 'index α →', 16, dim, 'middle');
  s += text(X - 10, Y + 6, '1', 15, ink, 'end') + text(X - 10, Y + h, '0', 15, ink, 'end');
  s += `<text class="og-hide" x="${X - 16}" y="${Y + h / 2}" fill="${dim}" font-family="${SANS}" font-size="16" text-anchor="middle" transform="rotate(-90 ${X - 16} ${Y + h / 2})">skewness |β|</text>`;
  return s;
};

const description = 'Banner for a paper on balancing portfolios of absolute stable risks. Headline: Balancing heavy-tailed risks, true here, false near index one. A phase map with the stable index alpha across from 0 to 1 and skewness |beta| up from 0 to 1. The diversification order is proved to hold in a band for index up to 0.688 at every skewness, under the curve where the skewness angle is at most pi/6 (which starts at one third and falls to zero at index one, and includes the symmetric axis), and on the one-sided line |beta| = 1. A pale band between 0.688 and 0.75 marks where the threshold alpha* lies. A narrow strip next to index one, strictly between symmetric and one-sided, marks where the order is proved to fail; two dots mark the certified crossings at index 0.99, skewness 0.3 and index 0.98, skewness 0.6. The remaining area is open.';

const thumbnailHero = () => {
  check();
  const p = plot(30, 10, 380, 150, colors, true);
  return `<div class="eq-label">INDEX α ACROSS · SKEWNESS |β| UP</div>
  <svg viewBox="0 0 430 170" style="width:100%;height:170px" aria-label="Phase map of where the diversification order holds and fails">${p.s}</svg>
  <div class="eq"><span class="hl">fails</span> near index one</div>
  <div class="note">certified at 0.99 and 0.98</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
