## Summary

**The question.** A phylogenetic tree records how species branched apart. A phylogenetic network also lets a lineage have two parents, which is how biologists represent hybridisation, introgression and horizontal gene transfer. Network software fits such histories to aligned DNA, and a common modelling choice gives every branch the same *transition/transversion ratio*: how much more often a DNA letter swaps for its chemical cousin (a transition) than for one of the other two letters (a transversion). This is the Kimura two-parameter (K2P) model with one shared ratio. This paper asks when a network fitted this way can produce exactly the same pattern of DNA letters across species as an ordinary tree that also uses one shared ratio, possibly a different one. When that happens, no amount of sequence data can tell the two histories apart.

**Two terms.** Write κ for the network's ratio and κ′ for the tree's; κ = 1 is the Jukes–Cantor case, in which transitions and transversions are equally likely. A *two-terminal blob* is a tangled piece of network attached to the rest by only two edges, a self-contained loop.

**Who meets this problem.** Anyone who fits a hybridisation network to DNA with one shared substitution model and compares it with a tree, and anyone who reads a transition/transversion ratio estimated by fitting a tree to data that may come from hybridisation.

**What this release shows.**

> **A tree of a different ratio always looks less biased.** An exact match with κ′ ≠ κ is possible only if κ ≠ 1 and the tree's ratio κ′ lies strictly between κ and 1, so a tree fitted to such data pulls the apparent ratio towards 1. An equal ratio is also excluded when the network has a non-trivial blob attached at three or more points; that step uses an unrefereed preprint.

> **Every such pair really happens, on every tree.** If two-terminal blobs are allowed, one fixed network reproduces every version of a given tree shape exactly, for every κ′ strictly between κ and 1.

> **But hiding is expensive.** Any exact match with κ′ ≠ κ needs at least one reticulation (hybridisation event) per taxon, less one, and every pair of taxa must be separated by reticulations. Networks in which two sister taxa form a cherry can never be mimicked by a tree of a different ratio.

**The main limit.** These are statements about exact population distributions under one model of how sites follow the network. They say nothing about finite data, coalescent models or rate variation across sites.

The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Binary phylogenetic networks without parallel arcs; displayed-tree model with independent per-site switching, uniform root, K2P with one ratio κ on every network edge, positive lengths and interior inheritance probabilities; the tree uses one ratio κ′.

**Proved in the paper**

- **Theorem 2 (ratio classification).** (a) If a positive constant-κ network and a positive constant-κ′ tree have the same distribution and κ′ ≠ κ, then κ ≠ 1, κ′ lies strictly between κ and 1, and every leaf pair has different path lengths in at least two switchings. This part needs no external input. (b) If the network contains a non-trivial m-blob with m ≥ 3, coincidence with κ′ = κ is impossible; this uses Corollary 5.7 of Brits, Holtgrefe, van Iersel and Martin (arXiv:2607.12919v3), an unrefereed preprint whose hypotheses are matched in Lemma 7. (c) Hence such a network with a non-trivial m-blob, m ≥ 3, can have a constant-κ′ tree distribution if and only if κ ≠ 1 and min(1, κ) < κ′ < max(1, κ).
- **Theorem 1 (complete mimicking at level two).** For every binary tree $T$ on $n \ge 3$ leaves and every internal vertex $v$, a fixed level-two network $N(T,v)$ with $4n-4$ reticulations, one non-trivial 3-blob and one 2-blob on each edge of $T$ satisfies $\mathcal M_T(r')\subseteq\mathcal M_{N(T,v)}(r)$ for every $r'$ strictly between $r$ and 1, where $r=(\kappa+1)/2$. Its topology does not depend on $r'$ or on the tree lengths.
- **Theorem 3 (reticulation lower bound).** In the setting of Theorem 2(a), deleting both incoming arcs of every reticulation leaves every leaf in its own component, so the network has at least $n-1$ reticulations. The bound is attained for $n = 3$.
- **Proposition 4 (bare theta).** For κ > 1 and (κ+1)/2 < κ′ < κ, a constant-κ theta network with two reticulations and ordinary pendant edges has the distribution of a constant-κ′ three-leaf tree.
- **Proposition 5 (no two-terminal blobs).** For κ > 1, (κ+1)/2 < κ′ < κ and every binary tree shape with $n \ge 3$ leaves, $n-2$ theta 3-blobs joined along the tree give a level-two network with $2n-4$ reticulations and no non-trivial 2-blob whose distribution is that of a positive constant-κ′ tree.
- **Proposition 9 (reversible rigidity).** The concavity argument extends from K2P to any reversible generator for networks with an unaffected and a variable leaf pair.

**Explicit examples (exact rational certificates)**

- κ = 3, κ′ = 5/2 with $n = 3$ and two reticulations, attaining Theorem 3: the core equation's root, about 0.29452048178599734, is bracketed exactly to 40 decimal places, giving core value c = 0.830172298747464731…
- κ = 1/2, κ′ = 3/4 (below Jukes–Cantor), with s ≈ 0.08830698234644975222 and c = 0.789638561664267493…
- A rational two-terminal gadget whose first transition row is (69, 67, 60, 60)/256, checked exactly over all 16 entries and all four switchings.

## Technical account

**Why the tree's ratio is pulled towards 1.** Each site follows one displayed tree, so the network's distribution is an average over displayed trees, and each pair of taxa sees an average over its path lengths. Under K2P a path of length ℓ attenuates the two kinds of signal as two exponentials with different rates, set by κ. Averaging two exponential decay rates of different speed always makes the faster one look relatively slower (Jensen's inequality). A tree matching that average therefore needs a ratio closer to 1. If every pair has a fixed path length the averaging does nothing, and the equal-ratio case needs the external separation theorem.

**How every pair is realised.** Two ingredients are combined. A *theta core*, a two-reticulation blob attached at three points, is made to act exactly like a single branching point of a tree, for one shared ratio, by solving one scalar equation (Section 5, equations (11) to (14)); its factors can be made as close to the identity as needed. A *two-terminal gadget*, a small loop whose two routes have different lengths, behaves as a single edge whose effective ratio lies anywhere strictly between κ and 1 (Lemmas 12 and 13, a two-point moment argument). Replacing one internal vertex of the tree by the core, following the vertex-replacement step of Kriebel, and putting a gadget on every edge gives the fixed network $N(T,v)$ (Section 7).

**Why at least $n-1$ reticulations.** If two taxa were joined by a reticulation-free path, that pair would have a constant path length, and Theorem 2(a) forces different path lengths for every pair when κ′ ≠ κ.

**What is new and what is not.** New here: the homogeneous theta core, its combination with ratio-shifting gadgets into a fixed-topology inclusion, the unconditional ratio restriction for κ′ ≠ κ, the reticulation lower bound, the attainable interval for the bare theta and its extension to every tree shape without two-terminal blobs. The tools are classical (Jensen's inequality, two-point moment representations, mixture mimicry), and the vertex replacement and the notation $N(T,v)$ follow Kriebel. The idea of joining copies of the three-taxon example was raised in an internal AI-assisted adversarial check and is proved in general in Section 8.

## Evidence, assurance and limitations

- **What is proved.** The theorems are proved analytically in the paper; no step relies on numerical optimisation.
- **What is certified exactly.** Exact SymPy algebra checks the theta-core identities and the two-point moment lemma. Exact rational arithmetic checks the gadget of Appendix A.3 and brackets the roots of the two explicit examples.
- **What is a numerical cross-check.** An independent 50-digit implementation rebuilds the whole construction for a quartet: 12 reticulations, 42 arcs, all 4096 switchings, six ratio pairs. All 64 non-vanishing Fourier coordinates agree with the target tree to within $10^{-48}$; with the hub attenuation changed by 0.1 per cent the difference is at least $2\times10^{-8}$. A second check builds the networks of Proposition 5 for a quartet, two caterpillars and the six-leaf tree with three cherries (4, 6, 8 and 8 reticulations): all coordinates agree to within $10^{-49}$. These are high-precision numerical checks, not exact certificates, and the second shares its Fourier routine with the target computation.
- **Release replay.** The frozen package was replayed once from a fresh extraction with one thread. Every text and JSON output was byte-identical to the shipped data, and altered copies (a changed gadget target, a changed example parameter, a changed symbolic formula and perturbed core values) were rejected. A Linux run on GitHub repeats the whole replay and the byte comparison.
- **External dependency.** Only the exclusion of κ′ = κ uses Corollary 5.7 of Brits et al., a preprint whose hypotheses were matched but which was not re-proved.
- **Special parameters.** The construction imposes exact core equations and equal-length routes inside each gadget; it does not say that generic network parameters produce tree distributions.
- **Model scope.** Uniform root, K2P, free positive lengths, independent per-site switching. Not covered: incomplete lineage sorting, linkage, per-gene switching, rate variation across sites, non-stationarity, dated clocks. No empirical data or power analysis.
- **Internal checking only.** The work is AI-assisted. Nothing has been peer reviewed, and nothing is formalised in a proof assistant.

## Relationship to earlier work

This release continues two earlier Evidence Press releases. [When a network looks exactly like a tree](https://doi.org/10.5281/zenodo.23165616) (5 October 2026) built an exact match between a two-reticulation network and a three-leaf tree with edge-specific ratios, showed that one shared ratio κ > 1 fails for its construction (Proposition 8) and listed the different-ratio case as open (Section 10, item 3). This paper answers that question when two-terminal blobs are allowed and extends Proposition 8 to every network and every κ. [When a network cannot look like a tree](https://doi.org/10.5281/zenodo.23140370) (4 October 2026) identified generators on a reversible triangle; Proposition 9 here lifts that argument to any network, and Appendix B adapts its conservative test.

Exact matches with edge-specific K2P ratios were found by Kriebel, whose vertex-replacement step and notation $N(T,v)$ are used here; Kriebel's Remark 21 leaves shared-ratio models aside. The Jukes–Cantor separation theorem of Brits, Holtgrefe, van Iersel and Martin is used only for the equal-ratio case. The language of complete mimicking is that of Allman, Rhodes and Sullivant. No priority claim is made beyond the specific statements.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Users of network software with one shared substitution model | Know that sparse networks, with sister taxa forming cherries, are never exactly mimicked by a tree of a different ratio | Exact ties with a different-ratio tree are excluded; weak signal in finite data is not |
| Anyone reading a tree-fitted transition/transversion ratio | Read it as possibly understated if the data may come from hybridisation | Unmodelled rate variation biases the ratio the same way; this signal does not tell the two apart |
| Designers of network search spaces | Know that admitting two-terminal blobs admits exact tree mimics for every ratio pair | Excluding them removes this construction but not all exact mimics (Proposition 5) |
| Theorists of network identifiability | A complete classification of shared-ratio tree mimicry with two-terminal blobs | The equal-ratio case depends on an unrefereed preprint; the minimum reticulation number is open |

## Why the problem matters

If a hybridisation history and a simple tree produce exactly the same data distribution, no alignment, however long, can tell them apart, and model selection will prefer the simpler tree. Knowing exactly when this can happen under the modelling choice that software actually makes tells practitioners which networks are safe from such ties and how to read the ratio a tree reports.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With [uv](https://docs.astral.sh/uv/) installed, from the package folder:

```sh
sh code/run_all.sh NEW_OUTPUT_DIR
```

This pins Python 3.12, SymPy 1.14.0, mpmath 1.3.0, Matplotlib 3.10.8 and NumPy 2.3.5, runs every check with one thread, and takes about two minutes on a laptop (the quartet cross-check takes most of it). The text and JSON outputs should be byte-identical to `data/`. Do not use Python's optimised mode: the scripts refuse to run under `python -O`. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Find the minimum number of reticulations for complete mimicking (between $n-1$ and $4n-4$) and for a single coincidence.
- Decide whether whole tree models, or the rest of the ratio range, can be mimicked without two-terminal blobs.
- Find the sharp interval for the bare theta network.
- Study per-gene switching, rate variation and the power of finite data near a tie.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper with all proofs.
- `code/`: the exact symbolic and rational checks, the two 50-digit cross-checks, the figure script and `run_all.sh`.
- `data/`: the shipped outputs of every check.
- `figures/`: the ratio-region figure and the construction schematic.
- `REVIEW.md`: objections raised in internal checking and the responses; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS` and `CITATION.cff`.

**Licences.** Text, figures and data are CC0-1.0 and original code is MIT. Cited works are referenced, not redistributed.
