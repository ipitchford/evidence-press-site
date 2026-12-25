## Summary

**What this is.** A 2018 theorem of Xie on Saffman–Taylor fingers with kinetic undercooling is conditional on a simple zero of a Stokes multiplier, a number defined by an inner equation and not computed there. This release certifies such zeros, with every rounding accounted for, both for the inner equation that the chain (4.4) + (4.6) of that paper yields and for the inner equation that the paper prints.

**The question.** When a less viscous fluid, such as air, pushes a more viscous one, such as oil, along the narrow gap between two parallel plates (a Hele-Shaw cell), it advances as a long finger. Saffman and Taylor (1958) found exact steady fingers of every relative width $\lambda$ between $0$ and $1$, while many high-speed experiments give widths near one half. The idealised model does not select a width; a small extra physical effect has to. For small surface tension, exponential asymptotics from 1986 onwards indicates that only a discrete set of widths survives, each tending to $\tfrac12$ as the surface tension tends to zero, and Xie and Tanveer (2003) gave a rigorous version of that selection argument.

Kinetic undercooling is another such effect: the pressure on the interface is made proportional to its normal velocity, with a small coefficient $c$. In models of streamer discharges it stands for the thickness of an ionisation front. Chapman and King (*J. Eng. Math.* 46 (2003)) reduced its selection condition to an inner problem, their equation (133). They argued that it has no solution for their parameter $a<0$ (widths below one half) and stated that locating the values $a>0$ at which the selection condition holds is beyond the scope of their paper. Xie (*Euro. J. Appl. Math.* 30 (2019), published online 2018) then proved a conditional theorem: for small undercooling, a steadily moving symmetric analytic finger exists near each simple zero of the Stokes multiplier of the inner problem. Xie states that the zeros are not computed there, and announced a rigorous computation of them as future work.

**Which inner equation.** As printed, Xie's Theorems 1.11 and 1.12 refer to equation (1.25), called form P here. The chain consisting of (4.4) at $\varepsilon=0$ and the change of variables (4.6), in Section 4 of the same paper, yields under direct substitution a different equation, called form D. Form D coincides with Chapman and King's (133) under $a=2\alpha$. The two forms differ in the sign of one term and in the nonlinear series. The release keeps the two readings apart throughout.

**The results, in the two readings.** Here $\alpha$ is the inner parameter that measures the departure of the width from one half, $S(\alpha)$ is the Stokes multiplier, and (4.32) is the non-vanishing condition through which the printed proof of Xie's Theorem 4.29 uses a simple zero.

- **Literal reading.** Inner equation: form P, printed in (1.25), (4.7) and (4.12). Zeros of $S$ (proved): exactly one in $[0.257857,\,0.2578576]$ and exactly one in $[1.5524535,\,1.5524536]$, both simple. Condition (4.32) (proved): at both zeros, for every $\rho_0\ge24$. Finger branch: follows only if the rest of Xie's argument is used as stated; not checked here.
- **Derived reading.** Inner equation: form D, yielded by (4.4) + (4.6); Chapman–King (133). Zeros of $S$ (proved): exactly one in $[1.429219,\,1.4292195]$, simple, $S'<0$. Condition (4.32) (proved): at the zero, for every $\rho_0\ge24$. Finger branch: follows only under the derived-form hypothesis of Corollary C; not proved here.

Under the hypothesis of Corollary C, the branch through the certified form-D zero has width

$$\lambda=\tfrac12+1.21663\ldots\,c^{2/3}+O(c),$$

where the coefficient $\tfrac14(2\pi)^{2/3}\alpha_0$ lies in $[1.21663050,\,1.21663094]$. This width law is conditional on that hypothesis.

**What is unconditional.** The three zeros, their simplicity and the signs of $S'$ are proved, with computer assistance; so is the dictionary between the equations, by exact symbolic identities.

**What is not claimed.** That the certified form-D zero is the smallest zero of form D: the sampled curve suggests it, but that is floating-point evidence only. Any further zero of either form. Any other step of Xie's argument. Priority of any kind.

**How it was checked.** Hand proofs give an explicit existence lemma for the decaying inner solution on a sector, with constants that a computer can check, and a criterion that turns three point values into exactly one simple zero. The numerical inequalities are checked in ball arithmetic, an interval arithmetic in which every number carries a rigorous radius. The integration stage was written twice, separately. The dictionary between the equations is checked by exact computer algebra. Every output line is compared exactly with reference outputs when the bundle is replayed.

**Status.** Not peer reviewed. Prepared with AI assistance; the hand proofs and the programs are not formally verified.

## Summary for specialists

All equation, theorem and lemma numbers of Xie's paper refer to arXiv:1610.00076v2 (3 January 2018); the journal version was not compared. In Xie's notation $\varepsilon^2=c\pi/(2\lambda(1-\lambda))$ and $\alpha=\frac{2\lambda-1}{1-\lambda}\,\varepsilon^{-4/3}$ ((1.15), (1.23)). The two inner equations are

$$\begin{aligned}\psi'+\psi={}&-\frac{1}{3\eta}+\frac{\psi}{3\eta}\quad\text{(D)}\\&+\frac{\alpha}{6^{2/3}\eta^{2/3}}\\&-\frac12\sum_{n\ge2}(n+1)\psi^n,\end{aligned}$$

$$\begin{aligned}\psi'+\psi={}&-\frac{1}{3\eta}-\frac{\psi}{3\eta}\quad\text{(P)}\\&+\frac{\alpha}{6^{2/3}\eta^{2/3}}\\&+\frac12\sum_{n\ge2}(-1)^n(n+1)\psi^n.\end{aligned}$$

$\psi_0(\eta;\alpha)$ is the solution that tends to zero along $\arg\eta=\frac{5\pi}{8}$, and $g(\alpha)=\operatorname{Im}\psi_0(24;\alpha)$ for real $\alpha$.

- **Main Theorem (form D; proved, computer-assisted).** $S$ has exactly one zero $\alpha_0$ in $I_D=[1.429219,\,1.4292195]$. The zero is simple and $S'(\alpha_0)<0$. Moreover $\operatorname{Im}\psi_0(\rho_0;\alpha_0)=0$ and $\partial_\alpha\operatorname{Im}\psi_0(\rho_0;\alpha_0)\ne0$ for every real $\rho_0\ge24$.
- **Theorem B (form P; proved, computer-assisted).** $S$ has exactly one zero in $I_{P1}=[0.257857,\,0.2578576]$, simple with $S'>0$, and exactly one in $I_{P2}=[1.5524535,\,1.5524536]$, simple with $S'<0$. At both, $\operatorname{Im}\psi_0(\rho_0)=0$ and condition (4.32) of Xie's Theorem 4.29 hold for every $\rho_0\ge24$.
- **The multiplier (proved).** For each form, $S(\alpha)=\lim_{\eta\to\infty}\operatorname{Im}\psi_0(\eta;\alpha)/\Phi(\eta;\alpha)$ exists and equals $K(\alpha)\,g(\alpha)$ with $K>0$, where $\Phi=e^{-\eta}\eta^{\kappa}\exp(9s_2\alpha6^{-2/3}\eta^{1/3})$, $\kappa=\pm\frac43$ and $s_2=\mp1$ for D and P. So $S(\alpha)=0$ exactly when $g(\alpha)=0$. $S$ is not identified with the printed $\tilde S$ of (1.27) away from its zeros.
- **Dictionary (exact symbolic identities, and a hand check).** The $\varepsilon=0$ part of (4.4) under (4.6), $\eta=\tfrac23y^3$, $\psi=1-yG$, is form D; (1.25), (4.7) at $\varepsilon=0$ and (4.12) print form P. Substituting (4.6) into (4.3) gives the coefficient $2^{1/3}/3^{2/3}$ of $\alpha\eta^{-2/3}$ where the bracket in (4.10) prints $2^{4/3}/3^{2/3}$. Chapman and King's (133) is form D under $\phi_0=1-\psi$, $\zeta=(3\eta/4)^{2/3}$ and $a=2\alpha$, and their outer coefficients (136) match the form-D series.
- **Literal reading (conditional).** On Xie's Theorem 1.12 as printed, the form-P zeros supply condition (4.32) directly; a finger branch from each follows only if Xie's remaining theorems and the printed implicit-function argument are used as stated. They were not checked here.
- **Corollary C (derived reading; conditional).** Assume that Xie's Section 4 selection argument remains valid when $\psi$ is defined from $G$ by (4.6), (4.7) and (4.12) are replaced by form D, the (4.10) coefficient is $2^{1/3}/3^{2/3}$, and the corresponding versions of Theorems 4.1, 4.25, 4.29 and 2.39 have the properties used in the printed proof of Theorem 1.12. Then for all small $\varepsilon$ there is an analytic $b(\varepsilon^{2/3})\to\alpha_0$ and an analytic symmetric finger with $\frac{2\lambda-1}{1-\lambda}=\varepsilon^{4/3}b(\varepsilon^{2/3})$. That transfer is not proved here.
- **Remark (conditional on Corollary C).** On that branch $\lambda=\tfrac12+\tfrac14(2\pi)^{2/3}\alpha_0\,c^{2/3}+O(c)$, with $\tfrac14(2\pi)^{2/3}\alpha_0\in[1.21663050,\,1.21663094]$.

**Not claimed.** That $I_D$ holds the smallest zero of form D; any zero outside the three certified intervals; that the form-D finger branch or the width law hold without the hypothesis of Corollary C; any other step of Xie's paper; priority.

## Technical account

### Which equation the chain yields

Xie writes the finger equation near the turning point as an integral equation (4.1), introduces $G$ in (4.3), and obtains (4.4), whose $\varepsilon=0$ part is

$$\frac{dG}{dy}-\frac{1}{yG^2}=-y-\frac{\alpha}{2^{1/3}y}.$$

The change of variables (4.6) is $\eta=\tfrac23y^3$, $\psi=1-yG$. The script `settle_form.py` substitutes it in SymPy, with the nonlinear series written in closed form ($(1-\psi)^{-2}$ for form D, $(1+\psi)^{-2}$ for form P), and proves that the derived right-hand side minus that of form D is identically zero, while the difference from form P is a non-zero rational function. A hand reduction of (4.1) near the turning point also gives the $\varepsilon=0$ equation (1.20), so (4.4) is consistent with (4.1) at leading order; this is a consistency check, not a second derivation. The same script gives the exact coefficient in (4.10) and the identity between form D and Chapman and King's (133). Which form is meant matters because the zeros differ: form D has its certified zero near $1.4292$, form P near $0.2579$ and $1.5525$.

### An explicit existence lemma on a sector

Both forms are instances of one equation with sign parameters. Its formal solution in $x=\eta^{-1/3}$ has coefficients $c_k$ that are polynomials in $\alpha$, with an explicit recurrence; the truncation $\psi_N$ uses $N=60$ terms. Writing $\psi_0=\psi_N+e$ turns the equation into a fixed-point problem for $e$ on a sector-like domain $\Omega(\rho_1)$, with an integral operator along rays in the direction $e^{3\pi i/4}$. Theorem 1 of the paper states four inequalities (C1)–(C4) between computable numbers; when they hold on a disc of parameters, the decaying solution exists, is analytic in $(\eta,\alpha)$, and satisfies $|e|\le M_e\,m(\eta)^{-(N+1)/3}$. A uniqueness theorem identifies it with any solution that tends to zero along $\arg\eta=\frac{5\pi}{8}$, and a corollary gives a start bound at $\eta_s=24e^{3\pi i/4}$ for $\psi_0$ and, by Cauchy's estimate in $\alpha$, for $\partial_\alpha\psi_0$. For form D on $I_D$ the start radius is $2.50540\times10^{-6}$.

### From the sector to the real axis

A validated integration carries $\psi_0$ and $\partial_\alpha\psi_0$ from $\eta_s$ along a polygon inscribed in the arc $|\eta|=24$ to the real point $\eta=24$; a corollary proves that the whole path lies inside the domain of the lemma. On the real axis, for real $\alpha$, the conjugate function also solves the equation, so $\operatorname{Im}\psi_0$ satisfies a real linear equation. Hence $\operatorname{Im}\psi_0(\eta)=g(\alpha)\exp\int_{24}^{\eta}A$, and the multiplier is $S=K\,g$ with an explicit positive factor $K$. A zero of $g$ with $g'\ne0$ is therefore a simple zero of $S$, and condition (4.32) holds there at every $\rho_0\ge24$.

### The criterion and the certificate

For an interval $I=[\alpha_-,\alpha_+]$ the certificate needs only three point integrations. If $g(\alpha_-)$ and $g(\alpha_+)$ have opposite signs, and an interval $J$ built from $g'$ at the end points and the centre, with Cauchy bounds $B_3$, $B_4$ on higher derivatives, excludes $0$, then $S$ has exactly one zero in $I$, simple, with the sign of $J$. An integration over a whole disc of $\alpha$ is not used, because at $\eta=24$ the imaginary part is exponentially small and a disc enclosure would swamp it.

- D: $[1.429219,\,1.4292195]$: $g(\alpha_-)$ is $+6.916\times10^{-20}$, $g(\alpha_+)$ is $-6.419\times10^{-20}$, and $g'$ on $I$ lies in $[-2.784,\,-2.550]\times10^{-13}$.
- P: $[0.257857,\,0.2578576]$: $g(\alpha_-)$ is $-6.968\times10^{-19}$, $g(\alpha_+)$ is $+6.380\times10^{-19}$, and $g'$ on $I$ lies in $[2.2246,\,2.2248]\times10^{-12}$.
- P: $[1.5524535,\,1.5524536]$: $g(\alpha_-)$ is $+4.349\times10^{-17}$, $g(\alpha_+)$ is $-1.595\times10^{-16}$, and $g'$ on $I$ lies in $[-2.02961,\,-2.02959]\times10^{-9}$.

The values are rounded from the enclosures printed by the bundle; the table in the paper and the output files carry the exact lines.

### Two integration stages

The integration stage was written twice. `cert_u.py` integrates $\psi$ along 60 chords with 16 Taylor steps per chord of order 54 and a Gronwall-type propagation bound. The separately written integration stage `cert2.py` integrates a different dependent variable along 720 chords, with Taylor order 48, a complex Picard enclosure, a remainder from Cauchy's estimate and Schwarz-lemma propagation of the radii. `compare_impl.py` runs both at the end points and centres of all three intervals: all 18 pairs of enclosures, of $g$ and of $g'$, intersect, and all signs agree. At the lower end of $I_D$, for example, $g\in[6.91596767734,\,6.91600303638]\times10^{-20}$ from `cert2.py` lies inside $[6.91596389525,\,6.91600681847]\times10^{-20}$ from `cert_u.py`. The two stages share the lemma-derived start radius, the truncation order $N=60$, python-flint and the mathematical specification, so the comparison checks the integration code, not the whole proof.

### Figure 1: the sampled curves (floating-point evidence)

Figure 1 of the paper plots $g(\alpha)/\Phi(24;\alpha)$ for both forms on $0\le\alpha\le2.3$, at 47 floating-point samples each. Because $S=Kg$ with $K>0$, the plotted quantity has the sign and the zeros of $S$, though not its size. For form D the samples are positive up to about $1.40$, change sign once near $1.4292$, and change sign again near $2.1485$; for form P they change sign near $0.2579$ and $1.5525$. The samples are not validated enclosures, and neither the curves nor the apparent presence or absence of other zeros is used in any proof.

### Where the method stops

An exploratory scan on $[-6,14]$, outside the bundle, finds for form D an increasing sequence of positive sign changes ($1.429219$, $2.148518$, $2.756632$, …) and none below $1.4$. For form P it finds sign changes near $-1.362$, $-0.635$, $0.2579$ and $1.5525$. With the present parameters the lemma's inequality (C4) fails at the second form-D zero, so no further zero is certified. Proving that no zero lies on $[0,\alpha_-]$ would need rigorous bounds on $\alpha$-derivatives of $\operatorname{Im}\psi_0$ itself: with the available bounds a cover would take of the order of $9\times10^4$ validated point integrations, about 100 CPU-hours by a heuristic estimate that is not part of the proof. It was not attempted.

## Evidence, assurance and limitations

- **Hand proofs.** The existence lemma, uniqueness, start bound, integration theorem, real-axis transport, multiplier theorem and criterion (Sections 3–9 of the paper) are proved by hand; their numerical inequalities are checked by the bundled scripts.
- **Computer-assisted proofs.** The Main Theorem and Theorem B rest on enclosures printed by the scripts in python-flint (Arb) ball arithmetic. Every printed inequality is one that ball arithmetic proves. This validates the inclusions produced by the programs, subject to the trust base; it is not a formal verification of the source code or of the hand proofs.
- **Exact algebra.** The dictionary is a set of exact SymPy identities (`settle_form.py`, which exits 0 only if all three parts hold).
- **Separately written integration stage.** Shares the start radius, $N=60$, python-flint and the specification with the main stage (above).
- **Trust base.** python-flint 0.9.0 with FLINT/Arb, SymPy 1.14.0, mpmath 1.3.0, CPython 3.13.5 and the scripts; matplotlib 3.10.8 and NumPy 2.4.4 for the figure only.
- **Negative controls.** These are sanity checks of refusal and failure paths, not additional evidence for the mathematics. Each ends with the intended non-zero exit status: form D on $[1.4293,1.4294]$ and on $[1.4293,1.4293005]$ (one sign, not certified); a start radius $10^{-7}$ below the lemma's bound (refused); form P on $I_D$ (one sign); the $\alpha$-interval mode (refused); the lemma with $\rho_1=5$ and with $\rho_1=17$ (an inequality or the path condition fails). The comparator must reject nine doctored copies of the reference outputs (a changed threshold digit, interval end point, inequality sign, run parameter, enclosure digit, start radius, label or verdict, or a dropped line) and accept an unchanged copy and a timing-only change.
- **Limitations.** The form-D finger branch and the width law rest on the hypothesis of Corollary C. On the literal reading the remaining steps of Xie's argument are used as stated and were not checked. Only one zero of form D is certified, and that it is the smallest is not proved. The comparison with Xie's paper refers to arXiv:1610.00076v2.
- **Review record.** Internal AI-model passes during the work, including line-by-line readings and an adversarial review of the lemma and certificate that raised five points, all applied, after which every run was repeated; and a final adversarial review of the whole paper on 25 December 2026 that raised 33 points. All 33 were applied, several in a modified form after they were checked against the mathematics and the programs. The changes made in answer to that review were not reviewed again.
- **Status.** Not peer reviewed. Prepared with AI assistance; the hand proofs and the programs are not formally verified. No external specialist has checked the work.
- **Replay.** Before release the frozen package was replayed once with `./run.sh full`, from a fresh extraction, on one thread of an Apple M2 (CPython 3.13.5, python-flint 0.9.0, SymPy 1.14.0, mpmath 1.3.0): every step ended with its expected exit status, the comparator's controls passed, and all 14 output files matched the references (150.5 s). This is a replay by the producer, not a reproduction by another party. Before the push, the quick mode also passed in Linux containers on arm64 and x86-64, and the research CI of the repository passed on GitHub's Linux runner; `REPLAY_RECEIPT.md` records the runs.
- **How outputs are compared.** `verify_compare.py` compares every output line exactly with its reference in `expected/`; the outputs contain no timing fields. No script contains an `assert` statement, so every script behaves the same under `python -O`. A replay shows that the shipped scripts reproduce the shipped outputs, not what each check tests.

## Relationship to earlier work

The selection problem for Saffman–Taylor fingers goes back to Saffman and Taylor (1958) and to the numerical work of McLean and Saffman (1981). For surface tension, the selection by exponential asymptotics is due to Combescot, Dombre, Hakim, Pomeau and Pumir, to Hong and Langer and to Shraiman (all 1986), with the Stokes-line account of Chapman (1999); Xie and Tanveer (2003) gave a rigorous version. A companion release, [Saffman–Taylor finger selection: one simple zero of the Stokes multiplier](/releases/saffman-taylor-selection-simple-zero/), proves that the Stokes multiplier of Combescot's inner equation, on whose zeros their theorem depends, has exactly one zero for $0\le C\le1$, and that it is simple.

For kinetic undercooling, the inner problem and the asymptotic selection condition are due to Chapman and King (2003), and the conditional existence theorem, the inner equations, the Stokes constant and condition (4.32) to Xie (2018). Dallaston and McCue (2011, 2014) computed finger solutions numerically at finite undercooling, including corner-free fingers for a continuum of widths without surface tension, and Gardiner, McCue, Dallaston and Moroney (2015) computed the lowest branches by adding surface tension and extrapolating it to zero. This release computes nothing about the full free-boundary problem; it certifies zeros of the inner multiplier.

Xie's remark after Theorem 1.11 attributes an indication of a discrete set of zeros to a numerical computation in Chapman and King's paper. The author version of that paper read here (Oxford Research Archive) states instead that a numerical solution of (133) is beyond its scope, and gives no numerical parameter values; no claim is made about other versions. Xie's summary of earlier work, that asymptotic work suggested solutions for infinitely many isolated widths larger than one half, and Chapman and King's conclusion for $a<0$, are consistent with the sampled zero pattern of form D, not with that of form P, which has sign changes at negative $\alpha$; these are qualitative observations about samples only.

The arithmetic is Johansson's Arb, through python-flint. Rigorous computer-assisted computations of Stokes constants of other inner equations have been carried out by Baldomá, Capiński, Guàrdia and Seara (*J. Nonlinear Sci.* 2023, for a Hopf–zero singularity) and by Baldomá, Capiński, Giralt and Guàrdia (*Discrete Contin. Dyn. Syst.* 2025, orbits to $L_3$), and rigorous bounds on Stokes constants by Costin, Costin and Kohut (*Proc. R. Soc. A* 2004). The paper does not cite these works, and the release claims no novelty of method.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on Hele-Shaw flow and finger selection | Certified locations of the selection zeros of the kinetic-undercooling inner problem, for the derived and the printed equations, and a conditional width law $\lambda=\tfrac12+1.21663\ldots\,c^{2/3}+O(c)$ | The finger branch and the width law hold only under the stated hypotheses; which zero is the smallest is not proved |
| Readers and users of Xie's 2018 theorem | Condition (4.32) proved at explicit zeros of each form, and an exact dictionary between the printed and the derived inner equations | Equation numbers refer to arXiv:1610.00076v2; the remaining steps of Xie's argument were not checked |
| Specialists in exponential asymptotics and Stokes phenomena | A worked route from an explicit sector lemma to a certified simple zero of a Stokes multiplier in a parameter | The method is not new in kind; the lemma's constants stop closing at the second form-D zero |
| Authors of computer-assisted proofs | A small, replayable certificate with a separately written integration stage, exact line comparison and refusal controls | The two stages share the start radius, $N=60$, python-flint and the specification; nothing is formally verified |
| Modellers of streamer discharges and ionisation fronts | An exact statement of which inner equation the asymptotic chain produces | The inner problem is a model reduction; nothing is claimed about the full discharge problem |

## Why the problem matters

Width selection in viscous fingering is a classic case in which a vanishingly small physical effect decides which of a continuum of exact solutions is seen, and exponential asymptotics was developed partly to explain it. For kinetic undercooling, the asymptotic theory reduced the question to an inner problem, and the rigorous theory reduced it further to the zeros of one function of one parameter, but neither computed those zeros. Without them the rigorous theorem has no instance. The certified zeros give the condition at explicit parameter values for both readings of the 2018 paper, and the exact dictionary shows which inner equation its Section 4 chain produces. Under the stated hypothesis this gives the leading-order shift of the width of the selected finger, with a guaranteed enclosure of its coefficient.

## How to inspect or reproduce the recorded checks

Download `kinetic-undercooling-finger-selection-v0.1.0-candidate.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25628935](https://doi.org/10.5281/zenodo.25628935)) or from the [GitHub release](https://github.com/ipitchford/kinetic-undercooling-finger-selection/releases/tag/v0.1.0-candidate), and extract into a fresh directory:

```sh
shasum -a 256 kinetic-undercooling-finger-selection-v0.1.0-candidate.zip
mkdir kinetic-undercooling
unzip -q kinetic-undercooling-finger-selection-v0.1.0-candidate.zip -d kinetic-undercooling
cd kinetic-undercooling
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PY=python3.13 ./run.sh quick
PY=python3.13 ./run.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0, SymPy 1.14.0 and mpmath 1.3.0. `./run.sh quick` replays the form derivation, the lemma for all three intervals, the certificate of the Main Theorem and its controls (10 files compared; 36 s on one thread of the reference machine). `./run.sh full` adds Theorem B and the comparison of the two integration stages (14 files compared; 144 s at the freeze, 150.5 s in the release replay). Each mode writes to `replay/MODE/` or to `$OUT`, which must not exist yet, and ends with `ALL STEPS AS EXPECTED` and exit status 0 only when every step ends with its expected exit status, the comparator's controls pass and every output line matches its reference. `./run.sh figure` regenerates the figure data (about 6 CPU-minutes, matplotlib 3.10.8; floating-point evidence only). The main theorem alone is `python3.13 -B -O code/cert_u.py main D 1.429219 1.4292195` (about 15 CPU-seconds; it ends with `CERTIFIED: ...`). `CLAIM_BINDING.md` maps each claim to its theorem, script, output file and check label. The research CI of the GitHub repository verifies the checksums and runs `./run.sh quick` on a clean export, on Linux with CPython 3.13.5.

## The most valuable next projects

- Certify the second and later sampled zeros of form D ($2.1485$, $2.7566$, …) with a re-tuned lemma (larger $\rho_1$ and start radius), since (C4) fails there with the present parameters.
- Prove that $I_D$ holds the smallest zero of form D, which needs rigorous bounds on $\alpha$-derivatives of $\operatorname{Im}\psi_0$ itself, for instance from higher-order variational equations, or an end point closer to the origin.
- Re-derive Xie's Section 4 for form D, which would make Corollary C and the width law unconditional.
- Check the remaining steps of Xie's argument on the literal reading, which would turn the two form-P zeros into finger branches without assumption.
- Compare the journal version of Xie's paper with arXiv:1610.00076v2, and obtain a specialist check of the hand proofs.
- Extend the certified width law to the next order, or compare it with the numerical branches of Gardiner, McCue, Dallaston and Moroney.

## What is in the evidence package

- `paper/kinetic-undercooling-finger-selection.pdf`, `paper/main.tex` and `paper/figure_S.pdf`: the 14-page paper, its source and its figure.
- `code/`: `settle_form.py` (the exact dictionary), `lemma_constants.py` (the lemma's constants, the start bound, the path condition and the real-axis constants), `cert_u.py` (the certificate), `cert2.py` (the separately written integration stage), `compare_impl.py` (the 18 enclosure pairs), `lemma_negative.py` and `interval_probe.py` (control drivers), and `figure_data.py` and `make_figure.py` (the figure, floating-point evidence).
- `expected/`: the reference outputs of every step and control.
- `run.sh` and `verify_compare.py`: the replay (`quick`, `full`, `figure`) and the exact comparator with its own controls.
- `README.md`, `CLAIM_BINDING.md`, `STATUS.md`, `PROVENANCE.md`, `ENVIRONMENT.md`, `AI_INDEX.md`: the claims, the map from claims to scripts and output lines, the status, the provenance, the tested environment, and a guide for automated readers.
- `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `requirements.txt`, `.github/workflows/verify.yml`, `CITATION.cff`, `.zenodo.json`, `SHA256SUMS`, `LICENSE`, `licences/`: the prior-work and limitation records, the release replay, the pinned packages, the research CI, citation metadata, checksums and licences. Everything except the licence texts, programs included, is dedicated to the public domain under CC0-1.0; the fonts embedded in the PDF keep their own licences, and cited works keep their own rights.
