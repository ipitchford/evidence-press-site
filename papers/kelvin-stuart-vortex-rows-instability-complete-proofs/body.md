## Summary

**The question.** The Kelvin–Stuart cat's-eye flows are steady solutions of the two-dimensional Euler equations that model a row of co-rotating vortices, as in a mixing layer. Their streamlines form cat's eyes: closed loops around a row of vortex cores, separated by saddle points. One parameter, $\varepsilon\in[0,1)$, runs from the hyperbolic-tangent shear layer at $\varepsilon=0$ to a row of point vortices as $\varepsilon\to1$. In 1967 Stuart asked whether the wavelength-doubling, or vortex-pairing, instability is typical of the whole family. It was known at the two ends: the point-vortex row is unstable to perturbations of every period larger than the spacing, and the shear layer to all multi-periodic perturbations; numerical studies found pairing for small and moderate $\varepsilon$. Liao, Lin and Zhu (*Invent. Math.* 245 (2026), cited below as LLZ) state that every member of the family is linearly unstable, both to perturbations of period $2m\pi$ for every integer $m\ge2$ (the case $m=2$ is Stuart's question) and to modulational perturbations for every Bloch parameter $\alpha\notin\mathbb Z$. Their proofs reduce both statements, through the Hamiltonian index theorem of Lin and Zeng, to finding one negative direction of an explicit quadratic form.

**The answer.** The paper gives such a direction in closed form, for every $\alpha\in(0,1)$ and every $\varepsilon\in[0,1)$. It is the sideways translation mode of the vortex cores, twisted by the Bloch phase along the line through the saddle points, plus a harmonic term that relaxes the kink the twist leaves on that line. The form is at most $-4\pi\alpha(1-\alpha)$ on it, uniformly in $\varepsilon$, and the proof uses no computation. Together with a direct verification of the hypotheses of the index theorem, this gives complete proofs of both instability theorems of LLZ for every $\varepsilon\in[0,1)$. In particular every Kelvin–Stuart flow is unstable to wavelength doubling.

**Gaps in the published proofs.** For $0<\varepsilon<1$ the published proofs have gaps at three places, which the paper documents with proofs and, for gap A, a computer-assisted certificate. (A) The numerical inequality on which the modulational proof rests is false. (B) The test functions used for $\varepsilon>0$ are not in the energy space. (C) The $\varepsilon$-independent spectra used to verify the hypotheses of the index theorem are false for every $\varepsilon\in(0,1)$. All three come from one source: for $\varepsilon>0$ a change of variables used by LLZ has its poles inside the flow domain, and the steps that use it for the multi-periodic and modulational problems are invalid as written. The gaps do not show that any theorem of LLZ is false: Theorem 1.3 below shows that their Theorems 1.1 and 1.2 are true. At $\varepsilon=0$ the published arguments stand.

**What is new and what is known.** The framework is that of LLZ: the separable Hamiltonian structure, the index theorem, the reduction to a negative direction of a form with a streamline projection, and the idea of their Remark 4.10, which treats $\alpha=\frac12$ through a reflection symmetry. New here are the explicit negative directions for $\varepsilon>0$, a verification of the hypotheses of the index theorem that does not use the spectral statements of LLZ, the limit $\varepsilon\to1$ of the direction, and the account of the three gaps. Chen, Dai, Lin and Wang use the same index-theorem route for a family of $\beta$-plane flows. A dated literature search of limited scope on 24 December 2026, and a re-screen of the newest work before release, found no other proof of the two theorems for $0<\varepsilon<1$ and no earlier explicit negative direction of the form for $\varepsilon>0$. No priority is claimed.

**Status.** The proofs of the main results are analytic and use no computation. One certificate in ball (midpoint–radius interval) arithmetic proves the numerical statement of gap A, and a second, by a different method, cross-checks the case $\alpha=\frac12$. AI-assisted and internally checked: an AI-assisted adversarial review in two rounds on 24 December 2026, each with the verdict "correct with minor gaps", all findings resolved. Not peer reviewed; not formally verified.

## Summary for specialists

Setting: the cylinder $\Omega=\mathbb T_{2\pi}\times\mathbb R$, the stream functions $\psi_\varepsilon=\ln\bigl[C_\varepsilon/\sqrt{1-\varepsilon^2}\bigr]$ with $C_\varepsilon=\cosh y+\varepsilon\cos x$, and $g'_\varepsilon=2(1-\varepsilon^2)/C_\varepsilon^2$. For $\alpha\in\mathbb R\setminus\mathbb Z$ write $\nabla_\alpha=(\partial_x+i\alpha,\partial_y)$. The quadratic form of LLZ on $H^1(\Omega)$ is

$$\mathcal Q_{\varepsilon,\alpha}[p]=\mathcal E_\alpha[p]-\mathcal M_\varepsilon[p]+\mathcal B_{\varepsilon,\alpha}[p],$$

where $\mathcal E_\alpha[p]=\iint_\Omega|\nabla_\alpha p|^2$, $\mathcal M_\varepsilon[p]=\iint_\Omega g'_\varepsilon|p|^2$, and $\mathcal B_{\varepsilon,\alpha}[p]\ge0$ is the streamline-projection term on the eyes (paper, (2.7)). LLZ numbering refers to arXiv 2304.00264v4. Below, *proved here* marks a statement proved in full in the paper.

**Theorem 1.3 (proved here).** Let $0\le\varepsilon<1$.

- (a) For every $\alpha\in\mathbb R\setminus\mathbb Z$ the linearised operator $J_{\varepsilon,\alpha}L_{\varepsilon,\alpha}$ has a positive eigenvalue. In particular Theorem 1.2 of LLZ holds.
- (b) For every integer $m\ge2$ the linearisation at $\omega_\varepsilon$ on $2m\pi$-periodic perturbations has a positive eigenvalue with a real eigenfunction, so the linearised Euler equation has a real solution, $2m\pi$-periodic in $x$, that grows exponentially in time. In particular Theorem 1.1 of LLZ holds, and every Kelvin–Stuart flow is unstable to wavelength doubling.

**Theorem 1.4 (proved here; explicit negative directions).** Let $0\le\varepsilon<1$ and $K_\varepsilon=2\pi/\bigl(1+\varepsilon+\sqrt{2(1+\varepsilon)}\bigr)$.

(a) For $\alpha=\frac12$ the function

$$p_\varepsilon=e^{-ix/2}\,\bigl(\tau_\varepsilon+G_*\bigr),\quad 0\le x\le2\pi,$$

with

$$\tau_\varepsilon=\frac{\sin x}{\cosh y+\varepsilon\cos x},$$

$$G_*=\frac{\cos(x/2)}{\sin(x/2)+\cosh(y/2)},$$

extended $2\pi$-periodically in $x$, lies in $H^1(\Omega)$, is even in $y$, and satisfies

$$\mathcal Q_{\varepsilon,1/2}[p_\varepsilon]\le\pi-4K_\varepsilon<-\pi.$$

(b) For every $\alpha\in(0,1)$ the function $p^{(\alpha)}_\varepsilon$ of the paper's (3.4), the twisted translation mode $e^{i\alpha(\pi-x)}\tau_\varepsilon$ plus an explicit harmonic term, lies in $H^1(\Omega)$, is even in $y$, and satisfies $\mathcal Q_{\varepsilon,\alpha}[p^{(\alpha)}_\varepsilon]<-4\pi\alpha(1-\alpha)$.

Both bounds are uniform in $\varepsilon$, and no computation is used.

**Proposition 4.1 (proved here; the point-vortex limit).** As $\varepsilon\to1$: (a) $\mathcal Q_{\varepsilon,1/2}[p_\varepsilon]\to-\pi$; (b) $\mathcal M_\varepsilon[\tau_\varepsilon]=8\pi/\bigl(3(1-\varepsilon^2)\bigr)$ exactly, and $(1-\varepsilon)\,\mathcal M_\varepsilon[p_\varepsilon]\to4\pi/3$; (c) $e^{ix/2}p_\varepsilon=\tau_\varepsilon+G_*$ converges, locally uniformly on the closed cell minus $(\pi,0)$, to

$$\begin{aligned}\tau_1+G_*&=\frac{2\cos(x/2)\cosh(y/2)}{\cosh y+\cos x}\\&=\operatorname{Re}\sec(z/2),\end{aligned}$$

with $z=x+iy$: the stream function of the pairing perturbation of the point-vortex row.

**Theorem 1.5 (gaps in the published proofs; proved here).** Let $0<\varepsilon<1$.

- (A) The inequality (4.40) of LLZ, which states that the form evaluated on the test function (4.30) has maximum $-0.78$ over $\alpha\in(0,\frac12]$, $\varepsilon\in[0,1)$, attained at $(\alpha,\varepsilon)=(0.01,0.99)$, is false. The supremum is nonnegative (Proposition 5.2), and the value at $(0.01,0.99)$ exceeds $0.03$ (Proposition 5.3, computer-assisted, which also gives a value above $0.4$ at $(0.1,0.99)$).
- (B) The test function (4.30) is not in $L^2(\Omega)$, hence not in the Bloch space $H^1_\alpha(\Omega)$. It and the test functions (3.40), (3.42), (3.55) and the function of Remark 4.10 are discontinuous across half-lines, and no continuous branch of (4.30) has the required Bloch property (Propositions 5.4–5.6; Proposition 5.6(b) concerns real-valued functions).
- (C) The $\varepsilon$-independent spectra asserted in Theorem 4.4(2) (for every $\alpha\in(0,\frac12]$) and Theorem 3.4(2) (for $m=2$) are false (Propositions 5.7 and 5.8).

The gaps do not show that any theorem of LLZ is false, and Theorem 1.3 shows that their Theorems 1.1 and 1.2 are true. Gap C concerns the stated spectra, not the index counts derived from them: LLZ's Corollaries 3.5, 3.6 and 4.5 are unproven for $\varepsilon>0$, and Lemmas 2.6–2.8 of the paper verify the hypotheses of the index theorem without them. At $\varepsilon=0$, where the change of variables is the identity in $x$, the published arguments stand.

## Technical account

**Reduction.** Proposition 2.4 applies the index theorem of Lin and Zeng to the splitting of the Bloch space into functions even and odd in $y$, as LLZ do, and shows that any $p\in H^1(\Omega)$, even in $y$, with $\mathcal Q_{\varepsilon,\alpha}[p]<0$ gives a positive real eigenvalue of $J_{\varepsilon,\alpha}L_{\varepsilon,\alpha}$. The hypotheses (G1)–(G4) of the theorem are verified directly (Lemmas 2.6–2.8): the transport kernel is described without action–angle variables (Lemma 2.2), and a Poincaré inequality for multi-periodic stream functions is proved (Lemma 2.10). The multi-periodic case follows from Bloch parameters $\alpha=k/m$ (Proposition 2.12, Lemma 4.9(2) of LLZ for every $m$).

**The negative direction.** The function $\tau_\varepsilon=\sin x/C_\varepsilon$ is the $x$-translation mode of the cores, $-\varepsilon^{-1}\partial_x\psi_\varepsilon$, and solves $-\Delta\tau_\varepsilon=g'_\varepsilon\tau_\varepsilon$. It vanishes on the line $x=0$ through the saddle points, so the Bloch phase can be inserted there at no cost: $p_1=e^{i\alpha(\pi-x)}\tau_\varepsilon$ is admissible, odd about the centre of the eye (so the projection term vanishes), and an exact zero of the form (Lemma 3.1). It has a kink across $x=0$, and the derivative of the form at $p_1$ is a boundary functional on that line (Lemma 3.2):

$$\begin{aligned}&\mathcal Q_{\varepsilon,\alpha}(p_1,q)\\&\quad=-2i\sin(\pi\alpha)\int_{\mathbb R}\frac{\overline{q(0,y)}}{\cosh y+\varepsilon}\,dy.\end{aligned}$$

So any $h$, even in $y$, whose trace on $x=0$ is $i\,k(y)$ with $k$ real lowers the form by $4\sin(\pi\alpha)\int k/(\cosh y+\varepsilon)$ at the cost of at most $\mathcal E_\alpha[h]$ (Corollary 3.3). For $\alpha=\frac12$ the added term is $G_*$, the real part of the Riemann map of the period cell onto the unit disc, whose energy is independent of $\varepsilon$. For general $\alpha$ it is an explicit harmonic function built from $e^{i(\alpha-\frac12)w}/\sin(w/2)$ with $w=(x-\pi)+iy$. As $\varepsilon\to1$ the direction tends to the pairing mode $\operatorname{Re}\sec(z/2)$ of the point-vortex row.

**The gaps.** For $\varepsilon>0$ the coordinates $(\theta_\varepsilon,\gamma_\varepsilon)$ that map one period of the flow onto the sphere have their poles at $(\pi,\pm\operatorname{arccosh}(1/\varepsilon))$, inside the flow domain. They identify the co-periodic spaces ($m=1$) correctly but not the Bloch or multi-periodic ones. Gap A is independent of gap B: it concerns the number that LLZ compute, whatever function it is attached to. Proposition 5.2 shows analytically that the form tends to $-2M_{\mathrm{out}}(\varepsilon)$ as $\alpha\to0^+$, where $M_{\mathrm{out}}(\varepsilon)\to0$ as $\varepsilon\to1$, so the supremum is nonnegative; Proposition 5.3 certifies the sign at the point that LLZ name. Gap C is shown with explicit test functions ($\operatorname{sech}^\alpha y$, and $\sin(x/2)\operatorname{sech}^{1/2}y$ for $m=2$) whose Rayleigh quotients are below the asserted eigenvalues for every $\varepsilon\in(0,1)$.

## Evidence, assurance and limitations

- **Analytic proofs.** Theorems 1.3 and 1.4 and Proposition 4.1 are proved in the paper without computation, and so are the statements of gaps B and C and Proposition 5.2. The analytic proofs were checked line by line and, for the identities and integrals they use, by independent symbolic (SymPy) and floating-point computations, which are in the bundle.
- **Computer-assisted steps.** Proposition 5.3 (gap A) is certified in ball arithmetic with Arb through python-flint 0.9.0 (FLINT 3.6.0): a Riemann lower sum of a nonnegative integrand, with the curve integrals enclosed by Arb's integration of analytic functions, and controls that make the certificate fail when the factor 2 in $g'_\varepsilon$ is removed or the target is raised. Its floating-point values are $0.435477$ and $0.037274$. Remark 5.9 is an independent cross-check of the case $\alpha=\frac12$ with a different family, certified on 805 boxes covering $\varepsilon\in[0,1-2^{-20}]$; it is not used in the proofs.
- **Trusted input.** The only research result used without proof is the index theorem of Lin and Zeng (*Comm. Pure Appl. Math.* 75 (2022), Theorem 2.1) with their Remark 2.2, which refers for its proof to Remark 2.3 of their memoir; that memoir was not read. Standard functional analysis is also used (the theorems of Stone, Nelson, Rellich and Lax–Milgram, Hardy's inequality and the trace theorem).
- **Scope.** Only the instability theorems 1.1 and 1.2 of LLZ were examined. Their co-periodic stability theorems 1.3 and 1.4, which work with $2\pi$-periodic functions, where the change of variables is valid, were not audited, and neither was their Section 7 on Kelvin–Stuart magnetic islands. Section 7 of Liao, Lin and Zhu, on the magnetic islands of ideal magnetohydrodynamics, is treated in a companion release: [Multi-periodic and modulational instability of Kelvin–Stuart magnetic islands, and spectral stability of the Harris sheet](/releases/kelvin-stuart-magnetic-islands/) (DOI 10.5281/zenodo.25605511). The proof of their Theorem 1.5(1) (coalescence instability) uses the test function (3.40), to which Proposition 5.6 applies; whether the function of Theorem 1.4(a) can replace it there has not been checked.
- **Not claimed.** That any theorem of LLZ is false; optimality of the constant $4\pi\alpha(1-\alpha)$; growth rates; nonlinear instability; a formal verification in a proof assistant.
- **Review.** AI-assisted adversarial review in two rounds on 24 December 2026, on the reduction and the negative directions and then on the paper and the certificate code; each returned "correct with minor gaps", and all findings were resolved (the record is in `REPORT.md`, Section 6). This is internal checking, not peer review, and there has been no independent reproduction by an unaffiliated party.
- **Replay.** The release bundle was replayed once from a fresh extraction with `verify.sh full`: 12 of 12 runs matched their reference outputs in 890 s (CPython 3.13.5 on macOS, one thread). The research CI of the repository runs `verify.sh quick` on Linux at every push to main.

## Relationship to earlier work

LLZ give the framework that this release completes; the paper credits them for the separable Hamiltonian structure, the index theorem route, the reduction to a negative direction with a streamline projection and the idea of their Remark 4.10. The index theorem is that of Lin and Zeng. The point-vortex row is unstable to perturbations of every period larger than the spacing, with growth rate proportional to $\alpha(1-\alpha)$ (Lamb; Aref), and Lin proved that the shear layer $\varepsilon=0$ is unstable to all multi-periodic perturbations. Numerically, Kelly found wavelength doubling for small $\varepsilon$, Pierrehumbert and Widnall computed the two- and three-dimensional spectra and found the subharmonic pairing mode most unstable in two dimensions, and Klaassen and Peltier found vortex pairing the most amplified of a continuous spectrum of merging instabilities. Holm, Marsden and Ratiu proved nonlinear stability under co-periodic perturbations in domains bounded by two streamlines, and Dauxois, Fauve and Tuckerman gave energy–Casimir stability conditions as a function of the parameters and the domain size. For rows of uniform vortices, Saffman and Szeto gave general arguments, after Kelvin, for instability to all subharmonic disturbances. Chen, Dai, Lin and Wang use the same index-theorem route for a family of $\beta$-plane flows.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Fluid dynamicists working on vortex rows and mixing layers | Cite the linear instability of every Kelvin–Stuart flow to pairing and to modulation with a complete proof; use the explicit mode as a test perturbation | Linear (spectral) instability only; the proofs give a positive eigenvalue, not its size |
| Analysts working on the stability of steady Euler flows and Hamiltonian index theorems | A closed-form negative direction, and a verification of the hypotheses of the index theorem that does not use spectral information | Relies on the index theorem of Lin and Zeng as published, including a remark whose proof is in a memoir that was not read |
| Readers and users of LLZ | Which steps of the published proofs for $0<\varepsilon<1$ need the arguments given here, and which stand | The gaps concern proofs, not the truth of LLZ Theorems 1.1 and 1.2; the co-periodic stability theorems and Section 7 were not audited |
| Computer-assisted proof community | A ball-arithmetic certificate with rigorous integration along level curves, with negative controls | Ball arithmetic, not formal verification; the certificate concerns the number of gap A and is not used in the main proofs |

## Why the problem matters

Vortex pairing, in which neighbouring vortices of a row roll around each other and merge, is the basic subharmonic instability of a row of co-rotating vortices, and the Kelvin–Stuart family is the standard exact model of such a row. Stuart's 1967 question, whether pairing is typical of the whole family, had numerical support for decades and was stated as a theorem by LLZ in 2026. With the explicit direction given here, the instability of every member to wavelength doubling and to modulation rests on complete proofs, uniform up to the point-vortex limit, and the direction itself connects the shear layer, the cat's eyes and the classical pairing mode of the point-vortex row.

## How to inspect or reproduce the recorded checks

Download `kelvin-stuart-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25600802](https://doi.org/10.5281/zenodo.25600802)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 kelvin-stuart-release.zip
mkdir kelvin-stuart
unzip -q kelvin-stuart-release.zip -d kelvin-stuart
cd kelvin-stuart
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0, NumPy 2.4.4, SciPy 1.17.1, mpmath 1.3.0 and SymPy 1.14.0 (tested with CPython 3.13.5 on macOS and CPython 3.13.18 on Linux). `verify.sh` copies the scripts to a new work folder, runs each single-threaded as `python -I -O`, at most two at a time, and compares every output with the reference in the `expected/` folders: ball enclosures must intersect, integers and rationals must be equal, decimals must agree to one unit in the last printed digit, and only the floating-point checks, which no proof uses, allow a relative $10^{-3}$. The same one-unit tolerance applies to decimals printed inside labels, such as the thresholds in verdict lines, so the comparison by itself would not notice a weakened threshold; the checksum step (`shasum -a 256 -c SHA256SUMS`, and `sha256sum -c` in the research CI) is what ties every threshold to the frozen code. `./verify.sh quick` replays the certificate of Proposition 5.3 in full and a sample of 82 of the 805 boxes of Remark 5.9 (about 5 minutes); `./verify.sh full` replays all 805 boxes (about 15 minutes in all). It exits 0 only when every run matches. `CLAIM_BINDING.md` maps each claim that a program checks to its run and output lines, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Whether the function of Theorem 1.4(a) can replace the test function (3.40) in the proof of the coalescence instability of Kelvin–Stuart magnetic islands (Theorem 1.5(1) of LLZ).
- Proofs, for $\varepsilon>0$, of the index counts stated in Corollaries 3.5, 3.6 and 4.5 of LLZ, which the paper does not need but which LLZ derive from the spectra of gap C.
- An audit of the co-periodic stability theorems 1.3 and 1.4 of LLZ.
- Sharp constants or growth rates: the bound $-4\pi\alpha(1-\alpha)$ is not claimed to be optimal.
- A reading of Remark 2.3 of the Lin–Zeng memoir, a specialist check of the analytic steps, and a formal verification of the reduction or the certificate code.

## What is in the evidence package

- `paper/kelvin-stuart.pdf` and `paper/kelvin-stuart.tex`: the 18-page paper and its source (bibliography embedded).
- `gapA/`: the certificate of Proposition 5.3 (`q_positive.py`, with `common.py`) and its controls (`controls_q.py`).
- `crosscheck/`: the certificate of Remark 5.9 (box lists, the replay `verify_boxes.py` with its helpers, controls, a floating-point check of the closed forms, the search that produced the boxes, and derivation notes).
- `identities/`: ball-arithmetic and SymPy checks of the constants, integrals and identities of the paper, each with negative controls; `float/`: floating-point checks, not part of any proof.
- `verify.sh`, `verify_runs.txt`, `verify_compare.py`, and the reference outputs in each `expected/` folder: the replay and the comparison.
- `REPORT.md`, `CLAIM_BINDING.md`, `PRIOR_ART_SEARCH.md`, `RESEARCH_GATES.json`, `AI_INDEX.md`, `ENVIRONMENT.md`: the claims, certified values, run times, review history and limitations; claims mapped to runs and output lines; the dated literature search; the machine-readable research record, including the re-screen before release; a guide for automated readers; and the tested environment.
- `README.md`, `REPLAY_RECEIPT.md`, `requirements.txt`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE-TEXT`, `LICENSE-CODE`, `licences/`: release records, the pinned dependencies, the research CI and the licences (text, data and reference outputs CC0-1.0; code MIT; the embedded fonts keep their own licences).
