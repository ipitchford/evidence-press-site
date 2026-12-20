## Summary

**The problem in practice.** Many problems in statistics, signal processing and machine learning minimise a sum $F=f+r$ of a smooth convex function $f$ (its gradient changes at rate at most $L$) and a simple but possibly nonsmooth convex function $r$, such as a norm, a penalty or a constraint. Proximal gradient alternates a gradient step on $f$ with a proximal step on $r$, and its only setting is the step length. Textbooks use the step $1/L$, which guarantees an objective error of at most $LR^2/(4n)$ after $n$ steps, where $R$ is the starting distance to a solution. Longer steps, up to almost $2/L$, often work better but can oscillate. How long should a constant step be, and what exactly does it guarantee?

**What was known.** For plain gradient descent the worst case over constant steps is conjectured to be the larger of two one-dimensional examples: a nearly linear one, which gives the *sum rule* $1/(4na)$ for steps $a/L$, and a quadratic on which long steps oscillate. For proximal gradient the sum rule was proved for constant steps up to $3/(2L)$ (Condat and Richtárik). J. Li found the exact one-step rate and asked two questions: the exact rate for long constant runs, and which pairs of unequal steps obey the sum rule.

**The answer in words.** For proximal gradient the two classical examples do not tell the whole story. For a band of long constant steps a third, two-dimensional example (a bowl in one direction combined with a kink in two directions) does strictly worse than both, by up to 8.7% at two steps. Its value is a lower bound for every number of steps, and it is the exact worst case for up to ten steps.

| Constant step $a/L$, two steps | Worst-case error divided by $LR^2$ | Example that attains it |
|---|---|---|
| $3/2<a\le a_2^*\approx1.6058$ | $1/(8a)$ | nearly linear (sum rule) |
| $1.6058<a<1.6878$ | $H_2/2$, between the two | quadratic plus hinge, two dimensions |
| $1.6878\le a<2$ | $(a-1)^4/2$ | oscillating quadratic |

**Why practitioners should notice.** The best constant step follows. For every horizon $n$ no constant step can guarantee less than $LR^2/(4na_n^*)$, where $a_n^*$ is the root in $(3/2,2)$ of $(1+2na)(a-1)^{2n}=1$. For up to ten steps the step $a_n^*/L$ attains this and is the unique best constant step, improving the textbook guarantee by a factor from 1.61 at two steps to 1.83 at ten. It is the same step that is best for gradient descent. The worst case rises steeply to the right of $a_n^*$, so overestimating the step costs far more than underestimating it.

**What is not claimed.** For more than ten steps only the lower bound and two outer ranges of steps are proved; the middle range is a conjecture, so the optimality of $a_n^*$ beyond ten steps is conditional. These are worst-case guarantees under a budget on the initial distance only. The work is AI-assisted and internally checked; it is not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex with $L$-Lipschitz gradient, $r$ proper, closed and convex, $\|x_0-x_*\|\le R$, with no bound on $F(x_0)$, and let $W_n(a)$ be the worst normalised final error $\sup(F(x_n)-F_*)/(LR^2)$ over all dimensions for $n$ steps $a/L$. Put $t=a-1$.

- **Theorem 1.** For every $n\ge2$ and $3/2<a<2$, $W_n(a)\ge H_n(t)/2$, where $H_n$ is the three-piece function of equation (6) of the paper: $1/(2an)$ up to the left switch $\ell_n$, the balance value $B(k)$ with $A(k)=B(k)$ between the switches, and $t^{2n}$ beyond the right switch $u_n$. On the open middle interval the bound strictly exceeds both $1/(4na)$ and $t^{2n}/2$. For $2\le n\le10$, $W_n(a)=H_n(t)/2$ for every $3/2<a<2$. For $n\ge11$, $W_n(a)=1/(4na)$ for $a\le a_n^{\rm L}$ (between 1.75 and 1.83) and $W_n(a)=t^{2n}/2$ above an explicit cutoff.
- **Conjecture 2.** For $n\ge11$, $W_n(a)=H_n(t)/2$ on the whole interval. Independent numerical performance estimation agrees at 45 points with $11\le n\le20$; this is evidence, not proof.
- **Lemma 3 and Corollary 4.** $H_n$ decreases strictly up to $\ell_n$ and then increases strictly. Hence no constant step guarantees less than $1/(4na_n^*)$ with $a_n^*=1+\ell_n$, for every $n\ge2$; for $2\le n\le10$ the step $a_n^*/L$ is the unique optimal constant step. Asymptotically $a_n^*=2-\log(4n)/(2n)+O((\log n)^2/n^2)$.
- **Theorem 13.** For two steps $(a,b)/L$ of any positive lengths, $W(a,b)=1/(4(a+b))$ exactly on a region $S_2$ bounded by four algebraic arcs, and $W(a,b)>1/(4(a+b))$ outside it, with examples in at most three dimensions. The region is not symmetric: $(1.2,1.8)\in S_2$ and $(1.8,1.2)\notin S_2$.

## Technical account

**Performance estimation.** Every upper bound is a weighted sum of interpolation inequalities for $f$ and for $r$ (Drori and Teboulle; Taylor, Hendrickx and Glineur), arranged so that a quadratic form in the iterates is positive semidefinite. Every lower bound is an explicit function.

**The hinge example.** On the middle interval the attaining example is a quadratic in one coordinate plus a hinge $\max\{0,\langle s,x\rangle\}$ in two coordinates. Its certificate has a two-dimensional kernel spanned by an oscillating mode and a linearly decaying mode. The scalar balance $A(k)=B(k)$, with $k$ the weight of the first supporting plane, is exactly the condition that both modes are null.

**Exactness for up to ten steps.** For each $n\le10$ the certificate is completed on the graph of the middle root by rational identities, and its positive definiteness is checked on 37,022 boxes in outward-rounded dyadic interval arithmetic, with six rational starting blocks. Lemma 11 transports certificates to every larger step; a potential argument (after Li) carries the sum rule to longer runs. Proposition 12 and Remark 6 show where explicit certificates and potentials must stop, which is why the proof for $n\ge11$ does not reach the middle interval.

**The two-step region.** The boundary of $S_2$ consists of four algebraic arcs. On arcs I and II weighted interpolation bounds reduce to three variables and are settled by polynomial identities and coefficient sign tests. On a short arc the reduced certificate drops to rank one, and its extra null direction produces the three-dimensional examples that prove failure beyond that arc. An exact classifier decides membership for rational pairs.

## Evidence, assurance and limitations

- **Exact checks.** Two verifiers rerun every computer-assisted step in exact rational and symbolic arithmetic and outward-rounded interval arithmetic, with no floating-point tolerance and no numerical optimisation. `CHECKS.md` and Appendix A of the paper map each step to the function that checks it.
- **Negative controls.** Part I runs 98 deliberately altered inputs that must be rejected, and Part II runs 31 targeted mutations in ordinary and optimised Python. All were rejected. No check uses `assert`, so none can be disabled by `python -O`.
- **Independent re-implementations during review.** An exact simulation of the hinge example with its true proximal map matches $H_n/2$ to about $10^{-60}$ for $n=2$ to $30$; an independent performance-estimation solver agrees with $H_n/2$ for $n=2$ to $20$; ray computations agree with the two-step classifier in 15 directions. These are not packaged.
- **Internal checking.** Each headline claim was reviewed adversarially by a second AI model, and the manuscript by an AI-assisted referee-style review. No mathematical error was found; the presentation and scope changes are recorded in the paper.
- **Release replay.** The frozen package was replayed once from a fresh extraction before release; the released files differ from it only by the DOI and release records. Research CI ran the quick checks on Linux for the release commit.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant. The verifiers do not validate the Python interpreter or SymPy.
- **Limits.** Exactness of the constant-step formula is proved for $2\le n\le10$; the middle range for $n\ge11$ is Conjecture 2. The worst case outside $S_2$ is not computed, and three or more unequal steps are not treated.

## Relationship to earlier work

The two questions answered here, the exact one-step rate, the silver-schedule results up to 31 steps and the potential used for long runs are due to [J. Li](https://github.com/lijunqian0818-ai/prox-exact-rates/blob/b9395357eecbd45baf0259e0d815cb65590ab6bb/paper/main.tex). [Condat and Richtárik](https://arxiv.org/abs/2611.32428) prove the sum rule for constant steps up to $3/(2L)$. The interpolation inequalities and the performance-estimation method are those of [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0) and [Taylor, Hendrickx and Glineur](https://doi.org/10.1137/16M108104X). For gradient descent the balancing step was conjectured to be the minimax constant step by [Grimmer, Shu and Wang](https://arxiv.org/abs/2407.11739), proved for $n\ge3$ by [Zhang](https://arxiv.org/abs/2605.11421). An earlier Evidence Press release, [exact gradient-mapping rates for proximal gradient and the difference-of-convex algorithm](https://doi.org/10.5281/zenodo.24525074), measures a different quantity under an initial-objective budget; its optimal constant step solves the same equation as $a_n^*$. Section 24 of the paper compares the two-step region exactly with the numerical grid posted by Li and finds three borderline nodes, labelled as obeying the sum rule, that lie strictly outside it. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | A composite problem whose worst case over constant steps has a regime that no classical one-dimensional example explains, and an exact two-step region | Exact for up to ten steps; the general middle range is conjectural |
| Performance-estimation researchers | Interval-verified certificates on a root graph, and a rank-one certificate that produces higher-dimensional worst cases | Computer-assisted and not refereed |
| Practitioners and library authors | The step $a_n^*/L$, with a proved guarantee, for short fixed-horizon runs of proximal gradient | Worst-case only; needs $L$ and the horizon; optimality proved for $n\le10$ only |
| Teachers | A clear case where adding a nonsmooth term changes the worst case of a first-order method | The proofs are long and technical |

## Why the problem matters

Proximal gradient is the workhorse for composite problems such as the lasso, and the step length is its only tuning parameter. Exact worst-case rates say which constant step is best and what it guarantees. For gradient descent such rates are largely settled; this release shows that the composite case behaves differently for long steps, determines the best constant step for short runs, and settles the first case of unequal steps, where the order of the steps matters.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With CPython 3.11 or later and the pinned packages, run from the archive root:

```sh
python3 -m pip install sympy==1.14.0 mpmath==1.3.0 python-flint==0.9.0
sh verify-constant/verify.sh full
sh verify-pairs/verify.sh full
python3 -B verify-pairs/classify.py 6/5 9/5
```

The success markers are `FULL PASS` and `PASS full`. On one core of a laptop the first takes about four to six minutes and the second about two. The classifier needs only the standard library and prints whether an ordered pair of steps lies in the region. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Prove Conjecture 2, in particular its left part, which would make $a_n^*$ the best constant step for every horizon; a closed form for the certificate entries is the likely route.
- Determine the worst case outside the two-step region, and the sum-rule region for three or more unequal steps.
- Decide whether the middle regime survives when the dimension is restricted to one.
- Study the same questions under an initial-objective budget or other criteria.

## What is in the evidence package

- `paper/prox-steps.pdf`, `paper/prox-steps.tex` and `paper/curves.tex`: the paper (33 pages) and its sources.
- `verify-constant/`: the Part I verifier and its certificate data `weights.json`.
- `verify-pairs/`: the Part II verifier, the exact classifier, the witnesses, and Li's two-step grid (Apache 2.0, unmodified, with its notice).
- `CHECKS.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: the map from paper to checks, a guide for automated readers and research records.
- `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`: release records.
