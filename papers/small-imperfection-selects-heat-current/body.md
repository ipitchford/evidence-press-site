## Summary

**What it is about.** Warm a layer of fluid from below and let it rotate. An [earlier paper](https://evidencepress.org/releases/rotating-convection-no-average-heat-flux/) described a perfect layer of this kind in which the average heat flow never settles at a number. For many starting states three patterns of rolls take turns, each stay eventually lasts longer than the one before, and the running average wanders for ever over a fixed range. But no real layer is perfect. The heating is never exactly even, and the temperature of a plate varies slightly from place to place. **What does an almost perfect layer show?**

**The answer for a typical flaw.** Choose a fixed pattern of slight unevenness in the heating or in the temperature of a plate. Then make it weaker and weaker. For almost every pattern, and close enough to the point at which the fluid begins to move, three things happen.

- **A rhythm appears.** The unevenness stops the stays from growing beyond a certain length, if it is weak enough. There is a motion that repeats itself, and all nearby motions are drawn towards it.
- **An average exists again** for all these motions.
- **It tends to one and the same value** as the flaw shrinks. The value belongs to the layer. It does not depend on the pattern chosen.

**How slowly?** Extremely slowly. In one example of a simplified model, the unevenness has to shrink to about a billionth (in suitable units) before the average is within one per cent of the value. To come within a tenth of a per cent it has to shrink to less than one part in 10 to the power 83. These two numbers are illustrations and not proved bounds. The slow approach itself is proved: the distance shrinks like one divided by the logarithm of the strength, and for almost every pattern no faster.

**The value can also be steered.** Each of the three roll patterns can be given a heat source of its own. If the three sources are weakened at different speeds, chosen suitably, the average can be made to approach any value in the range over which the perfect layer wanders, the two ends included.

**Some flaws behave differently.**

- If both plates are made warmer by the same constant amount, nothing is selected. The average keeps wandering as in the perfect layer.
- In a cell that is fixed beforehand, there are patterns for which no switching motion near the old cycle settles into a stable rhythm. The rolls appear in the right order and after the right times, but their positions never come to rest. For these patterns the paper does not show that an average exists at a given strength. It shows that the highest and the lowest value approached by the running average both tend to the same selected value as the flaw shrinks.

**Where does it apply?** Only extremely close to the onset of motion, where the motion carries little heat compared with conduction. The pattern repeats exactly in the horizontal directions, in a cell about two roll wavelengths long whose sides are finely tuned. The statements concern motions near the old cycle, and other motions may exist. All differences between heat flows are small fractions of the part that the motion carries. The paper does not estimate how close to onset, or how weak the flaw, must be. The result shows what the equations imply. It is not a prediction for a laboratory.

**What is new, and what is not.** The idea that a vanishing disturbance can select an average has a precedent. Gaunersdorfer and Hofbauer announced such a result in 1995 for a model of game dynamics, without giving the proof. It was also known that small imperfections can turn such cycles into slow periodic motions. The paper adds the selected value, the speed of the approach and the difference between a settled heat flow and settled positions, proved for the full equations of the fluid.

**Status.** A computer-assisted proof: written mathematics, together with three numbers that programs enclose between guaranteed bounds. It builds on the earlier paper, which is an unrefereed candidate too. The work is AI-assisted and was checked by AI-assisted adversarial review. A reader of the complete first version then asked for a revision. Another reader checked the 18 revised passages, found 17 correct and asked for four changes of one sentence each. These were made and not read by a further reader. Later changes to the account of earlier work in Section 1.9 have not been read by a further reader either. No human specialist has read it. Not peer reviewed; not formally verified.

## Summary for specialists

Lengths are measured in layer depths and time in thermal diffusion times; $y$ is the horizontal position, $\zeta\in[0,1]$ the height, and $T=1-\zeta+\theta$. The plates are rigid, the Prandtl number is $10$ and the rotation coefficient $100$. A steady heat source and steady deviations of the plate temperatures have the common strength $h$:

$$\begin{gathered}\tfrac1{10}(u_t+u\cdot\nabla u)+100\,e_\zeta\times u\\ =\Delta u-\nabla\pi+R\theta e_\zeta,\quad\nabla\cdot u=0,\\ \theta_t+u\cdot\nabla\theta=\Delta\theta+w+hf,\\ \theta|_{\zeta=0}=hg_0,\quad\theta|_{\zeta=1}=hg_1.\end{gathered}$$

The pattern $p=(f,g_0,g_1)$ is a function of the period coordinates and the height. The Rayleigh number is $R=R_c(5)+\mu$, and the cell is a rectangle tuned to $\mu$, with threshold distances $d=(0.955,1.045,1.045)$. For $h=0$ three circles of rolls with heat currents $Q_1<Q_2=Q_3$ are joined in a cycle. On the $i$-th circle the next rolls grow at the rate $e_i$ and the previous ones decay at the rate $s_i$. The running averages have the limit points $[m_-,m_+]$.

**Theorem 1 (one pattern).** Let the three reference projections of $p$ on the neutral rolls be different from zero. This holds on an open dense set of patterns, and with probability one if the projections of a random pattern have a joint density. For $0<\mu<\mu_0(p)$ and then $0<h<h_0(p,\mu)$ there is a periodic solution near the cycle that is hyperbolic and orbitally exponentially attracting in the full phase space. In its basin the time averages of the volume mean and of the currents through both plates exist, and each of them equals

$$\begin{gathered}Q_*+\frac{\mathscr C(p,\mu)}{|\log h|}+o\Big(\frac1{|\log h|}\Big),\\ Q_*=\frac{\sum_iQ_i/e_i}{\sum_i1/e_i}.\end{gathered}$$

The value $Q_*$ does not depend on $p$, and $m_-<Q_*<m_+$. In units of the convective current of a reference roll, $Q_*$ corresponds to about $1.0227$, and the interval to about $0.9786$ to $1.0415$.

**Theorem 2 (rate).** The limit of $\mathscr C(p,\mu)/\mu$ as $\mu\to0$ is explicit and different from zero for an open dense set of patterns. For these and small fixed $\mu$, the difference from $Q_*$ is of exact order $1/|\log h|$. Both signs occur.

**Theorem 3 (three sources).** Let three separately controlled heat sources, symmetric about mid-height and one for each family of rolls, have strengths proportional to $h^{a_1},h^{a_2},h^{a_3}$ with $a_{i-1}\le(s_i/e_i)\,a_{i+1}$. There is again an attracting periodic solution, and its average tends to

$$\frac{\sum_iw_iQ_i}{\sum_iw_i},\qquad w_i=\frac{a_{i+1}}{e_i}.$$

As the powers vary, these limits fill exactly $[m_-,m_+]$. For the coefficients of the computed example the attraction at the end points is extremely weak. How small $h$ must be depends on the powers. Powers outside the inequalities are not treated.

**Theorem 4 (cell first).** For each sufficiently small fixed $\mu$, with its tuned cell, there are nonempty open sets of patterns, among sources and among temperature patterns of either plate alone, with nonzero projections, such that solutions from an open set of initial states switch in cyclic order for ever while every periodic solution in the switching region is unstable. All upper and lower averages of these switching solutions are $Q_*+O(1/|\log h|)$. It is not claimed that each of them has an average.

**Not selected.** For $f=0$ and $g_0=g_1=1$ the equations are those of the perfect layer in a shifted variable, and the averages keep wandering.

**A reduced model with noise.** For the three leading amplitude equations with small additive noise in all six real variables, the mean convective current tends to the same leading value. For the fluid with noise nothing is proved.

**The order of the choices.** In Theorem 1 the pattern comes first, then $\mu$ and with it the cell, then $h$, then time tends to infinity, and only then $h\to0$. Theorem 4 shows that pattern and cell cannot be exchanged.

## Technical account

**Reduction.** The plate deviations are lifted into the equations. Close to onset all solutions near the state of rest are described by three complex amplitudes $z_1,z_2,z_3$ on an attracting invariant graph. An imperfection adds small steady terms, in general in every direction and depending on the phases.

**Passage near the rolls.** While the rolls $i$ are present, the next amplitude grows from a size of order $h$ at the rate $e_i$. The stay therefore lasts about $|\log h|/e_i$. The decaying remnant of the previous rolls ends up smaller than the source. The main lemma describes this passage together with its derivatives in all phases. The amplitudes are kept as complex numbers, because a small one may pass through zero.

**One pattern.** Close to onset the direct projection of the pattern on the next rolls dominates. The phases are then fixed by the pattern, the return map is a contraction, and the reciprocal rates become the weights of the average.

**Doubling of phases.** A pattern may contain a strong wave that combines with twice the present rolls to produce the rolls after them. The new rolls then carry twice the old phase. If this route wins, small uncertainties in the positions roughly double over two visits. The heat does not depend on the positions, and so its selection survives.

**Programs.** Three numbers are enclosed in interval arithmetic: the derivative of the thermal profile of the rolls at the plate, and two coefficients of the phase doubling. Two programs with different methods and no common code do this.

## Evidence, assurance and limitations

- **What the claim rests on.** Written mathematics; the results of the earlier paper and its programs; and bounds for three numbers in interval arithmetic. The two programs for these numbers use the same library, Arb/FLINT, so a fault there could affect both. No program checks the analysis, and nothing has been formalised in a proof assistant.
- **Review.** Two AI-assisted adversarial reviewers checked the proofs before and during the writing. A reader of the complete first version then asked for a revision. Another reader checked the 18 revised passages, found 17 correct and asked for four changes of one sentence each. These were made and not read by a further reader. Later changes to the account of earlier work in Section 1.9 have not been read by a further reader either. No human specialist has read the work. Not peer reviewed; not formally verified.
- **Limitations.** Extremely close to the onset of motion; one finely tuned periodic cell; motions near the cycle; thresholds not estimated; no side walls, no larger cells, only flat plates.
- **Illustrations.** The figure and tables of the paper, the two tolerances quoted above, and the picture at the top of this page come from ordinary floating-point computation with the leading-order equations or a truncation of them. They are not part of the proof.

## Relationship to earlier work

**The principle of selection.** Gaunersdorfer and Hofbauer (1995) study a model of game dynamics whose averages approach a triangle. They add small mutation terms and announce that arbitrarily small mutations can select every point of the triangle and no point outside it. They omit the proof. The principle behind Theorem 3 is theirs.

**Imperfect cycles.** Krupa (1997) reports that Swift (1984) and Soward (1985) obtained slow periodic motions by breaking the symmetry between top and bottom in an amplitude model of convection. Sandstede and Scheel (1995) treat a generic breaking of the symmetry of the cycle. For differential systems with rotations and a reflection, Chossat (1993) shows that a perturbation which breaks the reflection in general turns a homoclinic cycle into a motion with two frequencies. Ashwin, Böhmer and Mei (1996) study such a motion numerically in the Kuramoto–Sivashinsky equation, with a period that grows logarithmically. They do not consider averages, and there the pattern can still drift. Doedel, Magnan and Reiss (1987) study rotating convection with a slightly uneven wall temperature and find periodic motions whose period can become infinite. Magnan and Reiss (1988) analyse the interaction of two modes in a rotating box.

**Rotating convection.** Küppers and Lortz (1969) found the instability of rolls to rolls in another direction, and Busse and Heikes (1980) described the cyclic replacement. Soward (1974) had obtained closed orbits for three interacting families of rolls in a limit of a dynamo model.

**Logarithmic times and noise.** For random disturbances the logarithmic length of the stays is familiar from Stone and Holmes (1990), Bakhtin (2011) and Bakhtin, Chen and Pajor-Gyulai (2025). Ashwin and Postlethwaite (2016) conjecture that noise can be arranged to produce prescribed long stays.

**Doubling of phases.** Kuznetsov and Pikovsky (2007) use the mechanism to produce chaotic dynamics in coupled oscillators.

**How the comparison was made.** Searches in December 2026 (OpenAlex, DataCite, GitHub, recent arXiv listings and the web) showed no earlier determination of the selected average in the equations of convection. They have a limited scope, most hits were judged by title, and zbMATH and MathSciNet were not searched. The articles of Swift and Soward (1985) have not been read, and four others were read in abstract only; `RESEARCH_GATES.json` in the package lists the queries and what was read.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of convection and heat transport | An explicit case in which the average of a slightly imperfect layer has a limit that the perfect layer does not show | Extremely close to onset, in a tuned periodic cell |
| Researchers in dynamical systems | Selection of averages by vanishing steady disturbances in a fluid equation, with its rate | Local statements; the principle has a precedent |
| Users of idealised models | A reminder that the perfect system and the limit of slightly imperfect ones can behave differently | The approach is extremely slow |
| Teachers | A settled average that coexists with positions that never settle | The picture shows the leading-order equations |

## Why the problem matters

A theorem about a perfect system raises an obvious question: would anyone see it? Here the perfect layer has no average heat flow, and yet an arbitrarily small typical flaw restores one. The value it restores is not arbitrary. It is a property of the layer, and it can be computed from the growth rates of the rolls. At the same time the approach is so slow that two layers with different tiny flaws can still show slightly different averages.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25756732](https://doi.org/10.5281/zenodo.25756732)) or the GitHub release, download these files into one folder:

- `small-imperfection-selects-heat-current.zip`: the paper with its source, the programs with their output, and the documentation
- `small-imperfection-selects-heat-current.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.13, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q small-imperfection-selects-heat-current.zip -d imperfection
cd imperfection
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install -r package/requirements.txt
../env/bin/python -B package/run.py ../run
```

Both digest checks must report `OK` for every file. The programs take a few minutes. The last line must begin with `ALL PROGRAMS PASSED`, and the exit status must be 0. The automatic check on GitHub runs the same command on Linux. The programs enclose numbers and compute illustrations. The rest of the proof has to be read.

## The most valuable next projects

- Prove or refine the selection for the fluid with random disturbances.
- Estimate how close to onset and how weak the flaw must be.
- Decide what happens in cells many wavelengths long.
- Describe the patterns for which the positions of the rolls settle in a given cell.
- Consult the articles of Swift and Soward and compare them with Theorem 1.
- A check by specialists in dynamical systems and in the equations of convection, above all of Sections 4, 7 and 8.

## What is in the evidence package

One ZIP file, `small-imperfection-selects-heat-current.zip`, contains:

- `paper/`: the 36-page paper with its LaTeX source, figure and bibliography.
- `package/`: the programs and their recorded output.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
