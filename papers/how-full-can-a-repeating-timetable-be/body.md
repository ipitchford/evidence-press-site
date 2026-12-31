## Summary

**The setting.** An inspector looks after a number of sites and can visit one a day. An old bridge must be seen at least every 5 days, two pumping stations every 10 days, a lift every 30. Each site falls due again and again, for ever. A site that is due every 10 days takes up at least a tenth of the inspector’s time. Add up these fractions over all the sites and call the sum the *load*.

**The question.** Now take a team. How much spare time must it keep so that no visit is ever late?

**The answer.** One inspector’s worth of time is enough, whatever the size of the team, if anyone may visit any site. A team of 100 can carry a load of 99, and a timetable exists that is never late. This holds for every set of sites, whatever the intervals are. Some spare time is unavoidable: for no team size can a rule that leaves less than one sixth of an inspector’s time free be valid for every set.

**An example.** Two inspectors and seven sites, due every 2, 3, 3, 4, 5, 5 and 10 working days.

| | Mon | Tue | Wed | Thu | Fri |
|---|---|---|---|---|---|
| Week 1 | A B | C D | A E | B F | A C |
| Week 2 | D G | A B | C E | A F | B D |
| Week 3 | A C | B D | A E | C F | A B |
| Week 4 | D G | A C | B E | A F | C D |

A is due every 2 days, B and C every 3, D every 4, E and F every 5, G every 10. After week 4 the timetable starts again, and nothing is ever late. The load is 23/12, about 1.917, so the two inspectors waste only 4% of their time. It works because they share. There are 64 ways to divide the sites between the two inspectors, and none works if each site keeps its own inspector.

This is one lucky set, and its load is above what the theorems promise for two inspectors. Five sites with intervals 2, 2, 2, 3 and 1,000 make a load of only 1.834, and no two inspectors can manage them. The theorems say which loads are safe for *every* set.

**The limits.**

- Every visit takes one day. There is no travel time, no illness or holiday, no visit that takes longer than planned, and no interval that changes. A real rota needs more spare time than this.
- The proof that one spare inspector is enough uses a finite computer check. A weaker bound, two spare inspectors, needs no search for schedules.
- For teams of up to seven, earlier results combined give more: a load of 1.7 for two inspectors, and 13/15 of the team size for three to seven. From eight inspectors on, the new rule is better.
- Researchers have conjectured how much time a single inspector must keep free when all intervals are long. A proof of that conjecture would also give a constant number of spare inspectors, by a link published earlier. The result here does not use the conjecture.
- Several related sources were not read. They are listed under “Relationship to earlier work”.

**Status.** An unrefereed candidate, prepared with AI assistance. Not peer reviewed.

## If each site keeps its own inspector

Sharing needs common knowledge, keys and records. Often each site has one inspector who knows it. Then the paper proves a slightly weaker promise, in which the spare time grows with the team, though very slowly.

| Team size | Shared: earlier results | Shared: this paper | Fixed: earlier results | Fixed: this paper |
|---|---|---|---|---|
| 2 | 1.70 | 1 | 1 | 0.27 |
| 5 | 4.33 | 4 | 2.75 | 3.27 |
| 8 | 6.93 | 7 | 5 | 6.27 |
| 10 | 8.66 | 9 | 6.5 | 8.27 |
| 100 | 88.06 | 99 | 80.7 | 97.86 |
| 1,000 | 962.21 | 999 | 973.9 | 997.57 |

These are loads that can always be managed, rounded down. The earlier results for sharing teams combine a link from one server to several with published guarantees for one server. We did not find the combination stated.

With fixed sites, each site can also be visited at exactly equal distances. Whether a constant amount of spare time is enough for fixed inspectors remains open.

## One inspector with long intervals

A single inspector may have to waste a sixth of the time, but only because of very short intervals. The loss shrinks when every interval is long. If all sites are due yearly or less often, counted in days, a load of 94% is safe for one inspector. The best published guarantee we know of gives 91%. The loss known to be unavoidable for such sites is about 0.3%, so the truth lies somewhere between.

## A garden and a broadcast

**The garden.** Bamboos grow at different speeds, and one of them is cut to the ground each day. How tall must the tallest be allowed to become? No schedule can keep all of them below the total daily growth of the garden. The paper shows that they can be kept close to it when even the fastest bamboo is a small part of the whole, and it gives a bound on how close. An earlier paper asked for a bound that shrinks faster than its own. This one does. The stronger form of that question stays open.

**The broadcast.** A film is sent round and round on several channels, so that a viewer can start after a short wait. Part 1 must be repeated in every time slot, part 2 in every two, part 3 in every three, and so on. The more parts, the shorter the wait. The paper determines how the largest possible number of parts grows with the number of channels: each further channel multiplies it by a factor that approaches $e\approx2.718$, and the constant in front is known as well.

## Summary for specialists

There are finitely many sites with whole-number intervals $a_i\ge1$. Site $i$ must be visited at least once in every $a_i$ consecutive days, and $h$ inspectors make at most $h$ visits a day. The load is $D=\sum_i1/a_i$. The problem is known as pinwheel scheduling for $h=1$, and as windows scheduling for $h$ channels. In the shared version a site may use any inspector; in the fixed version it keeps one.

- **Theorem 1, shared.** (a) Every set with $D\le h-1$ is manageable. (b) $D\le h-2$ is enough by a proof that uses no search for schedules. (c) $D\le h-\frac16$ is enough if every interval is at least 20,000, and (d) if every interval is at most 10. (e) No bound above $h-\frac16$ is valid for all sets.
- **Theorem 2, fixed.** Every set with $D\le h-\ln\ln\max(100,10h)-0.2$ is manageable, with exactly periodic visits.
- **Theorem 3, one inspector.** If all intervals, which may now be real numbers, are at least $m\ge12$, the share of time that must stay free is at most $2(\ln m)^{1/3}/m^{2/3}$. This formula improves on the earlier results we know of from $m=128$ on, and its exact evaluation from about $m=101$ on.
- **Corollary 4, bamboo garden.** Let $H$ be the total daily growth and $h_1$ the largest. If $H/h_1\ge30$, no bamboo need be taller than $H$ times $1+2.55\,((h_1/H)^2\ln(H/h_1))^{1/3}$.
- **Theorem 5, harmonic windows.** The largest $N$ for which the intervals $1,2,\dots,N$ are manageable by $h$ inspectors is $N(h)=e^{h-\gamma-o(1)}$, where $\gamma$ is Euler’s constant. Given a published 12-channel schedule of Bar-Noy and Ladner, $N(h)\ge\lfloor0.494\,e^h\rfloor$ for $h\ge13$.

In terms of channels, Theorem 1(a) says that $\lceil D\rceil+1$ channels always suffice, and $\lceil D\rceil$ are always necessary.

## Technical account

**Clearing the intervals one by one.** The proof clears the intervals one by one, from the longest down. If the interval is a composite number, its sites can be merged into fewer sites with a shorter interval at almost no loss. If it is a prime $p$, some time may be lost, at most $1/p$. A site or a group that fills one inspector exactly is taken out together with that inspector, and this costs nothing.

**Random clocks.** With sharing, the primes in a whole range can be served together. Each group of sites gets a clock that ticks at a steady rate and starts at a random moment. The ticks of different clocks rarely crowd together, and a short queue absorbs the crowding. So the primes above 1,024 cost only about 0.15 of an inspector in all.

**The finite part.** The primes from 11 to 1,021 are treated in small groups by a program that finds the worst case. When all intervals are at most 10, the problem comes down to 4,838 sets, and a program found a schedule for each. All losses together add up to less than 0.968, which is below 1.

**One inspector.** The same clocks serve a single inspector. All intervals are first folded into one range and rounded to a few classes. More classes mean less rounding and more crowding. The best balance gives the power $m^{-2/3}$. This power is a limit of the method and gives no lower bound for the problem.

## Evidence, assurance and limitations

**What rests on a computer**

- Theorem 1(a): the worst cases for the primes, computed twice by separately written programs with different methods, and part (d).
- Theorem 1(d): the list of 4,838 sets with a stored schedule for each. A second program makes its own list in whole-number arithmetic and checks every schedule. For a single inspector it uses Kawamura’s theorem, which is itself computer-assisted. A second computer-assisted proof of that theorem is due to Fujiwara, Gutowski, Ouchi and Wolff.
- Theorem 3 and Corollary 4: a numerical scan for $m$ up to $10^{13}$. Beyond that the proof is by hand.
- The constants in Theorems 1, 2 and 5: sums evaluated by a short program.

The constants and the scan use ordinary floating-point numbers with margins much larger than the rounding. This is not interval arithmetic. Nothing here has been checked in a proof assistant.

**What is taken from others without a new proof.** Kawamura’s 5/6 theorem for one inspector, two of Dusart’s estimates for primes, Hoeffding’s inequality, and the 12-channel schedule of Bar-Noy and Ladner.

**Review.** The paper was prepared with AI assistance. The proofs were checked in a separate AI review, and the computations by separately written programs. No review by a human specialist is recorded, and the paper has not been peer reviewed.

**What the theorems leave out**

- **Real rotas.** Travel, absence, long visits and changing intervals each need their own reserve. Near the limit there is no room to catch up after a missed visit.
- **Regularity.** The timetables from the proofs with sharing can be irregular.
- **Loads above the bounds.** The theorems do not decide whether a given set above the bound is manageable. That problem is NP-hard already for one inspector.
- **Actual use.** Most of the uses in print are proposals. We found no organisation reported to run its rota by such a rule.

## Relationship to earlier work

**One inspector.** The problem was posed in 1989 by Holte, Mok, Rosier, Tulchinsky and Varvel as the pinwheel problem. Kawamura proved in 2024 that a load of 5/6 can always be managed, and no larger number has this property.

**Teams.** Bar-Noy and Ladner proved in 2003 that $D+e\ln D+7.3595$ channels suffice, and asked whether $D+O(1)$ is always possible or can be shown to be impossible. Their definition allows a page to appear on several channels, although in all their schedules each page keeps one. With that definition the answer is that $D+O(1)$ is possible, by Theorem 1(a). Baruah and Lin showed in 1998 that a load of $h/2$ is enough in the shared version.

**From one server to many.** Bahraini, Zanon, Falcone and Colombo give a simple link: multiply every interval by $h$, and if one inspector can manage the stretched problem, then $h$ inspectors can manage the original one. With Kawamura’s theorem this gives a load of $\frac56h$. Newer results for one inspector, by Arisan and by Fujiwara, Gutowski, Ouchi and Wolff, raise it to 1.7 for two inspectors and to $\frac{13}{15}h$ for $3\le h\le80$. For $h\le7$ this is better than Theorem 1(a), and from $h=8$ on Theorem 1(a) is better. If the time that one inspector must keep free is of order $1/m$, as conjectured, the link also gives a load of $h-O(1)$. Theorem 1 reaches this conclusion without the conjecture. Theorem 3 leaves the conjecture open.

**Long intervals and the garden.** The published bound for one inspector, due to Kawamura, Kobayashi and Kusano, is of order $1/\sqrt m$. For the bamboo garden, Gąsieniec and co-authors reach a ratio of $1+O(\sqrt{h_1/H})$ to the optimum. They ask whether $1+O(h_1/H)$ can be reached, or at least $1+o(\sqrt{h_1/H})$. Corollary 4 gives the second.

**How far the search went.** We found no earlier statement of the theorems or of the corollary in the literature and public repositories searched up to 31 December 2026. Some relevant sources were not read: the original 2025 paper of Kawamura, Kobayashi and Kusano, whose bound is quoted here from two later papers; the manuscript behind a 2026 record of Arisan; all but the abstract of a 2024 paper of Beikmohammadi, Evans and Tabatabaee; a related thesis by S. A. Tabatabaee; and a notice of 26 October 2026 that amends the journal version of Kawamura’s theorem. For that theorem the paper also refers to the separate proof by Fujiwara, Gutowski, Ouchi and Wolff. Section 10 of the paper compares the results with earlier work, and `search-record.md` in the package lists the queries.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| Planners of inspections, maintenance or care visits | A quick test: add up the reciprocals of the intervals and compare with the team size | Travel, absence and long visits need their own reserve |
| Designers of broadcast, polling and sensor systems | One extra channel is enough if a page or device may change channel | The schedules can be irregular |
| Researchers in scheduling | An answer to the 2003 question with sharing, and a smaller gap for one inspector | The bound $h-1$ is computer-assisted |
| Teachers | A problem that can be explained with a wall calendar | The proofs use probability and estimates for primes |

## Why the problem matters

Many tasks come round for ever: checking bridges, visiting patients, charging devices, reading sensors, repeating the pages of a broadcast. Whoever promises a maximum interval for each task wants to know whether the promises can be kept together.

Adding up the fractions gives a quick test. If the load is above the number of inspectors, the task is hopeless. The theorems say how far below that number it must be to be safe. For a large team the answer is almost nothing: one inspector’s worth of time for the whole team.

The comparison with fixed sites is useful too. In these guarantees a team of 100 with fixed sites gives up about 2.1 inspectors, and a sharing team gives up one. That does not show that fixed sites are truly worse for every set. It does show that they cost little.

## How to inspect or reproduce the recorded checks

Download `how-full-can-a-repeating-timetable-be.zip` from the Zenodo record ([10.5281/zenodo.25843474](https://doi.org/10.5281/zenodo.25843474)) or from the GitHub release. Making a timetable needs Python 3.10 or later and nothing else.

**Make your own timetable.** Unpack the archive and give `schedule.py` the intervals and the number of inspectors.

```sh
unzip -q how-full-can-a-repeating-timetable-be.zip -d timetable
cd timetable
python3 schedule.py 2,3,3,4,5,5,10 --inspectors 2
python3 schedule.py '4*3,6*4,9*3' --inspectors 2 --fixed
```

The first command finds a timetable for the seven sites of the example, with the same cycle of 20 days. In the second, `4*3` means three sites of interval 4, and each site keeps its inspector. The program says which theorem covers the set, looks for a timetable, and checks it for all time. Both sets have loads above what the theorems promise, and a timetable turns up all the same. The search is quick and incomplete. It may fail to find a timetable that a theorem guarantees, and then says so.

**Rerun the checks.** These also need a C++17 compiler.

```sh
./verify.sh
./verify.sh full
```

The first takes about half a minute and ends with `QUICK CHECKS PASSED`. The second takes a few minutes and ends with `FULL CHECKS PASSED`. It adds the second computation of the prime costs, a fresh search for all schedules and larger simulations. Both include false claims that must be rejected.

## The most valuable next projects

- Decide whether a load of $h-\frac16$ is always manageable when sites are shared. No counterexample is known to us.
- Decide whether a constant amount of spare time is enough when each site keeps its inspector.
- Decide whether the time that one inspector must keep free is of order $1/m$, and whether the bamboo garden can be kept at $1+O(h_1/H)$.
- Replace the floating-point sums and the scan by interval arithmetic, or bring the proof into a proof assistant.
- Add travel times or absences to the model and find out how much reserve they need.

## What is in the evidence package

- `paper/`: the 16-page paper with its source and bibliography.
- `schedule.py`: the timetable program, usable on its own.
- `checks/`: the Python and C++ checks, and the 4,838 stored schedules.
- `output/`: recorded output of both modes.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `CLAIMS.json`, `ASSURANCE.md`: each claim with its evidence, what is not claimed, and the review record.
- `AI_INDEX.md`: a guide for automated readers.
