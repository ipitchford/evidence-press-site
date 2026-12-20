## Summary

**The problem in practice.** Gradient descent is often run with gradients that are only approximately right: compressed before they are communicated, rounded to low precision, or produced by an inner solver that stops early. A standard model lets the gradient used at each step be wrong by up to a fraction $\delta$ of the true gradient, in any direction, chosen by an adversary. For a convex function whose gradient is $L$-Lipschitz, with a constant step $h/L$, two questions follow. After $N$ steps from a point whose objective value is within $\Delta$ of optimal, how small must the true gradient have become somewhere along the way? And which step makes that guarantee best?

**What was known.** Vernimmen and Glineur answered the first question exactly for small steps, $h<3/(2(1+\delta))$, where the worst case is a one-dimensional Huber function. For larger steps they bracketed the answer: the lower bound was the larger of two one-dimensional examples, the Huber function and a quadratic on which the errors make the iterates bounce. They computed the best step numerically and recommended a simple formula for it. Zhao later found a two-dimensional worst case for a single step.

**The answer in words.** This release gives the exact worst case for every number of steps $N\ge2$, every error level $0<\delta<1$ and every stable step $0<h<2/(1+\delta)$. There are four regimes. Two thresholds $h_L<h_R$ bound a window in which both classical examples are strictly beaten; there the worst functions combine a slow drift in one direction with bouncing in another, and for some steps they need a third direction. Each regime is backed by an explicit worst function and a matching certificate that nothing worse exists.

**Why practitioners should notice.** The best constant step always lies inside that window, exactly where the classical examples underestimate the worst case. Tuning the step so that the two classical examples balance is a trap: as $N$ grows that step moves towards the stability limit, where the true worst case is far above both examples, and it loses a factor that grows without bound. No constant step can guarantee better than $1/(\tfrac12+N\Phi^*(\delta))$, and for $\delta$ above about $0.24$ an explicit step attains this for long runs. The step recommended by Vernimmen and Glineur is within about 4% of optimal for $\delta\ge0.2$ at the horizons tabulated, but too short for small errors (up to 12.6% worse at $\delta=0.05$).

**What is not claimed.** Asymptotic optimality of the explicit step for $\delta$ below about $0.24$ is a conjecture. The tables and the figure are floating-point evaluations of the exact formulas. Varying steps, other error models in the worst case (unbiased random compression is covered only in expectation) and a distance-based denominator are not covered. The work is AI-assisted and internally checked; it is not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex with $L$-Lipschitz gradient and attained minimum, $f(x_0)-f_*\le\Delta$, and $x_{i+1}=x_i-(h/L)(g_i+e_i)$ with $g_i=\nabla f(x_i)$ and $\|e_i\|\le\delta\|g_i\|$. Let $C_N(h,\delta)$ be the supremum of $\min_{1\le i\le N}\|g_i\|^2/(L\Delta)$. Write $b=h\delta$, $k=h-1$, $s=h-b$ and $q=k+b$.

- **Theorem 1.** For every $N\ge2$, $0<\delta<1$ and $0<h<2/(1+\delta)$ the supremum is attained in dimension at most three, and $J=1/C_N$ equals $\tfrac12+Ns$ for $h\le h_L$, Formula A (an angular convex program) for $h_L<h\le1$, Formula B with a split test for $\max(1,h_L)<h<h_R$, and $1/(2q^{2N})$ for $h\ge h_R$. Inside $(h_L,h_R)$ the value strictly exceeds both one-dimensional examples. The thresholds solve explicit equations (R), (L−) and (L+).
- **Proposition 2.** Every minimax constant step lies in $[h_L,h_R]$, and so does the step $h_{\rm bal}$ that balances the two examples.
- **Proposition 3.** For $h_L^\infty(\delta)\le h<2/(1+\delta)$ and every $N\ge1$, $C_N\ge1/(\tfrac12+N\Phi(h,\delta))$, attained by a two-dimensional function with all gradient norms equal, where $\Phi=h(1-\delta)-(h\delta-v)^2/(2v)$ and $v=h-2\sqrt{h-1}$.
- **Corollary 4.** Over long runs the classical examples underestimate the worst case by a factor that tends to infinity as $h\uparrow2/(1+\delta)$, and $C_N(h_{\rm bal})/\min_h C_N\to\infty$.
- **Theorem 5 and Corollary 6.** $N C_N\to1/\Phi$ under explicit conditions (S) or (U); $\min_h C_N\ge1/(\tfrac12+N\Phi^*(\delta))$ for every $N$, where $\Phi^*$ comes from a quartic; the step $h_\infty(\delta)$ is asymptotically optimal wherever it satisfies (S) or (U), located in floating point as about $\delta\ge0.238$ and checked exactly at $\delta=0.3$, $0.4$ and $0.5$.
- **Conjecture 7.** $NC_N\to1/\Phi$ for every step above $h_L^\infty$ and every $\delta$, and best steps converge to $h_\infty(\delta)$.

## Technical account

**Normalisation and certificates.** The problem is rescaled to minimise the initial gap subject to a unit lower bound on the scored gradient norms. A flow lemma turns any nonnegative weighting of smooth convex interpolation inequalities into a lower bound on that gap, in closed form for arbitrary $N$; it is a feasible point of the dual of the performance-estimation program of Drori and Teboulle and of Taylor, Hendrickx and Glineur.

**Steps at or below one (Formula A).** The certificate reduces to a weighted sum of squared differences between neighbouring gradients. The worst trajectory places the gradients on a circle at nondecreasing angles; stationarity conditions, including coincident angles, and a multiplier ordering give the matching certificate.

**Steps above one (Formula B and the split).** The key is to average successive pairs of gradients. A common component drains the gap slowly while a second component alternates in sign. The sign of a single scalar $X_0$ decides whether earlier averages can enter later rows with nonnegative weights. When it cannot, the extremal function changes its common component after one step and needs three dimensions; the split value (S) gives the answer.

**Thresholds and the step.** The threshold equations are shown to partition the range completely, and endpoint certificates extend the bounds to both outer intervals. The step-size results reuse the certificate lemma with data from the two-dimensional alternating family.

## Evidence, assurance and limitations

- **Written proof.** The arguments for general $N$ are written out in Sections 4 to 8 of the paper; they are the proof.
- **Exact machine checks.** `verify/verify.sh quick` checks the symbolic identities and sign decompositions (including 714 positive coefficients), the full matrices and patterns for $N=2,3,4$, five threshold pairs, the degree-12 root of the two-step example, eight interval-certified instances, and the identities and region tests behind Section 3. The full mode adds 58 rejection tests, each of which must fail with a specific diagnostic, and an exact audit of 8,054 archived semidefinite comparisons.
- **Independent numerics.** A separate semidefinite program, written without the release code, agrees with the formulas on 120 random instances to a relative $9.3\times10^{-7}$, and to $2.2\times10^{-7}$ at named instances up to $N=32$.
- **Internal checking.** A five-perspective AI-assisted review of the manuscript, and an AI-assisted adversarial check of each headline claim; all points were addressed in the revision.
- **Release replay.** The frozen package was replayed once from a fresh extraction before release: the full verification reproduced its recorded output line for line, the step-size tables and the spot check were regenerated, and altered copies of the archived data were rejected. Research CI repeats the full verification on Linux.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant.
- **Limits.** The machine checks cover identities, signs, the expansions for $N=2,3,4$ and particular instances, not the general-$N$ argument itself. The $\delta$-range of the asymptotic result is a floating-point location. Only gradients after the start are scored; scoring $g_0$ as well can lower the value.

## Relationship to earlier work

The model and its exact small-step value are due to [Vernimmen and Glineur](https://doi.org/10.1016/j.neucom.2025.131883), whose two classical lower bounds and recommended step this release compares; the one-step two-dimensional extremizer is [Zhao's](https://doi.org/10.48550/arXiv.2610.00156). Performance estimation was introduced by [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0), and smooth convex interpolation by [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3). [De Klerk, Glineur and Taylor](https://doi.org/10.1137/19M1281368) bound one step under relative errors for strongly convex functions. An earlier Evidence Press release on [the Taylor–Hendrickx–Glineur final-gradient conjecture](https://doi.org/10.5281/zenodo.25430945) treats exact gradients and the initial distance; it shares no result with this one. The literature search was bounded; no priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | An exact multi-step worst case under relative gradient errors, with explicit extremal functions in up to three dimensions | Not refereed; the general-$N$ proof is written, not formalised |
| Performance-estimation researchers | Closed-form dual certificates for arbitrary $N$, and a case where worst functions need three dimensions | Section 9 of the paper says exactly which steps were machine-checked |
| Practitioners using compressed or low-precision gradients | Guidance on the constant step: avoid balancing the two classical examples; for moderate errors the Vernimmen–Glineur step is near-optimal | Worst-case only; needs $L$ and $\delta$; unbiased random compression is not covered in the worst case |
| Teachers | A worked example where the textbook one-dimensional worst cases fall short | The proof is long and technical |

## Why the problem matters

Inexact gradients are the rule in large-scale and distributed optimisation, and relative inexactness is the simplest model that captures compression, low precision and early-stopped inner solvers. Exact worst-case values make the trade-off between step size and robustness precise. Before this work the only lower bounds for several steps came from one-dimensional examples, and practitioners tuned steps against them; the exact answer shows that this tuning rule fails exactly where the best step lies.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. From the extracted folder, with Python 3.13, verify the checksums, create an environment and run the quick or full verification:

```sh
shasum -a 256 -c SHA256SUMS
python3.13 -m venv .venv
. .venv/bin/activate
python -m pip install -r verify/requirements.txt
./verify/verify.sh quick
./verify/verify.sh full
```

A successful run ends with `PASS quick replay` or `PASS full replay`, and a failed check returns a nonzero status. `verify/README.md` describes the optional floating-point regeneration of the step-size tables, Figure 1 and the independent semidefinite spot check. `CHECKS.md` maps each written argument to its exact check; `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the versions used.

## The most valuable next projects

- Prove Conjecture 7: the large-horizon limit for every step above $h_L^\infty$ and every $\delta$, including asymptotic optimality of $h_\infty(\delta)$ for small errors.
- Certify the $\delta$-range of the asymptotic result by interval arithmetic rather than a floating-point grid.
- Extend the exact analysis to varying step schedules, to the final gradient, or to a distance-based denominator.
- Formalise the certificate argument in a proof assistant.

## What is in the evidence package

- `paper/inexact.pdf` and `paper/inexact.tex`: the paper (31 pages) and its figure.
- `verify/`: the exact verification (`verify.sh`, `verify.py`, `domains.py`, `witnesses.py`, `extension.py`, `negative_controls.py`, `audit_grid.py`), the archived semidefinite comparisons (`grid.csv`, `precision.csv`) and the last recorded output (`full.log`).
- `verify/numerics/`: the floating-point step-size tables, the figure script and the independent semidefinite spot check with its log.
- `CHECKS.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: check map, guide for automated readers and research records.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `SHA256SUMS`, `LICENSE`, `LICENSE-CODE`: release records.
