## Summary

**The question.** The φ⁴ equation $\phi_{tt}-\phi_{xx}+\phi^3-\phi=0$ on the line is a basic model of a field with two vacua, $\phi=\pm1$. Its kink $\tanh(x/\sqrt2)$ joins them, and in field theory and condensed-matter physics it models a domain wall. Whether the kink is asymptotically stable is an open question: if the kink is disturbed by a small amount of energy, does the solution settle locally onto a kink moving at some limiting speed, as the radiation disperses? The open question PC-90524 asks for this in the energy space, for perturbations of either parity. Kowalczyk, Martel and Muñoz (*J. Amer. Math. Soc.* 30 (2017)) proved it for perturbations that are odd about the kink centre. Without that symmetry two features of the exact φ⁴ kink make the problem hard: an internal mode, which oscillates and decays only through a slow coupling to radiation at twice its frequency, and a resonance at the edge of the continuous spectrum. The translation mode and the resonance are both even, so odd symmetry removes them, and general perturbations keep them.

**The answer here.** For perturbations of either parity, this paper proves a weaker, averaged form of local relaxation, uniform over all small perturbations and all starting times. Let $d$ be the size of the initial perturbation in the energy norm. On a window of radius $R_*d^{-2}$ about the kink's centre, the time average, over a long interval, of the squared local energy distance between the solution and the kink moving at its current speed is $o(d^2)$ as $d\to0$. The long-time limit is taken first, at fixed $d$, and the estimate holds uniformly in the data and the starting time. No parity, moment or extra regularity condition is imposed.

**What it does not settle.** The theorem gives no pointwise convergence, no asymptotic stability and no limiting velocity, so PC-90524 remains open. For a fixed small perturbation it does not even show that the mean vanishes; it shows that the mean, divided by $d^2$, tends to zero as $d\to0$. Vanishing long-time means also allow rare late excursions, and the paper gives a simple example. In the odd case the conclusion already follows from Kowalczyk–Martel–Muñoz; the new content is the treatment of both parities at the exact resonant potential, in this averaged form.

**Status.** The proof is analytic and written in full in the paper. Two programs check every exact identity, constant and algebraic step that it uses. The argument was checked by AI-assisted adversarial review in several rounds; the final audit's verdict on the theorem was "correct", and a confirmation of the release manuscript found the mathematics unchanged. Not peer reviewed; not formally verified.

## Summary for specialists

Units: both coordinates are divided by $\sqrt2$, so the equation is $\phi_{tt}-\phi_{xx}+U'(\phi)=0$ with $U(\phi)=(1-\phi^2)^2/2$, the kink is $h=\tanh x$, and $V=h'$. For $|b|<1$ the moving kink is $H_b(x)=h(\gamma_bx)$ with $\gamma_b=(1-b^2)^{-1/2}$. Let $\mathcal B_d$ be the real energy solutions with $\|\phi(0)-h\|_{H^1}+\|\phi_t(0)\|_{L^2}\le d$, up to a common translation, and let $y_0(t)$ be the modulation centre defined by $\int[\phi(t,y_0(t)+x)-h(x)]V(x)\,dx=0$. The local deviation is

$$\begin{aligned}\mathcal E_K(t)=\int_{|z|<K}\Bigl(&|\phi-H_{y_0'}|^2\\&+|\phi_x-H_{y_0'}'|^2\\&+|\phi_t+y_0'H_{y_0'}'|^2\Bigr)\,dz,\end{aligned}$$

with the solution evaluated at $(t,y_0(t)+z)$ and the moving kink at $z$.

- **Theorem 1 (proved here).** For every fixed $R_*\in(0,\infty)$,

$$\begin{gathered}\lim_{d\downarrow0}\ \limsup_{T\to\infty}\ \sup_{\phi\in\mathcal B_d,\ t_*\in\mathbb R}\\ \frac1{Td^2}\int_{t_*}^{t_*+T}\mathcal E_{R_*d^{-2}}(t)\,dt=0.\end{gathered}$$

- **Order of limits.** The upper limit in $T$ is taken first, at fixed $d$; nothing is asserted about simultaneous limits. The data and the time origin may depend on $T$, and negative starting times are included.
- **A consequence.** For fixed $\lambda>0$, the fraction of times at which the local norm exceeds $\lambda d$ has the same vanishing double limit.
- **Not claimed.** Asymptotic stability; pointwise local convergence; limiting velocities; a vanishing mean at a fixed $d$; the signed energy condition of Appendix A, which is equivalent to the pointwise conclusion for a single solution and is not proved; a resolution of PC-90524.

## Technical account

**Why the radius is $d^{-2}$.** In the frame of zero momentum let $\varepsilon^2$ be the excess of energy over that of the kink, so $\varepsilon^2\le Cd^2$. Once the two localized profiles are separated, a displacement of $L^2$ size $\varepsilon$ can have amplitude $\varepsilon^2$ on a length $\varepsilon^{-2}$, with derivative of size $\varepsilon^3$. A derivative estimate alone misses exactly this scale, where the cubic interaction in the effective equation can balance dispersion.

**Step 1: one trajectory at each size (Section 4).** A sequence of long intervals that contradicts the theorem gives, at each fixed $d$, an invariant probability on a compact space of centred trajectories. Sampling it yields one complete trajectory with a large local mean and arbitrarily small mean energy tails. Any defect in the weak convergence of the energy is carried away by linear waves travelling at speed one.

**Step 2: removing the two modes (Sections 5–6).** In a fixed inertial frame the linearized operator is $L=-\partial_x^2+4-6\operatorname{sech}^2x$, with eigenvalues $0$ (translation) and $3$ (the internal mode $Y=\tanh x\operatorname{sech}x$), and $4$ is a resonant threshold. With $A_j=\partial_x+j\tanh x$, two Darboux steps give $L=A_2^*A_2$ and $A_2A_2^*=A_1^*A_1+3$, and the map

$$T=A_2^*A_1^*\,[(1-\partial_x)(2-\partial_x)]^{-1}$$

is an isometry with $LT=T(4-\partial_x^2)$ whose range is orthogonal to the two modes. This removes both eigenfunctions explicitly and leaves a constant potential. A free dilation identity then controls the gradient up to a fourth moment of the internal mode, and a test at twice its frequency bounds that moment with a small coefficient.

**Step 3: the threshold (Sections 7–8).** The internal mode radiates at frequency $2\sqrt3$. A bounded phase test controls its second moment through the radiation coefficient $\Gamma\ne0$. At the threshold, a finite time filter isolates the second harmonic from a spatially extended quadratic term before any long average is taken, using the exact value

$$\begin{gathered}\Gamma_R=\lim_{N\to\infty}\int f\,hR^2=-\frac{32\pi}{\sinh(\pi\sqrt3)},\\ R=1-\tfrac32\operatorname{sech}^2x.\end{gathered}$$

The resulting even threshold amplitude is $o(\varepsilon^2)$ in mean square, which gives a zero boundary trace after rescaling.

**Step 4: the Schrödinger limit (Sections 9–10).** In the variables $X=\varepsilon^2x$, $T=\varepsilon^4t$, on each fixed block of rescaled time, the field away from the centre converges to a solution of the focusing cubic Schrödinger equation

$$iZ_T=\tfrac14Z_{XX}+6|Z|^2Z,\qquad X\ne0,$$

with zero value at $X=0$. For odd solutions the boundary momentum identity

$$\frac{d}{dT}\,\mathrm{Im}\int_0^\infty\bar z\,z_X\,dX=-\tfrac14|z_X(T,0)|^2$$

and a weighted unique-continuation estimate rule out a positive mean of the local mass, uniformly over blocks, even if different blocks give different limits. Comparing spacetime integrals on the two systems of slices (moving frame and laboratory frame) completes the proof.

## Evidence, assurance and limitations

- **Analytic proof.** Theorem 1 is proved in the paper, including the well-posedness facts it uses. Apart from standard analysis, no outside result enters the argument.
- **Machine checks, which check steps and are not the proof.**
  - `checks/algebra_controls.py` checks 48 groups of exact identities (SymPy and exact arithmetic with python-flint) and rejects 95 encoded incorrect alternatives. Each of its 30 built-in mutations must make it fail at its intended check, and does.
  - `checks/exact_identities.py`, written independently from the paper, checks 146 rows: 98 checks and 48 positive controls, each a deliberately corrupted statement that the same test must reject. It covers the conservation laws, the Darboux factorization, the frame change, the dilation identity, the fourth-moment identities, $\Gamma$ and $\Gamma_R$ (also through the paper's smooth cutoff), the filters, the Duhamel formula, the cubic coefficient $-6i$ in the Schrödinger limit, the sign of the momentum identity, the commutator of the continuation estimate and the identities of Appendix A. Result: no failure.
  - A few rows are floating-point or sampled checks with stated tolerances; they confirm values and inequalities that the paper proves.
  - No check relies on `assert`: `verify.sh` runs both programs as `python -I -O` and refuses any program that contains an `assert` statement.
- **Not machine-checked.** The analytic estimates, the compactness arguments, unique continuation beyond its commutator algebra, and the order of limits rest on the written proof and on AI-assisted adversarial review.
- **Review.** AI-assisted adversarial review in several rounds. Earlier rounds raised gaps in the compactness construction, an averaged change of slices, the removal of a frequency-four product and the fourth-moment estimate, each answered by a repair in the proof. The final audit reconstructed the load-bearing steps and found the theorem correct, and asked only for a fuller comparison with three recent works and complete bibliographic records, both supplied. A confirmation of the release manuscript found every display and equation tag unchanged. Not peer reviewed; not formally verified. The record is in `ASSURANCE.md`.
- **Replay.** The frozen package was replayed once from a fresh extraction with `verify.sh` (CPython 3.12.11 on macOS, Apple M2): every check passed in about two minutes. The research CI of the repository runs the same replay on Linux. These are replays by the producer, not an independent reproduction.
- **Limitations.** An averaged statement in a double limit; no rate; no statement at a fixed datum; no asymptotic stability; PC-90524 remains open (Section 11 of the paper).

## Relationship to earlier work

For odd perturbations, Kowalczyk, Martel and Muñoz proved local asymptotic stability of the φ⁴ kink in the energy space (2017); their global spacetime bound already implies a zero inner mean for each fixed small $d$ in the odd sector. Kowalczyk, Martel, Muñoz and Van Den Bosch (2021) proved asymptotic stability of moving kinks without symmetry under a repulsivity condition on the once-transformed potential, which the φ⁴ kink violates. Kowalczyk and Martel (2024) and Cuccagna and Maeda (2023) treat odd perturbations with internal modes. Delort and Masmoudi (2022) obtained long-time dispersive estimates for odd, smooth, localized perturbations on finite but long intervals. Germain and Pusateri (2022) and Léger and Pusateri (2026) treat quadratic Klein–Gordon equations with potentials, in one and three dimensions. Chen, Li and Yang (arXiv:2611.13279) prove asymptotic stability of moving kinks with one internal mode and no parity assumption under a repulsivity condition on the twice-transformed potential, which excludes the exact φ⁴ kink, where that potential is constant. Palacios and Pusateri (*Arch. Ration. Mech. Anal.* 250 (2026)) is closest in method: weighted time-averaged control of the local energy in the presence of a zero-energy resonance, for well-prepared perturbations on a codimension-one set, up to exponentially long finite times. Chen, Diebou, Kairzhan and Pusateri (arXiv:2610.06456) treat a quartic Klein–Gordon model and perturbations of the φ⁴ model; Chen and Yang (arXiv:2612.23425) treat the planar kink in two dimensions under odd symmetry. None of these results contains Theorem 1, and Theorem 1 does not contain them. The two radiation integrals of Sections 7–8 also occur in a Physics Commons submission on PC-90524 by Yu and Qian, which the paper credits. No conflicting result was found in the comparison made, which is limited to these works.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts working on kink stability and dispersive PDE | An unconditional, uniform averaged estimate for the exact φ⁴ kink with both parities, and a route through the threshold resonance via a Schrödinger limit on the scale $d^{-2}$ | Averaged in time, in a double limit; it is not asymptotic stability and gives no limiting velocity |
| Researchers on internal modes and radiation damping | An explicit Darboux isometry removing both modes, and exact radiation coefficients at the second harmonic and the threshold | The coefficients are checked by computer algebra; the estimates that use them are analytic |
| Physicists using φ⁴ kinks as domain-wall models | Evidence that, on average, small disturbances of either parity leave the kink locally close to a moving kink on long windows | Says nothing about individual late times or the final speed |
| Readers tracking PC-90524 | A precise statement of what is now proved for arbitrary parity, and an equivalent criterion (Appendix A) for the pointwise question | PC-90524 remains open |

## Why the problem matters

The φ⁴ kink is the simplest topological soliton, and its stability under general small perturbations has resisted proof because of the internal mode and the threshold resonance, which odd symmetry hides. Results without symmetry so far have needed a repulsivity condition that the exact φ⁴ kink violates. This paper gives a statement for the exact model, with no symmetry, no condition on the data beyond small energy, and uniformity over all data and all starting times, though only for long-time averages. Its route through the threshold, a focusing Schrödinger limit on the half-lines at the scale $d^{-2}$, shows where the remaining difficulty for the pointwise question lies.

## How to inspect or reproduce the recorded checks

Download `phi4-kink-averaged-relaxation-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25650369](https://doi.org/10.5281/zenodo.25650369)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 phi4-kink-averaged-relaxation-release.zip
mkdir phi4-kink
unzip -q phi4-kink-averaged-relaxation-release.zip -d phi4-kink
cd phi4-kink
shasum -a 256 -c SHA256SUMS
python3.12 -m pip install -r requirements.txt
PYTHON=python3.12 ./verify.sh
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins SymPy 1.14.0, python-flint 0.9.0, NumPy 2.5.5, SciPy 1.18.1 and mpmath 1.3.0 (tested with CPython 3.12.11). `verify.sh` runs each program as `python -I -O` in a new work folder, checks the outputs against the references in `checks/expected/`, runs the 30 mutations, and exits 0 only if every check passes; it takes about two minutes.

## The most valuable next projects

- The pointwise question PC-90524: local convergence and limiting velocities for perturbations of either parity, for example by proving the signed energy condition of Appendix A.
- A rate, or any statement at a fixed small $d$, in place of the double limit.
- Control of rare late excursions of the local energy.
- A specialist check of the analytic estimates, and a formal verification of the argument.

## What is in the evidence package

- `paper/phi4-kink-averaged-relaxation.pdf`: the 33-page paper; `paper/phi4-kink-averaged-relaxation.md` and `paper/refs.bib`: its source and bibliography; `paper/phi4-kink-averaged-relaxation.tex` and `paper/build/`: the generated LaTeX and the build.
- `checks/algebra_controls.py` and `checks/exact_identities.py`, with reference outputs in `checks/expected/`.
- `verify.sh` and `requirements.txt`: the replay and the pinned versions.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what is checked and what is not, with the review record; the claim and what is not claimed; how the files were made; the comparison with earlier work; the tested environment and replay; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences (everything CC0-1.0, programs included; the fonts embedded in the PDF keep their own licence).
