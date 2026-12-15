## Summary

**The situation.** A growing tissue starts from a few cells that divide again and again. Nobody can watch every cell inside an embryo, so some laboratories give cells a genetic recorder instead: marks that change over time and are passed from mother to daughter. At the end the marks are read, and cells with similar marks are placed close together in a family tree. From that tree, researchers estimate how often cells divide, how long a cell cycle lasts and how often a branch of the family comes to an end.

**The problem.** The tree is built only from cells that were read at the end. Picture a cell that divides into two daughters, A and B. The descendants of A are read. Every descendant of B has stopped or was missed. Nothing in the tree points to B, so the division that produced A and B disappears as well. Two ordinary cell cycles now look like one long one. How often this happens depends on how often lineages end and how many cells are read, and those are among the things the tree was meant to tell us.

**Some words used below.** *Captured* means that a cell was read and included in the analysis. *Termination* means that a lineage stops. It is not the same as death: in a film, a track also ends when a cell leaves the field of view or the tracking fails. A *readout* is whatever makes the recorder legible in a given cell.

**What this release shows.**

> **One number is missing, and one measurement supplies it.** If cells behave independently and nothing is assumed about the shape of the cell-cycle distribution, all explanations of the same trees differ by a single number. It trades capture against termination and cycle length. Knowing what fraction of all living cells was captured fixes it. Cells have a minimum cycle time, so there is one condition: the experiment must last more than twice that minimum. In a shorter one a second measurement is needed.

> **One confusion remains.** Suppose the rates involved are not restricted by assumption. Then a lineage that ends and a lineage that permanently loses its readout, along with all its descendants, leave exactly the same trees. Knowing the captured fraction does not help.

> **In one set of films, missing cells ran in families.** In 106 published mouse stem-cell colonies, sisters, cousins and second cousins tended to be captured or missed together, and distance between cells did not explain it. Treating the misses as random gave a termination probability of 0.139, while the films show about 0.098.

| How capture was treated | Estimated termination probability |
|---|---|
| Directly from the films (reference value) | about 0.098 |
| Misses treated as random, captured fraction estimated from the trees | 0.139 |
| Misses treated as random, captured fraction supplied | 0.111 |
| Inherited loss of readout, with the loss rate supplied | 0.104 |

The films cover one cell type, one recorder and 106 colonies. The loss rate in the last row was measured from the same films, so that row is a consistency check and not a validation.

**What is not claimed.** The result does not show that any published estimate is mistaken, that the unread cells were silenced, or that other recorders behave in the same way. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

A founder is born at time $T$ before the end. Lifetimes are independent with density $f$ and survival function $S$; each ends in division with probability $q$ and otherwise in termination, with probability $d=1-q$. Living cells are captured independently with probability $\rho$. The data are the law $Q_T$ of the tree of captured cells, with correct branch lengths, given that it is not empty.

- **Theorem 1.** Let $f>0$ almost everywhere on $(0,T)$ and $S(T)>0$. Two models give the same $Q_T$ if and only if, for some $c>0$, $\tilde\rho=c\rho$, $\tilde q=q/(c+2q(1-c))$ and $\tilde f=(1-R)f+R\,f*\tilde f$ on $(0,T)$ with $R=2q(c-1)/c$, and the new quantities are admissible.
- **Corollary 3.** If $\rho$ is known, or the fraction of founders that leave a captured descendant is known, then $c=1$.
- **Theorem 4.** With a minimum cycle time $a$ the classification is unchanged for $T>2a$. For $a<T\le2a$ the triple $(\rho,q,F(T))$, with $F=1-S$, is free up to one equation, so knowing $\rho$ leaves one free number.
- **Theorem 5.** Within standard clock families (delayed exponential, gamma, Weibull, lognormal, inverse Gaussian) equal tree laws force equal models. With a minimum cycle time $a$ this needs $T>2a$; without one, both clocks must come from the same family. The exponential clock without delay is the exception.
- **Proposition 6.** If a cell of age $u$ terminates at rate $\mu(u)$ and permanently loses its readout, for itself and all descendants, at rate $\lambda(u)$, the law of the captured tree depends on the two only through $\mu+\lambda$. Restricting the rates by assumption can separate them; the assumption then does the work.
- **Proposition 7.** In a related model where mothers keep their age, an explicit pair of non-exponential lifetimes gives the same trees at every horizon.

## Technical account

**Why exactly one number.** Take the true model and describe it wrongly: now and then, count two consecutive cycles with a lost side branch between them as one long cycle. The new clock has some extra-long cycles. It needs fewer terminations, because some have been absorbed, and a higher capture probability to keep the number of visible cells right. If the three changes match, the trees are identical. The theorem says that this is the only way two models can agree. In the worked example, a model with a 12-hour mean cycle, 10% termination and half the cells captured gives the same trees as one with a 13.125-hour mean cycle, 6.25% termination and 52.5% captured. Its clock has a second hump near 24 hours. Films of complete cycles would show the hump; the trees cannot.

**Why a named clock is not a measurement.** Assuming, say, a gamma-shaped clock removes the ambiguity. The information then comes from the assumed shape, because a nearby clock that is not gamma fits equally well with other values. A good fit is not evidence that termination has been measured.

**The films.** The colonies come from a published study that filmed the cells and then read a ten-site recorder in each one. Of 1,883 cells alive in the last frame, 1,453 (77.2%) were in the analysed set. *Excess agreement* is 0 if inclusion is random within a colony and 1 if relatives always share the same fate.

| Relationship | Excess agreement in capture |
|---|---|
| Sisters | 0.55 |
| Cousins | 0.36 |
| Second cousins | 0.16 |
| Third cousins | 0.02 |

Of 898 pairs of living sisters, 773 agreed, against 621.0 expected under random inclusion. The cousin pattern is not a by-product of the sister pattern. Nor is it a matter of location: within 20 pixels of each other, cousins have excess agreement 0.40 and less related cells 0.06.

**A candidate mechanism.** A model in which a lineage loses its readout for good, at a constant rate, fits better than one in which only sisters share their fate, by 32 log-likelihood units. The estimated rate is 0.0031 per hour (95% interval 0.0024 to 0.0041). This is a statistical inference. A slowly varying inherited level of expression would look similar.

**A trap in the captured fraction.** The calibration needs the captured fraction of *all* living cells. In simulations with 10% capture, the fraction computed only from colonies that were seen averaged 0.168. Supplying that figure raised the termination estimate by 0.161, although capture was perfectly independent.

## Evidence, assurance and limitations

- **Proofs.** Complete proofs are in the paper. They were checked internally, including by a separate adversarial reading, and the faults it found were repaired. This is AI-assisted internal checking, not peer review, and nothing is formalised in a proof assistant.
- **Exact checks.** The identities behind Theorem 1, the parameter counts in Theorems 1 and 4 and the worked examples were checked in rational arithmetic on small discrete cases. These check the algebra and do not prove the theorems.
- **Simulations.** Synthetic forests with a known answer, 100 for each scenario, were analysed under several treatments of capture. The right correction depends on how capture really works, and the loss rate has to be known fairly well: half or one and a half times the true rate left about half of the bias.
- **Release replay.** The frozen package was replayed once from a fresh extraction, with the full simulation study run from start to finish. Every result file and figure was identical to the stored copy, byte for byte. The GitHub run on Linux uses a one-minute version of the simulations.
- **Limits of the theory.** Cells are independent, rates do not change during the experiment, and the trees contain no errors. A filter that keeps only trees with many tips is not covered.
- **Limits of the data.** One experiment, one cell type, one recorder and one inclusion rule. The films' own figure of 0.098 ignores unfinished cycles, so it is a reference value and not an exact truth.

## Relationship to earlier work

Chen and Hyrien classified branching processes with the same law of *population size*, and their compounding of lifetimes gives the same change of parameters at the level of counts. What this paper adds is the sampled tree at a single time, the part played by capture, and what calibrates it. Stadler described the corresponding ambiguity for the memoryless clock. Jones, and Mulberry and co-authors, give the tree likelihood used here; the latter analysed the same films with age-dependent models. Heritable silencing of recorder sites is already part of the LAML method of Chu and co-authors.

Alexander, Lambert and Stadler study a model in which species keep their age when they give birth. They prove identifiability for gamma lifetimes and conjecture that the gamma assumption is unnecessary. Proposition 7 gives a pair showing that the conjectured extension does not hold in general. Their gamma theorem is unaffected. No priority claim is made.

Two earlier Evidence Press releases treat what trees of living species can say about diversification rates that change over calendar time: [Conditional sharp partial identification of diversification histories](https://doi.org/10.5281/zenodo.21851319) and [Finite-sample signal uncertainty and sharp partial identification of diversification histories](https://doi.org/10.5281/zenodo.22041054). Here the unknown depends on the *age* of a cell, and the ambiguity is one number and not a whole function.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Laboratories that run lineage-recording experiments | Decide which extra measurement to make before counting how often lineages end; the paper has a table that pairs each ambiguity with a measurement | The kinship pattern was found in one experiment; test for it, do not assume it |
| Developers of tree-based inference methods | An exact statement of what the likelihood can and cannot separate, and a correction for inherited loss when its rate is known | Independent cells, constant rates and correct trees are assumed |
| Readers of studies that report cell death from trees | A question to ask: were ended lineages told apart from unreadable ones, and how? | A recorded ending is not shown to be a death |

## Why the problem matters

Estimates of how often cells die or stop dividing feed into accounts of how organs reach their size and how tumours grow. If unreadable cells are counted as ended lineages, a property of the recorder is mistaken for a property of the tissue. A comparison between two conditions can go wrong in the same way if a treatment changes the recorder. Adding more trees does not help with any of this, because the competing explanations agree on every tree. A modest change in record keeping does: keep the identity of the cells that were not read, and check whether they are related.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. You need a C++17 compiler available as `c++`, and `uv`. From the package folder, in `bash`:

```sh
RUN="uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with matplotlib==3.10.7 python3"
cp -r results shipped_results
cd code
$RUN theory_checks.py
$RUN benchmark.py
$RUN simulations.py
$RUN figures.py
$RUN verify.py ../shipped_results ../results
```

The exact checks take about 20 seconds, the film analysis about three minutes and the simulations 15 to 30 minutes on one core. `simulations.py 5` is a one-minute trial. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- The same kinship test on a second filmed data set with a different recorder.
- Readout intensities for the omitted cells, to separate permanent silencing from a slowly drifting expression level.
- The effect of errors in the reconstructed trees on the one-number ambiguity and its calibration.
- The corresponding classification when only trees with many tips are kept.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper with complete proofs and a design guide for experimenters.
- `code/`: the exact checks, the film analysis, the simulator and likelihood, the figures and a comparison tool.
- `data/`: two tables derived from the filmed colonies (106 genealogies; 1,883 cells).
- `results/` and `figures/`: the stored output quoted in the paper.
- `REVIEW.md`: objections considered and how each was handled; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licence files.

**Licences.** The package carries three. Text, figures and result files are CC0-1.0, and code is MIT. The two tables in `data/` are CC BY: they are derived from Chow and co-authors (2020), [Data for "Imaging cell lineage with a synthetic digital recording system"](https://doi.org/10.22002/D1.1444), version 1.0, CaltechDATA. Please credit that source when reusing them. `LICENSE-DATA.txt` lists the changes made. The original authors have not endorsed this use.
