## Summary

**The picture.** Take the rule that replaces `a` by `ab` and `b` by `a`, and apply it again and again:

`a`, `ab`, `aba`, `abaab`, `abaababa`, …

Each word begins the next, so there is an infinite limit. It looks irregular, but a circle produces it. Start at a suitable point, turn by a fixed angle again and again, and write down which of two arcs you have entered. The word is a rotation in disguise.

**The question.** A rule like this has a table of counts: how many times `a` and `b` occur in the word that replaces each letter. The table forgets the order of the letters. When do the counts alone force a hidden rotation? If one rule is repeated for ever, this is the Pisot substitution conjecture. If the rule may change at every step, it is called the S-adic version. Changing rules come up naturally, for example in continued fractions in several dimensions. With more than two letters, the circle becomes a torus, a surface like that of a ring or its analogue in higher dimension.

**The answer.**

> **Counts decide for typical sequences of rules, but not for all.** Two published general versions of the conjecture are false. A version with a stronger balance condition is proved, and so is a version for almost every sequence of count tables.

| Version | Outcome in this paper |
|---|---|
| Balance at the start only (Berthé, Steiner and Thuswaldner, Conjecture 3.5) | False |
| Exponential contraction (Arnoux and others, Conjecture 18.1) | False |
| One balance bound along infinitely many returns (Property PRICE) | Proved, any number of letters |
| Almost every sequence of tables, every order of the letters | Proved |
| Finitely many rules on two letters | Proved |
| The first two versions with finitely many rules on three or more letters | Open |

**Why order can matter.** The words `abaababa` and `aaaaabbb` contain the same letters, `a` five times and `b` three times. Read them one letter at a time and compare how often `a` has occurred so far with the number expected. In the first word the two numbers stay close. In the sorted word the count runs far ahead before it returns. If the letters are sorted at every one of a series of fast-growing rules, the count strays so widely that the rotation no longer determines the word. With the same tables and the original order, the rotation is back.

![Two staircase paths with the same end points: one for abaababa, close to a slanted dashed line, and one for aaaaabbb, which runs along the bottom and then climbs](/assets/figures/when-letter-counts-decide-the-spectrum-orders.png "Figure 1 of the paper. Each a is a step to the right and each b a step up. The table of counts records only the common end point.")

**What the examples are like.** They use two letters and infinitely many different rules. The paper gives one construction with two schedules, called plain and sheared. Both refute the first version. The sheared one also refutes the second, and it contains no identity rule (a rule that changes nothing), so it does not rely on idle steps.

**Status.** The proofs are AI-assisted and were checked internally. They have not been peer reviewed and not been formalised in a proof assistant. This matters most for the balance theorem, because it contains the classical conjecture for one repeated rule with determinant 1 or −1. The method behind that theorem comes from Liu and Liu, who treated one repeated rule in a manuscript of August 2026.

## Summary for specialists

A substitution $\sigma$ on $d \ge 2$ letters replaces each letter by a nonempty word. Its count matrix $M_\sigma$ has one column per letter, listing how often each letter occurs in the image. All substitutions here are unimodular: the determinant is $1$ or $-1$. For a sequence $\sigma_0, \sigma_1, \dots$ let $M_n$ be the matrix of $\sigma_n$ and put $P_n = M_0 M_1 \cdots M_{n-1}$. Write $\delta_2(P)$ for the second largest singular value of a matrix $P$. The shift is the system of all two-sided infinite words whose finite pieces occur in the words $\sigma_0\sigma_1\cdots\sigma_{n-1}(i)$. A "cut" is a position in the sequence of rules at which one starts afresh.

- **Counterexamples (Theorem 1).** On two letters there are two sequences that are primitive, recurrent and algebraically irreducible, with balanced language at every cut. Both satisfy the hypotheses of Conjecture 3.5 of Berthé, Steiner and Thuswaldner. The sheared sequence, continued to the past by the Fibonacci rule, also satisfies those of Conjecture 18.1 of Arnoux, Berthé, Minervino, Steiner and Thuswaldner. The predicted tilings fail. Each shift has at most $16L$ words of each length $L$, and its spectrum has a nonzero singular continuous part and no absolutely continuous part. Replacing the sorted rules by Fibonacci powers with the same matrices restores the circle rotation.
- **Balance along returns (Theorem 2).** Property PRICE implies that the Rauzy fractals tile and that the shift is measurably conjugate to a translation of the $(d-1)$-torus. For a constant sequence this is the Pisot substitution conjecture for unimodular irreducible substitutions.
- **Uniform contraction (Theorem 3).** Finitely many rules are enough if all products of some fixed length are positive and $\delta_2$ of products of length $n$ tends to zero uniformly in the starting cut. No recurrence is needed.
- **Almost every matrix sequence (Theorem 4).** Draw the matrices from an ergodic shift-invariant probability measure that is log-integrable, has one positive and otherwise negative Lyapunov exponents, and gives positive probability to some finite word with positive product. Then almost surely every choice of letter orders, made separately at every step, gives the same torus translation.
- **Two letters (Theorem 5).** Every primitive sequence over a finite set of rules gives the circle rotation by the frequency of `a`.
- **Cycle comparison (Theorem 6).** The estimate that Liu and Liu used for one repeated rule and the spectrum are independent when rules change: either can hold without the other.

**Continued fractions (Corollary 22).** Theorem 4 applies to these algorithms, with the invariant measures stated in the paper:

| Algorithm | Number of letters |
|---|---|
| Selmer (ordered, additive) | 3 and 4 |
| Brun (ordered, additive) | 3 and 4 |
| Jacobi–Perron | 3 |
| Arnoux–Rauzy | any number from 2 |

The facts about exponents and measures that this needs are cited from the literature and not proved again.

## Technical account

**Displacement.** For a position in a long word, let the displacement be the number of times `a` has occurred so far, minus the expected number. Moving one letter on changes the displacement by a fixed amount, up to a whole number. So its fractional part performs a rotation. The word is that rotation in disguise exactly when the fractional part also determines the whole-number part.

![Two panels showing how the displacement is distributed: a tall narrow block of width one for the Fibonacci order and a broad low hump for the sorted order](/assets/figures/when-letter-counts-decide-the-spectrum-density.png "Figure 2 of the paper, for small versions of the plain (left) and sheared (right) schedules. In each panel both words are built from the same matrices.")

**How the counterexamples work.** In Fibonacci order the displacement fills an interval of length 1, each value once. After sorting in the small versions shown, it spreads over a range of 17.95 (left, 317,811 letters) and 14.08 (right, 1,454,771 letters), with largest density about 0.09. Many displacements then share each fractional part. The figure illustrates the mechanism; the proof covers the full infinite construction, in which the rules grow without limit. Earlier stages are copied again and again to make the sequence recurrent.

**Why two schedules.** The second conjecture asks that single rules grow slowly compared with their position in the sequence. The plain schedule violates this. The sheared schedule adds long runs of the small rule that keeps `a` and turns `b` into `ab`. These runs stretch the time scale, so the growth condition holds.

**What the stronger condition adds.** Property PRICE asks for one bound on the straying that is valid at infinitely many cuts, at which longer and longer opening blocks of rules have just been repeated. In the counterexamples no single bound can serve all cuts. Under PRICE, earlier work shows that the fractal tiles attached to the letters cover space a fixed number of times. The proof shows that this number is one. If it were larger, two overlapping paths would produce a closed cycle that stays large under the rules, while a second argument forces such cycles to become relatively small.

**Typical sequences.** The proof of Theorem 4 finds, in the tail of a typical matrix sequence, a limit that satisfies PRICE, and carries its volume estimate back to the given sequence. The set of exceptional matrix sequences has probability zero and does not depend on how the letters are ordered. The counterexamples do not contradict this, because their matrix sequences are not typical for any source of the kind considered.

## Evidence, assurance and limitations

**Evidence.** The theorems rest on written proofs in the 32-page paper, together with cited theorems that are listed with their hypotheses. The scripts check finite cases only, in exact arithmetic: identities between paths, growth inequalities at 68 stages of each schedule, and 11,111 products of two-letter rules, among others. They illustrate the proofs. No proof depends on them, and they cannot verify a limit.

**Assurance.** All checking was internal and AI-assisted: a five-role review of an earlier draft, a line-by-line rederivation, and proof audits of the rewritten text by a second AI system. `REVIEW.md` lists the objections and what was done about each. No human referee has assessed the paper, nobody outside has reproduced it, and the proofs have not been formalised. Theorem 2 contains a well-known conjecture, so it calls for specialist checking before anyone relies on it.

**Limitations.**

- The counterexamples need infinitely many different rules. They say nothing against the first two versions for finitely many rules.
- For finitely many rules on three or more letters, the first two versions remain open.
- Only determinants 1 and −1 are treated.
- "Almost every" allows exceptions. Theorem 4 does not say whether a given single sequence is typical.
- The proofs of theorems quoted from the literature were not all rechecked.

## Relationship to earlier work

**One repeated rule.** Liu and Liu give a proof of the conjecture for all irreducible Pisot substitutions, with any determinant, in a manuscript dated 19 August 2026. The proof of Theorem 2 develops their method: count the paths over one point, build a cycle that grows slowly, and derive a contradiction from two overlapping paths. Everything taken from them is proved again in the paper. What has to change is their comparison of cycles, which can fail when the rules change.

**Changing rules.** The geometric theory is due to Berthé, Steiner and Thuswaldner (2019), who also formulated the first conjecture and Property PRICE. Steiner's habilitation thesis states the PRICE form as the S-adic Pisot conjecture. For two letters, Berthé, Minervino, Steiner and Thuswaldner (2016) proved a theorem with a balance bound along returns.

**Typical sequences.** Almost-sure results were known for particular stationary choices of rules (Berthé, Steiner and Thuswaldner 2023; Arnoux and others 2026). Theorem 4 treats all orders of the letters at once.

The paper makes no priority claim.

## Who should care, and why

- **Symbolic dynamics.** The theorems say which hypotheses give a torus translation. The proofs are unrefereed.
- **Continued fractions.** Torus translations can be coded with any order of the letters, for almost every sequence.
- **Aperiodic order.** The counterexamples have mixed spectrum and few words of each length. They need infinitely many rules.

## Why the problem matters

Rotations are among the simplest moving systems, and words are among the simplest records of motion. The Pisot conjectures ask when a word built by replacement rules is nothing more than such a record. A test that uses only counts is far easier to apply than one that looks at every order of the letters. The paper shows where such a test fails and gives conditions under which it works.

## How to inspect or reproduce the recorded checks

In the `code/` folder of the unpacked archive, with Python 3.9 or later and no further packages:

```sh
python3 -B run_all.py
```

This takes a few seconds. After installing the packages in `requirements.txt`, the data of Figure 2 can be checked as well:

```sh
python3 -B run_all.py --figures
```

Each run ends with "ALL CHECKS PASSED" only if every finite check succeeds and the results equal the recorded ones. Both were replayed from a fresh copy for this release and run on Linux in GitHub CI, where three deliberately altered copies must fail. To inspect the theorems, read the proofs: Sections 3 and 4 for the counterexamples, Section 6 for the balance theorem and Section 8 for typical sequences.

## The most valuable next projects

- Decide the first two versions for finitely many rules on three or more letters. A later release, [Two substitutions on three letters that refute two S-adic Pisot conjectures](/releases/two-substitutions-refute-s-adic-pisot-conjectures/), shows that both fail as stated with two fixed rules on three letters; the versions with uniform conditions proved here are unaffected.
- Find out for which finite sets of rules on three or more letters the comparison of cycles holds.
- Extend the balance theorem to determinants other than 1 and −1, where the torus must be replaced by a larger group.
- Find the least number of words that a counterexample can have. The upper limit of the number of words of length $L$, divided by $L$, is at least $3/2$ by a theorem of Creutz and Pavlov, and at most 16 in these examples.

## What is in the evidence package

- `manuscript.pdf` (32 pages), `manuscript.tex`, `fig-orders.pdf` and `fig-density.pdf`.
- `code/run_all.py`: the single runner, with `code/requirements.txt`.
- `code/check.py`: finite checks in exact integer and rational arithmetic.
- `code/figures.py`: draws Figures 1 and 2 and records their data.
- `code/outputs/`: the recorded outputs.
- `REVIEW.md`: the record of AI-assisted checking.
- `README.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
