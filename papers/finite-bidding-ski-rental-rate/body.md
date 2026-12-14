## Summary

**The picture.** Many decisions take the form "keep paying as you go, or commit to a cheaper long-run option", made without knowing how long the need will last. Cloud computing offers on-demand capacity by the hour, or reserved and committed plans with an upfront charge and a lower running rate. Equipment can be rented, leased or bought. A device can stay awake or drop into one of several sleep states that save energy but cost something to leave. The textbook model of these choices is *ski rental*: rent skis day by day, or buy them, without knowing how many days you will ski. With several plans on offer the model is called *multislope ski rental*. A close relative is *online bidding*: you must keep submitting larger bids (budgets, time-outs, search radii) until one covers an unknown threshold, and you pay for every bid that fell short.

**What "ratio four" means.** A strategy has *competitive ratio* c if its total bill is never more than c times the bill of someone who knew the duration in advance. Doubling, the habit of committing each time the hindsight cost doubles, guarantees a ratio of at most 4. When the menu of options can be anything at all, no deterministic strategy can guarantee better than 4. With only n options the worst case is strictly below 4. In December 2026 T. Meng asked how fast it approaches 4 as n grows, proved that the shortfall is at most about 12.70·n^(−2/3), and conjectured that it is of exactly that order, n^(−2/3), for both problems.

**What this release shows.**

> **Both conjectures hold, for every n.** With n options, the best deterministic worst-case ratio falls short of 4 by at least (1/3)·n^(−2/3) for online bidding and at least (1/5)·n^(−2/3) for multislope ski rental, for every n ≥ 1, with larger constants for larger n. Together with Meng's upper bound, the shortfall is of order n^(−2/3) in both settings.

> **Sharper constants for large n.** For large n the shortfall times n^(2/3) eventually stays between about 4.233 and 10.668 for bidding, and between about 2.035 and 6.720 for ski rental. The upper values come from an explicit hard menu whose prices are spaced unevenly on a logarithmic scale, and improve the constant 12.70 that Meng's bound gives.

> **Numbers you can check.** The release gives explicit lower bounds certified in interval arithmetic for 28 values of n, hard price lists of up to 134,053 prices whose failure is checked in exact rational arithmetic, an independent confirmation from below of Meng's exact values for small n, and a recipe that turns a concrete menu into a purchase schedule.

**What it means in practice.** The worst case creeps towards 4 slowly. As a rough reading of the power law, halving the distance from 4 takes about 2.8 times as many options. With a thousand purchase options the worst case for ski rental lies between 4 − 0.0461 and 4 − 0.0100 (the 0.0461 is taken from Meng's table, not computed here). The menus that force these ratios have prices spread over many orders of magnitude, unlike typical tariffs; for a real menu the guarantee is often much better, and the recipe below computes it.

**What it does not do.** It does not find the exact constants, and whether n^(2/3) times the shortfall settles to a limit is open. It says nothing about randomised strategies, options that appear over time, or average-case performance. It is AI-assisted, internally checked research, not peer reviewed.

## Summary for specialists

Write $\mathrm{OB}_n$ for the worst-case optimal deterministic ratio of online bidding over $n$ known thresholds, and $v_{n+1}$ for the worst-case optimal deterministic ratio of multislope ski rental with $n$ purchase options besides renting (definitions as in Chrobak, Kenyon, Noga and Young 2008 and Meng 2026). Let $\Delta_n$ denote either gap, $4-\mathrm{OB}_n$ or $4-v_{n+1}$.

- **Theorem 4 (explicit bound for every $n$).** For $0<\varepsilon<1$ and $\kappa>0$ with $\varepsilon+\kappa<1$, put $q_0=2-\varepsilon$, $q_{\min}=q_0-\kappa$, $G=(\kappa^2+\varepsilon(1+\kappa))/q_{\min}$ and $\mathcal A=(q_0+\kappa)\log(q_0+\kappa)-(q_0-\kappa)\log(q_0-\kappa)-2\kappa$. If $G<B$ and $n<2(B-G)\mathcal A/G^2$, then the level game succeeds at $4-\varepsilon$ for every list of $n$ prices, so $\Delta_n\ge\varepsilon$. Here $B=1$ for bidding and $B=1/(3-\varepsilon)$ for rental.
- **Corollary 5 (clean constants).** $\Delta_n\ge c\,n^{-2/3}$ for all $n\ge n_0$, with $(n_0,c)$ = $(1,1/3)$, $(10,1/2)$, $(100,1)$, $(10^4,3/2)$, $(10^6,2)$ for bidding and $(1,1/5)$, $(10,3/10)$, $(100,1/2)$, $(10^4,4/5)$, $(10^6,1)$ for rental; with this choice of $\kappa$ the constants tend to 2.350 (bidding) and 1.130 (rental).
- **Corollary 6 (both rate conjectures).** For every $n\ge1$, $\tfrac13 n^{-2/3}\le4-\mathrm{OB}_n\le12.71\,n^{-2/3}$ and $\tfrac15 n^{-2/3}\le4-v_{n+1}\le12.71\,n^{-2/3}$; the upper bounds are Meng's Theorem 1.3 and its bidding version, with $12(\pi\log2/2)^{2/3}=12.7002\ldots$
- **Theorem 7 (asymptotic constants).** $C_-\le\liminf n^{2/3}\Delta_n\le\limsup n^{2/3}\Delta_n\le C_+$ with $C_-=(4\pi B_0\log2)^{2/3}$ and $C_+=(8\pi r_*\log2)^{2/3}$: $C_-\approx4.233$, $C_+\approx10.668$ for bidding; $C_-\approx2.035$, $C_+\approx6.720$ for rental. Whether either normalised gap converges is open.

## Technical account

**The level game.** Both problems reduce to one game on a list of price levels $d_1<\dots<d_n$: a strategy succeeds at target ratio $R$ if it can move from the bottom of the list to the top, where the cost of reaching a level (its *history*) must stay within budget at every step. The least history at each level satisfies an earliest-predecessor recurrence, which gives an $O(n)$ scan per target ratio. The level game, the recurrence and the transfer between bidding-type failures and ski-rental instances are Meng's; the paper restates them with short proofs so that it can be read alone.

**Why the gap is at least of order n^(−2/3).** Divide the least history at each level by the level and view it on a logarithmic price axis; this gives a piecewise exponential function $h$ that is 0 at the bottom. If the strategy fails at ratio $4-\varepsilon$, $h$ is infinite at the top. Fix a value $r$ and shift the axis by a fixed amount $\log q(r)$: every place where $h$ is below $r$ but the shifted $h$ is above $r$ is a *crossing*. Bookkeeping shows that crossings have total length at least $\log q(r)$. But each crossing lets the strategy jump forward cheaply, which forces it to land just above one specific price and within a sliver of $r$. For $r$ within about $\sqrt\varepsilon$ of the critical value these slivers have area of order $\varepsilon^2$ per price. Summing over a band of $r$ of width $\sqrt\varepsilon$ gives $\sqrt\varepsilon\lesssim n\varepsilon^2$, that is $\varepsilon\gtrsim n^{-2/3}$. Theorem 4 is the explicit form of this count; a weighted version gives the asymptotic constants $C_-$.

**Why it is at most of that order, with better constants.** The converse places prices so that every move of the strategy is just barely too expensive, spending half of the available slack on spacing and half on pushing the history upwards. The resulting spacing is uneven on the logarithmic scale, unlike Meng's equally spaced lists, and gives $C_+$.

**What is classical, what is Meng's, what is new.** Ratio 4 for doubling and the matching lower bound for unrestricted finite threshold sets are classical (Chrobak, Kenyon, Noga and Young 2008). That the multislope ski-rental worst case tends to exactly 4, the level game, the recurrence, the transfer, the upper bound 12.70·n^(−2/3), the exact small-n values and the two conjectures are Meng's (arXiv:2612.13287, December 2026). New here: the crossing count and the explicit lower bounds for every n, the asymptotic constants, the unevenly spaced hard lists and the certified tables.

## Evidence, assurance and limitations

**Certified numbers.** Every finite numerical statement is checked by a script in exact rational arithmetic or 120-bit interval arithmetic; floating point only proposes candidates.

| Check | Result |
|---|---|
| Recurrence against all-predecessor minimisation (exact) | 1,012 lists × 10 ratios = 10,120 cases, plus 3,000 random rational cases, per model; all agree |
| Theorem 4 bounds, 28 values of n from 1 to 10^9 (interval arithmetic) | e.g. n = 1000: bidding ≥ 0.0199547, rental ≥ 0.0100469; n = 10^9: 2.34618·10^(−6) and 1.12844·10^(−6) |
| Clean corollaries (interval arithmetic) | 1/3 (bidding) and 1/5 (rental) for all n ≥ 1, and the larger pairs of Corollary 5 |
| Hard lists (exact) | at ε = 1/256: bidding fails with ν = 134,053 prices (ν^(2/3)ε = 10.23), rental with ν = 62,788 (6.17) |
| Small n (exact failure checks) | Meng's exact rental values for up to 13 options, and Meng's reported bidding values for n ≤ 6, confirmed from below within 3·10^(−9) |
| Worked example | guarantee (3+√3)/2 ≈ 2.366025; realised worst ratio of the schedule on that menu ≈ 1.679743 |

The scripts certify numbers; they are not a proof of the theorems.

**Release replay.** At release the frozen package was replayed once from a fresh extraction, on one thread, in 106 seconds. All five stored results files and Figure 1 were reproduced byte for byte, all eight scripts refused to run with assertions disabled, and the rebuilt paper had text identical to the approved PDF. Three deliberately altered copies were rejected: a false clean constant 2/5 for bidding, a demanded margin below Meng's exact small-n values, and a changed digit in a stored result. GitHub CI on Linux reruns the same command.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five independent readings from different angles (scope, line-by-line proof checking, literature, practical use, adversarial), a verification re-reading of the revised text, two rounds of a separate adversarial proof audit, and independently written exact-arithmetic code. No reader or audit found a mathematical error in the main results. The objections led to fuller justification in several proofs (Lemma 3, Proposition 10, Lemma 11, Proposition 13(b)), the tail estimates being moved to an appendix, the explicit bound of Theorem 4 replacing a weaker all-n constant, upper constants rounded in the safe direction, and clearer credit to Meng. They are recorded with the responses in `REVIEW.md` in the package. No independent specialist has checked the proofs, no one outside the project has reproduced the computations, and the proofs are not formalised in a proof assistant. None of this is peer review.

**Limitations.**

- The optimal constants are open, and so is whether n^(2/3) times the gap converges.
- The bidding values for n ≥ 8 in the small-n table are search lower bounds, not exact values or estimates.
- The figure "within 0.0461 of 4 from 601 options on" is quoted from Meng's Theorem 6.13 table, not computed here.
- The small-n check confirms Meng's exact values from below only; the other direction rests on Meng's certificates, and Meng states the bidding values for n ≤ 6 without proof.
- Worst case and deterministic only. Randomised strategies (worst case e), options that appear over time, additive allowances, forecasts and average-case performance are outside scope.

## Relationship to earlier work

This release answers the two questions posed in Section 7 of T. Meng, *Multislope ski rental: the deterministic ratio tends to 4, and how fast* (arXiv:2612.13287v1, 8 December 2026), and builds on that preprint's definitions, reductions and upper bound, as the paper states in Section 1 and Table 1. Before Meng, the known lower bounds on the rental gap were of order 2^(−n+1) (Fujiwara, Shibusawa, Yamamoto and Yamamoto 2020), and exact values were known for three and four options (Fujiwara, Kitano and Fujito 2016). Meng's certified spectral tables remain stronger than the hard lists here for rental at up to 1,201 options. There are no earlier Evidence Press releases on this topic.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in online algorithms and competitive analysis | The n^(−2/3) rate, the crossing-count method and the explicit constants as a basis for sharper constants or related finite-menu questions | Constants are not optimal; the proofs are not peer reviewed |
| Engineers designing rent-or-buy, lease-or-buy or power-down policies | A recipe that computes a certified guarantee and purchase schedule for a concrete menu, and a sense of how close to 4 worst-case menus can push | Worst-case and deterministic only; typical menus do much better, and forecasts change the problem |
| Teachers of algorithms | A worked example connecting doubling, competitive ratio and a quantitative finite-menu result | The tail estimates in the appendix are technical |
| Researchers on doubling-based search and scheduling (search on a line, contract scheduling) | A quantitative finite-menu rate for the bidding core of doubling strategies | The theorems concern online bidding and multislope ski rental only |

## Why the problem matters

Ratio 4 is the standard worst-case price of not knowing the future in doubling-type decisions, from budget escalation to search and incremental clustering. Real menus are finite, so the useful question is how much better than 4 one can be with n options. The answer here is "only a little, and it shrinks slowly": the gap is of order n^(−2/3), with explicit constants for every n, so worst-case guarantees for large menus are close to 4, while the recipe lets a practitioner compute the much better guarantee that a specific menu allows.

## How to inspect or reproduce the recorded checks

From `code/` in the package, with [uv](https://docs.astral.sh/uv/) installed:

```sh
uv run --no-project --python 3.12 --with mpmath==1.3.0 python3 -I reproduce.py
```

This runs every check with one thread (about two minutes on a laptop) and reports whether each output is identical to the stored file in `results/`. Adding `--with matplotlib==3.10.0` and the flag `--figure` also redraws Figure 1. The scripts refuse to run under `python -O`, because their assertions carry the checks. File integrity: `shasum -a 256 -c SHA256SUMS`. A release replay from a fresh extraction and a GitHub Actions run on Linux are recorded in `REPLAY_RECEIPT.md`.

## The most valuable next projects

1. Determine the limiting constants, or prove that n^(2/3) times the gap converges; Meng's tables suggest a rental constant near 3.
2. Compute exact bidding values for n ≥ 8.
3. Give a direct matrix proof of the bound the result implies for the spectral radii of Meng's table matrices, ρ(C_p) ≤ 3 − (1/5)m^(−2/3).
4. Find the rate at which the randomised worst case approaches e with n options.

## What is in the evidence package

- `manuscript.pdf`, `manuscript.tex`, `figure1.pdf`: the paper (16 pages) and its figure.
- `code/`: eight Python scripts (standard library, mpmath 1.3.0 for interval arithmetic, Matplotlib 3.10.0 for the figure only), including `reproduce.py`, which runs the others and compares the outputs with `results/`.
- `results/`: the stored outputs cited in the paper.
- `REVIEW.md`: objections from internal checking and responses.
- `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `SHA256SUMS`: machine-readable map, prior-art and limitation records, replay record, environment, citation and checksums.
- Licences: text and data CC0-1.0; code MIT. Author: Anonymous.
