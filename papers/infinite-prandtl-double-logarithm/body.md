## Summary

**The picture.** Heat a layer of fluid from below between two rigid plates and, once the heating is strong enough, the layer overturns: warm fluid rises, cool fluid sinks, and heat crosses the layer much faster than conduction alone could carry it. This is *Rayleigh–Bénard convection*. Two numbers describe the set-up. The *Rayleigh number* R measures how hard the layer is driven. The *Nusselt number* N measures the heat transport, as a multiple of what conduction would carry. A third number, the *Prandtl number* P, compares the fluid's viscosity with how fast it diffuses heat. This release concerns the limit of infinite P, the standard model for very viscous material such as the Earth's mantle. There the fluid has no inertia, and at each instant the flow is fixed by the temperature.

**The question.** How fast can N grow as R increases? A classical physical argument says heat must squeeze by conduction through thin layers at the plates, which gives N growing like the cube root of R, R^(1/3). Mathematicians have tried for decades to prove that nothing faster is possible. The proven upper bounds have crept towards R^(1/3) in steps, each carrying a small extra factor: initially a power of log R, then, in the bound of Otto and Seis (2011), the factor (log log R)^(1/3), which grows extraordinarily slowly.

**What this release shows.** The paper does two things that fit together.

> **A smaller extra factor (Theorem 1).** For smooth solutions at infinite Prandtl number between rigid plates, N is at most a constant times R^(1/3)(log log R)^(1/6). The exponent of the double logarithm is halved, from 1/3 to 1/6, and the asymptotic constant is below 0.241.

> **And no further with the same information (Theorem 4).** The proof uses only four facts about the flow: the instantaneous Stokes link between temperature and velocity, the temperature range 0 ≤ T ≤ 1, the height-averaged heat balance and the dissipation identity. The paper builds artificial temperature and velocity fields that obey all four facts, and in addition the heat equation tested at every horizontal wavenumber up to a fixed fraction of R^(1/4), and that carry heat at the order R^(1/3)(log log R)^(1/6). So 1/6 is the exact limit of any argument that uses only this information. To prove the cube-root law, a proof must use how heat moves between fine horizontal ripples.

**Why the factor is small, and why it still matters.** For any realistic heating the extra factor is tiny: (log log R)^(1/6) is between 1.2 and 1.33 for R from 10^9 to 10^100. No experiment could see the improvement. Its interest is structural: it locates the boundary between what boundary-layer bookkeeping can prove and what needs the finer dynamics of the heat equation.

**What is not claimed.** The paper does not prove the R^(1/3) law. It does not construct a real solution of the convection equations that beats R^(1/3); its artificial fields break the full heat equation at fine horizontal scales, so the result limits a family of arguments, not the equations themselves. At a fixed finite Prandtl number nothing here changes the picture: the best proven exponent there is still 1/2, as the earlier release records, and whether it can be lowered remains open.

**How it relates to the earlier release.** This paper follows the Evidence Press release [*Wall response and horizontal resolution in no-slip Rayleigh–Bénard convection*](https://doi.org/10.5281/zenodo.25110764), which proved a finite-Prandtl bound and found that a single bounded temperature snapshot can drive a wall flux with a logarithmic loss and no more. That release is cited by theorem number and nothing from it is repeated. New here are Theorems 1, 4, 8, 9 and 10, Proposition 3 and the explicit ceilings of Table 4. A sister paper on narrow convection cells, [*Maximum heat transport near onset in narrow no-slip Rayleigh–Bénard cells*](/releases/narrow-cell-convection-maximum/) (doi:10.5281/zenodo.25135947), is published separately.

**Status.** AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant.

## Summary for specialists

Horizontally periodic layer between rigid isothermal plates, dilated so that the plates are at height 0 and H = R^(1/3); n = N/H; Stokes momentum −Δu + ∇p = RTe_z at P = ∞.

- **Theorem 1.** For smooth global solutions with 0 ≤ T₀ ≤ 1, N ≲ R^(1/3)(1 + log log(eR))^(1/6), uniformly in the periods, with limsup N/(R^(1/3)(log log R)^(1/6)) ≤ (3/5)(5c₀²/112)^(1/6) < 0.241, c₀ = √(3/32). The constant is asymptotic, not a bound at any finite R.
- **Proposition 3.** The weighted form behind the trace identity can change sign at finite P (a linear test), so temporal averaging alone does not give the trace estimate there.
- **Theorem 4.** Under Stokes slaving, 0 ≤ T ≤ 1, the horizontally averaged heat equation at every height and the exact dissipation identities (constraints (3)–(6)), together with the heat equation tested against all horizontal frequencies up to τR^(1/4), sup N ≍ R^(1/3)(log log R)^(1/6). The frequency tests hold because the constructed fields have period 1/J with 2πJ > τR^(1/4) (Remark 5).
- **Theorems 8 and 9.** N ≲ R^(1/3)(log log R)^(1/6) persists for P ≥ R/(1 + log R)^b (smooth global solutions; conditional on global smoothness in three dimensions) and, for steady solutions with unit periods, for P ≥ R^(2/3)/(1 + log R)^b. The all-P conclusions use the finite-P bound of the earlier release (its Theorem 1), cited and not re-proved.
- **Theorem 10.** If a weighted, time-averaged downward flux carried by long horizontal waves grows more slowly than the averaging depth, then N ≲ R^(1/3).
- **Table 4.** Explicit ceilings on N/R^(1/3), the smaller of the root of inequality (17) and the bound from (14) (the latter at R = 10^6): 0.707 at R = 10^6, 0.739 at 10^9, 0.751 at 10^30 and 0.763 at 10^100, evaluated in 50-digit floating point (mpmath), not interval arithmetic.

## Technical account

![Two panels. Left, titled shape of the extra factor: five curves against log base 10 of R from 6 to 100, each scaled to one at R equals 10 to the 6. The 1999 factor log to the two-thirds of R rises to about 6.5; the 2006 factor log to the one-third rises to about 2.6; the 2011 double-logarithm factor to the one-third, the dashed background-field limit and the black curve of this paper, double logarithm to the one-sixth, all stay close to 1. Right, titled proved ceilings at P equals infinity: the explicit ceiling on N over R to the one-third stays between about 0.71 and 0.76 across the range, above a dotted curve for the asymptotic constant 0.241 times the double logarithm to the one-sixth, near 0.3.](/assets/figures/infinite-prandtl-double-logarithm-landscape.png "Figure 1 of the paper. (a) The extra factor above R^(1/3) in successive infinite-Prandtl upper bounds and in Theorem 1, with the background-field limit dashed; curves are scaled to one at R = 10^6, so only shapes are compared. Bounds of order R^(1/3) stated by Chanillo and Malchiodi and by Seis are not shown. (b) Proved numerical ceilings on N/R^(1/3) from Table 4, and the asymptotic prefactor of Theorem 1 (dotted), which is not a finite-R bound.")

**Where the double logarithm comes from.** At infinite Prandtl number the earlier release showed that one bounded temperature snapshot can drive a wall flux of order δ²√log(1/δ) at distance δ from a plate, and no more; balancing that against conduction gives at best R^(1/3)(log R)^(1/6). Doing better needs the heat dynamics. Following Otto and Seis, the proof uses the time-averaged heat flux, through a weighted pairing with weight 1/z, to control the longest horizontal waves. The new steps are an explicit boundary trace extracted from that weighted identity, with the remainder in the wall expansion estimated directly from the Green function of the half-line problem, and a mean-square summation of the shorter waves that uses only 0 ≤ T ≤ 1. Long waves cost a term n log H; short waves cost √log(ℓ/δ). Choosing the threshold length ℓ = √(1 + log H) balances the two and leaves log log H, raised to the power 1/6. Figure 2 of the paper draws this split in the plane of height and horizontal wavenumber.

**Why this is the end of the road for these ingredients.** Theorem 4 constructs stationary fields that satisfy every constraint the upper bound uses, and more: the heat equation tested against every horizontal frequency up to a fixed fraction of R^(1/4). A sum of separated horizontal frequencies creates the wall flux; longer waves with slowly changing frequency prescribe a signed flux that compensates it over a long range of logarithmic heights; three further rolls connect to the interior and close both exact balances, which a fixed-point argument fits simultaneously. The fields fail the full steady heat equation only at fine horizontal scales (Section 7.1 of the paper computes the residual). The construction is asymptotic and needs astronomically large R; its constant is not explicit.

**Large but finite Prandtl number.** Keeping the instantaneous Stokes response inside the positive form and moving the time derivative of the velocity onto the temperature, the double logarithm survives for P ≥ R/(1 + log R)^b, and for steady solutions with unit periods down to P ≥ R^(2/3)/(1 + log R)^b. Below those ranges the results add nothing: Table 3 of the paper compares them with the bounds of Choffrut, Nobili and Otto, which reach much smaller P. Proposition 3 shows the obstruction: the positive form behind the trace identity is lost for the unsteady Stokes response.

**A criterion for the cube-root law.** Theorem 10 isolates one quantity: a weighted, time-averaged *downward* heat flux carried by long horizontal waves near a plate. If it grows more slowly than the averaging depth, N ≲ R^(1/3) follows. Whether genuine solutions obey this is open.

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 26-page paper, which also has a plain-language opening, a claims table, a notation table and a plain-English summary. Independent scripts check what can be computed:

- the trace identity in exact rational arithmetic for three complex clamped polynomials;
- the comparison of the clamped Green function with the half-line kernel and the remainder bound at 60 points each, at 40 digits, and convergence of the finite kernel to the half-line kernel;
- the constant c₀² = 3/32 by quadrature and the other numerical constants behind Theorem 1's prefactor, including the optimisation giving 0.24086 < 0.241;
- the exponential-weight identity of the long-wave criterion, symbolically;
- the ceilings of Table 4, each rounded up and re-checked in the inequality, in 50-digit floating point.

Multiprecision values are floating point, not validated (interval) enclosures. The scripts check particular steps and are not part of any proof. At release the frozen package was replayed once from a fresh copy on one thread: both check scripts printed ALL PASS, the regenerated ceiling table was byte-identical to the shipped one, the figures matched apart from their creation timestamp, and the text of the rebuilt paper matched the shipped PDF. Deliberately altered copies of a recorded ceiling and of the prefactor check were rejected. GitHub CI on Linux reruns the scripts.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. The proofs were read independently three times under different briefs, and a second AI system audited Theorems 1, 8 and 9 adversarially, reconstructing every step; no error was found, and one clarification was made. Independent readers also checked numerically, outside the package, the lacunary-sum moments, the wall-layer expansion and a model version of the amplitude fixed point. This is internal checking, not peer review, and nothing is formalised in a proof assistant.

**Limitations.**

- No bound of order R^(1/3) is proved, at infinite or at fixed finite Prandtl number. At fixed finite P the exponent question remains open.
- Theorem 4 limits a class of arguments, not the equations: its fields violate the full heat equation at fine horizontal scales.
- The construction is asymptotic (it needs astronomically large R) and its constant is not explicit; the prefactor 0.241 is asymptotic and is not a bound at any finite R.
- The finite-P extensions need very large P, and Theorem 8 is conditional on global smoothness in three dimensions.
- The explicit ceilings use 50-digit floating point, not interval arithmetic.
- Chanillo and Malchiodi (2025) and Seis (2026) state bounds of order R^(1/3). The earlier release found that intermediate estimates in both proofs do not hold as stated for arbitrary bounded temperatures; neither that release nor this paper proves or refutes their final bounds, and the results here are stated so as not to depend on those estimates.

## Relationship to earlier work

Malkus (1954) and Howard (1963) gave the boundary-layer argument for N ~ R^(1/3), and Kraichnan (1962) the "ultimate" regime expected only at finite P. The constraint set of Theorem 4 is close to those under which Howard and Busse (1969) maximised the heat flux, and Kerswell (2001) related the mean-fluctuation and background formulations; the bound R^(1/2) valid at every Prandtl number goes back to Howard and to Constantin and Doering (1996). At infinite Prandtl number the rigorous bounds went from R^(1/3) log^(2/3) R (Constantin and Doering, 1999) to R^(1/3) log^(1/3) R (Doering, Otto and Reznikoff, 2006) and R^(1/3)(log log R)^(1/3) (Otto and Seis, 2011); Theorem 1 lowers the last exponent to 1/6 and builds on the weighted heat budget of Otto and Seis. Nobili and Otto (2017) showed that the background-field method alone cannot beat R^(1/3) log^(1/15) R, and Ierley, Kerswell and Plasting (2006) computed optimal background bounds numerically; Theorem 4 is a limit of a different, larger class of information, and the gap between the two measures what the pointwise bound 0 ≤ T ≤ 1 adds. Wang (2007) is cited for the large-Prandtl perturbation approach followed in Section 5; Choffrut, Nobili and Otto (2016) for the finite-P bounds compared in Table 3. Chanillo and Malchiodi (2025) and Seis (2026) state bounds of order R^(1/3); see the limitations above. The directly preceding Evidence Press release, [doi:10.5281/zenodo.25110764](https://doi.org/10.5281/zenodo.25110764), supplies the snapshot loss and the finite-P bound that this paper cites. The comparisons rest on dated literature searches of limited scope, up to 12 December 2026, and the paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of convection bounds | A smaller double-logarithm factor than in the bound of Otto and Seis (2011), with a matching construction that shows which information a proof of R^(1/3) must add | The construction limits arguments, not the equations |
| Researchers on boundary-layer and background methods | A worked example of where mean-square summation over wavenumbers beats linear summation, and where it stops | Asymptotic; constant of the construction not explicit |
| Geophysical and mantle-convection modellers | Explicit proven ceilings on N/R^(1/3) at given R | About 0.71 to 0.76 times R^(1/3); floating-point evaluation |
| Interested non-specialists | Why proving the cube-root law is hard, and what it would need | Unrefereed candidate; not formalised |

## Why the problem matters

How efficiently a fluid layer carries heat is central to models of the Earth's mantle, of stellar interiors and of engineering heat exchangers. The cube-root law is the classical prediction for viscous layers, and a rigorous proof would confirm that no hidden mechanism can carry heat faster. Knowing exactly which ingredients of a proof are exhausted tells researchers where to look next: here, at how heat moves between fine horizontal ripples near the plates.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) and one thread (`export OMP_NUM_THREADS=1`):

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
uv run --no-project --python 3.12 --with sympy --with mpmath python3 -I code/check_doublelog.py   # prints ALL PASS
uv run --no-project --python 3.12 --with sympy python3 -I code/check_counterflow.py              # prints ALL PASS
uv run --no-project --python 3.12 --with mpmath python3 -I code/ceiling_infP.py > ceiling.txt    # compare with data/ceiling_infP.txt
uv run --no-project --python 3.12 --with matplotlib --with numpy python3 -I code/make_figures.py .
```

The first two take under a minute together; the ceiling table takes about four minutes. The check scripts print a verdict for each check and end with ALL PASS or SOME FAIL; they do not set a failing exit status, so judge the printed verdict. `ENVIRONMENT.txt` lists the package versions used at release, and `latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Control the signed long-wave flux of Theorem 10 for genuine solutions of the heat equation.
- Prove N ≲ R^(1/3) at infinite Prandtl number using the heat equation at horizontal wavenumbers of order R^(1/4) or finer, as Theorem 4 shows any such proof must.
- Carry the double logarithm down to P of order R^(1/3), where the logarithmic finite-P bounds begin; Proposition 3 identifies the obstruction.
- Make the construction of Theorem 4 explicit at finite R, and enclose the ceilings of Table 4 in interval arithmetic.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (26 pages) and its LaTeX source |
| `fig-landscape.pdf`, `fig-modes.pdf` | The two figures, drawn by `code/make_figures.py` |
| `code/` | `check_doublelog.py`, `check_counterflow.py`, `ceiling_infP.py`, `make_figures.py` |
| `data/ceiling_infP.txt` | Output of `ceiling_infP.py` (Table 4) |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment and CI |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-TEXT.md`, `LICENSE-CODE.txt` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code |
