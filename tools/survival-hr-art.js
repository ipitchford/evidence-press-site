'use strict';
// Banner for survival-curves-stratified-hazard-ratio (DOI 10.5281/zenodo.25102451).
// "This image helps the reader understand" that every reading of a published pair of survival curves allows only a narrow
// range of treatment-only Cox estimates, while stratum labels that the curves do not show, chosen to reproduce every
// published subgroup result, spread the overall stratified estimate much more widely (Figure 1 of the paper); and that
// the reading itself is a set of narrow timing windows, one per drawn fall (reading model R; Figure 2 sweeps their width).
// Data (copied by scripts/make_art.py from the package, not typed): series/observations.json panel 189-A, the two arms
// as read from the published figure (positions in grid divisions, survival x 10^7, censor strokes per plateau);
// series/panel_register.csv, the treatment-only Efron hull rounded outwards; independent/witnesses.txt, the Efron fits of
// the 20 subgroup-compatible label assignments and whether each also passes under Breslow ties.
// Drawn: the first ZOOM grid divisions of both arms (vertical scale stretched; both arms share it); around each fall the
// open timing window of rule R (one division either side of the drawn descent), shaded; below, on one linear axis as in
// Figure 1, the narrow treatment-only hull and the 20 witness fits as ticks, with the bin that prints as the reported value.
// No numbers and no trial name appear in the image. The exit history and labels behind the ticks are synthetic witnesses,
// not patient records. Reference: docs/ART_DIRECTION.md house style.
const ink = '#f4f0e8', dim = '#c9c2cf';
const AMBER = '#f0c987', ROSE = '#f2a7c3', MINT = '#9fe0c3';
const colors = [AMBER, ROSE, MINT];
const SANS = 'Arial,Helvetica,sans-serif';
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', cls = 'og-hide') => {
  if (/[<&]/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s);
  return `<text class="${cls}" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
const DATA = {"grid":5044,"P":{"t":[0,11,18,27,34,36,39,46,50,78,85,89,96,108,131,138,142,151,163,165,168,188,191,197,202,204,209,223,225,248,255,260,267,273,276,280,285,287,290,299,313,324,326,342,345,366,370,377,400,409,414,421,423,435,448,458,467,476,483,488,506,522,524,529,531,536,550,563,566,568,570,573,580,584,589,607,612,619,628,635,644,660,662,669,674,679,681,683,688,697,706,711,736,745,755,757,759,766,775,789,794,798,801,807,821,831,840,847,856,860,867,883,902,904,913,920,932,936,943,964,969,980,987,1008,1022,1024,1031,1038,1049,1054,1058,1063,1065,1079,1109,1118,1125,1146,1148,1169,1174,1187,1190,1206,1208,1210,1220,1238,1245,1263,1296,1300,1309,1321,1335,1344,1346,1351,1360,1365,1374,1381,1383,1388,1411,1413,1418,1429,1431,1445,1450,1473,1480,1491,1526,1540,1542,1544,1553,1569,1576,1581,1590,1599,1611,1613,1629,1641,1643,1662,1687,1703,1714,1758,1761,1763,1777,1786,1790,1809,1813,1839,1871,1883,1894,1903,1908,1924,1938,1940,1961,1988,2000,2023,2041,2053,2060,2069,2092,2099,2101,2156,2170,2179,2191,2269,2304,2313,2334,2345,2350,2354,2366,2371,2375,2377,2382,2405,2449,2453,2479,2483,2502,2504,2518,2545,2548,2589,2619,2640,2649,2677,2684,2704,2711,2773,2776,2792,2801,2819,2856,2872,2912,2937,3020,3080,3086,3091,3114,3126,3165,3206,3215,3222,3248,3275,3432,3510,3533,3540,3547,3561,3584,3586,3673,3726,3835,3929,3982,4063,4115,4118,4191,4355,4511,4748],"l":[0,11,18,27,34,36,39,46,50,78,85,89,96,108,131,138,142,151,163,165,168,188,191,197,202,204,209,223,225,248,255,260,267,273,276,280,285,287,290,299,313,324,326,342,345,366,370,377,400,407,414,421,423,435,448,458,467,476,483,488,506,522,524,529,531,536,550,563,566,568,570,573,580,582,589,607,612,619,628,635,644,660,662,669,674,679,681,683,688,697,706,711,736,745,755,757,759,766,775,789,794,798,801,807,819,831,840,847,856,860,867,883,902,904,913,918,932,936,943,964,969,978,987,1008,1022,1024,1031,1038,1049,1054,1058,1063,1065,1079,1109,1118,1125,1146,1148,1169,1174,1187,1190,1206,1208,1210,1220,1238,1245,1263,1296,1300,1309,1319,1335,1344,1346,1351,1360,1365,1374,1381,1383,1388,1411,1413,1418,1429,1431,1445,1450,1473,1480,1491,1526,1540,1542,1544,1553,1569,1576,1581,1590,1599,1611,1613,1629,1641,1643,1662,1687,1703,1714,1758,1761,1763,1777,1786,1790,1809,1813,1839,1871,1883,1894,1903,1908,1924,1938,1940,1961,1988,2000,2023,2041,2053,2060,2069,2092,2099,2101,2156,2170,2179,2191,2269,2304,2313,2334,2345,2350,2354,2366,2371,2375,2377,2382,2405,2449,2453,2479,2483,2502,2504,2518,2545,2548,2589,2619,2640,2649,2677,2684,2704,2711,2773,2776,2792,2801,2819,2856,2872,2912,2937,3020,3080,3086,3091,3114,3126,3165,3206,3215,3222,3248,3275,3432,3510,3533,3540,3547,3561,3584,3586,3673,3726,3835,3929,3982,4063,4115,4118,4191,4355,4511,4748],"y":[10000000,9975917,9923081,9898997,9874906,9850822,9826864,9778832,9754740,9730648,9706565,9682474,9658524,9634432,9610349,9557379,9533430,9509346,9485388,9461305,9413130,9389039,9340997,9316914,9292956,9264078,9215903,9191954,9167862,9143779,9119829,9095737,9071646,9023613,8999521,8970643,8946560,8922602,8898519,8850344,8826386,8802303,8778353,8754128,8725249,8701292,8677208,8629167,8605075,8557043,8532951,8504073,8479981,8455898,8431948,8407857,8383765,8359815,8335732,8306854,8282762,8258813,8234721,8210772,8186546,8138505,8114555,8085677,8037502,8013411,7989461,7965378,7941286,7893245,7864367,7840284,7816192,7792242,7768151,7744068,7720110,7671935,7643199,7595024,7570932,7546840,7522757,7498808,7474716,7450624,7421746,7397797,7373713,7349755,7325672,7301580,7277497,7253406,7224661,7200578,7176486,7152537,7128445,7104362,7056320,7027442,6979267,6955176,6931226,6907143,6883051,6830223,6806132,6782182,6758091,6709916,6685966,6657088,6632996,6609047,6584963,6536780,6512697,6483952,6459869,6435778,6411686,6387603,6339561,6310683,6286734,6262642,6238692,6214601,6190518,6161639,6137548,6113464,6065423,6041332,6012595,5988504,5964421,5940329,5916379,5892288,5863410,5839326,5815235,5791285,5767193,5743110,5714232,5642099,5618016,5594058,5565180,5541097,5517147,5493055,5444880,5416002,5392053,5343869,5295837,5266958,5242867,5218917,5170742,5146793,5117906,5093823,5069731,5045648,5021698,4997607,4968729,4944637,4920687,4896604,4872646,4843634,4819543,4795593,4747552,4723469,4694590,4670641,4646549,4574283,4545404,4521455,4497363,4473280,4449330,4425239,4396361,4372269,4324236,4276061,4223225,4199142,4175050,4151101,4127009,4098131,4074047,4049956,4026006,4001915,3977831,3949087,3925004,3900912,3876962,3852871,3828787,3799909,3775818,3751868,3727776,3703693,3679735,3650857,3626774,3602682,3578733,3554641,3530558,3501679,3477588,3453638,3429547,3405463,3381514,3352636,3328544,3304452,3280369,3256419,3227541,3203450,3179500,3155408,3131325,3107376,3078497,3054406,3030314,3006231,2982281,2958190,2929311,2905220,2881270,2857187,2833095,2809146,2780268,2756176,2732093,2708001,2683909,2659960,2631082,2606998,2583040,2558957,2535008,2510916,2481904,2457946,2433863,2409913,2385822,2361730,2332994,2308902,2284819,2260727,2236644,2212686,2183808,2159725,2135633,2111550,2087592,2063509,2034630,2010681,1986589,1962498,1938414,1899955,1851913,1755697],"m":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,17,14,17,17]},"C":{"t":[0,27,29,41,48,50,73,75,78,80,82,87,112,126,133,156,158,161,163,174,191,197,209,216,223,227,230,232,241,246,255,260,280,283,294,299,301,303,315,319,322,324,326,333,338,340,347,359,368,372,382,386,391,432,448,451,455,458,462,465,469,476,485,490,499,506,513,515,527,531,534,543,559,561,563,568,570,589,605,610,623,630,635,644,646,653,676,683,702,709,711,743,757,789,796,831,842,847,870,904,923,943,948,955,962,978,980,996,1019,1054,1061,1100,1104,1109,1150,1197,1201,1226,1249,1316,1335,1337,1362,1392,1461,1470,1487,1498,1540,1560,1574,1583,1588,1595,1659,1682,1691,1754,1811,1839,1855,1889,1940,2025,2032,2048,2055,2122,2152,2205,2226,2237,2297,2318,2679,2872,2905,3075,3165,3225,3287,3505,3602,3676,3703,3998,4217,4620],"l":[0,27,29,41,48,50,73,75,78,80,82,87,112,126,133,156,158,161,163,174,191,197,209,216,223,227,230,232,241,246,255,260,280,283,294,299,301,303,315,319,322,324,326,333,338,340,347,359,368,372,382,386,391,432,448,451,455,458,462,465,469,476,485,490,499,506,513,515,527,531,534,543,559,561,563,568,570,589,605,610,623,630,635,644,646,653,676,683,702,709,711,743,757,789,796,831,842,847,870,904,923,943,948,955,962,978,980,996,1019,1054,1061,1100,1104,1109,1150,1197,1201,1226,1249,1316,1335,1337,1362,1392,1461,1470,1487,1498,1540,1560,1574,1583,1588,1595,1659,1682,1691,1754,1811,1839,1855,1889,1940,2025,2032,2048,2055,2122,2152,2205,2226,2237,2297,2318,2679,2872,2905,3075,3165,3225,3287,3505,3602,3676,3703,3998,4217,4620],"y":[10000000,9951825,9903784,9850822,9802781,9754740,9706565,9658524,9610349,9562308,9514133,9466092,9365089,9316914,9268873,9220698,9172657,9124616,9076441,9028400,8980225,8932183,8884009,8831181,8783006,8734965,8686923,8638749,8590707,8542532,8494491,8446316,8350234,8297130,8249098,8201056,8153015,8104840,8056799,8008758,7960583,7912408,7864367,7763364,7715323,7667148,7618973,7522757,7426675,7378633,7330459,7277497,7229456,7085199,7037024,6988983,6940808,6844592,6743589,6695548,6647506,6599332,6551157,6503115,6455074,6406899,6358858,6310683,6262642,6161639,6113464,6065423,6017248,5969207,5921166,5873125,5824950,5776775,5728734,5627731,5579690,5531515,5483340,5435299,5387124,5339083,5291042,5242867,5141864,5093823,5045648,4997607,4944637,4896604,4848421,4800388,4752347,4704172,4651336,4555120,4506945,4405942,4357901,4261685,4213644,4160682,4112507,4064466,4016425,3968250,3920209,3867239,3819064,3771031,3722990,3674949,3621845,3573804,3525763,3477588,3429547,3376585,3328544,3280369,3227541,3179500,3131325,3078497,3030314,2982281,2929311,2881270,2833095,2780268,2732093,2683909,2631082,2583040,2535008,2481904,2433863,2385822,2332994,2284819,2183808,2135633,2087592,2034630,1986589,1938414,1885587,1837545,1789370,1736401,1688359,1635398,1582562,1534529,1481425,1428589,1380556,1327587,1279412,1226584,1173748,1125573,1067817,918773],"m":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,13,6]},"hull":[0.6236,0.6312],"printed":"0.60","witnesses":[[0.545287,1],[0.550508,0],[0.551779,1],[0.560781,1],[0.564659,0],[0.574493,1],[0.584204,1],[0.592557,1],[0.599258,1],[0.605829,1],[0.616817,1],[0.625651,1],[0.636163,1],[0.646078,1],[0.647103,1],[0.655561,0],[0.666532,0],[0.681427,0],[0.683058,1],[0.685131,1]]};
const ZOOM = 160; // grid divisions shown (the panel has 5,044 across its plotted horizon)
const S_LO = 0.912; // lowest survival shown in the zoomed panel
const HR_LO = 0.53, HR_HI = 0.70; // axis of the tick bar, linear as in Figure 1

const falls = (arm) => {
  const a = DATA[arm], out = [];
  for (let i = 1; i < a.t.length; i++) out.push({ l: a.l[i], t: a.t[i], y0: a.y[i - 1] / 1e7, y1: a.y[i] / 1e7, m: a.m[i] });
  return out;
};

function check() {
  if (DATA.grid !== 5044) throw new Error('grid');
  if (DATA.P.t.length !== 296 || DATA.C.t.length !== 168) throw new Error('point counts');
  for (const arm of ['P', 'C']) {
    const a = DATA[arm];
    if (a.y[0] !== 10000000 || a.t[0] !== 0) throw new Error('baseline');
    for (let i = 1; i < a.t.length; i++) {
      if (!(a.y[i] < a.y[i - 1])) throw new Error(`${arm} heights must fall at ${i}`);
      if (!(a.l[i] <= a.t[i] && a.l[i] > a.t[i - 1])) throw new Error(`${arm} descent order at ${i}`);
    }
  }
  const inZoom = (arm) => falls(arm).filter((f) => f.t <= ZOOM).length;
  if (inZoom('P') !== 17 || inZoom('C') !== 16) throw new Error('falls in the zoomed stretch');
  for (const arm of ['P', 'C']) if (Math.min(...falls(arm).filter((f) => f.t <= ZOOM).map((f) => f.y1)) < S_LO) throw new Error('zoom floor');
  if (DATA.printed !== '0.60' || DATA.hull[0] !== 0.6236 || DATA.hull[1] !== 0.6312) throw new Error('hull');
  if (!(DATA.hull[0] > 0.605)) throw new Error('hull must lie above the printed bin');
  const w = DATA.witnesses;
  if (w.length !== 20 || w[0][0] !== 0.545287 || w[19][0] !== 0.685131) throw new Error('witness range');
  if (w.filter((x) => x[1] === 1).length !== 15) throw new Error('witnesses valid under both tie rules');
  if (!(w.some((x) => x[0] < 0.595) && w.some((x) => x[0] >= 0.605))) throw new Error('witnesses straddle the printed bin');
  if (!(w[0][0] > HR_LO && w[19][0] < HR_HI)) throw new Error('axis');
}

// Zoomed curves: x0..x1 over 0..ZOOM divisions; y from 1.0 (top) to S_LO (bottom).
function curves(x0, x1, yTop, yBot, s = 1, labels = true) {
  const X = (d) => x0 + d / ZOOM * (x1 - x0), Y = (v) => yTop + (1 - v) / (1 - S_LO) * (yBot - yTop);
  let bands = '', edges = '', lines = '', marks = '';
  for (const [arm, col] of [['P', AMBER], ['C', ROSE]]) {
    const fs = falls(arm).filter((f) => f.t <= ZOOM);
    let d = `M${X(0).toFixed(1)} ${Y(1).toFixed(1)}`, md = '';
    fs.forEach((f, k) => {
      const a = X(f.l - 1), b = X(f.t + 1);
      bands += `<rect x="${a.toFixed(1)}" y="${Y(f.y0).toFixed(1)}" width="${(b - a).toFixed(1)}" height="${(Y(f.y1) - Y(f.y0)).toFixed(1)}" fill="${col}" fill-opacity="0.4"/>`;
      for (const e of [a, b]) edges += `M${e.toFixed(1)} ${Y(f.y0).toFixed(1)}V${Y(f.y1).toFixed(1)}`;
      d += `H${X(f.l).toFixed(1)}L${X(f.t).toFixed(1)} ${Y(f.y1).toFixed(1)}`;
      if (f.m > 0) { // a required censor stroke on the following plateau; its position within the plateau is schematic
        const next = fs[k + 1], xm = (X(f.t) + (next ? X(next.l) : X(ZOOM))) / 2;
        md += `M${xm.toFixed(1)} ${(Y(f.y1) - 5 * s).toFixed(1)}v${(10 * s).toFixed(1)}`;
      }
    });
    d += `H${X(ZOOM).toFixed(1)}`;
    lines += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${(1.9 * s).toFixed(1)}" stroke-linejoin="miter"/>`;
    if (md) marks += `<path d="${md}" stroke="${col}" stroke-width="${(1.6 * s).toFixed(1)}"/>`;
  }
  let o = bands + `<path d="${edges}" stroke="${dim}" stroke-opacity="0.55" stroke-width="0.8"/>` + lines + marks;
  if (labels) {
    const end = (arm) => falls(arm).filter((f) => f.t <= ZOOM).slice(-1)[0].y1;
    o += text(X(ZOOM) + 7, Y(end('P')) + 4.5, 'treatment', 13, AMBER, 'start', 'bold');
    o += text(X(ZOOM) + 7, Y(end('C')) + 4.5, 'control', 13, ROSE, 'start', 'bold');
    o += text(X(0) + 2, Y(S_LO) + 22, 'each drawn fall may sit anywhere in its shaded window', 12, dim);
  }
  return o;
}

// One linear axis of hazard ratios: the bin that prints as the reported value, the treatment-only hull, the witness ticks.
function ticks(x0, x1, y, s = 1, labels = true) {
  const X = (h) => x0 + (h - HR_LO) / (HR_HI - HR_LO) * (x1 - x0);
  const lo = Number(DATA.printed) - 0.005, hi = Number(DATA.printed) + 0.005;
  let o = `<rect x="${X(lo).toFixed(1)}" y="${(y - 30 * s).toFixed(1)}" width="${(X(hi) - X(lo)).toFixed(1)}" height="${(62 * s).toFixed(1)}" fill="${dim}" fill-opacity="0.16"/>`;
  o += `<path d="M${X(HR_LO).toFixed(1)} ${(y + 22 * s).toFixed(1)}H${X(HR_HI).toFixed(1)}" stroke="${dim}" stroke-opacity="0.45" stroke-width="1"/>`;
  o += `<rect x="${X(DATA.hull[0]).toFixed(1)}" y="${(y - 22 * s).toFixed(1)}" width="${(X(DATA.hull[1]) - X(DATA.hull[0])).toFixed(1)}" height="${(9 * s).toFixed(1)}" fill="${MINT}"/>`;
  for (const [h, both] of DATA.witnesses) {
    o += `<path d="M${X(h).toFixed(1)} ${(y - 2 * s).toFixed(1)}v${(20 * s).toFixed(1)}" stroke="${both ? ink : dim}" stroke-opacity="${both ? 0.95 : 0.6}" stroke-width="${((both ? 2.2 : 1.5) * s).toFixed(1)}"/>`;
  }
  if (labels) {
    o += text(X(DATA.hull[1]) + 8, y - 13, 'every reading of the curves alone', 13, MINT, 'start', 'bold');
    o += text((X(lo) + X(hi)) / 2, y - 36, 'reported', 12, dim, 'middle');
    o += text(X(HR_LO), y + 42, 'overall stratified fits under label sets that reproduce every subgroup result', 12, ink);
  }
  return o;
}

const draw = () => {
  check();
  let s = '';
  s += text(40, 72, 'Survival curves and a', 32, ink, 'start', 'bold');
  s += text(40, 108, 'stratified hazard ratio', 32, ink, 'start', 'bold');
  s += text(40, 152, 'Analysts rebuild trial data from published', 15, ink);
  s += text(40, 173, 'survival curves and check the rebuild against', 15, ink);
  s += text(40, 194, 'the reported hazard ratio. Every reading of the', 15, ink);
  s += text(40, 215, 'curves allows only a narrow range; the strata', 15, ink);
  s += text(40, 236, 'they do not show can move the answer much more.', 15, ink);
  s += text(40, 300, 'Top: the first months of two trial arms as read', 12, dim);
  s += text(40, 316, 'from a published figure. Bottom: one axis of', 12, dim);
  s += text(40, 332, 'hazard ratios. The labels behind the ticks are', 12, dim);
  s += text(40, 348, 'synthetic witnesses, not patient records.', 12, dim);
  s += curves(600, 1110, 34, 232);
  s += ticks(600, 1110, 318);
  return s;
};

const description = 'Banner for a methods paper on what published survival curves can tell about a stratified hazard ratio. Headline: Survival curves and a stratified hazard ratio. Text: analysts rebuild trial data from published survival curves and check the rebuild against the reported hazard ratio; every reading of the curves allows only a narrow range, and the strata they do not show can move the answer much more. Top right: two thin stepped survival curves, labelled treatment and control, showing the first months of two trial arms as read from a published figure; around each drop a narrow shaded window marks where the drawn fall may sit under the reading rules. Bottom right: one horizontal axis of hazard ratios. A faint column marks the value the trial reported; a short mint bar just beside it, labelled every reading of the curves alone, shows how little the curves allow; twenty small ticks spread far to both sides of the reported value, one for each synthetic set of stratum labels that reproduces every published subgroup result. A note says the labels behind the ticks are synthetic witnesses, not patient records. No numbers appear in the image.';

const thumbnailHero = () => {
  check();
  return `<div class="eq-label">SURVIVAL CURVES · STRATIFIED HAZARD RATIO</div>
  <svg viewBox="585 20 580 360" style="width:100%;height:200px" aria-label="Two thin stepped survival curves with a narrow shaded window around each drop; below, a short bar for the range the curves allow and twenty ticks spread widely on either side of the reported value.">${curves(600, 1150, 34, 232, 1.2, false)}${ticks(600, 1150, 318, 1.2, false)}</svg>
  <div class="eq">narrow from the curves, wide with the strata</div>
  <div class="note">exact bounds · synthetic witnesses, not patient records</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check };
