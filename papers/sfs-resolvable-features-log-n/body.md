## Summary

**The question.** The site-frequency spectrum (SFS) records, for a sample of $n$ genomes, how many mutations are carried by exactly $b$ of them. It is one of the most widely used summaries for reconstructing how the size of a population changed in the past. Data are noisy, so only a limited number of independent "features" of that history can be told apart. How does that number grow as more genomes are sequenced?

**The answer.** Slowly: like the logarithm of the sample size. Measure changes in population size per unit of log-time, treat the spectrum's counts as Poisson, and count the directions of history whose Fisher information exceeds a noise level $\eta$. That count is $c(\eta)\ln n$ plus a smaller error, with an explicit slope $c(\eta)$. At $\eta=10^{-4}$ the slope is $1.335$, so each doubling of the sample adds about $0.93$ resolvable features. Ten times as many genomes add about three.

**What is new and what is classical.** The counting law for the underlying continuous problem, the finite Laplace transform, is classical (McWhirter and Pike, 1978; Bertero, Boccacci and Pike, 1982). What this paper adds is an exact reduction of the SFS to that problem, with an error bounded uniformly in $n$, and hence the theorem for the SFS with its constant.

**Status.** A full proof, AI-assisted and internally checked, including an adversarial review by a separate AI model whose fixes were all applied. Not peer reviewed; not formalised. The constant in the error term is not evaluated.

## Summary for specialists

Linearise the expected SFS of $n$ genomes around a constant population, with Poisson noise and perturbations $\nu(t)=1+\varepsilon h(\ln t)$ of relative size. The Fisher matrix is

$$\Gamma'_n=D^{-1/2}W_nG'W_n^{\mathsf T}D^{-1/2},$$

where $W_n$ is the Polanski–Kimmel matrix, $G'_{mk}=(a_m+a_k)^{-2}$, $a_m=m(m-1)/2$ and $D=\mathrm{diag}(2/b)$. Let $N(\eta,n)$ be the number of eigenvalues of $\Gamma'_n$ above $\eta$.

**Theorem 1.** For every fixed $\eta\in(0,2)$,

$$N(\eta,n)=\frac{\omega_\eta}{\pi}\ln n+O\bigl((\ln n)^{2/3}\bigr),$$

where $\omega_\eta>0$ solves $2\pi\omega/\sinh(\pi\omega)=\eta$. For $\eta>2$, $N(\eta,n)$ is bounded. The implied constant deteriorates as $\eta\uparrow2$, and nothing is claimed at $\eta=2$.

| $\eta$ | $10^{-2}$ | $10^{-4}$ | $10^{-6}$ |
|---|---|---|---|
| $\omega_\eta$ | 2.572 | 4.194 | 5.761 |
| slope $\omega_\eta/\pi$ | 0.819 | 1.335 | 1.834 |
| per doubling of $n$ | 0.568 | 0.925 | 1.271 |

A feature resolved at $z$-score $z$ corresponds to $\eta=2z^2H_{n-1}/S$, where $S$ is the expected number of segregating sites and $H_{n-1}$ the harmonic number. For example, with $n=1000$ and $S=10^4$, $\eta\approx1.5\times10^{-3}$: the law gives $7.1$ features at $z=1$, and the exact count is $9$.

## Technical account

**Two exact facts.** First (Lemma 2), $\Gamma'_n$ is the Gram matrix of the expected lineage-occupation densities: $\varphi_b(r)$ is the expected number of lineages at time $r$ that subtend exactly $b$ of the $n$ leaves. Second (Lemma 3), Kingman's paintbox gives these densities in closed form, $\varphi_b(r)=\mathbb E[h_b(K(r))]$, where $K(r)$ is the number of blocks of Kingman's coalescent at time $r$ and $h_b$ is explicit.

**A uniform comparison.** $K(r)$ concentrates near $2/r$. Floor-safe Chernoff bounds, tail bounds and fourth-moment bounds for $K(r)$ (Lemmas 5–7), with discrete sum estimates (Lemma 8), show (Proposition 9) that $\Gamma'_n$ lies within a Hilbert–Schmidt distance bounded uniformly in $n$ of the explicit matrix

$$K_n(b,b')=\frac{2\sqrt{bb'}}{(b+b')^2}.$$

**From matrix to symbol.** In the variable $\ln b$, $K_n$ is a discretised truncated convolution on an interval of length $L=\ln n$ whose kernel has Fourier transform $2\pi\omega/\sinh(\pi\omega)$ (Lemma 10). A circulant comparison (Lemma 11) and Weyl's inequalities give the two-sided bound

$$N(\eta,n)\le N_C(\eta-\delta,L)+h^2/\delta^2,$$

$$N(\eta,n)\ge N_C(\eta+\delta,L)-h^2/\delta^2,$$

where $N_C$ counts the circulant's eigenvalues, which are known exactly, and $h$ is an absolute constant. Choosing $\delta$ of order $(\ln n)^{-1/3}$ gives the error $O((\ln n)^{2/3})$. Equivalently, the SFS behaves, up to a bounded perturbation, like a finite Laplace transform with dilation ratio $n$.

**Classical and new.** McWhirter and Pike diagonalise product-kernel transforms by the Mellin transform, which gives the symbol $2\pi\omega/\sinh(\pi\omega)$; Bertero, Boccacci and Pike state a Szegő-type count for the finite Laplace transform proportional to the logarithm of the dilation ratio. The continuum counting law is therefore classical. New here are the Fisher/Gram identity, the paintbox closed form and the uniform Hilbert–Schmidt comparison, and hence the theorem for the SFS with its constant and an explicit error rate. No earlier statement of this result was found in a documented search; no priority is claimed.

## Evidence, assurance and limitations

- **The proof.** A complete written proof, 13 pages. It was revised after an adversarial review of an earlier draft by a separate AI model found repairable gaps (floor-safe Chernoff bounds, a fourth-moment tail, discrete sum estimates and the choice of $\mu_\eta$ for $\eta\ge4/3$); every repair was made. This is AI-assisted internal checking, not peer review.
- **The numerics are sanity checks.** A stable double-precision assembly of $\Gamma'_n$ agrees with exact multiprecision arithmetic to a relative $3.7\times10^{-13}$ or better at $n=10$ to $400$, with identical eigenvalue counts. Exact counts up to $n=6400$ exceed the leading term by between $0.8$ and $2.8$, with no trend. None of this proves a uniform statement.
- **Limitations.** The absolute constant $h$ is proved to exist but is not evaluated. The exponent $2/3$ is not believed to be sharp; the numerics suggest an error of order one, which would plausibly follow from trace-norm control of the edge terms. The theorem concerns the linearisation at a constant population with Poisson noise and log-time geometry; other metrics give other symbols.
- **Sources.** The descriptions of the two classical papers rest on a reading of their full texts made during the adversarial review; the paper says they were not re-read for the final draft.
- **Replay.** The release package was replayed once from a fresh extraction (`verify.sh full`, CPython 3.13, one thread): every output matched the recorded output. GitHub CI on Linux runs the quick mode. This is a producer replay, not an independent reproduction.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; not formalised.

## Relationship to earlier work

Two earlier Evidence Press releases sit next to this one. [What a finite expected spectrum can identify](https://doi.org/10.5281/zenodo.22029532) establishes identifiability fibres for finite expected spectra; its Proposition 1 ($\xi=W_nc$ with $W_n$ invertible) is used in Lemma 2. [The integrated Hausdorff moment release](https://doi.org/10.5281/zenodo.24734348) proves a counting law for Cauchy-type matrices with thresholds that fall with matrix size, a $(\log M)^2$ regime; its method served as a model, but its theorem does not cover the fixed-threshold problem here.

In population genetics, [Terhorst and Song](https://doi.org/10.1073/pnas.1503717112) give minimax lower bounds of order $1/\log s$ in the number of segregating sites $s$, independent of $n$; they do not count resolvable directions. [Baharian and Gravel](https://doi.org/10.1016/j.tpb.2017.12.008) compute Fisher information along single directions. [Rosen, Bhaskar, Roch and Song](https://doi.org/10.1534/genetics.118.300733) show that between $n/2$ and $2n-1$ epochs suffice to fit any expected SFS exactly, which concerns exact fitting rather than noise-limited resolution.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Population geneticists inferring demography | A rule of thumb for how much history a sample can resolve: about $c(\eta)\ln n$ features, roughly one more per doubling at practical noise levels | Local result around a constant population; it says nothing about bias, model error or linkage |
| Study designers | Sequencing more genomes buys resolution only logarithmically; more segregating sites (longer sequence) lowers $\eta$ instead | The constant in the error term is not evaluated |
| Inverse-problems and spectral theorists | A natural statistical instance of the finite Laplace transform, with an exact reduction and a uniform Hilbert–Schmidt bound | The continuum law is classical; the new part is the reduction |

## Why the problem matters

Demographic inference from the SFS drives estimates of bottlenecks, expansions and the timing of human and other population histories. Practitioners choose how many epochs to fit and how many genomes to sequence, often without a principled measure of how much the data can say. The law gives that measure in closed form: the number of separately resolvable features grows with $\ln n$, with a slope set by the noise level, and the features lie in a window from about $1/n$ to about $1$ coalescent unit.

## How to inspect or reproduce the recorded checks

Download `sfs-features-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 sfs-features-release.zip
mkdir sfs-features
unzip -q sfs-features-release.zip -d sfs-features
cd sfs-features
shasum -a 256 -c SHA256SUMS
PYTHON=python3 ./verify.sh quick
PYTHON=python3 ./verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The scripts need Python 3.11 or later with numpy, scipy, mpmath and numba, and run on one thread. The quick mode takes about 10 seconds and ends with `VERIFY quick: ALL MATCH`; the full mode takes about four minutes. Integers must match exactly and floats to a relative $10^{-6}$; timing lines are ignored. The `big` mode (counts at $n=3200$ and $6400$, about 2.5 GB of memory) and `exact400` (about 40 minutes) reproduce the remaining recorded outputs. `CLAIM_BINDING.md` maps each claim to its proof or computation, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Prove an $O(1)$ error term, plausibly through trace-norm control of the edge terms; the numerics suggest it holds.
- Evaluate the absolute constant $h$, which would turn the theorem into a usable finite-$n$ bound.
- Extend the count to other geometries (flat time, other noise models) and to non-constant baseline histories.
- Have a specialist check the concentration lemmas and the Hilbert–Schmidt comparison.

## What is in the evidence package

- `paper/sfs-features.pdf` and `paper/sfs-features.tex`: the 13-page paper with the full proof, and its source.
- `verify.py`, `verify.sh`, `compare.py`, `scripts/` and `expected/`: the lemma-level checks, the stable assembly of $\Gamma'_n$, the exact multiprecision comparison, the eigenvalue counts, the Part 1 sums, the plain-guide table and their recorded outputs.
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: claims mapped to proofs and computations, a guide for automated readers, and the dated prior-art and limitation records.
- `README.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSES.md`: release records and licences (text and data CC0-1.0, code MIT).
