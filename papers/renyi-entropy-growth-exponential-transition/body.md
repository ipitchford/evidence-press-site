## Summary

Add up independent copies of a random quantity and the total is more spread out, more uncertain, than a single copy.
**Entropy** measures that spread. **Rényi entropies** are a family of such measures indexed by an **order** p; order
one is the usual Shannon entropy, and higher orders pay more attention to the most likely values. For the large,
natural class of **log-concave** distributions (single-peaked, bell-like or one-sided shapes, including the exponential
and uniform laws) the gain in entropy from adding copies is bounded, so it is natural to ask which shape gains the
most.

**The question.** A folklore conjecture, recorded by Fu and Li, says the winner is the **exponential distribution**,
the one-sided law of waiting times, for Shannon entropy and two copies. It is open. Fu and Li also suspected that the
exponential keeps winning for Rényi orders down to some critical order below one.

**What was known.** Fu and Li proved the conjecture for order two and for min-entropy with two copies in one
dimension. Han, Zhan, Zhou and Zhu settled a sibling problem about differences instead of sums. Kang (November 2026)
showed that below order one the exponential always loses to a long truncated exponential (two copies, one dimension),
so no critical order below one exists.

This release asks the local question, "can a small reshaping of the exponential increase the gain?", and answers it
exactly:

> **Order one is the tipping point. Above it the exponential cannot be locally improved; below it a far-out kink always
> wins.**

- **Above order one.** No small log-concave reshaping of the exponential that keeps its support can increase the
  gain, in any dimension and for any number of copies. Only trivial reshapings, which keep the law exponential, leave
  it unchanged. The same holds at order one (Shannon entropy) and for min-entropy.
- **Below order one.** Adding a single "kink" (a bend that makes the tail fall off faster) far out in the tail always
  helps, and there is exactly one threshold location: kinks nearer than it hurt, kinks beyond it help. The threshold
  has an exact equation and runs off to infinity explosively as the order approaches one. With two copies it sits
  at about 3.36 mean waiting times at order 0.5, about 1677 at order 0.9 and about $1.95 \times 10^{30}$ at order 0.99. The
  best kink under a fixed curvature budget is identified.
- **Cutting off the tail.** Truncating the exponential far out, the move that defeats it below order one, makes things
  worse at every order of one or more, with an exact leading size. Below order one it helps, in every dimension and
  for every number of copies; this recovers and extends Kang's theorem.

Together: for these deformations the switch is exactly at order one. The threshold curve in the paper (Figure 1, left
panel) shows the explosion on a logarithmic scale.

## Summary for specialists

For a density $f$ on $\mathbb{R}^d$, $0 < p \le \infty$ and $n \ge 2$, let $\Delta_{p,n}(f) = h_p(f^{*n}) - h_p(f)$, with $h_p$ the Rényi
entropy. Let $e_d$ be the product exponential density on $[0, \infty)^d$ and perturb it along $f_\eta \propto e_d\, e^{-\eta V}$ with $V$
convex (admissible: finite on the orthant, polynomial growth); $L_{p,n,d}(V)$ is the first variation at $\eta = 0$. Write
$m = n - 1$, $b = m(1 - p)$, $C_{p,n} = n!\, p^{-b}/\Gamma(pm + 1)$ and $T_{p,n} = C_{p,n}^{1/b}$.

- **Theorem 2.1 (directional classification).** For $1 \le p \le \infty$, $L_{p,n,d}(V) \le 0$, with equality iff $V$ is affine on the
  orthant. For $0 < p < 1$ there is a unique $t_{p,n} > 0$, independent of $d$ and of the coordinate $j$, such that
  $\operatorname{sgn} L\bigl((x_j - t)_+\bigr) = \operatorname{sgn}(t - t_{p,n})$.
- **Theorem 2.2 (threshold).** $t_{p,n}$ is the unique positive zero of $F_{p,n}(t) = 1 + mp\, e^{-(1-p)t} - C_{p,n}\, \mathbb{E}(t + U_p)^{-b}$,
  $U_p \sim \mathrm{Gamma}(n + 1, \text{rate } p)$. As $p \uparrow 1$, $t_{p,n} \sim e^{\psi(n)} n^{1/(m(1-p))}$, and
  $t_{p,n} = T_{p,n} - (n + 1)/p + (b + 1)(n + 1)/(2p^2 T_{p,n}) + O(T_{p,n}^{-2})$.
- **Theorem 2.3 (explicit and smooth improving densities).** For every $n \ge 2$ and $0 < p < 1$ an explicit one-kink
  density beats the exponential by at least $\ell^2/(2M) > 0$; smooth, strictly positive, strongly log-concave improving
  densities exist arbitrarily close to $e_d$ in total variation and in finitely many moments.
- **Theorem 2.4 (tail truncation).** For $f_R = e_d \mathbf{1}\{x_1 \le R\}/(1 - e^{-R})$ and $\delta_p(R) = \Delta_{p,n}(f_R) - \Delta_{p,n}(e_d)$:
  $\delta_\infty(R) = m \log(1 - e^{-R})$ exactly; $\delta_p(R) = -\frac{mp}{p - 1} e^{-R}(1 + o(1))$ for $1 < p < \infty$;
  $\delta_1(R) = -mRe^{-R}(1 + O(\log R/R))$; $\delta_p(R) = \frac{e^{-pR}}{1 - p}(1 + O(R^{-m(1-p)}))$ for $0 < p < 1$.
- **Corollary 2.5.** For every $n$, $d$ and $0 < p < 1$ the exponential is not a maximiser among log-concave densities; for
  $p \ge 1$ no fixed-support convex deformation and no far truncation increases its gain to leading order. There is no
  critical order $p_0 < 1$, and within these deformations the change occurs exactly at $p = 1$.
- **Theorem 8.1 (optimal direction).** Under a unit curvature budget the best convex direction is a single hinge at a
  unique $u_{p,n} > t_{p,n}$, with explicit asymptotics of its position and gain.

New here: the classification above order one (strict, all d and n), the threshold and its asymptotics, the optimal
hinge, the fixed-support witness with a certified gap for every n, and the truncation theorem beyond n = 2, d = 1 with
its leading terms and its $p \ge 1$ sign. The first failure below order one is Kang's ($n = 2$, $d = 1$); at $p = 2$, $n = 2$ the
global inequality was already known (Fu and Li), so the result there is a strict infinitesimal refinement.

## Technical account

**Step 1: one formula for every direction.** Differentiating the entropy gain along a convex reshaping $V$ reduces
every first variation to a comparison between two explicit one-dimensional laws of equal mass and mean: a mixture of
exponentials $q_p$ and a "beta-gamma" law $r_p$. For a kink at $t$, the first variation equals $np/(1 - p)$ times the tail
comparison $K_p(t) = \int_t^\infty (x - t)(q_p - r_p)\,dx$. Every admissible convex $V$ is a mixture of such kinks plus an affine
part, so kinks are the building blocks.

**Step 2: above order one, convex order fixes the sign.** For $p > 1$ the law $r_p$ is log-concave (Prékopa's theorem), so
it is smaller in convex order than the exponential of the same mean, and a strict tensorisation argument makes the
comparison strict. Then $K_p > 0$ everywhere, the factor $1/(1 - p)$ is negative, and every kink loses. Shannon entropy
follows as a limit, with a lemma justifying the exchange of limit and derivative; min-entropy is treated directly.

**Step 3: below order one, one sign change.** For $p < 1$ the factor turns positive. Near the origin $q_p < r_p$, so nearby
kinks still lose. Far out, $q_p$ decays like $e^{-px}$ while $r_p$ carries an extra power $x^{-m(1-p)}$, so $q_p$ dominates the
far tail and a kink placed far enough out wins. A variation-diminishing argument shows that the comparison changes
sign exactly once, which gives the unique threshold. The crossover happens where $C_{p,n} t^{-m(1-p)} \approx 1$, near
$T_{p,n}$, and $T_{p,n}$ blows up as p approaches one.

**Step 4: truncation.** For the tail cut, the $n$-fold convolution of a truncated exponential is an explicit piecewise
polynomial times $e^{-s}$. Expanding the entropy gain in $e^{-R}$ gives the leading terms in each regime of $p$ directly.

The classical ingredients are convex order, Prékopa's theorem and variation diminishing; the reduction to the
mixture/beta-gamma comparison and its use for this question are new within the searches made.

## Evidence, assurance and limitations

- **Proof status.** Written proofs. No proof relies on computation.
- **Numerical checks.** Six scripts recompute the thresholds from the exact equation at 90 digits, the optimal kink,
  first variations against finite differences of an exactly convolved density, an independent recomputation of the
  kernel, the truncation leading terms (two, three and four copies; seven orders; truncation points up to 128) and the
  small numbers quoted in the text. They are high-precision floating point (mpmath, 40-90 digits), not interval
  certificates.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles (editor, methodology, domain,
  perspective, devil's advocate) in one combined pass, which found no correctness problem and asked for sharper
  positioning against Fu, Li and Kang and for the support-changing case above order one; one revision round with an
  extension (the tail-truncation theorem); and a re-review with a proof audit of all new and rewritten proofs, which
  found no correctness error and one misstated heuristic paragraph, since corrected. No Astra/Codex review ran. This is
  not peer review, independent reproduction or formal verification.
- **Replay.** The publisher reran all six scripts from a fresh copy under `python -O`; every output was byte-identical
  to the shipped file apart from a wall-clock field. Moving one expected value outside its tolerance makes the claims
  check fail, as it must. GitHub CI on Linux reruns the scripts on every push and compares outputs with interpreter
  and environment fields excluded and a declared tolerance of $10^{-25}$ relative on printed values.
- **Limitations.** These are local results: small reshapings along a fixed direction, and far-out truncations. They
  are not a proof of the global conjecture, and the region around the exponential on which it wins may depend on the
  direction. The explicit improving example below order one has a microscopic gain (about $10^{-20}$ at order 0.5 with two
  copies); the optimal kink does far better, but only to first order. The literature search had limited scope. This
  is an unrefereed candidate, produced with substantial AI assistance.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on entropy inequalities and reverse entropy power inequalities | The exact local picture at the exponential for every Rényi order, dimension and number of summands; a single formula for every first variation | Local statements only; the global conjecture at order one and above is open |
| Probabilists working with log-concave laws and convex order | A mixture-versus-beta-gamma comparison with a strict convex-order step and a one-sign-change count | The method is built for the exponential; the uniform law on a cube is not treated |
| Anyone searching numerically for counterexamples | The improving kink below order one sits extremely far out (about $1.95 \times 10^{30}$ mean waiting times at order 0.99), so a search over moderate shapes would miss it however precise | Below order one the gains are tiny |

## Why the problem matters

How much uncertainty grows when independent random quantities are added is a basic question in probability and
information theory. For log-concave laws the answer is known to lie within fixed bounds, and Fu and Li note that a
sharper bound would bear on a classical covering problem in geometry (Hadwiger's). The exponential is the natural
candidate extremiser. This release shows exactly where that candidacy survives small perturbations and where it
breaks, and shows that the break happens at order one rather than at some lower critical order.

## How to inspect or reproduce the recorded checks

From a copy of the package, in `code/` (about 35 seconds in all, one CPU; Python 3.12 and mpmath 1.3.0):

```
for s in verify_threshold verify_optimal_hinge check_finite_variation independent_numerical_check verify_truncation claims_check; do
  uv run --python 3.12 --with mpmath==1.3.0 python3 -I -B -O "$s.py" || echo "FAILED $s"
done
```

Expected: every script exits 0; `verify_truncation.py` and `claims_check.py` print `ALL_CHECKS_PASSED`. Each script
writes its JSON next to itself, so run them on a copy and compare with the shipped files using
`ci/compare_results.py` (environment fields and the wall-clock field excluded). `figures/make_phase_figure.py`
regenerates the figure and its data (needs numpy, scipy and matplotlib).

## The most valuable next projects

1. Prove a uniform local theorem: one neighbourhood of the exponential, over all reshapings with bounded weighted
   curvature, on which it wins above order one.
2. Compute the first variation at the uniform law on a cube below order one, the other half of the transition Fu and
   Li suspected.
3. Settle the global min-entropy comparison for three or more summands, whose local form is given here.
4. Attack the global conjecture at order one and above.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (16 pages; AI-use statement at the end of Section 11) |
| `figures/` | Figure 1 (threshold against order; the single sign change), its data, a 90-digit threshold table and the figure script |
| `code/verify_threshold.py`, `code/verify_optimal_hinge.py` | Thresholds from the exact equation; the optimal kink |
| `code/check_finite_variation.py`, `code/independent_numerical_check.py` | First variations against finite differences; independent kernel recomputation |
| `code/verify_truncation.py`, `code/claims_check.py` | Truncation leading terms; numbers quoted in the text (both fail loudly) |
| `code/*.json`, `code/truncation_run.log` | Outputs of every script |
| `ci/compare_results.py`, `.github/workflows/replay.yml` | Output comparison policy and the CI replay with a negative control |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `PRIOR_ART.md`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |

## Credits

Fu and Li recorded the conjecture and the suspected critical order, and proved the order-two and min-entropy cases.
Kang gave the first proof that the exponential fails below order one (two summands, one dimension), by long
truncations; the truncation theorem here recovers and extends his result. Han, Zhan, Zhou and Zhu, and earlier
Melbourne and Tkocz, proved the companion results for differences. Prékopa's theorem and the convex-order principle
recorded by Marsiglietti and Melbourne and by Yu are used or echoed in the proofs.
