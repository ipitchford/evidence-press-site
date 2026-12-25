## Summary

**The question.** Can a smooth flow of a compressible gas collapse onto a point, so that the density becomes infinite in finite time? Merle, Raphaël, Rodnianski and Szeftel constructed such flows in a series of three papers. In *On the implosion of a compressible fluid I* (*Annals of Mathematics* 196 (2022); arXiv:1912.10998) they constructed smooth, spherically symmetric, self-similar implosion profiles for the isentropic compressible Euler equations. Two companion papers used such profiles to prove singularity formation for compressible fluids (arXiv:1912.11009) and blow-up for the energy-supercritical defocusing nonlinear Schrödinger equation (arXiv:1912.11005). Here $d\ge2$ is the dimension of space and $\ell>0$ is a parameter of the gas, $\ell=2/(\gamma-1)$ for an adiabatic exponent $\gamma>1$. The profile theorem holds for $(d,\ell)$ in a stated admissible set and under one further hypothesis: a number $S_\infty(d,\ell)$, the limit of a sequence defined by a long explicit recursion, must not be zero. The source paper states that no analytic way of locating its zeros is known, and it supports the condition at selected parameters by numerical computation. The companion papers inherit the condition: the fluid result is stated outside a possibly empty countable set of exceptional values, and the Schrödinger result is stated at four pairs $(d,\ell)$ at which the source computed $S_\infty$ numerically.

**The answer.** For the reading of the source's definitions fixed in the paper, this release proves that $S_\infty(d,\ell)\ne0$ at nine parameter pairs at the limiting similarity speed $r^*$, with a sign and a guaranteed enclosure for each:

$$\begin{aligned}(d,\ell)\in\{&(2,\tfrac1{10}),(3,\tfrac1{10}),(5,\tfrac12),\\&(5,\tfrac49),(6,1),(7,\tfrac43),\\&(8,2),(9,2),(5,\tfrac35)\}.\end{aligned}$$

The nine pairs are the eight pairs with $\ell<d$ in the table of Appendix I of the source, which include the four pairs of the Schrödinger result, and one more pair. The release also proves that $S_\infty(5,\cdot)$ and $S_\infty(7,\cdot)$ each have at least one zero, in an explicit interval of length at most $10^{-12}$ near $\ell\approx0.5672$ and $\ell\approx2.0910$. So the condition is a real restriction. Uniqueness of the zeros is not proved.

**How the proof works.** At the limiting speed, one equilibrium of the self-similar system is a saddle-node, and through it passes a unique formal invariant curve $y=\sum c_nx^n$, a power series that diverges. Its coefficients grow like $K\,q^n\,\Gamma(n+\beta)$ for explicit $q$ and $\beta$. The paper proves that $S_\infty$ is an explicit positive multiple of this growth constant $K$ whenever the limits exist. It then proves explicit bounds that turn finitely many coefficients into a guaranteed enclosure of $K$, and a computer checks the hypotheses of those bounds in ball arithmetic, an interval arithmetic in which every number carries a rigorous radius.

**What is known and what is new.** The existence of a limit of this kind at analytic saddle-nodes, and its meaning, were studied in general by Kristiansen and Szmolyan (*Nonlinearity* 38 (2025)) and by Kristiansen (*Stud. Appl. Math.* 154 (2025)); Kristiansen records that the work with Szmolyan was inspired by the source paper. Buckmaster, Cao-Labora and Gómez-Serrano (*Forum Math. Pi* 13 (2025)) remark that the condition of the source is not proved for any specific exponent, although it may be checked numerically. New here, as far as the searches reached, are the explicit bounds that a finite computation can check, the identification of $S_\infty$ with $K$ for the field of the source, the proof of non-vanishing at the nine pairs, and the two zeros. Dated literature searches of limited scope on 25 December 2026, with a re-screen before release, found no other rigorous evaluation of $S_\infty$. The searches are not a proof of novelty, and no priority is claimed.

**Status.** AI-assisted; checked internally through AI-model passes, which are not independent human checks; is not peer reviewed; not formalised in a proof assistant.

## Summary for specialists

All statements about $S_\infty$ are for the reading of the source's definitions fixed in the paper (its Sections 6.3 and 9; Section 10.2 at the second speed). Only arXiv version 1 of arXiv:1912.10998 was read; every equation and page number refers to it.

**Theorems 1 and 2 (proved).** For a planar cubic polynomial field $x'=F(x,y)$, $y'=\lambda y+G(x,y)$ with $D_{20}\ne0$ (a saddle-node at the origin) and its unique formal invariant curve $y=\sum_{n\ge2}c_nx^n$, put $t_n=c_n/(q^n\Gamma(n+\beta))$ with $q=D_{20}/\lambda$ and an explicit $\beta$. If four inequalities (H1)–(H4) between computable numbers hold at some index $N$, then $K=\lim t_n$ exists and

$$|K-t_N|\le\frac{D_\delta\,U}{q^2\,(N-1+\beta)}.$$

Theorem 2 narrows the enclosure by one order in $1/N$.

- **Theorem 3 (proved).** Continuity of $K$ in a parameter on an interval on which the hypotheses hold uniformly; a certified change of sign between the two ends then gives a zero of $K$.
- **Theorem 4 (proved).** For the system of the source at $r=r^*(d,\ell)$, $d>1$, $0<\ell<d$, $\nu_\infty>-2$: the source sequence is bounded and convergent if and only if $K$ exists, and then $S_\infty$ is an explicit positive multiple of $K$, in both normalisations of the source ((7.23) and Appendix I, which differ by a positive factor $a_\infty$). The polynomial identities are verified by exact computer algebra.
- **Theorem 5 (computer-assisted proof).** At the nine pairs above, at $r^*$: $\nu_\infty>0$, the limit defining $S_\infty$ exists, $K$ and $S_\infty$ lie in enclosures that exclude $0$, and $S_\infty(d,\ell)\ne0$. The signs are $+$ at $(2,\tfrac1{10})$, $(3,\tfrac1{10})$, $(5,\tfrac12)$, $(5,\tfrac49)$, $(8,2)$, $(9,2)$ and $-$ at $(6,1)$, $(7,\tfrac43)$, $(5,\tfrac35)$. For example, in the normalisation of Appendix I, $S_\infty(2,\tfrac1{10})\in[0.21977099,\,0.21977105]$. The hypotheses are verified at $N=12000$ by two separately written implementations that share one arithmetic library; their enclosures intersect and their signs agree.
- **Theorem 6 (computer-assisted proof; existence only).** $S_\infty(5,\cdot)$ has at least one zero $\ell$ with $0.567180005798948\le\ell\le0.567180005798951$, and $S_\infty(7,\cdot)$ has at least one zero $\ell$ with $2.091020224093\le\ell\le2.091020224094$. On both intervals $\nu_\infty>0$. Uniqueness is not proved, and nothing is proved about zeros elsewhere.
- **Grid (computer-assisted proof at the grid points only).** At $N=600$ the sign of $K$ is certified at 231 of 541 grid points $\ell=dk/n$ with $2\le d\le10$ (127 positive, 104 negative). At the 217 certified points with $\nu_\infty>-2$ this is the sign of $S_\infty$; at the 14 points with $\nu_\infty\le-2$ only $K\ne0$ is proved. Nothing is claimed between grid points.
- **Theorem 7 (proved) and Theorem 8 (computer-assisted, conditional).** At the second critical speed $r_+$, which the source uses for $\ell>d$, and under a stated continued reading of the source formulas, the corresponding relation between the source sequence and $K$ holds for $d\ge2$ and every real $\ell>0$ with $\ell\ne d$. Under condition (v), $K>0$ at $(d,\ell)=(2,0.1)$ and $(3,0.1)$, the two points used by the source's continuation argument. Condition (v) is that Theorems 1 and 2 hold at a negative growth rate $q<0$; their statements carry no sign condition on $q$, but their proofs were not re-derived for $q<0$.
- **Corollary 10.4 (conditional).** Under all five conditions (i)–(v), none verified, $S_\infty^+(d,\ell)\ne0$ for $d=2,3$ at every $\ell>d$ outside a discrete set. For $d=3$ that range is $1<\gamma<5/3$.
- **Comparison.** The certified values at $r^*$, and the values at $r_+$ obtained under condition (v), do not reproduce the values printed in Appendix I of the source, and two printed formulas differ from the definitions used (below).

**Not claimed.** Uniqueness of the zeros; non-vanishing between grid points or on any interval of $\ell$; non-vanishing at any specific $\ell>d$; conditions (i)–(v); any other step of the three source papers, including the statements at finite distance from the limiting speed; anything about profiles at a zero of $S_\infty$, where the hypothesis of the source theorem fails; priority.

## Technical account

### $S_\infty$ as a large-order constant

The self-similar reduction of the source turns the radial Euler equations into a planar autonomous system. At the limiting speed $r^*$ its equilibrium $P_2$ has one zero eigenvalue and one non-zero eigenvalue: a saddle-node. After the changes of variables of the source, the system near $P_2$ is a cubic polynomial field of the form above, and its formal invariant curve $y=h(x)=\sum c_nx^n$ is the unique power series solution of

$$\begin{aligned}h'(x)\,F(x,h(x))&=\lambda\,h(x)\\&\quad+G(x,h(x)).\end{aligned}$$

The coefficients satisfy an explicit recursion, and generically they grow factorially. The source defines $S_\infty$ as the limit of a sequence built from the Taylor coefficients of its own unknowns (its (7.23) and Appendix I). Theorem 4 shows that this sequence is the normalised coefficient sequence of the invariant curve, up to an explicit positive factor, whenever $\nu_\infty>-2$. Hence, in every certified case, $S_\infty\ne0$ exactly when $K\ne0$. The condition $\nu_\infty>-2$ has the same form as the hypothesis $a^0>-2$ of Kristiansen and Szmolyan; the precise correspondence between the two settings was not worked out.

### Turning finitely many coefficients into a proof

Write $\delta_n=c_n-q(n-1+\beta)c_{n-1}$, the defect of the leading growth law. Theorem 1 is a bootstrap. Suppose that at some index $N$ the computed coefficients obey a bound $|c_i|\le U|q|^i\Gamma(i+\beta)$ on a range of indices, that $|\delta_N|$ is small compared with the growth, and that two contraction inequalities hold. Then these bounds propagate to every $n\ge N$, the increments $t_n-t_{n-1}$ are summable, $K$ exists, and the remaining tail is bounded by the displayed quantity. Every term is an explicit function of the field's coefficients, of $c_2,\dots,c_N$ and of four chosen numbers, so the hypotheses are a finite list of inequalities. Theorem 2 adds the next term of the asymptotic expansion and narrows the enclosure by a factor between about 500 and 5000 in the nine cases; the verdicts do not depend on it.

The script `certify.py` computes $c_2,\dots,c_N$ in ball arithmetic (Arb through python-flint) and checks (H0)–(H4). At $N=12000$ the enclosures of $K$ from Theorem 1 have relative half-width between $3\cdot10^{-4}$ and $3\cdot10^{-3}$; already at $N=1000$ all nine exclude $0$. A second implementation, written separately from the theorem statements, checks the nine pointwise cases and gives intersecting enclosures with the same signs.

### Zeros and the grid

Theorem 3 gives continuity of $K$ on an interval of $\ell$ treated as a single ball. For $d=5$ and $d=7$ the certificate verifies the hypotheses on the two intervals at $N=400$ and certifies opposite signs of $K$ at the rational end points at $N=4000$; continuity gives a zero of $K$, and Theorem 4 transfers it to $S_\infty$ because the factor is positive and finite there. Both intervals lie in the range $\nu_\infty>0$ of the profile theorem of the source, so the condition fails there at a parameter the theorem covers; both lie outside the range $\ell<d-2\sqrt d$ in which the Schrödinger paper works. The grid of signs at $N=600$ shows where these zeros sit: for $d=5$ between $\ell=\tfrac12$ and $\ell=\tfrac58$, for $d=7$ between $\ell=\tfrac{161}{80}$ and $\ell=\tfrac{21}{10}$. At the 310 undecided grid points either a hypothesis was not verified at this $N$, mostly for larger $\ell/d$, or the enclosure contained $0$; an undecided point carries no information about $K$.

### The second critical speed

For $\ell>d$ the source works at a second speed $r_+$, checks the condition numerically at $\ell=0.1$ for $d=2,3$, and passes to $\ell>d$ by a holomorphic-continuation argument (its Lemma 1.4). The cited passages do not specify how the absolute-value expressions in the formulas are to be evaluated for $\ell<d$. The paper adopts the continued reading, which follows the rational functions used in the source's continuation description, and proves the relation with $K$ for every real $\ell>0$, $\ell\ne d$ (Theorem 7). At these two points the growth rate $q$ is negative, which is why their certificate rests on condition (v). A numerical cross-check that does not use Theorems 1 and 2 agrees with the certified enclosures, but it is not a proof. Identifying the resulting limits with the $S_\infty^+$ of the source requires conditions (i)–(iv), and the consequence for $\ell>d$ requires all five conditions (i)–(v), none verified. The certificate at $r_+$ has one implementation.

### Comparison with the printed table of the source

The source prints a table of values of $S_\infty$ in Appendix I (arXiv version 1, p. 167). The certified values do not reproduce it. For the eight printed pairs with $\ell<d$ the printed signs are $(+,+,-,-,+,-,+,-)$ and the certified signs are $(+,+,+,+,-,-,+,+)$. Two printed formulas differ from the definitions that follow from the source's own system:

- in (F.2), the line printed for $\tilde d_{21}$ has the same right side as the line for $\tilde d_{12}$; the coefficient that follows from the system is the expression printed for $\tilde d_{21}$ in the proof of the source's Lemma 3.4;
- (4.35) gives $M_{12}=-\tilde E_{03}x^2$, which is what the definitions give, while the display after (4.39) and (G.5) print $M_{12}=\tilde E_{03}x^2$.

The paper certifies only the combination that follows from the source's system. Uncertified extrapolations for the other three combinations of the two printed formulas do not reproduce the printed table either; one entry agrees with the two printed digits at $(6,1)$, and no conclusion is drawn from that. The paper does not determine which computation produced the printed table, and it makes no claim about how the differences affect any other step of the source arguments. At (7.57) the source assumes $S_\infty>0$ without loss of generality and states that the other sign reverses the parity of an integer in the following lemma. The published version of the source was not compared.

## Evidence, assurance and limitations

- **Analytic proofs.** Theorems 1–4 and 7, and the lemmas they rest on, are proved in the paper. The polynomial identities behind Theorems 4 and 7 are checked by exact computer algebra: `dict_check.py` makes 232 checks at $r^*$ and `plus_check.py` 81 at $r_+$, and `identities.py` checks that $P_2$ is an equilibrium with a zero eigenvalue at $r^*$.
- **Computer-assisted proofs.** Theorem 5, Theorem 6, the grid and Theorem 8 (conditional on (v)) are proved by checking the hypotheses of Theorems 1–3 in ball arithmetic. A verified inequality is a proved inequality conditional on the correctness of the arithmetic library, the interpreter and the scripts.
- **Implementations.** The nine pointwise $r^*$ certificates have two separately written implementations that share one arithmetic library. The zero, grid and $r_+$ certificates have one implementation each.
- **Trusted inputs.** python-flint (the Arb/FLINT ball arithmetic), SymPy, the Python interpreter and the scripts; the definitions of the source as read from arXiv:1912.10998v1; and Lemma 1.4 and Theorem 1.2 of the source, taken as stated (they enter only Corollary 10.4).
- **Conditions.** Theorem 8 rests on condition (v). Corollary 10.4 rests on all five conditions (i)–(v). None is verified here.
- **Scope.** Only the limiting problems at $r^*$ and $r_+$ are examined. The statements at finite distance from the limiting speed, such as the source's (7.22), and every other step of the three source papers are outside the scope.
- **Not claimed.** Listed above: uniqueness of the zeros, non-vanishing between grid points or on intervals, non-vanishing at any specific $\ell>d$, conditions (i)–(v), the rest of the source arguments, priority.
- **Review record.** Internal AI-model passes during the work, including line-by-line readings and adversarial reviews, and a final adversarial review of the whole paper on 25 December 2026 that raised 29 points; all 29 were applied, five of them in a modified form. The changes made in answer to that review were not reviewed again.
- **Status.** AI-assisted; checked internally through AI-model passes, which are not independent human checks; is not peer reviewed; not formalised in a proof assistant. No external specialist has checked the work, and the replay below is a replay by the producer, not an independent reproduction.
- **Replay.** Before release the frozen package was replayed once with `./run.sh full`, from a fresh extraction, on one thread of an Apple M2 (Python 3.13.5, python-flint 0.9.0, SymPy 1.14.0): all 81 steps ended with their expected exit status, the 10 controls of the comparator passed, and all 82 output files matched the references (1718 s). `REPLAY_RECEIPT.md` records the run.
- **How outputs are compared.** `compare_outputs.py` compares every output with its reference in `expected/quick/` or `expected/full/`. Labels, thresholds, parameters, enclosures and inequality statements must agree exactly; only measured running times are masked. Every step must also end with its expected exit status: 0 for certificates, 1 for the negative controls, which must refuse. Before the comparison a self-test runs 2 positive and 8 negative controls; among the negative controls are a printed threshold weakened by one unit in its last digit and an $r_+$ enclosure end point moved by one unit, and none may pass. The scripts contain no `assert` statements: every refusal is an explicit exception with a non-zero exit status. A replay shows that the shipped scripts reproduce the shipped outputs, not what each check tests.

## Relationship to earlier work

The profiles, the function $S_\infty$, the condition $S_\infty\ne0$ and the numerical evidence for it are due to Merle, Raphaël, Rodnianski and Szeftel; singularity formation for compressible fluids and blow-up for the defocusing nonlinear Schrödinger equation are proved in their companion papers. This release examines only the limiting problems that define $S_\infty$.

The general theory of the limiting constant at saddle-nodes is due to Kristiansen and Szmolyan and to Kristiansen. Kristiansen and Szmolyan consider unfoldings of saddle-nodes under a hypothesis $a^0>-2$; they show that the sign of the limiting constant decides on which side an analytic weak-stable manifold exists, and that a non-zero constant excludes analyticity of the centre manifold. Kristiansen proves that the limit exists for analytic saddle-nodes in a normal form, computes it numerically for a family of Riccati equations, and asks whether a vanishing limit implies convergence of the series. These results give the existence of the limit in general. The certified results here use explicit enclosure bounds that a finite computation can check, for cubic polynomial fields, and apply them to the field obtained from the source definitions.

Later work on implosion uses or discusses the condition. Buckmaster, Cao-Labora and Gómez-Serrano construct smooth self-similar imploding solutions of the three-dimensional isentropic Euler equations for all adiabatic exponents, and for the diatomic value $\gamma=7/5$ (that is $\ell=5>d$) a sequence of such solutions by a computer-assisted route that does not pass through $S_\infty$. Shao, Wang, Wei and Zhang prove blow-up for the three-dimensional compressible Navier–Stokes equations in the monatomic case $\ell=d=3$; their argument uses a numerical claim on a limiting constant of its own. Kim (arXiv:2608.30443) states results near the second speed $r_+$ for $d-1<\ell<d$ and states the numerical claim that its own function $S_\infty$ is positive for $d=2,3$ at $\ell=0.1$; the relation between Kim's function and the $S_\infty^+$ of the paper is not established. Cao-Labora, Gómez-Serrano, Shi and Staffilani start a non-radial construction from the profiles of the source at $(d,\ell)=(8,2)$, one of the nine pairs. Buck, Carballeira, Gómez-Serrano and Shi (arXiv:2609.23685) prove blow-up for the energy-supercritical defocusing Schrödinger equation at $(d,p)\in\{(3,27),(4,9),(5,7)\}$ by a computer-assisted construction of profiles that are asymptotically self-similar at the scaling of that equation, and state that these dynamics differ from those of the source's Schrödinger paper.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts working on implosion and self-similar blow-up | A proof of the non-vanishing hypothesis of the profile theorem at the eight printed pairs with $\ell<d$ and one more, with signs and enclosures, and a proof that the hypothesis fails somewhere for $d=5$ and $d=7$ | For the reading of the source's definitions fixed in the paper; the values differ from the printed table; nothing between grid points |
| Readers and users of the Schrödinger blow-up theorem | The condition $S_\infty\ne0$ at the four pairs $(5,\tfrac12)$, $(6,1)$, $(8,2)$, $(9,2)$ on which that theorem is stated | Only the limiting problem is examined; no other step of the blow-up proof is checked |
| Researchers using the profiles for $\ell>d$ (in three dimensions, $1<\gamma<5/3$) | The relation at the second speed and a conditional route to non-vanishing for $d=2,3$ | Positivity at the two points rests on condition (v); the consequence for $\ell>d$ rests on all five conditions (i)–(v), none verified |
| Specialists in Gevrey asymptotics at saddle-nodes | Explicit tail bounds that give the large-order constant $K$ with a guaranteed enclosure from finitely many coefficients | Stated for cubic polynomial fields; other fields need other constants |
| Authors of computer-assisted proofs | A complete, replayable certificate with a comparator whose controls must refuse altered thresholds and enclosures | The arithmetic library, interpreter and scripts are trusted; most certificates have one implementation |

## Why the problem matters

The implosion profiles of Merle, Raphaël, Rodnianski and Szeftel gave the construction of smooth solutions of the compressible Euler and Navier–Stokes equations that blow up in finite time, and of finite-time blow-up for the energy-supercritical defocusing nonlinear Schrödinger equation. Each of these results carries the hypothesis $S_\infty(d,\ell)\ne0$, and at a pair where it is not proved the theorems there rest on a numerical observation. The release proves the hypothesis at the pairs the source lists for the limiting speed, under a reading of the definitions that it states in full. It also shows that the hypothesis is not automatic: in dimensions five and seven the function has at least one zero, so the condition is a real restriction. Because the printed table and two printed formulas differ from the definitions that follow from the source's system, the release records exactly which function is certified, so that later work can use or revisit it.

## How to inspect or reproduce the recorded checks

Download `implosion-nondegeneracy-condition-v0.1.0-candidate.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25627063](https://doi.org/10.5281/zenodo.25627063)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 implosion-nondegeneracy-condition-v0.1.0-candidate.zip
mkdir implosion
unzip -q implosion-nondegeneracy-condition-v0.1.0-candidate.zip -d implosion
cd implosion
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PY=python3.13 ./run.sh quick
PY=python3.13 ./run.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins python-flint 0.9.0 and SymPy 1.14.0. `./run.sh quick` runs the certificates at $N=1000$ and the machine checks (52 files compared; 212 s on one thread of the reference machine). `./run.sh full` adds the certificates at $N=12000$, the zeros, the grid and the second speed (82 files compared; 1697 s on the reference machine). Each prints `RUN (MODE): PASS` as its last line and exits 0 only when every step ends with its expected exit status, the comparator's controls pass and every output matches its reference. The comparison is exact, and five outputs of `plus_check.py` record the interpreter version on their second line: under any interpreter other than CPython 3.13.5 those five lines differ, and the run reports FAIL with 5 mismatching lines. On Linux (arm64 and x86-64, CPython 3.13.18, the same pinned packages) these five lines were the only differences; with CPython 3.13.5 the quick mode passed on Linux with no mismatching line. Outputs go to `out/MODE/`; `./run.sh MODE --compare-only` repeats the comparison. `CLAIM_BINDING.md` maps each claim to its theorem, script, output file and check label. The research CI of the GitHub repository verifies the checksums and runs `./run.sh quick` on a clean export, on Linux with CPython 3.13.5, the interpreter of the reference outputs.

## The most valuable next projects

- Uniqueness of the two zeros, through a certified bound on the derivative of $K$ in $\ell$.
- Non-vanishing on whole intervals of $\ell$, by covering a range with interval certificates of Theorem 3, and in particular an explicit description of the exceptional set for small $d$.
- Condition (v): a re-derivation of Theorems 1 and 2 for $q<0$, which would make Theorem 8 unconditional.
- Conditions (i)–(iv): a check of the source's holomorphic-continuation argument, which together with (v) would make Corollary 10.4 unconditional for $d=2,3$.
- The relation between Kim's function and $S_\infty^+$, and the correspondence between $\nu_\infty>-2$ and the hypothesis $a^0>-2$ of Kristiansen and Szmolyan.
- A comparison with the published version of the source, an independent implementation of the zero, grid and $r_+$ certificates, a second arithmetic library, and a specialist check of the analytic steps.

## What is in the evidence package

- `paper/implosion-nondegeneracy-condition.pdf` and `paper/main.tex` with `paper/sections/` and `paper/tables/`: the 41-page paper and its source; the tables are generated from the reference outputs by `code/make_tables.py`, and the grid figure by `code/make_figure.py`.
- `code/`: `certify.py` (Theorems 1 and 2 at $r^*$), `continuity.py` (Theorem 3 and the zeros), `scan_sign.py` (the grid), `certify_plus.py` (the certificate at $r_+$), `identities.py`, `dict_check.py` and `plus_check.py` (the exact checks of the relations), `independent/` (the second implementation, for the nine pointwise cases at $r^*$), `compare_enclosures.py`, `controls/` (inputs of the positive and negative controls) and `compare_outputs.py` (the comparator).
- `expected/quick/` and `expected/full/`: the reference outputs, with `STATUS.txt` (each step and its expected exit status) and `TIMING.txt` (measured times, not compared).
- `run.sh`, `run_quick.sh`, `run_full.sh`: the replay.
- `README.md`, `CLAIM_BINDING.md`, `STATUS.md`, `PROVENANCE.md`, `ENVIRONMENT.md`, `AI_INDEX.md`: the claims, the map from claims to runs and output lines, the status, the provenance, the tested environment, and a guide for automated readers.
- `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `requirements.txt`, `.github/workflows/verify.yml`, `CITATION.cff`, `.zenodo.json`, `SHA256SUMS`, `MANIFEST.sha256`, `LICENSE`, `licences/`: the dated prior-work searches, limitations and re-screen; the release replay; the pinned dependencies; the research CI; citation metadata; checksums; and the licences. Everything except the licence texts, programs included, is dedicated to the public domain under CC0-1.0; the fonts embedded in the PDF keep their own licences.
