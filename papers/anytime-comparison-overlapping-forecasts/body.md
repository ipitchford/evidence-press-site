## Summary

**The situation.** Two weather services both publish a chance of rain for an airport five days ahead, every day. Which one is better? Each forecast can be scored only when its day arrives, so on any given day four of each service's forecasts are still waiting for their outcome. The score differences arrive late and overlap. The same happens whenever forecasts are made h days ahead: h − 1 of them are always open.

**What "anytime-valid" means.** An analyst would like to look at the running comparison every day and stop as soon as the evidence is clear. Ordinary confidence intervals do not allow this: looking repeatedly and stopping when the picture looks good inflates the error rate. *Anytime-valid* intervals (confidence sequences) and tests (e-processes) are built so that the stated 95% guarantee holds however long one keeps monitoring and whenever one stops. For forecasts scored the next day such methods are routine (Henzi and Ziegel; Choe and Ramdas). This paper studies the overlapping case, h ≥ 2, and the *weak null*: on average over all issue days, neither forecaster is better.

**What this release shows.**

> **A pooled interval that counts the open forecasts.** One running interval for the average advantage, with an explicit allowance for the forecasts still open, is valid at every stopping time under arbitrary dependence and needs no unknown inputs (Theorem 2, Corollary 4).

> **Pooling or splitting: an exact answer for the worst case.** The alternative is to split the issue days into h streams, every h-th day together, and give each stream a share α/h of the error budget. On the scale of the law of the iterated logarithm the paper finds the best possible worst-case width. Equal-weight pooling attains it when the streams carry similar disagreement; splitting, or a weighted pooled interval, attains it always (Theorems 5 and 7, Lemma 6).

> **A practical check on real forecasts.** On archived rain forecasts for four European airports at leads of 2–5 days, pooling narrowed 95% intervals by a median of 11.5% during daily monitoring. Almost all of the gain comes from not splitting the error level α into h parts. No delayed comparison's final interval excluded zero, so neither forecaster was shown to be better.

> **A family of null laws for one published weak-null p-process.** Choe and Ramdas (Operations Research, 2024) posed the weak null for lagged forecasts and printed a construction for it in their online supplement. That construction keeps a separate running maximum for each of the h streams. The paper shows that the weak-null p-process (EC.68) can reject with certainty under the null for this family, for every lag h ≥ 2 and every fixed tilt; the same holds for the calibrated e-process (EC.69) built from it (Proposition 1). The supplement and the arXiv version 6 manuscript print the same construction (equations (94)–(95) there), checked symbol by symbol. Their period-wise null, their one-step results and the minimum (EC.67) are different statistics and are not affected.

**Width reduction from pooling, by lead (Table 4 of the paper).** Each figure is how much narrower the pooled 95% interval was than the split one, as a median over the 12 comparisons at that lead (four airports, three method pairs), with prior parameter ρ = 1. Four ways of reading the comparison:

- *Planned end:* evaluated once at the end, with nothing open.
- *Monitoring, open known:* daily monitoring, using the known ranges of the open forecasts, read at the last settlement with h − 1 forecasts open.
- *Monitoring, open ignored:* the same, without that knowledge.
- *Over time:* for each comparison, the median of the open-known reduction over all settlements after the 100th.

| Lead h | Planned end | Monitoring, open known |
|---|---|---|
| 1 | 0.00% | 0.00% |
| 2 | 7.48% | 6.63% |
| 3 | 11.69% | 10.14% |
| 4 | 14.54% | 12.63% |
| 5 | 16.75% | 14.32% |

| Lead h | Monitoring, open ignored | Over time |
|---|---|---|
| 1 | 0.00% | 0.00% |
| 2 | −3.18% | 6.78% |
| 3 | 0.98% | 10.39% |
| 4 | 3.81% | 12.91% |
| 5 | 5.97% | 14.81% |

At lead 1 pooling and splitting coincide. Ignoring the open forecasts costs more than the pooled budget saves at lead 2.

**What is not settled.** The width results are worst-case over dependence and hold on the iterated-logarithm scale, which is asymptotic. The weighted pooled interval's finite-sample calibration is not studied, and the supplied tool implements equal weights only. Statements about the `comparecast` and `seqcomp` software are transcriptions of their source code, not runs of the installed packages. The weather replay is retrospective and descriptive. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $\delta_i\in[-1,1]$ be the score difference of the forecasts issued on day $i$, revealed at time $i+h$; $\Delta_t$ is the average conditional mean advantage over issues up to $t$, and the weak null is $\Delta_t\le 0$ for all $t$.

- **Proposition 1.** For the weak-null p-process $p_t^w=\max_k p_t^{[k]}$ with $p_t^{[k]}=1\wedge 1/\sup_{i\le t}E_i^{[k]}$ (supplement (EC.68); arXiv v6 (94)), for every $h\ge2$ and every fixed tilt $\lambda\in(0,1)$ there is a deterministic family of laws in the weak null under which $p_t^w\to0$ almost surely; the calibrated e-process (EC.69) then attains arbitrarily large values with certainty. With $h=2$, $\lambda=1/2$ and $m=20$ the two stream peaks are 4.03426 and 5.83877, $p_{\rm sep}=0.0176987$ after 164 issues, and the calibrated value is 3.16228 (`check_exact.txt`, §2).
- **Theorem 2, Corollary 4.** A pooled nonnegative supermartingale with a deterministic floor $K$ for the $h-1$ open forecasts gives a confidence sequence for $\Delta_t$, valid at all stopping times without independence or stationarity.
- **Theorems 5 and 7, Lemma 6.** The sharp worst-case leading width is $(\sum_k\sqrt{V^{(k)}})\sqrt{2\log\log V}$. Equal-weight pooling attains it iff the stream profile is balanced; the split procedure and a weighted pooled procedure attain it for every profile.
- **Theorem 8, Corollary 9, Theorems 10 and 11.** For deterministic delays: the exact worst-case variance proxy (for example $C_*=3+2\sqrt2=5.8284271$ against 6 for equal weights); for a fixed lag, the coefficient 2 in Vovk's fixed-time bound with a matching lower bound (exact binomial tails checked at most α); a strong-law criterion for growing delays; and a hitting condition that characterises when any method can learn the expected performance (existence only).

## Technical account

**Why separate maxima fail.** Each of the h streams has its own e-process $E^{[k]}$, and each is valid for its own stream's null. Under the weak null only the *average* advantage is non-positive, so one stream may be favourable while another is unfavourable by the same amount. The p-process takes the running maximum of each stream separately and then combines. A deterministic law that alternates favourable and unfavourable blocks between the streams lets each stream reach a high peak in its favourable phase, and the separately stored peaks never come down. The combined p-value then falls below every level. Section 3 of the paper also transcribes the corresponding code paths of `comparecast` 1.0.0 and `seqcomp` 0.3.0: on the $m=100$ example (804 issues) the transcriptions give calibrated values of about 38,477 and 38,492, after the packages' clipping of each stream maximum at $10^7$.

**The pooled construction.** Pooling sums the score differences of all settled issues into one process and uses one tilt and one running maximum. The forecasts still open would change the process if they settled at once; the floor $K$ bounds that change using only their known ranges, so an analyst may stop between settlements. For Brier scores with known $|p_i-q_i|$ the open-forecast terms take an explicit form (equation (10)).

**What is inherited.** Averaging over the h daily streams follows Arnold, Henzi and Ziegel (2023) and Choe and Ramdas (2024). Henzi and Ziegel (2022) showed why stopping times need care with lagged forecasts. Vovk (2026) gave the fixed-time bound whose constant is sharpened here, and Remark 4 of that paper already notes that the factor can approach 2 for restricted levels. The new parts are the geometric-mean exponent with per-stream weights, the floor for open forecasts, the sharp constant and the delay results. Diebold–Mariano and conditional predictive-ability tests handle overlapping forecasts at a fixed sample size under mixing assumptions; the procedures here are valid at data-dependent stopping times under arbitrary dependence and are wider at a fixed sample size.

## Evidence, assurance and limitations

- **Proofs.** All results are proved in the paper and its appendix. They were read from five internal AI-assisted reviewer perspectives and in three independent adversarial proof audits. This is internal checking, not peer review.
- **Exact checks.** `check_exact.py` recomputes the counterexample, the constants of Remark 3, the Theorem 8 example and the exact tails of Corollary 9, in exact or 50-digit arithmetic.
- **Source equations.** The equations quoted in Proposition 1 were compared symbol by symbol between Section EC.5 of the journal's online supplement and Appendix E of arXiv:2110.00115v6. Definitions and statements agree; only numbering and pagination differ.
- **Weather replay.** `weather_replay.py` downloads the 20 public input files (about 30 MB), checks their Git blob hashes and recomputes Table 4 and Figure 1. Comparisons were chosen after the archive existed, so the results describe widths; they assess neither real-world coverage nor power.
- **Release replay.** At release the frozen package was replayed once from a fresh extraction with one thread. Both check scripts, the weather replay (with a fresh download) and the figure reproduced the stored outputs byte for byte; both check scripts refused to run under `python -O`; and three deliberately altered copies were rejected (the equal-weight constant 6 in place of 3 + 2√2, the negation of Proposition 1, one corrupted input hash). GitHub CI on Linux reran the scripts with the same result.
- **Limits.** Worst case over dependence; asymptotic constants on the iterated-logarithm scale; the weighted pooled procedure's finite-sample calibration is not studied, and `lagged_forecast.py` implements equal weights only; software statements are transcriptions of source code, not runs of the installed packages; the weather replay is retrospective and descriptive; Theorem 11 is an existence result.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five independent reviewer perspectives (editorial, proof-checking, domain literature, applied forecasting and an adversarial reader), three independent adversarial proof audits, and exact or 50-digit recomputation of the counterexample and the constants. The equations of the source construction were compared symbol by symbol between the journal's online supplement and arXiv version 6. No reviewer or audit reported a correctness problem in any proof; the points raised led to a counterexample covering every lag and tilt, a rebuilt width section with the sharp constant for every stream profile, a like-for-like monitoring comparison in the weather replay, and fuller credit to earlier work. `REVIEW.md` records them. The frozen package was then replayed once from a fresh extraction, and GitHub CI reran it on Linux. None of this is peer review, and nothing is formalised in a proof assistant.

## Relationship to earlier work

Choe and Ramdas (*Comparing sequential forecasters*, Operations Research 72(4), 2024) introduced anytime-valid comparison of forecasters, including lagged forecasts, and posed the weak null treated here. Proposition 1 concerns only their weak-null p-process (EC.68) and its calibration (EC.69); their period-wise construction, which tests the stronger claim that the advantage holds for every issue day, is valid and is recommended in the paper's practitioner guidance when that is the claim of interest. Two earlier Evidence Press releases study sharpness of anytime-valid procedures in other settings: [The recomputed split likelihood-ratio interval is not a confidence sequence](https://doi.org/10.5281/zenodo.23856728) and [No single e-process serves every confidence level within a bounded number of observations of the optimal test](https://doi.org/10.5281/zenodo.24906384). No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Forecast evaluators in weather, energy and economics | Monitor a multi-day-ahead comparison daily with a pooled interval that stays valid whenever one stops; `lagged_forecast.py` is dependency-free | Score bounds, ρ and the comparison must be fixed in advance; equal weights only |
| Statisticians working on sequential inference | A sharp worst-case constant for overlapping streams, and exact results for irregular delays | Worst case over dependence; asymptotic on the iterated-logarithm scale |
| Users of weak-null tools for lagged forecasts | A concrete family of null laws to check implementations against | Concerns the weak-null p-process only; the period-wise null is unaffected |

## Why the problem matters

Forecasts are compared continuously in practice: weather centres, grid operators and central banks watch running scores and act when one model pulls ahead. Multi-day forecasts make this awkward, because scores arrive late and overlap. A method that is valid only at a planned end, or that splits the error budget across days, either forbids the natural daily look or pays for it with wider intervals. This paper shows how much the overlap really costs, and gives a pooled interval that keeps the daily look honest.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. From its `code/` folder, with Python 3.12 and one thread:

```sh
python check_exact.py > ../outputs/check_exact.txt      # about 1 s, offline
python weather_replay.py --fetch weather-raw             # downloads 20 public files, checks hashes; about 15 s
python figure.py                                         # redraws figures/fig_weather.pdf
python lagged_forecast.py --demo > demo.csv              # the practical tool on the counterexample
```

Do not run the check scripts with `python -O`: their assertions are part of the evidence, and they refuse to run without them. `check_exact.txt`, `weather_summary.csv` and `weather_path.csv` should match the stored files byte for byte; `lagged_forecast_demo.csv` is an unrounded illustration. `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the package versions.

## The most valuable next projects

- A finite-sample calibration of the weighted pooled procedure, and its implementation in `lagged_forecast.py`.
- Narrower valid intervals under verifiable assumptions closer to independence than the worst case.
- A prospective study with forecasts and comparison rules fixed at issue, to assess coverage and power rather than widths.
- Explicit tail bounds that turn the existence result of Theorem 11 into a usable procedure for infinite delay schedules.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (18 pages).
- `code/`: `check_exact.py`, `weather_replay.py`, `figure.py` and `lagged_forecast.py`.
- `outputs/`: the recorded outputs; `data/forecast-blobs.csv`: Git blob hashes of the 20 weather files, which are not redistributed.
- `REVIEW.md`: objections raised in internal review and the responses; `AI_INDEX.md`: a map of claims to evidence.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licences (text CC0-1.0, code MIT).
