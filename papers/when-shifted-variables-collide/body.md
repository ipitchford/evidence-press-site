## Summary

**The picture.** Take a graph and give each of its vertices a variable, a number that can move. Neighbouring vertices are not allowed to collide: the graph says which variables may become equal and which may not, much as neighbouring countries on a map must get different colours. Now shift every variable up by the same amount and look at the top coefficient of a polynomial in the shift. This simple operation produces a family of polynomial equations, introduced by Mark Green as *partial elimination ideals*, and they vanish wherever the variables collide in a pattern the graph allows.

There is also an "obvious" family of equations. Split the vertices into groups with no edges inside a group (independent sets); setting all variables in each group equal is an allowed collision, and the polynomials that vanish on every such pattern are the *partition ideals* of the graph. The shift construction always produces equations that lie inside these obvious ones.

**The question.** When are the obvious equations the whole story? Parts of it were asked before: an earlier Evidence Press release asked for the structure of the places where multiplying several polynomials loses information; another, answering a question of Balazi, Allaire, Jolivet and Omnes on tetrahedral finite elements, conjectured an explicit completion on tetrahedra and a degree that suffices in every dimension; and the internal review of this paper asked whether the equations alone pick out weakly chordal graphs.

**What was known.** For a graph with no edges the obvious equations are minors of a Vandermonde matrix, and Watanabe and Yanagawa proved that they are well behaved (reduced and Cohen–Macaulay). Chaperon and López de Medrano computed how much information multiplication loses at each point, but not the equations of these places; for two polynomials they are the classical subresultant loci, and earlier Evidence Press releases on multiplication treated only the first loss of rank (maximal minors). The earlier moment release proved that on tetrahedra, polynomials three degrees above the facet tests suffice.

**The answer.** There are two ways to ask. As sets of points, the two families describe the same collisions exactly when the graph is *perfect*. As equations, with the good algebraic behaviour known as *Cohen–Macaulay*, they agree exactly for *weakly chordal* graphs: graphs with no induced cycle of length five or more and no complement of one. Any induced cycle of even length six or more always leaves a gap: an obvious equation that the shift construction misses, although it produces a power of it (a nilpotent).

**A surprise.** If good algebra is not required, the answer is not "weakly chordal". The complements of the six-cycle and the eight-cycle also leave no gap, over the rationals and over fields of characteristic two and three. This step is computer-assisted. On at most six vertices, in these characteristics, the class is exactly the graphs with no induced cycle of length five or more. Which graphs belong in general is an open question.

**What this release shows.**

> **The obvious collision equations are the whole story exactly for chordal and weakly chordal graphs when good algebra is required, and, over the rationals and in characteristics two and three, for a strictly larger class when it is not; the same mechanism then describes where multiplying polynomials loses information and the least degree that reproduces moments on a simplex.**

- **Graphs.** For chordal graphs (no induced cycle longer than three) the obvious equations come from small determinants of one explicit matrix, have an exact integer description, and agree with the shift construction over every number system. Weakly chordal graphs keep the agreement with good algebra, and that property characterises them.
- **Multiplying polynomials.** When several polynomials share roots, the map that multiplies them loses information. The paper describes exactly where, and how badly: the equations of these loci, the fact that they behave the same over the integers and modulo every prime, their smooth models, tangent spaces and multiplicities, and the *conductor*, which measures how two branches meet. For three copies of $t^m$ the multiplicity is $4m-1$, or $4m$ when the characteristic divides $m$ (for $m \ge 2$).
- **Moments on a simplex.** Suppose the averages of an unknown polynomial against test polynomials are prescribed on the faces of a triangle, tetrahedron or higher-dimensional simplex. What is the least polynomial degree that can reproduce the data? The paper answers it for a natural family of such settings (all faces down to a chosen dimension, with the test degree rising by one for each dimension lost). For facet moments of degree $n$ and cell moments of degree $n-1$ on a $d$-dimensional simplex the answer is a short formula given below. This proves one conjecture of an earlier Evidence Press release on tetrahedral Stokes elements and refutes another in dimension four and higher.

**What this does not claim.** Proposition 4.9 (the two cycle complements) rests on exact computer calculations as well as written steps. The paper's remarks marked "sketch" (extensions to curves, trees, the integers and positive characteristic) are not claimed as results. The general class in the surprise above is open (Question 12.1). The scripts check finite statements only. This is AI-assisted research, internally checked; it is not peer reviewed and, apart from four arithmetic lemmas in Lean, not formalised.

## Summary for specialists

Let $G$ be a graph on $N$ vertices, $Q_G$ the monomial ideal generated by $\prod_{i\notin F}x_i$ over cliques $F$, and $A$ the ring of translation-invariant polynomials. The coefficient ideal $K_r(Q_G)$ collects the coefficients of $x_1^r$ in members of $Q_G$ of $x_1$-degree at most $r$, in the coordinates $x_1$ and $x_i-x_1$. Let $L_s(G)$ be the ideal of polynomials vanishing whenever the variables are constant on the parts of a proper $s$-partition. Always

$$K_r(Q_G) \subseteq L_{N-r-1}(G)\cap A.$$

- **Theorems 2.1 and 3.1 (chordal).** $L_s(G)$ is generated by maximal minors of an $N\times(s+1)$ divided-difference matrix, which contain a monic lexicographic Gröbner basis over $\mathbb Z$; the quotient is free, and equality holds above over every commutative base ring.
- **Theorem 4.2.** An induced even cycle of length at least six makes some $K_r$ nonradical. For $C_6$ at $r=2$ the degree-3 parts of $K_2$ and $L_3\cap A$ have dimensions 10 and 11.
- **Theorems 4.4 and 4.8; Corollary 4.5.** Weakly chordal graphs satisfy every identity with Cohen–Macaulay quotients, and Cohen–Macaulayness of the expected dimension for every $r$ characterises weakly chordal graphs. The identities hold up to radicals exactly for perfect graphs.
- **Proposition 4.9 (computer-assisted).** Over fields of characteristic $0$, $2$ and $3$, the complements of $C_6$ and $C_8$ satisfy every identity but are not Cohen–Macaulay. **Corollary 4.10:** on at most six vertices, in these characteristics, the identities hold exactly for graphs with no induced cycle of length at least five.
- **Theorem 5.1.** For monic $F_1,\dots,F_k$ of degrees $d_i$ with $N=\sum d_i$ and $\max_i d_i\le s<N$, the locus where the differential of $(F_i)\mapsto\prod F_i$ has rank at most $s$ is cut out by the $(s+1)$-minors of a matrix of simultaneous remainders. It is flat over $\mathbb Z$ with reduced Cohen–Macaulay fibres of dimension $s$.
- **Theorem 5.6, Corollary 5.8, Theorem 6.1.** A sharp multiplicity bound with arithmetic jumps (at $(t^m,t^m,t^m)$ with $s=m+1$: $4m-1$, or $4m$ in characteristics dividing $m$, $m\ge2$). Two normalisation branches meeting along the collision of rows with supports $A$ and $B$ contribute conductor exponent $|A\triangle B|-1$; the locus is seminormal exactly when at most two inputs have degree below $s$ (Corollary 6.2).
- **Theorem 7.1.** For monic polynomials indexed by a poset with divisibility along the order, under reducedness, Serre's $S_2$ and a length condition, the conductor exponent is $0$ for disjoint indicators and otherwise one less than the number of connected components of their symmetric difference.
- **Theorems 9.2 and 10.1; Corollary 10.2.** For moments of degree $n-\ell+j$ on every face of codimension $j\le\ell$ of a $d$-simplex, every rank increment of the moment map is counted by an insertion rule, a permutation-invariant space maps bijectively onto the data, and for facet moments of degree $n$ with cell moments of degree $n-1$ the least degree is

$$n+\min\{d,\ t\},$$

where $t=\left\lfloor \tfrac{1+\sqrt{1+8n}}{2} \right\rfloor$.

For $d=4$, $n=6$ the 546 data are reproduced first at degree 10 (rank 545 at degree 9). On a tetrahedron with $n=3$ the 50 data need degree 6 (rank 49 on quintics). Corollary 10.3 proves Conjecture 5.6, and Corollary 10.2 refutes Conjecture 6.4 for $d\ge4$, $n\ge6$, of the earlier tetrahedral release.

## Technical account

**Chordal graphs and the translation lift.** For a chordal graph a perfect elimination order builds an explicit matrix of complete homogeneous polynomials (divided differences); its maximal minors generate $L_s(G)$ and contain a monic Gröbner basis over the integers (Section 2). Writing a polynomial in $x_1$ and the differences $x_i-x_1$ turns the common shift into a change of coordinates. The key device of Section 3 is a determinant whose last column is the divided difference of $1/t$; it lifts every partition-ideal generator to a member of $Q_G$ of low degree, which gives the identity over every base ring.

**Beyond chordal graphs.** A weakly chordal graph that is not complete has a two-pair (Hayward, Hoàng and Maffray): two non-adjacent vertices such that every induced path between them has exactly two edges. Adding the edge between them, or merging them, keeps the graph weakly chordal, and a lifting lemma with an exact sequence carries the identity and Cohen–Macaulayness through the induction (Lemma 4.3, Theorem 4.4). In the other direction, an induced even cycle of length six or more makes some coefficient ideal nonradical (Theorem 4.2), and Theorem 4.8 turns this into a characterisation. For the two antiholes the finite steps of Proposition 4.9 are exact rank computations over $\mathbb Q$, $\mathbb F_2$ and $\mathbb F_3$.

**Multiplication.** One clique for the roots of each input turns the chordal theorem into a statement about products of polynomials with ordered roots (Section 5). The rank loci of multiplication are then determinantal schemes; their normalisation splits by patterns of shared roots, and the conductor is computed on every normalisation component (Section 6). Kleiman, Lipman and Ulrich's conductor theorem does not apply, because three or more inputs with a common root do not give a local complete intersection.

**Moments.** Section 8 translates the rank of the moment map into the translation-degree language of Section 3. Specht polynomials describe the vanishing conditions, using the Specht-ideal theorem of Haiman and Woo in the proof of Murai, Ohsugi and Yanagawa, and give the rank in every degree with an explicit reconstruction space (Section 9). The least degree of an allowed Specht product gives the least degree that reproduces the data (Section 10). For $d\ge4$, $n\ge6$ degree $n+3$ is not enough; at the first failure, $d=4$, $n=6$, an alternating sum with 120 signed terms exhibits the missing direction, and its arithmetic (four lemmas) is checked in Lean.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof, except that Steps 2 and 3 of Proposition 4.9 are exact finite computations. Fourteen core programs and three more that call Singular and Macaulay2 check finite instances with exact arithmetic (integers, rationals and finite fields), and several were written separately from the original code. Recorded checks include: all graphs on two to five vertices against the chordal identity, with mismatches only where Theorem 4.2 and Corollary 4.5 predict; 512 labelled bipartite graphs in three characteristics, where only $C_6$ is deficient; 25,544 monic tuples over $\mathbb F_2$, $\mathbb F_3$ and $\mathbb F_5$ for Theorem 5.1; the multiplicities 7, 8, 7 at $m=2$ in characteristics 0, 2, 3; all 156 graphs on six vertices up to degree three for Corollary 4.10; and exact rational ranks of the moment map. These checks illustrate and confirm finite cases; they do not prove the general statements.

**Release replay.** At release the core checks were run again from a fresh copy of the package (CPython 3.12.11, numpy 2.4.2, python-flint 0.9.0, one thread): all 14 programs reproduced their recorded outputs byte for byte. As a negative control, one digit changed in a recorded output was reported as different. GitHub CI reruns the core checks on Linux. The Singular and Macaulay2 checks (`--cas`) were run by the lead for the reference run, and the Lean file was rechecked by the lead on 11 December 2026; neither was rerun at release or in CI.

**Formal scope.** Lean 4 (Mathlib commit `520045ab`) checks only the four alternating-sum lemmas of Appendix A in `code/formal/Alternant.lean`: `rising_low`, `alternating_low`, `falling_top` and `numerical_first_failure`, the arithmetic behind the 120-term obstruction of Corollary 10.2. Nothing else in the paper is formalised.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The work was internally checked: a five-role AI-assisted review of the source draft, line-by-line rederivation by the revising lead, separately written checks, a clean replay, and two rounds of adversarial proof audit by a second AI system, with every finding and its resolution in `REVIEW.md`. It is not peer reviewed.

**Limitations.**

- Proposition 4.9 covers characteristics 0, 2 and 3 only and depends on exact computation.
- Remarks 5.2, 5.3, 5.9, 6.3, 7.2, 7.3 and 9.3 are sketches, not results.
- Theorem 7.1 needs reducedness, Serre's condition $S_2$ and a length condition.
- The moment results are exact rank statements; numerical conditioning of the reconstruction is not studied.

## Relationship to earlier work

Partial elimination ideals are Green's, related to secant cones by Kurmann. For the edgeless graph the matrix is a Vandermonde matrix, and Watanabe and Yanagawa proved reducedness and Cohen–Macaulayness there. Ren and Yanagawa treat related partition ideals with repeated labels; Li and Li and Lovász encode independence and colourings of graphs in polynomial ideals; De Loera et al. use the same complete homogeneous polynomials for chordal graphs with a fixed palette of roots of unity. Here the colours are variables that can coalesce and are eliminated. The weakly chordal two-pair theorem is due to Hayward, Hoàng and Maffray. The Eagon–Northcott complex and the maximal-minor reduction of Kleiman, Lipman and Ulrich supply machinery; Chaperon and López de Medrano computed the corank of the differential of multiplication over the real and complex numbers, and this paper determines the scheme structure; for two inputs the rank loci are classical subresultant loci; coincident root loci of a single form were studied by Chipalkatti, Fehér, Némethi and Rimányi, Kurmann, and Lee and Sturmfels. Graffeo, Lella, Monavari, Ricolfi and Sammartano described the components and normalisations of double nested Hilbert schemes of points on curves; Theorem 7.1 adds the conductor under stated hypotheses. The moment sections use the Specht-ideal theorem of Haiman and Woo, in the proof of Murai, Ohsugi and Yanagawa, and build on finite-element work of Crouzeix and Raviart, Fortin and Soulié, Crouzeix and Falk, Baran and Stoyan, Ciarlet, Dunkl and Sauter, Bohne, Ciarlet and Sauter, and Balazi, Allaire, Jolivet and Omnes.

Earlier Evidence Press releases are unrefereed candidates from the same publisher:

- [The Bordered Jacobian of Binary-Form Multiplication](https://evidencepress.org/releases/bordered-jacobian-foundations/) expressed the bordered maximal minors of two-factor multiplication; [Exact Smith Invariants and Affine Determinant Lines](https://evidencepress.org/releases/exact-smith-invariants-affine-determinant-lines/) treated $k$ factors at the level of maximal minors and asked about higher collision strata. Theorems 5.1, 5.6 and 6.1 answer those questions for monic inputs and cover every rank, not only maximal minors.
- The Polydegree releases ([full $e=3$ column](https://evidencepress.org/releases/full-e3-column-polydegree-conjecture/), [smooth-point certificates](https://evidencepress.org/releases/smooth-point-certificates-polydegree-containments/) and [full $e=4$ column](https://evidencepress.org/releases/full-e4-polydegree-column/), the last with a Lean formalisation of the bordered identity) use Jacobian criteria of this kind. This paper does not concern the Polydegree conjecture. Its Lean project files (`lakefile.toml`, `lake-manifest.json`, `lean-toolchain`) are taken or adapted from the formal companion of an earlier release and keep its Apache-2.0 licence.
- [A moment obstruction and minimal-degree polynomial nonconforming Stokes elements on tetrahedra](https://evidencepress.org/releases/tetrahedral-moment-stokes-elements/) stated Conjecture 5.6 and Conjecture 6.4. Corollary 10.3 proves the first for all $n\ge3$; Corollary 10.2 refutes the second for $d\ge4$, $n\ge6$ and confirms it for $n\le5$.

No priority claim is made.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Commutative algebraists | Partition ideals, conductors | Prop. 4.9 is computer-assisted |
| Graph theorists | Ideal view of graph classes | General class open |
| Finite-element designers | Least degree for moment data | Exact ranks only |

## Why the problem matters

Equations that describe "which variables may coincide" appear in graph colouring, in the geometry of polynomials with repeated roots and in the design of finite elements, where one asks which polynomial spaces can match prescribed averages. Knowing when the obvious equations suffice, and when hidden ones appear, separates the cases where a direct description works from those where it silently misses structure. The same mechanism gives exact answers to two concrete questions: where multiplying polynomials loses information, and how high a polynomial degree a moment-based element needs.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and the packages in `code/requirements.txt` (numpy, python-flint, sympy):

```sh
python3 -B run_all.py
```

This reruns the 14 core programs and byte-compares each output with `code/outputs/`, ending with `ALL CHECKS REPRODUCED` (about seven minutes on one thread; peak memory about 3 GB). With Singular and Macaulay2 installed, `--cas` adds the multiplicity and Macaulay2 checks. For the Lean lemmas, run `lake exe cache get` in `code/formal` and then `python3 -B run_all.py --lean` (Lean 4.32.1, pinned Mathlib). Rebuild the paper with `latexmk -norc -pdf -no-shell-escape -halt-on-error manuscript.tex`. `VERIFICATION.md` maps each claim to its check and states what each check does not cover.

## The most valuable next projects

- Classify the graphs whose coefficient and partition ideals agree, and decide whether the answer depends on the characteristic (Question 12.1).
- Prove the integral and positive-characteristic versions, and the extensions to curves and trees, that the paper only sketches.
- Study the conditioning of moment reconstruction on the bijective spaces of Theorem 9.2 (Question 12.4).

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `.tex` | The paper (35 pages) |
| `code/run_all.py` | Runs every check |
| `code/checks/` | Checks for Sections 2–11 |
| `code/ext/` | Prop. 4.9 and Cor. 4.10 checks |
| `code/formal/` | `Alternant.lean`, Lean project |
| `code/outputs/` | Recorded outputs |
| `REVIEW.md` | Findings and responses |
| `VERIFICATION.md` | What was checked |
| `AI_INDEX.md` | Claims and files index |
| `LICENSE.md`, `licences/` | Licences |

Release records: `README.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff` and `SHA256SUMS`. Text and outputs are CC0-1.0 and original code MIT; `code/formal/lakefile.toml`, `lake-manifest.json` and `lean-toolchain` keep the Apache-2.0 licence of the project they were taken or adapted from (`code/formal/LICENSE-Apache-2.0`), and the R7 rows in `code/checks/twincheck.py` come from Andrew Butz's census under MIT (`licences/Butz-MIT.txt`).
