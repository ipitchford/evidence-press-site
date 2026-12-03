## Summary

Our universe is expanding at an accelerating rate. One way a theory can describe this is a **de Sitter vacuum**: a
state in which every scalar field stays constant while the energy stored in the fields, the potential, stays positive.
A first test of any proposed effective potential is therefore simple to state: does it have a stationary point, a
place where every slope is zero, at positive height? If not, it cannot describe such a vacuum.

String theory produces many candidate potentials from "fluxes", field strengths threaded through the six hidden
dimensions. This release studies one carefully specified example: the eight real fields of the untwisted sector of a
rigid type IIA orientifold of the six-torus divided by $\mathbb{Z}_3 \times \mathbb{Z}_3$, in the form written down by
Shukla (2021). The fluxes must satisfy consistency conditions, the Bianchi identities, whose solutions fall into eight
classes. Shukla's analytic tests excluded positive stationary points in seven of them; the generic class, called S8,
escaped those tests (a limited numerical search found no de Sitter vacuum there) and was left undecided.

**This release closes that case for this potential.**

- **Factorisation.** The consistency conditions force the eight NS flux coefficients to factor into three pairs,
  including every case in which some coefficients vanish.
- **Change of coordinates.** Changing the three complex field coordinates then turns the NS flux polynomial into a
  constant, while the complete real potential and its kinetic metric keep their form.
- **The bound.** An earlier bound of Hertzberg, Kachru, Taylor and Tegmark now applies on every branch, including S8:
  wherever the potential is positive it is too steep to have a stationary point, even an unstable one.
- **How sharp it is.** An example with integer coefficients meets the bound exactly. And an added correction can
  create a positive stationary point only if its value, or one of two specified, flux-dependent slopes, exceeds about
  **4.89%** of the sum of the positive classical flux energies. That threshold is sharp for arbitrary smooth local
  corrections.

The result concerns this one potential. It does not exclude de Sitter vacua in string theory generally.

## Summary for specialists

Let $V_0$ be the real scalar potential of Shukla's rigid type IIA $T^6/(\mathbb{Z}_3 \times \mathbb{Z}_3)$ orientifold
truncation (Eq. (4.31), with the Bianchi identities (3.12) and (4.34)), in the eight real fields $D, \xi, t_i, b_i$ of
the untwisted sector, with kinetic term $-G_{ab}\,\partial\phi^a\partial\phi^b/2$. An interior point has
$u = e^{-D} > 0$, all $t_i > 0$ and finite real axions.

- **Theorem 1.** For every real choice of fluxes satisfying the Bianchi identities, at every interior point with
  $V_0 > 0$,

  $$\epsilon_V=\frac{\|\nabla V_0\|^2}{2V_0^2}\geq\frac{27}{13}.$$

  In particular S8 admits no positive critical point, including a saddle. The bound holds for arbitrary real
  Ramond–Ramond coefficients and hence for any subset satisfying further arithmetic constraints.
- **Lemma 1.** A nonzero NS polynomial $B$ satisfying the identities factors as
  $B = \lambda \prod_i (p_i + s_i T_i)$ with real $(p_i, s_i) \neq (0, 0)$, including all solutions with zero
  coefficients.
- **Proposition 1.** The constant $27/13$ is attained with integer coefficients in the displayed basis: $B = 1$,
  $A = -T_1T_2T_3$, zero axions, $u = 2\mathcal{V}$.
- **Theorem 2.** Let $\delta V$ be a differentiable correction, $P > 0$ the sum of the NS and RR flux energies, and
  $X$, $Y$ the flux-dependent vector fields of Sections 4–5. Let $\eta$ be the largest of $|\delta V|/P$,
  $|X\delta V|/(9P)$ and $|Y\delta V|/(3P)$. At any stationary point of $V_0 + \delta V$ with strictly positive energy,

  $$\eta > c_* = \frac{3}{37+4\sqrt{37}},$$

  and $c_* \approx 0.0489$. The constant is optimal for these three tests when the correction class allows all first
  jets (values and first derivatives at the point).
- **Proposition 2.** The limiting energy fractions are realised with integer $A$, $B$ and pairing
  $B^{\mathsf T}\Omega A = 1$, so the infimum is approached with integer coefficients and real (unquantised) field
  values.

## Technical account

**Factorisation.** Write the eight NS coefficients as a polynomial, linear in each $T_i$,

$$B(T)=h+\textstyle\sum_i w_iT_i$$

$$\quad+\textstyle\sum_i q_iT_jT_k+rT_1T_2T_3,$$

where $\{j, k\}$ are the two indices other than $i$. Its coefficients form a real $2 \times 2 \times 2$ tensor, and the
Bianchi identities are exactly the vanishing of the $2 \times 2$ minors of its flattenings. A tensor with all those
minors zero has rank at most one, whatever its zero pattern, so $B$ is a product of three linear factors. Shukla's
Eq. (4.42) already displays the generic factorisation; the tensor argument covers the zero-entry cases as well.

**Change of coordinates.** The real potential is a sum of an RR norm, an NS norm and a localised-source pairing, each
built from matrices that act separately on the three tensor indices. A real $SL(2, \mathbb{R})$ fractional-linear
change of each $T_i$, applied simultaneously to the fields and to both flux tensors, preserves both norm terms, the
pairing and the kinetic metric, and sends the factorised $B$ to a constant. These are changes of field coordinates in
the four-dimensional potential, not asserted string dualities. For integer tensors, $SL(2, \mathbb{Z})$ changes reduce
$B$ to its signed content.

**Gradient bound.** With $B$ constant and the axions held fixed, each term of the potential scales with a definite
weight under the dilaton–volume vector field $X = 3\partial_D - \sum_i t_i\partial_{t_i}$:

$$XV_0=9V_0+\textstyle\sum_p pV_{F_p}\geq 9V_0,$$

since every Ramond–Ramond energy $V_{F_p}$ is nonnegative. In the real kinetic metric $\|X\|^2 = 39/2$.
Cauchy–Schwarz then gives $\|\nabla V_0\|/V_0 \geq 9/\sqrt{39/2}$, which is $\epsilon_V \geq 27/13$, the constant of
Hertzberg, Kachru, Taylor and Tegmark. Because $X$ and the inequality transport back to the original coordinates, the
bound holds on every branch.

**Correction threshold.** The gradient bound is measured against the signed potential, which can be small because
much larger terms nearly cancel. Theorem 2 therefore measures a correction against $P$, the sum of the positive flux
energies. A stationary point of $V_0 + \delta V$ with positive energy forces the value of $\delta V$ and its derivatives
along $X$ and $Y = 3\partial_D - X$ to balance the classical terms. If $\eta \leq c_*$, bounding the energy fractions
gives $259\eta^2 - 74\eta + 3 < 0$, which is impossible at or below the polynomial's smaller root,
$c_* = 3/(37 + 4\sqrt{37})$. Optimality is near-immediate once the limiting fractions are found, because the
correction class permits arbitrary values and first derivatives at the point; Proposition 2 realises those fractions
with integer coefficients and a smooth local correction.

**Source-term sign.** The paper uses the sign of the localised-source term printed in Shukla (4.31). Reconstructing
the potential from the holomorphic Kähler potential and superpotential of (4.32) gives the same magnitude with the
opposite sign. Theorem 1 uses only the scaling weight of this term, which is the same for either sign, and the proof
of Theorem 2 allows either sign; the two examples are stated in the convention of Eq. (2) of the paper. "Positive" and
"negative" source refer to that equation, not to physical O6/D6 charge assignments.

## Evidence, assurance and limitations

- **Proofs.** The universal claims rest on written proofs in the seven-page manuscript.
- **Exact checks.** Three Python scripts check exact algebraic identities with SymPy: the flattening-minor form of the
  Bianchi identities, covariance of the norm factors and the pairing, the scaling constant, the full eight-field
  gradients of both examples, the quadratic gap and its smaller root, and nine finite covariance examples (eight
  monomial tensors and one fully nonzero tensor). Every pass/fail decision is exact. The scripts do not parse the
  source papers; correspondence with Shukla's equations was checked by reading them.
- **Replay.** The publisher replayed all three checks from a fresh copy under `python -O` with CPython 3.12.11 and
  SymPy 1.14.0; every output matched the archived results byte for byte, and three deliberately altered checkers
  failed. GitHub Actions repeats this on Linux on every push.
- **Assurance.** Preparation and review were AI-assisted. Codex (gpt-6-astra) led the work: a Codex lead and source
  worker read all five cited papers in full and prepared the candidate, and the internal review was same-model Codex
  work (a combined five-role review panel, one revision round with two extensions, a targeted re-review of the changed
  arguments, and the replay). Claude then carried out a cross-model proof audit, recorded as AI-assisted adversarial
  review. It re-derived the source-to-potential map, the rank condition on every stratum, the metric, the strict
  correction inequality and both examples, and found no blocking issue. Its requests (the source-sign statement, a
  plain opening to the abstract and three wording clarifications) were applied without changing any theorem. This is
  an unrefereed candidate: no external peer review and no independent external verification is claimed.

Limits:

- The result concerns the specified tree-level eight-field potential. It omits nine blow-up modes, open-string fields
  and effects beyond that model.
- Integer coefficients do not establish every global compactification constraint, such as tadpole cancellation.
- The equality example has a positive source term in the convention of Eq. (2); it does not establish sharpness for a
  subset with a prescribed negative source or further charge conditions.
- The sharp correction construction prescribes a local function. It does not demonstrate a realizable string
  correction or a stable vacuum.
- The literature search was of limited scope and is not a novelty certificate.

## Relationship to earlier work

Hertzberg, Kachru, Taylor and Tegmark (2007) derived $\epsilon_V \geq 27/13$ for type IIA compactifications with
ordinary $H$ and Ramond–Ramond fluxes. Flauger, Paban, Robbins and Wrase (2009) recovered it for the same orientifold
with a geometric flux, by rotating its one allowed metric flux into $H$; their search omitted the nongeometric $Q$ and
$R$ fluxes. De Carlos, Guarino and Moreno (2010) used fractional-linear field changes to transfer no-go criteria for
nongeometric fluxes in a different, isotropic $\mathbb{Z}_2 \times \mathbb{Z}_2$ model. Shukla (2021) set up the rigid
model studied here, excluded classes S1–S7 analytically and left S8 open. Prieto, Quirant and Shukla (2024) obtained
restrictions under an F-term ansatz, which is not an all-point bound on the complete constraint locus. The
contribution here is the complete reduction of this model's Bianchi locus, including generic $Q$ and $R$ and all
zero-entry cases, with the whole real potential transformed, plus the correction threshold and the two attainability
results.

Two other Evidence Press releases published alongside this one also concern de Sitter space, by different methods and
in different settings: [Instability of three-dimensional de Sitter candidates supported by flux and Casimir
energy](/releases/flux-casimir-three-dimensional-instability/) and [How should the repeated levels of the de Sitter
static-patch spectrum be counted?](/releases/ds3-static-patch-repeated-levels/)

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on flux compactifications and de Sitter constructions | An explicit gradient certificate for every coefficient pattern allowed by this model's Bianchi identities | Applies to the stated tree-level eight-field potential and metric only |
| Researchers on corrections to effective potentials | A necessary size test for a correction that stays useful when classical energies cancel | Needs control of the correction's value and two directional derivatives; no microscopic correction is modelled |
| Researchers on nongeometric fluxes | A worked case where rank-one structure and field-coordinate changes settle a generic branch | The coordinate changes are not asserted string dualities |
| Students of no-go arguments | A short, complete example of a scaling (Cauchy–Schwarz) no-go and of how sharp it is | Not a statement about string theory as a whole |

## Why the problem matters

Whether string theory admits controlled de Sitter vacua is an open and much-debated question. Much of the evidence
comes from specific models, and a model with an undecided flux class leaves a gap in that evidence. Closing S8 for this
potential removes one such gap, and the correction threshold gives a minimum size that a correction would need to
reopen it, a question that the classical bound alone cannot answer.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or GitHub and read `README.md`, then `orientifold.pdf`.
2. Use Python 3.12 with SymPy 1.14.0 (`requirements.txt`). From the package root, run
   `EP_CHECK_PYTHON=/absolute/path/to/python3 sh run_checks.sh`; each checker runs under `-I -B -O` in a few seconds.
3. Compare the three outputs with `results/verify.txt`, `results/verify_robustness.txt` and
   `results/verify_extensions.txt`; they should be byte-identical.
4. For a negative control, change one exact value in a checker (the three changes are listed in `ENVIRONMENT.txt`,
   and the exact edits are in the CI workflow) and confirm that it exits with "Check failed".
5. `sh build.sh build` rebuilds the PDF with pdfLaTeX.

These checks confirm the encoded identities and examples. The universal statements rest on the proofs, and
correspondence with Shukla's equations rests on reading the cited equations (Sections 1 and 3 of the paper give the
equation numbers).

## The most valuable next projects

1. **Blow-up modes.** Include the nine twisted-sector blow-up modes and ask whether the bound, or a weaker one,
   survives.
2. **Global constraints.** Decide whether the equality and threshold examples can satisfy global tadpole conditions,
   or find the best constant on the subset with a prescribed negative source.
3. **Real corrections.** Estimate the value and the $X$ and $Y$ derivatives of an actual $\alpha'$ or string-loop
   correction in this model and compare them with the 4.89% threshold.
4. **Other models.** Apply the rank-one reduction to other rigid orientifolds with nongeometric fluxes.

## What is in the evidence package

The paper (`orientifold.tex` with `robustness.tex`, and `orientifold.pdf`, seven pages, with the AI-use statement in
Section 6); `verify.py`, `verify_robustness.py` and `verify_extensions.py` (SymPy) with their archived outputs in
`results/`; `run_checks.sh`, `build.sh` and `requirements.txt`; `README.md` (plain-English overview and commands),
`AI_INDEX.md` (claims and evidence map), `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`,
`ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`, `.zenodo.json`, `LICENSE-CC0.txt`, `LICENSE-MIT.txt`,
`MANIFEST.sha256` and the CI workflow.
