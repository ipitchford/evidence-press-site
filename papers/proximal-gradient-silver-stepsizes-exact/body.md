## Summary

**The problem in practice.** Many problems in statistics, imaging and machine learning minimise a smooth convex loss plus a penalty, such as the lasso's $\ell_1$ norm or a constraint. Proximal gradient (also called forward–backward splitting) handles the two parts separately: a gradient step on the loss, then the penalty's proximal map, which for the $\ell_1$ norm is soft-thresholding. Its only tuning parameters are the step lengths. The silver schedule of Altschuler and Parrilo chooses them in a recursive pattern that takes a deliberately long step at geometrically spaced times and shorter steps in between. Bok and Altschuler showed that this makes proximal gradient converge faster than any constant step, without momentum. What was missing was the exact size of the worst case.

**The answer.** Suppose the gradient of the loss is Lipschitz with constant $L$ and the starting point is within distance $R$ of a minimiser. After each complete block of $n=2^k-1$ silver steps, the worst possible final error is exactly

$$\frac{LR^2}{4\big((1+\sqrt2)^k-1\big)},$$

for every $k\ge1$, over all smooth convex losses, all closed convex penalties and all dimensions. A one-dimensional example attains it: no smooth part at all, and the penalty $c|x|$. The value equals $LR^2/(4T)$, where $T$ is the total length of the steps, so the silver schedule guarantees what ordinary unit steps would guarantee after $T$ iterations.

| Steps $n$ (level $k$) | Exact worst error $\div LR^2$ | Earlier proved bound; best constant step |
|---|---|---|
| 1 (1) | 0.1768 | 0.2230; – |
| 3 (2) | 0.05178 | 0.08009; 0.04989 |
| 15 (4) | 0.007583 | 0.01275; 0.008895 |
| 127 (7) | 0.0005241 | 0.0008938; 0.0009963 |

**Why it is useful.** The value had been predicted from computer experiments and certified for blocks of up to 31 steps; it is now proved for every block. The best earlier bound proved for every block was larger by a factor rising from 1.26 at one step towards $(1+\sqrt2)/\sqrt2\approx1.71$. From seven steps on, the silver schedule beats the best constant step, and the advantage grows with the number of steps.

**What is not claimed.** The guarantee holds at the end of complete blocks only: stopping right after a long step always does worse than the formula, and other stopping points are settled only numerically. The result does not say the silver schedule is the best possible list of steps, and strongly convex problems are not covered. The proof is computer-assisted and AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex on a real Hilbert space with $L_f$-Lipschitz gradient, $\psi$ proper, closed and convex, $x_*$ a minimiser of $F=f+\psi$, and run $x_i=\operatorname{prox}_{(h_i/L_f)\psi}\big(x_{i-1}-(h_i/L_f)\nabla f(x_{i-1})\big)$ from any $x_0$, including points outside $\operatorname{dom}\psi$. Write $\rho=1+\sqrt2$ and $T=\sum_i h_i$, and call $4T\big(F(x_n)-F_*\big)\le L_f\|x_0-x_*\|^2$ the step-sum inequality (SR).

- **Theorem 1.** For the silver list $h_i=1+\rho^{\nu_2(i)-1}$ and every $k\ge1$, (SR) holds after $n=2^k-1$ steps, where $T=\rho^k-1$. The worst gap subject to $\|x_0-x_*\|\le R$ is exactly $L_fR^2/[4(\rho^k-1)]$, attained by $f=0$, $\psi(x)=L_fR|x|/(2T)$ on the line.
- **Theorem 2 and Corollary 1.** For any finite positive list and any uniform enlargement $\lambda>0$, (SR) fails in some Hilbert space if and only if it fails for instances whose sampled iterates, gradients, penalty slopes and values are arbitrarily close to those of the absolute-value example. This gives an exact finite semidefinite test, a shortest-path test and a dual-weight test.
- **Theorems 3 and 4.** The largest uniform enlargements of the silver steps that keep (SR) at levels 1–4 are $3/(2\sqrt2)\approx1.0607$, $1.0686$, $1.0541$ and $1.0256$. At levels 3 and 4 the excess grows quadratically just above the threshold, and in unspecified right neighbourhoods of the thresholds the smallest violating dimensions are 8 and 10.
- **Proposition 1.** Stopping after $2^j$ steps, immediately after a bridge, violates (SR) for every $j\ge1$, with a planar quadratic-plus-polyhedral instance.
- **New here.** All four statements. Bok and Altschuler identified the value of Theorem 1 numerically and proved the larger all-level coefficient $\rho/[\sqrt2(4\rho^k-2)]$; Li certified Theorem 1 through $k=5$ and asked whether it holds at every level.

## Technical account

**A certificate that can be joined.** Every upper bound is a weighted sum of supporting inequalities of $f$ and $\psi$ at the iterates (performance estimation in the sense of Drori and Teboulle and of Taylor, Hendrickx and Glineur). The level-$(j+1)$ list is the level-$j$ list, a bridge step $1+\rho^{j-1}$ and the level-$j$ list again. The proof keeps the certificate of the right copy intact and rebuilds only the prefix (the left copy followed by the bridge), so certificates double from one level to the next.

**From infinitely many levels to three families.** The prefix certificate is given by explicit formulas. Grouping its steps by the leading binary digit of their index makes most of a large quadratic form cancel within each group, leaving two numbers per group. The penalty part then reduces to a handful of scalar inequalities, and the smooth part to one fixed five-variable form that carries a lower bound from group to group. After rescaling, every group from the fifth on is described by one parameter in a fixed interval, so three fixed one-parameter families of matrices, checked in outward-rounded interval arithmetic, cover every level from seven on; levels two to six use explicit data tables.

**Local to global.** Theorem 2 works for any list. A failure of (SR) can be moved, inside a closed cone of finite data, to points arbitrarily close to the hinge, and lifted back to a genuine instance with one extra coordinate. The enlargement thresholds at levels 3 and 4 are then isolated solutions of algebraic systems with 153 and 452 variables, enclosed by a Krawczyk-type contraction in a box of radius $2^{-145}$.

## Evidence, assurance and limitations

- **Exact checks.** `verify/verify.sh full` runs the one-step base, the finite joins for children 1–5, the explicit forms for children 6–8 and the interval coverage of the three families (python-flint 0.9.0, FLINT 3.6.0, Arb at 320 bits), the threshold certificates for levels 1–4 and the exact prefix test up to 63 steps. No floating-point tolerance and no optimisation solver enters the proof.
- **Negative controls.** 23 deliberately altered inputs are each rejected at a designated check. The proof code contains no `assert`, so no check can be disabled by `python -O`.
- **Independent exact re-proof (supplementary).** A separate SymPy program, written from the paper text without the verifier code, re-derives the closed forms and proves the positivity of the repeating transition by Sturm counting over $\mathbb Q(\sqrt2)$, independently of interval arithmetic. The terminal form relies on the interval replay only.
- **Internal checking.** Each headline claim was reviewed adversarially by a second AI model (all verdicts correct, presentation repairs made), followed by a targeted second round on the revised text, and the manuscript by a simulated five-reviewer panel. The review record lists every point and what was done.
- **Release replay.** The frozen package was replayed once from a fresh extraction before release, on CPython 3.14.7: the verifier output and the supplementary output were byte-identical to the shipped logs, and the paper rebuilt with identical text. The verifier had also passed on CPython 3.11.14. Research CI runs the quick mode on Linux for the release commit.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant. The checks rely on the supplied code, python-flint, FLINT and Arb, and the execution environment.
- **Limits.** Complete levels only, apart from Proposition 1. The truncation table (Table 2) is numerical, with several solver runs ending in an inaccurate status, and is not part of any proof. No optimality over step lists, no strong convexity. The certificate constants were found numerically and then fixed exactly.

## Relationship to earlier work

The silver schedule and its smooth analysis are due to [Altschuler and Parrilo](https://arxiv.org/abs/2309.16530). [Bok and Altschuler](https://proceedings.mlr.press/v291/bok25a.html) proved the accelerated composite rate and identified the value of Theorem 1 through numerical performance estimation; their [reduction approach](https://doi.org/10.1007/s10107-026-02377-7) gives the larger all-level coefficient used for comparison. A [manuscript by Li](https://github.com/lijunqian0818-ai/prox-exact-rates/blob/main/paper/main.tex#L1779-L1813) certified the value through 31 steps and asked the all-level question answered here. [Condat and Richtárik](https://arxiv.org/abs/2611.32428) settle every schedule with steps at most $3/(2L)$; the silver list leaves that range at its second step. [Grimmer, Shu and Wang](https://arxiv.org/abs/2410.16249) compose gradient-descent schedules through horizon-independent inequalities, a role the join plays here in the composite setting, and [Jeong and Hong](https://arxiv.org/abs/2611.30100) show the silver rate is sharp for gradient descent.

This release completes the long-step study of the Evidence Press release [*Long proximal-gradient steps*](https://doi.org/10.5281/zenodo.25459830), which treated constant steps up to ten iterations and two-step lists; Theorem 2 applies to those lists. Its companion, [*The exact worst-case error of proximal gradient with a constant step, for every number of iterations*](https://doi.org/10.5281/zenodo.25465397), supplies the best-constant-step column of the table above. Neither earlier release treats the silver schedule, and both records are unchanged. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | A sharp worst-case constant, at every level and in every dimension, for a schedule with unbounded steps | Computer-assisted; not refereed |
| Performance-estimation researchers | A certificate that doubles with the schedule, and a local-to-global test valid for any step list | The constants were found numerically before being fixed exactly |
| Practitioners and library authors | A proved guarantee for silver steps with any closed convex penalty, at complete blocks | Stop only at $2^k-1$ steps; never underestimate $L$ by more than the thresholds allow (2.6% at 15 steps) |
| Teachers | A clean example in which a one-dimensional absolute value is the worst case among all problems | The full proof is long and technical |

## Why the problem matters

Step-size schedules with occasional long steps are one of the few ways to accelerate gradient methods without momentum, and the silver schedule is the best-understood of them. Exact worst-case constants show what a method guarantees, not just its rate, and they make comparisons with other choices meaningful. Here the composite method, which covers constraints and sparsity penalties, gets an exact constant at every level, and the answer turns out to be the simplest possible: the total step length is all that matters. The local-to-global theorem also gives a practical way to test any other step list.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With CPython 3.11 or later and `python-flint==0.9.0`, run from the archive root:

```sh
shasum -a 256 -c SHA256SUMS
python3 -m pip install -r verify/requirements.txt
sh verify/verify.sh full
```

A successful run ends with `PASS silver certificate and all four switches`, takes under a minute on one core, and prints the same lines as the shipped `verify-full.txt`. The digest of `verify/SHA256SUMS` is printed in Section 14 of the paper. The supplementary re-proof of the repeating transition needs SymPy 1.14.0 and mpmath 1.3.0 and is run with `python3 supplementary/transition_exact.py` from inside `supplementary/`. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Determine the exact worst case when the schedule is stopped mid-block; the numerical results suggest no single simple rule.
- Compute the enlargement thresholds beyond level 4 and their limit; the four known values are not monotone.
- Decide whether the silver list is optimal among all lists of $n$ proximal-gradient steps for this criterion, and treat the strongly convex case.
- Find a conceptual, non-inductive certificate, or extend the doubling certificate to other recursive schedules.

## What is in the evidence package

- `paper/proxsilver.pdf` and `paper/proxsilver.tex`: the paper (26 pages) and its source.
- `verify/`: the verifier with its data tables, dependency pin, launcher `verify.sh` and manifest; `verify-full.txt` is a full run.
- `supplementary/`: the independent exact re-proof of the repeating transition and the numerical performance-estimation script behind Table 2, with their outputs.
- `CHECKS.md`, `REVIEW.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: what was checked and how, the internal review and its dispositions, a guide for automated readers and research records.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSE-MIT.txt`: release records and licences.
