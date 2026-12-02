## Summary

Causal-set theory is one approach to quantum gravity. It treats spacetime as a discrete set of events, ordered by
which events can influence which. In the simplest dynamical models, the classical sequential growth models of Rideout
and Sorkin, the universe grows one event at a time: each new event chooses which earlier events lie in its past, at
random, with probabilities set by an infinite list of numbers called couplings. The best-known choice, **transitive
percolation**, has a single number $p$: each earlier event is chosen independently with probability $p$.

Some histories pass through a **post**: an event that every earlier event precedes and every later event follows. The
universe squeezes through a single event and re-expands, a toy model of a cosmic bounce. After a post with $n$
ancestors the new era grows again under the same rule, but with **renormalised couplings** that depend on how many
events came before. Martín, O'Connor, Rideout and Sorkin (Physical Review D, 2001) showed that these renormalised
couplings need not settle down as $n$ grows. They conjectured that the couplings nevertheless look like those of
percolation for almost every possible number of ancestors. Surya's 2019 review still recorded this as a conjecture,
and Dowker's 2025 lectures list related questions about posts and self-tuning dynamics as open.

This release proves the conjecture in a sharp form and goes further:

> **After a cosmic bounce, growth looks like percolation except at a logarithmically rare set of epochs.**

- **The conjecture is true, with the exact rate.** Out of the first $N$ possible ancestor counts, at most a
  logarithmic number, $O(\log N)$, are exceptional for any fixed test. This cannot be improved: a model with all
  couplings positive really has that many exceptions.
- **Whole histories, whatever the couplings.** Summed over the first $N$ ancestor counts, the error in describing the
  first $H$ births of a new era by percolation is at most $27H^3[1 + \log(N + H)]$, with the same constant for every
  coupling sequence.
- **Real bounces, not just possible ones.** In any single run of the growth process, only a handful of the posts that
  actually occur can be exceptional.
- **The exceptions can be seen.** In one model, the stretch between two consecutive posts, at specified exceptional
  posts, is a four-event diamond 15.44% of the time. No percolation law, and no mixture of them, gets above 8.192%.
  Other models approach the absolute ceiling of 1/2.
- **Quantum growth.** When the couplings are complex amplitudes, the amplitudes still extend to infinite histories even
  if the coupling phases wind for ever; the whole future after a late post approaches percolation; and interference can
  cancel the amplitude of a unique beginning at any chosen step.

## Summary for specialists

Classical sequential growth (CSG) with couplings $t_0 = 1$, $t_k \ge 0$ and $t_1 > 0$. After a post with $n$
ancestors the era is again CSG with couplings $T_i(n) = \sum_{j=0}^{n} \binom{n}{j} t_{i+j}$, the $n$-th iterate of
the map $(\mathcal{R}t)_i = t_i + t_{i+1}$ of Martín, O'Connor, Rideout and Sorkin (MORS). Percolation $t_k = r^k$ is
a line of fixed points up to scale. Write $h_i(n) = T_{i+1}(n)/T_i(n+1) \in [0, 1]$ for the compact ratios.

- **Theorem 3.1 (exceptional count).** For every admissible input and every fixed $m$, the spreads
  $w_m(n) = \max_{i \le m} h_i(n) - \min_{i \le m} h_i(n)$ satisfy $\sum_{n<N} w_m(n) = O(\log N)$. Hence at most
  $O(\log N)$ of the ancestor counts $n < N$ fail the test of the MORS conjecture, which is therefore true.
- **Theorem 6.1 (sharpness).** A strictly positive input has $r_1(n) \to 19/7$, $r_2(n) \to 63/19$ and
  $h_2(n) - h_1(n) \to 20/533$ along $n = 3 \cdot 2^j - 3$, so the logarithmic order is attained.
- **Theorem 4.6 (growing windows).** Let $P_{n,H}$ be the law of the first $H$ births after a post with $n$ ancestors
  and $Q_{p,H}$ originary percolation with parameter $p$. For every admissible input, all $N \ge 1$ and $H \ge 2$,

  $$\begin{aligned} &\sum_{n<N} d_{\mathrm{TV}}\bigl(P_{n,H},\, Q_{h_1(n),H}\bigr) \\ &\qquad \le 27H^3\bigl[1 + \log(N+H)\bigr]. \end{aligned}$$

  The mean error over $n < N$ vanishes when $H = o\bigl((N/\log N)^{1/3}\bigr)$.
- **Corollary 5.1 and Proposition 5.2 (realised posts).** In any realisation, at most $27H^3[1 + \log(N+H)]/\eta$ of
  the posts with fewer than $N$ ancestors have history law more than $\eta$ from percolation. If
  $t_{k+1} \ge a\, t_k$ for some $a > 0$, a positive fraction of any deterministic sequence of indices are posts almost
  surely.
- **Corollary 6.2 and Proposition 6.3 (observable exceptions).** In one strictly positive model the fraction of
  specified realised posts followed by a four-element diamond interval converges almost surely to
  $\theta = 0.154442318074\ldots$, while every percolation law and every mixture gives at most
  $p^4(1-p) \le 256/3125 = 8.192\%$ (at $p = 4/5$). Other inputs push the frequency arbitrarily close to $1/2$.
- **Section 7 (complex growth).** For couplings with geometric moduli and nonzero normalisers, a finite phase-energy
  condition gives an amplitude measure on infinite histories, absolutely continuous with respect to percolation, even
  when the phases wind indefinitely (Theorem 7.2). The amplitude law of the whole future of a late post approaches
  originary percolation in variation. For every $d \ge 2$ there is a model with all couplings nonzero in which the
  unique-origin (originary) event has amplitude zero, cancelling only at birth $d$ (Proposition 7.3).
- **Supplement S1.** An explicit model with infinitely many posts of vanishing density whose effective percolation
  parameter decreases to zero.

## Technical account

The proof rests on one change of viewpoint. Fix $i$ and give every binary string of length $L$ the weight
$t_{i+K}$, where $K$ is its number of ones. Normalising gives an exchangeable law on $L$ bits, and summing over all
but the first two bits shows that the renormalised couplings are conditional probabilities of those two bits
(Lemma 2.1).

Two facts then follow. The covariance of the two bits equals the difference between neighbouring compact ratios, and
a variance cannot be negative, so that difference cannot be very negative; this lower bound is equivalent to a lemma
of Brightwell and Georgiou on the expected number of earlier events a newborn chooses. Total probability turns the
same difference into an exact step of $\log h_i$, and $h_i$ is a probability between 0 and 1. A quantity trapped in
$[0, 1]$ cannot keep rising, and its falls are bounded by a harmonic series, so the total spread over the first $N$
ancestor counts is at most logarithmic in $N$. This exact telescoping identity is the new step; the monotone-mean
inequality is Brightwell and Georgiou's.

The window theorem uses the same exchangeable law with one element marked, a bound on the total variation of the
first coordinate (Lemma 4.4) and two estimates for sampling from a finite population. The observable exceptions come
from inputs built from powers of two and of eight, where the renormalised couplings alternate between two shapes; the
diamond frequency is an explicit infinite product whose value the release encloses in an interval narrower than
$6.7 \times 10^{-20}$. The complex results control the amplitudes by their absolute values and a phase-energy sum.

## Evidence, assurance and limitations

- **Proofs.** Every universal and asymptotic statement rests on written proofs in the paper and Supplement S1.
- **Exact checks.** Six Python programs check the finite ingredients in exact rational arithmetic, apart from the
  winding-phase amplitude (multiple precision, two precisions that agree) and the logarithmic bounds in the window
  check (floating point). They check the exchangeable identities on 40,190 cases, the drift identity, the Pascal
  inequalities (10,509 checks), the population-variance and marked-sampling laws, the sharp limits 19/7 and 63/19,
  the four-element value 574/4653 against the percolation ceiling 3/25, the enclosure
  $0.1544423180749142 < \theta < 0.1544423180749143$, the one-birth and summed window bounds on eleven test inputs
  and 54 large-$n$ cases, the spiked witness approaching 16/75, and the complex transition amplitudes on all 357
  histories of five labelled elements. The checks test algebra, constants and indexing; they do not prove the
  asymptotic statements.
- **Assurance.** Internal AI-assisted review only: a five-role Claude review panel; an AI-assisted adversarial review
  of the original drafts and a later audit of the new and rewritten proofs by Codex (gpt-6-astra); one revision round
  with extensions; a re-review and proof audit that included an independent exact attack on the window theorem (412
  inputs, no violation); and clean replays with negative controls. This is not external peer review, independent
  reproduction or formal verification.
- **Limits.**
  - The effective percolation parameter need not converge. The theorems prove closeness to the percolation family,
    not convergence to one member of it, and MORS's own example wanders for ever.
  - The window exponent 3 is sufficient; it is not known to be optimal.
  - The positive frequency of posts among a prescribed sequence of indices needs a lower bound on coupling ratios.
  - The 15.44% and 1/2 models are constructed witnesses, not typical cases.
  - Classical sequential growth is a precursor model: its continuum limits are not like Minkowski space. Nothing here
    is an observational prediction.
  - Unrefereed candidate.

## Relationship to earlier work

Martín, O'Connor, Rideout and Sorkin posed the problem, introduced the renormalisation map, proved convergence when
$t_k^{1/k}$ has a limit and built the oscillating example; this release proves their conjecture with a sharp rate. The
monotone-mean inequality is Lemma 5.1 of Brightwell and Georgiou; the telescoping identity that turns it into a
logarithmic budget is new here. The post density used for realised posts is due to Alon, Bollobás, Brightwell and
Janson. For complex growth, Surya and Zalel gave the extension criterion and families with eventually constant phases,
and expected that phase cancellation could preclude a unique origin (their condition is printed as $q_1 \ne 0$; the
paper reads it as $t_1 \ne 0$ and says so); Proposition 7.3 confirms that expectation by construction. Dowker, Johnston
and Surya showed that complex percolation itself does not extend, which the winding-phase models here contrast with.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on causal-set dynamics | Settles the MORS density conjecture with the sharp $O(\log N)$ rate; a coupling-uniform bound for whole histories after a post | Closeness to the percolation family, not convergence to one parameter |
| Researchers on cyclic causal-set cosmology | The diamond-between-posts frequency as a concrete test that separates a model from every percolation law | The 15.44% and 1/2 models are constructed witnesses; no observational prediction |
| Researchers on quantum (complex) sequential growth | The phase-energy criterion for extension with winding phases; an explicit preclusion of a unique origin | Requires geometric coupling moduli and nonzero normalisers |
| Probabilists working on random partial orders and exchangeability | An exchangeable-law reading of the renormalisation map and a telescoping budget for a positive linear iteration | The window exponent is not known to be optimal |

## Why the problem matters

In cyclic causal-set cosmologies the universe passes through many bounces, and each era is governed by couplings
renormalised by everything that came before. Martín, O'Connor, Rideout and Sorkin hoped that this cosmic
renormalisation would drive the dynamics towards the one-parameter percolation family, so that late eras would look
generic whatever the starting couplings. Their own example showed that the couplings can oscillate for ever. The
question of how rare such departures are has been open since 2001; this release answers it exactly and shows which
departures remain visible in a single history. The problem is also a clean question about a positive linear iteration
whose orbits need not converge.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or the GitHub release and check `MANIFEST.sha256`.
2. From `code/`, with uv, define
   `W() { uv run --python 3.12 --with mpmath==1.3.0 --with matplotlib==3.10.8 --with numpy==2.3.5 python3 -I -O "$@"; }`
   and run `W window_check.py`, `W check_cosmic.py`, `W diamond.py`, `W reproduce.py`, `W independent.py` and
   `W audit_checks.py`, saving each output to a new file (the README lists the exact commands). Every script exits
   non-zero on any failed check, also under `-O`.
3. Compare each new output with the shipped file in `results/` using `tools/compare_outputs.py SHIPPED NEW` (byte for
   byte; a declared $10^{-9}$ relative tolerance applies only to rounded floating-point columns). GitHub CI repeats
   this on Linux and runs three negative controls.
4. Read the proofs in the paper and Supplement S1; `AI_INDEX.md` maps each claim to its location and its check.

## The most valuable next projects

1. Find the optimal exponent of $H$ in the window bound: the proof gives 3, and some growth in $N$ is unavoidable.
2. Describe the posts that actually occur without a lower bound on coupling ratios, for example under the mean-size
   condition attributed to Brightwell, or find an input whose realised posts are eventually all exceptional.
3. Find a necessary and sufficient phase condition for complex growth with geometric moduli to extend to infinite
   histories, between finite phase energy and the non-extension of complex percolation.

## What is in the evidence package

- The paper (LaTeX source and PDF, 21 pages, with the release DOI on the title page) and its two figures.
- Supplement S1: a model with infinitely many posts of vanishing density.
- Six Python programs (`code/`), their recorded outputs (`results/`), pinned requirements and
  `tools/compare_outputs.py`.
- `AI_INDEX.md`, `REVIEW_SUMMARY.md`, `PRIOR_ART.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`,
  `refs.bib`, `CITATION.cff`, `LICENSE.md` and `MANIFEST.sha256`; CI in `.github/workflows/replay.yml`.
