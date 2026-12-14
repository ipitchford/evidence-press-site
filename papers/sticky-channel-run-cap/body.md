## Summary

**The picture.** Some ways of storing or sending data write a symbol several times in a row, a *run*, and the reader sometimes reports the run as longer than it was. In DNA data storage this happens with runs of one letter such as `AAAA` (homopolymers); in a timing channel a pulse may be held for longer than intended. In the model studied here, the *additive-noise sticky channel*, the reader always gets the order and identity of the runs right, and each run independently picks up a random number of extra copies. The natural question is the *capacity*: how many bits per written symbol can be sent reliably.

**The question.** Bouette, Pearson, Con and Ribeiro (2026) proposed this channel as a model for homopolymer length errors and asked for its capacity, both with no limit on run length and with a cap N on the longest run the writer may use. Engineers often impose such a cap, because long runs are error-prone. For the case where each run gains one extra copy with probability p, the formula without a cap, conjectured by Bouette and coauthors, has since been proved by Metya and Mukherjee (2026). This release treats the capped problem and several related questions.

**What this release shows.**

> **The best code for every cap.** For every cap N and a family of stretching laws that includes "add one extra copy with probability p" (truncated geometric laws), the paper finds the exact capacity and the unique best mix of run lengths (Theorem 4.1). For one extra copy at most, the rule is explicit (Corollary 4.2): if extra copies are at least as likely as not, use every allowed length; if they are rare enough that a simple test holds (u ≥ 1 in the paper's notation), again use every length; otherwise, which happens in a window of p just below 1/2 (Figure 1, right), use odd lengths only when N is odd, and odd lengths followed by one block of consecutive lengths at the top when N is even. For example, at p = 0.45 and N = 16 the best code uses lengths 1, 3, 5, 7, 9, 11 and then 13 to 16.

> **A shortcut formula is an upper bound, not the capacity.** The closed form proposed for small p in Theorem 4.4 of Bouette and coauthors leaves out the last equation of the channel. It remains a valid upper bound, but it is strictly above the capped capacity except at one boundary point (Proposition 4.4). At p = 1/4 and N = 2 the capacity is 0.400 bits per written symbol, against 0.471 from the formula; both values are certified in interval arithmetic.

> **What a cap costs, and the shape of the curve.** Each extra allowed run length multiplies the remaining loss by roughly e^(−C), between 0.5 and 0.62 in the binary case (Propositions 5.1–5.3). Without a cap, the binary capacity falls strictly as p rises to φ⁻² ≈ 0.382, is flat at log₂ φ ≈ 0.6942 bits per symbol up to p = 1/2, and rises strictly afterwards (Theorem 6.1), with exact curvature where the flat part ends (Theorem 6.2).

| p, N | Capacity (bits) | Shortcut formula (bits) |
|---|---|---|
| 0.25, 2 | 0.4004242372 | 0.4711576451 |
| 0.25, 3 | 0.5751076367 | 0.5948852799 |
| 0.25, 4 | 0.6404292839 | 0.6521234595 |
| 0.05, 2 | 0.5834382177 | 0.7273308551 |
| 0.2, 4 | 0.6668163391 | 0.6811967876 |
| 0.1, 5 | 0.7848473106 | 0.7953281133 |
| 0.35, 3 | 0.5531044131 | 0.5570308936 |
| 0.3, 7 | 0.6885639896 | 0.6896724526 |

Table 3 of the paper, printed to ten digits: p is the extension probability, N the cap, and capacities are in bits per written symbol. Both columns are interval-arithmetic enclosures narrower than 10⁻¹²; at every row the hypothesis of the shortcut formula holds.

**Which noise is worst, and four letters.** When only the average number of extra copies is known, the paper describes which stretching law is hardest to communicate through near the two ends of the possible range, shows that, for averages above the midpoint, the truncated geometric law is never the worst once a run can gain two or more extra copies, and certifies intermediate cases (Section 7). For four-letter alphabets, as in DNA, capping runs at N = 3 costs between 0.6 and 0.9 per cent of capacity over the range tabulated (Section 8).

**What is not settled.** Everything concerns the mathematical model. Real homopolymer errors also include deletions and merged runs and depend on run length; no claim is made that any storage or sequencing system follows this model, and the capacities are not predictions for such systems. Capacity is a limit for long codes; finite-length codes are not treated. The results are not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Each run of length x ∈ {1, …, N} over an alphabet of size A is received with length x + Z, with Z ∼ π independent across runs. By the run-length reduction (Mitzenmacher; Bouette et al., Lemma 1.2), the capacity per input symbol is a capacity per unit cost: $C_N$ is the supremum over input laws $P$ of $(\log(A-1)+I(X;X+Z))/\mathbb E X$. Logarithms are natural in statements; tables report bits.

- **Theorem 4.1.** For $\pi_a\propto\delta^a$ on $\{0,\dots,m\}$ and every cap $N\le\infty$: the capacity is the unique root of $(A-1)\sum_j\omega_j=1$ for an explicit tilted output $\omega$, and the unique optimal input is supported on all lengths ($\delta>1$ or $u>1$), on the lattice $i\equiv0 \pmod L$, or on a lattice prefix followed by one terminal segment using two residue classes, decided by one scalar test.
- **Corollary 4.2 (Bernoulli, $L=2$).** Full support for $p\ge1/2$ or $u=\tau e^{-c}\ge1$ (with $\tau=(1-p)/p$ and $c$ the capacity in nats); otherwise odd lengths only if $N$ is odd; odd lengths followed by a terminal block of consecutive lengths if $N$ is even. Checked against an independent Blahut–Arimoto solver with two-sided bounds in 627 cases ($A=2,3,4$; $N=2,\dots,12$); Theorem 4.1 in 288 cases.
- **Proposition 4.4.** Equation (26) of Bouette et al. (their Theorem 4.4) imposes only the first $N$ of the $N+1$ output equations. Its root is a valid upper bound on $C_N$, strictly above it unless $N$ is odd and the capacity sits at the junction with their Theorem 4.1. Table 3: eight ball-arithmetic enclosures.
- **Propositions 5.1–5.3.** $0\le C-C_N\le-\log(1-e^{-CN})$ nats for every bounded $\pi$; for Bernoulli extensions $C-C_N$ is of exact order $e^{-CN}$ with explicit but loose constants $1/160$ and $2.62$ (observed normalised loss in $[0.2768, 1.3863]$); a leading term for $p>1/2$ and increasing geometric noise.
- **Theorems 6.1–6.3** ($A=2$, $N=\infty$). Strictly decreasing on $(0,\varphi^{-2})$, equal to $\log\varphi$ on $[\varphi^{-2},1/2]$, strictly increasing on $(1/2,1)$. Near the right end of the plateau, $C(\tfrac12+\delta)$ equals $\log\varphi+\tfrac{8(\log\varphi)^2}{\sqrt5}\delta^2+O(\delta^3)$, a coefficient of $0.8284715$ nats ($1.1952317$ bits). Near $p=1$, with $W=q\log(2/q)$, $C(1-q)$ equals $\log2-\tfrac{q+W}4+\tfrac{W^2+7q^2}{32}+O(W^3)$.
- **Theorems 7.1–7.5.** For a fixed maximum addition $m$ and mean above $m/2$: an exact quadratic law for the minimum capacity near uniform noise (Theorem 7.1, Corollary 7.2); the truncated geometric law is not least favourable for $m\ge2$ (Theorem 7.3, decimals certified in ball arithmetic); least favourable masses of order $\varepsilon^{j(j+3)/4}$ near the largest mean (Theorem 7.4); certified bounds of any precision otherwise (Theorem 7.5). Example (Table 4): at $m=2$ and mean $10/7$ the minimum capacity lies in $[0.6129471956, 0.6129471992]$ bits, below the geometric law's $0.6137297075$.
- **Theorem 3.1** restates the unrestricted Bernoulli capacity with credit: for $1/2<p<1$ it is due to Metya and Mukherjee (their Theorem 5.1 and Remark 5.2).

## Technical account

**One certificate for every result.** For a trial price c per written symbol, any candidate output law ω gives an upper bound on the capacity through a duality for capacity per unit cost (Lemma 2.1), and the bound is tight exactly when ω is the output of a nonnegative input supported on allowed lengths. Every capacity statement in the paper exhibits such an ω and an input, then solves one monotone equation for c.

**Why caps make the problem harder.** With a cap N the receiver can still see length N + m, so there are m more output equations than input unknowns. The "ideal" output that makes every input equally good is a tilted geometric law; it must also pass an exact test, the factor test of Metya and Mukherjee, and have a nonnegative inverse. When extra copies are frequent enough, one tilt does both and every length is used. In a window just below p = 1/2, the tilt that satisfies the last equation makes some inputs negative, and the remedy is to drop inputs. Using only lengths 1, 1 + L, 1 + 2L, … (odd lengths in the Bernoulli case) gives outputs that never overlap, so the receiver can always tell them apart, but this wastes the top of the allowed range. The optimal law is a lattice prefix followed by one terminal segment, and a single scalar test fixes where the segment starts.

**What the shortcut formula leaves out.** The closed form of Bouette and coauthors inverts the first N output equations and checks that the resulting input is nonnegative, but the (N + 1)-st equation is not imposed. Every row of the certificate is then tight with respect to a measure that is not an achievable output, so the formula is an upper bound, and equality would force that measure to be achievable, which fails except at one boundary point. Their other results on caps (their Theorem 4.1, Lemma 4.6 and their lower bound on the capped capacity) are unaffected; the paper rederives the lower bound from Proposition 5.1.

**The cost of a cap.** Revealing to the receiver whether a run exceeds N can only help it, and a shift argument turns this into the bound −log(1 − e^(−CN)) nats. For Bernoulli extensions a matching lower bound gives the exact order e^(−CN), so each extra allowed length shrinks the loss by roughly e^(−C), between 0.5 and 0.62 in the binary case.

**Figure 1 of the paper** shows the binary capacity against p without a cap and with caps N = 2, 3, 4 and 6, with the shortcut formula for N = 3 lying above the true curve, and, on the right, which run lengths the optimal code uses at N = 16: unused lengths appear only in a window around the flat part between φ⁻² and 1/2. The banner of this page redraws that right panel from the paper's rule.

## Evidence, assurance and limitations

**Evidence.** The 31-page paper gives written proofs, with a status table listing how each claim was checked. Seven scripts and their stored outputs are included.

- Certified in ball arithmetic (python-flint): Table 3 (`cert_counterexample.py`), Table 4 (`lf_certificate.py`) and the decimal inequalities in the proof of Theorem 7.3 (`nongeom_inequalities.py`).
- Checked against an independent Blahut–Arimoto solver that returns a lower and an upper bound, valid whether or not it has converged (`ba_solver.py`): the support of Theorem 4.1 in 288 cases (`general_check.py`), the Bernoulli rule of Corollary 4.2 in 627 cases for alphabets of size 2, 3 and 4 together with Table 5 (`qary_tables.py`), and Figure 1 (`figure.py`).
- Tested numerically in multiple precision: Theorem 3.1 against Table 1 of Bouette and coauthors, Theorems 6.1–6.3 and Propositions 5.1–5.3 (`shape_checks.py`). These are tests of proved statements, not certificates.
- Every script refuses to run under `python -O`, because its assertions are the checks.

**The release replay.** At release the frozen package was replayed once from a fresh copy on one thread, with the package versions listed in `README.md`. All seven scripts reproduced their stored outputs byte for byte, every script refused to run with assertions disabled, and the rebuilt paper matched. Two deliberately altered copies were rejected: tightening one constant in the proof of Theorem 7.3 from 0.525 to 0.524 (the quantity it bounds, e^(−0.8)/(1 − e^(−1.94)), is about 0.5247), and removing the terminal block from the predicted support in the Theorem 4.1 check. GitHub CI on Linux reruns the four faster scripts and the refusal checks on every push. Three of them must match exactly; the Table 4 certificate starts from a floating-point solution, so on Linux it is rechecked in full but its printed bounds are compared within 1e-9 bits (there the certified lower bound for the minimum came out at 0.6129471953 rather than 0.6129471956, both valid).

**Who checked what.** The research, proofs, software and text were developed with substantial AI assistance and merged from three independent drafts. Internal checking was AI-assisted: line-by-line readings in separate contexts, an independent audit of the finite-cap, worst-noise and shape arguments, independent solvers and interval certificates. Where the drafts disagreed, the disagreement was settled by proof or computation; `REVIEW.md` records the points raised and how they were resolved. None of this is peer review, and nothing is formalised in a proof assistant.

**Limitations.**

- The model has one independent addition per run with a law that does not depend on the run length, no deletions, no merging of runs and no substitutions. No claim is made that any storage or sequencing system follows it.
- Exact capped capacities are proved for truncated geometric stretching laws; for general laws the paper gives local results and certified intervals only.
- The constants in Proposition 5.2 are loose; the observed normalised loss lies well inside them.
- Table 5 and the rule checks are numerical solver brackets, not interval certificates.
- Capacity is asymptotic; finite-length behaviour is not treated.

## Relationship to earlier work

The additive-noise sticky channel and the capacity questions, with and without a cap, are due to Bouette, Pearson, Con and Ribeiro (2026), who found the capacity for p ≤ 1/2 including the flat part at log₂ φ, the capped capacity for odd caps near the flat part, and a bound for p > 1/2 that they conjectured to be exact. **Metya and Mukherjee (2026) proved that conjecture** for 1/2 < p < 1 and clarified the endpoint p = 1 (their Theorem 5.1 and Remark 5.2); this paper restates their result with credit and keeps a short proof only because the same pairing argument drives the capped analysis. Their factor test (Theorem 2.4) is also used here. What this release adds is the capped problem: exact capacity and the optimal run-length law for every cap under truncated geometric noise, with the explicit Bernoulli rule; the observation that the closed form for small p is an upper bound that is strictly above the capacity except at one boundary; the cost of a cap; the shape of the unrestricted curve near the end of its flat part and near p = 1; the worst stretching law of a given mean; and four-letter tables. No priority claim is made.

The run-length reduction to capacity per unit cost goes back to Mitzenmacher (2008) and Verdú (1990); Kovačević (2026) gives exact results for other sticky channels and the larger-alphabet reduction; Drinea, Kirsch, Mitzenmacher, Cheraghchi and Ribeiro studied duplication and deletion channels, where each symbol rather than each run is affected. Heckel, Mikutis and Grass (2019) characterised the errors of real DNA storage channels. A related Evidence Press release, [The fourth-order loss of independent-run inputs on the binary deletion channel](https://doi.org/10.5281/zenodo.25110392), studies run-length inputs on a different synchronization channel; it is related work, not corroboration of this release. The companion release [How many messages fit when runs are stretched](/releases/sticky-channel-finite-length/) treats the same family of channels at finite block length.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Information theorists working on synchronization and sticky channels | Exact capped capacities and optimal inputs for truncated geometric noise, the status of the small-p closed form, curve shape and worst-noise results | Unrefereed candidate; Table 5 and the rule checks are numerical |
| Designers of constrained codes for DNA data storage | How much capacity a homopolymer cap costs in this model (for four letters at N = 3, between 0.6 and 0.9 per cent) and which run lengths an optimal code favours | The model omits deletions, merged runs and length-dependent errors; no real system is claimed to follow it |
| Researchers using the closed form of Bouette and coauthors for small p | Certified capped capacities to use instead of the shortcut formula, which is an upper bound | The formula's other uses as a bound remain valid |
| Interested non-specialists | Why forbidding long runs costs little, and why the best code sometimes skips even run lengths | Asymptotic limits of a mathematical model, not device predictions |

## Why the problem matters

Run-length limits are a standard constraint in DNA data storage and in other systems where long runs are hard to write or read. Knowing the exact capacity under a cap tells a designer how much is lost by imposing it, and the optimal run-length law shows what a good code should look like. A closed form that slightly overstates the capped capacity could mislead such comparisons, so certified values matter. The worst-noise results answer a robustness question: if only the average stretching is known, what rate can still be guaranteed.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed, from the `data/` folder and with one thread:

```sh
shasum -a 256 -c ../SHA256SUMS         # from data/; or sha256sum -c on Linux
RUN="uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with mpmath==1.3.0 --with python-flint==0.9.0 --with matplotlib==3.10.8 python3 -I"
$RUN ../code/cert_counterexample.py    # Table 3; compare with cert_counterexample.txt
$RUN ../code/general_check.py          # Theorem 4.1, 288 cases
```

`README.md` lists all seven commands; each script's output should equal the stored `.txt` file. Do not pass `-O`. The scripts that write tables or figures overwrite the copies in `data/`. The two slowest scripts, `qary_tables.py` and `shape_checks.py`, take several minutes each on a laptop. `pdflatex manuscript.tex` (three passes) rebuilds the paper.

## The most valuable next projects

- Specialist refereeing of Theorem 4.1, Proposition 4.4 and the worst-noise results.
- Capped capacities for stretching laws outside the truncated geometric family.
- Models closer to real homopolymer errors: length-dependent stretching, deletions and merged runs.
- Finite-length coding limits for the capped channel.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (31 pages) and its LaTeX source |
| `code/` | The independent solver (`ba_solver.py`) and the seven check scripts |
| `data/` | Stored outputs of each script, the generated tables and Figure 1 |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Guide and replay commands, machine-oriented index, how the paper was checked and how disagreements were resolved |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-MIT` | Citation and archive metadata; CC0-1.0 for text, figure and data, MIT for code |
