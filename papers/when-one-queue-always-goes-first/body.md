## Summary

**The picture.** One server faces a fixed backlog of waiting jobs of two kinds, and no new jobs arrive. Each time the server is free, it chooses which kind to take next. Each job earns a reward when its service starts. Waiting jobs may give up and leave, and a job that leaves earns nothing. A kind's service rate is one over its average service time, and its abandonment rate is one over its average patience. Two instincts conflict. Taking the quick jobs first gets more done in the time available. Taking the impatient jobs first saves them before they leave. The motivating examples are triage after a mass-casualty incident, where the patients who need long operations may also be those most at risk, and a call centre clearing a backlog after an outage. The mathematics here is about an idealised version of that choice: one server, no arrivals, no interruptions, and service and patience times that are independent and exponentially distributed. Within that model, the question below has an exact answer for two kinds of job.

**The question.** When is it optimal to give one kind strict priority, that is, to serve it first from every possible backlog? Optimal means that no other way of choosing, even one that adapts to the current backlog, earns a larger expected total reward.

- For two kinds of equal value, Argon, Ziya and Righter (2008) conjectured a product rule: the faster kind should go first whenever its service rate times its abandonment rate is at least the same product for the other kind. They had already proved the aligned case, in which the faster kind is also at least as impatient and at least as valuable (their Theorem 1 with Remark 1), and, within the conjecture, the cases in which one kind has a single waiting job (Proposition 7) and in which each kind abandons at least as fast as it is served (Proposition 5).
- For kinds of different value, Chen, Gayon and Lemaire (2023) proposed two checks: compare the reward rates, that is, the reward earned per unit of service time (reward times service rate), which is the reward-rate check; and compare the two orders when exactly one job of each kind is waiting, which is the two-job check. They conjectured that both checks are necessary, and that they are enough when the two kinds share a service rate, share an abandonment rate or have equal rewards. They added that the checks should also be enough when the kind proposed first is at least as fast and at least as valuable. Their own Theorem 1 had already settled the case in which both kinds share one service-time distribution, not necessarily exponential: there priority is optimal at every backlog exactly when the first kind is at least as valuable and the two-job check holds. Their Table 1 gave three sets of rates and rewards that pass both checks although priority fails at some backlog, so the checks are not enough in every case.

**What this release shows.**

> **With equal rewards, the product rule is exactly right.** If one kind is served faster, putting it first at every backlog is optimal exactly when its service rate times its abandonment rate is at least the other kind's product. This proves the conjecture of Argon, Ziya and Righter together with its converse.

- **Kinds of different value.** The two checks of Chen, Gayon and Lemaire are necessary. They are also enough in every case they conjectured: equal service rates, equal abandonment rates, equal rewards, and a first kind that is at least as fast and at least as valuable (Theorem 1(1)). This settles both parts of their conjecture and their added remark.
- **An exact break-even value.** For any four rates there is a critical ratio of the two rewards at or above which priority is optimal at every backlog. The paper identifies it exactly: either it equals the ratio required by the reward-rate check, or a calculation with exact arithmetic that is guaranteed to stop computes it (Theorem 1, Section 5).

**The surprise.** The two simple checks are not the whole story. The exact break-even reward ratio can be strictly higher than the smallest ratio that passes both checks, and the backlog that reveals the gap can be unexpectedly large. The clearest case is when the two kinds earn reward at the same rate per unit of service time. Then priority is optimal at every backlog exactly when the pair of average durations (patience of the first kind, service time of the second) is "smaller" than the opposite pair (patience of the second kind, service time of the first) in a precise sense called weak submajorisation: its sum is no larger, which is the two-job check, and its larger member is no larger, which is the extra condition. Call this the equal-reward-rate test; Figure 1 shows its regions. Whenever this test on the rates fails, the break-even ratio is strictly higher than the reward-rate check alone requires. It is then set at some finite backlog, which can be very large, and it is computed exactly by an algorithm that is guaranteed to stop. No fixed list of test backlogs can work for all rates (Proposition 10): for any finite list there are rates and rewards that pass both checks strictly, for which priority holds at every listed backlog and fails elsewhere. In the bank illustration below, which feeds published rates into the same one-server model with no arrivals and exponential times, priority to one group holds at every backlog of up to 436 jobs and first fails at 437.

**Beyond two kinds.** With several kinds the paper gives:

- a **half-rate rule**: if all kinds share one abandonment rate, service rates never increase along a proposed order, and every service rate is at least half the abandonment rate, then the order is optimal exactly when the score reward times (service rate plus abandonment rate) never increases along it; the half cannot be lowered (Theorem 11);
- an **exact test for orders that work for every decreasing reward rate**: an order is optimal for every set of rewards whose reward rates never increase along it exactly when every pair passes the equal-reward-rate test above, and such an order is found by sorting (Theorem 12);
- **worst-case losses**: when the kind put first has the higher reward rate, the largest shortfall of the fixed order from the best adaptive schedule, absolute or relative, is found by a finite exact calculation; with equal rewards, the better of the two fixed orders can be chosen the same way (Theorem 13, Corollary 14);
- the **best adaptive policy as a finite exception table**: when reward rates differ, the best schedule starts the kind with the higher reward rate except on a finite, computable set of backlogs, which can nevertheless be very large (Theorem 15);
- a **decision procedure for many kinds** with distinct reward rates, extended during review to ties among the lowest reward rates (Theorem 16, Proposition 17). It shows that the question can be decided, but its bounds are far too large to run.

**Examples.** The three published counterexamples of Chen, Gayon and Lemaire now have exact thresholds. Published estimates for 17 customer groups of a US bank's call centre (Ata and Kaşıkaralar 2026) show how often the conditions separate realistic numbers. That bank section is an illustration only: the model has one server, no arrivals and exponential times, while the call centre had arrivals and many agents, so nothing here is advice for any real service.

**What is not settled.** Models with arrivals, several servers or non-exponential times are outside the results, and the conclusions may change there. For many kinds, it is open whether a finite test exists when reward rates tie higher in the order, outside a final block of kinds whose pairs all pass the equal-reward-rate test. No simple sufficient condition is known for three or more kinds beyond the special cases above. There is no bound in advance on how large the finite certificates and exception tables can be; examples need millions of backlogs.

## Summary for specialists

Class 1 has service rate $m$, abandonment rate $a$ and reward $w$; class 2 has $n$, $b$ and $v$. Rewards are earned at the start of service, and $p=mw$, $q=nv$ are the reward rates. $\mathrm{SP}$ starts class 1 whenever one is waiting. The two comparisons of Chen et al. are $p\ge q$ and $C=\frac{wa}{n+a}-\frac{vb}{m+b}\ge 0$. With $K$ classes, class $k$ has service rate $\mu_k$, abandonment rate $\gamma_k$, reward $w_k$ and reward rate $p_k=\mu_kw_k$.

- **Theorem 1.** There is a critical ratio $\rho(m,n,a,b)$ such that $\mathrm{SP}$ is optimal at every backlog iff $w/v\ge\rho$. (1) Both comparisons are necessary; they suffice if $m=n$, $a=b$ or $w=v$, and also if $m\ge n$ and $w\ge v$, or $m\ge n$, $m\ge a$ and $n\ge b$. (2) $\rho=n/m$ iff $\frac1a+\frac1n\le\frac1b+\frac1m$ and $\min(a,n)\ge\min(b,m)$, that is, $(1/a,1/n)$ is weakly submajorised by $(1/b,1/m)$. (3) Otherwise $\rho>n/m$, a finite state attains the critical comparison, and a terminating exact computation gives $\rho$, rational for rational rates.
- **Corollary 7.** With equal rewards and $m>n$, $\mathrm{SP}$ is optimal at every backlog iff $ma\ge nb$.
- **Proposition 10.** For any finite set of states there are rates and rewards passing both comparisons strictly for which $\mathrm{SP}$ is optimal from each listed state but fails elsewhere.
- **Theorem 11.** With a common abandonment rate $d$ and $\mu_1\ge\cdots\ge\mu_K\ge d/2$, the order is optimal at every backlog iff $w_k(\mu_k+d)$ is non-increasing; the bound $d/2$ is sharp.
- **Theorem 12.** For any fixed order, these are equivalent: every ordered pair satisfies the equal-rate condition of Theorem 1(2); the order maximises expected busy time at every backlog; the order is optimal at every backlog for every reward vector with $p_k$ non-increasing along it.
- **Theorem 13 and Corollary 14.** If $p>q$, the worst absolute and relative losses of $\mathrm{SP}$ over all backlogs are attained in a computable rectangle; at $p=q$ the worst relative loss is also finitely computable; if $p<q$ the absolute loss is unbounded. With equal rewards, $m>n$ and $ma<nb$, the fixed order with the smaller worst relative loss is found by a finite calculation, and the slower-first supremum is exactly $1-n/m$.
- **Theorem 15.** If $p>q$, starting class 1 is strictly optimal at every mixed state outside a finite rectangle, and a terminating test gives the complete exceptional set.
- **Theorem 16 and Proposition 17.** For $K$ classes with separated reward rates, a computable finite set of states, independent of the rewards in the region, decides optimality of the order with exact arithmetic; the result extends to ties confined to a compatible tail, and in particular to ties at the lowest reward rate. The bounds are far too large to run.

## Technical account

![Two panels, each a square plot of class-2 mean patience against class-1 mean patience from 0 to 3. A large teal region marked class 1 first at every backlog lies above a dashed diagonal line; below it a grey region marked two-job test fails; along part of the boundary a plum region is marked premium needed. Left panel: class 2 slower, with the plum region a triangle at the lower left. Right panel: class 2 faster, with the plum region a thin band between two parallel diagonals to the right of the line where class-1 mean patience equals one.](/assets/figures/when-one-queue-always-goes-first-regions.png "Figure 1 of the paper. Theorem 1(2) at equal reward rates, in units of the class-1 mean service time; left, class 2 slower (n = 0.8); right, class 2 faster (n = 1.25). In the teal region strict priority to class 1 is optimal at every backlog. In the plum region the two-job comparison holds but the second condition fails, so a reward premium is needed. In the grey region the two-job comparison already fails. The dashed line is where the two-job comparison is exactly zero.")

**A deviation test.** The paper first writes the problem as a Markov decision problem on the counts of waiting jobs and shows that a fixed priority order is optimal exactly when no single decision to deviate from it, followed by the order, does better (Lemma 2). The sign of that one-step deviation is then studied as a function of the backlog.

**Swapping two jobs.** Sufficiency is proved by comparing two schedules that differ only in the order of two designated jobs. While a job is in service, the other waiting jobs abandon independently, so the comparison can be written with positive "waiting operators" that describe what survives a service period. The gain from the swap equals the two-job comparison plus a term built from these positive operators (Lemma 5), and a shift rule for the operators (equation 4) lets the sign of that term be controlled case by case; this proves the sufficiency statements of Theorem 1(1). Table 4 of the paper lists which statement is proved under which hypothesis.

**The exact threshold.** When the two checks pass but are not sufficient, the critical ratio is the largest of the ratios at which single deviations break even. The paper bounds the deviations outside a finite rectangle of backlogs by two exterior bounds, so the maximum is attained inside the rectangle and can be found with exact arithmetic (Section 5, Lemma 9). For the first published counterexample the threshold is set by one class-1 job and seven class-2 jobs; for the second, by 73 class-1 jobs and one class-2 job. For one choice of rates, the ratio that sets the threshold keeps increasing along the first column of backlogs until about 3.5 million class-1 jobs (computed in double precision), which shows how large such certificates can become.

![Two panels of complete optimal first actions on logarithmic vertical axes. Left: published example 2, with class 1 jobs from 0 to 12,000 across and class 2 jobs from 1 to a few hundred up; a dark teal region where starting class 2 is optimal covers the lower left and ends near 11,600 class 1 jobs, with pale plum elsewhere marked start class 1. Right: Retail node 3 and Platinum groups, Retail jobs from 0 to 800 across and Platinum jobs from 1 to 10,000 up; a dark teal region marked Platinum covers most of the plot, ending near 800 Retail jobs, with a stepped lower edge beginning near 436 Retail jobs, and pale plum elsewhere marked Retail.](/assets/figures/when-one-queue-always-goes-first-policy.png "Figure 2 of the paper. Complete regions where the optimal first action is class 2 (dark teal): left, published example 2; right, the Retail node 3 and Platinum groups of the bank illustration at equal rewards, in the one-server model with no arrivals and exponential times. All mixed states outside the teal region start class 1, including those beyond the axes shown. With 700 Retail jobs the optimal start is Platinum exactly for 38 through 1,393 Platinum jobs.")

**The adaptive optimum.** When the reward rates differ, the best schedule starts the kind with the higher reward rate everywhere outside a finite rectangle (Theorem 15). Inside it the exceptions can be numerous: 1,098,867 backlogs for the second published example and 3,397,010 for the Retail node 3 and Platinum groups of the bank illustration (same one-server model, no arrivals, exponential times). Figure 2 shows both maps. The maps are not monotone: in the bank example, with 700 Retail jobs the best start is Platinum only for 38 through 1,393 Platinum jobs.

**The published examples.** The four-place inputs of the three counterexamples of Chen et al. (their Table 1), treated as exact rationals, give the following. Each published reward ratio passes both checks but lies below the exact threshold. A backlog $(i,j)$ has $i$ class-1 and $j$ class-2 jobs.

| Row | Smallest ratio passing both checks | Published reward ratio |
|---|---|---|
| 1 | 1.22422925 | 1.22842731 |
| 2 | 0.87166900 | 0.89173488 |
| 3 | 0.88440776 | 0.89065582 |

| Row | Exact threshold | Set at backlog |
|---|---|---|
| 1 | 1.23184398 | (1, 7) |
| 2 | 0.90781913 | (73, 1) |
| 3 | 0.89066529 | (10, 1) |

The thresholds are rounded for display; the package records the exact fractions. At the published rewards priority first fails at a total of 4, 4 and 11 jobs respectively, and the largest relative shortfall of priority from the best schedule is 0.081%, 1.185% and 0.000496%.

**The bank illustration.** Ata and Kaşıkaralar (2026) report mean service times and estimated mean patience times for 17 customer groups of a US bank's call centre, from calls in 2003 recorded in the US Bank database of the Service Engineering Enterprise (SEE) Laboratory at the Technion. The paper uses only those published summary figures, transcribed with citation; the SEE Laboratory records themselves are credited and not redistributed. It treats each pair of groups as rate inputs to the model, which has one server, no arrivals and exponential times. At equal rewards, 92 of the 136 pairs admit an order that is optimal at every backlog, and 44 admit neither. Of the 92, 53 keep their order when each of the four rates moves independently by up to 5%, and 23 when they move by up to 10%. For the Retail node 3 and Platinum groups, Platinum first is optimal at every backlog of up to 436 jobs and first fails at 436 Retail jobs and one Platinum job, where almost all jobs would abandon in the model. Serving the slower group first then has the smaller worst relative shortfall: at most 0.29%, against 5.87% for serving Retail first. These numbers illustrate the theorems. They make no operational, causal or savings claim about the bank.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a complete written proof. A Coq 8.20.1 development checks, from the first-event optimality equations, the equal-reward equivalence (`equal_iff`), both necessary inequalities (`rate_necessary`, `pair_necessary`) and specified two-class sufficient conditions (`optimal_pair`, `conjecture`); it does not formalise the link from the stochastic model to those equations (Lemma 2), the many-class results, the certificates or the numerical examples. The computations use exact rational arithmetic or outward-rounded integer bounds, apart from two size examples computed in double precision, and two separate dynamic programmes agree on every decision checked, including 53,125,102 decisions across the 88 bank maps. Seven separately written programs recompute the main numbers from the model statement alone. At release the frozen package was replayed once from a fresh copy: `verify.py` passed with every expected line, the Coq kernel check passed, the seven checks matched their recorded outputs (the bank check apart from its optional transcription step, which is skipped without the source text), and deliberately altered copies of a recorded output and of a Coq statement were rejected. GitHub CI on Linux reruns `verify.py` and the seven checks.

**Assurance.** The research, proofs, code and text were developed with substantial AI assistance. The proofs were read line by line by an AI reviewer and audited adversarially by a second AI model, one audit per headline claim and a second round for the revised proofs; every objection and its disposition is in `REVIEW.md`. These are AI-assisted internal checks. The work is **not peer reviewed**, and only the two-class statements listed above are machine-checked.

**Limitations.**

- The model has one server, no pre-emption, no arrivals, independent exponential service and patience times, and rewards earned at the start of service. With arrivals, several servers or non-exponential times the shift identities behind the proofs need separate justification, and the conclusions may change.
- The finite certificates and exception tables are guaranteed to terminate but have no size bound in advance; examples need millions of backlogs.
- The many-class decision procedure (Theorem 16, Proposition 17) is a decidability result. Its bounds are far too large to run, and no implementation is supplied.
- The bank section feeds published summary estimates from an operation with arrivals, many agents and staffing constraints into a model with one server, no arrivals and exponential times. Exponential hazards and independence are not established for those data, and the 136 pairs are not independent observations.

## Relationship to earlier work

The conjectures are due to Argon, Ziya and Righter (2008, Section 4) and to Chen, Gayon and Lemaire (2023, Section 3). Argon et al. had already proved the aligned case, in which one kind is both quicker to serve and quicker to abandon and at least as valuable (their Theorem 1 with Remark 1), the cases in which one kind has a single job (Proposition 7) and the region in which each kind abandons at least as fast as it is served (Proposition 5). They also proved threshold structure in parts of the parameter space and observed numerically that optimal policies need not be monotone. For a common general service-time distribution, Chen et al. proved that priority is optimal at every backlog exactly when the first kind is at least as valuable and the two-job comparison holds (their Theorem 1); they obtained sufficiency by combining results of Ross (2015) and Jacobson, Argon and Ziya (2012) and proved necessity themselves, and their Table 1 showed that the two checks are not sufficient in general. Gayon, Chen and Lemaire (2021) reported necessity when pre-emption is allowed and sufficiency for three jobs. Salch, Gayon and Lemaire (2013) gave optimal static lists for a different objective in which late jobs are still processed. Asymptotic index results (Glazebrook et al. 2004, as summarised by Argon et al.; Atar, Giat and Shimkin 2010), studies of competing queues with arrivals (Down, Koole and Lewis 2011; Bhulai, Blok and Spieksma 2022), heuristics by approximate dynamic programming (Li and Glazebrook 2010), asymptotic clearing control (Yu, Iravani and Perry 2025) and approximation guarantees for selection with expiry (Xu, Ghuge and Perez-Salazar 2026) concern different regimes or objectives; the present results concern exact optimality among all adaptive schedules at every finite backlog. Earlier Evidence Press releases on [worst-case queueing delay](https://evidencepress.org/releases/worst-case-queueing-delay-two-moments/), [dispatching to two fluid queues](https://evidencepress.org/releases/fluid-queue-optimal-dispatch/), [waiting for a compatible kidney](https://evidencepress.org/releases/waiting-for-a-compatible-kidney/) and [pass-and-swap queues](https://evidencepress.org/releases/pass-and-swap-bounded-swaps/) concern different models and are not cited by the paper. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Researchers in stochastic scheduling | Exact conditions and thresholds for strict priority with abandonment | One server, no arrivals, exponential times |
| Queueing and operations researchers | Certified worst-case losses of fixed orders; exception tables for the adaptive optimum | Tables can be very large |
| Those modelling triage or call-centre backlogs | A benchmark for when simple priority rules are exactly right in the idealised model | The model has one server, no arrivals and exponential times; not operational advice |

## Why the problem matters

Priority rules are attractive because they are simple to state and to follow. Whether one is exactly optimal, or merely close, matters for anyone who designs or evaluates them. For two kinds of job with abandonment, the question was posed as a conjecture in 2008 for equal rewards and in 2023 for general rewards. An exact answer, including where the simple checks fail and by how much a fixed order can lose, gives a clean benchmark for heuristics and for richer models. The benchmark is for an idealised model with one server, no arrivals and exponential times; applying it to triage or call-centre practice would need models with arrivals and several servers.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with Python 3.9 or later (standard library only), one thread for numerical libraries (`OMP_NUM_THREADS=1`), and without the `-O` flag:

```sh
shasum -a 256 -c SHA256SUMS          # or sha256sum -c SHA256SUMS on Linux
python3 -B verify.py                 # about 80 s; regenerates 16 numerical outputs and must print every PASS line in VERIFICATION.md
sh formal/check.sh                   # with Coq 8.20.1; about 17 s; must end "Kernel check passed for Priority and Necessity with all dependencies."
cd checks && python3 -I -B t1_crosscheck.py   # likewise t2 to t6 (t5_bank.py ../code/bank17.csv); t7 needs SymPy
```

The outputs of the seven checks are recorded in `checks/results.txt`; without the unshipped source text, `t5_bank.py` reports its transcription step as skipped. `code/lookup.py` reads the certified decision tables, and `code/choose.py`, `code/priority.py` and `code/adaptive.py` apply the rules to new rates and rewards in exact arithmetic (see `README.md`). The release replay, its interpreters and its negative controls are recorded in `REPLAY_RECEIPT.md`.

## The most valuable next projects

- A finite test for many kinds when reward rates tie higher in the order, outside a final block whose pairs all pass the equal-reward-rate test, where the comparison used in the proof can be exactly zero.
- Simple sufficient conditions for three or more kinds: the pairwise conditions are necessary but, as the sharpness example of Theorem 11 shows, not sufficient.
- Whether the single-interval structure seen in all 88 computed bank maps holds in general.
- Models with arrivals or several servers, where the shift identities behind the proofs need new justification.

## What is in the evidence package

| Path | Contents |
|---|---|
| `priority.pdf`, `priority.tex` | The paper (34 pages) and its LaTeX source; `regions.pdf` and `policy.pdf` are Figures 1 and 2 |
| `code/` | Exact programs for thresholds, losses, adaptive tables, bank maps and ordering, the decision tools and the figure scripts; `bank17.csv` holds the transcribed bank summary rates |
| `evidence/` | Recorded outputs, certificates and decision intervals; `novelty.md` records the dated literature search and `data-notes.md` the data provenance |
| `independent/`, `finite/` | Separate recomputations and finite-domain outputs run by `verify.py` |
| `checks/` | Seven programs written from the model statement alone, with their recorded outputs |
| `formal/` | The Coq development, its check script and the verification transcript |
| `verify.py` | Regenerates and compares every numerical output in a temporary copy |
| `README.md`, `VERIFICATION.md`, `REVIEW.md`, `AI_INDEX.md` | Guides and assurance records |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `LICENSE.md`, `licences/`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT), citation, digests |
