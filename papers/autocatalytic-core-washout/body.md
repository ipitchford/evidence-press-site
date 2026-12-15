## Summary

**The situation.** Picture a stirred tank. Simple food molecules flow in, and a pump draws the mixture out at the same rate. Now add a pinch of chemistry that can copy itself. Two things then compete: the mixture makes more of itself, and the pump carries it away.

**Two terms.** *Washout* is what happens when the pump removes the mixture faster than it can grow, so that in the end nothing is left but food. An *autocatalytic core* is a smallest possible set of reactions that, taken together, make more of their own ingredients: remove any part and it can no longer amplify itself.

**Who meets this problem.** Chemists who build self-copying mixtures in flow reactors need to know how fast they can run the pump. Researchers into the origin of life ask a similar question about early chemistry in a pond, a pore or a vent: could it have persisted, or would it have been flushed away? Both usually know some reaction rates and little else.

**Two worries.** A large seed might take hold where a tiny one fails. And a mixture that grows uses up its food and begins to run its own reactions backwards, so a calculation made for a tiny seed might say little about a large population.

**What this release shows.**

> **One number decides survival.** For a well-defined class of minimal networks, take the growth rate of a tiny seed in fresh food. If the pump is slower than that, every seed survives, however small. If it is as fast or faster, every seed dies out, however large. The size of the seed makes no difference to the verdict.

> **Surviving is not settling.** In one worked reactor with seven internal species, the washout rate is about 41.04. Yet between flow rates of about 0.263 and 2.415, far below washout, the steady state is unstable. At 43 flow rates checked inside that window, almost every starting mixture survives for ever without approaching a steady state.

| Flow rate of the worked reactor | What is established |
|---|---|
| 0.01 to about 0.263 | the steady state followed is stable |
| about 0.263 to about 2.415 | that steady state is unstable |
| about 2.415 to 41 | it is stable again |
| about 41.04 and above | every seed is washed out |

Flow rates are in the model's own units. Between 41 and the washout rate survival is proved, but stability of the steady state is certified only close enough to washout.

**What is not claimed.** The rate constants of the worked reactor are illustrative, not measured. The paper does not prove that the oscillation is unique or that it attracts almost every start. The rule for survival covers only the class of networks described below. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Each internal species $X_i$ is the source of exactly one forward step with one internal reactant, any food, and products given by a matrix $P$. Put $N=P-I$. The class requires a strongly connected network, no species on both sides of its own step, and $N$ invertible with $N^{-1}\ge0$. Lemma 9.1 shows that this is the same as minimality. Let $\mu$ be the largest real part of an eigenvalue of the growth matrix at inlet food, minus extra decay.

- **Theorem 3.1 (dynamic food).** If the dilution rate $d\ge\mu$, then every solution tends to washout and there is no positive steady state. If $0<d<\mu$, a positive steady state exists and the reactor is permanent, with bounds that do not depend on the start. Several foods, first-order decay and irreversible steps are allowed.
- **Theorem 3.2 (fixed food).** The same dichotomy for reversible cores, with an arbitrary non-negative loss rate for each species.
- **Proposition 3.3.** Near washout the positive steady state is unique and locally stable, and it grows linearly in $\mu-d$ with an explicit slope.
- **Theorem 5.1 (computer-assisted).** In the worked reactor, the branch of steady states through the exact state at $d=1$ is defined for $0.01\le d\le41$ and has exactly two Hopf points, at $d_-=0.26318978\ldots$ and $d_+=2.41524082\ldots$. Both are supercritical.
- **Proposition 5.2.** At the 43 values $d=0.30,0.35,\ldots,2.40$ there is exactly one positive steady state, and the starts that converge to any steady state have measure zero.

## Technical account

**Why a tiny seed tells the whole story.** In these networks every forward step uses one internal molecule, so growth is at best proportional to the amount present. Every other effect slows growth down: products recombine, or food runs short. A large population therefore never does better than a small seed in fresh food. If the small seed cannot outrun the pump, nothing can.

**Why survival follows below the line.** Once the mixture is small and the food has recovered, it grows again. Two escapes must be excluded. The population could run away to infinity, which thermodynamics or conservation of food material forbids. Or food could stay depleted so long that a dwindling population never benefits. The proof handles this by correcting the logarithm of the population for the stored deficit of food; the corrected quantity must grow whenever the population is small.

**A worked example by hand.** For a three-step loop with illustrative constants, the washout rate is 0.3002 per hour, so the loop needs a residence time above 3.33 hours. A growing seed settles to 49.0%, 36.0% and 15.0% of its three species. If no rate constants are known, the slope of a growth curve from a small seed, on a logarithmic scale, gives the same number.

**The reactor that does not settle.** Three growth loops are arranged in a ring, and each makes a starting molecule for the next. Only the flow rate changes. Lowering the flow through 2.415 makes the steady state unstable, and lowering it below 0.263 makes it stable again. Stable small oscillations exist just inside both ends of the window. The upper end lies at only about 6% of the washout rate, so the instability has nothing to do with approaching extinction. A plausible reading is delayed negative feedback round the ring; that is an interpretation, not a theorem.

**Two similar numbers.** The washout rate of the worked reactor is 41.044: there, food is used up as the mixture grows. If food were instead pinned at the level it has at flow rate 1, the threshold would be 35.837. The second number belongs to a different, idealised problem and is not the washout rate of the real reactor.

**What the cycles look like.** In simulations inside the window the mixture always ended in a periodic cycle. At flow rate 1 the period is 0.70 residence times, and one species, $U_2$, swings by a factor of 8.6 while food swings by only 1.21. These figures are ordinary numerical computation and are not certified.

**Errors in the constants.** With random errors of 10%, 30% and a factor of two in all fourteen constants, the steady state at flow rate 2 stayed unstable in 97%, 43% and 12% of 200 trials. With the pump re-tuned each time, the figures were 100%, 80% and 38%. This too is a numerical experiment.

## Evidence, assurance and limitations

| Claim | Support |
|---|---|
| Survival rule (Theorems 3.1 and 3.2), behaviour near washout | proofs by hand, in the paper |
| Washout rates 41.044 and 35.837 | exact algebra |
| Unstable window (Theorem 5.1) | computer-assisted proof with rigorous error bounds, 780 slabs of flow rate |
| Almost no start settles (Proposition 5.2) | exact elimination at 43 flow rates, Theorem 5.1 and a hand argument |
| Conversion curve, cycles, tolerance to errors | ordinary numerical computation, not certified |

- **Checks.** A search through 60 random reactors and 60 fixed-food systems found no counterexample. This is internal checking with AI assistance, not peer review, and nothing is formalised in a proof assistant.
- **Release replay.** The frozen package was replayed once from a fresh extraction. Every stored result and data figure was reproduced byte for byte. Both proof programs rejected a copy with one altered rate constant.
- **The class is narrow in a definite way.** Every forward step must use one internal molecule. Hypercycles, cross-catalysis and other schemes in which two internal molecules meet in a forward step are excluded; with them, a large seed can succeed where a small one fails.
- **No background synthesis.** If food slowly forms an internal species unaided, the mixture never reaches exactly zero, and the sharp line is blurred.
- **Everything washes out together.** Films, fibres or precipitates that stay behind are not covered by Theorem 3.1.
- **Surviving may mean invisible.** The guaranteed level can be far below detection, and with very few molecules random extinction is possible.
- **Uniqueness.** In the worked reactor the steady state is known to be the only one at 43 flow rates, and at values close enough to them, not at every flow rate.

## Relationship to earlier work

The existence half of the fixed-food result is close to work already published. [Nandan, Nghe and Unterberger](https://doi.org/10.1007/s00285-026-02357-7) analysed autocatalytic cores in the diluted regime and proved, for fixed food, that most classified cores with losses have at most one positive steady state. [Mislan](https://doi.org/10.5281/zenodo.23479920) treats the remaining cases in an archived manuscript. For the classified cores, following the steady state as losses increase leads from those results to the threshold, and the paper sets out that route.

What the paper adds is extinction from every start, including the borderline case; survival from every non-zero start, with losses that may be zero; food that is used up; several foods; irreversible steps; and a worked core that survives without settling. It proves nothing about uniqueness in general. The idea that a linear growth rate separates extinction from survival is familiar from epidemic models and chemostats, and Section 6 of the paper discusses that literature. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Chemists running self-copying mixtures in flow | Work out the fastest usable pump rate from rate constants or from a seed's growth curve | Check the class first; background formation and retained solids break the rule |
| Origin-of-life researchers | A sharp test of whether a minimal self-amplifying network could persist in an open setting | A model of a well-stirred tank, not of a natural site |
| Theorists of reaction networks and chemostats | An exact threshold with a full dichotomy, and an explicit core with a certified unstable window | One example with illustrative constants; the cycle itself is not characterised |

## Why the problem matters

Persistence comes before anything else that chemistry might go on to do: a mixture that is flushed away cannot be improved, selected or studied. A rule that depends on one measurable number, and not on how much was added or what happened earlier, makes experiments easier to plan and to interpret. The second result is a warning about reading them. A mixture that keeps fluctuating has not necessarily failed, and one that has survived has not necessarily reached a steady state.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With `uv` installed, find the washout rate of the example loop from the `code` folder:

```sh
uv run --no-project --python 3.12 --with numpy==2.3.5 python3 washout_tool.py example_loop.json
```

Copy and edit `example_loop.json` to describe another network. The program first checks that the theorem applies. `README.md` lists the commands for the two proof programs, which take under a minute each, and for the numerical work, which takes about three minutes. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Prove that the oscillation is unique and attracts almost every start throughout the window, or find where that fails.
- Settle uniqueness of the steady state at every flow rate, and for every network in the class when food is used up.
- Find the smallest core in the class that can oscillate.
- Extend the survival rule to species that stay in the tank longer than the food.
- Build a laboratory version. The three uptake constants of the example differ about two-thousandfold, and a real mixture would have to be engineered to match.

## What is in the evidence package

- `manuscript.pdf`, `manuscript.tex` and `proofs.tex`: the paper (18 pages) with complete proofs.
- `code/`: the two proof programs, the washout-rate program with two example networks, the random tests, the numerical work and the figures.
- `results/` and `figures/`: the stored outputs.
- `REVIEW.md`: objections considered and how each was handled; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licences (text, figures and data CC0-1.0; programs MIT).
