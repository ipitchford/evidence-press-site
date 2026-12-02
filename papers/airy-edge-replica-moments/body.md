## Summary

In statistical physics, the free energy of a disordered system is the average of the *logarithm* of its partition
function $Z$. Averages of powers, $Z^2, Z^3, \dots$, are much easier to compute, so physicists use the **replica
trick**: compute the whole-number powers, continue the answer down to zero, and read off the logarithm. If only the
whole-number powers are known, that recipe singles out one answer only when they pin down the random variable
completely. Whether they do is a 19th-century question, the Stieltjes moment problem: two different random quantities
can sometimes share every whole-number moment.

Jackiw–Teitelboim (JT) gravity is a two-dimensional model of black holes in which spacetimes with several boundaries
compute exactly these averages for a random-matrix "dual". At very low temperature, at the so-called Airy edge, every
one of these averages is known exactly. Janssen, Mirbabayi and Zograf asked whether, there, the whole-number powers of
$Z$ determine its law. The powers grow so fast that the standard test for uniqueness fails, and the question was left
open.

> **Integer replicas lose information; continuous boundary lengths restore it.**

- **The answer is no.** There are other random spectra, each close to the Airy one (its probabilities changed by at
  most a factor between $1/2$ and $3/2$), with exactly the same whole-number powers of $Z$, the same averages of every
  product of partition functions at whole-number multiples of one temperature, and even the same pair, triple, …
  correlations of energy levels up to any chosen order, but with a **different average logarithm**, so a different
  quenched free energy.
- **How much is left open.** If only the powers of $Z$ at one temperature are given, the possible free energies fill
  a half-line. Its starting point can be approached from below by computable bounds: $1.18$, then $1.295$, at the
  reference temperature.
- **What restores uniqueness.** Averages at a continuum of boundary lengths, which gravity actually supplies, fix the
  answer. So does the assumption that the spectrum is a determinantal process, in which case three boundaries
  suffice. Fixing level correlations up to order $r$ squeezes the remaining uncertainty to about $r^{-r/2}$, and
  fixing pair correlations alone already caps the free energy below $6.98$.

**The idea of the proof.** Resample the top few energy levels using a known local "Gibbs" description of the Airy
spectrum, and add a carefully signed correction on an evenly spaced ladder of heights for the top level. The weights
come from Euler's infinite product, which vanishes exactly at the whole-number powers, so every integer moment
cancels; an identity of Bertoin, Biane and Yor shows that the correction still pushes the logarithm in one definite
direction.

**What it does not say.** The alternative spectra are mathematical constructions, not derived from any gravitational
action, and the size of their free-energy shift is not quantified (it may be tiny). The Airy ensemble itself has one
definite free energy, about $1.544$ at the reference temperature (a numerical value), and gravity's full set of
boundary amplitudes does determine it. The ambiguity is in the replica data at one temperature, not in the Airy
ensemble.

## Summary for specialists

Let $a_1 > a_2 > \cdots$ be the Airy point process (Dyson index $2$) with law $P$, $Z(t) = \sum_i e^{t a_i}$,
amplitudes $M_n(t_1, \dots, t_n) = \mathbb{E} \prod_j Z(t_j)$, and $F_{\rm q}(b) = -b^{-1}\, \mathbb{E} \log Z(b)$.
Spectral laws are laws of simple, locally finite configurations bounded above with $Z(t) < \infty$ for all $t > 0$.

- **Theorem 1.** For every $b > 0$ and $r \ge 0$ there is an affine family $P_\theta$, $-1 \le \theta \le 1$, with
  $P_0 = P$ and $1/2 \le dP_\theta/dP \le 3/2$, such that (i) every lattice amplitude $M_n(m_1 b, \dots, m_n b)$,
  hence every integer moment of $Z(b)$, is independent of $\theta$; (ii) the factorial moment measures of orders $1$
  to $r$ are independent of $\theta$; (iii) the Laplace transforms of $Z(b)$ are strictly ordered, so
  $F_{{\rm q},\theta}(b)$ is strictly monotone in $\theta$ with sign $(-1)^r$, and $\mathbb{E}_\theta Z(b)^s$ differs
  at every non-integer $s$; (iv) for each positive non-integer $s$, the $(r+1)$-boundary amplitude
  $\mathbb{E}_\theta[Z(sb) Z(b)^r]$ varies strictly with $\theta$.
- **Corollary 8.** Over all laws of the single variable $Z(b)$ with the Airy integer moments, the finite values of
  $-b^{-1}\, \mathbb{E} \log Z$ fill exactly $[F_*(b), \infty)$, where $F_*$ is attained only by the Friedrichs
  solution and is the increasing limit of Gauss-quadrature bounds. At $b = 1$ the one- and two-node bounds are
  $1.1822$ (Jensen) and $1.29517$.
- **Proposition 9.** Amplitudes of all orders at independently varying lengths in an interval determine $P$.
- **Proposition 10.** Among Hermitian determinantal processes, $M_1, M_2, M_3$ on an interval determine $P$ ($M_1,
  M_2$ for real symmetric, real-analytic kernels).
- **Proposition 11.** For $r \ge 2$, the width $W_r$ of the set of values of $\mathbb{E} \log Z(b)$ over spectral laws
  matching the first $r$ factorial moment measures satisfies $W_r > 0$ and
  $\limsup_{r\to\infty} \log W_r/(r \log r) \le -1/2$, so the window has width
  $\exp[-(1/2 - o(1))\, r \log r]$.
- **Proposition 12.** Matching pair correlations alone gives $F_{\rm q}(b) < 6.98$ for every $b$, in edge units.

Together, at $b = 1$, the integer moments plus pair correlations confine every compatible free energy to
$[1.29516, 6.98]$ (endpoints rounded outwards; the window needs both data sets, and neither endpoint is claimed to be
attained).

## Technical account

**Where probabilities can move.** The Airy point process is the time-zero slice of the Airy line ensemble, which has
the Brownian Gibbs property (Corwin–Hammond): given everything outside a window, the top $k = r + 1$ curves are
non-intersecting Brownian bridges. Lemma 3 uses this to show that, on an event of positive probability, the
conditional density of the top $k$ levels is at least $c\, e^{-C a_1^2}$ on an unbounded region where the top level is
high and the next $r$ levels sit in fixed bands.

**A signed measure that cancels every power.** Put $q = e^{-bd}$ and take the coefficients $c_k$ of Euler's product
$\prod_{j \ge 0} (1 - z q^j)$, which vanishes exactly at $z = q^{-m}$. Placing smooth bumps with weights $c_k$ on the
ladder of heights $A + kd$ gives a signed measure $g$ whose integral against $e^{ta}$ vanishes exactly for
$t \in \{0, b, 2b, \dots\}$; Ostrovska and Turan used these weights for discrete Stieltjes classes. Its weights decay
like $q^{k(k-1)/2}$, fast enough to fit under the Gaussian lower bound when $d < b/(2C)$. Lemma 4 shows that the
associated Laplace-type transform is strictly positive, via the partial-fraction identity behind Bertoin, Biane and
Yor's representation through exponential random variables.

**Building the family.** The top level receives the signed bump $g$, and each of the $r$ lower altered levels receives
a small signed displacement; the product is added to the conditional law with a small coefficient (Lemma 5 keeps the
density between $1/2$ and $3/2$). Every lattice amplitude expands into integrals of $e^{nba}$ against $g$ in the top
coordinate, which vanish; any statistic involving at most $r$ distinct levels misses at least one altered coordinate,
so correlations through order $r$ are unchanged. The amplitude $\mathbb{E}[Z(sb) Z(b)^r]$ with $s \notin \mathbb{N}$
is the first that touches all $r + 1$ coordinates, and the Laplace transform of $Z(b)$ factorises into a strictly
signed product, which Frullani's formula turns into a sign for $\mathbb{E} \log Z$.

**Converses.** Continuum amplitudes identify the moment measures by Laplace uniqueness, then the counts on intervals
(Gorin–Nicoletti). For Hermitian determinantal laws, order three fixes the triple products of the kernel, which forces
the kernel to equal the Airy kernel up to a unimodular conjugation (the continuous version of Urschel et al.'s cycle
reconstruction). The rate comes from Bonferroni brackets on $e^{-uZ}$, Hadamard's inequality and Stirling's formula;
the constant $6.98$ comes from Cantelli's inequality with the Airy count variance bounded by its mean.

**An application to the KPZ equation.** Marking each Airy level with an independent exponential weight gives a
quantity whose law, by a theorem of Borodin and Gorin, matches the narrow-wedge stochastic heat equation. Its integer
moments are polynomials in the lattice traces, so the same family preserves them while changing its mean logarithm:
explicit witnesses for the indeterminacy that Borodin and Gorin had remarked on.

## Evidence, assurance and limitations

- **Proofs.** Every theorem rests on the written proofs in the paper. Published theorems (Corwin–Hammond,
  Bertoin–Biane–Yor, Gorin–Nicoletti, Berg, Jabłoński–Jung–Stochel, van Doorn, Hough–Krishnapur–Peres–Virág,
  Deift–Its–Krasovsky) are used as published.
- **Computation.** Three scripts check signs, indices and constants, not the theorems for the infinite process.
  `verify_spectral_witness.py` checks, in exact rational arithmetic, the finite form of Lemma 4, the vanishing of
  lattice amplitudes for finite versions of the signed measure and the first surviving mixed amplitude for $r = 0$ to
  $3$, and the signs of the log differences with an analytic truncation bound. `gauss_bounds.py` reconstructs the
  Gauss bounds $1.18$ and $1.295$ from the exact Airy moments, checks them against the input moments, and evaluates
  the constant $6.9798\ldots$ of Proposition 12. `airy_scale.py` computes the numerical scale values (the Airy free
  energy about $1.544$, the sharper two-point value about $2.16$, and about $6.80$ for the integral behind the proved
  bound), which are not certified and not used in any proof. Each script stops with an error on any failed check, also
  under `python -O`; tightening the bound $6.98$ to $6.97$ makes the check fail.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles (written by one combined agent),
  an AI-assisted adversarial review of the original by Codex (gpt-6-astra) and its audit of the revision, one revision
  round with a bounded extension attempt, a proof audit by the lead and a clean replay. The audit of the revision
  raised points on statements (including a misstated bound in Lemma 2), numerical checks and framing, plus minor
  points; all were resolved. This is not external peer review, independent reproduction or formal verification.
- **Limits.** The alternative laws are constructions, not derived from a gravitational action; the size of their
  free-energy shift is not quantified. The half-line of Corollary 8 is over laws of $Z(b)$ alone. Results cover the
  unitary ($\beta = 2$) Airy edge only. The sharper two-point value of about $2.16$ is numerical. Unrefereed
  candidate.

## Relationship to earlier work

Janssen, Mirbabayi and Zograf connected the ensemble interpretation of JT gravity to the moment problem, showed that
the genus expansion alone cannot settle uniqueness, and left the Airy question open; Di Ubaldo, Iliesiu, Lin and Yan
make the same Carleman observation in the Airy regime in a study of positivity constraints on wormhole amplitudes.
Borodin and Gorin had remarked, without proof, that the exponential-moment problems of the KPZ equation and the Airy
point process are indeterminate; the scalar statement here is the part closest to known techniques, and the paper's
last section turns their remark into explicit witnesses for the KPZ exponential moments. Gorin and Nicoletti
characterise the Airy process by mixed Laplace transforms, which is Proposition 9 in replica language.
Ostrovska–Turan and Bertoin–Biane–Yor supply the signed weights and the positivity identity; Corwin–Hammond the
Brownian Gibbs property; Berg, Jabłoński–Jung–Stochel and van Doorn the extremal theory behind the half-line; Urschel
et al. the finite cycle reconstruction behind Proposition 10. Antonini, Iliesiu, Rath and Tran note that the replica
limit for the quenched entropy in JT gravity is poorly understood. No earlier Evidence Press release covers this
topic.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Physicists using the replica trick in random-matrix models of low-dimensional gravity | Which data fix the quenched free energy: integer moments at one temperature do not; continuum amplitudes, or a determinantal assumption with three boundaries, do | The alternative laws are mathematical constructions; the size of the shift is not quantified |
| Probabilists working on the Airy process and moment problems | A structured family of indeterminacy witnesses that also matches correlations to any finite order, and an exact extremal range | $\beta = 2$ only; constants in the construction are not explicit |
| Researchers on the KPZ equation | Explicit laws with the KPZ exponential moments but a different mean logarithm | Only the reference law is identified with the stochastic heat equation |

## Why the problem matters

The replica trick is one of the main tools for computing averages of logarithms in disordered systems, and in JT
gravity the replica amplitudes are exactly what multi-boundary spacetimes compute. Knowing which gravitational data
pin down the free energy separates what the path integral actually determines from what an analytic continuation
adds. The answer here is sharp: integer powers at one temperature leave a whole half-line of free energies open, while
the amplitudes at a continuum of boundary lengths, which the path integral does supply, fix the answer.

## How to inspect or reproduce the recorded checks

From the archive root, with Python 3.12 and the pinned packages in `requirements.txt` (mpmath 1.3.0, numpy 2.3.5,
scipy 1.16.3), run each script with `python3 -I -B -O`: `code/verify_spectral_witness.py` (about a minute),
`code/gauss_bounds.py` (seconds) and `code/airy_scale.py --output new.json` (about 7.5 minutes). Compare with
`tools/compare_outputs.py`: the first two outputs must match the shipped files exactly; the scale values must agree
within the declared tolerances ($10^{-8}$, $10^{-4}$ and $10^{-8}$), because their last digits may differ between
platforms. GitHub CI on Linux with Python 3.12 reruns all three scripts, the comparison and the negative controls.

## The most valuable next projects

1. **Size of the effect.** Give an explicit lower bound on the free-energy shift at a given order $r$, or on $W_r$.
2. **The optimal rate.** Determine the optimal exponent in Proposition 11 (the $-1/2$ behind the $r^{-r/2}$-type
   window).
3. **Two boundaries.** Decide whether two boundaries suffice among Hermitian determinantal processes, and whether
   real-analyticity can be dropped for real kernels.
4. **A certified sharper bound.** Make the numerical two-point value of about $2.16$ rigorous, which needs a certified
   upper bound on the Airy number variance for all $x$.
5. **Other symmetry classes.** Extend the construction to the $\beta = 1$ and $\beta = 4$ edges relevant to JT
   supergravity variants; the Brownian Gibbs property used here is specific to $\beta = 2$.

## What is in the evidence package

The paper (LaTeX source and PDF, 15 pages, bibliography inline); three Python scripts in `code/` with their recorded
outputs in `results/`; `requirements.txt`; `tools/compare_outputs.py`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`;
`RESEARCH_GATES.json`; `REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`;
`MANIFEST.sha256`; and the CI workflow.
