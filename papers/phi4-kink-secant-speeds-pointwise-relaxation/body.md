## Summary

**The question.** The φ⁴ equation $\phi_{tt}-\phi_{xx}+\phi^3-\phi=0$ on the line is a basic model of a field with two vacua, $\phi=\pm1$. Its kink $\tanh(x/\sqrt2)$ joins them and models a domain wall. The open question PC-90524 asks whether every sufficiently small energy perturbation of the kink, of either parity, settles locally onto a kink moving at a limiting speed, with a limiting speed at each end of time. Kowalczyk, Martel and Muñoz (*J. Amer. Math. Soc.* 30 (2017)) proved this for perturbations that are odd about the kink centre; there the kink cannot move. For general perturbations the kink can drift, and it was not known whether its speed settles, even on average.

**The answer here.** This paper follows the companion release [*Uniform time-averaged local relaxation of the one-dimensional φ⁴ kink*](https://evidencepress.org/releases/phi4-kink-averaged-local-relaxation/) ([10.5281/zenodo.25650369](https://doi.org/10.5281/zenodo.25650369)) and proves three things for every small energy perturbation, of either parity, with no moment or extra regularity condition. Let $d$ be the size of the initial perturbation in the energy norm.

- **Long secant speeds.** The kink's displacement divided by elapsed time has a limit $c_+$ as the duration grows, uniformly in the starting time, with $|c_\pm|\le Cd$ (and a limit $c_-$ towards the past).
- **Few alternations.** Over long ordered intervals, the mean speed can change by a fixed amount $\eta$ only about $d^2/\eta$ times.
- **A late bound at single times.** For each fixed window about the kink, the late upper limit of the squared local distance to the kink moving at its current speed is $o(d^2)$ as $d\to0$, uniformly over all small perturbations; on a slowly growing window of radius $Bd^{-1/96}$ it is at most $C_Bd^{2+1/48}$.

**What it does not settle.** It does not prove that the instantaneous speed converges, or the short-window condition that the paper shows is equivalent to the forward conclusion of PC-90524. It does not prove asymptotic stability; at each fixed $d>0$ the late upper limit may still be positive, so PC-90524 remains open. The pointwise bound is not logically stronger than the companion's averaged theorem: the companion controls much larger windows, of radius $R_*d^{-2}$, uniformly over data and starting times, but only in the mean. Neither conclusion subsumes the other.

**Status.** The proof is analytic and written in full; it uses intermediate results of the companion paper, not its averaged conclusion. Two programs check every exact identity, constant and exponent that it uses, and locate all 24 of its citations of the companion in the companion's published text. An AI-assisted adversarial audit of the whole paper found one unwritten intermediate step and a citation that was not yet stable; both were repaired, and a re-audit found the repairs correct. Not peer reviewed; not formally verified.

## Summary for specialists

Units: both coordinates are divided by $\sqrt2$, so the equation is $\phi_{tt}-\phi_{xx}+U'(\phi)=0$ with $U(r)=(1-r^2)^2/2$, the kink is $h=\tanh x$, and $V=h'$. For $|b|<1$ the travelling kink has data $K_b=(H_b,-bH_b')$ with $H_b(x)=h(\gamma_bx)$, $\gamma_b=(1-b^2)^{-1/2}$. Let $\mathcal B_d$ be the real energy solutions with $\|\phi(0)-h\|_{H^1}+\|\phi_t(0)\|_{L^2}\le d$ up to translation, $y(t)$ the centre defined by $\int[\phi(t,y(t)+x)-h(x)]V(x)\,dx=0$, $v_y([s,t])=(y(t)-y(s))/(t-s)$ the mean speed, and $\mathcal E_K(t)$ the squared $H^1\times L^2$ distance on $(-K,K)$ between $(\phi,\phi_t)(t,y(t)+\cdot)$ and $K_{y'(t)}$.

- **Theorem 1 (long secants).** For $0<d\le d_0$, each $\phi\in\mathcal B_d$ has speeds $|c_\pm|\le Cd$ with

$$\lim_{H\to\infty}\sup_{s\ge0}\bigl|v_y([s,s+H])-c_+\bigr|=0,$$

and the analogue for $s\le0$ and $c_-$. For $0<\eta\le1$ and pairwise disjoint intervals $I_1<J_1<\cdots<I_n<J_n$, each of length at least $C\eta^{-3}$, with $|v_y(J_i)-v_y(I_i)|\ge\eta$ for every $i$, one has $n\le Cd^2/\eta$.

- **Theorem 2 (late local deviation).** For each $0<B<\infty$ and small $d$,

$$\sup_{\phi\in\mathcal B_d}\ \limsup_{t\to+\infty}\ \mathcal E_{Bd^{-1/96}}(t)\le C_Bd^{2+1/48},$$

so for each fixed $K$ the quantity $\sup_{\mathcal B_d}\limsup_{t\to\infty}d^{-2}\mathcal E_K(t)$ tends to $0$ as $d\to0$. Both hold towards the past.

- **Quantifiers.** The speeds belong to the individual orbit; there is no common convergence time over the ball. In Theorem 2 the upper limit is taken separately for each solution.
- **Not claimed.** Convergence of $y'(t)$; the short-window conditions (SW) and (230) of Section 1; asymptotic stability; a resolution of PC-90524; that Theorem 2 is logically stronger than the companion's uniform growing-window averaged theorem.

## Technical account

**Step 1: a chord estimate for the stress potential (Section 3).** The energy, momentum and flux densities $e,p,j$ have a primitive $F$ with $F_{xx}=e$, $F_{tx}=-p$, $F_{tt}=j$, built with no moment assumption. Along a test line the relevant stress can have either sign. Allowing a spatial offset at each time, penalized by its square, a maximizing offset sits where little energy lies, and there the smoothed stress is almost nonnegative. This bounds the excess of $F$ above its chords by $CT^{2/3}$ on lines of duration $T$.

**Step 2: quantiles and secants (Section 4).** The infimal convolutions $G_\alpha(t)=\inf_x(F(t,x)-\alpha x)$ select energy quantiles. The chord bound makes their slopes converge uniformly, and two energy quantiles, which stay within a bounded distance of the kink centre, pin down its displacement; this gives the long secant speeds. Each alternation of size $\eta$ between successive mean speeds uses up a share of order $\eta$ of a budget of size $Ad^2$, which gives the count.

**Step 3: late translated limits (Section 5).** Along the limiting ray, every limit of late translates of one solution keeps its energy within sublinear distance of the ray; in its frame of zero momentum no energy escapes at nonzero speed.

**Step 4: the local bound (Sections 6–10).** The chord bound in the exterior and a dilation identity control gradients on large intervals. Free propagation recovers the continuous radiation at a single time. A finite-time estimate below the continuous spectrum keeps the internal oscillation coherent on the time scale $\varepsilon^{-2}$ of the inverse excess energy, and a radiation test at twice the internal frequency, with the coefficient

$$\begin{gathered}\Gamma=\int F_2\,hY^2=\frac{3k}{4}\,\frac{\pi k}{\sinh(\pi k/2)}\ne0,\\ k=\sqrt8,\end{gathered}$$

bounds its amplitude. A comparison in the lab frame then gives Theorem 2 for each datum, through a late sequence chosen for that solution.

## Evidence, assurance and limitations

- **Analytic proof.** Theorems 1 and 2 are proved in the paper. The proof uses intermediate results of the companion paper (its modulation lemma, conservation laws, compactness representation, boost, Darboux factorization, dilation identity, radiation coefficient and the strip lemma of its Appendix A), not its averaged conclusion.
- **Machine checks, which check steps and are not the proof.**
  - `checks/algebra_controls.py` makes 190 exact checks, each paired with an altered input that the same predicate rejects. For each check, feeding the altered input to the main run must make it fail at that check; all 190 do.
  - `checks/independent_check.py`, written independently from the paper, checks 64 rows, each with a positive control: 40 identities, constants and exponents, and the 24 citations of the companion, located in its published text, which ships in the package. Result: no failure, and every control caught. Given an empty companion text, exactly the 24 citation rows fail.
  - A few rows are floating-point or sampled checks with stated tolerances; they confirm values and inequalities that the paper proves.
  - No check relies on `assert`: `verify.sh` runs both programs as `python -I -O` and refuses any program that contains an `assert` statement.
- **Not machine-checked.** The analytic estimates and the compactness and limit arguments (the extraction of late translated limits and of a late sequence for each datum) rest on the written proof and on AI-assisted adversarial review.
- **Review.** AI-assisted adversarial review. Audits of the two component arguments asked for the literal ordering condition in the alternation count and a written diagonal argument for the pointwise bound, and cautioned against presenting that bound as stronger than the companion theorem. An audit of the full paper found all four results correct up to one shared unwritten step, the passage from a time average to a single slice in the proof of (11), and asked for a stable citation of the companion. Both were repaired; a re-audit found the repairs correct and approved release. Not peer reviewed; not formally verified. The record is in `ASSURANCE.md`.
- **Replay.** The frozen package was replayed once from a fresh extraction with `verify.sh` (CPython 3.12.11 on macOS, Apple M2): every check passed in about three minutes. The research CI of the repository runs the same replay on Linux. These are replays by the producer, not an independent reproduction.
- **Limitations.** No convergence of the instantaneous speed; no common convergence time; a positive late upper limit remains possible at each fixed $d$; no asymptotic stability; PC-90524 remains open.

## Relationship to earlier work

The companion release ([10.5281/zenodo.25650369](https://doi.org/10.5281/zenodo.25650369)) proves a uniform time-averaged local relaxation on windows of radius $R_*d^{-2}$; this paper uses its intermediate results and gives statements at single late times and about the kink's speed, which the averaged theorem does not contain. For odd perturbations, Kowalczyk, Martel and Muñoz proved local asymptotic stability of the φ⁴ kink in the energy space (2017); Kowalczyk and Martel (2024) and Cuccagna and Maeda (2023) treat odd perturbations with internal modes, and Delort and Masmoudi (2022) obtained long-time dispersive estimates for odd, smooth, localized perturbations. Kowalczyk, Martel, Muñoz and Van Den Bosch (2021) proved asymptotic stability with limiting velocities without symmetry under a repulsivity condition that the φ⁴ kink violates, and Chen, Li and Yang (arXiv:2611.13279) treat moving kinks with one internal mode under a condition that fails at the exact potential. Germain and Pusateri (2022), Léger and Pusateri (2026), Palacios and Pusateri (*Arch. Ration. Mech. Anal.* 250 (2026)), Chen, Diebou, Kairzhan and Pusateri (arXiv:2610.06456) and Chen and Yang (arXiv:2612.23425) study radiation, resonances and related models. Yu and Qian, in a Physics Commons submission on PC-90524, study solutions periodic up to translation and the same radiation coupling. No conflicting result was found in the comparison made, which is limited to these works.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts working on kink stability and dispersive PDE | Long secant speeds and an alternation count for the exact φ⁴ kink with no symmetry, from a chord estimate for the stress potential that needs no moment assumption | Mean speeds converge; the instantaneous speed is not shown to converge |
| Readers tracking PC-90524 | A late bound at single times on fixed and slowly growing windows, and an equivalent short-window condition for the forward conclusion | PC-90524 remains open; the late upper limit may be positive at fixed $d$ |
| Researchers on internal modes and radiation | A finite-time coherence estimate below the continuous spectrum and a second-harmonic radiation test, used on one late limit at a time | The estimates are analytic; the programs check their identities and exponents only |
| Physicists using φ⁴ kinks as domain-wall models | Evidence that a weakly disturbed kink drifts at a well-defined average speed and stays locally close to a moving kink at late times, with squared local distance $o(d^2)$ | Asymptotic, small-perturbation statements with unspecified constants |

## Why the problem matters

The φ⁴ kink is the simplest topological soliton. Without symmetry it can move, and its internal mode and threshold resonance have blocked a proof of asymptotic stability. Results without symmetry so far need a repulsivity condition that the exact φ⁴ kink violates. The companion release controlled the local energy only on average in time. This paper shows that the kink has a well-defined long-run speed for every small perturbation, bounds how often that speed can wander, and brings the local bound from time averages down to single late times. The forward part of PC-90524 is equivalent to a short-window condition on the energy in a small strip next to the kink (Sections 1 and 5), which remains open.

## How to inspect or reproduce the recorded checks

Download `phi4-kink-secant-speeds-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25653650](https://doi.org/10.5281/zenodo.25653650)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 phi4-kink-secant-speeds-release.zip
mkdir phi4-secant
unzip -q phi4-kink-secant-speeds-release.zip -d phi4-secant
cd phi4-secant
shasum -a 256 -c SHA256SUMS
python3.12 -m pip install -r requirements.txt
PYTHON=python3.12 ./verify.sh
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins SymPy 1.14.0, python-flint 0.9.0, NumPy 2.5.5, SciPy 1.18.1 and mpmath 1.3.0 (tested with CPython 3.12.11). `verify.sh` checks the digest of the companion text, runs each program as `python -I -O` in a new work folder, compares the outputs with the references in `checks/expected/`, runs the 190 mutations and the citation control, and exits 0 only if every check passes; it takes about three minutes. To run the independent check on its own, give it the companion text: `python3.12 -I -O checks/independent_check.py companion/phi4-kink-averaged-relaxation.md`. Without that argument its 24 citation rows fail on empty text.

## The most valuable next projects

- The short-window condition (SW) of Section 1, which by Section 5 is equivalent to the forward conclusion of PC-90524.
- Convergence of the instantaneous speed $y'(t)$ to $c_\pm$.
- A late bound that vanishes at each fixed small $d$, or a common convergence time over the ball.
- A specialist check of the analytic estimates, and a formal verification of the argument.

## What is in the evidence package

- `paper/phi4-kink-secant-speeds.pdf`: the 18-page paper; `paper/phi4-kink-secant-speeds.md` and `paper/refs.bib`: its source and bibliography; `paper/phi4-kink-secant-speeds.tex` and `paper/build/`: the generated LaTeX and the build.
- `companion/phi4-kink-averaged-relaxation.md`: the exact published text of the companion paper, which the independent check reads.
- `checks/algebra_controls.py` and `checks/independent_check.py`, with reference outputs in `checks/expected/`.
- `verify.sh` and `requirements.txt`: the replay and the pinned versions.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what is checked and what is not, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the tested environment and replay; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences (everything CC0-1.0, programs included; the fonts embedded in the PDF keep their own licence).
