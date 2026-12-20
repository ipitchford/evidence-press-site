## Summary

**The problem in practice.** Gradient descent takes a fixed number of steps against the gradient and normally reports the last point it reached. It could just as well report a fixed weighted average of all the points it visited, at no extra cost in gradient evaluations. Worst-case guarantees are stated for smooth convex functions with gradient Lipschitz constant $L$, starting within distance $R$ of a minimiser, with steps $h_i/L$ fixed in advance. Long steps have recently been shown to speed up gradient descent, but they make the last point erratic, so the question is whether a well-chosen average comes with a better worst-case guarantee than the last point.

**What was known.** Luner and Grimmer proved that whenever the worst case of the last point equals a simple benchmark ($LR^2/(2+4s)$ for the objective gap, $LR/(1+s)$ for the gradient norm, with $s$ the sum of the normalised steps), no average can do better. They asked whether averaging helps in every other case.

**The answer in words.** For one and two steps the answer is yes, exactly: some fixed average beats the last point if and only if the last point's worst case is strictly above the benchmark, for both the objective gap and the gradient norm, for every pair of positive steps, and in every dimension. For two steps a short closed-form test says when this happens, and the improving weights are written down. At some step pairs every improving average must use all three points. At four steps the dimension changes the answer: on the real line, the steps $(2,\tfrac52,1,\tfrac{7}{10})$ leave the last point above the benchmark for the gradient norm, yet every other average is worse still. In the plane and beyond, the same steps give a worse last point, and an average beats it.

| Number of steps | Does an average beat the last point whenever the last point misses the benchmark? | Status |
|---|---|---|
| 1 or 2 | Yes, in every dimension and for both measures; explicit test and weights | proved (Theorem 1) |
| 3 | Conjectured, in the dimension-free sense | numerical evidence only |
| 4 or more | No on the real line for the gradient norm (Theorem 2); open in the dimension-free sense | proved counterexample on the line |

**What is not claimed.** The optimal average and its value are not computed. Three or more steps in the dimension-free sense, the objective gap at three or more steps in any fixed dimension, and strongly convex classes remain open. In the examples tested, choosing shorter steps in advance did better than the best average found, so averaging is a repair for steps already taken, not a substitute for good steps. The work is AI-assisted and internally checked; it is not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex with $L$-Lipschitz gradient, $\|x_0-x_*\|\le R$, $x_{i+1}=x_i-(h_i/L)\nabla f(x_i)$ with $h_i>0$, and $z_\sigma=\sum_j\sigma_jx_j$ for weights $\sigma$ in the simplex, fixed before the instance. Normalised scores: $W=2A/(LR^2)$ for the gap and $W=G^2/(L^2R^2)$ for the norm, with benchmark $H(s)=1/(1+2s)$ or $1/(1+s)^2$ and cutoff $B=3/2$ or $\sqrt2$.

- **Theorem 1, one step.** The unique optimal output has $\sigma_1=\min(1,B/h)$; averaging helps if and only if $h>B$.
- **Theorem 1, two steps.** With $a=h_0$, $b=h_1$, $Q=(a-1)^2(b-1)^2$, $M=(b-1)^2/(1+a)^2$ and $m=(a-1)^2H(b)$, some average beats the last point, $\inf_\sigma W(\sigma)<W(e_2)$, exactly when $W(e_2)>H(a+b)$, which holds exactly when $\max\{Q,M,m\}>H(a+b)$. Otherwise $e_2$ is the unique optimal average. The statement holds in every fixed dimension and for the dimension-free (performance-estimation) worst case, with the same weights.
- **Proposition 6.** At $(a,b)=(9/5,B)$ every improving average lies in the interior of the simplex.
- **Theorem 2 (gradient norm).** For $h=(2,\tfrac52,1,b_1,\dots,b_m)$ with $\sum b_j=\tfrac7{10}$ and $b_1\ge\tfrac23$ (simplest case $(2,\tfrac52,1,\tfrac7{10})$, benchmark $5LR/36$): in dimension one the last point has worst case $5LR/26$ and every other average is strictly worse; in every dimension $d\ge2$ the last point has worst case at least $LR\sqrt{5/23}$ (equality at four steps) while $(7x_1+8x_2)/15$ has worst case at most $3LR/7$.
- **Propositions 1 and 2 (any $N$).** Prefix and last-segment reductions, a sufficient condition, and a slack-mixing principle for the gap.
- **Conjecture 1.** For every $N$, both metrics, in the dimension-free sense: averaging helps if and only if the last point is above the benchmark. Theorem 2 shows the fixed-dimension form is false for the norm in $d=1$, $N\ge4$.

## Technical account

**Lower bounds for every average.** A clipped quadratic (a Huber function) whose gradient stays constant along the whole trajectory gives the benchmark as a lower bound for every average at once (Lemma 1, a restatement of the Luner–Grimmer construction). Three one-dimensional witnesses, the quadratic and two Huber functions, give the scores $Q$, $M$ and $m$ (Lemma 2).

**Upper bounds by dual certificates.** Performance-estimation duality turns each upper bound into a nonnegative combination of interpolation inequalities whose residual is a positive semidefinite form. When the threshold quantity is at most the benchmark, a certificate at the last point matches it, so no average helps (Proposition 4). When a step exceeds the cutoff, an average along that segment acts as a shorter step (Proposition 3). The hard case is a first step that overshoots followed by a short second step: there the proof mixes the last point with a point of the first segment, using a slack in the certificate for the gap (Proposition 2) and, for the gradient norm, which is not convex along segments, a perturbation argument at a degenerate dual certificate (Lemma 3).

**The obstruction on the line.** Two one-dimensional functions, started on opposite sides of the minimiser, overshoot it in different ways, meet at the same third point $27/52$ and then descend the same plateau to $5/26$. The weighted mean of their positions stays above $5/26$ at every earlier point, so any average that puts weight before the end is worse on one of the two runs. In the plane a projection onto a small polygon is a worse instance for the last point, and the fixed average $(7x_1+8x_2)/15$, one step of length $4/3$ from $x_1$, beats it.

## Evidence, assurance and limitations

- **Written proofs.** Theorems 1 and 2 and Propositions 1 to 6 are proved in full in the paper.
- **Exact replay.** The verification bundle checks the algebra and sign conditions of Theorem 1 and Propositions 3 to 6: SymPy identities, 98 real-algebraic region implications (96 decided by the Z3 solver, 2 by SymPy), exact finite Gram tests on 32 schedule–metric pairs, and the four tabulated examples. The four-step case of Theorem 2 is checked by a standard-library verifier in exact rational arithmetic (720 and 120 signed cone identities, a rational dual certificate for $5/23$, the planar inequalities).
- **Negative controls.** Each region implication has a false alternative that must be satisfiable; 12 corrupted certificates are run under plain and optimised Python (24 runs); 17 corrupted inputs to the obstruction verifier must fail; four corruptions of the numerical records must be caught. All fire as required.
- **Not machine-checked.** Propositions 1 and 2 and the longer tails of Theorem 2 are written proofs only. The three-step evidence for Conjecture 1 is numerical, with many solver statuses reported as inaccurate; a second solver was used near the boundary.
- **Internal checking.** A separate AI model reviewed the argument and the programs adversarially in three rounds, the last on Theorem 2; an AI-assisted referee-style review was made of the paper and its revision. `CHECKS.md` lists each proof obligation, its treatment and its controls.
- **Release replay.** The frozen package was replayed once from a fresh extraction before the DOI was added (`./verify.sh full` passed in under a minute on one core); research CI runs the quick mode on Linux.
- **Assurance.** AI-assisted; internally checked by exact replay and adversarial model review; not peer reviewed; not formalised in a proof assistant.

## Relationship to earlier work

The question and the benchmark theorem are [Luner and Grimmer's](https://doi.org/10.1287/moor.2024.0449). Fithian, Niazadeh and Nuti gave a one-step example against the displayed strict-benchmark form of their conjecture; this release answers the question as posed in prose, comparing with the actual worst case of the last point. The method is performance estimation as introduced by [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0), made exact by the interpolation conditions of [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3). The one-step curve is known for steps up to 2: for the gap it is the one-step case of Kim's exact rate, and for the gradient norm the one-step case of the final-gradient conjecture, proved by J. D. Jones (October 2026) and independently in the earlier Evidence Press release [doi:10.5281/zenodo.25430945](https://doi.org/10.5281/zenodo.25430945); this release extends it to longer steps and draws the averaging consequence. The four quantities in the two-step test appear for the gap on $[0,2]^2$ in Eloi's thesis, attributed to Daccache. Long-step schedules such as the [silver stepsizes](https://doi.org/10.1007/s10107-024-02164-2) motivate the setting. The literature search was bounded; no priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | An exact threshold for averaging at one and two steps, and an explicit example showing that the answer can depend on the dimension | Two steps only for the positive result; the dimension-free question is open from three steps |
| Performance-estimation researchers | A case where the dimension-free worst case (what performance estimation computes) and the worst case on the line give opposite answers | The obstruction concerns the gradient norm; no analogue for the gap is known |
| Practitioners using long steps | A closed-form test for when post-processing the stored iterates certifiably helps, with the weights | Worst-case guarantees only; re-tuning the steps did better in the examples tested |
| Teachers | A small, fully worked example of duality certificates and of why dimension matters in worst-case analysis | The norm proof needs a perturbation argument that is technical |

## Why the problem matters

Long-step schedules for gradient descent have overturned the textbook picture of what a fixed step budget can achieve, but they make the last iterate oscillate, and averaging is the classical remedy. Knowing exactly when averaging improves a worst-case guarantee tells designers of step schedules and of output rules which of the two to adjust. The dimension effect at four steps is a warning for the method itself: performance estimation computes the worst case over all dimensions, and an answer obtained there need not hold for problems in a fixed low dimension.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With CPython 3.13 or later, the pinned SymPy and mpmath, and the Z3 5.1.0 executable on the search path, run from the folder `verify`:

```sh
cd verify
python3 -m pip install -r requirements.txt
./verify.sh quick
./verify.sh full
python3 -B -O certificate.py G 9/5 sqrt2
python3 -I -B -O obstruction.py
```

The full mode took under a minute on one core of an Apple M2. It also runs the false alternatives and corrupted certificates that must fail. `certificate.py` prints the exact lower and upper bounds and the weights for any rational schedule of two steps. `CHECKS.md` maps each proof obligation to its checks, and `REPLAY_RECEIPT.md` records the release replay. The numerical experiments are optional and need the packages in `requirements-discovery.txt`.

## The most valuable next projects

- Prove Conjecture 1 at three steps in the dimension-free sense, for example by extending the slack-mixing principle with a substitute for convexity for the gradient norm.
- Decide the fixed-dimension cases still open: the gap in any dimension and the norm in dimensions two and above, from three steps; and the norm on the line at three steps.
- Describe the optimal average and its value, even for two steps.
- Map the region where averaging helps for long schedules, as Figure 1 does for two steps.

## What is in the evidence package

- `paper/averaging.pdf` and `paper/averaging.tex`: the paper (23 pages), with `paper/regions.pdf` (Figure 1).
- `verify/`: the exact verifiers (`verify.py`, `regions.py`, `certificate.py`, `obstruction.py`), the negative controls, the optional numerical code and data, and the internal manifest.
- `CHECKS.md`: each proof obligation, its treatment and its negative controls.
- `AI_INDEX.md`, `RESEARCH_GATES.json`, `PROVENANCE.md`: a guide for automated readers, research records and provenance.
- `REPLAY_RECEIPT.md`, `SHA256SUMS`, `CITATION.cff`, `LICENSE`, `LICENSES.md`: release records and licences.
