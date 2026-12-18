## Summary

**The problem.** Take a network, make two copies of it, one above the other, and join each point to its copy by a vertical link. Now let links fail at random. The bunkbed inequality says that a point is always at least as likely to stay connected to another point on its own floor as to that point's copy upstairs. It sounds obvious, it was believed for decades, and for ordinary random link failures it is false. The random-cluster model is a family of random networks indexed by a cluster weight q; q = 1 is ordinary percolation and q = 2 is the Ising model of magnetism. For which q the inequality holds for every network is an open problem posed by Ayyer, Linusson and Ravichandran.

**Who meets it.** Probabilists who rely on correlation inequalities in random-cluster and Potts models need to know where such comparisons can be trusted. People who search for counterexamples by computer need to know how large a counterexample must be, so that they know when a search is hopeless. Researchers on flow and chromatic polynomials meet the same objects as negative values and real roots of graph polynomials.

**What was known.** The inequality holds at q = 2 (Häggström). An [earlier Evidence Press release](https://doi.org/10.5281/zenodo.23063182) proved a transfer theorem: if some connected graph with all degrees even has a negative flow polynomial at q, then the bunkbed inequality fails at q. Using it, that release showed that the inequality fails just below and just above 2, up to 2.764. A [second release](https://doi.org/10.5281/zenodo.25091140) introduced a way of adding up flow polynomials over a huge family of graphs built one step at a time, and used it to find negative values above six.

**What this paper adds.** It adapts that method to graphs in which every vertex has four edges, which the transfer theorem can use. The result: the bunkbed inequality fails for every q from 2.75 to 3.8 except exactly 3, and at five further points up to 4.05, provided the earlier transfer theorem is correct. At q = 3 itself the flow polynomial counts something and can never be negative, so graphs that work close to 3 have to be finely balanced. The paper measures how large they must be. In graphs where no vertex has more than four edges, each factor of ten closer to 3 costs at least nearly one more vertex and at most about 19. The same holds near 2. The reason is an exact count: at q = 2 and q = 3 the sum of flow polynomials over the whole family is a single, simple power, which hides a competing negative effect exactly at the integer and lets it appear just beside it.

| Cluster weight q | Status |
|---|---|
| 2 | inequality holds (Häggström) |
| just below 2, and from just above 2 to 2.764 | fails (earlier release) |
| 2.75 to 3.8, except 3 | fails (this paper, via the earlier transfer theorem) |
| 3 | open; flow-polynomial methods cannot decide it |
| 3.9, 3.95, 3.99, 4.01, 4.05 | fails at these points (this paper); nothing certified in between |

**What is not claimed.** Nothing is proved at q = 3. No continuous range beyond 3.8 is certified. The size bounds concern the auxiliary graph with negative flow polynomial, not the much larger bunkbed network produced by the transfer, and the upper and lower constants differ by a factor of about 20. No explicit witness graph is written down. All bunkbed conclusions depend on the earlier transfer theorem, which has not been refereed. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

For a multigraph $H$ the flow polynomial is $F_H(q)=\sum_{B\subseteq E}(-1)^{|E|-|B|}q^{|B|-|V|+\kappa(B)}$. For $q>1$ let $\nu_4(q)$ be the least number of vertices of a connected loopless graph with all degrees even and maximum degree four such that $F_H(q)<0$.

- **Theorem 1 (certified range).** For every $q\in[2.75,3.8]\setminus\{3\}$ and for $q\in\{3.9,3.95,3.99,4.01,4.05\}$ some connected simple 4-regular 4-edge-connected graph has $F_H(q)<0$. Assuming the transfer theorem of the earlier release, the random-cluster bunkbed inequality fails at each such $q$ for every $p\in(0,1)$.
- **Theorem 2 (near three).** For $0<\delta=|q-3|\le10^{-12}$: $\delta(\nu_4+1)[4(3+\delta)]^{\nu_4}>2$ and $\nu_4(q)\le\lfloor L\rfloor+5$, where $L$ is $\log(759343900/(4\delta))$ divided by $\log(193/171)$; so $\nu_4(q)=\Theta(\log(1/|q-3|))$; the minimum is unchanged if $H$ must be simple, 4-regular and 4-edge-connected.
- **Theorem 3 (near two).** For $0<\delta=|q-2|\le10^{-12}$: $\delta(\nu_4+1)[4(2+\delta)]^{\nu_4}>1$ and $\nu_4(q)\le\lfloor\log(2477144/(37\delta))/\log(9/8)\rfloor+5$.
- **Theorem 4 (exact counts).** For the socket family $\mathcal H_{N,T}$ and $A_{N,T}(q)=\sum_{H\in\mathcal H_{N,T}}F_H(q)$: $A_{N,T}(2)=(N-1)^T(N-1)!!$ and $A_{N,T}(3)=6^{N/4}(N/2)!\,(3N/2-1)^T$. **Proposition 5:** at $q=4$ and $5$ the sum is not a single exponential ($A_0A_2\ne A_1^2$) for every $N\le20$ checked.
- **Consequences.** With the earlier transfer theorem, $\{2\}\subseteq\mathcal U_p\cap[\alpha,3.8]\subseteq\{2,3\}$ for every $p$, where $\mathcal U_p$ is the set of $q$ at which the inequality holds for every graph. The negative values at 4.01 and 4.05 give real flow roots of simple 4-regular graphs in $(4,4.05)$, counterexamples to Welsh's conjecture within the Eulerian class.

## Technical account

**Summing over a family.** The paper never studies a single graph. It adds up the flow polynomials of an enormous, precisely described family of 4-regular graphs built by inserting one degree-four vertex per round. Deletion–contraction turns the sum into $A_T=e\,M(q)^T b(q)$ for a small transfer matrix $M(q)$ on set partitions of the free sockets (42 states for $N=12$). A direct enumeration of 131,088 explicit graphs checks this recurrence by a different route.

**Why three is special.** For $N=12$ the eigenvalue of largest size near $q=3$ is negative, about $-19.31$. If its coefficient were non-zero, the sum would alternate in sign and some graph in the family would be negative. At exactly $q=3$ the coefficient vanishes, because the sum then counts flows and equals $155520\cdot17^T$, a pure exponential. Just off 3 the coefficient is proportional to $q-3$, so the negative mode wins after about $\log(1/|q-3|)/\log(19.31/17)$ rounds. In exact arithmetic the first negative round grows by exactly 18 for each factor of ten closer to 3; at $q=3\pm10^{-12}$ it is $T=300$ and $301$.

**The matching lower bound.** Any witness at distance $\delta$ from 3 has a flow polynomial that must fall from a positive integer value at 3 to below zero within $\delta$. Its slope is at most exponential in the number of vertices, which forces at least about $\log(1/\delta)/\log 12$ vertices.

**Certificates away from the integers.** On each of six closed intervals a polynomial $A_{N,T}$ ($N$ from 12 to 28, $T$ from 400 to 800) is rebuilt exactly and mapped to $[0,\infty)$ by a Möbius change of variable; every coefficient of the result is negative, so the polynomial is negative on the whole interval. The five points beyond 3.8 are certified by exact integer iteration ($N$ from 32 to 44, $T$ from 939 to 1290). A rational spectral certificate covers $0<|q-3|\le10^{-12}$, closing the gaps of width $10^{-13}$ next to 3. A negative family sum means some member is negative; a structural lemma then makes the witness simple, 4-regular and 4-edge-connected.

## Evidence, assurance and limitations

- **Exact checks.** One command, `code/verify.py`, rebuilds and certifies the interval polynomials for $N=12,16,20$, verifies both near-integer spectral certificates with their negative controls, derives the constants of Theorems 2 and 3, recomputes the threshold table behind Figure 2, checks the integer identities and re-runs the 131,088-graph enumeration. A compiled exact evaluator replays the five point certificates. The optional full mode adds $N=24$ and $28$ (about 43 minutes and 3.1 GB of memory).
- **Two implementations.** A second implementation, written from the mathematical rules alone, reproduces every interval polynomial for $N=12$ to $28$, all six sign certificates and all five point values.
- **Internal checking.** Five internal AI-assisted readings (editorial, methodology, literature, practitioner and adversarial) and AI-assisted adversarial checks of the proofs; no mathematical error was found, and the points raised and the responses are listed in `REVIEW.md`.
- **Release replay.** The frozen package was run once from a fresh extraction: the default verifier reproduced every result file byte for byte, the five point values were identical to the shipped records, and altered copies of the data were rejected. Every script that carries a proof obligation refuses to run under `python -O`. Continuous integration reruns the verifier and the point replay on Linux.
- **Assurance.** AI-assisted, internally checked, not peer reviewed, not formalised in a proof assistant.
- **Limits.** The bunkbed conclusions rest on the unrefereed transfer theorem. Nothing at $q=3$; no interval beyond 3.8; size bounds for maximum degree four only, with constants a factor of about 20 apart; no explicit witness; no bound on the size of the final bunkbed network. The literature search was targeted, not exhaustive.

## Relationship to earlier work

This release continues two earlier Evidence Press releases. [Flow-polynomial obstructions to the random-cluster bunkbed inequality](https://doi.org/10.5281/zenodo.23063182) supplies the transfer theorem and the exclusion up to 2.764; this paper extends the window to 3.8 except 3. [Negative flow polynomials above six](https://doi.org/10.5281/zenodo.25091140) introduced the socket-sum method on cubic graphs, which cannot feed the transfer theorem because they are not Eulerian; this paper adapts it to 4-regular graphs, and that release's density and complexity results then apply on [2.75, 3.8], conditionally on that release. The parameters of Theorem 1 were first set out in an unpublished note supplied to Evidence Press. The bunkbed parameter problem is that of [Ayyer, Linusson and Ravichandran](https://doi.org/10.48550/arXiv.2509.18788); the percolation conjecture was disproved by [Gladkov, Pak and Zimin](https://doi.org/10.1073/pnas.2420725122), building on [Hollom](https://doi.org/10.1016/j.ejc.2025.104188), and a recent release gives [small explicit percolation counterexamples](https://doi.org/10.5281/zenodo.25114707), which concern q = 1 and do not overlap with this range. The spectral mechanism is that of [Beraha, Kahane and Weiss](https://doi.org/10.1073/pnas.72.11.4209) and of [Jacobsen and Salas](https://doi.org/10.1016/j.jctb.2013.06.001), whose analysis already implies a logarithmic number of transfer steps near a simple zero; what is added is the Eulerian class, a matching lower bound, uniform two-sided constants and an exact counting reason for the vanishing coefficient. Real flow roots are surveyed by [Jackson](https://doi.org/10.1007/s00022-003-1694-y) and [Dong](https://doi.org/10.1002/jgt.22458); cubic counterexamples to Welsh's conjecture are due to [Haggard, Pearce and Royle](https://doi.org/10.1145/1824801.1824802). No priority claim is made beyond the specific statements.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Probabilists working with random-cluster and Potts models | Where the bunkbed comparison can and cannot be trusted: only q = 2 and possibly q = 3 survive on [α, 3.8] | Conditional on an unrefereed transfer theorem; nothing is decided at q = 3 |
| People searching for counterexamples by computer | A guide to how large a witness near an integer must be, so that small exhaustive searches are not misread as evidence that the inequality holds | Bounds are for maximum degree four and for the flow graph, not the bunkbed network |
| Researchers on flow and chromatic polynomials | Negative Eulerian flow values on [2.75, 3.8] except 3, real flow roots of 4-regular graphs just above 4, and an exact family identity at 2 and 3 | Existence is certified; no explicit witness graph is given |

## Why the problem matters

Correlation inequalities such as the bunkbed inequality are everyday tools in percolation and in the random-cluster and Potts models: they let one compare connection probabilities without computing them. Knowing exactly where such a comparison breaks tells probabilists which arguments are safe at which cluster weights. The size bounds matter for computer searches: close to 3, a witness of maximum degree four must have a number of vertices that grows like the logarithm of 1/|q − 3|, so a failed search over small graphs near 3 is not evidence that the inequality holds there. The exact counting identity at 2 and 3 explains why witnesses must grow near those integers; at the integers themselves a flow polynomial is never negative, so deciding q = 3 needs a different method.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). From the top folder, run the default verifier (about 2 minutes, under 1 GB of memory; it rewrites `results/`):

```sh
uv run --no-project --python 3.12 --with python-flint==0.7.1 python3 -I -B code/verify.py
```

The point certificates need a C++17 compiler and GMP, and take a few minutes:

```sh
mkdir -p build
clang++ -O2 -std=c++17 -I/opt/homebrew/include code/point_eval.cpp -L/opt/homebrew/lib -lgmpxx -lgmp -o build/point_eval
uv run --no-project --python 3.12 --with python-flint==0.7.1 python3 -I -B code/replay_points.py . build/point_eval build/work results/points_replay.json
```

The verifier stops with an error if any check fails and prints "ALL REQUESTED CHECKS PASSED" otherwise; `results/` should then be unchanged. Do not use `python -O`. `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the versions used.

## The most valuable next projects

- Decide q = 3, which needs a method other than flow polynomials.
- Certify a punctured neighbourhood of 4, which needs a new mechanism since the family sum at 4 is not a single exponential.
- Find the sharp constant $c$ in $\nu_4(q)\sim c\log(1/|q-3|)$, and the order without the degree bound.
- Write down an explicit witness by running the extraction procedure of Section 8 at moderate distance from 3.
- Bound the size of the final bunkbed counterexample produced by the transfer.

## What is in the evidence package

| File | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (18 pages) |
| `code/verify.py` | One-command driver for the default checks |
| `code/socket_rules.py` | The socket recurrence: states and closure vector |
| `code/build_poly.py`, `code/interval_sign.py`, `code/verify_intervals.py` | Rebuild the interval polynomials and certify their signs (Table 3) |
| `code/near_integer_cert.py`, `code/theorem_constants.py` | Spectral certificates near 2 and 3; constants of Theorems 2 and 3 |
| `code/bruteforce_check.py` | 131,088 explicit graphs against the recurrence |
| `code/near_sign_check.py`, `code/threshold_table.py` | Exact signs near 2 and 3 (Figure 2) |
| `code/integer_probe.py` | Family sums at q = 2, 3, 4 and 5 |
| `code/point_eval.cpp`, `code/replay_points.py` and two helpers | Exact replay of the five point certificates (Table 4) |
| `data/` | Polynomial coefficients, point records, certificate bases, Figure 2 data |
| `results/` | Recorded outputs of the checks |
| `README.md`, `REPLAY_RECEIPT.md`, `REVIEW.md`, `AI_INDEX.md`, `RESEARCH_GATES.json` | Guides and assurance records |
| `LICENSE`, `LICENSE-CODE`, `CITATION.cff`, `ENVIRONMENT.txt`, `SHA256SUMS` | Licences, citation, environment, digests |
