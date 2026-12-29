## Summary

**What it is about.** Stars begin when a cloud of cold gas falls in on itself under its own weight. In 1969 Richard Larson and Michael Penston, working separately, found the classic description of this fall. A perfectly round cloud keeps the same shape while it shrinks, and its centre becomes denser without limit in a finite time. For round clouds this collapse is stable: a slightly different round cloud ends up falling in the same way. That was proved by Guo, Hadžić, Jang and Schrecker.

**The question.** No cloud is perfectly round. Take one that starts very close to the classic collapse but may be a little longer in one direction, or may swirl a little. How many separate things about its start must be exactly right for it to stay close to the classic collapse until the end?

**The answer here.** The paper proves three numbers. They answer three different questions.

| The gas | What is asked of the cloud | Things that must be exactly right |
|---|---|---|
| has no swirl | It stays near the classic collapse. It then also ends in it. | **5** |
| may swirl | It stays near the classic collapse. It may end in a close relative of it. | **11** |
| may swirl | It stays near the classic collapse and ends in it. | **16** |

"Swirl" stands for vorticity, the local turning of the gas. The things to get right are of four kinds. Each is a balance over the whole starting state, not a feature that could be read off from a picture of the cloud.

- **Bar, 5.** Left to itself, a slight stretching grows until the cloud is long or flat. The start must be balanced so that this growth never takes over. A slightly stretched cloud is not ruled out. Five numbers describe a stretching: two for its strength along the axes, and three for the way it points.
- **Spin, 3.** The particle of gas that ends at the centre must have no spin, from the start. Gas elsewhere may turn. A rotation has three components.
- **Drift, 3.** Around that particle the gas may flow like a smoke ring at first, but this flow must vanish in the end. If it does not, the centre never settles to a steady speed.
- **Twist, 5.** In a twist, the two halves of the cloud turn in opposite senses near the centre. Whether it must be absent depends on the question.

Without swirl only the bar matters: 5. With swirl, staying near takes the conditions on the bar, the spin and the drift: 5 + 3 + 3 = 11. The twist is left free. In the simplest approximation it neither grows nor fades, so a cloud with a small twist can still collapse close to the classic way, but it ends in a slightly twisted relative. To end in the classic collapse itself takes the five conditions on the twist as well: 11 + 5 = 16. Then there is no drift and no twist at the central particle at any time, from the start. The time, the place and the overall motion of the collapse are left free and are not counted.

**One exception.** If the starting cloud has the symmetry of a cube, a regular tetrahedron or another regular solid, all these conditions hold by themselves. Every small disturbance of that kind leads to the classic collapse.

**What it does not settle.**

- The disturbances must be small, in a strict sense that also limits fine detail. How small is not computed.
- The gas is idealised: its temperature is the same everywhere, and there are no magnetic fields.
- Nothing is claimed about real clouds, or about how they break into pieces.
- A cloud that leaves the neighbourhood of the classic collapse might come back later. The paper does not exclude it.
- Clouds of finite mass are covered, but in this proof the edge of the cloud lies astronomically far out.

**Status.** A computer-assisted proof: written arguments, together with inequalities that programs check with guaranteed error bounds. The work is AI-assisted. It was checked by AI-assisted adversarial review. No human specialist has checked it. Not peer reviewed; not formally verified.

## Summary for specialists

The isothermal Euler–Poisson system on $\mathbb R^3$, with sound speed and gravitational constant equal to one, is

$$\begin{gathered}\partial_t\rho+\nabla\cdot(\rho u)=0,\qquad \Delta\phi=4\pi\rho,\\ \partial_tu+u\cdot\nabla u=-\nabla\log\rho-\nabla\phi.\end{gathered}$$

Data are $4\pi\rho_0=e^{P_*+p_0}$, $u_0=U_*+v_0$, where $(P_*,U_*)$ is the Larson–Penston profile. They are small in a weighted Sobolev norm with eight derivatives, and $\sup p_0\le M$ for a fixed $M$. No symmetry is assumed. "Stays near" means closeness in one inertial frame with parameters near those of the reference solution, from the initial time up to collapse.

- **Theorem 1.2 (linear, curl-free).** In $\operatorname{Re}\lambda>-0.0409$ the spectrum consists of $1$, $\lambda_{\mathrm b}=0.35215633\ldots$ and $0$, with multiplicities $4$, $5$ and $3$, all semisimple. The complement decays at every rate below $0.0409$.
- **Theorem 1.3 (nonlinear, curl-free).** The data whose solutions stay near, and then converge, are exactly the admissible points of a local $C^1$ graph of codimension $5$. For the other data the paper gives the direction and the time of the first exit.
- **Theorem 1.6 (linear, all fields).** One more eigenvalue appears, $\tfrac13$, and the eigenvalue $0$ gains eight dimensions. The total algebraic multiplicity is $23$ ($12$ on curl-free fields).
- **Theorem 1.7 (nonlinear, all fields).** The data whose solutions stay near are exactly the admissible points of a local $C^1$ graph of codimension $11$. For each of them the theorem supplies an inertial frame, with its own time, place and velocity of collapse, in which the solution converges to a member of a five-parameter family of exact self-similar profiles. The family is indexed by small symmetric trace-free matrices, with Larson–Penston at the matrix zero. The data whose solutions stay near and converge to Larson–Penston in some inertial frame are exactly the admissible points of a graph of codimension $16$. The frame has to be named: seen from a frame with a slightly different velocity, even the Larson–Penston solution does not converge to the profile.
- **A test at one particle (Theorem 1.7(iv)).** Suppose a solution stays near. Exactly one particle stays near the centre in rescaled variables. The vorticity at its starting point is zero. The normalised vorticity gradient is the matrix $(4\pi\rho)^{-1}D\operatorname{curl}u$. The limit in the frame supplied by the theorem is Larson–Penston if and only if this matrix is zero at that point too. For the eleven conditions its skew part has to vanish only in the limit, and Section 18.5 shows that it need not vanish at time zero.
- **Finite mass (Theorem 1.4, Corollary 1.8).** All three codimensions hold in balls of data with finite mass and positive density everywhere.
- **Symmetry (Corollaries 1.5 and 1.9).** If the data are invariant under a subgroup of $O(3)$ that acts irreducibly on $\mathbb R^3$, all conditions hold automatically.
- **Not claimed.** What happens after an exit, including a return; a size for the neighbourhood; compactly supported stars or a vacuum boundary; optimality of $0.0409$; stability of the twisted profiles beyond Theorem 1.7; priority for the bar mode.

## Technical account

**Where the numbers come from.** In coordinates that shrink with the collapse the Larson–Penston solution stands still, and its disturbances grow, stay or decay. The paper counts all that do not decay.

| Rate | Directions | Number | Without vorticity |
|---|---|---|---|
| $1$ | time and place of collapse | 4 | present |
| $0.352\ldots$ | bar | 5 | present |
| $1/3$ | spin | 3 | absent |
| $0$ | velocity of collapse | 3 | present |
| $0$ | drift: skew part of the normalised vorticity gradient | 3 | absent |
| $0$ | twist: symmetric part of the normalised vorticity gradient | 5 | absent |

The rows for time, place and velocity contain seven directions. They only say where, when and with what motion the cloud collapses, so they are removed by the choice of frame. There remain $23-7=16$ directions, or $12-7=5$ without vorticity. These are directions of the linear theory at the Larson–Penston solution, not a list of tests on the starting state. The numbers $5$, $11$ and $16$ are the codimensions of the graphs in Theorems 1.3 and 1.7. "Drift" and "twist" are names used on this page for the two parts of the normalised vorticity gradient, which is the gradient of the vorticity divided by the density.

**How fast the bar and the spin grow.** The centre becomes denser like $(T-t)^{-2}$. By linear theory, while the central density rises a hundred million times, a bar grows about 26 times and a spin about 22 times, relative to the shrinking cloud.

**The linear count (Sections 5–9).** A damping estimate reduces the question to eigenvalues. Energy inequalities, verified by computer, exclude growing modes with fine angular structure, of degree five and above. For degrees zero to four the eigenvalues are the zeros of a determinant, and a certified count finds all of them.

**Without vorticity (Sections 10–13).** An invariant-graph argument gives the five conditions. Off the graph the solution first leaves the neighbourhood along the bar, at a time that is known to leading order.

**With vorticity (Sections 14–18).** The new directions are read off from the vorticity and its normalised gradient at the central particle. The normalised gradient is a matrix that can change only by conjugation, so its eigenvalues are fixed from the start. The paper builds an eight-dimensional centre manifold on which this matrix is a coordinate and finds the motion on it. The symmetric matrices are resting points in an inertial frame, and they are the twisted profiles. For a solution that stays near in an inertial frame the matrix tends to a symmetric one, even if it had a skew part at the start. If a skew part survives in the limit, the solution stays near only in a frame whose velocity keeps changing.

**Two constants (Section 19).** The proof of the number 11 needs one quantity to be nonzero and another to be positive. They come from a boundary value problem and are enclosed by computer. The bare count of 23 does not need them.

## Evidence, assurance and limitations

- **Written proof.** The estimates, the link between zeros and eigenvalues, the vorticity analysis and the nonlinear arguments are proved in the paper.
- **Programs.** Seven statements, listed in the paper's Table 3, rest on programs that use ball arithmetic (FLINT) or double precision with outward error bounds: the profile and its identity with the published one, the damping, the exclusion of modes, the count and the two constants. The programs contain controls that must fail, such as false claims, altered data and a killed worker process. They use no `assert` statement for a check.
- **Results taken from the literature.** The identification with the published Larson–Penston solution uses Theorem 2.1 and Lemmas D.6 and D.7 of Guo, Hadžić, Jang and Schrecker (arXiv:2509.12435). They are used as published.
- **Separate checks.** The package includes separately written programs for parts of the computation. Their README files say what they share with the main programs. They are cross-checks by the producer, not an independent reproduction.
- **Review.** The reviews were AI-assisted and adversarial. No human specialist has read the paper or the programs. The part with vorticity, the profile and the mode counts, and the identity of the profile were each checked separately. Two readers then read the fourth version of the paper, one all of it and the other Sections 14 to 19. They found no false theorem. They found two false sentences inside proofs, several gaps, and one sentence in Theorem 1.7(ii) that was false if read for an arbitrary frame. All were repaired, and two checkers then read the changes. The last six changes were checked by the producer only; one of them added a short justification inside a proof. Not peer reviewed; not formally verified.
- **Replay.** One run of all programs with `python -O` on the package unpacked from its ZIP files ended with `ALL CERTIFIED` (23 steps, 58 minutes, three workers, on a busy machine); the digests of all programs and data are those of the release.
- **Limitations.** The theorems are local. The norm has eight derivatives, and rougher disturbances are not covered. The size of the neighbourhood is not computed. Positive density is assumed everywhere, so there is no cloud with a sharp edge. For finite mass, the cut-off radius must grow by a factor of about $2^{22}$, some four million, to halve the size of the disturbance it causes. For data with vorticity that fail the eleven conditions, the paper proves only that they do not stay near, up to collapse, in any one nearby inertial frame, not when or how they leave. The programs trust Python, NumPy, FLINT and its Python binding.

## Relationship to earlier work

**The collapse and its radial stability.** The solution is due to Larson (1969) and Penston (1969). Guo, Hadžić and Jang (2021) proved that it exists. Guo, Hadžić, Jang and Schrecker (2025, preprint) proved its nonlinear stability for radial disturbances, finite mass included. The radial statement in this paper uses a different norm and does not replace theirs.

**The bar mode is not new.** Hanawa and Matsumoto (1999, 2000) and Lai (2000) found it numerically and searched other degrees. Matsumoto and Hanawa followed growing bars in simulations. In a preprint of 2026 Maeda reports a computer-assisted proof that the mode exists, with a narrow enclosure of its rate and uniqueness in a disc around it. What this paper adds is the count of all modes in a half-plane, the decay of everything else and the nonlinear theorems.

**The vorticity rates are not new either.** Hanawa and Nakayama (1997) found that the central region spins up. Hanawa and Matsumoto (2000) gave the exact equation for the vorticity and derived the growth from it, and Lai (2000) obtained rates from the behaviour near the centre. For a related relativistic collapse Gundlach (2002) gave the spectrum of the equation for the axial fluid velocity. The rate zero of the twist can be read off from these formulas. What is added here is the multiplicities, the numbers 11 and 16, the twisted profiles as limits and the test at one particle.

**Related methods and solutions.** Counts without symmetry are known for other flows: Hadžić, Jang and Lam count the constraints for expanding stars without vorticity, and Chen, Shkoller and Vicol count the unstable and centre directions for imploding gas without gravity. The general scheme goes back to Merle, Raphaël, Rodnianski and Szeftel, and Cao-Labora, Gómez-Serrano, Shi and Staffilani extended it beyond radial symmetry. Rotating self-similar collapse was studied before by Saigo and Hanawa for flattened clouds and by Krasnopolsky and Königl for magnetic cores. Elgindi and Jeong used octahedral symmetry for the incompressible Euler equations.

A search for earlier work made on 28 December 2026 (arXiv listings, works citing the main sources, GitHub, and Zenodo records through DataCite) found no earlier proof of the three nonlinear counts. The search has a limited scope, and no priority is claimed.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed seven descriptions of topics as if they had been search queries. The new record lists the queries as they were sent, with service and time. The account of the review is also more exact: one of the last six changes added a short justification inside a proof. The mathematics is unchanged: the theorems, the proofs and the programs are the same. The runs reported on this page were made on version 0.1.0 and were not repeated.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of fluids and gravity | Exact local codimensions for a collapse without symmetry, with a neutral family of nearby profiles | Local; small in a norm with eight derivatives |
| Astrophysicists who model collapsing cores | A proved list of what drives a nearly round isothermal cloud away from the classic collapse, with rates | An ideal gas near one solution; no statement about real clouds or fragmentation |
| Researchers in computer-assisted proof | A certified count of modes in a half-plane on a function space, and a verified energy method for the rest | Trusts FLINT, NumPy and Python; not formally verified |
| Interested non-specialists | Why the classic picture is stable for round clouds and delicate for all others | A candidate result; not peer reviewed |

## Why the problem matters

The Larson–Penston collapse is a standard reference for the first stage of star formation. Its stability for round clouds suggests that nature should find it easily. The bar and the spin, known from calculations since the late 1990s, suggest the opposite. A list of growing disturbances found by numerical search leaves open whether something was missed, and linear growth alone does not say what the full equations do. The theorems settle both points close to the classic solution. They also show that swirl does more than add spin: it brings a whole family of nearby collapses, in which the two halves of the cloud turn against each other.

## How to inspect or reproduce the recorded checks

**The package comes in three ZIP files, and all of them are needed.** The first holds the paper, the documents, the programs and part of their data; the other two hold the rest of the data. They are unpacked into the same folder.

From the Zenodo record ([10.5281/zenodo.25756690](https://doi.org/10.5281/zenodo.25756690)) or the GitHub release, download these files into one folder:

- `larson-penston-collapse-without-symmetry-1-paper-and-programs.zip` (13.9 MB): paper, documents, programs and part of the data
- `larson-penston-collapse-without-symmetry-2-data.zip` (15.5 MB): more data
- `larson-penston-collapse-without-symmetry-3-data.zip` (9.3 MB): more data
- `larson-penston-collapse-without-symmetry.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the files above

Then, with Python 3.14 available, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
mkdir larson-penston
for z in larson-penston-collapse-without-symmetry-*.zip; do unzip -q "$z" -d larson-penston; done
cd larson-penston
shasum -a 256 -c SHA256SUMS
cd programs
python3.14 -m venv env
env/bin/pip install -r requirements.txt
env/bin/python run_all.py out --workers 3
```

Both digest checks must report `OK` for every file; the second one reports missing files if a ZIP was left out. The folder `out` must be new or empty. The run must exit with status 0 and end with the line `ALL CERTIFIED`. The full run takes about one hour with three workers on an Apple silicon laptop that was also doing other work. With `--quick` it takes about 5 minutes and checks only part of the computation, and its last line says so.

## The most valuable next projects

- What happens after the exit, and whether a solution can return.
- The time and direction of the exit for clouds with vorticity.
- An explicit size for the neighbourhood, and finite mass with an edge at a realistic distance.
- Gases that heat up as they are compressed, where the known rates change.
- The twisted profiles far from the Larson–Penston solution, and their own stability.
- A specialist check of the centre-manifold argument, and an independent reimplementation of the mode count.

## What is in the evidence package

The three ZIP files together contain:

- `larson-penston-collapse.pdf`: the 46-page paper, with its LaTeX source and bibliography.
- `programs/`: the programs in `src/`, their data in `data/`, logs of the full run in `logs/`, the separately written checks in `independent/` and `verifier2/`, and a `README.md` that says what each program proves and what has to be trusted.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and replays; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
