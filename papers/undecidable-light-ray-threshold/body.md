## Summary

**The question.** Einstein's equations also describe empty space, where gravity acts on itself. Fix the shape of space and how it is changing at one moment, and the equations determine a spacetime. In some of these spacetimes a light ray comes to an end after a finite time. Nudge such a ray sideways. How large can the effect still be shortly before the end?

If the time $s$ remains, the largest effect can behave like a power $s^e$. The number $e$ is the **exponent** of the ray. Given the starting conditions, can a computer tell whether some light ray has an exponent above a given number?

**The answer.** In general, no. The paper constructs one computable list of starting conditions $D_0, D_1, D_2,\dots$, each smooth, each describing an isolated system of positive mass. No algorithm takes the number $n$ and decides whether the spacetime of $D_n$ has a light ray with exponent above the threshold.

**It is harder than the halting problem.** Turing showed in 1936 that no algorithm decides which programs eventually stop. Suppose an oracle answered every such question. The threshold question would still be undecidable.

**An example of the difference.** Suppose a number can be computed to any precision. Whether it is greater than 3 may be undecidable, but an oracle for halting settles it: ask whether the program that waits for the difference to show ever stops. That is not enough here. The exponent is a limit of computable numbers, and nothing in $n$ tells how fast the limit is approached.

**Small changes do not help.** The difficulty remains if only those starting conditions are admitted for which the answer is the same for all smooth vacuum starting conditions nearby.

**Whose theorem is it?** The spacetimes are OpenAI's. In December 2026 OpenAI proved, with the proof assistant Lean, that collapse in empty space can be programmed: for every sequence of numbers of a certain kind there are starting conditions with a light ray whose exponent encodes the limit of the sequence. That theorem does not say how to compute them. The new step is that one need not know.

**Status.** An unrefereed candidate, prepared with AI assistance. The main theorems are verified in Lean, including OpenAI's part. Some corollaries are proved on paper only. Not peer reviewed.

## The idea: refute, do not construct

The usual way to show that a question is undecidable is to translate programs into instances. Here that would need an algorithm from programs to starting conditions, and none is known.

The paper goes round this gap in three steps.

1. **A list.** One program lists exact solutions of the constraint equations. Nobody knows which item belongs to which program. But the list comes close to every starting condition that OpenAI's theorem can supply.
2. **A test.** Somebody claims that item $n$ behaves as program $m$ demands. If the claim is wrong, a computation finds the error. If it is right, no computation has to confirm it.
3. **A count of quantifiers.** Suppose an algorithm with the halting oracle answered the threshold question. Then "there is an item that passes the test for $m$ and has a small exponent" would be a question one level too easy for what it decides. That is a contradiction.

The second step works for all smooth starting conditions near an item at once. This gives the theorem on small changes.

## Summary for specialists

Let $d$ be smooth vacuum initial data on $\mathbb R^3$. For a future null geodesic $\gamma:[0,L)\to M$ in the maximal globally hyperbolic development, with $L<\infty$, let $\mathcal N_\gamma(s)$ be the largest value of $\sqrt{|J|^2+s^2|J'|^2}$ at parameter $L-s$ over the transverse Jacobi fields $J$, taken modulo the direction of the ray, with $|J|^2+|J'|^2\le1$ at parameter $0$. The exponent is $\lim_{s\to0}\log\mathcal N_\gamma(s)/\log s$. Let $\mathrm{Exp}(d)$ be the set of all exponents of light rays in the development.

- **Theorem 1.1.** There are a computable sequence $D_n$ of real-analytic data with a Schwarzschild end of positive rational mass, up to a Gaussian error, and rational numbers $0<j<c_1<c_2$, such that for every rational $c\in[c_1,c_2)$ the set $\{n:\mathrm{Exp}(D_n)\cap(c,\infty)\neq\emptyset\}$ is not $\Pi^0_2$.
- **Theorem 1.2.** For the same list, the set of all $n$ for which $\mathrm{Exp}(D_n)$ contains a rational number greater than $j$ is not $\Pi^0_3$.
- **Theorem 1.4.** For light rays with a certificate the two questions are exactly at the levels $\Sigma^0_2$ and $\Sigma^0_3$. For the second, the certificate comes with a computable rate of convergence.
- **Theorem 1.6.** Call a case stable if the deciding exponent is the same for all smooth vacuum data in a neighbourhood. No $\Pi^0_2$ set contains all stable positive and no stable negative cases of the threshold question. No $\Sigma^0_3$ set contains all stable negative and no stable positive cases of the rationality question.
- **Theorem 1.9, Corollary 1.10.** Lower bounds at every level $i\ge2$ for questions about limits of computable sequences of rational numbers carry over to questions about exponents.
- **Corollary 1.11.** Whether some exponent above $j$ fails to be normal to a given base is not $\Pi^0_4$. Whether some such exponent is normal to at least one base is not $\Pi^0_5$. For every $i$ there is a question that is not $\Pi^0_{i+4}$.

## Technical account

OpenAI's theorem gives, for each slow convergent sequence in a rational interval, an open set of data in which one ray has the exponent $J(\alpha)$, where $J$ is an increasing rational affine function and $\alpha$ the limit. All other rays have exponents at most $J(0)$. The paper extracts the uniform estimates behind this statement.

A certificate describes a piece of the development and a ray in it, up to the end, with bounds given by two natural numbers. The certificates with given bounds form an effectively compact space. So the absence of a certificate that follows a prescribed sequence can be confirmed by a finite cover, and "passes the test" is a $\Pi^0_1$ condition. For the stable version, approximate solutions are tested with a tolerance proportional to their error. A Baire argument shows that the test succeeds on a suitable listed datum.

The list consists of fixed points of a contraction with a Gaussian kernel, started from explicit trial fields with rational parameters. Whether a parameter is good can be confirmed by a computation.

## Evidence, assurance and limitations

**What is checked by machine**

- Theorems 1.1 to 1.4, 1.6, 1.9 and Corollary 1.10, in Lean, with no hypotheses and only the standard axioms. OpenAI's proof is part of this and was rebuilt from source, with seven changed files.
- The computable list (Theorem 8.1), also in Lean.
- The decoding of digits, the plane wave example and the constants, by a small program.

**What is not**

- Corollaries 1.5, 1.11 and 1.12 and the propositions of Section 10 rest on written proofs. Corollaries 1.11 and 1.12 also use published theorems on index sets and on normal numbers.
- Lean checks proofs. Whether the definitions say what the paper says in words has to be judged by a reader. The statement of the main theorem rests on definitions in 39 files, and 33 of them are OpenAI's.

**Review.** The paper was prepared with AI assistance. A second AI system examined the statements and proofs, and its corrections were made. No review by a human specialist is recorded, and the paper has not been peer reviewed.

**What the theorems leave out**

- **No compiler.** There is no algorithm here that turns a program into starting conditions. Whether one exists is open.
- **Only lower bounds for the full question.** The paper shows that the question about all light rays is at least so hard. The best upper bound lies far above.
- **No fixed gap.** In a positive case the exponent can be as close to the threshold as one likes.
- **Neighbourhoods depend on the example**, and so does the number of derivatives they control.
- **Nothing to measure.** The exponent is a limit at extremely small scales. The theorem is about what the equations determine.

## Relationship to earlier work

**Programmable collapse.** The spacetimes, the separation of the special ray from all others and the analytic machinery come from OpenAI's [release](https://github.com/openai/math). This is the deep part.

**Undecidable thresholds.** The closest earlier result is by Douglas and Mghirbi (2026), for lattice models. They have an undecidable threshold for an exponent that is stable on a ball and has a fixed gap. There the model is computed from the program. Blondel and Tsitsiklis proved in 2000 that the boundedness of all products of two matrices is undecidable.

**Undecidability in physics.** Cubitt, Pérez-García and Wolf proved that the spectral gap is undecidable. F. A. Doria and M. Doria derived undecidable statements in general relativity by writing arithmetic into elementary functions.

**What is elementary.** Some exact gravitational waves have a noncomputable exponent, because the strength of the wave can be any number. They are not isolated systems, and the example is not a computable list.

**What seems to be new** is the combination: the instances are computable starting conditions for the vacuum equations on all of space, the question concerns the whole spacetime, and the halting problem does not suffice. The searches were made on 1 and 2 January 2027 and had a limited scope.

## Who should care, and why

| Audience | Potential use | Caution |
|---|---|---|
| Relativists | A limit on what can be read off from initial data, and a test for light rays that applies to all smooth vacuum data | The data are special; nothing is said about typical data |
| Logicians | A way to lower bounds that needs no reduction to instances, only a list and a test that can be refuted | For the full question the exact level is open |
| People who formalise mathematics | A use of a large Lean release as a basis for further theorems | The full build takes hours |

## Why the problem matters

Einstein's equations are deterministic: the starting conditions fix the spacetime. That does not make its features computable. This result separates the two notions sharply, for a geometric question about the whole spacetime, with exact solutions that describe isolated systems.

The method may be useful elsewhere. Existence theorems often supply objects without saying how to compute them. If the objects can be listed and wrong claims about them refuted, this can be enough.

## How to inspect or reproduce the recorded checks

Download `undecidable-light-ray-threshold.zip` from the Zenodo record ([10.5281/zenodo.25890699](https://doi.org/10.5281/zenodo.25890699)) or from the GitHub release. The quick checks need Python 3.10 or later and nothing else.

```sh
unzip -q undecidable-light-ray-threshold.zip -d light-rays
cd light-rays
./verify.sh
```

This takes seconds and ends with `ALL CHECKS PASSED (quick)`. There are two more modes.

- `./verify.sh patch` downloads OpenAI's release at the exact commit, applies our changes and compares every changed file.
- `./verify.sh lean` builds all proofs, OpenAI's included. Allow several hours and read `lean/README.md` first.

## The most valuable next projects

- Find an algorithm that turns a program into starting conditions, or show that there is none of a certain kind.
- Bring the upper bound for the full threshold question down into the arithmetical hierarchy.
- Find a list with a fixed gap between the positive and the negative cases.
- Have specialists in relativity compare the Lean definitions with the usual ones.

## What is in the evidence package

- `paper/`: the 26-page paper with its LaTeX source.
- `lean/`: our Lean files, the changes to seven of OpenAI's files, the final theorems and the logs.
- `checks/`, `verify.sh`: the small program and the entry point.
- `CLAIMS.json`, `ASSURANCE.md`: each claim with its evidence, and what is not claimed.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `AI_INDEX.md`: a guide for automated readers.
