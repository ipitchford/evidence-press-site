## Summary

**The question.** At the start of an outbreak, each case infects some number of others on average. Epidemiologists call that number $R_0$. Given $R_0$, how many people can be infectious at the same time when the outbreak is at its worst?

**The difficulty.** The textbook model treats everybody alike and gives a simple answer. Real people are not alike. Children mostly meet children, some people meet many others, and towns are far apart. Could such a pattern push the peak above the textbook value?

**The answer.** No, under the conditions below. The textbook value is the highest possible peak:

$$p(R_0)=1-\frac{1+\ln R_0}{R_0}.$$

| Each early case infects | Infectious at once, at most |
|---|---|
| 1.5 others | 6.3% of people |
| 2 others | 15.3% |
| 3 others | 30.0% |
| 5 others | 47.8% |

**An example.** Take $R_0=3$, so the limit is 30.0%. In simulations with 43 estimated patterns of contact between age groups, the peak was between 22.9% and 28.3%. Uneven mixing lowered every peak.

**The conditions.**

- **Two-way contact.** If A can infect B, then B can infect A just as easily.
- **Contacts that do not change.** Lockdowns and school holidays change them, so they are not covered.
- **Equal people, apart from their contacts.** Everybody is equally susceptible and, once infected, equally infectious, with the same course of recovery. Recovered people stay immune.
- **A start from small numbers.** When people recover at a constant rate, any small seed obeys the limit up to an excess that vanishes with the seed. When infection is passed on after one fixed time, the outbreak must have settled into its early pattern. Otherwise it can go above the limit, however small the seed.

**The limits.** The theorem caps the height of an epidemic. It does not cap its timing or the time spent above a threshold. It counts infectious people, not illness or deaths. It can fail when a condition is dropped. It is not advice for managing any outbreak.

**Status.** An unrefereed candidate, prepared with AI assistance. The two main inequalities are verified in the proof assistant Lean. Not peer reviewed.

## Why uneven mixing lowers the peak

Early on, infection concentrates in the groups where it spreads best. When these people have recovered, they shield the others. So when a given share of everybody has recovered, fewer people have been infected, and fewer are infectious, than if everybody were alike.

Two-way contact matters because it ties two roles together. A group that infects many others is also exposed to them, so it is used up early. If some people could infect many without being exposed themselves, this protection would be lost.

Turning the idea into a proof for every pattern and every moment takes a quantity that can only fall as the outbreak proceeds. It starts at zero, and as long as it is not positive the limit holds.

## What each theorem covers

- **Theorem 1.** The limit at every moment of a settled outbreak, for recovery at a constant rate and for a fixed time between infections.
- **Theorem 2.** Any small seed, when people recover at a constant rate.
- **Theorem 3, Corollary 4.** Infections with a latent period, for $R_0$ up to 25.
- **Theorem 5.** Every course of infectiousness, if groups have only two levels of early risk or people mix in proportion to their contacts.
- **Corollary 6.** People who are immune before the outbreak, for instance through vaccination.
- **Corollary 7.** The load above a threshold: the area between the curve and the line.
- **Proposition 8.** The total number ever infected. This result was known.

With a fixed time between infections, the limit applies to the share infected during one generation.

## Where the limit fails

Each row of the table drops one condition. In all four examples $R_0=2$. The numbers are computed, not proved.

| Dropped condition | Value reached | One-group value |
|---|---|---|
| Equal susceptibility | peak 16.7% | 15.3% |
| Two-way transmission | peak 22.2% | 15.3% |
| Contacts that stay the same | peak 15.6% | 15.3% |
| Equal recovery | final size 82.8% | 79.7% |

In the last example it is the total number infected that goes above the one-group value. The peak there stays low, and it is not known whether unequal recovery can raise the peak.

The limit also needs the right $R_0$, computed for the uneven population. The average number of contacts gives a value that is too small.

## Summary for specialists

Group $j$ is a share $n_j$ of the population, and $\langle a\rangle=\sum_jn_ja_j$. The matrix $B$ satisfies $n_jB_{jk}=n_kB_{kj}$, and $R_0$ is its largest eigenvalue, with $B\phi=R_0\phi$. Let $w_j$ be the share of group $j$ infected so far. Let $r_j$ be the share of its infectiousness already spent, which in the SIR model is the recovered share. Then $w_j=1-e^{-(Br)_j}$. An outbreak is settled if $r(t)=e^{\lambda t}(\phi+o(1))$ as $t\to-\infty$, with $\phi>0$.

- **Theorem 1.** For $R_0>1$, in SIR and with a fixed generation time, $1-\langle w\rangle\ge e^{-R_0\langle r\rangle}$ at every time. Hence $\langle w\rangle-\langle r\rangle\le p(R_0)$. One group attains it.
- **Theorem 2.** In SIR both bounds hold in the limit for every sequence of seeds that tends to zero, also when the population falls into separate parts.
- **Theorem 3.** In SEIR with rates $\alpha$ and $\gamma$ the same holds for $1<R_0\le25$, and whenever $R_0\le1+6(\alpha+\gamma)^2/(\alpha\gamma)$. Infectious people alone stay below the one-group SEIR curve (Corollary 4).
- **Theorem 5.** For every law of infectiousness the inequality holds if $\phi$ takes at most two values or mixing is proportionate.
- **Corollary 6.** With a share $A$ still at risk and effective number $R_e$ of the actual pattern, the peak is at most $A\,p(R_e)$.

## Technical account

The proof attaches to each group a storage that measures how far the infection pressure differs from its value in one group. Its population average starts at zero. Its rate of change is a sum over pairs of groups that has a sign when contacts are two-way. With a latent period a second term is needed, and the number 25 comes from that term.

## Evidence, assurance and limitations

**What is checked by machine**

- The two inequalities of Theorem 1 and the existence of the outbreaks it describes, for both models, in Lean. Only the standard axioms are used.
- The coefficients of one lemma behind Theorem 3, in exact arithmetic.
- The falling quantity, the examples of failure and every number in the tables, by numerical programs.

**What is not**

- Theorems 2, 3 and 5 and the corollaries rest on written proofs.
- In Theorem 1, equality for one group, uniqueness and the step from the usual SIR equations to the form used in Lean are on paper.
- The results on 43 contact patterns are simulations. They illustrate the theorem and prove nothing.

**Review.** The paper was prepared with AI assistance. The two inequalities of Theorem 1 and the existence of the outbreaks it describes are verified in Lean for both models. The other proofs were checked in separate AI reviews. No review by a human specialist is recorded, and the paper has not been peer reviewed.

**What the theorems leave out**

- **Differences in susceptibility.** With published estimates for COVID-19 and pandemic influenza, no simulated peak went above the one-group value. Invented profiles can do so.
- **Changing behaviour.** People who meet fewer others during an outbreak are outside the model.
- **Chance.** The model describes large populations by averages.

## Relationship to earlier work

**The total number infected.** The same statement for the final size is not new. Lemonnier, Scaman and Vayatis proved it in substance for undirected networks in 2018. Andreasen (2011) and Clancy and Pearce (2013) proved it for proportionate and related mixing.

**Differences in susceptibility alone.** Ball compared such populations with uniform ones in 1985. Dolbeault and Turinici proved in 2020 that the peak is lower at the same $R_0$.

**Uneven contacts.** Lower peaks at the same $R_0$ had been seen in examples and simulations, for instance by Mills and Riley and by Ellison. Tkachenko and co-authors reduce proportionate mixing to a one-group model with a changing reproduction number. That may give a short proof in this special case.

**A preprint found after the paper was finished.** Maier’s [preprint of 30 December 2026](https://arxiv.org/abs/2612.49035) derives peaks for populations that mix evenly. It also simulates a model with age groups for eight countries, where the peak was lower. The paper does not cite it.

**Results that seem to disagree.** Backhausz, Kiss and Simon, and Albi, Pareschi and Zanella, report higher peaks with uneven mixing. They do not hold $R_0$ fixed. Hickson and Roberts do, and find a slightly higher peak in a case where transmission is not two-way in the sense used here.

**Earlier releases.** [How fast does an epidemic die out on a network?](https://evidencepress.org/releases/nimfa-sis-decay-envelopes/) finds that even mixing is also the extreme case for infections that can be caught again. [Certifying vaccine allocations against epidemic peaks](https://evidencepress.org/releases/epidemic-peak-allocation-certificates/) warns that the plan with the smallest $R_0$ need not give the smallest peak.

**How far the search went.** We found no earlier proof of the peak bound or the all-times inequality for general symmetric contacts. The searches were made on 31 December 2026 and 1 January 2027 and had a limited scope. Two sources were not read: Cane and McNamee (1982), The spread of infection in a heterogeneous population, and Guo, Li and Shuai (2008), A graph-theoretic approach to the method of global Lyapunov functions. The appendix of the paper and `search-record.md` in the package list the queries.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| People who model epidemics | A check on simulations: a higher peak means that a condition is broken or $R_0$ was computed differently | The conditions are strict |
| Mathematicians | A falling quantity that compares a whole outbreak with one group, and an open inequality | Most proofs lack specialist review |
| Teachers | The simple model as an upper limit, with small examples of failure | It is a limit on the height only |
| Planners | A reason to ask how $R_0$ was computed and which differences between people were included | No advice for a particular outbreak follows |

## Why the problem matters

The one-group model is the first one that students meet, and it ignores that people mix unevenly. It is useful to know in which direction it errs. Under the stated conditions it errs on the high side, for every pattern of contact and at every moment.

The size of the gap depends on the infection. In the simulations the one-group model overstated the peak by 29% at $R_0=1.3$ and by 7% at $R_0=15$, in the median. So the limit is a fair guide for very contagious infections and a loose one near the threshold.

## How to inspect or reproduce the recorded checks

Download `how-high-can-an-epidemic-peak.zip` from the Zenodo record ([10.5281/zenodo.25862299](https://doi.org/10.5281/zenodo.25862299)) or from the GitHub release. The quick checks need Python 3.10 or later with the library NumPy.

```sh
unzip -q how-high-can-an-epidemic-peak.zip -d epidemic
cd epidemic
./verify.sh
```

This takes about half a minute and ends with `ALL CHECKS PASSED (quick)`. There are three more modes.

- `./verify.sh data` downloads the contact data, about 5 MB, and repeats the simulations in a few minutes.
- `./verify.sh lean` builds the Lean proofs. It needs the tool `elan` and about 5 GB of disk, because it downloads the library Mathlib.
- `./verify.sh full` does everything.

The contact data are not in the package. The POLYMOD diaries may not be used commercially.

## The most valuable next projects

- Prove the inequality for every course of infectiousness, or find a counterexample. In 200,000 random populations none appeared.
- Find the largest possible peak when susceptibility varies within a given range.
- Decide whether unequal recovery can raise the peak.
- Bring Theorems 2, 3 and 5 into the proof assistant, and have specialists read them.

## What is in the evidence package

- `paper/`: the 19-page paper with its source, bibliography and search record.
- `lean/`: the Lean proofs, with a table from the paper to the Lean names.
- `code/`, `verify.sh`: the programs and the entry point.
- `output/`: the computed tables and recorded output.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `CLAIMS.json`, `ASSURANCE.md`: each claim with its evidence, what is not claimed, and the review record.
- `AI_INDEX.md`: a guide for automated readers.
