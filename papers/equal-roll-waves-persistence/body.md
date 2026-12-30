## Summary

**What is a roll wave?** Rain running down a steep road rarely stays an even sheet. It gathers into small surges that follow one another downhill, each with a steep front on its downhill side. Behind the front, uphill, the depth falls away smoothly to the next surge. The same pattern, much larger, runs down dam spillways and lined mountain channels. The surges are called roll waves.

**The question.** Suppose the surges are all alike and evenly spaced. If each is slightly disturbed, does the train last, or does the pattern change?

**The answer.** Evenly spaced surges last only if they are neither too close together nor too far apart. This paper proves it for a standard model of a steep channel, over a wide range of flow speeds.

**Too close.** Neighbouring surges then disturb each other in alternation. One gap closes a little while the next one opens, then the next closes, and so on along the train. The difference feeds on itself and grows.

**Too far apart.** A different trouble appears. A disturbance that swings back and forth as it travels along the train begins to grow. Once this has started, making the surges longer does not help: no longer wave is stable again.

**In between.** In a range of flow speeds there is exactly one unbroken interval of stable waves. The paper gives an exact formula that decides its lower end.

**One example.** At Froude number 4 the longest stable surge is about 5.46 times as long as the shortest. The Froude number compares the speed of the flow with the speed of waves on its surface. Roll waves of this model exist when it is above 2.

**What was known.** Both ends of the interval had already been found by computer calculation. What is new is a proof.

**What it does not say.** "Stable" here means that no small disturbance grows in the linearised equations, with everything uniform across the channel. It is not a promise about large disturbances. Published computations find that sideways disturbances can break up roll waves, so a wave called stable here may be unstable in a wide channel.

**Status.** A mathematical proof, with many inequalities checked by computer with guaranteed error bounds. The checks of the work were AI-assisted, and no review by a human specialist is recorded. Not peer reviewed; not formally verified.

## Summary for specialists

The model is the inviscid Saint-Venant system with Chézy drag in one space dimension,

$$\begin{gathered}H_t+Q_x=0,\\ Q_t+\Bigl(\frac{Q^2}{H}+\frac{H^2}{2F^2}\Bigr)_x=H-\frac{|Q|Q}{H^2},\end{gathered}$$

with depth $H$, discharge $Q$ and Froude number $F$ of the uniform flow. Its periodic waves with one front per period were constructed by Dressler in 1949. For each $F>2$ they form one family, up to scale, with amplitude $f\in(0,1)$: $f\to0$ gives infinitely small waves and $f\to1$ infinitely long ones. The linearised problem has freely moving fronts and a phase $\zeta$, $|\zeta|=1$, from one wave to the next. A wave is spectrally stable if there is no spectrum with positive real part at any phase.

| Range | Result |
|---|---|
| every $F>2$ | An explicit function $C$ of the wave has exactly one zero $f_I(F)$. For $f<f_I$ a real mode with $\zeta=-1$ grows (Theorem A) |
| $2<F\le\frac92$, $f\le1-\frac{2}{5F}$ | Spectrally stable if and only if $f\ge f_I$ (Theorem A) |
| every $F>2$, every wave | The high-frequency index lies strictly between 0 and 1 (Theorem B) |
| $2.73381852\ldots\le F\le6.30545\ldots$ | Spectrally stable if and only if $f_I\le f\le f_*$. For every $f>f_*$ there is a growing mode (Theorem C) |
| $F=4$ | $f_I=0.8734281946\ldots$ and $f_*=0.9999805594\ldots$ (Theorem D) |

**The lower edge.** On the edge itself the wave is still stable. As $F\downarrow2$, $f_I\to1/\sqrt2$, and the wavelength there tends to $2\log(1+\sqrt2)\approx1.763$ sonic depths. The limit $1-2/(5F)$ in the second row is a limit of the proof and not an edge of stability.

**The upper edge.** At $f_*$ one pair $\pm i\omega_*$ reaches the imaginary axis, each member at one phase, and crosses with positive speed. At some Froude number between $2.7338185$ and $2.7338389$ two such pairs, with different frequencies, arrive together. The upper end of the range is the fraction $1557504/247009$.

**High frequencies.** Since the index is below one, all growing spectrum is bounded for each wave. The linear damping estimate of Rodrigues and Zumbrun then holds without its spectral hypothesis. Damping of this kind bounds high derivatives by low ones and does not give decay.

**Slow modulations.** In the range of the second row, and strictly above the edge, every eigenvalue at phase $e^{i\theta}$ satisfies $\operatorname{Re}\lambda\le-\kappa\theta^2$ with a constant $\kappa>0$ that depends on the wave (Corollary 2.1). This concerns the zeros of the determinant with the factor $\lambda$ removed.

## Technical account

**Two scalar functions (Section 3).** Each front is allowed to move. The spectral problem then reduces to an equation $D_R(\lambda)=\zeta D_L(\lambda)$, where $D_L$ and $D_R$ come from the two ends of one wave. Where $|D_R|>|D_L|$, no phase can satisfy it. The determinant was justified by Johnson, Noble, Rodrigues, Yang and Zumbrun.

**High frequencies (Section 4).** An explicit inequality between the two ends of the wave shows that the index is below one, for every wave.

**The lower edge (Section 5).** In a strip of the parameter plane one estimate covers all frequencies and all the waves at once. What remains are real inequalities, checked by computer in ball arithmetic. A second program repeats this check.

**The upper edge (Sections 6 to 10).** High frequencies are excluded by explicit bounds. On the remaining finite band the two functions are approximated by polynomials with proved error bounds, on 168 slabs of the parameter range and one last interval. The first contact is isolated, its crossing is shown to be transversal, and a separate argument covers every longer wave.

**Beyond the range (Section 11).** At $F=8$ the paper gives one explicit wave with a growing oscillation, with its growth rate enclosed to twelve significant figures. An expansion at zero frequency does not see it.

## Evidence, assurance and limitations

- **What the claim rests on.** A written proof, and inequalities verified by computer with rigorous error bounds. The 168 slabs use ordinary double-precision arithmetic inside, with a budget for rounding errors that is proved in the appendix. No program checks the written argument, and no formal proof system was used.
- **The second verifier covers part of the range only.** It was run on six of the 168 slabs, on the last interval and on the exchange of the two frequencies. It shares no code with the first but follows the same mathematical approach. The other 162 slabs rest on the primary programs.
- **Review.** AI-assisted checks. Readers who did not write the proofs checked them in separate parts, and one repeated part of the range with a separately written program. One further reader read the complete 28-page draft and its programs, found no counterexample to the theorems, and asked for listed corrections, which were made. No reader has read the corrected version. Not peer reviewed.
- **Spectral, not nonlinear, stability.** The results concern the linearised equations. They do not prove that a disturbed train settles down.
- **One space dimension.** Disturbances are uniform across the channel. Yang and Zumbrun find numerically that sideways disturbances can destabilise roll waves.
- **The model.** No viscosity, Chézy friction, one front per period. Other friction laws are not treated.
- **Outside the range.** Above $F=6.30545\ldots$ and below $F=2.73381852\ldots$ the upper edge is known only numerically. The two edges appear to meet near $F=16.3$. Dashed curves in the paper's stability map, and its Table 2.1, are numerical.
- **The picture** at the top of this page is an illustration. It is not part of the proof.

## Relationship to earlier work

**The waves.** Dressler constructed the periodic roll waves of this model in 1949.

**Waves that are too short.** Tougou (1979, 1980) computed the instability of short waves with moving fronts, and singled out the mode that changes sign from each wave to the next. Tamada and Tougou (1979) did the same for laminar flow. Balmforth and Mandre (2004) found, in viscous computations and reduced models, that merging of roll waves stops at a finite length.

**A band with two edges.** Boudlal and Liapidevskii (2002, 2005) derived a bounded range of stable waves by averaging the equations over a period.

**The full spectral problem.** Noble (2003 to 2007) developed a formulation with moving fronts. Johnson, Noble, Rodrigues, Yang and Zumbrun (2019) justified the determinant used here, gave the high-frequency index, and mapped both edges numerically, including the oscillation at the upper edge and a change in its character near $F=2.74$. The present paper proves that picture on the stated ranges.

**Damping and sideways disturbances.** Rodrigues and Zumbrun (2025) proved a linear damping estimate under a condition that had been checked numerically, and Theorem B supplies the condition. Yang and Zumbrun (2025) studied disturbances in two dimensions.

**Neighbouring problems.** Barker and coauthors used interval arithmetic and numerical computation for viscous roll waves, which are smooth. A companion paper treats [equal stop-and-go traffic waves](https://doi.org/10.5281/zenodo.25768610), where short waves fail by the same kind of alternation.

**How the comparison was made.** Searches on 29 and 30 December 2026 covered the web, OpenAlex, Crossref, zbMATH Open, DataCite, GitHub, national indexes in several languages and recent arXiv listings. We found no earlier proof. Most hits were judged by title and fragment, some indexes refused access, and some older reports were not seen. Section 1.4 of the paper says which works were read in full, and `search-record.md` in the package lists the queries.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of hyperbolic balance laws | A proved stability diagram for periodic waves with moving fronts, and a spectral hypothesis removed from a known damping theorem | Spectral statement; nonlinear stability is open |
| Authors of shallow-water codes | Edges, frequencies and growth rates with guaranteed digits to test a code that follows several moving fronts | Inviscid model in one space dimension |
| Hydraulic engineers | A clear account of which regular surge trains the simplest model allows to last | Not a design rule: real channels have width, viscosity and changing slope |
| Readers interested in computer-assisted proofs | A case in which a problem with infinitely many frequencies and waves is reduced to finitely many verified boxes | The programs verify inequalities, not the reduction |

## Why the problem matters

Surges on a spillway or in a steep channel can overtop walls that would hold the same water flowing evenly. How long and how high they become depends on which trains last and which break up and merge. The simplest model with friction has had periodic roll waves since 1949, and calculations suggested long ago that only a band of them is stable. A calculation samples individual waves and frequencies. The proof covers every wave in the stated range and every frequency, and shows that the band has no gaps and that no stable waves hide beyond it.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25786730](https://doi.org/10.5281/zenodo.25786730)) or the GitHub release, download these files into one folder:

- `equal-roll-waves-persistence.zip`: the paper with its source, the programs with their recorded output, and the documentation
- `equal-roll-waves-persistence.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.12 or later and a C++17 compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q equal-roll-waves-persistence.zip -d waves
cd waves
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install -r code/requirements.txt
PYTHON="$PWD/../env/bin/python" sh code/run.sh quick
```

Both digest checks must report `OK` for every file. Quick mode takes about 6 minutes on one processor core and ends with `ALL PASSED (quick)`. It repeats the strip theorem, the examples, the exchange of the two frequencies and one of the 168 slabs. It does not verify Theorem C.

`sh code/run.sh full` runs all proof computations, about 3.5 hours on one core. `sh code/run.sh independent` runs the second verifier on its part of the range, 6 to 14 hours of processor time. `sh code/run.sh records` checks in seconds that the stored records are complete and consistent. The automatic check on GitHub runs the digests, `records` and `quick` on Linux.

## The most valuable next projects

- Prove the upper edge for larger Froude numbers, up to the point near 16.3 where the two edges seem to meet.
- Prove it for Froude numbers between 2 and 2.7338.
- Decide which of these waves withstand sideways disturbances.
- Prove a nonlinear stability theorem. None, even a conditional one, seems to be known for these waves.
- Repeat the remaining 162 slabs with a verifier based on a different method.

## What is in the evidence package

One ZIP file, `equal-roll-waves-persistence.zip`, contains:

- `paper.pdf`, `paper.tex`, `refs.bib`, `figures/`: the 29-page paper with its source.
- `code/`: the programs, the second verifier, the numerical tables and figures, and the recorded output.
- `search-record.md`: the literature queries and what was read.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.gitignore`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `code/LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything, the programs included, is CC0-1.0; the fonts embedded in the PDF files keep their own licences.
