## Summary

**The problem.** Anyone who trains a classifier and has to say how often it is wrong faces a trade-off. Error measured on the training data is optimistic, sometimes wildly so. The usual remedy is a test set that plays no part in training, but every record held back is a record the model never learns from. When labelled data are scarce or expensive (small medical or industrial datasets, or regulated settings where a deployed model must come with a stated error guarantee), that trade-off is felt directly.

**The idea.** This release studies a middle road. A set of *guidance records* may be used during training, but only through a very narrow window: each record is looked at once, the training procedure asks it one short question that was fixed before the record was seen, and only the answer is kept. In the experiments the question is "would a long step along the current update direction reduce your loss more than a short one?", so each record casts one yes-or-no vote on the step size. Everything else, including ordinary gradient training on a separate pool of data, is unrestricted, and each question may depend on all earlier answers.

**What this release shows.**

> **The guidance records can still certify the model.** If each of n independent guidance records gives one answer with at most K possible values, then the trained network's error on those same records, plus 0.5·√((K − 1)/n) + √(log(1/δ)/n), is an upper bound on its true error with probability at least 1 − δ, whatever the data distribution (Theorem 1). For n = 24,576 yes-or-no votes the price of having trained on the records is about 0.32 percentage points.

> **The rate cannot be improved.** A companion bound covers a fixed dataset split at random (Theorem 3). Explicit examples show that the √((K − 1)/n) dependence is attained, and in expectation the constant ½ is within a factor √(π/2) ≈ 1.25 of the best possible (Propositions 2 and 4).

> **It held in practice, but a holdout was tighter.** In three preregistered studies with 768 small neural networks on handwritten digits (MNIST), every certified bound was above the network's exact error. On the main panel of 96 networks the bound averaged 11.32% against an exact error of 8.86%. In a matched comparison an ordinary untouched holdout gave slightly tighter bounds (10.92% against 11.32%), while training with the votes gave slightly lower true error (8.94% against 9.34%).

**Why it is not obvious.** The training transcript holds one bit about every guidance record, as many bits as there are records, so arguments that count bits or measure mutual information give nothing useful: the per-record mutual-information bound gives an expected gap of about 0.59 for yes-or-no answers at every n. The paper's argument is different. Each answer shifts what can be inferred about its own record, but the shifts caused by different records point in unrelated directions and largely cancel, like the steps of a random walk.

**What it does not do.** The guarantee does not cover ordinary training in which every record contributes a gradient. It does not show that voting beats a holdout: in the paper's own matched study the holdout gave tighter certificates, and at equal size a holdout's radius is about 1.8 times narrower. The bounds on MNIST (about 11%) are much looser than published PAC-Bayes certificates for MNIST networks (1.55% in one report, with a learnt prior), which certify a stochastic network built by a different procedure. The experiment checks that the bound is valid and useful on one benchmark; it cannot test whether the K-dependent term is tight, because a step-size vote leaks very little.

**Where the ideas come from.** The expectation bound (Proposition 2) follows in a few lines from the posterior total-variation view of adaptive generalisation (Shenfeld and Ligett 2019; Jung et al. 2020), and the paper says so. Learning from one short message per sample has a long history (Feldman, Perkins and Vempala; Shamir; Acharya, Canonne and Tyagi), as does reusing a holdout (Blum, Kalai and Langford; Dwork et al.; Blum and Hardt). The paper's contributions are the high-probability bound with no minimum cell probability, the finite-population theorem, the lower examples, and the preregistered experiment.

## Summary for specialists

Guidance records $Z_1,\dots,Z_n$ i.i.d. from an unknown $D$; record $i$ enters training only through $A_i=q_i(Z_i)$, a $K$-valued function chosen before $Z_i$ is seen and allowed to depend on $A_1,\dots,A_{i-1}$ and on independent information (the gradient pool); the final network is an arbitrary function of the answers and that information. $R$ is its risk and $\widehat R$ its error on the guidance records.

**Theorem 1.** Write $b=\tfrac12\sqrt{(K-1)/n}$. For every $x>0$ and either sign,

$$\Pr\bigl\{\pm(R-\widehat R)>b+\sqrt{x/n}\bigr\}\le e^{-x}.$$

Hence, with probability at least $1-\delta$ for every $D$, the true risk $R$ is at most

$$\mathrm{UB}=\min\bigl\{1,\ \widehat R+b+\sqrt{\log(1/\delta)/n}\bigr\}.$$

No minimum cell probability is needed.

**Proposition 2.** $|\mathbb E(R-\widehat R)|\le\tfrac12\sqrt{(K-1)/n}$, and a nonadaptive category learner attains $(1+o(1))\sqrt{2/\pi}$ of it (exact ratio about .796 at $n=100$ and .79788 at $n=24{,}576$ for $K=2$).

**Theorem 3.** Place $N=n+m$ records in uniformly random order; the first $n$ are guidance records and the last $m$ the target. With explicit constants $\alpha,\omega$,

$$\Pr\bigl\{\pm(R-\widehat R)>\alpha+\sqrt{2\omega x}\bigr\}\le e^{-x}.$$

The radius is $O\bigl(\sqrt{(K+\log(1/\delta))(1/n+1/m)}\bigr)$.

**Proposition 4.** For all $n,m\ge1$ and $K\ge2$, some population and nonadaptive questions give, with probability at least $\tfrac1{32}$,

$$R-\widehat R\ \ge\ \tfrac1{32}\min\bigl(1,\sqrt{(K-1)s}\bigr),$$

where $s=1/n+1/m$.

**Against a holdout.** At $\delta=0.05$, $K=2$ the radius is 1.82 times the Hoeffding holdout radius at every $n$; most of this is a factor $\sqrt2$ in the confidence term of the proof (not shown to be necessary). At $n=24{,}576$: adaptivity term 0.0032, confidence term 0.0110, holdout 0.0078. The $K$-term equals the confidence term at $K\approx13$.

## Technical account

**The bias term.** The paper's central quantity, $\|W_n\|_1/(2n)$, is the total-variation distance between the posterior mixture of a guidance record given the transcript and its prior, the quantity used by Shenfeld and Ligett. Because each answer is a function of its own record and of earlier answers only, the per-record shifts form orthogonal increments, and their average is of order $\sqrt{(K-1)/n}$ rather than the order-one value that bit counting gives.

**High probability without a minimum cell probability.** The tail bound combines a martingale bound for the shifts with a bound for the sampling fluctuation of the guidance error. Keeping these two fluctuations separate is what produces the factor $\sqrt2$ in the confidence term relative to a holdout; removing it would need a joint treatment of the two fluctuations, which the paper did not find, and the paper does not claim the factor is necessary.

**Finite populations.** Theorem 3 tracks the law of the records not yet used, how one answer changes that law, and a smooth potential that turns those changes into a tail bound; it uses negative dependence (Borcea, Brändén and Liggett) and a martingale form of sampling-without-replacement bounds going back to Serfling.

**The experiment.** Dense ReLU networks (59,210 to 226,762 parameters) were trained for 768 updates on MNIST. Two panels make the true error exactly computable: on panel I training records are drawn with replacement from the 60,000 MNIST training images, so the exact risk is the error over all 60,000; on panel F a random permutation splits them into 24,576 guidance records, an 8,192-record pool reserve and a disjoint 27,232-record target. Each draw trains 12 arms varying width, learning rate, batch size, depth, optimiser, pool size and label noise. The preregistered gates asked for Kendall's τ_b of at least 0.70 between bound and error and at least 90% correct orderings on three sets of comparisons.

**What happened, in order.**

- *Study 1, randomised votes (320 fits).* Votes passed through a random channel. Its local F panel failed the correlation gate (τ_b .684), and that failure is reported.
- *Study 2, direct votes (256 fits).* Registered after study 1's results, with new seeds. On panel I the allowance is .025, which Theorem 1 gives at n = 24,576 and K = 2. All gates passed: τ_b .941 with exact risk and 125 of 128 orderings correct on the main I panel. The registered F bound used a crude counting argument and averaged 42.16%; Theorem 3, proved later, gives 13.46% for the same networks, reported as an unregistered refinement. The seed-only gate passed narrowly (204 of 224; a resampling interval of [.875, .942] for the sign rate, below 90% in 26% of resamples).
- *Study 3, matched comparison (192 fits).* 96 pairs, each trained once with votes and once with the same records as an untouched holdout. Voting lowered exact risk in 69 pairs and raised it in 27, by .400 points on average, but the momentum arm alone contributed .257 points. The holdout's certificates were tighter, even though its registered allowance (.017) was looser than needed (.0154). A stronger control, training on part of the guidance set and holding out the rest, was not run; about 9,353 held-out records would match the width of Theorem 1 on 24,576.

**Exploratory analysis.** An appendix reports pairwise comparisons by evidence values (234 declarations among 448 pairs, 214 abstentions). Their threshold was chosen after the outcomes, so they are exploratory and outside the .05 error budget.

## Evidence, assurance and limitations

**Evidence.** Every theorem and proposition has a written proof in the 20-page paper. The package regenerates every reported number from shipped per-fit records:

- `code/quick.sh` downloads MNIST from a public mirror (or reads a local copy), checks the SHA-256 of each file and of its contents, rebuilds all 768 per-fit record files byte for byte from packed archives, regenerates the sampled training inputs, and rebuilds every certificate of the three studies without fitting a model. MNIST itself is not redistributed.
- `code/verify_results.py` recomputes every experimental table from the per-fit logs without importing study code; `code/theory_numbers.py` computes every constant, union cost and holdout comparison at 50 digits; `code/rowwise_check.py` checks bitwise, over 6,400 row replacements, that a record's vote depends only on that record.
- Preregistrations of all three studies, with their digests, are in the package. The digests document the order of registration but carry no external timestamp.

**The release replay.** At release the README commands were run once from a fresh copy of the approved package, on one thread. (The DOI line was added to the paper and README afterwards; code, data, logs and results are unchanged.) The light check reproduced its stored output, with MNIST downloaded and digest-checked; the three exact checks reproduced their stored outputs byte for byte; the figures rebuilt identical to the shipped ones; and the paper rebuilt with text identical to the approved PDF. The six top-level scripts named in the README refused to run with Python assertions disabled (`python -O`), and `quick.sh` refused to start with `PYTHONOPTIMIZE` set. The helper scripts that `quick.sh` runs inside each study folder (`prepare.py`, `checker.py` and `bound.py`) carry assertions but no guard of their own: they rely on `quick.sh` to refuse optimised Python. Four deliberately altered copies were rejected: a changed allowance in the certificate code, an altered MNIST digest, an altered record digest, and a changed error count in the per-fit log. GitHub CI on Linux reruns the same checks. The full retraining of all 768 networks (about 3 GB of disk) was run before packaging and matched every sealed digest; it was not rerun for this release.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five independent readings from different perspectives (editorial, methodology, learning theory, practice and an adversarial reading), three adversarial line-by-line audits of the proofs (Theorem 1 with Propositions 2 and 4; Theorem 3; the randomised-vote and pairwise arguments), a recomputation of every table from the per-fit logs, exact or 50-digit checks of every constant, and a reading of the training code against the information restriction, backed by the row-wise test. No audit found an error in the proofs of Theorems 1 and 3 or Proposition 4, and every recomputed constant and table agreed with the paper. The objections led to the related work on posterior total variation, one-message-per-sample learning and progressive validation being cited, the holdout comparison and the matched study's weaknesses being stated, the pairwise analysis being moved out of the error budget as exploratory, the registered 42.16% disjoint-split bound being reported in the abstract, and a practical recipe being added. `REVIEW.md` in the package lists the objections and responses. No independent specialist has checked the proofs, they are not formalised in a proof assistant, and none of this is peer review.

**Limitations.**

- The theorems cover only training procedures that respect the one-answer-per-record restriction; standard training on all records is outside them.
- An ordinary holdout of the same size gives a radius about 1.8 times narrower, and gave tighter certificates in the matched study.
- One dataset, small dense networks and 768 updates. The experiment does not stress the adaptivity term: guidance error behaved like holdout error (mean gap .11 points for votes, .12 for the holdout).
- The direct-vote design was registered after the randomised-vote study's failure, and the failed design type was not retested. The tighter F allowance (.043) and the pairwise declarations were derived after the results.
- No stronger split-holdout control and no equal-compute comparison were run.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Practitioners with scarce labelled data | A way to let some records both steer training and certify the final model's error, with a short recipe and a table of what keeps and what breaks the guarantee | Only valid if each record is touched once through one fixed question; when data are plentiful a plain holdout is tighter |
| Teams validating models in regulated settings | A distribution-free error bound that comes with an auditable restriction on code (the package includes a row-wise test) | Unrefereed; the restriction must be checked in the actual training code; one benchmark |
| Learning theorists | A high-probability bound for one-answer-per-record training with no minimum cell probability, a finite-population version and matching lower examples | The expectation part follows from known posterior total-variation arguments; the √2 factor is open |
| Researchers on adaptive data analysis and holdout reuse | A setting in which each record is consumed once, in order, and the quantity bounded is the final predictor's own error on those records | Different from subsampling queries, where records may be revisited |

## Why the problem matters

Error guarantees for trained models usually cost data: whatever certifies the model cannot also train it. In small-data machine learning, and wherever a stated error bound must accompany a deployed model, that cost is real. Knowing exactly how much a narrow, auditable use of the certifying records costs (here about 0.32 percentage points for 24,576 yes-or-no votes) lets a practitioner decide whether letting those records steer training is worth it, and the matched study gives one honest measurement of that trade.

## How to inspect or reproduce the recorded checks

From the unpacked archive, in the package root, with Python 3.12 and the pinned packages in `requirements.txt` (for example through [uv](https://docs.astral.sh/uv/)):

```sh
uv venv --python 3.12 .venv && VIRTUAL_ENV=.venv uv pip install -r requirements.txt
export PATH="$PWD/.venv/bin:$PATH" OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 MKL_NUM_THREADS=1
sha256sum -c SHA256SUMS
bash code/quick.sh                       # downloads MNIST (11 MB) and checks its digests
python -I code/verify_results.py > /tmp/verify_results.txt   # compare with results/verify_results.txt
python -I code/theory_numbers.py > /tmp/theory_numbers.txt   # compare with results/theory_numbers.txt
python -I code/rowwise_check.py  > /tmp/rowwise_check.txt    # compare with results/rowwise_check.txt
```

Run the checks exactly as shown and never with `python -O`: the checks are assertions. The helper scripts inside each study folder have no guard of their own and should be run only through `quick.sh` (or the full-replay scripts), which refuse to start when `PYTHONOPTIMIZE` is set.

The output of `quick.sh` should equal `results/quick_check.txt` apart from its final timing line. In the release replay on one thread these took about 8, 4, 37 and 1 seconds, with peak memory under 180 MB. `pdflatex manuscript.tex` (three times, in the package root) rebuilds the paper. The optional full retraining (`code/replay.sh`, `code/replay_matched.sh`) needs about 3 GB of disk.

## The most valuable next projects

- Specialist refereeing of the proofs of Theorems 1 and 3.
- Decide whether the factor √2 in the confidence term is necessary.
- A matched study with a stronger split-holdout control and equal compute, and studies beyond MNIST.
- A question that leaks more (larger K, or answers closer to the loss) to put the adaptivity term under pressure.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `figures/` | The paper (20 pages) and its LaTeX source |
| `PREREG.md`, `code/`, `logs/`, `data/records_packed.npz` | Study 1 (randomised votes, 320 fits) and the shared scripts |
| `direct/`, `matched/` | Study 2 (direct votes, 256 fits) and Study 3 (matched holdout comparison, 192 fits), each with its preregistration, code, logs and packed records |
| `data/mnist/` | MNIST digests and attribution only (CC BY-SA 3.0); the data are downloaded |
| `results/` | Stored outputs of the light check and the three exact checks |
| `OMITTED.sha256` | Digests of the per-fit record files and of omitted, regenerable test predictions |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Overview and commands, a guide for automated readers, and the objections raised in internal review with responses |
| `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt` | Prior-art and limitation records, the release replay and the environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-CODE`, `SHA256SUMS` | Citation metadata, licences (text CC0-1.0, code MIT) and checksums |
| `.github/workflows/verify.yml` | The CI checks |
