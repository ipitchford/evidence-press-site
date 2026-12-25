## Summary

**The question.** In a plasma the magnetic field lines can close up into a chain of islands: bundles of closed field lines around a row of centres, the O-points, separated from the open field lines above and below by separatrices that cross at the X-points between neighbouring islands. Neighbouring islands of such a chain tend to attract and merge. This coalescence instability has been studied with energy principles and numerical simulations since the 1970s (Finn and Kaw; Pritchett and Wu; Biskamp and Welter; Bondeson). The Kelvin–Stuart (Fadeev) magnetic islands are an exact family of island chains: static equilibria of planar incompressible ideal magnetohydrodynamics (MHD) with magnetic potential $\phi_\varepsilon=\ln\bigl[(\cosh y+\varepsilon\cos x)/\sqrt{1-\varepsilon^2}\bigr]$, $0\le\varepsilon<1$. At $\varepsilon=0$ the family is the Harris current sheet, a flat layer across which the field reverses, with a null line $y=0$ on which it vanishes. Liao, Lin and Zhu (*Invent. Math.* 245 (2026), cited below as LLZ) developed a Hamiltonian framework for the linear stability of this family. Their Theorem 1.5 states that for $0\le\varepsilon<1$ the islands are (1) linearly unstable under double-periodic perturbations, which have twice the period of the chain, and (2) spectrally stable under co-periodic ones. Their Remark 7.1 records the question that this release answers: whether the islands are linearly unstable under perturbations of period $2m\pi$ for odd $m>1$ (the triple-periodic case in particular) is open, because the test function used for the corresponding instability of the Euler flow does not lie in the range of the transport operator along field lines.

**The answer.** For every $\varepsilon\in(0,1)$ the islands are linearly unstable under modulational perturbations $e^{i\alpha x}p(x,y)$, with $p$ $2\pi$-periodic in $x$, for every $\alpha\notin\mathbb Z$, and hence under $2m\pi$-periodic perturbations for every $m\ge2$, odd or even, with at least $m-1$ independent growing modes. For odd $m$, and $m=3$ in particular, this answers the question of LLZ Remark 7.1. At $\varepsilon=0$ the picture changes. The linearised dynamics leaves the magnetic potential on the null line unchanged, every admissible direction vanishes there, and the energy is positive on such directions: the Harris sheet is spectrally stable under all multi-periodic and modulational perturbations. This agrees with the physical picture: in ideal MHD the flux on the null line is frozen, and the tearing instability of a current sheet needs resistivity.

**The relation to LLZ Theorem 1.5(1).** For $0<\varepsilon<1$ the double-periodic instability is LLZ's theorem, and it is true. Its published proof (LLZ §7.2) verifies two hypotheses of the index theorem through their Corollaries 3.5 and 3.6, takes the test function (3.40) of their Euler analysis, places it in the range of the transport operator by an argument similar to their Lemma 3.10, and obtains the sign of the energy from the identity (3.41). For $0<\varepsilon<1$ the [companion release on Kelvin–Stuart vortex rows](/releases/kelvin-stuart-vortex-rows-instability-complete-proofs/) ([doi:10.5281/zenodo.25600802](https://doi.org/10.5281/zenodo.25600802)) shows, in the Euler setting, that (3.40) is not in $H^1_{\rm loc}$ and that the $\varepsilon$-independent spectra of LLZ Theorem 3.4(2), from which (3.41) and Corollaries 3.5–3.6 are derived, do not hold for $\varepsilon>0$; the counts stated in those corollaries may hold, but they are without proof for $\varepsilon>0$. These are gaps in the published proof. This release gives a complete proof of the double-periodic case for $0<\varepsilon<1$ that replaces each of those steps (the table in Section 9 of the paper). At the endpoint, LLZ Theorem 1.5(1) holds for $0<\varepsilon<1$; its statement also includes $\varepsilon=0$, where the Harris sheet is spectrally stable under double-periodic perturbations. There the test function (3.40) is $\cos(x/2)\operatorname{sech}^{1/2}y$, which does not vanish on the null line and so is not an admissible direction.

**What is new and what is known.** The framework is that of LLZ: the separable Hamiltonian structure of the linearised equations, the reduction through the index theorem of Lin and Zeng to negative directions of an energy form on the range of the transport operator, and the question of Remark 7.1. New here are a negative direction for every Bloch number and every $\varepsilon\in(0,1)$, the proof that it lies in the closure of the range (although not in the range), the answer for odd periods, and a proof of the double-periodic case that uses none of the spectral results of LLZ §2–§3. The companion release uses a twisted translation mode for the Euler problem for the same family; in MHD the admissible directions are constrained by transport along field lines, and showing that the twisted mode is admissible is the main work here. A dated literature search of limited scope on 24 December 2026, with a re-screen of the newest work before release, found no other answer to the question of LLZ Remark 7.1. No priority is claimed.

**Status.** The proofs are analytic. Exact symbolic and ball-arithmetic computations check the elementary identities and inequalities that the proofs use, and floating-point runs illustrate the construction; the computations are not the proof. AI-assisted adversarial review in two rounds on 24 December 2026. Round 1 found five minor points in the mathematics, all fixed. Round 2 found nothing in the mathematics, and six issues in the programs and their documentation, all fixed and covered by negative controls. Internally checked; not peer reviewed; not formally verified.

## Summary for specialists

Setting: the cylinder $\Omega=\mathbb T_{2\pi}\times\mathbb R$ with period cell $S=(-\pi,\pi)\times\mathbb R$, and the magnetic potential

$$\phi_\varepsilon=\ln\frac{C_\varepsilon}{\sqrt{1-\varepsilon^2}},$$

with $C_\varepsilon=\cosh y+\varepsilon\cos x$ and $0\le\varepsilon<1$. The field is $B_\varepsilon=\nabla^\perp\phi_\varepsilon=(\sinh y,\varepsilon\sin x)/C_\varepsilon$, the transport operator is $D_\varepsilon f=B_\varepsilon\cdot\nabla f$, and the energy operator is $\widetilde A_\varepsilon=-\Delta-g'_\varepsilon$ with $g'_\varepsilon=2(1-\varepsilon^2)/C_\varepsilon^2$. For $\varepsilon>0$ the O-points are $(\pi+2\pi k,0)$ and the X-points $(2\pi k,0)$. A function is $\alpha$-Bloch if $f(x+2\pi,y)=e^{2\pi i\alpha}f(x,y)$; perturbations of period $2m\pi$ split into the Bloch sectors $\alpha=j/m$. By the index theorem of Lin and Zeng in the form of LLZ Lemma 3.1, the number of unstable modes equals the number of negative directions of the form

$$\mathcal Q_\varepsilon[f]=\int_S\bigl(|\nabla f|^2-g'_\varepsilon|f|^2\bigr)$$

on the range $\mathcal R(D_\varepsilon)$, or equivalently on its closure in the energy space. Below, *proved here* marks a statement proved in full in the paper.

- **Theorem A (proved here).** Let $0<\varepsilon<1$ and $\alpha\in\mathbb R\setminus\mathbb Z$. The linearisation of planar ideal MHD at $(0,\phi_\varepsilon)$ has a solution $e^{\lambda t}(\phi_*,\omega_*)$ with $\lambda>0$ and $(\phi_*,\omega_*)\ne0$ $\alpha$-Bloch of finite energy.
- **Corollary B (proved here).** Let $0<\varepsilon<1$ and $m\ge2$. The linearisation on $\Omega_m=\mathbb T_{2m\pi}\times\mathbb R$ has at least $m-1$ linearly independent real eigenfunctions of finite energy with positive eigenvalues; each satisfies the constraints of the energy spaces of LLZ. Moreover $n^-\bigl(\widetilde A_{\varepsilon,m}|_{\mathcal R(D_{\varepsilon,m})}\bigr)\ge m-1$ in the notation of LLZ.
  - For odd $m$, in particular $m=3$, this answers the question of LLZ Remark 7.1.
  - For $m=2$ it is LLZ Theorem 1.5(1) for $0<\varepsilon<1$, proved without the test function LLZ (3.40), the identity (3.41), Lemma 3.10 or Corollaries 3.5–3.6.
- **Theorem C (proved here).** Let $\varepsilon=0$. For every $\alpha\in\mathbb R\setminus\mathbb Z$, every element of the closure of the range of the transport operator vanishes on the null line $y=0$, the energy form is positive definite on that closure, and the $\alpha$-Bloch linearisation is spectrally stable, with solutions growing at most like $1+|t|^3$. Moreover $n^-\bigl(\widetilde A_{0,m}|_{\mathcal R(D_{0,m})}\bigr)=0$ for every $m\ge1$, and, with LLZ Theorem 1.5(2) for the co-periodic sector, the Harris sheet is spectrally stable under $2m\pi$-periodic perturbations for every $m\ge1$.
- **Consequence (Corollary B and Theorem C).** The instability in LLZ Theorem 1.5(1) holds exactly for $0<\varepsilon<1$: the endpoint $\varepsilon=0$, which the statement of that theorem includes, is spectrally stable under double-periodic perturbations. At $\varepsilon=0$ the test function LLZ (3.40) is $\cos(x/2)\operatorname{sech}^{1/2}y$; its trace on $y=0$ is $\cos(x/2)\ne0$, so it is not in the closure of $\mathcal R(D_{0,2})$ (Remark 8.4).
- **Not claimed.** The exact number of unstable modes for $m\ge2$ (only the lower bound $m-1$); growth rates; nonlinear instability; any statement for perturbations outside the energy spaces of the paper. Whether the counts that LLZ derive from (3.41) and Corollaries 3.5–3.6 hold for $\varepsilon>0$ is not decided here.

## Technical account

**Reduction.** In a Bloch sector with $\alpha\notin\mathbb Z$ the hypotheses (G1)–(G4) of the index theorem are elementary (Lemma 3.1, for every $\varepsilon\in[0,1)$). The inequality $\int_S|f|^2\le d_\alpha^{-2}\int_S|\partial_xf|^2$ of Lemma 2.1, with $d_\alpha=\operatorname{dist}(\alpha,\mathbb Z)$, the exponential decay of $g'_\varepsilon$ and Rellich's theorem make the term with $g'_\varepsilon$ a compact perturbation of the energy. It then suffices to find one direction in the closure of $\mathcal R(D_\varepsilon)$ on which $\mathcal Q_\varepsilon$ is negative.

**The twisted translation mode.** The function $\tau_\varepsilon=\sin x/C_\varepsilon=-\varepsilon^{-1}\partial_x\phi_\varepsilon$, the sideways translation mode of the islands, satisfies $\widetilde A_\varepsilon\tau_\varepsilon=0$ and vanishes on the lines $x\in\pi\mathbb Z$. Twisting it by the Bloch phase on the two sides of the line $x=0$ through an X-point gives an $\alpha$-Bloch function of finite energy,

$$F_\alpha=e^{i\pi\alpha\operatorname{sgn}x}\,\tau_\varepsilon\quad(|x|<\pi),$$

with $\mathcal Q_\varepsilon[F_\alpha]=0$, whose bilinear form with any other direction is a boundary term on the seam $x=0$ (Lemma 4.1):

$$\begin{aligned}&\mathcal Q_\varepsilon(F_\alpha,G)\\&\quad=-2i\sin(\pi\alpha)\int_{\mathbb R}\frac{\overline{G(0,y)}}{\cosh y+\varepsilon}\,dy.\end{aligned}$$

**In the closure of the range, but not in the range.** Since $D_\varepsilon y=\varepsilon\tau_\varepsilon$, the mode is locally the transport of $e^{i\pi\alpha\operatorname{sgn}x}y/\varepsilon$. On the open field lines the Bloch condition forces the potential $e^{i\pi\alpha\operatorname{sgn}x}(y-\eta)/\varepsilon$, where $\eta$ is the height at $x=0$ of the field line; $\eta$ behaves like the square root of the distance to the separatrix, so the energy of this potential diverges logarithmically and $F_\alpha$ is not in the range (Remark 5.4), in line with LLZ Remark 7.1. Removing $\eta$ near the separatrix, except in a cone around the seam at the X-point, gives potentials $\Psi_\delta$ with $D_\varepsilon\Psi_\delta=F_\alpha+e_\delta$, where $e_\delta$ is supported in a disc of radius $O(\sqrt\delta)$ around the X-point and $\|e_\delta\|_\alpha^2\le C_\varepsilon\delta$ (Proposition 5.1). So $F_\alpha$ lies in the closure of the range, which is what the index theorem requires.

**A bump outside the islands.** On $K=[-\tfrac12,\tfrac12]\times[1,3]$, above the islands and across the seam, take $b=\cos^2(\pi x)\sin^2\bigl(\tfrac\pi2(y-1)\bigr)$, and let $H$ be the $\alpha$-Bloch function equal to $ib$ on the cell. It lies in the range itself, because the field lines through $K$ are open and the transport equation can be solved along them (Lemma 6.1). By the boundary formula, $\mathcal Q_\varepsilon(F_\alpha,H)=-2\sin(\pi\alpha)k_\varepsilon$ with

$$k_\varepsilon\ge k_1=\int_1^3\frac{\sin^2\bigl(\tfrac\pi2(y-1)\bigr)}{\cosh y+1}\,dy,$$

and the best multiple $t$ gives (6.3):

$$\begin{aligned}\mathcal Q_\varepsilon[F_\alpha+tH]&\le-\frac{128}{15\pi^2}\,k_1^2\sin^2(\pi\alpha)\\&<-0.034\,\sin^2(\pi\alpha).\end{aligned}$$

Only $k_1>0$ is needed: the elementary bound $k_1\ge(\cosh3+1)^{-1}>0.09$ gives $0.0070$ in place of $0.034$, and ball arithmetic encloses $k_1\in[0.21477025,0.21477026]$. The direction $W=F_\alpha+tH$ and $iW$ span a plane on which the form is negative, so the index theorem gives a growing mode (Theorem A). For period $2m\pi$, the directions for $\alpha=j/m$, $j=1,\dots,m-1$, lie in different Bloch sectors and give $m-1$ independent real eigenfunctions and a negative index of at least $m-1$ (Corollary B). The bound (6.3) is uniform in $\varepsilon$, but the approximation is not: $C_\varepsilon$ carries a factor $\varepsilon^{-2}$, and the paper makes no claim about the size of the growth rate (Remark 6.2).

**The Harris sheet.** At $\varepsilon=0$ the X-points merge into the null line $y=0$, where the transport operator $D_0=\tanh y\,\partial_x$ degenerates. If $f=D_0\psi$ then $|f|^2/y^2\le|\partial_x\psi|^2$, so $f$ has zero trace on $y=0$, and so has every element of the closure of the range (Lemma 8.1). On functions that vanish at $y=0$ the operator $-\partial_y^2-2\operatorname{sech}^2y$ is nonnegative, with ground state $\tanh y$ on each half-line (Lemma 8.2):

$$\begin{aligned}&\int_{\mathbb R}\bigl(|c'|^2-2\operatorname{sech}^2y\,|c|^2\bigr)\,dy\\&\quad=\int_{\mathbb R}\tanh^2y\,\Bigl|\Bigl(\frac{c}{\tanh y}\Bigr)'\Bigr|^2dy\ \ge0.\end{aligned}$$

A Fourier expansion in $x$ then gives $\mathcal Q_0[f]\ge d_\alpha^2\int_S|f|^2$ on the closure of the range, and the index theorem gives spectral stability (Theorem C). This is the linearised form of flux freezing: $\partial_t\phi=\tanh y\,\partial_x\psi$ vanishes on $y=0$, so the magnetic potential on the null line does not change (Remark 8.5). For $\varepsilon>0$ the field vanishes only at the X- and O-points, and the twisted mode uses exactly the freedom at the X-points.

## Evidence, assurance and limitations

- **Analytic proofs.** Theorem A, Corollary B, Theorem C and the lemmas they rest on are proved in the paper. The proofs use no numerical computation beyond elementary bounds.
- **Computations, which check steps and are not the proof.**
  - `identities/symcheck.py` checks the identities of Sections 2–8 in exact symbolic arithmetic (SymPy): 17 groups of identities and 6 negative controls, 23 of 23 checks passing.
  - `identities/constants.py` decides the numerical inequalities in ball arithmetic (Arb through python-flint 0.9.0, 128 bits), including the enclosure of $k_1$: 18 of 18 decisions pass, and its negative controls ($k_1>0.215$ and $u_K>0.421$) are not certified.
  - `float/float_check.py` and `float/harris_check.py` are floating-point illustrations, not used in any proof. They evaluate the construction at 20 pairs $(\varepsilon,\alpha)$, and at $\varepsilon=0$ they reproduce the energy $-5\pi^2/4$ of LLZ (3.40) on $\Omega_2$, as in LLZ (3.41), and its nonzero trace on the null line.
  - No check relies on assertions: `verify.sh` runs every script as `python -I -O` and refuses any script that contains an `assert` statement.
- **Trusted inputs.** Two research results are used without proof:
  - the index theorem of Lin and Zeng (*Comm. Pure Appl. Math.* 75 (2022), Theorem 2.1, with (G4) in the finite-kernel form of their Remark 2.2), in the form of LLZ Lemma 3.1; the paper verifies its hypotheses in Bloch spaces;
  - LLZ Theorem 1.5(2), for the co-periodic sector at $\varepsilon=0$ only. Remark 8.3 of the paper gives an independent energy argument that excludes growing modes there.

  From LLZ the paper also takes the linearised equations (7.2) and their separable Hamiltonian form (7.3), (7.6), which it restates in Bloch spaces. Everything else is proved in the paper, apart from standard analysis (Rellich compactness, trace theorems, Kato's closed-range results and Parseval's identity). None of the spectral results of LLZ §2–§3 is used.
- **Scope.** Linear (spectral) results for planar incompressible ideal MHD. Resistive effects, and with them the tearing instability, are outside the model.
- **Not claimed.** Exact counts of unstable modes, growth rates and nonlinear instability (listed above); optimal constants. The floating-point illustrations have no rigorous control of rounding or discretisation.
- **Review.** AI-assisted adversarial review in two rounds on 24 December 2026. Round 1 found five minor points in the mathematics, all fixed. Round 2 found nothing in the mathematics, and six issues in the programs and their documentation, all fixed and covered by negative controls. Internally checked; not peer reviewed; not formally verified. The record is in `REPORT.md`, Section 6.
- **Replay.** The release package was replayed once from a fresh extraction with `verify.sh full`: 23 of 23 runs matched their reference outputs, every output was byte-identical to its reference, and the command took 59.2 s of wall time (CPython 3.13.5 on macOS, Apple M2, one thread per run, two runs at a time; `REPLAY_RECEIPT.md`). The reference timings in `ENVIRONMENT.md`, measured under load, are 42 s for `./verify.sh quick` (5 runs) and 72 s for `./verify.sh full` (23 runs). The research CI of the repository runs `./verify.sh quick` on Linux at every push to main and passed on the release commit. These are replays by the producer, not an independent reproduction.
- **How outputs are compared.** `verify_compare.py` compares each output with its reference semantically and never accepts a changed verdict; numbers inside labels, thresholds and parameters are compared exactly.
  - Exit statuses must match (0 for every run in this package).
  - A certificate run must print no line starting with FAIL, and its last verdict line must be `OVERALL ... PASS`.
  - Once every number is masked, an output must have the same lines as its reference, in the same order, so every verdict, label and key is identical; lines starting with TIME are ignored.
  - Ball enclosures must intersect the reference balls, with radii at most ten times the reference radii.
  - Tolerances apply only to measured values: in the floating-point runs, which no proof uses, a decimal printed immediately after `= ` is a computed value and may differ from the reference by one unit in the last printed digit or by a relative $10^{-3}$. The scripts never print a parameter or a threshold after `= `.
  - Every other number, including the decimals in labels, thresholds, parameters and inequalities, must be textually identical: `k_1 > 0.1` in place of `k_1 > 0.2` is a mismatch.
  - A number that does not parse never matches.

  Before the runs, `verify_compare.py --selftest` checks these rules on 19 synthetic cases; a weakened threshold, a changed parameter, a changed verdict, a widened ball and a disjoint ball are among the cases, and none of them may match. `verify.sh` stops if the self-test fails.

## Relationship to earlier work

Fadeev, Kvabtskhava and Komarov (1965) observed that the Kelvin–Stuart cat's-eye profiles give static equilibria of ideal MHD, and at $\varepsilon=0$ the family is the current sheet of Harris (1962). The coalescence of magnetic islands was studied with energy principles and numerical simulations by Finn and Kaw (1977), Pritchett and Wu (1979), Biskamp and Welter (1980) and Bondeson (1983). LLZ gave a rigorous treatment of the whole family, based on the separable Hamiltonian structure of the linearised equations and the index theorem of Lin and Zeng; this release works in their framework and answers the question of their Remark 7.1. The [companion release on Kelvin–Stuart vortex rows](/releases/kelvin-stuart-vortex-rows-instability-complete-proofs/) uses a twisted translation mode for the Euler problem for the same family; in MHD the admissible directions are constrained by transport along field lines, so the mode has to be shown to lie in the closure of the range. The stability at $\varepsilon=0$ is related to the channel theorem of Zhai, Zhang and Zhao (*Arch. Ration. Mech. Anal.* 242 (2021), Theorem 1.1), in which the Fourier coefficients of the magnetic potential on the null line are constant in time. The tearing instability of the sheet pinch, studied by Furth, Killeen and Rosenbluth (1963), changes the topology of the field lines and is excluded in ideal dynamics (see the discussion by Yoshida and Morrison, arXiv:1303.0887). No priority is claimed.

**A companion release (note added 25 December 2026).** The coalescence sector is treated in a companion release: [Kelvin–Stuart magnetic islands through the sphere: energy index, a growing mode, and an exit-or-breakdown alternative in the coalescence sector](/releases/kelvin-stuart-islands-coalescence/) (DOI 10.5281/zenodo.25617094). For perturbations of period $4\pi$ with the two reflection symmetries of the chain, it proves that the linearised equations have exactly one growing mode, and it gives an exit-or-breakdown alternative for the nonlinear problem. Nonlinear instability in the strict sense remains open.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Plasma physicists working on magnetic islands, current sheets and reconnection | Cite the linear instability of the Kelvin–Stuart island chains under perturbations of every period $2m\pi$, $m\ge2$, and every Bloch number, and the spectral stability of the Harris sheet, in ideal MHD | Linear (spectral) results for planar incompressible ideal MHD; growth rates are not estimated; resistive effects such as tearing are outside the model |
| Analysts working on Hamiltonian PDEs and index theorems | A negative direction that lies in the closure of the range of a transport operator but not in the range, shown with explicit approximate potentials | Relies on the index theorem of Lin and Zeng as stated in LLZ Lemma 3.1 |
| Readers and users of LLZ | An answer to Remark 7.1; a complete proof of Theorem 1.5(1) for $0<\varepsilon<1$; the endpoint $\varepsilon=0$, which is spectrally stable | For $0<\varepsilon<1$ the double-periodic instability is LLZ's theorem; whether the counts of their Corollaries 3.5–3.6 hold for $\varepsilon>0$ is not decided |
| Fluid dynamicists comparing MHD with the Euler problem | How the twisted translation mode of the companion release carries over when admissible directions must follow field lines | The two problems have different energy spaces; the companion release treats the Euler problem |

## Why the problem matters

The coalescence of magnetic islands has been studied in plasma physics since the 1970s, and the Kelvin–Stuart (Fadeev) family is an exact model of an island chain, with the Harris sheet as its flat limit. LLZ's framework made the stability of the whole family a question of rigorous analysis, and left open the odd periods, where the natural test direction is not admissible. The answer here covers every period and every modulation for $0<\varepsilon<1$, and it separates the chains from the flat sheet. Once islands are present, the freedom at the X-points allows growth: over a span of $m\ge2$ islands there are at least $m-1$ growing modes. At $\varepsilon=0$ the null line freezes the flux, and the ideal dynamics of the flat sheet is spectrally stable. LLZ Remark 7.1 traced the open question to a test function that is not in the range of the transport operator; the proof here uses a direction that is not in the range either, but lies in its closure, which is what the index theorem requires.

## How to inspect or reproduce the recorded checks

Download `ks-mhd-islands-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25605511](https://doi.org/10.5281/zenodo.25605511)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 ks-mhd-islands-release.zip
mkdir ks-mhd-islands
unzip -q ks-mhd-islands-release.zip -d ks-mhd-islands
cd ks-mhd-islands
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0, SymPy 1.14.0, mpmath 1.3.0, NumPy 2.4.4 and SciPy 1.17.1 (tested with CPython 3.13.5 on macOS and CPython 3.13.18 on Linux). `verify.sh` copies the scripts to a new work folder, runs each single-threaded as `python -I -O`, at most two at a time, and compares every output with the reference in the `expected/` folders under the rules above; it exits 0 only when every run matches. `./verify.sh quick` replays the identities, the constants, the check at $\varepsilon=0$ and the illustration at two pairs $(\varepsilon,\alpha)$; `./verify.sh full` adds the other 18 pairs. Each floating-point run needs about 2.1 GB of memory. `CLAIM_BINDING.md` maps each claim that a program checks to its run and output lines, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- The exact number of unstable modes under $2m\pi$-periodic perturbations; the paper proves at least $m-1$.
- Growth rates: the paper makes no claim about their size, and its approximation constant grows like $\varepsilon^{-2}$ as $\varepsilon\to0$.
- Nonlinear instability of the island chains.
- Proofs, for $\varepsilon>0$, of the counts stated in LLZ Corollaries 3.5–3.6, which this paper does not need.
- A specialist check of the analytic steps, and a formal verification of the argument.

## What is in the evidence package

- `paper/ks-mhd-islands.pdf` and `paper/ks-mhd-islands.tex`: the 13-page paper and its source (bibliography embedded).
- `identities/`: `symcheck.py` (SymPy: the identities of Sections 2–8) and `constants.py` (Arb: the numerical constants), each with negative controls.
- `float/`: floating-point illustrations, not part of any proof: `float_check.py` (Sections 4–6) and `harris_check.py` (Section 8).
- `verify.sh`, `verify_runs.txt`, `verify_compare.py` and the reference outputs in each `expected/` folder: the replay and the comparison.
- `REPORT.md`, `CLAIM_BINDING.md`, `PRIOR_ART_SEARCH.md`, `PRIOR_ART_QUERY_LOG.tsv`, `RESEARCH_GATES.json`, `AI_INDEX.md`, `ENVIRONMENT.md`: the claims, checked values, run times, review history and limitations; claims mapped to runs and output lines; the dated literature search and its query log; the machine-readable research record, including the re-screen before release; a guide for automated readers; and the tested environment.
- `README.md`, `REPLAY_RECEIPT.md`, `requirements.txt`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE-TEXT`, `LICENSE-CODE`, `licences/`: release records, the pinned dependencies, the research CI and the licences (text, data and reference outputs CC0-1.0; code MIT; the fonts embedded in the PDF keep their own licences).
