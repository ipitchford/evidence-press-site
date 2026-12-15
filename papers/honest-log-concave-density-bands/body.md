## Summary

**The problem.** Suppose you have 2,000 failure times for a component and want to know what their distribution looks like. A fitted curve is a single guess. A *confidence band* is a pair of curves, a lower one and an upper one, that should contain the whole unknown density with a stated probability, say 95%. Most bands keep that promise only approximately, for large samples and for typical shapes. A band is called *honest* when the promise holds exactly, for every sample size and every density the model allows.

**Who meets it.** Many models assume a *log-concave* density: one whose logarithm is a concave curve, so that it has a single hump and tails at least as thin as an exponential's. The normal, logistic, Laplace, gamma and Weibull laws with shape at least one are all log-concave. In reliability, a log-concave lifetime density goes with a rising failure rate (wear-out); in economics, log-concavity of valuations or abilities is the usual condition under which auction, screening and search models behave well. With an honest band one can, for example, test a constant-failure-rate model at the sample size actually observed: if no exponential density fits between the two curves, that model is rejected.

**The open question.** Walther, Ali, Shen and Boyd ([2022](https://doi.org/10.1080/10618600.2022.2076688)) built honest bands for log-concave densities from the probability mass of blocks of consecutive data points. They showed the bands are very narrow where the log density is a straight line, and conjectured that they are as narrow as any honest band can be where it is smooth and curved.

**What this release shows.** For the curves their constraints define exactly (the highest and lowest log-concave curves compatible with all the block-mass statements), the conjecture holds: on a fixed stretch inside the range of the data, the largest error shrinks at the best possible rate, and no honest band can do better at some fixed smooth density. The proof rests on a simple comparison of three blocks of data, which also gives a band that can be computed directly, without the difficult optimisation of the original method, and works in several dimensions. The paper also finds the exact leading constants for how far the best bands must sit below and above the truth, and what the published calibration costs at sharp corners and straight stretches.

**A practical by-product.** If the two curves cross, the data are evidence against log-concavity: under log-concavity this happens with probability at most 5% for a 95% band, so a crossing is a test of the shape assumption that comes for free. In a worked example with 2,000 simulated Weibull lifetimes the band does not cross, the fitted Weibull density lies inside it, and no exponential density does, so the constant-failure-rate model is rejected at the 5% level.

**What is not claimed.** The paper does not analyse the numerical routine that Walther and co-authors use to approximate their curves; its main theorem is about the exact curves. Some of the bands in the paper are existence constructions that are not implemented. The direct band is simpler but wider: about 1.6 to 1.9 times the width reported for the optimised band for normal and exponential data at 1,000 observations, and about 30 times for uniform data. Tails, censored or rounded data and dependent observations are not covered.

## Summary for specialists

Data $X_1,\dots,X_n$ i.i.d. from a log-concave density $f$ on $\mathbb R^d$, $\varphi=\log f$, level $1-\alpha$, $r_{\beta,d}=(\log n/n)^{\beta/(2\beta+d)}$.

- **Lemma 1 and Theorem 2 (the conjecture).** For the exact global extremes $L,U$ of the constraints (5)–(9) of Walther et al. and their secant extrapolation, completed by a stated rule on samples where the constraint set is empty, the band is honest at level $1-\alpha$ for every $n$, and if $\varphi$ is Hölder with exponent $1<\beta\le2$ near a compact interval $K$ inside the support, then $\sup_K(\log U-\log L)=O_P(r_{\beta,1})$. Remark 3: every feasible polygon, including any numerical output, is within the same order of the truth (width, not coverage).
- **Theorem 9.** Matching lower bound: no honest band attains a smaller order at some fixed smooth truth.
- **Section 4.4, Lemma 4 and Theorem 5.** A band from three-interval bounds computed directly in one dimension, and a simplex-of-boxes band in any fixed dimension; one honest band attains $r_{\beta,d}$ on smooth parts, $n^{-1/2}$ on affine patches and anisotropic rates in unknown directions (the adaptive version is an existence construction).
- **Theorem 7.** Width $n^{-1/(d+2)}$ without a logarithm at the Lipschitz endpoint $\beta=1$, via a counting lemma for sharply bent points (Lemma 6); existence.
- **Theorem 10 and Corollary 11.** For fixed $f$ with $C^2$ log density and positive definite curvature, the exact leading constants $D_-$ and $D_+$ of $\sup(\varphi-\log L)$ and $\sup(\log U-\varphi)$, depending on $f$ only through $\sqrt{\det H}/f$; for the standard normal in one dimension $D_-=(9\pi/64)^{1/5}\approx0.849$ and $D_+=(9\pi/8)^{1/5}\approx1.287$. Corollary 11 is the white-noise version.
- **Theorem 12.** At a fixed point the published scan weights pay the worst-case sharp constant, a cube-root rate at a kink and a $\sqrt{\log\log n}$ factor on affine stretches.

## Technical account

**Three blocks.** Blocks of $q$ consecutive order statistics have probability mass $q/n$ up to a relative error of about $\sqrt{\log n/q}$, simultaneously for all blocks. Take two outer blocks whose masses are known from below. They fix a straight line $T$ on the log scale, and concavity forces $\log f\ge T$ everywhere between them. The mass of a middle block, known from above, then caps $\log f$ over that block at $T$ plus a small amount (Lemma 1). A smooth log density bends away from its tangent by about $h^\beta$ over a distance $h$; balancing that against the mass error gives the rate $r_{\beta,1}$. The published constraints already contain these three-block comparisons, which is why their exact extremes attain the rate. Taking the best three-block bounds directly gives the computable band of Section 4.4, and boxes in place of intervals give the multivariate band.

**Lower bound and constants.** At a fixed smooth density one can hide about $h^{-1}$ small dents of height $h^\beta$ and width $h$; an honest band must leave room for all of them, which gives Theorem 9. In the twice-differentiable case the error splits into a curvature bias and a multiple-testing term; choosing the shape of the local averaging window separately for the lower and the upper side gives the constants of Theorem 10, matched by a lower bound built from caps and cones.

![Two panels. Panel a: lifetime in hours from 0 to 2,600 across, density per 1,000 hours up the side. A shaded band contains the true Weibull density (solid) and the fitted Weibull density (dashed), which almost coincide and peak near 700 hours. The band's upper edge is jagged and much higher than the truth near both ends of the data; below about 84 hours and beyond about 2,215 hours a grey region marks where one limit is infinite. Tick marks along the bottom show the data. Panel b: the log of the ratio of upper to lower limit against position as a quantile of the true law; it is about 1 in the middle and rises steeply near both ends.](/assets/figures/honest-log-concave-density-bands-band.png "Figure 3 of the paper. (a) The direct 95% band (shaded) for 2,000 simulated Weibull lifetimes, with the true density (solid), the fitted Weibull density (dashed) and the data (ticks). In the grey regions one limit is infinite. (b) The log-width log(U/L) of the same band against position, as a quantile of the true law.")

**The worked example (Section 10).** 2,000 complete, unrounded lifetimes simulated from a Weibull law with shape 2 and scale 1,000 hours; $\alpha=0.05$, the weights and the evaluation points fixed in advance.

| Step | Result |
|---|---|
| Crossing anywhere | none; a bimodal normal mixture of the same size does cross |
| Where both limits are finite | 83.9 to 2,215 hours, about the 0.7th to 99.3rd percentile |
| Upper/lower ratio at the 10th, 50th and 90th percentiles | 4.41, 2.39 and 4.30 |
| Fitted Weibull density inside the band | yes |
| Exponential densities (mean 10 to 100,000 hours) inside the band | none, so the constant-hazard model is rejected at level 0.05 |

**What honesty costs.** At $n=1000$ the median widths of the direct band at the sample median were 0.503 (normal), 0.541 (exponential) and 0.951 (uniform), against true heights 0.399, 0.5 and 1. Walther et al. report average widths at the same point of 0.31, 0.29 and 0.03 for their optimised band (the summaries differ: median here, average there). Skipping the nonconvex optimisation therefore costs a factor of about 1.6 to 1.9 for the normal and exponential laws and about 30 for the uniform law, whose long flat stretch the global constraints exploit and local comparisons do not. Where long flat stretches are plausible, the optimised band is far more informative at moderate sample sizes.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the 25-page paper, which also has a status table for each claim, a one-page heuristic, a practitioner checklist and a plain-English summary. The package has reference implementations of the direct one-dimensional band (`spacing.py`) and of the fixed-dictionary multivariate band (`simplex.py`), and eight check scripts:

- `check_spacing.py`, `scan_audit.py`: 384 one-dimensional samples from three laws at $n=10^3,10^4,10^5$. In 363 of the 384 every mass constraint held; the band excluded the truth in 13, all among the other 21, giving coverage 371/384. No band crossed.
- `check_simplex.py`: identities for the box construction and a two-dimensional normal simulation; no band excluded the truth, with median widths at the origin of 0.746, 0.241, 0.103 and 0.0464 for $n=10^4$ to $10^7$, against a true height of 0.159.
- `exact_constants.py`, `check_constants.py`: the constants of Theorem 10 checked symbolically for general dimension and in rational arithmetic up to dimension 128, and the white-noise values 1.19788 and 0.68278 of Corollary 11.
- `check_transfer.py`, `sharp_demo.py`: paired simulations for Theorem 12, and one finite run of the maximum-bias band.
- `worked_example.py`: the worked example above.

These runs use double precision without directed rounding. They test the implementation and illustrate widths; coverage is a theorem in exact arithmetic, and the runs are not proof certificates.

At release the frozen package was replayed once from a fresh copy on one thread. `reproduce.py` reran every script and compared the outputs with the shipped records, line by line, allowing a relative difference of $10^{-6}$ in numeric values and ignoring timing columns; all matched. Every script refused to run with Python assertions disabled, and the text of the paper rebuilt from its source matched the shipped PDF after three `pdflatex` passes. Deliberately altered copies were rejected: a Theorem 10 constant changed from $9/64$ to $9/63$, the published comparison value of Corollary 11 changed in its fifth decimal, and one worked-example record changed by about 2%. The figure was not regenerated in the release replay (`make_figures.py` was not rerun), so it is not claimed to reproduce byte for byte. GitHub CI on Linux reruns the comparison.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five independent readings (editorial, proof and code audit, literature fidelity, applied use, and a deliberate attempt to break the main claims), three independent adversarial audits of the headline proofs, a clean rerun of all code and an independent symbolic check of the constants. No reader or audit reported a mathematical error. The points raised led to the main theorem being stated for the exact extremes only, an expanded proof of Theorem 7, a corrected probability at the Lipschitz endpoint in Theorem 9, a misprinted condition in Theorem 12 written out, fuller credit to earlier work, and rounded records compared at a stated tolerance. `REVIEW.md` records them. No proof has been formalised in a proof assistant. None of this is peer review.

**Limitations.**

- Theorem 2 concerns the exact global extremes of the published constraints; no practical solver is shown to find them.
- The direct band is much wider than the optimised band on long log-affine stretches (about 30 times for the uniform law at $n=1000$). Its rate is optimal; its finite-sample width is not.
- The adaptive, Lipschitz and sharp-constant bands are existence constructions; they are not implemented and their finite-sample widths are unknown.
- The sharp constants hold for one fixed density; they are not uniform over a class, and the exact constant for the total width $U-L$ is open.
- Tails, support boundaries, censoring, truncation, rounding, dependence and estimated observations are not covered.

## Relationship to earlier work

The bands and the conjecture are due to Walther, Ali, Shen and Boyd (2022), whose scan weights come from Walther and Perry (2022). The rate $(\log n/n)^{\beta/(2\beta+1)}$ is the known uniform rate of the log-concave maximum likelihood estimator (Dümbgen and Rufibach 2009); the contribution here is honesty at that rate. For regression in Gaussian white noise, Dümbgen (2003, Theorems 4.2–4.3) already gave, in one dimension, the lower bound for one-sided maximal errors and a pointwise-sharp upper bound. Datta, Mukherjee and Sen (Theorem 8(c) of their preprint) gave multivariate convex bands with adaptive rates and sharp pointwise constants; the radial profiles used here are theirs. What is added is the maxima on both sides, the dependence on the determinant, any orientation, and the density model. Finite-sample envelopes for shape-restricted densities go back to Hengartner and Stark (1995), multiscale density inference to Dümbgen and Walther (2008), and universal inference gives another route to finite-sample tests of log-concavity (Wasserman, Ramdas and Balakrishnan 2020; Dunn, Gangrade, Wasserman and Ramdas 2025).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Statisticians working on shape-constrained inference | A proof of the smooth-case conjecture for the exact published band, a direct construction and sharp one-sided constants | Unrefereed; solver not analysed |
| Reliability engineers and applied economists | Honest bands for lifetime or valuation densities, and a free test of log-concavity from band crossings | Independent, continuous, uncensored data only; the direct band is wide on flat stretches |
| Developers of statistical software | Short reference implementations to compare with or port | Double precision, no directed rounding |
| Interested non-specialists | What "valid at every sample size" means, and what it costs in width | Not peer reviewed |

## Why the problem matters

Most uncertainty statements in nonparametric statistics are justified only in a large-sample limit, and their real coverage at a given sample size is unknown. Honest bands remove that gap for a whole class of shapes, which matters when a decision, such as rejecting a wear-out or constant-hazard model, must stand at the sample size actually observed. The open question was whether that guarantee forces wider bands than necessary where the density is smooth. The answer is that, for the exact curves, it does not.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed:

```sh
shasum -a 256 -c SHA256SUMS   # Linux: sha256sum -c
cd code
uv run --no-project --python 3.12 \
  --with numpy==2.3.5 --with scipy==1.17.0 \
  --with sympy==1.14.0 \
  python3 -I -B reproduce.py
```

This reruns all eight scripts in a temporary folder and compares their rounded outputs with the records line by line. Numeric values may differ by a relative $10^{-6}$ (absolute $10^{-9}$), widths in `spacings.csv` by $10^{-11}$; other columns must match exactly and timing columns are ignored. It took about 20 to 30 seconds on one core. Do not use `python -O`: the checks are assertions, and every script refuses to run with them disabled. `pdflatex manuscript.tex`, run three times, rebuilds the paper; the README says twice, but in the release replay the contents-page numbers settled only after a third pass. The figure is redrawn by `make_figures.py` (needs Matplotlib 3.10.0); this was not rerun at release. To use the band on your own data, see the minimal example in `README.md`: call `has_crossing()` first, fix the level and weights before looking at the data, and report where the band is finite.

## The most valuable next projects

- Specialist refereeing of Theorems 2, 7 and 10.
- Analyse the convex–concave solver of Walther et al., or give a certified way to compute the global extremes.
- Find a directly computed band whose finite-sample width approaches the optimised band on long flat stretches.
- Determine the exact constant for the total width $U-L$.
- Extend honest bands to censored or truncated lifetime data.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (25 pages) and its LaTeX source |
| `code/spacing.py`, `code/simplex.py` | Reference implementations of the direct bands |
| `code/check_*.py`, `code/scan_audit.py`, `code/sharp_demo.py`, `code/exact_constants.py`, `code/worked_example.py`, `code/reproduce.py` | Checks, examples and the rerun driver, with their text records and `spacings.csv` |
| `figures/band-weibull.pdf` | Figure 3 (drawn by `code/make_figures.py`) |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Guide, machine-oriented index of claims, and the record of internal review |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-MIT` | Citation and archive metadata; CC0-1.0 for text, records and figures, MIT for the code |
