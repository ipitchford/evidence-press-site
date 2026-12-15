## Summary

**The physical picture.** Think of a region of space with no magnets and no electric currents in it. A steady magnetic field in that region cannot change arbitrarily fast from place to place. If it changes sharply at some point, then either the field is strong somewhere nearby, or a magnet or a current is nearby. Anyone who reads a field map uses this rule of thumb. This paper finds the exact version of it in the simplest setting, a ball.

**The answer in words.** Take a ball with no magnets or currents inside. Find the strongest field anywhere in the ball and divide it by the radius. At the centre, the field can change, per unit length, by at most 1.3576… times that ratio. One explicit field reaches this limit. It is zero at the centre and equally strong at every point of the surface.

**A second contest, won by the same field.** Suppose the field is zero at the centre. How strong can it be a little way out? At each distance from the centre, up to nine tenths of the radius, the same explicit field is the strongest possible. In the whole ball there is also a simple limit: the strength, as a fraction of the peak, is always less than 1.3576… times the distance, as a fraction of the radius.

| Distance from the zero (fraction of the radius) | Largest possible strength (fraction of the peak) | Simple limit: 1.3576… × distance |
|---|---|---|
| 0.1 | 0.13525 | 0.1358 |
| 0.3 | 0.39383 | 0.4073 |
| 0.5 | 0.62057 | 0.6788 |
| 0.7 | 0.80470 | 0.9503 |
| 0.9 | 0.94493 | no better than the peak |

The middle column is from Section 7 of the paper.

**Where the question comes from.** In the plane, a classical result called Schwarz's lemma says how fast a bounded function of a complex variable can grow from a zero, and there the constant is exactly 1. The closest three-dimensional relatives of such functions are called *monogenic functions*. Those with values in the so-called reduced quaternions are magnetic-type fields in other notation, and for them the constant is no longer 1. Hung Manh Nguyen ([arXiv:2611.16332](https://arxiv.org/abs/2611.16332)) posed the problem, proved that the constant lies between 80/61 (about 1.3115) and 1.35784, and asked two questions: can the best possible function be described, and does the simple limit hold throughout the ball? This paper describes the function and shows that the limit holds.

**What is not claimed.** There is no closed formula for 1.3576…. The exact limit at each distance is proved only up to nine tenths of the radius. The result is not a design for a magnet or coil, and it does not guarantee that coils are far away. The proof is computer-assisted: some of its steps are inequalities checked by a computer with guaranteed error bounds. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let $\mathbb B$ be the open unit ball of $\mathbb R^3$. An admissible field is $B:\mathbb B\to\mathbb R^3$ with zero divergence, zero curl and $|B|\le1$. Let $C_*$ and $c_{\mathrm F}$ be the suprema of the operator norm and the Frobenius norm of $\nabla B(0)$.

- **Theorem 1 (centre).** $C_*=1.357619251814\ldots$, enclosed to within $6\cdot10^{-41}$, and $c_{\mathrm F}=\sqrt{3/2}\,C_*=1.662737\ldots$. A field attains either constant if and only if it is $\pm F$ after a rotation, for one axially symmetric field $F$. This $F$ is odd, has $|F|=1$ on the whole unit sphere, and its potential extends to $|x|<\sqrt{26/25}$.
- **Theorem 2 (growth away from a zero).** Let $B(0)=0$. Then $|B(x)|<C_*|x|$ for $0<|x|<1$. For $|x|\le9/10$ also $|B(x)|\le\Phi(|x|)$, where $\Phi(r)$ is the strength of $F$ on its axis, with equality at some $x\ne0$ only for $\pm F$ after a rotation that takes its axis to the line through $x$.
- **Corollary 3 (monogenic functions).** If $f$ is monogenic in $\mathbb B$ with values in the reduced quaternions, $|f|\le1$ and $f(0)=0$, then $|f'(0)|\le C_*$, with equality for exactly two functions $\pm f_*$. The bounds of Theorem 2 hold for $|f(x)|$.

## Technical account

**Constant strength on the sphere.** In the plane the best function for Schwarz's lemma, $f(z)=z$, has modulus exactly 1 on the circle. The paper looks for a field in three dimensions with the same property. This is a system of quadratic equations for the coefficients of $F$. A numerical solution is easy to find, and a contraction argument on the infinite system proves that an exact solution lies within $10^{-41}$ of the stored decimals.

**A weight that certifies optimality.** To show that no competitor does better, the paper constructs a positive weight $W$ on the sphere such that the weighted average of $W\,F\cdot B$ equals the derivative being maximised, for every admissible $B$. Since $F\cdot B\le1$, this average is at most the average of $W$, and $F$ reaches that value. A competitor that also reaches it must equal $F$. The computer proves that $W>0.876$ everywhere on the sphere.

**All directions together.** The Frobenius norm measures the nine derivatives at once, so every possible shape of the derivative matrix must be compared. An estimate near the symmetric shape and verified bounds at nine angles show that every other shape does strictly worse.

**Away from the centre.** At distance $r$ the same field stays extremal, but the weight changes with $r$. The program checks the weight and one further inequality on 116 intervals of $r$ and 1200 intervals of angle, for $0\le r\le9/10$.

**What is inherited.** Nguyen's paper shows that the problem reduces to one direction, that an extremal function exists and can be taken symmetric about an axis, and that a duality identity with fields on the sphere gives upper bounds. Its upper bound was already within $2.3\cdot10^{-4}$ of the true value. The argument here uses an attained form of that duality.

## Evidence, assurance and limitations

- **Theorem 1** has a written proof whose finite inequalities are checked by two rigorous programs with separate arithmetic: `validate.py` (interval arithmetic with the Arb library) and `integer_check.py` (Python integers only). The two share the mathematics of the paper and the stored numbers, so they check the arithmetic and the programming, not the argument.
- **Theorem 2** has a written proof whose finite inequalities are checked by one interval program, `growth.py`. A second program, `growth_second.py`, agrees with it. That program has no complete rounding analysis, so it is a cross-check and not a second proof.
- **Floating-point illustrations, not proof:** the table of simple coils, both figures, and the evidence that the exact limit continues beyond nine tenths of the radius.
- **Release replay.** The frozen package was run once from a fresh extraction. All six check and illustration programs and both figures reproduced the stored files byte for byte. Altered copies of the stored numbers were rejected. The programs were then run on Linux in continuous integration and passed.
- **Assurance.** AI-assisted, internally checked, not peer reviewed, not formalised in a proof assistant.
- **Limits.** No closed form for $C_*$. Sharpness of $\Phi$ is proved only for $|x|\le9/10$. Other dimensions, functions with values in all the quaternions, and fields that do not vanish at the centre (for the growth theorem) are not treated.

## Relationship to earlier work

Nguyen's [Estimates of the Schwarz constant for monogenic functions in ℝ³](https://arxiv.org/abs/2611.16332) set up the problem, gave the first bounds and raised the two questions answered here. A harmonic function whose gradient has a prescribed length on the sphere is the *interior Backus problem*, which arose in geomagnetic surveying ([Backus 1968](https://doi.org/10.1093/qjmam/21.2.195)). The extremal field solves it for constant data. A uniform field solves it too, so constant strength alone does not single out the extremal field; the positive weight does. For harmonic functions and maps that need not be gradients, the corresponding sharp constant is 3/2. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts working on harmonic and monogenic functions | A sharp three-dimensional constant, its unique extremal field, and a certificate method based on a positive weight | Values in the reduced quaternions only; computer-assisted |
| People who work with measured or computed magnetic fields | Turn a peak field and a gradient into an upper bound on the distance to the nearest source or to the edge of the region where that peak holds | The peak must hold over the whole source-free ball; the bound never guarantees clearance and does not show that a source exists |
| Designers who use gradient length scales, for example for fusion devices | The sharp form of a bound that uses only the peak and the gradient | Idealised ball; no coil design is given |

## Why the problem matters

The ratio of field strength to field gradient is a length. Designers of magnets and fusion devices use such lengths as a sign of how close coils must be ([Kappel, Landreman and Malhotra 2024](https://doi.org/10.1088/1361-6587/ad1a3e)). A sharp constant says how much such a length can guarantee when only the peak and the gradient are known. A related release, [What a winding-surface offset says about stellarator coil distance](https://doi.org/10.5281/zenodo.25245675), tests how well one gradient length predicts a computed coil distance for ideal current sheets; it does not use the constant proved here.

In physical units: let a steady field have no sources in a ball of radius $d$ about a point, and let its strength never exceed $M$ in that ball. If $G$ is the largest change of the field per unit length at the point, then $G\,d\le1.35762\,M$. With the Frobenius norm of the gradient the constant is $1.66274$. Read the other way round, a point with a steep gradient has a source, *or the edge of the region where the peak bound holds*, within a distance that can be calculated. This is an upper bound on the distance to whichever of the two is nearer.

The limit is not exotic. In a floating-point comparison, two opposed coaxial loops one radius apart already reach 93.4% of it.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). From the `code/` folder:

```sh
uv run --no-project --python 3.12 --with python-flint==0.9.0 python3 -I validate.py  # Theorem 1, interval arithmetic
uv run --no-project --python 3.12 python3 -I integer_check.py  # Theorem 1 again, Python integers only
uv run --no-project --python 3.12 --with python-flint==0.9.0 python3 -I growth.py  # Theorem 2, interval arithmetic
uv run --no-project --python 3.12 --with numpy==2.3.5 python3 -I growth_second.py  # Theorem 2, cross-check (not a second proof)
```

Each program takes from a few seconds to about two minutes, ends with `PASS` (the last one with `CROSS-CHECK PASS`) and stops with an error if any check fails. The output should equal the file of the same name in `results/`. `REPLAY_RECEIPT.md` records the release replay and `ENVIRONMENT.txt` the versions and the comparison rule used on Linux.

## The most valuable next projects

- A proof that the exact limit continues from nine tenths of the radius to the surface. It needs uniform estimates as the weight concentrates at a point.
- A second fully rigorous program for Theorem 2.
- A version for fields that do not vanish at the centre (a Schwarz–Pick inequality), which Nguyen also raises.
- The same method in other dimensions.
- A proof by hand that the weights are positive.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (14 pages).
- `code/`: the two proof programs for Theorem 1, the proof program and cross-check for Theorem 2, the illustration scripts and the stored numbers.
- `results/`: the recorded output of the programs; `figures/`: the two figures.
- `REVIEW.md`: objections raised in internal checking, and the responses.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`: release records.
