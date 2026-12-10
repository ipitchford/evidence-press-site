## Summary

**The picture.** A robot heads for a wall. Its controller pushes back harder and harder as the gap closes, up to a limit. This is a classical way to avoid collisions, known as a repulsive force or potential field. The push does not arrive at once, because motors and drives take time to respond. Engineers model the slow part of that response and usually leave out the fastest part.

**The question.** The robot must now go faster, and the force limit is raised to match. How much force is needed? And which parts of the actuator's response can safely be left out of the model?

**The answer.**

> **More force is a poor cure for a slow actuator.** In the model studied, each delay stage between command and force changes the kind of growth, not just the amount. Braking earlier is far cheaper than pushing harder at the last moment.

A response stage is one step of delay: its output closes in on the command over a characteristic time, the response time. The force limit needed depends sharply on how many stages there are.

| Response stages | Force limit needed as speed rises |
|---|---|
| None | Grows as the cube of the speed |
| One | Grows as the ninth power of the speed |
| Two | Grows exponentially in the fourth power of the speed |
| Three or more | Above a certain speed, no limit is enough |

**Why it happens.** Raising the limit of this kind of force adds push only in a very thin layer next to the wall. A fast robot crosses that layer so quickly that a delayed push arrives too late.

**The number to check.** One quantity says whether a fast stage can be left out:

$$S = \frac{T_1 T_2 V^4}{\kappa}$$

Here $V$ is the approach speed, $T_1$ the response time of the stage kept in the model, $T_2$ the response time of the omitted stage, and $\kappa$ (kappa) the strength of the repulsion. $S$ compares the omitted response time with the very short time spent in the last thin layer before the wall. Because the speed enters as a fourth power, doubling it makes $S$ sixteen times larger. Once $S$ is large, ten times more force buys only about 1.5 more units of $S$.

**A worked example (illustrative; no measurements).** Take a repulsion that acts over 1 metre, a modelled response time of 100 milliseconds and an omitted stage of 10 milliseconds. At 1.5 metres per second the omitted stage raises the limit needed by 17%. At 3 metres per second it raises it more than sevenfold, although neither response time has changed.

**The way out.** Brake earlier. A command that rises in a straight line across the whole range (a ramp) needs a limit of about 15.5 m/s² at 3 metres per second in the same example, against 3120 m/s² for the classical force. The two commands use their limits differently, so this is not a contest between tuned controllers.

**What is not claimed.** The model is one head-on approach to a flat wall with exact sensing. No device is modelled, and no hardware or field data are used.

## Summary for specialists

The gap $d$ closes at speed $u$, starting at $d = \ell$ (the range) with $u = V$. The command is Khatib's force per unit mass, $\kappa(d^{-3} - \ell^{-1}d^{-2})$, clipped at an acceleration limit $B$. It passes through first-order lags with unit gain and times $T_1$ and $T_2$. "Safe" means that the body turns back before touching the wall.

- **Stages (Theorem 3.2).** The limit needed is of order $V^3$ with no lag and $V^9$ with one stage, and is exponential in $V^4$ with two. With three or more, every finite limit fails above some speed. A weighted integral of the force decides which case holds, for general force laws and positive actuators.
- **Threshold curve (Theorem 4.1).** Measure the limit as $k = B\kappa^2/(T_1^3V^9)$. In the high-speed limit there is one continuous, strictly increasing curve $k_c(S)$: contact below it, safety above it. At finite speed the true threshold is never smaller, and it converges to $k_c(S)$ uniformly for bounded $S$, including $S = 0$.
- **Price law (Theorem 6.1).** For large $S$,

$$k_c(S) \sim K\,S^{-9/8}\,e^{3S/2}.$$

A version uniform over finite speeds and ranges joins the $V^9$ law to the exponential one. The constant $K = 0.02954$ is computed, not certified.

- **Modelling requirement (Corollaries 7.1 and 7.2).** With a limit of order $V^9$, an omitted stage is tolerable only if $T_2$ shrinks like $V^{-4}$. Any extra power of $V$ in the limit relaxes this only by a factor $\log V$.
- **Contact tests (Theorem 5.1, Proposition 5.3).** An explicit bound gives the contact speed. If the omitted stage is a pure dead time whose scaled size exceeds $2^{5/3}$, about 3.17, no limit avoids contact.
- **Ramp (Proposition 3.5).** The command $B(1 - d/\ell)$ needs a limit that is only polynomial in $V$ and tolerates $T_2$ of order $1/V$. An explicit sufficient limit is given.
- **Certified values (Table 2).** Interval arithmetic encloses $k_c$ at seven values of $S$ from 0 to 8, for example $1.61 < k_c(4) < 1.68$.

## Technical account

**The thin layer.** Near the wall the classical force grows like the inverse cube of the gap. Balancing the terms of the motion gives a braking layer of thickness $\kappa/(T_1V^3)$, crossed in a time $\kappa/(T_1V^4)$. The number $S$ is the omitted response time divided by that crossing time. Comparing $T_2$ with $T_1$, or with the time taken to cross the whole range, is not enough.

**Why lag cannot be bought off.** Seen from any gap, a command issued earlier had only a short time to take effect, because the body was never slower than it is now. Turning this remark into an inequality gives a lower bound on the contact speed, and it is the easier half of the price law. The other half rests on an exact balance identity for the motion before the force reaches its limit.

![Scaled force limit needed against S on a logarithmic scale: certified points, computed curve, the law for large S and a proved lower bound](/assets/figures/price-of-actuator-lag-collision-avoidance-threshold-curve.png "Figure 1 of the paper. Bars mark certified bounds; the solid curve and the constant in the dashed law are computed. Encounters below the solid curve end in contact.")

**Reading the curve.** The limiting curve can reject a design but cannot approve one at moderate speed. The true threshold lies above it, sometimes far above: in one computed family the ratio runs from 1.003 to 39.48. In the worked example the curve corresponds to 738 m/s² at 3 metres per second with both stages, while the computed threshold is 3120.

**The worked example.** The table gives the computed limit, in m/s², at which the body just grazes the wall with both stages present. The range is 1 m, $\kappa$ is 0.05 m⁴/s², and the response times are 100 and 10 milliseconds. These are round illustrative values, not measurements.

| Speed | Classical force | Ramp |
|---|---|---|
| 1.5 m/s | 9.6 | 3.0 |
| 2.0 m/s | 51.1 | 5.8 |
| 2.5 m/s | 327 | 9.9 |
| 3.0 m/s | 3120 | 15.5 |

With the 10 millisecond stage left out, the classical force appears to need only 8.2 m/s² at 1.5 metres per second and 425 at 3. Lengthening the range does not cure this: at 3 metres per second with both stages, a range of 20 m still needs 1985 m/s².

![Acceleration limit needed against approach speed for the classical force and the ramp, each with one and with both response stages](/assets/figures/price-of-actuator-lag-collision-avoidance-worked-example.png "Figure 2 of the paper, computed for the illustrative values. The two ramp curves almost coincide.")

**A fair reading of the comparison.** The ramp becomes steeper as its limit rises, while the classical force keeps its strength and only its clipping point moves. The comparison shows two ways of spending a limit. It does not compare tuned controllers.

## Evidence, assurance and limitations

**Evidence.** The general results have written proofs in the paper. Fourteen bounds on the threshold curve are proved by interval arithmetic with outward rounding, and one of them, $k_c(4) > 1.61$, is used in a proof (Proposition 7.3). The thresholds were also computed by a separate 34-digit solver and by direct integration of the equations of motion. The constant $K$, the worked example, the finite-speed ratios and the curves in the figures are computed, not proved. The release replay ran every check from a fresh copy.

**Assurance.** Internal AI-assisted checking only: a five-role review of two earlier reports that were merged into this paper, two rounds of proof audit by a second AI system (the first ended before a full report; the second covered the whole rewritten paper and its certificate code) and a verification review. `REVIEW.md` lists the objections and what was done about each. This is not peer review and not independent reproduction. The research, proofs, computations and drafting were carried out with AI assistance.

**Limitations.**

- The model is one head-on approach to a flat wall, with exact sensing and no actuator memory on entry.
- No device is modelled. The worked example is illustrative and uses no measurements.
- The limiting curve can reject a design but cannot approve one at moderate speed.
- The constant $K = 0.02954$ is computed, not certified.
- Sampling, noise, rate limits, oscillating actuators, glancing approaches with a pull towards a goal, and several obstacles are outside the theorems.
- One family of examples uses force limits as large as $10^{18}$ in scaled units. They illustrate theorems and describe no hardware.

## Relationship to earlier work

The repulsive force is Khatib's, from 1986. Khatib advised choosing the range according to the maximum speed and the deceleration available; here the range is held fixed, and the paper shows that lengthening the range alone escapes neither the ninth-power law nor the exponential one.

That neglected actuator dynamics can defeat a safety argument is well established. Seiler, Jankovic and Hellstrom show a violation caused by an unmodelled input delay. Chen, Molnar and Orosz feed back the state of the lag and keep safety, for linear systems, under the same input bounds as the design without lag. Di Gregorio, Carnevale and Notarstefano, and Krishnamurthy and Khorrami, prove that safety of a simplified model carries over when the omitted dynamics are fast enough, on a fixed operating set. The question here is how the meaning of "fast enough" changes when speed and force grow together.

The weighted integral that decides the number of tolerable stages has the same form as a criterion of Yang and Brunner (2014, Theorems 3.6 and 3.7) for "quenching" in Volterra integral equations, and that form is credited to them. The paper makes no priority claim.

## Who should care, and why

| Audience | Use | Caution |
|---|---|---|
| Robot control engineers | Check $S$ before raising a force limit | One head-on model |
| Safety analysts | Reject designs with an explicit test | Cannot approve a design |
| Control theorists | A sharp law for omitted dynamics | One force law |

## Why the problem matters

Leaving fast dynamics out of a model is routine and usually harmless. This paper gives a case in which the usual comparisons become more reassuring as speed rises while the true margin disappears. It also gives the quantity that shows the problem, and a command shape that largely avoids it in the model studied.

## How to inspect or reproduce the recorded checks

From the `code/` folder of the unpacked archive, with Python 3.10 or later and the packages in `requirements.txt`:

```sh
python -B run_all.py
python -B run_all.py --quick
```

The first command runs everything in about 15 minutes with 4 workers. The second leaves out the two slow interval bounds at $S = 8$. Each ends with "ALL CHECKS PASSED" only if every step succeeds. The full run was replayed locally for this release; GitHub CI uses the quick version on Linux and also checks that two false bounds are refused.

## The most valuable next projects

- Certify thresholds over ranges of physical parameters, not only at single points.
- Find the corresponding law for other force laws and for more omitted stages.
- Find the best command, and the smallest limit, among commands that depend on position only.

## What is in the evidence package

- `manuscript.pdf` (24 pages), `manuscript.tex`, `manuscript.bbl`, `references.bib`, `figure1.pdf` and `figure2.pdf`.
- `code/run_all.py`: the single runner, with `code/requirements.txt`.
- `code/certificates.py` and `code/interval.py`: the interval bounds (standard library only).
- `code/threshold_orbit.py`, `code/price_law_checks.py`, `code/paper_numbers.py` and `code/encounters.py`: the numerical checks, examples and tables.
- `code/make_figures.py`: redraws the figures.
- `code/results/`: the recorded outputs and certificate records.
- `README.md`, `AI_INDEX.md`, `REVIEW.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `LICENSE.md`, `licences/` and `SHA256SUMS`.
