## Summary

**Where could the mirror have been?** Imagine an observer who sends a flash of light and receives its reflection exactly two seconds later. In flat spacetime, with the observer at rest and light travelling one light-second per second, all the possible reflection positions are one light-second away. They form a sphere. The mirror need not exist: specifying the departure and return already picks out the surface. Its area is what this paper measures when a gravitational wave passes through.

The two events on the observer’s wristwatch are called the *tips*. Everything a signal can reach from the first tip and still get back from by the second belongs to their *causal diamond*. Its *edge* is more selective: light must make both legs of the trip with no time to spare. In the flat example all reflections happen at the same time in the observer’s frame. In a wave it is safer to think of a surface of events in spacetime, not a photograph of objects at one instant.

**What the wave changes.** A passing wave can stretch a narrow pencil of rays in one direction and squeeze it in another. That describes the fate of one beam. To measure the edge, we also need to know where each outgoing ray meets the returning light front. The banner follows the intersection through a constant wave. The gold ring is one section halfway between the tips in the coordinate used to draw it. It is neither the whole edge nor a picture from which one can read off its area.

![Two cone fronts meet at the endpoints of an interval; the adjacent panel locates the same two points on an elliptical section beside a dashed flat-space circle.](/assets/figures/causal-diamond-edge-section.svg "A slice through the echo. Left: the outgoing and returning fronts bound the allowed interval. Right: their intersection at the same coordinate is an ellipse. The dashed circle shows that slice without the wave. Figure 1 of the paper.")

**Two flat diamonds for one wave.** To ask whether the edge got bigger, first choose what to keep the same. The obvious choice is the time on the wristwatch. Another is a reading made from the light itself: measure part of the journey along each narrow beam, then average over the observer’s sky. The latter is called an *optical clock*. A flat diamond that matches the wristwatch need not match the optical clock. Here are the actual numbers for one constant vacuum wave, in the units of the paper:

| Diamond | What matches the wave? | Wristwatch duration | Edge area |
|---|---|---:|---:|
| Flat reference | Wristwatch | √2 ≈ 1.4142 | 2π ≈ 6.2832 |
| Wave | Both readings come from this diamond | √2 ≈ 1.4142 | 6.5018 |
| Flat reference | Optical clock | 1.4939 | 7.0113 |

Read down the last column. The wave edge is **3.48% larger** than the first flat edge and **7.27% smaller** than the second. The wave has not changed between comparisons. The second flat observer simply has to wait longer to reproduce the wave’s optical reading. Even the distortion of a single beam gives a different impression: in this example a beam at the axial pole has a long-to-short axis ratio of about four. It would be a mistake to translate that ratio into a fourfold change in the area of the sky.

**Can two readings recover the missing area?** Make an optical measurement from each end instead of just one. One special answer is exact: if either end reads exactly as flat space would for the known duration, and its light sheet is still expanding, the vacuum wave must be flat throughout the slab. But away from that special reading, two clocks can agree across different waves while the edge areas differ. The time is still known. The ambiguity comes from replacing a whole sky of measurements by two averages, not from a clock that lacks precision.

## Summary for specialists

The setting is a smooth exact Brinkmann plane wave on the full transverse plane. The tips lie on a central timelike geodesic with proper separation T. Positivity of the transverse Dirichlet index form is imposed on their slab: a nonzero transverse variation that vanishes at both ends has positive index. This keeps the calculation on the branch before the first conjugate hyperplane. It is not a small-curvature expansion or an assumption of constant polarisation.

Theorem 1 identifies the edge as a smooth spacelike sphere and gives its intrinsic area as an integral involving the two vertex optical matrices. Theorem 2 compares that area to the Minkowski sphere of radius T/2. In four spacetime dimensions the lower comparison holds for every smooth symmetric tidal matrix in this setting. Equality means that the tidal matrix is isotropic at each point; it means flatness **in vacuum**, where that matrix is trace-free. With more than two transverse dimensions the stated lower bound assumes null convergence, and equality then requires a flat slab.

The clock statements need an additional hypothesis: strict expansion on the sheet whose clock is used. Proposition 4 compares the two calibrations; the flat-reading corollary is a rigidity statement, not a stability estimate for approximate data. Proposition 5 establishes local independence of the area and the two averaged clocks near weak, nonzero constant profiles. The cap fraction is prescribed. Matching two readings at that fraction does not match functions of the cap fraction or direction-resolved data.

## Technical account

**From the two fronts to an area element.** A Jacobi matrix propagates a change in a ray’s initial direction into a transverse displacement. Start one such matrix at each tip. Its logarithmic derivative describes how the corresponding family of rays expands and shears. Subtract the later-tip optical matrix from the earlier-tip one and call the difference M. Positivity of the index makes M positive definite in the interior. At each value of the null coordinate u the intersection is the ellipsoid xᵀMx = 2D, where D is the separation of the tips in the other null coordinate.

Stacking the circumferences of these sections would not compute intrinsic area: a change in u does not move a fixed proper distance normal to each section. The flux calculation in Theorem 1 supplies the missing weight. In four dimensions the resulting integrand, apart from the constant πD, is the trace of M divided by the square root of its determinant. If the two eigenvalues are a and b, this is √(a/b) + √(b/a). Equal eigenvalues give 2. A disparity in either direction makes it larger. Integration gives A ≥ πT². To pass from equality of those eigenvalues to a statement about the wave itself requires the optical evolution equations; the arithmetic inequality alone does not prove flatness.

**What happens near a focus?** A focus occurs when initially distinct ray directions cease to give independent transverse displacements. Hold the wristwatch duration fixed and bring the upper tip towards the first such value. If only one of the two transverse directions focuses, the area grows like the inverse square root of the remaining coordinate gap. If both focus together, the area instead has a finite, positive one-sided limit, even though every fixed interior ellipse reaches out to arbitrarily large transverse distance. These are limits from before the focus. The second result does not assert that a compact edge of that area exists *at* the focus.

![Area comparisons for constant waves: at left the wave area lies between two distinct flat references; at right the fixed-duration area grows near the first simple focus.](/assets/figures/causal-diamond-area-comparison.svg "Two regimes of the same family (Figure 2). The left panel uses an expanding sheet for the optical comparison. The right follows the wristwatch comparison towards the first focus; an optical clock need not remain defined throughout that approach.")

**How the optical clock is set.** On a given ray, define an area radius by the beam area per unit solid angle on the observer’s sky. Choose an inner cut, or *cap*, where this radius is a specified fraction of its terminal value. Calibrate the ray parameter by the rate of radius growth there and measure the remaining interval to the edge. Average these intervals with weights proportional to terminal radius. The example above uses a cap fraction of one tenth. Some sheets cease to expand before reaching a focus; the clock comparison cannot be extrapolated into that region just because the area integral still exists.

## Relationship to earlier work

Gibbons and Solodukhin, and later Wang, studied what the geometry of *small* causal diamonds records about curvature. A local expansion organises information near the tips by scale. The question here is different: for an exact plane wave, how large is the entire edge at a specified finite duration, even as the upper tip nears a focus?

The paper uses the plane-wave action and conjugacy framework discussed by Flores and Sánchez, and the Jacobi description of caustics studied by Harte and Drivas. The optical clock and the classical focusing bound are credited to Chandrasekaran. The contribution claimed here is the two-front intrinsic area calculation and what follows when the wristwatch and optical comparisons are applied to the *same* edge. The paper does not infer an entropy law, a quantum correction or a result for arbitrary radiative spacetimes.

## Evidence, assurance and limitations

| Question | Evidence in the candidate | What it does not establish |
|---|---|---|
| Does the comparison hold across admissible profiles? | Written proofs using the two fronts, optical evolution and the index condition | A generalisation beyond exact plane waves |
| Can two exact clock readings leave the area undetermined? | Local analytic rank proof; rational polynomial sign checks for its coefficient calculation | Global uniqueness or non-uniqueness for every possible reading |
| Does the formula work with changing polarisation axes? | Metric integration, the trace formula and ray shooting give 6.4358526664 for a noncommuting test profile | Independent replication: the routes share the Jacobi dynamics |
| Are the numerical clock matches resolved at the reported scale? | Refitting on finer grids changed the reported trace areas by less than 0.00000000004 | An exact match proved by rounded decimals, or an experimental error budget |

For a concrete test of the clock ambiguity, one pair of symmetric profiles gives the same printed reading, 0.639578084, at both ends. Their computed areas are 6.302086725 and 6.303055788, a gap of about 154 parts per million. A second pair has different readings at the two ends but again matches each end across the pair; its area gap is about 20 parts per million. These are numerical illustrations. The reason *exactly* matched readings can leave a continuous interval of areas is the nonsingular three-variable map in Proposition 5, not the number of matching digits in the table.

The release is an AI-assisted, unrefereed candidate. Public source and replayable checks permit scrutiny; neither external specialist review, unaffiliated reproduction nor proof-assistant verification is established.

## Who should care, and why

| Reader | A useful starting point |
|---|---|
| Relativist studying null cuts | Theorem 1 counts area on the intersection of two fronts, including the varying endpoint along each ray. |
| Numerical geometer | The mixed-polarisation benchmark forbids a shortcut based on a single fixed eigenframe. |
| Reader interested in inverse problems | Compare the exact flat-reading corollary with the nearby non-flat examples: a datum can identify one exceptional geometry without identifying its neighbours. |

## Why the problem matters

The area and the clock are both built from the same light rays. What differs is the averaging: the area involves a sky average of squared radius, while the clock combines radius and calibrated interval with a different weight. Knowing one average can constrain the other without reconstructing it. The plane-wave model makes that loss of information explicit in a setting where the whole surface, not just one beam, can be calculated.

## How to inspect or reproduce the recorded checks

Start with Figure 1 of the [versioned paper](https://github.com/ipitchford/causal-diamond/releases/download/v0.1.0-candidate/causal-diamond.pdf), then follow Theorem 1 from the front equations to the flux integral. For the clock question, read Proposition 4, Proposition 5 and the single-flat-reading corollary together. The [numerical guide](https://github.com/ipitchford/causal-diamond/blob/v0.1.0-candidate/numerical/README.md) gives the environment and replay commands.

For a short exact check, run the coefficient calculation and look for the constant-profile area coefficient 1/540 and positive Bernstein bounds on all four cap subintervals. For a numerical check, use the noncommuting profile and compare the three area evaluations with each other before comparing them with the flat value 2π. A successful run of the supplied code is a replay; a new implementation of the optical evolution would test a different source of error.

## The most valuable next projects

Measure the clocks at several cap fractions simultaneously. Each fraction changes which part of each ray is sampled, so the single-fraction rank result does not settle that experiment. A separate question is stability: given nearly flat readings with specified error bars, what size of tidal profile can still be hidden? Exact flat-reading rigidity supplies a boundary case, not a quantitative answer.

## What is in the evidence package

| To inspect | Open in the [versioned source](https://github.com/ipitchford/causal-diamond/tree/v0.1.0-candidate) |
|---|---|
| The argument and hypotheses | `causal-diamond.tex`; the typeset PDF is attached to the release |
| The two figures and their plotted data | `numerical/edge-section.pdf`, `numerical/area-comparison.pdf`, `numerical/figure-data.csv` |
| Rational sign checks and near-focus checks | `numerical/exact_coefficients.py`, `numerical/focal_checks.py` |
| Numerical methods, requirements and outputs | `numerical/README.md`, `numerical/requirements.txt`, `numerical/verify.py`, `numerical/numerical-results.json` |
| Claim-by-claim navigation | `AI_INDEX.md` |

The [archived version](https://doi.org/10.5281/zenodo.24626767) identifies the research package behind these results.
