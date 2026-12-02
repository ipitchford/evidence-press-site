## Summary

For ordinary numbers, the size of a sum is never more than the sum of the sizes: $|a+b| \le |a|+|b|$. Matrices have a
natural absolute value too. Every matrix $A$ is a rotation applied after a stretch, and $|A|$ is the stretch that is
left once the rotation is removed. But for matrices the familiar inequality breaks: the sum $A+B$ can be "bigger" than
$|A|+|B|$. Eun-Young Lee asked by how much at worst, when size is measured by the standard Schatten $p$-norms. The
answer is a best constant, one number for each exponent $p$ and each number $m$ of matrices.

Part of the answer is known. For $p=2$ the constant was found by Lin and Zhang, and by Tang and Zhang for many
matrices; for every $p \ge 2$ Qiu found it, and there the worst case already occurs for $m$ matrices of size $m$. For
$p$ between 1 and 2 the conjectured formula is false (Pang; Qiu; Zeng, Liu and Ratnavelu), and the constant is open
(Bourin and Zhang's survey). Teng Zhang asked how the best constant depends on the size $n$ of the matrices. The
earlier Evidence Press release [Sharp constants for sums of matrix moduli when 1<p<2](/releases/schatten-sum-of-moduli-constants/)
found the exact answer whenever the matrices are no larger than their number, and certified at nine exponents that
pairs of $3\times3$ matrices beat the best rank-one pairs. Qiu remarked that, for $p$ between 1 and 2, the worst case
"may increase as the dimension grows".

This release proves that remark:

> **Bigger matrices always do worse: for 1 < p < 2 the matrix triangle-inequality constant never stops growing.**

- **Strict growth at every size.** For every exponent between 1 and 2 and every number of matrices $m \ge 2$, the best
  constant strictly increases each time the matrix size goes up by one, for ever. No finite size reaches the true
  worst case, so computer searches in bigger and bigger matrices can always improve.
- **What a worst case looks like.** In any fixed size, every worst case has the sum and the sum of absolute values
  invertible, and families approaching the true worst case need ever larger ranks.
- **Rank one is never optimal.** Rank-one examples, the building blocks of every earlier counterexample, are never
  the worst case, at every exponent between 1 and 2 and for every $m$. This was previously certified only at nine
  exponents for two matrices.
- **One step, measured.** An explicit inequality quantifies one step. With interval arithmetic it certifies the size
  of the first jump, from size $m$ to $m+1$, for $m = 2, 3, 4$ at nine exponents up to $p = 1.9$, including cases where
  no jump had been certified.
- **Three regimes.** At $p=1$ the constant never grows; for $p \ge 2$ it stops at $n=m$; only $1<p<2$ grows for ever.

**The idea.** Take a worst case of size $n$. One of its matrices can be assumed not to use every available input
direction, while the sum uses all of them. Add one new coordinate and feed that matrix a new input that mixes a small
amount $\delta$ of an unused old direction with the new coordinate. The numerator gains in proportion to $\delta$,
because the sum sees the old direction; the denominator pays only $\delta^2$, because the new coordinate is invisible
to the old absolute values. So the ratio goes up.

## Summary for specialists

Write $S=\sum_i A_i$ and $H=\sum_i |A_i|$ with $|A|=(A^*A)^{1/2}$. Let $C_p(m,n)$ be the best constant in
$\|S\|_p \le c\,\|H\|_p$ over $m$ matrices of size $n$ (T. Zhang's dimension-sensitive constant, his Problem 1.14),
$c_p(m)=\sup_n C_p(m,n)$, and $D_{p,m}$ the explicit one-variable maximum of the earlier release, which equals
$C_p(m,n)$ when $m \ge n$ and is the best rank-one constant in every dimension.

- **Theorem 1.** For every $m \ge 2$, $n \ge 1$ and $1<p<2$, $C_p(m,n+1) > C_p(m,n)$, over the real and over the
  complex field. For $n<m$ this also follows from the earlier release; the new range is $n \ge m$, where only
  $C_p(2,3) > C_p(2,2)$ at nine exponents had been certified.
- **Corollary 5.** Every maximiser for $C_p(m,n)$ has $S$ and $H$ invertible; $C_p(m,n) < c_p(m)$ for every $n$; along
  every extremising sequence the total and largest ranks tend to infinity.
- **Corollary 6 (rank one is never optimal).** $c_p(m) \ge C_p(m,m+1) > D_{p,m}$ for every $m \ge 2$ and $1<p<2$.
- **Proposition 4 (increment inequality).** From any family in $M_n$, an explicit closed-form lower bound for
  $C_p(m,n+1)$.
- **Corollary 10 and Table 1.** Interval-certified lower bounds for $C_p(m,m+1)-C_p(m,m)$ at $m=2,3,4$ and
  $p = 11/10, 6/5, \dots, 19/10$: about $10^{-7}$ at best ($m=2$, $p=3/2$) and down to about $10^{-22}$ ($m=4$,
  $p=19/10$).
- **Remarks 7–9.** The three ranges of $p$; equality of the real and complex dimension-free constants; an attaining
  family on infinite-dimensional space, if one exists, has infinite total rank.

## Technical account

**Two structural lemmas.** Normalise $\|H\|_p=1$ and let $G$ be the norming matrix of $S$. Lemma 2: because the
quotient is convex in how one summand's modulus is split, a maximiser can be chosen so that some summand $A_j$ leaves
an input direction $w$ unused inside the span $\mathcal D$ of all input spaces (this is the only place $m \ge 2$ is
used). Lemma 3: at every maximiser each output space lies in the range of $S$, and for $p<2$ the sum $S$ uses every
direction of $\mathcal D$; otherwise a reflection followed by a small rotation raises the numerator by order $t^{p/2}$
while costing only order $t$.

**The increment inequality (Proposition 4).** Embed the family in $M_{n+1}$ with a new coordinate $e$. With a unit
vector $u \perp Q_j$ and $v=\delta w+\sqrt{1-\delta^2}\,e$, replace $A_j$ by $A_j+h\,uv^*$. Then
$|A_j(h)| = H_j + h\,vv^*$, the numerator is at least $\|S\|_p + h\delta a$ with $a=\operatorname{Re} u^*Gw$, and the
new denominator is bounded through an integral formula for powers with exponent $p-1<1$:

$$\begin{aligned} N = 1 &+ p(1+\varepsilon)\delta^2 b h \\ &+ (p-1)\lambda_{\min}^{p-2}(1+\varepsilon)^2\delta^4h^2 \\ &+ (1+\varepsilon^{-1})^p(1-\delta^2)^p h^p, \end{aligned}$$

with $b = w^*H^{p-1}w$ and $\lambda_{\min}$ the least positive eigenvalue of $H$; the new quotient is at least
$(\|S\|_p + h\delta a)/N^{1/p}$. The proof is self-contained (an earlier draft used a textbook derivative formula; it
was replaced and audited again).

**Proof of Theorem 1.** At a maximiser, Lemma 3 gives $a>0$ for a suitable $w$ and $u$. The gain $h\delta a$ is first
order in $h$; the costs are first order in $h$ but second order in $\delta$, and order $h^p$, which is negligible
because $p>1$. Choosing $\delta$ small and then $h$ small raises the quotient above $C_p(m,n)$.

**Certified gaps.** The earlier release identified explicit rank-one extremisers; here they are written with the
Fourier matrix for every $m$ (real for $m=2$). `gap_bounds.py` evaluates Proposition 4 on them in 120-digit interval
arithmetic and bounds $D_{p,m}$ from above by an interval branch and bound, so each entry of Table 1 is the lower end
of one enclosure minus the upper end of another, rounded down. The bounds come from a single first-order step and are
small: for $m=2$ they are about 40 times smaller than the earlier optimised certificate at $p=17/10$, about 100 times
at $p=3/2$ and more than $10^8$ times at $p=11/10$. Their decay towards $p=2$ has a visible cause: the first-order
gain $a$ of the extremiser falls from about 0.25 at $p=3/2$ to about $2.0\times10^{-4}$ at $p=19/10$ ($m=2$).

**Worked example (Section 7).** At $p=3/2$, $m=2$ the explicit extremiser has quotient

$$\begin{aligned} D_{3/2,2} &= \left(\frac{107+51\sqrt{17}}{256}\right)^{1/6} \\ &= 1.0364143573\ldots \end{aligned}$$

With $\delta=1/5$ the perturbed quotient is $1.036421894841$ at $h=1/1000$ and $1.036354164381$ at $h=1/100$: it first
rises, then falls, as the local argument predicts. This is an illustration in 50-digit arithmetic, not a certificate.

## Evidence, assurance and limitations

- **Proofs.** Theorem 1, Lemmas 2 and 3, Proposition 4, Corollaries 5 and 6 and Remarks 7–9 rest on written proofs.
- **Computation.** `gap_bounds.py` certifies Table 1 in mpmath interval arithmetic at 120 digits (about 20 seconds;
  it trusts mpmath's interval elementary functions); `perturbation_examples.py` reproduces the worked example and a
  rotation example for Lemma 3 at 50 digits. Neither uses `assert`; both fail correctly under `python -O`. A negative
  control that raises the bound on $D_{p,m}$ by $10^{-15}$ makes the certificate fail.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles, one revision round
  with extensions, a re-review and a line-by-line proof audit of every new or rewritten proof (two rounds for the
  increment inequality, with an independent reimplementation of the bound), and clean replays. No Astra/Codex review
  took place. This is not external peer review, independent reproduction or formal verification.
- **Limits.** The best constant itself, Lee's question, is still unknown for $1<p<2$. How fast $C_p(m,n)$ approaches
  it is unknown. The certified jumps are tiny (about $10^{-7}$ at best, down to about $10^{-22}$ near $p=1.9$) and, for
  $m=2$, much smaller than the earlier optimised certificate. Whether infinite-dimensional operators can attain the
  constant is open, as is $p \ge 2$ with $n<m$. Unrefereed candidate.

## Relationship to earlier work

The question of how the constant depends on the matrix size is T. Zhang's (Problem 1.14; Bourin and Zhang's Problem
5.9), and the statement proved is Qiu's remark. This is a direct follow-up to the Evidence Press release
[Sharp constants for sums of matrix moduli when 1<p<2](/releases/schatten-sum-of-moduli-constants/)
([DOI 10.5281/zenodo.24237738](https://doi.org/10.5281/zenodo.24237738)), which found the exact constant when
$m \ge n$, solved the rank-one problem and certified at nine exponents that $3\times3$ pairs beat rank one. This release
answers the attainment part of that release's first next project and its third next project for every exponent
between 1 and 2; it does not change that release. The type of extremal family goes back to Pang. Lin and Zhang
($p=2$), Tang and Zhang (many matrices) and Qiu ($p \ge 2$) settled the other ranges; Pang, Qiu and Zeng, Liu and
Ratnavelu refuted the conjectured formula for $1<p<2$.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in matrix analysis and operator theory | Knowing that for 1 < p < 2 no fixed matrix size attains the constant, and that rank-one examples are never optimal | The value of the constant remains open |
| Anyone computing the constant numerically | Fixed-size searches can only give lower bounds; extremising families need growing ranks | The certified jumps are tiny |
| Researchers on Schatten-norm inequalities for p ≥ 2 | A clean contrast: growth stops at n = m there, but n < m for p > 2 is open | Unrefereed candidate |

## Why the problem matters

The matrix modulus is the most natural analogue of the absolute value, and Lee's constant measures how far it is from
behaving like one. Knowing that the worst case keeps getting worse as matrices grow, for every exponent between 1 and
2, explains why finite computer searches have kept finding slightly larger values, and tells future work that the
constant has to be found by analysis in infinite dimension rather than by search in a fixed size.

## How to inspect or reproduce the recorded checks

With Python 3.12 or later and mpmath 1.3.0 (`pip install -r requirements.txt`), from the archive root:
`python3 -I -B -O code/gap_bounds.py --out out` (about 20 seconds; ends "STATUS PASS") and
`python3 -I -B -O code/perturbation_examples.py`. The outputs should equal `results/` byte for byte;
`tools/compare_outputs.py` excludes interpreter, environment and timing fields (none are printed) and allows, as a
declared fallback, a relative $10^{-20}$ on printed decimals. `--negative-control` must make `gap_bounds.py` exit 1.
GitHub CI on Linux reruns both programs, the comparison and three negative controls.

## The most valuable next projects

1. **The constant itself.** Find $c_p(m)$ for $1<p<2$, starting with Lee's two-matrix constant $c_p(2)$.
2. **The rate of growth.** How fast does $C_p(m,n)$ approach $c_p(m)$, and how large are the steps?
3. **Infinite dimension.** Can a family of Schatten-class operators attain $c_p(m)$? Remark 9 shows it would need
   infinite total rank.
4. **The other side of p = 2.** For $p>2$ and $n<m$, does $C_p(m,n)$ equal the $p \ge 2$ constant with $m$ replaced by
   $n$, as Zhang proved at $p=2$?

## What is in the evidence package

The paper (LaTeX source and PDF, 11 pages); `code/gap_bounds.py` and `code/perturbation_examples.py` (mpmath 1.3.0);
their outputs `results/gap_bounds.json`, `results/gap_bounds.stdout` and `results/perturbation_examples.stdout`;
`tools/compare_outputs.py`; `requirements.txt`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`; `RESEARCH_GATES.json`;
`REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`; `MANIFEST.sha256`; and
the CI workflow.
