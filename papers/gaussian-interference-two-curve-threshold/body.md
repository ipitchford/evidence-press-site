## Summary

**The picture.** When two nearby radio links reuse the same frequencies, each receiver hears its own transmitter plus a weakened copy of the other link's signal. Information theorists model this as the *Gaussian interference channel*. The *capacity region* is the set of rate pairs that the two links can reach together with vanishing error, whatever code they use. Knowing it tells a designer what is impossible, not only what one scheme happens to achieve.

**Where this starts.** An Evidence Press release of 12 December 2026, [Capacity of real Gaussian interference channels at low interference](/releases/gaussian-interference-channel-capacity-low-interference/) ([doi:10.5281/zenodo.25135672](https://doi.org/10.5281/zenodo.25135672)), proved that, when each receiver hears the other transmitter at no more than one fifth of its noise power, the capacity region is exactly the hull of two simple Gaussian superposition curves. On the first curve one link sends a single private message and the other splits its power between a private layer and a public layer that both receivers decode; the second curve is the mirror image. That release left open how far this two-curve formula extends.

**What this release shows.** This paper answers the question when the cross-links are weak but the links are powerful, so that the interference arriving at each receiver can be comparable to the noise. Write *u* and *w* for the interference power received at the two receivers, measured in units of noise.

> **Theorem 1 (a sharp threshold).** For small cross gains, the two curves give the whole capacity region exactly when w(u/(1+u))² < 1 and u(w/(1+w))² < 1. When either inequality fails, even with equality, the two curves are not the region at any admissible gain: a Gaussian scheme in which the links alternate between a louder and a softer phase, keeping their average powers fixed, reaches a rate pair outside them. No code of any kind, Gaussian or not, beats the two curves below the threshold.

For two links that hear each other equally (u = w = d) the cutoff is d* = 2.147899…, about 3.32 dB above the noise and the positive root of d³ = (1 + d)². The earlier release covered interference up to 1/5; the exact range is more than ten times larger in the symmetric case, and unbounded when the two interference powers are very unequal.

**At realistic powers.** The paper also gives explicit ranges with numbers attached, for example both direct signal-to-noise ratios at least 30 dB (powers of at least 1000) with both received interference powers at most 2. A certified map from 10 to 70 dB shows where the formula is proved exact and where it is proved to fail; above about 40 dB both boundaries agree with d* to within 0.01, while at 10 dB the formula already fails at a received interference of 1.24.

**How large the effects are.** Tiny. Below the threshold, treating interference as noise with power control and time sharing is already within about 2 × 10⁻⁴ nats per channel use of capacity in the paper's main example (a floating-point illustration). Beyond it, the certified gains of power switching in the paper's examples range from about 10⁻³³ to 10⁻⁹ nats. The result is an exact benchmark, not an engineering margin: below the threshold one can stop looking for better codes; above it the best scheme is genuinely different, even though the difference is negligible in practice.

**What is not settled.** The capacity region beyond the threshold remains unknown; the paper shows only that the two fixed-power curves are not it. The small-gain range in Theorem 1 is not given explicitly, and the finite-power map certifies individual grid points. The results are for the real-valued channel with average power constraints.

## Summary for specialists

Real channel $Y_1=X_1+\sqrt a\,X_2+G_1$, $Y_2=\sqrt b\,X_1+X_2+G_2$, unit noise, block-average powers $p,Q$, power gains $0<a,b<1$, received interference $u=bp$, $w=aQ$, rates in nats per real use. $\mathcal H$ is the downward closed convex hull of the single-split Gaussian superposition curve and its exchange.

- **Theorem 1.** Fix $u,w>0$. (i) If $w\,(u/(1+u))^2<1$ and $u\,(w/(1+w))^2<1$, there is $\delta(u,w)>0$ such that the capacity region equals $\mathcal H$ for every $0<a,b<\delta(u,w)$, with no restriction on $a/b$. (ii) If either inequality fails, including equality, the capacity region differs from $\mathcal H$ for every $a,b$ with $a(1+u)<1$ and $b(1+w)<1$, by a two-phase Gaussian power-switching scheme. Symmetric cutoff $d_*=2.147899\ldots$, the positive root of $d^3=(1+d)^2$.
- **Theorem 2 and Proposition 5.** A computable sufficient test at finite powers (the converse holds for arbitrary block codes), and a computable necessary test that also varies the private split.
- **Corollary 6.** Five explicit boxes, for example $p,Q\ge1000$ with $u,w\le2$, reaching $u,w\le2.14789$ at $p,Q\ge1.1\times10^{7}$.
- **Corollary 7.** In the symmetric scaling $a=b=g$, $p=Q=\bar d/g$, with $\bar d=d_*-\chi g$: for all sufficiently small $g$ the formula is exact if $\chi\ge37$ and fails if $\chi\le7$.
- **Corollary 8.** An unbounded asymmetric range: for every $\Lambda\ge2$, $0<w\le\Lambda^2$, $0<u\le1/\Lambda$, $p\ge16\Lambda^5$, $Q\ge16\Lambda^3$ (and the exchange).
- **Method.** A two-observation divergence bound (Lemma 3) and a one-price extremal inequality (Theorem A, proved in Appendix A), combined with I-MMSE and entropy-power arguments.

## Technical account

![Two panels. Panel A: a log-log plot of received interference pairs, u (interference at receiver 2) across and w (interference at receiver 1) up the side, each from 0.01 to 100 in noise units. A shaded region in the lower left, labelled two curves give capacity, is bounded by a decreasing solid curve; above it is labelled hull beaten by power switching. A small dashed square in the bottom left corner marks the earlier release, both at most 1/5. An open circle on the curve at the diagonal is labelled d* ≈ 2.148, and a dot just below it marks the channel of panel B. Panel B: the rate region of the channel with powers 1000 and u = w = 2, in nats per real use; the first curve (blue) and the exchanged curve (orange) form the whole boundary, a dashed grey curve for treating interference as noise with power control and time sharing is nearly indistinguishable from them, and an inset shows that the exact region exceeds treating interference as noise with power control and time sharing by at most about 0.2 millinats.](/assets/figures/gaussian-interference-two-curve-threshold-threshold.png "Figure 1 of the paper. (A) Received interference pairs (u, w) for which the two curves give the capacity region (shaded; the solid edge itself fails). The dashed square is the range u, w ≤ 1/5 of the earlier release, which needs direct powers of at least 150. The open circle marks the symmetric cutoff d*. (B) The capacity region of the channel p = Q = 1000, a = b = 1/500 (u = w = 2), certified by Corollary 6: the two curves form its whole boundary.")

**Why the threshold has this shape.** Near the all-private point (both links treating interference as noise), the competitor to the two curves is power switching: link 1 raises its power slightly while link 2 lowers its own so that receiver 1 sees the same total, and then the reverse. Receiver 2 sees link 1's interference fluctuate, and because rate is concave in the interference level, that fluctuation helps link 2 by an amount proportional to the square of what receiver 2 hears. Weighed against the price the two curves put on link 1's rate, the gain wins exactly when w(u/(1+u))² exceeds 1. The theorem turns this heuristic into an if-and-only-if statement.

**The converse.** Below the threshold the paper must show that no code at all beats the two curves. It gives a finite test (Theorem 2) for a supporting line at each point of the curves, built on two new ingredients: a bound on the divergence of two noisy observations of the same input (Lemma 3) and an extremal inequality with a single price (Theorem A, proved in full in Appendix A). With the right choice of the test's two parameters, the test holds for all sufficiently small gains under the threshold condition, which gives Theorem 1(i).

**Failure at and beyond the threshold.** Proposition 5 is a computable necessary test that also lets the private split vary between phases; a worked example at powers 1000 shows that varying the split matters. At equality and beyond, an explicit perturbation produces a strictly better rate pair for every gain satisfying a mild sign condition, which gives Theorem 1(ii).

**Explicit ranges and the finite map.**

Selected rows of Table 1 of the paper, for symmetric channels with direct power P. Each pair gives the largest grid value of d (step 10⁻⁴) certified exact, then the smallest certified to fail.

- P = 10 (10 dB): exact at 0.4772; fails at 1.2422.
- P = 100 (20 dB): exact at 1.6679; fails at 1.9920.
- P = 1,000 (30 dB): exact at 2.0743; fails at 2.1322.
- P = 10,000 (40 dB): exact at 2.1400; fails at 2.1475.
- P = 10⁷ (70 dB): exact at 2.1477; fails at 2.1493.

Each entry is an exact rational-arithmetic certificate at that channel. In addition, every grid value d = 0.01, 0.02, … up to the first number is separately certified exact, and every grid value from the second number up to 4 (or to the limit d(1 + d) < P) is separately certified to fail. Between the two numbers the finite tests decide nothing. These are pointwise certificates; monotonicity in d between grid points is not proved. Corollary 6 gives five explicit boxes, from powers of at least 1000 with interference up to 2, to powers of at least 1.1 × 10⁷ with interference up to 2.14789.

## Evidence, assurance and limitations

**Evidence.** Every theorem, lemma, proposition and corollary has a written proof in the 22-page paper, which also has a claims table, a notation table, a heuristic for the threshold and a plain-language summary. No computation is used in the proof of Theorem 1. The package checks in exact or interval arithmetic everything that is finite:

- `boxes.py`: Corollaries 6 and 7 in exact rationals, including a bracket for d*.
- `split.py`, `support.py`: the finite example of Section 7 at 384 bits, and certified supports on five channels including the asymmetric example of Corollary 8.
- `grid.py`, `audit.py`: a 412-channel grid on which 195 channels are certified, the seven Etkin–Tse–Wang outer inequalities on the certified curves with 1,349 outer vertices within half a bit, 81 strong-interference channels and five explicit power-switching improvements; 60,055 enclosures re-checked.
- `algebra.py`, `exact.py`: an independent symbolic check of 56 identities and limits used in the proofs, and an independent exact check of the corollaries on 40 random interior channels per box and 400 random channels in the asymmetric range.
- `breaktests.py`: numerical attempts to violate Lemma 3, Theorem A and the final bound of Theorem 2 with non-Gaussian inputs. None was found; these searches are evidence, not proof.
- `finite_map.py`, `magnitudes.py`: the certified finite-power map, and floating-point illustrations of the size of the gains.

At release the frozen package was replayed once from a fresh copy on one thread. Every regenerated data file and figure was byte-identical to the shipped copy and every log was identical apart from the lines naming the Python version; every script refused to run with Python assertions disabled, and the rebuilt paper matched. Deliberately altered copies were rejected: a Corollary 6 box claimed at interference 2.15, just beyond the threshold, failed its certificate; the independent check failed when its first row was moved to 2.3; and the necessity check failed when its test point was moved inside the threshold. GitHub CI on Linux reruns the replay and compares the regenerated data and logs with the committed files.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: independent symbolic and exact-arithmetic recomputation of the identities and finite claims, numerical attempts to break each analytic inequality, and adversarial audits of the converse, of Appendix A and of the necessity argument. No gap was found; the audits led to Theorem 1(ii) being stated for every admissible gain, Appendix A being split into numbered steps and the claims being calibrated. The proofs are not formalised in a proof assistant. None of this is peer review.

**Limitations.**

- Theorem 1(i) is asymptotic in the gains; δ(u, w) is not explicit and must shrink to zero at the threshold. Explicit ranges come only from Corollaries 6–8 and the pointwise map.
- Beyond the threshold the capacity region is unknown.
- The finite-power map certifies grid points one at a time; monotonicity in d between grid points is not proved.
- The break tests of Lemma 3, Theorem A and Theorem 2 are numerical evidence, not proof.
- The model is the real-valued channel with block-average power constraints; power switching uses that averaging. Per-symbol power limits and the complex channel are not treated.
- The proofs are long and were checked internally with AI assistance, not by independent specialists.
- The effects are numerically tiny; the result concerns exact optimality, not practical rate gains.

## Relationship to earlier work

This release continues [Capacity of real Gaussian interference channels at low interference](/releases/gaussian-interference-channel-capacity-low-interference/) (Evidence Press, 12 December 2026; doi:10.5281/zenodo.25135672). That paper proved the two-curve formula on six explicit rows, the most permissive being interference up to 1/5 of the noise at direct powers of at least 150, and listed necessity as open. This paper adds the if-and-only-if threshold, the failure at and beyond it, a different converse (Lemma 3 and Theorem A), explicit boxes up to 2.14789, an unbounded asymmetric range and the finite-power map. The earlier release remains the reference for low direct powers and for its Z-channel and sum-capacity results.

More widely, strong interference was settled by Carleial (1975), Sato (1981) and Han and Kobayashi (1981), whose superposition scheme underlies every rate here; Etkin, Tse and Wang (2008) showed it is within half a bit per real use of capacity in the weak regime. Shang, Kramer and Chen (2009), Motahari and Khandani (2009) and Annapureddy and Veeravalli (2009) found the sum capacity with noisy interference, which the two curves reproduce at their common point. Polyanskiy and Wu (2016) settled the corner points conjectured by Costa (1985). Beigi, Liu, Nair and Yazdanpanah (2016) found slope changes at the treat-interference-as-noise point, and the Gaussian Han–Kobayashi region of the one-sided channel has been studied by Costa (2011), Costa and Nair (2016), Costa, Gohari, Nair and Ng (2023) and Nair and Zhao (2025, 2026). Han–Kobayashi coding is not optimal for every interference channel (Nair, Xia and Yazdanpanah, 2015), and non-Gaussian inputs can help in some Gaussian settings (Dytso, Tuninetti and Devroye, 2016). Khandani (2025) claims a general solution; this paper neither uses nor assesses that work. The comparison rests on searches of limited scope, and the paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Information theorists working on interference channels | An exact if-and-only-if threshold for a known Gaussian formula, with a converse for arbitrary codes and failure at the threshold itself | Small-gain limit; unrefereed candidate |
| Researchers testing outer bounds or new converse methods | Explicit boxes and a certified finite-power map as exact benchmarks | Pointwise certificates; region beyond the threshold open |
| Engineers and students of wireless interference management | Where simple Gaussian codes are exactly optimal, and how small the gains over treating interference as noise are | Idealised real Gaussian model; gains are fractions of a millinat or far less |
| Interested non-specialists | A clean example of a sharp threshold in optimal coding, and of why proving that nothing better exists is the hard part | Not peer reviewed |

## Why the problem matters

The two-user Gaussian interference channel is the simplest model of two transmissions sharing a medium, and its capacity region is one of the oldest open problems in network information theory. Exact answers are rare because the converse must cover every conceivable code. A sharp threshold, with both sides proved, marks exactly where a simple family of codes stops being optimal and gives a fixed reference against which approximations, outer bounds and new proof methods can be tested.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
sh code/replay.sh
```

Run the replay on a copy: it rewrites `data/`, `logs/` and `figures/`, which can then be compared with the shipped files. It pins Python 3.12 and its packages itself and takes about two minutes on a laptop with one thread, plus a one-time package download; the release replay peaked at about 136 MB of memory. Every script refuses to run under `python -O`, because its assertions carry the checks. `pdflatex manuscript.tex`, run twice, rebuilds the paper. To test a particular channel, `code/support.py` reports either an exact support with certified rates or "inconclusive", which is not a converse.

## The most valuable next projects

- Specialist refereeing of Lemma 3, Theorem A and the necessity argument.
- Make δ(u, w) explicit, and find the exact first-order position of the transition below d* (Corollary 7 places it between 7 and 37 times the gain).
- Determine the capacity region beyond the threshold, where Gaussian power switching beats the two curves.
- Prove monotonicity in d for the finite tests, so that the pointwise map becomes a pair of curves.
- Treat the complex-valued channel and per-symbol power constraints.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (22 pages) and its LaTeX source |
| `code/` | Eleven check scripts and `replay.sh` |
| `data/`, `logs/`, `figures/` | Exact or interval-arithmetic outputs, the text output of every script, and the two figures |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Guide, machine-oriented index of claims, and the record of internal checks and open points |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-MIT` | Citation and archive metadata; CC0-1.0 for the text and data, MIT for the code |
