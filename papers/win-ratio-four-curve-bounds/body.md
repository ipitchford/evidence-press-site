## Summary

**The picture.** A win ratio compares a randomly chosen treated patient with a randomly chosen control patient. First
they are compared on survival to a fixed horizon: if either dies within it, whoever lives longer wins. If both are
alive at the horizon, the patient whose first nonfatal event (a relapse or a hospitalisation) came later wins. The win
ratio is the treated patient's chance of winning divided by the control patient's chance. Many cardiovascular and
oncology trials now report one.

Reviewers, guideline panels and meta-analysts often have only what the trial report printed: the overall-survival and
event-free-survival curves for each arm. Those four curves fix the survival comparison exactly. They do not say how
often patients who had an early event went on to survive the horizon, and that overlap decides the second comparison.

**The question.** Over every way of linking event times and death times within each arm that reproduces the four
curves, what are the smallest and largest win ratios? If the whole range lies on one side of one, the curves alone
settle the direction of the plug-in comparison, whatever the linkage.

**What this release shows.**

> **The four curves determine an exact interval of death-first win ratios, and the same two extreme linkages attain
> both ends at every horizon: early events assigned to the patients who die, or to the patients who survive.**

- **A worked example.** With four patients per arm, two control patients with nonfatal events, one of whom dies, and
  one treated patient with an event who survives, the curves are the same whichever control patient dies. Counting the
  16 pairs gives a ratio of $7/3$ if the patient with the earlier event dies and $4$ if the patient with the later
  event dies. The curves determine only the interval $[7/3,\,4]$.
- **The theorem and its credit.** The range comes from combining Arnold, Molchanov and Ziegel's extremal joint laws
  for ordered pairs of times with Mao's observation that the survivor comparison moves monotonically with the
  survivors' event-time distribution. What is new is the sharp interval for the clinical estimand, with ties and atoms,
  its joint attainment across arms and horizons, a sharp version when a trial also reports linked counts, and the
  consequences for Mao's published case studies.
- **Two trials re-examined.** On curves rebuilt from public patient records, the range lies above one at all four
  reported horizons of Mao's colon cancer example (at seven years it is $1.470$ to $1.478$) and at one and two years
  of the HF-ACTION heart-failure subgroup. At three and four years it straddles one (at four years $0.874$ to
  $2.010$).
- **Where the direction comes from.** Mao's own elementary bounds are much wider. Under his assumption of nonnegative
  association between the nonfatal event and death, the HF-ACTION range lies above one at every horizon, so there the
  direction comes from that assumption rather than from the curves.
- **Sampling.** In a nominal patient bootstrap the colon lower limits stay above one at each horizon taken separately
  ($1.143$, $1.056$, $1.175$, $1.174$), and none of the HF-ACTION directions is retained.
- **A note on WinKM.** The WinKM software takes a running maximum of the win and loss totals across horizons. That
  leaves them unchanged only when both are nondecreasing over the evaluation grid. In an example a ratio of $3$ is
  returned as $0.75$. On the published examples the effect is small (the largest change is $1.2664$ to $1.2835$) and
  no direction changes.

**What this does not change.** Mao's reconstructions and estimates stand as published; this release adds a
model-free range around them and a sampling layer. The WinKM observation concerns the pinned version of the software;
the change has not been offered upstream.

## Summary for specialists

Write $E$ for the time to death or first nonfatal event and $D$ for the time to death, so $E\le D$. In arm $a$
($0$ control, $1$ treatment) let $F_a$ and $G_a$ be their distribution functions, fix a horizon $\tau$, and use the
two-tier death-first rule with patients drawn independently from the two arms. The one quantity the four curves leave
open is

$$b_a(t)=\Pr(E_a\le t,\ D_a>\tau),\qquad 0\le t\le\tau,$$

bounded by $l_a(t)=[F_a(t)-G_a(\tau)]_+$ and $u_a(t)=\inf_{t\le s\le\tau}\{F_a(s)-G_a(s)\}$.

- **Theorem 1 (sharp death-first comparison).** Over all within-arm joint laws with these marginals, the survivor
  curves $(b_0,b_1)=(l_0,u_1)$ attain the smallest win probability and the largest loss probability together, and
  $(u_0,l_1)$ the reverse; every value in between is attained. The ratio range is sharp whenever its smallest loss probability is positive. The same laws work
  at every horizon, and the result gives the sharp range for an independent random comparison time.
- **Proposition 2 (linked counts).** Finitely many known values $b(s_j)=v_j$ give a sharp interval with an exact
  compatibility test and an explicit construction. In the colon trial one linked one-year count narrows
  $[1.576,\,1.721]$ to $[1.603,\,1.692]$.
- **Proposition 3 (band propagation).** Simultaneous confidence bands for the four curves carry through to the
  attainable win and loss probabilities; at these sample sizes every horizon straddles one.
- **Appendix A (stability).** Each endpoint of $W$ and $L$ moves by at most explicit multiples of the sup-norm errors
  in the curves, giving tolerances below which every reported classification is preserved.

## Technical account

**Proof idea.** For a single arm, the extremal joint laws of an ordered pair with given marginals (Arnold, Molchanov
and Ziegel, Theorem 6) give the smallest and largest values of $b(t)$ simultaneously for every $t$. The survivor
comparison is monotone in each arm's survivor event-time distribution (Mao 2025, Section 2.2), so choosing opposite
extremes in the two arms attains the smallest and largest win probabilities together. The ratio interval follows
because the two extremes move the numerator and denominator in compatible directions.

**Computation.** On a merged grid of curve jump times the bounds are finite sums. The calculator `code/winbounds.py`
uses exact rational arithmetic with the Python standard library and reports win and loss probabilities, ratios and net
benefit for both extremes.

**Data.** The colon (315 controls, 304 treated) and HF-ACTION (221 usual care, 205 exercise training) curves were
rebuilt as exact Kaplan–Meier curves from the patient records in Mao's `rmt` R package and checked against all 52
printed at-risk counts. A third trial, ESCORT-1st, uses curves digitised in the WinKM tutorial: the range is
$[1.357,\,1.615]$ at six months, $[1.171,\,2.178]$ at twelve and $[1.285,\,1.648]$ at eighteen.

**Comparison with Mao's bounds.** Table 2 of the paper sets the sharp range beside Mao's elementary pointwise bounds
(for example colon at two years $0.828$ to $2.525$, HF-ACTION at four years $0.699$ to $2.811$), the outer range under
his nonnegative-association condition (HF-ACTION at four years $1.031$ to $1.594$) and the nominal bootstrap limits.

## Evidence, assurance and limitations

- **Proofs and checks.** The general statements rest on written proofs. The checks confirm the exact instances and the
  trial computations: two independent exact calculations of the 24 analysis rows, 10,000 random arm-pair cases and
  32,400 matched worlds for Theorem 1, 11,272 landmark groups for Proposition 2, the four-patient example, explicit joint
  laws for ESCORT-1st, the Mao comparison and the 4,000-resample bootstrap. R audits call the pinned WinKM functions
  and reproduce the published estimates.
- **Replay.** Every check was rerun from a fresh copy before release; Python checks under `python -I -O` and the R
  audits exited cleanly, and four checks given an altered certificate failed as they should. GitHub CI on Linux reruns
  every Python check and the negative controls.
- **Assurance.** Internal AI-assisted review only: a Claude review panel covering five reviewer roles and a re-review
  of the revision, a Codex adversarial review of the original and a Codex audit of the new and rewritten proofs. These
  are AI-assisted checks, not human peer review; no independent reproduction or formal verification is claimed.
- **Limits.** The bounds hold for a two-tier death-first rule and for patients drawn independently from the two arms.
  Ranges computed from estimated curves are plug-in ranges. The bootstrap limits are nominal; their coverage for the
  identified range has not been established. The published HF-ACTION four-year IPCW value ($1.26$) was matched by none
  of the twelve tested grids and conventions, and how it was computed remains open. The sharp set given WinKM's
  additional event counts is open. This is an unrefereed candidate.

## Relationship to earlier work

The win ratio and generalised pairwise comparisons come from Pocock and colleagues (2012), Finkelstein and Schoenfeld
(1999) and Buyse (2010); Li and colleagues (2026) document its growing use. Mao (2025) showed how to approximate win
and loss probabilities from overall and event-free survival curves, gave elementary bounds, and implemented the method
in WinKM; Mao (2024) defined the estimand and its dependence on follow-up, and Mao (2026) gave a regression model for
win fractions. The extremal joint laws are Arnold, Molchanov and Ziegel's (2020), with a directional-transport view in
Nutz and Wang (2022). Curve reconstruction follows the tradition of Guyot and colleagues (2012). Inference for
partially identified and directionally differentiable parameters is discussed by Imbens and Manski (2004) and Fang and
Santos (2018). The trials are Moertel and colleagues (1990), O'Connor and colleagues (2009) and Luo and colleagues
(2021).

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Trial statisticians | Range of win ratios compatible with published curves | Two-tier rule only |
| Systematic reviewers | Whether a reported direction depends on linkage | Plug-in, nominal sampling |
| Software authors | Horizon-specific win and loss totals | Pinned WinKM version |

## Why the problem matters

Win ratios are increasingly the primary result of trials, and secondary users often see only the curves. When the
range from the curves lies on one side of one, the direction of the plug-in comparison does not depend on the unknown
linkage between events and deaths. When it straddles one, any reported direction rests on extra information or a
dependence assumption, and readers should know which.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and read `README.md`, then `manuscript.pdf`. The calculator needs only
Python 3.10 or later:

```
python code/winbounds.py data/raw_km.csv hfaction 4
```

To rerun every check from the package root (network needed once, for the WinKM inputs):

```
sh code/replay.sh
sh code/replay.sh --with-r
```

Each Python check exits with an error if a result differs from its stored certificate; the bootstrap takes a few
minutes. The `--with-r` run also needs R with dplyr, tidyr, purrr, tibble and survival.

## The most valuable next projects

1. **Count-constrained bounds.** The sharp range given WinKM's additional event counts.
2. **Valid sampling limits.** Coverage guarantees for the endpoints of the identified range.
3. **More tiers.** Extending the range to win ratios with three or more prioritised outcomes.
4. **A register.** Applying the calculator to published trials that report only curves.

## What is in the evidence package

The manuscript (`manuscript.pdf`, 12 pages, and `manuscript.tex` with `stability.tex` and `software-results.tex`; the
AI-use statement is the section "Data, code and authorship"), Figure 1 (`figure.pdf`), the calculator and checks in
`code/` (including the WinKM input fetcher, the R audits and `winkm_patch.R`), the curves, risk sets and per-patient
exits derived from `rmt` in `data/` with `PROVENANCE.md` and the ESCORT-1st protocol and audit, the certificates in
`certificates/`, `README.md`, `AI_INDEX.md` (claims and evidence map), `REVIEW_SUMMARY.md`, `RESEARCH_GATES.json`,
`REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `CITATION.cff`, `.zenodo.json`, `LICENSE.md`, `SHA256SUMS` and the CI
workflow. Text, figure and certificates are CC0-1.0, code CC0-1.0 or MIT, and the four `rmt`-derived data files
GPL-2.0-or-later. No WinKM files are included; the scripts download and check them.
