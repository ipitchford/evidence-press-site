## Summary

**The picture.** A graph is a set of points (vertices) joined by lines (edges). It is *bipartite* when its vertices can be split into two teams so that every edge runs between the teams; equivalently, it has no cycle of odd length. Its *chromatic number* is the fewest colours needed so that the two ends of every edge get different colours, so a bipartite graph needs at most two. A graph can need a great many colours overall and still look almost bipartite in every small piece: deleting a few edges from any small part of it leaves that part bipartite.

**The question, and who asked it.** In 1982 Erdős, Hajnal and Szemerédi asked how close to bipartite every small piece of a graph can be when the whole graph needs infinitely many colours. Measure this by a *budget* $f$: every set of $n$ vertices must become bipartite after deleting at most $f(n)$ edges. Such a graph needs infinitely many colours only if $f(n)$ grows without bound, and they asked how slowly it may grow. Erdős later asked whether *every* budget that grows without bound, however slowly, is possible. That question is problem #74 on the Erdős problems website.

**What was known.** In 2026 Adamczewski and Bloom answered Erdős's question negatively: for some slowly growing budget, every graph that obeys it can be coloured with three colours. Independently, a Lean proof on the Left to Solve platform showed that the square-root budget forces finite chromatic number. Earlier, Lovász, generalising a theorem of Gallai, had shown (as reported by Erdős, Hajnal and Szemerédi and by Erdős) that finite graphs of large chromatic number exist under power budgets, and the Erdős problems website credits Rödl with graphs of infinite chromatic number under the budget $\varepsilon n$ for any $\varepsilon>0$.

**What this release shows.**

> **One number decides.** From any budget $f$ the paper computes an exponent $\beta(f)$ between 0 and 1, which measures how far the budget falls below linear growth. A graph that needs infinitely many colours and obeys the budget exists exactly when $\beta(f)=0$. No regularity of $f$ is needed.

- **How many colours survive.** For budgets that grow like a power $n^{1-1/t}$ with $t>1$, up to a constant factor, the largest number of colours that a graph can still need after deleting any finite set of edges is exactly the whole-number part of $t$ plus three. Under the budget $\sqrt n$ itself (coefficient one) that largest number is at least four and at most five; whether it is five is open. For irregular budgets the same exponent fixes the number to within one colour (two when $1/\beta$ is a whole number).
- **Finite graphs.** For finite graphs that need $k$ colours and have no short odd cycles, the best possible exponent of the budget is $1-1/(k-3)$, smaller than the exponent $1-1/(k-2)$ of Lovász's example.
- **Signed graphs and a sharper border.** The paper also gives two-way inequalities linking odd cycles in graphs to negative cycles in signed graphs, and removes one of two logarithmic losses near integer exponents.

**What this does not claim.** This is not the first negative answer to Erdős problem #74: the question was already answered negatively in 2026 by Adamczewski and Bloom, and the paper claims no credit for settling it. The contribution is the classification of budgets and the sharp colour counts. Whether $\beta$ alone fixes the number of surviving colours, the exact point at which a fourth colour becomes possible, and the constants at integer exponents remain open. The work is AI-assisted, internally checked, not peer reviewed and not formally verified; the accompanying scripts check finite statements only.

## Summary for specialists

For a finite graph $H$ let $b(H)$ be the fewest edges whose deletion makes $H$ bipartite, and for a graph $G$ let $b_G(n)$ be the maximum of $b(G[X])$ over vertex sets $X$ with at most $n$ vertices. For a budget $f\to\infty$ put

$$F(n)=\min_{m\ge n} f(m),$$

$$R(N)=\max\Big\{1,\ \max_{n\le N}\tfrac{n}{\max\{1,F(n)\}}\Big\},$$

$$\beta(f)=\liminf_{N\to\infty}\frac{\log R(N)}{\log N}.$$

Write $\chi_{\rm e}(G)$ for the least chromatic number of $G$ minus a finite edge set.

- **Theorem 2.2.** There is a graph $G$ of infinite chromatic number with $b_G(n)\le f(n)$ for every $n$ if and only if $\beta(f)=0$. When $\beta(f)>0$, for every integer $d>1/\beta(f)$ there is $K=K(f,d)$ such that every graph with $b_G\le f$ becomes $(d+2)$-colourable after deleting at most $K$ edges.
- **Corollary 2.3.** For $1<t<\infty$ and $b_G(n)=O(n^{1-1/t})$, the largest value of $\chi_{\rm e}(G)$ is exactly $\lfloor t\rfloor+3$. For non-integral $t$ it is attained under $b_G(n)\le cn^{1-1/t}$ for every fixed $c>0$; for integral $t$ only attainment with some constant is claimed.
- **Proposition 2.4.** If $\beta=\beta(f)>0$, the supremum $\chi^*(f)$ of $\chi_{\rm e}$ over graphs with $b_G\le f$ satisfies $\chi^*(f)\in\{\lceil 1/\beta\rceil+1,\lceil 1/\beta\rceil+2\}$ when $1/\beta$ is not an integer, $\chi^*(f)\in\{t+1,t+2,t+3\}$ when $1/\beta=t\ge2$ is an integer, and $\chi^*(f)\in\{3,4\}$ when $\beta=1$.
- **Theorem 5.1 and Remark 5.2.** Expanding-layer graphs give $\chi_{\rm e}\ge a+3$ with $b_G(n)=O(\log(2+n))$ for $a=1$ and $O_a(n^{1-1/a})$ for $a\ge2$. Under $b_G(n)\le\sqrt n$ every graph has $\chi_{\rm e}\le5$, and some graph has $\chi_{\rm e}\ge4$; whether five is possible at coefficient one is open.
- **Theorem 5.3.** For finite graphs of chromatic number at least $k\ge4$ and large odd girth, the infimum of uniform cost exponents is $\alpha_k=1-1/(k-3)$ under two natural formulations; the first is attained for $k\ge5$ and not for $k=4$.
- **Theorem 6.1.** With $\lambda(n,p)$ the largest odd girth of an $n$-vertex graph with $\chi\ge p$ and $\lambda_s(n,p)$ the largest negative girth of an $n$-vertex signed graph with $\chi_b\ge p$: for $p\ge2$ and $n\ge p+1$,

$$\tfrac13\,\lambda(n,p+1)\le\lambda_s(n,p),$$

$$\lambda_s(n,p)\le\lambda(2n,p+1).$$

- **Proposition 7.1.** For each integer $d\ge2$ there is $c_d>0$ such that $b_G(n)\le c_d\,n^{1-1/d}/\log n$ for all large $n$ implies $\chi_{\rm e}(G)\le d+2$.

## Technical account

**Few colours: the short-cycle obstruction.** If a budget is much smaller than linear at the right scales, short odd cycles cannot be packed edge-disjointly, so a small set of edges meets all of them. Deleting such edge sets at geometrically growing scales leaves a graph that is bipartite on every ball of moderate radius. Random partitions in the style of Călinescu, Karloff and Rabani, repeated with staggered offsets, then turn local bipartiteness into a global colouring with $d+2$ colours (Section 3). This proves the "only if" direction of Theorem 2.2.

**Many colours: antipodal lattice graphs.** The lower bounds use graphs on a discretised sphere, the boundary of a cube in the integer lattice, in which two points are adjacent when they are nearly opposite. Their chromatic number is forced by a parity count that goes back to Fan's generalisation of Tucker's lemma (Appendix A), while their local cost is small because a random hyperplane cuts few short edges (Section 4). A disjoint union of such blocks, of growing dimension and with ever finer meshes, proves the "if" direction.

**One more colour: refining the mesh.** Section 5 stacks several copies of the sphere at different heights, with meshes that get finer away from the middle, joins nearly opposite points of mirror-image layers, and closes the construction with two poles. This gains the colour that the lattice graphs miss, which gives the exact value $\lfloor t\rfloor+3$ for power budgets and answers the finite Gallai–Lovász question.

![One block of the expanding-layer graph for a = 1: five square meshes at heights −2 to 2, meshes 1/8, 1/4, 1/2, 1/4, 1/8 from left to right, with pole P+ joined to the leftmost layer and pole P− to the rightmost](/assets/figures/local-edge-deletion-chromatic-budgets-layers.png "Figure 2 of the paper, drawn with M = 2 and R = 2. Vertices at heights h and k with |h + k| ≤ 1 are adjacent when nearly antipodal; deleting every edge incident with height 0 leaves the block bipartite.")

**Signed graphs and the critical power.** Section 6 compares odd girth and chromatic number with negative girth and balanced colourings of signed graphs, using a two-sheet cover (Csorba's construction) in one direction and walks of length at most three in the other. Section 7 replaces the random partitions by a deterministic separator argument (Appendix B), which recovers one of the two logarithmic factors lost at integer exponents.

![Largest number of colours surviving finite edge deletion against the budget exponent 1 − 1/t: a step function rising by one at each integer t, with the three-colour result of Adamczewski and Bloom near zero and four colours at O(log n)](/assets/figures/local-edge-deletion-chromatic-budgets-power.png "Figure 1 of the paper. At integer t the value t + 3 is attained with some constant; the optimal constant is open.")

## Evidence, assurance and limitations

**Evidence.** Every theorem has a complete written proof in the paper. The scripts test finite instances and individual proof steps with exact methods (integer arithmetic, exhaustive search and a SAT solver); they illustrate and do not prove the asymptotic statements. They check, among other things, that the lattice graphs $B_{d,M}$ for six small parameter pairs have chromatic number exactly $d+2$, odd girth at least $2M$ and maximum degree at most $3^{d+1}$; that the expanding-layer block for $a=1$ at three sizes is not 3-colourable, is 4-colourable and becomes bipartite after deleting the edges incident with height 0; the two-sheet cover on all 4096 signed graphs on four vertices, and the derived signed graphs of all 21 connected graphs on 7 to 9 vertices with odd girth at least 7; and the separator exchange step on all 1024 labelled graphs on five vertices.

**Replay.** The release replay ran every check from a fresh copy with one thread and reproduced all three recorded outputs exactly. An altered recorded value was rejected, and replacing the antipodal adjacency of the lattice graphs by ordinary adjacency made the Lemma 4.1 check fail. GitHub CI reruns the same command on Linux.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The work was internally checked: a five-role AI-assisted review of the earlier technical report, two rounds of proof audit by a second AI system, and source checks of the cited problem statements; every objection and its disposition is listed in `REVIEW.md`. It is not peer reviewed and not formally verified. The Lean results by others cited in the paper certify their own statements only, and no argument here relies on them.

**Limitations.**

- The finite checks cover small instances only and prove no asymptotic statement.
- At integer exponents the optimal constant is open, and for irregular budgets the number of surviving colours is fixed only to within one (two at integer reciprocals).
- The paper cites Rödl's 1982 paper for the attribution recorded on the Erdős problems website.

## Relationship to earlier work

Erdős, Hajnal and Szemerédi (1982) posed the question; Erdős repeated it (1981) and asked whether every budget tending to infinity is possible (1987, problem #74). Adamczewski and Bloom (2026) gave the negative answer, with a formal Lean proof of the existence statement, and a Lean proof on Left to Solve refutes the square-root variant. The εn case is credited to Rödl on the Erdős problems website; Lovász's finite examples are reported by Erdős, Hajnal and Szemerédi and by Erdős. This release builds on those results: it supplies the exact classification and the sharp colour counts. The expanding sets of Section 3 are taken from the square-root argument on Left to Solve; the random partitions are those of Călinescu, Karloff and Rabani (see also Bartal); the antipodal graphs and the parity count follow Fan's lemma in the Borsuk–Ulam tradition (see Matoušek); the expanding mesh is suggested by a finite step on Left to Solve; the map used in Section 5 is Csorba's construction; Section 6 answers a request of Wang for direct implications; and the separator exchange of Section 7 is familiar from systolic estimates (Kamal and Karasev). The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Graph theorists | Budget criterion | Unrefereed |
| Problem solvers | Open cases | Not #74's answer |
| Signed-graph work | Two-way bounds | Constants loose |

## Why the problem matters

How colourful a graph can be while looking bipartite in every small piece is a basic test of the gap between local and global structure, the same gap behind classical results on graphs of large girth and large chromatic number. This release turns a yes-or-no question (is every budget tending to infinity possible?) into a criterion for every budget and pins down how many colours survive at each power, which maps the territory between the negative answer for very slow budgets and the constructions for faster ones, apart from the open cases listed below.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive:

```sh
uv run --with python-sat --with matplotlib python -B run_all.py
```

The run takes about 20 seconds with one thread, compares the output of each check script byte for byte with `code/results/`, regenerates both figures in a temporary folder, and ends with `ALL CHECKS PASSED`. `local_checks.py` and `separator.py` need only the Python standard library; `indep_checks.py` uses the SAT package `python-sat` and calls nauty's `geng` at `/opt/homebrew/bin/geng` (on other systems install nauty and link `geng` to that path, as the GitHub CI does; see `ENVIRONMENT.txt`). `VERIFICATION.md` lists which statement each check covers.

## The most valuable next projects

- At an integer exponent $t$, decide whether some fixed multiple of $n^{1-1/t}$ forces at most $t+2$ colours: remove the logarithm in Proposition 7.1, and decide whether five colours can survive under $b_G(n)\le\sqrt n$.
- Locate the transition from three to four colours between about $\log n/\log\log n$ (Adamczewski and Bloom) and $O(\log n)$ (Theorem 5.1).
- Decide whether $\beta(f)$ alone determines the number of surviving colours; the staircase budget with $\beta=1/3$ is a test case.

## What is in the evidence package

| File | Contents |
|---|---|
| `manuscript.pdf`, `.tex` | The 17-page paper |
| `figure1.pdf`, `figure2.pdf` | Figures 1 and 2 |
| `code/run_all.py` | Runs every check |
| `code/*.py` | Check and figure scripts |
| `code/results/` | Recorded outputs |
| `VERIFICATION.md` | Statement-to-check map |
| `REVIEW.md` | AI-assisted checking record |
| `AI_INDEX.md` | Summary for agents |
| `RESEARCH_GATES.json` | Prior-art record |
| `REPLAY_RECEIPT.md` | Release replay |
| `LICENSE.md`, `licences/` | CC0, MIT, fonts |
