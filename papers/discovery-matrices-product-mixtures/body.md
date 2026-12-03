## Summary

**The picture.** A study that tests many hypotheses at once, such as genes, advertising variants or arms of a trial,
wants to say how many of its top-ranked findings are real. An **e-value** measures the evidence against one
hypothesis: when there is no effect, its average is at most one, so a large e-value is evidence that something is
there. Vladimir Vovk and Ruodu Wang built the **discovery matrix** from e-values. For every cut-off r and every j it
answers "are more than j of my top r findings real discoveries?", and the guarantee holds for all of these questions
at once, even when the cut-off is chosen after seeing the data. Each entry is the weakest evidence over every set of
hypotheses that might be the true nulls, combined by a **merging function** chosen in advance.

**Why the merging function matters.** The plain average responds to one very large e-value. Averages of products of
several e-values reward several moderate ones but are pulled down by small ones. A fixed mixture of these product
averages hedges between the two, which is attractive when it is unknown whether the signal is concentrated in a few
hypotheses or spread over many.

**The problem.** Computing a row of the matrix exactly means a minimum over a large array of candidates. When that
array has a monotone structure, a fast matrix search (SMAWK) finds the exact row with linear work. Our
[1 December release](/releases/discovery-matrices-every-product-order/) proved that structure for every single
product order and for two adjacent orders, showed a failure when orders one and four are mixed, and left open
mixtures whose orders differ by two.

**What this release shows.**

> **Fast search: 418/21. Exact: 55/7.** Mixing product orders one and three breaks the fast search, any skipped order
> is fatal for every search that moves its candidate column monotonically, and a sharp rule says which three-order
> mixtures are safe. For every mixture a certified algorithm gives each entry to within a factor $1+\varepsilon$ with
> linear work per row.

- **Orders one and three fail.** For the mixture $(5U_1+2U_3)/7$ and the six e-values $(23, 21, 1, 1, 0, 0)$, the
  fast search reports $418/21$ (about 19.9) where the exact entry is $55/7$ (about 7.9). At an evidence threshold of
  10 the two reach different conclusions. A one-parameter family makes the overstatement as large as one likes.
- **Any skipped order is fatal.** If a mixture leaves out an order between two orders it uses, every procedure that
  chooses its candidate columns monotonically, SMAWK included, can overstate an entry by a factor that grows like a
  power of the number of hypotheses $K$: $K^{1/4}$ for orders one and three.
- **The safe weights.** For three consecutive orders $p, p+1, p+2$ the fast searches are exact on every input exactly
  when $(p+1)^2w_{p+1}^2\ge p(p+2)\,w_pw_{p+2}$. For orders one to three this reads $4w_2^2\ge3w_1w_3$, so equal
  weights pass; adding $U_2$ to $(5U_1+2U_3)/7$ makes the search safe once its weight is at least about $0.281$.
- **A certified algorithm for every mixture.** Lower and upper bounds within a factor $1+\varepsilon$ for every entry
  of a row, with $O(d^3K/\varepsilon)$ arithmetic operations per row for orders up to $d$. Decisions should use the
  lower bound, which keeps the statistical guarantee of the exact matrix.
- **An overstated entry is not harmless.** In an explicit sequential model the value reported by the fast search has
  expectation $1775/1764$, above one, so it is no longer an e-value.

**What this does not change.** The 1 December results for single orders and adjacent pairs stand. This release
settles the case they left open and says which other mixtures can use the fast search.

### Practical rule

- **Safe for the exact fast search:** a single order; two adjacent orders with any weights; three consecutive orders
  meeting the rule above; contiguous mixtures meeting a condition of Theorem 6.1.
- **Not safe:** any mixture that skips an order (for example $U_1$ with $U_3$, or $U_1$ with $U_4$); three
  consecutive orders below the rule; any contiguous mixture for which $k\,w_k$ is not log-concave in $k$.
- **Otherwise:** use `code/certified_rows.py` and act on the lower bounds.

## Summary for specialists

Let $e_1\ge\dots\ge e_K\ge0$ be sorted e-values, $U_k$ the elementary symmetric mean of order $k$ with Vovk and Wang's
short-list rule, and $F=w_0+\sum_{k=1}^d w_kU_k$ with nonnegative weights fixed in advance. Each row of the discovery
matrix reduces to row minima of a tail-length array $M(a,b)$ and a total-size array $H(a,m)$ over cores $a$; SMAWK is
exact when the array is totally monotone. A selector is monotone if its chosen column is nondecreasing in the core.

- **Section 3 (exact).** For $F=(5U_1+2U_3)/7$, $e=(23,21,1,1,0,0)$ and $r=2$: 16 eligible subsets, unique minimiser
  $\{1,2,5,6\}$, $D(2,0)=55/7$; the total-size search returns $418/21$. A ten-value example breaks the tail-length
  search ($2006/441$ against $383/84$). A family gives the ratio $(6t^2+56t+50)/(75t)\to\infty$.
- **Theorem 4.1 (gap lower bound).** For an internal gap $p<h$ and infinitely many $K$, every monotone column choice
  has an entry overstated by at least $c_0K^{p(h-p-1)/(h+p)}$. It bounds monotone selectors only, not every algorithm.
- **Theorem 5.1 (certificate).** For all $j<r$ at once,
  $$\underline D(r,j)\le D(r,j)\le\overline D(r,j),$$
  $$\overline D(r,j)\le(1+\varepsilon)\,\underline D(r,j),$$
  with $O(d^3K/\varepsilon)$ operations and $O(dK)$ space per row; each upper bound is the score of an eligible set.
- **Theorems 6.1 and 6.4.** Sufficient conditions for all column pairs ($w_k/\binom{d+1}{k}$ log-concave: both arrays;
  $k!\,w_k$ log-concave: tail-length array), and an exact test for neighbouring columns: $v_k=kw_k$ log-concave with
  contiguous support. Corollary 6.3 gives a bracket for every contiguous mixture.
- **Theorem 6.5 (three orders).** Both arrays are totally monotone on every input if and only if
  $$(p+1)^2w_{p+1}^2\ge p(p+2)\,w_pw_{p+2}.$$
- **Section 7.** A 16-atom sequential model with $\mathbb E Z=1775/1764>1$, and Proposition 7.1: within a natural class
  of reports, only reports that never exceed the exact matrix keep the expectation guarantee in every sequential model.

## Technical account

**Why the fast search can fail.** SMAWK assumes that once a longer candidate beats a shorter one in some core, it keeps
winning in every larger core. For a single order this persistence follows from a degree-crossing inequality for
elementary symmetric means, proved in the 1 December release. In a mixture, inserting a large value multiplies each
order's contribution by a different power of that value, and when an order is missing, the coefficient of one power has
no partner to absorb a sign change. In the six-value example, column 5 beats column 4 in the first core, so SMAWK
discards column 4; in the second core column 4 is the unique minimiser, and the search settles on column 6 with value
$418/21$.

**Why the gap costs a power of K.** The proof of Theorem 4.1 builds inputs on which the best column for one core lies
far to the left of the best column for the next core. A procedure forced to move right as the core grows must accept a
poor column in one of the two. Balancing the two losses gives the exponent $p(h-p-1)/(h+p)$: $1/4$ for orders one and
three and $2/5$ for orders one and four. The supplement computes the smallest error over all monotone column choices
on the proof family: for orders one and three it rises from 1 at $K=111$ to $2.39$ at $K=2{,}747$, and for orders one
and four it reaches $7.84$ at $K=17{,}155$.

**The three-order rule.** Comparing two candidates after an insertion reduces to the sign of a short polynomial in
the inserted value. For orders $p,p+1,p+2$ its middle coefficient controls a possible sign change, and a coupling of
products conditional on hitting the inserted block (Lemma 6.6) shows that the rule is exactly what keeps the sign
fixed. Below the rule, explicit inputs reverse a column comparison. For weights summing to one on orders one to three,
the safe region is the part of the triangle above the curve $4w_2^2=3w_1w_3$ (Figure 1 of the paper).

**The certified algorithm.** For each core, consecutive total sizes are grouped into blocks within which the order-$d$
binomial denominator grows by at most a factor $1+\varepsilon$. Within a block the candidate lists are nested, so the block's
smallest possible score and its sampled score bracket every cell in it. Block ends do not depend on the core, so one
forward pointer computes them once per row, and the number of blocks is $O(dK/\varepsilon)$ per row. Prefix minima over
cores give every entry of the row at once. The lower bounds are below the exact matrix, so a decision taken on them
keeps the e-value guarantee.

**Why exactness matters statistically.** Four true-null e-values that equal $(23,21,2,2)$ with probabilities
$(1/23,1/21,1/2,1/2)$ and zero otherwise, followed by two false-null e-values, give a sequential model in which the
fast search's reported value $Z$ has $\mathbb E Z=1775/1764$. A randomised test that rejects when an independent uniform
is at most $\alpha Z$ then exceeds its nominal level. The ordinary deterministic threshold has no excess size in this
example, and the example says nothing about how often such failures occur.

## Evidence, assurance and limitations

- **Proofs and checks.** The general statements rest on written proofs. Seven exact programs, using only the Python
  standard library and rational arithmetic, check both search failures against enumeration of every eligible subset,
  the large-input family, 28,164 tail-length and 48,156 total-size column comparisons for three-order mixtures, the
  certified algorithm against an all-subsets oracle on 1,512 rows (4,536 entries) and a full grid on 48 larger rows,
  the 16-atom sequential model and a worked Bernoulli example. One program is written from the definitions alone, with
  its own subset enumeration and its own SMAWK: it recomputes $55/7$ and $418/21$, tests 1,500 three-order instances
  that meet the rule (no violation) and finds violations below it.
- **Replay.** All seven transcripts were reproduced exactly from a fresh copy before release under `python3 -B -O`
  (about ten seconds), and the replay rejected a changed transcript and a changed upstream module. GitHub CI on Linux
  reruns the replay and both negative controls.
- **Assurance.** Internal AI-assisted review only: a Claude review panel covering five reviewer roles and a re-review
  of the revision, a Codex adversarial review of the original and a Codex audit of the new and rewritten proofs. These
  are AI-assisted checks, not human peer review; no independent reproduction or formal verification is claimed.
- **Limits.** Mixtures of four or more consecutive orders are not fully classified: Conjecture 6.8 is supported only by
  an exploratory floating-point search with exact confirmation (20,000 runs, no failure; it tests the tail-length array
  only). Theorem 4.1 bounds monotone column choices, not every algorithm. Costs count arithmetic operations. The timing
  comparison (at $K=512$, median about 0.68 s for an exhaustive scan and 0.30 s for the certificate; the scan was faster
  at $K=128$) is one machine and one setting. E-value validity needs weights fixed in advance that sum to at most one,
  and independent or sequential e-values. The statistical example shows that a failure is possible, not how often it
  occurs. This is an unrefereed candidate.

## Relationship to earlier work

Vovk and Wang (2021, 2023, 2024) introduced e-values for this purpose, the discovery matrix, the product-average
merging functions and the reduction of each row to cores and tails. Simultaneous true-discovery bounds by closed testing
go back to Goeman and Solari (2011) and Goeman, Meijer, Krebs and Solari (2019); Goeman, Hemerik and Solari (2021) show
that only closed testing procedures are admissible for false discovery proportions. E-value procedures for false
discovery rate control include Wang and Ramdas (2022) and the closed-testing improvement of Xu, Fischer and Ramdas
(2025); Hartog and Lei (2025) use monotone tail indices for an e-value Holm procedure, and Dubey and Huo (2026) give a
conservative shortcut for a different sequential problem. SMAWK is due to Aggarwal, Klawe, Moran, Shor and Wilber
(1987); generalised arrays are treated by Klawe and Kleitman (1990), and Monge-type properties are surveyed by Burkard,
Klinz and Rudolf (1996). The inequalities used are classical: ultra-log-concavity (Liggett 1997; Pemantle 2000) and
likelihood-ratio couplings (Efron 1965); the block grouping follows Ibarra and Kim (1975) and Halman and colleagues
(2014). The randomised test in Section 7 is the conversion of Ramdas and Manole (2026).

This release continues two Evidence Press releases: [Linear-time rows for quadratic e-value discovery
matrices](/releases/linear-time-discovery-matrices/) (pairwise products) and [Linear-time discovery-matrix rows for every
fixed product order](/releases/discovery-matrices-every-product-order/) (DOI
[10.5281/zenodo.24727669](https://doi.org/10.5281/zenodo.24727669)), whose degree-crossing results, single-order
algorithms and adjacent-order theorem are used here and whose open gap-two case is settled.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Statisticians using e-values | Which mixtures can use the fast exact search | Weights fixed in advance |
| Software authors | Certified bounds when the fast search is unsafe | Act on lower bounds |
| Algorithm researchers | Lower bound for monotone selectors; open width-four case | Monotone selectors only |

## Why the problem matters

An analyst who merges e-values with a mixture of product averages and computes the discovery matrix with the fast
search may report more evidence than the data support, and in the six-value example the conclusion at a threshold of
10 changes. The rule in this release says when the fast search is safe; otherwise the certified algorithm keeps linear
work per row and gives bounds whose lower end can be used exactly as the exact entry would be.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and read `README.md`, then `manuscript.pdf`. From the package root, with
Python 3.10 or later and only the standard library:

```
python3 -B -O code/replay.py
```

This runs the seven exact programs and compares their complete outputs with `code/recorded/`; a full run prints
`ALL SEVEN TRANSCRIPTS REPRODUCED`. To bracket a row for your own weights, see `code/USAGE.md`:

```
from fractions import Fraction
from certified_rows import certified_row
w = (0, Fraction(5, 7), 0, Fraction(2, 7))
row = certified_row((23, 21, 1, 1, 0, 0), 2, w, Fraction(1, 10))
print(row.lower[0], row.upper[0])  # 55/7 55/7
```

`code/performance.py` times the certified algorithm against an exhaustive scan on your machine, and
`code/wide_support_search.py` reruns the exploratory search for the conjecture; neither is part of the replay.

## The most valuable next projects

1. **Four or more orders.** Prove or refute Conjecture 6.8, which would complete the classification of contiguous
   mixtures.
2. **Unrestricted algorithms.** Decide whether exact rows for gapped mixtures can be computed with linear work by a
   method that does not choose columns monotonically.
3. **The optimal error.** Find the true growth of the error of monotone column choices; only a lower bound is proved.

## What is in the evidence package

The manuscript (`manuscript.pdf`, 18 pages; source `source/manuscript.tex` with the figure `source/weight-boundary.pdf`
and its script; the AI-use statement is the section "Data, code and authorship"), the unchanged source of the
1 December release (`source/parent-manuscript.tex`), the programs and their recorded transcripts in `code/` (including
`independent_checks.py`, `certified_rows.py`, `performance.py`, `wide_support_search.py`, `USAGE.md` and three unchanged
upstream modules in `code/upstream/`, hash-checked at replay), `README.md`, `AI_INDEX.md` (claims and evidence map),
`REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `.zenodo.json`,
`LICENSE.md`, `SHA256SUMS` and the CI workflow. Text, figure and recorded outputs are CC0-1.0 and code MIT.
