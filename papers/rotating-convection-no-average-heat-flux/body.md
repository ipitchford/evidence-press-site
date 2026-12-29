## Summary

**What it is about.** Warm a layer of fluid from below, cool it from above, and let it rotate. How much heat passes through it on average? In practice one records the heat current for a long time and divides by the time. If one could measure for ever, one would expect the result to settle at a number. This paper describes an exact case in which there is no such number: the running average rises and falls for ever between two different values.

**How can that happen?** The fluid moves in long parallel rolls. For a while the rolls lie in one direction, then rolls in a second direction replace them, then rolls in a third, and then the first direction returns. The order is always the same. Three things come together.

- **The spells grow.** Each spell eventually lasts longer than the one before. The factors tend to three values that recur in turn, all above one and a half. In the paper's example they lie between 3.2 and 6.4.
- **The rolls do not all carry the same heat.** One of the three patterns carries about 8 to 10 per cent less than the other two.
- **The present always counts.** Because the spells grow so fast, the current one makes up a substantial share of the whole time measured so far. So the average is pulled towards the heat current of the present rolls, and later towards that of the next ones.

The average therefore never comes to rest. No chaos is needed for this. The changes follow one another in a completely regular order.

**How large is the effect?** At rest the layer still conducts heat. The motion adds a further part, and all percentages here refer to that part. The average wanders over a range that is more than 2 per cent of it, and about 6 per cent in the example. The answer is the same whether the heat is measured at the lower plate, at the upper plate or throughout the layer. It holds for a whole open set of starting states, which means that a small enough change of the starting state does not matter.

**Where does it apply?** Only extremely close to the point at which the fluid begins to move. There the motion carries little heat compared with conduction. The fluid is idealised: the pattern repeats exactly in the horizontal directions, in a rectangular cell about two roll wavelengths long, and the sides of the cell are finely tuned. There are no side walls and no noise, and disturbances longer than the cell are left out. Any of these may restore a well-defined average. A later paper, [What heat current does a small imperfection select?](https://evidencepress.org/releases/small-imperfection-selects-heat-current/), proves that a typical slight unevenness of the heating restores one. The result shows what the equations allow. It is not a prediction for a laboratory or for the climate.

**What is new.** Two parts were known. Physicists described rolls that replace one another in a rotating layer decades ago, and mathematicians showed that averages along such cycles need not settle in simpler systems of equations. In the most symmetric cell, however, all three rolls have the same width and carry the same heat. There the average heat does settle, although the rolls still take turns. The paper changes the shape of the cell slightly, so that the patterns carry different heat, and gives a proof for the full equations of the fluid. The paper knows of no earlier proof, for these equations or any other convection problem, that the long-time average of the heat transport can fail to exist for an open set of starting states.

**Status.** A computer-assisted proof: written mathematics, together with inequalities that two separately written sets of programs prove with guaranteed bounds. The work is AI-assisted and was checked by AI-assisted adversarial review. No human specialist has read it. The changes made after the last report were not read by a further reader. Not peer reviewed; not formally verified.

## Summary for specialists

Lengths are measured in units of the depth and time in units of the thermal diffusion time. With $\iota=1/\mathrm{Pr}$, $\tau=2\Omega d^2/\nu$ and $T=1-z+\theta$, the equations are

$$\begin{gathered}\iota(u_t+u\cdot\nabla u)+\tau e_z\times u\\ =\Delta u-\nabla p+R\theta e_z,\\ \theta_t+u\cdot\nabla\theta=\Delta\theta+w,\quad\nabla\cdot u=0,\end{gathered}$$

with rigid plates at fixed temperatures and horizontal periodicity. The Rayleigh number is $R=R_*+\mu$, where $R_*=R_c(5,\tau)$ is the neutral value at horizontal wavenumber $5$. Three waves with $q_1+q_2+q_3=0$ have the threshold distances

$$d_i=\frac{R-R_c(|q_i|,\tau)}{\mu}.$$

**Theorem A (heat current in a rectangle).** There is $\mu_0>0$ such that the following holds for all $95\le\tau\le105$, $5\le\mathrm{Pr}<\infty$ and $0<\mu\le\mu_0$. The side lengths with $0.95<d_1<0.96$ and $1.04<d_2=d_3<1.05$ form a nonempty open set. For each such cell there is a nonempty open set of initial states for which the limit points of the running average form one and the same interval $[m_-,m_+]$ for the volume average $1+\langle w\theta\rangle$, for the heat currents through both plates and for the thermal dissipation. Moreover $m_->1$ and

$$\begin{gathered}m_+-m_->6.3\cdot10^{-6}\mu,\\ \frac{m_+-m_-}{m_+-1}>0.0200.\end{gathered}$$

One may take $\mu_0=10^{-600}$, which only shows that the smallness can be made effective.

**Theorem B (switching).** For rigid plates and $0.95\le d_i\le1.05$ three circles of rolls and the connecting orbits between them form a compact set that is asymptotically stable in the full phase space. For an open set of initial states the solution visits the circles in cyclic order for ever, and the ratios of successive durations tend to limits $p_i>3/2$. For a continuous observable that is invariant under horizontal translations and has the value $F_i$ on the $i$-th circle, the limit points of the running average form the union of the three segments between the points

$$V_i=\frac{p_{i-2}p_{i-1}F_i+p_{i-2}F_{i-1}+F_{i-2}}{p_{i-2}p_{i-1}+p_{i-2}+1}.$$

**Theorem C (triangular cells).** The assertions of Theorem A hold for nearly hexagonal cells with three different wavelengths, with the constants $4\cdot10^{-6}\mu$ and $0.0152$.

**Theorem D (further cases).** The same holds for vanishing inertia, at a local minimum of the neutral curve for $\tau=100$, and for stress-free plates. For stress-free plates the set of rolls and connections attracts only states without mean horizontal motion. For other states it is stable but not attracting, and the statements on the heat current still hold. For stress-free plates and rectangles the theorem needs $\tau<\tau_\times=103.936129\ldots$, with a range of $\mu$ that shrinks towards $\tau_\times$. **Proposition 1.1** shows that beyond this value the set of rolls and connections is not stable.

**The example.** For $\mathrm{Pr}=10$, $\tau=100$ and $d=(0.955,1.045,1.045)$ the fraction in Theorem A tends to a number between $0.0604167$ and $0.0604168$ as $\mu\to0$.

**Not claimed.** For each $\mu$ the cell is chosen first, and then time tends to infinity. No fixed cell satisfies the conditions for all small $\mu$. Stability is stability within the periodic cell. Instantaneous values, upper and lower limits, and averages with respect to an invariant probability measure keep their meaning.

## Technical account

**Neutral waves (Sections 2 and 3).** The linear problem at one wavenumber and the cubic interaction coefficients reduce to ordinary differential equations across the layer. The proof needs strict inequalities for them, on the whole range of $\tau$ and $\mathrm{Pr}$. They are proved in interval arithmetic by two methods: trial functions with bounded residuals, and exact exponentials.

**Reduction (Sections 4 to 6).** All other modes decay at a uniform rate. In a rectangle there are many additional modes that are not sums of the three waves, and some of them are only slightly more stable than the rolls. An attracting six-dimensional invariant graph remains. On it the scaled amplitudes satisfy

$$\begin{gathered}\dot z_i=z_i\,(d_i-|z_i|^2-b|z_{i-1}|^2\\ -c|z_{i+1}|^2)+\text{small terms},\end{gathered}$$

with $b<1<c$.

**What protects the connections (Section 7).** A horizontal translation combined with the exchange of the two plates changes the sign of any single amplitude. This keeps the planes $z_i=0$ invariant. It does not need equal wavelengths, so the cell can be distorted without breaking the cycle.

**Long visits (Sections 8 and 9).** Estimates near the circles of rolls, uniform in all phases, give the ratios of successive durations and the exact set of limit points. In every rectangle two of the three heat currents are exactly equal. In the cells of Theorem A the third is smaller. Conservation of heat then shows that the averages at the two plates, in the volume and for the dissipation have the same limit points.

**Explicit range (Appendix A).** All constants are followed through the proof to the range $\mu\le10^{-600}$.

## Evidence, assurance and limitations

- **What the claim rests on.** Written mathematics, and inequalities proved in interval arithmetic. Two sets of programs were written separately, with different methods and no common code. Both use the library Arb/FLINT for the arithmetic, so a fault in that library could affect both. No program checks the analysis, and nothing has been formalised in a proof assistant.
- **Tests that can fail.** The programs are also applied to 27 control cases, in which a statement is false, data have been changed on purpose or an enclosure is deliberately too coarse. Every one has to be refused.
- **Review.** An AI-assisted adversarial reviewer checked the proof for nearly hexagonal cells before the paper was written and found no outstanding gap in the main result. A second check proved the inequalities again with new programs, those for rectangles included. A reader with no part in the work then read the complete paper, found every theorem supported and recommended minor revision. The author made all requested changes. They include longer arguments for Proposition 1.1, Lemma 10.1 and parts of Appendix A, and they were not read by a further reader. No human specialist has read the work. Not peer reviewed; not formally verified.
- **Limitations.** Extremely close to the onset of motion; a finely tuned periodic cell; no side walls, no noise, no disturbances longer than the cell; starting states near the cycle.
- **The picture** at the top of this page is a computed illustration from the leading-order equations for the three rolls. It is not part of the proof.

## Relationship to earlier work

**The switching of rolls was known.** Küppers and Lortz (1969) showed that rolls in a rotating layer can be unstable to rolls in another direction. Busse and Heikes (1980) described the cyclic replacement of three patterns. Goldstein, Knobloch and Silber (1992) derived the amplitude equations on the hexagonal lattice and showed the connections. For rigid plates the coefficients that give a stable cycle were computed in the thesis of Clune (1993), according to the survey of Krupa (1997). Chossat, Krupa, Melbourne and Scheel (1999) start from the attracting cycle for stress-free plates in their study of dynamos.

**The averages were known in simpler systems.** Gaunersdorfer (1992) proved that averages along orbits approaching such a cycle do not converge and that their limit points form a polygon. Takens (1994) studied this further. Labouriau and Rodrigues (2017) prove it for open sets of data in three-dimensional differential equations. Krupa's survey contains both the statement on averages and the cycle in rotating convection, though it does not combine them.

**The mean heat transport.** Doering and Constantin (2001) define it as a limit and allow for the case that the limit does not exist. The present example shows that this care is needed: a compact attractor does not guarantee in general that the average exists. The result is consistent with theorems in which averages do converge, such as those with respect to an invariant measure.

**What is added.** Unequal wavelengths, which make the switching rolls carry different heat while the connections stay protected; and a proof in the full equations, with all phases and all Fourier modes of a rectangle, and with explicit inequalities for rigid plates.

**How the comparison was made.** Searches on 29 December 2026 (arXiv listings, OpenAlex, Semantic Scholar, DataCite, GitHub and the web) found no rival proof. They have a limited scope, and zbMATH and MathSciNet were not searched. Clune's thesis has not been read and is credited through Krupa's survey. Of the article by Clune and Knobloch (1993) only the abstract was read. The record in the package lists the queries that bear on the claims, each with its date, time and service.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed ten phrases as search queries that had not been sent. The statements on dates, on reading and on the first review are also more exact now. The mathematics is unchanged: the theorems, the proofs and the programs are the same.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of convection and heat transport | An example in which the long-time mean does not exist, so that upper and lower limits are needed | Extremely close to onset, in a tuned periodic cell |
| Researchers in dynamical systems | A cycle with non-convergent averages, for an open set of data in the phase space of a fluid equation | The cycle is protected by exact periodicity and equal plates |
| Users of long-time averages in models | A reminder that a compact attractor alone does not guarantee an average | No statement about turbulent flow or climate models |
| Teachers | A regular mechanism, without chaos, by which an average fails to settle | The picture shows the leading-order equations |

## Why the problem matters

The heat carried through a layer of fluid, measured over a long time, is the central quantity in the study of convection. It is usually taken for granted that this average exists. Careful authors have avoided the assumption, because no theorem supplies it. This paper shows that the caution is justified. There are rotating layers in which the average does not exist, for a whole open set of starting states, and the reason is simple enough to explain in a few sentences.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25756939](https://doi.org/10.5281/zenodo.25756939)) or the GitHub release, download these files into one folder:

- `rotating-convection-no-average-heat-flux.zip`: the paper with its source, the programs with their output, and the documentation
- `rotating-convection-no-average-heat-flux.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.13, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q rotating-convection-no-average-heat-flux.zip -d convection
cd convection
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install python-flint==0.9.0
../env/bin/python -I -B short_check.py ../short-run
../env/bin/python -B package/run.py ../full-run --workers 2
```

Both digest checks must report `OK` for every file. `short_check.py` runs fifteen of the sixteen programs in about two minutes and ends with `SHORT CHECK PASSED`. `package/run.py` runs all sixteen, which takes about 25 minutes, and ends with `ALL PROGRAMS PASSED`. Both compare the output with the recorded one and must end with exit status 0.

The automatic check on GitHub runs the fifteen short programs on Linux. It leaves out the long one, which proves the inequalities for rigid plates a second time. The programs prove inequalities. The rest of the proof has to be read.

## The most valuable next projects

- Decide whether the switching survives in a cell many wavelengths long, where more disturbances can act.
- Find the effect of weak noise or of side walls, which may keep the spells bounded and restore the average.
- Look for a fixed cell and a moderate Rayleigh number with the same behaviour.
- Read Clune's thesis of 1993 and compare it with the results for rigid plates.
- Prove the inequalities again with another library for interval arithmetic.
- A check by specialists in dynamical systems and in the equations of convection, above all of Sections 5, 6 and 8.

## What is in the evidence package

One ZIP file, `rotating-convection-no-average-heat-flux.zip`, contains:

- `paper/`: the 46-page paper with its LaTeX source, figure and bibliography.
- `package/`: the two sets of programs, their recorded output, and the program that draws the figure.
- `short_check.py`: runs fifteen of the sixteen programs again and compares the output with the recorded one.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
