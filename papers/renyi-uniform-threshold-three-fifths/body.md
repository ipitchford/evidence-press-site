## Summary

Entropy and variance are two ways of measuring how spread out a random quantity is. They are linked: for a fixed
variance, the bell-shaped Gaussian distribution has the most (Shannon) entropy. This release is about the opposite
question: for a fixed variance, which distribution has the **least** entropy?

Without a condition on the shape there is no sensible answer: a distribution made of two narrow bumps far apart has
almost no entropy but a huge variance. The natural condition is **log-concavity**. A log-concave density has a single
peak and tails that thin out at least exponentially fast; the uniform, exponential and Gaussian densities are all
examples. Among log-concave densities the least-entropy question has a definite answer, and that answer turns reverse
inequalities of the form "entropy is at least a constant plus half the log of the variance" into sharp statements.

There is not just one entropy but a family, the **Rényi entropies**, indexed by a number q called the order. Order one
is the usual Shannon entropy; orders below one give more even weight to the whole range of the distribution. Earlier
work settled the question for symmetric densities at every order, and for general log-concave densities at order one
and above, where the one-sided exponential density wins. Orders below one were open.

This release settles the first part of that open range:

> **For orders up to three fifths the flat (uniform) density has the least entropy for its variance, and it is the
> only one. Just above three fifths it stops being the best.**

At the critical order the result is a clean inequality, (∫ f³ᐟ⁵)⁵ ≥ 12 Var f, for every log-concave density f on
the line. Why three fifths? Tilting the flat density slightly, so that it slopes down like a cut-off exponential,
lowers its entropy by about q t²/24 and lowers half the log of its variance by about t²/40, where t measures the tilt.
The tilt helps exactly when q/24 is larger than 1/40, that is when q is above 3/5. The paper proves that this
small-tilt comparison tells the whole story: no other log-concave density, near the flat one or far from it, does
better at orders up to 3/5.

The proof is partly computer-assisted but exact: a finite list of 504 nonnegative whole numbers, all printed in the
paper and reproduced by three separate programs, certifies the key inequality. The release also describes the best
densities at every order below one and shows how the best constant moves from the flat value 12 down towards the
Shannon value e². Orders strictly between 3/5 and 1 remain open.

## Summary for specialists

For a probability density f on ℝ let h_q(f) = (1 − q)⁻¹ log ∫ f^q be its Rényi entropy of order q, and
F_q(f) = h_q(f) − ½ log Var(f), which is invariant under affine maps. Let c(q) be the infimum of F_q over log-concave
densities, so that h_q(f) ≥ c(q) + ½ log Var f is the sharp reverse inequality, and C_q = exp(2c(q)).

- **Theorem 1 (exact threshold).** For every log-concave f and 0 < q ≤ 3/5,
  h_q(f) ≥ ½ log(12 Var f), with equality exactly for uniform densities on intervals; the statement extends to q = 0.
  At q = 3/5 it reads (∫ f³ᐟ⁵)⁵ ≥ 12 Var f. For every q > 3/5 a sufficiently small nonzero exponential tilt of a
  uniform density violates the bound, so 3/5 is the largest such order.
- **Sharpness.** Along the tilts f_t ∝ e⁻ᵗˣ on [0, 1], F_q(f_t) = ½ log 12 + (3 − 5q) t²/120 + O(t⁴); just above
  the threshold the best tilt satisfies t*² = (13125/26) δ + O(δ²) with δ = q − 3/5.
- **Theorem 4 (structure below order one).** For every 0 < q < 1 a minimiser exists; every minimiser has compact
  support, is monotone up to reflection, has a logarithm with at most two affine pieces, has no flat initial piece,
  and is either uniform or strictly monotone. The open range 3/5 < q < 1 therefore reduces to a three-parameter family.
- **Proposition 6 (the uniform density is a corner).** At the uniform density, every perturbation exp(−εφ) on the same
  interval with φ convex, Lipschitz and not affine increases F_q at first order, by an amount independent of q; only
  the tilt has zero first derivative, and its second-order coefficient changes sign exactly at q = 3/5. Perturbations
  that change the support are not covered.
- **Corollary 8 (the sharp constant).** c(q) = ½ log 12 for q ≤ 3/5; c is strictly decreasing on [3/5, 1], with
  c(1) = 1 from Melbourne, Nayar and Roberto; and 1 < c(q) < min{½ log 12, log q/(q − 1)} on (3/5, 1). Equivalently
  C_q = 12 up to 3/5 and falls strictly to e² at order one.
- **Conjecture 9.** For 3/5 < q < 1 the minimisers are the truncated exponentials f_t with t = t*(q). This is supported by
  numerical optimisation at orders 0.61 to 0.9 only and is not proved.
- **Consequences (Section 12).** 12 Var X ≤ N_(3/5)(X) ≤ 27 Var X for every log-concave X, where N_q = exp(2h_q);
  and N_(3/5)(X₁ + … + X_m) ≤ (9/4) Σ N_(3/5)(Xᵢ) for pairwise uncorrelated log-concave summands, with no symmetry
  assumption. The symmetric version with the same constant 9/4 was known (Madiman, Nayar and Tkocz); 9/4 is not
  claimed optimal. An equivalent inequality for quantile functions with concave quantile density is also given.

## Technical account

**Step 1: rearrangement.** Replacing f by its decreasing rearrangement keeps h_q, can only increase the variance and
keeps log-concavity (Melbourne, Nayar and Roberto, Theorem 3.3 with Propositions 3.2 and 3.5). So it is enough to
prove the inequality at q = 3/5 for nonincreasing densities on [0, ∞); smaller orders follow because h_q decreases in q.

**Step 2: two affine pieces.** On a compact interval, a density that minimises ∫ f^q under fixed first two moments
has a logarithm with at most two affine pieces: otherwise four explicit perturbation directions leave one that keeps
the constraints and, by strict concavity of r ↦ r^q, lowers ∫ f^q. This is the degrees-of-freedom argument of
Melbourne, Nayar and Roberto (their Section 3.2, after Madiman, Nayar and Tkocz), applied to ∫ f^q; their Section 3.3
(Lemma 3.7) gives an alternative route through a localisation theorem of Fradelizi and Guédon. The paper writes the
four directions out because the same perturbation is reused later. The parametrisation of two-piece densities follows
their Section 4.1.

**Step 3: the exact certificate.** For nonincreasing two-piece densities the inequality becomes the nonnegativity of
six explicit exponential polynomials C₀, …, C₅ in two variables on a quadrant, 157 terms in all. An elementary
integrating-factor lemma reduces the nonnegativity of each such function to finitely many initial values of
iterated differential operators. There are 504 of these values, all integers: 330 positive, 174 zero, none
negative. Appendix A of the paper prints every one, and Appendix B prints all 157 terms, so a reader can check any
entry by hand. Three programs reproduce the certificate with exact integer arithmetic: one with the standard library
only, one with SymPy that derives the formulas by symbolic integration and recomputes all 504 values by a different
method (a Laplace-transform triangular solve), and one that checks the printed tables against the data. No
floating-point number enters any sign decision.

**Step 4: unbounded supports and equality.** Truncation passes from compact to unbounded supports. A separate
tail-trimming lemma (cutting off the tail of an unbounded density lowers F_q) shows that an equality case must have
bounded support; the strictness part of the certificate then forces it to be uniform.

**Sharpness and the branch above 3/5.** Expanding F_q along the tilts f_t gives the t² coefficient (3 − 5q)/120,
negative for every q > 3/5. Just above the threshold the best tilt grows like the square root of q − 3/5, with
an explicit series checked exactly.

**Every order below one.** The same reduction, together with rearrangement and tail trimming, shows that minimisers
exist and have the stated shape (Theorem 4); a first-variation argument excludes a flat initial piece. At the uniform
density, a direct first-order computation shows that every curved perturbation on the same interval costs a positive
amount (τ²(1 − τ)²/2 per unit hinge at position τ, independent of q), so only the tilt is decided at second order:
this is the mechanism behind the threshold (Proposition 6). Monotonicity of c(q) follows because h_q is strictly
decreasing in q for any density that is not flat on its support.

**What is classical and what is new.** Rearrangement, the degrees-of-freedom reduction and the two-piece
parametrisation are due to Melbourne, Nayar and Roberto (and, for symmetric densities, Madiman, Nayar and Tkocz);
the 27 upper bound is a maximum-entropy property of generalised Gaussians due to Lutwak, Yang and Zhang. New here are
the threshold 3/5 with complete equality cases, the integer certificate, the structure theorem below order one, the
corner property, the behaviour of the sharp constant, and the removal of symmetry from the 9/4 sum inequality.

### The open range: numerical evidence (not a proof)

For orders between 3/5 and 1 the paper minimises F_q numerically over the reduced three-parameter family, first over
truncated exponentials and then by a seeded multistart search over all two-piece densities, in 60-digit arithmetic.
At every order tested, the best two-piece density found is no better than the best truncated exponential: the search
always ends with the kink negligible or pushed to an end of the support. These values are numerical and not
certified.

<table>
<caption>Table 1 of the paper (numerical, not certified). t* is the best truncation of the exponential, C<sub>q</sub> = e<sup>2c(q)</sup> the conjectured sharp constant, the gain is log q/(q − 1) minus the best value, and the last column is the excess of the best two-piece point found over the best truncated exponential.</caption>
<thead>
<tr><th>q</th><th>t*(q)</th><th>min F<sub>q</sub></th><th>C<sub>q</sub></th><th>Gain over the exponential</th><th>Excess at best point found</th></tr>
</thead>
<tbody>
<tr><td>0.61</td><td>2.2826</td><td>1.2414734858</td><td>11.9765</td><td>0.02595</td><td>8.84 × 10<sup>−38</sup></td></tr>
<tr><td>0.62</td><td>3.2824</td><td>1.2387971693</td><td>11.9126</td><td>0.01919</td><td>2.02 × 10<sup>−37</sup></td></tr>
<tr><td>0.65</td><td>5.4886</td><td>1.2237876929</td><td>11.5603</td><td>0.007021</td><td>3.12 × 10<sup>−33</sup></td></tr>
<tr><td>0.7</td><td>8.7347</td><td>1.1880917317</td><td>10.7637</td><td>0.0008247</td><td>1.50 × 10<sup>−35</sup></td></tr>
<tr><td>0.75</td><td>12.5664</td><td>1.1506913680</td><td>9.9880</td><td>3.692 × 10<sup>−5</sup></td><td>7.32 × 10<sup>−35</sup></td></tr>
<tr><td>0.8</td><td>18.1277</td><td>1.1157174963</td><td>9.3132</td><td>2.603 × 10<sup>−7</sup></td><td>2.50 × 10<sup>−38</sup></td></tr>
<tr><td>0.85</td><td>27.7127</td><td>1.0834595300</td><td>8.7313</td><td>3.332 × 10<sup>−11</sup></td><td>1.56 × 10<sup>−40</sup></td></tr>
<tr><td>0.9</td><td>48.3038</td><td>1.0536051566</td><td>8.2253</td><td>8.094 × 10<sup>−20</sup></td><td>6.41 × 10<sup>−49</sup></td></tr>
</tbody>
</table>

For comparison, the uniform value ½ log 12 is about 1.2425 (C = 12), and the Shannon limit is c(1) = 1 (C = e² ≈ 7.389).
As q approaches 1 the best truncation point grows quickly and the gain over the untruncated exponential becomes
extremely small.

## Evidence, assurance and limitations

- **Proof status.** Written proofs with an exact, computer-assisted integer certificate. The four checking programs
  use exact integer, rational and symbolic arithmetic only and exit with an error if any check fails; the fifth
  program, which produces Table 1, is numerical and is not part of any proof.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in four roles (editor, domain and
  literature, perspective, devil's advocate), which found no correctness issue; a methodology review and proof audit
  that recomputed all 504 certificate values and all constants by a separate route; one revision round with
  extensions (a new introduction, accurate credit, the printed certificate, the conjecture, the corner property and
  the sharp-constant corollary); and a re-review with a second proof audit of the new and rewritten proofs, which
  found no mathematical error. No Astra/Codex review ran. This is not peer review, independent reproduction or formal
  verification.
- **Replay.** The publisher reran the four checking programs and the table generator from a fresh copy under
  `python -O`: every output byte-identical to the shipped results; negating one certificate value makes the verifier
  fail. GitHub CI on Linux reruns them on every push with exact comparison. The numerical explorer was not rerun at
  release.
- **Limitations.** Orders strictly between 3/5 and 1 remain open; Conjecture 9 rests on numerical optimisation at
  orders 0.61 to 0.9 only. The results are one-dimensional. The 9/4 constant for sums is a consequence, not claimed
  optimal, and its symmetric version was known. The literature search had limited scope. This is an unrefereed
  candidate, produced with substantial AI assistance.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on entropy inequalities and log-concave measures | The sharp bound (∫ f³ᐟ⁵)⁵ ≥ 12 Var f with complete equality cases, the structure of minimisers below order one, and a concrete conjecture for the remaining range | Orders between 3/5 and 1 are conjectural; one dimension only |
| Information theorists (capacity and coding bounds) | Sharp variance-to-entropy conversion at Rényi orders up to 3/5 for log-concave noise; a two-sided bound 12 Var ≤ N_(3/5) ≤ 27 Var; a 9/4 sum inequality without symmetry | The 9/4 constant is not claimed optimal |
| Convex geometers | One-dimensional reverse inequalities for marginals of uniform measures on convex bodies, and an equivalent quantile inequality | Higher-dimensional analogues are open |
| Researchers on computer-assisted proof | An exact integer certificate for positivity of exponential polynomials on a quadrant, printed in full and checked by three programs | The method is shown for this family; whether it decides other rational orders is open |

## Why the problem matters

Reverse inequalities between entropy and variance turn information that is easy to measure (a variance) into
information that is hard to measure (an entropy). They are used to bound the capacity of channels with log-concave
noise, to compare entropy powers of sums, and in convex geometry, where log-concave densities arise as
one-dimensional marginals of uniform distributions on convex bodies. Rényi entropies of order below one appear in
one-shot source coding and guessing bounds. Knowing exactly which density is extremal at each order shows how far
these reverse inequalities can be pushed. Białobrzeski and Nayar recorded the general problem as open for orders
below two; Melbourne, Nayar and Roberto then settled order one and above. This release fixes the exact range in
which the simplest candidate, the flat density, is optimal, and explains the threshold by a mechanism that can be
tested in other settings.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the package (seconds in all, one CPU):

```
uv run --python 3.12 python3 -I -B -O verify_certificate.py
uv run --python 3.12 python3 -I -B -O check_tables.py
uv run --python 3.12 --with sympy==1.14.0 python3 -I -B -O audit_sympy.py
uv run --python 3.12 --with sympy==1.14.0 python3 -I -B -O check_series.py
uv run --python 3.12 python3 -I -B make_term_table.py
```

Expected: every run exits 0, each output is byte-identical to the matching file in `results/`, and the last command
rewrites `term_table.tex` unchanged. The optional numerical study (about ten minutes) is
`uv run --python 3.12 --with mpmath==1.3.0 --with numpy==2.3.5 --with scipy==1.16.3 python3 -I -B explore_supercritical.py`;
compare with `results/explore_supercritical.stdout` to a relative tolerance of 1e-8.

## The most valuable next projects

1. Prove Conjecture 9 for 3/5 < q < 1 by excluding a kink in the two-piece minimisers; a local version just above
   3/5 would already be new.
2. Decide the minimiser at individual rational orders such as 2/3 or 4/5, where the two-piece objective is again an
   exponential polynomial and integer or interval certificates of the same kind may work.
3. Prove a quantitative stability version of (∫ f³ᐟ⁵)⁵ ≥ 12 Var f near uniform densities.
4. Test whether the small-tilt prediction is again exact for s-concave densities, discrete log-concave laws and
   uniform measures on convex bodies in higher dimensions.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (21 pages; inputs `certificate_tables.tex` and `term_table.tex`; Reproducibility and AI-use statements at the end) |
| `code/verify_certificate.py`, `results/verify_certificate.stdout` | The 504-value certificate with the standard library only |
| `code/audit_sympy.py`, `results/audit_sympy.stdout` | Symbolic derivation, the 157 terms and all 504 values by a second method |
| `code/check_tables.py`, `results/check_tables.stdout` | Printed tables equal the certificate data |
| `code/check_series.py`, `results/check_series.stdout` | Tilt series, the corner derivative and the constants 27 and 9/4 |
| `code/make_term_table.py` | Regenerates the printed term table |
| `code/explore_supercritical.py`, `results/explore_supercritical.stdout` | Table 1 (numerical, not a proof) |
| `code/certificate.json`, `code/exponential_terms.json` | Certificate data and expansion terms |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |

## Credits

Białobrzeski and Nayar solved the symmetric problem for all orders and recorded the general problem as open;
Madiman, Nayar and Tkocz settled symmetric densities at orders up to one and gave the symmetric 9/4 sum inequality
(Corollary 18) and the maximum-entropy upper bound of Lutwak, Yang and Zhang (Section 5.1). Melbourne, Nayar and
Roberto proved that the one-sided exponential minimises at Shannon order and above, answering a question of Bobkov and
Madiman; their rearrangement results (Theorem 3.3, Propositions 3.2 and 3.5), degrees-of-freedom reduction (Section
3.2, with the alternative of Section 3.3 and Lemma 3.7) and two-piece parametrisation (Section 4.1) are used here.

Related Evidence Press releases on different problems: [sharp moment bounds for centred log-concave distributions](/releases/sharp-logconcave-moment-comparison/),
[which Rényi entropies have alternating heat derivatives](/releases/renyi-heat-first-failing-derivative/) and
[fixed-size subset sums: support, Rényi entropy and tail bounds](/releases/subset-sum-support-entropy-tails/).
