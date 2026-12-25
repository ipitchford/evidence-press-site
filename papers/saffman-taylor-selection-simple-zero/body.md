## Summary

**The question.** Push air into a thin layer of oil between two glass plates, a Hele-Shaw cell, and the air advances as one rounded finger. Experiments since Saffman and Taylor (1958) show that the finger grows to about half the width of the channel. Without surface tension, the equations allow a finger of any width. Selection theory says that a small surface tension $\epsilon$ leaves only special widths, and which ones survive depends on whether an exponentially small quantity, a Stokes multiplier, vanishes. The multiplier belongs to Combescot's inner equation

$$y\,(y\,G')'+G^{-2}=y^2+C,$$

and is a function of the one parameter $C$, or $a=2^{1/3}C$ in the variable of Xie and Tanveer. Formal asymptotics and numerical work in the 1980s located its zeros; the zero near $C=0.8158$ ($a=1.0278$) corresponds to the narrowest finger the theory selects. In 2003 Xie and Tanveer turned the selection argument into a theorem with one numerical input: that the zeros of the multiplier are isolated and simple at the computed values. Their paper notes that a rigorous confirmation had yet to be carried out for this problem.

**The answer.** On $0\le C\le1$ the Stokes multiplier $S(C)$ has exactly one zero $C_0$, with

$$\frac{13686713}{2^{24}}<C_0<\frac{13686783}{2^{24}},$$

that is $0.8157916\ldots<C_0<0.8157958\ldots$, a bracket of width $4.2\times10^{-6}$. $S$ is negative below $C_0$ and positive above it, and $dS/dC(C_0)>0$: the zero is simple. In the variable $a$, the multiplier $\tilde S$ of the 2003 paper has exactly one zero $a_0$ in $[0,2^{1/3}]$, with $1.027833092961<a_0<1.027838349763$, and it is simple. This supplies the Stokes-multiplier hypothesis of Theorem 1.11(1) of the 2003 paper for the branch with leading coefficient $a_0$, and its nonvanishing hypothesis in Theorem 1.11(2) for the other $a$ in $[0,2^{1/3}]$. Every other hypothesis of that theorem, and every existence or nonexistence conclusion it draws, remain as stated there.

**How the proof works.** The proof has two parts. A sector lemma with explicit constants, proved by a contraction in a weighted norm, gives the decaying solution $G_0(y;C)$ in a sector of the complex $y$-plane, with a certified bound on its distance from a truncated asymptotic series at the point $y_0=14e^{i\pi/3}$. Ball arithmetic, which rounds every result outwards, then integrates the equation and its derivatives in $C$ from $y_0$ along the ray $\arg y=\pi/3$ to $|y|=4$ and along the arc $|y|=4$ to the real point $y=4$, for every real $C$ in $[0,1]$. On the real axis beyond $y=3.9$ the sign of $\operatorname{Im}G_0(y;C)$ is the sign of $S(C)$, and at a zero of $S$ the sign of $\operatorname{Im}\partial_CG_0$ is the sign of $S'$. Three signs at $y=4$ therefore decide the count and the simplicity: $\operatorname{Im}G_0(4;C)<0$ on $[0,c_-]$, $\operatorname{Im}G_0(4;C)>0$ on $[c_+,1]$, and $\operatorname{Im}\partial_CG_0(4;C)>0$ on $[c_-,c_+]$.

**What is known and what is new.** A 2004 report by Liu and Tanveer states that the multiplier vanishes for some $C$ between $0.81$ and $0.82$; Chapter 4 of Rosenblatt's 2013 thesis states that it vanishes for some $C$ in $[0.65,1]$. Neither states that the zero there is the only one, or that it is simple. The bracket proved here lies inside both intervals. New here are uniqueness on $[0,1]$, simplicity, the bracket of width $4.2\times10^{-6}$, and a method that bounds the solution itself and integrates it to the real axis in ball arithmetic. Dated literature searches of limited scope on 25 December 2026, with a re-screen before release, found no other statement that this zero is unique or simple and no other enclosure of it. The searches are not a proof of novelty, and no priority is claimed.

**Status.** A computer-assisted proof. AI-assisted: the mathematics, the programs and the text were produced with AI assistance; every check was internal (AI-model passes, which are not independent human checks); not peer reviewed; not formalised in a proof assistant.

## Summary for specialists

Setting: Combescot's inner equation (E), $y(yG')'+G^{-2}=y^2+C$, which is (1.20) of Xie and Tanveer (2003) with $C=2^{-1/3}a$. The finger width $\lambda$ is related to $a$ by their (1.23),

$$a=\frac{2\lambda-1}{1-\lambda}\,\epsilon^{-4/3}.$$

$G_0(y;C)$ is the solution with $G_0\sim1/y$ on a sector domain $D$. With $\eta=\tfrac{2\sqrt2}{3}y^{3/2}$ and $\psi=yG-1$, the variables of the 2003 paper, the multiplier $S(C)$ is defined by $\operatorname{Im}\psi_0=S(C)\,d_1$ on the real axis, where $d_1$ is a positive solution of the linearised equation (Theorem 6); the multiplier of the 2003 paper is $\tilde S(a)=2^{1/4}3^{-1/6}S(2^{-1/3}a)$.

The claims, as numbered in the paper's Table 1:

- **R1.** $G_0$ exists and is analytic in $(y,C)$ on a sector domain $D\supseteq\{|y|\ge3.9,\ 0\le\arg y\le\pi/3+1/5\}$, for $|C-\tfrac12|<\tfrac{11}{20}$, with $|G_0-G_{11}|\le7310\,|y|^{-10.5}$ (Theorems 1 and 2; constants computed in ball arithmetic).
- **R2.** $G_0$ is the solution of Theorem 4.2 of the 2003 paper, read through its (4.16) (Theorem 3, using that paper's Lemma 4.6).
- **R3.** At $y_0=14e^{i\pi/3}$: $|G_0-G_{75}|\le7.41\times10^{-23}$ and $|y\partial_y(G_0-G_{75})|\le5.58\times10^{-21}$ (Theorem 4).
- **R4.** For real $y\ge3.9$: $\operatorname{Re}G_0>0$, and $\operatorname{Im}G_0(y;C)=S(C)\,d_1(y;C)/y$ with $d_1>0$; $S$ is analytic in $C$; at a zero $C_0$ of $S$, $y\,\operatorname{Im}\partial_CG_0(y;C_0)=S'(C_0)\,d_1(y;C_0)$ (Theorems 5 and 6).
- **R5. Main Theorem** (computer-assisted). $S$ has exactly one zero $C_0$ in $[0,1]$; $c_-<C_0<c_+$ with $c_-=13686713/2^{24}$ and $c_+=13686783/2^{24}$; $S<0$ on $[0,C_0)$ and $S>0$ on $(C_0,1]$; $S'(C_0)>0$. Moreover $\operatorname{Im}\partial_CG_0(4;C)>0$ for every $C\in[0,1]$, a statement about $G_0$ at $y=4$, not about $S'$ away from $C_0$.
- **R6.** Conditional consequence: the Stokes-multiplier hypotheses of Theorem 1.11(1) at $a_0$, and of Theorem 1.11(2) for the other $a\in[0,2^{1/3}]$; the remaining hypotheses and conclusions are those of the 2003 paper.
- **E1.** Consistency evidence, not proof: a second integration path, a variant run, 367 comparisons with a separately written floating-point integrator and 12 refusal tests agree with the certified sets.

## Technical account

**The sector lemma** (Section 4 of the paper). Write $G=\sum_{k\ge1}g_k(C)\,y^{-k}$ for the formal solution; the coefficients $g_k$ are polynomials in $C$ with rational coefficients ($g_1=1$, $g_2=0$, $g_3=-C/2$, $g_4=\tfrac12$, …), and $G_N$ is the truncation after $N$ terms. In the variable $\eta$ the remainder $e$ of the truncated series solves a fixed-point equation built from the inverse of the linear operator along vertical lines. Theorem 1 proves, under a hypothesis $H(N,R_1,\tau,\gamma)$ whose inequalities are evaluated in 256-bit ball arithmetic, that the equation has exactly one solution in a weighted space, with explicit bounds; Theorem 2 gives uniqueness in an integrable class; Theorem 3 identifies $G_0$ with the solution of the 2003 paper; Theorem 4 gives the start enclosures R3 on the ray $\arg y=\pi/3$; Theorem 5 bounds $G_0$ and $\partial_CG_0$ on the real axis for $y\ge3.9$. The lemma script evaluates formulas proved in the text; it does not prove them. Its negative control, the radius $R_1=37/10$ in place of $3.9$, must fail, and does.

**The real-axis criterion** (Theorem 6). For real $C$ and real $y\ge3.9$, $\operatorname{Im}G_0(y;C)=S(C)\,d_1(y;C)/y$ with $d_1>0$. The positivity of $d_1$ comes from a Sturm-type argument: after the substitution $t=\ln y$ the function $z=d_1e^{-t}$ solves $z_{tt}=\mathfrak qz$ with $\mathfrak q=2\operatorname{Re}G_0/|G_0|^4>0$, and a bounded solution of such an equation with one zero vanishes identically. Differentiating in $C$ at a zero $C_0$ of $S$ gives $y\,\operatorname{Im}\partial_CG_0(y;C_0)=S'(C_0)\,d_1(y;C_0)$.

**What an integration must certify** (Theorem 7). With $s=\ln y$, the equation and its $C$-derivative $H=\partial_CG$ form a system for $(G,P,H,K)$, $P=y\partial_yG$, $K=y\partial_yH$. If a validated integration of that system, started anywhere in a ball of radius $\rho$ about the truncated series at $y_0$, proves (I1) $\operatorname{Im}G(4;C)<0$ on $[0,c_-]$, (I2) $\operatorname{Im}G(4;C)>0$ on $[c_+,1]$ and (I3) $\operatorname{Im}H(4;C)>0$ on $[c_-,c_+]$, then $S$ has exactly one zero in $[0,1]$, it lies in $(c_-,c_+)$, and $S'(C_0)>0$.

**The start hypothesis.** The integration assumes $H_{\mathrm{int}}$: at $y_0$, for every real $C\in[0,1]$, the $C$-derivatives of order $j\le4$ of $E=G-G_{75}$ and of $y\partial_yE$ are bounded by $j!\,\rho\,r_J^{-j}$, with $\rho=10^{-13}$ and $r_J=1/40$. Theorem 4 bounds $E$ by $5.58\times10^{-21}$ on the parameter disc $|C-\tfrac12|\le\tfrac{11}{20}$, and Cauchy's estimate on circles of radius $r<1/20$, letting $r\to1/20$, gives $H_{\mathrm{int}}$ with a margin above $10^7$ at $j=0$.

**The validated integration** (Section 5). The integrator uses Arb ball arithmetic through python-flint 0.9.0 at 192 bits. For each $C$-interval it carries jets of order 4 in $C$. Each step encloses the solution on a disc by the complex Picard theorem, takes Taylor polynomials of degree 39 in the step with a Cauchy remainder, and updates each jet level by an affine (Lohner-type) form; floating point chooses the step sizes and bases, which then enter the ball arithmetic as exact numbers. At $y=4$, Taylor's formula with the integral remainder turns the jets into enclosures valid for every real $C$ in the interval, evaluated on 64 closed pieces (4096 near the zero). $[0,1]$ is tiled by 34 intervals with dyadic end points. The run takes 34 integrations of 569 to 574 steps, about 290 CPU-seconds, no retry, and prints:

- $\operatorname{Im}G(4;C)<0$ for $C\in[0,c_-]$ and $\operatorname{Im}G(4;C)>0$ for $C\in[c_+,1]$, with $c_+-c_-=4.172\times10^{-6}$;
- $\operatorname{Im}\partial_CG(4;C)\ge9.29760475\times10^{-5}$ on $[3341/4096,\,1671/2048]$, which contains $[c_-,c_+]$;
- $\operatorname{Im}\partial_CG(4;C)\ge6.29754969\times10^{-5}$ for every $C\in[0,1]$;
- $\operatorname{Re}G>0$ on every disc of the path, and 0 undecided comparisons; `RESULT: PASS`.

Three safeguards are part of the final code: a step of nominal length is taken only when it is certified to stay inside the segment; the refinement of the bracket refuses unless the pieces it reports are exactly those evaluated; and the series self-check proves its identity in $\mathbb Q[C]$ by evaluation at enough points, with a test that it rejects perturbed series.

**The consequence** (Section 6). With Theorem 3 and Theorem 6(b), the Main Theorem supplies, for the one zero $a_0=2^{1/3}C_0$ and nothing beyond it: (i) $\tilde S(a_0)=0$ and $\tilde S'(a_0)\ne0$, the hypothesis of Theorem 4.22 and of Theorem 1.11(1) of the 2003 paper, which that paper takes from the numerical computations it cites; (ii) its relation (4.43) at every real $\rho_0\ge7.2615$; (iii) $\tilde S(a)\ne0$ for every other $a\in[0,2^{1/3}]$, the hypothesis of Theorem 1.11(2) on that range. When all the remaining hypotheses of the 2003 paper are imposed as stated there, its Theorem 1.11(1) gives the existence and width-asymptotic conclusion stated there for the branch with leading coefficient $a_0$, and its Theorem 1.11(2) gives its nonexistence conclusion for the other parameters in $[0,2^{1/3}]$. Nothing here re-proves or checks those conclusions, and no bound is supplied for how small $\epsilon$ must be.

**The dictionary with the 2003 paper** (Appendix A). The author copy of the 2003 paper was used. Four printed formulas differ from what its equations (1.20) and (1.26) give: (1.27) and (4.12) print the coefficient $2a$ where (4.16), (4.10) and the change of variables give $2^{2/3}a$; (1.28) prints a leading term of $\psi$ that differs in sign and coefficient from the one the equation gives; the displayed expansion on its p. 10 prints a coefficient of $y^{-5}$ that differs from the recurrence value $3C^2/8$; and the sector printed in (1.21) differs from those of (1.28), Theorem 1.9(1) and Theorem 4.2. None of them affects the results; the identification uses $C=2^{-1/3}a$, as (1.20) dictates.

## Evidence, assurance and limitations

- **Proof.** Theorems 1 to 7 are proved in the paper, with constants computed in ball arithmetic. The Main Theorem is computer-assisted: it rests on the validated integration and on Theorems 6 and 7.
- **Trusted inputs.**
  - python-flint 0.9.0 (Arb ball arithmetic in FLINT 3.6.0, including its elementary functions);
  - the Python 3.13.5 interpreter with its fractions and decimal modules, and the scripts as written;
  - mpmath and SymPy enter only the floating-point checks and the figure, not the proof;
  - from the 2003 paper: the existence statement of its Lemma 4.6 (for the identification, Theorem 3), and, for the conditional consequence only, its Theorems 2.53, 4.9, 4.18, 4.22 and 1.11 and its Lemma 4.21, used as stated with all their hypotheses.
  - A bundled script tests 20 properties of python-flint that the integrator relies on.
- **Implementation status.** The lemma's constants have one ball-arithmetic implementation (a separately written floating-point check agrees); the validated integration has one implementation, tested against a separately written floating-point integrator and by refusal tests.
- **Consistency evidence, which is not part of the proof.**
  - *Second path.* The same integrator along the ray to $|y|=6$, the arc $|y|=6$ and the real segment from 6 to 4, with $\rho=10^{-17}$, closes with a narrower bracket inside $(c_-,c_+)$, and its enclosures are compatible with those of the main run (exact rational comparison).
  - *Variant run.* The main path with other settings (jet order 5, Taylor order 48, 256 bits, a smaller step factor) gives a bracket containing $(c_-,c_+)$ and compatible enclosures.
  - *Reference integrations.* A separate floating-point integrator (variable $y$, its own series code, 256-bit arithmetic) was started from perturbed data inside the hypothesis set. Four tests make 367 comparisons with the certified sets; no value fell outside, and the largest ratio of distance to radius is 0.988, so the tests come close to the boundary of the certified sets.
  - *Refusals.* Twelve deliberately bad configurations (start radii from $10^{-6}$ to $10^{-1}$, data near $G=0$, data on a branch-point solution, a $C$-interval that is too wide) are all refused; the main configuration with $\rho=10^{-3}$ aborts.
  - *Floating-point checks.* A separately written 60-digit computation gives $\operatorname{Im}G_0(4;0)=-1.51853\times10^{-4}$, $\operatorname{Im}G_0(4;1)=1.42885\times10^{-5}$ and a zero at $0.8157937534$ with slope $9.3007\times10^{-5}$, inside the certified sets. A floating-point check of the lemma's bounds against direct numerical solutions (193 comparisons) found every bound satisfied.
- **Scope.** Real $C$ on $0\le C\le1$, that is $0\le a\le2^{1/3}\approx1.2599$. $dS/dC>0$ is proved at $C_0$ only. The consequence for the 2003 theorem is conditional on all its other hypotheses.
- **Not claimed.** Anything for $C$ outside $[0,1]$, including the higher zeros $a=3.7168$ and $7.0934$ ($C\approx2.950$ and $5.630$) quoted in the 2003 paper; any bound on the surface tension; any other hypothesis, step or conclusion of the 2003 paper; finger selection as such; uniqueness of $G_0$ in the class "$\psi\to0$ without rate" of the 2003 paper's Theorem 4.2; formal verification; priority.
- **The source paper.** The author copy of the 2003 paper was used; its page and equation numbers refer to that copy, and the journal version was not compared. Numerical values from the 1980s literature are quoted as the 2003 paper quotes them; none is used in a proof.
- **Review.** Internal AI-model passes during the work, including line-by-line readings and adversarial reviews of the lemma and the integration code, and a final adversarial review of the whole paper with the lemma script on 25 December 2026 that raised 11 points; ten were applied, some in a modified form, and one, about the code, was found not to apply. The changes made in answer to that review were not reviewed again.
- **Status.** AI-assisted: the mathematics, the programs and the text were produced with AI assistance; every check was internal (AI-model passes, which are not independent human checks); not peer reviewed; not formalised in a proof assistant.
- **Replay.** The frozen package was replayed once from a fresh extraction with `./run.sh full` before the release was assembled: all 14 steps ended with the expected exit status (the two negative controls with exit 1), and the comparator printed `compared 14 file(s); mismatches: 0` and `COMPARISON: PASS`. It took 354.7 s of wall time and 352.0 s of user CPU, of which the main cover of $[0,1]$ took 318 s, with at most 32.5 MB of memory (Python 3.13.5, python-flint 0.9.0, on macOS, Apple M2, while other jobs were running; `REPLAY_RECEIPT.md`). The research CI of the repository checks `SHA256SUMS` and runs `./run.sh quick` on Linux (Python 3.13) at every push; it passed on the released commit.
- **How outputs are compared.** `verify_compare.py` compares every output line with its reference exactly, character for character, after masking only CPU-time fields. Labels, run parameters, thresholds, interval end points and inequality statements are never masked or compared with a tolerance. Its self-test writes eight doctored outputs, among them a derivative threshold lowered by one unit in its last digit and a bracket end point moved by one unit, and requires each to be rejected, while a change of CPU time alone must be accepted.

## Relationship to earlier work

Saffman and Taylor (1958) found the family of finger shapes without surface tension, one for every width, and observed fingers of about half the channel width. The selection mechanism through an exponentially small term was developed by formal asymptotics and numerical computation in the 1980s, which located the zeros of the multiplier; the 2003 paper quotes values from Combescot et al. (1986, 1988), Tanveer (1987), Dorsey and Martin (1987) and Chapman (1999). Xie and Tanveer (2003, *Arch. Ration. Mech. Anal.* 166, 219–286) proved the selection theorem, taking the isolation and simplicity of the zeros from those computations; this release supplies that input for the zero near $C=0.8158$ and keeps every other part of their theorem as stated there.

Liu and Tanveer (2004), in the report of the Ohio State VIGRE working group on exponential asymptotics, state a zero for $C$ between $0.81$ and $0.82$. Their argument uses limits of the normalised series coefficients, a criterion attributed to Combescot et al., and values printed with tolerances $\pm0.001$; with those tolerances the printed figures do not by themselves determine the two signs, and the report prints no further digits. Rosenblatt's 2013 thesis extends that approach and states a zero in $[0.65,1]$; its Remark 4.2.5 states that uniqueness would follow from a convergence statement for the derivative, a step not carried out there. The bracket proved here lies inside both intervals.

The method is related in spirit to computer-assisted evaluations of Stokes constants for inner equations by Baldomá, Capiński, Guardia and Seara (2023) and by Baldomá, Capiński, Giralt and Guardia (2025), which treat parameter-free constants whose nonvanishing is at issue; here the quantity depends on a parameter, and the conclusions concern a zero, its uniqueness and its simplicity. Costin, Costin and Kohut (2004) give bounds implying nonvanishing of Stokes constants for a parameter-free equation arising in fingers below half the channel width. The Muskat-bubble preprint of Baroncini, García and García-Juárez (arXiv:2612.22766) describes the finger results of the 2003 paper as conditional on the existence of the selection parameter.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Applied mathematicians working on viscous fingering and selection | A proved statement of the numerical hypothesis of the 2003 selection theorem for the narrowest finger, with a bracket of width $4.2\times10^{-6}$ | Only $0\le C\le1$; the theorem's other hypotheses and its conclusions remain as stated there, and no bound on the surface tension is given |
| Analysts working on exponential asymptotics and Stokes phenomena | A worked route from an inner equation to a certified parameter-dependent Stokes multiplier: a sector lemma with explicit constants, then validated integration to a real-axis sign criterion | The integration has one implementation; the code is not formally verified |
| Developers of computer-assisted proofs | A ball-arithmetic integration of an equation with its parameter jets, with a refusal suite, compatibility checks between differently configured runs and an exact comparator | Arb and python-flint are trusted inputs; the floating-point checks are evidence, not proof |
| Physicists using the Saffman–Taylor problem as a model | A proof that on $0\le C\le1$ the multiplier crosses zero exactly once, near $a=1.0278$, with positive slope | The release does not prove finger selection as such or which width a given experiment selects |

## Why the problem matters

The Saffman–Taylor finger is a standard example of selection by a singular perturbation: a continuous family of solutions without surface tension, and a discrete set with it, fixed by an exponentially small term. The 2003 theorem made the selection rigorous apart from one numerical input, the isolation and simplicity of the zeros of the Stokes multiplier. That input is the kind of statement that floating-point computation suggests but cannot prove, because a zero that is nearly double, or a second zero close to it, would change the conclusion. This release proves the statement for the zero that corresponds to the narrowest finger, on $0\le C\le1$, by a method that encloses the solution itself rather than the asymptotics of its coefficients. The same two-part method, a quantitative sector lemma followed by validated integration to a sign criterion, applies in principle to the higher zeros and to other inner equations with a parameter.

## How to inspect or reproduce the recorded checks

Download `saffman-taylor-selection-simple-zero-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25627816](https://doi.org/10.5281/zenodo.25627816)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 saffman-taylor-selection-simple-zero-release.zip
mkdir saffman-taylor-selection-simple-zero
unzip -q saffman-taylor-selection-simple-zero-release.zip -d saffman-taylor-selection-simple-zero
cd saffman-taylor-selection-simple-zero
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PY=python3.13 OUT=../replay-quick ./run.sh quick
PY=python3.13 OUT=../replay-full ./run.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0, mpmath 1.3.0 and SymPy 1.14.0 (tested with CPython 3.13.5 on macOS and CPython 3.13.18 on Linux). `run.sh` sets every thread count to 1, runs one step at a time, writes only to the new folder `OUT`, and exits 0 only when every step ends with its expected exit status and every output agrees with its reference.

- `./run.sh quick`, about one CPU-minute: the lemma's constants and their negative control, the ball-arithmetic semantics test, the series fingerprint, cross-check and identity test, the integration on $[13/16,27/32]$, which contains the zero, the negative control of the integration, the refusal tests and the comparator's own controls. It prints `compared 10 file(s); mismatches: 0`.
- `./run.sh full`, six to eight CPU-minutes: adds the integration over $[0,1]$, the certificate of the Main Theorem (`RESULT: PASS`), the outward-rounded bracket in $a$, and the compatibility checks against the stored consistency runs. It prints `compared 14 file(s); mismatches: 0`.
- `./run.sh extra`, about 27 CPU-minutes: reruns the consistency evidence, which is not part of the proof.
- `./run.sh figure`, about 4 CPU-minutes: recomputes the floating-point curve of the paper's figure (needs matplotlib 3.10.8).

The main command is `st_cover2.py --R1 4 --R0 14 --N 75 --rho 1e-13 --rC 1/40 --m 4 --n 40 --k0 5` (the option `--rC` is the jet radius $r_J$).

## The most valuable next projects

- The higher zeros $a=3.7168$ and $7.0934$ quoted in the 2003 paper: a larger parameter disc for the lemma and longer integrations.
- An explicit bound on how small the surface tension must be in the 2003 theorem.
- Uniqueness of $G_0$ in the class "$\psi\to0$ without rate" of the 2003 paper's Theorem 4.2.
- A second, separately written implementation of the validated integration, ideally on another ball-arithmetic library, and a formal verification of the sector lemma.
- A comparison of the dictionary in Appendix A with the journal version of the 2003 paper.
- A specialist check of the sector lemma and of the integration code.

## What is in the evidence package

- `paper/saffman-taylor-selection-simple-zero.pdf`, `paper/main.tex` and `paper/figure_ImG4.pdf`: the 15-page paper, its source and its figure.
- `code/lemma/`: `lemma_constants.py` and `stlib.py`, the lemma's constants in ball arithmetic; `sanity_check.py` and `independent_lemma_check.py`, floating-point checks that are not proof.
- `code/integration/`: `st_cert2.py` and `st_cover2.py`, the certificate; the series fingerprint, identity test and cross-check; the ball-arithmetic semantics test; the bracket in $a$; the compatibility checks; the refusal tests; and `soundness_test.py` and `indep.py`, the separate floating-point integrator, which is not proof.
- `code/figure/make_figure.py`: the floating-point curve of the figure, which is not proof.
- `expected/`: one reference output for every step of every mode, and the comparator's controls.
- `run.sh` and `verify_compare.py`: the replay and the exact comparison.
- `README.md`, `CLAIM_BINDING.md`, `STATUS.md`, `ENVIRONMENT.md`, `PROVENANCE.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`: the claims and how to replay them; claims mapped to scripts and output lines; status and limitations; the tested environment; the provenance of the files; a guide for automated readers; the machine-readable research record, including the re-screen before release; and the release replay.
- `requirements.txt`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/`: the pinned packages, release records, the research CI and the licences. Everything, the programs included, is dedicated to the public domain under CC0 1.0; the fonts embedded in the PDFs keep their own licences.
