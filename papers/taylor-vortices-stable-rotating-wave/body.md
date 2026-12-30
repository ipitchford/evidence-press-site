## Summary

**The flow.** Fluid fills the gap between two upright cylinders, one inside the other. The outer cylinder stands still and the inner one turns. At low speed the fluid simply goes round. At a higher speed it arranges itself into a stack of rings, each one a rolling vortex. At a higher speed still, the rings carry a ripple that travels round the cylinder.

**What was known.** G. I. Taylor explained the rings in 1923 and observed them in the laboratory. The ripple has been seen in many experiments and computed many times. Computations close to the geometry studied here find the same ripple, with one wave round the circumference.

**Why a proof adds something.** Finding a ripple that neither grows nor fades leaves two questions open. Another disturbance might already have grown at a lower speed. And the rippled flow might itself be unstable, so that the fluid would not settle into it.

**What is proved.** For one geometry and one repeating height, the paper follows the flow through both changes. Circular flow is stable up to a precisely located speed. Rings appear there and stay stable up to a second located speed. At that point one ripple starts to grow, ahead of every other disturbance of the same height. Just above it there is a rippled flow that turns steadily and draws nearby flows towards it.

**The limits.** The radii are 4 and 5 in units of the gap. The pattern repeats at one fixed height, and there are no end walls. Disturbances must be small, and how small depends on the speed. Disturbances longer than the repeating height are not covered. The paper gives no definite range of speeds for the rippled flow.

**Status.** A mathematical proof in which a computer verified many inequalities with guaranteed bounds. The checks of the work were AI-assisted. Not peer reviewed; not formalised in a proof assistant.

## Summary for specialists

The setting is the incompressible Navier–Stokes system

$$\begin{gathered}U_t=\Delta U-R(U\cdot\nabla)U-\nabla p,\\ \nabla\cdot U=0,\quad U|_{r=4}=e_\theta,\quad U|_{r=5}=0\end{gathered}$$

in $4<r<5$, periodic in $z$ with wavenumber $k=3.13$. Here $R$ is inner wall speed times gap over viscosity. There is no mean axial pressure gradient, and the axial flux is free. Disturbances are divergence-free $H^1$ fields of the same axial period.

- (a) **Circular flow.** Locally exponentially stable for $0<R<R_c$, where $R_c$ is 94.7336572453157816…, enclosed to within $4\cdot10^{-19}$.
- (b) **Rings.** A supercritical branch of steady axisymmetric rings, analytic in $\sqrt{R-R_c}$ at birth and continued to $R=110.5$.
- (c) **Stability of the rings.** Locally exponentially stable up to axial translation for $R_c<R<R_*$, where $R_*$ is 110.2439920642003…, enclosed to within $8\cdot10^{-15}$. One simple pair with azimuthal number $\pm1$ crosses there. Unstable for $R_*<R\le110.5$.
- (d) **Rotating wave.** For $R$ close enough above $R_*$, a wave with shift-and-reflect symmetry. It is locally orbitally exponentially stable, with asymptotic phases. Its limiting angular speed is 0.435470318017176… of the inner cylinder’s.

**All modes compete.** Every azimuthal number, both reflection classes and every harmonic of the axial period enter the stability tests.

**At the thresholds.** No nonlinear stability is asserted at $R_c$ or $R_*$, and no basin of uniform size is claimed on passing through them.

## Technical account

**From spectrum to flow (Sections 2 and 3).** A linear count and the sign of one cubic coefficient give stability, instability and the rotating wave. The reduction keeps both neutral directions, rotation and axial shift, and proves convergence to a wave with definite limiting phases.

**Counting modes (Sections 4 and 5).** A quadratic form that decreases along the linear flow gives the number of growing modes, with multiplicity. Finite matrices carry the low modes, and written estimates control all the others.

**Birth of the rings (Section 6).** The steady equation is divided by the amplitude, which removes circular flow as a solution. The slow eigenvalue of the young rings is then found from a scalar equation.

**The long stretch (Section 7).** Up to $R=110$ the rings are followed along one branch. A nearly neutral mode prevents a simple positive test. One of its moments is left free and is controlled by an adjoint equation.

**The crossing (Sections 8 to 10).** On $110\le R\le110.5$ the travelling mode is isolated as a pole of the resolvent. Its crossing speed, its frequency and the cubic coefficient are enclosed at the true crossing. The real part of the coefficient lies between −0.1189531 and −0.1189527. The negative sign makes the wave stable.

**What the computer does (Section 12).** Floating-point searches propose trial fields and matrices. Ball arithmetic then tests the inequalities. The programs do not check the written arguments.

## Evidence, assurance and limitations

- **What the claim rests on.** Written proofs, and finitely many inequalities verified in ball arithmetic.
- **Review.** Proofs and programs were checked by separate AI-assisted recomputation, including separate floating-point solvers. An AI-assisted reader read the complete paper, found no gap in the argument, and asked for changes of wording, notation and rounding, which were made. No human specialist review is recorded. Not peer reviewed. Not formalised in a proof assistant.
- **One cell.** One radius ratio, one repeating height and an outer wall at rest. Other geometries can behave differently.
- **Long waves.** Disturbances longer than the repeating height could act sooner. The paper does not treat them.
- **No end walls.** Real cylinders have ends, and ends can change which ripple is chosen. Edwards, Beane and Varma predicted three waves for a finite column with a different radius ratio and observed four.
- **Small disturbances.** The stability statements are local. The allowed size depends on the speed and is not given as a number.
- **No range for the ripple.** The rotating wave is proved to exist and to be stable for all speeds close enough above the second threshold. The paper gives no lower bound on how far this extends.
- **The picture** at the top of this page is an illustration. The ripple is drawn larger than at birth so that its shape can be seen.

## Relationship to earlier work

**The rings.** Taylor (1923) computed and observed their onset. Velte, Iudovich, and Ivanilov and Iakovlev proved in 1966 that steady rings branch off from circular flow. Ovchinnikova and Iudovich gave a conditional criterion for stable rings in 1968 and in 1974 a proof for axisymmetric flow in narrow gaps with nearly equal rotation. Nishida, Yoshihara, Kumagai and Teramoto used computer-assisted methods for this transition in 2000, with examples at the same radius ratio and almost the same wavenumber. For cylinders turning the same way, they left open whether any other eigenvalue crosses earlier.

**The passage to a rotating wave.** Chossat and Iooss, and Iooss, showed how a crossing pair of eigenvalues and the sign of a cubic coefficient lead to a stable rotating wave. Their results take the spectrum as a hypothesis. Schneider proved stability of rings near onset in an infinite cylinder, again under assumptions on the spectrum. The present paper verifies such hypotheses for one flow.

**Computations of the ripple.** Jones, Marcus, and Edwards, Beane and Varma computed the onset of the ripple and the waves beyond it. Jones worked at the same axial wavenumber and found one wave round the circumference leading for radius ratios above 0.8. Antonijoan and Sánchez, and Lin, Chen and Chen, found the same at ratio 0.8032 among the disturbances they examined. So the order of events was known numerically. The proof covers every azimuthal number.

**Method.** The estimates belong to a line of computer-assisted work by Plum, Watanabe, Nagatou, Nakao, Arioli, Koch, and Hou, Wang and Yang. The mode count is a steady form of an idea that Cadiot used for periodic orbits in December 2026.

**How the comparison was made.** Searches on 30 December 2026 covered the web, zbMATH Open, OpenAlex and GitHub. A search of the mathematical and fluid mechanics literature through December 2026, with incomplete coverage of theses and older reports, located no verification of both transitions and the intervening stability for this cell. Most hits were judged by title and excerpt. Section 1.3 of the paper gives the details, and `search-record.md` in the package lists the queries.

**A related release.** [When a rotating wave begins to meander](https://evidencepress.org/releases/spiral-wave-meandering-onset/) follows a related route to a rotating state in a different equation, a model of an excitable medium.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| Authors of flow solvers | Two thresholds and a wave speed with guaranteed digits, as test values for a steady branch and its linearisation | The values hold for a periodic cell with radius ratio 0.8 and wavenumber 3.13 |
| Mathematicians who study fluid stability | A flow for which the spectral hypotheses of the bifurcation theory are verified through two successive transitions | Only disturbances of the same axial period are covered |
| Experimenters with rotating cylinders | A list of what the small solutions should do near each threshold | End walls and long waves are absent from the proof |
| Readers interested in computer-assisted proofs | A way to count growing modes on a steady flow that varies with a parameter | The written estimates are not checked by a program |

## Why the problem matters

Flow between rotating cylinders is a standard example of how a fluid becomes more complicated step by step. The usual account says that a simple flow gives way to rings, and the rings to a travelling ripple. Theory says what follows if the spectrum behaves in the expected way, and computation says that it does. This paper joins the two for one cell, from circular flow through the rings to the stable ripple.

**What would count against it.** In a calculation or experiment that reproduces this cell, the strength of the rings should grow like $\sqrt{R-R_c}$ from about 94.7337. At about 110.244 one travelling wave should be born continuously, turning at about 0.4355 of the inner cylinder's speed. A resolved jump on the small branch would contradict the result. So would an earlier crossing by a different number of waves, or a different limiting speed under the same conditions. A finite rate of speeding up, larger disturbances or a distant branch of solutions would complicate such a test.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25801638](https://doi.org/10.5281/zenodo.25801638)) or the GitHub release, download these files into one folder:

- `taylor-vortices-stable-rotating-wave.zip`: the paper with its source, the programs with their recorded output, and the documentation
- `taylor-vortices-stable-rotating-wave.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the files above

Then, with Python 3.14.7, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q taylor-vortices-stable-rotating-wave.zip -d rings
python3.14 -m venv env
env/bin/pip install -r rings/requirements.txt
cd rings/verification
../../env/bin/python -O -B verify.py quick ../../quick-output
```

The digest check must report `OK` for both files. Quick mode takes about 2 minutes and ends with `PASS QUICK (NOT A PROOF)` and the time. It covers digests, versions, operator signs, altered inputs that must be rejected, and a selection of the spectral tests. It does not prove the theorem.

To run the entire numerical part, replace `quick` by `full` and choose a new output folder. This takes 10 to 15 minutes on a recent laptop with three processes and ends with `PASS FULL` and the time. The programs stop if a version differs. The automatic check on GitHub runs the quick mode on Linux.

## The most valuable next projects

- Allow disturbances longer than the repeating height, and find out whether one of them acts sooner.
- Verify one rippled flow at a definite speed above the threshold, together with its stability.
- Follow both thresholds as the radius ratio and the repeating height change.
- Treat a column with end walls.
- Study the next change, when the travelling ripple itself loses stability.

## What is in the evidence package

- `paper/`: the 36-page paper with its source, bibliography, figures and the data behind the figures.
- `verification/`: the programs, integer coefficient data, recorded output, and an index that ties each numerical claim to a program and a line of output.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what; the claims and what is not claimed; how the files were made; the environment and the runs; a guide for automated readers.
- `README.md`, `requirements.txt`, `CITATION.cff`, `.zenodo.json`, `.gitignore`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything, the programs included, is CC0-1.0; the fonts embedded in the PDF files keep their own licences.
