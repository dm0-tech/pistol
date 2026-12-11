# Epic 3 — The constraint-intersection pivot: closing the middle and testing the bootstrap hinge

*Actionable standing plan and multi-agent handoff brief. Status: proposed
(2026-12-08), awaiting owner approval. Grounded in `AGENTS.md`,
`OPEN-PROBLEMS.md`, `wiki/INDEX.md`,
`notes/project-complexity-handoff.md`, and
`reviews/critique-2026-10-26-before-the-harder-rungs.md`.*

## 1. Objective

Shift `pistol` from **horizontal summit cataloging** to **vertical hinge
discrimination** so a personal-resources project can actually test its core
wager: can a minimal description of actuality select a single structure
from which source, becoming, target, and time can be read, or does the
description fail to select one? The workstreams below test one proposed
route through rigidity, irreversibility, guarded self-observation, and a
classical interface. Those are candidate discriminants, not assumptions
that actuality must satisfy.

This document is written to be handed directly to external coding and
research agents (Claude Code, Codex, Cursor, or fresh-context red-leg
reviewers) as self-contained execution briefs.

## 2. Diagnosis (as of December 8, 2026)

On `main`, the repository has:

- **Canon (`spec/`):** three slices (`spec/00-level-0.md`,
  `spec/01-level-1.md`, `spec/02-level-2.md`) plus the flat-U(1)-on-S¹
  homotopical-boundary pilot (`W-0029`).
- **Exploratory/summit surface:** 32 wiki entries on `main` (33 with open
  PR #10; only 7 `checked`, the rest `draft`) and 26 open problems
  (`OP-1`–`OP-26`).

That ratio exposes both the project's asymmetric edge and its three
bottlenecks:

1. **The two-cliff gap.** Rungs 0–2 are solid and machine-checked; the
   summit conjectures (`E₈`, `𝔥₃(𝕆)`, `S⁴`-cohomotopy, `OP-16`–`OP-26`)
   are densely named; the middle (higher cohesion → linear/stable turn →
   where instability and self-reference meet) is largely unbuilt.
2. **Siloed bootstrap ingredients.** Time/actuality (`OP-6`, `OP-22`),
   guarded self-reference (`OP-13`, `OP-16`, `OP-17`), selection/rigidity
   (`OP-21`, `W-0023`), and the classical interface (`OP-24`, `W-0025`)
   currently sit in separate entries with separate attack queues. No
   single minimal mathematical object in the repo tests their interaction.
3. **Linear ladder versus orthogonal axes.** `W-0010` and `spec/02-level-2.md`
   already showed that Lawvere levels form a model-dependent lattice rather
   than one staircase; `W-0019`, `OP-26`, and the spectral-`𝕊` versus
   arithmetic-`𝔽₁` split show the same pattern at the summit. The sought
   leap is more plausibly a **fixed-point compatibility condition between
   axes** than the top step of a single Aufhebung chain.

## 3. Operating adjustments (effective upon owner adoption)

### A1. Freeze horizontal wiki intake

Do not open new `W-xxxx` entries for external X threads, unreviewed AI
proof announcements, or new summit analogies unless the candidate either:

- directly **discharges or refutes** one of the live constraints below
  (`OP-13`, `OP-21`, `OP-22`, `OP-24`, `OP-26`), or
- receives explicit owner override.

Reduce existing `draft` entries via the attack queue (upgrade or dispose)
before adding volume. Refutations and clean disposals count as primary
results (`AGENTS.md` wiki rule 5).

### A2. Reframe the summit as a four-constraint intersection (+ one watch axis)

Keep `spec/00–02` as the disciplined floor, and organize active research
around the intersection of four constraints:

| Axis | Core question | Live anchors | What a "pass" must produce |
|---|---|---|---|
| **1. Selection / rigidity** | What beats initiality of `𝕊` to pick a particular geometry? | `OP-21`, `W-0023`, `W-0013` | A fixed-point or positivity principle selecting a rigid non-initial object without smuggling the answer in. |
| **2. Time / actuality** | Can a direction, an execution, or an irreversible record be read internally, and which supplied data make that reading possible? | `OP-6`, `OP-22`, `W-0013` | A typed result distinguishing what a candidate geometry supplies from a stage order, state, frame, orientation, or other extra input; failure of stabilization and guarded deferral are candidates, not required answers. |
| **3. Guarded self-reference** | How does self-observation evade Lawvere's diagonal without collapsing? | `OP-13`, `OP-16`, `OP-17`, `W-0002`, `W-0006` | A concrete ambient setting where guarded fixed points (`▷`/Löb) or linear dualizability (`[A, A] ≅ A* ⊗ A`) survive countermodels. |
| **4. Classical interface** | What plays the role of the classical partner/record for octonionic possibility? | `OP-24`, `W-0022`, `W-0025`, `W-0026` | A verdict on whether continuous classical labels (`S⁶`, base spacetime) preserve or break the BGW no-entanglement boundary. |
| **Watch axis (external)** | Do cohesive/spectral (`𝕊`) and arithmetic/motivic (`𝔽₁`, Hodge) rigidities ever couple? | `OP-26`, `W-0030`, `W-0032` (+ PR #10 `W-0033`) | Quarantined from internal build; audited only via Triage Card (§5) when primary definitions/proofs become readable. |

### A3. Require scoped evidence on every active bridge

Every workstream below must emit the scoped-evidence block introduced in
`reviews/critique-2026-10-26-before-the-harder-rungs.md` for each
load-bearing claim:

```text
Claim:
Ambient setting and hypotheses:
Conclusion:
Depends on:
Evidence, with scope:
Additional bridge or choice:
What this does not establish:
Best current counterexample attempt:
```

Also enforce the `AGENTS.md` universal-property rule: whenever `forced`,
`canonical`, `initial`, or `unique` does substantive work, explicitly name
the ambient category, allowed morphisms, chosen inputs, and exact freedom
removed.

### A4. Use `pistol` as an asymmetric "definition detector"

Do not compete with institutional compute or 17M-line formalization teams
on bulk proof search. Let external programs produce candidate definitions
and proofs; use `pistol`'s four-constraint sieve to test within one
bounded session whether an external drop actually closes an open hinge or
only relocates an unacknowledged choice.

---

## 4. Concrete agent workstreams (ready to delegate)

Execute these in priority order. Each workstream is scoped to **1–2 focused
agent sessions + 1 authorship-blind red-leg pass** and produces a single,
self-contained PR.

### Workstream 1 (Priority 1) — Minimal cross-axis toy model (`OP-13` × `OP-21` × `OP-22`)

**Goal:** Test whether guarded self-reference (`▷` / Löb), pointedness
(`W-0012`), and non-invertible shift/stabilization can live in **one**
concrete finite or truncated-homotopy setting — and whether a guarded
fixed-point condition selects rigid non-initial structure or collapses
trivially.

**Required reading for the agent (read first, nothing broader):**
- `AGENTS.md`
- `OPEN-PROBLEMS.md` (`OP-13`, `OP-21`, `OP-22`)
- `examples/src/guarded.mjs` and `examples/src/sierpinski.mjs`
- `wiki/entries/w-0002-sierpinski-is-two-stage-trees.md`
- `wiki/entries/w-0012-no-nothing-no-thing-is-pointing.md`
- `wiki/entries/w-0013-reversible-becoming-forces-spectra.md`

**Concrete tasks:**
1. **Commit a prediction first** (even as a short header note in the PR
   description): what do you expect Löb's rule and guarded fixed points
   `X ≅ F(▷X)` to do inside pointed finite truncations of the topos of
   trees `𝒮_{n,*}` (`n = 2, 3, 4`)?
2. **Test Löb's rule and guarded fixed points computationally:** Extend
   `examples/src/guarded.mjs` (or add `examples/src/guarded-hinge.mjs`,
   wired into `examples/run.mjs` under the `exploratory` group — never
   mixing into `core`) to check:
   - predicate-level Löb induction `(▷P ⇒ P) ⇒ P` on `Ω(m)` for
     `m = 2, 3, 4`, plus exact characterization of which `Level` modalities
     in `𝒮` validate or refute it (`OP-13`);
   - pointed finite tree truncations `𝒮_{n,*}` with `▷`, comparing
     guarded recursion against a non-invertible pointed suspension/shift
     analogue (`OP-22`);
   - explicit enumeration of solutions to simple guarded self-reference
     equations `X ≅ F(▷X)` (e.g., `F(Y) = Y ∨ Y`, `F(Y) = Y ∧ Y`, or
     `F(Y) = [Y, Y]_*` on small pointed sets) to see whether fixed points
     are uniquely forced (trivial `0`/`*`), wildly non-unique, or rigid and
     nontrivial (`OP-21`).
3. **Identify the exact semantic boundary:** State what survives passing
   from finite truncations `𝒮_n` to the full topos of trees `PSh(ω)` and
   to pointed/homotopical spaces `𝒮_*`, including one known-bad mutation
   that the new checks reject.

**Disposal / failure criterion (explicit):**
- If every pointed guarded fixed-point equation in `𝒮_{n,*}` collapses to
  the zero object `0` (because `▷X(1) = *` kills nontrivial base data and
  pointedness collapses products/coproducts) OR admits unconstrained
  families of solutions, **do not rescue the claim by changing definitions
  silently.** Record the collapse as a negative result, update `OP-13` /
  `OP-21` / `OP-22` with the exact obstruction, and name the minimal extra
  structure (e.g., non-triviality at stage 1, linearity, or positivity)
  required to avoid collapse.

**Exit checks:**
- `node examples/run.mjs core` passes unchanged.
- `node examples/run.mjs exploratory` passes including the new checks and
  mutation rejection.
- `node wiki/lint.mjs` and `node wiki/lint-test.mjs` pass if any wiki
  entry (`W-0002`, `W-0012`, `W-0013`) is updated.
- One scoped-evidence block (§A3) recorded in the deliverable.

---

### Workstream 2 (Priority 2) — Attack the middle cliff (`W-0006` / `OP-16` × `W-0019`)

**Goal:** Either turn `W-0006` (the linear bridge `[A, A] ≅ A* ⊗ A` →
hyperbolicization `A ⊕ A*` → self-duality at `E₈ ⊕ E₈`) into a typed,
countermodel-surviving theorem candidate — or **dispose of it cleanly** so
it stops pulling the project sideways.

**Required reading for the agent:**
- `AGENTS.md`
- `wiki/entries/w-0003-room-for-two.md`
- `wiki/entries/w-0006-linear-bridge.md`
- `wiki/entries/w-0019-a1-fibrewise-not-in-base.md`
- `OPEN-PROBLEMS.md` (`OP-16`, `OP-19`, `OP-22`)
- `notes/direction-review-2026-08-20.md` (§4)

**Concrete tasks:**
1. **Run Attack 1 (the `D₁₆⁺` / `Spin(32)/ℤ₂` necessity attack):** In
   dimension 16 there are two even unimodular lattices, `E₈ ⊕ E₈` and
   `D₁₆⁺`, and both yield consistent 10D heterotic strings. Test whether
   the hyperbolicization / self-dual doubling reading (`A ⊕ A*` with
   `A ≅ A*`) has any invariant that distinguishes `E₈ ⊕ E₈` from `D₁₆⁺`
   — or whether `D₁₆⁺` kills "necessity of doubling" outright and forces
   retreat to at most sufficiency.
2. **Run Attack 2 (the `d = 24` Leech and `d = 32` generic-doubling
   attacks):** Verify against `W-0003`'s "why 16 and not 32, or die"
   clause. Does compact-closed dualizability `[A, A] ≅ A* ⊗ A` constrain
   dimension at all, or does dimension 16 come solely from external
   anomaly cancellation (modular invariance / Green–Schwarz), making the
   linear bridge dimension-blind?
3. **Locate dualizability in the base/fibre split (`W-0019`):** In `pistol`'s
   architecture (cohesive `∞`-topos base with stable fibres), identify the
   exact ambient category where objects first become dualizable (finite
   spectra `Sp^ω`, finite-dimensional vector spaces, or rigid symmetric
   monoidal fibres) and test whether dualizability forces time-reversibility
   in conflict with `OP-22`.

**Disposal / failure criterion:**
- If `[A, A] ≅ A* ⊗ A` is completely dimension-blind (cannot separate
  `d = 16` from `d = 8, 24, 32`) AND cannot exclude `D₁₆⁺`, downgrade
  `W-0006` to `disposed` (or restrict its grade strictly to "compact-closed
  identity only; does not force `E₈ ⊕ E₈`") and record the disposal in
  `wiki/entries/w-0006-linear-bridge.md`, `wiki/INDEX.md`, `wiki/log.md`,
  and `OPEN-PROBLEMS.md` (`OP-16`).

**Exit checks:**
- `node wiki/lint.mjs`, `node wiki/lint-test.mjs`, and
  `node examples/run.mjs core` all pass.
- Scoped-evidence block (§A3) added to `W-0006`.

---

### Workstream 3 (Priority 3) — Test the positivity & classical-interface hinge (`W-0023` × `OP-24`)

**Goal:** Stress-test the only two mechanisms in the repo that currently
produce genuine mathematical selection without hand-waving: **positivity /
formal reality** (`W-0023`) and **exceptional non-composability**
(`W-0022`, `W-0025`, `OP-24`).

**Required reading for the agent:**
- `AGENTS.md`
- `wiki/entries/w-0022-octonionic-possibility-cannot-compose.md`
- `wiki/entries/w-0023-objectivity-and-the-two-orbits.md`
- `wiki/entries/w-0025-classical-probability-is-the-octonionic-interface.md`
- `OPEN-PROBLEMS.md` (`OP-21`, `OP-23`, `OP-24`)
- `examples/src/octonions.mjs`

**Concrete tasks:**
1. **Execute `W-0023`'s own refutation test:** Formalize the minimal
   axioms of a "positive plausibility / state-space structure" (homogeneous
   self-dual cone / Koecher–Vinberg / Cox–GKS) and test whether those
   axioms strictly rule out the split `G₂` orbit / split Albert algebra,
   OR whether a non-Euclidean signed plausibility structure maps naturally
   into the split form (which would pinpoint the exact extra axiom —
   positive-definiteness of the trace form — doing the work).
2. **Attack `OP-24`'s continuous-label gap:** Barnum–Graydon–Wilce
   (`arXiv:1606.09331`, Prop. 4.14) proves finite classical control
   `𝔥₃(𝕆) ⊗ ℝⁿ ≅ ⊕ₙ 𝔥₃(𝕆)`. Check the literature and construct the exact
   statement for continuous classical bases (e.g., `C(X, 𝔥₃(𝕆))` for
   compact Hausdorff `X`, specifically `X = S⁶ = G₂/SU(3)`):
   - does the BGW composite definition extend cleanly to continuous
     classical spaces `C(X)`, keeping no entangled sector, or
   - does relaxing any single BGW axiom (e.g., dynamical correspondence or
     local tomography) admit a non-classical composite partner for
     `𝔥₃(𝕆)`?

**Disposal / failure criterion:**
- If positivity selects compact `𝕆` only by directly assuming an inner
  product / formal reality axiom equivalent to Euclidean Jordan structure,
  state plainly that "objectivity = positivity" is a **restatement of the
  Euclidean axiom**, not a derivation from bare possibility. Update
  `W-0023` and `OP-21` accordingly.

**Exit checks:**
- Primary-source audit of BGW (`arXiv:1606.09331`) and Hitchin /
  Koecher–Vinberg citations recorded with exact theorem/page numbers.
- `node wiki/lint.mjs`, `node wiki/lint-test.mjs`, and
  `node examples/run.mjs all` pass.

---

### Workstream 4 (Standing) — External Drop Triage Card (for `OP-26`, `𝔽₁`, `I8`, and viral AI proofs)

Whenever a major external announcement or paper drops (e.g., Scholze
analytic stacks, Connes–Consani `𝔽₁` updates, Alpöge's withheld
"absolute shtuki" definition if published, Schreiber's `I8` updates, or
new `hodge.computer` / Lean formalization results), hand an external agent
**only this 1-session triage protocol** instead of asking it to write a
wiki entry:

```text
EXTERNAL DROP TRIAGE CARD (max 1 page; do NOT edit wiki/ unless Verdict = ADMIT)

Target artifact / URL / arXiv / commit:
1. Public verification status (what is actually released vs. withheld; kernel-checked vs. peer-reviewed vs. prose-only):
2. Exact ambient category & key definition (one paragraph, no slogans):
3. Constraint test against pistol's 4+1 axes (score each: NONE / INDIRECT / DISCHARGES / KILLS):
   - OP-21 (selection beyond initiality):
   - OP-22 (irreversible actuality / time vs. stability):
   - OP-13 / OP-16 (guarded self-reference / linear doubling):
   - OP-24 (classical interface to exceptional possibility):
   - OP-26 (cohesive/spectral 𝕊 vs. arithmetic/motivic rigidity):
4. Unacknowledged extra choices smuggled into the external result:
5. Verdict:
   - SKIP (record nothing in repo), or
   - NOTE-POINTER (1–3 line update to an existing note or OPEN-PROBLEMS item), or
   - ADMIT (only if at least one axis scored DISCHARGES or KILLS; cite exact hinge).
```

---

### Workstream 5 (Mandatory Gate) — Authorship-blind Red-Leg Handoff Packet

Every PR produced by Workstreams 1–3 must pass one fresh-context red-leg
agent (different session, ideally a different model family) **before**
owner merge, obeying `AGENTS.md` §Honesty mechanism.

**Pass ONLY these artifacts to the red-leg agent (never pass chat
history, author rationale, this epic file, or `notes/direction-review-*`):**
- `AGENTS.md`
- `spec/NOTATION.md`
- The exact diff / modified files in the candidate PR
- The referenced executable scripts (`examples/run.mjs` and the touched
  `examples/src/*.mjs`)
- The exact primary source citations checked by the PR

**Copy-paste red-leg prompt:**

```text
You are running an authorship-blind red leg for the pistol repository.
Read ONLY the supplied diff, AGENTS.md, spec/NOTATION.md, and the touched
scripts/sources. Do not infer or sympathize with author intent.

Run these exact checks:
1. Execute `node examples/run.mjs core`, `node examples/run.mjs exploratory`,
   `node wiki/lint.mjs`, and `node wiki/lint-test.mjs`.
2. Attack 1 (Countermodel / mutation): try to break the main claim or
   mutate an input/implementation to see if the new checks catch it.
3. Attack 2 (Unacknowledged choice): inspect every occurrence of "forced",
   "canonical", "initial", "unique", or "selects" and identify any hidden
   hypothesis or category change.
4. Attack 3 (Source fidelity): check the most expensive imported theorem
   against its exact hypotheses in the primary source.

Return findings strictly categorized as:
- Break (invalidates a claim or check; must fix before merge)
- Underpriced (claim is stronger than the evidence or omits a choice)
- Preference (style/clarity only; non-blocking)

Include: reviewed commit SHA, your model/tool identity, exact commands run,
attacks attempted, and unresolved assumptions.
```

---

## 5. Exit criteria for Epic 3

This pivot succeeds when all four conditions hold:

1. **Horizontal intake stayed frozen** during the cycle (no unrequested
   summit watch entries added to `wiki/INDEX.md`).
2. **Workstream 1 completes end-to-end** (executable toy model +
   prediction + explicit pass/collapse verdict + red-leg pass).
3. **At least one existing summit bridge (`W-0006` or `W-0023`/`OP-24`)
   changes status** — either upgraded to a scoped, countermodel-surviving
   claim or cleanly disposed.
4. **The owner gets a binary decision on the next phase:** either the
   `OP-13` × `OP-21` × `OP-22` hinge shows a genuine non-trivial fixed
   point worth lifting toward higher cohesion, or its clean failure
   identifies the exact missing axiom before investing further effort in
   differential cohesion or 11D supergravity.

## 6. Out of scope

- Building new automation pipelines, databases, or multi-agent
  orchestrators (`notes/project-complexity-handoff.md` still governs).
- Rewriting frozen `spec/00–02` or `spec/NOTATION.md` (unless an erratum
  is forced by a Workstream 1–3 finding).
- Chasing full formalization in Lean (remains deferred per decision N6
  and `PHASE-0-PLAN.md`).
