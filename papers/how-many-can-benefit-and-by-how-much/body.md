## Summary

**The picture.** A trial grades each patient at follow-up as good, poor or dead. Each patient receives one treatment only, so nobody's outcome under the other treatment is seen. Suppose the two arms report these shares:

- **Control arm:** 25% good, 25% poor, 50% dead.
- **Treatment arm:** 50% good, 25% poor, 25% dead.

How many people would do better on treatment than on control? The arms do not say, because they do not say which treated outcome belongs with which control outcome for the same person. Pairing best with best gives 50%. Other pairings give as few as 25% or as many as 75%, and nothing in between is singled out. Now look at the pairing that reaches 75%. Every treated survivor must improve, so the control patients in good health can only be paired with treated deaths. In that population 25% of everyone would be well on control and dead on treatment, and 50% dead on control and alive on treatment. Three quarters of everyone would have opposite survival outcomes under the two treatments. (All percentages in this example are shares of one hypothetical population.)

**The question.** Published analyses report best cases of this kind, for example that up to 73% of stroke patients could have had a better disability score after surgery. Such a figure is an upper bound over all pairings of the two arms, not an estimate. What else must be true in any population that reaches it? How large can the gains be, what happens to survival, and is the bound reached at all?

**The answers.**

> **A best case comes with conditions.** In a reconstructed stroke trial, a population in which 73% improve must also have at least 44% of everyone alive under one treatment and dead under the other, although the two arms' death rates differ by about 0.1 points. The paper gives exact formulas for these conditions in general.

- **When the best case is reached.** The largest possible share who benefit has been known since the work of Makarov and of Frank, Nelsen and Schweizer. The paper decides, for any pair of distributions, whether some population actually reaches it: exactly when one distribution puts no continuous mass on an explicit "contact set" (Theorem 3.1). A smooth example built on a fat Cantor set shows that one direction of a published criterion (Zhang and Richardson, arXiv:2405.08806, Theorem 21) fails. Their other conclusions stand.
- **By how much.** Fix the share who benefit. The paper gives an exact formula for the largest share who can gain more than a chosen amount, for any distributions including ties, and a test of whether any population reaches it (Theorems 5.2 and 5.3).
- **Ordered scales.** On a scale such as a disability score, the bounds are a linear-time calculation with exact certificates (Section 6). A three-point example shows that the answer for three thresholds at once is not determined by the answers for pairs of thresholds (Proposition 6.2).
- **A calculator.** An offline page, `benefit-calculator.html`, does the calculation for ordered outcomes with 2 to 40 levels and exports an attaining joint table as exact fractions. It is in the package; [download it from the release](https://github.com/ipitchford/how-many-can-benefit-and-by-how-much/blob/v0.1.0-candidate/benefit-calculator.html) and open it in a browser. It makes no network requests.

**What the clinical figures are.** All clinical figures on this page describe hypothetical pairings that are consistent with the published arm-level distributions. They are not observed effects on any patient and not estimates of who benefited, and no clinical recommendation follows.

**Status.** AI-assisted research, internally checked, not peer reviewed and not formalised in a proof assistant. No priority claim is made.

## Summary for specialists

Let $A$ and $B$ be a person's outcomes under the two treatments, with laws $\mu$ and $\nu$ fixed and the coupling free. Write $\Delta = B - A$, $F$ for right-continuous distribution functions and $Q$ for quantile functions.

- **Attainment of the classical bound (Theorem 3.1).** Put $t = \sup_x \{F_B(x) - F_A(x-)\}$ and $m = 1 - t$. For arbitrary laws $\inf_\pi P(B \le A) = t$ (Makarov; Frank, Nelsen and Schweizer). It is attained if and only if the diffuse $A$-mass $c$ of the contact set $\{x : F_B(x) - F_A(x) = t\}$ is zero, equivalently $Q_A(u) < Q_B(t+u)$ for almost every $u$ in $(0, m)$.
- **A published criterion (Corollary 4.1, Example 4.2).** The canonical coupling misses by exactly $c$. A smooth fat-Cantor example with $t = e^{-4}$ and $c = 1/4$ shows that the "only if" direction of Zhang–Richardson Theorem 21 fails; the conclusions of their Theorems 17 and 19 remain true.
- **Size of gains at a fixed share (Theorems 5.2, 5.3, 5.5).** For feasible $p$ and $d > 0$, the largest $P(\Delta > d)$ subject to $P(A < B) = p$ is $p - K$, where $K$ is a supremum over finite lists of windows of length at most $d$. It is attained if and only if an explicit set $H$, built from two envelope functions, has no diffuse trimmed $A$-mass. Appendix B locates the unavoidable boundary masses otherwise.
- **Ordered scales (Section 6).** A linear-time recursion gives $K$ with an optimal joint table and exact certificates; one-level minima add up to $K$ (Proposition 6.1). On a scale ending in death, the least share with opposite vital status is sharp (Proposition 6.3).
- **Several thresholds (Proposition 6.2, Appendix D).** With $A$ uniform on $\{0, 0, 1\}$ and $B$ uniform on $\{1, 2, 3\}$, the conditions $P(\Delta > 0) = 1$ and $P(\Delta > 1) = 2/3$ hold together and force $P(\Delta > 2) = 0$, although each condition alone allows $1/3$. Appendix D decides attainability through a common split; an explicit formula for three or more thresholds is open.

For the stroke counts the survival floor at share $p$ improving is

$$O_{\min}(p) = \frac{2}{1924} + 2\Big[p - \frac{980}{1924}\Big]_+ .$$

## Technical account

The paper's results are general theorems about two distributions with a free pairing; the two trials below show what they say about reported best cases.

### The stroke trial in numbers

MISTIE II compared minimally invasive surgery with medical care after bleeding in the brain, and graded outcomes at 180 days on the modified Rankin Scale (mRS, from 0, no symptoms, to 6, death; lower is better). Huang and colleagues reported that between 10% and 73% of patients could have had a better mRS score with surgery. The paper reconstructs the analysed distributions from Table 3 of the trial report and the authors' public workbook (37 medical and 52 surgical patients; only one single deletion from the published medical counts reproduces all 16 workbook endpoints). Shares below are of the whole population. Fractions over 1,924 use the product $37 \times 52 = 1{,}924$ as an exact probability scale; it is not a number of patients.

On the reconstructed pooled distributions:

- Largest share improving (the published endpoint): **73.08%** (38/52 = 1,406/1,924).
- Death rate, surgery: **26.92%** (14/52 = 518/1,924).
- Death rate, medical care: **27.03%** (10/37 = 520/1,924).
- Improving beyond which survival must diverge: **50.94%** (980/1,924).
- Opposite survival outcomes, at least, at 73.08%: **44.39%** (854/1,924).
- Improving by one mRS level only, at least, at 73.08%: **41.27%** (794/1,924).
- Improving by two or more mRS levels, at most, at 73.08%: **31.81%** (612/1,924).

The survival rule is simple: every percentage point of improvement claimed above 50.94% requires two more percentage points of the population to be alive under one treatment and dead under the other. At 70% improving the minimum is 38.23%. At the endpoint at least 426/1,924 would die only on surgery and at least 428/1,924 only on medical care.

**Pairing within severity groups.** If people may be paired only within the two baseline severity strata of the workbook (standardised with weights 38/89 and 51/89), 73.08% is out of reach. The largest share improving becomes 64.17%, and at least 27.20% have opposite survival outcomes. The stratum counts are reconstructed from the workbook's stratified estimates; across the 18 reconstructions compatible with the four headline stratum estimates, that minimum ranges from 22.75% to 27.20%.

**How precise is this?** Not very. With 37 and 52 patients, none of these plug-in figures carries a confidence guarantee, and no valid confidence bound near 44.39% is available from these data. The paper examines two valid procedures. A bound that uses the surgical arm alone (at least 14 deaths and at least 7 outcomes of mRS 5 among 54 randomised, with the 2 missing outcomes counted adversarially) gives an exact one-sided lower 95% limit of 6.25%. A distribution-free region for both arms, from twelve Bonferroni-adjusted Clopper–Pearson intervals, contains a pair of distributions for which the minimum is 0, so its lower bound is 0. Sharper valid procedures may exist.

### The lung cancer trial in numbers

CheckMate 057 compared nivolumab with docetaxel in advanced lung cancer, with 292 and 290 patients randomised. The European Medicines Agency's assessment report (Tables 17 and 19) gives deaths before month 3: 59 of 292 on nivolumab and 44 of 290 on docetaxel, then 38 and 49 between months 3 and 6. Treating these landmark counts as the two arm distributions, and allowing every death time consistent with the few losses to follow-up:

- if 94% of everyone lived longer on nivolumab, at least 25.56% lived at most three months longer, so **at most 68.44% of everyone lived more than three months longer**;
- without the 94% condition the ceiling is 233/292 = 79.79%.

The counts allow every gain to exceed any one shorter duration chosen in advance. Whether a short gain is worth having is a patient's judgement.

## Evidence, assurance and limitations

**Evidence.** The general results rest on written proofs in the 29-page paper. The programs check the theorems on finite cases in exact rational arithmetic (for example 120 pairs of laws for Theorem 3.1, 700 cases for the window value against brute force, and 408,336 labelled permutations for the attainment tests) and recompute every clinical number with exact certificates. They illustrate the theorems and do not prove them. An independently written checker fails 624 of its checks when a left-limit convention is deliberately broken.

**Assurance.** All checking was internal and AI-assisted: two structured multi-role reviews of the earlier reports, a verification review of the revision, two rounds of proof audits by a second AI system, clinical re-derivation from the cited sources and a browser test of the calculator. `REVIEW.md` lists every objection and what was done about it. No human referee has assessed the paper, nobody outside has reproduced it, and the proofs have not been formalised.

**Limitations.**

- All pairings are hypothetical. The stroke inputs are reconstructed from published aggregates and a public workbook, not from patient records; the workbook is cited and not redistributed.
- No valid confidence bound near the plug-in values is available from these data; the valid procedures examined give 6.25% and 0.
- No explicit general formula for three or more thresholds is given.
- Older treatments of strict-order couplings in monographs on mass transportation were not searched.

## Relationship to earlier work

The value of the bound on the share who benefit is due to Makarov and to Frank, Nelsen and Schweizer; Mroz and colleagues treat the continuous case. Côté and Wang (Proposition 2) already show the case of attainment for a stochastically ordered pair at the level where everyone can benefit. Kim (Corollary 1) gives the interval formula for absolutely continuous laws without ties when everyone benefits. Huang and colleagues and Saver and colleagues introduced the clinical questions and joint outcome tables that the paper revisits, and Mullahy the survival question. The paper makes no priority claim.

## Who should care, and why

- **Trial statisticians and readers of trial reports.** Before quoting a best-case share who benefit, check what it also requires: the size of gains and treatment-specific deaths at the same endpoint.
- **Researchers on partial identification and couplings.** The attainment criterion and the window formula hold for arbitrary distributions, including atoms and ties.

## Why the problem matters

Statements such as "up to 73% could benefit" travel further than the assumptions behind them. A best case can be reached only by an extreme population, and the structure of that population is computable from the same two distributions. Reporting it alongside the headline shows readers what the figure commits them to.

## How to reproduce the checks

Unpack the archive. From the package root, with Python 3.10 or later, the pinned versions in `code/requirements.txt` and Node.js 18 or later (for the calculator test):

```sh
uv run --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with matplotlib==3.10.8 python3 -B code/run_all.py
```

The run takes about a minute and ends with "All numerical checks passed." only if every check succeeds; its output should equal `code/outputs/run_all.txt`. For this release it was replayed from a fresh copy, with output identical to the recorded one, and GitHub CI repeats it on Linux together with two deliberately altered copies that must fail. The authors' public workbook can be checked as well with `--workbook PATH` (needs openpyxl). To inspect the theorems, read the proofs in Sections 3 to 6 and Appendices A to E.

## The most valuable next projects

- A valid confidence procedure that is sharper than the two examined here for implications such as the survival floor $O_{\min}$.
- An explicit formula, without a search, for three or more thresholds at once.

## What is in the evidence package

- `manuscript.pdf` (29 pages), `manuscript.tex`, `fig-contact-set.pdf` and `fig-ceilings.pdf`.
- `benefit-calculator.html`: the offline calculator.
- `code/run_all.py`: the single runner; `code/indep_exact.py`: the independent exact checker; `code/evidence/`: finite checks of Sections 3 to 5 and the calculator tests; `code/companion/`: the clinical reconstruction, certificates and tables; `code/three_thresholds_probe.py`: an exploratory search (floating point, not a proof); `code/outputs/run_all.txt`: the recorded output.
- `REVIEW.md`: the record of AI-assisted checking.
- `README.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
