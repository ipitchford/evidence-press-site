In the 1940s Albert Einstein and Kurt Gödel were [daily walking partners](https://plato.stanford.edu/entries/goedel/) in Princeton. One had shown that space and time bend. The other had shown that any trustworthy set of rules that a machine could follow, if it is rich enough for arithmetic, leaves some truths unproved. In 1949, the year Einstein turned seventy, Gödel published an awkward sort of present: [a universe that obeys Einstein's equations](https://doi.org/10.1103/RevModPhys.21.447) and contains paths leading back into their own past.

The two friends' subjects met far less often than they did. Relativity asks what the world will do. Logic asks what can be found out by following rules. In the last days of 2026 they ran straight into each other.

On 31 December OpenAI released a proof that Einstein's equations, with no matter present at all, allow collapses in which prediction breaks down in plain view. To hold such a collapse together, the proof builds a computer out of gravitational waves. Two days later we published [a follow-up](https://evidencepress.org/releases/undecidable-light-ray-threshold/). It shows that there are simple questions about light rays in empty, curved space that the equations always settle and no computer program can always answer.

This is the story of how the two subjects got there, what each result says, and what it does not say.

## Two promises of certainty

In November 1915 Einstein presented his equations of gravity in Berlin. That same month the mathematician David Hilbert, in Göttingen, was [working on the same problem](https://doi.org/10.1126/science.278.5341.1270). The equations seemed to carry an old promise: describe the world completely at one moment, and the laws give you the rest. It took decades to make that precise. In 1952 [Yvonne Choquet-Bruhat](https://doi.org/10.1007/BF02392131) proved that suitable starting data do produce a solution. In 1969 she and [Robert Geroch](https://doi.org/10.1007/BF01645389) proved that the data fix one largest spacetime, which contains every other spacetime they determine.

Hilbert wanted a promise of the same kind for mathematics: rules that would leave no question open. In a textbook of 1928 he and Wilhelm Ackermann also asked for a procedure that would decide whether any given statement of basic logic is valid.

Both hopes failed. In September 1930 Gödel [announced](https://plato.stanford.edu/entries/hilbert-program/) that formal rules strong enough for arithmetic, if they are consistent, miss some true statements. In 1936 Alonzo Church and [Alan Turing](https://doi.org/10.1112/plms/s2-42.1.230), working separately, showed that the procedure for logic cannot exist. Turing did it by describing an imaginary machine that could carry out any step-by-step procedure. What later writers drew from his work is the halting problem: no program can tell, for every program, whether it will eventually stop.

Together these give two ideas that are easy to confuse.

- A question is **determined** if only one answer is possible.
- A family of questions is **computable** if one procedure finds the right answer to every one of them.

Whether a given program stops is determined. It stops or it doesn't. Yet no single procedure finds the right answer in every case. Everything below turns on that gap, because the same gap has now been found inside Einstein's equations.

![Two strands run down the page from 1915 to 2027, one for gravity and one for logic. They touch in 1949, 1981, 1986, 1992, 2015 and 2021, and join at the end of 2026.](/assets/articles/einstein-halting-timeline.svg "A century in two strands. Teal is gravity, amber is logic, and pink marks the places where physics and logic meet. Rows are in order of date and are not spaced to scale.")

## The cosmic censor

Relativity soon had trouble with its own promise. In 1939 [Oppenheimer and Snyder](https://doi.org/10.1103/PhysRev.56.455) followed an idealised star as it collapsed and cut itself off from the rest of the universe. In 1965 [Roger Penrose](https://doi.org/10.1103/PhysRevLett.14.57) showed that the trouble was not a quirk of perfect symmetry. Under broad conditions, once gravity is strong enough to trap light, some light ray must come to an abrupt end. Such a breakdown is called a singularity.

In 1969 [Penrose suggested](https://doi.org/10.1023/A:1016578408204) that nature hides the damage. His idea, now called cosmic censorship, comes in two forms:

- **The weak form:** in a typical collapse, no singularity can be seen from far away. A black hole hides it.
- **The strong form:** for typical starting data, the spacetime they determine is the whole story. It can't be continued smoothly past its edge.

The names mislead slightly, since neither form implies the other.

Stephen Hawking bet on the censor in 1991, against John Preskill and Kip Thorne, and lost, because finely balanced examples counted. In 1997 they signed [a new version](https://www.preskill.caltech.edu/new_naked_bet.html). This time the bad behaviour had to come from generic conditions, which the text explains as an open set of starting data. The loser pays in clothing.

Mathematicians had already found cracks. Demetrios Christodoulou [built visible singularities](https://doi.org/10.2307/2118619) in a simplified model with a matter field, then [proved that they were unstable](https://doi.org/10.2307/121023): small disturbances could destroy them. In 2017 [Mihalis Dafermos and Jonathan Luk](https://arxiv.org/abs/1710.01722) showed that, inside black holes that settle down to a steady spin, spacetime can be continued past the edge of prediction, at least in a rough, merely continuous way. That undercuts the strictest version of the strong form. In 2019 [Igor Rodnianski and Yakov Shlapentokh-Rothman](https://arxiv.org/abs/1912.08478) built the outside of a visible singularity from gravity alone, and in 2022 Shlapentokh-Rothman [supplied the inside](https://arxiv.org/abs/2204.09891). The starting data had limited smoothness.

That left the hard case: gravity alone, perfectly smooth starting data, and no fine balance.

## What OpenAI released

OpenAI's [collection](https://github.com/openai/math) holds hundreds of mathematical manuscripts written by an unnamed internal model. The company calls them "raw research data, rather than polished academic papers". Six concern gravitational collapse in a vacuum, and the first goes for the hard case.

[That paper](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-I-Failure-of-weak-and-strong-cosmic-censorship-in-vacuum-December-30-2026/paper.pdf) claims an open set of smooth starting data for which both forms of censorship fail. "Open set" means that every sufficiently small change to the data leads to the same behaviour, so nothing is balanced on a knife edge. (A small change here must also be gentle, without rapid wiggles.) It does not mean that most collapses behave this way. The paper makes no prediction about the black holes astronomers see.

![Spacetime diagram with time running upwards. Gravitational waves come in from both sides and meet at the centre line, which ends at a singular point. Light from the centre escapes to the far distance, and also reaches a falling observer, in signals that crowd together. The observer crosses the edge of the determined region smoothly. Three possible continuations are drawn beyond it.](/assets/articles/einstein-halting-spacetime.svg "The collapse in OpenAI's first paper, drawn schematically with time running upwards and light at 45 degrees. The shaded region is everything the starting data determine.")

The diagram shows the plot. Gravitational waves come in and focus. Curvature grows without limit, but no black hole forms to hide it, and light from ever more violent regions escapes in every direction. All of it reaches the far distance before a finite last moment, and the starting data determine nothing of the distant view after that. That is the failure of the weak form.

Almost every freely falling observer, meanwhile, crosses the edge of the determined region at a place where spacetime is perfectly smooth. No jolt marks the spot. Beyond the edge the equations allow a whole continuum of different futures. At the crossing itself they agree on the tidal forces and on every rate of change of those forces, yet they can differ immediately afterwards. That is the failure of the strong form. The past is the same, the law is the same, and nothing in either picks the future.

## Waves that compute

How can such a collapse be kept on course? The pattern has to be corrected at every smaller scale. If the whole endless series were arranged in advance and sent in from outside, it would be hard to keep the starting data smooth. So the proof makes the waves work out their own corrections.

Some waves sense the error. Others meet four at a time, and the meeting produces the new wave that is needed. The strengths of certain waves stand for the binary digits 0 and 1, and each round nudges a slightly wrong digit back to its proper value, as the electronics in a phone do. From these parts the paper assembles a universal Turing machine: the device Turing imagined in 1936, made of ripples in empty space. It measures, calculates, builds the next correction, and then hands its program to another bank of waves that runs at a shorter wavelength.

It follows that the collapse can be programmed. Choose a sequence of fractions, within a certain range, that settles down to a final value. Each must be calculated in the time the machine has, but you may repeat terms to give it longer. The theorem says that there are starting data whose collapse follows your sequence to that final value, and that all sufficiently close data do the same.

Physicists had wondered for decades whether nature's equations can compute. [Cristopher Moore](https://doi.org/10.1103/PhysRevLett.64.2354) showed in 1990 that the motion of a single particle can encode a Turing machine. In 2021 Robert Cardona, Eva Miranda, Daniel Peralta-Salas and Francisco Presas [did it with a steady flow of an ideal fluid](https://doi.org/10.1073/pnas.2026818118). Now it has been done with gravity and nothing else.

## Is it a Zeno machine?

In 1927 Hermann Weyl raised a strange possibility. Suppose a machine takes half a minute over its first step, a quarter over the second, an eighth over the third, and so on. After one minute it has taken infinitely many steps. Such devices are now called [Zeno machines](https://doi.org/10.1016/j.tcs.2005.11.040), after the Greek philosopher of endless halving. One of them could settle the halting problem for ordinary programs: run the program, light a lamp if it ever stops, and look at the lamp when the minute is up.

OpenAI's collapse keeps a Zeno timetable. Each round of computation, which the paper calls a "year", runs at a shorter wavelength than the one before, and endlessly many years fit in before a finite deadline. In the idealised geometry a falling observer even receives signals from endlessly many of them and lives on past the deadline.

![Two bars that both end at a deadline. The upper bar is cut into steps of a half, a quarter, an eighth and so on. The lower bar holds wave trains that become shorter and faster towards the same deadline. A marker before the deadline notes that only finitely many steps have happened by then.](/assets/articles/einstein-halting-zeno.svg "Endless work in a finite time. Above, a Zeno machine. Below, the collapse, drawn with the same spacing for clarity; the true years shrink enormously faster than this.")

So why is this not a magic computer? The catch is reading the lamp.

- **Before the deadline,** only finitely many years have passed. Given long enough, an ordinary computer could repeat the same calculation.
- **At the deadline,** the signals have crowded together. An instrument with any fixed resolution can tell only finitely many of them apart.
- **A slow needle doesn't help.** Suppose a computer could calculate the needle's earlier positions, and the needle moves no faster than some known rate. Then its position just before the end already gives its final position, to within a known error, and the computer could have worked that out too.

The philosopher James Thomson found [a deeper snag](https://doi.org/10.1093/analys/15.1.1) in 1954. Switch a lamp on and off at every step. Is it on or off when the minute is up? The rules for the steps don't say. If the final reading is meant to be the limit of the earlier ones, the machine has to settle down, and this one never does.

There is a related idea in relativity itself. In certain spacetimes, studied by [Mark Hogarth](https://doi.org/10.1007/BF00682813) and later by [Gábor Etesi and István Németi](https://arxiv.org/abs/gr-qc/0104023), a computer could run for ever by its own clock while an observer waits only a finite time for its result. In OpenAI's collapse it is the calculation itself that speeds up. A falling observer can outlive the deadline, but nobody has shown how to hand that observer a reliable answer to the halting problem.

Our result doesn't try to. It asks no one to read the last page of the endless computation. It asks what is written there, and shows that Einstein's equations can make that a fact about the shape of space.

## One number on one light ray

Picture a narrow bundle of light rays whose journey is cut short because spacetime itself gives out. Nudge one ray slightly at the start. How large can the effect be when only a length *s* of the journey remains, counting both the sideways shift so far and the sideways drift still to come? (Light carries no clock, so *s* is measured along a standard scale, called an affine parameter.) For the rays that matter here the answer shrinks roughly like a power of *s*, written *s*<sup>*e*</sup>. The exponent *e* is a single number attached to the ray. It describes how gravity squeezes light in the last moments.

In OpenAI's programmable collapse, one special ray has an exponent fixed by the number that the programmed sequence settles down to. A larger final number gives a larger exponent. The ray carries the answer on Zeno's last page.

Now ask an innocent question. Choose a fraction *c* from a certain range, to serve as a threshold. **Does this spacetime contain a light ray whose exponent is above *c*?**

[We proved](https://doi.org/10.5281/zenodo.25890699) that there is a list of starting data with these properties:

- A computer can generate the list, entry by entry. Every entry describes a smooth, isolated gravitational system with positive mass and no matter.
- For every entry the question has a definite answer, settled by Einstein's equations. It concerns only the region that the starting data determine.
- No algorithm gives the right answer for every entry.

It is worse than that. Suppose you had an oracle, a box that tells you infallibly whether any program stops. You still could not answer every case. To get a feeling for why, compare two questions. "Will this program stop?" can at least be confirmed by waiting, if the answer is yes. "Does this sequence settle down to a value above *c*?" cannot be confirmed by waiting at all. However long it has stayed above, it may sink later. You would need to know that *there is* a moment after which it stays clear of *c* *for ever*. Logicians measure difficulty by counting such alternations of "there is" and "for all".

![Four steps rising from bottom to top. Step 0: is this whole number prime, which a program always answers. Step 1: will this program ever stop, which no program always answers. Step 2: does some light ray have an exponent above c, where the halting oracle is not enough. Step 3: is some exponent above j a fraction, where a second oracle is not enough. An arrow continues upwards.](/assets/articles/einstein-halting-ladder.svg "A staircase of difficulty. The filled squares count the oracles that are proved not to be enough. Zeno machines face a staircase too: they can settle the halting problem for ordinary programs, but not for Zeno machines.")

For a second question we can prove more. Is some exponent above another threshold *j* an exact fraction? Even the next oracle, which settles the halting problem for programs that consult the first, is not enough to answer every case. And there is no top step. However many oracles of this kind you stack up, some question about these exponents lies beyond them.

Nor is this a knife-edge effect. The difficulty remains if we keep only the entries whose answer survives every sufficiently small change to the starting data. In some of these stable examples the exponent holds the halting problem in its digits. Anyone who could work it out to any precision they liked could decide which programs stop.

Gödel returns here too. Take any sound system of mathematical rules whose theorems a computer can list, and in which our question can be written down for each entry. Somewhere in our list is a spacetime for which it is true that no exponent above *j* is a fraction, and your rules cannot prove it.

## Refute, don't construct

There was an obstacle. OpenAI's theorem says that suitable starting data *exist* for each program. It does not say how to calculate them. The natural plan, turning a program into a spacetime and asking about its light rays, is blocked at the first step. Whether that step can ever be done by a computer is still open.

The way round is to stop trying to build the right spacetime and get very good at throwing out wrong ones.

![Three panels. List: a row of candidate spacetimes. Test: each candidate claims to follow the program, and most claims are crossed out as refuted while two survive. Count: an algorithm for light rays would turn the survivors into an impossibly simple description of certain programs.](/assets/articles/einstein-halting-refute.svg "The argument in three moves. The pattern of crosses is an illustration.")

1. **List.** A computer can list every candidate solution that a certain scheme produces, good and bad together.
2. **Test.** Each candidate claims, "I follow program *p*." The test is designed so that a false claim is always exposed by some finite calculation. A true claim need never be confirmed. It simply survives.
3. **Count.** Take a program *p* and ask whether it stops on every input. Set up its sequence to settle exactly at the value for *c* if it does, and higher if it doesn't. Now suppose an algorithm could answer our question about light rays. Then "*p* stops on every input" would mean the same as "some entry survives every test and has no ray above *c*". That is one "there is" followed by one "for all", and logicians proved long ago that no description of that shape picks out those programs. So there is no such algorithm, even with the oracle's help.

The same idea may well work elsewhere. If a theorem promises that something exists without producing it, a test that can only refute may be all you need.

## Three ways to lose the future

Laplace imagined [an intellect](https://plato.stanford.edu/entries/determinism-causal/) that knew the present exactly and could therefore read off the future. That picture quietly joins several promises. The new results pull them apart.

![Three panels. In the first, one line splits into several futures: the data run out. In the second, one line leads to a closed box: the data decide but no method finds the answer. In the third, scattered dots stand for chances: even the odds cannot be computed.](/assets/articles/einstein-halting-three-ways.svg "Three different failures of prediction. Only the first is a failure of determinism.")

**The data run out.** In OpenAI's first paper, the starting data stop deciding what happens next. Determinism itself fails at the edge.

**The data decide, and no method finds the answer.** In ours, every fact in question is settled by the starting data. What fails is the hope of a general method for finding it.

**Even the odds cannot be computed.** A companion set of OpenAI papers deals with Newton's gravity. Start six equal masses at random, with their positions and velocities drawn from a standard bell curve. The chance that they get through one unit of time without breaking down is a perfectly definite number. According to the paper it is a [halting probability](https://github.com/openai/math/blob/main/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/paper.pdf), the kind of number whose digits no program can produce. Here statistics, the usual refuge from chaos, gives out as well.

Chaos, the familiar limit on prediction, is different again. In a chaotic system small errors grow, and better measurements buy more time. In the second case you have the starting point exactly, and in the third you know exactly how the starting points are distributed. What you lack is a method.

## What was already known

Logic had turned up in physics well before this.

In 1981 [Marian Pour-El and Ian Richards](https://doi.org/10.1016/0001-8708%2881%2990001-3) found a wave whose starting state is computable and whose later state is not. In 1986 [Geroch and James Hartle](https://arxiv.org/abs/1806.09237) warned that one approach to quantum gravity asks for a sum over all four-dimensional spaces, each counted once, and that no algorithm can tell in general whether two such spaces are the same. In 2009 [F. A. and M. Doria](https://doi.org/10.3196/003180209791291927) gave undecidable statements in general relativity, about whether a spacetime has a global time. In 2015 [Toby Cubitt, David Pérez-García and Michael Wolf](https://doi.org/10.1038/nature16059) proved that no algorithm decides whether a quantum material has an energy gap. Only weeks before OpenAI's release, [Seth Douglas and Nidhal Mghirbi](https://doi.org/10.5281/zenodo.25143709) built models of matter whose critical exponents encode the halting problem. Theirs are stable too, and they come with a fixed gap between the two answers, which ours lack.

So an undecidable question in physics is not news, and neither is an exponent that cannot be computed. What we have not found in earlier work is this combination: Einstein's equations in empty space, smooth and isolated starting data, a question about light rays alone, answers that survive small disturbances, and a difficulty beyond the first and second halting problems.

## What it doesn't mean

**It doesn't mean that physics is unknowable.** The theorem concerns an endless list. Any single entry may yield to a clever argument, and ordinary simulations of ordinary black holes are untouched.

**It doesn't describe the sky.** These starting data were designed by a proof. Nobody suggests that nature makes them.

**We know no way to measure it.** The exponent belongs to the very last moments of a ray. In this construction what counts is the logarithm of the logarithm of the logarithm of 1/*s*, a quantity that grows almost unimaginably slowly.

![Dot chart on a logarithmic axis. The Planck time is about 10 to the minus 43 seconds. For the triple logarithm to reach 2, 3 and 4, s must be about 10 to the minus 703, 10 to the minus 229,520,860, and 10 to the minus 2.2 times 10 to the 23.](/assets/articles/einstein-halting-scale.svg "How late is late? The axis counts the powers of ten by which s falls short of one unit, read here as a second. Calculated directly from the triple logarithm.")

Light has no natural unit for *s*, but suppose we count it in seconds to get a picture. The triple logarithm reaches 2 only when about 10<sup>−703</sup> of a second remains. At the Planck time, about 10<sup>−43</sup> of a second, where physicists expect quantum gravity to take over, it is roughly 1.5. The theorems are about what the classical equations say when they are taken at their word.

## How far to trust it

We know of no one who has read these proofs from end to end. OpenAI's were written by a model. Ours was prepared with AI systems and reviewed by another one, and no human specialist has refereed it. As of 2 January 2027 we had found no published assessment of OpenAI's papers by an expert in relativity.

What stands behind them is a different kind of check. The central theorems are written in Lean, a language in which a small program verifies every logical step. On 1 January an outside user, Anthony Vargo, [re-ran the check](https://doi.org/10.5281/zenodo.25859188) of OpenAI's main censorship theorem with two independent checkers, and both accepted it. We checked our own main theorems in Lean too, along with the OpenAI theorem they rest on, slightly extended to state facts already established inside its proof. We know of no outsider who has repeated our check. Several further results in our paper, including the examples at higher steps of the staircase, are proved only on paper.

A checker guarantees that the conclusion follows from the definitions. It can't tell you that the definitions mean what a physicist would want them to mean. For our two main questions the definitions sit in files of about seven thousand lines, most of them OpenAI's, and that is where an expert's eye is needed most. Vargo makes the same point about his own test.

## The next questions

The most tempting question is the plainest. Given starting data, will a black hole form? Nothing here shows that this is undecidable. It does show that the obvious reason for optimism, that the equations settle the matter, is not a reason at all.

Two gaps in our own work stand out. We can't yet turn a program into starting data by computer. And the exponents in our examples can come as close as you like to the threshold, so we don't know whether the question stays undecidable when there is a fixed margin of safety.

Gödel's universe of 1949 showed that Einstein's equations allow worlds in which time does not behave as we expect. The new results show that they allow worlds in which a plain fact is fixed from the start and lies beyond any general method of finding it. It would have made for a good walk home.
