## Summary

**The picture.** Causal set theory is an approach to quantum gravity in which spacetime is replaced by a random sample
of events that remembers only which events can influence which. To compare such a sample with a smooth spacetime,
events are scattered at random with a fixed density (a "sprinkling"). The theory's version of the gravitational action,
the Benincasa–Dowker–Glaser action, is computed by counting small order intervals: pairs of related events with zero,
one or two events between them. In 2011 Benincasa, Dowker and Schmitzer found that on a flat two-dimensional causal
diamond the mean of this action comes out right, but that a single sample fluctuates more and more as the sample gets
denser.

**The question.** How large are those fluctuations, and does smearing tame them? Smearing is a device due to Sorkin:
thin the sample at random, keeping each event with probability $p$, and average the action over all such thinnings.
The earlier Evidence Press release [What the causal set action measures at a spacetime
boundary](/releases/causal-set-action-boundary-joints/) bounded the variance of the smeared action from above and
listed the sharp variance, and a central limit theorem, as an open problem.

**What this release shows.** Let $T$ be the expected number of events kept after thinning. On a flat diamond:

> **The variance of the smeared action grows like $[c_1p + T\,C(p)]\log T$, uniformly in the retention $p$. For the
> raw, unsmeared action this is $104\,T\log T$.**

- **When one sample is enough.** A single sample estimates the mean action exactly when $T^3\log T$ is small compared
  with $n^2$, where $n$ is the expected number of sampled events. Below that threshold the fluctuations vanish; above it
  they do not.
- **Always Gaussian.** The centred and scaled action is asymptotically normal for every choice of retention, with an
  explicit rate when $p$ stays away from zero.
- **Geometry.** The bulk coefficient $C(p)$ is the same on every curved region of the class studied. A spacelike
  boundary face changes the first-order term from $\log T$ growth to a constant times $\sqrt K$ times the proper
  length of the face, where $K = p\rho$ is the smearing density.
- **Slow approach.** The limits are reached very slowly. At $T = 16{,}384$ the variance is about $75.5\,T\log T$, not
  $104\,T\log T$; even at $T = 10^{24}$ the finite-density value is $98.85\,T\log T$.

**What this does not show.** The results are for two dimensions, Poisson sampling and a fixed geometry. Regions with
timelike boundaries, where intervals are cut by the boundary, are not treated; the timelike walls and their joints
studied for the mean in the boundary release remain open for the variance. The correction of order $T$ to the bulk
variance is only numerical, and the variance at a fixed number of events is not derived.

## Summary for specialists

Sample a region $D$ by a Poisson process of intensity $\rho$, thin with retention $p = K/\rho$, and let
$n = \rho V$, $T = KV$. The smeared action is $S_{\rho,K} = \mathbb{E}[S(Y)\mid X]$, with raw action
$S(X) = 2|X| - 4\sum_{x\prec y} w(k_{xy})$ (twice the normalisation of Benincasa, Dowker and Schmitzer). Put

$$c_1=\frac{26-32\log2}{3},\qquad r=\frac p2,$$

$$C(p)=r^2\left[\frac{12}{(1-r)^5}+\frac{16}{1-r}\right],$$

$$\kappa=\frac{24\pi^2-331+142\log2-48\log^22}{9},$$

$$C_\triangle=\frac{3\pi^{3/2}(369-256\sqrt2)}{80\sqrt2},$$

so that $\kappa = -2.0849266\ldots$ and $C_\triangle = 1.0278581364\ldots$

- **Theorem 1 (flat diamond).** Uniformly in $0 < p \le 1$, $\operatorname{Var}S_{\rho,K} \sim [c_1p + T\,C(p)]\log T$;
  $C(1) = 104$ and $C(p) = 7p^2 + O(p^3)$. The first Poisson projection satisfies
  $H_1(T) = c_1(\log T + \gamma) + \kappa + O((1+\log T)/T)$. The standardised action converges to $N(0,1)$.
- **Corollary 2 (recovery threshold).** $S_{\rho,K} \to 2$ in mean square, or in probability, exactly when
  $p^2T\log T \to 0$, that is $T^3\log T = o(n^2)$. At $T = b(n^2/\log n)^{1/3}$ the action converges in law to
  $N(2, 14b^3/3)$.
- **Theorem 3 (geometry and higher projections).** On every region of the class (intervals are full coordinate
  rectangles in one double-null chart; Lipschitz density bounded above and below),
  $\operatorname{Var}S_{\rho,K} = pH_1(T) + p^2T\log T\,[C(p)/p^2 + o(1)]$ uniformly in $p$, with $H_1 = O(\sqrt T)$,
  and the Gaussian limit holds for every retention sequence.
- **Theorem 4 (boundary coefficients).** On a curved null diamond $H_1(T) = c_1\log T + O(1)$. With spacelike faces
  of total proper length $\ell_{\rm sp} > 0$, $H_1(T) \sim (C_\triangle/\sqrt2)\,\ell_{\rm sp}\sqrt K$.
- **Corollary 5 (rate).** The Wasserstein distance to $N(0,1)$ is at most a constant times
  $\log T/\sqrt{pT} + (\log T)^{3/2}/(p\sqrt T)$, uniformly in $p$.

## Technical account

**Poisson projections.** The smeared action is a function of a Poisson sample, so its variance splits into a sum over
Poisson (chaos) projections, one for each number of inserted events: $\operatorname{Var}S_{\rho,K} = \sum_m p^m H_m(T)$.
Thinning with retention $p$ multiplies the $m$-th projection exactly by $p^m$. The $m$-th term $H_m$ measures how the
expected action changes when $m$ events are added together.

**The first projection.** Adding one event changes the action mostly near the corners of the diamond: the two temporal
tips and the two spacelike joints. Each corner contributes a local calculation, and their squares integrate to
$c_1\log T$. A Mellin transform sums the corner contributions exactly; the same computation gives the next constant
$\kappa$, in closed form, through Laplace transforms and Mellin–Plancherel.

**The higher projections.** For $m \ge 2$ the leading coefficients come from the interior, at a rate of $\log T$ per
unit volume. They sum to the bulk coefficient: $d_2, \ldots, d_7 = 7, 9.5, 12.25, 13.625, 13.375, 11.9375$, and the
total at $p = 1$ is $104$. The coefficient depends only on the local order, so it is the same per unit physical volume
on every curved region of the class. The high orders are controlled by moment bounds on random insertion costs.

**Gaussian limits.** When the bulk term dominates, a fourth-moment theorem on Poisson space gives the normal limit;
when the first projection dominates, a second-order Poincaré inequality does. Together they cover every sequence of
retentions, and the Poincaré inequality of Last, Peccati and Schulte gives the rate.

**Spacelike faces.** Near a spacelike face the first-order insertion cost decays over a layer of thickness about
$1/\sqrt K$. Integrating its square along the face gives the $\sqrt K$ law, with the constant $C_\triangle$ computed
from a triangular primitive by a Mellin transform and checked by direct spatial integration.

**Two scales, not one.** The crossover near $T^2 \asymp n$ decides which projection dominates the variance. The
threshold $T^3\log T \asymp n^2$ decides whether one sample estimates the mean. Both are approached at logarithmic
rates.

## Evidence, assurance and limitations

- **What is proved.** Theorems 1, 3 and 4, Corollaries 2 and 5, and the supporting propositions and lemmas are written
  proofs. The statements about finite sizes in Section 14 are numerical, not theorems.
- **How it was checked.** Internal AI-assisted review only: a Claude review panel covering five roles, a Codex
  (gpt-6-astra) adversarial review of the original that found no defect, one revision round that added the constant
  $\kappa$ and the Wasserstein rate, a Claude re-review and a Codex audit of the new and rewritten proofs. These are
  AI-assisted checks, not human peer review or independent reproduction.
- **Numerical checks.** Ten Python check scripts and a C++ sampler test the formulas at finite sizes. The closed form
  of $\kappa$ agrees with direct quadrature of the first projection: at $T = 64$ the difference is $1.9\times10^{-4}$
  and at $T = 4096$ it is $5.2\times10^{-10}$. The face constant agrees with direct spatial integration to about
  $4\times10^{-11}$. Exact rational checks confirm Brightwell's fixed-count mean $\mathbb{E}[S\mid N=k] = 2$.
- **Replay.** The publisher reran every check from a fresh copy with the scripts under `python -O` (CPython 3.12.11).
  Ten outputs were byte-identical; one differs only in a $10^{-14}$ quadrature column; the C++ permutation sample
  depends on the platform's random stream and agreed within its standard error. Deliberately altered checks failed.
  Continuous integration on Linux reruns the replay and compares under a declared tolerance.

Limits:

- Two dimensions, Poisson sampling, fixed geometry. Nothing here concerns four dimensions or a dynamical metric.
- Regions with timelike boundaries are excluded; their walls and joints remain open for the variance.
- The order-$T$ finite-size correction is only numerical: writing $\operatorname{Var}S_K = T(104\log T - \kappa_{\rm eff})$,
  the finite-density values give $\kappa_{\rm eff}$ of about 254, 277 and 285 at $T = 64$, $16{,}384$ and $10^{24}$.
- The variance at a fixed number of events is not de-Poissonised (Remark 8 gives what Poissonisation does give).
- This is an unrefereed candidate.

## Relationship to earlier work

Benincasa, Dowker and Schmitzer (2011) posed the question, computed the mean action of a flat diamond and the triangle
mean, and reported Brightwell's fixed-count mean. Benincasa and Dowker (2010) introduced the curvature estimator, and
Dowker and Glaser (2013) the operators behind the action in other dimensions. Moradi, Yazdi and Zilhão (2025) expressed
the variance through correlations between overlapping intervals and left its evaluation, starting with Minkowski
space, to future work. Dowker, Liu and Lloyd-Jones (2025) defined the smeared action used here and studied its mean
boundary and corner terms; Buck, Dowker, Jubb and Surya (2015) gave boundary terms for causal sets. Smearing goes back
to Sorkin (2009) and Aslanbeigi, Saravani and Sorkin (2014). Surya (2012) and Glaser and Surya (2013) studied
two-dimensional actions and smeared operators numerically.

The probabilistic tools are those of Last and Penrose (2011) and Last (2016) (Poisson chaos expansions), Last, Peccati
and Schulte (2016) (second-order Poincaré inequalities) and Döbler, Vidotto and Zheng (2018) (fourth-moment theorems);
surface-order scaling follows Yukich (2015). On a fixed number of points the interval counts are boxed mesh patterns of
a permutation, whose means Kitaev, Qiu and Xu study; Chen, Pach, Szegedy and Tardos bound a related variance. These
concern constituent counts and a different sampling law.

Two Evidence Press releases are the starting point. [What the causal set action measures at a spacetime
boundary](/releases/causal-set-action-boundary-joints/) proves the mean boundary and joint terms and an upper bound on
the variance; this release answers its open problem for regions without timelike boundaries. [How precisely does causal
order determine curvature?](/releases/causal-order-curvature-precision/) proves the pointwise variance law at a marked
event; integrating that law formally reproduces the first part of $C(p)$, while this release proves the integrated law
and accounts for correlations between events (Remark 6).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Simulators | Choose density and smearing so one sample estimates the action | Two dimensions; Poisson sampling; no timelike boundaries |
| Causal-set theorists | Exact variance coefficients and a Gaussian limit to compare with data | Finite-size values approach the limits slowly |
| Probabilists | A worked Poisson-chaos analysis of interval counts, with thinning | Fixed geometry; fixed-count variance open |

## Why the problem matters

An action is used inside a path integral, where every sample is weighted by it. If a single sample's action is far
from its mean, a sum over causal sets can be dominated by fluctuations rather than by geometry. Knowing the size of
the fluctuations, and exactly how much smearing removes them, tells simulators what density and smearing scale make a
single sample reliable, and how far finite simulations sit from the asymptotic law.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or GitHub and read `README.md`, then `manuscript.pdf`.
2. From the root of the package, with Python 3.12 and a C++17 compiler, run:

   ```
   PYTHONOPTIMIZE=1 uv run \
     --no-project --python 3.12 \
     --with numpy==2.3.5 \
     --with scipy==1.17.0 \
     --with mpmath==1.3.0 \
     --with matplotlib==3.10.8 \
     python3 -I code/replay.py OUTDIR
   ```

3. This regenerates every file in `checks/` (about four minutes, mostly `first_constant.txt`). Every check script exits
   nonzero on failure, also under `python -O`.
4. Compare with `python3 tools/compare_checks.py checks OUTDIR`; the script states the comparison policy.

These checks test the formulas at finite sizes. The asymptotic statements rest on the written proofs.

## The most valuable next projects

1. **Timelike boundaries.** Extend the variance law to regions with timelike walls and their joints.
2. **Finite-size correction.** Prove the order-$T$ correction to the bulk variance and its coefficient.
3. **Fixed count.** De-Poissonise the variance at a fixed number of events.
4. **Higher dimensions.** Carry the projection analysis to the four-dimensional action.

## What is in the evidence package

The manuscript (`manuscript.pdf`, 28 pages, and `manuscript.tex` with its section files; the AI-use statement is the
paragraph "Data and authorship" in Section 15), the figure `diamond-variance.pdf`, ten Python check scripts and the
C++ sampler `code/permutation_check.cpp` with `code/replay.py`, `code/make_figure.py`, recorded outputs in `checks/`,
pinned `requirements.txt`, `tools/compare_checks.py`, `README.md`, `AI_INDEX.md` (claims and evidence map),
`REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `.zenodo.json`,
`LICENSE.md`, `MANIFEST.sha256` and the CI workflow.
