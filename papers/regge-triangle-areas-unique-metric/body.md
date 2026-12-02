## Summary

Physicists who model space-time as a mesh of flat building blocks use four-dimensional simplices, the 4D analogues of
triangles and tetrahedra. In Regge calculus the shape of the mesh is described by the lengths of all its edges. Some
approaches to quantum gravity, spin foams and area Regge calculus, use the areas of the triangular faces instead,
because quantum theory makes areas come in discrete steps. That raises a basic question: do the areas pin down the
shape?

For a single block the answer is no. A four-simplex has ten edges and ten triangles, yet Gaifullin showed in 2014 that
its ten areas allow 64 (complex) sets of squared edge lengths. Tuckey's example, reported by Barrett, Roček and
Williams in 1999, gives two different four-simplices with the same areas. Asante and Brysiewicz computed the 64
solutions numerically in 2024 and proposed solving each block separately and then matching neighbours on their shared
edges; for two regular blocks glued along a common tetrahedron they found 176 matched solutions.

**This release shows that gluing removes the ambiguity.** For generic area data that come from some actual shape:

> **One four-simplex: 64 shapes. Two four-simplices sharing even one edge: 2, namely $x$ and $-x$.**

- **Pairs.** Two blocks that share at least one edge have exactly two solutions, the true squared edge lengths $x$
  and their negatives $-x$. The flip $x \mapsto -x$ turns a Euclidean metric into a negative-definite one, so it is not
  a second Euclidean shape.
- **Whole meshes.** Join two blocks when they share an edge. If this graph has $s$ components that are a single
  four-simplex and $c$ other components, the number of solutions is $64^s \cdot 2^c$. A connected triangulated
  four-manifold with at least two four-simplices has exactly two.
- **Uniqueness.** So on a mesh of at least two blocks, all connected through shared edges, a Euclidean geometry (or a
  Lorentzian one with a fixed sign convention), when one exists for the given areas, is uniquely determined by them.
- **By-products.** Each squared edge length is recovered as the root of a quadratic common factor; the four-to-two
  Pachner move gets an explicit formula; and Gaifullin's theorem for higher-dimensional simplices is re-derived, needing
  only 18 of the 20 areas of a five-simplex.

**The idea.** Near the perfectly symmetric block, with all squared edge lengths equal, all 64 solutions are known
exactly. Wiggle one edge that belongs to only one of two glued blocks. Every wrong solution of that block then moves on
the shared edge, an exact rational computation (Table 2 of the paper), while the other block does not move at all, so
wrong pairings come apart. Algebraic geometry then turns "near the symmetric block" into "almost everywhere".

## Summary for specialists

Let $K$ be a finite simplicial complex whose maximal simplices all have dimension at least four, with signed squared
edge lengths $x_e$ as coordinates on $\mathbb{C}^E$ and, for each triangle with edge values $a, b, c$,

$$H_t = 2(ab + bc + ca) - a^2 - b^2 - c^2,$$

sixteen times the squared area. Let $G_K$ join two maximal simplices when they share an edge.

- **Theorem 1.** If $G_K$ has $s$ components consisting of a single four-simplex and $c$ other components, the
  labelled triangle-area map $H_K$ has generic degree $64^s 2^c$. For generic compatible data with true assignment
  $x$, the fibre consists of independent choices of one of the 64 local solutions on each isolated four-simplex and of
  $x$ or $-x$ on each other component. If maximal simplices $L$ and $R$ share an edge $e$, the only pairs of
  area-preserving assignments on $L$ and $R$ that agree on $e$ alone are $(x_L, x_R)$ and $(-x_L, -x_R)$.
- **Lemma 2 (separation).** At Gaifullin's equi-area point $H = (3, \dots, 3)$, for each alternative branch (every
  equi-area point other than $\pm\mathbf{1}$) there is an apex edge private to that simplex whose perturbation moves the
  branch on every edge of the base tetrahedron, already at first order (Table 2). No single private edge works for all
  branches at once.
- **Corollary 5.** For four-simplices sharing $e$, the two local minimal polynomials of $x_e$ have greatest common
  divisor $T^2 - x_e^2$ over the function field of the compatible area variety, so the matching algorithm of Asante and
  Brysiewicz returns exactly one sign pair on generic compatible data.
- **Remark 4.** In dimension five, 18 of the 20 triangle areas already fix all squared edge lengths up to sign; 17 do
  not suffice in this way.
- **Four-to-two Pachner move.** Generic compatible areas on the boundary (16 triangles, 14 edges) fix the boundary
  squared lengths up to a common sign. With the sign fixed, $a_i = x_{0i}$, $b_i = x_{1i}$, $S_i = a_i + b_i$ and
  interior squared length $q = x_{01}$, the four interior triangles satisfy

  $$h_i + (a_i - b_i)^2 = -q^2 + 2S_i q$$

  ($h_i = H_{01i}$, $i = 2, \dots, 5$), and subtracting two of these equations with $S_i \ne S_j$ gives $q$ in closed
  form.
- **Exceptional data.** Two four-simplices glued along a tetrahedron, all squared lengths 1 except the private apex
  edge $q$, have the same areas at $q = 3/2$ and $q = 5/2$ ($H = 15/4$ on the three triangles at that edge, 3
  elsewhere), and both are Euclidean. The genericity hypothesis cannot be dropped.

## Technical account

**Single-simplex input (Gaifullin).** For one four-simplex the ten values $H_t$ are algebraically independent, the
generic degree is 64, and at the equi-area value $(3, \dots, 3)$ there are exactly 64 preimages: 52 real points and 12
imaginary ones, falling into five symmetry types plus $\pm\mathbf{1}$. The differential is nonsingular at all 64, so
each extends to a local inverse branch.

**Separation.** For each branch type, differentiate the branch with respect to an apex edge at the symmetric point by
solving one exact $10 \times 10$ linear system. The response on the base tetrahedron has every coordinate nonzero: for
example, the "one apex" branch moves as $(-2, 1, 1, 1, 1, -2)/9$. So if the left block's apex edge is varied, every
wrong left branch moves on every shared edge while the right block, which does not contain that edge, stays put. In
the worked example of the paper, with the true left squared length of edge 14 changed to $1 + \varepsilon$, the
alternative branch has shared value $x_{01} = 1 - 2\varepsilon/9 + O(\varepsilon^2)$ while the truth stays 1.

**From local to generic.** The set of data on which a wrong pair agrees on the shared edge is constructible and misses
an open set near the symmetric point; Chevalley's theorem then carries the statement to a nonempty Zariski open subset
of compatible data, and the count assembles component by component, since signs propagate along the edges of $G_K$.

**Stability and degenerations.** For a pair of four-simplices, smallest-residual branch matching selects the true pair
when the data error is below a quarter of the smallest false-pair gap divided by the local derivative bound. The bound
blows up near the ramification locus of the area map; along Tuckey's family $(1, \dots, 1, q)$ the Jacobian
determinant is $49152\, q^2 (q - 2)$, which vanishes at the right-angle configuration $q = 2$.

## Evidence, assurance and limitations

- **Proofs.** Theorem 1, Lemma 2, Corollary 5, Remark 4 and the Pachner formula rest on written proofs in the paper,
  using Gaifullin's published results (theorem numbers as in arXiv:1310.3417).
- **Exact certificate.** `certificate.py` (standard library, exact rationals) lists the 64 equi-area points, checks that
  they are distinct with $H = (3, \dots, 3)$ and nonsingular differential, verifies the five orbits and Table 2,
  recounts 176 pairs agreeing on a whole tetrahedron and 1,072 agreeing on one designated edge, and checks the
  exceptional pair.
- **Independent check.** `independent_derivative_check.py` (SymPy, written separately) compares all $64 \times 64 =
  4{,}096$ pairs: 1,072 agree on one shared edge at the symmetric point and exactly two survive at first order, for two
  blocks sharing two, three or four vertices. It also checks the Pachner identity and the Remark 4 elimination.
- **Numerical check at random points.** `homotopy_check.py` tracks all 64 solutions to random complex and real data and
  refines them in 60-digit arithmetic: 20 cases, residuals below $2 \times 10^{-59}$, and in the 15 cases with a shared
  edge exactly two matches on every shared edge, both the sign pair. This is numerical evidence with declared
  tolerances, not part of the proof.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles, an AI-assisted
  adversarial review of the first version and an audit of the revised proofs by Codex (gpt-6-astra), a clean replay,
  one revision round, and a re-review with proof audit of all new and rewritten proofs. No correctness issue remains
  open. This is not external peer review, independent reproduction or formal verification.
- **Limits.** "Generic" excludes a measure-zero set that contains physically popular configurations: the symmetric
  background used by Asante, Dittrich and Haggard for the four-to-two move is exceptional (176 solutions), the exact
  Euclidean pair above has two metrics, and Zhang found Lorentzian simplices that flex continuously with all areas
  fixed. Matching becomes ill-conditioned near right-angle configurations. Neutral (2,2) signature cannot be fixed by
  a sign convention. All triangle areas, interior ones included, are needed. The result is about classical metric
  configurations: it does not evaluate spin-foam amplitudes or count quantum states. Unrefereed candidate.

## Relationship to earlier work

Gaifullin proved the count of 64 for one four-simplex and degree two (sign only) for simplices of dimension at least
five; the local-branch method used here is his, and the new ingredient is separation through a single shared edge.
Barrett, Roček and Williams reported Tuckey's one-simplex example and a pair of simplices sharing a tetrahedron whose
areas agree but whose shapes on it differ. Asante and Brysiewicz introduced the solve-and-match algorithm, found 176
matched solutions for the regular pair and computed the monodromy numerically; they remarked that on large
triangulations with generic areas the matching conditions leave "limited or no" solutions, which concerns arbitrary
area data that need not come from any edge assignment. Asante, Dittrich and Haggard analysed non-metric area
configurations and the four-to-two move, whose standard background turns out to be the exceptional equi-area point.
Zhang's continuously flexible Lorentzian simplices lie in the exceptional set. The statement is a generic global
rigidity result for area measurements, by analogy with Gortler, Healy and Thurston's theorem for bar frameworks.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in area Regge calculus and effective spin foams | Justifies reconstructing edge lengths from triangle areas on glued triangulations: on generic exactly matched data, one shared edge per neighbouring pair leaves only the global sign | Symmetric or specially quantised configurations may be exceptional; nothing about amplitudes |
| Numerical discrete-gravity and homotopy-continuation users | Each edge is the root of an explicit quadratic, and the four-to-two move has a closed formula, so matching can be cross-checked algebraically | Ill-conditioned near right-angle configurations; tolerances are local |
| Rigidity theorists and algebraic geometers | A generic global rigidity theorem for area measurements with the sign as the only residual symmetry, and an 18-of-20 version of Gaifullin's theorem | Generic statements only; the structure of the exceptional set is open |

## Why the problem matters

Area-based formulations of quantum gravity only describe ordinary geometry when their area variables can be turned
back into a consistent set of edge lengths. A single simplex leaves 64 candidates, and Tuckey's example shows that
even real Euclidean shapes can collide, which looked like a fundamental obstacle. This release shows that the
obstacle is local: once simplices are glued along edges, generic compatible areas fix the metric up to the global sign,
so away from an exceptional set the areas carry the same metric information as the edge lengths. It also tells
practitioners where to be careful, because that exceptional set contains the symmetric backgrounds often used in
calculations.

## How to inspect or reproduce the recorded checks

With Python 3.12 and `pip install -r requirements.txt` (numpy 2.3.5, mpmath 1.3.0, sympy 1.14.0), from the archive
root, run the three commands in the README under `python -O` (about 2.5 minutes on one core), writing to a fresh
results directory, then `python3 -I -B tools/compare_outputs.py results <fresh results directory>`. The exact outputs
must be byte-identical; for the homotopy check the comparison ignores environment fields, requires every residual
below $10^{-40}$, allows a relative difference of $10^{-3}$ in the separation and gap diagnostics, and requires every
match count to agree exactly. GitHub CI on Linux with Python 3.12 reruns the three commands, the comparison and the
negative controls on every push.

## The most valuable next projects

1. **Quantised data.** Which configurations with spin-label areas are exceptional? A search over exactly compatible
   quantised data would show whether the generic statement reaches the data that spin foams actually use.
2. **The exceptional set.** Describe its components, beginning with the equi-area background (176 solutions) and the
   ramification walls such as $q = 2$.
3. **Uniform stability.** A matching tolerance that holds uniformly away from the ramification locus, with explicit
   constants.
4. **Boundary data.** Do boundary areas alone, without interior triangles, determine a bulk geometry generically?

## What is in the evidence package

The paper (LaTeX source and PDF, 11 pages); `code/certificate.py` (exact certificate, standard library),
`code/independent_derivative_check.py` (SymPy) and `code/homotopy_check.py` (NumPy and mpmath) with their outputs in
`results/`; `tools/compare_outputs.py` and `tools/negative_controls.py`; `requirements.txt`; `refs.bib`; `AI_INDEX.md`;
`PRIOR_ART.md`; `RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`;
`LICENSE.md`; `MANIFEST.sha256`; and the CI workflow.
