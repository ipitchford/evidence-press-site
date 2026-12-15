## Summary

**The question.** Does one more observation ever hurt a well-tuned model? Most people would say no. But a model with a poor setting can predict worse after seeing more data, and it is natural to ask whether careful tuning always removes the problem.

**Two terms.** *Ridge regression* fits a straight-line rule from several measured features while discouraging large coefficients. The *penalty* is the number that sets how strongly it discourages them, and tuning the model means choosing that number.

**Who meets this problem.** Anyone who fits a linear model to a modest number of cases, in medicine, economics, engineering or machine learning. If error rises as data arrive, they need to know whether to blame the data or the penalty.

**What was known.** Nakkiran, Venkat, Kakade and Ma conjectured that with the best penalty at every sample size, extra data never hurts when the features follow a bell-shaped (Gaussian) distribution. They proved it when all features vary equally. For the general case they proposed two matrix inequalities that would imply it.

**What this release shows.** The answer has two halves, and both matter.

> **The proposed route does not work.** Both matrix inequalities fail at every sample size, for suitable features.

> **The conclusion still holds there.** In that same family of cases, one more observation strictly lowers the best achievable error.

**The general conjecture stays open.** This work neither proves nor refutes it.

| Number of observations | 1 | 4 | 6 | 7 | 8 | 14 |
|---|---|---|---|---|---|---|
| Small fixed penalty | 1.24 | 3.39 | 7.18 | 3.10 | 1.23 | 0.0428 |
| Best penalty at each size | 1 | 1 | 1 | 1 | 0.225 | 0.000719 |

Expected error in a simulated example with seven features, six ordinary and one that varies very little; the target depends only on that last one (Figure 1a of the paper). Predicting zero every time gives 1. This illustrates the question and is not part of a proof.

The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

The features are $x\sim N(0,\Sigma)$ in $\mathbb R^d$, the noise is independent Gaussian, and $R_n(\lambda)$ is the expected risk of ridge regression on $n$ observations with penalty $\lambda\ge0$ on the summed loss. All statements are exact for finite $n$.

- **Theorem 3 and Corollary 4.** For every $n\ge1$ and $d\ge n+2$ there is a nonempty open set of covariances on which both inequalities of Conjecture 2 of Nakkiran et al. fail at some penalty.
- **Theorem 2.** On that set, for every nonzero signal and every $\sigma^2\ge0$, each minimiser $\lambda_*$ of $R_n$ satisfies $R_{n+1}(\lambda_*)<R_n(\lambda_*)$. So the minimum risk strictly falls. The covariances have $n+1$ nearly equal strong variances and $d-n-1$ sufficiently small ones; no explicit size is given.
- **Theorem 6.** For every nonzero covariance, the minimum risk strictly falls from $n$ to $n+1$ when the signal-to-noise ratio is positive and below an explicit bound. The bound is very small: about $3.3\times10^{-6}$ for $n=1$, $d=3$.
- **Proposition 7.** An exact finite test for improvement on all signals compatible with a given penalty.
- **Proposition 9.** A seven-feature example in which the first inequality fails by at least $1/3$, in exact rational arithmetic.

Conjecture 1, the general monotonicity statement, remains open.

## Technical account

**Why the inequalities fail.** A feature with tiny variance behaves like extra noise. When the number of observations reaches the number of ordinary ("strong") features, the fit becomes unstable and passes much of that noise on. A target that lives in the tiny feature is then predicted worse after the extra observation.

**Why the conclusion survives.** Nobody with such a target would choose so small a penalty. If a penalty is optimal, the noise variance is determined by the signal, and it cannot be negative. The signals that violate the inequalities would need negative noise. For a small penalty to be the best one, almost all of the signal must lie in the strong features, and there the extra observation brings a gain that does not vanish.

**What replaces the inequalities.** They ask for improvement for every signal. The conjecture needs it only for signals that make the penalty optimal. Proposition 7 turns that weaker demand into a finite test, and Theorem 2 shows that the test is passed throughout the family.

**How small is small?** For one observation and three features with variances 1, 1 and $\varepsilon$, numerical integration finds that both inequalities already fail at $\varepsilon=0.1$ for small penalties. At $\varepsilon=0.2$ no failure appears on the grid of penalties tried. The gain for compatible signals was positive at every penalty computed. These are floating-point values, not certified bounds.

## Evidence, assurance and limitations

- **Proofs.** Complete proofs are in the paper. They were re-derived in two adversarial AI-assisted readings, each covering a different part of the paper, and the repairs these prompted were re-read by the preparer. This is internal checking, not peer review. Nothing is formalised in a proof assistant.
- **Programs.** The proofs do not depend on the programs. One repeats the arithmetic of Proposition 9 exactly; the others are floating-point checks.
- **Release replay.** The frozen package was replayed once from a fresh extraction. All saved results and both figures were reproduced byte for byte, and three deliberately altered copies were rejected. A Linux run on GitHub repeats the programs and compares the numbers.
- **One step only.** Theorem 2 covers the step at which the sample size reaches the number of strong features, not a whole learning curve.
- **Size not given.** It needs nearly equal strong variances and "sufficiently small" weak ones, with no explicit threshold.
- **Not covered.** Penalties chosen by cross-validation, negative penalties, a single data set, non-Gaussian features and neural networks.

## Relationship to earlier work

The conjectures and the old-penalty argument come from Nakkiran, Venkat, Kakade and Ma. Several later papers state that they settle the monotonicity question, each in a precise sense that differs from the exact finite-sample one. Patil and Du, and Patil, Du and Tibshirani, treat limiting risk as the sample size and number of features grow together. Wei treats a deterministic approximation to the risk. Simon, Karkada, Ghosh and Belkin treat a random-feature risk estimate under a universality assumption.

Bochkov and Noskov study the same risk for non-Gaussian features. They prove that for every $d\ge2$ there is a model whose optimally tuned risk has at least $d-1$ separated local maxima in the sample size. Their features take finitely many values and their noise is not independent of the features. Because such features are not Gaussian, the result does not decide the Gaussian conjecture. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| People who fit penalised linear models | Treat a rise in error with more data as a sign to retune the penalty, and compare with predicting zero | The theorems concern the ideal penalty, not one chosen from data |
| Statisticians and learning theorists | A proof of the conjecture along the proposed lines must use the optimality of the penalty before passing to a matrix inequality | The general conjecture is open |
| Teachers | A small example where more data hurts a badly tuned model and not a well-tuned one | The learning curves are simulated |

## Why the problem matters

"More data is better" guides how studies are designed and how models are maintained. It is not true of every procedure, and the exceptions are easy to misread as bad data. Knowing when good tuning restores the rule tells people where to look when a model gets worse. The result also shows how a reasonable sufficient condition can fail while the statement it was meant to support still holds.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With Python 3.12, from the package folder:

```sh
pip install -r requirements.txt
python code/rational_certificate.py
python code/check_identities.py
python code/risk_curves.py
python code/quad_one_to_two.py
python code/make_figures.py
python code/compare_replay.py
```

This takes between two and seven minutes on one core. The last command should report 0 differences. Do not use Python's optimised mode. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Decide whether the finite test of Proposition 7 holds for every covariance. That would prove the conjecture up to the case of zero penalty.
- If the test fails somewhere, find out whether the failure survives when the penalty is the true minimiser and not only a stationary point.
- Make the thresholds explicit, for example by interval arithmetic for one observation and three features.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (18 pages) with complete proofs.
- `code/`, `results/` and `figures/`: the programs, their saved outputs and the two figures.
- `REVIEW.md`: objections raised in internal checking and the responses; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licences (text, figures and data CC0-1.0, code MIT).
