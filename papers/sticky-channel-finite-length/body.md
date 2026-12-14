## Summary

**The picture.** Imagine writing a message as a string of letters through a device that sometimes repeats a letter: a run `AAA` may arrive as `AAAA`. The letters and their order arrive intact; only the lengths of runs can grow. DNA synthesis and sequencing make errors of this kind in long runs of one base, and clocks that measure pulse lengths make similar ones. Channels like this are called *sticky channels*. Their *capacity*, the best number of bits per written letter for very long messages, is known in several cases (Mitzenmacher; Bouette, Pearson, Con and Ribeiro; Metya and Mukherjee; Kovačević; and the companion release [Sticky channels with a run-length cap](/releases/sticky-channel-run-cap/)).

**The question.** Engineers do not send endless messages. They work with blocks of a few hundred or a few thousand letters and accept a fixed error rate, say one block in a thousand. How far below capacity must such blocks stay? Put precisely: with n written letters and a tolerated block error probability ε, how many messages M*(n, ε) can a code carry?

**What this release shows.**

> **The usual square-root rule, and the numbers for it.** For ordinary noisy channels the shortfall below capacity grows like √n, scaled by a number called the *dispersion*. The paper proves this rule for any law of run stretching that acts independently on runs (Theorem 3.1, Corollary 3.4) and tabulates the dispersion (Table 4). For example, when each run is lengthened by one letter with probability 0.1, binary blocks of about 1,300 letters (1,280 in the table) reach 95% of capacity at error 10⁻³, according to the normal approximation.

> **A middle band where the rule fails.** For the binary channel that adds one copy to a run with probability p, capacity is flat at log₂ φ ≈ 0.694 bits per letter for p between φ⁻² ≈ 0.382 and 1/2 (φ is the golden ratio). Inside that band, a very simple code that only uses runs of odd length, and never makes an error, is already within a constant factor of the best possible code at every error level (Theorem 6.1). There is no √n back-off at all. At the edges of the band, run lengths that the long-message optimum never uses come back and give small but definite gains, of order √n, n^(1/4) or exp(Θ(n^(1/3))) in the number of messages (Theorems 6.1–6.2, Table 3). Off the band the usual expansion holds (Theorem 6.4).

> **A constant for a class of ordinary channels.** The same mechanism explains the *exotic* channels identified by Polyanskiy, Poor and Verdú in 2010, ordinary memoryless channels whose finite-length behaviour was known only up to its order of growth, n^(1/3). The paper gives the exact constant for every such channel, through a small quadratic programme, and the next logarithmic term (Theorem 4.2). For Polyanskiy's example channel the constant is about 4.4 times the one reached by the input direction used in the original lower-bound construction (Proposition 4.3).

> **A threshold case, stated honestly.** When each letter is repeated a geometric number of times exactly at the point where the error-free capacity equals the ordinary capacity, the correction above the median error grows like log n / log log n (Theorem 5.1). At practical lengths this term is only 1.44 to 5.54 nats, comparable with unquantified constants, and the simple asymptote overstates it by 14 to 42 per cent. An explicit code with exactly computed error bounds says more: at n = 1000 it carries at least 1.0116917, 1.2329661, 4.5536295 and 37.18 times as many messages as the best error-free code, at maximum errors of 1%, 10%, 50% and 90% (Proposition 5.2).

| p | C (bits); V (bits²) | Letters for 90% / 95% of C |
|---|---|---|
| 0.05 | 0.883977; 0.252 | 310 / 1230 |
| 0.1 | 0.819414; 0.2252 | 320 / 1280 |
| 0.2 | 0.741511; 0.1107 | 190 / 770 |
| 0.3 | 0.703451; 0.02468 | under 50 / 190 |
| 0.6 | 0.705116; 0.09793 | 190 / 750 |
| 0.75 | 0.758192; 0.2698 | 450 / 1790 |
| 0.9 | 0.863552; 0.3692 | 470 / 1890 |

Binary rows of Table 4 of the paper: p is the stretching probability, C the capacity in bits per letter, V the dispersion in bits² per letter, and the last column the block lengths at which the rate reaches 90% and 95% of capacity at block error 10⁻³. The block lengths come from the normal approximation nC − |z|√(nV) and are indicative, not bounds. Between p ≈ 0.382 and 1/2 the dispersion is zero and the error-free odd-run code applies instead.

**What is not settled.** Everything concerns mathematical models: runs are stretched independently and are never shortened, merged or deleted, and letters are never substituted. No claim is made that any DNA store, sequencer or timing device follows them. The constants hidden in the O(1) terms are not quantified, the Bernoulli results are proved for binary alphabets only, and the block-length table rests on the normal approximation. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Runs of an input over an alphabet of size q are stretched independently: a run of length x becomes a run of the same symbol with length y ∼ W_x, and the receiver sees the run symbols, hence the number of runs, without error. Block length n counts input symbols (channel uses in Section 4). Logarithms are natural in statements; tables report bits.

- **Theorem 3.1, Corollary 3.4 (reduction and dispersion).** For any output law, $\log M^*(n,\varepsilon)$ equals $\max_P\{nR(P)+\Phi^{-1}(\varepsilon)\sqrt{nV(P)}\}$ up to $O(\log^2 n)$, over laws P on O(log n) run lengths, even when received lengths have infinite mean. Hence $\log M^*$ equals $nC+\Phi^{-1}(\varepsilon)\sqrt{nV_\varepsilon}+o(\sqrt n)$ with an explicit dispersion per input symbol.
- **Theorem 4.2 (exotic channels).** For every finite exotic DMC, uniformly for ½ ≤ ε ≤ 1 − δ, $\log M^*-nC$ equals $\tfrac32(z/2)^{4/3}(nS_W)^{1/3}$ plus $\tfrac12\log(nt_n)+O(1)$, where $S_W$ is the value of a finite quadratic programme; this gives ¼ log n at ε = ½ and ⅓ log n above. Below the median $M^*\asymp e^{nC}\min\{n^{1/4},(\tfrac12-\varepsilon)^{-1}\}$.
- **Proposition 4.3.** For Polyanskiy's example, $S_W=10.04829881795\ldots$ and the coefficient of $n^{1/3}$ at ε = 0.9 is 1.78812095509… nats; the input direction $e_5-e_4$ gives $S=0.121552\ldots$, a coefficient smaller by the factor 0.22956.
- **Theorem 5.1, Proposition 5.2 (geometric repetition at $d_\rho=0$).** Bounded correction below the median, log log n at the median and asymptotically $(z^2\sigma_\rho^2/2a)\log n/\log\log n$ above it; an explicit position code for q = 5, ρ = ½ with certified integer-arithmetic ratios to the zero-error optimum.
- **Theorems 6.1–6.4, Table 3 (binary Bernoulli channel, N = ∞).** On the plateau $[\varphi^{-2},\tfrac12]$, $M^*\asymp\varphi^n\min\{\sqrt n,(p-p_0)^{-1}\}$ near the left edge; near the right edge $M^*/\varphi^n$ is of the order of the smallest of $n^{1/4}$, $\Delta^{-1/2}$ and $(\tfrac12-\varepsilon)^{-1}$; above the median at p = ½ a cube-root term with log Λ_n = ⅓ log n; the coding law in a window of width $n^{-1/3}$ around p = ½, with threshold η* = 1.38423 and θ* = 3.55257 at ε = 1%; and $nC+z\sqrt{nV}+\tfrac12\log n+O(1)$ off the plateau.

## Technical account

**Why some run lengths matter only at finite length.** A run length that satisfies the capacity condition with equality but carries no mass in any optimal input is free at first order. A code may use it rarely and lose only a second-order amount of rate, yet each use adds randomness to the information density. When the optimum itself has zero spread, this extra spread is the only source of a correction. Balancing a quadratic loss against a linear gain in variance produces the unusual orders: cube roots, fourth roots and iterated logarithms.

**Exotic channels as the template.** Polyanskiy, Poor and Verdú found this balance for a small class of ordinary channels. Section 4 treats every exotic channel through one explicit quadratic programme (6) over output-space directions. The same function f appears in the converse (a tilted output law) and in the achievability (a perturbed input built from the Karush–Kuhn–Tucker multipliers), so the bounds meet.

**The plateau.** On the plateau the optimal law uses only odd lengths, and an odd run is received as x or x + 1, so the received length identifies the input: the odd-run code is error-free, and the number of compositions of n into odd parts is the Fibonacci number $F_n\asymp\varphi^n$. A single statistic T captures what even runs do, through the exact likelihood identity (11). At $p_0=\varphi^{-2}$ even runs are free and only add compositions; at p = ½ they are free on average but each adds a fair ± step to the score.

**What is inherited.** The capacity formulas are due to Mitzenmacher, Bouette et al., Metya and Mukherjee (including uniqueness of the optimal law) and Kovačević (the zero-error threshold). The exotic definition, the order n^(1/3) and an example attaining it are due to Polyanskiy, Poor and Verdú and to Polyanskiy's thesis; the ½ log n bound at the median to Tomamichel and Tan; the conditional variance device to Kostina and Verdú. Section 8 of the paper sets out exactly what is new.

## Evidence, assurance and limitations

- **Proofs.** All theorems are proved in Appendices A–D. They were read line by line in five internal AI-assisted readings (editorial, methodology, domain literature, practical perspective, adversarial) and in an independent audit of the four headline proof families. None reported a correctness problem. This is internal checking, not external peer review.
- **Constants.** Every closed-form constant was recomputed independently at 50 digits (`constants_check.py`): the odd-run law (mean √5, variance 4), the cube-root coefficient, the threshold η* by bisection, the likelihood identity exactly on 800 random input–output pairs, and the exotic quadratic programme by enumeration of active sets.
- **Certified code.** Proposition 5.2 is an exact integer computation (`geometric_code.py`), rounded down. It is the only certified finite-length statement in the paper.
- **Numbers.** Table 4 and Figure 1 (left) use the normal approximation and are indicative at short lengths.
- **Release replay.** The frozen package was replayed once from a fresh extraction with one thread: all four scripts reproduced their printed outputs and every file they write byte for byte, every script refused to run under `python -O`, and two deliberately altered copies were rejected. GitHub CI on Linux reran all four scripts with the same result.
- **Limits.** Models only; O(1) constants unquantified and growing worse near transitions; Bernoulli theorems for binary alphabets and unbounded runs; random-coding existence proofs without efficient encoders or decoders, except the odd-run and position codes; not formalised in a proof assistant.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance, from a larger draft on run-preserving channels whose capacity results form the companion release. Internal checking was AI-assisted: five independent readings (editorial, methodology, domain literature, practical perspective and adversarial), an independent audit of the four headline proof families that reproduced the main constants and the certified code ratios, recomputation of every closed-form constant at 50 digits, and a check of each load-bearing cited result against its source. No correctness problem was reported; the points raised led to fuller credit to earlier work, the comparison in Proposition 4.3, plainer statements of magnitude and expanded proof steps. `REVIEW.md` records them. None of this is peer review, and nothing is formalised in a proof assistant.

## Relationship to earlier work

This paper is the finite-length counterpart of the companion release [Sticky channels with a run-length cap](/releases/sticky-channel-run-cap/), which treats capacities under a cap on run length and the shape of the capacity curve. The two were developed from one draft and split so that neither repeats the other. A related release, [The fourth-order loss of independent-run inputs on the binary deletion channel](https://doi.org/10.5281/zenodo.25110392), concerns a different channel. A search of indexed literature and preprints in December 2026 found no earlier fixed-error results for sticky, duplication or repeat channels; that is the result of a limited search, not a guarantee.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Coding theorists working on synchronisation and DNA storage | A dispersion for stretched-run channels, and a classification of where the square-root rule fails | Models only; binary alphabets for the finer theorems |
| Information theorists studying third-order terms | The exact n^(1/3) constant and logarithmic terms for every exotic channel | Constants may depend on the channel; O(1) terms are not quantified |
| Storage and timing engineers | Rough block lengths needed to approach capacity, and the observation that an error-free odd-run code is near-best in a band of p | Table 4 uses the normal approximation; real errors include deletions and depend on run length |

## Why the problem matters

Capacity says what is possible with arbitrarily long blocks. Real systems use short blocks and a fixed error target, and the gap between the two decides how long a block must be. For channels that only stretch runs, the paper shows that the gap can follow the familiar square-root rule, or vanish almost entirely, depending on where the stretching probability lies.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub, then run, from its `data/` folder and with one thread:

```sh
uv run --no-project --python 3.12 --with mpmath==1.3.0 python3 -I ../code/constants_check.py > constants_check.txt
uv run --no-project --python 3.12 python3 -I ../code/geometric_code.py > geometric_code.txt
uv run --no-project --python 3.12 --with numpy==2.3.5 --with mpmath==1.3.0 python3 -I ../code/dispersion_table.py > dispersion_table.txt
MPLBACKEND=Agg uv run --no-project --python 3.12 --with numpy==2.3.5 --with mpmath==1.3.0 --with matplotlib==3.10.8 python3 -I ../code/figure.py > figure.txt
```

The four scripts take about 40 seconds in total and should reproduce the shipped files exactly (`git diff` in a clone shows no change). Do not use `python -O`: the assertions are the checks, and every script refuses to run without them. `SHA256SUMS` lists every file.

## The most valuable next projects

- Explicit constants for the O(1) terms, at least near the plateau edges, so that the finite-length statements become numerical bounds.
- The Bernoulli results for four-letter alphabets, where Table 4 shows zero dispersion on an interval of p.
- Models with deletions, merged runs or length-dependent stretching, closer to real homopolymer errors.
- Efficient codes that approach these limits at practical lengths.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (30 pages), with proofs in Appendices A–D and the computations in Appendix E.
- `code/`: the four scripts (MIT licence) and `data/`: their recorded outputs, Table 4 as generated, and Figure 1. Correction note: `data/figure_data.txt` labels three rates per curve "at n=100,1000,10000", but `figure.py` evaluates them at the plotted grid points n = 101, 1016 and 10000. The paper does not quote these rates, and no stated result depends on them.
- `REVIEW.md`: how the paper was checked and how points raised were resolved, without scores.
- `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff` and `SHA256SUMS`: a machine-oriented map, the literature and limitation records, the release replay, the environment and the hashes.
