## Summary

Suppose a hidden curve on the interval from 0 to 1 can be probed only through its *moments*: the averages of
$x, x^2, x^3, \dots$ weighted by the curve. This is the Hausdorff moment problem, one of the classical inverse problems.
Now suppose the curve you care about is not the one you measured but its slope (or, more generally, its $m$-th
derivative). When the measurements carry noise, **how many independent features of the slope can be recovered
reliably?**

The answer is governed by the singular values $s_1 \ge s_2 \ge \dots$ of the moment map composed with $m$
integrations: a feature along the $n$-th singular direction is amplified by $1/s_n$ when the data are inverted. Gerth
and Hofmann asked in 2022 whether this problem is mildly (polynomially) or severely (exponentially) ill-posed. The
known bounds left a wide gap, between $n^{-3/2}$ and $e^{-cn}$, and Kindermann described the related weighted Hilbert
matrix question as open. Earlier control theory (Opmeer; Grubišić and Kressner) already implies an upper bound of the
form $e^{-c\sqrt n}$ once the problem is translated, and Laptev's theorem gives the constant for a continuous cousin.
So the qualitative answer was implicit in earlier work; what was missing was the exact rate and a matching lower bound.

> **Moments of an antiderivative: the n-th singular value is about $e^{-\pi\sqrt n}$.**

- **The exact rate.** The $n$-th singular value is about $\exp(-\pi\sqrt{mn})$ on the logarithmic scale, and a
  matching lower bound shows it can fall no faster. At noise level $\delta$, about $\log^2(1/\delta)/(m\pi^2)$
  features are recoverable. The best earlier explicit constant was $\pi/(2\sqrt 2) \approx 1.11$.
- **How many moments to measure.** If only the first $M = \delta^{-\kappa}$ moments are recorded, the fraction of
  recoverable features that survives is $1 - (1 - m\kappa)_+^2$: three quarters at $\kappa = 1/(2m)$, and all of them
  once $\kappa \ge 1/m$.
- **Two open questions settled.** The same law settles the Sobolev-space version asked by Mathé and Hofmann, and
  Kindermann's weighted Hilbert matrix, whose eigenvalues fall like $\exp(-2\pi\sqrt n)$.
- **A heat-equation sensor.** Recovering a rod's initial temperature from one interior point gives coefficient
  $\pi/2$, for every sensor position. If recording starts late, after a time $\tau$, the decay jumps to
  $\exp(-\tau n^2/d^2)$, where $d$ is the share of modes the sensor can see.

**The idea.** All of these follow from one counting law for weighted Cauchy matrices $w_iw_j/(x_i + x_j)$. The
determinant of $I + e^{tL}G$ is a sum over subsets of rows. Cauchy's determinant formula turns each term into the
weight of a configuration of particles on a logarithmic grid that repel each other. An energy bound from above and a
random trial placement from below give the same free energy, and the derivative of that free energy is the eigenvalue
count.

## Summary for specialists

Let $H: L^2(0,1) \to \ell^2$ be the Hausdorff moment operator, $(Hg)_j = \int_0^1 x^{j-1} g(x)\,dx$, $J$ the
integration operator, $P_M$ the projection onto the first $M$ moments and $N_s(B, \delta)$ the number of singular
values of $B$ above $\delta$.

- **Theorem 1.** For every integer $m \ge 1$, $\lim_{n\to\infty} -\log s_n(HJ^m)/\sqrt n = \pi\sqrt m$; equivalently
  $N_s(HJ^m, \delta) \sim \log^2(1/\delta)/(m\pi^2)$. If $\log M/\log(1/\delta) \to \kappa \in [0, \infty]$, then
  $N_s(P_M HJ^m, \delta)/N_s(HJ^m, \delta) \to 1 - (1 - m\kappa)_+^2$.
- **Corollary 2.** The same law holds for $HE_m$, where $E_m$ embeds the Sobolev space $H^m(0,1)$ into $L^2(0,1)$
  (Mathé–Hofmann), and for $D^m H = H(C^*)^m$, with $D = \operatorname{diag}(1/j)$ and $C$ the Cesàro operator
  (Kindermann; Kindermann–Hofmann). For $m = 1$, $-\log \lambda_n \sim 2\pi\sqrt n$ for Kindermann's matrix
  $1/[ij(i+j-1)]$.
- **Theorem 3.** For Cauchy matrices $w_iw_j/(x_i + x_j)$ with $x_j = (j+c)^q$ and $w_j \approx (j+c)^{-r}$, the
  number of eigenvalues above $e^{-tL}$ in the first $M$ rows is found to leading order $L^2$, jointly in $t$ and
  $\log M/L$, including the critical non-trace-class case, which contains the finite Hilbert matrix.
- **Corollary 6.** Observing the Dirichlet heat equation on $(0, \pi)$ at one interior point from time zero gives
  $\log s_n = -(\pi/2)\sqrt n + o(\sqrt n)$, for every sensor position; after a delay $\tau > 0$,
  $-\log s_n \sim \tau n^2/d_\theta^2$, where $d_\theta$ is the density of modes visible to the sensor.
- **Finite certificate (13).** Exact counts for the infinite operator can be certified from a finite matrix; at
  $m = 1$ with 32 moments the count above $\delta = 1/10$ is certified as 2 and above $\delta = 1/35$ as 3.

In the vocabulary of Gerth and Hofmann, $HJ^m$ is exponentially ill-posed with $\theta = 1/2$, which answers their Open
Question 2 with the exact constant.

## Technical account

**Reduction.** Integration by parts splits a finite-rank term from $HJ^m$. The remainder has rows proportional to
$u^{j+m-1}/(j)_m$, whose Gram matrix is $1/[(i)_m (j)_m (i+j+2m-1)]$: a Cauchy matrix with nodes
$x_j = j + m - \tfrac12$ and weights $w_j = 1/(j)_m$. This is the case $q = 1$, $r = m$ of Theorem 3. Changing a
singular-value count by a finite-rank term moves it by at most the rank, which does not affect the leading order.

**Principal minors as a gas.** By Cauchy's formula, each principal minor of $G$ is a product of diagonal factors and
pair factors $\bigl((x_j - x_i)/(x_j + x_i)\bigr)^2$. In logarithmic coordinates $z_i = \log x_i$ the pair factor
becomes a repulsion $V_q(s) = 2\log\coth(qs/2)$, whose integral is $W_q = \pi^2/(2q)$. The log-determinant
$\log\det(I + e^{tL}G)$ is therefore the log partition function of a one-dimensional gas of repelling particles with an
external field.

**Upper and lower bounds.** Grouping particles into blocks of fixed logarithmic length and bounding the repulsion gives
an energy bound from above. A random trial placement on the grid, with density optimised against the field, gives the
matching bound from below; a grid lemma (Lemma 4) controls the Riemann sums, and Lemma 5 extends the lower bound to
subsequences with bounded gaps (needed for the heat sensor). Both sides give the same free energy, (5)–(7).

**From determinant to counts.** The log-determinant is convex in $t$, and convex functions that converge pointwise to
a differentiable limit have converging derivatives (Rockafellar, Theorem 25.7). The derivative is the eigenvalue
count, which yields the counting law; monotone inversion turns counts into the singular-value asymptotics. Truncating
to the first $M$ rows caps the gas at $\log M$, which produces the fraction $1 - (1 - m\kappa)_+^2$.

**Certificate.** With $A = HJ^m$, $Q$ the projection onto polynomials of degree less than $m$ and
$A_\perp = A(I - Q)$,

$$N_s(P_M A, \delta) \le N_s(A, \delta),$$

$$N_s(A, \delta) \le m + N_s(P_M A_\perp, \delta'),$$

where $\delta' = \sqrt{\delta^2 - e_{m,M}^2}$ and $e_{m,M}^2 = 1/(4mM^{2m})$. Exact rational inertia of the finite matrices then certifies the counts.

## Evidence, assurance and limitations

- **Proofs.** All asymptotic results rest on written proofs (Sections 3–6 of the paper).
- **Computation.** `code/checks.py` and `code/check_generating_polynomial.py` use only exact rational arithmetic and
  the Python standard library. They check the Cauchy minor formula, the integration identities, the projected Gram
  matrix, $DH = HC^*$ on monomials, exact inertia counts of finite sections, the certificate table, the truncation
  integrals and the principal-minor expansion of the determinant. They stop with an error if any check fails, also
  under `python -O`; negative controls (a false certificate, a corrupted minor formula) make them fail. The finite
  counts illustrate scale only and do not estimate the limiting constant.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles, a clean replay, one revision
  round with extensions, a verification re-review and a proof audit. No Astra/Codex review took place. This is not
  external peer review, independent reproduction or formal verification.
- **Limits.** The results are first order on the logarithmic scale only: they give no prefactor and no rate for the
  error term. Only the data are truncated; the unknown is not discretised. The finite certificate works only for small
  counts. Unrefereed candidate.

## Relationship to earlier work

**Earlier public claim (note added 24 December 2026).** Pull request 3305 in the GitHub repository Okidoki9903/unsolved-science, stating the same limit law, was public on 1 December 2026, nineteen hours before this release. The search made for this release had closed on 25 November 2026, before the pull request existed. It states the limit for $HJ$, $HJ^m$ and the Sobolev embedding, with a written proof and a remainder term in its upper bound. It is not assessed here. This release also gives the truncation law, the counting law of Theorem 3 and the heat-sensor result, which are not among its statements. [FORM-21844] [Solution: Resolution of Open Question 2 (The Hofmann Problem) via Exact Sub-Exponential Asymptotics](https://github.com/Okidoki9903/unsolved-science/pull/3305).

Gerth and Hofmann posed the question; Hofmann and Mathé proved the earlier bounds
$e^{-cn} \lesssim s_n(HJ) \lesssim n^{-3/2}$. Kindermann rewrote the Gram matrix of a related operator as a
generalised Hilbert matrix and left its decay open; Mathé and Hofmann recorded the same alternative for the Sobolev
embedding. The root-exponential upper bound follows from Opmeer's Theorem 11 for Gramians of analytic semigroups, and
Grubišić and Kressner's Remark 3.3 gives it with the explicit constant $\pi/(2\sqrt 2)$. Beckermann and Townsend's
bound (4.8) gives the upper count for finite Hilbert matrices, which Theorem 3 matches from below. Laptev found the
exact counting constant for the continuous kernels $x^\beta y^\gamma/(x+y)^\nu$, and Widom proved a discrete law with
a constant of the same type for Hankel matrices (see also Tantalakis); the weighted matrices here are not Hankel
matrices. Widom's theorem for the finite Hilbert matrix and Fedele's extension describe the eigenvalue density above a
fixed threshold; a threshold that falls with the matrix size, as here, needs a separate argument. Queffélec and Seip found root-exponential approximation numbers for composition operators. No related
Evidence Press release was found.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in inverse problems and regularisation | Predict how many components of a function are recoverable from moment data at a given noise level, and choose how many moments to measure | Leading-order asymptotics only, without error bars at finite sizes |
| Numerical analysts working with Hilbert and Cauchy matrices | A sharp two-sided count of eigenvalues above a moving threshold in growing finite sections | First order on the log scale |
| Control and sensing of diffusion | The exact decay for a single-point heat sensor, and how a delayed start changes it | One-dimensional Dirichlet rod only |

## Why the problem matters

Moment data appear wherever only averages can be measured, from tomography to the reconstruction of distributions.
Whether integrating the unknown makes the problem mildly or severely ill-posed decides whether more data or a
smoothness prior is the useful investment. The exact rate turns that question into a number: the count of stable
components grows only like $\log^2(1/\delta)$, and the truncation law says how many moments are worth collecting.

## How to inspect or reproduce the recorded checks

With Python 3.10 or later and no extra packages, from the archive root:
`python3 -E -s -B -O code/checks.py > results/checks-results.txt` and
`python3 -E -s -B -O code/check_generating_polynomial.py > results/generating-polynomial-results.txt`. Both finish in
seconds with exit status 0. Compare the outputs with the shipped files using `tools/compare_outputs.py`, which ignores
interpreter, environment and timing lines (the scripts print none) and requires everything else to match exactly.
GitHub CI on Linux with Python 3.12 reruns both scripts, the comparison and the negative controls on every push.
`code/plot_budget.py` (matplotlib) redraws Figure 1. The README change log records the one change from the approved
candidate besides the DOI line: a typesetting slip in Section 5.4 ($A_\perp A_\perp^*$ had lost its first factor in
the PDF) was corrected; no mathematical statement changed.

## The most valuable next projects

1. **Second order.** Find the prefactor of $s_n e^{\pi\sqrt{mn}}$, or at least a rate for the error term.
2. **Two-sided truncation.** Discretise the unknown as well as the data, and explain the behaviour seen in Gerth and
   Hofmann's numerical experiments.
3. **Perturbed nodes.** Extend the counting law to nodes such as $j^\alpha - s$, which would cover Kindermann's
   generalised Hilbert matrices and Laplace-sampled data.
4. **Larger certificates.** Certify exact counts for more singular values with larger exact computations.

## What is in the evidence package

The paper (LaTeX source, Figure 1 and PDF, 14 pages); `code/checks.py` and `code/check_generating_polynomial.py`
(exact checks, standard library only) and their outputs in `results/`; `code/plot_budget.py` (optional, versions
pinned in `requirements.txt`); `tools/compare_outputs.py`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`;
`RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`;
`MANIFEST.sha256`; and the CI workflow.
