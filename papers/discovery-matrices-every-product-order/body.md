## Summary

A study that tests thousands of hypotheses at once, such as genes, advertising variants or arms of a trial, wants to
say how many of its top findings are real. An **e-value** is one way to measure the evidence against a single
hypothesis: when nothing is going on, its average is at most one, so a large e-value is evidence that something is.
Vladimir Vovk and Ruodu Wang built the **discovery matrix** on top of e-values. For every r and j it answers the
question "are more than j of my top r findings real?", and the guarantee holds for all of these questions at once,
even though the ranking was chosen after looking at the data. Each entry is a minimum over exponentially many subsets
of hypotheses of a merged e-value, so computing the matrix quickly is a real problem.

When the e-values come from independent or sequential experiments, one good way to merge them is to average the
products of n of them at a time. This average, the elementary symmetric mean $U_n$, rewards many moderate signals much
more than plain averaging does. The best algorithm for it needed work proportional to K² per row for K hypotheses,
and Vovk and Wang asked in print whether a row can be computed in linear time.

Our [earlier release](/releases/linear-time-discovery-matrices/) answered yes for pairwise products (n = 2) and for
mixes of a constant, the average and $U_2$. For triple and higher products it only reduced the question to an unproved
"chord" inequality, and only when every e-value is strictly positive. This follow-up removes both conditions:

> **One fact about averages of products makes every product order linear-time: a discovery-matrix row costs work
> proportional to nK, for every fixed order n, with zeros allowed and no conjecture needed.**

The fact is a **degree-crossing theorem**. Slot extra values into the middle of a sorted list. Then the average of
n-fold products cannot go down while the average of (n−1)-fold products goes up, as long as at least n−1 values sit
above the slot. The n−1 cannot be lowered. The same method works for any mix of two neighbouring orders, but it must
not be applied blindly to arbitrary mixes: for one mix of the average and $U_4$ the fast search returns an entry that
overstates the evidence, about 255 where the correct value is about 248.

## Summary for specialists

Let $e_1\ge\dots\ge e_K\ge 0$ be the sorted e-values and $F_n$ the Vovk–Wang product merging function ($U_n$ for subsets of size
at least n, the plain product for smaller ones, +∞ if any entry is infinite). The discovery-matrix entry $D_{r,j}$ is
the minimum of $F_n$ over index sets with at most j of the top r hypotheses outside them.

- **Theorem 2.2 (main result).** For every n ≥ 1 one row of the $U_n$ discovery matrix, raw and regularised, costs
  O(nK) arithmetic operations after sorting, and the whole matrix O(nK²), for all nonnegative inputs including zeros
  and +∞. For fixed n this is O(K) per row, which answers Vovk and Wang's question; the matrix bound matches the size
  of the output.
- **Theorem 3.2 (degree crossing).** For separated lists $A\ge C\ge B$ with $S=A\uplus B$ and $T=A\uplus C\uplus B$, if |A| ≥ n−1
  and |S| ≥ n, then $U_n(T)\le U_n(S)$ implies $U_{n-1}(T)\le U_{n-1}(S)$. The threshold n−1 is sharp (Remark 3.5), and it
  can be dropped whenever $U_n(S)>0$, in particular for strictly positive lists (Theorem 3.4).
- **Theorems 4.1 and 4.2.** The candidate arrays indexed by tail length (core sizes at least n) and by total length
  (all core sizes, with a sentinel completion) are totally monotone, so SMAWK finds all row minima with a linear
  number of evaluations.
- **Theorem 5.1 and Proposition 5.2.** Every mixture $c+\lambda U_{n-1}+\mu U_n$ of adjacent orders works. For
  $(9U_1+U_4)/10$ the array is not totally monotone, and SMAWK returns $D_{5,0}=918581/3600$ (about 255.2) instead of
  346931/1400 (about 247.8), an anti-conservative error.
- **Section 6.** The earlier release's chord inequality (its Conjecture 8.1) remains open. The implication it was
  meant to deliver (the conclusion of that release's Proposition 8.2) is now proved directly, so its conditional
  Theorem 8.3 holds unconditionally. An exact example shows that a single-crossing argument alone cannot give the
  chord inequality.

## Technical account

**The reduction.** Following Vovk and Wang, and the earlier release's Proposition 3.1, each row reduces to a search
over two parameters: a core of the largest e-values kept from the top r, and a tail of the smallest e-values overall.
The candidate value for a core of size a and a tail of size b is $F_n$ of their union, and the row entry is a minimum
over the pairs (a, b) allowed by the column. Evaluated naively this is a quadratic grid per row.

**Why total monotonicity.** SMAWK finds all row minima of an m × k array with O(m + k) evaluations when the array is
totally monotone: if one column beats another in some row, it keeps beating it in every later row. Appending a
common largest value to two candidate sets is what moves from one row to the next, so the property comes down to an
insertion inequality: if adding middle values does not lower $U_n$, adding one more large value cannot reverse the
comparison. Expanding the appended value turns this into the degree-crossing implication between $U_n$ and $U_{n-1}$.

**The idea of the proof.** To compare a list with a longer list that has extra middle values, differentiate the
polynomial whose roots are the longer list's values. By Rolle's theorem the roots of the derivative interlace with
the original roots and form a list of the shorter length with the same symmetric averages, and this list crosses the
shorter list only once (Lemma 3.3). A pair-by-pair transfer that keeps one elementary symmetric polynomial fixed then
shows that the next one can only rise. The proof also uses Newton's inequalities for the
coefficients, recalled with a short proof in Appendix A. The sharpness family in Remark 3.5 has exactly n−2 values above the slot.

**The algorithm.** The total-length method indexes columns by the combined size of core and tail and runs SMAWK on
every row, giving O(nK) per row; each evaluation updates elementary symmetric polynomials of degree at most n in O(n)
operations. A rectangular variant indexes columns by tail length, uses SMAWK for cores of size at least n and a scan
below, and costs O(n²K). In exact mode (Python Fractions) the outputs are exact; the floating-point mode is offered
for speed and is not certified.

**Mixtures.** For $c+\lambda U_{n-1}+\mu U_n$ the same crossing argument goes through because only two neighbouring degrees
interact. For orders further apart it can fail: Proposition 5.2 exhibits a list on which the array for
$(9U_1+U_4)/10$ is not totally monotone, and the minimiser jumps from 4 to 3. The failure persists under a small
positive perturbation and with small intermediate weights on $U_2$ and $U_3$.

**The checks.** All correctness checks use exact rational arithmetic and explicit failure tests, so they also run
under Python's optimised mode.

| What is checked | Scale | Script |
|---|---|---|
| Both implementations against an exhaustive core-and-tail scan | 59,880 rows | `validate.py`, `validate_cardinality.py` |
| Both against a separate enumeration of all subsets | 1,045 matrices, 15,540 entries | same |
| Crossing theorem, equal-length lemma and insertion cases | 61,876 and 22,406 cases | `verify_crossing.py` |
| A separately written audit of the crossing theorem | 47,046 cases, 40 matrices | `audit_boundaries.py` |
| Adjacent-order mixtures | 757,898 comparisons; 24,864 entries against subset enumeration | `extensions.py` |
| Negative control: SMAWK that keeps leftmost ties | disagrees on 1,379 of 3,012 rows | `extensions.py` |

At K = 1,024 and order 64, one row needed 34,187 candidate evaluations with the rectangular method and 4,986 with the
total-length method, out of 262,656 in the full grid (Figure 1 of the paper). These are counts of work, not timings.

## Evidence, assurance and limitations

The results are written mathematical proofs, supported by exact computational checks. They were checked by internal
AI-assisted review only: a combined Claude review panel in five roles, which checked the proofs line by line and
recomputed them independently; three proof audits; one revision round with extensions; and a re-review. The checks
were replayed from a clean copy. No Astra or Codex review took place for this release. This is not external peer
review, independent reproduction or formal verification, and the paper is an unrefereed candidate.

What is not proved or not covered:

- The chord inequality of the earlier release is still unproved; only the implication it was meant to give is proved.
- Which general mixtures of symmetric means work is open; mixtures with a gap of two orders have evidence only.
- The bounds count arithmetic operations, not bit operations. The exact mode is certified; the floating-point mode is
  not.
- The statistical reading needs independent or sequential e-values and an order and weights fixed in advance.
- The literature search had a limited scope, and priority is claimed only within it.

**Credit.** The problem, the discovery matrix and the $U_n$ merging functions are Vovk and Wang's. SMAWK is due to
Aggarwal, Klawe, Moran, Shor and Wilber. The case n = 2 and the mixtures $c+aU_1+bU_2$ are the earlier release's.

## Relationship to earlier work

This release continues [Linear-time rows for quadratic e-value discovery matrices](/releases/linear-time-discovery-matrices/)
(doi:10.5281/zenodo.24264048), which is unchanged. That release proved the case n = 2 and reduced every higher order
to its Conjecture 8.1. This release proves every fixed order without the conjecture and with zeros allowed, recovers
n = 2 by a different proof, and generalises its mixtures to every pair of adjacent orders. The conjecture itself
stays open.

Related work in the paper: Vovk and Wang posed the question (Canadian Journal of Statistics, 2024) and introduced
discovery matrices (Statistical Science, 2023). Hartog and Lei's monotone tail index for e-Holm is the closest
antecedent of the total-monotonicity argument. Dubey and Huo use elementary symmetric polynomials for different
targets, and Vovk's recent work on closed eBH treats the arithmetic mean. For background on e-values on this site, see
[Exact calibration for Gaussian null families](/releases/exact-calibration-gaussian-null-families/).

## Who should care, and why

| Reader | Why it matters |
|---|---|
| Statisticians using e-values for multiple testing | Complete $U_n$ discovery matrices for three or more factors now cost time proportional to the matrix size |
| Authors of e-value software | Two exact reference implementations in standard-library Python, with checks |
| Researchers on symmetric-function inequalities | A sharp degree-crossing theorem for elementary symmetric means, proved by derivative interlacing |
| Algorithm designers | A worked example of total monotonicity from an insertion inequality, and a counterexample marking its limits |

## Why the problem matters

Product merging is the natural way to combine independent or sequential evidence, and higher orders reward many
moderate signals. Without a fast algorithm, the full matrix for K hypotheses costs work proportional to K³, which
puts large studies out of reach in practice. Linear rows make the whole matrix as cheap as writing it down.

## How to inspect or reproduce the recorded checks

From the package root, with uv or any Python 3.10 or later (no packages needed):

```sh
PY="uv run --python 3.12 python3" sh code/run_checks.sh
```

It runs the five exact-check scripts under Python's optimised mode in about a minute and prints
`ALL EXACT CHECKS PASSED`. The rewritten outputs must match the shipped files apart from run times and the
interpreter version. GitHub CI reruns the checks on every push. The benchmark scripts reproduce the cost table and the
figure.

## The most valuable next projects

1. Prove or refute the chord inequality (Conjecture 8.1 of the earlier release).
2. Characterise the mixtures of symmetric means whose candidate arrays are totally monotone, starting with a gap of
   two orders.
3. Find the best dependence on n when n grows with K.
4. Give a certified floating-point mode, for example scaled coefficients with an exact fallback near ties.
5. Answer threshold queries, the smallest j with an entry below a chosen level, faster than whole rows.

## What is in the evidence package

The ZIP holds the paper (LaTeX source and PDF) and its figure, the two implementations, the five checking scripts and
`run_checks.sh`, the two benchmark scripts and the figure script, every recorded output, the bibliography, a
machine-readable index, a prior-art note, the research-gate record, a review summary, a replay receipt, an
environment note, citation metadata, licences and SHA-256 sums. The same files are in the GitHub repository at tag
v0.1.0-candidate.
