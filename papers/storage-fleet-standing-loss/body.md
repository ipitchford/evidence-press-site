## Summary

**The picture.** Electricity grids now contain very large numbers of batteries: grid-scale units, home batteries, electric vehicles and hot-water tanks. Market and planning models cannot carry one set of variables for every device, so planners replace the fleet by a few "virtual batteries". If the replacement is exact, the small model can follow every combined charging and discharging schedule the real fleet can, and nothing more.

**The question.** How many virtual batteries, of the same physical kind as the real ones, does an exact replacement need? The answer turns on standing loss: the small share of stored energy that leaks away in every interval, described by a retention factor $\gamma$ (the share that remains after one idle interval).

**What this release shows.**

> **Without leakage, three virtual batteries are enough; with any leakage, no fixed number is.** With no standing loss, any initially empty fleet of short-duration batteries (each fills in at most three intervals) is replaced exactly by three virtual batteries, however many devices and however long the plan. With any standing loss, for every number $N$ there is a fleet that needs $N$ virtual batteries, even if they may have any power limits, sizes and starting charge.

- **The catch is the horizon.** The experiment that tells the fleets apart is long, so the honest summary is that the number needed grows with the planning horizon. At a retention of 0.999 per interval, the first nontrivial example needs 5,487 intervals.
- **At a fixed horizon the count is bounded again.** For initially empty fleets with equal charge and discharge limits, the number needed at a fixed horizon does not depend on the fleet size. Exact computation shows that $T$ virtual batteries suffice for horizons up to 6 intervals at retentions 1/3 and 1/2, and up to 7 at 1/2. That this holds for every horizon is a conjecture, not a result.
- **A safe planning model.** A lossless model whose schedule in each interval is scaled down by the leakage accumulated so far is always feasible for the leaky fleet, and keeps at least the share $\gamma^{T-1}$ of an initially empty fleet's flexibility: 0.97725 over 24 intervals and 0.84613 over 168 at retention 0.999 per interval.
- **Awkward numbers and real data.** A compiler shows why recording an efficiency of 0.9001 instead of 0.9 can blow up an exact model from a bound of 405 battery types to 364,540,500, and how certified inner and outer models avoid this. For 277 Californian batteries the optimal schedules are pinned down by certificates checked in exact arithmetic.

**What this does not change.** The model is idealised: one connection point, no network, constant parameters. The impossibility result is a worst case that needs long horizons and finely tuned battery sizes; it says nothing about day-ahead models of typical fleets. Virtual batteries with their own or time-varying leakage are not covered. The data example uses no standing loss and declared, not measured, operating assumptions, and no operational, financial or emissions outcome is shown.

## Summary for specialists

A store has capacity $E_i$, stock $x_{it}$, discharge limit $p_i$ and charge limit $q_i$, and evolves as $x_{it} = \gamma x_{i,t-1} + u_{it}$ with $0 \le x_{it} \le E_i$ and $-p_i \le u_{it} \le q_i$. The fleet exposes only the aggregate input $U_t = \sum_i u_{it}$. Two fleets are *exactly equivalent on horizon $T$* if their sets of attainable aggregate input sequences coincide. A store has symmetric ports if $p_i = q_i = \rho_i$, and normalised duration $E_i/\rho_i$.

- **Theorem 1 (no standing loss).** With $\gamma = 1$, a common port ratio $n : m$ and $K = \max_i \lceil E_i/\rho_i \rceil$, a fleet is exactly equivalent, on every horizon, to a fleet of at most $K(K+3)/2$ stores, and at most $K$ if it starts empty; every initially empty symmetric-port fleet with $E_i/\rho_i \le 3$ is exactly equivalent to at most three stores.
- **Theorem 3 (standing loss).** For $0 < \gamma < 1$ and every $N \ge 1$ there is a horizon $T_N(\gamma)$ and an initially empty fleet of $N$ symmetric-port stores with $E_i/\rho_i < 3$ such that every exactly equivalent same-retention fleet has at least $N$ stores, whatever their port limits, capacities and initial stocks.
- **Corollary 4.** $T_N(\gamma)$ grows linearly in $N$, so the worst-case number of same-retention stores grows at least linearly with the horizon.
- **Theorem 6 and Conjecture 7.** At a fixed horizon $T$, initially empty symmetric-port fleets with common retention and bounded duration are exactly equivalent to a number of stores that does not depend on the fleet. Exact enumeration gives the bounds in Table 3; Conjecture 7 (not proved) states that $T$ stores suffice for every $T$ when $0 < \gamma \le 1/2$.
- **Theorems 8 and 10.** With $D_\gamma = \mathrm{diag}(1, \gamma, \dots, \gamma^{T-1})$, the lossless planning model gives an inner model of the leaky fleet that keeps the radial factor $\gamma^{T-1}$ for empty fleets, and the same fraction of served energy from any initial stock under common charging directions.
- **Proposition 11.** A rational port-ratio compiler gives certified inner and outer models.

For an empty fleet the planning guarantee reads, with $\mathcal{P}_\gamma(0)$ the set of attainable aggregate input sequences at retention $\gamma$,

$$\gamma^{T-1}\,\mathcal{P}_\gamma(0) \subseteq D_\gamma\,\mathcal{P}_1(0) \subseteq \mathcal{P}_\gamma(0),$$

so the scaled lossless model never promises flexibility the leaky fleet lacks, and keeps at least the share $\gamma^{T-1}$ of it.

## Technical account

**Why three stores suffice without leakage.** When nothing leaks, each store's feasible trajectories can be cut, by a classical floor-interpolation identity, into at most three pieces with integer parameters. Pieces with the same parameters add up, so a fleet of any size collapses to a small fixed list of store types; for empty stores of duration at most three, only three remain (Theorem 1).

**Why leakage breaks this.** With leakage, the paper builds a probe: a fixed pattern of full-rate charging and discharging that the aggregate alone can follow. Sampling the total stock at regular times gives a sequence whose discrete curvature is spiked at chosen places. A single leaky store, whatever its limits, size or starting charge, can bend this sequence at no more than two adjacent sample points, so a target fleet with $N$ separated spikes needs at least $N$ stores (Theorem 3). The pattern must be repeated long enough to separate the spikes, which is why the horizon grows with $N$ (Corollary 4, Table 2).

**Why a fixed horizon bounds the count again.** For one empty store with symmetric ports, the set of feasible trajectories over $T$ intervals, scaled by the store's size, changes shape only at finitely many durations. Between neighbouring breakpoints the set is an exact mixture of its shapes at the two ends, so any fleet can be rewritten as a weighted combination of stores whose durations are breakpoints (Lemma 5, Theorem 6). Enumerating every basis of the one-store linear programme in rational arithmetic finds the breakpoints for small horizons.

**The planning model.** Scaling each interval's input by $\gamma^{t-1}$ turns any lossless schedule into a feasible leaky one, and the bound $\gamma^{T-1}$ is the best factor of this construction. The absolute error is at most $(1-\gamma)(T-1)$ times the total capacity plus a power term (Proposition 9).

**The compiler and the certificates.** Exact reduction needs a common rational ratio $n : m$ between charge and discharge limits, and the number of types grows with $n$ and $m$. An efficiency of 0.9 gives ratio 10 : 9 and a bound of 405 types; 0.9001 gives 10000 : 9001 and a bound of 364,540,500. The compiler instead rounds each store's ratio to an admissible nearby rational, with a tolerance, and certifies inner and outer models. For the Californian fleet, a verifier that uses only rational arithmetic, linear-programming weak duality and convexity brackets the optimal load-shaping objective:

$$\begin{aligned} J^* &\ge 67.427971819160,\\ J^* &\le 67.427972233287\end{aligned}$$

with efficiency 0.9001 and tolerance 1.001, and

$$\begin{aligned} J^* &\ge 67.003696431465,\\ J^* &\le 67.003702604222\end{aligned}$$

for the compiled lossless model. The relative gaps are $6.1 \times 10^{-9}$ and $9.2 \times 10^{-8}$.

| Retention $\gamma$ | Bounds at $T = 2, \dots, 6$ | At $T = 7$ |
|---|---|---|
| 1 (no loss) | 2, 3, 3, 3, 3 | |
| 1/3 | 2, 3, 4, 5, 6 | |
| 1/2 | 2, 3, 4, 5, 6 | 7 |
| 4/5 | 2, 4, 5, 8, 11 | 13 |

The table shows computed upper bounds on the number of same-retention stores that suffice for empty symmetric-port fleets with $E/\rho \le 3$ (part of Table 3; the paper also gives 3/5, 2/3 and 9/10). For $\gamma \le 2/3$ the proved lower bound is $\lfloor (T-1)/2 \rfloor$.

## Evidence, assurance and limitations

**Evidence.** Every general result has a written proof in the paper. Independent exact computations check the lower-bound witness (ramps, knots and curvature for nine retentions and $N = 2, 3, 4$; an exhaustive search over 6,054 replacement pairs), the three-store construction on 40 random lossless fleets, and the planning maps with both sharpness examples. The witness horizons of Table 2 are recomputed in integer arithmetic, and the fixed-horizon bounds by enumerating every basis in rational arithmetic. The store counts come from 981 operating battery records in the EIA-860 inventory for 2025, and both certificates check 13,296 state constraints and 277 primal–dual equalities against hashed input files. The release replay reran everything from a fresh copy and reproduced the recorded outputs; two deliberately corrupted checks were rejected.

**Assurance.** Internal AI-assisted checking only: two five-role AI-assisted review panels of an earlier write-up, a verification review of the revision, and two independent AI proof audits (the second on this manuscript, including the fixed-horizon theorem), with every objection dispositioned in `REVIEW.md`. This is not peer review and not independent reproduction. The research, proofs, computations and drafting were carried out with AI assistance.

**Limitations.**

- The model is idealised: one connection point, no network limits, constant parameters, no degradation.
- The lower bound is a worst case. Its witnesses need long horizons and finely separated capacities; it does not say that typical fleets resist compression over a day-ahead horizon.
- Replacement batteries are assumed to share the fleet's retention factor; replacements with their own or time-varying retention are not covered.
- The fixed-horizon counts are computed only for small horizons. That $T$ stores suffice at every horizon when $\gamma \le 1/2$ is a conjecture.
- The data application uses no standing loss and declared operating assumptions (usable nameplate capacity, pseudo-random starting charge, chosen efficiencies). No operational outcome is shown, and no financial or emissions result is claimed.

## Relationship to earlier work

Mukhi, Loho and Abate describe the exact aggregate flexibility of storage and loads with generalised polymatroids, and Remark 4 of the arXiv version of their paper notes an obstruction for leaky devices. That remark concerns one way of representing the feasible set; Theorem 3 here concerns the number of same-retention stores in an exact replacement, and neither result implies the other.

Virtual battery and inner-approximation models are well established: Hao and colleagues and Zhao and colleagues for thermostatic loads, Al Taha, Vincent and Bitar for electric vehicles, Nazir and colleagues for unions of inner approximations, and Öztürk and colleagues for a comparison of approximation algorithms. Evans, Tindemans and Angeli give optimal served-energy policies and recovery guarantees for aggregated storage, Angeli, Dong and Strbac give exact aggregate models with constraints that grow with the horizon, and Elsaadany and Almassalkhi study when aggregate battery models can be realised. The floor-interpolation identity behind Theorem 1 is classical in discrete convex analysis (Murota and Shioura). The paper makes no priority claim.

The Evidence Press release [Exact capacity needed to replace hindsight](/releases/two-store-hindsight-capacity/) is thematically related: it also concerns storage modelling, but asks a different question (how much extra capacity a real-time operator of two stores needs) and uses a different method. Neither release builds on the other.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Market and planning modellers | When a few virtual batteries are exact | Idealised model |
| Aggregators of home batteries and vehicles | A safe lossless model with a known loss | Fraction bound only |
| Optimisation researchers | Witness, basis and compiler methods | Same retention only |

## Why the problem matters

Planners routinely shrink battery fleets to a few virtual batteries. This release shows where that is exact and where it cannot be: without leakage a tiny model is exact at every horizon, while any leakage means no fixed-size model of the same kind is exact over arbitrarily long horizons. It also gives a simple planning model whose cost of ignoring leakage is known in advance.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later:

```sh
python -B run_all.py --full
python -B run_all.py
```

The first command reruns every check, one at a time with one thread each, in a little over two minutes, and prints PASS or FAIL for each step. The second skips the two $T = 7$ entries of Table 3. The core checks need only the Python standard library; the store counts need NumPy and the figure needs Matplotlib, and each is skipped with a notice if missing. The release replay used Python 3.12 with NumPy 2.3.5 and Matplotlib 3.10.7 and reproduced the recorded outputs, apart from solver run times and the redrawn figure's layout. GitHub CI reruns every check except the $T = 7$ entries and the figure on Linux, compares the outputs with the recorded ones, and checks that a certificate with a falsified bound is rejected.

## The most valuable next projects

- Prove or refute that $T$ virtual batteries suffice at horizon $T$ when the retention is at most 1/2 (Conjecture 7).
- Find how fast the exact count grows with the horizon for retention near 1, where the computed bounds and the proved lower bound differ by about a factor of two.
- Extend the lower bound to replacements with their own or time-varying retention.
- Measure how far real fleets, with leakage and measured parameters, can be compressed over day-ahead and week-ahead horizons.

## What is in the evidence package

- `manuscript.pdf` (15 pages), `manuscript.tex` and the figure `figure1.pdf`.
- `code/run_all.py`: the single runner.
- `code/indep_checks.py`, `code/fixed_horizon_counts.py` with `code/breakpoints.py`, `code/witness_horizons.py`, `code/quoted_numbers.py` and `code/inventory_summary.py`: the exact checks.
- `code/certificates/`: the two exact certificates and their standard-library verifier.
- `code/pipeline/`: the compiler and the store-count script; `code/data/`: the EIA extracts and the optimiser outputs that the certificates hash.
- `code/results/`: the recorded outputs; `code/make_figure.py` redraws the figure.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
