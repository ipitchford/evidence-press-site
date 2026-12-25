## Summary

**The question.** Plane Poiseuille flow is the steady layered flow of a viscous fluid pushed through a long channel between two flat walls: the velocity profile is the parabola $U(y)=1-y^2$ across the gap $-1<y<1$, fastest at the centre and at rest at the walls. The Reynolds number $R$ measures the driving against viscous damping. Near $R=5772$ a two-dimensional travelling disturbance, the Tollmien–Schlichting wave, is exactly neutral: it neither grows nor decays under the linearised equations. Where that happens, a family of travelling waves of small height branches off the laminar flow. Whether the small waves exist at Reynolds numbers just below the neutral point (a subcritical branch) or just above it (a supercritical branch) is decided by the sign of the real part of one complex number, the Landau constant $\Lambda$. Numerical calculations since Reynolds and Potter (1967) give the subcritical sign. Joseph and Sattinger (1972) wrote that the sign of this coefficient "is unknown theoretically even for particular flows", and Bian, Grenier and Haragus (*Proc. Amer. Math. Soc.*, 2026) state that there is no theoretical result on the sign of the real part of the corresponding coefficient.

**The answer.** The release proves the sign with a computer-assisted proof. At the wavenumber $\alpha_0=1.0205474$, and at every point of an explicit wavenumber interval of width $3.5\cdot10^{-512}$ that contains a local minimum of the neutral curve, the hypotheses of the bifurcation theorem hold, the eigenvalue crosses the imaginary axis in the unstable direction as $R$ increases ($\Re\sigma_R>0$), and $\Re\Lambda>0$. Both hold for a fixed mean pressure gradient and for a fixed flux. So the branch is subcritical, and each small wave on it is spectrally unstable: the equations linearised about the wave have a solution that grows exponentially. At the local minimum, with a fixed pressure gradient, the waves of amplitude $s$ exist at Reynolds number $R_c-17\,644\,998.913\ldots\,s^2+O(s^4)$, with $R_c=5772.2218162096982\ldots$. The instability is spectral, not nonlinear. The release does not prove that $R_c$ is the critical Reynolds number of the flow.

**How the proof works.** The paper proves, in full, a bifurcation theorem of classical type for travelling waves (Theorems A–C, a Lyapunov–Schmidt reduction that respects the translation symmetry). It applies at a neutral point under three hypotheses: the critical Orr–Sommerfeld eigenvalue is algebraically simple (S1), no harmonic is resonant (S2), and the eigenvalue crosses the imaginary axis transversally (S3). The direction of the branch is then $R_2=-\Re\Lambda/\Re\sigma_R$. The computer-assisted part checks S1–S3 and encloses $\sigma_R$ and $\Lambda$. Solutions of the Orr–Sommerfeld equation and of the forced problems that define $\Lambda$ are written as power series in the wall-normal coordinate, with proved bounds on the tails. All arithmetic is done in ball arithmetic (Arb, through python-flint), so every rounding and truncation is bounded. The neutral point is located by Krawczyk and interval Newton tests. At the local minimum the wavenumber itself is carried as a ball, so the statements hold over the whole interval without sampling.

**What is known and what is new.** The abstract theorem is of the type of Joseph and Sattinger (1972) and Iooss (1972); the paper claims no novelty for it and gives the proofs so that they can be checked without the classical sources. Rigorous bifurcation results for plane Poiseuille flow exist in asymptotic regimes: Li, Wang and Zhang (arXiv:2607.21265) obtain travelling waves at large Reynolds number and small wavenumber, away from the nose of the neutral curve, without a statement of the sign, and Bian, Grenier and Haragus prove a Hopf bifurcation at the upper marginal curve for small viscosity under a spectral assumption. Two manuscripts posted in December 2026, by Walters and Bassom (arXiv:2612.03003) and by Yang ([doi:10.5281/zenodo.24891797](https://doi.org/10.5281/zenodo.24891797)), state computer-assisted enclosures of the critical Reynolds number, the minimum over all wavenumbers, of widths about $10^{-20}$ and $2\cdot10^{-14}$; $\alpha_c$ and $R_c$ lie inside both. Their proofs were not checked here, and Theorem E does not use them. Dated literature searches on 25 December 2026, with a re-screen before release, found no rigorous sign of the Landau constant and no rigorous sub- or supercritical bifurcation statement for plane Poiseuille flow near $R=5772$ outside asymptotic regimes. The searches are not a proof of novelty, and no priority is claimed.

**Status.** AI-assisted; checked internally through AI-model passes, which are not independent human checks; not peer reviewed; not formalised in a proof assistant. Two separately written implementations at $\alpha_0$ (sharing one arithmetic library); one implementation for Theorem E and for $\alpha=1$ and $\alpha=21/20$.

## Summary for specialists

Setting: the two-dimensional Navier–Stokes equations in the strip $\mathbb R\times(-1,1)$ with no-slip walls, base flow $U=1-y^2$ (lengths in half-widths, velocities in units of the centre-line velocity), and disturbances of period $2\pi/\alpha$ in $x$. Normal modes are $f(y)e^{ik\alpha x+\sigma t}$; a neutral eigenvalue is $\sigma_*=i\omega_*$ with $\omega_*<0$, and the critical eigenfunction is even and normalised by $f(0)=1$. Two closures are treated: fixed mean pressure gradient (PG) and fixed flux (FL).

**Theorems A–C (proved; classical type, no novelty claimed).** At a neutral point $(\alpha,R_*)$ where S1–S3 hold, a real-analytic branch of travelling waves of period $2\pi/\alpha$ bifurcates, unique up to translation among nearby solutions other than the laminar flow, with

$$\begin{aligned}R(s)&=R_*+R_2s^2+O(s^4),\\ R_2&=-\frac{\Re\Lambda}{\Re\sigma_R}.\end{aligned}$$

If $\Re\Lambda>0$, each non-zero small wave has the positive real eigenvalue $\mu(s)=2\Re\Lambda\,s^2+O(s^4)$; if also $\Re\sigma_R>0$, the branch is subcritical. The amplitude $s$ is the Lyapunov–Schmidt amplitude; the centre-line amplitude of the fundamental is $s+O(s^3)$. Theorem C gives the same statements at fixed flux, and an exact relation (Section 7 of the paper) links the two Landau constants, with $\kappa$ an explicit integral of the change of the mean flow:

$$\Lambda_{\mathrm{FL}}-\Lambda_{\mathrm{PG}}=\kappa\,(R_*\sigma_R+i\omega_*).$$

**Theorem D (computer-assisted; two separately written implementations sharing one arithmetic library).** At $\alpha_0=10205474/10^7$ there is exactly one neutral point in a certified box, $R_*=5772.2218162099677\ldots$, and S1–S3 hold, with $\Re\sigma_R>0$ and $\Re\Lambda>0$ in both closures:

$$\begin{aligned}\Lambda_{\mathrm{PG}}&=29.6877960131\ldots\\&\quad-143.7623216642\ldots\,i,\\ R_2^{\mathrm{PG}}&=-17\,644\,980.195\ldots,\\ R_2^{\mathrm{FL}}&=-18\,398\,835.459\ldots\end{aligned}$$

The growth rates of the small waves are $59.3755920\ldots\,s^2$ (PG) and $61.9123249\ldots\,s^2$ (FL). Non-resonance is certified for $k=2,\dots,62$ by boundary determinants and for $k\ge63$ by an energy bound.

**Theorem E (computer-assisted; one implementation, rerun with three parameter choices).** On an explicit interval $[a,b]$ of width $3.5\cdot10^{-512}$ the neutral Reynolds number $R_*(\alpha)$ of the identified Tollmien–Schlichting branch is real-analytic and has a unique non-degenerate minimum, a local minimum of the neutral curve, at

$$\begin{aligned}\alpha_c&=1.020547449285333\ldots,\\ R_c&=5772.221816209698\ldots,\end{aligned}$$

enclosed to within $1.8\cdot10^{-512}$ and $4.2\cdot10^{-862}$, with $R_*''=221947.998033406\ldots$ on $[a,b]$. S1–S3, $\Re\sigma_R>0$ and $\Re\Lambda>0$ hold at every neutral point over $[a,b]$, in both closures. At the minimum

$$\begin{aligned}\Lambda_{\mathrm{PG}}&=29.6878206132\ldots\\&\quad-143.7623565620\ldots\,i,\\ R_2^{\mathrm{PG}}&=-17\,644\,998.913\ldots,\\ R_2^{\mathrm{FL}}&=-18\,398\,854.284\ldots\end{aligned}$$

- **Section 10.4 (computer-assisted; one implementation).** The conclusions of Theorem D hold at $\alpha=1$ ($R_*=5814.8287571\ldots$, $R_2^{\mathrm{PG}}=-11\,431\,793.77\ldots$) and at $\alpha=21/20$ ($R_*=5889.9750086\ldots$, $R_2^{\mathrm{PG}}=-35\,348\,957.18\ldots$).
- **Comparison with printed values (Table 5).** Under the conversion to the notation of Hagan and Priede (*Phys. Fluids* 25, 2013) stated in Section 12 of the paper, the certified enclosures reproduce every printed digit of their coefficients $\mu_1$, $\mu_2$ and $\mu_2^q$. Of the values of the Landau constant printed or quoted there, some differ from the converted certified values between the 2nd and the 7th significant digit, and others agree at the printed precision. The conversion is stated, not derived from their definitions, so the comparison is conditional on it.
- **Not claimed.**
  - Nonlinear instability of the waves; the instability proved is spectral.
  - Any stability statement, for the waves or for the laminar flow.
  - The rest of the spectrum, beyond what S1–S3 require.
  - Other periods and three-dimensional disturbances, beyond the remark that the unstable eigenfunction stays an admissible perturbation there.
  - Global continuation of the branch, or bounds on the $O(s^4)$ terms.
  - Anything at wavenumbers other than $\alpha_0$, $1$, $21/20$ and the interval of Theorem E.
  - That $R_c$ is the critical Reynolds number of the flow.
  - Priority.

## Technical account

**The bifurcation theorem.** The travelling-wave problem is written as an analytic equation $F(w,R,c)=0$ for the disturbance $w$, the Reynolds number and the wave speed, on spaces of $x$-periodic functions with no-slip conditions. At a neutral point the linearisation has a two-dimensional kernel, spanned by the critical mode and its translate. A Lyapunov–Schmidt reduction that respects the translation symmetry reduces the problem to one complex equation in the amplitude $s$, which can be taken real. Its cubic coefficient is $\Lambda$: the projection on the adjoint mode of the forcing by the change of the mean flow and the second harmonic, both of order $s^2$. Algebraic simplicity (S1) makes the reduction well defined, non-resonance (S2) makes the second harmonic and the higher harmonics solvable, and transversality (S3) lets the reduced equation be solved for $R$ and $c$ as analytic functions of $s^2$. This gives Theorem A and the formula for $R_2$. Theorem B comes from a second reduction, of the linearisation about each wave: near $0$ it has exactly the eigenvalues $0$ (from translation) and $\mu(s)=2\Re\Lambda\,s^2+O(s^4)$. At fixed flux the mean pressure gradient becomes an unknown, and the mean-flow parts of the two Landau constants differ by an explicit multiple of $R_*\sigma_R+i\omega_*$, while the second-harmonic parts coincide (Theorem C).

**The certificate at $\alpha_0$.** For each fixed $(\alpha,R,\sigma)$ the Orr–Sommerfeld equation is a linear ODE with polynomial coefficients, so its solutions are entire functions of $y$. The primary certificate expands them in power series about the centre line, sums $N=1400$ terms in 3000-bit balls, and bounds the tail by a proved lemma (Lemma T, Lemma 8.1 of the paper). The even and odd boundary determinants are then enclosed. A Krawczyk test proves a unique zero of the even determinant in a small box in $(R,\omega)$: the neutral point. Further enclosures prove:

- the zero is simple and the odd determinant does not vanish there (S1);
- the second harmonic is solvable, and the determinants at $(k\alpha_0,k\sigma_*)$ do not vanish for $k=2,\dots,62$, while for $k\ge63$ an energy bound, $(k\alpha_0)^2>R_*/\sqrt2$, excludes every eigenvalue with non-negative real part (S2);
- $\Re\sigma_R>0$, from the implicit-function formula and from an adjoint formula whose enclosures overlap (S3).

The adjoint eigenfunction is built from series solutions of the adjoint equation; that it spans the adjoint kernel follows from a Lagrange identity once $f''(1)\neq0$ is certified. The change of the mean flow and the second harmonic are solved as forced series, and their pairings with the adjoint give $\Lambda$ in both closures. The second implementation, written separately, uses a different normalisation of the basis, a different tail bound (a majorant lemma), a different existence argument and a different form of the adjoint argument; at $\alpha_0$ every digit it prints for the shared quantities agrees with the primary certificate.

**The local minimum.** The certificate of Theorem E runs the series with the wavenumber $\alpha$ and the Reynolds number $R$ themselves as balls, $\alpha\in[a,b]$ and $R\in J$. An interval Newton test with parameters proves, for every $(\alpha,R)$ in the box, a unique simple zero $\sigma(\alpha,R)$ of the even determinant in a fixed square, with $\Re\partial_R\sigma>0$. At the two ends of $J$ the sign of $\Re\sigma$ is certified, which gives exactly one neutral Reynolds number $R_*(\alpha)$ for each $\alpha$. An adjoint formula for $\sigma_\alpha$ gives $R_*'(a)<0<R_*'(b)$, and second derivatives from truncated Taylor arithmetic give $R_*''>0$ on the whole interval. So $R_*$ has exactly one minimiser on $[a,b]$; the mean value theorem encloses its value $R_c$. Every enclosure of the hypotheses holds over the box, and so at every neutral point over $[a,b]$. Non-resonance is certified for $k=2,\dots,74$ by determinants and for $k\ge75$ by the energy bound. Two further runs with different exponents and truncation give overlapping enclosures, which a short script checks, and a separate floating-point collocation code reproduces $\sigma$, $\sigma_\alpha$, $\sigma_R$ and $R_*''\approx221947.998$ at the certified point (computed, not certified).

**What Theorem E does and does not say.** $R_c$ is the minimum over $[a,b]$ of the neutral Reynolds number of one eigenvalue branch, identified by the square in which its zero is isolated. The critical Reynolds number of the flow is the infimum over all wavenumbers and all eigenvalues. Walters and Bassom and Yang state results that, combined with Theorem E, would identify the two; their proofs were not checked here. Nothing is claimed between the certified wavenumbers away from $[a,b]$.

**Comparison with printed values.** Hagan and Priede (Section IV) print, at the critical point, $\mu_1=0.0097118-0.222596\,i$, $\mu_2=0.0049382-0.0239131\,i$ (PG) and $\mu_2^q=0.0051492-0.0287487\,i$ (FL). With the conversion

$$\begin{aligned}\mu_1&=\sigma+R\,\sigma_R,\\ \mu_2&=\frac{\Lambda_{\mathrm{PG}}}{\alpha^2R},\quad \mu_2^q=\frac{\Lambda_{\mathrm{FL}}}{\alpha^2R},\end{aligned}$$

applied to the enclosures of Theorem E, all three agree in every printed digit. Their printed product $\tilde\mu_2=29.659-143.622\,i$ differs from the converted $\Lambda_{\mathrm{PG}}=29.687821-143.762357\,i$ in the 4th digit, while the product of the factors they print agrees with $\Re\Lambda_{\mathrm{PG}}$ to the digits of $\mu_2$. Fujimura's fixed-flux value of 1997, as quoted there, $30.95616-172.8335\,i$, agrees with the certified value at $\alpha_0$ and differs in the 7th digit of the real part from the value at $\alpha_c$; that digit depends on the wavenumber, and the wavenumber used for the quoted value is not known here. The value of Reynolds and Potter as quoted, in their scaling, differs in the 2nd digit of the real part. The paper (Table 5 and its notes) lists every row.

## Evidence, assurance and limitations

- **Analytic proofs.** Theorems A–C, the formula for $\Lambda$, the closure identity, the tail lemma, the majorant lemma and the interval Newton lemma with parameters are proved in the paper. The black boxes are listed there: the analytic implicit function theorem, analytic dependence of solutions of linear ODEs, standard Sobolev, Fredholm and elliptic results, Brouwer's fixed point theorem, Krawczyk's theorem and Cauchy's inequality.
- **Computer-assisted proofs.**
  - `certificate/landau_cert.py` and `nonres_cert.py` (the primary certificate at $\alpha_0$, with `osseries.py` and `neutral.py`).
  - `second_implementation/ppf_neutral_hardened.py` (the second implementation, at $\alpha_0$, $1$ and $21/20$).
  - `second_implementation/ppf_nose_cert.py` and `ppf_jets.py` (Theorem E), with `compare_nose_runs.py`, which checks that the three runs for Theorem E overlap.
  - `symbolic/landau_formula_check.py` checks the coefficients of the nonlinearity that enter $\Lambda$, and one step of the closure identity, by exact computer algebra (SymPy).
  - Every decision is an explicit test that stops the program with a non-zero exit status; no program uses `assert`, so `python -O` changes nothing.
- **Trusted.** The Arb ball arithmetic through python-flint 0.9.0 and the Python interpreter. The line-by-line reading covered the proofs of Theorems A–C, the derivation of $\Lambda$, Lemma T and the adjoint argument. The library `osseries.py` of the primary certificate was not read line by line; the separately written second implementation gives an end-to-end cross-check at $\alpha_0$, not a line-by-line verification.
- **Implementation status.** Two separately written implementations at $\alpha_0$ (sharing one arithmetic library); one implementation for Theorem E and for $\alpha=1$ and $\alpha=21/20$. The programs for Theorem E had one adversarial reading and no line-by-line review.
- **Floating-point illustrations.** `nonrigorous/` computes travelling waves directly by Newton's method and compares a collocation code; the waves lie on the certified parabola. These are illustrations, not part of any proof.
- **Review.** Internal AI-model passes during the work, including line-by-line readings and adversarial reviews, and a final adversarial review of the whole paper on 25 December 2026 that raised 22 points; all 22 were applied, several in a modified form after they were checked against the programs. The changes made in answer to that review were not reviewed again.
- **Replay.** The frozen package was replayed once from a fresh extraction with `./verify.sh full`: it printed `OVERALL verify: PASS (20 of 20 runs match)`, and apart from the timing lines every output was byte-identical to its reference. The command took 444.6 s of wall time while other jobs were running (CPython 3.13.5 with python-flint 0.9.0, SymPy 1.14.0, mpmath 1.3.0, NumPy 2.4.4 and SciPy 1.17.1, on macOS, Apple M2; `REPLAY_RECEIPT.md`). The producer's own replays took 179 s for `./verify.sh quick` (11 runs) and 432 s for `./verify.sh full` (20 runs). Research CI on GitHub (Ubuntu 24.04, Python 3.13, the versions pinned in `requirements.txt`) passed `./verify.sh quick` (11 of 11 runs) on the released commit; before that push the same steps passed in Linux containers on arm64 and amd64, where every certificate and negative-control output was identical to its reference apart from timing lines. These are replays by the producer, not an independent reproduction. A replay shows that the shipped programs reproduce the shipped outputs; what each check tests is seen by reading the programs and `CLAIM_BINDING.md`.
- **How outputs are compared.** `verify_compare.py` compares each output with the reference in `<folder>/expected/`.
  - Timing lines are ignored; every other line must be present in the same order, with identical labels, verdicts and failure messages.
  - In certificates and negative controls every number (thresholds, parameters, counts, radii, enclosures) must be textually identical.
  - In the floating-point illustrations decimals may differ by one unit in the last printed digit or by a relative $10^{-3}$.
  - Each certificate must exit 0 and print no failure line; each negative control must stop with its expected non-zero status and failure message.
  - Before the runs, a self-test checks these rules on 28 synthetic and altered cases; a threshold or parameter moved by one unit in its last digit, and a flipped verdict, must each be reported as a mismatch.
- **Negative controls.** Six runs must fail, and do: the primary certificate with too small a truncation ($N=600$ and $N=100$), the primary certificate with the centre of the Krawczyk boxes displaced in $R$ by $10^{-30}$, the second implementation with truncation 100, the second implementation with the Reynolds interval of $\alpha_0$ used at $\alpha=10205475/10^7$, and the interval of Theorem E displaced by three half-widths.

## Relationship to earlier work

Reynolds and Potter (1967) computed the Landau constant of plane Poiseuille flow and found the subcritical sign. Joseph and Sattinger (1972) state, for the Navier–Stokes equations in a bounded domain or a period cell and under spectral and transversality hypotheses, the existence of a one-sided family of time-periodic solutions with linearised (Floquet) instability on the subcritical side; they wrote that the sign of the deciding coefficient was unknown theoretically, and reported that the calculations of Reynolds and Potter give the subcritical sign. Chen and Joseph (1973) applied the theory to plane Poiseuille flow, given their numerical results (only their abstract was read here). Later numerical values include those of Sen and Venkateswarlu (1983), Fujimura (1989, 1997), Hagan and Priede (2013) and Bian, Dai and Grenier (2026). Bian, Dai and Grenier report numerical evidence that the bifurcation is subcritical on the upper marginal curve and, on the lower curve, from the critical Reynolds number up to about $R=5830$, with a change of sign above. In asymptotic regimes, Li, Wang and Zhang obtain travelling waves at large Reynolds number and small wavenumber, with a real second-order coefficient whose sign is not stated, and Bian, Grenier and Haragus prove a Hopf bifurcation at the upper marginal curve for small viscosity and state that there is no theoretical result on the sign of the real part of its cubic coefficient.

Computer-assisted work on the linear problem began at single parameter points (Watanabe, Plum and Nakao, 2009; Watanabe, Nagatou, Plum and Nakao, 2011) and a bracket of the neutral curve at one wavenumber (Brown, Langer, Marletta, Tretter and Wagenhofer, 2010). Walters and Bassom and Yang state enclosures of the critical point itself, and Yang evaluates boundary determinants of the linear problem by Taylor series with a proved remainder bound, the nearest use of the power-series method found. Certified bifurcation results with a certified direction have been stated for other flows: a Hopf bifurcation in the wake of a circular cylinder (Chandler, 2026) and an oscillatory bifurcation in an annular throughflow (Yan, 2026). What this release adds is the certified sign of $\Re\Lambda$ and $\Re\sigma_R$, with the hypotheses of the bifurcation theorem, at $\alpha_0$, at $\alpha=1$ and $21/20$, and over an interval containing a local minimum of the neutral curve, in both closures. No priority is claimed.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Fluid dynamicists working on transition in channel flows | A proved sign for the classical weakly nonlinear picture: small Tollmien–Schlichting waves exist below the neutral point and are linearly unstable | Spectral, not nonlinear, instability; local in amplitude; two-dimensional waves of one period |
| Analysts working on bifurcation and stability of shear flows | A complete proof of the bifurcation theorem in the form used, with hypotheses checked rigorously at specific points and over an interval | One implementation for Theorem E; the rest of the spectrum is not certified |
| Workers on validated numerics for ODE eigenvalue problems | Power series with proved tail bounds, Krawczyk and interval Newton tests with parameters, carried to a Landau constant | The arithmetic library and interpreter are trusted |
| Authors of numerical stability codes | Certified enclosures of $\sigma_R$, $\Lambda$ and $R_2$ in both closures, to many digits, as benchmarks | Comparisons with printed values depend on a stated conversion of notation |

## Why the problem matters

Plane Poiseuille flow is the basic model of flow in a channel, and its linear threshold near $R=5772$ is far above the Reynolds numbers at which real channel flows often become turbulent. The weakly nonlinear theory of Landau, Stuart and Watson explains part of that gap: if the branch of travelling waves is subcritical, finite disturbances can survive below the linear threshold. That explanation rests on the sign of one number, which had been computed many times in floating point; the searches for this release found no proof of it. The release proves it at specific wavenumbers and over an interval around a local minimum of the neutral curve, encloses the constants that describe the branch, and states what the computation leaves open: nonlinear dynamics, the rest of the spectrum, and the identification of $R_c$ with the critical Reynolds number of the flow.

## How to inspect or reproduce the recorded checks

Download `poiseuille-subcritical-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25627938](https://doi.org/10.5281/zenodo.25627938)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 poiseuille-subcritical-release.zip
mkdir poiseuille-subcritical
unzip -q poiseuille-subcritical-release.zip -d poiseuille-subcritical
cd poiseuille-subcritical
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0, SymPy 1.14.0, mpmath 1.3.0, NumPy 2.4.4 and SciPy 1.17.1 (tested with CPython 3.13.5 on macOS and CPython 3.13.18 on Linux). `verify.sh` copies each program folder to a new work folder, runs every program single-threaded and one at a time as `python -E -s -O`, and compares every output with its reference under the rules above; it exits 0 only when every run matches. `./verify.sh quick` runs the primary certificate and its non-resonance check at $\alpha_0$, the second implementation at $\alpha_0$, the main run for the local minimum, the symbolic check, two illustrations and four negative controls, and prints `OVERALL verify: PASS (11 of 11 runs match)`. `./verify.sh full` adds a second setting of the primary certificate, the two further runs for the minimum and their comparison, $\alpha=1$ and $21/20$, two more negative controls and the collocation cross-check, and prints `OVERALL verify: PASS (20 of 20 runs match)`. `CLAIM_BINDING.md` maps each claim that a program checks to its run and output lines, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Nonlinear instability of the small waves, from the certified spectral instability; the paper lists the hypotheses of a known theorem that are not verified in this setting.
- A second, separately written certificate for Theorem E.
- The rest of the spectrum at the certified points, and an explicit amplitude range for the expansions.
- A checked proof that no other eigenvalue or wavenumber becomes unstable below $R_c$, which would identify $R_c$ with the critical Reynolds number of the flow.
- The sign along the whole neutral curve, including the change of sign reported numerically on the lower branch.
- A specialist check of the analytic steps, and a formal verification of the argument.

## What is in the evidence package

- `paper/poiseuille-subcritical.pdf` and `paper/*.tex`: the 36-page paper and its source (inline bibliography).
- `certificate/`: the primary certificate at $\alpha_0$ (`landau_cert.py`, `nonres_cert.py`, with `osseries.py` and `neutral.py`) and its reference outputs.
- `second_implementation/`: the second implementation (`ppf_neutral_hardened.py`), the certificate for the local minimum (`ppf_nose_cert.py`, `ppf_jets.py`), the comparison of its runs (`compare_nose_runs.py`) and their reference outputs.
- `symbolic/`: the exact symbolic check (SymPy) and its reference output.
- `nonrigorous/`: the floating-point illustrations, which are not part of any proof, and their reference outputs.
- `verify.sh`, `verify_runs.txt` and `verify_compare.py`: the replay and the comparison, with a self-test of the comparison rules.
- `replay/`: the producer's receipts of a quick and a full replay.
- `README.md`, `CLAIM_BINDING.md`, `AI_INDEX.md`, `ENVIRONMENT.md`, `STATUS.md`, `PROVENANCE.md`, `RESEARCH_GATES.json`: results and notes on the programs; claims mapped to runs and output lines; a guide for automated readers; versions and timings; status; provenance; the machine-readable research record, including the dated searches and the re-screen before release.
- `REPLAY_RECEIPT.md`, `requirements.txt`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `MANIFEST.sha256`, `SHA256SUMS`, `LICENSE`, `licences/`: release records, the pinned dependencies, the research CI, checksums and the licences (everything CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences).
