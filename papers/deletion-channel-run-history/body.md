## Summary

**The picture.** A sender transmits a long string of bits. On the way, each bit is lost independently with a small probability d, and the survivors arrive in order with no gaps marked. The receiver sees a shorter string and does not know which bits went missing. This is the *binary deletion channel*. It models synchronisation errors in communication links and in DNA data storage, where symbols drop out without trace. The *capacity* is the highest rate, in information per transmitted bit, at which data can be sent reliably. For channels that flip or erase bits, Shannon's formula gives the capacity directly. For deletions there is no formula: one deletion shifts every later bit, and the exact capacity is unknown at every deletion rate between 0 and 1.

A *run* is a block of equal bits, such as the `000` in `1000110`. Losing one bit from a run of three leaves a run of two, and the receiver cannot tell which of the three was lost. Losing a lone bit between two runs of zeros merges them into one longer run. So the natural way to design inputs for this channel is run by run: choose the length of each run, then switch symbol.

![A twelve-bit input with runs of lengths 2, 3, 1, 1, 3, 2; two bits are crossed out, and the receiver sees the ten surviving bits in order](/assets/figures/deletion-channel-run-history-channel.png "Figure 1 of the paper. Deleting a bit inside the run of three leaves three equally good explanations of the output; deleting the lone 1 merges two runs of zeros into one run of four.")

**The question.** In 2013 Kanoria and Montanari worked out the capacity for small d up to terms of order d². They showed that a source, here called X†, which sends runs with independent lengths drawn from a slightly tilted geometric law, is optimal to that order. They then conjectured that X† falls short of capacity by an amount of exact order d⁴ (Conjecture VI.4, IEEE Transactions on Information Theory 59(10), 2013, p. 6214). They also noted (p. 6193) that they had not ruled out that some source with independent run lengths achieves capacity for all small d. In other words: must an optimal input remember anything about its earlier runs?

**What this release proposes.** Rates below are in nats per input bit; divide by ln 2 ≈ 0.693 for bits.

> **A proposed proof of Conjecture VI.4, with its constant.** The capacity exceeds the rate of X† by K d⁴ plus terms of order d⁵, with K ≈ 19.525 nats (28.2 bits) per input bit. The upper bound on capacity holds for every input, not only for inputs close to fair coin flips. The best source with independent run lengths does better than X† but still loses K₀ d⁴ with K₀ ≈ 0.0889 nats, about 0.46% of K. So an optimal input must make its run lengths depend on one another.

- **Capacity as a pressure.** Capacity plus the binary entropy of d equals (1 − d) times the *pressure* of an explicit function of short stretches of the received bits, up to an error that shrinks exponentially as those stretches grow. Pressure is a standard quantity from statistical mechanics: the best achievable balance of entropy and reward. A consequence is that, apart from an explicit d ln d term, the capacity has an expansion in powers of d to every fixed order. The release does not claim that the series converges.
- **Order matters.** Two 36-bit words, built from the same runs placed in a different order, must receive different probabilities at order d² from any input within o(d⁴) of capacity. A source with independent run lengths always gives them equal probability, so it cannot be optimal at order d⁴.
- **The price of memory.** A source that remembers its last k run lengths loses K_k d⁴, where K_k is an explicit conditional variance. The values fall quickly at first: K₀ ≈ 0.0889, K₁ ≈ 0.0268 and K₂ ≈ 0.0050 nats. For large k, K_k ~ 2·2^(−k)/k² (Theorem 6). That asymptotic form is approached slowly; at k = 8 it overstates K_k by a factor of about 4.2 (Remark 9.5).
- **How much memory is enough.** To push the loss down to order d⁶, a source needs about 2 log₂(1/d) − 2 log₂ log₂(1/d) remembered run lengths, up to an additive constant that is not explicit. The leading terms give about 8, 13 and 31 lengths at d = 10⁻², 10⁻³ and 10⁻⁶. An explicit run-ending rule meets this bound. It needs only the length of the last run of two or more equal bits and the number of single-bit runs since then.

**What this does not claim.** Every result is a limit statement as d tends to zero. The constants in the error terms are not explicit, so no capacity bound at any fixed deletion rate follows, and the rule's window constant is not explicit either. Convergence of the capacity series, the cubic coefficient A₃ and a certified numerical cutoff for the rule remain open. The losses are tiny at practical rates: at d = 0.01 the leading loss of X† is about 3 × 10⁻⁷ bits per input bit, against a capacity of about 0.92 bits. The results describe the structure of optimal inputs; they are not a recipe for better practical codes.

## Summary for specialists

Write $\mathsf C(d)$ for the capacity, $b(d)=-d\ln d-(1-d)\ln(1-d)$, $I_d(X)$ for the information rate of a stationary input $X$, and $\mathsf C_{\rm run}(d)$ for the supremum over stationary alternating sources with independent, identically distributed run lengths of finite mean. The source $X^\dagger$ of Kanoria and Montanari has run law $p_k=2^{-k}(1+d(k\ln k-ak))$ with $a=\tfrac12\mathbb E[G\ln G]\approx0.893142$. Rates are in nats per input bit.

- **Theorem 1 (capacity as a pressure).** There are absolute constants and, for every large $R$, an explicit function $g_R$ of $2R$ consecutive output bits, analytic in $d$, with $|\mathsf C(d)+b(d)-(1-d)P(g_R)|\le Ce^{-cR}$ for $0<d\le c_0R^{-6}$, for every input law.
- **Theorem 2 (expansion).** $\mathsf C(d)+b(d)=\sum_{i\le j}\alpha_id^i+O_j(d^{j+1})$ for every fixed $j$. Convergence is not claimed.
- **Theorem 3 (proposed proof of Conjecture VI.4).** $\mathsf C(d)-I_d(X^\dagger)=Kd^4+O(d^5)$ and $\mathsf C-\mathsf C_{\rm run}=\Theta(d^4)$, with $K$ between $19.525151333012617611$ and $19.525151333012617612$.
- **Corollary 1.1.** Through order $d^3$, $\mathsf C+b$ and $I_d(X^\dagger)+b$ have the same expansion, so the cubic capacity coefficient $A_3$ is the cubic coefficient of the single source $X^\dagger$.
- **Theorem 4 (order matters).** With $\omega=(00100)^3$, $U=\omega\,101101\,\omega$ and $V=\omega\,101011\,\omega$, every sequence of inputs within $o(d^4)$ of capacity has $\Pr(U)-\Pr(V)=2^{-36}\ln\!\bigl(\tfrac{156250000}{600362847}\bigr)d^2+o(d^2)$, a negative coefficient, although $U$ and $V$ have the same runs symbol by symbol.
- **Theorem 5 (fixed memory).** For each fixed $k$, sources with $k$ remembered run lengths, and sources with $k$ hidden run-boundary states, lose $\Theta_k(d^4)$; the loss is $o(d^4)$ if and only if $k(d)\to\infty$.
- **Theorem 6 (price of $k$ lengths).** $\mathsf C-\mathsf C_{\mathcal M_k}=K_kd^4+o(d^4)$ with $0<K_k\le K_0<K$, $K_0\approx0.0888940$, and $K_k\sim2\cdot2^{-k}/k^2$.
- **Theorem 7 (uniform bound).** $|\sqrt{\Delta_k}-d^2\sqrt{K_k}|\le C_1d^3+C_1d(\log_2(1/d))^{B_1}d^2\sqrt{K_k}$ uniformly in $k$, so $\Delta_{k(d)}=O(d^6)$ if and only if $k(d)\ge2\log_2(1/d)-2\log_2\log_2(1/d)-O(1)$; an explicit run-ending rule attains the bound.

## Technical account

**Information as entropy plus a reward.** Mutual information through the channel splits into the entropy of the output and an *alignment reward*, an average of the logarithm of the number of ways the output can sit inside the input. The difficulty is that this reward depends on the whole input string.

**Localising for every input.** For a typical input, the reward at each position depends almost entirely on the next R input bits. Some inputs, however, produce highly structured stretches, long alternations for instance, where that fails. The proof shows that such stretches leave recognisable exceptional words in the output, and it charges their frequency to a loss of output entropy. This penalty is what lets the upper bound hold for every input rather than only for inputs near fair coin flips.

**A signed un-deletion.** The proof then moves the optimisation from the input side to the output side. An exact inverse of deletion, which is allowed to use negative weights, turns the input reward into an explicit output function g_R of 2R consecutive bits. The capacity is then at most (1 − d) times the pressure of g_R. The best output law for that pressure is a Markov law. Undoing deletion on it gives input weights that might be negative, and a block-reset argument shows that they are in fact positive, so the bound is attained (Theorem 1). Because g_R depends analytically on d and the error is exponentially small in R, capacity plus the binary entropy of d has an expansion in powers of d to every fixed order (Theorem 2).

**Comparing with the renewal source.** The output of X† is again a source with independent runs, close to the best law for a run-based function v_R. The difference g_R − v_R is a constant plus d² W_R, so the loss of X† is half the asymptotic variance of W_R, multiplied by d⁴. This gives K, which the paper evaluates by interval arithmetic to 18 decimal places.

**Two 36-bit words.** To show that the variance is positive without the full computation, the paper exhibits a pair of words with the same runs in a different order. Their middle sections are `101101` and `101011`, each flanked on both sides by three copies of `00100`. The centre of each `00100` stays put in every alignment when at most two bits are deleted, which pins the comparison down to a finite count. Their probabilities must differ by 2⁻³⁶Δd², where Δ = ln(2⁴·5¹⁰/(3⁶·7⁷)) ≈ −1.346 comes from an exact count of the traces each word leaves after one or two deletions. The asymptotic variance of the difference of their indicators is exactly 2⁻³⁵. Together these give an independent lower bound K ≥ 2⁻³⁸Δ² ≈ 6.6 × 10⁻¹² > 0.

![Two rows of 36 cells, U and V; dark cells are 1s; the outer flanks are identical, and the boxed interior holds the same runs 1, 0, 11, 0, 1 and 1, 0, 1, 0, 11 in different orders; arrows mark six anchor centres](/assets/figures/deletion-channel-run-history-witness.png "Figure 3 of the paper. Every independent-run source gives U and V equal probability, but any input within o(d⁴) of capacity gives V more probability than U by about 1.35 · 2⁻³⁶ d².")

**The price of a finite history.** The optimal correction to X† turns out to be a second-order change in the probability of ending the current run. A source that remembers k run lengths can reproduce the part of that correction its memory predicts, and K_k is half the mean square of the rest. The history that matters is the length L of the most recent run of two or more equal bits and the number t of single-bit runs since then. If any of the last k runs is long, the memory already knows both. Only when all k remembered runs are single bits, which happens with probability 2⁻ᵏ, is something missing, and what is missing varies less and less as k grows. That is where the 2⁻ᵏ/k² decay comes from. The uniform version (Theorem 7) controls the errors when k grows with 1/d and yields the run-ending rule, which reads at most the last 2R + 2 bits.

| Restriction on the source | Constant in nats (in bits) | Leading loss at d = 0.01 (bits) |
|---|---|---|
| The source X† of Kanoria and Montanari (K) | 19.525151333 (28.168839001) | 2.8 × 10⁻⁷ |
| Best independent runs (K₀) | 0.088893965 (0.128246882) | 1.3 × 10⁻⁹ |
| One previous length (K₁) | 0.026771653 (0.038623331) | 3.9 × 10⁻¹⁰ |
| Two previous lengths (K₂) | 0.004971489 (0.007172343) | 7.2 × 10⁻¹¹ |
| Three previous lengths (K₃) | 0.002025389 (0.002922019) | 2.9 × 10⁻¹¹ |
| Five previous lengths (K₅) | 0.000356822 (0.000514785) | 5.1 × 10⁻¹² |
| Eight previous lengths (K₈) | 0.000029174 (0.000042089) | 4.2 × 10⁻¹³ |

The last column is the leading term only; the error terms have no explicit constants, so it indicates scale and is not a bound (Table 6 of the paper).

## Evidence, assurance and limitations

**Evidence.** Each theorem has a written proof. Finite statements and numerical values were checked by programs, several written independently of the original proposal:

- the run decomposition behind the second-order reward, by exact enumeration of all 524,286 binary words of lengths 1 to 18, and on 300 random words of lengths 40 to 80;
- the witness value e^Δ = 156250000/600362847, recomputed from first principles, and the variance 2⁻³⁵, exactly;
- the signed inverse source on an example whose transition matrices have a negative entry (−0.0166): all input weights up to length 12 are positive, and thinning reproduces the output law on all 126 words of lengths 1 to 6 to within 2 × 10⁻¹⁶;
- the loss coefficients, by integer interval arithmetic to 18 decimal places and by an independent 40-digit recomputation; the same computation reproduces the second-order constants A₁ ≈ 1.15416377 and A₂ ≈ 1.67814594 of Kanoria and Montanari to all printed digits;
- a Monte Carlo estimate of K under fair bits, 19.68 ± 0.31 and 19.46 ± 0.34, consistent with K ≈ 19.525.

At release, every program was replayed once from a fresh copy (CPython 3.12, one thread, 258 seconds). All exact outputs matched the recorded files byte for byte, and two deliberate faults were rejected: a rearranged witness word and an altered digit of K. GitHub CI reruns every program except the three-minute exhaustive check on Linux.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The proofs were read by an AI reviewer and audited adversarially by a second AI model, one audit per headline claim, with every objection and its disposition recorded in `REVIEW.md`. This is internal checking: neither the reading nor the audits is **peer review**, and nothing is **formalised** in a proof assistant. The programs check finite identities and numbers; they do not check the analytic proofs. Theorem 7 is the longest and most delicate argument and the least independently checked.

**Limitations.**

- All results are asymptotic as d tends to zero. The constants are not explicit, so no capacity bound at any fixed d follows.
- Whether the capacity series converges, and its radius, are open.
- The cubic coefficient A₃ is not evaluated, and the coefficient of d⁴ in the capacity itself is not determined.
- The memory threshold has an additive constant that is not explicit, and there is no claim of a positive sixth-order loss above it.
- The asymptotic form 2·2^(−k)/k² approaches K_k slowly: it overstates K_k by factors of about 4.2, 2.4, 1.6 and 1.07 at k = 8, 16, 32 and 256 (Remark 9.5).

## Relationship to earlier work

The problem and the source X† are those of Kanoria and Montanari (2013; conference version 2010), and Kalai, Mitzenmacher and Sudan (2010) also obtained the first-order term. The capacity characterisation used throughout is Dobrushin's (1967), as stated in Theorem II.1 of Kanoria and Montanari.

Two public, AI-generated notes of 3 and 7 December 2026 in the Agentic Information Theory repository (folder attempts/deletion-channel-small-d-asymptotics/, revision 4b4561a2), both marked unverified there, contain parts of the argument. The note of 3 December gives the exponential localisation of the alignment reward for inputs close to fair coin flips, the output run law of a renewal source, and an expansion of the information rate of X† (not of the capacity) to every order. It also gives the renewal cylinder formulas and the coupling of random-length outputs used for the upper bound, and a one-sided cubic capacity bound, and it identifies the heavy-tail obstruction to a uniform converse. The note of 7 December claims the lower-bound direction of the conjecture and introduces the anchor `00100` used for the witness, and the mixed tilt–deletion coefficient behind the formula for γ; it leaves the matching converse and the role of dependence open. Other unverified notes in the same folder treat finite-block analyticity, the cubic coefficient of X†, divergence of its expansion, and a solvable model in which optimising run laws appears not to restore convergence; none treats the converse or dependence between runs. Section 1.6 of the paper states precisely what each note contains.

Khodaiemehr, Feng and Duman (2026) optimise independent run laws numerically for lower bounds; Lemma 5 of their paper is the parity rule behind the output run law. Papailiopoulos (2026) approximates the capacity at every deletion rate, with certified error below 0.0095 bits, by a computer-assisted method. Neither of these two works addresses the small-d coefficients. The alternating-segment counting behind the run decomposition is related to Singhvi, Sabary, Bar-Lev and Yaakobi (2025). The surveys of Mitzenmacher (2009) and of Cheraghchi and Ribeiro (2021) describe the wider field. The paper makes no priority claim.

**Status of the problem (note added 24 December 2026).** Since 24 December 2026 the problem collection AIM — Open Applied Problems (a GitHub repository; problem 137) has listed the exact capacity of the binary deletion channel as "solution claimed", citing a manuscript by Yutong Zhang and Yaoran Yang deposited on Hexagon on 14 December 2026, two days after this release. The manuscript states the capacity for every deletion probability as a uniformly convergent series of polynomials in the survival probability. It is not assessed here. This release does not determine the capacity; the manuscript's theorems do not address the expansion in powers of d whose convergence is left open here. [137 — Exact capacity of the binary deletion channel](https://github.com/MColbrook/AIM/blob/main/problems/137-binary-deletion-channel-capacity.md).

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Information theorists | Structure of optimal inputs at small d | Asymptotic only |
| DNA-storage and synchronisation coders | Calibrate run-length input designs | Losses tiny at practical d |
| Probabilists | Pressure method for a channel with memory | Not peer reviewed |

## Why the problem matters

The deletion channel is the simplest channel with synchronisation errors, and its capacity is one of the best-known open problems in information theory. Small deletion rates are where exact asymptotics are within reach, and Kanoria and Montanari's expansion set the reference point. Their conjecture states that the simple independent-run source falls short of capacity by exactly order d⁴, and they asked whether any independent-run source could reach capacity. A proposed proof of the conjecture, together with a precise price for each remembered run length, describes the structure an optimal input must have. The pressure representation also gives a general route from deletion statistics to output statistics that may carry over to related channels.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and only the standard library:

```sh
bash reproduce.sh
```

This takes about four minutes on one thread, with peak memory about 40 MB. It runs all twelve programs, writes their outputs to `code/replay-output/` (which must not exist beforehand), compares every exact output byte for byte with `evidence/`, and lets the two floating-point programs test their own tolerances. The run ends `ALL check STEPS COMPLETED`. If `python3` is not a working interpreter, set `PYTHON=<interpreter>`. GitHub CI reruns every program except the exhaustive check of words up to length 18.

## The most valuable next projects

- Make the constants explicit and certify a cutoff at d = 0.01, so that the results give capacity bounds at a fixed deletion rate.
- Decide whether the capacity series converges, and find its radius.
- Evaluate A₃, which by Corollary 1.1 is the cubic coefficient of the single source X†; this needs a three-deletion analogue of the run decomposition.
- Prove a positive sixth-order loss for memory above the threshold of Theorem 7.

## What is in the evidence package

| File | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (39 pages) |
| `code/reproduce.sh` | The runner for all checks |
| `code/check.py`, `code/factor.py` | Witness, finite localisation, signed inverse example; run decomposition up to length 12 |
| `code/coefficients.py` | Interval enclosures of K, K − K₀, K₀/K and K_k |
| `code/hazard.py`, `code/source.py` | The same coefficients from bit-level corrections; the run-ending rule (floating point) |
| `code/check_factorisation.py` | Run decomposition for all words of lengths 1 to 18 |
| `code/check_witness.py`, `code/check_vff.py` | Witness from first principles; its variance 2⁻³⁵ |
| `code/check_inverse.py` | Inverse source with negative entries |
| `code/check_series.py` | 40-digit coefficients and the constants A₁, A₂ |
| `code/check_montecarlo.py`, `code/check_envelopes.py` | Monte Carlo estimate of K; tail envelopes of Appendix A |
| `code/words.py` | Library of exact word computations |
| `evidence/` | Recorded outputs |
| `README.md`, `VERIFICATION.md`, `REVIEW.md`, `AI_INDEX.md` | Guides and assurance records |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay record, gate record, environment |
| `LICENSE.md`, `licences/`, `CITATION.cff`, `SHA256SUMS` | Licences, citation, digests |
