## Summary

**What it is about.** Take a large number of cells, wire every pair together at random, and let their activity run without any input from outside. Can such a network ever come to rest, or fall into a short repeating rhythm? If the connections are strong enough, almost never. This paper proves it for a standard mathematical model.

**The model.** Each cell has an activity. It passes a signal to every other cell, and to itself. The signal grows with the activity but cannot exceed a fixed limit. The strengths of the connections are drawn at random once and then kept. One number, the gain $g$, sets how strong they are. The critical strength is $g=1$. Above it, simulations show irregular activity that does not settle.

**Why does it not settle?** A state of rest is a pattern of activity that would stay exactly as it is. Calculations show that a strongly connected network has a very large number of them on average. So the reason is not that there is nowhere to rest. The paper proves that no resting place holds.

- **Every state of rest is unstable.** Around each of them, a fixed share of all the possible kinds of disturbance grows instead of dying out. The starting points from which the network does come to rest have volume zero: a starting point chosen at random is almost surely not one of them.
- **Short repeating rhythms are unstable too**, in the version of the network where all cells update together, step by step. This holds for every rhythm that repeats after at most $K$ steps, where $K$ is any number fixed in advance.
- **The same holds with several types of cells**, when the strength of a connection depends on the types of the two cells. One number computed from the strengths replaces $g$, and some types may be left unconnected.

These statements hold together for all states of rest, or all short rhythms, of one network. They can fail for an unlucky choice of connections, but the probability of that is exponentially small in the number of cells.

**What is new.** Physicists had already concluded that all states of rest should be unstable. Stubenrauch and co-authors did so in detail, in a paper of 2025. The paper turns this into a proof that covers every state of rest at once. The way of counting is adapted from a proof by Pablo Domínguez García de Viedma about models of competing species. For short rhythms the paper knows of no earlier statement of this kind. The difficulty there is that a rhythm uses the same connections again at every step.

**What it does not settle.** The paper does not prove that the activity is chaotic. A stable rhythm whose length grows with the size of the network is not excluded, and neither is a stable rhythm in the network that runs in continuous time. How many states of rest a single network has is the subject of a [later paper](https://evidencepress.org/releases/typical-number-of-resting-states/). The model is a strong simplification, and nothing is proved about real brains. The theorem is about large networks and does not say how large is large enough.

**Status.** A mathematical proof; no part of it uses a computer. A small numerical illustration comes with the paper. The work is AI-assisted, and it was checked by AI-assisted adversarial review. No human specialist has checked it. The last changes to the paper were not read by a further reader. Not peer reviewed; not formally verified.

## Summary for specialists

Let $J$ be an $N\times N$ matrix with independent centred Gaussian entries of variance $g^2/N$, diagonal included, let $\phi$ act coordinatewise, and put $F(x)=J\phi(x)$. The paper treats the flow and the map

$$\begin{gathered}\dot x=-x+F(x),\\ x_{t+1}=F(x_t).\end{gathered}$$

The response $\phi$ is odd, bounded, nondecreasing and $C^1$, with bounded derivative and $\phi'(0)=1$. All statements are for $N$ large, on an event of probability at least $1-e^{-cN}$.

- **Theorem A (rest states).** Assume also $|\phi'(s)-1|\le C|s|^\alpha$ near zero, for some $\alpha>0$, and let $g>1$. Every solution of $F(x)=x$, zero included, has at least $\varepsilon N$ eigenvalues of $DF(x)$ with real part above $1+\varepsilon$. On the same event, the set of initial points whose flow converges to a rest state has Lebesgue measure zero.
- **Theorem B (short cycles of the map).** Assume that $\phi$ is real analytic, with a locally Hölder derivative of at most polynomial growth, as for $\tanh$. Let $g>1$ and fix $K$. For every $k\le K$, every solution of $F^k(x)=x$ has at least $\varepsilon N$ eigenvalues of $DF^k(x)$ of modulus above $1+\varepsilon$. On the same event, the set of initial points whose orbit converges to a cycle of period at most $K$ has measure zero.
- **Theorem C (cell types).** Let there be finitely many types with limiting fractions $p_a>0$, and let the weights from type $b$ to type $a$ have variance $g_{ab}^2/N$, where $g_{ab}\ge0$ may vanish. If the matrix $S_{ab}=g_{ab}^2p_b$ has spectral radius above one, both conclusions hold under the hypotheses of Theorem B. No irreducibility is needed, and $J$ may be singular.

The constants $c,\varepsilon>0$ depend on $\phi$, on the gains and, for cycles, on $K$. They are not computed, and the proof gives no bounds that are uniform near the threshold.

**The conclusion is not true of every matrix.** For $\phi=\tanh$ and every $N$ divisible by three, the paper gives an open set of invertible matrices for which the map has an attracting cycle of period three.

**Not claimed.** Chaos or a positive Lyapunov exponent; anything about cycles whose period grows with $N$, or about periodic solutions of the flow; convergence to rest below the threshold; networks with input, or weights that are dependent or not Gaussian, beyond the remarks in Section 7; values of the constants.

## Technical account

**Counting on a mark (Sections 2 and 3).** For a fixed $x\ne0$ the vector $J\phi(x)$ is Gaussian with variance $q=g^2|\phi(x)|^2/N$ in each coordinate. A Kac–Rice formula writes the mean number of rest states with a given property as an integral over $x$ of a density times a mean absolute determinant. The property used is the mark: a bounded norm of $J$ and few unstable directions. On the mark, harmonic continuation of a logarithmic potential from large spectral shifts keeps the determinant from growing at more than a small exponential rate. After that, any fixed exponential gain is enough.

**The strict inequality.** The density favours points $x$ whose coordinates look like a sample $X\sim N(0,q)$. For the points that remain, $q$ is close to a positive solution $q_*$ of $q_*=g^2\,\mathbb E\phi(X)^2$, where $X\sim N(0,q_*)$. The Gaussian Poincaré inequality is strict for a nonlinear $\phi$, so

$$\begin{gathered}q_*=g^2\,\mathbb E\phi(X)^2\\ <g^2q_*\,\mathbb E\phi'(X)^2,\\ \text{so}\quad r:=g^2\,\mathbb E\phi'(X)^2>1.\end{gathered}$$

This is the reason for instability. For $1<z<\sqrt r$ the normalised logarithm of $|\det(I-z^{-1}DF(x))|$ is typically bounded below by a positive constant, whereas the mark forces it to be small. The two agree only with exponentially small probability. Very small values of $q$ are counted separately.

**Weights that are used again (Section 4).** A cycle of period $k$ involves all its phases at once, and the derivative of the lifted system contains every weight $k$ times. The paper compares regularised determinants, for which this repetition does not matter to leading order, and controls the small singular values separately.

**Nearly dependent phases (Section 5).** The covariance matrix of the phases can be almost singular. A direct covering of such matrices costs more than the exponential gain available. The section distinguishes three ranges. If one step of the dynamics distorts the matrix strongly, the states must satisfy an unlikely relation at many cells. If the matrix is extremely close to singular without such distortion, two phases agree almost exactly up to sign, or all phases are extremely small; a second solution is then very close, and the determinant in the counting formula is tiny. In the remaining range a covering by few cells is enough. The attracting cycle of period three shows that this case is not empty.

**Types (Section 6).** When the pattern of connections is reducible, the components are treated in order along the graph of types. A quantitative separation of the phases is passed from one component to the next.

**Points that converge.** Expanding cones, with neutral directions included, show that the points attracted to an unstable state or cycle form a null set. For the map, which need not be invertible, analyticity is used to pull null sets back.

## Evidence, assurance and limitations

- **What the claim rests on.** A written proof, with cited theorems of probability and analysis. No part of it uses a computer, and nothing has been formalised in a proof assistant.
- **Numerical illustration.** Two short programs come with the paper, with a script that runs both and compares the results with the recorded ones. One draws random networks that are conditioned to have a chosen state of rest or short cycle, with 80 to 800 cells, and counts the growing directions. Their number generally increased with the size of the network. Two of the sixty samples, states of rest with 80 and 200 cells, were stable in continuous time, though not in discrete time: at these sizes a network is not yet large. The other program iterates the attracting cycle of period three. Neither can test a statement about all states of a network, and neither supports a step of the proof.
- **Review.** AI-assisted adversarial reviewers checked the proof before the paper was written, and one of them derived the case of short cycles separately in part. Another then read a draft of the paper. They found no gap that needed a new idea. The referee of the paper recommended minor revision, with repairs to written arguments, to the description of earlier work and to two printed numbers. All the required changes were made. A second reader with no part in the work then checked the revised paper, in particular the rewritten Section 6 and every passage changed since the first report. The proofs held, but this reader advised against release until some changes of wording had been made. The author made them. No further reader has read these last changes. No human specialist has checked the work. Not peer reviewed; not formally verified.
- **Limitations.** The weights are independent, centred and Gaussian. The response is odd and bounded, and analytic for cycles and for several types. The number $K$ is fixed while the network grows. The constants are not computed, so the theorem gives no size from which it applies.
- **The picture** at the top of this page is one computed example with 400 cells. It is not part of the proof.

## Relationship to earlier work

**The model** in continuous time, with its transition at $g=1$, is attributed to Sompolinsky, Crisanti and Sommers (1988). Wainrib and Touboul (2013) estimated how the mean number of states of rest grows near the transition. They already described most of these states as saddles. Aljadeff, Stern and Sharpee (2015) predicted the threshold for several cell types in continuous time.

**Instability of the states of rest was predicted before.** Stubenrauch, Keup, Kurth, Helias and van Meegen (2025) determined the distribution of the states of rest by methods of theoretical physics, and concluded that all of them are unstable in the chaotic phase. Yang, La Camera and Mongillo (2026) reached a similar conclusion, by non-rigorous methods, for a related network with inhibition and external drive. Takeuchi, Takahashi and Kabashima (2026) used the replica method for a network in which the two weights between a pair of cells may be correlated. For $\tanh$ and $g=3$ they predict that the growth rate of the mean number of stable states of rest is not positive for uncorrelated weights, and that it becomes positive when the positive correlation is strong enough. Theorem A adds a proof, not a new prediction.

**The method of counting comes from another proof.** Pablo Domínguez García de Viedma proved the corresponding statement for uninvadable equilibria of random Lotka–Volterra systems ([doi:10.5281/zenodo.25481566](https://doi.org/10.5281/zenodo.25481566)). The mark inside the determinant, its bound by harmonic continuation, the loss at a second, shifted point and the treatment of convergent trajectories by cones are all taken from that work. The Jacobian here is different. The strict variance inequality, the count near zero and the lower bound for the shifted determinant are done in another way.

**Other rigorous results.** Garcia computed growth rates of mean numbers of equilibria by index for random fields on a sphere, and the absence of stable equilibria in a large random system is not new as a phenomenon. Ben Arous, Fyodorov and Khoruzhenko found a regime of absolute instability for homogeneous fields. Ipsen and Forrester listed the mean number of periodic orbits as an open question. Chatziafratis, Panageas, Sanford and Stavroulakis proved that certain random maps of an interval have a point of period three with positive probability. That theorem concerns the existence of cycles and not their stability.

**What is added.** The paper knows of no earlier proof of Theorem A for this network, and of no earlier statement of Theorem B, or of Theorem C for states of rest other than zero. The parts without a counterpart in the work on Lotka–Volterra systems are the treatment of weights that are used again at every step, the exclusion of nearly dependent phases, and the passage through reducible patterns of types. Searches on 29 December 2026 (arXiv listings, OpenAlex, DataCite, GitHub and the web) found no rival proof. They have a limited scope. The paper of Sompolinsky, Crisanti and Sommers was not read by the author and is cited through later work; a reviewer checked its model equation. `RESEARCH_GATES.json` lists the queries that bear on the claims, each with its date and service.

**Version 0.1.1 (29 December 2026).** This version replaces the record of searches and reading in version 0.1.0, which stays available on Zenodo. That record was not accurate: it listed eight phrases as search queries, of which seven had not been run and one had been sent to a single service after the record was written. The statements on the last review, on the services searched and on one source are also more complete now. The mathematics is unchanged: the theorems, the proofs and the programs are the same.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Theorists of neural networks | A proof that a standard random network above threshold has no stable state of rest and, in discrete time, no stable short cycle | Independent Gaussian weights, no input; no statement about chaos |
| Probabilists who count equilibria | A way to count periodic orbits when the same random weights are used at every step | The period is fixed as the size grows |
| Researchers in recurrent machine learning models | A precise sense in which a large random recurrent map at strong gain does not lock onto a short cycle | Holds before training, for random weights; constants are not computed |
| Anyone who models large random systems | An example in which many resting states exist and none of them holds | A very simplified model, not a real brain |

## Why the problem matters

Much of the activity in networks of nerve cells goes on without any input, and simple random networks are a common model for this. The classical picture says that strong random connections make the activity irregular. It leaves a basic question: is the network prevented from settling, or has the simulation not run for long enough? The theorem answers one part of it. Apart from exceptional cases of very small probability, a large network of this type cannot settle at a state of rest, or in discrete time on a short cycle, except from starting points of volume zero. What the activity does instead is still open as a matter of proof.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25757019](https://doi.org/10.5281/zenodo.25757019)) or the GitHub release, download these files into one folder:

- `random-network-unstable-rest-states.zip`: the paper with its source, the two programs with their output, and the documentation
- `random-network-unstable-rest-states.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.11 or later, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q random-network-unstable-rest-states.zip -d network
cd network
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install numpy==2.4.6 scipy==1.17.1 sympy==1.14.0
../env/bin/python -I -B package/run.py ../network-run
```

Both digest checks must report `OK` for every file. The last command runs the two programs again in a new folder, which takes less than a minute, and compares the results with the recorded ones. It ends with `threecycle.txt agrees` and exit status 0. There is no program that checks the proof: it has to be read.

## The most valuable next projects

- Decide whether a stable rhythm is possible in the continuous-time network.
- Treat cycles whose period grows with the number of cells.
- Prove that a typical trajectory has a positive Lyapunov exponent.
- Find the weakest conditions on the weights. A sparse network with the same variances can fail to have the property.
- Give explicit constants, and describe what happens near the threshold.
- A check by specialists in random matrices, above all of Sections 4 to 6.

## What is in the evidence package

One ZIP file, `random-network-unstable-rest-states.zip`, contains:

- `paper/`: the 38-page paper with its LaTeX source and bibliography.
- `package/`: the two programs of the numerical illustration, their recorded output, and `run.py`, which runs them again and compares the results.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
