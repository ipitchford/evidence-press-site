## Summary

Our universe is expanding at an accelerating rate. One way a theory of gravity can describe this is a **de Sitter
vacuum**: a state in which every scalar field sits still while the stored energy stays positive. For such a state to
last, it must also be **stable**: nudging any field slightly must cost energy, so that the field rolls back rather than
away.

String theory and supergravity have more dimensions than we see. In a **compactification**, the extra dimensions are
curled into a small internal geometry. Two ingredients can then compete. **Flux**, a field strength threaded through the
internal geometry, stores positive energy. The vacuum fluctuations of massless fields add a **Casimir energy**, which
can be negative. These two effects change differently as the internal space grows or shrinks, so they can balance at a
particular volume. Balancing the volume is not enough, however. The internal space can also change **shape**, and the
coupling of the theory can change too. Each of these directions must also resist small perturbations.

Valeixo Bento and Montero (2026) ruled out such de Sitter minima in their flux–Casimir models when more than three
spacetime dimensions remain large. They left several cases with exactly three large dimensions open, including a region
of parameters for an eight-dimensional torus. **This paper closes three specified sectors of those open cases. None of
them gives a stable de Sitter vacuum in the model studied:**

- **Half-maximal parent theories in 7 to 10 dimensions.** Changing the internal size and the coupling together lowers
  the energy, even where changing either one alone raises it.
- **Type II string theory on a flat seven-dimensional internal space.** When an electric Neveu–Schwarz flux is present,
  the field equations force the external curvature to be zero, so the solution is not de Sitter at all. Without that
  flux, and with the coupling free to vary, a previously known instability of the coupling applies.
- **Eleven-dimensional supergravity on an eight-dimensional torus.** A combined change of size and shape lowers the
  energy at every positive stationary point. The lightest mass squared is at most about $-6.16$ in units of the
  expansion rate squared.

In de Sitter space any negative mass squared makes the field grow. The order-one bounds proved here make it grow on
roughly the expansion timescale.

> **Where the candidates would sit, and what is not claimed.** For a cubic eight-torus with unit magnetic flux and
> antiperiodic fermions on all eight cycles, the radius balance places each cycle length between approximately
> **4.3 and 5.7 reduced eleven-dimensional Planck lengths**. In the paper's words, "These are only a few reduced Planck
> lengths per cycle". This is a conditional estimate, not a constructed solution, and it does not by itself prove that
> every correction is large. The results concern the displayed leading-order energy functions only: **no effective-theory
> control is claimed** in any of the three sectors.

## Summary for specialists

*This section states the three theorems precisely. The Summary above carries the main message.*

All statements concern the two-derivative flux action plus the one-loop Casimir term of free massless fields, with three
external dimensions. Masses are measured in units of the three-dimensional Hubble parameter $H$, with the scalar mass
operator $G^{-1}\nabla^2V$ in the convention $R_3=6V=6H^2$.

**Theorem 1 (half-maximal parents).** For ungauged half-maximal parent theories in dimensions $D=7,8,9,10$, with
spectator moduli and magnetic fluxes fixed, the internal radius and dilaton surviving as physical scalars, and the
stated four-term potential (magnetic two- and three-form flux, an electric three-form eliminated at fixed charge, and one
massless Casimir term), every positive critical point satisfies

$$\frac{m_{\min}^2}{H^2}\le-\frac{120}{D+6}.$$

That is $-120/13$, $-60/7$, $-8$ and $-15/2$ for $D=7,8,9,10$. The bound comes from the mixed radius–dilaton
direction. Within the two-field family with freely varying nonnegative flux coefficients it is approached as
$A/B\to\infty$; for $D=9$ it is already attained at finite coefficients, and for $D=7,8,10$ it is not.

**Theorem 2 (type II).** Take an unwarped string-frame direct product $M_3\times X^7$ with $X$ compact, constant
dilaton, closed and co-closed (harmonic) RR field strengths, and a Casimir contribution with no dilaton or form source
and zero integrated stress trace. If the external Neveu–Schwarz three-form is nonzero, then $R_3=-\langle R_7\rangle_X$,
so a flat internal metric forces zero external curvature. On the zero-electric branch, when the universal dilaton
survives, every positive stationary point has $m_{\min}^2/H^2\le-6$; this recovers the known branch of Parameswaran and
Serra (2024). A sufficient flux-to-spectral-gap condition extends the electric-branch argument to spatially varying
fluxes on unwarped flat products with constant dilaton.

**Theorem 3 (M-theory on $T^8$).** In the source-free harmonic-flux reduction of eleven-dimensional supergravity on a
flat eight-torus, with the one-loop Casimir term of the massless supergravity multiplet and an ordinary spin structure,
every positive critical point that obeys the four-form field equation satisfies

$$\frac{m_{\min}^2}{H^2}\le-\kappa_*<-6,$$

$$\kappa_*=\frac{5098}{385}-\frac{6\sqrt{24950409}}{4235},$$

$$6.16476254<\kappa_*<6.16476255.$$

The constant $\kappa_*$ is the optimum of the two explicit upper bounds used in the proof. It is not asserted to be the
optimal bound over physical compactifications.

## Technical account

*This section sketches how each proof works.*

A negative second derivative along one physical scalar direction is enough to rule out a local minimum. The proofs
choose that direction carefully, then divide its second derivative by the squared kinetic length of the variation (a
Rayleigh quotient). This bounds the lightest mass from above even when other fields mix with the chosen direction.

**Half-maximal parents.** Each energy term is an exponential of the shifted dilaton $x$ and the log-radius $y$. Along
the mixed direction $L=3\partial_x-2\partial_y$, three of the four terms have weight 24 and the fourth has weight 20, so

$$(L-20)(L-24)V_0=0.$$

At a critical point $LV_0=0$, which leaves $L^2V_0=-480V_0$ whatever the coefficient values. The vector $(3,-2)$ has
squared kinetic length $36+4n$ with $n=D-3$, and dividing gives $-120/(D+6)$. Both diagonal entries of the Hessian are
positive, so testing the radius and the dilaton separately would miss the instability.

**Type II.** In three external dimensions the Neveu–Schwarz three-form can be proportional to the spacetime volume form.
The RR form equations then impose two wedge constraints. Together they force the magnetic and electric parts of the
relevant RR field to have equal internal norm, so its Lorentzian norm vanishes and their contributions cancel in the
trace that fixes the external curvature. This leaves $R_3=-\langle R_7\rangle_X$. A flat internal space therefore gives
zero curvature. The curvature conclusion also holds if the Lorentzian contraction is written with the opposite sign.

**Eight-torus.** Stationarity of the internal three-form axions gives $\ell\wedge B=0$, where $\ell$ is the electric
one-form and $B$ the magnetic four-form. So $B=\hat\ell\wedge b_3$ with $b_3$ on the seven-plane $W=\ker\ell$. Metric
changes that keep this structure are physical torus moduli at fixed flux charge. Two families give the bound, both
written in terms of the electric-to-magnetic energy ratio $r$, with $0\le r<1$ at positive energy:

- the 27 volume-preserving shape changes of $W$, whose averaged second derivative gives an upper bound $g(r)$ that
  decreases with $r$;
- one mixed change that stretches the line normal to $W$ twice as fast as $W$ itself (metric scaled by $e^{4u}$ and
  $e^{2u}$), giving an upper bound $j(r)$ that increases with $r$.

The Casimir energy is a lattice sum over winding vectors with **positive weights**. Normalised, these weights form a
probability distribution, and the moment inequality $\mathbb E[t^2]\ge(\mathbb E[t])^2$ controls both second
derivatives without evaluating the infinite sum. The lower envelope of $j$ and $g$ is largest where the two curves cross,
at $r_*\approx0.717379$, and its value there is $-\kappa_*$. At $r=0$ the uniform radial test alone gives $-9$.

The restriction to $W$ matters. At $r=4/5$ the full-torus shape trace built from the eigenvalues of Aparici, Basile,
Valeixo Bento and Montero is positive and the radial curvature vanishes, so both of those tests can miss the
instability. The transverse trace there is at most $-50714A/5775$.

## Evidence, assurance and limitations

**What the evidence is.** The universal statements rest on written proofs. Three exact SymPy programs check the algebra
on which they depend: the exponential weights and the mixed Hessian, the Lorentzian sign identities on 175 nonzero flux
pairs, the exterior-cube coefficient $216/7$ on 630 basis and polarisation tests, the winding-trace and mixed-direction
derivatives, the crossing polynomial, and the rational enclosures $0.71737880<r_*<0.71737882$ and
$6.16476254<\kappa_*<6.16476255$. The programs do not perform the physical reductions, evaluate the infinite Casimir sum
or search for vacua. The figure in the paper is an illustration drawn from the proved formulas.

**Replay.** The publisher replayed all three checkers from a fresh copy under `python -O` (CPython 3.12.11, SymPy
1.14.0), with outputs byte-identical to the shipped results. One deliberately altered value per checker made it fail.
Continuous integration on Linux repeats these checks on the tagged commit. This is a producer replay, not independent
reproduction.

**Review.** Codex (gpt-6-astra) led the research. The candidate received a combined five-role review by the same model,
a revision with a bounded extension (which sharpened the eight-torus bound from $-4$ to $-\kappa_*$), a targeted
same-model follow-up and a local replay. Claude then carried out a cross-model proof audit, recorded as AI-assisted
adversarial review. It re-derived the normalisations, Hessians and trace identities, and recomputed $\kappa_*$
independently to 30 digits. It found no blocking issue, and its context and scope requests were addressed without
changing any theorem's conclusion. Two additions made after that audit, the Section 4.1 scale estimate and the wording
on when the Theorem 1 bound is attained, had local checks and a same-context readback, not a second Claude audit. This is
internal AI-assisted review, not external peer review, independent experimental validation or formal verification. The
release remains an **unrefereed candidate**.

**Where the candidates would sit.** Section 4.1 of the paper asks where flux quantisation places the eight-torus
candidates. Take a cubic torus with unit magnetic flux and antiperiodic fermions on all eight cycles. The necessary
radius balance then places the cycle length between approximately **4.3 and 5.7 reduced eleven-dimensional Planck
lengths**. These are only a few reduced Planck lengths per cycle, and increasing the magnetic flux makes them smaller,
not larger. The external curvature at this balance can still be small, and the paper notes that the small cycle length
does not by itself prove that every correction is large. The estimate is conditional: it is not a constructed critical
point, and it imposes neither all the shape and axion equations nor electric-charge quantisation. It covers neither
anisotropic limits nor weak string coupling, and it bounds no corrections. **No effective-theory control is claimed**
for any of the three sectors, and the freely varying coefficients of Theorem 1 carry no large-volume or weak-coupling
guarantee.

**Scope.** The results concern the displayed leading potentials and the stated flux, geometry and field-content
assumptions. They do not bound omitted quantum or higher-derivative corrections. Flat eight-dimensional quotients with
nontrivial holonomy, warping and localised sources need other arguments. The four-dimensional de Sitter question is not
decided.

## Relationship to earlier work

Valeixo Bento and Montero derived the massless Casimir energy on general Riemann-flat manifolds, then ruled out minima
with more than three external dimensions in their flux–Casimir models and left the three-dimensional cases, including a
two-modulus feasibility region for the eight-torus, open. Parameswaran and Serra supplied the type II field equations
and trace, and found the zero-electric instability. Aparici, Basile and Risso found numerical shape instabilities in
scale-separated anti-de Sitter Casimir vacua. Aparici, Basile, Valeixo Bento and Montero (arXiv:2610.27058) developed the
full torus shape-Laplacian test. Álvarez-García, Basile, Chen and Vafa (arXiv:2611.10116) studied quasi-de Sitter
control, including shape limits, which is a different question from the finite-modulus test here. The half-maximal
action is taken from Hohm, Sen and Zwiebach, and one check of the type II algebra is compared with known mixed-flux solutions of Figueroa-O'Farrill and Hustler.
The idea that Casimir compactifications can be unstable to shape changes is not new here. This paper adds the mixed
radius–dilaton direction, the closure of the type II electric branch, and the finite-modulus transverse and mixed bound
on $T^8$.

Two other Evidence Press releases in the same batch also concern de Sitter space, with no overlap in method or results:
a gradient bound in a type IIA orientifold model, which includes the localised sources that the present models exclude,
and a study of how to count repeated levels in the static-patch spectrum of three-dimensional de Sitter quantum gravity.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers building flux or Casimir compactifications | Reject proposed stationary points that fail the mixed or transverse tests within these leading models | Applies only to the stated potentials, field content and flat geometries |
| Swampland and de Sitter researchers | A finite-modulus instability result in three sectors that an earlier classification left open | Says nothing about the four-dimensional question or about controlled vacua |
| Authors of vacuum searches | The type II form equations give a consistency condition that a search over independent flux energies can miss | Requires harmonic flux, or the stated gap condition, on unwarped flat products |
| Readers judging assurance | Written proofs with exact algebraic checks and an explicit scale estimate | Unrefereed; internal AI-assisted review only; estimated cycles of only a few Planck lengths |

## Why the problem matters

Whether string theory admits stable de Sitter vacua is one of the central open questions connecting quantum gravity to
cosmology. Constructions without localised sources are attractive because they avoid some of the hardest ingredients to
control, but every candidate must survive every scalar direction. Closing the cases that an earlier classification left
open tells researchers which simple flux–Casimir models no longer need to be searched. The scale estimate adds a second
caution: on the eight-torus the excluded candidates would sit at only a few reduced Planck lengths per cycle, so even
before this instability their leading-order description had not been shown to be under control.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub, then use Python 3.12 or later with SymPy 1.14.0 from the package root:

```sh
python -I -B -O verify_main.py
python -I -B -O verify_transverse.py
python -I -B -O verify_extension.py
```

Each must exit zero, and its output must match the corresponding file in `results/` byte for byte. Every check raises an
explicit error, so `-O` does not disable it. `pdflatex -halt-on-error paper.tex`, run twice, builds the paper;
`python -I -B plot_mass.py` (with `requirements-plot.txt`) redraws the illustrative figure. `REPLAY_RECEIPT.md` and
`ENVIRONMENT.txt` record the release replay and the negative controls.

## The most valuable next projects

1. **Quotients.** Extend the transverse-trace argument to flat eight-dimensional quotients with nontrivial holonomy,
   where some shape directions are projected out and the Casimir sum changes.
2. **A larger constant.** Optimise the full two-dimensional block Hessian on $T^8$ to see whether a constant larger than
   $\kappa_*$ follows.
3. **The scale estimate.** Turn the Section 4.1 estimate into a full analysis: impose the shape and axion equations and
   electric-charge quantisation, and treat anisotropic tori.
4. **Corrections.** Estimate the leading omitted corrections at these scales and test whether any could reverse the sign
   of the instability.

## What is in the evidence package

| File | Purpose |
|---|---|
| `paper.pdf`, `paper.tex` | The paper: definitions, proofs, source comparisons and limitations |
| `verify_main.py`, `verify_transverse.py`, `verify_extension.py` | Exact algebraic checks and finite examples |
| `results/` | Reference outputs and the original interpreter record |
| `mass_bounds.pdf`, `plot_mass.py` | Illustrative figure of the three $T^8$ bounds and its script |
| `REVIEW_SUMMARY.md` | Internal AI-assisted review and cross-model audit, with dispositions |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt` | Release replay, interpreter, negative controls and comparison policy |
| `RESEARCH_GATES.json` | Contribution map, sources read and limitation triage |
| `AI_INDEX.md`, `CITATION.cff`, `refs.bib`, `MANIFEST.sha256` | Machine-readable guide, citation, bibliography and file hashes |
| `.github/workflows/replay.yml` | Continuous-integration replay with the negative controls |
