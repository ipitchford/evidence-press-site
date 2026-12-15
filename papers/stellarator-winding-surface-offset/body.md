## Summary

**The question.** A stellarator is a fusion machine that holds hot plasma with magnetic fields made by twisted coils. A blanket, which absorbs the energy, and a shield must fit between the plasma and the coils. So one of the first things a designer asks of a plasma shape is how much room it leaves. This paper asks what the usual quick answer really measures.

**Two terms.** An *offset* is a surface wrapped around the plasma at the same nominal distance everywhere. A *sheet current* is an idealised, infinitely thin layer of electric current flowing on that surface, standing in for the coils before any coil has been drawn.

**How the quick number is made.** Push the sheet outwards. The farther it goes, the harder its current must work to make the right field. Stop at the last offset where the field is still accurate and the current is nowhere too dense. That offset is quoted as the coil distance.

**Who meets this problem.** Anyone who compares plasma shapes for a stellarator power plant, and anyone who reads a quoted coil distance and wants to know what it promises.

**What this release shows.** It uses the published benchmark of 45 plasma shapes by Kappel, Landreman and Malhotra, all scaled to one size and field.

> **The number is not a ceiling.** For two well-known shapes it is proved that an ideal sheet meeting the same limits can stand farther out.

> **It is not always a distance.** For two of the 45 shapes it is proved that the offset surface crosses itself, so the real gap is smaller than the number.

> **It is roughly predictable.** A simple formula based on a published gradient length, a measure of how quickly the field changes near the plasma edge, had a typical (root mean square) error of about 8 per cent on 47 new designs.

**The main limit.** Ideal sheets are not coils. Nothing here shows that finite coils could reach the larger distances.

| In metres | Precise quasi-axisymmetric shape | Precise quasi-helical shape |
|---|---|---|
| Benchmark offset (published) | 2.875 | 1.796 |
| Offset with the peak current limited directly (computed) | 3.22 | 2.05 |
| Gap of a certified sheet (proved) | more than 3.1625 | more than 2.000 |

The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

All shapes are scaled to minor radius 1.704 m and volume-averaged field 5.865 T. The limits are 10 mT for the root mean square normal field and 17.16 MA/m for the sheet current density.

**Proved with interval arithmetic**

- **Theorem 2.** For benchmark targets 38 and 29 there are smooth embedded sheets with $|K|<17.16$ MA/m everywhere. Their gaps exceed 3.1625 m and 2.000 m, and their RMS normal fields are below 9.500 mT and 8.987 mT.
- **Theorem 4.** At the published offsets, the surfaces of targets 2 and 35 have transverse self-intersections. For target 35 the nominal offset is 2.60911 m and the gap is below 2.55398 m. For target 2 the certified loss is negligible.

**Proved by hand**

- **Proposition 1.** The net poloidal current sets a ceiling on any uniform offset. It explains why target 31, an axisymmetric ITER shape, gains almost nothing.
- **Proposition 3.** If $n_1\cdot(X_2-X_1)>0$ and $h$ exceeds $|X_2-X_1|^2/(2\,n_1\cdot(X_2-X_1))$ for one pair of boundary points, then $h$ is not the gap.

**Computed, not certified**

- Limiting the peak current directly, instead of penalising its mean square, gives a larger offset on all 45 targets. On targets 2 and 44 the larger surface is folded, so the gain there is formal. The median gain is 12 per cent, with quartiles 11 and 14 and range 1 to 23. This is a grid estimate for idealised sheets, and its net bias is unknown.
- The one-length formula, Eq. (3), has RMS relative error 0.076 on the 47 new targets of the primary set. This figure is descriptive.
- Adding a third-order length did not show a reliable improvement, so the two-length formula did not meet the criterion fixed beforehand.

## Technical account

**Why the rule matters.** Fine detail in the plasma shape fades quickly with distance from the current that makes it. A distant sheet must therefore carry large, rapidly varying currents, and these peak in a few small places. The benchmark rule keeps the *average* current low and then checks the peak. It reaches the peak limit while most of the surface is far below it. A rule that limits the peak directly spreads the burden and lets the surface move a little farther.

**What the gain costs.** The least average current that still meets both limits rises by a median 2 per cent for 5 per cent more distance, and by 6 per cent for 10 per cent more.

**Why the 12 per cent is only an estimate.** The limits are imposed at grid points, and the current can exceed them in between. For one target, enforcing the limit on a finer grid cut the gain from 12 to 7 per cent. Using more Fourier modes works the other way. Only the two certified sheets obey the limits at every point.

**When an offset is not a distance.** On a strongly indented shape, points pushed outwards from opposite sides of a hollow can pass one another. The surface then crosses itself. The one-pair test finds this from the plasma boundary alone.

**Predicting the number.** The gradient length is due to Kappel, Landreman and Malhotra. The straight-line formula that turns it into an offset was fitted in this paper to their 45 targets:

$$h\approx-0.189+0.594\,x$$

Here $x$ is the least gradient length on the plasma boundary and $h$ the benchmark offset, both in metres. It holds only at the benchmark size, field and limits.

**The test on new designs.** The formulas and a written protocol were fixed first. The protocol was not registered with an outside body. Then 244 designs were drawn from a public database. Two had no magnetic axis that the search found, and 115 were set aside because the field of their own coils fits the plasma boundary poorly. Of the 127 left, 47 lie within the range of the old targets and form the primary set.

| Error on the 47 new designs | Gradient length only | With the third-order length |
|---|---|---|
| In metres (RMS) | 0.235 | 0.214 |
| Relative (RMS) | 0.076 | 0.116 |

The second length made the error in metres slightly lower, which is not a reliable difference, and the relative error larger. The paper recommends the one-length formula, with a margin: one new design in ten was overestimated by more than 0.33 m.

## Evidence, assurance and limitations

- **What is certified.** Only the two larger gaps and the two self-crossings, by interval arithmetic. These proofs rely on the arithmetic library, the compiler and the agreement of program and text.
- **What is computed.** Everything else about the 45 targets and the new designs is floating point on stated grids.
- **Release replay.** The frozen package was replayed once from a fresh extraction. The quick replay and the full set of certificates passed, and three deliberately altered copies were rejected. The several-hour recomputation of every offset was not run as a single pass. A Linux run on GitHub repeats the quick replay only.
- **Sheets, not coils.** Finite coils add ripple and lose freedom. How much of the gain survives in real coils is open. Forces and cost are not treated.
- **No greatest distance.** The paper shows that the benchmark offset is not a ceiling. Apart from the net-current bound, it does not say where the ceiling is.
- **Selection.** The 47 new designs come from one database and have coils that fit well. Most are quasi-axisymmetric.
- **Internal checking only.** The work is AI-assisted. Nothing has been peer reviewed, and nothing is formalised in a proof assistant.

## Relationship to earlier work

The benchmark and the gradient length are due to Kappel, Landreman and Malhotra (2024). Minimising the field error under a peak-current limit is the formulation of Fu, Paul, Kaptanoglu and Bhattacharjee (2025), who also note that uniform offsets can cross themselves. The offset recipe follows Landreman (2017). Parisi and Suh (2026) fitted a sheet distance to shape numbers, and the paper uses their fit for comparison. This release adds a like-for-like comparison of the two rules, the certificates, two simple tests and a test of fixed formulas on new designs. No priority claim is made.

A related Evidence Press release, [How close is a stellarator computation to an exact equilibrium?](https://doi.org/10.5281/zenodo.25135159), treats a separate question: how far a computed plasma equilibrium is from an exact one. Here the plasma boundary is taken as given.

For the idea behind a gradient length, another release finds [how fast a magnetic field can change at the centre of a ball that contains no magnets or currents](https://doi.org/10.5281/zenodo.25243058). The paper here neither uses nor cites it.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Stellarator designers | Rank plasma shapes by likely blanket room from one equilibrium file, and check that a quoted offset is a true distance | Use the formula to rank, not to accept or reject; it holds at one size, field and set of limits |
| Authors of coil codes | A 45-shape reference for the peak-limited rule | The gains are grid estimates with unknown net bias |
| Readers of reactor studies | Ask which rule, accuracy and current limit lie behind a coil distance | Sheets are idealised and say nothing about finite coils |

## Why the problem matters

Room between plasma and magnets drives the size, and so the cost, of a stellarator power plant. A quick number used to sort designs early can remove good shapes or favour poor ones if it is misread. Knowing that it depends on the recipe, and that it can occasionally overstate the gap, makes it safer to use.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With `uv` and a C and C++ compiler, from the package folder:

```sh
export PY="uv run --no-project --python 3.13 --with numpy==2.5.5 \
  --with scipy==1.18.1 --with pandas==3.1.2 \
  --with matplotlib==3.11.2 --with python-flint==0.9.0 python3"
sh code/replay.sh quick /new/output/dir
sh certificate/run.sh
```

The first takes two to ten minutes and ends with `REPLAY quick PASS`. The second takes roughly five to fifteen minutes and ends with `ALL CERTIFICATES PASS`. Do not use Python's optimised mode. `code/screen.py` reads one vacuum equilibrium file and prints both offsets, the field lengths, the estimates and the clearance limit. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Find out how much of the extra distance survives when the sheet is replaced by filaments or finite coils.
- Prove an upper bound on the attainable distance for a shaped plasma.
- Repeat the comparison at other accuracies, current limits and plasma sizes.

## What is in the evidence package

- `manuscript.pdf` and its sources: the paper with proofs and numerical methods.
- `code/`, `results/` and `figures/`: the programs, every result table and the figures.
- `certificate/`: the interval proofs with inputs and expected output.
- `data/`: compact inputs, the test protocol and its two amendments.
- `REVIEW.md`: objections raised in internal checking and the responses; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS` and `CITATION.cff`.

**Licences.** Text, figures and original data are CC0-1.0 and original code is MIT. Third-party data keep their own terms and are not covered by CC0. The benchmark data and design lists of J. Kappel ([dataset](https://doi.org/10.5281/zenodo.8349409), [supplemental files](https://doi.org/10.5281/zenodo.18726860)) are CC BY 4.0 and were adapted. The [QUASR](https://doi.org/10.5281/zenodo.13717741) design data of A. Giuliani are under the MIT licence. `THIRD-PARTY.md` lists the files, changes and notices. No endorsement by these authors is implied.
