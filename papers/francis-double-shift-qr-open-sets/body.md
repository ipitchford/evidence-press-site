## Summary

**The question.** Nearly every eigenvalue computation for a general real matrix runs some version of the QR algorithm. It first puts the matrix in upper Hessenberg form (zero below the first subdiagonal) and then applies sweeps that change the basis while keeping the eigenvalues. Each sweep is meant to push one of the entries just below the diagonal towards zero, so that the matrix splits into smaller problems. The standard choice of shifts, due to Francis, uses both eigenvalues of the trailing $2\times2$ block. Special, finely balanced matrices were known to stop it, but such examples vanish under a slight change of the matrix. In 2012 Beltrán and Shub asked whether the double-shift iteration can fail on a whole open set of Hessenberg matrices, so that small changes to every entry would not help.

**The answer.** It can, in every dimension from three onwards. For the pure double-shift rule, run in exact arithmetic without exceptional shifts, there is a nonempty open set of real Hessenberg matrices on which every subdiagonal entry stays above a fixed positive fraction of the matrix's size at every sweep, so the matrix never splits. The mechanism is a hidden attracting cycle: one vector of the changing basis returns after a fixed number of sweeps, and nearby vectors are pulled towards it. In dimension three the same happens for four practical shift rules, including the exact rule of Reference LAPACK's routine DLAHQR with both of its exceptional shifts, which settles into an attracting cycle of 20 sweeps.

**What it means in practice.** In floating point, three current builds of DLAHQR stop with the error code `INFO=3` near that example, also when given budgets of thousands of sweeps. The LAPACK driver DHSEQR, which most users reach through higher-level eigenvalue functions, recovered and returned accurate eigenvalues in every test, as did the NumPy and SciPy calls tested. Code that calls DLAHQR directly should check `INFO`.

**What is not claimed.** The results are existence statements in exact arithmetic about the first split, and the open sets can be very small; no size for them is given. No failure of DHSEQR or of any user-facing eigenvalue routine is claimed, and the floating-point failures of DLAHQR are consistent with capture by the exact cycle but are not proved to be caused by it. The proof is computer-assisted and AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $\mathcal H_n$ be the real $n\times n$ upper Hessenberg matrices. A sweep is $H\mapsto Q^{*}HQ$ with $p(H)=QR$, $R$ having positive diagonal, for a shift polynomial $p$ with $p(H)$ invertible. The pure rule takes $p$ to be the characteristic polynomial of the trailing $2\times2$ block at every sweep.

- **Theorem 1.** For every $n\ge3$ there are $c_n>0$ and a nonempty open set of unreduced $H_0\in\mathcal H_n$ on which every pure step is defined and $\min_{1\le j<n}|(H_k)_{j+1,j}|>c_n\|H_0\|_2$ for all $k\ge0$. Openness allows independent changes of all $(n^2+3n-2)/2$ free entries; $c_n$ depends on $n$ and is existential.
- **Explicit pure examples ($n=3$).** A certified cube of radius $10^{-5}$ in all eight free entries with relative subdiagonal bound $100/1313$, and cubes of radii $10^{-10}$ and $10^{-13}$ around cycles of certified least periods 2 and 4.
- **Theorem 2 ($n=3$).** Each rule has its own nonempty open set on which all steps are defined, both subdiagonal magnitudes exceed $b$ forever and the limiting cycle has the stated least period (exact arithmetic, zero split threshold, unlimited sweeps):

  - **Rule W** (repeat the nearer real root, keep conjugate pairs: DLAHQR without exceptions): cube radius $10^{-7}$, $b=1.8$, period 2.
  - **Rule L** (DLAHQR schedule with both exceptional shifts, return word $W^9TW^9B$): cube radius $8\cdot10^{-18}$, $b=0.037$, period 20.
  - **Rule E** (EISPACK HQR, exceptions after 10 and 20 sweeps): cube radius $10^{-16}$, $b=0.35$, period 2.
  - **Rule C** (single nearer complex root): an open set by continuity, $b=0.1$, period 3.

- **Floating point (empirical only).** The L cube contains exactly one binary64 matrix. There three implementations of DLAHQR stop with a positive `INFO`; so did every one of 300 relative perturbations of size $10^{-13}$, and 240 to 249 of 300 at size $10^{-11}$ (order 78). Embedded as a decoupled block at orders 78 and 150, the block received 2,341 and 4,501 sweeps without splitting. DHSEQR returned `INFO=0` with eigenvalue errors below $10^{-14}$ in every case: at orders 3 and 20 after DLAHQR had failed inside it, and at orders 78 and 150, where it calls the multishift routine DLAQR0 directly.
- **New here.** All of the above; no earlier open-set failure of a double-shift rule was found. Batterson and Smillie had shown open-set failure for Rayleigh quotient iteration, which is single-shift QR with the Rayleigh shift, a rule different from C.

## Technical account

**Watching a line, not the matrix.** A single matrix can never attract nearby matrices under QR, because eigenvalues and other similarity invariants are preserved. The construction instead follows one line of the changing basis for a fixed operator. QR sweeps act on that line through a map determined by the shifts; if the line returns after $m$ sweeps and nearby lines are pulled towards it, every nearby starting matrix carries its own trapped cycle. Openness then follows because a nearby operator has a nearby attracting return, not because the matrices approach the original cycle.

**Every dimension by steps of two.** Theorem 1 is proved by an induction that appends two eigenvalues and one sweep at a time to an auxiliary metric, makes that metric positive only at the target dimension, and controls the bad incidence set and the rank conditions at all spectral scales, including the limits zero and infinity. The starting data are computer-checked: interval-certified last-line charts in dimensions three and four (fixed-point inclusion and a contraction of the 32nd power of the return derivative), and rational seed metrics with exact rank and pencil identities in dimensions five and six. The passage to arbitrary dimension is a written proof with no finite extrapolation.

**Four practical rules.** Theorem 2 uses the first line of the basis and reduces each rule's exact schedule, read from the cited LAPACK and EISPACK sources, to a return map. For W, L and E the verifier certifies, in outward-rounded interval arithmetic, entry into the cycle, the branch signs of every shift selection, separation of the subdiagonals, drift and contraction of the return. For L the 20-sweep word uses both exceptional shifts of DLAHQR's schedule, so exceptional shifts do not by themselves exclude attracting cycles. Rule C has an exact rational cycle of period 3 whose real and imaginary derivative blocks pass a strict Schur test.

## Evidence, assurance and limitations

- **Finite certificates.** `./verify.sh full` checks the verifier manifest and the runtime, then runs every positive certificate under both optimized and ordinary Python: the dimension 3–6 starting data, the explicit pure cubes, the W, L, E and C certificates, and a supplement that checks the printed binary64 centres, that the L cube holds exactly one binary64 matrix, and the rational table of the rule C cycle. Decisions use exact fractions or rigorous enclosures from python-flint 0.9.0 (FLINT 3.6.0, Arb).
- **Negative controls.** 52 distinct corruptions (19 for the induction data, 9 for the pure cubes, 24 for the shift rules) are each required to fail with a specified diagnostic under both execution modes. The checkers contain no `assert`.
- **Internal checking.** Each round of the research was reviewed adversarially by a second AI model, and the manuscript by a simulated five-role review; independent high-precision simulations written from the paper text (70 digits, 4,000 sweeps, perturbations including cube corners) held every stated bound and period. None of this is peer review.
- **Release replay.** The frozen package was replayed once from a fresh extraction before release, on CPython 3.14.7 with one thread: the full verifier output was byte-identical to the shipped `verification.txt`, and the paper rebuilt with identical text. Research CI runs the quick mode on Linux for the release commit.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant. The induction, the passage to openness and the translation from source code to mathematical maps require reading the proof; the code checks only the finite lemmas.
- **Limits.** Existence only, with no lower bound on the size of the failure sets and no uniformity of $c_n$ in $n$. Companion matrices, which Beltrán and Shub also ask about, are not covered. The floating-point results are observations; they cannot certify an infinite orbit, and the largest 100-digit versus binary64 discrepancy in Figure 1, about $5.2\cdot10^{-10}$, exceeds the radius of the certified box.

## Relationship to earlier work

[Beltrán and Shub](https://arxiv.org/abs/1211.1528) posed the open-set question (Problem 9.2 of the published survey, Problem 8 of the 2012 preprint); this release answers it for the pure double-shift rule over the reals. [Watkins](https://doi.org/10.4169/amer.math.monthly.118.05.387) describes the implicit iteration and its Krylov view. [Parlett](https://doi.org/10.1090/S0025-5718-1968-0247759-4) proved global convergence of the unshifted iteration on Hessenberg matrices. [Batterson](https://doi.org/10.1016/0024-3795(94)90010-8) proved almost-everywhere convergence of Francis double shifts on normal matrices, and [convergence with an exceptional shift in order three](https://doi.org/10.1007/BF01385629); Theorem 1 needs nonnormal perturbations. [Batterson and Smillie](https://doi.org/10.1137/0726037) found open-set failures of Rayleigh quotient iteration for nonsymmetric matrices.

Day's 1996 Sandia report SAND96-0913J analyses failures of practical QR codes on difficult examples of order four; it is described here from its abstract and from later accounts, including [Day and Hwang](https://www.math.ualberta.ca/ijnam/Volume-1-2004/No-2-04/2004-02-03.pdf), whose results on fixed points of QR explain why a single matrix cannot attract its neighbours. No priority claim is made relative to that report. [Banks, Garza-Vargas and Srivastava](https://doi.org/10.1007/s10208-024-09658-7) designed a new shifting strategy with a global worst-case bound; the counterexamples here concern only the classical rules and do not conflict with it. DLAHQR's current exceptional schedule entered Reference LAPACK in 2021 through [pull request 478](https://github.com/Reference-LAPACK/lapack/pull/478). No other Evidence Press release concerns the QR algorithm.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| QR theorists | An answer to the open-set question for double shifts, and a line-map mechanism that survives exceptional shifts | Exact arithmetic; existence only; the general constant depends on dimension |
| Library maintainers | A certified attracting cycle for DLAHQR's 2021 exceptional schedule, with a reproducible binary64 input that returns `INFO=3` | The driver DHSEQR recovered in every test; the cause of the floating-point failure is not proved |
| Direct callers of DLAHQR | A concrete reason to check `INFO` and fall back to DHSEQR | Higher-level eigenvalue functions showed no failure |
| Teachers | A clean example of why shift strategies need safeguards, and why safeguards alone do not guarantee convergence | The open sets are tiny; this is not typical behaviour |

## Why the problem matters

The QR algorithm is one of the most used algorithms in scientific computing, and its practical reliability rests on shift strategies chosen by experience. For symmetric matrices rapid global convergence has long been proved; for general real matrices it has not. Whether failure is confined to exactly balanced inputs, or can fill an open region, decides what kind of guarantee is possible. An open set has positive measure, so in exact arithmetic the pure double-shift rule does not split for a set of inputs of positive measure, and a method with a proved global guarantee needs a different strategy. The L cycle shows the same for the exceptional schedule that LAPACK adopted in 2021.

## How to inspect or reproduce the recorded checks

Download `francisqr2-release.zip` and its sidecar `francisqr2-release.zip.sha256` from Zenodo or GitHub, keep them together and extract into a fresh directory:

```sh
shasum -a 256 -c francisqr2-release.zip.sha256
mkdir francisqr2
unzip -q francisqr2-release.zip -d francisqr2
cd francisqr2
shasum -a 256 -c SHA256SUMS
python3.14 -m venv ../qr-env
. ../qr-env/bin/activate
python -m pip install -r verify/requirements.txt
./verify.sh quick
./verify.sh full
```

The verifier requires exactly CPython 3.14.7 with python-flint 0.9.0 linked to FLINT 3.6.0; the commands above install the pin in a separate environment, and `PYTHON` can be set to an absolute interpreter path instead. The full mode takes well under a minute on one core and ends with `PASS full finite checks`; its output equals the shipped `verification.txt`. The digest of `verify/SHA256SUMS` is printed in Section 18 of the paper. The floating-point experiments in `experiments/` are optional, need LAPACK builds (see `experiments/README.md`) and are not part of the pass/fail result. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Measure the failure sets: how large are they under standard input laws, and is their measure bounded below uniformly in the dimension?
- Prove that the rounded DLAHQR iteration is captured near the L cycle, for example by a shadowing or forward-error argument.
- Decide whether the exceptional schedule used before 2021, or the multishift DLAQR0 path with aggressive early deflation, has an attracting cycle, and whether a reproducible input can defeat the full DHSEQR driver.
- Redesign the exceptional schedule so that it provably excludes attracting returns, with bounds on the time to a split, and settle the companion-matrix version of the question.

## What is in the evidence package

- `paper/francisqr2.pdf` and `paper/*.tex`: the paper (30 pages) and its sources, including the plot source of Figure 1.
- `verify/`: the verifier (induction data, pure cubes, shift-rule certificates, supplement and the three negative-control suites), its dependency pin, launcher and manifest; `verify.sh` at the root calls it, and `verification.txt` is a full run.
- `experiments/`: optional floating-point scripts and logs (LAPACK, Accelerate and OpenBLAS calls, the 100-digit trace behind Figure 1, the larger-budget test, saved pure-rule hits and survival screens).
- `CHECKS.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: what was checked and how, a claim and file index for automated readers, and research records.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSE.md`: release records and licences (text and data CC0-1.0, code MIT).
