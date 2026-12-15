## Summary

**The situation.** Picture two countries with identical wealth statistics. In the first, large fortunes come and go: people rise past 50 million US dollars, stay a few years and fall back. In the second, the same people stay rich for life. Now tax wealth above 50 million US dollars at 2% a year. In the first country few people are taxed for long, and new fortunes keep arriving untouched. In the second the tax falls on the same fortunes year after year and wears them down. One year's statistics cannot tell the two countries apart, but the tax will not raise the same sum in both.

**Who meets this problem.** Anyone who must put a number on a proposal, or check one: a budget office, a campaign, a think tank, a journalist. Good data on how wealth is *distributed* are now common. Data that follow the *same fortunes* for years are rare. A forecast that starts from the first kind has to assume something about the second.

**Some words used below.** A *snapshot* is the distribution of wealth together with the average drift and average variance of wealth changes at each wealth level. *Static revenue* is the tax applied to today's fortunes every year, as if nobody's wealth responded. A *type* is a permanent, unobserved rule for how a person's wealth moves. The only response studied is mechanical: paying the tax leaves less wealth to be taxed later.

**What this release shows.**

> **In theory the snapshot settles very little.** If hidden permanent types are allowed, revenue in any year, over any budget window and in the long run can be any amount strictly between zero and static (Theorem 2). The extremes need contrived types that nobody should believe in. The result says what the snapshot fails to exclude; it is not a forecast range.

> **In more ordinary examples, ten years is fairly predictable and the long run is not.** In one illustrative economy, with a 2% tax above 50 million US dollars and people who differ only in how *fast* their wealth moves, ten-year revenue is 91–92% of static. The long-run figure runs from 18% to 51% of static, or from 26% to 69% if wealth is more volatile. These bands were computed on a grid of speeds between one tenth and ten times the average; they are not proved, and they are not a forecast for any country.

> **Following the same fortunes adds information.** Of the fortunes on the Forbes 400 between 2003 and 2007, between 50% and 86% kept at least half of their share of US household wealth ten years later. That assumes reporting errors changed by no more than a factor of 1.25. These are bounds on the listed fortunes, not confidence intervals, and the factor has not been validated.

| People in the example economy | Year 10 | Year 30 | Ten-year average | Long run |
|---|---|---|---|---|
| All alike ("one type") | 84.0% | 66.2% | 91.4% | 50.6% |
| 80% slow, 20% fast ("mixed speeds") | 83.6% | 63.3% | 91.3% | 33.1% |
| Most people nearly frozen (limit) | 81.9% | 54.9% | 90.6% | 0.0% |
| Each with a narrow home range | 97.7% | 96.8% | 98.2% | 84.5% |

Revenue as a percentage of static, 2% tax above 50 million US dollars, lower of two volatility settings (Table 3 of the paper). Every row has exactly the same snapshot. The economy is illustrative and is not calibrated to any country.

**What is not claimed.** There is no revenue estimate for any country, and no position on whether wealth should be taxed. Someone who expects a wealth tax to raise a great deal, and someone who expects it to wither, can both start from the same snapshot, and neither is contradicted by it. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Wealth follows a reflected diffusion with stationary density $f$, variance $a$ and zero-flow drift $b=(af)'/2f$. An economy consists of finitely many permanent types with shares $\pi_j$, densities $f_j$ and variances $a_j$ that satisfy $\sum_j\pi_jf_j=f$ and $\sum_j\pi_ja_jf_j=af$. The tax $T(w)$ is subtracted from every type's drift, and nothing else changes. Static revenue is $R_{\mathrm{st}}=\int Tf$.

- **Theorem 2.** For every $t\in(0,\infty)$ the attainable set of $R_t$ is exactly $(0,R_{\mathrm{st}})$. The same holds for long-run revenue, and for totals over $n$ years the set is $(0,nR_{\mathrm{st}})$. Values near the ends need contrived types; this is a statement about what is not excluded, not a forecast range.
- **Proposition 3.** For smooth summaries of bounded range, the initial rate of change after the tax begins depends on the snapshot alone.
- **Proposition 4.** If nearly everybody is nearly frozen, revenue under a linear tax at rate $\tau$ tends to $e^{-\tau t}R_{\mathrm{st}}$ at each fixed $t$: at 2%, 82% of static in year ten and 91% on average over ten years.
- **Theorem 5.** If types share $f$ and differ only in speed, with speeds $c$ in a fixed range $[c_-,c_+]$, $c_->0$, and mean one, the attainable revenues form the closed interval between the convex and concave envelopes of $r(c)$ on that range, taken at $c=1$. Two speeds suffice at each end.
- **Proposition 6.** Bounds on the share of listed fortunes that kept at least a fraction $\theta$ of their wealth, sharp for one horizon and yardstick at a time, given a cap $\Gamma$ on the change in reporting error.

## Technical account

**The top end: home ranges.** Give each type a narrow range of wealth that it seldom leaves. Random moves are as large as the snapshot demands, but a strong pull brings each fortune home. The tax barely shifts it, so revenue stays near static.

**The bottom end in the long run: nearly frozen types.** Almost everybody hardly moves, and a few people move very fast so that the averages still match. Frozen fortunes never rebound, and the tax grinds them down. This takes time: revenue falls by only 2% a year at a 2% rate.

**The bottom end at any horizon: layers.** The wealth scale is cut into many thin layers. Each type crowds into its own thin shelves, where wealth is almost still, and moves fast between them. Without a tax, as many people step up as down. With a tax every shelf slopes slightly downwards, so a person drifts off a shelf, is carried quickly to the next one below and cannot climb back. Other types fill the gaps, so the snapshot never changes. In the example, finer layers take year-ten revenue from 62% of static down to 5%. These types are a mathematical device. Whatever rules them out in a real forecast must be a further assumption or further data, and the useful step is to name it.

**The panel.** The archive holds 14,400 records of 1,569 listed names from 1982 to 2017, with 385 estimates of wealth just after a name left the list. All 400 starting fortunes of each year stay in the count, including those that leave. Wealth is measured in current dollars, in constant prices and as a share of US household wealth. The one-year figure must not be compounded: 88.4% of names were still listed after one year and 47.8% after ten, while compounding would give 29%.

| Kept at least half, lists ending 2013–2017 | 1 year | 5 years | 10 years |
|---|---|---|---|
| Current dollars | 96.90–98.35% | 75.30–92.85% | 54.45–86.70% |
| Constant prices | 96.80–98.35% | 75.00–92.75% | 53.40–86.55% |
| Share of US household wealth | 96.65–98.20% | 72.55–92.45% | 50.45–86.40% |

Bounds on the listed fortunes, not confidence intervals, if reporting error changes by a factor of at most 1.25 (Table 6).

**Models beside the panel.** Nearly frozen fortunes do not fit: they would all keep three quarters of their share for ten years, whereas the bounds allow at most 95.4% of continuing fortunes. The one-type economy errs the other way, with 38.0% keeping three quarters against a lower bound of 44.4%. The layered economy is a close call and is not ruled out. This is a comparison, not a test.

## Evidence, assurance and limitations

- **Proofs.** Complete proofs are in the paper's appendices. They were read line by line in separate AI-assisted checks, and the repairs those prompted were re-read. This is internal checking, not peer review, and nothing is formalised in a proof assistant.
- **Computation.** The solver was compared with direct integration and with a finer grid. Doubling the number of speeds left the bands unchanged.
- **Counts.** A second program recounted all 216 rows of the main retention table in exact arithmetic and agreed on every one. It shares the definitions, so it checks the arithmetic and not the assumptions. The sensitivity, breakdown and by-year tables were not recounted.
- **Release replay.** At release the frozen package was replayed once from a fresh extraction, with a fresh download of the inputs. Every table and figure was reproduced byte for byte, and three deliberately altered copies were rejected. The GitHub run on Linux covers only the programs that need no download.
- **Limits of the theory.** The model is a steady state with permanent types. It leaves out births, deaths, inheritance, migration, avoidance, behavioural and price responses. It does not cover methods that also use changes in the distribution over time.
- **Limits of the data.** Forbes figures are journalists' estimates. The 400 are not a sample of taxpayers above 50 million US dollars, and a listed name is not a tax unit. The factor of 1.25 is an assumption. With no change in error at all, the ten-year range for half the share of US household wealth would still be 53.35–84.95%, because most of the gap is missing data.

## Relationship to earlier work

That turnover matters is well known. Saez and Zucman tie the long-run response of the tax base to the number of years today's fortunes would have been exposed. Gomez shows that calibrated models with similar top wealth shares can respond very differently to the same change, and plots survival on the Forbes list by horizon. Gaillard and Wangner, and Hubmer and co-authors, make related points. Blanchet's method, which averages differences between people into one drift and one variance, sits closest to the question here; it uses richer inputs, and these results do not evaluate that estimate. What this paper adds is the exact set of revenues that share a snapshot at every horizon, the exact range for speed types, and retention bounds that allow for error and missing endpoints. No priority claim is made.

Two earlier Evidence Press releases use related reasoning about what data can and cannot settle, in other settings: [When a Unique Answer Is Not an Identified Answer](https://doi.org/10.5281/zenodo.21891811) and [Finite-Sample Signal Uncertainty and Sharp Partial Identification of Diversification Histories](https://doi.org/10.5281/zenodo.22041054).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Budget analysts and tax modellers | Separate the part of a forecast that rests on distribution data from the part that rests on an assumption about persistence; show scenarios with mixed speeds and home ranges | Do not quote "between zero and static" as a forecast range; the bottom end needs contrived types |
| Public-finance economists | An exact benchmark for what density, drift and variance identify, and multi-year retention as a check on models | Steady state, permanent types, mechanical response only |
| Journalists and interested citizens | A question to ask of any long-run revenue figure: what does it assume about whether the same people stay rich? | Nothing here says that a wealth tax raises much or little, or that it is desirable |

## Why the problem matters

Wealth-tax forecasts are argued over in public, and the argument often turns on a figure whose assumptions are hard to see. A ten-year score and a "steady state" figure are different things, and persistence affects them very differently. Knowing which part of a number comes from data and which from an assumption lets people on any side of the debate check it. It also points to the evidence most worth collecting: the wealth of the same people, on consistent definitions, five and ten years apart.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With `uv` installed and a network connection, from the package folder:

```sh
sh reproduce.sh /path/outside/this/folder/raw
```

This downloads the public inputs, checks their fingerprints and regenerates every table and figure. It takes about three minutes of processor time on one core. The raw inputs name individuals, so keep them outside the package folder. The regenerated files should match the stored copies; `sha256sum -c SHA256SUMS` checks them. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Natural conditions that exclude fast-eroding types, and the revenue range that then remains.
- Evidence on how much the error in published wealth estimates changes over five and ten years.
- Linked records of the same people, on consistent definitions, for a population wider than the Forbes 400.
- A proof, or a counterexample, for the narrow ten-year band of speed types beyond the one economy computed here.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (17 pages) with complete proofs.
- `code/` and `reproduce.sh`: the download with fingerprint checks, the panel bounds, the second count, the example economies, the numerical checks and the figures.
- `results/` and `figures/`: aggregate tables and figures only; no individual fortune is listed.
- `REVIEW.md`: objections considered and how each was handled; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licences (text and results CC0-1.0, code MIT).
