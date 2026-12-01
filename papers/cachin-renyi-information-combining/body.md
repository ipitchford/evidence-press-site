## Summary

Error-correcting decoders spend much of their time on one small task: two bits have each passed through a noisy
channel, and the decoder wants their **parity**, the sum of the two bits modulo two. If we know only how much
uncertainty each channel leaves about its own bit, the uncertainty about the parity is not fixed; it lies somewhere
between a least and a largest value. *Information-combining bounds* say what those two values are and which channels
attain them.

For ordinary (Shannon) entropy the answer is classical, and is known as Mrs Gerber's lemma together with its upper
counterpart. The **binary symmetric channel**, which flips its bit with a fixed probability, gives the least
uncertainty about the parity. The **binary erasure channel**, which either shows its bit perfectly or hides it
completely, gives the most.

Hirche asked the same question for **Rényi entropies**, a family of uncertainty measures indexed by an order $\alpha$ that
weigh unlikely outcomes differently and are used in cryptography, guessing and decoder analysis. For one standard
version, Cachin's (the average uncertainty left after each observation), everything hinges on one combining function.
If that function is convex, the classical answer holds; if it is concave, the two channels swap roles. It was known to
be convex up to $\alpha = (\sqrt{13}-1)/2 \approx 1.3028$ and concave from $\alpha = 2$. In between it bends both ways, neither classical
argument applies, and the answer was open.

This release settles that range:

> **Between orders 1.3028 and 2 the extremes are simple mixtures: the least uncertainty comes from a symmetric channel
> that is sometimes erased, the most from a symmetric channel that is sometimes replaced by a perfect view.**

This holds for any number of bits. The least value can be computed by comparing a handful of candidates, at most five
for two bits. Together with the known results, the release gives a complete map over every order:

| Order $\alpha$ | Least uncertainty from | Most uncertainty from |
|---|---|---|
| up to 1.3028 | symmetric channel | erasure channel |
| 1.3028 to 2 log 2 ≈ 1.3863 | symmetric channel mixed with erasure | erasure channel |
| 2 log 2 to 2 | symmetric channel mixed with erasure | symmetric channel mixed with a perfect view |
| 2 and above | erasure channel | symmetric channel |

The middle threshold, 2 log 2 ≈ 1.3863, is the exact value behind a number Hirche had seen numerically. A worked
example shows that the mixtures really win: at order 3/2, with half a bit of uncertainty on each input, the exact
least parity uncertainty is 0.74826 bits, below both the erasure value 0.75 and the symmetric value 0.7504 bits, and
a mixture with a perfect view beats both on the upper side, at 0.75119 bits.

## Summary for specialists

Let $L = \log 2$, $h_\alpha$ the binary Rényi entropy, $p \star q = p + q - 2pq$, and $G_\alpha(u, v) = h_\alpha(h_\alpha^{-1}(u) \star h_\alpha^{-1}(v))$ on
$[0, L]^2$. Cachin's conditional entropy $H^{C}_\alpha(X \mid Y)$ is the average over $y$ of $h_\alpha(P(X = 1 \mid Y = y))$. For independent
pairs $(X_i, Y_i)$ with $H^{C}_\alpha(X_i \mid Y_i) = x_i$, let $\mathcal{L}_\alpha$ and $\mathcal{U}_\alpha$ be the least and largest value of
$H^{C}_\alpha(X_1 \oplus X_2 \mid Y_1, Y_2)$, and $\alpha_c = (\sqrt{13}-1)/2$.

- **Theorem 2.1 (two inputs).** For $\alpha_c < \alpha < 2$ and $0 < x, y < L$, $\mathcal{L}_\alpha$ and $\mathcal{U}_\alpha$ are given by explicit optimisations
  over one parameter per input. A minimiser can be chosen with each channel a mixture of one binary symmetric channel
  (BSC) and complete erasure, and a maximiser with each channel a mixture of one BSC and perfect revelation. Optimisers
  can be chosen in this form; they are not classified.
- **Theorem 2.2 (any number of inputs).** The same channel shapes are extremal for every $m \ge 2$ inputs and all
  prescribed input entropies, with the corresponding m-parameter formulas.
- **Theorem 2.3 (finite candidate rule).** The minimum is the largest of finitely many candidate values: each
  coordinate is fixed at its BSC value, fixed at one, or free, and each face has at most one interior candidate, the
  root of a scalar equation $E(Ps^k) = E(s)$ in the elasticity $E$. For two inputs at most five values need comparison.
  The two-input edge analysis is Kripner et al., Theorem 8.1.
- **Theorem 2.4 (phase diagram).** For every $\alpha_c < \alpha < 2$ and $0 < y < L$, $x \mapsto G_\alpha(x, y)$ is strictly convex and then
  strictly concave, with exactly one inflection; so $G_\alpha$ is separately convex exactly when $\alpha \le \alpha_c$ and separately
  concave exactly when $\alpha \ge 2$. The BSC is the minimiser for all inputs exactly when $\alpha \le \alpha_c$; the binary erasure
  channel (BEC) is the maximiser exactly when $\alpha \le 2\log 2$; the BEC minimises and the BSC maximises exactly when $\alpha \ge 2$.
- **Corollary 2.5.** The erasure upper bound holds for every number of inputs and every $0 < \alpha \le 2\log 2$, and the
  two-input version fails for some pairs of BSCs when $\alpha > 2\log 2$.
- **Section 9 (certified example).** At $\alpha = 3/2$ and $x = y = L/2$, the exact minimum is 0.7482592900465… bits,
  enclosed in [0.748259290046, 0.748259290047] by outward interval arithmetic, against 0.75 (BEC) and 0.7503959243
  (BSC). A BSC with crossover probability 1/5 mixed with revelation gives 0.7511930968 bits, above both.

New here are the quotient lemma, the averaging theorem, the channel shapes, faces with two or more free coordinates in
the candidate rule, the single inflection on the whole range (Hirche's numerics covered $1.387 < \alpha < 1.95$), the
failure of separate concavity throughout $\alpha_c < \alpha < 2$, the identification of 2 log 2, and the certified example.
Concavity for $\alpha \ge 2$ and the threshold $\alpha_c$ are due to the trureturing research dossier; α_c also appears earlier in
Song et al.

## Technical account

**Step 1: bias coordinates.** A BSC with crossover probability p has bias $t = 1 - 2p$, and binary convolution
multiplies biases. Writing every quantity in terms of biases turns $G_\alpha$ into $\psi_\alpha(t_\alpha(u)\, t_\alpha(v))$, and Cachin's average
turns the problem into one about averages of this function over the "profiles" of the two channels: the distribution
of the posterior uncertainty each channel produces.

**Step 2: Riccati facts (known).** The relevant one-variable functions satisfy a Riccati equation. Sign facts for its
derivatives, and a one-valley property of an associated elasticity, come from the trureturing dossier and from
Kripner et al., Section 8 (Lemmas 3.1 and 3.2).

**Step 3: the quotient lemma (new).** For an auxiliary concave function $D$ attached to the Rényi entropy, the ratio
$D(z)/D(cz)$ is concave for every $0 < c < 1$ (Lemma 4.1). The proof reduces to the sign of an explicit algebraic
remainder, checked symbolically.

**Step 4: one inflection survives averaging (new).** Averaging the combining function over an arbitrary second
channel can in principle create several changes of curvature. The quotient lemma shows that it does not: the averaged
function is still convex and then concave, with exactly one inflection (Theorem 5.1). A scalar curvature statement
for $G_\alpha$ alone would not give this.

**Step 5: two-point extremisers.** A function with one inflection, averaged under a fixed mean, attains its extreme
values at two-point distributions: one atom at an end of the interval and one inside. In channel language these are
exactly the BSC mixed with erasure (for the minimum) and the BSC mixed with revelation (for the maximum). Applying
this to one input at a time, with the others fixed, gives Theorems 2.1 and 2.2.

**Step 6: the candidate rule and the phase diagram.** Stationarity on each face of the parameter box reduces to the
scalar equation $E(Ps^k) = E(s)$, which has at most one admissible root on each face; this gives Theorem 2.3. An
expansion $S - B = \alpha(\alpha - 2L)t^4/(4L) + O(t^6)$ of the gap between the BSC and BEC values near perfect channels changes
sign exactly at $\alpha = 2\log 2$, which gives the erasure threshold (Lemma 8.1, Corollary 2.5).

**How small the effect becomes near order 2.** The convex part of the combining function shrinks extremely fast as $\alpha$
approaches 2: at $\alpha = 1.9$ the inflection sits at about 0.0012 of a bit, and at $\alpha = 1.98$ at about 4 × 10⁻¹⁴ of a bit
(Remark 5.3, from a 320-digit computation). The mixtures still win there, but only through channels of astronomical
reliability, which explains why double-precision experiments stop seeing the effect.

**A note on two displayed inequalities.** In the arXiv version of Hirche's paper, two displays for $\alpha > 1$ state the
BSC and BEC bounds in the opposite direction to the one that Jensen's inequality gives under Cachin's averaging; at
$\alpha = 3$ with half a bit on each input, two erasure channels give 0.75 bits, below the BSC value 0.7925 bits. The paper
reads those two displays with the directions reversed; none of its arguments uses them.

## Evidence, assurance and limitations

- **Proof status.** Written proofs. The script `verify.py` checks the Riccati identities, Taylor coefficients, the
  algebraic remainder in the quotient lemma, the closed form at order 3/2 and the expansion in Lemma 8.1 symbolically,
  and certifies every number of the worked example by 70-digit outward interval arithmetic with sign-certified
  bisection. The script `numerics.py` gives floating-point illustrations with declared tolerances and is not part of
  any proof.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles (editor,
  methodology, domain, perspective, devil's advocate), which found the proofs correct and asked for better
  positioning and exposition; a line-by-line proof audit by the lead; one revision round with extensions (the phase
  diagram, the 2 log 2 identification, the certified example, exact credit to earlier work); and a re-review with a
  proof audit of the new proofs, which found no critical or major issue. No Astra/Codex review ran. This is not peer
  review, independent reproduction or formal verification.
- **Replay.** The publisher reran both scripts from a fresh copy under `python -O`; both outputs were byte-identical
  to the shipped files, and shifting one certified enclosure by 10⁻¹² makes `verify.py` fail. GitHub CI on Linux
  reruns both on every push and compares the outputs with the interpreter-version field excluded: exactly for
  `verification.json`, and to the declared tolerance 10⁻⁹ for the floating-point values in `numerics.json`.
- **Limitations.** One conditional Rényi entropy (Cachin's), classical side information and binary inputs only. The
  extremal values are exact low-dimensional optimisations, not closed formulas, and the maximisers are not
  classified. No consequence for coding rates is claimed. Near order 2 the effects occur only at astronomically
  reliable channels. The literature search had limited scope. This is an unrefereed candidate, produced with
  substantial AI assistance.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Information theorists working on Rényi versions of Mrs Gerber's lemma | The exact extremal channels for Cachin's conditional Rényi entropy at every order, including the range where neither classical channel is extremal, and a finite rule for the minimum | Cachin's definition only; Arimoto's and Hayashi's conditional entropies are different problems |
| Coding theorists (polar codes, belief propagation) | Which channel shapes are worst and best for parity checks under Rényi uncertainty, and the thresholds 1.3028, 2 log 2 and 2 | No coding-rate consequence is claimed |
| Researchers on Rényi entanglement inequalities | The same one-variable function governs monogamy and polygamy inequalities; the quotient lemma may transfer | Those inequalities concern single-variable convexity, not averaged combining |
| Researchers on moment problems and extremal distributions | A worked case where a single preserved inflection gives two-point extremisers in a joint problem | The preservation argument is specific to this kernel |

## Why the problem matters

Information-combining bounds describe how uncertainty moves through the parity checks of iterative decoders, and the
two extreme channels give the best and worst cases. Shannon entropy is not the only measure that matters: Rényi
entropies govern one-shot and error-exponent questions, guessing and polarisation analyses. Hirche began the Rényi
theory and noted, in his concluding section, that bounds were needed where the classical convexity arguments fail.
This release supplies them for Cachin's entropy over the whole intermediate range, and turns a numerically observed
threshold into an exact one.

## How to inspect or reproduce the recorded checks

From the package root (seconds in all, one CPU):

```
uv run --python 3.12 --with sympy==1.14.0 --with mpmath==1.3.0 python3 -I -B -O code/verify.py --output results/verification.json
uv run --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with mpmath==1.3.0 python3 -I -B -O code/numerics.py --output results/numerics.json
```

Expected: both exit 0 with `"status": "PASS"`. On the release host both outputs were byte-identical to the shipped
files. On other machines compare with `ci/compare_results.py`, which ignores the `environment` field (interpreter and
package versions), requires `verification.json` to match exactly and the floating-point values of `numerics.json` to
agree to 10⁻⁹.

## The most valuable next projects

1. Classify the maximisers: numerically they are symmetric when both inputs have the same uncertainty, but this is not
   proved.
2. Map, over the order and the two input uncertainties, where the optimisers change from pure channels to mixtures.
3. Decide whether a quotient-concavity argument also works for Arimoto's conditional Rényi entropy in its mixed range.
4. Extend the results to quantum side information.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (14 pages; verification and AI-use statement at the end of Section 10) |
| `code/verify.py`, `results/verification.json` | Symbolic identities and interval-certified numbers for the worked example |
| `code/numerics.py`, `results/numerics.json` | Floating-point illustrations and sanity checks, and the 320-digit table of Remark 5.3 (not a proof) |
| `ci/compare_results.py`, `.github/workflows/replay.yml` | Output comparison policy and the CI replay with a negative control |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `PRIOR_ART.md`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |

## Credits

Hirche posed Rényi information combining, treated four conditional entropies, observed the bending of Cachin's
combining function numerically and conjectured its convex and concave regimes. The trureturing project's public
research dossier proved concavity from order 2 and convexity below 5/4 in a proof assistant, gave a paper proof of the
exact convexity threshold (√13 − 1)/2, and showed that convexity fails just above it. Song et al. met the same order
earlier in a Rényi-entanglement inequality, and Kim and Sanders studied the same function in that setting. Kripner et
al. (Section 8) proved the derivative sign and the one-valley property used here, and their Theorem 8.1 is the
two-input edge analysis of the candidate rule. Wyner and Ziv's lemma is the Shannon case.
