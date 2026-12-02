## Summary

Causal set theory is one approach to quantum gravity. It treats spacetime at the smallest scales as a scatter of events
together with the knowledge of which event can influence which, and nothing else. To test the idea, physicists scatter
points at random through a known spacetime (a **sprinkling** at density $\lambda$), keep only the cause-and-effect
order between the points, and ask whether that order "knows" the geometry it came from.

The key quantity is the **causal set action** of Benincasa, Dowker and Glaser. It is a signed count of pairs of events
that have 0, 1 or 2 other events between them. In a sum over histories the action decides which discrete universes
dominate, so it has to reproduce the gravitational action of ordinary spacetime, including the parts that live on the
boundary of a region. In two dimensions the bulk curvature term is topological up to boundary contributions, so what
the action records at boundaries and corners is most of the story.

What was known: a flat causal diamond, bounded by four light rays, gives exactly one unit for each of its two side
corners, the **joints** where a past and a future edge meet. In 2025 Dowker, Liu and Lloyd-Jones found, from exact
calculations on flat lozenges and triangles, that a joint where two spacelike edges meet gives instead $\coth\theta$,
the hyperbolic cotangent of the Lorentzian angle between the edges, and they conjectured a general formula (their
Eq. 67). They also gave evidence that timelike edges make the action grow like the square root of the density. No
proof beyond flat examples was available, and nothing was known about what replaces $\coth\theta$ when the angle
closes.

This release proves that formula for curved two-dimensional regions and finds what replaces it where it breaks down:

> **When a corner closes to a common tangent, the action grows like the fourth root of the density: in an exact flat family with two such corners, the mean action divided by $\lambda^{1/4}$ tends to 2.2720.**

- **The coth-angle law is proved for curved regions.** For a lens-shaped region bounded by one past and one future
  spacelike edge that meet at an angle at two joints, in a curved two-dimensional geometry covered by one null
  coordinate chart, the mean action tends to the curvature term plus $\coth\theta$ at each joint. The error shrinks
  like $\log\lambda/\lambda$, and that rate really occurs. Corners along an edge add nothing, so the result covers the
  lozenges and triangles from which the conjecture was inferred.
- **When the angle closes, the action does not just "become infinite".** If the two edges meet tangentially, the mean
  action grows like a precise power of the density, $\lambda^{1/4}$ for an ordinary (quadratic) contact, with an
  explicit coefficient. An exactly solvable family shows how a small opening angle cuts this growth off, and edges that
  touch to infinite order can follow different logarithmic laws even though every derivative at the joint agrees.
- **Timelike walls.** For a region between two timelike walls closed by light rays, with points outside the region
  counted, the mean action is $\sqrt{\pi/8}$ times $\sqrt\lambda$ times the walls' proper time, plus the curvature
  term, and the four corners add nothing in total. In flat space the next term measures the walls' acceleration; when
  the acceleration vanishes at the end caps, it penalises every accelerating wall.
- **One sample is enough.** A variance bound for the smeared action shows that a single dense random sample recovers
  these limits at an intermediate smearing scale.

## Summary for specialists

Setting: a compact region $D$ in one double-null chart $ds^2 = -2f(u,v)\,du\,dv$ with $f > 0$ smooth, a Poisson
sprinkling of density $\lambda$, the product order of the chart (Lemma 1: it is the ambient causal order when the
chart's product domain is causally convex), and the two-dimensional BDG action

$$S = 2(N - 2N_0 + 4N_1 - 2N_2).$$

A lens is $D = \{a \le u \le b,\ l(u) \le v \le r(u)\}$ with past face $l$ and future face $r$ of strictly negative
slope meeting at the joints $u = a, b$. With $P = -r'$ and $Q = -l'$ at a joint, $\theta = \tfrac12|\log(P/Q)|$ and

$$\coth\theta = \frac{P+Q}{|P-Q|}.$$

- **Theorem 1 (transverse joints).** For a null rectangle or a spacelike lens with transverse joints,

  $$\mathbb{E}S = \tfrac12\int_D R\,dV + J_D + O\!\left(\frac{\log\lambda}{\lambda}\right),$$

  with $J_D = 2$ for a null rectangle and $J_D = \coth\theta_a + \coth\theta_b$ for a lens. This is the conjecture of
  Dowker, Liu and Lloyd-Jones (DLL, Eq. (67)) for this class.
- **Theorem 2 (kinked faces).** The same holds when the faces are only piecewise smooth, with $\theta$ computed from the
  one-sided slopes at the joints: kinks inside a face contribute nothing. DLL's flat lozenges and spacelike triangles
  are kinked lenses, so they are covered for any smooth positive $f$.
- **Proposition 1 (first correction).** The $\lambda^{-1}\log\lambda$ term has coefficient $-8D_3$, where $D_3$ is
  the double-pole coefficient of a geometric zeta function at $s = 3$; for $f = 1 + \eta uv$ on the unit square
  $D_3 = \eta/2 + O(\eta^2)$, so the error order is attained.
- **Theorem 3 (tangential joints).** If at one joint the faces have a common tangent and contact of order $m \ge 2$,
  $r(a+x) - l(a+x) = c\,x^m + O(x^{m+1})$, and the other joint is transverse, then

  $$\mathbb{E}S \sim K_j\,\lambda^{(m-1)/(2m)}$$

  with an explicit $K_j > 0$ and a power-saving error. In an exact flat family with contact of order $m$ at both
  joints, $\mathbb{E}S/\lambda^{1/4} \to 2K_j = 2.2720140772$ for $m = 2$; the two-joint coefficients for $m = 3, 4$
  are $1.5948248162$ and $1.2333327710$ (all interval-certified).
- **Proposition 2 (crossover).** For $F_\varepsilon = G^m + \varepsilon G$ with $G = u(1-u)$ and
  $\delta = (m-1)/(2m)$, $\mathbb{E}S/\lambda^\delta \to \Phi_m(\eta)$ when $\varepsilon\lambda^\delta \to \eta$;
  $\Phi_m(0)$ is the two-joint tangential coefficient and $\eta\Phi_m(\eta) \to 4$ as $\eta \to \infty$, matching the
  finite-angle value $4/\varepsilon$. For example $\Phi_2(1) = 1.947375983$ (certified to $\pm 6 \times 10^{-10}$).
- **Theorem 4 (infinitely flat contact).** In the flat family, if the width between the faces has a density near zero
  of the form $x^{\nu-1}\ell(1/x)$ with $\ell$ normalised slowly varying, then, with $L = \sqrt\lambda$,

  $$\mathbb{E}S \sim 2L^{1-\nu}\,\ell(L)\,I_\nu.$$

  Contacts with identical (zero) Taylor series can give different laws.
- **Theorem 5 (timelike walls).** For two timelike walls closed by null caps, in the embedded regime (interval points
  outside $D$ are counted),

  $$\mathbb{E}S = \sqrt{\pi/8}\,T\sqrt{\lambda} + H_D$$

  up to $O(\lambda^{-1/2})$, with $T$ the total proper time of the walls and $H_D = \tfrac12\int_D R\,dV$; the four
  corners contribute nothing in total (Remark 2, with an exact flat strip giving
  $\mathbb{E}S = \sqrt{\pi\lambda} - 3/(2\lambda) + O(\lambda^{-2})$).
- **Proposition 3 (acceleration).** For $f = 1$ the $\lambda^{-1/2}$ coefficient is an explicit functional of the wall
  slopes and their derivatives, expressible through the proper acceleration; in the worked example it equals
  $-\sqrt\pi/70 = -0.0253$.
- **Theorem 6 and Corollary 1 (one sprinkling).** The conditionally smeared action at original density $\rho$ and
  smearing density $K$ satisfies $\mathbb{E}S_{\rho,K} = \mathbb{E}S_K$ exactly and

  $$\operatorname{Var}(S_{\rho,K}) \le C\,\frac{K^2(1+\log K)^2}{\rho},$$

  so one dense sprinkling recovers the limits above ($K = \rho^{1/4}$ gives root-mean-square error
  $O(\rho^{-1/4}\log\rho)$), and two smearing scales separate proper time from curvature.

## Technical account

The mean action is an integral over pairs of points of a kernel evaluated at the volume of the region between them
(the bivariate Mecke formula for Poisson processes). In the regions considered here every such region is a coordinate
rectangle in null coordinates, so a small volume arises in only two ways: the points are close, or they are far apart
along a nearly null direction. A Mellin transform in the density treats both at once. Powers of the density become
poles of a geometric zeta function $Z(s)$, and the zeros of the transformed kernel at $s = 1$ and $s = 2$ remove the
long, thin rectangles at exactly the orders that fix the continuum limit.

Joint terms come from the mixed second derivative of the area that the region shares with a shifted copy of itself.
At a transverse joint this produces $\coth\theta$; Theorem 2 shows that kinks inside a face leave the limit unchanged.
A tangential contact produces a pole of the transformed integral at a non-integer point, which is where the power
$\lambda^{(m-1)/(2m)}$ comes from; timelike walls produce a pole at $s = 3/2$, which gives the $\sqrt\lambda$ term.
The variance bound uses the cost of adding one point to the sprinkling and the Poisson Poincaré inequality.

What is classical and what is new: the action, the conjectured coth-angle law, the flat examples, the coefficient
$\sqrt{\pi/8}$ and the use of smearing are due to earlier authors (see Relationship to earlier work). The Mellin
transform and the overlap of a region with its translate are standard analysis tools. The proofs for curved regions
with error control, the kinked-face extension, the tangential and infinitely flat laws, the finite term and zero net
corner contribution for embedded walls, and the variance bound are new within the literature searched.

## Evidence, assurance and limitations

- **Proofs.** Every universal and asymptotic statement rests on written proofs in the paper. No numerical value enters
  any proof.
- **Certified constants.** `certify_constants.py` certifies every quoted closed-form constant with ball arithmetic
  (Arb) or exact rationals: the transform values $\widehat W(3/2) = \sqrt\pi/8$, $\widehat W(5/2) = -9\sqrt\pi/16$,
  $\widehat W(3) = -4$ and $\widehat W'(3) = 4\gamma - 12$; the tangency coefficients 2.2720140772, 1.5948248162 and
  1.2333327710; $\Phi_2(1)$ with a proved tail bound for Dawson's integral; $I_0 = \pi^{3/2}/4$; $2/105$ and
  $-\sqrt\pi/70$; and the table limits 2.693147 (diamond), 4.116719 (lens), 0.794771 (strip) and 4.1415164 (kinked
  lens).
- **Finite-density checks (floating point).** Deterministic quadrature in the curved metric $f = 1 + uv$ gives diamond
  values 2.316249 … 2.674613 at density 16 … 1024 against the limit $2 + \log 2 = 2.693147$, lens values that
  overshoot, fall below and then approach the limit 4.116719 (4.111964 at density 65536), and timelike-strip residuals
  approaching 0.794771; two quadrature orders agree within $10^{-7}$. A curved kinked lens gives 4.1262 … 4.1410 at
  density 1024 … 262144 against the predicted 4.1415164, with no extra term from the kink. In the flat tangency family
  the ratio $\mathbb{E}S/\lambda^{1/4}$ is 2.5196, 2.3129 and 2.2760 at densities $10^5$, $10^8$ and $10^{12}$, a slow
  approach to 2.2720. An exact flat strip confirms the zero net corner term, and a seeded sampling check of the smeared
  action (900 sprinklings at each of four densities) gives standard deviations 1.935, 0.922, 0.466 and 0.269, falling
  faster than the bound requires.
- **Assurance.** Internal AI-assisted review only: a five-role Claude review panel with recomputation and citation
  checks; an AI-assisted adversarial review of the original and a later proof audit of the new proofs by Codex
  (gpt-6-astra); one revision round with extensions; a re-review with proof audit; and clean replays with negative
  controls. This is not external peer review, independent reproduction or formal verification.
- **Limits.**
  - Two dimensions and one double-null chart only, with the chart's product order; this equals the true causal order
    under the convexity condition of Lemma 1.
  - Faces with null pieces (other than null rectangles), joints between a null and a spacelike face, the individual
    corner terms where timelike walls meet other faces, and the isolated regime for walls (points outside the region
    removed) are open.
  - The variance bound is not sharp and says nothing about the fluctuations of the unsmeared action.
  - The implied constants are not uniform as a joint angle closes; Theorem 3 and Proposition 2 describe that regime
    instead.
  - The quadrature tables are floating-point values; the closed-form constants and limits are interval-certified.
  - Unrefereed candidate.

## Relationship to earlier work

Dowker, Liu and Lloyd-Jones (Classical and Quantum Gravity, 2025) found the coth-angle joint terms in exact flat
calculations on lozenges and spacelike triangles, conjectured the general two-dimensional formula, gave the timelike
coefficient $\sqrt{\pi/8}$ for special flat walls in the embedded regime, distinguished the embedded and isolated
regimes, and used smearing to tame fluctuations; they also suggested a contribution of $-\tfrac12$ from each
timelike–null corner of a triangle. This release proves their formula for curved lens-shaped regions, including their
own examples, and shows that the four corners of a timelike strip contribute nothing in total, so if corner terms are
local and additive they must depend on orientation. Benincasa and Dowker introduced the action. Benincasa, Dowker and
Schmitzer computed the flat-diamond limit, and Buck, Dowker, Jubb and Surya showed that for flat intervals in every
dimension the limit is the volume of the joint. Sorkin introduced the smearing and the Lorentzian angles used here.
Moradi, Yazdi and Zilhão analysed fluctuations of the action through correlations between intervals; the bound here
instead uses add-one costs and applies to the smeared action.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Causal set and discrete quantum gravity researchers | Proved joint, corner and wall terms, the tangential growth law and exact flat formulas as benchmarks for simulations and proposed boundary terms | Two dimensions, one null chart; the wall result holds only in the embedded regime |
| People running causal-set simulations | Expected finite-density behaviour (the slow, non-monotone approach of lens values; the $\lambda^{1/4}$ growth near tangency) and a smearing scale at which one sample suffices | Quadrature values are floating point; the variance bound is not sharp |
| Researchers on boundary terms in gravity | A discrete action whose joint term is $\coth\theta$ rather than the Hayward term linear in the boost angle, with no extrinsic-curvature term | Concerns the mean of the BDG action in two dimensions only |
| Analysts and probabilists | Mellin-transform asymptotics for Poisson pair integrals with corners, tangencies and infinitely flat contacts | The geometry is two-dimensional with rectangular intervals |

## Why the problem matters

A discrete theory of spacetime has to give back general relativity in the continuum limit, and the action is where
that requirement bites: it weights each history in the sum over histories. The bulk part of the causal set action was
known to approximate the curvature integral, but a region's boundary carries terms too, and in two dimensions those
boundary terms carry essentially all the geometric information the action can see. Knowing exactly which boundary
features the discrete action measures, which it ignores and which make it diverge is a basic test of the proposal.
Before this release the joint law had been established only in flat examples, and nothing was known about what
happens when a joint angle closes.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or the GitHub release and check `MANIFEST.sha256`.
2. From the package root, with uv and Python 3.11, run the eleven commands listed in `README.md` (about two minutes on
   one CPU), for example `code/certify_constants.py --output results/constants.json`, which must print
   "ALL CHECKS PASSED". Every script exits non-zero on any failed check, also under `python -O`.
3. Compare each output with `results/` using `tools/compare_outputs.py`: byte for byte for the certificate, the strip
   check and the seeded sampling check; within declared per-file tolerances, below the quoted precision, for the
   floating-point quadrature tables. The GitHub CI repeats this on Linux and runs negative controls.
4. Read the proofs in the paper; `AI_INDEX.md` maps each claim to its location and its check.

## The most valuable next projects

1. Extend the coth-angle law to regions whose faces contain null pieces, including joints between a null and a
   spacelike face.
2. Determine the individual corner terms where timelike walls meet null or spacelike faces, and how they depend on
   orientation.
3. Find the coefficient and finite term for timelike walls in the isolated regime, where points outside the region are
   removed.
4. Find the sharp variance of the smeared action, and a central limit theorem.
5. Treat infinitely flat contacts outside the regularly varying class, and extend the analysis to higher dimensions,
   where intervals are no longer rectangles.

## What is in the evidence package

- The paper (LaTeX source and PDF, 18 pages, with the release DOI on the title page) and its figure.
- Nine Python programs (`code/`): the interval and rational certificate, the quadrature checks, the kinked-lens check,
  the exact strip, the tangency and flat-contact checks, the wall-acceleration check, the seeded sampling check and the
  figure script; their recorded outputs (`results/`), pinned requirements and `tools/compare_outputs.py`.
- `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`,
  `LICENSE.md` and `MANIFEST.sha256`; CI in `.github/workflows/replay.yml`.
