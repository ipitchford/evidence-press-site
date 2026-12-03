## Summary

Gravity treated as a quantum theory produces infinities. Each extra loop of virtual particles in a calculation can
bring a new ultraviolet divergence. The theory with the most supersymmetry, **maximal ($\mathcal{N} = 8$)
supergravity**, delays them remarkably: explicit calculations show no four-dimensional divergence through five loops,
and seven loops is the first order at which symmetry still allows one. Whether it actually appears is open, and a
direct seven-loop calculation is out of reach.

So physicists study the amplitude *before* it is integrated. Cut the four-graviton amplitude into two tree amplitudes
joined by $L + 1$ on-shell lines ($L$ is the number of loops). Then push the momenta of the cut lines to large values
with a parameter $t$, and ask how fast the cut decays. Each individual Feynman integral decays as $t^{-4}$. Herrmann
and Trnka observed in 2019 that the complete cut decays one power faster, as $t^{-5}$, at two loops. Edison,
Herrmann, Parra-Martinez and Trnka (SciPost Physics, 2021) observed the same law numerically through seven loops.

> **Seen through seven loops, now proved at every loop: maximal supergravity cuts fall as $t^{-5}$.**

| What is cut | Leading power of $t$ |
| --- | --- |
| One Feynman integral of $\mathcal{N} = 8$ supergravity | $t^{-4}$ |
| The complete $\mathcal{N} = 8$ cut, every $L \ge 2$ | $t^{-5}$ (proved here) |
| Pure supergravity with $\nu \le 6$ supersymmetries | $t^{3-\nu}$ |
| Einstein gravity, equal helicities on each side | $t^{3}$ |
| Einstein gravity, one of each helicity on each side | $t^{4}$ from three loops |

What the paper proves, in plain terms:

- **The all-loop law.** The cut falls exactly as $t^{-5}$ at every loop order, with a leading coefficient that is
  generically nonzero, and for every external state allowed by supersymmetry.
- **The mechanism.** In the limit the two trees share a single supersymmetry translation. That shared symmetry cancels
  the double pole that would otherwise give $t^{-4}$.
- **Every pure supergravity.** The same method gives the leading power in each theory with fewer supersymmetries:
  $t^{3-\nu}$ with $\nu$ supersymmetries, for $\nu$ up to six (seven or eight give $t^{-5}$).
- **A finding about Einstein gravity.** The $t^3$ law holds when the two negative-helicity gravitons sit on the same
  side of the cut. With one graviton of each helicity on each side, the cut rises to $t^4$ from three loops.
- **What cuts cannot tell us.** A seven-loop wheel graph shows that these cuts alone cannot fix the coefficient of the
  seven-loop divergence.

**The idea of the proof.** A change of variables turns "$t$ goes to infinity" into a finite point, $x = 1/t = 0$, at
which the external momenta line up. Supersymmetry first removes eight powers of $x$. Each tree can then have at most a
simple pole, so at worst a double pole remains: that is the $t^{-4}$ of a single integral. But both pole terms are
unchanged by the same supersymmetry translation, and an integral over the corresponding Grassmann direction is zero,
so the double pole cancels. To show the law is sharp, an exact two-loop value ($27/800$ at a rational point) starts an
induction that adds one soft graviton line at a time.

The results are about four-dimensional, unintegrated cuts. They do not decide whether $\mathcal{N} = 8$ supergravity
diverges at seven loops.

## Summary for specialists

This section states the results precisely. Consider the balanced four-graviton cut of $\mathcal{N} = 8$ supergravity
in four dimensions: legs 1, 2 on the left tree, 3, 4 on the right, joined by $m = L + 1$ cut lines with the complete
256-state sum. The deformation is that of Edison et al., which shifts only the dotted spinors of the cut lines:

$$\tilde\lambda_i(t) = \tilde\lambda_i + t\, z_i\, \rho,$$

$$\textstyle\sum_i z_i \lambda_i = 0.$$

Arrangement A is the external component $1^-2^- \,|\, 3^+4^+$; arrangement B is $1^-2^+ \,|\, 3^-4^+$.

- **Theorem 1.** For every $L \ge 2$ and generic data, the cut in arrangement A satisfies

  $$C_{L+1}(t) = t^{-5} A_{L+1} + O(t^{-6}),$$

  with $A_{L+1}$ a nonzero rational function of the data. The same holds after any relabelling of the external legs
  and for the parity-conjugate cut with the conjugate deformation.
- **Corollary 2.** The supercut is the external supermomentum delta function times one function. So every external
  component whose coefficient in that delta function is nonzero on the undeformed data decays exactly as $t^{-5}$,
  with a common nonzero factor. In particular arrangement B also obeys Theorem 1.
- **Theorem 3.** In the pure, ungauged supergravity with $0 \le \nu \le 6$ supersymmetries ($\nu = 0$ is Einstein
  gravity) and external gravitons, the leading power is $t^{3-\nu}$ for all $L \ge 2$ in arrangement A, and in
  arrangement B for $\nu \ge 1$; for $\nu = 7, 8$ it is $t^{-5}$. In Einstein gravity in arrangement B it is $t^3$ at
  two loops and $t^4$ for every $L \ge 3$. Each coefficient is generically nonzero.
- **Helicity sectors (Section 7).** A recurrence for the separate helicity sectors fixes seven iterated seven-loop
  sector residues; their sum is $27/800$ at the base point.
- **The wheel (Section 9).** A seven-loop wheel graph has a nonzero primitive ultraviolet pole, with residue
  $132\,\zeta(11)$ times the local $D^8R^4$ tensor in the paper's normalisation, yet vanishes on every balanced cut.

## Technical account

This section sketches the proofs for readers who want the mechanism; the paper gives them in full.

**From infinity to a finite point.** Setting $x = 1/t$ and rescaling the dotted spinors turns the limit
$t \to \infty$ into a Laurent expansion at $x = 0$. There the four external dotted spinors become proportional, and
$P = p_1 + p_2$ becomes a nonzero null momentum. The cut becomes

$$F_m(x) = x^2\, C_m(1/x),$$

and $t^{-5}$ means $F_m = O(x^7)$.

**The upper bound.** Extracting the external supersymmetry removes eight powers of $x$. Each tree can then have at
most a simple pole at $x = 0$, because generically only the external-pair channel vanishes there. So at worst a double
pole remains, which is the naive $t^{-4}$. On that double pole both trees factorise into a three-point amplitude
times a parent tree with a negative graviton of momentum $\pm P$. Both parent trees are invariant under the same
Grassmann translation

$$\chi_i \mapsto \chi_i + \langle P\, i\rangle\, \theta,$$

which is tangent to the internal constraint. The product of the two residues therefore does not depend on one
Grassmann coordinate, and its Berezin integral is zero. The double pole cancels, giving $t^{-5}$.

**Sharpness.** An exact two-loop evaluation at a rational point gives

$$A_3 = \tfrac{1}{32} + \tfrac{1}{400} = \tfrac{27}{800},$$

so the coefficient is not identically zero at two loops. An induction then adds one soft graviton line at a time.
Two angular residues place the soft graviton on opposite trees, and a bridge identity (in the form of Heslop and
Lipstein) relates the new leading coefficient to the old one times a nonzero factor. A lemma controlling which
channels can vanish at the joint boundary shows that the order of the limits does not matter.

**Fewer supersymmetries.** Projecting the state sum onto a pure supergravity before sewing keeps $\nu$ active
supersymmetry indices. In arrangement A the right tree has no residue at $x = 0$, so only a simple pole is possible,
which gives $t^{3-\nu}$. In arrangement B each tree can have a simple pole, but for $\nu \ge 1$ one active index still
provides the shared translation, so the power is the same. For Einstein gravity no supersymmetry is left, the two
simple poles survive, and the bound is $t^4$. At two loops its coefficient vanishes; it is attained from three loops,
where both trees can be next-to-MHV.

## Evidence, assurance and limitations

The general theorems rest on written proofs. Computational checks test their hypotheses, base cases and intermediate
statements. All are exact (rational arithmetic or residues modulo primes) except one soft-insertion test at finite
scales, compared with a declared tolerance.

| Check | What it shows |
| --- | --- |
| Exact two-loop cut at a rational point, two formulas | $A_3 = 27/800$; Einstein-gravity coefficient $129/200$ |
| Two-loop truncation coefficients, both arrangements | The exact coefficients of Theorem 3 at two loops; 6,561 index routings agree |
| Full three-loop cut over a prime field, two independent methods | Agreement at three random points; at one of them the would-be $t^{-4}$ term vanishes in the middle (next-to-MHV) sector too |
| Three-loop truncations, both arrangements | The powers of Theorem 3; a nonzero Einstein-gravity $t^4$ coefficient in arrangement B at two independent random points, from two independent codes |
| Soft insertion in the defining order | Exact Laurent coefficient at three finite scales, consistent with the analytic limit $-1/80$ |
| Channel enumeration and bridge identity, three to nine loops | The hypotheses of the limit-interchange lemma and the bridge identity |
| Graph enumeration | The wheel has no balanced cut; the zigzag channels |

**Assurance.** This is an unrefereed candidate. Assurance is internal AI-assisted review: a Claude review panel in
five reviewer roles, a re-review with a proof audit, an AI-assisted adversarial review of the original by Codex
(gpt-6-astra) and its audit of the new and rewritten proofs, and one revision round. No correctness issue remains open.
The exact computational checks were replayed from a fresh copy under `python -O` and on Linux in continuous
integration. This is not external peer review, independent reproduction or formal verification.

**Limits.**

- The results concern four-dimensional, unintegrated cuts at generic complex kinematics, for the balanced cut and the
  stated deformation.
- They do not determine the seven-loop divergence, and the wheel example shows why cut information alone cannot. The
  wheel lies in a test space of local graphs and is not a candidate term of the $\mathcal{N} = 8$ integrand.
- The general-dimensional $t^{-4}$ law is not addressed.
- External configurations outside the two balanced arrangements (for example all four helicities equal) are not
  analysed.
- The arrangement-B Einstein-gravity $t^4$ rests, at three loops, on exact finite-field evaluation at two random points
  by two independent codes; the soft induction carries it to every higher loop.

## Relationship to earlier work

Herrmann and Trnka first observed the $t^{-5}$ law at two loops, on the parity-conjugate branch of the same
deformation. Edison, Herrmann, Parra-Martinez and Trnka extended the observation numerically through seven loops,
explained the general-dimensional $t^{-4}$ law at two and three loops through Gram determinants, used the law with
BCFW-shift constraints to fix the two- and three-loop integrands, and argued that seven-loop integrands cannot be fixed
from cut data alone. Lemmon and Trnka analysed single gravity trees under the same deformation and found the
factorisation into a three-point amplitude times a lower-point tree that the proof uses in superspace form. Heslop
and Lipstein derived the gravitational bridge identity for on-shell diagrams. Elvang, Huang and Peng gave the
truncated superfields, and Bourjaily the state-sum rule for truncations. Brown and Schnetz computed the wheel and
zigzag periods. Bern and collaborators established the five-loop results ($D = 24/5$ is the first divergent
dimension at five loops). Beisert et al. and Bossard et al. analysed the symmetry constraints on the seven-loop
counterterm. Bourjaily, Herrmann and Trnka showed that $\mathcal{N} = 8$ supergravity has poles at infinite loop
momentum on more highly cut functions, a reminder that good behaviour on one cut does not imply good behaviour
everywhere.

New here: the all-loop proof, the shared-translation mechanism on the sewn cut, the sector recurrence, the leading
powers in both arrangements for every truncation, and the wheel example.

**Relation to Edison et al., Sec. 3.3.** Their paper reports the $t^3$ law for Einstein gravity without listing the
external helicities, and states that fixed internal helicities give $t^3$ or better. Both statements hold in the
equal-helicity arrangement A, where every fixed internal helicity assignment at three loops scales as $t^3$ or better.
With mixed helicities (arrangement B) the three-loop Einstein cut reaches $t^4$, so the reported law refers to
arrangement A.

## Who should care, and why

| Audience | Potential use | Required caution |
| --- | --- | --- |
| Builders of multiloop gravity integrands | The all-loop $t^{-5}$ law, the powers for every pure supergravity and both arrangements, and the seven-loop sector residues as checks | Unintegrated four-dimensional cuts at generic kinematics only |
| Researchers on supergravity ultraviolet behaviour | A proved all-loop statement in place of a seven-loop observation, and an example of what cuts cannot see | Says nothing about whether the seven-loop divergence occurs |
| Amplitudes theorists using on-shell superspace | A shared-translation mechanism and a soft-insertion induction that may transfer to other cuts | Proved for the balanced cut and the stated deformation |
| Those comparing gravity with and without supersymmetry | The helicity dependence of the Einstein-gravity power, absent in every supersymmetric theory | Arrangement B at three loops rests on finite-field evaluation |

## Why the problem matters

Whether $\mathcal{N} = 8$ supergravity is ultraviolet finite in four dimensions is one of the long-running open
questions of perturbative quantum gravity. The seven-loop calculation that would settle it is beyond current methods,
so the field relies on structural properties of the integrand. The improved $t^{-5}$ scaling was one of the clearest
such properties, but it had been observed one loop order at a time, through seven loops. A proof at every loop order
turns it into a constraint that any all-loop construction must meet. The wheel example marks precisely where such
constraints stop being informative about the divergence.

## How to inspect or reproduce the recorded checks

Download the archive from the DOI record or the GitHub release, then from the package root:

```
pip install -r requirements.txt      # SymPy 1.14.0
python -O checks/run_checks.py
```

The suite takes under a minute and ends with "All checks passed." Every script checks its results explicitly and exits
with an error on any mismatch, also under `python -O`. Compare the output with `results/run_checks.txt`: every line is
exact except the three soft-order lines, which are compared with an absolute tolerance of $10^{-12}$. The release
replay (macOS) and the continuous-integration run (Linux) both matched the recorded transcript byte for byte. Two
sabotaged copies (a changed seven-loop sector residue; a changed arrangement-B residue) are rejected. This is a
producer replay, not independent reproduction.

## The most valuable next projects

1. **A closed formula** for the leading coefficient at general kinematics.
2. **A bridge between mechanisms:** connect the four-dimensional shared translation with the general-dimensional
   Gram-determinant explanation of the $t^{-4}$ law by Edison et al.
3. **Other cuts:** the analogous drops on unbalanced and iterated cuts.
4. **The divergence itself:** data sensitive to the ultraviolet-local part of the seven-loop amplitude, or a symmetry
   identity that fixes its coefficient.

## What is in the evidence package

The paper (`manuscript.tex` and `manuscript.pdf`, 15 pages); `supplement/` (the Grassmann details of the bridge
identity, the seven-loop wheel and zigzag graphs, and the three-loop validation); `checks/` and `results/` (the
reproducibility suite and its transcript); `requirements.txt`; `refs.bib`; `README.md`; `AI_INDEX.md`;
`REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `REVIEW_SUMMARY.md`; `PRIOR_ART.md`; `RESEARCH_GATES.json`;
`CITATION.cff`; `LICENSE.md`; `MANIFEST.sha256`; and the CI workflow.
