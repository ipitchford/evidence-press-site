## Summary

**The background.** Suppose a spectrum of energies is chosen at random, as in random-matrix models of chaotic quantum
systems. The partition function at each temperature is then a random number, and partition functions at different
temperatures fluctuate together. Their **covariance** measures those joint fluctuations. Every covariance has one
property that cannot be negotiated away: every real combination of the random quantities has a variance of zero or
more. So a formula proposed as a covariance can be tested with a small matrix. Pick a few temperatures and weights,
and check that the resulting variance is not negative.

**The formula tested.** Boruch, Di Ubaldo, Haehl, Perlmutter and Rozali built modular-invariant amplitudes for
two-dimensional conformal field theories and three-dimensional gravity from random-matrix spectral statistics, a
framework they call RMT$_2$. Their explicit example starts from an Airy "seed", which describes the edge of a
random-matrix spectrum in a form designed for late Lorentzian times (the "tau-scaled" form). They lift this seed to a
modular-invariant expression summed over all genera. The source also specifies how to continue the seed to two
independent real temperatures. This release asks whether that real-temperature continuation can be an exact
covariance.

**The answer.** It cannot.

> **A proposed covariance gives negative variance.**

- **A two-temperature counterexample.** Take inverse temperatures 3/8 and 3/2, measured in units of the Airy edge
  scale, with weights 3/5 and −1. The seed then gives a strictly negative variance, at every finite entropy. Exact
  rational bounds establish the sign. The implied correlation is about 1.027, above 1, the largest value any genuine
  correlation can take.
- **The failure is local.** It also occurs for pairs of arbitrarily close inverse temperatures near 3/4.
- **The exact size of the repair for this pair.** The smallest change to the entries that makes the displayed
  two-temperature matrix a valid covariance is about 0.000571571188. This repairs one matrix; it does not construct a
  whole ensemble.
- **The modular lift: a conditional result.** All higher-genus modular images other than the seed's own term are
  bounded uniformly. The full-lift conclusion is **conditional**. The paper takes as an unproved premise its reading of
  the source's leading regularised scalar genus-zero asymptotic (equation (5.9) of the 2026 source paper). With that
  premise, and as the scalar entropy tends to infinity, the full specified lift keeps the obstruction. The source
  obtains the spinning cancellation in that asymptotic by zeta-regularising a divergent divisor sum and leaves the
  subleading remainder unquantified.

**What this does not show.** It does not contradict the intended Lorentzian approximation, for which the seed was
designed. It does not show that the large scalar-entropy regime occurs in any physical theory. It does not rule out
gravity, other modular completions or other ensembles. This is an AI-assisted, unrefereed candidate with internal proof
review and exact finite checks.

## Summary for specialists

This section restates the results with the paper's notation and theorem numbers. Let $K_S$ be the independent
real-temperature continuation (B26, equations (4.3)–(4.4)) of the $\tau$-scaled GUE Airy seed, with entropy parameter
$S$. On the Airy edge scale $L=e^{2S/3}$, put $a=Lu$ and $b=Lv$, where $u$ and $v$ are rescaled inverse temperatures.
Then, exactly,

$$K_S(Lu,Lv)=K(u,v),$$

$$K(u,v)=\frac{\operatorname{erf}\sqrt{uv(u+v)}}{4\sqrt\pi\,(u+v)^{3/2}}.$$

- **Theorem 2 (the witness).** Let $M$ be the $2\times2$ matrix of $K$ at inverse temperatures $u=3/8$ and $v=3/2$,
  and $w=(3/5,-1)$. Then $-0.018385<4\pi\,w^{T}Mw<-0.018384$. No probability law over real random functions has $K_S$
  as its exact covariance, for any finite $S$.
- **Theorem 4 (sharp pair repair).** The least entrywise correction making $M$ positive semidefinite is
  $\epsilon_*=(B^2-AD)/(A+D+2B)$, with $0.0005715711875<\epsilon_*<0.0005715711883$. It is attained.
- **Theorem 5 (local test).** Write $H_K(t)=\partial_u\partial_v\log K|_{u=v=t}$. Then
  $-0.142293<H_K(3/4)<-0.142292$, so arbitrarily close inverse temperatures near 3/4 fail. The family
  $e^{\alpha(u+v)^3}K$ fails for every $\alpha\le79/5000$. Positivity would require $\alpha\ge-H_K(3/4)/9>0.0158102$;
  this condition is necessary only.
- **Lemmas 6–7 and Theorem 8 (the lift, conditional).** For the specified spinning Poincaré-series lift (B26
  (4.13)–(4.14)), all higher-genus images converge absolutely at torus heights of at least 1. After scalar
  projection, the nonidentity images contribute $O(L^{-2})$, uniformly over nonnegative spinning entropy profiles.
  **Conditional** on the paper's reading (21) of B26 (5.9) as an unproved premise, and on scalar entropy $S_0\to\infty$,
  the scalar covariance on the edge scale is $K(u,v)+o(1)$. So the full specified lift is eventually not a covariance.
  The total error is only $o(1)$; it is not proved to be $O(L^{-2})$.
- **Corollary 9.** Under the same premise, any correction that makes the lift a covariance must, in the limit, be at
  least $\epsilon_*$ on the displayed pair.
- **Section 4.4 (finite-scale budget).** An explicit higher-genus envelope $E(L)$ satisfies $E(50)<0.000709$. A
  numerical onset would also need a genus-zero bound $r_0(L)\le0.00029$ at some $L\ge50$, and that bound is not proved.
- **Theorem 11 (hard edge).** No member of the family $e^{\alpha(u+v)^3}K$ is the exact covariance of a nonnegative
  spectral measure supported on $[0,\infty)$ with finite second moments at all positive temperatures.

## Technical account

This section sketches how each result is proved.

**The test.** The observable is the scalar (spin-zero) projection of the reduced torus partition function at height
$y$. If a proposed connected amplitude is a genuine ensemble covariance, its scalar projection $C(y_1,y_2)$ is a
positive semidefinite kernel (Lemma 1). If some weights give $w^{T}Kw=-\delta<0$, any repair $K+D$ needs
$\max|D_{ij}|\ge\delta/\|w\|_1^2$. The criterion and the matrix optimisation are standard; the point is their
application to this continuation.

**Why large entropy cannot help.** On the edge scale the seed is exactly scale-free: the rescaled kernel $K(u,v)$ does
not depend on $S$. Every term of the expansion in $e^{-2S}$ can contribute at the same order there, so no
large-entropy limit removes a negative variance. This is a different regime from the source's Lorentzian
$\tau$-scaling, where a dropped exponential factor tends to one.

**The certificate.** Write

$$F(q)=\int_0^1e^{-qt^2}\,dt.$$

Then the witness is

$$4\pi\,w^{T}Mw=\tfrac{9}{25}F\big(\tfrac{27}{256}\big)$$

$$\quad-\tfrac{24}{25}F\big(\tfrac{135}{128}\big)+F\big(\tfrac{27}{4}\big).$$

Signed Taylor remainders bound each $F(q)$, for every $q\ge0$, between its polynomial partial sums of degrees 31 and
32, so exact rational arithmetic settles the sign. The local test uses the same kind of bounds on the moments
$I_j(q)=\int_0^1s^{2j}e^{-qs^2}ds$ to enclose the mixed logarithmic derivative at $t=3/4$.

**The modular lift.** The specified lift sums the seed over all genera, base spins and $\mathrm{PSL}(2,\mathbb Z)$
cosets. Three ingredients give the uniform $O(L^{-2})$ estimate for the nonidentity images: a pointwise bound on the
higher-genus part of the seed, an elementary cusp bound summed with Eisenstein exponents 2 and 3/2, and exact
vanishing of the mixed positive-spin terms under scalar projection. The genus-zero scalar term is the one input not
proved here. The transfer to the full lift assumes the paper's reading of the source's leading regularised asymptotic
(B26 (5.9)) and a family in which the scalar entropy tends to infinity.

**Restoring the Airy exponential.** On the edge scale, the full GUE Airy form factor multiplies the seed by
$\exp[(u+v)^3/3]$, which is not close to 1 there. With this factor restored, the displayed quadratic form is positive
(about 219.43). The full model is a random-matrix covariance in its own right and is not contradicted. Theorem 11
shows the tension instead. For $\alpha\le0$ the family fails positivity on the displayed pair. For any $\alpha>0$ the
diagonal variance grows without bound at large inverse temperature, which a nonnegative spectrum above a strict hard
edge with finite second moments forbids.

## Evidence, assurance and limitations

- **Written proofs** carry every theorem: the scaling identity, the Taylor-remainder argument, the local expansion,
  the pair optimisation, the absolute convergence and uniform estimates of the lift, and the hard-edge argument.
- **Exact finite checks.** `verify_certificate.py` (Python standard library only) certifies the finite inequalities
  with rational interval arithmetic: the witness, the repair bounds, the local curvature, the alpha bounds and the
  error-budget arithmetic. Its checks stay active under `python -O`. The floating-point values it prints (table
  entries, correlation, determinant, the full-Airy value) are illustrative and decide nothing.
- **Replay.** The publisher reran the checker from a fresh copy under CPython 3.11.14 (normal and `-O`) and CPython
  3.14.7 (`-O`). Each output matched the recorded JSON byte for byte, and four deliberate corruptions of the checker
  each failed. GitHub CI reruns the checker, the comparison and the corruptions on Linux with Python 3.11, 3.12 and
  3.13. This is a producer replay, not independent reproduction.
- **Review.** Codex (gpt-6-astra) led a combined five-role internal review, with both cited works read in full, and
  then the revision and replay. Claude carried out a cross-model proof audit, recorded as AI-assisted adversarial
  review. It recomputed the finite claims independently, re-derived the estimates, checked the source normalisation
  against the 2026 source paper and found no blocking issue; its wording corrections were applied. This is not
  external peer review, and no formal verification is claimed.

Limitations, as stated in the paper:

- The full-lift conclusion is conditional on the paper's reading of the source's genus-zero asymptotic, whose remainder
  the source leaves unquantified, and on scalar entropy tending to infinity.
- No finite-entropy onset is established; it would need an effective genus-zero bound.
- No physical theory is shown to reach the large scalar-entropy regime.
- The pair repair concerns one two-temperature matrix and constructs no ensemble.
- Other modular completions, the Gaussian orthogonal ensemble analogue, the full JT spectral curve and pair-dependent
  coarse-grainings are not addressed.

## Relationship to earlier work

The construction is due to Boruch, Di Ubaldo, Haehl, Perlmutter and Rozali (Physical Review Letters, 2025). Their 2026
paper (arXiv:2611.33291) gives the continuation to independent temperatures and the spinning modular lift, and it is
the equation authority for the seed, the lift and the genus-zero premise. That paper itself notes that the
identification of scaled time is not unique, and it qualifies its gravitational interpretation. This release tests one
exact probabilistic reading of the specified continuation; it does not dispute the source's Lorentzian ramp–plateau
results.

The Evidence Press release "What integer replicas determine at the Airy edge of JT gravity" asks a different question,
about moment determinacy in JT gravity. It is related reading only, not an earlier version of this work.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on ensemble readings of AdS$_3$ gravity and RMT$_2$ | A two-temperature witness and a local test for any proposed exact covariance | The full-lift result is conditional on the cited genus-zero premise and a large-scalar-entropy family |
| Random-matrix and spectral-statistics researchers | A clean example of a late-time formula that fails as a covariance at real temperatures | The full Airy model is a covariance; the tau-scaled continuation is what fails |
| Builders of modular completions | A minimum entrywise correction (about 0.000572 on the displayed pair) | For the full lift this floor is asymptotic and conditional; one matrix is not an ensemble |
| Readers of quantum-gravity claims | A precise statement of what is and is not ruled out | Not a no-go theorem for gravity or for other completions |

## Why the problem matters

Random-matrix statistics are a standard model for the energy levels of chaotic quantum systems. Modular invariance is the defining symmetry of two-dimensional conformal field theories on a
torus. Combining the two gives explicit amplitudes that can be compared with gravity. Whether such an amplitude can be
read as the covariance of an actual ensemble of spectra is a basic consistency question, and a negative-variance
witness answers it sharply for this continuation. Covariance positivity is a cheap first test. Any proposed exact
completion must pass it before harder constraints, such as discreteness of the spectrum or crossing, even arise.

## How to inspect or reproduce the recorded checks

With Python 3.11 or later, from the package root:

```sh
python3 -I -B -O verify_certificate.py > new.json
python3 -I tools/compare_output.py \
  certificate-output.json new.json
```

The checker uses only the standard library, runs in under a second and prints JSON. Expected status:
`all exact finite checks passed`. Exact enclosures and rational parameters must match exactly; only the illustrative
floating-point diagnostics may differ, by at most $5\times10^{-12}$. Build the PDF with two `pdflatex -halt-on-error`
passes. The checker does not sum the modular series or check the source identification; those are written proofs.

## The most valuable next projects

1. **An effective genus-zero bound.** A quantified bound on the regularised genus-zero remainder would turn the
   conditional asymptotic result into a finite-entropy threshold. Section 4.4 states the bound needed.
2. **Other ensembles.** The analogous test for the Gaussian orthogonal ensemble and for the full JT spectral curve,
   which the paper leaves open.
3. **Exact completions.** Evaluate a proposed completion's scalar and spinning covariance matrices at finite sets of
   inverse temperatures. For a strict gap, also check monotonicity and complete monotonicity of the threshold-shifted
   moments.

## What is in the evidence package

- `manuscript.pdf`, `manuscript.tex`: the paper (12 pages), with definitions, proofs, the source premise and
  limitations.
- `verify_certificate.py` and `certificate-output.json`: the exact checker and its recorded output.
- `AI_INDEX.md`: a claim-by-claim map of proofs, evidence and boundaries.
- `REVIEW_SUMMARY.md`, `PRIOR_ART.md`, `RESEARCH_GATES.json`, `refs.bib`: review, positioning, sources and
  limitations.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `tools/compare_output.py`, `.github/workflows/replay.yml`: replay,
  comparison policy and CI with negative controls.
- `README.md`, `CITATION.cff`, `LICENSE-TEXT.txt` (CC0-1.0), `LICENSE-CODE.txt` (MIT), `MANIFEST.sha256`.
