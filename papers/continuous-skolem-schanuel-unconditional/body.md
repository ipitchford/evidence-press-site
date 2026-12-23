## Summary

**Conditional on an unrefereed claimed proof.** Every result on this page has the form "if the December 2026 claimed proof of Schanuel's conjecture is correct, then ...". That proof, in the OpenAI mathematics release, has not been refereed, and it was not checked for this release. The Lean file consulted for its statement ends in `sorry`: it states the theorem and is not a proof artefact.

**The question.** A linear differential equation such as $f''+a_1f'+a_0f=0$, with fixed starting values, has exactly one solution $f(t)$. The *continuous Skolem problem* asks whether an algorithm can always decide if that solution ever equals zero, given equations whose coefficients and starting values are real algebraic numbers. The same question asks when a linear dynamical system $x'=Ax$ first meets a hyperplane. It is open in general. The *bounded* version asks only about a finite time window $[a,b]$ with rational endpoints.

**The classical answer, under a hypothesis.** In 2016 [Chonev, Ouaknine and Worrell](https://doi.org/10.4230/LIPIcs.ICALP.2016.100) (COW) gave an algorithm for the bounded version, proved correct if Schanuel's conjecture holds. Schanuel's conjecture is a central open statement in transcendental number theory about how many algebraically independent numbers one can find among $z_1,\dots,z_m$ and $e^{z_1},\dots,e^{z_m}$. Several later decision procedures in probabilistic and quantitative verification were proved correct on the same condition.

**What this note does.** On 11 December 2026 the OpenAI mathematics release posted a claimed proof of Schanuel's conjecture over the complex numbers. The note checks, hypothesis by hypothesis, that the claimed theorem supplies exactly the instance COW's algorithm uses, repairs two small steps of COW's proof, and records the consequences: the bounded problem becomes decidable, two unbounded cases follow, and a theorem-by-theorem table sorts sixteen published Schanuel-conditional decision results, mostly from verification, by how much they still need.

**What is not claimed.** Nothing here is new mathematics beyond the bookkeeping and the two repairs, and no priority is claimed: COW anticipated the bounded result, and an unrefereed claim by [Goel](https://doi.org/10.5281/zenodo.25450865) contains it implicitly. The note is AI-assisted, internally checked, not peer reviewed and not formalised.

## Summary for specialists

Write OAI-S for Theorem 1.1 of the OpenAI release: for every $m$ and every $z\in\mathbb C^m$,
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q(z_1,\dots,z_m,e^{z_1},\dots,e^{z_m})\ \ge\ \operatorname{rk}_{\mathbb Q}z.$$

- **Theorem 2.** If OAI-S holds, the Bounded Continuous Skolem Problem is decidable: given a bounded interval $I\subseteq\mathbb R_{\ge0}$ with rational endpoints and a linear ODE with real algebraic coefficients and initial values (equivalently, a real exponential polynomial $\sum_jP_j(t)e^{\lambda_jt}$ with algebraic data), decide whether the solution has a zero in $I$.
- **Theorem 5.** If OAI-S holds, the problem on $[c,\infty)$, $c\in\mathbb Q_{\ge0}$, is decidable when the frequencies $\omega_j$ span a $\mathbb Q$-vector space of dimension at most one, or of dimension two with all characteristic roots simple.
- **Theorem 6.** If OAI-S holds, the Tier I and Tier R problems of Table 1 are decidable. The Tier T problems are decidable provided that $\mathrm{Th}(\mathbb R,<,+,\cdot,\exp,\sin{\restriction_{[0,M]}},\cos{\restriction_{[0,M]}})$ is decidable under complex Schanuel for every rational $M$, an unpublished Macintyre–Wilkie result.

## Technical account

**Where Schanuel's conjecture enters.** COW use the conjecture only in their Proposition 5, which needs, for $\mathbb Q$-linearly independent real algebraic $a_1,\dots,a_r$ and $b_1,\dots,b_s$ and real $t\ne0$,
$$\operatorname{trdeg}_{\mathbb Q}\mathbb Q\bigl(a_jt,\ ib_kt,\ e^{a_jt},\ e^{ib_kt}\bigr)\ \ge\ r+s.$$
Put $z=(a_1t,\dots,a_rt,ib_1t,\dots,ib_st)$. A rational relation among the entries splits into real and imaginary parts, and since $t\ne0$ and each family is independent, every coefficient vanishes. So $\operatorname{rk}_{\mathbb Q}z=r+s$ and OAI-S gives exactly the inequality needed. No algebraicity of $t$ is used. Every other ingredient of COW's Theorem 7 is unconditional: the Lindemann–Weierstrass theorem, [factorisation over number fields](https://doi.org/10.1137/0216040) and a Lipschitz sampling procedure.

**Two repairs (Remark 3).** First, the note writes out the dimension argument of Proposition 5: after COW's reduction to coprime polynomials $P,Q$ with a common zero $S=(t,e^{a_1t},\dots,e^{ib_st})$, the variety $V(P,Q)$ has dimension at most $r+s-1$, and the compositum of $\mathbb Q(S)$ with the field above is algebraic over both, which contradicts the inequality; the case $r=s=0$ is treated separately. Second, COW's proof states that every zero of $f$ is transcendental, which is false as stated: $f(t)=t-c$ has the algebraic zero $c$. [Bell, Delvenne, Jungers and Blondel](https://doi.org/10.1016/j.tcs.2010.06.005) state the exception (the polynomial prefactors sharing a positive real root). The algorithm survives with an identically-zero test, exact evaluation at rational endpoints, and exact removal of algebraic common zeros of the prefactors before Proposition 5 is applied.

**Unbounded cases.** For frequency span of dimension at most one (COW Theorem 17) or two with simple roots (COW Theorem 10), COW decide unconditionally whether the zero set is bounded and, if so, compute $T$ with all zeros in $[0,T]$; Theorem 2 then decides $[c,\max(c,T)]$. The general unbounded problem stays open: deciding it with two independent frequencies would compute the Diophantine-approximation type of every real algebraic number (COW Theorem 14), which Schanuel's conjecture does not address.

**Three tiers.** Table 1 of the note lists, theorem by theorem, the form of the conjecture each paper states and the route it declares:

| Tier | Route declared | Results in Table 1 | Status if OAI-S holds |
|---|---|---|---|
| I (direct) | Schanuel itself, usually via COW Proposition 5 or root isolation of exponential polynomials | COW Thm. 7; [Majumdar–Salamati–Soudjani](https://doi.org/10.4230/LIPIcs.ICALP.2020.133) Thm. 1(2); [Xu–Mei–Guan–Yu](https://doi.org/10.4230/LIPIcs.CONCUR.2021.13) Thm. 19; [Guan–Yu](https://doi.org/10.1007/978-3-030-99527-0_1) Thm. 2; [Jiang et al.](https://doi.org/10.1145/3641513.3650126) Thm. 1 (finite horizon) | decidable |
| R (real exponential field) | the Macintyre–Wilkie theorem: real Schanuel implies $\mathrm{Th}(\mathbb R_{\exp})$ is decidable | [Daviaud et al.](https://doi.org/10.1016/j.jcss.2021.01.006) Thm. 17; [Barthe et al.](https://doi.org/10.1145/3434289) Thm. 12 and Cor. 13; [Chistikov et al.](https://doi.org/10.46298/lmcs-18(1:40)2022) Thms. 8.1 and 9.2; [Czerwiński et al.](https://doi.org/10.1145/3531130.3533336) Thm. 3.4; [Dantam–Pouly](https://doi.org/10.1145/3447928.3456705) Prop. 5.4 | decidable |
| T (restricted trigonometry) | $\mathbb R_{\exp}$ with sine and cosine restricted to a bounded interval, an unpublished extension by Macintyre and Wilkie | Majumdar–Salamati–Soudjani Thm. 1(1); Dantam–Pouly Props. 5.5 and 5.7; [Blanchard–Hieronymi](https://doi.org/10.1016/j.apal.2024.103487) Thm. B | decidable only with that further input |

The table is a checked sample, not a census. It was cross-checked against the 2025 survey [Algorithmic applications of Schanuel's conjecture](https://doi.org/10.1007/978-3-031-97439-7_5), which also confirms that the restricted-trigonometric result is unpublished.

## Evidence, assurance and limitations

- **The exact dependency.** Theorem 1.1 of OpenAI, *Schanuel's conjecture*, openai/math, family 382: `preprints/Schanuels-conjecture-December-11-2026/paper.pdf` (git blob `fa235ab4`), added in commit `2c4c41bc28c6` (12 December 2026) and unchanged at `25d68c071b48` (20 December 2026). It is the complex conjecture for every $m$ in rank form, and it contains the real case used by the Tier R papers. **Its proof was not checked, and it has not been refereed.**
- **The Lean statement is not a proof.** The release states the theorem in Lean as `OAI.NumberTheory.Transcendence.schanuel` in `lean/ComparatorChallenges/Schanuel.lean`. That file states the theorem and ends in `sorry`; it is a comparator statement, not a proof artefact. No Lean development was built or kernel-checked for this release, and third-party build reports were not verified.
- **What was read.** COW in full, with appendices. The claimed Schanuel paper: its statement, introduction and all stated corollaries; it states one decidability consequence (the real exponential field) and mentions no Skolem problem. For each paper in Table 1, the abstract, the cited theorem statements and every passage on Schanuel's conjecture; **not their proofs**. Not read: Macintyre's 2016 "Turing meets Schanuel" and the journal version of COW.
- **Internal review.** An adversarial review by a separate AI model judged the note correct with fixable gaps: the dimension step and the endpoint claim needed repair, the unbounded input needed its rational endpoint, the table needed rebuilding at theorem level, and several wording and reference details needed correction. Every listed fix was applied. This is not peer review.
- **The illustration is not evidence.** `illustration/cow_illustration.py` runs COW's sampling step and their Type-3 transformation in floating point on $e^t-3$ and $2+2\cos t$. It shows the shape of the algorithm and certifies nothing.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formalised; conditional on an unrefereed claimed proof.

## Relationship to earlier work

The bounded result is COW's Theorem 7 with its hypothesis discharged; COW also noted that it would follow from the decidability of the real exponential field with restricted sine and cosine, an unpublished result of Macintyre and Wilkie mentioned in [Macintyre's 2016 paper](https://doi.org/10.1016/j.apal.2015.10.003). [Goel](https://doi.org/10.5281/zenodo.25450865) independently claims, using additional unrefereed period and precision machinery, decidability of a larger expansion containing $\mathbb R_{\exp}$ with restricted sine and cosine; Theorem 2 is a specialisation of that claim, although Goel does not state it. The direct route of this note needs only OAI-S. The discrete Skolem problem is covered by the Alpöge–Anonymous–Claude Lean release, and the $p$-adic results of [Bacik, Ouaknine, Purser and Worrell](https://doi.org/10.48550/arXiv.2504.14413) assume the $p$-adic conjecture and are not included. A dated sweep of 22 December 2026 (Hexagon, Zenodo, arXiv, OpenAlex, GitHub, the openai/math contents page and issue tracker, and the Alpöge release) found no statement of these consequences; a negative search of limited scope is not proof of novelty, and no priority is claimed.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on linear dynamical systems and Skolem-type problems | The bounded continuous Skolem problem and two unbounded cases, decidable if the claimed proof stands, with two small repairs to the published proof | Conditional on an unrefereed claimed proof; the general unbounded problem is untouched |
| Probabilistic and quantitative verification | A tiered list of which Schanuel-conditional decision procedures become unconditional and which still need restricted trigonometry | The routes are those the authors declare; their proofs were not re-read |
| Transcendence theorists and referees of the Schanuel claim | A concrete list of downstream results that depend on the claim | Nothing here bears on whether the claimed proof is correct |
| Formalisation community | Precise statements whose only external input is one Lean-stated theorem | The Lean file consulted ends in `sorry`; nothing here is formalised |

## Why the problem matters

Skolem-type problems ask whether simple linear systems ever reach a given state, and they sit underneath the verification of control software, probabilistic programs and Markov models. For continuous time, decidability results have long carried Schanuel's conjecture as a standing hypothesis. If the claimed proof survives scrutiny, a whole layer of that literature changes status at once, and it matters to know exactly which results become unconditional and which still rest on a further unpublished theorem.

## How to inspect or reproduce the recorded checks

Download `skolem-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 skolem-release.zip
mkdir skolem
unzip -q skolem-release.zip -d skolem
cd skolem
shasum -a 256 -c SHA256SUMS
PYTHON=python3 bash illustration/verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The script needs only the Python standard library and ends with `PASS. All full checks reproduced their expected output.` It reruns the floating-point illustration, which is not evidence for any claim. To check the dependency, open openai/math at commit `25d68c071b4859f800ddbe07a3d51f37830104d2` and read Theorem 1.1 of the Schanuel paper and the comparator file named above. `CLAIM_BINDING.md` maps each theorem to the source theorem numbers it uses, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Referee or formally verify the claimed proof of Schanuel's conjecture; every result here waits on it.
- Publish a proof of the decidability of the real exponential field with restricted sine and cosine, which would move the Tier T results up.
- Read the proofs of the Tier I papers that use root isolation (Guan–Yu, Jiang et al.) to confirm they use the conjecture directly.
- Extend the table to the survey items not tabulated here, from their primary sources.

## What is in the evidence package

- `paper/skolem.pdf` and `paper/skolem.tex`: the eight-page note and its source.
- `illustration/cow_illustration.py`, `illustration/verify.sh` and `illustration/expected/`: the floating-point illustration, its runner and its recorded output.
- `CLAIM_BINDING.md`, `PRIOR_ART.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: claims mapped to hypotheses and source theorems, the dated prior-art sweep, a guide for automated readers and dated research records.
- `README.md`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSE.md`, `licences/`: release records and licences (text CC0-1.0, code MIT, fonts under their own licences).
