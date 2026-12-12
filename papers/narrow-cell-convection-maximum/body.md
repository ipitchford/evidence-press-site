## Summary

**The picture.** Heat a layer of fluid from below between two rigid plates. At first nothing moves and heat crosses the layer by conduction alone. Once the heating passes a threshold, the layer overturns into convection cells: warm fluid rises, cool fluid sinks, and extra heat is carried across. This is *Rayleigh–Bénard convection*. The *Rayleigh number* R measures how hard the layer is driven. The *Nusselt number* N measures the heat transport as a multiple of conduction, so N − 1 is the extra heat carried by the motion. The *Prandtl number* P compares the fluid's viscosity with how fast it diffuses heat.

**The question.** A famous open problem asks how large N can be when R is very large. This release does not address that problem. It solves a smaller one exactly in a limit. Squeeze the convection into very narrow cells, of horizontal period 2π/k with k large, and drive each cell just past its own onset, R = k⁴ + λk². Among *every* flow the equations allow in such a cell, not only tidy rolls or symmetric patterns, what is the largest extra heat flux?

**What this release shows.**

> **The best steady flow (Theorem 1).** As the cells get narrower, k²(N_max − 1) tends to a number M(λ). It is fixed by one equation for the vertical profile Z of the flow, −3Z″ + Z³ = (λ + M)Z with Z = 0 at both plates, and M is the integral of Z². Simple two-dimensional rolls, genuine solutions of the full equations with no-slip plates, reach this value in the limit. Very close to onset, with R − r_k small compared with k², the largest extra heat flux over all flows, steady or time-dependent, is asymptotically 2(R − r_k)/R, and rolls reach it.

> **Time dependence does not help near onset (Theorem 3).** For λ in a narrow window above the narrow-cell onset value 3π², unsteady flows cannot exceed the same limit M(λ), provided they satisfy the energy inequality from almost every starting time (automatic for two-dimensional flows).

**What is not claimed.** The extra heat flux tends to zero in both theorems (N → 1), so this is a statement about weak convection, not about strong driving. Nothing follows for cells of fixed width or for how N grows with R. The leading coefficients are asymptotic, reached only as k grows, and they are approached slowly. No numerical solution of the full equations in narrow cells was computed; that check is open.

**What is old and what is new.** The equation for the vertical profile is not new as a mechanism. It has the same structure as the high-wavenumber analysis of Blennerhassett and Bassom (1994), mean-field models of this kind go back to Herring (1963–1964), and the near-onset slope 2 is the weakly nonlinear value of Malkus and Veronis (1958). New is the proof: an upper bound over every competing steady pattern and, near onset, over time-dependent flows, together with the construction of exact solutions that attain it.

**Status.** AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant.

## Summary for specialists

Boussinesq equations between rigid isothermal plates at fixed 0 < P < ∞; horizontal period 2π/k in one direction or on the square lattice in two; R = k⁴ + λk², k → ∞. S_k(R) and 𝒜_k(R) are the suprema of N − 1 over steady solutions and over energy (Leray-type) solutions.

- **Theorem 1.** The first threshold of the cell is r_k = k⁴ + 3π²k² + O(k), and 𝒜_k(R) = 0 for R ≤ r_k at large k. For each fixed λ, lim k²S_k(k⁴ + λk²) = M(λ), with M = 0 for λ ≤ 3π² and otherwise M = ∫₀¹ Z² dz for the unique positive solution of −3Z″ + Z³ = (λ + M)Z, Z(0) = Z(1) = 0. Smooth two-dimensional rolls give the lower bounds; no symmetry is imposed in the upper bounds. Along any path 0 < R − r_k = o(k²), S_k ∼ 𝒜_k ∼ 2(R − r_k)/R.
- **Elliptic formula.** With K = K(p), E = E(p), β = 12(1 + p)K² and m = 24K(K − E), so λ = β − m and M(λ) = m along this branch, p ∈ (0, 1). For example, M(4π²) = 22.41002.
- **Remark 2.** The O(k) term is genuinely of order k: (r_k − k⁴ − 3π²k²)/k is 66.1 at k = 160 and 63.8 at k = 2560, extrapolating to about 63.6. Centring on r_k removes this bias to leading order.
- **Theorem 3.** With β = 1 + 1/P and 3π² < λ < 3π² + min{1/2, 4P/β}, the supremum of N − 1 over solutions with the energy inequality from almost every starting time satisfies lim k²A^s_k(k⁴ + λk²) = M(λ). In this window M < 1.007; the window shrinks for P below (1 + √33)/16 ≈ 0.42.

## Technical account

![A single curve rising from the origin and bending upwards, plotted against lambda minus three pi squared from 0 to 30 on the horizontal axis, with the limit of k squared times N max minus one on the vertical axis from 0 to about 90. A dotted straight line of slope 2 starts at the origin and lies below the curve, touching it near zero. A thin vertical line at one half carries the note: unsteady theorem holds left of this line (for small P, further left).](/assets/figures/narrow-cell-convection-maximum-mass.png "Figure 1 of the paper. The limiting maximal excess heat flux M(λ) = lim k²(N_max − 1) of Theorem 1 against the offset above the narrow-cell onset (solid), from the elliptic formula and checked by direct quadrature. Near onset it follows the slope 2 (dotted). Theorem 3 extends the same value to unsteady solutions left of the vertical line (λ − 3π² < 1/2); for P < 0.42 the window is smaller.")

**Why narrow cells simplify.** In a cell of period 2π/k the horizontal fundamental mode is close to its neutral curve even at large R, and every higher horizontal mode is far from it. To leading order the onset threshold is that of plates without friction, 3π² in the offset λ; the no-slip condition acts only in wall layers of width 1/k, which shift the threshold at order k. The energy identities then force any steady solution to concentrate in the first shell of horizontal modes, and the problem reduces to a vertical profile coupled to the mean temperature.

**The upper bound over every pattern.** Take any sequence of steady solutions. The energy identities show that the higher horizontal modes vanish in the limit and the fundamental modes converge to one vertical profile W. Testing the momentum and temperature equations with first-shell functions, and using that no three unit integer vectors sum to zero (true on a line and on the square lattice, false on the hexagonal lattice), gives a weak inequality of the same form as the profile equation for the horizontal root-mean-square profile r of W. A comparison principle for the scalar problem then shows that the mass of r, the integral of r², cannot exceed M(λ). No symmetry is assumed anywhere.

**Attainment by exact rolls.** For the lower bound the paper lifts the profile Z to a two-dimensional roll that satisfies the no-slip conditions, by cut-offs of width 1/k near the plates, and corrects it to an exact steady solution by a uniform inverse-function argument. The linearisation of the limiting problem is injective, which gives a uniformly bounded inverse for large k. Near onset the same construction, centred on the exact linear eigenvector, gives the asymptotic 2(R − r_k)/R.

**Time-dependent flows.** For Theorem 3 the paper passes to complete limits of time-dependent solutions after translation in time, proves bounds for their time derivatives, and shows that every such limit has mean heat flux at most M(λ). The window restriction keeps two coefficients in the time-derivative estimate positive. The argument does not determine the unsteady maximum further from onset, and does not show that every solution settles to a steady state.

## Evidence, assurance and limitations

**Evidence.** Both theorems have written proofs in the 18-page paper, which also has a plain-language opening, a claims table, a notation table, a figure and a plain-English summary. Two scripts check particular steps:

- `threshold.py` computes the onset curve of the no-slip linear problem from the exact characteristic-root determinant in 60-digit arithmetic. It reproduces the classical critical values k_c ≈ 3.1163 and R_c ≈ 1707.76 and gives the O(k) coefficient of Remark 2 (Richardson estimate 63.633).
- `mass.py` computes M(λ) two independent ways, from the elliptic formula and by quadrature of the first integral of the profile equation. They agree to better than 10⁻⁶ at λ = 4π² (value 22.41002). It also checks the near-onset slope, M(3π² + ε)/(2ε) = 1.0001, 1.0013 and 1.0064 at ε = 0.01, 0.1 and 0.5, and draws Figure 1.

The values are multiprecision floating point, not validated enclosures. The theorems rest on the proofs, not on these computations. At release the frozen package was replayed once from a fresh copy on one thread: both scripts reproduced their recorded outputs byte for byte, the figure matched apart from its creation timestamp, and the text of the rebuilt paper matched the shipped PDF. Deliberately altered copies of a recorded value and of the elliptic mass formula were rejected. GitHub CI on Linux reruns both scripts and compares their outputs exactly.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. AI-assisted internal reviews gave the draft an editorial and literature reading and a method and counter-argument reading of every proof. The threshold, the mass formula, the near-onset law and the constants of the Theorem 3 window were re-derived by hand, and the numerical claims were recomputed by scripts written separately from the original ones. A second AI system audited both theorems adversarially. The audit found both theorems supported as stated and flagged wording, which was corrected: the theorems concern suprema, not every solution, and the Prandtl cut-off in the figure caption was fixed. These are AI-assisted internal checks, not **peer review**: no independent human has read the proofs, and nothing is formalised in a proof assistant.

**Limitations.**

- N − 1 tends to zero in both theorems. Nothing is claimed about strong driving, the growth of N with R, or cells of fixed width.
- The leading coefficients are asymptotic in k, and convergence is slow: the onset correction is about 63.6k.
- No numerical solution of the full no-slip equations at large k was computed, so the rate of approach to M(λ) has not been checked directly. This is open.
- Theorem 3 holds only in a narrow window above 3π², and in three dimensions it needs the energy inequality from almost every starting time.
- Hexagonal and other non-square lattices are not covered.
- The relation to Blennerhassett and Bassom is one of structure; an exact equation-by-equation correspondence was not verified.

## Relationship to earlier work

Finite-amplitude convection near onset goes back to Malkus and Veronis (1958) and Schlüter, Lortz and Busse (1965). Newell and Whitehead (1969) and Segel (1969) derived amplitude equations with slow horizontal modulation; here the amplitude depends on height instead. The limiting system, a fundamental horizontal mode coupled to the mean temperature with a negligible second harmonic, is a mean-field truncation of the kind studied by Herring (1963, 1964), and the same mechanism underlies the analysis of nonlinear high-wavenumber Bénard convection by Blennerhassett and Bassom (1994). Blennerhassett and Bassom, and Wen, Takla, Goluskin and Chini, also treat the larger offset R − k⁴ proportional to k³, which lies outside these theorems; Chini and Cox (2009) study strongly nonlinear convection at fixed period. Wen, Goluskin and Doering (2022) computed steady no-slip rolls at large R. The paper claims no priority for the formal reduction: its contribution is the rigorous control of all competing solutions and the attainment by exact solutions. The comparisons rest on dated literature searches of limited scope, up to 12 December 2026.

This release follows the Evidence Press release [*Wall response and horizontal resolution in no-slip Rayleigh–Bénard convection*](https://doi.org/10.5281/zenodo.25110764), which studies the same equations at large R. That release does not treat narrow cells, and the two do not overlap.

A companion release from the same batch, [How far can boundary-layer arguments go at infinite Prandtl number?](/releases/infinite-prandtl-double-logarithm/) (DOI [10.5281/zenodo.25135618](https://doi.org/10.5281/zenodo.25135618)), treats the opposite regime: strong driving between rigid plates at infinite Prandtl number. The manuscript of this release does not cite it, and neither result depends on the other.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of convection and variational bounds | A case where the maximal heat flux over all solutions is known exactly in a limit, and attained | Weak transport only; asymptotic in k |
| Researchers on weakly nonlinear and high-wavenumber theory | Rigorous justification of the mean-field profile equation in narrow rigid cells | Same structure as Blennerhassett–Bassom; exact correspondence not verified |
| Numerical analysts of convection | A sharp target, M(λ), for computations of narrow no-slip cells | Convergence in k is slow; no full numerical check yet |
| Interested non-specialists | An example of finding the best possible flow among all flows | Unrefereed candidate; not formalised |

## Why the problem matters

Upper bounds on heat transport usually come with no matching flow, so it is hard to know how far from the truth they are. Here, in a controlled limit, the best possible value is found and real solutions reach it. That makes narrow cells a test case for bounding methods, and a check that simple rolls are optimal in this regime, with no complicated pattern doing better.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) and one thread:

```sh
export OMP_NUM_THREADS=1
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
uv run --no-project --python 3.12 --with mpmath python3 -I code/threshold.py > threshold.txt              # compare with data/threshold.txt
uv run --no-project --python 3.12 --with mpmath --with matplotlib python3 -I code/mass.py out > mass.txt  # ends ALL PASS; compare with data/mass.txt
```

Create the folder `out` first; `mass.py` writes `mass.csv` (compare with `data/mass.csv`) and the figure there. `mass.py` prints its verdict, "ALL PASS" or "SOME FAIL", but does not set a failing exit status, so read its last line rather than relying on the exit code. The onset script takes under a second and `mass.py` about two and a half minutes. `ENVIRONMENT.txt` lists the package versions used at release, and `latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Solve the full no-slip equations in narrow cells at increasing k and measure how fast k²(N_max − 1) approaches M(λ).
- Determine the unsteady maximum for every λ > 3π², beyond the window of Theorem 3.
- Extend the upper bound to hexagonal lattices, where three wavevectors can sum to zero.
- Check whether the high-wavenumber equations of Blennerhassett and Bassom reduce exactly to the profile equation at this scale.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (18 pages) and its LaTeX source |
| `fig-mass.pdf` | Figure 1, drawn by `code/mass.py` |
| `code/` | `threshold.py` (onset curve), `mass.py` (M(λ) two ways, figure) |
| `data/` | `threshold.txt`, `mass.txt`, `mass.csv`: recorded outputs |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment and CI |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-TEXT.md`, `LICENSE-CODE.txt` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code |
