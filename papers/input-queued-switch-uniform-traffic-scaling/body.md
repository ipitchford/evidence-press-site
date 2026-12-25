## Summary

**The picture.** Inside many network routers and data-centre switches sits a crossbar. It connects n input lines to n output lines, and in each time slot (tens of nanoseconds) each input can send at most one packet and each output can receive at most one. Packets that cannot be sent wait at their input, in one queue per destination. In every slot a scheduler chooses which inputs to connect to which outputs, and a good scheduler keeps the number of waiting packets, the backlog, small. By Little's law the backlog divided by the arrival rate is the average delay.

**The question.** Suppose every input–output pair receives packets at random at the same rate, so that every port is busy a fraction ρ of the time (the load) and idle a fraction 1 − ρ (the spare capacity). Even if each input had its own private line, each would hold about ρ/(2(1 − ρ)) packets on average, because random arrivals build queues that drain only at the slow rate 1 − ρ. So any scheduler must leave at least about nρ/(1 − ρ) packets waiting in the whole switch. This lower bound is classical. The difficulty is that inputs compete for the same outputs. In 2011 Shah, Tsitsiklis and Zhong asked whether some scheduler can nevertheless achieve backlog of order n/(1 − ρ) for all switch sizes and loads at once, with a single constant, and noted that the question can also be posed for evenly spread (uniform) traffic. Known schedulers each lost something: MaxWeight is known to achieve order n²/(1 − ρ), simple batching order n log n/(1 − ρ)², and later rules came closer but kept extra powers of n or 1/(1 − ρ), or logarithms.

**What this release shows.**

> **Order nρ/(1 − ρ) is attainable under uniform traffic.** For every n ≥ 2 and every load 0 < ρ < 1, some scheduling rule that looks only at the current queues keeps the average backlog in steady state at most C·nρ/(1 − ρ), where C is one absolute constant (Theorem 2.1). Together with the classical lower bound, this gives a proof, for the uniform-traffic version of the Shah–Tsitsiklis–Zhong question, that order nρ/(1 − ρ) is attainable.

> **How the scheduler works.** Packets are served in nested blocks of time of doubling length. Most packets are served quickly in short blocks; a few ports are allowed to miss service, and the expected number of misses is bounded through a max-flow/min-cut formula; the rare leftovers go to a lightly loaded final queue. This explicit rule remembers which block it is in. A general argument then shows that a rule depending only on the current queues does at least as well.

> **More general traffic.** The same order holds for traffic whose symmetries treat all inputs alike and all outputs alike (Theorem 2.4), and for Poisson arrivals (Corollary 2.5). When every input–output pair has at least a fraction η of the uniform rate, with no symmetry assumed, the method gives order n log n · ρ/(η(1 − ρ)) (Corollary 2.3).

**Where the ideas come from.** The lower bound is classical (Shah, Tsitsiklis and Zhong 2011, Section 4.1; Shah, Walton and Zhong 2014, Lemma 5.5). The scheduler is a variant of the nested batching in the October 2026 preprint of Ameen and Wang (arXiv:2610.37521, version 1), which is itself unrefereed; several key ingredients are taken from it, as the paper lists in Section 1. The new steps are allowing ports to miss service and paying for the misses through a minimum-cut estimate, turning a bound on total misses into one at each port, and the reduction to a rule of the current queues.

**Earlier public claim (note added 24 December 2026).** A proposed proof on the same problem was public on GitHub on 14 December 2026, about fourteen hours before this release: result R223 in the repository aadrianvv/kiwi-math-slopdrop. The search made for this release, dated the same day, did not find it. It states a backlog bound of order n log⁴(2n)/(1 − ρ) for every traffic matrix, hence scaling exponent one for arbitrary traffic, and order n log(2n)/(1 − ρ) for uniform traffic. It is not assessed here. Neither statement contains the other: for uniform traffic this release gives order nρ/(1 − ρ) with no logarithm, and beyond uniform traffic it covers only special cases. [Optimal queue-size scaling for input-queued switches with arbitrary traffic](https://github.com/aadrianvv/kiwi-math-slopdrop/blob/f533758e1810198b76def7bc3def9af776d0e97b/results/analysis-probability-and-optimization/r223-input-switch-optimal-scaling/PROOF.md).

**What it does not do.** The constant produced by the proof is about 10⁷–10⁸, so this is a statement about how backlog must grow with switch size and load, not a design for a real chip. The rule that depends only on the current queues is shown to exist but is not constructed. Nothing is proved about MaxWeight, the popular scheduler that needs no knowledge of the traffic, and whether order n/(1 − ρ) is attainable for general uneven traffic remains open.

## Summary for specialists

n×n input-queued switch, arrivals $A_{uv}(t)$ independent Bernoulli($\rho/n$), dynamics $Q_{uv}(t+1)=(Q_{uv}(t)-M_{uv}(t))^+ + A_{uv}(t)$ from $Q(0)=0$ (the timing convention of Shah, Tsitsiklis and Zhong); $\varepsilon = 1-\rho$. $Q^*(n,\rho)$ is the infimum, over stationary queue-matrix policies (which may use the traffic law), of the stationary mean of $|Q|$ from the empty switch.

**Theorem 2.1.** There is an absolute constant $C$ such that for all $n\ge 2$ and $0<\rho<1$,

$$Q^*(n,\rho)\ \ge\ n\Bigl(\rho+\frac{(1-1/n)\rho^2}{2(1-\rho)}\Bigr),$$

$$Q^*(n,\rho)\ \le\ C\,\frac{n\rho}{1-\rho}.$$

The upper bound is achieved by a stationary policy whose chain from the empty state is positive recurrent and aperiodic. The lower bound (Proposition 4.1, classical) holds for the long-run time average of every causal policy. Under uniform traffic the exponents $\beta_0^*,\beta_1^*,\beta_2^*$ of Shah, Tsitsiklis and Zhong all equal one, and the bound with $\beta=1$ holds.

- **Proposition 7.2.** An explicit causal rule with memory (randomised tie-breaking, knowledge of $\rho$ and the traffic law) attains order $n\rho/\varepsilon$ as a long-run expected time average.
- **Proposition 8.1.** Vanishing discount: any causal rule yields a stationary queue-matrix rule with no larger mean backlog, for this class of switch models (existence only).
- **Theorem 2.2 and Corollary 2.3.** For a doubly stochastic rate matrix with a cut condition $\lambda$, $h$ groups and smallest orbit $s$, the bound $C n\rho L/(\varepsilon\lambda)$ with $L = 1+\ln(n/s)+\lambda(h-1)$; with $P_{uv}\ge\eta/n$ and no symmetry, $Cn\rho(1+\ln n)/(\eta\varepsilon)$.
- **Theorem 2.4.** Order $n\rho/\varepsilon$ whenever a group of symmetries of $P$ acts transitively on inputs and on outputs (every circulant matrix included), with no cut condition. **Corollary 2.5.** The upper bounds hold for Poisson arrivals; the lower bound becomes $n(\rho+\rho^2/(2\varepsilon))$.
- **Constant.** For uniform traffic and $\rho\ge 1/2$ the proof's bound is $C_{\rm eff}\,n\rho/\varepsilon$ with $C_{\rm eff}$ between $2.746\times10^7$ and $7.115\times10^7$ on the checked grid (for example $4.103\times10^7$ at $\varepsilon=1/2$ and $2.916\times10^7$ at $\varepsilon=1/1000$).

## Technical account

**Why ordinary batching loses a logarithm.** Collect all arrivals in a block of b slots and serve them in the next block. Each port receives about ρb ± √b packets, and serving the busiest of 2n ports needs a margin of about √(b log n). Fitting that into the spare capacity εb forces b of order log n/ε², and the backlog of order nb gives n log n/ε².

**Nested blocks.** Following Ameen and Wang, most packets are served early in short blocks and only leftovers pass to longer ones. Here the blocks have b₀, 2b₀, 4b₀, … slots, with b₀ of order 1/ε (about 2²²/ε), up to about log₂(1/ε) levels; every level-j block consists of two level-(j − 1) blocks, and each level reserves its own service slots.

**Accept misses and pay for them on average.** At each level the rule reserves slightly fewer service slots than the expected number of packets per port and serves a *largest* subgraph in which no port has degree above that reservation. By max-flow min-cut, the total shortfall is a maximum over cuts of the switch (Lemma 6.1). A cut can cause a shortfall only if the original arrivals across it fall well below their mean, which Bernstein's inequality makes exponentially unlikely in the cut's weight; cuts of tiny weight are charged by their size instead of through a union bound over n ports. The expected total shortfall is then small compared with n times the margin, with no logarithm of n.

**From totals to each port.** Under uniform traffic every port looks the same, and random relabelling of ports before each optimisation keeps it so; the expected shortfall at each port is the total divided by n (Lemma 6.2).

**A lightly loaded last queue.** Whatever is left at the end of the longest block goes to a terminal queue served by greedy maximal matchings in the roughly εb slots the batches do not use. Each port sends to it, on average, far fewer packets than a sixteenth of those slots, and a quadratic drift argument at each port bounds its backlog by order n/ε (Section 7).

**From memory to a stationary rule.** A discounted dynamic programme on the queue matrix, with the discount tending to one, produces a stationary rule of the current queue matrix that is at least as good as the causal rule (Section 8).

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 20-page paper, which includes a plain-English summary, a table of claims with their status (Table 1) and a table of earlier bounds (Table 2). Four scripts check what is finite; none is needed for any proof:

- `code/check_constants.py`: every numerical inequality of Sections 5–7 on 1,568 parameter triples (98 values of ε, including values just above and below every power 2⁻ᵏ with k ≤ 30; 4 of L; 4 of λ), in exact rational arithmetic where comparisons are tight and 60-digit arithmetic elsewhere; it also computes the proof's constant. The tightest cases are min εb/D = 256.0, a Bernstein exponent 1.037 times the required value, and max D₀/b₀ = 0.004784.
- `code/check_cut_lemma.py`: brute-force checks, in integer arithmetic, of the max-flow deficit formula on 3,000 random multigraphs and of the degree-subtraction inequality on 93,572 cases.
- `code/lower_bound_check.py`: the exact stationary mean of the isolated input queue agrees with ρ + (1 − 1/n)ρ²/(2(1 − ρ)) to 20 digits for n ∈ {2, 3, 5, 8} and ρ ∈ {1/4, 1/2, 3/4}.
- `code/simulate_illustration.py`: a simulation of the classical MaxWeight rule for n = 4, 8 and 16 (Figure 2), for example a scaled backlog of 0.8332 (95% half-width 0.008595) at n = 16 and ρ = 0.95 against a scaled lower bound of 0.4953. This is an illustration of a different policy at small n and is not evidence for the theorems.

**The release replay.** At release the four scripts were run once from a fresh copy of the approved package, on one thread, exactly as the README gives them. (The DOI line was added to the paper and README afterwards; code and results are unchanged.) The three exact checks reproduced their stored outputs byte for byte and the simulation reproduced its stored data. Each script refused to run with Python assertions disabled, the paper rebuilt with text identical to the approved PDF, and three deliberately altered copies were rejected (a demanded margin of 257 where the tightest case is 256, a wrong lower-bound formula, and a shifted max-flow formula). GitHub CI on Linux reruns the same checks.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five independent readings from different perspectives (editorial, proof method, queueing theory, practitioner and adversarial), two separate adversarial audits of the proofs (Sections 3–5 and Sections 6–7), a verification reading of the revised paper, and the exact computations above. No failing step was found in the uniform-traffic theorem. The objections led to the classical lower bound being credited, the borrowed ingredients of Ameen and Wang being named precisely, the constant of the proof being disclosed, compressed steps (the relabelling argument, now Lemma 6.2, and the vanishing-discount argument, Proposition 8.1) being written out, and narrower wording. A draft argument that would remove the logarithm in Corollary 2.3 was left out: its proof is far more compressed and was not checked to the same standard. No independent specialist has checked the proofs, they are not formalised in a proof assistant, and none of this is peer review.

**Limitations.**

- The proof's constant is about 10⁷–10⁸ (2.746 × 10⁷ to 7.115 × 10⁷ on the checked grid). MaxWeight's proven bound n²/(1 − ρ) is smaller than the proof's bound unless n exceeds a few times 10⁷.
- The rule that depends only on the current queues is an existence result (vanishing discount) and is not constructed. The explicit rule has memory, uses randomisation, and needs the load and the traffic law; a misestimated load would need separate analysis.
- The causal rule is bounded as a long-run time average; some earlier bounds hold at every time from the empty switch.
- MaxWeight and general (uneven) traffic remain open. With a uniform component and no symmetry the bound keeps a factor log n (Corollary 2.3); a version without it is open.
- The proof of Theorem 2.4 is the most condensed part of the paper.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers in queueing theory and stochastic networks | A proof that the crossbar constraint costs at most a constant factor under uniform traffic, a min-cut method for paying for missed service without a union bound over ports, and a general reduction from causal to stationary policies | Unrefereed candidate; key ingredients come from an unrefereed preprint; Theorem 2.4 is condensed |
| Switch and router architects | Structural guidance: under balanced traffic the crossbar itself is not a reason for backlog to grow faster than n/(1 − ρ), and batch schemes that tolerate a few misses and clean up with a lightly loaded queue are structurally sound | The constant is about 10⁷–10⁸; this is not a design, and block sizes for a real switch need measurements the paper does not provide |
| Researchers working on MaxWeight and general traffic | A benchmark for what is attainable, and clearly stated open questions | Nothing is proved about MaxWeight; the simulation is illustration only |
| Interested non-specialists | Why sharing outputs need not make queues much longer than private lines would | Not peer reviewed |

## Why the problem matters

Crossbar switches carry much of the traffic in routers and data-centre fabrics, and the number of waiting packets sets both delay and the memory a switch needs. Since 2011 the precise way that backlog must grow with switch size and load has been a recognised open problem; under uniform traffic every earlier scheduler lost a factor or an additive term against the classical lower bound somewhere in the range of sizes and loads (Table 2 of the paper). Knowing that the right order is nρ/(1 − ρ) tells designers and theorists what is achievable in principle and which open questions remain: MaxWeight, uneven traffic and practical constants.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed:

```sh
shasum -a 256 -c SHA256SUMS               # or sha256sum -c on Linux
cd code
export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
uv run --no-project --python 3.12 --with mpmath==1.3.0 python3 -I check_constants.py
uv run --no-project --python 3.12 --with mpmath==1.3.0 python3 -I check_cut_lemma.py
uv run --no-project --python 3.12 --with mpmath==1.3.0 python3 -I lower_bound_check.py
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 \
    --with matplotlib==3.10.8 python3 -I simulate_illustration.py
```

The first three print text that should equal the files in `results/` exactly. The simulation rewrites `results/illustration.csv` and `results/illustration.pdf`, so run it on a copy; its printed lines should equal `results/illustration.txt` apart from the three stored timing lines at the end. In the release replay on one thread the checks took 29, 2 and 14 seconds and the simulation about 2 minutes, with peak memory about 140 MB. `pdflatex manuscript.tex` (three times, in the package root) rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of the main proof (Sections 5–8), and especially of the condensed proof of Theorem 2.4.
- Decide whether MaxWeight attains order n/(1 − ρ) uniformly.
- Extend the result to general admissible rate matrices, and remove the factor log n from Corollary 2.3 without symmetry.
- Find an explicit stationary rule of the current queues, and much smaller constants.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (20 pages) and its LaTeX source |
| `code/check_constants.py`, `results/check_constants.txt` | Every numerical inequality of Sections 5–7 on 1,568 parameter triples, and the proof's constant |
| `code/check_cut_lemma.py`, `results/check_cut_lemma.txt` | Brute-force checks of the deficit formula and the degree-subtraction inequality |
| `code/lower_bound_check.py`, `results/lower_bound_check.txt` | Exact check of the lower-bound formula |
| `code/simulate_illustration.py`, `results/illustration.csv`, `.txt`, `.pdf` | MaxWeight simulation for Figure 2 (illustration only) |
| `README.md`, `AI_INDEX.md` | Overview, commands and a guide for automated readers |
| `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt` | Prior-art and limitation records, the release replay and the environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-CODE`, `SHA256SUMS` | Citation metadata, licences (text CC0-1.0, code MIT) and checksums |
| `.github/workflows/verify.yml` | The CI checks |
