## Summary

**The everyday problem.** Permits for popular hikes such as Half Dome, campsites and events are often given out by
lottery, and people go in groups. Suppose each applicant may ask for several tickets on the group's behalf. A group of
n friends then has a choice. Everyone can ask for n tickets, so that a single winner is enough. Or each member can ask
for fewer, so that each is more likely to be drawn, but several must win. In the *weighted individual lottery*
proposed by Arnosti and Bonet, bigger requests are drawn later, so this is a real trade-off.

**What was known.** Once everyone else's entries are fixed, the group's chances depend on one number, the cutoff T,
which measures how competitive the lottery is. If every member asks for the whole group, the group succeeds with
probability 1 − e^(−T). Arnosti and Bonet proved that this whole-group request is best for groups of up to three. They
showed that splitting can pay when success is very likely (in their own example only above 92%), and they conjectured
that the whole-group request is best whenever T ≤ 1, that is, whenever the group's chance of success is at most about
63%. Arnosti publicised the question as an open problem in 2024. A simpler variant had already been refuted, and the
real one had been checked numerically for groups of up to fifteen.

**What is new.**

1. **The conjecture is true.** Whenever the group's chance of success is at most about 63% (T ≤ 1), asking for the
   whole group is the best plan, and it is the only best plan.
2. **How the proof works, and what it leans on.** Letting members win more than once can only help the group, and it
   turns the group's haul of tickets into a sum that can be cut into many equal, independent pieces. A sharp
   inequality about sums of nonnegative quantities then finishes the proof. For T ≤ 3/5 that inequality follows from
   published work. For 3/5 < T ≤ 1 it comes from either of two recent preprints that use different methods and have
   not yet been refereed.
3. **Above the threshold, large groups should split.** In less competitive lotteries the best plan for a big group
   is for each member to ask for about 1.5/(T − 1) tickets. The whole-group request stays best a little beyond T = 1
   for every fixed group size, but for a group of n it loses out no later than about T = 1 + 0.73 n^(−1/3).
4. **Big groups use nearly uniform plans.** Almost every member asks for the same size, with one or two odd requests
   that depend on the remainder when n is divided by that size.
5. **Not knowing the competition does not change the answer.** If the group is unsure of T, and its uncertainty has a
   nonincreasing density, the whole-group request is again the only best plan.

**Below about 63% success, everyone should ask for the whole group.**

![Figure 1 of the paper: the failure exponent I(T) and the optimal request size above the threshold T = 1.](/assets/figures/weighted-lottery-group-requests-exponent.png "Figure 1 of the paper. Left: the failure exponent I(T) above the threshold. Right: the best request size (integer steps) and the real optimum against the cutoff T.")

## Summary for specialists

Arnosti and Bonet's conditional model: a group of n members, member i requests r_i ≥ 1 and is drawn independently
with probability p_r = 1 − e^(−T/r) (score r X_i < T with X_i standard exponential); the group succeeds when the drawn
requests sum to at least n. The whole-group profile (every r_i = n) succeeds with probability 1 − e^(−T).

- **Conjecture (Theorem 3.2).** For every 0 < T ≤ 1 the whole-group request is the unique optimal profile. The
  statement also holds for real-valued requests, a real target b and member-specific exposures t_i. It rests on a
  compound Poisson lower-tail bound, P(Y < b) ≥ e^(−A/b) for A ≤ b (Lemma 3.1), which follows for A/b ≤ 1/2 from
  Łuczak, Mieczkowska and Šileikis (2017), for A/b ≤ 3/5 with Frankl and Kupavskii (2022, Corollary 26), and for
  A/b ≤ 1 from either Fu, Han, Wang, Yan, Zhang and Zhou (2026, Theorem 1.1, resolving Feige's problem for slack at
  least one) or Ling (2026, Theorem 1.1, a proof of Samuels' conjecture). The two 2026 works are unrefereed preprints.
- **Failure exponent (Theorem 4.1).** For fixed T > 1 the best failure probability is e^(−n I(T) + o(n)) with an
  explicit I(T) > 0, attained by a single request size that is one of the two integers next to the solution of an
  explicit equation. As T ↓ 1, I(T) ~ (4/27)(T − 1)³ and the best size is about (3/2)(T − 1)^(−1).
- **Critical window (Proposition 4.2).** The whole-group request is optimal up to some T_n* > 1 for every n (using
  Theorem 3.2 at T = 1), and T_n* ≤ 1 + (x* + o(1)) n^(−1/3) with x* = (3/2) z₀^(2/3) = 0.7271…, where Φ(−z₀) = e^(−1).
  The constant is an upper bound; whether it is sharp is open. For small groups T_n* is much larger: T_4* = log 9,
  where whole-group success is 8/9 (Table 1).
- **Exact optimisers for large groups (Theorem 5.1).** For fixed T > 1 and large n every optimal profile gives a
  rate-maximising size to all but a bounded number of members; when that size r is unique and does not divide n, a
  small residue-dependent exception beats the homogeneous profile. At T = 3 log 2 the exceptions are determined
  exactly; that this pattern already holds from about 41 members is numerical evidence only.
- **Random cutoff (Theorem 6.1).** If T is random, independent of the lottery, with a nonincreasing density on
  [0, ∞), the whole-group request is the unique optimum, although T may exceed one.
- **Finite menus (Theorem 7.1).** For a fixed finite menu of integer-valued awards with an atom at zero, a static
  design is within a constant factor of the minimum shortfall probability if and only if all but a bounded number of
  its actions share the same optimal exponential tilt.

## Technical account

**From lottery to tail inequality.** Following Arnosti and Bonet's proof of their Proposition 8, let each member be
awarded repeatedly at the times of a Poisson process. This can only help the group, and the total award becomes a
compound Poisson sum Y with mean A = nT. The new observation is that Y splits into any number k of independent,
identically distributed pieces of equal mean. A sharp lower-tail inequality for sums of k independent nonnegative
variables with given means then gives P(Y < n) ≥ e^(−T) as k → ∞, which is the failure probability of the
whole-group request. Uniqueness comes from the same comparison: if any active member asks for less than the whole
group, there are outcomes in which the repeated-award version succeeds while the real lottery fails.

**What is borrowed and what is new.** The model, the cutoff reduction and the Poisson repetition are Arnosti and
Bonet's. The tail inequalities are borrowed, with their scope stated exactly: Łuczak, Mieczkowska and Šileikis for
T ≤ 1/2, extended to T ≤ 3/5 by Frankl and Kupavskii's progress on the fractional Erdős matching conjecture; Fu et al.
and Ling for the full range. The splitting step that connects the lottery to these inequalities, and everything
above the threshold, are new.

**Above the threshold.** For T > 1 a block of members asking for r tickets each wins more than enough on average once
r p_r > 1, so failure becomes a rare event. Its exponential rate is a relative entropy between Bernoulli laws,
maximised over the request size, and an expansion near T = 1 gives the cubic law (4/27)(T − 1)³. The critical window comes from a normal approximation at
T = 1 + x n^(−1/3) with request sizes of order n^(1/3). Shimkin had shown that for a fixed finite menu a single action
attains the best rate; here the menu grows with the group and the object is the exact optimiser. Strong large-deviation
estimates of Bahadur–Rao and Chaganty–Sethuraman type serve as the comparison criterion that produces the bounded
exceptions and the residue rules.

## Evidence, assurance and limitations

- **Written proofs.** Every theorem rests on a written proof in the paper (17 pages).
- **Computational checks.** Eight programs. Theorem 3.2 is checked on 1,353 exact rational instances by two methods,
  on 70,304 floating-point profiles of the original model for groups of up to eight, and on 1,050 exact instances
  with random cutoffs. The table at T = 3 log 2 is certified with outward-rounded integer arithmetic by two different
  enumerations. Other programs compute the critical-window constants, the finite thresholds for groups of up to ten,
  the onset evidence for the residue rule and Figure 1. The computations check finite instances, constants and
  tables; they do not prove the asymptotic theorems.
- **Dependence on preprints.** For T ≤ 3/5 the main theorem uses only published results. For 3/5 < T ≤ 1 it rests on
  either of two 2026 preprints with different methods (Fu et al.; Ling) that have not yet been refereed; their proofs
  were read but not re-verified here. Proposition 4.2(1) inherits the same dependence.
- **Assurance.** Internal AI-assisted review only: a combined five-role Claude review panel, a clean replay, one
  revision round with extensions, a re-review and a line-by-line proof audit of the new and rewritten proofs. No
  mathematical error was found; the audit's one substantive item (the abstract's wording of the critical window) and
  all minor items were corrected before release. No Astra or Codex second-model review took place. This is not peer
  review, independent reproduction or formal verification.
- **Scope.** The results describe one group's best response with the other applicants fixed (or with an independent
  random cutoff); equilibrium across groups is not analysed. The large-group results are asymptotic. The
  critical-window constant 0.73 is an upper bound. The onset of the residue pattern from about 41 members, and which
  profile first beats the whole-group request in Table 1, are numerical findings, not proofs.
- **Status.** Unrefereed research candidate.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Designers of permit and ticket lotteries | Whole-group requests are each group's unique best choice whenever its success chance is at most about 63%; above that, how and when splitting starts to pay | One group's best response, not an equilibrium; part of the main theorem rests on 2026 preprints |
| Market-design and mechanism researchers | A settled conjecture that Arnosti and Bonet used in their efficiency and fairness analysis, and a description of behaviour in uncompetitive lotteries | Large-group results are asymptotic; the critical window is bounded from one side only |
| Probabilists | A lottery application of the recent small-deviation inequalities, and exact-optimiser results for large deviations with a growing menu | The 3/5 < T ≤ 1 range depends on unrefereed work |

## Why the problem matters

Arnosti and Bonet's analysis of the weighted lottery assumed that groups request tickets for everyone, and justified
that assumption by the conjecture proved here. The result confirms that the incentive to ask for the whole group is
robust in competitive lotteries. In uncompetitive ones it is not: the best plan then depends on the arithmetic of the
group size, which could make group size itself a strategic choice.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo (DOI [10.5281/zenodo.24723337](https://doi.org/10.5281/zenodo.24723337)) or the
[GitHub release](https://github.com/ipitchford/weighted-lottery-group-requests/releases/tag/v0.1.0-candidate). From
the package root, in a copy (the programs rewrite `results/` and `figures/`):

```sh
export OPENBLAS_NUM_THREADS=1 MPLBACKEND=Agg
U="uv run --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with mpmath==1.3.0 --with matplotlib==3.10.8 python3 -I -B -O"
$U code/verify_lottery.py > results/verification.txt
$U code/check_residues.py > results/residue-certificate.txt
$U code/critical_window.py > results/critical-window.txt
```

`README.md` lists all eight commands; the whole set takes about three minutes on one CPU, and the first four
programs need only Python's standard library. Every program stops with an exception and a non-zero exit status if a
check fails, also under `python -O`. GitHub CI on Linux reruns them, compares the integer certificates byte for byte
and the other outputs under a declared policy (printed decimals within two units of the last place), and runs a
negative control. This is a replay by the producer, not an independent reproduction.

## The most valuable next projects

1. Prove the compound Poisson bound for 3/5 < T ≤ 1 directly, using infinite divisibility, so that the whole
   conjecture rests on a short self-contained argument.
2. Decide whether the critical-window constant 0.73 is sharp: is the gap T_n* − 1 at least a constant times
   n^(−1/3)?
3. Give an explicit group size from which the residue rules hold, for example at T = 3 log 2.
4. Study the equilibrium in which the cutoff responds to every group's requests.

## What is in the evidence package

| File | What it is |
|---|---|
| `weighted-lotteries.pdf` | The paper (17 pages); source `weighted-lotteries.tex`, Figure 1 in `figures/` |
| `code/verify_lottery.py` | Finite checks of the main theorem; rates, sizes and coefficients above the threshold |
| `code/check_residues.py`, `code/check_residues_independent.py` | Integer certificates of the T = 3 log 2 table, two enumerations |
| `code/check_shared_tilts.py` | Exact checks of the finite-menu example |
| `code/critical_window.py`, `code/finite_threshold.py` | Critical-window constants; finite thresholds for groups of up to ten |
| `code/residue_onset.py`, `code/make_figure.py` | Onset evidence for the residue rule; Figure 1 and its data |
| `results/`, `tools/compare_results.py` | Recorded outputs; comparator with the declared policy |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json` | Internal review summary; prior-art and limitation record |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `.github/workflows/replay.yml` | Replay record, environment and CI |
| `refs.bib`, `CITATION.cff`, `LICENSE.md`, `MANIFEST.sha256` | Bibliography, citation, licences (text CC0-1.0, code MIT), hashes |
