## Summary

**What it is about.** A motion can look chaotic for longer than anyone could watch and still settle down in the end. So if a motion has been irregular for a very long time, will it go on for ever, or has it merely not stopped yet? Watching cannot decide. The question needs a proof.

**The setting.** In 1963 Edward Lorenz studied three simple equations, a much reduced model of a fluid layer heated from below. One number, $r$, measures the heating. For $r$ above 1 the fluid can turn steadily, one way or the other. For some larger values the motion switches irregularly between the two directions, and nearby motions soon differ. This is now the standard example of chaos.

For $r$ a little below 24.06 the chaos in these equations is temporary, although it can be extremely long. Above that value it is permanent. Computations have shown this since the 1970s. The paper proves it, with the help of a computer, and answers three questions.

- **Where is the border?** At one value $r_*$, which lies between 24.057900388010 and 24.057900388011. In the range studied, from 24.0578 to 24.0580, there is exactly one such value.
- **What lies just above it?** For every $r$ above $r_*$ and up to 24.741 there is a region that no motion leaves, and inside it a chaotic attractor. Almost every motion that starts in the region has the same long-run averages. Up to $r=24.7368\ldots$ the two steady states are stable as well, so the same equations allow both permanent chaos and complete rest.
- **How long does the chaos last just below it?** Almost every motion that starts in two explicit narrow strips settles down in the end. The average waiting time grows very steeply as $r$ approaches $r_*$. A thousand times closer means about a million million times longer. When it will end is unpredictable in a precise sense. Close to the border the waiting time, measured in units of its average, follows the same law as radioactive decay.

**One explicit case.** Take $r=24.0578$, about one ten-thousandth below the border, and choose the starting point at random in the strips. After a billion turns more than 99.687% of the motions are still chaotic. Yet almost every one of them will settle down. The proved average is more than 319 billion turns. A numerical estimate, which is not a proof, puts it near $10^{18}$ turns. At one turn per second that is longer than the age of the universe.

**The mechanism.** Around each steady state there is an unstable periodic motion that acts as a wall. Motion that gets past the wall spirals into the steady state. The furthest reach of the chaos is set by a path that leaves the origin, the state of no motion. Below the border this path passes the wall, so the chaos has a tiny leak. Above the border it falls short, and the leak is closed. At the border it lands exactly on the wall. The picture at the top of this page shows the two sides.

**What it does not settle.** All results are for the classical values of the two other numbers in the equations, 10 and 8/3. The paper does not describe typical motions exactly at the border, motions that start far from the strips, or values of $r$ above 24.741, such as the classical value 28. It proves nothing about the weather or a real fluid. A companion paper, [Averages over the Lorenz attractor vary smoothly with the parameter](https://evidencepress.org/releases/lorenz-attractor-smooth-averages/), continues the attractor from 24.741 to 30 and studies its averages.

**Status.** A computer-assisted proof. Programs with guaranteed bounds establish inequalities, and written arguments derive the theorems from them. The work is AI-assisted. AI-assisted adversarial reviews checked its parts and then a draft of the paper. No human specialist has checked it. Not peer reviewed; not formally verified.

## Summary for specialists

The equations are, with $\sigma=10$ and $b=\tfrac83$,

$$\begin{gathered}\dot x=10(y-x),\\ \dot y=rx-y-xz,\\ \dot z=xy-bz.\end{gathered}$$

A turn is the piece of an orbit between two consecutive downward crossings of $z=r-1$. The non-zero equilibria are $C_\pm$, and the origin has the unstable eigenvalue $\lambda(r)=\tfrac12(\sqrt{81+40r}-11)$. Two explicit curved strips in the plane $z=r-1$, of width 0.003 and length about 10.8 in $y$, are exchanged by the symmetry. Their ends are pieces of the stable manifolds of the saddle cycles. $N$ is the number of turns up to and including the one that ends outside the strips.

- **Theorem A (the threshold).** For $24.0578\le r\le24.0580$ there is a symmetric pair of saddle cycles, located by explicit bounds. There is exactly one $r_*$ in this interval at which a branch of the unstable manifold of the origin tends to one of the two cycles. There, one branch tends to each. Moreover $24.057900388010<r_*<24.057900388011$, and the crossing has nonzero speed.
- **Theorem B (permanent chaos).** For every $r$ with $r_*<r\le24.741$ there is an open trapping region whose maximal invariant set contains the origin, is singular hyperbolic and is the $\omega$-limit set of a single orbit. It carries a unique physical measure, whose basin has full volume in the region. For $r<470/19$ the equilibria $C_\pm$ are asymptotically stable and lie outside the region.
- **Theorem C (lifetime bounds).** For all $r<r_*$ sufficiently close to $r_*$, almost every point of the strips tends to $C_+$ or $C_-$. Let the starting density lie between $m$ and $M$. There are $\delta_0>0$ and $0<c\le C$, all depending on $m$ and $M$, such that for $r_*-r<\delta_0$ the mean of $N$ lies between $C^{-1}(r_*-r)^{-\gamma_*}$ and $c^{-1}(r_*-r)^{-\gamma_*}$. Bounds of the same form hold for the elapsed time.
- **Theorem D (the limit law).** For a fixed smooth positive density,

$$\begin{gathered}\mathbb E N\sim\frac1\ell\,(r_*-r)^{-\gamma_*},\\ \Pr\Bigl(\frac{N}{\mathbb E N}>s\Bigr)\to e^{-s}\quad(s\ge0)\end{gathered}$$

as $r\uparrow r_*$, with a constant $0<\ell<\infty$ that does not depend on the density. All positive moments converge. The elapsed time obeys the same law with another constant.

- **Theorem E (an explicit case).** At $r=24.0578$, for the uniform distribution on the strips, $\Pr(N>10^9)>0.99687$ and $\mathbb E N>3.19\cdot10^{11}$. The mean elapsed time is above $1.595\cdot10^{11}$ units, and $\mathbb E N$ is finite.

The exponent is

$$\begin{gathered}\gamma_*=\frac{\lambda(r_*)}{b}\\ =\frac{3\bigl(\sqrt{81+40r_*}-11\bigr)}{16}\\ =3.99382550897\ldots\end{gathered}$$

**Not claimed.** Discovery of the transition or of the exponent; that the attractor is the only one or continues to $r=28$; typical orbits at $r=r_*$; a rate of convergence, a proved value of $\ell$ or a value of $\delta_0$; bounds that are uniform over all densities.

## Technical account

**The gap (Section 2).** The stable manifold of a cycle meets the plane in a curve, which the programs enclose for the whole interval of $r$. The signed distance between this curve and the unstable branch of the origin decreases through zero, with a derivative between $-2.053$ and $-1.348$. This gives one simple crossing. It does not exclude that a branch misses the cycle and lands on it many turns later. Sections 5 and 6 exclude that. Below $r_*$ the branches are captured by $C_\pm$, and above $r_*$ they stay in the trapping region.

**Passages near the origin (Section 4).** Orbits can stay near the origin for an arbitrarily long time, so no finite computation covers them. Differential inequalities that hold without any limit on the time control these passages.

**The attractor (Sections 6, 8 and 9).** Expansion along the strips and strong contraction across them give a singular hyperbolic set. A covering argument shows that one orbit comes arbitrarily close to every point of it. The physical measure then follows from a theorem of Araújo, Pacifico, Pujals and Viana. For $24.058\le r\le24.741$ the argument uses wider strips and a computation on 683 steps of $r$, and it does not use the cycles.

**The exponent and the limit law (Sections 7 and 10).** An orbit is lost only if it passes very close to the stable manifold of the origin. The width of the set lost in one turn is about the overshoot raised to the power $\gamma_*$, and the overshoot is nearly proportional to $r_*-r$. Bounds on the distortion over any number of turns control the density of the surviving orbits. Averages over blocks of turns then converge, and this gives the exponential law.

**The explicit case (Section 11).** At $r=24.0578$ each turn loses less than $3.13\cdot10^{-12}$ of the surviving orbits, whatever their history. This gives the bounds of Theorem E. The proved mean is about six orders of magnitude below the numerical estimate.

**A warning for simulations.** The apparent exponent rises slowly. In the numerical estimates the local slope is 3.73 between distances 0.2 and 0.1 from the border, and reaches 3.99381 only near $10^{-5}$. At distances that a direct simulation can reach, the exponent looks smaller than it is.

## Evidence, assurance and limitations

- **Programs.** 48 computations with interval arithmetic prove the inequalities. A checker then compares the printed bounds with those the paper uses, in exact fractions. It must reject 116 damaged copies of the output. No check uses an `assert` statement.
- **Two programs for Theorems A to D, one for Theorem E.** A second program with its own arithmetic, integration, search for crossings and covers repeats what Theorems A to D need. It uses the same mathematical reduction, and the producer of the first program wrote it, so it is not an independent reproduction. Theorem E rests on the first program only. The interval of width $10^{-12}$ for $r_*$ comes from one high-precision program. The first program gives the wider interval from 24.0579003875 to 24.0579003885.
- **Written proof.** The passages near the origin, the attractor, the lifetime bounds and the limit law are written arguments. No program checks them.
- **Review.** AI-assisted adversarial reviewers made five checks of parts of the work, and two more read a draft of the paper. One statement was false as printed: Theorem C had its constants in an order that made it too strong. Arguments were missing in the proof of Theorem D, and the text claimed too much for the checker. No false inequality was found. All of this was repaired. A new review of the changed proofs found no major defect. The last changes were checked by the producer only. No human specialist has checked the work. Not peer reviewed; not formally verified.
- **Replay.** The complete set of programs was run on macOS and on Linux before release. The Linux run ended with `ALL COMPUTATIONS AND CHECKS SUCCEEDED`. After packaging, the stored output was checked again and the quick selection was run on the files unpacked from the package of version 0.1.0, whose programs are identical.
- **Limitations.** The results are for exact solutions of the equations, without noise or rounding. No value is given for how close to the border Theorems C and D begin to hold. The programs trust the C++ compiler, the processor, Python and, for one program, FLINT.
- **The picture** at the top of this page and the mean near $10^{18}$ come from ordinary floating-point computations. They are not part of the proof.

## Relationship to earlier work

**The transition is not a new discovery.** Robbins (1977) reported irregular transients and coexistence in a model of a simple dynamo. Afraimovich, Bykov and Shil'nikov (1977) described the mechanism, with $r\approx24.06$, and announced a theorem about return maps under stated assumptions. A later paper of theirs gives the proofs under geometric hypotheses. Kaplan and Yorke (1979) studied the temporary chaos, called it preturbulence, and saw a roughly exponential distribution in their computations.

**The exponent is not new either.** Yorke and Yorke derived it in 1979 from the passage at the origin, assuming that the density of surviving orbits has a finite positive limit where the losses occur. Grebogi, Ott, Romeiras and Yorke (1987) gave a second heuristic derivation. Grebogi, Ott and Yorke placed the transition in their theory of crises.

**The connection has often been computed.** Dieci and Rebaza (2004) obtained 24.057900322267, which agrees with the present interval in the first seven decimals. Doedel, Krauskopf and Osinga computed the surfaces around it, and Creaser, Krauskopf and Osinga followed it in several parameters.

**Earlier proofs concern other values of $r$.** Tucker (2002) proved that the classical equations at $r=28$ have a chaotic attractor. Mrozek, Srzednicki and Wanner ([arXiv:2612.02185](https://arxiv.org/abs/2612.02185)) recently proved chaotic dynamics at $r=18$, in the regime of temporary chaos.

**What is added.** Proofs for the equations themselves: that the crossing takes place once in the interval studied, what exists on each side of it, and how the lifetime behaves. The paper knows of no earlier proof of these statements. Searches on 29 December 2026 (arXiv, DataCite, OpenAlex, GitHub and the web) found none. They have a limited scope. Many results were judged by title or abstract, the paper of Robbins was seen in abstract only, and the 1982 book of Sparrow on these equations was not consulted. The record in the package lists the queries that bear on the claims, each with its date, time and service.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed eleven phrases as search queries, of which only one had been sent, and to one service. The statements on how far two papers were read are also more exact now. The mathematics is unchanged: the theorems, the proofs and the programs are the same.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in dynamical systems | A classical transition proved in the original equations, with an attractor that appears at an unstable connection and coexists with two stable equilibria | Two parameters are fixed; nothing for $r$ above 24.741 |
| Physicists who study transient chaos | A proved lifetime law, with its exponent and its exponential distribution, for a textbook example | Starts in two narrow strips; the constant is not known |
| Researchers in computer-assisted proof | Validated integration combined with an analysis of arbitrarily long passages at a saddle, uniform up to the threshold | Trusts the compiler and the processor; not formally verified |
| Anyone who simulates chaotic systems | An explicit case in which a billion turns of chaos say almost nothing about the final state | Exact solutions without noise or rounding |

## Why the problem matters

Long simulations are often read as evidence that a motion is permanently chaotic. This example shows how weak such evidence can be. On one side of the border the chaos never ends. A ten-thousandth of a unit to the other side, almost every motion from the strips ends in a steady state, but more than 99.687% of them not within the first billion turns. Only a proof separates the two cases. The Lorenz equations are the natural place for it, because the transition in them has served as a model of how chaos becomes permanent since the 1970s.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25757092](https://doi.org/10.5281/zenodo.25757092)) or the GitHub release, download these files into one folder:

- `lorenz-permanent-chaos-threshold.zip`: the paper with its source, the programs, their output and the documentation
- `lorenz-permanent-chaos-threshold.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3 and a C++17 compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q lorenz-permanent-chaos-threshold.zip -d lorenz
cd lorenz
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install python-flint==0.9.0
cd package
../../env/bin/python check_records.py
../../env/bin/python run_all.py --threads 2
```

Both digest checks must report `OK` for every file. The check of the stored output takes a few seconds and ends with `ALL 48 STORED RECORDS ACCEPTED. Nothing was recomputed.` The complete run takes about 40 minutes of processor time, must exit with status 0 and ends with `ALL COMPUTATIONS AND CHECKS SUCCEEDED`. With `--quick` it makes a selection that takes a few minutes and ends with `QUICK SELECTION SUCCEEDED. This selection does not prove the theorems.`

## The most valuable next projects

- Continue the attractor from 24.741 to the classical value 28 (done in the companion paper, up to 30).
- Enclose the constant $1/\ell$, and bring the proved mean at $r=24.0578$ close to the numerical estimate.
- Describe typical motions exactly at the border.
- Decide the fate of almost every motion in the whole space just below the border.
- Follow the border as a curve when the numbers 10 and 8/3 change.
- A specialist check of the written arguments, above all Sections 4, 7 and 10, and an independent reimplementation of the programs, including those for Theorem E.

## What is in the evidence package

One ZIP file, `lorenz-permanent-chaos-threshold.zip`, contains:

- `paper/`: the 51-page paper, its LaTeX source, bibliography and figures.
- `package/`: the programs, the complete output of one run, the checker with its damaged copies, and the data of the figures. Its `README.md` says which program proves which statement. The folder `numerical/` holds the estimates of the mean lifetime, which are not part of the proof.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF files keep their own licences.
