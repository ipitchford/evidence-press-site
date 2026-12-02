## Summary

Causal set theory is one approach to quantum gravity. It replaces spacetime by a random scatter of events that
remembers only which event can influence which. A smooth spacetime corresponds to scattering events at random with a
fixed density, a process called **sprinkling**; the typical spacing between events is the discreteness length $\ell$.

If black-hole entropy counts tiny units of horizon area, it should be possible to count something in this scatter that
measures the area of a horizon. Barton and co-authors (2019) found such a count. A **horizon molecule** is an event just
outside the horizon whose only successors before a chosen moment of time (a "slice") lie inside the horizon. On average,
the number of molecules is proportional to the area where the horizon meets the slice.

But nature gives one causal set, not an average. Barton and co-authors asked whether a single random realisation is
enough, and left the question open. Homšak and Veroni (2024) then simulated black holes and found that the next-order
"curvature correction" to the count had the opposite sign to the value obtained from the published constants.

> **The sign puzzle in black-hole causal-set simulations came from a missing area factor.**

This release answers the single-realisation question and accounts for the sign puzzle:

- **One realisation suffices for the area.** Given which side of the horizon and of the slice each event lies on, the
  molecule counts from one causal set estimate the area, with a relative error that shrinks as the discreteness gets
  finer. The counts are jointly Gaussian in the limit, with a universal covariance. In four dimensions the area
  estimate from single links has a standard deviation of about $2.60\,\ell\sqrt{A}$ for a cut of area $A$.
- **Curvature is harder.** In four dimensions the noise in any count contrast that cancels the area is as large as the
  curvature signal, however fine the discreteness, so the curvature contrast proposed by Barton and co-authors never
  settles. Averaging over all random thinnings of the same causal set, which can be computed exactly from the order,
  gives a smoothed statistic that recovers the integrated curvature consistently. In the new simulations on a flat
  slice its standard deviation is about a quarter of the curvature signal, against about twice the signal for the raw
  contrast.
- **Only two of three curvature combinations can be read off** from the mean counts, in every dimension.
- **The published first-order constants omit how the area of the horizon cut changes along its normals.** Restoring
  this factor multiplies the expansion coefficient by seven and changes the slice-curvature coefficients. On the
  Schwarzschild slice simulated by Homšak and Veroni, the predicted link coefficient becomes $+0.38945$ instead of
  $-0.0558$, consistent with their fitted $0.4 \pm 0.2$.
- **New simulations agree.** Direct sprinklings at an expanding light front exclude the published constants and agree
  closely with the corrected ones on a flat slice, and to within a few per cent, with some tension in the higher
  counts, on a curved slice.

The results concern Poisson sprinklings of a fixed spacetime with known horizon and slice labels. They do not find a
horizon in an unlabelled causal set, and they do not derive black-hole entropy.

## Summary for specialists

Let a causal horizon meet a spacelike slice $\Sigma$ in a regular cut $J$ of area $A$, in spacetime dimension
$d \ge 3$, and let $H_n$ count Barton $n$-molecules in a Poisson sprinkling of density $\rho = \ell^{-d}$. Write
$m = d - 2$. Under the localisation and global-control hypotheses (H1)–(H2) stated in the paper, and using the causal
order together with the horizon and slice labels of each event:

1. **Fluctuation theorem (Theorem 1).** As $\ell \to 0$,

   $$\ell^m\,\mathbb{E} H_n \to A\,a_n,$$

   $$\ell^m \operatorname{Cov}(H_i, H_j) \to A\,S_{ij},$$

   with $S$ a universal positive-definite matrix, and $\ell^{m/2}(H - \mathbb{E}H)$ converges to a centred Gaussian
   with covariance $AS$. So $\ell^m H_n / a_n$ estimates $A$ in mean square. In $d = 4$,
   $(S_{11}, S_{12}, S_{22}) = (0.20282, 0.00854, 0.10177)$, the area estimate from $H_1$ has standard deviation about
   $2.60\,\ell\sqrt{A}$, and the contrast $\ell(H_1/a_1 - H_2/a_2)$ has standard deviation about $4.19\sqrt{A}$.
2. **Raw curvature contrasts (Proposition 1).** For weights $w$ with $\sum_n w_n a_n = 0$, the contrast
   $T_\ell = \ell^{m-1}\sum_n w_n H_n$ has mean $C_w + O(\ell)$, where $C_w$ is the curvature target, and

   $$\operatorname{Var} T_\ell \sim A\,(w^\top S w)\,\ell^{d-4}.$$

   It is consistent for $d \ge 5$; at $d = 4$ it converges in law to a Gaussian with positive variance
   $A\,w^\top S w$; at $d = 3$ it leaves every bounded interval with probability tending to one.
3. **Smoothed statistic (Theorem 2, Corollary 1, Proposition 2).** Let $U$ be the conditional mean of the counts under
   independent $p$-thinning, computed exactly from the order, at smoothing length $h = (p\rho)^{-1/d}$. As $h \to 0$
   and $p \to 0$, the smoothed contrast $h^{m-1}\sum_n w_n U_n$ has variance asymptotic to $A B_w/(\rho h^4)$ and a
   Gaussian limit. For the two-count contrast $w = (1/a_1, -1/a_2)$ in $d = 4$, $B_w = 0.659255$, about $1/27$ of
   $w^\top S w = 17.52$. The statistic recovers the integrated curvature consistently when $h \to 0$ and
   $\rho h^4 \to \infty$.
4. **Rank (Theorems 3 and 4).** Through first order the means of all counts determine exactly the area and the
   integrals of

   $$K_{11} + \tfrac{2d+5}{d+2}\,\Theta,$$

   $$K_\parallel - \tfrac{d+4}{d+2}\,\Theta;$$

   in $d = 4$ every count is blind to the direction $(-13, 8, 6)$ in $(K_{11}, K_\parallel, \Theta)$, and the lost
   direction is realised by explicit geometries. The two separate estimators have asymptotic variance constants
   $1330$ and $2205$ (correlation $0.97$), against $0.659$ for the two-count contrast, so at moderate densities only
   the two-count contrast is accurately determined.
5. **Correction (Section 6).** The first-order constants of Barton et al. omit the tube density of the normal planes,

   $$1 + s\,\mu(\alpha) + O(s^2),$$

   which records the change of tangential area along the normals to the cut. The factor is dropped when their
   Florides–Synge coordinates are replaced by Riemann normal coordinates before their Eq. (4.22); their
   Eqs. (4.16)–(4.17) and the integration over the cut are right. With it restored, the null-expansion coefficient is
   multiplied by seven for every $n$; the coefficients of $K$ and $K_{11}$ change while their sum, the total coefficient
   of $K_{11}$, is unchanged; and for single links the corrected values are $c\,(-21/50,\ 0,\ -7\sqrt{2}/20)$ with

   $$c = \frac{\Gamma(3/4)}{4(\pi/3)^{3/4}}.$$

   Dropping the factor reproduces all nine printed constants. On the Schwarzschild slice $t^* = 0$,
   $K_{11} = 3\sqrt{2}/(16M)$ and $K_\parallel = -\sqrt{2}/(2M)$, and the link coefficient is $c_1 = +0.38945$, against
   $-0.0558$ from the published constants; the predicted $H_2$ and $H_3$ coefficients are $+0.15995$ and $+0.08822$.

## Technical account

**Counting and correlations.** Each molecule is anchored at an event just outside the horizon. Whether an anchor
scores depends only on how many sprinkled events fall in its future cone, capped by the slice, and on which side of
the horizon they lie. The Mecke formula for Poisson processes gives the exact mean and covariance of the counts as
integrals over single anchors and pairs of anchors. Rescaling by the discreteness length, the relevant region shrinks
to a flat cone at almost every point of the cut, which is why the covariance constants are universal. In four
dimensions they are evaluated by integrating the overlaps of pairs of truncated cones.

**Positivity and the Gaussian limit.** The covariance matrix $S$ is positive definite: a variance lower bound, from
the effect of inserting one point, shows that no combination of counts, even one that cancels the area, is free of
noise. The Gaussian limit follows from bounds on all higher cumulants (Janson's criterion for sums with a dependency
graph), after truncating anchor depth and splitting the cut into small cells that interact only with nearby cells.

**Why curvature needs a second length scale.** The curvature correction is smaller than the area term by a factor
$\ell/\sqrt{A}$. A count contrast that cancels the area keeps noise of relative order $\ell^{(d-4)/2}$ against that
signal, so $d = 4$ is exactly critical. Thinning the causal set, that is, keeping each event independently with
probability $p$, coarsens it to density $p\rho$ and smoothing length $h$. Averaging over all thinnings can be done
exactly from the order and the labels, without drawing random subsets. The Poisson chaos decomposition of Last and
Penrose writes the variance of this average as a sum over orders weighted by powers of $p$; as $p \to 0$ the first
term, given by the response of the count to one inserted event, dominates. In four dimensions, for the two-count
contrast of Barton et al., the average has about $p/27$ of the variance of the same contrast computed on one random
thinning ($p B_w$ against $w^\top S w$, with $B_w \approx 0.659$ and $w^\top S w \approx 17.52$).

**The missing factor.** Barton et al. write the expected count as a surface integral over the cut of a local integral
over the normal plane. In their Florides–Synge coordinates the volume element of the normal plane carries a linear
correction, the tube density, which records how the area of nearby cuts changes along the normal directions.
Replacing these coordinates by Riemann normal coordinates centred at one point drops that linear term. An exact
calculation on an expanding null sphere in Minkowski space, where the anchor measure per unit area is exactly
$(1 + x/R)^2$, isolates the effect: the integrated expansion coefficient is seven times the cap-only value for every
$n$, and the single-link slope is $-0.207157$ against $-0.029594$ from the published constants.

What is classical: Poisson calculus, stabilisation theory for surface-order functionals, the chaos expansion and the
cumulant central limit theorem. What is new: the covariance constants and their positivity for area-cancelling
contrasts, the critical role of $d = 4$ for curvature, the thinned estimator, the rank statement and the correction.

## Evidence, assurance and limitations

- **Proofs.** Every universal statement rests on the written proofs. The check that hypothesis (H1) holds for general
  horizons is given as a sketch; a short slab of the Schwarzschild exterior is covered by (H2a), while the full
  exterior is not covered by (H2b).
- **Exact checks.** An exact SymPy script reproduces all nine printed constants of Barton et al. from their own volume
  expansions without the tube density and gives the corrected table with it. Exact scripts give the Schwarzschild
  coefficients, the rank-three minor $307/11440000$, the sevenfold identity and the thinning identity on an
  eight-point causal set.
- **Noise constants.** Integration of the cone overlaps gives $S$. Independent planar sprinklings agree as a coarse
  check, with $S_{12}$ about 2.3 standard errors above the integral when three runs are pooled; one of the runs was made
  after seeing the discrepancy and is labelled as such. The integral is treated as the reference value.
- **New simulations.** Direct sprinklings at an expanding null sphere in four-dimensional Minkowski space, on a flat
  slice and on a curved (hyperboloid) slice. Fitted first-order coefficients of the smoothed counts $U_n(1/4)$, with
  the corrected and the published predictions:

  **Flat slice**

  | $n$ | Fitted, $U_n(1/4)$ | Corrected / published |
  |---|---|---|
  | 1 | −0.2084 ± 0.0020 | −0.2072 / −0.0296 |
  | 2 | −0.1650 ± 0.0012 | −0.1640 / −0.0234 |
  | 3 | −0.1359 ± 0.0008 | −0.1350 / −0.0193 |

  **Hyperboloid slice**

  | $n$ | Fitted, $U_n(1/4)$ | Corrected / published |
  |---|---|---|
  | 1 | −0.4240 ± 0.0082 | −0.4117 / −0.1062 |
  | 2 | −0.3026 ± 0.0050 | −0.2924 / −0.0702 |
  | 3 | −0.2353 ± 0.0038 | −0.2308 / −0.0538 |

  On the flat slice every fit (raw counts, $p = 1/2$ and $p = 1/4$) agrees with the corrected constants within 1.2
  standard errors and excludes the published ones by at least 23. On the curved slice the published constants are
  excluded by at least 9 standard errors; $n = 1$ agrees within 1.5 and the raw-count fits within about 2, while the
  smoothed $n = 2, 3$ fits lie 1.2 to 3.5 standard errors below the corrected prediction. A fit with an added quadratic
  term does not remove this offset, and its source is not identified. The flat-slice runs were stopped early under
  machine load after interim fits had been inspected; the curved-slice realisation counts were fixed before analysis.
- **The curvature statistic on single realisations.** On the flat slice the raw contrast has a standard deviation of
  about 1.9 to 2.0 times its target at every radius from $10\ell$ to $40\ell$, as predicted (2.07); the smoothed
  contrast at $p = 1/4$ has about 0.24 to 0.25 times its target, with its mean rising from 0.90 to 1.01 of the target
  as the sphere grows.
- **Schwarzschild comparison.** The means of Homšak and Veroni's simulations were read from the vector drawing commands
  of two figures in their public archive (identified by SHA-256); their individual sprinklings are not public. Under the
  published weights the refit gives $0.385 \pm 0.173$, compatible with the corrected value and, more weakly, with the
  earlier one. Treating the plotted spread as a per-sprinkling standard deviation gives $0.385 \pm 0.012$, within half
  a standard error of $+0.38945$. The comparison is retrospective, and the correction was sought because of their sign
  discrepancy.
- **Assurance.** Internal AI-assisted review only: a five-role Claude review panel; an AI-assisted adversarial review
  of the original manuscript, an audit of the revised material and a targeted recheck of the simulation fix by Codex
  (gpt-6-astra); one revision round with extensions; a re-review and proof audit; and clean replays with negative
  controls. This is not external peer review, independent reproduction or formal verification.
- **Limits.**
  - Poisson sprinklings of a fixed spacetime; a spacelike slice; a regular cut; known horizon and slice labels.
  - No horizon is located in an unlabelled causal set; null slices, creases in the cut, an unregulated infinite past
    and dynamical causal-set ensembles are not covered.
  - The area law is kinematical; no black-hole entropy is derived.
  - The curvature estimator needs large sizes in practice. Separating the two measurable curvature combinations is
    consistent only asymptotically: their estimators have variance constants about 1330 and 2205 (correlation 0.97)
    against 0.659 for the two-count contrast, so at moderate densities only the two-count contrast is accurately
    determined.
  - The Schwarzschild comparison is retrospective and uses figure-reconstructed means; the new simulations test the
    constants in flat spacetime.
  - Unrefereed candidate.

## Relationship to earlier work

Barton, Counsell, Dowker, Gould, Taylor and Jubb defined horizon molecules, proved the mean area law, built the
first-order framework and asked the single-realisation question; this release answers that question. Their
Eqs. (4.16)–(4.17) are right; the area factor is omitted in the coordinate replacement before their Eq. (4.22), and
restoring it keeps the rest of their framework. Homšak and Veroni made the first Schwarzschild simulations, found the
sign discrepancy and published their code and figures, which made the retrospective comparison possible; they also
mention an unpublished study by N. Tananitaporn that found a discrepancy in the expansion correction for a dynamical
horizon, for which the sevenfold factor is a candidate explanation that this release does not test. Dou and Sorkin
proposed counting links across a horizon. The smoothing length is a second length scale in the spirit of the nonlocal
operators of Sorkin and of Benincasa and Dowker. Machet and Wang showed that null slices bring nonlocal contributions
to the mean, which is why the slice here is spacelike. The probabilistic tools are those of Last and Penrose (chaos
expansion), Janson (cumulant central limit theorem) and the stabilisation theory of Yukich and of Lachièze-Rey,
Schulte and Yukich.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers simulating causal sets and black-hole horizons | Size simulations of horizon-molecule counts from the covariance constants; compare fitted curvature corrections with the corrected first-order constants | Known horizon, spacelike slice and Poisson sprinkling of a fixed spacetime; residual tension in the higher counts on the curved slice |
| Researchers on black-hole entropy in discrete gravity | A single-realisation area law for horizon molecules, and the corrected Schwarzschild link coefficient | Kinematical: no entropy derivation and no physical ensemble of causal sets |
| Researchers recovering geometry from causal order | A consistent curvature estimator on one causal set, and a proof that only two curvature combinations are visible to these counts | Needs large sizes; the third curvature direction is invisible at first order |
| Probabilists | Surface-order covariance constants, positivity and a cumulant central limit theorem for a geometric Poisson functional, with an exact thinning identity | Constants computed for $d = 4$ by quadrature; the hypothesis check for general horizons is a sketch |

## Why the problem matters

If causal set theory explains black-hole entropy by counting, the count must work on the one causal set that nature
provides, not only on average. Before this work no variance theorem for horizon molecules was known, no curvature
estimator was known to be consistent on one realisation, and a published simulation disagreed in sign with the
predicted curvature correction. The fluctuation theorem settles the first point, the thinned statistic the second, and
the restored area factor the third, so simulations and theory can now be compared on the same footing.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or the GitHub release and check `MANIFEST.sha256`.
2. From the package root, with uv, define
   `W() { uv run --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with sympy==1.14.0 python3 -I -B -O "$@"; }`
   and run `W code/barton_coefficients.py`, `W code/schwarzschild_check.py` and the other commands listed in
   `README.md`; the long quadratures and the C++ simulations are documented there with their archived outputs and
   seeds. Exact scripts exit non-zero on any failed check, also under `-O`.
3. Compare each output with `results/` using `tools/compare_outputs.py` (byte for byte first; non-float tokens exact;
   declared float tolerances in `ENVIRONMENT.txt`). GitHub CI repeats this on Linux and runs negative controls.
4. Read the proofs; `AI_INDEX.md` maps each claim to its location and its check.

## The most valuable next projects

1. A prospective Schwarzschild simulation of the $H_2$ and $H_3$ counts grouped by their outside anchor, testing the
   predicted coefficients $+0.15995$ and $+0.08822$.
2. Find the source of the residual curved-slice tension in the higher smoothed counts, for example by larger spheres or
   a second-order calculation.
3. Locate a horizon, or estimate its area, from an unlabelled causal set.
4. Extend the fluctuation theory to null slices, where the mean already has nonlocal contributions.
5. Rates of normal approximation for the counts, and corrected first-order constants in general dimension.

## What is in the evidence package

- The paper (LaTeX source and PDF, 22 pages, with the version and DOI on the title page and a dated correction note) and
  its two figures.
- Python check scripts and two C++ simulation programs (`code/`), one-row-per-realisation simulation data and the
  figure-reconstructed Schwarzschild means (`data/`), and their recorded outputs (`results/`), with pinned requirements.
- `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `PRIOR_ART.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`,
  `refs.bib`, `CITATION.cff`, `LICENSE.md`, `tools/compare_outputs.py` and `MANIFEST.sha256`; CI in
  `.github/workflows/replay.yml`.
