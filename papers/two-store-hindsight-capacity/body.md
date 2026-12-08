## Summary

**The picture.** Electricity systems with a lot of wind and solar power need storage: batteries that discharge for a few hours, and longer stores that discharge for days. Studies that size these fleets usually schedule them as if tomorrow's weather were known, because that turns the sizing problem into a linear programme. Real operators do not know it. So a fleet that looks big enough on paper can fall short in practice, and the gap has to be bought as extra capacity or better forecasts.

**The question.** Take two stores, one shorter and one longer. How much energy must be added, and where, so that an operator acting in real time never leaves more demand unserved than the original stores would have left with perfect hindsight, whatever happens?

**Why it is hard.** After a long spell of moderate demand, the perfectly informed schedule can end in one of two ways. If a sharp demand is coming, it keeps the short store full, because only a full short store can deliver its full power for its full duration. If a sharp surplus is coming, it leaves the short store some room to absorb it. The real-time operator must choose before it knows which future arrives, and either choice is wrong in one of them. Extra energy in the short store lets it be full and have room at the same time.

**What this release shows.**

> **Doubling the shorter store always suffices.** For two lossless stores the exact addition, made to the shorter store, is the smaller of that store's own energy and the extra energy a proportional ("virtual battery") design would need. A 2-hour and a 10-hour store of equal power need 2 extra units of energy; the proportional design would need 4.

- **Exact, in both directions.** A controller with no forecast achieves the threshold. Below it nothing works, even with a perfect forecast of any fixed length, with randomisation or with extra capacity in the long store.
- **Losses break the doubling cap.** With one common conversion efficiency below 100%, the requirement jumps above the shorter store's energy for every efficiency below one, so the lossless answer is not the limit of the lossy ones. For the 2-hour and 10-hour pair at 90% efficiency the required addition lies between about 3.89 and 4.
- **When the proportional design needs less than the short store holds,** its requirement is exact for every common efficiency, and an exact criterion then holds for any number of stores.

**What this does not change.** The comparison is worst-case regret against the stores' own hindsight schedule, not a reliability standard such as expected unserved energy, and the threshold is forced only by long runs of adverse episodes. The paper makes no claim about how often such weather occurs. The exact value with losses is open, and the case of three or more stores is settled only in a limited regime.

## Summary for specialists

A short store has energy $a$ and discharge power $p$; a long store has energy $b$ and power $q$, with $a/p \le b/q$. Both charge at the same multiple of their discharge power, share one connection and may transfer energy freely. Put

$$H = \frac{pb - qa}{p + q},$$

the energy the short store lacks to be proportional. A fleet with capacities $(a + \epsilon, b)$ *dominates hindsight* if a causal controller leaves cumulative unserved energy no larger than the original fleet's hindsight optimum, for every residual trace and every horizon.

- **Theorem 1.** For every fixed preview length, some controller dominates hindsight if and only if $\epsilon \ge \epsilon_* = \min\{a, H\}$. At the threshold a deterministic zero-preview controller suffices at every horizon simultaneously; adding long-store capacity does not lower $\epsilon_*$.
- **Lemmas 2 and 4, Propositions 5 and 6.** All best hindsight states of the original fleet are described by four numbers with a potential; a fleet with capacities $(2a, b)$ can stay within reach of every such state, which gives a continuous-time zero-preview controller. When $H \le a$ a greedy proportional controller suffices.
- **Proposition 7 and Corollary 8.** Below $\epsilon_*$ a finite family of traces, each with zero hindsight unserved energy, defeats every controller with the given preview, randomised or not. $M$ adverse episodes force only $M\epsilon_*/(M+1)$.
- **Theorem 9, Corollary 11.** With one common efficiency $\eta$ and $H \le a$, $H$ is exact for every $\eta$; an exact criterion holds for any number of stores when $\tau \le 2t_0$.

**Theorem 12.** For $\eta < 1$ and $H > a$, the least addition $\epsilon_*(\eta)$ satisfies

$$\epsilon_*(\eta) \ge \min\{2a,\ a + u\},$$

$$u = \frac{\eta (p+q)(H-a)}{p + \eta q} > 0,$$

and $\epsilon_*(\eta) \le H$. So $\epsilon_*(\eta) > a = \epsilon_*(1)$ for every $\eta < 1$: the lossless threshold is a discontinuous limit.

## Technical account

**Tracking every best hindsight state.** The controller cannot know which hindsight schedule is best, so it keeps track of all of them. After any stretch of the past, the original fleet's best schedules have the same least unserved energy and end in a set of states described by four numbers: that least value, the largest possible levels of each store, and the total stored energy. A potential function adds what a state lacks compared with the best ones. Each period of demand or surplus updates the four numbers by explicit formulas (Lemma 2).

**Why doubling suffices.** A fleet whose short store holds $2a$ can keep three inequalities that put it within reach of every best hindsight state at once: it holds at least as much as the fullest state needs for the next demand and keeps as much room as the emptiest state needs for the next surplus. Every combination of the frontier's endpoints is checked case by case (Lemma 4), and a continuous-time version of the rule needs no forecast (Proposition 5). When $H \le a$ the enlarged fleet contains an exactly proportional "virtual battery", and a greedy rule for that battery already matches every aggregate schedule (Proposition 6).

**Why nothing smaller works.** The necessity proof turns the fork of the summary into a family of traces. A long stretch of moderate demand drains both stores; then either a sharp demand pulse or a sharp surplus pulse arrives. The best hindsight schedule handles both with no unserved energy, but a controller holding less than the threshold must lose energy in one branch. Neutral stretches hide the fork beyond any fixed forecast, and repeating the episode $M$ times ratchets the loss upward, so $M$ episodes force $M/(M+1)$ of the threshold.

**What losses change.** With losses the fork gains a third branch. The best hindsight schedule sometimes moves energy from the long store to the short store, at a loss, and sometimes does not. A real-time controller must commit to the transfer before it knows whether it will be needed, and every unnecessary transfer wastes energy that no later refill returns. Repeating the episode drains the controller's reserve a little each time, so the requirement exceeds the shorter store's energy for every efficiency below one; at exactly 100% the transfer is free and the family forces only that energy.

**Worked values.** With equal powers and $a = 1$, the proportional requirement $H = (b-1)/2$ grows with the long store, but the exact lossless threshold stops at 1 once $b \ge 3$. For stores $(a, b) = (2, 24)$ with powers $(1, 2)$, durations 2 and 12 hours, the proportional requirement is $20/3$, the exact lossless answer is 2 and the lower bound with losses is 4.

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the paper. As safeguards, exact rational computations check the constructions on finite instances, and every linear-programme value is certified by an exactly checked primal-dual pair. On 400 random fleets the controllers were run against certified hindsight linear programmes (2,392 exact comparisons) and never did worse than the hindsight optimum. Exact scenario-tree programmes for the necessity family, in seven parameter sets with forecasts of length 0 to 3, confirm failure just below the threshold. For the lossy family, exact programmes in 25 runs over six parameter sets give minima equal to the values the analysis predicts; for example, a 2-hour and a 15-hour store at 80% efficiency need at least 7/3 after seven episodes, more than the lossless answer of 2. One command, `python -B -O run_all.py`, reruns everything in about ten minutes.

**Assurance.** Internal AI-assisted checking only: a five-role AI-assisted review of the earlier technical write-up, two independent AI proof audits (the second on this manuscript, including the new lossy theorem), with every objection dispositioned in `REVIEW.md`, and a clean replay of every computation at release. This is not peer review and not independent reproduction. The research, proofs, computations and drafting were carried out with AI assistance.

**Limitations.**

- The model is idealised: one connection, no network, outages, leakage or data; one charge-to-discharge power ratio for both stores; free transfers between them.
- The measure is regret, not reliability: the enlarged fleet is compared only with the original fleet's own best schedule, not with a standard such as expected unserved energy.
- The threshold is forced only by long runs of adverse episodes. The paper says nothing about how often such weather occurs.
- The exact value with losses, when the proportional requirement exceeds the short store's energy, is open; so are finite horizons and unequal power ratios.
- Three or more stores are settled only when the longest duration is at most twice the shortest.

## Relationship to earlier work

Evans, Tindemans and Angeli (2019) and Zachary, Tindemans, Evans, Cruise and Angeli (2021) showed that a simple rule, discharging the store with the longest remaining duration first, schedules heterogeneous stores optimally without a forecast when they only discharge, or when all stores have the same duration. Evans (2019, Chapter 8) showed that a forecast-free optimum needs unit round-trip efficiency, a qualitative antecedent of the lossy result here. Zachary (2025) warns that foresight-based dimensioning can understate storage needs; this release computes the exact gap in the simplest setting where it is non-trivial.

Li, Shetty, Poolla and Varaiya (2021) defined the price of causality for buying resources that must track every signal in a set, including proportional allocation and a covering programme for batteries; their objective is procurement cost for exact tracking, not unserved energy against the original fleet's own hindsight schedule.

In online buffering, Bienkowski and Mądry (2008) track the set of optimal offline states for two packet buffers, as the controller here tracks the best hindsight states. Kim (2004), as reported by Goldwasser (2010, §5), showed that a buffer of twice the size, split between two packet classes, makes a non-preemptive online policy optimal. The analogy with doubling the shorter store is noted in the paper; whether either result implies the other is not known.

The Evidence Press release [The long-run price of committing before seeing the future](/releases/prophet-over-time-limit/) shares the theme of an online decision maker compared with one who sees the future, in a different model and with a different method.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Storage planners | A worst-case bound on the capacity that hindsight sizing leaves out | Regret, not reliability; idealised model |
| Control and operations researchers | The frontier, emulator and fork constructions | Two stores, common power ratio |
| Online-algorithms researchers | A resource-augmentation threshold with an exact answer | Losses change the answer |

## Why the problem matters

Storage fleets are sized with models that see the future, and operated by people who do not. This release shows that, in the simplest non-trivial case, the price of not knowing the future is exact and bounded without losses (never more than the shorter store's own energy) but jumps once conversion losses enter, so lossless sizing rules can understate what a real-time operator needs.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and NumPy and SciPy:

```sh
python -B -O run_all.py
python -B -O run_all.py --quick
```

The first command reruns every check in about ten minutes, one thread per check, and prints PASS or FAIL for each; the second runs 40 controller instances instead of 400. The release replay used Python 3.12 with NumPy 2.3.5 and SciPy 1.17.0 and reproduced every recorded output byte for byte. GitHub CI reruns the threshold values, the lossy cases and a short controller comparison on Linux, checks that the threshold and lossy outputs equal the recorded ones, and checks that a corrupted threshold formula fails.

## The most valuable next projects

- The exact requirement with conversion losses, inside the bracket the paper proves.
- Three or more stores when the longest duration is more than twice the shortest.
- The least addition that suffices over a fixed number of adverse episodes, or a fixed horizon.
- Unequal charge-to-discharge power ratios between the stores.
- How often adverse sequences occur in real residual-demand data, and what the premium means for expected unserved energy.

## What is in the evidence package

- `manuscript.pdf` (18 pages), `manuscript.tex` and the figure `threshold.pdf`.
- `code/run_all.py`: the single runner.
- `code/indep_check.py`, `code/necessity_check.py`, `code/lossy_lower_bound.py` and `code/thresholds.py`: the checks, with `code/certlp.py` as the shared exactly certified linear-programme layer.
- `code/make_figure.py`: redraws the figure.
- `code/results/`: the recorded outputs.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
