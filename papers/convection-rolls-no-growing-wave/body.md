## Summary

**The question.** Heat a thin layer of fluid from below. While the heating is weak, nothing moves. Once it is strong enough, the fluid begins to turn over: warm fluid rises, cool fluid sinks, and the motion often settles into long rolls lying side by side, like a row of pencils. Rolls of many different widths are possible. Which of them are free of any small ripple that would grow?

**The answer.** For one fluid and one strength of heating, the widest rolls with no growing wave are 1.52 times as wide as the layer is deep. The narrowest are 0.99 times as wide. Every width in between is free of growing waves, and so are the two end widths.

**What happens outside.** Rolls that are too wide are open to a wave that runs straight across them, stretching some rolls and squeezing others. Rolls that are too narrow are open to a slanting wave, at about 40 degrees to the direction across the rolls.

**What was known.** Physicists computed ranges of this kind decades ago, and this result agrees with their picture. The two instabilities have long had names: Eckhaus for the first, skewed varicose for the second.

**What a proof adds.** A computation tests a list of trial waves. The proof covers every direction and every length at once, down to infinitely long waves, where the margin of safety shrinks to zero.

**The limits.** One fluid (Prandtl number 21/25), one heating (Rayleigh number 2732.4192), an endless layer with no side walls. “No growing wave” is a statement about the linearised equations. Whether a roll pattern inside the band recovers from every small disturbance is still open.

**Status.** A mathematical proof in which a computer verified many inequalities with guaranteed error bounds. The checks of the work were AI-assisted. Not peer reviewed; not formalised in a proof assistant.

## Why a list of trial waves is not enough

A ripple on a pattern of rolls has two lengths, one across the rolls and one along them. To find the safe widths, a computation must try combinations of the two.

In 1974 R. M. Clever and F. H. Busse computed the safe range for fluids of moderate Prandtl number. Their trial calculations suggested that waves varying along the rolls need not vary across them as well, and the main calculation left such slanting waves out. In 1979 the same two authors reported that this step had hidden two instabilities. One of them, the skewed varicose instability, is the one that limits the narrow rolls here. They also remarked that a narrow peak of growth is hard to rule out by sampling.

Very long waves add a second difficulty. Sliding the whole pattern sideways costs nothing, and a very long ripple looks almost like a slide. Its rate of decay therefore tends to zero as it gets longer, in a way that depends on its direction. A finite table of decay rates can come as close to zero as one likes without settling the sign.

The proof deals with both. It splits all waves into two groups. Waves of moderate or short length are covered by about 6,300 boxes of directions, lengths and roll widths, with a verified inequality on each. Long waves are handled by an exact formula in which the vanishing part is divided out before any number is computed.

## Summary for specialists

The setting is the three-dimensional Boussinesq system on $\mathbb R^2\times(0,1)$ between rigid isothermal plates, with Prandtl number $P=21/25$ and Rayleigh number $R=2732.4192$, about 1.6 times the critical value 1707.762. The rolls form an explicit branch with wave number $q\in[2.05,3.17]$ in inverse depths, so a roll is $\pi/q$ wide. Existence and local uniqueness of the branch are proved in the same computation.

- (A) **The band.** No Bloch wave has $\operatorname{Re}\lambda>0$ if and only if $q_-\le q\le q_+$, with

$$\begin{gathered}2.0682585<q_-<2.0682587,\\ 3.1622184<q_+<3.1622186.\end{gathered}$$

- On the whole layer the spectrum then meets $\operatorname{Re}\lambda\ge0$ only at $0$, both ends included.
- (B) **Long waves.** For wave numbers $0<t\le0.30$ exactly one eigenvalue is slow. At leading order its decay is $t^2$ times an explicit rational function of direction. That function reaches zero across the rolls at $q_-$, and at an angle between $40.256^\circ$ and $40.258^\circ$ at $q_+$. In those directions the decay rate at the ends is of order $t^4$, with a proved sign.
- (C) **Outside the band.** For every $q$ in $[2.05,q_-)$ or $(q_+,3.17]$ there are arbitrarily small, smooth, compactly supported disturbances whose nonlinear evolution leaves a fixed neighbourhood of the roll in $L^2$ of the whole layer.
- (D) **One growing wave.** At $q=3.17$ the wave with wave numbers $(0.16749,\,0.1422)$ grows at the rate $0.00032582954952\ldots$ per thermal diffusion time.

## Technical account

**The rolls (Section 4).** Explicit polynomials in $q$ approximate the rolls on 15 subintervals. A contraction argument gives a true steady solution within $2\cdot10^{-19}$ of each at every point.

**From the endless layer to cells (Section 5).** A Bloch transform turns the question for the whole layer into a family of problems on one cell, one for each pair of wave numbers.

**Waves away from zero (Section 6).** A matrix inequality excludes growth at all oscillation frequencies together. Interval subdivision covers the bounded range of wave numbers, and written estimates cover the rest.

**Long waves (Section 7).** The sideways shift produces a neutral direction. Its contribution is cancelled exactly before the estimates start. Finitely many verified numbers then determine the sign of the leading terms in every direction.

**Outside the band (Sections 9 and 10).** The growing waves are assembled into a localised packet, and a nonlinear argument follows it until it has reached a fixed size in the square-integral norm.

**What the computer does (Section 11).** Floating-point searches propose matrices. The tests use ball arithmetic and matrix products with proved rounding bounds. The programs do not check the written arguments.

## Evidence, assurance and limitations

- **What the claim rests on.** Written proofs, and finitely many inequalities verified by programs with guaranteed error bounds.
- **Review.** The proofs and programs were checked by separate AI-assisted recomputation. No review by a human specialist is recorded. Not peer reviewed. Not formalised in a proof assistant.
- **One setting.** One Prandtl number, one Rayleigh number and one branch of rolls. The band moves when either number changes.
- **Linear statement inside the band.** No wave grows exponentially. A disturbance may still rise for a while before it decays, and no uniform rate of decay is claimed. Recovery of the full nonlinear flow is open.
- **How distance is measured outside the band.** The instability is proved in the square integral over the whole layer. A disturbance can be large in that sense while staying tiny at each point.
- **No side walls.** In a real container the walls influence which widths appear.
- **One measurement is unexplained.** Perkins, Grigoriev and Schatz inferred from an experiment in 2011 that the narrow end lies at wave number 3.00, and quoted 3.15 for an endless layer. The value proved here is 3.1622. The paper does not explain the gap between experiment and theory.
- **The picture** at the top of this page is an illustration. Its waves are far shorter and stronger than those in the proof.

## Relationship to earlier work

**Computed ranges.** Busse computed the range for rigid plates in 1967, in the limit of infinite Prandtl number. Busse and Whitehead imposed rolls of chosen width in an experiment in 1971 and watched how they lost stability. Clever and Busse treated moderate Prandtl numbers in 1974, Busse and Clever extended this in 1979, and Bolton, Busse and Clever studied oscillating instabilities in 1986. The region is widely known as the Busse balloon. Ten readings from graphs published by Decker and Pesch in 1994, for two other Prandtl numbers, agree within 0.01 with a separate floating-point calculation made for this paper.

**Formulas for long waves.** Cross (1983), Cross and Newell (1984), and Newell, Passot and Souli (1990) derived the slow equations for long modulations of rolls. The leading formula used in the proof belongs to this line.

**Earlier proofs.** Schlüter, Lortz and Busse analysed the stability of flows close to onset in 1965. For plates without friction, Kagei and von Wahl proved a two-sided Eckhaus criterion in 1997, for disturbances that do not vary along the rolls. Mielke proved the Eckhaus, zigzag and skewed varicose instabilities of small rolls between such plates in the same year, and Podvigina analysed three-dimensional periodic disturbances there in 2010. Nisse and Néel proved spectral stability of rolls in a porous layer, for all three-dimensional disturbances of the whole layer, in 2005. Scarpellini, and Scarpellini and von Wahl, described the spectrum on an unbounded layer through its cells. For rigid plates near onset, Iooss proved a conditional result for disturbances with the period of one hexagonal lattice.

**Computer-assisted proofs.** Watanabe, Nakao, Yamamoto, Nishida and Kim proved with computer assistance, in work from 2009 and 2010, that rolls and other steady states exist between plates without friction. Barker's work of 2014 covers all Bloch waves for periodic waves of a one-dimensional equation from the theory of thin films.

**How the comparison was made.** A search of the mathematical and fluid mechanics literature through December 2026, with incomplete coverage of theses and older reports, located no earlier proof of the range of rolls with no growing wave between rigid plates on the whole layer. Most hits were judged by title and excerpt. Section 1.5 of the paper gives the credit in detail, and `search-record.md` in the package lists the queries.

**A related release.** [From circular Couette flow to Taylor rings and a stable rotating wave](https://evidencepress.org/releases/taylor-vortices-stable-rotating-wave/) is another Evidence Press result about patterns in fluids.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| Authors of flow solvers | Two band edges, an angle and a growth rate with guaranteed digits, as test values for stability codes | The values hold for one Prandtl number and one Rayleigh number |
| Mathematicians who study patterns | A verified spectral picture on an unbounded layer, with the long-wave limit included | Nonlinear stability inside the band is not proved |
| Experimenters with convection cells | The range that the standard equations give for an endless layer, free of numerical doubt | Side walls and uneven temperatures are absent from the proof |
| Readers interested in computer-assisted proofs | A way to divide out a neutral direction before computing | The written estimates are not checked by a program |

## Why the problem matters

Convection rolls are a standard example of a pattern that could settle at many spacings. The band of widths with no growing wave limits the choice. The paper settles the band for one case, with nothing left to sampling.

**What would count against the model.** Suppose an experiment reproduced this fluid and heating with rolls inside the band, and saw a wave that kept growing exponentially as the disturbance was made weaker, the walls were moved further away and the plate temperatures were made more even. That would speak against the equations as a description of the experiment. So would a wave that is the first to grow just outside an edge and runs in a different direction, or whose length does not increase as the edge is approached. Such a test needs patience: the growing wave of part (D) takes about 3,070 thermal diffusion times to grow by a factor of 2.7.

**Using the method elsewhere.** Four steps carry over to other patterns: a branch of patterns with uniform error bounds, one inequality that excludes growth at every oscillation frequency, exact removal of the neutral shift for long waves, and a finite set of numbers that fixes the sign in every direction. The matrices that make the inequality work, the size of the long-wave region and the constraints at zero must be found again for each problem. The route stops where a growing wave appears at a definite finite length, or where the fourth-order term has the opposite sign. Plates without friction, or stronger heating, would make the work harder. Section 13 of the paper sets this out.

## How to inspect or reproduce the recorded checks

**The package comes in four ZIP files, and all of them are needed for a run.** They are unpacked into the same folder. The paper alone is a separate PDF.

From the Zenodo record ([10.5281/zenodo.25826020](https://doi.org/10.5281/zenodo.25826020)) or the GitHub release, download these files into one folder:

- `convection-rolls-no-growing-wave.zip`: the paper with its source, the programs, part of the data and the documentation
- `convection-rolls-no-growing-wave-data-1.zip`, `-data-2.zip`, `-data-3.zip`: the trial data for the long waves, five files in each
- `convection-rolls-no-growing-wave.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the files above

Then, with Python 3.13 and a C compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
mkdir rolls
for z in convection-rolls-no-growing-wave*.zip; do unzip -q "$z" -d rolls; done
python3.13 -m venv env
env/bin/pip install -r rolls/requirements.txt
PYTHON="$PWD/env/bin/python" sh rolls/verification/verify.sh quick
```

The digest check must report `OK` for every file. The last command is the whole check. With `quick` it takes two to three minutes on an Apple M2 computer and about five minutes on the Linux machine of the automatic check, covers a selection of the calculations and altered inputs that must be rejected, and says in its last line that it does not certify the band.

With `full` in place of `quick`, the same command repeats every calculation of the proof. It takes over two hours with three calculations at once on an Apple M2 computer, and about six and a half hours one at a time. Each calculation needs about 2 GB of memory. Setting `BAND_JOBS=2` or `BAND_JOBS=3` runs several at once. The run must exit with status 0 and print a line that begins `PASS full`. Its records are written to a new folder inside `rolls`.

The automatic check on GitHub runs the quick mode on Linux.

## The most valuable next projects

- Prove that a localised disturbance of a roll inside the band dies out in the full nonlinear equations.
- Find the law of decay at the two ends of the band, where long waves fade most slowly.
- Follow the two ends as the heating increases, up to the point where another instability takes over.
- Decide whether the instability outside the band also shows at each point of the layer.
- Repeat the calculation for the conditions of the 2011 experiment, with side walls, and compare it with the measured value.

## What is in the evidence package

- `paper/`: the 33-page paper with its source, bibliography and figures.
- `verification/`: the programs, the exact data, the supplement `DERIVATIONS.md` with the routine estimates, and logs of reference runs.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `CLAIMS.json`, `ASSURANCE.md`: each claim with its evidence, what is not claimed, and the review record.
- `AI_INDEX.md`: a guide for automated readers.
