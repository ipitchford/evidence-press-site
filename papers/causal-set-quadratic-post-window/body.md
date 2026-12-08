## Summary

Imagine watching a growing network of events. Each new event chooses earlier events as its predecessors. If one event follows another through a chain of links, their order is visible even when the direct links and birth labels are lost.

A *post* is an event comparable to every other event. The growth after a post can resemble a simpler process, originary percolation, which uses a fixed probability to choose predecessors. This paper asks how long that resemblance lasts. When the observation window grows as a power of the number of possible ancestor counts, the dividing power is one half. Below it, the average discrepancy vanishes uniformly over the allowed growth laws. At the dividing power there are laws for which a visible chain still distinguishes the two processes.

In the illustration, P is the post. The three drawings show the same order with different birth labels. Only one ordering makes the post and the first two births a chain. Averaging over the three labellings gives a probability of one third for that observation.

## Summary for specialists

Fix the parent paper’s comparator at each ancestor count. Write $N$ for the number of possible counts and $H$ for the number of births after the post. The sum of the total-variation distances is at most $CH^2[1+\log(N+H)]$. A family of admissible coupling sequences gives a lower bound of order $H^2\log H$ at $N=H^3$. At $N=64H^2$ the probability of a chain separates the laws by a positive constant on a positive fraction of the counts. For $H=\lfloor N^\gamma\rfloor$ with positive exponent, uniform mean convergence holds exactly when $\gamma<1/2$.

## Technical account

The upper estimate compares one birth at a time. Marking a selected predecessor turns the remaining choices into a sample from a finite population. A centered expansion controls the error when removing that mark. When connections are dense, two-step paths often preserve the order after an individual link changes. This reduces the cost of comparing the entire observed order.

For the converse, a sequence of large coupling weights makes selected subset sizes concentrate near successive peaks. Two consecutive births have no intermediate event between them. Whether the whole window is a chain therefore records a product of immediate-predecessor probabilities, and those probabilities separate the two laws on explicit ranges of ancestor counts.

## Evidence, assurance and limitations

The upper and lower bounds are proved analytically. The code checks finite row identities, chain probabilities and cases of label erasure. The result concerns uniform averaging over possible ancestor counts. A growth history can encounter posts with different frequencies. Between the sufficient window scale and the necessary square-root condition, logarithmic factors remain unresolved. The manuscript is unrefereed.

## Relationship to earlier work

The earlier window theorem bounded the sum by a quantity cubic in the number of births. The paper determines the optimal power for the observed order and shows why the same threshold applies when birth labels are erased. The effective post law comes from Martín and collaborators. Discrete general covariance, as developed by Rideout and Sorkin, supplies the symmetry among natural labellings. [Parent release](https://evidencepress.org/releases/causal-set-growth-percolation-density/)

## Who should care, and why

| Audience | Potential use | Required caution |
| --- | --- | --- |
| Causal-set researchers | Determine how a growing observation window affects a percolation approximation. | The comparator is fixed by the ancestor count. |
| Researchers comparing random orders | Use a chain as a witness that the two order laws differ. | The lower construction may depend on the window size. |

## Why the problem matters

A good approximation for one birth can accumulate appreciable error over a long observation. A bound for raw predecessor choices can also overstate the effect on an observer who sees only the final order. The threshold addresses the error for that observer, and the chain construction shows where a uniform guarantee must fail.

## How to inspect or reproduce the recorded checks

Open the versioned archive and run the standard-library Python checker from its root. Compare the output with the included transcript.

```sh
python3 -I -B -O code/check.py
```

The output gives 1,620 exact marking and variance checks, three chain-probability gaps, four interval counts and three small label-erasure comparisons. These tests cover finite examples of the written proof.

## The most valuable next projects

- Find the exact convergence boundary for windows that differ from the square-root scale by logarithmic factors.
- Determine which assumptions on a growth history would let the average over possible ancestor counts describe the posts actually encountered.

## What is in the evidence package

The release includes the typeset manuscript and Markdown source, the checker and expected output, a guide to the evidence, a record of research comparisons, licence notices and an integrity manifest.
