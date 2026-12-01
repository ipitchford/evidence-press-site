## Summary

Several forecasters give a probability for the same yes/no event: rain tomorrow, an election result, a loan default.
Each forecaster is **calibrated**: of all the times one of them says 70%, the event happens 70% of the time. A
decision maker wants a single number. The usual recipe is a weighted average with fixed weights, taken on some scale:
plain probabilities, log-odds, or probit (normal quantiles). The question is old and simple. **Can such a recipe ever
be exactly right**, giving the same answer as Bayes' rule applied to everything the forecasters know, when the
forecasters disagree?

A plain average of probabilities never can. In 1995 Dawid, DeGroot and Mortera conjectured that the same is true on
any scale once the average has no constant term: one forecaster must then be redundant. They also conjectured that
the forecasters and the decision maker's own prior can never all get positive weight. Later work endorsed the first
conjecture for weights summing to one and proved it whenever only finitely many situations are possible.

This release shows that **both conjectures fail once infinitely many situations are allowed**, with an example that
can be checked by hand, and finds **exactly when** they fail. The answer depends on one feature of the averaging
scale: how heavy its tails are, measured by a single number ν. Averaging calibrated forecasts can be exactly Bayesian,
but only on heavy-tailed scales. The familiar log-odds and probit scales are never exact.

These are existence results. The situations that make a fixed average exact are built for the purpose, and they
involve forecasts extremely close to 0 or 1. They show what is logically possible; they are not advice for pooling a
real panel.

## Summary for specialists

Let D ∈ {0,1} with prior π, reports X₁, …, X_m calibrated (E[D | Xᵢ] = Xᵢ a.s.), and posterior Z = E[D | X₁, …, X_m].
For a continuous strictly increasing link g, weights aᵢ > 0 and prior weight β = 1 − Σaᵢ ≥ 0, consider the pool

g(Z) = Σᵢ aᵢ g(Xᵢ) + β g(π).

A law is *compatible* if the reports are calibrated, differ with positive probability and the pool holds a.s.

- **Countable counterexamples (Examples 3.1–3.2, Proposition 3.3).** Two explicit laws with rational reports
  (forecasts 1/2, 13/14, 97/98, …) in which two calibrated experts always disagree and an equal-weight pool is exact
  (E|X₁ − X₂| = 3/13). For every positive triple of coefficients summing to one there is a link giving the two experts
  and the prior those coefficients. This refutes, on countable spaces, the normalised extraneous-expert conjecture
  (as stated by Gneiting and Ranjan and by Zhang) and the three-coefficient conjecture of Dawid, DeGroot and Mortera.
- **Tail-index threshold (Theorem 1.1).** For the Student quantile link F_ν⁻¹ (ν > 0 degrees of freedom) and the
  Kaniadakis deformed log-odds link g_κ(p) = sinh(κ logit p)/κ (ν = 1/κ), a compatible law exists **if and only if
  Σᵢ aᵢ^ν > 1**, for every m ≥ 2 and every β ≥ 0. If the criterion fails, all reports coincide (and equal π when
  β > 0). For m = 2 every prior is attainable with a joint report density positive almost everywhere. No compatible
  law exists for the logit or probit link with Σaᵢ ≤ 1.
- **Prior weight.** With β = 0 the criterion means ν < 1. With the expert weight split equally, the critical prior
  weight is β_crit = 1 − m^(1−1/ν): at ν = 1/2 it is one half for two experts and three quarters for four, and it
  tends to one as the panel grows.
- **The lighter tail decides (Theorem 6.1).** For two experts with β > 0 and a general link with tail indices ν₊, ν₋,
  a compatible law exists iff a^ν* + b^ν* > 1 with ν* = max(ν₊, ν₋).
- **Bounded scales (Theorems 7.1–7.2).** On a compact transformed interval, consensus is forced for every weight
  vector exactly when the log-derivative's modulus of continuity satisfies Osgood's divergence condition (class-level);
  an inequality bounds disagreement by the pool error and the experts' calibration errors.
- **The prior is not identified (Proposition 8.1, Theorem 8.2).** The prior need not be a diagonal fixed point, and
  one analytic rule with a single interior diagonal fixed point (about 0.8049) is compatible with every prior in
  (0,1).

## Technical account

**Reduction.** Compatibility reduces to two calibration identities: each reported value must equal the average of
the posterior over the situations in which it is reported. The paper's path lemma (Lemma 2.1) turns this into a
balance condition along chains of report pairs.

**Constructions.** Place the situations on an infinite ladder of reports running towards 0 and 1. The balance can
then be solved step by step, and the only question is whether the probability masses on the ladder stay summable.
They do exactly when the scale's tail is heavy enough relative to the weights, and for a tail of index ν that is the
condition Σaᵢ^ν > 1 (Proposition 5.1, Theorems 5.2–5.3). Mixing in a small whole-plane component gives densities
positive almost everywhere for two experts.

**Obstructions.** If the link is concave on the odds scale, a convexity argument forces consensus for every weight
vector (Lemma 4.1); this covers logit, probit, the identity, Student ν ≥ 1 and Kaniadakis κ ≤ 1. If the prior has
positive weight, a cutoff argument far out in one tail decides the matter for general links (Theorem 4.3), and the
tail-curvature lemmas verify its hypotheses for the Student and Kaniadakis scales (Lemmas 4.4–4.6). Exact pools with
positive prior weight need reports arbitrarily close to 0 and 1 (Lemma 4.2).

**What was known, and what is new.** Ranjan and Gneiting (2010) showed that the linear pool of distinct calibrated
forecasts is uncalibrated. Dawid, DeGroot and Mortera (1995) proved the two-expert linear results and posed the
conjectures for the general form g(Z) = α₁g(X₁) + α₂g(X₂) + c with unrestricted coefficients; Gneiting and Ranjan's
Example 3.5 (2013) already refutes that unrestricted version with weights above one. The normalised version, with
weights summing to one, is Gneiting and Ranjan's and Zhang's statement; Zhang (2026) proved it for finite spaces.
Weatherson (2026) gave an infinite model in which the posterior always lies between two disagreeing reports, but his
weights depend on the reports (a direct check shows his posterior decreases in one report on a set of positive probability: the
quantity that fixes the sign of the derivative tends to about −0.967, so no fixed-weight pool reproduces it). The countable counterexamples, the tail-index
classification, the asymmetric-tail theorem, the Osgood threshold and the nonidentification of the prior are new
within the searches recorded in the package.

## Evidence, assurance and limitations

- **Proof status.** Written proofs. Three scripts check the examples in exact rational arithmetic (873 checks), the
  tail mass ratios and the constructions of Theorem 8.2 at high precision (84 checks), and the tail-curvature bounds,
  cutoff inequality and constants on grids (869 checks). The computations are checks; no proof depends on them.
- **Assurance.** Internal AI-assisted review only: a Claude review panel (editor, domain specialist, perspective,
  devil's advocate), a methodology review, a line-by-line proof audit, clean replays with negative controls, one
  revision round with extensions, and a re-review of the new and rewritten proofs. None found a mathematical error.
  Attributions were checked against the primary sources, including the 1995 paper of Dawid, DeGroot and Mortera. No
  Astra/Codex review ran. This is not peer review, independent reproduction or formal verification.
- **Replay.** The publisher reran all three scripts from a fresh copy under `python -O`: byte-identical outputs.
  GitHub CI on Linux reruns them byte for byte with a negative control.
- **Limitations.** Existence results for constructed information structures, with forecasts close to 0 and 1; not a
  pooling recommendation. Open: links with zero prior weight in general, the asymmetric-tail theorem for three or
  more experts, report densities for three or more experts, and a quantitative threshold on unbounded scales. The
  literature search had limited scope; some papers on deference and extremizing were not obtained and are not cited.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Statisticians and forecast-aggregation researchers | Know when a fixed-weight average on a transformed scale can be exactly Bayesian for calibrated forecasters, and why log-odds and probit averaging never can | The exact cases are constructed structures; real panels need their joint report law |
| Decision theorists and philosophers of deference | Settles whether a rational agent can defer to two experts and still split the difference by a fixed rule; densities positive almost everywhere avoid conditioning on null events | Countable or continuous spaces are essential; on finite spaces the impossibility holds |
| Probabilists | A tail-index criterion Σaᵢ^ν > 1 for calibration-balanced ladders; an Osgood threshold for bounded links | Constructions for three or more experts assume symmetric tails |

## Why the problem matters

Averaging forecasts on a fixed scale is the default from weather and economic panels to forecasting tournaments. If
no such rule could ever be exactly Bayesian when calibrated forecasters disagree, every averaging rule would need
recalibration even in ideal conditions. The answer here is sharper: exactness is possible, but only when the scale
stretches extreme probabilities strongly enough that a single confident report can dominate the average. Light-tailed
scales such as log-odds and probit compress extremes too much. The result also shows that the decision maker's prior
cannot be recovered from a pooling rule alone.

## How to inspect or reproduce the recorded checks

From the root of the package (each script takes seconds):

```
uv run --python 3.12 python3 -I -B -O code/check_exact.py --output results/exact.json
uv run --python 3.12 --with mpmath==1.3.0 --with numpy==2.3.5 --with scipy==1.17.0 python3 -I -B -O code/check_analytic.py --output results/analytic.json
uv run --python 3.12 --with mpmath==1.3.0 python3 -I -B -O code/check_tails.py --output results/tails.json
```

Expected: exit 0 with "ALL 873 EXACT CHECKS PASSED", "ALL 84 ANALYTIC CHECKS PASSED" and "ALL 869 TAIL CHECKS
PASSED", and JSON files byte-identical to those shipped. The hand-checkable example is Example 3.1 of the paper: its
table of forecasts and posteriors can be verified with a pencil.

## The most valuable next projects

1. Classify the links that admit an exact pool with zero prior weight; Theorem 7.1 shows this depends on global
   regularity, not only on the tails.
2. Extend the lighter-tail theorem to three or more forecasters, which needs a finite-panel construction without
   reflection symmetry.
3. Find report laws with a density for three or more forecasters.
4. Give a quantitative version of the tail threshold on unbounded scales, in the spirit of Theorem 7.2.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (19 pages, bibliography inline, AI-use statement in Section 9) |
| `code/check_exact.py`, `results/exact.json` | Exact rational checks of the examples and the fixed-point example |
| `code/check_analytic.py`, `results/analytic.json` | High-precision checks of tail ratios and the constructions of Theorem 8.2 |
| `code/check_tails.py`, `results/tails.json` | Tail curvature, cutoff inequality, Kaniadakis thresholds and quoted constants |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |
