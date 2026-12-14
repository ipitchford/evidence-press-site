## Summary

Large training corpora are collected from the web, and the web increasingly contains text and images produced by earlier models. A model trained on such a corpus learns from a mixture: some examples come from the real process of interest, others are copies of what earlier models produced. If those earlier models were themselves trained on mixtures, errors can pass from one generation to the next, a worry often called "model collapse". People who curate training data face three practical questions. How much fresh, real data does each generation need? How much is a provenance label, such as a watermark or a detector that flags synthetic examples, worth? Does it matter which earlier models the synthetic data come from?

This paper answers those questions exactly, up to explicit constant factors, in the simplest setting where they can be posed precisely: estimating how often each of k categories occurs. The setting is that of Kanabar and Gastpar. A learner sees batches of data, publishes an estimate after each batch, and every later draw is either real, with a known probability, or copied from an earlier published estimate. Kanabar and Gastpar noticed a trick they called masking: occasionally publish a deliberately artificial estimate that puts all its weight on one category, so that the next batch's copies are recognisable and its real draws stand out. They asked whether their bounds for this trick could be tightened.

The main findings:

- **A single test decides what can be guaranteed at every generation.** A sequence of accuracy targets can be met at all generations by one policy exactly when a simple inequality holds at each time. In it, the extra information each masked batch provides is capped at the precision being sought. The constant factors are explicit but large.
- **Masks must be coordinated, not tossed independently.** A "least-load" schedule gives the next mask to the runs that have so far benefited least, so every run gets its share. In a worked example with the same mask probability for every release, independent masks leave 36% of runs with no benefit at all.
- **Where the copies come from matters.** Copies drawn from the latest estimate allow faster learning than copies spread over all earlier estimates. When every draw is equally likely to come from the true source or from any earlier estimate, learning is possible only extremely slowly.
- **A rule of thumb.** If real and synthetic examples cannot be told apart, a batch of n examples of which f are fresh is worth about f²/n real observations. With provenance labels it is worth about f. Designed masks add little unless each generation is worth less than about one observation.

These results are about a fixed categorical source with known mixing proportions. They are not predictions about neural networks, and if the assumed fraction of real data is wrong, the estimate carries a bias that more data does not remove. The work is AI-assisted, was checked internally, and has not been peer reviewed.

![Two log-log panels for an initial real batch of 100 and a million draws per generation. Left: effective sample size against generation with 0.1% fresh draws; the labelled curve rises to about ten million at generation 10,000, while the unlabelled curve reaches 10,101 and the curve with designed masks 12,707.5. Right: the fresh fraction needed for an effective sample size of ten thousand falls like one over the square root of the generation without labels and like one over the generation with labels.](/assets/figures/mixtures-of-real-data-and-earlier-estimates-rule-of-thumb.png "Figure 3 of the paper, drawn by code/make_figures.py from the exact solver in code/rule_of_thumb.py. Effective sample size is the number of purely real observations that would give the same accuracy; worst-case squared risk is of order one over it.")

## Summary for specialists

Setting: an unknown p on k ≥ 2 categories; batch 0 is real; each later draw is real with known probability αᵢ and otherwise drawn from earlier releases through a known channel, possibly with provenance metadata of known law; batch sizes are deterministic; the learner accumulates all data. Risk is worst-case expected squared Euclidean loss or total variation of the release.

- **Theorem 1 (latest release).** With dᵢ the baseline information and cᵢ the mask information of batch i, and Aₜ the baseline information accumulated by time t, targets rₜ are attainable simultaneously iff the capped criterion Fₜ(r) = (Aₜ + Σᵢ rᵢ₋₁ min(cᵢ, Tₜ))/Tₜ is bounded below: any policy meeting the targets has Fₜ(r) ≥ 1/2048, and if Fₜ(r) ≥ κ for every t a single least-load policy has Rₜ ≤ (8/κ) rₜ. Here Tₜ is the precision required by rₜ.
- **Theorem 2 (general known mixtures).** Every policy yields a random mask schedule whose objective is at most a constant times its risks (4144 for squared loss, 224 for total variation), and every schedule yields a policy with risks at most 3 times its objective.
- **Theorem 3 (fixed schedule).** With suitable fixed earlier rules, the terminal minimax risk is of the order of the expected reciprocal information, so the gap between expected reciprocal and reciprocal expectation is genuine for a fixed schedule; Theorem 1 shows it disappears for a designed one.
- **Theorem 8; Theorem 9, Proposition 10 and Corollary 11.** Sharp simultaneous orders for moving windows of recent releases under polynomial growth; in Claim 2 of Kanabar and Gastpar (b = 1/2, a = 7/8) the rate t^(−3/4) is attainable at every generation with the latest release. Under uniform replay of all earlier releases, a consistent policy exists iff ΣMᵢ = ∞ with Mᵢ = nᵢ E[βᵢ²/(βᵢ + (1 − βᵢ)/i)], masks cannot beat the unmasked baseline for polynomial targets, and the same example gives t^(−5/8).
- **Theorem 12.** For the balanced mixture (each draw uniform over p and all earlier releases), an exact iterated-logarithm test for attainable decreasing targets.
- **Theorem 14, Corollary 15 and Theorem 16.** Along a single run, recurring large errors when Σdᵢ < ∞; under uniform replay with a fair binary source, and Σdᵢ < ∞ (as in the balanced mixture), every policy consistent in probability has running average squared error whose limit points are almost surely exactly [0, 1/2]; and a criterion for almost-sure consistency with arbitrary metadata.
- **Proposition 13 (rule of thumb; latest release, squared loss).** Sₜ, the largest root of S = Aₜ + Σᵢ min(cᵢ, S)/Sᵢ₋₁, is attainable: one policy has Rₜ ≤ 8/Sₜ at every t. The lower bound is conditional: if Rⱼ ≤ C/Sⱼ for all j < t, then Rₜ ≥ 1/(2048 C Sₜ) when no bonus exceeds Sₜ.

## Technical account

**Why expected reciprocals.** If a batch is very informative with probability 1/2 and uninformative otherwise, the average information is large, but on half the runs the learner learns little, so its expected error is about half the maximum. Expected error behaves like the expected reciprocal of information, which rare informative events cannot make small. A mask creates exactly such a random bonus: a point-mass release makes the next batch's synthetic draws all equal one category, so the real draws are easier to identify.

**The cap.** A single bonus larger than the precision sought is worth no more than one of exactly that size, so bonuses are capped before they are counted. Without the cap, one huge late batch would appear to justify an early target that no policy can meet.

**The construction.** A shared uniform seed U indexes the possible runs. At each step the least-load schedule masks the release on the set of seeds with the smallest accumulated capped bonus, with the required mask probability. Lemma 6 shows that, at every prefix at once, the minimum load plus the baseline is at least κTₜ/3. Ordering one variable against the sum of the others is familiar from the rearrangement algorithm of Puccetti and Rüschendorf and of Bernard, Bondarenko and Vanduffel; what is needed and proved here is a guarantee at every prefix for arbitrarily large bonuses.

**The converse.** For any policy, Theorem 2 extracts a random mask schedule from its behaviour under a fixed prior: a release counts as a mask when it is inaccurate on a randomly chosen pair of symbols. A bound on the probability of accurate estimation (Lemma 7), applied to a stopped experiment and to four independent copies of the mark sequence, shows that the policy's risk is at least a constant fraction of that schedule's expected reciprocal information. This is why the lower bound keeps the distribution of information rather than only its mean. The converse in Theorem 1 uses a Hellinger chain-rule argument.

**What is credited.** The model, the watermark information formula, masking with dependent mask decisions, and the observation that the upper bound is tight when information concentrates are due to Kanabar and Gastpar. The capped criterion and its converse, the least-load construction, the two-way reduction for general mixtures, the fixed-schedule terminal bound and the consequences for rates, replay and single runs are the additions.

**A finite example.** Take an initial real batch of 100 and 20 batches of a million draws with 0.1% fresh draws, and mask each of the first 20 releases with probability 1/20. The expected accumulated information is 1119 under any coupling. Independent masks leave no mask at all with probability (19/20)²⁰ = 0.358486, and the product of expected information and expected reciprocal information is 3.84548; the least-load schedule gives exactly one mask on every run and the product is one. For one simple estimator, independent masks then have at least 2.06556 times the worst risk of the coordinated schedule. The margin depends on the fresh fraction: the same bounds give at least 3.85591 at 1/500 and 1.17323 at 1/2000, while at 1/5000 the lower bound on the ratio is 0.645275, which leaves the ordering undetermined; it does not show the reverse ordering.

## Evidence, assurance and limitations

**What was checked.** Every theorem has a complete written proof in the paper; the longest proofs (Theorems 8 and 12) are in an appendix. Five scripts check the computable parts in exact rational arithmetic where possible:

- the least-load schedule against an equal-atom implementation on 36,864 prefixes, with 184,320 checks of the clipped-sum and minimum-load inequalities;
- the estimator increments in 72 rational cases, and five small schedule optima (137/79, 1481/883 and 9/7 among them) certified with exact primal and dual solutions;
- the bounds of the finite comparison below and their sensitivity to the fresh fraction, computed exactly;
- the rule of thumb, with the criterion equal to one exactly at every stage of three designs;
- separately written code that re-checks the least-load inequality on 307 random rational instances, recomputes the finite example and the constants of Theorem 2, and simulates the released estimates (the Monte Carlo risk never exceeded 1.99 times the target, against the proved bound of 8).

Before release, `code/run_all.sh` was replayed once from a fresh extraction of the frozen package on one thread, in 16 seconds. Every recorded result and figure was regenerated byte for byte. All five scripts refused to run under `python -O`, and copies with deliberately tightened checks (an expected count of 1118 instead of 1119, and a simulation bound of 1.5 instead of 8) were rejected. GitHub CI on Linux reruns the replay, compares the results with the recorded files and repeats the controls.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: the converse and achievability of Theorem 1, Lemma 7 and the schedule extraction, Theorem 3, the iterated-logarithm theorem and the single-run results were re-derived before review; five readings from different perspectives (editorial, methodology, domain, practice, adversarial) examined the paper; separately written code re-checked the computable parts; and an independent adversarial AI audit targeted each group of headline claims, with a second round on the rule of thumb. The re-derivations found no defect. The objections led to explicit constants throughout, full proofs of Theorems 8 and 12 in the appendix (they had been sketched), the sharpness step of Corollary 11, Remark 5 on known mixing proportions, and a rewritten Proposition 13 after the audit found a false bound in a draft of the rule of thumb. Theorems 8 and 12 are asymptotic, with long proofs that were audited once. No independent specialist has checked the proofs, no one outside the project has reproduced the computations, and nothing is formalised in a proof assistant. None of this is peer review.

**Limitations.**

- The mixing proportions, the law of any provenance metadata and the batch sizes are assumed known and fixed. Real pipelines rarely know the fraction of model-generated content exactly, and a misspecified fraction gives a bias that does not vanish with more data.
- The source is a fixed categorical distribution. Nothing here is an empirical statement about neural language or image models; the rule of thumb is a statement about this model, not a guarantee for neural generators.
- The learner keeps all past data; schemes that replace real data are not treated.
- Masks are deliberately useless releases. Their cost is counted in the risk at the masked time, but most applications cannot accept them, and the guarantees are for bounded losses only.
- The constants (1/2048, 8/κ, 4144, 224) are explicit but large and not optimised; finite examples behave much better.
- The lower half of the rule of thumb is conditional on earlier risks following the same profile.
- Theorems 8 and 12 and the single-run results are asymptotic, with long proofs that were audited once.
- The finite comparison concerns one estimator and leaves the ordering undetermined at a fresh fraction of 1/5000.

## Relationship to earlier work

This release answers the question posed by Kanabar and Gastpar in Section IV-B2 of [Minimax bounds for watermarked and masked recursive discrete distribution estimation](https://doi.org/10.48550/arXiv.2608.31091), which builds on their journal article [Model non-collapse: minimax bounds for recursive discrete distribution estimation](https://doi.org/10.1109/TIT.2025.3649611). Those papers set up the model, introduced watermarks and masks, and gave the upper and lower bounds whose gap is closed here up to constant factors. Mixtures of all earlier generations appear in work of Fu et al. on self-consuming generative models and of Seddik et al. on language model collapse, with different learners and criteria. Gerstgrasser et al. found that accumulating real data, as in this model, avoids collapse in several settings; Shumailov et al., Alemohammad et al., Bertrand et al. and Dohmatob et al. describe and analyse degradation when real data are replaced or scarce. No earlier Evidence Press release addresses this topic.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Teams curating training data that increasingly contain model outputs | A first estimate of how much fresh data each generation needs, and of what provenance labels are worth: about f²/n real observations per batch without labels, f with them | A rule of thumb from a categorical model with known mixing proportions, not a guarantee for neural generators |
| Researchers on model collapse and synthetic data | Exact characterisations of what can be guaranteed at every generation, and of how the source of synthetic data changes the attainable rate | Constants are large; results assume accumulation and a fixed source |
| Information theorists and statisticians | A converse that keeps the distribution of information, and a least-load coupling that meets it at every prefix | Proofs are written but not formalised; the longest were audited once |
| Designers of watermarking and detection | A way to compare the value of labels and detectors in effective sample size | Detector quality enters through a known metadata law; estimating that law is not treated |

## Why the problem matters

As generated content spreads, each new model is trained on data partly produced by its predecessors. Whether this degrades models depends on how much real data each generation keeps and whether real and synthetic data can be told apart. Empirical studies give mixed answers, because they mix the statistical question with the details of particular models. This paper isolates the statistical question in its simplest exact form and answers it up to explicit constant factors: it says what accuracy is attainable at every generation, why provenance labels are worth a factor of one over the fresh fraction, and why copies of old models are costlier than copies of recent ones.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed:

```sh
sh run_all.sh
```

The script pins Python 3.12, NumPy 2.3.5, SciPy 1.17.0 and matplotlib 3.10.7, runs every check single-threaded in about 20 seconds once the packages are cached, rewrites `results/` and `figures/`, and stops on the first failed assertion. Compare the rewritten files with the shipped ones; on macOS they are byte-identical. Do not use `python -O`: the scripts refuse it. Section 10 of the paper describes each script, and `AI_INDEX.md` maps each claim to its proof and check.

## The most valuable next projects

1. Have specialists in minimax estimation check the converse (Theorem 2 and Lemma 7) and the long proofs of Theorems 8 and 12.
2. Reduce the constants to sizes that make the criterion usable as a quantitative design tool.
3. Treat unknown or estimated mixing proportions, where the confounding identified in Remark 5 must be handled jointly with estimation.
4. Test the f²/n rule of thumb against training runs of real generative models with controlled fractions of synthetic data.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `figures/` | The paper (24 pages), its LaTeX source and the three figures |
| `code/schedule.py`, `code/binary.py`, `code/replay_lp.py` | The least-load schedule with exact prefix checks, the finite comparison, the schedule linear programme and its certificates |
| `code/rule_of_thumb.py`, `code/verify_independent.py`, `code/make_figures.py` | The rule-of-thumb solver, the separately written checks and simulation, and the figure script |
| `code/run_all.sh`, `results/` | The replay script and the recorded logs and data |
| `README.md`, `AI_INDEX.md` | Guide and claim-by-claim index |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay and controls, literature and limitation records, environment |
| `LICENSE-CC0.txt`, `LICENSE-MIT.txt`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT), citation, digests |
