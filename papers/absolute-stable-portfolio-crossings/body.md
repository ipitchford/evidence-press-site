## Summary

Insurers and risk managers often split a fixed exposure across several independent risks. For ordinary risks,
spreading the exposure evenly makes the total less risky. For risks so heavy-tailed that their average loss is
infinite (some catastrophe, operational and cyber losses are modelled this way), the opposite can happen: the evenly
spread portfolio is **stochastically larger**, meaning it is more likely to exceed any given loss level. This
"diversification paradox" is proved for several families of such risks.

**The question.** In a 2026 paper in the *Journal of Applied Probability*, Chen, Hu, Shneer and Zou conjectured that
the paradox also holds for the **sizes** (absolute values) of **stable** random shocks with index at most one. Stable
laws are a standard family of heavy-tailed shocks that can be positive or negative; a lower index means heavier tails,
and the skewness says how lopsided the shocks are between the two directions. Absolute values arise whenever a shock
matters only through its size, such as an absolute deviation or a tracking error. The authors' simulations supported
the conjecture.

This release answers the question both ways:

> **The conjecture is false for lopsided shocks close to index one, but it holds in a large region: symmetric shocks,
> mildly skewed shocks, every skewness at lower indices, and one-sided shocks.**

- **Where it fails.** For any lopsided shocks (skewness strictly between 0 and full) and any two different
  allocations, one more balanced than the other, the two loss distributions cross at least twice once the index is
  close enough to one. Neither portfolio is then larger than the other. The cause is a single large *negative* shock:
  taking the absolute value "folds" it back into a moderate loss, and this happens more often in the balanced
  portfolio.
- **Many crossings.** With more risks the distributions can cross as often as you like: $2J$ risks can force at least $2J$
  crossings.
- **Exact computer-checked examples.** Deterministic interval arithmetic, by two programs with different methods,
  proves a crossing at index 0.99, skewness 0.3, with the allocations (2, 3) and (1, 4) that Chen et al. simulated,
  and at index 0.98, skewness 0.6, with (1/2, 1/2) against (1/4, 3/4).
- **Where it holds.** The paradox does hold for symmetric shocks at every index below one; whenever the skewness angle
  is at most π/6 (30 degrees); for every skewness when the index is below a threshold $\alpha^*$ that lies between 0.688 and
  0.75; and for one-sided shocks.

The phase picture in the paper (Figure 1) shows the whole map: where the conjecture is proved true, where it is proved
false, and the region in between that remains open.

## Summary for specialists

Let $X_1, \dots, X_n$ be independent standard stable $S_\alpha(1, \beta, 0)$ variables, $0 < \alpha < 1$, with characteristic function
$\exp\{-|t|^\alpha [1 - i\beta \operatorname{sgn}(t) \tan(\pi\alpha/2)]\}$; this location-zero convention matters. For weights $w \ge 0$ summing to one put
$T_w = \sum_i w_i|X_i|$ and $F_w(x) = P(T_w \le x)$. The conjecture (SD) is: $a \prec b$ in the majorisation order implies
$F_a \le F_b$ everywhere. Write $s = |\beta|$ and $m = s \tan(\pi\alpha/2)$.

- **Theorem 2.1 (tail limits).** For $0 < s < 1$, strictly positive $w$ and fixed $u > 0$, as $\alpha \uparrow 1$,
  $\pi m^\alpha P\{T_w \le m(1 - u)\} \to (1 - s) \sum_{w_i > u} \bigl(w_i/u - w_i/(2w_i - u)\bigr)$ and
  $\pi m^\alpha P\{T_w > m(1 + u)\} \to (1 + s)/u + (1 - s) \sum_i w_i/(2w_i + u)$.
- **Corollary 2.2 (disproof).** If $a \prec b$ are strictly positive and not permutations of each other, $0 < s < 1$ and
  $0 < u < \min_i(a_i, b_i)$, then for all $\alpha < 1$ close enough to one, $F_a - F_b$ is negative near zero, positive at
  $m(1 - u)$ and negative at $m(1 + u)$. So it vanishes at least twice and (SD) fails.
- **Proposition 2.3.** $|X_1| \le_{\mathrm{st}} |\sum_i w_iX_i| \le \sum_i w_i|X_i|$ for every $\alpha < 1$ and $|\beta| \le 1$ (elementary, in the spirit of
  Ibragimov); (SD) holds when $|\beta| = 1$.
- **Proposition 2.4.** With $2J$ risks, $F_a - F_b$ can change sign at least $2J$ times for $\alpha$ close to one.
- **Theorem 2.5 (inverted concavity).** With the skewness angle $\varphi$ defined by $s = \tan(\alpha\varphi)/\tan(\pi\alpha/2)$, $|X|$ is inverted
  concave exactly for $\varphi \le \Phi(\alpha)$, where $\Phi(\alpha) \in [\pi/6, \pi/2]$ is nonincreasing and tends to $\pi/6$ as $\alpha \uparrow 1$.
- **Corollary 2.6 (phase picture).** (SD) holds for $|\beta| \le \tan(\pi\alpha/6)/\tan(\pi\alpha/2)$ (including $\beta = 0$ for every $\alpha < 1$), for
  every $\beta$ when $\alpha \le \alpha^*$ with $0.688 < \alpha^* < 3/4$ (Simon's criterion), and for $|\beta| = 1$. For each fixed $0 < |\beta| < 1$ it
  fails in a left neighbourhood of $\alpha = 1$.
- **Section 6 (certificates).** At $\alpha = 0.99$, $\beta = 0.3$, $a = (3/5, 2/5)$, $b = (4/5, 1/5)$, the balanced distribution
  function exceeds the uneven one at $x = 15.5$ and is below it at $x = 21$. At $\alpha = 0.98$, $\beta = 0.6$, $a = (1/2, 1/2)$,
  $b = (1/4, 3/4)$, the same holds at 14.75 and 19. The certified gaps at the lower thresholds are at least 0.00025 and
  0.00009.

New here are the tail limits, the disproof, the unbounded crossings, the certified examples, the angular
inverted-concavity region with its limit π/6, and the phase picture. Chen et al. posed the conjecture and gave the
inverted-concavity criterion; the threshold $\alpha^*$ is Simon's; the product representation is due to Devroye and James.

## Technical account

**Step 1: where the mass sits.** As α ↑ 1 with skewness fixed, each shock concentrates near the large value m, which
grows like $2s/[\pi(1 - \alpha)]$. On the scale m, the portfolio is close to one, and the question becomes how its two tails
behave.

**Step 2: one large jump.** Writing the stable law as a sum of small and large jumps, the probability of a tail event
is decided, to leading order, by at most one large jump. A large *positive* jump pushes the portfolio up. A large
*negative* jump moves one coordinate from near m to near −m, and the absolute value folds it back to a moderate
positive value, which pulls the portfolio *down*. Integrating over the jump size gives the exact limits of Theorem
2.1 as simple rational functions of the weights. The heavier a coordinate's weight, the longer the range of negative
jumps that lands the portfolio below m(1 − u): this is the mechanism of the reversal.

**Step 3: concavity decides the winner.** Both limits are strictly concave in each weight on (u, 1]. By the
majorisation inequality, the more balanced allocation has the larger lower-tail limit and the smaller upper-tail
limit. Near zero the ratio of the two distribution functions tends to a product of weights that favours the balanced
allocation. Together these give three points where F_a − F_b has signs −, +, −, so the curves cross twice.

**Step 4: where the order holds.** Chen et al. showed that inverted concavity (concavity of x ↦ P(V > 1/x)) is
enough for (SD). A stable variable is a positive stable variable times a shifted Cauchy variable (Devroye and James).
An explicit density calculation shows that the folded shifted Cauchy factor is inverted concave exactly when the
skewness angle is at most π/6, and multiplying by an independent positive factor preserves this. A Brownian-motion
(harmonic measure) argument shows that the region is monotone in the angle, a subordination identity shows it is
monotone in the index, and the boundary angle tends to π/6 as the index approaches one. Combining with Simon's
criterion for positive stable laws gives the region α ≤ $\alpha^*$ for every skewness.

## Evidence, assurance and limitations

- **Proof status.** Written proofs. The theorems do not depend on any computation.
- **Certificates.** `finite_witness.py` bounds the distribution functions with 45-digit mpmath interval arithmetic,
  using the monotonicity of the angular factor in the Chambers-Mallows-Stuck representation. `mpfi_check.cpp`
  encloses the whole formula on each cell with 160-bit MPFI arithmetic, without that monotonicity and at twice the
  resolution. Both produce integer bounds with outward rounding, and both separate the curves at every threshold
  reported. `check_crossing_blocks.py` checks the exact rational sums, margins and the $2J$-crossing blocks.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles (editor, methodology, domain,
  perspective, devil's advocate) run as one combined pass, which found no correctness problem and asked for the
  positive results, credit to Ibragimov and an honest account of the narrow window; one revision round with
  extensions (the phase picture, a second certified crossing, onset scans); and a re-review with a line-by-line proof
  audit of the new and rewritten proofs, which found no correctness error. No Astra/Codex review ran. This is not
  peer review, independent reproduction or formal verification.
- **Replay.** The publisher reran every certificate program from a fresh copy (Python under `python -O`); all
  outputs and logs were byte-identical to the shipped files. Moving one certified threshold to a point where the
  difference is negative makes the program fail, as it must. GitHub CI on Linux reruns the certificates on every push
  and compares outputs with interpreter and environment fields excluded.
- **Limitations.** The failure is proved only for indices in an unspecified neighbourhood of one, and the probability
  differences there are tiny: hundredths of a percentage point (the certified gaps are about 0.025 and 0.009
  percentage points). Chen et al.'s simulations at index 0.9 are consistent with this. Floating-point scans, which
  are not certified, see the reversal begin between 0.985 and 0.99 for Chen et al.'s allocations. The index-one case
  with skewness, the exact boundary between the true and false regions, and the exact value of $\alpha^*$ remain open. The
  literature search had limited scope. This is an unrefereed candidate, produced with substantial AI assistance.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Risk theorists and actuaries using the diversification paradox | Exactly where the paradox holds for absolute stable shocks (symmetric, mildly skewed, low index, one-sided) and that it fails for skewed shocks near index one | The failure region is narrow and the probability differences are small; the index-one skewed case is open |
| Probabilists working on stochastic orders of weighted sums | A one-large-jump method that gives exact tail limits and forces crossings; an angular inverted-concavity region with limit π/6 | Results use the location-zero convention; folding a centred variable is a different question |
| Researchers on stable laws | Inverted concavity of folded shifted Cauchy and absolute stable laws; a sharpened bracket for Simon's threshold | $\alpha^*$ is known only to lie between 0.688 and 0.75 |
| Anyone checking heavy-tailed claims by simulation | A worked case where simulation at index 0.9 cannot see a reversal that is provably there near index one | Certified examples are at 0.99 and 0.98 only |

## Why the problem matters

Infinite-mean loss models are used for some catastrophe, operational and cyber risks, and the diversification paradox
changes practical advice about pooling and splitting such risks. Knowing exactly which shock families obey it matters
for anyone who relies on it. Chen et al. reduced the question to a single condition and conjectured that absolute
stable shocks always satisfy the paradox. This release shows that the answer depends on the skewness and the index,
draws the map of where it holds, and pins down the mechanism of the failure.

## How to inspect or reproduce the recorded checks

From the package root (seconds in all, one CPU; Python 3.12 and a C++17 compiler with MPFI, MPFR and GMP):

```
uv run --python 3.12 --with numpy==2.3.5 --with mpmath==1.3.0 python3 -I -O code/finite_witness.py --case chen --output results/witness-chen.json
uv run --python 3.12 --with numpy==2.3.5 --with mpmath==1.3.0 python3 -I -O code/finite_witness.py --case low --output results/witness-low.json
uv run --python 3.12 python3 -I -O code/check_crossing_blocks.py --output results/blocks.json
c++ -O2 -std=c++17 code/mpfi_check.cpp -lmpfi -lmpfr -lgmp -o mpfi_check && ./mpfi_check chen && ./mpfi_check low
```

Expected: "Certified: …" for both cases, "ALL CHECKS PASSED", and "Full-cell MPFI enclosures verified both
inequalities." twice; the enclosures match `results/` exactly (integer arithmetic). On macOS with Homebrew add
`-I/opt/homebrew/include -L/opt/homebrew/lib`. `ci/compare_results.py` compares regenerated outputs with the shipped
ones while ignoring interpreter and environment fields. The optional `code/onset_scan.py` takes 20-40 minutes and is
floating point, not a certificate.

## The most valuable next projects

1. Turn "close enough to one" into an explicit range of indices, through a second-order term in the tail limits.
2. Settle the index-one case with skewness, which the conjecture also covers.
3. Find the exact boundary between the region where the order holds and the region where it fails.
4. Certify the value of Simon's threshold $\alpha^*$ more sharply than the bracket from 0.688 to 0.75.
5. Decide whether two risks can produce more than two crossings.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (12 pages; AI-use statement before the references) |
| `figures/` | The phase picture and the certified crossing intervals |
| `certificate.md` | Derivation, rounding conventions and the table of certified enclosures |
| `code/finite_witness.py`, `code/mpfi_check.cpp` | Two independent certificate programs (mpmath intervals; MPFI) |
| `code/check_crossing_blocks.py` | Exact rational checks of the limit sums, margins and crossing blocks |
| `code/crossing_figure.py`, `code/phase_figure.py`, `code/onset_scan.py` | Figures and floating-point onset scans (not certified) |
| `results/` | Outputs and logs of every program |
| `ci/compare_results.py`, `.github/workflows/replay.yml` | Output comparison policy and the CI replay with a negative control |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `PRIOR_ART.md`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |

## Credits

Chen, Hu, Shneer and Zou posed the conjecture, introduced the inverted-concavity criterion, settled the absolute
Cauchy and positive stable cases, and ran the simulations. Simon proved the threshold for positive stable laws on which
the low-index region rests. Devroye and James gave the product representation of stable laws. Ibragimov earlier showed
a reversal of the diversification rule for value at risk of symmetric stable portfolios. Chen, Hu, Wang and Zou, and
Chen and Shneer, proved related dominance results for other infinite-mean families.
