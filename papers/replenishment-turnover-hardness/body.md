## Summary

Cash machines, vending machines and remote sensors have to be refilled or serviced before they run out. Suppose each location runs dry after a known number of days, its *turnover time*. Every day a vehicle may leave the depot and visit some of the locations. Each location must be visited at least once in every window of that many consecutive days, and the planner wants the lowest long-run average cost of the daily routes.

Bosman, van Ee, Jiao, Marchetti-Spaccamela, Ravi and Stougie named this the replenishment problem with fixed turnover times in 2022. When the locations sit on a tree of roads, they gave a method that is never worse than twice the best cost, and on a single road they gave an exact method that is fast when the numbers involved are small. They left open how hard the exact problem is. They expected the single road to be hard, conjectured that trees are hard, and noted that it was unclear whether the question even lies in NP or in co-NP, the classes of problems whose answers have short checkable certificates.

This paper answers the hardness parts of those questions.

- **On a single road**, with the depot at one end, finding the cheapest schedule is NP-hard. Combined with the exact method of Bosman et al., the problem is hard only because its numbers can be large; it is not hard when they are written out in full (it is not strongly NP-hard unless P = NP).
- **On a tree of depth two**, one road out of the depot that then branches into a star, merely computing the cheapest possible average cost is #P-hard, as hard as counting the independent sets of a graph. This holds even when every turnover time is a small number.
- **Consequently, on trees**, the yes-or-no version ("is there a schedule costing at most this much?") is in neither NP nor co-NP unless the polynomial hierarchy collapses, which complexity theorists regard as very unlikely.

For general road networks the third point was already implied by the 2026 proof that Pinwheel Scheduling is PSPACE-complete, through a reduction of Bosman et al. That route needs a cycle in the network and says nothing about trees or roads, where the routing is easy and only the timing remains.

The main limits: whether the single-road problem lies in NP is still open, and the hard trees use very expensive leaves (costs growing like $2^m$ for $m$ leaves).

## Summary for specialists

Instance: a tree with root $s$, positive edge costs, and a turnover time $\tau_v\in\mathbb N$ for every other vertex. A schedule chooses a closed walk from $s$ each day; it is feasible if every window of $\tau_v$ consecutive days contains a visit to $v$. Schedules are eventually periodic and the objective is the average daily cost (min–avg rftt).

- **Theorem 1.** Min–avg rftt is NP-hard on a path with the root at one end, by a polynomial reduction from unbounded subset sum (whose NP-completeness, due to Lueker, is reproved as Lemma 1 from subset sum). For the constructed instance the optimal average cost is exactly $(c_\top+\mu-b)/L$, where $b$ is the largest representable value at most the target. With the pseudopolynomial algorithm of Bosman et al. the line problem is weakly NP-hard and not strongly NP-hard unless P = NP.
- **Theorem 2.** Computing the optimal average cost is #P-hard under polynomial-time Turing reductions, even on trunk stars (a trunk edge from the root to a hub, then leaves) with turnover times written in unary. The reduction is from counting independent sets.
- **Corollary 1.** If the decision version on trees, even on such trunk stars with unary turnover times, were in NP or in co-NP, the polynomial hierarchy would collapse to its second level.

The optima are over all eventually periodic schedules, as in Bosman et al.'s definition of the problem. Theorem 2 also holds for their narrower class of fixed-interval periodic solutions; the paper makes no claim about that class for Theorem 1.

## Technical account

**The road.** Number the stops outwards. A tour that reaches stop $i$ passes every nearer stop, so a schedule is a nested family of day sets $D_0\supseteq D_1\supseteq\cdots$ in which consecutive days of $D_i$ are at most $\tau_i$ apart, and the cost is a weighted sum of their densities. The reduction builds five kinds of stop with costs that dominate one another in turn. The outermost stop is so expensive that the schedule splits into independent windows of one fixed length. The innermost stop cuts each window into a forced number of *blocks*, whose total shortfall from full length, the *slack*, is exactly the subset-sum target $S$. A *region* stop groups the blocks into a forced number of regions. Between them sit one *level* stop per item $a_j$, whose turnover time lets one gap stretch over one extra block only if those blocks carry slack at least $a_j$. A region whose slack is at least $a_k$ but below $a_{k+1}$ saves exactly $a_k$, and no region can save more than once at any level. The largest total saving is therefore the largest representable number up to $S$, and the threshold is met exactly when $S$ itself is representable. An explicit nested schedule attains the bound.

**The tree.** On a trunk star, make each leaf so expensive (cost at least $K\,2^m\tau$ with trunk cost $K$) that it must be visited exactly every $\tau$ days. Lemma 2 proves this: every early visit costs more than any saving on the trunk it could buy, because between early visits the leaves run on fixed residue classes, and by inclusion–exclusion and Rogers' theorem (equal residues cover least) the trunk is then used on at least the density of the union of the multiples of the $\tau$'s, up to an error below $2^m$ per segment. The optimum is then an explicit cost plus $K$ times the density of integers divisible by some $\tau_e$. With $\tau_{uv}=p_up_v$ for distinct primes $p_v$, one per vertex of a graph, the uncovered residues are counted by the independent sets: their number is a sum over independent sets $I$ of $\prod_{v\notin I}(p_v-1)$. Choosing the primes in residue classes modulo auxiliary primes $\ell$ and interpolating, as in Schroeder's work on covered densities, recovers the independence polynomial modulo each $\ell$, and the Chinese remainder theorem gives the count. An elementary lemma (Lemma 3) supplies enough primes of polynomial size.

**What is classical and what is new.** Subset sum, the #P-completeness of counting independent sets, Rogers' theorem, Toda's theorem and the populated-class interpolation of Schroeder are earlier work. The reduction on the road and the exact-period lemma that turns a cheapest tree schedule into a covered density are new in this paper.

## Evidence, assurance and limitations

The theorems rest on written proofs in the paper. Exact computer checks cover every finite ingredient on small instances: the subset-sum reduction by brute force, the value formula of Theorem 1 against an exhaustive minimum-mean-cycle search over all clock states, the explicit schedule of the upper bound, Lemma 2 on small trunk stars, the prime-supply inequalities, and the recovery step of Theorem 2 on random graphs. Five negative controls require the same tests to reject deliberately wrong variants. All arithmetic is exact and uses only the Python standard library.

Assurance is internal and AI-assisted. Two separate AI readings of a draft, one of the proofs and programs and one of earlier work, found no false step; their corrections were made, among them the observation that the general-graph NP/co-NP question already follows from the PSPACE-completeness of Pinwheel Scheduling. A further fresh AI check of the frozen package rechecked the three headline claims with its own programs and proof notes. None of this is peer review or independent reproduction, and nothing has been formally verified.

Limits, as stated in the paper:

- Whether the line problem's decision version lies in NP is not decided.
- The hard trees have depth two and leaf costs that grow like $2^m$; trees with small costs may be easier.
- Nothing is said about the min–max objective or about approximation factors on trees.
- The checks cover small instances only; the theorems rest on the proofs.

## Relationship to earlier work

The questions come from Bosman et al. (Algorithmica, 2022), Sections 1, 3.2 and 5. They proved min–max rftt NP-hard on stars and showed min–avg rftt on series–parallel graphs at least as hard as Pinwheel Scheduling. Since Pinwheel Scheduling is now known to be NP-hard (Kleinberg and Mishra, 2026) and PSPACE-complete with binary deadlines (Fotakis et al., 2026), that reduction makes the general-graph problem PSPACE-hard, which answers the NP/co-NP question for general graphs. It cannot reach trees or lines. A 2025 master's thesis by Hermansen improves the line algorithm and studies cycles without new hardness results. Baller, van Ee, Hoogeboom and Stougie (2020) prove hardness for related inventory-routing problems on lines, stars and trees, where the difficulty comes from a limited daily workload that rftt does not have.

The counting step of Theorem 2 adapts the method of Schroeder's 2026 work on Erdős problem 278, which proves #P-hardness of the maximum density covered by chosen residue classes. Here the residues are forced to zero by Rogers' theorem, and the scheduling argument is what makes the optimal cost equal a covered density.

This release follows the Evidence Press release [Integer calendars for fixed-turnover replenishment](https://evidencepress.org/releases/integer-calendar-replenishment/) (October 2026), which claims a delivery calendar on trees costing at most 1/ln 2 ≈ 1.44 times the optimum, improving the factor 2 of Bosman et al., and listed the complexity on trees as open. The archived paper overlooks this improvement in two sentences; see the correction note on this page.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in scheduling and inventory routing | Settles the expected hardness of the average-cost problem on lines and trees, so effort can go to approximation | Membership of the line problem in NP is still open |
| Complexity theorists | A natural periodic-scheduling problem on trees whose optimum value is #P-hard with small numbers | The hard trees need exponentially large edge costs |
| Algorithm designers | A reason to stop looking for exact polynomial algorithms, even on a road | Hardness concerns the worst case; typical instances may be easy |
| Practitioners planning periodic deliveries | An explanation of why exact optimisation tools may struggle even on simple networks | The results say nothing about practical instance sizes |

## Why the problem matters

Recurring service with deadlines, refilling, inspection or maintenance before something runs out, is common, and the model of Bosman et al. is its simplest clean form. Knowing that even a single road makes the exact problem NP-hard, and that on a tree even the optimal cost is #P-hard to compute, tells researchers that approximation algorithms, such as the factor-2 method of Bosman et al. and the 1/ln 2 ≈ 1.44 guarantee of the October 2026 Evidence Press release, are the right goal, and that one should not expect even to certify a proposed optimum efficiently on trees.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25656532](https://doi.org/10.5281/zenodo.25656532)) or the GitHub release, download these files into one folder:

- `replenishment-turnover-hardness-1.0.0.zip`: the paper with its source, the checks with their recorded output, and the records
- `replenishment-turnover-hardness-1.0.0.pdf`: the paper alone
- `SHA256SUMS`: the digests of the two files above

Then, with Python 3.12 or later and nothing else installed:

```sh
shasum -a 256 -c SHA256SUMS
unzip -q replenishment-turnover-hardness-1.0.0.zip
cd replenishment-turnover-hardness-1.0.0
shasum -a 256 -c MANIFEST.sha256
cd code
python3 -I -O run_all.py
```

Both digest checks must report `OK` for every file. The run takes about half a minute and ends with `ALL PASSED`. It runs the five checks and the five negative controls; printed timings vary between machines, the verdicts do not. The automatic check on GitHub repeats the digests and the full run on Linux at every push.

## The most valuable next projects

- Decide whether the line problem's decision version lies in NP, for instance by finding short certificates for optimal line schedules.
- Decide whether the tree problem stays hard when edge costs are polynomially bounded.
- Find the best approximation factor on trees: Bosman et al. gave 2, the October 2026 Evidence Press release claims 1/ln 2 ≈ 1.44, and a lower bound on the achievable factor would complete the picture.
- Settle the complexity of the min–max objective on trees beyond NP-hardness, including whether it is APX-hard.

## What is in the evidence package

One ZIP file, `replenishment-turnover-hardness-1.0.0.zip`, contains:

- `paper/rftt-hardness.pdf`, `paper/rftt-hardness.tex`: the 8-page paper and its source.
- `code/`: the five exact checks, the negative controls and `run_all.py`; `results/`: their recorded output.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, the claims and what is not claimed, how the files were made, the comparison with earlier work, the environment and the run, and a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/replay.yml`, `MANIFEST.sha256`, `LICENSE`, `requirements.txt`: release records, the research CI and the licence. Everything, the programs included, is CC0-1.0.
