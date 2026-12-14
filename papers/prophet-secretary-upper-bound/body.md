## Summary

**The picture.** Someone selling one item receives offers one at a time. Each offer must be accepted or turned down on the spot, and a declined offer is gone. The seller knows, from past data, how each buyer's offer tends to be distributed, and sees who is making each offer, but not the order in which the buyers will come: that order is random. The same structure appears when a recruiter interviews candidates whose quality is roughly known in advance, or when a platform fills a single slot from a stream of bids. The benchmark is a "prophet" who sees every offer in advance and takes the largest. The prophet secretary constant C is the largest share of the prophet's expected value that the best on-the-spot policy is sure of, whatever the market.

**The question.** Lower bounds on C come from algorithms: a policy that provably earns a share γ on every market shows C ≥ γ. Upper bounds come from hard markets: one market on which even the best policy earns less than γ shows that no policy, however clever, can promise more. Before this work the published bounds were roughly 0.688 ≤ C < 0.7235, with a recent preprint claiming 0.7005 from below. An upper bound tells algorithm designers where to stop searching.

**What this release shows.**

> **A lower ceiling.** One guaranteed offer of 0.82221 together with 250,000 identical competitors, each of which almost always offers nothing but occasionally offers one of 32 better amounts (or, very rarely, a jackpot), defeats every policy: the best one earns less than 0.722637 of the expected best offer, so C < 0.722637 (Theorem 1). The previous published upper bound was 0.72349, from a market of the same kind with one intermediate amount. The proof is an exact computation with whole numbers, rounded in the safe direction at every step.

> **Markets of that shape are now nearly pinned down.** For one sure offer among competitors that are each individually unlikely to beat it (in the limit, a sure offer plus a random stream of rare offers), the worst case C_P lies between 0.72263 and 0.722637 (Theorem 2), a window of 7 millionths. The lower end comes from an explicit policy with two time-varying acceptance cutoffs, one used before the sure offer has appeared and one after it has been turned down, checked with interval arithmetic. This bounds C_P only, not C.

> **Tools for the general problem.** A test that decides whether a two-cutoff policy meets a target (Theorem 3), a way to carry such a policy over to finite markets with unequal competitors at a stated loss (Theorem 4), and a sequence of simplified models, with a few special offers and a random stream, that approaches C from both sides with error O(log(k+1)/(k+1)) (Theorem 5). For one special offer whose distribution is arbitrary, a policy that first draws one sample of that offer is sure of 0.713 (Theorem 6), checked with outward-rounded interval arithmetic.

**What the numbers mean.** The improvement is small in absolute terms, about 0.00085 below the previous ceiling. About 0.0005 of it comes from optimising the earlier one-amount market and passing to the limit of many competitors (the optimised one-amount market gives 0.72302), and about 0.0004 from using more amounts. What matters is the second result: as long as one offer is sure and every other offer is individually rare, no market of this kind can push the ceiling more than 7 millionths lower. Any further progress from above needs a market of a different shape.

**What is not settled.** The value of C itself is open. The best lower bounds for C remain those of the literature: 0.688 in refereed work, and 0.7005 in a recent unrefereed preprint. The paper conjectures, on floating-point evidence only, that C equals C_P, about 0.7226354. The results are not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Single-item prophet secretary: independent nonnegative integrable offers with known laws, uniformly random order, identities seen on arrival; $C=\inf R/D$ with $R$ the optimal online value and $D=\mathbb E\max_i X_i$.

- **Theorem 1.** With $n=250\,000$, $a=0.82221$ and 32 payoff levels $x_j$ with rates $p_j$ (Table 3; rates sum to 0.40690), one sure offer $a$ and $n$ i.i.d. competitors paying $n^2$ w.p. $n^{-3}$ and $x_j$ w.p. $p_j/n$ give $R<0.722637\,D$, so $C<0.722637$. Certified in integers by monotone upper maps for $A_k$, $B_k=(k+1)W_k$ rounded up on a $10^{-45}$ mesh and a lower bound on $D$ rounded down; computed quotient 0.7226367132; a 40-digit evaluation of the unrelaxed recursion gives 0.722636713207.
- **Theorem 2.** In the Poisson model with one sure offer, $0.72263\le C_P<0.722637$; the same bracket holds for $\inf\liminf R/D$ over finite sequences with one sure offer and $\max_i\Pr(X_i>a)\to0$. Upper half: limiting quotient 0.7226368124 by an ODE comparison and integers. Lower half: rational two-state rank-cutoff schedules for 2,282 intensity ranges, certified in 110-bit Arb balls (456,400 supporting quadratics) and integrated again at 180 bits.
- **Theorem 3.** A guarantee $\gamma$ in the Poisson model holds for every payoff profile if and only if a single two-state schedule meets one cumulative inequality for every rank width (separation and compactness).
- **Theorem 4.** Any such schedule transfers to finite competitors with unequal laws at loss factor $(1-e^{-\delta})/\delta$, where $\delta$ is the largest rank width of one competitor; for example $\delta=-\log 0.99$ gives at least 0.7190.
- **Theorem 5.** $C^{\mathrm{mix}}_k$ ($k$ distinguished offers plus a Poisson stream) brackets $C$ with error $O(\log(k+1)/(k+1))$, explicitly $(1+\tfrac12\log(k+1))/(k+1)$, about 0.0045 at $k=1000$.
- **Theorem 6 and Lemma 7.** $C^{\mathrm{mix}}_1\ge0.713$ via a policy that draws one reference sample of the distinguished offer; 9,870 rank pairs pass at 713/1000 in outward-rounded interval arithmetic (smallest margin 1.6150e-6); the same table fails at 0.7138.
- **Conjecture 8.** $C=C_P\approx0.7226354$ (floating point only).

## Technical account

**Why a sure offer makes the market hard.** If the guaranteed offer arrives early, taking it gives up the chance of something better; turning it down means the rest of the search has to make up for a lost safety net. The best policy therefore works in two states, before the sure offer has appeared and after it has been refused, and behaves differently in each. Competitors that are individually rare but numerous make the timing of better offers unpredictable, which is what the sure offer exploits.

**The finite market (Theorem 1).** Because identities are visible and competitors are identical, the state of the best policy is just the number of competitors left and whether the sure offer is still to come, so the optimal value obeys a short recursion. The paper replaces that recursion by a slightly larger one that is easy to evaluate, rounds every step upwards, rounds the prophet's value downwards, and compares the two with whole numbers. `upper.py` does this in about 30 seconds.

**Ranks, not payoffs (Theorems 2 and 3).** In the limit of many rare competitors the other offers form a random stream. Label each stream offer by its rank, the expected number of stream offers that beat it. A policy that only looks at ranks is described by two cutoff paths over time and a rule for when to accept the sure offer. Theorem 3 shows that such a policy meets a target for every possible payoff scale exactly when it passes one inequality for each rank width. For the lower half of Theorem 2 the paper writes down one such schedule for each of 2,282 ranges of total intensity and checks every inequality in ball arithmetic. The hardest sampled range, total intensity about 0.4074, accepts the sure offer only from time about 0.3986 onward.

**Why the two halves meet.** The schedule built for the lower bound is close to optimal on the hardest market of the family, so the two numbers agree to 7 millionths.

**From special cases to the general constant (Theorems 4 to 6).** The transfer theorem turns a stream schedule into a policy for finite markets with unequal competitors. Theorem 5 shows that the general constant is squeezed between models with k special offers and a stream, which is the route by which a future proof of the conjecture could go. Theorem 6 handles one special offer with an arbitrary distribution: the policy first draws one sample from that offer's distribution and uses its rank as a reference. The guarantee 0.713 is certified by a C program in outward-rounded interval arithmetic over a tabulated policy; the same table cannot certify 0.7138.

**The conjecture (Section 10).** Floating-point optimisation over smooth densities in the stream gives 0.72263539 for the family; 28 local searches from markets of other shapes all returned to a single sure offer near 0.822. These searches start from structured markets and are coarser than the bracket; they are evidence, not proof.

## Evidence, assurance and limitations

**Evidence.** The 17-page paper gives written proofs and a table listing the kind of evidence behind each claim.

- `evidence/upper.py`: the integer certificate for Theorem 1 and the limiting comparison for the upper half of Theorem 2 (Python integers only).
- `evidence/verify.py` with `evidence/schedule.jsonl`: the 110-bit ball-arithmetic certificate for the lower half of Theorem 2; `evidence/crosscheck.py` integrates the same schedules again at 180 bits. They share the schedule, the clipping step and Theorem 3.
- `evidence/onelabel/verify3.c`, `check3.py`, `design3.npz`: the outward-rounded interval check of Theorem 6 (about 13 minutes and 1.6 GB on one core).
- Diagnostics and searches (`evidence/diagnostics/`, `evidence/search/`, `evidence/onelabel/spot.py` and the linear-programming scripts) are floating point and not part of any proof.

**The release replay.** At release the frozen package was replayed once from a fresh copy on one thread. `upper.py` (28 seconds), `verify.py` and `crosscheck.py` reproduced their stored logs byte for byte; all three refused to run with assertions disabled, because their assertions carry the proof; and the rebuilt paper matched. Two deliberately altered copies were rejected: `upper.py` asked to prove C < 0.722636 instead of 0.722637, and `verify.py` asked for 0.72264 instead of 0.72263. The Theorem 6 check was not rerun at release; it was run on these exact source files before release, and its log records their hashes and ends with PASS. GitHub CI on Linux reruns the three quick checks on every push, but not the Theorem 6 check.

**Who checked what.** The research, proofs, software and text were developed with substantial AI assistance. Internal checking was AI-assisted: five critical readings from different perspectives, separately written solvers and a 40-digit evaluation that reproduced the key ratios, and two adversarial audits (one of Theorems 1 to 4, one of the Theorem 6 check, the latter a source-level reading rather than a separate computation). No stated result was found to fail. The objections led to a revision that split the main theorem into separate statements for C and C_P, rewrote the Theorem 6 check in outward-rounded interval arithmetic, and added the related-work account, the status table and the practitioner section. None of this is peer review, and nothing is formalised in a proof assistant.

**Limitations.**

- The value of C is not determined. The lower bound 0.72263 applies to the one-sure-offer family only, and the conjecture C = C_P rests on floating-point searches from structured starting points.
- All lower bounds assume that the decision maker sees who is making each offer and, in Theorem 4, knows the number of offers. The upper bound holds without identities.
- The transfer to finite competitors loses the factor (1 − e^−δ)/δ, which is poor when one competitor carries much of the upper ranks.
- Theorem 6 rests on a computation over a tabulated policy, and its constant is limited by the table and the cell resolution of the check.
- The computer-assisted parts are replayable but have not been audited outside this work.

## Relationship to earlier work

Esfandiari, Hajiaghayi, Liaghat and Monemizadeh introduced prophet secretary and proved 1 − 1/e ≤ C ≤ 0.75. Azar, Chiplunkar and Kaplan surpassed 1 − 1/e. Correa, Saona and Ziliotto obtained 0.669 with blind strategies and an upper bound of about 0.732. Harb reached 0.6724 through Poissonisation and splitting of offers, and Chen, Huang, Li and Tang reached 0.688 by treating the largest item specially; Li reports a guarantee above 0.7005 for an algorithm that uses only the expected maximum, in a recent unrefereed preprint. On the upper side, Bubna and Chiplunkar proved 0.7254, showing that choosing the order (where guarantees of 0.7251 by Peng and Tang and 0.7258 by Bubna and Chiplunkar are known) is strictly easier than random order, and Giambartolomei, Mallmann-Trenn and Saona proved 0.72349 with a market of one sure offer and many rare competitors with one intermediate amount, suggesting that more amounts would help. Liu, Paes Leme, Pál, Schneider and Sivan showed that about 0.745 is achievable when all offers are individually small and decomposed markets into a few large offers and many small ones; the hard markets here are of exactly that mixed kind, one large offer and many small ones, and Theorem 5 uses a similar decomposition. Cristi and Ziliotto write prophet secretary guarantees as a finite-support linear programme and use minimax to make them uniform over payoff scales, and Dütting, Gergatsouli, Rezvan, Teng and Tsigonias-Dimitriadis study approximation of the online optimum. Relative to these, the contribution here is the two-state cumulative test (Theorem 3), its certificate and the near-matching bracket; no priority claim is made for minimax, flow formulations or Poisson approximation themselves.

**Related Evidence Press releases.** [Sharp finite-market prophet inequalities for a single threshold](https://doi.org/10.5281/zenodo.24506643) treats policies with one fixed threshold in finite markets; it is cited in the paper, and this release concerns adaptive policies, so the two do not overlap. Two releases published at the same time treat neighbouring questions: [The sharp free-order prophet inequality](/releases/sharp-free-order-prophet/), where the decision maker chooses the order in which to inspect the offers, and [One threshold under random arrival](/releases/one-threshold-random-arrival-variance/), which finds the exact guarantee of a single fixed threshold under random arrival when the variance of the best offer is bounded. None of these is independent corroboration of this one.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on prophet inequalities and online algorithms | A lower ceiling for prophet secretary, a near-exact value for the one-sure-offer family, a schedule test, a transfer theorem and a two-sided hierarchy | Computer-assisted steps; the bracket concerns one family; unrefereed candidate |
| Designers of posted prices, auctions and online selection rules | A limit on what any random-order rule can promise (below 72.2637% of the expected best offer), and a rank-based two-cutoff rule that is close to optimal when one offer is safe and the rest are long shots | Worst-case guarantees under independent offers with known distributions; not predictions for any real market |
| Algorithm designers seeking better lower bounds | The remaining gap: about 0.022 above the preprint 0.7005 and about 0.035 above the refereed 0.688 | The value of C is open; the conjecture C ≈ 0.7226354 is numerical only |
| Interested non-specialists | Why a single safe offer among many long shots is the hardest case for on-the-spot decisions | Not peer reviewed |

## Why the problem matters

Many decisions take this form: sell to one of several buyers who arrive in an order nobody controls, hire one of several candidates who must be answered at once, or assign one slot to one of several bidders. Prophet inequalities measure how much any such on-the-spot rule must lose against perfect hindsight, and random order is the most natural model of arrival. Knowing that no rule can be sure of more than 72.2637% of the expected best offer, and that markets with one safe offer cannot push that figure much lower, tells algorithm designers how close current methods are to the limit and where the remaining hard cases must lie.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with uv (any Python 3.10 or later with python-flint 0.9.0 works the same way):

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
cd evidence
PY="uv run --no-project --python 3.12 --with python-flint==0.9.0 --with numpy==2.2.6 python3 -I"
$PY upper.py          # Theorem 1 and the upper half of Theorem 2, about 30 s; compare upper.log
$PY verify.py         # lower half of Theorem 2, a few seconds; compare verify.log
$PY crosscheck.py     # second integration at 180 bits, a few seconds; compare crosscheck.log
cd onelabel
$PY check3.py design3.npz 713 1000     # Theorem 6, about 13 minutes and 1.6 GB; must print PASS
```

Do not pass `-O`: the scripts carry their proofs in assertions and refuse to run without them. `check3.py` builds its C library from `verify3.c` with fixed compiler flags and records the hashes of the source, the driver and the library. `pdflatex manuscript.tex` (three passes) rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of Theorems 1 to 6 and of the certificates.
- A proof or refutation of the conjecture C = C_P, for example through the hierarchy of Theorem 5.
- Searches for hard markets of other shapes, from unstructured starting points and at finer resolution.
- Lower bounds without seeing who makes each offer, and a sharper transfer to finite markets with large competitors.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `fig_bounds.pdf`, `fig_schedule.pdf` | The paper (17 pages), its LaTeX source and figures |
| `evidence/upper.py`, `upper.log` | Integer certificate for Theorem 1 and the upper half of Theorem 2 |
| `evidence/verify.py`, `schedule.jsonl`, `crosscheck.py` and logs | Ball-arithmetic certificate and second integration for the lower half of Theorem 2 |
| `evidence/onelabel/` | Theorem 6: the interval check (`verify3.c`, `check3.py`), the tabulated policy (`design3.npz`), logs at 0.713 (PASS) and 0.7138 (FAIL), the earlier binary64 check and the design scripts |
| `evidence/diagnostics/`, `evidence/search/` | Independent floating-point diagnostics and the exploratory searches behind Section 10 |
| `evidence/generate.py`, `policy.py`, `fcheck.py` | The heuristic construction of the schedules (not part of the proof) |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims and checks |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-TEXT.md` | Citation and archive metadata; CC0-1.0 for text and data, MIT for code |
