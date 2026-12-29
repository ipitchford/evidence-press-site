## Summary

**What it is about.** Some waves pile up on themselves until they break down at a point in finite time. Some do not. Between the two there can be a wave balanced on a knife edge: left exactly alone it breaks down in its own special way, and the smallest push sends it to one fate or the other. Such borderlines matter because they organise everything near them. Simulations of black-hole formation show one, and wave maps, whose values lie on a sphere, are a simpler model that has been studied with that comparison in mind.

**The question.** For wave maps from ordinary space-time into the three-dimensional sphere, with a rotational symmetry called corotational, the simplest breakdown follows a fixed profile, $f_0(y)=2\arctan y$, drawn on an ever smaller scale. It is stable: nearby waves break down in the same way. A second profile, $f_1$, is unstable in exactly one genuine direction. In 2000, simulations by P. Bizoń, T. Chmaj and Z. Tabor, and separately by S. Liebling, E. Hirschmann and J. Isenberg, placed $f_1$ on the borderline between breakdown and no breakdown. Can that be proved?

**The answer here.** Close to $f_1$, yes. The paper proves that a smooth dividing surface separates the nearby starting states.

- **On the surface**, the wave breaks down with the unstable profile $f_1$.
- **On one side**, it breaks down earlier, with the stable profile $f_0$. The paper gives a law for how much earlier.
- **On the other side**, it is still regular at the place and time where $f_1$ would have broken down, and in a neighbourhood of that point.

**What it does not settle.** The theorem is local. It does not say how large the neighbourhood is, or what happens much later on the regular side, where another breakdown is not excluded. It proves nothing about gravity or black holes.

**Status.** A computer-assisted proof: written arguments reduce the theorem to finitely many inequalities, which are checked in interval arithmetic in about nine minutes. The work is AI-assisted and was checked by AI-assisted adversarial review. Not peer reviewed; not formally verified.

## Summary for specialists

Let $u(s,r)$ be the polar angle of a corotational map from $\mathbb R^{1+3}$ into $S^3$ and $\psi=u/r$:

$$u_{ss}=u_{rr}+\frac2r u_r-\frac{\sin 2u}{r^2}.$$

Self-similar solutions are $u=f(r/(T-s))$. The first excited profile $f_1$ crosses $\pi/2$ once in the light cone and is enclosed with $f_1'(0)=21.757414181\ldots$ Data are taken in $Y=H^4\times H^3$ (radial functions of $x\in\mathbb R^5$) on a ball slightly larger than the base of the cone. Rescaled states are compared in $H^3\times H^2$ on the unit ball.

- **Theorem 1.1.** On an open neighbourhood of $0$ in $Y$ there are $C^1$ functions $T(v)$ and $a(v)$ with $T(0)=1$, $a(0)=0$, such that the solution with data $F_1+v$ behaves as follows.
- **Case $a(v)=0$.** Blow-up at $(T(v),0)$ with profile $f_1$. These data form a $C^1$ hypersurface.
- **Case $a(v)>0$.** There is a unique central blow-up time $\widehat T(v)<T(v)$, with profile $f_0$. The gain is given by the law below, in which $c$ is continuous and has a positive limit as $v\to0$ on this side.
- **Case $a(v)<0$.** The solution exists in the backward cone of $(T',0)$ for some $T'>T(v)$, so it is regular near $(T(v),0)$. It is smooth there if $v$ is smooth.

$$\begin{gathered}T-\widehat T=c(v)\,a(v)^{1/\lambda_*}\,T,\\ 0.63895162<c(v)<0.63895323,\\ 6.33362532<\lambda_*<6.33362533.\end{gathered}$$

- **Corollary 1.2.** The same alternative and law hold along every $C^1$ curve of data that crosses the hypersurface with nonzero speed.
- **Proposition 3.5.** In $\operatorname{Re}\lambda\ge-1/32$ the linearization at $f_1$ has only the gauge mode $1$ and $\lambda_*$, both algebraically simple. The count for $\operatorname{Re}\lambda>1$ is due to Bizoń and to Donninger and Aichelburg.
- **Theorem 7.1.** An explicit test on a state that guarantees blow-up with profile $f_0$, with the explicit rate exponent $9/20$.

The functions $a$ and $c$ depend on the normalisation of the unstable mode, $e_*(0)=1$, and on its fixed extension beyond the cone.

## Technical account

**The unstable direction (Sections 2–4).** In coordinates that shrink with the light cone, $f_1$ is a stationary point. Its linearization has two growing modes. One, the gauge mode, only records a change of the blow-up time. The other, with rate $\lambda_*$, is genuine. Interval arithmetic encloses $f_1$ and counts the modes. An invariant-manifold argument then gives the hypersurface, and shows that every nearby solution off it leaves along one of two branches of a single orbit. So two particular orbits decide the fate of every nearby solution.

**Starting the two orbits (Section 5, Appendix A).** Near $f_1$ the orbit is a convergent series. The program encloses the first 110 terms, and a written induction bounds all the others.

**The regular branch (Section 6).** The negative branch is followed by 80 enclosed time steps. The amount by which the true solution may differ from the computed one is controlled by a scalar comparison equation, which works because the kernel of the wave equation in three dimensions is positive. The orbit is carried past the vertex: the comparison solution lives until at least $1.725$ on a scale where $1$ is needed.

**The region of capture (Section 7).** Known stability theorems for $f_0$ do not say how close a solution has to be. The paper builds an explicit region around $f_0$ and an explicit test for entering it.

**The collapsing branch (Section 8).** The positive branch is followed by 144 enclosed time steps, to rescaled time $5.76$. There it passes the test: the size of the remainder is below $0.29424$, and $0.35$ is allowed.

**From two orbits to all nearby data (Section 9).** Continuous dependence carries both conclusions to every solution that leaves close enough to $f_1$. The lifetime law follows from the time a solution needs to leave.

## Evidence, assurance and limitations

- **Written proof.** The hypersurface, the exit argument, the comparison principles, the capture theorem and the passage from two orbits to all nearby data are proved in the paper. Glogić's theorem on compact perturbations of semigroups (2022, Theorem B.1) and standard facts are used as published.
- **Programs.** Four components in `certificates/` check the inequalities in Arb ball arithmetic: `spectrum/` (the profile, the mode count, the growth rate), `f0/` (the region of capture), `plus/` and `minus/` (the two branches). Deliberately altered inputs must be rejected. The programs contain no `assert` statement, so running them with `python -O` disables nothing.
- **Review.** AI-assisted adversarial review of each component, of the argument that joins them and of the paper. The mode count was made by two separately written programs, which agree. Both orbits were recomputed by separately written numerical evolutions, which agree with the enclosed ones. Reviewers found defects in earlier drafts, including one in a first program for the mode count. They were repaired before release, and the conclusions did not change. The last reviewer advised holding the release because of errors in the text of the appendices, two bounds rounded the wrong way and an incomplete archive; nothing was found against the theorem, and these points were put right before release. The final text changes, and the credits to earlier literature added after that review, were checked by the producer only. Not peer reviewed; not formally verified. The record is in `ASSURANCE.md`.
- **Replay.** The frozen package was replayed once from a fresh extraction with `./replay.sh full -O` (CPython 3.14.7, python-flint 0.9.0, FLINT 3.6.0, arm64 Mac): exit status 0 and the final line `PASS full | spectrum, f0, plus, minus`. The research CI on Linux checks every digest and runs the quick replay at every push. These are replays by the producer, not an independent reproduction.
- **Limitations.** The proof trusts Arb, python-flint, the interpreter and the agreement between the formulas in the text and in the programs. The neighbourhood has no stated size. Uniqueness of $f_1$ among profiles with one crossing is not claimed. Only corotational maps are covered.

## Relationship to earlier work

The picture is not new; the proof of its local form is what this paper adds. Bizoń (2000) constructed the profiles $f_n$, counted their unstable modes and discussed $f_1$ as the critical solution. Bizoń, Chmaj and Tabor (2000) and Liebling, Hirschmann and Isenberg (2000) found it numerically at the threshold. Bizoń, Chmaj and Tabor conjectured that its stable manifold is the threshold for a large set of data, computed the growth rate, and derived a logarithmic law for the time a solution spends near $f_1$. Donninger and Aichelburg (2009) gave a complete proof of the mode count above the gauge mode. Biernat, Bizoń and Maliborski (2017) gave evidence for the same picture in dimensions three to six. The conjecture about a large set of data remains open.

Two-sided theorems exist for other equations. Krieger, Nakanishi and Schlag (2014) proved one for the energy-critical wave equation near a static solution, with a stronger conclusion on the regular side. For gravitational collapse there are recent preprints by Angelopoulos, Kehle and Unger, by Cicortas and Rodnianski, and by Matuzas, whose computer-assisted proof also uses a comparison method. Glogić and Schörkhuber (2021) proved codimension-one stability of a self-similar solution of the cubic wave equation in seven dimensions. Stability of $f_0$ goes back to Donninger, Schörkhuber, Aichelburg, Costin and Xia. High-precision values of $f_1'(0)$ and $\lambda_*$ are also in the public repository [choptuik-large-d](https://github.com/nmoinvaz/choptuik-large-d).

A search made on 28 December 2026 (arXiv listings from October to December 2026, works citing the main sources, GitHub, and Zenodo records through DataCite) found no earlier proof of the theorem. The search has a limited scope, and no priority is claimed.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed four descriptions of topics as if they had been search queries, and it gave 28 December as the date of the newest arXiv abstracts searched, while the newest listing was that of 25 December. The new record lists the queries as they were sent, with service and time. The account of the review now reports the advice of the last reviewer. The mathematics is unchanged: the theorems, the proofs and the programs are the same. The runs reported on this page were made on version 0.1.0 and were not repeated.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of wave equations | A two-sided local theorem at an unstable self-similar solution, with a lifetime law | Local and corotational only |
| Researchers in computer-assisted proof | A worked route from two enclosed orbits to an open set of data | Trusts Arb and python-flint; not formally verified |
| Physicists who study critical collapse | A proved local form of a threshold picture seen in simulations of this model | A model without gravity; nothing is proved about black holes |

## Why the problem matters

A simulation can find a borderline by trial: adjust one number until the outcome flips. It follows one solution at a time and with finite accuracy, so it cannot show that a sharp surface exists or that every nearby state falls on one side or the other. A theorem can. For $f_1$ the theorem also explains why the timing follows a power law: the exponent $1/\lambda_*$ comes from the growth rate of the single instability.

## How to inspect or reproduce the recorded checks

Download `wave-map-blow-up-threshold-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25756595](https://doi.org/10.5281/zenodo.25756595)) or the GitHub release, and extract into a fresh directory with Python 3.14 available:

```sh
shasum -a 256 wave-map-blow-up-threshold-release.zip
mkdir wave-map
unzip -q wave-map-blow-up-threshold-release.zip -d wave-map
cd wave-map
shasum -a 256 -c SHA256SUMS
python3.14 -m venv ../wave-map-env
. ../wave-map-env/bin/activate
cd certificates
python3 -m pip install -r requirements.txt
./replay.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. The full run takes about nine minutes on one core and needs no network. It must exit with status 0 and end with the line `PASS full | spectrum, f0, plus, minus`. `./replay.sh quick` takes about half a minute and checks only part of the computation. `certificates/full.log` is the reference transcript.

## The most valuable next projects

- An explicit size for the neighbourhood of $f_1$.
- The long-time behaviour on the regular side: global existence and dispersion.
- The conjecture of Bizoń, Chmaj and Tabor for a large set of data.
- Uniqueness of $f_1$ among profiles with one crossing.
- Perturbations without the symmetry, and wave maps in higher dimensions.
- A specialist check of the exit argument and the comparison principles, and an independent reimplementation of the two orbits.

## What is in the evidence package

- `wavemap.pdf`: the 29-page paper; `wavemap.tex`, `refs.bib` and `wavemap.bbl`: its source and bibliography.
- `certificates/`: the programs, their data, notes, controls and reference logs, in four components, with `replay.sh` to run them and its own `README.md`.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and replays; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Text and data are CC0-1.0, the programs are under the MIT License, and the fonts embedded in the PDF keep their own licences.
