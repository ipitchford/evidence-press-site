## Summary

**The picture.** Customers or jobs arrive at a single server, wait their turn and are served, each taking the same fixed time. A capacity planner often knows only two numbers about the arrivals: the average gap between them and how much the gaps vary (their variance). The safe planning number is then the worst possible average wait over every arrival pattern with that average and that variance.

**What was believed.** Two classical bounds (Kingman's and Daley's) are guaranteed but loose. Since 1992 a conjecture of Daley, Kreinin and Trengove (their Conjecture II) has held that the worst case is a simple two-value pattern: some customers arrive together, with a gap of zero, and the rest after one longer gap. Values computed from such two-value patterns have been used as candidate worst cases.

**What this release shows.**

> **A worst case computed from a two-value arrival pattern is not a guaranteed worst case.** The 1992 conjecture fails, three-value patterns can do strictly worse than every two-value pattern, and a certificate checked in exact arithmetic pins the true worst case at a benchmark point inside a narrow bracket, well below the classical bound.

- **The conjecture is false.** An exact five-step calculation in rational arithmetic exceeds the conjectured value. For every level of arrival variability there is a load at which the conjectured pattern is not even the best among nearby two-value patterns, and with random service the conjectured value is exceeded for any positive service variance.
- **Three values beat two.** At a benchmark point (average gap 1, variance 1, load 1/2), an explicit three-value arrival pattern gives a longer average wait than every two-value pattern, by a margin certified in exact arithmetic. The separation survives a small amount of service variability.
- **Nearly regular arrivals, worked out exactly.** When the gaps vary only a little (variance $v$ near zero), the worst case is identified to second order at fixed load, and in two narrow load windows, near load 1/2 and near load 2/3. In both windows the worst patterns use three values, and their advantage over every two-value pattern peaks at $v^2/8$ and $27v^2/256$ respectively.
- **A certified bracket.** At the benchmark point the true worst case lies between 0.5974 and 0.6356, a bracket of width about 0.038, against the classical bound 0.75.

**What this does not change.** The gains are small in absolute size: below about 1.2% of the waiting time in the examples computed, and 0.0095% in the five-step disproof. The practical message is that a two-value value cannot be quoted as a distribution-free upper bound, not that waits are much longer than believed. The exact worst case at any fixed variability is still unknown: the bracket is a certificate, not a solution. No field use or operational effect is shown.

## Summary for specialists

Let $U$ be the interarrival time with $\mathbb{E}U = 1$ and $\operatorname{Var} U = v$, and let service be constant, equal to the utilisation $\rho < 1$ (GI/D/1). Write $D^*(\rho, v)$ for the supremum of the stationary mean wait over all such arrival laws, $D_2^*$ for the supremum over two-point laws, and $F_0$ for the two-point law with an atom at zero.

- **Theorems 3.1, 3.3 and 3.5.** A five-step rational disproof of Conjecture II at $q = 1/16$; for every $v > 0$ there is a load at which $F_0$ is not a local maximum within the two-point family; with random service the conjectured candidate is exceeded for every positive service variance.
- **Theorems 4.1, 4.3 and 4.4.** $D_2^*(1/2, 1) = 0.59574394\ldots < 2383/4000$, and an explicit three-point law has a 30-step lower bound above $11931/20000$. The separation persists for every service law with variance $10^{-8}$, with margin $7/17600$.
- **Theorems 4.5 and 4.7.** Splitting an atom strictly improves any law whose random walk can return exactly to zero, so no lattice law is a maximiser, and $F_0$ fails on an open dense set of parameters.
- **Theorem 5.4.** At fixed load, $D^* = A_\rho v + \beta_\rho v^2 + o(v^2)$ with explicit coefficients that $F_0$ attains.
- **Theorem 6.1.** In the window $\rho = 1/2 + \kappa v$, $D^* = v/2 + \Phi(\kappa) v^2 + O(v^3)$ with explicit three-point attaining laws. The excess over $D_2^*$ is $v^2/8$ at $\kappa = 1/2$ and zero at $\kappa = 1/4$ and $3/4$.
- **Theorems 7.1 and 7.2, Corollary 7.3.** In the window $\rho = 2/3 + \kappa v$ the second-order coefficient is explicit, three-point laws strictly win for $\kappa$ in $(1/2, 5/6)$, and the excess peaks at $27v^2/256$ at $\kappa = 2/3$. The proved remainder is $O(v^{5/2})$; the sharper $O(v^3)$ is numerical evidence only.
- **Theorem 8.1.** A rational drift certificate gives

$$0.59737 \le D^*(1/2, 1) \le 0.63557,$$

with the exact endpoints 0.59737385978015148… and 0.63556906521874509…, a width of 0.0381952…, against Daley's bound $3/4$. $D^*(1/2,1)$ is bracketed by a certificate, not solved.

## Technical account

**Why the conjecture fails.** For a fixed arrival law the stationary mean wait is a sum over random-walk paths (Spitzer's identity), and truncating the sum gives an exact lower bound. At $q = 1/16$ the five-step truncation for one two-point law is $8844125/268435456$, already above the conjectured value $4065/123392$; the excess, $203405/64692944896$, is tiny but exact. A derivative formula along the two-point family then shows, for every arrival variance, a load at which moving the lower atom away from zero increases the wait.

**Why a third value helps.** If an arrival law lets the queue's random walk come back exactly to zero, splitting one of its atoms into two nearby atoms, with the same mean and variance, strictly increases the wait. The pattern with a zero gap is of this kind at many loads, which is why it cannot be the maximiser there, and why the failures form an open dense set (Theorems 4.5 and 4.7). At the benchmark point a complete 30-interval partition with curvature bounds computes the exact two-point maximum, and an explicit three-point law beats it.

**The transition windows.** For nearly regular arrivals the wait is driven by rare short gaps. Near load 1/2 the second-order problem reduces to a scalar optimisation whose value is a scaled Huber function (a Moreau envelope of the absolute value), so the best laws put mass on three points in the middle of the window. Near load 2/3 two ordinary fluctuations can combine before a rare gap is paid for, and the scalar problem involves two independent copies of the fluctuation; it is solved exactly by a branch-and-bound in rational arithmetic (Theorem 7.1).

![Second-order coefficients in the two windows, with the shaded ranges where three-point laws strictly beat two-point laws](/assets/figures/worst-case-queueing-delay-two-moments-transition-windows.png "Figure 1 of the paper. Shaded: the ranges of κ where three-point laws strictly beat every two-point law.")

**The bracket.** The upper bound comes from a test function (a quadratic plus a spline) whose expected change over one arrival is controlled at every queue state, for every arrival law with the given moments. The checker verifies 3,663 interval inequalities, including 321 unbounded tails, in exact rational arithmetic, without any optimiser. The lower end is the 100-step truncation for an explicit three-point law. Together they remove about three quarters of the former gap between the best known law and Daley's bound.

![Values at mean 1, variance 1, load 1/2: the two-point maximum, the three-point witness, the certified bracket and the classical bounds](/assets/figures/worst-case-queueing-delay-two-moments-bracket.png "Figure 2 of the paper. The certified bracket is a certificate, not a solution.")

## Evidence, assurance and limitations

**Evidence.** Every general result has a written proof in the paper. Every deciding number is computed in exact rational arithmetic: the five-step disproof and its larger example, the two-point partition and the three-point witness, the recovery laws and certified intervals of the load-1/2 window, the branch-and-bound and 24 certified finite comparisons of the load-2/3 window, and the 3,663 interval tests of the bracket certificate. A separately written script repeats the deciding checks. Floating-point diagnostics, such as the extrapolated coefficients, are labelled and are not used in any proof. The release replay reran every check from a fresh copy and reproduced the recorded outputs; two deliberately corrupted certificates were rejected.

**Assurance.** Internal AI-assisted checking only: a five-role AI-assisted review of the source reports, a verification review of the revision and three AI proof audits by a second system (the last against the rewritten manuscript and its code), with every objection dispositioned in `REVIEW.md`. This is not peer review and not independent reproduction. The research, proofs, computations and drafting were carried out with AI assistance.

**Limitations.**

- The exact worst case at any fixed positive variance is not determined. At the benchmark point it is bracketed by a certificate, not solved.
- At load 2/3 the proved remainder is $O(v^{5/2})$; the $O(v^3)$ remainder is numerical evidence only.
- The asymptotic results describe nearly regular arrivals and say nothing uniform as the load approaches one.
- The improvements over two-point patterns are small in absolute size.
- No field use, operational decision or welfare effect is shown.

**A note on software.** Appendix B records two reproducible observations about one public software version, LINE Solver 3.0.10.0: its extremal routine returned a candidate value below the wait of an admissible arrival law with the same moments, and one solver method returned an incorrect value for a simple deterministic queue. An optional script reproduces both against the unmodified public release; other versions were not tested.

## Relationship to earlier work

Daley, Kreinin and Trengove stated the conjecture in their 1992 survey of waiting-time inequalities. Chen and Whitt developed algorithms for the conjectured value and stated the extremal-pair proposal as a conjecture. Their 2021 working paper reported numerical evidence that optima of the overall upper bound are two-point laws, and their 2022 optimisation study found numerical three-point candidates, including a three-point stationary point at load 0.5 for a fixed random service law, with the remark that three-point extremal laws seem likely for some loads. Those numerical results anticipate the usefulness of a third arrival point; the separation results here are exact and concern constant service and small service variance. A counterexample for a fixed service law with an atom at zero is attributed to Wolff and Wang (2003).

Kingman's and Daley's inequalities set the classical scale, and Lindley's recursion and Spitzer's identity underlie every computation. The scalar function of the load-1/2 window is a scaled Huber function, a Moreau envelope; the drift method of the bracket is that of Glynn and Zeevi and of Bertsimas and Natarajan. Related moment problems include the work of Gupta and Osogami, van Eekelen, den Hertog and van Leeuwaarden, and robust queueing in the sense of Bandi, Bertsimas and Youssef. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Capacity planners | Two-value worst cases are not safe | Gaps are small |
| Queueing theorists | Exact counterexamples and windows | Small variance only |
| Robust optimisation | A rational drift certificate | One benchmark point |

## Why the problem matters

A planner who quotes a worst-case wait from two numbers needs it to be an upper bound. This release shows that the long-standing two-value candidate is not one, explains why a third value helps, and narrows the true worst case at a benchmark point to a bracket of width about 0.038, with every deciding number checked in exact arithmetic.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later:

```sh
python -B run_all.py
```

This reruns every check in about 20 seconds and ends with "ALL CHECKS PASSED". The checks need only the Python standard library; the figures need Matplotlib and are skipped with a notice if it is missing. The release replay used Python 3.12 with Matplotlib 3.10.7 and reproduced the recorded outputs, apart from run times and the redrawn figures. GitHub CI reruns every check on Linux, compares the outputs with the recorded ones and checks that a corrupted certificate is rejected. The optional `software_check.py` needs the public line-solver 3.0.10.0 package, which is not included; it was not rerun at release.

## The most valuable next projects

- Extend the transition laws to every threshold load $1 - 1/m$, where $m$ ordinary fluctuations combine before a rare gap.
- Tighten the bracket at the benchmark point, with a richer test function or a search over more arrival values.
- Determine the exact worst case at a fixed positive variance, or show which number of arrival values suffices.
- Prove or refute the $O(v^3)$ remainder at load 2/3.

## What is in the evidence package

- `manuscript.pdf` (37 pages), `manuscript.tex`, `manuscript.bbl`, `references.bib`, `figure1.pdf` and `figure2.pdf`.
- `code/run_all.py`: the single runner.
- `code/disproof.py`, `code/two_point_certificate.py`, `code/transition_half.py`, `code/transition_two_thirds.py` and `code/bellman_certificate.py` with `code/bellman_certificate.json`: the exact checks and the bracket certificate.
- `code/indep_checks.py`: separately written exact checks; `code/make_figures.py` redraws the figures.
- `code/software_check.py`: the optional software check (needs the public package, not included).
- `code/results/`: the recorded outputs.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
