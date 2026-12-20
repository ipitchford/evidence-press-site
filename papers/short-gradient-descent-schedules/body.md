## Summary

**The problem in practice.** Gradient descent takes steps downhill, and the length of each step has to be chosen in advance. Recent work showed that a schedule mixing ordinary steps with occasional long ones provably beats any constant step. Yet even for two steps, nobody had proved exactly how badly the method can do for every pair of step lengths. Without that, it is hard to say which short schedules are good, or why.

**What was known.** Two master's theses from Louvain (Daccache, 2019; Eloi, 2022) conjectured a four-term formula for the worst case of two steps. For smooth convex functions the formula was known when both steps are at most 1.5 (in units of 1/L), where it reduces to a single term, and for two equal steps. The best pair of steps had been located numerically, to six decimals, by a branch-and-bound search.

**The answer in words.** The paper proves the conjecture for every pair of step lengths between 0 and 2 and every degree of strong convexity. Two steps can go wrong in four distinct ways: a nearly flat function on which the steps make little progress; a bowl that long steps overshoot; and two functions with a single bend, one that punishes a short step followed by a long one and one that punishes the reverse. The worst case is whichever of the four is largest, and a one-dimensional function always achieves it. Three consequences follow.

- **Order matters, and the shorter step should come first.** Taking the shorter step first is never worse. Without strong convexity, the wrong order can cost up to (5+4√2)/7 ≈ 1.52 times as much, and this happens at the best schedule.
- **The best pair of steps is known exactly.** Without strong convexity it is √2 ≈ 1.414 followed by (3+√(9+8√2))/4 ≈ 1.877, where three of the four mechanisms tie. Its worst case is about 2% below that of the best constant step.
- **Three steps are different.** With any number N of steps, a worst case never needs more than N dimensions. With three steps, some schedules need all three, and on whole boxes of schedules a function in a plane is worse than every one-dimensional function. The shorter-first rule also fails for three steps.

| Two steps (a, b), no strong convexity | Value | Status |
|---|---|---|
| Worst case for both steps at most 1.5 | 1/(1+2a+2b) | known (Grimmer and Shen) |
| Worst case anywhere else in [0, 2]² | largest of four explicit terms | proved here |
| Cost of taking the longer step first | at most (5+4√2)/7 ≈ 1.522 | proved here |
| Best pair | (√2, 1.877), doubled worst case ≈ 0.13189 | proved here (located numerically before) |

**What is not claimed.** No formula is given for three steps in general: the three-step results hold without strong convexity, at the points of a grid with spacing 0.1 and on sixteen certified boxes, and they rely on exact computer certificates. Whether N dimensions are ever needed for four or more steps, and which order of three steps is best, are open. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be $L$-smooth and $\mu$-strongly convex with $\kappa=\mu/L\in[0,1)$, start at distance $R$ from a minimizer and run $x_{i+1}=x_i-(h_i/L)\nabla f(x_i)$ with $h\in[0,2]^N$. Let $V(h,\kappa)$ be the supremum of $(f(x_N)-f_*)/(LR^2)$; the paper works with the doubled value $t=2V$.

- **Theorem 2 (two steps).** For all $(a,b)\in[0,2]^2$ and $\kappa\in[0,1)$, $2V(a,b)=\max\{H,Q,M,m\}$ with four explicit rational functions of $(a,b,\kappa)$, attained by a one-dimensional function in every dimension. At $\kappa=0$:
  $2V=\max\{\tfrac{1}{1+2a+2b},\,(1-a)^2(1-b)^2,\,\tfrac{(1-b)^2}{(1+a)^2},\,\tfrac{(1-a)^2}{1+2b}\}$.
- **Corollary 3 (order).** If $a\le b$ then $V(a,b)\le V(b,a)$ for every $\kappa$. At $\kappa=0$, $V(b,a)/V(a,b)\le(5+4\sqrt2)/7$, with equality at the optimal schedule.
- **Proposition 4 (optimal pair).** At $\kappa=0$ the minimum of $V$ over $[0,2]^2$ is attained at $(\sqrt2,b_0)$ with $b_0=(3+\sqrt{9+8\sqrt2})/4$; its doubled value $\approx0.1318920$ is a root of $16x^4+8x^3+17x^2-10x+1$.
- **Theorem 6 (dimension, any $N$).** For $h\in(0,2]^N$ the worst case is attained. If it exceeds $Q=\prod_i(1-h_i)^2$, every worst-case history has rank at most $N$; in all cases some worst case has rank at most $N$. Remark 5: the hypothesis cannot be dropped.
- **Theorems 8 and 9 (three steps, $\kappa=0$).** The best one-dimensional worst case is the maximum of seven explicit rates (analytic). With exact certificates: planar worst cases beat every scalar one on sixteen closed boxes; $V$ is determined at all 9,261 points of $\{0,0.1,\dots,2\}^3$; five schedules, two interior to the cube, need rank three, with the same on unquantified neighbourhoods.
- **Corollary 11.** $V(0.1,0.1,1.6)=1/8>15/121=V(0.1,1.6,0.1)$; on the grid the increasing order is strictly beaten for 267 of 1,750 multisets, by a factor of up to $32/25$.

## Technical account

**Certificates read from the worst functions.** Exact interpolation (Taylor, Hendrickx and Glineur) turns the worst case into a semidefinite program; a dual certificate is a set of nonnegative weights on the interpolation inequalities that leaves a positive semidefinite residual. The proof builds the weights from the four one-dimensional attaining functions. Each attaining function supplies a null vector of the residual; removing it reduces the semidefinite test to a 2×2 matrix whose determinant factors into differences of the competing rates. Sections 4 to 10 of the paper handle each mechanism, its region of the square and the ties between regions.

**Where the new ground is.** Without strong convexity the formula was already known on $[0,3/2]^2$, where it equals $H$. The new region is the L-shaped remainder of the square, which is exactly where the order effects and the optimal schedule live. With strong convexity the whole square is new.

**Dimension.** For any $N$, the structure of this particular objective removes two degrees of freedom from every optimal history whenever the worst case beats the unit quadratic. This improves the $N+2$ dimensions given by exact interpolation, and unlike generic rank bounds for semidefinite programs it applies to every optimizer.

**Three steps.** The scalar envelope is proved analytically. The planar and three-dimensional results use exact rational upper certificates (8,205 of them), 25 isolated roots with contraction certificates, and exact polynomial sign tests with subdivision on the sixteen boxes.

## Evidence, assurance and limitations

- **Analytic proofs:** Theorem 2, Corollary 3, Proposition 4, Remark 5, Theorem 6 and Theorem 8. The symbolic scripts expand the polynomial identities that the text states (73 for two steps).
- **Computer-assisted, exact:** Theorem 9 and Corollary 11, and four values with strong convexity, for the stated finite sets and boxes only. The verifiers use rational and certified interval arithmetic and run under `python -O` by design with explicit checks; the two extension scripts that use `assert` refuse to run under `-O`.
- **Floating-point cross-checks (not proofs):** an independently written semidefinite formulation agrees with Theorem 2 at 2,999 of 3,000 random inputs (one solver failure; largest absolute deviation 6.2×10⁻⁶) and with the three-step grid at 466 points to 7.3×10⁻⁹, with matching numerical ranks.
- **Internal checking:** a simulated five-perspective review and two rounds of adversarial review by a second AI model; `REVIEW.md` lists the findings and how each was handled. Corollary 11 was added after the adversarial rounds and was checked by hand and by its exact script.
- **Release replay:** the frozen package was run once from a fresh extraction on one thread. Every exact check passed and reproduced its recorded output, both figures were regenerated pixel-identical, the paper rebuilt to identical text, and three altered copies of the certificate data were rejected. Continuous integration on Linux reruns the exact checks and the negative controls.
- **Assurance:** AI-assisted, internally checked, not peer reviewed, not formalised in a proof assistant.
- **Limits:** no formula for the whole three-step cube; neighbourhood sizes in Theorem 9(3) not quantified, and three of the five rank-three schedules have a step equal to 2; rank for $N=4,5$ and optimal schedules with strong convexity are numerical observations only. Worst-case statements say nothing about typical performance.

## Relationship to earlier work

The four-term formula was conjectured by Daccache (2019) and Eloi (2022) in Louvain master's theses; Daccache proved it on $[0,1]^2$. Setting the noise to zero in Grimmer and Shen gives the value on $[0,3/2]^N$ without strong convexity, and Kim and Rotaru, Glineur and Patrinos treat constant steps. The optimal two-step schedule was found and certified numerically by [Das Gupta, Van Parys and Ryu](https://doi.org/10.1007/s10107-023-01973-1); the closed form and analytic proof are given here. Performance estimation is due to [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0) and was made exact by [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3). Long-step schedules, which motivate the question, include those of Grimmer, [Grimmer, Shu and Wang](https://doi.org/10.1287/ijoo.2024.0057) and the silver schedule of Altschuler and Parrilo ([I](https://doi.org/10.1145/3708502), [II](https://doi.org/10.1007/s10107-024-02164-2)); the silver schedule begins with the pair (√2, 2), whose doubled worst case is 3−2√2 ≈ 0.172 by Theorem 2. The seven three-step scalar rates appear in Eloi's thesis, and an archived manuscript proves a planar-versus-scalar separation on two cubes with a second step above 2. The companion Evidence Press release on [the Taylor–Hendrickx–Glineur final-gradient conjecture](https://doi.org/10.5281/zenodo.25430945) treats the final gradient of constant-step gradient descent, a different quantity. The literature search was bounded; no priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in first-order methods and performance estimation | A complete exact answer for two steps with explicit certificates and attaining functions; a rank bound for any number of steps; certified three-step data to test conjectures against | Three-step results hold without strong convexity, on a grid and on boxes only; sharpness of the rank bound for four or more steps is open |
| Designers of step-size schedules | Two-step order rule, the cost of the wrong order, and the exact best pair | Two steps only; for three steps the order rule fails |
| Users of numerical worst-case solvers | Search worst cases in at most N dimensions when the worst case beats the quadratic; do not trust one-dimensional stress tests beyond two steps | Deterministic, exact gradients; worst-case behaviour only |

## Why the problem matters

Step-size schedules with occasional long steps are the main recent advance in the theory of plain gradient descent, and their analysis rests on exact worst cases computed one schedule at a time. Two steps are the smallest case in which the order and the mix of step lengths matter. An exact answer there shows which mechanisms decide the worst case, gives a closed-form benchmark against which numerical schedule searches can be checked, and, through the rank bound and the three-step examples, tells anyone who searches for worst cases numerically how many dimensions the search must allow.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). From the top folder:

```sh
cd verify/twostep && uv run -q --no-project --python 3.14 --with sympy==1.14.0 --with mpmath==1.3.0 sh -c 'PYTHON=python sh verify.sh quick'
cd ../threestep && uv run -q --no-project --python 3.14 --with sympy==1.14.0 --with mpmath==1.3.0 --with python-flint==0.9.0 sh -c 'PYTHON=python sh verify.sh full'
cd ../extensions && uv run -q --no-project --python 3.14 --with sympy==1.14.0 --with mpmath==1.3.0 --with python-flint==0.9.0 python verify_corollaries.py
uv run -q --no-project --python 3.14 python order_three_step.py
```

The two-step check takes about 20 seconds and the three-step check under a minute on one laptop thread. Each stops with an error if any check fails. Compare the printed output with `verify/RECEIPTS.md`, ignoring the timing lines. `REPLAY_RECEIPT.md` records the release replay, and `ENVIRONMENT.txt` the versions and the comparison rule used on Linux.

## The most valuable next projects

- Find a formula for the worst case of three steps on the whole cube, including the boundaries between one-, two- and three-dimensional worst cases.
- Decide whether N dimensions are ever needed for four or more steps.
- Find a rule, or even a conjecture, for the best order of three or more steps.
- Extend the closed-form optimal pair of steps to strongly convex functions.

## What is in the evidence package

- `paper/shortgd.pdf` and its LaTeX source: the paper (40 pages).
- `verify/twostep/`: exact checks of the two-step theorem.
- `verify/threestep/`: exact certificates and checks for the three-step results, with the grid table `grid.csv`.
- `verify/extensions/`: exact checks of the corollaries and of the three-step order comparison, and the floating-point cross-checks.
- `figures/`: the two figures and the script that draws them.
- `AI_INDEX.md`, `CLAIM_BINDING.md`, `REVIEW.md`: claim index, claim-to-theorem binding and the internal review record.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`: release records.
