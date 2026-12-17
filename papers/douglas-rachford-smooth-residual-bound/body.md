## Summary

**The problem in practice.** Many large convex problems have the form "smooth term plus simple term": a least-squares or logistic loss plus a norm penalty or a constraint. Douglas–Rachford splitting, and ADMM, which is Douglas–Rachford splitting applied to a dual problem, solve such problems one term at a time. Solvers built on them are normally stopped when successive iterates stop changing. A worst-case bound on that change tells a user how many iterations are enough before the stopping test is guaranteed to pass, and how much a small change certifies.

**What was known.** For the simplest member of the family, the proximal point method, the exact worst case is known (Wang, Ma, Yang and Zhou). After N−1 updates with relaxation λ, the update has length at most λD/[1+(N−1)λ], where D is the starting distance to a solution, for every λ up to √2 ≈ 1.414. Abbaszadehpeivasti and Zamani conjectured the same exact bound for Douglas–Rachford splitting with one cocoercive operator. An [earlier Evidence Press release](https://doi.org/10.5281/zenodo.23990902) showed that this conjecture fails for cocoercive operators that are not gradients, and left open the natural repair: what happens when the operator is the gradient of a smooth convex function?

**The answer in words.** A smooth term costs nothing, up to a point. For relaxation up to 1.1, at every iteration count, Douglas–Rachford splitting with a smooth term obeys exactly the proximal-point bound, and the bound cannot be improved. From relaxation 1.3985 on, explicit three-dimensional examples break it after a single update, although the proximal point method itself keeps the bound up to 1.414. So in a narrow window the smooth term genuinely makes the worst case worse.

| Relaxation λ | Smooth term plus convex term (this paper) | Proximal point method (known) |
|---|---|---|
| 0 to 1.1 | exact bound proved, every iteration count | exact bound holds |
| 1.1 to 1.3985 | open (numerically, holds up to about 1.397) | exact bound holds |
| 1.3985 to 1.414 | bound fails (exact examples) | exact bound holds |
| above 1.414 | bound fails | bound fails |

**Why practitioners should notice.** Common ADMM settings use overrelaxation of about 1.5 to 1.6. There the formula is not a valid worst-case guarantee for short runs: at λ = 1.6 the numerical worst case after one update is 2.43 times the formula (squared). Only a weaker classical bound is proved for such values. None of this says that overrelaxation is slow in practice; it concerns worst-case guarantees.

**What is not claimed.** The range between 1.1 and 1.3985 is not settled. The numerical threshold is not certified. Stepsizes larger than the inverse Lipschitz constant, the opposite order of the two steps, variable relaxation and inexact steps are not covered. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex with a $1/\beta$-Lipschitz gradient and $g$ closed convex on a real Hilbert space, and run relaxed Douglas–Rachford splitting, which repeats three steps: first $x_k=\mathrm{prox}_{\gamma f}(w_k)$, then $y_k=\mathrm{prox}_{\gamma g}(2x_k-w_k)$, and finally $w_{k+1}=w_k+\lambda(y_k-x_k)$. Let $D=\mathrm{dist}(w_1,\mathrm{Fix})$.

- **Theorem 2.1 (sharp bound).** If $0<\gamma\le\beta$ and $0<\lambda\le 11/10$, then for every $N\ge1$
  $\|w_{N+1}-w_N\|^2\le \lambda^2D^2/[1+(N-1)\lambda]^2$, with equality attained. The proof is a decreasing potential whose sign conditions are settled by exact rational certificates.
- **Proposition 2.3.** At horizon $N=2$ the bound holds up to $\lambda=5/4$.
- **Theorem 2.2 (failure).** For every $2797/2000\le\lambda<2$ with $\gamma=\beta$, and separately for every $1399/1000\le\lambda<2$ with $\gamma=99\beta/100$, explicit examples in $\mathbb R^3$ violate the bound at $N=2$.
- **Theorems 6.1, 6.2, Corollaries 6.3 and 7.1.** An exact deficit identity, a description of all equality trajectories, a residual/shadow trade-off and a certified stationarity bound.
- **Numerical (Section 9).** Performance estimation places the threshold for the uniform statement near $1.3969$, set by $N=2$; the thresholds for $N=2,\dots,6$ are about $1.3969, 1.4996, 1.5488, 1.6058, 1.6348$.

## Technical account

**A decreasing potential.** The proof builds a quantity that starts at $D^2$ and never increases from one step to the next: squared distance, objective-gap terms and a penalty for deviating from the worst-case shape. Each step's decrease is a quadratic form in the step's increments. Showing that this form is never negative reduces, after a Schur-complement calculation, to the positivity of a few explicit polynomials in the relaxation and the step weights.

**Exact certificates.** For $0<\lambda\le1$ two integer polynomials, with 25 and 262 terms, are shown positive on covering domains. For $1\le\lambda\le11/10$ separate certificates handle horizon 2, horizons $N\ge4$, and horizon 3 (eight leading minors with 44 coefficients, all positive after a change of variable that maps the interval to $[0,\infty)$). Every check uses rational arithmetic only.

**Where the method stops.** The certificate family stalls near $\lambda=1.1$ for long horizons; a separate potential reaches $5/4$ at horizon 2. The numerical map suggests the true limit is near $1.397$ and is set by the shortest horizon.

**The examples.** At $\lambda=7/5$ a rational three-dimensional example, with $f$ half the square of one coordinate and $g$ the maximum of zero and two linear functions, gives a squared update that exceeds the bound by the exact gap $20047228/9488390625$ (ratio about 1.000456). A one-parameter family derived from the iteration extends the failure down to $2797/2000$, and a second family, with stepsize $99/100$ of the inverse Lipschitz constant, to $1399/1000$.

## Evidence, assurance and limitations

- **Exact checks.** `run_checks.py` replays nine programs that use the Python standard library only: the certificates for every regime, the counterexamples and families, two independent reconstructions, and random exact instances of the identities and side conditions. Two further programs prove the main identities symbolically with SymPy. Every proof-carrying program refuses to run under `python -O`.
- **Numerical only:** the performance-estimation map (Table 3, Figure 2) and the threshold near 1.397. It played no role in any proof.
- **Internal checking.** Five internal AI-assisted readings (editorial, methodology, literature, practitioner and adversarial) and an AI-assisted adversarial check of the proofs; the points raised and the responses are listed in `REVIEW.md`.
- **Release replay.** The frozen package was run once from a fresh extraction. Every program reproduced its stored receipt, the numerical map and both figures were byte-identical, and altered copies of the certificate data were rejected. The programs were then run on Linux in continuous integration and passed.
- **Assurance.** AI-assisted, internally checked, not peer reviewed, not formalised in a proof assistant.
- **Limits.** Open for $11/10<\lambda<2797/2000$ (and $5/4<\lambda<2797/2000$ at $N=2$). No result for $\gamma>\beta$, the swapped order, variable relaxation or inexact proximal steps. Worst-case statements say nothing about typical performance. For ADMM the corresponding term of the dual problem must be smooth.

## Relationship to earlier work

For the proximal point method ($f=0$) the bound and its extremal example are due to [Wang, Ma, Yang and Zhou](https://doi.org/10.1287/ijoo.2025.0075); neither is new here. The conjecture for cocoercive splitting is due to [Abbaszadehpeivasti and Zamani](https://doi.org/10.48550/arXiv.2509.06676). The earlier Evidence Press release [Cocoercivity does not give a quadratic residual rate for Douglas–Rachford splitting](https://doi.org/10.5281/zenodo.23990902) showed that the conjecture fails for operators that are not gradients and left the gradient case open; this paper answers that question. Performance estimation, used here only for the numerical map, was introduced by [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0), made exact by [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3) and applied to operator splitting by [Ryu, Taylor, Bergeling and Giselsson](https://doi.org/10.1137/19M1304854). The sister release on [Davis–Yin splitting](https://doi.org/10.5281/zenodo.23505130) and the release [Exact gradient-mapping rates for the difference-of-convex algorithm and proximal gradient: a proof of the Rotaru–Patrinos–Glineur conjecture](https://doi.org/10.5281/zenodo.24525074) concern other algorithms and error measures. The literature search was bounded; no priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Users of ADMM and Douglas–Rachford solvers | A guaranteed iteration count before the stopping test passes, and a certified near-optimality reading of a small update, for relaxation up to 1.1 | The guarantee is proved only up to 1.1; at common defaults of 1.5 to 1.6 the formula is not a valid worst-case bound for short runs |
| Researchers in first-order methods | An exact rate with exact certificates, a full description of the worst cases, and a precise open window | The certificate family stops near 1.1; the numerical threshold is not certified |
| Solver designers choosing a default relaxation | Where the clean worst-case guarantee holds and where it provably fails | Worst-case behaviour only; nothing is said about typical speed |

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). From the top folder:

```sh
python3 -I run_checks.py OUTDIR  # nine exact programs, standard library only (about 2 seconds)
uv run --no-project --python 3.12 --with sympy==1.13.3 python3 -I audit/verify_algebra.py  # symbolic identities (SymPy)
uv run --no-project --python 3.12 --with sympy==1.13.3 python3 -I audit/verify_theta_identity.py  # symbolic identities (SymPy)
uv run --no-project --python 3.12 --with cvxpy==1.6.0 --with clarabel==0.10.0 --with numpy==2.2.6 python3 -I pep/pep_map.py  # numerical map, not a proof (about half a minute; rewrites data/pep_map.json)
```

Each exact program stops with an error if any check fails. Compare the receipts with `receipts/`, ignoring timing fields and interpreter version strings. `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the versions and the comparison rule used on Linux.

## The most valuable next projects

- Close the window between 1.1 and 1.3985, for example with a potential that depends on the horizon.
- Certify the numerical threshold near 1.397 at horizon 2 exactly.
- Treat stepsizes above the inverse Lipschitz constant and the opposite order of the two steps.
- Carry the result over to ADMM in its own variables, with the conditions it needs stated explicitly.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (18 pages).
- `run_checks.py`, `certificate/`, `extension/`, `audit/`: the exact and symbolic checks and the certificate data.
- `pep/`, `data/pep_map.json`: the numerical map; `figures/`: the two figures and the script that draws them; `tools/iteration_count.py`: the practitioner numbers.
- `receipts/`: receipts of the reference run.
- `REVIEW.md`: objections raised in internal checking, and the responses.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`: release records.
