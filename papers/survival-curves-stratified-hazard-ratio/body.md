## Summary

**The picture.** Clinical trials rarely release the data on individual patients. Health technology assessment, meta-analysis and long-term survival modelling therefore often start from the published Kaplan–Meier curves: the stepped lines showing, for each arm of a trial, the share of patients still alive over time. Analysts rebuild patient-level data from those curves and check the rebuild by fitting a Cox model, the standard regression model for survival data, and comparing the hazard ratio (HR) it gives with the one the trial printed. The HR is a one-number summary of how the death rate in the experimental arm compares with the death rate in the control arm. If the two disagree, the obvious response is to read the curves again, more carefully.

**The catch.** The printed HR often comes from a *stratified* Cox model, which compares the arms within groups of patients (strata) defined by factors such as biomarker level, smoking history or type of chemotherapy, and combines the comparisons into one HR. The curves show the two arms pooled over those strata. Cox hazard ratios are not collapsible: stratified and pooled estimates differ even in a randomised trial. A mismatch can therefore come from two quite different sources: imprecise reading of the figure, or information that the figure simply does not contain. A second reading can remove the first, never the second.

**What this release does.** It separates the two with exact calculations. It states explicit, numbered *reading rules*: assumptions about how a drawn curve encodes deaths, censorings (patients whose follow-up ends while they are alive) and their timing. Under those rules it computes the smallest and largest treatment-only Cox estimate, with no strata, over *every* history of deaths and censorings that a figure allows. It then takes one large lung-cancer trial, KEYNOTE-189, and asks how far the unreported stratum labels can move the stratified estimate, and what the rest of the published information can predict about it.

> **For KEYNOTE-189, under the reading rules no rereading of the curves recovers the published hazard ratio without strata, and the published subgroup results do not pin the stratified estimate down.** The five-year overall curves allow treatment-only estimates of 0.6236–0.6312; the report gives 0.60. On one synthetic history that fits all five published survival panels, 20 different assignments of the unreported smoking and platinum labels each reproduce all four published subgroup results, yet their overall stratified HRs run from 0.5453 to 0.6851.

- **Exact bounds from a figure.** For each arm's ordered exits (deaths and censorings) with uncertain times, Theorem 1 says which interleaving of the two arms gives the largest and which the smallest Cox estimate, under both common rules for tied deaths (Efron and Breslow). Combined with an enumeration of every history a figure allows under the reading rules, this gives sharp ranges and certified exclusions.
- **Where the spread comes from.** Most of the 0.5453–0.6851 range runs through 38 patients whose PD-L1 status (a tumour biomarker) was unevaluable and whom the protocol pools with the lowest PD-L1 group.
- **A limit on prediction.** With the overall result withheld, the remaining published information cannot guarantee a prediction of the overall HR within 0.1 on the log scale (roughly 10%): the best guaranteed error is at least 0.1141 under either tie rule. If label assignments with strong treatment-by-stratum heterogeneity (a treatment effect that differs strongly between strata) are excluded, the witnesses found show only 0.0715, so whether 0.1 can be guaranteed in that case is **open**.
- **A screen of 39 comparisons.** Across 39 overall-survival comparisons from 13 trials in one journal, 15 admit the printed HR under a treatment-only fit (some allowed history gives it), 11 exclude it under the reading rules (no allowed history does) and 13 are undetermined (the figure fails the reading rules). In the 24 panels with complete ranges, every compatible fit lies within 0.075 of the printed HR on the log scale, so a published 0.1 log-error criterion rejects none of them.

**What this does not claim.** Every exclusion is conditional on the reading rules, which were fixed after a pilot that included KEYNOTE-189. The stratification result is shown for one trial only. The joint counts of smoking and platinum labels are constructed, not published, and the exit history and label strings are synthetic witnesses, **not patient records**. The witness search is not proved optimal, so the reported range is an inner bound. Nothing here estimates error rates across oncology, infers an error in any published article, or says anything about whether a treatment works.

## Summary for specialists

This section states the main results precisely, with the conditions they need. Throughout, P is the experimental arm and C the control arm; every HR is P relative to C. A printed value such as 0.60 is read as the rounding bin [0.595, 0.605). Ranges are identified-set statements under stated rules (sharp hulls, witnesses or outer bounds), not confidence intervals.

- **Theorem 1 (extremal interleavings).** Fix one chain of exits per arm, each exit with an open time window. Under a mild condition that keeps the fit finite, for either tie rule the largest treatment-only Cox estimate over all realisable schedules is attained by placing every P exit as early and every C exit as late as its window and the chain order allow; the smallest by exchanging the roles. Checked by brute force over all realisable orders and tie patterns in 588 random instance–rule pairs (largest difference 0.0).
- **KEYNOTE-189, overall curves.** Under reading model R the overall panel allows 113 chains in P and one in C, giving a treatment-only Efron hull of 0.6236–0.6312 and a Breslow hull of 0.6234–0.6313, both above the bin of the printed 0.60. With timing windows widened to five divisions on each side and vertical tolerance 0.002 the Efron hull is 0.6205–0.6348. A separate reading of the conference slide of the same analysis (462 falls; 72 and 22 censor strokes) gives 0.6235–0.6311 (Efron) and 0.6233–0.6313 (Breslow).
- **One synthetic history for all five panels.** On it the treatment-only Efron fit is 0.6250 and the fit stratified only by the protocol's binary PD-L1 split is 0.6033, which already rounds to 0.60.
- **Subgroup-compatible labels.** Under a working stratified model M (strata crossing smoking and platinum, plus the PD-L1 split in the overall panel), 20 verified assignments reproduce the four subgroup HRs and their eight 95% limits to printed precision under Efron ties, 15 of them also under Breslow ties; overall stratified HRs 0.545287–0.685131, printing as every hundredth from 0.55 to 0.69. Across the 20 witnesses, refits without the unevaluable group give 0.6158–0.6234, and refits pooling it with the PD-L1-positive bands instead give 0.5969–0.6142.
- **Proposition 1.** Relabelling only the 38 unevaluable exits, from the assignment that matches the report and with constructed counts, gives the exact range 0.5854–0.6174 over 4,947,307,485,120 assignments (printing 0.59–0.62), by dynamic programming with exact certificates.
- **Proposition 2 (minimax prediction radius).** The best worst-case log error of any single-number predictor is half the log-width of the identified set. For KEYNOTE-189 with the overall result withheld: at least 0.1141 under either tie rule; at least 0.1067 (Efron) and 0.1066 (Breslow) if every subgroup quantity must also sit at least 0.001 from a rounding edge; only 0.0715 and 0.0716 among witnesses with nominal heterogeneity p > 0.15; below 0.4530 in all cases.
- **Outer bound (Appendix B).** Under model M, every admissible assignment gives an overall HR strictly between 0.4376 and 1.0826. The bound reads no curve; it uses only the two subgroup results for PD-L1 at least 1% and below 1%, and is proved by exact integer Bernstein certificates.
- **Screen.** 15 admit, 11 exclude, 13 undetermined; a separate implementation examined all 109,998 chain pairs of the 24 complete panels without dominance pruning and agreed on every range and decision. Largest log discrepancy 0.0745; exclusions miss the printed bin by 0.0013–0.0528 on the log scale (median 0.0165). In a 240-run tolerance sweep, nine of the 11 exclusions survive every completed run.

## Technical account

This section explains how a figure becomes a set of histories, why the extreme fits are easy to find, how the KEYNOTE-189 case was built, and how the screen and its sensitivity checks were run.

**Reading a figure as a set of histories.** A Kaplan–Meier plot shows survival levels, not individual exits. Reading model R turns a vector figure into a set of allowed histories with eight rules: each arm starts with its enrolled number at risk; each visible fall is a block of deaths with no censoring inside it; the time axis is read on the coarsest regular grid (at most 20,000 divisions) that puts every fall within a tenth of a division of a grid point, and each fall may sit anywhere within one division of its drawn position; levels must match within 0.001; numbers at risk fix the exits between risk-table times; printed percentages and death totals hold; each censor stroke needs at least one censoring on its plateau; and at a shared time deaths precede censorings. An arm's admissible history is a *chain*: an ordered list of exits, each with an open time window. Windows of the two arms overlap, so the interleaving of the arms is not fixed by the figure.

**Why the extremes are easy to find.** The Cox score at a candidate ratio decreases strictly in that ratio, so a change that raises the score at every candidate ratio raises the fitted ratio. Two local moves do this: resolving a mixed tie with the P deaths first, and moving a P exit ahead of an adjacent C exit (or of a tied group of C deaths under Breslow). Every pair that the extremal order puts with C first is already in that order in every allowed schedule, so repeating the moves stays within the schedules the figure allows and ends at the one with every P exit early and every C exit late (Theorem 1). Enumerating the chains allowed under R and applying the theorem to each pair gives the exact treatment-only range, decided by exact rational sign tests at the rounding-bin edges.

**KEYNOTE-189.** Under R, the overall curves exclude 0.60 from any treatment-only fit, so the printed estimate comes from a different model. The posted protocol stratifies randomisation by PD-L1 (with unevaluable results grouped with scores below 1%), smoking history and platinum choice, and an earlier analysis specifies a stratified Cox model with Efron ties; the paper adopts this as working model M, not as a reconstruction of the trial's code. One synthetic history, compatible under R with all ten arm traces of the five panels, fixes the order of exits. Only the allocation of smoking and platinum labels to exit positions then varies, within constructed joint counts consistent with the published margins.

![Four rows on one hazard-ratio axis: a short line for the treatment-only range from the curves, above the shaded bin that prints as 0.60; a longer line, with a thin extension, for relabelling only the 38 unevaluable exits; twenty dots for the subgroup-compatible label assignments, spread on both sides of the printed bin and filled where they also pass under Breslow ties; and nine dark dots for those that pass under both tie rules with heterogeneity-test p above 0.15](/assets/figures/survival-curves-stratified-hazard-ratio-support.png "Figure 1 of the paper. Lines are extremal calculations and dots are witnesses; values between dots are not claimed to be attainable. All fits are on synthetic completions.")

**From witnesses to a prediction limit.** A label assignment that reproduces every published subgroup result is a witness: under model M and the constructed counts, it proves that its overall HR is consistent with everything published except the overall result. Two such witnesses at 0.5453 and 0.6851 mean that no single number can be within 0.1141 of both on the log scale (Proposition 2). The witness search is heuristic, so these radii are lower bounds; the outer bound of Appendix B caps the radius below 0.4530. The extreme witnesses show strong nominal treatment-by-stratum heterogeneity; requiring p > 0.15 leaves witnesses that support a radius of only 0.0715, which is why the 0.1 statement is open in that class.

**The screen and its sensitivity.** The same method was applied to every eligible overall-survival comparison in a series of articles in one journal: 39 panels from 13 trials, overlapping because subgroups and updates share patients. The nine pilot panels gave three admissions and six exclusions; the 30 later panels gave 12 admissions, five exclusions and 13 undetermined. All 13 undetermined panels fail at the reading stage. Because exclusions are certified only under R, the primary decision code was rerun for the excluded and empty-arm panels with wider timing windows (up to five divisions on each side) and looser vertical tolerances (240 runs).

![For each of the 11 excluded panels, the gap on the log scale between the treatment-only range and the printed rounding bin as the timing tolerance widens from one to five grid divisions; nine lines stay above zero, while two fall to zero, where a matching reconstruction appears](/assets/figures/survival-curves-stratified-hazard-ratio-sweep.png "Figure 2 of the paper, at vertical tolerance 0.002. Missing points are settings where the search exceeded its limit or the reading became ambiguous.")

Nine exclusions survive every completed run. Two are fragile: one KEYNOTE-048 panel is admitted from two divisions and one KEYNOTE-189 subgroup panel from four, and they had the two smallest primary gaps. One panel that allowed no chain under R (MASTERKEY-265 3A) becomes decidable at vertical tolerance 0.002 and then excludes its printed 0.96. These sweep runs use the primary code with a dominance-pruning rule (Lemma 4) whose proof is a sketch; the primary ranges and decisions do not depend on it.

**What a tolerance criterion can detect.** Over the 24 complete panels (Efron ties), an absolute log-error criterion of 0.01 is passed by every compatible fit in 2 panels and by none in 10; at 0.025 the counts are 11 and 5; at 0.05, 20 and 1; at 0.075 or 0.1, 24 and 0. A criterion of 5% on the ratio, as reported in a published benchmark, gives 19 and 1. The 0.1 criterion therefore cannot separate a careful reconstruction from one that merely respects the drawn curves. This concerns false rejection only: how often a loose criterion passes reconstructions that violate the drawing was not measured.

## Evidence, assurance and limitations

**Evidence.** Every claim in the paper's claims table names how it was checked. Treatment-only decisions are made by exact integer or rational sign tests. Theorem 1 was tested by brute force over all realisable orders in 588 random instance–rule pairs. Two in-package enumerators agree on every range; the second examines all 109,998 chain pairs without pruning. All 20 witnesses were refitted under both tie rules by three separately written Cox fitters, one of them R's `coxph`. Proposition 1 was confirmed by a separate dynamic programme and by brute force at reduced scale. The outer bound uses exact integer Bernstein certificates. A blind read of seven arms plotted from public data sets in R (1,378 participants, 724 events, 685 death blocks) kept every block, and all 72 issued checks contained the source fit. At release, the full offline audit including the tolerance sweep was replayed from a fresh extraction of the approved package (CPython 3.12.11, one thread): every transcript and table matched the recorded files byte for byte, and three tampered copies were rejected.

**Assurance.** The analysis, code and text were prepared with AI assistance. Internal checking was AI-assisted: a five-role review of the draft, audits of each main claim by a second AI system (two rounds for Theorem 1 and Proposition 2), and the separately written programs above; `REVIEW.md` gives the verdict for each claim and the remaining doubts. These are AI-assisted checks, **not peer review**. No result is **formalised** in a proof assistant.

**Limitations.**

- **Reading rules.** Every exclusion is conditional on R, whose tolerances were fixed after a pilot that included KEYNOTE-189; two of the 11 exclusions change under modestly wider timing windows.
- **One trial.** The stratification result is shown for KEYNOTE-189 only. Its size depends on an unevaluable group pooled with one biomarker band, which other trials may not have.
- **Constructed inputs.** The joint label counts, the counts in the unevaluable group and the placement of its residual exits are constructed. Proposition 1 is not a statement about the trial's actual allocation.
- **Witnesses, not extremes.** The label search is heuristic and not proved optimal; the witness range is an inner bound on the identified set and the radii are lower bounds.
- **Lemma 4** has a proof sketch with one step named as unverified; the tolerance sweep depends on it, the primary results do not.
- **Model M is assumed.** The witnesses show it is consistent with the published results; they do not test it.
- **Selection.** One journal, one drug class, selected vector figures and overlapping panels. No probability model ranks the assignments.

## Relationship to earlier work

Guyot and colleagues (2012) showed how to reconstruct event and censoring times from digitised curves and numbers at risk, with later tools by Wei and Royston (2017) and Liu, Zhou and Lee (IPDfromKM, 2021); earlier methods extracted summary statistics without a full reconstruction (Parmar, Torri and Stewart 1998; Williamson and colleagues 2002; Tierney and colleagues 2007), and Saluja and colleagues (2019) validated hazard ratios estimated from published curves. Liu, Rich and Hanley (2014) inverted step heights from PostScript geometry; RESOLVE-IPD (Lang and colleagues 2025) uses vector paths and censor marks and explores plausible subgroup labels; Tai, Wang and Wells (2026) study sensitivity to unidentified censoring within reporting intervals; StochIKM (Ke and colleagues 2026) samples compatible reconstructions and asks which conclusions survive all of them. These approaches find or sample feasible histories; this paper exhausts them for one statistic and certifies the extremes. Theorem 1 extends the exchange monotonicity of weighted log-rank statistics due to Coolen-Maturi and Coolen (2023) to the Cox score at every candidate ratio, including mixed ties. Non-collapsibility (Gail, Wieand and Piantadosi 1984; Martinussen and Vansteelandt 2013; Hernán 2010) explains why stratified and pooled coefficients differ, and the identified-set framing follows partial identification (Manski 2003; Tamer 2010). The validation criteria examined are those of Zhao and colleagues (2026) and Kim, Chalise and He (2025).

An earlier Evidence Press release, [What two survival curves per trial arm determine about a win ratio](https://evidencepress.org/releases/win-ratio-four-curve-bounds/) ([DOI 10.5281/zenodo.24788083](https://doi.org/10.5281/zenodo.24788083)), shares the theme that marginal curves do not fix a joint quantity; it works with exact curves and a different statistic. This release adds the reading layer, Cox estimation with ties and strata, and an empirical screen. The two rest on the same kind of argument, so the earlier release does not independently corroborate this one. No priority claim is made.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Analysts rebuilding trial data | Separate reading error from missing strata | Vector figures only |
| HTA and meta-analysis reviewers | Know when an HR match cannot be expected | Conditional on reading rules |
| Trial reporters | Publish what makes validation possible | Practice box, not a standard |

## Why the problem matters

Reconstructed patient-level data feed cost-effectiveness models, survival extrapolations and evidence syntheses that inform decisions about which treatments health systems pay for. Agreement with the published hazard ratio is the usual check that a reconstruction is right. If that check is applied to a stratified estimate, a careful reconstruction can fail it for reasons no rereading can fix, while a loose tolerance can pass every reconstruction that respects the drawing. Knowing how much of a disagreement is reading and how much is model lets analysts stop redigitising when it cannot help, and lets trial reports state the few extra quantities that would make validation possible: the unstratified HR with its tie rule, how missing stratification values were grouped, and numbers at risk and censoring counts at the plotted times.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with CPython 3.12 and only the standard library (keep assertions enabled; no network and no source PDFs are needed):

```sh
python -B verify.py --hashes-only
python -B verify.py
python -B verify.py --sweep
```

The first checks every file against `SHA256SUMS`. The second copies the package to temporary storage, reruns the analysis from the archived observations, the in-package second implementation, the rendering and slide checks, the larger-limit check and the separately written programs in `independent/`, and compares every table and transcript byte for byte; it ends with a line beginning `PASS.` The third also reruns the tolerance sweep; on one thread the whole run took about 13 minutes and 1.3 GB of memory. GitHub CI on Linux runs the first two on every push. To test the main counterexample in seconds, run `python -B joint.py`, `audit_ci.py`, `confirm.py`, `missing.py` and `outer.py` from `series/` in a working copy. Optional refits with R's `coxph` and with `mpmath`, and checks that start from the publishers' PDFs, are described in `README.md` and `independent/README.md`.

## The most valuable next projects

- Apply the method to a second trial whose stratum structure is published, to see whether the non-identification seen in KEYNOTE-189 is typical.
- Find a bound or a counterexample for a 0.1 prediction radius among label assignments without strong treatment-by-stratum heterogeneity.
- Complete the proof of Lemma 4, on which the tolerance sweep depends.
- Have the same figures read independently, by another reader and parser, to test the reading rules.

## What is in the evidence package

| Item | Files |
|---|---|
| The paper | `survival-curves-and-stratified-hazard-ratios.pdf`; source, figures and table generator in `manuscript/` |
| Runner and guides | `verify.py`, `README.md`, `AI_INDEX.md`, `REVIEW.md`, `series/README.md` |
| Journal screen and source fields | `series/flow.csv`, `series/screen-notes.md`, `series/hr_models.csv`, `series/panel_register.csv` |
| Synthetic history and the 20 label assignments | `series/joint.py`, `series/exits.tsv`, `checks/audit_ci.txt`, `checks/validate_R.txt`, `independent/witnesses/`, `independent/witnesses.txt` |
| Prediction radius (Proposition 2) | `independent/radius.py`, `independent/radius.txt`, `independent/witness_search.txt` |
| Tolerance sweep and larger search limit | `series/sweep.py`, `checks/sweep.txt`, `series/bigcap.py`, `checks/bigcap.txt` |
| Outer bound | `series/outer.md`, `series/outer.py` |
| Exact relabelling of 38 positions (Proposition 1) | `series/missing.py`, `series/missing.json` |
| Separately written checks | `independent/` and its `README.md` |
| Second implementation and summaries | `checks/audit_series.txt`, `checks/audit_caps.txt`, `checks/audit_kim.txt`, `checks/summarise.txt` |
| Conference slide reading | `slide/` |
| Benchmark audit | `kim/` |
| Blind read with known answers | `blind/`, `trials/` |
| Release records | `CITATION.cff`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `.zenodo.json`, `.github/workflows/verify.yml` |
| Licences and digests | `LICENSE.md`, `licences/`, `SHA256SUMS` |
