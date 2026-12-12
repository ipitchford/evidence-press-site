## Summary

**The picture.** The Euler equations describe a gas without viscosity. The simplest problem they pose is the *Riemann problem*: at the start, two different uniform gas states sit on either side of a flat plane. Textbooks give one answer. A pattern of waves moves apart at constant speeds: a shock that compresses the gas, a smooth expansion (a *rarefaction*), and between them a slip surface (a *contact*) across which the gas may slide sideways. Shock-capturing simulation codes are built on this answer.

**The difficulty.** Shocks force mathematicians to work with *weak* solutions, which need not be smooth, and the standard condition for admitting one is that it loses energy rather than gaining it. In one space dimension that condition is enough, within suitable classes, to make the textbook fan the only answer. In two and three dimensions it is not. Since 2009, starting with work of De Lellis and Székelyhidi, the method of *convex integration* has produced, for Riemann data containing a shock, infinitely many other "wild" solutions with the same starting state. They conserve mass and momentum and lose energy, but inside wedge-shaped regions the velocity oscillates violently. Proposed fixes such as "choose the solution that loses energy fastest" or "choose the one of least action" have been shown not to pick out the fan in general.

**The question.** Which properties of the solution's fields themselves, added to the energy condition, force a solution with Riemann data to be the textbook fan?

**What this release shows.**

> **Three tests on the fields single out the classical Riemann fan.** The density must vary only across the plane; its jumps must have well-defined one-sided averages, with an upper bound where the two sides agree; and the rotation of the flow (its vorticity) must not vary along the plane. The fan passes all three. The wild solutions pass the first two and fail the third.

- **Selection (Theorem 1).** For every planar Riemann datum with positive density on both sides, in two or three dimensions and for every polytropic pressure law $p=\kappa\rho^\gamma$, there is exactly one bounded solution that satisfies the energy inequality and the three tests. It is the classical fan, with a contact that carries any sideways velocity jump. It changes continuously with the starting data, provided the data share common bounds; two examples show that the bounds cannot be dropped. In three dimensions a weaker mixed vorticity test is enough.
- **The engine (Theorem 2).** In one space dimension, the fan is the only bounded energy-admissible solution with the same data whose density has one-sided averages along curves bordering an unchanged outer state. The solution need not be self-similar or of bounded variation, and it may contain vacuum.
- **Where the density test comes from (Theorem 3).** The density condition can be replaced by local positivity and extra entropy inequalities, and the proof gives a sharp square-root bound on how far the Riemann invariants can overshoot on one side (Proposition 1).
- **Why energy is not enough (Theorem 4).** In three dimensions, a scalar energy balance for the sideways motion, even an exact one, cannot replace the directional test: a rough two-sign shear flow has infinitely many solutions that satisfy it.
- **Vacuum on one side (Theorem 5).** When one side is empty, the solution is unique with no extra test, so the selection covers every planar Riemann datum with nonnegative densities. No novelty is claimed for this case, which is very likely contained in a result of Chen and Chen (2007).

**What this does not claim.** It does not claim uniqueness among all admissible solutions; that is false. It does not derive the tests from viscosity or from any numerical scheme, so it does not say that real gases or simulations obey them. It gives no stability outside the stated class of data. Whether the flat-density test, or the upper bound in the density test, can be dropped is open.

## Summary for specialists

Write $r=\rho$, $m=rv$, $p=\kappa r^\gamma$ ($\kappa>0$, $\gamma>1$), $n$ the normal of the planar datum, $s=n\cdot x-a$ the normal coordinate and $v=un+w$. The selection class S consists of bounded solutions of the energy inequality satisfying (4) planar density, $r=r(t,s)$; **D**, mean one-sided density traces along Lipschitz curves $s=h(t)$, with an upper bound where the two traces agree; and **V**, all vorticity components invariant under transverse translations, or in three dimensions the weaker test **T** (a mixed-vorticity identity with directional transport of transverse kinetic energy).

- **Theorem 1.** For data in the class $\mathcal D$ (planar Riemann data with positive side densities, positive snapshots of such fans, and in three dimensions transverse shears of the form (3)) there is exactly one global solution in S. It is the entropy fan, with transverse velocity transported by the explicit formula (9), and it depends continuously on the data in local $L^1$, uniformly on bounded time intervals, in a stated topology with common bounds.
- **Theorem 2.** Every bounded one-dimensional entropy solution with the same Riemann or fan data satisfying $\mathrm D_{\rm ext}$ (D on graphs bordering a constant exterior state) is the fan; no D is needed when the fan has no shock. Neither BV nor self-similarity is assumed, and vacuum is allowed in the competitor. Full-state strong traces imply D, so this contains the identical-data uniqueness consequence of strong-trace results on these data, though not their stability estimates. Lemma 1 restarts the relative inequality at common Lebesgue times.
- **Theorem 3, Proposition 1, Corollary 1.** One-dimensional uniqueness from local positivity and additional entropy inequalities; a determinant estimate and the sharp square-root bound (21) for one-sided excess of the Riemann invariants; a hinge-only criterion when the invariant ranges are separated.
- **Theorem 4.** A rough three-dimensional two-sign shear admits infinitely many bounded solutions with scalar transverse energy equality, so T cannot be weakened to scalar energy. A shear smooth on one interval is already rigid under the scalar inequality.
- **Theorem 5.** Riemann data with vacuum on one side have a unique bounded admissible solution with no extra test.

## Technical account

![The selected solution and the selection test, from Figure 1 of the paper](/assets/figures/euler-riemann-fan-selection-fan.png "Figure 1 of the paper. Computed from the exact solver for gamma = 7/5, kappa = 1, left state (rho, u, w) = (1, 0, 1) and right state (3, 0, -1): (a) the fan, with a left shock, a contact carrying the tangential jump and a right expansion; (b) density at t = 1, which depends only on the normal coordinate; (c) the tests, of which the wild solutions fail only V.")

**A worked example.** For $\gamma=7/5$, a left state of density 1 and a right state of density 3, both at rest, with opposite sideways velocities, the fan consists of a shock moving left (speed $-1.68067$), a contact at the intermediate velocity $u_*=-0.73403$ with intermediate density $1.77541$, and a rarefaction spreading from speed $0.59313$ to $1.47397$. These values are computed exactly by `code/figure_fan.py`.

**From many dimensions to one (Sections 2 and 3).** A weighted rigidity argument shows that planar density together with V forces the normal flux to be planar wherever there is gas, so in two dimensions, and for planar initial shear, Theorem 1 reduces to Theorem 2. The transverse velocity is then transported in mass coordinates by the explicit formula (9). The genuinely three-dimensional content is the test T, which admits nonplanar transported shears.

**The one-dimensional comparison (Sections 4 and 5).** The competitor is compared with the reference fan from the shock's constant side. A sign function on the whole shock curve fixes the comparison speed; a maximal exterior graph is built from the competitor itself; the missing momentum trace is recovered from mean density traces by an averaged product of the two conservation laws; and the interior is closed by comparison with an expansion in the competitor's own mass coordinate. This is where the density trace condition replaces the bounded variation, self-similarity or full-state strong traces of earlier uniqueness proofs.

**Which test excludes the wild solutions (Section 8).** The convex-integration solutions keep planar, piecewise-constant sector densities, so they satisfy the energy inequality, planar density and D. They fail V. The exclusion is therefore a symmetry-type condition, not an energy or entropy criterion.

**What is needed (Section 12).** Table 4 of the paper records what happens when each ingredient is removed. Without V, infinitely many solutions exist for shock-containing data. Replacing T by scalar energy fails (Theorem 4). Dropping the common bounds breaks continuity. Whether planar density, or the upper clause of D, is needed is open.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the 43-page paper, which also has a claims table, a notation table, a comparison table with earlier uniqueness results and a necessity map. `code/replay.py` runs seven exact check scripts and compares each output with its recorded copy. They check the algebraic identities, sign checks and finite constructions the proofs use, with SymPy, Python fractions and sampled 50-digit evaluations where stated. One of the seven, `code/independent_checks.py`, re-derives the load-bearing identities for general or several exponents in 28 check groups. The scripts check identities and finite instances only; they do not replace the proofs.

**Release replay.** The frozen package was replayed once from a fresh copy (CPython 3.12.11, one thread): all seven checks passed with outputs matching the record, and the printed figure values were identical. An altered copy of a recorded value was rejected, and `check.py` refused to run under `python -O`. Most scripts refuse `-O`, but `small-shocks.py` and `figure_fan.py` do not, so never run the checks with `-O`. GitHub CI on Linux reruns the digest check, the seven checks and the figure values.

**Who checked what.** The arguments, text and code were developed with substantial AI assistance. Five AI-assisted review reports read the manuscript from different perspectives: editorial, proof rigour, literature, applications and readability, and an adversarial report. A second AI model audited the main theorems adversarially in separate runs (Theorems 1 and 2; Theorem 3 with its bound; Theorem 4), and a targeted audit covered the proofs added or rewritten in revision, including Lemma 1 and Theorem 5. No reviewer or audit found a mathematical error in the main arguments; compressed steps were expanded and the scope of the necessity map was corrected. Cited works were checked against Crossref and arXiv. Every objection and its resolution is listed in `REVIEW.md`, which ships in the package. These are AI-assisted internal checks, not **peer review**: no independent human has read the proofs, and they are **not formalised** in a proof assistant.

**Limitations.**

- The result is uniqueness within the class S, not among all bounded admissible solutions.
- The tests are strong. In two dimensions, planar density and V force the flow to be planar wherever there is gas, so the theorem says which symmetry-type conditions single out the fan; it is not a new admissibility principle derived from physics.
- No derivation of the tests from viscosity or numerical schemes is given. For a sliding contact, V and T rule out exactly the Kelvin–Helmholtz-type mixing a viscous approximation might produce; the selected solution is the laminar sheet.
- The data class allows a single normal wave pattern and its positive snapshots. Corrugated shocks, interacting fronts and stability outside the class are not covered, and Theorem 2 gives no stability estimate.
- Continuity holds only under common bounds.
- D is a limit along shrinking strips and can only be approximated on a grid; planar density and V can be checked directly on discrete data.

## Relationship to earlier work

The wild solutions come from convex integration (De Lellis and Székelyhidi 2009, 2010; Chiodaroli, De Lellis and Kreml 2015; Chiodaroli and Kreml 2014; Markfelder and Klingenberg 2018). Maximal energy dissipation (Chiodaroli and Kreml 2014; Markfelder 2024) and least action (Markfelder and Pellhammer 2026) fail as selection criteria. The closest structural precedent for the planar test is Chiodaroli, De Lellis and Kreml (2015, Proposition 8.1 and Remark 8.2), which assumes planar density and normal velocity of bounded variation and self-similar form; here V replaces planar normal velocity, D replaces bounded variation and self-similarity, and the competitor may contain vacuum. One-dimensional uniqueness of Riemann solutions goes back to DiPerna (1979), Chen and Frid (2000) and Chen, Frid and Li (2002) in classes of bounded variation type. The strong-trace theory of Leger and Vasseur (2011), Kang and Vasseur (2016), Krupa (2021) and Chen, Krupa and Vasseur (2022) gives stability up to shifts; Theorem 2 contains its identical-data uniqueness consequence on these data and relaxes the trace requirement to density alone, without reproducing its stability estimates. Krupa and Székelyhidi (2025) prove one-dimensional uniqueness for a pure contact without self-similarity. Uniqueness of rarefaction waves is due to Chen and Chen (2007) and Feireisl and Kreml (2015). The shear formula generalises the shear flows of DiPerna and Majda (1987) and Bardos and Titi (2010), and Theorem 4 is a narrow refinement of known shear-flow non-uniqueness. The paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts of conservation laws | Uniqueness of the fan under a density-only trace condition | No stability estimate |
| Convex-integration researchers | Which field symmetry excludes wild solutions | Uniqueness only within S |
| Numerical analysts | Tests that can be checked on computed flows | Not derived from viscosity |

## Why the problem matters

If the equations of gas dynamics allow infinitely many solutions from the same start, a simulation that converges to some weak solution has no guarantee of reaching the physical one. Energy-based criteria do not settle which solution is meant. A precise list of checkable field properties that does select the textbook answer, together with a map of which ingredients are known to be needed, turns that worry into concrete questions: whether viscous gases and numerical schemes satisfy the tests, and whether the weaker ones can be dropped.

## How to inspect or reproduce the recorded checks

From the root of the unpacked archive, with [uv](https://docs.astral.sh/uv/) and one thread (`export OMP_NUM_THREADS=1`). Keep assertions enabled: never pass `-O`.

```sh
shasum -a 256 -c SHA256SUMS
uv run --no-project --python 3.12 --with sympy==1.14.0 \
  --with mpmath==1.3.0 python3 -I -B code/replay.py
uv run --no-project --python 3.12 --with sympy==1.14.0 \
  --with mpmath==1.3.0 python3 -I -B code/independent_checks.py
uv run --no-project --python 3.12 --with mpmath==1.3.0 \
  --with matplotlib==3.9.2 python3 -I -B code/figure_fan.py
```

Each takes a few seconds. `replay.py` must end with all seven checks passed; `independent_checks.py` should match `logs/independent_checks.txt` exactly; `figure_fan.py` writes `fig_fan.pdf` to the current folder and prints the exact fan values of `logs/figure_fan.txt`. The PDF bytes may differ from the shipped figure. `latexmk -pdf manuscript.tex` rebuilds the paper (pdfLaTeX and BibTeX). The release replay and its negative controls are recorded in `REPLAY_RECEIPT.md`.

## The most valuable next projects

- Decide whether a bounded admissible competitor with planar density, mean density traces and V, but without the upper clause of D, can differ from the fan.
- Decide whether V together with D, without planar density, already selects the fan.
- Determine whether viscous approximations or numerical schemes satisfy the tests.
- Extend the selection beyond a single normal wave pattern: corrugated shocks, interacting fronts, and stability outside the stated data class.
- A specialist check of the shock comparison of Section 5 (Theorem 2) and the reduction of Section 2.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `refs.bib`, `fig_fan.pdf` | The paper (43 pages), its source, bibliography and figure |
| `code/` | `replay.py`, the seven check scripts it runs, `figure_fan.py` and `requirements.txt` |
| `logs/` | Recorded outputs of every script and `versions.txt` |
| `README.md`, `REVIEW.md`, `AI_INDEX.md` | Guide, record of internal checking, and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-TEXT`, `LICENSE-CODE`, `SHA256SUMS` | Citation and archive metadata; CC0-1.0 for text and figures, MIT for code; digests |
