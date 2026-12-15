## Summary

**How a planet's air is read from starlight.** When a planet passes in front of its star, a little starlight shines through the rim of the planet's atmosphere. Each gas there removes particular colours. By measuring which colours are missing, astronomers can work out what the atmosphere contains. To do that, a computer code has to know how strongly each gas absorbs each colour. It looks the numbers up in an *opacity table*: a stored list of absorption strengths for many pressures, temperatures and wavelengths.

**What a spectral line is.** A *spectral line* is a narrow range of wavelengths that one kind of atom absorbs strongly. Sodium has a famous pair in the yellow, near 589 nanometres, and potassium a pair in the deep red, near 768 nanometres. Both pairs are used often in the study of planets around other stars.

**Why a line has a greatest possible height.** Each atom has a fixed budget of absorption in a given line. Atoms in a warm gas are always moving, some towards the light and some away from it, and the Doppler effect shifts the colour that each one absorbs. The budget is therefore always spread over at least a certain width. A fixed budget over a minimum width gives a maximum height. The paper calls this the *thermal ceiling*. A table stores only samples of a line, and those may fall anywhere under the ceiling. In a correct table none can lie above it, however coarse the table is.

**What the check shows.** The paper applies this test to the sodium and potassium files of ExoMolOP, a widely used set of opacity tables.

- **At high pressure the files agree with known line strengths.** At 100 bar and 500 to 3000 K, the total absorption of each pair is between 1.01 and 1.12 times the known value.
- **At low pressure the values rise above the ceiling.** Between 500 and 3000 K this happens at 273 of 462 tabulated points for sodium and at 245 of 462 for potassium. All of them are at or below about 0.2 bar. The largest ratio to the ceiling is about 35,000.
- **The other entries tested pass.** Carbon monoxide, and the next pair of lines of sodium and of potassium, stay well below their ceilings. For carbon monoxide the ceiling used is the one for the whole band treated as a single line.

The paper also supplies a short program that runs the same test on other tables.

**What is not claimed.** The paper describes the numbers in the files. It does not address how they arose. Passing the test does not certify a table, because the test sees only values that are too high. Only the lines listed here were examined, and nothing suggests that other entries in the database behave in the same way. The authors of the database themselves advise particular care with it at low pressure and temperature. The work is AI-assisted, internally checked, not peer reviewed and not formalised in a proof assistant.

## Summary for specialists

Let a line have strength $S$ (the area under the cross section) and thermal standard deviation $s=\tilde\nu_0\sqrt{k_BT/mc^2}$.

- **Thermal ceiling (Proposition 1).** If the profile at rest is any non-negative unit-area function convolved with the Maxwellian Gaussian, the cross section is nowhere above $S/(\sqrt{2\pi}\,s)$. Ceilings of several lines add. Linear interpolation, bin averages and the sorted values of a k-distribution obey the same bound.
- **Peaks.** In the files labelled `v1_200520`, at 600 K and $10^{-5}$ bar, the largest tabulated value is 5200 times the ceiling for the sodium D doublet and 2200 times for the potassium doublet. For sodium it is also 40 times the ceiling set by the natural width alone.
- **Scaling.** Below about 0.02 bar the tabulated peak at 600 K varies as $1/P$. From $10^{-5}$ to $10^{-3}$ bar the wings 2 to 30 cm⁻¹ from the lines vary as $P$, for every sodium sample tested and 99.7% of the potassium ones. Core and wings vary with pressure as a profile with collisional width only would.
- **Wings.** At 1200 K the sodium wing is 0.92 of the natural-width wing at $10^{-3}$ bar and 0.0092 of it at $10^{-5}$ bar. The pressure at which the two are equal lies between $4\times10^{-4}$ and $1.6\times10^{-3}$ bar for both atoms at 600 to 2000 K.
- **Formats.** For sodium, the largest value in the NEMESIS, ARCiS and petitRADTRANS files is between 95% and 100% of the TauREx one at all pressures and temperatures. These are not independent confirmations.

## Technical account

**Why test height and not area?** The area under a line is also fixed, and comparing it with the known strength is the first test that comes to mind. On a coarse grid it is hard to interpret. The paper samples a correct sodium doublet at 600 K on the table's own spacing, for 241 positions of the grid. The apparent area ranges from nearly 0 to 11 times the true one. The height test needs no such allowance.

**What the ceiling assumes.** All the atoms are in the ground state, which makes the strength as large as it can be. Velocities are Maxwellian. Collisions do not narrow the thermal part of the line. The known exception, Dicke narrowing, needs far more collisions than occur at the lowest pressures. Near 0.1 to 0.2 bar the collisional and thermal widths become comparable, and the paper draws no conclusion from small excesses there.

**How much could it matter?** The paper computes one illustrative spectrum: a cloud-free planet of Jupiter's size at a uniform 1200 K, crossing a Sun-sized star. The table below gives the change in transit depth, in parts per million, when the sodium table is used as supplied instead of a fully resolved line. The last column shows what the coarse grid alone does to a correct line.

| Lowest pressure in the model | Change in a narrow band on the stronger line | Same, from the coarse grid alone |
|---|---|---|
| 10⁻⁵ bar | −189 | 3 |
| 10⁻⁶ bar | −230 | 13 |
| 10⁻⁸ bar | −185 | 69 |
| 10⁻¹⁰ bar | −106 | 144 |

In a broad band over the whole doublet the change is between −80 and −106 parts per million. With the model top at 10⁻⁶ bar or deeper, the low wings matter more than the high core, because the core is opaque either way. In models that extend to lower pressure the core matters more, and the sign of the total effect can change. Clouds or other absorbers would reduce the sodium effect.

## Evidence, assurance and limitations

- **The ceiling** has a short written proof under the assumptions above.
- **The statements about the files** are calculations on small extracts of the official files. Checksums of the full files are recorded.
- **Release replay.** The frozen package was run once from a fresh extraction. All five result files and four figures were reproduced byte for byte. The programs were then run on Linux in continuous integration, and the result files were again identical.
- **Checker controls.** The checker passes a table cut to just below the ceiling, and rejects the same table after one value is raised above it.
- **Assurance.** AI-assisted, internally checked (including by a second, separately written analysis), not peer reviewed, not formalised in a proof assistant.
- **Limits.** Two resonance doublets, two weaker doublets and one carbon monoxide band were examined. A value above the ceiling is too high for a thermally broadened line, but the test does not say what the correct value is. The spectrum is an illustration with one temperature, no clouds and no other absorbers. No published analysis was examined.

## Relationship to earlier work

The tables are described by [Chubb and co-authors (2021)](https://doi.org/10.1051/0004-6361/202038350). They take the sodium and potassium resonance profiles from calculations by Allard and co-authors ([2016](https://doi.org/10.1051/0004-6361/201628270), [2019](https://doi.org/10.1051/0004-6361/201935593)). Those profiles are computed for a radiating atom that is stationary in space, so a user has to add thermal motion separately. Chubb and co-authors advise particular care at low pressure and temperature, and advise against use at high resolution. The thermal limit on the height of a line is standard physics; the paper uses it as a test for tables. No priority claim is made.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| People who model the spectra of planets | Check the strong lines of a table before relying on it at low pressure | A pass means only that no value is above the ceiling |
| Users of the sodium and potassium files named here | See at which pressures and temperatures the values exceed the ceiling | Applies to the files labelled `v1_200520`; a later release may differ |
| People who build or distribute opacity tables | Add a quick automatic test that does not depend on the grid | Every strong line in the window must be listed, with its strength |

## Why the problem matters

Opacity tables sit underneath many calculations, and users rarely check them line by line. A visual check is hard: the lines are far narrower than the spacing of the grid, so a correct table can look ragged. A test that a correct table passes at any sampling removes that difficulty.

Low pressure is also where much of the signal forms. The cores of strong lines are shaped high in a planet's atmosphere, where the gas is thin. Calculations that use thin gas directly, such as heating rates, are the most exposed. In one example in the paper, a thin column of sodium read from the table absorbs 67 times as much as a resolved line would.

## How to inspect or reproduce the recorded checks

Download the archive from Zenodo or GitHub and install [uv](https://docs.astral.sh/uv/). From the top folder:

```sh
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 python3 code/audit.py  # all tests on the files
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 python3 code/transit.py  # the transit example
uv run --no-project --python 3.12 --with numpy==2.3.5 --with scipy==1.17.0 --with matplotlib==3.10.8 python3 code/figures.py  # the figures
```

Each step takes well under two minutes and needs no network access once the packages are installed. To check a table of your own, use `code/check_opacity.py`; `README.md` gives an example. It reads TauREx cross-section files and petitRADTRANS k-tables, and exits with status 1 if any value is above the ceiling.

## The most valuable next projects

- The same test on the other species in the database, each with its own line list.
- A line-shape calculation that gives the correct value at each tabulated point for the two doublets.
- The size of the effect in models with clouds and other absorbers.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (9 pages).
- `code/`: the checker, the tests, the transit example, the figures and the extraction scripts.
- `data/`: small extracts of the ExoMolOP files, with `PROVENANCE.json` and `LICENSE-ExoMol.txt`.
- `results/` and `figures/`: the recorded output.
- `REVIEW.md`: objections raised in internal checking, and the responses.
- `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `RESEARCH_GATES.json`, `SHA256SUMS`: release records.

**Licences.** The text is released under CC0 1.0 and the code under the MIT licence. The files in `data/` are an exception: they are extracts of [ExoMol / ExoMolOP](https://www.exomol.com) data, distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) with attribution and a list of changes. The files in `results/` are numbers computed from these extracts; please credit ExoMol / ExoMolOP when reusing them. No endorsement by the ExoMol project is implied.
