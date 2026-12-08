## Summary

**The picture.** When vaccine is scarce, planners split the doses between regions. One aim is to keep epidemic peaks low, because the number of people ill at the same time decides whether hospitals and clinics cope. Two kinds of peak matter. The sum of each region's own peak matters when regions rely on their own services. The simultaneous statewide peak matters when services are shared. Allocation algorithms propose allocations, but they rarely say how far a proposal is from the best possible one.

**The question.** Can one prove how close an allocation is to the best, without searching the 138,918,007,598,178,895 possible allocations? And do the usual shortcuts for peak control, such as the reproduction number or early growth, tell you which allocation lowers peaks?

**What this release shows.** All of these are results about specified mathematical models, not clinical findings.

> **Same model, two very different stories.** In one recorded run of the published simulator, its stopping rule records a residual peak burden of 16; the full epidemic gives 223.

- **A guarantee for a published New Hampshire model.** In the ten-county New Hampshire model of Keithley and colleagues (2025), with 127,206 doses in 333 bundles of 382, one allocation is proved to lie within 11.15% of the best sum of county peaks over all 138,918,007,598,178,895 feasible allocations, and within 21.89% of the best real-valued allocation.
- **The published greedy allocation certified.** The allocation chosen by the published unit-greedy algorithm at the same budget is proved to lie within 11.07% of the best. The two certified intervals overlap.
- **The general ingredients.** Infections imported from other regions cannot lower a seeded region's peak, and they raise it by at most an explicit term. A lower bound on the peak that uses the finite latent period lifts the global lower bound by 20.09%. An exact-budget dynamic programme completes the bound.
- **The stopping rule.** The published simulator stops a run once more than 300 days have passed and every county has at most five infectious people. In one recorded run at the nominal 40% budget it stops at day 302.6, while all ten counties are still growing. The recorded peak sum is 16.26, against 222.56 over the full window, and one greedy choice changes: the algorithm adds the next bundle to Merrimack, whereas over the full window Hillsborough is better. The 10% instance certified here is not affected.
- **Identical regions.** When regions are identical, the allocation that uniquely minimises both the reproduction number and a quadratic energy can have a simultaneous peak almost $n$ times larger than another allocation, where $n$ is the number of regions. In certified two-region examples the excess is more than 12.26%, and more than 30.13% with smaller seeds. The gap survives on average in large stochastic epidemics.
- **The shape of infectiousness over time.** With a common log-concave infection-age profile, more vaccination at the start raised the peak by more than 3.29% in a certified example.

**What this does not change.** The guarantee bounds the room for improvement in one deterministic model at one budget; it does not say which allocation is best, and it does not certify the statewide simultaneous peak. None of this is a clinical or policy recommendation. The stopping finding concerns a simulator setting: it implies no error by the authors and does not change their qualitative conclusion.

## Summary for specialists

Regions $i=1,\dots,n$ follow a deterministic SEIR model with commuting. A vaccine given before spread removes $v_i$ people from region $i$'s susceptibles. Let $P_i$ be region $i$'s all-time infectious peak in the network, and $p_i$ its peak in isolation.

- **Theorem 4.1 (imported-hazard bracket).** For positively seeded one-stage SEIR regions with arbitrary nonnegative, locally integrable time-varying imported contacts,
$$p_i \le P_i \le p_i + s_i\,(1-e^{-h_i}),$$
where $s_i$ is the initial susceptible count and $h_i$ bounds the cumulative imported hazard. No rank, symmetry or threshold assumption is needed. Theorem 4.4: an isolated peak is 1-Lipschitz in its susceptible count.
- **Theorem 5.1.** An elementary lower bound on the infectious peak of a scalar SEIR model with finite latency, from a residence-time argument; no trajectory computation is needed.
- **Theorems 6.1 and 6.2.** The isolated lower bounds combine, through an exact-budget dynamic programme, into a lower bound on the optimal sum of regional peaks over every integer bundle allocation, and over all real-valued allocations with whole-bundle caps.
- **Corollary 7.1.** In the New Hampshire model with 333 bundles of 382 doses, the optimum is at least 39,007.956014781. The allocation $(11,12,20,8,21,109,33,78,30,11)$ has a peak sum of at most 43,357.923555334701323, so it is within a factor 1.111514880167149 (11.151488016715%) of the optimum over all 138,918,007,598,178,895 feasible allocations, and within 21.894791034652% over real-valued allocations. The unit-greedy allocation $(13,16,20,9,22,100,37,73,31,12)$ is within 11.068704%.
- **Section 8.** The published simulator's terminal event tests infectious counts and elapsed time only. It truncates one recorded 40%-budget run before its peak and changes the next greedy decision. The 10%-budget instance is not affected.
- **Theorems 9.1 and 10.2.** With identical populations, seeds and workplace coefficients, the unique global minimiser of both the reproduction number and an exact quadratic energy can lose a factor approaching $n$ in the simultaneous peak. For a fixed seed fraction and coupling, the strict gap of a finite witness persists in expectation for large density-dependent Markov epidemics.
- **Theorem 11.2 and Corollary 11.4.** With a common positive, strictly log-concave infection-age kernel, extra time-zero vaccination can raise the all-time infectious peak, while a conventional SEIR model with the same reproduction numbers, final sizes and baseline growth rate predicts the opposite sign.

## Technical account

**Why isolated peaks give a global lower bound.** Theorem 4.1 says that commuting can only raise a seeded region's peak. So the sum of isolated peaks is a lower bound on the network objective for every allocation. That bound is separable: it is a sum of one-region costs, each depending only on the doses given to that region. Theorem 5.1 bounds each one-region cost from below without solving the model, and Theorem 4.4 controls how the cost changes between whole bundles. An exact dynamic programme over the budget then minimises the separable bound over every allocation with exactly 333 bundles within the county caps. Its value, 39,007.956014781, is a lower bound on the best achievable sum of county peaks.

**Why one trajectory gives an upper bound.** Any single allocation's network peak sum is an upper bound on the optimum. For the candidate allocation, a validated Taylor integrator encloses the full ten-county trajectory over 600 days in 1,200 steps; the enclosure is written as integers and replayed in exact arithmetic. A tail argument then shows that no county's infectious count can return to its recorded peak after day 600. The resulting interval for the candidate's peak sum is [43,296.30, 43,357.92].

**Where the remaining gap comes from.** The gap between the bounds has two parts. Slack in the isolated relaxation is at most 1,485.70. The network excess of the candidate over its isolated peaks is at least 2,802.64, so most of the gap comes from commuting, which the lower bound ignores. Without the finite-latency term of Theorem 5.1 the lower bound would be 32,482.302780736, and the candidate's ratio 1.334816803.

**The stopping rule.** The published simulator ends a run at the first solver step after day 300 at which every county has at most five infectious people; it does not test the exposed compartment or whether infections are still growing. In the recorded run at the saved allocation for the nominal 40% budget, this happens at day 302.61, when every county's infectious count is still rising. The recorded peak burden is 16.259; continuing the same equations to the end of the 1,500-day window gives 222.555317. At the next greedy step the released algorithm adds the bundle to Merrimack, which minimises the stopped objective; with the stop removed, Hillsborough gives 213.930217 against 218.116061 for Merrimack. The authors' benefit ratio becomes 99.69% rather than 99.99%, so their qualitative conclusion stands. For the 10%-budget instance certified here, the terminal event comes after the peaks of both certified allocations.

**Identical regions.** In identical regions with the same seed, an equal split of doses uniquely minimises the reproduction number and a quadratic energy, and it makes all regions peak together. An unequal split desynchronises the regions, so their peaks no longer add up at the same moment. Certified two-region witnesses with a million people each show the simultaneous peak of the equal split exceeding that of an unequal split by more than 12.2644% with 100 initial cases per million, and by more than 30.1350% with one case per million. The stochastic transfer theorem carries the strict gap to large density-dependent Markov epidemics at a fixed seed fraction. In simulation, with a single initial case per region, the comparison reverses at the population size simulated, so the theorem does not cover very small seeds.

**Infection-age shape.** With 128 latent stages and a latent period 50 times the infectious period, a certified example shows that vaccinating more people at time zero raises the infectious peak by more than 3.29%. A conventional SEIR model calibrated to the same reproduction numbers, final sizes and early growth predicts a fall. The example is deliberately extreme; its point is that those summaries do not fix the sign of the peak response.

## Evidence, assurance and limitations

**Evidence.** Every general statement has a written proof in the paper. The New Hampshire, witness and counterexample numbers come from certificates that a single runner, `run_all.py`, replays in exact arithmetic and compares with the recorded outputs. It also recomputes every quoted ratio exactly and runs separately written floating-point and 60-digit cross-checks, including a re-implementation of the simulator's stopping rule. The release replay passed every step from a fresh copy in 164 seconds, and two deliberate corruptions (one certificate endpoint changed by one unit, one recorded ratio changed by one digit) were rejected. A separate script rebuilds every New Hampshire input from the authors' public archive and reports that they are identical.

**Assurance.** Internal AI-assisted review only: a simulated five-role review panel (26 changes, all made); two adversarial proof audits by a second AI system, the second of which found one real gap in the caps of the real-valued corollary (fixed, with no number changing), a rounding slip and wording points (all fixed); separately written cross-checks; and clean replays. This is not human peer review and not independent reproduction. The release is an unrefereed candidate. The research, computation and drafting were carried out with substantial AI assistance.

**Limitations.**

- One deterministic model, one budget and one objective, the sum of separately timed county peaks.
- The guarantee bounds the room for improvement; it does not identify the best allocation and does not certify the simultaneous peak.
- Most of the remaining gap comes from commuting; a tighter import-aware lower bound is open. A natural import-aware barrier is false, and the paper gives a certified counterexample.
- The stochastic result is qualitative: it gives no population threshold and does not cover very small seeds. In simulation, single-case seeding reverses the comparison.
- The renewal example is deliberately extreme: 128 latent stages, and a latent period 50 times the infectious period.
- The stopping finding concerns a simulator setting. It implies no error by the authors and does not change their qualitative conclusion.
- Moussaoui, Mesk and Ruan (2026) study lower and upper estimates of the epidemic peak in an infection-age-structured SIR model. The paper cites that work, has not compared it with Theorems 5.1 and 11.2, and claims no priority relative to it. The New Hampshire certificate, the unit-greedy certificate, the stochastic transfer and the identical-region results do not depend on it.
- None of this is a clinical or policy recommendation.

## Relationship to earlier work

The New Hampshire model, its greedy algorithms and the recorded runs are those of Keithley, Choudhuri, Adhikari and Pemmaraju (*PLOS Computational Biology*, 2025). They proved that the peak-reduction objective is hard to approximate in the worst case, and reported exhaustive-search optima for some New Hampshire instances built on the FRED network. This release adds a per-instance certificate for the SafeGraph-based instance with the higher infectivity at the nominal 10% budget, for their unit-greedy allocation and for a candidate chosen by the relaxation. Jacquillat and colleagues (2025) report optimality gaps for multi-region vaccine allocation with a deaths objective under approximated dynamics; the certificate here concerns all-time peaks in validated trajectories. The $E+I$ peak invariant behind Theorem 5.1 is Feng's (2007), and the stochastic transfer rests on Kurtz's law of large numbers.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Modellers of vaccine allocation | Attach a proved lower bound to any proposed allocation for the sum of regional peaks | One model, one objective; not the simultaneous peak |
| Developers of epidemic simulators | Replace infection-level stopping rules with a certified tail test | A simulator setting, not an error in published conclusions |
| Mathematical epidemiologists | Use the imported-hazard bracket and the surrogate counterexamples | Model statements only; examples are deliberately sharp |

## Why the problem matters

Peak load is what overwhelms clinics and hospitals, and vaccine allocation is one lever on it. Heuristic allocations are easy to compute but come with no statement of how much better an allocation could be. A certificate turns "this looks good" into "no allocation can do more than 11.15% better in this model", and it shows where the remaining room lies. The negative results warn that summaries often used to compare allocations, such as the reproduction number and early growth, can point the wrong way for peaks.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and NumPy, SciPy and mpmath:

```sh
python3 -B run_all.py
python3 -B fetch_keithley_inputs.py
```

The first command takes about three minutes with one thread per step and about 1.4 GB of memory, and ends with `"status": "PASS"`. The second downloads the authors' 14 MB archive, checks its SHA-256 digest and rebuilds every New Hampshire input. The release replay used Python 3.11 with NumPy 2.4.6, SciPy 1.17.1 and mpmath 1.4.1. GitHub CI reruns the full suite and a negative control on Linux.

## The most valuable next projects

- A lower bound that accounts for commuting, to close most of the remaining 11.15% gap.
- A certificate for the simultaneous statewide peak.
- A small-seed version of the stochastic transfer, with explicit population thresholds.
- Certified tail tests built into allocation simulators.

## What is in the evidence package

- `paper/`: the paper (35 pages) and its LaTeX source.
- `code/run_all.py`: the single runner.
- `code/checks/`: the exact checkers, which rebuild each model from its inputs.
- `code/certificates/`: trajectory enclosures, tail proposals, scalar costs and recurrence, witness and renewal records.
- `code/crosschecks/`: separately written floating-point and 60-digit checks, including the stopping-rule re-implementation.
- `code/producers/`: the programs that produced the certificates, and the Monte Carlo simulator.
- `code/data/`: the New Hampshire inputs, derived from the authors' archive under CC BY 4.0, with credit to SafeGraph as the originator of the mobility data.
- `code/expected/`: the recorded outputs.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
