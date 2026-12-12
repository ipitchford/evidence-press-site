## Summary

**The picture.** In a tokamak or a stellarator, the pressure of the hot plasma is held in balance by the magnetic field. The standard design picture is that the field lines lie on a family of nested, doughnut-shaped surfaces that shrink to a closed central line, with the pressure constant on each surface. On each surface the field lines wind around with a fixed average twist, the *rotational transform* ι: the number of turns the short way round per turn the long way round. Equilibrium codes such as VMEC and DESC build this nested structure in from the start.

**The question.** With a continuous symmetry, as in an idealised tokamak, such smooth nested equilibria exist in abundance. A stellarator has no such symmetry. In 1967 Harold Grad asked whether smooth nested equilibria with nonconstant pressure can exist at all without symmetry. Grad argued that they should be exceptional: on surfaces where the twist is a fraction, field lines close on themselves, and resonances are expected to produce singular currents or magnetic islands. The question is still open. Burby, Cho and Ruth (2026) stated a weakened version: for generic wall shapes and generic prescribed profiles, smooth nested equilibria should fail to exist.

**What this release shows.** The paper proves a version of that statement in which the profiles are fixed first.

> **Theorem 1.** There is a set 𝒢 of irrational numbers, dense on the line, with the following property. Choose the twist at the wall from 𝒢, and fix any smooth pressure and twist profiles with that edge value, both of which change at the wall. Then almost every smooth wall shape near any given torus cannot hold a smooth nested equilibrium with exactly those profiles, not even in an arbitrarily thin layer just inside the wall.

> **Corollary 2.** Turned around: for almost every wall shape, the profile pairs that such a wall can carry form an exceptional set.

**What "almost every" means here.** It is a topological notion, not a probability. A set is *meagre* if it is contained in a countable union of closed sets with no interior, and *residual* if its complement is meagre. By the Baire category theorem a residual set is never meagre, so residual properties are typical in this topological sense. A residual set of numbers can still have total length zero, and 𝒢 may be chosen so. No specific twist value, such as one a designer would pick, is shown to belong to 𝒢; no rational value is decided.

**How 𝒢 is built.** The proof works by finite tests. For each of countably many tests, and for each fraction m/n, the test succeeds on a short interval of edge values just to the right of m/n. The union of these intervals is open and dense. 𝒢 is the intersection over all tests, with the fractions removed: still dense, but possibly of total length zero (Figure 1, bottom panel).

**What is not settled.** The result says nothing about equilibria with magnetic islands or current sheets, with stepped or finite-regularity pressure, with slightly different profiles, or computed only to finite accuracy, and nothing about the accuracy of any equilibrium code. Profiles with no pressure change or no twist change at the wall are not covered. The exceptional walls depend on the profiles. Grad's question for any specified edge value, and the question of existence for generic data, remain open.

## Summary for specialists

Magnetohydrostatics $(\nabla\times B)\times B=\nabla p$, $\nabla\cdot B=0$ in a solid torus, $B\cdot n=0$ on the wall. Profiles $p(r)$, $\iota(r)$ on $[-a,0]$ in $r=\Phi-\Phi_b$, physical toroidal flux$/2\pi$ minus its wall value; collars are straight (Hamada) charts (P1): $B=b(r)(x_\phi+\iota(r)x_\theta)$, $|\det Dx|=1/b$, $b>0$.

- **Theorem 1.** There is a dense $G_\delta$ set $\mathcal G\subset\mathbb R$ of irrationals such that for every $\gamma\in\mathcal G$ and all smooth $(p,\iota)$ on $[-a,0]$ with $\iota(0)=\gamma$, $p'(0)\ne0$, $\iota'(0)\ne0$, a residual set of walls in the $C^\infty$ normal-graph topology near any smooth embedded torus admits no smooth equilibrium on an inward collar of positive width satisfying (P1). Collar width, angular chart, marking and $b$ are unrestricted; no continuous dependence of solutions on the wall is assumed. $\mathcal G$ may be taken of measure zero and invariant under changes of marking. The residual set of walls may depend on $(p,\iota)$.
- **Corollary 2** (Kuratowski–Ulam, Appendix A). The set of $(p,\iota,h)$ for which the graph of $h$ bounds such a collar is meagre in $\mathcal P\times\mathcal W$; hence there is a residual $\mathcal W_0$, independent of the profiles, on which the admissible profile pairs are meagre in $\mathcal P$.
- **Theorem 5.** At a rational edge, the linearized wall traces have infinite codimension.
- **Lemma 4** (moving endpoint). When the edge is moved to $m/n+\delta$, the exceptional positions at which the reduced resonant problem has a zero-trace bounded solution are isolated off the poles; the proof uses conservation of a pairing (P2) and a $2\times2$ residue matrix of trace $-1$.
- **Proof of Theorem 1** (Section 9). Band and localized estimates off a compact countable exceptional phase set $\mathcal B$; an additive phase calculus confining nonlinear products to finite sum sets $\mathcal S_j$; a slice and volume count over finitely many chart classes (the finite test, P.6); then a Baire category argument (P.1) in which $\mathcal G$ is fixed before the profiles and each profile pair activates a countable test through its own finite bounds.
- **Conditional results** at a rational edge: Propositions 3 and 4 under a quantitative shear bound (R1), and Conditional propositions 6 and 7 under a half-line condition. These are not hypotheses of Theorem 1.

## Technical account

![A flow chart of the proof. Left column, from top: straight chart (P1), Section 2; linearized problem (R2), weak form, Section 4; frozen system (G1) with passage, trace and band lemmas, Section 6; Theorem 5, infinite codimension at a rational edge. Middle column, shaded as specific to the irrational edge: moving endpoint lemma (P.2), exceptional offsets isolated; band and localized estimates off B, (P3a) and (P4c); phase masks, sum sets S_j, iteration (P8) to (P15); slices and volume (P.6), the finite test; Baire category (P.1); Theorem 1, which leads to Corollary 2 (Kuratowski–Ulam). Right column: chart classes, Taylor grid, volume ratio (F.1 to F.5), Section 5; corrected momentum (N3), chart differences, Section 7; angular suppression, radial bounds, localization (J), (L), Section 8. Below, a number line from 0 to 1 with ticks at 1/4, 1/3, 1/2, 2/3 and 3/4 and shaded intervals just to the right of these and other fractions; the caption reads: G is the intersection over all tests of U_test minus the rationals, a dense G-delta set, possibly of measure zero, that contains no rational.](/assets/figures/nested-equilibria-generic-walls-structure.png "Figure 1 of the paper. Top: logical structure of the proof. Shaded boxes are the steps specific to the irrational edge (Section 9); unshaded boxes are developed at a rational edge in Sections 2–8. Bottom: schematic of the construction of 𝒢 in P.1. For each of countably many finite tests the edge values just to the right of each rational, within a distance that depends on the test and on the rational, are good; 𝒢 is the intersection over all tests, with the rationals removed. Interval lengths are illustrative only.")

**From physics to a chart.** Force balance makes both $B$ and the current $J$ tangent to the pressure tori, and $[B,J]=0$. Two commuting independent fields on a torus give straight coordinates, so every collar of regular pressure tori carries a chart of the form (P1). At a rational wall transform the analysis passes to angles adapted to the closed wall orbits, and equilibrium is equivalent to a transport equation (W2) for the tangential part of the radial derivative of the chart, with a closedness condition at the wall.

**At a rational edge.** Linearizing the wall problem gives a resonant system whose reduced "frozen" form (G1) has its endpoint at a pole for every transverse frequency. Passage, trace and band lemmas for this system lead to Theorem 5: the linearized wall traces have infinite codimension. On its own this does not exclude nonlinear solutions; Sections 4–8 obtain exclusion only under an extra quantitative bound (R1) or a half-line condition, and those results are marked conditional.

**Moving the edge off the rational.** If the edge transform is $m/n+\delta$ with small $\delta>0$, the position of the endpoint in the same reduced equation depends on the transverse frequency. Lemma 4 shows, by a signed boundary pairing, that the frequencies at which a bounded zero-trace solution exists are isolated, and this works for arbitrary positive magnetic matrices. Products of angular harmonics add their endpoint positions modulo one cell, so the paper discards neighbourhoods of finite sums of exceptional positions; at each finite stage the discarded centres form a compact countable set, and a whole interval of admissible positions remains.

**The finite test and the category argument.** For each reduced rational and all small enough $\delta$, a slice and volume count over finitely many chart classes shows that no single fixed profile pair with edge value $m/n+\delta$, obeying the test bounds, can have admissible walls dense in a given ball of walls. The intervals of good $\delta$ at all rationals form an open dense set for each test; intersecting over countably many tests (comparison walls given by trigonometric polynomials with rational coefficients, rational radii, and integer derivative bounds) gives $\mathcal G$. The order of quantifiers is arranged so that no compactness over the space of smooth profiles and no interchange of "for every profile" and "for every wall" is needed.

**Consistency with known equilibria.** Recent exact solutions are consistent with Theorem 1. Each is a single wall or a finite-dimensional family of walls, which a meagre set may contain, or it violates a hypothesis: constant transform (zero shear), zero pressure gradient, a magnetic null with no finite sheared transform in the prescribed marking, or forced equations.

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 80-page paper, which also contains a claims table, a notation table, a proof map, a dependency table and the order in which constants are chosen. Three scripts check in exact arithmetic what can be computed:

- `frozen_identities.py`: the derivative of the pairing (P2) vanishes identically in an exact Fourier–Galerkin model, and a control with a deliberately wrong sign gives a nonzero derivative; the 2×2 residue matrix of Lemma 4 agrees with a derivation from the equations and has trace −1; the numerical margins of the proof, including 2(39/40)² = 1521/800 > 3/2.
- `linear_example.py`: every residual of the axisymmetric example of Section 4 vanishes identically.
- `profile_checks.py`: the averaged equation, trace and determinant algebra used in F.3.

These checks support the proofs and are not part of them. At release the frozen package was replayed once from a fresh copy on one thread. The three scripts reproduced their recorded outputs, also with Python assertions disabled, and the rebuilt paper matched. Deliberately altered copies of a recorded value and of the paper's residue matrix were rejected. GitHub CI on Linux reruns the three scripts, compares their outputs with the record and checks the Lean file hashes against the recorded build log.

**Who checked what.** The research, proofs and text were developed with AI assistance. Internal checking was AI-assisted: several independent readings, each from a different perspective, examined the proof chain, and a separate adversarial AI audit targeted Theorem 1, Theorem 5 with Lemma 4, and Corollary 2. None found a counterexample or a failing load-bearing step; the audit asked for three repairs, which were made. Every objection and its disposition is in REVIEW.md. Several long analytic estimates have had AI-assisted checking only and need specialist refereeing: the angular suppression (J1), the radial bounds (J6)–(J8) at an offset, (P3a) for M ≫ N and the dyadic commutator (P10). The Lean files formalise the category step, conditional on the analytic finite test; `Rational.lean` also checks the scalar reduction, Schur positivity, Wronskian and determinant algebra of the frozen system (Section 6) and the passage from fixed-width to all-width meagreness, assuming fixed-width meagreness. Nothing else is formalised. The Lean files were not recompiled in this release; their hashes match a recorded build log. None of this is **peer review**.

**Limitations.**

- 𝒢 is a dense G_δ set that may have measure zero and may consist entirely of Liouville numbers. No rational, Diophantine or explicitly given irrational edge value is decided.
- The exceptional walls depend on the profile pair. Corollary 2 gives joint meagreness, but the union of exceptional walls over all profile pairs is not shown to be meagre, and at a residual wall a meagre, possibly dense, set of profile pairs may still be realised.
- The hypotheses p′(0) ≠ 0 and ι′(0) ≠ 0 are required. One reader observed that no step of the frozen analysis divides by the pressure coefficient, but not every use in the nonlinear chain was checked, and no claim is made that the hypothesis can be dropped.
- Only smooth walls, profiles and equilibria with regular nested tori in physical toroidal flux are treated. Islands, current sheets, stepped pressure and finite-regularity solutions are outside the scope.
- The result is a category statement with no quantitative threshold and no direct consequence for the accuracy or validity of any particular numerical equilibrium.
- The proof is long, and the estimates listed above remain the main verification burden.

## Relationship to earlier work

Grad's question goes back to Grad (1967, 1985); the resonance theory of the magnetic differential equation is due to Kruskal and Kulsrud (1958), Newcomb (1959) and Hamada (1962), with later work by Cary and Kotschenreuther, Bhattacharjee and coauthors, and Loizu and coauthors. The weakened conjecture addressed here is stated by Burby, Cho and Ruth (2026), in a paper whose main subject is an elastic modification of the equations. Existence with weaker regularity is known: Bruno and Laurence constructed non-symmetric equilibria with stepped pressure, multi-region relaxed MHD (Hole, Hudson and Dewar; Hudson and coauthors) and fractal pressure profiles (Kraus and Hudson) follow the same route, and Enciso, Luque and Peralta-Salas proved existence of piecewise smooth equilibria. On genericity and rigidity, Enciso and Peralta-Salas showed that Beltrami fields with nonconstant factor are rare, Cardona, Duignan and Perrella proved asymmetry for generic adapted metrics, Constantin, Drivas and Ginsberg obtained flexibility, rigidity and forced quasisymmetric equilibria, and Pfefferlé, Noakes and Zhou proved rigidity under smooth ideal motion near resonant surfaces; that obstruction concerns a path from a given equilibrium, whereas Theorem 1 concerns independently chosen solutions at each wall. Recent exact solutions (Landreman; Issan, Citrin, Landreman and Tracey; Gómez-Serrano, Liehr and Taylor; Enciso, Peñafiel-Tomás and Peralta-Salas; de Lacy and Sato; Sengupta and coauthors) are each a single wall or finite family or fail a hypothesis, as above. The comparison rests on searches of limited scope up to 12 December 2026, and the paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts working on Grad's question and magnetohydrostatics | A category nonexistence theorem for fixed sheared profiles, with a moving-endpoint lemma and a phase calculus that may transfer to other resonant problems | No specific edge value is decided; 𝒢 may have measure zero |
| Stellarator theorists | A precise sense in which exact smooth nesting with rigidly prescribed sheared profiles is a fragile property of the wall | Says nothing about islands, current sheets, nearby profiles or finite-accuracy equilibria |
| Developers of equilibrium codes | Context for why exact nested solutions with fixed profiles should be expected to fail at a typical wall | No consequence for the accuracy of any particular code is claimed |
| Interested non-specialists | Why "nested surfaces" is an idealisation, and what "typical" means topologically | Unrefereed candidate; only the conditional category step and some frozen-system algebra are formalised |

## Why the problem matters

Stellarator design rests on equilibria computed under the assumption of nested flux surfaces. Whether exact smooth nested equilibria exist for a non-symmetric shape, and for how many shapes, bears on how far that picture can be trusted and on how departures from it (islands, current sheets) should be understood. Mathematically the question has been open since 1967. A theorem that settles a precise generic version, while leaving every specified edge value open, marks where the remaining difficulty lies.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/):

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
bash code/replay.sh                    # Python 3.12, SymPy 1.14.0, mpmath 1.3.0, one thread
```

The replay takes about 6 seconds after the first package download and under 100 MB of memory; it compares every output field except interpreter version lines with the recorded copies in `data/`. `tectonic -X compile manuscript.tex` rebuilds the paper. To rebuild the Lean files, install Lean 4.32.1 and check out mathlib at the commit below, then compare the output with `logs/lean-all.txt`:

```sh
git -C /path/to/mathlib4 checkout 520045ab14e26149ee970e2e617ca04b09bde5d6
bash code/verify-lean.sh /path/to/mathlib4
```

## The most valuable next projects

- Specialist refereeing of the variable-coefficient estimates of Sections 8 and 9, in particular (J1), (J6)–(J8) at an offset, (P3a) for M ≫ N and (P10).
- Decide any specified edge value: a rational, a Diophantine number, or an explicit irrational.
- Remove the hypothesis p′(0) ≠ 0, or show that it is needed.
- Show that the union of exceptional walls over all profile pairs is meagre, or find a residual wall carrying a nonmeagre set of profiles.
- Prove or disprove existence of smooth nested equilibria for generic data without fixing the profiles.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `references.bib` | The paper (80 pages), its LaTeX source and bibliography |
| `code/` | `frozen_identities.py`, `linear_example.py`, `profile_checks.py`, `replay.sh`, `verify-lean.sh` |
| `data/` | Recorded outputs of the three scripts |
| `lean/`, `logs/lean-all.txt` | Lean 4 sources for the conditional category step (`GenericEdge.lean`) and the frozen-system algebra (`Rational.lean`), with their imports, and the recorded build log |
| `README.md`, `REVIEW.md`, `AI_INDEX.md` | Guide, record of internal checking, and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-CC0.txt`, `LICENSE-MIT.txt` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code and Lean sources |
