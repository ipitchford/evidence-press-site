## Summary

**The question.** The Nelder–Mead method, published in 1965, is one of the most widely used ways to minimize a function when no derivatives are available. In two dimensions it moves a triangle: at each step it replaces the worst corner by a point on the line through that corner and the midpoint of the other two. For smooth bowl-shaped functions of two variables it has been known since 1998 that the triangle shrinks to zero size, but not that it shrinks to the lowest point. In the same year McKinnon gave smooth bowl-shaped functions on which it stops short.

**The answer.** In exact arithmetic, the standard method reaches the minimum of every strictly convex function of two variables that has bounded sublevel sets and that, everywhere except possibly at the minimum itself, is twice continuously differentiable and curves upwards strictly in every direction. This holds from every starting triangle whose corners do not lie on one line. McKinnon's examples each break one of the two smoothness and curvature conditions away from the minimum, so those conditions cannot simply be dropped.

**How it is proved.** Suppose the triangle stops short. Zooming in on it leads to a simpler limiting system, and an exact computer enumeration shows that a certain measure of the triangle's shape would then have to keep recovering, which is impossible. Two separately written programs carry out the enumeration in integer arithmetic.

**What is not claimed.** The theorem covers two variables, the standard rules and exact arithmetic only. It says nothing about three or more variables, speed, rounding errors or stopping tests. The proof is computer-assisted and AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant. No priority claim is made.

## Summary for specialists

The method is the standard unrestricted Algorithm NM of [Lagarias, Reeds, Wright and Wright](https://doi.org/10.1137/S1052623496303470) in the plane, with reflection, expansion, contraction and shrink coefficients $1,2,\tfrac12,\tfrac12$. An expansion point is accepted only if it is better than the reflection point, and a new vertex is placed after existing vertices of equal value.

Let $\mathcal G$ be the class of strictly convex $f\colon\mathbb R^2\to\mathbb R$ with bounded sublevel sets that are $C^2$ with positive definite Hessian on $\mathbb R^2\setminus\{x_*\}$, where $x_*$ is the unique minimizer.

- **Theorem 1.** For every $f\in\mathcal G$, every noncollinear starting triangle and any initial ordering consistent with the function values, all three vertices converge to the minimizer of $f$.
- **Corollary 2.** The same holds for $\varphi\circ f\circ T$ with $\varphi$ strictly increasing and $T$ an invertible affine map. This covers some objectives that are neither convex nor differentiable, such as $\sqrt{x^2+y^2+x^4}$.
- **Range of the class.** $\mathcal G$ contains every $C^2$ function with everywhere positive definite Hessian and bounded sublevel sets, and also functions that are degenerate or nonsmooth at the minimizer, such as $(x^2+y^2)^2+(x-y)^4$ and $(x^2+y^2)^{3/4}+(x-2y)^2$.
- **Sharpness.** McKinnon's example with $\tau=2$ is $C^1$ but not $C^2$; the one with $\tau=3$ is $C^2$, but its Hessian is singular along a line through the limit point. The method stalls on both. Neither condition can simply be removed at nonminimizing points, while the theorem shows that both may fail at the minimizer.

## Technical account

**Collapse and a potential.** The triangles shrink to zero diameter and the three vertex values reach a common limit $\ell$. Suppose $\ell$ exceeds the minimum. Near the level curve $f=\ell$, triangles are measured in units set by the curvature of that curve, and a shape score is defined that tends to zero. There are then arbitrarily late steps after which the score never again reaches its current value. The potential and the recovery strategy come from [Mack's](https://doi.org/10.5281/zenodo.23680640) proof for $x^2+y^2$.

**A limiting system.** Rescaling at such steps turns the method into a piecewise-linear system on five numbers: two gaps between function values and three squared side lengths of a flat triangle on a line. A uniform Taylor estimate controls any bounded number of steps when the curvature varies from point to point.

**Long reflection runs.** Two consecutive reflections of one type translate the triangle by the vector $d=A-C$, so a flat triangle can roll along the level curve for any number of steps. A convexity estimate compares the two ends of such a run and replaces the whole run by a single jump with two nonnegative parameters.

**A finite exclusion.** Lemma 7 states that no path of the limiting system survives 56 ordinary steps without recovering the score. It is checked by complete traversals with polyhedral cones in exact integer arithmetic:

| Program and coordinates | Initial cones | Branching nodes |
|---|---:|---:|
| `verify.py`: squared side lengths | 6 | 87,841 |
| `gram.py`: inner products | 8 | 87,870 |

Both traversals meet 504 jump sites and reach a largest depth of 47 ordinary steps. Every branch closes, which contradicts the choice of step, so $\ell$ is the minimum value and all vertices converge to the minimizer.

**What is new here.** The treatment of a general objective with varying curvature, the estimate for arbitrarily long reflection runs, the finite exclusion in the limiting system, and the extension to functions that are singular at the minimizer.

## Evidence, assurance and limitations

- **Finite calculation.** `sh verify.sh full` runs both traversals from the generators, using only the Python standard library. The two programs use different coordinates, starting covers and clipping code, but they implement one finite statement from one analytic reduction. They guard against programming errors, not against an error in the reduction.
- **Negative controls.** Nine deliberately defective runs, such as an omitted branch or a corrupted transition, must be rejected, and all nine are. No Python file contains an `assert`.
- **Independent probes.** Four scripts that share no code with the traversals check 19 hand identities symbolically, replay McKinnon's two examples exactly for 300 steps, follow the true iteration near a level curve from 24,000 starting indices (the score recovered within 11 steps, against a budget of 56), and run 160 random triangles on four functions, all ending within $3\times10^{-38}$ of the minimizer. These illustrate the theorem and are not part of the proof.
- **Internal checking.** The written proof was examined in repeated adversarial reviews by AI models and in a simulated five-role review. None of this is peer review.
- **Release replay.** The frozen package was replayed once from a fresh extraction on CPython 3.14.7 with one thread, and everything passed. Research CI runs the quick checks on Linux for the release commit.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant. The passage from the method to the finite system is a written proof and has to be read.
- **Limits.** The literal 1965 expansion rule, other or adaptive coefficients and different tie-breaking rules are outside the theorem. The proof is by contradiction and gives no rate and no iteration bound.

## Relationship to earlier work

[Nelder and Mead](https://doi.org/10.1093/comjnl/7.4.308) introduced the method. [Lagarias, Reeds, Wright and Wright](https://doi.org/10.1137/S1052623496303470) proved in 1998 that for strictly convex functions of two variables with bounded level sets the vertex values reach a common limit and the diameters tend to zero, without identifying the limit. [McKinnon](https://doi.org/10.1137/S1052623496303482) gave strictly convex examples on which the method converges to a point that is not stationary. [Lagarias, Poonen and Wright](https://doi.org/10.1137/110830150) proved convergence to the minimizer in 2012 for a restricted method that never expands, on $C^2$ functions with positive definite Hessian and bounded sublevel sets, and asked about the method with expansion. After the last accepted expansion the two methods coincide, so only runs with infinitely many expansions are new here.

[Mack](https://doi.org/10.5281/zenodo.23680640) proved convergence of the standard method on $x^2+y^2$, and hence on positive definite quadratics, with a proof checked in Lean. This paper builds on Mack's potential, recovery argument and compression of repeated reflections; the Lean verification does not cover the present theorem. Galántai's results ([2022](https://doi.org/10.1007/s11075-021-01221-7), [2024 on convex functions](https://doi.org/10.12700/aph.21.10.2024.10.12), [2024 survey](https://doi.org/10.3390/a17110523)) give common limiting values, and common limit points under extra conditions, without showing that the limit is a minimizer. No other Evidence Press release concerns the Nelder–Mead method.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in derivative-free optimization | A convergence theorem for the standard method with expansion | Two variables, exact arithmetic, no rate |
| Users of Nelder–Mead with two parameters | On covered functions, the ideal method cannot stall above the minimum | Rounding and stopping tests are not covered |
| Authors of optimization libraries | SciPy's default acceptance rules match the rules studied | Adaptive and literal 1965 rules are not covered |
| Researchers in computer-assisted proof | An exact exclusion that could become a checked certificate | The reduction to it is not formalised |

Many practical objectives are not convex and lie outside the theorem. The SciPy comparison refers to the source of version 1.17.1 with `adaptive=False` and no bounds.

## Why the problem matters

Nelder–Mead is a default choice in widely used software, yet its theory has lagged far behind its use. McKinnon's examples showed that smoothness and convexity alone do not protect it, which left open what does. A theorem on a natural class of functions separates the behaviour of the method from the peculiarities of a few examples: in two dimensions, stalling at the wrong point on a strictly convex function with bounded sublevel sets requires a point, other than the minimum, where the function is not twice continuously differentiable or its Hessian is singular.

## How to inspect or reproduce the recorded checks

Download `nelder-mead-plane-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 nelder-mead-plane-release.zip
mkdir nelder-mead-plane
unzip -q nelder-mead-plane-release.zip -d nelder-mead-plane
cd nelder-mead-plane
shasum -a 256 -c MANIFEST.sha256
PYTHON=/path/to/python3.14 sh verify.sh quick
PYTHON=/path/to/python3.14 sh verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The verifier requires exactly CPython 3.14.7 and needs no other package. The quick mode ends with `PASS quick: diagnostics only`; the full mode takes about two minutes on one core and ends with `PASS full: both complete traversals closed`. The commands for the four probes in `extra/` are in the README. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Three or more dimensions: find an analogue of the potential and of the limiting system.
- The literal 1965 expansion rule and other coefficients, including adaptive ones: each needs new branch rules and a new calculation.
- A rate, or a bound on the number of steps to a given accuracy, and a statement that covers floating-point arithmetic and a stopping test.
- A checked certificate for the finite exclusion, a formal proof extending Mack's Lean development, or a conceptual proof without the calculation.

## What is in the evidence package

- `paper.pdf` and `paper.tex`: the paper (19 pages) and its source.
- `verify.sh`, `verify.py`, `gram.py`, `checks.py`, `reference.py`: the launcher, the two traversals, the diagnostic checks with the nine negative controls, and an independent enumeration for shallow cases.
- `extra/`: four probes (identities, McKinnon's examples, recovery of the score, random runs).
- `AI_INDEX.md`, `RESEARCH_GATES.json`: a claim and file index for automated readers, and dated research records.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `MANIFEST.sha256`, `LICENSE`: release records and licences (text CC0-1.0, code MIT).
