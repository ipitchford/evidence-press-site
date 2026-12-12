## Summary

**The problem.** Imagine a small sensor that sees a long stream of yes/no events, for example whether each incoming packet is corrupted, and must always be ready to report the current rate. If it could store the whole history the answer would be easy: count. Here it cannot. It has a memory with a fixed number D of possible states, it applies the same update rule after every event, and it has no clock, so it does not know how many events it has seen. This is the classical *finite-memory estimation* problem, studied since the late 1960s by Cover, Hellman, Samaniego, and Leighton and Rivest. With ordinary memory the best possible worst-case error (mean squared error, averaged over the long run) shrinks only like 1/D.

**The question.** What if one binary component of the memory is a *qubit*, a two-level quantum system that can hold a superposition? Counted by Hilbert-space dimension, a memory with m ordinary labels and one qubit has dimension D = 2m, exactly as if the qubit were one more ordinary bit. Does that change the attainable accuracy?

**What the paper shows.**

> **A quadratic gain (Theorem 1).** With one qubit the worst-case long-run error shrinks like 1/D² instead of 1/D, and no quantum memory of dimension D can do better than 1/(12D²). At D = 256 an explicit design is guaranteed to have at least 63.1% less worst-case error than every ordinary machine with 256 states.

> **Sharp classical constants (Proposition 3).** For ordinary memory the leading constant is pinned down: the best worst-case error is about 1/(6D), and about π²/(64D) when the bias is drawn uniformly at random.

> **How much noise the gain survives (Propositions 1 and 2, new in this version).** If the qubit's phase is scrambled with probability ν per toss, a design adapted to the noise still provably beats every ordinary memory of the same size whenever ν is at most 9 × 10⁻⁵, about one in eleven thousand, whatever the memory size. A design tuned for perfect coherence loses its guarantee once ν exceeds about 0.46 D^(−3/2), which shrinks as the memory grows.

**How the qubit helps.** An ordinary counter holds the current estimate j/K. Between measurements, the qubit's phase turns a little one way after each 1 and a little the other way after each 0, by an amount set by the current estimate. After about K² tosses the qubit is measured once; the outcome is a single random sign that leans towards the truth, and the counter moves one step in that direction. The phase thus accumulates a signed comparison between many tosses and the current estimate without spending any ordinary states to do so.

**What this does and does not mean.** The comparison counts memory by Hilbert-space dimension. In these constructions the qubit is used as one continuously valued quantity, its complex coherence, so an ordinary device allowed to store one exact complex number could imitate it step for step (Remark 1 of the paper). The result is therefore a comparison with *finite* classical memory, not with analogue memory. The gain is in accuracy per unit of memory, not per sample: after t tosses neither memory beats the ordinary 1/t rate. The separation is specific to clock-free machines with one fixed rule and to yes/no data. Nothing is claimed about building such a device, and the cost of keeping a qubit coherent is outside the model.

## Summary for specialists

A machine sees i.i.d. $X_t\in\{0,1\}$ with $\Pr(X_t=1)=p$, applies channels $\Phi_0,\Phi_1$ (stochastic matrices in the classical case) on a $D$-dimensional memory, has no clock and reads out $\widehat p_t$. The risk is $R=\sup_p\lim_T\frac1T\sum_{t\le T}\mathbb E_p[(\widehat p_t-p)^2]$. Transient work space, fresh randomness and control precision are free on both sides; retained information is charged.

- **Theorem 1 (stationary orders).** Classical: $\max\{\frac1{9D+3},\frac1{(\sqrt{6(D-1)}+3)^2}\}\le\inf R\le\frac1{4(D-1)}$. Every quantum memory of dimension $D$ has $R\ge\frac1{12D^2}$. With $D=2(K+1)$ a one-qubit counter achieves $R\le\frac{49}{10K^2}$, and a second setting $R\le\frac{161}{48K^2}$. At $D=256$: at most $0.000207959$ against the classical lower bound $0.000563795$ (a reduction of at least $63.1\%$).
- **Theorem 2.** One fixed device has error $O(D^{-2}+t^{-1})$ after every number $t$ of tosses (astronomically large constants).
- **Proposition 3.** Classical constants: $D\cdot R\to1/6$ in the worst case and $\pi^2/64$ under a uniform prior.
- **Theorem 3.** Any fixed classical machine, averaged over a positive fraction of $[T,2T)$, has error of order at least $1/D+1/T$.
- **Dephasing** $\mathcal D_\nu=(1-\nu)\,\mathrm{id}+\nu\Delta_Z$ after every tick. The counter's drift is $\mu(x)=Ax/(x^2+B)$ and $R\le\frac{2B-1}{(4A-6)K^2}$ (equation (1)). **Proposition 1:** the noiseless tuning is certified below every classical $D$-state machine only for $\nu<\nu^*(D)\sim\sqrt{5/24}\,D^{-3/2}\approx0.456\,D^{-3/2}$. **Proposition 2:** with probe length retuned, $h=c\sqrt\nu$, the advantage is certified for all sufficiently large $D$ whenever $\nu\le9\times10^{-5}$ (first order $3/32000$; optimised certificate about $9.372\times10^{-5}$).
- **Proposition 4.** With a dephasing qubit every estimator has error at least $1/(12+24(6D+1)/\nu)$, of order $\nu/D$.
- **Theorems 4 and 5.** With measurement and re-preparation on transfers between bounded groups of labels, the optimal order is exactly $D^{-2}+\sqrt\nu/D$, and $D^{-2}+\sqrt\nu/D+T^{-1}$ on time windows.

## Technical account

**The counter.** Store $j\in\{0,\dots,K\}$ and report $j/K$; prepare the qubit in $|+\rangle$. On each tick, with probability $g=1/(1+K^2)$ ignore the sample, measure $Y$, move $j$ one place in the direction of the result and reset the qubit. Otherwise multiply the coherence $v=2\rho_{10}$ by $z_X=1-\frac1{4K^2}+i\frac{X-j/K}{4K}$. Summing the geometric number of continuations gives the drift of the measured sign, $\mu(x)=\frac{4x}{25+x^2}$ with $x=Kp-j$. The potential $V=x^4+48x^2$ has drift $49-10x^2$, so in stationarity $\mathbb E x^2\le49/10$, which is the $49/(10K^2)$ bound. The counter's labels form a nearest-neighbour chain whose stationary law is explicit.

**Why the classical and quantum bounds differ.** The quantum lower bound uses only the size of the state space: whatever the readout, the probability that the estimate lands within $r$ of $p$, averaged over a uniform prior, is at most $2rD$, which gives a Bayes risk of at least $1/(12D^2)$. The classical bound uses more structure. By the Markov chain tree theorem the stationary weights of a classical chain are polynomials in $p$ with nonnegative coefficients, and a Fisher-information argument then gives $R\ge1/(9D+3)$; a sharper density calculation gives the constants $1/6$ and $\pi^2/64$. The qubit closes most of the gap by holding a continuous signed summary of about $K^2$ tosses inside one factor of two of dimension.

![Log-log plot of worst-case long-run mean squared error against total memory dimension D from 16 to 4096. Two red lines for classical memory fall slowly, like 1/D: a solid line for the simple counter and a dashed line for the lower bound that holds for every classical machine. A green line with circles for one qubit plus a counter falls much faster, like 1/D squared, and crosses below the dashed classical line between D = 64 and D = 128. A purple line with squares, the same design with dephasing 10 to the minus 5 per tick, follows the green line, stays below the dashed classical bound only from about D = 128 to D = 512, then turns upward above it. A dotted green line at the bottom is the lower bound for any quantum memory.](/assets/figures/one-qubit-memory-coin-bias-risk.png "Figure 1 of the paper. Worst-case long-run mean squared error against total memory dimension D, both axes logarithmic. Green circles: the one-qubit counter (second setting), largest stationary error over 1,025 equally spaced biases (a grid value, not a certified maximum). Purple squares: the same design with dephasing ν = 10⁻⁵ per toss. Red: the classical random-replacement counter (solid) and the lower bound for every classical machine (dashed). Dotted: the lower bound 1/(12D²) for any quantum memory.")

**Loss of coherence.** Under dephasing with probability $\nu$ per tick the drift keeps the form $Ax/(x^2+B)$, but $B$ grows like $(4K^2\nu)^2$. A counter tuned for noiseless use therefore has drift of order $K^{-3}$ at fixed $\nu$, and for large $D$ it eventually becomes worse than a classical counter: this is the upturn of the purple curve. Proposition 1 locates the crossover. Proposition 2 shortens the probe to about $1/\nu$ tosses, which keeps the error at order $\sqrt\nu/D$ and therefore a constant-factor advantage over the classical lower bound, about $1/(6D)$, for every large $D$, as long as $\nu$ is below the stated threshold. The paper translates $\nu$ roughly as the ratio of the sample interval to the qubit's coherence time $T_2$: the retuned design asks for a coherence time of more than about $10^4$ sample intervals, independently of the memory size; the noiseless tuning needs about $D^{3/2}$. This translation is indicative only.

![Log-log plot of the dephasing probability per sample against total memory dimension D from 100 to one million. A green curve with circles, the retuned counter of Proposition 2, rises from about 3.7 times 10 to the minus 5 at D = 256 and levels off just below a dashed horizontal line at 9.37 times 10 to the minus 5. A red curve with squares, the fixed counter of Proposition 1, starts near 2.4 times 10 to the minus 5 at D = 128, rises to about 3.1 times 10 to the minus 5 at D = 256, then falls steadily, like D to the minus three halves. The region below the green curve is shaded and labelled: below a curve the qubit counter provably beats every classical machine of the same dimension.](/assets/figures/one-qubit-memory-coin-bias-threshold.png "Figure 2 of the paper. Dephasing levels below which the one-qubit counter is provably more accurate than every classical machine with the same number D of memory states. Squares: the counter tuned for noiseless operation, ν ≈ 0.46 D^(−3/2). Circles: the retuned counter, whose threshold approaches about 9.37 × 10⁻⁵. Each point is the largest ν for which the closed-form bound lies below the classical lower bound, found by floating-point bisection; not a hardware calibration.")

**General noise theory.** For an arbitrary design with a dephasing qubit, Proposition 4 shows that the error cannot fall below order $\nu/D$; the proof views the memory at the dephasing times, where it behaves as a classical chain. At any fixed $\nu>0$ the optimal rate is therefore again of order $1/D$, and an error of order $1/D^2$ needs $\nu$ of order $1/D$ or less. When the qubit is measured and re-prepared on every transfer between bounded groups of labels, Theorem 4 matches this from above at order $D^{-2}+\sqrt\nu/D$, and Theorem 5 adds the finite-time term. For a qubit carried coherently through an unbounded sequence of labels the general bounds $\nu/D$ and $\sqrt\nu/D$ remain apart.

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 30-page paper, which opens with a plain-language overview, a claims table and a notation table, and closes with a plain-English summary and a limitations list. Independent scripts check what can be computed:

- `est_exact.py` derives the drift symbolically for both settings, with and without dephasing, verifies the drift identity $\mathbb E[\Delta V\mid x]=2B-1-(4A-6)x^2$, checks the exact stationary law in 84 rational cases against the proved bounds, and solves the full Bloch-vector stationary equations under every-tick dephasing in 90 cases (largest difference from the counter chain below $10^{-10}$);
- `retuned_check.py` and `retuned_threshold.py` check the retuned counter of Proposition 2 symbolically and in 108 full Bloch-vector cases (no violation of the bound) and compute its thresholds;
- `figures.py` draws both figures from the stationary law;
- the earlier test programs in `code/original-checks/` (with recorded outputs) check the coherence formula, the window bound by exhaustive enumeration of 745 transition tables, 1,188 promotion cases and 10,404 probe identities for the multiscale constructions, the event chain of Proposition 4 and the classical constants on smooth designs.

These checks test specific identities, constants and examples. They support the proofs and are not part of them. At release the frozen package was replayed once from a fresh copy on one thread: all four scripts reproduced every recorded output byte for byte, and the rebuilt paper matched. A deliberately altered recorded output and an altered constant in a check were both rejected. GitHub CI on Linux reruns the four scripts; their outputs matched the record exactly.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. An internal AI-assisted review read the paper from five perspectives, and a second AI system audited the proofs adversarially in two rounds (Theorem 1 and the noise claims; Theorems 2 to 5 and the dephasing lower bound; then the new Section 5 and the rewritten front matter). The audits reported no critical or major defect. The points they raised were fixed: for example, Proposition 2 now states the limits on the probe parameter that keep the update a valid channel, and the thresholds are described as values of a sufficient certificate. This is internal checking, not peer review, and nothing is formalised in a proof assistant.

**Limitations.**

- Memory is counted by Hilbert-space dimension. The qubit is used as one continuous quantity that an ordinary device storing one exact complex number could imitate (Remark 1). The comparison is with finite classical memory, not with analogue memory.
- The separation holds for clock-free machines with one fixed rule and for yes/no samples. A classical machine with a public clock and a known horizon reaches error of order 1/D² at that horizon, and for Gaussian samples classical finite-memory rules can already reach a quantisation-limited rate.
- The simple counter changes its estimate only about once every K² tosses, so it converges slowly from a poor start: at K = 127 its worst-case error still exceeds 0.24 after 16,130 tosses.
- Theorems 2 and 5 have astronomically large constants. They establish orders of magnitude, not practical designs, and no program evaluates them numerically.
- The noise results assume independent, unobserved, complete dephasing in a fixed basis. Systematic phase drift, amplitude damping and preparation or readout errors are treated only through the precision bounds of Section 11. The matching order √ν/D is proved only in the transfer model of Section 9.
- The thresholds are values of a sufficient certificate found by floating-point bisection of explicit bounds; exceeding them removes the guarantee but does not prove the advantage is lost. Grid values in Figure 1 are not certified maxima.
- The exact finite-D optimum and the optimal classical error at one isolated readout time remain open.

## Relationship to earlier work

Finite-memory inference goes back to Cover (1969) and Hellman and Cover (1970, 1971), with the finite-sample problem treated by Cover, Freedman and Hellman (1976) and a later account by Kontorovich (2012). Wagner (1972) allowed time-dependent transitions and Samaniego (1973) studied transfers between adjacent states. Leighton and Rivest (1986) proved the classical order 1/D under a fixed randomised update, and Berg, Ordentlich and Shayevitz (2021) showed that deterministic updates attain it; their 2024 survey covers the area, and their 2025 paper analyses mixing of the evenly spaced chain. The sharp constants here answer asymptotically the uniform-prior question of Leighton and Rivest and give the asymptotic constant for their worst-case question. Hellman (1974) showed that for Gaussian samples time-invariant classical rules reach a quantisation-limited error, and Wu, Wang and Deng (2026) show that a classical machine with a public time index reaches order 1/D² at a prescribed time; both bound the scope of the separation. On the quantum side, quantum finite automata (Kondacs and Watrous, 38th Annual Symposium on Foundations of Computer Science; Ambainis and Freivalds, 39th Annual Symposium on Foundations of Computer Science), one-qubit savings (Galvão and Hardy 2003; Le Gall 2009) and quantum models of stochastic processes (Gu, Wiesner, Rieper and Vedral 2012; Chen and coauthors 2026) are related in spirit. Aaronson and Drucker (2011) showed that a qubit can distinguish two nearby coin biases, and Kindler and O'Donnell (2017) showed that no single finite quantum automaton can tell a fair coin from every biased one; here the target is a continuum of estimates. No closed timelike curve, quantum access to the data or coherent copy of the sample history is used (contrast Aaronson and Watrous 2009). The literature comparison rests on a search of limited scope, up to 12 December 2026, and the paper makes no priority claim.

A companion release from the same batch, [Parity through a Deutsch loop](/releases/deutsch-ctc-parity-quadratic-queries/) ([doi:10.5281/zenodo.25136353](https://doi.org/10.5281/zenodo.25136353)), studies how the size of a returning classical or quantum register trades against input queries in Deutsch's theoretical model of closed timelike curves, including a coin-bias parity task for finite-memory machines. This paper does not depend on it.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on memory-limited statistics and streaming | Sharp classical constants 1/6 and π²/64, a classical time-window bound, and a clean quantum comparison point | The quantum comparison counts Hilbert-space dimension; a clock changes the classical problem |
| Quantum information and quantum automata researchers | An explicit one-qubit estimator with a matching 1/(12D²) lower bound, and a general theory of a dephasing qubit memory | The qubit acts as one continuous register; the gain is per unit of memory, not per sample |
| Experimental and sensing researchers | Certified noise thresholds expressed as a coherence time of about 10⁴ sample intervals | No hardware model; gate, preparation and readout errors are treated only through control precision |
| Interested non-specialists | How one quantum bit can stand in for many ordinary states in a simple counting task, and why that comparison is subtle | Unrefereed candidate; not formalised; no device is proposed |

## Why the problem matters

Devices that summarise long data streams in a small fixed memory, from sensors to network monitors, face exactly the trade-off studied here. The classical answer, error of order 1/D, has been known since the 1980s. Asking what one qubit adds isolates a precise question about how quantum memory should be counted against classical memory, and the answer shows both a real gain and its boundaries: it disappears against analogue memory, against a clock and under too much dephasing. The noise thresholds turn the abstract comparison into a concrete coherence requirement.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) and one thread (`export OMP_NUM_THREADS=1`). Assertions must stay enabled. The scripts check by `assert` and do not refuse `python -O`, under which their checks would be skipped, so never run them with `-O`:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
uv run --no-project --python 3.12 --with numpy==2.3.5 --with sympy==1.14.0 --with mpmath==1.3.0 python3 code/est_exact.py
uv run --no-project --python 3.12 --with sympy==1.14.0 --with numpy==2.3.5 --with mpmath==1.3.0 python3 code/retuned_check.py
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with mpmath==1.3.0 python3 code/retuned_threshold.py
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with matplotlib==3.10.7 python3 code/figures.py
shasum -a 256 -c SHA256SUMS            # the regenerated outputs should still match
```

Each script overwrites its own outputs next to itself, so the second digest check shows whether they were reproduced; together the scripts take well under a minute. `ENVIRONMENT.txt` states the tolerance that the Linux CI comparison allows for the last printed digit. `tectonic manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Close the gap between ν/D and √ν/D for a qubit carried coherently through an unbounded sequence of labels.
- Determine the optimal classical error at one isolated, prescribed readout time.
- Find the exact finite-D minimax error, classical or quantum, at small memory sizes.
- Give a practical anytime design with moderate constants in place of the multiscale construction of Theorem 2.
- Extend the noise thresholds to amplitude damping, systematic phase drift and readout error.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (30 pages) and its LaTeX source |
| `code/est_exact.py`, `code/retuned_check.py`, `code/retuned_threshold.py`, `code/figures.py` | Checks written for this version, with outputs `est_exact.txt`, `noise_threshold.csv`, `retuned_threshold.txt`, `retuned_threshold.csv`, `figures.txt` and both figures |
| `code/original-checks/` | Earlier test programs with their recorded outputs in `results/` and the CSV files they write |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims and checks |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment and CI tolerance |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-TEXT.md`, `LICENSE` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code |
