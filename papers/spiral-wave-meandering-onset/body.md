## Summary

**What is a spiral wave?** Some chemical mixtures carry waves that turn like a pinwheel. A front of reaction sweeps round and round, and its inner end, called the tip, goes round a small circle. Similar rotating waves occur in heart muscle and other tissues.

**What happens to it?** If the chemistry is changed slowly, there can come a point at which the tip no longer closes its circle. It starts to wander, tracing loops, while the wave as a whole keeps turning. This is called meandering.

**The known explanation.** In 1992 Dwight Barkley computed what goes on in a simple model. A small wobble of the turning wave, which used to die out, begins to grow. The wave then carries two rhythms: its own rotation and the wobble.

**What is proved here.** This paper proves that this really happens in Barkley's model, for a wave on a small disk with a reflecting edge. This wave looks like an excited patch that swings round, not like a long spiral, and the paper calls it a rotor. Just above one exact value of a control parameter, the steadily turning wave recovers from every small disturbance. Just below it the steady wave is unstable, and a gently wandering wave takes its place. The wandering starts from nothing and grows like the square root of the distance from the threshold. The tip leaves its circle at the same moment.

**A larger disk.** On a disk of radius 8, where the wave looks more like a spiral, the paper proves that wandering waves are born at a threshold. It does not prove whether they, or the steady wave, are stable there.

**What it does not say.** The model is a caricature with two quantities, a circular edge and fixed settings. Nothing is proved for an unlimited plane. The result gives no numbers for a real chemical mixture or a real heart, and it makes no medical claim.

**Status.** A mathematical proof, with many inequalities checked by computer with guaranteed error bounds. The checks of the work were AI-assisted. Not peer reviewed; not formally verified.

## Summary for specialists

The model is

$$\begin{gathered}u_t=\Delta u+\tfrac1\varepsilon u(1-u)\Bigl(u-\frac{v+b}{a}\Bigr),\\ v_t=u-v,\end{gathered}$$

on the disk $|x|<R$ with a no-flux wall for $u$, $\varepsilon=b=1/50$ and parameter $a$. The recovery variable $v$ does not diffuse. States are pairs of continuous functions with the maximum norm. Cases A to D in the table are the four theorems of the paper.

| Case | Result |
|---|---|
| A, $R=3$ | A branch of rotating waves for $a$ within $10^{-6}$ of the threshold $a_*$ (0.7035579807…). One simple pair $\pm i\nu$, with $\nu$ about 2.354411, crosses with non-zero speed. Stable with asymptotic phase for $a>a_*$, orbitally unstable for $a<a_*$ |
| B, $R=3$ | Modulated rotating waves for $a$ just below $a_*$, with $a_*-a$ close to $\lvert a_2\rvert s^2$, where $a_2$ lies between −2.0324 and −2.0213. They are stable with asymptotic phase |
| C, $R=3$ | A selected tip leaves its circle. Its distance from the centre oscillates with half-range $2\lvert\kappa\rvert s$, where $2\lvert\kappa\rvert$ lies between 6.1456 and 6.1462 |
| D, $R=8$ | A rotating branch, one simple transverse pair at $a_*$ (0.6894030472…), modulated waves for $a$ just below $a_*$, and the motion of a tip. No stability statement and no count of unstable modes |

**Takeover.** At radius 3, solutions that start within a distance $d_0$ of the old orbit go either to a rotated copy of the old wave or to a modulated wave, and $d_0$ does not depend on $a$. In a neighbourhood that may shrink as $a\to a_*$, the first alternative is a submanifold of codimension two.

**Rotor or spiral.** At radius 3 the front covers only about 0.114 of a turn, so the paper calls the wave a rotor and not a spiral. At radius 8 it covers about 0.60 of a turn. Both numbers are floating-point values.

## Technical account

**From spectrum to stability (Section 3).** In a frame that turns with the wave, the wave is at rest. The recovery variable is eliminated, and the spectrum is given by the zeros of an operator pencil. On a disk of any radius, a count of these zeros implies stability or instability.

**Birth of the new waves (Section 4).** The recovery variable does not smooth rough states, so a rotation cannot be differentiated on every state. The proof avoids this step. It solves a bordered problem for time-periodic shapes in a rotating frame and finds three scalar equations for the parameter, the speed and the frequency.

**Attraction (Section 5).** The sign of one cubic coefficient gives the direction of the branch and the stability of the new waves. A Lyapunov function with constants that do not depend on the amplitude gives the neighbourhood of fixed size.

**Radius 3 (Sections 6 and 7).** Bessel modes with low frequency are treated by matrices and all others by an estimate. A program encloses the branch, shows that exactly three eigenvalues lie to the right of the line $\operatorname{Re}z=-0.075$, and encloses the cubic coefficient and the motion of the tip.

**Radius 8 (Section 8).** The matrices have up to about 2600 rows. Their products are split into products of integers that ordinary floating-point arithmetic computes exactly, and the rest is bounded.

## Evidence, assurance and limitations

- **What the claim rests on.** Written proofs, and inequalities verified by computer with rigorous error bounds. No program checks the written arguments, and no formal proof system was used.
- **Review.** Proofs and programs were checked by separate AI-assisted recomputation. Apart from the matrix products at radius 8, these recomputations use floating-point arithmetic, so they are not a second rigorous proof. No human specialist review is recorded. Not peer reviewed. One AI-assisted reader read the complete draft, found no fault in the theorems and asked for listed changes, chiefly fuller estimates. They were made and compared with the supplements. No reader has read the complete changed text.
- **No stability at radius 8.** A second pair of eigenvalues lies extremely close to the imaginary axis there. Its computed real part is of the order of $10^{-9}$, and its sign is not decided.
- **Small disks.** Published computations by Bär, Bangia and Kevrekidis indicate that a small disk can suppress one kind of meandering and create another. The threshold at radius 3 is visibly influenced by the wall. At the sampled radii from 7 to 14 the computed thresholds agree to eight decimals, but this is not a proof.
- **Small wandering.** The new waves are proved to exist for all sufficiently small amplitudes. The paper gives no lower bound on that range.
- **The model.** Two variables, one pair $\varepsilon=b=1/50$, a circular reflecting wall. No quantitative prediction for a chemical mixture or for heart tissue follows, and there is no medical claim.
- **The picture** at the top of this page is an illustration. It is not part of the proof.

## Relationship to earlier work

**Discovery.** The phenomenon and its explanation are Barkley's. The letter of 1992 computes the rotating wave and its leading eigenvalues on disks of radius 18 and 12, finds the crossing, and gives evidence from simulation that the new motion grows continuously. Li, Ouyang, Petrov and Swinney (1996) followed the transition in a chemical reactor.

**General theory.** Rand and Renardy (1982) developed early theory of modulated waves that bifurcate from rotating waves. Barkley and Kevrekidis, Fiedler, Sandstede, Scheel and Wulff, and Golubitsky, LeBlanc and Melbourne developed it for spirals. These theorems take the spectrum of the wave as a hypothesis. The present paper verifies such hypotheses for specified waves.

**Computer-assisted proofs.** The author Neko2333OWO [proved in December 2026](https://doi.org/10.5281/zenodo.24902227) that rotating waves of this model exist on disks of radius 5 and 8, at other parameters and without a stability claim. Parts of the method used here come from that paper. A [companion paper](https://doi.org/10.5281/zenodo.24902203) proves a linear crossing for a cardiac model on a ring. Canli announces a rotating spiral of the model in the whole plane. Arioli and Koch proved stability of travelling pulses in one dimension.

**How the comparison was made.** Searches on 30 December 2026 covered the web, zbMATH Open, OpenAlex, Crossref, DataCite, Semantic Scholar and GitHub. As far as the search to 30 December 2026 shows, there is no earlier proof for a specified rotating wave of a continuum excitable reaction-diffusion system, on a filled disk or on the plane, that establishes all three steps together: stability of the rotating wave on one side, a simple transverse crossing, and stability of the bifurcating modulated waves on the other side. The paper does not claim the first stability proof for a rotor in any excitable system. Most hits were judged by title and excerpt, and some older papers were known only through abstracts. Section 1.5 of the paper says what was read, and `search-record.md` in the package lists the queries.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Mathematicians who study patterns and symmetry | A specified wave for which the spectral assumptions of the theory of meandering are verified | Disks only; at radius 8 no stability |
| Authors of simulation codes | Thresholds, frequencies and tip response with guaranteed digits as test values | One model with $\varepsilon=b=1/50$ |
| Experimenters with excitable chemical media | A list of traces that this mechanism would leave: growth like a square root, a definite new frequency, slow approach near the threshold | No numerical prediction for a real mixture |
| Readers interested in computer-assisted proofs | A method for exact products of large matrices with ordinary arithmetic | It assumes that the hardware follows the IEEE standard |

## Why the problem matters

Meandering is one of the basic ways in which a rotating wave changes its behaviour. The accepted explanation rested on numerical spectra of discretised equations, and the general theory says what follows if the spectrum behaves in the expected way. This paper closes the gap for one model on a small disk, from the stable rotating wave through the threshold to the stable wandering wave.

It also says what would count against the mechanism in an experiment: a finite jump of the wandering at its onset, or different thresholds for rising and falling control parameter.

## How to inspect or reproduce the recorded checks

From the Zenodo record ([10.5281/zenodo.25792738](https://doi.org/10.5281/zenodo.25792738)) or the GitHub release, download these files into one folder:

- `spiral-wave-meandering-onset.zip`: the paper with its source, the programs with their recorded output, and the documentation
- `spiral-wave-meandering-onset-radius8-data.zip`: arrays for radius 8
- `predictor.npz`: the largest array for radius 8
- `spiral-wave-meandering-onset.pdf`: the paper alone
- `RELEASE-SHA256SUMS`: the digests of the files above

Then, with Python 3.14, on macOS or Linux:

```sh
shasum -a 256 -c RELEASE-SHA256SUMS
unzip -q spiral-wave-meandering-onset.zip -d meander
unzip -q spiral-wave-meandering-onset-radius8-data.zip -d meander
mv predictor.npz meander/radius8/
cd meander
python3.14 -m venv ../env
../env/bin/pip install -r requirements.txt
../env/bin/python verify.py quick
```

The digest check must report `OK` for every file. Quick mode takes about 2 minutes on one processor core and ends with `ALL PASSED (quick)`. It repeats the computation of the cubic coefficient and the tip at radius 3, the tests that must fail, and the exact tests of the matrix products. It does not prove a theorem.

`verify.py full` runs all proof computations, about 18 minutes, with about 3.4 GB of memory. `verify.py radius3` takes 3 to 5 minutes and `verify.py radius8` about 13 minutes. The automatic check on GitHub runs the quick mode on Linux.

## The most valuable next projects

- Decide the stability of the rotating wave on larger disks, where one pair of eigenvalues lies extremely close to the axis.
- Prove the onset in the whole plane.
- Verify one wandering wave of definite size, together with the approach to it.
- Follow the threshold through other parameters, more variables, or a recovery variable that diffuses.
- Describe the dynamics exactly at the threshold.

## What is in the evidence package

- `paper/`: the 45-page paper with its source, bibliography and figures.
- `supplements/`: three mathematical supplements with the detailed estimates, which the paper cites.
- `radius3/`, `radius8/`: the programs, their inputs, detailed computation notes, altered inputs that must be rejected, and the recorded output.
- `verify.py`, `requirements.txt`: one command that runs the programs, and the pinned packages.
- `search-record.md`, `RESEARCH_GATES.json`: the literature queries and the comparison with earlier work.
- `ASSURANCE.md`, `CLAIMS.json`, `PROVENANCE.md`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `AI_INDEX.md`: what rests on what; the claims and what is not claimed; how the files were made; the environment and the runs; a guide for automated readers.
- `README.md`, `CITATION.cff`, `.zenodo.json`, `.gitignore`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE`, `licences/FONTS.txt`: release records, the research CI and the licences. Everything, the programs included, is CC0-1.0; the fonts embedded in the PDF files keep their own licences.
