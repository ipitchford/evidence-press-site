#!/usr/bin/env node
/* Renders YouTube thumbnails (2560×1440, JPEG) to both the repository and
 * the maintainer's central thumbnail library.
 *
 * Run at authoring time (needs Playwright + Chromium):
 *   node tools/make-thumb.js                     # every release
 *   node tools/make-thumb.js erdos-848-all-n     # just one
 *   node tools/make-thumb.js --missing            # only missing repo files
 *   node tools/make-thumb.js --check              # no rendering; CI-safe
 *
 * The committed copy lives in thumbs/ rather than assets/ because these are
 * for YouTube, not for the site: assets/ is copied wholesale into dist/ and
 * would publish them. Every render is also mirrored to ~/thumbs (or
 * EVIDENCE_PRESS_THUMBNAIL_DIR), giving the maintainer one upload-ready folder
 * without sacrificing repository provenance.
 *
 * Design rules, learned from the first thumbnail in this family:
 *   - The headline must survive being 210px wide in a YouTube sidebar, so it
 *     is short, huge, and carries one accent phrase.
 *   - The hero panel states the actual result. A thumbnail for a mathematics
 *     release should show the mathematics, not a stock motif.
 *   - Nothing important goes in the bottom-right: YouTube stamps the duration
 *     badge there.
 *   - Claim discipline applies to artwork too. These releases are unrefereed
 *     candidates and the thumbnails say so; no thumbnail may imply a result
 *     is settled when the release itself does not.
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'thumbs');
const CENTRAL_OUT = process.env.EVIDENCE_PRESS_THUMBNAIL_DIR || path.join(os.homedir(), 'thumbs');
const W = 1280;
const H = 720;
const LIMIT = 2 * 1024 * 1024;   /* YouTube rejects thumbnails above 2 MB */

const PALETTES = {
  /* Warm, classical — number theory. */
  oxblood: {
    from: '#2b0a17', to: '#7c1d42', glow: '#b91c5c',
    ink: '#fff1f2', dim: '#f9a8c4', accent: '#fbbf24', rule: '#e11d6b',
    panel: 'rgba(255,241,242,.06)', panelEdge: 'rgba(251,191,36,.42)'
  },
  /* Cool, structural — algebraic geometry. */
  pine: {
    from: '#04231e', to: '#0a5348', glow: '#0f766e',
    ink: '#ecfdf5', dim: '#7fd8c4', accent: '#fbbf24', rule: '#2dd4bf',
    panel: 'rgba(236,253,245,.06)', panelEdge: 'rgba(45,212,191,.42)'
  },
  /* Deep blue — computation and verification. */
  cobalt: {
    from: '#071a3d', to: '#164e8a', glow: '#2563eb',
    ink: '#eff6ff', dim: '#93c5fd', accent: '#fde047', rule: '#60a5fa',
    panel: 'rgba(239,246,255,.07)', panelEdge: 'rgba(253,224,71,.42)'
  },
  /* Purple — synthesis and conceptual work. */
  aubergine: {
    from: '#21102f', to: '#633177', glow: '#9333ea',
    ink: '#faf5ff', dim: '#d8b4fe', accent: '#facc15', rule: '#c084fc',
    panel: 'rgba(250,245,255,.07)', panelEdge: 'rgba(250,204,21,.42)'
  },
  /* Burnished brown — history, institutions and applied work. */
  bronze: {
    from: '#2b1608', to: '#7c3f12', glow: '#c2410c',
    ink: '#fff7ed', dim: '#fdba74', accent: '#fde047', rule: '#fb923c',
    panel: 'rgba(255,247,237,.07)', panelEdge: 'rgba(253,224,71,.42)'
  },
  /* Dark cyan — policy and empirical identification. */
  lagoon: {
    from: '#06202b', to: '#0e5a6f', glow: '#0891b2',
    ink: '#ecfeff', dim: '#a5f3fc', accent: '#facc15', rule: '#22d3ee',
    panel: 'rgba(236,254,255,.07)', panelEdge: 'rgba(250,204,21,.42)'
  }
};

const savedPalettes = require('./thumbnail-palettes');

/* One spec per video. `hero` is raw HTML so each release can state its own
   result in its own notation. */
const SPECS = {
  'scientific-inference-limits-evidence-measurement': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 4 DECEMBER 2026', 'MATHEMATICAL STATISTICS · SEQUENTIAL INFERENCE'],
    head: ['How fast can data', '<em>settle a question?</em>'],
    headSize: 58,
    sub: 'Twelve papers, idealised models. Reporting the sparsest Gaussian causal graphs on p variables costs p(p−1)/2 expected changes of answer in the worst case, approached but never attained.',
    tag: 'UNREFEREED COLLECTION',
    hero: require('./inference-evidence-art').thumbnailHero()
  },
  'equal-shares-virtual-budget-complexity': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 4 DECEMBER 2026', 'COMPUTATIONAL SOCIAL CHOICE · PARTICIPATORY BUDGETING'],
    head: ['Equal Shares:', '<em>how much can it spend?</em>'],
    headSize: 58,
    sub: 'Same ballot, more virtual money: PLN 22,900 or PLN 252,900. Choosing the best virtual budget is NP-hard to approximate in general (cost utilities, binary costs); the Mileszki replay is counterfactual.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./equal-shares-budget-art').thumbnailHero()
  },
  'gp-funding-index-morbidity-robust-tests': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 4 DECEMBER 2026', 'HEALTH ECONOMICS · GP FUNDING FORMULA'],
    head: ['Morbidity in GP funding:', '<em>last or first?</em>'],
    headSize: 58,
    sub: 'Added after five other groups, recorded morbidity adds at most 1.44 points of R²; on its own it explains 43–46% of the variation in public 2016/17 data. Its rank depends on the attribution rule.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./gp-funding-morbidity-art').thumbnailHero()
  },
  'discovery-matrices-product-mixtures': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'STATISTICS · E-VALUES AND MULTIPLE TESTING'],
    head: ['Fast search: 418/21', '<em>exact: 55/7</em>'],
    headSize: 58,
    sub: 'Mixing product orders one and three breaks the fast discovery-matrix search; a sharp rule says which three-order mixtures are safe, and a certified algorithm covers every mixture.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./discovery-mixtures-art').thumbnailHero()
  },
  'win-ratio-four-curve-bounds': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'BIOSTATISTICS · CLINICAL TRIALS'],
    head: ['Four survival curves', '<em>one range of win ratios</em>'],
    headSize: 58,
    sub: 'Overall and event-free survival for two trial arms fix a sharp range of death-first win ratios: colon cancer 1.470–1.478 at 7 years; HF-ACTION straddles one at 3 and 4 years.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./win-ratio-range-art').thumbnailHero()
  },
  'two-precision-publication-bias': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'STATISTICS · META-ANALYSIS AND PUBLICATION BIAS'],
    head: ['Same published results', '<em>opposite mean effects</em>'],
    headSize: 58,
    sub: 'With study standard errors 1 and 2, effect laws with means −0.691, 0 and 0.691 can produce identical published results. A sharp threshold says when two precisions are enough.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./publication-bias-witness-art').thumbnailHero()
  },
  'causal-set-action-fluctuations': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CAUSAL SET THEORY'],
    head: ['Variance ~ 104 T log T', '<em>for the raw causal-set action</em>'],
    headSize: 58,
    sub: 'On a flat two-dimensional diamond the limit is approached slowly: about 75.5 T log T at T = 16,384, and 98.85 T log T even at T = 10<sup>24</sup>.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./causal-action-variance-art').thumbnailHero()
  },
  'no-bounded-overhead-e-process': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 6 DECEMBER 2026', 'STATISTICS · SEQUENTIAL TESTING'],
    head: ['One score for', '<em>every threshold?</em>'], headSize: 58,
    sub: 'With infinitely many coin groups, the extra observations needed by each fixed evidence process grow without bound on average.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./coin-delay-art').thumbnailHero()
  },
  'counts-certify-spare-capacity': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 10 DECEMBER 2026', 'QUEUEING · COST OF OBSERVATION'],
    head: ['How many head-counts', '<em>before you promise room?</em>'], headSize: 50,
    sub: 'A few well-timed records can be enough only if some tolerated risk is left after allowing for visits that cheap checks miss.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./spare-capacity-counts-art').thumbnailHero()
  },
  'how-many-can-benefit-and-by-how-much': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 10 DECEMBER 2026', 'TRIAL STATISTICS · WHO BENEFITS'],
    head: ['What does a best-case', '<em>“up to 73% benefit”</em>', '<em>really require?</em>'], headSize: 50,
    sub: 'Any population that reaches a reported best case must meet exact conditions on the size of gains and on survival. The pairings are hypothetical.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./benefit-art').thumbnailHero()
  },
  'when-letter-counts-decide-the-spectrum': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 10 DECEMBER 2026', 'SYMBOLIC DYNAMICS · PISOT CONJECTURES'],
    head: ['When does counting', 'letters <em>reveal a</em>', '<em>hidden rotation?</em>'], headSize: 50,
    sub: 'Letter counts are enough for typical sequences of replacement rules, but not for all. Two published versions of a conjecture fail.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./letter-counts-art').thumbnailHero()
  },
  'two-substitutions-refute-s-adic-pisot-conjectures': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 10 DECEMBER 2026', 'SYMBOLIC DYNAMICS · PISOT CONJECTURES'],
    head: ['Two fixed rules', '<em>break two tiling</em>', '<em>conjectures</em>'], headSize: 50,
    sub: 'Two substitutions on three letters meet every stated condition, yet one piece of their fractal is far too large to tile.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./two-substitutions-art').thumbnailHero()
  },
  'randic-index-matching-number-minimisers': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'GRAPH THEORY · RANDIĆ INDEX'],
    head: ['Which graphs have the', '<em>smallest Randić index?</em>'], headSize: 50,
    sub: 'For a large matching number the answer is a windmill with private leaves, and the best constant for the classical index is 3·2^(−1/3).',
    tag: 'UNREFEREED CANDIDATE', hero: require('./randic-windmill-art').thumbnailHero()
  },
  'compositions-tangent-to-the-identity': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'POLYNOMIAL MAPS · POLYDEGREE'],
    head: ['When does composing polynomials', '<em>give independent conditions?</em>'], headSize: 40,
    sub: 'Every vanishing coefficient of a composite tangent to the identity is an independent condition, which proves both clauses of the Polydegree Ideal Conjecture for all degrees.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./tangent-identity-art').thumbnailHero()
  },
  'domination-versus-maximal-matching': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'GRAPH THEORY · DOMINATION VS MATCHING'],
    head: ['When does a dominating set', '<em>beat a matching?</em>'], headSize: 44,
    sub: 'On cubic graphs, comparing domination with a smallest maximal matching is at least as hard as Max Cut, and regular counterexamples exist in all large degrees.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./domination-transfer-art').thumbnailHero()
  },
  'local-edge-deletion-chromatic-budgets': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'GRAPH THEORY · LOCAL EDGE DELETION'],
    head: ['Locally bipartite,', '<em>infinitely many colours?</em>'], headSize: 50,
    sub: 'Infinite chromatic number is possible exactly when one exponent of the deletion budget is zero; under power budgets the largest number of surviving colours is ⌊t⌋ + 3.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./local-edge-deletion-art').thumbnailHero()
  },
  'stable-matchings-with-a-few-extra-workers': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'RANDOM MATCHING · STABLE MATCHINGS'],
    head: ['A few extra workers:', '<em>typical versus average</em>'], headSize: 50,
    sub: 'With a few more workers than firms, a typical random market has far fewer stable matchings than the average, which rare markets carry.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./stable-extra-workers-art').thumbnailHero()
  },
  'when-shifted-variables-collide': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'GRAPHS · COLLIDING VARIABLES'],
    head: ['When do colliding variables', '<em>tell the whole story?</em>'], headSize: 44,
    sub: 'Shifting every variable of a graph together gives collision equations; they match the obvious ones, with good algebra, exactly for weakly chordal graphs.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./collision-ideals-art').thumbnailHero()
  },
  'weighted-conformal-shared-calibration': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'STATISTICS · CONFORMAL TESTING'],
    head: ['How far above 5% can', '<em>a shared sample push?</em>'], headSize: 48,
    sub: 'When weighted conformal p-values share one calibration sample, the worst first-order excess of Simes and Benjamini–Hochberg is explicit, and a finite bound gives a nominal level that keeps the target, averaged over calibration samples.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./weighted-conformal-art').thumbnailHero()
  },
  'predicting-discoveries-overlapping-observations': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'PROBABILITY · UNSEEN SPECIES'],
    head: ['How well can anyone forecast', '<em>the next survey?</em>'], headSize: 42,
    sub: 'When each observation records a set of labels, the sharp worst-case error of forecasting new labels up to doubling is known to first order; a forecast that is best in the worst case need not be best on typical data.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./overlapping-discoveries-art').thumbnailHero()
  },
  'when-one-queue-always-goes-first': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'QUEUEING · SCHEDULING'],
    head: ['When can one queue', '<em>always go first?</em>'], headSize: 50,
    sub: 'One server clearing a backlog of jobs that abandon, with no arrivals and exponential times: with equal rewards, the faster kind should always go first exactly when its service rate times its abandonment rate is at least the other kind’s.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./one-queue-first-art').thumbnailHero()
  },
  'deletion-channel-run-history': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', 'INFORMATION THEORY · DELETION CHANNEL'],
    head: ['How much run history', '<em>does an input need?</em>'], headSize: 48,
    sub: 'A proposed proof of the Kanoria–Montanari conjecture: inputs with independent run lengths fall short of the deletion channel’s capacity at order d⁴, and about 2 log₂(1/d) remembered run lengths are needed for a loss of order d⁶.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./deletion-run-history-art').thumbnailHero()
  },
  'rayleigh-benard-wall-response': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', 'FLUID DYNAMICS · CONVECTION BOUNDS'],
    head: ['How much heat can pass', '<em>near a rigid wall?</em>'], headSize: 46,
    sub: 'Convection between rigid plates: a finite-Prandtl heat-transport bound with sharper logarithms, and the exact logarithmic loss when the temperature is known only to be bounded. The exponent 1/2 at fixed Prandtl number is not improved.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./rayleigh-benard-wall-art').thumbnailHero()
  },
  'epidemic-onset-not-sharp': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "PROBABILITY · NETWORK EPIDEMICS"],
    head: ["One shared recovery clock", "<em>tips a network both ways</em>"], headSize: 46,
    sub: "Aldous asked whether every contact network has a sharp epidemic threshold. On four-regular networks the answer is no: at the same infection rate an outbreak can stay small or reach about 43% of people. With at most three contacts each, onset is sharp.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./epidemic-onset-art').thumbnailHero()
  },
  'inviscid-limit-annulus-active-wall': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "FLUID DYNAMICS · INVISCID LIMIT"],
    head: ["When does a thin fluid", "<em>forget its walls?</em>"], headSize: 48,
    sub: "Swirling flow in an annulus with no-slip walls has the expected inviscid limit even when flat eddies touch a wall; a wall that pushes the fluid lets the limit hold exactly until a computable delay, and then fail.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./inviscid-limit-annulus-active-wall-art').thumbnailHero()
  },
  'euler-riemann-fan-selection': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "PDE · COMPRESSIBLE GAS DYNAMICS"],
    head: ["Which checks pick the", "<em>textbook gas flow?</em>"], headSize: 46,
    sub: "Three field tests added to the energy inequality pick out the classical Riemann fan for isentropic Euler within a stated class; without the vorticity test, convex integration gives infinitely many solutions.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./euler-fan-art').thumbnailHero()
  },
  'nested-equilibria-generic-walls': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "PLASMA PHYSICS · MAGNETIC EQUILIBRIA"],
    head: ["Fix the profiles first:", "<em>almost every wall says no</em>"], headSize: 46,
    sub: "For a residual set of edge rotational transforms, fixed smooth pressure and sheared transform profiles are realised by a smooth nested equilibrium only on a meagre set of smooth walls.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./nested-equilibria-generic-walls-art').thumbnailHero()
  },
  'desc-stellarator-certificate': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "PLASMA PHYSICS · COMPUTER-ASSISTED PROOF"],
    head: ["Sixty-five micrometres", "<em>from an exact equilibrium</em>"], headSize: 46,
    sub: "For one archived DESC stellarator solution, interval arithmetic shows the computed volume lies within 65 µm and 0.18 mT of a known exact equilibrium; keeping every computed surface exactly forces a field-free core.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./desc-stellarator-certificate-art').thumbnailHero()
  },
  'infinite-prandtl-double-logarithm': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "FLUID DYNAMICS · CONVECTION BOUNDS"],
    head: ["Half the logarithm,", "<em>and no further</em>"], headSize: 48,
    sub: "At infinite Prandtl number, heat transport between rigid plates is bounded by R¹ᐟ³(log log R)¹ᐟ⁶, and fields obeying every ingredient of the proof reach that order.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./infinite-prandtl-double-logarithm-art').thumbnailHero()
  },
  'gaussian-interference-channel-capacity-low-interference': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "INFORMATION THEORY · INTERFERENCE CHANNEL"],
    head: ["Two links, one band:", "<em>the exact boundary</em>"], headSize: 48,
    sub: "Exact capacity regions of the two-user Gaussian interference channel on explicit low-interference sets, the exact Z-channel slope at Costa’s corner, and the exact symmetric sum capacity at high power for cross gain up to 1/23.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./gaussian-interference-channel-capacity-low-interference-art').thumbnailHero()
  },
  'narrow-cell-convection-maximum': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "FLUID DYNAMICS · CONVECTION NEAR ONSET"],
    head: ["The best a narrow cell", "<em>can do</em>"], headSize: 48,
    sub: "In very narrow rigid-plate convection cells driven just past onset, the largest extra heat flux over steady flows tends to a number fixed by one profile equation; exact rolls reach it.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./narrow-cell-convection-maximum-art').thumbnailHero()
  },
  'status-updates-without-acknowledgements': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "NETWORKING · AGE OF INFORMATION"],
    head: ["Stick with one length,", "<em>or alternate?</em>"], headSize: 48,
    sub: "Without delivery feedback, one exact test decides whether to repeat a packet length or alternate two; alternating never cuts average staleness by more than about 4.2%.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./status-updates-without-acknowledgements-art').thumbnailHero()
  },
  'sharp-mediation-common-population': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "STATISTICS · CAUSAL MEDIATION"],
    head: ["One population, two arms:", "<em>tighter bounds for mediation</em>"], headSize: 44,
    sub: "Sharp risk-ratio sensitivity bounds for natural direct and indirect effects that keep one hidden population for both arms, with an exact test of when the classical bound is already sharp.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./sharp-mediation-common-population-art').thumbnailHero()
  },
  'one-qubit-memory-coin-bias': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "QUANTUM INFORMATION · ESTIMATION"],
    head: ["One bit becomes a qubit:", "<em>the error falls with the square</em>"], headSize: 44,
    sub: "A clock-free device estimating a coin’s bias with D memory states has worst-case error of order 1/D; making one binary component a qubit gives order 1/D², optimal for any quantum memory.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./one-qubit-memory-coin-bias-art').thumbnailHero()
  },
  'deutsch-ctc-parity-quadratic-queries': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "QUANTUM COMPUTING · CLOSED TIMELIKE CURVES"],
    head: ["How much must each pass", "<em>of a time loop read?</em>"], headSize: 46,
    sub: "In Deutsch’s theoretical model of a closed timelike curve, parity of n bits needs about n/D reads per pass with a D-state classical register but only about n/D² with a D-dimensional quantum register.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./deutsch-loop-art').thumbnailHero()
  },
  'adaptive-choice-bounded-range-privacy': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "DIFFERENTIAL PRIVACY · COMPOSITION"],
    head: ["Feedback costs one query;", "<em>the accountant costs a quarter</em>"], headSize: 44,
    sub: "For bounded-range mechanisms such as the exponential mechanism, adaptive and predetermined worst cases converge, but the extra privacy loss grows like (log n)/9 calls; sharp one-call accounting recovers far more.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./adaptive-choice-bounded-range-privacy-art').thumbnailHero()
  },
  'pooled-testing-imperfect-detectors': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "STATISTICS · GROUP TESTING"],
    head: ["One steep stretch of the curve", "<em>sets the test count</em>"], headSize: 44,
    sub: "For pooled testing with any monotone detector response, one local square-root modulus fixes the order of the number of tests; one batch attains it, feedback cannot beat it, and calibration is what costs.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./pooled-testing-imperfect-detectors-art').thumbnailHero()
  },
  'w-matching-optimal-reserves': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 12 DECEMBER 2026', "OPERATIONS RESEARCH · MATCHING QUEUES"],
    head: ["Serve the loyal first,", "<em>then hold a fixed reserve</em>"], headSize: 46,
    sub: "A proof of the Cadas–Doncel–Bušić conjecture: serving dedicated customers first and then holding two fixed reserves is optimal in the W matching model, with an exact test for any reserve pair.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./w-matching-reserves-art').thumbnailHero()
  },
  'input-queued-switch-uniform-traffic-scaling': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "QUEUEING · SWITCH SCHEDULING"],
    head: ["The crossbar costs only", "<em>a constant factor</em>"], headSize: 48,
    sub: "Under uniform traffic, a crossbar scheduler that sees only the current queues keeps the mean backlog of order n/(1−ρ), within a constant factor of the unavoidable nρ/(1−ρ).",
    tag: 'UNREFEREED CANDIDATE', hero: require('./input-queued-switch-uniform-traffic-scaling-art').thumbnailHero()
  },
  'one-vote-guidance-certificates': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "MACHINE LEARNING · GENERALISATION"],
    head: ["Train on the records", "<em>that grade the model</em>"], headSize: 48,
    sub: "If each guidance record is used once, through one short answer fixed in advance, the network’s error on those records plus a small allowance bounds its true error for any data distribution.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./one-vote-guidance-certificates-art').thumbnailHero()
  },
  'one-threshold-random-arrival-variance': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "PROBABILITY · PROPHET SECRETARY"],
    head: ["Predictable offers", "<em>buy a better bar</em>"], headSize: 48,
    sub: "Under random arrival, one fixed acceptance bar can guarantee exactly C(V) of the expected best offer, a constant set by the best offer’s relative variance V: 86.80% when V = 0.01.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./one-threshold-random-arrival-variance-art').thumbnailHero()
  },
  'finite-bidding-ski-rental-rate': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "ONLINE ALGORITHMS · SKI RENTAL"],
    head: ["Four is the wall.", "<em>The approach goes as n⁻²⁄³</em>"], headSize: 46,
    sub: "With n purchase options or n thresholds, the best deterministic worst-case ratio falls short of 4 by an amount of order n^(−2/3), with explicit constants for every n.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./finite-bidding-ski-rental-rate-art').thumbnailHero()
  },
  'mixtures-of-real-data-and-earlier-estimates': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "STATISTICS · SYNTHETIC DATA"],
    head: ["Copies dilute data quadratically.", "<em>Labels turn f²/n back into f.</em>"], headSize: 42,
    sub: "When later batches mix fresh draws with draws from earlier estimates, an unlabelled batch with f fresh draws among n is worth about f²/n observations, and a labelled one about f.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./mixtures-of-real-data-art').thumbnailHero()
  },
  'sharp-free-order-prophet': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "PROBABILITY · OPTIMAL STOPPING"],
    head: ["Choose the order, keep 74.5%", "<em>and no one can promise more</em>"], headSize: 44,
    sub: "If you may choose the order in which to inspect independent offers, a fixed order with fixed thresholds secures about 74.54% of the expected best offer, and no rule can promise more.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./sharp-free-order-prophet-art').thumbnailHero()
  },
  'sticky-channel-run-cap': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "INFORMATION THEORY · DNA STORAGE"],
    head: ["Odd runs, then one block", "<em>when long runs are capped</em>"], headSize: 46,
    sub: "With runs capped at N, the exact capacity of a sticky channel: just below extension probability 1/2 the best code uses odd run lengths, plus one top block for even N.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./sticky-channel-run-cap-art').thumbnailHero()
  },
  'hidden-base-rate-forecast-combination': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "FORECASTING · AGGREGATION"],
    head: ["Two forecasts, a hidden base rate:", "<em>one exact way to combine them</em>"], headSize: 42,
    sub: "With a hidden common base rate, one rule of the product of two reported odds attains the best possible worst-case regret, K ≈ 0.02254, for any two conditionally independent forecasters.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./hidden-base-rate-art').thumbnailHero()
  },
  'prophet-secretary-upper-bound': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "PROBABILITY · PROPHET SECRETARY"],
    head: ["Random order caps every rule", "<em>below 72.2637% of the best</em>"], headSize: 44,
    sub: "When offers arrive in random order and must be taken or refused on the spot, no policy can be sure of 0.722637 of the expected best offer.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./prophet-secretary-upper-bound-art').thumbnailHero()
  },
  'sticky-channel-finite-length': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "INFORMATION THEORY · FINITE LENGTH"],
    head: ["Stretched runs, short blocks:", "<em>when error-free is near-best</em>"], headSize: 44,
    sub: "How many messages fit into n letters on a channel that lengthens runs: the square-root rule off a middle band, and inside it an error-free odd-run code within a constant factor of the best.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./sticky-channel-finite-length-art').thumbnailHero()
  },
  'gaussian-interference-two-curve-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "INFORMATION THEORY · INTERFERENCE"],
    head: ["Two links, one band:", "<em>where simple codes stop</em>"], headSize: 48,
    sub: "For weak cross gains, two Gaussian superposition curves give the exact capacity region precisely below a sharp interference edge; for equal links it sits at 2.148 times the noise, about 3.32 dB.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./gaussian-interference-two-curve-threshold-art').thumbnailHero()
  },
  'honest-log-concave-density-bands': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "STATISTICS · SHAPE CONSTRAINTS"],
    head: ["A 95% band around a whole density,", "<em>valid at every sample size</em>"], headSize: 42,
    sub: "For log-concave laws such as many lifetime and income models, the exact bands set by the constraints of Walther, Ali, Shen and Boyd reach the optimal width where the density is smooth; a band computed directly is also given.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./honest-log-concave-density-bands-art').thumbnailHero()
  },
  'anytime-comparison-overlapping-forecasts': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 14 DECEMBER 2026', "STATISTICS · FORECAST EVALUATION"],
    head: ["Scored h days later,", "<em>watched every day</em>"], headSize: 48,
    sub: "A pooled interval for comparing two multi-day forecasters stays valid whenever you stop; on airport rain forecasts it was a median 11.5% narrower than one interval per day-stream.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./anytime-comparison-overlapping-forecasts-art').thumbnailHero()
  },
  'wealth-snapshot-tax-revenue': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "PUBLIC ECONOMICS · WEALTH TAX"],
    head: ["Same wealth statistics today.", "<em>Very different tax takes later.</em>"], headSize: 42,
    sub: "One year's statistics do not show whether the same people stay rich. In an illustrative economy that barely changes ten-year revenue but spreads the long-run figure widely. Not a forecast for any country.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./wealth-snapshot-tax-revenue-art').thumbnailHero()
  },
  'sharp-schwarz-constant-source-free-fields': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "ANALYSIS · MAGNETIC FIELDS"],
    head: ["How fast can a field change", "<em>with no magnets inside?</em>"], headSize: 44,
    sub: "In a ball with no magnets or currents, the exact limit on how fast a bounded field can change at the centre, and the one field that reaches it. Computer-assisted proof.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./sharp-schwarz-constant-source-free-fields-art').thumbnailHero()
  },
  'ridge-one-more-observation': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "STATISTICS · RIDGE REGRESSION"],
    head: ["More data can hurt.", "<em>Not if the penalty is right?</em>"], headSize: 48,
    sub: "Two matrix inequalities proposed to settle the question fail, yet in the same cases one more observation still lowers the best achievable risk. The general conjecture stays open.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./ridge-one-more-observation-art').thumbnailHero()
  },
  'certified-neural-eigenspectra': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "NEUROSCIENCE · STATISTICS"],
    head: ["Seen twice:", "<em>which patterns are real?</em>"], headSize: 50,
    sub: "A test certifies at least 42 to 65 repeating response patterns per recording at a nominal 95% level, or 29 to 63 with a cautious correction for noise that departs from the assumptions.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./certified-neural-eigenspectra-art').thumbnailHero()
  },
  'autocatalytic-core-washout': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "CHEMISTRY · FLOW REACTORS"],
    head: ["Outrun the pump,", "<em>or wash away</em>"], headSize: 52,
    sub: "For a defined class of minimal self-copying networks, the growth rate of a tiny seed decides survival. Yet a surviving mixture may never settle to a steady state.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./autocatalytic-core-washout-art').thumbnailHero()
  },
  'protolunar-wind-sodium-energy-budget': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "PLANETARY SCIENCE · THE MOON"],
    head: ["A hydrogen wind", "<em>with sodium aboard</em>"], headSize: 52,
    sub: "Hydrogen-rich gas from the disc that formed the Moon has energy to spare without sodium. An energy budget limits how much sodium it can carry.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./protolunar-wind-sodium-energy-budget-art').thumbnailHero()
  },
  'missed-divisions-lineage-trees': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "CELL BIOLOGY · LINEAGE TREES"],
    head: ["Did the branch end,", "<em>or become unreadable?</em>"], headSize: 48,
    sub: "When a branch is missing from a cell family tree, the division that started it disappears too. One extra measurement usually settles the confusion.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./missed-divisions-lineage-trees-art').thumbnailHero()
  },
  'opacity-line-core-ceiling-test': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "ASTROPHYSICS · OPACITY TABLES"],
    head: ["How tall can", "<em>a spectral line be?</em>"], headSize: 52,
    sub: "Thermal motion sets a greatest possible height. A short test compares opacity tables with that ceiling, here for the sodium and potassium lines of one widely used set.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./opacity-line-core-ceiling-test-art').thumbnailHero()
  },
  'stellarator-winding-surface-offset': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 15 DECEMBER 2026', "FUSION · STELLARATORS"],
    head: ["Room for the magnets?", "<em>Check what was measured</em>"], headSize: 46,
    sub: "A common quick number for coil distance is not a ceiling and not always a distance, though a simple formula roughly predicts it. Results for ideal current sheets, not coils.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./stellarator-winding-surface-offset-art').thumbnailHero()
  },
  'douglas-rachford-smooth-residual-bound': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 17 DECEMBER 2026', "OPTIMISATION · OPERATOR SPLITTING"],
    head: ["A smooth term costs nothing,", "<em>up to a point</em>"], headSize: 46,
    sub: "With a smooth term, Douglas–Rachford splitting keeps the exact proximal-point worst-case bound for relaxation up to 1.1; exact examples break it from 1.3985. In between it is open.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./douglas-rachford-smooth-residual-bound-art').thumbnailHero()
  },
  'k2p-shared-ratio-mimicry': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 17 DECEMBER 2026', "PHYLOGENETICS · NETWORKS"],
    head: ["Can a network hide", "<em>behind a tree?</em>"], headSize: 50,
    sub: "With one shared K2P ratio, an exact match with a tree of a different ratio forces the tree's ratio strictly between the network's and 1, and needs at least n−1 reticulations.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./k2p-shared-ratio-mimicry-art').thumbnailHero()
  },
  'eulerian-flow-witnesses-near-three': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 17 DECEMBER 2026', "PROBABILITY · GRAPH POLYNOMIALS"],
    head: ["Near three, obstructions grow", "<em>only logarithmically</em>"], headSize: 44,
    sub: "The random-cluster bunkbed inequality fails for every cluster weight from 2.75 to 3.8 except 3, if an earlier unrefereed transfer theorem holds. Nothing is proved at 3.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./eulerian-flow-witnesses-near-three-art').thumbnailHero()
  },
  'gradient-descent-final-gradient-conjecture': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 19 DECEMBER 2026', "OPTIMISATION · GRADIENT METHODS"],
    head: ["Gradient descent’s last gradient,", "<em>exact at every step</em>"], headSize: 44,
    sub: "The exact worst-case final gradient of constant-step gradient descent on smooth convex functions, for every step size and every number of steps: the smooth convex case of a 2017 conjecture. Computer-assisted.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./gradient-descent-final-gradient-conjecture-art').thumbnailHero()
  },
  'short-gradient-descent-schedules': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · STEP-SIZE SCHEDULES"],
    head: ["Two gradient steps, exactly:", "<em>take the shorter one first</em>"], headSize: 44,
    sub: "The exact worst case of two gradient-descent steps for every pair of step lengths, the cost of the wrong order, the best pair of steps, and a bound on the dimension of worst cases.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./short-gradient-descent-schedules-art').thumbnailHero()
  },
  'douglas-rachford-exact-parameter-thresholds': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · OPERATOR SPLITTING"],
    head: ["Douglas–Rachford:", "<em>exact relaxation and step limits</em>"], headSize: 44,
    sub: "With a smooth term, the sharp proximal-point residual bound holds exactly up to relaxation 1.39664… and, at unit relaxation, up to a proximal step 2.83839… times the smoothness scale.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./douglas-rachford-exact-parameter-thresholds-art').thumbnailHero()
  },
  'long-proximal-gradient-steps': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · PROXIMAL GRADIENT"],
    head: ["A third worst case", "<em>for long proximal steps</em>"], headSize: 44,
    sub: "For long constant steps a two-dimensional example beats both classical ones; the exact worst case is proved up to ten steps, and the best constant step follows.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./long-proximal-gradient-steps-art').thumbnailHero()
  },
  'rgp-dynamic-step-bound-exact': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · NONCONVEX GRADIENT METHODS"],
    head: ["Capped increasing steps:", "<em>the bound is exact</em>"], headSize: 44,
    sub: "The gradient-norm bound of Rotaru, Glineur and Patrinos for their horizon-free capped schedule is attained at every horizon, as they conjectured; their cap is the best cap.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./rgp-dynamic-step-bound-exact-art').thumbnailHero()
  },
  'relatively-inexact-gradient-descent-exact-worst-case': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · INEXACT GRADIENTS"],
    head: ["Inexact gradient descent:", "<em>the exact worst case</em>"], headSize: 44,
    sub: "With relative gradient errors up to δ, the exact worst case for every horizon and every stable constant step; the best step lies where both classical examples underestimate it.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./relatively-inexact-gradient-descent-exact-worst-case-art').thumbnailHero()
  },
  'gradient-descent-averaging-two-steps': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · ITERATE AVERAGING"],
    head: ["When averaging beats", "<em>the last gradient step</em>"], headSize: 44,
    sub: "For one and two steps a fixed average beats the last iterate exactly when the last iterate misses the Luner–Grimmer benchmark; at four steps the answer depends on the dimension.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./gradient-descent-averaging-two-steps-art').thumbnailHero()
  },
  'proximal-gradient-constant-step-every-horizon': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 20 DECEMBER 2026', "OPTIMISATION · PROXIMAL GRADIENT"],
    head: ["One step length,", "<em>every horizon</em>"], headSize: 44,
    sub: "The exact worst case of constant-step proximal gradient for every number of iterations, and the unique best constant step: it balances the two textbook examples for gradient descent.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./proximal-gradient-constant-step-every-horizon-art').thumbnailHero()
  },
  'proximal-gradient-silver-stepsizes-exact': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 21 DECEMBER 2026', "OPTIMISATION · PROXIMAL GRADIENT"],
    head: ["Silver steps,", "<em>exact at every level</em>"], headSize: 44,
    sub: "After every complete block of the silver schedule, the worst error of proximal gradient is exactly LR²/(4T): the error of a one-dimensional absolute-value penalty.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./proximal-gradient-silver-stepsizes-exact-art').thumbnailHero()
  },
  'francis-double-shift-qr-open-sets': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 21 DECEMBER 2026', 'NUMERICAL LINEAR ALGEBRA · QR ALGORITHM'],
    head: ['A hidden cycle that', '<em>QR never escapes</em>'], headSize: 44,
    sub: "Pure Francis double-shift QR can fail on open sets of matrices in every dimension from three; in size three, LAPACK's DLAHQR shift rule has an attracting 20-sweep cycle.",
    tag: 'UNREFEREED CANDIDATE', hero: require('./francis-double-shift-qr-open-sets-art').thumbnailHero()
  },
  'nelder-mead-converges-in-the-plane': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 21 DECEMBER 2026', 'DERIVATIVE-FREE OPTIMIZATION · NELDER–MEAD'],
    head: ['The triangle', '<em>finds the bottom</em>'], headSize: 44,
    sub: 'In two dimensions and exact arithmetic, the standard Nelder–Mead method reaches the minimum of every smooth strictly convex function with bounded sublevel sets and positive definite Hessian.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./nelder-mead-converges-in-the-plane-art').thumbnailHero()
  },
  'levin-may-conjecture-delay-two': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 22 DECEMBER 2026', 'POPULATION DYNAMICS · DELAYED RICKER MAP'],
    head: ['Steady at the', '<em>golden threshold</em>'], headSize: 44,
    sub: 'With a two-generation delay, the Ricker population model settles to its steady level for every growth rate up to (√5−1)/2 ≈ 0.618, exactly where local stability is lost.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./levin-may-conjecture-delay-two-art').thumbnailHero()
  },
  'euclidean-rings-of-integers-unconditional': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 22 DECEMBER 2026', 'ALGEBRAIC NUMBER THEORY · EUCLIDEAN RINGS'],
    head: ['Principal means', '<em>Euclidean</em>'], headSize: 44,
    sub: 'Relative to the Lean proof of the extended Riemann hypothesis, a ring of integers with infinitely many units is Euclidean exactly when it is a principal ideal domain.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./euclidean-rings-of-integers-unconditional-art').thumbnailHero()
  },
  'levin-may-conjecture-all-delays': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 22 DECEMBER 2026', 'POPULATION DYNAMICS · DELAY EQUATIONS'],
    head: ['Locally stable means', '<em>globally stable</em>'], headSize: 44,
    sub: 'For the delayed Ricker, logistic and Pielou models, every history settles to the steady level exactly up to the threshold where local stability is lost, at every delay.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./levin-may-conjecture-all-delays-art').thumbnailHero()
  },
  'continuous-skolem-schanuel-unconditional': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 23 DECEMBER 2026', 'DECIDABILITY · TRANSCENDENCE'],
    head: ['Zeros in a window,', '<em>decided if Schanuel holds</em>'], headSize: 40,
    sub: 'If an unrefereed December 2026 claimed proof of Schanuel’s conjecture is correct, it is decidable whether a linear system’s solution vanishes in a bounded time window.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./continuous-skolem-schanuel-unconditional-art').thumbnailHero()
  },
  'sfs-resolvable-features-log-n': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 23 DECEMBER 2026', 'POPULATION GENETICS · INVERSE PROBLEMS'],
    head: ['Twice the genomes,', '<em>about one more feature</em>'], headSize: 40,
    sub: 'The features of population history a site-frequency spectrum can resolve grow like the logarithm of the sample size, with an explicit slope set by the noise level.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./sfs-resolvable-features-log-n-art').thumbnailHero()
  },
  'generalised-wright-conjecture-band': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 23 DECEMBER 2026', 'DELAY EQUATIONS · POPULATION DYNAMICS'],
    head: ['Stable right up to the edge,', '<em>for a whole band of feedbacks</em>'], headSize: 40,
    sub: 'Delayed population feedback settles to equilibrium wherever linear theory says it is stable, giving new cases of the generalised Wright conjecture and a sharp food-limited threshold.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./generalised-wright-conjecture-band-art').thumbnailHero()
  },
  'merle-raphael-spectral-property-dimension-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 23 DECEMBER 2026', 'NONLINEAR SCHRÖDINGER · BLOW-UP'],
    head: ['Ten dimensions,', '<em>and no further</em>'], headSize: 40,
    sub: 'The coercivity hypothesis behind log–log blow-up for the mass-critical NLS holds in every dimension up to ten and fails in every dimension from eleven on.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./merle-raphael-spectral-property-dimension-threshold-art').thumbnailHero()
  },
  'cyclic-jacobi-convergence-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 23 DECEMBER 2026', 'NUMERICAL LINEAR ALGEBRA · JACOBI METHOD'],
    head: ['Every ordering converges', '<em>until the matrix is 6×6</em>'], headSize: 40,
    sub: 'Every cyclic ordering of the Jacobi eigenvalue method converges for symmetric matrices up to 5×5; at 6×6 an explicit ordering fails from some starting matrix, so six is the threshold.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./cyclic-jacobi-convergence-threshold-art').thumbnailHero()
  },
  'zakharov-kuznetsov-spectral-hypotheses-proved': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 23 DECEMBER 2026', 'PLASMA WAVES · SOLITON STABILITY'],
    head: ['From a numerical check', '<em>to a proof</em>'], headSize: 40,
    sub: 'Stability and blow-up theorems for Zakharov–Kuznetsov solitary waves assumed spectral properties checked only numerically; they are proved here in ball arithmetic, in two and three dimensions.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./zakharov-kuznetsov-spectral-hypotheses-proved-art').thumbnailHero()
  },
  'energy-critical-wave-4d-coercivity-proved': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'NONLINEAR WAVES · BLOW-UP'],
    head: ['The numerical step,', '<em>now a proof</em>'], headSize: 40,
    sub: 'Two constructions of blow-up for the four-dimensional energy-critical wave equation rested on spectral facts checked only numerically; they are proved here in ball arithmetic.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./energy-critical-wave-4d-coercivity-proved-art').thumbnailHero()
  },
  'critical-gkdv-virial-estimate-proved': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'DISPERSIVE WAVES · BLOW-UP'],
    head: ['A 2000 inequality,', '<em>now proved</em>'], headSize: 40,
    sub: 'The Martel–Merle virial estimate behind blow-up results for the critical generalized KdV equation, whose proof ended in a numerical computation, is proved as printed in ball arithmetic.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./critical-gkdv-virial-estimate-proved-art').thumbnailHero()
  },
  'stokes-waves-unstable-at-every-finite-depth': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'WATER WAVES · STABILITY'],
    head: ['Unstable at', '<em>every finite depth</em>'], headSize: 40,
    sub: 'Small irrotational Stokes waves are spectrally unstable under longitudinal perturbations at every finite depth, how small depending on the depth: certified signs plus cited theorems, one from a preprint.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./stokes-waves-unstable-at-every-finite-depth-art').thumbnailHero()
  },
  'boltzmann-fisher-information-power-laws-proved': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'KINETIC THEORY · BOLTZMANN EQUATION'],
    head: ['Every 2D power-law kernel', '<em>meets the condition</em>'], headSize: 40,
    sub: 'Written proofs and ball arithmetic show that every inverse-power-law collision kernel in two dimensions meets the Fisher-information condition of Imbert, Silvestre and Villani; in 3D, an independent proof of a case Du proved analytically.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./boltzmann-fisher-information-power-laws-proved-art').thumbnailHero()
  },
  'kelvin-stuart-vortex-rows-instability-complete-proofs': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'FLUID DYNAMICS · VORTEX STABILITY'],
    head: ['Every vortex row', '<em>is unstable to pairing</em>'], headSize: 40,
    sub: 'An explicit perturbation completes the proofs that every Kelvin–Stuart vortex row is linearly unstable to pairing and to modulation, as Liao, Lin and Zhu state; three gaps in the published proofs leave their theorems true.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./kelvin-stuart-vortex-rows-instability-complete-proofs-art').thumbnailHero()
  },
  'couette-threshold-rayleigh-claim-proved': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'FLUID DYNAMICS · COUETTE FLOW'],
    head: ['An eigenvalue', '<em>off the line</em>'], headSize: 44,
    sub: 'Two independent ball-arithmetic certificates confirm the claim behind the √ν threshold for plane Couette flow, so the theorem of Bian, Grenier, Masmoudi and Zhao no longer assumes it; their proof is cited.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./couette-threshold-rayleigh-claim-proved-art').thumbnailHero()
  },
  'kelvin-stuart-magnetic-islands': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 24 DECEMBER 2026', 'PLASMA PHYSICS · MAGNETIC ISLANDS'],
    head: ['Island chains break', '<em>at every span</em>'], headSize: 44,
    sub: 'For every 0 < ε < 1 a chain of Kelvin–Stuart magnetic islands has a growing mode under every period and every modulation, which answers a question of Liao, Lin and Zhu; the flat Harris sheet is spectrally stable.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./kelvin-stuart-magnetic-islands-art').thumbnailHero()
  },
  'kelvin-stuart-islands-coalescence': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 25 DECEMBER 2026', 'PLASMA PHYSICS · MAGNETIC ISLANDS'],
    head: ['Merging magnetic islands:', '<em>one growing mode</em>'], headSize: 40,
    sub: 'In the symmetric class of period 4π the linearised equations at a chain of Kelvin–Stuart magnetic islands have exactly one growing mode; some arbitrarily small smooth disturbances must either leave a fixed neighbourhood of the chain or lose smoothness. Which occurs is not known.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./kelvin-stuart-islands-coalescence-art').thumbnailHero()
  },
  'implosion-nondegeneracy-condition': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 25 DECEMBER 2026', 'FLUID DYNAMICS · IMPLOSION'],
    head: ['When can a gas implode?', '<em>S∞ ≠ 0 in nine cases</em>'], headSize: 40,
    sub: 'For the reading of the source\'s definitions fixed in the paper, a computer-assisted proof that the number S∞ behind smooth implosion profiles is non-zero at nine parameter pairs, and has at least one zero in dimensions five and seven.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./implosion-nondegeneracy-condition-art').thumbnailHero()
  },
  'plane-poiseuille-subcritical-bifurcation': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 25 DECEMBER 2026', 'FLUID DYNAMICS · CHANNEL FLOW'],
    head: ['Small channel waves', '<em>below the threshold</em>'], headSize: 42,
    sub: 'A computer-assisted proof that the travelling waves branching from plane Poiseuille flow near Reynolds number 5772 are subcritical and spectrally unstable, at three wavenumbers and around a local minimum of the neutral curve.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./plane-poiseuille-subcritical-bifurcation-art').thumbnailHero()
  },
  'saffman-taylor-selection-simple-zero': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 25 DECEMBER 2026', 'FLUID DYNAMICS · VISCOUS FINGERING'],
    head: ['Saffman–Taylor fingers:', '<em>one zero, one finger</em>'], headSize: 40,
    sub: 'On 0 ≤ C ≤ 1 the Stokes multiplier of Combescot\'s inner equation has exactly one zero, near C = 0.8158, and it is simple: one numerical hypothesis of the 2003 selection theorem, for the narrowest finger.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./saffman-taylor-selection-simple-zero-art').thumbnailHero()
  },
  'kinetic-undercooling-finger-selection': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 25 DECEMBER 2026', 'FLUID DYNAMICS · KINETIC UNDERCOOLING'],
    head: ['Kinetic undercooling:', '<em>the selection zero, certified</em>'], headSize: 40,
    sub: 'The Stokes multiplier of the derived inner equation has exactly one zero in [1.429219, 1.4292195], and it is simple; the printed equation has two simple zeros. The finger branch is conditional on a derived-form reading of the 2018 proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./kinetic-undercooling-finger-selection-art').thumbnailHero()
  },
  'phi4-kink-averaged-local-relaxation': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 26 DECEMBER 2026', 'MATHEMATICAL PHYSICS · KINK STABILITY'],
    head: ['The φ⁴ kink settles,', '<em>on average, either parity</em>'], headSize: 42,
    sub: 'For every small energy perturbation of the φ⁴ kink, odd or even, the long-time mean of the local distance to the moving kink is o(d²) on windows of radius R* d⁻². Not asymptotic stability: PC-90524 remains open.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./phi4-kink-averaged-local-relaxation-art').thumbnailHero()
  },
  'phi4-kink-secant-speeds-pointwise-relaxation': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 26 DECEMBER 2026', 'MATHEMATICAL PHYSICS · KINK STABILITY'],
    head: ['The φ⁴ kink has', '<em>a long-run speed</em>'], headSize: 42,
    sub: 'For every small energy perturbation of the φ⁴ kink, odd or even, its mean speed over long intervals converges, and at late times it stays within o(d²) of a moving kink on each window. Not asymptotic stability: PC-90524 remains open.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./phi4-kink-secant-speeds-pointwise-relaxation-art').thumbnailHero()
  },
  'stones-turned': {
    palette: 'auto', kicker: ['POLICY REPORT · 27 DECEMBER 2026', 'POLICY IDENTIFICATION OBSERVATORY'],
    head: ['What became of the', '<em>2012 growth proposals</em>'], headSize: 40,
    sub: 'Most of Michael Heseltine’s main proposals were carried out only in part. This report follows them up, asks which policies for growth in England have been shown to work, and gives 35 recommendations with dated tests.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./stones-turned-art').thumbnailHero()
  },
  'klein-gordon-three-point-oscillators': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 27 DECEMBER 2026', 'MATHEMATICAL PHYSICS · NONLINEAR WAVES'],
    head: ['Three point oscillators', '<em>can trap radiating waves</em>'], headSize: 40,
    sub: 'On a massive Klein–Gordon string with rational forces at the outer points, unequal gaps or a meromorphic middle force allow only static states; a real-analytic middle force can trap infinitely many radiating harmonics, for any gap.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./klein-gordon-three-point-oscillators-art').thumbnailHero()
  },
  'cubic-schrodinger-blow-up-mode-stability': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 27 DECEMBER 2026', 'MATHEMATICAL PHYSICS · DISPERSIVE PDE'],
    head: ['Cubic NLS blowup:', '<em>only the symmetry modes</em>'], headSize: 40,
    sub: 'For the self-similar blowup profile of the three-dimensional cubic Schrödinger equation, a computer-assisted proof finds only the phase, translation and scaling eigenvalues below the essential line, so Li\'s stability theorems hold for it.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./cubic-schrodinger-blow-up-mode-stability-art').thumbnailHero()
  },
  'wave-map-blow-up-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 28 DECEMBER 2026', 'MATHEMATICAL PHYSICS · NONLINEAR WAVES'],
    head: ['A wave on a', '<em>knife edge</em>'], headSize: 46,
    sub: 'Near an unstable self-similar wave map, a smooth surface of starting states separates earlier collapse from no collapse at that point. A local theorem with a computer-assisted proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./wave-map-blow-up-threshold-art').thumbnailHero()
  },
  'larson-penston-collapse-without-symmetry': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 28 DECEMBER 2026', 'MATHEMATICAL PHYSICS · GRAVITATIONAL COLLAPSE'],
    head: ['What must be', '<em>exactly right</em>', 'to collapse'], headSize: 44,
    sub: 'How many things must balance for a nearly round gas cloud to collapse in the classic way? 5, 11 or 16, depending on the question. A local theorem with a computer-assisted proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./larson-penston-collapse-without-symmetry-art').thumbnailHero()
  },
  'stable-convective-dynamo': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 28 DECEMBER 2026', 'MATHEMATICAL PHYSICS · DYNAMO THEORY'],
    head: ['A magnetic field', 'from <em>almost nothing</em>'], headSize: 44,
    sub: 'In an idealised rotating layer heated from below, convection amplifies a faint field, and the field then settles into a lasting rhythm. Stable within the periodic cell; computer-assisted proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./stable-convective-dynamo-art').thumbnailHero()
  },
  'lorenz-permanent-chaos-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · DYNAMICAL SYSTEMS'],
    head: ['When does chaos', '<em>last for ever?</em>'], headSize: 46,
    sub: 'In the Lorenz equations the border is at r ≈ 24.0579. Just below it, chaos can outlast a billion turns and still end. Just above it, a chaotic attractor remains. Computer-assisted proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./lorenz-permanent-chaos-threshold-art').thumbnailHero()
  },
  'king-cluster-oscillation-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · STELLAR DYNAMICS'],
    head: ['When does a cluster', '<em>stop ringing?</em>'], headSize: 46,
    sub: 'In King\'s models of star clusters, one lasting spherical oscillation is possible below a critical depth between 2.03 and 2.07. From there up to 2.75, small disturbances lose their pull. Computer-assisted proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./king-cluster-oscillation-threshold-art').thumbnailHero()
  },
  'random-network-unstable-rest-states': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · RANDOM NETWORKS'],
    head: ['Can a random network', '<em>come to rest?</em>'], headSize: 46,
    sub: 'A big, randomly wired network has many states of rest. With strong enough connections every one of them is unstable, and so is every short rhythm when the cells update in steps. A proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./random-network-unstable-rest-states-art').thumbnailHero()
  },
  'faraday-waves-in-a-tank': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · FLUID DYNAMICS'],
    head: ['Shake a tank: when do', '<em>waves appear?</em>'], headSize: 46,
    sub: 'Past a definite strength of shaking, waves can appear that repeat only every two shakes. A proof of when they start, and of whether the first small wave attracts nearby motions.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./faraday-waves-in-a-tank-art').thumbnailHero()
  },
  'rotating-convection-no-average-heat-flux': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · FLUID DYNAMICS'],
    head: ['An average that', '<em>never settles</em>'], headSize: 50,
    sub: 'Three patterns of rolls take turns in a warmed, rotating layer of fluid, for longer and longer spells. A proof that the average heat current then has no limit.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./rotating-convection-no-average-heat-flux-art').thumbnailHero()
  },
  'lorenz-attractor-smooth-averages': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · CHAOS'],
    head: ['Can the averages', '<em>of chaos jump?</em>'], headSize: 48,
    sub: 'Nobody can say far ahead what the Lorenz equations will do. But their long-run averages change smoothly when the heating changes a little. A computer-assisted proof.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./lorenz-attractor-smooth-averages-art').thumbnailHero()
  },
  'steady-input-single-resting-state': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · RANDOM NETWORKS'],
    head: ['How much input until', '<em>one resting state?</em>'], headSize: 46,
    sub: 'Enough steady input leaves a large random circuit exactly one resting state, and it is stable. Slightly too little: exponentially many, all unstable.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./steady-input-single-resting-state-art').thumbnailHero()
  },
  'small-imperfection-selects-heat-current': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · CONVECTION'],
    head: ['What does a slight flaw', '<em>do to the average?</em>'], headSize: 46,
    sub: 'A perfect rotating layer can have no average heat current. A typical slight flaw restores one, and as the flaw vanishes it tends to a single value.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./small-imperfection-selects-heat-current-art').thumbnailHero()
  },
  'typical-number-of-resting-states': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · RANDOM NETWORKS'],
    head: ['How many resting states', '<em>does one network have?</em>'], headSize: 46,
    sub: 'In a large random network without input the number grows at the exponential rate of the average. Rare exceptions do not carry it.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./typical-number-of-resting-states-art').thumbnailHero()
  },
  'lorenz-weak-periodic-heating-response': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · CHAOTIC DYNAMICS'],
    head: ['Push chaos gently:', '<em>what does the average do?</em>'], headSize: 46,
    sub: 'For the Lorenz equations of 1963, the average response to a weak rhythmic push follows, to first order, from the undisturbed system.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./lorenz-weak-periodic-heating-response-art').thumbnailHero()
  },
  'hopfield-network-damage-repair': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · ASSOCIATIVE MEMORY'],
    head: ['How much damage can', '<em>a memory repair?</em>'], headSize: 46,
    sub: 'With one stored pattern for every ten units, 26% random damage falls below 0.8% in four rounds. Proved for large networks.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./hopfield-network-damage-repair-art').thumbnailHero()
  },
  'equal-traffic-waves-instability': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 29 DECEMBER 2026', 'MATHEMATICS · TRAFFIC FLOW'],
    head: ['When do equal jams', '<em>fall out of step?</em>'], headSize: 46,
    sub: 'Neighbouring traffic jams can trade length: one grows, the next shrinks. In a middle range of densities, one sharp length decides.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./equal-traffic-waves-instability-art').thumbnailHero()
  },
  'equal-roll-waves-persistence': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 30 DECEMBER 2026', 'MATHEMATICS · WATER WAVES'],
    head: ['When do equal surges', '<em>last?</em>'], headSize: 46,
    sub: 'Surges down a steep channel can be too close together or too long. In between, one unbroken band of lengths is stable.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./equal-roll-waves-persistence-art').thumbnailHero()
  },
  'ridge-uniform-sample-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 1 JANUARY 2027', 'STATISTICS · RIDGE REGRESSION'],
    head: ['When does more data', '<em>always help?</em>'], headSize: 46,
    sub: 'With 20,000 observations per feature, one more always lowers the best ridge error, in every Gaussian model. Smaller samples stay open.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./ridge-uniform-sample-threshold-art').thumbnailHero()
  },
  'undecidable-light-ray-threshold': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 2 JANUARY 2027', 'GENERAL RELATIVITY · COMPUTABILITY'],
    head: ['Light rays no <em>computer</em>', 'can judge'], headSize: 46,
    sub: 'For a computable list of empty-space solutions, no algorithm decides whether some light ray passes a threshold, even with the halting problem solved.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./undecidable-light-ray-threshold-art').thumbnailHero()
  },
  'replenishment-turnover-hardness': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 30 DECEMBER 2026', 'COMPLEXITY · DELIVERY SCHEDULES'],
    head: ['Which days should', '<em>the van go out?</em>'], headSize: 46,
    sub: 'Each stop needs a visit at least every few days. Finding the cheapest calendar is NP-hard on a road and #P-hard on a two-level tree.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./replenishment-turnover-hardness-art').thumbnailHero()
  },
  'spiral-wave-meandering-onset': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 30 DECEMBER 2026', 'MATHEMATICS · PATTERNS'],
    head: ['When a turning wave', 'begins to <em>wander</em>'], headSize: 46,
    sub: 'Past one threshold the tip of a rotating wave leaves its circle, and the wandering wave is stable. Proved in a simple model.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./spiral-wave-meandering-onset-art').thumbnailHero()
  },
  'taylor-vortices-stable-rotating-wave': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 30 DECEMBER 2026', 'MATHEMATICS · FLUIDS'],
    head: ['Smooth, ringed,', 'then <em>rippled</em>'], headSize: 46,
    sub: 'Fluid between two cylinders forms rings, then a ripple that travels round. Both changes are proved for one geometry.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./taylor-vortices-stable-rotating-wave-art').thumbnailHero()
  },
  'convection-rolls-no-growing-wave': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 31 DECEMBER 2026', 'MATHEMATICS · FLUIDS'],
    head: ['How wide can', 'a <em>roll of fluid</em> be?'], headSize: 46,
    sub: 'Heated fluid can turn over in long rolls. For one fluid and one heating, the widths with no growing wave are proved.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./convection-rolls-no-growing-wave-art').thumbnailHero()
  },
  'favourite-share-for-one-fair-shares-for-two': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 31 DECEMBER 2026', 'MATHEMATICS · FAIR DIVISION'],
    head: ['One envies <em>nobody</em>,', 'all get a fair share'], headSize: 46,
    sub: 'Three people can always divide their things so that one, named in advance, envies nobody and the others have only the mildest envy.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./favourite-share-for-one-fair-shares-for-two-art').thumbnailHero()
  },
  'how-full-can-a-repeating-timetable-be': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 31 DECEMBER 2026', 'MATHEMATICS · SCHEDULING'],
    head: ['One <em>spare</em> inspector', 'is enough'], headSize: 46,
    sub: 'However large the team, one inspector’s worth of free time keeps every repeating visit on time, if anyone may visit any site.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./how-full-can-a-repeating-timetable-be-art').thumbnailHero()
  },
  'how-much-time-must-one-inspector-waste': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 1 JANUARY 2027', 'MATHEMATICS · SCHEDULING'],
    head: ['Almost no time', 'need be <em>wasted</em>'], headSize: 46,
    sub: 'One inspector, many repeating visits. If every site can wait m days, about 1/m of the time must stay free, up to a power of ln m.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./how-much-time-must-one-inspector-waste-art').thumbnailHero()
  },
  'how-high-can-an-epidemic-peak': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 1 JANUARY 2027', 'MATHEMATICS · EPIDEMICS'],
    head: ['The simple model', 'gives the <em>highest</em> peak'], headSize: 46,
    sub: 'When contacts are two-way and unchanging, and people differ only in their contacts, uneven mixing cannot raise the peak for the same R0.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./how-high-can-an-epidemic-peak-art').thumbnailHero()
  },
  'when-discoveries-come-in-groups': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'PROBABILITY · UNSEEN SPECIES'],
    head: ['How many new kinds', '<em>will the next survey find?</em>'], headSize: 44,
    sub: 'When kinds are found in groups, the count of kinds seen is asymptotically normal whenever its spread grows; a Good–Toulmin interval is valid in the long run but undercovers in small surveys.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./discoveries-groups-art').thumbnailHero()
  },
  'survival-curves-stratified-hazard-ratio': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'SURVIVAL ANALYSIS · RECONSTRUCTION'],
    head: ['Can a rebuilt survival curve', '<em>match a stratified HR?</em>'], headSize: 44,
    sub: 'Under explicit reading rules, exact bounds over every history a published figure allows separate reading error from information the curves do not contain.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./survival-hr-art').thumbnailHero()
  },
  'shuffled-gaussian-adaptive-queries': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'PRIVACY · SHUFFLED TRAINING'],
    head: ['How far off is the', '<em>standard worst case?</em>'], headSize: 50,
    sub: 'For shuffled private training with adaptive queries, the standard pair is worst to first order as batches grow; certified bounds limit the gap at practical sizes.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./shuffled-gaussian-art').thumbnailHero()
  },
  'negative-flow-polynomials-above-six': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 11 DECEMBER 2026', 'GRAPH THEORY · FLOW POLYNOMIALS'],
    head: ['Can a flow polynomial', '<em>go negative above six?</em>'], headSize: 50,
    sub: 'Yes: an exact certificate shows that some cubic graph has a negative flow polynomial at 6.01, disproving the Jacobsen–Salas conjecture.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./flow-polynomial-art').thumbnailHero()
  },
  'waiting-for-a-compatible-kidney': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 10 DECEMBER 2026', 'KIDNEY EXCHANGE · MEAN WAIT VS DEADLINE'],
    head: ['Shorter average wait,', '<em>more patients still waiting?</em>'], headSize: 50,
    sub: 'In a model of kidney exchange, chains can beat unpaired exchange on the mean wait yet leave more hard-to-match patients waiting at a later deadline.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./kidney-exchange-art').thumbnailHero()
  },
  'price-of-actuator-lag-collision-avoidance': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 10 DECEMBER 2026', 'ROBOT SAFETY · ACTUATOR LAG'],
    head: ['Why more force is a poor', '<em>cure for a slow actuator</em>'], headSize: 50,
    sub: 'In one model of a robot approaching a wall, each delay stage changes how fast the force limit must grow. Braking earlier is far cheaper.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./actuator-lag-art').thumbnailHero()
  },
  'worst-case-queueing-delay-two-moments': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 9 DECEMBER 2026', 'QUEUEING · WORST-CASE MEAN WAIT'],
    head: ['How long can a queue wait', '<em>if you know two numbers?</em>'], headSize: 50,
    sub: 'A 1992 conjecture fails: three-value arrival gaps can beat every two-value pattern. The worst case at a benchmark point is bracketed, not solved.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./queue-two-moments-art').thumbnailHero()
  },
  'storage-fleet-standing-loss': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 8 DECEMBER 2026', 'ENERGY STORAGE · AGGREGATE FLEXIBILITY'],
    head: ['How many virtual batteries', '<em>does a fleet need?</em>'], headSize: 50,
    sub: 'Without standing loss three model batteries replace a whole empty fleet exactly. With any leakage the number needed grows with the planning horizon.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./fleet-standing-loss-art').thumbnailHero()
  },
  'two-store-hindsight-capacity': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 8 DECEMBER 2026', 'ENERGY STORAGE · ONLINE CONTROL'],
    head: ['How much bigger must', '<em>a battery be?</em>'], headSize: 54,
    sub: 'Doubling the shorter of two lossless stores always lets a real-time operator match perfect hindsight. Conversion losses raise the requirement.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./two-store-hindsight-art').thumbnailHero()
  },
  'epidemic-peak-allocation-certificates': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 8 DECEMBER 2026', 'MATHEMATICAL EPIDEMIOLOGY · VACCINE ALLOCATION'],
    head: ['How far from the best', '<em>vaccine plan for peaks?</em>'], headSize: 54,
    sub: 'In a published New Hampshire model, one allocation is proved within 11.15% of the best sum of county peaks over every feasible allocation. Model results only.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./epidemic-peak-bracket-art').thumbnailHero()
  },
  'causal-set-quadratic-post-window': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 8 DECEMBER 2026','MATHEMATICAL PHYSICS · CAUSAL SETS'],
    head: ['How long does','<em>percolation track growth?</em>'], headSize: 54,
    sub: 'After a post, a chain exposes where the square-root window approximation can break down.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./causal-window-art').thumbnailHero()
  },
  'lorentzian-graviton-finite-energy-consistency': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · LORENTZIAN QUANTUM GRAVITY'],
    head: ['One band overspends', '<em>the positivity budget</em>'],
    headSize: 56,
    sub: 'In one printed graviton flow, energies from 1 to 3 Planck masses use more than 1.558 times the inverse absorption that the massless pole allows.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./lorentzian-sum-rule-art').thumbnailHero()
  },
  'flux-cubic-discriminant-de-sitter': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · DE SITTER VACUA'],
    head: ['disc(B) &lt; 0', '<em>or no valley at positive energy</em>'],
    headSize: 60,
    sub: 'In the isotropic two-field flux model, a fixed cubic B allows a positive-energy minimum for some A exactly when its discriminant is negative.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./flux-cubic-art').thumbnailHero()
  },
  'classical-feedback-gravity-phase-gate': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · QUANTUM GRAVITY TESTS'],
    head: ['Random beats fixed', '<em>One classical bit per run</em>'],
    headSize: 60,
    sub: 'The best classical imitator of a noisy gravity-entanglement test sends one bit per run in a random direction; in the worked example a fixed direction stays at least 0.14142 away.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./feedback-phase-gate-art').thumbnailHero()
  },
  'rigid-orientifold-gradient-bound': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · STRING COMPACTIFICATIONS'],
    head: ['Every flux branch too steep', '<em>No positive stationary point</em>'],
    headSize: 56,
    sub: 'In one rigid type IIA orientifold potential, every allowed flux gives a slope measure of at least 27/13 wherever the potential is positive.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./orientifold-gradient-art').thumbnailHero()
  },
  'n8-supergravity-four-graviton-cut-all-loop': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · SUPERGRAVITY'],
    head: ['t⁻⁴ → t⁻⁵', '<em>At every loop, not just seven</em>'],
    headSize: 62,
    sub: 'Maximal supergravity cuts fall one power faster than any single integral, now proved at every loop order.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./sugra-cut-art').thumbnailHero()
  },
  'nested-region-operator-valued-weights': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · QUANTUM FIELD THEORY'],
    head: ['Touch at one point', '<em>and the weight is gone</em>'],
    headSize: 60,
    sub: 'A gap between nested regions allows an operator-valued weight; in conformal theories, tangent balls and lenses admit none.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./nested-region-weights-art').thumbnailHero()
  },
  'observer-rule-closed-universes': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CLOSED UNIVERSES'],
    head: ['Same purity', '<em>Different errors</em>'],
    headSize: 62,
    sub: 'In a closed-universe model, two observers with equal purity can differ: one heavy record weight leaves a lasting error.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./observer-overlap-art').thumbnailHero()
  },
  'flux-casimir-three-dimensional-instability': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · DE SITTER VACUA'],
    head: ['Volume balanced', '<em>Shape unstable</em>'],
    headSize: 60,
    sub: 'Flux and Casimir candidates in three dimensions: a mixed size–shape change gives m²/H² ≤ −6.16 on the eight-torus, in a leading-order model with no control claimed.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./flux-casimir-art').thumbnailHero()
  },
  'modular-airy-covariance-obstruction': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · ADS3 GRAVITY'],
    head: ['Correlation 1.027', '<em>A covariance that fails</em>'],
    headSize: 60,
    sub: 'At inverse temperatures 3/8 and 3/2, a proposed covariance for a modular Airy amplitude gives negative variance.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./modular-airy-art').thumbnailHero()
  },
  'ds3-static-patch-repeated-levels': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 3 DECEMBER 2026', 'MATHEMATICAL PHYSICS · DE SITTER GRAVITY'],
    head: ['W &lt; −0.44', '<em>Repeated levels, negative weight</em>'],
    headSize: 60,
    sub: 'Summed by the rule the spectrum came from, the repeated levels of the dS3 static-patch spectrum give a continuous weight that goes negative.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./ds3-levels-art').thumbnailHero()
  },
  'causal-set-action-boundary-joints': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CAUSAL SETS'],
    head: ['coth θ → 2.2720 λ¼', '<em>The causal set action at a corner</em>'],
    headSize: 56,
    sub: 'Each joint counts coth θ, now proved for curved regions; a joint that closes to a tangent grows like the fourth root of the density.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./csb-joints-art').thumbnailHero()
  },
  'causal-order-curvature-precision': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CAUSAL SETS'],
    head: ['How noisy is curvature?', '<em>One causal set, exact variance</em>'],
    headSize: 58,
    sub: 'On one sprinkling the wave operator\'s variance is 96(2 − p)⁻⁵ (K³/ρ) log(KV); the constant 0.187 brings it within a few per cent.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./curvature-noise-art').thumbnailHero()
  },
  'holographic-contraction-proof-extension': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · HOLOGRAPHY'],
    head: ['Partial proofs extend', '<em>to the full cube</em>'],
    headSize: 60,
    sub: 'Exactly for equal coefficients; after a bounded rescaling otherwise.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./holographic-fold-art').thumbnailHero()
  },
  'horizon-molecules-single-sprinkling': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CAUSAL SETS'],
    head: ['+0.389, not −0.056', '<em>One causal set measures a horizon</em>'],
    headSize: 60,
    sub: 'A missing area factor explained the sign puzzle in black-hole causal-set simulations.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./horizon-molecules-art').thumbnailHero()
  },
  'bilayer-causal-set-path-sums': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CAUSAL SETS'],
    head: ['Predicted: decay', '<em>Computed: growth</em>'],
    headSize: 60,
    sub: 'Exact two-level causal-set path sums: no counting rule gives the predicted suppression, and the symmetry factor decides between decay and growth.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./bilayer-sums-art').thumbnailHero()
  },
  'regge-triangle-areas-unique-metric': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · REGGE CALCULUS'],
    head: ['64 shapes → 2', '<em>Triangle areas fix a glued geometry</em>'],
    headSize: 60,
    sub: 'One four-simplex: 64 sets of edge lengths. Two sharing an edge: only the true one and its sign flip.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./regge-areas-art').thumbnailHero()
  },
  'causal-set-growth-percolation-density': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · CAUSAL SETS'],
    head: ['15.44% vs 8.192%', '<em>Diamonds between cosmic bounces</em>'],
    headSize: 60,
    sub: 'After a cosmic bounce, causal-set growth looks like percolation except at logarithmically rare epochs.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./csg-diamond-art').thumbnailHero()
  },
  'airy-edge-replica-moments': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATHEMATICAL PHYSICS · JT GRAVITY'],
    head: ['Same integer replicas', '<em>Different free energy</em>'],
    headSize: 60,
    sub: 'At the Airy edge, integer replicas leave a half-line of free energies open; continuous boundary lengths fix it.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./airy-replicas-art').thumbnailHero()
  },
  'wakhare-entropy-polynomial-root-counts': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'INFORMATION THEORY · ENTROPY INEQUALITIES'],
    head: ['Meant to have 2 roots', '<em>At 1600: at least 16</em>'],
    headSize: 60,
    sub: 'The two-root route to a true entropy inequality fails with unboundedly many roots.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./wakhare-roots-art').thumbnailHero()
  },
  'consecutive-pattern-popularity-deletion': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'COMBINATORICS · PERMUTATION PATTERNS'],
    head: ['Forbid a rare pattern', '<em>and every frequency moves</em>'],
    headSize: 60,
    sub: 'A popularity-zero shape can still move every frequency at width four, but never at width three.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./consecutive-patterns-art').thumbnailHero()
  },
  'integrated-hausdorff-moment-singular-values': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'ANALYSIS · INVERSE PROBLEMS'],
    head: ['Moments of a slope', '<em>fall like e<sup>−π√n</sup></em>'],
    headSize: 60,
    sub: 'The exact decay rate for the integrated Hausdorff moment problem, and how many moments are worth measuring.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./hausdorff-moment-art').thumbnailHero()
  },
  'clique-corona-unimodality-thresholds': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'COMBINATORICS · INDEPENDENCE POLYNOMIALS'],
    head: ['One peak', '<em>once p ≈ ∛n</em>'],
    headSize: 64,
    sub: 'Clique coronas: private cliques of size about the cube root of n force a single peak, and that is sharp.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./clique-corona-art').thumbnailHero()
  },
  'bounded-degree-domination-peaks': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'COMBINATORICS · DOMINATION POLYNOMIALS'],
    head: ['Peaks', '<em>need room</em>'],
    headSize: 64,
    sub: 'At bounded degree, s deep peaks in the count of dominating sets need about s² log K nodes.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./bounded-domination-peaks-art').thumbnailHero()
  },
  'schatten-strict-dimension-growth': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 2 DECEMBER 2026', 'MATRIX ANALYSIS · SCHATTEN NORMS'],
    head: ['Bigger matrices', '<em>always do worse</em>'],
    headSize: 60,
    sub: 'For 1 &lt; p &lt; 2 the best constant in the matrix triangle inequality grows at every matrix size.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./schatten-dimension-growth-art').thumbnailHero()
  },
  'tree-amplitude-zeros-path-modulus-bound': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'GEOMETRY · ATIYAH CONFIGURATIONS'],
    head: ['27 − 27 = 0', '<em>a tree with zero amplitude</em>'],
    headSize: 60,
    sub: 'A ten-point tree cancels exactly, while every chain keeps amplitude of size at least one.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./tree-amplitude-zero-art').thumbnailHero()
  },
  'tree-independence-polynomial-antichains': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'GRAPH THEORY · INDEPENDENCE POLYNOMIALS'],
    head: ['Trees that', '<em>cannot be ranked</em>'],
    headSize: 60,
    sub: 'Exponentially many trees whose independence polynomials all cross at one point, answering a published question.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./tree-antichains-art').thumbnailHero()
  },
  'order-statistic-rank-concordance-shifted-strips': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'RANK STATISTICS · COMBINATORICS'],
    head: ['3τ − 2ρ is', '<em>a probability.</em>'],
    headSize: 64,
    sub: "Chen's question on Kendall's tau and Spearman's rho for order statistics, answered.",
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./rank-concordance-intervals-art').thumbnailHero()
  },
  'normalised-distance-laplacian-arithmetic-gap': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'SPECTRAL GRAPH THEORY · FINITE GROUPS'],
    head: ['Gap tends to 0.7828,', '<em>not 1.</em>'],
    headSize: 64,
    sub: 'Excluding small primes cannot make the distance walk on a group mix perfectly.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./distance-gap-staircase-art').thumbnailHero()
  },
  'weighted-lottery-group-requests': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'MARKET DESIGN · PROBABILITY'],
    head: ['Under 63% odds:', '<em>ask for the whole group.</em>'],
    headSize: 64,
    sub: 'A proof of Arnosti and Bonet\'s conjecture on group requests in weighted lotteries.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./weighted-lottery-art').thumbnailHero()
  },
  'shifted-cyclotomic-quotient-counterexamples': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'COMBINATORICS · CYCLOTOMIC GENERATING FUNCTIONS'],
    head: ['25 is not a sum', '<em>of 3, 14, 18, 20.</em>'],
    headSize: 64,
    sub: 'So a positivity conjecture for shifted cyclotomic quotients fails at degree 88.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./shifted-cyclotomic-art').thumbnailHero()
  },
  'fixed-weight-pooling-tail-index': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'PROBABILITY · FORECAST AGGREGATION'],
    head: ['Exact averaging', '<em>needs a heavy tail.</em>'],
    headSize: 64,
    sub: 'A fixed-weight average of calibrated forecasts can be exactly Bayesian only on heavy-tailed scales.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./fixed-weight-pooling-art').thumbnailHero()
  },
  'null-cone-clock-uv-obstructions': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 NOVEMBER 2026', 'QUANTUM GRAVITY · NULL CONES'],
    head: ['Three clocks,', '<em>no operator.</em>'],
    headSize: 64,
    sub: 'Weyl, normal and Wick ordering each fail to give the null-cone gravitational clock in the linearised sector.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./null-cone-clock-art').thumbnailHero()
  },
  'renyi-entropy-growth-exponential-transition': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'PROBABILITY · RÉNYI ENTROPY'],
    head: ['Order one is the', '<em>tipping point</em>'],
    headSize: 60,
    sub: 'Above Rényi order one the exponential cannot be locally improved; below it a far-out kink always wins.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./renyi-entropy-growth-art').thumbnailHero()
  },
  'absolute-stable-portfolio-crossings': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'PROBABILITY · HEAVY-TAILED RISK'],
    head: ['Balancing heavy-tailed', 'risks: <em>where it backfires</em>'],
    headSize: 60,
    sub: 'A published conjecture fails near index one, and holds in a large mapped region.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./absolute-stable-art').thumbnailHero()
  },
  'cachin-renyi-information-combining': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'INFORMATION THEORY · RÉNYI ENTROPY'],
    head: ['Who wins at each', '<em>Rényi order?</em>'],
    headSize: 66,
    sub: 'The channels that make a parity least and most uncertain, mapped over every order.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./cachin-renyi-art').thumbnailHero()
  },
  'discovery-matrices-every-product-order': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'STATISTICS · E-VALUES · ALGORITHMS'],
    head: ['Every product order,', '<em>linear time.</em>'],
    headSize: 66,
    sub: 'Discovery-matrix rows for averages of products of e-values, at any fixed order, with linear work.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./discovery-every-order-art').thumbnailHero()
  },
  'tree-log-concavity-linear-gap': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'COMBINATORICS · INDEPENDENCE POLYNOMIALS'],
    head: ['Fails 5%', '<em>below the top.</em>'],
    headSize: 70,
    sub: 'Trees of maximum degree 12 whose independent-set counts fail log-concavity at about 94.6% of the largest size.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./tree-linear-gap-art').thumbnailHero()
  },
  'renyi-uniform-threshold-three-fifths': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 DECEMBER 2026', 'ENTROPY INEQUALITIES · PROBABILITY'],
    head: ['Uniform wins', '<em>up to order 3/5.</em>'],
    headSize: 64,
    sub: 'The least Rényi entropy for a given variance among log-concave densities, with an exact certificate.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./uniform-threshold-art').thumbnailHero()
  },
  'renyi-heat-first-failing-derivative': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","INFORMATION THEORY · HEAT FLOW"],
    head: ["No Rényi order","<em>survives the heat flow.</em>"],
    headSize: 64,
    sub: "Every order fails by the sixth derivative; collision entropy at the fourth.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./renyi-first-fail-art').thumbnailHero()
  },
  'rademacher-stop-loss-concave-comparison': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","PROBABILITY · RADEMACHER SUMS"],
    head: ["Two equal coins","<em>are the worst case.</em>"],
    headSize: 66,
    sub: "Average overshoot beyond one standard deviation is at most (√2 − 1)/2.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./rademacher-overshoot-art').thumbnailHero()
  },
  'best-worst-voting-approval-winners': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","SOCIAL CHOICE · SCORING RULES"],
    head: ["Best–worst voting","<em>recovers approval.</em>"],
    headSize: 64,
    sub: "+1 for first, −1 for last: sincere rankings give back the approval winners.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./best-worst-art').thumbnailHero()
  },
  'median-skewness-additive-noise': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","PROBABILITY · SKEWNESS"],
    head: ["The heavier tail","<em>switches sides.</em>"],
    headSize: 66,
    sub: "Median-based skewness does not survive adding noise.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./median-skew-art').thumbnailHero()
  },
  'archimedean-quadrant-dependence-exchangeable-ranks': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","COPULAS · RANK CORRELATION"],
    head: ["Three exchangeable units:","<em>never below −4/9.</em>"],
    headSize: 60,
    sub: "And all four Archimedean implications fail.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./quadrant-ranks-art').thumbnailHero()
  },
  'complete-graph-reliability-zeros': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","NETWORK RELIABILITY · COMPLEX ZEROS"],
    head: ["Reliability zeros:","<em>closest at ±137°.</em>"],
    headSize: 64,
    sub: "Waldvogel’s 1983 constant sets how close they come to zero.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./reliability-zeros-art').thumbnailHero()
  },
  'deformed-monotone-hurwitz-root-motion': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 26 NOVEMBER 2026","ENUMERATIVE GEOMETRY · HURWITZ NUMBERS"],
    head: ["Which way","<em>the zeros move.</em>"],
    headSize: 66,
    sub: "Every zero eventually approaches its limit from the predicted side.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./hurwitz-roots-art').thumbnailHero()
  },
  'commuting-permutations-few-orbits': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 25 NOVEMBER 2026","COMBINATORICS · NUMBER THEORY"],
    head: ["Log-concavity breaks","<em>only at two groups.</em>"],
    headSize: 62,
    sub: "Commuting shuffles: a 54-digit failure with three, 845 digits with four.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./commuting-orbits-art').thumbnailHero()
  },
  'rational-fibonacci-catalan-positivity': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 25 NOVEMBER 2026","ALGEBRAIC COMBINATORICS"],
    head: ["Fibonacci–Catalan:","<em>never negative.</em>"],
    headSize: 64,
    sub: "Every coefficient is nonnegative whenever gcd(m, n) ≤ 2.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./fibonacci-catalan-art').thumbnailHero()
  },
  'normalised-distance-laplacian-upper-edge': {
    palette: "auto",
    kicker: ["RESEARCH RELEASE · 25 NOVEMBER 2026","SPECTRAL GRAPH THEORY"],
    head: ["Two dense ends,","<em>one path of √(3n).</em>"],
    headSize: 64,
    sub: "The sharp gap below two for the normalised distance Laplacian.",
    tag: "UNREFEREED CANDIDATE",
    hero: require('./distance-laplacian-edge-art').thumbnailHero()
  },
  'critical-chain-bound-energy': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 NOVEMBER 2026', 'CRITICAL CHAINS · QUANTUM THERMODYNAMICS'],
    head: ['Same state,', '<em>different locked energy.</em>'],
    headSize: 64,
    sub: 'The isolated half’s own energy band sets how much energy entanglement locks away.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./critical-chain-art').thumbnailHero()
  },
  'higher-permanental-compounds-fixed-rank': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 NOVEMBER 2026', 'PERMANENTS · MATRIX INEQUALITIES'],
    head: ['Permanental compounds', '<em>outgrow the permanent.</em>'],
    headSize: 64,
    sub: 'The k-th compound can exceed it by order (log n)ᵏ at fixed rank, and by no more.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./higher-compounds-art').thumbnailHero()
  },
  'gaussian-entropic-support-geometry': {palette:'auto',kicker:['GAUSSIAN TRANSPORT','SUPPORT GEOMETRY'],head:['SMALL ENTROPY.','<em>LARGE ERROR?</em>'],headSize:78,sub:'The angle between supports changes what “small” means.',tag:'UNREFEREED CANDIDATE',hero:require('./gaussian-support-art').thumbnailHero()},
  'tsallis-heat-order-classification': {palette:'auto',kicker:['HEAT FLOW','TSALLIS ENTROPY'],head:['ONLY ONE','ORDER <em>SURVIVES.</em>'],headSize:78,sub:'The universal derivative hierarchy holds only at order two.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">POSITIVE ENTROPY ORDERS</div><svg viewBox="0 0 400 240" width="100%"><path d="M25 140 H375" stroke="#f3a897" stroke-width="7"/><circle cx="245" cy="140" r="22" fill="#ffe1a4"/><text x="245" y="85" fill="#fff5e7" font-size="60" text-anchor="middle">2</text><text x="245" y="205" fill="#fff5e7" font-size="25" text-anchor="middle">all derivatives</text><text x="25" y="180" fill="#fff5e7" font-size="25">0</text></svg><div class="note">Counterexamples elsewhere<br>Different densities may be used</div>'},
  'weighted-gradient-transient-objective': {palette:'auto',kicker:['OPTIMIZATION','THREE-MODE COUNTEREXAMPLE'],head:['TWO STEPS.','TWO <em>YARDSTICKS.</em>'],headSize:78,sub:'A weighted gradient can hide slow objective progress.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">OBJECTIVE GAP REMAINING</div><div style="font-size:68px;color:#ffdb8a">93.61%</div><div class="note">actual, after two steps</div><div style="font-size:45px;margin:25px 0;color:#acbedb">&gt; 92.31%</div><div class="note">proposed two-factor bound<br>Exact rational counterexample</div>'},
  'schatten-hlawka-endpoint': {palette:'auto',kicker:['MATRIX CANCELLATION','SCHATTEN–HLAWKA BOUNDS'],head:['WHEN PAIRS','<em>MISLEAD.</em>'],headSize:90,sub:'Three-way cancellation can outrun the pairwise clues.',tag:'UNREFEREED CANDIDATE',hero:"<div class=\"eq-label\">FIXED-AMPLITUDE COMPARISON</div><svg viewBox=\"0 0 400 260\" width=\"100%\" aria-label=\"Exact endpoint coefficient peaks at amplitude two\"><path d=\"M30 210 H375\" fill=\"none\" stroke=\"#fff7ed\" opacity=\".5\"/><path d=\"M30.00,210.00 L32.75,198.57 L35.50,188.18 L38.25,178.70 L41.00,170.00 L43.75,162.00 L46.50,154.62 L49.25,147.78 L52.00,141.43 L54.75,135.52 L57.50,130.00 L60.25,124.84 L63.00,120.00 L65.75,115.45 L68.50,111.18 L71.25,107.14 L74.00,103.33 L76.75,99.73 L79.50,96.32 L82.25,93.08 L85.00,90.00 L87.75,87.07 L90.50,84.29 L93.25,81.63 L96.00,79.09 L98.75,76.67 L101.50,74.35 L104.25,72.13 L107.00,70.00 L109.75,67.96 L112.50,66.00 L115.25,64.12 L118.00,62.31 L120.75,60.57 L123.50,58.89 L126.25,57.27 L129.00,55.71 L131.75,54.21 L134.50,52.76 L137.25,51.36 L140.00,50.00 L142.75,52.62 L145.50,55.16 L148.25,57.62 L151.00,60.00 L153.75,62.31 L156.50,64.55 L159.25,66.72 L162.00,68.82 L164.75,70.87 L167.50,72.86 L170.25,74.79 L173.00,76.67 L175.75,78.49 L178.50,80.27 L181.25,82.00 L184.00,83.68 L186.75,85.32 L189.50,86.92 L192.25,88.48 L195.00,90.00 L197.75,91.48 L200.50,92.93 L203.25,94.34 L206.00,95.71 L208.75,97.06 L211.50,98.37 L214.25,99.66 L217.00,100.91 L219.75,102.13 L222.50,103.33 L225.25,104.51 L228.00,105.65 L230.75,106.77 L233.50,107.87 L236.25,108.95 L239.00,110.00 L241.75,111.03 L244.50,112.04 L247.25,113.03 L250.00,114.00 L252.75,114.95 L255.50,115.88 L258.25,116.80 L261.00,117.69 L263.75,118.57 L266.50,119.43 L269.25,120.28 L272.00,121.11 L274.75,121.93 L277.50,122.73 L280.25,123.51 L283.00,124.29 L285.75,125.04 L288.50,125.79 L291.25,126.52 L294.00,127.24 L296.75,127.95 L299.50,128.64 L302.25,129.33 L305.00,130.00 L307.75,130.66 L310.50,131.31 L313.25,131.95 L316.00,132.58 L318.75,133.20 L321.50,133.81 L324.25,134.41 L327.00,135.00 L329.75,135.58 L332.50,136.15 L335.25,136.72 L338.00,137.27 L340.75,137.82 L343.50,138.36 L346.25,138.89 L349.00,139.41 L351.75,139.93 L354.50,140.43 L357.25,140.94 L360.00,141.43\" fill=\"none\" stroke=\"#fde047\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M140 210 V50\" stroke=\"#fdba74\" stroke-dasharray=\"5 6\"/><circle cx=\"140\" cy=\"50\" r=\"7\" fill=\"#fff7ed\"/><text x=\"164\" y=\"48\" fill=\"#fff7ed\" font-size=\"43\">⅔</text><text x=\"140\" y=\"245\" text-anchor=\"middle\" fill=\"#fff7ed\" font-size=\"26\">z = 2</text></svg><div class=\"note\">Best fixed amplitude<br>Not the global sharp constant</div>"},
  'gaussian-radon-one-point-extension': {palette:'auto',kicker:['GAUSSIAN RADON PARTITIONS','ONE-POINT EXTENSION'],head:['ONE MORE POINT.','<em>TWO DELETIONS.</em>'],headSize:65,sub:'Log-concavity for d + 3 Gaussian points; larger samples remain open.',tag:'UNREFEREED CANDIDATE',hero:require('./gaussian-radon-extension-art').thumbnailHero()},
  'entropy-continuity-stability': {palette:'auto',kicker:['QUANTUM ENTROPY','EXACT DISTANCES VS ERROR BUDGETS'],head:['AN ERROR BUDGET','<em>IS NOT A DISTANCE.</em>'],headSize:61,sub:'The worst entropy change can occur below the cap.',tag:'UNREFEREED CANDIDATE',hero:require('./entropy-stability-art').thumbnailHero()},
  'reversible-negative-eigenfunction-moments': {palette:'auto',kicker:['REVERSIBLE PROCESSES','SHARP MOMENT BOUNDS'],head:['BALANCED MEAN.','<em>UNEQUAL MOMENTS.</em>'],headSize:64,sub:'How uneven can positive and negative fluctuations be?',tag:'UNREFEREED CANDIDATE',hero:require('./reversible-moments-art').thumbnailHero()},
  'equivariant-inverse-z-unimodality': {palette:'auto',kicker:['MATROID SYMMETRY','INVERSE Z-POLYNOMIALS'],head:['SYMMETRY,','<em>TYPE BY TYPE.</em>'],headSize:70,sub:'A representation-valued lift of a known scalar identity.',tag:'UNREFEREED CANDIDATE',hero:require('./equivariant-inverse-z-art').thumbnailHero()},
  'douglas-rachford-residual-counterexamples': {palette:'auto',kicker:['RESEARCH RELEASE · 5 NOVEMBER 2026','DOUGLAS–RACHFORD SPLITTING'],head:['A rate claim,','<em>countered.</em>'],headSize:83,sub:'Exact counterexamples reveal the sharp uniform squared-residual exponent.',tag:'UNREFEREED CANDIDATE',hero:require('./douglas-rachford-residual-art').thumbnailHero()},
  'hidden-architecture-exact-signal': {palette:'auto',kicker:['RESEARCH RELEASE · 28 OCTOBER 2026','STOCHASTIC THERMODYNAMICS'],head:['Same signal,','<em>less dissipation.</em>'],headSize:72,sub:'The smallest hidden model that explains a signal can overstate its least possible thermodynamic cost.',tag:'UNREFEREED CANDIDATE',hero:require('./hidden-architecture-art').thumbnailHero()},
  'gaussian-pnp-stability': {palette:'auto',kicker:['RESEARCH RELEASE · 27 OCTOBER 2026','PLUG-AND-PLAY STABILITY'],head:['Gaussian denoisers:','<em>stable to 3, can fail at 4.</em>'],headSize:72,sub:'An open question about kernel plug-and-play answered, with how tiny the failure really is.',tag:'UNREFEREED CANDIDATE',hero:require('./gaussian-pnp-art').thumbnailHero()},
  'spectrally-negative-resetting-extremes': {palette:'auto',kicker:['RESEARCH RELEASE · 27 OCTOBER 2026','STOCHASTIC RESETTING · EXTREMES'],head:['After a high peak,','<em>near the top or back home.</em>'],headSize:72,sub:'Where a reset random process ends after an extreme peak, with the constant a 2026 paper left open.',tag:'UNREFEREED CANDIDATE',hero:require('./levy-resetting-extremes-art').thumbnailHero()},
  'initialisation-dependent-fixation': {palette:'auto',kicker:['RESEARCH RELEASE · 27 OCTOBER 2026','SWARM DECISIONS · NOISY WEIGHTED VOTER MODEL'],head:['Fresh starts','<em>help the better option.</em>'],headSize:72,sub:'A published conjecture on swarm consensus fails as stated, and is exact only for a start nobody used.',tag:'UNREFEREED CANDIDATE',hero:require('./initialisation-fixation-art').thumbnailHero()},
  'levy-qsd-exponential-moments-restart': {palette:'auto',kicker:['RESEARCH RELEASE · 21 OCTOBER 2026','RARE-EVENT SIMULATION · QUASI-STATIONARY RESTART'],head:['Restart pays,','<em>then it saturates.</em>'],headSize:72,sub:'A conjecture on restart from quasi-stationary laws holds up to a constant, and the constant is not one.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">conjectured ratio 1 · exact constant</div><div class="hero-title">C* = 0.8501…</div><div class="note">two thin edge layers set the constant<br>restart saturates at budget ~ e<sup>ηL</sup><br>not up to e<sup>λ*L</sup> as stated</div><div class="eq-foot">written proofs · interval-arithmetic enclosure</div>'},
  'waiting-time-entropy-bound-counterexamples': {palette:'auto',kicker:['RESEARCH RELEASE · 21 OCTOBER 2026','STOCHASTIC THERMODYNAMICS · COUNTEREXAMPLE'],head:['Waiting times','<em>can fake dissipation.</em>'],headSize:72,sub:'A conjectured forward-only lower bound on entropy production fails, even in the model class where it was tested.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">conjecture: statistic S ≤ true dissipation σ</div><div class="hero-title">σ = 0 &lt; S</div><div class="note">hidden barriers driven out of step<br>fixed prefactors: S ≥ 1.3179 σ (certified)<br>weak driving stays safe</div><div class="eq-foot">written proofs · interval-arithmetic certificate</div>'},
  'periodic-regulation-budget-monotonicity': {palette:'auto',kicker:['RESEARCH RELEASE · 21 OCTOBER 2026','PERIODIC OPTIMAL CONTROL · BUDGET MONOTONICITY'],head:['More budget','<em>never removes effort.</em>'],headSize:72,sub:'Gavish and Katriel’s periodic regulation model: a larger yearly budget is optimally spent by only adding effort.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">optimal effort measures, budgets M₁ ≤ M₂</div><div class="hero-title">μ<sub>M₁</sub>(E) ≤ μ<sub>M₂</sub>(E)</div><div class="note">no pulse shrinks · supports nested<br>seasonal prices can make a pulse shrink</div><div class="eq-foot">written proofs · exact certificates</div>'},
  'sharp-shannon-window-law': {palette:'auto',kicker:['RESEARCH RELEASE · 21 OCTOBER 2026','SAMPLING THEORY · SHARP TUNING LAW'],head:['Tune the window.','<em>Err low.</em>'],headSize:84,sub:'Why β = dm is the right shape for sinh and Kaiser–Bessel windows, and what over-tuning costs.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">worst-case error, 2m samples</div><div class="hero-title">log E ≈ −β + √(β² − d²m²)<sub>+</sub></div><div class="note">β one too high: error × 10–670 (sinh)<br>β one too low: error × 2.1–3.1<br>twofold oversampling, 8 ≤ m ≤ 32</div><div class="eq-foot">written proofs · certified bounds</div>'},
  'sis-reconstruction-continuation': {palette:'auto',kicker:['RESEARCH RELEASE · 21 OCTOBER 2026','NETWORK EPIDEMIOLOGY · CONTINUATION'],head:['Fit the past.','<em>Control the future?</em>'],headSize:76,sub:'Linear at fixed dimension. No uniform linear factor. A Hölder replacement.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">full community-resolved SIS trajectories</div><div class="hero-title">fixed n: finite</div><div class="note">growing n: no dimension-free linear factor</div><div class="hero-title" style="font-size:62px">Hölder: yes</div><div class="eq-foot">sample spacing η · error σ</div>'},
  'pass-and-swap-bounded-swaps': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','QUEUEING THEORY · COUNTEREXAMPLE AND PROOF'],head:['Capped swaps.','<em>Locked-in chains.</em>'],headSize:82,sub:'A 2024 pass-and-swap conjecture fails for every cap w ≥ 2, but holds for bipartite graphs with odd caps.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">n jobs on a ring · cap w swaps</div><div class="hero-title">trap ⇔ n ≡ 1 (mod 2w)</div><div class="note">w = 2: rings of 5, 9, 13 … jobs<br>5 jobs: 180 arrangements recur for ever<br>with a chain longer than the cap</div><div class="eq-foot">written proofs · exact replayable checks</div>'},
  'mprk-nonnegative-two-cycles': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','POSITIVITY-PRESERVING INTEGRATORS · COUNTEREXAMPLE'],head:['Positive coefficients.','<em>Wrong destination.</em>'],headSize:80,sub:'MPRK22(4/7) can lock into a two-cycle instead of the true steady state.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">MPRK22(4/7) · rates 9990 and 10 · step 1</div><div class="hero-title">0.49 ⇄ 10⁻⁷</div><div class="note">True equilibrium: 0.001<br>its only fixed point, locally stable,<br>yet reached from about 11% of starts</div><div class="eq-foot">certified in exact interval arithmetic</div>'},
  'williamson-order-transfer': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','WILLIAMSON METHODS · EXPONENTIAL LIFT'],head:['Same coefficients.','<em>Same order.</em>'],headSize:82,sub:'Automatic transfer through six. A conditional criterion at seven.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">classical → lifted order</div><div class="hero-title">1 · 2 · 3<br>4 · 5 · 6</div><div class="note">Every finite real Williamson list<br>satisfying the stated order conditions.</div><div class="eq-foot">order 7: three additional tests</div>'},
  'processor-sharing-freshness': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','INFORMATION AGE · STATIONARY SHARING'],head:['Short jobs.','<em>Fresher news.</em>'],headSize:88,sub:'Small service requirements set the age scale near saturation.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">service tail → age exponent</div><div class="hero-title">β → β / (β + 1)</div><div class="note">β = 1 → ½<br>β = 2 → ⅔<br>β = 3 → ¾</div><div class="eq-foot">heavy-traffic limit · stale jobs retained</div>'},
  'algebraic-extinction-compartments': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','COMPARTMENT MODELS · SHARP COUNTEREXAMPLE'],head:['Going to zero.','<em>But how fast?</em>'],headSize:86,sub:'A four-state model separates algebraic and exponential extinction.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">exact four-compartment example</div><div class="hero-title">I(t) ∼ 18 / t²</div><div class="note">Finite accumulated presence.<br>Not exponential decay.<br>Four states are minimal under the assumptions.</div><div class="eq-foot">general proofs + exact finite checks</div>'},
  'compartment-fragmentation-phase-classification': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','STOCHASTIC COMPARTMENTS · EXACT PHASE DIAGRAM'],head:['Fragment.','<em>Or explode?</em>'],headSize:88,sub:'The critical boundary is logarithmic—and the whole descendant population matters.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">critical power γ = m − 1</div><div class="hero-title">α ≤ κ E[−log Q]</div><div class="note">conservative at equality<br>faster fragmentation: conservative<br>slower fragmentation: explosive</div><div class="eq-foot">finite catalysts · fresh random retention</div>'},
  'davis-yin-gap-sharpness': {palette:'auto',kicker:['RESEARCH RELEASE · 20 OCTOBER 2026','THREE-OPERATOR SPLITTING · SHARP CONSTANTS'],head:['Best possible.','<em>Usually unattained.</em>'],headSize:76,sub:'The exact finite-horizon comparison-gap coefficient across the unrelaxed range.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">exact denominator · 0 &lt; αL &lt; 2</div><div class="hero-title">K + 1 − αL</div><div class="note">K = 1: equality can occur<br>K ≥ 2: supremum not attained</div><div class="eq-foot">endpoint αL = 2 → K − 1</div>'},
  'wmy5-graded-obstructions': {palette:'auto',kicker:['WEAK MARKUS–YAMABE · DIMENSION FIVE','EXACT ARCHITECTURE OBSTRUCTIONS'],head:['TWO ROUTES','<em>CLOSE EXACTLY.</em>'],headSize:70,sub:'The global five-dimensional problem remains open.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">parallel grading · unequal-weight chain</div><div class="hero-title">17 ✕ 16</div><div class="note">Both complete stated families fail.<br>Eight equations force; the ninth leaves 16,367,616.</div><div class="eq-foot">separate Hessian result · span Sym₅</div>'},
  'sharp-rank-three-chollet-order-five': {palette:'auto',kicker:['RESEARCH RELEASE · 19 OCTOBER 2026','PERMANENT INEQUALITIES · ORDER FIVE'],head:['The sharp','<em>rank-three constant.</em>'],headSize:76,sub:'An exact rational certificate and the complete equality geometry.',tag:'UNREFEREED CANDIDATE',hero:require('./chollet-rank3-art').thumbnailHero()},
  'assignment-aligned-effective-states': {palette:'auto',kicker:['RESEARCH RELEASE · 18 OCTOBER 2026','INTERPRETABILITY · ONE 2-SAT CHECKPOINT'],head:['A neuron label.','<em>Enough for what?</em>'],headSize:84,sub:'Ranking, threshold fidelity and edit prediction are different tests.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">same unit · fresh bank</div><div class="hero-title">0.992</div><div class="note">AUROC ranking</div><div class="hero-title" style="font-size:68px">88 / 125</div><div class="note">positives detected at cutoff 0.5</div><div class="eq-foot">One checkpoint · not a universal verdict</div>'},
  'prophet-over-time-limit': {palette:'auto',kicker:['RESEARCH RELEASE · 17 OCTOBER 2026','ONLINE COMMITMENT · I.I.D. OFFERS'],head:['Rent today.','<em>Or commit?</em>'],headSize:88,sub:'A limiting guarantee below the inverse golden ratio.',tag:'UNREFEREED CANDIDATE',hero:require('./prophet-over-time-art').thumbnailHero()},
  'sharp-logconcave-moment-comparison': {palette:'auto',kicker:['RESEARCH RELEASE · 15 OCTOBER 2026','CENTRED LOG-CONCAVE DISTRIBUTIONS'],head:['Which shape','<em>sets the limit?</em>'],headSize:88,sub:'Sharp moment bounds, a change of extremiser, and the equality cases.',tag:'UNREFEREED CANDIDATE',hero:require('./mrtt-art').thumbnailHero()},
  'iid-multiunit-prophet-limits': {palette:'auto',kicker:['RESEARCH RELEASE · 15 OCTOBER 2026','PROPHET INEQUALITIES · I.I.D. ARRIVALS'],head:['Choose now.','<em>Compare with','hindsight.</em>'],headSize:82,sub:'A limit for every fixed number of choices. A certified bracket for two.',tag:'UNREFEREED CANDIDATE',hero:require('./prophet-art').thumbnailHero()},
  'finite-signal-quadratic-substitutes': {palette:'auto',kicker:['RESEARCH RELEASE · 15 OCTOBER 2026','INFORMATION · FINITE CONVEX CERTIFICATES'],head:['Every disclosure.','<em>Finite tests.</em>'],headSize:84,sub:'A scalar quadratic classification—even when some signal pairs are impossible.',tag:'UNREFEREED CANDIDATE',hero:require('./finite-signals-art').thumbnailHero()},
  'state-contingent-comparability': {palette:'auto',kicker:['RESEARCH RELEASE · 15 OCTOBER 2026','SOVEREIGN DEBT · EXACT COMPARABILITY'],head:['Less paid.','<em>Still rejected.</em>'],headSize:88,sub:'Duration can veto payment reductions—and an oblique trigger changes the robust cap.',tag:'UNREFEREED METHODS CANDIDATE',hero:require('./state-contingent-art').thumbnailHero()},
  'complementary-disclosures': {palette:'auto',kicker:['RESEARCH RELEASE · 14 OCTOBER 2026','FINANCIAL NETWORKS · INFORMATION AND ACCOUNTING'],head:['Useful together.','<em>Not alone.</em>'],headSize:87,sub:'The report menu changes what can be identified.',tag:'UNREFEREED CANDIDATE',hero:require('./complementary-disclosures-art').thumbnailHero()},
  'katthan-betti-poset-counterexample': {palette:'auto',kicker:['RESEARCH RELEASE · 14 OCTOBER 2026','COMMUTATIVE ALGEBRA · SIX-GENERATOR COUNTEREXAMPLE'],head:['Same Betti poset.','<em>Different dimension.</em>'],headSize:74,sub:'One invisible lattice element changes the ideal invariant.',tag:'UNREFEREED CANDIDATE',hero:require('./katthan-art').thumbnailHero()},
  'unique-equilibrium-lsi-separation': {palette:'auto',kicker:['RESEARCH RELEASE · 14 OCTOBER 2026','PARTICLES AND MEAN FIELD · ENTROPY DISSIPATION'],head:['One equilibrium.','<em>Different constants.</em>'],headSize:75,sub:'A tagged disturbance separates two sharp variational problems.',tag:'UNREFEREED CANDIDATE',hero:require('./lsi-separation-art').thumbnailHero()},
  'ferromagnetic-full-threshold-glauber': {palette:'auto',kicker:['RESEARCH RELEASE · 14 OCTOBER 2026','FERROMAGNETIC SYSTEMS · RANDOM-SCAN SAMPLING'],head:['Any start.','<em>A fast bound.</em>'],headSize:92,sub:'A controlled core carries the proof. The sampler stays unchanged.',tag:'UNREFEREED CANDIDATE',hero:require('./ferromagnetic-trimming-art').thumbnailHero()},
  'rbm-nonnegative-logarithmic-mixing': {palette:'auto',kicker:['RESEARCH RELEASE · 14 OCTOBER 2026','RBMs · NONNEGATIVE INTERACTIONS AND BIASES'],head:['Two layers.','<em>Logarithmic mixing.</em>'],headSize:77,sub:'A uniform sweep bound, even with strong or tiny interactions.',tag:'UNREFEREED CANDIDATE',hero:require('./rbm-mixing-art').thumbnailHero()},
  'kawasaki-analytic-fast-regimes': {palette:'auto',kicker:['RESEARCH RELEASE · 14 OCTOBER 2026','GLOBAL KAWASAKI · ENTROPY CONTRACTION'],head:['Global swaps.','<em>Fast mixing.</em>'],headSize:92,sub:'The same particle count. Two precise fast regimes.',tag:'UNREFEREED CANDIDATE',hero:require('./kawasaki-art').thumbnailHero()},
  'inclusion-link-chernoff-concentration': {palette:'auto',kicker:['RESEARCH RELEASE · 13 OCTOBER 2026','DEPENDENT SAMPLING · CONCENTRATION'],head:['Smaller mean.','<em>Tighter bound.</em>'],headSize:85,sub:'Controlling the upper tail without independent choices.',tag:'UNREFEREED CANDIDATE',hero:require('./inclusion-link-chernoff-art').thumbnailHero()},
  'fkk-majority-partitions': {palette:'auto',kicker:['RESEARCH RELEASE · 13 OCTOBER 2026','GRAPH SPECTRA · WEIGHTED CERTIFICATES'],head:['Beyond','<em>majority counting.</em>'],headSize:70,sub:'A sharp theorem. A broader certificate. The conjecture stays open.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">an exact positive witness</div><div class="hero-title">9 : 5 : 5</div><div class="note">Two missing links.<br>Three positive residuals.</div><div class="eq-foot">H₄ · eight vertices · fourteen edges</div>'},
  'debt-disclosure-bounds': {palette:'auto',kicker:['RESEARCH RELEASE · 13 OCTOBER 2026','PUBLIC DEBT · WHAT THE DATA IDENTIFY'],head:['Same average.','<em>Different risk.</em>'],headSize:87,sub:'Why a repayment summary need not fix the interest bill.',tag:'UNREFEREED METHODS CANDIDATE',hero:require('./debt-disclosure-art').thumbnailHero()},
  'concentratable-entanglement-spectator-counterexample': {palette:'auto', kicker:['RESEARCH RELEASE · 13 OCTOBER 2026','QUANTUM INFORMATION · CONCENTRATABLE ENTANGLEMENT'], head:['Same entanglement.','<em>Smaller count.</em>'],headSize:78,sub:'One mixed spectator exposes a conjectured upper bound.',tag:'UNREFEREED CANDIDATE',hero:require('./ce-spectator-art').thumbnailHero()},
  'wales-20mph-attribution-manuscript': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','WALES 20 MPH · THE MANUSCRIPT'],head:['28% lower.','<em>Caused by 20&nbsp;mph?</em>'],headSize:70,sub:'Same totals, three worlds: the data cannot fix the sign.',tag:'UNREFEREED CANDIDATE',hero:'<div style="font-family:Georgia;text-align:center;color:#f8f1e6"><div style="font-size:40px;opacity:.8">2,402 → 1,725</div><div style="font-size:60px;margin-top:18px;white-space:nowrap"><span style="color:#e79a8a">−50%</span> · 0% · <span style="color:#f2c46f">+100%</span></div><div style="font-size:30px;opacity:.8;margin-top:14px">hypothetical worlds, same data</div></div>'},
  'two-colour-overpartition-congruences': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','TWO-COLOUR OVERPARTITIONS'],head:['Two colours.','<em>Exact remainders.</em>'],headSize:76,sub:'A complete parameter criterion. Four exact certificates.',tag:'UNREFEREED CANDIDATE',hero:'<div style="font-size:96px;font-family:Georgia;text-align:center">0 · 1<br><span style="font-size:30px">the two parameter classes<br>modulo 4</span></div>'},
  'overpartition-congruences-and-towers': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','OVERPARTITIONS · EXACT CONGRUENCES'],head:['When remainders','<em>vanish.</em>'],headSize:86,sub:'Finite certificates. Infinite families. Precise restrictions.',tag:'UNREFEREED CANDIDATE',hero:'<div style="font-size:84px;color:#f1c77b;font-family:Georgia;text-align:center">3 → 7 → 11<br><span style="font-size:34px;color:#f8f1e6">the whole-class pattern<br>modulo 13</span></div>'},
  'cayley-weighted-fixed-points': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','CAYLEY WORDS · COUNTING BY SYMMETRY'],head:['When position','<em>meets value.</em>'],headSize:87,sub:'A short symmetry proof closes a weighted counting conjecture.',tag:'UNREFEREED CANDIDATE',hero:require('./cayley-fixed-art').thumbnailHero()},
  'theta-graphs-c3-e-positive': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','GRAPH COLOURINGS · E-POSITIVITY'],head:['Three paths.','<em>Positive sums.</em>'],headSize:80,sub:'A three-edge route unlocks the next infinite family.',tag:'UNREFEREED CANDIDATE',hero:require('./theta-c3-art').thumbnailHero()},
  'sun-circular-primitive-permutation': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','FINITE FIELDS · HAMILTONIAN CYCLES'],head:['A primitive circle,','<em>except once.</em>'],headSize:78,sub:'An exact obstruction and finite-field certificates complete the classification.',tag:'UNREFEREED CANDIDATE',hero:require('./sun-circular-art').thumbnailHero()},
  'sun-hou-primitive-sum-circle': {palette:'auto',kicker:['RESEARCH RELEASE · 12 OCTOBER 2026','FINITE FIELDS · SUN–HOU CONJECTURE'],head:['A circle of','<em>primitive sums.</em>'],headSize:84,sub:'An exact sieve and 53 explicit cycles close the finite remainder.',tag:'UNREFEREED CANDIDATE',hero:require('./sun-hou-art').thumbnailHero()},
  'primitive-su-primitivity': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 OCTOBER 2026', 'TOPOLOGICAL ORDER · SIMPLE-CURRENT SECTORS'],
    head: ['Two obstructions.', '<em>One primitive series.</em>'],
    headSize: 70,
    sub: 'Rank dominance excludes a two-object vortex factor; an electron-exchanged pair excludes the one-object fixed alternative for every even N ≥ 4.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./primitive-su-art').thumbnailHero()
  },
  'delayed-cascade-recovery': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 OCTOBER 2026', 'NETWORK CASCADES · PLANTED SET RECOVERY'],
    head: ['Below √n.', '<em>Asymptotic recovery.</em>'],
    headSize: 76,
    sub: 'A widest rapid-window estimator recovers a planted dense set from one SI cascade for every fixed exponent 1/3 < α < 1.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./delayed-cascade-art').thumbnailHero()
  },
  'cross-polytope-signaling-dimension-six': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 OCTOBER 2026', 'SIGNALING DIMENSION · CROSS-POLYTOPE'],
    head: ['Twelve vertices.', '<em>Three symbols.</em>'],
    headSize: 76,
    sub: 'Every input–output correlation of the six-dimensional cross-polytope is exactly simulable by a three-symbol classical alphabet with shared randomness.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./cross-polytope-art').thumbnailHero()
  },
  'noninteger-sliced-wasserstein': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 OCTOBER 2026', 'OPTIMAL TRANSPORT · NONINTEGER EXPONENTS'],
    head: ['Projections control', '<em>full transport.</em>'],
    headSize: 75,
    sub: 'For each fixed noninteger p > 1, sliced Wasserstein distance uniformly controls Wₚ on the full critical moment ball.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./sliced-wasserstein-art').thumbnailHero()
  },
  'small-exponent-percolation': {palette:'auto',kicker:['RESEARCH RELEASE · 11 OCTOBER 2026','LONG-RANGE PERCOLATION'],head:['The cost of','<em>stepping back.</em>'],headSize:80,sub:'Why an infinite random cluster needs slightly more than one neighbour per point.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">critical mean degree · exponent s → 0</div><div class="hero-title">1 + (π² / 12)s²</div><div class="note">The first correction.<br>A two-step return to the start.</div><div class="eq-foot">cubic remainder · undirected linear bond law</div>'},
  'steady-stream-power-landscapes': {palette:'auto', kicker:['RESEARCH RELEASE · 6 OCTOBER 2026','COUPLED LANDSCAPE MODEL'], head:['A steady','<em>shape.</em>'], headSize:100, sub:'Elevation and drainage solved together, near the diffusion-dominated state.', tag:'UNREFEREED CANDIDATE', hero:'<div class="eq-label">constant forcing · sufficiently weak erosion</div><div class="hero-title">Elevation<br>⇄<br>Drainage</div><div class="note">A locally unique branch.<br>A controlled iterative construction.</div><div class="eq-foot">specified geometric margin and multiplier class</div>'},
  'compact-cross-compliance-contact': {palette:'auto',kicker:['RESEARCH RELEASE · 5 OCTOBER 2026','ELASTIC CONTACT'],head:['Coupled, but','<em>compact.</em>'],headSize:91,sub:'Matched interfaces permit contact existence without a small-friction bound.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">different materials · equal sums</div><div class="hero-title">2 + 1 = 1 + 2</div><div class="note">Leading coupling cancels.<br>Lower-order coupling can remain.</div><div class="eq-foot">smooth closed interface · incremental problem</div>'},
  'rational-laguerre-mosaics': {palette:'auto',kicker:['RESEARCH RELEASE · 5 OCTOBER 2026','CONVEX MOSAICS'],head:['Beyond the','<em>four barrier.</em>'],headSize:87,sub:'An exact periodic construction breaks a proposed harmonic-degree bound.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">rational weighted mosaic</div><div class="hero-title">468 / 115 &gt; 4</div><div class="note">373 vertices · 432 cells<br>3,276 incidences</div><div class="eq-foot">exact arithmetic · written geometric proof</div>'},
  'centroidal-equilibrium-creation': {palette:'auto',kicker:['RESEARCH RELEASE · 5 OCTOBER 2026','CURVATURE FLOW'],head:['Smoothing creates','<em>balance points.</em>'],headSize:74,sub:'A strictly convex body gains two minimum–saddle pairs under forward curvature flow.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">centroidal equilibria</div><div class="hero-title">22 → 26</div><div class="note">Two antipodal births<br>at positive time</div><div class="eq-foot">sufficiently small parameter · no numerical threshold</div>'},
  'seven-cycle-fourth-power-upper112': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 5 OCTOBER 2026', 'SEVEN-CYCLE · V0.1.0-CANDIDATE'],
    head: ['Four seven-cycles:', '<em>at most 112</em>'],
    headSize: 60,
    sub: 'An exact finite exclusion narrows the interval to 108–112. The precise answer remains open.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">two exhaustive cases</div><div class="hero-title">Maximum neighbouring pairs<br>share a layer<br>or are disjoint.</div><div class="note">Both cases exclude 113 messages.</div><div class="eq-foot">paper · certificates · full replay</div>'
  },
  'quadratic-equilibrium-sharpness': {palette:'auto', kicker:['RESEARCH RELEASE · 4 OCTOBER 2026','CHEMICAL REACTION NETWORKS'], head:['Five reactions.','<em>Four equilibria.</em>'], headSize:78, sub:'The sharp equilibrium bound is attained for every number of species from two upwards.', tag:'UNREFEREED CANDIDATE', hero:require('./quadratic-equilibrium-art').thumbnailHero()},
  'tree-network-separation': {palette:'auto', kicker:['RESEARCH RELEASE · 4 OCTOBER 2026','PHYLOGENETICS · SHARP RANK BOUNDS'], head:['The extra edge','<em>leaves a trace.</em>'], headSize:78, sub:'A rank gap rules out two tree classes on one topology.', tag:'UNREFEREED CANDIDATE', hero:require('./tree-network-art').thumbnailHero()},
  'three-copy-werner-undistillability': {palette:'auto', kicker:['RESEARCH RELEASE · 4 OCTOBER 2026','QUANTUM INFORMATION'], head:['Three copies.','<em>One boundary.</em>'], headSize:88, sub:'An exact certificate for the qutrit Werner threshold.', tag:'UNREFEREED CANDIDATE', hero:require('./werner-art').thumbnailHero()},
  'wilhelm-heinrich-large-gain': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 3 OCTOBER 2026', 'DYNAMICAL SYSTEMS'],
    head: ['One rhythm.', '<em>At large gain.</em>'], headSize: 83,
    sub: 'Geometry proves uniqueness in an explicit region.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./wilhelm-art').thumbnailHero()
  },
  'ctln-six-is-minimal': {
    palette: 'auto', kicker: ['RESEARCH RELEASE · 1 OCTOBER 2026', 'COMBINATORIAL NEURAL NETWORKS'],
    head: ['Six is', '<em>minimal.</em>'], headSize: 96,
    sub: 'The exact threshold where stable activity can escape the clique rule.',
    tag: 'UNREFEREED CANDIDATE', hero: require('./ctln-art').thumbnailHero()
  },
  'multiplane-lensing-sparse-bound': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 OCTOBER 2026', 'MULTIPLANE GRAVITATIONAL LENSING'],
    head: ['Through', '<em>several lenses</em>'],
    headSize: 78,
    sub: 'Keeping adjacent-plane structure tightens the image-count ceiling.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./multiplane-lensing-art').thumbnailHero()
  },
  'permanent-on-top-fixed-rank-rates': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 NOVEMBER 2026', 'PERMANENTS · BOSON BUNCHING'],
    head: ['Permanent-on-top', '<em>fails exponentially.</em>'],
    headSize: 68,
    sub: 'At fixed rank the failure has an exact base: e/2 at complex rank two, rising to e^γ.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./permanent-on-top-rates-art').thumbnailHero()
  },
  'gaussian-rkhs-arbitrary-noise-mixtures': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 NOVEMBER 2026', 'GAUSSIAN KERNEL SPACES · RANDOM DYNAMICS'],
    head: ['Probit can pass.', '<em>Logistic never can.</em>'],
    headSize: 72,
    sub: 'No noise rescues nonlinear drift, but gated Gaussian mixtures can keep the space, exactly.',
    tag: 'UNREFEREED CANDIDATE',
    hero: require('./gaussian-mixture-gates-art').thumbnailHero()
  },
  'central-configuration-kernel-rigidity': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 1 OCTOBER 2026', 'SEVEN BODIES · LOCAL EXCLUSION'],
    head: ['Two boxes.', '<em>Ruled out.</em>'],
    headSize: 85,
    sub: 'Exact certificates exclude complete central-configuration kernels in two small regions.',
    tag: 'LOCAL RESULT · UNREFEREED CANDIDATE',
    hero: require('./central-kernel-art').thumbnailHero()
  },
  'szollosi-mub-exclusion': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 30 SEPTEMBER 2026', 'QUANTUM BASES · DIMENSION SIX'],
    head: ['A fourth basis?', '<em>One route closes.</em>'],
    headSize: 67,
    sub: 'The whole Szöllősi family, including its boundary. The general problem remains open.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">the specified two-parameter family</div><div class="eq">2 + 2 <span class="hl">✕</span></div><div class="note">Standard + Hadamard basis<br><b>cannot gain two more</b><br>mutually unbiased bases.</div><div class="eq-foot">closed domain · interval and graph checks</div>'
  },
  'flat-schmidt-chains': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 28 SEPTEMBER 2026', 'QUANTUM CHAINS · SPECTRAL GAPS'],
    head: ['Small chains agree.', '<em>Long chains differ.</em>'],
    headSize: 68,
    sub: 'The same local spectra can conceal a vanishing energy gap.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">one exact family</div><div style="font-size:64px;margin:32px 0">GAPPED<br><span class="hl">→</span><br>GAPLESS</div><div class="note">Same two- and three-site spectra.<br>Same ground-state counts.</div><div class="eq-foot">flat Schmidt rank two · open chains</div>'
  },
  'field-uniform-spin-chains': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 28 SEPTEMBER 2026', 'SPIN CHAINS · FIELD-UNIFORM OBSTRUCTION'],
    head: ['Change every field.', '<em>The obstruction stays.</em>'],
    headSize: 66,
    sub: 'An exact limit on restoring local conservation laws.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">spin-1 interaction plane</div><svg viewBox="0 0 440 245" style="width:100%;height:245px"><circle cx="220" cy="120" r="108" fill="none" stroke="#ccb0da" stroke-width="2"/><path d="M220 12 V228 M144 44 L296 196 M144 196 L296 44" stroke="#f7ce48" stroke-width="5"/><circle cx="220" cy="120" r="7" fill="#301c45" stroke="white" stroke-width="2"/></svg><div class="note"><b>Three exceptional lines.</b><br>Elsewhere: no allowed higher-range<br>charge for any on-site fields.</div><div class="eq-foot">periodic N ≥ 6 · ranges 3 to ⌊N/2⌋</div>'
  },
  'free-parafermion-converse': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 28 SEPTEMBER 2026', 'PARAFERMIONS · EXACT GRAPH CRITERION'],
    head: ['One spectrum.', '<em>One shared pattern.</em>'],
    headSize: 68,
    sub: 'When separate simple sectors do not make a free whole spectrum.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div style="font-size:30px;letter-spacing:.04em">THE ALL-ORDER CONVERSE</div><div style="font-size:100px;margin:34px 0">N ≥ 3</div><div style="font-size:35px;line-height:1.5">No induced fork.<br>No directed cycle.</div><div style="font-size:23px;margin-top:32px">Independent couplings<br>Canonical full spectrum</div>'
  },
  'perron-minima': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 28 SEPTEMBER 2026', 'SPECTRAL OPTIMISATION · STRUCTURAL LIMITS'],
    head: ['No traps.', '<em>Until one change.</em>'],
    headSize: 72,
    sub: 'Factorised interactions make local minima global. A small departure can break the guarantee.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">four-member example · one pair +1%</div><div class="eq">24 <span class="hl">→</span> 16 + 8</div><div class="note"><b>strict local minima</b><br>Sixteen lie above the other eight.<br>They cannot be global minima.</div><div class="eq-foot">exact polynomials · checked intervals</div>'
  },
  'ptolemaic-split-stability': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 27 SEPTEMBER 2026', 'METRIC GEOMETRY · SHARP LOCAL RATES'],
    head: ['Leaving', '<em>equality.</em>'],
    headSize: 90,
    sub: 'How fast does a gap open? Exact rates—and a four-point exception.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">seven-point split · first-order gap / h</div><div class="eq eq-sm">2p/21 <span class="hl">⟷</span> 16p/7</div><div class="note">Both rates attained.<br><b>p = log₂(16/9)</b><br>Mean cross-distance fixed at 1.</div><div class="eq-foot">four-point star: quadratic, not linear</div>'
  },
  'free-fermion-frustration-graphs': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 27 SEPTEMBER 2026', 'QUANTUM SPINS · EXACT SPECTRA'],
    head: ['When spins', '<em>look free</em>'],
    headSize: 78,
    sub: 'A graph criterion—and why free blocks are not the whole story.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: require('./free-fermion-art').thumbnailHero()
  },
  'decision-geometry': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 SEPTEMBER 2026', 'EVOLUTION · SEQUENTIAL INFERENCE'],
    head: ['What can the', '<em>data certify?</em>'],
    headSize: 73,
    sub: 'A complete answer can be impossible while a useful answer survives.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: require('./decision-geometry-art').thumbnailHero()
  },
  'fano-plane-spectrum': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 19 SEPTEMBER 2026', 'FANO PLANE · TENSOR SPECTRUM'],
    head: ['Seven points.', '<em>Nineteen roots.</em>'],
    headSize: 72,
    sub: 'An exact spectral computation with a hidden curve of eigenvectors.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">homogeneous adjacency spectrum</div><div class="eq">7 → 448 → 19</div><div class="note"><b>points · polynomial degree · distinct roots</b><br>One eigenvector family is a smooth<br>degree-eight, genus-three curve.</div><div class="eq-foot">exact computation · producer replay</div>'
  },
  'quartic-inverse-coefficients': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 12 SEPTEMBER 2026', 'QUARTIC INVERSION · ROOT GEOMETRY'],
    head: ['Roots that', '<em>never meet.</em>'],
    headSize: 76,
    sub: 'Strict boundary interlacing. The affine count uses external rigidity.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">adjacent boundary factors</div><div class="eq eq-sm">● ○ ● ○ ● ○</div><div class="note"><b>strictly alternating</b><br>even-indexed root first</div><div class="eq-foot">written proof · finite checks separate</div>'
  },
  'sharp-bilagrangian-smoothness': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 12 SEPTEMBER 2026', 'TWO ALTERNATING FORMS · SMOOTHNESS'],
    head: ['When is the space', '<em>smooth?</em>'],
    headSize: 72,
    sub: 'A sharp criterion for the reduced bi-Lagrangian Grassmannian.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">every Jordan pencil block</div><div class="eq">dim = 2</div><div class="note"><b>exactly the smooth case</b><br>Kronecker blocks unrestricted</div><div class="eq-foot">written proof · finite checks separate</div>'
  },
  'biased-transposition-profile-counterexample': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 SEPTEMBER 2026', 'RANDOM SHUFFLES · A PROFILE COUNTEREXAMPLE'],
    head: ['A shuffle profile', '<em>fails the test.</em>'],
    headSize: 66,
    sub: 'Two slow fixed labels reveal a strict gap in the proposed transition formula.',
    tag: 'UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">one observable event</div><div class="eq eq-sm">0.7106…</div><div class="note"><b>&gt; 0.6816…</b><br>lower bound exceeds<br>the conjectured profile</div><div class="eq-foot">exact inequality · written proof</div>'
  },
  'moment-ideals-unbounded-generator-degrees': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 9 SEPTEMBER 2026', 'MOMENT VARIETIES · GRAPH FACES'],
    head: ['No uniform', '<em>degree bound.</em>'],
    headSize: 72,
    sub: 'A constructive proof candidate for the full moment model. Both n and d vary.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">two cycle matchings</div><div class="eq">P − Q</div><div class="note"><b>degree r is necessary</b><br>every r ≥ 3<br>no off-face shortcut</div><div class="eq-foot">written proof · exact finite checks</div>'
  },
  'symmetric-determinantal-hilbert-threshold': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 8 SEPTEMBER 2026', 'ORTHOGONAL GROUPS · TENSOR MULTIPLICITIES'],
    head: ['Algebraicity', '<em>stops at three.</em>'],
    headSize: 66,
    sub: 'A uniform classification candidate for every fixed, nonzero genuine orthogonal representation.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">orthogonal dimension</div><div class="eq">m ≤ 3</div><div class="note"><b>algebraic exactly here</b><br>D-finite in every dimension</div><div class="eq-foot">written proof · finite diagnostics separate</div>'
  },
  'six-dimensional-zonoid-counterexample': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 8 SEPTEMBER 2026', 'CONVEX GEOMETRY · EXACT COUNTEREXAMPLE'],
    head: ['The cross-polytope.', '<em>Not the maximum.</em>'],
    headSize: 64,
    sub: 'A fourteen-vertex body in six dimensions exceeds the proposed zonoid-approximation benchmark.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">exact dilation factor</div><div class="eq eq-sm">122/65 &gt; 15/8</div><div class="note"><b>strict gap: 1/520</b><br>rational lower witness<br>53-generator matching enclosure</div><div class="eq-foot">no least-dimension or priority claim</div>'
  },
  'stable-power-concavity-gaussian-boundary': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 8 SEPTEMBER 2026', 'PROBABILITY · STABLE DENSITIES'],
    head: ['Almost Gaussian.', '<em>Globally different.</em>'],
    headSize: 65,
    sub: 'A sharp power-concavity proof candidate. Local convergence does not control the distant tails.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">optimal density exponent</div><div class="eq eq-sm">−⅙ log(1/ε)</div><div class="note"><b>as α = 2 − ε approaches 2</b><br>Gaussian endpoint: zero</div><div class="eq-foot">written proof · separate finite certificate</div>'
  },
  'essential-hurwitz-trace-formula': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 7 SEPTEMBER 2026', 'ALGEBRAIC GEOMETRY · EXACT FORMULA'],
    head: ['A large polynomial.', '<em>A small trace matrix.</em>'],
    headSize: 62,
    sub: 'A compact Hurwitz-form proof candidate. Global denominator cancellation, not an expanded coefficient list.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">essential Hurwitz form</div><div class="eq eq-sm">H = D⁴ det T</div><div class="note"><b>10 × 10 trace matrix</b><br>degree 30 in Pluecker coordinates</div><div class="eq-foot">written proof · exact finite controls</div>'
  },
  'hilbert-eight-points-reducedness': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 7 SEPTEMBER 2026', 'HILBERT SCHEMES · CHARACTERISTIC ZERO'],
    head: ['Eight points.', '<em>No hidden nilpotents?</em>'],
    headSize: 58,
    sub: 'A computer-assisted reducedness proof candidate. Reduced does not mean smooth or irreducible.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">eight points in affine four-space</div><div class="eq eq-sm">Hilb⁸(A⁴)</div><div class="note"><b>two local models</b><br>B15 · B16<br>an all-degree proof argument</div><div class="eq-foot">finite checks are not the whole proof</div>'
  },
  'dyck-transpositions-n-log-n': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 6 SEPTEMBER 2026', 'DYCK PATHS · ORIGINAL REJECTION WALK'],
    head: ['A constrained shuffle.', '<em>n log n mixing.</em>'],
    headSize: 66,
    sub: 'A two-cut entropy proof candidate. Rejected proposals count; no sharp upper constant or cutoff claim.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">paths of length 2n</div><div class="eq eq-sm">Θ(n log n)</div><div class="note"><b>original proposal clock</b><br>two cuts · entropy<br>analytic all-size argument</div><div class="eq-foot">finite checks are not the proof</div>'
  },
  'rbm43-eight-point-obstruction': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 6 SEPTEMBER 2026', 'RESTRICTED BOLTZMANN MACHINES'],
    head: ['Three hidden units.', '<em>Not universal.</em>'],
    headSize: 66,
    sub: 'An eight-point obstruction, valid across the full real model closure. Not a practical training-loss estimate.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">classical binary model</div><div class="eq eq-sm">RBM(4,3)</div><div class="note"><b>4 visible · 3 hidden</b><br>8-point obstruction<br>42 integer identities</div><div class="eq-foot">four-hidden sufficiency remains open here</div>'
  },
  'potts-censoring-counterexample': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 6 SEPTEMBER 2026', 'FERROMAGNETIC POTTS · V0.1.0-CANDIDATE'],
    head: ['Skip one update.', '<em>End closer.</em>'],
    headSize: 73,
    sub: 'An exact three-colour counterexample at a fixed horizon. Not a mixing-time or practical speed-up claim.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: '<div class="eq-label">one predetermined deletion</div><div class="eq eq-sm">5 vertices</div><div class="note"><b>9 opportunities</b><br>3 colours · activity 30<br>strictly positive exact gap</div><div class="eq-foot">full equilibrium · finite horizon</div>'
  },
  'linear-nonbacktracking-jordan-growth': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 5 SEPTEMBER 2026', 'NON-BACKTRACKING GRAPHS · PART (1)'],
    head: ['Jordan blocks.', '<em>Linear growth.</em>'],
    headSize: 72,
    sub: 'A constructive proof candidate for counting matrices, even under one fixed maximum-degree bound.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `<div class="eq-label">extremal block size on n vertices</div>
      <div class="eq">f(n) = <span class="hl">Θ(n)</span></div>
      <div class="note">simple · connected · leafless<br>maximum degree ≤ 393217 is possible</div>
      <div class="eq-foot">written proof · exact finite controls</div>`
  },
  'sharp-quartic-hadamard-powers': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 5 SEPTEMBER 2026', 'REAL-ROOTED QUARTICS · V0.1.0-CANDIDATE'],
    head: ['Power the coefficients.', '<em>Where do roots stay real?</em>'],
    headSize: 58,
    sub: 'An isolated exponent at one, a failure gap, then a sharp universal threshold for every quartic with positive coefficients.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `<div class="eq-label">the sharp universal exponent set</div>
      <div class="eq eq-sm">{1} ∪ [<span class="hl">p*</span>, ∞)</div>
      <div class="note"><b>p* ≈ 1.147720381</b><br>ordinary coefficient powers<br>strict real roots above p*</div>
      <div class="eq-foot">written proof · scoped algebra checks</div>`
  },
  'ptolemaic-negative-type': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 26 SEPTEMBER 2026', 'PTOLEMAIC METRICS · V1.0'],
    head: ['Seven points.', '<em>One sharp limit.</em>'],
    headSize: 76,
    sub: 'A distance diagram shows why the seven-point negative-type threshold cannot be raised.',
    tag: 'ANONYMOUS · UNREFEREED CANDIDATE',
    hero: require('./ptolemaic-art').thumbnailHero()
  },
  'rbm31-exact-kl-radius': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 5 SEPTEMBER 2026', 'THREE-BIT MIXTURES · V0.1.0-CANDIDATE'],
    head: ['Three bits.', '<em>An exact limit.</em>'],
    headSize: 74,
    sub: 'Two independent patterns cannot capture every distribution. An exact certificate identifies the worst cases: even and odd parity.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `<div class="eq-label">exact radius · natural-log units</div><div class="eq eq-sm">−¾ ln(2√3 − 3)</div><div class="note"><b>≈ 0.831 bits</b><br>16,600 exact cover pieces<br>only two maximizing targets</div><div class="eq-foot">three bits · two product components</div>`
  },
  'fixed-d-toeplitz-obstruction': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 4 SEPTEMBER 2026', 'FI-d MODULES · V0.1.0-CANDIDATE'],
    head: ['Degree one.', '<em>Relations unbounded.</em>'],
    headSize: 61,
    sub: 'Two colors and a Toeplitz family prove that fixed-d finite-degree-presented FI-d modules are not an abelian category in characteristic zero.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">the rth polynomial block</div>
      <div class="eq eq-sm">A<sub>r</sub> · v<sub>r</sub> = <span class="hl">0</span></div>
      <div class="note"><b>one minimal syzygy</b><br>internal degree r + 1<br>Tor<sub>1</sub> unbounded</div>
      <div class="eq-foot">fixed d ≥ 2 · characteristic zero</div>`
  },
  'sharp-four-factor-cohen-macaulay-obstruction': {
    palette: 'pine',
    kicker: ['RESEARCH RELEASE · 4 SEPTEMBER 2026', 'SCHUBERT DEGENERATIONS · V0.1.0-CANDIDATE'],
    head: ['Connected.', '<em>Still not deformable.</em>'],
    headSize: 62,
    sub: 'A four-vertex path gives the first coordinate Schubert surface union that is Cohen–Macaulay but has no integral deformation.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">the sharp active graph</div>
      <div class="eq eq-sm">1 — 2 — 3 — 4</div>
      <div class="note"><b>connected ⇒ Cohen–Macaulay</b><br>not complete multipartite<br><b>no integral deformation</b></div>
      <div class="eq-foot">4 factors · 3 components · both minimal</div>`
  },
  'fisk-toeplitz-deletion-interlacing-through-five': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 1 SEPTEMBER 2026', 'REAL-ROOTED POLYNOMIALS · V0.3.0-CANDIDATE'],
    head: ['Five variables.', '<em>Roots interlace.</em>'],
    headSize: 68,
    sub: 'Exact positive Bezout certificates prove arbitrary-deletion interlacing through five positive entries; the all-degree Fisk conjecture remains open.',
    tag: 'ANONYMOUS · UNREFEREED FINITE THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">for every positive alphabet · n ≤ 5</div>
      <div class="eq eq-sm">F<sub>ρ∖i</sub> <span class="hl">≺</span> F<sub>ρ</sub></div>
      <div class="note"><b>61,192 exact positive terms.</b><br>five leading Bezout minors<br>degree six partial · all degrees open</div>
      <div class="eq-foot">producer replay passed · external validation open</div>`
  },
  'degree-independent-rhombus-criterion': {
    palette: 'pine',
    kicker: ['RESEARCH RELEASE · 31 AUGUST 2026', 'STABLE POLYNOMIALS · V0.2.0-CANDIDATE'],
    head: ['Three variables.', '<em>One fixed factor.</em>'],
    headSize: 66,
    sub: 'A factor-3 ternary rhombus criterion is degree-independent; higher-dimensional extensions split into failures, a Fano boundary and open cases.',
    tag: 'ANONYMOUS · UNREFEREED PARTIAL THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">positive ternary homogeneous polynomials</div>
      <div class="eq eq-sm">Q ≥ <span class="hl">3</span> ⇒ real-stable</div>
      <div class="note"><b>Every degree d.</b><br>Coordinate faces: no finite factor<br>Normalized m=4,5,6: open · m≥7: Fano boundary</div>
      <div class="eq-foot">producer replay passed · external validation open</div>`
  },
  'factorial-spikes-fi-noetherianity': {
    palette: 'pine',
    kicker: ['RESEARCH RELEASE · 31 AUGUST 2026', 'FI-ALGEBRAS · V0.1.0-CANDIDATE'],
    head: ['Finite components.', '<em>Infinite FI-chain.</em>'],
    headSize: 65,
    sub: 'Factorial spikes make every fixed component affine and Noetherian while a genuinely new generator orbit appears at every width.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">componentwise versus FI-Noetherianity</div>
      <div class="eq eq-sm">A(S) <span class="hl">Noetherian</span><br>J₂ ⊊ J₃ ⊊ J₄ ⊊ ···</div>
      <div class="note"><b>g<sub>r</sub> = x₁···x<sub>r−1</sub>x<sub>r</sub><sup>r!</sup></b><br>every field · exact monomial proof<br>A is not FI-finitely generated</div>
      <div class="eq-foot">four hostile controls · scope boundaries explicit</div>`
  },
  'unbounded-bns-component-orbits': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 31 AUGUST 2026', 'BNS INVARIANTS · V0.2.0-CANDIDATE'],
    head: ['BNS chambers.', '<em>Orbit count grows.</em>'],
    headSize: 67,
    sub: 'Weighted-chord free-by-cyclic groups give an exact BNS component count and a deliberately non-exact growing outer-orbit lower bound.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">for every integer m ≥ 2</div>
      <div class="eq eq-sm"><span class="hl">2m+2</span> BNS components</div>
      <div class="note"><b>At least m+1 Out(G<sub>m</sub>)-orbits.</b><br>b<sub>1</sub>(G<sub>m</sub>) = m+2<br>exact orbit count not determined</div>
      <div class="eq-foot">Cashen–Levitt criterion · eight negative controls</div>`
  },
  'pure-tensor-analytic-rank-counterexample': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 30 AUGUST 2026', 'ANALYTIC RANK · V0.2.0-CANDIDATE'],
    head: ['Pure tensor.', '<em>Scalar bound fails.</em>'],
    headSize: 67,
    sub: 'One active diagonal coordinate stays one under every power, while the literal unnormalised identity-rank comparator decays to zero.',
    tag: 'ANONYMOUS · UNREFEREED CONDITIONAL COUNTEREXAMPLE',
    hero: `
      <div class="eq-label">literal analytic-rank comparator</div>
      <div class="eq eq-sm">arank(A<sup>m</sup>) = <span class="hl">a</span><br>(2ac)<sup>m</sup> → <span class="hl">0</span></div>
      <div class="note"><b>Exact hinge:</b> 16/9 &lt; 2<br><b>Powered identity:</b> ratio = (k/n)<sup>m</sup><br>partition rank unresolved</div>
      <div class="eq-foot">literal branch refuted · normalized branch open</div>`
  },
  'four-element-rowmotion-periodicity': {
    palette: 'aubergine',
    kicker: ['RESEARCH RELEASE · 30 AUGUST 2026', 'ROWMOTION · V0.1.0-CANDIDATE'],
    head: ['Four elements.', '<em>Infinite order.</em>'],
    headSize: 70,
    sub: 'Two exact fixed-point derivative obstructions prove nonperiodicity—and exhaustive replay shows that no smaller finite poset can do it.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">birational + piecewise-linear rowmotion</div>
      <div class="eq"><span class="hl">|P| = 4</span></div>
      <div class="note"><b>Field obstruction:</b> 8 nonreal embeddings<br><b>Jordan obstruction:</b> J₂(−1)<br>all posets through size 3 classified</div>
      <div class="eq-foot">minimality proved · shape itself is prior art</div>`
  },
  'four-point-inductive-cubical-excision': {
    palette: 'aubergine',
    kicker: ['RESEARCH RELEASE · 30 AUGUST 2026', 'CUBICAL HOMOLOGY · V0.2.0-CANDIDATE'],
    head: ['Four points.', '<em>Excision fails.</em>'],
    headSize: 70,
    sub: 'An exact interior cover sends a nonzero integral relative one-cycle to zero—for the directed interval with the inductive box product.',
    tag: 'ANONYMOUS · UNREFEREED COUNTEREXAMPLE CANDIDATE',
    hero: `
      <div class="eq-label">inclusion-induced relative-homology map</div>
      <div class="eq"><span class="hl">ℤ → 0</span></div>
      <div class="note"><b>Source:</b> two edge difference<br><b>Target:</b> filled by the identity square<br>15 tests · six semantic mutations</div>
      <div class="eq-foot">integral normalized (J+, boxdot)-cubical theory only</div>`
  },
  'negative-square-energy-five-vertex-valley': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 30 AUGUST 2026', 'SPECTRAL GRAPH THEORY · V0.2.0-CANDIDATE'],
    head: ['Down. Then up.', '<em>Five vertices.</em>'],
    headSize: 70,
    sub: 'An exact smallest strict valley refutes universal prescribed-order peak-unimodality—while a favourable order for the same tree preserves the existential question.',
    tag: 'ANONYMOUS · UNREFEREED COUNTEREXAMPLE CANDIDATE',
    hero: `
      <div class="eq-label">negative square energy</div>
      <div class="eq"><span class="hl">5 ↓ &lt; 3697/784 ↑ 5</span></div>
      <div class="note"><b>Five vertices are necessary.</b><br>840 labelled valleys · 9 orbits<br>one favourable full order also certified</div>
      <div class="eq-foot">universal order claim refuted · existential forms open</div>`
  },
  'odd-order-one-third-popular-differences': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 29 AUGUST 2026', 'ADDITIVE COMBINATORICS · V0.1.0-CANDIDATE'],
    head: ['One third.', '<em>Counterexample.</em>'],
    headSize: 72,
    sub: 'An eight-point set in Z/21Z refutes the AIM implication; a three-layer family obstructs every fixed threshold below 2/5.',
    tag: 'ANONYMOUS · UNREFEREED COUNTEREXAMPLE CANDIDATE',
    hero: `
      <div class="eq-label">exact finite witness</div>
      <div class="eq eq-sm">|A| = <span class="hl">8</span> · min r<sub>A</sub> = <span class="hl">3</span></div>
      <div class="note"><b>3 &gt; 8/3</b><br>|A−A| = 15<br>not ≤3 cosets of one subgroup</div>
      <div class="eq-foot">below 2/5 obstructed · endpoint still open</div>`
  },
  'o01d0-polar-fibre-structural-reductions': {
    palette: 'aubergine',
    kicker: ['RESEARCH RELEASE · 28 AUGUST 2026', 'POLAR FIBRES × HERMITE SECTIONS · V0.1.0-CANDIDATE'],
    head: ['Reduced.', '<em>Not closed.</em>'],
    headSize: 76,
    sub: 'Exact identities and four failed architectures sharpen O-01d0 to a four-gate proof-or-falsification handoff.',
    tag: 'O-01d0 OPEN · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">lower arithmetic interface</div>
      <div class="eq eq-sm">gcd(J<sub>A</sub>, J<sub>A+5</sub>, J<sub>A+10</sub>) = <span class="hl">1?</span></div>
      <div class="note"><b>Squarefree is proved.</b><br>Coprimality remains open.<br>Four exact shortcuts fail.</div>
      <div class="eq-foot">pair content · one good prime · multipliers · chart cover</div>`
  },
  'txgraffiti-order48-successor': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 24 AUGUST 2026', 'GRAPH THEORY · V0.1.0-CANDIDATE'],
    head: ['A smaller', '<em>counterexample.</em>'],
    headSize: 72,
    sub: 'One exact 48-vertex cubic graph lowers the candidate-order upper bound, with a regenerated proof tree and explicit non-claims.',
    tag: 'CERTIFICATE-BACKED · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">candidate-order upper bound</div>
      <div class="eq"><span class="hl">50 → 48</span></div>
      <div class="note"><b>μ⋆ = 15 &lt; 16 = i</b><br>437,188-node exclusion tree</div>
      <div class="eq-foot">global minimality and uniqueness remain open</div>`
  },
  'exact-low-length-recht-re-inequalities': {
    palette: 'cobalt',
    kicker: ['CORRECTED RESEARCH RELEASE · 21 AUGUST 2026', 'RANDOM RESHUFFLING · V1.1.1-CANDIDATE'],
    head: ['One sampler.', '<em>Different answers.</em>'],
    headSize: 70,
    sub: 'Exact matrix inequalities meet a metric-aware theory of mean iterates, quadratic risk, fresh reshuffling and single shuffle.',
    tag: 'TWO-PAPER EXACT CANDIDATE · UNREFEREED',
    hero: `
      <div class="eq-label">same rational endpoint · opposite rankings</div>
      <div class="eq eq-sm">mean proxy: <span class="hl">RR worse</span><br>Gram risk: <span class="hl">RR better</span></div>
      <div class="note"><b>All fresh epochs certified.</b><br>Single shuffle wins after epoch one at the endpoint.</div>
      <div class="eq-foot">metric · protocol · stepsize · horizon</div>`
  },
  'cyclicity-support-fusion-atlas': {
    palette: 'lagoon',
    kicker: ['COMBINED RESEARCH SUCCESSOR · 21 AUGUST 2026', 'PERIODS AND MOMENTS · V0.7.0-CANDIDATE'],
    head: ['One phase.', '<em>Every amplitude.</em>'],
    headSize: 68,
    sub: 'Inverse support controls polynomial amplitudes and zero-cycles; low-rank factors classify endpoint moments; local inverse channels govern Laurent residues.',
    tag: 'UNREFEREED THEOREM CANDIDATE · NAMED IMPORTS',
    hero: `
      <div class="eq-label">primitive-amplitude support</div>
      <div class="eq eq-sm">q(P,A dx) = <span class="hl">|Σ(P;G)|</span></div>
      <div class="note"><b>rank zero ⇔ G ∈ C[P]</b><br>endpoint atlas for q(P) ≤ 3<br>exact Laurent local channel</div>
      <div class="eq-foot">specified-input criterion · no finite all-Laurent atlas</div>`
  },
  'amplitude-modules-fused-support-bautin-bound': {
    palette: 'lagoon',
    kicker: ['RESEARCH RELEASE · 28 AUGUST 2026', 'POLYNOMIAL PHASES · V0.1.0-CANDIDATE'],
    head: ['Modules fuse.', 'The cutoff is <em>d−1.</em>'],
    headSize: 66,
    sub: 'Two all-amplitude classifications and one ordinary coefficient-Bautin theorem candidate turn inverse support into explicit modules and a finite stopping rule.',
    tag: 'ANONYMOUS · UNREFEREED THEOREM CANDIDATE',
    hero: `
      <div class="eq-label">three scoped candidate results</div>
      <div class="eq eq-sm">Dickson: <span class="hl">q = 2N + ε</span></div>
      <div class="note"><b>Ritt collision:</b> every rank 0,…,11<br><b>Coefficient ideal:</b> generated by M₁,…,M<sub>d−1</sub></div>
      <div class="eq-foot">producer replay passed · independent validation open</div>`
  },
  'finite-sample-affine-diversification': {
    palette: 'lagoon',
    kicker: ['RESEARCH RELEASE · 21 AUGUST 2026', 'PHYLOGENETICS · V0.3.0-CANDIDATE-R2'],
    head: ['Signal uncertainty.', 'Decision <em>honesty.</em>'],
    headSize: 66,
    sub: 'An exact fixed-stem confidence set is propagated through an affine identified set to three-valued decisions, with the failed CRABS utility gate preserved.',
    tag: 'UNREFEREED CANDIDATE · CONDITIONAL MODEL',
    hero: `
      <div class="eq-label">frozen CRABS utility gate</div>
      <div class="eq eq-sm"><span class="hl">532 / 3,840</span> = 13.854%</div>
      <div class="note"><b>H4 FAILED below 20%.</b><br>240/240 returned primary clouds missed an endpoint; 60 more were structural censors.</div>
      <div class="eq-foot">endpoint incompleteness ≠ broad decision utility</div>`
  },
  'wales-20mph-casualty-attribution': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 AUGUST 2026', 'POLICY IDENTIFICATION · V1.0.0'],
    head: ['A 28% fall.', '<em>Still not a causal effect.</em>'],
    headSize: 62,
    sub: 'The published aggregate is reproducible. The effect on roads that actually changed is not identified — not even in sign.',
    tag: 'CONSTRUCTIVE COUNTEREXAMPLE · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">same observed aggregate</div>
      <div class="eq eq-sm">2,402 → <span class="hl">1,725</span></div>
      <div class="note">Compatible affected-road effects:<br><b>−50% · 0% · +100%</b></div>
      <div class="eq-foot">hypothetical worlds · not estimates or bounds</div>`
  },
  'sfs-identifiability-audit': {
    palette: 'auto',
    kicker: ['CORRECTED RESEARCH RELEASE · 20 AUGUST 2026', 'POPULATION GENETICS · V0.3.3'],
    head: ['The same spectrum.', '<em>Opposite histories.</em>'],
    headSize: 68,
    sub: 'Two positive histories have the same exact finite expected SFS — but opposite values for one sharp calendar-window target.',
    tag: 'EXACT COLLISION · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">same exact expected SFS</div>
      <div class="eq eq-sm"><span class="hl">0.441</span> &lt; 1 &lt; <span class="hl">1.794</span></div>
      <div class="note"><b>One calendar target says depression; the other says expansion.</b> The observation cannot choose.</div>
      <div class="eq-foot">target-specific theorem · no human-bottleneck verdict</div>`
  },
  'certified-commitment-horizons': {
    palette: 'auto',
    kicker: ['REVISED RESEARCH RELEASE · 24 AUGUST 2026', 'DYNAMIC LOT SIZING · V3.0.0-CANDIDATE'],
    head: ['When does a plan', '<em>have to change?</em>'],
    headSize: 64,
    sub: 'Exact-rational commitment horizons, a repaired classical-model bridge and local optimal-face witnesses for forecast revisions.',
    tag: 'EXACT CERTIFICATES · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">safe lower certificate · exact boundary</div>
      <div class="eq eq-sm">ρ<sub>frozen</sub> = <span class="hl">3/2</span><br>ρ<sub>strong</sub> = <span class="hl">2</span></div>
      <div class="note"><b>At the nearest finite loss:</b><br>two optimal paths differ on one divergence–remergence interval.</div>
      <div class="eq-foot">classical bridge · exact code · witnesses · replay</div>`
  },

  'certified-two-item-jrp': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 8 AUGUST 2026', 'JOINT REPLENISHMENT · V1.2.0'],
    head: ['Two items.', 'One exact <em>gap.</em>'],
    headSize: 72,
    sub: 'Shared ordering costs make periodic schedules interact arithmetically. Exact certificates determine the sharp two-item independent-cap relaxation gap.',
    tag: 'EXACT CERTIFICATES · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">two independent frequency caps</div>
      <div class="eq eq-sm">Γ<sub>(2,□)</sub> = <span class="hl">γ</span><br>γ ≈ <span class="hl">1.11188959394</span></div>
      <div class="note">The exact feasible policy can cost up to <b>11.19% more</b> than the relaxation benchmark in the sharp two-item case. The unrestricted multi-item gap remains open.</div>
      <div class="eq-foot">finite exact enumeration · 212-cell rational cover · replay receipt</div>`
  },

  'certified-three-item-jrp-gap': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 22 AUGUST 2026', 'JOINT REPLENISHMENT · V0.3.1'],
    head: ['Three items.', 'A larger exact <em>gap.</em>'],
    headSize: 66,
    sub: 'A finite exact oracle separates the three-item lower bound from the two-item endpoint—and hands logistics teams a gated stress test, not a savings claim.',
    tag: 'EXACT CERTIFICATES · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">primitive calendar (3, 3, 2)</div>
      <div class="eq eq-sm">Γ<sub>(3,□)</sub> ≥ <span class="hl">1.1487291465</span></div>
      <div class="note"><b>49,981 primitive triples</b> plus every boundary regime and a strict tail certificate. The 14.8729% model gap is not an operational saving.</div>
      <div class="eq-foot">paper · exact archive · verifier · logistics field gates</div>`
  },

  'erdos-848-all-n': {
    palette: 'auto',
    kicker: ['PRESS RELEASE · 28 JULY 2026', 'ERDŐS PROBLEM 848 · V0.1'],
    head: ['An exact answer', 'for <em>every N</em>'],
    sub: 'The Erdős–Sárközy extremal problem, determined by certificate from the smallest cases all the way out to the asymptotic range.',
    tag: 'CERTIFICATE-BACKED · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">for every positive integer N</div>
      <div class="eq">f(N) = <span class="hl">⌊(N+18)/25⌋</span></div>
      <div class="bars">
        <div class="bar"><span style="width:22%"></span><b>1 → 10<sup>8</sup></b><i>colouring certificates</i></div>
        <div class="bar"><span style="width:41%"></span><b>10<sup>8</sup> → 10<sup>9</sup></b><i>structural decomposition</i></div>
        <div class="bar"><span style="width:60%"></span><b>10<sup>9</sup> → 10<sup>12</sup></b><i>short-shift envelopes</i></div>
        <div class="bar"><span style="width:79%"></span><b>10<sup>12</sup> → 2.64·10<sup>17</sup></b><i>rank envelopes</i></div>
        <div class="bar"><span style="width:100%"></span><b>2.64·10<sup>17</sup> → ∞</b><i>analytic threshold</i></div>
      </div>
      <div class="eq-foot">five overlapping regimes · no gaps</div>`
  },

  'degree-difference-affine-slices': {
    palette: 'auto',
    kicker: ['PRESS RELEASE · 28 JULY 2026', 'BINARY FORMS · V0.1'],
    head: ['The degree-difference', '<em>principle</em>'],
    headSize: 62,
    sub: 'Multiply two binary forms, record their resultant, and the Jacobian determinant collapses to something remarkably clean.',
    tag: 'AFFINE SLICES · KELLER MAPS · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">for Φ<sub>r,s</sub>(A, B) = (AB, Res(A, B))</div>
      <div class="eq eq-sm">det DΦ<sub>r,s</sub> =<br>(−1)<sup>s(r+1)</sup> <span class="hl">(r − s)</span> · Res(A,B)<sup>2</sup></div>
      <div class="note">One scalar governs the whole Jacobian: the
        <b>difference of the degrees</b>. When r&nbsp;=&nbsp;s it vanishes
        identically, whatever A and B are.</div>
      <div class="eq-foot">and the affine slices where Jacobian-conjecture questions live</div>`
  },

  'irreducible-pushforwards-quartic-transitions': {
    palette: 'auto',
    kicker: ['PRESS RELEASE · 1 AUGUST 2026', 'FURTER’S R(3) · V1.0.0'],
    head: ['What survives', 'a <em>failed proof?</em>'],
    sub: 'An attack on Furter’s R(3) stalled. Two of the methods built for it are proved, standalone and reusable elsewhere; the conjecture itself remains open.',
    tag: 'PUSHFORWARDS · QUARTIC TRANSITIONS · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">for the constrained quartic transition</div>
      <div class="eq">det = (9b/64) ·<br><span class="hl">(−3K<sup>3</sup> + K + 3b<sup>2</sup>)</span></div>
      <div class="note">Exact, not asymptotic. It vanishes on the aligned
        curve, giving <b>rank two away from the origin and rank one at
        it</b>.</div>
      <div class="eq-foot">and a divisor criterion forcing one reduced closed point upstairs</div>`
  },

  'reducible-incidence-divisors': {
    palette: 'auto',
    kicker: ['PRESS RELEASE · 28 JULY 2026', 'BINARY FORMS · V1.0'],
    head: ['When a divisor', '<em>breaks apart</em>'],
    headSize: 64,
    sub: 'Exactly when a natural family of incidence divisors splits into components — and a screening theorem narrowing where Jacobian-conjecture behaviour could live.',
    tag: 'TANGENT DEVELOPABLE · AFFINE SLICES · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">adjacent degrees (m, m+1), m ≥ 2</div>
      <div class="eq eq-sm">D<sub>ℓ</sub> is reducible ⇔<br>[ℓ] on the <span class="hl">tangent developable</span><br>of the rational normal curve</div>
      <div class="note">Three components on the curve, two on its first
        jets, <b>irreducible</b> beyond — one locus decides.</div>
      <div class="eq-foot">and a screening theorem: the affine slice is never A<sup>2m+1</sup></div>`
  },

  'smooth-point-certificates-polydegree-containments': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 9 AUGUST 2026', 'POLYDEGREE CONTAINMENTS · V0.4.1'],
    head: ['A determinant', 'becomes <em>geometry</em>'],
    headSize: 64,
    sub: 'A Jacobian interpretation turns an auxiliary algebraic test into a smooth-point certificate, with exact replay and explicit open limits.',
    tag: 'SMOOTH-POINT CERTIFICATE · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">Lewis–Perry–Straub determinant</div>
      <div class="eq eq-sm">a<sub>d,e</sub> = (−1)<sup>e</sup><br><span class="hl">det D(g<sub>d</sub>, …, g<sub>d+e−1</sub>)</span></div>
      <div class="note">On the partial zero locus: find one <b>smooth point</b> that avoids the next coefficient hypersurface.</div>
      <div class="eq-foot">proved identities · exact finite evidence · all-d affine theorem still open</div>`
  },

  'full-e3-column-polydegree-conjecture': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 12 AUGUST 2026', 'POLYDEGREE CONJECTURE · V0.1.0'],
    head: ['The full e = 3 column.', '<em>Every degree.</em>'],
    headSize: 64,
    sub: 'A smooth-point criterion, Fourier limits, exact finite checks and 97,033 Arb certificates join into one gap-free candidate proof.',
    tag: 'PRODUCER-SIDE REPLAY · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">candidate theorem · every integer d ≥ 2</div>
      <div class="eq eq-sm">𝒢<sub>(d+3)</sub> ⊆ <span class="hl" style="text-decoration:overline">𝒢<sub>(d,4)</sub></span></div>
      <div class="note">Exact symbolic and finite-field checks, interval certificates and a rational eventual envelope cover <b>all cases with no gaps</b>.</div>
      <div class="eq-foot">not independently rerun · not formally verified</div>`
  },

  'full-e4-polydegree-column': {
    palette: 'pine',
    kicker: ['RESEARCH RELEASE · 23 AUGUST 2026', 'POLYDEGREE CONJECTURE · V0.1.0-CANDIDATE'],
    head: ['The full e = 4 column.', '<em>Every degree.</em>'],
    headSize: 62,
    sub: 'An exact residue, 14,985 outward-rounded certificates and a uniform Fourier envelope form one gap-free candidate proof.',
    tag: 'PRODUCER-SIDE REPLAY · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">candidate theorem · every integer d ≥ 2</div>
      <div class="eq eq-sm">𝒢<sub>(d+4)</sub> ⊆ <span class="hl" style="text-decoration:overline">𝒢<sub>(d,5)</sub></span></div>
      <div class="note"><b>Four residue classes.</b><br>Exact branch · finite FLINT/Arb bridge · analytic tail from m = 5000.</div>
      <div class="eq-foot">not Furter R(3) · not monotone rigidity · not JC2 or HC4</div>`
  },

  's6-extension-results-candidate': {
    palette: 'cobalt',
    kicker: ['RESEARCH RELEASE · 24 AUGUST 2026', 'COMPLEX GEOMETRY · V0.1.0-CANDIDATE'],
    head: ['Interesting extensions.', '<em>One gate remains.</em>'],
    headSize: 62,
    sub: 'Exact arithmetic, a conductor criterion and conditional Hodge and deformation calculations around a claimed complex structure on S6.',
    tag: 'UNREFEREED CANDIDATE · SOURCE CONSTRUCTION UNVERIFIED',
    hero: `
      <div class="eq-label">conditional Hodge candidate</div>
      <div class="eq eq-sm">h<sup>1,1</sup> = <span class="hl">2</span><br>h<sup>1,2</sup> = <span class="hl">1</span></div>
      <div class="note"><b>First referee target:</b><br>conductor-adjoint nonvanishing</div>
      <div class="eq-foot">exact checks ≠ a verified complex S6</div>`
  },

  'unique-answer-not-identified': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 11 AUGUST 2026', 'IDENTIFICATION SYNTHESIS · V1.0.0-CANDIDATE'],
    head: ['One unique answer.', '<em>Still not identified.</em>'],
    headSize: 62,
    sub: 'A cross-field synthesis of APC models, epidemic surveillance, sign-restricted SVARs, and aerosol–climate calibration.',
    tag: 'FOUR FIELDS · SELECTOR LEDGER · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">the identifying question</div>
      <div class="eq eq-sm">θ ≠ θ′<br><span class="hl">P<sub>θ</sub> = P<sub>θ′</sub></span></div>
      <div class="note">A procedure can return one answer by fixing a default, penalty, rotation, or calibration convention. That can identify the <b>selector</b> without identifying the scientific effect.</div>
      <div class="eq-foot">identified set · selector ledger · eight-dimensional assurance</div>`
  },

  'aggregation-without-sufficiency': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 13 AUGUST 2026', 'IDENTIFICATION · V0.4.0'],
    head: ['The summary is correct.', '<em>The decision can still be wrong.</em>'],
    headSize: 57,
    sub: 'An aggregation licence tests whether a compact macro measure preserves the answer or action someone actually needs.',
    tag: 'AGGREGATION LICENCE · UNREFEREED PREPRINT',
    hero: `
      <div class="eq-label">same reported aggregate</div>
      <div class="eq eq-sm">A(x) = A(x′)<br><span class="hl">T(x) ≠ T(x′)</span></div>
      <div class="note">More precise measurement of A cannot recover information that aggregation discarded. Declare the <b>target, intervention, loss, tolerance, and expiry</b>.</div>
      <div class="eq-foot">economics · fisheries · epidemiology · producer-side checks</div>`
  },

  'bilateral-deficiency-regular-dim': {
    palette: 'auto',
    kicker: ['RESEARCH RELEASE · 9 AUGUST 2026', 'GRAPH THEORY × SAT · V1.0.1'],
    head: ['Bilateral deficiency', '<em>measures the gap</em>'],
    headSize: 62,
    sub: 'Residual SAT optimisation meets independent domination in regular graphs equipped with a dominating induced matching.',
    tag: 'REGULAR-DIM GRAPHS · UNREFEREED CANDIDATE',
    hero: `
      <div class="eq-label">within the stated regular-DIM class</div>
      <div class="eq eq-sm">β(F<sub>G</sub>) = <span class="hl">i(G) − μ*(G)</span></div>
      <div class="note">Connected cubic-DIM families have a <b>linear gap</b>. The order-50 minimum is DIM-qualified — not a claim about all cubic graphs.</div>
      <div class="eq-foot">exact code · finite certificates · partial Lean verification</div>`
  }
};

SPECS['signed-kuramoto-positive-networks'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 27 OCTOBER 2026','KURAMOTO NETWORKS · SIGNED TO POSITIVE'],
 head:['Repulsion,','<em>built from attraction.</em>'], headSize:72,
 sub:'Any ±1 Kuramoto network sits exactly inside an all-positive one, and stable equilibria can form a cone.',
 tag:'WRITTEN PROOFS · EXACT SPECTRA · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">324 oscillators · every coupling +1</div><div class="eq eq-sm">Stable equilibria near one state<br><span class="hl">a cone over a torus</span></div><div class="note">Sclosa\'s closed-manifold reading fails; the literal arXiv v1 reading is <b>true</b>.</div><div class="eq-foot">Exact resonance only · external review unestablished</div>'
};

SPECS['wishart-reachable-noise'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 22 SEPTEMBER 2026','STOCHASTIC ANALYSIS · V0.1.0'],
 head:['Where noise','<em>can reach</em>'], headSize:76,
 sub:'A candidate existence classification for operator-valued Wishart covariance processes.',
 tag:'WRITTEN PROOF · FINITE CHECKS · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">the dimension that matters</div><div class="eq eq-sm">Noise + drift<br><span class="hl">Reachable space</span></div><div class="note">One input direction can reach <b>infinitely many</b> directions. Initial covariance and Gaussian continuity also constrain existence.</div><div class="eq-foot">Candidate classification · external review unestablished</div>'
};

SPECS['catenary-placement-classification'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 23 SEPTEMBER 2026','STRUCTURAL IDENTIFIABILITY · V0.1.0'],
 head:['Where to put','<em>the sensors</em>'], headSize:76,
 sub:'A candidate placement rule for inputs, observations and leaks in compartment chains.',
 tag:'WRITTEN PROOF · FINITE CHECKS · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">the structural question</div><div class="eq eq-sm">Known placement<br><span class="hl">Distinguishable rates?</span></div><div class="note">All chain lengths. Arbitrary prescribed ports and leaks. <b>Local</b> identifiability with ideal transfer data.</div><div class="eq-foot">Finite ambiguity allowed · external review unestablished</div>'
};

SPECS['davies-levitin-lens-conjecture'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 25 SEPTEMBER 2026','NON-SELF-ADJOINT SPECTRA · V0.1.0'],
 head:['Inside both disks,','<em>for every n</em>'], headSize:74,
 sub:'A candidate proof of the Davies–Levitin lens conjecture for the indefinite tridiagonal pencil.',
 tag:'WRITTEN PROOF · ARB CERTIFICATES · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">every non-real eigenvalue λ</div><div class="eq eq-sm">|λ − c| &lt; 2<br><span class="hl">|λ + c| &lt; 2</span></div><div class="note">The intersection of the two Gershgorin disks, not just their union. Previously known for <b>n ≤ 3</b>.</div><div class="eq-foot">Candidate proof · external review unestablished</div>'
};

SPECS['hilbert-series-matrix-septic-invariants'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 26 SEPTEMBER 2026','INVARIANT THEORY · V0.1.0'],
 head:['Counting matrix','<em>invariants exactly</em>'], headSize:74,
 sub:'Nine new Hilbert series for 4×4 and 5×5 matrices, and a candidate series for plane septics.',
 tag:'COMPUTER-ASSISTED · EXACT CERTIFICATES · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">least denominator, 4×4 matrices, k = 3…10</div><div class="eq eq-sm">(1−t)<sup>3k−3</sup>(1−t²)<sup>4k−4</sup><br><span class="hl">(1−t³)<sup>5k−5</sup>(1−t⁴)<sup>4k−3</sup></span></div><div class="note">Exactly as <b>Berele conjectured</b>, in all nine new cases.</div><div class="eq-foot">Candidate result · external review unestablished</div>'
};

SPECS['hilbert-series-ternary-septic-octic-nonic'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 26 SEPTEMBER 2026','INVARIANT THEORY · V0.2.0'],
 head:['Invariants of','<em>plane curves</em>'], headSize:74,
 sub:'Exact Hilbert series for plane curves of degree 7, 8 and 9: ternary septics, octics and nonics.',
 tag:'COMPUTER-ASSISTED · EXACT CERTIFICATES · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">least denominator degree</div><div class="eq eq-sm">d = 7: 1386<br><span class="hl">d = 8: 2331</span><br>d = 9: 1393</div><div class="note">Nonics: exactly <b>45</b> basic invariants of degree 8, <b>118</b> of degree 9.</div><div class="eq-foot">Candidate result · specialist review unestablished</div>'
};

SPECS['square-maximises-dirichlet-ratio-quadrilaterals'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 3 OCTOBER 2026','SPECTRAL GEOMETRY · V0.1.0'],
 head:['Four sides.','<em>The square wins.</em>'], headSize:80,
 sub:'Among all quadrilaterals, convex or not, the square uniquely maximises the ratio of the first two Dirichlet eigenvalues.',
 tag:'COMPUTER-ASSISTED PROOF · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">first two Dirichlet eigenvalues</div><div class="eq">λ₂/λ₁ ≤ <span class="hl">5/2</span></div><div class="note">triangles ≤ 7/3 (2022)<br><b>quadrilaterals ≤ 5/2 (this candidate)</b><br>all planar shapes ≤ 2.539 (1992)</div><div class="eq-foot">equality only for the square</div>'
};

SPECS['pmms-three-agents-eight-goods'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 10 OCTOBER 2026','FAIR DIVISION · V0.1.0'],
 head:['Eight goods:','<em>always fair.</em>'], headSize:84,
 sub:'Three agents with additive values can always share eight indivisible goods with pairwise maximin share fairness. Nine is the smallest counterexample.',
 tag:'COMPUTER-ASSISTED PROOF · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">least goods in a three-agent PMMS counterexample</div><div class="eq">m* = <span class="hl">9</span></div><div class="note">≤ 5 goods: known (2020)<br>6–7 goods: re-proved<br><b>8 goods: ten checked certificates</b><br>9 goods: counterexamples (2026)</div><div class="eq-foot">additive valuations · precise scope in the paper</div>'
};

SPECS['planar-transport-map-sensitivity-certificates'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 7 OCTOBER 2026','OPTIMAL TRANSPORT · V0.2.0'],
 head:['When the target moves,','<em>certify the map.</em>'], headSize:76,
 sub:'Exact certificates for how far a planar transport map can move when its coefficients are only known to lie in a box, with a convergent refinement.',
 tag:'EXACT RATIONAL CERTIFICATES · UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">worst case over the coefficient box</div><div class="eq">4 → <span class="hl">1/400</span></div><div class="note">possible-winner envelope: 1600× loose<br><b>bisection bracket: within 0.12 %</b><br>lower bound reached by an explicit slope</div><div class="eq-foot">adverse family, ε = 1/10</div>'
};

SPECS['binary-quadratic-informational-substitutes'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 8 OCTOBER 2026','BINARY SIGNALS · QUADRATIC SCORE'],
 head:['Every disclosure.','<em>Four tests.</em>'], headSize:82,
 sub:'An exact diminishing-returns criterion for two yes-or-no signals.',
 tag:'UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">two endpoints · both orders</div><div class="eq eq-sm">Mₐ₀ ≥ 0 &nbsp; Mₐ₁ ≥ 0<br><span class="hl">Mᵦ₀ ≥ 0 &nbsp; Mᵦ₁ ≥ 0</span></div><div class="note">All pass: every admissible disclosure.<br><b>One fails: a concrete witness.</b></div><div class="eq-foot">fixed score · precise scope in the paper</div>'
};
SPECS['hartree-small-charge-rigidity'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 9 OCTOBER 2026','HARTREE SHAPE ENERGY'],
 head:['Weak repulsion.','<em>Exact roundness.</em>'], headSize:78,
 sub:'From nearly spherical minimisers to one unique shape.',
 tag:'UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">one uniform small-charge interval</div><div class="eq">0 &lt; q &lt; q₀</div><div class="note">The unique minimiser:<br><b>a ball, up to translation.</b></div><div class="eq-foot">fixed volume · analytic proof candidate</div>'
};
SPECS['bol-prime-cube-classification'] = {
 palette:'auto', kicker:['RESEARCH RELEASE · 9 OCTOBER 2026','BOL LOOPS · PRIME-CUBE ORDER'],
 head:['Many descriptions.','<em>One classification.</em>'], headSize:78,
 sub:'Explicit representatives at every prime, with the small cases kept distinct.',
 tag:'UNREFEREED CANDIDATE',
 hero:'<div class="eq-label">centrally nilpotent · ordinary isomorphism</div><div class="eq">11 <span class="hl">/ p + 10</span></div><div class="note">At p = 2 / at every odd prime.<br><b>Five groups included in each total.</b></div><div class="eq-foot">written all-prime proof · finite replay checks</div>'
};
const escapeHtml = value => String(value == null ? '' : value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const truncate = (value, limit) => {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1).replace(/\s+\S*$/, '');
  return `${cut || text.slice(0, limit - 1)}…`;
};

const headline = value => {
  const text = truncate(value, 62);
  const words = text.split(/\s+/);
  if (words.length < 3) return [escapeHtml(text)];
  const target = text.length / 2;
  let width = 0;
  let splitAt = 1;
  for (let i = 0; i < words.length - 1; i++) {
    width += words[i].length + (i ? 1 : 0);
    if (Math.abs(width - target) < Math.abs(words.slice(0, splitAt).join(' ').length - target)) splitAt = i + 1;
  }
  return [
    escapeHtml(words.slice(0, splitAt).join(' ')),
    `<em>${escapeHtml(words.slice(splitAt).join(' '))}</em>`
  ];
};

const formatDate = value => {
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.valueOf())) return String(value || '').toUpperCase();
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(date).toUpperCase();
};

const releaseRecords = () => fs.readdirSync(path.join(ROOT, 'papers'), { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(ROOT, 'papers', entry.name, 'meta.json')))
  .map(entry => {
    const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'papers', entry.name, 'meta.json'), 'utf8'));
    if (meta.slug !== entry.name) throw new Error(`release directory ${entry.name} disagrees with meta slug ${meta.slug}`);
    return meta;
  })
  .sort((a, b) => String(a.datePublished).localeCompare(String(b.datePublished)) || a.slug.localeCompare(b.slug));

const automaticSpec = (meta, index) => {
  const title = meta.shortTitle || meta.title;
  const topic = truncate((meta.keywords || []).slice(0, 2).join(' × ') || 'RESEARCH', 38).toUpperCase();
  const result = truncate((meta.keyResults || [])[0] || meta.oneLine || meta.abstract, 230);
  const status = String(meta.status || 'unrefereed-candidate').replace(/-/g, ' ').toUpperCase();
  const titleLength = String(title || '').length;
  return {
    palette: 'auto',
    kicker: [`RESEARCH RELEASE · ${formatDate(meta.datePublished)}`, `${topic} · V${String(meta.version || '').toUpperCase()}`],
    head: headline(title),
    headSize: titleLength <= 28 ? 70 : titleLength <= 44 ? 60 : 50,
    sub: escapeHtml(truncate(meta.oneLine || meta.abstract, 175)),
    tag: status,
    hero: `
      <div class="eq-label">candidate result · exact scope in the paper</div>
      <div class="hero-title">${escapeHtml(truncate(meta.problem && meta.problem.name || topic, 86))}</div>
      <div class="note">${escapeHtml(result)}</div>
      <div class="eq-foot">paper · evidence package · replay information</div>`
  };
};

SPECS['two-host-dormancy-oscillations']={palette:'auto',kicker:['TWO-HOST DORMANCY','EXACT MODEL COUNTEREXAMPLE'],head:['COEXISTENCE','CAN OSCILLATE'],headSize:65,sub:'Stable small cycles near a certified Hopf boundary.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">local bifurcation · exact certificate</div><div class="hero-title">q<sub>H</sub> ≈ 0.976916</div><div class="note">Invasion does not imply convergence.<br>Global periodic attraction is not established.</div>'};
SPECS['infinite-birth-death-thinned-counts']={palette:'auto',kicker:['INFINITE BIRTH–DEATH CHAINS','THINNED EVENT COUNTS'],head:['COUNTING','UNCERTAINTY'],headSize:68,sub:'An exact boundary between finite and divergent variance rates.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">cumulative edge energy</div><div class="hero-title">Σ H<sub>k</sub>² / c<sub>k</sub></div><div class="note">Finite: Brownian functional limit.<br>Infinite: stationary variance / time diverges.</div>'};
SPECS['uniform-split-reliability']={palette:'auto',kicker:['SPLIT RELIABILITY','EXISTENCE CLASSIFICATION'],head:['ONE DESIGN,','EVERY RATE?'],headSize:68,sub:'Two boundary edge counts separate a near-complete classification.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">exactly two components · one terminal each</div><div class="hero-title">7 ≤ n ≤ 51</div><div class="note">Complete finite existence classification.<br>Two all-order boundary counts remain conditional.</div>'};
SPECS['rfim-unbounded-fields-entropy']={palette:'auto',kicker:['RANDOM FIELD ISING MODEL','CONTINUOUS-TIME ENTROPY'],head:['STRONG FIELDS,','CONTROLLED DECAY'],headSize:61,sub:'No upper field bound. A strong-disorder hypothesis remains.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">sign-adapted localisation</div><div class="hero-title">+ ━ −</div><div class="note">Opposite preferences stay coupled.<br>Not a one-step contraction theorem.</div>'};
const resolvedSpec = (meta, index) => {
  const authored = meta.slug==='gaussian-cosine-local-stability' ? {palette:'auto',kicker:['GAUSSIAN MINIMA','TRANSVERSE LOCAL STABILITY'],head:['STABLE AGAINST','SMALL TILTS'],headSize:61,sub:'Equally spaced directions withstand rank-increasing perturbations.',tag:'UNREFEREED CANDIDATE',hero:'<div class="eq-label">every fixed number and moment</div><div class="hero-title">n ≥ 3 · p &gt; 1</div><div class="note">Strict local minimum.<br>The global conjecture remains open.</div>'} : SPECS[meta.slug];
  const spec = authored ? { ...authored } : automaticSpec(meta, index);
  spec.palette = savedPalettes.resolve(meta.slug, true);
  if (!PALETTES[spec.palette]) throw new Error(`${meta.slug}: unknown palette ${spec.palette}`);
  return spec;
};

const jpegDimensions = file => {
  const data = fs.readFileSync(file);
  if (data[0] !== 0xff || data[1] !== 0xd8) throw new Error(`${file}: not a JPEG`);
  let offset = 2;
  while (offset + 8 < data.length) {
    if (data[offset] !== 0xff) { offset++; continue; }
    const marker = data[offset + 1];
    if (marker === 0xd9 || marker === 0xda) break;
    const length = data.readUInt16BE(offset + 2);
    if (length < 2 || offset + length + 2 > data.length) throw new Error(`${file}: malformed JPEG marker`);
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return { height: data.readUInt16BE(offset + 5), width: data.readUInt16BE(offset + 7) };
    }
    offset += length + 2;
  }
  throw new Error(`${file}: dimensions not found`);
};

const verifyThumbnail = file => {
  if (!fs.existsSync(file)) throw new Error(`missing thumbnail: ${file}`);
  const bytes = fs.statSync(file).size;
  if (bytes > LIMIT) throw new Error(`${file}: ${(bytes / 1048576).toFixed(2)} MB exceeds YouTube's 2 MB limit`);
  const dimensions = jpegDimensions(file);
  if (dimensions.width !== W * 2 || dimensions.height !== H * 2) {
    throw new Error(`${file}: expected ${W * 2}×${H * 2}, got ${dimensions.width}×${dimensions.height}`);
  }
  return bytes;
};

const page = (spec) => {
  const p = PALETTES[spec.palette];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;
  background:linear-gradient(118deg, ${p.from} 0%, ${p.to} 78%, ${p.glow} 130%);
  font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;color:${p.ink}}
/* faint measured grid, as on the release pages */
.grid{position:absolute;inset:0;opacity:.16;
  background-image:linear-gradient(${p.ink} 1px,transparent 1px),linear-gradient(90deg,${p.ink} 1px,transparent 1px);
  background-size:64px 64px;mask-image:radial-gradient(ellipse at 30% 45%,#000 30%,transparent 78%)}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 78% 50%, ${p.glow}26 0%, transparent 62%)}
.wrap{position:absolute;inset:0;padding:52px 60px;display:flex;flex-direction:column;justify-content:space-between}

.top{display:flex;justify-content:space-between;align-items:flex-start}
.brand{display:flex;align-items:center;gap:18px}
.badge{width:60px;height:60px;border-radius:14px;background:${p.from};border:1px solid ${p.panelEdge};
  display:flex;align-items:center;justify-content:center;font-size:34px;color:${p.accent}}
.brand span{font-size:34px;letter-spacing:.01em}
.kicker{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:19px;line-height:1.7;
  letter-spacing:.13em;color:${p.dim};text-align:right}

.mid{display:flex;gap:44px;align-items:center;margin-top:-10px}
.left{flex:1 1 56%;min-width:0}
h1{font-size:${spec.headSize || 76}px;line-height:1.06;font-weight:700;letter-spacing:-.015em}
h1 em{font-style:normal;color:${p.accent}}
.sub{margin-top:22px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:23px;
  line-height:1.45;color:${p.dim};max-width:26em}

.hero{flex:0 0 41%;background:${p.panel};border:1px solid ${p.panelEdge};border-radius:18px;padding:26px 28px}
.eq-label{font-family:ui-monospace,Menlo,monospace;font-size:15px;letter-spacing:.07em;color:${p.dim};margin-bottom:12px}
.eq{font-size:44px;line-height:1.25;letter-spacing:-.01em}
.eq.eq-sm{font-size:31px;line-height:1.35}
.eq .hl{color:${p.accent}}
.eq sup{font-size:.58em;vertical-align:super}
.eq sub{font-size:.62em;vertical-align:sub}
.eq-foot{margin-top:16px;font-family:ui-monospace,Menlo,monospace;font-size:14px;
  letter-spacing:.05em;color:${p.dim};line-height:1.5}
.hero-title{font-size:30px;line-height:1.15;color:${p.accent};margin:4px 0 14px}
.note{margin-top:16px;font-family:system-ui,sans-serif;font-size:17px;line-height:1.45;color:${p.ink}dd}
.note b{color:${p.accent}}
.bars{margin-top:16px;display:flex;flex-direction:column;gap:7px}
.bar{position:relative;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;color:${p.dim};
  display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 12px;
  padding-bottom:7px;border-bottom:1px solid ${p.panelEdge}}
.bar span{grid-column:1/-1;display:block;height:5px;border-radius:3px;
  background:linear-gradient(90deg,${p.rule},${p.accent});margin-bottom:5px}
.bar b{grid-column:1;color:${p.ink};font-weight:600;letter-spacing:.04em}
.bar i{grid-column:2;font-style:normal;text-align:right}
.bar sup{font-size:.7em;vertical-align:super}

.foot{display:flex;justify-content:space-between;align-items:flex-end}
.tagwrap{display:flex;flex-direction:column;gap:12px}
.rule{width:190px;height:2px;background:${p.accent};opacity:.85}
.tag{font-family:ui-monospace,Menlo,monospace;font-size:17px;letter-spacing:.11em;color:${p.accent}}
.site{font-family:ui-monospace,Menlo,monospace;font-size:17px;letter-spacing:.05em;color:${p.dim};
  /* clear of YouTube's duration badge, which sits bottom-right */
  margin-right:150px}
</style></head><body>
<div class="grid"></div><div class="vig"></div>
<div class="wrap">
  <div class="top">
    <div class="brand"><div class="badge">E</div><span>Evidence Press</span></div>
    <div class="kicker">${spec.kicker.join('<br>')}</div>
  </div>
  <div class="mid">
    <div class="left">
      <h1>${spec.head.join('<br>')}</h1>
      <p class="sub">${spec.sub}</p>
    </div>
    <div class="hero">${spec.hero}</div>
  </div>
  <div class="foot">
    <div class="tagwrap"><div class="rule"></div><div class="tag">${spec.tag}</div></div>
    <div class="site">evidencepress.org</div>
  </div>
</div>
</body></html>`;
};

(async () => {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const missingOnly = args.includes('--missing');
  const unsupported = args.filter(arg => arg.startsWith('--') && !['--check', '--missing'].includes(arg));
  if (unsupported.length) throw new Error(`unsupported option(s): ${unsupported.join(', ')}`);

  const records = releaseRecords();
  const bySlug = new Map(records.map((meta, index) => [meta.slug, { meta, index }]));
  const requested = new Set(args.filter(arg => !arg.startsWith('--')));
  for (const slug of requested) if (!bySlug.has(slug)) throw new Error(`no release for "${slug}"`);
  let selected = records.filter(meta => !requested.size || requested.has(meta.slug));
  if (missingOnly) selected = selected.filter(meta => !fs.existsSync(path.join(OUT, `${meta.slug}.jpg`)));

  const requireCentral = process.env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS === '1' ||
    (process.platform === 'darwin' && os.homedir() === '/Users/admin');
  if (checkOnly) {
    require('./test-thumbnail-palettes');
    for (const row of savedPalettes.load().assignments) {
      if (!bySlug.has(row.slug)) throw new Error(`palette assignment has no release: ${row.slug}`);
    }
    for (const meta of records) {
      savedPalettes.resolve(meta.slug);
      const repoFile = path.join(OUT, `${meta.slug}.jpg`);
      verifyThumbnail(repoFile);
      if (requireCentral) {
        const centralFile = path.join(CENTRAL_OUT, `${meta.slug}.jpg`);
        verifyThumbnail(centralFile);
        if (!fs.readFileSync(repoFile).equals(fs.readFileSync(centralFile))) {
          throw new Error(`${meta.slug}: repository and central thumbnail bytes differ`);
        }
      }
    }
    console.log(`thumb check: ${records.length} releases complete` +
      (requireCentral ? `; central mirror exact at ${CENTRAL_OUT}` : '; central mirror not required on this host'));
    return;
  }

  if (!selected.length) {
    console.log('thumb: nothing to render');
    return;
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(CENTRAL_OUT, { recursive: true });

  const { chromium } = require('playwright');
  const browser = await chromium.launch(process.env.EVIDENCE_PRESS_CHROME
    ? { executablePath: process.env.EVIDENCE_PRESS_CHROME } : {});
  const tab = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });

  for (const meta of selected) {
    const slug = meta.slug;
    const index = bySlug.get(slug).index;
    const spec = resolvedSpec(meta, index);
    await tab.setContent(page(spec), { waitUntil: 'networkidle' });
    const layoutFailures = await tab.evaluate(({ width, height }) => {
      const selectors = ['.brand', '.kicker', 'h1', '.sub', '.hero', '.tag', '.site'];
      return selectors.flatMap(selector => [...document.querySelectorAll(selector)].flatMap(element => {
        const rect = element.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(element);
        const textRect = range.getBoundingClientRect();
        const failures = [];
        if (rect.left < -1 || rect.top < -1 || rect.right > width + 1 || rect.bottom > height + 1) {
          failures.push(`${selector} leaves viewport: ${JSON.stringify({ left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom })}`);
        }
        if (textRect.left < -1 || textRect.top < -1 || textRect.right > width + 1 || textRect.bottom > height + 1) {
          failures.push(`${selector} text leaves viewport: ` +
            JSON.stringify({ left: textRect.left, top: textRect.top, right: textRect.right, bottom: textRect.bottom }));
        }
        return failures;
      }));
    }, { width: W, height: H });
    if (layoutFailures.length) throw new Error(`${slug}: thumbnail layout failure:\n- ${layoutFailures.join('\n- ')}`);
    const file = path.join(OUT, slug + '.jpg');
    /* JPEG, not PNG: at 2560×1440 a PNG of this artwork lands around 2.0 MB,
       which is YouTube's hard upload limit — a later text edit could silently
       push it over and the upload would be rejected. Quality 94 is visually
       indistinguishable here and an order of magnitude clear of the ceiling.
       YouTube re-encodes every thumbnail anyway. */
    await tab.screenshot({ path: file, type: 'jpeg', quality: 94 });
    const bytes = verifyThumbnail(file);
    const centralFile = path.join(CENTRAL_OUT, path.basename(file));
    fs.copyFileSync(file, centralFile);
    if (!fs.readFileSync(file).equals(fs.readFileSync(centralFile))) throw new Error(`${slug}: central mirror copy mismatch`);
    console.log(`thumb: ${slug} → ${path.relative(ROOT, file)} + ${centralFile} ` +
      `(${W * 2}×${H * 2}, ${(bytes / 1024).toFixed(0)} kB, ${((bytes / LIMIT) * 100).toFixed(0)}% of limit, ${spec.palette})`);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
