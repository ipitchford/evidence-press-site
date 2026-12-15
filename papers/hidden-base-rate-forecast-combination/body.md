## Summary

Two forecasters each give a probability for the same yes/no event: say 60% and 80% that a project ships on time. Each has seen some private evidence, and both started from the same base rate, the share of such events that usually happen. The person combining the two numbers does not know that base rate. That matters, because the same pair of numbers can call for different answers. If both say 70% and the base rate was 30%, each has seen strong evidence for the event and the combination should be well above 70%. If the base rate was 70%, neither has learned anything and the answer is 70%. If it was 90%, both have seen evidence against the event.

In 2018 Arieli, Babichenko and Smorodinsky set a clean benchmark for this problem. Compare the combined forecast with the forecast of someone who knows the base rate and has seen both forecasters' evidence, and measure the expected squared gap. They proved that no combining rule can guarantee a gap below K = (5√5 − 11)/8 ≈ 0.02254 in the worst case, about 15 percentage points root-mean-square. They also proposed a natural rule (Bayes' rule with the unknown base rate replaced by the average of the two reports) and conjectured that it reaches K when the two forecasters are equally informed.

This paper settles the two-forecaster question:

- **One fixed formula reaches the best possible guarantee, however unequally informed the forecasters are.** Multiply the two reported odds to get r, and report F = r(r+3)/(r² + 6r + 1). Reports of 60% and 80% give 54/73 ≈ 74.0%. The proof is written out by hand, with short exact algebra checked by computer.
- **The 2018 conjecture is true.** The average-prior rule reaches K for identically informed forecasters, and more generally whenever both lean the same way on average when the rarer outcome occurs. This proof is computer-assisted: it rests on exact computer certificates, each implemented twice, and is not formalised in a proof assistant.
- **Large panels are harder, not easier.** With n forecasters the best guarantee approaches the trivial value of always saying 50%, and the remaining advantage shrinks like (log n)/n. A platform that stores only the average report loses part of even that; keeping two simple averages keeps all of it to leading order.

The guarantees are worst-case and assume Bayesian, truthful forecasters with a common base rate and evidence that is independent once the outcome is fixed. In an exploratory reanalysis of a published laboratory experiment, people's real forecasts did not behave like that, and the plain average did slightly better than F on average. The work is AI-assisted, was checked internally, and has not been peer reviewed.

![Worst-case regret against the hidden base rate for three rules of the product of odds: the rule F stays at or below the dashed line K and touches it at base rates of about 19% and 81%; the geometric mean of odds rises above K, to about 0.02290; the log-odds rule with weight 0.5168 just exceeds K, to about 0.022598.](/assets/figures/hidden-base-rate-forecast-combination-worst-case.png)

*Figure 1(b) of the paper, redrawn from the release's `figures/fig1_values.csv`: worst regret at each fixed hidden base rate, over all conditionally independent experiments, computed on a grid with the exact reduction of Lemma 1. The vertical axis starts at 0.016. The curves are a numerical illustration; the statement for F is Theorem 2.*

## Summary for specialists

Setting: binary outcome Y, common prior p unknown to the aggregator, Bayesian reports Xᵢ = P(Y = 1 | Sᵢ) with signals conditionally independent given Y; regret is excess squared loss over the omniscient posterior, and a rule is judged by its worst regret (Arieli, Babichenko and Smorodinsky, hereafter ABS).

- **Theorem 2.** For two forecasters, identical or unequal, the minimax regret is exactly K = (5√5 − 11)/8 ≈ 0.0225424859, attained by F(r) = r(r+3)/(r² + 6r + 1) of the product of odds r; the worst prior is p* = (3 − √5)/4 ≈ 0.19098. F is the average of two plug-in Bayes updates at priors about 14.6% and 85.4%. All worst cases are characterised. Proof by hand; a second, independent proof is in Appendix A.
- **Propositions 4 and 5.** Every minimax rule for unequal forecasters must output 1/2 on an explicit set of report pairs; no fixed log-odds exponent is minimax (the geometric-odds rule has regret 8336/368445 > K on an explicit experiment); and every rule σ(γ₀ + γ₁ logit x + γ₂ logit y), even with random coefficients, has worst regret above 0.0225984 > K.
- **Theorem 6 (ABS Conjecture 3).** The average-prior rule attains K for identical forecasters, and whenever both forecasters lean the same way on average in the rarer state, with a quantitative stability bound. Computer-assisted: an exact rational polynomial certificate over 179 boxes with 320 positive-definite Hessian matrices (reimplemented separately, 357 boxes), and a second, differently constructed certificate (320 boxes and 2016 matrices; an independent implementation uses 770 boxes).
- **Proposition 8.** For unequal forecasters the average-prior rule has exact worst regret 0.0259923583 (computer-assisted; 449 boxes), so F reduces the worst case by about 13.3%.
- **Theorems 9 and 10.** First-order costs of reports rounded to a grid (coefficients 0.07295 and 0.11803) and of weak conditional dependence, which erodes the guarantee in proportion to the square root of the dependence (κ ≈ 0.092793).
- **Theorem 11.** For n forecasters, identical or unequal, the minimax regret is 1/4 − Mₙ/n + O(n^(−3/2) log⁵ n) with Mₙ = 2 log n − log log n + 2 + log(π/256) + o(1); certified finite brackets for n = 3 to 10,000 (Table 4); and Rₙ > 0.0227 > K for every n ≥ 3.
- **Theorems 12, 13, 15 and Proposition 16.** Exact leading costs of storing only the sum of log-odds or only the mean report. By contrast, the averages of zᵢ = 2Xᵢ − 1 and of zᵢ³ keep the whole leading-order gain (Theorem 11). Lemma 14 is a sharp upper bound on Chernoff information at fixed Jeffreys divergence.
- **Section 6.1 (numerical, not a proof).** For n = 3, a simple product-of-odds rule has numerical worst regret about 0.0451, against the certified lower bound 0.0231.

## Technical account

**Why two forecasters reduce to one curve.** For any rule that depends on the reports only through the product of their odds, the worst regret at a fixed prior over all conditionally independent experiments equals a concave envelope of a single function of one variable (Lemma 1). This turns a supremum over pairs of unknown distributions into a one-dimensional problem at each prior, which is what Figure 1(b) plots.

**Theorem 2.** The lower bound K is ABS's. The new part is the matching upper bound for F against every pair of experiments, equal or not. The proof bounds the regret contribution of each report pair by an affine majorant in the experiment's free masses, and reduces the remaining inequality to finitely many polynomial facts: coefficient minima (Table 3), a resultant and its critical points, and one heterogeneous example. These are short enough to check by hand and are replayed in exact arithmetic by `certificates/two_experts/verify_two.py`. Appendix A gives a second proof by a different route (a cubic and Descartes' rule of signs), replayed by `product.py`. The equality cases show why no single smooth exponent works: on an explicit segment of report pairs any minimax rule has logit-derivative 1/8, which forces the exponent 1/2, and the geometric mean of odds then fails on a displayed experiment (Proposition 4).

**Theorem 6.** For identical forecasters the same unknown distribution enters a quadratic objective twice, so the two-point reduction used for unequal forecasters does not apply; ABS explain this in their Appendix B. The proof splits the domain into boxes and, on each box, certifies a polynomial inequality with exact rational arithmetic, using positive-definite Hessian matrices where the inequality is tight. It relies on computation too large to check by hand. To reduce the risk of an implementation error, the certificate was implemented twice, and a second, differently constructed certificate was also implemented twice. None of this is a formal verification.

**Many forecasters.** For large n, the unknown prior becomes indistinguishable from evidence that all forecasters share, and the problem becomes a one-dimensional Gaussian optimisation, which gives Mₙ. The worst case is driven by a few forecasters with nearly decisive evidence that an average hides, which is why the mean report loses part of the gain and why the cube average recovers it. The asymptotic error term has no explicit constant; Table 4 gives certified finite bounds, checked by rational interval arithmetic in `verify_finite.py`, but for small panels the gap between them is wide (for n = 3, from 0.023104 to 0.111112).

**Design check and human data.** On the 29,889 laboratory designs of Kong, Wang and Wang, with exactly Bayesian reports, F has the smallest maximum regret among the rules compared, but three rules have lower mean regret. On the participants' own reports (17,340 responses from 289 participant identifiers, averaged over 4,212,899 pairings), the plain average has lower mean regret than F by 0.001944, and deleting any one participant leaves a difference between 0.001373 and 0.001999. These pairings reuse the same responses and are not independent observations. The reconstruction reproduces all 11 published maxima but none of the 11 published means at four decimals. In a check made after release, the participant-level scripts were rerun on the pinned public data file and every reported value was reproduced.

## Evidence, assurance and limitations

**What was checked.** Every computational claim except the participant-level reanalysis is regenerated by one runner, `code/run_all.py`, which verifies the package digests, runs each script single-threaded in a fresh interpreter, and compares its output with the recorded logs. The scripts refuse `python -O`, because their assertions carry the checks. Before release the runner was replayed once from a fresh extraction of the frozen archive (CPython 3.12.11 with pinned numpy, scipy, sympy, mpmath and matplotlib; one thread): all 22 scripts passed in 141 seconds with a peak of about 0.64 GB. Negative controls were rejected: an altered recorded value was caught by the output comparison, an altered file by the digest check, and runs under `-O` were refused. GitHub CI on Linux reruns the quick mode and the same controls. Separate numerical searches for counterexamples to Theorems 2 and 6 found no excess over K.

**Who checked what.** The research, proofs, computations and drafting were AI-assisted. The paper merges two independently drafted manuscripts on the same question; where they differ, it keeps one proof in the main text and the other as an independent check in an appendix. Internal checking was AI-assisted. A separate numerical search tried to break Theorems 2 and 6 and found no excess over K. Five internal readings looked at scope, the computer-assisted method, the literature, practical use and every headline claim; none found a failing step. A line-by-line audit of three claim groups, with fresh reruns of the scripts, raised one presentational point (an inequality used before it was stated), which was fixed. Every certificate was replayed in exact arithmetic, and the release package was replayed as described above. After release, the participant-level human-data scripts were rerun on the pinned public data file, and all reported values were reproduced. Theorem 2 has a complete written proof; Theorem 6 and Proposition 8 are computer-assisted. No independent specialist has checked the proofs or certificates, and no part is formalised in a proof assistant. This is not independent reproduction, and none of it is peer review.

**Limitations.**

- All guarantees are worst-case. They do not predict typical accuracy, and the best worst-case rule need not be best on average for a given population of questions.
- The model assumes Bayesian reports, a common prior and conditionally independent evidence. Rounding and weak dependence are treated only to first order, with unspecified remainders.
- The proofs of ABS Conjecture 3 and of Proposition 8 rely on exact computer certificates, implemented and checked independently within the project but not formally verified.
- Theorem 11 is asymptotic. The proof of Theorem 13 is the most compressed in the paper.
- The three-forecaster result is a numerical bracket (about 0.0451 for one rule against the certified lower bound 0.0231), not a theorem.
- The human-data analysis is exploratory, uses one laboratory data set, and does not reproduce all published means of its source. Its participant-level figures depend on a third-party data file that is not redistributed in the package, so the release replay checks the Bayesian design columns but not the participant columns. Those were reproduced separately, after release, from the pinned public file.

## Relationship to earlier work

The benchmark, the lower bound K, the worst-case experiment, the average-prior rule, Conjecture 3 and the limit 1/4 for large panels are due to Arieli, Babichenko and Smorodinsky (2018). Their paper also reported numerical worst regrets of about 0.0260 for the average-prior rule and 0.0250 for a modified rule with unequal forecasters. Guo, Hartline, Huang, Kong, Shah and Yu (2025) give a general algorithmic approach to robust aggregation and report 0.0226 for this setting. Chen, Peng and Tang report 0.022599 for a rule linear in log-odds. This paper shows that K itself is attained, by F, and that rules linear in log-odds cannot reach it. Kong, Wang and Wang ran the laboratory experiment reanalysed in Section 8. Levy and Razin (2022) and De Oliveira, Ishii and Lin study robust aggregation when the forecasters' information may be correlated, a setting this paper does not cover. Neyman and Roughgarden (2022, 2023) study related robust aggregation and scoring questions.

Two earlier Evidence Press releases study neighbouring questions. [Learning to aggregate Bayesian forecasts: optimal sample complexity under bounded dependence](https://doi.org/10.5281/zenodo.24532624) asks how many past outcomes are needed to learn a combining rule; here there is no track record at all. [Fixed-weight pooling of calibrated binary forecasts: a tail-index threshold](https://doi.org/10.5281/zenodo.24723255) asks when a fixed-weight pool can be the exact posterior; this release asks what can be guaranteed in the worst case when the base rate is unknown.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in forecast aggregation and robust decision theory | An exact two-expert answer, a proof of ABS Conjecture 3, and the large-panel rate, with replayable certificates | Theorem 6 and Proposition 8 are computer-assisted and not formalised; the n = 3 value is open |
| Designers of forecasting platforms and prediction pools | Which summaries of many forecasts to store (the averages of 2X − 1 and of its cube), and why storing only the mean loses part of the attainable gain | Large-panel results are asymptotic; the constants in the proof summaries are not tuned for use |
| Analysts combining two expert or model probabilities | A simple formula with a known worst-case guarantee that needs no estimate of which source is better informed | It assumes calibrated, independent sources; with human judgements or reports of exactly 0% or 100%, a plain average did slightly better in the data examined |
| Teachers of decision analysis | A clear worked example of why a hidden base rate changes how two probabilities should be combined | The guarantees are worst-case, not typical accuracy |

## Why the problem matters

Combining probabilities from several sources is routine in forecasting tournaments, intelligence analysis, medical second opinions and model ensembles. A common worry is that sources share a base rate the combiner cannot see, so a naive combination double-counts it or ignores real evidence. This paper gives the exact price of not knowing that base rate when there are two sources, names a rule that pays no more than that price, and shows how fast the protection fades as panels grow. The improvement over the best earlier numerical rules is small, about 0.00006; the value of the two-expert result is that it settles which rules are optimal and why.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with uv installed:

```sh
uv run --no-project --python 3.12 --with-requirements requirements.txt python3 -B run_all.py
```

or `python3 -B run_all.py` in any Python 3.12 environment with the pinned packages of `code/requirements.txt`. The runner checks `SHA256SUMS`, runs every check single-threaded and compares the output with `code/logs/`; it ends with "All checks passed." A full run takes a few minutes on a laptop, and `--quick` skips the four slowest scripts. Do not use `python -O`: the scripts refuse it. Appendix J of the paper maps each result to its script, and `AI_INDEX.md` maps each claim to its proof and check. `code/rules.py` implements F and the average-prior rule for your own reports. The participant-level reanalysis needs the authors' public data file, retrievable at the pinned commit described in `code/empirical/human/README.md`; the runner does not download it.

## The most valuable next projects

1. Have specialists in robust aggregation and computer-assisted proof check the certificate of Theorem 6 and Proposition 8, ideally with a formalisation of the box-and-Hessian argument.
2. Determine the exact minimax regret for three forecasters, closing the numerical bracket between 0.0231 and about 0.0451.
3. Find which of the many minimax two-expert rules is most robust to partly shared evidence, between the conditionally independent model here and correlated-information models.
4. Test F, the average-prior rule and the plain average on real forecasting questions with resolved outcomes, rather than prescribed laboratory signals.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `figures/` | The paper (45 pages), its LaTeX source, and the figures with their plotted values |
| `code/certificates/two_experts/` | Exact checks of Theorem 2 (both proofs) and Propositions 4 and 5 |
| `code/certificates/average_prior/` | The certificates of Theorem 6 and Proposition 8, each with a separate implementation |
| `code/certificates/panels/` | Many-forecaster bounds, the finite table, series and affinity checks |
| `code/numerics/`, `code/empirical/` | Claim values, diagnostics, counterexample searches, the three-forecaster estimate, the design benchmark and the aggregate human-data outputs |
| `code/rules.py`, `code/panel_rules.py`, `code/run_all.py`, `code/logs/` | The combining rules, the replay runner and the recorded outputs |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Guide, claim-by-claim index, and the internal review's objections and responses |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay and controls, literature and limitation records, environment |
| `LICENSE`, `LICENSE-code`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT), citation, digests |
