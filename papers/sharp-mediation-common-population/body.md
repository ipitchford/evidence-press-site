## Summary

**The picture.** Mediation analysis asks how much of a treatment's effect runs *through* an intermediate step, the mediator. Does a school programme prevent smoking partly by changing whether pupils intend to smoke? The effect that runs through intention is the *natural indirect effect*; the rest is the *natural direct effect*. Randomising the programme protects the comparison of the two arms, but not the comparison of pupils with and without intention. Something unmeasured, such as family smoking, may raise both intention and smoking, and then part of what looks like an indirect effect is confounding.

**The question.** Sensitivity bounds answer this. The analyst states how strong such a hidden factor could plausibly be, as caps on risk ratios, and the bounds give every value of the effect that is still compatible with the data and the caps. If a zero effect lies outside the bounds, confounding of that strength cannot explain the effect away. Widely used bounds of this kind are due to Ding and VanderWeele (2016), improved for a yes/no mediator by Sjölander and Waernbaum (2024), who asked whether their bounds were as tight as the data allow.

**What this release shows.** In a randomised trial the hidden factor has the same distribution in both arms. The published bounds treat each mediator group separately, so the worst cases they combine can quietly give the two arms different populations. This release computes the bounds that keep one population for both arms, under the same caps:

> **Theorem 2 (sharp bounds for any finite mediator).** For a mediator with K levels, the sharp range of the cross-world risk that defines the natural effects is given by a short formula: each level starts from two pairs of masses, and at most one level needs a single correction. Every value in the range is attainable, and nothing outside it is. This answers Sjölander and Waernbaum's question: their bounds are not sharp at given data.

> **Corollary 3 (when the classical bound is already exact).** A test from the mediator shares alone says when the simple Ding–VanderWeele lower bound is already sharp. For a yes/no mediator it almost never is, so the sharp formula should be used.

> **Theorems 4 and 6, Proposition 5 and Corollary 7 (the mediational E-value).** A popular shortcut, the mediational E-value of Smith and VanderWeele (2019), replaces a hard-to-judge ratio by a ratio of mediator probabilities, explicitly as an approximation. The paper gives its exact consequences for a given table, how far it can be off in the worst case, a sharp criterion for when it is safe across a class of studies, and exact thresholds when only one effect ratio is reported.

**What changes in an example.** With published aggregate counts from a school smoking-prevention study (Rijnhart et al., 2023), cap at 2 both the hidden factor's effect on the outcome and how its prevalence can differ between arms within a mediator group. The published upper limit is 23.4%, above the control risk of 22.4%, so it admits a zero direct effect. The sharp upper limit is 21.3% (exactly 473/5441 + 20/159), so it excludes one. The same counts also show the shortcut failing: two populations with no empty cells reproduce every reported count, one with no direct effect and one with no indirect effect, although the approximation rules both out at the stated caps.

**What is not claimed.** These are statements about identification at the reported proportions. They are not confidence intervals: they quantify no sampling error and include no cluster inference, although the programme was allocated to schools, four per arm, and only complete cases were analysed. Three changed outcome labels would reverse the direct-effect conclusion, so the example is an illustration of what the sharp calculation changes, not a finding about the programme. The bounds do not say which caps are plausible, and they cover hidden factors present before treatment, not confounders created by it.

## Summary for specialists

Randomised $A\in\{0,1\}$, mediator $M\in\{1,\dots,K\}$, binary $Y$, baseline $U$ with $U\perp A$; target $\theta=\mathbb P(Y_{1M_0}=1)$; zero direct effect means $\theta=p_{00}$, zero indirect effect $\theta=p_{11}$. Caps: $D,H$ on the treated-to-control and control-to-treated density ratios of $U$ within a mediator level, $G$ on the ratio of treated outcome risks across $U$ within a level; $B(s,G)=sG/(s+G-1)$.

- **Lemma 1 and Theorem 2.** With $d=1/D$, $h=1/H$, $v=(1-d)/(1-dh)$, level $i$ starts from the pairs $(a_iv,\,b_ihv)$ and $(a_id(1-hv),\,b_i(1-hv))$; with positive and negative excesses $P_i,N_i$ and their common total $T$, the correction $S_i=[P_i+N_i-T]_+$ is positive for at most one level. Per level, a linear programme with at most three risks and one anchor over these pairs, evaluated by a greedy fill at finitely many anchor values, gives $[\sum_iL_i,\sum_iU_i]$ as the identified set of $\theta$, in $O(K)$ arithmetic, with a constructive attaining law.
- **Corollary 3.** With only $D$ imposed, $G>1$ and interior risks, $\theta_{\rm obs}/B(D,G)$ is sharp if and only if $b_i+(1-2d)a_i\le T=\sum_j[b_j-da_j]_+$ for every level with $b_i\ge da_i$; for binary $M$ only on the knife edge $b_1+(1-2d)a_1=1-d$.
- **Section 6.** The same closure holds under strict positivity; specifying exact caps, or only one combined bounding factor, does not restore sharpness of the 2024 bounds.
- **Theorem 4 and Proposition 5.** For one capped mediator event (ratio $F$) and outcome cap $G$, the exact range follows from two anchors and a three-type coupling; the worst-case bias of the approximation is $G$ with one event capped, and the known odds-ratio inequality with both.
- **Theorem 6 and Corollary 7.** A sharp prevalence criterion for validity of the approximation across a class of studies, with a Bernstein certificate; exact cap thresholds when only one effect ratio is reported.
- **Theorem 8, Proposition 9, Theorems 10 and 11.** One latent law attains the pointwise survival envelope at all times; a dominated-kernel version for general mediators; sharp bounds with caps on individual mediator transitions, and joint event and transition caps under stated sufficient conditions.

## Technical account

![Two panels of line charts for the school smoking example, with the common cap on the hidden factor's risk ratios from 1 to 2.7 on the horizontal axis. Panel A, upper limit and direct null: three rising curves start together at about 17.6%. The published bound (purple) rises fastest and crosses the dashed control-risk line at 22.4% at a cap of about 1.86; the sharp bound with one direction capped (green) crosses it at about 2.22; the sharp bound with both directions capped (dashed brown) crosses it at about 2.51. A vertical grey line marks a cap of 2. Panel B, lower limit and indirect null: three falling curves cross the dashed treated-risk line at 14.8%, the published bound first at about 1.66, then the sharp one-direction bound at about 1.93 and the sharp both-direction bound at about 2.10.](/assets/figures/sharp-mediation-common-population-thresholds.png "Figure 2 of the paper. School example (published aggregate counts): bounds on the cross-world risk as the common cap grows. Panel A shows upper limits against the control risk (zero direct effect); panel B lower limits against the treated risk (zero indirect effect). Dots mark the smallest common cap at which each null enters the interval: in A 1.864 (published), 2.223 (sharp, one direction) and 2.509 (sharp, both directions); in B 1.656, 1.934 and 2.103. The two panels test different nulls, and the two directional limits need not describe one sensitivity model. These are identification calculations at the reported proportions, not estimates with sampling error.")

**Why the published bounds are loose.** Within each mediator group, the published bounds pick the worst-case distribution of the hidden factor separately. Each choice respects the caps, but the choices for different groups must add up to one population that is the same in both arms, and in general they do not. The paper works with pairs of masses: each pair records how much of one mediator level sits in a part of the hidden population in the control arm and in the treated arm. Because there is one population, every part must carry the same total mass in both arms. Lemma 1 shows that, after the natural starting pairs are chosen, the imbalance can be confined to at most one level, which then needs one explicit correction. The sharp range follows by pairing these masses, and a supply–demand argument (Gale's theorem) shows that the pairing can always be realised by an actual population.

**What an analyst gains.** Corollary 3 tells the analyst, from the observed mediator shares alone, whether the simple classical lower bound can be used as it stands. With many mediator levels and no dominant level it often can (at a cap of 2, a sufficient condition is that no mediator level holds more than half of the treated arm); for a yes/no mediator it is exact only on a knife edge. In the school example the programme arm has 89% of pupils in the no-intention group, so the test fails: at cap 2 the classical lower limit is 13.2% and the sharp one 14.6%.

**The mediational E-value.** The shortcut of Smith and VanderWeele caps how much the probability of one mediator *event* (for example, no intention to smoke) can vary with the hidden factor, rather than the harder-to-judge within-group ratio. The paper computes what that model actually allows. Which event is capped matters, and the paper's worst-case result (Proposition 5) shows how far the shortcut can be off. In the school example at caps of 1.6, the approximate interval for the cross-world risk is 15.1% to 20.4%, which excludes both null values. Yet two populations, each with every cell positive and both satisfying the caps, reproduce every reported count, one with no direct effect and one with no indirect effect. The paper notes that these witnesses have strong differences in intention between hidden types, the case the approximation's authors already flag as unprotected.

**More general settings.** The same pairing gives simultaneous bounds for a whole survival curve (one population attains the pointwise envelope at every time), a version for continuous or mixed mediators under a dominated kernel, and bounds when the analyst can instead cap how many people move between mediator levels.

**The offline calculator.** The package includes `mediation-calculator.html`, a single self-contained page that runs locally in a web browser with JavaScript. It makes no network requests and needs no installation. It computes the directional and event models and the movement restriction for aggregate counts: the school data are preloaded, and new tables can be pasted as one row per mediator category. It is a download in the evidence package, not part of this web page; its arithmetic and scripted control events were tested in Node.js, which does not certify rendering in every browser or with every assistive technology.

## Evidence, assurance and limitations

**Evidence.** Every theorem has a written proof in the 24-page paper, which opens with a plain-language summary, a status box, a claims table and a notation table, and ends with practical guidance, limitations and a plain-English summary. The package checks the formulas and every worked number:

- `mediation.py` and the analysis scripts compute every endpoint and threshold in exact rational arithmetic; `verify.py` regenerates the eight result files in a temporary copy and compares them byte for byte, and `verify.py --full` adds a separate vertex enumeration with linear programmes and dual checks, the calculator arithmetic in Node.js and scripted interface events.
- `independent/` holds a linear-programming oracle written from the model definition rather than from the formula. It reproduces the school endpoints to 1e-9 and never exceeds the formula on 160 random tables (worst discrepancy 9.15e-10). `independent/ext_rule.py` checks Corollary 3 against the exact formula on 3000 random tables in exact rational arithmetic.
- `checks/witness.py` verifies the two positive witness populations exactly; `prevalence.py` the Bernstein certificate of Theorem 6.

These checks support the proofs; random-table checks are evidence, not proofs.

At release the frozen package was replayed once from a fresh copy on one thread. All eight result files regenerated byte for byte, the full and independent checks reproduced their recorded outputs, and the rebuilt paper matched. Deliberately altered copies were rejected: changing one published school count (43 of 308 to 44 of 308) made `verify.py` fail, and misstating the knife-edge condition of Corollary 3 made `ext_rule.py` fail. GitHub CI on Linux reruns the quick and full replay and part of the independent checks and compares their output with the recorded files.

**Who checked what.** The mathematics, code and text were developed with substantial AI assistance. Internal checking was AI-assisted: five independent readings from different perspectives, an adversarial AI audit of the proofs of Theorem 2 and Corollary 3, and a second audit of Theorems 4 and 6, Proposition 5, Corollary 7 and the school witnesses. No counterexample or proof gap was found. The objections raised led to Lemma 1 being stated and proved, the binary case of Corollary 3 being stated as an equivalence, worst-case constructions being described as approached rather than attained when every cell must be positive, added prior work, and narrower claims about novelty. Several compactness and continuity steps are brief. The proofs are not formalised in a proof assistant. None of this is peer review.

**Limitations.**

- **Identification only.** All empirical statements concern the reported proportions. No sampling error is quantified and there is no cluster inference; several school verdicts turn on a few pupils or on margins of thousandths of a percentage point. A cluster bootstrap of the sharp endpoints would need counts by school, which are not published.
- **The common population holds in distribution.** Randomisation makes the hidden factor's distribution equal across arms in expectation. With four schools per arm and complete cases only, chance imbalance and selective missingness can break it in the analysed sample.
- **Published aggregate counts only.** The school example uses the four published cell counts and totals; no individual or school-level records were used.
- **Choice of caps.** The bounds do not say which caps are plausible; benchmarking against measured covariates is a separate task.
- **Scope.** Hidden factors present before treatment only; no confounder of mediator and outcome that the treatment itself changes. Binary outcomes and survival curves; general mediators only under a dominated kernel.
- **Packaging.** Under `python -O`, `verify.py` skips its comparison of the result files yet still reports a match, and `figure.py` fails under `python -I`. Run `verify.py` without `-O` (see the replay section). The deposit is immutable; the fix will come in a follow-up release.
- **Prior art.** The literature search was targeted, not systematic, and the paper claims no priority beyond the specific statements in its claims table.

## Relationship to earlier work

Natural direct and indirect effects were defined by Robins and Greenland (1992) and Pearl (2001). Sensitivity analysis for them includes the bias formulas of VanderWeele (2010), the framework of Imai, Keele and Yamamoto (2010) and the semiparametric approach of Tchetgen Tchetgen and Shpitser (2012). The risk-ratio bounds studied here are those of Ding and VanderWeele (2016), building on their assumption-free bounding factors (Ding and VanderWeele, 2016, *Epidemiology*) and the E-value of VanderWeele and Ding (2017); Sjölander and Waernbaum (2024) improved them for a yes/no mediator and posed the tightness question that Theorem 2 answers. The mediational E-value is that of Smith and VanderWeele (2019), and the AGReMA reporting guideline (Lee et al., 2021) lists mediational E-values among options for sensitivity reporting; the two-event inequality in Proposition 5 is known (Lee, 2011). Without any caps, natural effects are only partially identified, with nonparametric bounds by Sjölander (2009), Kaufman, Kaufman and MacLehose (2009) and Miles et al. (2017). That ignoring a requirement for the hidden model to reproduce the observed margins costs sharpness is known in other settings: for the E-value of a total effect (Sjölander, 2020) and for the marginal sensitivity model in inverse-propensity weighting (Dorn and Guo, 2023). What this paper adds is the analysis for mediation under the Ding–VanderWeele parameters. The paper also contrasts its approach with recent sharp-bound work under different sensitivity information (Frauen, Melnychuk and Feuerriegel, 2023; Ohnishi and Li, 2026) and uses the cholesterol trial table reproduced by Sjölander and Waernbaum from Cai et al. (2008) as an arithmetic benchmark only.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Epidemiologists and trialists running mediation analyses | Replace the published risk-ratio bounds by sharp ones from the same caps; check with Corollary 3 whether the simple bound is already exact; report the smallest caps at which each null enters | Identification only; add an uncertainty analysis suited to the design |
| Users of the mediational E-value | Know which mediator event is capped, how far the shortcut can be off, and when it is safe across a class of studies | A result about one sensitivity parameter does not justify substituting another |
| Methodologists in causal inference | A constructive sharp formula, a compatibility argument confined to one level, and extensions to survival and general mediators | Unrefereed candidate; baseline confounding only |
| Readers of mediation results | A plain example of why "explained away by confounding" depends on how the bounds are computed | The school example is an illustration, not a finding about the programme |

## Why the problem matters

Mediation analyses inform which parts of an intervention to keep, strengthen or drop, and reporting guidelines now ask for sensitivity analysis to unmeasured confounding of the mediator and the outcome. If the bounds used are wider than the data and the stated assumptions allow, analysts may conclude that a direct or indirect effect could be explained away when, under their own stated caps, it cannot. The sharp bounds cost no extra assumptions: they only enforce what randomisation already guarantees.

## How to inspect or reproduce the recorded checks

From the unpacked archive, with [uv](https://docs.astral.sh/uv/) installed (Node.js for the full mode):

```sh
shasum -a 256 -c SHA256SUMS
OMP_NUM_THREADS=1 uv run --no-project --python 3.12 python3 verify.py
OMP_NUM_THREADS=1 uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 python3 verify.py --full
uv run --no-project --python 3.12 python3 independent/ext_rule.py
```

Run `verify.py` with Python assertions enabled: no `-O`, and `PYTHONOPTIMIZE` unset. This matters. Under `python -O` this release's `verify.py` skips its comparison of the result files but still prints that all eight files matched, so a run with `-O` gives false assurance about the result files. A second packaging fault: `figure.py` fails under Python's isolated mode (`-I`), because it imports `examples.py` from its own folder; run it without `-I`. The archived deposit is immutable, so both faults stay in this version; the fix will come in a follow-up release. GitHub CI checks that assertions are enabled before it replays. Each mode takes under half a minute on a laptop with one thread; `independent/break2.py` (160 random tables against the oracle) takes about two minutes. `tectonic manuscript.tex` rebuilds the paper. To try the calculator, open `mediation-calculator.html` in a browser; README.md gives four short walk-throughs with the school data.

## The most valuable next projects

- An uncertainty analysis suited to cluster-randomised designs, such as a cluster bootstrap of the sharp endpoints, applied to a trial with counts by cluster.
- Elicitation or benchmarking of the caps D, H and G against measured covariates.
- Extension to confounders of mediator and outcome that the treatment itself affects.
- Specialist refereeing of the construction and the brief compactness and continuity steps.

## What is in the evidence package

| Path | Contents |
|---|---|
| `manuscript.pdf`, `manuscript.tex`, `results/thresholds.pdf` | The paper (24 pages), its source and Figure 2 |
| `mediation.py`, `examples.py`, `audit.py`, `factor.py`, `proxy.py`, `prevalence.py`, `movement.py`, `joint.py`, `crosscheck.py`, `figure.py` | Exact implementation of the bounds and every analysis in the paper |
| `checks/`, `independent/`, `verify.py` | Witness, vertex, calculator and interface checks; the independent linear-programming oracle; the replay driver |
| `mediation-calculator.html` | Offline calculator for aggregate counts (runs locally, no network access) |
| `data/tables.csv`, `results/` | Published aggregate counts; recorded results and check outputs |
| `README.md`, `AI_INDEX.md`, `REVIEW.md` | Guide, machine-oriented index of claims, and the objections raised in internal review with responses |
| `REPLAY_RECEIPT.md`, `RESEARCH_GATES.json`, `ENVIRONMENT.txt` | Release replay, literature and limitation records, environment |
| `CITATION.cff`, `.zenodo.json`, `LICENSE-TEXT`, `LICENSE-CODE` | Citation and archive metadata; CC0-1.0 for text, figures and data compilation, MIT for code |
