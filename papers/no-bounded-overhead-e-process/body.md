## Summary

Suppose you watch an experiment as the results arrive. You might want to report evidence at any point and let different readers choose how much evidence they require. Can one running score do this almost as quickly as a test designed for each threshold separately?

Sometimes it can. In the paper's example, each observation is a coin toss labeled by group. With finitely many groups, one score can keep the extra number of observations bounded on average. With infinitely many groups of positive frequency, every fixed score satisfying the full stopping-time guarantee eventually needs arbitrarily many extra observations on average.

## Summary for specialists

Let $L$ specify the error bound $e^{-L}$ and let $V(L)$ be the infimum of mean stopping times under the fair-coin alternative among tests meeting that bound under every null law. Write $\tau_L$ for the first crossing of $e^L$ by an e-process valid for the full observation filtration. The delay is $\mathbb E_Q\tau_L-V(L)$.

With infinitely many groups this delay tends to infinity for each fixed process. The level beyond which a given delay is unavoidable can depend on the process. If group frequencies satisfy $p_j\ge c j^{-\beta}$ for $\beta>1$, the smallest attainable worst delay over $[L,2L]$ has order $\log L$. Minimax loss of expected log evidence over horizons up to $T$ then has order $\log T$.

## Technical account

Under each rival law every group has a bias of known magnitude, with an unknown sign. Averaging over the signs gives the best fixed-time evidence score. A stopping rule can use information about the signs that the score discards.

The cover shows a two-toss example from the parent study. Under one rival, heads has probability $4/5$. Stop on heads and otherwise toss again. The expected fixed-time score at this stopping time is $367/340$, above the limit of one. This example explains why the guarantee matters. The general lower bound must rule out **every** alternative score.

The proof stops each rival when it first enters a data-selected set. Summing the resulting validity bounds constrains the evidence ratio on high-probability events. Rare outcomes can sustain the mean ratio, but their contribution to expected log gain is bounded. An overshoot inequality turns the deficit into a delay. Widely separated levels give asymptotically independent group imbalances. More closely spaced levels give the quantitative rate.

## Evidence, assurance and limitations

The asymptotic results rest on written proofs. Exact finite checks test identities and stopping rules. A seeded simulation illustrates finite-group delays. Internal AI-assisted review and replay do not constitute external peer review or formal verification.

There is no universal divergent rate at every level. The logarithmic lower bound concerns the worst level in a range under the frequency condition. Its constants are not sharp, and the proof gives no useful small-sample prescription.

## Relationship to earlier work

Papers 9 and 10 of [Scientific inference under limits on evidence and measurement](https://evidencepress.org/releases/scientific-inference-limits-evidence-measurement/) give an upper bound and the coin model. This paper answers their bounded-delay question. Corenflos obtained iterated-logarithmic regret for a dependent Gaussian mixture. Here the alternative is a single i.i.d. law, and the comparison reaches mean stopping time.

## Who should care, and why

| Reader | Use | Limit |
| --- | --- | --- |
| Sequential testing researchers | Compare guarantees at one threshold with guarantees across thresholds. | The lower bound uses a specific null family. |
| Experiment designers | Identify which information a stopping rule may use. | The model does not predict delays in a particular trial. |

## Why the problem matters

Choosing a threshold before testing and publishing one reusable evidence score are different design decisions. At one chosen level even an e-process can achieve bounded overhead. The difficulty is serving all levels with the same process.

## How to inspect or reproduce the recorded checks

Extract the versioned ZIP. From its root run `shasum -a 256 -c SHA256SUMS`, then `sh code/run_all.sh` and repeat the hash check. The recorded replay used CPython 3.14.7 and the standard library. All four output files should match. The negative-control script must reject both deliberately false claims.

## The most valuable next projects

- Determine the sharp leading constant for worst-level delay under power-law frequencies.
- Find matching upper and lower rates for geometrically decaying group frequencies.
- Determine whether the Gaussian sign model also has pointwise divergence despite unbounded increments.

## What is in the evidence package

The ZIP contains the paper and LaTeX source, Python checks and recorded outputs, an evidence index, the review scope, licences and a SHA-256 manifest. The standalone PDF is identical to the copy inside the archive.
