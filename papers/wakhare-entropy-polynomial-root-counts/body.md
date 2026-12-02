## Summary

Information theory has an inequality that compares the uncertainty (entropy) of a single random bit with the
uncertainty of the AND of several such bits. Its simplest case, with two bits, was the key tool behind the 2022 burst
of progress on Frankl's union-closed sets conjecture, a famous open problem about families of sets. Mathematicians then
wanted the general version, for every exponent.

Yuster (for whole-number exponents) and Wakhare (for fractional exponents $k/r$) found a route to it: the inequality
would follow if certain explicit polynomials always had exactly two roots between $0$ and $1$. Both conjectured that
they do. Since then Ho has proved the inequality itself directly, for every exponent, so the inequality is settled.
Kang found that one of Yuster's polynomials, at exponent $48$, has four roots, so the two-root route already fails
there. **This release measures how badly the route fails.**

> **The inequality is true, yet the polynomials meant to prove it have more and more roots: meant to have 2, and at
> exponent 1600 at least 16.**

- **Fractional exponents.** For exponents $k/r$ in any fixed range above $1$, the number of roots grows at least like
  the square root of $r$.
- **Whole-number exponents** (Kang's case). The number of roots grows at least like $\sqrt{k/\log k}$; there are at
  least three for every exponent from $3600$ on.
- **Exact counts for small cases.** Every pair with $k \le 10$ has exactly two roots. The first failures, at $11/8$,
  $11/9$ and $11/10$, have exactly four. For $k$ from $11$ to $24$ the failing pairs are exactly those with $r$ at or
  above a threshold, each with exactly four roots. For whole numbers, $48$ is the first failure, and Kang's four roots
  are all there are.
- **Certified counts for larger cases.** At least $16$ roots at exponent $1600$, and at least $12$ at $257/128$.

**The idea.** The sign of each polynomial is decided by a contest between two sums of the same bell-shaped sequence,
one sampled every $k$ steps and one every $r$ steps (or every step, for whole numbers). Moving the bell's centre onto a
sampling point of one lattice, and then halfway between two of them, makes the winner alternate; each alternation
forces a root. The bell is narrow enough to tell the two positions apart about $\sqrt r$ times, which is where the
growth comes from.

## Summary for specialists

Let $H$ be the binary entropy and, for $\lambda > 1$, let $\alpha_\lambda \in (0,1)$ solve
$\alpha(1+\alpha)^{\lambda-1} = 1$. The inequality is $\alpha_\lambda H(x^\lambda) \ge x^{\lambda-1} H(x)$ on
$[0,1]$. For integers $1 \le r < k$, Wakhare's polynomial $p_{k,r}$ is, up to a factor, the numerator of the
$(k+1)$-st derivative of $\alpha_{k/r} H(x^k) - x^{k-r} H(x^r)$; by Rolle's theorem, at most two roots in $(0,1)$
imply the inequality at $\lambda = k/r$. Wakhare's Conjecture 2 says there are always exactly two; for $r = 1$ it is
Yuster's Conjecture 3.9. "Roots" below means distinct roots in $(0,1)$.

- **Theorem A.** For $1 < a \le b$ there are $c > 0$ and $R$ such that $p_{k,r}$ has at least $c\sqrt r$ roots
  whenever $r \ge R$ and $a \le k/r \le b$. No coprimality is assumed, so it covers the reduced fractions on which
  Wakhare's passage to real exponents by continuity relied.
- **Theorem B.** For $k \ge 20$, $p_{k,1}$ has at least $2L(k) - 1$ roots, with $L(k)$ explicit; at least three for
  every $k \ge 3600$, and $(2L(k)-1)/\sqrt{k/\log k} \to 2/\sqrt{15}$.
- **Theorem C.** (i) Every pair $1 \le r < k \le 10$ has exactly two simple roots. (ii) For $11 \le k \le 24$ there is
  a threshold $r^*(k)$ ($8, 6, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 5, 5$) with exactly two simple roots for $r < r^*(k)$ and
  exactly four for $r \ge r^*(k)$; the first failures are $(11,8)$, $(11,9)$, $(11,10)$. (iii) For $2 \le k \le 47$,
  $p_{k,1}$ has exactly two simple roots and $p_{48,1}$ exactly four.
- **Proposition 6.1.** Certified sign changes give at least $4, 6, 8, 12, 16$ roots at $(100,1)$, $(200,1)$,
  $(400,1)$, $(800,1)$, $(1600,1)$, and at least $6, 8, 12$ at $(65,32)$, $(129,64)$, $(257,128)$.
- **Lemma 2.2.** $p_{k,1} = \frac{(-1)^{k+1}}{k}(1-x)^k p_k(x)$ with $p_k$ Yuster's polynomial, so Kang's certificate
  for $p_{48}$ refutes Conjecture 2 at $(48,1)$.

## Technical account

**Series form.** From Wakhare's Lemma 10, on $(0,1)$ the sign of $p_{k,r}$ equals the sign of $\theta B_k - B_r$
(Lemma 2.1). Both sums sample one weight sequence $W_v$: $B_k$ only at multiples of $k$, $B_r$ only at multiples of
$r$. At $x = n/(n+k)$ the weight is a bell centred at $n$, of width about $\sqrt{n(n+k)/k}$.

**Theorem A.** Centre the bell on a multiple of $k$ that is far from multiples of $r$: $\theta B_k$ picks up the peak
and wins, because $\theta > 1$. Centre it on a multiple of $r$ halfway between multiples of $k$: $B_k$ sees only the
tails and $B_r$ wins. The bell stays narrow enough for about $\sqrt r$ consecutive multiples of $k$, which gives about
$\sqrt r$ sign changes; explicit weight estimates (Lemma 2.3) turn this into a proof with explicit, large constants
(Remark 4.1).

**Theorem B.** For $r = 1$ the lattice of $B_1$ is every integer, so $B_1$ is a smooth function with a closed form and
only $B_k$ oscillates. With the bell on the multiple $n = \ell k$, the ratio $B_k/B_1$ is about $\sqrt k/\ell$, so
$B_k$ wins while $\ell$ is small compared with $\sqrt k$. Halfway between multiples of $k$, $B_k$ is exponentially small
and loses, but only while the width is below about $\sqrt{k/\log k}$ periods; this is the source of the logarithm.

**Computation.** `exact_counts.py` builds each polynomial from the series identity in exact rational arithmetic, checks
it against the double-sum definition, strips the factor $(x-1)^k$ at $x = 1$, and counts roots in $(0,1)$ by
Vincent–Collins–Akritas isolation with exact bisection; it stops with an error rather than guess.
`sign_certificates.py` evaluates $\theta B_k - B_r$ at rational sample points with mpmath interval arithmetic at 60
digits and outward rounding, with rigorous tail bounds, so every reported sign change is certified.
`verify_entropy.py` is the first, independent certificate for $k \le 11$, including Table 1 for $(11,8)$.

## Evidence, assurance and limitations

- **Proofs.** Theorems A and B rest on written proofs in the paper; Lemma 2.1 rests on Wakhare's published Lemma 10.
- **Computation.** All arithmetic is exact (integers and fractions) or outward-rounded interval arithmetic, so there is
  no floating-point tolerance. The scripts stop with an error on any mismatch, also under `python -O`. A negative
  control (changing the expected count four to two for $(11,8)$) makes `verify_entropy.py` fail.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles (whose reviewers also
  wrote a separate exact counter that agreed), a clean replay, one revision round that added Theorem B, the exact map
  and the certified counts, and a re-review and proof audit of every new and rewritten proof, which found no
  correctness issue. No Astra/Codex review took place. This is not external peer review, independent reproduction or
  formal verification.
- **Limits.** Nothing changes for the entropy inequality (Ho proved it) or for Frankl's conjecture. No upper bound on
  the number of roots is given beyond the degree, and the true growth order is open. The asymptotic theorems have large
  constants; the small-case failures come from the exact computations, not from Theorems A and B. Unrefereed
  candidate.

## Relationship to earlier work

Wakhare reduced the inequality for rational exponents to the two-root statement, stated Conjecture 2 and identified
its integer case with Yuster's polynomial. Yuster stated the integer conjecture and proved the exponents $3$ and $4$;
his seminar abstract, describing work partly joint with Yashfe, announces proofs for every integer exponent from $3$
to $20$, again through a root count. The exponent-2 case was conjectured by Gilmer and proved by Alweiss, Huang and
Sellke and by Boppana. Kang first certified four roots of Yuster's $p_{48}$, which by Wakhare's identification is the
case $(48,1)$ of Wakhare's conjecture; this release adds that $48$ is the smallest failing whole-number exponent and
that the four are all. Ho proved the inequality for every real exponent by a direct argument that does not count
roots. See also [the Frankl concavity obstruction](/releases/frankl-concavity-obstruction/) (same union-closed entropy
programme, different question).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers proving entropy inequalities by counting roots | A worked example of where the root-counting route stops working, with exact counts as a test bed | The inequality here is already proved; the result is about the method |
| Workers on the union-closed sets conjecture | A settled side question: the two-root route is unboundedly far from the truth | Nothing changes for Frankl's conjecture |
| Certified-computation users | Exact root isolation and interval sign certificates for high-degree polynomials | Certified counts are lower bounds only |

## Why the problem matters

Wakhare presented the reduction as a general framework for inequalities between sums of polynomials times logarithms
of polynomials: differentiate until the expression is rational, then count the roots of the numerator. Now that the
target inequality is known to be true, the natural question is how far that sufficient condition is from the truth.
The answer is that the gap grows without bound, in both the fractional and the whole-number regimes, so no version of
the two-root statement with any fixed larger number of roots can hold. The method works for small parameters only.

## How to inspect or reproduce the recorded checks

With Python 3.10 or later and `pip install -r requirements.txt` (mpmath 1.3.0), from the archive root, run the four
commands in the README (about 3.5 minutes on one core), then
`python3 -I -B tools/compare_outputs.py results <fresh results directory>`. The comparison ignores only the
interpreter and environment fields and the timing fields, and requires everything else to match exactly. GitHub CI on
Linux with Python 3.12 reruns all four commands, the comparison and the negative controls on every push.

## The most valuable next projects

1. **The true growth order.** Is the number of roots of order $\sqrt r$ for fixed ratios, and of order
   $\sqrt{k/\log k}$ for whole numbers, or larger? An upper bound beyond the degree would need a new argument.
2. **The threshold structure.** Is the set of failing $r$ always an interval $[r^*(k), k)$, and how does $k/r^*(k)$
   grow?
3. **Six roots.** The exact counts take only the values $2$ and $4$ in the range computed; where does the first pair
   with six roots occur? Proposition 6.1 shows one with $k \le 65$.

## What is in the evidence package

The paper (LaTeX source and PDF, 9 pages); `code/exact_counts.py` (exact counts, standard library),
`code/sign_certificates.py` (interval certificates, mpmath) and `code/verify_entropy.py` (first certificate, standard
library) with their outputs in `results/`; `tools/compare_outputs.py`; `requirements.txt`; `refs.bib`; `AI_INDEX.md`;
`PRIOR_ART.md`; `RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`;
`LICENSE.md`; `MANIFEST.sha256`; and the CI workflow.
