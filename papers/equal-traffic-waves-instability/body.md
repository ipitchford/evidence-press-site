## Summary

**What is a stop-and-go wave?** On a busy road a jam can appear without any accident and then travel backwards through the traffic. A driver brakes hard at the back of it, speeds up gradually, and soon meets the next one. This paper studies a row of such jams that are all exactly alike.

**The question.** Can a row of equal jams last, or do neighbouring jams disturb each other until the pattern changes?

**How neighbours disturb each other.** Two neighbouring jams share a boundary. If the boundary moves a little, one jam becomes longer and the next becomes shorter. In an unstable row this exchange feeds on itself: one jam grows, the next shrinks, the one after that grows, and so on in alternation.

**The answer in the middle range.** The paper works with a standard traffic model whose speed laws were calibrated by Ramadan, Rosales and Seibold. In a middle range of densities there is one sharp length. Below it, the alternating disturbance grows. At that length and above it, no disturbance of the type studied grows, however long the jams are and whatever the shift between neighbours.

**One example with numbers.** For a wave labelled by the density 200/3 (about 66.67) vehicles per kilometre, the sharp length lies between 83.47 and 83.50 metres from one jam to the next.

**The answer elsewhere.** At lower densities the alternating disturbance grows at every length. At higher densities short waves are again unstable, and so are all sufficiently long ones, for a different reason: ripples grow in the long stretch between two jams.

**What the density means.** Each wave is labelled by its sonic density. This is the density at one special point inside the wave, where a small signal travels exactly with the wave. It is not the average density of the road.

**What it does not say.** "No growing disturbance" is a statement about small disturbances in a linearised model. It does not mean that a disturbed row returns to equal jams, and the paper gives an example in which it need not. The model treats traffic as a fluid, and the shortest waves hold only a few vehicles.

**Status.** A mathematical proof, in which a finite list of inequalities is checked by computer with guaranteed error bounds. The checks of the work were AI-assisted, and no review by a human specialist is recorded. Not peer reviewed; not formally verified.

## Summary for specialists

The model is the inhomogeneous Aw–Rascle–Zhang system with relaxation, in Lagrangian variables,

$$\begin{gathered}v_t-u_x=0,\\ (u+h(v))_t=U(v)-u,\end{gathered}$$

with spacing $v$, speed $u$, and the desired speed $U$ and hesitation $h$ calibrated by Ramadan, Rosales and Seibold. A train is a succession of copies of one smooth profile, each closed by a shock. It is labelled by its sonic density $\rho_s$ and by the road length of one wave. The linearised problem has freely moving shocks. A regular mode is $e^{\lambda t}$ times a profile that is square integrable with its first derivative on each wave, with a phase shift $\zeta$, $|\zeta|=1$, from one copy to the next. Alternation is $\zeta=-1$. It is available on an infinite train and on a ring with an **even** number of copies.

| Sonic density, vehicles/km | Result |
|---|---|
| above 31.5107…, up to and including 51.98925… | A real alternating mode grows at every length (Theorem B) |
| above 51.98925…, up to and including 66.89003987… | Exactly one switch length. Below it a real alternating mode grows. At it and above it no regular mode grows, at any phase and with no upper limit on the length (Theorem A) |
| above 66.89003987…, below 86.2321… | A real alternating mode grows below a switch length. All sufficiently long waves have growing oscillations at every phase (Theorem C) |

At sonic spacing $s=2$, that is $\rho_s=200/3$ vehicles/km, the switch lies between 83.47 and 83.50 metres.

**Theorem D, short waves.** For general laws, every phase except $\zeta=1$ has a growing mode when the wave is short enough. At $\zeta=1$, where every copy receives the same disturbance, there is no growing regular mode. Growth is fastest at exact alternation.

**Theorem E, other laws.** The sign of one number, the chord value $A_0$, gives the parity of the number of growing real alternating modes. There is a simple criterion for instability at every length. The natural rule that would predict stability of long trains from two signs is false, by a counterexample.

**Theorem F, nonlinear departure.** If a ring admits a growing regular mode, some arbitrarily small perturbations with the same road length and number of vehicles depart from every translate of the train by a fixed amount.

**Theorem G, unequal trains.** For one spectrally stable wave of about 117 metres, unequal travelling trains exist arbitrarily close to the equal one, with the same road length and number of vehicles. The equal train therefore does not attract all nearby states.

## Technical account

**Moving shocks (Section 3).** Each shock is allowed to move. The two shock conditions then give a determinant whose zeros are the modes. This method is due to Johnson, Noble, Rodrigues, Yang and Zumbrun, who developed it for water waves on a slope.

**The sign test (Section 4).** At the alternating phase the determinant is real for real $\lambda$. Its sign at zero is that of $A_0$, the height of a chord of an explicit curve, and its sign for large $\lambda$ is fixed. A positive $A_0$ forces a growing mode.

**The middle range (Sections 5 to 8).** To exclude all growth, the paper compares two quadratic quantities, one on each side of the sonic point, for all frequencies at once. What remains are real inequalities in the density and in the position along the wave. Interval arithmetic checks them on finitely many boxes that cover the whole range. No grid of frequencies is used. A second program with different formulas and subdivisions reaches the same conclusion.

**The edges (Section 9).** At the lower edge the switch length tends to infinity. At the upper edge the nearly uniform tail of a long wave begins to amplify ripples.

**Comparison with simulations (Section 13).** Ramadan, Rosales and Seibold simulated four equal waves on a ring and recorded which rows survived. The paper uses 316 markers read from a figure in Ramadan's thesis; the readings are its own measurements, not the authors' data. Below 66.89 vehicles/km all 65 readable markers agree with the theorems. Above it only 116 of 251 match the numerical diagram. The paper discusses two possible contributions, the form of the noise in the simulations and the temporary amplification of ripples. They do not explain all of the difference.

## Evidence, assurance and limitations

- **What the claim rests on.** A written proof, and finitely many inequalities verified in interval arithmetic by two programs. Both programs use the same lemmas and the same arithmetic library. No program checks the written argument, and nothing has been formalised in a proof assistant.
- **Review.** AI-assisted checks. The proofs were checked in separate parts by readers who did not write them, and the middle-range theorem by two of them; one wrote its own interval program and one looked for counterexamples numerically. One further reader with no part in the work read the complete 37-page draft, found no gap in the mathematics, found one endpoint statement wrong as printed, and asked for listed changes; the author made them. No reader has read the changed version. Not peer reviewed; not formally verified.
- **Spectral, not nonlinear, stability.** "No growing regular mode" concerns the linearised equations. It is not a proof that a disturbed train returns, or that it tolerates noise.
- **Sonic density.** All densities on this page are sonic densities. They are never road averages.
- **Even numbers of waves.** A ring can carry a perfectly alternating disturbance only if the number of copies is even.
- **The upper edge.** Above 66.89 vehicles/km the length at which long waves lose stability is a numerical estimate, partly an extrapolation. It is not proved.
- **Few vehicles.** At the switch length for sonic density 200/3 a wave holds about 4.9 vehicles. The results are statements about the equations.
- **Equal waves only.** The paper does not predict how many jams remain in the end, or which jams merge.
- **The picture** at the top of this page is an illustration. It is not part of the proof.

## Relationship to earlier work

**Traffic.** Ramadan, Rosales and Seibold (2020) posed the question, calibrated the laws and ran the simulations. They argued that short and long waves should both be unstable, and they saw and named the two mechanisms, merging and splitting. The band in which every length is unstable was already visible in their figure. The contribution here is the proof, with the sharp edges. Their linear analysis covers disturbances that repeat in every wave, and they name the case of several moving shocks as a problem for later work. Greenberg reported simulations of a related model in which several shocks on a ring eventually leave one.

**Water waves on a slope.** Johnson, Noble, Rodrigues, Yang and Zumbrun (2019) introduced the determinant with moving shocks and proved a parity test at the alternating phase for the Saint-Venant equations. Balmforth and Mandre (2004) computed period-doubled instability, and the pattern of unstable short, stable intermediate and unstable very long trains.

**Short waves.** Jin and Katsoulakis (2000) derived a scalar equation for weakly nonlinear waves. Its growth coefficient, evaluated for this model, is the short-wave limit found here.

**Scalar equations.** Sinestrari (1997) proved that convergence to a discontinuous travelling wave is exceptional for scalar balance laws, and described waves with unequally spaced jumps. Duchêne and Rodrigues (2022) proved spectral and nonlinear results for scalar periodic waves with shocks.

**How the comparison was made.** Searches on 29 December 2026 (the web, OpenAlex, DataCite, Crossref, GitHub and recent arXiv listings) found no earlier proof. They have a limited scope, and zbMATH was not searched. Two sources were read in full, most others in part, some only as an abstract or first page, and one cited paper was not read. The file `search-record.md` in the package lists the queries and says how far each source was read.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Traffic-flow modellers | A proved reference for which equal jam patterns can persist in a calibrated model, and a warning that one jam on a ring cannot show the alternating instability | Sonic density, not road average; a continuum model |
| Authors of simulations | Exact thresholds and growth rates to test codes with several moving shocks, and a reason to use noise that differs from wave to wave | Above 66.89 vehicles/km the theorem does not settle the outcome of noisy runs |
| Analysts of hyperbolic balance laws | A proof that excludes growing modes at every phase and every length above a threshold for a system with moving shocks | Spectral statement; nonlinear stability is open |
| Readers interested in computer-assisted proofs | A case in which a spectral problem with infinitely many frequencies is reduced to finitely many real inequalities | The programs verify the inequalities, not the reduction |

## Why the problem matters

Stop-and-go waves cost drivers time and fuel. Continuum models reproduce them, but a model that has such a wave as a solution does not yet say whether a row of them can last. Merging and splitting depend on how neighbouring jams act on each other, and a study of one jam by itself misses this. The paper settles the linearised question for one calibrated model over a full range of densities, and shows where the simple picture stops.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25768610](https://doi.org/10.5281/zenodo.25768610)) or the GitHub release, download these files into one folder:

- `equal-traffic-waves-instability.zip`: the paper with its source, the programs with their recorded output, the numerical data and the documentation
- `equal-traffic-waves-instability.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.13 or later, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q equal-traffic-waves-instability.zip -d waves
cd waves
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install python-flint==0.9.0
../env/bin/python -B replay.py
```

Both digest checks must report `OK` for every file. The replay takes about five minutes on one processor core. It runs every computation used in a proof on a copy of the programs, compares the output with the recorded output, and ends with `ALL PASS`. The automatic check on GitHub does the same on Linux.

The numerical experiments are separate, and no theorem uses them. `sh code/run.sh all` repeats most of them on macOS.

## The most valuable next projects

- Prove where long waves lose stability at sonic densities between 66.89 and 86.23 vehicles/km, and whether the stable lengths form one interval.
- Decide whether the family of unequal trains attracts nearby states in the middle range.
- Explain quantitatively why noisy trains split at higher densities.
- Test whether chains of individual vehicles show the same alternation at the same lengths.
- A check by specialists in hyperbolic balance laws, above all of Sections 3 to 8.

## What is in the evidence package

One ZIP file, `equal-traffic-waves-instability.zip`, contains:

- `paper.pdf`, `paper.tex`, `refs.bib`, `figures/`: the 38-page paper with its source.
- `code/`: the programs used in the proofs, the numerical experiments with their data, and the recorded output.
- `replay.py`: repeats the proof computations and compares them with the record.
- `search-record.md`: the literature queries and what was read.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Text, figures, data and recorded output are CC0-1.0, the programs are under the MIT licence (`code/LICENSE`), and the fonts embedded in the PDF keep their own licences.
