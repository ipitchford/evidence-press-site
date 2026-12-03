## Summary

**The problem.** Published studies are a selected sample: a result is more likely to appear in print when it is
statistically significant. A meta-analysis that simply averages published estimates is then biased. Andrews and Kasy
(2019) showed that the published estimates nevertheless identify both the distribution of true effects and the rule by
which studies get published, provided the studies' standard errors vary over an interval. The intuition is a
comparison across precisions. At the same $z$-statistic, a precise study and an imprecise study face the same
publication probability, so that probability cancels from the ratio of their published densities, and the ratio
carries information about the true effects alone.

**The question.** That comparison is often explained with just two standard errors; a recent applied toolkit
illustrates it with standard errors 1 and 2. How much do a few precision levels actually identify, and what extra
assumption makes them enough?

**What this release shows.** The answer is a map from assumptions to the number of precision levels needed. Its
central result:

> **Two standard errors $s<t$ identify the distribution of true effects whenever every candidate distribution has
> $\mathbb{E}\,e^{\Theta^2/(2st)}<\infty$. The coefficient $1/(2st)$ is sharp: beyond it, the same published record
> is compatible with average effects of both signs.**

- **A concrete example.** With standard errors 1 and 2, three effect distributions with means $-0.691$, $0$ and
  $0.691$, paired with smooth publication rules that increase with the signed $z$-statistic, produce exactly the same
  published results at both standard errors, the same numbers of unpublished studies and the same design frequencies.
- **Tails can substitute for light tails.** If the ratio of publication probabilities far out in the two tails is
  known, as under symmetric selection that does not decrease with $|z|$, two standard errors identify effect
  distributions with arbitrary tails. Selection that merely increases with $|z|$ on each side of zero is not enough.
- **Gaussian effects and more designs.** With Gaussian effects two standard errors leave an exact two-to-one
  ambiguity; three resolve it and certify a Gaussian fit against every alternative. Step selection with finitely many
  cut-offs identifies the effect distribution from a single standard error, and suitable discrete designs, including
  standard errors proportional to $n^{-1/2}$, identify arbitrary distributions.
- **An exact test.** The published $z$-distributions in two precision bands coincide exactly when every true effect
  is zero. Comparing them gives an exact permutation test, with an explicit power bound.

**What this does not change.** Applied fits, including the toolkit's, use step selection, and under that restriction
the effect distribution is identified anyway. Andrews and Kasy's interval theorem is unaffected, and this release
proves its conclusion again by an independent route. No published estimate changes. The point is narrower: with two
standard errors and an unrestricted publication rule, the density ratio alone does not pin down the effect
distribution.

## Summary for specialists

A study draws $\Theta\sim F$ independently of its design, has known standard error $\sigma$ (precision $a=1/\sigma$),
reports $Z=a\Theta+E$ with $E\sim N(0,1)$, and is published with probability $w(Z)$, the same function for every
design. The *published experiment* observes the law of $(a,Z)$ among published studies; the *registry experiment* also
observes design frequencies and publication counts.

- **Theorem 2 and Corollary 3 (threshold).** If every candidate law has $\mathbb{E}\,e^{\Theta^2/(2st)}<\infty$, two
  designs $s<t$ identify $F$ and $w$ up to scale. For sub-Gaussian effects: a variance proxy below $st$ identifies;
  every proxy above $st$ fails.
- **Theorem 5 (sharpness).** For every smaller coefficient there is one registry law compatible with a continuum of
  means of both signs, under smooth rules strictly increasing in signed $z$. At $s=1$, $t=2$, $v=4$ the means fill
  $[-0.691,\,0.691]$.
- **Propositions 6 and 7 (tails).** A known ratio of the limiting tail publication probabilities identifies with
  arbitrary tails; asymmetric selection increasing in $|z|$ on each side does not.
- **Theorem 8 (Gaussian effects).** Two designs identify $N(m,v)$ only up to the duality displayed below; a third
  design resolves it. One derivative in precision has the analogous duality $(m,v)\leftrightarrow(-m/v,1/v)$.
- **Proposition 9 (step selection).** Finitely many unknown cut-offs: one design identifies the effect law.
- **Theorems 10 and 14 (more designs).** Precisions accumulating at a finite point, or with $\sum a_j^{-2}=\infty$
  (for example $\sigma=c/\sqrt n$ at all large $n$), identify arbitrary laws. Three designs certify a Gaussian law
  against every alternative.
- **Propositions 11 to 13 (band test).** Two bands have equal published $z$-laws if and only if $F=\delta_0$. The
  permutation Kolmogorov–Smirnov test is exact, has an explicit power bound, and no test has uniform power over all
  selection rules.

The Gaussian duality of Theorem 8 is

$$(m,\,v)\;\longleftrightarrow\;\Bigl(-\frac{st\,m}{v},\;\frac{s^2t^2}{v}\Bigr).$$

## Technical account

**Matching selectors.** Lemma 1 turns any two effect laws whose unselected densities have proportional ratios at two
designs into two observationally equivalent models, by writing down explicit selection rules. Every
non-identification result is a construction of such a pair.

**The threshold.** Under the integrability condition, the unselected density at each design extends to an entire
function of $z$, and the ratio of the two designs' densities determines the law through analytic continuation and a
uniqueness argument for Gaussian convolutions. When the condition fails, there is room to perturb a centred normal law
by a skew-normal component (Azzalini's family) whose effect on the two designs' densities can be absorbed into the
selection rule. The construction tunes the perturbation so that the slopes coincide at the two precisions; at $s=1$,
$t=2$, $v=4$ the published density is the same for every value of the skewness parameter, while the mean is
$d\sqrt{6/\pi}$.

**The toolkit illustration.** With standard errors $(1,2)$ and Gaussian effects of mean 3 and variance 1, the dual
model has mean $-6$ and variance 4. Keeping the toolkit's step rule in the first model and multiplying it by
$e^{-3(z-9)^2/20}$ in the second gives the same published law, with latent design weights $(1/2,1/2)$ in one model
and $(5/9,4/9)$ in the other. The alternative rule is not a step function, which is why the toolkit's own fits are
unaffected.

**The band test.** If every effect is zero, the published $z$-statistic has the same law at every precision, whatever
the selection rule. Conversely, a non-zero effect makes the two bands' published laws differ. The permutation test
needs only exact integer arithmetic: with four studies per band and all four results in one band above all four in
the other, only 2 of the 70 label assignments reach the maximal distance, so $p=1/35$.

## Evidence, assurance and limitations

- **What is proved.** Lemma 1, Theorems 2, 5, 8, 10 and 14, Corollary 3 and Propositions 6, 7, 9, 11, 12 and 13 are
  written proofs. The checks confirm identities and worked numbers only.
- **How it was checked.** Internal AI-assisted review only: a Claude review panel covering five reviewer roles, a
  Codex (gpt-6-astra) adversarial review of the original that found no mathematical error and one overclaim (now
  removed), one revision round that added Corollary 3, Propositions 7, 9, 12 and 13 and Section 9, a Claude re-review
  and a Codex audit of the new and rewritten proofs, with every item actioned. These are AI-assisted checks, not human
  peer review or independent reproduction.
- **Exact checks.** SymPy and exact rational scripts certify the closed-form identities, the exact instance, the
  Gaussian duality and the toolkit pair, and the three-design composition gaps in 1176 rational cases. An exhaustive
  check confirms the permutation counts on 344 labelled assignments, ties included. A double-precision quadrature
  cross-checks 30 convolution identities, with maximum discrepancy $1.39\times10^{-17}$.
- **Replay.** The publisher reran every check from a fresh copy under `python -I -O` (CPython 3.12.11). All five
  outputs were byte-identical and the figure was identical apart from its creation date. Deliberately altered checks
  failed. Continuous integration on Linux reruns the checks, the comparison and the negative controls.

Limits:

- Everything assumes the Andrews–Kasy model: known standard errors, Gaussian sampling error, effects independent of
  precision and one publication rule for all designs. Chen (2026) studies the case in which precision predicts effects;
  these results do not cover it.
- How often real meta-analyses have only a few distinct standard errors is not measured, and no empirical
  meta-analysis is re-estimated.
- The power of the band test has not been compared with Egger's or Stanley's regression tests. A rejection can also
  come from selection that depends on precision.
- Whether the pairwise integrability condition is necessary, and whether three designs separate two non-Gaussian laws,
  are open.
- This is an unrefereed candidate.

## Relationship to earlier work

Andrews and Kasy (2019) set out the model, proved identification when standard errors fill an interval (their
Proposition 3) and identified step-function selection; their online supplement remarks that, with Gaussian effects,
one derivative in precision pins down the mean and variance. This release narrows that remark in the same way as the
two-design ratio: the derivative leaves the duality $(m,v)\leftrightarrow(-m/v,1/v)$. Chabé-Ferret's online book had
already noted that the uniqueness step was missing. Ganong, Garg and Kasy (2026) illustrate the precision comparison
with two standard errors and, in their Appendix F, plot $z$-statistic densities above and below the median standard
error; the band test makes that comparison exact.

Comparing small and large studies is an old idea: Card and Krueger (1995), Egger and colleagues (1997) and Stanley
(2005, 2008) built tests on the relation between precision and significance. Selection models go back to Iyengar and
Greenhouse (1988), Hedges (1992) and Vevea and Hedges (1995), with monotone selection studied by Rufibach (2011).
In the missing-data literature a fully observed design plays the role of a shadow variable (d'Haultfoeuille 2010;
Miao and Tchetgen Tchetgen 2016; Miao and colleagues 2016 and 2024). The technical tools include Jamison's product
scalings, Azzalini's skew-normal family, Deny's convolution theorem, Lin and Dou's uniqueness identity and Massart's
constant in the Dvoretzky–Kiefer–Wolfowitz inequality. Chen (2026) and Chen, Guan, van Zwet and Ignatiadis (2025)
develop empirical Bayes methods for related settings.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Meta-analysts | Know what a few precision levels can identify | Model assumptions |
| Methodologists | Assumption-to-design map and constructions | Thresholds within groups open |
| Applied researchers | Exact test that any effect is non-zero | Not a power-ranked test |

## Why the problem matters

Corrections for publication bias are only as good as what the data can identify. Many explanations, plots and
diagnostics reason from two groups of studies, such as small against large studies or a median split. These results
say when that reasoning is enough and when it is not: having two groups gives no general guarantee, and identifying
power has to come from variation in precision within the groups, from a restriction on selection, or from a
restriction on the effects. The practical advice is to keep each study's own standard error.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and read `README.md`, then `manuscript.pdf`. From the root of the package,
with Python 3.12 and the pins in `requirements.txt`, run each check under `python -O`:

```
python3 -O verify.py
python3 -O verify_extensions.py
python3 -O verify_operator_grid.py
python3 -O verify_band_test.py
python3 -O band_test.py \
  example-published-studies.csv \
  --cutoff 3/4
python3 -O quadrature.py
```

Each script prints the content of its recorded output file and exits nonzero if a check fails. `band_test.py` runs
the exact permutation test on any CSV of independent published studies. The checks confirm identities and examples;
the general theorems rest on the written proofs.

## The most valuable next projects

1. **Prevalence.** Measure how often meta-analyses have only a few distinct standard errors.
2. **Necessity.** Decide whether the pairwise integrability condition is necessary.
3. **Three designs.** Decide whether three standard errors separate any two non-Gaussian effect laws.
4. **Power.** Compare the band test with Egger and PET tests under realistic selection.

## What is in the evidence package

The manuscript (`manuscript.pdf`, 20 pages, and `manuscript.tex` with `tails.tex`, `designs.tex`, `bands.tex` and
`three.tex`; the AI-use statement is the section "Data, code and authorship"), Figure 1 (`witness.pdf`, drawn by
`draw_witness.py`), the check scripts `verify.py`, `verify_extensions.py`, `verify_operator_grid.py`,
`verify_band_test.py` and `quadrature.py` with their recorded outputs, the test `band_test.py` with an artificial
eight-study example, `tools/compare_outputs.py`, pinned `requirements.txt`, `README.md`, `AI_INDEX.md` (claims and
evidence map), `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`,
`.zenodo.json`, `LICENSE.md`, `MANIFEST.sha256` and the CI workflow.
