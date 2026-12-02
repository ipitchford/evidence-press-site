## Summary

Causal set theory is one approach to quantum gravity. It imagines spacetime as a huge but finite collection of events,
recording only which event can influence which. The trouble is that almost all such collections look nothing like our
smooth universe. The hope is that quantum interference cancels the bad ones: the theory adds up a "phase" for every
possible history, and histories whose phases disagree can wipe each other out. The simplest bad histories are
**two-level orders**: just a past layer and a future layer of events, with nothing in between.

In 2018 Loomis and Carlip estimated this interference for two-level orders. They replaced the exact number of histories
of each kind by its leading "entropy" and predicted strong suppression, like $e^{-bn^2}$ for $n$ events, over a range
of couplings. Later work extended the argument to the dominant layered (Kleitman–Rothschild) orders, and a 2024 review
presents the suppression factor $e^{-bn^2}$. The estimate treats the choice of how to count histories as harmless:
with or without labels on the events, with or without a symmetry factor, the counts differ by at most a factor $n!$,
which is tiny next to the roughly $2^{n^2/4}$ partial orders on $n$ events. Loomis and Carlip themselves flagged
subtleties between labelled and unlabelled counting, and Mathur, Singh and Surya noted that rare two-level orders
might matter.

This release computes the exact sums, with proofs, for four standard ways of weighting histories:

> **Same histories, different counting: decay with the symmetry factor, growth without it, and never the predicted rate.**

- **Labelled and symmetry-weighted sums.** With labelled events, or with the $1/\lvert\mathrm{Aut}\rvert$ symmetry
  factor, the quadratic rate of the sum is zero at almost every coupling. The sum is tiny compared with the number of
  histories, but it is not $e^{-bn^2}$ small.
- **One count per order (unit weight).** The sum grows instead: like $2^{n^2/8}$ at the alternating phase, and along
  infinitely many $n$ on a set of couplings of positive measure inside the range where suppression was claimed.
- **The symmetry factor decides.** With it the two-level sector decays; without it, it grows. Relative to the unsigned
  count of histories, every weighting still suppresses the sector.
- **Where the estimate goes wrong.** For one fixed, labelled, balanced pair of layers the estimate's exponential is
  exact. Merely letting the layer sizes vary already destroys the cancellation, because layer assignments with no links
  at all cannot cancel.

At four couplings inside the claimed range, the predicted rate is negative while the computed unit-weight rate is
positive:

| Coupling $\phi/\pi$ | Predicted rate | Computed rate, $n=26$ |
|---|---|---|
| 0.68 | −0.0093 | +0.0366 |
| 0.75 | −0.0668 | +0.0298 |
| 0.85 | −0.1904 | +0.0423 |
| 0.95 | −0.4630 | +0.0550 |

The predicted rate is $\tfrac14\log\lvert1+\zeta\rvert$; the computed rate is $n^{-2}\log\lvert U_n\rvert$ (Table 1 of
the paper). These are 50-digit numerical evaluations at finite $n$, illustrations rather than proofs; the theorems are
below.

## Summary for specialists

Two-level orders on $n$ elements have no chain of three distinct elements, so every relation is a link; $e(C)$ counts
them, and $\mathcal B_n$ is the set of isomorphism classes, antichain included. On this sector the
Benincasa–Dowker–Glaser action reduces to the link action. After removing a common phase, an order with $e$ links
contributes $\zeta^e$, with $\zeta=e^{i\mu\lambda_0}=e^{-i\phi}$, $0\le\phi\le\pi$ and $y=\cos\phi$; in Loomis–Carlip
notation $\phi=2\beta$ and $\lvert1+\zeta\rvert=2\lvert\cos\beta\rvert$. The four weightings are the unit-weight sum
$U_n(\zeta)=\sum_C\zeta^{e(C)}$ (the most literal reading of Loomis–Carlip Eq. (3.3)), the symmetry-weighted sum
$G_n(\zeta)=\sum_C\zeta^{e(C)}/\lvert\mathrm{Aut}\,C\rvert$ (the optional factor of Dowker, Liu and Lloyd-Jones), the
arbitrarily labelled sum $L_n=n!\,G_n$, and the naturally labelled sum $N_n$. The Loomis–Carlip sufficient condition
$\tan\beta>((27/4)e^{-1/2}-1)^{1/2}\approx1.759$ is the arc

$$\lvert1+\zeta\rvert<\rho_*\approx0.98844,$$

with $\rho_*=\tfrac{4}{3\sqrt3}e^{1/4}$, equivalently $y<y_*=\tfrac{8}{27}\sqrt e-1\approx-0.51149$. The predicted
rate there is $\tfrac14\log\lvert1+\zeta\rvert<0$.

- **Theorem 1 (alternating phase).** $G_n(-1)=(-1)^{n+1}/n!$, and $N_n(-1)=0$ for $n\ge2$. For all large $n$,
  $U_n(-1)>0$ and

  $$\log U_n(-1)=\tfrac{\log 2}{8}\,n^2+O(n\log n).$$

  Exact computation gives $U_n(-1)>0$ for every $n\le40$ except $n=2$. On the closed arc $\lvert1+\zeta\rvert\le1$,
  $\lvert L_n\rvert,\lvert N_n\rvert\le3^n$ and $\lvert G_n\rvert\le3^n/n!$.
- **Theorem 2 (labelled and symmetry-weighted sums).** On the open arc $\lvert1+\zeta\rvert<1$, outside a set of
  Hausdorff dimension zero, $n^{-2}\log\lvert A_n(\zeta)\rvert\to0$ for $A=L,N,G$. For almost every $\phi$ in the arc
  the logarithms are $O(n\log n)$.
- **Theorem 3 (unit weight inside the range).** Let $0<h\le2$, $I=[-1,-1+h]$ and $0<\gamma<(\log2)/8$. The set of
  $y\in I$ with $\lvert U_n\rvert\ge e^{\gamma n^2}$ for infinitely many $n$ has measure at least
  $\lvert I\rvert\tanh^2((\log2-8\gamma)/2)$. With $h=y_*+1$ it lies in the Loomis–Carlip range. For $h\le1/2$ the
  mean of $\lvert U_n\rvert^2$ over $I$ has quadratic rate $(\log2)/4$. For $\gamma=(\log2)/16$ the guaranteed
  fraction is about 2.94%; as $\gamma\to0$ it tends to $1/9$. The large-value set is not concentrated at the endpoint
  $y=-1$.
- **Corollary 4 (absolute and relative suppression).** No weighting obeys $\tfrac14\log\lvert1+\zeta\rvert$ throughout
  the open arc. With the symmetry factor the sector tends to zero; with unit weight it does not, at $\zeta=-1$ or on the
  positive-measure set of Theorem 3. Relative to the unsigned counts every weighting is suppressed, uniformly on
  $\lvert1+\zeta\rvert\le1$:

  $$\frac{\lvert U_n(\zeta)\rvert}{U_n(1)}\le e^{-(\log2)n^2/8+O(n\log n)},$$

  $$\frac{\lvert A_n(\zeta)\rvert}{A_n(1)}\le e^{-(\log2)n^2/4+O(n\log n)}$$

  for $A=L,N,G$; at $\zeta=-1$ the first ratio has exactly the quadratic rate $-(\log2)/8$.
- **Proposition 5 (where the estimate fails).** On prescribed labelled layers of sizes $m$ and $b$ the sum is
  $(1+\zeta)^{mb}$; for $m=b=n/2$ its modulus is $(2\lvert\cos\beta\rvert)^{n^2/4}$, the modulus of the exponential in
  Loomis–Carlip Eq. (4.13). The labelled two-colour sum
  $S_n(\zeta)=\sum_m\binom nm(1+\zeta)^{m(n-m)}$ tends to $2$ whenever $\lvert1+\zeta\rvert<1$.
- **Section 8.** The same distinctions between weightings hold when isolated events are excluded.
- **Conjecture 7 (open).** For every fixed $\zeta$ on the open arc, $\liminf_n n^{-2}\log\lvert U_n(\zeta)\rvert>0$.

## Technical account

The labelled sums have closed forms. Every two-level order has a set of minimal elements, and fixing that set gives

$$L_n(\zeta)=\sum_{m=0}^{n}\binom nm\big[(1+\zeta)^m-1\big]^{n-m},$$

with a similar formula for natural labels. At $\zeta=-1$ almost every term vanishes, which gives the closed values of
Theorem 1. To show that these sums are rarely very small, write them as polynomials in $t=1+\zeta$ on the unit disk.
They are bounded by $3^n$ there and, after removing a known simple zero at $t=0$ in the natural-label case, have
modulus $1$ at the centre. Jensen's formula then allows only $O(n)$ zeros in a smaller disk, and away from small disks
around those zeros the polynomial cannot be extremely small (Harnack's inequality). A covering argument over $n$ leaves
an exceptional set of Hausdorff dimension zero, and the Borel–Cantelli lemma gives the $O(n\log n)$ bound at almost
every coupling.

The unit-weight sum counts orders up to relabelling. A lemma removes the artificial colour choice of isolated events
(Lemma 8), and Pólya–Burnside averaging over permutations of the two named classes turns the sum into a sum over pairs
of cycle types, following Harary's method for bicoloured graphs. At $\zeta=-1$ each surviving term is positive and the
total counts self-complementary bipartite graphs with named classes. Quinn gave the generating function for these
graphs with prescribed class sizes and tabulated the numbers for small sizes, as recorded in Farrugia, Sec. 7.37,
Table 7.6. The release's exact values agree with that table for all class sizes up to $3\times4$ except $2\times2$,
where the release counts 3 and the table 2, because there the two classes may be interchanged. Upper and lower bounds
on these counts, together with a bound on the difference of consecutive counts (Lemma 9), give the rate $(\log2)/8$ at
$\zeta=-1$.

Growth at one point does not by itself say anything about nearby couplings. On the unit circle
$\lvert U_n\rvert^2$ is a real polynomial of degree at most $\lfloor n^2/4\rfloor$ in $y=\cos\phi$, so Remez's
inequality (in the form of Brudnyi and Yomdin) shows that it cannot be small on most of an interval when it is huge at
an endpoint. This transfers the growth at $y=-1$ to a positive fraction of every interval $[-1,-1+h]$.

The failing step of the leading-entropy estimate is the replacement of an oscillating sum by its largest term. On one
fixed, labelled, balanced pair of layers the exact sum $(1+\zeta)^{n^2/4}$ matches the estimate's exponential. Summing
that same count over layer sizes gives a sum that tends to $2$: the terms with one layer empty have no relations and
cannot cancel. In Loomis and Carlip's continuum integral, the short end segments of their deformed contour are bounded
only by $O(1/N)$, $N=n^2/4$, with no matching lower bound proved in the paper. Numerically, $N\lvert I\rvert=0.62$,
$0.28$, $0.23$ and $0.19$ at $\beta/\pi=0.36$ and $n=10$, $20$, $40$ and $80$, whereas the saddle term at $n=80$ is
below $10^{-112}$.

## Evidence, assurance and limitations

- **Proofs.** Theorems 1–3, Corollary 4, Proposition 5, Lemmas 8 and 9 and the isolate-free results of Section 8 have
  written proofs in the paper. Table 1, Remark 6 and the evidence for Conjecture 7 are numerical illustrations, not
  proofs.
- **Exact checks.** `code/verify.py` uses only exact integer arithmetic. For $n\le7$ it enumerates all relation sets by
  brute force, identifies isomorphic orders and their automorphisms exactly, and compares the complete edge-count
  polynomials of the weightings and their isolate-free versions with the closed formulas. It evaluates the alternating
  sums for $n\le24$, positivity of $U_n(-1)$ for $n\le40$, and the comparison with Quinn's table as recorded by
  Farrugia. Every check raises an error on failure, also under `python -O`.
- **Numerics.** `code/numerics.py` evaluates Table 1, Remark 6 and the constants of the Loomis–Carlip range with
  50-digit arithmetic; its contour integral is cross-checked against real-axis quadrature to $10^{-20}$.
- **Assurance.** Internal AI-assisted review only: a combined five-role Claude review, an AI-assisted adversarial
  review of the original by Codex (gpt-6-astra), a clean replay, one revision round with extensions, a Claude re-review
  and a Codex audit of the new and rewritten proofs, and a targeted Codex re-check; no correctness issue remains open.
  Both scripts were replayed from a fresh copy and matched the archived outputs byte for byte, and two sabotaged copies
  of the checker fail as they should. This is not external peer review, independent reproduction or formal
  verification.
- **Limits.**
  - Only the two-level sector, with the link action, at a fixed number of events (for sprinkled causal sets, fixed
    spacetime volume). Other heights and the full action on layered orders are not evaluated.
  - The interior unit-weight result is measure-theoretic: a set of couplings of positive measure, with growth along
    infinitely many $n$. Pointwise growth at a named coupling is Conjecture 7, supported by numerics.
  - The paper does not decide whether two-level orders dominate the full path sum relative to manifold-like orders.
  - It does not say which weighting is physically right.
  - Unrefereed candidate.

## Relationship to earlier work

- **Loomis and Carlip (2018)** gave the first analytic argument for interference suppression of two-level orders.
  Their labelled count for one fixed pair of layers reproduces the exponential factor of their estimate exactly
  (Proposition 5(a)), and they flagged the labelled/unlabelled question themselves (their Sec. 5). The disagreement is
  located at the replacement of the sum by its largest term and at their end-segment step (their Eqs. (A.7)–(A.10)).
  A footnote in the paper notes that their Eq. (A.17) is printed with $e^{-1/4}$ where their stated value 0.4942 and
  Eq. (4.15) correspond to $e^{1/4}$.
- **Mathur, Singh and Surya (2021)** anticipated that non-dominant two-level orders "seem important", and found that
  Kleitman–Rothschild orders accompanied by unrelated "dust" are not suppressed by the link action.
- **Carlip, Carlip and Surya (2023, 2024)** extend the argument to the full action on layered orders, and **Carlip's
  2024 review** presents the suppression factor $e^{-bn^2}$. The $n!$ step for passing between labelled and unlabelled
  counts appears in Carlip, Carlip and Surya (2024) and in Mathur, Singh and Surya; the same observation about
  positive enumeration appears in Henson, Rideout, Sorkin and Surya.
- **Dowker, Liu and Lloyd-Jones (2025)** write the path sum over isomorphism classes with an optional symmetry factor
  $1/\lvert\mathrm{Aut}\,C\rvert$; this release shows that the option decides between decay and growth.
- **Harary (1958)** for the counting of bicoloured graphs, and **Quinn (1979)**, as recorded in Farrugia, Sec. 7.37,
  Table 7.6, for self-complementary bipartite graphs; no priority is claimed for that enumeration.
- **Brudnyi and Yomdin (2016)** for the form of Remez's inequality used in Theorem 3.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Causal-set and discrete quantum gravity researchers | Test claims that interference suppresses non-manifold-like histories; choose and state the history measure explicitly | Two-level sector, link action, fixed size only; dominance relative to manifold-like orders is not decided |
| Researchers on path-integral measures | A worked case where an $n!$ ambiguity changes the qualitative answer of a sum of phases | The result concerns this sector; it does not say which measure is physically right |
| Combinatorialists | Exact phase-weighted sums over two-level orders, linked to self-complementary bipartite graph counts | The graph enumeration is classical (Harary; Quinn, as recorded in Farrugia) |
| Reviewers and students | A compact example of why leading-entropy estimates can fail for oscillating sums | Interior unit-weight growth is measure-theoretic; pointwise growth is conjectural |

## Why the problem matters

If spacetime is to emerge from a sum over causal sets, the dynamics must overcome the enormous entropy of orders that
look nothing like a manifold. The interference argument for two-level orders is the first and simplest case of that
mechanism, and later work built on it. Its key step, replacing exact counts by their leading entropy, is standard for
positive counts but delicate for sums of phases, where the leading terms can cancel almost completely and factors that
are negligible in a count then decide the answer. Knowing exactly what the two-level sums do, for each standard choice
of measure, tells researchers which conclusions survive and which depend on the measure.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or the GitHub release and check `MANIFEST.sha256`.
2. From the package root, with uv, define
   `W() { uv run --python 3.12 --with mpmath==1.3.0 python3 -I -B -O "$@"; }`
   and run `W code/verify.py --csv results/checks.csv` (exact checks, about 20 seconds) and
   `W code/numerics.py --output results/numerics.json` (50-digit numerics, 3–9 minutes), saving standard output to
   new files. Both print "ALL CHECKS PASSED" and exit non-zero on any failed check, also under `-O`.
3. Compare the new outputs with `results/verify.txt` and `results/numerics.txt` using `tools/compare_outputs.py`: the
   exact outputs must match byte for byte, and the numerics may differ at most by one unit in the last printed place.
   The GitHub workflow reruns both on Linux, compares the outputs and runs the negative controls.
4. Read the proofs in the paper; `AI_INDEX.md` maps each claim to its proof or check.

## The most valuable next projects

1. Prove or refute Conjecture 7: positive quadratic growth of the unit-weight sum at every fixed coupling inside the
   arc, not only on a set of positive measure.
2. Decide whether the same failure of leading-entropy estimates occurs for three-layer orders with the full action,
   where the analysis of Carlip, Carlip and Surya also passes from labelled counts to phase-weighted integrals.
3. Determine which weighting of histories the causal-set dynamics selects, and compare the two-level sector with
   manifold-like orders under each weighting.

## What is in the evidence package

- The paper (LaTeX source and PDF, 12 pages, with the release DOI on the title page), with the AI-use statement at the
  end of Section 9.
- `code/verify.py` (standard library) and `code/numerics.py` (mpmath), with their recorded outputs in `results/` and
  pinned requirements.
- `README.md` (plain-English overview and commands), `AI_INDEX.md` (claims and evidence map), `REVIEW_SUMMARY.md`,
  `PRIOR_ART.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`,
  `LICENSE.md` and `MANIFEST.sha256`; the comparator `tools/compare_outputs.py` and CI in
  `.github/workflows/replay.yml`.
