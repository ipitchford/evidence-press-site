## Summary

**The picture.** Many scientists look at their data as they arrive and stop when the evidence is strong enough. Clinical trials, online experiments and quality monitoring all work this way: each new observation either settles the question or justifies waiting for another. Two things are at stake: how long the wait will be, and how sure one can be at the end. Sometimes no guarantee is possible at all. A small enough effect looks exactly like no effect for as long as anyone cares to look, so no finite amount of data can certify that the effect is absent. Then the honest goal changes: report a current best answer, make sure it is eventually right, and change it as rarely as possible.

**The questions.** This collection of twelve mathematical papers, with a reading guide, asks three questions about drawing conclusions from data that arrive one observation at a time:

- How fast can evidence accumulate against every rival explanation at once?
- How many observations does a reliable conclusion cost, beyond the obvious leading term?
- When nothing can be certified, how often must a reported answer change before it settles?

The papers answer these questions exactly, in idealised mathematical models: observations are independent and identically distributed, the allowed chance of a false conclusion tends to zero, and the scientist may wait as long as necessary. The answers are theorems with written proofs.

**Three headline results.**

> **The speed of evidence has an exact formula.** The natural guess for how fast evidence grows against a family of rival explanations is the smallest divergence from the truth to any single rival. That guess can be too large, because one test has to work against all the rivals at once. Paper 1 gives the exact rate on any kind of data space. *Paper 1, [The information topology of sequential inference](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/information.pdf).*

> **Some conclusions must change, and the count is exact.** Suppose a procedure watches Gaussian data on $p$ variables and must eventually report the sparsest causal graphs compatible with them. The least worst-case expected number of times its answer changes is $p(p-1)/2$. That value can be approached but never attained. A related result: a confidence list for four variables that is valid at all times must keep at least 60.8 of the 64 possible graphs on average. *Paper 5, [How many times must a scientific conclusion change?](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/revisions.pdf); Paper 8, [What can finite data certify about causal sparsity?](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/causal.pdf)*

> **The cost beyond the leading term is a Gaussian width, when the problem is regular.** The leading cost of a reliable conclusion is well understood. When a uniform central limit theorem holds, the next term is a Gaussian width, which measures how many rivals are nearly as close as the closest one. Without that regularity no universal bound on the next term exists. *Paper 11, [When does Gaussian width determine the cost of sequential evidence?](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/empirical.pdf); Gaussian case in Paper 12, [Gaussian width and the time required for reliable inference](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/gaussian.pdf).*

**What is not claimed.**

- No practical algorithms. Most procedures are existence constructions; some cannot be computed from a description of the model, and none comes with a running-time bound.
- Asymptotic results. Rates and expansions describe what happens as the error level tends to zero, not at a fixed level such as 95%, except where a paper states an exact finite result.
- Idealised data. Observations are independent and identically distributed. In Paper 12 each observation is an entire infinite row of Gaussian measurements.
- No causal discovery. The graph results concern which graphs are compatible with a covariance matrix, not which graph generated the data.
- The finite-tie part of the width term is classical. Searches for earlier proofs of the main results found none, but a negative search is not a claim of first discovery.
- This is AI-generated research with AI-assisted checking. No human has peer reviewed the papers, and no proof has been checked by a proof assistant.

**How to read the collection.** Start with [collection.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/releases/download/v0.1.0-candidate/scientific-inference-limits-evidence-measurement-0.1.0-candidate.pdf), the 207-page bound volume. It opens with a nine-page reading guide for non-specialists, then the twelve papers in three parts, with bookmarks and links between papers. The guide offers three reading routes:

- **Short route (about an hour):** the guide; the opening example of Paper 1; the opening of Paper 5; the abstract and Section 3 of Paper 8.
- **Statistical route (sequential testing and e-values):** Papers 1, 2, 9, 10, 11 and 12, with Paper 9 as the hub.
- **Philosophical and measurement route (learning, revision, certification, instruments):** Papers 5, 6, 7, 8, 3 and 4.

Each paper is also available as a separate PDF (listed under "What is in the evidence package" below). The review record says what was checked, and one command reruns every computational check.

## Summary for specialists

Fix an alternative $Q$ and a family of i.i.d. rivals. A valid bet is a nonnegative payoff with mean at most one under every rival; its value is its expected log payoff under $Q$. Let $a_n$ be the best value on $n$ observations and $d^{*} = \sup_n a_n/n$ the optimal (bipolar) evidence rate. With error probability $e^{-L}$ the leading stopping cost is $L/d^{*}$.

- **Paper 1, Theorems 1 and 3.** On arbitrary measurable spaces, $d^{*}$ equals the divergence from $Q$ to the closest subprobability whose independent powers obey every finite-sample bound of the rivals; equivalently, the lower semicontinuous envelope of the usual divergence in the topology generated by finite experiments. This answers the formula and continuity parts of Open Question 7.2 of Degenne and Serré.
- **Paper 2, Theorem 5 and Proposition 6A.** One-observation bets attain the rate ($a_n = nK$) for constraint families generated by a countable subfamily, including two-sided sub-Gaussian nulls.
- **Paper 3.** An unbounded hierarchy: the first useful test can need $d+1$ observations; the exact set of attainable stopping-time distributions (optimal mean $766/75$ in Example 4.2); instruments limited to $k$ raw values lose rate, with a strict gap only when $d \ge 2$.
- **Papers 4 to 8.** Exact least worst-case expected revisions for finite questions (Paper 5, Theorem 2), with value $p(p-1)/2$ for sparsest Gaussian causal graphs (Theorem 4); revision profiles under limited instruments (Paper 4); the settling-speed and revision trade-off (Paper 6); comparison of experiments by report sequences (Paper 7); always-valid confidence lists (Paper 8).
- **Paper 9.** The fixed-sample evidence curve $a_n$ predicts the optimal expected stopping time to $o(\sqrt{L})$ under compactness and a variance condition; one procedure is within $O(\log L)$ observations of optimal, and that order is exact for it.
- **Papers 11 and 12.** Under a uniform central limit theorem for bounded scores the next term is $w_0\sqrt{L}/d^{3/2}$, where $w_0$ is the expected maximum of a Gaussian process over the closest rivals, and $w_0 = 0$ exactly when the closest rival is unique (Paper 11, Theorem 7.1). For Gaussian sequence models the width gives the exact square-root term (Paper 12, Theorem 3.1), with an exact critical coefficient and a two-width bracket (Theorems 7.2 to 7.4, Proposition 7.5).
- **Papers 10 to 12, one construction.** Without regularity there is no universal sublinear bound on the second-order term. Papers 10, 11 and 12 show this with variants of one diagonal construction, which has classical antecedents (Paninski 2008; Devroye 1983); it is one contribution, not three.

## Technical account

**One structure behind the twelve papers.** Think of a finite experiment as the expected value of a bounded statistic computed on a fixed number of observations. Two laws are close if every finite list of such experiments gives nearly the same values; this defines the information topology. Evidence against a set of rivals grows at a positive rate exactly when the true law lies outside their closure in this topology. Chains of such closures force revisions. The speed of evidence, the cost of stopping and the number of revisions can all be read from this one structure.

**Why the natural guess fails.** In the opening example of Paper 1, every rival makes some outcome impossible, so each rival on its own is easy to reject; yet the evidence against all of them together grows only at rate $\log 2$ per observation. A single test must hedge across the rivals, and the exact rate is set by the closest subprobability that every rival's finite-sample bounds allow, not by the closest rival.

**Counting changes of mind.** Part II treats questions that cannot be certified in finite time. A procedure reports an answer after each observation; it succeeds if the answer is eventually always correct, and its cost is how many times the answer changes. Paper 5 computes the least worst-case expected number of changes exactly, by a recursion over chains of closures in the information topology. For sparsest causal graphs on $p$ Gaussian variables the value is $p(p-1)/2$; the infimum is approached by learners that make extra revisions ever rarer, but no learner attains it.

**The term after the leading one.** Part III asks how far the optimal stopping time sits from $L/d$. Paper 9 shows that the answer is governed by a single deterministic curve, the best expected log evidence at each fixed sample size. When many rivals are nearly as close as the closest one, the evidence against them fluctuates like the maximum of a Gaussian process, and that maximum, a Gaussian width, sets the square-root term. When the scores are not regular enough for a uniform central limit theorem, the shared diagonal construction makes the second-order term as slow as one likes.

## Evidence, assurance and limitations

**Evidence.** Every claim on this page is a theorem with a written proof in the paper named. As a safeguard, every finite or computable claim (worked examples, constants, identities, small exact cases and figure data) is recomputed by code written separately from the papers, mostly in exact rational arithmetic or high-precision floating point. The four figures are regenerated from their scripts. No finite computation establishes an asymptotic theorem.

**Assurance.** Each paper received one multi-perspective AI review (Claude), and the load-bearing proofs, together with every proof added or rewritten in revision, were audited step by step by a second AI system (Codex). Where an audit found a defect, the text was corrected and audited again. All citations between papers were checked against the statements they cite, before and after revision. The publisher reran every check from a fresh copy before release. This is AI-assisted checking, not human peer review, and not independent reproduction. The research, the proofs, the code and the drafting were produced with AI language models.

**Limitations.**

- Existence results, mostly non-constructive; no running-time bounds.
- Asymptotic in the error level; idealised i.i.d. data; Paper 12 reads an infinite Gaussian row per observation.
- Compatibility with a covariance matrix, not causal discovery.
- Some questions stay open, for example a general bounded-overhead e-process under the hypotheses of Paper 9, Theorem 2, and the edge-edit cost of sparsest-graph reporting for three variables.
- The simulators of Paper 5 and Paper 7 were checked analytically and on small cases, not run at scale; the Monte Carlo checks in Paper 12 use fixed seeds.

## Relationship to earlier work

Degenne and Serré (2026) identified the bipolar rate as the first-order constant of sequential testing and posed the open questions that Papers 1, 9 and 12 take up: a single-letter formula for the rate, when the usual divergence is correct, and what the next term of the stopping cost is. Their Theorem 4.3 is the easy half of Paper 1's formula, and their coset null is the degree-two case of Paper 3. The calibration device behind the stopping procedure of Paper 9 is established (Ramdas and Wang; Degenne and Serré; Waudby-Smith, Sandoval and Jordan); Paper 9's contribution is the bound relative to the evidence curve. The Gaussian maximum for finitely many tied rivals is classical (Dragalin, Tartakovsky and Veeravalli; Fellouris and Tartakovsky; Liu and Song). The arbitrarily slow examples follow a diagonal construction with antecedents in Paninski (2008) and Devroye (1983). The revision results build on mind-change and topological learning theory (Genin and Kelly; Kelly; Luo and Schulte), and the settling trade-off on the error-exponent work of Hoeffding and Blahut. Each paper credits its own antecedents in detail.

A related Evidence Press release, [exact calibration for Gaussian null families](https://evidencepress.org/releases/exact-calibration-gaussian-null-families/), computes exact e-power for finite equally spaced Gaussian nulls. It is adjacent in topic but proves no rate, stopping-time or width result, and the papers do not cite it.

## Who should care, and why

| Who | Use | Caution |
|---|---|---|
| Statisticians (sequential tests, e-values) | What any always-valid procedure can achieve in idealised models | Existence results, no algorithms |
| Philosophers of science, learning theorists | Exact counts of unavoidable revisions | Idealised i.i.d. data |
| Causal-inference researchers | Lower bounds on revisions and confidence lists for Gaussian graphs | Not causal discovery |

## Why the problem matters

Sequential tests decide when a trial stops, when an online experiment ships and when a production line is halted. Their cost is counted in observations: patients, users, items. The leading term of that cost is known in many settings, but the next term can be much larger than the leading term suggests, and the papers show when it is governed by a computable width and when nothing general can be said. For questions that data can never certify, such as whether a dependence is exactly zero, the papers replace the impossible demand for certainty with an exact price in changes of mind.

## How to inspect or reproduce the recorded checks

From the unpacked archive:

```sh
uv run --no-project --python 3.12 \
  --with numpy --with scipy \
  --with sympy --with mpmath \
  --with matplotlib==3.10.8 \
  python -B code/verify.py
```

Any Python 3.10 or later with NumPy, SymPy and mpmath runs the checks; the figure step also needs SciPy and Matplotlib. The runner copies the code to a temporary folder, runs each script single-threaded, compares its output with the recorded output (text exactly, numbers to a relative tolerance of one part in a million) and, with Matplotlib 3.10.8, compares the regenerated figures byte for byte apart from their dates. The full run takes about 28 minutes on an Apple-silicon Mac. The release replay ran it from a fresh copy and every step passed. GitHub CI reruns the quick exact checks on Linux on every push and the full suite as a separate job. `bash code/build/build_pdfs.sh OUTDIR` rebuilds every PDF and checks every link.

## The most valuable next projects

- Find a general bounded-overhead e-process under the hypotheses of Paper 9, Theorem 2, or show that none exists.
- Turn the existence constructions into computable procedures with running-time bounds, starting with the Gaussian sequence models of Paper 12.
- Compute the edge-edit cost of sparsest-graph reporting for three variables.
- Decide whether the inequality between revision depth and expected revisions in Paper 5 is strict without a countable base.

## What is in the evidence package

- `collection.pdf`: the bound volume (reading guide and twelve papers, 207 pages).
- `papers/`: the same thirteen documents as separate PDFs:
  - [guide.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/guide.pdf): the reading guide.
  - Part I, how fast evidence can accumulate: 1 [information.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/information.pdf), 2 [constraints.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/constraints.pdf), 3 [degree.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/degree.pdf), 4 [resolution.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/resolution.pdf).
  - Part II, how often a conclusion must change: 5 [revisions.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/revisions.pdf), 6 [settling.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/settling.pdf), 7 [games.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/games.pdf), 8 [causal.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/causal.pdf).
  - Part III, the cost beyond the leading term: 9 [inverse.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/inverse.pdf), 10 [slow.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/slow.pdf), 11 [empirical.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/empirical.pdf), 12 [gaussian.pdf](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/papers/gaussian.pdf).
- `sources/`: the LaTeX sources and the four figures.
- `code/`: every check script with its recorded output, the figure scripts, the runner `code/verify.py` and the PDF build tools.
- [REVIEW.md](https://github.com/ipitchford/scientific-inference-limits-evidence-measurement/blob/v0.1.0-candidate/REVIEW.md): what was checked, which objections were raised and how each was handled, and what was not checked.
- `README.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `CITATION.cff`, licences and `SHA256SUMS`.
