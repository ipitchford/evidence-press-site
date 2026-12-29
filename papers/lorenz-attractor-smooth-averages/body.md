## Summary

**What it is about.** The state of a chaotic system cannot be predicted far ahead. Its averages over a long time are another matter, and they may be predictable. So suppose that such a system is changed slightly, once and for all. Do its long-run averages move smoothly, so that a small change has a small effect in proportion? Or can they jump, or vary so roughly that no such proportion exists?

This is not a formality. For some simple chaotic systems the averages do not vary smoothly.

**The setting.** The paper answers the question for the three equations with which Edward Lorenz showed in 1963 why long forecasts fail. One number in them, $r$, measures the strength of heating. At the classical value $r=28$, nearby starting points can separate rapidly, and a forecast of the state at a distant time is worthless. Yet almost all starting points near the attractor, the set to which the motion settles down, share the same long-run averages.

**The answer: they move smoothly.** The result holds for every $r$ from 24.058 to 30.

- **Averages.** Take a fixed smooth function of the state, for example the variable $z$. Its long-run average over the chaotic attractor is a twice differentiable function of $r$. So there is a definite constant of proportionality between a small change of $r$ and its effect, and this constant in turn changes at a definite rate, without jumps.
- **A formula.** The constant is the sum of a series of explicit terms that converges absolutely.
- **The attractor.** For every $r$ in this range there is one chaotic attractor in a region that motions enter and do not leave. It contains the origin, the state of no motion.
- **A general theorem.** The paper lists the geometric properties that are needed. Other systems that have them have smooth averages too.

**An example, computed and not proved.** At $r=28$ the average of $z$ is about 23.550, and it grows by about 1.003 for each unit of $r$. These numbers are estimates from an ordinary simulation. The proof shows that such a slope exists. It gives no numerical bounds for it.

**Nothing is claimed about the real weather or climate.** The equations are a much reduced model of a layer of fluid heated from below. They are far too simple to stand for the atmosphere.

**Why it was in doubt.** When $r$ changes, the set of possible sequences of left and right turns changes with it, and in simple models this can spoil smoothness. What helps here is the origin. A motion that comes close to it is delayed and then thrown out along one of two fixed paths. Such motions are spread very thinly near the edge of the attractor, and it is at this edge that the changes happen.

**Companion.** This continues [Where chaos becomes permanent in the Lorenz equations](https://evidencepress.org/releases/lorenz-permanent-chaos-threshold/) (doi:[10.5281/zenodo.25757092](https://doi.org/10.5281/zenodo.25757092)), which found the value of $r$ above which the chaos never ends, 24.0579…, and described the attractor up to 24.741. A later paper, [Linear response of the Lorenz attractor to a weak periodic change of the heating](https://evidencepress.org/releases/lorenz-weak-periodic-heating-response/), treats a change that goes up and down in a steady rhythm.

**Status.** A computer-assisted proof. Programs with guaranteed bounds establish inequalities, and written arguments derive the theorems from them. The work is AI-assisted. No human specialist has read it. The last changes to the paper were not read by a further reader. Not peer reviewed; not formally verified.

## Summary for specialists

The equations are, with $\sigma=10$ and $b=\tfrac83$,

$$\begin{gathered}\dot x=10(y-x),\\ \dot y=rx-y-xz,\\ \dot z=xy-bz.\end{gathered}$$

For $24.058\le r\le30$ let $\Lambda_r$ be the set of all complete orbits in the trapping region $U_r$, let $\mu_r$ be its physical measure, and write $m_\phi(r)=\int\phi\,d\mu_r$.

- **Theorem A (smooth averages).** For every smooth $\phi:\mathbb R^3\to\mathbb R$ and every $0<\beta<1$,

$$m_\phi\in C^{2,\beta}\bigl([24.058,30]\bigr),$$

with one-sided derivatives at the two ends. The derivative is given by an explicit series that converges absolutely, uniformly in $r$ near each point.

- **Theorem B (the attractor up to 30).** The set $\Lambda_r$ contains the origin, is singular hyperbolic and has a dense forward orbit that starts inside it. It carries exactly one probability measure $\mu_r$ that gives the time averages of almost every point of $U_r$. The first downward return to $z=r-1$, on both strips together, is mixing for the section measure of $\mu_r$, with exponential decay of correlations of $C^1$ functions.
- **Theorem 2.1 (general).** Let a family of flows in three dimensions satisfy hypotheses H1 to H5: a section with one cut on each strip, invariant cones, enough growth of arcs to bring any two together, a saddle, and a joining condition where two descriptions meet. Then the averages of smooth functions are $C^{2,\beta}$ in the parameter. The rates at the saddle must satisfy $\lambda>3b$ and $\mu>4b$, where $\lambda$ is the expansion and $b<\mu$ are the contractions.

For the Lorenz equations

$$\begin{gathered}\gamma=\frac\lambda b\\ =\frac{3\bigl(\sqrt{81+40r}-11\bigr)}{16}\end{gathered}$$

lies between 3.99 and 4.65 on the interval.

**Not claimed.** Averages of functions with jumps; differentiability of $\mu_r$ in a norm such as total variation; bounds for the derivatives or for what cutting off the series leaves out; a third derivative, a Lipschitz second derivative or a rate of mixing for the flow; anything beyond $r=30$ or for other $\sigma$ and $b$; that almost all points of space share these averages; geometric Lorenz models, or entropy.

## Technical account

**No quotient (Sections 3 and 4).** One would like to collapse the stable leaves and use one-dimensional results. That would need second derivatives of the reduced map, and the known bound for the regularity of the leaves does not establish them. The proof therefore never differentiates a stable leaf. It follows densities on curves that are close to the unstable direction. The curves are images under the flow, so they are as smooth as the flow and depend smoothly on $r$.

**Label a turn by its end.** A turn is the piece of an orbit between two consecutive downward crossings of $z=r-1$. Seen from its start, a turn that comes close to the origin has huge derivatives. Seen from its end, most quantities have bounded derivatives. The few that grow do so more slowly than the mass that feeds the end point decays. This balance allows three derivatives because $\gamma>3$.

**Forgetting (Section 4).** Two starting densities are compared along turns with the same sequence of left and right. The curves approach each other exponentially, and this gives exponential convergence to the invariant measure, uniformly in $r$.

**Finite approximations (Sections 6 and 7).** Start with a smooth density, and let $F_n(r)$ be the expected integral of the function during the $(n+1)$st turn, where orbits with a turn longer than about $n$ are discarded smoothly. The functions $F_n$ converge exponentially fast, and their first three derivatives grow at most like $n^{10}$. Interpolation between the two bounds gives convergence in $C^{2,\beta}$. The average is a quotient of two such limits: the integral over a turn and the duration of a turn.

**The geometry (Sections 8 to 10).** For $24.741\le r\le30$ the paper uses a new strip and a new cone, given by a table of 107 values of $r$. Interval computations on 106 slabs prove the inequalities for the return map. Passages near the origin can last arbitrarily long, and differential inequalities control them without a limit on the time. For $24.058\le r\le24.741$ the geometry comes from the companion paper. The two descriptions meet at $r=24.741$, where the same approximations are used on both sides.

**Why the interval ends at 30.** Numerical tests indicate that two of the sufficient inequalities used in the proof fail beyond 30. This does not mean that the averages stop being smooth.

## Evidence, assurance and limitations

- **Two programs for $24.741\le r\le30$.** Each covers the whole interval, with 4,168,989 and 1,059,018 accepted boxes. They share no code. They do share the table of the strip, the recursion and the bound for one power series, and the mathematical reduction, so their agreement supports the computed inequalities and not the arguments that follow. Both come from the producers of the paper, so this is not an independent reproduction.
- **The companion for $24.058\le r\le24.741$.** The results used there are those of the earlier release, which is itself unrefereed.
- **Written proof.** The general theorem, the passages near the origin and the properties of the attractor are written arguments. No program checks them.
- **Tests of the programs.** At 720 random points for each program a separate calculation with 160-bit arithmetic gave values inside the computed bounds. Forty-seven deliberate changes were each caught by the test named in advance. Eight of them pass the interval computations selected for the test and are caught only by the comparison at points.
- **Replay.** The complete replay was made on macOS with an arm64 processor. On Linux, in a container on the same computer and with another compiler, both full computations were run once more and gave the same records. They have not been run in full on an x86 processor. There, the repository's automatic check runs only two short pieces and compares its records with the stored ones digit by digit.
- **Review.** AI-assisted. The proof and the computed geometry were each checked separately, before or while the first draft was written. Then one reader who had not worked on it read the assembled paper and asked for a minor revision. All the requested changes were made, and they were not read by a further reader. No human specialist has read the work. Not peer reviewed; not formally verified.
- **Limitations.** The constants in the proof are not computed, so there is no numerical bound for any derivative. The programs trust the C++ compiler and the processor.
- **The picture** at the top of this page and the averages of $z$ come from ordinary floating-point computations. They are not part of the proof.

## Relationship to earlier work

**The question.** Ruelle proved smooth response for hyperbolic attractors of flows without equilibria (2008). The Lorenz attractor contains an equilibrium, so that theorem does not apply. In a review of 2009 he noted that numerical studies suggest a similar behaviour of the Lorenz system, and called for a mathematical study. Lucarini (2009) studied the response of these equations numerically.

**Continuity was known.** Tucker (2002) proved that the averages exist at $r=28$. Alves and Soufi (2014) proved that they vary continuously for geometric Lorenz attractors, and Bahsoun and Ruziboev (2019) for a class designed to fit the classical equations. Bahsoun, Melbourne and Ruziboev (2020) proved that the variance in the central limit theorem is continuous.

**The mechanism was known in one dimension.** Bahsoun and Galatolo (2024) showed for maps with cusps that the vanishing density at the tip restores differentiability. For tent-shaped maps with bounded slopes the averages are in general not differentiable, as the survey of Baladi (2014) explains.

**Recent general results.** Alves and Bahsoun (2026) treat skew products with contracting fibres, given a differentiable response of the base map, and Rajput (2026) treats suspensions with bounded return time. The return time of the Lorenz flow is unbounded. The use of densities on unstable curves has a model in the work of Demers and Liverani (2008).

**One paper not seen.** To judge by its title, a paper of Liao (published online in 2018) on the regularity of entropy for geometric Lorenz attractors is closely related. Only its title and bibliographic record were seen, so its results are not described here, nor whether they bear on the equations themselves.

**What is added.** A proof for the equations themselves that the averages of smooth functions over the chaotic attractor are differentiable in $r$, and twice so. No earlier proof is known to the author that the averages of all smooth functions over this attractor are differentiable in $r$, even at $r=28$. Searches on 29 December 2026 (arXiv, DataCite, OpenAlex, GitHub and the web) found none. They have a limited scope, and many results were judged by title or abstract. The record in the package lists the queries that bear on the claims, each with its date, time and service.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed ten phrases as search queries that had not been sent. The statements on the order of the reviews and on how far five works were read are also more exact now. The mathematics is unchanged: the theorems, the proofs and the programs are the same.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in dynamical systems | Linear response proved for a singular hyperbolic flow in its original equations, and a general theorem with checkable hypotheses | The hypotheses are strong; $\lambda>3b$ is needed at the saddle |
| Researchers who compute responses of chaotic models | A standard test case in which the derivative is known to exist | No certified value and no bound for the truncated series |
| Researchers in computer-assisted proof | A return map verified over an interval of parameters by two separate programs | Full covers run on one kind of processor; not formally verified |
| Teachers of chaos | A precise sense in which averages stay predictable when the state does not | Three equations, not the atmosphere |

## Why the problem matters

Much of what is asked of chaotic models concerns averages and how they shift when a setting is changed. Such answers are usually read off from simulations at a few settings, joined by a smooth line. That step assumes that the averages have no jumps or roughness between the settings, and for some chaotic systems the assumption is false. For the best-known example of chaos it is now supported by a proof, on an interval that contains the classical value.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25757057](https://doi.org/10.5281/zenodo.25757057)) or the GitHub release, download these files into one folder:

- `lorenz-attractor-smooth-averages.zip`: the paper with its source, the programs, their records and the documentation
- `lorenz-attractor-smooth-averages.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.10 or later (python-flint 0.9.0 needs it) and a C++17 compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q lorenz-attractor-smooth-averages.zip -d averages
cd averages
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install python-flint==0.9.0
cd replay
../../env/bin/python check.py records/first
../../env/bin/python check.py records/second
../../env/bin/python replay.py --out ../../out --jobs 3
```

Both digest checks must report `OK` for every file. The checks of the stored records take a few seconds and end with `PASS`. The complete replay takes about half an hour with three jobs, must exit with status 0 and ends with `PASS full replay`. With `--quick` it covers two short pieces of the interval and ends with `PASS (quick run: not the full range)`. That tests an installation and proves nothing about the rest. The program `compare_records.py` in the folder `averages` compares new records with the stored ones.

## The most valuable next projects

- Compute the constants in the proof, and so enclose the slope of an average at $r=28$.
- Continue beyond $r=30$ with another section.
- Decide whether the derivative stays bounded as $r$ decreases to the threshold 24.0579….
- Treat changes of $r$ that vary in time.
- Verify the hypotheses of the general theorem for another system.
- A specialist check of the written arguments, above all Sections 3 to 7 and 10, and an independent reimplementation of the programs.

## What is in the evidence package

One ZIP file, `lorenz-attractor-smooth-averages.zip`, contains:

- `paper/`: the 36-page paper, its LaTeX source and bibliography, and the figure with its program and data.
- `replay/`: the two programs, the stored records of a complete replay, the checker, and the tests of the programs. Its `README.md` says which program proves which inequality. The folder `replay/illustration/` holds the ordinary floating-point calculations behind Figure 1, the table of averages, the sampled margins and the two values beyond $r=30$; they are not part of the proof.
- `compare_records.py`: the comparison of new records with the stored ones.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF files keep their own licences.
