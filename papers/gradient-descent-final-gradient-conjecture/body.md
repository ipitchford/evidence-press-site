## Summary

**The problem in practice.** Gradient descent with a fixed step is the reference method of continuous optimisation, and the usual way to stop it is to check that the gradient has become small. For that test to mean anything, a user needs to know how small the gradient is guaranteed to be after a given number of steps, and which step size makes the guarantee strongest. For smooth convex functions with gradient Lipschitz constant $L$, the step is written $h/L$ with $0<h<2$, and $R$ is the starting distance to a minimiser.

**What was known.** In 2017 Taylor, Hendrickx and Glineur computed the exact worst cases numerically and conjectured a formula for every $N$ and every $h$ (their Conjecture 3). The formula has two branches: a "Huber" branch $1/(1+Nh)$ that governs short steps and a "quadratic" branch $|1-h|^N$ that governs long ones. In 2026 Zhao and Chikhi proved it at the single step $\bar h_N$ where the two branches meet, which settles the best constant step. In October 2026, before this release, J. D. Jones proved the whole curve for smooth convex functions, with a Lean formalisation. This release, prepared without knowledge of that work, gives an independent and longer computer-assisted proof. In December 2026 a note by S. Thirumal also claimed the strongly convex case.

**The answer in words.** The conjecture holds for every number of steps and every step size: after $N$ steps the gradient is at most $LR\cdot\max\{1/(1+Nh),\,|1-h|^N\}$, and some convex function reaches this bound. The proof is computer-assisted: exact symbolic identities, exact sign certificates in rational arithmetic, and rigorous interval arithmetic for the smallest cases.

| Step size $h$ | Worst-case final gradient (divided by $LR$) | Earlier status |
|---|---|---|
| $0<h<\bar h_N$ | $1/(1+Nh)$ | proved by Jones (October 2026) |
| $h=\bar h_N$ (best constant step) | $1/(1+N\bar h_N)$ | proved (Zhao; Chikhi) |
| $\bar h_N<h<2$ | $(h-1)^N$ | proved by Jones (October 2026) |

**Why practitioners should notice.** A one-line rule follows: the step

$$h_N=2-\frac{\ln(2N+1)}{N}$$

guarantees

$$\|\nabla f(x_N)\|\le\frac{LR}{2N+1-\ln(2N+1)}.$$

For long runs this is about half the guarantee of the textbook step $h=1$, and the rule is within 0.1% of the best constant step from $N=100$ (computed up to $N=2000$ and at $N=10^4,10^5,10^6$). The step depends on the horizon $N$, which must be fixed in advance. These are worst-case guarantees; they say nothing about typical performance.

**What is not claimed.** The strongly convex form of the conjecture, other stopping criteria, other methods and schedules, and inexact gradients are not covered; Thirumal's December 2026 note claims the strongly convex case. The work is AI-assisted and internally checked; it is not peer reviewed and not formalised in a proof assistant, although Jones's earlier proof of the same theorem is.

## Summary for specialists

Let $f$ be convex with $L$-Lipschitz gradient, $x_{k+1}=x_k-(h/L)\nabla f(x_k)$, $R=\|x_0-x_*\|$ and $\varphi_N(h)=\max\{1/(1+Nh),\,|1-h|^N\}$.

- **Theorem 1.1.** For every $N\ge1$ and $h\in(0,2)$, $\|\nabla f(x_N)\|\le LR\,\varphi_N(h)$, and the bound is attained. This is Conjecture 3 of Taylor, Hendrickx and Glineur in the smooth convex case $\mu=0$.
- **Propositions 3.1 and 3.2.** Even $N$, and odd $N$ with $h\ge\bar h_{N+1}$, follow by restarting halfway from the exact objective-gap rate of Kim and the exact gradient-from-gap rate of Rotaru, Glineur and Patrinos.
- **Lemma 5.1 and Theorem 5.5.** A rescaling lemma, under which the Huber constant is invariant, reduces every remaining case to the band $(\bar h_N,\bar h_{N+1}]$ for odd $N$. There Zhao's interval-mode certificate is deformed by a curvature parameter $\kappa<0$, fixed by a scalar tie equation; the deformed certificate keeps its block-triangular structure.
- **Sections 7 and 8.** All $2N-1$ multipliers are positive: by Arb ball arithmetic for odd $N\le71$, and in closed form for every odd $N\ge73$ (Lemma 8.3, Theorems 8.5, 8.6 and 8.13), with exact polynomial sign certificates and no branch-and-bound.
- **Corollary 9.1.** The step $h_N$ above gives the guarantee above, and $h_N\le\bar h_N$.

## Technical account

**Restart for even $N$.** Run $N/2$ steps and bound the objective gap with Kim's exact rate, then run $N/2$ more steps and bound the final gradient in terms of that gap with the exact rate of Rotaru, Glineur and Patrinos. The two constants multiply to the conjectured one. The same restart, split unevenly, covers odd $N$ for steps at or above $\bar h_{N+1}$.

**Reduction to a band.** For odd $N$ the remaining steps lie below $\bar h_{N+1}$. Proposition 4.1 turns the bound into a trajectory inequality (T) with no minimiser in it. Lemma 5.1 shows that rescaling the step and the function carries the inequality at one step to every smaller step without changing the Huber constant, and Lemma 5.2 passes to the limit at $\bar h_N$. Together they leave only the narrow band $(\bar h_N,\bar h_{N+1}]$.

**Deforming Zhao's certificate.** At $\bar h_N$ Zhao's interval modes give an exact certificate. In the band the certificate is deformed by one curvature parameter $\kappa<0$. A scalar tie equation fixes $\kappa$ (Lemma 6.1), and three annihilating functionals make the residual vanish (Lemmas 6.2 and 6.3). What remains is to show that every multiplier is positive.

**Positivity.** For odd $N\le71$ the multipliers are computed in Arb ball arithmetic on a cover of each band and shown positive (36 runs). For odd $N\ge73$ the multipliers have closed forms, proved by exact induction (Lemma 8.3). The $p_i$ reduce to a unimodality theorem, proved by Mellin-transform bounds (Appendix A), and three polynomial sign certificates checked exactly in Bernstein form. The $w_i$ reduce to a perturbation of Zhao's own inequality and are settled in exact rational arithmetic (Theorem 8.13).

## Evidence, assurance and limitations

- **Exact and rigorous checks.** The bundle `thg3-verify` reruns every computational step: exact SymPy identities for the closed forms, exact Bernstein and coefficient-sign certificates in rational arithmetic, and Arb ball arithmetic for the small cases. Every symbolic input is regenerated from source and compared with its certified hash; none is shipped. Every proof-carrying script refuses to run under `python -O`.
- **Negative controls.** Altered inputs must fail and do: a perturbed $S_1$ certificate (also fed to the cross-check), a weakened constant in the $w$-assembly, a zeroed error allowance in the $w$-blocks, a rescaled closed form and a perturbed base case in the induction, a tightened bound on $T_\ell$ (Proposition 8.10), the controls inside the $p_{N-2}$ certificate, and an optimised (`-O`) run.
- **Independent cross-check.** The Bernstein certificates are rechecked by a separate Arb evaluation that does not use the Bernstein routine.
- **Internal checking.** Each part was reviewed adversarially by a second AI model, and the manuscript by an AI-assisted referee-style review. The objections and responses are in `REVIEW.md`.
- **Release replay.** The candidate package was run once from a fresh extraction before release, in normal and optimised mode; the released files differ from it only in documentation. Research CI ran the quick checks on Linux for the release commit and passed.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant.
- **Limits.** The strongly convex case $\mu>0$ is not addressed. Some generated closed forms are too long to print and are checked by machine only. Section 11 of the paper lists what a referee should check first.

## Relationship to earlier work

The conjecture is due to [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3), building on performance estimation as introduced by [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0). The even case combines the exact rates of [Kim](https://doi.org/10.48550/arXiv.2412.04427) and of [Rotaru, Glineur and Patrinos](https://doi.org/10.48550/arXiv.2406.17506). The certificate at the switch step is [Zhao's](https://doi.org/10.48550/arXiv.2609.11784), answering a question of [Grimmer, Shu and Wang](https://doi.org/10.48550/arXiv.2410.16249); the optimal constant step, its value and its uniqueness are [Chikhi's](https://doi.org/10.48550/arXiv.2609.13765). This release extends the bound from that single step to the whole range, deforming Zhao's certificate across the band of steps where restart and rescaling do not reach. The literature search was bounded; no priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | A complete exact worst case for the final gradient of constant-step gradient descent, and a deformed-certificate method that may transfer to other methods | Computer-assisted and not refereed; an independent proof of a theorem first proved by Jones in October 2026 |
| Performance-estimation researchers | A worked case where a certificate known at one parameter is continued across a range by a tie equation and closed forms | Some closed forms are machine-generated and checked by machine only |
| Practitioners and library authors | A simple horizon-dependent step with a proved gradient guarantee, for gradient-norm stopping rules | Worst-case only; needs $L$ and the horizon $N$ in advance |
| Teachers | A short, exact answer to "what does a gradient-norm stopping test guarantee?" | The proof itself is long and technical |

## Why the problem matters

Gradient descent with a constant step is the baseline against which accelerated and adaptive methods are measured, and the size of the last gradient is the quantity most stopping rules inspect. Exact worst-case rates make that baseline precise: they say which step is best and what a small gradient certifies. The objective-gap rate was settled in 2024; the final gradient measured against the initial distance was the last of the conjectured rates to be proved (by Jones in October 2026 for smooth convex functions), and the method used here, continuing an exact certificate across a range of steps, is a candidate tool for related open rates.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). Then, from the folder `thg3-verify`, run `./verify.sh quick` for every step except the 36 small-$N$ band certificates (8 minutes on one core of an Apple M2), or `./verify.sh full` for the complete proof (about 30 minutes on six cores).

```sh
cd thg3-verify
./verify.sh quick
./verify.sh full
```

Each step prints `ok`, `gen` or `FAIL`, failures are counted and the run exits with a nonzero status at the end. `README.md` in the bundle maps every result of the paper to the script that checks it. `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the pinned versions.

## The most valuable next projects

- Extend the deformed certificate to the strongly convex case $\mu>0$.
- Derive the generated closed forms by hand, or formalise the argument in a proof assistant.
- Apply the same continuation method to other exact rates, for example proximal and projected gradient methods or other stopping criteria.
- Find a horizon-free step with a comparable final-gradient guarantee.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (20 pages).
- `thg3-verify/`: the verification bundle, its script map (`README.md`) and the source manifest.
- `figures/`: the figure and the script that draws it.
- `REVIEW.md`: objections raised in internal checking, and the responses.
- `CLAIMS.json`, `SOURCES.md`, `RESEARCH_GATES.json`, `AI_INDEX.md`: claims, sources, research records and a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `SHA256SUMS`: release records.
