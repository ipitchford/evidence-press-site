## Summary

**The question.** The critical generalized Korteweg–de Vries (gKdV) equation $\partial_t u+\partial_x(\partial_x^2u+u^5)=0$ has solitons, travelling waves with the profile of the ground state $Q(y)=3^{1/4}\operatorname{sech}^{1/2}(2y)$, and some of its solutions blow up in finite time close to a soliton. The published proofs of the stability of the blow-up profile (2002), of the blow-up dynamics near the soliton (2014) and of a continuum of blow-up rates (2026), and of other results on multi-bubble, finite-point and infinite-point blow-up and on the instability of the soliton, use one inequality, directly or in a penalised form: the virial estimate of Martel and Merle (2000, Proposition 4). Their proof reduced it to two sign conditions on scalar products that involve the inverse of a Schrödinger operator, and ended in a numerical computation of those signs. Does the estimate hold as printed?

**The answer.** Yes. Proposition 4 of Martel and Merle holds exactly as printed, together with the numerical inequalities (176)–(178) of their proof, and so does the penalised form stated by Martel, Merle and Raphaël (2014, Lemma A.2). All constants are explicit: the sharp constant in place of $\frac1{10}$ lies in $[0.1664369768,\,0.1664369769)$, and the penalised form holds with $\mu=\frac{29}{2000}$. The proof is computer-assisted: every analytic step is proved in writing, and the finitely many numbers it needs are enclosed in ball (midpoint–radius interval) arithmetic. In ten published proofs that use the estimate, the numerical step is thereby replaced by a proof; their other steps were not re-checked.

**What is new and what is known.** The estimate, its reduction to two sign conditions and the numerical values $-0.689$, $-0.485$ and $-0.255$ are due to Martel and Merle, who also proved analytically that the operator in their reduction has exactly two negative eigenvalues. The new element is the proof of the inequalities, by a route that counts the eigenvalues directly. A literature search of limited scope, dated 23 and 24 December 2026 (the 178 works that OpenAlex lists as citing Martel and Merle 2000; keyword searches of arXiv, OpenAlex, Zenodo and the Hexagon index; a GitHub search), found no proof of the estimate, of its sign conditions or of Lemma A.2 that avoids the numerical step. No priority is claimed.

**Status.** Computer-assisted (ball arithmetic with python-flint 0.9.0). AI-assisted and internally checked: an AI-assisted internal audit and AI-assisted adversarial review (two full rounds and a targeted check of one passage on 24 December 2026, the last returning PASS), with every finding applied; positive controls, five negative controls and two floating-point cross-checks. Not peer reviewed; not formally verified.

## Summary for specialists

Let $\Lambda Q=\frac12Q+yQ'$ be the generator of the $L^2$ scaling and

$$L=-\partial_y^2+1-5Q^4$$

the operator obtained by linearising around $Q$. The virial form of Martel and Merle is $H_{MM}(w,w)=-((Lw)_y,yw)=\frac12(Hw,w)$, where

$$H=-3\partial_y^2+1-5Q^4+20yQ'Q^3.$$

Below, *proved here* marks a statement proved in full in the paper (Theorem 1). Enclosures are written $[c\pm r]$.

**Part (iv), Proposition 4 as printed (proved here).** For every $w\in H^1(\mathbb{R})$ with $(w,Q)=(w,y\Lambda Q)=0$,

$$H_{MM}(w,w)\ge\tfrac1{10}(Lw,w).$$

Let $\tilde L$ be the operator of the form $\tilde H=H_{MM}-\frac1{10}(L\cdot,\cdot)$, $\varphi_1=\tilde L^{-1}Q$ and $\varphi_2=\tilde L^{-1}(y\Lambda Q)$. The inequalities of the published proof hold: (176) $\tilde H(Q^3,Q^3)\in[-13.0593554224864\pm3.2\cdot10^{-14}]<0$; (177) $(Q^3,Q)^2/\tilde H(Q^3,Q^3)\in[-0.689161119277240\pm6.2\cdot10^{-17}]$, which is less than $(\varphi_1,Q)\in[-0.485571267160231\pm3.9\cdot10^{-16}]<0$; (178) $(\varphi_2,y\Lambda Q)\in[-0.25437259848206\pm5.1\cdot10^{-15}]<0$. The operator $\tilde L$ has essential spectrum $[\frac25,\infty)$ and exactly two negative eigenvalues, an even one in $(-4.6344179980064,-4.6344179979984)$ and an odd one in $(-0.46660148093,-0.466601480922)$, and $0$ is not an eigenvalue. The sharp constant $\kappa_*$ in place of $\frac1{10}$ lies in $[0.1664369768,\,0.1664369769)$.

**Part (iii), the $H^1$ and penalised forms (proved here).** $(Hv,v)\ge\frac{1020}{39547}|v|_{H^1}^2$ for $v$ orthogonal to $Q$ and $y\Lambda Q$; in the normalisation of the 2002 Annals paper, $\delta_1=\frac{510}{39547}$. Lemma A.2 of Martel, Merle and Raphaël holds as printed with $\mu=\frac{29}{2000}$: for every $v\in H^1(\mathbb{R})$, with $P(v)=(v,y\Lambda Q)^2+(v,Q)^2$,

$$(Hv,v)\ge\mu|v|_{H^1}^2-P(v)/\mu.$$

**Part (ii), the $L^2$ form (proved here).** $(Hv,v)\ge\frac{17}{100}\|v\|^2$ for $v$ orthogonal to $Q$ and $y\Lambda Q$; the sharp constant lies in $[0.1737822113,\,0.1737822114)$. Hence $H_{MM}(w,w)\ge\frac{17}{200}\|w\|^2$ on the same functions, an explicit value of the constant that Martel and Merle state without a value.

**Part (i), the spectrum of $H$ (proved here).** $H$ has essential spectrum $[1,\infty)$ and exactly two negative eigenvalues, both simple: an even one in $(-10.620154697334,-10.620154697314)$ and an odd one in $(-0.886516784252,-0.886516784232)$; $0$ is not an eigenvalue.

**Published results whose proofs use the estimate.** The paper (Section 3) and the package file `DOWNSTREAM.md` give the chain of each proof with page references. In each of the following, the step that rested on a floating-point computation is replaced by a proof; the other steps of these proofs are analytic and were not re-checked.

- (C1) Martel–Merle, Ann. of Math. 2002, Theorems 1–2: stability of the blow-up profile and a lower bound on the blow-up rate (the $H^1$ and penalised forms, through the local virial relation).
- (C2) Martel–Merle–Raphaël, Acta Math. 2014, Theorems 1.1–1.2: blow-up dynamics near the soliton (Lemma A.2, through Lemma 3.4).
- (C3) Martel–Pilod, 2026 preprint, Theorem 1.1: a continuum of finite-point blow-up rates.
- (C4) Martel–Merle–Raphaël, Ann. Sc. Norm. Super. Pisa 2015, Theorem 1.1: exotic blow-up regimes.
- (C5) Martel–Pilod, Ann. Sc. Norm. Super. Pisa 2024, Theorem 1: finite-point blow-up.
- (C6) Combet–Martel, SIAM J. Math. Anal. 2018, Theorem 1.1: multi-bubble solutions. The use of constants of the minimal-mass profile taken from two other papers was not traced.
- (C7) Dodson–Gavrus, Discrete Contin. Dyn. Syst. 2022, Theorems 1.5 and 1.7: instability of the soliton. The sign of their (7.16) is read as a slip; with that reading their (7.21) still holds (`DOWNSTREAM.md` gives the details).
- (C8) Manatova, Trans. Amer. Math. Soc. 2026, Theorem I.1: infinite-point blow-up.
- (C9) Martel–Pilod, Comm. Math. Phys. 2020, Theorem 1.1: flattening solitary waves.
- (C10) Manatova, 2026 preprint, Theorem I.1: slowly travelling infinite-point blow-up.

In five further results (R1–R5: Martel–Merle–Nakanishi–Raphaël 2016; Lan 2016, 2017, 2019 and 2020) the theorem supplies the input that the proof takes from the estimate, but one routine step (a localisation with penalty terms, a perturbation from $p=5$, or a change of orthogonality conditions) is written out neither in the cited paper nor here.

**Not claimed.** Theorems 1–3 of Martel and Merle (2000), whose proofs there part (iv) also completes, are not listed as new consequences, because a later proof of the linear Liouville property, by Martel (2006), is reported; Theorems 1.3–1.4 of Martel–Merle–Raphaël (J. Eur. Math. Soc. 2015) and Theorems 1.2–1.3 of Combet–Martel (2017) are not claimed; two Martel–Merle papers of 2002 (J. Amer. Math. Soc.; Duke Math. J.) were not checked. Also not claimed: a re-check of the other steps of the cited proofs, the routine steps of R1–R5, optimal constants, or a formal verification.

## Technical account

**Parity reduction.** The potential of $H$ is even, $Q$ is even and $y\Lambda Q$ is odd, so the problem splits into two parity sectors with one constraint each. In each sector the operator is unitarily equivalent to a Sturm–Liouville operator on the half-line, with a Neumann or a Dirichlet condition at $0$.

**Counting eigenvalues.** The number of eigenvalues of such an operator below an energy $E$ equals the number of zeros of the solution of the initial value problem at energy $E$, once that solution is shown to grow beyond a point $R$ where the potential exceeds $E$. Certified zero counts on either side of each eigenvalue give the enclosures of part (i), and show that there is exactly one negative eigenvalue in each sector.

**The Weinstein criterion.** If a self-adjoint operator $A$ has exactly one negative eigenvalue and $0$ is not in its spectrum, then $A\ge0$ on the orthogonal complement of $f$ if $(A^{-1}f,f)<0$, and not if $(A^{-1}f,f)>0$. The scalar $(A^{-1}f,f)$ is computed from the solution of a forced initial value problem on $[0,R]$, a constant fixed by decay at infinity, and an explicit tail bound. Applied to $H-\mu_0$ in each sector, it gives part (ii).

**From $L^2$ to $H^1$, and the penalised form.** An interpolation with a certified lower bound for the potential ($V\ge-\frac{33207}{2000}\approx-16.6035$, from an interval branch-and-bound) turns the $L^2$ bound into the $H^1$ bound of part (iii), and a projection argument gives the penalised form.

**Part (iv).** The form $H_{MM}-\frac1{10}(L\cdot,\cdot)$ is a positive multiple of an operator $B=-\frac72\partial_y^2+V_B$ of the same type, so the same lemmas apply: the two negative eigenvalues are counted directly, which is why Lemmas 23–25 of the 2000 paper are not needed, and the two scalars of (177) and (178) are enclosed with their signs.

**The certificates.** All certified quantities are computed in Arb ball arithmetic at 128 bits through python-flint. The initial value problems are integrated on $[0,30]$ by a validated Taylor method of order 26 with exact dyadic steps, each with a verified a priori enclosure; closed-form series of $\tanh(2y)$ and $Q$ are recomputed at every step, so they carry no accumulated error. Floating point is used only to choose step sizes, brackets and free parameters, and each choice is then checked in balls, so it affects efficiency and never validity. During development, python-flint's silent truncation of a Taylor series created at a shorter length made the enclosures unsound; the integrator now refuses any series known to fewer than 27 terms, and the reference outputs were produced with this guard.

## Evidence, assurance and limitations

- **What is proved by computer.** The zero counts, the Weinstein scalars and their signs, the bound on the potential and the integrals behind parts (i)–(iv) are certified enclosures; every analytic step between those numbers and the operator statements is proved in the paper and in the plain-text file `PROOFS.md`.
- **Positive controls.** Each certificate run checks closed-form values ($\|Q\|^2=\sqrt3\pi/2$, $(HQ,Q)=-10\|Q\|^2$, $(Q^3,Q)=3$ and the closed forms of (176) and of the left side of (177)), detects the exact eigenvalues $-8$ and $0$ of $L$, and reproduces $(L^{-1}Q,Q)=0$.
- **Negative controls.** Five runs must fail, and do: the constant $\frac15$ in place of $\frac{17}{100}$; each orthogonality condition dropped in turn; the analogue of the operator for the power $p=\frac{15}2$; and Proposition 4 with $\frac15$ in place of $\frac1{10}$. Each fails with a certified reason. No script uses `assert`, so the checks survive `python -O`.
- **Cross-checks.** Two floating-point computations by a different method (Fourier collocation of the whole-line operators, without parity split or shooting) agree with the certified values to $10^{-8}$. The approximate values printed by Martel and Merle agree with the certified enclosures to within one unit in the last printed digit.
- **Review.** An AI-assisted internal audit (23 December 2026) of parts (i)–(iii) replayed the certificates, checked each lemma by hand, read the code against the proofs and compared with an independent finite-difference computation. AI-assisted adversarial review on 24 December 2026 covered all four parts: the first round asked for corrections (a potential enclosure printed more narrowly than certified, two analytic details to be written out, the scope and wording of the consequences); the second returned PASS with five further fixes; a targeted check of the passage on Dodson–Gavrus confirmed the reading of their argument and asked for one wording fix, and a confirmation check returned PASS. Every finding was applied. This is internal checking, not peer review.
- **Limitations.** The proof relies on Arb's ball arithmetic and on the certificate code, which are not formally verified. The constants are not optimised: $\mu$ in part (iii) is limited by the crude bound $V\ge-\frac{33207}{2000}$ used in the interpolation, while the sharp $L^2$ constant is about $0.17378$. Correction to the paper: Section 9, `REPORT.md` and `RESEARCH_GATES.json` describe the potential bound as $V\ge-16.6$. The bound proved and used in the paper (Lemma 8) is $V\ge-\frac{33207}{2000}\approx-16.6035$; the minimum of $V$ is about $-16.60346$, so the rounded figure is slightly too strong. No result depends on it. Only the numerical step of the published proofs is replaced: their other steps were not re-checked, the routine steps of R1–R5 are not written out, and the use of the profile constants in C6 was not traced. The papers behind C1–C10 and R1–R5 were searched and each link of each chain was read; they were not read in full. The texts of Martel (2006) and of the Martel–Merle papers of 2002 in J. Amer. Math. Soc. and Duke Math. J. were not consulted. The quantities reported only in floating point (for example the next eigenvalue of $H$, about $1.0047$) are not certified and not used.
- **Replay.** The release package was replayed once from a fresh read-only extraction (`verify.sh full`, CPython 3.13.5, python-flint 0.9.0, one thread per process, two runs at a time): all nine runs matched the reference outputs in 15 s, and every negative control failed as required. Research CI on Linux (x86-64, CPython 3.13) runs the same nine runs. This is a producer replay, not an independent reproduction.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formally verified.

## Relationship to earlier work

[Martel and Merle](https://doi.org/10.1016/S0021-7824(00)00159-8) stated the virial estimate as Proposition 4 of their Liouville theorem paper, proved analytically that the operator of its reduction has two negative eigenvalues, and checked the two remaining sign conditions numerically. It became a standard tool: Martel and Merle used it for the [stability of the blow-up profile](https://doi.org/10.2307/3062156), after [existence of blow-up](https://doi.org/10.1090/S0894-0347-01-00369-1) had been shown by Merle; Martel, Merle and Raphaël stated its penalised form as Lemma A.2 for the [blow-up dynamics near the soliton](https://doi.org/10.1007/s11511-014-0109-2) and wrote that their proofs were self-contained except for the virial estimates; and later work on [exotic regimes](https://doi.org/10.2422/2036-2145.201209_004), [multi-bubble solutions](https://doi.org/10.1137/17m1140595), [finite-point blow-up](https://doi.org/10.2422/2036-2145.20211_009), [a continuum of blow-up rates](https://arxiv.org/abs/2601.20801), [flattening solitary waves](https://doi.org/10.1007/s00220-020-03815-z), [the instability of the soliton](https://doi.org/10.3934/dcds.2021171) and [infinite-point blow-up](https://doi.org/10.1090/tran/9914) rests on it. For the Liouville theorem itself, Martel and Merle [report](https://doi.org/10.1007/s00208-007-0194-z) a later route, through a dual problem whose linear operator is nonnegative, due to [Martel](https://doi.org/10.1137/050637510). The new element here is the proof of the estimate itself.

Related work, as the paper describes it: the nearest is that of [Holmer and Malik](https://arxiv.org/abs/2611.40174), who prove a constrained coercivity estimate for the dual virial identity of the gray solitons of the one-dimensional Gross–Pitaevskii equation by a half-line argument and an exact polynomial certificate; the equation and the estimate are different. [Bozgan, Ghoul, Masmoudi and Yang](https://arxiv.org/abs/2406.06568) certify by interval arithmetic the numerical inputs of their virial coercivity argument for the critical two-dimensional Zakharov–Kuznetsov equation. Earlier Evidence Press releases certified by ball arithmetic the [spectral property of Merle and Raphaël](https://doi.org/10.5281/zenodo.25575538) for the mass-critical nonlinear Schrödinger equation, and the [numerically checked spectral hypotheses](https://doi.org/10.5281/zenodo.25582486) behind Zakharov–Kuznetsov stability and blow-up results. The criterion used is [Weinstein's](https://doi.org/10.1137/0516034), the integration follows [Nedialkov, Jackson and Corliss](https://doi.org/10.1016/S0096-3003(98)10083-8), and the enclosures use [Arb](https://doi.org/10.1109/TC.2017.2690633).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on gKdV blow-up and soliton dynamics | Cite the Martel–Merle virial estimate and Lemma A.2 of Martel–Merle–Raphaël as proved, with explicit constants; in C1–C10 the numerical step of the published proofs is replaced by a proof | The other steps of those proofs were not re-checked; R1–R5 need one routine step written out; N1–N4 are not claimed |
| Authors adapting the estimate (localised forms, powers near 5, perturbed ground states) | Explicit constants: $\delta_1=\frac{510}{39547}$, $\mu=\frac{29}{2000}$, $\frac{17}{200}$, and the sharp constant of Proposition 4 | Only $p=5$ is certified; localisations and perturbations are not written out here |
| Computer-assisted proof community | Constrained quadratic forms with a non-explicit inverse, handled by half-line eigenvalue counting and Weinstein scalars with rigorous tails | Ball arithmetic, not formal verification; the code is short and public but has not been formally verified |

## Why the problem matters

The critical gKdV equation is one of the model equations for blow-up in dispersive equations, and much of what is known about its solutions near the soliton follows the Martel–Merle approach, in which a monotonicity (virial) estimate on the linearised flow is the one step that does not reduce to analysis. Because neither the inverse operators nor the functions involved are explicit, that step had rested since 2000 on a floating-point computation, and a long line of published theorems inherited it. Proving it with explicit constants removes that computation from the foundations of those theorems.

## How to inspect or reproduce the recorded checks

Download `gkdv-virial-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 gkdv-virial-release.zip
mkdir gkdv-virial
unzip -q gkdv-virial-release.zip -d gkdv-virial
cd gkdv-virial
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install python-flint==0.9.0 numpy==2.4.4 scipy==1.17.1
PYTHON=python3.13 ./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The certificates need python-flint 0.9.0; NumPy and SciPy are needed only for the two floating-point cross-checks (tested with CPython 3.13.5, python-flint 0.9.0 with FLINT 3.6.0, NumPy 2.4.4 and SciPy 1.17.1). `verify.sh` copies the scripts to a new work folder, runs each one single-threaded as `python -I -O`, at most two at a time, and compares the results with the reference outputs: verdicts exactly, enclosures to a declared tolerance. All nine certificate, control and cross-check runs take about 15 seconds; the quick mode runs the same list. It exits 0 only when every run matches. `CLAIM_BINDING.md` maps each claim to its proof, certificate script, runs and output keys, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Write out the routine steps of R1–R5: the localisation with penalty terms, the perturbation from $p=5$ to powers near $5$, and the change of orthogonality conditions to a perturbed ground state.
- Trace the use of the minimal-mass profile constants in the multi-bubble construction (C6).
- A certificate of the estimate uniform in the power near $p=5$, which would cover R2 and R5 directly.
- A specialist check of the analytic steps and the certificates, and a formal verification of the certificate code.

## What is in the evidence package

- `paper/gkdv-virial.pdf`, `paper/gkdv-virial.tex` and `paper/refs.bib`: the 21-page paper, its source and bibliography.
- `PROOFS.md`: written proofs of every analytic step, in plain text.
- `cert/`: the certificate code (python-flint arb) for parts (i)–(iii) and part (iv), the two floating-point cross-checks, and the reference outputs in `cert/expected/`.
- `verify.sh`, `verify_runs.txt`, `verify_compare.py`: the replay and the comparison with the reference outputs.
- `REPORT.md`, `DOWNSTREAM.md`: results with enclosures, controls and limitations; the chain of each published proof that uses the estimate, with page references, and the papers screened and not selected.
- `PRIOR_ART_SEARCH.md`, `RESEARCH_GATES.json`, `CLAIM_BINDING.md`, `AI_INDEX.md`, `ENVIRONMENT.md`: the dated prior-art record, the machine-readable research record, claims mapped to proofs and runs, a guide for automated readers, and the tested environment.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSE-TEXT`, `LICENSE-CODE`, `licences/`: release records and licences (paper, documentation and reference outputs CC0-1.0; code MIT; fonts keep their own licences).
