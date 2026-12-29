## Summary

**What is a Hopfield network?** It is a mathematical model of a memory. The network consists of many simple units, and each unit is either on or off. A stored memory is one particular pattern of on and off. All memories are kept together in a single table of connections between the units; there is no separate place for each of them.

**How does it repair a damaged pattern?** Start the network from a copy with mistakes in it. Each unit then looks at all the others, weighs what they say through the table of connections, and takes the state they vote for. If all goes well, the mistakes disappear step by step.

**The question.** The more patterns are stored, the more they disturb each other. How badly can a pattern be damaged and still be repaired, when many patterns are stored?

**The answer, with numbers.** Suppose that the network stores one random pattern for every ten units, and that 26% of a pattern's units are flipped at random. After four rounds in which all units update together, fewer than 0.8% of the units are wrong. With twelve patterns for every hundred units, the same holds if 17.5% are flipped. These are proved statements about large networks.

**What happens afterwards.** The units may then go on updating one at a time, in any order whatever. The proportion of wrong units stays below 3%. This is a separate and weaker promise: the error is below 0.8% at the end of the four rounds, and below 3% for ever after.

**Every memory, not just most.** For large networks, the guarantee holds with overwhelming probability for all stored patterns at once. For each pattern it covers all but a vanishingly small share of the randomly damaged copies.

**Where three rounds stop being enough.** The paper also proves a failure. With twelve patterns for every hundred units, three rounds reach the 0.8% target if the damage is below about 16.49%, and miss it above. A copy that misses this deadline may still be repaired in a later round.

**What it does not say.** The damage is random. Damage arranged by an opponent is not covered. A few wrong units may remain. The proof gives no size at which a network is large enough, and some of the simulated networks in the paper fail. The network is a model, and nothing here is a statement about real brains or about modern AI systems.

**Status.** A mathematical proof, in which a finite list of numerical inequalities is checked by computer with guaranteed error bounds. The checks of the work were AI-assisted, and no review by a human specialist is recorded. Not peer reviewed; not formally verified.

## Summary for specialists

There are $M$ independent uniform patterns $\xi^\mu\in\{-1,1\}^N$, and the weights follow the Hebb rule with zero diagonal,

$$\begin{gathered}J_{ij}=\frac1N\sum_{\mu=1}^M\xi_i^\mu\xi_j^\mu\quad(i\ne j),\\ J_{ii}=0.\end{gathered}$$

The load is $a=\lim M/N$. A parallel update replaces every sign by the sign of its input, and ties keep the sign. A cue at damage rate $d$ is a stored pattern with independent sign flips of probability $d$. All statements hold for large $N$, with probability at least $1-e^{-cN}$ over the patterns, for every stored pattern, and for all cues outside a set of conditional probability at most $e^{-cN}$.

**Theorem A.** For every fixed number $T$ of parallel updates and every $\varepsilon>0$, the error fraction and the score, a scaled energy, stay within $\varepsilon$ of the values $e_t(a,d)$ and $S_t(a,d)$ of an explicit recursion for $t\le T$.

**Theorem B.** At the loads and damage rates of three tables, the error fraction is below $e_*$ after $T$ parallel updates and below $\rho$ at all later times under every serial schedule. Only finitely many signs change afterwards. Some of the rows:

| Load $a$ | Damage $d$ | Updates $T$ | Endpoint error below $e_*$ | Later bound $\rho$ |
|---|---|---|---|---|
| .05 | 39% | 5 | 0.8% | 3% |
| .10 | 26% | 4 | 0.8% | 3% |
| .12 | 17.5% | 4 | 0.8% | 3% |
| .136 | 5% | 4 | 0.8% | 2.3% |
| all from 0 to .10 | all from 0 to 23.8% | 3 | 0.8% | 3% |
| all from 0 to .1356 | all from 0 to 5.5% | 3 | 0.8% | 3% |

**Theorem C.** At seven loads the equation $e_3(a,d)=0.008$ has exactly one solution $d_*$ in $[0,\tfrac12]$. Below $d_*$ the conclusion of Theorem B holds with three updates, $e_*=0.8\%$ and $\rho=3\%$. Above $d_*$, up to 50% damage, all cues outside an exponentially small set have more than 0.8% errors after three updates.

| Load | Critical damage $d_*$ for three updates |
|---|---|
| .05 | 36.202% to 36.203% |
| .08 | 29.508% to 29.509% |
| .10 | 23.991% to 23.992% |
| .12 | 16.490% to 16.492% |
| .13 | 11.132% to 11.133% |
| .134 | 8.394% to 8.399% |
| .135 | 7.633% to 7.634% |

**Theorem D.** The conclusion of Theorem B extends to five rectangles with loads between .1356 and .1360, and to the pair $a=.1365$, $d=3.5\%$ with five updates and later bound 2.3%. This theorem rests on a synchronization theorem quoted from Mourrat. Its statement was read, and its proof was not checked.

## Technical account

**Two parts.** First the errors have to become few, and then the network has to stay near the pattern. This scheme goes back to Komlós and Paturi.

**The first updates (Sections 5 to 7).** The same table of connections is used in every round, so each round depends on all earlier ones. The recursion that keeps track of this is due to Bollé, Busquets Blanco and Verbeiren. The paper proves it for a fixed number of rounds, with an exponentially small probability of failure. This error bound is what allows a statement about all stored patterns at once. The proof first replaces the random signs in the table by normal random numbers and then removes the replacement.

**Staying near the pattern (Section 8).** One-at-a-time updates never lower the score. The paper bounds the score on the whole sphere of states at a fixed distance from the pattern. Once the network is inside the sphere with a higher score than every state on it, it can never leave.

**The numbers (Section 9).** What remains are finitely many strict inequalities between limiting values. Programs verify them in ball arithmetic, on whole rectangles of loads and damage rates where the tables give ranges.

**Slightly higher loads (Section 10).** A second comparison gives a sharper bound on the sphere. The gain in load is small, and the other theorems do not depend on it.

**Finite networks (Section 11).** Simulations with up to 64,000 units show how the limit is approached. At load .10 and 26% damage, 190 of 300 trials with 1,000 units ended below 0.8%, 93 of 144 with 4,000 units, and 41 of 64 with 12,000 units. At load .136 and 5% damage, a few networks later left the 2.3% bound. Two such failures are shown step by step.

## Evidence, assurance and limitations

- **What the claim rests on.** A written proof, and finitely many inequalities verified in interval arithmetic. Theorem A uses no computation. No program checks the probabilistic arguments, and nothing has been formalised in a proof assistant.
- **A quoted theorem.** Theorem D, and only Theorem D, uses the synchronization theorem of Mourrat.
- **Tests that can fail.** The replay runs six altered copies of its programs. Each has to be rejected with a stated message.
- **Review.** AI-assisted checks. One reader with no part in the work read the complete 30-page draft, found all four theorems sound and asked for minor changes. The author made them, and later rewrote the account of Burshtein's paper after reading it in full. No further reader has read the changed version. Not peer reviewed; not formally verified.
- **Random damage only.** A small set of damaged copies is excluded, and it may depend on the pattern. Cues chosen by an adversary are not covered.
- **Two different bounds.** The endpoint error of 0.8% holds after the parallel updates. For all later times only the larger bound of 3%, or 2.3% at the highest loads, is proved.
- **Large networks.** No usable size follows from the proof. Some simulated networks miss the endpoint bound, and some leave the later bound.
- **The failure statement is about a deadline.** It concerns three updates and the 0.8% target. At load .12 and 17.5% damage a fourth update is enough.
- **The picture** at the top of this page is an illustration. It is not part of the proof.

## Relationship to earlier work

**Recall with many stored patterns.** Komlós and Paturi (1988) proved that a Hopfield network corrects errors when the number of patterns is a small enough fraction of the number of units. They give no value for this fraction. Their theorem covers all nearby cues, even those chosen by an adversary, and in this respect it is stronger than the present one.

**Large random damage.** Burshtein (1998) proved recall of all stored patterns from random damage at any rate below one half, if the load is small enough. The paper works out one case, load .02 with 9% damage, for the first update. Neither recall from large damage nor a numerical load is therefore new.

**The recursion.** Bollé, Busquets Blanco and Verbeiren (2004) derived the equations for parallel updates. Earlier steps are due to Gardner, Derrida and Mottishaw, to Amari and Maginu, and to Patrick and Zagrebnov.

**Energy barriers.** Newman, Loukianova, Talagrand, and Feng, Shcherbina and Tirozzi proved that energy barriers surround the stored patterns, and Stojnic computed sharper values. A barrier keeps a network near the pattern once it is there. It does not show that a badly damaged copy gets there.

**What is new, to our knowledge.** Explicit loads up to .1365, with several updates and later confinement, for every stored pattern at once; and the matching failure statement for three updates.

**How the comparison was made.** Searches on 29 December 2026 (recent arXiv listings, OpenAlex, DataCite, Crossref, GitHub and the web) found no earlier guarantee of this kind at loads near .1. They have a limited scope, and zbMATH and MathSciNet were not searched. Burshtein's paper of 1998 was read in full. The other main sources were read in part, and some were seen only as abstracts or through citations. The record in the package says which, and it lists queries that were run, each with its date, service and result.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Probabilists and theorists of spin glasses | A law for a fixed number of parallel updates with binary patterns, hard signs and exponentially small failure probability | Fixed number of updates; no explicit constants |
| Researchers on associative memory | Proved reference values for the classical model, against which simulations and approximate theories can be compared | Large networks, random patterns, random damage |
| Teachers of neural networks and statistical physics | A concrete answer to the question how much damage the textbook model repairs | A model, not a description of real memory |
| Readers interested in computer-assisted proofs | A case in which a probabilistic theorem is reduced to a short list of verified inequalities | The programs verify the inequalities, not the reduction |

## Why the problem matters

The Hopfield network is one of the best-known models of how a memory can be spread over many simple parts and still be recovered from a damaged cue. Its capacity has been studied with the methods of statistical physics since the 1980s, and the usual accounts of it rest on calculations and simulations. Rigorous theorems said that repair works if few enough patterns are stored, mostly without saying how few. This paper supplies numbers for the classical model, at loads close to the value of about .138 at which statistical physics expects recall to break down.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25764802](https://doi.org/10.5281/zenodo.25764802)) or the GitHub release, download these files into one folder:

- `hopfield-network-damage-repair.zip`: the paper with its source, the programs with their recorded output, the simulation data and the documentation
- `hopfield-network-damage-repair.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.10 or later, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q hopfield-network-damage-repair.zip -d hopfield
cd hopfield
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install -r package/requirements.txt
../env/bin/python -B package/replay.py
```

Both digest checks must report `OK` for every file. The replay takes about four minutes on one processor core. It runs the programs, compares their output with the recorded output, runs six altered copies that must be rejected, and ends with `ALL PASS`. The automatic check on GitHub does the same on Linux.

The programs verify inequalities between numbers. The written proof has to be read.

## The most valuable next projects

- Prove recall at such loads from every cue within a stated distance, including damage chosen by an adversary.
- Find a network size from which guarantees of this kind hold.
- Locate the edge of repair when the number of updates is not limited in advance.
- Treat updates that are made one at a time from the start.
- Prove Theorem D without the quoted synchronization theorem.
- A check by specialists in spin glasses and in message-passing algorithms, above all of Sections 5 to 8 and 10.

## What is in the evidence package

One ZIP file, `hopfield-network-damage-repair.zip`, contains:

- `paper/`: the 31-page paper with its LaTeX source and bibliography.
- `package/`: the programs, their recorded output, a second calculation, `replay.py`, which runs all of these with the altered copies, and the simulation programs with their data.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
