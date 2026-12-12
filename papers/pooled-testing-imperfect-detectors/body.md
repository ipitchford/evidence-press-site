## Summary

**The picture.** Pooled (or group) testing puts many samples into one test. If the pool reads negative, every sample in it is cleared at once, so when positives are rare far fewer tests are needed than one per sample. Robert Dorfman proposed this for blood screening in 1943, and it was used widely for COVID-19 testing. Most of the theory assumes a perfect detector: a pool reads positive exactly when it holds at least one positive sample.

**The question.** Real assays are not perfect. Dilution can hide a single positive, so a pool may need several positives before it reacts; readings can be wrong; and the chance of a positive reading may rise gradually with the number of positives. Cheng, Jaggi and Zhou (2023) captured all of these with one model: a pool containing k positive samples reads positive with probability f(k), where the *response curve* f can be any curve that never decreases. They gave lower and upper bounds on the number of tests, showed that the two agree for several families of curves, and conjectured that they agree for every curve. How many tests does an imperfect detector need, how should the pools be sized, and does it help to choose each pool after seeing earlier results?

**What this release shows.** The paper merges and reconciles two independent drafts.

> **One number sets the test count.** Read the response curve on a square-root scale and find its steepest rise over a short window of counts. That one number, M, fixes the order of the number of tests: about d log n / M² for d positives among n samples, at a fixed error rate and when positives are sparse (Theorem 1).

> **One batch is enough, in order.** A single batch of random pools, sized so that a typical pool contains the counts where the curve is steepest, with each sample judged on its own, achieves that order. This proves Conjecture 1 of Cheng, Jaggi and Zhou whenever the fraction of positives stays below one; read literally, the conjecture fails in the fully dense limit (Corollary 3).

> **Feedback cannot beat it.** No strategy, even one that chooses every pool after seeing all earlier results and stops when it likes, can do better than a constant factor (Theorem 7).

> **Calibration is what costs.** Without knowing the curve or the number of positives, two batches reach the same order, and below a sufficient budget they abstain instead of returning a wrong set (Theorem 10). But if a threshold detector's switching point is unknown, a single batch loses a factor of order √d, and the paper gives how much of that loss a few small preliminary batches recover (Theorem 12). Analogous results cover an uncertain number of positives and finding only some of them (Theorems 14–16).

**How big the constants are.** The theorems are statements about orders of growth, and the constants in the proofs are very large (about 2 × 10¹⁰ in Theorem 10). They say how the number of tests scales, not how many tests a laboratory should budget. For that the paper gives certified finite tables and a step-by-step design rule (Section 8). On the published benchmark (1,250 samples, 125 positives, a detector whose response rises linearly until 25 positives and then stays at 1, error at most 1%) every strategy needs on average at least 3,577.38 tests, so any fixed budget needs at least 3,578, even with feedback; one batch with exhaustive decoding is certified to suffice with 19,457. Where the best budget lies between those two numbers is not resolved.

**What is not settled.** Leading constants, the fully dense regime, and detectors whose response depends on the total size of the pool (dilution), on which samples are positive, or on correlated errors are all open. Nothing here has been tried on a physical assay.

## Summary for specialists

n items, d of them marked; a test of pool A reads positive with probability f(|A ∩ D|), independently across tests, f nondecreasing and nonconstant; pools are arbitrary and items may be reused. Fix the error ε and let d ≤ n^{1−η}.

- **Modulus.** $M$ is the largest change of $\sqrt f$ or $\sqrt{1-f}$ over a window of counts of path length at most two, with edge lengths $1/\sqrt{\min(k+1,d-k)}$. It can be computed by an $O(d)$ scan; $\Theta(\sqrt d)$ point queries of $f$ are necessary and sufficient for a constant-factor design (Proposition 5).
- **Theorem 1 (uniform comparison).** For CJZ's quantities $R$ and $S$: $R\le 32M^2$ and $c_⋆^2M^2\le S\le R/(1-d/n+(d/n)R)$ for every curve, with $c_⋆=1/(e\sqrt{2\pi})$.
- **Corollary 3.** CJZ Conjecture 1 holds whenever $d/n$ stays bounded away from one (and when $\log(1/\varepsilon)=O(\log n)$); for $f(k)=k/d$ and $d=n-1$ the ratio tends to zero, so the literal dense extension fails.
- **Corollary 2 and Theorem 7.** $c\,d\log n/M^2\le$ adaptive optimum $\le$ one-batch optimum $\le C\,d\log n/M^2$; the lower bound holds for fully adaptive strategies with data-dependent stopping.
- **Proposition 8.** For $n=1250$, $d=125$, $f(k)=\min(k/25,1)$, $\varepsilon=0.01$: $\mathbb E\tau\ge 3577.38$, so every fixed budget is at least $3{,}578$. Joint maximum-likelihood decoding of one Bernoulli batch at $q=0.191$ suffices with $19{,}457$ tests and the certificate fails at $19{,}456$ (Section 8.1).
- **Theorem 6.** CJZ's simplified design objective can lose a factor of order $\sqrt d$ in the worst case (about 1.24 on the benchmark); their grid search does not.
- **Theorems 10–11.** Without $f$ or $d$, two batches attain order $d\log n/M^2$ at a sufficient budget and abstain otherwise (returned set wrong with probability at most $\varepsilon$ at every budget); budget-free versions with and without control pools, with a necessary iterated-logarithm term.
- **Theorem 12.** Unknown switching count with $r$ preliminary batches of sizes $c_j$: order $\frac{d\log n}{\beta}\max\{1,\sqrt d/\prod_j(1+\beta c_j)\}$.
- **Theorems 14–16.** Count range $[D,D+w]$: one-batch penalty $1+wu/(D\Lambda)$, removed by one round of feedback; stochastic-threshold answers to Bshouty's partial-detection question, with one and two batches.

## Technical account

**Why a square-root scale.** Separate decisions about each item, and the information any test can carry, are both governed by how well two nearby counts, k and k + 1, can be told apart from one reading. For a reading that is positive with probability f(k) or f(k + 1), that distinguishability is measured by the change of √f and of √(1 − f), a Hellinger-type distance. CJZ's own design objective measures the linear change f(k + 1) − f(k) instead; Theorem 6 shows that this can lose a factor of order √d, although their full grid search does not.

**Why a window of counts.** A random pool that includes each item with probability q holds a binomial number of positives, spread over roughly √(dq(1 − q)) counts. Only changes of the curve within that spread matter, which is why M is defined over windows whose length is measured in units of that spread. A window-kernel lemma (Lemma 4) shows that, for the right q, the binomial weights cover such a window with an absolute constant; this gives the lower bound S ≥ c⋆²M² of Theorem 1.

**The adaptive converse.** Standard adaptive lower bounds bound the information per test by the capacity of the test channel, which for general curves is of order one and gives only d log n. Theorem 7 instead reveals a random half of the positives, in the analysis only and after the experiment, and predicts each answer from the revealed count; whatever the strategy, each test then carries at most a constant times M² of the information still needed, so about d log n / M² tests are necessary. Proposition 8 turns the same argument into an exact finite certificate.

**Calibration.** If the curve or the number of positives is unknown, a pilot batch can find the steep window at constant-factor cost (Theorem 10). If a threshold detector's switching count is unknown, no single pool size suits every possible threshold, and the √d loss is real; nested pools let preliminary batches locate the change point on a line (Theorem 12).

![Log-scale plot of the number of tests against population size n from 250 to one million, for a detector whose response rises linearly to 1 at 25 positives, with 125 positives and error 0.01. Two solid lines at the top: one batch with separate decisions (about 70,000 to 100,000 tests) and one batch with joint decoding (about 17,000 to 27,000). Two broken lines lower down: the lower bound for any adaptive strategy (dotted) and the lower bound for any one-batch design (dashed), both rising from below 2,000 to about 8,000 to 9,000. All four grow slowly with n.](/assets/figures/pooled-testing-imperfect-detectors-scaling.png "Figure 1 of the paper. Tests needed against population size for the capped linear curve with d = 125 and error 0.01. Solid: sufficient budgets for one batch with separate decisions and with joint decoding. Dotted: the feedback lower bound, valid for every adaptive strategy. Dashed: the classical one-batch lower bound. All four grow like log n; the vertical gaps are the unresolved constant factors. At n = 1,250 the points agree with the certified values 3,578 and 19,457.")

**The design rule.** Section 8.2 turns the proofs into steps a laboratory can follow: estimate the response table with spiked pools; take square roots of f and 1 − f and find the window where one of them changes most; include each item with probability equal to the window's centre divided by d; refine that probability by a one-dimensional search and compute the budget from an explicit formula; pool only if the budget beats individual testing and the samples can be reused that often. For the perfect (OR) detector the rule gives about 1/d, close to the familiar ln 2/d. On nine response families with 10,000 items and 100 positives the unrefined choice is within a factor 1.5 of the best design for every family and within 12% for seven of them.

![Curves of tests needed, relative to the best inclusion probability, against the inclusion probability q from 0 to 0.4, for four responses with 100 positives: threshold 5, threshold 20, capped linear and a Hill curve. Each curve is U-shaped and flat near its minimum, with a dot marking the design rule's unrefined choice, which lies on or near the flat part.](/assets/figures/pooled-testing-imperfect-detectors-rule.png "Figure 2 of the paper. Budget of separate decisions relative to the best inclusion probability, for four responses (n = 10,000, d = 100). Dots mark the design rule's unrefined choice. The curves are flat near their minima, so a crude choice costs little, while very small or very large pools can cost several times more.")

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 31-page paper, which opens with a plain-language summary and a table listing each claim and where it is proved. The package checks in exact or interval arithmetic everything that is finite:

- `code/exact_audit.py`: the comparison theorem on 8,846 small cases (all curves with values in quarters, d ≤ 9) and the window-kernel lemma through d = 60, in rational arithmetic.
- `code/independent_check.py`: a separately written re-derivation that imports none of the other programs; Theorem 1 on 3,728 cases with exact R, the kernel lemma on all 57,160 admissible windows with d ≤ 120, and every benchmark integer by interval arithmetic.
- `code/feedback.py`, `code/joint.py` and `code/tablecert/certify.py`: certificates for 3,578, for 19,457 (and its failure at 19,456) and for every number in Table 3.
- `code/transcript_audit.py`: exact enumeration of stopped histories for the adaptive converse in four small experiments.
- `code/pooling.py`, `code/sequential.py`, `code/design_rule.py`: the two-batch decision with abstention and its unit tests, the budget-free procedure, and the design-rule table (a double-precision design calculation).

These checks support the proofs; they are not proofs of the theorems. The calibration results (Theorems 12 and 14–16) have no computational check and rest on the proofs alone.

**A decoder simulation.** The joint budget of 19,457 assumes an exhaustive search over subsets. A fast swap heuristic was tested at that budget: it failed in 6 of 2,000 held-out trials (simultaneous 95% upper limit 0.71%). Its settings and analysis were fixed in a dated local record before the evaluation files were generated; that record is not an external preregistration. The simulation covers one curve and one design point and carries no guarantee; a stress test shows the heuristic is sensitive to a few wrong answers, which a revised version reduces but does not remove.

**The release replay.** At release the frozen package was replayed once from a fresh copy on one thread with `python -B verify.py`: every evidence program reproduced its stored output byte for byte, the driver refused to run with Python assertions disabled, and the rebuilt paper matched. Deliberately altered copies were rejected: asking `joint.py` to certify 19,456 tests failed, and a stored feedback bound changed from 3,578 to 3,577 was caught. The optional `--full` mode, which recompiles the C++ decoders and regenerates the 15,000 simulation trials, was not rerun for this release; the default replay recomputes every stored simulation summary from the stored per-trial files. GitHub CI on Linux reruns the default replay on every push.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance, from two independently drafted papers that were merged. Internal checking was AI-assisted: every proof was read line by line in five independent reviewing passes, and each of the five groups of headline results received a separate adversarial audit that tried to break it. None was broken. The corrections they produced are in the paper, for example an edge-length constant in the proof of Theorem 16, a more explicit treatment of two steps in the proof of Theorem 1, and the abstention rule of Theorem 10. The proofs are not formalised in a proof assistant. None of this is peer review.

**Limitations.**

- Orders of growth with large constants; finite budgets must be computed case by case, and on the benchmark the certified range still spans a factor of about five.
- The model assumes that only the number of positives in a pool matters, that errors are independent across tests and that samples can be reused without limit; dilution by pool size, item-specific responses, correlated errors and volume limits each need separate analysis.
- The comparison with the conjecture holds whenever the fraction of positives stays below one, not in the fully dense limit.
- The decoder simulation covers one curve and one design point.
- No physical assay and no external data.

## Relationship to earlier work

Dorfman (1943) introduced pooled testing, and the information-theoretic view of the perfect-detector case is surveyed by Aldridge, Johnson and Scarlett (2019); for that case the optimal one-batch constants are known (Coja-Oghlan, Gebhard, Hahn-Klimroth and Loick, 2021), and separate item-by-item decoding is order-optimal with and without noise (Scarlett and Cevher, 2018). Threshold detectors go back to Damaschke (2006) and Chen and Fu (2009), with recent analyses for fixed thresholds by van der Hofstad, Müller and Riddlesden and by Coja-Oghlan and coauthors (2026), for stochastic thresholds by Chan, Cai, Bakshi, Jaggi and Saligrama (2013) and for selectable thresholds by Tran, McMorrow and Scarlett (2026). Adaptive lower bounds for the perfect detector appear in Aldridge (2012), Johnson (2017) and Scarlett (2019); Aldridge's argument also uses a random subset of the positives, and Section 4 notes which of its steps a general feedback policy need not satisfy. Huleihel, Elishco and Médard (2019) studied recovery without knowledge of the channel. Cheng, Jaggi and Zhou (2023) introduced the general monotone model, proved matching bounds for several families and posed the conjecture resolved here in the stated regime; Section 8.3 of the paper also discusses a numerical sentence in their text, which most plausibly refers to their plotted test counts and does not affect their results. The partial-detection question is from Bshouty (2026), whose perfect-detector case is studied by Bshouty and Haddad-Zaknoon (2026). The paper reports that a literature search to December 2026 found no earlier proof of the conjecture, no adaptive lower bound for general monotone curves, no batch-by-batch law for an unknown switching count and no stochastic answer to the partial-detection question; this is a search result, not a priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in group testing and information theory | A single quantity that settles the order for every monotone response, an adaptive lower bound and calibration trade-offs by batch | Orders of growth with large constants; unrefereed candidate |
| Laboratory scientists and assay developers planning pooled screening | A step-by-step rule for sizing pools from a measured response curve, and certified budgets for concrete cases | Model ignores dilution by pool size, correlated errors and reuse limits; compute the budget for your own assay |
| Statisticians designing sequential or multi-stage experiments | When feedback helps (calibration) and when it does not (the order of the test count) | Results assume independent readings given the count |
| Interested non-specialists | Why a one-shot design can be as good as a clever step-by-step one, and why not knowing your instrument is what costs | Not peer reviewed; not tested on a physical assay |

## Why the problem matters

Pooled testing saves reagents, time and money whenever positives are rare, from blood-bank and infection screening to quality control and genetic screening. Its classical guarantees assume a detector that never misses a single positive in a pool, which real assays, diluted samples and noisy instruments do not satisfy. A theory that covers any monotone response tells designers what to measure about their instrument, how large to make pools, and whether multi-stage testing is worth its delay. It also settles, whenever the fraction of positives stays below one, a conjecture that has framed the general model since its 2021 preprint.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
uv run --no-project --python 3.12 --with numpy==2.5.5 --with scipy==1.18.1 \
  --with matplotlib==3.11.2 --with mpmath==1.4.1 python3 -B verify.py
```

`verify.py` never rewrites stored files. It checks the hashes and that every evidence program reproduces its stored output byte for byte. The release replay took 142 seconds on one thread of a laptop, 93 of them in the independent check, with peak memory of about 670 MB. `python -B verify.py --full` also recompiles the C++ decoders (g++ with C++17 and OpenMP) and regenerates the 15,000 simulation trials; it was not run for this release. `latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of the comparison theorem, the adaptive converse and the calibration results (Theorems 12, 14–16), which have no computational check.
- Close the factor of about five between 3,578 and 19,457 on the benchmark, and find leading constants for adaptive and one-batch designs.
- An efficient decoder with a guarantee at the joint budget.
- Extend the theory to dilution that depends on pool size, correlated errors and limits on sample reuse, and test the design rule on a real assay.
- The fully dense regime.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `figure1.pdf`, `figure2.pdf` | The paper (31 pages), its LaTeX source and figures |
| `verify.py` | The replay driver (default mode; `--full` adds the C++ simulations) |
| `code/exact_audit.py`, `code/independent_check.py`, `code/transcript_audit.py` | Rational checks, the separately written re-derivation and the adaptive-converse audit |
| `code/feedback.py`, `code/joint.py`, `code/tablecert/` | Certificates for 3,578, 19,457 and Table 3 |
| `code/design.py`, `code/benchmark.py`, `code/design_rule.py`, `code/figure_scaling.py` | Design selector, design criteria, the design rule and the figures |
| `code/pooling.py`, `code/test_pooling.py`, `code/sequential.py` | Two-batch procedure with abstention, unit tests, budget-free procedure |
| `code/*.cpp`, `code/variant.hpp`, `code/validation.py`, `code/stress.py`, `code/paired.py`, `code/build_variant.py` | Fast decoders and the simulation analyses |
| `evidence/` | Stored outputs of every program, per-trial CSV files, and the two dated local analysis plans with their hashes |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-CODE` | Citation and archive metadata; CC0-1.0 for text and figures, MIT for code |
