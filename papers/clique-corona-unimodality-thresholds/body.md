## Summary

Take a network. An *independent set* is a group of nodes no two of which are linked. Count the independent sets of
each size and you get numbers $s_0, s_1, s_2, \dots$: the coefficients of the network's *independence polynomial*,
known to physicists as the partition function of the hard-core gas.

A *clique corona* gives every node of an $n$-node base network its own private "club" of $p$ extra nodes, all linked to
each other and to their owner. Picture $n$ houses, each with its own fenced garden of $p$ plots: you may use at most
one spot per house-and-garden.

Do the counts rise and then fall (*unimodal*), or even rise and fall smoothly (*log-concave*: each count squared is at
least the product of its two neighbours)? Levit and Mandrescu conjectured that $p = 1$ always gives unimodal counts.
Baker (2026) announced a 4,074-vertex counterexample. For large $p$ the counts are known to behave. Hoang, Levit,
Mandrescu and Pham proved unimodality once $p \ge 2$ and $(p+1)(p+2) \ge n+1$, so $p$ about $\sqrt n$, and
log-concavity once $p \ge n^2/(4(n+1))$, so $p$ about $n/4$, and asked which conditions guarantee these properties.
**So how large must the private cliques be?**

> **Private cliques of size about the cube root of n force a single peak, and that is sharp.**

- **Unimodality needs cliques of order $n^{1/3}$.** Every clique corona is unimodal if $4p(p+1)^2 \ge n$. Some base
  fails whenever $n \ge 2^{20} p(p+1)^2$.
- **Log-concavity needs cliques of order $n^{1/2}$.** Every clique corona is log-concave if
  $16p(p+1)(n+1) \ge n^2$. Some base fails whenever $n \ge 2^{22} p^2$.
- **One scale explains both.** When sets are weighted by an activity $z$ per element, the critical base size is
  $H = p^2(1+pz)^2/(pz)$. At $z = 1$ this is $p(p+1)^2$, the cube-root scale; its smallest value, $4p^2$ at
  $z = 1/p$, gives the square-root scale for log-concavity.
- **Peaks.** There are at most about $pn/(2H)$ peaks, and for each fixed $p$ the number of well-separated peaks is
  unbounded.
- **A smaller counterexample.** Exact computer checks give a 1,968-node base whose leaf corona (3,936 vertices) is not
  unimodal, slightly smaller than Baker's example.

**The idea.** The count of size $k$ is a binomial factor times an average over random $k$-sets of base nodes. That
average curves upward only a little (a new bound on its second differences), so the curvature of the binomial factor
wins wherever it matters. For the counterexamples, join two networks made of disjoint cliques whose partition functions
are equal but whose typical independent sets have different sizes. The counts then become a mixture of two bell
curves, and two well-separated bell curves of equal weight leave a dip between them.

## Summary for specialists

Write $G \circ K_p$ for the clique corona of an $n$-vertex base $G$, $s_k$ for its independent-set counts, and
$(s_k z^k)$ for the *tilted sequence* at activity $z > 0$. Put $r = pz$, $b = r/(1+r)$, $h = 1 - b$ and
$H(p,z) = p^2/(bh) = p^2(1+pz)^2/(pz)$. Let $U(n)$ and $L(n)$ be the least $P$ such that $G \circ K_p$ is unimodal
(respectively log-concave) for every $p \ge P$ and every $n$-vertex base.

- **Theorem 1.** If $n \le (1+1/p)H(p,z)$, every tilted sequence is unimodal. If $n \ge 2^{20} H(p,z)$, some connected
  cograph of order $n$ gives a tilted sequence that is not unimodal.
- **Corollary 2.** Unimodal for every base if $n \le 4p(p+1)^2$; log-concave for every base if
  $n^2 \le 16p(p+1)(n+1)$ (in particular if $n \le 16p^2$); connected cograph counterexamples once
  $n \ge 2^{20} p(p+1)^2$ and $n \ge 2^{22} p^2$. Hence, for $n \ge 2^{22}$,
  $(n/2^{22})^{1/3} < U(n) \le \lceil (n/4)^{1/3} \rceil$ and $(n/2^{22})^{1/2} < L(n) \le \lceil \sqrt n/4 \rceil$.
- **Lemma 7 (new ingredient).** For any hereditary family, the averages $F_k$ over $k$-sets satisfy
  $F_k F_{k+2}/F_{k+1}^2 \le 1 + 1/(4p(p+1))$.
- **Proposition 3.** Every strict local maximum of the tilted sequence lies in an open interval of length
  $(n+1)bh/p + 1$, so there are at most $p(n+1)/(2H) + 3/2$ strict local maxima.
- **Corollary 4.** For every fixed $p$ and $\ell \ge 2$, connected cograph bases give $\ell$ local maxima separated by
  coefficients smaller by a factor $e^{-cn}$.

The earlier sufficient conditions are those of Hoang, Levit, Mandrescu and Pham: $(p+1)(p+2) \ge n+1$ for $p \ge 2$
(unimodality) and $p \ge n^2/(4(n+1))$ (log-concavity). This answers the extremal clique-corona case of their
Problem 4.1.

## Technical account

**Averaging identity.** An independent set of $G \circ K_p$ of size $k$ is fixed by the set $T$ of $k$ fibres it
meets, the part $S \subseteq T$ where it uses base vertices ($S$ independent in $G$) and a clique vertex in each other
fibre. Hence $s_k = \binom{n}{k} p^k F_k$, where $F_k$ averages $f(T) = \sum_{S \subseteq T \text{ independent}} p^{-|S|}$
over $k$-subsets $T$.

**Upper bound.** Choosing a random $k$-set and two further vertices in order, the increment and the mixed second
difference of $f$ are weights of sets containing the new vertices; deleting a vertex maps them injectively, dividing
the weight by $p$. This gives $0 \le F_{k+1} - F_k \le F_k/p$ and a second difference at most $1/p$ times the first,
so $F_k F_{k+2}/F_{k+1}^2 \le 1 + 1/(4p(p+1))$. The binomial factor has curvature $1 + (n+1)/(j(n-j))$, so
$s_j^2 \ge s_{j-1}s_{j+1}$ whenever $j(n-j) \le 4p(p+1)(n+1)$. The first-difference bounds pin the ratios of the
tilted sequence above 1 up to $b(n+1)$ and below 1 beyond a slightly larger point; in between, the local
log-concavity keeps the ratios decreasing. This gives Theorem 1(i), the peak window and the sufficient conditions of
Corollary 2. At $z = 1$ the first-difference bound is Theorem 4.2(iii) of Hoang, Levit, Mandrescu and Pham, and the
monotonicity of $F_k$ is the standard inequality for $\mathbf{W}_p$ graphs; the second-difference bound is new.

**Lower bound.** By the corona formula, a clique $K_d$ of the base becomes the linear factor $1 + (p+d)x$. The base is
a join of two disjoint unions of cliques (plus one clique to fix the order), so the corona polynomial is a sum of two
products of linear factors, minus a negligible correction. Each product is the law of a sum of independent Bernoulli
variables. Clique sizes are chosen so that the two products have the same value at activity $z$ but means that differ
by more than twelve standard deviations once $n \ge 2^{20} H$. Chebyshev's inequality on three windows then exhibits
a dip. Since a positive sequence is log-concave exactly when all its tilts are unimodal, the case $z = 1/p$ gives the
log-concavity counterexamples. This is the mechanism of Baker's example (isolated vertices joined to a union of
cliques), made quantitative; with $\ell$ parts of equal weight it gives $\ell$ separated peaks.

**Exact checks.** For $p = 2$ the base $6144K_3 \vee 3072K_9$ (46,080 vertices; corona 138,240 vertices) has strict
maxima exactly at 31,500 and 31,733, a strict minimum at 31,616 and no equal neighbours. A screened family of joins
gives witnesses at $z = 1$: $p = 1$, base 1,968 ($n/H = 492$); $p = 2$, base 6,623 ($n/H \approx 368$); $p = 3$, base
15,184 ($n/H \approx 316$). Baker's base of order 2,037 is reproduced with its valley at 1,095. All 3,297 labelled
small cases (one to five vertices, $p = 1, 2, 3$) satisfy the averaging identity and Lemma 7 exactly.

## Evidence, assurance and limitations

- **Proofs.** All threshold, window and peak results rest on written proofs (Sections 2–5).
- **Computation.** `code/verify.py` uses only integers and fractions and the Python standard library, and reproduces
  every number in Section 6 and the constants of Section 4. It stops with exit status 1 if any check fails, also under
  `python -O`; a negative control (a false expected valley) makes it fail.
- **Assurance.** Internal AI-assisted review only: a Claude review panel in five roles, the lead's proof audit, one
  revision round with extensions, and a verification re-review with a proof audit of the new proofs; clean replays.
  No Astra/Codex review took place. This is not external peer review, independent reproduction or formal
  verification.
- **Limits.** The constants are far from tight: the proved range for the critical ratio $n/H$ runs from about 1 to
  $2^{20}$, while computations show failures near 300 to 510 $H$ at $z = 1$. The witness table comes from a screened,
  non-exhaustive family, so the least failing size is open. The peak count is open between about $n^{1/4}/p$
  (heuristic) and $n/p^2$. Only equal clique sizes are treated. Baker's example is a non-archival public post,
  credited and reproduced exactly but used in no proof. Unrefereed candidate.

## Relationship to earlier work

Hoang, Levit, Mandrescu and Pham proved the sufficient conditions sharpened here and posed the question (their
Problem 4.1); their Theorem 4.2(iii) ratio bounds are recovered as the first-difference part of Lemma 7. Baker found
the first counterexample for $p = 1$, with the same join-of-clique-unions device used here for the lower bound. Levit
and Mandrescu's survey states the leaf-corona conjecture and the corona formula. For fixed bases more is known: a
log-concave base gives log-concave coronas for every $p$ (Zhu), and forest bases give strictly log-concave coronas
(Levit). Cutler and Pebody, and the Metriq PRISM preprint, show much freer behaviour when the order of a well-covered
graph is not tied to its independence number. Related Evidence Press releases:
[*Which numbers are independence roots?*](/releases/which-numbers-are-independence-roots/) (independence polynomials,
a different question) and
[*Log-concavity transitions in sums of polynomial powers*](/releases/tree-log-concavity-diameter-four/)
(log-concavity of sums of polynomial powers, the same "sum of two products" mechanism).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on graph polynomials and well-covered graphs | Know at once how large uniform private cliques must be before every clique corona has unimodal or log-concave counts | Constants are far from tight |
| Researchers on hard-core models and mixtures | A clean example of two equal-weight phases producing a dip, with an explicit critical scale | Only equal clique sizes |
| Conjecture and software testing | Exact witness graphs (bases of 1,968, 6,623 and 15,184 vertices) as test cases | Not claimed minimal |

## Why the problem matters

Whether counting sequences have a single peak is a basic question about the shape of combinatorial distributions.
Well-covered graphs, and clique coronas in particular, were thought to be among the best-behaved cases. Knowing
exactly how large the private cliques must be, and that unimodality and log-concavity switch on at different scales,
settles the worst case and shows which mechanism (two competing families of equal weight) is responsible when it
fails.

## How to inspect or reproduce the recorded checks

With Python 3 (tested with CPython 3.12 and 3.14) and no extra packages, from the archive root:
`python3 -I -B -O code/verify.py --output results/verification.json`. It exits 0 with the final line
`PASS (0 failures)`. Compare the output with the shipped `results/verification.json` using
`tools/compare_outputs.py`, which excludes interpreter, environment and timing fields (verify.py writes none) and
requires everything else to match exactly. GitHub CI on Linux with Python 3.12 reruns the script, the comparison and
the negative controls on every push. `code/screen.py` (numpy, scipy) re-finds the witnesses; `code/figure.py`
(matplotlib) redraws the figure.

## The most valuable next projects

1. **The constants.** Determine the limits of $U(n)/n^{1/3}$ and $L(n)/n^{1/2}$, or at least the critical ratio
   $n/H$; the proved gap is between about 1 and $2^{20}$, the observed failures near 300 to 510.
2. **The least failing base.** Find the least base order at which unimodality fails for each $p$, starting with leaf
   coronas.
3. **Peaks.** Determine the maximum number of peaks of a clique corona sequence.
4. **Unequal cliques.** Extend the thresholds to private cliques of different sizes and to other subclasses of
   $\mathbf{W}_p$ graphs.

## What is in the evidence package

The paper (LaTeX source, figure and PDF, 11 pages); `code/verify.py` (exact checks, standard library only) and its
output `results/verification.json`; `code/screen.py` and `code/figure.py` (optional, versions pinned in
`requirements.txt`); `tools/compare_outputs.py`; `refs.bib`; `AI_INDEX.md`; `PRIOR_ART.md`; `RESEARCH_GATES.json`;
`REVIEW_SUMMARY.md`; `REPLAY_RECEIPT.md` and `ENVIRONMENT.txt`; `CITATION.cff`; `LICENSE.md`; `MANIFEST.sha256`; and
the CI workflow.
