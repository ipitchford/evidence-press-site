## Summary

**What is a resting state?** Picture a large network of nerve cells in which every cell sends signals to every other. A resting state is a pattern of activity that keeps itself going unchanged: each cell receives exactly the signals that hold it where it is. If nothing disturbed the network, the pattern would last for ever.

**The question.** Connect the cells at random, choose the connections once, and leave the network without input. If the connections are strong, there can be a great many resting states. How many does one such network have?

**Why an average can mislead.** The average number over all possible networks was known to grow exponentially with the number of cells. That does not settle the question. Suppose that almost every network had a single resting state, and that a few extremely rare ones had an enormous number. The average would be enormous too, and it would describe hardly any network.

**The answer.** This does not happen here. The number of resting states in a single large network grows at the same exponential rate as the average. The statement holds with a probability that tends to one as the network grows, for every fixed strength of the connections above the critical value.

**How fast is that?** The strength of the connections is measured by the gain $g$, and the critical value is 1. At gain 2, a numerical estimate says that the leading exponential factor doubles with every 28 additional cells. At gain 1.1 it takes about 4,800 cells.

**They are not places where the network settles.** With a probability that tends to one, every one of these resting states is unstable: small disturbances grow. The result is a count. It does not say which resting states the activity comes near.

**What was expected, and what is new.** The answer is the expected one. Stubenrauch and co-authors calculated the average, and their calculations and simulations pointed to it. What is new is a proof. Its method is due to Atashbar, who introduced it for random games, and was extended by Domínguez García de Viedma to models of competing species.

**What stays open.** Only the exponential rate is determined. The number itself may differ from the average by a large factor, as long as that factor grows more slowly than an exponential. The result is about networks without input, and it does not show that a weak input changes the number of resting states abruptly. The network is a model, and nothing here is a statement about real brains.

**Status.** A mathematical proof, with one inequality verified partly by computer with guaranteed error bounds. The work is AI-assisted and was examined by AI-assisted reviewers. No human specialist has read it. Not peer reviewed; not formally verified.

## Summary for specialists

The model has $N$ units,

$$\begin{gathered}\dot x=-x+J\tanh x,\\ J_{ij}\sim N(0,g^2/N)\ \text{independent},\end{gathered}$$

the diagonal included, drawn once and then held fixed. Let $Z_N$ be the number of solutions of $x=J\tanh x$. The origin is counted, and so are both members of each pair $\pm x$. For $g<1$ the origin is the only one, with probability tending to one.

Write $G=g^2$, $\gamma=N(0,1)$, $f_q(y)=\tanh(\sqrt q\,y)$ and $d_q=G(1-f_q^2)^2$. Put

$$\begin{gathered}\mathcal L_z(q,\nu)=\tfrac12\Bigl(\int\log(1+zd_q)\,d\nu-z\Bigr),\\ \Sigma(g)=\sup\bigl\{\mathcal L_z(q,\nu)-\mathrm{KL}(\nu|\gamma)\bigr\},\end{gathered}$$

where the supremum is over $q>0$, $0\le z\le1$ and probability laws $\nu$ with $\int f_q^2\,d\nu=q/G$.

**Theorem 1.1.** Let $g>1$ be fixed. The supremum is attained and positive, and as $N\to\infty$

$$\begin{gathered}\frac1N\log Z_N\to\Sigma(g)\\ =\lim_{N\to\infty}\frac1N\log\mathbb E Z_N\end{gathered}$$

in probability and in $L^1$.

**Theorem 1.2.** As $\varepsilon\to0$, $\Sigma(1+\varepsilon)=\frac{16}{81}\varepsilon^3+O(\varepsilon^4)$. As $g\to\infty$,

$$\begin{gathered}\Sigma(g)\to\log\bigl(e^{-1/\pi}+\mathrm{erf}(1/\sqrt\pi)\bigr)\\ =0.264239\ldots\end{gathered}$$

Both limits are taken after $N\to\infty$. Both forms were found before by Stubenrauch and co-authors for the mean.

**Corollary 1.3.** Fix an open neighbourhood of the set of maximising pairs $(q,\nu)$. With probability tending to one, all but a fraction $e^{-cN}$ of the equilibria have their radius and their profile of activity in it. It is not proved that there is only one maximiser.

**Theorem 3.2.** For every $g>1$ and every maximiser, an explicit integral $M(c)$ for one unit satisfies $M(c)\le e^{-\kappa c^2}$ for some $\kappa>0$ and all overlaps $c\in[-1,1]$. This is the step that is verified partly by computer.

Numerical estimates of the rate, which are not used in the proof:

| Gain $g$ | Estimate of $\Sigma(g)$ | Additional cells for a factor of two |
|---|---|---|
| 1.1 | 0.000144 | 4,819 |
| 1.5 | 0.007143 | 97 |
| 2 | 0.024825 | 27.9 |
| 3 | 0.061379 | 11.3 |
| 10 | 0.168011 | 4.1 |

**Instability.** By Theorem A of the companion paper on [networks without input](https://evidencepress.org/releases/random-network-unstable-rest-states/) ([doi:10.5281/zenodo.25757019](https://doi.org/10.5281/zenodo.25757019)), with probability tending to one every equilibrium has a number of unstable directions proportional to $N$, and the starting states from which the network comes to rest have measure zero.

## Technical account

**The mean (Section 2).** A Kac–Rice formula writes the mean number of equilibria as an integral of a density times a mean absolute determinant. Its exponent is the supremum above. Every maximiser has an explicit density with respect to the normal law.

**Why the ordinary second moment is avoided (Section 3).** The upper bound follows from the mean by Markov's inequality. The lower bound needs a count of pairs. Each equilibrium with nearly the optimal profile is given a weight, which cancels the random determinant. A second, quadratic weight concentrates the count near the maximiser. The count is then compared between two correlated matrices, and an analytic rotation of the randomness turns a positive probability into a probability that tends to one.

**One unit (Theorem 3.2).** What remains is an inequality about a single unit: for a pair of equilibria with overlap $c$, the contribution $M(c)$ must stay below $e^{-\kappa c^2}$. If it failed at some overlap, pairs at that overlap could dominate the count.

**All gains at once (Sections 4 to 8).** The gain is replaced by the radius of the resting state as the parameter. All maximisers lie in a bounded range. The inequality is reduced to an angular inequality for radius at most two, and to three separate estimates for larger radius: nearly coincident points, the sharp bend of the response, and the remaining overlaps.

**The computation (Section 9).** A program of about 600 lines verifies the remaining finite list of inequalities between explicit integrals, with rigorous error bounds. A second computation with other code, subdivisions and quadrature supports the same inequalities. It is not used in the proof.

**The two ends (Section 10).** Just above gain one and at large gain the rate is found by hand. The profile of most equilibria follows from the main theorem, because the equilibria with a different profile have a smaller exponent already in the mean.

## Evidence, assurance and limitations

- **What the claim rests on.** A written proof with cited theorems of probability, and one inequality for a single unit that is verified partly by computer. No program checks the written arguments, and nothing has been formalised in a proof assistant.
- **The computed step.** It relies on a correct C++ compiler and on standard floating-point arithmetic. The second computation uses the same lemmas and its error allowances are not independently certified, so it is support and not a second proof.
- **Tests that can fail.** The replay alters eight ingredients of its own programs, one at a time. Each altered case has to be refused.
- **Review.** All reviews were AI-assisted. One reviewer checked the main argument at every gain above one, together with its programs. One reader with no part in the work read a complete version of the paper and judged it ready after listed changes. The changes were made and were then read by the coordinator of the work, and by no further reviewer. No human specialist has read the work. Not peer reviewed; not formally verified.
- **Exponential rate only.** Nothing finer is proved about the number divided by its mean.
- **Large networks at fixed gain.** No size is given from which the statement holds, and no rate at which the probability of falling short tends to zero.
- **This network only.** The response is $\tanh$ and the connections are independent and Gaussian with equal variances. There is no input.
- **Estimates.** The values of the rate in the table are ordinary floating-point results.
- **The picture** at the top of this page is an illustration. It is not part of the proof.

## Relationship to earlier work

**The expectation.** Stubenrauch, Keup, Kurth, Helias and van Meegen (2025) calculated the exponent of the mean for this network, gave both limiting forms, and reported simulations which suggest that the mean is close to the typical number. They expected the density of resting states to be the same in the average and in typical networks. The present paper proves the agreement of the two exponential rates.

**The mean number.** Wainrib and Touboul (2013) linked the transition at gain one to exponential growth of the mean. A preprint of Touboul dated 27 December 2026 proves a formula for the exponent of the mean for a class of response functions and leaves the typical number open. Its statements were read and its proofs were not checked. Takeuchi, Takahashi and Kabashima (December 2026) derive the growth rate of the mean for partially symmetric connections with the replica method, and leave the typical number to future work.

**The method.** The weighted count, the exchange of randomness and the rotation are those of Atashbar ([Hexagon 2612.03577](https://hexagonmath.org/abs/2612.03577)), who introduced them for the Nash equilibria of random two-player games. The second quadratic weight and the comparison by Mehler's formula are those of Domínguez García de Viedma ([doi:10.5281/zenodo.25481566](https://doi.org/10.5281/zenodo.25481566)), who used them for Lotka–Volterra systems. What is specific to the present paper is the application at the optimal profile when there is no randomness outside the matrix, and the proof of the inequality for one unit at every gain above one.

**Typical numbers elsewhere.** Kivimae (2024) proved that the typical and the mean number agree for random fields on the sphere, under conditions on the parameters. Lacroix-A-Chez-Toine, Le Doussal and Ros (2026), and Yang, La Camera and Mongillo (2026), predicted typical numbers in related systems by methods of theoretical physics. This is therefore not the first result on typical numbers of equilibria in a random network.

**With input.** An earlier paper in this series, [How much steady input does a random circuit need before it has a single resting state?](https://evidencepress.org/releases/steady-input-single-resting-state/) ([doi:10.5281/zenodo.25754670](https://doi.org/10.5281/zenodo.25754670)), treats the same network with a random input of fixed strength. There the mean is larger than the typical number by an exponential factor, because rare networks with unusually small input carry it. Several estimates used here come from that paper. The two papers together do not show that a weak input changes the number of resting states of a typical network abruptly.

**How the comparison was made.** Searches on 29 December 2026 (recent arXiv listings, OpenAlex, DataCite, Crossref, GitHub and the web) found no earlier proof. They have a limited scope, and zbMATH and MathSciNet were not searched. Most of the cited sources were read in part. The record in the package says which parts, and it lists queries that were run, each with its date, service and result.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Theorists of neural networks | The calculated exponent of the mean number of resting states also describes a single large network | Exponential rate only; no input; no statement about the motion |
| Probabilists who count equilibria | A case in which the typical and the mean exponent agree at every gain above the transition | The method is due to Atashbar and Domínguez García de Viedma; one inequality is verified partly by computer |
| Physicists who compute averages over disorder | A proved example in which the annealed and the quenched exponent are equal | For this model only; with random input of fixed strength they differ |
| Anyone who relies on averages of large random systems | A worked case of the question whether an average describes a typical member | The answer depends on the system |

## Why the problem matters

Random networks with strong connections are a standard model of irregular activity that a network generates by itself. Their resting states are used as landmarks for that activity. Most calculations count them on average over all networks, because the average is easier to compute. Whether such a count says anything about one given network is a separate question, and for a closely related network with random input the answer is no. Here the answer is yes, on the exponential scale. That makes the known formula for the average a statement about individual networks.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25759674](https://doi.org/10.5281/zenodo.25759674)) or the GitHub release, download these files into one folder:

- `typical-number-of-resting-states.zip`: the paper with its source, the programs with their recorded output, and the documentation
- `typical-number-of-resting-states.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.10 or later and a C++17 compiler, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q typical-number-of-resting-states.zip -d network
cd network
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install -r package/requirements.txt
../env/bin/python -I -B package/replay.py
../env/bin/python -I -B package/replay.py second
```

Both digest checks must report `OK` for every file. The first replay takes one to two minutes on one processor core. It runs the verification used in the proof and then eight altered cases, and ends with `PASS: all bounds hold and all 8 altered cases were refused`. The second one takes two to three minutes, runs the second computation, and ends with `PASS second computation`. The automatic check on GitHub runs the first replay on Linux.

The programs prove inequalities between numbers. The written proof has to be read.

## The most valuable next projects

- Find how the number of resting states divided by its mean behaves, beyond the exponential rate.
- With random input of fixed strength, decide whether the number in a typical network has a definite rate, and whether the mean at a given size of the input is representative.
- Find out whether the resting states have a bearing on the motion of the network, although all of them are unstable.
- Replace the computed inequality by a proof that needs no computer and explains why it holds.
- Extend the result to other response functions and to other laws of the connections.
- A check by specialists in random matrices and in the counting of equilibria, above all of Sections 3 and 6 to 9.

## What is in the evidence package

One ZIP file, `typical-number-of-resting-states.zip`, contains:

- `paper/`: the 32-page paper with its LaTeX source, figure and bibliography.
- `package/`: the programs, their recorded output, the second computation, and `replay.py`, which runs the verification and the altered cases.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
