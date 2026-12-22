## Summary

**The question.** The Ricker model $x_{n+1}=x_n\exp(\alpha-x_n)$ is a standard description of a population that breeds once per generation: $x_n$ is the scaled population and $\alpha>0$ its growth rate. In 1976 [Levin and May](https://doi.org/10.1016/0040-5809%2876%2990043-5) asked what happens when crowding acts with a delay of $d$ generations, $x_{n+1}=x_n\exp(\alpha-x_{n-d})$. They conjectured that whenever small disturbances of the steady level $x=\alpha$ die out, every positive population settles to that level. [Bartha, Garab and Krisztin](https://doi.org/10.1080/10236198.2013.804916) proved this for a delay of one generation in 2013.

**The answer for a delay of two generations.** Small disturbances die out exactly when $0<\alpha\le\alpha^*=(\sqrt5-1)/2\approx0.618$, the reciprocal of the golden ratio. The paper proves that for every such $\alpha$, every population with three positive starting values settles to the steady level, including at the borderline value $\alpha^*$ itself, where settling is very slow. Beyond $\alpha^*$ the steady level is unstable, so the range is sharp. Published proofs had reached $\alpha<5/9\approx0.556$.

**How it is proved.** A short hand argument traps every population history, on a logarithmic scale, in one fixed box. For growth rates from $1/3$ up to $\alpha^*$, one explicit formula of degree four is then shown to decrease at every step inside that box, which forces every history to settle. That inequality is checked by a computer in exact rational arithmetic, with no rounding, and checked again by a second, differently written program. Growth rates up to $1/3$ are handled by hand.

**What is not claimed.** Delays of three or more generations are not addressed. At $\alpha^*$ convergence is proved without a rate. Above $\alpha^*$ only instability of the steady level is claimed. The proof is computer-assisted and was produced with AI assistance; it was checked internally and has not been peer reviewed or formalised in a proof assistant. No priority claim is made: related unpublished work is described below.

## Summary for specialists

Let $\alpha^*=2\cos(2\pi/5)=(\sqrt5-1)/2$ and consider

$$
x_{n+1}=x_n\exp(\alpha-x_{n-2})
$$

with positive initial values $(x_{-2},x_{-1},x_0)\in(0,\infty)^3$.

- **Theorem 1.1.** For every $0<\alpha\le\alpha^*$ and every positive initial triple, $x_n\to\alpha$, and the fixed point $(\alpha,\alpha,\alpha)$ of the associated three-dimensional map is Lyapunov stable in the positive octant. For $\alpha>\alpha^*$ it is unstable. So the equilibrium is globally asymptotically stable on $(0,\infty)^3$ exactly for $\alpha\in(0,\alpha^*]$.
- **The endpoint.** At $\alpha^*$ the linearisation has eigenvalues $e^{\pm i\pi/5}$ and $-\alpha^*$: a Neimark–Sacker point at which the linearisation is neutral. It is included in the theorem.
- **Explicit neighbourhood.** For $1/3\le\alpha\le\alpha^*$, if $\delta=\max_j|\log(x_j/\alpha)|\le10^{-3}$ over $j=-2,-1,0$, then in logarithmic coordinates $X_n=(y_{n-2},y_{n-1},y_n)$ satisfies $\|X_n\|_\infty^4\le 11000\,\delta^2$ for every $n\ge0$ (Proposition 3.3).
- **Supplementary.** The first Lyapunov coefficient at $\alpha^*$ is $(3\alpha^*-8)/44<0$ (Proposition 8.1, not used in the proof), which explains the slow decay seen numerically at the endpoint.

The newly covered range is $5/9\le\alpha\le\alpha^*$.

## Technical account

**Logarithmic coordinates and an absorbing box.** With $y_n=\log(x_n/\alpha)$ the map becomes $F_\alpha(u,v,w)=(v,\,w,\,w-\alpha(e^u-1))$. For $1/3\le\alpha\le\alpha^*$ an elementary barrier argument shows that every orbit either converges to $0$ or eventually stays in the box $\mathcal B=[-7/5,3/4]^3$ (Lemma 2.2). The box need not be mapped into itself.

**One Lyapunov polynomial for the whole parameter range.** Write $h=(\alpha^*-\alpha)/(\alpha^*-1/3)\in[0,1]$ and $S=u^2+v^2+w^2$. An explicit quartic $V_h$, linear in $h$ and with coefficients in $\mathbb Q(\alpha^*)$, satisfies

$$
V_h(X)-V_h(F_\alpha(X))\ge\tfrac{1}{1000}\,(S^2+hS)
$$

for all $X\in\mathcal B$ and $0\le h\le1$, where $S=S(X)$ (Lemma 3.1). Summing this inequality gives convergence (Proposition 3.2) and Lyapunov stability with the explicit neighbourhood above (Proposition 3.3). At $h=0$ the quadratic and cubic parts of $V_h$ are designed so that the second- and third-order terms of the decrease are exactly $\tfrac{57}{1000}T^2$ and $0$, where $T=u-(1+\alpha^*)v+w$ vanishes on the neutral plane (identity 4.2). The decrease along the neutral directions is therefore quartic, which is what the margin $S^2/1000$ requires.

**A finite certificate.** Every point of the box is $rD$ with $0\le r\le1$ and $D$ on a face. The decrease, minus the margin, is replaced by its Taylor polynomial through degree 24, with a proved remainder bound $r^4/50000$ (Lemma 5.1). The resulting polynomial is expanded in the Bernstein basis in $(h,r)$ and then in the two free face coordinates. Twelve coefficient polynomials are identically nonnegative by identity 4.2; the other 816 are certified by strictly positive Bernstein coefficients on 2,750 rectangles produced by de Casteljau subdivision, of maximum depth 12 (Proposition 5.2). All arithmetic is exact over $\mathbb Q$, with $\alpha^*$ handled symbolically.

**Small parameters and sharpness.** For $0<\alpha\le1/3$ a hand argument gives convergence (Proposition 6.1). Linear stability below $\alpha^*$ and instability above it, by an invariant cone, are proved in Proposition 6.2.

**What is new here.** The theorem on $[5/9,\alpha^*]$, the endpoint included, and the method: a single polynomial Lyapunov function, uniform in the parameter, on an explicit absorbing box, certified by Bernstein expansion, with no centre-manifold reduction and no enclosure of the global dynamics.

## Evidence, assurance and limitations

The five programs in `verify/`:

- **Exact certificate:** `verify.py` (standard library only) checks the box inequalities, the Taylor bound, identity 4.2 and all 816 Bernstein grids (2,750 leaves).
- **Second program:** `crosscheck.py` (python-flint 0.9.0) reproduces the certificate with a different polynomial encoding and a projective positivity test.
- **Table check:** `compare.py` confirms that the coefficient table printed in the paper equals both programs’ polynomial in all 1,402 nonzero terms.
- **Controls:** `controls.py` confirms that six deliberately broken inputs are rejected with the right diagnostic.
- **Identity:** `radial.py` checks the sign of the first Lyapunov coefficient (Proposition 8.1, supplementary).

- **Release replay.** `bash verify/verify.sh full` was replayed once from a fresh extraction of the frozen package (CPython 3.14.7, python-flint 0.9.0, one thread): all five outputs were identical to the recorded ones, in about 4 seconds and 36 MB. Research CI on Linux runs the three standard-library programs for the release commit.
- **Internal review.** The argument and code were reviewed adversarially by a separate AI model, which re-derived identity 4.2, the coefficient bound and the Taylor tail, replayed the programs and judged the proof correct with two fixable gaps (a missing quantifier in the stability statement and incomplete attribution of earlier bounds). Both were fixed, and the rewritten passages were checked again. This is not peer review.
- **Shared reduction.** The two implementations share the mathematical reduction of Section 5 and were prepared in the same investigation. They guard against programming errors, not against an error in that reduction, which is a written proof and has to be read.
- **Illustrations.** Floating-point scripts sample the decrease inequality at 200,000 points, recompute the stability thresholds and follow two orbits at $\alpha^*$ for two million steps. They are not part of the proof.
- **Assurance.** Computer-assisted proof; AI-assisted; internally checked; not peer reviewed; not formalised in a proof assistant; no independent human reproduction.

## Relationship to earlier work

The question is due to [Levin and May](https://doi.org/10.1016/0040-5809%2876%2990043-5); the paper follows the formulation of [Bartha, Garab and Krisztin](https://doi.org/10.1080/10236198.2013.804916), whose Theorem 1.1 settles delay one, critical value included, by a normal-form neighbourhood and a rigorous computer enclosure of the global dynamics. Garab's 2014 thesis records delay two and higher as open. For delay two, earlier global-stability results reached $\alpha\le1/3$ ([Kocić and Ladas](https://doi.org/10.1090/S0002-9939-1992-1100657-1), as recorded by Liz, Tkachenko and Trofimchuk), $\alpha\le1/2$ ([Liz, Tkachenko and Trofimchuk](https://doi.org/10.1016/j.mbs.2005.03.016)) and $\alpha<5/9$ ([Tkachenko and Trofimchuk](https://doi.org/10.1016/j.jmaa.2005.09.052), as stated by Bartha, Garab and Krisztin).

[Dudás and Krisztin](https://doi.org/10.1088/1361-6544/abcd05) proved global stability for the delayed logistic map with delay two, extending [Dudás's](https://doi.org/10.1080/10236198.2018.1563600) delay-one logistic result, by an explicit centre-manifold neighbourhood and graph-based rigorous numerics; they discuss extending that method to the delay-two Ricker map. J. Dudás also announced results on exactly this Ricker case in talk abstracts at the Szeged CSM conferences of 2016 and 2018. Those abstracts give no detailed proof, and to our knowledge no proof for the delay-two Ricker map has been published. This release makes no claim of priority. The Bernstein-basis positivity test is classical ([Farouki](https://doi.org/10.1016/j.cagd.2012.03.001)); the normal-form formula used in the supplementary Section 8 is standard ([Kuznetsov](https://doi.org/10.1007/978-1-4757-3978-7)). No other Evidence Press release concerns this model.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Dynamical systems | A sharp global-stability theorem for the delay-two Ricker map, and a certificate method without centre-manifold reduction | Delay two only; computer-assisted; not refereed |
| Ecology | Confirms, for a two-generation delay, that the delayed Ricker model has no other attractor while the steady level is locally stable | At the threshold convergence can be extremely slow; the model is idealised |
| Proof checking | A compact exact certificate (about 4 seconds) suited to formalisation in a proof assistant | The Taylor-remainder reduction is a written argument, not yet formalised |
| Levin–May experts | A candidate proof of the delay-two case to check against their own methods | Related unpublished work exists; no priority claim |

## Why the problem matters

Delayed density dependence is a basic mechanism in population models, and the Levin–May conjecture asks whether the simplest such model has any behaviour beyond what its linearisation predicts. A positive answer means that, up to the threshold, no hidden cycles or chaotic sets compete with the steady level. Delay one was settled in 2013 with heavy rigorous computation; delay two adds a dimension and a neutral pair of eigenvalues at the threshold, which is why the published bounds had stopped well short of it. A proof that reaches the sharp threshold with a small exact certificate also suggests a route for longer delays.

## How to inspect or reproduce the recorded checks

Download `levin-may-delay-two-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 levin-may-delay-two-release.zip
mkdir levin-may-delay-two
unzip -q levin-may-delay-two-release.zip -d levin-may-delay-two
cd levin-may-delay-two
shasum -a 256 -c SHA256SUMS
bash verify/verify.sh quick
bash verify/verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. By default the script runs every program through `uv` with CPython 3.14, python-flint 0.9.0 and mpmath 1.3.0; set `PYTHON` to use another interpreter (any CPython from 3.10 runs the quick mode, which needs only the standard library). Each mode ends with `PASS. All quick checks reproduced their expected output.` or the same line for `full`. A single negative control: `python3 -I -B -O verify/verify.py --fault above` must exit with status 1. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Delay three and beyond: look for a polynomial Lyapunov function on an absorbing box for $d=3$, where the threshold is $2\cos(3\pi/7)\approx0.445$.
- A formal proof: the certificate is small enough for a proof assistant, and the Taylor-remainder reduction is the part that most needs formal checking.
- A rate at the threshold: prove the $n^{-1/2}$ decay suggested by Proposition 8.1 and the numerical illustration.
- Other delayed maps with exponential nonlinearity, where the same certificate method may apply.

## What is in the evidence package

- `paper/levin-may-delay-two.pdf`, `.tex`, `refs.bib`, `.bbl` and `figures/`: the paper (14 pages), its source and Figure 1 with the script that draws it.
- `verify/`: the five verification programs, `verify.sh`, the expected outputs and `requirements.txt`.
- `illustrations/`: three floating-point scripts, not part of the proof.
- `CLAIM_BINDING.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: claims mapped to theorem numbers and programs, a guide for automated readers, and dated research records.
- `README.md`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSE.md`, `licences/`: release records and licences (text CC0-1.0, code MIT, fonts under their own licences).
