## Summary

**The question.** A string with mass, the Klein–Gordon field $u_{tt}-u_{xx}+4u=0$, carries waves only above a frequency threshold, here $2$. Attach nonlinear oscillators at a few points. Can the system keep an exact time-periodic motion localized near the oscillators? Outside the oscillators only harmonics below the threshold can be present, because every higher harmonic would radiate away. With polynomial forces only finitely many higher harmonics appear, and they can be confined between the points: A. Komech and A. Komech built such a cavity with two points and a cubic force (*J. Math. Pures Appl.* 93 (2010), Proposition 8.1). If the forces are rational functions that are not polynomials, a moving oscillator produces infinitely many harmonics above the threshold, and all of them have to be trapped at once.

**The answer here.** For three points $x_1<x_2<x_3$, with rational, nonpolynomial forces at the two outer points, the paper settles when such trapping is possible.

- **Unequal gaps.** If $x_2-x_1\ne x_3-x_2$, there is no localized periodic motion other than a static one, whatever acts at the middle point.
- **Equal gaps.** There is none either when the middle force is a rational function, or any single-valued meromorphic function on the complex plane, such as a sine or an exponential. Nothing is assumed about the size of the gaps or the amplitude.
- **Trapping is possible.** Smoothness alone does not prevent it. For equal gaps of any length, however short, there are rational outer forces and a middle force that is real-analytic on the whole line, all with potentials bounded below, for which an exact localized periodic wave exists. Infinitely many of its harmonics lie above the threshold, yet none escapes: all are trapped between the outer points.

The paper also gives a conditional statement for more than three points and an exclusion for weak, spatially extended nonlinear layers.

**What it does not settle.** Komech and Komech asked what happens to attraction to solitary waves when the nonlinearity is not polynomial (*SIGMA* 4 (2008), Section 3, open problem (iii)). This paper does not answer that question in general: its exclusions concern exactly periodic solutions, not the long-time behaviour of all solutions. Its examples do show that no bound on the gap that is independent of the forces restores attraction for real-analytic nonpolynomial forces.

**Status.** The proofs are analytic and written in full; no proof depends on a computer. A ball-arithmetic script checks the identities and numerical statements of the explicit example. The work is AI-assisted and was checked by three AI-assisted adversarial reviews. Not peer reviewed; not formally verified.

## Summary for specialists

Consider

$$\begin{gathered}u_{tt}-u_{xx}+4u\\=\sum_{r=1}^{3}\delta(x-x_r)\,F_r\bigl(u(t,x_r)\bigr),\\ x_1<x_2<x_3,\end{gathered}$$

with gaps $d_1=x_2-x_1$, $d_2=x_3-x_2$ (a general positive mass reduces to this by scaling). A *localized periodic solution* is a real distributional solution, $2\pi/\Omega$-periodic in $t$, bounded in $H^1(\mathbb R)$ uniformly in $t$, with continuous traces $q_r(t)=u(t,x_r)$; it is *static* if it does not depend on $t$. Throughout, $F_1$ and $F_3$ are real rational functions, finite on the ranges of $q_1$ and $q_3$, and not polynomials.

- **Theorem 3.1 (unequal gaps).** A nonstatic localized periodic solution has $d_1=d_2$ and $f_{1,j}=f_{3,j}$ for all large $j$. This holds even if $F_2(u(t,x_2))$ is replaced by an arbitrary periodic distribution in $t$ acting at $x_2$.
- **Theorems 4.2 and 4.3 (equal gaps).** If $d_1=d_2$ and $F_2$ is real rational, or the restriction to $\mathbb R$ of a single-valued meromorphic function on $\mathbb C$, finite on the range of $q_2$, every localized periodic solution is static. No condition on $\Omega$, $d$ or the order of the poles of $F_1$, $F_3$.
- **Theorem 5.1 (explicit trapped wave).** For $F_1=F_3=v/(1+v^2)$, $\Omega=\tfrac32$ and $d_1=d_2=\pi$ there is $F_2$, real-analytic on $\mathbb R$, with a nonstatic localized periodic solution $q_1=q_3=\tfrac12\cos\Omega t$; every odd harmonic of $f_1$ and $f_3$ is nonzero. Here $F_2$ is odd and $F_2(v)=4\pi v+e+o(1)$ as $v\to+\infty$, with $e\approx-479.8$; it has no single-valued meromorphic continuation to $\mathbb C$.
- **Theorem 5.3 (arbitrarily short gaps).** For $d>0$ and $\tfrac23<\Omega<2$ with $\Omega d\notin\tfrac\pi2\mathbb Z$ there are a real rational $F$, not a polynomial and finite on $\mathbb R$, and an odd $F_2$, real-analytic on $\mathbb R$, such that with $d_1=d_2=d$ and $F_1=F_3=F$ there is a nonstatic localized periodic solution with $q_1=q_3=\cos\Omega t$, infinitely many nonzero harmonics of $f_1$, $f_3$, and potentials $-\int F$, $-\int F_2$ bounded below and tending to $+\infty$. The forces depend on $d$.
- **Remark 5.4.** These forces define $U(1)$-equivariant forces for a complex field that satisfy the well-posedness hypotheses of Komech–Komech (2010, Theorem 2.4), and the solution is not attracted to the set of solitary waves. So no gap bound independent of the forces restores attraction for real-analytic nonpolynomial forces whose potentials grow at infinity.
- **Proposition 6.1 ($n$ points, conditional).** With $F_1$, $F_n$ rational and not polynomials, let $b$ be the smallest height $|\operatorname{Im}t|$ of a pole of $f_1$ or $f_n$, with simple poles at that height. If every interior force $f_r=F_r(q_r)$ has a bounded analytic continuation to $|\operatorname{Im}t|<b$, every localized periodic solution is static.
- **Theorem 6.2 (weak layers).** Replace the middle point by $V(x)N(u)$ on $(x_1,x_3)$, with $V\in L^1$ real, $\int V\ne0$ and $N$ a real polynomial of degree $m\ge2$. For $1<\Omega<2$ and end forces with simple poles only, for every $M>0$ there is $\epsilon>0$ such that if $\int|V|<\epsilon$, every localized periodic solution of frequency $\Omega$ with $|q_r|\le M$ and $\operatorname{dist}(q_r(\mathbb R),\text{real poles of }F_r)\ge1/M$ is static.
- **Not claimed.** An answer to the Komech–Komech open problem on attraction; attraction for general initial data; statements for fixed globally real-analytic forces and short gaps; Proposition 6.1 without its interior hypothesis; a bound in Theorem 6.2 independent of $M$; homogeneous nonlinear Klein–Gordon equations.

## Technical account

**Reduction to harmonics (Section 2).** Write $u=\sum_ju_j(x)\mathrm e^{\mathrm ij\Omega t}$. Outside $[x_1,x_3]$ a square-integrable row with $|j|\Omega\ge2$ vanishes, so the outer traces are trigonometric polynomials and the outer forces $f_1$, $f_3$ are rational functions of $z=\mathrm e^{\mathrm i\Omega t}$. By partial fractions their high coefficients are finite sums $\sum_\zeta Q_r(\zeta;j)\zeta^j$ with polynomial $Q_r$, and a nonconstant outer trace gives a nonzero term, because a pole of $F_r$ is reached at complex times. Between the points each high row is a sine wave, and matching at $x_2$ gives

$$\begin{gathered}f_{1,j}\sin(k_jd_1)=f_{3,j}\sin(k_jd_2)\\=-k_jq_{2,j},\\ k_j=\sqrt{\Omega^2j^2-4}.\end{gathered}$$

**Uniformization.** Put $w=k_j-\Omega j$. Then

$$\begin{gathered}\Omega j=-\tfrac12\Bigl(w+\frac4w\Bigr),\\ k_j=\tfrac12\Bigl(w-\frac4w\Bigr),\end{gathered}$$

so $j$ and $k_j$ are rational in $w$ and $\mathrm e^{\pm\mathrm ik_jd}=\mathrm e^{\pm\mathrm i\Omega dj}\mathrm e^{\pm\mathrm idw}$. The matching condition becomes an exponential sum in $w$ with rational coefficients, and such a sum vanishes only if every coefficient does. For unequal gaps the four frequencies $\pm d_1$, $\pm d_2$ are distinct, which forces the outer traces to be constant (Theorem 3.1). At leading order in $j$ the phases could still agree; only the $1/j$ term of $k_j-\Omega j$, that is, dispersion, excludes these configurations.

**Monodromy (Section 4).** For equal gaps the same $1/j$ term makes the high coefficients of the middle trace $q_2$ a Laurent series in $1/j$ that is not a polynomial. Summed over $j$, this gives a logarithmic singularity of $q_2$, and of $f_2=F_2(q_2)$, at a point $z_0$ in complex time. Continuing $n$ times round $z_0$ shifts $q_2$ by $2\pi\mathrm inB_q$ and $f_2$ by $2\pi\mathrm inB_f$. For rational $F_2$ the resulting identity at one base point, for every integer $n$, forces $F_2$ to be affine, and affine forces are excluded directly. For meromorphic $F_2$, comparing neighbouring sheets at varying base points gives $B_f=\lambda B_q$, which is excluded in the same way.

**Trapped waves (Section 5).** In the explicit example the outer motion $q_1=\tfrac12\cos\theta$, $\theta=\Omega t$, gives $f_1=q_1/(1+q_1^2)$ with cosine coefficients $a_j=\tfrac4{\sqrt5}(-1)^{(j-1)/2}\varrho^{\,j}$ for odd $j$, $\varrho=\sqrt5-2$. With $\Omega=\tfrac32$ only $j=1$ lies below the threshold. Solving each row from $x_1$ and reflecting in $x_2$ gives a field that satisfies the equation except at $x_2$, where it requires the source $f_2=H(\cos\theta)$ while $q_2=G(\cos\theta)$, for explicit Chebyshev series $G$ and $H$. The key estimate is that $G$ maps $(-\sqrt5,\sqrt5)$ bijectively onto $\mathbb R$ with $G'>0$; its leading coefficient is $Q_1=21.723\ldots$ and

$$\sum_{j\ge3}j^2Q_j\le\frac1{\sqrt5}\sum_{j\ge3\text{ odd}}j^2\varrho^{\,j}<0.07,$$

so $G'>21$ on $[-1,1]$. Then $F_2=H\circ G^{-1}$ is real-analytic on all of $\mathbb R$. For short gaps the outer force is a rational function with a linear term $-CX$, chosen so that $G$ is again monotone, and the end-point asymptotics make both potentials grow.

## Evidence, assurance and limitations

- **Analytic proofs.** Every theorem is proved in the paper. No proof depends on a computer.
- **Ball-arithmetic checks, which check statements and are not the proofs.** `verify/threesite_check.py` uses python-flint (Arb) at 80 to 400 bits. It checks the uniformization identities at $j=2,3,50$; the logarithmic germ of Lemma 4.1 for single powers $j^{-n}$, $n=1,\dots,4$; the cosine coefficients, the signs and values of $Q_j$ and $H_j$ for every odd $j$ from 3 to 201, the bound $G'>21$ with its tail and the hand bound in Theorem 5.1; the closed form of the outer force and the position of its poles in Theorem 5.3 for two parameter choices; and the example of Remark 6.3. Five of its 34 checks are deliberate faults, such as an altered mass or a reversed sign, and count as rejected only when the opposite inequality is certified. A fault mode spoils one constant and must make exactly one check fail.
- **Not machine-checked.** The nonexistence theorems, Proposition 6.1 and Theorem 6.2; the signs and growth for all $j$ (sampled up to finite $j$); the end-point limits in Theorem 5.3 (sampled with truncated sums); the constant $e\approx-479.8$, which is evaluated without a rigorous bound on its accuracy.
- **Review.** AI-assisted adversarial review, in three rounds on successive versions. The earliest round found the main exclusion theorems and the explicit wave correct, found that the weak-layer theorem as then stated was not uniform in the size of the oscillation, and found that a lower bound in the script used an absolute value where the sign mattered. The second supplied the argument that extends the exclusion from rational to meromorphic middle forces and proposed the globally real-analytic trapped wave. The third, a line-by-line check of the LaTeX text, found every numbered theorem correct and asked for a corrected argument and a narrower open question in Remark 5.4, a corrected domain in the proof of Theorem 5.3, clarifications in the proof of Theorem 6.2, narrower novelty wording and a signed bound in the script. Every finding was addressed in the released text and script. Not peer reviewed; not formally verified. The record is in `ASSURANCE.md`.
- **Replay.** The frozen package was replayed once from a fresh extraction with `verify.sh` (CPython 3.13.5 and python-flint 0.9.0 on macOS, Apple M2): all 34 checks passed, the output equalled the reference log byte for byte, and the fault mode failed exactly as required. The research CI of the repository ran the same replay on Linux with the same result. These are replays by the producer, not an independent reproduction.
- **Limitations.** The exclusions concern exactly periodic solutions; Proposition 6.1 is conditional; the threshold in Theorem 6.2 depends on $M$; the trapping forces depend on the gap.

## Relationship to earlier work

Komech and Komech proved that every finite-energy solution of the complex, $U(1)$-invariant version of this model, with any finite number of points, is attracted to the set of single-frequency solitary waves, when the potentials are polynomials of degree at least four with positive leading coefficient and the gaps are small enough (2010, Theorem 2.10; one oscillator in 2007). Their argument determines the time spectrum with the Titchmarsh convolution theorem, and their two-point cubic cavity shows that the small-gap condition is needed. In their survey (2008) they note that the Titchmarsh argument does not apply to nonpolynomial nonlinearities and ask what can happen then. Kopylova and Komech (2019) proved attraction in three dimensions for polynomial potentials. Comech (2019, 2022) proved for certain algebraic nonlinearities acting everywhere that solutions with compact time spectrum have a single frequency, and his construction of a four-frequency Dirac solution by inverting a monotone profile (2022, Appendix A) is the precedent for the construction used here. Breathers for a concentrated cubic time-derivative nonlinearity were built by Kohler and Reichel (2022); standing waves with delta potentials are studied by Csobo, Genoud, Ohta and Royer (2019); destruction of periodic solutions by radiation is proved in perturbative or small-data regimes by Sigal (1993) and Soffer and Weinstein (1999); on lattices, where high harmonics need not radiate, breathers exist (MacKay and Aubry 1994; Weinstein 1999; Pelinovsky and Sakovich 2012). The paper states that its authors are unaware of an earlier exclusion or construction for three fixed point interactions in a homogeneous one-dimensional massive field with nonpolynomial rational outer forces generating infinitely many above-threshold harmonics. The comparison is limited to these works and a literature search made for this release; no priority is claimed beyond it.

The problem arose in Evidence Press work on the one-dimensional φ⁴ kink ([10.5281/zenodo.25650369](https://doi.org/10.5281/zenodo.25650369), [10.5281/zenodo.25653650](https://doi.org/10.5281/zenodo.25653650)), where an oscillating core behaves like a nonlinear point impurity; this paper does not depend on those releases.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of nonlinear Klein–Gordon equations and global attraction | Exclusion of exact periodic multi-frequency motion for rational outer forces at any distances, by a method that does not need the Titchmarsh theorem | Exactly periodic solutions only; not attraction for general data |
| Researchers on breathers and radiation | An explicit, exactly solvable trapped wave with infinitely many confined harmonics and a globally real-analytic middle force | The middle force is designed for the wave and depends on the gap |
| Readers of the Komech–Komech open problem | A sharp line between meromorphic and real-analytic middle forces, and a counterexample to a force-independent small-gap attraction statement | The open problem is not answered in general |
| Physicists modelling point impurities in massive fields | Conditions under which three nonlinear defects can, or cannot, hold a nonradiating oscillation | Idealized delta couplings; no dissipation |

## Why the problem matters

Whether a nonlinear field settles to stationary states or can keep oscillating without radiating is a basic question for Hamiltonian wave equations. For point nonlinearities, the existing attraction theorems rely on polynomial forces, because the Titchmarsh convolution theorem then controls the time spectrum. Rational forces are the simplest nonpolynomial case and produce infinitely many radiating harmonics, so trapping them requires infinitely many cancellations at once. This paper shows exactly when those cancellations are impossible and gives explicit waves for which they happen.

## How to inspect or reproduce the recorded checks

Download `klein-gordon-three-point-oscillators-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25693333](https://doi.org/10.5281/zenodo.25693333)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 klein-gordon-three-point-oscillators-release.zip
mkdir kg-three-points
unzip -q klein-gordon-three-point-oscillators-release.zip -d kg-three-points
cd kg-three-points
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0 (tested with CPython 3.13.5 and 3.14.7). `verify.sh` runs the script as `python -I -O`, requires 34 passing checks and output equal to `verify/threesite_check.log`, then runs the fault mode, which must fail at exactly one check; it exits 0 only if both steps pass and takes a few seconds. The script can also be run on its own: `python3.13 -I -O verify/threesite_check.py`.

## The most valuable next projects

- Attraction to solitary waves for nonpolynomial point nonlinearities, the open problem of Komech and Komech.
- Fixed globally real-analytic, or merely smooth, nonpolynomial forces with sufficiently short gaps: do they restore attraction?
- Proposition 6.1 without its hypothesis on the interior forces, for four or more points.
- An a priori bound that removes the dependence on $M$ in the weak-layer theorem.
- A specialist check of the monodromy argument and of the weak-layer proof.

## What is in the evidence package

- `paper/threesite.pdf`: the 12-page paper; `paper/threesite.tex`, `paper/refs.bib` and `paper/threesite.bbl`: its source and bibliography.
- `verify/threesite_check.py`, with its reference output `verify/threesite_check.log` and `verify/README.md`, which lists what it checks and what it does not.
- `verify.sh` and `requirements.txt`: the replay and the pinned version.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what is checked and what is not, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the tested environment and replay; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences (everything CC0-1.0, the script included; the fonts embedded in the PDF keep their own licences).
