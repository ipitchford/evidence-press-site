## Summary

**The picture.** Water and air have very little viscosity compared with the size and speed of most flows. It is natural to expect that the Euler equations, which ignore viscosity, describe such flows well, and that solutions of the Navier–Stokes equations approach the Euler solution with the same starting data as the viscosity ν tends to zero. This is the *inviscid* (or vanishing-viscosity) *limit*. Away from walls it is a theorem for smooth flows. At a solid wall it is not known. A real fluid sticks to the wall (the *no-slip* condition), while an Euler flow slides along it. The mismatch is repaired in a thin *boundary layer*, about √ν thick, where the velocity changes very sharply. Boundary layers can break away from the wall and shed swirling fluid into the flow; this is where skin-friction drag and much near-wall turbulence come from.

**The question.** Does the inviscid limit hold for smooth flows inside fixed walls? This is one of the central open questions of mathematical fluid mechanics. Kato (1984) showed that convergence is equivalent to the energy dissipated in a much thinner strip, of width cν at the wall, tending to zero. Convergence is known in special cases, for example for analytic data, for flows whose swirling part starts away from the wall, and for flows along circles. Neither a general proof nor a counterexample is known.

**What this release shows.** The paper studies flow in a planar annulus, the region between two concentric circles, in two situations that can be analysed exactly. Neither settles the general question.

> **Stationary no-slip walls (Theorem N).** A smooth flow along circles, carrying small circular eddies that ride on rings rotating rigidly at one common rate, does converge to its Euler flow as ν → 0, even when eddies touch a wall and the Euler flow slides along that wall. The price is that the eddies must be extremely flat at their edges. The paper computes how fast the error vanishes and how much energy is dissipated, overall and in Kato's strip.

> **An active outer wall (Theorem W).** Replace the outer wall by an idealised wall that pushes the fluid along, in the direction it is already moving, with a force F(v) that grows like a·v at low speed and whose power levels off at high speed. Start with a flow along circles that keeps a gap d from this wall. Then the inviscid limit holds exactly up to the time d/a and fails afterwards. A thin fast layer appears at the wall, and its energy does not vanish as the viscosity shrinks.

**Where the failure comes from.** A very small trace of the flow diffuses across the gap to the wall, and the wall amplifies whatever reaches it. The time needed to bring that trace up to full size, in the limit, is the gap divided by the wall's initial gain: d/a. After that, the squared velocity error grows like 2πK(T − d/a) and the dissipated energy like 2πG(T − d/a), with explicit constants K and G whose combination K/2 + G equals the wall's high-speed power P. Kato's strip, of width cν, receives no dissipation in the limit; the failure sits in a layer of width about √ν, and it is driven by the work the wall does on the fluid.

**How robust the delay is (Theorems P and S).** The delayed failure persists when rotating eddies are added away from the active wall, and under any change of the starting data smaller than e^(−σ/ν) with σ > ad. It is exponentially sensitive: some specially prepared perturbations of size about e^(−ad/ν) remove the failure altogether.

**Flows that change direction (Theorems D, E and F).** For the force F(s) = as/(1 + s²) and flows whose direction changes across the annulus, the moment of failure can depend on how the viscosity is sent to zero. For any such flow the possible failure times form a closed interval starting at d/a. One fixed smooth flow fails at every time from d/a onwards, along suitable sequences of viscosities, and every interval of failure times starting at d/a occurs for some flow.

**What is not settled.** Nothing here proves or disproves the inviscid limit for general smooth data with ordinary, stationary no-slip walls. The no-slip result needs a rigid, special class of flows. The active wall is an idealised, massless device that supplies power; a real wall with inertia would probably not show the failure (a heuristic in the paper, not a proof).

## Summary for specialists

Planar annulus $\mathcal A=\{\rho<r<1\}$, $0<\rho<1$; incompressible Navier–Stokes with viscosity $\nu$, no body force, compared with the Euler solution $u^E$ with the same data.

- **Theorem N.** Smooth swirl $S_0=v_0(r)e_\theta$ plus finitely or countably many whole-plane swirls $W_j$ on disks $D_j$ with disjoint interiors (closures may touch each other or a wall), each inside a band where $S_0=\omega JX$, with $|W_j|+|\nabla W_j|\le C_Ae^{-A/\ell_j^2}$ for every $A$, where $\ell_j$ is the distance to $\partial D_j$. With no slip on both circles and $H=v_0(1)^2+\rho v_0(\rho)^2$: $\sup_{t\le T}\|u^\nu-u^E\|_2^2=2\pi H\cdot\frac{2(2-\sqrt2)}{\sqrt\pi}\sqrt{\nu T}+o(\sqrt\nu)$, $\mathcal D_\nu(\mathcal A)=2\pi H\sqrt{2\nu T/\pi}+o(\sqrt\nu)$ and $\mathcal D_\nu(\Gamma_{c\nu})=2cH\,\nu\log(1/\nu)+O_{T,c}(\nu)$.
- **Corollary N′.** One rate suffices on $[0,T]$: $A>64V_w^2T^2/\pi$, with $V_w$ the largest wall speed of the background swirl; any $A>0$ if $V_w=0$. **Corollary N7** gives the next-order expansion when $H=0$.
- **Theorem W.** Inner no slip; at $r=1$ impermeability and $(2\nu D(u)n)\cdot e_\theta=F(v)$ with $F$ smooth, odd, globally Lipschitz, $0<F(s)\le as$ for $s>0$, $F'(0)=a>0$, $sF(s)\to P\in(0,\infty)$. For $0\le v_0\in C_c^\infty((\rho,1))$ nonzero with outer gap $d$: $\lim_{\nu\downarrow0}\sup_{t\le T}\|u^\nu-u^E\|_2^2=2\pi K(T-d/a)_+$ and $\lim\nu\int_0^T\!\int|\nabla u^\nu|^2=2\pi G(T-d/a)_+$, with $K>0$, $G>P/3$, $K/2+G=P$ ($K=0.75354\ldots$, $G=0.62322\ldots$ for $P=1$). The $c\nu$-strip dissipation tends to zero at both walls.
- **Theorem P.** Finitely many rotating eddies with clearance margins $g>d$: the same limits for this fixed datum; stability under solenoidal perturbations of $L^2$ size at most $e^{-\sigma/\nu}$, fixed $\sigma>ad$.
- **Theorem S.** Without eddies, smooth signed swirl perturbations with $\nu\log\|\Delta u_0^\nu\|_2\to-ad$ and $\|\Delta u_0^\nu\|_{H^m}=o(\nu^Ne^{-ad/\nu})$ give convergence on every finite interval.
- **Theorems D, E and F** ($F(s)=as/(1+s^2)$, signed $v_0\in C_c^\infty((\rho,1))$ with gap $d$). The cluster set of delays is a closed interval $[d/a,\Theta]\subset[d/a,\infty]$; one datum has $\Theta=\infty$, so at fixed $T>d/a$ the subsequential limits of the squared discrepancy fill $[0,2\pi K(T-d/a)]$; every interval $[d/a,\Theta]$ is the delay set of some datum (existential). The weak limit is always the same smooth Euler flow.

## Technical account

![Two annuli side by side. Left, Theorem N: both circles are no-slip walls, a pale blue band rotates rigidly at rate omega, four darker blue eddies sit in the band and one small eddy touches the outer wall; thin red strips of width c nu line both walls. Right, Theorem W: the outer wall is drawn in orange and exerts a traction F of v; a pale blue ring labelled swirl sits at distance gap d from it; an orange layer of width root nu at the outer wall appears after the delay d over a.](/assets/figures/inviscid-limit-annulus-active-wall-geometry.png "Figure 1 of the paper. The two settings. Left: both walls have no slip; eddies ride on a band rotating rigidly at rate ω and may touch a wall; Kato's strips of width cν are shaded. Right: the outer wall exerts a tangential traction F(v); the swirl starts at distance d from it, and after the delay d/a a layer of width of order √ν carries a velocity defect of order one. Schematic, not to scale.")

**Eddies at a no-slip wall.** In two dimensions the Coriolis force on a divergence-free field is a gradient, so in the frame rotating with the eddies the problem becomes a circular flow between counter-rotating walls plus steady eddies. Circular flows between rotating walls were treated by Matsui, Bona and Wu, Lopes Filho, Mazzucato, Nussenzveig Lopes and Taylor, Kelliher, and Gie and coauthors, and well-separated eddies by the superposition method of Lopes Filho, Nussenzveig Lopes and Zheng. The new step is the interaction where an eddy touches a wall that slips relative to the flow. The flatness condition makes that interaction exponentially small in 1/√ν, so the boundary layer stays exactly circular and the error and dissipation are those of a heat layer. Corollary N′ replaces "every A" by one explicit threshold on a given time interval. The class is not open in any finite Sobolev topology and does not contain all analytic data.

**The active wall as a slip law.** Written as a Navier slip condition, the law has coefficient $\alpha_\nu(v)=-F(v)/(\nu v)$: negative, of size $1/\nu$ near rest, and decaying at high speed. Ordinary Navier slip has a positive friction coefficient and removes energy; this wall injects power $vF(v)$, bounded by $P$ at high speed. In the swirl class the problem reduces to a scalar heat equation in the radius with a nonlinear Robin condition at $r=1$. Near rest the wall condition has a growing Robin mode, and the exact onset time $d/a$ comes from comparing the exponentially small part of the datum that reaches the wall with the growth of that mode. After that, a self-similar heat profile on the $\sqrt\nu$ scale carries the defect, and the constants $K$ and $G$ are computed from it in two independent ways.

![A plot of the squared velocity error divided by two pi against time from 0 to 1. A dashed line, the limit K times t minus d over a, is zero until t equals 0.25 and then rises linearly to about 0.56 at t equals 1. Four solid blue curves for viscosities 0.02, 0.01, 0.005 and 0.0025 stay near zero until between about 0.31 and 0.38 and then rise almost parallel to the dashed line, the smaller viscosities rising earlier. Dotted vertical lines mark the finite-viscosity delays.](/assets/figures/inviscid-limit-annulus-active-wall-delay.png "Figure 2 of the paper. Squared velocity discrepancy divided by 2π for the scalar problem at four viscosities (solid) and the limit K(t − d/a)₊ of Theorem W (dashed; K ≈ 0.7535, d/a = 1/4). Dotted lines mark the finite-viscosity delay computed from the projection of the datum on the growing mode. Numerical illustration only.")

**Slow approach to the limit.** At accessible viscosities the observed delay is visibly longer than d/a (Figure 2). The finite-viscosity delay is $\theta_\nu=-(\nu/a^2)\log p_0$, where $p_0$ is the projection of the datum on the growing mode. The figure illustrates the theorem and proves nothing.

**Sharpness and sensitivity (Theorems P and S).** For flows with angular dependence the paper solves a two-dimensional energy problem at the active wall, with a sharp cost of amplification, and transmits the delay to rotating eddies that keep a fixed clearance. Perturbations smaller than $e^{-\sigma/\nu}$ with $\sigma>ad$ cannot reach the wall in time to change the outcome. At the threshold itself the delay can be cancelled: Theorem S builds signed perturbations of logarithmic size $-ad$ that remove the growing projection and the nonlinear feedback through the wall trace. The fixed datum still fails; this is instability with respect to preparation of the data.

**A continuum of failure times (Theorems D, E and F).** For signed data the projection on the growing Robin mode can be exponentially small and can change sign as ν varies. Using a Robin ground state, finite propagation speed for an associated wave equation, and a support theorem for Laplace transforms (Simon; Gesztesy and Simon), the paper shows that the delay always lies in a closed interval starting at d/a (Theorem E). Alternating rings with exponents 17/4 > 9/4 produce one datum whose delays fill [d/a, ∞] (Theorem D), and successive contacts prescribe any upper endpoint (Theorem F). Only the norm defect is selected; the weak limit is the same smooth Euler flow throughout, so this is not nonuniqueness of the Euler solution.

## Evidence, assurance and limitations

**Evidence.** Every result has a written proof in the 38-page paper, which also has a plain-English summary, a claims table and a notation table. Three independent scripts check what can be computed:

- exact SymPy identities for the heat-layer constants of Theorem N, with a 40-digit check that the strip remainder is O(ν);
- the profile constants K = 0.753549519719539… and G = 0.623225240140231… (for P = 1), computed from two different formulas, with K/2 + G = P and G > P/3;
- the ring exponents 17/4 > 9/4 of Theorem D exactly, and the exponent balance behind the threshold of Corollary N′;
- 47 further symbolic residuals and exact rational checks of the algebra in the proofs.

Quadrature values are high-precision numerical values, not validated enclosures. A fourth script produces the numerical illustration of Figure 2. These checks support the proofs and are not part of them. At release the frozen package was replayed once from a fresh copy on one thread: all five scripts reproduced their recorded outputs, the regenerated data and figures were byte-identical, and the rebuilt paper matched. Deliberately altered copies of a recorded output and of the Corollary N′ threshold were rejected. GitHub CI on Linux reruns the five scripts and compares their outputs with the record.

**Who checked what.** The research, proofs, code and text were developed with substantial AI assistance. Five internal AI-assisted readings of the manuscript used different briefs: editorial fit, proof rigour, domain literature, physical and spectral perspective, and an adversarial reading aimed at breaking the theorems. A second AI system then audited the proofs adversarially, separately for each group of results (Theorem N with Corollary N′; Theorems W, P and S; Theorems D, E and F). It found no counterexample and no load-bearing gap; it found one wrong sign in a proof (corrected; the estimate was unaffected), led to one remark being narrowed, and judged three steps of Part III valid but compressed. Every cited DOI was checked against its registry record. The objections raised and what was done about each are in `REVIEW.md`, which ships in the package. These are AI-assisted internal checks, not **peer review**: no independent human has read the proofs, and nothing is formalised in a proof assistant.

**Limitations.**

- Part I is structurally rigid: one common rotation rate, rigid bands and extremely flat eddy edges. The class is not open in any finite Sobolev topology and does not contain all analytic data.
- Nothing here proves or disproves convergence for general smooth data with stationary no-slip walls. The proof breaks for general perturbations, which create tangential transport inside the layer.
- The active wall is an idealisation: massless, instantaneous and supplying power of order one. With wall inertia a linear heuristic suggests convergence; this is not proved. Theorem W is not evidence for failure at passive walls; dissipative laws give convergence.
- Parts II and III reduce to one space dimension in the swirl class. The clearance margin g > d for eddies is a feature of the method and is not shown to be sharp.
- Theorems P to F use the rational law F(s) = as/(1 + s²); a general law with the same properties should work but is not carried out. Theorem F is existential and gives no formula for the upper endpoint Θ.
- Several standard steps are written in compressed form; they were reconstructed during internal checking but are not written out line by line.
- At practical viscosities the observed delay exceeds d/a noticeably.

## Relationship to earlier work

Kato (1984) reduced convergence to vanishing dissipation in a strip of width cν; variants are due to Wang (2001), Kelliher (2007), Constantin, Kukavica and Vicol (2015), and Drivas and Nguyen (2019). Convergence is known for analytic data (Sammartino and Caflisch) and data analytic near the wall (Kukavica, Vicol and Wang), for vorticity initially away from the wall (Maekawa), and for circularly symmetric flows (Matsui; Bona and Wu; Lopes Filho, Mazzucato and Nussenzveig Lopes; Lopes Filho, Mazzucato, Nussenzveig Lopes and Taylor; Kelliher; Gie, Kelliher, Lopes Filho, Mazzucato and Nussenzveig Lopes). The instability results of Gérard-Varet and Dormy and of Grenier explain why boundary-layer expansions cannot settle the question. Theorem N extends the superposition method of Lopes Filho, Nussenzveig Lopes and Zheng (1999), which needs eddies separated from the boundary layer; Kelliher (2017) describes confined eddies at contact when the Euler wall velocity vanishes, and Enciso, Fernández and Ruiz describe the local radial construction of rotating Euler flows. The global heat coefficients also follow from van den Berg and Gilkey (2001). The active law is a Navier slip condition with a negative, speed-dependent coefficient; Navier slip with friction is treated by Iftimie and Planas, Kelliher (2006), Iftimie and Sueur, Paddick, and Quarisa and Rodrigo. Acosta, Fernández Bonder and Rossi study stable manifolds for nonlinear heat flux conditions, and Giga, Giga, Ohtsuka and Umeda study signs in linear heat flow. Albritton, Colombo and Mescolini select different forced Euler flows by viscosity-dependent changes of the data; in Theorem D the datum is fixed, there is no force and the Euler solution is smooth and unique. Recent preprints on the Navier–Stokes equations in an annulus with mixed conditions (Hou, Li and Wang) and on vortex patches meeting a boundary layer (Huang, Wang, Yue and Zhang) are cited for context. The comparisons rest on a literature search of limited scope, up to 12 December 2026, and the paper makes no priority claim.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Analysts working on the inviscid limit with walls | Exact asymptotics for eddies touching a no-slip wall, and a solvable mechanism of delayed failure with explicit constants | Special classes only; the general no-slip problem is untouched |
| Researchers on slip and active boundary conditions | A worked example in which boundary work, not Kato's strip, controls the limit | The wall is massless and supplies power; wall inertia is expected to restore convergence |
| Researchers on selection and non-uniqueness of limits | One fixed smooth datum with a whole interval of failure times, without body force | Only the norm defect is selected; the Euler solution is unique |
| Interested non-specialists | Why walls make the zero-viscosity limit hard | Unrefereed candidate; not formalised |

## Why the problem matters

Whether frictionless flow describes nearly inviscid fluids near walls bears on drag, flow separation and the onset of turbulence near surfaces, and on how far the Euler equations can be trusted in engineering and geophysical flows. Mathematically, the question has resisted both proof and counterexample for smooth data. Exactly solvable cases show which mechanisms can make the limit hold or fail, and where the general argument would have to look.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) and one thread (`export OMP_NUM_THREADS=1`):

```sh
shasum -a 256 -c SHA256SUMS            # or sha256sum -c on Linux
uv run --no-project --python 3.12 --with sympy==1.14.0 --with mpmath==1.3.0 python3 -I -B code/verify_constants.py
uv run --no-project --python 3.12 --with sympy==1.14.0 python3 -I -B code/check_identities.py
uv run --no-project --python 3.12 --with sympy==1.14.0 python3 -I -B code/check_extensions.py
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.16.3 --with mpmath==1.3.0 python3 -I -B code/simulate_scalar.py data/scalar_simulation.json
uv run --no-project --python 3.12 --with numpy==2.3.5 --with matplotlib==3.10.7 python3 -I -B code/make_figures.py .
```

Together they take under a minute. Compare each output with its recorded copy in `logs/`. Interpreter version lines differ by platform, and the last printed digit of the simulation may differ with other floating-point libraries; `ENVIRONMENT.txt` states the tolerance the CI comparison allows. `latexmk -pdf manuscript.tex` rebuilds the paper.

## The most valuable next projects

- Find a Kato-type criterion for the active law, with strips of width c√ν in place of cν.
- Prove that wall inertia restores convergence, turning the linear heuristic of the paper into a theorem.
- Decide whether flatness of order e^(−A/ℓ^p) with p < 2 suffices for eddies at a no-slip wall when the wall speed is nonzero.
- Extend Theorems P to F from the rational law to general saturating laws with the same properties, and find a formula for the latest delay Θ of a given datum.
- The general no-slip problem itself remains open.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex` | The paper (38 pages) and its LaTeX source |
| `figures/` | The two figures, redrawn by `code/make_figures.py` |
| `code/` | `verify_constants.py`, `check_identities.py`, `check_extensions.py`, `simulate_scalar.py`, `make_figures.py` |
| `data/` | Exact inputs of the identity checks and the simulation output |
| `logs/` | Recorded outputs of every script |
| `README.md`, `REVIEW.md`, `AI_INDEX.md` | Guide, record of internal checking, and machine-oriented index of claims |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment and CI tolerance |
| `CITATION.cff`, `.zenodo.json`, `LICENSE`, `LICENSE-CODE` | Citation and archive metadata; CC0-1.0 for text, figures and data, MIT for code |
