## Summary

**The setting.** A propagator describes how a quantum field responds when it is disturbed. At timelike energies its
imaginary part is the field's spectrum: the states, with their weights, to which the field can couple. For a field that
behaves like ordinary matter that spectrum is positive. Whether gravity can have a positive spectrum of this kind bears
on the idea that quantum gravity reaches a scale-independent ultraviolet fixed point while keeping probabilities
sensible (unitarity).

**The calculations tested.** Recent work computes the graviton propagator directly in Lorentzian (real-time)
signature, where spectra can be read off. Fehre and colleagues (2023) computed a graviton spectral function this way.
In their preprint arXiv:2507.22169v1, Pawlowski, Reichert and Wessely (PRW) fed a scattering continuum back into an
on-shell flow. Assant, Litim and Reichert (ALR, arXiv, June 2026) treated the transverse-traceless and scalar modes
together and compared several renormalisation conditions. A calculation of this kind can produce a positive spectrum
in two steps. It integrates a flow equation for the *inverse* propagator, and then reconstructs a propagator from the
timelike discontinuity of the reciprocal.

**The consistency question.** The two steps must agree: the reconstructed propagator has to give back the reciprocal
of the inverse that the flow produced. A singularity away from the timelike axis, such as a pole at spacelike
momentum, would be invisible to the second step. This release tests that agreement for one printed approximation: the
gauge-fixed, on-shell transverse-traceless truncation of ALR (their scheme (iii)).

> **In the printed flow, the energy band from one to three Planck masses alone uses more than 1.558 times the inverse
> absorption that the massless graviton pole allows. An exact arithmetic certificate establishes this; the pole
> permits at most one.**

- **A budget from positivity.** A classical representation theorem turns two numbers of any positive propagator, the
  weight of its massless pole and its total spectral weight, into a ceiling on how much absorption its inverse may
  have (Proposition 1).
- **The printed flow exceeds it.** Integrated to zero cutoff, the displayed graviton and ghost flows use up the whole
  budget for unit total weight by about 1.13 Planck masses. On the band from one to three Planck masses the
  dimensionless cost lies between 1.558342274 and 1.558648699, enclosed with integer and rational arithmetic. Keeping
  the massless pole would require cutting the band's absorption by more than 35.8%.
- **The smallest repair.** For any fixed finite total weight, the paper gives the exact minimum weighted change of the
  absorption on a finite band that restores the budget, and shows that it is attained (Proposition 2). The minimiser
  is a positive two-point function chosen for the purpose; it is not a new gravity flow.
- **Where the missing piece sits.** With the specified subtraction constants, the integrated inverse vanishes at one
  spacelike momentum, near 1.25 Planck masses. Its reciprocal therefore has an extra pole that a reconstruction from
  the timelike spectrum leaves out. Removing that pole keeps the positive timelike spectrum but changes the inverse:
  the finite infrared coefficient of the Weyl-curvature form factor moves from $-0.00638$ to $+0.00371$, matching the
  value ALR report, in the stated reconstruction convention.

The result concerns the printed gauge-fixed truncation. It leaves open whether a gravitational ultraviolet fixed point
exists or is unitary, and the spacelike pole implies neither a physical graviton mass nor an instability of the exact
theory.

## Summary for specialists

Let $G(z)=\int_{[0,\infty)}\mu(dt)/(z+t)$ be a positive unsubtracted Källén–Lehmann (Stieltjes) propagator with
$\int(1+t)^{-1}\mu(dt)<\infty$, massless residue $R=\mu(\{0\})>0$ and total weight $M=\mu([0,\infty))$, possibly
infinite. Put $F=1/G$ and let $b(s)=-\operatorname{Im}F(-s-i0)$ be the absorption on the lower timelike lip.

- **Proposition 1 (inverse spectral sum rule).** For every finite $S$,

  $$I(S)=\frac1\pi\int_0^S\frac{b(s)}{s^2}\,ds\le\frac1R-\frac1M.$$

  It follows from the reciprocal Stieltjes / complete Bernstein representation (Berg).
- **Proposition 2 (least change on a finite band).** Fix finite $0<R\le M$, a band $W=[s_1,s_2]$ with
  $0<s_1<s_2<\infty$, and a measurable target $b_0\ge0$ of finite weighted cost $C_0$ on $W$. Over all such positive
  propagators, the least weighted $L^1$ change of the inverse absorption on $W$ is

  $$\max\{C_0-(1/R-1/M),\,0\},$$

  and it is attained. The optimiser lies in the class of positive two-point functions; it does not construct a
  gravity flow.

For ALR scheme (iii) ($g_*=380\pi/1017$, $Z=1.6$, kernel $P(w)=5+56w-64w^2$, zero initial absorption) integrated to
zero cutoff, the cumulative cost reaches the unit-weight bound at $1.1264\,M_{\rm Pl}$ and the pole-only bound at
$1.9837\,M_{\rm Pl}$ (numerical roots; unreduced $M_{\rm Pl}=G_N^{-1/2}$). For the dimensionless cost $I$ of the band
$[1,3]\,M_{\rm Pl}$, an exact rational enclosure gives

$$1.558342274<I<1.558648699,$$

against a pole capacity of 1. The required reductions
exceed 35.8% (pole only) and 75.9% (unit weight). With the same on-shell kernels and zero initial absorption, any
nonnegative running coupling that is not almost everywhere zero makes the budget diverge logarithmically.

With ALR's two mass-shell subtractions, $\Gamma(0)=0$ and $\Gamma'(0)=Z$, the integrated inverse has exactly one zero
on the positive Euclidean axis apart from the origin, at $\sqrt{x_L}=1.2496\,M_{\rm Pl}$ (numerical), where
$1/\Gamma$ has residue $-1.5837/Z$. The positive reconstruction $G_+$ differs from $1/F_{\rm disp}$ by exactly that
pole. Its total positive weight is $1.5837/Z$, so normalising it to one gives $Z=1.5837$, which rounds to ALR's $1.6$.
The finite Weyl coefficient shifts from $-0.00638$ to $+0.00371$, with the unreduced Planck mass as reference scale.

## Technical account

**Classical and new.** The reciprocal representation of Stieltjes functions and weighted sum rules for Herglotz
functions are classical (Berg; Bernland, Luger and Gustafsson). Proposition 1 follows from them. The new content is
the evaluation on a specific published flow, the finite-mass least-change formula, the exact certificate and the
identification of the omitted pole.

**The budget.** The reciprocal of a nonzero Stieltjes function is a complete Bernstein function,

$$F(z)=a+dz+\int\frac{z}{z+t}\,\nu(dt).$$

Because $xG(x)\to R$ as $x\downarrow0$ and $xG(x)\uparrow M$ as $x\to\infty$, it follows that $a=0$ and $d=1/M$, and
the limit at zero gives $\int\nu(dt)/t=1/R-1/M$. Stieltjes inversion of $F(z)/z$ identifies the absolutely continuous
part of $\nu$ as $b(t)\,dt/(\pi t)$; dropping the singular part gives the bound. A zero of $G$ in a spectral gap adds
an atom to $\nu$, which leaves less room for continuous absorption.

**The evaluation.** At zero cutoff, ALR's two cut diagrams (graviton and ghost) give, in the on-shell scheme,

$$B(s)=\frac{Zs}{3}\int_0^{\sqrt s/2}\frac{g(q)\,P(q^2/s)}{\sqrt{1-4q^2/s}}\,\frac{dq}{q}.$$

The integrand is positive, since $P\ge5$ on the relevant range. Its infrared limit reproduces ALR's own one-loop
continuum value $61G_N/(30Z)$, a check on the relative ghost coefficient, the sign of the continuation and the external
field factor. Only flow scales below $\sqrt S/2$ enter the cost up to $S$, so the test needs no ultraviolet
extrapolation. In units $M_{\rm Pl}=1$, with $K(v)=15-6v^2-4v^4$, the dimensionless cost $I$ of the band from one
to three Planck masses is

$$I=\frac{380}{3051}\int_0^1K(v)\,\phi(v)\,dv,$$

$$\phi(v)=\int_1^9\frac{ds}{1520\pi/1017+s(1-v^2)}.$$

The certificate splits $[0,1]$ into 8192 equal cells, bounds the two positive factors separately at the cell endpoints
with outward rounding, and encloses the logarithms by a convergent series with an explicit remainder, using rational
bounds on $\pi$ from Machin's identity. Direct quadrature gives $1.55849548\ldots$, inside the enclosure. A simpler
analytic bound that uses only positive integrands already gives more than 1.333 on this band, and more than 0.643 on
the band from one to two Planck masses, where unit total weight allows 0.375.

**The omitted pole.** ALR's twice-subtracted relation at the massless pole gives, with $d=1/R$ and
$d\eta=b(s)\,ds/(\pi s^2)$,

$$F_{\rm disp}(x)=x\,[d-Q(x)],$$

$$Q(x)=\int_0^\infty\frac{x}{x+s}\,d\eta(s).$$

$Q$ increases along the positive Euclidean axis and, for this flow, eventually exceeds $d$, so $F_{\rm disp}$ vanishes
exactly once there, at $x=L$. Factoring out that zero leaves a Stieltjes function, and its reciprocal representation
gives

$$\frac{1}{F_{\rm disp}(z)}=G_+(z)-\frac{C_L}{z-L},$$

with $C_L>0$: a positive propagator with the same timelike cut, minus a spacelike pole with negative residue. Given the massless pole
and the full timelike spectrum, $G_+$ is the unique unsubtracted positive reconstruction. At zero cutoff, ALR's printed
Eq. (31), using the inverse reconstructed by their Eq. (30), specifies the timelike cut of $1/F_{\rm disp}$; adding the
stated massless pole and integrating that spectrum gives $G_+$. Their Sec. VI.C.1 reports the $1/x$ ultraviolet
scaling of their spacelike propagators, consistent with $G_+$. These printed relations do not
show what their numerical implementation did at each step. A direct timelike quadrature, which uses no pole residue as
input, supports the decomposition: at $x=M_{\rm Pl}^2$ it gives $ZxG_+(x)=1.1740$, whereas $Zx/F_{\rm disp}(x)=3.9946$.

For the Weyl-curvature form factor, both routes reproduce ALR's logarithmic coefficient $61/(1920\pi^2)$. Only the
reconstruction from the timelike spectrum reproduces their finite part, about $0.0037$. The finite part is scheme
dependent: taking the reduced Planck mass as reference scale would lower it by about $0.0104$.

**Appendices.** Appendix A applies the bound at a fixed positive cutoff $k$, where the lowest pole sits at $k^2$.
Appendix C.3 of PRW's preprint arXiv:2507.22169v1 derives an inverse absorptive magnitude of order $s\log s$ there; a
positive tail $c\,s\log s$ makes the shifted integral grow like $\log^2 S$, beyond the finite bound $1/R_k-1/M_k$ at
that cutoff, so such an inverse cannot belong to the same positive propagator. The paper has no matched inverse data
from PRW's converged iteration. Appendix B compares two regulator-line normalisations printed in that preprint, v1
(its Eqs. (27b) and (C10)), for equal unit-residue pole inputs at zero cutoff. Read literally, the pole-input kernel
gives an infrared continuum magnitude of $17G_N/20$; with the graviton regulator-line term doubled it gives
$61G_N/30$, the magnitude the preprint states. Only the doubled reading matches, and its kernel $(5+56r-64r^2)/3$ is at
least $5/3$, so its continuum has no sign change. This compares printed normalisations only; it says nothing about the
converged iteration or the normalisation used in the authors' numerical implementation. Appendix C gives a timelike
test for signed spectral measures with logarithmic tails; its application to ALR's decoupled transverse-traceless
approximation is conditional on a common renormalisation scale. Appendix D is a closed-form model in which a positive
cut conceals a spacelike pole.

## Evidence, assurance and limitations

| Claim | Kind of evidence |
|---|---|
| Propositions 1 and 2 | Written proofs |
| Band cost on $[1,3]\,M_{\rm Pl}$ above 1.558 | Exact integer and rational certificate (`checks/certify_band.py`, `CERTIFICATE.md`), conditional on its stated derivation |
| Omitted pole and reconstruction | Written analytic identity under the printed hypotheses; timelike quadrature cross-check |
| Crossings, pole position, Weyl coefficient | Numerical diagnostics with declared tolerances (`ENVIRONMENT.md`) |
| PRW normalisation note (preprint v1) | Exact polynomial identities and quadrature checks (`checks/check_kernel.py`) |

**Assurance.** Preparation and review were AI-assisted. Codex (gpt-6-astra) led the internal review panel (a
five-role review run in one context), the revision and the replay. Claude then carried out a cross-model proof audit
of the frozen revision, recorded as AI-assisted adversarial review. It raised no problem with the main results; its one
blocking finding concerned the appendix on PRW's printed normalisations, which was rewritten as the comparison
described above. Codex afterwards carried out an audit-actions pass, checking and incorporating each requested change and
rerunning the checks; the edited text has not had a fresh cross-model audit. The publisher replayed all seven checks
from a fresh copy in ordinary and optimised Python (CPython 3.13.5): 16 of 16 expected outcomes, including a
deliberately false certificate that must fail in both modes, and every retained output reproduced byte for byte.
Release CI on Linux repeats the run, comparing the exact certificate byte for byte and the floating-point diagnostics
within declared tolerances. This is an unrefereed candidate. None of this is human peer review, independent
reproduction or proof-assistant verification.

Limits:

- The result applies to the printed gauge-fixed truncation, with its stated normalisation, kernels, zero initial
  absorption and subtraction assumptions. A changed vertex, additional contributions to the net cut or a generalised
  spectral representation can evade it; changing a real local subtraction alone leaves the absorption unchanged.
- The transverse-traceless field here is a gauge-fixed metric fluctuation, not an observable. A unitarity claim for
  quantum gravity needs gauge-invariant amplitudes or observables on a positive physical Hilbert space.
- The paper reconstructs consequences of printed equations. It does not replay the source authors' software, and no
  matched arrays from the source calculations were compared.
- All PRW statements refer to preprint arXiv:2507.22169v1; the published journal version was not compared in full
  text.
- Roots, the pole position and form-factor digits are numerical diagnostics, not rigorous enclosures. The finite Weyl
  coefficient is scheme dependent.
- The signed-tail application in Appendix C assumes a common renormalisation scale.

## Relationship to earlier work

The spectral calculations tested are those of Fehre, Litim, Pawlowski and Reichert (2023), PRW (preprint
arXiv:2507.22169v1) and ALR (2026). Knorr's analytical approximation (2026) gives a spin-two propagator with no extra
poles; it rests on a different choice of equations and field, so it does not settle the ALR scheme directly. Removing
a spacelike (tachyonic) pole from a resummed propagator has an explicit electroweak precedent in Bettinelli and van der
Bij (2012); the mechanism is not presented as new.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on Lorentzian renormalisation-group flows for gravity | A two-number diagnostic (pole residue and total weight) to run on a flow before reconstructing a positive spectrum | Applies to the approximation tested; gauge-fixed fields are not observables |
| Authors of spectral reconstructions in quantum field theory | A check that the reconstructed spectrum reproduces the inverse, and a way to locate a missing spacelike pole | The subtraction scheme must be stated; the pole location here is numerical |
| Mathematical physicists working with Stieltjes and Herglotz functions | A sharp least-change formula for fixed finite total weight | The optimiser lies in the transform class; it does not construct a gravity flow |

## Why the problem matters

Positive spectra are the usual evidence offered that a Lorentzian quantum-gravity calculation is compatible with
unitarity. A spectrum is only meaningful if it belongs to the propagator the calculation actually produced. The inverse
budget gives a test that needs only two numbers, the pole residue and the total weight, and the finite band shows that
it can fail decisively without any ultraviolet extrapolation.

## How to inspect or reproduce the recorded checks

1. Download the package from the DOI or the GitHub release and check `MANIFEST.sha256`; then read `README.md` and
   `manuscript/manuscript.pdf`.
2. With Python 3.13 and the versions in `requirements.txt`, run `python3 -B checks/run_checks.py --out NEW_DIRECTORY`
   from the package root (the directory must be new). It runs seven checks in ordinary and optimised mode, plus a
   deliberately false certificate that must fail, and writes `summary.json`.
3. For the exact certificate alone, run `python3 -B checks/certify_band.py`. It needs only the standard library and
   prints the two rational endpoints, which should equal `results/ordinary-certify_band.txt`.
4. Rebuild the paper from `manuscript/` with XeLaTeX twice; `python3 -B manuscript/make_figure.py --output NEW_FILE.pdf`
   regenerates the figure.

These checks confirm the encoded integrals, roots and identities. The general statements rest on the written proofs,
and correspondence with the source equations rests on reading the cited equations.

## The most valuable next projects

1. Run the same finite-band test on the initial iterate printed in PRW's preprint v1 under the doubled normalisation;
   this needs its own computation.
2. Derive the zero-cutoff inverse asymptotic directly, removing the common-scale assumption in the signed-tail
   application.
3. Enclose the spacelike pole position and the Weyl coefficient rigorously.
4. Formulate the test for gauge-invariant quantities or observable amplitudes.

## What is in the evidence package

- `manuscript/manuscript.pdf` (10 pages) and its XeLaTeX source; the original figure and its generator.
- `checks/` (seven checks and the runner), `results/` (retained outputs and `summary.json`) and `CERTIFICATE.md`.
- `README.md`, `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md` and `ENVIRONMENT.md`.
- `refs.bib`, `CITATION.cff`, `.zenodo.json`, the release CI workflow, licences (text CC0 1.0, code MIT) and
  `MANIFEST.sha256`.
