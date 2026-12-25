## Summary

**The question.** In a plasma the magnetic field lines can close up into a chain of islands: bundles of closed field lines around a row of centres, the O-points, separated from the open field lines above and below by separatrices that cross at the X-points between neighbouring islands. Finn and Kaw (1977) predicted that neighbouring islands attract and merge. This coalescence was then studied by simulation and asymptotics (Pritchett and Wu; Biskamp and Welter; Bondeson). The Kelvin–Stuart (Fadeev) magnetic islands are an exact family of island chains: static equilibria of planar incompressible ideal magnetohydrodynamics (MHD) with magnetic potential $\phi_\varepsilon=\ln\bigl[(\cosh y+\varepsilon\cos x)/\sqrt{1-\varepsilon^2}\bigr]$, $0<\varepsilon<1$. Liao, Lin and Zhu (*Invent. Math.* 245 (2026), cited below as LLZ) developed a Hamiltonian framework for this family. They stated linear instability under perturbations of period $4\pi$, twice the period of the chain (their Theorem 1.5(1)), and they proved nonlinear orbital stability under perturbations of period $2\pi$ for global weak solutions with an energy inequality and conserved Casimirs (their Theorem 1.6). A companion release, [Multi-periodic and modulational instability of Kelvin–Stuart magnetic islands, and spectral stability of the Harris sheet](/releases/kelvin-stuart-magnetic-islands/) ([doi:10.5281/zenodo.25605511](https://doi.org/10.5281/zenodo.25605511)), proves linear instability for $0<\varepsilon<1$ under every perturbation of period $2m\pi$, $m\ge2$, and under modulational perturbations. These instability results are linear. The nonlinear problem stayed open: whether a small disturbance of the chain grows until the solution is far from the islands.

**The answer.** This release treats perturbations of period $4\pi$ in the class $\mathcal S$ of fields with the two reflection symmetries of the chain, the setting in which pairs of neighbouring islands are expected to merge. For every $\varepsilon\in(0,1)$ the linearised equations have, in this class, exactly one growing mode $e^{\lambda_\varepsilon t}$. The nonlinear result is an exit-or-breakdown alternative: there are smooth perturbations in the class, of arbitrarily small size $\delta$, whose solutions either stop being smooth or leave a fixed $L^2$ neighbourhood of the islands, within a time of order $\ln(1/\delta)$. Which of the two occurs is not known. The release does not prove nonlinear instability in the strict sense, and it does not prove that the islands merge.

**How the proof works.** The metric $e^{-2\phi_\varepsilon}(dx^2+dy^2)$ is the round metric of the unit sphere, pulled back by the developing map $f(z)=(e^{iz}+\varepsilon)/\sqrt{1-\varepsilon^2}$ of Liouville's equation. Potentials with the period of the chain become functions on the sphere. Antiperiodic potentials, which change sign under a shift by one island, are not functions on the sphere. By reflection they become functions on a hemisphere, with Dirichlet data on one arc of the boundary circle and Neumann data on the other. The eigenvalues of these hemisphere problems give the index of the energy form: two negative directions and a three-dimensional kernel on all potentials, and one negative direction in class $\mathcal S$. The growing mode is obtained by maximising a Rayleigh quotient. The nonlinear alternative combines it with the energy–Casimir functional of LLZ.

**What is known and what is new.** The reduction to a hemisphere, and the monotonicity of the eigenvalues as the two points move, are known for any two points of the sphere from the study of $\mathbb Z/2$ eigenfunctions (Chen and He, arXiv:2404.05387, Propositions 5.5 and 5.6; Taubes and Wu, *J. Differential Geom.* 128 (2024), §7.3). Proposition 4.1(i),(ii) of the paper is the case of the islands' two branch points. The count on all potentials, two negative directions and a kernel of dimension three, is stated for the family by LLZ in their §7.2, and it also follows from known results on holomorphic maps of degree two from the sphere to itself. The energy–Casimir functional and distance are those of LLZ (§7.3), after Holm, Marsden, Ratiu and Weinstein. New, as far as the searches reached, are:

- the use of these hemisphere problems for the islands, which places one negative direction in each parity in $x$ and gives the count in class $\mathcal S$ and explicit constants;
- Theorem B, on the Casimir $\int e^{-3\phi}$;
- the dense range of the field-line transport on the whole antiperiodic sector (LLZ use the parity along field lines for one test function, in their (3.40));
- the variational construction and the uniqueness of the growing mode in class $\mathcal S$;
- an identity that bounds the plateau of the flux perturbation by $\|\nabla\varphi\|^2$ and the change in the Casimir $\int e^{-2\phi}$;
- the exit-or-breakdown alternative with its corollaries.

Dated literature searches of limited scope on 24 December 2026, with a re-screen before release, found no rigorous nonlinear result on island coalescence beyond the linear instability. The searches are not a proof of novelty, and no priority is claimed.

**Status.** The proofs are analytic. An exact symbolic run checks the identities and constants that the proofs use, and floating-point runs illustrate the eigenvalues; the computations are not the proof, and no step depends on floating-point output. AI-assisted adversarial review in two rounds on 24 December 2026. Round 1 raised 21 findings; round 2 raised 17 issues alongside 19 checks that found nothing. None was judged fatal, and all were addressed or disclosed. Attribution and notation changes made after round 2 were not reviewed again; no statement of a result and no proof changed. Internally checked; not peer reviewed; not formally verified.

## Summary for specialists

Setting: $\Omega=\mathbb T_{4\pi}\times\mathbb R$, two periods of the chain, with

$$\begin{aligned}\phi_\varepsilon&=\ln\frac{C_\varepsilon}{\sqrt{1-\varepsilon^2}},\\ C_\varepsilon&=\cosh y+\varepsilon\cos x,\end{aligned}$$

the field $B_\varepsilon=\nabla^\perp\phi_\varepsilon$, the field-line transport $D=B_\varepsilon\cdot\nabla$ and the weight $g'_\varepsilon=2e^{-2\phi_\varepsilon}$. A perturbation $w=(u,b-B_\varepsilon)$ is in class $\mathcal S$ if it is fixed by the two reflections $(u,b)\mapsto(Ru\circ R,-Rb\circ R)$, $R=R_x,R_y$. Equivalently, $u=\nabla^\perp\psi$ with $\psi$ odd in $x$ and in $y$, and $b-B_\varepsilon=\nabla^\perp\varphi$ with $\varphi$ even in $x$ and in $y$. Class $\mathcal S$ is preserved by the flow and removes the translation modes. The norm $\|w\|$ is the $L^2$ norm. The energy form of the linearisation on flux potentials is

$$\begin{aligned}Q_\varepsilon[\varphi]&=\int_\Omega|\nabla\varphi|^2\\&\quad-\int_\Omega g'_\varepsilon(\varphi-P_\varepsilon\varphi)^2,\end{aligned}$$

where $P_\varepsilon\varphi$ is the mean of $\varphi$ with weight $g'_\varepsilon$. A potential is periodic if it has period $2\pi$ and antiperiodic if a shift by $2\pi$ reverses its sign.

- **Theorem A (index through the sphere).** For every $\varepsilon\in[0,1)$ the form $Q_\varepsilon$ has exactly two negative directions and a three-dimensional kernel on flux potentials on $\Omega$, and exactly one negative direction and kernel $\mathbb R\,\partial_\varepsilon\phi_\varepsilon$ on class-$\mathcal S$ potentials. The negative directions are antiperiodic, one even and one odd in $x$. They correspond to the lowest eigenvalues of $-\Delta_{S^2}$ on a hemisphere with Dirichlet data on one boundary arc and Neumann data on the other, and these eigenvalues are monotone in $\varepsilon$. In class $\mathcal S$, $\int g'_\varepsilon(\varphi-P_\varepsilon\varphi)^2\le\tfrac83\|\nabla\varphi\|^2$.
  - The count on all flux potentials is stated by LLZ (§7.2) and also follows from known results on holomorphic maps of degree two from the sphere to itself. The hemisphere problems and the monotonicity of their eigenvalues are known for any two branch points (Chen and He; Taubes and Wu).
- **Theorem B.** For $0<\varepsilon<1$, $\frac{d}{d\varepsilon}\int_\Omega e^{-3\phi_\varepsilon}>0$, while $\int_\Omega e^{-2\phi_\varepsilon}=8\pi$ for all $\varepsilon$.
- **Theorem C.** Let $0<\varepsilon<1$. On antiperiodic class-$\mathcal S$ potentials the field-line transport $D$ has dense range. In class $\mathcal S$ the linearisation at the islands has exactly one eigenvalue with positive real part, $\lambda_\varepsilon>0$. Its eigenspace is one-dimensional and spanned by an antiperiodic eigenfunction, and $-\lambda_\varepsilon$ is also an eigenvalue. Eigenvalues are understood in the weak (variational) sense of Definition 6.4 of the paper.
- **Theorem D (exit-or-breakdown alternative).** Fix $0<\varepsilon<1$, an integer $s\ge3$ and $0<\nu\le\lambda_\varepsilon/2$. There are $\theta_0>0$, $C_0$, $\delta_0>0$ and a smooth, compactly supported, antiperiodic class-$\mathcal S$ profile $v$, close in $L^2$ to the growing eigenfunction, with the following property. For every $\delta\in(0,\delta_0)$, let $w$ be the smooth solution with data $(u,b)(0)=(0,B_\varepsilon)+\delta\,v/\|v\|_{H^s}$ on its maximal interval $[0,T^*)$, and put $T_\delta=(\lambda_\varepsilon-\nu)^{-1}\ln(1/\delta)+C_0$. Then at least one of the following holds.
  - *Breakdown:* $T^*\le T_\delta$, and then $\limsup_{t\to T^*}\|w(t)\|_{H^s}=\infty$.
  - *Exit:* there is $t_\delta<T^*$ with $(\lambda_\varepsilon+\nu)^{-1}\ln(1/\delta)-C_0\le t_\delta\le T_\delta$ and $\|w(t_\delta)\|\ge\theta_0$. In this case $\|w(t)\|\le\theta_1e^{-(\lambda_\varepsilon-\nu)(t_\delta-t)}$ for $0\le t\le t_\delta$, with $\theta_1\ge\theta_0$ independent of $\delta$.

  Which alternative occurs is not known.
- **Corollary E (a weak statement).** The islands are Lyapunov unstable from $H^s$ to $H^s$ in class $\mathcal S$: for every $\delta>0$ there are smooth class-$\mathcal S$ data with $\|w(0)\|_{H^s}\le\delta$ whose smooth solution satisfies $\sup_{0\le t<T^*}\|w(t)\|_{H^s}\ge\theta_0$. This is weak in content. Growth of the $H^s$ norm can come from steepening gradients alone, for instance near the X-points, where the islands stretch the field. The corollary does not say that the perturbation becomes large in energy or that the islands are destroyed.
- **Theorem F (conditional, for weak solutions).** Let $\delta\in(0,\delta_0)$. If a global weak solution with the data of Theorem D satisfies hypotheses (W1)–(W4) of the paper, then $\|w(t_\delta)\|\ge\theta_0$ for some $t_\delta$ between $(\lambda_\varepsilon+\nu)^{-1}\ln(1/\delta)-C_0$ and $T_\delta$. The hypotheses are of the type that LLZ assume in their Theorem 1.6:
  - (W1) a class-$\mathcal S$ state at each time, bounded in $L^2$ on bounded time intervals;
  - (W2) the weak form of the equations;
  - (W3) continuity of the distance functional;
  - (W4) an energy inequality, with conservation of $\int e^{-2\phi}$ and $\int e^{-3\phi}$.

  The existence of such weak solutions is not proved.
- **Constants.** $\theta_0$, $C_0$ and $\delta_0$ depend on $\varepsilon$, $s$ and $\nu$. They are not computed: they involve a coercivity constant that comes from a compactness argument, and a smoothing scale chosen through Friedrichs' lemma, for which no rate is given.
- **Not claimed.**
  - Nonlinear instability in $L^2$ for smooth solutions. It would follow from Theorem D if smooth solutions were known to exist up to $T_\delta$; this strict form remains open.
  - Which alternative of Theorem D occurs, or anything about the solution after $t_\delta$ or $T^*$.
  - That the islands coalesce.
  - Existence of the weak solutions of Theorem F.
  - Anything for the Harris sheet $\varepsilon=0$, where the dense-range property fails and the sheet is spectrally stable in these sectors (Theorem C of the companion release).
  - Anything for perturbations outside class $\mathcal S$ or of other periods.
  - A certified value of $\lambda_\varepsilon$; floating-point values are illustrations only.

## Technical account

**The developing map.** Let $X$ be inverse stereographic projection onto the unit sphere $S^2$ from $N=(0,0,1)$, and $f(z)=(e^{iz}+\varepsilon)/\sqrt{1-\varepsilon^2}$ with $z=x+iy$. Then (Lemma 3.1)

$$e^{-2\phi_\varepsilon}=\frac{4|f'(z)|^2}{(1+|f(z)|^2)^2}.$$

So $X\circ f$ is a conformal map of one cell $\mathbb T_{2\pi}\times\mathbb R$ of the chain onto the sphere minus two points, $N$ and $q=X\bigl(\varepsilon/\sqrt{1-\varepsilon^2}\bigr)$, and an isometry for the metric $e^{-2\phi_\varepsilon}(dx^2+dy^2)$. The two ends $y\to-\infty$ and $y\to+\infty$ go to $N$ and $q$, which lie at angle $d_\varepsilon=\pi-2\arcsin\varepsilon$. The X-point and the O-point go to two antipodal points $\pm m$, with $m$ the midpoint of the short arc from $q$ to $N$. Dirichlet integrals are conformally invariant, and $g'_\varepsilon\,dx\,dy=2\,dA$, so the energy form becomes a comparison of $-\Delta_{S^2}$ with the number $2$. This formula is an instance of Liouville's representation of solutions of $\Delta\phi=e^{-2\phi}$. The spherical coordinates of the map are the variables (2.48)–(2.50) of LLZ, and the companion release on Kelvin–Stuart vortex rows ([doi:10.5281/zenodo.25600802](https://doi.org/10.5281/zenodo.25600802)) records that the map is conformal onto the twice-punctured sphere.

**Periodic potentials: the whole sphere.** A periodic potential is a function $F$ on the sphere, and

$$\begin{aligned}Q_\varepsilon[\varphi_0]&=2\int_{S^2}|\nabla F|^2\\&\quad-4\int_{S^2}(F-\bar F)^2,\end{aligned}$$

with $\bar F$ the mean of $F$. The eigenvalues of $-\Delta_{S^2}$ on mean-zero functions are $\ell(\ell+1)$, $\ell\ge1$, and the eigenspace of $2$ consists of the linear functions. So the form is nonnegative on periodic potentials, its kernel is three-dimensional, and on the complement of the kernel it is at least $\tfrac23\|\nabla\varphi_0\|^2$. The three linear functions pull back to multiples of $\partial_\varepsilon\phi_\varepsilon$, $\partial_x\phi_\varepsilon$ and $\partial_y\phi_\varepsilon$: the direction along the family and the two translations. Only the direction along the family lies in class $\mathcal S$.

**Antiperiodic potentials: a hemisphere.** An antiperiodic potential is not a function on the sphere. If it is even in $x$, it is odd about the line $x=\pi$ through the O-point, so it vanishes there, and it is determined by its restriction to the half cell $0<x<\pi$. The map carries this half cell onto the hemisphere $H^+=\{X_2>0\}$. The line $x=0$ through the X-point goes to the arc $\Gamma^+_\varepsilon$ of the boundary circle from $q$ to $N$, of length $d_\varepsilon$, and the line $x=\pi$ goes to the complementary arc $\Gamma^-_\varepsilon$. With $\hat G$ the function on the hemisphere,

$$Q_\varepsilon[\varphi]=4\Bigl(\int_{H^+}|\nabla\hat G|^2-2\int_{H^+}\hat G^2\Bigr),$$

and $\hat G=0$ on $\Gamma^-_\varepsilon$. So the negative directions among these potentials are counted by the eigenvalues $\mu_k(\varepsilon)$ below $2$ of $-\Delta_{S^2}$ on $H^+$ with Dirichlet data on $\Gamma^-_\varepsilon$ and Neumann data on $\Gamma^+_\varepsilon$. For potentials odd in $x$ the two arcs exchange roles, with eigenvalues $\mu^o_k(\varepsilon)$. Proposition 4.1 of the paper gives:

- $\mu_k(\varepsilon)$ is nondecreasing and $\mu^o_k(\varepsilon)$ nonincreasing in $\varepsilon$, because the arcs are nested;
- at $\varepsilon=0$ both spectra are $\{\nu(\nu+1):\nu\in\tfrac12+\mathbb N_0\}$, with lowest values $\tfrac34$ and $\tfrac{15}4$;
- $\tfrac34\le\mu_1(\varepsilon)<2$ and $\mu_2(\varepsilon)\ge\tfrac{15}4$;
- $\mu^o_1(\varepsilon)\le\tfrac34$ and $\mu^o_2(\varepsilon)>2$.

Each parity in $x$ therefore has exactly one eigenvalue below $2$ and none equal to $2$: one negative direction each, and no kernel. Adding the periodic part gives two negative directions and a three-dimensional kernel in all, and one negative direction with kernel $\mathbb R\,\partial_\varepsilon\phi_\varepsilon$ in class $\mathcal S$ (Theorem A). The same eigenvalues give the constants used later: $2/\mu_1\le\tfrac83$ in the Poincaré inequality, and $1-2/\mu_2\ge\tfrac7{15}$ and $\tfrac23$ in the coercivity estimates.

**What is known here, and what is added.** For any two points of the sphere, Chen and He (Proposition 5.5) reduce the Laplacian on $\mathbb Z/2$ eigenfunctions to these two mixed problems on a hemisphere whose boundary circle is split at the points, and show (Proposition 5.6) that their eigenvalues are monotone as a point moves. Taubes and Wu (§7.3) describe how the eigenvalues move as the points come together. The monotonicity and the values at $\varepsilon=0$ in Proposition 4.1 are the case of the points $N$ and $q$. The antiperiodic problem is also the Aharonov–Bohm problem with half-integer flux at two poles of the sphere, and the double-cover reduction to mixed problems is a familiar device there (Helffer, Hoffmann-Ostenhof, Hoffmann-Ostenhof and Owen; Bonnaillie-Noël and Helffer). The paper keeps short proofs of the bounds, with the test function $X_2$ and the Neumann spectrum of the hemisphere, so that the normalisations are explicit. What it adds is the use of these problems for the islands: the parity of each negative direction, the count in class $\mathcal S$ and the constants above, which enter the nonlinear estimates.

**The Casimir along the family (Theorem B).** In class $\mathcal S$ the kernel direction $\partial_\varepsilon\phi_\varepsilon$ is tangent to the family of islands, so the energy form cannot control it. It is controlled by a conserved quantity that changes along the family. On the sphere $e^{-\phi_\varepsilon}$ is a constant times the product of the chordal distances to $N$ and $q$, and a reflection of the sphere then shows that $\int_\Omega e^{-3\phi_\varepsilon}$ strictly increases with $\varepsilon$, while $\int_\Omega e^{-2\phi_\varepsilon}=8\pi$ is constant.

**Dense range and the growing mode (Theorem C).** Admissible changes of the magnetic potential are transported along field lines: they have the form $D\psi$. On antiperiodic class-$\mathcal S$ potentials the range of $D$ is dense (Proposition 6.1). A potential $\chi$ orthogonal to the range has $-\Delta\chi$ constant along field lines and odd under the reflection $(x,y)\mapsto(2\pi-x,y)$, which maps every field line to itself; so $-\Delta\chi$ vanishes away from the four stagnation points, and no distribution in $H^{-1}$ is supported at points. This argument needs isolated stagnation points, and it fails for the Harris sheet $\varepsilon=0$. The growth rate is then defined by

$$\Lambda_\varepsilon=\sup_{\psi\ne0}\frac{-Q_\varepsilon[D\psi]}{\|\nabla\psi\|^2},$$

over antiperiodic class-$\mathcal S$ stream functions, with $\lambda_\varepsilon=\sqrt{\Lambda_\varepsilon}$. The supremum is positive, because the negative direction of Theorem A can be approximated from the range, and it is attained. A maximiser gives a solution $e^{\lambda_\varepsilon t}(\psi_u,\varphi_u)$ of the linearised equations, in the weak sense, and an eigenfunction for $-\lambda_\varepsilon$. Since the energy form has only one negative direction in class $\mathcal S$, there is no other eigenvalue with positive real part.

**The nonlinear argument (Theorems D and F).** The standard routes from linear to nonlinear instability need either a spectral gap with semigroup bounds in a space where the nonlinearity is controlled, or high-order approximate solutions. For ideal MHD near a non-decaying background neither is available here. The paper uses three ingredients instead.

- *A decomposition.* Every $w$ in the energy space of class $\mathcal S$ is $a\,e_u+s\,e_s+k\,\hat\xi+w_+$: the growing and decaying eigenfunctions, the direction along the family, and a remainder on which the energy form is coercive.
- *Smoothed adjoint functionals.* The coefficients $a$ and $s$ are read off by two functionals. Smoothing them, with Friedrichs' lemma, gives quantities $A(t)$ and $S(t)$ whose time derivatives can be computed for a solution of the nonlinear equations, with $|\dot A-\lambda_\varepsilon A|\le\nu' A$ as long as the solution stays small.
- *Nonlinear coercivity.* The energy–Casimir functional of LLZ (§7.3), with Onofri's inequality for exponential moments, bounds the distance to the islands by $a^2+s^2$ and the initial values of three conserved quantities: the energy and the Casimirs $\int e^{-2\phi}$ and $\int e^{-3\phi}$. Theorem B is what lets the last one control the direction along the family.

A bootstrap then shows that, while the solution is smooth and small, $\|w(t)\|\le K\,A(t)$ and $A(t)\ge A(0)e^{(\lambda_\varepsilon-\nu')t}$. So either smoothness is lost before $A$ reaches a fixed threshold, or $A$ reaches it and $\|w\|\ge\theta_0$ at that time. No semigroup bound for the linearisation is used. The proof uses the solution only through continuity, the weak form of the equations, the energy inequality and the conserved Casimirs, which is why it also gives the conditional Theorem F. Local well-posedness in $H^s$, $s\ge3$, on the non-decaying background is proved in the paper (Proposition 9.1).

**Why the strict form is open.** Theorem D gives nonlinear instability in $L^2$ as soon as the smooth solutions exist up to $T_\delta$. One route would be an $H^s$ bound along the growing solution. A heuristic in the paper, which no proof uses, suggests why this is not routine. At an X-point the gradient of $B_\varepsilon$ has eigenvalues $\pm\mu_X$, $\mu_X=\sqrt\varepsilon/(1+\varepsilon)$, so linearised $H^s$ norms may grow like $e^{s\mu_Xt}$. Floating-point values give $\lambda_\varepsilon/\mu_X<0.35$ at $\varepsilon=0.1,0.3,0.5,0.7,0.9$, so $s\mu_X>2\lambda_\varepsilon$ for every $s\ge1$. This is also why Corollary E is weak in content.

## Evidence, assurance and limitations

- **Analytic proofs.** Theorems A to D, Corollary E and Theorem F, and the lemmas they rest on, are proved in the paper. No proof depends on floating-point output.
- **Computations, which check steps and are not the proof.**
  - `identities/symcheck.py` makes 60 exact symbolic checks (SymPy) of identities and constants that the proofs use: Liouville's identity and $\Delta\phi_\varepsilon=e^{-2\phi_\varepsilon}$; the spherical coordinates, the points $q$ and $\pm m$, the angle $d_\varepsilon$ and the chordal formula of Lemma 3.1; the steps of Theorem B; the algebraic identities and the bookkeeping of constants in the nonlinear coercivity estimate; and the rational constants $\tfrac34$, $\tfrac{15}4$, $\tfrac83$, $\tfrac7{15}$, $\tfrac23$, $\tfrac{11}3$. Eight control checks confirm that the same procedures reject deliberately altered identities.
  - `float/float_illus.py` computes floating-point illustrations (NumPy, SciPy) at $\varepsilon=0.1,0.3,0.5,0.7,0.9$: the integrals of Theorem B, the eigenvalues $\mu_1,\mu_2,\mu^o_1,\mu^o_2$ of the hemisphere problems, and $\lambda_\varepsilon$. They give $\lambda_\varepsilon\approx0.068$, $0.121$, $0.147$, $0.161$, $0.17$. These are discretisations, not certified enclosures, and no proof uses them.
  - No check relies on assertions: `verify.sh` runs every script as `python -I -O` and refuses any script that contains an `assert` statement.
- **Trusted inputs.** The proofs use the following results of others, named as in the paper.
  - Liouville's representation of solutions of $\Delta\phi=e^{-2\phi}$ through a developing map (Liouville 1853; Chou and Wan 1994, Theorem 1).
  - The spectrum of the Laplacian of the round sphere, and the Gegenbauer polynomials (NIST Digital Library of Mathematical Functions, §18.3) for the spectrum at $\varepsilon=0$.
  - Onofri's inequality (Onofri 1982), in the form of Dolbeault, Esteban and Jankowiak (2017), equation (3).
  - The energy–Casimir method (Holm, Marsden, Ratiu and Weinstein 1985; Holm, Marsden and Ratiu 1986), with the functional and the distance of LLZ, §7.3; and from LLZ the Hamiltonian form (7.6) of the linearised equations.
  - Friedrichs' lemma (Friedrichs 1944) and the commutator estimates of Kato and Ponce (1988).
  - Standard analysis: Rellich compactness, trace theorems and the min-max principle.

  Local well-posedness on the non-decaying background is proved in the paper; Schmidt (1988) and Secchi (1993) are cited as the known local theory for ideal MHD. The results on maps of degree two, on the Aharonov–Bohm problem with two poles and on $\mathbb Z/2$ eigenfunctions are cited for attribution: the paper keeps self-contained proofs of what it uses. The spectral results of LLZ for $\varepsilon>0$ are not used.
- **Scope.** Planar incompressible ideal MHD on $\mathbb T_{4\pi}\times\mathbb R$, for perturbations in class $\mathcal S$. Resistive effects are outside the model.
- **Not claimed.** Strict nonlinear instability, which alternative of Theorem D occurs, that the islands merge, the existence of the weak solutions of Theorem F, and values of $\lambda_\varepsilon$, $\theta_0$, $C_0$ or $\delta_0$ (listed above).
- **Review.** AI-assisted adversarial review in two rounds on 24 December 2026. Round 1 raised 21 findings; round 2 raised 17 issues alongside 19 checks that found nothing. None was judged fatal, and all were addressed or disclosed. Attribution and notation changes made after round 2 were not reviewed again; no statement of a result and no proof changed. Internally checked; not peer reviewed; not formally verified. The record is in `REPORT.md`.
- **Replay.** The release package was replayed once from a fresh extraction with `./verify.sh full`: it printed `OVERALL verify: PASS (7 of 7 runs match)`, and apart from the timing lines every output was byte-identical to its reference. The command took 98.4 s of wall time while other jobs were running (CPython 3.13.5 with SymPy 1.14.0, mpmath 1.3.0, NumPy 2.4.4 and SciPy 1.17.1, on macOS, Apple M2; `REPLAY_RECEIPT.md`). On the same machine when it was not busy, the producer's replays took about 18 s for `./verify.sh quick` (2 runs) and about one minute for `./verify.sh full` (7 runs; 56 s and 61 s in two recorded replays). The research CI of the repository runs `./verify.sh quick` on Linux at every push to main and passed on the release commit. These are replays by the producer, not an independent reproduction. A replay shows that the shipped scripts reproduce the shipped outputs; what each check tests is seen by reading the scripts.
- **How outputs are compared.** `verify_compare.py` compares each output with the reference in `identities/expected/` or `float/expected/`.
  - Exit statuses must match.
  - The symbolic run must print no line ending with FAIL, and its last line must be `OVERALL symcheck: PASS (...)`.
  - Once every number is masked, an output must have the same lines as its reference, in the same order, so every verdict, label and key is identical. A line of the exact form `TIME <words> <seconds> s` records a running time and is ignored.
  - In the floating-point runs, which no proof uses, a decimal printed immediately after `= ` is a computed value and may differ from the reference by one unit in the last printed digit or by a relative $10^{-3}$. The scripts never print a parameter, a count or a threshold after `= `.
  - Every other number must be textually identical: integers, fractions, decimals in labels, parameters, counts, thresholds and inequalities, and every number of the symbolic run. For example, `lambda/mu_X < 0.40` in place of `lambda/mu_X < 0.35` is a mismatch.
  - A number that does not parse never matches.

  Before the runs, a self-test checks these rules on 22 synthetic cases; a weakened threshold, a changed constant, a changed parameter, a changed count and a changed verdict are among them, and none may pass. `verify.sh` stops if the self-test fails. The package also records negative controls in `replay/`: a copy with a weakened threshold in `float_illus.py`, and a copy with a changed constant in `symcheck.py`, were replayed and did not match; and six changes to a copy of the outputs (a verdict, a threshold, a missing output, an exit status, a parameter, and a computed value moved by a relative $5\times10^{-3}$) were each reported as a mismatch, while a computed value moved by a relative $2\times10^{-4}$ was accepted, as it should be.

## Relationship to earlier work

Fadeev, Kvabtskhava and Komarov (1965) observed that the Kelvin–Stuart profiles give static equilibria of ideal MHD. Finn and Kaw (1977) predicted the coalescence of neighbouring islands, which was studied by Pritchett and Wu (1979), Biskamp and Welter (1980) and Bondeson (1983). LLZ gave a rigorous Hamiltonian treatment of the family, stated the linear coalescence instability and proved nonlinear orbital stability under perturbations with the period of the chain; the energy–Casimir functional and the distance used here are theirs, and the method goes back to Holm, Marsden, Ratiu and Weinstein. The companion release proves the linear instability for $0<\varepsilon<1$ under every longer period and under modulational perturbations, and the spectral stability of the Harris sheet.

The geometry is classical. The developing map is an instance of Liouville's representation. On two periods of the chain it is a holomorphic map of degree two from the sphere to itself, and the count of Theorem A on all potentials follows from the index and nullity results for such maps (Montiel and Ros; Ejiri and Kotani; Kotani; as stated in Karpukhin, *Invent. Math.* 223 (2021), Propositions 3.15, 3.17 and 3.18), with the kernel also in del Pino, Esposito and Musso (2012) and Karpukhin and Zhu (2022). The antiperiodic problem is the Laplacian on $\mathbb Z/2$ eigenfunctions of Taubes and Wu and of Chen and He, and the Aharonov–Bohm problem with two poles, whose spectrum for antipodal poles was computed by Helffer, Hoffmann-Ostenhof and Terracini (2010) and whose lowest eigenvalues are compared with the antipodal values in two recent preprints (Michetti, Provenzano and Savo; Chen and Yang). The paper's contribution on this side is the application to the islands and what follows from it in class $\mathcal S$. No priority is claimed.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Plasma physicists working on magnetic islands and coalescence | A proved statement in the symmetric coalescence setting: exactly one growing mode, and an exit-or-breakdown alternative for the nonlinear equations | Ideal incompressible planar MHD; it is not proved that the islands merge, and which alternative occurs is open; no growth rate is certified |
| Analysts working on nonlinear instability of fluid and plasma equilibria | A route from one growing mode to a nonlinear alternative that uses an energy–Casimir functional and smoothed adjoint functionals, with no semigroup bound | The result is an alternative, not strict nonlinear instability; the constants are not computed |
| Readers and users of LLZ | The index of the energy form by parity, the sign of the Casimir derivative along the family, and a nonlinear statement in the coalescence sector that uses their functional | The count on all potentials is theirs (§7.2); Theorem F is conditional on hypotheses of the type of their Theorem 1.6 |
| Geometers working on $\mathbb Z/2$ eigenfunctions and Aharonov–Bohm spectra | An application of the two-point hemisphere problems to a stability question in MHD | The hemisphere reduction and the monotonicity are known (Chen and He; Taubes and Wu); only their use for the islands is added |

## Why the problem matters

The coalescence of magnetic islands has been studied in plasma physics since the 1970s, and the Kelvin–Stuart (Fadeev) family is an exact model of an island chain. The linear theory is now rigorous: LLZ's framework, and the companion release for every longer period. A linear growing mode does not by itself say what the nonlinear equations do, and for ideal MHD near a background that does not decay the usual arguments do not apply. The release shows how far the conserved quantities of the problem reach. In the symmetric class there is exactly one growing mode, and a solution started along it cannot stay both smooth and close to the islands for longer than a time of order $\ln(1/\delta)$. It also isolates what is missing for strict nonlinear instability: control of smoothness up to that time.

## How to inspect or reproduce the recorded checks

Download `ks-islands-sphere-release.zip` and `RELEASE-SHA256SUMS` from the Zenodo record ([10.5281/zenodo.25617094](https://doi.org/10.5281/zenodo.25617094)) or the GitHub release, and extract into a fresh directory:

```sh
shasum -a 256 ks-islands-sphere-release.zip
mkdir ks-islands-sphere
unzip -q ks-islands-sphere-release.zip -d ks-islands-sphere
cd ks-islands-sphere
shasum -a 256 -c SHA256SUMS
python3.13 -m pip install -r requirements.txt
PYTHON=python3.13 ./verify.sh quick
PYTHON=python3.13 ./verify.sh full
```

Compare the digest of the ZIP with its line in `RELEASE-SHA256SUMS`. `requirements.txt` pins SymPy 1.14.0, mpmath 1.3.0, NumPy 2.4.4 and SciPy 1.17.1 (tested with CPython 3.13.5 on macOS and CPython 3.13.18 on Linux). `verify.sh` copies the scripts to a new work folder, runs each single-threaded as `python -I -O`, at most two at a time, and compares every output with its reference under the rules above; it exits 0 only when every run matches. `./verify.sh quick` replays the symbolic checks and the floating-point illustration at $\varepsilon=0.5$, and prints `OVERALL verify: PASS (2 of 2 runs match)`. `./verify.sh full` adds $\varepsilon=0.1,0.3,0.7,0.9$ and a second grid at $\varepsilon=0.9$, and prints `OVERALL verify: PASS (7 of 7 runs match)`. `CLAIM_BINDING.md` maps each claim that a program checks to its run and output lines, and `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Existence of the smooth solutions of Theorem D up to the time $T_\delta$, for instance through an $H^s$ bound along the growing solution. This would give strict nonlinear instability in $L^2$.
- Which alternative of Theorem D occurs.
- A computable lower bound for the coercivity constant, a rate in the smoothing lemma, and a certified lower bound for $\lambda_\varepsilon$, which together would make $\theta_0$ explicit.
- Perturbations outside class $\mathcal S$, where the translation modes enter the kernel and the second negative direction appears, and the other periods and Bloch phases treated linearly in the companion release.
- A specialist check of the analytic steps, and a formal verification of the argument.

## What is in the evidence package

- `paper/ks-islands-sphere.pdf` and `paper/ks-islands-sphere.tex`: the 27-page paper and its source (bibliography embedded).
- `identities/`: `symcheck.py` (SymPy: 60 exact checks of identities and constants, and 8 controls) and its reference output.
- `float/`: `float_illus.py`, the floating-point illustrations, which are not part of any proof, and their reference outputs.
- `verify.sh`, `verify_runs.txt` and `verify_compare.py`: the replay and the comparison.
- `replay/`: the producer's receipts for a quick and a full replay, two negative controls and the controls of the comparison.
- `REPORT.md`, `CLAIM_BINDING.md`, `PRIOR_ART_SEARCH.md`, `PRIOR_ART_QUERY_LOG.tsv`, `RESEARCH_GATES.json`, `AI_INDEX.md`, `ENVIRONMENT.md`: the claims, checked values, run times, review history and limitations; claims mapped to runs and output lines; the dated literature searches and their query log; the machine-readable research record, including the re-screen before release; a guide for automated readers; and the tested environment.
- `README.md`, `REPLAY_RECEIPT.md`, `requirements.txt`, `CITATION.cff`, `.zenodo.json`, `.github/workflows/verify.yml`, `SHA256SUMS`, `LICENSE-TEXT`, `LICENSE-CODE`, `licences/`: release records, the pinned dependencies, the research CI and the licences (text, data and reference outputs CC0-1.0; code MIT; the fonts embedded in the PDF keep their own licences).
