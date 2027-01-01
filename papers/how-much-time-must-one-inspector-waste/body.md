## Summary

**The setting.** One inspector looks after many sites and visits one a day. Each site must be seen again within its own number of days, for ever. A site that is due every 10 days takes up at least a tenth of the inspector’s time. Add up these shares. The sum cannot be more than the whole, but even a sum well below the whole can be impossible, because visits get in each other’s way.

**An example.** Five sites are due every 4, 4, 5, 10 and 14 days. Their shares add up to 87%, so one day in eight seems to be free. This round of eight days works:

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Site | A | B | C | D | A | B | C | E |

A and B are due every 4 days, C every 5, D every 10 and E every 14. No visit is late, but no day is free either. No other timetable does better: a sixth site can never be added, even one that is due only once in a hundred years. The spare eighth is lost.

**The question.** That waste comes from short intervals. Suppose that every site can wait at least $m$ days, with $m$ large. How much of the inspector’s time must then stay free, in the worst case?

**The answer.** About $1/m$ of the time, up to a power of the logarithm of $m$. The paper proves that this much is enough when $m$ is enormous, and that about $\frac76$ times $1/m$ is sometimes needed. It is open whether a fixed multiple of $1/m$ is always enough.

**The limits.**

- The first half of the answer is proved only for enormous $m$. Its constants are not computed, so it gives no number for any real case.
- This is not a tool for real rotas. At every practical size, earlier results with explicit numbers are better. The model has no travel, no missed days, no visits of different length and no changing intervals.
- No program checks the first half. It rests on a written proof.
- The impossible sets behind the second half were known for $m=7$ and $m=8$. Dev Pratap Singh found them by computer. New here is the pattern for every whole $m$ from 4 on, with a proof by hand.
- Several related sources were not read. They are listed under “Relationship to earlier work”.

**Status.** An unrefereed candidate, prepared with AI assistance. Not peer reviewed.

## Ripples that cancel

Give every site a clock that ticks a little more often than the site needs. All ticks join one queue, and each day the inspector serves the oldest. If the ticks came perfectly evenly, nobody would wait. In fact they bunch, and the queue grows. The more they bunch, the more time must be kept free.

Starting the clocks at random moments helps. This method is due to David Kempe, Leonard Schulman and Omer Tamuz. The bunching then grows only like the square root of the number of clocks. The paper adds one step. A clock that is delayed by a few days has ticked a little less often up to now. So half of the clocks are delayed by small, slowly changing amounts, chosen to make up for the bunching of the other half. The first half becomes quieter. The delayed half still has bunching of its own, so it is split again, and so on until few clocks are left.

The picture at the top shows one computed case with 840 sites and 120 clocks. The irregularity of the first 60 clocks falls to about half. This illustrates the idea and proves nothing about the general case. In that small case the longest wait barely changes, 22 days against 23.

## How much must stay free

The second half of the answer gives exact numbers for every shortest interval $m$. For each there is a set of sites that leaves this share of the time apparently free, and still has no room for one more site.

| Shortest interval | Lost share |
|---|---|
| 10 days | 8.7% |
| 100 days | 1.13% |
| 1,000 days | 0.116% |

For long intervals the loss is close to $\frac76$ divided by $m$. How much is always enough at these sizes is not settled by the new theorem.

## A garden

Bamboos grow at different speeds, and one of them is cut to the ground each day. No strategy can keep all of them below the total daily growth of the garden. Leszek Gąsieniec and co-authors asked how close one can come when even the fastest bamboo is a small part of the whole. The paper answers this up to a power of a logarithm, again only when that part is extremely small. It also shows that the order of the answer cannot be improved.

## Summary for specialists

There are finitely many sites with real intervals $a_i\ge1$. Consecutive visits to site $i$ are at most $a_i$ days apart, and there is one visit a day. The load is $\sum_i1/a_i$. The problem is known as pinwheel scheduling. Let $G(m)$ be the largest number such that every set with all $a_i\ge m$ and load below $G(m)$ can be managed. The gap is $1-G(m)$.

- **Theorem 1.** There are absolute constants $C$ and $m_0$ with $1-G(m)\le C(\ln m)^{17}/m$ for all real $m\ge m_0$. The constants are not computed.
- **Theorem 2.** For whole $m\ge4$, two sites of interval $m$, $m-3$ of interval $m+1$, one of $2m+2$, one of $3m+2$ and any one further site cannot be managed. Hence $1-G(m)\ge\frac4{m+1}-\frac2m-\frac1{2m+2}-\frac1{3m+2}=(\frac76-o(1))/m$.
- **Lemma 1 and Proposition 3.** Impossible sets with short intervals can be lifted to every larger interval. Within one type of lifted set, $\frac76$ is the end of the road.
- **Corollary 6, bamboo garden.** Let $H$ be the total daily growth, $h_1$ the largest and $x=H/h_1$. If $x$ is large enough, no bamboo need be taller than $(1+C(\ln x)^{17}h_1/H)H$.
- **Proposition 7.** The order $h_1/H$ cannot be improved when heights are compared with $H$.

Whether $1-G(m)=O(1/m)$ is open. The exponent 17 was not optimised.

## Technical account

**The upper bound.** Sites with nearly equal intervals share clocks. If the number of ticks up to any day stays within $E$ of a straight line, no tick waits much longer than $2E$ days, and the load lost is of order $E/m$. Half of the clock groups are finished; the others are shifted so that their loss of ticks balances the noise of the finished half. This is repeated about $4\ln m$ times. A shift must be nearly the same at two consecutive ticks of the same clock. So a clock may only balance waves whose period divides its own almost exactly, and rare rhythms are treated in separate, smaller classes. The exponent is the sum of three losses, $9+5+3$.

**The lower bound.** Call a day free if it is not used for one of the $m-3$ sites of interval $m+1$. At most 4 of any $m+1$ consecutive days are free. The two sites of interval $m$ take at least two of any three consecutive free days. On the days that remain, the last two sites behave like sites of intervals 2 and 3, and those leave no room for a third.

**A small experiment.** With intervals spread evenly between $m$ and $2m$, cancelling brought no gain at $m=4{,}000$ and $16{,}000$, and about 10% fewer spare days at $m=64{,}000$. The runs cover a finite time and one kind of set.

## Evidence, assurance and limitations

**What is checked by program**

- The impossible sets, decided exactly for $m=4$ to 8. The program lists every state that can be reached and shows that no free day can come round again and again.
- The formula for the loss and the comparison with earlier families, in exact fractions for $m$ up to 5,000.
- One timetable for 840 sites, with every deadline checked for all time in whole numbers.

**What is not**

- Theorem 1. It speaks of enormous $m$ with unknown constants, and no computation can test it.
- Nothing here has been checked in a proof assistant.

**Review.** The paper was prepared with AI assistance. An earlier version of the proof of Theorem 1 was checked in a separate AI review, which found one false estimate; it did no harm and was repaired. The present wording was read once more in a separate AI review, which found no fault in the proofs. No review by a human specialist is recorded, and the paper has not been peer reviewed.

**What the theorems leave out**

- **Real rotas.** One missed day can make a full timetable late. Travel, absence and long visits each need their own reserve.
- **Practical sizes.** Even if its constant were 1, the new upper bound would beat the explicit bound of the previous release only when $m$ has more than 120 digits.
- **Other sets.** The constant $\frac76$ is not known to be the largest possible.

## Relationship to earlier work

**Enough time.** Chan and Chin conjectured that the loss tends to 0 for long intervals, according to a survey by Kawamura. Gąsieniec and co-authors and, separately, Frisch, Hann-Caruthers and Vahidi Ferdowsi proved it. The bounds were of order $1/\sqrt m$, the best of them due to Kawamura, Kobayashi and Kusano. The [previous release](https://evidencepress.org/releases/how-full-can-a-repeating-timetable-be/) has $2(\ln m)^{1/3}/m^{2/3}$ for $m\ge12$, with explicit constants. That bound remains the useful one.

**Random starting times.** Kempe, Schulman and Tamuz used independent random starting times for a closely related problem in work presented in 2018. The previous release uses the same device and does not cite them. It should have. Its theorems are not affected, and the credit is given here and in Section 9 of the paper.

**Unavoidable loss.** Kawamura conjectured an exact formula. Dogukan Arisan showed in 2026 that it fails for every $m\ge6$, with a family whose loss is about $\frac{21}{20}$ divided by $m$; the constant is our calculation from the family. Singh then found larger losses for $m=7$ and $m=8$ by computer. Theorem 2 gives the same sets at these two values.

**How far the search went.** In the literature and public repositories searched on 31 December 2026 we found no earlier bound of smaller order than one over the square root of the shortest interval, apart from the previous release, and no earlier statement of the lower bound for every m. Some relevant sources were not read: the manuscript behind a 2026 record of Arisan, which may contain more about long intervals; the 2025 paper of Kawamura, Kobayashi and Kusano, quoted here from later papers; a notice of 26 October 2026 that amends the journal version of Kawamura’s theorem; the 1989 paper of Holte and co-authors; two papers of Chan and Chin; a paper of Fishburn and Lagarias; a paper of Immorlica and Kleinberg; and the thesis of Smith. The appendix of the paper and `search-record.md` in the package list the queries.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| Researchers in scheduling | The order of the loss for long intervals, up to a logarithm, and a set to test conjectures on | Theorem 1 rests on a written proof without specialist review |
| Researchers on queues and signals | A way to let half of many clocks cancel the noise of the rest | The constants are unknown, and small simulations show little gain |
| Teachers | An example, five sites and eight days, of spare time that nobody can use | The general proof is short but needs care |
| Planners | A warning that spare time on paper may be unusable | No numbers for real rotas come from the new upper bound |

## Why the problem matters

Many tasks come round for ever: checking bridges, polling sensors, repeating the pages of a broadcast. Whoever promises a maximum interval for each wants to know when the promises can be kept together. Adding up the shares is the obvious test, and the test is not enough.

The answer says how far from enough it can be. When every interval is long, almost nothing is lost, and the loss shrinks nearly as fast as the intervals grow. A bound of order $1/m$ would be the natural end of the story, because no smaller order is possible.

## How to inspect or reproduce the recorded checks

Download `how-much-time-must-one-inspector-waste.zip` from the Zenodo record ([10.5281/zenodo.25862222](https://doi.org/10.5281/zenodo.25862222)) or from the GitHub release. The checks need Python 3.10 or later and nothing else.

```sh
unzip -q how-much-time-must-one-inspector-waste.zip -d inspector
cd inspector
./verify.sh
```

The run takes about 45 seconds and ends with `ALL CHECKS PASSED`. It includes spoiled timetables that must be noticed. It says in its last lines that Theorem 1 is not checked. The programs of the experiment are in `experiment/` with their recorded output. They need the library NumPy and take several minutes.

## The most valuable next projects

- Decide whether the loss is at most a fixed multiple of $1/m$. We know of no argument that forces any power of $\ln m$, and of none that removes it.
- Have specialists check the proof of Theorem 1, or bring it into a proof assistant.
- Find an upper bound of nearly this order with explicit constants that is useful at real sizes.
- Look for impossible sets of another type with a constant above $\frac76$.

## What is in the evidence package

- `paper/`: the 20-page paper with its source, bibliography and search record.
- `checks/`, `verify.sh`: the two check programs and the entry point.
- `experiment/`: the programs and recorded output of the experiment.
- `output/`: the recorded output of the checks.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `CLAIMS.json`, `ASSURANCE.md`: each claim with its evidence, what is not claimed, and the review record.
- `AI_INDEX.md`: a guide for automated readers.
