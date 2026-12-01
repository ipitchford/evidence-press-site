'use strict';
// Banner for fixed-weight-pooling-tail-index (DOI 10.5281/zenodo.24723255).
// Source: Theorem 1.1 (Student-t and Kaniadakis links: an exact fixed-weight pool of disagreeing calibrated
// forecasters exists iff sum a_i^nu > 1; with weights summing to one iff nu < 1; never for logit or probit) and
// Example 3.1 (forecasts 1/2, 13/14, 97/98, ...). Positions are computed from the exact links: Student t with
// nu = 1/2 quantiles t(13/14) = 20.151, t(97/98) = 987.76; logit(13/14) = ln 13, logit(97/98) = ln 97.
// Each transformed scale is drawn so that 13/14 lands at the same place; the Student point for 97/98 lies far
// off the drawn range and is shown beyond a marked break.
const ink = '#f3efe6', muted = '#cfc8ba', dim = '#aaa293';
const colors = ['#f2b46b', '#93c8d9'];
const SANS = 'Arial,Helvetica,sans-serif';
const f = v => (+v).toFixed(1);
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal') =>
  `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;

// Probability axis: p in [0, 1] -> x in [P0, P1].
const P0 = 80, P1 = 520, PY = 228;
const px = p => P0 + (P1 - P0) * p;
// Transformed scales: value 0 at x(1/2); the value at 13/14 at x = X0 + U on both scales.
const X0 = px(0.5), U = 250;
const STUDENT = { y: 152, v1314: 20.1509852508206, v9798: 987.7627546679032 };
const LOGIT = { y: 322, v1314: Math.log(13), v9798: Math.log(97) };
const probs = [[0.5, '1/2'], [13 / 14, '13/14'], [97 / 98, '97/98']];

function draw(a = colors[0], b = colors[1]) {
  let s = '';
  s += text(48, 52, 'Exact averaging needs a heavy tail', 30, ink, 'start', 'bold');
  s += text(48, 80, 'The same calibrated forecasts, placed on two averaging scales', 15.5, dim);

  // probability axis
  s += `<path d="M${P0} ${PY} L${P1} ${PY}" stroke="${ink}" stroke-width="2.2"/>`;
  s += `<path d="M${P0} ${PY - 7} L${P0} ${PY + 7} M${P1} ${PY - 7} L${P1} ${PY + 7}" stroke="${ink}" stroke-width="2"/>`;
  s += text(P0, PY + 26, '0', 15, muted, 'middle');
  s += text(P1 + 14, PY + 5, '1', 15, muted, 'start');
  s += text(P0 - 10, PY - 14, 'probability', 14, dim, 'start');

  // Student-t (nu = 1/2) scale, above
  const sx = v => X0 + U * v / STUDENT.v1314;
  const BREAK = 1010, SEND = 1150, SP = 1110; // break marker and the 97/98 point beyond it
  s += `<path d="M${X0} ${STUDENT.y} L${BREAK - 8} ${STUDENT.y}" stroke="${a}" stroke-width="3"/>`;
  s += `<path d="M${BREAK + 8} ${STUDENT.y} L${SEND} ${STUDENT.y}" stroke="${a}" stroke-width="3"/>`;
  s += `<path d="M${BREAK - 14} ${STUDENT.y + 10} L${BREAK - 2} ${STUDENT.y - 10} M${BREAK + 2} ${STUDENT.y + 10} L${BREAK + 14} ${STUDENT.y - 10}" stroke="${ink}" stroke-width="2"/>`;
  s += text(BREAK, STUDENT.y + 30, 'scale break', 12.5, dim, 'middle');
  const studentX = [sx(0), sx(STUDENT.v1314), SP];

  // logit scale, below (dashed)
  const lx = v => X0 + U * v / LOGIT.v1314;
  const logitX = [lx(0), lx(LOGIT.v1314), lx(LOGIT.v9798)];
  s += `<path d="M${X0} ${LOGIT.y} L${f(lx(LOGIT.v9798) + 60)} ${LOGIT.y}" stroke="${b}" stroke-width="3" stroke-dasharray="10 6"/>`;

  // connectors from the probability ticks to both scales
  probs.forEach(([p, label], i) => {
    const x = px(p);
    s += `<path d="M${f(x)} ${PY - 8} L${f(x)} ${PY + 8}" stroke="${ink}" stroke-width="2"/>`;
    s += `<path d="M${f(x)} ${PY - 8} L${f(studentX[i])} ${STUDENT.y + 6}" stroke="${a}" stroke-width="1.6" opacity=".8" fill="none"/>`;
    s += `<path d="M${f(x)} ${PY + 8} L${f(logitX[i])} ${LOGIT.y - 6}" stroke="${b}" stroke-width="1.6" opacity=".8" fill="none"/>`;
    s += `<circle cx="${f(studentX[i])}" cy="${STUDENT.y}" r="5.5" fill="${a}"/>`;
    s += `<circle cx="${f(logitX[i])}" cy="${LOGIT.y}" r="5.5" fill="${b}"/>`;
    s += text(f(studentX[i]), STUDENT.y - 14, label, 14.5, ink, 'middle', 'bold');
    s += text(f(logitX[i]), LOGIT.y + 26, label, 14.5, ink, 'middle', 'bold');
  });
  s += text(f(px(0.5) - 12), PY - 14, '1/2', 13.5, muted, 'end');

  // conclusions attached to their scales
  s += text(600, 100, 'Student t, ν = 1/2: a heavy tail flings confident forecasts apart', 15.5, a, 'start', 'bold');
  s += text(600, 121, 'exact pooling possible iff Σ aᵢ<tspan baseline-shift="super" font-size="11">ν</tspan> &gt; 1; weights summing to one: ν &lt; 1', 14.5, ink);
  s += text(1160, 262, 'log-odds or probit: extremes squeezed together', 15.5, b, 'end', 'bold');
  s += text(1160, 284, 'disagreeing forecasters are never pooled exactly', 14.5, ink, 'end');
  s += text(1160, 388, 'Each scale drawn so 13/14 lines up · calibrated forecasts, fixed weights · constructed examples, not pooling advice', 12.5, muted, 'end');
  return s;
}

const description = 'Banner for a paper on when a fixed-weight average of calibrated probability forecasts can equal the exact Bayesian posterior. Headline: exact averaging needs a heavy tail. In the middle a probability axis runs from 0 to 1 with ticks at 1/2, 13/14 and 97/98, the forecasts of the paper\'s hand-checkable example. Lines carry the same three probabilities up to a Student t scale with nu = 1/2 (solid, warm colour) and down to the log-odds scale (dashed, cool colour); each scale is drawn so that 13/14 lands at the same place. On the heavy-tailed Student scale 97/98 is flung so far out that it lies beyond a marked scale break; on the log-odds scale it sits only a little beyond 13/14. Labels: on the Student t scale exact pooling is possible exactly when the sum of a_i to the power nu exceeds 1 (with weights summing to one, when nu is below 1); on log-odds or probit scales extremes are squeezed together and disagreeing calibrated forecasters are never pooled exactly. Footer: calibrated forecasts, fixed weights; constructed examples, not pooling advice.';

const thumbnailHero = () => {
  const ys = 40, yl = 150;
  return `<div class="eq-label">ONE FORECAST, TWO SCALES</div>
  <svg viewBox="0 0 430 190" style="width:100%;height:190px" aria-label="Three probabilities fanned out far on a heavy-tailed scale and only slightly on the log-odds scale">
    <path d="M20 95 L190 95" stroke="currentColor" stroke-width="3"/>
    <path d="M105 95 L105 ${ys} M178 95 L230 ${ys} M188 95 L420 ${ys}" stroke="#f2b46b" stroke-width="2.5"/>
    <path d="M105 95 L105 ${yl} M178 95 L230 ${yl} M188 95 L298 ${yl}" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5" opacity=".8"/>
    <circle cx="420" cy="${ys}" r="7" fill="#f2b46b"/><circle cx="298" cy="${yl}" r="7" fill="currentColor"/>
  </svg>
  <div class="eq">Σ a<sub>i</sub><sup>ν</sup> <span class="hl">&gt; 1</span></div>
  <div class="note">heavy-tailed scales only; never log-odds or probit</div>
  <div class="eq-foot">calibrated forecasts · fixed weights</div>`;
};

module.exports = { draw, colors, description, thumbnailHero };
