## Summary

**The question.** The nonlinear Schrödinger equation $iu_t+\Delta u+|u|^{4/d}u=0$ describes, among other things, light focusing in a nonlinear medium. In its mass-critical form, solutions with a little more mass than the ground state $Q$ and negative energy blow up in finite time, and Merle and Raphaël proved that they do so at the slow "log–log" rate. In every dimension $d\ge2$ their theorem rests on a hypothesis, the *spectral property*: a quadratic form, the linearised energy around $Q$, must be positive on perturbations that satisfy a few orthogonality conditions coming from the symmetries of the equation. They conjectured that it holds "at least for low dimension". For two decades it has rested on floating-point computation: Fibich, Merle and Raphaël for $d=2,3,4$, and Yang, Roudenko and Zhao for $d\le10$ and for radial data in $d=11,12$. In $d=1$, Merle and Raphaël checked three scalar inequalities numerically.

**The answer.** The spectral property holds exactly in dimensions $d\le10$ and fails in every dimension $d\ge11$. For $d\ge11$ an explicit degree-two perturbation, built from $Q$ and a spherical harmonic of degree two, satisfies every orthogonality condition used in the literature and makes the form negative; the proof is by hand plus an exact certificate valid for all $d\ge11$ at once. For $2\le d\le10$ a computer-assisted proof in ball arithmetic establishes the property in each of its published forms; the same method settles $d=1$ and radial data at $d=11$. As a consequence, Merle and Raphaël's log–log blow-up theorem is unconditional for $2\le d\le10$, while for $d\ge11$ its hypothesis is false (its conclusions are not disproved).

**A correction in dimensions five and six.** Fibich, Merle and Raphaël reported that the original conditions are "not enough" for $d=5,6$ and proposed a different condition. Yang, Roudenko and Zhao found numerically that the original conditions do suffice once the right boundary condition at infinity is used. The certificate proves this: the earlier conclusion was an artefact of a Neumann boundary condition on a finite box.

**What is new and what is known.** No earlier rigorous proof of the property, or of its failure, in any dimension was found in a bounded prior-art search dated 23 December 2026; no priority is claimed. The numerical picture for $d\le10$, and for radial data at $d=11,12$, is due to Yang, Roudenko and Zhao; their computed index in the degree-two sector at $d=11,12$ is already numerical evidence of failure, although they called the non-radial case indecisive.

**Status.** The failure proof is exact; the validity results are computer-assisted. AI-assisted and internally checked: three rounds of adversarial review by a separate AI model, with every finding applied, and two independent floating-point implementations that agree with the certified values. Not peer reviewed; not formally verified.

## Summary for specialists

Let $Q=Q_d$ be the ground state of $\Delta Q-Q+Q^{1+4/d}=0$, $\Lambda Q=\frac d2Q+y\cdot\nabla Q$, and

$$L_1=-\Delta+\frac2d\Bigl(\frac4d+1\Bigr)Q^{\frac4d-1}y\cdot\nabla Q,$$

$$L_2=-\Delta+\frac2dQ^{\frac4d-1}y\cdot\nabla Q .$$

For $\varepsilon=\varepsilon_1+i\varepsilon_2$ let $H(\varepsilon,\varepsilon)=(L_1\varepsilon_1,\varepsilon_1)+(L_2\varepsilon_2,\varepsilon_2)$. The spectral property in dimension $d$ (Yang–Roudenko–Zhao, Spectral Property 1) asks for $\delta>0$ with

$$H(\varepsilon,\varepsilon)\ge\delta\Bigl(\int|\nabla\varepsilon|^2+\int|\varepsilon|^2e^{-|y|}\Bigr)$$

for every $\varepsilon\in H^1$ with $(\varepsilon_1,Q)=(\varepsilon_1,\Lambda Q)=(\varepsilon_1,y_iQ)=0$ and $(\varepsilon_2,\Lambda Q)=(\varepsilon_2,\Lambda^2Q)=(\varepsilon_2,\partial_iQ)=0$, $1\le i\le d$.

**Theorem 2 (failure for $d\ge11$).** For every integer $d\ge11$ and every spherical harmonic $Y$ of degree two, $\varepsilon_1=(s^3+\frac1{20}s^5)Q(r)Y(\omega)$ with $s=r\sqrt{2/d}$, and $\varepsilon_2=0$, satisfy all these conditions and the $|y|^2Q$ variant, and $H(\varepsilon,\varepsilon)<-\frac3{1000}\int|\varepsilon|^2$. The form is negative definite on a subspace of dimension $(d-1)(d+2)/2$.

**Theorem 3 (validity for $2\le d\le10$).** The property holds in the form above, in the $|y|^2Q$ form (with $(\varepsilon_1,\Lambda Q)=0$ replaced by $(\varepsilon_1,|y|^2Q)=0$) and in Spectral Property 2 (conditions on $\varepsilon_2$ replaced by $(\varepsilon_2,Q)=(\varepsilon_2,\partial_iQ)=0$).

**Theorem 4 ($d=1$).** Merle–Raphaël 2005, Proposition 2, holds, and so does the form above with $d=1$.

**Theorem 5 (radial data, $d=11$).** The property holds for radial $\varepsilon$ at $d=11$, in both forms.

| $d$ | $\alpha_d(\infty)$, $L_1$, $\ell=2$ | verdict |
|---|---|---|
| 2 | $0.16328$ | holds |
| 5 | $0.01413$ | holds |
| 10 | ${2.10714\times10^{-5}}$ | holds |
| 11 | ${-2.94790\times10^{-5}}$ | fails; radial data hold |
| ${\ge11}$ | — | fails (exact certificate) |

The coefficient $\alpha_d(\infty)$ of the growing mode of the zero-energy solution in the unconstrained degree-two sector of $L_1$ falls from $0.163$ at $d=2$ to $2.107\times10^{-5}$ at $d=10$ and is negative at $d=11$: a zero-energy resonance crosses between $10$ and $11$.

## Technical account

**Why the property must fail.** Every orthogonality condition pairs $\varepsilon_1$ with a radial function or with a function of degree one ($y_iQ$, $\partial_iQ$). They come from the symmetries of the equation (phase, scaling, translation, Galilean and pseudo-conformal transformations), and none of these generates a degree-two direction. So the degree-two sector of $L_1$ is unconstrained, and the property holds exactly when $L_1$ is non-negative there. The attractive potential grows with $d$ relative to the centrifugal term until, between $d=10$ and $d=11$, a negative eigenvalue appears.

**The failure certificate.** Integration by parts reduces $\int y^kQ'^2$, $\int y^kQ^{p+1}$ and the potential term to linear combinations of six moments $X_i=\int y^{2i}Q^2\,d\mu$ with coefficients rational in $d$. With an integer $4\times6$ matrix $B$ and weights that are non-negative exactly when $d\ge11$, an exact computation over $\mathbb Q(d)$ writes $-d(10^6F+3000M)-S$ as $\sum c_i(d)X_i$ where each $D\,c_i$ is a polynomial in $u=d-11$ with strictly positive coefficients (54 coefficients). Since $X_i>0$ and $S\ge0$, the bound follows for every real $d\ge11$; it uses neither uniqueness of $Q$ nor any numerical approximation of it. The certificate is checked three ways: by the main verifier, by an independent SymPy re-derivation from the raw integration-by-parts identities, and by a separate python-flint polynomial computation. Ball arithmetic confirms the failure independently for $d=11,\dots,16$ with different trial functions.

**The validity certificate.** The form splits into radial problems in each angular sector. Sturm–Picone counting bounds the dimension of the negative subspace by the number $k$ of zeros of the zero-energy solution; non-resonance ($\alpha(\infty)\ne0$) and the sign of a $k\times k$ Gram matrix of inverses then give positivity on the constrained subspace, and compactness gives a uniform $\delta$. For each $d$ the ground state is enclosed (a rational bracket for $Q_d(0)$, certified by an undershoot and an overshoot and identified with the ground state through Kwong's uniqueness theorem), the equations are integrated by validated Taylor models on $[0,R]$, and closed-form tail bounds cover $[R,\infty)$, all in Arb ball arithmetic with outward rounding. The certificate fails at $d=11$ in exactly one place: one zero in the unconstrained degree-two sector of $L_1$, as Theorem 2 requires.

**Dimensions five and six.** The Gram entries use inverses $u_j$ of $L_1$. In the energy space ($d\ge3$) $u_j$ must tend to $0$ at infinity, and the free radial solutions are $1$ and $r^{2-d}$. A Neumann condition at the edge of a finite box suppresses the $r^{2-d}$ component instead and, as the box grows, selects the solution tending to a nonzero constant. With that inverse an independent floating-point computation reproduces the values printed by Fibich, Merle and Raphaël and a Gram matrix with one negative direction ($n_-(M)=1$); with the correct, decaying inverse the certified matrix at $d=5$ has $n_-(M)=2$, so both radial negative directions of $L_1$ are controlled and the property holds.

## Evidence, assurance and limitations

- **Exact and computer-assisted parts.** Theorem 2 is proved by hand plus an exact rational-function certificate. Theorems 3–5 are computer-assisted: every quantity is enclosed in Arb ball arithmetic (python-flint 0.9.0) and every analytic lemma behind the code is proved in the paper's appendix.
- **Negative controls.** Each verifier must also reject deliberate failures: the failure certificate with a gap of $3/100$, or at $d=10$; and, for validity, six single-condition controls per dimension (removing each orthogonality condition in turn must give exactly the predicted pattern of failures), the full certificate at $d=11$, a dropped condition in Spectral Property 2 and each of the four conditions in $d=1$. No verifier uses `assert`, so the checks survive `python -O`.
- **Cross-checks.** A floating-point implementation written without access to the certificate code reproduces every zero count, every $\alpha(\infty)$ to the printed digits and the Gram matrices; a second, built on the closed form of $Q$, does the same for $d=1$. The certified Gram entries agree with the tables of Yang, Roudenko and Zhao to the digits they print (one $d=10$ entry differs by $5\cdot10^{-5}$ relative without changing any sign).
- **Review.** Three rounds of AI-assisted adversarial review by a model different from the one used for development, covering the failure proof, the certificate code and the analytic lemmas; every finding was applied. This is internal checking, not peer review.
- **Limitations.** For radial data the property extends at least to $d=11$; a floating-point scan, reported in the paper and shipped in the bundle, suggests that the radial form holds at $d=12$ and fails for $13\le d\le18$, and that the radial $|y|^2Q$ form holds up to $d=16$ and fails at $d=17,18$, but these thresholds are not certified. For $d\ge11$ only the hypothesis of the blow-up theorem is shown false; whether log–log blow-up still holds there by another route is open. No explicit value of $\delta$ is given.
- **Replay.** The release package was replayed once from a fresh read-only extraction (`verify.sh full`, CPython 3.13.5, one thread per process, four processes): every check printed its pass marker and every control behaved as expected. GitHub CI on Linux runs the quick mode. This is a producer replay, not an independent reproduction.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formally verified.

## Relationship to earlier work

Merle and Raphaël proved the log–log blow-up rate ([2004](https://doi.org/10.1007/s00222-003-0346-z), [2005](https://doi.org/10.4007/annals.2005.161.157)); in dimension $d\ge2$ their theorem is conditional on the spectral property, and for $d=1$ the property reduces to three scalar inequalities, which they checked numerically. [Fibich, Merle and Raphaël](https://doi.org/10.1016/j.physd.2006.06.010) gave floating-point evidence for $d=2,3,4$. [Yang, Roudenko and Zhao](https://doi.org/10.1088/1361-6544/aacc41) extended the computations to $d\le10$ and to radial data at $d=11,12$; they have precedence for the numerical conclusions, including the sufficiency of the original conditions in $d=5,6$. [Li and Yang](https://doi.org/10.1007/s00222-026-01419-3) record that even $d=2,3,4$ were confirmed only numerically. The reduction to sectors, zero counts and Gram matrices follows these papers; the new element is the rigorous proof, and the proof of failure for every $d\ge11$. Ground-state uniqueness is [Kwong's theorem](https://doi.org/10.1007/BF00251502), and the enclosures use [Arb](https://doi.org/10.1109/TC.2017.2690633).

**A later paper that uses the property (note added 25 December 2026).** Zexing Li's paper on mode stability for self-similar blow-up of the slightly mass-supercritical Schrödinger equation ([arXiv:2507.11259](https://arxiv.org/abs/2507.11259)) states its Theorems 1.1–1.3 for $1\le d\le10$ and relies on the coercivity of the two virial operators $L_1$ and $L_2$ (its Proposition 2.1(2)), which, in its own words, "is proven with numerical help". The operators, the six orthogonality conditions and the normalisations there are those of the spectral property as defined on this page, so Theorems 3 and 4 supply that input in each of those dimensions. The paper frozen with this release does not cite it. The companion paper ([arXiv:2507.11248](https://arxiv.org/abs/2507.11248)) does not use the property.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on dispersive equations and blow-up | Merle–Raphaël's log–log theorem and later results that assume the spectral property become unconditional for $2\le d\le10$; for $d\ge11$ the assumption is false and those results need a different route | Validity is computer-assisted; for $d\ge11$ only the hypothesis fails, not the blow-up conclusions |
| Authors of conditional theorems in general dimension | A precise statement of where the standard coercivity hypothesis can and cannot be assumed, including radial data at $d=11$ | The radial threshold above $d=11$ is a floating-point observation only |
| Computer-assisted proof community | An exact certificate valid for an infinite family of dimensions, and a complete enclosure of a linearised operator's constrained spectrum with closed-form tails | Ball arithmetic, not formal verification |

## Why the problem matters

Log–log blow-up is the stable, generic way solutions of the mass-critical NLS concentrate, and it is the basis of a long line of results on blow-up rates, profiles and stability. In dimension two and higher all of them inherit Merle and Raphaël's spectral hypothesis. Knowing exactly where it holds tells the field which of these results are now theorems and which rest on a false assumption, and the dimension-eleven failure shows the obstruction is structural: no choice of symmetry conditions can reach the degree-two sector.

## How to inspect or reproduce the recorded checks

Download `nls-spectral-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 nls-spectral-release.zip
mkdir nls-spectral
unzip -q nls-spectral-release.zip -d nls-spectral
cd nls-spectral
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The verifiers need Python with python-flint 0.9 or later and sympy (tested with CPython 3.13.5, python-flint 0.9.0 and sympy 1.14.0), checked before anything runs; numpy and scipy are needed only for the optional floating-point cross-checks. Each check runs in its own process with one thread. The quick mode takes a few minutes; the full mode takes about two hours with four processes. Every check must exit 0 and print its pass marker, and the $d=11$ run must also report the expected failure and the radial result. `CLAIM_BINDING.md` maps each statement and lemma to its proof, verifier and command, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Certify the radial threshold above $d=11$ in both forms.
- Decide whether log–log blow-up still holds for $d\ge11$ with a different functional or more modulation parameters; any rescue needs at least $(d-1)(d+2)/2$ further degree-two conditions.
- Make the coercivity constant $\delta$ explicit for $d\le10$.
- Have a specialist check the analytic lemmas and the certificates, and formalise the failure certificate, which is exact.

## What is in the evidence package

- `paper/nls-spectral.pdf` and `paper/nls-spectral.tex`: the 11-page paper with the proofs, and its source.
- `verify.sh`, `failure/`, `validity/`: the failure certificate with its two independent exact re-derivations and ball-arithmetic confirmation, the validity verifiers with their inputs for $d=1,\dots,11$, the proofs of the analytic lemmas matched to the code, and reference logs.
- `xcheck/`: two independent floating-point implementations and the radial scan (not certificates).
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`: statements mapped to proofs and verifiers, a guide for automated readers, the dated prior-art and limitation records, and the tested environment.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSES`: release records and licences (text and data CC0-1.0, code MIT).
