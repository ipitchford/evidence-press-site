## Summary

**The picture.** Picture a job market in which firms and workers each rank everyone on the other side. A way of pairing firms with workers is *stable* when no firm and worker would both rather be with each other than with the partners they were given. In 1962 Gale and Shapley showed that a stable pairing always exists, and gave a procedure that finds one. Often there are many, and how many there are says how much room for manoeuvre the market leaves.

**The question.** Mathematicians study a "typical" market by letting every ranking be drawn independently and completely at random. With $n$ firms and $n$ workers, the number of stable pairings is about $n \log n / e$ on average, and a typical market has close to that many. Adding a single extra worker changes the picture: Ashlagi, Kanoria and Leshno (2017) showed that almost everyone then has only one stable partner. Yet Pittel (2019) computed that the *average* number of stable pairings is still large, about $n/(e \log n)$ with one extra worker, and asked whether the count comes near that average with a probability that stays above zero as the market grows. Pittel conjectured a bound on the second moment that would have answered yes. Atashbar (2026) showed that this second-moment bound is false, found the true order of the second moment with one extra worker, and left the question itself open.

**What this release shows.**

> **No: a typical market has far fewer stable pairings than the average suggests.** For any number of extra workers that is small compared with the number of firms, the count of stable pairings grows without limit, but it is typically a vanishing fraction of its average. The average is carried by rare markets with unusually many stable pairings.

- **One extra worker.** With high probability the number of stable pairings lies between about $n^{0.85}$ and $n/(\log n)^{1.31}$, while the average is about $n/(e \log n)$. The typical count is below the average by at least a factor $(\log n)^{-0.307}$, so the gap shows up very slowly: that factor is still about 0.45 with a million firms.
- **How many firms have a choice.** The number of firms with more than one stable partner, measured on its natural scale, settles into an exponential law. The logarithm of the count fluctuates more and more as the market grows.
- **The rare markets, measured.** The paper computes the second moment to its constant term, which settles Atashbar's Conjecture 10.1, and shows that the variance of the logarithm diverges, which is Atashbar's Conjecture 10.2. It also gives every fixed integer moment, the chance that a market has exactly one stable pairing, and, near the point where the two natural scales of the problem meet, every real moment of order at most two and exact tail rates. For example, the chance that a market reaches its own average decays like $N^{-0.086}$, where $N$ is the scale defined below.

**What this does not claim.** The model is idealised: every participant ranks the whole other side, independently and uniformly at random, and matching is one-to-one. No real labour market is modelled. All results are limits as the market grows, none comes with a rate, and the limits are approached very slowly. The simulations in the paper illustrate the results; they do not test them. The exact typical size with one extra worker is still open.

## Summary for specialists

There are $n$ firms and $n+d$ workers with independent uniform complete strict preferences; $S$ is the number of stable matchings. Put

$$L = \log\left(1+\frac{n}{d}\right), \qquad N = \frac{n}{dL},$$

$$h = \frac{N^2}{n}, \qquad H = \min(N, dL).$$

Pittel's formula gives $\mathbb{E} S \sim N/e$ when $d = o(n)$. Let $D$ be the number of firms with different partners in the firm-optimal and worker-optimal matchings.

**Theorem 1.1 (typical size).** Let $n \to \infty$ and $1 \le d = o(n)$. Then $D/N$ converges in law to a unit exponential, and for each $\epsilon > 0$, with probability tending to one,

$$S \ge H^{\log 2-\epsilon} \max(1,h)^{\theta_*-\epsilon},$$

$$S \le N H^{\log 2-1+\epsilon},$$

where $\theta_* = (1+\log 2)/2 = 0.8466\ldots$. In particular $S \to \infty$ and $S/\mathbb{E} S \to 0$ in probability. Moreover $\liminf \operatorname{Var}(\log S)/\log H \ge (\log 2)^2$, and $\log S$ is asymptotically normal when $\log(1+h) = o(\sqrt{\log H})$.

For $d = 1$ this reads $n^{\theta_* - \epsilon} \le S \le n (\log n)^{-(2-\log 2)+\epsilon}$ with high probability, against $\mathbb{E} S \sim n/(e \log n)$.

**Theorem 1.2 (second moment).** For every $d \ge 1$, $\mathbb{E} S^2/\mathbb{E} S \sim e^{-2\rho} N^2 \mathcal{I}(h)$ with $\rho = 1 - 1/N$ and an explicit double integral $\mathcal{I}$. For $d = 1$,

$$\mathbb{E} S^2 \sim \frac{n^2}{2e^3},$$

with the constant inside the remainder of $\mathbb{E} S^2/\mathbb{E} S$ identified. This proves Atashbar's Conjecture 10.1 in both of its forms. Theorem 13.1 gives $\mathbb{E} S^r/\mathbb{E} S$ for every fixed integer $r \ge 3$, also for equal sides.

**Theorem 1.3 (near the transition).** For every $d \ge 1$, $\Pr(S=1)\,\mathbb{E} S \to 1$; with one extra worker $\Pr(S = 1) \sim e \log n / n$. If $d = o(n)$ and $h \to h_0 < \infty$, the probability that every stable matching comes from reversing cycles visible at the firm-optimal matching tends to an explicit integral (about 54.6% at $h_0 = 1$), every real moment of order $p \le 2$ is given explicitly, and

$$\Pr(S \ge \mathbb{E} S) = N^{-0.0861\ldots + o(1)},$$

where $0.0861\ldots = \Lambda(1/\log 2)$ and $\Lambda(y) = y \log y - y + 1$.

The paper also proves a Boolean regime, a total-variation limit for the width of the stable set, the joint law of how far individual agents move, and a joint limit for the excess offers (Theorems 8.2, 9.2, 10.1, 11.1), and, as a side result, that worker rank sums concentrate whenever $d/n \to \infty$, as Pittel expected (Proposition 14.1).

## Technical account

**Scores.** Each firm–worker pair gets two independent uniform scores, one for each side's ranking. The probability that a given matching is stable becomes an integral over partner scores, and a pair of matchings gives a similar integral in which the firms that move split into two groups. This yields the second and higher moments.

**Counting each market once.** The pair integral weights a market by $S^2$. To describe a typical market, the proof adds the two conditions that make the pair the firm-optimal and the worker-optimal matching. Each condition says that a random directed graph with one out-edge per vertex has no cycle, and its probability is a determinant that can be estimated to relative accuracy. The result is an explicit reference law, within $o(1)$ in total variation of the truth, for everything between the two extreme stable matchings.

**From the endpoints to the count.** Between the endpoints, each untouched cycle gives an independent binary choice, and the remaining choices are those of a network of binary comparators followed by a random permutation. So $S = 2^K F$, where $K$ is a sum of independent Bernoulli variables with total mean about $\log H$, and $F$ is the number of fixed points of the comparator map, whose mean is exactly one more than the number of compared wires. This gives the upper bound and the normal fluctuations; the lower bound $n^{0.846}$ for one extra worker needs a finer study of $F$ (Appendix A).

**Shortening lists.** Freezing each firm at its first partner with a fixed probability and cutting its list at random gives exact identities for the generating function of $D$ and of the rank distance. These identify who moves, how far, and how many extra offers are made, and let the moments of order at most two be summed over compressed finite patterns.

**Slow convergence.** In simulations with one extra worker (Table 4 of the paper), the median number of stable matchings divided by the mean is 0.61, 0.44 and 0.35 at $n$ = 200, 1,000 and 4,000, and the variance of $\log S$ is 1.16, 1.76 and 2.29. Both move in the direction the theorems predict, but slowly; the simulations illustrate and do not prove.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the paper (57 pages). The programs check finite statements only: exhaustive enumeration of every preference profile for markets with up to three firms (up to 111,974,400 profiles), exact pair classes and moments for small markets, the list-shortening identities on every small profile, the comparator reduction on 6,800 small instances, the successor test on 25,123 reduced graphs, and the data of Figure 1 against independent quadrature. The six simulations are recorded with their seeds and summarised by a script. The release replay reran every quick check from a fresh copy and ended `ALL PASS`; a copy with one altered recorded count failed at that step.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The work was internally checked: a structured five-role AI-assisted review of the two source drafts, proof audits by a second AI system for each headline claim and for the lower-bound lemma, a line-by-line reconciliation of the two drafts, and exact computation on small markets, with every objection dispositioned in `REVIEW.md`. It is not peer reviewed and not formalised in a proof assistant. The scripts check finite statements only; no asymptotic statement was verified by computation.

**Limitations.**

- Preferences are complete, independent and uniform, and matching is one-to-one. Correlated preferences, short lists, unacceptable partners and capacities lie outside the model.
- All results are limits as $n \to \infty$; none comes with a rate, and the simulations show slow convergence.
- The exact typical exponent with one extra worker is open: it lies between 0.846 and 1.
- Real moments and tails are proved only while $h$ stays bounded.
- Nothing here predicts the behaviour of a particular labour market.

## Relationship to earlier work

This release merges two independent drafts on the same question into one paper. Pittel (2019) computed the mean number of stable matchings in markets with unequal sides, showed that the fraction of agents with more than one stable partner vanishes when the imbalance is large enough, and asked whether the count is comparable with its mean. Ashlagi, Kanoria and Leshno (2017) proved that the fraction vanishes for every imbalance $d \ge 1$. Atashbar (2026) proved the exact pair formula for the second moment that this paper uses, the order $\mathbb{E} S^2 \asymp n^2$ with one extra worker and the lower bound $1/(2e^3)$ for its constant, the bound $\mathbb{E} S^2/(\mathbb{E} S)^2 \ge 10^{-7}\min(N, n/N)$ for every $d$ and the divergence of this ratio for every $1 \le d = o(n)$, and the uniform bound on a correction factor that this paper also uses; Atashbar also conjectured the leading constant and logarithmic correction (Conjecture 10.1) and the divergence of $\operatorname{Var}(\log S)$ with one extra worker (Conjecture 10.2), and asked whether $S/\mathbb{E} S \to 0$ in probability. This paper proves both conjectures and answers the question. Atashbar's Lean formalisation verifies the earlier refutation of the bounded-ratio statement, not the results here.

For equal sides, Lennon and Pittel (2009) computed the second moment, and Cowgill's Lean formalisations prove two related statements for equal sides; this paper uses none of them. The use of a negative exponential moment and disjoint short cycles has a precedent in Chin and Michelen's work on the stable roommates problem (2026). The successor test is the classical exposed-rotation principle (Gusfield and Irving; Irving and Leather), and Mauras (2020) uses inclusion–exclusion at one optimum. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Probabilists | Typical vs average count | Uniform model only |
| Matching theorists | Exact moments, tails | Limits, no rates |
| Simulation users | Calibrate moments | Slow convergence |

## Why the problem matters

The average number of stable matchings is the classical way to measure how much room a random market leaves, and it is what can be computed. This release shows that, once one side is even slightly larger, the average describes rare markets rather than typical ones, by a margin of at least a power of $\log n$, which shows up only slowly. Anyone using averages or simulations of moderate size to reason about such markets should expect them to overstate what a typical market offers.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later, a C compiler available as `cc`, and the packages `mpmath` and `reportlab`:

```sh
python3 -B run_all.py
```

This takes a few minutes on one thread. It recompiles the C enumerator and simulator, enumerates every small market, reruns the structural and tuple checks, recomputes the figure data, compares everything exactly with the recorded outputs, and ends with `ALL PASS`. The `--full` option also regenerates the six simulation files and the four-firm pair-class run from their seeds (about 11 minutes); it was run on the frozen code before release and was not repeated in the release replay. Byte-identical regeneration of the simulations was verified only on arm64 macOS. GitHub CI reruns the quick checks on Linux. To rebuild the paper, run `tectonic manuscript.tex`.

## The most valuable next projects

- Find the exact typical exponent with one extra worker, which comes down to the number of fixed points of a random comparator network followed by a uniform permutation.
- Determine real moments and tail probabilities beyond the transition, when $N^2/n \to \infty$, including the chance of reaching the mean with one extra worker.
- Give rates of convergence for any of the limits.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `.tex` | The paper; section files |
| `transition.csv` | Figure 1 data |
| `code/run_all.py` | Runs every check |
| `code/exact/` | Enumeration, simulator, runs |
| `code/structure/` | Pair classes, identities |
| `code/tuples/` | Tuple integrals, comparators |
| `code/figure/` | Figure 1 curves |
| `VERIFICATION.md` | What each check covers |
| `REVIEW.md` | AI-assisted checking record |
| `AI_INDEX.md` | Claims and files |

The package also holds `README.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
