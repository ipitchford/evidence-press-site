## Summary

Ridge regression is a standard way to fit a straight-line model with many inputs, or *features*. It discourages large coefficients, and a number called the *penalty* sets how strongly. With a badly chosen penalty, collecting more data can make the predictions worse. Does choosing the best penalty always prevent that?

In 2021 Nakkiran, Venkat, Kakade and Ma conjectured that it does, when the features follow a Gaussian (bell-curve) distribution. In December 2026 Dusini and Patil proved it for all large samples. But how large depended on the model: the weaker the signal, the more data their theorem needed, without limit. They pointed out that their result does not give one list of sample sizes that works for every model.

This paper gives one. **With $d$ features and at least $20{,}000\,d$ observations, one more observation always lowers the best achievable average error**, whatever the relations between the features, the strength of the signal and the amount of noise (as long as there is some of each). Retuning is not even needed: if the penalty is measured per observation and kept fixed, at any positive value, the average error already falls.

The main limits:

- **Smaller samples stay open.** For two or more features and fewer than $20{,}000\,d$ observations, the conjecture is still unproved. That includes the range where more data is known to hurt badly tuned models.
- **The number 20,000 is crude.** For models with a strong signal, the earlier threshold is smaller, up to a hundred times.
- **It settles a question, not a practical problem.** With that much data, one more observation changes the error only slightly.

## Summary for specialists

Observe $n$ pairs with $x_i\sim N(0,\Sigma)$ in $\mathbb R^d$ and $y_i=x_i^{\mathsf T}\beta+\xi_i$, with noise variance $\sigma^2$. Let $R_n(\mu)$ be the expected excess prediction risk of the minimiser of $\frac1n\sum_i(y_i-x_i^{\mathsf T}b)^2+\mu\lVert b\rVert^2$, and $R_n^\star=\inf_\mu R_n(\mu)$.

- **Theorem 1.** If $n\ge20{,}000\,d$, then $R_{n+1}(\mu)<R_n(\mu)$ for every positive definite $\Sigma$, every $(\beta,\sigma^2)\neq(0,0)$ and every $\mu\in(0,\infty)$.
- **Corollary 2.** For the same $n$, $R_{n+1}^\star\le R_n^\star$, strictly if $\beta\ne0$ and $\sigma^2>0$. For singular $\Sigma$, replace $d$ by the rank.
- **Corollary 3.** Both hold for any fixed positive definite quadratic penalty $b^{\mathsf T}Gb$.
- **Proposition 4.** For a fixed penalty no threshold below $d$ works: with $\Sigma=I$, $\beta=0$ and small $\mu$, the risk rises from $n=d-1$ to $n=d$ for every $d\ge2$.

Dusini and Patil's threshold is $\max\{200d\max(1,\lambda_{\rm rel}),\,4d+5+(72r_{\rm eff}+12)\lambda_{\rm rel}^2\}$, where $\lambda_{\rm rel}$ is the large-sample best penalty in units of the smallest feature variance. It is smaller than $20{,}000\,d$ when $\lambda_{\rm rel}\le15$. The new bound is smaller when $\lambda_{\rm rel}$ is large. That *some* threshold depending only on $d$ exists follows from a compactness argument; the contribution is the linear dependence on $d$ and the explicit constant.

## Technical account

**Fix the penalty per observation.** In coordinates where the features are standardised, the model enters only through the shrinkage factors $a_j=c_j/(c_j+\mu)\in(0,1)$, where $c_j$ are the feature variances. This is what makes one threshold for all models possible: the factors lie in a bounded set.

**Leave one observation out.** Take $n+1$ observations and remove one. Averaged over which one is removed, the sample covariance matrix does not change. So the first-order effect of the removal is exactly zero, and the sign is decided at second order. If the sample covariance were exact, the squared bias in direction $j$ would fall by about
$$\frac{(1-a_j)^2}{n^2}\bigl(s_2+2a_js_1+3a_j^2\bigr),$$
where $s_k$ is the sum of the $k$-th powers of the factors $a_i$. Every term is positive. The part of the risk due to noise falls by a relative amount of order $1/n$.

**Control the errors uniformly.** The gain shrinks with $s_2$ when all features are weak, so every error term must be bounded with the same factor $s_2$, and with a constant times $d/n$. The matrices involved do not commute, and one of the second-order terms can be negative. The paper bounds it by a quantity whose average is at most $2s_2/n$. Rare designs, for which the sample covariance is far from its mean, are handled with a Gaussian singular-value bound. Adding up the constants gives $20{,}000$.

**What is classical and what is new.** The averaging fact, the Gaussian moment formulas and the singular-value bound are standard. Dusini and Patil also use a second-order expansion, with the total penalty fixed. Fixing the penalty per observation and controlling the errors with the factor $s_2$ are what remove the dependence on the model.

## Evidence, assurance and limitations

The theorem rests on the written proof. One program recomputes every numerical constant printed in the proof and fails if a printed value is not a valid bound. A second tests the identities and inequalities on 20,000 random cases. A third applies such tests to six deliberately wrong versions and requires each to be rejected. Simulations at twelve pairs of $d$ and $n$, from $n=d+2$ to $8d$, show no violation of Theorem 1, but they are weak evidence when the feature variances differ greatly.

Assurance is internal and AI-assisted. Two separate AI readings of a draft, one of the proof and one of earlier work, led to corrections: one misstated intermediate inequality, two constants rounded the wrong way, and missing credit to Dusini and Patil. A further fresh AI check of the frozen package went through the proof step by step and tested the claims with its own programs. None of this is peer review or independent confirmation, and nothing has been formally verified.

Limits, as stated in the paper:

- Conjecture 1 remains open for $d\ge2$ and $n<20{,}000\,d$.
- The penalty is the best one for the true model, not one chosen by cross-validation, and the risk is averaged over training sets.
- Gaussian features are used throughout. For other data the conjecture can fail.

## Relationship to earlier work

The conjecture is Conjecture 1 of Nakkiran, Venkat, Kakade and Ma (2021), who proved it for independent features of equal variance. For one feature, Dusini and Patil (2026) proved it at every sample size; for more, they proved it beyond a threshold that depends on the model. Patil and Du (2023) treat the limit in which the numbers of observations and features grow together, and Wei (2024) a deterministic approximation to the risk.

The Evidence Press release [When does one more observation help a well-tuned ridge regression?](https://evidencepress.org/releases/ridge-one-more-observation/) (15 December 2026) showed that two matrix inequalities proposed as a route to the conjecture fail, and proved the conclusion for very weak signals and for a special family of covariances. It left open any statement for all models at once.

The paper's example of failure without Gaussian features, from Nakkiran et al., also has noise that depends on the features. Bochkov and Noskov announce, in a 2026 workshop abstract that the paper does not cite, failures with independent noise.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Learning theorists working on double descent | Reduces the conjecture, for each number of features, to the same finite list of sample sizes for every model | The open range contains all the hard cases |
| Statisticians studying risk at finite sample size | A way to get signs, not only rates, uniformly over covariance and signal | The constant is far from sharp |
| Authors of the conjecture and of later partial results | Removes the dependence on signal strength and conditioning | For strong signals the earlier threshold is better |
| Practitioners | Reassurance that keeping the penalty per observation fixed is safe for very large samples | The gain there is tiny, and penalties chosen from data are not covered |

## Why the problem matters

It is natural to assume that more data cannot hurt. In modern statistics that is false for many standard methods, including ridge regression with a poor penalty. The conjecture says that good tuning restores the natural expectation in the cleanest setting there is. Knowing that it holds beyond one multiple of the dimension, for every model, shows that any failure must come from the small-sample range and not from unusual signals or covariances at large samples.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25866335](https://doi.org/10.5281/zenodo.25866335)) or the GitHub release, download these files into one folder:

- `ridge-uniform-sample-threshold-1.0.0.zip`: the paper with its source, the programs with their recorded output, and the records
- `ridge-uniform-sample-threshold-1.0.0.pdf`: the paper alone
- `SHA256SUMS`: the digests of the two files above

Then, with Python 3.14 and numpy 2.6.0:

```sh
shasum -a 256 -c SHA256SUMS
unzip -q ridge-uniform-sample-threshold-1.0.0.zip
cd ridge-uniform-sample-threshold-1.0.0
shasum -a 256 -c MANIFEST.sha256
cd code
python3 -I -O run_all.py
```

Both digest checks must report `OK` for every file. The run takes about half a minute and ends with `ALL PASSED`. Adding `--full` also repeats the simulations of Table 1. The automatic check on GitHub repeats the digests and the standard run on Linux at every push.

## The most valuable next projects

- Prove that, with the penalty per observation fixed, the risk falls from about $n=d+2$ on, as the simulations suggest, or find a model where it does not.
- Settle the conjecture for two features at every sample size. The remaining list is now finite and the same for all models.
- For samples no larger than the number of features, find an argument that uses the choice of penalty. Proposition 4 shows that a fixed penalty is not enough there.
- Extend the uniform threshold to penalties chosen by cross-validation, or to features that are not Gaussian but have independent noise.

## What is in the evidence package

One ZIP file, `ridge-uniform-sample-threshold-1.0.0.zip`, contains:

- `paper/`: the 8-page paper, its LaTeX source and its figure.
- `code/`: the constants check, the step-by-step tests, the negative controls, the simulations and `run_all.py`; `results/`: their recorded output.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, the claims and what is not claimed, how the files were made, the comparison with earlier work, the environment and the run, and a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/replay.yml`, `MANIFEST.sha256`, `LICENSE`, `requirements.txt`: release records, the research CI and the licence. Everything, the programs included, is CC0-1.0.
