## Summary

**The picture.** Many surveys record things in groups. One flower visit records a plant and the insect on it. One forest plot records every tree species growing inside it. One edge of a network records the two nodes at its ends. Ecologists, linguists and network scientists then ask how many different kinds of thing the survey has found, and how many more it would find if it went on. When each observation names a single kind, the mathematics of both questions is classical. When kinds arrive in groups, kinds that share groups tend to be seen together, so "kind A has been seen" and "kind B has been seen" are no longer independent events, and the classical arguments break down.

**The two questions.**

1. How many distinct kinds appear in *n* independent groups, and does that count settle into a bell curve as the survey grows?
2. How many new kinds will a second survey, up to the same size as the first, find, and how can that forecast be given an honest range?

A version of the first question, for the number of nodes in a random network built by adding independently drawn links (an *edge exchangeable* random graph), was posed as Problem 6.9 of Janson's 2018 paper on such graphs.

**What this release shows.**

> **When each group holds at most a fixed number of kinds, the count of distinct kinds is asymptotically normal whenever its spread grows without limit, whatever the pattern of co-occurrence inside a group.** For one fixed law this answers Janson's Problem 6.9, and the spread grows without limit exactly when doubling the survey keeps finding more and more new kinds.

- **A general limit theorem.** If each group holds at most a fixed number *B* of kinds, the number of distinct kinds seen is asymptotically normal whenever its variance tends to infinity, with any dependence inside a group, with a fixed or random (Poisson) number of groups, and with laws that may change as the survey grows (Theorem 1). The tool is a central limit theorem for sums of quantities in which each independent input is used a bounded number of times, however many quantities overlap (Theorem 8).
- **Janson's question.** For a fixed law on a countable set of kinds, including the vertex count of an edge exchangeable random graph, normality holds exactly when the expected number of new kinds found on doubling the sample tends to infinity (Theorem 2). A local version of the result fails in general (Proposition 3).
- **A range for the next survey.** An interval for the number of new kinds in a further sample of up to the same size, centred on the Good–Toulmin predictor with a smoothed variance estimate, is valid in the long run when the number of groups is fixed, Poisson, or a random order of a fixed collection (Theorems 5 and 21). The version actually selected at ecological sample sizes, with the smoothing order fixed at zero, errs on the safe side in the long run (Corollary 15), and ignoring kinds present in every group of the first survey leaves the long-run guarantees intact (Corollary 16).
- **Where an earlier estimate fails.** An earlier unbiased estimate of the variance of the forecast error need not settle down when the survey is doubled. For plant–visitor data the paper gives an observable test of when it fails (Theorem 18); it also gives a law in which it fails although every kind occurs with only finitely many partners (Proposition 19).

**What the survey data show.** The theorems are limits, so the interval was tried on real survey tables: seven development tables, and six held-out tables fetched only after the evaluation plan had been fixed and dated. In larger surveys, intervals meant to cover 95% of outcomes covered 92–95%. In surveys of only 9–12 sampling units they covered 76–90%, and where almost nothing was left to predict 51–60%. Two dense surveys failed at doubling because of kinds present in every unit; ignoring those kinds repaired both (to 89–95%). As a single best guess at doubling, the incidence extrapolator of Chao and colleagues (2014) was more accurate than the centre of the interval in every simulated cell.

**What this does not claim.** There is no rate of convergence and no guarantee for any particular finite survey. The interval is unreliable in small surveys and at short horizons. Nothing is claimed beyond doubling the survey, or for sampling units that depend on one another. No valid interval is given around the more accurate ecological extrapolator.

## Summary for specialists

Rows are independent random subsets $e$ of a countable alphabet with $|e|\le B$; $S$ is the number of distinct labels in the training rows, and $U$ the number of labels absent from the training sample and present in a future sample of $m=rn$ rows, $r\le 1$. Under the Poisson design $V_S$ is the variance of $S$; under the fixed-size design $W_S$ removes the contribution of the random totals. $V$ and $W$ are the corresponding variances for the prediction error, and $p_i$ is the probability that label $i$ is in a row.

- **Theorem 8 (read-$k$ central limit theorem).** If centred scores of independent inputs have the read-$k$ property ($k$ fixed), $\sum_i\mathbb E Y_{n,i}^2=O(v_n)$ with $v_n=\operatorname{Var}\sum_i Y_{n,i}$, and a Lindeberg condition holds, then $\sum_i Y_{n,i}/\sqrt{v_n}\to\mathcal N(0,1)$. No bound is placed on the size of each input set or on how many scores share inputs.
- **Theorem 1.** With $Q=V_S$ (Poisson) or $Q=W_S$ (fixed size), along any sequence of row laws and sizes $\operatorname{Var}S\to\infty$ if and only if $Q\to\infty$, and then $\operatorname{Var}S\sim Q$ and $(S-\mathbb ES)/\sqrt{\operatorname{Var}S}\to\mathcal N(0,1)$.
- **Theorem 2 (Janson's Problem 6.9).** For one fixed row law, with $\Gamma_n=\sum_i e^{-np_i}(1-e^{-np_i})$ and $U_n=S_{2n}-S_n$, the conditions $\operatorname{Var}S_n\to\infty$, $\Gamma_n\to\infty$, $\mathbb EU_n\to\infty$ and $U_n\to\infty$ in probability are equivalent, and under them $S_n$ is asymptotically normal. For a random edge drawn from a law on pairs, this is the vertex count $v(G_n)$ of an edge exchangeable random graph. **Proposition 3:** there are fixed edge laws with $\operatorname{Var}v(G_n)\to\infty$ and $v(G_n)$ always even, so no local limit theorem holds in general.
- **Theorem 5.** For the Good–Toulmin error $F=U-\widehat U$, with $Q=V$ (Poisson) or $Q=W$ (fixed size), $\operatorname{Var}F\to\infty$ iff $Q\to\infty$, and then $F/\sqrt Q\to\mathcal N(0,1)$; the smoothed estimate satisfies $\widehat Q/Q\to1$ in probability, so $F/\sqrt{\widehat Q}\to\mathcal N(0,1)$. **Theorem 21** gives the same conclusion for a uniformly random order of a finite collection of $P$ rows when $n/P$ and $m/n$ stay bounded away from zero.
- **Corollaries 15 and 16.** With smoothing order zero and $Q\to\infty$ the interval is asymptotically conservative; deleting labels present in every training row preserves all asymptotic conclusions.
- **Theorem 18 and Proposition 19.** For a fixed plant–visitor law with finitely many hosts and infinitely many visitors, at $r=1$ under the Poisson design, the unsmoothed unbiased estimate $T_\infty$ satisfies $T_\infty/V\to1$ in probability if and only if the observed fraction of visitors seen on exactly one host tends to zero in probability; there is also a countable loopless edge law with every vertex of finite degree for which $V\to\infty$ but $T_\infty/V$ does not tend to 1 in probability.

## Technical account

![Five row types on the left, {1,7}, {1,8}, {1,9}, {2,9} and {3,4,5}, joined by lines to the labels they contain on the right; label 1 is joined to three row types, and each row type to at most three labels](/assets/figures/when-discoveries-come-in-groups-readk.png "Figure 1 of the paper. Under Poisson sampling the counts of different row types are independent inputs; the indicator that a label has been seen depends on the counts of the row types that contain it. Each input is read by at most B indicators, but a hub label shares inputs with arbitrarily many others.")

**Why the classical methods stall.** Under Poisson sampling the counts of different row types are independent, and the indicator that a label has been seen is a function of the counts of the row types that contain it. Each row type feeds at most $B$ indicators, but a common label (a hub) shares inputs with unboundedly many others, so dependency-graph methods, whose error bounds grow with the largest number of dependent neighbours, do not control the error here. Theorem 8 uses only the first bound: it reveals the inputs one at a time, treats the sum as a martingale, stops each score's martingale once its accumulated conditional variance passes a small level, and shows that the quadratic variation concentrates by a variance bound for sums over pairs (Lemma 6).

**From Poisson to fixed sample sizes.** With a fixed number of rows the indicators are no longer functions of independent counts. The paper splits each score into a part that is linear in the two sample totals and a residual, proves a joint limit for the residual and the totals, and then conditions on the totals by a Fourier inversion (Sections 5 and 6). The fixed-size variance $W_S$ can be much smaller than the Poisson variance, which is why the theorems are stated with the variance on the correct scale.

**The prediction interval.** The procedure (Section 7) computes the Good–Toulmin prediction, estimates its error variance from the training counts of single labels and of pairs of labels, smooths the estimate with tapered weights chosen by a pilot order, and reports the interval $\widehat U\pm z\sqrt{\widehat Q}$, with $z$ the normal quantile for the chosen level. Smoothing is needed because the unsmoothed estimate carries a sign that does not decay at doubling; Section 9 shows that this makes it fail for many plant–visitor laws.

![Coverage of the nominal 95% interval plotted against the variance of the prediction error, one point per cell and design: panel A for the 57 development cells, panel B for the 54 held-out cells, with arrows where the full-row trim changed coverage](/assets/figures/when-discoveries-come-in-groups-coverage.png "Figure 2 of the paper. Coverage against the simulated variance of the prediction error, with ±2 Monte Carlo standard errors; the vertical axis is on the logit scale.")

**The data.** The seven development tables are four Costa Rican forest matrices, Barro Colorado Island in Panama, and plant–visitor tables from the Ashu beech forest survey and a Bristol meadow; the 57 development cells used 30,000 replicates each. The six held-out tables (oribatid mites, island birds, dune meadows, lichen pastures, alpine plants and Bryce Canyon vegetation) were fetched after a dated plan fixed the question, the rules, the design and the claims; the 54 held-out cells used 10,000 replicates each, and every cell is reported. Figure 2 plots coverage against the variance of the prediction error: with at least 35 training units and a prediction-error variance of at least about 30, held-out coverage was 92–95%, close to nominal. A widen-only calibration was also tested (Section 10.6) and is not recommended as a default.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof. All numerical claims were recomputed by independent code: a separately written implementation of the procedure agreed with the original in 1,152 comparisons to a relative difference of $4.3\times10^{-15}$, and a replay of the original 57-cell simulation grid matched in all 342 rows to $3.7\times10^{-16}$. Exact moment tables are recomputed by `code/verify.py`. At release the package was replayed from a fresh copy: `code/verify.py` reproduced its recorded output byte for byte, the grid replay ended `ALL MATCH`, and two deliberately altered copies of recorded outputs were rejected. GitHub CI on Linux reruns both checks.

**Assurance.** The questions, proofs, code and text were developed with substantial AI assistance. The work was internally checked by independent re-derivation of the proofs, independent code, a five-role AI-assisted review of an earlier draft and two rounds of adversarial audits by a second AI system, with every finding and its resolution in `REVIEW.md`; the held-out test followed a plan fixed before the tables were fetched. It is **not peer reviewed** and the proofs are **not formalised** in a proof assistant.

**Limitations.**

- Every distributional result is a limit; no rate of normal approximation is proved, and there is no local limit theorem in general.
- Rows must be independent within a survey; serial or spatial dependence, seasonal change and detection error are outside the theory.
- Prediction is only up to doubling ($m\le n$); the random-order result also needs the training and forecast fractions bounded away from zero. Coverage is averaged over the first and second surveys, not conditional on the survey in hand.
- In small surveys and at short horizons coverage fell well below nominal; the interval should not be relied on there.
- The full-row trim and the calibration were chosen after seeing the development data; the trim was then tested on the held-out tables. Neither has independent field validation.
- The simulations resample recorded tables, so they cannot show that real sampling units are independent.

## Relationship to earlier work

The problem is Problem 6.9 of Janson (2018), who deduced limit theorems for the edge count from the occupancy results of Hwang and Janson (2008). Eriksson (2026a, Theorem 14) proved normality of the vertex count for graphs that are eventually forever connected; Theorem 2 here needs no connectivity condition. Allocation of particles in groups has been studied in the Russian literature on random allocations (Vatutin and Mikhailov 1982; Mikhailov 1982; Chistyakov 2014a, 2014b; Tikhomirova and Chistyakov 2011, 2014), under conditions that make every cell probability small; persistent common kinds and slowly growing variance are covered here. Conversely, those works allow dependence between successive draws, which the theorems here do not cover. Eriksson (2026b) posed the prediction problem with dependent labels, proved studentised normality for single-label sampling and proposed the unbiased variance estimate whose failure is characterised here. Known ingredients are credited where used: the Poisson covariance of two vertex indicators (Janson 2018; Eriksson 2026a), the Poisson mean squared error of the Good–Toulmin predictor (Eriksson 2026b), Poisson coupling (Dutko 1989; Eriksson 2026a), the subtraction of a sample-size term (Hwang and Janson 2008; Chistyakov 2014a), the read-$k$ structure (Gavinsky, Lovett, Saks and Srinivasan 2015) and the martingale central limit theorem (McLeish 1974). The predictor is that of Good and Toulmin (1956); the ecological comparison uses the incidence extrapolator of Chao and colleagues (2014). Earlier Evidence Press releases on [coupon collection with group drawings](https://evidencepress.org/releases/coupon-collection-extremal-laws/) and on [dice colourings and occupancy](https://evidencepress.org/releases/dice-colouring-entropy-hub-designs/) concern different occupancy questions. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Probabilists | Read-$k$ limit theorem for occupancy-type counts | No rate |
| Random-graph researchers | Vertex counts of edge exchangeable graphs | No local theorem |
| Ecologists and survey statisticians | Range for a Good–Toulmin forecast | Not in small surveys |

## Why the problem matters

Counting distinct kinds and forecasting how many remain undiscovered is a basic task wherever data arrive as lists: species in plots, words in texts, links in networks. Many practical surveys record kinds in groups, yet the classical limit theory assumes one kind per observation. A limit theorem that allows arbitrary co-occurrence, and an interval whose behaviour on real tables has been tested and reported cell by cell, show both what the long-run theory guarantees and where it stops being a reliable guide.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with Python 3.10 or later and the pinned NumPy and SciPy in `code/requirements.txt`, one thread (`OMP_NUM_THREADS=1`) and network access to the CRAN mirror on GitHub:

```sh
sha256sum -c SHA256SUMS
python -B code/verify.py              # about 11 s; output must equal audit/checks.json
python -B revision/replay_sequential.py   # about 2 minutes; must end ALL MATCH
```

`code/verify.py` downloads the pinned survey objects, checks their SHA-256, rebuilds the seven development tables, recomputes every exact table and the worked example, and audits the stored grid. `revision/replay_sequential.py` regenerates the 57-cell development grid and compares every value with `evidence/` to a relative difference of $10^{-12}$. The held-out evaluation, calibration study and point-forecast comparison are described, with commands and times, in `README.md` and `VERIFICATION.md`. To apply the interval to a new survey, `code/predict_csv.py` takes a 0/1 table of units by kinds; the `--trim` option ignores kinds present in every unit.

## The most valuable next projects

- A rate of normal approximation for the distinct-kind count, which needs a different argument from the martingale proof used here.
- A lattice-adjusted local limit theorem for the vertex count.
- A prediction interval with a proof centred on the incidence extrapolator, the more accurate single forecast at doubling.
- The behaviour of the unsmoothed variance estimate for second surveys smaller than the first ($r<1$).

## What is in the evidence package

| Path | Contents |
|---|---|
| `paper/` | The paper (47 pages): LaTeX source, PDF and the coverage figure |
| `code/` | The estimator, a command-line predictor, exact moment programs, the simulation grid and `verify.py`; `pins.py` holds the SHA-256 of every input |
| `data/` | Scripts that rebuild the development tables from pinned R package objects; the tables themselves are not included |
| `evidence/` | Stored simulation grid, taper comparison, exact moment tables and worked example |
| `audit/` | First-stage evaluation plan, replay record and the stored output of `verify.py` |
| `revision/` | Independent implementation, exact and Monte Carlo checks, the pre-registered held-out evaluation, calibration study and point-forecast comparison |
| `README.md`, `VERIFICATION.md`, `REVIEW.md`, `AI_INDEX.md` | Guides and assurance records |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `LICENSE.md`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT), citation, digests |
