## Summary

**The situation.** A mouse looks at a screen while a microscope records about 10,000 cells in the part of its brain that handles vision. Thousands of pictures go by, and each one is shown twice. Nothing the brain does is exactly the same the second time. Some of the activity returns whenever the picture returns: that part is signal. The rest, usually the larger part, is noise. Which patterns of activity are real responses, and which only look like responses?

**Two terms.** A *signal dimension* is one independent pattern of activity across the cells that comes back when the same pictures come back. The *eigenspectrum* is the list of how much the response varies along each such pattern, from the strongest to the weakest. A list that falls slowly means that many patterns are in use, which is often read as a sign of a rich code.

**Who meets this problem.** Laboratories that record many cells and repeat each stimulus only a few times, and anyone who reads their results. The spectrum can be estimated after removing the noise on average. It is harder to say how far down the list the estimate can be trusted.

**What this release shows.**

> **At least this many.** The paper gives a method that certifies a minimum number of signal dimensions. Some pictures are used to choose promising patterns, and the others test them. In seven public recordings it certifies 42 to 65 dimensions each, at a nominal 95% level.

That level is exact only if the noise is Gaussian (bell-shaped), independent from one presentation to the next, and has the same covariance (the same spread and the same sharing between cells) for every picture. **The recordings depart from this assumption.** A more cautious count, which raises the bar by the amount that the recorded noise suggests, gives 29 to 63. That correction is empirical and has no proof.

> **A certified count is a floor.** It is not the dimension of the brain's code. Weaker patterns may be real and still go uncertified with two showings.

**A second question: what does the slope mean?** People often summarise the spectrum by how steeply it falls, and theory links that slope to the number of underlying variables. The paper tests this link in a mathematical *model*, not in the recordings. In a model whose state has 16 dimensions, the slope over the ranks people usually fit would be read as three to five dimensions. The link is true in the limit, but the limit is far beyond the ranks that can be recorded.

**What is not claimed.** Nothing is said about mice in general: there are seven recordings from six mice. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Responses of $N$ neurons to $m$ images in two repeats are $Y_1=F+E_1$ and $Y_2=F+E_2$. The target is the covariance $C$ of the reproducible part $F$ over the images shown, with eigenvalues $\lambda_1\ge\lambda_2\ge\cdots$. All noise columns are assumed independent and Gaussian with one common, arbitrary and unknown covariance.

- **Theorem 1.** Simultaneous lower bounds on all $\lambda_j$ with $j\le k$. A $k$-dimensional subspace is chosen on selection images, and critical values of two largest-root statistics are applied on the certification images.
- **Theorem 2.** Simultaneous upper bounds from the repeat average, sharpened by the lower bounds. The joint failure budget of the band is 0.05.
- **Theorem 3.** One error radius for every eigenvalue, kept for comparison. On the recordings it certifies at most two dimensions.
- **Theorem 4.** For rectified-power neurons with power $p$, Gaussian weights and fixed bias $c$ reading a uniform state on the sphere in $d$ dimensions, the population eigenvalues follow a limiting power law with exponent $(d+2p)/(d-1)$, for every $p\ge0$ and every $c$, with an explicit constant. This was conjectured by Schmutz et al.
- **Proposition 1.** For $d=16$, $p=1$, $c=0$, eigenvalues stay within 10% of the limiting law only from rank about $1.35\times10^{22}$.

## Technical account

**Why testing chosen directions helps.** An error bar that must hold in every direction is set by the noisiest direction among thousands, and at recording size it exceeds nearly every eigenvalue. To show that at least twenty patterns are real, it is enough to exhibit twenty good ones. The method picks 80 candidate directions on the first 30% of the images. On the remaining images, the average of the two repeats holds signal plus noise along those directions, and half their difference holds an independent copy of the same noise. In the ratio of the two, the unknown noise covariance cancels, so the critical values can be simulated once from random numbers.

**The recordings.** Stringer and co-authors released the data: 9,039 to 14,062 neurons per session and 2,366 to 2,800 images shown twice. The rule was fixed on one recording, MP034, before the other six were analysed.

| Recording | Certified | Cautious count |
|---|---|---|
| MP027, 2016-12-14 | 50 | 47 |
| MP030, 2017-05-29 | 42 | 35 |
| MP031, 2017-06-28 | 48 | 40 |
| MP032, 2017-08-07 | 42 | 29 |
| MP032, 2017-09-14 | 52 | 45 |
| MP033, 2017-08-20 | 65 | 63 |
| MP034, 2017-09-11 | 65 | 63 |

Certified: lower bound at a nominal 95% level for each recording, not jointly. Cautious count: critical values multiplied by 1.04 to 1.23, as estimated from each recording's own noise; no proof (Tables 3 and 4 of the paper).

**The shape stays open.** For the largest eigenvalue the upper bound is 4 to 10 times the lower bound. Over all certified ranks, power laws pass through the band for exponents from at most 0.05 up to between 1.15 and 1.70, depending on the recording. A spectrum close to one over rank is compatible with every recording, and so are the published single exponents and broken power laws for the same data when their amplitude is left free.

**The model and the slope.** In the solvable model with a rectified-linear neuron the limiting slope is $1+3/(d-1)$, which is 1.2 for $d=16$. Over ranks 11 to 500 the computed slopes are different.

| Bias, 16-dimensional model | Slope, ranks 11–500 | Dimension it would suggest |
|---|---|---|
| 0 | 2.49 | 3.0 |
| 0.5 | 2.07 | 3.8 |
| 1 | 1.83 | 4.6 |

The reason is geometric. In high dimension the eigenvalues come in long flat steps, and a recording sees only the first few. The authors of the model report that it does not describe responses to natural images well, so this is a test of an inference and not an account of the recordings.

## Evidence, assurance and limitations

- **Proofs.** Complete proofs are in the paper's appendices. They were checked internally with AI assistance, including adversarial reading. This is not peer review, and nothing is formalised in a proof assistant.
- **False alarms.** Pairing each image in the first repeat with a different one in the second should leave nothing to certify. Over 200 such mismatches, where about 5 alarms would match the nominal rate, six recordings gave 0 to 3 and one, MP033, gave 14. The count for MP033 therefore deserves extra caution.
- **Noise.** Recorded noise has heavier tails than a Gaussian, and it is 3 to 13 times larger for the tenth of images with the strongest responses than for the tenth with the weakest. The assumption of one common covariance is not met.
- **Order of images.** Both repeats used the same order. Any carry-over from the previous picture, or drift that happens to repeat, would be counted as signal. In most of the recordings the responses to successive images are related.
- **Synthetic tests.** Within the assumptions, 400 synthetic recordings per setting gave no failures when a signal was present, and one false dimension in 400 in each of the two settings without signal. Outside them, two cases failed every time: a large slow fluctuation shared by both repeats, and a single image with one hundred times the usual noise.
- **Release replay.** The frozen package was replayed once from a fresh extraction. The eight programs that need no recordings reproduced every file they write, byte for byte, and altered copies were rejected. The replay did not reprocess the recordings. In a separate internal rerun, three of the seven recordings were reprocessed from the public files with identical results.
- **Limits.** The method is conservative, and no optimality is claimed. The target is the reproducible response to the images that were shown, after preprocessing.

## Relationship to earlier work

Stringer and co-authors introduced these recordings and reported spectra that fall roughly as one over rank. Pospisil and Pillow proposed another estimator with bootstrap intervals and found that a broken power law fits better than a single one. Kay and co-authors model signal and noise together. Methods that assume a shape can say much more about the weak end of the spectrum if the shape is right. The bands here answer a narrower question, what is certain without assuming a shape, and serve as a check on such estimates.

The statistical core is classical: simultaneous inference from the largest root goes back to Roy and Bose in 1953. The paper adds its use after splitting the images, the matching upper bounds, and the analysis of the recordings. The solvable model and the conjecture proved here are due to Schmutz and co-authors. For integer powers the exponent is the one expected from earlier work by Bietti and Bach on the smoothness of kernels. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Laboratories recording responses to repeated stimuli | State a minimum number of signal dimensions; plan how many images and repeats a study needs | The level is nominal unless the noise assumptions hold; run the noise checks first |
| Analysts who fit spectra | Check whether a fitted curve lies inside a band that assumes no shape | The bands are wide and will not choose between similar exponents |
| Theorists of neural codes | See how far a limiting law is from ranks that can be recorded | One model family, not a description of natural-image responses |

## Why the problem matters

How many dimensions a population of cells uses is a basic question about how brains represent the world, and it is debated with spectra estimated from noisy data. A floor with a stated assumption behind it lets people on different sides agree on what the data already settle. It also helps with design. In the paper's planning guide, for 5,600 presentations, the weakest pattern that can be certified is about 0.29 of the single-trial noise variance with 2,800 images shown twice, and about 0.12 with 700 images shown eight times. The price is that fewer images say less about images that were not shown.

The practical advice is simple: show the images in a different random order in each repeat, fix the analysis rule before looking, report the certified count and the band beside any fitted slope, and do not turn a slope into a number of dimensions without computing the model over the same ranks.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With `uv` installed, from the package folder in `bash`:

```sh
export OMP_NUM_THREADS=1
RUN="uv run --no-project --python 3.12"
RUN="$RUN --with numpy==2.5.5 --with scipy==1.18.1"
RUN="$RUN --with matplotlib==3.11.2 python3 -I -B"
$RUN code/onset.py
$RUN code/check_independent.py
```

The README lists all eight programs that need no recordings, and how to apply the method to your own data. Most take about a minute or less; `check_band.py` takes several minutes. Recomputing a recording needs a 0.25 GB download from the public data set and up to about 4 GB of memory. `sha256sum -c SHA256SUMS` checks the files, and `REPLAY_RECEIPT.md` records what the release replay covered.

## The most valuable next projects

- Recordings with a new random image order in each repeat, so that carry-over can be told apart from signal.
- A bound that allows the noise to change with the image.
- Weak assumptions about shape that narrow the band while keeping a guarantee.
- The same analysis in other animals and brain areas.

## What is in the evidence package

- `manuscript.pdf` and the LaTeX sources: the paper (19 pages) with complete proofs.
- `code/`: the method, the recording analysis, the tests, the solvable model and the planning tables.
- `results/`: the numbers behind every table and figure. For the recordings these are summaries only; the recordings themselves are third-party data under CC BY-NC 4.0 and are not included.
- `REVIEW.md`: objections considered and how each was handled; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licences (text, figures and results CC0-1.0, code MIT).
