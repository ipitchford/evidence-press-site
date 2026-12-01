## Summary

Take a network and write down how far apart every pair of nodes is, counting hops along the shortest route. Now
imagine a walker who jumps from node to node, but who prefers far-away nodes: the chance of jumping to a node is
proportional to its distance. Call this the **distance walk**. How quickly it forgets where it started is measured by
a single number, the **spectral gap** of the *normalised distance Laplacian*. The gap lies between 0 and 2; a larger
gap means faster mixing, or better "expansion".

For an ordinary random walk the gap can be made as small as you like by choosing a badly connected network. For the
distance walk it cannot: Byrne, Johnston, Schildkraut and Tait proved that the gap is at least about 0.478 on every
connected network, at least 2/3 on the symmetric networks built from abelian groups (Cayley graphs), and above 0.718
when the group has odd size. Kumar and Patra later proved 2/3 for every network. The open questions are how small the
gap can be and what makes it large. Byrne and co-authors asked in particular whether groups whose size avoids all
small primes have gaps tending to one.

This release answers that question: **no. Excluding small primes gets the gap only to 0.7828, never to one.** The
worst gap rises in a staircase as more primes are excluded (3/4 for odd sizes, 0.7753 when 2 and 3 are excluded)
and settles at the exact limit 0.7828. Simple circulant networks of prime size, in which every node is at most two
hops from every other, already come within any margin of the limit. Along the way the paper computes the exact
minimum gap on every abelian group, with a network that attains it.

The results concern symmetric networks built from groups, not arbitrary networks.

## Summary for specialists

For a connected graph with distance matrix D and transmissions T, Reinhart's normalised distance Laplacian is
D^L = T^(−1/2)(T − D)T^(−1/2), and ∂₂ is its second-smallest eigenvalue. On a Cayley graph (or any left-invariant
metric with length function L on a finite group G) D^L = I − P with P = D/τ, τ = Σ L(x). A linear character χ of order
q is an eigenvector of P with eigenvalue (multiplier) b(χ) = τ⁻¹ Σ L(x) Re χ(x).

- **Sharp per-character bound (Theorem 4.1, Lemma 4.2).** b(χ) ≤ c_q, where c_q is the root of
  Σⱼ (cos(2πj/q) − c_q)₊ = q c_q, with closed form c_q = max_k sin((2k+1)π/q) / ((q+2k+1) sin(π/q)). This is the exact
  supremum over finite abelian groups and invariant metrics, approached by diameter-two Cayley graphs on Z/q × Z/h.
  Moreover c − K/q² ≤ c_q ≤ c/sinc(π/q) for every q, where c = (1 + v²)^(−1/2) = 0.2172…, tan v = v, v ∈ (π, 3π/2).
  At order two this recovers BJST's Lemma 4.3(a); for larger orders it sharpens their Lemma 4.3(b).
- **The arithmetic infimum (Corollary 4.3, Table 1).** Over abelian Cayley graphs (or invariant metrics) whose
  order has no prime factor below P₀, inf ∂₂ = 1 − sup c_q over the orders q whose prime factors are all at least P₀:

  | P₀ | maximising q | inf ∂₂ |
  |---|---|---|
  | 2 | 2 | 2/3 |
  | 3 | 3 | 3/4 |
  | 5, 7 | 7 | 0.7753020396 |
  | 11 | 11 | 0.7804164318 |
  | 13, 17 | 17 | 0.7818983748 |
  | 19 to 31 | 31 | 0.7825233011 |
  | → ∞ | | 1 − c = 0.7827663718 |

  The infimum never exceeds 1 − c and is strictly below it for every P₀ ≤ 31. Prime cyclic groups with circulants of
  diameter two attain the limit as q → ∞.
- **Every fixed abelian group (Theorems 5.3 and 6.1).** At odd order, the largest multiplier of a character of order
  q with kernel of size h is d_{q,h} = max_k (D_k − 2η)/(q + 2k + 1 − 2η), D_k = sin((2k+1)π/q)/sin(π/q), η = 1/h,
  attained by a Cayley graph; the minimum gap of the group is 1 − max d_{q,|G|/q} over divisors q > 1 of the exponent.
  At even order N the minimum is 2N/(3N − 4), and the balanced complete bipartite graph K_{h,h} is the only extremal
  Cayley graph. This is the restriction to abelian Cayley graphs of Kumar and Patra's Conjecture 1.4(i); their
  Theorem 1.3 does not imply it.
- **General finite groups (Theorem 7.1).** Linear characters still obey b(χ) ≤ c_q, and eigenvalues on irreducible
  representations of dimension m ≥ 2 satisfy |λ| ≤ m^(−1/2) (the Sarnak–Xue multiplicity argument as used by
  Gowers). So the large-prime limit is unchanged, and on quasirandom groups such as PSL₂(p) every nontrivial eigenvalue
  of I − P lies within m^(−1/2) of one, for every invariant metric.

## Technical account

**Characters diagonalise the walk.** On an abelian group the characters form an eigenbasis of P, so
∂₂ = 1 − max over nontrivial χ of b(χ) (Lemma 2.1, after BJST Lemma 2.4). A character of order q factors through
Z/qZ; averaging L over its q fibres (cosets of the kernel) gives a function H on the cycle Z/qZ that is subadditive,
H(i + j) ≤ H(i) + H(j), because products of uniform points of two fibres are uniform on the sum fibre. The multiplier
is the normalised Fourier coefficient Σ H(j) cos(2πj/q) / Σ H(j).

**The key inequality (Lemma 3.3).** Shift the cosine down by c_q, so that its positive part has half the mass of its
negative part. If two points drawn from the negative part can be coupled so that their sum follows the positive part,
then the triangle inequality, averaged over the coupling, bounds the Fourier coefficient by c_q. Both parts are
mixtures of uniform distributions on centred intervals (their layer-cake decompositions), and the required coupling
reduces to one for discrete uniform laws: U and V uniform on {−S, …, S} with U + V uniform on {−R, …, R}, possible
exactly when R ≤ 2S (Lemma 3.1, from Perchet, Rigollet and Le Gouic's Propositions 4 and 15; 496 exact rational
certificates in `check_mixability.py`). At odd orders a self-contained punctured coupling replaces it (Lemma 5.1,
Remark 5.2).

**Sharpness and the constant.** The extremal metrics take only the values 1 and 2, so they are distances of
diameter-two Cayley graphs: the generators are the residues where the shifted cosine is negative
(Theorem 4.1). The closed form of c_q comes from evaluating at centred intervals; writing the k-th term as
F(t_k)/sinc(π/q) with F(t) = sin t/(π + t) gives c_q ≤ c/sinc(π/q) for every q, where max F = c, and Taylor's theorem
gives c_q ≥ c − O(q⁻²) (Lemma 4.2). The values of c_q oscillate about c: c_q > c for q = 7, 11, 17, 31 and c_q < c for
q = 5, 13, 19, 23, which produces the staircase of Table 1.

**Fixed groups.** With a kernel of finite size h the identity contributes a "puncture" of weight η = 1/h, which
changes the shifted cosine's equation to (2.3) and gives d_{q,h} (Theorem 5.3, closed form (5.1)). For order-two
characters an averaging argument over the nontrivial coset gives (h − 2)/(3h − 2), hence the even-order minimum
2N/(3N − 4); characters of higher order cannot reach this value, and the equality case of the averaging step shows that only
K_{h,h} attains it among connected Cayley graphs (Theorem 6.1).

**Nonabelian groups.** P commutes with translations, so each eigenspace is a representation. Linear characters give
b(χ) ≤ c_q as before; averaging the triangle inequality gives L ≤ 2τ/N, hence tr(P²) ≤ 2, and an eigenspace that
contains an m-dimensional irreducible has m λ² ≤ 1. Frobenius divisibility (Etingof et al., Theorem 4.16) makes every
nonlinear irreducible at least p(G)-dimensional, so the limit 1 − c survives (Theorem 7.1).

## Evidence, assurance and limitations

- **Proof status.** Written proofs. Six scripts check the constants to 40 digits (including every numerical
  inequality used in the proofs and Table 1), the discrete coupling in exact rational arithmetic (496 cases), the value
  of c_q by linear programming for 2 ≤ q ≤ 80 with 236 extremal-graph checks, the odd-order coupling (1275 exact cases)
  and 49 fixed-kernel linear programmes with graph witnesses, and every connected Cayley graph on 16 odd-order groups
  (including the nonabelian groups of orders 21 and 27) and 20 even-order groups: 59,896 generating sets. The
  computations are checks; no proof depends on them.
- **Assurance.** Internal AI-assisted review only: a combined Claude review in five roles (editor, proof rigour,
  domain and literature, perspective, devil's advocate), a clean replay, one revision round with extensions, a
  re-review with a proof audit of every new and rewritten proof, and a lead proof audit. None found a mathematical
  error. All seven cited sources were obtained and read. No Astra/Codex review ran. This is not peer review,
  independent reproduction or formal verification.
- **Replay.** The publisher reran all six scripts from a fresh copy under `python -O`: every output byte-identical,
  and a tightened inequality in `check_constants.py` makes it fail. GitHub CI on Linux reruns them with exact
  comparison of the exact outputs and declared tolerances for floating-point diagnostics.
- **Limitations.** The results cover Cayley graphs and translation-invariant metrics, not arbitrary networks; the
  full Kumar–Patra conjecture for all graphs remains open. For characters of even order the exact per-character value
  is a conjecture supported by linear programming, with two small exceptions, (q, h) = (4, 1) and (8, 1); it does not
  affect any per-group minimum. Sharp constants for higher-dimensional representations of nonabelian groups are open.
  The results concern the second-smallest eigenvalue only. The literature search had limited scope.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Spectral graph theorists | Exact minimum distance-Laplacian gap on every abelian group, the sharp large-prime limit 0.7828 and a proved case of the Kumar–Patra conjecture, as benchmarks | Cayley graphs and invariant metrics only |
| Researchers in harmonic analysis on finite groups | A sharp bound for Fourier coefficients of subadditive functions on a cycle, by an explicit coupling | Sharp constants for nonlinear representations remain open |
| Researchers on distance matrices and expansion | A reusable coupling method for distance-matrix eigenvalues, and quasirandom groups as families with gap tending to one | Only the second-smallest eigenvalue is treated |

## Why the problem matters

Distance matrices are a classical object in graph theory, and the normalised distance Laplacian turns them into a
walk whose gap measures expansion in the same way as for ordinary graphs. Because the distance walk can always jump
far, its gap is bounded below by a constant, so the natural questions are about the exact constants and the
structures that achieve them. The answer here shows that arithmetic alone (avoiding small primes) is not enough to
make a symmetric network a near-perfect expander for this walk: small linear symmetries hold the gap below 0.7828,
while groups with no small representations of any kind push it to one.

## How to inspect or reproduce the recorded checks

From the root of the package (about three minutes in all):

```
W() { uv run --python 3.12 --with mpmath==1.3.0 --with numpy==2.3.5 --with scipy==1.17.0 python3 -I -B -O "$@"; }
W code/check_constants.py --output results/constants.json
W code/check_mixability.py --output results/mixability.json
W code/verify.py
W code/verify_odd.py
W code/verify_cayley.py
W code/verify_even_characters.py --output results/even_characters.json
```

Expected: every script exits 0; `constants.json` and `mixability.json` match byte for byte; the "max error" lines of
the linear-programming and enumeration logs are floating-point diagnostics (about 1e-16) checked inside the scripts
against tolerances of 1e-9 and 1e-12. Table 1 of the paper is printed by `check_constants.py`.

## The most valuable next projects

1. Prove the even-order conjecture (the per-character value for even q ≥ 4, with the two exceptions), which needs a
   coupling centred at an integer site.
2. Find the sharp constants for individual higher-dimensional representations of nonabelian groups.
3. Decide whether the abelian minima remain the minima among all vertex-transitive graphs of the same order, a step
   towards the full Kumar–Patra conjecture.
4. Decide whether groups with low-dimensional nonlinear representations, but no nontrivial linear characters, can
   have gaps bounded away from one.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (13 pages, bibliography inline, AI-use statement in Section 9) |
| `code/check_constants.py`, `results/constants.json` | 40-digit constants, closed forms, every numerical inequality, Table 1, odd-group minima |
| `code/check_mixability.py`, `results/mixability.json` | Exact rational certificates of the discrete coupling |
| `code/verify.py`, `code/verify_odd.py`, `results/verify*.txt` | Linear programmes and extremal-graph checks |
| `code/verify_cayley.py`, `results/verify_cayley.txt` | Exhaustive Cayley-graph enumeration on 36 groups |
| `code/verify_even_characters.py`, `results/even_characters.json` | Linear programmes behind the even-order conjecture |
| `README.md`, `AI_INDEX.md` | Plain-English overview; machine-oriented map of claims and evidence |
| `RESEARCH_GATES.json`, `REVIEW_SUMMARY.md` | Prior-art and limitation records; public summary of the internal review |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `MANIFEST.sha256` | Release replay, environment and file hashes |
| `refs.bib`, `CITATION.cff`, `LICENSE.md` | Bibliography, citation metadata, licences (text CC0-1.0, code MIT) |

## Credits

Byrne, Johnston, Schildkraut and Tait posed the family question answered here; their Lemma 4.3 is recovered at order
two and sharpened for larger orders. Kumar and Patra proved the bound 2/3 for all graphs (their Theorem 1.3); the
even-order result is the abelian Cayley restriction of their Conjecture 1.4(i). The discrete coupling is due to
Perchet, Rigollet and Le Gouic and is not needed at odd orders (Remark 5.2).

A related Evidence Press release, [The sharp upper edge of the normalised distance Laplacian](https://evidencepress.org/releases/normalised-distance-laplacian-upper-edge/), studies the same operator from the other end: how close its largest eigenvalue can get to two over all graphs.
