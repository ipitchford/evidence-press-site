## Summary

**The problem in practice.** Gradient descent moves from a point $x_i$ to $x_{i+1}=x_i-\gamma_i\nabla f(x_i)$, and on a nonconvex problem the usual goal is a point where the gradient is small. If the curvature of $f$ lies between a lower bound $\mu$ (negative when $f$ may be nonconvex) and an upper bound $L$, a guarantee takes the form

$$\min_{0\le i\le N}\|\nabla f(x_i)\|^2\le\frac{2L\,(f(x_0)-f_*)}{D_N},$$

where $f_*$ is the infimum of $f$ and $D_N$ grows with the number of steps $N$. A larger $D_N$ means a stronger guarantee, and the bound is called exact, or tight, when some admissible function makes it an equality.

**What was known.** Rotaru, Glineur and Patrinos (RGP) found the exact constant for every constant step. They then proposed a *dynamic* schedule: steps that start at a value fixed by the curvature ratio $\kappa=\mu/L$, increase towards $2/L$ (when $\kappa\le0$) and, when $\kappa<0$, stop at a fixed cap. The schedule does not depend on the horizon $N$, and its guarantee beats the best constant step by up to about one per cent in the denominator. For it they proved the bound (2.16) and, on numerical evidence, conjectured that the bound is tight. The conjecture is repeated in Rotaru's thesis.

**The answer in words.** The conjecture holds. For every number of steps $N$, every ratio $\kappa<1$ and, when $\kappa<0$, every cap $c$ between 1 and 2 (in units of $1/L$), an explicit function makes the guarantee an equality. When the run has both growing and capped steps, the gradient along this worst case shrinks while the steps grow and then stays at its smallest size while they are capped.

| Regime | What decides the worst case | Status |
|---|---|---|
| $\kappa\ge0$, or the cap is not reached | a one-dimensional quadratic | elementary |
| $\kappa\le\bar\kappa\approx-0.1001$ with RGP's cap | the schedule is constant; RGP's constant-step analysis | known (RGP) |
| $\bar\kappa<\kappa<0$, run longer than the growing phase | the construction of this release | proved here |

**Why practitioners should notice.** Once a guarantee is exact, comparisons become statements about true worst cases. Among caps for this schedule, RGP's own cap gives the best exact guarantee at every horizon. A closed form printed in RGP's Corollary 2.21 is a valid but weaker bound once two or more steps are capped, because a factor of the cap is dropped in its derivation; the exact closed form is given. RGP's tables use the exact quantity and are unaffected. Numerical experiments, which are not proofs, suggest that schedules tuned to the horizon can do about 1 to 2 per cent better when $\kappa$ is close to 0.

**What is not claimed.** These are worst-case statements for one class of functions with known curvature bounds; they say nothing about typical behaviour. Whether the schedule is the best of all step sequences, the case $0<\kappa<1$ with a cap reached after some growing steps, and RGP's separate Conjecture 1 are open or not addressed. The work is AI-assisted and internally checked; it is not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $f$ satisfy RGP's Definition 1.1 with $\kappa=\mu/L<1$ ($\kappa<-1$ allowed), let $x_{i+1}=x_i-(h_i/L)\nabla f(x_i)$ with RGP's steps $s_i$ (their Definition 2.16), $h_i=\min\{s_i,c\}$ when $\kappa<0$, and

$$D_N=1+\sum_{i<N}P(h_i),$$

where

$$P(t)=\frac{t(2-t)(2-\kappa t)}{2-(1+\kappa)t}.$$

- **Theorem 1.** For every $N\ge0$, $\kappa<1$ and (when $\kappa<0$) every cap $1<c<2$, $\max_{f,x_0}\min_i\|\nabla f(x_i)\|^2/(2L\Delta)=1/D_N$ over the class with $f(x_0)-f_*\le\Delta$. The maximum is attained by a function on $\mathbb R^{T+1}$, where $T$ is the number of capped steps. With RGP's cap $c_{\ast}$ this is the tightness of their bound (2.16), as they conjectured after Theorem 2.18.
- **Lemma 2.** $P'=2R_\kappa/d^2$, so $c_{\ast}$ is the unique maximiser of $P$ on $(1,2)$; $c_{\ast}>s_0$ exactly when $\bar\kappa<\kappa<0$, with $\bar\kappa=(-9-5\sqrt5+\sqrt{190+90\sqrt5})/4$.
- **Corollary 4.** Among caps $c\in(1,2)$, RGP's cap gives the largest exact denominator at every $N$, with equality only when the first $N$ steps coincide.
- **Proposition 5.** RGP's (2.19) as printed satisfies $\widetilde D_N\le D_N$, with strict inequality once $N\ge m+2$; with the dropped factor restored the merged expression equals $1+Np_{\ast}$, which exceeds $D_N$ for $\bar\kappa<\kappa<0$; the exact closed form is $D_N=1+p_{\ast} N+A(s_{k-1})-kp_{\ast}$ with $k=\min\{m,N\}$.
- **Propositions 7 and 8.** For $\kappa<-1$ with a global $L$-Lipschitz gradient the value is $1/(1+NP_{-1}(c_a))$. Clipping is tight at $\kappa=0$ for every cap and $N$, and never tight for $0<\kappa<1$ with $c<s_0$ and $N\ge1$.
- **Numerical observation 9 (not a proof).** Relaxed performance estimation reproduces $1/D_N$ to $4\times10^{-8}$ in 85 cases; local searches find horizon-dependent schedules about 0.8 to 2 per cent better for $-0.03\le\kappa\le0$ and none for $\kappa\le-0.05$ at the horizons tested.

## Technical account

**Why the mixed case is hard.** In RGP's proof of the upper bound each step cancels the weight on the previous gradient. While the steps grow, all these weights vanish, so early gradients may be large. After the switch to the cap the weights are positive, so an extremal function must make every later gradient exactly as small as the smallest one. A worst case for a run with both kinds of step must combine the two behaviours on one trajectory.

**Splitting the gradient at the switch.** The equality condition in the one-step inequality is met by writing $g_i=u_i+v_i$ with $u_i\perp v_i$ and $g_{i+1}=-r_iu_i+b_iv_i$, where $r_i=h_i-1$ and $b_i=1-\kappa h_i$. For a capped step, keeping the gradient norm at one fixes the squared component lengths $p$ and $q$ at the switch. From there the components are propagated backwards through the growing steps, where the norms rise strictly, and forwards through the capped steps on fresh orthogonal axes, where they stay at one.

**One function for the whole run.** The worst-case function is a quadratic envelope over one simplex spanned by the points $y_i=x_i-g_i$, given in closed form. A simultaneous projection argument shows that it reproduces every sampled gradient, which takes the place of verifying the interpolation inequalities pair by pair. Concavity on the simplex locates the global minimum, and each step is an equality case, so the gap equals $D_N/2$ times the smallest squared gradient. Scaling restores general $L$ and $\Delta$.

**Consequences.** Lemma 2 identifies RGP's cap as the maximiser of the per-step weight and gives $\bar\kappa$ in closed form through a reciprocal quartic. Corollary 4 then compares caps term by term. Proposition 5 compares RGP's closed form (2.19) with $D_N$ using the same per-step weights.

## Evidence, assurance and limitations

- **Machine checks.** `verify/verify.sh quick|full` runs four checks. `verify_symbolic.py` reduces 39 algebraic identities used in the proofs to zero by computer algebra. `verify_exact.py` checks a five-step instance at $\kappa=-1/20$ (one growing step, four capped) exactly in a degree-six number field: all 36 projection inequalities and all 49 ordered interpolation inequalities, the minimiser and the gap. `verify_extension.py` checks Lemma 2, Corollary 4 on a grid, Proposition 5 on 60 cases and RGP's Table 4 column, and rebuilds the construction independently at 50 digits with interpolation checks at random point pairs. `verify_qp.py` and `verify_replay.py` run binary64 cases with an independent quadratic-programming projection and 100-digit cases, including an 80-step prefix and ties.
- **Negative controls.** The driver requires two deliberate mutations of the exact instance (a perturbed cap, and mass moved between the two gradient components) to be rejected with specific diagnostics. At release, altered copies of a symbolic identity and of the Lemma 2 resultant were also rejected.
- **What the checks do not cover.** They check identities and finite instances; the all-horizon proof, positivity and induction steps, and the projection argument are written proofs, not machine-checked. The schedule-optimality study is floating-point local search.
- **Internal checking.** Attempts to break the main theorem, a five-perspective internal review and two rounds of adversarial review by AI models of each headline claim. Findings and changes are in `REVIEW.md`; one finding led to the corrected reading of RGP's Corollary 2.21.
- **Release replay.** The frozen package was run once from a fresh extraction with one thread before the DOI was added: both check modes, the figure (reproduced byte for byte), the paper build and the Section 9 programs. Research CI runs the quick mode, the numerical comparison and the negative controls on Linux.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant.
- **Limits.** The dimension $T+1$ is sufficient, not claimed minimal. The schedule's ratio must equal the class's ratio. The literature search had limits, and no priority claim is made.

## Relationship to earlier work

The class, the schedule, the bound (2.16), the conjecture and the exact constant-step rates are due to [Rotaru, Glineur and Patrinos](https://doi.org/10.1007/s10107-025-02313-1) (cited from arXiv:2406.17506v2); for $\kappa\le\bar\kappa$ with their cap the schedule is constant and tightness already follows from their constant-step analysis. Their [earlier paper on hypoconvex functions](https://arxiv.org/abs/2203.00775) and the exact rate of [Abbaszadehpeivasti, de Klerk and Zamani](https://doi.org/10.1007/s11590-021-01821-1) treat neighbouring constant-step cases. Performance estimation and interpolation are due to [Drori and Teboulle](https://doi.org/10.1007/s10107-013-0653-0) and [Taylor, Hendrickx and Glineur](https://doi.org/10.1007/s10107-016-1009-3). An [unrefereed public research archive](https://github.com/omar7550/ml-optimization-frontiers/tree/8ee3a3105c91b115d3b2c46d43fc8ad528ded6a0/rotaru-glineur-patrinos-thm25-all-n-tightness) reports a Gram-matrix construction for variable steps up to the first step; it was not audited, and the mixed runs treated here lie outside its range. Long-step schedules ([Altschuler and Parrilo](https://doi.org/10.1007/s10107-024-02164-2); [Grimmer, Shu and Wang](https://arxiv.org/abs/2309.09961)) are horizon dependent and not monotone, whereas the RGP schedule is monotone and horizon-free. Two earlier Evidence Press releases concern neighbouring questions and do not overlap: [exact gradient-mapping rates for the difference-of-convex algorithm](https://doi.org/10.5281/zenodo.24525074) and [the final-gradient conjecture for constant-step gradient descent](https://doi.org/10.5281/zenodo.25430945).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Optimisation theorists | The exact worst case of a horizon-free increasing schedule, and a construction that combines a growing and a capped phase on one trajectory | Not refereed; the mixed case for $0<\kappa<1$ is open |
| Performance-estimation researchers | An all-horizon proof of interpolability where the source relied on numerical evidence | The construction is specific to this schedule |
| Practitioners and library authors | A horizon-free step rule for weakly convex problems whose guarantee is now known to be exact, and confirmation that RGP's cap is the best cap for it | Worst-case only; needs $\mu$ and $L$; tuned schedules may do slightly better near $\kappa=0$ |
| Readers of RGP's paper | The exact closed form behind Corollary 2.21 | RGP's tables and main bound are unaffected |

## Why the problem matters

Exact worst-case rates turn step-size advice into precise statements: they say what a small gradient certifies after a given number of steps and which choice of steps is best. RGP's schedule is one of the few step rules for nonconvex smooth problems that is both horizon-free and monotone, and it improves on the best constant step. Knowing that its guarantee is exact settles which comparisons with constant steps and with other caps are comparisons of true worst cases, and it isolates the remaining question: whether a step sequence of the same length can do better.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. From its top folder, with Python and the versions in `verify/requirements.txt`:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r verify/requirements.txt
PYTHON="$PWD/.venv/bin/python" ./verify/verify.sh quick
PYTHON="$PWD/.venv/bin/python" ./verify/verify.sh full
```

The quick mode takes well under a minute on one core and the full mode about a minute. Each mode prints its checks and ends with `PASS quick` or `PASS full`; it exits with a nonzero status if any check fails or if either required mutation is accepted. The Section 9 programs (`verify/pep.py`, `verify/schedule_search.py`) need the separate environment in `verify/requirements-pep.txt`; the search takes about 15 minutes. `verify/README.md` maps each script to the results it checks, `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the versions.

## The most valuable next projects

- Decide whether the RGP schedule is optimal among all step sequences of a given length when $\kappa\le-0.05$, and locate the threshold suggested by the numerical study.
- Settle attainment for $0<\kappa<1$ when a cap is reached after some growing steps.
- Find the minimal dimension of the worst case for mixed runs.
- Address RGP's Conjecture 1 on variable steps up to the first step.
- Formalise the construction in a proof assistant.

## What is in the evidence package

- `paper/rgpcap.pdf` and `paper/rgpcap.tex`: the paper (18 pages), with `paper/refs.bib`, the figure and the build configuration.
- `verify/`: the checks, the driver `verify.sh`, the Section 9 programs, the figure script and `verify/README.md`.
- `REVIEW.md`: how the paper was checked, what was found and what changed.
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: each claim bound to its theorem, page and check; a guide for automated readers; prior-art and limitation records.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `SHA256SUMS`, `LICENSE`: release records.
