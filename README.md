# pistol

Formalizing and elucidating the Lawvere–Schreiber program: the modal ladder from
the trivial opposites (∅ ⊣ ∗) up through cohesion, elasticity, and solidity to
the rheonomy principle of D'Auria–Fré supergravity.

The project name is from the roadmap's §1.3 epigraph: *"First God invented
Bayes' rule; then He drew His pistol."*

## The wager

What is the least one can say about possibility — read here as actuality
or reality itself — that leaves only one way it can work, up to a change
of description? Perhaps what represents a possibility, its becoming, and
what it becomes are distinguishable readings of one geometry rather than
three separately supplied ingredients. On that conjecture the geometry
does not first exist and then begin to run: its existence is the proposed
Creation, and time is something to be found within it.

Pólya–Jaynes–Cox is the exemplar for what *selection* would mean: suitable
consistency demands leave one probability calculus up to regrading, without
selecting a prior or an outcome. The modal ladder is this project's
mathematical and educational route for testing an analogous wager, not its
proof. The project may instead isolate the freedom that remains, find
several inequivalent survivors, or rule out an attempted tightening. Those
are results. The frozen spec states only what has earned theorem status.

## Canonical documents

- [`objective-logic-roadmap.md`](objective-logic-roadmap.md) — the roadmap and
  manifesto (deliverable D1): thesis, audience strategy, formalization
  strategy, phase plan, and working bibliography.
- [`modal-ladder-figure.svg`](modal-ladder-figure.svg) — visual companion to
  roadmap §§1.1–1.2: the ladder as a generative ascent.

- [`PHASE-0-PLAN.md`](PHASE-0-PLAN.md) — the Phase 0 ("Spec and seed") work
  breakdown, decision register, and toolchain findings.
- [`OPEN-PROBLEMS.md`](OPEN-PROBLEMS.md) — the maintained open-problems list
  (roadmap §4.3, graded).
- [`spec/NOTATION.md`](spec/NOTATION.md) — the notation and conventions
  register (frozen July 9, 2026).
- [`spec/00-level-0.md`](spec/00-level-0.md) — Level 0: the opposition
  ∅ ⊣ ∗, with the Sierpiński and truncated-sSet models worked in full and a
  claim ledger for the examples scripts.
- [`spec/01-level-1.md`](spec/01-level-1.md) — Level 1: ♭ ⊣ ♯ via one
  general theorem for presheaf sites with a terminal object; the complete
  level lattice of the Sierpiński topos (a diamond); and the finding that
  where the Aufhebung of level 0 lands is model-dependent — in sSet it is
  level 1 (proved via the Kelly–Lawvere classification), while in 𝒮 rung 1
  is obstructed by the site's pointless representable and the Aufhebung is
  the smaller open level (OP-15, resolved from primary sources).
- [`spec/02-level-2.md`](spec/02-level-2.md) — initial Phase 1 draft for
  rung 2: the inner-shape theorem `ʃ := Disc Π₀ ⊣ ♭ := Disc Γ`, its common
  discrete fixed objects and unity, product preservation in the two models,
  and the finding that this inner rung is not thereby a D0.2 level or an
  Aufhebung.
- [`text/rung-0-0-draft.md`](text/rung-0-0-draft.md) — rung 0·0, the
  self-contained on-ramp preceding the ladder: adjunctions ("best" as an
  exactly-when, and why adjunction is the last word in suspended
  opposition, surviving the ∞-categorical transition unchanged),
  modalities as ways of being (the adjunction's internal presentation),
  and topoi as worlds where adjoints accumulate — objective logical
  elements forced, preserved by handedness, and speakable from inside
  (the internal language). Track B cites the standard literature; the
  source ledger ties every A-claim to citation and machine check.
- [`text/rung-0-1-draft.md`](text/rung-0-1-draft.md) — the three-track
  expository text for rungs 0–1 (P0.3): the dialectical narrative (Track A),
  the mathematics with spec pointers (Track B), and the executable checks
  (Track C), ending in a track-discipline ledger tying every A-claim to a
  proved B-statement.
- [`text/rung-2-draft.md`](text/rung-2-draft.md) — the first three-track
  rung-2 slice: shape versus flatness, the typed theorem, bounded models,
  the level/Aufhebung type correction, and a graded boundary around
  fracture, time, Wheeler, and gauge-field readings.
- [`examples/`](examples/README.md) — the executable examples (P0.5):
  every finite-model claim in the spec's ledgers, machine-computed
  (`node examples/run.mjs`).
- [`notes/bootstrap-stones.md`](notes/bootstrap-stones.md) — Wheeler's
  self-reference exhortation (primary-sourced) and the catalogue of
  self-referential/bootstrap structures to cross-reference against the
  Aufhebung/rheonomy and Thread P threads.
- [`notes/internal-language-and-room-for-two.md`](notes/internal-language-and-room-for-two.md) —
  session distillate (July 14, 2026): the missing lineage track (Track H)
  and the generative discipline; the adjunction essay for the Phase 1
  essay; the internal-language claim graded against OP-3; 𝒮 as the
  two-stage topos of trees (OP-13 sharpened); and the room-for-two
  doubling conjecture (OP-16, stone S17).
- [`notes/rung-0-to-1-research-dossier.md`](notes/rung-0-to-1-research-dossier.md) —
  the source-audited strand map and analogy atlas for the textual ascent:
  primary Hegel/Lawvere lineage, level/Aufhebung source joints, the exact
  finite guarded-recursion dictionary, graded analogy cards, and promotion
  rules.
- [`notes/rung-1-to-2-research-dossier.md`](notes/rung-1-to-2-research-dossier.md) —
  source audit for Lawvere's cohesive hypotheses, Shulman's shape,
  Schreiber/Myers fracture results, and the exact boundary between the
  initial inner-shape unity and a genuine fracture theorem.
- [`notes/replicating-alday-et-al-2611.29622.md`](notes/replicating-alday-et-al-2611.29622.md) —
  staged plan for replicating the AdS₅×S⁵ pure-spinor amplitudes of
  Alday et al. from their released ancillary files (W-0036).
- [`notes/flat-u1-connections-on-circle.md`](notes/flat-u1-connections-on-circle.md) —
  higher-information pilot: flat U(1) connections on S¹ classified by
  holonomy, the degree-2 differential-cohomology specialization, and the
  explicit boundary between the ordinary truncated-sSet operations and a
  homotopy-sensitive setting.
- [`notes/no-nothing-no-thing.md`](notes/no-nothing-no-thing.md) —
  foil note (Sept 24, 2026). Takes the owner's "no nothing, no thing" as an
  axiom on ∅ ⊣ ∗. Read literally it kills the chosen functor's image (and
  its codomain only under a generation hypothesis). Read as pointedness it
  exits the topos. Reversible becoming forces higher
  structure; selecting the free stable construction lands on spectra and
  𝕊. It also places Cox, the codomain ladder (Hopf invariant
  one) and chromatic cardinalities (height-n |BG| = n-torus Dijkgraaf–Witten
  for p-groups) relative to that. Red-legged; W-0012–W-0020, OP-18–OP-20; obstacles to physical content filed as OP-21–OP-23.
- [`notes/shadow-of-the-octonions.md`](notes/shadow-of-the-octonions.md) —
  foil note (Sept 24, revised Oct 5, 2026). 𝕆's associator carves out
  ℍ-slices (Harvey–Lawson), which is where G₂-compactified M2s live.
  Exceptional Jordan possibility composes with finite classical control
  but no non-classical partner (Barnum–Graydon–Wilce). This rank/specialness
  obstruction is not yet identified with the associator. Genericity does
  not pick compact 𝕆; definiteness and formal reality do, while the bridge
  from positive plausibility remains open. Red-legged; W-0021–W-0025.
- [`notes/epigraphs.md`](notes/epigraphs.md) — the project's epigraphs
  and the state of their attribution.
- [`notes/project-complexity-handoff.md`](notes/project-complexity-handoff.md) —
  artifact/dependency map for the post-push complexity review: which
  mechanisms are mathematically necessary, epistemically protective,
  pedagogically valuable, or merely procedural.
- [`notes/computational-m-theory-and-m-computer.md`](notes/computational-m-theory-and-m-computer.md) —
  sidebar / future research note (Dec 7, 2026; non-canonical): compares
  Ben Diamond's Lean-gated horizontal atlas (`hodge.computer`), candidate
  horizontal `m.computer` tracks (CY4 fluxes/cohomotopy, spectral
  sequences, super-\(L_\infty\) certificates), and Urs Schreiber's vertical
  obstruction-chasing ladder (`The I8 Project`, W-0033), plus verification
  trade-offs relative to `pistol` (no change to decision N6).
- [`notes/thread-p-updating-and-controls.md`](notes/thread-p-updating-and-controls.md) —
  Thread P workstream (Dec 9, 2026; W-0037): `OP-8` orthogonality of the
  distribution monad `D` to the modal ladder (with `D_{≤1}`, `FinStoch_±`,
  and `FinRel_total` false controls), `OP-9` universal broadcasting forcing
  Choquet simplices vs. Quantum Monadology, Peirce irreversibility and
  exact Jordan–Lüders / Jordan–Petz Bayesian inversion across all four
  `𝔥₃(ℝ, ℂ, ℍ, 𝕆)` vs. the non-self-dual square gbit, and `OP-10` GKS
  audited against 4 false-control algebras.
- [`notes/one-summit-cone-and-updating.md`](notes/one-summit-cone-and-updating.md) —
  Thread P Track 1 (Dec 13, 2026; W-0040, `OP-11`/`OP-12`/`OP-23`): exact `ℚ`
  unification of the symmetric possibility cone and Baez–Huerta future
  lightcone `𝔥₂(𝕂)⁺ ↪ 𝔥₃(𝕂)⁺`, Jordan–Lüders filters as `SO₀`/`Spin₀` boosts,
  Freudenthal `X^# = 0` as the `d = 3, 4, 6, 10` `3-ψ`'s rule, and exact
  10-variable polynomial proof mapping Harvey–Lawson's associator directly
  into Glennie `G₈`.
- [`notes/mixed-state-branes-and-attractors.md`](notes/mixed-state-branes-and-attractors.md) —
  Thread P Track 2 (Dec 13, 2026; W-0041, `OP-12`): `det(X) > 0` Sylvester
  orbits (`F_{4(-52)}` vs. `F_{4(-20)}` vs. split `E_{6(6)}`), non-associative
  Peirce–Schur complements, 5D `N = 2` magical black-hole attractor whitening,
  all-orders `𝕂H²` non-BPS flat moduli, and the octonionic Peirce Second Law.
- [`notes/cayley-dickson-reflection-and-real-forms.md`](notes/cayley-dickson-reflection-and-real-forms.md) —
  Thread P Track 2B (Dec 13, 2026; W-0042, `OP-12`): exact rational
  Cayley–Dickson `ℤ₂`-involution `γ` and Weyl–Berger reflection `𝒲` bridging
  split `E_{6(6)}` and compact `E_{6(-26)}` across their identical `38`-dim
  quaternionic spine `𝔰𝔲*(6) ⊕ 𝔰𝔲(2)`.
- [`notes/triality-and-summit-triple.md`](notes/triality-and-summit-triple.md) —
  Thread P Track 3 (Dec 23, 2026; W-0043, `OP-17`): exact `𝔱𝔯𝔦(𝕂)` ladder
  `(0, 2, 9, 28)`, unique simple `D₄` triality, three `S₃`-conjugate
  `Spin(9)_k` / `𝔰𝔬(9, 1)_k` lifts, inner `S₃ ⊂ Int(E₈)` in Barton–Sudbery
  `𝔏₃(𝕆, 𝕆)`, and four false controls including the rootless Leech lattice
  `Λ₂₄`.
- [`notes/classical-interface-and-selection.md`](notes/classical-interface-and-selection.md) —
  Thread P Track 4A (Dec 30, 2026; W-0044, `OP-21`/`OP-22`/`OP-24`):
  sharpened BGW axiom audit, refutation of invariant averaging as a selection
  substitute on `S⁶` and `𝕆P²`, exact `SU(3)_c` / SM Reading 1 & 2 boundary in
  one real `𝔥₃(𝕆)`, and 9-stabilizer idempotent Jordan conditional expectations
  `E_G` with generalized Hadamard monotonicity and Jordan–Petz sufficiency.
- [`notes/glennie-luders-filter-decomposition.md`](notes/glennie-luders-filter-decomposition.md) —
  sidebar note (Dec 30, 2026): 64-configuration single-qutrit spin-1
  Lüders–Peirce decomposition of Glennie `G₈` and its `γ`-even associative
  closure boundary (`W-0044` §5.6).
- [`notes/reading-boundary-and-enlargements.md`](notes/reading-boundary-and-enlargements.md) —
  Thread P Track 4B (Jan 1, 2027; W-0045, `OP-24`/`OP-12`/`OP-17`): exact
  `ℚ`/`ℚ[i]` enlargement boundary across `𝔥₃(𝕆)_ℂ`, `56`-dim `ℱ(𝔥₃(𝕆))`
  (`𝔢_{7(-25)}`), `248`-dim real `𝔢_{8(-24)}` (Distler–Garibaldi mirror wall),
  external `SL(2, ℂ)_ext × E_{6(-78)}` / bi-Cayley `W`, Krasnov `Spin(11, 3)`,
  `K(E₁₀)`, `FC3` doubling, the 4-rung Weyl–Berger tower `F₄..E₈`, and the
  unified `dim V^{\mathfrak{k}}` salient-cone cutoff.
- [`notes/homotopy-bridge-and-stabilization.md`](notes/homotopy-bridge-and-stabilization.md) —
  Thread P Track 5 (Jan 1, 2027; W-0046, `OP-22`/`OP-11`/`OP-26`, `P-01`–`P-04`):
  exact `𝔽₂`/`ℤ`/`ℚ` homotopy bridge covering the `OP-22` Exact Splitting
  Dichotomy (`Σ^∞` splits iff `d ∉ {2, 4, 8}`), the `OP-11` / `W-0015` Milnor
  cobar & Adams–Atiyah height-1 `K`-theory audit (shared object-level Hurwitz
  root, zero cone-to-cohomotopy morphism functor), the `OP-26` `[G01]` Renewed
  Hypothesis H 7-CICY₄ 3-vs-4 slab parity split, unconditional Meyer-theorem
  Hodge-filtration blindness on `T(M₆)`, `H⁸(BSpin(8); ℚ) = 𝟏 ⊕ 𝟐` triality
  refinement & `W-0044` interface independence, and cross-track consolidation
  (`D_{2k} ≡ |im J_{4k−1}|`, `Ψ : span{e₁, e₂, e₃} ≃ H⁸(BSpin(8); ℚ)` vs.
  inner `γ = exp(π H₂)`).
- [`AGENTS.md`](AGENTS.md) — the schema layer: standing instructions that
  make any agent a disciplined maintainer of the layers below (read first,
  every session).
- [`wiki/`](wiki/README.md) — the labeled knowledge base: atomic claims
  from the project's dialogues, each carrying provenance (sourced vs
  LLM/human conjecture, with transcript pointers), verification
  (llm-checked through formally-verified), and grade; with
  [index](wiki/INDEX.md), [Rosetta tables](wiki/rosetta.md),
  [prediction ledger](wiki/ledger.md), [log](wiki/log.md), transcript
  registry, and a deterministic lint (`node wiki/lint.mjs`). The spec never
  cites the wiki.
- [`epics/`](epics/) — gate-A briefs and plans for the standing epics:
  the daily gated-epic loop ([Epic 1](epics/epic-1-daily-gated-epics.md)),
  the knowledge base ([Epic 2](epics/epic-2-knowledge-base.md)), the
  constraint-intersection pivot
  ([Epic 3](epics/epic-3-constraint-intersection-pivot.md)), and the
  Rosetta table with its prediction ledger and blind tests
  ([Epic 4](epics/epic-4-rosetta-table.md)); ready to mirror into GitHub
  issues on owner approval.
- [`skills/pistol-tutor/`](skills/pistol-tutor/README.md) — inward-growing
  dialectical tutor skill (`SKILL.md`, with repo-local symlinks under
  `.claude/skills/` and `.agents/skills/`): interpolates smoothly along
  `α ∈ [0, 1]` across Socratic, Socgelian, Hegcratic, and Hegelian modes,
  grounded in Lawvere's objective/subjective logic and Pistol's grade
  discipline, for ladder ascent, catch-up diffs, and frontier drills.

## Dev shell

Toolchain is a Nix flake + direnv (same pattern as `~/repos/nix-config#devshell`). There is no global Node.

```bash
direnv allow
node examples/run.mjs              # all groups, reported separately
node examples/run.mjs core         # spec 00–02 finite-model gate
node examples/run.mjs exploratory  # OP/wiki research computations
node wiki/lint.mjs
node wiki/lint-test.mjs
```

## License

Text, specs, and notes (everything except code) are licensed under
[CC BY 4.0](LICENSE). Code — the explorer, the executable examples, and
agent skills (`skills/`) — is licensed under [MIT](LICENSE-MIT).

## Where things stand

Phase 0 is **closed** by owner exit decision (October 5, 2026). Its exit
criterion is met: notation is frozen and rungs 0–1 are checkable by a
category-literate reader. The
notation register, rung-0/1 specs, three-track text, Sierpiński explorer,
finite-model checks, and open-problems register exist. The spec's central
early finding is that the named ladder sits inside a model-dependent level
lattice: rung 1 is the first Aufhebung in sSet, but the open arm of the
Sierpiński diamond resolves first.

P0.7 ran on August 12, 2026 and passed after three Breaks and four
Underpriced findings were fixed or narrowed
(`reviews/phase-0-red-leg.md`). The owner judges the educational component
good enough for this gate without treating exposition as ever finally
complete. Phase 1 begins with the cohesive rung.

Proof-assistant work is descoped (roadmap draft 1.2, decision N6): the July
2026 toolchain survey showed Agda's `--cohesion` is a bolt-on (no native ♯,
no ʃ, infective flags), so proofs stay pen-and-paper—kept honest by being
written self-evidently clearly, by computing every finite-model claim, and
by adversarial review. Formalization frameworks stay on a watch list for the
Phase 2 gate; examples above the finite rungs are added only when they remain
cheaper than the mathematics they illuminate.
