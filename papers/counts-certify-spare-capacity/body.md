## Summary

**The picture.** A shared computing service holds one slot for each open request. You can count how many slots are in use at a moment you choose, and you can switch on a detector that notices the next arrival. You cannot see how long each request stays. Some are over in a fraction of a millisecond, others last for days. You want to promise that use will not rise by more than a small number during the next hour. Every count and every arrival you record costs something, and you are allowed to say "no promise". This is an illustration: no service data are used.

**The question.** How few records are enough for a promise that can be trusted, and does that number have to grow as the service gets busier?

**Why it is hard.** Requests that come and go between two counts leave no trace, yet if several of them overlap, the promise fails. Two cheap tests help:

- **Widely spaced counts.** If long visits were common, the counts would disagree.
- **Probes.** Count, wait for the next arrival, then count again after a random delay to see whether that visitor is still there. This shows how much time short visits take up.

Two things escape both tests. If a count needs a moment's notice, the first instants of every visit are hidden from a probe. And rare visits of middling length are too rare for the probes and too brief for the spaced counts.

**The answer.**

> **Set aside part of the risk you tolerate for what the cheap tests cannot see. If something is left, and you can wait, a fixed number of records is enough however busy the service is. If nothing is left, the number of records must grow with the arrival rate, whatever the strategy.**

- **The part set aside** covers the middling visits you are prepared to allow for, and the short visits that probes cannot tell from those of a quiet system.
- **You can pay for a danger that is not there.** When nothing is left, the cost grows even on some quiet systems that have no middling visits at all.
- **Waiting matters too.** The smaller the risk left over, the longer you must watch. In order of magnitude, the wait grows like one over the risk left, and the cost in records like one over its square, until simply counting very often is cheaper. These are orders, not a recipe.

**What this does not say.** The limit on middling visits is an assumption that has to come from outside, for example from an enforced time-out. The procedure never tests it. All examples are synthetic, and no operating benefit is shown. Nothing here should be used for hospital beds or staffing.

## Summary for specialists

**Model.** Visitors arrive in a stationary Poisson process and stay for independent times with an unknown distribution; nobody is refused (an M/G/∞ system). The arrival rate lies between $L$ and $2L$, with $L$ known. At time $T$ the observer either certifies that occupancy will rise by at most $k$ during the next horizon $H$, or abstains.

**What a valid rule must do.** A certificate is unsafe if the overload risk, given everything observed, exceeds a tolerance $\alpha$. A valid rule rarely issues an unsafe certificate and normally certifies a *quiet* system, one in which two counts a horizon apart seldom differ.

**Scales.** The risk budget is $\theta = -\log(1-\alpha)$. The scale $\delta$ is set by

$$\frac{1}{\delta} = \Bigl(\frac{LH}{k!}\Bigr)^{1/k}.$$

A visit is *short* if it lasts at most $R = C\delta/L$, where the observer chooses the constant $C$. It is *intermediate* if it lasts between $R$ and $H$, and *long* beyond that. The allowance $\omega$ is the largest expected number of intermediate visits per horizon. A count must be requested a time $rR$ in advance. A system is quiet if, of the visitors present at one moment, at most $d_0\delta$ are expected to have left a horizon later, where the constant $d_0$ is also chosen by the observer.

**Theorem 1 (the dividing line).** Let $f(r) = d_0 + (2C - d_0)r$. This is the largest short-visit occupancy, in units of $\delta$, that probes cannot tell from a quiet system. If

$$\omega + 2f(r)^k < \theta,$$

then for every long enough fixed $T$ the expected cost, in the worst case over quiet systems, stays bounded as $L$ grows. Otherwise it is at least of order $1/\delta$ for every fixed $T$. That lower bound holds even if the observer sees all arrivals free of charge and learns how long each occupant has been present.

**Theorem 2 (near the line).** Let $\varepsilon = \theta - \omega - 2f(r)^k$ be the unused risk. If $T$ is at least a large multiple of $H/\varepsilon$, the least cost is of order $1/\varepsilon^2$ until dense counting is cheaper. If $T$ is below a small multiple of $H/\varepsilon$, or nothing is left, dense counting is needed. Its cost is of order $1/\delta$, reduced by at most a factor logarithmic in $T/H$ when $\omega > 0$.

**Where the orders match.** Matching upper and lower orders are proved only for observation times from a multiple of $H$ up to $H/\delta$, and not when $T$ is within a constant factor of $H/\varepsilon$.

**Theorem 3 and Proposition 1.** Theorem 3 gives explicit observation times that are necessary, and others that are sufficient, for bounded cost. Proposition 1 shows that the cost grows at least linearly in $C$; this is a lower bound only.

## Technical account

**One probe.** The detector is off except between the first count and the next arrival. The second count is taken after a random delay, so that many probes together estimate how long short visits last.

![One probe: a first count, the detector switched on until the next arrival, and a second count after a random delay](/assets/figures/counts-certify-spare-capacity-probe.png "From Figure 1 of the paper. R is the length of the longest short visit, Vⱼ the time until the next arrival after the first count of probe j, and ℓ the notice a count needs.")

**Why the line is where it is.** Take a reserve of one. An overload then needs a visitor to arrive while another new visitor is present. If short visits keep $g\delta$ slots busy on average, this happens up to $2g$ times per horizon. Probes cannot examine the first $rR$ of a visit, so a system whose very short visits are stretched to that length looks quiet to every probe, while its occupancy is $f(r)\delta$. It uses $2f(r)$ of the risk budget. With a reserve of $k$ the same argument gives $2f(r)^k$. In the worst case every intermediate visit meets a pile-up of short ones and causes an overload, which uses a further $\omega$.

![The dividing line for reserves of one, two and three: a fixed number of records is possible below each curve](/assets/figures/counts-certify-spare-capacity-boundary.png "From Figure 2 of the paper, for one choice of the constants C and d₀.")

**Why the other side is expensive.** The proof builds two systems, one quiet and one unsafe, that give nearly the same record unless about $1/\delta$ counts are made. A valid rule must usually certify the first and rarely the second, so it has to make that many counts.

**When the contrast matters.** With 20,000 expected arrivals per horizon, $1/\delta$ is 20,000 for a reserve of one, 100 for two and 14.9 for three. For larger reserves there is little to gain.

**One synthetic example.** Take a reserve of two, a tolerated risk of 5% and at least 20,000 arrivals per horizon.

- The rule records at most 418 counts and 90 arrivals.
- An unsafe certificate has probability at most 0.0495. A quiet system is certified with probability at least 0.917.
- The planning deadline is 260 horizons.
- If the horizon is an hour, a short visit lasts at most about 0.2 milliseconds, and the equipment must accept requests as little as about 20 microseconds ahead.
- A certificate is issued only if 237 hourly counts all agree.

This is a demanding regime: a very still population with a fast stream of brief visits passing through it.

## Evidence, assurance and limitations

**Evidence.** The theorems rest on written proofs in the paper. The numbers in the examples are certified by interval arithmetic with outward rounding, and the pairs of systems behind the lower-bound table are built in exact rational arithmetic. A simulation of the whole procedure certified two quiet systems in 97% of 4,000 runs each, and never certified two unsafe ones. That checks the bookkeeping, not the theorem. The release replay reran every check from a fresh copy and passed, and three deliberately altered inputs were rejected.

**Assurance.** Internal AI-assisted checking only: a five-role review of an earlier draft, proof audits by two AI systems and a verification review, with every objection answered in `REVIEW.md`. The paper has not been peer reviewed and nobody outside has reproduced it. AI systems were used for deriving and checking arguments, writing code and drafting text.

**Limitations.**

- The limit on intermediate visits is an outside assumption and is never tested. The paper shows that it cannot simply be dropped: a rule valid without it has a cost that grows.
- Exact counts, immediate arrival reports, Poisson arrivals and unchanging conditions are assumed. Daily cycles and batches of arrivals are not covered.
- For equipment that needs a fixed notice, the cost eventually grows as the service gets busier.
- The theorems give orders. Their constants are far from one, so a particular case needs the finite bounds in the paper.
- A device that records the highest use between readings would be a more direct instrument, and the results say nothing about it.
- All examples are synthetic. No operating benefit is shown.
- Hospital wards are not of this kind, because patients come and go every day. Nothing here should be used for beds or staffing.

## Relationship to earlier work

Learning about service times from the number of busy servers is an established problem, going back at least to Brown (1970). Pickands and Stine, Goldenshluger, and Goldenshluger and Koops estimate such quantities from counts, and Asanjarani, Nazarathy and Taylor survey the field. Those works aim at an estimate; this paper asks for the least cost of a decision about future risk.

Choosing when to observe at a price has been studied by Dyrssen and Ekström, Banerjee and Veeravalli, Dalang and Shiryaev, and Castro, so selective observation is not new. That a procedure valid over a large class may be unable to profit from an easy case is known for confidence intervals and bands from Cai and Low and from Hoffmann and Nickl. Here the price is paid in observations. The overload event is related to scan statistics, studied by Glaz and others.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Queueing researchers | When few counts can suffice | Poisson, exact counts |
| Statisticians | Cost of a valid certificate | Orders, not constants |
| Monitoring designers | What cheap checks miss | No field evidence |

## Why the problem matters

Promises about spare capacity are often based on occasional readings. This work shows, in one idealised setting, exactly when a few well-timed readings can support such a promise and when no clever schedule can replace a dense record. It also names what has to be known beforehand: a limit on the visits that cheap checks cannot find.

## How to inspect or reproduce the recorded checks

With [uv](https://docs.astral.sh/uv/) installed, go to the `code/` folder of the unpacked archive and run:

```sh
uv run --python 3.12 \
  --with-requirements requirements.txt \
  python3 -B run_all.py
```

It takes about two minutes on one thread and ends with "ALL CHECKS PASSED". Certified results must equal the recorded ones; simulated frequencies must agree within 0.02. GitHub CI runs the same checks on Linux, with three altered inputs that must be rejected. The figures are redrawn separately by `make_figures.py`.

## The most valuable next projects

- **Exact constants.** Find the exact least observation time, and the constant in front of $1/\varepsilon^2$.
- **Reporting delay.** Decide whether a delay in reporting arrivals has the same effect as a longer notice for counts.
- **Width of the gap.** Decide whether linear growth in $C$ is the true order, also when $C$ grows with the arrival rate.
- **Noisy counts and time-varying arrivals.** Both are needed before the method could be tried on a real system.

## What is in the evidence package

- `manuscript.pdf` (26 pages), `manuscript.tex`, `manuscript.bbl`, `references.bib`, the two figures and the three generated tables.
- `code/run_all.py`: runs every check and compares with the recorded outputs.
- `code/bounds.py`: finite bounds in interval arithmetic.
- `code/check_policy.py`: certifies the worked example, its sensitivity table and the waiting times.
- `code/check_lower.py`: builds the pairs of systems and certifies the lower bounds.
- `code/check_extremes.py`: compares the overload formula with exact values and simulation.
- `code/simulate_policy.py` and `code/make_figures.py`: simulate the procedure and draw the figures.
- `code/outputs/`: the recorded outputs.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
