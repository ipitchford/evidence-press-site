## Summary

**What it is about.** The Earth, the Sun and many other bodies have magnetic fields that are thought to be kept up by moving fluid. Such a flow is called a dynamo. It raises two plain questions. How can moving fluid make a magnetic field out of almost nothing? And once the field is strong enough to push back on the flow, why does it last?

**The answer here.** The paper answers both questions, by proof, in one idealised setting: a flat layer of electrically conducting fluid that is heated from below and rotates rapidly. Without a magnetic field, such a layer can settle into a steady pattern of two sets of convection rolls. The sets are equally strong and cross at right angles.

- **How the field starts.** Rotation twists the flow inside the rolls. A trace of magnetic field in this flow is stretched and grows, unless its shape is exceptional. While the field is weak it hardly affects the flow. A fainter trace therefore has to wait longer, but it grows in the same way.
- **Why it then lasts.** A stronger field pushes back. To a first approximation it cannot change the total energy of the rolls, which the heating fixes. It can only move energy from one set of rolls to the other. One set alone cannot maintain a field of this kind, so the balance between the two controls the growth. The result is a rhythm. The two sets take turns at being the stronger one, and each time they swap, the magnetic field has turned by a right angle. The paper proves that this rhythm exists, that small disturbances of it die out, and that the growing field runs into it.

**What "lasts" means here.** The rhythm is stable against small disturbances that repeat with the same horizontal period as the rolls, that is, within the periodic cell. In a wide layer this kind of convection is expected to be unstable, and nothing is proved there.

**What it does not settle.**

- The rotation must be sufficiently rapid. The paper gives no value for how rapid.
- The layer has ideal walls: the fluid slips along them freely, they conduct electricity perfectly, and their temperatures are fixed.
- For the growth from a trace, the rotation is fixed first, then the shape of the trace, and then a sufficiently small size. A few exceptional shapes are left out. The flow at the start is the steady square pattern.
- Nothing is proved about the Earth, the Sun or any other real body, about spheres, or about turbulent flow.

**Status.** A computer-assisted proof: programs with guaranteed bounds establish the rhythm in a simplified system of equations, and a written argument carries it to the full equations. The work is AI-assisted. AI-assisted adversarial reviews checked its parts and then the whole paper; no human specialist has checked it. Not peer reviewed; not formally verified.

## Summary for specialists

The equations are those of rotating Boussinesq magnetohydrodynamics in $0<z<1$, with $\nabla\cdot v=\nabla\cdot B=0$. Time is measured in magnetic diffusion times:

$$\begin{gathered}v_t+v\cdot\nabla v=-\nabla\Pi+B\cdot\nabla B\\ {}+pq(\Delta v-\sqrt T\,\hat z\times v)\\ {}+pq^2R\,\tau\hat z,\\ \tau_t+v\cdot\nabla\tau=q\Delta\tau+v_z,\\ B_t=\Delta B+B\cdot\nabla v-v\cdot\nabla B.\end{gathered}$$

The walls are stress-free, perfectly conducting and held at fixed temperatures. Fields have period $2\pi/k_c(T)$ in both horizontal directions, where $k_c$ is the critical wavenumber of stationary convection. The net horizontal momentum and the net horizontal magnetic flux are zero. The Prandtl number $p>1/3$ and the ratio $q>0$ of thermal to magnetic diffusivity are fixed.

- **Theorem A (the periodic dynamo).** There is $T_0(p,q)$ such that for every $T>T_0$ there is an open interval of Rayleigh numbers containing $R_{12}=R_c+9\sqrt2\,k_c^3/q^2$ on which the equations have a smooth solution that is periodic in time, not constant, and has a nonzero magnetic field. Within the periodic cell it is asymptotically orbitally stable in $H^2$, up to horizontal translation. At $R_{12}$ the basin contains a tube about the orbit whose radius in the scaled variables does not depend on $T$.
- **Theorem B (growth from a weak field).** Let $R=R_{12}$ and $T>T_1(p,q)\ge T_0$. There is a steady solution $S_T$ without magnetic field, at leading order two perpendicular sets of rolls of equal strength, and a closed subspace $E_T$ of real codimension two in the space of magnetic disturbances. For every $B_1\notin E_T$ there is $\eta_0(B_1,T)>0$ such that for $0<\eta<\eta_0$ the solution from $S_T$ with added field $\eta B_1$ converges exponentially, within the periodic cell, to the solution of Theorem A, up to a shift in time and a horizontal translation.
- **The reduced orbit (Theorem 3.1).** The limiting system of Childress and Soward has a periodic orbit at the parameter value $\lambda=12$. The multiplier $1$ is simple and all others have modulus below $0.0553$. The period is about $0.313$ magnetic diffusion times. Proposition 3.2 gives the same, with multipliers at most $0.2587$, for all $\lambda\in[10.5,13]$ and for a range of a small extra term.
- **Not claimed.** A value of $T_0$ or $T_1$, a width of the interval, or a size of the basin; stability in a wider cell; anything about data in $E_T$; rigid walls or other patterns of rolls; priority for Theorem B.

To our knowledge Theorem A is the first proof, without assuming a secondary magnetic instability or its bifurcation coefficients, of a self-sustained time-periodic dynamo for the full rotating Boussinesq plane-layer equations that is orbitally asymptotically stable modulo horizontal translations in the prescribed periodic cell with zero net momentum and magnetic flux.

## Technical account

**The reduced system (Section 3).** For rapid rotation the horizontal mean field $Q(t,z)$, written as a complex number, and the imbalance $D(t)$ between the two sets of rolls satisfy

$$\begin{gathered}Q_t=Q''+i\lambda\,\partial_z\bigl[\sin(2\pi z)\,(Q+D\bar Q)\bigr],\\ D_t=(1-D^2)\int_0^1w\operatorname{Re}(Q^2)\,dz,\\ w(z)=1+3\cos2\pi z.\end{gathered}$$

Here $D$ is the difference of the two energies divided by their sum, and $Q$ has zero mean and zero slope at the walls. The map $(Q,D)\mapsto(iQ,-D)$ is a symmetry: turn the field by a right angle and exchange the rolls. On the orbit of Theorem 3.1 this is what happens in each quarter of the period.

**The computer-assisted part (Sections 5 and 8).** A contraction argument in Fourier coefficients, with bounds for every mode that is not computed, gives the orbit and its multipliers. A second program follows a one-parameter family of growing solutions, one for each phase of a small field, and shows that all of them reach the orbit.

**From the reduced system to the full equations (Section 4).** This part is a written proof. In the full equations the energy of the rolls and the mean temperature exchange a fast oscillation, whose frequency grows with the rotation rate while its damping stays bounded. The estimates cover the case in which this frequency coincides with a harmonic of the orbit. A second difficulty is the interaction of the two sets of rolls through diagonal waves. It could cancel the damping, but its projection on the critical modes is exactly zero (Lemma 4.9).

**The basin and the growth (Sections 6 and 7).** The size of the tube around the orbit does not shrink as the rotation rate increases, in the scaled variables. For a weaker field the growth takes longer, so an approximation with a fixed deviation would fail in the end. The proof keeps every deviation proportional to the distance from the steady flow.

**The numbers.** In the limiting linear problem the growing field increases by a factor $e$ in about $0.22$ magnetic diffusion times. The choice $\lambda=12$ is a convenient one, not a threshold.

**The Prandtl number.** The theorems hold for every $p>1/3$. For $p$ below about $0.677$ an oscillating motion would appear first in a wider layer once the rotation is rapid. The cell in the theorems is the one selected by steady convection.

## Evidence, assurance and limitations

- **Written proof.** The passage to the full equations, the stability, the basin and the growth argument are proved in the paper. No program checks them.
- **Programs.** Three statements about the reduced system rest on programs: Theorem 3.1, Proposition 3.2 and Theorem 8.1. They use ball arithmetic (FLINT) and double precision with rigorous rounding bounds. Seven false inputs must be rejected, each for the stated reason. No check uses an `assert` statement.
- **Separate checks.** The program for the single parameter value and the program for the range share no code. They are cross-checks by the producer, not an independent reproduction.
- **Review.** AI-assisted adversarial reviews checked five parts separately, and a further reviewer read the whole paper. They found no gap in Theorems A and B. They did find one auxiliary statement that was false as printed, because it lacked a condition that both of its uses satisfy, an inaccurate remark, and points of wording. All were repaired. The last changes were checked by the producer only. No human specialist has checked the work. Not peer reviewed; not formally verified.
- **Replay.** The full set of programs was run on Linux before release, and again on macOS from the files unpacked from the release package. Both runs ended with `ALL 9 STEPS SUCCEEDED.`
- **Limitations.** Stability holds within the periodic cell and for small disturbances. How rapid the rotation must be is not computed, and neither is the size of the basin. The bounds are not uniform as the Prandtl number approaches $1/3$. The programs trust FLINT, its Python binding, NumPy, the C compiler and the hardware.
- **The curves in the picture** at the top of this page come from a simulation of a truncated form of the full equations. They illustrate the theorems and are not part of the proof.

## Relationship to earlier work

**The model is not new.** Childress and Soward (1972) constructed it and reported the reduced equations. Soward (1974) derived them in full, showed that the total energy of the rolls is constant at leading order, and found magnetic cycles by numerical integration. What this paper adds is a proof that such a cycle exists, that it is stable in the sense stated above, and that it persists in the full equations.

**The closest earlier theorem is conditional.** Chossat, Krupa, Melbourne and Scheel (1999) studied the full equations on a hexagonal lattice. If convection rolls lose stability to a magnetic disturbance, and further conditions on the bifurcation hold, they obtain attracting nonlinear dynamos and, under more hypotheses, intermittent cycles. The present theorem assumes no such instability, does not start from a bifurcation, and concerns a square cell. Chossat and Armbruster (2003) gave related conditional results in a spherical shell.

**Growth of a magnetic disturbance.** Gérard-Varet, Gérard-Varet and Rousset, Bouya, and Navarro-Fernández and Villringer proved instabilities of this kind for flows driven by a force or by moving walls. The growth of a disturbance does not by itself give a lasting state.

**Simulations and methods.** Convective dynamos in plane layers have been simulated by many authors. Computer-assisted proofs of periodic flows without a magnetic field are due to van den Berg, Breden, Lessard and van Veen, among others; in a preprint of 2026 Zhao proves that a three-dimensional periodic flow attracts nearby flows.

Searches for earlier work on 28 December 2026 (arXiv and Zenodo records through DataCite, OpenAlex, works citing Childress and Soward, GitHub, and the web) found no earlier unconditional proof. The searches have a limited scope. Of the works citing Childress and Soward, 47 were judged by title only, and the 1972 paper itself was seen in abstract only.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed thirteen descriptions of topics as if they had been search queries, and it named Semantic Scholar for a list of citing works that came from OpenAlex only. The new record lists the queries as they were sent, with service and time. The mathematics is unchanged: the theorems, the proofs and the programs are the same. The runs reported on this page were made on version 0.1.0 and were not repeated.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of fluids and magnetohydrodynamics | A stable periodic solution of the full equations with a self-sustained field, and a way through a singular limit with a fast, weakly damped oscillation | Periodic cell only; sufficiently rapid rotation, with no value given |
| Dynamo theorists | A proof that the Childress–Soward cycle is real in the full equations, and that weak fields reach it | An ideal layer; no statement about any real body |
| Researchers in computer-assisted proof | A verified spectral gap and a verified family of connecting solutions for a parabolic system | Trusts FLINT, NumPy, a C compiler and Python; not formally verified |
| Interested non-specialists | One complete example of a field that starts from a trace and then lasts | A candidate result; not peer reviewed |

## Why the problem matters

Computer simulations have shown convective dynamos for decades, but a simulation follows one run for a limited time. Proofs have covered either the growth of a weak field in a prescribed or forced flow, or lasting dynamos under an assumed instability. A flow that is itself driven by heat, that amplifies a trace of field and then settles into a stable rhythm with it, brings both halves together. The model of Childress and Soward is a natural place to begin, because rapid rotation reduces it to two equations that can be examined completely.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25756562](https://doi.org/10.5281/zenodo.25756562)) or the GitHub release, download these files into one folder:

- `stable-convective-dynamo.zip`: the paper with its source, the programs, their data and the documentation
- `stable-convective-dynamo.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.14 and a C compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q stable-convective-dynamo.zip -d dynamo
cd dynamo
shasum -a 256 -c SHA256SUMS
cd package
python3.14 -m venv env
env/bin/pip install -r requirements.txt
cc -O3 -ffp-contract=off -fno-fast-math -shared -fPIC \
  orbit/libclassical.c -o orbit/libclassical.so
env/bin/python verify_all.py
```

Both digest checks must report `OK` for every file. The run must exit with status 0 and end with the line `ALL 9 STEPS SUCCEEDED.` It takes about five to fifteen minutes. With `--quick` it leaves out the range of parameters in Proposition 3.2 and ends with `QUICK CHECK PASSED. The rectangle was not run.`

## The most valuable next projects

- An explicit value for how rapid the rotation must be.
- What replaces the rhythm in a wider cell, where it is expected to be unstable.
- Three sets of rolls at equal angles, for which Soward also found cycles numerically.
- Rigid walls, which create boundary layers that this proof does not treat.
- The full basin of attraction, including the exceptional shapes that Theorem B leaves out.
- A specialist check of Section 4, and an independent reimplementation of the programs.

## What is in the evidence package

One ZIP file, `stable-convective-dynamo.zip`, contains:

- `paper/`: the 56-page paper, its LaTeX source and bibliography, and the data of Figure 1.
- `package/`: the programs, their data and the logs of reference runs, with a `README.md` that says what each program proves and what has to be trusted. The folder `illustration/` holds the simulation, which is not part of the proof.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
