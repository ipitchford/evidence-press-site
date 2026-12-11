## Summary

**The quantity.** Take a graph: dots (vertices) joined by lines (edges). The *degree* of a vertex is the number of edges at it. In 1975 the chemist Milan Randić proposed a single number to describe how branched a molecule is: for every edge, take one over the square root of the product of the degrees at its two ends, and add these up. This *Randić index* became one of the most widely used descriptors in chemical graph theory, and mathematicians study its general form, in which the square root is replaced by a power $p$.

**The question.** A *matching* is a set of edges no two of which share a vertex; the *matching number* $k$ is the size of the largest one. Saieed Akbari, Sina Ghasemi Nezhad, Reyhaneh Ghazizadeh, John Haslegrave and Elahe Tohidi asked how small the Randić index can be for a graph with matching number $k$. The difficulty is a tug of war: raising degrees makes each edge cheaper, but every extra edge adds a term, and a graph with few vertices cannot contain many disjoint edges. They conjectured that the index is always at least a constant times $k^{2/3}$, built "windmill" graphs whose index is close to $2.381\,k^{2/3}$ for large $k$, and asked how the best constant behaves as $k$ grows.

**What was known.** Their windmills give an upper bound with constant $3\cdot2^{-1/3}\approx2.381$. Their conjecture was later proved in the Lean proof assistant on the Left to Solve platform with constant $2^{-1/3}$, and Kalchuk reported a formally verified proof of the sharp uniform constant 1, attained by a single edge. An inequality in Kalchuk's preprint also yields leading constant 1.5 for every graph, so the limit of the best constant, if it exists, was known to lie between 1.5 and 2.381.

**What this release shows.**

> **For large $k$ the graphs with the smallest index are "windmills with private leaves", and the best constant tends to $3\cdot2^{-1/3}$: the upper bound of Akbari et al. is sharp.**

- **The extremal graphs.** For each fixed power $0<p<1$ and every large enough $k$, every graph with the smallest index is a windmill with private leaves: a small group of "hub" vertices, all joined to each other, each joined to both ends of the remaining matching edges, and each carrying one extra vertex of its own (a pendant leaf). The number of hubs grows like a power of $k$, and the paper gives the minimum value to second order and a rule for rounding the number of hubs.
- **The classical index.** For the square-root version, the best constant tends to $3\cdot2^{-1/3}\approx2.381$, so the windmill bound cannot be improved in the limit. "Large enough" is not made explicit: the proof gives no concrete starting value of $k$.
- **When the power changes with $k$.** As $p$ approaches 1 the picture switches: very dense graphs (complete graphs) win below a threshold and sparse graphs beyond it. Near $p=0$ the answer is $k$ separate edges plus a small correction given by an explicit discrete minimum.
- **Small cases by computer.** An exhaustive search over all connected graphs with up to ten vertices finds that, among graphs whose components have at most ten vertices, the windmill with one hub is the unique minimiser of the classical index for matching numbers 2 to 5. The paper conjectures that windmills with private leaves win for every $k$.

**What this does not claim.** The main theorem holds only beyond an unspecified $k_0(p)$, and convergence can be slow when $p$ is close to 1. The conjecture for every $k$ is open. The scripts check finite instances and numerical expansions only; they prove no asymptotic statement. The search uses ordinary floating point and the high-precision checks are not interval-certified. The work is AI-assisted, internally checked, not peer reviewed and not formalised.

## Summary for specialists

For a graph $G$ with degrees $d_i$ and exponent $p$,

$$R_{-p}(G)=\sum_{ij\in E(G)}(d_id_j)^{-p},$$

and $c_k$ is the best constant in $R_{-1/2}(G)\ge c_k k^{2/3}$ over graphs of matching number $k$. Write $A=2k$. The graph $W(k,r)$ has a clique of $r$ hubs, $k-r$ disjoint pairs with every hub joined to both ends of every pair, and one private leaf per hub; equation (1) of the paper gives its index $B(k,r)$.

**Theorem 2.1.** Fix $0<p<1$. For $k\ge k_0(p)$ every minimiser is, up to isolated vertices, $W(k,r)$, and the minimum is $\min_r B(k,r)$. With $h=\bigl(pA^p/(1-p)\bigr)^{1/(1+p)}$, every minimising $r$ lies within $\tfrac12+o(1)$ of

$$h-1-\frac{p}{1-p^2}.$$

The threshold $k_0(p)$ is not effective.

**Corollary 2.2 ($p=1/2$).** With $h=(2k)^{1/3}$ the minimum is

$$\tfrac32h^2-h-\tfrac83+\tfrac38\,\mathrm{dist}\bigl(h-\tfrac53,\mathbb Z\bigr)^2$$

plus $h^{-1/2}+O(h^{-1})$, so $c_k\to3\cdot2^{-1/3}$.

**Theorems 4.1 to 4.3 ($p\to1$).** If $(1-p)\log A\to\lambda$, the minimum tends to

$$\min\bigl\{\tfrac12e^{2\lambda},\;e^{3\lambda/2}\bigr\}.$$

For $\lambda<2\log2$ the minimisers are eventually $K_A$ or $K_{A+1}$; for $\lambda>2\log2$ they have $k^{3/2+o(1)}$ edges.

**Theorem 4.4 ($p\to0$).** If $pA^p\to u$, then $(R^*-k)/(2kp)$ tends to the minimum over integers $r\ge0$ of $r/u-\log(r+1)$; for $u<1/\log2$ the unique minimiser is $k$ disjoint edges.

**Section 5.** For $p\le0$ the minimum is $k$; for $p=1$ the unique minimiser is $K_{2k+1}$ (via Motzkin–Straus); for $p>1$ the infimum is $0$.

**Section 6 (computation).** All connected graphs on 2 to 10 vertices, exact matching numbers: at $p=1/2$ the minimiser is $W(k,1)$ for $2\le k\le5$, with values 1.893847, 2.712125, 3.481532 and 4.218951; at $p=1/4$ it is $k$ disjoint edges and at $p=3/4$ the clique $K_{2k}$. Conjecture 6.1: $W(k,r)$ minimises $R_{-1/2}$ for every $k$.

## Technical account

**Where the index comes from.** In a good graph most of the index is carried by edges between about $A$ matched vertices of degree about $h$ and about $h$ hubs of degree about $A$. Balancing the cost of these edges against the cost of the matching edges among low-degree vertices fixes $h$ and the leading term. At the next order two refinements pay: giving each hub its own leaf is cheaper than keeping one more pair among the low-degree vertices, and joining the hubs to each other raises their degrees, which lowers the cost of their many other edges.

![Left: the graph W(5,2), two joined hubs each linked to both ends of three pairs and to one private leaf, with a perfect matching coloured. Right: c_k against k on a logarithmic axis, rising slowly towards 3·2^(-1/3)](/assets/figures/randic-index-matching-number-minimisers-figure1.png "Figure 1 of the paper. For k ≤ 5 the plotted values are minima over graphs whose components have at most ten vertices; the approach to 3·2^(-1/3) is slow.")

**The proof in four steps.** A convexity argument shows that almost all edges of a near-minimiser run between hubs and matched vertices. An exact comparison with a "comparison graph" then shows that every deviation from the windmill shape costs a positive amount; this is the technical heart of the paper. A short argument decides which hubs carry leaves, and optimising the number of hubs gives the value and the rounding rule.

**Moving exponents.** The fixed-$p$ theorem cannot hold uniformly up to $p=1$: at $p=3/4$ and $k=2$ the complete graph $K_4$ has index 1.154701, below every two-pair windmill (2, 1.313940 and 1.542761). Section 4 shows where cliques take over and how the sparse side behaves.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the paper. The computations illustrate and test; they do not prove. `minsearch.c` reads every connected graph on 2 to 10 vertices from nauty's `geng`, computes matching numbers exactly and records the minimum index for each matching number; `combine.py` combines components. In this search, ties are counted within $10^{-12}$, no other connected graph came within that margin of a reported minimum, and every other split of $k$ among components is worse by at least 0.106. `indep_numeric.py` uses 60-digit arithmetic to check the formula for $B(k,r)$, the expansion of Corollary 2.2 (its residual times $h$ stays between 4.8 and 7.2 for $k=10^3$ to $10^{15}$) and the rounding rule (offsets within $[-0.43,0.50]$ for $p=0.3,0.5,0.7$ up to $k=10^{18}$, but 17.2, 12.3, 8.5 and 5.9 at $p=0.9$, showing slow convergence). The release replay reran every check from a fresh copy and matched all recorded outputs; a deliberately altered recorded minimum was rejected.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The work was internally checked: a structured multi-role AI-assisted review of the earlier report, three rounds of proof audit by a second AI system and source checks of the earlier work, with every objection dispositioned in `REVIEW.md`. It is not peer reviewed and no result is formally verified.

**Limitations.**

- Theorem 2.1 and Corollary 2.2 hold for $k\ge k_0(p)$ with no explicit $k_0(p)$.
- The search covers graphs whose components have at most ten vertices, so matching numbers up to 5; it uses binary64 floating point, and uniqueness there is computational.
- The 60-digit evaluations are not interval-certified.
- The structure of minimisers on the sparse side near $p=1$, the boundary case $\lambda=2\log2$ and the case $u\ge1/\log2$ near $p=0$ are open.

## Relationship to earlier work

The question, the windmill upper bound $\limsup c_k\le3\cdot2^{-1/3}$ (their Proposition 7) and the lower bound for graphs with a near-perfect matching (their Theorem 8) are due to Akbari, Ghasemi Nezhad, Ghazizadeh, Haslegrave and Tohidi; this release proves the matching lower bound and identifies the extremal graphs, which differ from their windmills in two constant-order features (the hubs form a clique and each hub has a private leaf). Their Conjecture 9 was proved in Lean on the Left to Solve platform with constant $2^{-1/3}$, and Kalchuk reported a formally verified proof of the sharp uniform constant 1; the derived bound with leading constant $3/2$ uses Kalchuk's inequality, and this paper does not rely on these results. The index is due to Randić (1975). The case $p=1$ follows from the Motzkin–Straus theorem; compare Elphick and Wocjan. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Extremal graph theorists | Exact minimisers | Large $k$ only |
| Chemical graph theorists | Benchmark for bounds | Theory, not molecules |
| Computational searchers | Test Conjecture 6.1 | Floating point |

## Why the problem matters

Degree-based indices are used to summarise molecular structure, and extremal questions about them ask which shapes push an index to its limits under a constraint. Matching number is a natural constraint because it caps how spread out a graph can be. This release turns an open question about the best constant into an exact description of the extremal graphs for large $k$, gives the limiting constant for the classical index, and maps how the answer changes as the exponent moves.

## How to inspect or reproduce the recorded checks

Unpack the archive. From its `code/` folder, with a C compiler and nauty's `geng` on the PATH (or `GENG=/path/to/geng`):

```sh
uv run --with mpmath --with matplotlib \
  python -B run_all.py
```

The run takes under a minute, compiles and runs the exhaustive search for 2 to 10 vertices, runs the high-precision and finite checks and the figure script, compares every output with `code/results/`, and ends with `ALL CHECKS PASSED`. The release replay used CPython 3.12.11, mpmath 1.4.1, Apple clang and nauty 2.9.3. GitHub CI on Linux checks the digests and reruns the four Python checks; the exhaustive search needs `geng` and is replayed locally only.

## The most valuable next projects

- An explicit $k_0(p)$ in Theorem 2.1, in particular for $p=1/2$; together with a finite search this would settle Conjecture 6.1.
- The structure of minimisers on the sparse side of the crossover near $p=1$, and which branch wins at $\lambda=2\log2$.
- The structure near $p=0$ when $u\ge1/\log2$.

## What is in the evidence package

| File | Contents |
|---|---|
| `manuscript.pdf`, `.tex` | The paper (14 pages) |
| `figure1.pdf` | Figure 1 |
| `code/minsearch.c` | Exhaustive search |
| `code/combine.py` | Combines components |
| `code/indep_numeric.py` | 60-digit checks |
| `code/randic_checks.py` | Finite tests |
| `code/randic_lattice.py` | Lattice expansion |
| `code/figures.py` | Draws Figure 1 |
| `code/run_all.py` | Runs everything |
| `code/results/` | Recorded outputs |
| `VERIFICATION.md` | What is checked how |
| `REVIEW.md` | AI-assisted checking |

`README.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS` complete the package.
