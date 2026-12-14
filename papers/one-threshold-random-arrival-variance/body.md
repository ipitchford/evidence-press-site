## Summary

**The picture.** Many selection decisions use one bar fixed in advance. A seller posts one price and sells to the first buyer willing to pay it; a hiring panel agrees a minimum score and appoints the first candidate who reaches it; a procurement officer accepts the first bid within a ceiling. Offers come one at a time in an order nobody controls, a declined offer is gone for good, and the bar is not revised along the way, often for reasons of fairness, simplicity or auditability. The standard model takes the arrival order to be uniformly random and compares the accepted offer with the best offer that was available. Without any further information, one fixed bar can always secure 1 − 1/e ≈ 63.2% of the expected best offer, and no rule of this kind can guarantee more.

**The question.** That 63.2% is driven by instances in which the best offer is wildly unpredictable: one rare, very valuable offer among many ordinary ones. In practice the best offer is often fairly predictable, such as the top bid in a recurring auction or the strongest applicant in a regular hiring round. Loiseau, Molina, Perchet, Perez-Salazar and Verdugo (2026) proposed measuring predictability by V, the variance of the best offer divided by its squared mean, and asked for the exact guarantee as a function of V. A spread of the best offer equal to 10% of its typical size is V = 0.01; a spread equal to its typical size is V = 1.

**What this release shows.**

> **The exact guarantee for every level of predictability.** The paper computes C(V), the largest share of the expected best offer that one fixed bar can guarantee whenever the relative variance of the best offer is at most V, over every number of offers (Theorem 1). It is a one-dimensional maximisation of an explicit formula rather than a closed form. For example C(0.01) ≈ 86.80%, C(0.1) ≈ 76.52% and C(1) ≈ 66.93%; the guarantee rises from 63.2% towards 100% as the best offer becomes more predictable.

> **A rule that needs only the law of the best offer.** Set the bar at the level that the best offer fails to reach with probability q*(V), randomising ties if needed. This attains C(V) on every admissible instance. A second rule, computed from the individual offers' laws, needs no V at all and is exactly optimal at every fixed number of offers.

> **A one-line bound and advice under uncertainty.** C(V) ≥ max{1 − 1/e, 1 − 0.72 V^(1/3)} for every V ≥ 10⁻¹², certified on 868 budgets (Corollary 15). If V is uncertain, design for a larger value: overestimating V by a factor of ten costs a few percentage points, while underestimating it can cost far more (Proposition 16).

The table of the paper (Table 1), for five levels of predictability. Here q* is the probability that the optimal bar takes nothing, C(V) the exact guarantee, K(V) the best earlier bound, and the gain is in percentage points.

- **V = 0.0001** (spread 1% of the mean): q* = 0.0113; C(V) = 96.80%; K(V) = 96.64%; gain 0.16.
- **V = 0.01** (spread 10%): q* = 0.0579; C(V) = 86.80%; K(V) = 86.29%; gain 0.51.
- **V = 0.1** (spread 31.6%): q* = 0.1364; C(V) = 76.52%; K(V) = 75.91%; gain 0.61.
- **V = 1** (spread 100%): q* = 0.2750; C(V) = 66.93%; K(V) = 66.64%; gain 0.30.
- **V = 10** (spread 316%): q* = 0.3535; C(V) = 63.70%; K(V) = 63.66%; gain 0.05.
- **No variance bound:** q* = 1/e ≈ 0.3679; C = K = 63.21%; gain 0.

The values of q* and C(V) are rounded from certified enclosures. K(V) is the earlier lower bound of Loiseau and coauthors, recomputed numerically; it is a display, not a certificate.

**What the guarantee means, and how big the gain is.** C(V) is a worst-case guarantee: an infimum over all instances, which no instance with a finite number of offers actually reaches. The rule earns at least C(V) times the expected best offer on every instance that meets the variance bound. Compared with the best earlier bound, the practical gain is small, between about 0.05 and 0.6 percentage points in the table. What is new is that the curve is exact, so no single-bar rule can do better, and that the hardest instances and the optimal rule are now described.

**What is not settled.** There is no closed form for C(V). Nothing here covers bars that change over time, correlated offers, adversarial arrival order, revenue (the guarantee concerns the value of the accepted offer) or offers whose laws are unknown. The results are not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Independent nonnegative offers $X_1,\dots,X_n$ with known laws are inspected in a uniformly random order; one threshold $z$ and one tie probability $r$ are fixed in advance; $M=\max_i X_i$ with $0<\mathbb E M<\infty$ and $\operatorname{Var}M/(\mathbb E M)^2\le V$. $C_n(V)$ is the best guaranteed fraction of $\mathbb E M$ with $n$ offers and $C(V)=\inf_n C_n(V)$.

- **Theorem 1.** $C(V)=\max_{0<q\le 1/e}\{1-q-\sqrt V\,F(q)\}$, where $F(q)=\sqrt{U(R)}$, $R=-\log q$, and $U$ is the maximum over nonincreasing lists of log failure probabilities with total at most $R-1$ of an explicit second-moment functional, minus $(1-q)^2$. The maximiser $q_*(V)$ is unique. The lower bound is analytic; equality uses the uniqueness of the maximising list, certified by interval and Bernstein-coefficient computation (Appendix A). $C(V)$ is not attained at any finite $n$ (Remark 1).
- **Rules.** The pass-all rule with nonselection probability $q_*(V)$ needs only the law of $M$. The crossing rule (Proposition 3, Theorems 6–8) is computed from the laws, needs no $V$, and is sharp at every fixed $n$; randomising a preassigned target does not help (Theorem 7).
- **Theorem 2.** The hardest instances change from one to infinitely many positive entries at $V_c\approx0.1344$ (certified: $V_c$ lies between .13439623588145112 and .13439623588145113), with $C(V_c)\approx75.07\%$; the change is visible in $C$ only at third order. Near $V=0$, $1-C(V)\sim0.711\,V^{1/3}$.
- **Corollary 15.** $C(V)\ge\max\{1-1/e,\,1-0.72\,V^{1/3}\}$ for $V\ge10^{-12}$, from 868 certified budgets; $C(10^{-12})>0.99992$.
- **Proposition 16.** A target designed for $V'$ still guarantees $1-q_*(V')-\sqrt V\,F(q_*(V'))$ when the true budget is $V$; the certified table shows, for example, 0.2009 when $V=1$ but $V'=0.01$, against 0.6435 when $V'=10$ (lower bounds, not attained values).
- **Theorems 18–19.** $C_n(V)-C(V)\sim\Gamma(V)/n$, uniformly in $V$.
- **Theorem 20 and Proposition 21.** One preassigned target is optimal for $n\le4$ but not at $n=5$: at $V=.09551$, $C_5>.773840035>.773840028>D_5$, a gap of about $7\cdot10^{-9}$ of $\mathbb E M$, in exact rational arithmetic. Six-offer brackets at $V=.30315$. Theorem 22 locates the finite windows.
- **Sections 15–18 (Theorems 23–30).** For a prescribed law of $M$, an attained variational formula for the worst split; the kernel bound $K(V)$ of Loiseau et al. is strict at every finite $V$ (Theorem 23); convex-moment (light-tail) constraints (Theorem 30).

## Technical account

**Why predictability helps.** A single bar can fail in two ways. If it is high it may pass over every offer; if it is low it may take an early mediocre offer while a much better one is still to come. When the best offer is nearly constant, a bar just below its typical value is reached almost surely, and anything that clears it is nearly as good as the best, so both failures are small. A bound on the variance of the best offer limits how much value can hide in rare, extreme offers, which is exactly what makes the unconstrained problem hard.

**Why the optimal rule sometimes takes nothing.** The optimal bar is set so that, with a modest probability q*(V), no offer clears it. This is the price of not accepting a mediocre early offer. The less predictable the best offer, the higher that probability: 0.0579 at V = 0.01, 0.2750 at V = 1, approaching 1/e without a variance bound.

**How the exact curve is found.** For each target q, the paper writes the worst instance as a list of "qualifying probabilities" and shows that the adversary's best response maximises an explicit second-moment functional over such lists. The guarantee of the target is 1 − q − √V F(q), and the best target maximises it. A matching construction shows that no single bar can do better. That second step needs the maximising list to be unique, which is checked by computer: interval arithmetic on a grid of 10⁻⁴² with outward rounding, and exact Bernstein coefficients for sign tests (Appendix A).

**The hardest instances.** Below V_c ≈ 0.1344 the worst instance has one large qualifying probability; above it, infinitely many. The curve itself changes only at third order there. Near V = 0 the loss behaves like 0.711 V^(1/3), so even very predictable markets lose a noticeable share to the single-bar restriction.

**Finite numbers of offers.** For n offers the guarantee exceeds C(V) by about Γ(V)/n, uniformly in V. Without a variance bound, the earlier release in this series showed that one preassigned target is optimal at every n. With a variance bound that fails: one target suffices for up to four offers, but at five offers a choice between two targets is strictly better, by about 7·10⁻⁹ of the expected best offer. The gap is tiny, and it is certified in exact rational arithmetic.

**Figure 1 of the paper** plots C(V) on a logarithmic V axis from 10⁻⁴ to 10³, with the three marked values, the change at V_c and the cube-root bound; the banner of this page redraws it from the paper's plotted coordinates, which the replay certifies.

## Evidence, assurance and limitations

**Evidence.** The 87-page paper gives written proofs and a status label for every computer-assisted claim; `ASSURANCE.md` lists which claims are analytic and which rely on computation.

- `verified/replay.py`, standard-library Python only, checks the uniqueness certificate (`curvature.py`, `ratio.py`), the table values, the 26 plotted coordinates, the V_c bracket and end constants (`curve.py`, `phase.py`), the cube-root bound on 868 budgets (`bound.py`), the wrong-budget table (`misspec.py`), the five-offer separation in exact rationals (`minimum.py`), the six-offer brackets (`six.py`) and the finite window directions (`windows.py`). It also rejects 23 invalid inputs or unjustified claims. No program in `verified/` relies on Python `assert`.
- Separate cross-checks: `independent-exact/` re-implements the five-offer exclusions and reverse examples with different variables and subdivision order; `independent-arb/` re-checks the six-offer cases and several constants in ball arithmetic (python-flint); `transport/atoms.py` tests Lemma 28 on finite laws. They share the paper's analytical reductions, so a defect in a shared reduction would not be detected by them.
- Displays, not certificates: K(V) in the table (`verified/kernel.py`, mpmath) and the statement that the one-entry formula is within about 2·10⁻⁵ of C(V) (`numerics/onecheck.py`).

**The release replay.** At release the frozen package was replayed once from a fresh copy on one thread. `python3 -B replay.py` took about 5 minutes (250 seconds) with peak memory of about 87 MB, and its output equalled the stored `verified/reference.log` byte for byte. Every cross-check reproduced its stored log, `kernel.py` reproduced the K(V) values of the table, the scripts that use `assert` refused to run with assertions disabled, and the rebuilt paper matched. Two deliberately altered copies were rejected: lowering the cube-root coefficient from 0.72 to 0.705, and shifting one plotted coordinate of Figure 1 in its eighth decimal. The trial-list generator `bound_trials.py` (758 seconds), whose output `bound.py` certifies, was not rerun. GitHub CI on Linux reruns the core replay and the cross-checks on every push.

**Who checked what.** The research, proofs, software and text were developed with substantial AI assistance. Internal checking was AI-assisted: several critical readings in separate contexts, followed by a revision that added the practical section, the certified cube-root bound, the wrong-budget table, the comparison with K(V), status labels for every computer-assisted claim and guards so that every script using `assert` refuses to run under `python -O`. Separately written exact and ball-arithmetic programs re-check the five- and six-offer results and several constants, but they share the paper's analytical reductions. No independent specialist has checked the proofs. None of this is peer review, and nothing is formalised in a proof assistant.

**Limitations.**

- C(V) is given by a variational formula, not a closed form; values come from certified enclosures.
- Equality in Theorem 1, the table values, Corollary 15, the wrong-budget table and the five- and six-offer results depend on computer-assisted checks whose programs are included.
- The practical gain over the earlier bound K(V) is small (0.05 to 0.6 points in the table), and K(V) itself is shown only numerically.
- The five-offer separation is real but tiny, about 7·10⁻⁹ of the expected best offer.
- The model assumes independent offers with known laws, uniformly random order, one fixed bar and a common tie probability; it concerns the value of the accepted offer, not revenue.

## Relationship to earlier work

Prophet inequalities go back to Krengel and Sucheston (1977) and to Samuel-Cahn's single-threshold rule (1984); Hill and Kertz (1982) treated identically distributed values. The random-order version, prophet secretary, was introduced by Esfandiari, Hajiaghayi, Liaghat and Monemizadeh (2017). For one fixed threshold the guarantee 1 − 1/e and its tightness are due to Ehsani, Hajiaghayi, Kesselheim and Singla (2018) and Correa, Foncea, Hoeksma, Oosterwijk and Vredeveld (2021); Arnosti and Ma (2023) analysed static thresholds in this setting. Thresholds that change over time can beat 1 − 1/e (Azar, Chiplunkar and Kaplan, 2018; Correa, Saona and Ziliotto, 2021). Posted-price mechanisms motivate the model (Chawla, Hartline, Malec and Sivan, 2010; Kleinberg and Weinberg, 2019; Dütting, Feldman, Kesselheim and Lucier, 2020; Lucier, 2017). Moment information was used earlier by Kennedy and Kertz (1997), Samuel-Cahn (1988) and Osękowski (2015). Loiseau, Molina, Perchet, Perez-Salazar and Verdugo (2026) introduced the kernel method for the variance-refined problem, gave the lower bound K(V) and posed the question answered here; this paper also shows that their bound is strict at every finite V. Correa and coauthors (2026) are used for a comparison in an appendix, and static pricing with several units is studied by Chawla, Devanur and Lykouris (2024), Jiang, Ma and Zhang (2026) and Molina, Gast, Loiseau and Perchet (2025). No priority claim is made.

**The earlier release in this series.** [Sharp finite-market prophet inequalities for a single threshold](https://doi.org/10.5281/zenodo.24506643), by the same anonymous group, treats the problem without a variance bound, for several units and finite markets. Its one-unit calibration identity is used in Section 13 of this paper, and its device of one hard instance that defeats every threshold at once reappears in Proposition 3. New here is everything that involves a finite variance budget: the curve C(V) and what an optimal target needs to know (only the law of the best offer), its structure and ends, the cube-root bound of Corollary 15, the wrong-budget table of Proposition 16, the uniform finite-horizon correction, the prescribed-law results and, in contrast with the earlier release, the failure of a single preassigned target at five offers. The earlier release is not independent corroboration of this one.

**Related releases.** Two other releases study neighbouring prophet problems. [The sharp free-order prophet inequality](/releases/sharp-free-order-prophet/) treats the case in which the player may choose the order of inspection. [A sharper upper bound for prophet secretary and a near-exact value for one sure offer](/releases/prophet-secretary-upper-bound/) gives an upper bound on what any stopping rule, not only a single fixed bar, can guarantee when offers arrive in random order. Neither is used in this paper, and neither is independent corroboration of it.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on prophet inequalities and online selection | The exact variance-refined single-threshold curve, its hardest instances, finite-horizon behaviour and the strictness of the kernel bound | Computer-assisted steps; unrefereed candidate |
| Designers of posted prices, reserve prices and acceptance thresholds | A table and a one-line bound for how much a fixed bar can guarantee when the best offer is predictable, and which target to set | Independent offers with known laws and random order; value, not revenue; the gain over earlier bounds is small |
| Operations researchers and economists using single-threshold rules | Guidance when the predictability measure is uncertain: design for the larger value | The wrong-budget values are certified lower bounds, not attained values |
| Interested non-specialists | Why predictability of the best offer makes a simple rule safer, and why a good rule sometimes takes nothing | Worst-case guarantees, not predictions for any particular market; not peer reviewed |

## Why the problem matters

Single fixed bars are common because they are simple, fair and easy to audit: a posted price, a reserve price, a minimum score, a bid ceiling. Worst-case guarantees tell a designer how much such a rule can lose against perfect hindsight. The classical 63.2% is pessimistic because it allows wildly unpredictable best offers. Knowing the exact guarantee when the best offer is predictable, and the rule that achieves it, shows how much a designer gains by measuring that predictability, and how to set the bar when the measurement is uncertain.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with Python 3.11 or later:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
cd verified
python3 -B replay.py                   # full certified replay; output should equal reference.log
python3 -B replay.py --core            # omits the five- and six-offer certificates
```

The certified programs use only the standard library. Do not pass `-O`: the scripts that use `assert` refuse to run under it. The full replay takes about 5 minutes on one thread: 250 seconds in the release replay, and 328 seconds for the reference run recorded in the package on a shared machine. (`ASSURANCE.md` gives an older estimate of about 200 seconds.) The cross-checks need python-flint 0.9.0 (for example `uv run --no-project --python 3.14 --with python-flint==0.9.0 python3 -B cover.py` in `independent-arb/`), and `REPLAY_RECEIPT.md` lists every command with its measured time. `cd note && pdflatex arrival.tex` (three passes) rebuilds the paper. The calculators `policy.py` (the bar for a given instance) and `curve.py` (a certified value of C(V)) are described in `README.md`.

## The most valuable next projects

- Specialist refereeing of Theorem 1, the uniqueness certificate and the finite-horizon results.
- A formal or independently implemented check of the interval certificates.
- Extensions to thresholds that change over time, correlated offers, revenue rather than value, and several units under a variance bound.
- Better practical guidance on estimating V from data, since the guarantee is sensitive to underestimating it.

## What is in the evidence package

| Path | Contents |
|---|---|
| `arrival.pdf`, `note/` | The paper (87 pages) and its LaTeX source; `manuscript.tex` is the same source set up to compile from the top folder |
| `verified/` | Certified checks and the replay driver (`replay.py`, `reference.log`), the calculators (`policy.py`, `curve.py`), the cube-root and wrong-budget programs (`bound.py`, `misspec.py`), trial lists and the numerical K(V) display (`kernel.py`) |
| `independent-exact/`, `independent-arb/`, `transport/` | Separate cross-checks in exact and ball arithmetic, with stored logs |
| `numerics/` | Floating-point comparison of the one-entry formula (display only) |
| `README.md`, `AI_INDEX.md`, `CLAIMS.json`, `ASSURANCE.md`, `REVIEW.md`, `SOURCES.md`, `PROVENANCE.md` | Guide, machine-oriented index, claim map, which claim depends on which check, critical questions and responses, sources and provenance |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-CODE`, `LICENSES.md` | Citation and archive metadata; CC0-1.0 for text and figures, MIT for code |
