## Summary

Take a tree: a network of nodes and links with no cycles. An **independent set** is a set of nodes no two of which
are joined by a link. Count the independent sets of each size: one of size zero (the empty set), one for each node
at size one, and so on up to the largest possible size, written α. Physicists know the same numbers from the
hard-core gas, a simple model of particles that refuse to sit next to each other.

For decades these counts were expected to rise and fall smoothly. The precise version of "smoothly" is
**log-concavity**: each count squared is at least the product of its two neighbours. Log-concavity would have settled
an old question of Alavi, Malde, Schwenk and Erdős, who asked whether the counts of every tree first rise and then
fall. It turned out to be false: Kadrawi and Levit found trees whose counts break log-concavity. But in every family
found so far the breaks sit right at the top end of the sequence, at α − 1, a few places below it, or a vanishing
fraction of α below it. Galvin asked whether a break can happen a **fixed fraction below the top**.

This release answers yes:

> **Galvin asked whether tree log-concavity can fail a fixed fraction below the top. Answer: yes, 5% below, in trees
> of maximum degree 12.**

The trees are simple. Take a complete tree in which every node branches into 11 children, down to some depth h, and
hang one extra leaf on each bottom node. For all large enough h, the counts of these trees break log-concavity at a
size of about 94.6% of α, so more than 5% of α below the top. Fang, Lu, Nevo, Yao and Zheng had proved that every
large forest is log-concave up to 68% of α and asked, in effect, where the true cut-off lies; it is now known to lie
somewhere between 68% and 94.63%.

The breaks happen where the counts are already falling, so they say nothing against the rise-then-fall property,
which other authors now claim for all forests.

## Summary for specialists

For a tree $T$ let $i_k(T)$ be the number of independent sets of size $k$ and $\alpha(T)$ the independence number. For $d\ge 2$ let
$T_h(d)$ be the complete d-ary tree of height h with one pendant leaf attached to every vertex of the last level; for
$h\ge 2$ its maximum degree is $d+1$, and $T_2(d)$ is Galvin's $T_{d,d,1}$.

- **Theorem 2.1.** For every d ≥ 11 there is h₀(d) such that for every h ≥ h₀ the sequence of $T_h(d)$ fails
  log-concavity at a rank $k_h$, $i_{k_h}^2 < i_{k_h-1}\,i_{k_h+1}$, with $k_h/\alpha(T_h(d))\to\theta_d$. Here $\theta_d$ is explicit:
  with $r_d$ the root of $(1-r)(1+r)^d=1$ in $((d-1)/(d+1),1)$, $p=r/(1+r)$ and $q=p/(1+p)$,
  $\theta_d = \bigl(r+(1-r)q+q/(d-1)\bigr)/\bigl(1+d/(d^2-1)\bigr)$. For d = 11, θ₁₁ = 0.946260885…; for d = 31,
  θ₃₁ = 0.979482004…. Moreover $k_h$ is within $O((dp)^h)=o(\alpha)$ of the hard-core mean at activity $\lambda_d=r/(1-r)$.
- **Corollary 2.2.** Galvin's Question 3.1 has a positive answer with any c < 1 − θ₁₁ = 0.0537…, and the endpoint of
  Fang, Lu, Nevo, Yao and Zheng satisfies $17/25\le b_{\mathrm{lc}}\le\theta_{11}<0.9463$, also for the endpoint defined with trees.
- **Proof status.** For d ≥ 31 the proof is short and by hand. For 11 ≤ d ≤ 30 one inequality per d (criterion
  $(C_{d,k})$ at depth k ∈ {3, 4, 5}) is certified by a computer-assisted calculation in ball arithmetic, with certified
  relative margins of at least 0.12 and discarded probability mass below 10⁻²⁸.
- **Scope.** The failures lie above 2α/3, where the sequence of every forest decreases; they are consistent with
  unimodality and with Levit's barrier log-concavity. h₀ is not effective. $\theta_d$ is where the proof locates failures,
  not the lowest failure ratio of the family.

## Technical account

**The special activity.** Weight each independent set I by $\lambda^{|I|}$ (the hard-core model). Multiplying $i_k$ by $\lambda^k$ does
not change the sign of $i_k^2-i_{k-1}i_{k+1}$, so it is enough to find a dip in the distribution of the random size
$X=|I|$. At the activity $\lambda_d$, which is roughly $2^d$ (about 2.0 × 10³ for d = 11 and 2.1 × 10⁹ for d = 31), every
vertex of $T_h(d)$ has the same occupation odds r, whatever the height (Lemma 3.1). The occupied vertices then form a
broadcast process down the tree: a child of an occupied vertex is vacant; a child of a vacant vertex is occupied with
probability p.

**Separated clusters.** The number $N_k$ of occupied vertices at depth k shifts the expected size by an amount that
grows like $(dp)^h$, while the spread around each shifted value is a smaller multiple of the same quantity
(Lemmas 3.2-3.4). Because (dp)² > d at this activity, the variance of the size is far larger than the number of
vertices, which is the opposite of the bounded-activity regime used in the log-concavity proofs of Fang et al. and
Levit. So the law of X splits into separated humps indexed by $N_k$.

**From a dip to a failure.** Proposition 4.2 turns this into a criterion $(C_{d,k})$: three intervals A < B < C of
values of $N_k$, where the mass per unit length on A and C, after allowing for the spread, beats the mass per unit length
on B. Then X has a dip between two humps, and a positive sequence with a dip cannot be log-concave. The dip lies within
$O((dp)^h)$ of the mean, and the mean is $\theta_d\alpha+o(\alpha)$.

**Verifying the criterion.** For d ≥ 31 the root state alone (k = 0) suffices, with intervals of length 1/2 and
rational bounds that can be checked by hand (Lemma 5.1: masses at least 0.22 on the outer intervals, below 0.214 on
the middle one). For 11 ≤ d ≤ 30 the law of $N_k$ at depth 3, 4 or 5 is computed in ball arithmetic from a rational
enclosure of $r_d$, with Hoeffding tails for the discarded mass, and the criterion is decided by rigorous ball
comparisons (Proposition 5.2, Table 3). In ordinary floating point the same computation passes for d = 10 at depth 7
and the law of $N_k$ has two humps for d = 8, 9, 10 and one hump for d ≤ 7; these are numerical observations only.

**Exact data for small trees.** Exact full scans with integer polynomial arithmetic (Table 4) show that the family
fails long before the theorem's threshold: the degree-12 tree $T_4(11)$, with 30,746 vertices and α = 15,983, fails at
49 consecutive sizes, from 94.3% to 94.6% of α; $T_3(31)$ fails at 66 sizes in 10 blocks. For h = 2 the trees are
Galvin's $T_{11,11,1}$ and $T_{31,31,1}$, which fail exactly at the rank he identified.

| Construction | Where log-concavity fails | Distance below α |
|---|---|---|
| Kadrawi-Levit (as described by Galvin) | rank α − 1 (and α − 2 in one example) | bounded |
| Galvin | about α(1 − 1/(16 log α)) | about α/(16 log α) |
| Bautista-Ramos; Bautista-Ramos, Guillén-Galván and Gómez-Salgado | within a bounded offset of α | bounded |
| Fan | rank α − k in trees with O(k² log k) vertices | o(α) |
| Yu | long runs; longest recorded: 17 failures at ranks α − 68 to α − 52 | small compared with α |
| Evidence Press diameter-four release | one block near the top | about 2.47 log m |
| **This release, d = 11** | **ranks near 0.946 α** | **about 0.054 α** |

## Evidence, assurance and limitations

- **What is proved.** Theorem 2.1 and Corollary 2.2 are written proofs. For d ≥ 31 every step can be checked by hand;
  for 11 ≤ d ≤ 30 one inequality per d is a computer-assisted certificate in ball arithmetic (20 certificates,
  shipped and replayed, with a negative control that must be rejected).
- **What is computed.** $\theta_d$ and Table 2 from a rational enclosure of $r_d$; exact recursion checks at rational
  activities; brute-force comparison on small trees; exact full scans of all failures for d = 31 up to height 3 and
  d = 11 up to height 4.
- **What is numerical only.** The statements about d ≤ 10 (Section 5.3) are floating point and are not proved.
- **Assurance.** Internal AI-assisted review only: a combined Claude review panel in five roles, one revision round
  with an extension (from maximum degree 32 down to 12), and a combined re-review and proof audit of the new proofs and
  the certificate code, followed by clean replays of every script by the lead, the auditor and the publisher. No
  Astra/Codex review ran for this release. This is not external peer review, independent reproduction or formal
  verification. Unrefereed candidate.
- **Limitations.** The failures are in the decreasing part of the sequence and do not bear on unimodality. "All
  sufficiently large h" is not effective. $b_{\mathrm{lc}}$ is only pinned to [0.68, 0.9463]. Whether the method reaches maximum
  degree 9 is open. The locations of the Kadrawi-Levit failures are taken from Galvin's account, as the paper says.

## Relationship to earlier work

This release is the "far from the top" companion of the Evidence Press release [*Log-concavity transitions in sums of
polynomial powers*](/releases/tree-log-concavity-diameter-four/) (DOI 10.5281/zenodo.24238469), which studied the shallowest trees that fail log-concavity and
found a single block of failures about 2.47 log m below the top. Here the trees are deep, and the failures move a
fixed fraction of α down the sequence.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Combinatorialists working on independence polynomials | Explicit trees and the bound $b_{\mathrm{lc}}\le 0.9463$ to test proof strategies built on local coefficient inequalities in the upper part of the sequence | The failures do not touch unimodality; the height threshold is not explicit |
| Researchers on the hard-core model and broadcast processes on trees | A clean example in which one large activity produces separated clusters in the size distribution | The special activity is large; nothing is claimed at bounded activity |
| Authors of computer-assisted proofs | A compact ball-arithmetic certificate with a built-in negative control | Certified only for 11 ≤ d ≤ 30; smaller d is numerical |

## Why the problem matters

Log-concavity was the natural route to the unimodality question for trees, and many proofs of log-concavity-type
statements work by local inequalities between neighbouring coefficients. Knowing where such inequalities must fail
limits what those proofs can achieve. Before this release every known failure sat within a vanishing fraction of the
top, which left open that log-concavity might hold everywhere except at the very end. That possibility is now ruled
out: in the upper part of the sequence, log-concavity can fail a fixed fraction below the top.

## How to inspect or reproduce the recorded checks

The package runs with Python and pinned packages (mpmath, python-flint; NumPy and SciPy only for the floating-point
exploration). From the package root:

```sh
uv run --python 3.12 python3 -I -B -O code/verify_tree.py --out out_verify_tree.json
uv run --python 3.12 --with mpmath==1.3.0 python3 -I -B -O code/constants.py --out out_constants.json
uv run --python 3.12 --with python-flint==0.7.1 python3 -I -B -O code/certify_degree.py data/certificates.json --negative-control --out out_certify.json
uv run --python 3.12 --with python-flint==0.7.1 python3 -I -B code/full_scan.py 11 4 out_d11_h4.json
```

The first prints ALL CHECKS PASSED after about half a minute; the third prints ALL CERTIFICATES PASSED 20 after about
three and a half minutes and confirms that the negative control is rejected. Every check exits with an error on
failure, also under `python -O`. GitHub CI reruns all exact checks on every push and compares them with the shipped
outputs. This is producer replay, not independent reproduction.

## The most valuable next projects

1. Narrow the cut-off $b_{\mathrm{lc}}$, now known to lie between 0.68 and 0.9463.
2. Certify the criterion for d = 8, 9, 10, as the floating-point numerics suggest is possible, or find a different
   gadget that produces separated clusters at a smaller activity.
3. Find the lowest failure ratio of the family over all ranks; exact data already show failures below $\theta_d\alpha$.
4. Describe how many failures these trees have and how the blocks are arranged.

## What is in the evidence package

| Item | What it contains |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (12 pages) |
| `code/verify_tree.py` | Exact checks of the hand-proof constants, the recursions, brute-force comparisons and the d = 31 data, with three negative controls |
| `code/constants.py` | $\theta_d$ and Table 2 from a rational enclosure of $r_d$ |
| `code/certify_degree.py`, `data/certificates.json` | The 20 ball-arithmetic certificates for 11 ≤ d ≤ 30 |
| `code/full_scan.py` | Exact full scans of all failures (Table 4) |
| `code/numerics_small_d.py` | Floating-point exploration for d ≤ 10 (not a proof) |
| `results/` | Recorded outputs of every script |
| `README.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`, `REVIEW_SUMMARY.md`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`, `CITATION.cff`, `LICENSE.md`, `MANIFEST.sha256` | Plain-English guide, claim map, prior-art and limitation records, review summary, replay record, environment, bibliography, citation, licences and checksums |

## Credits

Galvin posed Question 3.1 and identified the failure rank of his trees $T_{d,d,1}$, which are the height-two members
of this family. Fang, Lu, Nevo, Yao and Zheng proved log-concavity up to 68% of α for large forests and defined the
endpoint $b_{\mathrm{lc}}$. Kadrawi and Levit found the first non-log-concave trees; Bautista-Ramos, Guillén-Galván and
Gómez-Salgado, Fan and Yu built further families; the broadcast description of the hard-core
model on regular trees is classical (Restrepo, Štefankovič, Vera, Vigoda and Yang). Levit extended the log-concave
range and proved barrier log-concavity, and Li, Vallier and Zhang give a proof of unimodality for all forests; both
are cited for scope.

Author: Anonymous. Text and data CC0-1.0; code MIT.
