## Summary

**The situation.** Soon after a giant impact, Earth was surrounded by a disc of molten rock and hot vapour. The Moon formed from that disc. Lunar rocks contain roughly a tenth of the sodium found in Earth's mantle, and sodium evaporates easily. So where did it go?

**One idea.** A hot, hydrogen-rich gas may have blown away from the disc as a wind and taken sodium with it. The wind has its own fuel: hydrogen atoms release heat when they pair up into molecules. But sodium atoms are 23 times heavier than hydrogen atoms and, as a gas, have almost no heat of their own to give. They are passengers, and each one has to be lifted by the same hydrogen.

**The question.** Does a kilogram of this gas hold enough energy to leave Earth, and how much sodium can it take along? This can be answered by adding up the energy, without working out how the gas flows. If the total is too small, no wind is possible. If it is large enough, a wind is possible but not guaranteed.

**What this release shows.**

> **Without sodium, there is energy to spare.** Hydrogen-rich gas holds 1.7 to 3.7 times the energy it needs. This supports the central finding of Pahlevan, Youdin and Sossi, who proposed that such gas could leave the disc on its own heat.

> **With sodium, the budget is tight.** Those authors give eight worked cases with sodium in the gas. With their nine gases and their standard starting conditions, one case has enough energy and seven fall short.

| Launch distance from Earth's centre | Largest share of the disc's sodium that the gas can carry and still pass, at 3000 K |
|---|---|
| 2 Earth radii | 14–17% |
| 3 Earth radii | 45–47% |

**The answer depends on the starting conditions.** All eight cases pass if the gas starts at 3200 K instead of 3000 K, or if the disc holds twice as much hydrogen and carbon. Sodium compounds that turn into droplets also help, because they give up heat as they form: if the droplets stay in the wind, up to six of the seven cases recover one.

**What is not claimed.** The paper does not decide whether the real disc lost its sodium this way. It shows what such a wind can afford to carry under stated conditions, and that the outcome is settled late, in gas that is already cold and thin. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Consider a steady flow without external heating, launched from a circular orbit at radius $r_0$ with negligible speed relative to that orbit; gas and droplets share one speed. It needs a specific energy $\mathcal N=GM/2r_0$ to escape Earth alone; the Sun's tide lowers this slightly, to 15.21 MJ/kg at 2 Earth radii and 10.00 at 3. The most it can release is

$$\mathcal E=h_0-h_{\min}(b),$$

where $h_0$ is the launch enthalpy and $h_{\min}(b)$ is the lowest enthalpy at absolute zero of any mixture of the allowed substances with the same elements $b$. If $\mathcal E<\mathcal N$, the flow cannot escape (Proposition 1). The bound holds whatever the reaction rates, for a stated list of substances.

- **Sodium-free gas** has $\mathcal E/\mathcal N$ between 1.7 and 3.7.
- **The eight sodium-bearing cases** of arXiv:2603.05322 version 2, with nine gas species at 3000 K: one passes and seven fall short, by 0.3 to 2.6 MJ/kg.
- **Sodium limits** with nine gases and the Sun's tide: 0.174 and 0.138 of the disc's sodium at 2 Earth radii (oxygen levels IW−2 and IW−1), and 0.473 and 0.453 at 3.
- **More sodium gases**, such as NaOH and its dimer: six of the seven failing cases pass the energy test with the Sun's tide, and three with Earth alone.
- **Sodium condensates kept in the flow:** connected transonic winds return in six of the seven.
- **In every variant tested** the gas is still bound at 900 K. With all sodium condensates the seven cases remain 0.9 to 3.7 MJ/kg short at that point.

## Technical account

**How the budget is added up.** Temperature, oxygen level and the amounts of hydrogen, carbon and sodium fix the gas at launch. A small linear programme then finds the mixture of products with the least energy left in it. The difference is the most the gas can ever release.

**A useful comparison.** Pairing up hydrogen atoms releases 216 MJ per kilogram of hydrogen, far more than the 10 to 16 MJ per kilogram needed to leave. At the point where carbon chemistry would stop, sodium atoms make up 17–55% of the molecules in the eight cases, and they carry most of the weight in several of them. That is why the budget runs out.

**Why the earlier estimate is higher.** The published estimate summarises the cooling gas with one power law linking pressure and density. While hydrogen is pairing up, the gas stays warm, and a fit to that stretch looks generous. Once the pairing is finished the gas cools faster. Extending the early fit all the way to zero pressure credits the gas with heat it no longer has. The paper gives an exponent that carries the correct energy, so the simpler formulas can still be used.

**How the limits move.** The table shows the sodium limit, as a share of the disc's sodium, at the lower of the two oxygen levels (IW−2).

| Change from the standard case | At 2 Earth radii | At 3 Earth radii |
|---|---|---|
| None | 0.174 | 0.473 |
| 2800 K | 0.085 | 0.286 |
| 3200 K | 0.293 | 0.729 |
| Hydrogen and carbon halved | 0.115 | 0.294 |
| Hydrogen and carbon doubled | 0.259 | 0.760 |

**What cold chemistry can change.** Methane would release more heat, but the gas cools too quickly for it to form: less than one carbon atom in $10^{12}$ would be in methane when that reaction stops keeping up. Other sodium gases help more. Droplets help most. Any rescue happens below about 1000 K, far from the disc, where droplets would have to form, grow and keep up with the gas.

## Evidence, assurance and limitations

| Claim | Support |
|---|---|
| Too little energy means no escape | proof, under stated assumptions |
| Sodium-free gas passes; seven of eight cases fall short with nine gases | calculation; energy test written twice, separately |
| Sodium limits | calculation; sensitive to temperature and hydrogen |
| Droplets and extra gases can restore a wind | equilibrium models, not a prediction |
| Whether the real disc lost its sodium this way | not decided |

- **Passing is not proof of escape.** The test is necessary, not sufficient.
- **Rock vapour and iron are left out.** Rock vapour adds weight but also releases heat when it condenses, so its net effect could go either way.
- **The starting conditions are uncertain** by more than enough to reverse the result for individual cases.
- **The flow is idealised.** It is steady, with no heating from outside. For the four cases with published winds, the missing energy would be 1 to 3% of the power a 3000 K surface radiates. Whether such thin gas could absorb that heat is a separate question.
- **The droplet results assume the best case:** droplets form at once and travel with the gas.
- **It is not an estimate of how much sodium was lost.** The test limits what one parcel of gas can carry at one time.
- **Release replay.** The frozen package was replayed once from a fresh extraction. Every stored result and figure was reproduced byte for byte, and the program rejected a copy in which the energy needed to escape had been lowered. This is internal checking with AI assistance, not peer review.

## Relationship to earlier work

The paper tests the proposal of [Pahlevan, Youdin and Sossi](https://doi.org/10.1016/j.epsl.2026.120462). All numbers attributed to that work are from [arXiv:2603.05322 version 2](https://arxiv.org/abs/2603.05322v2). Two of its main points stand in this test: hydrogen-rich gas can leave on its own heat, and gas launched farther out can carry more sodium. Its authors also noted that sodium may condense and that droplets can travel with the gas. What differs is the amount of sodium: where they give an onset value, the limit here is lower by a factor of 1.3 to 1.4.

Earlier assessments by [Nakajima and Stevenson](https://doi.org/10.1016/j.epsl.2018.01.026) and by [Pahlevan, Karato and Fegley](https://doi.org/10.1016/j.epsl.2016.04.015) found escape inefficient for water-rich vapour, a different starting point. [Strusberg, Sari and Fuller](https://doi.org/10.3847/2041-8213/aeb001) study winds driven by the same kind of stored energy in stars. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Researchers modelling the disc that formed the Moon | Check whether a gas has enough energy before building a wind model; read sodium limits from a table | The bound is only as complete as the list of substances |
| Modellers of winds driven by stored chemical energy | Choose an exponent that carries the correct energy | The worked cases are for one disc around one planet |
| Readers interested in why the Moon is poor in sodium | A clear account of what one proposed explanation can and cannot afford | The question remains open |

## Why the problem matters

The Moon's shortage of sodium and other easily evaporated elements is one of the clues to how it formed. Several explanations are possible, and each has to obey the conservation of energy. A budget of this kind is quick to calculate and does not depend on the details of the flow, so it shows where detailed work is worth doing. Here it points to the cold end of the wind: the chemistry of sodium below about 1000 K, and the fate of droplets.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub. With `uv` installed, run from the top folder:

```sh
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with pyyaml==6.0.3 python3 code/run_wind.py
```

This recomputes the stored results; it took about 40 seconds in the release replay. `README.md` shows how to find the sodium limit for other temperatures, distances and gas contents with one function call. `REPLAY_RECEIPT.md` records the release replay.

## The most valuable next projects

- Follow droplets of sodium compounds as they form and grow in the cooling gas, and find out whether they keep up with it.
- Add rock vapour and iron to the gas at launch.
- Work out whether the thin gas could absorb enough radiation from the disc to make up the shortfall.
- Repeat the budget for other easily evaporated elements, such as potassium and zinc.
- Follow a disc over time as it loses hydrogen while sodium evaporates.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (9 pages).
- `code/`: the energy test and wind calculation, the program that recomputes every number, and the figures.
- `results/`: all results, and a table of sodium limits for seven distances, five temperatures and two oxygen levels.
- `data/`: published thermochemical coefficients as distributed with Cantera, under the Cantera licence.
- `REVIEW.md`: objections considered and how each was handled; `AI_INDEX.md`: a guide for automated readers.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`, `CITATION.cff` and the licences (text, figures and results CC0-1.0; programs MIT; `data/` under the Cantera licence).
