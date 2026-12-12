## Summary

**The picture.** Differential privacy protects the people in a dataset by adding randomness to every answer computed from it. Each answer leaks a little, and a *privacy accountant* adds up the leakage of a whole session so that the analyst can stop before a total budget (ε, δ) is spent. Smaller ε and δ mean stronger protection; δ is a small slack term, not the probability of a breach.

**The question.** Many private analyses repeatedly *select* something: the most frequent item, a good split, the next marginal to measure when generating synthetic data. The standard tool is the exponential mechanism, and its privacy loss on any pair of neighbouring datasets lies in an interval of a fixed width h, called its *range*. An analyst can fix all n selections in advance (*predetermined* use) or choose each one after seeing the earlier answers (*adaptive* use), and almost every interactive analysis is adaptive. Dong, Durfee and Rogers showed that, for mechanisms of this kind, feedback can make the best possible guarantee strictly worse, and they conjectured that the difference disappears as n grows.

**What this release shows.**

> **The conjecture holds in one metric and fails, barely, in the other.** Measured as the extra δ at a fixed ε, the worst-case difference between adaptive and predetermined use shrinks like (log n)/√n. Measured as the extra ε needed at a fixed δ, which is how budgets are usually set, it keeps growing, but only like a(h) log n with a(h) ≈ h²/72. In numbers of queries, feedback costs about (log n)/9 queries in the long run.

> **The accountant matters far more.** Software that stores the sharp worst case of a single query and then combines those worst cases (convolving privacy-loss distributions) is a weaker accountant here, because the single-query worst case mixes different mechanisms at different thresholds. The paper proves exactly how large groups of queries must be before grouping stops losing accuracy: faster than √n log n.

> **Certified numbers.** At range h = 0.1 and total budget (ε, δ) = (8, 10⁻⁶), at most 938 adaptive selections fit, against 939 fixed in advance: feedback costs one query. Convolving the one-query worst case certifies only 706, about a quarter fewer. A calculator in the package returns certified limits for other ranges and budgets.

**For comparison (uncertified).** High-precision evaluations of standard accountants, which do not carry rigorous error control, allow 238 queries (pure differential privacy at level h), 727 and 841 (zero-concentrated accounting with the standard and an improved conversion) and 843 (the exact Rényi curve of the class). So one-query convolution does worse than standard Rényi accounting, and the best standard accountant still leaves about 95 queries unused.

**What is not settled.** The constants hidden in the O(·) terms are shown to exist but are not computed, so the asymptotic laws describe trends; decisions should use the certified numbers or the calculator. The model is homogeneous: every query has the same public range, the number of queries is fixed in advance, and each query uses fresh randomness. Ranges, horizons or budgets chosen adaptively, and pipelines that mix selections with Gaussian noise steps, are not covered.

## Summary for specialists

Calls with a common public range h (log likelihood ratio in an interval of width h), fresh randomness, fixed horizon n. $A_n$ and $B_n$ are the optimal adaptive and predetermined privacy profiles (δ as a function of $x=\varepsilon$), $C_{m,k}$ the convolution of $m$ copies of the sharp $k$-call profile. With $p_t=(e^t-1)/(e^h-1)$, $t_*=\log((e^h-1)/h)$, $\mu=t_*-1+h/(e^h-1)$, $p_*=p_{t_*}$, $b^2=h^2p_*(1-p_*)$, $d=h(1-2p_*)/(2b^2)$, $\gamma=d^2/2$ and $a=b^2\gamma$:

- **Theorem 2.1.** Uniformly in $0<h\le H$ and $x$, $A_n(x)=\mathcal G+\frac{b\gamma\log n}{\sqrt n}\varphi(z)+O_H\!\big(\tfrac{b}{\sqrt n}(1+z^2)^{-1}\big)$, with $B_n$ within $O_H(b/\sqrt n)$ of the same Gaussian comparison $\mathcal G$; hence $\sup_{x\ge0}(A_n-B_n)=\frac{b\gamma\log n}{\sqrt{2\pi n}}+O_H(b/\sqrt n)$.
- **Corollary 2.2.** For fixed $\delta\in(0,1)$ and $B=b\sqrt n\to\infty$, $\varepsilon_{A_n}(\delta)-\varepsilon_{B_n}(\delta)=a\log n+O\big(b^2\{1+(\log n)/B\}\big)$, with $a=h^2/72+O(h^4)$; small-range limits for $h\sqrt{\log n}\to\tau$ and $h=2\beta/\sqrt n$.
- **Corollary 2.3.** $N_B(\varepsilon)-N_A(\varepsilon)=\frac{a}{\mu}\log N_B(\varepsilon)+O_{h,\delta}(1)$ with $a/\mu=1/9+O(h^2)$.
- **Section 4.** Error of convolving sharp $k$-call block profiles; at fixed $h$ it vanishes exactly when $k/(\sqrt n\log n)\to\infty$. Small-range variance ratio $q_k=1+(\log k)/(9k)+O(1/k)$, with $q_1=4/3$ and $q_2=29/24$ enclosed by integer arithmetic.
- **Proposition 5.1 and Section 5.** A two-sided finite algorithm for the adaptive optimum; certified limits $N_A=938$, $N_B=939$ and $706$ for $C_{n,1}$ at $h=0.1$, $(8,10^{-6})$; certified budgets at $n=10,100,1000$; uniform gap enclosures; certified extra ε at $h=1$ for $25\le n\le800$.

All $O(\cdot)$ constants are existential.

## Technical account

![Two panels. Left: the certified extra epsilon needed for adaptive rather than predetermined choice at range 1, against the number of calls on a logarithmic axis from 25 to 800, for delta 0.01 and delta 10 to the minus 6; both curves rise steadily, with dotted reference lines of the asymptotic slope. Right: horizontal bars of the largest number of calls of range 0.1 that fit in the budget (8, 10 to the minus 6) under seven accountants: pure DP at level h 238, one-call convolution 706, zCDP standard conversion 727, zCDP improved conversion 841, exact Rényi improved conversion 843, adaptive 938 and predetermined 939; dark bars are certified and light bars uncertified.](/assets/figures/adaptive-choice-bounded-range-privacy-adaptivity.png "Figure 1 of the paper. (a) Certified extra ε needed for adaptive rather than predetermined choice at range h = 1, for two values of δ; dotted lines have the asymptotic slope a(h) log n, anchored at the last point. (b) Largest number of calls of range h = 0.1 that fit in (ε, δ) = (8, 10⁻⁶) under different accountants. Dark bars are certified; light bars are high-precision evaluations without rigorous error control.")

**Where the logarithm comes from.** Dong, Durfee and Rogers reduced the problem to a binary experiment: at each step the analyst picks an action t in [0, h], and the privacy loss is either t or t − h. One action, t*, maximises the expected loss of a call, and always using it gives a normal approximation with mean nμ and variance nb². Near t* the variance changes to first order while the mean changes only to second order. An adaptive analyst can therefore buy extra spread, at negligible cost in mean, on exactly those histories where extra spread helps. The gain at each step is of order 1/n in the density coefficient, and summing over the horizon produces log n.

**Two readings of the conjecture.** The profile flattens as n grows, so a vertical difference that vanishes (δ at fixed ε, the metric of the original paper) can still correspond to a horizontal difference that grows (ε at fixed δ). Theorem 2.1 gives both at once through a uniform expansion; Corollary 2.2 inverts it. Corollary 2.3 converts the extra ε into queries.

**Why one-call convolution loses.** The sharp one-call profile is the worst case at every threshold separately, but different thresholds are attained by different mechanisms. Representing it as a single loss distribution gives mean about h²/6 per call instead of μ ≈ h²/8, so the excess in ε grows linearly, like nh²/24. Grouping k calls and convolving the sharp k-call profile reduces the error, and the paper locates the exact threshold: the block length must grow faster than √n log n.

**The certified numbers.** The finite tables come from a two-sided algorithm. Upper bounds use chords of the convex profile with an explicit lift on each mesh cell; lower bounds evaluate a feasible policy. The adaptive program uses IEEE binary64 arithmetic with directed widening and decides every uncertain geometric predicate with GMP rationals; the predetermined and convolution programs use directed decimal arithmetic. The block ratios q_k come from a separate integer computation with no exponentials. At h = 0.1 the log n term is still hidden by the bounded remainder at every computable horizon, so the paper adds certified budgets at h = 1, where the extra ε rises from about 0.057 to 0.090 between 25 and 800 calls at δ = 0.01. Those increments have not yet reached a log 2, so the data are consistent with the theorem without measuring its coefficient.

## Evidence, assurance and limitations

**Evidence.** Every asymptotic result has a written proof in the paper, which also has a claims table, a notation table, a figure and a plain-English summary. The package computes the finite results with explicit error control:

- `code/adaptive.cpp`, `code/invert.py`, `code/fixed.py` and `code/envelope.py` enclose the adaptive, predetermined and one-call convolution profiles and invert them; `code/run.py` reproduces the inverse-budget table, `code/capacity.py` the six integer decisions 938/939, 939/940 and 706/707, and `code/global_gap.py` the uniform gap enclosures.
- `code/blocks.cpp` and `code/check_blocks.py` compute the block ratios in integer arithmetic; `code/identities.py` checks the symbolic identities, including a = h²/72 + O(h⁴) and a/μ = 1/9 + O(h²).
- `code/calculator.py` returns certified limits for other rational ranges and budgets, and prints the rule of thumb N_A ≈ N_B − (a/μ) log N_B and the standard accountants with an uncertified label.

"Certified" means directed rounding and explicit error bounds under the arithmetic assumptions of Appendix A of the paper: IEEE binary64 behaviour with fused multiply–add contraction disabled (set by a source pragma and a compiler flag, which cannot be checked at run time), correctly rounded Python decimal functions, and GMP. The standard-accountant figures are high-precision evaluations without rigorous error control. A separate floating-point program written without reference to the certified code (`code/independent_check.py`) agrees with the certified adaptive budgets to within 2 × 10⁻⁸, with the predetermined budgets to all printed digits and with the convolution budgets to within 10⁻⁷, and places all six integer decisions on the same side of δ; it guards against implementation errors and is not a certificate.

At release the frozen package was replayed once from a fresh copy on one thread. All six certified commands reproduced their recorded outputs exactly, the calculator returned 939 and 938, and the rebuilt paper had identical text. Deliberately altered copies were rejected: `capacity.py` failed when asked to certify 939 adaptive calls, `run.py` failed when one digit of the n = 1000 budget was changed, and `check_blocks.py` failed when one entry of the integer block table was changed. GitHub CI on Linux reruns the certified commands and compares their outputs with the recorded logs.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five readings from different perspectives examined the paper, a separate adversarial AI audit in three parts (main theorem and inversion; block convolution; finite algorithm and arithmetic) reconstructed the constants and key lemmas and found no mathematical error, and a separate reimplementation, written without reference to the certified code, checked the numbers. The objections led to the two readings of the conjecture being stated, the h = 1 table, Corollary 2.3, the comparison with standard accountants, the arithmetic appendix and added prior work. The proofs are not formalised in a proof assistant. None of this is peer review.

**Limitations.**

- All O(·) constants are existential; the asymptotic results describe trends, not certificates.
- At fixed h the log n coefficient is supported by proof, not by the finite data.
- The rule of thumb N_A ≈ N_B − (a/μ) log N_B matched the certified adaptive limit in four settings; that agreement is empirical, and Corollary 2.3 controls the difference only up to a bounded number of calls.
- The standard-accountant comparisons and the independent reimplementation are uncertified.
- Homogeneous model only: one common public range, a fixed horizon and fresh randomness; nothing is claimed for ranges that differ between calls, for adaptively chosen ranges, horizons or budgets, or for mechanisms outside the bounded-range class.
- The certified numbers rest on the stated hardware, compiler and library assumptions. The certified scripts must be run with Python assertions enabled; `run.py` and `global_gap.py` refuse to run under `python -O`, while the others then skip their checks.
- The figures are worst cases for an idealised model; they are not a harm estimate for any deployed system, and ε = 8 illustrates an accounting decision without recommending a privacy level.

## Relationship to earlier work

The binary reduction, the predetermined formula, the adaptive recursion and the conjecture are due to Dong, Durfee and Rogers; bounded range itself was introduced by Durfee and Rogers for the exponential mechanism of McSherry and Talwar. For ordinary ε-differential privacy the adaptive and predetermined worst cases coincide (Kairouz, Oh and Viswanath), and computing optimal composition for heterogeneous ranges is hard (Murtagh and Vadhan). The constant μ also appears in the exact zero-concentrated characterisation of Harrison and Manurangsi; the sharp one-call profile is given by Ganev et al., and the looseness of convolving worst-case pairs has been noted by Ganev et al. and, for subsampled mechanisms, by Lebeda et al. Central limit theorems for privacy loss (Sommer, Meiser and Mohammadi; Dong, Roth and Su) give the first-order Gaussian behaviour; what this paper adds is the second-order log n term, its consequences for budgets and query counts, the block threshold and certified finite comparisons. Adaptively chosen budgets are the subject of privacy filters and odometers (Rogers, Roth, Ullman and Vadhan; Whitehouse et al.; Tran et al.), which this paper does not cover.

A related Evidence Press release, [*Asymptotic worst cases and finite certificates for shuffled Gaussian mechanisms with adaptive queries*](https://doi.org/10.5281/zenodo.25102316), studies adaptive queries for a different mechanism class (shuffled Gaussian mechanisms in private training) and shares no result with this one. The literature search was bounded and mostly English-language, and no priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Privacy-accounting researchers | The answer to the Dong–Durfee–Rogers conjecture in both metrics, the √n log n block threshold and a certified algorithm for the adaptive optimum | Unrefereed; O(·) constants are not computed |
| Engineers of private analytics and synthetic-data pipelines | Evidence that adaptivity costs very little for bounded-range selections, while one-query convolution of worst cases can cost a quarter of the budget; a calculator for certified limits | Homogeneous model; mixed pipelines with Gaussian steps are not covered; accountant comparisons are uncertified |
| Developers of privacy-loss-distribution software | A quantified warning about convolving sharp one-call profiles, and how large blocks must be | The threshold is asymptotic; use certified computations for decisions |
| Interested non-specialists | A clear example of how "the cost of adaptivity" depends on how the cost is measured | Worst-case figures for an idealised model, not a harm estimate |

## Why the problem matters

Privacy budgets are finite, and every query an accountant over-charges is a query the analyst cannot run. Interactive analysis is almost always adaptive, so knowing what feedback really costs for the most common selection mechanism tells practitioners whether they need to plan queries in advance. The comparison of accountants shows that the larger losses come from the accounting method, which practitioners can change.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with Python 3.11 or later (NumPy, SciPy, SymPy, mpmath, matplotlib), a C++20 compiler and GMP:

```sh
shasum -a 256 -c SHA256SUMS                 # or sha256sum -c on Linux
cd code
export CPPFLAGS=-I/opt/homebrew/include LDFLAGS=-L/opt/homebrew/lib   # macOS with Homebrew GMP only
python3 -B run.py                           # about 40 s; ends "Reproduced results.csv."
python3 -B capacity.py                      # the six integer decisions
python3 -B calculator.py 1 10 8 1e-6 --compare   # about 2 minutes; N_B = 939, N_A = 938
```

Run every certified script with assertions enabled (no `-O`). README.md lists the remaining commands (`envelope.py`, `global_gap.py`, `check_blocks.py`, `identities.py`, `accountants.py`, `independent_check.py`, `make_figure.py`) with their measured times, and `data/replay_*.log` holds the recorded outputs to compare against. `tectonic manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of the proof of Theorem 2.1 (Section 3) and of the block estimates of Section 4.
- Extend the recursion to pipelines that mix bounded-range selections with fixed Gaussian steps.
- Explicit constants for the O(·) terms, or a certified computation that reaches the regime where the a log n increments can be measured.
- Heterogeneous ranges, and adaptively chosen ranges, horizons or budgets through privacy filters.
- Certified versions of the standard-accountant comparisons.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `figures/adaptivity.pdf` | The paper, its LaTeX source and Figure 1 |
| `code/adaptive.cpp`, `invert.py`, `fixed.py`, `envelope.py` | Certified adaptive, predetermined and one-call convolution profiles and their inversion |
| `code/run.py`, `capacity.py`, `global_gap.py`, `results.csv` | Drivers for the certified tables and the certified inverse budgets |
| `code/blocks.cpp`, `check_blocks.py`, `identities.py` | Integer computation of the block ratios; symbolic checks |
| `code/calculator.py`, `accountants.py`, `independent_check.py`, `make_figure.py` | Practitioner calculator; standard accountants and independent reimplementation (both uncertified); figure script |
| `data/` | Block and capacity tables, the h = 1 gaps, development and release replay logs |
| `README.md`, `code/README.md`, `AI_INDEX.md`, `REVIEW.md` | Guides, arithmetic and error budget, machine-oriented index, internal review record |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-CC0.txt`, `LICENSE-MIT.txt` | Citation and archive metadata; CC0-1.0 for the text, MIT for the code |
