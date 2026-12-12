## Summary

**The picture.** When two nearby radio links use the same frequency band, each receiver hears its own transmitter plus a weakened copy of the other one. Information theorists call this an *interference channel*. Each link can treat the other's signal as noise, or it can decode part of the other's signal and subtract it. The *capacity region* is the set of rate pairs that both links can achieve together with vanishing error, whatever code they use.

**The question.** For the Gaussian model of this channel, the capacity region has been an open problem since the 1970s, except in special regimes. When the interference is strong, both receivers can decode both messages, and the answer has been known since 1981. When it is weak, the best known general scheme is due to Han and Kobayashi (1981): each transmitter splits its message into a *public* part that both receivers decode and a *private* part that only its own receiver decodes. Etkin, Tse and Wang showed in 2008 that a simple version of this scheme is within half a bit per real channel use of capacity. Exact answers are rare, because proving that nothing better is possible (a *converse*) has to cover every conceivable code, not only Gaussian ones.

**What this release shows.** For the real two-user Gaussian channel with unit noise and weak cross-links, the paper proves matching converses on explicit parameter sets. The rates themselves are known Gaussian Han–Kobayashi rates; what is new is the proof that they cannot be beaten there.

> **Theorem 1 (two links, weak interference).** If each receiver's interference is a small enough fraction of its noise, and both links are strong enough, the whole capacity region is known. The six sufficient conditions run from interference at most 1/20 of the noise, when both signal-to-noise ratios are at least 3 + 10c (c being the larger interference power), up to interference at most 1/5 of the noise, when both are at least 150. On these sets the best scheme is simple: one link sends only private data, and the other splits its power into one public and one private Gaussian layer.

> **Theorem 2 and Corollary 3 (only one link is interfered with).** For the one-sided, or Z, channel the capacity region is known on an explicit set where the interference may be much stronger than the noise, provided the interfered link is correspondingly strong. This proves a restricted case of a conjecture of Nair and Zhao (2026). As a consequence, the exact trade-off between the two rates at Costa's corner point, where the interfered link runs at full speed, is known for every interferer power once the interfered link's power exceeds a threshold between 3 and 3.13 (for cross gain at most 1/2). Earlier work had bracketed this slope without determining it.

> **Theorems 4 and 5 (two equal links at high power).** For two identical links with cross gain g ≤ 1/23, the paper proves an upper bound on the total rate that holds at every power (new, to the paper's knowledge), and shows that it is reached exactly once the power is at least P₀ = (1 − g³)/(g³(1 + g)), roughly 1/g³. A matching necessary condition shows that this threshold is right to leading order as g becomes small. A short corollary extends the bound to unequal powers, within an explicit gap.

**How large the gains are.** On the last row of Theorem 1 (Figure 1a) the exact boundary improves on simple time sharing by at most about 0.06 bit, and the treat-interference-as-noise point is already within 0.036 bit of the best single-user rate in each coordinate when c ≤ 1/20. The interest is that the boundary is now known exactly, not that it changes engineering practice.

**What is not settled.** All results are sufficient conditions on explicit parameter sets, and none of the conditions is claimed to be necessary. The general weak-interference capacity region, the full Nair–Zhao conjecture, the exact powers between the necessary bound and P₀ at which the total-rate bound is reached, and the complex-valued channel remain open.

## Summary for specialists

Real channel $Y_1=X_1+\sqrt a\,X_2+Z_1$, $Y_2=\sqrt b\,X_1+X_2+Z_2$, unit noise, block-average powers $p,Q$, gains $0\le a,b<1$ on powers, $\mathsf C(t)=\tfrac12\log_2(1+t)$.

- **Theorem 1.** For $0<a,b<1$, with $c=\max(aQ,bp)$ and one row of Table 1 ($\min(p,Q)\ge 3+10c$, $4$, $5$, $7$, $20$, $150$ against $c\le 1/20$, $1/13$, $1/10$, $1/8$, $1/6$, $1/5$), the capacity region is the downward closed convex hull of the single-split curve $r_1(T)=\mathsf C(p/(1+aT))$, $r_2(T)=\mathsf C(T/(1+bp))+\mathsf C(a(Q-T)/(1+p+aT))$, $0\le T\le Q$, and its exchange.
- **Theorem 2.** For $b=0$ and $0<a<1$, the region is the downward closure of the convex hull of the same curve with the single-user limits whenever $p/(1+aQ)\ge 1+\max\{k,\sqrt{1+k}+1/\sqrt{1+k}\}$ with $k=a(1+Q)/(1-a)$.
- **Corollary 3.** On the established parts of the curve the outward normal is $(w(T),1)$ with $w$ explicit. At Costa's corner in the Z case $w(0)=1+(1-a)(1+p)/(ap)$ for every $Q>0$ once $p\ge\max\{1/(1-a),\,1+\sqrt{1-a}+1/\sqrt{1-a}\}$.
- **Theorem 4.** For $a=b=g\in(0,1/23]$, $p=Q=P$: sum capacity $\le \mathsf C((1+g)P)+\tfrac12\log_2\frac{(1+g)^2}{4g}$ at every power, with equality for $P\ge P_0=(1-g^3)/(g^3(1+g))$, and a sum-rate face of positive length for $P>P_0$.
- **Theorem 5.** Equality also at $P=q_*=(1-g)/(g(1+g))$; within Gaussian Han–Kobayashi coding with coded time sharing and power control, only there and for $P\ge P_0$; for arbitrary codes a necessary power bound, with $g^3P_{\rm hit}(g)\to1$.
- **Corollary 6.** Unequal powers: $R_1+R_2\le\tfrac12[\mathsf C(p+gQ)+\mathsf C(Q+gp)]+\tfrac12\log_2 K$, attained within $\tfrac14\log_2$ of an explicit ratio when $\min(p,Q)\ge q_*$ and $\max(p,Q)\ge P_0$.
- **Method.** Entropy differences at a Gaussian reference along Gaussian smoothing, compared through paths of $2\times2$ precision matrices (Lemmas 1–3), give power-independent entropy inequalities for arbitrary independent inputs of finite second moment (Theorems 7, 9 and 10).

## Technical account

![Two panels of rate regions, rate of link 1 on the horizontal axis and rate of link 2 on the vertical axis, in bits per real channel use. Panel (a): a two-sided channel with both powers 150 and received interference 1/5. The capacity boundary is a blue curve and its orange mirror image, meeting at the treat-interference-as-noise point, with straight single-user limits at the ends; an inset shows, in millibits, how far the exact boundary lies beyond the time-sharing chord between Costa's corner and the treat-interference-as-noise point, at most about 60 millibits. Panel (b): the Z channel with a = 1/5, p = 800 and Q = 100, where the received interference is twenty times the noise; the capacity boundary runs from Costa's corner at the bottom right up to the all-private point, above the dotted time-sharing chord, and a dashed line through the corner has the exact corner slope.](/assets/figures/gaussian-interference-channel-capacity-low-interference-regions.png "Figure 1 of the paper. (a) A two-sided channel on the last row of Theorem 1: p = Q = 150 and received interference aQ = bp = 1/5. The boundary is the single-split curve (blue), its exchange (orange) and the single-user limits; the inset shows how far the exact boundary lies beyond time sharing between Costa's corner and the treat-interference-as-noise point, at most about 0.06 bit. (b) The Z channel example of Theorem 2 with a = 1/5, p = 800, Q = 100, where the received interference is twenty times the noise. The dashed line has the exact corner slope of Corollary 3.")

**The scheme on the boundary.** On every set covered by Theorems 1 and 2 the boundary is traced by one family of Gaussian Han–Kobayashi schemes. Link 1 sends only a private message. Link 2 gives power T to a private layer and Q − T to a public layer that both receivers decode. At T = 0 this is Costa's corner point, where link 1 runs at its interference-free rate; at T = Q it is the all-private (treat-interference-as-noise) point. In the two-sided case the region is the convex hull of this curve and its mirror image with the roles of the links exchanged.

**One analytic tool.** A converse must bound weighted sums of rates over every code. The paper measures how far an input is from a Gaussian of a chosen reference variance by a signed entropy difference along Gaussian smoothing. It then compares what a receiver sees of the two inputs jointly with what it would see of each separately, by moving along paths of 2×2 precision matrices (Lemmas 1–3). Convexity of entropy along these paths turns the comparison into finite inequalities between explicit numbers.

**From the tool to the theorems.** Side-information identities turn each receiver's observation into a joint observation of both inputs (Section 4), and a single-user inequality (Theorem 7) closes the weighted-sum bound. For Theorem 1, Proposition 8 gives a test for an individual supporting line, and the six rows of Table 1 are rows on which that test holds uniformly; the curve's supports at every intermediate split then fill in the whole boundary. For the Z channel, Theorem 9 gives an inequality whose path parameter can be eliminated in closed form, which yields the explicit set of Theorem 2 and the corner slope. For the symmetric high-power case, Theorem 10 is a power-independent inequality proved by a six-step telescoping table with exact rational entries and an upper-tail certificate; it gives the total-rate bound of Theorem 4 at every power. A matching Gaussian Han–Kobayashi split reaches the bound once P ≥ P₀, and Section 8 shows how much power is needed before that can happen.

**Where the method stops.** Section 9 records the limits. At a = b = 1/2 and P = 8 the two-curve formula is beaten by time division, so the parameter restrictions are needed. The symmetric inequality fails for 16g > (1 + g)⁴ (g above about 0.0874), and finite-step comparisons of the kind used cannot reach g ≥ 7 − 4√3 ≈ 0.072. Whether the symmetric inequality holds between 1/23 and 0.0874 is open.

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 26-page paper, which also has a claims table, a notation table and a plain-language summary. The package checks in exact arithmetic everything that is finite:

- `code/gic_checks.py`, an independent checker written for this release from the statements in the paper: every hypothesis of Proposition 8 at 30,390 rational sample points across the six rows of Theorem 1; the uniform row tests; the closed-form elimination behind Theorem 2 against a direct search at 3,000 points near the threshold; all conditions of the six-step table of Theorem 10 and its twelve tail values; the symbolic identities of Theorems 4 and 5 and Corollary 6; and every worked number in the text.
- `code/original/`, rational certificates written while the paper was developed: the fixed comparisons, the high-power tail test, the Z-channel example, 1,027 reference channels, 19,950 boundary samples on 483 channels, and 78 endpoints of the sum face on 39 high-power channels, with 70-digit decimal re-evaluations as transcription checks.

These checks support the proofs; they are not proofs of the theorems. The entropy inequalities (Theorems 7, 9 and 10) are proved analytically. During review, numerical searches with non-Gaussian scalar inputs found no violation of them beyond quadrature error; those searches are evidence only, cannot probe general block codes, and are not shipped.

At release the frozen package was replayed once from a fresh copy on one thread. Every regenerated data file, log and figure was byte-identical to the shipped copy, and the rebuilt paper had text identical to the shipped PDF. The independent checker also passed with Python assertions disabled, and the two assertion-based certificates refuse to run in that mode. Deliberately altered copies were rejected: the checker failed when the last row of Theorem 1 was claimed at interference 1/4 instead of 1/5, and the high-power certificate failed when one table entry was changed. GitHub CI on Linux reruns the replay and compares the regenerated data and logs with the committed files.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: the converse chain was re-derived step by step, five independent readings from different perspectives examined the paper, the finite certificates were recomputed by separately written exact code, and a separate adversarial AI audit targeted each headline claim chain. No failing step was found. The objections raised led to two conditions of the Theorem 10 table being stated explicitly (both hold, checked exactly), a stated range of validity for one inequality, added prior work and narrower wording. Several analytic regularity steps (limits and Gaussian-smoothing arguments behind Lemmas 1–3 and Theorems 7, 9 and 10) are written in compressed form. No independent specialist has checked the proofs, and they are not formalised in a proof assistant. None of this is peer review.

**Limitations.**

- Every result is a sufficient condition on an explicit parameter set; necessity is not claimed.
- The general weak-interference region and the full Nair–Zhao conjecture remain open.
- For arbitrary codes, the powers between the necessary bound of Theorem 5 and P₀ at which the total-rate bound is reached are not determined.
- The results concern the real-valued channel; the complex channel with proper complex inputs is not covered by the arguments as written.
- The practical gain over simpler schemes is small, hundredths of a bit.
- The compressed regularity steps are the main verification burden for a specialist reader.

## Relationship to earlier work

Strong interference was settled by Sato (1981) and Han and Kobayashi (1981), whose superposition scheme is the basis of every rate in this paper; Etkin, Tse and Wang (2008) showed it is within one bit per complex use of capacity. Kramer (2004), Shang, Kramer and Chen (2009), Motahari and Khandani (2009) and Annapureddy and Veeravalli (2009) gave outer bounds and the sum capacity in the noisy-interference regime, where treating interference as noise is optimal. Polyanskiy and Wu (2016) settled Costa's corner points (Costa, 1985). Beigi, Liu, Nair and Yazdanpanah (2016) proved supporting lines at the all-private point on part of the very weak regime, with asymmetric versions in the theses of Liu (2016) and Ng (2021); Theorem 1 adds the supports at every intermediate split. For the Z channel, Costa (2011), Costa, Gohari, Nair and Ng (2023, 2024) and Nair and Zhao (2025) describe the Gaussian Han–Kobayashi region, and Nair and Zhao (2026) conjecture that it is the capacity region; Theorem 2 proves this on an explicit set, disjoint from the region of their Theorem 4. The corner slope had been bracketed by Gohari and Nair (2022), Gohari, Nair and Ng (2021) and Costa and Nair (2016), and Liu (2022) gave a conditional route to it. The high-power split is that of Mehanna, Marcos and Jindal (2010) and close to Nam's scheme; Nam (2017) gave a finite-power sum bound with a strictly positive excess over the bound of Theorem 4. The paper also cites public research notes in G. Mergen's *Agentic Information Theory* repository (research notes, not peer reviewed), which optimise the total-rate bound within Gaussian coding on a larger gain range and pose the vector inequality proved here as Theorem 10 on a smaller range; Section 8.2 uses the product calculation of their note dated 3 December 2026, and the converses do not depend on those notes. Several published claims of a full solution have not survived scrutiny (a one-sided claim by Vaezi and Poor was withdrawn), Khandani's general claim is not relied on, and Han–Kobayashi coding is not always optimal for general interference channels (Nair, Xia and Yazdanpanah, 2015). The comparison rests on searches of limited scope up to 12 December 2026, and the paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Information theorists working on interference channels | Exact capacity regions on open parameter sets, an exact corner slope and an exact high-power sum capacity, with an entropy-comparison method that may transfer | Sufficient conditions only; unrefereed candidate |
| Researchers on the Nair–Zhao conjecture and the Z channel | A proved restricted case and a closed-form test set | The general conjecture remains open |
| Engineers and students of wireless interference management | Where the Han–Kobayashi scheme is exactly optimal, and how small the gain over simpler schemes is | Idealised real Gaussian model; gains are hundredths of a bit |
| Interested non-specialists | A plain example of why proving that "nothing better is possible" is the hard part of capacity questions | Not peer reviewed |

## Why the problem matters

The two-user Gaussian interference channel is the simplest model of two transmissions sharing a medium, and it underlies how interference is handled in cellular and Wi-Fi systems. Its capacity region is one of the oldest open problems in network information theory. Knowing the region exactly anywhere in the weak regime tells theorists which coding strategies are truly optimal there and gives a fixed point against which approximations, outer bounds and new proof methods can be tested.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
PY="uv run --no-project --python 3.12 --with sympy==1.14.0 --with mpmath==1.3.0 --with matplotlib==3.11.2 --with numpy==2.5.5 python3" sh code/replay.sh
```

Run the replay on a copy: it rewrites `data/`, `logs/` and `figures/`, which can then be compared with the shipped files. It takes one to two minutes on a laptop with one thread; the release replay peaked at about 107 MB of memory. The 19 MB table `data/region.csv` ships in two parts; README.md gives the one-line command that rejoins them and the SHA-256 of the result. Run without `python -O`: `constants.py` and `high_certificate.py` refuse to run in that mode, but `code/original/threshold.py` checks the hypotheses of the Z-channel example with plain `assert` statements, which `-O` would skip silently (`gic_checks.py` rechecks that example and does not depend on assertions). `latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of the compressed regularity steps behind Lemmas 1–3 and Theorems 7, 9 and 10.
- Extend the symmetric inequality, or show it fails, for cross gains between 1/23 and about 0.0874.
- Decide, for arbitrary codes, the powers between the necessary bound and P₀ at which the total-rate bound is reached.
- Enlarge the parameter sets of Theorems 1 and 2 towards the full weak regime and the full Nair–Zhao conjecture.
- Carry the method over to the complex-valued channel.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `fig_regions.pdf`, `fig_threshold.pdf` | The paper (26 pages), its LaTeX source and figures |
| `code/gic_checks.py` | Independent exact checks written for this release |
| `code/original/`, `code/figures.py`, `code/replay.sh` | Rational certificates from the development of the paper, the figure script and the replay script |
| `data/`, `logs/`, `figures/` | Exact-arithmetic sample grids (with `region.csv` in two parts), outputs of every check, regenerated figures |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-MIT` | Citation and archive metadata; CC0-1.0 for the text, MIT for the code and generated data |
