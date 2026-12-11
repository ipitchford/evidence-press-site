## Summary

**The picture.** Differential privacy limits how much any one record can change what a computation releases. Machine-learning models are trained privately with DP-SGD: each record's gradient is clipped, the clipped gradients of a batch are summed, and Gaussian noise is added to the sum before it is used. The *noise multiplier* is the standard deviation of that noise in units of the clipping bound. How the batches are formed matters for the privacy accounting. Many implementations shuffle the data once per pass (epoch) and cut it into equal batches. The training procedure may also choose each query (the computation applied to the records of the next batch, such as a gradient at the current model) after seeing the earlier noisy outputs, and the accounting has to cover that adaptivity.

**How the guarantee is measured.** A differential-privacy guarantee has two numbers. The privacy parameter $\varepsilon$, also called the privacy budget, caps by a factor $e^{\varepsilon}$ how much one record can raise the probability of any outcome; the failure probability $\delta$ is a small slack allowed beyond that cap. The guarantee must hold in both directions: *forward*, comparing a run that contains the record with a run in which it is replaced by a record that contributes nothing (*zero-out*), and *reverse*, the same comparison the other way round. The smallest valid $\delta$ at a given $\varepsilon$ is set by the worst case over the data and over the ways training can choose its queries.

**The question.** Chua and colleagues proposed one simple pair of Gaussian mixtures as the worst case for this setting. If the pair were the worst case, privacy accounting for a large class of training procedures would reduce to a calculation with two distributions. Mausberg, Shmalo and an anonymous preprint then showed that adaptive procedures beat the pair at every finite number of batches. How much can the pair understate the true worst case?

**What this release shows.**

> **For a fixed privacy parameter, noise that is fixed or falls slowly, and not too many passes, the standard pair is worst to first order in the forward direction as the number of batches grows: the true worst-case failure probability and the pair's differ by a factor that tends to one. At practical sizes that factor can still be large; certified finite bounds limit it.**

- **The asymptotic answer.** Fix the privacy parameter, let the noise be fixed or fall slowly as the number of batches grows, and keep the number of passes below an explicit power of the number of batches. Then, in the forward direction, the true worst-case failure probability and the pair's differ by a factor tending to one (Theorem 2.1). This holds uniformly over record values, batch sizes, dimensions and adaptive policies. In the reverse direction a different example is worst to first order.
- **The tool.** The proof swaps the hidden batch positions of two records while keeping the released outputs fixed. This gives a finite inequality that holds at every size (Corollary 3.4), and that inequality drives every certified upper bound in the paper.
- **At practical sizes.** Take one pass, privacy parameter $\varepsilon = 1$ and noise multiplier 1. Certified brackets confine the factor to within 2.63 at 1,000 batches and 1.07 at a million (Proposition 5.1, Figure 2). At noise multiplier 2 the factors are 14.3 and 1.24. The asymptotic statement alone is therefore not a deployment guarantee.
- **Benchmarks.** The paper revisits twelve settings published by Mausberg, each with 1,000 batches and $\delta = 10^{-8}$. The finite inequality certifies smaller sufficient privacy budgets than the published ones in seven of them, by 0.6–17.7%, and larger ones in five, by 1.1–9.0%. One example is five passes at noise multiplier 2, where the certified upper endpoint is 0.690 against a published 0.71. New lower tests, which show which budgets are too small, beat the per-pass maximum test, recomputed in the same arithmetic, in eleven of the twelve settings, by up to 40.3%. Both asymptotic formulas miss many certified intervals: the rare-event formula of Theorem 2.1 falls outside seven of the twelve and the moderate-deviation formula of Theorem 2.4 outside all twelve. Finite certificates therefore remain necessary.

**What this does not claim.**

- The pair is not shown to be the worst case at any finite size, and the finite counterexamples are prior work.
- The paper gives no rate for the asymptotic error and does not find the exact finite worst case for three or more batches.
- Theorems 2.3 and 2.4, on many passes, are proved but have no numerical test.
- Published comparator values were transcribed, not rerun.
- No training system or data set was audited.
- This is AI-assisted research, internally checked; it is not peer reviewed and not formalised.

## Summary for specialists

Take $bT$ records, $T \ge 2$. In each of $K$ passes a uniform secret permutation splits them into $T$ batches of size $b$. Before each batch a policy chooses a query into the unit ball of $\mathbb{R}^d$ from the released transcript and independent coins. The mechanism releases the batch sum plus $\mathcal{N}(0,\sigma^2 I_d)$ noise. Write $\lambda = e^{\varepsilon}$, $c = \lambda - 1$, $s = 2/\sigma$ and $D_\lambda(P,Q) = \int (dP - \lambda\, dQ)_+$ for the hockey-stick divergence. $\Delta_+$ and $\Delta_-$ are the worst forward and reverse zero-out divergences, and $\Delta_R$ is the worst replacement divergence. Let $L_v(z) = \exp(vz - v^2/2)$, $H_v(x) = \mathbb{E}(L_v - x)_+$ and $\ell = \log T$. Put $B(q) = (1-q/2)^2/(2q)$, with $r(q) = 1-q$ for $q \le 2/3$ and $r(q) = B(q)$ for $2/3 < q < 2$.

**Theorem 2.1.** Fix $\varepsilon > 0$. Suppose $s$ is bounded away from zero, $s^2/\ell \to q \in [0,2)$ and $\limsup \log K/\ell < r(q)$. Then, uniformly over data, $b$, $d$ and measurable adaptive policies,
$$\Delta_+ \sim \Delta_R \sim K\,H_s(Tc),$$
$$\Delta_- \sim K\,H_{s/2}(Tc) = o\big(K\,H_s(Tc)\big).$$
The reference pair of Chua et al. attains the first two equivalents, and a different example attains the reverse one. If one permutation is reused in every pass, $s$ is bounded away from zero and $Ks^2/\ell \to q \in [0,2)$, the three equivalents hold without the factor $K$ and with $\sqrt{K}\,s$ in place of $s$.

**Corollary 2.2.** Under the hypotheses of Theorem 2.1, with fresh permutations, the least valid $\delta$ at $\varepsilon$ is asymptotic to the forward divergence of the $K$-fold reference pair. The pair is not a worst case in the reverse direction, so its privacy-loss distribution should not be composed with other mechanisms as if it were a dominating pair.

**Lemmas 3.2–3.3 and Corollary 3.4.** First, exchange the target with an ordinary label at a fixed transcript. Then dominate the adaptive likelihood weights in convex order by independent Gaussian ones. The result bounds $D_\lambda(P,Q)$, for every $T$, $b$, $d$ and policy, by two one-sided expectations of $U$ and $V'$, which for fresh passes are products over passes of means of $T-1$ independent likelihood ratios.

**Proposition 5.1 (certified computation).** Take one pass, zero-out adjacency and $\varepsilon = 1$. The certified upper and lower brackets of $\Delta_+$ differ by factors of at most 2.63 at $T = 10^3$ and 1.07 at $T = 10^6$ when $\sigma = 1$. When $\sigma = 2$ the factors are 14.3 and 1.24.

**Theorem 2.3.** With zero-out and fresh permutations, for $s^2 = q\ell$ with $0 < q < 2$, both divergences go from zero to one across an explicit pass scale $K_*$, with explicit limiting profiles at that scale. The profiles are Gaussian below $q = 2/3$, have half the variance at $q = 2/3$, and follow an infinitely divisible jump law above it. These are the regimes known for independent sparse Gaussian contamination. The theorem shows that they persist with one shift per pass and adaptive queries.

**Theorem 2.4.** With fresh permutations, at fixed noise with $K/T \to \tau$, the divergences converge to a Gaussian-DP curve with explicit variances. A moderate-deviation refinement holds for small $\varepsilon$.

Theorems 2.3 and 2.4 are proved but have no numerical test.

## Technical account

**One hidden label per batch.** Any batch size reduces to batches that each hold one hidden representative (Lemma 3.1). Given the representatives and the filler records, the filler sum is a known translation at each step, because each query depends only on the released prefix. The same reduction appears in Mausberg's paper and in two of the anonymous preprints.

**Exchanging labels.** Freeze the released transcript. Swapping the target's slot with an ordinary label's slot changes the likelihood by an explicit weight (Lemma 3.2). Averaging over the swap writes the adaptive likelihood ratio in terms of two averages of conditional density ratios. Lemma 3.3 dominates these adaptive weights, in convex order, by means of independent Gaussian likelihood ratios that no longer depend on the policy. Corollary 3.4 combines the three steps into a finite inequality.

**One big jump.** With $T$ slots per pass, the likelihood ratio of a pass exceeds $\lambda$ essentially only when the single shifted slot pushes it there alone. This is the subexponential large-deviation mechanism of Denisov, Dieker and Shneer, and $H_s(Tc)$ is the expected excess of one such event. Section 4 shows that, under the hypotheses of Theorem 2.1, the bound of Corollary 3.4 and the reference pair agree to first order.

**Certified numbers.** Upper endpoints come from Corollary 3.4. At one pass they use a sharper bound with explicit exponential-moment estimates (Appendix B). At the benchmark settings they are computed by convolving discretised laws, with every rounding in the safe direction and every lost unit of probability charged in full (Appendix A). Lower endpoints come from fixed tests on the reference example: the maximum test, a test on the two largest observations at noise multiplier 1, and a completed-square row test at noise multiplier 2, adapted from Feldman and Shenfeld. All values are enclosed with outward-rounded GNU MPFR interval arithmetic and exact integer convolution.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a hand-written proof. Sixteen scripts recompute every certified number with outward-rounded MPFR interval arithmetic and exact integer convolution, and match their stored logs byte for byte. Exact rational enumeration checks the exchange identity for $T = 2$ to 5. Two independent floating-point cross-checks agree: numerical quadrature of the two-batch problem, and a floating-point convolution at 1,000 batches. They certify nothing. Comparator values from Mausberg's Table I were transcribed, not recomputed. Archived calculations of Feldman and Shenfeld are compared in Table 7.

**Release replay.** At release the sixteen certified scripts were run again from a fresh extraction of the package, with the README command as written. The environment was CPython 3.12.11, mpmath 1.3.0, GNU MPFR 4.2.2 and GMP 6.3.0, on one thread. All sixteen matched their stored logs byte for byte. Three negative controls were each caught: one changed digit in a stored log, one changed value in benchmarks.csv, and running with assertions disabled. GitHub CI reruns the same checks on Linux on every push. The floating-point cross-checks and the optional parameter search (`bracket.py --search`) were not rerun at release.

**Assurance.** The research, proofs, code and drafting were carried out with AI assistance. The work was internally checked:

- a five-role AI-assisted review of the source draft;
- independent code by the revising lead;
- two rounds of adversarial audit by a second AI model family, nine audits in all;
- a verification re-review with spot recomputation;
- a full replay.

Every finding and its resolution is recorded in `REVIEW.md`. The paper is not peer reviewed, and no proof is formalised in a proof assistant.

**Limitations.**

- Theorem 2.1 needs fixed $\varepsilon > 0$ and a strict gap in the pass exponent. It gives no rate for its $o(1)$ and no relative estimate near the transition.
- The certified lower endpoints come from the reference example with fixed queries. They do not show how much adaptation itself adds at finite $T$.
- The results cover the whole sequence of noisy releases, with uniform secret shuffles, fresh Gaussian noise and responses in the unit ball. Releasing only a final model can cost less. Partial shuffles, dropped or padded final batches and add-or-remove adjacency need separate treatment.
- No particular training system or data set was audited.

## Credit and relationship to earlier work

- The conjectured worst-case pair is Conjecture 3.2 of Chua, Ghazi, Kamath, Kumar, Manurangsi, Sinha and Zhang (ICML 2024).
- The finite counterexamples are by Mausberg, by Shmalo and by an anonymous preprint; they are not results of this paper. Mausberg's paper also gives certified accounting intervals at 1,000 batches, and its published endpoints are the comparison values in Table 5.
- Feldman and Shenfeld supplied the clone-based accountant, the nonnegative completed-square test and multiscale convolution; the last two are used in parts of the calculations. Their archived calculations are compared in Table 7, and their data file ships unchanged under their MIT licence.
- The sparse-detection limits behind Theorem 2.3 go back to Ingster and to Donoho and Jin. The heteroscedastic Gaussian form is that of Cai, Jeng and Jin, and the general treatment that of Ditzhaus and Janssen.
- Three anonymous preprints treat related questions: the exact two-batch worst case and the identical-record hypothesis, identical-record optimality at three batches with high noise, and when shuffling gives no amplification. Two of them controlled the same quantity on a logarithmic scale and the third for identical ordinary records; Theorem 2.1 gives the relative, first-order statement for heterogeneous records. These preprints are anonymous, and this release makes no claim about who wrote them.

No priority claim is made. No earlier Evidence Press release concerns differential privacy; the releases on random reshuffling concern optimisation, not privacy.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Privacy engineers using shuffled DP-SGD | Certified bounds at twelve settings; the finite inequality | First-order only; no system audited |
| Privacy-accounting researchers | Label exchange; finite comparison | Theorems 2.3–2.4 untested numerically |
| Probabilists and statisticians | Detection limits with adaptive queries | Limits known for independent contamination |

## Why the problem matters

Shuffling into equal batches is how much private training is actually run. Analyses usually assume Poisson subsampling, in which each record joins each batch independently, and Chua and colleagues showed that accounting for a shuffled implementation that way can understate the privacy loss substantially. A worst-case pair would make accounting for shuffled, adaptive training a calculation with two distributions. The counterexamples showed that the pair is not exact, which left practitioners without a measure of how far off it could be. This release bounds that gap: in the forward direction and at a fixed privacy parameter, the pair is accurate to first order when batches are many, and at the batch counts used in practice the gap can be large, so finite certificates are needed.

## How to inspect or reproduce the recorded checks

From the unpacked archive, on a Mac with GNU MPFR and GMP from Homebrew and with uv installed:

```sh
shasum -a 256 -c SHA256SUMS
env OMP_NUM_THREADS=1 DYLD_FALLBACK_LIBRARY_PATH=/opt/homebrew/lib \
  uv run --no-project --python 3.12 --with mpmath==1.3.0 python3 -B verify.py
```

On Linux, `sha256sum -c SHA256SUMS` and `python3 -B verify.py` with libmpfr, libgmp and mpmath 1.3.0 installed are equivalent. `verify.py` first checks that `benchmarks.csv` and `one-pass-comparison.csv` agree with the logs. It then runs the sixteen scripts in `checks/` and compares each output byte for byte with its stored log. Keep Python assertions enabled: `verify.py` refuses to run under `python -O`. On the tested Mac the full replay took 144 seconds on one thread, with peak memory of about 1.6 GB. `README.md` explains what each script establishes and how to rebuild the paper, figures and one-page guide.

## The most valuable next projects

- Find the exact finite worst case for three or more batches. At two batches it is known in dimension at least two.
- Settle the identical-record hypothesis: whether identical ordinary records suffice for the worst case at every finite number of batches.
- Give an explicit rate for the $o(1)$ in Theorem 2.1.
- Find a pair that dominates in both directions, so that its privacy-loss distribution composes with other mechanisms.
- Build a finite accountant that keeps the covariance Corollary 3.4 discards. It might tighten the bounds at noise multiplier 2 with many passes, and the wide brackets at small batch counts.

## What is in the evidence package

| Path | Contents |
|---|---|
| `shuffled-gaussian-privacy.pdf`, `.tex` | The paper (33 pages) |
| `fig-brackets.pdf`, `fig-regimes.pdf` | The paper's two figures |
| `privacy-decisions.pdf` | One-page guide to two decisions |
| `verify.py`, `replay.txt` | Replay driver and recorded output |
| `build_tables.py`, `make_figures.py`, `make_brief.py` | Rebuild the tables, figures and guide |
| `checks/` | Sixteen certified scripts and logs |
| `crosschecks/` | Two floating-point cross-checks |
| `benchmarks.csv` | Table 5 endpoints |
| `one-pass-comparison.csv` | Table 7 comparison |
| `mausberg-table-I.csv` | Transcribed comparator values |
| `evidence.md` | Sources and comparisons |
| `REVIEW.md` | Findings and responses |
| `AI_INDEX.md` | Claims and files index |
| `LICENSE.md`, `licences/` | Licences |

Release records: `README.md`, `CITATION.cff`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt` and `SHA256SUMS`. Text, figures, logs and data produced here are CC0-1.0 and original code is MIT. `checks/fsdata.json` is Feldman and Shenfeld's archived data under their MIT licence (`checks/fslicense.txt`). `mausberg-table-I.csv` transcribes numerical endpoints with citation.
