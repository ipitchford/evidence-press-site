## Summary

**The question.** The Ricker model is a standard description of a population that breeds once per generation. When crowding acts with a delay of $d$ generations it becomes $x_{n+1}=x_n\exp(\alpha-x_{n-d})$, where $x_n$ is the scaled population and $\alpha>0$ the growth rate. In 1976 [Levin and May](https://doi.org/10.1016/0040-5809%2876%2990043-5) conjectured that whenever small disturbances of the steady level die out, every positive population settles to that level. Small disturbances die out exactly when $\alpha\le A(d)=2\sin(\pi/(4d+2))$. The conjecture had been proved for a delay of one generation ([Bartha, Garab and Krisztin, 2013](https://doi.org/10.1080/10236198.2013.804916)) and, in an [earlier Evidence Press release](https://evidencepress.org/releases/levin-may-conjecture-delay-two/), for a delay of two. For longer delays, published results stopped short of the threshold.

**The answer.** The paper proves the conjecture for every delay. For every $d\ge1$ and every growth rate up to and including $A(d)$, every positive population history settles to the steady level; above $A(d)$ the steady level is unstable, so the range is sharp. The same sharp statement is proved for two related models with the same linearisation: the delayed logistic model $x_{n+1}=ax_n(1-x_{n-d})$, on the natural set of starting histories introduced by Dudás (Dudás's conjecture), and Pielou's model $x_{n+1}=\beta x_n/(1+x_{n-d})$.

**How it is proved.** All three models reduce to one equation. Delay one, and delay two for the Ricker and logistic models, are known results that the paper cites. Delays 3 to 22 (Pielou: 2 to 22) are settled by computer: for each delay, a polynomial "energy" is proved to fall at every step inside a box that eventually traps every history, using interval arithmetic that bounds all rounding errors. Every delay from 23 upwards is settled by a single argument that does not depend on the delay. It tracks the slow rotating oscillation that appears at the threshold, together with products of its coordinates, and combines a frequency-domain inequality with a second polynomial inequality checked by computer.

**What is not claimed.** The paper does not reprove Wright's conjecture for the corresponding delay differential equation, although part of the argument covers that limit; Pielou's model with exponents below one and logistic histories outside Dudás's set are not addressed. The proof is computer-assisted and was produced with AI assistance. It was reviewed adversarially by AI models and attacked numerically, but it has not been peer reviewed or formally verified. No priority claim is made.

## Summary for specialists

Let $A(d)=2\sin\bigl(\pi/(4d+2)\bigr)$. The three models are:

| Model | Update and equilibrium | Strength and histories |
|---|---|---|
| Ricker | $x_n e^{r-x_{n-d}}$, $x_*=r$ | $\alpha=r$, positive |
| Logistic | $ax_n(1-x_{n-d})$, $x_*=1-1/a$ | $\alpha=a-1$, Dudás's $S^d$ |
| Pielou | $\beta x_n/(1+x_{n-d})$, $x_*=\beta-1$ | $\alpha=1-1/\beta$, positive |

- **Main Theorem.** For every $d\ge1$ and each model, the positive equilibrium is globally asymptotically stable on the admissible histories if and only if $0<\alpha\le A(d)$; for $\alpha>A(d)$ it is unstable. Every attainable critical endpoint is included (for Pielou with $d=1$ the value $A(1)=1$ is not attained). This settles the Levin–May conjecture (1976), Dudás's Conjecture 1 (2021) and the exponent-one analogue for Pielou's equation.
- **Corollary 1.1.** The three equations are globally asymptotically stable whenever $(d+\tfrac12)\alpha+\tfrac12\alpha^2\le1.5412$. For $d\ge13$ this has a direct proof that uses neither the finite certificates nor the large-delay argument. The limiting bound $d\alpha\le1.5412$ lies just below Wright's $37/24\approx1.5417$.

Which delays rest on which proof:

| Delays | Ricker and logistic | Pielou |
|---|---|---|
| $d=1$ | cited | cited |
| $d=2$ | cited | certificate |
| $3\le d\le22$ | certificates | certificates |
| $d\ge23$ | uniform argument | uniform argument |

The cited cases are Bartha–Garab–Krisztin (Ricker, $d=1$), the Evidence Press delay-two release (Ricker, $d=2$), Dudás (logistic, $d=1$), Dudás–Krisztin (logistic, $d=2$) and Kuruklis–Ladas (Pielou, $d=1$). Instability above $A(d)$, exponential stability below it and Lyapunov stability at $A(d)$ are proved for all $d$ and all three models. The proof for $d\ge23$ uses no certificate from smaller delays, and no result on Wright's equation is used anywhere.

## Technical account

**One equation.** With $y=\log(x/x_*)$ the three models become $\Delta y_n=-\alpha f(y_{n-d})$ with an increasing feedback $f$ normalised by $f(0)=0$, $f'(0)=1$ (Section 2). For the logistic model this is the forward Euler step for Wright's equation at time step $1/d$. By a limit-set lemma, global attraction amounts to showing that the limit set contains only the equilibrium.

**The critical pair and the endpoint.** At $\alpha=A(d)$ the linearisation has the simple unimodular pair $e^{\pm i\theta}$ with $\theta=\pi/(2d+1)$, nearly a quarter turn per delay. A normal-form computation gives a radial cubic coefficient whose real part, multiplied by $4d+2$, is below $-0.1$ for every $d$ and every model in which the endpoint is attained (Proposition 3.2). This gives Lyapunov stability at the endpoint (Proposition 3.3).

**Confinement.** An estimate for a single excursion of a complete orbit, from a sign change to its extremum, bounds the limit sets (Section 4). It gives the scaled criterion directly for $d\ge13$ (Theorem 4.1) and, for $d\ge23$, an absorbing box $-0.82\le Y\le0.54$ near the threshold (Proposition 4.2). For $d\le22$ it gives boxes and the low-strength range.

**Finite delays.** For $d\le22$ a quartic potential, linear in a parameter $h\in[0,1]$ that runs from a join value up to $A(d)$, is proved to decrease strictly on the box (Section 5). Only the oldest coordinate enters the nonlinearity, so it is treated as one auxiliary Bernstein variable whatever the dimension. A semidefinite solver proposes Gram matrices; the polynomial identity is then made exact, and positivity is proved in ball arithmetic by an inverse Cholesky factor and diagonal dominance. No solver output is accepted as evidence.

**All delays from 23.** The oldest coordinate is split into a rotating part $Z$ and a stable residual $r$, a causal convolution of the nonlinear forcing (Section 6). The key device is to keep both rotating coordinates and their three quadratic products. A quadratic form in eight signals then has two properties. Its sum over time is nonpositive, by a frequency-domain calculation (Proposition 6.2). Added to the drop of a cubic potential, it is strictly positive on the box (Proposition 6.3), with a constant independent of $d$; the angle parameter $\theta^2$ ranges over an interval that contains $\theta=0$. Summing over a complete orbit then forces it to be zero (Proposition 6.4).

**What is new here.** The sharp theorem for every delay $d\ge3$ (Pielou: $d\ge2$) in all three models, and the uniform large-delay argument with lifted products. The excursion estimate and the certificates extend methods of earlier work, which is credited below.

## Evidence, assurance and limitations

| Check | What it establishes | Program |
|---|---|---|
| Ricker certificates | Decrease on the box, $3\le d\le22$, and the eventual box | `round3/verify.py` |
| Logistic and Pielou certificates | The same for logistic $3\le d\le22$ and Pielou $2\le d\le22$ | `round4/verify.py` |
| Scaled criterion and joins | Theorem 4.1 (21,188 cells) and the low strengths | `round4/gain.py`, `round4/joins.py` |
| Large delays | Box, feedback bounds, kernel norms, frequency inequality, 11,700-vertex pointwise certificate | `round5/` |
| Negative controls | Fifteen deliberate corruptions, each rejected with its own diagnostic | all drivers |

- **Interval arithmetic.** Every finite inequality is checked in Arb ball arithmetic through python-flint 0.9.0, at 120 to 160 bits. Failure raises an exception even under Python optimisation, and every positive check must print its own success line.
- **Release replay.** The full verification, `./verify.sh full`, was replayed once from a fresh extraction of the frozen package with the pinned CPython 3.13.5 and package versions, one thread: exit 0, every success line present, all fifteen negative controls rejected, 62 minutes and about 4 GB peak memory. Research CI on Linux runs the quick mode, which includes the complete large-delay proof.
- **Internal review.** Each of the three stages (Ricker certificates; logistic and Pielou certificates with the scaled criterion; the large-delay argument) was reviewed adversarially by an AI model different from the one used for development, which checked the arguments and the correspondence between text and code and replayed the verifiers. No mathematical defect was found; one documentation count was corrected. A further review checked the paper against the research reports. This is not peer review.
- **Numerical falsification.** The large-delay argument was attacked by an independent floating-point reimplementation written from the text alone. It reproduced the transfer function, the bounds on orbits, the frequency inequality (smallest eigenvalue about 0.0023) and the pointwise inequality on the whole box (smallest normalised margin about 0.0029). These margins are small but positive, and the tests are falsification attempts, not proofs.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; the written reductions are not formally verified; no independent human reproduction.

## Relationship to earlier work

This release extends the Evidence Press [delay-two release](https://evidencepress.org/releases/levin-may-conjecture-delay-two/) (doi:[10.5281/zenodo.25522565](https://doi.org/10.5281/zenodo.25522565)), which proved the Ricker case $d=2$ and remains unchanged; the present paper cites it for that case.

Sufficient conditions for general delay go back to Liz, Tkachenko and Trofimchuk (2006), who proved stability for $(d+1)\alpha\le3/2$, and to Tkachenko and Trofimchuk (2006); in the scaled variable these stop at $3/2$, whereas $dA(d)\to\pi/2$. [Bartha, Garab and Krisztin](https://doi.org/10.1080/10236198.2013.804916) settled the Ricker case $d=1$. [Dudás](https://doi.org/10.14232/phd.10782) posed the logistic conjecture and proved $d=1$, and [Dudás and Krisztin](https://doi.org/10.1088/1361-6544/abcd05) proved $d=2$; both proofs combine an attracting neighbourhood with a rigorous enclosure of the dynamics, which grows exponentially with the dimension. Kuruklis and Ladas treated Pielou's equation with $d=1$; [Garab, Jiménez López and Liz](https://doi.org/10.1007/s00009-019-1374-2) give a sufficient condition for exponent one and conjecture global stability for exponents below one.

As $d$ grows the equations approach Wright's delay differential equation. Wright proved global attraction up to $3/2$ and announced $37/24$; [Bánhelyi, Csendes, Krisztin and Neumaier](https://doi.org/10.1137/120904226) reduced the problem to slowly oscillating periodic solutions, and [van den Berg and Jaquette](https://doi.org/10.1016/j.jde.2018.02.018) completed the proof of Wright's conjecture. [Díaz, Hasík, Kopfová and Trofimchuk](https://doi.org/10.1137/25M1737298) extended the $37/24$ criterion to Wright-type equations. The present proof imports none of these continuous-time results. J. Dudás gave unpublished talks in Szeged (2016, 2018) on the Ricker and logistic maps with delays one and two; no priority is claimed.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in delay difference equations | Sharp global stability at every delay for three classical models, and a uniform large-delay method | Computer-assisted; not refereed |
| Mathematical ecologists | No hidden cycles or chaos compete with the steady level while it is locally stable, at any delay | Near the threshold convergence can be very slow; the models are idealised |
| Specialists in Wright-type equations | The $\theta=0$ end of the certificates suggests a dissipation route to Wright's conjecture | The limit steps are not written; nothing about Wright is claimed |
| Researchers in computer-assisted proof | Interval-verified certificates with negative controls, suited to formalisation | Written reductions are not formalised |

## Why the problem matters

Delayed density dependence is a basic mechanism in population models, and the Levin–May conjecture asks whether the simplest such model can do anything its linearisation does not predict. Earlier proofs for one and two generations relied on heavy enclosures whose cost grows with the delay, while general criteria stopped at a fixed fraction of the threshold. Settling every delay at once, for three models, shows that the threshold is exactly where global behaviour changes, and the uniform argument connects the discrete problem with Wright's equation.

## How to inspect or reproduce the recorded checks

Download `levin-may-all-delays-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 levin-may-all-delays-release.zip
mkdir levin-may-all-delays
unzip -q levin-may-all-delays-release.zip -d levin-may-all-delays
cd levin-may-all-delays
shasum -a 256 -c SHA256SUMS
python3.13 -m venv env
env/bin/python -m pip install -r requirements.txt
PYTHON=env/bin/python ./verify.sh quick
PYTHON=env/bin/python ./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The driver stops unless the interpreter is CPython 3.13.5 with the pinned versions. The quick mode takes about a minute and a half; the full mode about an hour and up to 4.7 GB of memory. Each ends with a line `PASS verify.sh quick in N s` or the same for `full`, and the exit status is nonzero on any failure. `CLAIM_BINDING.md` gives the command for each theorem part and each negative control, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Wright's equation: write the limit steps that would turn the $\theta=0$ end of the large-delay certificates into a new proof of the global attractivity part of Wright's conjecture.
- Pielou's equation with exponents below one, the open conjecture of Garab, Jiménez López and Liz.
- A formal proof of the written reductions, which would complement the interval checks.
- Wider margins: the falsification tests show small positive margins in the large-delay certificate; a more robust certificate would make the proof easier to check independently.

## What is in the evidence package

- `paper/levin-may.pdf` and `paper/levin-may.tex`: the paper (21 pages) and its source.
- `round3/`, `round4/`, `round5/`: the verifiers for the Ricker certificates, the logistic and Pielou certificates with the scaled criterion, and the large-delay argument, with their data files and drivers.
- `verify.sh` and `requirements.txt`: the driver for the quick and full modes and the pinned package versions.
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: every theorem part mapped to its proof section, verifier and command; a guide for automated readers; dated research records.
- `README.md`, `RUNS.md`, `runs/`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSES`: recorded runs and release records; licences (paper and documentation CC0-1.0, code and verifier data MIT).
