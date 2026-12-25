## Summary

**The question.** In ordinary whole numbers one can always divide with a remainder smaller than the divisor, and repeating that step (Euclid's algorithm) finds greatest common divisors. Number theorists study larger number systems, the rings of integers of number fields, such as the numbers $a+b\sqrt{14}$ with $a,b$ whole. Such a ring is called *Euclidean* when some measure of size makes division with a smaller remainder always possible. Every Euclidean ring has unique factorisation into primes in the strong sense of being a principal ideal domain (PID), but the converse can fail, and deciding which rings are Euclidean is a classical problem.

**The classical answer, under a hypothesis.** In 1973 [Weinberger](https://doi.org/10.1090/pspum/024/0337902) proved that if the number field has infinitely many units (that is, it is neither the rationals nor imaginary quadratic), then its ring of integers is Euclidean exactly when it is a PID. [Lenstra](https://doi.org/10.1007/BF01389788) extended this in 1977 to rings of $S$-integers and found the smallest Euclidean size function, and in 1979 stated the analogue for Euclidean ideal classes. All of these results assumed generalized Riemann hypotheses: the Riemann hypothesis for the Dedekind zeta functions of certain Kummer fields $K(\zeta_n,W^{1/n})$.

**What this note does.** In December 2026 Alpöge, an anonymous collaborator and Claude released a Lean proof of the extended Riemann hypothesis (ERH) for the Dedekind zeta function of every number field. This note checks that the hypotheses used by Weinberger and Lenstra are exactly covered by that formal statement, proves from it the one analytic input that the literature takes from Cooke and Weinberger, and supplies a proof of Lenstra's Euclidean ideal class theorem. The three theorems therefore hold without any unproved hypothesis, relative to the Lean proof.

**What is not claimed.** The note claims no new idea and no priority. Its theorems are only as secure as the external Lean development, which was not rebuilt here, and the faithfulness of its statement to the classical ERH. Weinberger's 1973 paper and Cooke and Weinberger's 1975 paper were not read; the note does not depend on them. It is AI-assisted, internally checked, not peer reviewed, and its proofs are not formalised.

## Summary for specialists

Let $K$ be a number field, $S\supseteq S_\infty$ a set of places, $R_S$ the ring of $S$-integers and, for $\mathfrak p\notin S$, $n_{\mathfrak p}=1$ if $R_S^\times\to(R_S/\mathfrak p)^\times$ is surjective and $n_{\mathfrak p}=2$ otherwise. "ERH" below is the Lean statement `ExtendedRiemannHypothesis.Statement` (quoted in Section 2 of the note).

- **Theorem A** (Weinberger; Lenstra 9.1). Assume ERH. If $\#S\ge2$ and $R_S$ is a PID, then $R_S$ is Euclidean, with smallest Euclidean algorithm $\theta(x)=\sum_{\mathfrak p\notin S}\operatorname{ord}_{\mathfrak p}(x)\,n_{\mathfrak p}$. In particular, if $\mathcal O_K^\times$ is infinite, $\mathcal O_K$ is Euclidean if and only if it is a PID.
- **Theorem B** (Lenstra 2.2, for $S=S_\infty$). Assume ERH and $\mathcal O_K^\times$ infinite. A nonzero ideal $\mathfrak c$ is Euclidean if and only if $[\mathfrak c]$ generates $\mathrm{Cl}_K$; so $\mathcal O_K$ has a Euclidean ideal if and only if $\mathrm{Cl}_K$ is cyclic.
- **Theorem 1** (generalized Artin density). Assume ERH. For $W\subset K^\times$ finitely generated of rank $r\ge1$, $F/K$ finite Galois and $C$ a union of conjugacy classes, the primes $\mathfrak p$ with Frobenius in $C$ at which $W$ generates $(\mathcal O_K/\mathfrak p)^\times$ have natural density equal to Lenstra's $a$; for $F=K$, $C=\{\mathrm{id}\}$ the error is $O_{K,W}(x\log\log x/\log^2x)$.
- **Corollary 7.** With $\mathcal O_K^\times$ infinite: a UFD $\mathcal O_K$ is Euclidean (so the possible exceptional fields in Narkiewicz's theorem do not exist, as Grobner had already shown by another route); $\mathcal O_K[1/m]$ is Euclidean for every imaginary quadratic $K$ of class number one and every $m>1$; if $\mathrm{Cl}_K$ is cyclic, every generator class is Euclidean.

## Technical account

**The analytic input.** The Lean statement asserts, for every number field $F$, an entire function $Z$ equal to $(s-1)\zeta_F(s)$ for $\mathrm{Re}\,s>1$ whose zeros with $\mathrm{Re}\,s>0$ all lie on $\mathrm{Re}\,s=\tfrac12$; `NumberField.dedekindZeta` is Mathlib's sum over ideals, the classical Dedekind zeta function. The statement is quantified over every number field, so it applies to each Kummer field $L_n=K(\zeta_n,W^{1/n})$ and each compositum with a ray class field. These are Galois over $K$ but in general neither abelian nor Galois over $\mathbb Q$, nor totally real or CM. Only the Riemann hypothesis for Dedekind zeta functions is used; no Hecke or Artin $L$-function enters.

**Split primes in Kummer fields.** The Lagarias–Odlyzko effective prime ideal theorem for $L_n$ (Lemma 2), together with Hensel's discriminant bound (Lemma 3), gives Proposition 4: the number $\pi_1(x;L_n/K)$ of primes of $K$ that split completely in $L_n$ is $\mathrm{Li}(x)/[L_n:K]$ up to an error $O_{K,W}(x^{1/2}\log(nx))$.

**Hooley's argument over $K$.** Theorem 1 follows Hooley's four ranges of primes $\ell$. Small $\ell\le\frac16\log x$ are handled by inclusion–exclusion with Proposition 4. Medium $\ell$ up to $x^{1/2}/\log^2x$ use Proposition 4 again, for fields of degree up to about $x^{(r+1)/2}$. Large $\ell$ up to $x^{1/2}\log x$ use Brun–Titchmarsh. For very large $\ell$, a fixed element of $W$ of infinite order has small multiplicative order modulo each such $\mathfrak p$, so $\mathfrak p$ divides one of a few explicit nonzero integers of $K$, whose prime divisors are counted directly. Lenstra's Lemma (3.2) then passes from $F=K$, $C=\{\mathrm{id}\}$ to general $F$ and $C$, and Lenstra's unconditional Theorem (4.1) decides when $a\neq0$ (Remark 5). Remark 6 explains why a zero-free half-plane $\mathrm{Re}\,s>1-\delta$ would not suffice for this route: the medium range uses ERH for fields of degree up to about $x^{(r+1)/2}$.

**Theorems A and B.** Lenstra's proof of Theorem (9.1) uses the Riemann hypothesis only through Corollary (4.8) of the same paper, which Remark 5 now supplies; the rest is unconditional (Samuel's lower bound for the smallest algorithm, Hecke's theorem on primes in ray classes, and Lenstra's analysis of the case $\theta(c)=2$). The note also writes out the reduction from infinite $S$ to finite $S$. For Theorem B, Theorem 1 with $F$ the Hilbert class field gives positive density of primes in the class of $\mathfrak c$ at which the units are primitive, which is more than [Graves's](https://doi.org/10.1016/j.jnt.2012.12.016) unconditional criterion requires ($\gg x/\log^2x$ such primes).

## Evidence, assurance and limitations

- **The exact dependency.** Repository `github.com/AndrewVSutherland/alpoge-anon-claude`, commit `d4095ece07abc1a29b3b774a14932f72dc158b13`; statement `statements/ExtendedRiemannHypothesis.lean` (SHA-256 `babfb014…c477f`); proof `projects/14-l-function-zeros/src/Statements/ExtendedRiemannHypothesisProvedB.lean` (SHA-256 `15ecd741…aad8`); Lean v4.34.1, Mathlib `d13f23b7`. The full digests are in the package README. The edition's verification record reports that the proof passes its checks and uses only the standard axioms `propext`, `Classical.choice` and `Quot.sound`. **The Lean project was not rebuilt for this release.**
- **Statement fidelity.** The definition of `NumberField.dedekindZeta` and the quantifiers of the statement were checked against the classical ERH. Every hypothesis in the sources that were read (Lenstra 1977 and 1979, Graves 2013) is the Riemann hypothesis for a Dedekind zeta function of a number field, which the statement covers.
- **Sources not read.** Weinberger 1973 and Cooke–Weinberger 1975 were not read. Their hypotheses are recorded from Lenstra 1977, who states and uses them precisely, and from survey accounts. The note re-proves the only input it takes from them (Theorem 1) and does not claim the Cooke–Weinberger division-chain theorems.
- **Internal review.** The written proofs were reviewed adversarially by a separate AI model, which judged them correct with six minor, fixable gaps (an inclusion–exclusion error term, a denominator case, the reduction from infinite to finite $S$, a citation locator, an attribution and the notation of an error term). All six were fixed. This is not peer review.
- **The illustration is not evidence.** For $K=\mathbb Q(\sqrt{14})$ and the unit $15+4\sqrt{14}$, the script counts split primes $q\le2\cdot10^6$ at which the unit is a primitive root: 27,917 of 74,437 (0.375), none for $q\equiv\pm1\pmod 8$, because twice the unit is a square. It shows the kind of entanglement Lenstra's density accounts for.
- **Assurance.** AI-assisted; internally checked; not peer reviewed; proofs not formalised; no independent human reproduction.

## Relationship to earlier work

**Earlier public claim (note added 24 December 2026).** Pull request 988 in the GitHub repository tomato414941/truth-mines was public on 21 December 2026, a day and a half before this release. The search made for this release missed it. Its Lean theorems state that a ring of integers with infinitely many units is Euclidean exactly when it is a principal ideal domain; it was closed without merging the same day, on the ground that the results follow from published theorems once the extended Riemann hypothesis is supplied. It is not assessed here. This release also states Lenstra's $S$-integer version and the Euclidean ideal class theorem, which the pull request's theorems do not address. [Prove Weinberger's conjecture and classify all Euclidean number fields](https://github.com/tomato414941/truth-mines/pull/988).

The theorems are [Weinberger's](https://doi.org/10.1090/pspum/024/0337902) and [Lenstra's](https://doi.org/10.1007/BF01389788), under the hypotheses they stated; the analytic input is the generalized Artin conjecture of [Cooke and Weinberger](https://doi.org/10.1080/00927877508822057) and Lenstra, proved here by Hooley's method from the Lean statement. Unconditional results were previously known only for special families: [Harper and Murty](https://doi.org/10.4153/CJM-2004-004-5) (unit rank at least four, under Galois conditions), [Murty and Petersen](https://doi.org/10.1090/S0002-9939-2012-11327-9), Grobner (arXiv 2610.24900, totally real abelian fields of class number one, by another route) and [Blem](https://doi.org/10.5281/zenodo.23373238) (solvable fields of prime degree). [Harper](https://doi.org/10.4153/CJM-2004-003-9) proved $\mathbb Z[\sqrt{14}]$ Euclidean unconditionally. A dated sweep of 22 December 2026 (the Lean release itself, related Lean repositories, arXiv, Hexagon, Zenodo, GitHub, OpenAlex and the Evidence Press catalogue) found no earlier claim of the general theorem, although one had been posted on GitHub the day before (see the note above); a negative search of limited scope is not proof of novelty, and no priority is claimed. No other Evidence Press release concerns Euclidean rings.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Algebraic number theorists | Weinberger's and Lenstra's theorems, and the Artin density over number fields, usable without a hypothesis | Unconditional only relative to the Lean ERH proof |
| Specialists in Euclidean number fields | Settles which rings of integers with infinitely many units are Euclidean; rules out the possible exceptions in Narkiewicz's theorem (already excluded by Grobner by another route) | Says nothing about norm-Euclidean rings |
| Formalisation community | A worked case of reading a classical conditional literature against one formal statement | The deductions in this note are on paper, not in Lean |
| Researchers using GRH-conditional results | A template for checking whether a conditional theorem's hypothesis is covered | Each conditional theorem's hypothesis must be checked against the formal statement separately |

## Why the problem matters

Whether a ring of integers is Euclidean has been studied since the nineteenth century, and it is one of the first questions asked about a number field's arithmetic. Weinberger's theorem had for fifty years reduced it, for every field with infinitely many units, to the class number, but only under an unproved hypothesis, so specific rings such as $\mathbb Z[\sqrt{14}]$ needed separate unconditional proofs. A formal proof of the extended Riemann hypothesis changes the status of a large conditional literature at once; this note checks, for one classical family of results, that the published hypotheses are exactly what the formal statement provides.

## How to inspect or reproduce the recorded checks

Download `weinberger-release.zip` and `RELEASE-SHA256SUMS` from Zenodo or GitHub and extract into a fresh directory:

```sh
shasum -a 256 weinberger-release.zip
mkdir weinberger
unzip -q weinberger-release.zip -d weinberger
cd weinberger
shasum -a 256 -c SHA256SUMS
PYTHON=python3 bash verify/verify.sh full
```

Compare the first digest with the line in `RELEASE-SHA256SUMS`. The script needs only the Python standard library and ends with `PASS. All full checks reproduced their expected output.` It reproduces the numerical illustration of Section 6, which is not evidence for any theorem. To check the dependency, open the cited Lean repository at commit `d4095ece07abc1a29b3b774a14932f72dc158b13` and compare the two files' SHA-256 digests with those in the package README. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Formalise the deduction: state Theorem A in Lean and derive it from `ExtendedRiemannHypothesis.Statement`, which would remove the paper-proof layer.
- Rebuild the Lean ERH development independently at the cited commit and confirm its axiom report.
- Check the Cooke–Weinberger division-chain theorems against the same statement.
- Extend Theorem B to $S$-integers, which needs an $S$-integer version of Graves's criterion.

## What is in the evidence package

- `paper/weinberger.pdf`, `paper/weinberger.tex` and `paper/refs.bib`: the six-page note, its source and a machine-readable reference list.
- `verify/check.py`, `verify/verify.sh` and `verify/expected/`: the illustration, its runner and its recorded outputs.
- `CLAIM_BINDING.md`, `PRIOR_ART.md`, `AI_INDEX.md`, `RESEARCH_GATES.json`: claims mapped to hypotheses and proofs, the dated prior-art sweep, a guide for automated readers and dated research records.
- `README.md`, `ENVIRONMENT.md`, `REPLAY_RECEIPT.md`, `CITATION.cff`, `SHA256SUMS`, `LICENSE.md`, `licences/`: release records and licences (text CC0-1.0, code MIT, fonts under their own licences).
