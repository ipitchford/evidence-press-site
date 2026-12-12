## Summary

**The picture.** A stellarator is a fusion device that holds a hot plasma in a twisted, doughnut-shaped magnetic field made by external coils. In the ideal picture used for design, the field lines wind around nested *flux surfaces*, like the layers of an onion bent into a ring, and the innermost surface shrinks to a closed curve, the *magnetic axis*. A stellarator has no symmetry direction, so its equilibrium (the balance between magnetic force and plasma pressure) has to be computed in three dimensions. Design codes such as VMEC and DESC assume nested surfaces and push a force residual towards zero.

**The question.** A small residual does not by itself show that an exact equilibrium lies nearby. Whether smooth three-dimensional equilibria with nested surfaces and varying pressure exist in general is a long-standing open question, often associated with Grad. For a code developer the practical question is narrower: *for this particular computation, is there an exact equilibrium close by, and how close?* A rigorous answer turns "the solver converged" into a guaranteed error bar.

**What this release does.** It treats one archived calculation: the DESC solution of a benchmark for which the exact answer is known (the sheared member, "configuration A", of the analytic family published by Landreman, who also supplied the file). Every stored number in the file is read as an exact number, and the comparison is carried out with exact rational and interval arithmetic, which cannot round the wrong way.

> **How close (Theorem 3).** The whole computed volume, including the magnetic axis and every point between sample points, can be matched surface by surface to the exact solution. Positions agree to within 65 micrometres, the magnetic field to within 0.18 millitesla and the rotational transform (how many times a field line circles the short way round the ring for each circuit the long way) to within 1.21 × 10⁻⁴.

> **Keeping every computed surface (Theorem 12).** If every computed interior surface is kept *exactly*, no smooth equilibrium with a live magnetic field near the axis fits them: any equilibrium on those surfaces has zero field in a tube around the axis.

**Why the two results do not conflict.** The second result is a near miss. The computed surfaces satisfy the balance condition at the axis to within at most 0.25% of its largest term, and on the exact solution the same condition holds to about 10⁻¹². The proof of the obstruction survives changes of one micrometre in the surfaces' local shape coefficients, but with this method not changes of ten micrometres, far below the 65-micrometre agreement. So the computation is close to an exact equilibrium whose surfaces differ very slightly, in their third derivatives near the axis, from the computed ones. The obstruction is a delicate fact about exact numbers, not evidence of a poor solution.

**What is not claimed.** Only one file at one resolution is treated. Nothing is proved about DESC's own quadrature-based evaluation, other files, convergence, stability, magnetic islands, transport, free-boundary plasmas or coils. The existence of an exact equilibrium nearby comes from the known analytic solution; there is no existence result for a prescribed wall with free interior surfaces.

## Summary for specialists

One fixed-boundary DESC 0.17.3 output (Landreman's sheared analytic benchmark, configuration A, two field periods, modes $l,|m|\le10$, $|n|\le20$), with field and transform reconstructed in continuum form from the stored $R,Z,L$ coefficients and profiles; exact witness $(\mathcal B_*,p_*)$ on the tube $X^2+Y^2\le0.49$.

- **Theorem 3.** The label map $t(s)$ chosen from the stored pressure gives a diffeomorphism of the DESC solid torus onto the exact tube, axis to axis and surface to surface at fixed $\phi$. (a) $|\Delta x|<65$ µm, $|\Delta\mathcal B|<0.18$ mT, $|\Delta\iota|<1.21\times10^{-4}$ uniformly; same-point $|\mathcal B-\mathcal B_*|<0.09$ mT, $|p-p_*|<0.49$ Pa (sharp values 59.6 µm and 0.167 mT). (b) Stored pressure, flux $\Psi s$ and current $I(s)$ versus exact profiles: $<10^{-5}$ Pa, $10^{-12}$ Wb, $10^{-5}$ A; this checks the benchmark set-up, not the solve.
- **Theorem 8.** Explicit worst-case budgets for perturbed geometry, derivatives, flux, current and pressure; an exact rescaling matching total flux and both endpoint pressures (66 µm and 0.181 mT for the file); a direct filament-coil estimate.
- **Proposition 9, Lemma 10.** On any smooth tube of prescribed nested tori the angular equations at given flux and current have a unique solenoidal solution, smooth through the axis.
- **Lemma 11 (AX).** For any equilibrium on prescribed tori, $J_0\mathcal A_0+H_0\,qQ'(0)+Uc^2+(V+\partial_\zeta R)q^2=0$ at every $\zeta$; positive control on the exact witness in three charts, relative residual $\le1.1\times10^{-12}$.
- **Theorem 12, Corollary 14.** For the exact computed tori the four-point determinant satisfies $-3898239143035<10^{15}D<-3898239143034$ (exact rationals; a second Fourier-moment enclosure agrees in sign), so every smooth equilibrium tangent to them, including fields flat on the axis (energy argument, Lemma 13), vanishes on a tube about the axis. Interval arithmetic keeps the sign of $D$ under independent changes of up to $10^{-6}$ m in every local Taylor coefficient of $R,Z$ of total degree at most three; at $10^{-5}$ m the enclosure contains zero. Open dense among prescribed foliations, even with fixed core and wall.
- **Section 10 (floating point).** Relative (AX) residual of the file $2.49\times10^{-3}$, $1.48\times10^{-4}$, $2.48\times10^{-3}$, $3.30\times10^{-4}$ at four longitudes, $\le2.5\times10^{-3}$ along the axis; column-normalized $\sigma_{\min}=2.8\times10^{-4}$, condition number about $7.1\times10^3$.

## Technical account

![Three panels. Left and centre: cross-sections of the stellarator at two angles, phi equals 0 and phi equals pi over 4, each showing four nested closed curves around a cross marking the magnetic axis; solid blue DESC surfaces and dashed orange exact surfaces lie on top of each other. Right: a disk coloured by the combined coordinate discrepancy at phi equals 0, in millionths, ranging from near 0 to about 14, with the largest values near the top and bottom edges.](/assets/figures/desc-stellarator-certificate-sections.png "Figure 1 of the paper. Left and centre: DESC flux surfaces (solid) and the exact surfaces at the matched labels (dashed) at two azimuths; at this scale they coincide. Right: the two coordinate discrepancies combined at φ = 0, from floating-point evaluation (illustration only). Theorem 3 bounds the two components by 34.5 × 10⁻⁶ and 19.6 × 10⁻⁶ everywhere in the solid torus, which gives the 65 µm position bound.")

**The certified object.** Each binary64 number in the file is read as its exact dyadic value. The field and the transform are reconstructed from the stored coefficients by the continuum forms of DESC's formulas, with exact angular integrals in place of quadrature. The reconstruction reproduces the stored flux and current by construction; force balance is not assumed.

**From a grid to the whole volume.** The coordinate and field discrepancies are evaluated with outward-rounded interval arithmetic on a full tensor grid (768 × 512 × 512; `grid.cpp` uses integer interval endpoints, 128-bit intermediates and outward rounding). A sampling inequality based on Bernstein's inequality, together with complex-strip bounds on the series, controls the gaps between grid points. A regularity argument handles the axis, where the transform formula divides by the radius, and a winding argument shows that the matching of solids is one-to-one. Each certified bound is about 1.9 times the largest value found at 60,000 random points, so the certificate is close to the true worst case.

**Keeping the surfaces.** On any prescribed family of nested tori the angular part of the equilibrium equations can always be solved, smoothly through the axis (Proposition 9, extending a construction of Sato and Abe on regular leaves). What remains is one normal equation, and its lowest-order part at the axis gives the identity (AX), which links four geometric functions of the surfaces to the pressure gradient, flux and current on the axis. If the four functions are linearly independent along the axis, the axial field must vanish; an energy argument then rules out fields that vanish to all orders on the axis. For the file the four functions are evaluated at four longitudes in exact rational arithmetic, and the determinant is nonzero.

![Two panels. Left: the four geometric axis functions J0, H0, U and V plus d zeta R of the DESC surfaces over one field period, each scaled by its maximum; three stay between about 0.7 and 1, the fourth between minus 0.7 and minus 1. Right: on a logarithmic scale from 10 to the minus 14 to 10 to the minus 2, a blue curve for the DESC surfaces with the file profiles stays between about 10 to the minus 5 and 3 times 10 to the minus 3, while four orange dots for the exact witness surfaces sit near 10 to the minus 12.](/assets/figures/desc-stellarator-certificate-axis.png "Figure 3 of the paper. Left: the four geometric axis functions of the DESC surfaces over one field period, each scaled by its maximum. Right: the residual of (AX) with the file's own profiles, relative to its largest term, along the axis (line), compared with the exact witness surfaces (points, about 10⁻¹²). The computed surfaces miss the identity by at most 0.25%; exact arithmetic nevertheless proves that no active core fits them exactly.")

**A reusable diagnostic.** `ax_columns.py` evaluates the same axis functions in floating point for any DESC output whose profiles are stored as power series, in under a second. It reports how far the computed surfaces are from satisfying (AX) and how close the four-point matrix is to singular. It is a diagnostic, not a proof. Whether the residual shrinks as the resolution increases, which would make it a convergence test, was not checked.

**Perturbations.** Theorem 8 turns bounds on changes of the interior geometry and its first derivatives into explicit allowances for position, field and pressure. At changes of 10⁻⁵ m and 10 A the field allowance is already 1.17 mT, and at 10⁻³ m it is a substantial fraction of the field itself; these are worst-case allowances, not predicted changes. A wall tolerance alone gives no bound on interior derivatives.

## Evidence, assurance and limitations

**Evidence.** The 21-page paper has a plain-English introduction, a claims table, a notation table, a table of physical parameters, three figures and written proofs. The finite parts of the proofs are exact rational or outward-rounded interval computations in the supplied programs:

- `identity.py`: the exact residual numerators of the analytic witness;
- `maketables.py`, `grid.cpp`, `bounds.py`: the interval enclosures behind Theorem 3(a);
- `profiles.py`: the exact-solution profiles behind Theorem 3(b);
- `perturb.py`: the budgets of Theorem 8;
- `axis_exact.py` and `axis_cert.py`: two independent enclosures of the axis determinant of Theorem 12.

Two floating-point programs support the proofs without being part of them: `ax_independent.py`, written from the definitions in 40-digit arithmetic and sharing no code with the certificate, checks (AX) on the exact solution (the positive control), and `ax_columns.py` gives the diagnostic of Section 10. At release the frozen package was replayed once from a fresh copy on one thread: every arithmetic test passed, all eight proof outputs and both floating-point logs were byte-identical to the recorded ones, and the rebuilt paper matched. Deliberately altered copies of a recorded output and of a Theorem 3 bound were rejected. GitHub CI on Linux, pinned to CPython 3.14.7, reruns the proof replay and the floating-point checks; in the release run all eight proof outputs matched byte for byte and both floating-point logs matched exactly.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. Internal checking, also AI-assisted, replayed the proof computations, reimplemented the axis functions independently with a positive control on the exact solution, sampled the six discrepancy quantities at 60,000 points, and re-derived the energy argument by hand. A multi-perspective AI-assisted review of the draft raised objections on scope, framing, literature and one transform estimate; each was answered in the paper. A second AI model audited both main theorems adversarially: it found no fatal error, and its presentational objections were acted on. These are AI-assisted internal checks, and none of them is **peer review**: no independent human has read the proofs.

**Formal verification.** Lean covers supporting lemmas only: the one-variable sampling lemma with Bernstein's inequality assumed, the field-error triangle inequality with the exact reference assumed, and the final linear-algebra and Grönwall step of the flat-field argument. The axis identity, the angular existence result, the exact witness and every numerical bound are not formalised. The Lean files were not recompiled in this release; their recorded log dates from when they were written.

**Limitations.**

- One DESC file at one resolution; no convergence study.
- The certified object is the continuum reconstruction of field and transform. DESC's own floating-point evaluation uses quadrature for the transform averages, and that difference is not bounded.
- The existence content of Theorem 3 comes from the known analytic solution. No existence theorem for a prescribed wall with free interior surfaces, or for perturbed coils, is proved.
- Field bounds are in the maximum norm and say nothing about magnetic islands near rational surfaces (the transform here crosses 6), stability, transport or reactor design.
- The field-free-core obstruction is a near miss: the computed surfaces miss (AX) by at most 0.25% relative to its largest term (2.49 × 10⁻³, 1.48 × 10⁻⁴, 2.48 × 10⁻³ and 3.30 × 10⁻⁴ at the four longitudes), and its robustness margin is 10⁻⁶ m per local Taylor coefficient.
- `perturb.py` does not refuse Python's optimisation flag `-O`, under which its four precondition assertions would be skipped; the replay runs without `-O` and compares its output byte for byte. Do not run it with `-O` or with `PYTHONOPTIMIZE` set. The other six proof scripts refuse `-O`.

## Relationship to earlier work

Grad (1967) argued that smooth three-dimensional equilibria with nested surfaces and nonconstant pressure are exceptional; earlier work of Kruskal and Kulsrud and of Lortz treated symmetric and special cases. Bruno and Laurence constructed nonsymmetric equilibria with stepped pressure; Constantin, Drivas and Ginsberg studied flexibility and rigidity and equilibria sustained by small forces; Enciso, Luque and Peralta-Salas, and Cardona, Duignan and Perrella, obtained existence and genericity results in related settings. None of these certifies a particular computation. The behaviour of equilibria near the axis is the subject of the near-axis expansion of Mercier, Lortz and Nührenberg, Garren and Boozer, Weitzner, Landreman and Sengupta, Rodríguez and Bhattacharjee, and the all-order expansion of Sengupta and coauthors; Panici and coauthors relate DESC's coefficients to near-axis coefficients. The identity (AX) is a lowest-order solvability condition of the same family, distinct from the Garren–Boozer overdetermination for quasisymmetry, and Burby, Kallinikos and MacKay separate averaged force balance from exact equilibrium in a related way. Sato and Abe give the weighted harmonic representation on regular toroidal leaves that Proposition 9 extends through the axis. Landreman supplies the exact family and the archived file; Issan and coauthors give further analytic examples, with discrete error norms for fixed-transform examples sampled at radii between 0.15 and 0.95; a manuscript by Norton (Stellarocq) reports interval bounds for a VMEC++ reconstruction and a sheared comparison on three half-grid surfaces. The present work differs in treating a native Fourier–Zernike volume with a current-derived transform over the whole solid torus, including the axis, and in the obstruction for the computed surfaces; different benchmarks preclude ranking the methods by error size. The DESC code is described by Dudt and Kolemen and in the three-part DESC code-suite papers. The paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Developers of stellarator equilibrium codes | A worked, rigorous error bar for a DESC benchmark, and a fast axis-compatibility diagnostic for other outputs | One file at one resolution; the diagnostic is floating point and not a convergence test yet |
| Researchers on computer-assisted proofs | A volume-wide interval certificate for a three-dimensional spectral solution, including the axis | The method needs an exact comparison solution; DESC quadrature is not covered |
| Analysts working on Grad's question | An exact statement that prescribed computed surfaces force a field-free core, with an open dense version | A statement about exact surfaces; the computation itself is a near miss |
| Interested non-specialists | What "the solver converged" can and cannot guarantee | Unrefereed candidate; not a reactor or stability claim |

## Why the problem matters

Stellarator designs are optimised over many equilibrium computations, and their quality is judged by numerical residuals. Rigorous error bars show what such residuals mean for one well-understood case, and the near-axis obstruction shows that "these exact surfaces" and "an exact equilibrium nearby" are different questions. The underlying mathematical question, whether smooth three-dimensional equilibria with nested surfaces exist in general, bears on how far the nested-surface picture used in design can be trusted.

## How to inspect or reproduce the recorded checks

From the unpacked archive, on a little-endian machine with Python 3.14, the HDF5 command-line tools only if the data export is to be regenerated, and a C++20 compiler with 128-bit integers and the undefined-behaviour sanitizer:

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
python3 -m venv .venv
.venv/bin/python -m pip install -r code/requirements.txt
PYTHON=.venv/bin/python THREADS=1 bash code/replay.sh
```

The script aborts on any failed proof bound, compares the eight proof outputs byte for byte with the recorded ones (exit code 2 on a difference) and then runs the two floating-point checks. With one thread it took about four to five minutes on an Apple-silicon laptop, with peak memory of about 160 MB. Set `FLOAT_CHECKS=0` to skip the floating-point checks. The comparison is byte for byte and includes the Python version named on the first line of three recorded outputs, so another 3.14 patch release reports those three files as differing; the Linux CI therefore uses CPython 3.14.7, as recorded. `ENVIRONMENT.txt` states the tolerance the CI allows for the floating-point logs. `latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Apply the axis diagnostic to the same benchmark at several resolutions, to see whether the residual shrinks and so works as a convergence test.
- Bound DESC's quadrature-based evaluation of the transform, so that the certificate covers the solver's own output.
- Certify a computation with no known exact solution nearby, which needs a constructive existence argument rather than a witness.
- Sharpen the enclosure of the axis determinant beyond one micrometre per Taylor coefficient.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (21 pages) and its LaTeX source |
| `figures/` | The three figures, drawn by `code/figures.py` |
| `code/` | Certificate programs, the floating-point checks, `replay.sh` and the data reader `desc_data.py` |
| `data/` | Bit-exact text export of the DESC file (upstream MIT licence in `data/LICENSE`), the certified grid summary and the witness identity data |
| `logs/` | Recorded outputs of every program, and the recorded software versions |
| `lean/` | Lean 4 files for the supporting lemmas and their recorded log |
| `README.md`, `AI_INDEX.md` | Guide and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment and CI tolerance |
| `CITATION.cff`, `.zenodo.json`, `LICENSE.md`, `licences/` | Citation and archive metadata; CC0-1.0 for text, figures and recorded outputs, MIT for code, upstream MIT for the data export |
