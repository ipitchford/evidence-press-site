## Summary

**The question.** String theorists want to know whether string theory allows a universe like ours, with a small
positive vacuum energy, as a stable state. A common test takes the energy landscape that "fluxes" on the hidden
dimensions produce for the shapes and sizes of those dimensions, and asks whether the landscape has a valley (a local
minimum) at positive height. Even the simplest models are hard: the landscape is a complicated rational function of
the fields, and the fluxes must be whole numbers that obey a budget, the tadpole condition.

**The model.** This release studies the simplest model in which these features meet: two complex fields, $T$ and $U$,
with an energy built from two cubic polynomials $A$ and $B$ (the superpotential is $A(T) + U\,B(T)$). It is the
tree-level, isotropic "bulk" part of two type IIB string compactifications without Kähler moduli, orientifolds of the
$1^9$ and $2^6$ Landau–Ginzburg models. It is also the member with one field per sector of a class of type IIA models
with geometric and non-geometric fluxes studied by Prieto, Quirant and Shukla in 2024.

**What this release shows.** Within that two-field model:

> **For a fixed cubic $B$, some choice of $A$ gives a positive-energy valley exactly when the discriminant of $B$ is
> negative, that is, when $B$ has one real root and a pair of complex roots.**

- **A test before any search.** A non-negative discriminant rules out every critical point at positive height and,
  for nonzero fluxes, every flat (Minkowski) critical point too. The proof is a short sum-of-squares identity plus the
  symmetries of the model. When the discriminant is negative, a suitable $A$ gives a valley, and $A$ can even be
  chosen with whole-number coefficients.
- **Valleys at the reported flux budgets.** Whole-number fluxes give strict positive-energy valleys of the bulk
  potential at flux charge 12 and 20, the tadpole values reported for the two Landau–Ginzburg orientifolds, so the
  bulk tadpole equation needs no D3-branes. Both valleys are stable in all eight real fields of the
  permutation-symmetric bulk model. A short lemma fixes the sign of the flux charge without relying on any convention.
- **The undecided patterns of Prieto, Quirant and Shukla.** They sorted the flux combinations of their models into 256
  patterns of zeros, excluded positive-energy critical points for 227 and left 29 open with their analytic method.
  In the two-field model, all 29 have critical points at positive height; 16 have valleys; and on the other 13 every
  such point is provably a saddle, which bends down in at least one direction. Two of the 13 are settled by an exact
  resultant computation and eleven by exact rational sum-of-squares certificates, which an AI agent (Codex) found and
  a different AI model (Claude) audited.

**What this does not show.** None of these points is shown to be a de Sitter vacuum of string theory. The model is a
tree-level two-field truncation. The whole-number examples sit at string coupling about 1.39 (charge 12) and 0.69
(charge 20), where a known correction to the dilaton Kähler potential is not small. Their embedding in the full flux
lattice of the Landau–Ginzburg models, the many other moduli and further corrections are not controlled. The
13-pattern saddle result holds in the two-field model, not in the general type IIA class.

## Summary for specialists

Take $K = -3\log\operatorname{Im}T - 4\log\operatorname{Im}U$ and $W = A(T) + U\,B(T)$, with real
$A(z) = a + bz + cz^2 + dz^3$ and $B(z) = e + fz + gz^2 + hz^3$, and

$$\Delta(B)=f^2g^2-4eg^3-4hf^3$$

$$\quad-27e^2h^2+18efgh.$$

- **Theorem 1.** For fixed real $B$ of degree at most three, the following are equivalent: some real $A$ gives a
  critical point with $V > 0$; some real $A$ gives a strict minimum with $V > 0$ ($A$ may be taken integral);
  $\Delta(B) < 0$. No bound on a flux charge is imposed.
- **Corollary 2.** For $(A, B) \neq (0, 0)$, every critical point with $V \geq 0$, Minkowski points included, has
  $\Delta(B) < 0$; in the frame where the point is $(i, i)$ and the real root of $B$ is at infinity,
  $V < -\Delta(B)/(3g^2)$.
- **Section 5.** On the integer bulk flux lattice of Bardzell et al., strict positive minima at polynomial flux charge
  $N_{\rm flux} = 12$ ($g_s \approx 1.394$, $V \approx 0.0306$) and $N_{\rm flux} = 20$ ($g_s \approx 0.687$,
  $V \approx 0.00215$), with the $2^{-7}$ energy normalisation of Bardzell et al. All eight squared masses of the
  permutation-symmetric bulk model are certified positive.
- **Lemma 3.** With the geometric $-\log u$ in place of $-4\log u$, every supersymmetric Minkowski point with
  $(A, B) \neq (0, 0)$ has $N_{\rm flux} > 0$ (in the frame $(i, i)$, $N_{\rm flux} = \tfrac43(m^2 + n^2)$). So the
  pairing used gives imaginary-self-dual flux positive charge.
- **Propositions 5 and 6.** Within the two-field model, each of the 29 patterns of Prieto–Quirant–Shukla Table 6, with
  every unlisted coefficient nonzero, has a positive critical point (rational centres with contraction-box
  certificates). Rows 3, 4, 5, 9, 16, 18 and 20–29 have strict positive minima. On rows 1, 2, 6, 7, 8, 10–15, 17 and
  19 every critical point with $V > 0$ is a saddle.

## Technical account

**Moving to one point.** The model's symmetries ($\mathrm{SL}(2,\mathbb{R})$ acting on $T$, affine maps of $U$, and
rescaling $W$) send critical points to critical points, keep the sign of $V$ and the inertia of the Hessian, and
multiply $\Delta(B)$ by a positive factor. So any critical point can be moved to $T = U = i$. There $V$ is a quadratic
form $F$ in the eight coefficients, and criticality is four quadratic equations $C_1 = \dots = C_4 = 0$. These are
positive multiples of equations (A.4) of Prieto, Quirant and Shukla.

**Why a negative discriminant is needed.** A further rotation sends the real root of $B$ to infinity ($h = 0$). Writing
$s = \log t$ and $v = \log u$ for the logarithms of the two imaginary parts, the energy and its two derivatives at
$(i, i)$ satisfy

$$-V-\tfrac13\partial_vV-\tfrac19\partial_sV$$

$$=\tfrac13(f^2-4eg)+\tfrac1{27}S,$$

where $S = 72a^2 + 16b^2 + 8c^2 + f^2 + 20g^2 \geq 0$. At a critical point the derivatives vanish, so $V > 0$ forces
$f^2 - 4eg < 0$, which is exactly $\Delta(B) = g^2(f^2 - 4eg) < 0$. The identity refines the scaling arguments of
Hertzberg, Kachru, Taylor and Tegmark; its only indefinite term is a discriminant. The same identity covers Minkowski
points (Corollary 2).

**Why it is enough.** The exact witness

$$A=341T-377T^3,\quad B=556+172T^2$$

has $\Delta(B) = -4 \cdot 556 \cdot 172^3 < 0$, all four first derivatives zero at $(i, i)$, $V = 36\,688$ there, and a
positive-definite Hessian, checked exactly. Any $B$ with $\Delta(B) < 0$ is carried by the symmetries to a nonzero real
multiple of this $B$. A nondegenerate minimum survives small rational changes of $A$, and a rescaling of $U$ then makes
the coefficients of $A$ integral.

**The discriminant as a filter.** The test can be applied before solving any field equation. It is not a strong filter
by count: among the 50,624 nonzero lattice cubics $B$ with coefficients of size at most 12 (middle coefficients
divisible by three), 38,200 have $\Delta(B) < 0$. The sufficiency direction lets $A$ range over all real cubics and
uses real changes of variables, so it says nothing about a specific compactification.

**Whole-number fluxes.** For the bulk flux lattice, a rational box of radius $10^{-12}$ around each minimum is proved
to contain a root of the gradient, the energy is bounded, and all eight squared masses are bounded below. The
charge-12 fluxes lie inside the flux range and charge window of the random search of Ishiguro and Otsuka, which found
no stable de Sitter point at charge 12 or below; such searches are not exhaustive.

**Saddles by certificate.** On eleven of the 13 remaining patterns, the proof takes a small principal block $M_r$ of
the Hessian and writes

$$-\det M_r-F^{k_r}=m_r^{\mathsf T}Q_rm_r$$

$$\quad+F\,n_r^{\mathsf T}R_rn_r+\textstyle\sum_j L_{r,j}G_{r,j},$$

with rational positive-definite Gram matrices $Q_r$ and $R_r$, vectors of monomials $m_r$ and $n_r$, and polynomial
multiples of the field equations $G_{r,j}$ (on three rows, one extra equation implied by the pattern is added). At a
critical point with $F > 0$ this forces $\det M_r < 0$, hence a negative direction, while the direction of the axion
of $U$ is always positive. Six certificates cover all eleven rows because the inversion $T \mapsto -1/T$ pairs the
rest. Floating-point optimisation only found candidate Gram matrices; every identity and every positive-definiteness
claim is checked in exact rational arithmetic by two separate programs. The remaining two patterns are settled by an
exact resultant computation, rational isolating intervals and a contraction box.

## Evidence, assurance and limitations

- **What is proved.** Theorem 1, Corollary 2 and Lemma 3 are written proofs, with the identities and the witness also
  checked exactly. The integer minima, the 29 existence results and the 16 minima carry rational contraction-box
  certificates. The 13 saddle-only patterns carry exact resultant computations (two rows) and exact rational
  sum-of-squares certificates (eleven rows).
- **How it was checked.** Internal AI-assisted review. Claude carried out a five-role review panel, a source check of
  every attribution against the cited papers, a re-review after revision and the release replay. Codex (gpt-6-astra)
  carried out an adversarial review of the original and an audit of the new and rewritten proofs. The eleven
  sum-of-squares certificates were found by an AI agent (Codex) and independently audited and integrated by a
  different AI model (Claude), which re-derived the Hessian, the extra equations and the inversion and re-expanded
  every certificate identity in its own exact arithmetic. These are AI-assisted checks, not human peer review or
  independent reproduction.
- **Replay.** The publisher replayed every script from a fresh copy under `python -O` (CPython 3.12.11, SymPy 1.14.0)
  with byte-identical outputs; both tamper controls of the saddle certificates, and two deliberately altered checkers
  (a changed energy bound and a changed filter count), made the checks fail. Continuous integration on Linux reproduces every exact output byte for byte.

Limits:

- The model is a tree-level two-field truncation, and the 13-pattern saddle result is for the two-field model, not
  the general type IIA class of Prieto, Quirant and Shukla.
- The integer examples sit at string coupling about 1.39 (charge 12) and 0.69 (charge 20). A known correction to the
  dilaton Kähler potential is not small there: Remark 4 gives a first-order sensitivity of about 80 and 230 and calls
  it a local diagnostic only.
- The embedding of the integer fluxes in the full flux lattice of the Landau–Ginzburg models is not constructed. The
  $2^6$ model has 90 complex structure moduli; twisted fields are tested in one direction only, for the $1^9$ model;
  the orientifold assignment of the corrected charge 20 is taken as given; further corrections are not controlled.
- Barrier heights to nearby saddles are not reported.
- This is an unrefereed candidate.

## Relationship to earlier work

The table of undecided patterns and the question of their status are due to Prieto, Quirant and Shukla (JHEP 2024),
who also noted that any positive solution would still have to respect flux quantisation, tadpoles and stability.
Bardzell, Gonzalo, Rajaguru, Smith and Wrase (JHEP 2022) wrote the bulk model with its integer flux map, found charge 30
as the lowest metastable de Sitter point in their four-flux family, and asked whether metastable points exist without
D3-branes. Becker, Becker, Vafa and Walcher introduced the non-geometric Landau–Ginzburg orientifolds; Rajaguru,
Sengupta and Wrase study their Minkowski vacua and tadpoles. Morros, Walcher and You (2026) found the $2^6$ charge to be
20 rather than 40, and Chen, van de Heisteeg and Vafa (JHEP 2025) use 20; they also found tadpole-saturating de Sitter
saddles with all moduli at symmetric points, whereas the minima here are of the bulk potential only. Ishiguro and
Otsuka ran the random search mentioned above, and Ishiguro, Kai and Otsuka supplied the twisted-field expansion used
for one twisted direction. Giddings, Kachru and Polchinski fix the sign of the charge carried by imaginary-self-dual
flux.

Moving a critical point to the origin and solving for fluxes is a standard technique (Dibitetto, Guarino and Roest;
Danielsson and Dibitetto). Blåbäck, Danielsson and Dibitetto found tachyon-free de Sitter points in a non-isotropic
type IIB model with non-geometric fluxes, and de Carlos, Guarino and Moreno combined flux algebras with no-go theorems
in non-geometric models. Kimura used discriminants of the two superpotential pieces to classify supersymmetric anti-de
Sitter and Minkowski solutions, and Covi et al. used a different cubic, built from Kähler intersection numbers, to
diagnose metastability in no-scale models. AbdusSalam, Gao, Leontaris and Shukla extended the method of Prieto, Quirant
and Shukla to a fourteen-flux model with its own undecided list, and Shukla showed that specific orientifolds impose
further Bianchi identities on the fluxes.

Two other Evidence Press releases also ask whether a flux model has a stable de Sitter point, in different settings:
[A gradient bound for all Bianchi-compatible fluxes in a rigid type IIA orientifold
truncation](/releases/rigid-orientifold-gradient-bound/) closes an undecided flux class of Shukla's rigid orientifold
by a slope bound, and [Instability of three-dimensional de Sitter candidates supported by flux and Casimir
energy](/releases/flux-casimir-three-dimensional-instability/) rules out stable flux–Casimir balances with three large
dimensions.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| String phenomenologists building flux models of de Sitter space | Discard flux choices with $\Delta(B) \geq 0$ before any minimisation | Applies to the isotropic two-field reduction of a concrete model |
| Researchers on Landau–Ginzburg orientifolds | Benchmarks: certified minima at charges 12 and 20 | Bulk potential only; strong or moderate coupling; embedding not constructed |
| Researchers on non-geometric flux vacua | The 29 patterns decided, with certificates to reuse | Two-field model, not the general type IIA class |
| Computational algebraists | A worked use of exact rational sum-of-squares certificates on a physics question | Candidate Gram matrices came from floating point; only the exact checks carry weight |

## Why the problem matters

Whether string theory has stable de Sitter vacua bears on how it could describe an accelerating universe, and it is
the subject of the de Sitter swampland conjectures. In explicit flux models much of the evidence comes from numerical
searches, and a search that finds nothing is not a proof. A model small enough for exact statements shows which
obstructions are structural (here, a discriminant) and which disappear once fluxes are chosen with care (here, the need
for D3-branes in the bulk tadpole equation of this model).

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or GitHub and read `README.md`, then `manuscript.pdf`.
2. From the root of the package (the scripts import each other, so do not use `python -I`), run:

```
uv run --no-project --python 3.12 \
  --with sympy==1.14.0 --with mpmath==1.3.0 \
  --with numpy==2.3.5 \
  python3 -B -O code/run_all.py
```

3. This runs every exact checker under `python -O`, compares each output with `results/` byte for byte, runs both
   tamper controls of the saddle certificates and prints "ALL CHECKS PASSED" (about 20 seconds).
4. The floating-point survey, an illustration that no proof uses, runs the same way with `code/survey.py` (about 7
   seconds); `tools/compare_survey.py` states its comparison tolerance.

These checks confirm the encoded identities, certificates and examples. The universal statements rest on the written
proofs, and the correspondence with the equations of Prieto, Quirant and Shukla rests on reading their paper.

## The most valuable next projects

1. **Full lattice.** Construct the embedding of the charge-12 and charge-20 fluxes in the full integral cycle lattice
   of the Landau–Ginzburg orientifolds, and test the remaining moduli.
2. **Weak coupling.** Find tadpole-compatible minima at weak coupling, where the dilaton Kähler correction is small.
3. **More fields.** Decide whether the 13 saddle-only patterns stay saddle-only with independent moduli in each
   sector, as in the general type IIA class.
4. **Barriers.** Certify barrier heights between the minima and nearby saddles.

## What is in the evidence package

The manuscript (`manuscript.pdf`, 11 pages, and `manuscript.tex`, with the AI-use statement in Section 8);
`code/verify.py`, `code/charges.py`, `code/one_twist.py` and `code/extensions.py` (exact and interval checks for
Sections 3–6); `code/saddles/` (the six sum-of-squares certificates, the checker and a second implementation using
plain Python fractions); `code/run_all.py`; `code/survey.py` (floating point, illustration only); recorded outputs in
`results/`; pinned `requirements.txt`; `README.md`, `AI_INDEX.md` (claims and evidence map), `REVIEW_SUMMARY.md`,
`RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`, `.zenodo.json`,
`LICENSE.md`, `MANIFEST.sha256`, `tools/compare_survey.py` and the CI workflow.
