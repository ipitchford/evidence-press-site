## Summary

**What it is about.** Give every star in a cluster a small push towards the centre. The cluster begins to pulsate. Does it ring for ever, or does it fall silent? In the model studied here there is no friction. The pull of the pulsation can still fade, because the stars swing in and out at different rates and drift out of step.

**One number decides.** King's models are the standard models of star clusters with a sharp upper limit on the energy of the stars. Up to a choice of units they differ in one number, the depth $k$ of the gravity well in which the stars move. It is measured from the centre up to the energy limit. Astronomers usually call it $W_0$. The paper proves, with the help of a computer, that for depths up to 2.75 there is exactly one critical depth. It lies between 2.03 and 2.07.

- **Shallower than the critical depth**, exactly one lasting oscillation is possible, with a single frequency. Whether a cluster takes it up depends on the disturbance.
- **From the critical depth up to 2.75** there is no lasting oscillation. Apart from a possible steady change, the pull of the disturbance dies away.

**What changes at the critical depth.** The lasting oscillation is slower than the in-and-out swing of every star, so no star keeps step with it. As the depth rises to the critical value, its frequency approaches that of the slowest swings. These belong to orbits that plunge through the centre and climb almost to the energy limit. At the critical depth the gap closes, and the lasting oscillation is gone. The paper also shows how fast the gap closes, and what one measurable signal does on each side.

**The question had been asked.** Computer simulations by Straub (2024) showed lasting pulsations at least for depths from 1/2 to 3/2, and fading ones at least from 5/2 to 4. What happens in between remained open.

**What it does not settle.** The equations are linearised, which means that they describe very small disturbances. The disturbances are spherical, and the cluster is alone in space, without collisions between stars. Nothing is proved about real clusters, which are often fitted with larger depths. No speed is given for the fading at a fixed depth. For depths between 2.75 and 6 the paper excludes only lasting oscillations that are slower than the swing of every star.

**Status.** A computer-assisted proof. Programs with guaranteed bounds establish inequalities, and written arguments derive the theorems from them. The work is AI-assisted, and so were the reviews that checked it. No human specialist has checked it. Not peer reviewed; not formally verified.

## Summary for specialists

The equilibrium is $f_0=(e^{u}-1)_+$ with $u=E_0-E$, and $k=E_0-\Phi(0)=W_0$. For spherical perturbations supported on $u>0$, with finite norm $\iint|f|^2/F'(u)$, where $F(u)=(e^u-1)_+$, the paper studies the linearised Vlasov–Poisson equation

$$\begin{gathered}\partial_tf+\mathcal T f+F'(u)\,w\,\Phi_f'=0,\\ \Delta\Phi_f=4\pi\int f\,dv.\end{gathered}$$

Here $w$ is the radial velocity and $\mathcal T$ the derivative along equilibrium orbits. The part of $f$ that is odd in $v$ obeys $\ddot o=-\mathcal A o$ with the Antonov operator $\mathcal A$. Let $T_0$ be the largest radial period and $\Sigma=(2\pi/T_0)^2$.

- **Theorem A (King's models, $0<k\le2.75$).** There is a $k_*$ with $2.03<k_*<2.07$. For $k<k_*$ the operator $\mathcal A$ has exactly one eigenvalue. It is simple and lies in the gap $(0,\Sigma)$. For $k_*\le k\le2.75$ there is none. In both cases the spectrum on $[\Sigma,\infty)$ is purely absolutely continuous. Every solution of finite norm is the sum of a stationary part, an oscillation at the one frequency if $k<k_*$, and a remainder. As $|t|\to\infty$ the force of the remainder tends to zero in $L^2(\mathbb R^3)$, and its density tends to zero weakly in $L^2(\mathbb R^3)$. If $\lambda=(1-\delta)\Sigma$ is the eigenvalue, then

$$\delta\log\frac1\delta\sim C_0\,(k_*-k)\qquad(k\uparrow k_*),$$

with $0<C_0<\infty$. At $k=k_*$ the limiting frequency carries no eigenfunction.

- **Theorem B (three laws of merging).** Let $F'(u)=u^{p-1}\varphi(u)$ with $p>\tfrac12$ and $\varphi$ continuous and positive, also at $u=0$. The theorem assumes regular dependence on the depth, that the longest radial period occurs only in the limit of a radial orbit at the energy cutoff, that the period falls at first order in $u$ and in $L$ (the squared angular momentum), and that the norm $\mu(k)$ of the response operator at the edge passes through 1 with negative slope. Then $k_*-k$ is asymptotically proportional to $\delta^p$ for $p<1$, to $\delta\log(1/\delta)$ for $p=1$, and to $\delta$ for $p>1$. King's law is the borderline case $p=1$. At $k_*$ the edge $\Sigma$ is an eigenvalue exactly when $p>1$.
- **Theorem C (laws close to King's).** For $(p,\varphi)$ in an open neighbourhood of $(1,\exp)$ and $1.5\le k\le2.5$, there is again exactly one critical depth in $(2.03,2.07)$ for the mode in the gap, and Theorem B applies there. No size is given for the neighbourhood.
- **Theorem D (a signal in the kinetic energy).** After a uniform inward velocity kick, take the sine coefficient of the first variation of the kinetic energy in a suitable time window, at a frequency tuned to the model. In the joint limit $k\to k_*$ at a fixed scaled time $\tau>0$, this coefficient times a logarithmic factor tends to a constant $A_*>0$ from below and to $A_*e^{-\tau}$ from above. This holds for $p=1$ under the conditions of Theorem B, and in particular for King's models.
- **Deeper models.** For $2.5\le k\le6$ there is no eigenvalue in $(0,\Sigma]$. For $k>2.75$ eigenvalues above $\Sigma$ are not excluded.

**Not claimed.** Anything about the nonlinear equations or about disturbances that are not spherical; a rate of decay at a fixed depth; anything beyond the partial statement above for depths over 2.75; discovery of the oscillation or of the criterion that decides it.

## Technical account

**From stars to one number (Sections 2 and 4).** A mode in the gap exists exactly when $\mu(k)>1$, where $\mu$ is the norm of a compact operator $M$ on radial force fields. It describes how the freely moving stars respond to a field that oscillates at the edge frequency $\sqrt\Sigma$. The criterion goes back to Mathur (1990).

**One crossing (Section 4).** The programs prove $\mu>1.0017$ at $k=2.03$ and $\mu<0.999$ at $k=2.07$. The bound $\lVert M+2\,\partial_kM\rVert<0.994$ for $1.5\le k\le2.5$ lets every level of $M$ cross 1 only downwards as $k$ grows. For depths up to 1.5, $\mu>1.0045$ and the second level stays below 1. From 2.5 to 6 the norm stays below $0.995$.

**The slowest orbit (Sections 3 and 8).** The argument needs the longest period to belong, in the limit, to the plunging orbit at the energy cutoff. This is proved for every depth up to 6. It fails at the depths 7.25, 7.3125, 7.5, 8 and 9, where an orbit with some angular momentum is slower. At the first three of these depths the paper therefore finds a different slowest orbit from the one reported in an earlier numerical survey. The effect is small, about one part in ten thousand at depth 7.5. The abstract of Z. He ([doi:10.5281/zenodo.24793364](https://doi.org/10.5281/zenodo.24793364), 3 December 2026) had already stated that at depth 10 an orbit with angular momentum has a longer period than the plunging orbit at the cutoff.

**No mode among the orbital frequencies (Section 6).** An eigenfunction above the edge would have to be out of contact with every resonant orbit. This makes it possible to subtract the resonant part from a quadratic form. If the rest is below 1, there is no eigenvalue. The programs bound it below $0.976$ for every frequency from the edge upwards and every depth up to 2.75.

**Why the pull fades (Section 7).** Once the one possible oscillation is taken away, no eigenvalue and no singular continuous spectrum is left, and the Riemann–Lebesgue lemma applies to what is left of the solution. A compactness argument then turns weak convergence into convergence of the force. The distribution of the stars in phase space does not itself settle in norm.

**The logarithm (Section 5).** For King's law the density that enters the response vanishes linearly at the edge. The squared norm of the only candidate for an eigenfunction there then diverges logarithmically. This is why the critical frequency carries no eigenfunction, and why the gap closes slightly faster than linearly.

## Evidence, assurance and limitations

- **Programs.** The paper takes nine groups of inequalities from computation, proved with interval arithmetic and explicit allowances for rounding. There are 768 computations in two parts: 169 for depths from 1.5 to 2.5 and 599 for the other depths. Damaged inputs must be rejected in every run. No check uses an `assert` statement.
- **Runs.** Every computation has been run in full on macOS, each part in a run of its own. The first part has also been run in full on Linux, and all 225,072 exact numbers agree with those from macOS. So has the second part, and all 315,574 exact numbers agree there too. There has been no single run of all 768.
- **A second calculation.** Separately written programs confirm what the proofs take from the first eight groups. They rely on the same written reductions, come from the producer of the paper and are not in the package. For the ninth group, the five deep models of the previous section, the comparison was with ordinary numerical values only.
- **Written proof.** The reduction to fields, the counting argument, absolute continuity, the laws of merging and the statement on the kinetic energy are written arguments. No program checks them.
- **Review.** AI-assisted adversarial reviews checked the parts of the argument and then successive drafts of the whole paper. They found no gap that overturns a result. They found a uniformity statement that was too strong in a supporting estimate, an inequality printed in the reverse direction, a missing argument, incomplete documentation of the computed tests and a checker of stored records that accepted several kinds of damaged or inconsistent records. All of this was repaired. The last review read the whole of the fifth draft, reran 11 of the 768 computations and asked for six small changes, which were made. No reviewer read the text again after that. No human specialist has checked the work. Not peer reviewed; not formally verified.
- **Limitations.** The results concern exact solutions of an idealised, linearised equation. The limits are limits of infinite time, while a real cluster changes slowly through encounters between its stars. The programs trust the C++ compiler, the processor and Python.
- **The picture** at the top of this page shows two wells computed from King's equations in ordinary arithmetic. The two signals in it are sketches. None of it is part of the proof.

## Relationship to earlier work

**The oscillation is not a new discovery.** Antonov (1961) introduced the operator. Mathur (1990) reduced the search for pulsations below the orbital frequencies to a compact operator. Hadžić, Rein and Straub (2022) made this a theorem for the Vlasov–Poisson system, and Kunze developed the same principle in a monograph and lecture notes. The simulations in Straub's paper and thesis showed the transition, and Straub asked for a proof that lasting oscillations do not come back as the depth grows.

**Flanagan's drafts.** In December 2026 Flanagan made public several computer-assisted drafts, which are not refereed. For King's models they claim that the oscillation exists for depths up to 1 and in the limit of depth zero. They also give a numerical estimate, without proof, that it disappears near depth 2. For some other models, the polytropes, they claim that there are no such modes, or that the disturbance decays. Four parts of the present argument follow these drafts, and the paper lists them. They include the facts about orbital periods and the subtraction of the resonant part.

**Damping with a central mass.** Hadžić, Rein, Schrecker and Straub (2025) proved that the cutoff exponent decides between damping and oscillation for small shells around a point mass. Hadžić and Schrecker obtained quantitative decay.

**Periods and energy.** The abstract of Z. He ([doi:10.5281/zenodo.24793364](https://doi.org/10.5281/zenodo.24793364), 3 December 2026) states for every depth that, at fixed angular momentum, the radial period increases with the energy. This is Proposition B.1 of the paper, which gives a written proof. Only the abstract was seen, in the record held by DataCite; the record is no longer available at Zenodo.

**A different question.** A separate December 2026 deposit (Maeda, [doi:10.5281/zenodo.25568063](https://doi.org/10.5281/zenodo.25568063)) concerns a different question: at which central depth relativistic clusters, King models among them, lose linear stability in the Einstein–Vlasov system. Only its public description was consulted for this page.

**Threshold laws.** Power, logarithmic and linear laws at the edge of a continuum are well known for Schrödinger operators. The paper does not claim them as new. It proves them for a self-gravitating stellar system.

**What is added.** The paper locates the change from one lasting frequency to none and proves what happens on each side. As far as it knows, it gives the first proof that an isotropic King model without a central mass has no undamped spherical modes. Searches on 28 and 29 December 2026 found no earlier claim of this. They have a limited scope: many results were judged by title or abstract, Kunze's monograph was not read, the volume and pages of Antonov's paper were not verified, and GitHub code search was unreliable at the time. `RESEARCH_GATES.json` lists the queries that bear on the claims, each with its date and service.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: of the ten phrases it listed as search queries, eight had not been run and two had been sent only to some of the services named. Version 0.1.0 also omitted the credit to Z. He, although the searches had found the abstract. The credit is now given, and the statements on the reviews are more exact. The mathematics is unchanged: the theorems, the proofs and the programs are the same.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in stellar dynamics | A located transition in a standard family of models, against which simulations and mode calculations can be tested | Linearised and spherical; clusters are often fitted with larger depths |
| Analysts who study the Vlasov–Poisson system | A complete spectral picture for $0<k\le2.75$, and the three laws of merging for general cutoffs | The proof for King's models rests on computed inequalities |
| Researchers in computer-assisted proof | Bounds that are uniform in the depth and in all frequencies above the edge | Trusts the compiler and the processor; not formally verified |
| Anyone who simulates clusters near the transition | A warning: close to the critical depth the oscillation is almost indistinguishable from the slowest orbits | The bracket from 2.03 to 2.07 is too wide for the test in Theorem D |

## Why the problem matters

A star cluster has no friction on the time scales considered here, yet disturbances in simulated clusters often fade. Others seem to last. Simulations cover a finite time, and near the transition they cannot tell a true oscillation from a very slow fading. For one standard family of models, and for small spherical disturbances, a proof now separates the two cases. The critical depth is a property of the equilibrium alone.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25756859](https://doi.org/10.5281/zenodo.25756859)) or the GitHub release, download these files into one folder:

- `king-cluster-oscillation-threshold.zip`: the paper with its source, the programs and the documentation
- `king-cluster-oscillation-threshold.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.9 or later and a C++17 compiler (GCC or Clang), on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q king-cluster-oscillation-threshold.zip -d king
cd king
shasum -a 256 -c SHA256SUMS
cd package
python3 run_all.py --quick
python3 run_all.py --part narrow --jobs 4
python3 run_all.py --part wide --jobs 4
```

Both digest checks must report `OK` for every file. The quick run takes about eight minutes on one processor and ends with `QUICK RUN SUCCEEDED. It does not prove the inequalities of the paper.` The two parts take about four and a half hours of processor time together. Each must exit with status 0. They end with `ALL 169 COMPUTATIONS OF THE PART 'narrow' SUCCEEDED (fresh run). The other part was not run.` and the same line for the 599 computations of the part `wide`. The programs prove inequalities. The theorems follow from them by the written arguments.

## The most valuable next projects

- Exclude, or find, lasting oscillations among the orbital frequencies for depths from 2.75 to 6.
- Treat the deeper models, in which another orbit is the slowest.
- Prove a rate of decay at a fixed depth above the critical one.
- Compute the critical depth accurately enough for the test in Theorem D.
- Allow disturbances that are not spherical, and then the nonlinear equations.
- A specialist check of the written arguments, above all Sections 4 to 7 and Appendix A, and an independent reimplementation of the programs.

## What is in the evidence package

One ZIP file, `king-cluster-oscillation-threshold.zip`, contains:

- `paper/`: the 52-page paper, its LaTeX source and bibliography.
- `package/`: the programs, the bounds they must meet, the checker and the damaged inputs. Its `README.md` says which program proves which statement. Appendix A of the paper says what each test has to prove. The output of the producer's runs is not included, and only a new run establishes the values.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF files keep their own licences.
