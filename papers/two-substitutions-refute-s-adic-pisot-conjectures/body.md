## Summary

**One example first.** A *substitution* is a rule that rewrites each letter as a word. On the three letters 0, 1 and 2, one rule used here sends 0 to 001112, 1 to 0001111112222 and 2 to 0111122222. Applying the rule to a word rewrites every letter at once, so the word grows quickly; applying it again, or applying a changing sequence of such rules, builds longer and longer words, and in the limit an infinite word.

**The picture.** Read the infinite word one letter at a time and take one unit step on a three-dimensional grid for each letter: a step along the first axis for 0, the second for 1, the third for 2. The walk stays close to a straight line. Flatten it onto a plane by looking along that line: the visited points pile up into a bounded, often fractal-looking shape called a *Rauzy fractal*, which splits into one piece per letter. If copies of these pieces, shifted by a regular grid, cover the plane exactly once, like tiles on a floor, then the infinite word is secretly a record of a very simple motion: a steady rotation of a doughnut-shaped surface (a torus). In that case the word has *pure discrete spectrum*: everything about it is built from pure, regular frequencies.

**The question.** Two published conjectures, by Berthé, Steiner and Thuswaldner (2019) and by Arnoux, Berthé, Minervino, Steiner and Thuswaldner (2025), predict when this hidden rotation must occur. They ask for checkable conditions on the *count matrices* of the rules (each matrix records how many of each letter a rule produces): roughly, that letter counts stay balanced, or that the matrices squeeze every direction except one. Both conjectures allow a finite or an infinite set of rules.

**What was known.** An earlier Evidence Press release, [When letter counts decide the spectrum](/releases/when-letter-counts-decide-the-spectrum/), refuted both conjectures with infinitely many different rules on two letters, and proved the versions that ask for the conditions to hold uniformly. Whether a *finite* set of rules on three or more letters could also break the conjectures was left open.

**What this release shows.**

> **Two fixed rules on three letters are enough to refute both conjectures as stated.** Alternating long runs of the two rules satisfies every condition of both conjectures, yet one piece of the fractal contains a rectangle more than $10^{19}$ times the area of one grid cell, so the pieces cannot tile the plane.

- **Tiling fails (Theorem A).** Alternate runs of the first rule and the second rule, with run lengths that grow eightfold from stage to stage. Every condition of both conjectures holds, but one piece of the fractal contains a huge rectangle, while the pieces together would need to have the area of a single grid cell to tile. The proof is elementary, and its inequalities are checked in exact arithmetic.
- **The hidden rotation fails too (Theorem B).** A second schedule of the same two rules also satisfies every condition, but the word is not a disguised rotation: knowing the position on the torus does not pin down the word. This schedule is astronomically large, and the paper says so.
- **A tidy special case (Theorem C).** If each rule lists its letters in increasing order, the system of Theorem B is as regular as a word can reasonably be (linearly recurrent and factor balanced), yet its spectrum still contains a singular continuous part.
- **What stays open (Proposition D).** For the simplest schedule, equal runs of the two rules, the torus explains almost all of the information in long words, but whether that schedule is a disguised rotation is not known.

**What this does not change.** The conjectures fail *as stated*. The uniform versions, which ask for one balance constant or one contraction rate valid from every starting point, remain theorems of the earlier release; the schedules here necessarily break that uniformity. The results are theoretical; no application is claimed.

## Summary for specialists

Let $d$ and $e$ be unimodular substitutions on $\{0,1,2\}$ with incidence matrices $D$ and $E$ (column $i$ counts the letters of the image of $i$). With the symmetric integer matrix

$$U = \begin{pmatrix}1&1&0\\1&2&1\\0&1&2\end{pmatrix},$$

they satisfy $D = U^2$ and $E = (U-I)^6U^{-2}$, so $DE = ED$, both have determinant one, and they share eigenvectors. Each expands the frequency direction; on the two transverse eigendirections $D$ contracts one and expands the other, and $E$ does the reverse. Write $I$ for the identity matrix. The letter orders inside the images are arbitrary but fixed.

- **Theorem A.** Let $T_j = 60\cdot 8^j$. The directive sequence of stages $d^{T_j}e^{5T_j/3}C_j$, where $C_j$ repeats the first $j$ rules (for recurrence) and the past is $\dots dede$, satisfies every hypothesis of Conjecture 3.5 of Berthé, Steiner and Thuswaldner (primitive, algebraically irreducible, recurrent, balanced language) and of Conjecture 18.1 of Arnoux, Berthé, Minervino, Steiner and Thuswaldner (primitive, local Pisot condition, subexponential growth of the matrices). The level-zero subtile of the letter 0 contains a rectangle of area at least $e^{49}/4 > 10^{20}$, while a lattice cell has area $3.80\ldots < 32$. So neither the plane tiling nor the tiling condition by Rauzy boxes holds.
- **Theorem B.** An explicit recurrent schedule over $d$ and $e$ satisfies the same hypotheses; the shift is minimal and uniquely ergodic with measure $\mu$; its eigenvalues are exactly $\exp(2\pi i\, zu)$ for integer row vectors $z$, where $u$ is the letter-frequency vector; but the conditional measures on the fibres of the torus factor have no atoms, with cylinder bound $m^{-9/10+o(1)}$ for words of length $2m+1$. Hence the spectrum is not purely discrete, for every choice of letter orders.
- **Theorem C.** With sorted images the shift of Theorem B is linearly recurrent and factor balanced and has no absolutely continuous spectrum, so it has a nonzero singular continuous component.
- **Proposition D.** For equal runs $d^{j+J}e^{j+J}$, at most $\exp(O(\sqrt{\log m}))$ words of length $2m+1$ occur over one torus phase; the spectral type is open.

## Technical account

**Two log-multipliers.** For any schedule of $d$ and $e$, write $x_n$ and $y_n$ for the two transverse multipliers after $n$ rules. Each $d$ lowers $\log x$ by $\alpha \approx 3.24$ and raises $\log y$ by $\beta \approx 0.88$; each $e$ raises $\log x$ by $\gamma \approx 1.91$ and lowers $\log y$ by $\varphi \approx 4.42$. The conjectures' contraction condition (local Pisot) only asks that both multipliers tend to zero on average. A schedule of long alternating runs satisfies it while each multiplier makes a long upward excursion in every stage. Every result in the paper is a statement about how these two numbers are scheduled.

![Two curves over the first two stages of the Theorem A schedule: the red curve for log x falls during each run of d and rises during each run of e; the dark curve for log y does the reverse; both drift downwards overall](/assets/figures/two-substitutions-refute-s-adic-pisot-conjectures-walk.png "Figure 1 of the paper: the two transverse log-multipliers along the first two stages of the schedule of Theorem A. Floating point; an illustration, not part of any proof.")

**Why a rectangle appears (Theorem A).** A point of a subtile is a sum of contributions, one per level, each scaled by the multipliers at that level. During a long run of $d$, the expanding coordinate is sampled along a long interval while the other coordinate barely moves; the following run of $e$ does the same with the roles exchanged. With the eightfold growth and the $5:3$ ratio of run lengths, each stage fills the gaps left by the previous one, and the sampled points fill a rectangle. Comparing its area with the area of a lattice cell rules out both tilings. The inequalities that make this work are checked in exact rational arithmetic; 60 is the least multiple of 6 for which they hold.

![Left: a tall scatter of sampled points of the subtile of the letter 0, spread over thousands of units vertically. Right: a detail around the middle of the cloud with one small slanted lattice cell drawn to the same scale](/assets/figures/two-substitutions-refute-s-adic-pisot-conjectures-subtile.png "Figure 2 of the paper: sampled points of the subtile of the letter 0 for a reduced schedule (runs 6·8^j and 10·8^j), with one lattice cell (area 3.80) drawn to scale. A tiling would need all three subtiles together to have the area of one cell. Floating point; an illustration of the mechanism, not part of the proof.")

**Why the rotation fails (Theorem B).** Over one point of the torus, the remaining freedom in the word is a random choice of "address" at each level. A Fisher-information variant of Kittle's entropy-and-separation method shows that, for a schedule in which both peak multipliers stay small, these choices spread the conditional measure out at every scale, so no single word carries positive mass. The eigenvalue group is computed with the criteria of Cortez, Durand, Host and Maass, of Durand, Frank and Maass and of Berthé, Cecchi Bernales and Yassawi, and unique decomposition uses the recognizability theorem of Berthé, Steiner, Thuswaldner and Yassawi. The price is size: the schedule's building blocks are compositions of about $10^{34}$ rules, repeated $10^{200}$ and about $10^{235}$ times inside one stage, with parameters certified by exact integer arithmetic.

## Evidence, assurance and limitations

- **Proofs.** The theorems rest on complete written proofs in the paper. Table 1 of the paper lists every hypothesis of both conjectures and where it is verified.
- **Exact checks.** The programs check finite statements only: matrix identities and determinants, positivity of products, enclosures of the eigenvalue logarithms, the return-lattice table, the inequalities of Theorem A, the parameters of Theorem B and the indexing of its schedule. They use exact rational arithmetic and replay in about a second. The analytic steps (covering, smoothing, disintegration, eigenvalues) are not machine-checked. The two figures are floating-point illustrations and enter no proof.
- **Producer replay.** Every check was replayed from a fresh copy before release, in normal and optimised Python, and the figures were redrawn; two deliberately corrupted inputs were rejected. GitHub CI on Linux reruns the checks.
- **Assurance.** Checking was AI-assisted: a five-role review of the source draft, a verification review of the rewritten paper, proof audits by a second AI system and an independent recomputation of all constants ([REVIEW.md](https://github.com/ipitchford/two-substitutions-refute-s-adic-pisot-conjectures/blob/v0.1.0-candidate/REVIEW.md)). This is not peer review. No independent reproduction, external specialist review or proof-assistant formalisation has been established.
- **Limits.** Theorem A makes no claim about the spectrum. The schedule of Theorem B is astronomically large. The spectral type of the equal runs and of the Theorem A schedule is open, as is whether the conjectures hold under the stronger local Pisot condition with Lyapunov exponents.

## Relationship to earlier work

This release answers the open problem left by [When letter counts decide the spectrum](/releases/when-letter-counts-decide-the-spectrum/) (DOI [10.5281/zenodo.25058668](https://doi.org/10.5281/zenodo.25058668)), which refuted both conjectures with infinitely many rules on two letters and proved their uniform forms. Classical Arnoux–Rauzy counterexamples (Cassaigne, Ferenczi and Messaoudi) do not apply here because their languages are not balanced. The two-letter case was treated by Berthé, Minervino, Steiner and Thuswaldner. Theorem C bears on the open problem of Arnoux, Berthé, Minervino, Steiner and Thuswaldner on when factor balance forces pure discrete spectrum, also studied by Espinoza, Popoli and Stipulanti. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Symbolic dynamics and tiling theory | Concrete test cases that meet every stated hypothesis yet fail | Unrefereed; the uniform forms still hold |
| Multidimensional continued fractions | Shows which hypotheses need strengthening to uniform versions | Theorem B's schedule is astronomically large |
| Students of Rauzy fractals | An elementary, checkable non-tiling argument (Theorem A) | Figures are illustrations, not proofs |

## Why the problem matters

Substitutions and Rauzy fractals connect symbolic sequences with rotations, continued-fraction algorithms and quasicrystals. The two conjectures propose simple matrix conditions that would guarantee the hidden rotation; if true, they would let one read the dynamics off the letter counts. The counterexamples show that the conditions as stated are not enough even for two fixed rules, and point to uniformity as the missing ingredient.

## How to inspect or reproduce the recorded checks

1. Download the [release archive](https://github.com/ipitchford/two-substitutions-refute-s-adic-pisot-conjectures/releases/tag/v0.1.0-candidate) or clone the [repository](https://github.com/ipitchford/two-substitutions-refute-s-adic-pisot-conjectures).
2. In the folder `code/`, with Python 3.9 or later and no further packages, run `python3 -B run_all.py`. It takes about a second and ends with `ALL CHECKS PASSED`.
3. To redraw the figures as well, with [uv](https://docs.astral.sh/uv/) installed, run `uv run --python 3.12 --with-requirements requirements.txt python3 -B run_all.py --figures`.
4. Appendix B of the paper says exactly what each program checks. `AI_INDEX.md` maps each claim to its proof and check.

## The most valuable next projects

- **Spectral type of the equal runs.** Decide whether $d^{T_j}e^{T_j}$, and schedules with excursions of bounded relative size, have pure discrete spectrum.
- **Spectral type of the Theorem A schedule.** If it were pure discrete at every level, it would refute Conjecture 18.3 of Arnoux, Berthé, Minervino, Steiner and Thuswaldner.
- **A small spectral counterexample.** A sharper smoothing estimate could shrink the $10^{34}$-rule building blocks of Theorem B.
- **Least runs for the rectangle method,** or a direct certified computation of overlapping subtiles at small scale.
- **Other finite families.** Larger alphabets, determinants other than $\pm1$, or other commuting pairs.

## What is in the evidence package

| Path | What it is |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (bibliography inside the source) |
| `fig-walk.pdf`, `fig-subtile.pdf` | Figures 1 and 2 (floating-point illustrations) |
| `code/run_all.py` | Runs the checks and compares them with the recorded outputs |
| `code/check.py` | Exact certificate: constants, return lattice, Theorem B parameters |
| `code/theorem_a_constants.py` | Exact check of the Theorem A inequalities |
| `code/directive.py` | Indexer for the Theorem B schedule |
| `code/figures.py` | Draws the figures (NumPy, Matplotlib) |
| `code/outputs/`, `code/*-output.txt` | Recorded outputs |
| `REVIEW.md` | Record of AI-assisted checking (not peer review) |
| `AI_INDEX.md`, `RESEARCH_GATES.json` | Claim map and prior-art record |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt` | Release replay and environment |
| `LICENSE.md`, `licences/`, `SHA256SUMS` | Licences and checksums |
