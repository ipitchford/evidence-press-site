## Summary

**The question.** The focusing cubic Schrödinger equation $i\partial_t u+\Delta u+|u|^2u=0$ in three space dimensions, a model for light in a nonlinear medium and for Bose–Einstein condensates, has solutions that blow up in finite time by concentrating a fixed shape $Q$ on a shrinking length scale $\sqrt{2b(T-t)}$. R. Donninger and B. Schörkhuber proved that such a self-similar profile exists, with a computer-assisted enclosure (*Comm. Pure Appl. Math.* 79 (2026)). Is this way of blowing up stable, so that every nearby initial state blows up in the same way, once the obvious symmetries are allowed for? Zexing Li's general theory already gives stability for perturbations on a manifold of finite codimension. His stronger theorems, stability for all small perturbations, are conditional on a spectral hypothesis, his Assumption 1.2: the linearized equation around $Q$ must have no growing modes other than the three forced by the symmetries of phase, translation and scaling, and those must occur with exactly the multiplicities the symmetries predict.

**The answer here.** The paper proves Li's Assumption 1.2 for the Donninger–Schörkhuber profile.

- **Full mode stability.** Below the essential line, the only eigenvalues of the linearized operator are $0$, $-ib$ and $-2ib$, from phase, translation and scaling, with algebraic multiplicities one, three and one. There are no others, and no generalized eigenvectors at these values. Perturbations of every angular type are covered, not only radial ones.
- **What follows.** With this hypothesis verified, Li's Theorems 1.4 and 1.5 hold for this profile with no further spectral assumption: for every small perturbation in Li's space there are unique symmetry parameters for which the solution blows up self-similarly, and a nonempty open set of finite-energy initial data blows up in this way. The finite-codimension restriction is removed.

**What it does not settle.** This is not the first stability result for this profile: the finite-codimension stability is Li's, as Donninger and Schörkhuber observed, and full mode stability slightly above the mass-critical exponent is also Li's (arXiv:2507.11248 and arXiv:2507.11259). The new step is full mode stability at the cubic exponent in three dimensions. Nothing is claimed at the endpoint index $\sigma=1/2$, about other cubic profiles, or about the size of Li's neighbourhoods of initial data.

**Status.** A computer-assisted proof: written arguments reduce the question to finitely many interval inequalities, which a ball-arithmetic verifier checks (1,738,225 checks, about eight minutes on one core). The work is AI-assisted and was checked by AI-assisted adversarial review. Not peer reviewed; not formally verified.

## Summary for specialists

Fix $b$ and the radial profile $Q$ of Donninger–Schörkhuber, *CPAM* 79 (2026), Theorem 1.4, solving

$$\begin{gathered}\Delta Q-Q+ibDQ+|Q|^2Q=0,\\ D=1+x\cdot\nabla,\end{gathered}$$

in the enclosure of paper (2.1): $|b-b_*|\le10^{-10}$ (so $0.917<b<0.918$), with the deviation of $Q$ from the Chebyshev polynomial $P_*$ of their Appendix A.1 bounded by $e_0=1.2\cdot10^{-6}$. In Li's complex two-component formulation (arXiv:2304.02078v2, (1.22)–(1.23)) let

$$\begin{gathered}L=-\Delta I-V,\\ H=-J(L+I)+ibD,\end{gathered}$$

with $J=\operatorname{diag}(1,-1)$ and $V$ the matrix with entries $2|Q|^2$, $Q^2$, $\overline Q^{\,2}$, $2|Q|^2$, on $X_\sigma=(\dot H^\sigma(\mathbb R^3))^2$.

- **Theorem 1.1 (full mode stability).** Let $\delta_1>0$ be as in Li, Lemma 4.3 and Proposition 4.5. For $0<\sigma-\tfrac12<\min\{\delta_1,10^{-4}\}$, the discrete spectrum of $H$ on $X_\sigma$ in $\{\operatorname{Im}z<b(\sigma-\tfrac12)\}$ is exactly $\{0,-ib,-2ib\}$, and the Riesz projections have complex ranks $1,3,1$. Hence Li's Assumption 1.2 holds for $d=p=3$, with no restriction to radial perturbations.
- **Corollary 1.2 (Li, Theorems 1.4 and 1.5).** Without a further spectral hypothesis: (a) for every small $\dot H^\sigma$ perturbation of $Q$ there are unique modulation parameters $(\lambda_0,x_0,\theta_0)$ for which the solution blows up with the self-similar decomposition and the decay and convergence of Li's Theorem 1.4; (b) the finite-codimension statement of Theorem 1.5(i), with $\sigma$ fixed before the manifold, including the logarithmic growth of the $L^3$ and $\dot H^{1/2}$ norms; (c) a nonempty open set of $H^1$ data that blows up self-similarly. Theorem 1.1 is the only additional hypothesis in (a) and (c). The paper also records a normalization remark on Li's printed formula (1.14).
- **Propositions 3.2 and 4.3 (reduction).** An energy (commutator) identity excludes eigenvectors with spherical-harmonic components of degree $j\ge2$ in the half-plane and confines eigenvalues of degrees $0$ and $1$ to the open rectangle $[-24,24]+i[-\tfrac{33}{8},\tfrac18]$.
- **Proposition 8.1 (certified count).** Two holomorphic matching determinants $\mathcal E_0$, $\mathcal E_1$ are nonzero on the boundary of the rectangle and have two zeros and one zero inside, counted with order.
- **Not claimed.** The first stability result for this profile; anything at $\sigma=1/2$ or above the essential line; a classification of cubic self-similar profiles; a numerical radius for Li's neighbourhoods; a recheck of the Donninger–Schörkhuber fixed-point argument; formal verification.

## Technical account

**Why the symmetry modes are not the whole question.** The symmetries of the equation force eigenvalues $0$ (phase), $-ib$ (translation, three directions) and $-2ib$ (scaling). Li's theory turns spectral information into nonlinear stability, but it needs to know that nothing else lies below the essential line, and also that no generalized eigenvector sits at a symmetry eigenvalue: a single extra Jordan block would already obstruct the conclusion. A numerical spectrum cannot settle either point, because the profile is known only within an enclosure and the eigenvalue problem is posed on all of $\mathbb R^3$.

**Energy identity and angular reduction (Sections 3–4).** A commutator identity for $H$ in Li's homogeneous spaces controls the whole half-plane, including the narrow strip above the real axis, and splits the problem by spherical harmonics. For degree $j\ge2$ it rules out eigenvalues outright, through a matrix comparison checked with validated splines, with an additional polynomial certificate for $j=2$ in Appendix A. For degrees $0$ and $1$ it confines any eigenvalue to a bounded rectangle, leaving two radial systems of ordinary differential equations.

**The plane at infinity and the radial transfer (Sections 5–7).** For each degree, solutions regular at the origin and solutions with the admissible behaviour at infinity each span a plane, and an eigenvalue is a point where the two planes meet. The plane at infinity is enclosed as a validated graph. The regular plane is carried outwards by validated transfer steps. A growing fundamental matrix amplifies even a small uncertainty in the profile, so the computation does not propagate a fundamental matrix: it encloses the plane itself in moving coordinates and keeps track of the phase of every change of basis. The two planes meet in a holomorphic matching determinant $\mathcal E_j(z)$.

**Winding on the rectangle (Section 8).** Half of the boundary of the rectangle is covered by 364 discs for each degree, and a reflection symmetry of the determinant gives the other half. On each disc the determinant is bounded away from zero by an explicit margin and its argument is enclosed in an arc shorter than $\pi/2$, so the change of argument round the boundary is certified: winding number 2 for degree 0 and 1 for degree 1 (for each of the three harmonics). The verifier makes 89,909 and 89,946 radial transfer steps for the two contours.

**From zeros to ranks (Section 9).** The symmetry solutions give the zeros at $0$ and $-2ib$ in degree 0 and at $-ib$ in degree 1, so they account for every zero counted, and the count shows that these zeros are simple. A Jordan chain at one of them would, by differentiating the matching problem and Jacobi's formula, force the derivative of the determinant to vanish there. So there are no Jordan chains, and the ranks are $1,3,1$.

## Evidence, assurance and limitations

- **Written proof.** The domain of $H$, the energy identity, the angular reduction, the construction of the matching determinants, the passage from zero counts to Riesz ranks and Corollary 1.2 are proved in the paper.
- **Verifier.** `verify/` checks, in Arb ball arithmetic at 120 bits (400 bits for the polynomial comparisons), the interval inequalities of Sections 4–8 and Appendix A: 1,738,225 checks, 728 discs, windings 2 and 1. Every comparison requires the whole enclosure to satisfy a strict test where strictness is claimed. Floating-point proposals (QR factorizations, meshes, scales) are only proposals checked by the inequalities. Built-in controls (a reversed sign, a bad slope, strict violations, a tighter bound, the three symmetry modes, an argument cut and others) must be rejected for their expected reasons and are counted. The script contains no `assert` statement, so running it with `python -O` disables nothing.
- **Inputs.** The verifier reads the Chebyshev coefficients of the profile from the arXiv source of Donninger–Schörkhuber, version 3, which it acquires and checks by SHA-256, together with all 51 coefficient pairs of their Appendix A.1. The profile theorem itself is used as published; its fixed-point argument is not rechecked. Li's nonlinear theorems are used as published.
- **Review.** AI-assisted adversarial review. A second, separately written implementation of the zero count, all in ball arithmetic, found the same windings, 2 and 1. A fresh adversarial audit of the proof and the code replayed the computation, rejected deliberate breakages and found that the proof holds. Two final audits of the paper text asked for listed fixes; all were applied before release, and the verifier code is unchanged from the audited version. Not peer reviewed; not formally verified. The record is in `ASSURANCE.md`.
- **Replay.** The frozen package was replayed once from a fresh extraction with `verify.sh` (CPython 3.12.11, python-flint 0.9.0, FLINT 3.6.0, NumPy 2.5.5 on an arm64 Mac): acquisition from a pinned local copy of the arXiv archive, the negative control and the full computation all passed, with the exact final line `PASS 1738225/1738225 checks, 728 discs, windings 2 1` and a transcript identical to the reference apart from the timing line. The research CI on Linux checks every file digest and runs the acquisition from arXiv and the negative control at every push; a full run on Linux (CPython 3.12.16, on a commit whose verifier is byte-identical to the release) also passed with the same final line, its printed diagnostic values differ from the macOS transcript, which `verify/README.md` allows, since acceptance depends only on the checked inequalities, counts and exit status. These are replays by the producer, not an independent reproduction.
- **Limitations.** The computation assumes the correctness of FLINT/Arb, of python-flint, of their execution and of the implementation of the stated inequalities. The disc counts do not determine the partition of the contour uniquely (documented in `verify/README.md`). The second implementation is a cross-check and is not shipped. The search for earlier work has a limited scope; see below.

## Relationship to earlier work

Donninger and Schörkhuber proved existence of the profile and noted that Li's Theorem 1.1 gives its asymptotic stability on a manifold of finite codimension (*CPAM* 79 (2026), p. 5). Li's general theory (arXiv:2304.02078v2) supplies the functional setting, Assumption 1.2 and the nonlinear Theorems 1.4 and 1.5 used here. Slightly above the mass-critical exponent, Merle, Raphaël and Szeftel proved stable self-similar dynamics, Bahri, Martel and Raphaël constructed profiles, and Li's low- and high-energy papers (arXiv:2507.11248, arXiv:2507.11259) prove mode stability and its consequences for $1\le d\le10$; their smallness hypotheses on the critical index do not reach the cubic case in three dimensions. Donninger and Lichtnecker extended the profile construction to powers near three. Plecháč and Šverák analysed linearized stability numerically in the Ginzburg–Landau setting; Yang, Roudenko and Zhao studied convergence to the profile numerically by dynamic rescaling; Dahné and Figueras gave independent existence results for cubic profiles with numerical evidence on stability; and Dahné and Šverák used a related computer-assisted spectral argument to prove an unstable eigenvalue for a forward self-similar profile of the complex Ginzburg–Landau equation. A search for earlier work made on 27 December 2026 (arXiv, publisher pages, citation lists of the four main papers, code repositories, and DataCite for Zenodo, whose own keyword search returned HTTP 403) found no earlier proof or claim of Li's Assumption 1.2 for this profile; no priority is claimed beyond that search.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of blowup for dispersive equations | Unconditional stability of self-similar blowup for the three-dimensional cubic NLS, through Li's theorems | The result concerns the Donninger–Schörkhuber profile; Li's nonlinear theorems are used as published |
| Researchers in computer-assisted proof | A validated eigenvalue count for a non-self-adjoint operator on $\mathbb R^3$ with an enclosed, not explicit, potential, by moving-frame transfer of planes | Trusts FLINT/Arb and python-flint; not formally verified |
| Numerical analysts of NLS collapse | A rigorous counterpart to numerical evidence that this blowup is stable | Says nothing about other profiles or about the size of the basin |
| Physicists studying wave collapse in optics and condensates | Confirmation that the self-similar collapse of this profile is robust to all small perturbations, up to symmetries | A mathematical statement about an idealized equation |

## Why the problem matters

Finite-time blowup of the cubic Schrödinger equation in three dimensions is the standard mathematical model of wave collapse, and self-similar blowup is the behaviour seen in simulations. Existence of a self-similar profile does not by itself say that this is what generic nearby solutions do. Stability results for such profiles usually need a spectral hypothesis that is hard to prove because the operator is not self-adjoint and the profile is known only numerically. Settling it for the cubic profile turns Li's conditional theorems into unconditional ones for this case.

## How to inspect or reproduce the recorded checks

Download `cubic-schrodinger-blow-up-mode-stability-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25698402](https://doi.org/10.5281/zenodo.25698402)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 cubic-schrodinger-blow-up-mode-stability-release.zip
mkdir nls-mode-stability
unzip -q cubic-schrodinger-blow-up-mode-stability-release.zip -d nls-mode-stability
cd nls-mode-stability
shasum -a 256 -c SHA256SUMS
python3.12 -m pip install -r requirements.txt
PYTHON=python3.12 ./verify.sh
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0 and NumPy 2.5.5. `verify.sh` downloads the arXiv source of Donninger–Schörkhuber, version 3 (or uses a local copy given as `ARXIV_SOURCE=/path/to/2406.16597v3.src`), checks its digest and coefficients, confirms that a copy with one changed byte is refused, and runs `verify/run_all`, which must exit 0 and print exactly `PASS 1738225/1738225 checks, 728 discs, windings 2 1`. The full run takes about eight minutes on one core; `./verify.sh --quick` runs only the acquisition and the negative control. `verify/run.log` is the reference transcript.

## The most valuable next projects

- Mode stability at the endpoint index $\sigma=1/2$, and a description of the spectrum above the essential line.
- Uniqueness of the cubic self-similar profile, or the same analysis for the other cubic profiles of Dahné and Figueras.
- An explicit radius for Li's neighbourhoods of initial data for this profile.
- The same method for powers near three, using the profiles of Donninger and Lichtnecker, connecting with Li's slightly supercritical results.
- A specialist check of the energy identity and the rank argument, and an independent reimplementation of the count.

## What is in the evidence package

- `nls.pdf`: the 22-page paper; `nls.tex`, `refs.bib` and `nls.bbl`: its source and bibliography.
- `verify/`: the verifier (`driver.py`, run by `run_all`; `fetch.py`, `gates.py`, `bounds.py`, `riccati.py`, `controls.py`, `matching.py`, `contour.py`), the comparison matrices `S_V.json` and `S_B.json`, the transcripts `run.log` and `expected.log`, and `verify/README.md`, which lists what is checked, the stage counts and the controls.
- `verify.sh` and `requirements.txt`: the replay and the pinned versions.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the tested environment and replays; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences (everything CC0-1.0, the verifier included; the fonts embedded in the PDF keep their own licences). The arXiv source of Donninger–Schörkhuber is not included; `verify/fetch.py` acquires it.
