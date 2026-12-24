'use strict';
// Banner for boltzmann-fisher-information-power-laws-proved.
// "This image helps the reader understand" what is proved: the hypothesis of the Fisher-information theorem of Imbert,
// Silvestre and Villani (ISV), |gamma| <= 2 sqrt(Lambda_b), that is gamma^2/4 <= Lambda_b, holds for every
// inverse-power-law kernel in two dimensions, because the certified lower bound for Lambda_b (steps, one per box of
// exponents q) lies above gamma^2/4 (curve). Left and larger panel, 2D (the new result): 3/2 < q <= 901 box by box with
// the three reference kernels, then one bound for all q >= 901 at once (Theorem 3); the two thinnest margins are marked.
// Right and smaller panel, 3D: 2 < q <= 7/3 (Theorem 2), an independent proof of a case that Du proved analytically
// (arXiv:2612.36337, for 2 < q <= 3), and a hatched strip for q >= 7/3, where ISV's analytic bound Lambda_b >= 1
// applies (cited).
// Layout: house banner layout (headline, plain text and caveat on the left; labelled diagram on the right), with the
// structure of stokes-waves-unstable-at-every-finite-depth-art.js. Label widths use the advance widths of Helvetica and
// Arial (AFM tables, with a 4% margin) instead of one width per character; checkLabels() also checks that no two labels
// overlap and that no diagram label touches the steps or the curves.
// Sources: cert/expected/gateB_3d.out lines 16-78 (B3, 32 boxes), cert/expected/gateC_2d.out lines 432-470 (C4,
// R_s + R_1/2, 20 boxes), 18-212 (C2, R_s, 98 boxes) and 475-647 (C6, P_s, the 61 PASS lines; EDGE lines are boxes that
// were halved), summary lines 667-669, and cert/expected/gateC_ext2d.out line 12 (C8.7). check() verifies them.
const ink = '#f4f0e8', dim = '#c9ced6', faint = '#9aa3af';
const PROVED = '#8fd3c1', CURVE = '#f0c674';
const colors = [PROVED, CURVE, faint];
const W = 1200, H = 400;
const SANS = 'Arial,Helvetica,sans-serif';
const f = (v) => (+v).toFixed(1);

// Certified boxes, as printed: [q_a, q_b, lower bound for Lambda_b ("product"), upper bound for gamma^2/4].
// gateB_3d.out B3, lines 16-78
const D3 = [
  ['2', '193/96', '4.8624', '2.2501'], ['193/96', '97/48', '4.8433', '2.1886'], ['97/48', '65/32', '4.8246', '2.1293'], ['65/32', '49/24', '4.8033', '2.0719'],
  ['49/24', '197/96', '4.7648', '2.0165'], ['197/96', '33/16', '4.7282', '1.9628'], ['33/16', '199/96', '4.6932', '1.9109'], ['199/96', '25/12', '4.6597', '1.8608'],
  ['25/12', '67/32', '4.6278', '1.8122'], ['67/32', '101/48', '4.5871', '1.7652'], ['101/48', '203/96', '4.5432', '1.7196'], ['203/96', '17/8', '4.5019', '1.6755'],
  ['17/8', '205/96', '4.4628', '1.6328'], ['205/96', '103/48', '4.4260', '1.5914'], ['103/48', '69/32', '4.3913', '1.5512'], ['69/32', '13/6', '4.3586', '1.5123'],
  ['13/6', '209/96', '4.3278', '1.4745'], ['209/96', '35/16', '4.2988', '1.4379'], ['35/16', '211/96', '4.2714', '1.4024'], ['211/96', '53/24', '4.2457', '1.3679'],
  ['53/24', '71/32', '4.2216', '1.3345'], ['71/32', '107/48', '4.1989', '1.3020'], ['107/48', '215/96', '4.1776', '1.2704'], ['215/96', '9/4', '4.1576', '1.2398'],
  ['9/4', '217/96', '4.1389', '1.2101'], ['217/96', '109/48', '4.1214', '1.1811'], ['109/48', '73/32', '4.1051', '1.1530'], ['73/32', '55/24', '4.0899', '1.1257'],
  ['55/24', '221/96', '4.0757', '1.0992'], ['221/96', '37/16', '4.0625', '1.0733'], ['37/16', '223/96', '4.0504', '1.0482'], ['223/96', '7/3', '4.0391', '1.0238'],
];
// gateC_2d.out C4, R_s + R_1/2, lines 432-470
const MIX = [
  ['3/2', '301/200', '3.383645', '2.250001'], ['301/200', '151/100', '3.392203', '2.190987'], ['151/100', '303/200', '3.367337', '2.133891'], ['303/200', '38/25', '3.336513', '2.078637'],
  ['38/25', '61/40', '3.307434', '2.025148'], ['61/40', '153/100', '3.270341', '1.973357'], ['153/100', '307/200', '3.186628', '1.923194'], ['307/200', '77/50', '3.095642', '1.874597'],
  ['77/50', '309/200', '3.010254', '1.827504'], ['309/200', '31/20', '2.930025', '1.781858'], ['31/20', '311/200', '2.854560', '1.737604'], ['311/200', '39/25', '2.783499', '1.694688'],
  ['39/25', '313/200', '2.716516', '1.653062'], ['313/200', '157/100', '2.653313', '1.612676'], ['157/100', '63/40', '2.593622', '1.573485'], ['63/40', '79/50', '2.537194', '1.535445'],
  ['79/50', '317/200', '2.483803', '1.498514'], ['317/200', '159/100', '2.433245', '1.462653'], ['159/100', '319/200', '2.385328', '1.427823'], ['319/200', '8/5', '2.339880', '1.393988'],
];
// gateC_2d.out C2, R_s, lines 18-212
const RS = [
  ['8/5', '81/50', '2.230780', '1.361112'], ['81/50', '41/25', '2.296271', '1.238554'], ['41/25', '83/50', '2.354313', '1.128907'], ['83/50', '42/25', '2.405355', '1.030533'],
  ['42/25', '17/10', '2.449102', '0.942042'], ['17/10', '43/25', '2.485674', '0.862245'], ['43/25', '87/50', '2.516403', '0.790124'], ['87/50', '44/25', '2.528083', '0.724800'],
  ['44/25', '89/50', '2.537182', '0.665513'], ['89/50', '9/5', '2.544602', '0.611605'], ['9/5', '91/50', '2.550374', '0.562501'], ['91/50', '46/25', '2.554401', '0.517698'],
  ['46/25', '93/50', '2.552624', '0.476758'], ['93/50', '47/25', '2.547401', '0.439292'], ['47/25', '19/10', '2.541973', '0.404959'], ['19/10', '48/25', '2.536687', '0.373457'],
  ['48/25', '97/50', '2.531554', '0.344518'], ['97/50', '49/25', '2.526543', '0.317905'], ['49/25', '99/50', '2.521683', '0.293403'], ['99/50', '2', '2.516939', '0.270825'],
  ['2', '21/10', '1.718578', '0.250001'], ['21/10', '11/5', '1.808251', '0.167356'], ['11/5', '23/10', '1.877107', '0.111112'], ['23/10', '12/5', '1.895063', '0.072486'],
  ['12/5', '5/2', '1.886252', '0.045919'], ['5/2', '13/5', '1.851698', '0.027778'], ['13/5', '27/10', '1.804834', '0.015626'], ['27/10', '14/5', '1.755950', '0.007786'],
  ['14/5', '29/10', '1.706148', '0.003087'], ['29/10', '3', '1.657484', '0.000693'], ['3', '13/4', '1.281515', '0.003087'], ['13/4', '7/2', '1.224517', '0.010001'],
  ['7/2', '15/4', '1.165350', '0.018596'], ['15/4', '4', '1.107245', '0.027778'], ['4', '17/4', '1.052220', '0.036983'], ['17/4', '9/2', '1.000623', '0.045919'],
  ['9/2', '19/4', '0.952103', '0.054445'], ['19/4', '5', '0.908566', '0.062501'], ['5', '21/4', '0.867915', '0.070070'], ['21/4', '11/2', '0.830552', '0.077161'],
  ['11/2', '23/4', '0.796461', '0.083796'], ['23/4', '6', '0.764356', '0.090001'], ['6', '25/4', '0.734889', '0.095805'], ['25/4', '13/2', '0.707797', '0.101240'],
  ['13/2', '27/4', '0.681890', '0.106333'], ['27/4', '7', '0.657916', '0.111112'], ['7', '29/4', '0.635693', '0.115601'], ['29/4', '15/2', '0.615053', '0.119823'],
  ['15/2', '31/4', '0.595851', '0.123800'], ['31/4', '8', '0.577040', '0.127552'], ['8', '33/4', '0.560341', '0.131094'], ['33/4', '17/2', '0.543831', '0.134445'],
  ['17/2', '35/4', '0.528333', '0.137618'], ['35/4', '9', '0.513762', '0.140626'], ['9', '37/4', '0.500043', '0.143481'], ['37/4', '19/2', '0.487110', '0.146194'],
  ['19/2', '39/4', '0.474900', '0.148776'], ['39/4', '10', '0.462525', '0.151235'], ['10', '41/4', '0.451613', '0.153580'], ['41/4', '21/2', '0.440460', '0.155818'],
  ['21/2', '43/4', '0.430662', '0.157956'], ['43/4', '11', '0.420567', '0.160001'], ['11', '45/4', '0.411733', '0.161958'], ['45/4', '23/2', '0.402554', '0.163833'],
  ['23/2', '47/4', '0.393811', '0.165631'], ['47/4', '12', '0.385459', '0.167356'], ['12', '49/4', '0.377813', '0.169013'], ['49/4', '25/2', '0.370563', '0.170605'],
  ['25/2', '51/4', '0.363234', '0.172137'], ['51/4', '13', '0.356210', '0.173612'], ['13', '53/4', '0.349472', '0.175032'], ['53/4', '27/2', '0.343004', '0.176401'],
  ['27/2', '55/4', '0.336791', '0.177721'], ['55/4', '14', '0.330818', '0.178995'], ['14', '57/4', '0.324698', '0.180225'], ['57/4', '29/2', '0.318878', '0.181413'],
  ['29/2', '59/4', '0.313560', '0.182562'], ['59/4', '15', '0.308434', '0.183674'], ['15', '61/4', '0.303492', '0.184750'], ['61/4', '31/2', '0.298632', '0.185791'],
  ['31/2', '63/4', '0.293493', '0.186800'], ['63/4', '16', '0.289054', '0.187778'], ['16', '65/4', '0.284764', '0.188727'], ['65/4', '33/2', '0.280011', '0.189647'],
  ['33/2', '67/4', '0.276005', '0.190540'], ['67/4', '17', '0.272129', '0.191407'], ['17', '69/4', '0.267789', '0.192249'], ['69/4', '35/2', '0.264160', '0.193068'],
  ['35/2', '71/4', '0.260547', '0.193863'], ['71/4', '18', '0.256665', '0.194637'], ['18', '73/4', '0.253364', '0.195390'], ['73/4', '37/2', '0.249605', '0.196123'],
  ['37/2', '75/4', '0.246501', '0.196836'], ['75/4', '19', '0.242942', '0.197531'], ['19', '77/4', '0.240020', '0.198208'], ['77/4', '39/2', '0.236647', '0.198868'],
  ['39/2', '79/4', '0.233891', '0.199512'], ['79/4', '20', '0.230689', '0.200139'],
];
// gateC_2d.out C6, P_s, lines 475-647
const PS = [
  ['20', '22', '1.268956', '0.204649'], ['22', '24', '1.300718', '0.208413'], ['24', '26', '1.326115', '0.211601'], ['26', '28', '1.347740', '0.214335'],
  ['28', '30', '1.365224', '0.216707'], ['30', '32', '1.380262', '0.218783'], ['32', '36', '1.115181', '0.222245'], ['36', '40', '1.161291', '0.225017'],
  ['40', '44', '1.198588', '0.227286'], ['44', '48', '1.228500', '0.229177'], ['48', '52', '1.253128', '0.230777'], ['52', '56', '1.273578', '0.232149'],
  ['56', '60', '1.290609', '0.233339'], ['60', '64', '1.305446', '0.234379'], ['64', '72', '1.058404', '0.236114'], ['72', '80', '1.103113', '0.237503'],
  ['80', '88', '1.138400', '0.238638'], ['88', '96', '1.167606', '0.239585'], ['96', '104', '1.192194', '0.240386'], ['104', '112', '1.213192', '0.241073'],
  ['112', '120', '1.230946', '0.241668'], ['120', '128', '1.246309', '0.242188'], ['128', '144', '1.010409', '0.243056'], ['144', '160', '1.053815', '0.243751'],
  ['160', '176', '1.089759', '0.244319'], ['176', '192', '1.102160', '0.244792'], ['192', '208', '1.088966', '0.245193'], ['208', '224', '1.070273', '0.245536'],
  ['224', '240', '1.041113', '0.245834'], ['240', '256', '1.011346', '0.246094'], ['256', '288', '0.790985', '0.246528'], ['288', '320', '0.751430', '0.246876'],
  ['320', '352', '0.710289', '0.247160'], ['352', '384', '0.668942', '0.247396'], ['384', '416', '0.628219', '0.247597'], ['416', '448', '0.588611', '0.247768'],
  ['448', '480', '0.550392', '0.247917'], ['480', '512', '0.513700', '0.248047'], ['512', '576', '0.320466', '0.248264'], ['576', '640', '0.273936', '0.248438'],
  ['640', '672', '0.353391', '0.248512'], ['672', '704', '0.325597', '0.248580'], ['704', '736', '0.299052', '0.248642'], ['736', '768', '0.273680', '0.248698'],
  ['768', '800', '0.249403', '0.248751'], ['800', '816', '0.278691', '0.248775'], ['816', '832', '0.266122', '0.248799'], ['832', '848', '0.253839', '0.248821'],
  ['848', '856', '0.267394', '0.248832'], ['856', '864', '0.261177', '0.248843'], ['864', '872', '0.255030', '0.248854'], ['872', '880', '0.248954', '0.248864'],
  ['880', '884', '0.255400', '0.248869'], ['884', '888', '0.252347', '0.248874'], ['888', '892', '0.249311', '0.248879'], ['892', '894', '0.252476', '0.248882'],
  ['894', '896', '0.250954', '0.248884'], ['896', '898', '0.249437', '0.248887'], ['898', '899', '0.251006', '0.248888'], ['899', '900', '0.250246', '0.248889'],
  ['900', '901', '0.249488', '0.248891'],
];
// gateC_ext2d.out line 12 (C8.7): for every q >= 901, c1 >= 0.7573, C2 <= 4.0697, c1/C2 >= 0.1860, Lambda_b >= 0.3721.
const EXT = { c1: '0.7573', C2: '4.0697', ratio: '0.1860', lam: '0.3721' };

// exact rationals for the box ends
const fr = (s) => { const [p, q] = s.split('/'); return [BigInt(p), BigInt(q || '1')]; };
const cmp = (a, b) => { const [p, q] = fr(a), [r, t] = fr(b); const d = p * t - r * q; return d === 0n ? 0 : d > 0n ? 1 : -1; };
const val = (s) => { const [p, q] = fr(s); return Number(p) / Number(q); };
const g3 = (q) => ((q - 5) / (q - 1)) ** 2 / 4;   // gamma^2/4 in 3D
const g2d = (q) => ((q - 3) / (q - 1)) ** 2 / 4;  // gamma^2/4 in 2D
const ratio = (r) => Number(r[2]) / Number(r[3]);
const floorTo = (x, d) => (Math.floor(x * 10 ** d) / 10 ** d).toFixed(d);
const argmin = (rows) => rows.reduce((m, r) => (ratio(r) < ratio(m) ? r : m));

function check() {
  const segs = [['3D', D3, '2', '7/3', g3], ['R_s + R_1/2', MIX, '3/2', '8/5', g2d], ['R_s', RS, '8/5', '20', g2d],
    ['P_s', PS, '20', '901', g2d]];
  const counts = [32, 20, 98, 61];
  segs.forEach(([name, rows, lo, hi, g], k) => {
    if (rows.length !== counts[k]) throw new Error(name + ': number of boxes');
    if (cmp(rows[0][0], lo) !== 0 || cmp(rows[rows.length - 1][1], hi) !== 0) throw new Error(name + ': range');
    rows.forEach((r, i) => {
      if (cmp(r[0], r[1]) >= 0) throw new Error(name + ': empty box at ' + r[0]);
      if (i && cmp(rows[i - 1][1], r[0]) !== 0) throw new Error(name + ': gap or overlap at ' + r[0]);
      if (!(Number(r[2]) > Number(r[3]))) throw new Error(name + ': box ' + r[0] + ' is not certified');
      // gamma^2/4 is monotone on each side of its zero (q = 3 in 2D), so its maximum over a box is at an end:
      // the drawn curve stays below the printed upper bound on every box
      if (!(Number(r[3]) >= Math.max(g(val(r[0])), g(val(r[1]))) * (1 - 1e-12))) throw new Error(name + ': curve above bound');
    });
  });
  // the numbers written on the diagram
  if (D3[0][2] !== '4.8624' || D3[31][2] !== '4.0391') throw new Error('3D end values');
  if (Math.min(...D3.map((r) => Number(r[2]))) !== 4.0391) throw new Error('3D minimum (Theorem 2: 4.0391)');
  const mr = argmin(RS), mp = argmin(PS), mm = argmin(MIX);
  if (mr[0] !== '79/4' || mr[1] !== '20' || floorTo(ratio(mr), 2) !== '1.15') throw new Error('R_s thinnest margin');
  if (mp[0] !== '872' || mp[1] !== '880' || floorTo(ratio(mp), 4) !== '1.0003') throw new Error('P_s thinnest margin');
  if (floorTo(ratio(mm), 2) !== '1.50') throw new Error('mixture thinnest margin');
  const c1 = Number(EXT.c1), C2 = Number(EXT.C2), lam = Number(EXT.lam);
  if (!(c1 / C2 >= Number(EXT.ratio) && 2 * c1 / C2 >= lam && lam > 0.25)) throw new Error('q >= 901 bound');
  if (!(g2d(901) < 0.25 && g2d(1e12) < 0.25)) throw new Error('gamma^2/4 < 1/4 for q >= 901');
  if (!(g3(7 / 3) <= 1 + 1e-12 && g3(5) === 0 && g3(1e12) < 1)) throw new Error('gamma^2/4 <= 1 for q >= 7/3 in 3D');
  if (AFM_N.length !== 95 || AFM_B.length !== 95) throw new Error('width tables');
  return true;
}

// Label widths: Helvetica / Arial advance widths (1/1000 em) for ASCII 32-126, regular and bold, and a few other glyphs.
const AFM_N = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556,
  556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667,
  556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556,
  500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500,
  500, 334, 260, 334, 584];
const AFM_B = [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556,
  556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722,
  611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611,
  556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556,
  500, 389, 280, 389, 584];
const AFM_X = { '–': 556, '—': 1000, '’': 278, '‘': 278, '“': 500, '”': 500, '×': 584, '≥': 549, '≤': 549, '−': 584,
  '√': 549, '∞': 713, '∝': 713, 'Λ': 722, 'γ': 556, '·': 278, '…': 1000 };
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function width(s, size, bold) {
  let u = 0;
  for (const ch of decode(s)) {
    const c = ch.codePointAt(0);
    if (c === 0x200b) continue;
    u += c >= 32 && c <= 126 ? (bold ? AFM_B : AFM_N)[c - 32] : (AFM_X[ch] || 800);
  }
  return 1.04 * u * size / 1000;
}

const TEXTS = [];
const esc = (s) => { if (/<|&(?!lt;|gt;|amp;)/.test(s)) throw new Error('unescaped < or & in SVG text: ' + s); return s; };
const text = (x, y, s, size = 18, color = ink, anchor = 'start', weight = 'normal', col = 'L', avoid = false) => {
  esc(s); TEXTS.push({ x: +x, y: +y, w: width(s, size, weight === 'bold'), size, anchor, col, s, avoid, sub: false, sup: false });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
};
// Formula line. Parts: strings, [s] for a subscript s, or [s, '^'] for a superscript s (relative size 0.7).
function formula(x, y, parts, size, color, col = 'R', anchor = 'start', weight = 'normal', avoid = false) {
  let body = '', w = 0, sub = false, sup = false;
  for (const p of parts) {
    if (typeof p === 'string') { body += esc(p); w += width(p, size, weight === 'bold'); continue; }
    const up = p[1] === '^', d = up ? -0.38 : 0.3;
    if (up) sup = true; else sub = true;
    body += `<tspan dy="${f(size * d)}" font-size="${f(size * 0.7)}">${esc(p[0])}</tspan><tspan dy="${f(-size * d)}">\u200b</tspan>`;
    w += width(p[0], size * 0.7, weight === 'bold');
  }
  TEXTS.push({ x: +x, y: +y, w, size, anchor, col, s: body, avoid, sub, sup });
  return `<text class="og-hide" x="${x}" y="${y}" fill="${color}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${body}</text>`;
}
const LB = ['Λ', ['b']];          // Lambda_b
const G2 = ['γ', ['2', '^'], '/4']; // gamma^2/4

// Geometry. One vertical scale for both panels: Lambda from 0 (Y0) to 5 (Y5).
const Y0 = 284, Y5 = 84, SC = (Y0 - Y5) / 5;
const yv = (v) => Y0 - SC * v;
const X2A = 622, X2B = 878, XE = 950;                      // 2D (left, larger): q in [3/2, 901] on a log scale; band for q >= 901
const X3A = 1000, X3B = 1130, XS = 1184;                   // 3D (right, smaller): q in [2, 7/3] linear; strip for q >= 7/3
const x3 = (q) => X3A + (q - 2) * 3 * (X3B - X3A);
const LQ0 = Math.log(1.5), LQ1 = Math.log(901);
const x2 = (q) => X2A + (Math.log(q) - LQ0) / (LQ1 - LQ0) * (X2B - X2A);

// Steps and curves as point lists, kept for the collision checks of checkLabels().
const SEGS = [];
function stepPath(rows, mx) {
  const pts = [];
  rows.forEach((r) => { const y = yv(Number(r[2])); pts.push([mx(val(r[0])), y], [mx(val(r[1])), y]); });
  SEGS.push(pts);
  return 'M ' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L ');
}
function curvePath(g, mx, q0, q1, n, logq) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = logq ? Math.exp(Math.log(q0) + t * (Math.log(q1) - Math.log(q0))) : q0 + t * (q1 - q0);
    pts.push([mx(q), yv(g(q))]);
  }
  SEGS.push(pts);
  return 'M ' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L ');
}
function hatch(x0, x1, y0, y1, gap, color) {
  let o = '';
  for (let c = x0 - (y1 - y0); c < x1; c += gap) {        // lines x - y = c - y1 ... clipped to the rectangle
    const xa = Math.max(x0, c), xb = Math.min(x1, c + (y1 - y0));
    if (xb <= xa) continue;
    const ya = y1 - (xa - c), yb = y1 - (xb - c);
    o += `<line x1="${f(xa)}" y1="${f(ya)}" x2="${f(xb)}" y2="${f(yb)}" stroke="${color}" stroke-width="1" stroke-opacity="0.55"/>`;
  }
  return o;
}

function diagram() {
  let o = '';
  SEGS.length = 0;
  o += formula(586, 34, ['Certified lower bound for '].concat(LB, [' (steps) against '], G2, [' (curve)']), 12.5, ink, 'R');
  o += text(X2A, 52, '2D, Theorem 3: every q &gt; 3/2', 12, dim, 'start', 'bold', 'R');
  o += text(X3A - 20, 52, '3D, Theorem 2: independent proof', 12, dim, 'start', 'bold', 'R');
  o += text(X3A - 20, 66, 'analytic proof by Du (2026), 2 &lt; q ≤ 3', 10.5, dim, 'start', 'normal', 'R');
  // grid and vertical scales
  for (let v = 0; v <= 5; v++) {
    const y = yv(v);
    if (v && v < 5) for (const [a, b] of [[X2A, XE], [X3A, XS]]) o += `<line x1="${a}" y1="${f(y)}" x2="${b}" y2="${f(y)}" stroke="${faint}" stroke-width="1" stroke-opacity="0.22"/>`;
    o += text(X2A - 8, y + 4, String(v), 11, dim, 'end', 'normal', 'R');
    o += text(X3A - 8, y + 4, String(v), 11, dim, 'end', 'normal', 'R');
  }
  // 3D: steps above the curve, and the strip q >= 7/3 (ISV, analytic)
  o += hatch(X3B + 3, XS, yv(1), Y0, 7, faint);
  o += `<line x1="${X3B + 3}" y1="${f(yv(1))}" x2="${XS}" y2="${f(yv(1))}" stroke="${dim}" stroke-width="1.6"/>`;
  o += text((X3B + XS) / 2 + 2, yv(1) - 58, 'q ≥ 7/3:', 10.5, ink, 'middle', 'bold', 'R', true);
  o += text((X3B + XS) / 2 + 2, yv(1) - 44, 'ISV,', 10.5, dim, 'middle', 'normal', 'R', true);
  o += formula((X3B + XS) / 2 + 2, yv(1) - 30, LB.concat([' ≥ 1,']), 10.5, dim, 'R', 'middle', 'normal', true);
  o += text((X3B + XS) / 2 + 2, yv(1) - 12, 'analytic', 10.5, dim, 'middle', 'normal', 'R', true);
  o += `<path d="${curvePath(g3, x3, 2, 7 / 3, 40, false)}" fill="none" stroke="${CURVE}" stroke-width="2.2"/>`;
  o += `<path d="${stepPath(D3, x3)}" fill="none" stroke="${PROVED}" stroke-width="2.4" stroke-linejoin="round"/>`;
  o += text(X3A + 2, yv(Number(D3[0][2])) - 7, D3[0][2], 11, PROVED, 'start', 'bold', 'R', true);
  o += text(X3B - 2, yv(Number(D3[31][2])) - 12, D3[31][2], 11, PROVED, 'end', 'bold', 'R', true);
  o += formula(X3A + 6, yv(g3(2)) - 8, G2, 11.5, CURVE, 'R', 'start', 'bold', true);
  // 2D: steps for the three references, the curve, and the band q >= 901
  o += `<rect x="${X2B + 4}" y="${Y5}" width="${XE - X2B - 4}" height="${Y0 - Y5}" fill="${PROVED}" fill-opacity="0.07" stroke="${PROVED}" stroke-opacity="0.45" stroke-dasharray="4 3"/>`;
  o += `<path d="${curvePath(g2d, x2, 1.5, 901, 160, true)}" fill="none" stroke="${CURVE}" stroke-width="2.2"/>`;
  const tail = [[X2B + 4, yv(g2d(901))], [XE, yv(0.25)]];
  SEGS.push(tail);
  o += `<line x1="${f(tail[0][0])}" y1="${f(tail[0][1])}" x2="${XE}" y2="${f(tail[1][1])}" stroke="${CURVE}" stroke-width="2.2"/>`;
  o += `<path d="${stepPath(MIX.concat(RS, PS), x2)}" fill="none" stroke="${PROVED}" stroke-width="2.2" stroke-linejoin="round"/>`;
  const ext = [[X2B + 4, yv(Number(EXT.lam))], [XE, yv(Number(EXT.lam))]];
  SEGS.push(ext);
  o += `<line x1="${f(ext[0][0])}" y1="${f(ext[0][1])}" x2="${XE}" y2="${f(ext[1][1])}" stroke="${PROVED}" stroke-width="2.6"/>`;
  const bx = (X2B + 4 + XE) / 2;
  o += formula(bx, 172, ['q ≥ 901:'], 10.5, ink, 'R', 'middle', 'bold', true);
  o += formula(bx, 186, LB.concat([' ≥ 0.372']), 10.5, ink, 'R', 'middle', 'normal', true);
  o += text(bx, 200, 'for all q', 10.5, ink, 'middle', 'normal', 'R', true);
  o += text(bx, 213, 'at once', 10.5, ink, 'middle', 'normal', 'R', true);
  // reference labels and the thinnest margins
  o += formula(x2(1.6) + 3, yv(3.392203) + 4, ['R', ['s'], ' + R', ['1/2']], 11, ink, 'R', 'start', 'normal', true);
  o += formula(x2(5.2), 236, ['R', ['s']], 11.5, ink, 'R', 'start', 'normal', true);
  o += formula(x2(40), yv(1.27) - 10, ['P', ['s']], 11.5, ink, 'R', 'start', 'normal', true);
  const xr = x2(19.9375), xp = x2(876);
  o += text(xr - 6, yv(0.7), '×1.15', 10.5, ink, 'end', 'bold', 'R', true);
  o += `<line x1="${f(xr - 4)}" y1="${f(yv(0.66))}" x2="${f(xr - 0.5)}" y2="${f(yv(0.27))}" stroke="${ink}" stroke-width="1"/>`;
  o += text(xp - 4, yv(1.3), '×1.0003', 10.5, ink, 'end', 'bold', 'R', true);
  o += `<line x1="${f(xp - 3)}" y1="${f(yv(1.27))}" x2="${f(xp)}" y2="${f(yv(0.29))}" stroke="${ink}" stroke-width="1"/>`;
  // axes
  o += `<line x1="${X3A}" y1="${Y0}" x2="${XS}" y2="${Y0}" stroke="${dim}" stroke-width="1.3"/>`;
  o += `<line x1="${X2A}" y1="${Y0}" x2="${X2B}" y2="${Y0}" stroke="${dim}" stroke-width="1.3"/>`;
  o += `<line x1="${X2B + 10}" y1="${Y0}" x2="${XE}" y2="${Y0}" stroke="${dim}" stroke-width="1.3"/>`;
  for (const dx of [2, 8]) o += `<line x1="${X2B + dx - 3}" y1="${Y0 + 6}" x2="${X2B + dx + 3}" y2="${Y0 - 6}" stroke="${dim}" stroke-width="1.3"/>`;
  for (const [x, lab] of [[x3(2), '2'], [x3(7 / 3), '7/3']]) {
    o += `<line x1="${f(x)}" y1="${Y0}" x2="${f(x)}" y2="${Y0 + 4}" stroke="${dim}" stroke-width="1.3"/>`;
    o += text(f(x), Y0 + 16, lab, 11, dim, 'middle', 'normal', 'R');
  }
  for (const [q, lab] of [[1.5, '3/2'], [3, '3'], [20, '20'], [100, '100'], [901, '901']]) {
    const x = x2(q);
    o += `<line x1="${f(x)}" y1="${Y0}" x2="${f(x)}" y2="${Y0 + 4}" stroke="${dim}" stroke-width="1.3"/>`;
    o += text(f(x), Y0 + 16, lab, 11, dim, 'middle', 'normal', 'R');
  }
  o += text(XE - 2, Y0 + 16, '∞', 12, dim, 'middle', 'normal', 'R');
  o += formula(X2A, Y0 + 32, ['exponent q of the force r', ['−q', '^'], ', log scale'], 11, faint, 'R');
  o += text(X3A, Y0 + 32, 'q, linear scale', 11, faint, 'start', 'normal', 'R');
  // footnotes
  o += formula(586, 342, ['The condition |γ| ≤ 2√Λ', ['b'], ' of the ISV theorem is '].concat(G2, [' ≤ '], LB,
    [': it holds where the steps lie above the curve.']), 10.5, faint, 'R');
  o += formula(586, 357, ['2D: γ = (q − 3)/(q − 1); 3D: γ = (q − 5)/(q − 1). Steps: certified bounds, one per box of q;'],
    10.5, faint, 'R');
  o += formula(586, 372, ['2D references R', ['s'], ' + R', ['1/2'], ', R', ['s'], ', P', ['s'],
    '. The bound for q ≥ 7/3 in 3D is cited from ISV, not re-checked.'], 10.5, faint, 'R');
  return o;
}

function box(t) {
  const x0 = t.anchor === 'middle' ? t.x - t.w / 2 : t.anchor === 'end' ? t.x - t.w : t.x;
  return [x0, t.y - (t.sup ? 1.0 : 0.76) * t.size, x0 + t.w, t.y + (t.sub ? 0.5 : 0.24) * t.size];
}
function checkLabels() {
  const COLS = { L: [8, 560], R: [570, W - 8] };
  const B = TEXTS.map(box);
  TEXTS.forEach((t, i) => {
    const [x0, y0, x1, y1] = B[i];
    if (x0 < 8 || x1 > W - 8 || y0 < 4 || y1 > H - 4) throw new Error('label leaves the image: ' + t.s);
    const col = COLS[t.col];
    if (x0 < col[0] || x1 > col[1]) throw new Error(`label leaves its column: ${t.s} (${f(x0)} to ${f(x1)})`);
  });
  // no two labels overlap
  for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
    const a = B[i], b = B[j];
    if (a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]) throw new Error(`labels overlap: ${TEXTS[i].s} / ${TEXTS[j].s}`);
  }
  // no diagram label touches a step or a curve (points sampled every half pixel along every segment)
  TEXTS.forEach((t, i) => {
    if (!t.avoid) return;
    const [x0, y0, x1, y1] = B[i];
    for (const pts of SEGS) for (let k = 0; k + 1 < pts.length; k++) {
      const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.max(1, Math.ceil(2 * Math.hypot(bx - ax, by - ay)));
      for (let m = 0; m <= n; m++) {
        const x = ax + (bx - ax) * m / n, y = ay + (by - ay) * m / n;
        if (x > x0 - 2 && x < x1 + 2 && y > y0 - 2 && y < y1 + 2) throw new Error(`label touches the drawing: ${t.s}`);
      }
    }
  });
  if (!(x2(1.6) - x2(1.5) > 2 && X2B - x2(880) > 0 && x3(7 / 3) === X3B)) throw new Error('scales');
}

function render() {
  let s = '';
  // headline: result first, led by the new two-dimensional result
  s += text(40, 60, 'Every power-law collision kernel in 2D', 26, ink, 'start', 'bold');
  s += text(40, 92, 'meets the Fisher-information condition', 26, ink, 'start', 'bold');
  // plain English of the publication brief, verbatim
  const body = ['Imbert, Silvestre and Villani proved that the Fisher information of a gas, a',
    'measure of how uneven its distribution of molecular velocities is, can only',
    'decrease under the Boltzmann equation, provided one inequality about the',
    'collisions holds. For the classical inverse-power-law forces that inequality',
    'has no formula to check, so they checked it by floating-point computation',
    'for all forces in two dimensions and for the softest forces in three. A new',
    'fact about a kernel on the sphere, together with certified interval arithmetic,',
    'now proves it for every force in two dimensions. In three dimensions Du',
    'proved it by hand in December 2026; the release gives an independent,',
    'computer-assisted proof there with sharper constants.'];
  body.forEach((l, i) => { s += text(40, 126 + 19.5 * i, l, 15, ink); });
  // caveat of the publication brief; its last sentence credits Du's earlier analytic proof in 3D
  const caveat = ['Computer-assisted (ball arithmetic) and AI-assisted; checked internally, not peer reviewed.',
    'Proves the hypothesis of the Imbert–Silvestre–Villani theorem for these kernels; their theorem',
    'and the other results used are cited from their preprint, not re-checked. Hard discs are not',
    'treated. In 3D Du had already proved the condition analytically (arXiv:2612.36337).'];
  caveat.forEach((l, i) => { s += text(40, 330 + 15.5 * i, l, 12, dim); });
  s += diagram();
  return s;
}
const draw = () => { check(); TEXTS.length = 0; const s = render(); checkLabels(); return s; };

const description = "Banner for a release on the Fisher information of the Boltzmann equation for inverse-power-law collision kernels. Headline: Every power-law collision kernel in 2D meets the Fisher-information condition. Text: Imbert, Silvestre and Villani proved that the Fisher information of a gas, a measure of how uneven its distribution of molecular velocities is, can only decrease under the Boltzmann equation, provided one inequality about the collisions holds; for the classical inverse-power-law forces that inequality has no formula to check, so they checked it by floating-point computation for all forces in two dimensions and for the softest forces in three; a new fact about a kernel on the sphere, together with certified interval arithmetic, now proves it for every force in two dimensions; in three dimensions Du proved it by hand in December 2026, and the release gives an independent, computer-assisted proof there with sharper constants. A note says the work is computer-assisted with ball arithmetic and AI-assisted, checked internally and not peer reviewed; that it proves the hypothesis of the Imbert-Silvestre-Villani theorem for these kernels, whose theorem and the other results used are cited from their preprint and not re-checked; that hard discs are not treated; and that in 3D Du had already proved the condition analytically (arXiv:2612.36337). Right, two panels share one vertical scale from 0 to 5 and the label: certified lower bound for Lambda_b (steps) against gamma squared over 4 (curve). Left and larger panel, 2D, Theorem 3, every q above 3/2: for the exponent q of the force from 3/2 to 901 on a log axis, teal steps for the three reference kernels R_s + R_1/2 (a narrow spike near 3/2), R_s and P_s stay above a gold curve that falls from 9/4 at q = 3/2 to 0 at q = 3 and then rises towards 1/4; the thinnest margins are marked x1.15 near q = 20 and x1.0003 near q = 876; a dashed band for q at least 901 carries one step at 0.372 above the curve, labelled q at least 901: Lambda_b at least 0.372 for all q at once. Right and smaller panel, 3D, Theorem 2, an independent proof, with the subtitle analytic proof by Du (2026) for 2 < q at most 3: for q from 2 to 7/3 on a linear axis, teal steps fall from 4.8624 to 4.0391, far above a gold curve that falls from 9/4 to 1; to the right, a hatched strip for q at least 7/3 is labelled ISV: Lambda_b at least 1, analytic. Footnotes say that the condition |gamma| at most 2 sqrt(Lambda_b) of the ISV theorem is gamma squared over 4 at most Lambda_b, so it holds where the steps lie above the curve; give gamma = (q - 3)/(q - 1) in 2D and (q - 5)/(q - 1) in 3D; say that the steps are certified bounds, one per box of q, and name the 2D references; and say that the bound for q at least 7/3 in 3D is cited from ISV and not re-checked.";

// Thumbnail hero: the two panels in miniature, steps above the curve, with short, large labels (no small text).
const thumbnailHero = () => {
  check();
  const Yb = 236, S = 36, y = (v) => Yb - S * v;
  const a2 = (q) => 30 + (Math.log(q) - LQ0) / (LQ1 - LQ0) * 290, a3 = (q) => 384 + (q - 2) * 3 * 140;
  const steps = (rows, mx) => 'M ' + rows.map((r) => `${f(mx(val(r[0])))} ${f(y(Number(r[2])))} L ${f(mx(val(r[1])))} ${f(y(Number(r[2])))}`).join(' L ');
  const curve = (g, mx, q0, q1, logq) => 'M ' + Array.from({ length: 81 }, (_, i) => {
    const t = i / 80, q = logq ? Math.exp(Math.log(q0) + t * (Math.log(q1) - Math.log(q0))) : q0 + t * (q1 - q0);
    return `${f(mx(q))} ${f(y(g(q)))}`; }).join(' L ');
  let o = '';
  for (const [a, b] of [[30, 320], [384, 524]]) o += `<line x1="${a}" y1="${Yb}" x2="${b}" y2="${Yb}" stroke="${dim}" stroke-width="2.5"/>`;
  o += `<path d="${curve(g2d, a2, 1.5, 901, true)}" fill="none" stroke="${CURVE}" stroke-width="4"/>`;
  o += `<path d="${steps(MIX.concat(RS, PS), a2)}" fill="none" stroke="${PROVED}" stroke-width="4" stroke-linejoin="round"/>`;
  o += `<line x1="320" y1="${f(y(Number(EXT.lam)))}" x2="350" y2="${f(y(Number(EXT.lam)))}" stroke="${PROVED}" stroke-width="4.5"/>`;
  o += `<path d="${curve(g3, a3, 2, 7 / 3, false)}" fill="none" stroke="${CURVE}" stroke-width="4"/>`;
  o += `<path d="${steps(D3, a3)}" fill="none" stroke="${PROVED}" stroke-width="4.5" stroke-linejoin="round"/>`;
  o += `<text x="30" y="36" fill="${ink}" font-family="${SANS}" font-size="26" font-weight="bold">2D</text>`;
  o += `<text x="384" y="36" fill="${ink}" font-family="${SANS}" font-size="26" font-weight="bold">3D</text>`;
  o += `<text x="175" y="276" fill="${dim}" font-family="${SANS}" font-size="22" text-anchor="middle">q (log) →</text>`;
  o += `<text x="454" y="276" fill="${dim}" font-family="${SANS}" font-size="22" text-anchor="middle">q →</text>`;
  return `<div class="eq-label">BOLTZMANN · FISHER INFORMATION</div>
  <svg viewBox="0 0 560 300" style="width:100%;height:200px" aria-label="In two dimensions, the certified lower bound for the constant of the angular kernel (steps) lies above gamma squared over four (curve) for every inverse-power-law exponent q above 3/2, which is the hypothesis of the Fisher-information theorem; the smaller three-dimensional panel shows an independent proof for q from 2 to 7/3, a case that Du proved analytically.">${o}</svg>
  <div class="eq" style="font-size:28px;line-height:1.3">every power law in 2D</div>
  <div class="note">computer-assisted · cited ISV theorem · not peer reviewed</div>`;
};

module.exports = { draw, colors, description, thumbnailHero, check, checkLabels };
