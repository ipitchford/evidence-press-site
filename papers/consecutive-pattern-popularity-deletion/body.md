## Summary

Shuffle the numbers $1, 2, \dots, n$ at random, but keep only the shuffles in which every block of three (or four, or
more) neighbouring numbers has an allowed up-down shape. For blocks of three, the shape of $5, 2, 7$ is "down, up",
written $213$; forbidding $123$ removes every shuffle that contains three neighbours in increasing order. In a typical
kept shuffle, **how often does each shape appear, per position?**

These frequencies are called *popularities*. They are the basic local statistics of constrained random orderings, and
they underlie the local limits of random permutations studied by Borga and others. Hassler and Kirgizov worked them out
for 13 of the 18 classes made by forbidding at least two shapes of length three, left 5 open, and asked whether
popularities can be irrational and whether they always converge. They also conjectured a stability rule: if a shape is
already asymptotically absent (popularity zero), forbidding it outright changes nothing.

> **Forbid a pattern that almost never shows up, and every frequency moves: $1/2 \to 1/3$.**

- **The rule fails for blocks of four.** In one class, forbidding a shape of popularity zero moves the popularity of
  the increasing shape from $1/2$ to $1/3$; in a second class, from $1/2$ to $0$. The forbidden shape is rare per
  position, yet it appears in almost every kept shuffle, so removing it removes almost the whole class.
- **The rule holds for blocks of three or fewer,** so four is the smallest block size at which it can fail. For blocks
  of three, every popularity exists.
- **Two open classes are solved exactly.** In one, the popularities are $4/\pi^2 \approx 0.405$ and
  $1/2 - 2/\pi^2 \approx 0.297$ (twice): a transcendental answer to the question about irrational popularities. In
  another they are $1/2$, $1/2$ and $0$, but the zero is approached extremely slowly (numerically like $1/\log n$),
  which explains why earlier computer experiments left this class unsettled. In the remaining three open classes the
  popularities exist and are positive; their values are given numerically to 12 digits.
- **Popularities need not converge at all.** For blocks of five or more, a class can make a popularity cycle forever,
  with any period $d \ge 2$.

**The idea.** Shuffles made of non-overlapping swaps of neighbours are coded by 0-1 words with no two adjacent 1s, so
counting them becomes counting walks in a small graph. For blocks of three, the spectral method of Ehrenborg, Kitaev
and Perry turns counting into finding the leading eigenfunction of an integral operator; for the solved class that
eigenfunction is a sine wave, which is where $\pi$ comes from. The other solved class is counted exactly by cutting
each shuffle into segments whose arrangements carry binomial weights.

## Summary for specialists

For an allowed set $P \subseteq S_m$ let $\mathcal A_n(P)$ be the permutations of $[n]$ whose $m$-windows all
standardise into $P$, $N_q$ the number of occurrences of $q$, $f_n(q) = \mathbb E N_q/n$ under the uniform measure and
$\mathrm{POP}_P(q) = \lim f_n(q)$. Class numbers follow Hassler–Kirgizov (HK), who follow Kitaev.

- **Theorem 3.2.** For $P = \{1234, 1243, 1324, 2143\}$, $|\mathcal A_n(P)| = n$, $\mathrm{POP}_P(1243) = 0$ and
  $\mathrm{POP}_P(1234) = 1/2$; after deleting $1243$, $|\mathcal A_n(P')| = 3$ and every surviving pattern has
  popularity $1/3$. This refutes HK Conjecture 5.1 at width four. **Example 3.3:** a unimodal class with $2^{n-2} + 1$
  members in which deleting a popularity-zero pattern moves $\mathrm{POP}(1234)$ from $1/2$ to $0$.
- **Theorem 4.2 and Corollary 4.3.** If $P \subseteq S_3$ is *primitive* (a finite certificate), every popularity
  exists and is positive, with $\mathbb E N_q = (n - 2)\,\mathrm{POP}_P(q) + c_q + O(\vartheta^n)$. $S_3$,
  $\mathrm{Av}(123)$, $\mathrm{Av}(132)$ and HK Classes 12–15 are primitive.
- **Theorem 4.4.** For HK Class 12, $\mathrm{Av}(123, 231, 312)$: $\mathrm{POP}(321) = 4/\pi^2$ and
  $\mathrm{POP}(132) = \mathrm{POP}(213) = 1/2 - 2/\pi^2$.
- **Theorem 4.7.** For HK Class 10, $\mathrm{Av}(123, 132, 312)$: $\mathrm{POP}(213) = \mathrm{POP}(231) = 1/2$ and
  $\mathrm{POP}(321) = 0$.
- **Theorem 4.8.** For $m \le 3$ every popularity limit exists and Conjecture 5.1 holds, so width four is least.
- **Theorem 5.1.** For the class of all five Fibonacci patterns of length four,
  $\mathrm{POP}(2143) = 1 - 2/\sqrt 5 \approx 0.106$, an algebraic irrational.
- **Theorem 6.1.** For every $d \ge 2$ there is $P$ of width $2d + 1$, with $d + 3$ or $d + 4$ members of each length,
  for which $f_n(12\cdots(2d+1))$ tends to different limits on different residues of $n$ modulo $d$, with least
  period $d$.

Together these answer HK Questions 1 (two classes solved, three more shown to have positive limits), 3 (irrational
popularities exist at width three and four) and the existence part of 4 (limits need not exist).

## Technical account

**Encoding.** In a Fibonacci permutation (a product of disjoint adjacent transpositions) the swaps are recorded by a
binary word with no two adjacent 1s, following Diaconis, Graham and Holmes. For $m \ge 4$, a class whose allowed
windows are all Fibonacci windows corresponds one-to-one to walks in a word graph (Lemma 3.1), so class sizes and
pattern counts are walk counts. The width-four counterexamples, the irrational value $1 - 2/\sqrt 5$ and the periodic
classes are all built this way: in the periodic construction a cycle of length $d$ in the graph makes the count of
increasing windows depend on $n$ modulo $d$.

**Width three.** Following Ehrenborg, Kitaev and Perry, the uniform measure on $\mathcal A_n(P)$ is the law of $n$
independent uniform points conditioned on all windows being allowed, and counting becomes iterating an integral
operator $T$ on $L^2([0,1]^2)$. A primitive allowed set makes $T$ positivity-improving, so it has a simple leading
eigenvalue with positive eigenfunctions $\varphi$ and $\psi$ (of $T$ and its adjoint), and
$\mathrm{POP}_P(q) = (\psi, T_q\varphi)/(\lambda(\psi, \varphi))$. For Class 12 the eigenfunction is
$\varphi(x, y) = \sin(\pi\{y - x\}/2)$, with eigenvalue $2/\pi$, and the integrals give $4/\pi^2$. Class 10 is not
primitive: its members split into tiles and free entries, Lemma 4.6 counts them with weights $\binom{N + r}{r}$, and a
large-deviation estimate on the number of tiles shows that $321$ windows occupy a vanishing share of positions.
Theorem 4.8 then combines primitivity, the Class 10 count and HK's solved classes, and checks each deletion against
the class it produces.

**Criterion.** Within the binary encoding, the standard transfer-matrix and Perron–Frobenius argument decides
convergence in exact arithmetic (Section 7; no novelty is claimed for it).

## Evidence, assurance and limitations

- **Proofs.** All theorems rest on written proofs in the paper. The proofs of Ehrenborg, Kitaev and Perry's spectral
  theorems and of Hassler and Kirgizov's solved classes are used as published.
- **Computation.** `verify.py` uses only the Python standard library with exact integer and rational arithmetic. It
  brute-forces the width-four classes for $n \le 9$ and the periodic classes for $d = 2, 3$ and $n \le 10$, checks walk
  counts for $d \le 12$, the primitivity certificates, the Class 10 tiling count against brute force ($n \le 9$) and a
  dynamic programme ($n \le 40$), the Class 12 count $n E_{n-1}$ for $n \le 60$ and its popularities against
  $4/\pi^2$ to $10^{-12}$, the eigenfunction by quadrature, Table 1, and every deletion identification in Theorem 4.8.
  It stops with an error on any mismatch, also under `python -O`; a negative control (shifting the target $4/\pi^2$ by
  $10^{-9}$) makes it fail.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles, a clean replay, one revision
  round with a substantial extension, and a verification re-review and proof audit of the new proofs. The audit found
  one critical misidentification in Theorem 4.8 and two overclaims, all fixed and rechecked. No Astra/Codex review took
  place. This is not external peer review, independent reproduction or formal verification.
- **Limits.** The counterexample and non-convergent classes are tiny (a handful of shuffles per length), so they show
  what the rule permits, not typical behaviour. Three open classes have only numerical values. The $1/\log n$ rate for
  Class 10 is numerical, not proved. Whether non-convergence can happen for blocks of four is open. Unrefereed
  candidate.

## Relationship to earlier work

Hassler and Kirgizov defined asymptotic popularity, solved thirteen width-three classes, stated Conjecture 5.1 and
asked the questions answered here; their class numbering follows Kitaev. Ehrenborg, Kitaev and Perry's spectral method
supplies existence and positivity for primitive classes, and their Example 1.12 records the count $n E_{n-1}$ for
Class 12. Diaconis, Graham and Holmes gave the bijection between Fibonacci permutations and binary words and the
irrational transposition density $(5 - \sqrt 5)/10$, a close relative of the width-four value $1 - 2/\sqrt 5$; Baril,
Kirgizov and Vajnovszki computed bit frequencies in Fibonacci words. Borga's local limits and Borga and Penaguião's
feasible region place popularities in the theory of permutation limits. The convergence criterion is the standard
transfer-matrix argument of Flajolet and Sedgewick. Baril, Burstein and Kirgizov studied pattern statistics in faro
words. No related Evidence Press release was found.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Combinatorialists working on consecutive patterns | Counterexamples to the stability conjecture, the width-three theorem, and exact values for two open classes as test cases | Counterexample classes are tiny; three classes have numerical values only |
| Probabilists studying local limits of random permutations | Explicit eigenfunctions and a tiling count as templates for computing local statistics | The $1/\log n$ rate is numerical only |
| Researchers using transfer operators in enumeration | A worked example where the leading eigenfunction is explicit and gives a transcendental constant | Width three only; wider classes need other tools |

## Why the problem matters

Popularities are the first-order local statistics of constrained random permutations, and they are the coordinates
of local limits. The stability conjecture expressed a natural principle: removing something that is already absent
should change nothing. The counterexamples show where that intuition breaks (a pattern can be rare per position but
present in almost every member) and the width-three theorem shows where it holds. The exact values settle whether
irrational and transcendental popularities occur among the simplest classes.

## How to inspect or reproduce the recorded checks

With Python 3.10 or later and no extra packages, from the archive root:
`python3 -I -B -O verify.py > new-output.txt`. It finishes in about four minutes with exit status 0 and the last line
"ALL CHECKS PASSED". Compare with the shipped file using
`python3 -I -B -O tools/compare_outputs.py results/verify-output.txt new-output.txt`, which ignores interpreter,
environment and timing lines (the script prints none), allows the quadrature residual of the eigenfunction check to
differ by at most $10^{-3}$, and requires every other line to match exactly. GitHub CI on Linux with Python 3.12 reruns
the script, the comparison and the negative controls on every push.

## The most valuable next projects

1. **Closed forms for Classes 13–15 and $\mathrm{Av}(123)$.** In $\mathrm{Av}(123)$ the popularity of $321$ agrees
   numerically with $\sqrt 3/\pi - 1/3$ to twelve digits; proving it, and finding the other values, would complete the
   width-three picture.
2. **The slow rate.** Prove that the vanishing popularity in Class 10 decays like $1/\log n$, as the computations
   suggest.
3. **Non-convergence at width four.** Decide whether a class of width four can have a popularity without a limit.
4. **Larger classes.** Find counterexamples or non-convergence among classes of exponential or factorial size, and
   characterise the allowed sets for which every limit exists.

## What is in the evidence package

The paper (LaTeX source and PDF, 12 pages, figure drawn in TikZ); `verify.py` (exact checks, standard library only) and
its output in `results/verify-output.txt`; `tools/compare_outputs.py`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`;
`RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`;
`MANIFEST.sha256`; and the CI workflow.
