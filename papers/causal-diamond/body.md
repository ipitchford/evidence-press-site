## Summary

Imagine sending a flash of light and receiving its echo. Where could a mirror have been for light to reach it and return at exactly those two times? In empty, flat spacetime the possible mirror positions form a sphere. A gravitational wave changes both the shape of the light fronts and the distance each ray travels before the two fronts meet.

The candidate paper calculates the area of that meeting surface, called the edge. In four spacetime dimensions, keeping the observer’s elapsed time fixed does not keep the area fixed: a non-flat vacuum plane wave makes it larger, as long as the upper tip has not reached the first focus of the lower tip. One picture of a transverse ellipse cannot measure that area. It takes the contributions from every section of the edge.

## Summary for specialists

For a smooth exact Brinkmann plane wave on the whole transverse plane, positivity of the transverse Dirichlet form identifies the two null fronts with the action minimisers. The edge is a smooth spacelike sphere. With two transverse dimensions its area is at least $\pi T^2$, with equality precisely for an isotropic tidal matrix, hence only for a flat slab in vacuum. With more than two transverse dimensions the stated Minkowski lower comparison requires null convergence.

## Technical account

At each interior null coordinate the difference of the two optical matrices is a positive matrix $M$. The section is an ellipsoid. Its normal speed, measured in the metric of the earlier cone, converts the sum over sections into a flux integral. The resulting area density is proportional to the trace of $M$ divided by the square root of its determinant. For two eigenvalues this expression depends on their ratio alone. The elementary arithmetic–geometric mean inequality gives the lower bound; the optical evolution determines when equality is possible.

As the upper tip approaches its first conjugate hyperplane, losing one transverse direction and losing both have different effects. In four dimensions a single focus gives inverse-square-root growth. At a complete focus the area has a finite **one-sided limit** even though every fixed interior ellipse escapes to arbitrarily large transverse distance. The theorem does not put a compact surface of that area at the focus.

### Why the two clocks matter

A wristwatch fixes the time between the tips. An optical clock instead measures a calibrated interval along a bundle of light rays and averages over the observer’s sky. For one worked wave the area is about 6.502. A flat diamond matched in wristwatch time has area 6.283; a different flat diamond matched in optical clock reading has area 7.011. Both comparisons can be true because they hold different measurements fixed.

On a strictly expanding vacuum sheet, even one *exactly flat* reading forces the wave to be flat on the slab. Nearby readings need not be so informative. At any one chosen cap fraction, near a weak non-flat wave, a whole interval of areas is compatible with each nearby pair of readings. The result does not match readings at all cap fractions simultaneously.

## Evidence, assurance and limitations

The general statements rest on written mathematical proofs. Exact polynomial arithmetic checks the sign calculation for local clock non-uniqueness. Numerical integrations compare three evaluations of area for a mixed wave and illustrate near-focal behaviour. They share Jacobi dynamics; agreement is not independent external reproduction. The model assumes unbounded transverse wavefronts and does not supply an experimental error model.

## Who should care, and why

For relativists the integral connects local focusing to the size of an entire two-tip cut. For numerical geometers it supplies a benchmark in which the tidal matrices cannot all be diagonalised in the same frame. For readers interested in measurement, the optical-clock example makes a precise distinction between bounding an area and determining it.

## Why the problem matters

A clock integrates light propagation along rays. The edge area integrates over the sky. Knowing whether one measurement can stand in for the other is an inverse problem, even without noise.

## How to inspect or reproduce the recorded checks

Start with Theorem 1 and the flux calculation immediately after its ray-counting proof. For the clock question, read Proposition 4, Proposition 5 and the flat-reading corollary together. The [numerical guide](https://github.com/ipitchford/causal-diamond/blob/v0.1.0-candidate/numerical/README.md) gives the environment and commands. Running the exact-coefficient script should recover the constant-profile area coefficient 1/540 and positive Bernstein bounds on all four cap subintervals.

## The most valuable next projects

A natural next test is to match the clocks at several cap fractions at once. The single-fraction result gives no answer for that experiment. Extending the area comparison beyond exact plane waves would also require controlling the entire intersection of the light fronts.

## What is in the evidence package

The archive contains the typeset paper and its LaTeX source, both vector figures, numerical data, replay scripts, and a linked guide to the claims and their limits. The [versioned source release](https://github.com/ipitchford/causal-diamond/releases/tag/v0.1.0-candidate) includes checksums for the PDF and source archive.
