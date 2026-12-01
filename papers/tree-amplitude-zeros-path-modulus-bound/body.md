## Summary

Take n points in space. From each point, look towards all the others and record the directions. Around 2001 Michael
Atiyah turned these directions into n polynomials and conjectured that they can never be linearly dependent, whatever
the points. If true, it would give an explicit, elementary construction that physicists wanted, connected with the
spin-statistics question studied by Berry and Robbins. Atiyah and Sutcliffe sharpened the conjecture into an
inequality for a normalised determinant. It was proved for small numbers of points and stayed open for decades; in
October 2026 Eickhoff found configurations of distinct points where it fails.

Joseph Malkoun generalised the construction. Instead of using every pair of points, use only the edges of a network
(a graph). Each edge direction becomes a small complex vector called a spinor; the spinors are combined at every point
and paired along every edge, and the result is one complex number, the **amplitude**. For the complete network, with
every pair joined, it is Atiyah's determinant again. Malkoun conjectured that the amplitude is never zero, that its
size is at least one and, for trees (networks without loops), that its real part is at least one. He proved the tree
version for stars and for chains of up to five points. Trees looked like the safe class, because their edge
directions can be chosen freely.

This release shows where that hope fails and where it holds:

> **Branching cancels; chains cannot.**

- **Trees can have amplitude exactly zero.** A ten-point tree with three branches of two leaves each, drawn in one
  plane, cancels exactly: once the leaves are accounted for, the whole calculation reduces to a $3 \times 3$ table whose only
  two surviving products are 27 and −27. An eleven-point variant has no crossing or overlapping edges, and such zeros
  exist whenever some point has three or more neighbours.
- **Chains never get small.** For every chain (path) of any length, in any position, the amplitude has size at least
  one, and more the more the chain turns; it equals one only for a straight chain. So among trees, "never zero for
  every placement" holds exactly when no point has more than two neighbours.
- **Size and direction separate.** Flat chains have real amplitude at least one. A chain that leaves the plane can
  rotate its amplitude instead: the real part dips to about 0.973 on a thirteen-point chain and becomes negative on a
  fourteen-point helix, even though the size stays at least one (about 26 for the helix).
- **A matrix consequence.** Malkoun's proposed matrix inequality (his Conjecture D) fails for a simple whole-number
  matrix of rank two built from a tree.

## Summary for specialists

For a finite simple graph $G$ and a placement $x$ of its vertices in $\mathbb{R}^3$ with distinct endpoints on every
edge, Malkoun's $G$-amplitude $\mathcal{A}_G(x)$ is obtained by symmetrising the half-edge spinors at every vertex and
contracting each edge with $\omega$; for $G = K_n$ it is a positive multiple of the Atiyah–Sutcliffe determinant. His
conjectures are A: $\mathcal{A}_G \neq 0$; B: $|\mathcal{A}_G| \ge 1$; C: $\operatorname{Re}\mathcal{A}_T \ge 1$ for
every tree $T$; and a permutation-sum matrix inequality D implying C.

- **Theorem 3.1.** A ten-vertex tree of maximum degree three has a planar placement of distinct points with
  $\mathcal{A} = 0$. After eliminating the six leaves, $\mathcal{A}$ is the permanent of

  $$\begin{pmatrix} 3 & 3 & 0 \\ 0 & 3 & 3 \\ -3 & 0 & 3 \end{pmatrix},$$

  whose two nonzero permutation products are $27$ and $-27$.
- **Proposition 3.4 and Theorem 3.8.** An eleven-vertex tree has a zero with no crossing or overlapping edges; for
  every $\Delta \ge 3$ there are trees of maximum degree $\Delta$ with zeros (distinct points on $9 + \Delta$
  vertices, embedded on $10 + \Delta$). Conjectures A, B and C therefore fail on trees.
- **Theorem 5.2.** For every path and every admissible placement,

  $$|\mathcal{A}| \ge \prod_{k} \Bigl(r_k + \sqrt{1 - r_k + r_k^2}\Bigr) \ge 1,$$

  where $r_k$ measures the $k$-th turning angle, with equality exactly for straight paths. **Corollary 5.4:** among
  trees, universal nonvanishing holds precisely when the maximum degree is at most two.
- **Corollary 5.3 and Section 6.** Planar paths have real $\mathcal{A} \ge 1$; a rational thirteen-vertex path has
  $\operatorname{Re}\mathcal{A} \approx 0.973$ (Proposition 6.2) and a rational fourteen-vertex helix has
  $\operatorname{Re}\mathcal{A} < 0$ with $|\mathcal{A}| \approx 26.2$ (Proposition 6.1).
- **Corollary 4.1.** Conjecture D fails for a real integer positive semidefinite matrix of rank two coming from a
  connected tree.

## Technical account

**Messages from the leaves inward.** The amplitude of a tree can be evaluated by eliminating vertices from the leaves
towards a root: each finished branch hands a two-component "message" to its parent (Section 2). Two equal leaves at a
vertex produce a particularly simple message (Lemma 2.1).

**The cancelling tree.** In the ten-vertex tree the root has three branches, each a middle vertex carrying two leaves
in the same direction at different distances. The three branch messages meet at the root, where the amplitude becomes
a $3 \times 3$ permanent; with the directions of Table 1 (radii $1$, $\sqrt{3}$ and $\sqrt{7}$ in the plane $y = 0$) the matrix has rows
$(3, 3, 0)$, $(0, 3, 3)$ and $(-3, 0, 3)$, and its permanent is $27 - 27 = 0$. Separating the two leaves of each branch so the drawing
has no overlaps gives $13821/31250$, about $0.44$, which is nonzero but below one (Proposition 3.3); a slightly different
eleven-vertex tree restores an exact zero with no crossings (Proposition 3.4). Appending a star of leaves multiplies
the amplitude by a positive factor (Lemmas 3.5 and 3.6), which carries the zeros to every maximum degree.

**Why chains cannot cancel.** Along a path the message is updated by a $2 \times 2$ matrix. Each update can only increase the
indefinite "energy" $|A|^2 - |B|^2$ of the message, which starts at one (Lemma 5.1). That gives the floor of one on every
path and the turning-angle product bound. Nothing in the argument controls the phase, which is why the real part can
still turn negative once the path leaves a plane.

**What is classical and what is new.** Transfer-matrix arguments are standard; the definition and Conjectures A–D are
Malkoun's; the complete-graph zeros are Eickhoff's; the first refutation of D is trureturing's. The tree zeros, the
path modulus theorem and degree dichotomy, the failure of C on paths and the rank-two tree matrix are new within the
searches recorded in the package.

## Evidence, assurance and limitations

- **Proofs.** Every universal statement (the path theorem, its corollaries, the every-degree zeros and the
  subdivided-star families) rests on written proofs.
- **Exact checks.** Three standard-library Python programs check the finite claims in exact arithmetic. The main
  checker sums all 1296 vertex placements of the original definition for the ten-vertex tree over $\mathbb{Z}[\sqrt{3}]$ and gets
  exactly zero, and confirms the same zero through the integer matrix of Corollary 4.1. It also checks the separated
  drawing ($13821/31250$), the eleven-vertex embedding certificate, the helix (by recurrence and by the definition) and
  the subdivided-star witnesses. A second program checks the star lemmas, the zeros for maximum degree 3, 4 and 5, the
  thirteen-vertex path and 300 random planar paths. The programs report 130 and 337 explicit checks.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles, an independent
  reimplementation of the amplitude from Malkoun's definition, one revision round with extensions, a re-review and a
  proof audit of new proofs, and clean replays with negative controls. No Astra/Codex review took place. This is not
  external peer review, independent reproduction or formal verification.
- **Limits.** The zeros concern Malkoun's generalisation on trees; they say nothing new about Atiyah's original
  complete-graph problem, which Eickhoff settled. Not determined: the smallest tree with a zero (ten points here);
  which trees always have size at least one (paths and stars do; caterpillars are open); the smallest chain whose real
  part dips below one (between six and thirteen points; a numerical search suggests thirteen). Unrefereed candidate.

## Relationship to earlier work

Malkoun defined the amplitude, posed Conjectures A–D, proved C for stars and short paths, and asked whether the
real-part bound holds for connected graphs. Eickhoff's singular Atiyah configurations gave the first refutation of
Conjectures A and B, for complete graphs, and already answer that connected-graph question in the negative; no
priority is claimed for either. Conjecture D was first refuted by the trureturing project with a complex matrix of
order 45 and rank 30; its perturbation device is reused here. What this release adds is the behaviour on trees: exact
zeros from maximum degree three, a modulus floor on every path, and failure of the real-part bound even on paths,
where the size cannot be small.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on Atiyah's configuration problem and Malkoun's amplitudes | Settles which of Malkoun's conjectures survive on trees; small exact test cases (a ten-point zero, a thirteen-point path, a helix) | Says nothing new about the complete-graph problem; unrefereed |
| Researchers on permanent and tensor-contraction inequalities | A rank-two integer counterexample to the proposed matrix inequality, and a transfer-matrix floor for path contractions | The floor is proved for paths only; caterpillars are open |
| Anyone testing conjectures numerically | Exact witnesses with replayable checks, including zeros that random sampling tends to miss | Finite checks confirm instances, not the universal theorems |

## Why the problem matters

Atiyah's problem asks whether a simple geometric recipe always produces independent polynomials; Malkoun's
amplitudes extend the question to any network and connect it with permanent inequalities. Knowing that branching can
cancel the amplitude while chains never can marks the boundary of what such inequalities can promise, and gives exact
small examples on which future conjectures can be tested.

## How to inspect or reproduce the recorded checks

From the archive root, with Python 3.12 or later and no packages: `python3 -E -s -B -O code/verify.py` (it imports
its sibling module, so not `-I`), `python3 -I -B -O code/check_extensions.py --output out.json` and
`python3 -I -B -O code/verify_nonoverlap.py`. Each takes seconds, prints status PASS and exits 0. The two JSON outputs
must equal `results/verification.json` and `results/extensions.json` exactly (`tools/compare_outputs.py` excludes
interpreter, environment and timing fields, and the programs print none). Replacing one leaf spinor of the ten-vertex
tree makes the exact numerator nonzero and the checker stop with status FAIL. GitHub CI on Linux reruns the checks,
the comparison and the negative controls.

## The most valuable next projects

1. **The smallest zero.** What is the smallest tree with a placement of amplitude zero? Ten points suffice here.
2. **Which trees keep size at least one?** Paths and stars do. Do caterpillars of maximum degree three? The path
   invariant does not extend directly, so a new idea is needed.
3. **The smallest bad chain.** What is the smallest path whose real part falls below one: somewhere between six and
   thirteen points? Is there a cone of directions inside which every path keeps real part at least one?
4. **The matrix inequality in low rank.** Does Conjecture D hold for matrices of rank one, or for real matrices whose
   partitions come from a path?

## What is in the evidence package

The paper (LaTeX source and PDF) with its two figures; `code/verify.py`, `code/verify_nonoverlap.py` and
`code/check_extensions.py` (standard library, exact arithmetic), `code/nonoverlap_certificate.md` and the optional
`code/make_figures.py`; the outputs `results/verification.json` and `results/extensions.json`;
`tools/compare_outputs.py`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`; `RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`;
`REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`; `MANIFEST.sha256`; and the CI workflow.
`verify.py` also checks a seventeen-edge staircase path inherited from the source bundle that the paper does not
discuss.
