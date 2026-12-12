## Summary

**The setting.** Many systems keep a remote receiver up to date: a sensor reporting a temperature, a vehicle reporting its position, a controller reporting its state. A useful measure of how current the receiver is the *age of information*: the time since the newest reading it has actually received was taken. The age grows steadily and drops back whenever a fresh reading gets through. Averaged over time, it says how stale the receiver's picture usually is. Some control and estimation tasks punish staleness much more than in proportion, and a common way to model that is an *exponential* penalty on age, controlled by a parameter α: the larger α, the harsher the penalty for very old information.

**The engineering decision.** The transmitter sends a new reading as soon as the previous transmission ends, and it can choose each time from a fixed menu of packet or code lengths. Short codes are quick but often lost; long codes are slow but reliable. Here the transmitter gets no acknowledgements: it never learns which readings arrived. Without feedback it cannot react to losses, so any policy is a fixed sequence of lengths (possibly chosen by an independent coin). The question is whether to pick the best single length and stick to it, or to alternate between lengths, and if alternating helps, in what pattern and by how much.

**Where the question comes from.** Wegener and Jorswieck (arXiv 2608.02231) showed that repeating one length is not always optimal, gave sufficient conditions for when it is, and asked whether their conditions for the shorter of two lengths are also necessary. Their example with five real LDPC code lengths left the exponential case unresolved.

**What this release shows.**

> **A one-number test for two lengths (Theorem 1).** A single quantity R decides, in both directions, whether repeating a given length is optimal against an alternative. When it is not, the best schedule spreads the less frequent length as evenly as possible (a Sturmian pattern), and no schedule, fixed or randomised, does better. This answers the question of Wegener and Jorswieck: their conditions are necessary except on two boundary cases, which the paper identifies with exact examples.

> **Sharp limits on what alternating can save (Theorems 6 and 8).** For average age, alternating can never beat the best single length by more than about 4.2% for any menu, and by at most 0.0369% if the shortest length fails at most 10% of the time. Under the exponential penalty the saving can be much larger; the paper gives the exact limit in terms of how strongly one use of the shortest length multiplies the penalty. Both bounds are sharp: menus exist that come arbitrarily close.

> **The five published codes, completely (Theorem 9).** For the five code lengths 325 to 425 with published error rates 0.22 to 0.001, repeating 350 minimises average age, and no schedule could improve on it by more than 0.0991%. Under the exponential penalty, alternating pays only in three narrow ranges of α, by at most 0.13%, 0.99% and 2.11%. These are exact consequences of the five published simulated error rates.

**A finer menu would do better.** If code lengths could be tuned almost continuously, the paper's numerical analysis on smooth curves fitted to the five published points finds that no mix of two lengths beats the best single length; a suitable intermediate length beats alternating 400 and 425 by about 11 to 12% at the third range. This part is numerical and depends on the fitted curves.

**What is not claimed.** Nothing here covers acknowledgements or other feedback, losses that come in bursts, or updates that queue or wait. The five-code results rest on published simulated error rates, not new measurements. The extension to two sources sharing a link (Corollary 11) received less independent checking than the main results.

## Summary for specialists

Open-loop age of information with a finite menu of modes $(n_i,\epsilon_i)$, independent failures, back-to-back transmissions, a fresh update per transmission and no feedback. Conditional on the schedule the expected pre-transmission age evolves by affine maps $x\mapsto a_i+b_ix$ with block cost $d_i+a_ix$ (ordinary age: $a_i=n_i$, $b_i=\epsilon_i$, $d_i=n_i^2/2$; exponential age with $b_i=\epsilon_ie^{\alpha n_i}$), so schedules are infinite words and the objective is a long-run cost ratio.

- **Theorem 1 (two-length rule).** For a stable anchor 0 with $z=a_0/(1-b_0)$, $J_0=(d_0+a_0z)/n_0$, $g=a_1-(1-b_1)z$ and $R=d_1+2a_1z-(1-b_1)z^2-J_0n_1$: repeating mode 0 is optimal over all open-loop schedules, randomised ones included, iff $R\ge0$. Otherwise the optimum is $\min_r J(r)$ with $J(r)=J_0+(R+g^2S(r))/(n_1+n_0r)$, attained by the mechanical word $u_t=\lfloor(t+1)p+\theta\rfloor-\lfloor tp+\theta\rfloor$, $p=1/(1+r)$. For two stable modes $R=n_1(J_1-J_0)-(1-b_1)(z_1-z_0)^2$. The tests of Wegener and Jorswieck (their Theorems 3 and 5) are necessary except on $R=0$ and at coincident fixed points (Section 4.1).
- **Theorem 2 and Lemma 3.** With algebraic data an optimal finite period exists; for some real data the optimum is aperiodic (via Theorem 8 of Loxton and van der Poorten 1977).
- **Theorems 4 and 5.** Certified lower and upper bounds from a finite graph for any finite menu; existence of optimal schedules and a periodic approximation rate (via Bressaud and Quas 2007).
- **Theorem 6 and Corollary 7.** For ordinary age with a shortest mode of failure probability at most $e$, the largest fractional saving is at most $G(e)=\max_{k\ge1}D^2(1-e^k)/(L+kl)$ with $L=2/3$, $S=2/(3-e)$, $l=(1-e)S$, $D=S-L$; sharp with two modes; $G(1/10)=3/8120\approx0.0369\%$. Over all finite menus the sharp supremum is $e^{-T}/9=0.0421532299697\ldots$ with $e^T=T+5/3$.
- **Theorem 8.** For exponential age with $b_i\le B<1$ for a shortest mode, the sharp supremum is $\Gamma(B)=(1-\sqrt{1-B})^2\max_{k\ge1}(1-B^k)/((1-B)(k+1))$, equal to $(1-\sqrt{1-B})^2/2$ for $B\le1/2$. Without a multiplier constraint the exponential supremum is one.
- **Theorem 9.** For the five (length, error) pairs $(325,0.22)$, $(350,0.07)$, $(375,0.016)$, $(400,0.004)$, $(425,0.001)$: constant optima 350, 375, 400, 425 as α increases, separated by the open intervals $(0.0030119741, 0.0032169427)$, $(0.0084742366, 0.0088256398)$ and $(0.0120415384, 0.0124568936)$, in which the optimal two-length word of the adjacent pair is optimal over all schedules on the five lengths; peak savings $0.1310991\%$, $0.9869398\%$, $2.1079525\%$ at the ties; every schedule has infinite cost from $\alpha=\log(1000)/425$. Ordinary age: 350 optimal at $51275/93$; ceiling $0.0991\%$. Transitions are enclosed in $Z=e^{25\alpha}$ by exact rational brackets of width $10^{-20}$.
- **Proposition 10 (local dithering test).** At an interior minimum $n^*$ of the constant cost, $R=\tfrac12\kappa\delta^2+o(\delta^2)$ with $\kappa=n^*J''(n^*)-2(1-b(n^*))z'(n^*)^2$; mixing nearby lengths pays if $\kappa<0$ and no single nearby length helps if $\kappa>0$.
- **Section 13 (numerical, fit dependent).** On two smooth fits through the five points, $\kappa>0$ at every interior optimum, every 50-digit residual on a 0.25 grid is nonnegative, and floating-point grid bounds limit any schedule's gain to 0.0016% to 0.024%.
- **Section 14.** The published benchmark (lengths 50 and 121, errors 0.35 and 0.02, α = 0.02): seven short transmissions per long one is globally optimal, a 20.63969% reduction.
- **Corollary 11 (Appendix A).** Two sources sharing a link; proof given, checked less independently.

## Technical account

**Why the problem is deterministic.** Without feedback the transmitter learns nothing while it runs, so a policy is a fixed word over the menu. Given the word, the expected age just before each transmission follows an affine recursion, and the long-run average penalty is a ratio of accumulated cost to elapsed time. Choosing lengths becomes an optimisation over infinite words.

**The identity behind the rule.** Measured against the steady state of the anchor, the cost of a schedule splits into one term per use of the alternative, R, plus pair interactions between successive uses that decay geometrically with the number of anchor transmissions between them. These interactions are convex in the gaps, so at any fixed share of the alternative the evenly spaced word is best. That last step is classical for balanced sequences (Hajek; Altman, Gaujal and Hordijk); the paper's contribution is the identity that exposes the convex structure for age with resets, unequal durations and the exponential penalty. The optimal share then solves a one-dimensional convex problem, with durations weighted correctly.

**Ceilings.** The mean-age ceiling comes from a potential argument that compares any schedule with the best constant, using only the failure probability of a shortest length. The worst menus pair a short, unreliable length with a slower one; the bound is attained along such two-length families. For the exponential penalty the governing quantity is the multiplier $\epsilon e^{\alpha n}$ of a shortest length: as it approaches one, that length approaches moment instability and the possible saving approaches the whole cost (without a constraint on the multiplier, the supremum of the fractional saving is one, Corollary 7).

![Three small panels, one for each pair of neighbouring code lengths: 350 and 375, 375 and 400, 400 and 425. In each the saving over the best single length, in percent, is zero except in a narrow range of the penalty parameter alpha, where it rises to a peak and falls back: about 0.13% near alpha 0.0031, about 0.99% near 0.0086 and about 2.1% near 0.0122.](/assets/figures/status-updates-without-acknowledgements-gain.png "Figure 3 of the paper. Saving of the optimal schedule over the best single length for the five published codes, near the three ranges of the penalty parameter α where alternating pays (floating-point evaluation of the optimal two-length words; the certified endpoints and peaks are in Theorem 9). Outside these ranges the saving is zero.")

**The five published codes.** The inputs are the five error rates that Wegener and Jorswieck obtained by simulating a 5G LDPC code (200-bit payloads, a binary symmetric channel with crossover probability 0.05, 200,000 transmissions per length). For average age every other length passes the test against 350, so repeating 350 is optimal over all schedules. As α grows, the best single length moves through 375, 400 and 425. Just before each switch the two neighbouring lengths cost almost the same, and alternating them, in the evenly spaced pattern of Theorem 1, beats both. The paper proves the switching points with exact polynomial sign certificates, recomputes them at 50 digits, checks the optimality claims by brute force over short words, and shows that the three ranges are narrow: about 6.6%, 4.1% and 3.4% of the α at which the two constants tie. A mixed schedule is worth adopting only if α is known that precisely. Sections 11 and 12 test whether the decisions survive rounding of the printed rates and plausible sampling error.

![Two panels of long-run penalty against code length from 325 to 425 channel uses. Left, ordinary age: five dots for the published codes with the lowest at 350, circled, and two smooth fitted curves near them with minima between about 340 and 350. Right, exponential age at alpha 0.012211 on a logarithmic scale: the dots at 400 and 425 tie, a horizontal line marks the optimal mix of 400 and 425 slightly below them, and both fitted curves dip below that line for lengths near 410.](/assets/figures/status-updates-without-acknowledgements-length.png "Figure 2 of the paper. Long-run cost of repeating one code length. Dots: the five published codes; open circle: the best one. Curves: two smooth fits of the error rate (assumptions, not measurements). Left, average age: 350 is best and no schedule can improve on it. Right, exponential age at the 400/425 tie: the optimal mix of 400 and 425 beats both, but a length near 410 on either fitted curve would be better still. The 325 code has infinite cost at this α.")

**Fine menus.** Proposition 10 turns the two-length identity into a local test for continuously tunable lengths: alternating nearby lengths helps only when the constant cost is unusually flat at its minimum compared with how fast the steady state moves with length. On the two fitted curves the test says no, and numerical grid bounds limit any schedule's gain to at most a few hundredths of a percent. Within these fits, the savings in the five-code example compensate for the coarse 25-unit spacing of the menu. The fits describe one particular decoder and say nothing about better codes.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the 25-page paper, which also has a plain-English summary, a claims table and a section on using the results. The package has two layers of code:

- an exact suite in standard-library Python (`run.py`): exact rational certificates for the two-length test, the ceilings (10,143 exact potential inequalities and 5,460 exact surrogate comparisons), the five-code transitions (Descartes sign certificates with brackets of width 10⁻²⁰), the rounding and sampling boxes, the grid bounds, the 50/121 benchmark and seven calculator tests;
- separately written checks (`code/independent/`) that recompute every headline number with exact rationals, 50-digit or interval arithmetic; compare about 300 random two-length menus with all words up to period 12; test 400 random menus against the mean-age ceiling; run adversarial searches that never exceed either ceiling; and carry out the continuous-menu analysis.

At release the frozen package was replayed once from a fresh copy on one thread: `run.py` regenerated every data file byte for byte, the six independent scripts reproduced their recorded outputs exactly, the figures rendered identically, and the rebuilt paper matched. Deliberately altered copies of a recorded output and of the exact saving 3/8120 were rejected. GitHub CI on Linux reruns the exact suite (also with Python optimisation on) and the independent scripts, and compares every output with the record; all 20 compared files matched exactly.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. Internal AI-assisted review read the paper five times with different aims (editorial, methods and reproducibility, literature, practical use, and an adversarial reading of each proof step), and a separate AI-assisted adversarial audit covered the two-length theorem, both ceilings and the five-code certificates. The objections and what was done about each are in REVIEW.md. The transcendence theorem used in Lemma 3 was read in the original, and every reference DOI was checked against its registry record. These are AI-assisted internal checks, not **peer review**: no independent human has read the proofs, and nothing is formalised in a proof assistant.

**Limitations.**

- The model assumes independent losses, back-to-back transmissions, a fresh update per transmission and no feedback of any kind. Burst losses would change every proof; queueing, waiting, random arrivals and acknowledgements change the decision problem.
- The five-code results are exact consequences of five published simulated error rates. No raw counts, rounding convention or decoder traces were available, and the simulation was not repeated. The sampling analysis rests on assumptions (200,000 independent trials per length, nearest rounding) that cannot be verified.
- The exponential penalty needs an application-specific α, and its ceiling is informative only when the shortest length's multiplier is well below one.
- The continuous-menu conclusions depend on fitted error curves; Proposition 10 is local, and multi-length schedules on dense menus were bounded numerically, not certified.
- The two-source corollary received less independent checking than the main results.

## Relationship to earlier work

The question, the model and the five error rates come from Wegener and Jorswieck (arXiv 2608.02231). Age of information was introduced by Kaul, Yates and Gruteser (2012) and is surveyed by Yates and coauthors (2021); the exponential penalty follows that survey and Sun and coauthors (2017). Earlier analyses without feedback mostly fix one blocklength and optimise it, often as a continuous variable (Yates, Najm, Soljanin and Zhong 2017; Arafa and coauthors 2020), and Ceran, Gündüz and György (2019) study the feedback case as a Markov decision process. Evenly spaced (balanced, Sturmian) sequences are classical optimal splitting and routing sequences for convex costs (Hajek 1985; Altman, Gaujal and Hordijk 2000, 2003), and Liyanaarachchi, Ulukus and Akar (2024) use balanced cyclic schedules for two sources with packet drops. Sturmian and aperiodic optimisers are familiar in ergodic optimisation (Bullett and Sentenac 1994; Bousch 2000) and in lattice-gas models (van Enter, Koivusalo and Miękisz 2020). The arithmetic result imports Theorem 8 of Loxton and van der Poorten (1977), the approximation rate imports Bressaud and Quas (2007), and the sampling analysis uses Clopper–Pearson intervals (1934). The paper makes no priority claim; its comparison with earlier work rests on a targeted literature search made on 12 December 2026.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Engineers choosing code lengths for links without feedback | A quick screen: if the ceiling is tiny, stick with the best single length; otherwise the test R and the evenly spaced pattern | Independent losses and back-to-back transmissions only; the exponential α must be calibrated |
| Researchers on age of information | An exact decision rule and sharp gain ceilings for open-loop scheduling, with a calculator | No feedback, no queueing; the five-code results rest on published simulated rates |
| Researchers on balanced sequences and ergodic optimisation | A new setting in which Sturmian optima and a transcendence criterion for periodicity appear | The imported theorems are cited; the contribution is the reduction |
| Interested non-specialists | Why alternating packet lengths rarely helps, and when it does | Unrefereed candidate; not formalised |

## Why the problem matters

Links without delivery feedback are common where acknowledgements are too slow, too costly in energy, or impossible: broadcast, low-power sensors, and some control loops. Code length is one of the few knobs such a transmitter has. Knowing that alternating lengths can save at most a few percent of average age, and exactly when it helps under harsher penalties, tells a designer where effort is worth spending, and, in the published example analysed here, suggests that a finer menu of code lengths would be a better investment than a clever schedule.

## How to inspect or reproduce the recorded checks

From the unpacked archive:

```sh
shasum -a 256 -c SHA256SUMS      # or sha256sum -c on Linux
python3 run.py                   # Python 3.11 or later, standard library only; about 10 to 20 s
```

`run.py` runs the exact certificates and seven calculator tests, regenerates `data/` and reports whether every regenerated file is byte-identical to the shipped copy. The separately written checks need mpmath, sympy and numpy; with [uv](https://docs.astral.sh/uv/):

```sh
uv run --no-project --python 3.12 --with mpmath --with sympy --with numpy python3 -I code/independent/indep.py
```

and likewise `gridlb.py`, `ext.py`, `ext2.py`, `localtest.py` and `adversary2.py` (README.md lists the exact commands). Compare each output with its copy in `data/independent/`. On another platform the last printed digit of a floating-point value may differ; `ENVIRONMENT.txt` states the tolerance the CI comparison allows. To test a menu of your own:

```sh
python3 code/decide.py 325,.22 350,.07 375,.016 400,.004 425,.001
```

`latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Extend the decision rule to channels with memory, such as Gilbert–Elliott burst losses.
- Add occasional or delayed feedback and measure how much of the open-loop gap it closes.
- Certify, rather than bound numerically, the dense-menu result, and repeat it on measured error curves or better codes.
- Recompute the five-code analysis from raw simulation counts.
- Check the two-source corollary as thoroughly as the main results.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (25 pages) and its LaTeX source |
| `run.py`, `code/` | Exact suite: two-length test, phase diagram, gains, rounding, sampling, ceilings, grid bounds, benchmarks and the calculator `decide.py`; `phase-proof.md` gives the five-code sign certificates |
| `code/independent/` | Separately written recomputations, random and adversarial searches, and the continuous-menu analysis |
| `data/`, `data/independent/` | Recorded outputs of every script |
| `figures/` | The four figures of the paper, redrawn by `code/figures.py` |
| `README.md`, `REVIEW.md`, `AI_INDEX.md` | Guide with the claim-to-script table, record of internal checking, and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment and CI tolerance |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-CC0.txt`, `LICENSE-MIT.txt` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code |
