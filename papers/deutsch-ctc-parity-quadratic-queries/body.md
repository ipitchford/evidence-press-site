## Summary

**The picture.** Deutsch's model of a closed timelike curve is a thought experiment from theoretical physics about time travel. It is a purely theoretical model: no known physical mechanism produces it, and nothing in this release suggests one. Computer scientists use it as a precise mathematical setting. Picture a calculation done in rounds. Each round may read some bits of a long input and use as much scratch paper as it likes, but only one small register (a notebook) survives from one round to the next, and Deutsch's rule demands that the notebook end each round in exactly the state in which it began. Earlier work asked what such loops can compute at all. This release asks a sharper question: how much of the input must each round read, given the size of the notebook?

**The question.** To decide the parity of *n* bits (whether the number of ones is odd), with a notebook of *D* ordinary states or a quantum notebook with *D* levels, how many input bits must each round read, when the answer has to be right at every state that satisfies Deutsch's rule?

**What this release shows.**

> **An ordinary notebook of *D* states needs about *n*/*D* input reads per round; a quantum notebook of dimension *D* needs only about *n*/*D*², and no fewer will do.** A quantum state of *D* levels is described by about *D*² numbers rather than *D*, and the construction uses them all.

- **The main bound.** Parity needs Θ(max{1, *n*/*D*}) queries per round with *D* classical labels and Θ(max{1, *n*/*D*²}) with a quantum register of dimension *D* (Theorem 1). The lower bounds come from one polynomial; the quantum construction tunes two ladders of levels so that they line up exactly when the count is odd.
- **An oracle consequence.** Relative to a specially built oracle, returning qubits need asymptotically about half as much width as returning classical bits (Corollary 1). This is a relativised result and says nothing about unrelativised complexity classes.
- **A little noise is tolerated, but very little.** The construction keeps working if each round adds noise up to about 2⁻³⁰*N*⁻³ (Corollary 2). In numerical solutions for *N* ≤ 32 it fails at about 32 times that level, many orders of magnitude below the error rates of present quantum hardware.
- **Two parties.** When one party holds the notebook and the other holds half of an inner-product input, the cost per round is matched exactly, but only if the parties have private coins; shared randomness defeats the lower bound (Theorem 2).
- **Biased coins.** Deciding whether a coin's bias *k*/*N* has even or odd *k* needs about *N*² ordinary memory states but only about √*N* quantum levels (Theorem 3). This result is about ordinary finite-memory machines and does not need the time-travel model.

**What this does not claim.** Every result except the coin result concerns a mathematical model with no known physical realisation. The query counts are per round, not total work: actually running the rounds from an arbitrary start is guaranteed to give the answer only after order *N*³ rounds (about 1.14 × 10¹² for *N* = 8). The noise tolerance is tiny. The oracle result is relativised, and Theorem 2 holds only with private coins.

## Summary for specialists

A loop is a channel $\Phi_x$ on a returning register of $D$ classical labels or Hilbert dimension $D$, with internal randomness averaged inside the channel; it decides $f$ if the readout is correct with probability at least $2/3$ at every fixed state $\Phi_x(\rho)=\rho$ (the convention of Aaronson and Watrous). $q$ is the worst-case number of input queries in one pass; $s=D$ (classical) or $s=D^2$ (quantum).

- **Sign polynomial (equation (1)).** For any loop, $2qs\ge\deg_\pm(f)$: the decision is the sign of one real polynomial in the input bits of degree at most $2qs$, obtained from the reset average $v_z$ and the adjugate of $I-(1-z)M_x$.
- **Theorem 1.** $q_{\text{classical}}=\Theta(\max\{1,n/D\})$ and $q_{\text{quantum}}=\Theta(\max\{1,n/D^2\})$. The quantum upper bound: with $m$ levels in each of two lists, $A_j=w-(2j+1)$ and $B_k=2mk$, the mean Hamiltonian has a coincident pair, hence a dark vector orthogonal to the loss direction, exactly when the sampled weight $w$ is odd.
- **Lemma 1 and Proposition 1.** With $r=2^{-8}$ and $\delta=r/(256dN^2)$, the loop is correct with probability at least $7/8$ at every state with $\|\rho-\Phi(\rho)\|_1\le\delta r/(16d)=2^{-29}N^{-3}$, and it has a unique fixed state.
- **Corollary 1.** For every fixed $0<\alpha<1$ there is an oracle and a unary language decidable with $w$ returning qubits and one classical query per pass that no polynomial-query machine decides with $(2-\alpha)w$ returning bits or $(1-\alpha)w$ returning qubits.
- **Corollary 2.** Per-pass noise $\mathcal N$ with $\|\mathcal N-\mathrm{id}\|_\diamond\le\delta r/(16d)$ is tolerated at every fixed state; level-basis dephasing with probability $\gamma\le2^{-30}N^{-3}$ suffices. Numerically ($m\le4$) the worst-case success crosses $7/8$ at about $9.1\times$ and $2/3$ at about $32\times$ the proved level.
- **Theorem 2.** With private coins and no shared entanglement, inner product with one party holding the register costs $\Theta\big(n/s+\log_2(2+n/\log_2(s+1))\big)$ bits or qubits per pass.
- **Theorem 3.** For a time-homogeneous finite machine reading Bernoulli($k/N$) samples, deciding $k \bmod 2$ needs $\Theta(N^2)$ classical states (via the Markov chain tree theorem and the total variation of the log-odds derivative) and quantum dimension $\Theta(\sqrt N)$.

## Technical account

![Left: at weight 7 the two lists of mean levels A and B share one level; at weight 8 they share none. Right: over all weights 0 to 18, short ticks for list A against lines for list B, with circles marking the coincidences, which occur exactly at odd weights](/assets/figures/deutsch-ctc-parity-quadratic-queries-levels.png "Figure 1 of the paper. The coincident-level construction for m = 3 (N = 18 sampled bits, d = 6 active levels): a coincidence, and so a dark vector of the mean Hamiltonian, occurs at every odd weight, exactly once, and at no even weight.")

**Why a quantum register can do more.** A probability vector over $D$ labels has $D$ real coordinates and a density matrix of dimension $D$ has $D^2$. The lower bound turns this into a polynomial degree: after $q$ queries each entry of the pass's matrix has degree at most $2q$ in the input bits, and the consistent state is a ratio of determinants, so the decision is the sign of a polynomial of degree at most $2qs$. Parity needs degree $n$, which gives $q\ge n/(2s)$.

**The construction.** Divide the input into $N=2m^2$ balanced blocks and let each pass sample one block's parity $y_i$. The register has an inactive level and $2m$ active levels. From inactive, the pass enters the uniform mixed active state with small probability; from active, it applies a phase rotation by a diagonal Hamiltonian whose levels depend on $y_i$, then measures leakage along the uniform direction. Averaged over the sampled block, the two lists of mean levels move with the Hamming weight $w$ of the block parities, and they coincide exactly when $w$ is odd (Figure 1). At a coincidence a superposition of the two levels is orthogonal to the leak and is, on average, almost untouched by it, so the register stays active for odd weights and drains for even ones. Each individual update has no degenerate levels; the coincidences live only in the average, which is why the averaged-channel convention is essential.

![Dephasing probability per update against the number of sampled bits N on log-log axes: squares on a line for the proved sufficient level and circles on a parallel line about 32 times higher for the observed failure point](/assets/figures/deutsch-ctc-parity-quadratic-queries-noise.png "Figure 2 of the paper. Squares: the dephasing probability per update that Corollary 2 proves sufficient, 2^-30 N^-3. Circles: where the worst-case probability of a correct answer falls to 2/3 in a numerical solution of the full channel (m ≤ 4). Both follow N^-3.")

**How much noise.** The proof of Lemma 1 already allows approximate consistency, so any per-pass noise within diamond distance $2^{-29}N^{-3}$ of the identity leaves the answer correct with probability at least $7/8$ (Corollary 2). For level-basis dephasing the numerical solutions show that this $N^{-3}$ scaling is real for this construction: the observed $2/3$ crossing follows the same power law with a constant only about 32 times larger. At $N=8$ the proved level is about $2\times10^{-12}$ per update. Whether any construction tolerates constant level-basis dephasing is open; constant reset noise, the paper shows, forces $q=\Omega(\varepsilon n)$.

**Time to an answer.** Read as an ordinary repeated process, a pass with occasional resets gives a correct answer with probability at least $3/4$ after $2^{30}\ln 8\cdot N^3=O(N^3)$ passes from any start (a sufficient bound). This is why the per-pass counts must not be read as total work.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof. Three programs check the construction for small sizes. `code/original-checks/check_loop.py` solves the stationary equations with rational phases at 75 digits for $m\le4$ and exactly for $m\le2$; `code/parity_loop.py` independently builds the whole update channel, finds a one-dimensional fixed space at every weight for $m\le4$ (residual below $3\times10^{-15}$), reproduces the acceptance extremes, and locates the noise crossings; `code/original-checks/channel_checks.py` evaluates the reset channel at $N=8$. At release the package was replayed once from a fresh copy (Python 3.12, one thread). The outputs of `parity_loop.py` and `check_loop.py` and both data tables were reproduced byte for byte. Six floating-point lines of `channel_checks.py` agreed with the recorded output to about 12 significant figures (largest relative difference $3.3\times10^{-11}$). Those six lines are compared with declared tolerances, not byte for byte: the risk values to a relative difference of $10^{-9}$, and the residuals must be at most $10^{-12}$. On Linux the residual column of `parity_loop.py` also differs in its last digits (values between $4\times10^{-17}$ and $3\times10^{-15}$) and is compared against a bound of $10^{-12}$. Every other output is compared exactly. GitHub CI on Linux reruns all three programs; two deliberately altered copies of recorded outputs were rejected by the comparison.

**Who checked what.** The questions, proofs, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: a break attempt against the literature; a five-perspective AI-assisted review; adversarial proof audits by a second AI system in two rounds, first of Theorem 1, Lemma 1, Proposition 1, the corollaries and the noise claim, then of the rewritten paper including Theorem 2; and independent code with exact arithmetic for small cases. The audits reported no critical or major defect. The points they raised were fixed: for example, every implemented update is now unitary on the register, the reading time is described as a sufficient bound, and the observed noise failure point is kept separate from the proved guarantee. These are internal checks, not **peer review**: no independent human has read the proofs, and the proofs are **not formalised** in a proof assistant.

**Limitations.**

- *Model.* Deutsch's consistency condition is a purely theoretical model with no known physical realisation. The results use correctness at every fixed state and internal randomness averaged inside the channel; branchwise consistency, postselected closed timelike curves and other rules are different models, not analysed here.
- *Resource.* Query counts are per pass, not total work; the $O(N^3)$ reading time is a sufficient bound only.
- *Noise.* The proved tolerance is tiny ($2^{-30}N^{-3}$ for dephasing), and the numerical crossings cover one noise model and $N\le32$ only; no asymptotic constant and no uniqueness under noise are claimed.
- *Oracle.* Corollary 1 is a relativised separation for one constructed oracle.
- *Communication.* Theorem 2 depends on private coins and no shared entanglement.
- *Generality.* The lower bound holds for every Boolean function, but matching constructions are given only for parity. Constants are chosen for clean proofs, not optimised.

## Relationship to earlier work

Deutsch (1991) introduced the consistency condition. Aaronson and Watrous (2009) fixed the every-fixed-state convention used here and showed that loops with polynomially many returning bits or qubits decide exactly PSPACE. O'Donnell and Say (2014, 2018) and Say and Yakaryılmaz (2012) studied loops with logarithmically or constantly many returning bits or qubits; Bacon (2004) and Brun (2003) gave early computational uses of closed timelike curves. Those constructions were free to change the number of input queries by polynomial factors, which is the quantity counted here. Bennett, Leung, Smith and Smolin (2009) raised the "linearity trap"; it does not apply here because inputs are fixed classical strings and correctness is required at every fixed state. Lloyd and colleagues (2011) studied postselected closed timelike curves, a different model, and Bub and Stairs (2014) discussed signalling. Known ingredients are credited where used: the polynomial method (Beals, Buhrman, Cleve, Mosca and de Wolf 2001), sign rank (Forster 2002), dark states (Le, Donati, Severini and Caruso 2018), the Markov chain tree theorem (Anantharam and Tsoucas 1989), the finite-memory counter of Samaniego (1973) as described by Leighton and Rivest (1986), the Solovay–Kitaev algorithm (Dawson and Nielsen 2006), and the earlier work on biased coins of Aaronson and Drucker (2011) and Kindler and O'Donnell (2017). No prior statement of these per-pass bounds was found in a literature check of limited scope; no priority is claimed. A companion release from the same project, [One qubit of memory for estimating a coin's bias](/releases/one-qubit-memory-coin-bias/) ([doi:10.5281/zenodo.25136304](https://doi.org/10.5281/zenodo.25136304)), treats finite-memory estimation of a coin's bias with a one-qubit memory; `code/original-checks/channel_checks.py` here is the same file as in that package, and its other functions test that release's results.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Quantum complexity theorists | A fine-grained, per-pass view of what a returning register contributes | Theoretical model only |
| Query and communication complexity researchers | Sign-degree lower bounds for loops; matched inner-product bounds | Private coins only |
| Finite-memory and automata researchers | $N^2$ against $\sqrt N$ memory for grid parity of a coin bias | Memory, not samples |

## Why the problem matters

Closed timelike curves are a standard test case for how far the rules of quantum mechanics can be stretched, and Deutsch's model is the most studied version. Earlier results said what such loops can compute; they did not say how the work divides between the returning register and fresh reads of the input. Counting queries per pass against register size isolates that division and shows a clean gap between classical and quantum memory, $D$ against $D^2$ coordinates. The same idea gives exact answers for an ordinary question with no time travel at all: how much memory a machine needs to tell coins apart.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with `uv` and Python 3.12, single-threaded (`OMP_NUM_THREADS=1`):

```sh
sha256sum -c SHA256SUMS
uv run --no-project --python 3.12 --with numpy==2.3.5 python3 code/parity_loop.py                                   # about 21 s
uv run --no-project --python 3.12 --with mpmath==1.3.0 --with sympy==1.14.0 python3 code/original-checks/check_loop.py  # about 50 s
uv run --no-project --python 3.12 --with numpy==2.3.5 --with mpmath==1.3.0 python3 code/original-checks/channel_checks.py  # about 12 s
```

Save each program's output and compare it with the recorded outputs using `release/compare_outputs.py` (see "Release checks" in `README.md`): exact comparison everywhere except the six floating-point lines of `channel_checks.py` (risk values at relative $10^{-9}$, residuals at most $10^{-12}$) and the residual column of `parity_loop.py`, which must stay below $10^{-12}$. The programs check their claims with `assert` and do not refuse `-O`, under which those checks would be skipped; never run them with `-O`. `code/make_figures.py` redraws both figures; the regenerated PDFs differ only in their creation date.

## The most valuable next projects

- A construction that tolerates constant level-basis dephasing per pass, or a proof that none exists.
- Matching per-pass constructions for Boolean functions other than parity, where the sign-degree lower bound may or may not be tight.
- A lower bound on the time for an ordinary repeated process to reach a readable state, to match the $O(N^3)$ sufficient bound.
- The communication cost of inner product per pass with shared entanglement.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (20 pages) and its LaTeX source |
| `code/parity_loop.py`, `code/parity_loop.txt`, `code/parity_dephasing.csv` | Independent full-channel solve with and without dephasing, and its outputs |
| `code/original-checks/` | Stationary equations at 75 digits and exactly (`check_loop.py`), the reset channel at $N=8$ (`channel_checks.py`), and their recorded outputs |
| `code/make_figures.py`, `code/fig-levels.pdf`, `code/fig-noise.pdf` | The two figures and the script that draws them |
| `release/compare_outputs.py` | The output comparison used at release and in CI, with its declared tolerances |
| `README.md`, `AI_INDEX.md` | Guide and claim map |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `LICENSE-TEXT.md`, `LICENSE`, `CITATION.cff`, `SHA256SUMS` | Licences (text CC0-1.0, code MIT), citation, digests |
