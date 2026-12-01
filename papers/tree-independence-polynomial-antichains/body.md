## Summary

Take a network of nodes and links. An **independent set** is a group of nodes no two of which are joined by a link.
Counting the independent sets of each size and using the counts as coefficients gives a polynomial, the
**independence polynomial**. Physicists know the same polynomial as the partition function of the hard-core gas, a
simple model of particles that refuse to sit next to each other.

Mathematicians compare two graphs through these polynomials. One way is to compare their largest real roots, a
classical extremal problem. Csikvári used a stronger comparison: one graph sits below another when its polynomial
stays at least as high on the whole stretch of negative numbers from the other graph's largest real root up to zero.
Oboudi conjectured that any two trees with the same number of nodes can always be compared in this way. Beaton and
Cameron found two trees on eight nodes that cannot, built such incomparable pairs at infinitely many sizes, and asked
(their Question 6) whether a single size can hold arbitrarily many trees that are pairwise incomparable.

This release answers that question:

> **Trees that cannot be ranked: from one pair at 8 nodes to exponentially many.**

For every size $n \ge 20$ there are at least $2^{\lfloor (n-4)/16 \rfloor}$ trees on $n$ nodes, each node with at most
three neighbours and all with the same degree sequence, whose polynomials are pairwise incomparable. Every pair of
curves in such a family crosses at the same point, about $-0.1329$, so two fixed evaluation points, one on each side of
it, rank the whole family in opposite orders. Because there are at most $4^{n-1}$ trees on $n$ nodes, the largest such
family grows exponentially, no faster and no slower.

The release also computes the true largest incomparable family for every tree size up to 15 nodes, and up to 17
nodes when each node has at most three neighbours, each value certified exactly. At 15 nodes it is 44; at 17 nodes,
with at most three neighbours, it is 37, against 2 from the construction. So the construction settles the scale of
growth, not its rate.

## Summary for specialists

Write $I(G,x)$ for the independence polynomial and $\xi(G)$ for its largest real root. In the convention of Beaton and
Cameron, $H \preceq G$ when $I(H,x) \ge I(G,x)$ for every $x \in [\xi(G), 0]$; this is a partial order on
independence-equivalence classes (Csikvári's Definition 8.4, written there with the reverse sign). Let $W(n)$ be the
width of the order on classes of $n$-vertex trees and $W_3(n)$ the width on classes of trees of maximum degree at most
three.

- **Theorem 1.** For every $n \ge 20$ and every $m \ge 1$, $W_3(n) \ge 2^{\lfloor (n-4)/16 \rfloor}$ and
  $W_3(16m+1) \ge 2^m$. The antichains can be chosen so that all trees of one order share a degree sequence, and so
  that there is one real algebraic number $\alpha \in (-2/15, -13/100)$, $\alpha \approx -0.1329$, the same for every
  order, at which the polynomials of a family take a common value with pairwise distinct derivatives. Hence
  $W(n) \ge W_3(n)$ and $W(n) = e^{\Theta(n)}$, $W_3(n) = e^{\Theta(n)}$; the elementary upper bounds are $4^{n-1}$
  and $3^{n-1}$ (Lemma 3).
- **Proposition 10.** Two dyadic rationals with $O(n)$ binary digits, one on each side of $\alpha$, rank each family
  in opposite orders, giving short certificates of incomparability.
- **Table 1.** Exact widths: $W(n)$ for $2 \le n \le 15$ and $W_3(n)$ for $2 \le n \le 17$, each certified by an
  antichain and a chain cover of the same size checked in exact arithmetic. The order is a chain for $n \le 7$;
  $W(8) = 2$; $W(15) = 44$; $W_3(17) = 37$.
- **Scope.** The base $2^{1/16} \approx 1.044$ is far from the exact data, whose consecutive width ratios lie between
  1.4 and 1.7 for $12 \le n \le 17$. The growth rate of $W$ and $W_3$ is open.

## Technical account

**The trees.** Fix a 15-vertex tree $Q$ with two marked vertices $a$ and $b$. A family member is a path on $m$ sites;
each site carries a copy of $Q$ joined by an edge at $a$ or at $b$, recorded by a binary word, and the last path vertex
carries a small end tree, the cap. All members of one family have the same number of vertices and the same degree
sequence.

**One crossing point.** Seen from the path, a copy of $Q$ acts like a change of the activity at its site (Lemma 6, a
rooted-product formula proved by conditioning; Law's thesis gives the uniform case). The two attachments differ by
$x^3$ times a degree-seven polynomial $f$, so at the root $\alpha \approx -0.1329$ of $f$ in $[-2/15, -13/100]$
(Lemma 4) every word gives the same polynomial value. Just beside $\alpha$ the attachments differ, so the derivative at
$\alpha$ depends on the word (Lemma 7): it is a weighted sum of the word's digits, with weights from a two-term
recurrence along the path. Two words with different derivatives at a common value give curves that cross there, which
makes the trees incomparable.

**Why a second root.** At $\alpha$ the weights decay by a factor of about 0.265 per step, too slowly to rule out
cancellation. But $f$ is irreducible over the rationals (checked modulo 2: Lemma 8), so it is enough to show that the
weighted sum is nonzero at another real root $\beta \approx -0.466$ of $f$. There each site's influence shrinks by a
factor below 0.009 per step, like the digits of a number written in a base above one hundred, and the first nonzero
digit dominates (the separation lemma, Lemma 9). Caps of one vertex and of every size from four upward keep the cap
parameter in the range the lemma needs (Section 6); the cap also breaks the left–right symmetry of the path, which
would otherwise identify a word with its reversal.

**What is classical and what is new.** The order, the 8-vertex pair, the question and the comparability conjecture
are earlier work (Csikvári; Beaton and Cameron; Oboudi). The zero-free interval used in Lemma 2 is a weaker form of
Shearer's bound (cited via Scott and Sokal). The construction, the common crossing point, the conjugate-root
separation and the exact widths are new in this release, within the searches recorded in the package.

## Evidence, assurance and limitations

- **Proof.** Theorem 1 rests on written proofs (Sections 2–7). The finite numerical claims in those proofs (gadget
  coefficients, signs locating $\alpha$, the mod-2 irreducibility test, interval enclosures at $\beta$, cap responses
  and the separation condition) are checked by three standard-library programs in exact rational arithmetic.
- **Whole-tree checks.** Separately, the programs build 8,670 trees in 136 families (orders 20 through 147 and the
  one-leaf cases) and confirm the common crossing and the reversed rankings on 738,395 within-family pairs. This is
  evidence for the construction at small sizes; the theorem for all sizes rests on the proof.
- **Exact widths.** In the width program floating point only proposes; every chain step and every antichain pair is
  certified by exact root isolation, and a rejected proposal is corrected before the width is accepted.
- **Assurance.** Internal AI-assisted review only: one combined Claude review panel in five roles, one revision round
  with a bounded extension (the exact widths), a re-review and a proof audit of new and rewritten proofs, and clean
  replays with negative controls. No Astra/Codex review took place. This is not external peer review, independent
  reproduction or formal verification.
- **Limits.** The growth base $2^{1/16} \approx 1.044$ is far from the truth suggested by the exact data (roughly 1.6
  per added node); the best growth rate is open. The result concerns one specific order on trees. Unrefereed
  candidate.

## Relationship to earlier work

Beaton and Cameron found the first incomparable pair of trees and posed the question answered here. Oboudi conjectured
that the order is total on trees of each size. Csikvári introduced the order. Law's thesis supplies the rooted-product
identity in its uniform form, and exponentially large families of trees that share one independence polynomial; those
families are a single element of the order, so they do not answer the question. Two related Evidence Press releases
treat different questions about independence polynomials:
[log-concavity for trees of diameter four](/releases/tree-log-concavity-diameter-four/) and
[which numbers are independence roots](/releases/which-numbers-are-independence-roots/).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on graph polynomials and their roots | A negative answer to totality in its strongest form, with an explicit construction and a common crossing point | Concerns one order on trees; unrefereed |
| Researchers on extremal problems for largest roots | Short certificates of incomparability; a conjugate-root separation method that may transfer to other orders | Transfer to other polynomials is an open problem, not a result |
| Anyone testing conjectures about this order | Exact certified widths for small trees as test data | Widths are exact only in the stated ranges |

## Why the problem matters

Orders defined by polynomials let mathematicians track how graph invariants such as the largest root change under
local moves. If the order on trees had been total, or nearly so, every tree size would carry a ranking; this release
shows that rankings fail on an exponential scale, already among trees whose nodes have at most three neighbours.

## How to inspect or reproduce the recorded checks

From `code/` in the archive: `python3 -I -O verify_antichains.py` (about 2 seconds), `python3 -I -O
conjugate_certificate.py` (under a second), `python3 -I -O check_witness_rankings.py` (about 8 seconds), and, with the
pinned packages in `requirements.txt`, `python3 -I -O exact_widths.py --all 2 15 --subcubic 2 17` (about 9 minutes).
The three exact transcripts must match `results/` byte for byte; the widths must match `results/widths.json` in every
certified field, excluding only run time and the count of corrected floating-point proposals. Changing one coefficient
of $f$, or one displayed $q$ bound, makes the program print `CHECK FAILED` and stop. GitHub CI on Linux reruns the
exact checks, a prefix of the width table and the negative controls.

## The most valuable next projects

1. **The growth rate.** Do $W(n)^{1/n}$ and $W_3(n)^{1/n}$ converge, and to what? The exact data suggest a base near
   1.6.
2. **Larger alphabets.** A gadget with three or more attachment vertices sharing one crossing would carry more than
   one bit per site, but the separation argument would need a new idea.
3. **Other orders.** The scheme needs only a rooted-product identity and a two-term transfer recurrence; whether it
   gives large antichains for orders built from other graph polynomials, such as the matching polynomial, is open.
4. **Height and structure.** How long can chains of classes be, and how many classes are there?

## What is in the evidence package

The paper (LaTeX source and PDF); `verify_antichains.py`, `conjugate_certificate.py` and `check_witness_rankings.py`
(standard library, exact); `exact_widths.py` (networkx, NumPy, SymPy; exact certification); their transcripts and
`widths.json`; `tools/compare_widths.py` (comparison policy); `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`;
`RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`;
`MANIFEST.sha256`; and the CI workflow.
