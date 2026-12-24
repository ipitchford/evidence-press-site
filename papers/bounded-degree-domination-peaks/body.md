## Summary

A *dominating set* in a network is a set of nodes such that every node is either in the set or linked to a node in
it: think of guards placed so that every site is watched, or transmitters placed so that every location is covered.
Count the dominating sets of each size $k$ and you get a sequence $d_0, d_1, \dots, d_n$. In 2009 Alikhani and Peng
conjectured that this sequence always rises to a single peak and then falls. It was proved for paths, cycles, many
dense graphs and several other families.

The earlier Evidence Press release
[Domination polynomials with many peaks](/releases/domination-polynomial-unimodality-counterexamples/) showed that the
conjecture is false, and that the sequence can even have many separate peaks. In all its many-peak examples, though,
some nodes have more and more links as the network grows. That leaves a natural question: **if every node has at most
a fixed number of links ("bounded degree"), how many peaks with deep dips between them can the sequence have, and how
large must the network be?**

> **Peaks need room: s peaks with dips by a factor K need about s² log K nodes at bounded degree, and one fixed degree
> attains this.**

- **Peaks need room.** Whatever the fixed degree bound $\Delta$, $s$ peaks separated by dips by a factor $K$ need at
  least $s^2 \log K / (8000\,\Delta^{16})$ nodes. The same argument works for many covering problems (hitting sets of
  hypergraphs) and for independent sets, the packing counterpart of dominating sets.
- **The bound is the right order at one fixed degree.** For one very large degree bound
  $\Delta_* \approx 6.6 \times 10^{22}$, networks with about $s^2 \log K$ nodes have $s$ peaks of depth $K$. So about
  the square root of the network size in peaks is possible, improving the earlier square root divided by a logarithm,
  and without growing degrees.
- **Two competing families at bounded degree.** The same networks have their most common dominating-set size far (a
  fixed fraction of $n$) from the average size, defeat every sampler that changes the size by one node at a time, and
  have complex roots of the domination polynomial approaching 1.
- **Not at degree four or less.** If every node has at most four links, neither the size gap nor the roots near 1 can
  happen (this uses a theorem of Omar).
- **A smaller explicit counterexample.** Two graphs on 70,949 nodes, one split and one bipartite with maximum degree
  106, have $d_{36456} > d_{36577} < d_{36700}$, checked with exact integer arithmetic. The earlier release's explicit example had
  317,440 nodes. In units of one billionth of the total number of dominating sets, the counts of sizes 36,456 and
  36,700 are certified to be at least 1,606,136 and 1,612,364, and the count of size 36,577 at most 1,580,012.

**The idea.** Pick a random sparse set of nodes, no two within distance two of each other, and fix what a dominating
set does everywhere else. The ways to finish it are then a set of forced nodes plus any subset of the remaining free
ones, so their sizes follow a binomial pattern, and binomial patterns cannot drop sharply. Every count is an average of
such patterns, which forces peaks to be about $\sqrt{n \log K}$ apart. In the other direction, two seven-node trees have
exactly the same numbers of dominating configurations (17 with the root left out, 36 with it chosen) but different
average sizes. Placing one tree type on each side of a sparse expander network creates two equally large families of
dominating sets with different typical sizes, and gluing such blocks produces many evenly matched humps.

## Summary for specialists

Write $d_k(G)$ for the number of dominating sets of size $k$ and $N_\Delta(s,K)$ for the least order of a graph of
maximum degree at most $\Delta$ whose sequence has $s$ peaks of depth $K$ (indices
$u_1 < v_1 < \dots < v_{s-1} < u_s$ with $K\,d_{v_i} \le \min(d_{u_i}, d_{u_{i+1}})$).

- **Theorem 1.2(a), Theorem 2.1, Corollaries 2.4–2.5.** $N_\Delta(s,K) \ge s^2 \log K / (8000\,\Delta^{16})$ for all
  $\Delta \ge 2$, $s \ge 2$, $K \ge 2$. More generally, hitting sets of a hypergraph of co-occurrence degree at most
  $\Delta$ need order at least $s^2 \log K / (8000\,\Delta^{8})$; this covers independent sets of graphs of maximum
  degree $\Delta$.
- **Theorem 1.2(b), Theorem 4.2.** At $\Delta_* = 256(2\lceil 128 \cdot 10^{18}\rceil + 3) + 4 \approx 6.6 \times 10^{22}$,
  connected bipartite graphs of degeneracy two have $s$ peaks of depth $K$ on at most $C s^2 \log K$ vertices. So
  $N_\Delta(s,K) = \Theta(s^2 \log K)$ for $\Delta \ge \Delta_*$, and $\Theta(\sqrt n)$ peaks of fixed depth occur at
  bounded degree.
- **Theorem 1.3 (Theorems 3.1, 4.4, Proposition 3.2).** Bounded-degree graphs (maximum degree at most $\Delta_* - 2$) in
  which every global mode is at distance at least $cn$ from the average size, $\operatorname{Var} X = \Theta(n^2)$,
  every size-local Markov chain on dominating sets mixes in time $e^{\Omega(n)}$, and $D_G$ has roots at distance
  $\Theta(1/n)$ from 1.
- **Theorem 5.1.** For $\Delta \le 4$ there is a zero-free disc around 1, $\operatorname{Var} X \le C_\Delta n$, and
  every global mode lies within $\sqrt{C_\Delta\, n \log(2n+2)}$ of the average. So the least degree permitting a linear
  mode–average gap lies between 5 and $\Delta_* - 2$.
- **Theorem 6.2.** An exactly balanced cycle construction (growing degree) has an explicit local limit law for
  individual coefficients, a mixture of normal densities with binomial weights.
- **Theorem 1.5.** The 70,949-vertex split and bipartite witnesses, certified by integer arithmetic.

## Technical account

**Lower bound.** Choose a random set $U$ of vertices at pairwise distance at least three. Conditional on a dominating
set's trace outside $U$, each closed neighbourhood meets $U$ in at most one vertex, so the completions are a forced set
plus an arbitrary subset of the remaining free vertices of $U$, and their size generating function is a shifted
binomial row $x^a(1+x)^f$. At bounded degree $f$ is linear in the number of omitted vertices except on an exponentially
small part of the dominating sets. Each coefficient sequence is therefore an average of binomial rows of linear
length, and such an average cannot fall by a factor $K$ on both sides of a peak within distance much less than
$\sqrt{n \log K}$. Summing the spacing over $s$ peaks gives the bound. The argument only uses that each hyperedge is met
by few others, so it applies to hitting sets and to independent sets.

**Construction.** Two seven-vertex rooted trees $T_L$ and $T_R$ have the same counts of dominating configurations with
the root omitted (17) and selected (36), with size sums 72 and 168 for $T_L$ and 69 and 164 for $T_R$. Placing copies
of one type on each side of a bounded-degree bipartite expander and linking roots through degree-two vertices gives a
block with two phases of exactly equal weight whose mean sizes differ by a fixed fraction of $n$. A cluster expansion,
following the polymer method of Jenssen, Perkins and Potukuchi, controls the fluctuations inside each phase uniformly
in a complex disc. Gluing $O(s)$ blocks of order $O(s \log K)$ yields a binomial mixture of $O(s)$ separated humps. The
two phases also give the size gap, a bottleneck for every size-local chain (as Galvin and Tetali found for the
hard-core model), and roots near 1. The linear gap and slow mixing adapt Section 6 of the earlier release, which used a
clique or a high-degree vertex.

**Degree at most four.** Omar's Theorem 6 gives a zero-free region for the domination polynomial when
$T_\Delta = (\Delta-1)^{\Delta+1}/\Delta^\Delta < 1$, which holds exactly for $\Delta \le 4$ ($T_2 = 1/4$,
$T_3 = 16/27$, $T_4 = 243/256$, $T_5 = 4096/3125$). A zero-free disc around 1 bounds the cumulants, hence
$\operatorname{Var} X \le C n$ and the mode–average distance.

**The 70,949-vertex certificate.** The witnesses have 36 blocks, A-groups of 52 and 53 cores (1,901 in all), B-groups
of 17 (612 in all) and 64,634 degree-two clause vertices. A transfer-matrix bound on the total, with 80-bit upward
rounding, and an exact recurrence for the pure-phase coefficients certify the valley; a second script rechecks it with
96-bit outward rounding and a different recurrence, and a third computes the exact total (a 69,050-bit integer) and
checks the transfer identity and the residual bounds by brute force on small instances. With the exact total the three
values are 1,606,136.39, 1,580,011.54 and 1,612,364.06 parts per billion. The middle bound is about 98.4% of the
smaller side bound, so the valley is real but shallow.

## Evidence, assurance and limitations

- **Proofs.** All asymptotic results rest on written proofs (Sections 2–6).
- **Computation.** Eight certificate scripts use only integers, fractions and outward-rounded dyadic integers. Each
  stops with exit status 1 if a check fails, also under `python -O`. They check the 70,949-vertex valley three ways,
  the rooted-tree table, the fibre structure of the lower-bound argument on all 1,099 labelled graphs with at most five
  vertices, the counting identities on small graphs, and the explicit constants. Negative controls (a false valley
  index, a false degree-five threshold) make them fail.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles, one revision round with
  extensions, a re-review and a line-by-line proof audit of the new proofs, and clean replays. No Astra/Codex review
  took place. This is not external peer review, independent reproduction or formal verification.
- **Limits.** The matching construction needs the astronomically large degree $\Delta_*$ and astronomically large
  networks (one step alone needs a parameter of order $10^{28}$); it shows what is possible at a fixed degree, not an
  example anyone can build. The constants are not optimised. Whether networks with at most three or four links per node
  can have any dip is open; trees are open; no matching construction for independent sets is known. The degree-four
  result rests on Omar's Theorem 6, a preprint. The 70,949-node valley is shallow and is not claimed to be the smallest
  counterexample. Unrefereed candidate.

## Relationship to earlier work

**Smaller examples (note added 23 December 2026).** Using the same ring construction with unequal block sizes, GitHub user wanli1145 found a 68,172-vertex example, smaller than the 70,949-vertex pair given here, and two bipartite examples with maximum degrees 99 and 97 (80,131 and 98,826 vertices), below the 106 given here. Evidence Press confirmed all three with a separate exact calculation. No example is claimed to be the smallest possible. [The examples and their certificate](https://github.com/ipitchford/bounded-degree-domination-peaks/issues/1).

**Earlier public claim (note added 24 December 2026).** A Lean formalisation by Logan R. Chalmers of a preprint on deep peaks of domination polynomials was public on Zenodo on 2 October 2026, two months before this release. The search made for this release missed it. Its theorems state that s peaks of depth K need at least (s−1)² log K/24 non-isolated vertices in every graph, whatever the degrees, and that connected bipartite graphs of maximum degree at most 10,886 attain this order. It is not assessed here. Its listed theorems do not address hitting sets and independent sets, the linear mode–average gap or the degree-four result. [Lean formalisation of "The Alikhani–Peng conjecture is false: arbitrarily many deep peaks and sharp bounds for domination polynomials"](https://zenodo.org/records/23092986).

This is a follow-up to the Evidence Press release
[Domination polynomials with many peaks](https://doi.org/10.5281/zenodo.24511988), which disproved the Alikhani–Peng
conjecture with 317,440-vertex graphs, gave $c\sqrt n/\log n$ peaks with degree $O(\log n)$, and built a linear
mode–average gap and slow Glauber mixing with a clique or a high-degree vertex. Relative to that release, the lower bound is added, the peak
count loses its logarithm and its growing degree, the gap and slow mixing hold at bounded degree, and the explicit
counterexample is about 4.5 times smaller. Positive results are due to Beaton and Brown, Galvin and Zhang, and Omar;
Beaton and Schoonhoven and Du, Heilman and Panova studied log-concavity for trees. Phase coexistence for independent
sets goes back to Bhattacharyya and Kahn.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on graph polynomials and counting | A quick limit on how many deep peaks any bounded-degree covering problem, including independent sets, can show | Constants are not optimised |
| Researchers on phase transitions and sampling | Bounded-degree examples of two-phase coexistence, slow size-local sampling and roots near 1 | The examples need an astronomically large degree |
| Software and conjecture testing | An exactly certified 70,949-vertex counterexample for testing domination-polynomial software | The valley is shallow (about 1.6%) |

## Why the problem matters

Whether a counting sequence has one peak is a basic question about the shape of a combinatorial distribution, and
many such sequences are conjectured to be unimodal. Knowing how much room peaks need, and that bounded degree does not
prevent many of them, separates what local structure can and cannot do. The same two-family mechanism explains slow
sampling and roots near 1, so the shape question is tied to algorithms and to the analytic behaviour of the
polynomial.

## How to inspect or reproduce the recorded checks

With Python 3.12 or later and no extra packages, from the archive root: `python3 -I -B -O code/verify_witness.py`
(about a second) and the other quick scripts; `python3 -I -B -O code/check_exact.py` takes about six minutes. Compare
each output with `results/<script>-output.txt` using `tools/compare_outputs.py`, which excludes interpreter,
environment and timing fields and allows a relative 1e-9 only on the float summaries of `check_exact.py`; everything
else must match exactly. GitHub CI on Linux reruns the seven quick scripts, the comparison and the negative controls
on every push.

## The most valuable next projects

1. **The degree threshold.** Find the least $\Delta$ at which $s^2 \log K$ nodes suffice for $s$ deep peaks, or at which
   a linear mode–average gap appears; it lies between 5 and about $6.6 \times 10^{22}$. Explicit expanders and sharper
   cluster estimates should lower the upper end greatly.
2. **Small degree.** Is the domination sequence unimodal for every graph of maximum degree three or four?
3. **Independent sets.** Build bounded-degree graphs whose independent-set sequences have many deep peaks.
4. **Trees.** Decide unimodality for trees.

## What is in the evidence package

The paper (LaTeX source, figure and PDF, 18 pages); nine Python scripts in `code/` (eight certificates, standard
library only, and `phase_figure.py`, which needs numpy and matplotlib); the recorded outputs in `results/`;
`tools/compare_outputs.py`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`; `RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`;
`REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`; `MANIFEST.sha256`; and the CI workflow.
