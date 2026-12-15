## Summary

**The picture.** A seller has one item and a short list of possible buyers. The seller approaches them one at a time and quotes each a take-it-or-leave-it price. A buyer who declines is gone for good, and the first buyer who accepts takes the item. The seller knows roughly what each buyer might pay, as a probability distribution, but learns a buyer's actual value only on approaching that buyer. The same structure appears when a publisher calls advertising partners one after another, when a firm offers a lot to a list of bidders, or when an employer makes on-the-spot offers to interviewed candidates. In each case one controls the *order* of approach and the *acceptance rule*, but cannot go back.

**The question.** A "prophet" who could see every value in advance would always pick the best offer. How close to the prophet can the seller get, as a share of the prophet's *expected* payoff, in the worst case over all possible buyers? If the order is fixed by someone else, the answer is one half. If all buyers are alike, the order does not matter and the answer is a classical constant, about 74.5%. For buyers who differ and an order the seller may choose, the question was open. Agrawal, Sethuraman and Zhang recorded it, Harb stated the conjecture that the answer is the same 74.5%, and the best guarantee so far was 74.500001%, by Peng and Tang.

**What this release shows.**

> **Choosing the order secures 74.54%, and no one can promise more.** For independent offers with known distributions, a fixed order with fixed thresholds always secures at least γ ≈ 0.74544 of the expected best offer, for any number of offers (Theorem 1). No rule of any kind can guarantee more over all instances, so the figure is sharp. Offers that differ from one another never make the worst case worse than identical offers.

> **Small markets do better.** With exactly two offers the floor is 80%. With n offers it is about γ + 0.487/(2n) for large n, the same whether the offers differ or are identical (Theorem 2); at small n that formula is not accurate, and the paper gives exact small-horizon instances.

> **Further results.** The paper also describes the instances that come close to the worst case, treats a bound on the variance of the best offer, gives a polynomial-time ordering algorithm, carries the constant over to the revenue from sequential posted prices, and shows how to learn the order and thresholds from samples.

**What 74.54% means.** It is a fraction of an expected value, averaged over the random values. It is not the chance of picking the best offer, and a single sale can fall well short of the prophet. It is a floor over all instances: particular instances usually do better.

**What is not settled.** One step of the proof is checked by an interval-arithmetic computation, and the results are not peer reviewed. Open: a proof of that step without a computer, whether a "local" allocation rule of the Peng–Tang kind can reach γ, and the exact worst cases for three or more offers.

## Summary for specialists

Independent nonnegative offers $X_1,\dots,X_n$ with known laws are inspected in an order fixed in advance; each is accepted or rejected irrevocably. The benchmark is $\mathbb E X^*$, $X^*=\max_i X_i$. Define $\alpha$ by $\int_0^1 \mathrm dx/(\alpha+x(1-\log x))=1$, $\beta=1+\alpha$ and $\gamma=\beta^{-1}$, the Hill–Kertz constant; $0.74544033211423<\gamma<0.74544033211424$ (exact rational series).

- **Theorem 1.** For every instance with $0<\mathbb E X^*<\infty$ a deterministic permutation with deterministic thresholds (the continuation values of $R(S)=\max_{i\in S}\mathbb E\max\{X_i,R(S\setminus\{i\})\}$) attains at least $\gamma\,\mathbb E X^*$. The infimum of the ratio over all finite instances is exactly $\gamma$; it is approached by identical laws and not attained. A rule with advance randomisation satisfies $\Pr(I=i,\,X_i\in D)=\gamma\,\Pr(I^*=i,\,X_i\in D)$ for every $i$ and Borel $D$, where $I^*$ breaks ties for the maximum uniformly.
- **Theorem 2.** $r_n=\gamma+\omega/(2n)+o(1/n)$ with $\omega\approx0.48709731808$, and the same expansion holds for identical laws. For rational finite supports, an order attaining at least $\gamma+1/(3\,000\,000\,n)$ is found in polynomial time.
- **Fixed horizons.** $r_n\ge\gamma+1/(2\,592\,000\,n)$ (Lemma 12); $r_2=4/5$ exactly for two arbitrary laws (Section 7.1); exact small-horizon instances (Section 7.2).
- **Near-equality (Theorems 13 and 15).** Sequences approaching $\gamma$ have a common limiting law of the maximum and individual expected excesses proportional to a single curve; reaching the sharp $1/n$ correction requires asymptotically equal shares.
- **Variance, algorithms, revenue, samples (Sections 10–14).** Guarantees under a bound on the variance of the maximum; a polynomial-time order; $\gamma$ for sequential posted prices against the optimal auction under regularity (Corollary 26, via the reduction of Correa, Foncea, Pizarro and Verdugo); order $\epsilon^{-2}\log(1/\delta)$ samples per offer, sharp in the worst case over horizons (Theorem 28); a fresh-sample audit independent of the computer-assisted step (Theorem 29).

## Technical account

**Arrival times as a shared resource.** Following Peng and Tang, give every offer a random arrival time in $[0,1]$, drawn independently of the values, inspect offers in order of arrival, and lower the acceptance bar as time passes. To reproduce the prophet scaled by $\gamma$, each offer must be accepted with prescribed conditional probabilities, and this fixes how much "time" it needs. Time is sold at the rising price $\pi(t)=1/(\beta-t)$, from $\gamma$ at $t=0$ to $1/\alpha\approx2.93$ at $t=1$, and each offer must buy an amount equal to its chance of being the best. The binding constraint is that each offer's arrival-time law is a probability law: its total mass, the *load*, may not exceed one. Peng and Tang showed that their baseline allocation of time breaks this constraint at $\gamma$, so the remaining gap was structural rather than numerical.

**What is new: caps on prefix costs.** An offer's load is monotone in the cumulative cost of every initial portion of its time (Lemma 4). So instead of prescribing the schedule, the paper prescribes a cap on every such prefix cost and asks whether one schedule meets all caps of all offers at once. A single aggregate inequality, like Hall's condition for matchings, decides this, and a greedy schedule that hands out time in order of the offers' price limits then meets every cap (Lemma 5). The caps are a "moving blend" of the Peng–Tang baseline and an equal-share allocation, smoothed in a way whose convexity saving is needed: without it a load can exceed one.

**The single-offer inequality.** What remains is to show that each offer's load stays below one (Proposition 7). This reduces to a differential inequality for one offer in at most four state variables, handled by a polynomial potential whose sign is checked by interval arithmetic: about 24 million boxes in fifteen ranges of the offer's weight (24,032,087 nodes) plus a small-weight program (Lemma 11, Appendices A–C). Passing to arbitrary distributions and showing that γ cannot be improved are analytic (Section 6).

**From the randomised rule to prices.** Integrating the distributional identity gives a randomised rule with reward $\gamma\,\mathbb E X^*$. After a rejection the remaining problem depends only on the set of remaining offers, so the optimal adaptive order can be fixed in advance (Hill), and randomisation cannot beat the deterministic optimum. The same thresholds are take-it-or-leave-it prices for welfare; revenue needs different prices built from virtual values (Section 12).

**Credit.** Table 1 of the paper separates the ingredients. Independent arrival times, the area formulation, the arrival rule, the area identity, the baseline allocation and the pooled transform for atoms are due to Peng and Tang; item-specific thresholds to Peng and Tang and to Bubna and Chiplunkar; the limiting law of the identical-offer extremal family to Hill and Kertz, Kertz and Liu et al.; the pricing reduction to Correa, Foncea, Pizarro and Verdugo. New here: the monotonicity and prefix-cap scheduling lemmas, the moving-blend markers with the retained convexity saving and the potential certificate, and the fixed-horizon, near-equality, variance, algorithmic, revenue and sample results, each building on the work cited in its section.

**Small horizons.** Adding an offer that is always zero changes nothing, so the worst ratio $r_n$ cannot rise with $n$, and $r_2=4/5$ gives $r_n\le 4/5$ for all $n\ge2$. The asymptotic formula therefore overstates the worst case at small $n$. Exact rational arithmetic on instances found by search gives these upper bounds for identical laws:

| Offers n | γ + ω/(2n) | Exact ratio of an explicit identical-law instance |
|---|---|---|
| 2 | 0.86721 | 0.853556 (lower bound (2 + √2)/4 = 0.853553) |
| 3 | 0.82662 | 0.818743 |
| 4 | 0.80633 | 0.807101 |
| 6 | 0.78603 | 0.790589 |
| 8 | 0.77588 | 0.783449 |
| 10 | 0.76980 | 0.777892 |

For offers that differ, searches found nothing below 0.80000 with two to five offers. These instances are upper bounds only.

## Evidence, assurance and limitations

**What the result rests on.** Theorem 1 has a written proof with one computer-assisted step. Proposition 7 is checked by an interval computation in binary64 C++ with outward rounding (`proof/`), recorded under Clang and GCC. A second C++ version uses dyadic integer bounds (`grid/`), and a separate Julia traversal uses different arithmetic, quadrature and subdivisions (`julia/`, 26,416,307 nodes). All three share the analytic reduction of Appendix A, so their agreement does not guard against an error in that reduction, and some accepted boxes have margins of about 10⁻¹⁰. `proof/interval.hpp` refuses fast-math and finite-math-only compilation and turns off floating-point contraction under Clang.

**The Lean route.** A Lean 4 development (`enclose/`) proves the expected-reward statement only, assuming two fixed Boolean tests that were evaluated to true by compiled code (about 47 seconds and 99 minutes). It is not an unconditional kernel proof. It does not cover the distributional identity, the finite-horizon results or anything after Section 6. `ASSURANCE.md` states its exact scope.

**Independent checks.** `checks/independent/` holds a floating-point reimplementation of the load written from the paper's formulas without package code. It reproduces the paper's diagnostic value, a load of 0.98322 against the stated bound 0.98328. Adversarial searches over profiles of two to six offers found no slack below 0.0849 for the ratio (1 − load)/weight, about 170 times the certified margin of 1/2000. Exact dynamic-programming searches over small discrete instances found no ratio below 4/5 with two to four offers. These are search tools, not proofs.

**The release replay.** At release the frozen package was replayed once from a fresh copy on one thread. The main binary64 certificate (`python3 -B replay.py proof clang++`, Apple Clang 21) passed with 24,032,087 nodes and stable input and executable hashes. The constant enclosure, the arithmetic probes (6,159 rows per implementation, 15 invalid tables rejected), the finite order, price and lottery tests, the independent load probe and diagnostic, and the direct stress check each reproduced their stored logs byte for byte. The scripts that rely on assertions refused to run under `python -O`. The GCC, integer, Julia and Lean runs were not repeated at release; their recorded logs are in `checks/`. GitHub CI on Linux reruns the quick checks against the stored logs on every push.

**Who checked what.** The research, proofs, software and text were developed with substantial AI assistance. Internal checking was AI-assisted: several critical readings in separate contexts, adversarial audits of the proof chain and the finite-horizon claims, and the reimplementations above. No independent specialist has checked the proofs, and the Lean development covers only part of Theorem 1, as described above. None of this is peer review or an independent reproduction.

**Limitations.**

- Theorem 1 depends on the interval computation; all implementations encode the same analytic reduction, checked internally but not refereed.
- The Lean statement covers expected reward only and is conditional on two compiled tests.
- Theorem 2 is asymptotic; at small n the true worst case differs markedly from γ + ω/(2n). The explicit margin 1/(2,592,000 n) is tiny.
- The model assumes independent, nonnegative offers with known (or sampled) laws, one item and an order chosen in advance. The results do not carry over to procurement-style minimisation, correlated values, several items or matroid constraints.
- The polynomial-time algorithm has very large worst-case constants, and learning from data needs many samples: the adaptive demonstration with ε = 0.12 and δ = 0.05 stops after 52,920 observations per offer.

## Relationship to earlier work

For identical offers the sharp constant γ is due to Hill and Kertz, Kertz, and Correa, Foncea, Hoeksma, Oosterwijk and Vredeveld; see also Abolhassani, Ehsani, Esfandiari, Hajiaghayi, Kleinberg and Lucier. Hill (1987, Corollary 2.2; doi:10.1080/07362998708809118) proved the prophet can gain at most a factor 2 over a best-order player and noted that whether 2 is sharp was open. For offers that differ and an order the seller may choose, earlier guarantees were 1 − 1/e (from correlation-gap and sequential posted-pricing arguments of Chawla, Hartline, Malec and Sivan and of Yan), about 0.654 (Beyhaghi, Golrezaei, Paes Leme, Pál and Sivan), 0.669 (carried over from the random-order model of Correa, Saona and Ziliotto), 0.7251 (Peng and Tang, 2022), 0.7258 (Bubna and Chiplunkar, who also showed that choosing the order strictly beats a uniformly random order) and 0.74500001 (Peng and Tang, 2026). Agrawal, Sethuraman and Zhang asked whether the worst instances for order selection are identical, and Harb stated the conjecture that the constant is γ. Liu, Paes Leme, Pál, Schneider and Sivan approach the identical-offer bound under extra conditions. This paper builds directly on the arrival-time framework of Peng and Tang, as listed above. No priority is claimed beyond Table 1 of the paper.

**Earlier releases in this series.** [Limits of online selection with a fixed number of choices](https://doi.org/10.5281/zenodo.23404235), [The long-run price of committing before seeing the future](https://doi.org/10.5281/zenodo.23442742) and [Sharp finite-market prophet inequalities for a single threshold](https://doi.org/10.5281/zenodo.24506643) treat related limits for online selection. Two releases published at the same time study the same single-item problem when the order is uniformly random rather than chosen. [One threshold under random arrival](/releases/one-threshold-random-arrival-variance/) treats a single fixed threshold. [A sharper upper bound for prophet secretary and a near-exact value for one sure offer](/releases/prophet-secretary-upper-bound/) treats threshold schedules and an upper bound for any rule; the paper cites it by its working title, *Two schedules for random-order stopping*. The proof here needs none of these works, and they are not independent corroboration of it.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on prophet inequalities and online selection | The sharp free-order constant, the prefix-cap scheduling lemma, the first-order finite-horizon correction ω/(2n) and the near-equality structure | One computer-assisted step shared by all implementations; unrefereed candidate |
| Designers of sequential sales, auctions and posted prices | A floor of 74.54% of expected welfare for a well-chosen order and thresholds, 80% with two buyers, and the same constant for posted-price revenue under regularity | Independent buyers with known value distributions; a floor over all instances, not a forecast for any one market |
| Operations researchers choosing the order of approach | Exact recursion for small lists and a polynomial-time order with exact certification of its value (`orders/`) | Worst-case constants of the algorithm are large; for modest data, plug-in estimates checked on held-out data are suggested |
| Interested non-specialists | Why choosing whom to ask first is worth about 24.5 percentage points over a fixed order in the worst case | A share of an average payoff, not a chance of picking the best; not peer reviewed |

## Why the problem matters

Sequential take-it-or-leave-it decisions are everywhere: selling to a list of buyers, filling a post from a queue of candidates, allocating a slot to one of several partners. The prophet inequality measures how much is lost by deciding on the spot instead of with hindsight, and it underlies the analysis of posted prices and simple auctions. When the decision maker may choose the order, the worst-case guarantee had been pinned down to within 0.0005 but not settled. Knowing the exact value shows that choosing the order is exactly as good, in the worst case, as facing identical offers, and the construction gives explicit orders, thresholds and prices that achieve it.

## How to inspect or reproduce the recorded checks

From the unpacked archive (Python 3.11 or later, an IEEE-compliant C++20 compiler; never enable fast math):

```sh
shasum -a 256 -c SHA256SUMS                 # or sha256sum -c on Linux
python3 -B proof/constant.py                # rational enclosure of γ and ω (seconds)
python3 -B safety/test_bounds.py clang++    # arithmetic primitives and table checks (seconds)
(cd orders && python3 -B tests.py)          # exact finite order, price and lottery tests (seconds)
python3 -B replay.py proof clang++          # full binary64 traversal: about 14 minutes on one core
```

The last line must end with `PASS small and 15 slabs; 24032087 nodes in the slabs` and exit status 0. `REPLAY_RECEIPT.md` lists the GCC, integer and Julia traversals (about 14 to 37 minutes each) and the Lean commands (about 100 minutes), with their recorded logs. `checks/independent/README.md` gives the pinned numpy and scipy versions for the independent probes. To try the ordering tools, see `orders/README.md`. `cd paper && latexmk -pdf -halt-on-error manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of the analytic reduction in Appendix A and of the proof of Theorem 1.
- A proof of Proposition 7 without a computer, or a certificate that does not share the reduction.
- Kernel checking of the two Boolean tests in Lean, and formalisation of the distributional identity.
- Exact worst ratios for three or more offers, and whether a local allocation rule of the Peng–Tang kind can attain γ.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `paper/` | The paper (106 pages) and its LaTeX source |
| `proof/`, `grid/`, `julia/` | The binary64 interval verifier with its 15 potential tables, the dyadic-integer version and the Julia traversal |
| `replay.py`, `independent.py` | Drivers for the C++ traversals and the Julia traversal |
| `enclose/`, `formal/` | The Lean development for expected reward (conditional on two compiled tests) and an earlier set of formalised lemmas |
| `safety/`, `checks/` | Arithmetic probes and stress tests; recorded logs of every run, and the independent reimplementation and searches in `checks/independent/` |
| `orders/`, `learner/`, `dynamics/` | Ordering, pricing and lottery calculators with exact checkers; learning from samples; variance calculations |
| `README.md`, `AI_INDEX.md`, `CLAIMS.json`, `ASSURANCE.md`, `REVIEW.md` | Guide, machine-oriented index, claim map, formal scope, critical questions and responses |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Reproduction commands and recorded runs, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-CODE`, `LICENSES.md` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code |
