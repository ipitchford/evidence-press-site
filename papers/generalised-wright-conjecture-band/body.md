## Summary

**The question.** Many population models with a delay, in discrete or continuous time, reduce to one equation: the population is pushed back towards equilibrium by a feedback that acts with a lag. Linear theory says exactly when the equilibrium is locally stable. A family of conjectures says that, for feedbacks of the right shape (negative Schwarzian derivative), local stability is already enough: every population tends to equilibrium. Wright's conjecture, the best-known case, was proved by van den Berg and Jaquette in 2018. Its generalisation to Wright-type equations was posed by Liz, Pinto, Robledo, Trofimchuk and Tkachenko for feedback strengths strictly below the stability threshold, and restated by Díaz, Hasík, Kopfová and Trofimchuk with the threshold itself included. The problem collection AIM — Open Applied Problems (a GitHub repository; problem 322) listed it as open when this release was prepared. Since 23 December 2026 that collection lists the strict case as solved, on the basis of a proposed proof that was posted publicly on 3 December 2026, before this release; the prior-art search for this release did not find it, and it is not assessed here.

**The answer, for an explicit band of feedbacks.** For every feedback in a certified band, which contains a one-parameter family $f_c$, $-0.3\le c\le0.15$, arising from classical population models, global attractivity holds right up to the sharp stability threshold: $0<\alpha\le A(d)$ in discrete time for every delay $d\ge23$, and $0<\kappa\le\pi/2$ in continuous time. Three consequences follow. The generalised Wright conjecture holds for $g(x)=\kappa f_c(-x)$, $-0.3\le c<0$, on its whole range $-g'(0)\le\pi/2$, beyond the $37/24$ proved earlier. The food-limited equation with $0\le c\alpha\le0.1$ is globally attractive exactly when $\alpha r\le\frac\pi2(1+c\alpha)$. And for the delayed Hassell, Maynard Smith–Slatkin and Bellows maps with $d\ge23$, local and global stability coincide whenever $b\gamma\ge13A(d)/3$.

**What is new and what is known.** A proposed proof of the generalised Wright conjecture for the whole class, in the strict range $-g'(0)<\pi/2$, was posted publicly on 3 December 2026, before this release (K. Jin; see Relationship to earlier work); the prior-art search for this release did not find it. It is unrefereed and is not assessed here. If that proof stands, it contains the continuous-time attractivity results of this release strictly below the threshold, for every feedback of the band that lies in its class: Corollary 1.4 for $-g'(0)<\pi/2$, and the food-limited equation for $\alpha r<\frac\pi2(1+c\alpha)$, which it would give for every $c\ge0$. Its stated theorem excludes the endpoint $\kappa=\pi/2$, where attractivity is proved here for the whole band, including $-g'(0)=\pi/2$ in Corollary 1.4 and $\alpha r=\frac\pi2(1+c\alpha)$ in Corollary 1.5. For feedbacks with nonzero second derivative at the equilibrium, which includes the whole band, that manuscript makes its comparisons at slopes at or above $\pi/2$, so its argument may also reach the endpoint for feedbacks in its class; this was not assessed here. It does not address the discrete-time results (Theorem 1.1 and Corollary 1.2), or feedbacks of the band outside its stated hypotheses, for example feedbacks that are only continuous, and $f_c$ with $0<c\le0.15$. The endpoint and discrete-time cases were not found as stated results in the bounded search described in the paper; no priority is claimed. For $c=0$ the continuous theorem is Wright's conjecture (global attractivity part), known from van den Berg and Jaquette, who have priority; the proof here is an independent route.

**Status.** Computer-assisted proofs with interval arithmetic, AI-assisted and internally checked: two rounds of adversarial review by a separate AI model (every reported gap repaired) and an independent falsification with separately written code. Not peer reviewed; not formally verified.

## Summary for specialists

Consider

$$Y_{n+1}-Y_n=-\alpha f(Y_{n-d}),$$

$$y'(t)=-\kappa f(y(t-1)),$$

with $f(0)=0$, $f'(0)=1$. The zero solution is locally asymptotically stable exactly for $0<\alpha\le A(d)=2\sin(\pi/(4d+2))$ and for $\kappa<\pi/2$. Let

$$f_c(y)=-\frac1c\log\Bigl(1-\tfrac{c}{1-c}\bigl(e^{(1-c)y}-1\bigr)\Bigr)$$

for $c\ne0$, and $f_0(y)=e^y-1$.

The band $\mathcal B$ consists of feedbacks whose cubic remainder $k(y)=(f(y)-y-y^2/2)/y^3$ lies, on the box $[-0.872,0.553]$, in six certified slanted bands, and which are dominated in magnitude by $F=f_{0.15}$. It contains every $f_c$ with $-0.3\le c\le0.15$.

**Theorem 1.1 (discrete band).** For $d\ge23$ and $f\in\mathcal B_{\rm d}$, the zero solution is globally asymptotically stable if and only if $0<\alpha\le A(d)$.

**Theorem 1.3 (continuous band).** For $f\in\mathcal B_{\rm c}$ and $0<\kappa\le\pi/2$, every solution tends to zero; for $\kappa<\pi/2$ the zero solution is globally asymptotically stable. At $\kappa=\pi/2$ the conclusion is global attractivity; Lyapunov stability there is not claimed.

- **Corollary 1.2** (Hassell, Maynard Smith–Slatkin and Bellows maps, all of the form $x_{n+1}=\beta x_n/(1+x_{n-d}^\gamma)^b$, $d\ge23$): local and global asymptotic stability coincide for $b\gamma\ge13A(d)/3$; a case of Conjecture 4.8 of Liz, Tkachenko and Trofimchuk.
- **Corollary 1.4** ($x'(t)=g(x(t-1))$ with $g=\kappa f_c(-x)$, $-0.3\le c<0$): global attractivity for $-g'(0)\le\pi/2$; earlier, $-g'(0)\le37/24$, or $g''(0)=0$ (Díaz, Hasík, Kopfová and Trofimchuk); the proposed proof of 3 December 2026, not assessed here, would give $-g'(0)<\pi/2$.
- **Corollary 1.5** (food-limited, $0\le c\alpha\le0.1$): attractivity exactly when $\alpha r\le\frac\pi2(1+c\alpha)$; earlier, $\alpha r\le\frac32(1+c\alpha)$, and $37/24$ via (H); the proposed proof of 3 December 2026, not assessed here, would give $\alpha r<\frac\pi2(1+c\alpha)$ for every $c\ge0$.
- **Corollary 1.6** (Wright, $c=0$): $\kappa\le\pi/2$; known from van den Berg and Jaquette (2018).

Since $13A(23)/3=0.28960\ldots$ and $A$ decreases, Corollary 1.2 covers every $b\gamma\ge0.2896$, in particular all exponents at least one.

## Technical account

**From the parent argument to a band.** The proofs extend the uniform large-delay argument of the Levin–May release: confinement of limit sets by excursion areas; a rotating critical coordinate and a stable residual given by a causal convolution; a frequency-domain inequality (an integral quadratic constraint) for the residual and the quadratic products of the critical coordinate; and a pointwise polynomial inequality, verified by Gram and Bernstein certificates, whose angle parameter $\varrho=\theta^2$ ranges over an interval containing $0$. What changes is the feedback. Instead of three explicit models with $-0.072<c<0.063$, the feedback is only known to lie in the band: the confinement uses the comparison feedback $F=f_{0.15}$, the box is larger, the cubic coefficient becomes a variable confined to six slanted bands, and the supply matrices and Gram certificates are recomputed.

**The certificates.** Proposition 3.3 confines every limit set to the box $[-0.872,0.553]$ (and excludes all survivors for $\alpha\le0.95A$). Proposition 3.5 is the frequency-domain inequality for $s\in[0,\pi/94]$, including $s=0$. Proposition 3.6 is the pointwise inequality, certified at $17{,}550$ vertices with a verified interpolation error below $1.005\times10^{-15}$ against an allowance of $10^{-6}$. Lemma 3.2 controls the critical normal form at the endpoint $\alpha=A$ over the whole band and all delays.

**Continuous time at $\theta=0$.** Theorem 1.3 uses the end $\varrho=0$ of the same certificates. The continuous proof adds a continuous critical coordinate, a residual kernel whose $L^1$ bound is imported from the uniform discrete bound by Fatou's lemma, a check that the only roots of $s+e^{-\pi s/2}$ in $\operatorname{Re}s\ge0$ are $\pm i$, both simple, a representation lemma on the whole line, and a whole-line exclusion argument for nonzero bounded entire solutions.

**The applications.** $f_c$ is increasing with negative Schwarzian derivative for $c<0$ (an explicit identity), so $g(x)=\kappa f_c(-x)$ satisfies the hypotheses (H) of Díaz, Hasík, Kopfová and Trofimchuk with $g''(0)=\kappa\ne0$. The food-limited equation becomes, after $y=\log(1+x)$ and rescaling, a feedback that a ball-arithmetic check places in the continuous band for every $c\alpha\in[0,0.1]$ ($6{,}135{,}200$ checks). For the Bellows family, an exact identity gives $c=-\alpha/(b\gamma-\alpha)$, and $c\ge-0.3$ exactly when $\alpha\le3b\gamma/13$.

## Evidence, assurance and limitations

- **Computer-assisted.** Every check uses Arb ball arithmetic through python-flint 0.9.0 at 128 to 200 bits with exact rational inputs; sympy checks the symbolic identities. Semidefinite solvers only proposed the matrices in `supply.json` and `gram.json.gz`; no solver output is accepted as evidence. Every check fails by raising an exception, also under `python -O`, and must print its own success line.
- **Negative controls.** Six deliberate corruptions must each be rejected with a specific diagnostic: a strength $(1+10^{-9})A$ at $d=23$, a perturbed homological coefficient, a reversed supply matrix, a negative Gram diagonal entry, an inflated interpolation bound and an out-of-range normal-form coefficient.
- **Review.** Two rounds of AI-assisted adversarial review by a model different from the one used for development: the first returned "correct with fixable gaps", with no counterexample to any model-specific statement, and listed gaps (among them continuity of the class on the whole range, the normal-form sign over the band and all delays, the domination radius $1.739$, the exact form of the conjectures and the wording of priority); every gap was repaired, and the second round found the package ready after fixes. A separately written re-implementation of the confinement cell test, and floating-point checks of the band and of the continuous kernel were falsification attempts, not proofs. This is internal, AI-assisted checking, not peer review.
- **Limitations.** Delays $d\le22$, feedbacks outside the band and the full conjectures are not addressed. At $\kappa=\pi/2$ only attractivity is proved. The $L^1$ bound of the continuous kernel rests on the discrete bound and Fatou's lemma; floating-point evaluations near $0.86$ to $0.87$ are not used in the proof.
- **Replay.** The release package was replayed once from a fresh read-only extraction (`verify.sh full`, CPython 3.13.5, one thread): every step printed its success line and all six controls were rejected as expected. GitHub CI on Linux runs the quick mode. This is a producer replay, not an independent reproduction.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formally verified.

## Relationship to earlier work

[The Levin–May release](https://doi.org/10.5281/zenodo.25544168) proved that local stability implies global stability for the delayed Ricker, logistic and Pielou equations at every delay. This release reuses its uniform argument for $d\ge23$, extends it from three explicit feedbacks to a certified band, and makes rigorous that paper's observation (its Remark 8.1) that the large-delay certificates contain the formal Wright limit $\theta=0$.

[Díaz, Hasík, Kopfová and Trofimchuk](https://doi.org/10.1137/25M1737298) prove the generalised Wright conjecture for decreasing $g$ with $-g'(0)\le37/24$, and note that it holds when $g''(0)=0$; the conjecture goes back to [Liz, Pinto, Robledo, Trofimchuk and Tkachenko](https://doi.org/10.3934/dcds.2003.9.309), who also gave the $3/2$ criterion for the food-limited equation of [Gopalsamy, Kulenović and Ladas](https://doi.org/10.1080/00036818808839826). [Van den Berg and Jaquette](https://doi.org/10.1016/j.jde.2018.02.018) proved Wright's conjecture, completing work of [Bánhelyi, Csendes, Krisztin and Neumaier](https://doi.org/10.1137/120904226); the route here does not use their reduction to slowly oscillating periodic solutions or their continuation methods. The discrete statement concerns Conjecture 4.8 of [Liz, Tkachenko and Trofimchuk](https://doi.org/10.1016/j.mbs.2005.03.016).

A proposed proof of the generalised Wright conjecture in the strict range $-g'(0)<\pi/2$, for the whole class of the conjecture, was posted publicly on 3 December 2026, before this release: [K. Jin, pull request 218 in the GitHub repository MColbrook/AIM](https://github.com/MColbrook/AIM/pull/218). The prior-art search for this release did not find it. It is an unrefereed, computer-assisted manuscript and is not assessed here. Its theorem requires $0<-f'(0)<\pi/2$, and the pull request states that the endpoint $-f'(0)=\pi/2$ is outside the claim. Its method, velocity bounds along sign intervals of limiting trajectories with exact arithmetic over amplitude ranges, is different from the frequency-domain certificates used here. If that proof stands, it contains the continuous-time attractivity statements of this release strictly below $\pi/2$ for every feedback of the band in its class, and gives them for the whole class: Corollary 1.4 for $-g'(0)<\pi/2$, and the food-limited equation for $\alpha r<\frac\pi2(1+c\alpha)$ with every $c\ge0$. Its stated theorem does not apply at the endpoint $\kappa=\pi/2$ (Theorem 1.3 and the endpoint cases of Corollaries 1.4 and 1.5). For feedbacks with nonzero second derivative at the equilibrium, which includes the whole band, that manuscript makes its comparisons at slopes at or above $\pi/2$, so its argument may also reach the endpoint for feedbacks in its class; this was not assessed here. It does not address the discrete-time results (Theorem 1.1 and Corollary 1.2), or feedbacks of the band outside its stated hypotheses (feedbacks that are only continuous, and $f_c$ with $0<c\le0.15$, which is defined on a half-line and whose Schwarzian derivative changes sign). The repository holds the problem collection AIM — Open Applied Problems, in which the conjecture is problem 322; the collection states that it is not affiliated with the American Institute of Mathematics.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on delay equations | Cases of the generalised Wright conjecture beyond $37/24$, including the endpoint $-g'(0)=\pi/2$, and a route to global attractivity that runs through certificates rather than periodic-orbit continuation | Only the band is covered. For the whole class, a proposed proof in the strict range $-g'(0)<\pi/2$ was posted publicly on 3 December 2026 and is not assessed here; the endpoint for the whole class is claimed neither there nor here |
| Population modellers | Sharp global stability for the food-limited equation ($0\le c\alpha\le0.1$) and for delayed Hassell, Maynard Smith–Slatkin and Bellows maps with long delay | Discrete results need $d\ge23$; the food-limited range is exactly as certified |
| Computer-assisted proof community | A reusable band formulation: a certified enclosure of the cubic remainder plus domination by one comparison feedback | Interval arithmetic, not formal verification |

## Why the problem matters

Delayed negative feedback is the standard model for populations that respond to density with a lag, in discrete and in continuous time. Modellers use the linear threshold as the boundary between a steady population and sustained cycles. These conjectures ask whether that threshold is the whole story or whether large disturbances can still produce cycles or chaos below it. A proof up to the threshold means that, for the feedbacks covered, the linear test answers the global question too.

## How to inspect or reproduce the recorded checks

Download `wright-band-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 wright-band-release.zip
mkdir wright-band
unzip -q wright-band-release.zip -d wright-band
cd wright-band
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The scripts require CPython 3.13.5 with python-flint 0.9.0, sympy 1.14.0 and mpmath 1.3.0, checked before anything runs, and use one thread and under 0.2 GB of memory. The quick mode takes under a minute and omits the frequency-domain test and the food-limited check; the full mode takes about ten minutes. Every positive check must print its own `PASS` line and every negative control must fail with its specific diagnostic. `CLAIM_BINDING.md` maps each statement to its proof, verifier and command, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Extend the discrete band theorem to delays $d\le22$, where the parent release worked model by model.
- Settle the endpoint $\kappa=\pi/2$ for the whole class of feedbacks with negative Schwarzian derivative. For the strict range $\kappa<\pi/2$, a proposed proof for the whole class was posted publicly on 3 December 2026 (see Relationship to earlier work); its stated theorem excludes the endpoint, and it is not assessed here.
- Prove Lyapunov stability at $\kappa=\pi/2$ for the band, and extend the food-limited result beyond $c\alpha=0.1$, in particular at the threshold $\alpha r=\frac\pi2(1+c\alpha)$, which is outside the stated theorem of the proposed proof noted above.
- Have a specialist check the continuous kernel, representation and exclusion lemmas, and the certificates.

## What is in the evidence package

- `paper/wright-band.pdf` and `paper/wright-band.tex`: the 13-page paper with the proofs, and its source.
- `verify.sh`, `replay_all.py`, `step1/`, `step2/cert/`, `step2/falsify/`, `step3/` and `expected/`: the verifiers, certificate data (`params.json`, `supply.json`, `gram.json.gz`), the independent cell test and recorded outputs.
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `RUNS.md`: statements mapped to proofs and verifiers, a guide for automated readers, the dated prior-art and limitation records, and the producer's recorded runs.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSES`: release records and licences (text CC0-1.0, code and data MIT).
