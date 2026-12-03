## Summary

**The setting.** An observer may prepare two matter states that ordinary quantum mechanics treats as perfectly
distinct: a measurement that accepts the first would never accept the second. A closed universe, one with a compact
spatial slice and no boundary, makes this hard to describe. Some gravitational path integrals assign such a universe
only one physical state, so any two preparations would define the same quantum state.

**The proposal being tested.** Harlow, Usatyuk and Zhao (HUZ, 2026) proposed a way out: keep a copy of the observer's
classical record when computing inner products. Different preparations then give different vectors. But gravity
changes their lengths and gives them a random overlap. To ask how likely the observer is to confuse the two
preparations, both states must be normalised in the same realisation of the theory before averaging. Averaging the raw
inner products answers a different question, because realisations with large norms count for more. HUZ identified this
normalised average and left it unevaluated.

**What this release does.** It evaluates that normalised probability in the two-dimensional topological model with
free particle paths that HUZ used, and then asks a stronger question: when does the same encoding keep *every* state
in a prescribed, growing space of matter states distinct?

> **Same purity, different errors.** Two observers whose records look equally mixed can protect a large matter space
> very differently. What matters is the single largest record weight, not the usual purity measure.

- **One pair of states.** Within each gravitational sector, the confusion probability follows a classical correlation
  distribution. Even a very large observer keeps a floor of residual overlap, set by the size of the sector.
- **Which average?** At the smallest allowed Poisson mean, four, the residual mean squared overlap is about
  **0.3296** when realisations with nonzero preparations are sampled equally, and **0.2** when they are weighted by
  their norms. These are two different ensemble experiments.
- **A whole matter space.** The encoding preserves every state of a growing matter space if and only if the number of
  matter dimensions is small compared with both the gravitational sector size and one over the largest observer
  weight.
- **A worked contrast.** In the paper's example, two observers with exactly the same purity have limiting worst-case
  squared overlap **0** and **1/9**. Finitely many heavy weights give an explicit limiting error.

The results concern this specified model and its fixed encoding. They do not give a universal limit on observers in
quantum gravity.

## Summary for specialists

This section uses the paper's notation. Work in the orientable topological model of HUZ §4.2 with free worldlines,
distinct real orthogonal matter labels, observer record weights $p_a>0$ with $\sum_a p_a=1$, and $x=e^{-2S_0}$. Given
a sector $N=n$, the amplitudes are $Z=\sqrt{x}\,AB$, with $A$ ($r\times n$) and $B$ ($n\times k$) independent standard
real Gaussian matrices. $N$ is Poisson with mean

$$\lambda=\frac{1}{x(1-x)},$$

conditioned on $N>0$ (nonzero preparation norms). This is the Peng–Tian–Yu doubleton ensemble. With $P$ the diagonal
matrix of record weights, the transition probability between encoded preparations $i\neq j$ is

$$Q_{ij}=\frac{G_{ij}^2}{G_{ii}G_{jj}},$$

$$G=Z^{\mathsf T}PZ .$$

**Theorem 1 (sector law).** For $r\ge2$ equally weighted records and sector size $n\ge2$, $Q$ has an explicit density:
the classical correlation-coefficient law, a member of the beta-hypergeometric family. Its mean $F(r,n)$ is a
hypergeometric series, and the whole law is symmetric under $r\leftrightarrow n$. For example $F(2,2)=\log 2$ and
$F(2,3)=2(1-\log 2)$.

**Mixture and floor.** Summed over sectors, for $r\ge2$ the distribution has an atom at $Q=1$ of size
$\lambda/(e^\lambda-1)$. As $r\to\infty$ the mean tends to $L(\lambda)=\mathbb E(1/N\mid N>0)$. At the smallest
allowed value $\lambda=4$ (at $x=1/2$) this floor is $0.3296264$, against $1/\lambda=0.25$. Sampling realisations in
proportion to $G_{ii}G_{jj}$ instead gives a large-flat-observer limit $1/(\lambda+1)$, which is $0.2$ at $\lambda=4$.
Every real observer spectrum, and every Hermitian record density, has mean at least $L(\lambda)$; this is a bound on a
mean, not on each pair.

**Four-boundary coefficient.** With $h=(1-x)^{-1}$ taken outside, the connected four-boundary coefficient is
$x(1-x)=1/\lambda$ under the stated surface rules. HUZ Eq. (4.11) prints $x(1+x)$ in that position. The label and
pairing multiplicities agree with HUZ, so this discrepancy under the stated surface rules is confined to the genus
factor. It leaves the leading $x$ term of HUZ Eq. (4.12) intact.

**Theorem 2 (uniform preservation).** Let

$$K=n^{-1}B^{\mathsf T}A^{\mathsf T}PAB$$

on a prescribed $k$-dimensional matter space, with $p_*=\max_a p_a$. The weights are deterministic and the space is
chosen independently of the amplitudes. For any sequence with $k\to\infty$, three statements are equivalent:
$\|K-I_k\|_{\rm op}\to0$ in probability; with probability tending to one the map is injective, and the largest overlap
between normalised images of orthogonal matter rays tends to zero in probability; and

$$\frac{k}{n}\to0\quad\text{and}\quad k\,p_*\to0 .$$

Under Poisson mixing with $S_0\to\infty$, $k/n$ becomes $k/\lambda$. Complex Hermitian observer densities $\Omega$
obey the same criterion with $k\|\Omega\|_{\rm op}\to0$, as a mathematical extension of the real model.

**Same purity, different errors.** Two observers with identical purity $s_2=\sum_a p_a^2$ can differ. In the paper's
construction ($k=h$, $n=h^3$, $h^4$ records, $s_2=h^{-2}$ for both), one satisfies the criterion while the other has
extreme eigenvalues tending to 2 and 1 and limiting worst squared overlap $1/9$.

**Proposition 3 (finite heavy weights).** Suppose finitely many weights in either independent factor satisfy
$k p_j\to c_j$ and $k w_l\to d_l$, with all other weights small compared with $1/k$. Then the top eigenvalues converge
to the values $1+c_j$ and $1+d_l$, all others converge to one, and the worst squared overlap converges to
$[C/(2+C)]^2$, where $C$ is the largest of the $c_j$ and $d_l$. With strengths $(1.5, 0.5)$ and $(1, 0.25)$ the limit
is $9/49$.

## Technical account

**From surfaces to Gaussian matrices.** Each labelled boundary carries one observer endpoint and one matter endpoint,
and free worldlines pair endpoints of like species and equal labels. Summing handles on a connected surface with $b$
boundaries gives weight $\lambda x^{b/2}$. A compound Poisson sum of products of Gaussian vectors reproduces exactly
these weights through the moment–cumulant relation. Its moment generating function is

$$\exp\{\lambda[D^{-1/2}-1]\},$$

$$D=\det(I-xJ^{\mathsf T}J),$$

which Peng, Tian and Yu already wrote for their multi-flavour doubleton ensemble. The paper uses this known
representation; its contribution is to evaluate a ratio of the resulting random inner products.

**The sector law.** Given the left factor, the two encoded columns are Gaussian vectors with a common random
covariance, so $Q$ is the squared cosine of the angle between them. This is the setting of the classical correlation
coefficient, and the density is a specialisation of a known formula (Ly, Marsman and Wagenmakers; Letac and
Piccioni). For general observer spectra, a spatial-sign covariance integral (Dürre, Tyler and Vogel) gives the mean as
a one-dimensional quadrature.

**Uniform preservation.** Conditioning on one factor writes $K$ as a product of two independent weighted Wishart
matrices. A weighted Gaussian concentration bound over a net proves sufficiency. For necessity, a variance bound forces
the purity to vanish and the sector size to grow. The heaviest weight in each factor then gives a Rayleigh-quotient
obstruction, so both $k/n$ and $k p_*$ must vanish. A trace estimate pins both extreme eigenvalues to one, and the
sharp Wielandt angle inequality (Lin and Sinnamon) converts the extreme eigenvalues $M\ge m$ into the largest overlap
$(M-m)/(M+m)$ between orthogonal inputs. The worst pair may depend on the realised matrix.

**Comparison with codes and thermal probes.** In HUZ's simple Haar code the common Gaussian row lengths cancel after
normalisation, leaving a single factor; their Appendix B already contains the structured two-factor mechanism. A
thermal example with an explicit joint Gaussian probe law gives intermediate weights $\pi_j\pi_l$ (Boltzmann weights)
and the criterion $k(\max\pi)^2\to0$. An eigenstate-thermalisation (ETH) second moment alone does not supply that joint
law (Jafferis et al.).

## Evidence, assurance and limitations

The universal and asymptotic claims rest on the written proofs in the 15-page manuscript. Eight Python programs check
selected finite cases: exact enumeration of the four-boundary partitions with a symbolic genus sum, exact
repeated-label surface moments through eight boundaries, exact algebra for the same-purity example, numerical
integration of the densities, and seeded Monte Carlo sampling with standard errors. Numerical quadrature and Monte
Carlo values are not interval-certified, and no finite run proves an asymptotic statement.

The publisher replayed all eight programs from a fresh copy under normal and optimized Python (CPython 3.11.14, pinned
packages). Each suite enforced 2,728 explicit checks, and all nine generated result files, including the figure,
matched the archived files byte for byte. Deliberately wrong four-boundary and Hermitian values were rejected in both
modes. GitHub Actions repeats the replay on Linux on every push, comparing floating-point values within a declared
relative tolerance of $10^{-9}$.

Preparation and review were AI-assisted and led by Codex. A lead using Codex (gpt-6-astra) prepared the candidate; the
cited works were read by members of the internal team. A five-role review by Codex workers (simulated roles of one
model) was followed by one revision round, a bounded extension (Proposition 3) and two further same-model proof checks.
A cross-model audit by Claude, recorded as AI-assisted adversarial review, independently re-derived the four-boundary
coefficient two ways, checked the sector law by density integration and its own simulation, followed the
uniform-preservation proof line by line, and checked the Hermitian extension and Proposition 3. It found no blocking
issue. Its requests were applied without changing any theorem: a larger Monte Carlo validation with a tighter gate, a
corrected description of the ensemble, plainer abstract wording, an explicit statement that the HUZ comparison
concerns only the genus factor, two added citations and a fuller mixing argument. This is an unrefereed candidate with
internal AI-assisted review only; no external peer review and no independent external verification is claimed.

Limits:

- The setting is a free-worldline topological model with independent real Gaussian amplitudes. Interacting matter,
  Jackiw–Teitelboim gravity and other dynamics are outside its scope.
- The uniform theorem concerns a prescribed matter space and the unchanged encoding. It does not optimise observer
  operations, and its worst pair is chosen after seeing the realised matrix.
- The two sampling conventions (conditioning on nonzero preparations, or weighting by norms) are different ensemble
  experiments; neither gives a probability for every individual pair.
- The Hermitian-density treatment is a mathematical extension that needs a compatible real structure to be physical.
- The thermal example assumes an explicit joint Gaussian probe law.
- The four-boundary result is a discrepancy with the printed HUZ coefficient under the stated surface rules, confined
  to the genus factor. It has not been confirmed by the original authors.
- The literature search was of limited scope and is not a novelty certificate.

## Relationship to earlier work

Harlow, Usatyuk and Zhao (2026) introduced the observer prescription, identified the normalisation problem and computed
unnormalised moments, leaving the normalised average unevaluated. Peng, Tian and Yu (2021) supplied the Poisson
mixture of Gaussian-product ensembles, and Usatyuk, Wang and Zhao (2024) derived the same Poisson parameter in a
single-matter model. The finite-sector law is a classical correlation formula, and HUZ's Appendix B already contains
the two-factor code mechanism.

Later work changes the prescription or the reconstruction. Akers et al. (2025) compare record-copy and worldline rules
in holographic maps. Harlow (2026) adds observer creation and annihilation in a Hartle–Hawking construction.
Higginbotham (2026) shows that improved reconstruction operators can change operational errors. This paper keeps the
record-copy rule, encoding and projector fixed.

Its contributions are the evaluation of the normalised probability with its sector mixture and reference-state
statistics, the four-boundary comparison, and the if-and-only-if criterion for uniform preservation with its
finite-error consequences. The concentration and angle inequalities used in the proof are standard.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers on observers in closed universes | Exact normalised-overlap formulas and a uniform preservation criterion as benchmarks for the record-copy rule | Free-worldline Gaussian-product model and fixed encoding only |
| Researchers on random quantum encodings | A product-model converse: purity alone does not control worst-case error | Deterministic weights; matter space chosen independently of the amplitudes |
| Random-matrix and probability researchers | A worked use of correlation laws, weighted Wishart concentration and finite-rank outliers | The probability tools are established; the contribution is their use in this model |
| Students of quantum gravity | A concrete case where "which average?" changes the answer (0.3296 against 0.2) | Different sampling conventions are different experiments |

## Why the problem matters

If a closed universe has only one state, an observer inside it needs some other way to describe ordinary quantum
mechanics. The observer prescription offers one, but it only helps if distinct preparations stay distinguishable with
useful probability. Evaluating the correctly normalised probability shows what the prescription actually delivers in
its simplest model. The uniform criterion shows how large a matter space a single observer can support before errors
appear somewhere in it, and why one unusually probable record matters more than overall purity.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or GitHub and read `README.md`, then `observer.pdf` and `ASSURANCE.md`.
2. Install Python 3.11 or later with the packages in `requirements.txt`.
3. From the package directory run `python -B run_checks.py --out-dir ../replay-normal-new` and
   `python -B -O run_checks.py --out-dir ../replay-optimized-new`. Each destination must be new. The suite takes about
   half a minute and runs one program at a time with one numerical thread.
4. Run `python -I -B compare_outputs.py ../replay-normal-new` to compare the new results with the shipped ones (add
   `--exact` in the recorded macOS environment).
5. Rebuild the paper with `latexmk -pdf -halt-on-error observer.tex` if wanted.

`REPLAY_RECEIPT.md` and `ENVIRONMENT.txt` record the publisher's replay; `AI_INDEX.md` maps each claim to its proof
location and program.

## The most valuable next projects

- Extend the probability law and uniform criterion beyond free worldlines, for example to Jackiw–Teitelboim gravity
  or interacting matter.
- Determine the discrimination capacity when the observer may optimise its operations rather than use the fixed
  encoding.
- Map the limiting error when the number of heavy observer weights grows with the matter dimension.
- Identify physical observers whose complex record densities carry the compatible real structure the Hermitian
  extension needs.
- Replace the joint Gaussian thermal probe law with an ETH model that specifies higher correlations.

## What is in the evidence package

| File | Contents |
|---|---|
| `observer.pdf`, `observer.tex`, four TeX inputs | The 15-page paper and its source |
| `verify_*.py` (eight), `verification_support.py`, `run_checks.py` | Finite checks with explicit gates active under `python -O`; sequential driver |
| Seven JSON result files, `capacity_simulation.csv`, `overlap_floor.pdf` | Shipped outputs and the figure |
| `compare_outputs.py` | Compares a new run with the shipped results |
| `README.md`, `AI_INDEX.md`, `ASSURANCE.md` | Orientation, claim map and assurance scope |
| `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json` | Internal review record; prior-art, limitation and extension records |
| `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `.github/workflows/replay.yml` | Publisher replay and continuous integration |
| `refs.bib`, `CITATION.cff`, `.zenodo.json`, `MANIFEST.sha256` | Bibliography, citation metadata and file hashes |
| `LICENSE`, `LICENSE-CODE` | CC0-1.0 for text, figure and data; MIT for code |
