## Summary

**The question.** Take a large circuit whose cells are wired together at random, with strong connections. Its own feedback can keep it from settling down. Now give every cell a steady input that never changes. How strong must this input be before the circuit has a single state in which it can rest?

**The answer has two sides.** For a standard mathematical model there is a definite critical strength.

- **Enough steady input: exactly one resting state, and it is stable.** If the circuit is slightly disturbed there, it returns.
- **Slightly too little: exponentially many resting states, and every one of them unstable.** The number grows exponentially with the size of the circuit in a typical circuit, not only on average. At each of them a fixed share of all possible kinds of disturbance grows. The starting points from which the circuit does come to rest have volume zero.

Both statements are about large circuits. They hold with a probability that tends to one as the number of cells grows.

**What counts as strong input?** Each cell gets its own fixed input, drawn at random once. The strength is the typical size of these inputs. The stronger the connections, the more input is needed. If the gain $g$, which measures the connections, is at most one, any input at all is enough. At gain 2 the inputs must have a typical size of about 1.28, and at gain 3 about 3.88.

**Why does input help?** A cell's response levels off when its activity is large. A strong input pushes many cells into this flat part, where small changes of activity hardly alter the signals they send. The feedback then becomes too weak to amplify a disturbance.

**The average misleads.** Below the critical strength the average number of resting states is larger than the typical number by an exponential factor. Extremely rare circuits with unusually weak input have so many resting states that they dominate the average.

**What was known, and what is new.** The critical line is not new. It was predicted by calculation, by Cessac and Samuelides, by Schuecker, Goedeke and Helias, and, for the average number of resting states, by Stubenrauch and co-authors. The paper proves it for the resting states of individual circuits. It also proves that a typical circuit below the line has exponentially many of them. The method for this last step is due to Atashbar, who introduced it for random games. Domínguez García de Viedma used it before for models of competing species, which can be read as random networks. So this is not the first result on typical numbers of equilibria in a random network.

**What stays open.** It is not known whether the typical number has a definite growth rate. If it has one, the rate lies between two bounds that the paper proves. Without input it does have one, as a [later paper on the typical number](https://evidencepress.org/releases/typical-number-of-resting-states/) proves. What happens exactly on the line is open, apart from the growth rate of the average, which is zero there. Nothing is proved about chaos. Even with one stable resting state, the paper does not exclude that motion goes on for ever from other starting points; it does so only for much stronger input or for weak connections. The circuit is a model that is often used for networks of nerve cells, and nothing here is a statement about real brains.

**Status.** A mathematical proof. One inequality, needed above the line, is proved by computer with guaranteed bounds. The work is AI-assisted and was checked by AI-assisted adversarial review. No human specialist has read it. Not peer reviewed; not formally verified.

## Summary for specialists

The model has $N$ units,

$$\begin{gathered}\dot x=-x+J\tanh x+\eta,\\ J_{ij}\sim N(0,g^2/N),\quad\eta_i\sim N(0,v),\end{gathered}$$

all independent, diagonal weights included, drawn once and then held fixed. The gain $g$ and the input variance $v$ stay fixed as $N\to\infty$. Let $Z_N$ be the number of equilibria. With $X\sim N(0,q)$ put

$$\begin{gathered}b(q)=\mathbb E\tanh^2X,\\ A(q)=\mathbb E\,\mathrm{sech}^4X.\end{gathered}$$

For $v>0$ let $q_*$ be the solution of $q=v+g^2b(q)$, and let $r=g^2A(q_*)$. For $g>1$ let $c$ solve $g^2A(c)=1$. The critical input variance is

$$v_c(g)=c-g^2b(c)>0,$$

and $v_c=0$ for $g\le1$. Then $r<1$ exactly when $v>v_c$. For example, $v_c(1.5)=0.18614\ldots$, $v_c(2)=1.63595\ldots$ and $v_c(3)=15.0806\ldots$

**Theorem A (above the line).** Let $v>0$ and $r<1$. Then $\mathbb E Z_N\to1$. With probability tending to one there is exactly one equilibrium $x_*$, and it is locally exponentially stable. For every fixed $d$ with $\sqrt r<d<1$ the spectral radius of $J\,\mathrm{diag}(\mathrm{sech}^2x_*)$ is below $d$.

**Theorem B (below the line).** Let $g>1$ and $0<v<v_c$. With probability at least $1-e^{-aN}$ every equilibrium has more than $\delta N$ eigenvalues with real part above $\delta$, and the set of initial states whose solution converges to an equilibrium has Lebesgue measure zero.

**Theorem C (the number of equilibria).** Let $v>0$.

- The limit $\Sigma=\lim N^{-1}\log\mathbb E Z_N$ exists and is given by a variational formula. It is zero for $r\le1$ and positive for $r>1$.
- For $r>1$ there is $\xi>0$ such that $Z_N\le e^{N(\Sigma-\xi)}$ except with exponentially small probability. The mean is carried by exponentially rare circuits with weak input.
- For $r>1$ and every $\varepsilon>0$, $Z_N\ge e^{N(L_*-\varepsilon)}$ with probability tending to one. With $X\sim N(0,q_*)$ and $D=\mathrm{sech}^2$, the constant is

$$\begin{gathered}L_*=\tfrac12\max_{0\le t\le1}\bigl\{-t\\ +\,\mathbb E\log(1+tg^2D(X)^2)\bigr\}\\ \ge\frac{(r-1)^2}{4g^2r}>0.\end{gathered}$$

**Theorem D (when all motion stops).** Under an explicit condition, which holds for each fixed $g$ once $v$ is large enough, every solution converges to the unique equilibrium, with probability tending to one. At $g=2$ it holds for $v\ge6400$, far above $v_c$. For $g<1/\sqrt2$ the same is true for all inputs at once.

**Theorem E (no input).** Let $v=0$. For $g<1$, $\mathbb E Z_N=1+O(e^{-aN})$. For $g>1$ the conclusions of Theorem B hold, and the mean number grows exponentially. The first conclusion for $g>1$ is from the companion paper on [networks without input](https://evidencepress.org/releases/random-network-unstable-rest-states/) ([doi:10.5281/zenodo.25757019](https://doi.org/10.5281/zenodo.25757019)).

**Open.** Whether $N^{-1}\log Z_N$ converges in a typical circuit below the line, and to which value; what happens at $r=1$, where only $\Sigma=0$ is proved for $v>0$; whether all solutions converge just above the line; where chaotic motion begins.

## Technical account

**Counting (Sections 3 to 5).** At a fixed point $x$ the vector $J\tanh x+\eta$ is Gaussian. A Kac–Rice formula therefore writes the mean number of equilibria with a given property as an integral over $x$ of a density times a mean absolute determinant. The derivative of $\tanh$ is tied to its value, so the determinant depends on where $x$ lies.

**The mean (Section 6).** The exponent of the mean is the supremum, over probability laws, of a determinant term minus a relative entropy. Above the line the supremum is attained only by the Gaussian law and is zero. This is the scalar inequality. It is proved by hand when the critical variance $c$ is small or large, and by computer for $c$ between $1/256$ and $5/2$.

**Above the line (Sections 7 and 8).** A degree argument gives at least one equilibrium in every circuit. The mean number tends to one, so there is exactly one in most circuits. A bound on the spectral radius excludes outliers and gives stability.

**Below the line (Section 9).** The property counted is that an equilibrium has few unstable directions. At a typical location this property has exponentially small probability, and the mean number of equilibria that have it is exponentially small too. This part does not use the scalar inequality.

**The typical number (Section 11).** The ordinary second moment is of no use here. The scheme is due to Atashbar. Each equilibrium is given the weight $1/|\det|$, which cancels the determinants in the first moment and for pairs of equilibria in two correlated circuits. For a single circuit the second moment of the full weighted sum is infinite, so only equilibria with small weights are kept. The correlation function of the weighted count is then followed as the correlation of the two circuits grows, and an analytic Gaussian rotation, also from Atashbar, turns the analyticity of the limiting correlation function into a statement with probability tending to one. Atashbar counts under an auxiliary conditional law and transfers the result to the original game; here the count is made directly. The work specific to this network is to bound the contribution of pairs of nearly equal equilibria. Below the line the feedback stretches small differences by a factor of about $\sqrt r>1$, and this keeps the contribution small. No computer is used in this section.

**A published diagram (Section 14).** The paper compares the line with a diagram of Stubenrauch and co-authors. The onset of a positive exponent agrees with one of their two curves. Their other curve marks the transition to chaos, about which the paper proves nothing.

**Small circuits (Section 15).** The theorems are limits, and exceptions occur at every size. A stored circuit with 96 cells just above the line has at least five equilibria, three of them stable. A stored circuit with 192 cells far below the line has a stable one.

## Evidence, assurance and limitations

- **What the claim rests on.** A written proof with cited theorems of probability and analysis, and one scalar inequality proved by computer. Theorem B and the lower bound for a typical circuit do not use that inequality. No program checks the probabilistic arguments, and nothing has been formalised in a proof assistant.
- **The computed step.** One program proves the inequality with integers and fractions only. Two further programs prove it again with ball arithmetic, by different quadratures; these two share the library Arb/FLINT.
- **Tests that can fail.** Eleven copies of the programs are altered on purpose, for example by overstating a bound or leaving a gap in the range covered. Each alteration has to be caught.
- **Review.** AI-assisted adversarial reviewers checked the proof before the paper was written and then read a first version of the paper. They asked for repairs to auxiliary statements and for credit to closely related work. The lower bound for a typical circuit was added later. Two reviewers, working separately, checked an earlier proof of it, and another checked the proof that is printed. A further reviewer read a complete draft of the paper, and then every passage that was changed in the next draft, including the repairs to Section 11. This reviewer found every theorem supported and asked for four changes of wording. Three concern the text. The fourth replaced an auxiliary sentence in Appendix A.4 that was not true as it stood and on which nothing depends. These changes, and small later changes to the account of earlier work, were not read by a further reviewer. No human specialist has read the work. Not peer reviewed; not formally verified.
- **Limitations.** Independent Gaussian weights and inputs; the response $\tanh$; gain and input fixed while the network grows. The constants are not computed, so the theorems give no size from which they apply.
- **The picture** at the top of this page shows the computed line and a schematic drawing of resting places. It is not part of the proof.

## Relationship to earlier work

**The line was predicted by calculation.** Cessac (1994) described such a line for random networks with an external field, under a hypothesis on their motion. Cessac and Samuelides (2007) give the equations of the line for a network in discrete time. Schuecker, Goedeke and Helias (2018) derived it for a network in continuous time with zero self-connections. Stubenrauch, Keup, Kurth, Helias and van Meegen (2025) calculated the average number of equilibria with input, drew the region in which it grows exponentially, and concluded that the equilibria there are unstable. The present paper adds a proof for individual circuits.

**The average number without input.** Wainrib and Touboul (2013) estimated it near the transition. A preprint of Touboul dated 27 December 2026 gives a formula for its growth rate for a class of response functions. It treats the mean count without input. It overlaps with Theorem E and does not treat input, stability or the number in a typical circuit. Its statements were read and its proofs were not checked.

**Typical numbers.** The weighted second-moment method is due to Atashbar ([Hexagon 2612.03577](https://hexagonmath.org/abs/2612.03577)), who introduced it for the Nash equilibria of random two-player games. Domínguez García de Viedma ([doi:10.5281/zenodo.25481566](https://doi.org/10.5281/zenodo.25481566)) used it before for random Lotka–Volterra systems and proved that their typical number of equilibria is exponentially large in a range of parameters. In part of that range the typical growth rate itself is determined. Such a system can be rewritten as a random network with a threshold-linear response. Theorem C is therefore not the first result on typical numbers of equilibria in a random network. It adds the case of a smooth response that saturates, with random input that is held fixed, for every input strength below the line. Kivimae (2024) proved concentration of the number of equilibria in a spherical model. Lacroix-A-Chez-Toine, Le Doussal and Ros (2026), and Yang, La Camera and Mongillo (2026), predicted typical numbers in related systems by methods of theoretical physics. For partially symmetric weights without input, Takeuchi, Takahashi and Kabashima (December 2026) derive the growth rate of the average number, for all equilibria and for the stable ones, with the replica method; they leave the typical growth rate to future work.

**Exactly one equilibrium.** For Lotka–Volterra systems, results of the type of Theorem A were proved by Domínguez García de Viedma and by Senge.

**Other tools.** Counting on a mark inside the determinant is also taken from Domínguez García de Viedma. The bound for the spectral radius follows Bordenave, Chafaï and García-Zelada, and Hachem and Louvaris.

**How the comparison was made.** Searches on 29 December 2026 (recent arXiv listings, OpenAlex, DataCite, GitHub and the web) found no earlier proof of Theorem A, of Theorem B with input of fixed variance, or of the lower bound in Theorem C. They have a limited scope, and zbMATH and MathSciNet were not searched. The account of five cited papers rests on their abstracts; the record in the package names them. It also lists the queries that bear on the claims, each with its date and service.

**Version 0.1.1.** This version replaces the search record of version 0.1.0, which stays available on Zenodo. That record listed ten phrases as queries that had not been run. The statements on dates, on reading and on the last review are also more exact now. The theorems, the proofs and the programs are the same.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Theorists of neural networks | A proof of the line at which steady input leaves a random network with one stable resting state | Resting states only; no statement about chaos |
| Probabilists who count equilibria | An example in which the average number and the typical number differ by an exponential factor | Whether the typical number has a definite growth rate is open |
| Researchers in recurrent machine learning models | A precise sense in which fixed random input gives a large random recurrent network a single stable state | Random weights, before training; no size is given from which it holds |
| Anyone who models large random systems | A reminder that an average can be dominated by extremely rare cases | A very simplified model, not a real brain |

## Why the problem matters

Random networks with strong connections are a common model of irregular activity. Simulations and calculations have long suggested that an outside input can calm such a network. For the resting states this paper turns the suggestion into a theorem with an explicit threshold. On one side of it a single resting state remains. On the other a typical circuit has an enormous number of them, and none of them holds. The result also separates two questions that are easily confused: whether there is a stable place to rest, and whether the circuit always gets there. Only the first is answered up to the line.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25754670](https://doi.org/10.5281/zenodo.25754670)) or the GitHub release, download these files into one folder:

- `steady-input-single-resting-state.zip`: the paper with its source, the programs with their output, and the documentation
- `steady-input-single-resting-state.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the two files above

Then, with Python 3.13, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q steady-input-single-resting-state.zip -d circuit
cd circuit
shasum -a 256 -c SHA256SUMS
python3 -m venv ../env
../env/bin/pip install -r package/requirements.txt
../env/bin/python -B package/replay.py
```

Both digest checks must report `OK` for every file. The last command takes less than a minute. It runs eight programs, compares their output with the recorded one, and checks that eleven altered copies are caught. It ends with `ALL PASS` and exit status 0. The automatic check on GitHub runs the same command on Linux.

The programs prove inequalities between numbers. The probabilistic proof has to be read.

## The most valuable next projects

- Decide whether the number of equilibria in a typical circuit has a definite growth rate, and find it. The paper gives a lower and an upper bound.
- Decide whether every trajectory settles as soon as there is a single stable resting state.
- Prove where chaotic motion begins, with and without input.
- Describe what happens on the line and in a narrow window around it.
- Replace the computed inequality by a proof that needs no computer.
- A check by specialists in random matrices and in the counting of equilibria, above all of Sections 6, 9 and 11.

## What is in the evidence package

One ZIP file, `steady-input-single-resting-state.zip`, contains:

- `paper/`: the 37-page paper with its LaTeX source, figure and bibliography.
- `package/`: the programs, their recorded output, three stored circuits, the records of a search on small networks, and `replay.py`, which runs the programs again and compares the results.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what, with the review record; the claims and what is not claimed; how the files were made; the comparison with earlier work; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything is CC0-1.0, the programs included; the fonts embedded in the PDF keep their own licences.
