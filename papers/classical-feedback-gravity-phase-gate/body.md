## Summary

**The experiment.** In 2017 two groups, Bose and colleagues and Marletto and Vedral, proposed a tabletop test of
whether gravity can behave quantum mechanically. Each of two small masses is put into a superposition of two paths.
Gravity pulls a little harder when the masses are closer, so the four pairs of paths pick up four different phases.
Two laboratories that start without shared entanglement and exchange only classical records, using local operations
and classical communication (LOCC), never create entanglement. So if the two masses end up entangled, and gravity is
the only link between them, that link cannot have been a channel of ordinary classical messages.

**Why noise complicates it.** Real experiments lose coherence (dephasing). The final state can then be separable,
which on its own says nothing. A sharper question is whether two laboratories exchanging classical messages and
applying local feedback could have reproduced the *whole* noisy process, on every input, not just its output on one
input. Feng and Vedral (arXiv:2611.12229) treated the noise as a final stage, answered this for protocols built from
diagonal operations, and noted that it does not by itself settle the case of unrestricted feedback.

**What this release shows.** For one use of the noisy phase gate, with part of the noise fixed as a final stage that
acts after any classical imitator:

> **One classical bit per run, in a random direction, is all the best classical imitator needs, and in the worked
> example a fixed direction is provably worse.**

- **One input decides.** The best classical simulator is exactly as good over all inputs, even inputs entangled with a
  reference system, as it is on one balanced product input. No channel that cannot create entanglement does better.
- **At most one bit, in a random direction.** The optimum needs shared randomness, local measurements and at most one
  classical bit per run, sent in a direction chosen at random.
- **A fixed direction costs accuracy.** A simulator whose messages go only from laboratory $A$ to laboratory $B$ stays
  at least $r_A|\sin 2\theta|/2$ away from the target, whatever the final stage. In the worked example (coherence
  factor $0.40$, $\theta = \pi/8$) that floor is **0.14142**, against **0.04436** for the randomised protocol when the
  final-stage factor is $0.60$.
- **Tests on measured data.** Exact thresholds for unequal arms; a test with three local measurement settings that
  separates the total coherence loss from the loss known to occur last (critical final-stage factor **0.77274** in the
  example); criteria for correlated phase noise; and an idealised example in which resetting the masses mid-run reveals
  entangling dynamics that tests of each uninterrupted run miss.

![Two panels. Left: the plane of final-stage coherence factor s (horizontal) and total coherence factor r (vertical), with a straight boundary line from the origin; below it is labelled classical simulation, between it and the diagonal r = s classical simulation excluded, and above the diagonal outside the model. Right: for total coherence factor 0.40, the least worst-case distance to a classical simulator falls from about 0.106 at s = 0.40 through 0.04436 at s = 0.60 to zero at the dashed line s = 0.773, and stays at zero.](/assets/figures/classical-feedback-gravity-phase-gate-boundary.png "Figure 1 of the paper. Both panels take θ = π/8 and equal arms. A: the exact simulation boundary in the plane of final-stage and total coherence factors; below the line an explicit classical protocol reproduces the whole channel. B: total coherence factor 0.40; the least worst-case distance to a classical simulator is 0.04436 at final-stage factor 0.60 and zero at 0.80; the dashed line marks the critical value 0.77274. Model values, not data.")

**What this does not show.** The results concern a two-path model and a single use of the channel; repeated uses are a
different task. The split of the noise into a final stage and the rest is a physical premise about the apparatus.
Nothing here identifies gravity as the carrier of the phase, tests a theory of quantum gravity or rules out classical
gravity, and the worked numbers are model values, not data.

## Summary for specialists

The target is $\mathcal T = \mathcal D_{\boldsymbol r} \circ \mathcal U_\theta$ with $U_\theta = \exp(i\theta\, Z \otimes Z)$
and local dephasing with total coherence factors $r_j$. The comparison is
$\mathcal C = \mathcal D_{\boldsymbol s} \circ \Lambda$ with a final stage $\mathcal D_{\boldsymbol s}$,
$0 \le r_j \le s_j \le 1$, and $\Lambda$ in LOCC (shared randomness free). Distances are half-diamond,
$d_\diamond = \|\cdot\|_\diamond/2$, and $D$ is the trace distance.

- **Theorem 2.** Take any two-qubit Schur channel $\mathcal S_R$ whose symbol is invariant under the four maps
  $T_{ab}(M) = P_{ab} M^{*(a \oplus b)} P_{ab}$, with $P_{ab} = X^a \otimes X^b$ (a class containing the dephased Ising
  gate), and any final stage. Then the least $d_\diamond(\mathcal S_R, \mathcal D_{\boldsymbol s} \circ \Lambda)$ over
  LOCC equals the infimum over non-entangling channels and equals
  $\min_{\sigma \in \mathrm{Sep}} D\bigl(R/4, \mathcal D_{\boldsymbol s}(\sigma)\bigr)$, an explicit programme over
  invariant PPT states. The minimum is attained by a shared-randomness mixture of "orbit protocols" (Lemma 1), and
  $|{+}{+}\rangle$ is a worst-case input.
- **Theorem 5.** (a) Every invariant separable state gives a channel that is a mixture of orbit protocols with one real
  local vector, so one bit in a randomly chosen direction suffices. (b) For $s_A, s_B > 0$, if
  $\mathrm{Im}(\zeta_A/s_A) \ne 0$ no protocol with messages only from $A$ to $B$ is exact, even with many rounds and
  local ancillas. For the Ising target with $r_A, r_B > 0$ and $\sin 2\theta \ne 0$, every exact simulator uses both
  directions across its random branches.
- **Proposition 6.** Any channel under which Alice's output does not depend on Bob's input satisfies

  $$d_\diamond(\mathcal T, \Lambda) \ge \tfrac12\, r_A |\sin 2\theta|.$$

  Whether this is the exact fixed-direction optimum is open.
- **Corollary 7.** With $u = r_A/s_A$ and $v = r_B/s_B$, exact simulation holds if and only if

  $$(1-u^2)(1-v^2) \ge 4uv \sin^2 2\theta.$$

  For equal arms, with $q = |\sin 2\theta|$, simulation is possible exactly when $s \ge s_{\rm crit}$, where

  $$s_{\rm crit} = r\bigl(\sqrt{1+q^2} + q\bigr).$$

- **Propositions 8 and 9.** For equal arms at $s = 1$ the least distance is $\tfrac14\,[\,r^2 + 2rq - 1\,]_+$, the
  negativity of the balanced output. For general $s$ it is a one-dimensional minimisation that reduces to Feng and
  Vedral's Eq. (G17) at $s = r$.
- **Propositions 10 to 12.** A five-mean test on three settings; with equal arms it implies the final-stage form of
  Matsumura's witness (excess $0.13941$ at $s = 0.60$ in the example). An exact criterion when both noise stages are
  mixtures of correlated Pauli $Z$ flips. A four-mean criterion valid for arbitrary correlations of the final random
  phase rotations; at $|\sin 2\theta| = 1$ it moves the critical ratio $r/s$ from $\sqrt2 - 1$ to $1/2$.
- **Proposition 13.** For time-dependent memoryless dynamics simulated on announced intervals with a trusted final
  stage, simulation is possible if and only if

  $$e_A(t)\, e_B(t) \ge \kappa(t)^2$$

  for almost every $t$, where $e_j$ is the untrusted dephasing rate and $\kappa$ the coupling. In an idealised example
  every uninterrupted map from time zero passes the single-use test, while a reset gives post-reset negativity
  $1/(2\sqrt2)$.

## Technical account

The symmetries of the noisy gate let one average any candidate simulator into a symmetric form without making it worse,
so it is enough to look at symmetric separable two-qubit states. The constructive step (Lemma 1) turns such a state into
a protocol: shared randomness picks a product of two local vectors; each party makes a diagonal measurement built from
the moduli of its vector, they exchange outcomes, and each applies a phase correction. Theorem 5(a) shows that one of
the two vectors can always be taken real, so only one bit is needed, in a direction chosen at random.

Why the balanced input is already the worst case: the difference between target and simulator is the Schur map of an
invariant Hermitian matrix $H$. For any input with path weights $P$, including one entangled with a reference, the
output difference has trace norm at most $\mathrm{tr}(P|H|)$. Because $|H|$ inherits the symmetry, its diagonal is
constant, so this equals $\mathrm{tr}|H|/4$, which the uniform input attains. This is the trace-norm (dual) form of
Mathias's theorem on Schur multipliers, as presented with proof by Davidson and Donsig (Theorem 4.5), and fits the
optimal-input condition of Jenčová and Plávala (Corollary 3). Remark 4 gives a two-entry example showing that without
the symmetry the balanced input can be far from optimal.

The lower bound is elementary: a non-entangling simulator turns $|{+}{+}\rangle$ into a separable state, and for two
qubits separability equals a positive partial transpose (Horodecki). The new content is that an explicit LOCC channel
attains that bound on all inputs. For equal arms with all dephasing in the final stage this follows quickly from Feng
and Vedral's diagonal optimisation and protocol together with the uniform-input norm argument; the diamond-norm
statement, the general symmetric class, unequal arms, general noise partitions and the communication results go beyond
it.

The fixed-direction bound (Proposition 6) uses only that the target signals from $B$ to $A$. Feed $|+\rangle$ to Alice
and $|0\rangle$ or $|1\rangle$ to Bob. Under the target, Alice's two outputs differ by trace norm
$2r_A|\sin 2\theta|$; under a one-way simulator they are the same.

## Evidence, assurance and limitations

- **Proofs.** All results are proved analytically in the paper. The accompanying scripts are floating-point checks with
  stated tolerances, not proofs.
- **Checks.** Six scripts check the spectra, the orbit protocol on inputs with a reference, the uniform-input norm, the
  communication decomposition with its edge cases, the identity behind Proposition 6, the closed forms against a
  full-matrix semidefinite optimisation (lower and upper bounds agree to $10^{-10}$ in eight cases, $0.0443577083$ at
  $s = 0.60$), the correlated-noise criteria, and every number quoted in the text (40-digit mpmath arithmetic).
- **Replay.** The publisher reran all six scripts from a fresh copy under `python -O` (CPython 3.12.11 on macOS):
  every text output was byte-identical to the archived results, and two sabotaged scripts fail as they should. GitHub
  CI on Linux reruns them and compares under a declared tolerance (only the last digits of error diagnostics differ).
  This is producer replay, not independent reproduction.
- **Review.** Internal AI-assisted review: a combined five-role Claude review panel; a Claude re-review with a proof
  audit and an attribution check against the sources; and Codex (gpt-6-astra) AI-assisted adversarial review of the
  original, an audit of the new and rewritten proofs and a close-out check. The main objections concerned the novelty
  boundary against Feng and Vedral and the scope of the communication result; the responses are recorded in
  `REVIEW_SUMMARY.md`, and no correctness issue remains open. There has been no external specialist review or
  editorial peer review, and no proof-assistant formalisation.
- **Limits.**
  - Two-path model and a single use of the channel.
  - The split of the noise into a final stage and the rest is a physical premise about the apparatus.
  - Nothing here identifies the mediator; the worked numbers are model values.
  - The finite-sample example ($\epsilon = 0.02302$ at 20,000 shots per setting, $\alpha = 0.05$, conservative excess
    about $0.0888$) is a sensitivity calculation only.
  - Unrefereed candidate.

## Relationship to earlier work

Feng and Vedral (arXiv:2611.12229) introduced the final-stage formulation, optimised the trace distance on the balanced
input over channels with diagonal product Kraus operators (their Eqs. G11 and G17), gave a finite
measurement-and-feedback protocol that attains it (their Appendix G.7, an instance of Theorem 5(a) here), and remarked
(Appendix G.7(d)) that in the regime where the output stays separable the total noisy channel admits a continuous
feedback realisation. That remark anticipates the $s = 1$ boundary and the constant equal-rate case of Proposition 13.
Their Theorem 2 states that the diagonal analysis does not by itself bound unrestricted LOCC; this release settles that
question for the model.

Matsumura showed that a population-preserving two-qubit operation is inseparable exactly when it can create
entanglement, and gave the three-setting witness whose final-stage form appears in Section 6. Nguyen and Bernards,
Matsumura and Rizaldy et al. derived separability thresholds for the output state. Lami et al. and Toccacelo et al.
gave classical-simulation benchmarks of other kinds. Hebib showed that common-mode timing (phase) noise is itself an
LOCC process. Kafri, Taylor and Milburn's continuous measurement-and-feedback model of classical gravity yields related
noise bounds, and Rizaldy et al. and Fabiano et al. give precedents for the local-in-time threshold.

## Who should care, and why

| Audience | Potential use | Required caution |
|---|---|---|
| Groups designing gravity-mediated entanglement experiments | Decide when a separable readout still excludes every classical feedback model, and which part of the dephasing must be calibrated independently | Two-path model, single use; the final-stage split must be established physically |
| Quantum-information theorists | An explicit separable-to-LOCC construction for a symmetric class of two-qubit Schur channels, with a one-bit communication bound | The general non-symmetric case is open |
| Analysts of noisy data from such experiments | Five-mean, four-mean and correlated-noise criteria with a finite-sample confidence box | Criteria certify compatibility of the measured means only; the sample numbers are illustrative |
| Readers following claims about quantum gravity | A precise statement of what a classical explanation can and cannot imitate | Nothing here identifies gravity as the carrier or tests a theory of quantum gravity |

## Why the problem matters

Proposed gravity-entanglement experiments will run in a regime of strong dephasing, where the output may well be
separable. If a separable result is to count as evidence against a classical mediator, one needs to know exactly when a
classical imitator could have reproduced the whole process, and how much of the measured noise must be shown to occur
at the end of the apparatus. This release gives that boundary exactly for one use of the channel, with tests phrased in
terms of three local measurement settings.

## How to inspect or reproduce the recorded checks

1. Download the archive from Zenodo or the GitHub release and check `MANIFEST.sha256`.
2. From `code/`, with uv, define

   ```
   W() { uv run --python 3.12 \
     --with numpy==2.3.5 --with scipy==1.17.0 \
     --with matplotlib==3.10.8 --with mpmath==1.3.0 \
     python3 -I -B -O "$@"; }
   ```

   and run `W check_quantum.py`, `W check_marginals.py`, `W check_communication.py`, `W check_numbers.py`,
   `W referee_sdp.py` and `W figure.py`. Each of the four check scripts ends with PASS; `referee_sdp.py` prints the
   eight-row comparison table and `figure.py` redraws Figure 1. Every checking script exits non-zero on a failed
   check, also under `python -O`.
3. Compare the new outputs with `results/` using `tools/compare_outputs.py`, which states the tolerance policy.
4. Read the proofs in the paper; `AI_INDEX.md` maps each claim to its proof and its check.

## The most valuable next projects

1. Decide whether every separable two-qubit Schur channel, without the symmetry assumed here, can be implemented by
   LOCC.
2. Find the exact optimal distance for a fixed communication direction; Proposition 6 gives the lower bound
   $r_A|\sin 2\theta|/2$.
3. Extend the analysis to repeated or parallel uses of the channel, which define a different simulation task.
4. Turn the final-stage premise into a calibration protocol for a specific apparatus, including tests for memory and
   later corrections.

## What is in the evidence package

- `manuscript.pdf` and `manuscript.tex`: the paper (13 pages, with the release DOI on the title page), with Figure 1
  (`calibration-boundary.pdf`).
- `code/`: the six check scripts and pinned requirements; `results/`: their archived outputs and the interpreter
  record.
- `tools/compare_outputs.py` and `.github/workflows/replay.yml`: comparison policy and continuous integration.
- `README.md`, `AI_INDEX.md` (claims-to-evidence map), `REVIEW_SUMMARY.md` (internal review, objections and
  responses), `PRIOR_ART.md`, `RESEARCH_GATES.json`, `REPLAY_RECEIPT.md`, `ENVIRONMENT.txt`, `refs.bib`,
  `CITATION.cff`, `LICENSE.md` (text CC0-1.0, code MIT) and `MANIFEST.sha256`.
