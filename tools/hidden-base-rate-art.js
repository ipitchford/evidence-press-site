'use strict';
// Banner for hidden-base-rate-forecast-combination (DOI 10.5281/zenodo.25212704).
// "This image helps the reader understand" that when two forecasters share a base rate the combiner cannot see, one fixed
// formula of the product of their odds, F = r(r+3)/(r^2+6r+1), is never further than K = (5 sqrt 5 - 11)/8 (about 0.0225)
// in worst-case squared error from a forecast that saw all the evidence, whatever the hidden base rate, while two natural
// log-odds rules rise above K at some base rates.
// Layout: house banner layout (structure copied from tools/one-queue-first-art.js and tools/w-matching-reserves-art.js on
// site main): headline, plain statement and caveat in the left column; on the right a labelled plot. All text goes
// through text().
// Source: Figure 1(b) of the paper, values in figures/fig1_values.csv of the release (written by code/numerics/figures.py):
// worst regret at a fixed hidden prior over all conditionally independent experiments, for three rules of the product of
// odds, computed on a grid by the exact reduction of Lemma 1 (numerical illustration; Theorem 2 is the proof). The table
// below is that CSV verbatim (prior, F, geometric mean of odds, log-odds weight 0.5168). check() asserts K exactly, that F
// never exceeds K and touches it at priors 0.19 and 0.81 (p* = (3 - sqrt 5)/4 = 0.19098), the peaks 0.02290 (geometric
// mean of odds, at 0.25 and 0.75) and 0.022598 (weight 0.5168), and the worked example F(0.6, 0.8) = 54/73 in exact
// integers.
const FIG1B = [
  [0.0050, 0.00354753, 0.00293843, 0.00299888],
  [0.0100, 0.00615463, 0.00507733, 0.00519201],
  [0.0150, 0.00827077, 0.00685501, 0.00701608],
  [0.0200, 0.0100433, 0.00839011, 0.00859089],
  [0.0250, 0.0115527, 0.00974289, 0.00997755],
  [0.0300, 0.012851, 0.0109502, 0.0112137],
  [0.0350, 0.0139749, 0.012037, 0.0123248],
  [0.0400, 0.0149521, 0.0130216, 0.0133296],
  [0.0450, 0.0158045, 0.0139175, 0.0142422],
  [0.0500, 0.0165498, 0.0147356, 0.0150736],
  [0.0550, 0.0172027, 0.0154846, 0.0158328],
  [0.0600, 0.0177761, 0.0161715, 0.0165273],
  [0.0650, 0.0182809, 0.0168024, 0.0171631],
  [0.0700, 0.0187268, 0.0173824, 0.0177456],
  [0.0750, 0.0191224, 0.0179157, 0.0182793],
  [0.0800, 0.0194753, 0.0184061, 0.0187681],
  [0.0850, 0.0197921, 0.018857, 0.0192155],
  [0.0900, 0.0200786, 0.0192713, 0.0196245],
  [0.0950, 0.0203395, 0.0196515, 0.0199978],
  [0.1000, 0.0205787, 0.02, 0.0203379],
  [0.1050, 0.0207992, 0.0203188, 0.020647],
  [0.1100, 0.0210033, 0.0206099, 0.0209269],
  [0.1150, 0.0211926, 0.0208749, 0.0211796],
  [0.1200, 0.0213682, 0.0211155, 0.0214067],
  [0.1250, 0.0215307, 0.0213329, 0.0216097],
  [0.1300, 0.0216806, 0.0215286, 0.0217899],
  [0.1350, 0.0218181, 0.0217037, 0.0219486],
  [0.1400, 0.0219434, 0.0218594, 0.0220871],
  [0.1450, 0.0220566, 0.0219967, 0.0222064],
  [0.1500, 0.0221578, 0.0221177, 0.0223075],
  [0.1550, 0.0222469, 0.0222279, 0.0223914],
  [0.1600, 0.0223241, 0.0223224, 0.0224589],
  [0.1650, 0.0223895, 0.0224081, 0.0225109],
  [0.1700, 0.0224431, 0.0224827, 0.0225482],
  [0.1750, 0.0224851, 0.0225482, 0.0225743],
  [0.1800, 0.0225155, 0.0226056, 0.0225899],
  [0.1850, 0.0225345, 0.0226559, 0.0225978],
  [0.1900, 0.0225423, 0.0226997, 0.0225973],
  [0.1950, 0.0225389, 0.0227374, 0.0225898],
  [0.2000, 0.0225246, 0.0227696, 0.022576],
  [0.2050, 0.0224995, 0.0227976, 0.0225566],
  [0.2100, 0.0224638, 0.0228211, 0.0225328],
  [0.2150, 0.0224177, 0.0228405, 0.0225047],
  [0.2200, 0.0223612, 0.0228567, 0.0224724],
  [0.2250, 0.0222947, 0.0228694, 0.0224374],
  [0.2300, 0.0222183, 0.0228795, 0.0223989],
  [0.2350, 0.0221322, 0.022887, 0.0223586],
  [0.2400, 0.0220365, 0.0228919, 0.0223157],
  [0.2450, 0.0219315, 0.022895, 0.0222709],
  [0.2500, 0.0218173, 0.0228962, 0.0222248],
  [0.2550, 0.0216941, 0.0228957, 0.0221774],
  [0.2600, 0.0215621, 0.0228935, 0.0221288],
  [0.2650, 0.0214215, 0.0228901, 0.0220793],
  [0.2700, 0.0212725, 0.0228856, 0.0220292],
  [0.2750, 0.0211152, 0.02288, 0.0219785],
  [0.2800, 0.0209499, 0.0228735, 0.0219277],
  [0.2850, 0.0207767, 0.0228661, 0.0218767],
  [0.2900, 0.0205958, 0.022858, 0.0218257],
  [0.2950, 0.0204074, 0.0228492, 0.0217747],
  [0.3000, 0.0202117, 0.02284, 0.021724],
  [0.3050, 0.0200089, 0.0228303, 0.0216737],
  [0.3100, 0.0197991, 0.0228202, 0.0216237],
  [0.3150, 0.0195825, 0.0228098, 0.0215743],
  [0.3200, 0.0193594, 0.0227992, 0.0215255],
  [0.3250, 0.0191299, 0.0227884, 0.0214774],
  [0.3300, 0.0188942, 0.0227774, 0.0214302],
  [0.3350, 0.0186524, 0.0227664, 0.0213837],
  [0.3400, 0.0184049, 0.0227553, 0.021338],
  [0.3450, 0.0181517, 0.0227443, 0.0212935],
  [0.3500, 0.017893, 0.0227334, 0.0212499],
  [0.3550, 0.0176291, 0.0227225, 0.0212073],
  [0.3600, 0.0173601, 0.0227117, 0.0211659],
  [0.3650, 0.0170863, 0.0227012, 0.0211257],
  [0.3700, 0.0168077, 0.0226907, 0.0210865],
  [0.3750, 0.0165247, 0.0226805, 0.0210486],
  [0.3800, 0.0162374, 0.0226704, 0.0210121],
  [0.3850, 0.0159461, 0.0226608, 0.0209768],
  [0.3900, 0.0156508, 0.0226514, 0.0209427],
  [0.3950, 0.0153519, 0.0226423, 0.0209102],
  [0.4000, 0.0150495, 0.0226334, 0.0208789],
  [0.4050, 0.0147438, 0.0226249, 0.020849],
  [0.4100, 0.0146012, 0.0226168, 0.0208206],
  [0.4150, 0.0145156, 0.022609, 0.0207935],
  [0.4200, 0.0144454, 0.0226017, 0.020768],
  [0.4250, 0.0143878, 0.0225947, 0.020744],
  [0.4300, 0.0143409, 0.0225882, 0.0207214],
  [0.4350, 0.0143028, 0.022582, 0.0207003],
  [0.4400, 0.0142722, 0.0225762, 0.0206807],
  [0.4450, 0.0142477, 0.0225709, 0.0206626],
  [0.4500, 0.0142285, 0.0225659, 0.0206462],
  [0.4550, 0.0142137, 0.0225615, 0.0206312],
  [0.4600, 0.0142023, 0.0225575, 0.0206177],
  [0.4650, 0.0141936, 0.022554, 0.0206059],
  [0.4700, 0.0141873, 0.022551, 0.0205957],
  [0.4750, 0.0141828, 0.0225484, 0.0205869],
  [0.4800, 0.0141795, 0.0225462, 0.0205798],
  [0.4850, 0.0141774, 0.0225446, 0.0205742],
  [0.4900, 0.014176, 0.0225434, 0.0205703],
  [0.4950, 0.0141753, 0.0225427, 0.0205679],
  [0.5000, 0.014175, 0.0225424, 0.0205671],
  [0.5050, 0.0141753, 0.0225427, 0.0205679],
  [0.5100, 0.014176, 0.0225434, 0.0205703],
  [0.5150, 0.0141774, 0.0225446, 0.0205742],
  [0.5200, 0.0141795, 0.0225462, 0.0205798],
  [0.5250, 0.0141828, 0.0225484, 0.0205869],
  [0.5300, 0.0141873, 0.022551, 0.0205957],
  [0.5350, 0.0141936, 0.022554, 0.0206059],
  [0.5400, 0.0142023, 0.0225575, 0.0206177],
  [0.5450, 0.0142137, 0.0225615, 0.0206312],
  [0.5500, 0.0142285, 0.0225659, 0.0206462],
  [0.5550, 0.0142477, 0.0225709, 0.0206626],
  [0.5600, 0.0142722, 0.0225762, 0.0206807],
  [0.5650, 0.0143028, 0.022582, 0.0207003],
  [0.5700, 0.0143409, 0.0225882, 0.0207214],
  [0.5750, 0.0143878, 0.0225947, 0.020744],
  [0.5800, 0.0144454, 0.0226017, 0.020768],
  [0.5850, 0.0145156, 0.022609, 0.0207935],
  [0.5900, 0.0146012, 0.0226168, 0.0208206],
  [0.5950, 0.0147438, 0.0226249, 0.020849],
  [0.6000, 0.0150495, 0.0226334, 0.0208789],
  [0.6050, 0.0153519, 0.0226423, 0.0209102],
  [0.6100, 0.0156508, 0.0226514, 0.0209427],
  [0.6150, 0.0159461, 0.0226608, 0.0209768],
  [0.6200, 0.0162374, 0.0226704, 0.0210121],
  [0.6250, 0.0165247, 0.0226805, 0.0210486],
  [0.6300, 0.0168077, 0.0226907, 0.0210865],
  [0.6350, 0.0170863, 0.0227012, 0.0211257],
  [0.6400, 0.0173601, 0.0227117, 0.0211659],
  [0.6450, 0.0176291, 0.0227225, 0.0212073],
  [0.6500, 0.017893, 0.0227334, 0.0212499],
  [0.6550, 0.0181517, 0.0227443, 0.0212935],
  [0.6600, 0.0184049, 0.0227553, 0.021338],
  [0.6650, 0.0186524, 0.0227664, 0.0213837],
  [0.6700, 0.0188942, 0.0227774, 0.0214302],
  [0.6750, 0.0191299, 0.0227884, 0.0214774],
  [0.6800, 0.0193594, 0.0227992, 0.0215255],
  [0.6850, 0.0195825, 0.0228098, 0.0215743],
  [0.6900, 0.0197991, 0.0228202, 0.0216237],
  [0.6950, 0.0200089, 0.0228303, 0.0216737],
  [0.7000, 0.0202117, 0.02284, 0.021724],
  [0.7050, 0.0204074, 0.0228492, 0.0217747],
  [0.7100, 0.0205958, 0.022858, 0.0218257],
  [0.7150, 0.0207767, 0.0228661, 0.0218767],
  [0.7200, 0.0209499, 0.0228735, 0.0219277],
  [0.7250, 0.0211152, 0.02288, 0.0219785],
  [0.7300, 0.0212725, 0.0228856, 0.0220292],
  [0.7350, 0.0214215, 0.0228901, 0.0220793],
  [0.7400, 0.0215621, 0.0228935, 0.0221288],
  [0.7450, 0.0216941, 0.0228957, 0.0221774],
  [0.7500, 0.0218173, 0.0228962, 0.0222248],
  [0.7550, 0.0219315, 0.022895, 0.0222709],
  [0.7600, 0.0220365, 0.0228919, 0.0223157],
  [0.7650, 0.0221322, 0.022887, 0.0223586],
  [0.7700, 0.0222183, 0.0228795, 0.0223989],
  [0.7750, 0.0222947, 0.0228694, 0.0224374],
  [0.7800, 0.0223612, 0.0228567, 0.0224724],
  [0.7850, 0.0224177, 0.0228405, 0.0225047],
  [0.7900, 0.0224638, 0.0228211, 0.0225328],
  [0.7950, 0.0224995, 0.0227976, 0.0225566],
  [0.8000, 0.0225246, 0.0227696, 0.022576],
  [0.8050, 0.0225389, 0.0227374, 0.0225898],
  [0.8100, 0.0225423, 0.0226997, 0.0225973],
  [0.8150, 0.0225345, 0.0226559, 0.0225978],
  [0.8200, 0.0225155, 0.0226056, 0.0225899],
  [0.8250, 0.0224851, 0.0225482, 0.0225743],
  [0.8300, 0.0224431, 0.0224827, 0.0225482],
  [0.8350, 0.0223895, 0.0224081, 0.0225109],
  [0.8400, 0.0223241, 0.0223224, 0.0224589],
  [0.8450, 0.0222469, 0.0222279, 0.0223914],
  [0.8500, 0.0221578, 0.0221177, 0.0223075],
  [0.8550, 0.0220566, 0.0219967, 0.0222064],
  [0.8600, 0.0219434, 0.0218594, 0.0220871],
  [0.8650, 0.0218181, 0.0217037, 0.0219486],
  [0.8700, 0.0216806, 0.0215286, 0.0217899],
  [0.8750, 0.0215307, 0.0213329, 0.0216097],
  [0.8800, 0.0213682, 0.0211155, 0.0214067],
  [0.8850, 0.0211926, 0.0208749, 0.0211796],
  [0.8900, 0.0210033, 0.0206099, 0.0209269],
  [0.8950, 0.0207992, 0.0203188, 0.020647],
  [0.9000, 0.0205787, 0.02, 0.0203379],
  [0.9050, 0.0203395, 0.0196515, 0.0199978],
  [0.9100, 0.0200786, 0.0192713, 0.0196245],
  [0.9150, 0.0197921, 0.018857, 0.0192155],
  [0.9200, 0.0194753, 0.0184061, 0.0187681],
  [0.9250, 0.0191224, 0.0179157, 0.0182793],
  [0.9300, 0.0187268, 0.0173824, 0.0177456],
  [0.9350, 0.0182809, 0.0168024, 0.0171631],
  [0.9400, 0.0177761, 0.0161715, 0.0165273],
  [0.9450, 0.0172027, 0.0154846, 0.0158328],
  [0.9500, 0.0165498, 0.0147356, 0.0150736],
  [0.9550, 0.0158045, 0.0139175, 0.0142422],
  [0.9600, 0.0149521, 0.0130216, 0.0133296],
  [0.9650, 0.0139749, 0.012037, 0.0123248],
  [0.9700, 0.012851, 0.0109502, 0.0112137],
  [0.9750, 0.0115527, 0.00974289, 0.00997755],
  [0.9800, 0.0100433, 0.00839011, 0.00859089],
  [0.9850, 0.00827077, 0.00685501, 0.00701608],
  [0.9900, 0.00615463, 0.00507733, 0.00519201],
  [0.9950, 0.00354753, 0.00293843, 0.00299888],
];
const GROUND = '#1a1420', ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [MINT, ROSE, AMBER];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const f = (v) => Number(v).toFixed(1);
const K = (5 * Math.sqrt(5) - 11) / 8;            // 0.0225424859...
const PSTAR = (3 - Math.sqrt(5)) / 4;              // 0.190983...

function check() {
  if (Math.abs(K - 0.0225424859374) > 1e-12) throw new Error('K');
  if (FIG1B.length !== 199 || FIG1B[0][0] !== 0.005 || FIG1B[198][0] !== 0.995) throw new Error('grid');
  const peak = (j) => FIG1B.reduce((a, r) => (r[j] > a[j] ? r : a));
  // F never above K (grid values are rounded to 6 significant figures) and touches it at the grid points 0.19, 0.81
  for (const r of FIG1B) if (r[1] > K + 1e-7) throw new Error('F above K at ' + r[0]);
  const top = FIG1B.filter((r) => Math.abs(r[1] - K) < 1e-6).map((r) => r[0]);
  if (top.join() !== '0.19,0.81' || Math.abs(PSTAR - 0.190983) > 1e-6) throw new Error('F touches K only near p* and 1 - p*: ' + top);
  const g = peak(2), l = peak(3);
  if (g[0] !== 0.25 || g[2].toFixed(5) !== '0.02290') throw new Error('geometric peak ' + g);
  if (l[2 + 1].toFixed(6) !== '0.022598' || !(l[3] > K)) throw new Error('logit peak ' + l);
  // worked example of Section 1: odds 1.5 and 4 multiply to r = 6, F = 6*9/(36+36+1) = 54/73
  const r = 6n; if (r * (r + 3n) !== 54n || r * r + 6n * r + 1n !== 73n) throw new Error('F(0.6,0.8)');
  return { K: K.toFixed(5), fTouches: top, geometricPeak: [g[0], g[2]], logitPeak: [l[0], l[3]], example: '54/73' };
}

// ---- plot of Figure 1(b) (vertical axis zoomed to 0.016-0.0232; curves are clipped below) ----
const PL = { x0: 640, x1: 995, y0: 84, y1: 300, ymin: 0.016, ymax: 0.0232 };
const PX = (p) => PL.x0 + (PL.x1 - PL.x0) * p;
const PY = (v) => PL.y1 - ((PL.y1 - PL.y0) * (v - PL.ymin)) / (PL.ymax - PL.ymin);
const line = (j) => FIG1B.map((r) => `${f(PX(r[0]))},${f(PY(r[j]))}`).join(' ');
const LEG = [
  [ink, '1.3', '6 5', 'K = 0.02254', 'best possible guarantee'],
  [MINT, '3', '', 'F (Theorem 2)', 'equals K at 19% and 81%'],
  [ROSE, '2', '7 4', 'geometric mean of odds', 'peak 0.02290'],
  [AMBER, '2', '', 'log-odds weight 0.5168', 'peak 0.022598'],
];
function plot() {
  let o = '';
  o += `<defs><clipPath id="hbr-clip"><rect x="${PL.x0}" y="${PL.y0 - 14}" width="${PL.x1 - PL.x0}" height="${PL.y1 - PL.y0 + 14}"/></clipPath></defs>`;
  o += text((PL.x0 + PL.x1) / 2, 50, 'worst case at each hidden base rate', 14, ink, 'middle', 'bold');
  o += `<path d="M${PL.x0} ${PL.y1}H${PL.x1 + 8}M${PL.x0} ${PL.y1}V${PL.y0 - 12}" fill="none" stroke="${dim}" stroke-opacity="0.85" stroke-width="1.4"/>`;
  for (const [p, lab] of [[0, '0%'], [0.25, '25%'], [0.5, '50%'], [0.75, '75%'], [1, '100%']]) {
    o += `<line x1="${f(PX(p))}" y1="${PL.y1}" x2="${f(PX(p))}" y2="${PL.y1 + 5}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(f(PX(p)), PL.y1 + 19, lab, 11.5, dim, 'middle');
  }
  for (const v of [0.018, 0.020, 0.022]) {
    o += `<line x1="${PL.x0 - 5}" y1="${f(PY(v))}" x2="${PL.x0}" y2="${f(PY(v))}" stroke="${dim}" stroke-width="1.2"/>`;
    o += text(PL.x0 - 9, f(PY(v) + 4), v.toFixed(3), 11.5, dim, 'end');
  }
  o += text((PL.x0 + PL.x1) / 2, PL.y1 + 40, 'hidden base rate (prior probability)', 12.5, dim, 'middle');
  o += `<g transform="rotate(-90 ${PL.x0 - 58} ${(PL.y0 + PL.y1) / 2})">${text(PL.x0 - 58, (PL.y0 + PL.y1) / 2, 'worst-case regret', 12.5, dim, 'middle')}</g>`;
  o += `<line x1="${PL.x0}" y1="${f(PY(K))}" x2="${PL.x1}" y2="${f(PY(K))}" stroke="${ink}" stroke-width="1.3" stroke-dasharray="6 5" stroke-opacity="0.85"/>`;
  o += `<g clip-path="url(#hbr-clip)">`;
  o += `<polyline points="${line(2)}" fill="none" stroke="${ROSE}" stroke-width="2" stroke-dasharray="7 4"/>`;
  o += `<polyline points="${line(3)}" fill="none" stroke="${AMBER}" stroke-width="2"/>`;
  o += `<polyline points="${line(1)}" fill="none" stroke="${MINT}" stroke-width="3"/>`;
  o += `</g>`;
  for (const p of [0.19, 0.81]) o += `<circle cx="${f(PX(p))}" cy="${f(PY(K))}" r="4.5" fill="${MINT}" stroke="${ink}" stroke-width="1.2"/>`;
  // legend to the right of the plot
  LEG.forEach(([c, w, dash, a, b], i) => {
    const y = 92 + i * 56;
    o += `<line x1="1022" y1="${y}" x2="1062" y2="${y}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
    o += text(1022, y + 18, a, 12, c, 'start', 'bold');
    o += text(1022, y + 33, b, 11.5, dim, 'start');
  });
  o += text(1022, 318, 'vertical axis starts', 11, dim, 'start');
  o += text(1022, 332, 'at 0.016 (Figure 1b)', 11, dim, 'start');
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 70, 'Two forecasts, a hidden base rate:', 27, ink, 'start', 'bold');
  s += text(40, 104, 'one exact way to combine them', 27, ink, 'start', 'bold');
  s += text(40, 146, 'Two forecasters say 60% and 80%, and you do not know', 15, ink);
  s += text(40, 167, 'the base rate they started from. Multiply their odds and', 15, ink);
  s += text(40, 188, 'apply one fixed formula: 74%. In the worst case this is', 15, ink);
  s += text(40, 209, 'never further than K, about 0.0225 in squared error, from', 15, ink);
  s += text(40, 230, 'a forecast that saw all the evidence, and no rule can do', 15, ink);
  s += text(40, 251, 'better. The average-prior rule proposed in 2018 matches', 15, ink);
  s += text(40, 272, 'it when the two forecasters are equally informed.', 15, ink);
  s += text(40, 314, 'Worst-case guarantees for Bayesian, truthful forecasters', 12, dim);
  s += text(40, 330, 'with independent evidence. The proof for the average-prior', 12, dim);
  s += text(40, 346, 'rule is computer-assisted. Not peer reviewed.', 12, dim);
  s += plot();
  return s;
};

const description = 'Banner for a paper on combining two probability forecasts when the base rate is hidden. Headline: Two forecasts, a hidden base rate: one exact way to combine them. Text: two forecasters say 60% and 80%, and you do not know the base rate they started from; multiply their odds and apply one fixed formula, which gives 74%; in the worst case this is never further than K, about 0.0225 in squared error, from a forecast that saw all the evidence, and no rule can do better; the average-prior rule proposed in 2018 matches it when the two forecasters are equally informed. A note says that these are worst-case guarantees for Bayesian, truthful forecasters with independent evidence, that the proof for the average-prior rule is computer-assisted, and that the work is not peer reviewed. On the right, Figure 1(b) of the paper: worst-case regret (vertical axis, 0.016 to about 0.023, ticks 0.018, 0.020, 0.022) against the hidden base rate (horizontal, 0% to 100%). A dashed horizontal line marks K = 0.02254, the best possible guarantee. A thick mint curve for the formula F (Theorem 2) rises from the left to touch the dashed line at a dot at 19%, dips in the middle and touches it again at 81%; it never goes above the line. A dashed rose curve for the geometric mean of odds rises above the line, peaking at 0.02290 near 25% and 75%. An amber curve for the log-odds rule with weight 0.5168 runs close to the line near 19% and 81%, where it slightly exceeds it (peak 0.022598), and dips in the middle. A legend on the right names the four lines and notes that the vertical axis starts at 0.016.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">FORECAST AGGREGATION · HIDDEN BASE RATE · MINIMAX</div>
  <svg viewBox="560 20 620 360" style="width:100%;height:200px" aria-label="Worst-case regret against the hidden base rate for three combining rules: the formula F stays at or below the dashed line K and touches it at 19% and 81%, while the geometric mean of odds rises above it."><rect x="560" y="20" width="620" height="360" fill="${GROUND}"/>${plot()}</svg>
  <div class="eq">F = r(r+3)/(r²+6r+1) of the odds product</div>
  <div class="note">exact worst-case rule · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
