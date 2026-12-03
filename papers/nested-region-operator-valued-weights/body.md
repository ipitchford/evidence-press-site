## Summary

In quantum field theory, everything an observer confined to a region of spacetime can measure forms an **algebra** of
observables, and a bigger region gives a bigger algebra. These algebras have no notion of entropy by themselves: they
carry no trace, so there are no density matrices. Recent work on black-hole and horizon entropy repairs this by adding
a clock to each algebra (the **crossed product**), which produces algebras that do have entropies. A generalised second
law for horizons then wants the enlarged algebra of a later horizon cut to sit inside that of an earlier cut, in a way
that respects their entropies.

Faulkner and Speranza showed that this nesting would follow from an **operator-valued weight**: an unnormalised
averaging map from the bigger algebra down to the smaller one, which is allowed to take infinite values. They
conjectured that one exists. Such weights do exist when a gap separates the two regions (the split property), but
nested horizon cuts never have a gap. Faulkner and Speranza asked whether weights exist anyway; Cao, Faulkner and Wang
asked the same for two finite regions whose boundaries touch along part of a sphere, and expected the answer to be yes.
In one-dimensional chiral conformal theories the answer is indeed yes (Weiner).

**This release shows that in higher dimensions the answer is no for flat horizon cuts, and no for touching regions in
conformal theories.**

> **Touching at one point is enough to lose the weight.**

- **A symmetry test.** Suppose a group of symmetries preserves both algebras and the vacuum, and scrambles the bigger
  algebra completely (it acts *ergodically*). Then any weight, even one that ignores the symmetry, would force the
  vacuum's own modular flow to preserve the smaller algebra, and with a common vacuum that happens only when the two
  algebras are equal.
- **Flat horizon cuts admit no weight.** Translations along the edge of a wedge are such a symmetry. So in spacetime
  dimension three or more, no nested pair of wedges with distinct algebras admits a weight, in any local quantum field
  theory, interacting or not. Nested flat (Rindler) horizon cuts are of this kind, so for them the answer to Faulkner
  and Speranza's question is no, in contrast with the chiral case.
- **Finite regions in conformal theories.** A conformal map that sends one point on the edge of a double cone to
  infinity turns the double cone into a wedge. With the split property, two round balls on one time slice admit a
  weight exactly when the smaller closed ball sits inside the larger open ball: tangency at a single point already
  kills it. So do nested double cones whose edges touch, and spherical lenses. This answers the partial-contact question
  of Cao, Faulkner and Wang negatively for conformal theories.
- **One free field.** Infinitely many independent transverse modes destroy the weight unless a single mode already has
  a vacuum-preserving averaging map, which it does not. So the intrinsic algebras of two distinct ordered null cuts
  admit none.
- **Two corrections** to Morinelli, Tanimoto and Wegener (Communications in Mathematical Physics, 2022): their
  identification of null-cut algebras with spacetime algebras needs quadratic growth bounds on the cut, and their
  deformed-wedge identity fails for every nonconstant cut profile with those bounds.

**The idea.** A weight would produce a continuous family of "correcting" unitaries that turn one modular flow into the
other. Averaging them over the ergodic symmetry leaves only a multiple of the identity, so the correction disappears
and the two flows must already agree. Takesaki's theorem then says the averaging map would be an honest
vacuum-preserving conditional expectation, which cannot exist when the smaller algebra is strictly smaller.

What this does not touch: enlarged gravitational algebras (with dressed observers or corner degrees of freedom), and
Faulkner and Speranza's semiclassical generalised second law, which uses relative-entropy monotonicity instead. This is
an unrefereed candidate with internal AI-assisted review.

## Summary for specialists

Let $N\subset M$ be von Neumann algebras, $\omega$ a faithful normal state on $M$, and "weight" a normal faithful
semifinite operator-valued weight $M\to N$.

- **Criterion (Theorem 2.3).** If a group acts on $M$ preserving $\omega$ and $N$, with fixed-point algebra
  $M^G=\mathbb C1$, then a weight exists if and only if the modular groups agree on $N$, if and only if an
  $\omega$-preserving normal conditional expectation exists, if and only if there is a compatible embedding of
  continuous cores (one intertwining the dual actions). The weight itself need not be invariant. If the GNS vector of
  $\omega$ is cyclic for $N$, these hold only when $N=M$.
- **Wedges (Theorem 3.2).** In a local translation-covariant net in its irreducible vacuum representation in dimension
  $d\ge3$, no nested pair of wedges with $\mathcal A(W_2)\neq\mathcal A(W_1)$ admits a weight or a compatible core
  embedding. With Poincaré covariance and the Bisognano–Wichmann property, null shifts give distinct algebras, so this
  includes the half-sided modular inclusions of nested Rindler cuts (Remark 3.3).
- **Conformal nets (Section 4).** With the split property, nested balls $B_r\subsetneq B_R$ on one time slice with
  centres at distance $s$ admit a weight exactly when $s+r<R$; at $s+r=R$ there is neither a weight nor a compatible
  embedding (Theorem 4.3). Nested double cones whose edges have a common point admit neither (Theorem 4.4). The same
  holds for $\mathcal A(D_1\cap D_2)\subset\mathcal A(D_1)$ when the edges share two points and some point of $D_1$ is
  spacelike to every point of $D_2$ (Theorem 4.5), hence for spherical lenses and clipped balls (Corollary 4.6).
- **Free scalar (Sections 5 and 6).** An infinite tensor power has a weight if and only if the one-site inclusion has a
  state-preserving expectation (Corollary 5.1). Hence no weight between null-plane Weyl algebras of bounded patches
  (Theorem 6.1), or between intrinsic algebras of ordered continuous cuts $C_1\le C_2$ unless $C_1=C_2$
  (Theorem 6.2). The spacetime algebra of a cut equals its intrinsic algebra exactly under two-sided quadratic bounds
  (Proposition 6.3, Corollary 6.4), correcting the unrestricted Theorem 3.12 of Morinelli, Tanimoto and Wegener; their
  Proposition 3.13 fails for every nonconstant profile with those bounds (Proposition 6.5).
- **Chiral composition (Theorem A.1).** In a strongly additive split Möbius-covariant chiral net, for a compact set of
  cuts with pairwise lifts, a strictly composing choice of lifts exists exactly when the set is finite.

## Technical account

**The averaging step.** A weight $T:M\to N$ gives, by Haagerup's theorems, a weight $\eta\circ T$ on $M$, with
$\eta=\omega|_N$, whose modular group restricts to that of $\eta$. The Connes cocycle between $\eta\circ T$ and
$\omega$ then gives a continuous family of unitaries $u_t\in M$ that correct one modular flow into the other on $N$.
Lemma 2.2 averages these correcting unitaries over the ergodic symmetry: the symmetry maps solutions of the correcting
relation to solutions, and a mean-ergodic argument puts the scalar $\omega(u_t)1$ in the closed convex hull of the
orbit, so the scalar is itself a solution. Near $t=0$ it is nonzero, and the correction disappears: $\sigma^\omega_t$
already preserves $N$ and agrees with $\sigma^\eta_t$ there. Takesaki's theorem then turns this into an
$\omega$-preserving conditional expectation, which cannot exist for a proper inclusion with a common cyclic vacuum.
The inputs (Haagerup I and II, Takesaki, Yamagami and Pavlov on cores) are classical, and the averaging step is a
standard mean-ergodic argument. What the paper adds is the implication itself: under an ergodic symmetry, any weight,
symmetric or not, forces a state-preserving expectation. The paper reports that it has not found this stated in the
literature.

**Wedges.** Nested wedges are translates with the same null normals (Lemma 3.1), so translations along their common
edge preserve both. In $d\ge3$ the edge has at least one transverse direction. A local observable translated far along
it becomes spacelike to any fixed bounded region, so it converges weakly to its vacuum expectation; this makes the
translations ergodic on the wedge algebra, and the criterion rules out a weight. A chiral net has no symmetry that
fixes both half-lines and acts ergodically, which is why the chiral answer can be positive.

**Finite regions.** A conformal inversion that sends a point on the edge of a double cone to infinity turns the double
cone into a reflected wedge, and Lemma 4.1 transports the algebras along a regular path of conformal maps. In standard
position the nested double cones with touching edges are exactly

$$D=D(p'/\alpha,\,q'/\beta),$$

with $\alpha,\beta\ge1$ and $(\alpha,\beta)\neq(1,1)$ (Theorem 4.4). They become nested wedges, so the wedge theorem
applies; internally tangent balls are the case $\alpha=\beta$. A lens becomes the intersection of two wedges inside one
of them, and dilations about a common edge point supply the ergodic symmetry. For balls with a positive gap, the split
property supplies a type I factor between the two algebras and Haagerup's results give a weight, which is why the
boundary between the two cases is exactly tangency.

**Free fields.** For a free scalar the null-plane algebras of a bounded patch factor into infinitely many independent
transverse modes, each a copy of a chiral current inclusion. Both one-mode algebras share a cyclic and separating
vacuum and differ, so there is no vacuum-preserving expectation at one site, and Corollary 5.1 shows that infinite
repetition then destroys every weight. A four-level example (Section 7) illustrates the loss of overlap in one finite
regulator (the nonexistence statement itself is Corollary 5.1, not a limit). The largest overlap between the reference
vector and its image under a correcting unitary, for $k$ sites, is

$$Q_k(t)=\Big(\tfrac14\sqrt{10+6\cos(t\log 3)}\Big)^{k},$$

which equals $1/2$, $1/4$ and $1/8$ for one, two and three sites at $t=\pi/\log3$.

## Evidence, assurance and limitations

- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles; an AI-assisted
  adversarial review of the original manuscript by Codex (gpt-6-astra); one revision round with bounded extensions
  (all nested wedge pairs, edge contact in any position, two common edge points, the deformed-wedge failure); a Claude
  re-review with a proof audit and two Codex (gpt-6-astra) proof audits, whose correctness items were all applied.
  The classical inputs were checked against the original papers: Haagerup I and II were read by Codex and by the lead;
  Takesaki (1972) was read by Codex only, and the lead relies on Codex's reading of it. Not peer reviewed; no
  independent reproduction; no proof-assistant formalisation.
- **What the computations check.** The theorems rest on their written proofs. Supplementary scripts check the
  coordinate geometry of Section 4 in exact rational arithmetic: 10,920 ball and 3,640 lens membership checks; 9,816
  tests for double cones with a common future tip; 1,371,573 exact checks of the edge-contact classification (its
  sufficiency direction, sampled); and 1,762,260 exact checks over 40 random pairs of double cones whose edges share
  two points (generic pairs only, 214 sampled points). A fourth script compares the overlap formula of Section 7 with a
  direct singular-value computation for one to five sites (floating point, tolerance $10^{-12}$). None of the scripts
  tests an operator-algebraic statement.
- **Replay.** All four checks were replayed by the publisher from a fresh copy under `python -O` (CPython 3.12.11),
  with every output matching the archived results; GitHub CI reruns them on Linux. Two negative controls (a changed
  overlap formula; a changed translation vector) are rejected. This is producer replay, not independent reproduction.
- **Scope.** The results concern the undressed quantum-field algebras and core embeddings that respect the dual action,
  which is the structure Faulkner and Speranza's construction uses. Enlarged gravitational algebras (dressed
  observers, corner degrees of freedom) and embeddings that shift or rescale the dual action are not covered. The
  finite-region results assume global conformal covariance, and Theorem 4.3 also the split property; the wedge theorem
  needs only a local Poincaré-covariant net in dimension three or more; the null-cut results are for one free scalar of
  any mass.
- **Not proved.** Massive or interacting theories on finite regions; double cones meeting only along null generators;
  horizons with compact cross-sections (black holes, de Sitter). Faulkner and Speranza's semiclassical generalised
  second law, which uses relative-entropy monotonicity, is untouched.
- **AI use.** The paper was produced with substantial AI assistance (statement at the end of the appendix).

## Relationship to earlier work

Faulkner and Speranza (2024) proposed the operator-valued weight as the route to nested crossed products (Section 6)
and posed the general question for half-sided modular inclusions (p. 60 of arXiv v2). Cao, Faulkner and Wang (2025)
proved existence across a positive gap and for an annulus sharing the whole outer boundary, and asked about partial
contact (Section 3.4). Weiner's thesis gives the positive chiral answer (Theorem 4.2.6, Corollary 4.3.2); the wedge
theorem shows that the higher-dimensional answer for flat cuts is different. The criterion combines classical results:
Haagerup's theory of operator-valued weights (I: Proposition 2.3, Theorem 4.7(1), Remark 2.4; II: Theorem 5.1,
Corollary 5.12, Theorem 5.9, Theorem 6.13), Takesaki's theorem on state-preserving expectations (Section 3), and
Yamagami's and Pavlov's description of weights through continuous cores. The conformal-net input is from Brunetti,
Guido and Longo. Morinelli, Tanimoto and Wegener (2022) supplied the direct-integral description of null cuts used here;
two of their statements are corrected. Kirklin's dynamical cuts and Chandrasekaran and Flanagan's corner degrees of
freedom (2026) change the algebras being compared, a different route that these results do not cover.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on gravitational algebras and the generalised second law | Check, before relying on one, whether an operator-valued weight between nested horizon or region algebras can exist | Undressed algebras and dual-action embeddings only; enlarged algebras are not covered |
| Operator algebraists | A short symmetry criterion linking weights, state-preserving expectations and core embeddings | The inputs are classical; the averaging step is standard once they are combined |
| Algebraic quantum field theorists | Tangency, edge-contact and lens results for conformal nets; corrected null-cut identifications | Finite-region results assume conformal covariance; null-cut results are for one free scalar |
| Students of modular theory | A worked route from a physical question to Haagerup's and Takesaki's theorems | Unrefereed candidate |

## Why the problem matters

Entropy arguments for horizons increasingly rest on type II algebras built from crossed products, and a generalised
second law in that language needs the algebras of successive cuts to nest compatibly. An operator-valued weight was
the proposed mechanism. Knowing that it cannot exist for flat horizon cuts in three or more dimensions, or for
touching regions in conformal theories, tells researchers where that mechanism fails and that such arguments need a
different construction, such as enlarged algebras.

## How to inspect or reproduce the recorded checks

From `code/` in the package, with Python 3.12, NumPy 2.5.5 and Matplotlib 3.11.2 (about six minutes in total, almost
all of it `edge_contact.py`):

```sh
P() { uv run --python 3.12 --with numpy==2.5.5 \
  --with matplotlib==3.11.2 python3 -I -B -O "$@"; }
P check_contact.py         # 10,920 ball, 3,640 lens checks
P geometry.py --no-figure  # 9,816 point and displacement tests
P overlap.py               # 0.5 0.25 0.125 0.0625 0.03125
P edge_contact.py          # 1,371,573 and 1,762,260 checks
```

Compare each output with the file of the same name in `results/`, ignoring its final line (the producer's recorded
command and run time). Every script exits non-zero on failure, also under `python -O`.

## The most valuable next projects

1. Horizons with compact cross-sections (black holes, de Sitter): establish the vacuum-preserving direct-integral
   identification that would let the mode argument apply.
2. Massive or interacting theories on finite regions.
3. Double cones that meet only along null generators.
4. Enlarged gravitational algebras: decide whether dressed observers or corner degrees of freedom restore a nesting
   compatible with the dual action.

## What is in the evidence package

- `paper.pdf` and `paper.tex`: the paper (18 pages); `contact.pdf`: Figure 1.
- `code/`: the four checks (`check_contact.py`, `geometry.py`, `overlap.py`, `edge_contact.py`) and the figure
  script `contact.py`.
- `results/`: archived outputs of the four checks.
- Records: `README.md`, `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `PRIOR_ART.md`, `RESEARCH_GATES.json`,
  `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`, `LICENSE.md`, `requirements.txt`,
  `MANIFEST.sha256`, and the CI workflow.
