## Summary

Kendall's tau (τ) and Spearman's rho (ρ) are the two standard ways to measure, from ranks alone, how strongly two
quantities move together. In practice ρ is usually about one and a half times τ, and much work has gone into
explaining when 2ρ lies below 3τ and when above.

Take a random sample and look at two of its **order statistics**, say the 2nd smallest and the 5th smallest value.
They are dependent simply because they come from the same sorted sample. Order statistics are the textbook model for
dependence created by sorting: component lifetimes in reliability, record values, extremes. In 2005 Yung-Pin Chen
asked two questions about such a pair: does 3τ ≥ 2ρ always hold, and does the gap 3τ − 2ρ shrink as the two ranks
move apart, so that the smallest and largest values give the smallest gap?

This release answers both questions, in strict form: **yes, and yes**. The reason is a new identity:

> **3τ − 2ρ is a probability: the chance that three independent samples never overlap.**

More precisely, draw three independent samples of the same size and, for every pair of consecutive ranks between the
two chosen ones, look at the interval each sample spans between those ranks. The gap 3τ − 2ρ equals the probability
that, at every step, the three intervals are pairwise disjoint. A probability of a possible event is positive, and
adding more steps (widening the rank interval) adds more conditions, so the gap shrinks.

For the smallest and largest values the same probability, multiplied by a simple count, is the number of ways to fill
a staircase-shaped grid of cells (a *truncated shifted strip*) with the numbers 1, 2, 3, … so that rows and columns
increase. This links the statistics question to an open counting problem: the paper proves that these counts obey
recurrence relations for every number of rows, and proves a conjectured growth formula for five rows.

The results are exact statements about samples of independent values from one continuous distribution.

## Summary for specialists

Let X₍₁₎ < … < X₍ₙ₎ be the order statistics of n independent draws from a continuous distribution, and let τᵢⱼ, ρᵢⱼ
be the population Kendall and Spearman correlations of X₍ᵢ₎ and X₍ⱼ₎ (they do not depend on the parent distribution).
Write Gᵢⱼ = 3τᵢⱼ − 2ρᵢⱼ.

- **Theorem A(a), Theorem 2.3.** Gᵢⱼ = P(E₃(i, j)), where E₃(i, j) is the event that three independent uniform
  samples of size n have pairwise disjoint intervals between their r-th and (r+1)-st order statistics for every
  r = i, …, j − 1. More generally the m-th signed concordance functional Bₘ (the mean sign of a random rank
  permutation of m rows; B₂ = τ and, by Daniels's identity, B₃ = 3τ − 2ρ) equals P(Eₘ(i, j)) for every m ≥ 2.
- **Theorem A(b).** If [i, j] is properly contained in [i′, j′], then G_{i′j′} < Gᵢⱼ. The extremes (1, n) are the
  unique minimiser; at n = 6 the smallest gap is 883/714714.
- **Theorem A(c).** (3τ − τ^{3/2})/2 ≤ ρ < (3/2)τ and ρ ≤ 2τ − τ²; the constant 3/2 cannot be lowered uniformly in n.
- **Theorem A(d), Corollary 4.3, Theorem 5.1.** ρ₁ₙ/τ₁ₙ increases strictly in n, and
  ρ₁ₙ/τ₁ₙ = 3/2 − 3/(16n²) − 9/(32n³) + O(n⁻⁴).
- **Total positivity (Propositions 3.1, 3.3, Remark 3.2).** Bₘ is an integral of an m × m determinant, so any
  density totally positive of order m has Bₘ ≥ 0; in particular TP₃ gives 3τ ≥ 2ρ. TP₂ does not suffice: a 3 × 3
  grid density has 3τ − 2ρ = −24/41³ and ρ/τ ≈ 1.5017. The order-statistic density is TP₃, which also yields the
  Fredricks–Nelsen sufficient condition, so the *weak* inequality Gᵢⱼ ≥ 0 is not new in substance.
- **Theorem B (shifted strips).** Let g_{m,n} count standard Young tableaux of the truncated shifted strip with m
  rows of n cells (OEIS A181197, A181198, A181199 for m = 3, 4, 5). Then
  (a) g_{m,n} = (mn)!/(m!(n!)^m) · P(Eₘ(1, n));
  (b) Σₙ g_{m,n} zⁿ is the complete diagonal of an explicit rational series in m variables, so g_{m,n} satisfies a
  linear recurrence with polynomial coefficients; in particular A181198 and A181199, listed by Kauers and Koutschan
  as open even for D-finiteness, are D-finite;
  (c) with M = m(m − 1)/2 and Φₘ = ∏_{r<m} r!,
  g_{m,n} = √m Φₘ / ((2π)^{(m−1)/2} 4^M) · m^{mn} n^{−(m²−1)/2} [1 + (m² − 1)²/(12mn) + O(n⁻²)].
  For m = 5 this is Kotěšovec's conjectured 9√5 · 5^{5n}/(2^17 π² n^12); for m = 4 it gives
  3√2 · 4^{4n}/(2^11 π^{3/2} n^{15/2});
  (d) for rows with arbitrary fixed nondecreasing offsets the generating function is again a rational diagonal, and
  the normalised counts decay like a positive rational constant times n^{−M}.

Theorem B(b) proves that recurrences exist; it does not certify the particular recurrences conjectured by Kauers and
Koutschan.

## Technical account

**From correlations to signs of permutations.** Draw m independent copies of the pair (X₍ᵢ₎, X₍ⱼ₎). Ranking the copies
by their first coordinates and by their second coordinates gives a permutation π of m items, and Bₘ = E[sgn π]. For
m = 2 this is Kendall's τ; for m = 3, Daniels (1950) showed that the mean sign equals 3τ − 2ρ (Lemma 2.1). Because only
ranks matter, the parent distribution can be taken uniform.

**The sign-reversing swap (Theorem 2.3).** Pool the mn values of m independent samples and record only which sample
each value came from, in increasing order. This gives a random word with n copies of each label. At each rank r
between i and j, order the samples by their r-th values. On the event Eₘ(i, j), where the intervals between
consecutive ranks never overlap, the order cannot change from one rank to the next, so π is the identity and the sign
is +1. Outside the event, find the first step where two neighbouring intervals overlap and exchange the tails of those
two samples from that point on. This is a bijection on words that swaps two entries of π and so flips the sign; paired
words cancel. What survives is exactly the non-overlapping event, so Bₘ = P(Eₘ(i, j)). The use of signed sums to
count non-intersecting configurations goes back to Karlin and McGregor.

**Consequences.** Positivity follows by placing whole rows in disjoint subintervals of (0, 1). Enlarging the rank
interval adds disjointness tests, and an explicit configuration that passes the old tests but fails the new one gives
strict decrease. The bounds in Theorem A(c) follow from writing the event as an average of products of pairwise
indicators (Lemma 2.4).

**Determinants (Section 3).** Bₘ is an integral of a determinant of the bivariate density, which is why total
positivity of order m forces Bₘ ≥ 0. The order-statistic density is totally positive of every order, which recovers
the weak inequality a second way and shows that the Fredricks–Nelsen condition holds. An explicit 3 × 3 grid density
that is TP₂ but has 3τ − 2ρ = −24/41³ shows that order two is not enough; it also breaks the 3τ/2 upper bound of the
Hutchinson–Lai inequality inside the TP₂ class.

**Ranks near the two ends (Sections 4–5).** When one rank stays a fixed distance from the bottom and the other a fixed
distance from the top, Bₘ decays like an explicit constant from Selberg's integral (DLMF 5.14.5) times a power of n,
with a second-order term derived in Appendix A. With m = 3 at the extremes this gives the expansion of ρ₁ₙ/τ₁ₙ. Strict
monotonicity is a two-sided induction on Sun's and Chen's exact recurrences (Theorem 5.1).

**Shifted strips (Sections 6–7).** At the extremes, the words in which the m samples never overlap correspond exactly
to standard Young tableaux of the truncated shifted strip (Lemma 6.1). Expanding the determinant formula gives the
generating function as the diagonal of a rational series, and diagonals of rational series are D-finite (Lipshitz's
theorem), so recurrences exist (Theorem 6.2). An asymptotic analysis of the same integral gives the two-term
asymptotic (Theorem 6.3), and an exact finite double sum (Proposition 6.4) gives exact counts. For fixed row offsets,
a fixed boundary poset at each end is separated from the long middle, which is handled by the same determinant method
(Theorems 7.1, 7.2); for offsets (0, 1, 3), for example, the boundary constants are 7/72 and 1/12.

## Evidence, assurance and limitations

- **Proof status.** Written proofs. Six Python scripts check the results on finitely many instances, in exact
  integer or rational arithmetic unless stated: τ, ρ and 3τ − 2ρ for the extremes up to n = 6 and every pair at n = 6
  (Table 1), the event identity by literal enumeration of pooled words and by two independent path recursions, the symbolic identities of
  Appendix A and the recurrences, exact strip counts g_{4,50} and g_{5,50}, direct counts for ten offset vectors,
  exact boundary constants, the 3 × 3 grid example and 2646 bordered minors, and the second-order constants 16/9,
  75/16 and 48/5 (by Richardson extrapolation in 60-digit arithmetic). The computations are checks; no theorem depends
  on them.
- **Assurance.** Internal AI-assisted review only: a combined Claude review in five roles (editor, proof rigour,
  domain and literature, perspective, devil's advocate) with its own recomputation of every load-bearing constant, a
  clean replay, one revision round with extensions, and a verification re-review with a proof audit of every new and
  rewritten argument. None found a proof or numerical error. Credits were corrected after Schmitz (2004), Li and Li
  (2007), Daniels (1950) and Lipshitz (1988) were read. No Astra/Codex review ran. This is not peer review,
  independent reproduction or formal verification.
- **Replay.** The publisher reran all seven runs from a fresh copy under `python -O`: every output byte-identical,
  and changing one expected boundary constant (7/72 to 7/71) makes the check fail. GitHub CI on Linux reruns them with
  exact comparison, apart from a declared 1e-4 tolerance on the three 60-digit floating-point lines.
- **Limitations.** The weak inequality 3τ ≥ 2ρ is not new in substance: it follows from the Fredricks–Nelsen
  condition with total positivity. D-finiteness is an existence statement; the specific recurrences conjectured by
  Kauers and Koutschan are checked on the first 40 terms (A181198, with their closed form) and the first 30 terms
  (A181199), not proved. The asymptotic formulas are for a fixed number of rows and fixed offsets. All results are
  population identities for independent samples from one continuous distribution. The literature search had limited
  scope, and only author versions of Chen (2007) and Fredricks–Nelsen (2007) were read.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Statisticians working on dependence, copulas and order statistics | An exact formula for 3τ − 2ρ as a probability, strict and nested inequalities, and the total-positivity criterion (TP₃ suffices, TP₂ does not) to check which copula models respect Chen's inequality | Population identities for independent samples from one continuous distribution; the weak inequality also follows from Fredricks–Nelsen |
| Reliability and extreme-value modellers | Exact τ, ρ and the rate at which ρ/τ approaches 3/2 for the sample minimum and maximum | Sorting-induced dependence only; not a model for other kinds of dependence |
| Enumerative and algebraic combinatorialists | Rational-diagonal generating functions and explicit growth constants for shifted-strip tableaux, including a proof of Kotěšovec's five-row conjecture | The specific Kauers–Koutschan recurrences remain unproved; asymptotics for fixed m |

## Why the problem matters

The relation between Kendall's τ and Spearman's ρ is one of the oldest questions in rank statistics: the two
measures are used side by side, and inequalities between them tell modellers which dependence structures are
consistent with observed rank statistics. A well-known general conjecture of this kind (Hutchinson and Lai, 1990)
fails in general, so it matters which natural families do satisfy such inequalities and why. Order statistics are
the canonical family of dependence created by sorting. The answer here gives a reason, not just a verification: the
gap is the probability of a concrete event. The same event connects a statistics question to an open problem in
tableau enumeration, and settles D-finiteness for two OEIS sequences.

## How to inspect or reproduce the recorded checks

From the root of the package (under a minute in all):

```
R() { uv run --python 3.12 --with sympy==1.14.0 --with mpmath==1.3.0 python3 -I -B -O "$@"; }
R code/verify.py > results/verify.txt
R code/asymptotic_checks.py > results/asymptotic_checks.txt
R code/fixedshift_checks.py > results/fixedshift_checks.txt
R code/boundary_constants.py > results/boundary_constants.txt
R code/extension_checks.py > results/extension_checks.txt
R code/strip_counts.py 4 50 > results/strip_counts_4_50.txt
R code/strip_counts.py 5 50 > results/strip_counts_5_50.txt
```

Expected: every run exits 0 and `git diff` shows nothing. Table 1 of the paper is printed by `verify.py`. Three
floating-point lines of `extension_checks.txt` may differ in the last digits on other platforms; agreement to 1e-4 is
accepted there.

## The most valuable next projects

1. Certify the conjectured Kauers–Koutschan recurrences for A181198 and A181199 (and their closed form for A181198)
   by creative telescoping on the double sums of Proposition 6.4.
2. Decide whether order statistics satisfy the other Hutchinson–Lai bound, ρ ≥ −1 + √(1 + 3τ); the paper proves only
   the weaker (3τ − τ^{3/2})/2.
3. Find asymptotics uniform in the number of rows, which would connect with Laguerre-ensemble asymptotics.
4. Find out which other dependence orderings the signed functionals Bₘ detect, and whether the identity extends to
   order statistics of non-identically distributed samples.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (18 pages, bibliography inline, AI-use statement at the end) |
| `code/verify.py`, `results/verify.txt` | Table 1; the event identity by word enumeration and two path recursions |
| `code/asymptotic_checks.py`, `results/asymptotic_checks.txt` | Symbolic identities (Appendix A, Sun and Chen recurrences) and 1/n coefficients |
| `code/strip_counts.py`, `results/strip_counts_*_50.txt` | Exact strip counts from the finite sum |
| `code/fixedshift_checks.py`, `code/boundary_constants.py` and outputs | Fixed offsets: direct counts and exact boundary constants |
| `code/extension_checks.py`, `results/extension_checks.txt` | Total-positivity checks, the grid example, second-order terms, Kauers–Koutschan recurrences on exact counts |
| `code/data/` | Two OEIS excerpts (CC BY-SA 4.0, with attribution) |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |

## Credits

Yung-Pin Chen posed both questions (seminar slides, 2005, and his 2007 article, which also gives an alternative proof
of the 3/2 limit, a recurrence and bounds). Daniels (1950) gave the identity B₃ = 3τ − 2ρ. Schmitz (2004) found the
copula of the minimum and maximum, exact τ and ρ, the bounds τ ≤ ρ ≤ 3τ, and observed the 3/2 limit numerically; Li
and Li (2007) proved it. Fredricks and Nelsen (2007) gave the sufficient condition from which the weak inequality also
follows. Sun (2017) introduced the truncated-shifted-strip counts and the three-row recurrence; Kauers and Koutschan
(2023) recorded the four- and five-row cases as open and conjectured their recurrences; Kotěšovec recorded the
asymptotics in the OEIS. Lipshitz (1988) proved that diagonals of D-finite series are D-finite.
