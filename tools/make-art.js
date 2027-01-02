#!/usr/bin/env node
/* Generates deterministic SVG cover art for each release → assets/art/<slug>.svg
 * Run at authoring time: node tools/make-art.js   (outputs are committed) */
'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'assets', 'art');
const { resolve: bannerPalette } = require('./banner-palettes');
const { escapeAttr, withDescription, wellFormedErrors } = require('./svg-xml');
fs.mkdirSync(OUT, { recursive: true });

const W = 1200, H = 400;
function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, 7);

function frame(inner, accent, accent2, background) {
  const colors = background?.colors || ['#151a1e', '#1e2a2e'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"${background ? ' data-banner-palette="' + escapeAttr(background.name) + '"' : ''} role="img" aria-hidden="true">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${escapeAttr(colors[0])}"/><stop offset="1" stop-color="${escapeAttr(colors[1])}"/>
</linearGradient>
<radialGradient id="glow" cx="0.75" cy="0.3" r="0.9">
<stop offset="0" stop-color="${escapeAttr(accent)}" stop-opacity="${background ? '0.06' : '0.25'}"/><stop offset="1" stop-color="${escapeAttr(accent)}" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
${inner}
</svg>`;
}
// Refuse to commit art a browser would not render (see tools/svg-xml.js).
function writeSvg(file, svg) {
  const errors = wellFormedErrors(svg);
  if (errors.length) throw new Error(`${path.basename(file)} is not well-formed XML: ${errors[0]}`);
  fs.writeFileSync(file, svg);
}

const art = {};
art['gaussian-pnp-stability'] = require('./gaussian-pnp-art').draw;
art['hidden-architecture-exact-signal'] = require('./hidden-architecture-art').draw;
art['spectrally-negative-resetting-extremes'] = require('./levy-resetting-extremes-art').draw;
art['initialisation-dependent-fixation'] = require('./initialisation-fixation-art').draw;
art['mprk-nonnegative-two-cycles'] = require('./mprk-two-cycle-art').draw;
art['pass-and-swap-bounded-swaps'] = require('./pass-and-swap-art').draw;
art['sis-reconstruction-continuation'] = require('./sis-continuation-art').draw;
art['sharp-shannon-window-law'] = require('./shannon-window-art').draw;
art['periodic-regulation-budget-monotonicity'] = require('./periodic-regulation-art').draw;
art['waiting-time-entropy-bound-counterexamples'] = require('./waiting-time-art').draw;
art['levy-qsd-exponential-moments-restart'] = require('./levy-qsd-art').draw;
const appliedTrioArt = require('./applied-trio-art');
art['williamson-order-transfer'] = appliedTrioArt.williamson;
art['processor-sharing-freshness'] = appliedTrioArt.freshness;
art['algebraic-extinction-compartments'] = appliedTrioArt.extinction;
const astochasticArt = require('./astochastic-art');
art['compartment-fragmentation-phase-classification'] = astochasticArt.compartment;
art['davis-yin-gap-sharpness'] = astochasticArt.davisYin;
art['prophet-over-time-limit'] = require('./prophet-over-time-art').draw;
art['sharp-logconcave-moment-comparison'] = require('./mrtt-art').draw;
art['iid-multiunit-prophet-limits'] = require('./prophet-art').draw;
art['finite-signal-quadratic-substitutes'] = require('./finite-signals-art').draw;
art['complementary-disclosures'] = require('./complementary-disclosures-art').draw;
art['state-contingent-comparability'] = require('./state-contingent-art').draw;
art['katthan-betti-poset-counterexample'] = require('./katthan-art').draw;
art['unique-equilibrium-lsi-separation'] = require('./lsi-separation-art').draw;
art['ferromagnetic-full-threshold-glauber'] = require('./ferromagnetic-trimming-art').draw;
art['rbm-nonnegative-logarithmic-mixing'] = require('./rbm-mixing-art').draw;
art['kawasaki-analytic-fast-regimes'] = require('./kawasaki-art').draw;
art['inclusion-link-chernoff-concentration'] = require('./inclusion-link-chernoff-art').draw;
const fkkMajorityArt = require("./fkk-majority-art");
art["fkk-majority-partitions"] = fkkMajorityArt.draw;
art['debt-disclosure-bounds'] = require('./debt-disclosure-art').draw;
const walesManuscriptArt = require('./wales-manuscript-art');
art['wales-20mph-attribution-manuscript'] = walesManuscriptArt.draw;
art['two-colour-overpartition-congruences'] = require('./two-colour-art').draw;
art['overpartition-congruences-and-towers'] = require('./overpartition-art').draw;
art['theta-graphs-c3-e-positive'] = require('./theta-c3-art').draw;
art['cayley-weighted-fixed-points'] = require('./cayley-fixed-art').draw;
art['small-exponent-percolation'] = require('./percolation-art').draw;
art['stable-random-radial-profile'] = require('./radial-profile-art').draw;
art['three-gaussian-projection-counterexample'] = require('./three-gaussian-art').draw;
art['knese-symmetric-multiaffine-agler'] = require('./knese-art').draw;
art['cgf-majorisation-counterexample'] = require('./cgf-art').draw;
art['bol-prime-cube-classification'] = require('./bol-art').draw;
art['hartree-small-charge-rigidity'] = require('./hartree-art').draw;
art['steady-stream-power-landscapes'] = require('./landscape-art').draw;
art['internally-heated-convection-flux-bounds'] = require('./ihc-art').draw;
art['compact-cross-compliance-contact'] = require('./friction-art').draw;
const reverseReactionArt = require('./reverse-reaction-art');
art['reverse-reaction-attracting-oscillations'] = reverseReactionArt.draw;
const robustInverseArt = require('./robust-inverse-art');
art['robust-gaussian-inverse-estimation'] = robustInverseArt.draw;
const cholletRank3Art = require('./chollet-rank3-art');
art['sharp-rank-three-chollet-order-five'] = cholletRank3Art.draw;
// Equal aggregate masses with distinct allocations of shapes 1, 1 and 2.
art['unlinked-gamma-regression'] = (a,b) => {
 let s='';
 for(const x of [360,840]) s+=`<circle cx="${x}" cy="200" r="105" fill="none" stroke="${a}" stroke-width="3" opacity=".65"/><circle cx="${x}" cy="200" r="88" fill="${a}" opacity=".05"/>`;
 s+=`<path d="M465 180 C580 65 620 65 735 180 M465 220 C580 335 620 335 735 220" fill="none" stroke="${b}" stroke-width="3" opacity=".6"/>`;
 for(const [x,y,r] of [[330,180,23],[390,220,23],[840,200,33]]) s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${x}" cy="${y}" r="${r+7}" fill="none" stroke="${b}" opacity=".3"/>`;
 return s;
};

/* Fano incidence diagram and the nineteen distinct homogeneous eigenvalues.
 * Repeated roots are shown once; this is an illustration, not a certificate. */
art['fano-plane-spectrum'] = (a,b) => {
  const pts=[[240,50],[84.1154,320],[395.8846,320],[162.0577,185],[240,320],[317.9423,185],[240,230]];
  let s=`<g fill="none" stroke="${a}" stroke-width="2.6" opacity=".72"><path d="M240 50 L84.1154 320 L395.8846 320 Z M240 50 L240 320 M84.1154 320 L317.9423 185 M395.8846 320 L162.0577 185"/><circle cx="240" cy="230" r="90"/></g>`;
  for(const [x,y] of pts) s+=`<circle cx="${x}" cy="${y}" r="8" fill="${a}" stroke="#142027" stroke-width="3"/>`;
  s+=`<path d="M655 220 H1160 M900 30 V380" stroke="#b9c7c9" opacity=".2"/><path d="M470 190 C550 125 610 125 670 190 M470 240 C550 305 610 305 670 240" stroke="${b}" stroke-width="1.4" opacity=".25" fill="none"/>`;
  const roots=[[0,0],[1,0],[2,0],[3,0],[.574743073887,0]];
  for(const [x,y] of [[.5,Math.sqrt(3)/2],[-1,Math.sqrt(5)],[-.5,Math.sqrt(3)/2],[-.5,Math.sqrt(7)/2],[-1.28737153694,1.349996398],[1.192440401,.547877446],[-.692440401,.318147958]]) roots.push([x,y],[x,-y]);
  for(const [x,y] of roots) s+=`<circle cx="${900+70*x}" cy="${220-70*y}" r="6" fill="${b}"/><circle cx="${900+70*x}" cy="${220-70*y}" r="12" fill="none" stroke="${b}" opacity=".18"/>`;
  return s;
};
/* Three exact witness times; height differences enlarged, not a scale plot. */
art['cooper-spencer-temporal-unimodality'] = (a,b) => {
  let s='<path d="M80 95 V295 H515" fill="none" stroke="#cbd5d1" stroke-width="2"/>';
  s+=`<path d="M135 140 L295 230 L455 190" fill="none" stroke="${a}" stroke-width="6"/>`;
  for(const [x,y,t] of [[135,140,65],[295,230,67],[455,190,69]])s+=`<circle cx="${x}" cy="${y}" r="10" fill="${b}"/><text x="${x}" y="325" text-anchor="middle" fill="#e7e5e4" font-family="monospace" font-size="23">${t}</text>`;
  return s+`<text class="og-hide" x="295" y="375" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="16">schematic · differences enlarged</text><text class="og-hide" x="850" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="33">A fall, then a rise</text><text class="og-hide" x="850" y="180" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="29">Random-walk unimodality fails</text><text class="og-hide" x="850" y="255" text-anchor="middle" fill="${b}" font-family="monospace" font-size="20">exact witness · dimension 26</text><text class="og-hide" x="850" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Alternating roots: schematic ordering, not sampled numerical locations. */
art['quartic-inverse-coefficients'] = (a,b) => {
  let s='<path d="M65 195 H540" stroke="#cbd5d1" stroke-width="2"/>';
  for(let i=0;i<8;i++) {
    const x=90+60*i, c=i%2?b:a;
    s+=`<circle cx="${x}" cy="195" r="12" fill="${c}"/><path d="M${x} 170 V${i%2?260:105}" stroke="${c}" stroke-width="3"/>`;
  }
  return s+`<text class="og-hide" x="300" y="335" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">strict ordering · schematic</text><text class="og-hide" x="855" y="100" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="35">Roots that never meet</text><text class="og-hide" x="855" y="180" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="31">Quartic boundary interlacing</text><text class="og-hide" x="855" y="255" text-anchor="middle" fill="${b}" font-family="monospace" font-size="19">affine count uses external rigidity</text><text class="og-hide" x="855" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Two class-specific counts: schematic sufficient-statistic diagram, not data. */
art['two-class-transposition-profiles'] = (a,b) => {
  let s='';
  for(let i=0;i<8;i++){
    const x=65+(i%4)*108,y=70+Math.floor(i/4)*130,c=i<4?a:b;
    s+=`<rect x="${x}" y="${y}" width="78" height="105" rx="9" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="3"/><circle cx="${x+39}" cy="${y+52}" r="${i===0||i===4?20:8}" fill="${c}"/>`;
  }
  return s+`<text class="og-hide" x="265" y="355" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">two classes · two fixed-point counts</text><text class="og-hide" x="840" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="35">What remains of a shuffle?</text><text class="og-hide" x="840" y="180" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="34">Two counts. One full law.</text><text class="og-hide" x="840" y="255" text-anchor="middle" fill="${b}" font-family="monospace" font-size="22">vanishing-bias crossover</text><text class="og-hide" x="840" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Schematic operator chains; a pencil block has two equal-length chains. */
art['sharp-bilagrangian-smoothness'] = (a,b) => {
  let s='';
  for (const [y,n,color] of [[95,1,a],[185,3,b],[275,5,b]]) {
    for(let i=0;i<n;i++) {
      const x=100+i*75;
      s+=`<circle cx="${x}" cy="${y}" r="17" fill="${color}"/>`;
      if(i)s+=`<path d="M${x-55} ${y} H${x-24} l-8 -6 m8 6 l-8 6" fill="none" stroke="${color}" stroke-width="3"/>`;
    }
  }
  return s+`<text class="og-hide" x="265" y="350" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">operator chains · schematic</text><text class="og-hide" x="845" y="105" text-anchor="middle" fill="#faf7f2" font-family="Georgia" font-size="33">Smoothness has a threshold</text><text class="og-hide" x="845" y="190" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="27">Jordan pencil blocks: dimension 2</text><text class="og-hide" x="845" y="260" text-anchor="middle" fill="${b}" font-family="monospace" font-size="19">longer chains force singularities</text><text class="og-hide" x="845" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Two fixed slow labels witness a profile gap; card diagram is schematic. */
art['biased-transposition-profile-counterexample'] = (a,b) => {
  let s='';
  for(let i=0;i<8;i++) {
    const x=65+(i%4)*112,y=75+Math.floor(i/4)*125,c=i<4?a:b;
    s+=`<rect x="${x}" y="${y}" width="82" height="108" rx="10" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="3"/>`;
    s+=`<circle cx="${x+41}" cy="${y+54}" r="${i<2?18:9}" fill="${c}" opacity="${i<2?1:.5}"/>`;
    if(i<2)s+=`<circle cx="${x+41}" cy="${y+54}" r="28" fill="none" stroke="#faf7f2" stroke-width="2"/>`;
  }
  return s+`<text class="og-hide" x="275" y="355" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">two slow labels · one event</text><text class="og-hide" x="850" y="105" text-anchor="middle" fill="#faf7f2" font-family="Georgia" font-size="36">A profile fails</text><text class="og-hide" x="850" y="175" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="36">the subset test</text><text class="og-hide" x="850" y="250" text-anchor="middle" fill="${b}" font-family="monospace" font-size="25">0.7106… &gt; 0.6816…</text><text class="og-hide" x="850" y="325" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* A six-cycle with alternating perfect matchings; the r=3 combinatorial object. */
art['moment-ideals-unbounded-generator-degrees'] = (a,b) => {
  const pts=Array.from({length:6},(_,i)=>[280+140*Math.cos(i*Math.PI/3-Math.PI/2),195+140*Math.sin(i*Math.PI/3-Math.PI/2)]);
  let s='';
  for(let i=0;i<6;i++){const u=pts[i],v=pts[(i+1)%6];s+=`<line x1="${u[0]}" y1="${u[1]}" x2="${v[0]}" y2="${v[1]}" stroke="${i%2?a:b}" stroke-width="7"/>`;}
  for(const [x,y] of pts)s+=`<circle cx="${x}" cy="${y}" r="10" fill="#e7e5e4"/>`;
  return s+`<text class="og-hide" x="280" y="380" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">two matchings · one full-model fibre</text><text class="og-hide" x="835" y="100" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="37">No uniform degree bound</text><text class="og-hide" x="835" y="175" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="34">for full moment ideals</text><text class="og-hide" x="835" y="250" text-anchor="middle" fill="${a}" font-family="monospace" font-size="21">both n and d vary</text><text class="og-hide" x="835" y="325" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Biased cycle and irregular shortcuts: schematic, not sampled evidence. */
art['biased-small-world-mixing'] = (a,b) => {
  const pts=Array.from({length:18},(_,i)=>[280+145*Math.cos(i*2*Math.PI/18),200+145*Math.sin(i*2*Math.PI/18)]);
  let s='<circle cx="280" cy="200" r="145" fill="none" stroke="'+a+'" stroke-width="4"/>';
  for(const [i,j] of [[0,7],[2,11],[5,14],[7,16]])s+=`<path d="M${pts[i].join(' ')} L${pts[j].join(' ')}" stroke="${b}" stroke-width="3" opacity=".75"/>`;
  for(const [x,y] of pts)s+=`<circle cx="${x}" cy="${y}" r="6" fill="#e7e5e4"/>`;
  s+=`<path d="M385 91 L402 108 L379 111" fill="none" stroke="${a}" stroke-width="6"/>`;
  return s+`<text class="og-hide" x="820" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="37">A small world with drift</text><text class="og-hide" x="820" y="190" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="31">Four clocks. Two regimes.</text><text class="og-hide" x="820" y="260" text-anchor="middle" fill="${a}" font-family="monospace" font-size="18">fixed weights · worst-start bounds</text><text class="og-hide" x="820" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Weighted transposition directions; diagrammatic, not measured mixing curves. */
art['bounded-product-transposition-cutoff'] = (a,b) => {
  const pts=Array.from({length:7},(_,i)=>[270+135*Math.cos(i*2*Math.PI/7),190+135*Math.sin(i*2*Math.PI/7)]);
  let s='';
  for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)s+=`<path d="M${pts[i].join(' ')} L${pts[j].join(' ')}" stroke="${a}" stroke-width="${1+(i+j)%3}" opacity=".3"/>`;
  pts.forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="${7+i}" fill="${i%2?a:b}"/>`);
  return s+`<text class="og-hide" x="270" y="365" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">bounded weights · schematic</text><text class="og-hide" x="840" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="36">Biased shuffles</text><text class="og-hide" x="840" y="175" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="40">still cut off</text><text class="og-hide" x="840" y="250" text-anchor="middle" fill="${a}" font-family="monospace" font-size="21">n log n · product weights</text><text class="og-hide" x="840" y="325" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
art['symmetric-determinantal-hilbert-threshold'] = (a,b) => {
  let s='';
  for(let i=1;i<=7;i++)s+=`<rect x="${55+(i-1)*65}" y="${290-i*28}" width="42" height="${i*28}" rx="7" fill="${i<=3?a:b}" opacity=".85"/><text x="${76+(i-1)*65}" y="325" text-anchor="middle" fill="#e7e5e4" font-size="23">${i}</text>`;
  return s+`<path d="M240 55 V305" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 7"/><text class="og-hide" x="820" y="125" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="36">Algebraicity stops at three</text><text class="og-hide" x="820" y="205" text-anchor="middle" fill="${a}" font-family="monospace" font-size="23">every fixed genuine O(m) type</text><text class="og-hide" x="820" y="285" text-anchor="middle" fill="${b}" font-family="monospace" font-size="18">UNREFEREED CANDIDATE</text>`;
};
/* Clipped-cube schematic, not a projection faithful to six-dimensional geometry. */
art['six-dimensional-zonoid-counterexample'] = (a,b) => {
  const s=`<polygon points="110,95 380,95 450,165 450,285 180,285 110,215" fill="none" stroke="${a}" stroke-width="4"/><path d="M110 95 L180 165 H450 M180 165 V285 M380 95 V215 H110 M380 215 L450 285" stroke="${a}" stroke-width="2" fill="none"/><path d="M125 115 L405 265 M145 95 L425 245" stroke="${b}" stroke-width="5"/>`;
  return s+`<text class="og-hide" x="280" y="355" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="16">clipped cube · schematic polar</text><text class="og-hide" x="835" y="110" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="36">Beyond the cross-polytope</text><text class="og-hide" x="835" y="195" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="48">122/65 &gt; 15/8</text><text class="og-hide" x="835" y="260" text-anchor="middle" fill="${a}" font-family="monospace" font-size="18">six dimensions · exact certificates</text><text class="og-hide" x="835" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Schematic derivative contributions, not measured stable-density curves. */
art['stable-power-concavity-gaussian-boundary'] = (a,b) => {
  let s='<path d="M65 305 H500 M65 305 V55" fill="none" stroke="#798d89" stroke-width="2"/>';
  for(const [color,fn] of [[a,t=>Math.exp(-4*t*t)],[b,t=>0.14/(0.2+t)]]){
    const pts=Array.from({length:101},(_,i)=>{const t=i/100;return `${65+430*t},${305-210*fn(t)}`;});
    s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="4"/>`;
  }
  return s+`<text class="og-hide" x="280" y="360" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="16">Gaussian + tail · schematic</text><text class="og-hide" x="840" y="100" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="36">Almost Gaussian.</text><text class="og-hide" x="840" y="175" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="36">Globally different.</text><text class="og-hide" x="840" y="250" text-anchor="middle" fill="${a}" font-family="monospace" font-size="18">sharp logarithmic degeneration</text><text class="og-hide" x="840" y="325" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Product squares and diagonal choices; schematic, not a computed divisor. */
art['triangulated-graph-product-picard'] = (a,b) => {
  let s='';
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const x=60+90*j,y=50+90*i;
    s+=`<rect x="${x}" y="${y}" width="90" height="90" fill="none" stroke="${a}" stroke-width="3"/>`;
    s+=`<path d="M${x} ${y+((i+j)%2?90:0)} L${x+90} ${y+((i+j)%2?0:90)}" stroke="${b}" stroke-width="2"/>`;
  }
  return s+`<text class="og-hide" x="240" y="365" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">cuts · cycles · integer classes</text><text class="og-hide" x="825" y="110" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="35">The Picard group</text><text class="og-hide" x="825" y="175" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="35">of a graph product</text><text class="og-hide" x="825" y="245" text-anchor="middle" fill="${a}" font-family="monospace" font-size="20">every diagonal choice</text><text class="og-hide" x="825" y="320" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="18">UNREFEREED CANDIDATE</text>`;
};
/* Parallel paths with subdivision vertices: a structural schematic. */
art['symmetry-respecting-tree-torsors'] = (a,b) => {
  let s='';
  for(let i=0;i<5;i++){
    const cy=50+72*i;
    s+=`<path d="M70 200 Q270 ${cy} 470 200" fill="none" stroke="${i%2?a:b}" stroke-width="5"/>`;
    for(let j=1;j<=i+1;j++){
      const t=j/(i+2),x=70+400*t,y=200*(1-t)*(1-t)+2*(1-t)*t*cy+200*t*t;
      s+=`<circle cx="${x}" cy="${y}" r="6" fill="#ece9df"/>`;
    }
  }
  s+=`<circle cx="70" cy="200" r="12" fill="${a}"/><circle cx="470" cy="200" r="12" fill="${b}"/>`;
  return s+`<text class="og-hide" x="270" y="350" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">parallel paths · parity · symmetry</text><text class="og-hide" x="850" y="95" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="33">When symmetry fits</text><text class="og-hide" x="850" y="172" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="40">a tree torsor</text><text class="og-hide" x="850" y="245" text-anchor="middle" fill="${a}" font-family="monospace" font-size="18">an all-path-count classification</text><text class="og-hide" x="850" y="320" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Schematic clique covers and stars; a subclass motif, not a counterexample. */
art['three-coloured-paths-partial-results'] = (a,b) => {
  let s='';
  for(const [cx,cy,color] of [[140,145,a],[360,145,b]]){
    const pts=[[cx,cy-60],[cx-55,cy+40],[cx+55,cy+40]];
    s+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="5"/>`;
    for(const [x,y] of pts)s+=`<circle cx="${x}" cy="${y}" r="9" fill="${color}"/>`;
  }
  for(const [x,y] of [[165,260],[260,230],[360,260]])s+=`<line x1="260" y1="315" x2="${x}" y2="${y}" stroke="#c4a9ef" stroke-width="5"/><circle cx="${x}" cy="${y}" r="8" fill="#c4a9ef"/>`;
  return s+`<circle cx="260" cy="315" r="10" fill="#c4a9ef"/><text class="og-hide" x="835" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="35">Three-coloured paths</text><text class="og-hide" x="835" y="180" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="36">Partial results</text><text class="og-hide" x="835" y="245" text-anchor="middle" fill="${a}" font-family="monospace" font-size="20">the parent problem remains open</text><text class="og-hide" x="835" y="320" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="18">UNREFEREED CANDIDATE</text>`;
};
/* Schematic nested minors and simultaneous transfer, not numerical data. */
art['sharp-local-minor-ratios'] = (a,b) => {
  let s='';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)s+=`<rect x="${65+43*j}" y="${65+43*i}" width="31" height="31" rx="3" fill="${i<2&&j<2?b:a}" opacity="${i<2&&j<2?1:0.55}"/>`;
  s+=`<path d="M350 185 H490 M480 175 L490 185 L480 195" stroke="${b}" stroke-width="3" fill="none"/>`;
  return s+`<text class="og-hide" x="190" y="365" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">common pivot · local minors</text><text class="og-hide" x="840" y="110" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="34">A sharp local threshold</text><text class="og-hide" x="840" y="185" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="38">total positivity</text><text class="og-hide" x="840" y="250" text-anchor="middle" fill="${a}" font-family="monospace" font-size="20">simultaneous ratio transfer</text><text class="og-hide" x="840" y="325" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Ten-by-ten trace matrix and its degree-correcting factor; schematic, not data. */
art['essential-hurwitz-trace-formula'] = (a,b) => {
  let s='';
  for(let i=0;i<10;i++)for(let j=0;j<10;j++){
    const opacity=0.25+0.65*((i+j)%5)/4;
    s+='<rect x="'+(65+27*j)+'" y="'+(50+27*i)+'" width="20" height="20" rx="2" fill="'+(i===j?b:a)+'" opacity="'+opacity+'"/>';
  }
  s+='<path d="M365 180 H470 M460 170 L470 180 L460 190" fill="none" stroke="'+b+'" stroke-width="3"/>';
  return s+'<text class="og-hide" x="200" y="370" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="18">ten-dimensional trace pairing</text><text class="og-hide" x="830" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="34">The essential Hurwitz form</text><text class="og-hide" x="830" y="187" text-anchor="middle" fill="'+b+'" font-family="Georgia" font-size="46">H = D⁴ det T</text><text class="og-hide" x="830" y="255" text-anchor="middle" fill="'+a+'" font-family="monospace" font-size="20">a compact global formula</text><text class="og-hide" x="830" y="330" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="18">UNREFEREED CANDIDATE</text>';
};
/* Schematic symmetric profiles and radius mixtures; not computed free-convolution data. */
art['symmetric-unimodality-free-convolution'] = (a,b) => {
  let s='';
  for(const [cx,scale,color] of [[200,95,a],[490,120,b]]){
    s+=`<line x1="${cx-130}" y1="295" x2="${cx+130}" y2="295" stroke="#7d908a"/>`;
    for(let j=1;j<=4;j++)s+=`<path d="M${cx-j*25} 295 V${295-(5-j)*38} H${cx+j*25} V295" fill="none" stroke="${color}" stroke-width="2" opacity=".45"/>`;
    const pts=Array.from({length:81},(_,i)=>{const x=(i-40)/40;return `${cx+130*x},${295-scale*Math.exp(-4*x*x)}`;}).join(' ');
    s+=`<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="4"/>`;
  }
  return s+`<text class="og-hide" x="345" y="345" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="17">uniform mixtures · schematic profiles</text><text class="og-hide" x="900" y="118" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="34">Symmetric unimodality</text><text class="og-hide" x="900" y="185" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="32">under free addition</text><text class="og-hide" x="900" y="246" text-anchor="middle" fill="${a}" font-family="monospace" font-size="18">an analytic closure argument</text><text class="og-hide" x="900" y="316" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
art['affine-elementary-symmetric-total-nonnegativity'] = (a,b) => {
  let s='';
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const x=70+66*j,y=45+58*i,on=j>=i;
    s+=`<rect x="${x}" y="${y}" width="48" height="42" rx="5" fill="${on?a:'#435254'}" opacity="${on?0.9:0.3}"/>`;
  }
  s+=`<path d="M425 182 H515" stroke="${b}" stroke-width="3"/><path d="M505 172 L515 182 L505 192" fill="none" stroke="${b}" stroke-width="3"/>`;
  for(let k=0;k<4;k++)s+=`<rect x="${555+45*k}" y="${240-35*k}" width="25" height="${35+35*k}" fill="${b}"/>`;
  return s+`<text class="og-hide" x="225" y="365" text-anchor="middle" fill="#d5ddda" font-family="monospace" font-size="18">every finite Toeplitz minor</text><text class="og-hide" x="945" y="100" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="30">One affine factor</text><text class="og-hide" x="945" y="170" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="32">(1 + kt)eₖ(X)</text><text class="og-hide" x="945" y="240" text-anchor="middle" fill="${b}" font-family="monospace" font-size="18">nonnegative coefficients</text><text class="og-hide" x="945" y="310" text-anchor="middle" fill="#d5ddda" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* Schematic global-to-local reduction, not an embedding of the Hilbert scheme. */
art['hilbert-eight-points-reducedness'] = (a,b) => {
  let s='';
  for(let i=0;i<8;i++){
    const t=i*Math.PI/4;
    s+=`<circle cx="${220+105*Math.cos(t)}" cy="${175+105*Math.sin(t)}" r="11" fill="${a}"/>`;
  }
  s+=`<path d="M350 175 H435 M435 175 L505 110 M435 175 L505 245" fill="none" stroke="${b}" stroke-width="3"/>`;
  for(const [label,y] of [['B15',110],['B16',245]])s+=`<rect x="510" y="${y-30}" width="100" height="60" rx="8" fill="none" stroke="${a}" stroke-width="2"/><text x="560" y="${y+8}" text-anchor="middle" fill="#e7e5e4" font-family="monospace" font-size="25">${label}</text>`;
  return s+`<text class="og-hide" x="225" y="340" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="19">eight points · two local models</text><text class="og-hide" x="910" y="118" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="36">Reducedness</text><text class="og-hide" x="910" y="184" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="32">Hilb⁸(A⁴)</text><text class="og-hide" x="910" y="244" text-anchor="middle" fill="${a}" font-family="monospace" font-size="21">characteristic zero</text><text class="og-hide" x="910" y="312" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text>`;
};
/* One nonnegative excursion, with the two conditioning cuts highlighted. */
art['dyck-transpositions-n-log-n'] = (a,b) => {
  const heights=[0,1,2,1,2,3,2,3,4,3,2,1,2,1,0,1,0,1,2,1,0];
  const points=heights.map((h,i)=>`${60+24*i},${310-42*h}`).join(' ');
  let s=`<line x1="60" y1="310" x2="540" y2="310" stroke="#748582"/><polyline points="${points}" fill="none" stroke="${a}" stroke-width="5"/>`;
  for(const i of [6,14])s+=`<line x1="${60+24*i}" y1="65" x2="${60+24*i}" y2="325" stroke="${b}" stroke-width="2" stroke-dasharray="6 7"/>`;
  s+=`<text class="og-hide" x="300" y="366" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="18">two cuts · one constrained path</text><text class="og-hide" x="860" y="120" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="35">Random transpositions</text><text class="og-hide" x="860" y="205" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="56">Θ(n log n)</text><text class="og-hide" x="860" y="268" text-anchor="middle" fill="${a}" font-family="monospace" font-size="20">original rejection clock</text><text class="og-hide" x="860" y="337" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="18">UNREFEREED PROOF CANDIDATE</text>`;
  return s;
};
/* Two three-cube layers display all sixteen visible states; selected nodes are S. */
art['rbm43-eight-point-obstruction'] = (a,b) => {
  const support=new Set([0,1,2,4,7,9,10,12]);
  let s='';
  for(const layer of [0,1]){
    const ox=55+270*layer;
    const pt=x=>[ox+110*(x&1)+54*((x>>2)&1),268-110*((x>>1)&1)-58*((x>>2)&1)];
    for(let x=0;x<8;x++)for(const bit of [1,2,4])if(!(x&bit)){
      const p=pt(x),q=pt(x^bit);
      s+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="#83938f" opacity=".4" stroke-width="2"/>';
    }
    for(let x=0;x<8;x++){
      const p=pt(x),v=8*layer+x,on=support.has(v);
      s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(on?12:6)+'" fill="'+(on?a:'#62706d')+'"/><text x="'+p[0]+'" y="'+(p[1]+29)+'" text-anchor="middle" fill="#e7e5e4" font-family="monospace" font-size="15">'+v.toString(2).padStart(4,'0')+'</text>';
    }
  }
  s+='<text class="og-hide" x="275" y="352" text-anchor="middle" fill="'+a+'" font-family="monospace" font-size="18">eight selected patterns · S</text>';
  s+='<text class="og-hide" x="850" y="113" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="34">Three hidden units</text>';
  s+='<text class="og-hide" x="850" y="174" text-anchor="middle" fill="'+b+'" font-family="Georgia" font-size="39">not universal</text>';
  s+='<text class="og-hide" x="850" y="237" text-anchor="middle" fill="'+a+'" font-family="monospace" font-size="22">42 integer identities</text>';
  s+='<text class="og-hide" x="850" y="290" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="17">full real model closure</text>';
  s+='<text class="og-hide" x="850" y="345" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="16">RBM(4,3) · UNREFEREED CANDIDATE</text>';
  return s;
};


/* Exact labelled house graph and fixed deletion, not a mixing-time plot. */
art['potts-censoring-counterexample'] = (a,b) => {
  const nodes={A:[150,170],B:[390,170],C:[270,65],D:[150,315],E:[390,315]};
  let s='';
  for(const [u,v] of ['AB','AC','AD','BC','BE','DE']){const p=nodes[u],q=nodes[v];s+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${a}" stroke-width="4"/>`;}
  for(const [name,[x,y]] of Object.entries(nodes))s+=`<circle cx="${x}" cy="${y}" r="10" fill="${a}"/><text x="${x+18}" y="${y+8}" fill="#e7e5e4" font-family="Georgia" font-size="25">${name}</text>`;
  s+=`<text class="og-hide" x="820" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="30">One omitted update</text><text class="og-hide" x="820" y="157" text-anchor="middle" fill="${b}" font-family="monospace" font-size="24">C E B C B A [E] B E</text><text class="og-hide" x="820" y="223" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="28">a strictly closer final law</text><text class="og-hide" x="820" y="273" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="18">3 colours · activity 30 · exact arithmetic</text><text class="og-hide" x="820" y="326" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="17">FINITE HORIZON · UNREFEREED CANDIDATE</text>`;
  return s;
};

/* Schematic chain lift, not a drawing of the enormous witness graph. */
art['linear-nonbacktracking-jordan-growth'] = (a,b) => {
  let s='<text class="og-hide" x="70" y="65" fill="#e7e5e4" font-family="monospace" font-size="18">COUNTING NON-BACKTRACKING MATRICES</text>';
  for(let i=0;i<7;i++){
    const x=95+i*65;
    if(i<6)s+=`<path d="M ${x+13} 185 H ${x+51} l -8 -6 m 8 6 l -8 6" fill="none" stroke="${a}" stroke-width="3"/>`;
    s+=`<circle cx="${x}" cy="185" r="12" fill="${a}"/>`;
  }
  s+='<text class="og-hide" x="285" y="245" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="23">a growing Jordan chain</text>';
  s+=`<text class="og-hide" x="875" y="193" text-anchor="middle" fill="${b}" font-family="Georgia" font-size="66">f(n) = Θ(n)</text>`;
  s+='<text class="og-hide" x="875" y="248" text-anchor="middle" fill="#e7e5e4" font-family="monospace" font-size="17">fixed maximum degree is possible</text>';
  s+='<text class="og-hide" x="600" y="344" text-anchor="middle" fill="#b9c8c5" font-family="monospace" font-size="17">PENCIL → INTEGER ENCODING → SIMPLE GRAPH · UNREFEREED CANDIDATE</text>';
  return s;
};

/* Exact RBM(3,1) radius: the two parity supports on labelled three-cubes. */
art['rbm31-exact-kl-radius'] = (a,b) => {
  let s='';
  for (const [ox,parity,col] of [[120,0,a],[850,1,b]]) {
    const pt=x=>[ox+110*((x>>0)&1)+62*((x>>2)&1),250-110*((x>>1)&1)-58*((x>>2)&1)];
    for(let x=0;x<8;x++)for(const bit of [1,2,4])if(!(x&bit)){
      const [x1,y1]=pt(x),[x2,y2]=pt(x^bit);
      s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a8b8b6" opacity=".4" stroke-width="2"/>`;
    }
    for(let x=0;x<8;x++){
      const [px,py]=pt(x),on=x.toString(2).replace(/0/g,'').length%2===parity;
      s+=`<circle cx="${px}" cy="${py}" r="${on?12:6}" fill="${on?col:'#63716f'}"/><text x="${px}" y="${py+29}" text-anchor="middle" fill="#e7e5e4" font-family="monospace" font-size="15">${x.toString(2).padStart(3,'0')}</text>`;
    }
    s+=`<text x="${ox+86}" y="335" text-anchor="middle" fill="${col}" font-family="Georgia" font-size="24">${parity?'odd':'even'} parity</text>`;
  }
  s+='<text x="600" y="155" text-anchor="middle" font-family="Georgia" font-size="52" fill="#faf7f2">0.831 bits</text><text x="600" y="197" text-anchor="middle" font-family="system-ui" font-size="18" fill="#b9c8c5">rounded exact worst-case radius</text><text x="600" y="254" text-anchor="middle" font-family="system-ui" font-size="20" fill="#2dd4bf">16,600 exact cover pieces</text><text x="600" y="293" text-anchor="middle" font-family="system-ui" font-size="16" fill="#b9c8c5">three bits · two products · candidate</text>';
  return s;
};

/* Recht–Ré: matrix heat grid + spectral curve */
art['exact-low-length-recht-re-inequalities'] = (a, b) => {
  const r = rng(hash('recht'));
  let s = '';
  const n = 14, cell = 24, ox = 120, oy = 60;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = r();
    if (v < 0.82) s += `<rect x="${ox + j * cell}" y="${oy + i * cell}" width="${cell - 3}" height="${cell - 3}" rx="3" fill="${v < 0.16 ? b : a}" opacity="${(0.06 + v * 0.35).toFixed(2)}"/>`;
  }
  let p = `M 560 ${H - 70}`;
  for (let x = 0; x <= 560; x += 8) {
    const t = x / 560;
    const y = (H - 70) - 240 * Math.exp(-((t - 0.55) ** 2) / 0.035) - 60 * Math.exp(-((t - 0.85) ** 2) / 0.01) - t * 10;
    p += ` L ${560 + x} ${y.toFixed(1)}`;
  }
  s += `<path d="${p}" fill="none" stroke="${a}" stroke-width="3" opacity="0.9"/>`;
  s += `<line x1="560" y1="${H - 70}" x2="1140" y2="${H - 70}" stroke="#8a938f" stroke-width="1" opacity="0.5"/>`;
  s += `<circle cx="868" cy="66" r="7" fill="${b}"/><text x="884" y="72" font-family="Georgia" font-size="22" fill="#e7e5e4" opacity="0.85">−285/2</text>`;
  return s;
};

/* z(20)=6: Paley(17) circulant graph */
art['z20-equals-6'] = (a, b) => {
  const N = 17, cx = 600, cy = 200, R = 150;
  const QR = [1, 2, 4, 8, 9, 13, 15, 16];
  const pt = k => [cx + R * Math.cos(2 * Math.PI * k / N - Math.PI / 2), cy + R * Math.sin(2 * Math.PI * k / N - Math.PI / 2)];
  let s = '';
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    if (QR.includes((j - i) % N) || QR.includes((N - (j - i)) % N)) {
      const [x1, y1] = pt(i), [x2, y2] = pt(j);
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${a}" stroke-width="1" opacity="0.34"/>`;
    }
  }
  for (let i = 0; i < N; i++) { const [x, y] = pt(i);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${i % 3 === 0 ? b : '#e7e5e4'}"/>`; }
  s += `<text x="920" y="215" font-family="Georgia" font-size="88" fill="${a}" opacity="0.9">6</text>`;
  return s;
};

/* VR2(K4)=20: ring of 20 with two disjoint K4s */
art['vr2-k4-equals-20'] = (a, b) => {
  const N = 20, cx = 600, cy = 200, R = 155;
  const pt = k => [cx + R * Math.cos(2 * Math.PI * k / N - Math.PI / 2), cy + R * Math.sin(2 * Math.PI * k / N - Math.PI / 2)];
  const r = rng(hash('vr2'));
  let s = '';
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (r() < 0.35) {
    const [x1, y1] = pt(i), [x2, y2] = pt(j);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#8a938f" stroke-width="0.8" opacity="0.28"/>`;
  }
  const K1 = [0, 3, 6, 9], K2 = [10, 13, 16, 18];
  for (const [K, col] of [[K1, a], [K2, b]]) {
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
      const [x1, y1] = pt(K[i]), [x2, y2] = pt(K[j]);
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="3" opacity="0.95"/>`;
    }
    for (const k of K) { const [x, y] = pt(k); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${col}"/>`; }
  }
  for (let i = 0; i < N; i++) if (![...K1, ...K2].includes(i)) { const [x, y] = pt(i);
    s += `<circle cx="${pt(i)[0].toFixed(1)}" cy="${pt(i)[1].toFixed(1)}" r="5" fill="#e7e5e4" opacity="0.8"/>`; }
  return s;
};

/* degree-difference: Sylvester bands + resultant curves */
art['degree-difference-affine-slices'] = (a, b) => {
  let s = '';
  for (let k = 0; k < 9; k++) {
    const off = 90 + k * 34;
    s += `<rect x="${140 + k * 26}" y="${off - 30}" width="220" height="18" rx="4" fill="${k % 2 ? a : '#e7e5e4'}" opacity="${k % 2 ? 0.5 : 0.15}" transform="rotate(-14 ${140 + k * 26} ${off})"/>`;
  }
  const f = (x, c1, c2) => 200 + c1 * Math.sin(x / 95) * 90 + c2 * Math.sin(x / 41 + 1.2) * 40;
  for (const [c1, c2, col, w] of [[1, 0.5, a, 3], [0.7, -0.9, b, 3]]) {
    let p = `M 540 ${f(0, c1, c2).toFixed(1)}`;
    for (let x = 0; x <= 600; x += 10) p += ` L ${540 + x} ${f(x, c1, c2).toFixed(1)}`;
    s += `<path d="${p}" fill="none" stroke="${col}" stroke-width="${w}" opacity="0.9"/>`;
  }
  for (let x = 0; x <= 600; x += 10) {
    const y1 = 200 + Math.sin(x / 95) * 90 + 0.5 * Math.sin(x / 41 + 1.2) * 40;
    const y2 = 200 + 0.7 * Math.sin(x / 95) * 90 - 0.9 * Math.sin(x / 41 + 1.2) * 40;
    if (Math.abs(y1 - y2) < 6) s += `<circle cx="${540 + x}" cy="${((y1 + y2) / 2).toFixed(1)}" r="9" fill="none" stroke="#e7e5e4" stroke-width="2" opacity="0.9"/>`;
  }
  return s;
};

/* exotic spheres: true sphere + impostor */
art['exotic-affine-three-spheres'] = (a, b) => {
  let s = '';
  for (let k = 0; k < 7; k++) {
    const ry = 26 + k * 18;
    s += `<ellipse cx="480" cy="200" rx="150" ry="${ry}" fill="none" stroke="${a}" stroke-width="1.6" opacity="${(0.85 - k * 0.09).toFixed(2)}"/>`;
  }
  s += `<circle cx="480" cy="200" r="150" fill="none" stroke="${a}" stroke-width="2.2" opacity="0.9"/>`;
  for (let k = 0; k < 7; k++) {
    const ry = 26 + k * 18;
    const wob = 14 * Math.sin(k * 1.7);
    s += `<ellipse cx="820" cy="200" rx="${150 + wob}" ry="${ry}" fill="none" stroke="${b}" stroke-width="1.6" opacity="${(0.8 - k * 0.08).toFixed(2)}" transform="rotate(${(k * 5 - 12).toFixed(0)} 820 200)"/>`;
  }
  s += `<circle cx="820" cy="200" r="152" fill="none" stroke="${b}" stroke-width="2.2" opacity="0.85" stroke-dasharray="10 6"/>`;
  s += `<text x="452" y="374" font-family="Georgia" font-size="20" fill="#e7e5e4" opacity="0.6">SL₂</text><text x="782" y="374" font-family="Georgia" font-size="20" fill="#e7e5e4" opacity="0.6">exotic</text>`;
  return s;
};

/* erdos 848: residue grid mod 25 */
art['erdos-848-all-n'] = (a, b) => {
  let s = '';
  const cols = 25, rows = 8, cell = 34, ox = 140, oy = 54;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const nval = i * cols + j + 1, res = nval % 25;
    const hot = res === 7 || res === 18;
    s += `<rect x="${ox + j * cell}" y="${oy + i * cell}" width="${cell - 4}" height="${cell - 4}" rx="4" fill="${hot ? (res === 7 ? a : b) : '#e7e5e4'}" opacity="${hot ? 0.95 : 0.08}"/>`;
  }
  return s;
};

/* reducible incidence: rational normal curve + tangent developable */
art['reducible-incidence-divisors'] = (a, b) => {
  const P = t => [180 + 840 * t, 330 - 620 * t + 640 * t * t - 60 * Math.sin(3 * t)];
  let s = '', p = '';
  for (let i = 0; i <= 60; i++) { const [x, y] = P(i / 60); p += `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)} `; }
  for (let i = 2; i <= 58; i += 3) {
    const t = i / 60, [x, y] = P(t), [x2, y2] = P(t + 0.016);
    const dx = x2 - x, dy = y2 - y, m = Math.hypot(dx, dy);
    s += `<line x1="${(x - dx / m * 190).toFixed(1)}" y1="${(y - dy / m * 190).toFixed(1)}" x2="${(x + dx / m * 190).toFixed(1)}" y2="${(y + dy / m * 190).toFixed(1)}" stroke="${b}" stroke-width="1.1" opacity="0.4"/>`;
  }
  s += `<path d="${p}" fill="none" stroke="${a}" stroke-width="3.4" opacity="0.95"/>`;
  return s;
};

/* Stocks are not flows: two observed tenure stocks, many admissible paths */
art['stocks-are-not-flows'] = (a, b) => {
  let s = '';
  const house = (x, y, col, opacity = 1) =>
    `<path d="M ${x} ${y + 18} L ${x + 22} ${y} L ${x + 44} ${y + 18} V ${y + 52} H ${x} Z" fill="${col}" opacity="${opacity}"/>`;
  const left = [
    ['owner', 8, a],
    ['rent', 3, b]
  ];
  const right = [
    ['owner', 6, a],
    ['rent', 5, b]
  ];
  for (const [side, groups] of [['left', left], ['right', right]]) {
    const ox = side === 'left' ? 105 : 835;
    let k = 0;
    for (const [, n, col] of groups) for (let i = 0; i < n; i++, k++) {
      const x = ox + (k % 4) * 64;
      const y = 64 + Math.floor(k / 4) * 78;
      s += house(x, y, col, 0.88);
    }
  }
  s += `<path d="M 390 135 C 500 50, 700 50, 810 135" fill="none" stroke="${a}" stroke-width="3" stroke-dasharray="10 10" opacity="0.65"/>`;
  s += `<path d="M 390 270 C 510 350, 690 350, 810 270" fill="none" stroke="${b}" stroke-width="3" stroke-dasharray="10 10" opacity="0.65"/>`;
  s += `<path d="M 390 205 C 515 125, 685 285, 810 205" fill="none" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="5 10" opacity="0.35"/>`;
  s += `<circle cx="600" cy="200" r="78" fill="#151a1e" stroke="#e7e5e4" stroke-width="2" opacity="0.95"/>`;
  s += `<text x="600" y="226" text-anchor="middle" font-family="Georgia" font-size="82" fill="#e7e5e4" opacity="0.92">≠</text>`;
  return s;
};

/* Affine diversification fibres: many compatible histories with sharp bounds. */
art['affine-diversification-fibres'] = (a, b) => {
  let s = '';
  const x0 = 120, x1 = 1040, y0 = 330;
  const pathFor = (offset, amplitude, colour, width, opacity, dash = '') => {
    let p = `M ${x0} ${y0 - offset}`;
    for (let x = 0; x <= x1 - x0; x += 10) {
      const t = x / (x1 - x0);
      const y = y0 - offset - amplitude * (0.24 * Math.sin(t * Math.PI * 2.4) + 0.76 * t);
      p += ` L ${(x0 + x).toFixed(1)} ${y.toFixed(1)}`;
    }
    return `<path d="${p}" fill="none" stroke="${colour}" stroke-width="${width}" opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  };
  for (const [offset, amplitude, opacity] of [[12, 62, 0.22], [26, 88, 0.28], [42, 116, 0.34], [60, 142, 0.4], [78, 166, 0.46]]) {
    s += pathFor(offset, amplitude, '#e7e5e4', 2, opacity);
  }
  s += pathFor(10, 194, a, 4, 0.96);
  s += pathFor(94, 118, b, 4, 0.96);
  s += `<path d="M ${x0} 80 V 350 M ${x0} 350 H ${x1}" stroke="#8a938f" stroke-width="1" opacity="0.5"/>`;
  s += `<path d="M 120 102 C 280 78, 440 126, 600 102 S 900 126, 1040 102" fill="none" stroke="${a}" stroke-width="2" stroke-dasharray="6 8" opacity="0.7"/>`;
  s += `<circle cx="120" cy="320" r="7" fill="${a}"/><circle cx="1040" cy="184" r="7" fill="${b}"/>`;
  s += `<text x="1055" y="190" font-family="Georgia" font-size="22" fill="#e7e5e4" opacity="0.85">sharp bounds</text>`;
  return s;
};

/* Finite-sample affine diversification: a signal band propagated to decisions. */
art['finite-sample-affine-diversification'] = (a, b) => {
  let s = '';
  const x0 = 105, x1 = 835, y0 = 330;
  const upper = [];
  const lower = [];
  const centre = [];
  for (let x = 0; x <= x1 - x0; x += 12) {
    const t = x / (x1 - x0);
    const mid = y0 - 205 * (0.18 * Math.sin(2.2 * Math.PI * t) + 0.82 * t);
    const width = 18 + 74 * t * t;
    upper.push([x0 + x, mid - width]);
    lower.push([x0 + x, mid + width]);
    centre.push([x0 + x, mid]);
  }
  const path = points => points.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const band = `${path(upper)} ${path([...lower].reverse()).replace(/^M/, 'L')} Z`;
  s += `<path d="${band}" fill="${a}" opacity="0.18"/>`;
  s += `<path d="${path(upper)}" fill="none" stroke="${a}" stroke-width="2.2" opacity="0.88"/>`;
  s += `<path d="${path(lower)}" fill="none" stroke="${a}" stroke-width="2.2" opacity="0.88"/>`;
  s += `<path d="${path(centre)}" fill="none" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="8 7" opacity="0.72"/>`;
  s += `<path d="M ${x0} 62 V 350 M ${x0} 350 H ${x1}" stroke="#8a938f" stroke-width="1" opacity="0.5"/>`;

  s += `<rect x="900" y="68" width="240" height="112" rx="18" fill="#151a1e" stroke="${a}" stroke-width="2.5"/>`;
  s += `<text x="1020" y="110" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity=".75">TURNOVER CAP 0.70</text>`;
  s += `<text x="1020" y="151" text-anchor="middle" font-family="Georgia" font-size="29" fill="${a}">CERTIFIED OUT</text>`;

  s += `<rect x="900" y="220" width="240" height="112" rx="18" fill="#151a1e" stroke="${b}" stroke-width="2.5"/>`;
  s += `<text x="1020" y="262" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity=".75">PLUGIN COMPATIBLE</text>`;
  s += `<text x="1020" y="303" text-anchor="middle" font-family="Georgia" font-size="29" fill="${b}">UNRESOLVED</text>`;

  s += `<text x="470" y="55" text-anchor="middle" font-family="Georgia" font-size="24" fill="#e7e5e4" opacity=".9">simultaneous pulled-scale confidence set</text>`;
  s += `<text x="470" y="382" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity=".66">EXACT FIXED STEM · FINITE SAMPLE · CONDITIONAL MODEL</text>`;
  return s;
};

/* TxGraffiti candidate: cubic graph, explicit witnesses, and certificate tree. */
art['txgraffiti-c3-resolution'] = (a, b) => {
  const N = 50, cx = 390, cy = 200, R = 145;
  const pt = k => [cx + R * Math.cos(2 * Math.PI * k / N - Math.PI / 2), cy + R * Math.sin(2 * Math.PI * k / N - Math.PI / 2)];
  const r = rng(hash('txgraffiti-c3-resolution'));
  let s = '';
  for (let i = 0; i < N; i++) for (const d of [1, 7, 19]) {
    const j = (i + d) % N;
    if (i < j) {
      const [x1, y1] = pt(i), [x2, y2] = pt(j);
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#8a938f" stroke-width="0.9" opacity="${(0.16 + r() * 0.16).toFixed(2)}"/>`;
    }
  }
  const witness = [0, 7, 19, 26, 38, 45];
  for (const k of witness) { const [x, y] = pt(k); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${k % 2 ? b : a}"/>`; }
  s += `<path d="M 710 92 H 1080 M 710 200 H 1080 M 710 308 H 1080 M 710 92 L 760 200 L 710 308 M 760 200 H 840" fill="none" stroke="${a}" stroke-width="2" opacity="0.72"/>`;
  for (const [x, y, rr, col] of [[710, 92, 14, a], [710, 200, 14, b], [710, 308, 14, a], [840, 200, 14, b], [1080, 92, 10, '#e7e5e4'], [1080, 200, 10, '#e7e5e4'], [1080, 308, 10, '#e7e5e4']]) s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="${col}" opacity="0.92"/>`;
  s += `<text x="875" y="208" font-family="Georgia" font-size="44" fill="#e7e5e4" opacity="0.9">μ⋆ = 15 &lt; 16 = i</text>`;
  return s;
};

/* Order-48 TxGraffiti successor: the exact released graph in its search
   coordinates, with the explicit matching and independent-dominating witness
   distinguished. The right panel states the bounded order improvement rather
   than suggesting a global-minimality result. */
art['txgraffiti-order48-successor'] = (a, b) => {
  const edges = [[0,1],[0,31],[0,40],[1,32],[1,39],[2,3],[2,25],[2,46],[3,36],[3,44],[4,5],[4,38],[4,42],[5,6],[5,43],[6,7],[6,42],[7,35],[7,38],[8,9],[8,13],[8,32],[9,35],[9,38],[10,11],[10,43],[10,47],[11,34],[11,37],[12,13],[12,32],[12,35],[13,39],[14,15],[14,44],[14,46],[15,33],[15,37],[16,17],[16,40],[16,41],[17,31],[17,36],[18,19],[18,41],[18,45],[19,40],[19,44],[20,21],[20,31],[20,39],[21,34],[21,47],[22,23],[22,36],[22,41],[23,30],[23,45],[24,25],[24,30],[24,33],[25,45],[26,27],[26,37],[26,46],[27,30],[27,34],[28,29],[28,42],[28,43],[29,33],[29,47]];
  const matching = new Set(Array.from({ length: 15 }, (_, k) => `${2 * k}-${2 * k + 1}`));
  const independent = new Set([0,5,8,11,19,21,27,28,33,35,36,38,39,41,45,46]);
  const cx = 250, cy = 200;
  const point = vertex => {
    const outer = vertex < 30;
    const index = outer ? vertex : vertex - 30;
    const count = outer ? 30 : 18;
    const radius = outer ? 148 : 88;
    const angle = -Math.PI / 2 + 2 * Math.PI * index / count;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  };
  let s = '';
  for (const [u, v] of edges) {
    const [x1, y1] = point(u), [x2, y2] = point(v);
    const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
    const isMatching = matching.has(key);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMatching ? a : '#8a938f'}" stroke-width="${isMatching ? 4 : 1.15}" opacity="${isMatching ? 0.94 : 0.38}"/>`;
  }
  for (let vertex = 0; vertex < 48; vertex++) {
    const [x, y] = point(vertex);
    const isIndependent = independent.has(vertex);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isIndependent ? 7 : 4.6}" fill="${isIndependent ? b : '#151a1e'}" stroke="${isIndependent ? '#f8d4e8' : '#e7e5e4'}" stroke-width="${isIndependent ? 2 : 1.2}" opacity=".96"/>`;
  }
  s += `<text x="250" y="390" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4" opacity=".66">EXACT 48-VERTEX GRAPH · 72 EDGES · CUBIC</text>`;
  s += `<path d="M 420 200 H 485" stroke="#8a938f" stroke-width="2" stroke-dasharray="8 8" opacity=".68"/>`;
  s += `<path d="M 473 190 L 493 200 L 473 210" fill="none" stroke="#8a938f" stroke-width="2"/>`;
  s += `<rect x="515" y="18" width="445" height="364" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".94"/>`;
  s += `<text x="737" y="55" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" fill="#e7e5e4" opacity=".72">CANDIDATE-ORDER UPPER BOUND</text>`;
  s += `<text x="737" y="128" text-anchor="middle" font-family="Georgia" font-size="68" fill="${a}">50 → 48</text>`;
  s += `<text x="737" y="312" text-anchor="middle" font-family="Georgia" font-size="40" fill="${b}">μ⋆ = 15 &lt; 16 = i</text>`;
  s += `<text x="737" y="352" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4" opacity=".68">GLOBAL MINIMALITY REMAINS OPEN</text>`;
  return s;
};

/* Bilateral deficiency: residual literal rails crossing into a cubic graph. */
art['bilateral-deficiency-regular-dim'] = (a, b) => {
  let s = '';

  /* Indexed clauses and paired literal rails.  A few muted marks suggest the
     clauses removed by a partial assignment without asserting a truth table. */
  const clauseYs = [55, 125, 195, 265, 335];
  const marks = [[a, '#e7e5e4', '#e7e5e4'], ['#e7e5e4', b, '#e7e5e4'],
    ['#e7e5e4', '#e7e5e4', b], [a, '#e7e5e4', '#e7e5e4'], ['#e7e5e4', b, a]];
  for (let i = 0; i < clauseYs.length; i++) {
    const y = clauseYs[i];
    s += `<rect x="50" y="${y - 23}" width="178" height="46" rx="23" fill="#151a1e" stroke="#e7e5e4" stroke-width="1.5" opacity="${i === 2 ? '0.34' : '0.78'}"/>`;
    for (let j = 0; j < 3; j++) {
      const x = 83 + j * 55;
      s += `<circle cx="${x}" cy="${y}" r="7" fill="#151a1e" stroke="${marks[i][j]}" stroke-width="2" opacity="${i === 2 ? '0.38' : '0.96'}"/>`;
      const rail = (i + j * 2) % 6;
      const targetX = (i + j) % 2 ? 395 : 325;
      const targetY = 45 + rail * 61;
      s += `<path d="M ${x + 8} ${y} C 245 ${y}, 270 ${targetY}, ${targetX - 10} ${targetY}" fill="none" stroke="#e7e5e4" stroke-width="0.9" opacity="${i === 2 ? '0.08' : '0.24'}"/>`;
    }
  }
  for (let i = 0; i < 6; i++) {
    const y = 45 + i * 61;
    s += `<circle cx="325" cy="${y}" r="11" fill="#151a1e" stroke="${a}" stroke-width="2.2" opacity="0.94"/>`;
    s += `<circle cx="395" cy="${y}" r="11" fill="#151a1e" stroke="${b}" stroke-width="2.2" opacity="0.94"/>`;
    s += `<line x1="337" y1="${y}" x2="383" y2="${y}" stroke="#e7e5e4" stroke-width="1" stroke-dasharray="4 5" opacity="0.38"/>`;
  }

  /* The centre is a size-preserving correspondence: two ordered banks joined
     by balanced curves, intentionally neither a one-way arrow nor a proof tree. */
  const leftY = [66, 112, 158, 242, 288, 334];
  const rightY = [82, 128, 174, 226, 272, 318];
  for (let i = 0; i < leftY.length; i++) {
    s += `<circle cx="505" cy="${leftY[i]}" r="5.5" fill="${i < 3 ? a : '#e7e5e4'}" opacity="${i < 3 ? '0.88' : '0.48'}"/>`;
    s += `<circle cx="670" cy="${rightY[i]}" r="5.5" fill="${i > 2 ? b : '#e7e5e4'}" opacity="${i > 2 ? '0.88' : '0.48'}"/>`;
    for (let j = 0; j < rightY.length; j++) if ((i + j) % 2 === 0) {
      const colour = i < 3 ? a : b;
      s += `<path d="M 511 ${leftY[i]} C 565 ${leftY[i]}, 610 ${rightY[j]}, 664 ${rightY[j]}" fill="none" stroke="${colour}" stroke-width="1.15" opacity="0.30"/>`;
    }
  }
  s += `<path d="M 545 200 C 575 154, 600 154, 630 200 C 600 246, 575 246, 545 200 Z" fill="#151a1e" stroke="#e7e5e4" stroke-width="1.5" opacity="0.82"/>`;
  s += `<circle cx="587.5" cy="200" r="7" fill="${a}" opacity="0.9"/><circle cx="587.5" cy="200" r="15" fill="none" stroke="${b}" stroke-width="1.5" opacity="0.65"/>`;

  /* A generalized Petersen graph gives an exact cubic visual scaffold.  Three separated
     spokes are highlighted as matching edges; the artwork is illustrative,
     not an encoding of the released 50-vertex object. */
  const cx = 925, cy = 200, outerR = 158, innerR = 82, n = 10;
  const outer = k => [cx + outerR * Math.cos(2 * Math.PI * k / n - Math.PI / 2), cy + outerR * Math.sin(2 * Math.PI * k / n - Math.PI / 2)];
  const inner = k => [cx + innerR * Math.cos(2 * Math.PI * k / n - Math.PI / 2), cy + innerR * Math.sin(2 * Math.PI * k / n - Math.PI / 2)];
  const line = (p, q, colour = '#e7e5e4', width = 1.5, opacity = 0.56) =>
    `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${colour}" stroke-width="${width}" opacity="${opacity}"/>`;
  for (let i = 0; i < n; i++) {
    s += line(outer(i), outer((i + 1) % n));
    s += line(inner(i), inner((i + 2) % n));
    const highlighted = [0, 3, 6].includes(i);
    s += line(outer(i), inner(i), highlighted ? a : '#e7e5e4', highlighted ? 5 : 1.2, highlighted ? 0.98 : 0.42);
  }
  for (let i = 0; i < n; i++) {
    for (const [p, isOuter] of [[outer(i), true], [inner(i), false]]) {
      const matched = [0, 3, 6].includes(i);
      s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${isOuter ? 7 : 6}" fill="${matched ? b : '#151a1e'}" stroke="${matched ? '#f8d4e8' : '#e7e5e4'}" stroke-width="1.8" opacity="0.96"/>`;
    }
  }
  for (let k = 0; k < 3; k++) {
    const x = 1110 + k * 34, y = 90 + k * 108;
    s += `<path d="M ${x} ${y} l 24 -14 l 22 16 l -5 28 l -28 5 l -19 -18 Z" fill="none" stroke="${k % 2 ? b : a}" stroke-width="1" stroke-dasharray="3 5" opacity="${0.22 - k * 0.04}"/>`;
  }
  return s;
};

/* Fixed-seed cyclicity: Krylov frame meeting quartic and quintic rank loci. */
art['cyclicity-loci-exponential-periods'] = (a, b) => {
  let s = '';
  const ox = 115, oy = 70, cw = 58, ch = 48;
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 5; row++) {
      const active = row <= col + 1;
      s += `<rect x="${ox + col * cw}" y="${oy + row * ch}" width="42" height="32" rx="6" fill="${active ? a : '#e7e5e4'}" opacity="${active ? (0.34 + col * 0.12).toFixed(2) : '0.07'}"/>`;
    }
    s += `<text x="${ox + col * cw + 21}" y="340" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4" opacity="0.72">∇${col ? `<tspan baseline-shift="super" font-size="13">${col}</tspan>` : ''}</text>`;
  }
  s += `<path d="M 455 340 V 55 M 455 340 H 1125" stroke="#8a938f" stroke-width="1" opacity="0.48"/>`;
  s += `<path d="M 455 235 C 575 235, 610 82, 735 132 S 885 310, 1035 210" fill="none" stroke="${a}" stroke-width="4" opacity="0.9"/>`;
  s += `<path d="M 455 305 C 595 255, 700 350, 810 245 S 1010 90, 1125 145" fill="none" stroke="${b}" stroke-width="4" opacity="0.88"/>`;
  for (const [x, y, col] of [[455, 235, a], [690, 122, a], [810, 245, b], [1035, 210, a]]) {
    s += `<circle cx="${x}" cy="${y}" r="8" fill="${col}" stroke="#151a1e" stroke-width="3"/>`;
  }
  s += `<rect x="570" y="45" width="390" height="58" rx="12" fill="#151a1e" stroke="${b}" stroke-width="1.5" opacity="0.94"/>`;
  s += `<text x="765" y="82" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4">det M = 0 · fixed-seed rank drops</text>`;
  s += `<text x="490" y="330" font-family="Georgia" font-size="18" fill="${a}" opacity="0.9">persistent</text>`;
  s += `<text x="1000" y="330" font-family="Georgia" font-size="18" fill="${b}" opacity="0.9">pointwise</text>`;
  return s;
};

/* Root-span cyclicity: inverse branches, trace removal, and block fusion. */
art['cyclicity-root-span-low-rank'] = (a, b) => {
  let s = '';

  /* Inverse branches emanate from one target value. Their pale barycentre is
     removed before the coloured trace-free directions are counted. */
  const source = [155, 200];
  const branchEnds = [[360, 58], [390, 116], [405, 178], [405, 238], [390, 296], [360, 350]];
  for (let i = 0; i < branchEnds.length; i++) {
    const [x, y] = branchEnds[i];
    const col = i % 2 ? b : a;
    s += `<path d="M ${source[0]} ${source[1]} C 245 ${source[1]}, 275 ${y}, ${x} ${y}" fill="none" stroke="${col}" stroke-width="4" opacity="${(0.58 + i * 0.055).toFixed(2)}"/>`;
    s += `<circle cx="${x}" cy="${y}" r="9" fill="${col}" stroke="#151a1e" stroke-width="3"/>`;
  }
  s += `<circle cx="${source[0]}" cy="${source[1]}" r="22" fill="#151a1e" stroke="#e7e5e4" stroke-width="2"/>`;
  s += `<text x="${source[0]}" y="${source[1] + 7}" text-anchor="middle" font-family="Georgia" font-size="23" fill="#e7e5e4">z</text>`;
  s += `<line x1="315" y1="52" x2="315" y2="350" stroke="#e7e5e4" stroke-width="1.5" stroke-dasharray="8 9" opacity="0.24"/>`;
  s += `<text x="245" y="385" text-anchor="middle" font-family="Georgia" font-size="19" fill="#e7e5e4" opacity="0.72">inverse roots − common trace</text>`;

  /* The central equality is the load-bearing statement, explicitly marked as
     conditional rather than presented as an unconditional fact. */
  s += `<rect x="470" y="96" width="300" height="208" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity="0.96"/>`;
  s += `<text x="620" y="158" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4">fixed-seed rank</text>`;
  s += `<text x="620" y="222" text-anchor="middle" font-family="Georgia" font-size="47" fill="${a}">q = dim W</text>`;
  s += `<text x="620" y="266" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="${b}" opacity="0.94">under the imported bridge</text>`;
  s += `<path d="M 426 200 H 458 M 782 200 H 814" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 8" opacity="0.52"/>`;

  /* Three outer blocks collapse onto one span. This is the unresolved
     compositional phenomenon rather than a claimed complete atlas. */
  const blockY = [82, 200, 318];
  for (let i = 0; i < blockY.length; i++) {
    const y = blockY[i];
    s += `<rect x="835" y="${y - 35}" width="128" height="70" rx="14" fill="${i === 1 ? b : a}" opacity="${i === 1 ? '0.80' : '0.54'}"/>`;
    s += `<text x="899" y="${y + 8}" text-anchor="middle" font-family="Georgia" font-size="27" fill="#151a1e">block ${i + 1}</text>`;
    s += `<path d="M 963 ${y} C 1005 ${y}, 1014 200, 1052 200" fill="none" stroke="${i === 1 ? b : a}" stroke-width="4" opacity="0.88"/>`;
  }
  s += `<circle cx="1078" cy="200" r="32" fill="#151a1e" stroke="${b}" stroke-width="4"/>`;
  s += `<text x="1078" y="209" text-anchor="middle" font-family="Georgia" font-size="30" fill="#e7e5e4">W</text>`;
  s += `<text x="985" y="382" text-anchor="middle" font-family="Georgia" font-size="19" fill="#e7e5e4" opacity="0.74">composition can fuse spans</text>`;
  return s;
};

/* Combined cyclicity and moment release: primitive-amplitude support passes
   through Fourier channels to endpoint-factor and Laurent-local tests. */
art['cyclicity-support-fusion-atlas'] = (a, b) => {
  let s = '';

  /* The degree-twelve rank-four amplitude from the combined manuscript. */
  const cx = 190, cy = 192, radius = 126;
  const active = new Set([1, 4, 7, 10]);
  for (let k = 0; k < 12; k++) {
    const angle = -Math.PI / 2 + 2 * Math.PI * k / 12;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    const on = active.has(k);
    if (on) s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${k === 7 ? b : a}" stroke-width="3" opacity=".76"/>`;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${on ? 12 : 5}" fill="${on ? (k === 7 ? b : a) : '#e7e5e4'}" opacity="${on ? '.96' : '.24'}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="31" fill="#151a1e" stroke="#e7e5e4" stroke-width="2" opacity=".96"/>`;
  s += `<text x="${cx}" y="${cy + 9}" text-anchor="middle" font-family="Georgia" font-size="29" fill="#e7e5e4">Σ</text>`;
  s += `<text x="${cx}" y="372" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" fill="${a}">Σ(P;G) = {1, 4, 7, 10}</text>`;

  /* A Fourier submatrix separates amplitude and zero-cycle channels. */
  s += `<path d="M 337 192 H 430" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 7" opacity=".52"/>`;
  s += `<path d="M 418 182 L 438 192 L 418 202" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".72"/>`;
  const mx = 475, my = 72, cell = 52;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      const phase = (row * col) % 3;
      const colour = phase === 0 ? a : phase === 1 ? b : '#e7e5e4';
      s += `<rect x="${mx + col * cell}" y="${my + row * cell}" width="38" height="38" rx="8" fill="${colour}" opacity="${phase === 2 ? '.20' : '.70'}"/>`;
    }
  }
  s += `<path d="M 455 55 V 345 M 690 55 V 345" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".40"/>`;
  s += `<text x="573" y="372" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4" opacity=".82">amplitude Fourier support</text>`;

  /* Endpoint-factor bars and a Laurent local-inverse channel. */
  s += `<path d="M 710 192 H 790" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 7" opacity=".52"/>`;
  s += `<path d="M 778 182 L 798 192 L 778 202" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".72"/>`;
  const heights = [58, 116, 82, 142, 70];
  for (let i = 0; i < heights.length; i++) {
    const x = 808 + 35 * i;
    const h = heights[i];
    s += `<rect x="${x}" y="${325 - h}" width="22" height="${h}" rx="7" fill="${i === 1 || i === 3 ? b : a}" opacity="${i === 1 || i === 3 ? '.92' : '.48'}"/>`;
  }
  s += `<path d="M 800 326 H 985" stroke="#e7e5e4" stroke-width="2" opacity=".42"/>`;
  s += `<text x="895" y="366" text-anchor="middle" font-family="Georgia" font-size="18" fill="${b}">endpoint factors</text>`;

  const lx = 1080, ly = 190;
  for (let r = 28; r <= 92; r += 16) {
    s += `<circle cx="${lx}" cy="${ly}" r="${r}" fill="none" stroke="${r % 32 === 12 ? b : a}" stroke-width="3" stroke-dasharray="${r % 32 === 12 ? '8 7' : '3 8'}" opacity="${(0.94 - r / 180).toFixed(2)}"/>`;
  }
  s += `<circle cx="${lx}" cy="${ly}" r="12" fill="${b}" opacity=".96"/>`;
  s += `<text x="${lx}" y="${ly + 7}" text-anchor="middle" font-family="Georgia" font-size="22" fill="#151a1e">φ</text>`;
  s += `<text x="${lx}" y="320" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" fill="#e7e5e4">[τ^(mk−1)]</text>`;
  s += `<text x="${lx}" y="366" text-anchor="middle" font-family="Georgia" font-size="18" fill="${a}">Laurent local channel</text>`;
  return s;
};

/* Amplitude modules: a degree-twelve fused residue orbit sits beside the
   finite ordinary coefficient-Bautin window. The picture keeps the two
   compression mechanisms distinct instead of implying that one proves the
   other. */
art['amplitude-modules-fused-support-bautin-bound'] = (a, b) => {
  let s = '';

  const cx = 205, cy = 194, radius = 128;
  const fused = new Set([1, 4, 7, 10]);
  for (let k = 0; k < 12; k++) {
    const angle = -Math.PI / 2 + 2 * Math.PI * k / 12;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    const active = fused.has(k);
    if (active) {
      s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${k % 2 ? b : a}" stroke-width="4" opacity=".72"/>`;
    }
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${active ? 12 : 5}" fill="${active ? (k % 2 ? b : a) : '#e7e5e4'}" opacity="${active ? '.96' : '.22'}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="34" fill="#151a1e" stroke="#e7e5e4" stroke-width="2"/>`;
  s += `<text x="${cx}" y="${cy + 8}" text-anchor="middle" font-family="Georgia" font-size="26" fill="#e7e5e4">M₀</text>`;
  s += `<text x="${cx}" y="374" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" fill="${a}">fused residues · trace cancels</text>`;

  s += `<path d="M 370 194 H 458" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 7" opacity=".48"/>`;
  s += `<path d="M 446 184 L 466 194 L 446 204" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".72"/>`;
  const modules = [
    ['E₃', 78, a], ['M₀', 138, b], ['M₁', 198, a], ['M₂', 258, b], ['E₄', 318, a]
  ];
  for (const [label, y, colour] of modules) {
    s += `<rect x="485" y="${y - 23}" width="116" height="46" rx="12" fill="${colour}" opacity=".68"/>`;
    s += `<text x="543" y="${y + 8}" text-anchor="middle" font-family="Georgia" font-size="24" fill="#151a1e">${label}</text>`;
  }
  s += `<text x="543" y="374" text-anchor="middle" font-family="Georgia" font-size="19" fill="#e7e5e4" opacity=".82">all ranks 0,…,11</text>`;

  s += `<path d="M 625 194 H 710" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 7" opacity=".48"/>`;
  s += `<path d="M 698 184 L 718 194 L 698 204" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".72"/>`;
  s += `<text x="936" y="70" text-anchor="middle" font-family="Georgia" font-size="27" fill="#e7e5e4">ordinary coefficient ideal</text>`;
  const tiles = ['1', '2', '3', '⋯', 'd−1'];
  for (let i = 0; i < tiles.length; i++) {
    const x = 744 + i * 76;
    s += `<rect x="${x}" y="118" width="58" height="58" rx="11" fill="${i % 2 ? b : a}" opacity="${i === 3 ? '.40' : '.82'}"/>`;
    s += `<text x="${x + 29}" y="156" text-anchor="middle" font-family="Georgia" font-size="23" fill="#151a1e">${tiles[i]}</text>`;
  }
  s += `<path d="M 760 245 H 1092" stroke="${b}" stroke-width="5" opacity=".88"/>`;
  s += `<path d="M 1076 234 L 1098 245 L 1076 256" fill="none" stroke="${b}" stroke-width="5"/>`;
  s += `<text x="926" y="229" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" fill="#e7e5e4">M_d, M_{d+1}, … recur</text>`;
  s += `<text x="926" y="303" text-anchor="middle" font-family="Georgia" font-size="31" fill="${a}">B = ⟨M₁,…,M_{d−1}⟩</text>`;
  s += `<text x="926" y="374" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" fill="#e7e5e4" opacity=".78">coefficient convention · unrefereed candidate</text>`;
  return s;
};

/* Certified commitment horizons: a protected prefix and a later departure. */
art['certified-commitment-horizons'] = (a, b) => {
  const xs = [110, 275, 440, 605, 770, 935, 1090];
  const y = 245;
  let s = '';
  s += `<path d="M ${xs[0]} ${y} C 170 105, 215 105, ${xs[1]} ${y} S 380 385, ${xs[2]} ${y} S 545 105, ${xs[3]} ${y} S 710 385, ${xs[4]} ${y}" fill="none" stroke="${a}" stroke-width="7" opacity="0.96"/>`;
  s += `<path d="M ${xs[0]} ${y} C 170 105, 215 105, ${xs[1]} ${y} S 380 385, ${xs[2]} ${y}" fill="none" stroke="#e7e5e4" stroke-width="2" opacity="0.8"/>`;
  s += `<path d="M ${xs[2]} ${y} C 540 35, 670 35, ${xs[4]} ${y} S 975 365, ${xs[6]} ${y}" fill="none" stroke="${b}" stroke-width="5" stroke-dasharray="13 9" opacity="0.94"/>`;
  for (let i = 0; i < xs.length; i++) {
    const colour = i <= 2 ? a : (i === 4 || i === 6 ? b : '#e7e5e4');
    s += `<circle cx="${xs[i]}" cy="${y}" r="${i <= 2 ? 13 : 9}" fill="${colour}" opacity="0.95"/>`;
  }
  s += `<path d="M ${xs[0]} 330 V 360 H ${xs[2]} V 330" fill="none" stroke="${a}" stroke-width="3" opacity="0.9"/>`;
  s += `<text x="${(xs[0] + xs[2]) / 2}" y="388" text-anchor="middle" font-family="Georgia" font-size="21" fill="#e7e5e4" opacity="0.82">protected prefix</text>`;
  s += `<text x="745" y="92" text-anchor="middle" font-family="Georgia" font-size="37" fill="#e7e5e4" opacity="0.92">3/2 ≤ ρ ≤ 2</text>`;
  return s;
};

/* Bordered Jacobian: rectangular multiplication matrix, border and kernel. */
art['bordered-jacobian-foundations'] = (a, b) => {
  let s = '';
  const ox = 135, oy = 70, cols = 10, rows = 6, cw = 52, ch = 42;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const band = Math.abs(j - i) <= 2 || Math.abs(j - i - 3) <= 1;
      s += `<rect x="${ox + j * cw}" y="${oy + i * ch}" width="38" height="28" rx="5" fill="${band ? a : '#e7e5e4'}" opacity="${band ? (0.26 + 0.07 * ((i + j) % 4)).toFixed(2) : '0.06'}"/>`;
    }
  }
  const by = oy + rows * ch + 20;
  s += `<rect x="${ox - 18}" y="${by - 12}" width="${cols * cw + 22}" height="50" rx="11" fill="none" stroke="${b}" stroke-width="3" opacity="0.95"/>`;
  for (let j = 0; j < cols; j++) {
    s += `<circle cx="${ox + j * cw + 19}" cy="${by + 13}" r="6" fill="${j < 5 ? b : a}" opacity="0.9"/>`;
  }
  s += `<path d="M 760 95 C 850 95, 850 190, 940 190 S 1030 285, 1110 285" fill="none" stroke="${a}" stroke-width="5" opacity="0.9"/>`;
  s += `<path d="M 760 300 C 850 300, 850 205, 940 205 S 1030 110, 1110 110" fill="none" stroke="${b}" stroke-width="5" opacity="0.9"/>`;
  s += `<circle cx="940" cy="198" r="18" fill="#151a1e" stroke="#e7e5e4" stroke-width="2"/>`;
  s += `<text x="940" y="207" text-anchor="middle" font-family="Georgia" font-size="27" fill="#e7e5e4">κ</text>`;
  s += `<text x="805" y="370" font-family="Georgia" font-size="25" fill="#e7e5e4" opacity="0.88">det[M; v] = ± Res · ⟨v, κ⟩</text>`;
  return s;
};

/* Exact Smith invariants: affine minors, complete-edge characters, and SNF. */
art['exact-smith-invariants-affine-determinant-lines'] = (a, b) => {
  let s = '';

  /* A small banded coefficient matrix with a complementary-minor border. */
  const ox = 70, oy = 68, rows = 6, cols = 7, cw = 43, ch = 40;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const live = Math.abs(j - i) <= 1 || Math.abs(j - i - 2) === 0;
    s += `<rect x="${ox + j * cw}" y="${oy + i * ch}" width="31" height="27" rx="5" fill="${live ? a : '#e7e5e4'}" opacity="${live ? (0.34 + 0.08 * ((i + j) % 3)).toFixed(2) : '0.06'}"/>`;
  }
  s += `<path d="M 54 326 H 384" stroke="${b}" stroke-width="4" opacity="0.9"/>`;
  for (let j = 0; j < cols; j++) s += `<circle cx="${ox + j * cw + 15}" cy="326" r="6" fill="${j % 2 ? a : b}"/>`;

  /* Complete graph of pairwise resultant characters. */
  const cx = 620, cy = 200, R = 142, n = 5;
  const pt = k => [cx + R * Math.cos(2 * Math.PI * k / n - Math.PI / 2), cy + R * Math.sin(2 * Math.PI * k / n - Math.PI / 2)];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const [x1, y1] = pt(i), [x2, y2] = pt(j);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${(i + j) % 2 ? a : b}" stroke-width="2.2" opacity="0.58"/>`;
  }
  for (let i = 0; i < n; i++) {
    const [x, y] = pt(i);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="#151a1e" stroke="${i % 2 ? b : a}" stroke-width="3"/>`;
    s += `<text x="${x.toFixed(1)}" y="${(y + 7).toFixed(1)}" text-anchor="middle" font-family="Georgia" font-size="21" fill="#e7e5e4">d${i + 1}</text>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="34" fill="#151a1e" stroke="#e7e5e4" stroke-width="2" opacity="0.96"/>`;
  s += `<text x="${cx}" y="${cy + 8}" text-anchor="middle" font-family="Georgia" font-size="28" fill="#e7e5e4">Res</text>`;

  /* Smith factors and their local prime decomposition. */
  const bx = 865, bw = 245;
  for (let i = 0; i < 4; i++) {
    const y = 82 + i * 63;
    const w = i === 3 ? bw : 118;
    s += `<rect x="${bx}" y="${y}" width="${w}" height="35" rx="8" fill="${i === 3 ? b : a}" opacity="${i === 3 ? '0.86' : (0.40 + i * 0.10).toFixed(2)}"/>`;
    s += `<text x="${bx + 16}" y="${y + 25}" font-family="ui-monospace,monospace" font-size="19" fill="#151a1e">${i === 3 ? 'g h(e)' : 'g'}</text>`;
  }
  s += `<text x="${bx}" y="348" font-family="Georgia" font-size="25" fill="#e7e5e4" opacity="0.9">SNF = diag(g, ..., g, gh)</text>`;
  s += `<path d="M 392 200 H 432 M 808 200 H 848" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 8" opacity="0.55"/>`;
  return s;
};

/* Hahn--Ewens: two endpoint laws, binomial word layers, and trace transition. */
art['hahn-ewens-mixing-theorem'] = (a, b) => {
  let s = '';

  /* The two endpoint contributions to E|U-V|^ell. */
  s += `<path d="M 72 326 C 92 326, 104 88, 176 78 C 244 68, 272 205, 338 322" fill="none" stroke="${a}" stroke-width="5" opacity="0.94"/>`;
  s += `<path d="M 104 322 C 170 205, 198 70, 266 82 C 342 95, 354 326, 384 326" fill="none" stroke="${b}" stroke-width="4" stroke-dasharray="12 8" opacity="0.9"/>`;
  s += `<line x1="72" y1="326" x2="384" y2="326" stroke="#8a938f" stroke-width="1.5" opacity="0.5"/>`;
  s += `<circle cx="88" cy="310" r="7" fill="${a}"/><circle cx="368" cy="310" r="7" fill="${b}"/>`;
  s += `<text x="92" y="365" font-family="Georgia" font-size="20" fill="${a}" opacity="0.9">+ endpoint</text>`;
  s += `<text x="374" y="365" text-anchor="end" font-family="Georgia" font-size="20" fill="${b}" opacity="0.9">− endpoint</text>`;

  /* Binomially many word modes arranged by square-free degree. */
  const counts = [1, 6, 15, 20, 15, 6, 1];
  const cx = 575, top = 55, gap = 46;
  for (let ell = 0; ell < counts.length; ell++) {
    const shown = Math.min(counts[ell], 9);
    const span = (shown - 1) * 21;
    const y = top + ell * gap;
    s += `<line x1="442" y1="${y}" x2="706" y2="${y}" stroke="#e7e5e4" stroke-width="1" opacity="0.08"/>`;
    for (let j = 0; j < shown; j++) {
      const x = cx - span / 2 + j * 21;
      const opacity = (0.36 + 0.055 * Math.min(counts[ell], 9)).toFixed(2);
      s += `<circle cx="${x}" cy="${y}" r="${ell === 3 ? 7 : 5.5}" fill="${ell % 2 ? b : a}" opacity="${opacity}"/>`;
    }
    if (counts[ell] > shown) s += `<text x="700" y="${y + 6}" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4" opacity="0.7">×${counts[ell]}</text>`;
    s += `<text x="426" y="${y + 6}" text-anchor="end" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity="0.56">ℓ=${ell}</text>`;
  }
  s += `<text x="575" y="382" text-anchor="middle" font-family="Georgia" font-size="22" fill="#e7e5e4" opacity="0.86">dim Wℓ = C(N,ℓ)</text>`;

  /* The trace observable drops across its N/log N scale. */
  const left = 790, right = 1132, base = 326, ceiling = 68, threshold = 965;
  s += `<line x1="${left}" y1="${base}" x2="${right}" y2="${base}" stroke="#8a938f" stroke-width="1.5" opacity="0.55"/>`;
  s += `<line x1="${left}" y1="${ceiling}" x2="${left}" y2="${base}" stroke="#8a938f" stroke-width="1.5" opacity="0.55"/>`;
  let trace = `M ${left} 88`;
  for (let k = 0; k <= 68; k++) {
    const x = left + k * 5;
    const z = (x - threshold) / 22;
    const y = 88 + 220 / (1 + Math.exp(-z));
    trace += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  s += `<path d="${trace}" fill="none" stroke="${a}" stroke-width="6" opacity="0.96"/>`;
  s += `<line x1="${threshold}" y1="${ceiling}" x2="${threshold}" y2="${base}" stroke="${b}" stroke-width="3" stroke-dasharray="10 8" opacity="0.92"/>`;
  s += `<circle cx="${threshold}" cy="198" r="10" fill="${b}" stroke="#151a1e" stroke-width="3"/>`;
  s += `<text x="${threshold}" y="48" text-anchor="middle" font-family="Georgia" font-size="22" fill="${b}">[log 2/(2δ)] N/log N</text>`;
  s += `<text x="${left + 8}" y="355" font-family="Georgia" font-size="18" fill="#e7e5e4" opacity="0.7">stationary-average trace</text>`;

  s += `<path d="M 398 200 H 422 M 724 200 H 768" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 8" opacity="0.5"/>`;
  return s;
};

/* Polydegree certificates: transverse coefficient curves and their Jacobian. */
art['smooth-point-certificates-polydegree-containments'] = (a, b) => {
  let s = '';

  /* Two coefficient zero loci cross transversely at one certified point. */
  s += `<path d="M 70 306 C 160 82, 302 70, 450 314" fill="none" stroke="${a}" stroke-width="5" opacity="0.94"/>`;
  s += `<path d="M 84 112 C 210 334, 346 336, 456 96" fill="none" stroke="${b}" stroke-width="5" opacity="0.9"/>`;
  s += `<circle cx="267" cy="205" r="16" fill="#151a1e" stroke="#e7e5e4" stroke-width="4"/>`;
  s += `<circle cx="267" cy="205" r="6" fill="${a}"/>`;
  s += `<line x1="267" y1="205" x2="343" y2="145" stroke="${a}" stroke-width="3" opacity="0.82"/>`;
  s += `<line x1="267" y1="205" x2="339" y2="278" stroke="${b}" stroke-width="3" opacity="0.82"/>`;
  s += `<text x="76" y="365" font-family="Georgia" font-size="21" fill="#e7e5e4" opacity="0.82">smooth intersection</text>`;

  /* The next coefficient hypersurface stays away from the good point. */
  s += `<path d="M 62 58 C 188 138, 346 24, 472 104" fill="none" stroke="#e7e5e4" stroke-width="2.5" stroke-dasharray="11 9" opacity="0.42"/>`;
  s += `<text x="336" y="54" font-family="ui-monospace,monospace" font-size="17" fill="#e7e5e4" opacity="0.7">G₍d+2₎ ≠ 0</text>`;

  /* Local derivative matrix and determinant-to-Jacobian identity. */
  const ox = 560, oy = 84, cell = 58;
  s += `<path d="M ${ox - 22} ${oy - 18} H ${ox - 34} V ${oy + 3 * cell + 12} H ${ox - 22} M ${ox + 3 * cell + 22} ${oy - 18} H ${ox + 3 * cell + 34} V ${oy + 3 * cell + 12} H ${ox + 3 * cell + 22}" fill="none" stroke="#e7e5e4" stroke-width="3" opacity="0.75"/>`;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const hot = i === j || i + j === 2;
    s += `<rect x="${ox + j * cell}" y="${oy + i * cell}" width="42" height="42" rx="8" fill="${hot ? (i % 2 ? b : a) : '#e7e5e4'}" opacity="${hot ? '0.72' : '0.09'}"/>`;
    s += `<text x="${ox + j * cell + 21}" y="${oy + i * cell + 28}" text-anchor="middle" font-family="Georgia" font-size="18" fill="#151a1e">∂</text>`;
  }
  s += `<text x="647" y="318" text-anchor="middle" font-family="Georgia" font-size="24" fill="#e7e5e4" opacity="0.9">Jacobian</text>`;

  s += `<text x="805" y="155" font-family="Georgia" font-size="38" fill="#e7e5e4" opacity="0.92">a₍d,e₎ = (−1)ᵉ det Dg</text>`;
  s += `<path d="M 785 202 H 1126" stroke="${a}" stroke-width="3" opacity="0.78"/>`;
  s += `<text x="805" y="258" font-family="Georgia" font-size="29" fill="${b}" opacity="0.96">simple zero ⇒ lift</text>`;
  s += `<text x="805" y="302" font-family="ui-monospace,monospace" font-size="18" fill="#e7e5e4" opacity="0.7">finite field → ℤₚ → ℂ</text>`;
  s += `<path d="M 478 205 H 520 M 748 205 H 782" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 8" opacity="0.5"/>`;
  return s;
};

/* certified two-item JRP: two order lattices, shared epochs and a closing tail */
art['certified-two-item-jrp'] = (a, b) => {
  let s = '';
  const x0 = 105, step = 78;
  s += `<line x1="${x0}" y1="128" x2="575" y2="128" stroke="#d6dcdd" stroke-width="2" opacity=".55"/>`;
  s += `<line x1="${x0}" y1="268" x2="575" y2="268" stroke="#d6dcdd" stroke-width="2" opacity=".55"/>`;
  for (let k = 0; k <= 6; k++) {
    const x = x0 + k * step;
    s += `<line x1="${x}" y1="108" x2="${x}" y2="148" stroke="${a}" stroke-width="4"/>`;
  }
  for (let k = 0; k <= 4; k++) {
    const x = x0 + k * step * 1.5;
    s += `<line x1="${x}" y1="248" x2="${x}" y2="288" stroke="${b}" stroke-width="4"/>`;
  }
  for (const x of [x0, x0 + 3 * step, x0 + 6 * step]) {
    s += `<line x1="${x}" y1="148" x2="${x}" y2="248" stroke="#e7e5e4" stroke-width="1.5" stroke-dasharray="6 7" opacity=".55"/>`;
    s += `<circle cx="${x}" cy="198" r="8" fill="#e7e5e4" opacity=".9"/>`;
  }
  s += `<text x="${x0}" y="88" font-family="ui-monospace,monospace" font-size="17" fill="${a}">T₁ = qt</text>`;
  s += `<text x="${x0}" y="330" font-family="ui-monospace,monospace" font-size="17" fill="${b}">T₂ = pt</text>`;

  s += `<line x1="650" y1="326" x2="1125" y2="326" stroke="#8a938f" stroke-width="1" opacity=".5"/>`;
  s += `<line x1="650" y1="68" x2="650" y2="326" stroke="#8a938f" stroke-width="1" opacity=".5"/>`;
  let curve = 'M 664 300';
  for (let k = 0; k <= 52; k++) {
    const x = 664 + k * 8.5;
    const y = 300 - 188 * (1 - Math.exp(-k / 13));
    curve += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  s += `<path d="${curve}" fill="none" stroke="${a}" stroke-width="4" opacity=".95"/>`;
  s += `<line x1="650" y1="103" x2="1125" y2="103" stroke="${b}" stroke-width="2.5" stroke-dasharray="10 8" opacity=".8"/>`;
  s += `<circle cx="1003" cy="112" r="8" fill="${a}"/>`;
  s += `<text x="1118" y="91" text-anchor="end" font-family="ui-monospace,monospace" font-size="16" fill="${b}">Mᵣ</text>`;
  s += `<text x="1118" y="355" text-anchor="end" font-family="ui-monospace,monospace" font-size="15" fill="#d6dcdd" opacity=".75">enumeration cutoff S</text>`;
  return s;
};

/* certified three-item JRP: three event streams close into a (3,3,2) calendar,
   while the relaxed lower bound remains visibly separated from exact cost. */
art['certified-three-item-jrp-gap'] = (a, b) => {
  let s = '';
  const x0 = 72, x1 = 555;
  const rows = [92, 198, 304];
  const spacings = [78, 78, 117];
  const labels = ['ITEM 1 · 3', 'ITEM 2 · 3', 'ITEM 3 · 2'];
  for (let r = 0; r < rows.length; r++) {
    const y = rows[r];
    s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#d6dcdd" stroke-width="2" opacity=".48"/>`;
    s += `<text x="${x0}" y="${y - 27}" font-family="ui-monospace,monospace" font-size="14" fill="${r === 2 ? b : a}" opacity=".9">${labels[r]}</text>`;
    for (let x = x0; x <= x1; x += spacings[r]) {
      s += `<line x1="${x}" y1="${y - 18}" x2="${x}" y2="${y + 18}" stroke="${r === 2 ? b : a}" stroke-width="4"/>`;
    }
  }
  for (const x of [x0, x0 + 234, x0 + 468]) {
    s += `<line x1="${x}" y1="110" x2="${x}" y2="286" stroke="#e7e5e4" stroke-width="1.5" stroke-dasharray="6 7" opacity=".58"/>`;
    s += `<circle cx="${x}" cy="198" r="8" fill="#e7e5e4"/>`;
  }

  s += `<path d="M 590 62 V 338" stroke="#8a938f" stroke-width="1" opacity=".45"/>`;
  s += `<text x="642" y="96" font-family="ui-monospace,monospace" font-size="14" fill="#d6dcdd" opacity=".72">EXACT RATIO</text>`;
  s += `<text x="642" y="164" font-family="Georgia" font-size="51" fill="${a}">1.148729</text>`;
  s += `<text x="642" y="202" font-family="Georgia" font-size="24" fill="#e7e5e4" opacity=".9">three-item lower bound</text>`;
  s += `<line x1="642" y1="230" x2="1118" y2="230" stroke="#8a938f" stroke-width="1" opacity=".42"/>`;
  s += `<text x="642" y="270" font-family="ui-monospace,monospace" font-size="15" fill="${b}">14.8729% RELAXATION OPTIMISM</text>`;
  s += `<text x="642" y="304" font-family="Georgia" font-size="21" fill="#e7e5e4" opacity=".82">synthetic model gap · not savings</text>`;

  const tail = 'M 920 112 C 980 112, 1008 126, 1040 154 C 1074 184, 1092 196, 1124 202';
  s += `<path d="${tail}" fill="none" stroke="${b}" stroke-width="3" opacity=".88"/>`;
  s += `<line x1="922" y1="202" x2="1128" y2="202" stroke="${a}" stroke-width="2" stroke-dasharray="8 7" opacity=".78"/>`;
  s += `<circle cx="1124" cy="202" r="7" fill="${b}"/>`;
  s += `<text x="1024" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#d6dcdd" opacity=".72">49,981 TRIPLES · STRICT TAIL</text>`;
  return s;
};

/* Two very different histories, one spectrum; and the certified band. */
art['sfs-identifiability-audit'] = (a, b) => {
  let s = '';
  /* Left: the explicit positive n=3 histories in transformed time. */
  s += `<line x1="90" y1="300" x2="520" y2="300" stroke="#8a938f" stroke-width="1" opacity=".5"/>`;
  s += `<line x1="90" y1="80" x2="90" y2="300" stroke="#8a938f" stroke-width="1" opacity=".5"/>`;
  let plus = '';
  let minus = '';
  for (let k = 0; k <= 41; k++) {
    const x = 100 + k * 10;
    const tau = k * 0.05;
    const g = 4 * Math.exp(-tau) - 15 * Math.exp(-2 * tau) + 12 * Math.exp(-3 * tau);
    const yp = 290 - 110 * (1 + 0.8 * g);
    const ym = 290 - 110 * (1 - 0.8 * g);
    plus += `${k ? ' L' : 'M'} ${x.toFixed(1)} ${yp.toFixed(1)}`;
    minus += `${k ? ' L' : 'M'} ${x.toFixed(1)} ${ym.toFixed(1)}`;
  }
  s += `<path d="${plus}" fill="none" stroke="${a}" stroke-width="4"/>`;
  s += `<path d="${minus}" fill="none" stroke="${b}" stroke-width="4"/>`;
  s += `<text x="100" y="66" font-family="ui-monospace,monospace" font-size="16" fill="${a}">h₊(τ)</text>`;
  s += `<text x="435" y="66" font-family="ui-monospace,monospace" font-size="16" fill="${b}">h₋(τ)</text>`;
  s += `<text x="100" y="340" font-family="ui-monospace,monospace" font-size="15" fill="#d6dcdd" opacity=".75">distinct positive histories</text>`;
  /* Middle: both map to one identical spectrum (bars). */
  s += `<text x="560" y="196" font-family="ui-monospace,monospace" font-size="24" fill="#e7e5e4" opacity=".85">→</text>`;
  for (let k = 0; k < 7; k++) {
    const h = 142 * (1 / (k + 1)) ** 0.72;
    s += `<rect x="${610 + k * 24}" y="${300 - h}" width="15" height="${h}" fill="#e7e5e4" opacity=".8"/>`;
  }
  s += `<text x="610" y="340" font-family="ui-monospace,monospace" font-size="15" fill="#d6dcdd" opacity=".75">same expected SFS</text>`;
  /* Right: opposite target ratios around the no-change threshold. */
  s += `<line x1="890" y1="196" x2="1145" y2="196" stroke="#d6dcdd" stroke-width="2" opacity=".65"/>`;
  s += `<line x1="1015" y1="100" x2="1015" y2="294" stroke="#d6dcdd" stroke-width="2" stroke-dasharray="8 7" opacity=".75"/>`;
  s += `<circle cx="944" cy="150" r="10" fill="${a}"/>`;
  s += `<line x1="944" y1="150" x2="1015" y2="150" stroke="${a}" stroke-width="4"/>`;
  s += `<circle cx="1114" cy="242" r="10" fill="${b}"/>`;
  s += `<line x1="1015" y1="242" x2="1114" y2="242" stroke="${b}" stroke-width="4"/>`;
  s += `<text x="938" y="130" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" fill="${a}">0.441</text>`;
  s += `<text x="1114" y="222" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" fill="${b}">1.794</text>`;
  s += `<text x="1015" y="86" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#d6dcdd">no change = 1</text>`;
  s += `<text x="888" y="340" font-family="ui-monospace,monospace" font-size="15" fill="#d6dcdd" opacity=".75">opposite calendar targets</text>`;
  return s;
};

/* Identification synthesis: four non-injective maps and a visible selector. */
art['unique-answer-not-identified'] = (a, b) => {
  let s = '';
  const lanes = [
    ['APC', 62],
    ['EPIDEMIC', 154],
    ['SVAR', 246],
    ['AEROSOL', 338]
  ];

  /* Each field has distinct parameter values that reach the same observable. */
  for (const [label, y] of lanes) {
    s += `<text x="58" y="${y + 6}" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4" opacity="0.72">${label}</text>`;
    s += `<circle cx="208" cy="${y - 18}" r="9" fill="${a}" opacity="0.92"/>`;
    s += `<circle cx="208" cy="${y + 18}" r="9" fill="${b}" opacity="0.92"/>`;
    s += `<text x="230" y="${y - 12}" font-family="Georgia" font-size="17" fill="${a}">θ</text>`;
    s += `<text x="230" y="${y + 24}" font-family="Georgia" font-size="17" fill="${b}">θ′</text>`;
    s += `<path d="M 248 ${y - 18} C 300 ${y - 18}, 315 ${y}, 354 ${y}" fill="none" stroke="${a}" stroke-width="2.5" opacity="0.78"/>`;
    s += `<path d="M 248 ${y + 18} C 300 ${y + 18}, 315 ${y}, 354 ${y}" fill="none" stroke="${b}" stroke-width="2.5" opacity="0.78"/>`;
    s += `<circle cx="376" cy="${y}" r="22" fill="#151a1e" stroke="#e7e5e4" stroke-width="2" opacity="0.96"/>`;
    s += `<text x="376" y="${y + 6}" text-anchor="middle" font-family="Georgia" font-size="18" fill="#e7e5e4">P</text>`;
    s += `<path d="M 400 ${y} H 474" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="6 7" opacity="0.44"/>`;
  }

  /* The common diagnosis is a fibre, not a point. */
  s += `<path d="M 510 46 V 354" stroke="#e7e5e4" stroke-width="1.5" opacity="0.24"/>`;
  s += `<ellipse cx="642" cy="200" rx="104" ry="146" fill="#151a1e" stroke="${a}" stroke-width="3" opacity="0.88"/>`;
  const fibre = [[600, 95], [667, 116], [585, 172], [696, 201], [610, 249], [674, 295]];
  for (let i = 0; i < fibre.length; i++) {
    const [x, y] = fibre[i];
    s += `<circle cx="${x}" cy="${y}" r="${i === 3 ? 11 : 8}" fill="${i === 3 ? b : a}" opacity="${i === 3 ? '1' : '0.62'}"/>`;
  }
  s += `<text x="642" y="377" text-anchor="middle" font-family="Georgia" font-size="19" fill="#e7e5e4" opacity="0.82">identified set</text>`;

  /* A rule can select one element without shrinking the identified set. */
  s += `<path d="M 748 80 H 778 V 320 H 748" fill="none" stroke="${b}" stroke-width="4" opacity="0.9"/>`;
  s += `<path d="M 708 201 H 862" stroke="${b}" stroke-width="3" stroke-dasharray="10 7" opacity="0.9"/>`;
  s += `<path d="M 848 190 L 870 201 L 848 212" fill="none" stroke="${b}" stroke-width="3"/>`;
  s += `<circle cx="922" cy="201" r="32" fill="#151a1e" stroke="${b}" stroke-width="4"/>`;
  s += `<text x="922" y="211" text-anchor="middle" font-family="Georgia" font-size="29" fill="${b}">θ̂</text>`;
  s += `<text x="922" y="258" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4" opacity="0.72">unique output</text>`;
  s += `<text x="1080" y="155" text-anchor="middle" font-family="Georgia" font-size="22" fill="${a}">selector</text>`;
  s += `<text x="1080" y="189" text-anchor="middle" font-family="Georgia" font-size="22" fill="${b}">≠</text>`;
  s += `<text x="1080" y="223" text-anchor="middle" font-family="Georgia" font-size="22" fill="${a}">identification</text>`;
  return s;
};

/* Wales 20 mph: one observed aggregate, a broken treatment bridge, and three compatible signs. */
art['wales-20mph-casualty-attribution'] = (a, b) => {
  let s = '';
  s += `<text x="72" y="86" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4" opacity=".72">OBSERVED 20/30 MPH AGGREGATE</text>`;
  s += `<rect x="72" y="126" width="238" height="112" rx="16" fill="#151a1e" stroke="${a}" stroke-width="3"/>`;
  s += `<text x="191" y="178" text-anchor="middle" font-family="Georgia" font-size="39" fill="${a}">2,402</text>`;
  s += `<text x="191" y="211" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity=".72">BEFORE</text>`;
  s += `<path d="M 322 182 H 402" stroke="#e7e5e4" stroke-width="3" opacity=".72"/>`;
  s += `<path d="M 390 171 L 412 182 L 390 193" fill="none" stroke="#e7e5e4" stroke-width="3"/>`;
  s += `<rect x="424" y="126" width="238" height="112" rx="16" fill="#151a1e" stroke="${b}" stroke-width="3"/>`;
  s += `<text x="543" y="178" text-anchor="middle" font-family="Georgia" font-size="39" fill="${b}">1,725</text>`;
  s += `<text x="543" y="211" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity=".72">AFTER</text>`;

  s += `<rect x="720" y="84" width="226" height="214" rx="18" fill="#151a1e" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="9 8" opacity=".92"/>`;
  s += `<text x="833" y="142" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4">AFFECTED-ROAD MAP</text>`;
  s += `<text x="833" y="178" text-anchor="middle" font-family="Georgia" font-size="25" fill="${b}">MISSING</text>`;
  s += `<line x1="758" y1="202" x2="908" y2="202" stroke="#e7e5e4" stroke-width="1" opacity=".35"/>`;
  s += `<text x="833" y="239" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4">NO-POLICY OUTCOME</text>`;
  s += `<text x="833" y="274" text-anchor="middle" font-family="Georgia" font-size="25" fill="${b}">UNOBSERVED</text>`;

  const worlds = [
    ['−50%', 104, a],
    ['0%', 204, '#e7e5e4'],
    ['+100%', 304, b]
  ];
  s += `<path d="M 958 190 H 1012" stroke="#e7e5e4" stroke-width="2" opacity=".55"/>`;
  for (const [label, y, colour] of worlds) {
    s += `<path d="M 1012 190 C 1040 190, 1037 ${y}, 1064 ${y}" fill="none" stroke="${colour}" stroke-width="3" opacity=".9"/>`;
    s += `<circle cx="1082" cy="${y}" r="15" fill="#151a1e" stroke="${colour}" stroke-width="3"/>`;
    s += `<text x="1110" y="${y + 7}" font-family="Georgia" font-size="25" fill="${colour}">${label}</text>`;
  }
  s += `<text x="1094" y="358" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#e7e5e4" opacity=".62">HYPOTHETICAL WORLDS</text>`;
  s += `<text x="590" y="385" text-anchor="middle" font-family="Georgia" font-size="29" fill="${a}">SIGN NOT IDENTIFIED</text>`;
  return s;
};

/* Full e=3 polydegree column: three proof regimes meeting at a transverse smooth point. */
art['full-e3-column-polydegree-conjecture'] = (a, b) => {
  let s = '';
  const cx = 610, cy = 198;
  const curve = (phase, colour, opacity, width) => {
    let p = '';
    for (let x = 110; x <= 1110; x += 10) {
      const t = (x - 110) / 1000;
      const y = cy + 92 * Math.sin(2 * Math.PI * (t + phase)) * (0.35 + 0.65 * Math.abs(t - 0.5));
      p += `${p ? ' L' : 'M'} ${x} ${y.toFixed(1)}`;
    }
    return `<path d="${p}" fill="none" stroke="${colour}" stroke-width="${width}" opacity="${opacity}"/>`;
  };
  s += curve(0, a, 0.9, 3.2);
  s += curve(0.5, b, 0.9, 3.2);
  s += `<circle cx="${cx}" cy="${cy}" r="12" fill="#151a1e" stroke="#e7e5e4" stroke-width="3"/>`;
  s += `<line x1="${cx - 36}" y1="${cy}" x2="${cx + 36}" y2="${cy}" stroke="#e7e5e4" stroke-width="1.5" opacity=".72"/>`;
  s += `<line x1="${cx}" y1="${cy - 36}" x2="${cx}" y2="${cy + 36}" stroke="#e7e5e4" stroke-width="1.5" opacity=".72"/>`;
  const boxes = [
    [80, 46, 'EXACT BASE', '2 ≤ d ≤ 100', a],
    [470, 46, 'ARB BRIDGE', '97,033 CASES', '#e7e5e4'],
    [860, 46, 'EVENTUAL', 'm ≥ 48,550', b]
  ];
  for (const [x, y, label, detail, colour] of boxes) {
    s += `<rect x="${x}" y="${y}" width="260" height="70" rx="14" fill="#151a1e" stroke="${colour}" stroke-width="2" opacity=".96"/>`;
    s += `<text x="${x + 130}" y="${y + 28}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="${colour}">${label}</text>`;
    s += `<text x="${x + 130}" y="${y + 54}" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">${detail}</text>`;
  }
  s += `<path d="M 210 116 C 320 150, 420 178, 560 194 M 600 116 V 164 M 990 116 C 885 150, 790 178, 662 194" fill="none" stroke="#8a938f" stroke-width="1.5" stroke-dasharray="7 7" opacity=".62"/>`;
  s += `<text x="610" y="362" text-anchor="middle" font-family="Georgia" font-size="30" fill="#e7e5e4" opacity=".9">one smooth point closes every degree</text>`;
  return s;
};

/* Full e=4 polydegree column: four residue lanes stitched by exact, finite-Arb
   and eventual Fourier certificates. */
art['full-e4-polydegree-column'] = (a, b) => {
  let s = '';
  const laneY = [92, 158, 224, 290];
  const laneColours = [a, '#e7e5e4', b, '#e7e5e4'];
  for (let r = 0; r < 4; r++) {
    const y = laneY[r];
    s += `<text x="72" y="${y + 7}" font-family="ui-monospace,monospace" font-size="16" fill="${laneColours[r]}" opacity=".9">r=${r}</text>`;
    s += `<path d="M 124 ${y} H 465 C 525 ${y}, 530 200, 592 200" fill="none" stroke="${laneColours[r]}" stroke-width="3" opacity="${r === 1 ? '.98' : '.7'}"/>`;
    for (let k = 0; k < 8; k++) {
      const x = 150 + 38 * k;
      s += `<circle cx="${x}" cy="${y}" r="${r === 1 ? 6 : 5}" fill="${laneColours[r]}" opacity="${(0.42 + 0.07 * k).toFixed(2)}"/>`;
    }
  }
  s += `<rect x="132" y="44" width="336" height="292" rx="18" fill="#151a1e" stroke="${a}" stroke-width="1.5" opacity=".22"/>`;
  s += `<circle cx="614" cy="200" r="16" fill="#151a1e" stroke="#e7e5e4" stroke-width="3"/>`;
  s += `<path d="M 634 200 C 740 200, 752 86, 858 86 M 634 200 C 740 200, 752 314, 858 314" fill="none" stroke="${b}" stroke-width="3.5" opacity=".92"/>`;
  s += `<path d="M 858 86 C 900 86, 920 142, 968 142 M 858 314 C 900 314, 920 258, 968 258" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="8 7" opacity=".8"/>`;
  return s;
};

/* Claimed complex S6 extensions: a conditional Hodge core, three special
   fibres and an intentionally unclosed outer ring for the global source gate. */
art['s6-extension-results-candidate'] = (a, b) => {
  let s = '';
  const cx = 338, cy = 200, radius = 138;
  s += `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="#151a1e" stroke="${a}" stroke-width="3" opacity=".96"/>`;
  for (const ry of [42, 82, 116]) {
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${radius - 7}" ry="${ry}" fill="none" stroke="#e7e5e4" stroke-width="1.4" opacity=".28"/>`;
  }
  for (const angle of [-58, -29, 0, 29, 58]) {
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${Math.max(18, radius * Math.cos(angle * Math.PI / 180)).toFixed(1)}" ry="${radius - 7}" fill="none" stroke="${b}" stroke-width="1.2" opacity=".2" transform="rotate(90 ${cx} ${cy})"/>`;
  }
  s += `<path d="M 208 136 A 151 151 0 0 1 452 84" fill="none" stroke="#e7e5e4" stroke-width="2.5" stroke-dasharray="10 8" opacity=".72"/>`;
  s += `<path d="M 472 100 A 151 151 0 0 1 478 286" fill="none" stroke="#e7e5e4" stroke-width="2.5" stroke-dasharray="10 8" opacity=".72"/>`;
  s += `<path d="M 454 312 A 151 151 0 0 1 212 300" fill="none" stroke="#e7e5e4" stroke-width="2.5" stroke-dasharray="10 8" opacity=".72"/>`;
  s += `<text x="${cx}" y="187" text-anchor="middle" font-family="Georgia" font-size="31" fill="#e7e5e4">h¹¹ = <tspan fill="${a}">2</tspan></text>`;
  s += `<text x="${cx}" y="229" text-anchor="middle" font-family="Georgia" font-size="31" fill="#e7e5e4">h¹² = <tspan fill="${b}">1</tspan></text>`;
  s += `<text x="${cx}" y="259" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#e7e5e4" opacity=".68">CONDITIONAL CANDIDATE</text>`;

  s += `<path d="M 520 200 H 1132" stroke="#e7e5e4" stroke-width="2.4" opacity=".48"/>`;
  const fibres = [
    [650, 'W', a, 'conductor'],
    [838, '3', b, 'multiple'],
    [1026, '4', a, 'multiple']
  ];
  for (const [x, label, colour, detail] of fibres) {
    s += `<circle cx="${x}" cy="200" r="13" fill="#151a1e" stroke="${colour}" stroke-width="4"/>`;
    s += `<ellipse cx="${x}" cy="122" rx="55" ry="21" fill="none" stroke="${colour}" stroke-width="2.3" opacity=".9"/>`;
    s += `<ellipse cx="${x}" cy="122" rx="21" ry="55" fill="none" stroke="${colour}" stroke-width="2.3" opacity=".55"/>`;
    s += `<path d="M ${x} 178 V 153" stroke="${colour}" stroke-width="2" stroke-dasharray="6 5" opacity=".72"/>`;
    s += `<text x="${x}" y="233" text-anchor="middle" font-family="Georgia" font-size="25" fill="${colour}">${label}</text>`;
    s += `<text x="${x}" y="259" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#e7e5e4" opacity=".62">${detail}</text>`;
  }
  s += `<rect id="s6-claim-band" x="580" y="310" width="520" height="48" rx="14" fill="#151a1e" stroke="${b}" stroke-width="1.8" opacity=".96"/>`;
  s += `<text id="s6-claim-band-text" x="840" y="340" text-anchor="middle" textLength="480" lengthAdjust="spacingAndGlyphs" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4">EXACT CHECKS · WRITTEN THEOREMS · SOURCE-CONDITIONAL CLAIMS</text>`;
  return s;
};

/* Furter R(3) finite theorem: 299 certified windows, one prime across three strata,
   and a periodic obstruction to any universal one-fixed-prime proof. */
art['furter-r3-through-299'] = (a, b) => {
  let s = '';
  const cols = 30, rows = 10, cellX = 17, cellY = 24, ox = 62, oy = 58;
  for (let i = 0; i < 299; i++) {
    const x = ox + (i % cols) * cellX;
    const y = oy + Math.floor(i / cols) * cellY;
    const colour = i < 48 ? b : a;
    const opacity = i < 48 ? 0.78 : 0.34 + 0.46 * ((i % 7) / 6);
    s += `<rect x="${x}" y="${y}" width="12" height="15" rx="3" fill="${colour}" opacity="${opacity.toFixed(2)}"/>`;
  }
  s += `<text x="310" y="338" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4" opacity=".92">299 exact windows</text>`;

  const px = 720, py = 198;
  s += `<circle cx="${px}" cy="${py}" r="42" fill="#151a1e" stroke="${a}" stroke-width="4"/>`;
  s += `<text x="${px}" y="${py + 9}" text-anchor="middle" font-family="Georgia" font-size="29" fill="${a}">p</text>`;
  for (const [x, y, label] of [[905, 88, 'x₁'], [962, 198, 'x₂'], [905, 308, 'x₃']]) {
    s += `<path d="M ${px + 45} ${py} C 820 ${py}, 830 ${y}, ${x - 28} ${y}" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".56"/>`;
    s += `<circle cx="${x}" cy="${y}" r="25" fill="#151a1e" stroke="${b}" stroke-width="3"/>`;
    s += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Georgia" font-size="20" fill="${b}">${label}</text>`;
  }
  s += `<text x="838" y="36" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4" opacity=".76">SAME PRIME · THREE STRATA</text>`;

  for (let k = 0; k < 7; k++) {
    const x = 1030 + k * 20;
    s += `<line x1="${x}" y1="72" x2="${x - 64}" y2="330" stroke="${k % 2 ? b : a}" stroke-width="3" opacity="${(0.26 + k * 0.08).toFixed(2)}"/>`;
  }
  s += `<path d="M 1008 340 H 1160" stroke="#e7e5e4" stroke-width="1.5" stroke-dasharray="7 7" opacity=".48"/>`;
  s += `<text x="1082" y="374" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4" opacity=".84">no fixed prime</text>`;
  return s;
};

/* Aggregation licence: two hidden states share one summary but require different targets. */
art['aggregation-without-sufficiency'] = (a, b) => {
  let s = '';
  const rows = [94, 200, 306];
  const labels = ['ECONOMY', 'FISHERY', 'EPIDEMIC'];
  for (let i = 0; i < rows.length; i++) {
    const y = rows[i];
    s += `<text x="52" y="${y + 5}" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4" opacity=".66">${labels[i]}</text>`;
    s += `<circle cx="205" cy="${y - 20}" r="10" fill="${a}"/><circle cx="205" cy="${y + 20}" r="10" fill="${b}"/>`;
    s += `<text x="228" y="${y - 14}" font-family="Georgia" font-size="17" fill="${a}">x</text><text x="228" y="${y + 26}" font-family="Georgia" font-size="17" fill="${b}">x′</text>`;
    s += `<path d="M 250 ${y - 20} C 310 ${y - 20}, 320 ${y}, 370 ${y}" fill="none" stroke="${a}" stroke-width="2.5"/>`;
    s += `<path d="M 250 ${y + 20} C 310 ${y + 20}, 320 ${y}, 370 ${y}" fill="none" stroke="${b}" stroke-width="2.5"/>`;
    s += `<circle cx="400" cy="${y}" r="28" fill="#151a1e" stroke="#e7e5e4" stroke-width="2"/>`;
    s += `<text x="400" y="${y + 7}" text-anchor="middle" font-family="Georgia" font-size="22" fill="#e7e5e4">A</text>`;
    s += `<path d="M 430 ${y} H 500" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="7 7" opacity=".55"/>`;
    s += `<path d="M 500 ${y} C 548 ${y}, 548 ${y - 23}, 590 ${y - 23}" fill="none" stroke="${a}" stroke-width="2.5"/>`;
    s += `<path d="M 500 ${y} C 548 ${y}, 548 ${y + 23}, 590 ${y + 23}" fill="none" stroke="${b}" stroke-width="2.5"/>`;
    s += `<circle cx="610" cy="${y - 23}" r="10" fill="${a}"/><circle cx="610" cy="${y + 23}" r="10" fill="${b}"/>`;
  }
  s += `<text x="400" y="376" text-anchor="middle" font-family="Georgia" font-size="22" fill="#e7e5e4" opacity=".86">same aggregate</text>`;
  s += `<text x="610" y="376" text-anchor="middle" font-family="Georgia" font-size="22" fill="${b}">different target</text>`;
  s += `<rect x="730" y="54" width="410" height="292" rx="20" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text x="935" y="98" text-anchor="middle" font-family="Georgia" font-size="28" fill="${a}">AGGREGATION LICENCE</text>`;
  const fields = [
    ['TARGET', 'declared'], ['INTERVENTION', 'declared'], ['TOLERANCE', 'declared'], ['EXPIRY', 'monitored']
  ];
  for (let i = 0; i < fields.length; i++) {
    const y = 136 + i * 47;
    s += `<line x1="770" y1="${y + 16}" x2="1100" y2="${y + 16}" stroke="#8a938f" stroke-width="1" opacity=".38"/>`;
    s += `<text x="774" y="${y}" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4" opacity=".68">${fields[i][0]}</text>`;
    s += `<text x="1096" y="${y}" text-anchor="end" font-family="ui-monospace,monospace" font-size="14" fill="${i === 3 ? b : a}">${fields[i][1]}</text>`;
  }
  return s;
};

/* Frankl entropy programme: a feasible counterdirection and repaired componentwise supports. */
art['frankl-concavity-obstruction'] = (a, b) => {
  let s = '';
  const cx = 356, cy = 200;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="224" ry="144" fill="#151a1e" stroke="#e7e5e4" stroke-width="1.5" opacity=".38"/>`;
  s += `<path d="M 132 200 C 220 112, 286 126, 356 200 C 426 274, 492 288, 580 200" fill="none" stroke="${a}" stroke-width="4" opacity=".96"/>`;
  s += `<path d="M 132 200 C 220 288, 286 274, 356 200 C 426 126, 492 112, 580 200" fill="none" stroke="${b}" stroke-width="4" opacity=".96"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="13" fill="#151a1e" stroke="#e7e5e4" stroke-width="3"/>`;
  s += `<path d="M 356 200 Q 356 92 444 80" fill="none" stroke="#e7e5e4" stroke-width="3" stroke-dasharray="8 7" opacity=".82"/>`;
  s += `<path d="M 434 71 L 454 78 L 438 91" fill="none" stroke="#e7e5e4" stroke-width="3"/>`;
  s += `<text x="356" y="348" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4" opacity=".9">aggregate moments fixed</text>`;
  s += `<text x="458" y="72" font-family="Georgia" font-size="24" fill="${b}">positive curvature</text>`;

  s += `<path d="M 620 200 H 692" stroke="#8a938f" stroke-width="2" stroke-dasharray="7 7" opacity=".7"/>`;
  s += `<path d="M 680 190 L 700 200 L 680 210" fill="none" stroke="#8a938f" stroke-width="2"/>`;
  const atoms = [[770, 122, a], [850, 200, a], [770, 278, a], [1000, 122, b], [1080, 200, b], [1000, 278, b]];
  for (const [x, y, colour] of atoms) s += `<circle cx="${x}" cy="${y}" r="14" fill="${colour}" opacity=".94"/>`;
  s += `<path d="M 770 122 L 850 200 L 770 278 M 1000 122 L 1080 200 L 1000 278" fill="none" stroke="#e7e5e4" stroke-width="1.5" opacity=".38"/>`;
  s += `<text x="810" y="348" text-anchor="middle" font-family="Georgia" font-size="21" fill="${a}">P₀ ≤ 3 atoms</text>`;
  s += `<text x="1040" y="348" text-anchor="middle" font-family="Georgia" font-size="21" fill="${b}">P₁ ≤ 3 atoms</text>`;
  s += `<text x="924" y="55" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4" opacity=".72">INDEPENDENT WEIGHTS · GLOBAL INEQUALITY OPEN</text>`;
  return s;
};

/* LPS structural reductions: growing determinant rows compress to a fixed
   four-variable flag, with a separate p-adic slope signal and open tail. */
art['lps-structural-reductions'] = (a, b) => {
  let s = '';
  const ox = 110, oy = 72, dx = 42, dy = 42;
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col <= row + 2; col++) {
      const x = ox + col * dx;
      const y = oy + row * dy;
      const active = col >= row - 1 && col <= row + 2;
      s += `<circle cx="${x}" cy="${y}" r="${active ? 7 : 4}" fill="${active ? a : '#e7e5e4'}" opacity="${active ? .9 : .24}"/>`;
      if (col > 0) s += `<line x1="${x - dx + 8}" y1="${y}" x2="${x - 8}" y2="${y}" stroke="#e7e5e4" stroke-width="1" opacity=".16"/>`;
    }
  }
  s += `<path d="M 430 94 C 520 112, 520 278, 610 296" fill="none" stroke="${a}" stroke-width="4" opacity=".82"/>`;
  s += `<path d="M 596 286 L 616 296 L 598 308" fill="none" stroke="${a}" stroke-width="4"/>`;
  const flag = [[660, 116], [722, 170], [660, 224], [722, 278]];
  for (let i = 0; i < flag.length; i++) {
    const [x, y] = flag[i];
    if (i) s += `<line x1="${flag[i - 1][0]}" y1="${flag[i - 1][1]}" x2="${x}" y2="${y}" stroke="${a}" stroke-width="5" opacity=".7"/>`;
    s += `<circle cx="${x}" cy="${y}" r="14" fill="${i % 2 ? b : a}"/>`;
  }
  s += `<text x="691" y="338" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4">fixed width: 4</text>`;

  s += `<line x1="840" y1="322" x2="1130" y2="322" stroke="#8a938f" stroke-width="1.5" opacity=".55"/>`;
  s += `<line x1="858" y1="328" x2="858" y2="66" stroke="#8a938f" stroke-width="1.5" opacity=".55"/>`;
  const pts = [[872, 288], [918, 252], [964, 216], [1010, 180], [1056, 144]];
  s += `<path d="M ${pts.map(([x,y]) => `${x} ${y}`).join(' L ')}" fill="none" stroke="${b}" stroke-width="4"/>`;
  for (const [x, y] of pts) s += `<circle cx="${x}" cy="${y}" r="7" fill="${b}"/>`;
  s += `<path d="M 1056 144 L 1122 92" fill="none" stroke="${b}" stroke-width="4" stroke-dasharray="9 8" opacity=".72"/>`;
  s += `<text x="1000" y="354" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4" opacity=".78">slope 4 signal · uniform law open</text>`;
  return s;
};

/* O-01d0 successor: three Hermite sections approach the open polar-fibre
   target, while the four independent proof gates remain visibly unclosed. */
art['o01d0-polar-fibre-structural-reductions'] = (a, b) => {
  let s = '';
  const curves = [
    { y: 102, c: a, d: 'M 76 124 C 146 54, 218 170, 302 92 C 360 40, 408 68, 468 112' },
    { y: 200, c: b, d: 'M 76 216 C 154 132, 230 270, 306 188 C 364 126, 414 160, 468 206' },
    { y: 296, c: '#e7e5e4', d: 'M 76 306 C 150 246, 220 344, 300 284 C 362 236, 416 260, 468 300' }
  ];
  for (const [i, curve] of curves.entries()) {
    s += `<path d="${curve.d}" fill="none" stroke="${curve.c}" stroke-width="4" opacity="${i === 2 ? .62 : .92}"/>`;
    s += `<text x="84" y="${curve.y - 32}" font-family="ui-monospace,monospace" font-size="15" fill="${curve.c}">J<tspan baseline-shift="sub" font-size="11">A${i ? `+${5 * i}` : ''}</tspan></text>`;
  }
  s += `<path d="M 476 112 C 520 134, 536 170, 556 190 M 476 206 L 556 200 M 476 300 C 520 274, 536 232, 556 210" fill="none" stroke="#8a938f" stroke-width="2" stroke-dasharray="7 7" opacity=".72"/>`;

  s += `<circle cx="632" cy="200" r="67" fill="#151a1e" stroke="${a}" stroke-width="5"/>`;
  s += `<circle cx="632" cy="200" r="43" fill="none" stroke="${b}" stroke-width="2" stroke-dasharray="8 7" opacity=".82"/>`;
  s += `<text x="632" y="193" text-anchor="middle" font-family="Georgia" font-size="29" fill="#e7e5e4">O-01d0</text>`;
  s += `<text x="632" y="222" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="${b}">OPEN</text>`;

  const gates = [
    { x: 826, y: 72, label: 'PAIR CONTENT', colour: a },
    { x: 1020, y: 72, label: 'GOOD PRIME', colour: b },
    { x: 826, y: 286, label: 'MULTIPLIERS', colour: b },
    { x: 1020, y: 286, label: 'CHART COVER', colour: a }
  ];
  for (const gate of gates) {
    s += `<rect x="${gate.x - 82}" y="${gate.y - 28}" width="164" height="56" rx="12" fill="#151a1e" stroke="${gate.colour}" stroke-width="2.5"/>`;
    s += `<text x="${gate.x}" y="${gate.y + 5}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4">${gate.label}</text>`;
  }
  s += `<path d="M 696 174 L 744 94 M 696 226 L 744 264 M 699 190 L 938 90 M 699 210 L 938 268" fill="none" stroke="#8a938f" stroke-width="2" stroke-dasharray="8 7" opacity=".58"/>`;
  s += `<text x="923" y="376" text-anchor="middle" font-family="Georgia" font-size="22" fill="#e7e5e4" opacity=".9">four gates · no silent promotion</text>`;
  return s;
};

/* Three quotient layers generate five difference layers.  The full–partial–
   full construction is the mathematical mechanism, while the dashed 2/5
   marker preserves the open endpoint rather than presenting it as solved. */
art['odd-order-one-third-popular-differences'] = (a, b) => {
  let s = '';
  const layerY = [82, 200, 318];
  const layerLabels = ['H × {0}', 'Y × {1}', 'H × {2}'];
  const counts = [9, 6, 9];
  for (let row = 0; row < layerY.length; row++) {
    const y = layerY[row];
    s += `<text x="64" y="${y + 6}" font-family="ui-monospace,monospace" font-size="17" fill="${row === 1 ? b : a}">${layerLabels[row]}</text>`;
    for (let i = 0; i < counts[row]; i++) {
      const x = 190 + i * 30;
      s += `<circle cx="${x}" cy="${y}" r="${row === 1 ? 7 : 9}" fill="${row === 1 ? b : a}" opacity="${row === 1 ? .92 : .78}"/>`;
    }
    s += `<line x1="182" y1="${y}" x2="438" y2="${y}" stroke="${row === 1 ? b : a}" stroke-width="2" opacity=".34"/>`;
  }
  s += `<path d="M 460 82 C 500 104, 500 166, 526 200 C 500 234, 500 296, 460 318" fill="none" stroke="#8a938f" stroke-width="3" stroke-dasharray="8 8" opacity=".72"/>`;
  s += `<text x="505" y="184" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">difference</text>`;
  s += `<text x="505" y="209" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">layers</text>`;

  const diffLabels = ['−2', '−1', '0', '+1', '+2'];
  const diffCounts = ['h', '2m', '≥2h', '2m', 'h'];
  for (let i = 0; i < diffLabels.length; i++) {
    const y = 48 + i * 76;
    const strong = i === 0 || i === 4;
    s += `<rect x="570" y="${y - 25}" width="176" height="50" rx="12" fill="#151a1e" stroke="${strong ? a : b}" stroke-width="2"/>`;
    s += `<text x="610" y="${y + 7}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" fill="#e7e5e4">${diffLabels[i]}</text>`;
    s += `<text x="700" y="${y + 7}" text-anchor="middle" font-family="Georgia" font-size="23" fill="${strong ? a : b}">${diffCounts[i]}</text>`;
  }

  s += `<path d="M 770 200 H 810" stroke="#8a938f" stroke-width="3" stroke-dasharray="8 7" opacity=".75"/>`;
  s += `<path d="M 800 190 L 814 200 L 800 210" fill="none" stroke="#8a938f" stroke-width="3" opacity=".75"/>`;
  s += `<rect x="836" y="62" width="300" height="276" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2" opacity=".96"/>`;
  s += `<text x="986" y="128" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" letter-spacing="2" fill="#8a938f">COUNTEREXAMPLES FOR</text>`;
  s += `<text x="986" y="205" text-anchor="middle" font-family="Georgia" font-size="58" fill="${b}">θ &lt; 2/5</text>`;
  s += `<line x1="890" y1="231" x2="1082" y2="231" stroke="${b}" stroke-width="2" stroke-dasharray="9 8" opacity=".7"/>`;
  s += `<text x="986" y="277" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4">obstruction from below</text>`;
  s += `<text x="986" y="310" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="${a}">ENDPOINT 2/5 REMAINS OPEN</text>`;
  return s;
};

/* A Boolean diamond and the two exact all-time row-TV modes.  The middle
   sequence remains 4/3 above the extremal sequence without suggesting that
   the separate zero-field Ising question has been settled. */
art['extremes-do-not-always-maximise'] = (a, b) => {
  let s = '';
  const nodes = [
    { x: 270, y: 54, label: '11', colour: a },
    { x: 142, y: 200, label: '10', colour: b },
    { x: 398, y: 200, label: '01', colour: b },
    { x: 270, y: 346, label: '00', colour: a }
  ];
  for (const [u, v] of [[0, 1], [0, 2], [1, 3], [2, 3]]) {
    s += '<line x1="' + nodes[u].x + '" y1="' + nodes[u].y + '" x2="' + nodes[v].x + '" y2="' + nodes[v].y + '" stroke="#8a938f" stroke-width="3" opacity=".58"/>';
  }
  s += '<line x1="270" y1="70" x2="270" y2="330" stroke="' + a + '" stroke-width="4" stroke-dasharray="10 9" opacity=".78"/>';
  s += '<line x1="160" y1="200" x2="380" y2="200" stroke="' + b + '" stroke-width="5" stroke-dasharray="11 8" opacity=".96"/>';
  for (const node of nodes) {
    s += '<circle cx="' + node.x + '" cy="' + node.y + '" r="28" fill="#151a1e" stroke="' + node.colour + '" stroke-width="4"/>';
    s += '<text x="' + node.x + '" y="' + (node.y + 7) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="20" fill="#e7e5e4">' + node.label + '</text>';
  }
  s += '<text x="270" y="246" text-anchor="middle" font-family="Georgia" font-size="21" fill="' + b + '">incomparable</text>';

  const ox = 560, oy = 330, width = 560, height = 260;
  s += '<line x1="' + ox + '" y1="' + (oy - height) + '" x2="' + ox + '" y2="' + oy + '" stroke="#8a938f" stroke-width="2" opacity=".72"/>';
  s += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + width) + '" y2="' + oy + '" stroke="#8a938f" stroke-width="2" opacity=".72"/>';
  s += '<text x="' + (ox - 26) + '" y="' + (oy - height + 8) + '" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">TV</text>';
  s += '<text x="' + (ox + width) + '" y="' + (oy + 28) + '" text-anchor="end" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">time</text>';

  const points = [];
  for (let t = 1; t <= 6; t++) {
    const x = ox + 36 + (t - 1) * 96;
    const extreme = Math.pow(.5, t);
    const middle = (2 / 3) * Math.pow(.5, t - 1);
    points.push({ x, ey: oy - extreme * 360, my: oy - middle * 360 });
  }
  const path = key => points.map((point, i) => (i ? 'L' : 'M') + ' ' + point.x.toFixed(1) + ' ' + point[key].toFixed(1)).join(' ');
  s += '<path d="' + path('my') + '" fill="none" stroke="' + b + '" stroke-width="5" opacity=".96"/>';
  s += '<path d="' + path('ey') + '" fill="none" stroke="' + a + '" stroke-width="4" opacity=".86"/>';
  for (const point of points) {
    s += '<circle cx="' + point.x + '" cy="' + point.my + '" r="6" fill="' + b + '"/>';
    s += '<circle cx="' + point.x + '" cy="' + point.ey + '" r="5" fill="' + a + '"/>';
  }
  s += '<text x="760" y="102" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4">middle = 4/3 × extremes</text>';
  s += '<text x="760" y="136" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">FOR EVERY t ≥ 1</text>';
  return s;
};

/* The witness graph and its two order-sensitive energy traces.  The large
   three-point trace is the certified strict valley; the smaller seven-point
   trace records the favourable order for the same starting tree, keeping the
   universal counterexample visually separate from the open existential claim. */
art['negative-square-energy-five-vertex-valley'] = (a, b) => {
  let s = '';
  const nodes = {
    u: [102, 200], v: [246, 94], a: [246, 306], b: [424, 80], c: [424, 320]
  };
  const edges = [['u', 'a'], ['u', 'c'], ['v', 'a'], ['v', 'b']];
  for (const [left, right] of edges) {
    const [x1, y1] = nodes[left], [x2, y2] = nodes[right];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a938f" stroke-width="5" opacity=".72"/>`;
  }
  const additions = [
    ['u', 'b', '+ e₁', 320, 112],
    ['v', 'c', '+ e₂', 345, 187]
  ];
  for (const [left, right, label, labelX, labelY] of additions) {
    const [x1, y1] = nodes[left], [x2, y2] = nodes[right];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${b}" stroke-width="4" stroke-dasharray="11 9" opacity=".94"/>`;
    s += `<text x="${labelX}" y="${labelY}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="${b}">${label}</text>`;
  }
  for (const [label, [x, y]] of Object.entries(nodes)) {
    s += `<circle cx="${x}" cy="${y}" r="25" fill="#151a1e" stroke="${a}" stroke-width="4"/>`;
    s += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="23" fill="#e7e5e4">${label}</text>`;
  }
  s += `<text x="262" y="382" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">SAME FIVE-VERTEX TREE</text>`;

  const x0 = 548, y0 = 338;
  s += `<line x1="${x0}" y1="62" x2="${x0}" y2="${y0}" stroke="#8a938f" stroke-width="2" opacity=".68"/>`;
  s += `<line x1="${x0}" y1="${y0}" x2="1140" y2="${y0}" stroke="#8a938f" stroke-width="2" opacity=".68"/>`;
  s += `<text x="528" y="74" text-anchor="end" font-family="ui-monospace,monospace" font-size="14" fill="#8a938f">S⁻</text>`;

  const valley = [[600, 128], [720, 234], [840, 128]];
  s += `<path d="M ${valley.map(([x,y]) => `${x} ${y}`).join(' L ')}" fill="none" stroke="${b}" stroke-width="6"/>`;
  for (const [i, [x, y]] of valley.entries()) {
    s += `<circle cx="${x}" cy="${y}" r="9" fill="${b}"/>`;
    s += `<text x="${x}" y="${y - 17}" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">${i === 1 ? '&lt; 3697/784' : '5'}</text>`;
  }
  s += `<text data-art-role="valley-label" x="720" y="268" text-anchor="middle" font-family="Georgia" font-size="22" fill="${b}">strict prescribed-order valley</text>`;

  const fav = [[600, 326], [680, 314], [760, 296], [840, 314], [920, 319], [1000, 323], [1080, 326]];
  s += `<path data-art-role="favourable-trace" d="M ${fav.map(([x,y]) => `${x} ${y}`).join(' L ')}" fill="none" stroke="${a}" stroke-width="4" opacity=".9"/>`;
  for (const [x, y] of fav) s += `<circle cx="${x}" cy="${y}" r="5" fill="${a}"/>`;
  s += `<text x="920" y="370" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="${a}">A FAVOURABLE ORDER STILL EXISTS</text>`;
  return s;
};

/* Four-point inductive cubical excision: the directed square, its two-set
   interior cover, and the relative-homology map killed by the identity cube. */
art['four-point-inductive-cubical-excision'] = (a, b) => {
  let s = '';
  const p = { '00': [150, 300], '10': [390, 300], '01': [150, 80], '11': [390, 80] };
  s += `<path d="M 118 332 L 422 332 L 422 48 L 118 48 Z" fill="${a}" opacity=".08"/>`;
  s += `<path d="M 180 332 L 422 332 L 422 48 L 118 48 Z" fill="${b}" opacity=".08"/>`;
  for (const [u, v] of [['00','10'], ['00','01'], ['10','11'], ['01','11']]) {
    const [x1,y1] = p[u], [x2,y2] = p[v];
    const dx = x2 - x1, dy = y2 - y1, m = Math.hypot(dx,dy);
    const ex = x2 - 30 * dx / m, ey = y2 - 30 * dy / m;
    s += `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="#e7e5e4" stroke-width="4" opacity=".72"/>`;
    const px = -dy / m, py = dx / m;
    s += `<path d="M ${x2-22*dx/m} ${y2-22*dy/m} L ${x2-38*dx/m+10*px} ${y2-38*dy/m+10*py} L ${x2-38*dx/m-10*px} ${y2-38*dy/m-10*py} Z" fill="#e7e5e4" opacity=".82"/>`;
  }
  s += `<line x1="150" y1="300" x2="390" y2="80" stroke="${b}" stroke-width="4" stroke-dasharray="12 9" opacity=".8"/>`;
  for (const [label,[x,y]] of Object.entries(p)) {
    s += `<circle cx="${x}" cy="${y}" r="27" fill="#151a1e" stroke="${label === '00' ? a : b}" stroke-width="4"/>`;
    s += `<text x="${x}" y="${y+7}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="20" fill="#e7e5e4">${label}</text>`;
  }
  s += `<text x="270" y="382" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">X = J₊ ⊡ J₊ · FOUR POINTS</text>`;

  s += `<rect x="535" y="52" width="590" height="296" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text x="830" y="112" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" fill="#8a938f">RELATIVE HOMOLOGY · INTEGRAL COEFFICIENTS</text>`;
  s += `<text x="665" y="205" text-anchor="middle" font-family="Georgia" font-size="40" fill="${a}">H₁(B,L) ≅ ℤ</text>`;
  s += `<path d="M 790 190 H 915" stroke="#e7e5e4" stroke-width="4"/><path d="M 898 177 L 920 190 L 898 203" fill="none" stroke="#e7e5e4" stroke-width="4"/>`;
  s += `<text x="1000" y="205" text-anchor="middle" font-family="Georgia" font-size="40" fill="${b}">H₁(X,A)=0</text>`;
  s += `<text x="830" y="286" text-anchor="middle" font-family="Georgia" font-size="30" fill="#e7e5e4">the excision map is not injective</text>`;
  s += `<text x="830" y="323" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="${b}">UNREFEREED CANDIDATE · PRIORITY UNRESOLVED</text>`;
  return s;
};

/* Four-element rowmotion obstruction: the non-graded rooted tree on the
   left, and the two independent local infinite-order certificates on the
   right.  The lower ruler records the proved global four-versus-three size
   boundary without implying novelty for the already-published Hasse shape. */
art['four-element-rowmotion-periodicity'] = (a, b) => {
  let s = '';
  const p = { r: [255, 72], a: [120, 192], b: [390, 192], c: [390, 326] };
  for (const [u, v] of [['a', 'r'], ['b', 'r'], ['c', 'b']]) {
    const [x1, y1] = p[u], [x2, y2] = p[v];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e7e5e4" stroke-width="5" opacity=".72"/>`;
  }
  for (const [label, [x, y]] of Object.entries(p)) {
    s += `<circle cx="${x}" cy="${y}" r="28" fill="#151a1e" stroke="${label === 'c' ? b : a}" stroke-width="4"/>`;
    s += `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="25" fill="#e7e5e4">${label}</text>`;
  }
  s += `<text x="255" y="382" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">NON-GRADED ROOTED TREE · FOUR ELEMENTS</text>`;

  s += `<rect x="520" y="48" width="620" height="304" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text x="830" y="94" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">TWO LOCAL OBSTRUCTIONS</text>`;
  s += `<text x="570" y="142" font-family="Georgia" font-size="25" fill="${a}">birational</text>`;
  s += `<text x="570" y="183" font-family="Georgia" font-size="28" fill="#e7e5e4">t⁹ − t − 1 = 0</text>`;
  s += `<text x="570" y="216" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">8 NONREAL EMBEDDINGS</text>`;
  s += `<line x1="835" y1="120" x2="835" y2="242" stroke="#8a938f" stroke-width="2" opacity=".55"/>`;
  s += `<text x="875" y="142" font-family="Georgia" font-size="25" fill="${b}">piecewise-linear</text>`;
  s += `<text x="875" y="183" font-family="Georgia" font-size="34" fill="#e7e5e4">J₂(−1)</text>`;
  s += `<text x="875" y="216" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">NONTRIVIAL JORDAN BLOCK</text>`;
  s += `<line x1="570" y1="270" x2="1090" y2="270" stroke="#8a938f" stroke-width="2" opacity=".55"/>`;
  s += `<circle cx="654" cy="310" r="14" fill="#e7e5e4" opacity=".55"/><circle cx="760" cy="310" r="14" fill="#e7e5e4" opacity=".55"/><circle cx="866" cy="310" r="14" fill="#e7e5e4" opacity=".55"/><circle cx="972" cy="310" r="18" fill="${b}"/>`;
  s += `<text x="1050" y="317" font-family="Georgia" font-size="25" fill="${b}">minimal</text>`;
  return s;
};

/* Pure-tensor analytic-rank obstruction: the left panel shows that one active
   diagonal coordinate stays one under every fixed-order Kronecker power.  The
   right panel contrasts the constant analytic rank with the decaying literal
   scalar comparator, then records the powered-identity diagonal diagnostic. */
art['pure-tensor-analytic-rank-counterexample'] = (a, b) => {
  let s = '';
  s += `<rect x="48" y="48" width="424" height="304" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text x="260" y="92" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">PURE DIAGONAL SUPPORT</text>`;
  s += `<text x="94" y="148" font-family="Georgia" font-size="31" font-style="italic" fill="${a}">A</text>`;
  s += `<circle cx="184" cy="138" r="25" fill="${a}"/><circle cx="306" cy="138" r="25" fill="none" stroke="#8a938f" stroke-width="3" opacity=".5"/>`;
  s += `<text x="184" y="183" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4">1 active</text>`;
  s += `<path d="M 184 211 V 258" stroke="#e7e5e4" stroke-width="4"/><path d="M 171 244 L 184 263 L 197 244" fill="none" stroke="#e7e5e4" stroke-width="4"/>`;
  s += `<text x="234" y="241" font-family="Georgia" font-size="22" fill="#e7e5e4">power m</text>`;
  s += `<circle cx="184" cy="302" r="25" fill="${a}"/><circle cx="306" cy="302" r="25" fill="none" stroke="#8a938f" stroke-width="3" opacity=".5"/>`;
  s += `<text x="356" y="309" font-family="Georgia" font-size="24" fill="${a}">still 1</text>`;

  s += `<rect x="510" y="48" width="640" height="304" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text x="830" y="92" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">LITERAL UNNORMALISED COMPARATOR</text>`;
  s += `<text x="558" y="146" font-family="Georgia" font-size="31" fill="#e7e5e4">arank(A<tspan baseline-shift="super" font-size="19">m</tspan>) =</text>`;
  s += `<text x="918" y="146" font-family="Georgia" font-size="38" fill="${a}">a</text>`;
  s += `<text x="558" y="202" font-family="Georgia" font-size="31" fill="#e7e5e4">(2ac)<tspan baseline-shift="super" font-size="19">m</tspan> →</text>`;
  s += `<text x="918" y="202" font-family="Georgia" font-size="38" fill="${b}">0</text>`;
  s += `<text x="1048" y="175" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="${b}">2a &lt; 1</text>`;
  s += `<line x1="558" y1="235" x2="1102" y2="235" stroke="#8a938f" stroke-width="2" opacity=".55"/>`;
  s += `<text x="830" y="278" text-anchor="middle" font-family="Georgia" font-size="27" fill="#e7e5e4">powered identity: ratio = (k/n)<tspan baseline-shift="super" font-size="17">m</tspan></text>`;
  s += `<text x="830" y="323" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="${a}">LITERAL BRANCH REFUTED · NORMALISED BRANCH OPEN</text>`;
  return s;
};

/* Free-by-cyclic BNS family: a labelled m=4 weighted-chord schematic on the
   left and the corresponding five-wall character-space fan on the right.
   The fan is intentionally not coloured by alleged Out-orbits: the release
   proves only a growing lower bound, not an exact orbit classification. */
art['unbounded-bns-component-orbits'] = (a, b) => {
  let s = '';
  const vertices = [
    [250, 62], [405, 150], [350, 316], [150, 316], [95, 150]
  ];
  for (let i = 0; i < vertices.length; i += 1) {
    const [x1, y1] = vertices[i];
    const [x2, y2] = vertices[(i + 1) % vertices.length];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e7e5e4" stroke-width="4" opacity=".58"/>`;
  }
  for (const [target, weight, lx, ly] of [[2, 2, 282, 176], [3, 3, 205, 210], [4, 4, 166, 154]]) {
    const [x1, y1] = vertices[0];
    const [x2, y2] = vertices[target];
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${b}" stroke-width="4" stroke-dasharray="10 7" opacity=".9"/>`;
    s += `<circle cx="${lx}" cy="${ly}" r="14" fill="#151a1e" stroke="${b}" stroke-width="2"/><text class="og-hide" x="${lx}" y="${ly + 5}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="${b}">${weight}</text>`;
  }
  vertices.forEach(([x, y], i) => {
    s += `<circle cx="${x}" cy="${y}" r="23" fill="#151a1e" stroke="${i === 0 ? b : a}" stroke-width="4"/>`;
    s += `<text class="og-hide" x="${x}" y="${y + 6}" text-anchor="middle" font-family="Georgia" font-size="19" fill="#e7e5e4">v<tspan baseline-shift="sub" font-size="12">${i}</tspan></text>`;
  });
  s += `<text class="og-hide" x="250" y="382" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">m = 4 WEIGHTED-CHORD SCHEMATIC</text>`;

  s += `<rect x="520" y="42" width="630" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="835" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">m = 4 CHARACTER-SPACE FAN</text>`;
  const cx = 625, cy = 201;
  for (const [dx, dy] of [[0, 116], [42, 116], [82, 116], [116, 105], [144, 80]]) {
    s += `<line x1="${cx - dx}" y1="${cy - dy}" x2="${cx + dx}" y2="${cy + dy}" stroke="${a}" stroke-width="3" opacity=".8"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="7" fill="${b}"/>`;
  s += `<text class="og-hide" x="625" y="340" text-anchor="middle" font-family="Georgia" font-size="22" fill="#e7e5e4">x + iy = 0,  0 ≤ i ≤ 4</text>`;
  s += `<line x1="790" y1="105" x2="790" y2="322" stroke="#8a938f" stroke-width="2" opacity=".5"/>`;
  s += `<text class="og-hide" x="850" y="135" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">GENERAL FAMILY</text>`;
  s += `<text class="og-hide" x="850" y="181" text-anchor="middle" font-family="Georgia" font-size="27" fill="${a}">m+1 walls</text>`;
  s += `<text class="og-hide" x="850" y="225" text-anchor="middle" font-family="Georgia" font-size="27" fill="#e7e5e4">2m+2 components</text>`;
  s += `<text class="og-hide" x="850" y="269" text-anchor="middle" font-family="Georgia" font-size="27" fill="${b}">≥ m+1 Out-orbits</text>`;
  s += `<text class="og-hide" x="850" y="308" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">EXACT ORBIT COUNT OPEN</text>`;
  return s;
};

/* Degree-independent rhombus criterion: the ternary coefficient triangle and
   one elementary rhombus sit apart from three higher-dimensional outcomes.
   The open 4--6 normalized cases remain visually central rather than being
   swallowed by the coordinate-face and Fano obstructions. */
art['degree-independent-rhombus-criterion'] = (a, b) => {
  let s = '';
  const ox = 64, oy = 326, dx = 58, dy = 54;
  const nodes = [];
  for (let row = 0; row < 6; row += 1) {
    for (let col = 0; col <= row; col += 1) {
      const x = ox + (5 - row) * dx / 2 + col * dx;
      const y = oy - (5 - row) * dy;
      nodes.push([x, y]);
      s += `<circle cx="${x}" cy="${y}" r="7" fill="${row === 3 && (col === 1 || col === 2) ? b : a}" opacity="${0.48 + row * 0.08}"/>`;
    }
  }
  for (let row = 1; row < 6; row += 1) {
    for (let col = 0; col < row; col += 1) {
      const x = ox + (5 - row) * dx / 2 + col * dx;
      const y = oy - (5 - row) * dy;
      s += `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y}" stroke="#8a938f" stroke-width="2" opacity=".32"/>`;
      s += `<line x1="${x}" y1="${y}" x2="${x + dx / 2}" y2="${y - dy}" stroke="#8a938f" stroke-width="2" opacity=".32"/>`;
      s += `<line x1="${x + dx}" y1="${y}" x2="${x + dx / 2}" y2="${y - dy}" stroke="#8a938f" stroke-width="2" opacity=".32"/>`;
    }
  }
  const rx = ox + dx, ry = oy - 2 * dy;
  s += `<path d="M ${rx} ${ry} L ${rx + dx / 2} ${ry - dy} L ${rx + 3 * dx / 2} ${ry - dy} L ${rx + dx} ${ry} Z" fill="${b}" fill-opacity=".12" stroke="${b}" stroke-width="5"/>`;
  s += `<text class="og-hide" x="238" y="374" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">TERNARY COEFFICIENT HIVE</text>`;
  s += `<rect x="378" y="72" width="250" height="248" rx="22" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="503" y="112" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">EVERY DEGREE d</text>`;
  s += `<text x="503" y="188" text-anchor="middle" font-family="Georgia" font-size="51" fill="${a}">Q ≥ 3</text>`;
  s += `<path d="M 428 215 H 578" stroke="${b}" stroke-width="3" stroke-dasharray="9 7"/>`;
  s += `<text class="og-hide" x="503" y="258" text-anchor="middle" font-family="Georgia" font-size="26" fill="#e7e5e4">real-stable</text>`;
  s += `<text class="og-hide" x="503" y="292" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="${b}">UNREFEREED CANDIDATE</text>`;

  s += `<rect x="668" y="48" width="472" height="304" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="904" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">HIGHER-DIMENSIONAL READINGS</text>`;
  const rows = [
    { y: 130, left: 'coordinate faces', right: 'NO FINITE FACTOR', colour: b },
    { y: 202, left: 'normalized m = 4,5,6', right: 'OPEN', colour: a },
    { y: 274, left: 'normalized m ≥ 7', right: 'FANO BOUNDARY', colour: b }
  ];
  for (const row of rows) {
    s += `<rect x="704" y="${row.y - 28}" width="400" height="56" rx="12" fill="#0e1215" stroke="${row.colour}" stroke-width="2" opacity=".98"/>`;
    s += `<text class="og-hide" x="730" y="${row.y + 6}" font-family="Georgia" font-size="20" fill="#e7e5e4">${row.left}</text>`;
    s += `<text class="og-hide" x="1078" y="${row.y + 5}" text-anchor="end" font-family="ui-monospace,monospace" font-size="14" fill="${row.colour}">${row.right}</text>`;
  }
  return s;
};

/* Fisk deletion interlacing through five: two negative-root lines alternate
   strictly at left, the five positive Bezout-minor streams form a certificate
   ladder in the centre, and the degree-six/all-degree frontier remains open at
   right.  The image encodes the finite theorem without implying universal
   preservation. */
art['fisk-toeplitz-deletion-interlacing-through-five'] = (a, b) => {
  let s = '';
  s += `<line x1="72" y1="142" x2="474" y2="142" stroke="#8a938f" stroke-width="3" opacity=".72"/>`;
  s += `<line x1="110" y1="252" x2="436" y2="252" stroke="#8a938f" stroke-width="3" opacity=".72"/>`;
  const largeRoots = [96, 178, 260, 342, 424];
  const smallRoots = [137, 219, 301, 383];
  for (const x of largeRoots) s += `<circle cx="${x}" cy="142" r="12" fill="${a}"/>`;
  for (const x of smallRoots) s += `<circle cx="${x}" cy="252" r="10" fill="${b}"/>`;
  for (let i = 0; i < smallRoots.length; i += 1) {
    s += `<path d="M ${largeRoots[i] + 14} 155 L ${smallRoots[i]} 238 L ${largeRoots[i + 1] - 14} 155" fill="none" stroke="#e7e5e4" stroke-width="2" opacity=".38"/>`;
  }
  s += `<text class="og-hide" x="273" y="102" text-anchor="middle" font-family="Georgia" font-size="24" fill="#e7e5e4">F<tspan baseline-shift="sub" font-size="15">(X,y)</tspan> · five roots</text>`;
  s += `<text class="og-hide" x="273" y="296" text-anchor="middle" font-family="Georgia" font-size="24" fill="#e7e5e4">F<tspan baseline-shift="sub" font-size="15">X</tspan> · strict deletion interlacing</text>`;
  s += `<text class="og-hide" x="273" y="350" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="${a}">ALL ROOTS SIMPLE AND NEGATIVE</text>`;

  s += `<rect x="512" y="42" width="330" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="677" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">DEGREE-FIVE BEZOUT MINORS</text>`;
  const counts = ['15', '771', '8,790', '29,460', '22,156'];
  for (let i = 0; i < counts.length; i += 1) {
    const y = 118 + i * 45;
    const width = 62 + i * 42;
    s += `<rect x="552" y="${y}" width="${width}" height="27" rx="7" fill="${i === 4 ? b : a}" opacity="${0.48 + i * 0.1}"/>`;
    s += `<text class="og-hide" x="806" y="${y + 20}" text-anchor="end" font-family="ui-monospace,monospace" font-size="15" fill="#e7e5e4">Δ${i + 1} · ${counts[i]}</text>`;
  }
  s += `<text class="og-hide" x="677" y="340" text-anchor="middle" font-family="Georgia" font-size="24" fill="${b}">61,192 positive terms</text>`;

  s += `<rect x="882" y="42" width="266" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  const frontier = [
    { y: 105, label: 'n ≤ 5', value: 'PROVED', colour: a },
    { y: 190, label: 'n = 6', value: 'MINORS 1–3', colour: b },
    { y: 275, label: 'all n', value: 'OPEN', colour: b }
  ];
  for (const row of frontier) {
    s += `<text class="og-hide" x="914" y="${row.y}" font-family="Georgia" font-size="25" fill="#e7e5e4">${row.label}</text>`;
    s += `<text class="og-hide" x="1116" y="${row.y}" text-anchor="end" font-family="ui-monospace,monospace" font-size="14" fill="${row.colour}">${row.value}</text>`;
    s += `<line x1="914" y1="${row.y + 18}" x2="1116" y2="${row.y + 18}" stroke="${row.colour}" stroke-width="2" opacity=".55"/>`;
  }
  s += `<text class="og-hide" x="1015" y="334" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">ZERO BOUNDARY OPEN</text>`;
  return s;
};

/* Factorial-spike separation: the left panel shows increasingly tall native
   width generators; the right panel keeps every finite component boxed while
   the compatible FI-ideal chain continues beyond every chosen width. */
art['factorial-spikes-fi-noetherianity'] = (a, b) => {
  let s = '';
  s += `<rect x="46" y="42" width="500" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="296" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">NATIVE-WIDTH FACTORIAL SPIKES</text>`;
  const spikes = [
    { x: 112, width: 2, exp: '2', height: 66 },
    { x: 242, width: 3, exp: '6', height: 118 },
    { x: 382, width: 4, exp: '24', height: 208 }
  ];
  for (const spike of spikes) {
    for (let j = 0; j < spike.width - 1; j += 1) {
      s += `<rect x="${spike.x + j * 18}" y="310" width="12" height="18" rx="3" fill="#e7e5e4" opacity=".55"/>`;
    }
    const peakX = spike.x + (spike.width - 1) * 18 + 10;
    s += `<rect x="${peakX}" y="${328 - spike.height}" width="22" height="${spike.height}" rx="5" fill="${jColor(spike.width, a, b)}" opacity=".94"/>`;
    s += `<text class="og-hide" x="${peakX + 11}" y="${316 - spike.height}" text-anchor="middle" font-family="Georgia" font-size="19" fill="${spike.width === 4 ? b : a}">${spike.exp}</text>`;
    s += `<text class="og-hide" x="${peakX + 11}" y="350" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">r=${spike.width}</text>`;
  }
  s += `<path d="M 438 185 H 505" stroke="${b}" stroke-width="4" stroke-dasharray="9 7"/><path d="M 492 173 L 510 185 L 492 197" fill="none" stroke="${b}" stroke-width="4"/>`;

  s += `<rect x="584" y="42" width="570" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="869" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">LOCAL FINITENESS · GLOBAL NON-STABILIZATION</text>`;
  for (let i = 0; i < 4; i += 1) {
    const x = 626 + i * 78;
    const h = 52 + i * 28;
    s += `<rect x="${x}" y="${276 - h}" width="54" height="${h}" rx="8" fill="none" stroke="${a}" stroke-width="3" opacity="${0.52 + i * 0.1}"/>`;
    s += `<text class="og-hide" x="${x + 27}" y="305" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">A${i + 2}</text>`;
  }
  s += `<text class="og-hide" x="782" y="340" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">each component affine</text>`;
  s += `<line x1="958" y1="130" x2="1108" y2="130" stroke="${b}" stroke-width="4"/>`;
  for (let i = 0; i < 5; i += 1) {
    const x = 968 + i * 30;
    s += `<circle cx="${x}" cy="130" r="${7 + i}" fill="${i === 4 ? b : a}"/>`;
  }
  s += `<path d="M 1095 118 L 1113 130 L 1095 142" fill="none" stroke="${b}" stroke-width="4"/>`;
  s += `<text class="og-hide" x="1034" y="180" text-anchor="middle" font-family="Georgia" font-size="25" fill="${b}">J₂ ⊊ J₃ ⊊ J₄ ⊊ ···</text>`;
  s += `<text class="og-hide" x="1034" y="224" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#8a938f">ONE NEW ORBIT PER WIDTH</text>`;
  return s;
};

function jColor(width, a, b) { return width === 4 ? b : a; }

/* HC4 structural reductions: repeated conic at left, tangent/secant split in
   the middle, and a sparse 16-column kernel slice entering a large row block. */
art['hc4-five-support-structural-reductions'] = (a, b) => {
  let s = '';
  s += `<ellipse cx="220" cy="200" rx="145" ry="112" fill="none" stroke="${a}" stroke-width="4" opacity=".9"/>`;
  s += `<ellipse cx="220" cy="200" rx="116" ry="89" fill="none" stroke="${a}" stroke-width="2" opacity=".5"/>`;
  for (let k = 0; k < 5; k += 1) {
    const t = -1.05 + k * .52;
    const x = 220 + 145 * Math.cos(t), y = 200 + 112 * Math.sin(t);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${k === 4 ? b : '#e7e5e4'}" opacity=".95"/>`;
  }
  s += `<path d="M 385 200 C 455 200 470 112 535 112 M 385 200 C 455 200 470 288 535 288" fill="none" stroke="#8a938f" stroke-width="3" opacity=".7"/>`;
  s += `<circle cx="535" cy="112" r="15" fill="${a}"/><circle cx="535" cy="288" r="15" fill="${b}"/>`;
  s += `<path d="M 550 112 H 660" stroke="${a}" stroke-width="5"/><path d="M 550 288 H 660" stroke="${b}" stroke-width="5" stroke-dasharray="12 8"/>`;
  const ox = 710, oy = 54, cell = 13;
  for (let row = 0; row < 23; row += 1) for (let col = 0; col < 28; col += 1) {
    const active = ((row * 17 + col * 11 + 3) % 31) < 4;
    if (active) s += `<rect x="${ox + col * cell}" y="${oy + row * cell}" width="8" height="8" rx="2" fill="#e7e5e4" opacity=".22"/>`;
  }
  for (let col = 0; col < 16; col += 1) {
    const x = ox + 42 + col * 17;
    s += `<line x1="${x}" y1="78" x2="${x}" y2="330" stroke="${col === 0 ? b : a}" stroke-width="3" opacity="${col === 0 ? .95 : .55}"/>`;
  }
  s += `<text class="og-hide" x="220" y="365" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">five supports excluded</text>`;
  s += `<text class="og-hide" x="535" y="82" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="${a}">TANGENT CLOSED</text>`;
  s += `<text class="og-hide" x="535" y="340" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="${b}">SECANT OPEN</text>`;
  s += `<text class="og-hide" x="892" y="365" text-anchor="middle" font-family="Georgia" font-size="20" fill="#e7e5e4">16 rational source syzygies</text>`;
  return s;
};

/* Four-term-AP Ramsey diameter 36: the exact interval and Graham witness sit
   above a certificate-backed 26-versus-27 boundary. Missing witness positions
   are hollow rather than coloured, so the art does not suggest a valid
   red-blue colouring of the non-2-colourable set. */
art['ap4-ramsey-diameter-36'] = (a, b) => {
  let s = '';
  const graham = new Set([1, 4, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18,
    19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 31, 34, 37]);
  const x0 = 72, x1 = 1128, y = 92;
  const px = n => x0 + (n - 1) * (x1 - x0) / 36;
  s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#8a938f" stroke-width="3" opacity=".58"/>`;
  for (let n = 1; n <= 37; n += 1) {
    const x = px(n).toFixed(1);
    if (graham.has(n)) {
      s += `<circle cx="${x}" cy="${y}" r="7" fill="${a}" opacity=".95"/>`;
    } else {
      s += `<circle cx="${x}" cy="${y}" r="5" fill="#151a1e" stroke="#8a938f" stroke-width="2" opacity=".9"/>`;
    }
  }
  for (const n of [1, 4, 7, 10]) {
    const x = px(n).toFixed(1);
    s += `<line x1="${x}" y1="${y + 10}" x2="${x}" y2="132" stroke="${b}" stroke-width="3" opacity=".8"/>`;
  }
  s += `<path d="M ${px(1).toFixed(1)} 135 H ${px(10).toFixed(1)}" stroke="${b}" stroke-width="3" stroke-dasharray="7 6"/>`;
  s += `<text class="og-hide" x="${x0}" y="58" font-family="ui-monospace,monospace" font-size="14" fill="#8a938f">[1,37] · GRAHAM'S 27 SELECTED POSITIONS</text>`;
  s += `<text class="og-hide" x="${x0}" y="126" font-family="Georgia" font-size="16" fill="#e7e5e4">1</text>`;
  s += `<text class="og-hide" x="${x1}" y="126" text-anchor="end" font-family="Georgia" font-size="16" fill="#e7e5e4">37</text>`;

  s += `<rect x="72" y="158" width="486" height="176" rx="22" fill="#151a1e" stroke="${b}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="315" y="198" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#8a938f">LOWER CERTIFICATE</text>`;
  s += `<text x="315" y="258" text-anchor="middle" font-family="Georgia" font-size="44" fill="${b}">26 impossible</text>`;
  s += `<text class="og-hide" x="315" y="302" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4">1,579 VARS · 5,761 CLAUSES · 2,012 CUTS</text>`;

  s += `<path d="M 578 246 H 626" stroke="#e7e5e4" stroke-width="4" opacity=".62"/><path d="M 614 234 L 632 246 L 614 258" fill="none" stroke="#e7e5e4" stroke-width="4" opacity=".62"/>`;

  s += `<rect x="652" y="158" width="476" height="176" rx="22" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="890" y="198" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#8a938f">UPPER CERTIFICATE</text>`;
  s += `<text x="890" y="258" text-anchor="middle" font-family="Georgia" font-size="44" fill="${a}">27 witnessed</text>`;
  s += `<text class="og-hide" x="890" y="302" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#e7e5e4">98 PROGRESSIONS · SEPARATE DRAT PROOF</text>`;

  s += `<text class="og-hide" x="600" y="376" text-anchor="middle" font-family="Georgia" font-size="25" fill="#e7e5e4">v₂,₄([37]) = 27</text>`;
  s += `<text class="og-hide" x="1096" y="376" text-anchor="end" font-family="ui-monospace,monospace" font-size="14" fill="${b}">W*(4) OPEN</text>`;
  return s;
};

/* Fixed-d FI_d coherence obstruction: a growing family of bidiagonal
   Toeplitz blocks feeds one rank-one syzygy into every new degree. */
art['fixed-d-toeplitz-obstruction'] = (a, b) => {
  let s = '';
  s += `<rect x="54" y="42" width="650" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="379" y="80" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">BIDIAGONAL BLOCKS FROM TWO COLORS</text>`;
  for (let block = 0; block < 3; block += 1) {
    const rows = block + 2, cols = rows + 1;
    const ox = 92 + block * 202, oy = 112;
    s += `<text class="og-hide" x="${ox + 72}" y="105" text-anchor="middle" font-family="Georgia" font-size="18" fill="#e7e5e4">A${rows}</text>`;
    for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) {
      const active = col === row || col === row + 1;
      if (!active) continue;
      const colour = col === row ? a : b;
      s += `<rect x="${ox + col * 30}" y="${oy + row * 38}" width="24" height="24" rx="5" fill="${colour}" opacity="${(.86 - block * .08).toFixed(2)}"/>`;
    }
    s += `<path d="M ${ox - 12} ${oy - 10} h -10 v ${rows * 38 + 2} h 10 M ${ox + cols * 30 + 2} ${oy - 10} h 10 v ${rows * 38 + 2} h -10" fill="none" stroke="#8a938f" stroke-width="2" opacity=".58"/>`;
  }
  s += `<path d="M 734 82 C 790 82 790 112 824 112 L 824 316" fill="none" stroke="#8a938f" stroke-width="3" opacity=".58"/>`;
  s += `<rect x="790" y="42" width="356" height="316" rx="24" fill="#151a1e" stroke="${b}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="968" y="80" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">MINIMAL SYZYGY DEGREE</text>`;
  const bars = [2, 3, 4, 5, 6];
  for (let i = 0; i < bars.length; i += 1) {
    const y = 110 + i * 44, width = 38 + i * 42;
    s += `<text class="og-hide" x="824" y="${y + 17}" font-family="Georgia" font-size="18" fill="#e7e5e4">r=${i + 1}</text>`;
    s += `<rect x="872" y="${y}" width="${width}" height="22" rx="5" fill="${i % 2 ? b : a}" opacity=".86"/>`;
    s += `<text class="og-hide" x="${884 + width}" y="${y + 17}" font-family="ui-monospace,monospace" font-size="14" fill="${i % 2 ? b : a}">${bars[i]}</text>`;
  }
  s += `<text class="og-hide" x="968" y="340" text-anchor="middle" font-family="Georgia" font-size="22" fill="${b}">Tor₁ is unbounded</text>`;
  return s;
};

/* Sharp Schubert-surface obstruction: the connected four-vertex path passes
   the Cohen--Macaulay gate but stops at the complete-multipartite gate. */
art['sharp-four-factor-cohen-macaulay-obstruction'] = (a, b) => {
  let s = '';
  s += `<rect x="52" y="42" width="500" height="316" rx="24" fill="#151a1e" stroke="${a}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="302" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">THE ACTIVE GRAPH</text>`;
  const nodes = [118, 238, 358, 478];
  for (let i = 0; i < nodes.length - 1; i += 1) {
    s += `<line x1="${nodes[i]}" y1="182" x2="${nodes[i + 1]}" y2="182" stroke="${a}" stroke-width="7" opacity=".88"/>`;
  }
  for (let i = 0; i < nodes.length; i += 1) {
    const colour = i === 1 || i === 2 ? b : a;
    s += `<circle cx="${nodes[i]}" cy="182" r="25" fill="#151a1e" stroke="${colour}" stroke-width="6"/>`;
    s += `<text class="og-hide" x="${nodes[i]}" y="190" text-anchor="middle" font-family="Georgia" font-size="24" fill="#e7e5e4">${i + 1}</text>`;
  }
  s += `<text class="og-hide" x="302" y="252" text-anchor="middle" font-family="Georgia" font-size="29" fill="#e7e5e4">P₄ is connected</text>`;
  s += `<text class="og-hide" x="302" y="298" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="${a}">X₁₂ ∪ X₂₃ ∪ X₃₄</text>`;
  s += `<text class="og-hide" x="302" y="332" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">4 FACTORS · 3 COMPONENTS</text>`;

  s += `<rect x="590" y="42" width="558" height="316" rx="24" fill="#151a1e" stroke="${b}" stroke-width="2.5" opacity=".96"/>`;
  s += `<text class="og-hide" x="869" y="84" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" fill="#8a938f">TWO EXACT GRAPH TESTS</text>`;
  s += `<rect x="632" y="108" width="474" height="84" rx="16" fill="${a}" opacity=".11" stroke="${a}" stroke-width="2"/>`;
  s += `<text class="og-hide" x="662" y="143" font-family="Georgia" font-size="23" fill="#e7e5e4">connected</text>`;
  s += `<text class="og-hide" x="1070" y="143" text-anchor="end" font-family="ui-monospace,monospace" font-size="15" fill="${a}">COHEN–MACAULAY ✓</text>`;
  s += `<text class="og-hide" x="662" y="174" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">Stanley–Reisner · Reisner criterion</text>`;
  s += `<rect x="632" y="212" width="474" height="96" rx="16" fill="${b}" opacity=".10" stroke="${b}" stroke-width="2"/>`;
  s += `<text class="og-hide" x="662" y="247" font-family="Georgia" font-size="23" fill="#e7e5e4">not complete multipartite</text>`;
  s += `<text class="og-hide" x="1070" y="247" text-anchor="end" font-family="ui-monospace,monospace" font-size="15" fill="${b}">DEFORMATION ✕</text>`;
  s += `<text class="og-hide" x="662" y="278" font-family="ui-monospace,monospace" font-size="13" fill="#8a938f">rank-two basis exchange fails</text>`;
  s += `<text class="og-hide" x="869" y="338" text-anchor="middle" font-family="Georgia" font-size="22" fill="${b}">sharp in factors and components</text>`;
  return s;
};

/* Quartic powers: an isolated identity exponent, a failure gap and a sharp
   closed successful tail. Positions are schematic, not a numerical axis. */
art['sharp-quartic-hadamard-powers'] = (a, b) => {
  let s = `<text class="og-hide" x="66" y="64" font-family="ui-monospace,monospace" font-size="16" fill="#e7e5e4">ORDINARY COEFFICIENT POWERS · QUARTICS</text>`;
  s += `<text class="og-hide" x="1134" y="64" text-anchor="end" font-family="ui-monospace,monospace" font-size="14" fill="${b}">UNREFEREED CANDIDATE</text>`;
  s += `<line x1="88" y1="220" x2="1116" y2="220" stroke="#8a938f" stroke-width="2"/>`;
  s += `<line x1="304" y1="220" x2="562" y2="220" stroke="${b}" stroke-width="7" stroke-dasharray="9 12"/>`;
  s += `<line x1="588" y1="220" x2="1100" y2="220" stroke="${a}" stroke-width="10"/>`;
  s += `<path d="M 1094 205 L 1118 220 L 1094 235" fill="none" stroke="${a}" stroke-width="8"/>`;
  s += `<circle cx="278" cy="220" r="13" fill="${a}"/><circle cx="588" cy="220" r="13" fill="${a}"/>`;
  s += `<text x="278" y="180" text-anchor="middle" font-family="Georgia" font-size="38" fill="#e7e5e4">1</text>`;
  s += `<text x="588" y="180" text-anchor="middle" font-family="Georgia" font-size="38" fill="#e7e5e4">p*</text>`;
  s += `<text class="og-hide" x="430" y="272" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="${b}">FAILURE FOR SOME INPUTS</text>`;
  s += `<text class="og-hide" x="850" y="272" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" fill="${a}">EVERY INPUT PRESERVED</text>`;
  s += `<text class="og-hide" x="850" y="155" text-anchor="middle" font-family="Georgia" font-size="34" fill="${a}">p* ≈ 1.147720381</text>`;
  s += `<text class="og-hide" x="600" y="352" text-anchor="middle" font-family="Georgia" font-size="28" fill="#e7e5e4">6<tspan baseline-shift="super" font-size="18">p*</tspan> − 2 · 4<tspan baseline-shift="super" font-size="18">p*</tspan> + 2 = 0</text>`;
  return s;
};

const palette = {
  'gaussian-pnp-stability':['#f2a3b8','#9fd3ff'],
  'hidden-architecture-exact-signal':['#a9ebd3','#f2a3b8'],
  'spectrally-negative-resetting-extremes':['#ffcf7a','#9fd3ff'],
  'initialisation-dependent-fixation':['#ffcf7a','#9fd3ff'],
  'sis-reconstruction-continuation':['#76dec7','#ffbf69'],
  'sharp-shannon-window-law':['#ffd36e','#ff9f80'],
  'periodic-regulation-budget-monotonicity':['#a9ebd3','#ffc184'],
  'waiting-time-entropy-bound-counterexamples':['#9fd0ff','#ffc184'],
  'levy-qsd-exponential-moments-restart':['#9fd0ff','#ffd36e'],
  'mprk-nonnegative-two-cycles':['#ffc184','#a9ebd3'],
  'pass-and-swap-bounded-swaps':['#ffd36e','#a9ebd3'],
  'williamson-order-transfer':['#a9ebd3','#ffc184'],
  'processor-sharing-freshness':['#a9ebd3','#ffc184'],
  'algebraic-extinction-compartments':['#a9ebd3','#ffc184'],
  'sharp-logconcave-moment-comparison': require('./mrtt-art').colors,
  'inclusion-link-chernoff-concentration': require('./inclusion-link-chernoff-art').colors,
  'debt-disclosure-bounds': ['#f3c16b', '#e59b9c'],
  'wales-20mph-attribution-manuscript': ['#f2c46f', '#e79a8a'],
  'two-colour-overpartition-congruences': ['#f5cd82', '#d28d83'],
  'steady-stream-power-landscapes': ['#65ddd0', '#f6c76d'],
  'cooper-spencer-temporal-unimodality': ['#2dd4bf', '#fbbf24'],
  'quartic-inverse-coefficients': ['#89c8ad', '#dab583'],
  'two-class-transposition-profiles': ['#a78bfa', '#2dd4bf'],
  'sharp-bilagrangian-smoothness': ['#2dd4bf', '#fbbf24'],
  'biased-transposition-profile-counterexample': ['#a78bfa', '#2dd4bf'],
  'moment-ideals-unbounded-generator-degrees': ['#2dd4bf', '#fbbf24'],
  'bounded-product-transposition-cutoff': ['#38bdf8', '#fbbf24'],
  'symmetric-determinantal-hilbert-threshold': ['#2dd4bf', '#fbbf24'],
  'six-dimensional-zonoid-counterexample': ['#38bdf8', '#fbbf24'],
  'three-coloured-paths-partial-results': ['#38bdf8', '#fbbf24'],
  'sharp-local-minor-ratios': ['#5eead4', '#fbbf24'],
  'triangulated-graph-product-picard': ['#6ee7b7', '#fbbf24'],
  'symmetry-respecting-tree-torsors': ['#5eead4', '#c4a9ef'],
  'stable-power-concavity-gaussian-boundary': ['#5eead4', '#c4a9ef'],
  'essential-hurwitz-trace-formula': ['#60a5fa', '#fbbf24'],
  'symmetric-unimodality-free-convolution': ['#a78bfa', '#2dd4bf'],
  'affine-elementary-symmetric-total-nonnegativity': ['#58c4ad', '#e9bd76'],
  'hilbert-eight-points-reducedness': ['#58c4ad', '#e9bd76'],
  'dyck-transpositions-n-log-n': ['#38bdf8', '#fbbf24'],
  'rbm43-eight-point-obstruction': ['#2dd4bf', '#fbbf24'],
  'potts-censoring-counterexample': ['#2dd4bf', '#fbbf24'],
  'linear-nonbacktracking-jordan-growth': ['#38bdf8', '#fbbf24'],
  'sharp-quartic-hadamard-powers': ['#2dd4bf', '#fbbf24'],
  'rbm31-exact-kl-radius': ['#2dd4bf', '#f59e0b'],
  'exact-low-length-recht-re-inequalities': ['#2dd4bf', '#f59e0b'],
  'z20-equals-6': ['#818cf8', '#f472b6'],
  'vr2-k4-equals-20': ['#f87171', '#60a5fa'],
  'degree-difference-affine-slices': ['#34d399', '#fbbf24'],
  'exotic-affine-three-spheres': ['#a78bfa', '#f472b6'],
  'erdos-848-all-n': ['#fbbf24', '#38bdf8'],
  'reducible-incidence-divisors': ['#4ade80', '#c084fc'],
  'stocks-are-not-flows': ['#38bdf8', '#f59e0b'],
  'affine-diversification-fibres': ['#2dd4bf', '#fbbf24'],
  'finite-sample-affine-diversification': ['#2dd4bf', '#fbbf24'],
  'txgraffiti-c3-resolution': ['#2dd4bf', '#f472b6'],
  'txgraffiti-order48-successor': ['#38bdf8', '#f472b6'],
  'bilateral-deficiency-regular-dim': ['#2dd4bf', '#f472b6'],
  'cyclicity-loci-exponential-periods': ['#38bdf8', '#fbbf24'],
  'cyclicity-root-span-low-rank': ['#a78bfa', '#2dd4bf'],
  'cyclicity-support-fusion-atlas': ['#2dd4bf', '#fbbf24'],
  'certified-commitment-horizons': ['#2dd4bf', '#fbbf24'],
  'bordered-jacobian-foundations': ['#34d399', '#fbbf24'],
  'exact-smith-invariants-affine-determinant-lines': ['#34d399', '#c084fc'],
  'hahn-ewens-mixing-theorem': ['#38bdf8', '#f59e0b'],
  'smooth-point-certificates-polydegree-containments': ['#2dd4bf', '#f59e0b'],
  'certified-two-item-jrp': ['#2dd4bf', '#f59e0b'],
  'certified-three-item-jrp-gap': ['#2dd4bf', '#f59e0b'],
  'unique-answer-not-identified': ['#38bdf8', '#f59e0b'],
  'sfs-identifiability-audit': ['#f59e0b', '#38bdf8'],
  'wales-20mph-casualty-attribution': ['#2dd4bf', '#f59e0b']
  ,'full-e3-column-polydegree-conjecture': ['#2dd4bf', '#f59e0b']
  ,'full-e4-polydegree-column': ['#2dd4bf', '#f59e0b']
  ,'s6-extension-results-candidate': ['#38bdf8', '#f59e0b']
  ,'aggregation-without-sufficiency': ['#38bdf8', '#f59e0b']
  ,'frankl-concavity-obstruction': ['#2dd4bf', '#f59e0b']
  ,'furter-r3-through-299': ['#2dd4bf', '#f59e0b']
  ,'lps-structural-reductions': ['#2dd4bf', '#f59e0b']
  ,'o01d0-polar-fibre-structural-reductions': ['#38bdf8', '#f59e0b']
  ,'amplitude-modules-fused-support-bautin-bound': ['#2dd4bf', '#fbbf24']
  ,'odd-order-one-third-popular-differences': ['#38bdf8', '#f59e0b']
  ,'extremes-do-not-always-maximise': ['#38bdf8', '#f59e0b']
  ,'negative-square-energy-five-vertex-valley': ['#38bdf8', '#f59e0b']
  ,'four-point-inductive-cubical-excision': ['#2dd4bf', '#f59e0b']
  ,'four-element-rowmotion-periodicity': ['#a78bfa', '#f59e0b']
  ,'pure-tensor-analytic-rank-counterexample': ['#2dd4bf', '#f59e0b']
  ,'unbounded-bns-component-orbits': ['#38bdf8', '#f59e0b']
  ,'factorial-spikes-fi-noetherianity': ['#2dd4bf', '#f59e0b']
  ,'degree-independent-rhombus-criterion': ['#2dd4bf', '#f59e0b']
  ,'fisk-toeplitz-deletion-interlacing-through-five': ['#38bdf8', '#f59e0b']
  ,'hc4-five-support-structural-reductions': ['#2dd4bf', '#f59e0b']
  ,'ap4-ramsey-diameter-36': ['#2dd4bf', '#f59e0b']
  ,'sharp-four-factor-cohen-macaulay-obstruction': ['#2dd4bf', '#f59e0b']
  ,'fixed-d-toeplitz-obstruction': ['#38bdf8', '#f59e0b']
};

palette['biased-small-world-mixing'] = ['#2dd4bf', '#fbbf24'];
palette['unlinked-gamma-regression'] = ['#79d6c3', '#e9be78'];
palette['fano-plane-spectrum'] = ['#79d6c3', '#e9be78'];
// Reviewed image-led compositions supersede the historical slide-like covers.
const { motifs } = require('./art-direction');
for (const [slug, spec] of Object.entries(motifs)) {
  art[slug] = spec.draw;
  palette[slug] = spec.colors;
}
// Schematic overlapping physical images; not a numerical section of parameter space.
art['gk-shared-phosphatase-connectedness'] = (a,b) => `
<g fill="none" stroke-width="3">
<path d="M110 210 C170 40 365 35 420 185 C480 335 265 355 110 210Z" stroke="${a}" fill="${a}" fill-opacity=".10"/>
<path d="M1080 190 C990 30 820 65 770 210 C710 345 970 355 1080 190Z" stroke="${b}" fill="${b}" fill-opacity=".10"/>
<path d="M260 195 C390 195 460 95 570 170 C680 250 730 195 910 195" stroke="${a}" stroke-width="6"/>
<path d="M270 230 C410 300 495 215 600 190 C690 125 790 170 920 225" stroke="${b}" stroke-width="6"/>
<ellipse cx="590" cy="190" rx="70" ry="50" stroke="#eee9df" stroke-width="2"/>
</g><circle cx="585" cy="195" r="9" fill="#eee9df"/>
<g fill="${a}"><circle cx="200" cy="145" r="8"/><circle cx="320" cy="265" r="8"/></g>
<g fill="${b}"><circle cx="990" cy="140" r="8"/><circle cx="890" cy="275" r="8"/></g>`;
palette['gk-shared-phosphatase-connectedness'] = ['#79d6c3','#e9be78'];
// Five intersections, schematically spaced; not a numerical residual plot.
art['tcell-exactly-five'] = (a,b) => {
  let s = '<path d="M90 200 H1110" stroke="#e5ece7" stroke-opacity=".3" stroke-width="2"/>';
  const xs=[180,390,600,810,1020];
  s += '<path d="M90 95 C130 95 135 200 180 200 S240 310 285 310 S345 200 390 200 S450 90 495 90 S555 200 600 200 S660 310 705 310 S765 200 810 200 S870 90 915 90 S975 200 1020 200 S1070 305 1110 305" fill="none" stroke="'+a+'" stroke-width="5"/>';
  for (const x of xs) s += '<circle cx="'+x+'" cy="200" r="12" fill="'+b+'"/><circle cx="'+x+'" cy="200" r="26" fill="none" stroke="'+b+'" stroke-opacity=".35" stroke-width="2"/>';
  return s;
};
palette['tcell-exactly-five'] = ['#79d6c3','#e9be78'];
art['median-radius-obstructions'] = (a,b) => {
 let s='';
 const pt=(i,j)=>[250+95*i+35*j,280-55*j];
 for(let i=0;i<7;i++) for(let j=0;j<4;j++) {
  const [x,y]=pt(i,j);
  if(i<6){const [xx,yy]=pt(i+1,j);s+=`<path d="M${x} ${y} L${xx} ${yy}" stroke="${a}" stroke-width="2" opacity=".65"/>`;}
  if(j<3){const [xx,yy]=pt(i,j+1);s+=`<path d="M${x} ${y} L${xx} ${yy}" stroke="${a}" stroke-width="2" opacity=".65"/>`;}
  s+=`<circle cx="${x}" cy="${y}" r="4" fill="${a}"/>`;
 }
 for(const [i,j,dx,dy] of [[0,0,-30,9],[0,3,-28,-12],[6,0,30,9],[6,3,25,-12]]) {
  const [x,y]=pt(i,j);
  for(let k=1;k<=5;k++)s+=`<path d="M${x+(k-1)*dx} ${y+(k-1)*dy} L${x+k*dx} ${y+k*dy}" stroke="${b}" stroke-width="3"/><circle cx="${x+k*dx}" cy="${y+k*dy}" r="5" fill="${b}"/>`;
 }
 const [x,y]=pt(3,1);s+=`<circle cx="${x}" cy="${y}" r="12" fill="#f5f1e8"/>`;
 return s;
};
palette['median-radius-obstructions']=['#79d6c3','#e9be78'];
// Evolving reachable directions: schematic, not sampled process data.
art['wishart-reachable-noise'] = (a,b) => {
 let s='';
 for(let i=0;i<15;i++) {
  const t=i/14, x=160+870*t, y=295-195*t, rx=16+115*t, ry=6+56*t;
  s+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${-35+65*t} ${x} ${y})" fill="none" stroke="${i%3===0?b:a}" stroke-width="${i%3===0?3:1.5}" opacity="${.35+.55*t}"/>`;
 }
 s+=`<path d="M160 295 C370 265 560 215 1030 100" fill="none" stroke="${b}" stroke-width="3"/><circle cx="160" cy="295" r="8" fill="${b}"/>`;
 return s;
};
palette['wishart-reachable-noise']=['#8dcde0','#efc685'];
// Seven-compartment obstruction: input 1, outputs 5/6/7, leak 7.
art['catenary-placement-classification'] = (a,b) => {
 let s=''; const xs=[150,300,450,600,750,900,1050], y=205;
 for(let i=0;i<6;i++) { const l=xs[i]+30,r=xs[i+1]-30;
  s+=`<path d="M${l} ${y-10} H${r} l-10 -7 M${r} ${y+10} H${l} l10 7" fill="none" stroke="${a}" stroke-width="3"/>`; }
 for(let i=0;i<7;i++) s+=`<circle cx="${xs[i]}" cy="${y}" r="27" fill="${i>=4?b:'none'}" fill-opacity="${i>=4?.32:0}" stroke="${i>=4?b:a}" stroke-width="3"/>`;
 s+=`<path d="M150 92 V165 l-9 -12 M150 165 l9 -12" fill="none" stroke="${b}" stroke-width="4"/>`;
 for(const x of xs.slice(4)) s+=`<path d="M${x} 250 V294" stroke="${b}" stroke-width="3"/><circle cx="${x}" cy="307" r="10" fill="none" stroke="${b}" stroke-width="3"/>`;
 s+=`<path d="M1078 186 L1130 125 l-13 3 M1130 125 l-2 13" fill="none" stroke="${b}" stroke-width="3"/>`;
 return s;
};
palette['catenary-placement-classification']=['#8dcde0','#efc685'];
// Theorem 1: centered term-count boundary; boxes denote monomials, not roots.
art['casas-alvero-eight-term'] = (a,b) => {
 let s=`<g font-family="Arial, sans-serif"><text class="og-hide" x="65" y="57" fill="#edf3ee" font-size="27">CENTERED DEGREE TWENTY</text>`;
 for (const [y,n,color] of [[112,7,b],[245,8,a]]) {
  for(let i=0;i<n;i++) s+=`<rect x="${65+i*73}" y="${y}" width="54" height="54" rx="5" fill="${i===0?'#edf3ee':color}" fill-opacity="${y===112?.8:.14}" stroke="${i===0?'#edf3ee':color}" stroke-width="2"/>`;
 }
 s+=`<path d="M60 140 H565" stroke="#151a1e" stroke-width="4"/><text class="og-hide" x="700" y="132" fill="${b}" font-size="40">7 or fewer: excluded</text><text class="og-hide" x="700" y="170" fill="#cfddd8" font-size="22">under the CA conditions</text><text class="og-hide" x="700" y="280" fill="${a}" font-size="40">8+: unresolved here</text><text class="og-hide" x="65" y="348" fill="#cfddd8" font-size="24">One box = one nonzero monomial; the leading term counts.</text></g>`;
 return s;
};
palette['casas-alvero-eight-term']=['#86cdd5','#e9bf7d'];

// Left: counterexample order n (Theorem 7.1; KL + Brukhman before). Right: the Eulerian graph G8 of Section 8 with
// the weights forced on every losing density; the second condition fails at vertex 7 (1/8 < 1/4). Exact, not schematic.
art['seymour-second-neighbourhood-2delta3'] = (a,b) => {
 const g='#8a979c', t='#edf3ee';
 let s=`<defs><marker id="sey-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="${a}"/></marker></defs><g font-family="Arial, sans-serif">`;
 s+=`<text class="og-hide" x="70" y="72" fill="${t}" font-size="24">ORDER OF A COUNTEREXAMPLE</text>`;
 const x0=80, dx=58, y=200;
 s+=`<path d="M${x0-10} ${y} H${x0+8*dx+20}" stroke="${g}" stroke-width="2"/>`;
 for(let i=0;i<=8;i++){ const n=12+i, x=x0+i*dx;
  const c = n<=16 ? g : (n===17 ? b : a), fill = n<=16 ? g : (n===17 ? b : 'none');
  s+=`<circle cx="${x}" cy="${y}" r="${n===17?16:11}" fill="${fill}" fill-opacity="${n<=16?.5:(n===17?.9:0)}" stroke="${c}" stroke-width="3"/>`;
  s+=`<text x="${x}" y="${y+48}" text-anchor="middle" fill="${n===17?b:(n<=16?g:t)}" font-size="${n===17?26:21}">${n}</text>`; }
 s+=`<text class="og-hide" x="${x0}" y="${y-44}" fill="${g}" font-size="19">≤ 16: excluded before</text>`;
 s+=`<text class="og-hide" x="${x0+5*dx}" y="${y+92}" text-anchor="middle" fill="${b}" font-size="21">17: excluded here</text>`;
 s+=`<text class="og-hide" x="${x0+5*dx}" y="${y+118}" text-anchor="middle" fill="#cfddd8" font-size="17">379 LRAT proofs, two checkers</text>`;
 s+=`<text class="og-hide" x="${x0+7*dx}" y="${y-44}" text-anchor="middle" fill="${a}" font-size="19">18+: open</text>`;
 s+=`<path d="M600 60 V340" stroke="${g}" stroke-opacity=".35" stroke-width="2"/>`;
 const P={6:[690,200],2:[790,145],3:[790,255],7:[890,200],0:[990,120],4:[990,280],5:[845,68],1:[845,332]};
 const E=[[0,5],[1,6],[2,7],[3,7],[4,1],[5,6],[6,2],[6,3],[7,0],[7,4]];
 for(const [u,v] of E){ const [x1,y1]=P[u],[x2,y2]=P[v], L=Math.hypot(x2-x1,y2-y1), r=22;
  s+=`<path d="M${(x1+(x2-x1)*r/L).toFixed(1)} ${(y1+(y2-y1)*r/L).toFixed(1)} L${(x2-(x2-x1)*r/L).toFixed(1)} ${(y2-(y2-y1)*r/L).toFixed(1)}" stroke="${a}" stroke-width="2.5" marker-end="url(#sey-arr)"/>`; }
 for(const [v,[x,yy]] of Object.entries(P)){ const hot = v==='7', mid = v==='2'||v==='3', src = v==='6';
  s+=`<circle cx="${x}" cy="${yy}" r="19" fill="#151a1e" stroke="${hot||src||mid?b:a}" stroke-width="${hot?4:2.5}"/><text x="${x}" y="${yy+7}" text-anchor="middle" fill="${t}" font-size="20">${v}</text>`; }
 s+=`<text class="og-hide" x="690" y="248" text-anchor="middle" fill="${b}" font-size="17">1/8</text>`;
 s+=`<text class="og-hide" x="790" y="206" text-anchor="middle" fill="${b}" font-size="16">p₂+p₃ = 1/4</text>`;
 s+=`<text class="og-hide" x="1035" y="195" fill="${t}" font-size="18">every losing</text><text class="og-hide" x="1035" y="218" fill="${t}" font-size="18">density: 1/8 at</text><text class="og-hide" x="1035" y="241" fill="${t}" font-size="18">0, 1, 4, 5, 6, 7</text>`;
 s+=`<text class="og-hide" x="640" y="385" fill="${b}" font-size="19">second condition at 7: p₆ = 1/8 &lt; p₂ + p₃ = 1/4, so it fails</text>`;
 s+=`<text class="og-hide" x="640" y="42" fill="${t}" font-size="20">G₈ (girth 5): no distribution meets DeVos's conditions</text></g>`;
 return s;
};
palette['seymour-second-neighbourhood-2delta3']=['#86cdd5','#e9bf7d'];
// Davies–Levitin lens: exact disks |λ∓c|<2 at c=0.6 and the 260 computed non-real eigenvalues for n=1..24 (numpy/scipy generalised eig, offline).
art['davies-levitin-lens-conjecture'] = (a,b) => {
 const g='#8a979c', t='#edf3ee', S=85, ox=330, oy=200, cx=51.0, R=170;
 const P=[[330.0,132.0,1],[330.0,268.0,1],[283.6,174.3,3],[283.6,225.7,3],[376.4,174.3,3],[376.4,225.7,3],[245.0,182.8,4],[245.0,217.2,4],[415.0,182.8,4],[415.0,217.2,4],[330.0,163.0,4],[330.0,237.0,4],[295.6,172.2,5],[295.6,227.8,5],[364.4,172.2,5],[364.4,227.8,5],[267.1,196.1,6],[267.1,203.9,6],[330.0,173.2,6],[330.0,226.8,6],[392.9,196.1,6],[392.9,203.9,6],[225.0,194.1,7],[225.0,205.9,7],[435.0,194.1,7],[435.0,205.9,7],[258.0,189.8,8],[258.0,210.2,8],[309.5,183.9,8],[309.5,216.1,8],[402.0,189.8,8],[402.0,210.2,8],[350.5,183.9,8],[350.5,216.1,8],[240.6,195.3,9],[240.6,204.7,9],[287.5,184.8,9],[287.5,215.2,9],[419.4,195.3,9],[419.4,204.7,9],[330.0,178.5,9],[330.0,221.5,9],[372.5,184.8,9],[372.5,215.2,9],[217.2,197.5,10],[217.2,202.5,10],[268.7,190.6,10],[268.7,209.4,10],[311.5,181.1,10],[311.5,218.9,10],[442.8,197.5,10],[442.8,202.5,10],[348.5,181.1,10],[348.5,218.9,10],[391.3,190.6,10],[391.3,209.4,10],[240.1,197.3,11],[240.1,202.7,11],[293.7,188.9,11],[293.7,211.1,11],[419.9,197.3,11],[419.9,202.7,11],[330.0,181.7,11],[330.0,218.3,11],[366.3,188.9,11],[366.3,211.1,11],[431.5,197.5,12],[431.5,202.5,12],[228.5,197.5,12],[228.5,202.5,12],[262.7,196.2,12],[262.7,203.8,12],[397.3,196.2,12],[397.3,203.8,12],[314.8,191.4,12],[314.8,208.6,12],[345.2,191.4,12],[345.2,208.6,12],[249.4,193.9,13],[249.4,206.1,13],[283.5,191.8,13],[283.5,208.2,13],[410.6,193.9,13],[410.6,206.1,13],[316.9,188.7,13],[316.9,211.3,13],[343.1,188.7,13],[343.1,211.3,13],[376.5,191.8,13],[376.5,208.2,13],[269.4,192.0,14],[269.4,208.0,14],[301.8,188.0,14],[301.8,212.0,14],[390.6,192.0,14],[390.6,208.0,14],[330.0,184.4,14],[330.0,215.6,14],[358.2,188.0,14],[358.2,212.0,14],[287.9,190.5,15],[287.9,209.5,15],[317.3,185.5,15],[317.3,214.5,15],[342.7,185.5,15],[342.7,214.5,15],[372.1,190.5,15],[372.1,209.5,15],[238.2,196.1,16],[238.2,203.9,16],[304.5,189.7,16],[304.5,210.3,16],[330.0,185.7,16],[330.0,214.3,16],[421.8,196.1,16],[421.8,203.9,16],[355.5,189.7,16],[355.5,210.3,16],[254.4,195.2,17],[254.4,204.8,17],[405.6,195.2,17],[405.6,204.8,17],[318.9,191.0,17],[318.9,209.0,17],[341.1,191.0,17],[341.1,209.0,17],[245.4,197.5,18],[245.4,202.5,18],[269.9,194.0,18],[269.9,206.0,18],[414.6,197.5,18],[414.6,202.5,18],[295.8,193.7,18],[295.8,206.3,18],[390.1,194.0,18],[390.1,206.0,18],[320.4,191.6,18],[320.4,208.4,18],[339.6,191.6,18],[339.6,208.4,18],[364.2,193.7,18],[364.2,206.3,18],[231.0,197.3,19],[231.0,202.7,19],[260.3,195.8,19],[260.3,204.2,19],[284.5,192.6,19],[284.5,207.4,19],[308.9,190.2,19],[308.9,209.8,19],[429.0,197.3,19],[429.0,202.7,19],[330.0,187.7,19],[330.0,212.3,19],[399.7,195.8,19],[399.7,204.2,19],[351.1,190.2,19],[351.1,209.8,19],[375.5,192.6,19],[375.5,207.4,19],[220.3,199.3,20],[220.3,200.7,20],[244.4,197.7,20],[244.4,202.3,20],[274.5,195.1,20],[274.5,204.9,20],[439.7,199.3,20],[439.7,200.7,20],[298.0,191.4,20],[298.0,208.6,20],[415.6,197.7,20],[415.6,202.3,20],[320.3,188.1,20],[320.3,211.9,20],[339.7,188.1,20],[339.7,211.9,20],[385.5,195.1,20],[385.5,204.9,20],[362.0,191.4,20],[362.0,208.6,20],[212.5,199.4,21],[212.5,200.6,21],[237.3,197.7,21],[237.3,202.3,21],[257.6,197.8,21],[257.6,202.2,21],[287.9,195.3,21],[287.9,204.7,21],[310.3,190.8,21],[310.3,209.2,21],[330.0,188.2,21],[330.0,211.8,21],[447.5,199.4,21],[447.5,200.6,21],[422.7,197.7,21],[422.7,202.3,21],[402.4,197.8,21],[402.4,202.2,21],[349.7,190.8,21],[349.7,209.2,21],[372.1,195.3,21],[372.1,204.7,21],[226.0,198.0,22],[226.0,202.0,22],[249.8,196.3,22],[249.8,203.7,22],[270.2,196.5,22],[270.2,203.5,22],[434.0,198.0,22],[434.0,202.0,22],[410.2,196.3,22],[410.2,203.7,22],[389.8,196.5,22],[389.8,203.5,22],[300.4,199.0,22],[300.4,201.0,22],[321.2,191.5,22],[321.2,208.5,22],[338.8,191.5,22],[338.8,208.5,22],[359.6,199.0,22],[359.6,201.0,22],[217.4,198.9,23],[217.4,201.1,23],[262.1,195.6,23],[262.1,204.4,23],[282.2,194.9,23],[282.2,205.1,23],[442.6,198.9,23],[442.6,201.1,23],[303.1,195.2,23],[303.1,204.8,23],[397.9,195.6,23],[397.9,204.4,23],[322.6,193.8,23],[322.6,206.2,23],[337.4,193.8,23],[337.4,206.2,23],[377.8,194.9,23],[377.8,205.1,23],[356.9,195.2,23],[356.9,204.8,23],[231.5,198.2,24],[231.5,201.8,24],[273.9,195.0,24],[273.9,205.0,24],[293.6,193.5,24],[293.6,206.5,24],[313.1,191.7,24],[313.1,208.3,24],[428.5,198.2,24],[428.5,201.8,24],[330.0,189.9,24],[330.0,210.1,24],[386.1,195.0,24],[386.1,205.0,24],[346.9,191.7,24],[346.9,208.3,24],[366.4,193.5,24],[366.4,206.5,24]];
 let s=`<defs><clipPath id="dl-left"><circle cx="${ox-cx}" cy="${oy}" r="${R}"/></clipPath></defs><g font-family="Arial, sans-serif">`;
 s+=`<path d="M60 ${oy} H600 M${ox} 22 V378" stroke="${g}" stroke-opacity=".45" stroke-width="1.5"/>`;
 s+=`<circle cx="${ox+cx}" cy="${oy}" r="${R}" fill="${a}" fill-opacity=".16" clip-path="url(#dl-left)"/>`;
 for(const x of [ox-cx, ox+cx]) s+=`<circle cx="${x}" cy="${oy}" r="${R}" fill="none" stroke="${a}" stroke-width="2.5" opacity=".8"/><circle cx="${x}" cy="${oy}" r="3.5" fill="${a}"/>`;
 for(const [x,y,n] of P) s+=`<circle cx="${x}" cy="${y}" r="2.6" fill="${b}" fill-opacity="${(0.45+0.55*n/24).toFixed(2)}"/>`;
 s+=`<text class="og-hide" x="${ox-cx}" y="${oy+24}" text-anchor="middle" fill="${a}" font-size="16">−c</text><text class="og-hide" x="${ox+cx}" y="${oy+24}" text-anchor="middle" fill="${a}" font-size="16">+c</text>`;
 s+=`<text class="og-hide" x="${ox}" y="392" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="15">c = 0.6 · n = 1…24 · 260 computed eigenvalues</text>`;
 s+=`<text class="og-hide" x="880" y="100" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="34">Where the complex eigenvalues live</text>`;
 s+=`<text class="og-hide" x="880" y="175" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="29">Davies–Levitin lens: every n</text>`;
 s+=`<text class="og-hide" x="880" y="250" text-anchor="middle" fill="${b}" font-family="monospace" font-size="21">|λ − c| &lt; 2 and |λ + c| &lt; 2</text>`;
 s+=`<text class="og-hide" x="880" y="325" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text></g>`;
 return s;
};
palette['davies-levitin-lens-conjecture']=['#8fc9e8','#f0c27b'];

// Hilbert series of matrix invariants: exact ratio a_d / (free multi-trace count) for THREE generic n×n matrices,
// d = 1..16, n = 2, 3 (known series) and n = 4, 5 (series certified in this release). Values from the certified
// rational functions and the symmetric-group character formula (independent/matrix_characters.py). Exact, not schematic.
art['hilbert-series-matrix-septic-invariants'] = (a,b) => {
 const g='#8a979c', t='#edf3ee';
 const R={2:[1,1,.7436,.5814,.391,.2635,.1618,.0985,.0561,.0316,.017,.009,.0046,.0023,.0011,.0006],
  3:[1,1,1,.8837,.782,.6578,.5329,.4158,.3144,.2294,.1625,.1118,.0749,.0489,.0312,.0194],
  4:[1,1,1,1,.9474,.8972,.8247,.7457,.6563,.5665,.477,.3933,.3169,.2501,.1932,.1463],
  5:[1,1,1,1,1,.9775,.9532,.9171,.8733,.8205,.7609,.6956,.6269,.5566,.4868,.4194]};
 const x0=95, x1=575, y0=330, y1=70, X=d=>x0+(d-1)*(x1-x0)/15, Y=r=>y0-(y0-y1)*r;
 let s=`<g font-family="Arial, sans-serif">`;
 s+=`<path d="M${x0} ${y1-10} V${y0} H${x1+10}" stroke="${g}" stroke-width="2" fill="none"/>`;
 for(const r of [0,.5,1]) s+=`<path d="M${x0-6} ${Y(r)} H${x0}" stroke="${g}" stroke-width="2"/><text class="og-hide" x="${x0-12}" y="${Y(r)+6}" text-anchor="end" fill="${g}" font-size="16">${r}</text>`;
 for(const d of [1,4,5,8,12,16]) s+=`<text class="og-hide" x="${X(d)}" y="${y0+24}" text-anchor="middle" fill="${g}" font-size="16">${d}</text>`;
 s+=`<text class="og-hide" x="${(x0+x1)/2}" y="${y0+50}" text-anchor="middle" fill="#cfddd8" font-size="17">degree d</text>`;
 const col={2:g,3:g,4:a,5:b};
 for(const n of [2,3,4,5]){ const pts=R[n].map((r,i)=>`${X(i+1).toFixed(1)} ${Y(r).toFixed(1)}`).join(' L');
  s+=`<path d="M${pts}" fill="none" stroke="${col[n]}" stroke-width="${n>=4?4:2.5}" stroke-opacity="${n>=4?1:.7}"/>`;
  R[n].forEach((r,i)=>{ if(n>=4) s+=`<circle cx="${X(i+1).toFixed(1)}" cy="${Y(r).toFixed(1)}" r="3.6" fill="${col[n]}"/>`; });
  const L={2:[6,22],3:[10,-12],4:[16,6],5:[16,6]}[n], dl=L[0]; s+=`<text x="${X(dl)+8}" y="${Y(R[n][dl-1])+L[1]}" fill="${col[n]}" font-size="19">${n}×${n}</text>`; }
 s+=`<path d="M${X(5)} ${y1-4} V${y0}" stroke="${a}" stroke-dasharray="4 5" stroke-opacity=".6" stroke-width="1.5"/>`;
 s+=`<text class="og-hide" x="${X(5)+8}" y="${y1-10}" fill="${a}" font-size="15">4×4: first trace relations at d = 5</text>`;
 s+=`<text class="og-hide" x="70" y="42" fill="${t}" font-size="19">THREE MATRICES: invariants ÷ free trace words, by degree</text>`;
 s+=`<text class="og-hide" x="880" y="105" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="32">Invariants of k matrices</text>`;
 s+=`<text class="og-hide" x="880" y="165" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="25">4×4 for k = 3…10, and 5×5, k = 3</text>`;
 s+=`<text class="og-hide" x="880" y="228" text-anchor="middle" fill="${b}" font-family="monospace" font-size="19">least denominator = Berele's conjecture</text>`;
 s+=`<text class="og-hide" x="880" y="280" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">+ plane septics to degree 760</text>`;
 s+=`<text class="og-hide" x="880" y="335" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="17">UNREFEREED CANDIDATE</text></g>`;
 return s;
};
palette['hilbert-series-matrix-septic-invariants']=['#8fd0c0','#f0b77b'];

// Ternary forms of degree d: degree of the least denominator of the Hilbert series (filled bar) against the a priori
// torus (universal-denominator) bound used to certify it (outline). d = 5, 6 known (Bedratyuk-Xin); d = 7, 8, 9 new.
// Exact values from the release data (certify_ternary.py / pole_bounds.py). Not schematic.
art['hilbert-series-ternary-septic-octic-nonic'] = (a,b) => {
 const g='#8a979c', t='#edf3ee';
 const D=[[5,297,327],[6,230,248],[7,1386,1452],[8,2331,2433],[9,1393,1427]];
 const x0=110, y0=330, H=250, max=2500, Y=v=>y0-H*v/max, bw=58, gap=46;
 let s=`<g font-family="Arial, sans-serif">`;
 s+=`<path d="M${x0-10} ${y0} H${x0+5*(bw+gap)}" stroke="${g}" stroke-width="2"/>`;
 for(const v of [0,1000,2000]) s+=`<text class="og-hide" x="${x0-18}" y="${Y(v)+5}" text-anchor="end" fill="${g}" font-size="15">${v}</text><path d="M${x0-10} ${Y(v)} H${x0+5*(bw+gap)}" stroke="${g}" stroke-opacity=".15"/>`;
 D.forEach(([d,tr,bd],i)=>{ const x=x0+i*(bw+gap), c=d>=7?a:g;
  s+=`<rect x="${x}" y="${Y(bd)}" width="${bw}" height="${y0-Y(bd)}" fill="none" stroke="${d>=7?b:g}" stroke-width="2" stroke-dasharray="5 4"/>`;
  s+=`<rect x="${x+6}" y="${Y(tr)}" width="${bw-12}" height="${y0-Y(tr)}" fill="${c}" fill-opacity="${d>=7?.9:.55}"/>`;
  s+=`<text x="${x+bw/2}" y="${y0+26}" text-anchor="middle" fill="${t}" font-size="20">d = ${d}</text>`;
  s+=`<text class="og-hide" x="${x+bw/2}" y="${Y(bd)-10}" text-anchor="middle" fill="${d>=7?t:g}" font-size="16">${tr}</text>`; });
 s+=`<text class="og-hide" x="70" y="44" fill="${t}" font-size="19">Degree of the least denominator (bar) vs the a priori bound (dashed)</text>`;
 s+=`<text class="og-hide" x="${x0}" y="${y0+54}" fill="${g}" font-size="15">d = 5, 6 known (2011) · d = 7, 8, 9 determined here</text>`;
 s+=`<text class="og-hide" x="900" y="110" text-anchor="middle" fill="#e7e5e4" font-family="Georgia" font-size="31">Invariants of plane curves</text>`;
 s+=`<text class="og-hide" x="900" y="170" text-anchor="middle" fill="${a}" font-family="Georgia" font-size="25">septics, octics and nonics</text>`;
 s+=`<text class="og-hide" x="900" y="232" text-anchor="middle" fill="${b}" font-family="monospace" font-size="18">exact Hilbert series, d = 7, 8, 9</text>`;
 s+=`<text class="og-hide" x="900" y="290" text-anchor="middle" fill="#cbd5d1" font-family="monospace" font-size="16">UNREFEREED CANDIDATE</text></g>`;
 return s;
};
palette['hilbert-series-ternary-septic-octic-nonic']=['#9ad0e8','#f2c078'];

const ptolemaicArt = require('./ptolemaic-art');
art['ptolemaic-negative-type'] = ptolemaicArt.cover;
palette['ptolemaic-negative-type'] = ['#69dbc6', '#f2c373'];

const requested = new Set(process.argv.slice(2));
const centralKernelArt = require('./central-kernel-art');
art['central-configuration-kernel-rigidity'] = centralKernelArt.cover;
palette['central-configuration-kernel-rigidity'] = ['#a9d8eb', '#f1c67c'];
const bunkbedArt = require('./bunkbed-art');
art['bunkbed-flow-obstructions'] = bunkbedArt.cover;
palette['bunkbed-flow-obstructions'] = ['#a4dfed', '#f5c47b'];
const szollosiArt = require('./szollosi-art');
art['szollosi-mub-exclusion'] = szollosiArt.cover;
palette['szollosi-mub-exclusion'] = ['#9fd8e4', '#f5c47b'];
const modularCodeArt = require('./modular-code-art');
art['modular-code-obstructions'] = modularCodeArt.cover;
palette['modular-code-obstructions'] = ['#61d9c0', '#f0c274'];
const parafermionArt = require('./parafermion-art');
const fieldUniformArt = require('./field-uniform-art');
const flatSchmidtArt = require('./flat-schmidt-art');
art['flat-schmidt-chains'] = flatSchmidtArt.cover;
palette['flat-schmidt-chains'] = ['#61d9c0', '#f0c274'];
art['field-uniform-spin-chains'] = fieldUniformArt.cover;
palette['field-uniform-spin-chains'] = ['#55d4c0', '#f5bd60'];
art['free-parafermion-converse'] = parafermionArt.cover;
palette['free-parafermion-converse'] = ['#61d9c0', '#f0c274'];
if (!requested.size || requested.has('free-parafermion-converse')) writeSvg(path.join(OUT, 'free-parafermion-converse-obstructions.svg'), parafermionArt.obstructions());
const perronArt = require('./perron-art');
art['perron-minima'] = perronArt.cover;
palette['perron-minima'] = ['#61d9c0', '#f0c274'];
if (!requested.size || requested.has('perron-minima')) writeSvg(path.join(OUT, 'perron-minima-landscape.svg'), perronArt.landscape());
const splitStabilityArt = require('./ptolemaic-stability-art');
art['ptolemaic-split-stability'] = splitStabilityArt.cover;
palette['ptolemaic-split-stability'] = ['#61d9c0', '#f0c274'];
if (!requested.size || requested.has('ptolemaic-split-stability')) writeSvg(path.join(OUT, 'ptolemaic-split-stability-rates.svg'), splitStabilityArt.rates());
const freeFermionArt = require('./free-fermion-art');
art['free-fermion-frustration-graphs'] = freeFermionArt.cover;
palette['free-fermion-frustration-graphs'] = ['#6ddbc4', '#f0c274'];
const decisionGeometryArt = require('./decision-geometry-art');
art['decision-geometry'] = decisionGeometryArt.cover;
palette['decision-geometry'] = ['#6ddbc4', '#f3c779'];
const polygonsArt = require('./polygons-art');
const akltArt = require('./aklt-art');
const multiplaneLensingArt = require('./multiplane-lensing-art');
const ctlnArt = require('./ctln-art');
art['ctln-six-is-minimal'] = ctlnArt.cover;
palette['ctln-six-is-minimal'] = ['#b2bcff', '#f2c680'];
art['multiplane-lensing-sparse-bound'] = multiplaneLensingArt.cover;
palette['multiplane-lensing-sparse-bound'] = ['#9edce8', '#f3c878'];
art['kagome-aklt-spectral-gap'] = akltArt.cover;
palette['kagome-aklt-spectral-gap'] = ['#83d5e8', '#f4c675'];
art['regular-heptagon-octagon-local-minimality'] = polygonsArt.cover;
palette['regular-heptagon-octagon-local-minimality'] = ['#65d7ec', '#f4c275'];
const quadrilateralRatioArt = require('./quadrilateral-ratio-art');
const hiddenDissipationArt = require('./hidden-dissipation-art');
const wilhelmArt = require('./wilhelm-art');
art['wilhelm-heinrich-large-gain'] = wilhelmArt.cover;
palette['wilhelm-heinrich-large-gain'] = ['#a9d7f0', '#f0bd75'];
art['hidden-dissipation-floor'] = hiddenDissipationArt.cover;
palette['hidden-dissipation-floor'] = ['#a6dbe4', '#f3c779'];
art['square-maximises-dirichlet-ratio-quadrilaterals'] = quadrilateralRatioArt.cover;
palette['square-maximises-dirichlet-ratio-quadrilaterals'] = ['#f2c46f', '#8ed6ea'];
const wernerArt = require('./werner-art');
art['three-copy-werner-undistillability'] = wernerArt.cover;
palette['three-copy-werner-undistillability'] = ['#a6dbe4', '#f3c779'];
const treeNetworkArt = require('./tree-network-art');
art['tree-network-separation'] = treeNetworkArt.cover;
palette['tree-network-separation'] = ['#a9dfed', '#f4c77b'];
const quadraticEquilibriumArt = require('./quadratic-equilibrium-art');
art['quadratic-equilibrium-sharpness'] = quadraticEquilibriumArt.cover;
palette['quadratic-equilibrium-sharpness'] = ['#a8ece4', '#f4c97c'];
const hortonArt = require('./horton-art');
art['horton-tokunaga-kingman-asymptotics'] = hortonArt.cover;
palette['horton-tokunaga-kingman-asymptotics'] = ['#b7d9f6', '#f0c488'];
const k2pArt = require('./k2p-art');
art['k2p-tree-network-counterexample'] = k2pArt.cover;
palette['k2p-tree-network-counterexample'] = ['#a9dcf2','#f4c283'];
const sevenCycleArt = require('./seven-cycle-art');
art['seven-cycle-fourth-power-upper112'] = sevenCycleArt.draw;
palette['seven-cycle-fourth-power-upper112'] = sevenCycleArt.colors;
const mosaicAbrasionArt = require('./mosaic-abrasion-art');
palette['compact-cross-compliance-contact'] = ['#b4c8fa','#f1bd8a'];
palette['internally-heated-convection-flux-bounds'] = ['#addce8','#f4bd76'];
art['rational-laguerre-mosaics'] = mosaicAbrasionArt.mosaics;
palette['rational-laguerre-mosaics'] = ['#a9d9f5','#f3c17c'];
art['centroidal-equilibrium-creation'] = mosaicAbrasionArt.abrasion;
palette['centroidal-equilibrium-creation'] = ['#efb8c9','#f3d38b'];
const transportSensitivityArt = require('./transport-sensitivity-art');
art['efx-nine-chores'] = require('./efx-nine-art').draw;
art['binary-quadratic-informational-substitutes'] = require('./binary-quadratic-art').draw;
palette['binary-quadratic-informational-substitutes'] = ['#b5d8f4','#f4c682'];
palette['hartree-small-charge-rigidity'] = ['#b5d8f4','#f4c682'];
palette['cgf-majorisation-counterexample'] = ['#b3deec','#f4c882'];
palette['bol-prime-cube-classification'] = ['#94d8ef','#ffc879'];
palette['knese-symmetric-multiaffine-agler'] = ['#a8d8ff','#f1bf78'];
palette['three-gaussian-projection-counterexample'] = ['#9ddfda','#f4bb7a'];
palette['stable-random-radial-profile'] = ['#9cd9ec','#efc17c'];
palette['small-exponent-percolation'] = ['#a9dcf1','#f0c480'];
palette['efx-nine-chores'] = ['#8ed6ea','#f2c46f'];
const pmmsEightArt = require('./pmms-eight-art');
art['pmms-three-agents-eight-goods'] = pmmsEightArt.draw;
palette['pmms-three-agents-eight-goods'] = ['#9ee0b8','#f29e7d'];
const slicedWassersteinArt = require('./sliced-wasserstein-art');
art['noninteger-sliced-wasserstein'] = slicedWassersteinArt.draw;
palette['noninteger-sliced-wasserstein'] = slicedWassersteinArt.colors;
const crossPolytopeArt = require('./cross-polytope-art');
art['cross-polytope-signaling-dimension-six'] = crossPolytopeArt.draw;
palette['cross-polytope-signaling-dimension-six'] = crossPolytopeArt.colors;
const delayedCascadeArt = require('./delayed-cascade-art');
art['delayed-cascade-recovery'] = delayedCascadeArt.draw;
palette['delayed-cascade-recovery'] = delayedCascadeArt.colors;
const primitiveSuArt = require('./primitive-su-art');
art['primitive-su-primitivity'] = primitiveSuArt.draw;
palette['primitive-su-primitivity'] = primitiveSuArt.colors;
art['planar-transport-map-sensitivity-certificates'] = transportSensitivityArt.draw;
palette['planar-transport-map-sensitivity-certificates'] = ['#f2c46f', '#8ed6ea'];
art['sun-hou-primitive-sum-circle'] = require('./sun-hou-art').draw;
palette['sun-hou-primitive-sum-circle'] = ['#87d9ef','#f6c66b'];
art['sun-circular-primitive-permutation'] = require('./sun-circular-art').draw;
palette['sun-circular-primitive-permutation'] = ['#91d8ef','#f3bf77'];
palette['theta-graphs-c3-e-positive'] = ['#91d8ef','#f3bf77'];
palette['cayley-weighted-fixed-points'] = ['#cbb7eb','#edbd85'];
palette['overpartition-congruences-and-towers'] = ['#e6c1d0','#f1c77b'];
palette["fkk-majority-partitions"] = fkkMajorityArt.colors;
palette['kawasaki-analytic-fast-regimes'] = require('./kawasaki-art').colors;
palette['rbm-nonnegative-logarithmic-mixing'] = require('./rbm-mixing-art').colors;
palette['unique-equilibrium-lsi-separation'] = require('./lsi-separation-art').colors;
palette['katthan-betti-poset-counterexample'] = require('./katthan-art').colors;
palette['complementary-disclosures'] = require('./complementary-disclosures-art').colors;
palette['state-contingent-comparability'] = require('./state-contingent-art').colors;
palette['finite-signal-quadratic-substitutes'] = require('./finite-signals-art').colors;
palette['iid-multiunit-prophet-limits'] = require('./prophet-art').colors;
palette['prophet-over-time-limit'] = require('./prophet-over-time-art').colors;
palette['ferromagnetic-full-threshold-glauber'] = require('./ferromagnetic-trimming-art').colors;
const assignmentAlignedArt = require('./assignment-aligned-art');
art['assignment-aligned-effective-states'] = assignmentAlignedArt.draw;
palette['assignment-aligned-effective-states'] = assignmentAlignedArt.colors;
const ceSpectatorArt = require('./ce-spectator-art');
art['concentratable-entanglement-spectator-counterexample'] = ceSpectatorArt.draw;
palette['concentratable-entanglement-spectator-counterexample'] = ['#f5ce7b','#ee9b99'];
palette['reverse-reaction-attracting-oscillations'] = reverseReactionArt.colors;
palette['robust-gaussian-inverse-estimation'] = robustInverseArt.colors;
palette['sharp-rank-three-chollet-order-five'] = cholletRank3Art.colors;
palette['compartment-fragmentation-phase-classification'] = astochasticArt.colors.compartment;
palette['davis-yin-gap-sharpness'] = astochasticArt.colors.davisYin;
for (const [slug,moduleName] of [['gaussian-cosine-local-stability','gaussian-cosine-art'],['rfim-unbounded-fields-entropy','rfim-entropy-art'],['uniform-split-reliability','split-reliability-art'],['two-host-dormancy-oscillations','dormancy-art'],['infinite-birth-death-thinned-counts','thinned-counts-art'],['signed-kuramoto-positive-networks','signed-kuramoto-art']]) {
  const spec=require('./'+moduleName); art[slug]=spec.draw; palette[slug]=spec.colors;
}
const normalObservationArt = require('./finite-normal-observation-art');
const tsallisGradientArt = require('./tsallis-gradient-art');
art['tsallis-heat-order-classification'] = tsallisGradientArt.entropy;
art['weighted-gradient-transient-objective'] = tsallisGradientArt.gradient;
palette['tsallis-heat-order-classification'] = tsallisGradientArt.colors;
palette['weighted-gradient-transient-objective'] = ['#acbedb','#ffdb8a'];
// Proposition 6: fixed-amplitude endpoint coefficient, not the unrestricted constant.
art['schatten-hlawka-endpoint'] = (a, b) => {
  const x = z => 110 + 125*z, y = q => 319 - 320*q;
  const points = [];
  for (let i=0;i<=240;i++) { const z=i/40; points.push(`${x(z).toFixed(2)},${y(Math.min(z,2)/(1+z)).toFixed(2)}`); }
  const curve = 'M'+points.join(' L');
  return `<g font-family="Georgia,serif">
    <path d="M110 319 H900 M110 319 V72" fill="none" stroke="#e8dce0" stroke-opacity=".45" stroke-width="2"/>
    <path d="${curve} L860 319 H110 Z" fill="${a}" fill-opacity=".08"/>
    <path d="${curve}" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M360 319 V105.67 H110" fill="none" stroke="${b}" stroke-opacity=".65" stroke-width="2" stroke-dasharray="7 8"/>
    <circle cx="360" cy="105.67" r="10" fill="${b}" stroke="#fff7ed" stroke-width="3"/>
    <g fill="#fff4eb" font-size="27" class="og-hide">
      <text x="72" y="329" text-anchor="end">0</text>
      <text x="92" y="115" text-anchor="end">⅔</text>
      <text x="360" y="354" text-anchor="middle">2</text>
      <text x="610" y="354" text-anchor="middle">4</text>
      <text x="860" y="354" text-anchor="middle">6</text>
      <text x="890" y="354">z</text>
    </g>
    <g fill="${b}" class="og-hide">
      <text x="395" y="89" font-size="32">fixed-amplitude peak</text>
      <text x="180" y="255" font-size="28">z / (1 + z)</text>
      <text x="565" y="157" font-size="28">2 / (1 + z)</text>
    </g>
    <g fill="#fff4eb" class="og-hide">
      <text x="945" y="170" font-size="62">⅔</text>
      <text x="945" y="218" font-size="27">at z = 2</text>
      <text x="945" y="269" font-size="21">z held fixed</text>
      <text x="945" y="299" font-size="21">as p → 1</text>
    </g>
  </g>`;
};
palette['schatten-hlawka-endpoint'] = ['#f4c78f', '#ffe3b4'];
const entropyStabilityArt = require('./entropy-stability-art');
const gaussianRadonArt = require('./gaussian-radon-extension-art');
art['gaussian-radon-one-point-extension'] = gaussianRadonArt.draw;
palette['gaussian-radon-one-point-extension'] = gaussianRadonArt.colors;
art['entropy-continuity-stability'] = entropyStabilityArt.draw;
palette['entropy-continuity-stability'] = entropyStabilityArt.colors;
const inverseZArt = require('./equivariant-inverse-z-art');
const reversibleMomentsArt = require('./reversible-moments-art');
const gaussianSupportArt = require('./gaussian-support-art');
art['gaussian-entropic-support-geometry'] = gaussianSupportArt.draw;
palette['gaussian-entropic-support-geometry'] = gaussianSupportArt.colors;
art['reversible-negative-eigenfunction-moments'] = reversibleMomentsArt.draw;
palette['reversible-negative-eigenfunction-moments'] = reversibleMomentsArt.colors;
art['equivariant-inverse-z-unimodality'] = inverseZArt.draw;
palette['equivariant-inverse-z-unimodality'] = inverseZArt.colors;
const gaussianMixtureGatesArt = require('./gaussian-mixture-gates-art');
art['gaussian-rkhs-arbitrary-noise-mixtures'] = gaussianMixtureGatesArt.draw;
palette['gaussian-rkhs-arbitrary-noise-mixtures'] = gaussianMixtureGatesArt.colors;
const permOnTopRatesArt = require('./permanent-on-top-rates-art');
art['permanent-on-top-fixed-rank-rates'] = permOnTopRatesArt.draw;
palette['permanent-on-top-fixed-rank-rates'] = permOnTopRatesArt.colors;
const higherCompoundsArt = require('./higher-compounds-art');
art['higher-permanental-compounds-fixed-rank'] = higherCompoundsArt.draw;
palette['higher-permanental-compounds-fixed-rank'] = higherCompoundsArt.colors;
const criticalChainArt = require('./critical-chain-art');
art['critical-chain-bound-energy'] = criticalChainArt.draw;
palette['critical-chain-bound-energy'] = criticalChainArt.colors;
const nullConeClockArt = require('./null-cone-clock-art');
const diamondArt = require('./causal-diamond-art');
art['causal-diamond'] = diamondArt.draw;
palette['causal-diamond'] = ['#f6be78','#9bd2d7'];
art['null-cone-clock-uv-obstructions'] = nullConeClockArt.draw;
palette['null-cone-clock-uv-obstructions'] = nullConeClockArt.colors;
const poolingArt = require('./fixed-weight-pooling-art');
art['fixed-weight-pooling-tail-index'] = poolingArt.draw;
palette['fixed-weight-pooling-tail-index'] = poolingArt.colors;
const shiftedCycloArt = require('./shifted-cyclotomic-art');
art['shifted-cyclotomic-quotient-counterexamples'] = shiftedCycloArt.draw;
palette['shifted-cyclotomic-quotient-counterexamples'] = shiftedCycloArt.colors;
const lotteryArt = require('./weighted-lottery-art');
art['weighted-lottery-group-requests'] = lotteryArt.draw;
palette['weighted-lottery-group-requests'] = lotteryArt.colors;
const distGapArt = require('./distance-gap-staircase-art');
art['normalised-distance-laplacian-arithmetic-gap'] = distGapArt.draw;
palette['normalised-distance-laplacian-arithmetic-gap'] = distGapArt.colors;
const rankConcArt = require('./rank-concordance-intervals-art');
art['order-statistic-rank-concordance-shifted-strips'] = rankConcArt.draw;
palette['order-statistic-rank-concordance-shifted-strips'] = rankConcArt.colors;
const uniThrArt = require('./uniform-threshold-art');
art['renyi-uniform-threshold-three-fifths'] = uniThrArt.draw;
palette['renyi-uniform-threshold-three-fifths'] = uniThrArt.colors;
const treeGapArt = require('./tree-linear-gap-art');
art['tree-log-concavity-linear-gap'] = treeGapArt.draw;
palette['tree-log-concavity-linear-gap'] = treeGapArt.colors;
const discEveryArt = require('./discovery-every-order-art');
art['discovery-matrices-every-product-order'] = discEveryArt.draw;
palette['discovery-matrices-every-product-order'] = discEveryArt.colors;
const cachinArt = require('./cachin-renyi-art');
art['cachin-renyi-information-combining'] = cachinArt.draw;
palette['cachin-renyi-information-combining'] = cachinArt.colors;
const absStableArt = require('./absolute-stable-art');
art['absolute-stable-portfolio-crossings'] = absStableArt.draw;
palette['absolute-stable-portfolio-crossings'] = absStableArt.colors;
const renyiGrowthArt = require('./renyi-entropy-growth-art');
art['renyi-entropy-growth-exponential-transition'] = renyiGrowthArt.draw;
palette['renyi-entropy-growth-exponential-transition'] = renyiGrowthArt.colors;
const treeAntichainsArt = require('./tree-antichains-art');
art['tree-independence-polynomial-antichains'] = treeAntichainsArt.draw;
palette['tree-independence-polynomial-antichains'] = treeAntichainsArt.colors;
const treeAmplitudeArt = require('./tree-amplitude-zero-art');
const schattenGrowthArt = require('./schatten-dimension-growth-art');
const boundedDomPeaksArt = require('./bounded-domination-peaks-art');
const cliqueCoronaArt = require('./clique-corona-art');
const csbJointsArt = require('./csb-joints-art');
art['causal-set-action-boundary-joints'] = csbJointsArt.draw;
palette['causal-set-action-boundary-joints'] = csbJointsArt.colors;
const curvatureNoiseArt = require('./curvature-noise-art');
art['causal-order-curvature-precision'] = curvatureNoiseArt.draw;
palette['causal-order-curvature-precision'] = curvatureNoiseArt.colors;
const holographicFoldArt = require('./holographic-fold-art');
art['holographic-contraction-proof-extension'] = holographicFoldArt.draw;
palette['holographic-contraction-proof-extension'] = holographicFoldArt.colors;
const horizonMoleculesArt = require('./horizon-molecules-art');
art['horizon-molecules-single-sprinkling'] = horizonMoleculesArt.draw;
palette['horizon-molecules-single-sprinkling'] = horizonMoleculesArt.colors;
const bilayerSumsArt = require('./bilayer-sums-art');
art['bilayer-causal-set-path-sums'] = bilayerSumsArt.draw;
palette['bilayer-causal-set-path-sums'] = bilayerSumsArt.colors;
const feedbackPhaseGateArt = require('./feedback-phase-gate-art');
art['classical-feedback-gravity-phase-gate'] = feedbackPhaseGateArt.draw;
palette['classical-feedback-gravity-phase-gate'] = feedbackPhaseGateArt.colors;
const orientifoldGradientArt = require('./orientifold-gradient-art');
art['rigid-orientifold-gradient-bound'] = orientifoldGradientArt.draw;
palette['rigid-orientifold-gradient-bound'] = orientifoldGradientArt.colors;
const sugraCutArt = require('./sugra-cut-art');
art['n8-supergravity-four-graviton-cut-all-loop'] = sugraCutArt.draw;
palette['n8-supergravity-four-graviton-cut-all-loop'] = sugraCutArt.colors;
const nestedRegionWeightsArt = require('./nested-region-weights-art');
art['nested-region-operator-valued-weights'] = nestedRegionWeightsArt.draw;
palette['nested-region-operator-valued-weights'] = nestedRegionWeightsArt.colors;
const observerOverlapArt = require('./observer-overlap-art');
art['observer-rule-closed-universes'] = observerOverlapArt.draw;
palette['observer-rule-closed-universes'] = observerOverlapArt.colors;
const fluxCasimirArt = require('./flux-casimir-art');
art['flux-casimir-three-dimensional-instability'] = fluxCasimirArt.draw;
palette['flux-casimir-three-dimensional-instability'] = fluxCasimirArt.colors;
const modularAiryArt = require('./modular-airy-art');
art['modular-airy-covariance-obstruction'] = modularAiryArt.draw;
palette['modular-airy-covariance-obstruction'] = modularAiryArt.colors;
const ds3LevelsArt = require('./ds3-levels-art');
art['ds3-static-patch-repeated-levels'] = ds3LevelsArt.draw;
palette['ds3-static-patch-repeated-levels'] = ds3LevelsArt.colors;
const coinDelayArt = require('./coin-delay-art');
art['no-bounded-overhead-e-process'] = coinDelayArt.draw;
palette['no-bounded-overhead-e-process'] = coinDelayArt.colors;
const causalWindowArt = require('./causal-window-art');
art['causal-set-quadratic-post-window'] = causalWindowArt.draw;
palette['causal-set-quadratic-post-window'] = causalWindowArt.colors;
const epidemicPeakBracketArt = require('./epidemic-peak-bracket-art');
art['epidemic-peak-allocation-certificates'] = epidemicPeakBracketArt.draw;
palette['epidemic-peak-allocation-certificates'] = epidemicPeakBracketArt.colors;
const twoStoreHindsightArt = require('./two-store-hindsight-art');
art['two-store-hindsight-capacity'] = twoStoreHindsightArt.draw;
palette['two-store-hindsight-capacity'] = twoStoreHindsightArt.colors;
const fleetStandingLossArt = require('./fleet-standing-loss-art');
art['storage-fleet-standing-loss'] = fleetStandingLossArt.draw;
palette['storage-fleet-standing-loss'] = fleetStandingLossArt.colors;
const queueTwoMomentsArt = require('./queue-two-moments-art');
art['worst-case-queueing-delay-two-moments'] = queueTwoMomentsArt.draw;
palette['worst-case-queueing-delay-two-moments'] = queueTwoMomentsArt.colors;
const benefitArt = require('./benefit-art');
art['how-many-can-benefit-and-by-how-much'] = benefitArt.draw;
palette['how-many-can-benefit-and-by-how-much'] = benefitArt.colors;
const letterCountsArt = require('./letter-counts-art');
art['when-letter-counts-decide-the-spectrum'] = letterCountsArt.draw;
palette['when-letter-counts-decide-the-spectrum'] = letterCountsArt.colors;
const twoSubstitutionsArt = require('./two-substitutions-art');
art['two-substitutions-refute-s-adic-pisot-conjectures'] = twoSubstitutionsArt.draw;
palette['two-substitutions-refute-s-adic-pisot-conjectures'] = twoSubstitutionsArt.colors;
const flowPolynomialArt = require('./flow-polynomial-art');
art['negative-flow-polynomials-above-six'] = flowPolynomialArt.draw;
palette['negative-flow-polynomials-above-six'] = flowPolynomialArt.colors;
const kidneyExchangeArt = require('./kidney-exchange-art');
art['waiting-for-a-compatible-kidney'] = kidneyExchangeArt.draw;
palette['waiting-for-a-compatible-kidney'] = kidneyExchangeArt.colors;
const randicWindmillArt = require('./randic-windmill-art');
art['randic-index-matching-number-minimisers'] = randicWindmillArt.draw;
palette['randic-index-matching-number-minimisers'] = randicWindmillArt.colors;
const tangentIdentityArt = require('./tangent-identity-art');
art['compositions-tangent-to-the-identity'] = tangentIdentityArt.draw;
palette['compositions-tangent-to-the-identity'] = tangentIdentityArt.colors;
const discoveriesGroupsArt = require('./discoveries-groups-art');
art['when-discoveries-come-in-groups'] = discoveriesGroupsArt.draw;
palette['when-discoveries-come-in-groups'] = discoveriesGroupsArt.colors;
const survivalHrArt = require('./survival-hr-art');
art['survival-curves-stratified-hazard-ratio'] = survivalHrArt.draw;
palette['survival-curves-stratified-hazard-ratio'] = survivalHrArt.colors;
const shuffledGaussianArt = require('./shuffled-gaussian-art');
art['shuffled-gaussian-adaptive-queries'] = shuffledGaussianArt.draw;
palette['shuffled-gaussian-adaptive-queries'] = shuffledGaussianArt.colors;
const weightedConformalArt = require('./weighted-conformal-art');
art['weighted-conformal-shared-calibration'] = weightedConformalArt.draw;
palette['weighted-conformal-shared-calibration'] = weightedConformalArt.colors;
const overlappingDiscoveriesArt = require('./overlapping-discoveries-art');
art['predicting-discoveries-overlapping-observations'] = overlappingDiscoveriesArt.draw;
palette['predicting-discoveries-overlapping-observations'] = overlappingDiscoveriesArt.colors;
const oneQueueFirstArt = require('./one-queue-first-art');
art['when-one-queue-always-goes-first'] = oneQueueFirstArt.draw;
palette['when-one-queue-always-goes-first'] = oneQueueFirstArt.colors;
const deletionRunHistoryArt = require('./deletion-run-history-art');
art['deletion-channel-run-history'] = deletionRunHistoryArt.draw;
palette['deletion-channel-run-history'] = deletionRunHistoryArt.colors;
const rayleighBenardWallArt = require('./rayleigh-benard-wall-art');
art['rayleigh-benard-wall-response'] = rayleighBenardWallArt.draw;
palette['rayleigh-benard-wall-response'] = rayleighBenardWallArt.colors;
const epidemicOnsetArt = require('./epidemic-onset-art');
art['epidemic-onset-not-sharp'] = epidemicOnsetArt.draw;
palette['epidemic-onset-not-sharp'] = epidemicOnsetArt.colors;
const inviscidAnnulusArt = require('./inviscid-limit-annulus-active-wall-art');
art['inviscid-limit-annulus-active-wall'] = inviscidAnnulusArt.draw;
palette['inviscid-limit-annulus-active-wall'] = inviscidAnnulusArt.colors;
const eulerFanArt = require('./euler-fan-art');
art['euler-riemann-fan-selection'] = eulerFanArt.draw;
palette['euler-riemann-fan-selection'] = eulerFanArt.colors;
const nestedWallsArt = require('./nested-equilibria-generic-walls-art');
art['nested-equilibria-generic-walls'] = nestedWallsArt.draw;
palette['nested-equilibria-generic-walls'] = nestedWallsArt.colors;
const descCertificateArt = require('./desc-stellarator-certificate-art');
art['desc-stellarator-certificate'] = descCertificateArt.draw;
palette['desc-stellarator-certificate'] = descCertificateArt.colors;
const infinitePrandtlArt = require('./infinite-prandtl-double-logarithm-art');
art['infinite-prandtl-double-logarithm'] = infinitePrandtlArt.draw;
palette['infinite-prandtl-double-logarithm'] = infinitePrandtlArt.colors;
const gaussianInterferenceArt = require('./gaussian-interference-channel-capacity-low-interference-art');
art['gaussian-interference-channel-capacity-low-interference'] = gaussianInterferenceArt.draw;
palette['gaussian-interference-channel-capacity-low-interference'] = gaussianInterferenceArt.colors;
const narrowCellArt = require('./narrow-cell-convection-maximum-art');
art['narrow-cell-convection-maximum'] = narrowCellArt.draw;
palette['narrow-cell-convection-maximum'] = narrowCellArt.colors;
const statusUpdatesArt = require('./status-updates-without-acknowledgements-art');
art['status-updates-without-acknowledgements'] = statusUpdatesArt.draw;
palette['status-updates-without-acknowledgements'] = statusUpdatesArt.colors;
const sharpMediationArt = require('./sharp-mediation-common-population-art');
art['sharp-mediation-common-population'] = sharpMediationArt.draw;
palette['sharp-mediation-common-population'] = sharpMediationArt.colors;
const oneQubitMemoryArt = require('./one-qubit-memory-coin-bias-art');
art['one-qubit-memory-coin-bias'] = oneQubitMemoryArt.draw;
palette['one-qubit-memory-coin-bias'] = oneQubitMemoryArt.colors;
const deutschLoopArt = require('./deutsch-loop-art');
art['deutsch-ctc-parity-quadratic-queries'] = deutschLoopArt.draw;
palette['deutsch-ctc-parity-quadratic-queries'] = deutschLoopArt.colors;
const adaptivePrivacyArt = require('./adaptive-choice-bounded-range-privacy-art');
art['adaptive-choice-bounded-range-privacy'] = adaptivePrivacyArt.draw;
palette['adaptive-choice-bounded-range-privacy'] = adaptivePrivacyArt.colors;
const pooledTestingArt = require('./pooled-testing-imperfect-detectors-art');
art['pooled-testing-imperfect-detectors'] = pooledTestingArt.draw;
palette['pooled-testing-imperfect-detectors'] = pooledTestingArt.colors;
const wMatchingReservesArt = require('./w-matching-reserves-art');
art['w-matching-optimal-reserves'] = wMatchingReservesArt.draw;
palette['w-matching-optimal-reserves'] = wMatchingReservesArt.colors;
const queuedSwitchArt = require('./input-queued-switch-uniform-traffic-scaling-art');
art['input-queued-switch-uniform-traffic-scaling'] = queuedSwitchArt.draw;
palette['input-queued-switch-uniform-traffic-scaling'] = queuedSwitchArt.colors;
const oneVoteGuidanceArt = require('./one-vote-guidance-certificates-art');
art['one-vote-guidance-certificates'] = oneVoteGuidanceArt.draw;
palette['one-vote-guidance-certificates'] = oneVoteGuidanceArt.colors;
const oneThresholdVarianceArt = require('./one-threshold-random-arrival-variance-art');
art['one-threshold-random-arrival-variance'] = oneThresholdVarianceArt.draw;
palette['one-threshold-random-arrival-variance'] = oneThresholdVarianceArt.colors;
const finiteBiddingArt = require('./finite-bidding-ski-rental-rate-art');
art['finite-bidding-ski-rental-rate'] = finiteBiddingArt.draw;
palette['finite-bidding-ski-rental-rate'] = finiteBiddingArt.colors;
const mixturesRealDataArt = require('./mixtures-of-real-data-art');
art['mixtures-of-real-data-and-earlier-estimates'] = mixturesRealDataArt.draw;
palette['mixtures-of-real-data-and-earlier-estimates'] = mixturesRealDataArt.colors;
const freeOrderProphetArt = require('./sharp-free-order-prophet-art');
art['sharp-free-order-prophet'] = freeOrderProphetArt.draw;
palette['sharp-free-order-prophet'] = freeOrderProphetArt.colors;
const stickyRunCapArt = require('./sticky-channel-run-cap-art');
art['sticky-channel-run-cap'] = stickyRunCapArt.draw;
palette['sticky-channel-run-cap'] = stickyRunCapArt.colors;
const hiddenBaseRateArt = require('./hidden-base-rate-art');
art['hidden-base-rate-forecast-combination'] = hiddenBaseRateArt.draw;
palette['hidden-base-rate-forecast-combination'] = hiddenBaseRateArt.colors;
const prophetSecretaryUpperArt = require('./prophet-secretary-upper-bound-art');
art['prophet-secretary-upper-bound'] = prophetSecretaryUpperArt.draw;
palette['prophet-secretary-upper-bound'] = prophetSecretaryUpperArt.colors;
const stickyFiniteLengthArt = require('./sticky-channel-finite-length-art');
art['sticky-channel-finite-length'] = stickyFiniteLengthArt.draw;
palette['sticky-channel-finite-length'] = stickyFiniteLengthArt.colors;
const gaussianTwoCurveArt = require('./gaussian-interference-two-curve-threshold-art');
art['gaussian-interference-two-curve-threshold'] = gaussianTwoCurveArt.draw;
palette['gaussian-interference-two-curve-threshold'] = gaussianTwoCurveArt.colors;
const logConcaveBandsArt = require('./honest-log-concave-density-bands-art');
art['honest-log-concave-density-bands'] = logConcaveBandsArt.draw;
palette['honest-log-concave-density-bands'] = logConcaveBandsArt.colors;
const overlappingForecastsArt = require('./anytime-comparison-overlapping-forecasts-art');
art['anytime-comparison-overlapping-forecasts'] = overlappingForecastsArt.draw;
palette['anytime-comparison-overlapping-forecasts'] = overlappingForecastsArt.colors;
const wealthSnapshotTaxRevenueArt = require('./wealth-snapshot-tax-revenue-art');
art['wealth-snapshot-tax-revenue'] = wealthSnapshotTaxRevenueArt.draw;
palette['wealth-snapshot-tax-revenue'] = wealthSnapshotTaxRevenueArt.colors;
const sharpSchwarzConstantSourceFreeFieldsArt = require('./sharp-schwarz-constant-source-free-fields-art');
art['sharp-schwarz-constant-source-free-fields'] = sharpSchwarzConstantSourceFreeFieldsArt.draw;
palette['sharp-schwarz-constant-source-free-fields'] = sharpSchwarzConstantSourceFreeFieldsArt.colors;
const ridgeOneMoreObservationArt = require('./ridge-one-more-observation-art');
art['ridge-one-more-observation'] = ridgeOneMoreObservationArt.draw;
palette['ridge-one-more-observation'] = ridgeOneMoreObservationArt.colors;
const certifiedNeuralEigenspectraArt = require('./certified-neural-eigenspectra-art');
art['certified-neural-eigenspectra'] = certifiedNeuralEigenspectraArt.draw;
palette['certified-neural-eigenspectra'] = certifiedNeuralEigenspectraArt.colors;
const autocatalyticCoreWashoutArt = require('./autocatalytic-core-washout-art');
art['autocatalytic-core-washout'] = autocatalyticCoreWashoutArt.draw;
palette['autocatalytic-core-washout'] = autocatalyticCoreWashoutArt.colors;
const protolunarWindSodiumEnergyBudgetArt = require('./protolunar-wind-sodium-energy-budget-art');
art['protolunar-wind-sodium-energy-budget'] = protolunarWindSodiumEnergyBudgetArt.draw;
palette['protolunar-wind-sodium-energy-budget'] = protolunarWindSodiumEnergyBudgetArt.colors;
const missedDivisionsLineageTreesArt = require('./missed-divisions-lineage-trees-art');
art['missed-divisions-lineage-trees'] = missedDivisionsLineageTreesArt.draw;
palette['missed-divisions-lineage-trees'] = missedDivisionsLineageTreesArt.colors;
const opacityLineCoreCeilingTestArt = require('./opacity-line-core-ceiling-test-art');
art['opacity-line-core-ceiling-test'] = opacityLineCoreCeilingTestArt.draw;
palette['opacity-line-core-ceiling-test'] = opacityLineCoreCeilingTestArt.colors;
const stellaratorWindingSurfaceOffsetArt = require('./stellarator-winding-surface-offset-art');
art['stellarator-winding-surface-offset'] = stellaratorWindingSurfaceOffsetArt.draw;
palette['stellarator-winding-surface-offset'] = stellaratorWindingSurfaceOffsetArt.colors;
const douglasRachfordSmoothResidualBoundArt = require('./douglas-rachford-smooth-residual-bound-art');
art['douglas-rachford-smooth-residual-bound'] = douglasRachfordSmoothResidualBoundArt.draw;
palette['douglas-rachford-smooth-residual-bound'] = douglasRachfordSmoothResidualBoundArt.colors;
const k2pSharedRatioMimicryArt = require('./k2p-shared-ratio-mimicry-art');
art['k2p-shared-ratio-mimicry'] = k2pSharedRatioMimicryArt.draw;
palette['k2p-shared-ratio-mimicry'] = k2pSharedRatioMimicryArt.colors;
const eulerianFlowWitnessesNearThreeArt = require('./eulerian-flow-witnesses-near-three-art');
art['eulerian-flow-witnesses-near-three'] = eulerianFlowWitnessesNearThreeArt.draw;
palette['eulerian-flow-witnesses-near-three'] = eulerianFlowWitnessesNearThreeArt.colors;
const gradientDescentFinalGradientConjectureArt = require('./gradient-descent-final-gradient-conjecture-art');
art['gradient-descent-final-gradient-conjecture'] = gradientDescentFinalGradientConjectureArt.draw;
palette['gradient-descent-final-gradient-conjecture'] = gradientDescentFinalGradientConjectureArt.colors;
const shortGradientDescentSchedulesArt = require('./short-gradient-descent-schedules-art');
art['short-gradient-descent-schedules'] = shortGradientDescentSchedulesArt.draw;
palette['short-gradient-descent-schedules'] = shortGradientDescentSchedulesArt.colors;
const douglasRachfordExactParameterThresholdsArt = require('./douglas-rachford-exact-parameter-thresholds-art');
art['douglas-rachford-exact-parameter-thresholds'] = douglasRachfordExactParameterThresholdsArt.draw;
palette['douglas-rachford-exact-parameter-thresholds'] = douglasRachfordExactParameterThresholdsArt.colors;
const longProximalGradientStepsArt = require('./long-proximal-gradient-steps-art');
art['long-proximal-gradient-steps'] = longProximalGradientStepsArt.draw;
palette['long-proximal-gradient-steps'] = longProximalGradientStepsArt.colors;
const rgpDynamicStepBoundExactArt = require('./rgp-dynamic-step-bound-exact-art');
art['rgp-dynamic-step-bound-exact'] = rgpDynamicStepBoundExactArt.draw;
palette['rgp-dynamic-step-bound-exact'] = rgpDynamicStepBoundExactArt.colors;
const relativelyInexactGradientDescentExactWorstCaseArt = require('./relatively-inexact-gradient-descent-exact-worst-case-art');
art['relatively-inexact-gradient-descent-exact-worst-case'] = relativelyInexactGradientDescentExactWorstCaseArt.draw;
palette['relatively-inexact-gradient-descent-exact-worst-case'] = relativelyInexactGradientDescentExactWorstCaseArt.colors;
const gradientDescentAveragingTwoStepsArt = require('./gradient-descent-averaging-two-steps-art');
art['gradient-descent-averaging-two-steps'] = gradientDescentAveragingTwoStepsArt.draw;
palette['gradient-descent-averaging-two-steps'] = gradientDescentAveragingTwoStepsArt.colors;
const proximalGradientConstantStepEveryHorizonArt = require('./proximal-gradient-constant-step-every-horizon-art');
art['proximal-gradient-constant-step-every-horizon'] = proximalGradientConstantStepEveryHorizonArt.draw;
palette['proximal-gradient-constant-step-every-horizon'] = proximalGradientConstantStepEveryHorizonArt.colors;
const proximalGradientSilverStepsizesExactArt = require('./proximal-gradient-silver-stepsizes-exact-art');
art['proximal-gradient-silver-stepsizes-exact'] = proximalGradientSilverStepsizesExactArt.draw;
palette['proximal-gradient-silver-stepsizes-exact'] = proximalGradientSilverStepsizesExactArt.colors;
const francisDoubleShiftQrOpenSetsArt = require('./francis-double-shift-qr-open-sets-art');
art['francis-double-shift-qr-open-sets'] = francisDoubleShiftQrOpenSetsArt.draw;
palette['francis-double-shift-qr-open-sets'] = francisDoubleShiftQrOpenSetsArt.colors;
const nelderMeadConvergesInThePlaneArt = require('./nelder-mead-converges-in-the-plane-art');
art['nelder-mead-converges-in-the-plane'] = nelderMeadConvergesInThePlaneArt.draw;
palette['nelder-mead-converges-in-the-plane'] = nelderMeadConvergesInThePlaneArt.colors;
const levinMayConjectureDelayTwoArt = require('./levin-may-conjecture-delay-two-art');
art['levin-may-conjecture-delay-two'] = levinMayConjectureDelayTwoArt.draw;
palette['levin-may-conjecture-delay-two'] = levinMayConjectureDelayTwoArt.colors;
const euclideanRingsOfIntegersUnconditionalArt = require('./euclidean-rings-of-integers-unconditional-art');
art['euclidean-rings-of-integers-unconditional'] = euclideanRingsOfIntegersUnconditionalArt.draw;
palette['euclidean-rings-of-integers-unconditional'] = euclideanRingsOfIntegersUnconditionalArt.colors;
const levinMayConjectureAllDelaysArt = require('./levin-may-conjecture-all-delays-art');
art['levin-may-conjecture-all-delays'] = levinMayConjectureAllDelaysArt.draw;
palette['levin-may-conjecture-all-delays'] = levinMayConjectureAllDelaysArt.colors;
const continuousSkolemSchanuelUnconditionalArt = require('./continuous-skolem-schanuel-unconditional-art');
art['continuous-skolem-schanuel-unconditional'] = continuousSkolemSchanuelUnconditionalArt.draw;
palette['continuous-skolem-schanuel-unconditional'] = continuousSkolemSchanuelUnconditionalArt.colors;
const sfsResolvableFeaturesLogNArt = require('./sfs-resolvable-features-log-n-art');
art['sfs-resolvable-features-log-n'] = sfsResolvableFeaturesLogNArt.draw;
palette['sfs-resolvable-features-log-n'] = sfsResolvableFeaturesLogNArt.colors;
const generalisedWrightConjectureBandArt = require('./generalised-wright-conjecture-band-art');
art['generalised-wright-conjecture-band'] = generalisedWrightConjectureBandArt.draw;
palette['generalised-wright-conjecture-band'] = generalisedWrightConjectureBandArt.colors;
const merleRaphaelSpectralPropertyArt = require('./merle-raphael-spectral-property-dimension-threshold-art');
art['merle-raphael-spectral-property-dimension-threshold'] = merleRaphaelSpectralPropertyArt.draw;
palette['merle-raphael-spectral-property-dimension-threshold'] = merleRaphaelSpectralPropertyArt.colors;
const cyclicJacobiConvergenceThresholdArt = require('./cyclic-jacobi-convergence-threshold-art');
art['cyclic-jacobi-convergence-threshold'] = cyclicJacobiConvergenceThresholdArt.draw;
palette['cyclic-jacobi-convergence-threshold'] = cyclicJacobiConvergenceThresholdArt.colors;
const zakharovKuznetsovSpectralHypothesesArt = require('./zakharov-kuznetsov-spectral-hypotheses-proved-art');
art['zakharov-kuznetsov-spectral-hypotheses-proved'] = zakharovKuznetsovSpectralHypothesesArt.draw;
palette['zakharov-kuznetsov-spectral-hypotheses-proved'] = zakharovKuznetsovSpectralHypothesesArt.colors;
const energyCriticalWave4dCoercivityArt = require('./energy-critical-wave-4d-coercivity-proved-art');
art['energy-critical-wave-4d-coercivity-proved'] = energyCriticalWave4dCoercivityArt.draw;
palette['energy-critical-wave-4d-coercivity-proved'] = energyCriticalWave4dCoercivityArt.colors;
const criticalGkdvVirialEstimateArt = require('./critical-gkdv-virial-estimate-proved-art');
art['critical-gkdv-virial-estimate-proved'] = criticalGkdvVirialEstimateArt.draw;
palette['critical-gkdv-virial-estimate-proved'] = criticalGkdvVirialEstimateArt.colors;
const stokesWavesUnstableAtEveryFiniteDepthArt = require('./stokes-waves-unstable-at-every-finite-depth-art');
art['stokes-waves-unstable-at-every-finite-depth'] = stokesWavesUnstableAtEveryFiniteDepthArt.draw;
palette['stokes-waves-unstable-at-every-finite-depth'] = stokesWavesUnstableAtEveryFiniteDepthArt.colors;
const boltzmannFisherInformationPowerLawsProvedArt = require('./boltzmann-fisher-information-power-laws-proved-art');
art['boltzmann-fisher-information-power-laws-proved'] = boltzmannFisherInformationPowerLawsProvedArt.draw;
palette['boltzmann-fisher-information-power-laws-proved'] = boltzmannFisherInformationPowerLawsProvedArt.colors;
const kelvinStuartVortexRowsInstabilityCompleteProofsArt = require('./kelvin-stuart-vortex-rows-instability-complete-proofs-art');
art['kelvin-stuart-vortex-rows-instability-complete-proofs'] = kelvinStuartVortexRowsInstabilityCompleteProofsArt.draw;
palette['kelvin-stuart-vortex-rows-instability-complete-proofs'] = kelvinStuartVortexRowsInstabilityCompleteProofsArt.colors;
const couetteThresholdRayleighClaimProvedArt = require('./couette-threshold-rayleigh-claim-proved-art');
art['couette-threshold-rayleigh-claim-proved'] = couetteThresholdRayleighClaimProvedArt.draw;
palette['couette-threshold-rayleigh-claim-proved'] = couetteThresholdRayleighClaimProvedArt.colors;
const kelvinStuartMagneticIslandsArt = require('./kelvin-stuart-magnetic-islands-art');
art['kelvin-stuart-magnetic-islands'] = kelvinStuartMagneticIslandsArt.draw;
palette['kelvin-stuart-magnetic-islands'] = kelvinStuartMagneticIslandsArt.colors;
const kelvinStuartIslandsCoalescenceArt = require('./kelvin-stuart-islands-coalescence-art');
art['kelvin-stuart-islands-coalescence'] = kelvinStuartIslandsCoalescenceArt.draw;
palette['kelvin-stuart-islands-coalescence'] = kelvinStuartIslandsCoalescenceArt.colors;
const implosionNondegeneracyConditionArt = require('./implosion-nondegeneracy-condition-art');
art['implosion-nondegeneracy-condition'] = implosionNondegeneracyConditionArt.draw;
palette['implosion-nondegeneracy-condition'] = implosionNondegeneracyConditionArt.colors;
const planePoiseuilleSubcriticalBifurcationArt = require('./plane-poiseuille-subcritical-bifurcation-art');
art['plane-poiseuille-subcritical-bifurcation'] = planePoiseuilleSubcriticalBifurcationArt.draw;
palette['plane-poiseuille-subcritical-bifurcation'] = planePoiseuilleSubcriticalBifurcationArt.colors;
const saffmanTaylorSelectionSimpleZeroArt = require('./saffman-taylor-selection-simple-zero-art');
art['saffman-taylor-selection-simple-zero'] = saffmanTaylorSelectionSimpleZeroArt.draw;
palette['saffman-taylor-selection-simple-zero'] = saffmanTaylorSelectionSimpleZeroArt.colors;
const kineticUndercoolingFingerSelectionArt = require('./kinetic-undercooling-finger-selection-art');
art['kinetic-undercooling-finger-selection'] = kineticUndercoolingFingerSelectionArt.draw;
palette['kinetic-undercooling-finger-selection'] = kineticUndercoolingFingerSelectionArt.colors;
const phi4KinkAveragedLocalRelaxationArt = require('./phi4-kink-averaged-local-relaxation-art');
art['phi4-kink-averaged-local-relaxation'] = phi4KinkAveragedLocalRelaxationArt.draw;
palette['phi4-kink-averaged-local-relaxation'] = phi4KinkAveragedLocalRelaxationArt.colors;
const phi4KinkSecantSpeedsPointwiseRelaxationArt = require('./phi4-kink-secant-speeds-pointwise-relaxation-art');
art['phi4-kink-secant-speeds-pointwise-relaxation'] = phi4KinkSecantSpeedsPointwiseRelaxationArt.draw;
palette['phi4-kink-secant-speeds-pointwise-relaxation'] = phi4KinkSecantSpeedsPointwiseRelaxationArt.colors;
const stonesTurnedArt = require('./stones-turned-art');
art['stones-turned'] = stonesTurnedArt.draw;
palette['stones-turned'] = stonesTurnedArt.colors;
const kleinGordonThreePointOscillatorsArt = require('./klein-gordon-three-point-oscillators-art');
art['klein-gordon-three-point-oscillators'] = kleinGordonThreePointOscillatorsArt.draw;
palette['klein-gordon-three-point-oscillators'] = kleinGordonThreePointOscillatorsArt.colors;
const cubicSchrodingerBlowUpModeStabilityArt = require('./cubic-schrodinger-blow-up-mode-stability-art');
art['cubic-schrodinger-blow-up-mode-stability'] = cubicSchrodingerBlowUpModeStabilityArt.draw;
palette['cubic-schrodinger-blow-up-mode-stability'] = cubicSchrodingerBlowUpModeStabilityArt.colors;
const waveMapBlowUpThresholdArt = require('./wave-map-blow-up-threshold-art');
art['wave-map-blow-up-threshold'] = waveMapBlowUpThresholdArt.draw;
palette['wave-map-blow-up-threshold'] = waveMapBlowUpThresholdArt.colors;
const larsonPenstonCollapseWithoutSymmetryArt = require('./larson-penston-collapse-without-symmetry-art');
art['larson-penston-collapse-without-symmetry'] = larsonPenstonCollapseWithoutSymmetryArt.draw;
palette['larson-penston-collapse-without-symmetry'] = larsonPenstonCollapseWithoutSymmetryArt.colors;
const stableConvectiveDynamoArt = require('./stable-convective-dynamo-art');
art['stable-convective-dynamo'] = stableConvectiveDynamoArt.draw;
palette['stable-convective-dynamo'] = stableConvectiveDynamoArt.colors;
const lorenzPermanentChaosThresholdArt = require('./lorenz-permanent-chaos-threshold-art');
art['lorenz-permanent-chaos-threshold'] = lorenzPermanentChaosThresholdArt.draw;
palette['lorenz-permanent-chaos-threshold'] = lorenzPermanentChaosThresholdArt.colors;
const kingClusterOscillationThresholdArt = require('./king-cluster-oscillation-threshold-art');
art['king-cluster-oscillation-threshold'] = kingClusterOscillationThresholdArt.draw;
palette['king-cluster-oscillation-threshold'] = kingClusterOscillationThresholdArt.colors;
const randomNetworkUnstableRestStatesArt = require('./random-network-unstable-rest-states-art');
art['random-network-unstable-rest-states'] = randomNetworkUnstableRestStatesArt.draw;
palette['random-network-unstable-rest-states'] = randomNetworkUnstableRestStatesArt.colors;
const faradayWavesInATankArt = require('./faraday-waves-in-a-tank-art');
art['faraday-waves-in-a-tank'] = faradayWavesInATankArt.draw;
palette['faraday-waves-in-a-tank'] = faradayWavesInATankArt.colors;
const rotatingConvectionNoAverageHeatFluxArt = require('./rotating-convection-no-average-heat-flux-art');
art['rotating-convection-no-average-heat-flux'] = rotatingConvectionNoAverageHeatFluxArt.draw;
palette['rotating-convection-no-average-heat-flux'] = rotatingConvectionNoAverageHeatFluxArt.colors;
const lorenzAttractorSmoothAveragesArt = require('./lorenz-attractor-smooth-averages-art');
art['lorenz-attractor-smooth-averages'] = lorenzAttractorSmoothAveragesArt.draw;
palette['lorenz-attractor-smooth-averages'] = lorenzAttractorSmoothAveragesArt.colors;
const steadyInputSingleRestingStateArt = require('./steady-input-single-resting-state-art');
art['steady-input-single-resting-state'] = steadyInputSingleRestingStateArt.draw;
palette['steady-input-single-resting-state'] = steadyInputSingleRestingStateArt.colors;
const smallImperfectionSelectsHeatCurrentArt = require('./small-imperfection-selects-heat-current-art');
art['small-imperfection-selects-heat-current'] = smallImperfectionSelectsHeatCurrentArt.draw;
palette['small-imperfection-selects-heat-current'] = smallImperfectionSelectsHeatCurrentArt.colors;
const typicalNumberOfRestingStatesArt = require('./typical-number-of-resting-states-art');
art['typical-number-of-resting-states'] = typicalNumberOfRestingStatesArt.draw;
palette['typical-number-of-resting-states'] = typicalNumberOfRestingStatesArt.colors;
const lorenzWeakPeriodicHeatingResponseArt = require('./lorenz-weak-periodic-heating-response-art');
art['lorenz-weak-periodic-heating-response'] = lorenzWeakPeriodicHeatingResponseArt.draw;
palette['lorenz-weak-periodic-heating-response'] = lorenzWeakPeriodicHeatingResponseArt.colors;
const hopfieldNetworkDamageRepairArt = require('./hopfield-network-damage-repair-art');
art['hopfield-network-damage-repair'] = hopfieldNetworkDamageRepairArt.draw;
palette['hopfield-network-damage-repair'] = hopfieldNetworkDamageRepairArt.colors;
const equalTrafficWavesInstabilityArt = require('./equal-traffic-waves-instability-art');
art['equal-traffic-waves-instability'] = equalTrafficWavesInstabilityArt.draw;
palette['equal-traffic-waves-instability'] = equalTrafficWavesInstabilityArt.colors;
const equalRollWavesPersistenceArt = require('./equal-roll-waves-persistence-art');
art['equal-roll-waves-persistence'] = equalRollWavesPersistenceArt.draw;
palette['equal-roll-waves-persistence'] = equalRollWavesPersistenceArt.colors;
const replenishmentTurnoverHardnessArt = require('./replenishment-turnover-hardness-art');
art['replenishment-turnover-hardness'] = replenishmentTurnoverHardnessArt.draw;
palette['replenishment-turnover-hardness'] = replenishmentTurnoverHardnessArt.colors;
const ridgeUniformSampleThresholdArt = require('./ridge-uniform-sample-threshold-art');
art['ridge-uniform-sample-threshold'] = ridgeUniformSampleThresholdArt.draw;
palette['ridge-uniform-sample-threshold'] = ridgeUniformSampleThresholdArt.colors;
const undecidableLightRayThresholdArt = require('./undecidable-light-ray-threshold-art');
art['undecidable-light-ray-threshold'] = undecidableLightRayThresholdArt.draw;
palette['undecidable-light-ray-threshold'] = undecidableLightRayThresholdArt.colors;
const spiralWaveMeanderingOnsetArt = require('./spiral-wave-meandering-onset-art');
art['spiral-wave-meandering-onset'] = spiralWaveMeanderingOnsetArt.draw;
palette['spiral-wave-meandering-onset'] = spiralWaveMeanderingOnsetArt.colors;
const taylorVorticesStableRotatingWaveArt = require('./taylor-vortices-stable-rotating-wave-art');
art['taylor-vortices-stable-rotating-wave'] = taylorVorticesStableRotatingWaveArt.draw;
palette['taylor-vortices-stable-rotating-wave'] = taylorVorticesStableRotatingWaveArt.colors;
const convectionRollsNoGrowingWaveArt = require('./convection-rolls-no-growing-wave-art');
art['convection-rolls-no-growing-wave'] = convectionRollsNoGrowingWaveArt.draw;
palette['convection-rolls-no-growing-wave'] = convectionRollsNoGrowingWaveArt.colors;
const favouriteShareForOneFairSharesForTwoArt = require('./favourite-share-for-one-fair-shares-for-two-art');
art['favourite-share-for-one-fair-shares-for-two'] = favouriteShareForOneFairSharesForTwoArt.draw;
palette['favourite-share-for-one-fair-shares-for-two'] = favouriteShareForOneFairSharesForTwoArt.colors;
const howFullCanARepeatingTimetableBeArt = require('./how-full-can-a-repeating-timetable-be-art');
art['how-full-can-a-repeating-timetable-be'] = howFullCanARepeatingTimetableBeArt.draw;
palette['how-full-can-a-repeating-timetable-be'] = howFullCanARepeatingTimetableBeArt.colors;
const howMuchTimeMustOneInspectorWasteArt = require('./how-much-time-must-one-inspector-waste-art');
art['how-much-time-must-one-inspector-waste'] = howMuchTimeMustOneInspectorWasteArt.draw;
palette['how-much-time-must-one-inspector-waste'] = howMuchTimeMustOneInspectorWasteArt.colors;
const howHighCanAnEpidemicPeakArt = require('./how-high-can-an-epidemic-peak-art');
art['how-high-can-an-epidemic-peak'] = howHighCanAnEpidemicPeakArt.draw;
palette['how-high-can-an-epidemic-peak'] = howHighCanAnEpidemicPeakArt.colors;
const dominationTransferArt = require('./domination-transfer-art');
art['domination-versus-maximal-matching'] = dominationTransferArt.draw;
palette['domination-versus-maximal-matching'] = dominationTransferArt.colors;
const localEdgeDeletionArt = require('./local-edge-deletion-art');
art['local-edge-deletion-chromatic-budgets'] = localEdgeDeletionArt.draw;
palette['local-edge-deletion-chromatic-budgets'] = localEdgeDeletionArt.colors;
const stableExtraWorkersArt = require('./stable-extra-workers-art');
art['stable-matchings-with-a-few-extra-workers'] = stableExtraWorkersArt.draw;
palette['stable-matchings-with-a-few-extra-workers'] = stableExtraWorkersArt.colors;
const collisionIdealsArt = require('./collision-ideals-art');
art['when-shifted-variables-collide'] = collisionIdealsArt.draw;
palette['when-shifted-variables-collide'] = collisionIdealsArt.colors;
const actuatorLagArt = require('./actuator-lag-art');
art['price-of-actuator-lag-collision-avoidance'] = actuatorLagArt.draw;
palette['price-of-actuator-lag-collision-avoidance'] = actuatorLagArt.colors;
const spareCapacityCountsArt = require('./spare-capacity-counts-art');
art['counts-certify-spare-capacity'] = spareCapacityCountsArt.draw;
palette['counts-certify-spare-capacity'] = spareCapacityCountsArt.colors;
const lorentzianSumRuleArt = require('./lorentzian-sum-rule-art');
art['lorentzian-graviton-finite-energy-consistency'] = lorentzianSumRuleArt.draw;
palette['lorentzian-graviton-finite-energy-consistency'] = lorentzianSumRuleArt.colors;
const fluxCubicArt = require('./flux-cubic-art');
art['flux-cubic-discriminant-de-sitter'] = fluxCubicArt.draw;
palette['flux-cubic-discriminant-de-sitter'] = fluxCubicArt.colors;
const causalActionVarianceArt = require('./causal-action-variance-art');
art['causal-set-action-fluctuations'] = causalActionVarianceArt.draw;
palette['causal-set-action-fluctuations'] = causalActionVarianceArt.colors;
const discoveryMixturesArt = require('./discovery-mixtures-art');
art['discovery-matrices-product-mixtures'] = discoveryMixturesArt.draw;
palette['discovery-matrices-product-mixtures'] = discoveryMixturesArt.colors;
const equalSharesBudgetArt = require('./equal-shares-budget-art');
art['equal-shares-virtual-budget-complexity'] = equalSharesBudgetArt.draw;
palette['equal-shares-virtual-budget-complexity'] = equalSharesBudgetArt.colors;
const gpFundingMorbidityArt = require('./gp-funding-morbidity-art');
art['gp-funding-index-morbidity-robust-tests'] = gpFundingMorbidityArt.draw;
palette['gp-funding-index-morbidity-robust-tests'] = gpFundingMorbidityArt.colors;
const winRatioRangeArt = require('./win-ratio-range-art');
art['win-ratio-four-curve-bounds'] = winRatioRangeArt.draw;
palette['win-ratio-four-curve-bounds'] = winRatioRangeArt.colors;
const publicationBiasWitnessArt = require('./publication-bias-witness-art');
art['two-precision-publication-bias'] = publicationBiasWitnessArt.draw;
palette['two-precision-publication-bias'] = publicationBiasWitnessArt.colors;
const inferenceEvidenceArt = require('./inference-evidence-art');
art['scientific-inference-limits-evidence-measurement'] = inferenceEvidenceArt.draw;
palette['scientific-inference-limits-evidence-measurement'] = inferenceEvidenceArt.colors;
const reggeAreasArt = require('./regge-areas-art');
art['regge-triangle-areas-unique-metric'] = reggeAreasArt.draw;
palette['regge-triangle-areas-unique-metric'] = reggeAreasArt.colors;
const csgDiamondArt = require('./csg-diamond-art');
art['causal-set-growth-percolation-density'] = csgDiamondArt.draw;
palette['causal-set-growth-percolation-density'] = csgDiamondArt.colors;
const airyReplicasArt = require('./airy-replicas-art');
art['airy-edge-replica-moments'] = airyReplicasArt.draw;
palette['airy-edge-replica-moments'] = airyReplicasArt.colors;
const wakhareRootsArt = require('./wakhare-roots-art');
art['wakhare-entropy-polynomial-root-counts'] = wakhareRootsArt.draw;
palette['wakhare-entropy-polynomial-root-counts'] = wakhareRootsArt.colors;
const consecutivePatternsArt = require('./consecutive-patterns-art');
art['consecutive-pattern-popularity-deletion'] = consecutivePatternsArt.draw;
palette['consecutive-pattern-popularity-deletion'] = consecutivePatternsArt.colors;
const hausdorffMomentArt = require('./hausdorff-moment-art');
art['integrated-hausdorff-moment-singular-values'] = hausdorffMomentArt.draw;
palette['integrated-hausdorff-moment-singular-values'] = hausdorffMomentArt.colors;
art['clique-corona-unimodality-thresholds'] = cliqueCoronaArt.draw;
palette['clique-corona-unimodality-thresholds'] = cliqueCoronaArt.colors;
art['bounded-degree-domination-peaks'] = boundedDomPeaksArt.draw;
palette['bounded-degree-domination-peaks'] = boundedDomPeaksArt.colors;
art['schatten-strict-dimension-growth'] = schattenGrowthArt.draw;
palette['schatten-strict-dimension-growth'] = schattenGrowthArt.colors;
art['tree-amplitude-zeros-path-modulus-bound'] = treeAmplitudeArt.draw;
palette['tree-amplitude-zeros-path-modulus-bound'] = treeAmplitudeArt.colors;
art['renyi-heat-first-failing-derivative'] = require('./renyi-first-fail-art').draw;
palette['renyi-heat-first-failing-derivative'] = require('./renyi-first-fail-art').colors;
art['rademacher-stop-loss-concave-comparison'] = require('./rademacher-overshoot-art').draw;
palette['rademacher-stop-loss-concave-comparison'] = require('./rademacher-overshoot-art').colors;
art['best-worst-voting-approval-winners'] = require('./best-worst-art').draw;
palette['best-worst-voting-approval-winners'] = require('./best-worst-art').colors;
art['median-skewness-additive-noise'] = require('./median-skew-art').draw;
palette['median-skewness-additive-noise'] = require('./median-skew-art').colors;
art['archimedean-quadrant-dependence-exchangeable-ranks'] = require('./quadrant-ranks-art').draw;
palette['archimedean-quadrant-dependence-exchangeable-ranks'] = require('./quadrant-ranks-art').colors;
art['complete-graph-reliability-zeros'] = require('./reliability-zeros-art').draw;
palette['complete-graph-reliability-zeros'] = require('./reliability-zeros-art').colors;
art['deformed-monotone-hurwitz-root-motion'] = require('./hurwitz-roots-art').draw;
palette['deformed-monotone-hurwitz-root-motion'] = require('./hurwitz-roots-art').colors;
art['commuting-permutations-few-orbits'] = require('./commuting-orbits-art').draw;
palette['commuting-permutations-few-orbits'] = require('./commuting-orbits-art').colors;
art['rational-fibonacci-catalan-positivity'] = require('./fibonacci-catalan-art').draw;
palette['rational-fibonacci-catalan-positivity'] = require('./fibonacci-catalan-art').colors;
art['normalised-distance-laplacian-upper-edge'] = require('./distance-laplacian-edge-art').draw;
palette['normalised-distance-laplacian-upper-edge'] = require('./distance-laplacian-edge-art').colors;
const drsResidualArt = require('./douglas-rachford-residual-art');
art['douglas-rachford-residual-counterexamples'] = drsResidualArt.draw;
palette['douglas-rachford-residual-counterexamples'] = drsResidualArt.colors;
art['finite-normal-observation-windows'] = normalObservationArt.draw;
palette['finite-normal-observation-windows'] = normalObservationArt.colors;
for (const slug of requested) {
  if (!art[slug]) throw new Error(`Unknown art slug: ${slug}`);
}
// House banner layout since 28 September 2026 (docs/ART_DIRECTION.md): a headline, short
// plain-English text, a caveat and a labelled diagram. These covers predate it or are the
// deliberate image-led motifs; any other release banner without text is refused (owner, 12 Dec 2026).
const LEGACY_TEXT_FREE = new Set([
  'assurance', 'biased-transposition-profile-counterexample', 'bilateral-deficiency-regular-dim',
  'catenary-placement-classification', 'cooper-spencer-temporal-unimodality',
  'degree-difference-affine-slices', 'erdos-848-all-n', 'fano-plane-spectrum',
  'gk-shared-phosphatase-connectedness', 'irreducible-pushforwards-quartic-transitions', 'medal-bronze',
  'medal-gold', 'medal-platinum', 'medal-silver', 'medal-teal', 'median-radius-obstructions', 'productivity',
  'quartic-inverse-coefficients', 'reducible-incidence-divisors', 'sharp-bilagrangian-smoothness',
  'tcell-exactly-five', 'two-class-transposition-profiles', 'unlinked-gamma-regression', 'vr2-k4-equals-20',
  'wishart-reachable-noise'
]);
for (const [slug, fn] of Object.entries(art)) {
  if (requested.size && !requested.has(slug)) continue;
  const [a, b] = palette[slug];
  let svg = frame(fn(a, b), a, b, bannerPalette(slug));
  if (slug === 'causal-diamond') svg = withDescription(svg, diamondArt.description);
  if (slug === 'schatten-hlawka-endpoint') svg = withDescription(svg, 'Proposition 6: for fixed positive amplitude z and fixed positive linear scale, the endpoint coefficient is min(z,2)/(1+z). The plotted exact function peaks uniquely at z=2 with value 2/3. The displayed range is 0 to 6; z=0 is only its limiting value. This is not an upper bound or sharpness claim for unrestricted Schatten–Hlawka constants.');
  if (slug === 'entropy-continuity-stability') svg = withDescription(svg, entropyStabilityArt.description);
  if (slug === 'gaussian-radon-one-point-extension') svg = withDescription(svg, gaussianRadonArt.description);
  if (slug === 'equivariant-inverse-z-unimodality') svg = withDescription(svg, inverseZArt.description);
  if (slug === 'reversible-negative-eigenfunction-moments') svg = withDescription(svg, reversibleMomentsArt.description);
  if (slug === 'gaussian-entropic-support-geometry') svg = withDescription(svg, gaussianSupportArt.description);
  if (slug === 'douglas-rachford-residual-counterexamples') svg = withDescription(svg, drsResidualArt.description);
  if (slug === 'gaussian-rkhs-arbitrary-noise-mixtures') svg = withDescription(svg, gaussianMixtureGatesArt.description);
  if (slug === 'permanent-on-top-fixed-rank-rates') svg = withDescription(svg, permOnTopRatesArt.description);
  if (slug === 'higher-permanental-compounds-fixed-rank') svg = withDescription(svg, higherCompoundsArt.description);
  if (slug === 'critical-chain-bound-energy') svg = withDescription(svg, criticalChainArt.description);
  if (slug === 'null-cone-clock-uv-obstructions') svg = withDescription(svg, nullConeClockArt.description);
  if (slug === 'fixed-weight-pooling-tail-index') svg = withDescription(svg, poolingArt.description);
  if (slug === 'shifted-cyclotomic-quotient-counterexamples') svg = withDescription(svg, shiftedCycloArt.description);
  if (slug === 'weighted-lottery-group-requests') svg = withDescription(svg, lotteryArt.description);
  if (slug === 'normalised-distance-laplacian-arithmetic-gap') svg = withDescription(svg, distGapArt.description);
  if (slug === 'order-statistic-rank-concordance-shifted-strips') svg = withDescription(svg, rankConcArt.description);
  if (slug === 'renyi-uniform-threshold-three-fifths') svg = withDescription(svg, uniThrArt.description);
  if (slug === 'tree-log-concavity-linear-gap') svg = withDescription(svg, treeGapArt.description);
  if (slug === 'discovery-matrices-every-product-order') svg = withDescription(svg, discEveryArt.description);
  if (slug === 'cachin-renyi-information-combining') svg = withDescription(svg, cachinArt.description);
  if (slug === 'absolute-stable-portfolio-crossings') svg = withDescription(svg, absStableArt.description);
  if (slug === 'renyi-entropy-growth-exponential-transition') svg = withDescription(svg, renyiGrowthArt.description);
  if (slug === 'tree-independence-polynomial-antichains') svg = withDescription(svg, treeAntichainsArt.description);
  if (slug === 'tree-amplitude-zeros-path-modulus-bound') svg = withDescription(svg, treeAmplitudeArt.description);
  if (slug === 'schatten-strict-dimension-growth') svg = withDescription(svg, schattenGrowthArt.description);
  if (slug === 'bounded-degree-domination-peaks') svg = withDescription(svg, boundedDomPeaksArt.description);
  if (slug === 'clique-corona-unimodality-thresholds') svg = withDescription(svg, cliqueCoronaArt.description);
  if (slug === 'integrated-hausdorff-moment-singular-values') svg = withDescription(svg, hausdorffMomentArt.description);
  if (slug === 'causal-set-action-boundary-joints') svg = withDescription(svg, csbJointsArt.description);
  if (slug === 'causal-order-curvature-precision') svg = withDescription(svg, curvatureNoiseArt.description);
  if (slug === 'holographic-contraction-proof-extension') svg = withDescription(svg, holographicFoldArt.description);
  if (slug === 'horizon-molecules-single-sprinkling') svg = withDescription(svg, horizonMoleculesArt.description);
  if (slug === 'bilayer-causal-set-path-sums') svg = withDescription(svg, bilayerSumsArt.description);
  if (slug === 'classical-feedback-gravity-phase-gate') svg = withDescription(svg, feedbackPhaseGateArt.description);
  if (slug === 'rigid-orientifold-gradient-bound') svg = withDescription(svg, orientifoldGradientArt.description);
  if (slug === 'n8-supergravity-four-graviton-cut-all-loop') svg = withDescription(svg, sugraCutArt.description);
  if (slug === 'nested-region-operator-valued-weights') svg = withDescription(svg, nestedRegionWeightsArt.description);
  if (slug === 'observer-rule-closed-universes') svg = withDescription(svg, observerOverlapArt.description);
  if (slug === 'flux-casimir-three-dimensional-instability') svg = withDescription(svg, fluxCasimirArt.description);
  if (slug === 'modular-airy-covariance-obstruction') svg = withDescription(svg, modularAiryArt.description);
  if (slug === 'ds3-static-patch-repeated-levels') svg = withDescription(svg, ds3LevelsArt.description);
  if (slug === 'no-bounded-overhead-e-process') svg = withDescription(svg, coinDelayArt.description);
  if (slug === 'causal-set-quadratic-post-window') svg = withDescription(svg, causalWindowArt.description);
  if (slug === 'epidemic-peak-allocation-certificates') svg = withDescription(svg, epidemicPeakBracketArt.description);
  if (slug === 'two-store-hindsight-capacity') svg = withDescription(svg, twoStoreHindsightArt.description);
  if (slug === 'storage-fleet-standing-loss') svg = withDescription(svg, fleetStandingLossArt.description);
  if (slug === 'worst-case-queueing-delay-two-moments') svg = withDescription(svg, queueTwoMomentsArt.description);
  if (slug === 'how-many-can-benefit-and-by-how-much') svg = withDescription(svg, benefitArt.description);
  if (slug === 'when-letter-counts-decide-the-spectrum') svg = withDescription(svg, letterCountsArt.description);
  if (slug === 'two-substitutions-refute-s-adic-pisot-conjectures') svg = withDescription(svg, twoSubstitutionsArt.description);
  if (slug === 'price-of-actuator-lag-collision-avoidance') svg = withDescription(svg, actuatorLagArt.description);
  if (slug === 'waiting-for-a-compatible-kidney') svg = withDescription(svg, kidneyExchangeArt.description);
  if (slug === 'negative-flow-polynomials-above-six') svg = withDescription(svg, flowPolynomialArt.description);
  if (slug === 'randic-index-matching-number-minimisers') svg = withDescription(svg, randicWindmillArt.description);
  if (slug === 'compositions-tangent-to-the-identity') svg = withDescription(svg, tangentIdentityArt.description);
  if (slug === 'domination-versus-maximal-matching') svg = withDescription(svg, dominationTransferArt.description);
  if (slug === 'local-edge-deletion-chromatic-budgets') svg = withDescription(svg, localEdgeDeletionArt.description);
  if (slug === 'stable-matchings-with-a-few-extra-workers') svg = withDescription(svg, stableExtraWorkersArt.description);
  if (slug === 'when-shifted-variables-collide') svg = withDescription(svg, collisionIdealsArt.description);
  if (slug === 'when-discoveries-come-in-groups') svg = withDescription(svg, discoveriesGroupsArt.description);
  if (slug === 'survival-curves-stratified-hazard-ratio') svg = withDescription(svg, survivalHrArt.description);
  if (slug === 'shuffled-gaussian-adaptive-queries') svg = withDescription(svg, shuffledGaussianArt.description);
  if (slug === 'weighted-conformal-shared-calibration') svg = withDescription(svg, weightedConformalArt.description);
  if (slug === 'predicting-discoveries-overlapping-observations') svg = withDescription(svg, overlappingDiscoveriesArt.description);
  if (slug === 'when-one-queue-always-goes-first') svg = withDescription(svg, oneQueueFirstArt.description);
  if (slug === 'deletion-channel-run-history') svg = withDescription(svg, deletionRunHistoryArt.description);
  if (slug === 'rayleigh-benard-wall-response') svg = withDescription(svg, rayleighBenardWallArt.description);
  if (slug === 'counts-certify-spare-capacity') svg = withDescription(svg, spareCapacityCountsArt.description);
  if (slug === 'lorentzian-graviton-finite-energy-consistency') svg = withDescription(svg, lorentzianSumRuleArt.description);
  if (slug === 'flux-cubic-discriminant-de-sitter') svg = withDescription(svg, fluxCubicArt.description);
  if (slug === 'causal-set-action-fluctuations') svg = withDescription(svg, causalActionVarianceArt.description);
  if (slug === 'discovery-matrices-product-mixtures') svg = withDescription(svg, discoveryMixturesArt.description);
  if (slug === 'equal-shares-virtual-budget-complexity') svg = withDescription(svg, equalSharesBudgetArt.description);
  if (slug === 'gp-funding-index-morbidity-robust-tests') svg = withDescription(svg, gpFundingMorbidityArt.description);
  if (slug === 'win-ratio-four-curve-bounds') svg = withDescription(svg, winRatioRangeArt.description);
  if (slug === 'two-precision-publication-bias') svg = withDescription(svg, publicationBiasWitnessArt.description);
  if (slug === 'scientific-inference-limits-evidence-measurement') svg = withDescription(svg, inferenceEvidenceArt.description);
  if (slug === 'regge-triangle-areas-unique-metric') svg = withDescription(svg, reggeAreasArt.description);
  if (slug === 'causal-set-growth-percolation-density') svg = withDescription(svg, csgDiamondArt.description);
  if (slug === 'airy-edge-replica-moments') svg = withDescription(svg, airyReplicasArt.description);
  if (slug === 'wakhare-entropy-polynomial-root-counts') svg = withDescription(svg, wakhareRootsArt.description);
  if (slug === 'consecutive-pattern-popularity-deletion') svg = withDescription(svg, consecutivePatternsArt.description);
  if (slug === 'renyi-heat-first-failing-derivative') svg = withDescription(svg, require('./renyi-first-fail-art').description);
  if (slug === 'rademacher-stop-loss-concave-comparison') svg = withDescription(svg, require('./rademacher-overshoot-art').description);
  if (slug === 'best-worst-voting-approval-winners') svg = withDescription(svg, require('./best-worst-art').description);
  if (slug === 'median-skewness-additive-noise') svg = withDescription(svg, require('./median-skew-art').description);
  if (slug === 'archimedean-quadrant-dependence-exchangeable-ranks') svg = withDescription(svg, require('./quadrant-ranks-art').description);
  if (slug === 'complete-graph-reliability-zeros') svg = withDescription(svg, require('./reliability-zeros-art').description);
  if (slug === 'deformed-monotone-hurwitz-root-motion') svg = withDescription(svg, require('./hurwitz-roots-art').description);
  if (slug === 'commuting-permutations-few-orbits') svg = withDescription(svg, require('./commuting-orbits-art').description);
  if (slug === 'rational-fibonacci-catalan-positivity') svg = withDescription(svg, require('./fibonacci-catalan-art').description);
  if (slug === 'normalised-distance-laplacian-upper-edge') svg = withDescription(svg, require('./distance-laplacian-edge-art').description);
  if (slug === 'finite-normal-observation-windows') svg = withDescription(svg, normalObservationArt.description);
  if(slug==='assignment-aligned-effective-states')svg = withDescription(svg, assignmentAlignedArt.description);
  if(slug==='sharp-rank-three-chollet-order-five')svg = withDescription(svg, cholletRank3Art.description);
  if(slug==='compartment-fragmentation-phase-classification')svg = withDescription(svg, astochasticArt.descriptions.compartment);
  if(slug==='davis-yin-gap-sharpness')svg = withDescription(svg, astochasticArt.descriptions.davisYin);
  if(slug==='gaussian-cosine-local-stability')svg = withDescription(svg, require('./gaussian-cosine-art').description);
  if(slug==='rfim-unbounded-fields-entropy')svg = withDescription(svg, require('./rfim-entropy-art').description);
  if(slug==='uniform-split-reliability')svg = withDescription(svg, require('./split-reliability-art').description);
  if(slug==='signed-kuramoto-positive-networks')svg = withDescription(svg, require('./signed-kuramoto-art').description);
  if (['two-host-dormancy-oscillations','infinite-birth-death-thinned-counts'].includes(slug)) {
    const spec=require(slug==='two-host-dormancy-oscillations'?'./dormancy-art':'./thinned-counts-art');
    svg=svg.replace(/<text /g,'<text class="og-hide" ');
    svg = withDescription(svg, spec.description);
  }
  if (slug === 'sharp-logconcave-moment-comparison') svg = withDescription(svg, require('./mrtt-art').description);
  if (slug === 'iid-multiunit-prophet-limits') svg = withDescription(svg, require('./prophet-art').description);
  if (slug === 'prophet-over-time-limit') svg = withDescription(svg, require('./prophet-over-time-art').description);
  if (slug === 'finite-signal-quadratic-substitutes') svg = withDescription(svg, require('./finite-signals-art').description);
  if (slug === 'complementary-disclosures') svg = withDescription(svg, require('./complementary-disclosures-art').description);
  if (slug === 'state-contingent-comparability') svg = withDescription(svg, require('./state-contingent-art').description);
  if (slug === 'katthan-betti-poset-counterexample') svg = withDescription(svg, require('./katthan-art').description);
  if (slug === 'unique-equilibrium-lsi-separation') svg = withDescription(svg, require('./lsi-separation-art').description);
  if (slug === 'ferromagnetic-full-threshold-glauber') svg = withDescription(svg, require('./ferromagnetic-trimming-art').description);
  if (slug === 'rbm-nonnegative-logarithmic-mixing') svg = withDescription(svg, require('./rbm-mixing-art').description);
  if (slug === 'kawasaki-analytic-fast-regimes') svg = withDescription(svg, require('./kawasaki-art').description);
  if (slug === 'inclusion-link-chernoff-concentration') svg = withDescription(svg, require('./inclusion-link-chernoff-art').description);
  if (slug === "fkk-majority-partitions") svg = withDescription(svg, fkkMajorityArt.description);
  if (slug === 'debt-disclosure-bounds') svg = withDescription(svg, require('./debt-disclosure-art').description);
  if (['rational-laguerre-mosaics','centroidal-equilibrium-creation'].includes(slug)) svg = withDescription(svg, mosaicAbrasionArt.descriptions[slug==='rational-laguerre-mosaics'?'mosaics':'abrasion']);
  if (slug === 'concentratable-entanglement-spectator-counterexample') svg = withDescription(svg, ceSpectatorArt.description);
  if (slug === 'reverse-reaction-attracting-oscillations') svg = withDescription(svg, reverseReactionArt.description);
  if (slug === 'robust-gaussian-inverse-estimation') svg = withDescription(svg, robustInverseArt.description);
  if (slug === 'k2p-tree-network-counterexample') svg = withDescription(svg, k2pArt.description);
  if (slug === 'seven-cycle-fourth-power-upper112') svg = withDescription(svg, sevenCycleArt.description);
  if (slug === 'horton-tokunaga-kingman-asymptotics') svg = withDescription(svg, hortonArt.description);
  if (slug === 'quadratic-equilibrium-sharpness') svg = withDescription(svg, quadraticEquilibriumArt.description);
  if (slug === 'tree-network-separation') svg = withDescription(svg, treeNetworkArt.description);
  if (slug === 'three-copy-werner-undistillability') svg = withDescription(svg, wernerArt.description);
  if (slug === 'wilhelm-heinrich-large-gain') svg = withDescription(svg, wilhelmArt.description);
  if (slug === 'hidden-dissipation-floor') svg = withDescription(svg, hiddenDissipationArt.description);
  if (slug === 'ctln-six-is-minimal') svg = withDescription(svg, ctlnArt.description);
  if (slug === 'central-configuration-kernel-rigidity') svg = withDescription(svg, centralKernelArt.description);
  if (slug === 'multiplane-lensing-sparse-bound') svg = withDescription(svg, multiplaneLensingArt.description);
  if (slug === 'kagome-aklt-spectral-gap') svg = withDescription(svg, akltArt.description);
  if (slug === 'regular-heptagon-octagon-local-minimality') svg = withDescription(svg, polygonsArt.description);
  if (slug === 'square-maximises-dirichlet-ratio-quadrilaterals') svg = withDescription(svg, quadrilateralRatioArt.description);
  if (slug === 'planar-transport-map-sensitivity-certificates') svg = withDescription(svg, transportSensitivityArt.description);
  if (slug === 'bunkbed-flow-obstructions') svg = withDescription(svg, bunkbedArt.description);
  if (slug === 'szollosi-mub-exclusion') svg = withDescription(svg, szollosiArt.description);
  if (slug === 'modular-code-obstructions') svg = withDescription(svg, modularCodeArt.description);
  if (slug === 'pmms-three-agents-eight-goods') svg = withDescription(svg, pmmsEightArt.description);
  if (slug === 'noninteger-sliced-wasserstein') svg = withDescription(svg, slicedWassersteinArt.description);
  if (slug === 'cross-polytope-signaling-dimension-six') svg = withDescription(svg, crossPolytopeArt.description);
  if (slug === 'delayed-cascade-recovery') svg = withDescription(svg, delayedCascadeArt.description);
  if (slug === 'primitive-su-primitivity') svg = withDescription(svg, primitiveSuArt.description);
  if (slug === 'wales-20mph-attribution-manuscript') svg = withDescription(svg, walesManuscriptArt.description);
  if (slug === 'flat-schmidt-chains') svg = withDescription(svg, flatSchmidtArt.description);
  if (slug === 'levy-qsd-exponential-moments-restart') svg = withDescription(svg, require('./levy-qsd-art').description);
  if (slug === 'waiting-time-entropy-bound-counterexamples') svg = withDescription(svg, require('./waiting-time-art').description);
  if (slug === 'periodic-regulation-budget-monotonicity') svg = withDescription(svg, require('./periodic-regulation-art').description);
  if (slug === 'sharp-shannon-window-law') svg = withDescription(svg, require('./shannon-window-art').description);
  if (slug === 'sis-reconstruction-continuation') svg = withDescription(svg, require('./sis-continuation-art').description);
  if (slug === 'pass-and-swap-bounded-swaps') svg = withDescription(svg, require('./pass-and-swap-art').description);
  if (slug === 'gaussian-pnp-stability') svg = withDescription(svg, require('./gaussian-pnp-art').description);
  if (slug === 'hidden-architecture-exact-signal') svg = withDescription(svg, require('./hidden-architecture-art').description);
  if (slug === 'spectrally-negative-resetting-extremes') svg = withDescription(svg, require('./levy-resetting-extremes-art').description);
  if (slug === 'initialisation-dependent-fixation') svg = withDescription(svg, require('./initialisation-fixation-art').description);
  if (slug === 'mprk-nonnegative-two-cycles') svg = withDescription(svg, require('./mprk-two-cycle-art').description);
  if ([
    'wealth-snapshot-tax-revenue',
    'sharp-schwarz-constant-source-free-fields',
    'ridge-one-more-observation',
    'certified-neural-eigenspectra',
    'autocatalytic-core-washout',
    'protolunar-wind-sodium-energy-budget',
    'missed-divisions-lineage-trees',
    'opacity-line-core-ceiling-test',
    'stellarator-winding-surface-offset',
    'douglas-rachford-smooth-residual-bound',
    'k2p-shared-ratio-mimicry',
    'eulerian-flow-witnesses-near-three',
    'gradient-descent-final-gradient-conjecture',
    'short-gradient-descent-schedules',
    'douglas-rachford-exact-parameter-thresholds',
    'long-proximal-gradient-steps',
    'rgp-dynamic-step-bound-exact',
    'relatively-inexact-gradient-descent-exact-worst-case',
    'gradient-descent-averaging-two-steps',
    'proximal-gradient-constant-step-every-horizon',
    'proximal-gradient-silver-stepsizes-exact',
    'francis-double-shift-qr-open-sets',
    'nelder-mead-converges-in-the-plane',
    'levin-may-conjecture-delay-two',
    'euclidean-rings-of-integers-unconditional',
    'levin-may-conjecture-all-delays',
    'continuous-skolem-schanuel-unconditional',
    'sfs-resolvable-features-log-n',
    'generalised-wright-conjecture-band',
    'merle-raphael-spectral-property-dimension-threshold',
    'cyclic-jacobi-convergence-threshold',
    'zakharov-kuznetsov-spectral-hypotheses-proved',
    'energy-critical-wave-4d-coercivity-proved',
    'critical-gkdv-virial-estimate-proved',
    'stokes-waves-unstable-at-every-finite-depth',
    'boltzmann-fisher-information-power-laws-proved',
    'kelvin-stuart-vortex-rows-instability-complete-proofs',
    'couette-threshold-rayleigh-claim-proved',
    'kelvin-stuart-magnetic-islands',
    'kelvin-stuart-islands-coalescence',
    'implosion-nondegeneracy-condition',
    'plane-poiseuille-subcritical-bifurcation',
    'saffman-taylor-selection-simple-zero',
    'kinetic-undercooling-finger-selection',
    'phi4-kink-averaged-local-relaxation',
    'phi4-kink-secant-speeds-pointwise-relaxation',
    'stones-turned',
    'klein-gordon-three-point-oscillators',
    'cubic-schrodinger-blow-up-mode-stability',
    'wave-map-blow-up-threshold',
    'larson-penston-collapse-without-symmetry',
    'stable-convective-dynamo',
    'lorenz-permanent-chaos-threshold',
    'king-cluster-oscillation-threshold',
    'random-network-unstable-rest-states',
    'faraday-waves-in-a-tank',
    'rotating-convection-no-average-heat-flux',
    'lorenz-attractor-smooth-averages',
    'steady-input-single-resting-state',
    'small-imperfection-selects-heat-current',
    'typical-number-of-resting-states',
    'lorenz-weak-periodic-heating-response',
    'hopfield-network-damage-repair',
    'equal-traffic-waves-instability',
    'equal-roll-waves-persistence',
    'replenishment-turnover-hardness',
    'ridge-uniform-sample-threshold',
    'undecidable-light-ray-threshold',
    'spiral-wave-meandering-onset',
    'taylor-vortices-stable-rotating-wave',
    'convection-rolls-no-growing-wave',
    'favourite-share-for-one-fair-shares-for-two',
    'how-full-can-a-repeating-timetable-be',
    'how-much-time-must-one-inspector-waste',
    'how-high-can-an-epidemic-peak',
  ].includes(slug)) svg = withDescription(svg, require(`./${slug}-art`).description);
  if (motifs[slug]) svg = withDescription(svg, motifs[slug].description);
  if (slug === 'ptolemaic-negative-type') {
    svg = withDescription(svg, ptolemaicArt.description);
    writeSvg(path.join(OUT, slug + '-witness.svg'), ptolemaicArt.witness());
  }
  if (!/<text[\s>]/.test(svg) && !LEGACY_TEXT_FREE.has(slug)) {
    throw new Error(`${slug}: banner has no headline, text or labels; use the house layout in docs/ART_DIRECTION.md`);
  }
  writeSvg(path.join(OUT, slug + '.svg'), svg);
  if (slug === 'decision-geometry') {
    svg = withDescription(svg, decisionGeometryArt.description);
    writeSvg(path.join(OUT, slug + '.svg'), svg);
    writeSvg(path.join(OUT, slug + '-boundary.svg'), decisionGeometryArt.boundary());
  }
  console.log('art:', slug);
  if (slug === 'free-fermion-frustration-graphs') {
    svg = withDescription(svg, freeFermionArt.description);
    writeSvg(path.join(OUT, slug + '.svg'), svg);
    writeSvg(path.join(OUT, slug + '-parity.svg'), freeFermionArt.parity());
  }
}
