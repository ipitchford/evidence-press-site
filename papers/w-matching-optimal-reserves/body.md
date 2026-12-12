## Summary

**The picture.** Many services match two kinds of resource to people who need them: two vehicle types, two teams of workers with different skills, two compatible product variants, or red-cell units of blood groups A and B. Each kind of resource has *dedicated* customers who can use only that kind, and there is a third group of *flexible* customers who can use either (group AB patients, in the blood example). The compatibility graph has the shape of a W. Resources and customers arrive over time, and anyone not matched waits. A manager holding a unit of supply 1 while a flexible customer waits faces a choice: match now, or keep the unit back in case a dedicated-1 customer arrives who has no other option. A *reserve* is the number of units of a supply that the manager refuses to give to flexible customers.

In a paper published in 2022 (open version 2018), Cadas, Doncel and Bušić conjectured that, when dedicated customers are at least as costly to keep waiting as flexible ones, the best possible policy is simple: make every dedicated match first, then give flexible customers only the stock above one fixed reserve on each supply.

**What this release shows.**

> **The conjecture is true.** For discounted and for long-run average waiting costs, serving dedicated customers first and holding a fixed reserve on each supply is optimal against every policy, including policies that use the whole history or randomise. A two-number test decides whether any proposed pair of reserves is optimal, and a formula gives its long-run cost.

- **An exact test.** Any proposed pair of reserves can be checked by solving two linear equations and comparing two numbers with the prices. The test works for every ordering of positive prices, not only the conjectured one. When it fails, no rule that always serves dedicated customers first is optimal.
- **The published counterexample, solved.** When flexible customers are the expensive ones, reserve rules can fail. For the original authors' high-cost example the paper certifies the true optimum with an exact computer-assisted proof: a long-run cost of 33.98 per slot against 118.14 for the best rule with dedicated priority. A second rule that the original authors already tested is, in this paper's reading of its brief published description, within 0.081% of the optimum in their accounting.
- **Who waits, and for how long.** The paper gives the long-run distribution of the queues for any reserves and, for the symmetric model, a one-line formula for the optimal reserve and the complete trade-off between the waits of the two groups.

**The catch: flexible customers pay.** Reserves protect dedicated customers at the expense of flexible ones. In the paper's symmetric example, where 4% of customers are flexible and a waiting flexible customer costs half as much as a dedicated one, the cost-optimal reserve of 11 units cuts the mean wait of a dedicated customer from 13 to 8.9 slots, while a flexible customer, who would otherwise be matched on arrival, waits 121 slots on average. When flexible customers are rare their waits grow like one over the square of their share. A manager may therefore prefer a point on the trade-off curve that caps the flexible wait; the paper shows how to attain any such point exactly.

**What is not claimed.** All results are about one stylised model: one customer and one unit of supply arrive in each time slot, nobody gives up and leaves, waiting costs are linear and the arrival probabilities are known. The results concern mean waits and costs, not any individual's wait. No field data are used and no saving in a real service is claimed. No priority claim is made.

## Summary for specialists

Time is slotted; each slot brings one customer ($D_1$, $F$ or $D_2$) and one supply unit ($S_1$ or $S_2$), with i.i.d. pairs of full support on the six combinations (dependence within a pair allowed). Holding costs $d_1,f,d_2,s_1,s_2\ge0$ per item per slot; $a_i=s_i+f$, $B_i=s_i+d_i$. With net stocks $x_i=S_i-D_i$ and drift $\mu_i>0$, the reserve policy makes all dedicated matches and leaves residual net stock $z_i=\max\{\min(x_i,t_i),-x_j\}$ (Definition 11 of Cadas et al.).

- **Theorem 1 (exact test).** Let $r_i$ be the smaller root of $r=\delta(p_ir^2+l_ir+q_i)$ ($r_i=q_i/p_i$ for average cost) and $K=t_1+t_2$. Solve $u_i+r_i^{K+1}u_j=\frac{r_i}{1-r_i}(B_ir_i^{t_i}+a_jr_i^K-a_i)$. The reserve policy is optimal from every state among all admissible policies if and only if $0\le u_i\le a_i$; otherwise a modification is strictly better, even from empty queues. The average residual cost is $G(t)=a_1t_1+a_2t_2+u_1+u_2$. Valid for every order of positive prices with $a_i,B_i,d_i+s_j>0$.
- **Proposition 2 and Corollary 3.** All optimal pairs come from the unique real solution of $a_iL_{r_i}(-v_i)=B_i+a_jL_{r_j}(\phi_j)$; when $d_i\ge f$ a solution exists, which proves the conjecture for both criteria (Section 10 covers $a_i=0$ with an infinite reserve).
- **Proposition 5 and Theorem 6.** If the system has no solution, no dedicated-first policy is optimal. For any strictly positive pair prices there is a computable finite reduction (an existence result; the bound is impractically large).
- **Proposition 7 (computer-assisted).** For the instance of Cadas et al. (demand $(0.4,0.35,0.25)$, equal supply probabilities, prices $(10,10,1,1,1000)$) an explicit policy with state-dependent reserves of 11 to 15 is average-cost optimal: residual cost $33.97758161$ against $118.14231353$ for the best dedicated-first pair $(11,0)$; $542.22758161$ against $626.39231353$ in their pre-decision convention. The certificate holds exactly for $989.55137387\ldots\le s_2\le1027.72582316\ldots$.
- **Theorem 8.** For any finite reserves and asymmetric arrivals, the marginal laws of the residual shortfalls are geometric beyond explicit atoms; the joint law costs $O((1+K)^2)$ arithmetic operations.
- **Corollary 9 and Theorem 10.** In the symmetric model with flexible share $\varepsilon$ and price ratio $c=a_i/B_i$, the optimal common reserve is $\lfloor\operatorname{arsinh}(1/(2c))/\log((1+\varepsilon)/(1-\varepsilon))\rfloor$, and the least mean dedicated queue under a bound on the mean flexible queue is attained by randomising between two adjacent reserves on the residual state.
- **Theorem 11.** A second proof covers balanced i.i.d. batches, with a horizon-uniform performance bound.

## Technical account

**Why the earlier approach stalled, and the device that fixes it.** Cadas et al. reduced the conjecture to showing that the dynamic-programming operator preserves a class of value-function properties, and identified convexity near the boundary of the state space as the unresolved step (Sections 6.1.3–6.1.4 of the open version, arXiv:1810.08541 v2). The paper works instead with a policy evaluation. When the flexible queue is empty and supply $j$ is short by more than the reserve $t_i$, the reserve rule leaves supply $i$ above its reserve: the flexible customers run out first. This *forced excess* is fully determined by the shortage on the other side, so its cost can be charged to that side. The value function then stays a sum of two one-variable functions on the whole state space, each the expected cost of a stopped random walk, and the two certificate numbers $u_i$ are the boundary values of those walks. Checking that the rule minimises the right-hand side of the Bellman equation reduces to the sign conditions $0\le u_i\le a_i$. For average cost, a zero-mean-increment lemma for real random variables with equal laws replaces truncation arguments that fail when expectations may be infinite.

**The high-cost example.** Outside the conjectured regime the paper evaluates a candidate policy exactly in rational arithmetic on 116 retained states plus two geometric tails, and checks two inequalities (no single match lowers the bias; the Bellman inequality with equality on the policy's states) on all 210,463 feasible states of the box $[-18,18]^4$, with a written argument that extends both to every state. The policy serves flexible customers with the expensive supply 2 first, lets up to 16 right-dedicated customers wait rather than give them supply 2, and holds a reserve of 11 to 15 units of supply 1 that grows with that queue. The numerical search that suggested it plays no role in the proof.

**The published alternative.** Cadas et al. also tested a rule with priority to two edges and thresholds 14 and 0. Their verbal description of what the first threshold is compared with is brief, so the paper states its reading explicitly and evaluates it exactly: residual cost $34.41476124$, and 14 is also the best threshold of that form. With this reading the pre-decision costs agree with the two levels plotted in their Fig. 7. The certified optimum improves on it by $0.437$ per slot: 1.27% of residual cost and 0.081% of pre-decision cost. Most of the improvement over dedicated priority comes with much longer waits in the cheap right-dedicated queue (Table 3 of the paper).

![A falling curve of the mean wait of a dedicated customer, from 13 slots at the top left down to below 8 slots, against the mean wait of a flexible customer, from 0 to about 180 slots. Dots mark the fixed common reserves; labels mark T=0 (no reserve), T=4 and T=8; a square marks the lowest weighted cost at T=11, about 121 slots for flexible and 8.9 for dedicated customers; a dashed vertical line marks a ten-slot limit for flexible customers.](/assets/figures/w-matching-optimal-reserves-frontier.png "Figure 3 of the paper. Who waits under each reserve, in the symmetric model with flexible share 4%. Each dot is a common reserve T; the line joining adjacent dots is the best possible trade-off, attained by mixing two adjacent reserves (Theorem 10). At cost ratio c = 0.5 the cost-optimal reserve is 11: dedicated waits fall from 13 to 8.9 slots and flexible customers wait 121 slots on average.")

**Practical guidance (Section 8).** These are exact evaluations of the proved symmetric formulas. On 81 settings with flexible share between 0.01 and 0.4 and price ratio between 0.001 and 5, the floor formula agreed with direct minimisation every time; the simpler rule $\mathrm{round}(\operatorname{arsinh}(1/(2c))/(2\varepsilon))$ was never more than one unit off and cost at most 0.78% extra when $\varepsilon\le0.1$, but up to 39% at $\varepsilon=0.4$. Misjudging the flexible share is asymmetric: underestimating it (too large a reserve) costs more, and halving the estimate cost 33–60% extra in the four examples. Equal mean waits for the two groups keep between 13% and 85% of the attainable saving across those examples; at share 4% and $c=0.5$, both groups wait 12.06 slots and 45% of the saving remains.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the 23-page paper, which opens with a plain-language account, a claims table and a notation table and closes with limitations and a plain-English summary. The exact test was compared with finite-horizon dynamic programming over all raw actions (2,895,800 action evaluations), and a separately written policy-iteration program found it consistent on 40 random instances covering dependent pair laws and all price orders. The certificate of Proposition 7 is checked in exact rational arithmetic and rechecked by a separate program on 3,713,875 states with its own minimisation, and the optimum $33.97758161$ was reproduced by the separately written policy iteration. The stationary law was checked against 21,762 balance equations and reproduces the published exact costs of Sagastabeitia, Anton and Doncel at reserves 0 to 2.

**Release replay.** The frozen package was replayed once from a fresh copy before release (CPython 3.12.11, Node.js, one job): `reproduce.py` regenerated both tables and matched all nine transcripts byte for byte in 32 seconds. A deliberately altered copy of a recorded exact value was rejected by the transcript comparison, and the same alteration was refused by the integrity check. GitHub CI on Linux reruns `reproduce.py` and the negative control. The separately written numba-based checks were run during the research and were not re-run at release; their recorded outputs are in the package.

**Who checked what.** The questions, proofs, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five separate readings of an earlier draft (editorial, methods, domain literature, practical perspective and a deliberately adversarial reading), an adversarial reading of each main proof by a second AI system, which left no objection unresolved, and separately written code with exact rational arithmetic for the computational claims. Every objection and what was done about it is in `REVIEW.md`. These are internal checks, and none of them is **peer review**; nothing has been formalised in a proof assistant. Proposition 7 and the price interval after it are computer-assisted.

**Limitations.**

- One customer and one supply unit per slot (or balanced batches), no abandonment, linear holding costs, a known stationary arrival law and full support on the six arrival pairs. The forced-excess argument uses the single shared class and no abandonment.
- Results concern mean queues and long-run or discounted costs, not individual waits or tail risk.
- Outside the conjectured regime the general reduction (Theorem 6) is impractically large; the high-cost certificate is specific to that instance and was found numerically before it was proved.
- The comparison with the published alternative uses the paper's reading of a brief description; the original simulation code was not inspected.
- The Python scripts do not refuse `python -O`: under `-O` their `assert` checks are skipped (at release, two of them were confirmed to run to completion that way). Run them with assertions enabled, as `reproduce.py` does.
- Section, proposition and figure numbers of the source papers follow their open versions (arXiv:1810.08541 v2 and HAL hal-05399976), not the journal versions.

## Relationship to earlier work

The conjecture, the reserve policy (their Definition 11) and the high-cost example are due to Cadas, Doncel and Bušić (*Performance Evaluation*, 2022), building on threshold optimality for the N graph (Cadas, Bušić and Doncel, 2019). Sagastabeitia, Anton and Doncel (*Queueing Systems*, 2026) computed the stationary law of the symmetric model exactly for reserves 0, 1 and 2, approximated larger reserves with a product-form model, and listed general reserves and asymmetric arrivals as future work; the paper recovers their exact costs and extends the law to all reserves and asymmetric arrivals. Reserves are protection levels in the inventory-rationing sense of Veinott (1965) and Topkis (1968), and Bao et al. (2018) report a decomposition into convex scalar functions for one product with several backorder classes; separable dynamic programming is not claimed as new. The stability and approximate-optimality literature on matching models (Bušić, Gupta and Mairesse; Bušić and Meyn; Gurvich and Ward; Kerimov, Ashlagi and Gurvich) concerns general networks or heavy traffic, whereas here the network is fixed and the optimum is exact. A literature search of limited scope (scholarly indexes, publisher pages and repositories, in English with narrower French and Spanish checks) found no earlier proof of the conjecture; this is not a priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in matching queues and stochastic control | A proof of the conjecture, an exact test valid for all price orders, a finite reduction and a certificate technique for a non-separable instance | Unit paired arrivals, no abandonment, linear costs; not peer reviewed |
| Operations researchers designing allocation rules | A closed-form reserve for the symmetric case, the exact waiting trade-off, and the cost of misestimating the flexible share | Stylised model with known arrival rates; mean waits only |
| People who set service policy | Evidence that cost-optimal reserves can make flexible customers wait very long, and that capping their wait is a policy choice with a computable cost | No field data; no claim about any real service; abandonment changes the analysis |

## Why the problem matters

Holding back a flexible resource is a common operational decision: keeping rare-skill staff free for the jobs only they can do, or rationing compatible blood units. The W model is the smallest network in which two non-interchangeable supplies compete for one shared class, and its optimal control had remained open because the value function loses the convenient structure at the boundary where the flexible queue empties. The result shows that a simple, auditable rule is optimal in the conjectured regime and gives an exact test for when it stops being optimal. It also makes the distributional side visible: the cost-optimal rule can place a very large share of the waiting on the customers who were willing to accept either resource, which in a service where flexibility is declared discourages declaring it.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with Python 3.10 or later (standard library only) and Node.js 18 or later:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c SHA256SUMS on Linux
python3 reproduce.py --jobs 1          # about 30 s; add --skip-html without Node.js
```

`reproduce.py` checks the digests, copies the scripts to a temporary folder, regenerates `fig5-values.csv` and `coin-probabilities.csv` and compares all nine transcripts byte for byte; it must end "All selected transcripts and tables reproduced." **Keep Python assertions enabled**: several scripts check results with `assert` statements and do not refuse `python -O`, so never run them directly with `-O` or with `PYTHONOPTIMIZE` set (`reproduce.py` starts each script without `-O`). The separately written checks in `independent/` need numpy, scipy and numba (about two minutes in total), and `research/w.py` evaluates the test and cost formula for your own rational inputs. `research/w-calculator.html` is an offline browser calculator for the test, the cost of any reserve pair and the symmetric waiting trade-off; it was opened once in a browser at release and displayed legibly at desktop and phone widths, and its arithmetic is checked by `verification/check_calculator.py`. The release replay and its negative controls are recorded in `REPLAY_RECEIPT.md`.

## The most valuable next projects

- Extend the forced-excess argument to customers who abandon, or show where it fails.
- A practical algorithm, or structure, for the optimal policy when flexible customers are the expensive class, beyond the single certified instance.
- Optimal reserves for networks with more than two supplies sharing one flexible class, where the forced excess is no longer determined by one opposing coordinate.
- An external specialist check of the proof of Theorem 1 and the certificate of Proposition 7, and a rerun of the independent checks on another machine.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `figures/` | The paper (23 pages), its LaTeX source and figure script |
| `reproduce.py`, `research/`, `verification/` | Exact-arithmetic scripts and transcripts for every computational claim, the certificate table of Proposition 7, the coin probabilities of Theorem 10, the browser calculator and its check |
| `independent/` | Separately written checks: policy iteration over all release decisions, random instances of Theorem 1, the symmetric tables and the practical-guidance grid |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Guide, machine-readable claim index, and the internal review's objections and responses |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `LICENSE-TEXT`, `LICENSE-CODE`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT), citation, digests |
