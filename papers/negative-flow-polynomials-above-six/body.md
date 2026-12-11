## Summary

**The picture.** Take a network of junctions and links. Send a nonzero amount along every link so that nothing piles up at any junction: what flows in equals what flows out. Count the amounts "clock-style", on a clock with q hours, so that q o'clock wraps round to zero. The number of ways to do this turns out to be a polynomial in q, called the *flow polynomial* of the network. It makes sense for every real number q, not only whole numbers.

**The question.** A classical theorem of Seymour (1981) implies that the flow polynomial is positive at q = 6, 7, 8 and every larger whole number, as long as no single link holds the network together (no *bridge*). In 2013 the physicists Jacobsen and Salas conjectured more: that it is positive at every real number q from six upwards. Dong's 2019 survey of real roots of flow polynomials lists this as Conjecture 7.5, and asks whether any finite bound works at all (Conjecture 7.6).

**What this release shows.**

> **The Jacobsen–Salas conjecture is false.** At q = 6.01 some network in which every junction meets three links, with at most 3,816 junctions, no short loops and no small cut separating two cycles, has a negative flow polynomial. The same holds at q = 6.05 with at most 5,216 junctions.

- **Found without being written down.** The proof adds up the flow polynomials of an astronomically large but precisely described family of networks. The sum collapses to a recurrence on integer partitions with about 75,000 states. Exact integer arithmetic shows that the total is negative, so at least one member of the family is negative. An argument about a smallest negative network then supplies the structure. No specific network is named: there is no explicit witness graph, and the certificate proves existence.
- **Roots crowd together.** Near any value above 2 where some network is negative, real roots of flow polynomials are dense, and so are zeros of the related Potts (random-cluster) partition function in the region v < −q.
- **The sign is hard to compute.** At such values, deciding the sign of these polynomials is #P-hard, as hard as the hardest counting problems.
- **A whole interval above four.** An exact computation for the generalised Petersen graph G(16,6) shows that its flow polynomial is negative between its two roots 4.0252… and 4.2331…, so the same density and hardness conclusions hold on that whole interval.

**What this does not claim.** No explicit network with a negative flow value above six is known. Whether real flow roots are bounded at all (Dong's Conjecture 7.6) remains open. Estimates in the paper suggesting that the construction reaches further as it grows are floating-point heuristics, not results. Seymour's theorem about whole numbers is untouched.

## Summary for specialists

For a graph $G=(V,E)$ the flow polynomial is

$$\Phi_G(q)=\sum_{A\subseteq E}(-1)^{|E|-|A|}q^{c(A)-|V|+|A|},$$

where $c(A)$ is the number of components of $(V,A)$. It is related to the random-cluster polynomial $Z_G(q,v)$ on the line $v=-q$.

- **Theorem 1.** There is a simple, connected, cubic, cyclically 4-edge-connected graph $G$ of girth at least 7 with at most 3,816 vertices and $\Phi_G(601/100)<0$. Each such graph has a real flow root in $(6, 6.01)$ and another below 7.
- **Theorem 2.** The same at $q=121/20$, with at most 5,216 vertices.
- **Theorem 3 (local density).** If $\Phi_H(q_0)<0$ for some graph $H$ and some $q_0>2$, then simple real flow roots of simple bridgeless graphs of any prescribed girth are dense near $q_0$, and zeros of $Z_G$ are dense in the region $v<-q$ near $q_0$.
- **Theorem 4 (slice dichotomy).** For real $q>2$, either $(-1)^{|E|}Z_G(q,v)>0$ for every graph and every $v<-q$, or the conclusions of Theorem 3 hold at $q$.
- **Corollary 5 (complexity).** For rational non-integer $q>2$ at which some graph is negative, and rational $v\le -q$, computing the sign of $Z_G(q,v)$ is #P-hard; this includes the sign of $\Phi_G(601/100)$ and $\Phi_G(121/20)$. The proof uses Lemma 2 of Goldberg and Jerrum (2014), cited and not reproved.
- **Theorem 6.** $\Phi_{G(16,6)}$ has exactly two real roots in $(4,\infty)$, in $(4.0252, 4.0253)$ and $(4.2331, 4.2332)$, and is negative between them; Theorems 3 and 5 therefore hold on that interval.
- **Proposition 14.** The certified sums stay negative for $|q-6.01|<10^{-400}$ and $|q-6.05|<10^{-530}$.

## Technical account

**An averaged construction.** Start from $N$ half-edges ("sockets"), one of them a distinguished hub. In each round, two new vertices are attached to the hub and to any ordinary socket, chosen with repetition. After $t$ rounds all sockets are paired, and every history is summed. Writing $\Phi_G$ as an average over independent uniform vertex colours (Lemma 7) and applying two averaging rules (Lemma 8), the sum over histories collapses to a recurrence (Proposition 9) whose state is the size of the hub's block together with the multiset of the other block sizes: an integer partition.

![One round of the construction: before, the hub at x and a chosen socket at y; after, new vertices r and s form a rung, the path x r s y, with the hub moved to r and the socket to s](/assets/figures/negative-flow-polynomials-above-six-round.png "Figure 1 of the paper. If the chosen socket is also at x, then y = x.")

**The certificate.** At $q=601/100$ the certificate uses $N=46$ and $t=1{,}900$ rounds, with 75,175 reachable states and 1,114,999 nonzero transfer entries; at $q=121/20$ it uses $N=48$ and $t=2{,}600$, with 105,558 states. A backward computation in scaled integers with a rigorous error recursion gives a value of 1,119 bits against an error bound of 872 bits at 6.01, negative, and 671 bits against 520 at 6.05. The sign only turns negative after about 1,850 rounds, and double-precision arithmetic gets it wrong at round 1,900, which is why exact arithmetic is used.

**From a negative sum to a structured graph.** A negative sum means some graph in the family is negative, but the family contains loops, bridges and disconnected graphs. Vertex splitting (Lemma 11) turns that graph into a cubic one of bounded size, and a smallest negative cubic graph is shown to be simple, cyclically 4-edge-connected and of girth greater than $q$ (Proposition 12). The vertex bounds are $14+2+3{,}800=3{,}816$ and $16+5{,}200=5{,}216$.

**Density and hardness.** Given one negative graph, a smallest negative graph and one edge deletion have opposite signs. This opposite-sign pair is the ingredient that Ok and Perrett (2018) identified as opening the region $q>4$, $v<-q$, and that Goldberg and Jerrum's Lemma 23 needs above four. Two-terminal gadgets and stretching then give density on both coordinate slices, and Lemma 2 of Goldberg and Jerrum gives #P-hardness.

![The exact flow polynomial of G(16,6), divided by 1,000, plotted for q from 3.98 to 4.28: it crosses zero at r1 near 4.025, stays negative, and crosses back at r2 near 4.233](/assets/figures/negative-flow-polynomials-above-six-petersen.png "Figure 2 of the paper. Exact polynomial; roots isolated by Sturm sequences in exact arithmetic.")

**The interval above four.** A frontier dynamic programme over set partitions evaluates $G(16,6)$ exactly at 18 integers and interpolates its degree-17 flow polynomial. Sturm sequences in exact rational arithmetic count its real roots: exactly two simple roots in $(4,\infty)$ and none in $(5,\infty)$. A scan of 65 generalised Petersen graphs $G(m,k)$ with $5\le m\le 26$ finds roots in $(4,8]$ only for $G(16,6)$.

## Evidence, assurance and limitations

**Evidence.** Each theorem has a written proof. The computer-assisted steps were checked three ways. The recurrence was checked against brute-force flow polynomials of 285,675 small graphs (105 cases with at most 10 sockets) and against a mechanically generated transfer at all 295 states with at most 16 sockets. Both large certificate integers, of 26,519 and 30,321 bits, were confirmed exactly by an independently written multi-modular recomputation: 896 and 1,040 distinct primes, all residues agreeing, with prime products exceeding the required bounds, so equality follows from the Chinese remainder theorem. The five large C++ computations were replayed once by the lead in a clean copy, byte for byte. At release, the quick checks were replayed from a fresh copy and every output matched the recorded files; a tampered residue was rejected.

**Assurance.** The research, proofs, computations and drafting were carried out with AI assistance. The work was internally checked: line-by-line rederivation, the independent code above, a five-role AI-assisted review of the draft and proof audits by a second AI system, with every objection and its disposition in `REVIEW.md`. It is **not peer reviewed** and **not formalised** in a proof assistant. The scripts check finite statements only; the general theorems rest on written proofs.

**Limitations.**

- There is no explicit witness graph above six; the certificate proves existence only.
- Whether real flow roots are bounded (Dong's Conjecture 7.6) is open.
- The eigenvalue estimates suggesting larger thresholds for more sockets (about 6.03 to 6.21 for 42 to 60 sockets) are floating-point heuristics, not results.
- The full C++ replay needs GMP and OpenMP and about 90 minutes; it was run once by the lead and is not part of continuous integration, which runs the quick checks.

## Relationship to earlier work

The conjecture is that of Jacobsen and Salas (2013, Conjecture 1.9), recorded as Conjecture 7.5 in Dong's survey (2019); Haggard, Pearce and Royle (2010) had found the roots of $G(16,6)$ near 4.025 and 4.233, and Jacobsen and Salas found real flow roots above five. The construction adapts a public, Lean-checked contribution on the Left to Solve platform credited to JoshuaHobbes, which answered Mohar's question about $q=11/2$ with a negative sum over a family of graphs; here every ordinary socket may be chosen at every round and all pairings are summed, and nothing in this release depends on that earlier computation. The density route was sketched by Ok and Perrett (2018). The hardness lemma is Lemma 2 of Goldberg and Jerrum (2014), who anticipated generalised Petersen graphs in this role (their Remark 24). Jackson (2003) supplies the girth criterion. Seymour's six-flow theorem (1981) for whole numbers is untouched. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Graph-polynomial researchers | Drop the bound at six | Existence only |
| Potts-model physicists | Zeros dense for v < −q | Near known negatives |
| Complexity theorists | Sign is #P-hard there | Non-integer rational q |

## Why the problem matters

Real roots of chromatic and flow polynomials have long marked where combinatorial counting changes character. The bound at six was the natural real-number extension of Seymour's theorem and a standing guide to where flow roots can lie. Removing it reopens the question of whether real flow roots are bounded at all, and the density and hardness results show that every negative value found becomes a whole neighbourhood of dense zeros and hard sign computation.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and only the standard library:

```sh
bash reproduce.sh quick
```

This takes about 3 to 4 minutes. It reruns both brute-force checks of the recurrence, the cross-checks of the recorded certificate integers, the Chinese-remainder verification of both exact integers, and the exact flow polynomial of G(16,6) with its Sturm root count. Every output is compared byte for byte with `evidence/`, and the run ends `ALL quick CHECKS PASSED`. If `python3` is not a working interpreter, set `PYTHON=<interpreter>`. `bash reproduce.sh full` also recompiles and reruns the C++ certificate computations and the multi-modular recomputation; it needs a C++17 compiler with OpenMP and GMP and about 90 minutes. GitHub CI reruns the quick checks on Linux.

## The most valuable next projects

- Find an explicit small graph with a negative flow value above six.
- Certify larger socket counts, which the heuristics suggest would push the threshold further.
- Decide whether the threshold is unbounded, that is, whether real flow roots are bounded at all.
- Build a proof-assistant version of the certificate and the reduction.

## What is in the evidence package

| File | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (19 pages) |
| `code/reproduce.sh` | The runner (`quick` or `full`) |
| `code/flow_certificate.cpp`, `code/flow_605.cpp` | Certified signs at 601/100 and 121/20 |
| `code/forward.cpp` | Exact forward computation of both integers |
| `code/modular_crt.cpp`, `code/crt_verify.py` | Independent multi-modular check |
| `code/brute_transfer.py`, `code/verify_small_flow.py` | Brute-force checks of the recurrence |
| `code/compare.py` | Consistency of recorded integers; Appendix A budgets |
| `code/petersen_sign.py`, `code/gp_scan.py` | Exact G(16,6) polynomial; Petersen scan |
| `code/eig.cpp`, `code/scout.cpp`, `code/eigen_table.sh` | Floating-point heuristics (not proofs) |
| `evidence/` | Recorded outputs |
| `README.md`, `VERIFICATION.md`, `REVIEW.md`, `AI_INDEX.md` | Guides and assurance records |
| `LICENSE.md`, `licences/`, `CITATION.cff`, `SHA256SUMS` | Licences, citation, digests |
