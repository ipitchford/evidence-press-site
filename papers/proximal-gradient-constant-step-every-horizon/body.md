## Summary

**The problem in practice.** Many problems in statistics, signal processing and machine learning minimise a sum $F=f+r$ of a smooth convex function $f$ (its gradient changes at rate at most $L$) and a simple but possibly nonsmooth convex function $r$, such as a penalty or a constraint; the lasso is the standard example. Proximal gradient alternates a gradient step on $f$ with a proximal step on $r$. With a constant step $a/L$ its only setting is $a$. If the number of iterations $n$ is fixed in advance and only $L$ and a bound $R$ on the starting distance to a solution are known, which constant step guarantees the smallest final error, and what exactly is that error?

**What was known.** The textbook step $1/L$ guarantees an error of at most $LR^2/(4n)$. The earlier Evidence Press release [*Long proximal-gradient steps*](https://doi.org/10.5281/zenodo.25459830) found that the worst case has three regimes, proved lower bounds for every $n$, proved the exact answer for $2\le n\le10$, and left the case $n\ge11$ as its Conjecture 2. That record is unchanged.

**The answer.** This release proves Conjecture 2 for every $n\ge11$. The exact worst-case error of constant-step proximal gradient is therefore known for every number of iterations $n\ge2$ and every step in $(0,2/L)$, and the best constant step is $a_n^*/L$, where $a_n^*$ is the root in $(3/2,2)$ of

$$(1+2na)(a-1)^{2n}=1.$$

It is the unique best constant step, and it guarantees an error of $LR^2/(4na_n^*)$.

| Iterations $n$ | Best step $a_n^*$ | Worst error $\div LR^2$: at $a_n^*/L$ (at $1/L$) |
|---|---|---|
| 2 | 1.60583 | 0.07784 (0.12500) |
| 10 | 1.83405 | 0.01363 (0.02500) |
| 100 | 1.97055 | 0.00127 (0.00250) |

**Why it is useful.** The best step is the one that balances the two textbook bad cases for plain gradient descent, it approaches $2/L$ as runs get longer, and for long runs it nearly halves the error guarantee of the step $1/L$. Steps a little longer than the best one are worse than the two textbook examples suggest, because a nonsmooth penalty can couple a slowly moving direction with an oscillating one. With two iterations, balancing the textbook examples would suggest the step $1.62617/L$, where both give about $0.0769$; the true worst case there is about $0.0836$, above the $0.0778$ guaranteed at $a_2^*/L$.

**What is not claimed.** These are worst-case guarantees over all smooth convex plus convex problems with a known starting distance; a particular problem may favour a different step. Strongly convex problems, a bound on the initial objective, varying step schedules and other error criteria are not covered. The proof is computer-assisted and AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex on a real Hilbert space with $L$-Lipschitz gradient, $r$ proper, closed and convex, $\|x_0-x_*\|\le R$, with no bound on $F(x_0)$ (even $r(x_0)=+\infty$ is allowed), and let $\varepsilon_n(a)$ be the supremum of $(F(x_n)-F_*)/(LR^2)$ over all such problems for $n$ steps $a/L$. Put $t=a-1$.

- **Theorem 1.** For every integer $n\ge2$ and $0<a<2$: $\varepsilon_n(a)=1/(4na)$ for $a\le a_n^*=1+\ell_n$; $\varepsilon_n(a)=B(k)/2$ with $A(k)=B(k)$ on the middle interval $\ell_n<t<u_n$, where it strictly exceeds both $1/(4na)$ and $t^{2n}/2$; and $\varepsilon_n(a)=t^{2n}/2$ for $t\ge u_n$. The supremum is attained in at most two dimensions.
- **Optimal step.** The sum rule holds for $0<a\le a_n^*$ and fails strictly above it, and $a_n^*/L$ is the unique optimal positive constant step, with $a_n^*=2-\log(4n)/(2n)+O(\log^2 n/n^2)$ and $\varepsilon_n(a_n^*)=1/(8n)+\log(4n)/(32n^2)+O(\log^2 n/n^3)$.
- **New here.** The upper bound for every $n\ge11$ on the closed middle interval and to its right (Conjecture 2 of the earlier release, including its part A, the sum rule up to the first switch). The lower bounds for all $n$ and the case $2\le n\le10$ are reproduced from the earlier release with their certificates.
- **Comparison with gradient descent.** With $r=0$ the two one-dimensional examples give $1/[2(1+2na)]$ and $t^{2n}/2$; balancing them gives the same equation, so $a_n^*$ is also the minimax constant step of gradient descent (proved for $n\ge3$ by Zhang). The proximal guarantee at $a_n^*$ exceeds the gradient-descent value only by the factor $1+1/(2na_n^*)$.

## Technical account

**Certificates.** Every upper bound is a weighted sum of interpolation inequalities for $f$ and $r$ (Drori and Teboulle; Taylor, Hendrickx and Glineur), arranged so that a quadratic form in the iterates is positive semidefinite. The lower bounds are explicit: a nearly linear example (sum rule), an oscillating quadratic, and on the middle interval a quadratic coupled to a two-dimensional hinge, whose certificate has a two-dimensional kernel.

**Up to ten iterations.** For $2\le n\le10$ the certificates of the earlier release are reproduced: integer weights completed on the graph of the middle root by rational identities, with positive definiteness checked on 37,022 rectangles in outward-rounded dyadic interval arithmetic. Their matrices grow with $n$, which is why that approach stopped at ten.

**Every $n\ge11$ at once.** The new certificate is specified by two scalar recursions rather than by data for each $n$. The interpolation matrices are inverted through two running sums with a shifted index, and every later step then reduces to the same local identity, a sum of three squares. The remaining inequalities are a fixed, finite list of exact polynomial sign checks in three variables, valid on parameter sets that contain every actual horizon; integrality of $n$ is used only in the induction over steps. Steps below the first switch follow from a scaling argument, which also gives the uniqueness of the optimal step.

## Evidence, assurance and limitations

- **Exact checks.** `verify/uniform` checks the long-run identities, coefficient signs, endpoint slices and small residual matrices for $n\ge11$ in exact rational arithmetic; `verify/finite` checks the case $2\le n\le10$ (37,022 rectangles, identities on the root graph, positive pivots and the extension to the quadratic branch). No floating-point tolerance and no optimisation solver enter the proof.
- **Negative controls.** 12 uniform and 49 finite deliberately altered inputs are each rejected in ordinary and optimised Python (122 required rejections). No check uses `assert`, so none can be disabled by `python -O`.
- **Independent re-implementation (supplementary).** A separate 60-digit program, written from the paper text alone, rebuilds the hinge example with its own proximal map and the long-run certificate matrices for $n=11,12,13,17,30,60$; signs, column sums, kernel directions and positive semidefiniteness hold, and the example attains $H_n/2$ to about $10^{-61}$. It is not part of the proof.
- **Internal checking.** Both headline claims were reviewed adversarially by a second AI model (verdict: correct, with one note on variable naming, addressed in the text), and the manuscript by an AI-assisted referee-style review.
- **Release replay.** The frozen package was replayed once from a fresh extraction before release (`verify.sh full`, the independent program and a rebuild of the paper); the released files differ from it only by the DOI and the release records. Research CI runs the quick checks on Linux for the release commit.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant. The verifiers do not validate the Python interpreter, SymPy or python-flint.
- **Limits.** Strongly convex $f$, an initial objective bound, varying schedules and criteria other than the final objective gap are not covered. A numerical scout at $n=2$ with $\mu/L=0.1$ suggests the hinge mechanism survives strong convexity; it is evidence only.

## Relationship to earlier work

This release completes [*Long proximal-gradient steps*](https://doi.org/10.5281/zenodo.25459830), whose Theorem 1 gave the three regimes, the lower bounds for every $n$ and exactness for $2\le n\le10$, and whose Conjecture 2 is proved here; its two-step results are not revisited. The question of long proximal-gradient steps was posed by [J. Li](https://github.com/lijunqian0818-ai/prox-exact-rates/blob/b9395357eecbd45baf0259e0d815cb65590ab6bb/paper/main.tex). [Condat and Richtárik](https://arxiv.org/abs/2611.32428) prove the sum rule for constant steps up to $3/(2L)$. The method is performance estimation ([Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0); [Taylor, Hendrickx and Glineur](https://doi.org/10.1137/16M108104X)). For gradient descent the balancing step was conjectured to be the minimax constant step by [Grimmer, Shu and Wang](https://arxiv.org/abs/2407.11739) and proved for $n\ge3$ by [Zhang](https://arxiv.org/abs/2605.11421); [Rotaru, Glineur and Patrinos](https://arxiv.org/abs/2406.17506) analyse gradient descent for all constant steps under a different criterion. An earlier Evidence Press release, [exact gradient-mapping rates for proximal gradient and the difference-of-convex algorithm](https://doi.org/10.5281/zenodo.24525074), measures a different quantity; its optimal constant step solves the same equation. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | A complete exact worst-case curve over all constant steps for a composite method, including a regime with no gradient-descent counterpart | Computer-assisted; not refereed |
| Performance-estimation researchers | A certificate described by recursions rather than per-horizon data, proved for all horizons by finitely many exact sign checks | The technique is tailored to this problem class |
| Practitioners and library authors | The step $a_n^*/L$ with a proved guarantee for fixed-horizon runs | Worst-case only; needs $L$, the horizon and a distance bound |
| Teachers | A clean example where a nonsmooth term changes the worst case but not the best step | The proofs are long and technical |

## Why the problem matters

Proximal gradient is the workhorse for composite problems, and the step length is its only tuning parameter. Exact worst-case rates for every constant step are rare even for plain gradient descent, where the curve between $1/L$ and $2/L$ is still largely conjectural. Here the composite method gets the whole curve and a unique optimal constant step for every horizon, and the comparison shows that adding a nonsmooth term leaves the best step unchanged and costs only a factor $1+1/(2na_n^*)$ in the guarantee.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With CPython 3.11 or later, run from the archive root:

```sh
python3 -m pip install -r verify/requirements.txt
sh verify/verify.sh full
python3 -B checks/independent/indep_check.py 11 12 13 17 30 60
```

The success marker of the first command is `FULL PASS`; it takes a few minutes on one core. The launcher checks its own SHA-256 manifest, whose digest is printed in the paper. The second command is the supplementary re-implementation, which needs only mpmath. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Determine the exact worst case and the best constant step when the smooth part is strongly convex; the numerical scout suggests a hinge regime survives.
- Replace the initial distance bound by, or combine it with, a bound on the initial objective.
- Extend the running-sum certificates to step schedules that vary, where the order of the steps is known to matter.

## What is in the evidence package

- `paper/proxallsteps.pdf` and `paper/proxallsteps.tex`: the paper (22 pages) and its source.
- `verify/`: the exact verifiers, `uniform/` for $n\ge11$ and `finite/` for $2\le n\le10$ (reproduced from the earlier release), with the launcher `verify.sh`.
- `checks/`: replay logs, the independent re-implementation and the numerical strongly convex scout.
- `CHECKS.md`, `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: the map from paper to checks, claim-to-number binding, a guide for automated readers and research records.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`: release records.
