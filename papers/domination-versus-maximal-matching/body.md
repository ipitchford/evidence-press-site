## Summary

**The picture.** Think of a network in which every node has the same number of links (a *regular graph*; when every node has three links it is *cubic*). There are two cheap ways to "cover" such a network. A *dominating set* is a set of nodes such that every node is either chosen or next to a chosen one; if no two chosen nodes are linked, it is an *independent* dominating set. A *maximal matching* is a set of links, no two sharing a node, to which no further link can be added. Write $\gamma$ for the size of a smallest dominating set, $i$ for the size of a smallest independent dominating set and $\mu^*$ for the size of a smallest maximal matching.

**The question and who asked it.** Baste, Fürst, Henning, Mohr and Rautenbach (2020) conjectured that in every regular graph $\gamma \le \mu^*$. Caro, Davila and Pepper (2022) recorded the stronger TxGraffiti conjecture $i \le \mu^*$, a conjecture produced by an automated conjecturing program, which Davila, Brimkov and Pepper restated in 2025.

**What was known.** Both conjectures fail for some cubic graphs. Earlier Evidence Press candidate releases gave cubic counterexamples to $i \le \mu^*$ on 50 vertices ([txgraffiti-c3-resolution](/releases/txgraffiti-c3-resolution/)) and 48 vertices ([txgraffiti-order48-successor](/releases/txgraffiti-order48-successor/)). Afrasyab (2026) showed that the 50-vertex graph also has $\gamma > \mu^*$. Butz (2026) found more 50-vertex examples and turned them into counterexamples in every degree divisible by three, leaving the other degrees open. Gupta (2026) proved that $\gamma \le \mu^*$ does hold in every regular graph of degree at least seven. The Evidence Press release on bilateral deficiency ([bilateral-deficiency-regular-dim](/releases/bilateral-deficiency-regular-dim/)) linked $i - \mu^*$ to a satisfiability parameter and showed, by a reduction from the Max Cut problem, that deciding its sign is NP-complete on a broad class of formulas.

**What this release shows.**

> **Telling which side of $\mu^*$ a cubic graph lies on is at least as hard as Max Cut, by an exact transfer; and counterexamples to $i \le \mu^*$ exist in every large degree.**

- **An exact translation.** One construction turns any cubic graph $H$ into a larger cubic graph (with no cycles shorter than five) in which both gaps, $\gamma - \mu^*$ and $i - \mu^*$, equal the number of edges that a best cut of $H$ leaves uncut, minus an offset chosen by the builder. A *cut* splits the vertices into two sides; an edge is cut when its ends lie on different sides. The translation also runs backwards: any dominating set of the large graph can be turned into a cut of $H$.
- **How hard the comparison is.** On this class of graphs, deciding whether $\gamma \le \mu^*$ (or $i \le \mu^*$) is NP-complete, deciding equality is DP-complete, computing $\gamma$ or $i$ exactly is complete for the problems solvable in polynomial time with logarithmically many queries to an NP oracle, and the minimisation problems are APX-complete (they have no polynomial-time approximation scheme unless P = NP).
- **All large degrees.** A cubic graph on 150 vertices, blown up with copies of unequal sizes, gives connected $r$-regular graphs on $50r$ vertices with $i > \mu^*$ for every $r \ge 35$, for $r = 29$ and $32$, and for every multiple of three. This answers the question Butz left open for all large degrees.

**What this does not claim.** Degrees $r$ leaving remainder 1 on division by three with $4 \le r \le 34$, and remainder 2 with $5 \le r \le 26$, remain open. The comparison $\gamma \le \mu^*$ in degrees four to six, three-connected inputs and the smallest possible counterexamples are not settled. The results are mathematical; nothing here estimates any practical effect.

## Summary for specialists

Let $\mathcal G$ be the class of connected, bridgeless cubic graphs of girth five, each supplied with a dominating induced matching (DIM). For a cubic graph $G$ with a DIM, $\mu^*(G) = |E(G)|/5$. Let $u(H)$ be the least number of edges left uncut by a cut of $H$.

- **Theorem 3.2 (exact transfer).** For every connected simple cubic $H$ on $n$ vertices and integer $0 \le k \le 3n$, a graph $G = G(H,k) \in \mathcal G$ is computed in linear time with $|V(G)| = 150n + 50k$, $\mu^*(G) = 45n + 15k$ and

$$\gamma(G) = i(G) = \mu^*(G) + u(H) - k.$$

From any dominating set $S$ of $G$ one computes in polynomial time a cut of $H$ with at most $|S| - \mu^*(G) + k$ uncut edges.

- **Theorem 4.3.** On $\mathcal G$, for $f \in \{\gamma, i\}$: $f \le \mu^*$ is NP-complete, $f > \mu^*$ is coNP-complete, $f = \mu^*$ is DP-complete, and minimising $f$ is APX-complete (an L-reduction with constants 124 and 1 from Max Cut on cubic graphs).
- **Proposition 4.4.** Computing $\gamma$ or $i$ on $\mathcal G$ is complete for $\mathrm{FP}^{\mathrm{NP}[O(\log N)]}$ under Krentel's metric reductions.
- **Corollaries 5.1 and 5.2.** For the bilateral deficiency $\beta$ on proper simple exact $(3,2,2)$ formulas, $\beta \le 0$ is NP-complete and $\beta = 0$ is DP-complete, and every integer value of $\beta$ (and of both domination gaps) occurs on a connected instance. Proposition 5.3: uniform blow-ups of graphs in $\mathcal G$ scale $i$ and $\mu^*$ by the same factor.
- **Theorem 6.1.** For every $r \ge 35$, for $r \in \{29, 32\}$ and every positive multiple of three, there is a connected simple $r$-regular graph $J_r$ on $50r$ vertices with $i(J_r) > \mu^*(J_r)$. For every integer $h \ge 0$:

| $r$ | $i(J_r)$ | upper bound on $\mu^*$ |
|---|---|---|
| $3+3h$ | $47+47h$ | $45+45h$ |
| $29+3h$ | $447+47h$ | $445+45h$ |
| $37+3h$ | $566+47h$ | $565+45h$ |

- **Proposition 6.2.** The cubic instances have a unique smallest maximal matching.

## Technical account

**Blocks with prescribed costs.** A formula in which each clause has a few literals is drawn as a *clause–literal graph*: one vertex per literal, one per clause, an edge between each literal and its negation and between each clause and its literals. Section 2 builds two small graphs of this kind. The *port block* $B$ (24 vertices) has two separate "ports", each of which will receive one outside neighbour. An exhaustive search over all 346,104 seven-vertex subsets shows that $B$ needs seven chosen vertices when at least one port is dominated from outside and eight otherwise (Lemma 2.2). The *offset block* $D$ (26 vertices) needs at least seven chosen vertices, and at least eight if both of its ports are chosen; the proof is a counting argument, confirmed by enumerating all 657,800 seven-vertex subsets (Lemma 2.4).

**Encoding a cut.** For a cubic graph $H$, Section 3 writes a formula with two clauses per edge of $H$ (one false exactly when the edge's two ends take the same value) and a cycle of implications at each vertex. Its least number of false clauses is $u(H)$ (Lemma 3.1). Each clause becomes a copy of $B$, and each of $k$ subdivided implications receives a copy of $D$, which lowers the gap by one. A cut with $u(H)$ uncut edges gives an independent dominating set of size $\mu^* + u(H) - k$.

**Decoding a dominating set.** The lower bound has to work for an *arbitrary* dominating set, not only an independent one. A block holding at least eight chosen vertices marks its clause as "paid". Hall's theorem assigns every variable at an edge end that has no chosen literal to a distinct paid clause, and a variable with both literals chosen drops one of them at a cost of at most one clause. The result is an assignment with at most $|S| - \mu^* + k$ false clauses, which rounds to a cut. This is what makes the ordinary domination number $\gamma$, not only $i$, equal to $\mu^* + u(H) - k$, and it is what the complexity results of Section 4 use.

**Regular graphs of every large degree.** Replacing every vertex $v$ of a cubic graph by $m_v$ pairwise non-adjacent copies keeps the graph regular when the vector $w$ in $m_v = (r + t w_v)/3$ satisfies $Aw = 0$ for the adjacency matrix $A$. Section 6 uses a 150-vertex cubic base with such an integer vector (entries $-4$, $-1$ and $2$). The independent domination number of the blow-up is a weighted minimum over independent dominating sets of the base. It is computed exactly by exhausting the states of each block, and a weighted matching gives the upper bound on $\mu^*$.

![Exact i(J_r) minus the matching bound U(m) by degree r and residue of r modulo three; points above zero are proved counterexamples](/assets/figures/domination-versus-maximal-matching-gap.png "Figure 1 of the paper. Exact values; the solver columns of the diagnostic are not used.")

The figure shows $i(J_r) - U(m)$, where $U(m)$ is the matching bound, for each reachable degree up to 40. For $r$ a multiple of three the difference is always positive; for remainder 1 it is negative up to $r = 34$ and positive from $r = 37$; for remainder 2 it is negative up to $r = 23$, zero at $r = 26$ and positive from $r = 29$. At $r = 34$, $i = 519 < 520 = U$, and at $r = 26$, $i = U = 400$, so the bound certifies nothing there. The base adjacency matrix has rank 148, so other multiplicities exist; an exact scan of every positive integer multiplicity for each open degree $r \le 34$ found $i \le U(m)$ throughout, with equality only at $r = 26$. A sharper bound on $\mu^*$ or a different base would be needed.

## Evidence, assurance and limitations

**Evidence.** Every theorem, proposition and corollary has a written proof. The finite statements the proofs use are reproduced by programs that compute exact integers and sets:

- the port table of Lemma 2.2 by bit masks and again by ordinary set operations, and its port-free eight-vertex set;
- the offset block, girth and bridgelessness of the blocks and of $G(K_4,k)$ for $k = 0, 2, 3$ (orders 600, 700 and 750), and all 4,096 assignments of the $K_4$ formula (minimum two false clauses);
- the optima 47, 566 and 447 of Theorem 6.1 by four programs: ternary block states, all $2^{24}$ subsets of a block in C++, and two that list every independent set of each block, one written separately for the revision;
- explicit graphs $J_3$, $J_{29}$ and $J_{37}$ (150, 1,450 and 1,850 vertices) with a checked independent dominating set and maximal matching;
- the uniqueness counts of Proposition 6.2 (37,188, 91,230 and 37,308 independent sets).

The programs check finite statements only. The reduction, the decoder and the complexity results rest on the written proofs.

**Lean.** The Lean file `code/formal/Port.lean` checks only three Boolean facts about the port block $B$ (Remark 2.3), by kernel evaluation, depending on the axiom `propext` alone. Nothing else in the paper is formalised.

**Release replay.** From a fresh copy, `run_all.py --lean` reproduced all nine recorded outputs byte for byte and checked the Lean file (CPython 3.12.11, Apple clang 21, Lean 4.32.1, one thread, about 25 seconds). Changing a recorded optimum from 47 to 46 was detected, and a changed witness assertion still failed when the runner was started with assertions disabled. GitHub CI reruns every check except the Lean file on Linux.

**Assurance.** The research, proofs, programs and drafting were carried out with AI assistance. The work was internally checked: a five-role AI-assisted review of the source draft, line-by-line rederivation by the lead editor, a separately written program for the block optima, and two rounds of AI-assisted proof audit by a second system, which found and repaired three local proof gaps. Every finding and its disposition is in `REVIEW.md`. These are AI-assisted internal checks. The work is not peer reviewed and not formalised beyond the three Lean facts above.

**Limitations.**

- The hardness results hold on the constructed class $\mathcal G$, where a DIM is supplied; no claim is made that the comparisons lie in NP on unrestricted inputs.
- The construction creates two-edge cuts, so three-connected cubic inputs are not covered.
- Theorem 6.1 rests on exhaustive block computations as well as written arguments; the degrees listed under "What this does not claim" are open.

## Relationship to earlier work

The conjectures are those of Baste, Fürst, Henning, Mohr and Rautenbach (2020) and of Caro, Davila and Pepper (2022). Afrasyab (2026) refuted the Baste et al. conjecture at degree three, and Gupta (2026) proved it for degree at least seven, so the $\gamma$ comparison can only fail in degrees three to six. Butz (2026) obtained counterexamples to $i \le \mu^*$ in every multiple of three by uniform blow-ups; the R7 clause rows used here come from Butz's census under the MIT licence.

Three earlier Evidence Press candidate releases are antecedents. They are immutable; this release adds to them and changes nothing in them.

- [txgraffiti-c3-resolution](/releases/txgraffiti-c3-resolution/) and [txgraffiti-order48-successor](/releases/txgraffiti-order48-successor/) gave the 50- and 48-vertex cubic counterexamples. This release adds the complexity of the comparison and counterexamples in all large degrees.
- [bilateral-deficiency-regular-dim](/releases/bilateral-deficiency-regular-dim/) proved, by a Max Cut reduction with offset gadgets, that the sign of the bilateral deficiency is NP-complete on proper simple uniform formulas. The Max Cut route and the offset gadgets follow that release. New here are the block with two separate ports, the exact transfer with a decoder for arbitrary dominating sets, the restriction to exact $(3,2,2)$ formulas with cubic girth-five outputs, the DP, $\mathrm{FP}^{\mathrm{NP}[\log]}$ and APX results, and connected realisation of every value.

The port block $B$ is the enforcer of Zhang, Peitl and Szeider (2024), in the orientation used in the bilateral-deficiency release, with the two occurrences of its distinguished literal separated into two ports. Results on dominating induced matchings (Grinstead, Slater, Sherwani and Holmes; Cardoso, Cerdeira, Delorme and Silva; Cardoso, Korpelainen and Lozin; Brandstädt and Mosca), edge dominating sets (Yannakakis and Gavril), DP (Papadimitriou and Yannakakis), metric reductions (Krentel) and approximation hardness (Alimonti and Kann for Max Cut on cubic graphs; Chlebík and Chlebíková for domination problems; Berman, Karpinski and Scott for bounded-occurrence SAT) are cited as in the paper. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Domination theorists | Hardness and new degrees | Open low degrees |
| Complexity theorists | Exact gap transfer | Class with a DIM |
| Conjecturing systems | Test instances | Finite checks only |

## Why the problem matters

Comparisons between graph parameters are a staple of automated conjecturing, and many such inequalities are tested on small graphs. This release shows that, for the comparison of domination with a smallest maximal matching, no efficient general test exists unless P = NP, even on cubic graphs of girth five, and that counterexamples are not confined to small degrees or to multiples of three.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later (standard library only) and a C++17 compiler:

```sh
python3 -B run_all.py
```

This reruns every exact check in about 40 seconds, compares each output byte for byte with `code/outputs/`, and ends with `ALL CHECKS REPRODUCED`. Adding `--lean` also checks `formal/Port.lean` (Lean 4.32.1, no Mathlib). The optional solver diagnostic `ext/degree_sweep.py` (SciPy) and the exact multiplicity scan `ext/kernel_scan.py` (python-flint, about ten minutes) were not rerun at release; their recorded outputs ship with the package. Rebuild the paper with `latexmk -norc -pdf -no-shell-escape -halt-on-error manuscript.tex`.

## The most valuable next projects

- Decide whether connected $r$-regular counterexamples to $i \le \mu^*$ exist for remainder 1 with $4 \le r \le 34$ and remainder 2 with $5 \le r \le 26$; this needs a sharper bound on $\mu^*$ or another base.
- Decide whether $\gamma \le \mu^*$ is hard on regular graphs of degree four, five or six.
- Decide whether the complexity results persist on three-connected cubic graphs.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `.tex` | Paper (17 pages) |
| `fig-gap.pdf` | Figure 1 |
| `code/run_all.py` | Runs every check |
| `code/checks/` | Nine exact programs |
| `code/formal/Port.lean` | Three Lean facts |
| `code/ext/` | Optional scans |
| `code/outputs/` | Recorded outputs |
| `REVIEW.md` | Findings, repairs |
| `VERIFICATION.md` | Checks and limits |
| `AI_INDEX.md` | Claims index |
| `RESEARCH_GATES.json` | Prior-art record |
| `LICENSE.md`, `licences/` | Licences |
| `SHA256SUMS` | Digests |
