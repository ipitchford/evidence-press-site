## Summary

**The question.** Take a chaotic system and push it gently, in a steady rhythm. Can its response be read off from watching the same system undisturbed?

It is tempting to say no. In a chaotic system the smallest push changes everything that happens later, so a single run with the push soon has nothing in common with the run without it. But an average is a different matter. Physicists have long used formulas that predict the average response to a weak push from the statistics of the undisturbed system. Whether such formulas are true for a given chaotic system is a mathematical question, and it is often open.

**The setting.** The paper answers it for the three equations with which Edward Lorenz showed in 1963 why long forecasts fail. One number in them measures the strength of heating. Its classical value is 28. Here the heating is changed slightly and rhythmically around that value: it becomes $28+\varepsilon\cos\omega t$, where $\varepsilon$ is the strength of the push and $\omega$ sets its rhythm.

**The answer: yes, to first order.** "First order" means the part of the response that is proportional to the strength of the push.

- **A brief push is forgotten.** Push the undisturbed system once, very briefly, and follow the average change that results, to first order. It dies out exponentially fast.
- **Many runs.** Start many runs from the undisturbed system's own statistics and switch on a weak push of any shape. For a long but limited time, the average over the runs follows the formula.
- **One unlimited record.** Keep the period and the small strength fixed. Almost every start near the attractor, the set to which the motion settles down, then leads to the same long-run statistics. These are the undisturbed statistics plus the predicted first-order term, up to an error that is small compared with the strength of the push. So the rhythm that the push leaves in one endless record is the predicted one, up to such an error.

**What this does not say.**

- The predicted response may be zero for a particular rhythm and quantity. Then the theorem says only that the response is smaller than first order.
- The period is fixed first, and the proof gives no number for how weak the push must be.
- It does not say how long a record has to be.
- It says nothing about the real climate or about climate models. The equations are far too simple for that.

**The formulas are not new.** They go back to Kubo, Ruelle and Lucarini, and they were expected to hold here. Reick and Lucarini had studied the response of these equations numerically. The paper adds the proof for these equations.

**Companion.** The proof builds on [Averages over the Lorenz attractor vary smoothly with the parameter](https://evidencepress.org/releases/lorenz-attractor-smooth-averages/) (doi:[10.5281/zenodo.25757057](https://doi.org/10.5281/zenodo.25757057)). That paper treats a change of the heating that is made once and for all, and part of its proof is done by computer.

**Status.** A written proof that rests on the companion and on published theorems. The work is AI-assisted. No human specialist has read it. Not peer reviewed; not formally verified.

## Summary for specialists

The forced equations are, with $|h|\le1$ continuous,

$$\begin{gathered}\dot x=10(y-x),\\ \dot y=(r+\varepsilon h(t))x-y-xz,\\ \dot z=xy-\tfrac83z.\end{gathered}$$

Let $\Phi^t$ be the flow for $\varepsilon=0$, $\mu$ its physical measure, $X=(0,x,0)$ the direction of the forcing, and $A$ a smooth function of the state. The response function and the susceptibility are

$$\begin{gathered}K_A(t)=\int X\cdot\nabla(A\circ\Phi^t)\,d\mu,\\ \chi_A(\omega)=\int_0^\infty e^{i\omega t}K_A(t)\,dt.\end{gathered}$$

- **Theorem I (decay).** For each $r$ in some open interval around 28 there is $c>0$ with $K_A(t)=O(e^{-ct})$. So $\chi_A$ is holomorphic in the half-plane $\operatorname{Im}\omega>-c$, and $\chi_A(0)$ is the derivative of $\mu(A)$ with respect to $r$. For $A=z$ this gives Lucarini's law $\chi_z(\omega)=-\mu(x^2)/\omega^2+O(|\omega|^{-3})$ and two sum rules. Two sum rules hold for every smooth real $A$.
- **Theorem II (an ensemble over a growing time).** For each $r$ in such an interval, for every continuous $h$ with $|h|\le1$ and for $0\le T\le|\varepsilon|^{-1/6}$, the ensemble that starts in $\mu$ satisfies the first-order formula at time $T$ with an error $O(|\varepsilon|^{16/15})$.
- **Theorem III (periodic forcing, $r=28$).** Fix a period $P$, let $h$ have this period, and let $|\varepsilon|<\varepsilon_P$. Almost every start near the attractor has the same long-run statistics $\nu_{\varepsilon,s}$ at the phase $s$, and

$$\begin{gathered}\nu_{\varepsilon,s}(A)=\mu(A)\\ {}+\varepsilon\int_0^\infty h(s-u)K_A(u)\,du\\ {}+O_{P,A}(|\varepsilon|^{4/3}).\end{gathered}$$

For $h(t)=\cos\omega t$ with $\omega=2\pi/P$, and for almost every start,

$$\begin{gathered}\lim_{N\to\infty}\frac{2}{NP}\int_0^{NP}e^{i\omega t}A\,dt\\ =\varepsilon\chi_A(\omega)+O_{P,A}(|\varepsilon|^{4/3}).\end{gathered}$$

**Not claimed.** Values for $\varepsilon_P$ or for any other constant; a rate of convergence for one record; bounds that are uniform in all periods; that $\chi_A(\omega)\ne0$; anything beyond first order; that the exponents are the best possible; Theorem III for other values of $r$; other forcings or larger systems.

## Technical account

**Why the response function decays (Sections 3 and 4).** The derivative of $A\circ\Phi^t$ grows exponentially along the unstable direction, so the decay of $K_A$ has to come from cancellation. The measure $\mu$ is approximated by smooth densities on surfaces that contain the flow direction and lie close to the unstable one. On such a surface one can integrate by parts, and the exponential mixing proved by Araújo and Melbourne applies.

**An ensemble (Section 6).** For Theorem II it is enough to compare the forced and the undisturbed motion over a time that grows slowly as $\varepsilon\to0$. This part uses the averages paper only.

**One endless record needs more (Sections 7 to 14).** Here time goes to infinity first, with $\varepsilon$ fixed. One needs one rate of convergence that serves all small $\varepsilon$ at once. The forced system, looked at once per period, is a map of space close to the undisturbed time-$P$ map. The proof follows measures on small discs transverse to the contracting direction, replaces the map by a chain in which discs are chosen at random, and shows that this chain smooths. The smoothing works because the unstable direction at a point depends on the past of the orbit. Section 9 proves this dependence, and an argument with entropy turns it into the estimate that is needed.

**Put together (Section 15).** With one rate for all small $\varepsilon$, the long-run statistics are compared with an ensemble after a time of order $\log(1/|\varepsilon|)$, and the first-order formula follows.

## Evidence, assurance and limitations

- **Written proof.** No program checks it, and it adds no computation of its own to the proof.
- **What it rests on.** The averages paper, which is unrefereed and partly computer-assisted, and published theorems on the return map, the contracting direction, mixing and entropy. The proofs of these results were not checked again. If one of them were wrong, the theorems would be affected.
- **Review.** AI-assisted. One reader read the complete proof in full. Another then read the assembled paper in full and found it ready after listed changes. These were made and checked. That check gave six further points, and the author of the text made and verified them. No further reader read the complete final text. This was not an independent replication, and the work is not peer reviewed.
- **Simulations.** A figure and a table compare the prediction with simulated records at the strengths 0.1 and 0.25. They illustrate the prediction and do not test the theorem, because the theory does not tell whether these strengths are small enough. At 0.1 the differences are at most about two combined standard errors. At 0.25 some are much larger. The theorem does not exclude this.
- **Limitations.** First order only, a fixed period, no constants, no rate for one record.

## Relationship to earlier work

**The formulas.** The response formula is due to Kubo (1957) in statistical mechanics and to Ruelle for chaotic flows. Ruelle proved it for hyperbolic flows without equilibria (2008), noted in 2009 that numerical studies suggest a similar behaviour of the Lorenz system, and called for a mathematical study. Reick (2002) studied the linear response of the Lorenz system numerically. Lucarini (2009) derived the sum rules and the high-frequency law for it and tested them numerically.

**The forced system: the preprint of Chandler.** The closest work is a preprint of J. Chandler (2026, doi:[10.5281/zenodo.25296043](https://doi.org/10.5281/zenodo.25296043)). Its Theorem B already shows that the weakly forced system of fixed period has unique long-run statistics and that they tend to the undisturbed ones as the push goes to zero. Most ingredients of Sections 8 to 13 come from it: the overlapping discs and the random choice between them, the recovery of the true orbit, the criterion on inverse paths with its proof by entropy, and a fractional Sobolev inequality. That preprint credits the idea of using transversality in this way to Tsujii. None of its statements is a premise here.

**Other systems.** Galatolo and Lucarini (2026) prove a response formula in discrete time for sequences of maps that lose their memory, under further conditions. Araújo and Melbourne (2016) proved exponential mixing for the classical Lorenz flow, which is one of the inputs.

**What is added.** To the knowledge of the author, three things are new for these equations: the exponential decay of the response function, the first-order formula over a time that grows as the push weakens, and the first-order expansion of the long-run statistics under periodic forcing with an error bound. Searches on 29 December 2026 (OpenAlex, Crossref, DataCite, GitHub, arXiv listings and the web) found no earlier proof. Their scope is limited, and most results were judged by title or abstract.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in dynamical systems | Linear response to time-dependent forcing for a singular hyperbolic flow in its original equations | Rests on a partly computer-assisted preprint |
| Researchers who compute responses of chaotic models | A standard test case in which the first-order formula is known to hold | No value for an amplitude that is small enough |
| Statistical physicists | Dispersion relations and sum rules with a proof for a dissipative chaotic system | The coefficient may be zero at some frequencies |
| Teachers of chaos | A precise sense in which the average response is predictable when single runs are not | Three equations, not the climate |

## Why the problem matters

Much is learned about complicated systems by pushing them, or by asking what a push would do. It would be useful to learn the answer from the undisturbed system alone. The formulas for this are widely used, but for chaotic systems a proof is seldom at hand, and there are simple chaotic systems in which averages do not respond in proportion to a change. For the best-known example of chaos, a weak periodic change of the heating is now covered by a proof.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25761516](https://doi.org/10.5281/zenodo.25761516)) or the GitHub release, download these files into one folder:

- `lorenz-weak-periodic-heating-response.zip`: the paper with its source, the programs and data of the illustration, the records and the documentation
- `lorenz-weak-periodic-heating-response.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.13 and a C compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q lorenz-weak-periodic-heating-response.zip -d response
cd response
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install -r requirements.txt
../env/bin/python -B replay.py
```

Both digest checks must report `OK` for every file. The last command takes less than a minute and ends with `ALL PASS`. It computes the figure, the table and the stated numbers again from the stored data, compiles the three simulation programs and runs each very briefly, and confirms that altered copies are rejected. It concerns the illustration only. It does not check the proof, and it does not repeat the long simulations.

## The most valuable next projects

- Compute the constants, and so give a strength of the push for which the formula is certified.
- Bound the fluctuations of one record, and so say how long a record must be.
- Make the bounds uniform for very short and very long periods.
- Treat other forcings, and systems with more than one contracting direction.
- A specialist check of the written proof, above all Sections 7 to 14.

## What is in the evidence package

One ZIP file, `lorenz-weak-periodic-heating-response.zip`, contains:

- `paper/`: the 36-page paper, its LaTeX source and bibliography, and in `paper/figures/` the figure, the simulation programs, their stored output and the scripts that evaluate it.
- `records/`: the searches for earlier work, string by string, and how far each cited work was read.
- `replay.py`, `requirements.txt`: the short run described above.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF files keep their own licences.
