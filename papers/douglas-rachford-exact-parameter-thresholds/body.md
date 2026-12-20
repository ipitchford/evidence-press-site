## Summary

**The problem in practice.** Many large convex problems have the form "smooth term plus simple term": a least-squares or logistic loss plus a norm penalty, a constraint or a total-variation term. Douglas–Rachford splitting, and ADMM, which is Douglas–Rachford splitting applied to a dual problem, solve such problems one term at a time and are normally stopped when one step becomes shorter than a tolerance. A worst-case bound on the length of that step after a given number of updates tells a user how long to wait.

**What was known.** For the proximal point method, the special case with no smooth term, the exact answer is known (Wang, Ma, Yang and Zhou): after N−1 updates with relaxation λ the step has length at most λD/[1+(N−1)λ], where D is the starting distance to a fixed point, for every λ up to √2 ≈ 1.414. With a smooth term two settings can be tuned: the relaxation λ and the proximal parameter γ, measured against the smoothness scale β by the ratio θ = γ/β. The [release of 17 December 2026](https://doi.org/10.5281/zenodo.25345548) proved that the proximal-point bound survives a smooth term for θ ≤ 1 and λ ≤ 1.1, found counterexamples from λ = 1.3985, and left the range in between open.

**The answer in words.** This paper finds exactly how far each setting can be turned before a smooth term can break the proximal-point bound.

- **Relaxation.** Allowing any proximal parameter up to the smoothness scale (γ ≤ β), the bound holds at every iteration count exactly when the relaxation is at most λ* = 1.39664…, a number that solves a degree-nine equation. Just above λ* a three-dimensional example breaks it after a single update; every longer run stays safe up to 1.4.
- **Proximal step.** At the standard relaxation λ = 1, the bound holds at every iteration count exactly when γ is at most θ* = 2.83839… times β. Just above θ* a five-dimensional example breaks it, and only at the sixth step; every other step count stays safe up to 2.84.

Both thresholds are sharp: the bound is attained up to them and fails beyond them. A numerical map suggests that between these two points the step count that breaks the bound first moves from the second to the sixth.

| Setting | Proved safe at every iteration count | Proved to fail |
|---|---|---|
| Relaxation λ, with γ ≤ β | λ ≤ 1.39664… (exact) | every λ above 1.39664…, after one update |
| Proximal ratio γ/β, with λ = 1 | γ/β ≤ 2.83839… (exact) | every γ/β above 2.83839…, at the sixth step |
| Relaxation above √2 ≈ 1.414 | never | always, even with no smooth term |

**What it means for users.** Inside the safe region the smooth term costs nothing: to guarantee a step shorter than ε it suffices to run 1 + (D/ε − 1)/λ updates. Beyond the thresholds the guarantee fails only slightly at first, and the method still converges. The common ADMM overrelaxation defaults of 1.5 to 1.8 lie above λ* and above √2, so the exact proximal-point constant does not apply there; that says nothing about typical speed. θ* is the largest ratio for which this exact constant holds, not a recommended stepsize.

**What is not claimed.** Theorem 1 is a statement about the whole class γ ≤ β (its counterexample uses γ = β); the limit for a fixed smaller γ is not determined. The rest of the boundary between the two exact points is known only numerically. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ be convex with a $1/\beta$-Lipschitz gradient and $r$ closed convex on a real Hilbert space. Run Douglas–Rachford splitting with the smooth proximal step first, $x_i=\mathrm{prox}_{\gamma f}(w_i)$, $y_i=\mathrm{prox}_{\gamma r}(2x_i-w_i)$, $d_i=x_i-y_i$, $w_{i+1}=w_i-\lambda d_i$. Put $D=\mathrm{dist}(w_1,\mathrm{Fix})$, $c_N=1+(N-1)\lambda$ and $\theta=\gamma/\beta$. The bound under study is $c_N^2\|d_N\|^2\le D^2$, the sharp proximal-point bound.

- **Theorem 1 (relaxation endpoint, computer-assisted).** The bound holds for all data with $0<\gamma\le\beta$ and all $N\ge1$ exactly when $0<\lambda\le\lambda_*$, where $1.3966414523312319<\lambda_*<1.3966414523312320$ is the unique zero there of $F(L)=5L^9+5L^8-38L^7+10L^6+49L^5-103L^4+336L^3-232L^2-144L+16$, algebraic of degree nine. For every $\lambda>\lambda_*$ it fails at $N=2$ in $\mathbb R^3$ with $\gamma=\beta$. For every $N\ge3$ it holds throughout $\lambda\le 7/5$.
- **Theorem 2 (proximal-parameter endpoint, computer-assisted).** At $\lambda=1$ the bound holds for every instance and every $N$ exactly when $\theta\le\theta_*$, with $\theta_*$ algebraic and enclosed in an interval of width $10^{-30}$ whose lower end is $2.838388204771799191\ldots$ (the paper gives all 30 digits). One has $\theta_6=\theta_*$ and $\theta_N\ge 71/25$ for every $N\ne6$; for each $\theta>\theta_*$ there is a violation at $N=6$ in $\mathbb R^5$. The per-horizon thresholds are enclosed for $N\le20$.
- **Corollary 3 (the safe region).** The safe region is nested in $\theta$, contains $(0,1]\times(0,\lambda_*]$ and the segment $\lambda=1$, $\theta\le\theta_*$, and lies below $\lambda=\sqrt2$. So $(1,\lambda_*)$ and $(\theta_*,1)$ are boundary points.
- **Numerical (Section 23).** For $N\le10$ the deciding horizon along the boundary moves from 2 to 3, 4, 5, 6 and 7 as $\theta$ grows; the worst-case excess beyond the thresholds is roughly quadratic and below $10^{-3}$ over $\lambda\le1.40$ at $\theta=1$ and over $\theta\le2.9$ at $\lambda=1$; an integer-relation search finds no polynomial of degree at most 80 and small height vanishing at $\theta_*$.

## Technical account

**Two short horizons decide.** In both directions a potential that decreases one update at a time cannot reach the endpoint; the paper gives an explicit obstruction. The endpoints are instead set by single short horizons, a different one in each direction: one update for $\lambda_*$, the sixth residual for $\theta_*$. The violations just above the thresholds are tiny, of relative size about $10^{-11}$ and $10^{-21}$ in the rational examples, which is below standard solver accuracy and explains why the earlier numerical estimate 1.3969 was off in the fourth decimal place.

**The relaxation endpoint.** After one update the problem reduces to a sum-of-squares identity whose last coefficient vanishes exactly at $\lambda_*$. Exact rational brackets, a resultant equal to $256F$ and irreducibility of $F$ by reduction modulo 11 identify $\lambda_*$. A Taylor expansion at the endpoint and a three-dimensional realization with both pieces of a piecewise-linear function active give a violation for every larger $\lambda$. Longer runs are handled by a potential with starting blocks and one certificate for every subsequent pair, valid through $7/5$.

**The stepsize endpoint.** At $N=6$ the reduced performance-estimation problem becomes a system of 152 polynomial equations. Exact bounds on an isolating box, a contraction argument and sign and rank checks show that the endpoint is a nondegenerate complementary pair of a primal Gram matrix of rank four and a dual matrix of rank eight. A lifting argument turns strictly feasible reduced data into actual convex functions, which gives the violation above $\theta_*$; a rational five-dimensional example at $\theta=2.83839$ is checked exactly. Six starting blocks and a repeatable six-update block cover every horizon $N\ge11$.

## Evidence, assurance and limitations

- **Exact verifiers.** `verify/relaxation/verify.sh` replays the seven Part I certificates, rederives them, and checks the digests and block inputs printed in the paper (about 10 seconds, SymPy). `verify/stepsize/verify.sh` replays the Part II certificates with the Python standard library and checks the printed endpoints, Table 3 and 77 example entries (about 25 seconds). Both run hundreds of internal rejection tests on altered data.
- **Independent checks.** Separately written programs re-derive the one-update identity, recompute both rational counterexamples in exact arithmetic, and (numerically) reproduce both thresholds with an independent performance-estimation program.
- **Numerical only:** the map of the safe region, the excess table and the integer-relation search. None plays a role in any proof.
- **Internal checking.** Five internal AI-assisted readings (editorial, methodology, literature, practitioner and adversarial) and an AI-assisted adversarial review of each theorem; the points raised and the responses are in `REVIEW.md`.
- **Release replay.** The frozen package was run once from a fresh extraction: both verifiers passed in full, the independent checks reproduced their recorded outputs, the table was regenerated byte for byte and the paper was rebuilt with identical text. Copies with an altered printed endpoint or an altered printed certificate digest were rejected. The proof checks then ran on Linux in continuous integration.
- **Assurance.** AI-assisted, internally checked, not peer reviewed, not formalised in a proof assistant. The Part I block and tail identities rely on a SymPy derivation; only the one-update identity was re-derived independently.
- **Limits.** The boundary between the two exact points, the limit for a fixed $\gamma<\beta$ and the minimal polynomial of $\theta_*$ are open. The violations need three and five dimensions. The reversed order of the two proximal steps and variable parameters are not covered. For ADMM the corresponding term of the dual problem must be smooth.

## Relationship to earlier work

This release extends [Douglas–Rachford splitting with a smooth term](https://doi.org/10.5281/zenodo.25345548) (17 December 2026), which is unchanged. That release proved the bound for $\theta\le1$ and $\lambda\le11/10$, gave violations from $2797/2000$ and estimated the threshold numerically as 1.3969. New here are the exact endpoint $\lambda_*$ with matching violations, which closes the open interval; the range $7/5$ for $N\ge3$; the whole $\theta$ direction, including $\theta_*$ and the enclosures of $\theta_N$; and the numerical map. The earlier numerical estimate is superseded.

For $f=0$ the bound and its extremal example are due to [Wang, Ma, Yang and Zhou](https://doi.org/10.1287/ijoo.2025.0075); see also [Güler](https://doi.org/10.1137/0329022) and [Gu and Yang](https://doi.org/10.1137/19M1299049). Abbaszadehpeivasti and Zamani conjectured the proximal-point constant for cocoercive splitting; an [earlier Evidence Press release](https://doi.org/10.5281/zenodo.23990902) showed that it fails for cocoercive operators that are not gradients, which is why gradient structure is assumed. The interpolation conditions follow [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3); performance estimation, used here for the numerical map, goes back to [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0) and was applied to operator splitting by [Ryu, Taylor, Bergeling and Giselsson](https://doi.org/10.1137/19M1304854) and to ADMM by [Zamani, Abbaszadehpeivasti and de Klerk](https://doi.org/10.1007/s10107-023-02037-0). For a different error measure, the objective value at the last proximal point, Liu and Hu report a sharp bound with a stepsize threshold. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Users of ADMM and Douglas–Rachford solvers | A guaranteed iteration count before the stopping test passes, valid up to relaxation 1.39664… (γ ≤ β) and up to γ = 2.83839… β at unit relaxation | Common overrelaxation defaults of 1.5 to 1.8 lie outside; θ* is a limit for the exact constant, not a recommended stepsize |
| Researchers in first-order methods | Exact endpoints decided by single short horizons, an explicit obstruction for one-step potentials, and a lifting argument from reduced performance-estimation data to actual functions | The boundary between the two points is numerical only; the minimal polynomial of θ* is unknown |
| Researchers in computer-assisted proof | Exact rational certificates and a certified isolation of a polynomial root at a nondegenerate rank-four/rank-eight complementary pair | The reductions to finite checks are in the text and require mathematical reading |

## Why the problem matters

Douglas–Rachford splitting and ADMM are among the most used methods for large structured convex problems, and their stopping tests are based on the length of one step. An exact worst-case bound on that length turns a tolerance into a guaranteed number of iterations, but only inside the range of parameters where the bound holds. Knowing exactly where that range ends tells solver designers which relaxation and stepsize settings keep the clean guarantee, and shows that the common overrelaxation defaults lie outside it.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). From the top folder, run the Part I verifier (about 10 seconds) and then the Part II verifier (about 25 seconds, standard library only):

```sh
uv run --no-project --python 3.14 --with sympy==1.14.0 --with mpmath==1.3.0 sh ./verify/relaxation/verify.sh full
uv run --no-project --python 3.14 sh verify/stepsize/verify.sh full
```

Each prints `PASS` lines and stops with an error if any check fails. The independent checks in `verify/independent/` print the outputs recorded in their `.out` files, apart from the timing lines. `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the versions.

## The most valuable next projects

- Prove the whole boundary of the safe region, for example as a finite union of algebraic arcs, one for each deciding horizon.
- Extend the one-update identity to a fixed γ below β, where the threshold appears to rise from 1.39664 towards √2.
- Find the minimal polynomial of θ*, for instance by elimination from its rank-four and rank-eight structure.
- Decide whether the bound holds with a constant close to one just beyond the thresholds, as the numerical excess suggests.

## What is in the evidence package

- `paper/drparams.pdf` and `paper/drparams.tex`: the paper (35 pages), with its figure and numerical table.
- `verify/relaxation/`: the Part I verifier, derivation and seven certificates.
- `verify/stepsize/`: the Part II verifier, four certificates and the bounds transcript.
- `verify/independent/`: three independent checks with their recorded outputs.
- `verify/numerics/`: the numerical map, the excess runs, the figure generator, and the digits and integer-relation search for θ*.
- `CHECKS.md`, `REVIEW.md`, `REPLAY.txt`, `AI_INDEX.md`: what each check covers, the internal review and responses, recorded runs, and a machine-oriented index.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `CITATION.cff`, `SHA256SUMS`: release records.
