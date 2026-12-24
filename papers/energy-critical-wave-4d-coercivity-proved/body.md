## Summary

**The question.** The focusing energy-critical wave equation $\partial_t^2u-\Delta u-u^3=0$ in four space dimensions has an explicit ground state, $Q(r)=(1+r^2/8)^{-1}$. Hillairet and Raphaël (2012) constructed smooth solutions that blow up in finite time by concentrating a copy of $Q$ (type II blow-up), and Collot and Li (2026) constructed solutions that blow up by the simultaneous collapse of two moving solitons. Both energy methods need a quadratic form to be coercive, and both reduce that to spectral facts about one linear operator built from $Q$: how many negative directions it has, that it has no zero-energy resonance, and the signs of a few integrals involving its inverse. The functions involved have no closed form, and in both papers these facts rest on numerical checks. Do the facts hold?

**The answer.** Yes. Hillairet and Raphaël's three facts hold: the radial index of their operator is exactly two, it has no zero-energy resonance, and their $2\times2$ matrix is negative definite, with determinant $1577.8125648\pm3.32\cdot10^{-8}$; so their Lemma 4.7 holds. Collot and Li's Lemma A.3 holds at $\delta=0.1$: indices $2$, $1$, $0$ in the spherical classes $l=0$, $1$, $\ge2$, trivial kernels, and both of their sign conditions. The same statements hold for every $\delta$ between $0$ and $0.1$. The proofs are computer-assisted, in ball (midpoint–radius interval) arithmetic, with written proofs of every analytic step. Three published theorems rest on these statements: Hillairet–Raphaël Theorem 1.1 and Collot–Li Theorems 1.1 and 1.2. Only the numerical steps are certified; the rest of both papers was not re-checked.

**What is new and what is known.** The spectral statements and their numerical evidence are due to Hillairet and Raphaël and to Collot and Li, who formulated the $\delta=0.1$ lemma; the new element is the proof. A literature search of limited scope dated 24 December 2026 (the 106 works that OpenAlex returns as citing Hillairet–Raphaël, the citations recorded by Semantic Scholar, OpenAlex text searches, 94 related arXiv papers and two seminar notes, in each of which every citation of Hillairet–Raphaël was read, the Hexagon and Zenodo repositories, GitHub code search and six web searches) found no proof of these statements that avoids the numerical step. No priority is claimed.

**Status.** Computer-assisted (ball arithmetic with python-flint 0.9.0). AI-assisted and internally checked: three rounds of AI-assisted adversarial review on 24 December 2026, the last returning PASS, with every finding addressed, and an independent AI-assisted audit; five negative controls and a floating-point cross-check. Not peer reviewed; not formally verified.

## Summary for specialists

Write $V=3Q^2$ and, for $\delta\ge0$,

$$V_\delta=Q^2(18Q-12-\delta),$$

$$B_\delta=-\Delta+V_\delta .$$

Then $B_0=-\Delta+2V+\tfrac32rV'$ is the operator $B$ of Hillairet and Raphaël, and $B_{0.1}$ is the operator of Collot and Li's Lemma A.3; $B_{\delta,l}$ is its restriction to the spherical class $l$. Let $H=-\Delta-3Q^2$, with radial ground state $H\psi=-\zeta\psi$ normalised by $\psi(0)=1$, $\psi>0$, and let $\Phi=(2-\tfrac34r^2)Q^3$ and $\Psi_0=-rQ^3$. Pairings are $(f,g)=\int_0^\infty fg\,r^3\,dr$. The matrix $M_\delta$ has entries $a_{11}=(B_\delta^{-1}\psi,\psi)$, $a_{12}=(B_\delta^{-1}\Phi,\psi)$ and $a_{22}=(B_\delta^{-1}\Phi,\Phi)$, and $b_\delta=(B_{\delta,1}^{-1}\Psi_0,\Psi_0)$ is the scalar in the class $l=1$. The index of $B_{\delta,l}$ is the largest dimension of a subspace of $\dot H^1$ in that class on which its quadratic form is negative definite.

**Theorem A ($\delta=0$; Hillairet–Raphaël, Appendix B).** (1) The index of $B$ on radial $\dot H^1$ is exactly $2$ (their Lemma B.1 needs "at most $2$"). (2) The regular solution $U$ of $BU=0$, $U(0)=1$, has exactly two zeros in $(0,\infty)$, and $\lim_{r\to\infty}U(r)=0.32101180303491563\ldots>0$: $B$ has no zero-energy resonance. (3) With $\psi(0)=1$: $a_{11}=-4.6050730770\pm2.00\cdot10^{-11}$, $a_{12}=-32.654944823\pm1.68\cdot10^{-10}$, $a_{22}=-574.1837191274229778192\pm2.57\cdot10^{-20}$ and $\det M_0=1577.8125648\pm3.32\cdot10^{-8}$. Hence their condition (B.6) holds, $M_0$ is negative definite, and their Lemma 4.7 holds: with

$$q(\eta)=\int|\nabla\eta|^2+\int W\eta^2,$$

where $W=2V+\tfrac32\,y\cdot\nabla V$, there is $c_0>0$ such that

$$q(\eta)\ge c_0\|\eta\|^2-c_0^{-1}P(\eta)$$

for every radial $\eta\in\dot H^1(\mathbb{R}^4)$, where $\|\eta\|^2=\int|\nabla\eta|^2$ and $P(\eta)=(\eta,\psi)^2+(\eta,\Phi)^2$.

**Theorem B ($\delta=0.1$; Collot–Li, Lemma A.3).** (1) The index of $B_{0.1,l}$ is $2$, $1$, $0$ for $l=0$, $l=1$, $l\ge2$, and every kernel is trivial. (2) $a_{11}=-4.1975882788\pm3.10\cdot10^{-11}$, $a_{12}=-29.358573330\pm4.18\cdot10^{-10}$, $a_{22}=-531.4835619762162432111\pm3.87\cdot10^{-20}$ and $\det M_{0.1}=1369.0233421\pm6.29\cdot10^{-8}>0$, which is their (A.27). (3) $b_{0.1}=-24.05384388393319241265\pm4.48\cdot10^{-21}<0$, which is their (A.28). Hence $(B_{0.1}f,f)\ge0$ for every $f\in\dot H^1(\mathbb{R}^4)$ orthogonal to $\psi$ and to $\Phi_j$, $0\le j\le4$, where $\Phi_0=\Phi$ and $\Phi_j=\Psi_0\,x_j/|x|$: the statement from which Collot and Li derive their Corollary A.4.

**Theorem C (uniformity).** For every $\delta\in[0,0.1]$ the indices are $2$, $1$, $0$ for $l=0$, $1$, $\ge2$, every kernel is trivial, $M_\delta$ is negative definite and $b_\delta<0$.

**Consequences.** Three published theorems rest on these statements. In each case only the numerical step is certified here; the rest of the paper's argument is cited and was not re-checked.

- *Hillairet–Raphaël, Theorem 1.1* (smooth type II blow-up for radial data), through their Lemma 4.7: Theorem A replaces the numerical step of their Appendix B (fact (ii), Lemma B.2 and the final zero count of Lemma B.1) by a proof and gives Lemma 4.7. Their steps after Lemma 4.7 were not re-checked.
- *Collot–Li, Theorem 1.2* (blow-up by two collapsing solitons), through their Lemma A.3 and Corollary A.4: Theorem B replaces the numerical proof of Lemma A.3 by a proof. Their passage from non-negativity to their (A.32), and the rest of their argument, were not re-checked.
- *Collot–Li, Theorem 1.1* (smooth type II solutions concentrating a Lorentz-boosted travelling wave, which they attribute to Hillairet and Raphaël): its proof applies a Lorentz transformation to the solution of Hillairet–Raphaël Theorem 1.1, so it rests on that theorem and, through it, on Lemma 4.7. The rest of the argument was not re-checked.

A search of the works that cite Hillairet–Raphaël found no other result whose proof uses these statements (`DOWNSTREAM.md`).

**Comparison with the printed values (comparison only; no theorem depends on it).** Every sign and inequality that the two papers take from their numerical checks is confirmed. With $\psi(0)=1$, the normalisation of Hillairet and Raphaël's figures, their printed $a_{12}$ is within its stated error bar in absolute value but has the opposite sign, which on the paper's reading of their Figures 3 and 5 is a slip, and their other three printed values lie outside the stated error bars. Collot and Li's $a_{11}$, $a_{12}$ and $a_{22}$ agree with every printed digit; their determinant and their (A.28) scalar differ by one unit in the last printed digit; and their fitted asymptotic constants differ by $4.10$ ($c_4$) and $0.16$ ($c_2$), which enter only finite-radius tail corrections. None of this affects either paper's argument. Section 4.1 of the paper gives the details.

**Not claimed.** A re-check of the rest of either paper; explicit coercivity constants; a new proof that $-\zeta$ is the only non-positive radial eigenvalue of $H$ (taken from Hillairet–Raphaël (1.14)); direct enclosures for $l\ge3$ or for $\delta$ strictly between $0$ and $0.1$ (these follow from monotonicity lemmas); a formalisation in a proof assistant; priority.

## Technical account

**Series with certified tails.** In the variable $s=Q(r)=8/(8+r^2)\in(0,1]$, the radial equations of each spherical class (with $v=r^lw$) have polynomial coefficients. Near $r=0$ the solutions are power series in $\tau=1-s$; near $r=\infty$ they are Frobenius series in $s$, with logarithmic terms where the exponents differ by an integer. The two representations are joined at $s=1/8$. Each series is stored as Arb balls for its first coefficients together with a majorant $|c_n|\le M(n+1)^k\rho^{-n}$ for the rest, and all majorants come from one induction, so every value, derivative and tail is enclosed rigorously.

**Zero energy and the inverses.** The regular zero-energy solution $\varphi_l$ of $B_{\delta,l}$ is enclosed on the whole half-line. Its zeros are isolated and counted rigorously, and its limit $\alpha_l$ at infinity is enclosed and nonzero, which excludes a resonance. The functions $B_\delta^{-1}\Phi$ and $B_{\delta,1}^{-1}\Psi_0$ and the pairings that define $M_\delta$ and $b_\delta$ are computed from the same series, including the integrals against $\ln s$.

**The eigenpair.** The eigenvalue $-\zeta$ of $H$ is bracketed by a sign argument: if the regular solution of $\Delta u=(z-3Q^2)u$ with $u(0)=1$ has a zero, then $z<\zeta$; if it stays positive up to $r_1$ with $u'(r_1)>0$ and $z>3Q(r_1)^2$, then $z>\zeta$. A validated Taylor integrator in $t=\log r$ (order 24, each step checked by an a-priori enclosure, the standard two-phase scheme of validated ODE solvers) then encloses $\psi$ and its pairings for every $z$ in the bracket at once.

**Counting, inertia and coercivity.** A Sturm–Picone argument bounds each index by the zero count of $\varphi_l$ (Lemma P). A Gram-matrix criterion of Weinstein type (Lemma I) gives the matching lower bound and positivity of the form on the orthogonal complement of the constraints, once the certified signs hold: $a_{11}<0$ and $\det M_\delta>0$ for $l=0$, and $b_\delta<0$ for $l=1$. A compactness argument turns positivity into coercivity (Lemma C). The classes $l\ge3$ follow from $l=2$ by monotonicity in $l$ (Lemma L), and every $\delta\in(0,0.1)$ from the two ends by monotonicity in $\delta$ (Lemma U), which also uses the certified sign of the $l=1$ scalar at $\delta=0$, $b_0=-24.95606839777176522955\pm3.76\cdot10^{-21}$. Lemma 4.7 of Hillairet–Raphaël then follows by the projection argument that they attribute to Fibich, Merle and Raphaël.

**The certificate.** Every number is an Arb ball at 256 bits, through python-flint. Within the certificate, floating point is used only to choose step sizes and truncation orders and to place the centre of the bracket for $\zeta$, by a Newton iteration whose output is then certified. Every hypothesis that the code checks raises an error when it fails, and the run exits with status 1; no check uses `assert`. Nineteen exact sympy identities link the definitions of the two papers to the forms used in the code.

## Evidence, assurance and limitations

- **What is proved by computer.** The zero counts, limits and enclosures behind Theorems A and B; every analytic step between those numbers and the operator statements is proved in the paper and in the plain-text proof file `PROOFS.md`.
- **Negative controls.** Five runs must fail, and do: a bracket for $\zeta$ moved above $\zeta$; the $l=0$ matrix at $\delta=2$, where the determinant really is negative; the class $l=2$ at $\delta=6/5$, beyond its resonance near $\delta\approx1.05$; a wrong expected index for $l=1$; and a Gram matrix built from $\psi$ alone. No check uses `assert`, so the checks also run under `python -O`.
- **Cross-check.** An independent floating-point discretisation, sharing no code with the certificate (Chebyshev collocation in $t=\ln(1+r)$, 300 to 600 nodes, cut-off radii 200 and 1000), agrees with every certified value within tolerances fixed before the runs, on macOS and in two Linux environments. It is evidence, not proof.
- **Review and audit.** Three rounds of AI-assisted adversarial review on 24 December 2026. The first accepted the certificates and theorems but failed the release on scope and evidence items, all of which were fixed; the second confirmed every fix and Hillairet–Raphaël's Lemma 4.7, and failed only because the review kit's own excerpts of the two papers were mis-numbered and one sentence was too broad (it is now bounded); the third returned PASS, and its two wording items were fixed before the release was frozen. An independent AI-assisted audit re-derived the analytic lemmas by hand, tested the fifteen series majorants adversarially and ran its own floating-point solver, which agrees with every enclosure to about $10^{-12}$ relative. It passed the replay, the proofs, the statements, the solver comparison and the code; on the comparison with printed values its conclusions stood once the evidence for the sign convention of $\psi$ rested on Hillairet and Raphaël's own figures. It did not check Arb itself, Collot and Li's interpolation step or any formalisation. Two changes to the certificate came after the audit's replay (two report lines relabelled, and the pass/fail test of $b_0<0$ added); neither changed any other byte of the output, and the release replay below is of the final code. This is internal checking, not peer review.
- **Limitations.** The proof relies on Arb (FLINT 3.6.0, through python-flint 0.9.0), on sympy for the exact identities, on the validated integrator in the package and on the Python interpreter; the analytic lemmas are pen-and-paper arguments, not formalised. That $-\zeta$ is the only non-positive radial eigenvalue of $H$ is taken from Hillairet and Raphaël, and Frobenius theory, Picone's identity, Rellich's theorem, the Hardy inequality and the Fredholm alternative are cited, not re-proved. The coercivity constants come from a compactness argument and are not explicit. Enclosures are computed only at $\delta=0$ and $\delta=0.1$ and for $l\le2$; the other cases follow from monotonicity. The statement that a printed sign is a slip rests on a reading of Hillairet and Raphaël's figures. Only the numerical steps of the two papers are certified. No human has reviewed the work, and it has not been refereed.
- **Replay.** The release package was replayed once from a fresh extraction (`verify.sh full`, CPython 3.13.5, python-flint 0.9.0 with FLINT 3.6.0, one thread): it printed `VERIFY (full): OK` after 78 s, every deterministic log and the results file were byte-identical to the reference outputs, and each negative control failed as required. Research CI on Linux runs the quick mode on every push to the main branch and passed on the release commit. This is a producer replay, not an independent reproduction.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formally verified.

## Relationship to earlier work

[Hillairet and Raphaël](https://doi.org/10.2140/apde.2012.5.777) constructed smooth type II blow-up solutions of the four-dimensional energy-critical wave equation. Their Appendix B reduces the coercivity in their Lemma 4.7, by the method of [Fibich, Merle and Raphaël](https://doi.org/10.1016/j.physd.2006.06.010) (see also [Marzuola and Simpson](https://doi.org/10.1088/0951-7715/24/2/003)), to three spectral facts; the last two were checked numerically, and the final zero count in the first was read from a plot. [Collot and Li](https://arxiv.org/abs/2612.37563) recently formulated and numerically checked the analogous statements in every spherical class at $\delta=0.1$ (their Lemma A.3), which their construction of blow-up by two collapsing solitons requires. The new element here is the proof, and its extension to every $\delta$ between the two cases.

The inertia criterion is of the type introduced by [Weinstein](https://doi.org/10.1137/0516034). The enclosures use [Arb](https://doi.org/10.1109/TC.2017.2690633) through [python-flint](https://github.com/flintlib/python-flint), and the validated integrator follows the two-phase scheme surveyed by [Nedialkov, Jackson and Corliss](https://doi.org/10.1016/S0096-3003(98)10083-8). The same approach, a ball-arithmetic proof of the numerical inputs of a published argument, was applied earlier to [the Merle–Raphaël spectral property for mass-critical NLS](https://doi.org/10.5281/zenodo.25575538) and to [the spectral hypotheses of Zakharov–Kuznetsov stability and blow-up results](https://doi.org/10.5281/zenodo.25582486).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on energy-critical waves and type II blow-up | Cite Hillairet–Raphaël Theorem 1.1 and Collot–Li Theorems 1.1 and 1.2 without the numerical step of their spectral lemmas | Only the numerical steps are certified; the rest of both papers was not re-checked |
| Authors of constructions near the ground state | Certified enclosures for $B_\delta$ in every spherical class, valid for every $\delta\in[0,0.1]$, and code to adapt | Four dimensions and $\delta\in[0,0.1]$ only; the coercivity constants are not explicit |
| Computer-assisted proof community | Series with certified tails in $s=Q(r)$, validated integration, rigorous zero counting and a Gram-matrix inertia criterion for constrained coercivity | Ball arithmetic, not formal verification; the analytic lemmas are pen-and-paper proofs |

## Why the problem matters

The focusing energy-critical wave equation is a basic model for concentration and blow-up in nonlinear waves, and its ground state is explicit. The energy methods that construct blow-up near the ground state need the linearised operators to be coercive under a few orthogonality conditions, and that coercivity reduces to spectral facts about solutions with no closed form. In both papers treated here those facts are where the computations sit: a word search of both found no other numerical input, though it cannot exclude one described in other words. Turning them into proofs removes the numerical step from the two constructions (up to the cited arguments), and Theorem C shows that the facts do not depend on where in the range $0\le\delta\le0.1$ the perturbation sits.

## How to inspect or reproduce the recorded checks

Download `hr4d-coercivity-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 hr4d-coercivity-release.zip
mkdir hr4d-coercivity
unzip -q hr4d-coercivity-release.zip -d hr4d-coercivity
cd hr4d-coercivity
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The requirements pin python-flint 0.9.0, sympy 1.14.0, mpmath 1.3.0 and NumPy 2.4.4 (tested with CPython 3.13.5; FLINT 3.6.0 comes with python-flint). `verify.sh` runs every step single-threaded (the algebra check, the certificate and the controls under `python -O`), checks each exit status and expected log line, and compares the deterministic logs and the results file byte for byte with `expected/`; these files contain no timings. The quick mode runs the exact algebra check, the certificate and the five negative controls; the full mode adds the floating-point cross-check and its comparison. Each takes about 80 s on an Apple M2. `verify.sh` writes `logs/`, `cert/out/` and `xcheck/out/` inside its own folder, so run it on a fresh extraction. `CLAIM_BINDING.md` maps each statement to its log lines, results keys and proofs, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Explicit coercivity constants: a quantitative replacement for the compactness argument of Lemma C, giving $c_0$ in Lemma 4.7 and the constant of Collot and Li's (A.32).
- A specialist check of the analytic steps not re-checked here: Hillairet and Raphaël's argument after Lemma 4.7, and Collot and Li's passage from non-negativity to (A.32).
- A formalisation of the analytic lemmas, or a formally verified checker for the certificate.
- The same certification for other constructions near a ground state whose spectral inputs were checked numerically.

## What is in the evidence package

- `paper/hr4d-coercivity.pdf`, `paper/hr4d-coercivity.tex` and `paper/refs.bib`: the 17-page paper, its source and bibliography.
- `PROOFS.md`: written proofs of every analytic lemma, with pointers to the code that implements each.
- `cert/`: the certificate code (python-flint Arb) and the exact algebra check (sympy); `expected/`: the reference logs and results file.
- `xcheck/`: the floating-point cross-check and its comparison script (evidence, not proof).
- `audit/`: the independent audit's test code, floating-point solver and outputs.
- `verify.sh`, `requirements.txt`, `verify_runs.txt`, `ENVIRONMENT.md`: the replay script, pinned versions, the record of earlier runs and the tested environments.
- `REPORT.md`, `DOWNSTREAM.md`: results with enclosures and observations; the published results that depend on the certified statements, with line locations, and the search for other numerical inputs in the two papers.
- `PRIOR_ART_SEARCH.md`, `RESEARCH_GATES.json`, `CLAIM_BINDING.md`, `AI_INDEX.md`: the dated prior-art record, the machine-readable research record, statements mapped to evidence, and a guide for automated readers.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `.zenodo.json`, `SHA256SUMS`, `LICENSE-TEXT`, `LICENSE-CODE`, `licences/`: release records and licences (text and data CC0-1.0, code MIT; fonts keep their own licences); `.github/workflows/verify.yml`: the research CI workflow.
