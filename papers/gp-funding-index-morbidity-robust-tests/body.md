## Summary

**The picture.** NHS England pays English GP practices partly through the Carr–Hill formula. The formula turns each
practice's registered list (the patients on its books) into a "weighted" list, using the age and sex of patients, a
morbidity and mortality adjustment, list turnover, nursing-home residents, rurality and a Market Forces Factor for local
staff costs. The weighted list divided by the registered list, rescaled to mean 100, is the **practice index**: it sets
how much core funding a practice receives per registered patient. In June 2025 the government commissioned an NIHR
review of the formula.

A 2026 study in *BMJ Open* by de Dumast, Moore, Snell and Marshall asked what the index reflects. It regressed the index
for 4,440 practices on six groups of characteristics, with a model $R^2$ of .769, and summarised each group's relative
contribution as a percentage: about 19% each for age, deprivation and geography (health authority), 18% for rurality,
15% for staff costs and 11% for recorded illness (morbidity). Morbidity came last.

**The question.** What do the published numbers say about how much variation each group explains? And does the reading
that morbidity contributes relatively little hold under different ways of sharing out explained variation?

**What this release shows.**

> **Last or first?** The same kind of data rank morbidity at opposite ends under two standard rules. Added after the
> other five groups, morbidity raises $R^2$ by at most 1.44 percentage points; on its own it explains 43–46% of the
> variation in public data for the same year.

- **The six percentages are a rescaled transform of robust test statistics.** The study's supplement converts each
  cluster-robust test statistic with $t^2/(t^2+df_2)$ and normalises the results; the published intervals are compatible
  with $df_2=13$, the number of health authorities less one. Five of the six converted values exceed the model's own
  $R^2$ of .769, so they are not ordinary partial $R^2$ values.
- **Added last, morbidity adds little.** From the published slope and standard deviations, adding morbidity after all
  five other groups raises $R^2$ by at most 1.44 percentage points, provided those standard deviations are unweighted
  like the regression. On this "added last" reading the study's statement is supported.
- **On its own, morbidity explains a lot.** In linked public NHS records for 2016/17, morbidity alone explains 43–46% of
  the variation of the index across whole public frames, and more than 11.56% in every 4,440-practice subset of them.
- **The ranking depends on the rule.** A public-data refit with five of the six groups gives morbidity the smallest gain
  when each group is entered last (0.30–0.65 points), but the first or second largest share (27–30% of the explained
  variation) when gains are averaged over all orders of entry.
- **A general result.** A theorem gives the exact range of partial $R^2$ values compatible with a robust $t$ statistic,
  alone and together with the standardised slope and the model $R^2$.

**What this does not change.** The transform is applied as the supplement documents it. The study's separate
patient-level finding, that recorded morbidity is a strong predictor of consultation workload, is not examined here.

### Three checks for readers of similar tables

- A converted value above the model $R^2$ is not a partial $R^2$.
- If the slope and the standard deviations of the predictor and the outcome are printed, they cap the gain from adding
  that predictor last, whatever the test statistic.
- A ranking of shared explained variation needs a named rule: "added last" and "averaged over all orders" can disagree.

## Summary for specialists

Let $r$ be the model $R^2$, $d_j$ the gain in $R^2$ when group $j$ is added last, $p_j=d_j/(1-r+d_j)$ its partial $R^2$
and $a_j=d_j/r$. For a single regressor with slope $\hat\beta$ and standard deviations $s_x$, $s_y$ on the same rows and
weighting,

$$d_j\le(\hat\beta s_x/s_y)^2.$$

- **Table audit (Section 2).** Supplement Table A4.1 prints .995, .557, .774, .961, .988 and 1.000 for age, morbidity,
  staff costs, rurality, deprivation and health authority. They sum to 5.275, and normalising reproduces the six
  printed percentages. Recovering each robust $t$ from the published 95% interval with the $t_{13}$ quantile, the
  transform $t^2/(t^2+13)$ is compatible with all four single-parameter entries once rounding is allowed for. Five values
  exceed .7695, the upper end of the printed $R^2$.
- **Morbidity cap.** With slope 9.4, morbidity SD .12 and outcome SD 9.9, each at its adverse rounding,
  $d_{\rm morb}\le .0143817$, so $p\le .0588$ and $a\le 1.88\%$. Read as a partial $R^2$, .557 would need
  $d\simeq .2904$ and a morbidity SD above .56. For staff costs the cap is 7.66 points ($a\le 9.96\%$); for rurality,
  binary, 9.75 points ($a\le 12.69\%$).
- **Public frames (Section 3).** Two linked 2016/17 frames of General Medical Services practices (5,064 broad; 4,936
  screened). Exact rational certificates bound every 4,440-practice subset: stand-alone $R^2$ above 11.56%, 16.00% or
  22.09%, and last-entered gain at most 1.204 or 1.032 points if the subset reproduces the published slope and outcome SD.
- **After three groups only (Section 4).** The gain from morbidity after age, deprivation and health authority depends on
  quantities the article does not report; bounds from the published summaries and the public frames are 37.92–41.33
  points, too wide to rank anything.
- **Public refit (Section 4, Table 4).** Five groups, no Market Forces Factor: $R^2$ 74.9% (broad) and 74.7–74.8%
  (screened). Morbidity's last-entered gain is 0.30–0.65 points and its partial $R^2$ .012–.025; its Lindeman–Merenda–Gold
  share is 27–30%; the study's transform applied to the refit gives .41–.61.
- **Proposition 1 and Theorems 2 and 4 (Sections 6 and 7).** For a fixed design the attainable partial-$R^2$ odds are
  $ct^2h$ with $h$ in an eigenvalue interval; over all designs $h\in[0,H]$ with $H=(n-2)/(2n)$ for singleton groups and
  $H=1/2$ once two groups have at least two members. Jointly with $r$ and the standardised slope $b$, the attainable
  last-entered gains are exactly

$$0<d\le\min\{r,\ b^2,\ (1-r)ct^2H\}.$$

## Technical account

**How the published entries arose.** Appendix 4 of the supplement computes "partial $R^2$" as $t_j^2/(t_j^2+df_2)$ for
single coefficients and $qF_S/(qF_S+df_2)$ for groups, with $df_2$ the residual degrees of freedom reported by Stata's
`regress ..., vce(cluster ha)`, which is the number of clusters less one. The published intervals fit $df_2=13$: for
morbidity, the interval 4.4 to 14.5 around 9.4 gives $t\approx4.02$ and $t^2/(t^2+13)\approx .554$, against the printed
.557 (range .552–.562 under rounding). With the least-squares residual degrees of freedom (4,418) the same $t$ values
would give .331, .0036, .0099 and .065.

**Why the coefficient bounds the gain.** Adding $x$ last adds fitted values $\hat\beta z$, where $z$ is the residual of
$x$ on the other columns, and $\lVert z\rVert$ is at most the spread of $x$ itself. So a small standardised slope
certifies a small gain, whatever the test statistic says. For morbidity,

$$d_{\rm morb}\le\Bigl(\frac{9.45\times .125}{9.85}\Bigr)^2=0.0143817\ldots$$

The bound needs unweighted standard deviations; in the public frames the unweighted morbidity SDs are .116–.122 and the
list-weighted ones .116–.117, all rounding to the published .12, and the public means .530–.532 match the published .53.

**What the public data show.** Linking the 2016/17 payments file to the Quality and Outcomes Framework register counts
by practice code gives morbidity alone an $R^2$ of 45.9% or 45.0% in the broad frame and 43.6% or 42.8% in the screened
frame, depending on the list denominator. The study cohort's membership is not published, so the release bounds every
possible 4,440-practice subset instead: an exact rational certificate shows that the correlation exceeds a target for
every allowed subset, giving the stand-alone bounds above. The gap between "alone" and "added last" is variation that
morbidity shares with age, deprivation and geography.

**Two rules for shared variation.** The last-entered gain answers "how much does a group add once the others are known?".
An additive split of $R^2$ needs a rule for the shared part. A standard choice, due to Lindeman, Merenda and Gold and
implemented by Grömping, gives each group its average gain over all orders of entry,

$$\phi_j=\sum_{S\subseteq[m]\setminus\{j\}}w_S\,\{r(S\cup\{j\})-r(S)\},$$

$$w_S=\frac{|S|!\,(m-|S|-1)!}{m!},$$

where $r(S)$ is the $R^2$ of the model with the groups in $S$.

The 1.88% bound concerns $d_{\rm morb}/r$; it does not bound $\phi_{\rm morb}/r$. In the public refit morbidity's
average-over-orders share is .295 (broad frame, first of five) and .271 (screened frame, second), while its last-entered
gain is the smallest of the five groups.

In the table, "last" is the gain in points when the group is entered last and "share" is the average-over-orders share
of the explained variation (QOF list denominator).

| Group | Last, broad | Share, broad | Last, screened | Share, screened |
|---|---|---|---|---|
| Age 65 and over | 10.82 | .285 | 11.73 | .278 |
| Recorded morbidity | 0.65 | .295 | 0.30 | .271 |
| Deprivation quintile | 18.27 | .215 | 19.40 | .226 |
| Rurality | 3.28 | .072 | 3.62 | .079 |
| Health authority | 4.25 | .133 | 4.49 | .145 |

**The geography test.** Standard errors are clustered by the same 14 health authorities that supply the 13 regional
contrasts. The cluster covariance then has rank at most eight, so an ordinary nonsingular Wald test of all 13 contrasts
is unavailable (Cameron and Miller give this limit in general); the article does not state which constraints lie behind
the printed 1.000.

**What a robust $t$ retains.** For a fixed design, the partial-$R^2$ odds equal $ct^2h$, where $c$ is the scalar
small-sample factor and $h$ ranges over an eigenvalue interval of a matrix built from the clusters. Over all designs
$h$ fills $[0,H]$. In an exact four-cluster example with the same design, slope, robust standard error and model $R^2$,
the partial $R^2$ is $1/(2+k^2)$ for every real $k$: a table of robust tests alone cannot be translated into drop-one
fits. For morbidity in the study, $(1-r)ct^2H\approx 2.0$, above one, so the robust statistic adds no limit; the
1.44-point cap comes entirely from the coefficient.

## Evidence, assurance and limitations

- **Checks.** Exact rational checks of the table audit, the coefficient bounds and the constructed examples
  (`code/verify.py`); independent numerical checks of the audit and of the theorems on random designs; exact
  certificates for every 4,440-practice subset of the public frames; the three-group bound; the public-data refit; and an
  exact grouped-refit tool for investigators with the cohort data.
- **Replay.** The publisher replayed every check from a fresh copy before release (CPython 3.12.11 with NumPy 2.5.5,
  SciPy 1.18.1 and pandas 3.1.2, one thread, 23 s including downloads). Stored outputs were reproduced byte for byte, the
  refit within its stated tolerance, and three negative controls were rejected. GitHub CI on Linux reruns the offline
  checks and two negative controls.
- **Assurance.** Internal AI-assisted review only: a Claude review panel covering five reviewer roles and a re-review
  after one revision round, and two Codex audits. These are AI-assisted checks, not human peer review; no independent
  reproduction is claimed.
- **Limits.** The release estimates no fair funding, clinical need or workload, and makes no causal claim. It says
  nothing about the study's patient-level workload analysis or its redistribution simulation. The study cohort's
  membership is not published, and the public frames are not the cohort. The refit omits the Market Forces Factor, which
  is not in the public practice-level files used, and adding it could move the shares. The supplement names both
  calendar year 2016 and 2016/17. The three-group bound from published summaries is wide (about 40 points). Who will use
  the reanalysis is unknown. This is an unrefereed candidate.

## Relationship to earlier work

The audited study is de Dumast, Moore, Snell and Marshall (2026) in *BMJ Open*, read in full with its final supplement.
The average-over-orders rule is that of Lindeman, Merenda and Gold, implemented in R by Grömping (2006). Cluster-robust
inference and its rank limits are surveyed by Cameron and Miller (2015). For singleton groups, the quantity $nh$ is the
ratio of model-robust to model-trusting variance studied by Buja and colleagues (2019), and Gillen (2025) writes it
through kurtoses; the critical-point result of Kushel and Tyaglov (2016) gives the same singleton constant. Lonati and
Wulff (2026) discuss converting robust test statistics; their technical companion gives a $t$-implied correlation,
citing their Equation 4. Vandekar, Tao and Blume (2020) define an effect size from a robust Wald statistic. Converting
$t$ statistics to partial correlations is standard in meta-analysis (Stanley, Doucouliagos and Havranek 2024) and built
into sensitivity software (Cinelli and Hazlett 2020).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Health-funding analysts | What published tables imply about explained variation | Public frames are not the cohort |
| Reviewers of the formula | Morbidity's rank under two attribution rules | No estimate of need or fair funding |
| Applied statisticians | Three checks for converted robust test statistics | One-way cluster sandwich, single coefficients |

## Why the problem matters

The formula review will weigh evidence about what the current index reflects. A table that ranks morbidity last can be
read as "morbidity explains little of the index"; the published numbers support that only for the gain once the other
groups are known. On public data for the same year, the answer to "how much of the explained variation is morbidity's?"
under the average-over-orders rule puts it first or second. Citing the ranking with its rule named avoids carrying one
question's answer into another.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and read `README.md`, then `manuscript.pdf`. From the package root, with
Python 3.10 or later (NumPy for two scripts, SciPy for one):

```
python code/verify.py --check
python code/check_refit.py
python code/check_nhs_extracts.py > historical-replay.txt
diff -u certificates/historical-output.txt historical-replay.txt
```

The three-group bound and the refit download the original public NHS and gov.uk files and check them by SHA-256:

```
python code/check_nhs_extracts.py historical-inputs --download
python code/three_control_bound.py historical-inputs
python code/public_refit.py historical-inputs --download --check certificates/public-refit.txt
```

`code/REFIT.md` explains how investigators with the study rows, or one labelled cross-product matrix, can compute the
exact six-group gains and average-over-orders shares for the cohort.

## The most valuable next projects

1. **The cohort's own shares.** The study's investigators can compute the exact last-entered gains and
   average-over-orders shares for the 4,440-practice cohort from one cross-product matrix with the archived tool.
2. **The staff-cost factor.** Add the Market Forces Factor to the public refit to see whether the shares move.
3. **Other estimators.** Extend the sharp sets to leverage-adjusted variances, multiway clustering and multi-parameter
   tests.

## What is in the evidence package

The manuscript (`manuscript.pdf`, 12 pages, and `manuscript.tex`; the AI-use statement is the section "Data, code and
authorship"), the one-page selection note, the programs in `code/` (including `REFIT.md`, `refit.py` and
`review_checks/`), seven certificates in `certificates/`, a compact derived extract of the public data
(`data/practice-inputs.json`), `README.md`, `LICENCES.md`, `AI_INDEX.md` (claims and evidence map), `REVIEW_SUMMARY.md`,
`RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `.zenodo.json`, `MANIFEST.sha256` and the
CI workflow. Text and certificates are CC0-1.0 and code MIT. The data extract contains information from NHS England and
public sector information, licensed under the Open Government Licence v3.0.
