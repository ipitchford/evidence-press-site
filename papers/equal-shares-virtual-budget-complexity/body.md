## Summary

**The picture.** In participatory budgeting, residents vote on proposed local projects and a voting rule decides which ones the city funds from a fixed budget. The Method of Equal Shares, used for municipal budgets in Świecie and Wieliczka in Poland, Aarau and Winterthur in Switzerland and Assen in the Netherlands, gives every voter an equal share of the budget as virtual money. Projects are bought one at a time, paid for by their supporters as equally as their remaining money allows. The rule is proportional, but it often stops with money unspent: once the supporters of every remaining project are too poor to pay for it, the count ends.

Organisers therefore rerun the count with a larger *virtual* budget and keep the result only if the true cost of the funded projects still fits the real budget. The widely used Add-One completion raises each voter's credit by one currency unit at a time and stops when the outcome uses up the budget or the next outcome overspends. Spending is not monotone in the virtual budget: an outcome that overspends can be followed, at a larger virtual budget, by a feasible outcome that spends more. Choosing the virtual budget is therefore a global search.

**The question.** Kraiczy, Robinson and Elkind (2025) asked how hard it is to find the virtual budget that spends the most, both for the Method of Equal Shares (MES) and for its simplification Exact Equal Shares (EES), in which everyone who pays for a project pays the same amount.

**What this release shows.**

> **Same ballot, more virtual money: PLN 22,900 or PLN 252,900.** On the 2022 ballot of the Mileszki district of Łódź, counted counterfactually with Equal Shares under approval utilities, Add-One stops after spending PLN 22,900 of a PLN 422,000 budget. The best virtual budget spends PLN 252,900, but it needs about 48% more virtual money than the real budget.

- **Hard even to approximate.** When each supporter values a project at its cost (cost utilities) and costs are written in binary, no polynomial-time algorithm can guarantee any fixed fraction of the best feasible spending, for either rule, unless P = NP.
- **Spending the budget exactly is NP-complete** for both rules, already when every connected part of the election has at most seven voters. When some virtual budget succeeds, one with a short description does, and it can be checked quickly.
- **Exact algorithms where hardness stops.** For MES, all virtual budgets that produce a given sequence of purchases can be computed in polynomial time, so the deployed Add-One rule can be evaluated exactly and the best virtual budget found in time exponential only in the number of projects per connected part. For EES the problem is pseudo-polynomial when each project has few supporters, and polynomial when there are few distinct ballots.
- **Knife-edge optima come from ties.** Under MES the best virtual budget can be a single isolated number that every integer grid misses, but only at a price tie decided by the tie order. Under EES it never is.
- **Real ballots, counted counterfactually.** On Mileszki under cost utilities, Add-One does find PLN 252,900, but only because its step is fine enough to land in a window about PLN 925 wide; a step of 1% of the budget misses it and returns PLN 22,900. Across the 613 Pabulib approval elections with at most ten projects, global optimisation beats Add-One in 11 of 609 completed elections under approval utilities and in 82 of 605 under cost utilities, by a median of 21% of the budget.

**What this does not change.** The hardness results are worst-case statements about instances with huge binary-encoded costs and cost utilities; they say nothing directly about municipal ballots, which are small enough for exact methods when they have few projects. The cities concerned used other rules, so the ballot results are counterfactual, and they measure spending, not welfare.

## Summary for specialists

There are $n$ voters, $p$ projects with costs $c_j$, a real budget $B$ and a tie order on projects that is part of the instance. Every voter receives credit $e \ge B/n$; the total virtual budget is $v = ne$. Let $F(e)$ be the cost of the projects funded at credit $e$. The target is

$$\mathrm{OPT} = \max\{F(e) : F(e) \le B\}.$$

- **Theorem 3.1.** For every fixed rational $0<\alpha<1$ and either rule, a polynomial-time algorithm that always returns a feasible spending of at least $\alpha\,\mathrm{OPT}$ would give P = NP. This holds with integer costs, cost utilities, an instance-supplied tie order and at most $R_\alpha = (1/\alpha)^{O(1)}$ supporters per project.
- **Theorem 4.1 and Lemma 5.1.** Deciding whether some admissible credit gives $F(e)=B$ is NP-complete for MES and for EES with cost utilities, with components of at most seven voters and at most three (MES) or four (EES) supporters per project, also when the credit must be an integer. Membership in NP uses a certificate of polynomial bit length, which answers the question about short certificates for MES.
- **Theorem 6.1, Corollary 6.3, Proposition 6.4.** For MES with arbitrary rational additive utilities, the set of credits realising a prescribed purchase sequence is a union of polynomially many intervals and points, computable in polynomial time. Hence the right end of the credit interval on which the current MES purchase sequence persists is polynomial-time computable, a sequence-level counterpart of KRE's Add-Opt step. The optimum takes $O(d!\,\mathrm{poly}(\ell))$ time, with $d$ the largest number of projects in a component and $\ell$ the input length. Arithmetic depends on ballot types, not voters.
- **Theorems 6.5 and 6.6.** For EES with project-uniform utilities, integer costs and at most $R$ supporters per project, the purchase sequence is constant between consecutive points of the grid $\Lambda^{-1}\mathbb Z$ with $\Lambda=\mathrm{lcm}(1,\dots,R)$, so the problem is pseudo-polynomial for bounded $R$ and EES hardness with bounded support is necessarily weak. With approval utilities and $T$ ballot types there are at most $(m+2)^T$ cells and the optimum is polynomial for fixed $T$ (full proof in the supplement).
- **Propositions 7.1 and 7.2.** Under MES every cell that contains its right end, and so every isolated optimal credit, ends at a price tie decided by the tie order; under EES every cell is half-open. For each $t \ge 5$ a three-project approval election with $2t+1$ voters has a unique full-spending total virtual budget, $4t-1/t$, so a universal grid must have exponentially fine spacing.
- **Theorem 8.1 and Proposition 8.2.** With two supporters per project, no polynomial-time $\alpha$-approximation exists for any fixed $\alpha$ above $19/20$; with voter-specific utilities, exact exhaustion is NP-complete with two voters.

## Technical account

**Reading the credit one bit at a time.** The hardness proofs make the common credit $e = H + y$ encode a truth assignment in the binary digits of $y$. Projects of cost proportional to $2^j$, approved by a reader and her partners, are bought in decreasing order. Greedy subtraction leaves each reader holding a remainder of $y$, and a later gate project is affordable exactly when a chosen bit is set. Under cost utilities the cheapest possible price is reached only when every supporter pays an equal share, so both rules make all these "full-support" purchases first, in the tie order, before any purchase with unequal payments. That shared first phase is what lets one construction serve MES and EES.

**From satisfiability to spending.** For the approximation result, ordered tuples of clauses of a satisfiable formula turn Håstad's gap for three-literal satisfiability into an arbitrarily large gap: a large project is funded only when the decoded assignment matches a whole pattern, and a blocker prevents later unequal MES payments from buying it anyway. For exact exhaustion, a second set of purchases cancels the cost of decoding, so the spending equals the budget exactly when a Subset Sum instance has a solution.

**Tracing MES backwards.** Along a fixed purchase sequence, every balance and every price is a piecewise affine, nondecreasing function of the credit. Theorem 6.1 follows these pieces through the sequence, checks at each step that every rival project is unaffordable or no cheaper, and intersects the resulting one-dimensional conditions. This inverse trace gives exact Add-One evaluation by jumping from one sequence change to the next, and an exact optimiser that enumerates the purchase orders within each connected part and sweeps their endpoints together.

**Why the tie order matters.** In the five-voter example of the paper (ballots $ACD$, $AD$, $AD$, $CD$, $A$; costs 4, 4 and 7; budget 8), the budget is spent exactly only at total virtual budget $v = 25/2$, where $C$ and $D$ tie and the tie order picks $C$. Reverse the tie order and no virtual budget spends the whole budget. Proposition 7.1 shows that every isolated optimum arises this way.

**Mileszki, exactly.** The 2022 Mileszki ballot had 619 voters, four projects and a budget of PLN 422,000; the city funded projects with a different rule, so this replay is counterfactual. Under approval utilities, spending as a function of the total virtual budget runs through four ranges: the two small sports projects (PLN 22,900), then those plus the asphalt road (overspending), then those plus the gravel road (PLN 252,900), then all four (overspending). Add-One, which raises the total virtual budget by PLN 619 per step, overspends first at step $k = 191$ and returns PLN 22,900, 5.43% of the budget. The global optimum, PLN 252,900 (59.93%), is first reached on the same grid at $k = 331$.

Under cost utilities the order changes and the optimum is again PLN 252,900, but now Add-One reaches it: the grid outcome is exhaustive at $k = 164$, and a search continued past that point overspends first at $k = 166$. The gravel window is only about PLN 925 of total virtual budget wide, about PLN 1.49 per voter. A completion with steps of 1% of the budget moves from PLN 523,280 to PLN 527,500, jumps over the window and returns PLN 22,900. With ascending project identifiers instead of the source-file order as the tie order, only one boundary point changes.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the paper; the few-ballot-types theorem for EES has its full proof in a supplement. As a safeguard, an exact rational implementation of both rules, written directly from the definitions, replays small instances of every construction, the isolated-optimum examples over all real credits with both tie orders, the tie and grid statements on random elections, and the Mileszki ballot. A second, independent implementation of the global MES sweep and of the inverse trace checks the same examples. Five scripts rebuild the reduction instances and their output is compared byte for byte with stored certificates. One script, `verify.py`, runs everything and downloads the pinned Mileszki ballot, checking its SHA-256 digest.

**Assurance.** Internal AI-assisted review only: two parallel Claude review panels, one revision round, a Codex audit of the new and rewritten proofs (four defects found, all fixed) and a Claude re-review that found no correctness issue. Every computational check was replayed from a clean copy. This is not human peer review and not independent reproduction. The release is an unrefereed candidate. The research, computation and drafting were carried out with AI assistance.

**Limitations.**

- Hardness needs cost utilities (voter-specific utilities in one result), binary-encoded costs with exponentially large values, and a tie order chosen with the instance. A municipal ballot with costs below $10^8$ has costs of about 27 bits.
- Hardness with unit approval utilities is open for both rules, and strong (unary-cost) hardness is open for MES. The paper explains why the natural constructions fail under approval utilities.
- The constants in Theorem 3.1 are enormous, and Theorem 8.1 excludes only ratios above $19/20$.
- The Mileszki replay and the library study are counterfactual: the cities used other rules. They measure spending, not welfare, and an organiser may reasonably prefer a smaller increase of the virtual budget to a larger spend.
- The library study covers only elections with at most ten projects; four approval and eight cost-utility sweeps hit the 240-second limit and are recorded as timeouts.
- Kraiczy, Robinson and Elkind's Figure 1 already shows the Mileszki reversal; this release certifies its exact optimum and its dependence on the utility convention and step.

## Relationship to earlier work

The question comes from Kraiczy, Robinson and Elkind, *Streamlining Equal Shares* (arXiv:2502.11797v1, 2025). They named and studied Exact Equal Shares, gave Add-Opt, an efficient algorithm that finds the smallest increase of the virtual budget that changes the EES outcome, showed that under cost utilities EES can produce exponentially many outcomes as the budget varies (their Theorem 5.8), observed that the best virtual budget can be fractional, and reported the Mileszki reversal in their Figure 1. For MES they noted that it was unclear whether a successful virtual budget has a short certificate and that the MES counterpart of Add-Opt was unknown, and their open problems asked for the complexity of directly finding the virtual budget that spends the most. This release answers that question for cost utilities and binary-encoded costs, settles the certificate question, and gives a sequence-level counterpart of Add-Opt for MES. Their binary encoding of budgets in Theorem 5.8 is a direct antecedent of the reductions here.

MES is due to Peters, Pierczyński and Skowron (2021), developed from Rule X of Peters and Skowron (2020). Other responses to underspending change the rule rather than the virtual budget, such as MES with bounded overspending and the adaptive method of Kraiczy and Elkind; they are not compared here.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Participatory-budgeting organisers | See how much a global search over virtual budgets would add on a given ballot | Counterfactual spending, not welfare |
| Maintainers of Equal Shares software | Evaluate Add-One exactly; compute the next sequence change for MES | Exact sweeps grow fast with the number of projects |
| Computational social choice researchers | Use the reductions, the inverse trace and the open problems | Hardness needs cost utilities and binary costs |

## Why the problem matters

Equal Shares is used in real municipal budgets, and its completion step decides which extra projects get funded when the first count leaves money unspent. The step is chosen by a simple rule, Add-One, because the best choice was not known to be computable. This release shows that no efficient method can promise good spending in the worst case, but that exact methods are practical for small ballots, and that on real ballots the gap between Add-One and the best virtual budget is usually zero under approval utilities and often large under cost utilities.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with Python 3.10 or later and the standard library only:

```sh
python3 -B -O verify.py
```

The script runs every check, at most four at a time, each single-threaded, and prints PASS or FAIL. It downloads the pinned Mileszki ballot from the Pabulib repository and checks its SHA-256 digest; `--data PATH` uses a local copy instead, and `--library PABULIB` recomputes the library study from a Pabulib checkout (hours). The release replay ran every check from a fresh copy under CPython 3.14.7 with `-I -B -O`, and two negative controls (a changed certificate with a changed study count, and a ballot file with a wrong digest) were rejected. GitHub CI reruns the full suite on Linux.

## The most valuable next projects

- Settle the complexity of exact exhaustion and approximation under unit approval utilities, for either rule.
- Prove strong NP-hardness for MES, or find a pseudo-polynomial algorithm.
- Prove a polynomial bound in both projects and ballot types for EES with approval utilities.
- Find the sharp threshold for two supporters per project, and tie-robust reductions.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (21 pages), with `spending-paths.pdf`, the Mileszki figure.
- `supplement/`: the full proof of the few-ballot-types theorem for EES.
- `code/independent/`: an exact rational engine written from the rule definitions, a ballot-type engine, the checks and the library study.
- `code/trace/`: an independent implementation of the global MES sweep, the inverse trace, the component optimiser and the Mileszki conversion.
- `code/reductions/` and `certificates/`: scripts that build small reduction instances, and their stored outputs.
- `examples/`: the small elections with certified cell partitions, and the Mileszki cell certificates. The ballot file itself is not included.
- `data/`: per-election results of the library study and its summary.
- `provenance/`: how the question was selected and how the paper was assembled from two investigations.
- `verify.py`, `README.md`, `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `CITATION.cff`, licences and `SHA256SUMS`.
