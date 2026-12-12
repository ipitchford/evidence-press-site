## Summary

**The picture.** A survey records which labels turned up in each observation: the tree species found in a forest plot, the genome positions covered by a sequencing read, the products on a shop invoice. One observation can record many labels at once, and labels recorded together are not independent of one another. The *sampling law* is the unknown probability distribution of what one observation records; the theory assumes that every observation of both surveys is drawn independently from one such law. A natural question is how many labels never seen so far a second survey would find, and forecasts of that number guide how much further sampling, sequencing or stock planning is worthwhile. For one label per observation this is the classical unseen-species problem, whose classical answer is the forecast of Good and Toulmin (1956).

**The question.** The companion release, [When discoveries come in groups](/releases/when-discoveries-come-in-groups/) (DOI 10.5281/zenodo.25101130), proved that for overlapping observations the error of the Good–Toulmin forecast has a normal limit, and gave a variance estimate that makes its prediction interval valid in the long run. It left open how accurate *any* forecast can be. Suppose the first survey had $n$ observations and the second will have $m$, with ratio $r=m/n$ at most 1 (so the second survey at most doubles the total effort), and suppose no observation records more than $B$ labels. What is the smallest error that a forecast can guarantee, whatever the labels' frequencies?

**Worst case and typical case.** A *worst-case* guarantee is an error bound that holds for every possible set of label frequencies, including the least favourable one. On the frequencies met in an actual survey, the *typical case*, a forecast can do much better than its worst case, and the forecast that is best in the worst case need not be the most accurate one there. The sharp results below are all worst-case statements.

**What this release shows.**

> **Up to doubling, the best possible worst-case error is now known to first order, with an explicit constant.** At doubling ($r=1$) with fixed survey sizes it is $0.993681\,nB^2$ in mean squared error, so the root mean squared error is almost exactly $B\sqrt n$. When the sizes are random (Poisson with known means), a simple adjustment that uses the realised number of first-survey observations lowers the worst-case constant from 2 to $1.206098$.

- **Sharp constants for every ratio.** For every $r$ up to 1, fixed or Poisson survey sizes, and either the realised number of new labels or its conditional mean given the first survey, the smallest worst-case mean squared error that any forecast can achieve, linear or not, is $nB^2C(r)$ to first order, with an explicit constant $C(r)$ (Theorem 1, Figure 1 of the paper).
- **Intervals and their uncertainty.** The sharp error probability and expected length of prediction intervals (Theorem 13), with an interval that attains them; a variance estimate whose ratio to the true variance tends to 1 (Theorem 10); and proofs of why simpler estimates fail. Without damping, the natural variance estimate can be negative with limiting probability $0.316435$ on one sampling law (Proposition 11), and with fixed survey sizes no estimate built only from per-label totals can have that ratio property: it needs counts of labels seen together (Theorem 12).
- **Worst case versus typical case.** The incidence extrapolator of Chao and colleagues (2014), which the companion release found more accurate than Good–Toulmin at doubling in its forest simulations, has error of order $n$, not $\sqrt n$, on some sampling laws (Proposition 14). Any interval around it that keeps its coverage on every law must therefore have an expected width of order $n$ on some laws, far above the sharp width of order $\sqrt n$. A smoothed forecast keeps the sharp worst-case constant at doubling and removes most of the avoidable error on easy laws (Corollary 15).
- **A change between the surveys.** The sharp extra cost when the second survey samples from a slightly different law, given an outside bound on the change (Theorem 16).
- **Beyond doubling.** Slightly above doubling the same constants persist until $(r-1)\log n\approx 2\log\log n$, and the paper describes the transition there (Theorem 18). This is a statement about astronomically large surveys.

**What is new relative to the companion.** The companion proved the normal limits on which the intervals rest, gave a variance estimate with binomial weights and an optional full-row trim (labels present in every first-survey observation are removed before the variance is estimated), and left open the sharp constants, the Poisson count adjustment and any interval centred on the extrapolator. Relative to the companion, everything in the list above is new. The normal limits are reused from the companion and marked as known; Proposition 11 refines the companion's finding that the undamped estimate can fail, by giving its limiting law. The release also adds the record of comparisons with genuinely separate second surveys below. It cites the companion and does not amend it; the companion's procedure is unchanged, and on small forest matrices, with its full-row trim, it remains the better-calibrated one.

![Histogram of forecast minus observed counts of newly covered genome positions over 499,999 random reallocations of the same sequencing reads between two runs, centred near zero and spanning about −6,000 to 6,000; a vertical line marks the actual split of the two runs at −7,584 positions, far in the left tail](/assets/figures/predicting-discoveries-overlapping-observations-reallocation.png "Title-page figure of the paper. Random reallocations of intact sequencing reads between the two runs: the actual split, at −7,584 positions, lies far in the tail.")

**What the data show.** On random splits and reallocations of a single collection of sequencing reads or invoices, the intervals behaved as designed, close to their nominal 95%. In the five comparisons where the second survey was genuinely later or separate (two sequencing comparisons, retail invoices from a later period, and two forest re-censuses twelve years apart), the interval covered the outcome once and missed four times. The retail forecast followed a plan fixed before the data were obtained and carrying a signed timestamp: it predicted 55 stock codes not seen in the earlier period (interval 34–76); the later invoices contained 216. On a sequencing comparison the forecast fell short by 7,584 genome positions, far in the tail of what random reallocations of the same reads produce. The failures are evidence that the two surveys did not follow one common law, not that the calculations were wrong. In forest simulations, where both surveys are drawn from one small set of recorded plots, the companion's procedure with its full-row trim was better calibrated; the procedure here fell short of 95% coverage in most settings, as low as 48.27% at Panama under Poisson sizes even with the same trim.

**What this does not claim.** Every sharp statement is a worst case over all label frequencies, in the limit of large surveys with $B$ fixed. It does not rank forecasts on any particular data. Coverage is averaged over both surveys, not conditional on the survey in hand. Nothing here estimates from the data how much the sampling changed between surveys, and the result beyond doubling gives no interval.

## Summary for specialists

Rows are independent random subsets of a countably infinite set of labels, drawn from a common law $P$ with at most $B$ labels each, under a fixed-size design or a Poisson design with known means; $d\in\{F,P\}$ names the design. $U$ is the number of labels absent from $n$ training rows and present in $m=rn$ further rows, $r\in(0,1]$, and $H$ its conditional mean given the training rows. Forecasts $T$ are any measurable functions of the training rows. Asymptotics are as $n\to\infty$ with $B$ fixed, uniformly over all row laws $P$.

- **Theorem 1 (sharp risk).** For $Y\in\{U,H\}$ and either design, $\inf_T\sup_P \mathbb E_P(T-Y)^2=nB^2C_{Y,d}(r)(1+o(1))$. At $r=1$: $C_F=0.993681$ for $U$ with fixed sizes (attained by Good–Toulmin), $C_P=1.206098$ for $U$ with Poisson sizes (attained by a count-adjusted forecast; the unadjusted worst case is $r(1+r)=2$), and $C_H=0.847573$. Under Poisson sizes $C_P(r)=r$ for $r\le(\sqrt{17}-3)/2\approx0.5616$. The lower bound uses a prior that keeps block totals fixed, an information inequality and a projection of the discovery residual onto the scores (Section 5). The one-step constant $0.608037$ (Corollary 3) is known (Yi and You) and recovered.
- **Theorem 13 and Theorems 10–12.** With $C$ the constant of Theorem 1 for $U$, $\Phi$ the standard normal distribution function and $z_{1-\alpha/2}$ its quantile, $\lim_n\inf_T\sup_P\Pr\{|T-U|>tB\sqrt n\}=2\Phi(-t/\sqrt C)$, and every uniformly valid $1-\alpha$ interval has worst-case expected length at least $2z_{1-\alpha/2}B\sqrt{nC}$ asymptotically; the forecast attains the first bound and the interval around it with a fixed half-length attains the second. Section 9.2 gives a data-dependent version using a damped, ratio-consistent variance estimate from joint counts (Theorem 10). At $r=1$ under the Poisson design there is a fixed law with $B=2$ and a sequence of efforts along which the undamped estimate is negative with limiting probability $\mathbb E\,\Phi(-Z^2/\sqrt2)=0.316435$ (Proposition 11). With fixed totals no estimator from the labelled counts alone is ratio consistent: two classes with variance ratio exactly $B$ cannot be told apart with vanishing error (Theorem 12).
- **Proposition 14 and Corollary 15.** For the incidence extrapolator $\widehat U_C$ with single-label rows, $(\widehat U_C-U)/n\to\kappa$ in probability on explicit laws, with $\kappa=-0.0276$ at $r=1$ and $-0.00457$ at $r=1/2$. A smoothed forecast with tapered coefficients attains $C_{Y,d}(1)$, and a fixed-width interval around it has sharp worst-case length at doubling.
- **Theorem 16 and Corollary 17.** If the future single-draw law is within total variation $\delta_n$ of the past one, the sharp risk becomes $B^2\bigl(nC_Y+m^2b_n^2\bigr)$ to first order, with $b_n=\min(\delta_n,1/2)$; a change of order $1/\sqrt n$ can already affect the first-order error. The sharp tail probability and interval half-width under such a change are also given. Finite-sample enlargements are given for fixed totals.
- **Theorem 18 (transition).** With $L=\log n$, $r=1+s$, $s>0$, $s\to0$ and $s\sqrt L\to0$, the minimax risk divided by $nB^2$ equals $G_Y(Q)+o(1+Q)$, where $Q=4e^{D}$, $D=sL/(1+r)-\log L$ and $G_Y$ is an explicit maximisation over a two-part mixture of label intensities. The doubling constants persist while $sL-2\log L\to-\infty$, and the normalised risk diverges when $sL-2\log L\to+\infty$. Every error term is a power of $\log n$.

## Technical account

![Four curves against the effort ratio r from 0 to 1, in units of nB²: the worst case of the Good–Toulmin forecast under Poisson sizes without the count adjustment, dotted, rising to 2; the sharp constants for Poisson sizes with the adjustment, rising to 1.206; for fixed sizes, rising to 0.994; and for the conditional mean, dashed, rising to 0.848. A vertical line at r = 0.5616 marks where the adjusted Poisson constant stops equalling r](/assets/figures/predicting-discoveries-overlapping-observations-constants.png "Figure 1 of the paper. The sharp constants of Theorem 1 against the ratio r = m/n, in units of nB². The dotted curve is the worst case of the Good–Toulmin forecast under Poisson sizes without the count adjustment. Left of the vertical line the adjusted Poisson constant equals r.")

**Upper bound.** Under Poisson sampling the counts of different row types are independent, so the error variance of the Good–Toulmin forecast is an explicit sum over pairs of labels. A single label intensity turns out to be the worst case, which gives the constant as a one-variable maximisation; a uniform expansion of the fixed-size moments transfers the bound to fixed sizes (Lemma 2). Under Poisson sizes the adjusted forecast subtracts $r\widehat A(N-n)$, where $\widehat A$ is a damped statistic of the first-survey counts (equation (1) of the paper) and $N$ is the realised number of first-survey observations, whose known mean is $n$; the adjustment helps only when that mean is known to within $o(\sqrt n)$.

**Lower bound.** The matching lower bound uses a prior under which blocks of labels share a fixed total probability while their internal split varies, an information inequality of van Trees type, and an explicit projection of the forecast error onto the scores, with a constructive approximation that keeps every perturbation admissible; the future sampling noise that no forecast can remove is added at the end (Section 5). Ten real-number steps in this argument (the kernel envelope, the Gram reduction and projection pairing, the exact and limiting Gram sums, the one-step limit, the score-span approximation, the score bound and the final risk combination) are checked in Coq; the probabilistic arguments, including the probability experiment itself, are written proofs in prose.

**Why the variance needs joint counts.** The forecast's variance depends on how often labels occur together, not only on how often each label occurs. With fixed survey sizes, Theorem 12 constructs two classes of laws whose variances differ by a factor of exactly $B$ but which per-label counts cannot tell apart with vanishing error, so an estimate must use counts of co-occurring labels. Without damping, the natural unbiased estimate can have a non-vanishing chance of being negative at doubling under Poisson sizes.

**Worst case and typical case.** The minimax forecast protects against the hardest label frequencies. Ecological extrapolators instead fit the typical shape of the frequency curve and can do better when that shape holds. Proposition 14 exhibits laws on which the extrapolator's error grows in proportion to $n$, faster than the $\sqrt n$ scale of the sharp constant. Corollary 15 shows that smoothing the Good–Toulmin coefficients keeps the sharp worst case at doubling. In simulations at $n=2{,}000$ and $20{,}000$ (Table 3) the smoothed forecast was never materially worse than Good–Toulmin and removed almost all of its error when labels were common; the extrapolator was far better on single-intensity laws but much worse at $n=20{,}000$ on three laws, where its error grew like $n$.

**The data.** Section 12 applies the procedure to positions covered by sequencing reads of the Bioconductor pasilla data (a read is a set of 75 positions), to tree taxa in forest subplots from Panama and Costa Rica, and to stock codes on invoices from the UCI Online Retail data. Table 4 lists every comparison in which the second survey was not a random split of the first:

| Comparison (analysis plan) | Forecast (95% interval) | Observed |
|---|---|---|
| Single-end reads, run 729 to 728 (not fixed in advance) | 44,513 (40,765–48,261) | 52,097: missed |
| Paired-end fragments, run 714 to 715 (fixed in advance, hashed in the package) | 55,586 (50,957–60,215) | 52,509: covered |
| Retail invoices, by date (fixed in advance, RFC 3161 timestamp) | 55 (34–76) | 216: missed |
| Juan Enriquez forest, 2005 to 2017 (not fixed in advance) | 15 (0–35) | 36: missed |
| Cuatro Rios forest, 2005 to 2017 (not fixed in advance) | 63 (36–90) | 16: missed |

On the same forest draws, the companion procedure with its full-row trim covered 94.46% and 94.18% at Panama (fixed and Poisson sizes); the procedure here, with the same trim, covered 81.21% and 48.27%. Without the trim, a finite certificate proves that its coverage at Panama under Poisson sizes is below 55.704% (Table 5, Section 12.3). At doubling the Poisson count adjustment also raised the mean squared error in all three forest surveys, although it lowers the worst-case constant: the ranking is a worst-case one.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof. During review, independently written code (`audit/independent/`) recomputed the constants of Theorem 1, the exact Good–Toulmin risk under uniform single-label laws up to $n=10^5$, the score projection, the extrapolator limits, the smoothed forecast and Table 3, the forest coverage with and without the trim, the limit $0.316435$ and the coefficient claims of the transition theorem. At release the package was replayed from a fresh copy: the six package checks reproduced their recorded outputs line for line; the sequencing replay matched every stored output exactly or within a relative difference of $4.1\times10^{-11}$; the retail outputs were identical; the timestamp on the retail plan verified; and the formal core compiled and passed the standalone checker. GitHub CI on Linux reruns the package checks, the sequencing replay, the retail regeneration and the timestamp verification on every push; the Coq replay is not part of CI. As negative controls, a false variant of a Coq lemma and a perturbed copy of a recorded output were both rejected.

**Assurance.** The research, proofs, code and text were produced with substantial AI assistance. The submitted draft was read by an AI reviewer from five perspectives (editor, methodologist, specialist in unseen-species theory, cross-disciplinary reader, devil's advocate); a second AI model audited each headline claim adversarially, and a further audit covered the material new in this version. Every finding and its resolution is in `REVIEW.md`. These are internal AI-assisted checks. The work is **not peer reviewed**. Formal verification is **partial**: Coq checks ten real-number steps of the lower bound, and the probabilistic arguments are written proofs in prose.

**Limitations.**

- Every sharp statement is a worst case and a first-order limit as $n$ grows with $B$ fixed; the sequencing example has $B=75$, and nothing quantifies how large $n$ must be relative to $B$.
- Coverage is marginal over both surveys, not conditional on the survey in hand.
- The Poisson count adjustment needs the mean number of first-survey observations to within $o(\sqrt n)$.
- All guarantees except Theorem 16 assume both surveys sample independently from one law; Theorem 16 needs an outside bound on the change, which the data cannot supply.
- The transition result concerns only the first breakpoint above doubling, on the scale $\log n$, and gives no interval.
- The prospective test of Section 11 is valid for fixed sizes only.
- The research drafts of Long and of Yi and You are cited for attribution only; their results were not independently verified.

## Relationship to earlier work

The forecast is due to Good and Toulmin (1956); Efron and Thisted (1976) gave its unbiasedness under Poisson sampling and its instability beyond doubling. Orlitsky, Suresh and Wu (2016) proved that its error is of order $\sqrt n$ up to doubling and introduced smoothed forecasts; Polyanskiy and Wu located the change of rate on both sides of doubling. Eriksson (arXiv:2602.08769v4, Theorem 14) bracketed the Poisson constant between $r$ and $r(1+r)$, so for $r\le0.5616$ that lower bound is already sharp; Theorem 1 shows the adjusted forecast attains it and identifies the constant at larger ratios and for fixed sizes. Eriksson also gave the unbiased Poisson variance correction and the studentised limit for single-label sampling. Yi and You give the one-observation constant and fixed-total contrasts used in the lower bound; Long's drafts give related kernels, a random-effort correction and results for fixed ratios beyond doubling. The extrapolator analysed in Section 10 is that of Chao and colleagues (2014), and Raghunathan, Valiant and Zou (2017) treat several populations that are each sampled. The normal limits and the binomial-weight interval come from the companion release, [When discoveries come in groups](/releases/when-discoveries-come-in-groups/) (DOI 10.5281/zenodo.25101130), which this release cites and does not amend; the earlier release on [dice colourings and occupancy](/releases/dice-colouring-entropy-hub-designs/) concerns a different question.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Statisticians working on unseen-species and missing-mass problems | Sharp constants up to doubling for overlapping observations, the lower-bound construction and the transition beyond doubling | Worst case and first order in $n$ with $B$ fixed |
| Ecologists and survey designers | A measure of how much accuracy any forecast of new species can promise, and the case for keeping counts of species seen together | Intervals missed on both forest re-censuses; for small plot matrices the companion procedure with the trim calibrated better |
| Genomics analysts predicting library complexity or coverage | The reference implementation (`forecast.py`, `discovery-calculator.html`) for intervals that use overlap information | Two runs from one sample did not behave like a random split of one pool; the single-end comparison missed by 7,584 positions |
| Practitioners in retail and product analytics | A forecast of new stock codes from invoices, made under a plan fixed in advance and timestamped | The forecast of 55 met 216 new stock codes; changes in the assortment, promotions or seasonal demand may break the common-law assumption |

## Why the problem matters

Forecasting how many new species, variants or products a further survey will reveal guides decisions about sampling effort in ecology, sequencing depth in genomics and assortment in retail. In many surveys one observation records many labels at once, and the forecast's accuracy depends on how those labels overlap. Knowing the best accuracy any method can guarantee in the worst case separates a forecast that is weak because of the method from one that is weak because the problem allows nothing better, and the empirical record shows that the main assumption, that both surveys sample one law, failed in four of the five genuinely separate comparisons examined.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with Python 3.10 or later (NumPy, SciPy, mpmath, Matplotlib), a C++17 compiler with OpenMP (GCC) for the sequencing replay and Coq 8.20.1 for the formal core. Times are wall-clock on one laptop with one thread.

```sh
sha256sum -c SHA256SUMS                   # on macOS: shasum -a 256 -c SHA256SUMS
export OMP_NUM_THREADS=1
python3 -B checks/constants.py --full     # about 6 s: the risk constants
python3 -B checks/tests.py                # about 2 s: estimator tests
python3 -B checks/check_shift.py          # about 2 s: change-of-law calculations
python3 -B checks/edits.py                # about 5 s: reallocation tail robustness
python3 -B checks/transition.py           # about 6 s: transition profile
python3 -B checks/continuation.py         # about 2 s: transform identity
bash checks/replay.sh                     # about 75 s, 1 GB: sequencing analyses
(cd retail && mkdir -p regenerated && python3 -B analyse.py regenerated > regenerated/analysis.log)
(cd formalcore && bash replay.sh)         # about 22 s: Coq proofs and checker
```

Each command must exit 0. `checks/replay.sh` compares every output with the stored file, exactly where possible and otherwise to a relative difference of $10^{-8}$; the retail outputs are compared with `cmp` as described in `retail/README.md`, which also shows how to verify the RFC 3161 timestamp on the retail plan with `openssl ts -verify` after decoding the two `.b64` files. `bash checks/replay.sh --all` adds about 205 s and regenerates all 499,999 reallocations; the forest data fetch (`fieldcomparison/`) and the independent audit code (`audit/independent/`) are documented with their commands in `VERIFICATION.md`. The release replay and its environment are recorded in `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`.

To forecast for a new survey, save the first survey as JSON Lines, one array of labels per observation, and run `python3 forecast.py survey.jsonl --future m` (add `--cap B` for the intervals that need a known cap $B$ on the labels per observation; the README gives the Poisson-size form). `discovery-calculator.html` runs offline in a browser.

## The most valuable next projects

- An interval of data-dependent width around the smoothed forecast that keeps the sharp worst-case length; this needs a new variance estimator.
- The exact finite-sample minimax risk where the asymptotic Poisson constant is $r$ ($r$ below about 0.5616).
- A Poisson-size version of the prospective test for a change of law.
- The accuracy of the sharp constants when $B$ is large compared with $\log n$, and the regimes beyond the first breakpoint above doubling.

## What is in the evidence package

| Path | Contents |
|---|---|
| `paper/` | The paper (53 pages): LaTeX source, PDF and figures |
| `forecast.py`, `discovery-calculator.html` | Reference implementation of the forecast and interval; offline calculator |
| `checks/` | Package checks for the constants, estimator, change of law, transition and the sequencing replay |
| `data_search/`, `data_pair/`, `permcheck/` | Single-end and paired-end coverage records derived from the Bioconductor pasillaBamSubset package (listed by Bioconductor under the LGPL), the independent pair enumeration and the reallocation study |
| `retail/` | Invoice records adapted from UCI Online Retail (Chen 2015; CC BY 4.0, adaptation under the same licence), the timestamped plan and the chronological analysis |
| `fieldcomparison/` | SHA-256-pinned fetch scripts for the forest matrices, the forest comparison and the Panama coverage certificate |
| `formalcore/` | Five Coq modules for ten real-number statements of the lower bound, with the replay transcript |
| `audit/` | Transcripts of the package checks and the independent code with its outputs |
| `README.md`, `VERIFICATION.md`, `REVIEW.md`, `AI_INDEX.md` | Guides and assurance records |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `LICENSE.md`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT, derived data under their own licences), citation, digests |
