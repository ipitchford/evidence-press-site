## Summary

**The question.** Three people are giving up a shared flat. Six things belong to all of them. Nobody wants to sell anything, and no money may change hands. How can they divide the things so that nobody has good reason to complain?

**The promise.** One of the three, chosen in advance, gets a share they like at least as much as either other share. Each of the other two may still envy somebody, but that envy disappears as soon as any one thing, even the least of it, is taken out of the envied share. This weaker condition is known as EFX, short for “envy-free up to any good”.

**The result.** This promise can always be kept, for three people and any number of things. It does not matter who is chosen, or what points the three people give. Points are not even needed. It is enough that each person’s comparisons are consistent: adding the same thing to two piles never changes how the two compare.

**An example.** Ash, Blake and Casey each spread 100 points over the six things. Casey is the one who must envy nobody.

| | Ash | Blake | Casey |
|---|---|---|---|
| bookcase | 15 | 5 | 5 |
| sofa | 20 | 40 | 30 |
| record player | 10 | 20 | 5 |
| bicycle | 40 | 10 | 40 |
| coffee maker | 5 | 15 | 5 |
| rug | 10 | 10 | 15 |

Ash and Casey both badly want the bicycle. There are 729 ways to hand out the things, and each of them leaves somebody preferring another share. Five of them keep the promise. Here is one:

- **Casey: the bicycle.** Worth 40 to Casey, who sees 35 and 25 elsewhere.
- **Blake: record player, coffee maker, rug.** Worth 45 to Blake, who sees 45 and 10 elsewhere.
- **Ash: bookcase and sofa.** Worth 35 to Ash, who sees 25 in Blake’s share and envies the bicycle. That is a single thing, and without it Casey has nothing.

**The limits.** The theorem is for three people. It takes the reports as honest. Someone may still envy a single prized thing, as Ash does here. There is no money, and no single thing is shared.

**Status.** An unrefereed candidate. The main theorem is proved in the paper and has been checked in the proof assistant Lean. The method for finding a division is proved in the paper, but not in Lean. The work is AI-assisted. Not peer reviewed.

## Why the promise is surprising

A promise to one person usually costs the others something. Here the other two lose nothing of their guarantee. EFX for all three was already known to be possible for people who value things by points, and it still holds for all three when one of them envies nobody.

The promise also breaks quickly once the setting is loosened. In each line below there is a printed example in which every possible division fails. The numbers count the things, or the chores.

| Change to the setting | Fails from |
|---|---|
| A strict pecking order: the second person must also not envy the third | 4 |
| The chosen person’s comparisons are not consistent | 6 |
| The comparisons of both other people are not consistent | 7 |
| Chores to be done, in place of things to be enjoyed | 8 |

The last line is a real difference between good things and burdens. People who share good things can be promised something that people who share burdens cannot. For up to seven chores the promise holds, by a computer search in an earlier release. The case of seven rests on a solver run without an independent certificate.

Inconsistent comparisons are common enough. Two things may be useful only together, or one may replace the other.

## Summary for specialists

A *comparative order* on the bundles of a finite set of goods is a complete and transitive relation $\preceq$ with $\varnothing\preceq\{g\}$ for every good $g$, and with $S\preceq T$ if and only if $S\cup\{g\}\preceq T\cup\{g\}$ whenever $g\notin S\cup T$. Nonnegative additive values give such orders. Ties and worthless goods are allowed. EFX is meant in its demanding form: envy must vanish after the removal of *any* good, worthless ones included.

- **Theorem 1.** If each of three people has a comparative order, all the goods can be divided so that a prescribed person is envy-free and the other two are EFX.
- **Corollary 2.** The same holds for nonnegative additive values, and for every value function that never contradicts a comparative order. For nondecreasing values this is exactly the class of nice cancelable valuations of Berger, Cohen, Feldman and Fiat.
- **Theorem 3.** Let one of the two EFX people have whole-number values with total $N$, and the other two people nonnegative rational values. For $m$ goods a division is found in at most $(N+1)(m+1)^2$ rounds, each polynomial in the length of the input. If that one person accepts a guarantee weakened by a factor $1-2\varepsilon$, with $0<\varepsilon<1/2$, the number of rounds grows with $\log N$. The other two guarantees stay exact.
- **Theorem 4.** The promise fails for every number of goods from six on with an increasing chooser and two additive people, from seven on with an additive chooser and two increasing people, and from four on if the second person must also not envy the third. It fails for every number of additive chores from eight on. The increasing functions may be taken submodular, or supermodular. Six and four are the smallest numbers: four by a short argument in the paper, six by public notes of others together with our own check of all pairs of strict comparative orders on five goods. No such claim is made for seven.

## Technical account

**The idea.** Call a division *good* if it already satisfies Blake and Casey. Among all good divisions take one whose first share is best for Ash. If Ash still objects to another share, some smallest part of that share already beats what Ash has. Casey keeps only that part, Blake cuts everything else into two, and Ash takes the better piece.

**In the example.** A first try gives Casey the bookcase, the bicycle and the coffee maker, Blake the sofa, and Ash the record player and the rug. Ash objects, and the bicycle alone already beats Ash’s share. So Casey keeps the bicycle, Blake cuts the other five things into two parts, and Ash takes the bookcase and the sofa.

**Where the work lies.** The new piece may still fall short for Ash. Steps 4 to 8 of the proof show that a better good division then existed from the start, which contradicts the choice.

**Comparisons only.** The proof never adds up points. It uses one exchange rule: if $P\preceq P'$ and $Q\preceq Q'$, and $P'$ and $Q'$ have no thing in common, then $P\cup Q\preceq P'\cup Q'$. This is why it covers orders that no list of points can reproduce. Such orders exist from five goods on.

**From proof to method.** The program starts from any good division and follows the proof. Where the proof reaches a contradiction, the program finds a better division and continues from there. With 1,000 points and ten things the proved bound is 121,121 rounds. In the 60,000 random cases of the standard test the program never needed more than eleven. Harder inputs can need more; the most seen in any test was 59.

## Evidence, assurance and limitations

**Checked in Lean 4, with the Mathlib library**

- Theorem 1 and Corollary 2, for any number of goods.
- The four examples behind Theorem 4 at their printed sizes, with the submodular and supermodular functions.
- A five-good comparative order that no list of values reproduces.

**Outside Lean**

- Theorem 3, the bound on the number of rounds and the program `share.py`. The proof is in the paper. The program checks each of its answers against the definition.
- The step in Theorem 4 from the printed sizes to all larger numbers, proved in the paper, and the statements that six and four are the smallest numbers.
- The counts of divisions, and the examination of all 35,773,920 pairs of strict orders on five goods, made by ordinary programs.

**Review.** The proofs, the paper and the programs were prepared with extensive use of AI systems. Theorem 1 and Corollary 2 are checked by Lean; the other proofs and the programs were checked by separate AI-assisted review and recomputation. No review by a human specialist is recorded, and the paper has not been peer reviewed.

**What the promise leaves out**

- **Three people only.** Whether four people with point values can be promised one envy-free share and three EFX shares is open. A recent preprint gives a proof of EFX for four such people, without an envy-free person.
- **Honest reports.** Someone who knows the others’ numbers may gain by misreporting.
- **Some envy remains.** One very valuable object still goes to one person.
- **No money, and no sharing of a single thing.** Where payments or taking turns are possible, better solutions may exist.
- **Efficiency is not promised.** Another division might be better for all three.
- **Speed.** Whether an exact division can always be found in polynomial time is open.
- **One case between the theorems.** If exactly one person other than the chosen one is inconsistent, the paper has neither a proof nor a counterexample.

## Relationship to earlier work

**EFX for three people.** That three people with additive values can all be EFX is the theorem of Chaudhury, Garg and Mehlhorn. An envy-free person is in particular EFX, so Theorem 1 contains that result, and the envy-free person is what is added. Berger, Cohen, Feldman and Fiat covered nice cancelable valuations. Akrami and co-authors found a much simpler proof with weaker assumptions, and Alkassar, Ashuri, Fouz and Mehlhorn weakened them again.

**The nearest statements.** Hosseini, Khurana, Pathak and Vaish prove that one person can choose first and be envy-free, a second be EFX, and the third receive their maximin share, which is what they could secure by cutting and choosing last. Theorem 1 has EFX for the third as well. Babaioff and Frosh construct divisions among three people with point values in which a chooser takes a top bundle and one other person is EFX, while the third has the maximin share and an “epistemic” form of EFX. Bu, Li, Liu, Song and Tao ask that chosen people envy none of the others, with a weaker guarantee, EF1, for everybody.

**What the proof takes from others.** The set-up follows “Proof One” of Alkassar, Ashuri, Fouz and Mehlhorn: a most valuable feasible bundle, a minimal infeasible subset, and a balanced cut. The starting partition and the cutting tools go back to Plaut and Roughgarden. The earlier argument does not finish here, because its last claim lets one person hold either of two acceptable bundles, and an envy-free person must hold the better one.

**How far the search went.** We found no earlier statement of the main theorem in the literature and public repositories searched up to 31 December 2026. One record of 27 December 2026 remains unread: its files are restricted, and its title, “Complete EFX allocations with one free agent, and for four agents and 11 goods”, could describe a related result. Section 7 of the paper gives the credit in detail, and `search-record.md` in the package lists the queries.

**Related releases.** The example with eight chores comes from [Nine chores for three agents](https://evidencepress.org/releases/efx-nine-chores/) ([10.5281/zenodo.23234193](https://doi.org/10.5281/zenodo.23234193)), which also holds the computer search for up to seven chores. [Pairwise maximin share allocations for three agents exist up to eight goods](https://evidencepress.org/releases/pmms-three-agents-eight-goods/) ([10.5281/zenodo.23284137](https://doi.org/10.5281/zenodo.23284137)) treats a different guarantee for three people.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| People dividing an estate, a household or shared equipment | A division with printed reasons, and one person who envies nobody | The three must agree on points and report them honestly |
| Mediators and organisers | One person can be given freedom from envy at no cost to the EFX guarantee of the others | A full order of precedence cannot be promised |
| Researchers in fair division | A stronger form of the three-person theorem, with examples that mark where it stops | Four people with one envy-free are open |
| Users of proof assistants | A complete Lean proof of an existence theorem of this kind | The method and its bound are outside Lean |

## Why the problem matters

Many divisions have no referee and no cash: heirs with a house full of objects, housemates, departments that share equipment. Complete freedom from envy is often impossible, as with the single bicycle. A useful guarantee has to say how much envy remains, and whose.

The theorem lets an organiser promise one named person complete freedom from envy. That could honour a prior claim. It could also settle a dispute about who comes first, since any of the three can be the one, and lots can be drawn. The person drawn envies nobody, and all three have the EFX guarantee whichever way the lot falls.

Three cautions follow from the examples. An organiser should not promise a full order of precedence with EFX. With six or more things, the piles should not be fixed before the chosen person’s wishes are known. And the promise should not be carried over to chores.

## How to inspect or reproduce the recorded checks

Download `favourite-share-for-one-fair-shares-for-two.zip` from the Zenodo record ([10.5281/zenodo.25838677](https://doi.org/10.5281/zenodo.25838677)) or from the GitHub release. Python 3.10 or later is enough for the first two steps, on macOS or Linux.

**Divide your own things.** Unpack the archive and run `share.py` with three lists of points, one list per person, with the things in the same order in each. The third person is the one who will envy nobody.

```sh
unzip -q favourite-share-for-one-fair-shares-for-two.zip -d fair-shares
cd fair-shares
python3 share.py 15,20,10,40,5,10  5,40,20,10,15,10  5,30,5,40,5,15 \
    --goods "bookcase,sofa,record player,bicycle,coffee maker,rug" --names Ash,Blake,Casey
```

The program prints the three shares and the comparisons that show the promise is kept. The numbers above are those of the example.

**Rerun the checks.**

```sh
./verify.sh
```

This takes about 20 seconds and ends with `QUICK CHECKS PASSED`. It goes through every division in every printed example, tests the method on random and difficult cases, and runs four false claims that must be caught.

**Rerun the Lean proofs as well.**

```sh
./verify.sh full
```

This needs the Lean version manager `elan` and downloads the compiled Mathlib library on its first run. With the download it took under seven minutes on an Apple M2 computer and under three minutes on the Linux machine of the automatic check. It also confirms that only the three standard axioms of Lean are used, gives Lean two false statements that it must reject, and ends with `FULL CHECKS PASSED`.

The automatic check on GitHub runs both modes on Linux.

## The most valuable next projects

- Decide whether four people with point values can be promised one envy-free share and three EFX shares.
- Find a polynomial-time method for an exact division, or show that none is to be expected.
- Settle the case in which exactly one person other than the chosen one is inconsistent.
- Decide whether seven is the smallest number of things at which two inconsistent people defeat the promise.
- Bring the method and its bound on the number of rounds into Lean.

## What is in the evidence package

- `paper/`: the 17-page paper with its source and bibliography.
- `share.py`: the method, usable on its own.
- `checks/`: the Python checks, the printed examples and stored difficult cases.
- `lean/`: the formal proofs, with the pinned versions of Lean and Mathlib.
- `output/`: recorded output of both modes.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `CLAIMS.json`, `ASSURANCE.md`: each claim with its evidence, what is not claimed, and the review record.
- `AI_INDEX.md`: a guide for automated readers.
