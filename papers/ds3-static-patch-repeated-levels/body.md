## Summary

**The picture.** A de Sitter universe is one with a positive cosmological constant, like our own at late times. In such
a universe every observer has a horizon: a boundary beyond which signals can never reach them. In 1977 Gibbons and
Hawking showed that this horizon has an entropy, just as a black hole does. A long-standing idea is that the entropy
counts the quantum states of the region the observer can see, called the static patch. Nobody has an agreed list of
those states.

**The proposal tested.** In 2025 Chakravarty, Maloney, Namjou and Ross (CMNR, in JHEP) made a concrete proposal for
pure gravity in three spacetime dimensions. They proposed that a known quantity, the torus wavefunction, is the trace
of time evolution over the static-patch states, and they read off a spectrum from it: whole-number degeneracies, a
dense set of levels, and some negative contributions that they argued cancel in any smooth observable. In one part of
the spectrum, infinitely many labels $(n, m)$ land on the same level $n/m$: for example $(1,2)$, $(2,4)$, $(3,6)$ and
so on all give $1/2$. The sum over those labels diverges, and CMNR left open how it should be done.

**What this release shows.** The answer depends on the rule used to sum the repeated labels, so the release states two
natural rules and works each one out.

> **Counting the repeated levels gives negative weight: under the rule the spectrum came from, the weight is
> $W < -0.44$ on the whole stretch $0.29 \le n/m \le 0.68$.**

- **The contour rule.** Following the integral that the spectrum was derived from gives no separate levels in this part
  of the spectrum at all. Instead it gives a continuous weight $W$ spread over the level coordinate $x = n/m$. $W$ is
  negative on a certified stretch around $x = 1/2$ ($W < -0.44$ on $[0.29, 0.68]$) and again at arbitrarily high
  levels.
- **At the physical value of the coupling.** Half of this sector is a genuine superposition over real time, and $W$ is
  the only weight, in a natural class, that reproduces it. So suitably placed smooth, nonnegative windows in energy see
  net negative weight from that half together with the other spin-zero levels. The negative contributions are not
  invisible to every smooth energy window.
- **The height rule.** The other natural rule shrinks each label by a factor $m^{-s}$ that depends on its denominator
  (a "height") and then continues to $s = 0$. It gives $-2$ at every whole-number level, a divergence at every other
  level whose reduced denominator has no repeated prime factor (such as $1/2$ or $1/6$), and zero at the rest (such as
  $1/4$). After smoothing, the result is not a count on any interval, and it has a natural boundary that blocks the
  route to real time.
- **No exact finite version.** Separately, the symmetry under swapping a time period $T$ for its reciprocal rules out
  any exact finite-dimensional version of the amplitude. For finite models with ordinary (real-energy) time evolution,
  the long-time average violation of that symmetry equals $1 - \sum_E p_E^2$, one minus the sum of the squared level
  probabilities; for $D$ states with distinct energies this is $1 - 1/D$.
- **A side finding.** Two cusp coefficients printed by Maloney and Witten in 2010, one of them repeated by Castro and
  Maloney in 2012, trace to a sign slip in their printed descendant shifts, which turns a factor $24k - 13$ into
  $24k + 11$. The correct values were already given by Godet in 2024. The conclusions of Maloney and Witten are
  unaffected.

![A curve of the contour weight W against the level coordinate x = n/m from 0 to 1.55. It starts at 12, falls below zero before x = 0.29, stays negative across the certified interval, rises above zero again and dips below zero once more further right. Negative regions are shaded. A bar under the first dip marks the certified interval from 0.29 to 0.68.](/assets/figures/ds3-static-patch-repeated-levels-contour-density.png "Figure 1 of the paper. The contour weight W(x) for 0 ≤ x ≤ 1.55, from the first 44 Taylor terms of its series. Shaded regions carry negative weight. The bar marks the interval [0.29, 0.68] on which W < −0.44 is certified independently of the plot.")

**What this does not show.** The sign results concern the spin-zero part of the "primary" spectrum, before the boundary
gravitons are restored, so they give no verdict on the fully dressed spectrum. The other half of the sector is weighted
only by continuing in the coupling. The estimate of how long an observer would need to resolve such a window (about 20
times the horizon entropy) is heuristic. Other summation rules are not excluded. Nothing here fixes the dimension of
the static-patch Hilbert space or concerns four dimensions, and CMNR do not claim that the space is finite-dimensional.

## Summary for specialists

*This section states the results precisely; theorem numbers follow the paper.*

Write $\tau = u + iy$ with $y = T/(2\pi)$, $q = e^{2\pi i\tau}$ and $\alpha = \ell/(4G)$, so that

$$Q^2 = -2 - i\alpha,\quad \tilde Q^2 = 2 - i\alpha.$$

The repeated-label term of the spin-zero numerator of $\Psi_{\rm HH}$ is

$$\sum_{m,n\ge1} \mu(m)\, e^{-\pi t (n/m)^2},$$

with $t = y/Q^2$ (and its $\tilde Q$ analogue); the level depends only on $x = n/m$.

- **Theorem 3.1 (contour density).** The reflected Eisenstein contour of CMNR Eq. (4.5), with
  $F(s) = \zeta(s)/\zeta(-s)$, pairs with every smooth compactly supported test, and with Gaussians for
  $\operatorname{Re} t > 0$, as $\int f(x)\,W(x)\,dx$, where

  $$W(x) = 12 - \frac{2}{x}\,\Sigma(x),$$

  with

  $$\Sigma(x) = \sum_{n\ge1}\frac{\varphi(n)}{n}\Big[1 - \cos\frac{2\pi x}{n}\Big].$$

  $W$ is bounded, $W(1/2) < -0.5302$, and $W < -0.44$ on $[0.29, 0.68]$ (computer-assisted, interval arithmetic). Two
  heat probes certify $0.10224 < C(2) - C(1) < 0.10273$; for a positive measure $C(t)$ would decrease. CMNR's formal
  total of one (their footnote 12) is the Abel-smoothed total, $C(t) \to 1$ as $t \downarrow 0$.
- **Theorem 4.1 (physical coupling).** For every real period $T > 0$ the $\tilde Q$ reflected term equals the
  absolutely convergent integral $\int W(x)\, e^{-iTE_{\tilde Q}(x)}\,dx$, and $W\,dx$ is the unique measure in the
  class $\mathcal M$ (signed, finite on compact sets, Gaussian-tempered) that reproduces it on some open interval of
  periods.
- **Corollary 4.2 (energy windows).** In the real-energy coordinate, smooth nonnegative windows supported in
  subintervals of $[0.29, 0.68]$ that avoid the $\chi[b]$ atoms give net negative weight from the $\tilde Q$ half
  together with those atoms. For $\alpha \ge 10$ the window $x \in (0.36, 0.48)$ works, and such windows exist at
  arbitrarily high energy. The $Q$ half adds weight of the same sign under the prescription that it keeps the contour
  density under continuation in the coupling.
- **Equation (8) and Theorem 5.1 (height rule).** With height $m^{-s}$, a reduced level $a/b$ gets $d_b(0) = -2$ for
  $b = 1$, a pole of order $\omega(b)$ for squarefree $b > 1$, and zero otherwise. The continued grid $T_0$, with
  Fourier coefficients $A(k) = \prod_{p \mid k}(1 - p)$, is not a signed or complex measure on any open interval; the
  same holds for smooth homogeneous heights and for bounded cutoffs.
- **Theorem 6.1 (continuation).** The height-rule heat transform has the imaginary $t$-axis as a natural boundary; the
  contour transform continues across it. At the physical coupling nothing else in the spin-zero numerator cancels the
  boundary that separates the convergence wedge from real periods.
- **Theorems 7.1 and 7.2 (finite traces).** A continuous $\mathrm{PSL}(2,\mathbb Z)$-invariant function that is entire
  in $y$ on rational vertical lines is constant, so no exact finite-dimensional trace reproduces the nonconstant
  amplitude. For a probability measure on real energies, the long-time window mean of $|K(y) - K(1/y)|$ equals
  $1 - \sum_E p_E^2$, with an explicit error bound at finite $L$.
- **Remark 7.3.** For $c = 24k$ the Maloney–Witten–Keller coefficient is

  $$w_1 = \frac{(\pi^3 - 6\pi)(24k - 13)}{9\zeta(3)},$$

  as in Godet's Eq. (3.70). The printed $(24k + 11)$ of Maloney–Witten Eq. (3.13), and their printed $y^{-2}$
  coefficient, follow from the descendant shifts printed in their Eq. (3.7). Both identities are checked exactly.

## Technical account

*This section sketches how the proofs work.*

**Idea of the proof.** The contour integral cannot be expanded term by term, because the Dirichlet series of
$\zeta(s)$ and of $1/\zeta(-s)$ converge in different half-planes. Instead, a Mellin transform turns the contour into a
classical Dirichlet series in totients and zeta values. The cosine integral and

$$\sum_{n\ge1} \frac{\varphi(n)}{n^{s+1}} = \frac{\zeta(s)}{\zeta(1+s)}$$

combine, through the functional equation of $\zeta$, into $F(s)$. Moving the line of integration across the single
pole at $s = 1$, with residue $1/\zeta(-1) = -12$, gives $W$ explicitly. Truncating the totient sum gives upper
bounds, because every subtracted term is nonnegative: five terms already give $W(1/2) < -0.5302$, and 400 terms on 390
subintervals in interval arithmetic give the uniform bound.

At the physical coupling, the $\tilde Q$ Gaussians decay for every real period, so the real-time integral converges
absolutely. Uniqueness is a Laplace-transform argument: the difference of two representing measures has a transform
that vanishes on a segment of a ray, hence on a half-plane; pushing forward to $v = x^2$ and a Stone–Weierstrass
density argument force it to vanish.

The height rule fails to be a measure because of primes $P_j$ chosen by the Chinese remainder theorem and Dirichlet's
theorem so that $A(|P_j - k|)/P_j \to 0$ for each fixed $k \ne 0$ while $A(P_j)/P_j \to -1$. Pairings with bounded
oscillating tests then grow without bound. The natural boundary follows from the Pólya–Carlson theorem (integer
coefficients, radius one, not rational), with Fabry's gap theorem as a second route.

**Which constant belongs where.** The constant 12 belongs to the isolated contour of CMNR Eq. (4.5). In the completed
scalar Poincaré seed a residual constant can cancel the corresponding term $6/\sqrt t$, which changes the density to
$g = W - 12$. With the twist set to $Q^2/4$, this $g$ is exactly the continuous part of Benjamin, Collier and Maloney's
Eq. (A.7), and it is nonpositive everywhere; that sign is a direct reading of their kernel, not a result of this
release. The sign change of $W$ is specific to the isolated contour. The negative-weight conclusions hold in both
conventions, because $g \le W$.

## Evidence, assurance and limitations

- **Proofs.** The results are proved analytically in the paper. The uniform bound $W < -0.44$ on $[0.29, 0.68]$ is
  computer-assisted: it rests on an interval-arithmetic certificate in the accompanying script.
- **Checks.** `verify.py` separates certificates from diagnostics. Certified, in exact rational or interval
  arithmetic: the five-term bound $W(1/2) < -0.5302$; $W < -0.441$ on $[0.29, 0.68]$; enclosures of $C(1)$ and $C(2)$
  and the increase $0.10224 < C(2) - C(1) < 0.10273$; the two Maloney–Witten coefficient identities, as exact
  polynomial identities in $k$; and the atom positions for $\alpha = 10$, 100 and 1000. Floating-point diagnostics
  with stated tolerances cover the vertical contour against the series, the physical-coupling representation at
  $\alpha = 2$ (labelled uncertified), the Fourier coefficients $A(k)$, the fibre and Poisson formulas, a totient-sieve
  value of $W(1/2)$, and the two-level discrepancy. Every check exits with an error, not an assertion, if it fails.
- **Replay.** The publisher reran `verify.py` from a fresh copy under `python -O` (CPython 3.12.11, mpmath 1.3.0): the
  output was byte-identical to the archived results, and the regenerated Figure 1 was byte-identical too. Two
  sabotaged copies (a tightened interval threshold, a swapped Maloney–Witten target) fail as they should. GitHub CI on
  Linux reproduced the output byte for byte. This is producer replay, not independent reproduction.
- **Review.** Internal AI-assisted review only: a combined five-role Claude review panel, with independent
  recomputation of the main numbers and a transcription audit against CMNR, Godet and Benjamin–Collier–Maloney; a
  Claude re-review with a line-by-line proof audit; and an AI-assisted adversarial review of the original by Codex
  (gpt-6-astra), with a Codex audit of the new and rewritten proofs. No reviewer found a mathematical error in a main
  result; the main findings concerned framing, the physical coupling (which led to Theorem 4.1 and Corollary 4.2) and
  scope wording. There has been no external specialist review or editorial peer review, and no proof-assistant
  formalisation.
- **Limits.** The sign results concern the undressed spin-zero numerator. The $Q$ half is weighted by continuation
  only. Remark 4.3's resolution scale (about $20\,S_{\rm GH}$) is heuristic, and whether an observer can realise such a
  window is not addressed. Theorem 7.2 concerns positive spectral measures on real energies, not CMNR's signed
  complex-energy expansion. Other summation rules are not excluded. Unrefereed candidate.

## Relationship to earlier work

CMNR posed the problem, derived the spectrum and its contour (their Eq. 4.5), and observed in their footnote 12 that a
formal interchange gives the value one, a manipulation they reject. Godet derived the Möbius $q$-expansion and the cusp
coefficients that CMNR follow, and in later work met the coefficients $A(k)/k$ in a norm calculation. Benjamin, Collier
and Maloney found the continuous totient kernel, its heat series (their Eq. 5.2, which matches Eq. (7) here term by
term at reduced twist $Q^2/4$, apart from the term $6/\sqrt t$) and a separate threshold term; the nonpositive completed
density $g = W - 12$ is a direct reading of their Eq. (A.7). Keller and Maloney gave related inverse-Laplace
expansions. Maloney and Witten, and Castro and Maloney for de Sitter space, used inverse powers in a cusp expansion
against a discrete trace reading. The correct values of the two Maloney–Witten cusp coefficients discussed in Remark
7.3 were already given by Godet (2024); what this release adds is the source of the printed values. Goheer, Kleban and
Susskind gave an older obstruction to finite-dimensional de Sitter quantum mechanics from continuous isometries, and
the mean-square identity of Theorem 7.2 is an instance of Wiener's. Constructions with an observer worldline
(Blommaert, Tietto and Verlinde) and defect counts of the area law (de Boer, Liska and Salehi Vaziri) use different
observables and are not compared here. A search of later work citing CMNR found none that addresses the repeated-label
question.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on 3D de Sitter quantum gravity | Test readings of the torus wavefunction as a state count against an explicit weight, its uniqueness at physical coupling and the height-rule obstruction | Undressed spin-zero spectrum, stated summation rules |
| Users of modular and spectral methods in 3D gravity | A Mellin route from an Eisenstein contour to a totient Dirichlet series; a natural-boundary obstruction for label regulators | The dressed spin-zero trace, with Maass cusp forms, is not treated |
| Builders of finite models of de Sitter space | A reciprocal-time test with an exact discrepancy formula, $1 - \sum p_E^2$ | Positive spectral measures on real energies only |
| Readers of Maloney–Witten and Castro–Maloney | Where two printed cusp coefficients come from | Correct values already in Godet (2024); conclusions unaffected |

## Why the problem matters

A degeneracy that comes from a divergent sum is not yet a degeneracy. Until the repeated labels are summed by a stated
rule, neither the whole-number degeneracies of the proposed spectrum nor the claim that its negative contributions are
invisible can be checked. Because the answer depends on the rule, the rule has to be part of any statement about what
the horizon entropy counts. This release supplies the answer for the rule the spectrum came from and for the most
natural regulator, and shows that the two disagree.

## How to inspect or reproduce the recorded checks

From `code/` in the evidence package:

```
uv run --python 3.12 --with mpmath==1.3.0 python3 -I -O verify.py
```

It takes about 20 seconds, prints "All checks passed." and exits 0; any failed check exits 1, also under `python -O`.
Compare the output with `results/verify.txt`: every certificate line must match exactly, and only the two
floating-point diagnostic lines may differ, within the tolerance stated in `tools/compare_outputs.py`. Figure 1 is
regenerated by `make_figure.py` with numpy 2.3.5, scipy 1.16.3 and matplotlib 3.10.8 (a plot, not a certificate):

```
uv run --python 3.12 --with numpy==2.3.5 --with scipy==1.16.3 --with matplotlib==3.10.8 python3 -I make_figure.py
```

## The most valuable next projects

1. **The dressed trace.** Work out the sign of the fully dressed spin-zero trace, once the boundary gravitons and the
   spinning primaries (including the Maass cusp-form contributions) are restored.
2. **The other half.** Find a convergent real-time representation, or a principled weight, for the $Q$ half of the
   repeated-label sector.
3. **Other rules.** Specify and test other summation rules (Riesz or Cesàro means, regulators coupling distant ratios,
   nonperturbative completions) on the same probes.
4. **A finite model.** Apply the reciprocal-time discrepancy formula to a concrete finite model of the static patch.
5. **Observers.** Decide whether a static-patch observer can realise an energy window of the kind in Corollary 4.2.

## What is in the evidence package

- `paper.pdf` (15 pages, with the release DOI on the title page) with LaTeX source `paper.tex`, `style.tex` and
  `oscillation.tex`; Figure 1 (`contour-density.pdf`).
- `code/verify.py` (certificates and diagnostics), `code/make_figure.py` (Figure 1) and `code/requirements.txt`;
  `results/verify.txt` and `results/interpreter.txt`.
- `tools/compare_outputs.py` and `.github/workflows/replay.yml`: the comparison policy and continuous integration.
- `README.md`, `AI_INDEX.md` (claims-to-evidence map), `REVIEW_SUMMARY.md` (internal review, objections and
  responses), `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`, `LICENSE.md`
  (text CC0-1.0, code MIT) and `MANIFEST.sha256`.
