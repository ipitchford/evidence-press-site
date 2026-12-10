## Summary

**The picture.** Many people who need a kidney have a relative or friend willing to donate, but the donor's kidney does not suit them, for example because of blood group or antibodies. A *kidney exchange* pools such patient–donor couples so that each donor gives to a compatible stranger and each patient receives from someone else's donor. Some patients are *hard to match*: few donors suit them, usually because their immune system reacts to most donors (they are "highly sensitised"). Others are *easy to match*.

**Two ways of running an exchange.** In a *chain*, a donor who asks nothing in return (an altruistic donor) gives to a waiting patient; that patient's donor gives to another patient, and so on. The last donor in the chain waits to start the next one; such a waiting donor is called a *bridge donor*, and the mechanism keeps a fixed number of bridge positions. In *unpaired exchange* the tie between a patient and their own donor is loosened: a donor may give before or after their own patient receives, so patients and donors each wait in their own queue. Both mechanisms give hard-to-match patients priority, and both need a rule for choosing among several suitable waiting patients; the main rule studied here serves the one who has waited longest.

**The question.** Earlier economics work (Akbarpour, Combe, He, Hiller, Shimer and Tercieux, 2025) compared the average waits under the two mechanisms in a standard mathematical model. They proved a formula for the ratio of the averages when easy-to-match patients can receive from every donor, and conjectured that the same formula holds when they cannot. An earlier operations research paper (Ashlagi, Burq, Jaillet and Manshadi, 2019) had suggested, without proof, a formula for the limiting wait of hard-to-match patients. Behind these averages sits a question a programme cares about: which mechanism leaves fewer patients still waiting at a given deadline?

**What this release shows.**

> **The conjecture is proved, and the mechanism with the shorter average wait can still leave more hard-to-match patients waiting at a later deadline.** When easy matches are certain and both mechanisms serve the longest-waiting patient first, two numbers decide, for every deadline, which mechanism leaves fewer hard-to-match patients waiting, and one extra bridge position settles the comparison at every deadline.

- **The published conjecture holds.** For any fixed chance that an easy-to-match patient suits a donor, and any fixed number of bridge positions, the ratio of average waits tends to the formula Akbarpour et al. proved for the certain case. The limiting hard-patient wait suggested by Ashlagi et al. is also proved.
- **The average does not settle a deadline question.** When easy matches are certain and both mechanisms serve the longest-waiting patient, the two "still waiting" curves cross at most once, and two numbers say which of three patterns occurs. Once the chain wins on average hard-patient wait, one more bridge position makes it better at every deadline.
- **An example.** With 60% of arrivals hard to match, a 1-in-4 chance that a hard-to-match patient suits a given donor, and two bridge positions, the chain has the shorter average wait. Four mean gaps between arrivals after a hard-to-match patient arrives, the chain has about 707 fewer such patients per 100,000 still waiting; at eight it has about 391 more. At a more realistic 1-in-100 chance the effect is small: at most about 10 per 100,000.
- **When easy matches can fail.** Imperfect easy matches push the two mechanisms in opposite directions, and a single crossing persists when easy matches are nearly certain. A numerical search of 1,336 parameter settings found no second crossing, but the general case is open.
- **What a programme reports matters.** Serving the longest-waiting suitable patient minimises the time patients spend beyond every deadline, but it raises the average wait of those who are matched. In a replay on 4,480 published synthetic compatibility graphs, both effects appeared together in 98.5% of the 35,840 paired arrival streams for all entrants, and in 54.1% of the same 35,840 streams for a highly sensitised group (Table 5 of the paper).

**What this does not claim.** All results concern mathematical models and synthetic graphs; none estimates an effect on real patients. Nothing here describes an actual programme or estimates transplants, survival or lives. The deadline classification and the one-bridge result need certain easy matches and the same longest-waiting priority in both mechanisms; the general case with imperfect easy matches is open.

## Summary for specialists

Hard-to-match and easy-to-match patient–donor pairs arrive as independent Poisson streams with total rate $n$. The symbols are:

- $\lambda$: the share of arrivals that are hard to match;
- $p$: the probability that a hard-to-match patient is compatible with a given donor (compatibilities independent);
- $u$: the same probability for an easy-to-match patient;
- $d$: the number of bridge positions in Chain;
- $W_{\rm C}$, $W_{\rm U}$: stationary mean waits under Chain and Unpaired;
- $S_{\rm C}(t)$, $S_{\rm U}(t)$: the probability that a hard-to-match arrival is still waiting at scaled time $t$ (one unit of $t$ is $1/(np)$ in ordinary time).

- **Theorem 4.4 (the conjecture of Akbarpour et al. 2025).** For every fixed $\lambda$ in $(0,1)$, $u$ in $(0,1]$ and integer $d \ge 1$, with any tie rule, as $p \to 0$,

$$\frac{W_{\rm C}}{W_{\rm U}} \to \frac{-\log(1-\lambda)}{\log(1+\lambda)}.$$

- **Theorem 4.1.** The limiting hard-patient wait under Chain is the constant of the heuristic of Ashlagi, Burq, Jaillet and Manshadi (2019) for $u<1$, with the three limiting comparative statics they left open. Theorem 3.1, an exact representation of Chain through a classical $q$-series law, underlies both.
- **Theorems 5.1 and 5.2.** The limit fails when $u \to 0$ with $p$; the bridge count at which the means tie is identified, with certified thresholds (Table 2).
- **Theorems 6.1 and 6.2.** Within each mechanism, longest-waiting priority minimises every convex cost of waiting; the limiting law of an individual hard wait is explicit.
- **Theorem 7.2 and Proposition 7.3 ($u=1$, longest-waiting priority in both).** With $\Delta(t)=S_{\rm C}(t)-S_{\rm U}(t)$, two scalar comparisons decide which of three patterns holds: Chain better at every deadline, Chain worse at every deadline, or exactly one crossing. Once Chain wins on mean hard wait, $d+1$ bridge positions win at every deadline.
- **Corollary 7.4.** For small $p$ the extra position is needed for an asymptotic fraction

$$\frac{\lambda(2+\lambda)}{2(1+\lambda)^2}$$

of compatibility levels.

- **Proposition 7.5 (certified).** At $\lambda = 0.6$, $p = 1/4$, $u=1$, $d = 2$: mean numbers of waiting hard patients 1.704228 (Chain) and 1.750846 (Unpaired); crossings at $t \approx 0.46303$ (remaining wait) and $1.39020$ (still waiting); at $t=2$ Chain has 391.46 more per 100,000 still waiting. Remark 7.6: at $d=59$, $\lambda=0.8$, $p=0.01$ the late excess peaks at about 10.3 per 100,000.
- **Theorem 7.7 and Proposition 7.8 ($u<1$).** Imperfect easy compatibility raises hard waiting risk under Chain and lowers it under Unpaired; an existing single crossing persists for $u$ close enough to 1 (no explicit threshold), away from equality of the late-deadline constants. Single crossing for general $u<1$ is supported only by a search of 1,191 grid settings and 145 entry-tie settings (Appendix B).
- **Theorems 8.1 and 8.2.** At a common stop, longest-waiting priority minimises expected time beyond every deadline and maximises the mean wait among those matched; with constant, independent withdrawal rates the same two conclusions hold.

## Technical account

**Counting runs.** Under Chain, a bridge donor searches through the waiting patients until a search fails. Following those searches at arrival times turns the hard-patient queue into a sum of independent "runs", whose lengths follow a classical $q$-series law (Theorem 3.1). This exact representation gives finite enclosures of the means and the small-$p$ limit for every fixed $u$, which proves the conjecture.

**From means to deadlines.** The probability of still waiting after $j$ further arrivals has an exact expression in each mechanism. Its late-deadline decay is governed by one constant per mechanism (Theorem 7.1). When easy matches are certain, the difference of these sequences has a sign pattern that changes at most once, and Poisson mixing carries that property to the survival curves in time (Theorem 7.2). The two deciding numbers are the entry risk and the late-deadline constant of each mechanism.

![Chain minus Unpaired at λ = 0.6, p = 1/4, u = 1, d = 2: panel A, the difference per 100,000 hard arrivals still waiting, crosses zero once at scaled time 1.390; panel B, the difference in expected time beyond the deadline, crosses at 0.463](/assets/figures/waiting-for-a-compatible-kidney-reversal.png "Figure 1 of the paper. One unit of scaled time is four mean interarrival times here. Dots are certified values; a positive difference favours Unpaired.")

**Why the reported mean can move the wrong way.** Serving the longest waiter brings long waits into the group of those matched, so the mean among matches rises even as time beyond the deadline falls (Theorem 8.1). The paper's audit tool, `code/cohort/audit.py`, checks this identity for any roster of outcomes under two rules.

![Hard arrivals with λ = 0.5: panel A, limiting survival curves for Chain and Unpaired under longest-waiting and uniform priority on a log scale; panel B, a simulation at p = 0.001, u = 0.5, d = 1](/assets/figures/waiting-for-a-compatible-kidney-waits.png "Figure 2 of the paper. Model results; the simulation whiskers span ±1.96 Monte Carlo standard errors.")

**The graph replay.** The University of Glasgow synthetic kidney-exchange instances (Delorme et al., 2021) provide 4,480 compatibility graphs. With eight random arrival orders per graph, the replay ran Unpaired exchange under longest-waiting, uniform and most-recent priority. Over the 35,840 paired streams, longest-waiting priority both raised the mean wait among those matched and lowered the mean time beyond the deadline in 98.5% for all entrants and in 54.1% for the priority group (calculated panel-reactive antibody of at least 0.95; Table 5). Those percentages come from the shipped per-stream records; the graphs are synthetic and the arrival orders artificial.

## Evidence, assurance and limitations

**Evidence.** Every general result has a written proof in the paper. Finite numbers are certified: stationary Chain means and variances by integer interval arithmetic at scale $2^{192}$, bridge thresholds, and the crossing examples with rational enclosures. Two simulations and the graph replay are recorded and summarised, and `check_claims.py` asserts every headline number against the recomputed tables. The release replay reran every default check, the extension spot checks and the independent cross-checks from a fresh copy and reproduced all 11 recorded outputs identically; an altered certified bound was rejected, and a run with assertions disabled refused to start.

**Data.** The graph replay uses files adapted from Delorme, Garcia, Gondzio, Kalcsics, Manlove, Pettersson and Trimble (2021), *Improved instance generation for kidney exchange programmes*, University of Glasgow, [doi:10.5525/gla.researchdata.1213](https://doi.org/10.5525/gla.researchdata.1213), licensed under CC BY 4.0. Fields were removed and projected and arrival streams simulated; the original authors do not endorse this work. The adapted graphs are rebuilt from the public Glasgow archive with `code/graphcheck/extract.py` and are not redistributed; `code/graphcheck/graphs.sha256` records their digest. The per-stream records and summaries derived from them are shipped under CC BY 4.0. The data are synthetic and contain no personal information.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The work was internally checked: two structured five-role AI-assisted reviews of the earlier draft, each recomputing the headline numbers, two rounds of proof audit by a second AI system and a verification review of the revision, with every objection dispositioned in `REVIEW.md`. It is not peer reviewed and not formalised.

**Limitations.**

- The models assume independent compatibilities, Poisson arrivals, instantaneous matching, permanent bridge positions and, except in one section, no withdrawals.
- The deadline classification and the one-bridge result need certain easy matches ($u = 1$) and the same longest-waiting priority in both mechanisms. For $u<1$ the paper proves one-sided bounds and a local result near $u = 1$; the search for a second crossing is numerical evidence only.
- The effect is of order $p$: small at realistic compatibility.
- The graph replay covers Unpaired only, on synthetic graphs with artificial arrival orders.
- Nothing here describes an actual programme or estimates transplants, survival or lives.

## Relationship to earlier work

Akbarpour, Combe, He, Hiller, Shimer and Tercieux (2025) introduced unpaired exchange, proved the mean-wait ratio when easy matches are certain (their Theorem 2.10) and conjectured it otherwise; this release proves that conjecture. Ashlagi, Burq, Jaillet and Manshadi (2019) defined the Chain mechanism studied here, proved the hard-patient wait when easy matches are certain and gave a heuristic otherwise; Theorem 4.1 proves it. Roth, Sönmez and Ünver (2004) introduced the market-design view of kidney exchange, and Ünver (2010), Anderson, Ashlagi, Gamarnik and Kanoria (2017), Ashlagi, Jaillet and Manshadi (2013), Akbarpour, Li and Oveis Gharan (2020), Kerimov, Ashlagi and Gurvich (2024) and Ashlagi, Nikzad and Strack (2023) study dynamic matching from other angles. The exact representation uses a $q$-series law studied by Borodin and Corwin (2015) and Charalambides (2024); the convex-order results extend classical work on first-in-first-out service (Vasicek 1977; Shanthikumar and Sumita 1987; Li 1996). The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Matching theorists | Conjecture proved | Fixed $u$, small $p$ |
| Exchange modellers | Compare at deadlines | Needs $u = 1$ |
| Analysts | Check reported means | Synthetic graphs only |

## Why the problem matters

Comparisons of exchange mechanisms are usually stated as average waits. This release proves the published average-wait comparison in full and shows that, even in the model where it holds, the mechanism with the shorter average can leave more hard-to-match patients waiting past a later deadline, and that the way a wait is reported can reverse a comparison between priority rules. Both are statements about models, offered to people who build them.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and only the standard library:

```sh
python3 -B run_all.py
```

This works in a disposable copy, recomputes every certified quantity and summary table in about two minutes, compares text and integer cells exactly and floating-point cells to a relative tolerance of $10^{-9}$, and ends with `PASS`. Adding `--ext` (NumPy, SciPy) runs the extension spot checks, and `--cross-checks` (mpmath and a C++ compiler) the independent cross-checks; the release replay ran both. The full rebuild of the simulations (`--full`) takes hours and was not rerun at release; rebuilding the graph replay also needs the public Glasgow archive (see `code/graphcheck/README.md`). GitHub CI reruns the default checks on Linux.

## The most valuable next projects

- Prove or refute single crossing when easy matches can fail.
- Compare mechanisms that use different priority rules.
- Extend the fixed-graph replay to Chain and to quarterly batched matching.
- Allow time-dependent withdrawals and dependence between patient and donor exits.

## What is in the evidence package

- `manuscript.pdf` (33 pages), `manuscript.tex` and `figures/`.
- `code/run_all.py`: the single runner; `code/README.md` maps each folder to the paper.
- `code/finite/`, `code/bridges/`, `code/deadline-ag/`, `code/bridgecalc/`: certified enclosures, thresholds, crossing examples and the bridge calculator.
- `code/simcheck/`, `code/tiescheck/`, `code/figure.py`: simulations, summaries and Figure 2.
- `code/graphcheck/`: the graph-replay records (`runs-1.csv`, `runs-2.csv`), summaries, extraction and replay code, and the digest of the adapted graphs.
- `code/cohort/`: the audit tool; `code/ext/`: numerical extension code; `code/check_claims.py`, `code/check_proxy.py`, `code/check_forward.cpp`: claim and cross-checks.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
