## Summary

In holography, some quantum systems are secretly described by a gravitational spacetime with one more dimension, the
"bulk". The entanglement between regions of the boundary is measured by the areas of minimal surfaces in the bulk.
Because one geometry serves all regions at once, these entanglement entropies obey special linear inequalities, and
finding and proving those inequalities is a central task of the field.

The standard proof is a **contraction map**. Cut the bulk along the minimal surfaces of the left-hand regions and
label every piece by a string of bits, one bit per left-hand term, saying on which side of each surface the piece
lies. A proof is a table saying which right-hand surfaces each piece joins, built so that it never uses more surface
area than the left side provides. In symbols: the table must not increase a weighted Hamming distance between bit
strings.

Many bit strings can never label a real piece: a piece cannot be inside a small region but outside a larger region
containing it, nor inside two disjoint regions. Avis and Hernández-Cuenca showed that a table on the remaining
**realizable** strings already proves the inequality, and such tables are much easier to find. But do the impossible
strings really not matter? Bao and Naskar (2024) observed that they never seemed to matter and left a proof for future
work. Grimaldi, Headrick, Hubeny and Shteyner (2026) asked whether a realizable table extends directly to all strings.
Hippeläinen (2026) showed that some inequalities have proofs only after every coefficient is multiplied by an integer
(the **scale**), and left the least scale on the full set of strings open for several examples.

> **A partial proof extends to the full cube: exactly for equal coefficients, after a bounded rescaling otherwise.**

- **Equal coefficients: the impossible strings are irrelevant.** One explicit "folding" of all strings onto the
  realizable ones turns every realizable proof into a full proof, with no change to any value or to the scale.
- **Unequal coefficients: they can matter, but only by a bounded factor.** An explicit inequality has a realizable
  proof but no full proof at its original scale. Yet a weighted average always works after multiplying everything by
  a bounded integer $D$, the least common multiple of the reduced left-hand coefficients.
- **Published examples.** The six-region inequality $U_6$ has full proofs exactly at the even scales. The seven-region
  facet $F_7$ gets a full proof at four times its coefficients, checked on all 10,485,760 edges of its cube; its
  full-cube scale had been left open. Hippeläinen's superbalanced inequalities with large forced scaling get finite
  full-cube scales.
- **Splitting a repeated term can break a proof,** and with two right-hand terms a lattice theorem of Chandgotia, Pak
  and Tassy repairs it at scale two.
- **A duality and a face test.** Linear-programming duality gives a short independent proof that every valid rational
  graph inequality has a contraction proof after some rescaling, and turns checking a hypergraph map at unrestricted
  hyperedge size into checking cube faces. Of the 24 printed five-party hypergraph maps of Bao, Cheng,
  Hernández-Cuenca and Su, 22 pass at every hyperedge size and two fail on five-word sets; corrected maps are given.

**The smallest example shows the whole idea.** With two left-hand terms where the first region sits inside the
second, the strings 00, 01 and 11 are realizable and 10 is not. With equal weights, send 10 to the value at 01: both
are one step from 00 and from 11. With weights 2 and 1 that choice is too far from 11, but the average of the values
at 01 and 11 works, and introduces the denominator two.

## Summary for specialists

An inequality

$$\sum_l \alpha_l S(I_l) \ge \sum_r \beta_r S(J_r)$$

has distinct left supports $I_l$, distinct right supports $J_r$ and positive coefficients. Following Hippeläinen's
conventions, a real map on a domain $\Omega \subseteq X = \{0,1\}^L$ sends each word to counts
$n_r \in [0, \beta_r]$, with the pins fixed at the occurrence words, and satisfies

$$\sum_r \operatorname{osc}_E n_r \le d_\alpha(E)$$

for every set $E$ of two to $h$ words, where $d_\alpha(E) = \sum_l \alpha_l \operatorname{osc}_E x_l$ ($h = 2$ for
graphs). The realizable domain $\mathcal{A}$ forbids $x_l x_{l'} = 1$ for disjoint supports and $x_l > x_{l'}$ for
$I_l \subsetneq I_{l'}$. $\operatorname{spec}(Q)$ and $\operatorname{spec}_{\mathcal{A}}(Q)$ are the integer scales
$k$ for which $kQ$ has an integer map (at rank two) on $X$ and on $\mathcal{A}$.

- **Theorem 3.1 (extension).** Every real map $f$ on $\mathcal{A}$ extends to a map $F$ on $X$ with the same values
  on $\mathcal{A}$, values in the same box, and the contraction condition for every set of two to $h$ words.
  (a) If all $\alpha_l$ are equal, one retraction $\rho: X \to \mathcal{A}$, independent of $f$ and $h$, gives
  $F = f \circ \rho$. (b) If $\alpha_l = g\,a_l$ with positive integers $a_l$ of greatest common divisor one, put
  $D = \operatorname{lcm}(a_l)$; each $F(x)$ is an average of $D$ values of $f$, so integer $f$ gives values in
  $D^{-1}\mathbb{Z}^R$.
- **Corollary 3.5 (scale transfer).** For rational coefficients,

  $$D\,\operatorname{spec}_{\mathcal{A}}(Q) \subseteq \operatorname{spec}(Q)$$

  $$\operatorname{spec}(Q) \subseteq \operatorname{spec}_{\mathcal{A}}(Q)$$

  so $k_{\min}^{\mathcal{A}} \le k_{\min} \le D\,k_{\min}^{\mathcal{A}}$, with equal spectra for equal left-hand
  coefficients; the same holds for the spectra defined with rank-$h$ maps.
- **Corollaries 4.1–4.3.** For graph maps, $\operatorname{spec}(U_6) = \operatorname{spec}_{\mathcal{A}}(U_6) =
  2\mathbb{Z}_{>0}$ ($U_6$ fails at rank four). The threshold extension of Hippeläinen's scale-one $F_7$ table is an
  integer map for $4F_7$ on $\{0,1\}^{20}$, so $1 \le k_{\min}(F_7) \le 4$. Every superbalanced inequality of
  Hippeläinen's second paper has a finite full-cube scale at most $D$ times its realizable scale; for $C_1$,
  $D = 155{,}610$, $3 \le k_{\min}(C_1) \le 466{,}830$, and every full-cube scale is a multiple of three.
- **Propositions 5.1, 5.2 and Corollary 5.3.** A graph inequality with left coefficients $(1, 2, 1, 1, 1)$ and right
  coefficients $(1, 1, 1)$ has $k_{\min}^{\mathcal{A}} = 1$ and $k_{\min} = 2$. An inequality with left
  coefficients $(2, 1, 1, 1)$ and a scale-one full-cube map has no scale-one map in the fully split presentation. For
  every valid graph inequality with positive integer coefficients and exactly two distinct right-hand terms, the
  fully split presentation of $2Q$ has an integer map (an application of Chandgotia, Pak and Tassy, Thm 4.6 and
  Cor. 4.8).
- **Theorem 6.1 and Corollaries 6.2–6.3.** The sharp constant $\kappa_h$ for rank-$h$ models is a min-max that equals
  a maximum over weighted universal models on the vertex set $X$. At rank two, a rational $Q$ is valid if and only if
  $kQ$ has an integer map on $X$ for some $k$: an independent proof of the existential form of the Bao–Furuya–Naskar
  completeness statement. At unbounded rank a map need only be checked on cube faces. For monogamy of mutual
  information, $\kappa_2 = \kappa_3 = 1$ and $\kappa_h = 4/3$ for $h \ge 4$.
- **Proposition 7.1.** The printed maps $Q_1$–$Q_{22}$ of Bao et al. contract at every rank (15 of them newly
  certified at every rank); $Q_{23}$ and $Q_{24}$ first fail at rank five, each on eight faces by one unit; the
  corrected maps pass all 19,683 face inequalities.

## Technical account

**Idea of the extension.** Start from $c_l = \alpha_l x_l$, so each left-hand term has a reservoir as large as its
coefficient. For every forbidden pair, either cancel equal amounts (disjoint supports) or pour as much as fits into
the larger support (nested supports, $I_i \subsetneq I_j$):

$$(c_i, c_j) \mapsto \big((c_i - c_j)_+,\ (c_j - c_i)_+\big)$$

for a disjoint pair, and for a nested pair

$$c_i \mapsto (c_i + c_j - \alpha_j)_+$$

$$c_j \mapsto \min(c_i + c_j,\ \alpha_j).$$

Each update replaces the two coordinates by two monotone functions of a single combination of them (their difference
or their sum) that add up to it, so neither update increases the total oscillation $\sum_l \operatorname{osc}_E c_l$
over any set of points (Lemma 3.2). In one fixed order (all disjoint pairs first, then receivers by decreasing size)
a single pass leaves the positive supports pairwise intersecting, and whenever a smaller support is still positive the
larger support containing it is full (Lemma 3.3). Other orders fail; the paper gives two counterexamples. Reading off
words by a common threshold,

$$z^t_l(x) = \mathbf{1}\{c_l(x) \ge t\,\alpha_l\},$$

gives realizable words, and

$$F(x) = \int_0^1 f\big(z^t(x)\big)\,dt$$

contracts. With equal weights every update keeps the corners $\{0, \alpha\}^2$, so the threshold does not matter and
$F = f \circ \rho$. With commensurate weights the thresholds change only at multiples of $1/D$, which gives the
denominator.

**What is classical.** The realizable domain is defined by binary clauses, so it is closed under coordinatewise
majority (Schaefer), and Bandelt characterised median graphs as hypercube retracts; part (a) is an explicit retraction
of that kind that contracts every range sum of every arity, not only distances. Part (b) is a fractional retraction in
the spirit of the fractional polymorphisms of valued constraint languages (Cohen et al.). For unequal weights no
retraction need exist: in the two-term example with weights 2 and 1 no realizable word can receive 10. The odd-scale
obstruction for $U_6$ is Hippeläinen's own (Prop. 4.3(iii)); what is new for $U_6$ is the full-cube proof at scale
two. Corollary 5.3 is an application of Chandgotia, Pak and Tassy; McShane's formula gives the explicit map.

**Duality.** For fixed hyperedge weights on the universal model with vertex set $X$, a coarea (threshold) argument
shows that the least weighted total variation of a pinned real map equals the weighted sum of the right-hand min-cuts;
a minimax exchange then identifies the sharp constant. At rank two this yields completeness with rescaling, with an
explicit but astronomically large bound on the scale. At unbounded rank, enlarging a set of words to its smallest
containing face keeps the input cost and can only increase the output cost, so faces suffice, which gives a
programme of size $O(R\,3^L)$.

**Computation.** Hippeläinen's published tables (pinned to a public commit) are the inputs for $U_6$ and $F_7$. The
checks use exact integer or rational arithmetic; floating point is used only by the face programme to propose
candidates, which are then verified exactly.

| Check | Result |
|---|---|
| $U_6$: realizable table | 580 words; 167,910 pairs pass |
| $U_6$: $f \circ \rho$ on the full cube of $2^{23} = 8{,}388{,}608$ words | 96,468,992 edges pass; largest output change 2 |
| $F_7$: threshold extension of the scale-one table (11,046 words) | 10,485,760 edges pass at scale 4; non-integral at 925,345 words |
| Proposition 5.1 obstruction | 24 realizable words; all 6,561 scale-one assignments excluded; scale two passes |
| Proposition 5.2, fully split | scale two: 5,120 edges; scale three: 245,760 edges |
| Five-party maps of Bao et al. | 157,464 face comparisons; $Q_{23}$, $Q_{24}$ fail on eight faces each; corrections pass all 19,683 |

## Evidence, assurance and limitations

- **Assurance.** Internal AI-assisted review only: a five-role Claude review panel; an AI-assisted adversarial review
  of the original manuscript by Codex (gpt-6-astra); a clean replay; one revision round with a bounded extension (the
  $F_7$ full-cube proof); a Claude re-review with proof audit and a Codex (gpt-6-astra) audit of the new and rewritten
  proofs. Every item from both verification reports was applied, and no correctness issue remains open. This is not
  external peer review, independent reproduction or formal verification.
- **Replay.** All nine verifier runs were replayed by the publisher from a fresh copy under `python -O` (CPython
  3.12.11, NumPy 2.3.5, SciPy 1.17.0), with every output byte-identical to the archived results; GitHub CI reruns them
  on Linux and compares byte for byte. Two negative controls (one flipped output bit of a five-party map; one changed
  count in the scale-three table) are rejected. This is producer replay, not independent reproduction.
- **Scope.** The graph results concern static, leading-order holographic states. Results at hyperedge rank above two
  (the five-party maps, the duality at $h > 2$, the monogamy example) concern hypergraph and stabilizer entanglement
  models, which are not holographic. The integer scales concern the form of a proof, not which states obey an
  inequality.
- **Not proved.** $k_{\min}(F_7)$ is only known to lie between 1 and 4: a time-limited constraint search found
  scale-one maps on each of the seven party subcubes (with all eight pins), so there is no local obstruction of the
  $U_6$ kind, but gave no verdict on their union of 11,729 words. $k_{\min}(C_1)$ is only known to lie between 3 and
  466,830. Three or more right-hand terms in the fully split presentation remain open. The separating examples of
  Propositions 5.1 and 5.2 are not known to be facets.
- **AI use.** The paper was produced with substantial AI assistance (statement at the end of Section 8).

## Relationship to earlier work

The question and the conventions come from three sources. Bao and Naskar (2024, Sec. 3.5) used exactly this
presentation and observed the redundancy of unrealizable words; Theorem 3.1(a) proves it for equal coefficients,
Proposition 5.1 refutes it at a fixed scale for unequal ones, and Corollary 3.5 bounds the cost by $D$. Grimaldi et
al. (App. A.1) asked the extension question and supplied the presentation labels used in the paper's Table 1.
Hippeläinen's two preprints supply the count-map conventions, the examples $U_6$, $F_7$ and $C_1$, the odd-scale
obstruction for $U_6$, the restricted tables for $U_6$ and $F_7$ and the open full-cube questions; the first open
question of his second paper (Sec. 10) is answered with a bound. The realizable domain and its validity theorem are
due to Avis and Hernández-Cuenca. Bao, Furuya and Naskar proved completeness for inequalities written with unit
coefficients and stated that it extends once terms may be merged or expanded and all coefficients rescaled;
Corollary 6.2 is an independent proof of that existential form, not a stronger result. The five-party maps audited in
Section 7 are those printed by Bao, Cheng, Hernández-Cuenca and Su (2020).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers searching for contraction proofs by computer | Search only the realizable strings, then extend: unchanged for equal coefficients, at scale at most $D$ times otherwise | The extension may be fractional; $D$ is an upper bound, and the least factor for a given pattern is open |
| Researchers on the holographic entropy cone | Full-cube proofs for $U_6$ and $F_7$; finite scales for superbalanced inequalities; merged-left full-cube maps for results that assume them | Fully split presentations behave differently (Proposition 5.2) |
| Researchers on hypergraph and stabilizer entropy cones | The face test and the corrected five-party maps | These models are not holographic |
| Combinatorialists | An explicit retraction, and a fractional retraction with denominator $D$, onto a median-closed set of the cube | Classical median-graph results are credited; the novelty is the weighted, all-arity form |

## Why the problem matters

Computer searches for contraction maps are the main way new holographic entropy inequalities are proved, and the
full cube grows as $2^L$ in the number of left-hand terms. Knowing that a search on the much smaller realizable domain
loses nothing for equal coefficients, and at most a factor $D$ in the scale otherwise, makes those searches cheaper
without weakening the result, and supplies the merged-left full-cube maps that several structural results take as a
hypothesis.

## How to inspect or reproduce the recorded checks

From `code/` in the package, with Python 3.12, NumPy 2.3.5 and SciPy 1.17.0 (the two full-cube checks take a few
seconds each):

```sh
W() { uv run --python 3.12 --with numpy==2.3.5 \
  --with scipy==1.17.0 python3 -I -B -O "$@"; }
W verify_extension.py --full-u6
W extend_f7.py --output f7_extension.json
W verify_five_party.py
W verify_merged_obstruction.py
W verify_split.py
W verify_reduced_pins.py
W check_examples.py
W face_factor.py examples/mmi_rank4.json
W face_factor.py examples/star.json
```

Compare each output with the file of the same name in `results/`; every script exits non-zero on failure, also under
`python -O`. `COMPUTATION.md` says which check answers which question; `FIVE_PARTY_DATA.md` gives the five-party
encodings and source hashes. The optional $F_7$ constraint search needs OR-Tools and about 25 minutes; only its
"verified" lines are claimed.

## The most valuable next projects

1. Decide whether $F_7$ has an unscaled map on the full cube ($k_{\min}(F_7) = 1$?). A negative answer would give a
   facet without an unscaled full-cube proof.
2. Find the least extension factor for a given coefficient pattern; it may be smaller than $D$.
3. Decide whether every valid graph inequality with integer coefficients has a fully split proof at some scale when
   there are three or more right-hand terms.
4. Decide whether the separations of Propositions 5.1 and 5.2 occur for facets of the holographic entropy cone.
5. Determine $k_{\min}(C_1)$, now known only to lie between 3 and 466,830.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (16 pages).
- `code/`: the exact verifiers, the optional OR-Tools search, example inputs, Hippeläinen's two tables (MIT, with
  `LICENSE-certificate.txt`), `five_party_maps.json` (Bao et al. Tables 5–28, CC BY 4.0, with attribution) and the
  new `split_scale3.tsv` certificate.
- `results/`: archived outputs of every check, including the time-limited $F_7$ searches.
- `COMPUTATION.md`, `FIVE_PARTY_DATA.md`, `requirements.txt`.
- Records: `README.md`, `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `PRIOR_ART.md`, `RESEARCH_GATES.json`,
  `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`, `LICENSE.md`, `MANIFEST.sha256`, and the CI
  workflow.
