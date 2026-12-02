## Summary

Causal-set theory is one approach to quantum gravity. It replaces spacetime by a random scatter of events that records
only which events can influence which others. To compare such a set with a smooth spacetime, events are scattered at
random ("sprinkled") with a density $\rho$, and each pair inherits the causal order of the continuum.

A standard tool, the causal-set **wave operator** (d'Alembertian), picks an event and looks at the layers of events just
below it: layer $r$ holds the events with exactly $r$ other events between them and the chosen one. It forms a signed,
weighted sum of a field over these layers. Averaged over many random scatters it gives the usual continuum wave
operator, and applied to a constant field it gives an estimate of the **curvature** of spacetime. But a physicist has
one causal set, not an average, and on one set the value is noisy: the signed sum is right on average only through
cancellations between layers, and events far down the light cone can sit in the first few layers. Sorkin introduced a
smeared version with an intermediate length scale, found in simulations that its noise falls like one over the square
root of the number of events when that scale is fixed, and remarked in 2007 that it should be possible to estimate the
noise analytically. Later work studied the mean, the integrated action and simulated fluctuations; the paper found no
analytic variance for the pointwise operator in that literature.

This release computes it, in two spacetime dimensions, at a fixed event of a fixed causal diamond:

> **On one sprinkling, the wave operator applied to a constant field has variance $96(2-p)^{-5}\,(K^3/\rho)\log(KV)$ to leading order.**

Here $K$ is the smearing density (one over the smearing area), $p = K/\rho$ is the fraction of events kept in the
smearing, and $V$ is the volume of the diamond. The curvature estimate is $-2$ times this operator, so its variance is
four times as large.

- **The size of the noise.** For a field $\phi$ with $\phi(x) \ne 0$ at the chosen event $x$, the variance is
  $96(2-p)^{-5}\phi(x)^2 (K^3/\rho)\log(KV)$ to leading order as $KV$ grows, and the error is Gaussian in the limit, for
  every smearing fraction $0 < p \le 1$. Without smearing the noise grows with the density. At a fixed smearing scale
  its standard deviation falls like $\rho^{-1/2}$, confirming Sorkin's observation.
- **When the standard curvature estimator works.** For smooth geometries it converges to the true curvature exactly
  when $K^3\log(KV)/\rho$ tends to zero.
- **Refinements for honest error bars.** For the constant field, Gaussian error bars are only logarithmically accurate,
  and this is sharp without smearing. A second-order constant, $0.187$, makes the formula accurate to a few per cent at
  realistic sizes. Fields that vanish at the event follow separate laws, one of them not Gaussian. The release also
  gives the curved-space bias, and shows that removing its leading terms with three smearing scales costs about $9.65$
  times the variance.
- **Is the noise unavoidable?** No. Given the whole order of the diamond, the marked event and the density, the
  curvature can be estimated at the best rate that full coordinates would allow, for densities in a fixed smoothness
  class. The estimator uses two auxiliary events to read off coordinate ranks from the order alone.

## Summary for specialists

Fix a smooth two-dimensional causal diamond with null coordinates $(u, v) \in [0, 1]^2$ increasing into the past,
metric $-2m\,du\,dv$, and the observation event $x$ at the future tip; sprinkle a Poisson process of density $\rho$ and
let the layer $k_y$ be the number of points strictly between $y$ and $x$. With $p = K/\rho$ and $q = 1 - p$,

$$f_p(r) = q^r - 2pr\,q^{r-1} + p^2\tbinom{r}{2}q^{r-2},$$

$$B\phi(x) = -2K\phi(x) + 4Kp\sum_y f_p(k_y)\,\phi(y)$$

(Sorkin's Eqs. 7 and 7a; the $p$-thinning average of Aslanbeigi, Saravani and Sorkin). Write $T = KV$ in flat space
($KV_0$ on curved diamonds) and $\mathcal{Q} = \Box - R/2$.

- **Theorem 1.** For Lipschitz $\phi$ with $\phi(x) \ne 0$, as $T \to \infty$ with $0 < p \le 1$,

  $$\operatorname{Var}(B\phi) \sim \frac{96\,\phi(x)^2}{(2-p)^5}\,\frac{K^3}{\rho}\,\log T,$$

  and the standardised error converges to $\mathcal{N}(0, 1)$.
- **Corollary 2 (regimes).** Unsmeared ($p = 1$): $\operatorname{Var}(B1) \sim 96\rho^2\log(\rho V)$. Fixed $K$ on a
  fixed diamond: $\operatorname{Var}(B\phi) = O(K^3/\rho)$, and for the constant field in flat space
  $\rho\operatorname{Var}(B1)/K^3 \to c(KV)$ with $c(T) = 3(\log T + \beta) + o(1)$. On flat diamonds at fixed $K$ and
  $\rho$ the variance grows like $\log V$: without an infrared cutoff it is unbounded. With $n = \rho V$ and $T = n^a$,
  $0 < a \le 1$, the variance vanishes exactly when $a < 1/3$.
- **Corollary 3 (consistency criterion).** For $C^4$ data with $\phi(x) \ne 0$, $B\phi \to \mathcal{Q}\phi(x)$ in
  probability if and only if $K^3\log T/\rho \to 0$; in particular for the curvature estimator $\hat R = -2B1$. This
  concerns these estimators, not what the order can reveal (Theorem 12).
- **Proposition 4 (Berry–Esseen).** Constant field, flat diamond: Kolmogorov distance at most
  $C\bigl((p/\log T)^{1/2} + e^{-cT}\bigr)$, uniformly in $p$; at $p = 1$ the statistic is lattice-valued and the order
  $(\log T)^{-1/2}$ cannot be improved.
- **Proposition 5 (second order).** Constant field, $p \to 0$ with $p\log T \to 0$:
  $\operatorname{Var}(B1) = 3(K^3/\rho)(\log T + \beta + o(1))$, where

  $$\beta = \gamma + \log 2 - \tfrac{13}{12} = 0.18702951\ldots$$

- **Theorem 6 and Propositions 7–8 (exceptional fields).** For $\phi(x) = 0$ the logarithm disappears: the variance is
  set by the null-trace energy of $\phi$ on the two past null rays, with a non-Gaussian Poisson-integral limit when $p$
  tends to a positive constant; fields vanishing on both rays have a third law. For $C^4$ data, $B[\phi - \phi(x)]$
  estimates $\Box\phi(x)$ without the $\log T$ noise. Distinct events are asymptotically independent.
- **Theorems 9–10 and Remark 11 (bias and its correction).** For $C^6$ data,
  $\mathbb{E}B\phi = \mathcal{Q}\phi(x) + (\log T/K)\,\mathcal{C}(\phi, g)(x) + O(1/K)$ with

  $$\mathcal{C} = \tfrac12\Box^2\phi - \nabla_a(R\nabla^a\phi)$$

  $$\qquad + \bigl(\tfrac14R^2 - \tfrac13\Box R\bigr)\phi.$$

  Across smearing scales $K_i = r_iK$ on one sprinkling, the limiting covariance is
  $C_{ij} = 96(r_ir_j)^4/(r_i + r_j)^5$. The three-scale combination $B_{K/4} - 4B_{K/2} + 4B_K$ has bias
  $O(\log K/K^2)$ and variance multiplier $156361541/5400000 \approx 28.96$, about $9.65$ times the single-scale
  value $3$.
- **Theorem 12 (curvature from the order alone).** Given the sprinkled order on the whole diamond, the marked tip,
  $\rho$ and the class constants, the minimax squared error for $R(x)$ over positive $C^s$ chart densities ($s > 2$) is
  of order $\rho^{-(s-2)/(s+1)}$; the lower bound holds even if every point's coordinates are observed. Under absolute
  loss the rate is $\rho^{-(s-2)/(2s+2)}$.
- **Propositions 13–14.** For even integer $s \ge 4$, extrapolated smeared operators attain this rate up to logarithms
  (resting on Theorem 9(b), proved as a detailed outline). An unmarked target at labelled quantiles is not identifiable
  from the order.

## Technical account

The exact law comes from one observation. In a flat diamond, given the number of sprinkled points, sort them by one
null coordinate. A point's layer is then the number of earlier points with a smaller second coordinate, and these
"sequential ranks" are independent: the $j$-th is uniform on $\{0, \dots, j-1\}$. This is the classical independence of
the inversion table of a random permutation, and the individual layers are Gnedin's planar $k$-records. It turns the
noisy signed sum into a sum of independent terms with an exact law and an explicit characteristic function. The exact
mean, $\mathbb{E}B1 = 2K(T-1)e^{-T}$, reproduces Zwane's finite-diamond boundary term, and the exact variance involves the
constant

$$\sum_r f_p(r)^2 = \frac{6}{p(2-p)^5},$$

which produces the factor $96(2-p)^{-5}$.

Curved diamonds and varying fields are handled by coupling a curved sprinkling to a flat one and bounding the
difference with a thinning inequality for Poisson functionals, together with Mecke and Poincaré bounds and first-chaos
computations (Last and Penrose). The bias comes from expanding the density, the interval volume and the field near the
tip in normalised null coordinates and integrating against the averaged layer kernel.

For the second half, the problem reduces to density estimation: in two dimensions the scalar curvature at a point is
unchanged by separate reparametrisations of the two null coordinates, so it is a functional of the planar sprinkling
density and its derivatives up to second order at a corner. The exponent $(s-2)/(2s+2)$ for such a second derivative
is classical (Stone 1980). Tian's 2026 preprint obtains the same exponent for the curvature at a fixed marginal-volume
coordinate from paired ranks in two labelled null directions, and does not assume recovery from the partial order
alone. The new step here is that the bare order already suffices at a marked tip. Two incomparable sprinkled events
cut three regions out of the past of the tip, all recognisable from the order. Comparing a point near the tip with
reference points in the two side regions measures its rank along one null axis at a time. Sample splitting, a
Dvoretzky–Kiefer–Wolfowitz calibration, kernel derivative estimates and clipping then give the optimal rate; a
two-point argument gives the matching lower bound, even with coordinates.

## Evidence, assurance and limitations

- **Proofs.** Every asymptotic and universal statement rests on the written proofs in the paper. Theorem 9(b), the
  uniform bias expansion, is proved as a detailed outline; Proposition 13 rests on it, and Theorem 12 does not.
- **Checks.** Nine Python scripts check the finite and numerical ingredients. Enumerating every permutation of up to
  seven points reproduces the exact law at $p = 1$, $1/2$ and $1/5$ (at $p = 1$ with seven points the signed layer sum has
  mean $1/2$ and variance $1233/140$). At $p = 1/2$ the variance increment between 1000 and 2000 points, divided by
  $\log 2$, is $6.31871$ against the limiting $6.32099$. For the constant field, the exact finite law gives a standard
  deviation of $1.33207$ for Sorkin's 512-point benchmark, against his simulated $1.32$, and at fixed $K$ it falls by a
  factor close to $2^{-1/2}$ each time the number of points doubles. The constant $\beta$ is confirmed to 30 digits.
  Against exact Poisson-mixture variances, the ratio of exact to leading variance is $1.137$, $1.068$, $1.043$ and
  $1.027$ at four sizes, and $1.043$, $1.026$, $1.0026$ and $1.0003$ with the second-order term. The bias-correction
  multiplier $156361541/5400000$ is verified in exact arithmetic.
- **The order-only estimator.** A reference implementation checks the rank-extraction rule (120 rank pairs across all
  six-point orders; 5,328 integer ranks on seeded samples; relabelling invariance). These test the comparison rule,
  not accuracy. With its theoretical bandwidth on flat sprinklings (true curvature zero) it returns its clipping bound
  $\pm 440$ in a third of 24 runs at $\rho = 800$ (root-mean-square error 254) and in 7 of 12 runs at $\rho = 3200$.
  Theorem 12 is an asymptotic statement, and this estimator is a device for identifying the rate, not a practical
  method at simulation sizes.
- **Assurance.** Internal AI-assisted review only: a five-role Claude review panel; an AI-assisted adversarial review
  of the original manuscript and a later proof audit by Codex (gpt-6-astra); one revision round with extensions; a
  re-review and proof audit; and clean replays with negative controls. No correctness issue remains open. The three
  passages about Tian's preprint were checked against the preprint itself. This is not external peer review,
  independent reproduction or formal verification.
- **Limits.**
  - Two spacetime dimensions; one fixed diamond with a marked tip.
  - Sampling noise of a sprinkling on a fixed background, not quantum fluctuations of the metric.
  - Nothing is claimed about the operator summed over an unbounded past (its pointwise variance is unbounded in two
    dimensions), about higher dimensions, or about the integrated causal-set action.
  - The constant $\beta$ and the Berry–Esseen order are proved for the constant field; other fields have a
    field-dependent second-order term.
  - The rate-optimal order-only estimator is an asymptotic device: at the simulated densities its output is set mainly
    by its clipping bound.
  - The near-optimality of extrapolated smeared operators (Proposition 13) rests on a bias expansion proved as a
    detailed outline.
  - The smoothness class in Theorem 12 is a class of chart densities, not a diffeomorphism-invariant class of metrics.
  - Unrefereed candidate.

## Relationship to earlier work

Sorkin defined the smeared operator, simulated its fluctuations in a two-dimensional diamond and remarked that an
analytic estimate should be possible; this release gives it in two dimensions, and its exact finite law agrees with
his simulated constant-field value to about one per cent. Benincasa and Dowker introduced the curvature estimator,
and Dowker and Glaser studied its generalisations to other dimensions; Corollary 3 is the consistency criterion for
it. The operator is the thinning average of Aslanbeigi, Saravani and Sorkin, who, like Johnston, discussed the damping
of fluctuations and left an analytic treatment open. The flat logarithmic term in the bias is Johnston's and
Belenchia, Benincasa and Liberati's; the finite-diamond boundary term is Zwane's. Moradi, Yazdi and Zilhão decomposed
the fluctuations of the integrated action, which these pointwise results do not determine. Boguñá and Krioukov showed
that the mean can depend on the order of the large-density and infrared limits, and built a different, local
order-based operator. On the estimation side the exponent is classical (Stone). Tian's 2026 preprint attains it for
the curvature at a fixed marginal-volume coordinate from paired ranks in two labelled null directions, without
assuming recovery from the partial order alone; Theorem 12 shows that the bare order with a marked tip loses nothing
in rate.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers simulating causal sets | Choose the smearing scale and attach honest error bars to wave-operator and curvature estimates on one sprinkling, using the exact variance, the second-order constant and the consistency criterion | Proved for one fixed two-dimensional diamond with a marked event; at Sorkin's size the leading term gives about 88% of the exact variance, the corrected one about 96% |
| Researchers on causal-set phenomenology and nonlocal field theory | Size of the intrinsic noise of the smeared d'Alembertian; the cost of multiscale bias correction | Sampling noise on a fixed background, not quantum fluctuations; the whole-past operator and the integrated action are not covered |
| Researchers on recovering geometry from order | A benchmark rate for curvature estimators from the bare order, and the two-anchor rank-extraction idea | The rate-optimal estimator uses macroscopic anchors and is dominated by its clipping bound at simulated densities |
| Probabilists and statisticians | An exact law for weighted planar $k$-record counts, Poisson-functional limit theorems with a sharp lattice rate, and a minimax problem where the data are a partial order | Two dimensions; chart-density smoothness classes |

## Why the problem matters

Any observable defined on a causal set is only useful if its value on a single set is close to its average. The
wave operator is the standard route from the order to local physics and to curvature, and its smearing scale was
introduced precisely to tame the noise. Without a formula, simulations had to guess how large that scale must be and
how wide the error bars are. The exact variance answers this in two dimensions, says when the standard curvature
estimator converges, and shows that its noise is a property of the estimator, not a limit on how much curvature
information the order contains.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or the GitHub release and check `MANIFEST.sha256`.
2. From the package root, with uv and the pins in `requirements.txt` (numpy 2.3.5, scipy 1.17.0, mpmath 1.3.0,
   matplotlib 3.10.8), run each of the nine check scripts listed in `README.md` with Python 3.12 under `python -O`,
   writing to a fresh results directory. `check_order_risk.py` takes about 30 seconds, the others a few seconds. Every
   script exits non-zero on any failed check, also under `-O`.
3. Compare each output with `results/` using `tools/compare_outputs.py` (byte for byte first; non-float tokens exact;
   declared float tolerances in `ENVIRONMENT.txt`). GitHub CI on Linux with Python 3.12 repeats this on every push and
   runs negative controls.
4. Read the proofs; `AI_INDEX.md` maps each claim to its location and its check.

## The most valuable next projects

1. The leading variance of the smeared four-dimensional operator in a fixed diamond, where the thinning and first-chaos
   tools still apply but the exact permutation law does not.
2. The pointwise variance of the whole-past operator with an explicit infrared cutoff, and the variance of the
   integrated causal-set action.
3. The law at fixed $p$ for fields vanishing on both null rays, where higher chaoses contribute.
4. A version of Theorem 12 with anchors at distance comparable to the bandwidth, making the optimal estimator local,
   and an estimator that adapts to unknown smoothness.
5. A lower bound on the variance of every single-scale smearing of interval counts, turning Corollary 3 into a statement
   about a whole family of operators.

## What is in the evidence package

- The paper (LaTeX source and PDF, 28 pages, with the release DOI on the title page) and its two figures.
- Nine Python check scripts and two figure scripts (`code/`), their recorded outputs (`results/`) and pinned
  requirements.
- `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `PRIOR_ART.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`,
  `refs.bib`, `CITATION.cff`, `LICENSE.md` and `MANIFEST.sha256`; CI in `.github/workflows/replay.yml`;
  `tools/compare_outputs.py`.
