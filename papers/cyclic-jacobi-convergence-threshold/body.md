## Summary

**The question.** The Jacobi method is one of the oldest ways to compute the eigenvalues of a real symmetric matrix. It applies a sequence of plane rotations, each chosen to make one off-diagonal entry, the *pivot*, exactly zero. Later rotations disturb earlier zeros, but the hope is that the off-diagonal part shrinks to nothing and leaves the eigenvalues on the diagonal. The cyclic method fixes an order in which to visit the $n(n-1)/2$ off-diagonal positions of an $n\times n$ matrix and repeats it, sweep after sweep. In 1960 Forsythe and Henrici proved that this works for the orderings by rows and by columns, and asked whether every cyclic ordering works.

**The answer.** Under the standard rule (each rotation angle at most $\pi/4$ in absolute value, and no rotation when the pivot is already zero), every cyclic ordering converges for every real symmetric matrix of order at most five. At order six it can fail: for one explicit ordering of the fifteen pairs there is a starting matrix from which the method never reaches diagonal form. The off-diagonal sum of squares tends to 4, not 0, and the matrices at the starts of successive sweeps alternate between two different non-diagonal limits. Adding a diagonal block carries the failure to every larger order, so six is the smallest order at which a cyclic ordering can fail.

**Earlier work and credit.** Nonconvergent orderings were announced earlier by Mascarenhas (1995), from his 1991 MIT thesis, which was not seen for this work; he recalls that the matrices of the thesis are of order larger than six. The order-six example here is not presented as the first nonconvergent example, and no priority is claimed. Hansen (1963) had given an order-four example in which the off-diagonal norm never decreases, using rotations through $\pm\pi/4$ at zero pivots; the rule used here excludes it. Convergence at order four for every ordering was proved by Begović Kovač and Hari, and orders up to three follow from Forsythe and Henrici.

**Status.** Both main proofs are computer-assisted: exact polynomial elimination at order five, and an interval enclosure followed by an implicit-function argument at order six. AI-assisted and internally checked by AI-assisted adversarial review. Not peer reviewed; not formally verified. This release supersedes the GitHub-only candidate [cyclic-jacobi-every-ordering-order-five](https://github.com/ipitchford/cyclic-jacobi-every-ordering-order-five) of 21 December 2026, which covered the order-five theorem alone and was never deposited.

## Summary for specialists

Work in exact arithmetic. At the pair $ij$, $i<j$, the pivot $p=A_{ij}$ is annihilated by a plane rotation through an angle $\phi$ with $|\phi|\le\pi/4$: if $p=0$ then $\phi=0$; if $p\ne0$ and $A_{ii}\ne A_{jj}$ the angle is the unique one in $(-\pi/4,\pi/4)$; if $p\ne0$ and $A_{ii}=A_{jj}$, either $\phi=\pi/4$ or $\phi=-\pi/4$ is allowed, independently at each such step. A cyclic ordering (a *word*) lists all pairs once and is repeated in every sweep. Write $S(A)^2=\sum_{i<j}A_{ij}^2$; a trajectory converges if its matrices converge to a diagonal matrix.

**Theorem A.** Let $n\le5$. For every cyclic ordering, every real symmetric $A_0$ of order $n$ and every admissible choice of signs at ties, the iterates converge to a diagonal matrix whose diagonal consists of the eigenvalues of $A_0$.

**Theorem B.** Let $n=6$ and repeat the word `01 02 45 15 05 35 03 13 14 04 24 25 12 23 34`. Put $h=1/\sqrt2$, $D=\mathrm{diag}(1,-1,-1,-1,-1,1)$ and

$$K=\begin{pmatrix}0&0&h&1&0\\0&0&-h&0&-1\\h&-h&0&-h&-h\\1&0&-h&0&0\\0&-1&-h&0&0\end{pmatrix}.$$

There are $s\in(5,6)$ and a real symmetric matrix $A_0$ of order six with these properties:

1. the matrices at the starts of even sweeps converge to $B=K\oplus[s]$, and those at the starts of odd sweeps converge to $DBD$; the two limits differ, for example at the entry $03$;
2. $S^2$ tends to $4$ along the whole iteration, so the iteration does not converge;
3. the diagonal entries with indices $0,\dots,4$ tend to $0$, and the last tends to $s$;
4. every rotation has $|\phi|<\pi/4$, and no nonzero pivot meets equal diagonal entries, so no choice of sign ever arises;
5. the eigenvalues of $A_0$ are $-2,-1,1,1,1,s$.

**Corollary 1.** For every $n\ge6$ there are a cyclic ordering and a real symmetric matrix of order $n$ for which the iteration does not converge. With Theorem A, six is the smallest order at which some cyclic ordering fails to converge.

**Proposition C (every dimension).** Group the indices of a trajectory by the limits of their diagonal entries. If no group has more than three indices, the trajectory converges. If one group has four indices, every other group has at most two, and the trajectory does not converge, then the word restricted to the six pairs inside the group of four consists, up to a cyclic shift, of three successive perfect matchings, and $A_0$ has two distinct eigenvalues, each of multiplicity at least two.

The principal new results are Theorem A for $n=5$, Theorem B and the conclusion of Corollary 1 that six is the threshold; Proposition C is included as a supporting result. For $n=4$, convergence for every cyclic ordering is due to Begović Kovač and Hari, and for $n\le3$ every cyclic ordering is a relabelling of the row ordering covered by Forsythe and Henrici.

## Technical account

**One step.** With $q=\tan\phi$, the annihilation condition gives $A'_{ii}=A_{ii}+qp$, $A'_{jj}=A_{jj}-qp$ and $S(A')^2=S(A)^2-p^2$. So $S$ never increases, the pivots are square summable, and every diagonal entry converges (diagonal convergence for arbitrary orderings is due to Mascarenhas). A trajectory therefore converges exactly when $S_\infty=0$, and a failure can only be a persistence of off-diagonal mass. A padding lemma, a diagonal direct summand, transfers both theorems between orders.

**Order five (Theorem A).** By padding it suffices to treat $n=5$. Zero propagation over all $10!=3{,}628{,}800$ words, grouped into 356 oriented classes, reduces a failure to four indices with a common diagonal limit, whose block moves between signed perfect matchings; 72 placements survive. Second-order spectral identities then give nine quadratic equations for the vanishing couplings, and exact elimination with rank certificates, confirmed by a second derivation, excludes every nonzero solution in all 2,752 sign branches. Of the 356 oriented classes, 165 lie in the generalized serial family of Hari and Begović Kovač and 174 are reached by Nazareth's Procedure P, so Theorem A is not contained in either family.

**Order six (Theorem B).** In the limit the orbit follows a formal two-sweep cycle in which every internal pivot block vanishes and every internal rotation is through $\pm\pi/4$. The actual orbit approaches this cycle with nonzero pivots of size $x_m^2$, where $x_m$ decreases geometrically from sweep to sweep. A polynomial identity lets one parameter change from sweep to sweep, the fourth-order equations have a nondegenerate solution enclosed by interval arithmetic, and an implicit-function theorem on bounded sequences produces the orbit. The sweep starts approach the period-two pattern $B,DBD$, so $A_0$ lies in the stable set of this cycle (Remark 3 of the paper); whether that set is a manifold, and of what dimension, is not proved.

**Four equal limits (Proposition C).** An exhaustive test of the possible limiting blocks, written in C++, shows that a trajectory converges when every group of equal diagonal limits has at most three indices, and that a nonconvergent trajectory whose largest group has four indices, every other group at most two, needs Hansen's three successive matchings on those four indices and an initial matrix with two double eigenvalues. The example of Theorem B has five equal limits.

## Evidence, assurance and limitations

- **Computer-assisted parts.** Theorem A rests on an exact census, bounds and rank certificates at $n=5$, with a second derivation (python-flint 0.9.0, FLINT 3.6.0, one thread). Theorem B rests on exact identities for the limiting motion and an interval certificate with outward rounding on a fixed grid, plus a separate numerical check of one physical sweep at 130 digits. Proposition C rests on the exhaustive C++ test, shipped as source only; a build step compiles it and writes a receipt binding the source, the build scripts, the binary and both outputs by their SHA-256 hashes.
- **Negative controls.** The full replay also runs in-memory mutations of the certificates and test families for all three parts (for Theorem B: the centre residual, the exterior gap, the contraction rate, the word, the shift identity, the pivot and angle margins and an interval division by zero), and each must be rejected for the expected reason. No check relies on `assert`, and every Python run uses optimization.
- **What the computations do not cover.** The analytic arguments that connect the finite computations to the infinite iteration are written in the paper and are not formally verified. The initial matrix $A_0$ of Theorem B is defined by the construction, not by a finite list of digits.
- **Finite precision.** Finite-precision truncations follow the orbit of Theorem B only for a limited number of sweeps. In the recorded runs a truncation over $M$ sweeps never followed the orbit for more than $M+1$ sweep starts, holding for 13 at 6,600 digits; a change of $10^{-72}$ in one entry makes $S^2$ fall to $3.18$ by the next sweep start, after which the iteration converges rapidly. These experiments illustrate the construction, are not part of either proof and say nothing about the size of the set of failing inputs.
- **Not claimed.** A classification of the failing orderings of order six; that the order-six example is the first nonconvergent example; any statement for other rotation rules.
- **Review.** Theorem A, Theorem B and Proposition C each went through AI-assisted adversarial review with all findings applied, and the merged manuscript passed a final AI-assisted adversarial review round before it was frozen. This is internal checking, not peer review.
- **Replay.** The release replay ran once from a fresh extraction of the frozen candidate archive: the C++ program was built from source in 11 seconds and its binary hash equals the receipt of the paper's build; `verify.sh full` then passed every check in 158 seconds, wrote no file, and the PDF rebuilt byte for byte. GitHub CI on Linux builds the program from source and runs the quick mode on a `git archive` export. This is a producer replay, not an independent reproduction.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formally verified.

## Relationship to earlier work

[Forsythe and Henrici](https://doi.org/10.1090/S0002-9947-1960-0109825-2) proved convergence for the orderings by rows and by columns and asked whether any cyclic ordering of all pairs can be used. [Hansen](https://doi.org/10.1137/0111032) used rotations through $\pm\pi/4$ at zero pivots to give a matrix of order four and an ordering for which the off-diagonal norm never decreases; he observed that requiring the identity at a zero pivot excludes this example and that it was not known whether the requirement assures convergence. He also noted that his ordering consists of three successive matchings on four indices, the structure that Proposition C shows to be necessary in the four-index case.

[Mascarenhas](https://doi.org/10.1137/S0895479890179631) proved that the diagonal entries converge for every ordering and stated that his 1991 thesis presents orderings and matrices for which the method does not reach a diagonal limit. Section 1.4 of the paper records his outline of that construction (personal communication, 2026): cyclic orderings with the same rotation rule in exact arithmetic, a stable-manifold argument for a blown-up sweep map, and matrices of order larger than six. The thesis was not seen for this work and its argument was not checked. Theorem B gives an explicit ordering and a certified orbit at order six, which together with Theorem A fixes the threshold; it is not presented as the first nonconvergent example. Remark 3 of the paper relates the orbit to his stable-manifold picture, a technique he also used for the [affine scaling algorithm](https://doi.org/10.1137/S1052623493258404).

For $n=4$, [Begović Kovač and Hari](https://arxiv.org/abs/1701.02387v2) proved convergence for every cyclic ordering, and for parallel orderings of order four they showed that [one sweep can give arbitrarily small relative progress](https://arxiv.org/abs/1701.02334v2). Convergence is known for many classes of orderings: [Nazareth](https://doi.org/10.1016/0024-3795(75)90063-4)'s recursively defined class, the wavefront orderings of [Shroff and Schreiber](https://doi.org/10.1137/0610025), and the [generalized serial strategies](https://arxiv.org/abs/2401.00533v2) of Hari and Begović Kovač, also for [block methods](https://arxiv.org/abs/1604.05825v3); no priority is claimed for the classes inside these families. [Brodlie and Powell](https://doi.org/10.1093/imamat/15.3.279) traced a failure observed in a computation to rounding errors, and a [recent cost analysis of Jacobi methods](https://doi.org/10.1093/imanum/drag104) uses column-cyclic orderings and refers to the failure examples of Forsythe and Henrici and of Hansen.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in numerical linear algebra | A complete answer, under the standard rule, to the question Forsythe and Henrici asked in 1960: any cyclic ordering is safe up to order five, and not from order six | The rotation rule matters; at order six one explicit failing ordering is analysed, from a constructed starting matrix |
| Designers of parallel and blocked Jacobi methods | From order six, convergence has to be proved for the ordering at hand; no theorem covers all orderings | The failing orbit is delicate; finite-precision runs leave it after a few sweeps, and the size of the failing set is open |
| Computer-assisted proof community | Exact elimination over 2,752 branches, and an interval-certified orbit of a nonsmooth iteration | Exact and interval computation with written analytic arguments, not formal verification |

## Why the problem matters

The cyclic Jacobi method is a standard way to diagonalise symmetric matrices, and practical versions choose their orderings for speed and communication: parallel, blocked and wavefront orderings rather than the row ordering Forsythe and Henrici analysed. Whether any ordering is safe has been asked since 1960. The answer draws a sharp line: up to order five every ordering converges under the standard rule; from order six convergence must be proved for each ordering. It also shows why the question stayed open: the failure needs a carefully constructed starting matrix, and finite-precision runs follow it for only a few sweeps.

## How to inspect or reproduce the recorded checks

Download `cyclic-jacobi-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub into an empty folder:

```sh
shasum -a 256 cyclic-jacobi-release.zip
mkdir cyclic-jacobi
unzip -q cyclic-jacobi-release.zip -d cyclic-jacobi
python3.13 -m venv cj-env
. cj-env/bin/activate
python -m pip install -r cyclic-jacobi/requirements.txt
cd cyclic-jacobi
shasum -a 256 -c SHA256SUMS
sh tied/build.sh
./verify.sh quick
./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The environment sits outside the bundle because the manifest check rejects any file it does not list. The build step needs a C++17 compiler and writes only `tied/build/`; no binary is shipped. The checks need Python with python-flint 0.9.0 and mpmath 1.3.0 (tested with CPython 3.13.5) and run in isolated mode with one thread. The quick mode takes about a minute and the full mode about three; every step prints its `PASS` lines and the run ends with `ALL PASS`. `CLAIM_BINDING.md` maps each statement and finite computation to the program that checks it, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Classify the cyclic orderings of order six that fail for some input; the word of Theorem B is one example.
- Decide whether a nonconvergent trajectory of order six can have exactly four equal diagonal limits; by Proposition C it would need three successive matchings on those four indices and an input with two double eigenvalues.
- Decide whether the stable set of the cycle $\{B,DBD\}$ is a manifold, and of what codimension, and how large the set of failing inputs is for a fixed failing ordering.
- Have a specialist check the analytic arguments that connect the finite computations to the infinite iteration.

## What is in the evidence package

- `paper.pdf` and `paper.tex`: the 26-page paper with the proofs, and its source.
- `verify.sh`, `manifest.py`, `check_paper.py`: the replay script (quick and full), the integrity check of every file, and the consistency check between the paper and the data.
- `n5/`: Theorem A, with the exact census, bounds and rank certificates at order five and their negative controls.
- `n6/`: Theorem B, with the model, the exact identities, the interval certificate, the physical check of one sweep and the negative controls.
- `tied/`: Proposition C, with the exhaustive limiting-block test in C++ (source only), its build script and the receipt of the paper's build.
- `numerics/`: the finite-precision experiments of Section 6.3 (illustration, not proof).
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`: statements mapped to programs, a file-by-file index for automated readers, the dated prior-art and limitation records, and the release replay.
- `README.md`, `CITATION.cff`, `SHA256SUMS`, `requirements.txt`, `LICENSE-CC0.txt`, `LICENSE-MIT.txt`: release records and licences (text and data CC0-1.0, code MIT).
