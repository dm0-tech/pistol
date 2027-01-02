# Open Problems

*Maintained, public. Seeded from `objective-logic-roadmap.md` §4.3. Each item
carries a grade — **established** / **claimed** / **conjectural** / **open** —
and a note on which phase it blocks or informs. Phase 0 closed on October
5, 2026; claims above its scope remain graded against their cited sources
until the destination-phase spec treats them.*

## Formalization

- **OP-1. Internal universes for ♭.** Licata–Orton–Pitts–Spitters show a no-go
  for naive internal universes in models with ♭; workarounds exist. What is
  the precise statement of the obstruction? *Grade: established (the no-go);
  open (best workaround). Watch item since the draft-1.2 formalization
  descope — relevant again only if formalization is readopted at the Phase 2
  gate.*
- **OP-2. Substitution-stability for the elastic modalities.** ℜ, ℑ, & as
  type-formers: which have a known judgmental discipline, which don't?
  *Grade: open. Watch item (see OP-1); part of the Phase 2 framework
  re-assessment.*
- **OP-3. Is Aufhebung statable internally?** Or is it irreducibly
  external/2-categorical (mode-theory-level)? *Grade: open. Central to Phase 2.*
- **OP-4. The fermionic modality ⇉ in existing syntax.** Does any current
  type theory accommodate it? *Grade: open. Phase 4; watched via Narya/H.O.T.T.*

## Physics endpoint

- **OP-5. Rheonomy-as-modality coverage.** Beyond the flagship cases, to what
  extent has the modal characterization been checked against D'Auria–Fré?
  The Giotopoulos–Sati–Schreiber super-embedding work is the live frontier.
  *Grade: claimed. Phase 4.*

## Conceptual (from roadmap §1.1)

- **OP-6. Where does time live?** Is ʃ-as-ℝ¹-localization the right formal
  home of physical time, or does it belong to the elastic rung's jet/PDE
  structure, or Lawvere's dynamical-systems toposes? *Grade: conjectural. Phase 1 essay.*
  **Initial rung-2 boundary (Oct 5, 2026):** `spec/02-level-2.md` constructs
  abstract shape from `Π₀ ⊣ Disc` and the Sierpiński model reads it as
  freezing the target of one transition. Neither fact identifies shape
  with physical time. Shulman's real-cohesion result requires the further
  assertion that shape is localization at ℝ; the physical question remains
  open.
  **Clarification (Dec 9, 2026):** “God-given time” names the hoped-for
  result, not a property already supplied by a modality. Guarded `later`
  borrows a stage order; real-cohesive shape borrows a line for
  localization; modular flow borrows a state and remains reversible;
  decoherence borrows a frame. A successful account may show that such
  roles are different internal readings of one selected geometry, but it
  must not install a clock, orientation, state, or execution command while
  claiming to derive it.
- **OP-7. Does the Wheeler reading survive precision?** "It from bit,
  transformationally" as a defensible formal claim rather than a slogan.
  *Grade: conjectural. Phase 1 essay.*
  **S⁴ test (Oct 5, 2026; W-0028).** “Possibility, incarnate” remains
  structural. Mosseri–Dandoloff's oriented Hopf map turns a chosen
  two-qubit state into S⁴ coordinates with
  c²=x₃²+x₄², but this uses a bipartition, complex structure and fibre
  orientation not supplied by bare S⁴. Globally, Hypothesis H supplies a
  twisted cocycle represented by a section of an associated S⁴-bundle,
  considered up to homotopy. An ordinary map χ:X→S⁴ requires a
  trivialization of the twist; flatness alone does not suffice. This and
  the C-field flux character do not yet supply the extra two-qubit data.
  If the target-bundle data alone is to carry the Born reading, its
  twist/equivariance must canonically reduce to a
  subgroup preserving the separable S² and concurrence foliation, making
  the corresponding fibrewise function gauge invariant. Extra physical
  fields could instead supply such a reduction. Until either mechanism is
  exhibited, the reading adds no constraint beyond the geometry.

## Thread P (from roadmap §1.3)

- **OP-8. Is Ω → probability monad an Aufhebung?** In any precise sense — or
  does it attach to the ladder differently, or not at all? *Grade: resolved
  (orthogonal Markov enrichment, not an Aufhebung; December 9, 2026;
  `notes/thread-p-updating-and-controls.md`, W-0037). Thread P3.*
  On `Set` (relative monad `FinSet -> Set`) and `𝒮₂`, the finite-support
  probability distribution monad `D` preserves `∅` and `1` and commutes up
  to natural isomorphism with all five `𝒮₂` modalities (`ʃ, ♭, ♯, □_open, ▷`),
  **but is not an Aufhebung or modality**: `μ_X : D(D(X)) → D(X)` is
  non-injective (`|X| ≥ 2`), `D(X × Y) ≇ D(X) × D(Y)` (fiber = classical
  correlation), and `D(Ω) = [0,1]` exits `Ω`. Standing false controls
  isolate what forces `[0,1]`: `D_{≤1}` breaks `∅`/`1`/causality; signed
  quasi-probabilities (`FinStoch_±`) satisfy all Markov-category axioms and
  break at conditionals (`[[1, −1], [1, 0]]`); Boolean/possibilistic
  (`FinRel_total`, Fritz's `FinSetMulti`) passes Markov + all conditionals
  (15/15 on `2×2`) and breaks only at cancellative/non-idempotent addition.
- **OP-9. Markov-categorical vs quantum-monadic faces.** How do the two
  presentations of forced probability (Fritz/Cho–Jacobs synthetic probability;
  Sati–Schreiber Quantum Monadology) relate formally? *Grade: resolved
  (simplicial sub-doctrine vs. context-indexed Frobenius copy; December 9,
  2026; `notes/thread-p-updating-and-controls.md`, W-0037). Thread P3.*
  Universal affine broadcasting `Φ : K → K ⊗_max K` forces `K` to be a
  finite-dimensional simplex (Barnum–Barrett–Leifer–Wilce 2007; elementary
  iterated-tensor proof + Choi multiplicative-domain proof; blocked on
  `𝔥₂(ℝ, ℂ, ℍ, 𝕆)` and the square gbit). Thus Markov categories house the
  classical simplicial sub-doctrine with global `copy`, while Quantum
  Monadology restores `copy`/`del` only on a classical measurement context
  `W` via a Frobenius monad (encoding lifting/collapse, with Born
  probabilities from the dagger/inner-product structure).
- **OP-10. Goyal–Knuth–Skilling, categorically.** Does the complex-amplitude
  forcing derivation admit a clean Markov-categorical or dagger-categorical
  restatement? *Grade: narrowed (audited against 4 false controls; December 9,
  2026; `notes/thread-p-updating-and-controls.md`, W-0037). Thread P4.*
  Theorem 2 rules out a global Markov-categorical restatement. Among the
  three 2D commutative associative real algebras `ℝ[u]/(u² = α)`
  (`α ∈ {−1, 0, +1}`), multiplicative quadratic norm holds in all three;
  split-complex fails both positivity of `N_{+1}` and faithfulness/zero-divisor-freeness
  (`(1+j)(1−j)=0`), dual numbers fail faithfulness, **both `ℝ` and `ℍ`**
  satisfy GKS's actual axioms (commutativity is assumed only for parallel
  `⊕`, not series `⊙`) and are excluded only by the explicit `dim = 2` pair
  postulate (unlike `W-0035`'s dynamic selection), and `𝕆` breaks
  associativity of `⊙`.
- **OP-11. One summit or two?** Are the Solèr/Hurwitz terminus of the codomain
  ladder and the Baez–Huerta brane-scan terminus of the geometric ladder
  formally the same fact or merely parallel? *Grade: partially unified
  (algebraic cone & updating side established; homotopy/cohomotopy bridge
  open; December 13, 2026; `notes/one-summit-cone-and-updating.md`, W-0040,
  Issue #23). Thread P4.*
  Across `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}` (`d = 3, 4, 6, 10`), the symmetric possibility
  cone (`W-0037`) and the Baez–Huerta future lightcone are literally the same
  cone `𝔥₂(𝕂)⁺ ↪ 𝔥₃(𝕂)⁺` (`det(s s†) = N(u)N(v) − N(u v̄) ≡ 0` iff Hurwitz;
  parity refinement of `PR #21`: `det(−id_V) = (−1)^d` requires a spatial
  reflection at `d = 3` odd, not at `d = 4, 6, 10` even; broken on sedenions
  `𝕊₁₆` and split `𝕆_s`). On every Euclidean spin factor `JSpin_{n+1}`, any
  interior Jordan–Lüders filter equals `P(e^{1/2}) = √det(e) Λ_boost(η, n̂)`
  with `η = ½ ln(λ₁/λ₂)` (universal across `n ≥ 1`, zero continuous boosts on
  the square gbit `C_□`); inside `𝔥₃(𝕂)⁺`, pure boosts `P(A ⊕ e₃)` (`A ∈
  𝔥₂(𝕂)⁺` positive definite, `det A = 1`) lift simultaneously to `SO₀(n+1, 1)`
  on `V₁` and half-rapidity `Spin₀(n+1, 1)` on `V_{1/2}` via left
  alternativity and Middle Moufang, with finite compositions generating
  `Spin₀(n+1, 1)` (`examples/run.mjs` [W-0040]).
  **Thread P Track 5 resolution of the homotopy half (January 1, 2027; `notes/homotopy-bridge-and-stabilization.md`, `W-0046` [checked], Issue #38, `P-01 = hit`):** Audited `W-0015` via exact `𝔽₂` Milnor cobar `Ext^{1..3}` through `t = 17` (`h₀ h₃² ≠ 0` over `266`-row rank-`252` `C²_{17}`, killing `h₄`) and Adams–Atiyah height-1 `K`-theory (`v₂(3^m − 1) ≥ m ⇔ m ∈ {1, 2, 4}`; `D₂ = 12 = ½|im J₃|` & `D_{2k} ≡ |im J_{4k−1}|` for `k = 2..6`). On `𝕂P² = S^d ∪_{h_𝕂} D^{2d}`, non-compact `Spin₀(d+1, 1)` Jordan–Lüders boosts strictly break the metric Hopf sphere while preserving conformal Middle–Moufang intertwining `(M z)(M z)† = P(M)(z z†)` on `ℝ, ℂ, ℍ, 𝕆` (broken in `𝕊₁₆`), and three exact obstructions block any cone-to-`e`-invariant/cohomotopy morphism functor: `str₀` perfectness `dim [𝔤, 𝔤] = {8, 16, 35, 78}`, `π_{d−1}(K_d)` annihilation (`π₇(F₄) = 0` per Mimura 1967 Table p. 131 + `𝕆P²` CW exact sequence), and non-Hurwitz `JSpin_{n+1}` boosts (`n = 3, 5, 6, 7, 16`). Thus `OP-11` resolves cleanly: **one common object-level Hurwitz root, zero morphism-level functor** (`examples/run.mjs` [W-0046]).
- **OP-12. The exceptional Jordan algebra's other face.** What, if anything,
  does its possibility-calculus correspond to on the geometric side of the
  summit? *Grade: resolved at algebraic & 5D `N = 2` magical-supergravity
  levels (both pure-state `X^# = 0` and mixed-state `det(X) > 0` established;
  11D M-theory UV origin of compact `E_{6(-26)}` vs. toroidal split `E_{6(6)}`
  and gravitational meaning of Jordan–Petz recovery remain open; December 13,
  2026; `notes/one-summit-cone-and-updating.md` / W-0040 / Issue #23;
  `notes/mixed-state-branes-and-attractors.md` / W-0041 / Issue #25). Thread P4.*
  1. *Pure-state boundary (`X^# = 0`, Track 1 / `W-0040`):* On the affine chart
     `γ = 1` of `𝕂P²`, `X^# = 0` is literally equivalent to Baez–Huerta's
     `d = 3, 4, 6, 10` supersymmetry triple: `A = ψ ψ†`, `det(ψ ψ†) = 0`
     (Hurwitz), and `−(ψ ψ†)~ ψ = ([u, v̄, v], [v, ū, u])ᵀ = 0` (the `3-ψ`'s
     rule for super-Yang–Mills and the super-Minkowski `L_∞` 3-cocycle; at
     `γ = 0`, `X^# = 0` gives `𝕂P¹`).
  2. *Mixed-state interior (`det(X) > 0`, Track 2 / `W-0041`):* Under
     `Str₀(𝔥₃(𝕂))`, Sylvester inertia splits `det > 0` into compact `1/2`-BPS
     `𝔥₃(𝕂)⁺` (`F_{4(-52)}` at `𝕆`) vs. noncompact non-BPS `(+, −, −)`
     (`F_{4(-20)}` with `[𝔭, 𝔭] ⊂ 𝔰𝔬(9)`), whereas split `E_{6(6)}^0` on
     `𝔥₃(𝕆_s)` (5D `N = 8` / 11D M-theory on `T⁶`) rotates `I ↦ diag(−1, −1, 1)`
     into one `1/8`-BPS orbit `E_{6(6)}/F_{4(4)}` (`𝔣_{4(4)}` inertia `(28, 24)`).
     The non-associative Peirce–Schur complement `det(X) = γ det(A − γ⁻¹ ψψ†)`
     identifies interior mixed states with `Spin₀(9, 1)`-covariant massive 10D
     composites (`M_B² = det(X)/γ > 0`; broken in `𝕊₁₆` with Schur defect `−4`
     on `A = ψψ†`, while split `𝕆_s` preserves Schur and breaks positivity). In
     5D `N = 2` magical supergravity, GST's metric `a_{IJ}(h) = (1/3) Tr(E_I,
     P(h⁻¹) E_J)` turns `V_BH` into `3 ‖P(h^{1/2}) Q‖_F²`, so the unique
     `1/2`-BPS attractor **is** Jordan–Lüders whitening `h_* = det(Q)^{1/3} Q⁻¹`
     (`0` flat moduli) while non-BPS `(+, −, −)` has exact all-orders flat
     moduli `h(t) = P(h_*^{1/2}) e^{2 t Y}` (`Y ∈ V_{1/2}(e₁)`) generating `𝕂H²`
     (`F_{4(-20)}/Spin(9)` at `𝕆`) via the fundamental identity and
     Shirshov–Cohn. Finally, `S_BH = π √det(X)` is **not** `S_vN` (rank-blind,
     boost-invariant), but Peirce decoherence obeys the octonionic Hadamard /
     Peirce Second Law `det(Φ(X)) > det(X)` simultaneously with `ΔS_vN > 0`
     exclusively on compact `𝔥₃(𝕂)⁺` (broken on non-BPS `(+, −, −)` and split
     `𝔥₃(𝕆_s)`; `examples/run.mjs` [W-0041], red-legged in
     `reviews/mixed-state-branes-red-leg.md`).
  3. *Real-form reflection bridge outside truncation (Track 2B / `W-0042`, Issue
     #27, `notes/cayley-dickson-reflection-and-real-forms.md`):* Compact
     `E_{6(-26)}` octonionic magical `N = 2` supergravity does **not** truncate
     from split `E_{6(6)}` 5D `N = 8` / 11D M-theory on `T⁶` (`dim F_{4(-52)} =
     52 > 36 = dim USp(8)`; Borsten–Duff–Lévay 2012, §4.1; Günaydin & Kidambi
     2024, §5 & §13). Instead, the Cayley–Dickson `ℤ₂`-involution `γ(a, b) =
     (a, −b)` splits both `𝔥₃(𝕆)` and `𝔥₃(𝕆_s)` as `15_+ ⊕ 12_-` over the
     **identical** 15-dim quaternionic spine `𝔥₃(ℍ)` and grades both 78-dim
     structure algebras over the **identical** 38-dim even subalgebra `𝔤₀ =
     𝔰𝔲*(6) ⊕ 𝔰𝔲(2)` (Yokota 1990, Thm. 3.5.8). The purely rational
     Weyl–Berger reflection `𝒲([A, B; C, D]) = [A, −B; C, D]` (`M₀ + M₁ ↦
     M₀ + i T_γ⁻¹ M₁ T_γ`, `det_𝕆(T_γ X) = det_{𝕆_s}(X)`) maps `𝔢_{6(-26)} ↔
     𝔢_{6(6)}` bijectively while flipping `[𝔤₁, 𝔤₁]` and swapping the 40-dim
     odd trace-form inertia `(12, 28) ↔ (28, 12)` (`(26, 52) ↔ (42, 36)`),
     explaining both the `(15, 0) + (0, 12)` split GST metric and why
     `L_{E₁₂(e₄)}` flips from a compact `𝔲𝔰𝔭(8)` orbit-collapsing rotation
     (`Tr = −6`) to a noncompact `E_{6(-26)}/F₄` hyperbolic boost (`Tr = +6`).
     The lower Cayley–Dickson rungs (`d = 2, 4`) all truncate from `E_{6(6)}`
     via the explicit subgroup chain `SL(3, ℝ) ⊂ SL(3, ℂ) ⊂ SU*(6) ⊂ (E_{6(6)})^γ
     ⊂ E_{6(6)}` (compact factors `3, 8, 21 ≤ 36`), making `𝕆` (`52 > 36`) the
     unique real-form fork; Hull's internal Peirce/timelike flip `σ = diag(1, 1,
     −1)` has balanced `(16, 16)` odd inertia and changes only `USp(8) →
     USp(4, 4)` inside fixed `E_{6(6)}` (`examples/run.mjs` [W-0042], red-legged
     in `reviews/cayley-dickson-reflection-red-leg.md`).
  4. *4-rung magic-square lift & cone cutoff (Track 4B / `W-0045`, Issue #35,
     PR #36, `notes/reading-boundary-and-enlargements.md` §4.4, §5.1–§5.3):*
     `W-0042`'s Cayley–Dickson involution `γ = I₂₇ + 2 H₂² ∈ [𝔰𝔲(3)_c^+,
     𝔰𝔲(3)_c^+] ⊂ SU(3)_c` and rational Weyl–Berger reflection `𝒲` lift
     canonically across all **four** split-second-factor rungs `M(𝕆, 𝔸_s) ↔
     M(𝕆_s, 𝔸_s)` (`F₄ ↔ F_{4(4)}`, `E_{6(-26)} ↔ E_{6(6)}`, `E_{7(-25)} ↔
     E_{7(7)}`, `E_{8(-24)} ↔ E_{8(8)}`), sharing the identical quaternionic
     spines `𝔰𝔭(3) ⊕ 𝔰𝔲(2)`, `𝔰𝔲*(6) ⊕ 𝔰𝔲(2)`, `𝔰𝔬*(12) ⊕ 𝔰𝔲(2)`, and
     `𝔢_{7(-5)} ⊕ 𝔰𝔲(2)`, swapping odd inertias identically (including all
     `61,504` basis pairs on `𝔢_{8(-24)} ↔ 𝔢_{8(8)}`), and embedding the
     `FC2` Freudenthal algebras `K = ℂ` (`𝔰𝔲(3,3)`) and `K = ℍ` (`𝔰𝔬*(12)`)
     as literal matrix subspaces inside `𝔢_{7(-25)}`. Conversely, Euclidean
     Jordan cone positivity dies identically above `𝔥₃(𝕆)` (`dim V^k = 0` on
     `𝔥₃(𝕆)_s`, `𝔥₃(𝕆)_ℂ`, `56`-dim `ℱ(𝔥₃(𝕆))`, and `248`-dim `𝔢_{8(-24)}`,
     with `exp(π Z₀) = −I₅₆` on `56`).
  5. *Remaining open boundary:* any dynamical M-theory / double-copy / ExFT UV
     mechanism selecting the compact `E_{6(-26)}` real form (realizing `𝒲`
     physically) and any gravitational reading of Jordan–Petz recovery
     `ℛ_{ρ, ℰ}` remain open.

## Spec-internal

- **OP-15. The resolution-clause fork. RESOLVED (July 11, 2026).** D0.4
  defines i ≪ j by i ≼ j plus the single nonautomatic clause
  ◯ⱼ□ᵢ ≅ □ᵢ; the question was whether the literature adds the companion
  □ⱼ◯ᵢ ≅ ◯ᵢ — the two variants give different Aufhebung answers in 𝒮
  (`spec/01-level-1.md` §5.4). All three parts are now discharged from
  primary sources:
  1. *Clause question:* order plus one additional clause, unanimously
     (Lawvere 1991 Como / 1992 /
     2009; Kennett–Riehl–Roy–Zaks 2011; Marmolejo–Menni "Level ε"; Menni
     TAC 2019; nLab "Aufhebung"). The companion clause is the nLab's
     separate notion of *co-resolution*, never part of the Aufhebung. Hence
     0̄_𝒮 = the open level (Prop 1.13), consistent with nLab's ⊥-scattered
     result (Aufhebung of ∅ ⊣ ∗ is the ¬¬-subtopos).
  2. *Order question:* sources order levels by subtopos inclusion and state
     equivalence with containment of both modal images (Menni 2019 p. 715;
     Lawvere 1991); D0.3 cites this as *claimed* and never relies on it.
  3. *sSet classification:* verified against Kelly–Lawvere 1989 Thm 4.4
     (original scan) and proved self-containedly via the idempotent ideals
     of Δ (`spec/01-level-1.md` Lemmas 1.12a–b); no exotic level below the
     0-skeletal one; Marmolejo–Menni's "level ε" degenerates to level 0 in
     sSet.
  Residue for the red leg: the D0.4 source note and Lemma 1.12a citation
  were independently re-verified during P0.7. That review also repaired one
  residual defect: way-above's “above” relation is reflexive, so an
  Aufhebung need not be strictly higher (erratum E5). *Grade: resolved.*

- **OP-25. What is the next level after the inner-shape rung?** The initial
  rung-2 theorem (`spec/02-level-2.md`) produces the inner modality
  `ʃ ⊣ ♭` from a triple whose fully faithful functor is in the middle.
  D0.2 levels are outer-shape essential subtoposes, so D0.3 ordering and
  D0.4 Aufhebung do not apply to this pair. In 𝒮 the pair crosses the
  open/closed diamond: `ʃ = ◯_open`, `♭ = □_closed`. Is there a canonical
  essential subtopos that should be called the next *level*, or should the
  roadmap track inner rungs and levels on separate axes? A related stronger
  question is which lex/disjointness, crisp-group, or stable hypotheses
  promote the bare unity to a fracture theorem. *Grade: open. Phase 1;
  source boundary in `notes/rung-1-to-2-research-dossier.md`.*

## Wheeler / self-reference (from `notes/bootstrap-stones.md`)

- **OP-13. The Löb question.** Does the "later" modality ▷ (topos of trees,
  guarded recursion) occupy a definite position relative to a cohesion
  ladder? Can Löb induction be consistently adjoined to cohesive HoTT, and
  does any of ♭, ♯, ʃ validate or refute a Löb-type axiom? Includes the
  "modal Lawvere theorem" sub-question: which modalities preserve/reflect
  point-surjectivity. Wheeler's 1989 agenda item Four cites the GL
  literature directly, so this is his exhortation transcribed into our
  setting. *Grade: conjectural. Cross-references the Aufhebung thread;
  candidate Phase 2 side-quest.* **Sharpened (July 14, 2026):** 𝒮 is the
  two-stage truncation of the topos of trees (modulo a variance dictionary
  to be pinned), so Ω_𝒮's third truth value "later" is ▷'s two-stage
  shadow. The finite attack was to distinguish the later endofunctor,
  `next`, and its induced Ω-operator in the 2-/3-/4-stage truncations, then
  locate the later structure against the level diamond of
  `spec/01-level-1.md` §4. The endofunctor is not idempotent, so it is no
  level's modality; the question is its typed relation to the open level
  and whether any level modality validates or refutes a Löb-type axiom.
  **Bounded result (August 12, 2026):** independent finite-sieve
  enumeration, the 2/3/4-stage Ω counts, predicate-level later action, and
  exact variance dictionary are implemented in
  `examples/src/guarded.mjs`; a separate object-level witness shows the
  later endofunctor is non-idempotent and kills the naive identification
  with a level modality. The script does not test Löb's rule. The broader
  typed-relation and Löb questions remain open. See
  `notes/internal-language-and-room-for-two.md` §4.
  **Workstream 1 verdict (December 8, 2026; `notes/guarded-hinge-toy-model.md`,
  `reviews/ws1-guarded-hinge-red-leg.md`, W-0034):** split result after
  red-leg audit. *Negative (individual modalities):* in any Heyting
  algebra, an idempotent map validating weak or internal Löb must be
  constant ⊤ (and deflationary idempotents force ⊥ = ⊤), so no single
  non-degenerate Lawvere–Tierney topology and none of ♭, ♯, ʃ individually
  validates Löb (note also that ♭ on `Sub(*)` in `𝒮_2` admits no internal
  extension `Ω → Ω`). *Positive (non-commuting composite):* in `𝒮_2`, the
  object-level composite of the two idempotent cohesive modalities realizes
  the later endofunctor itself — `♯ ∘ ʃ ≅ ▷` on all objects and `Ω` while
  `ʃ ∘ ♯ ≅ ∗`; in `𝒮_n` (`n ≥ 2`), `▷ = j_0 ∘ j_1 ∘ ··· ∘ j_{n-1}` is the
  non-commuting ordered composite of the `n` atomic LT topologies (with
  `♯_n ∘ ʃ_n = ▷^{n-1}`), `▷` is the pointwise join of the `F_{n+2}` LT
  topologies `≤ ▷`, and their LT-lattice join is degenerate ⊤
  (`examples/src/guarded-hinge.mjs`, `examples/run.mjs` [W-0034]). The
  individual-modality sub-question is disposed negatively; whether
  non-commuting cohesive composites generate guarded/Löb dynamics in
  richer cohesive ∞-topoi and the modal Lawvere sub-question remain open.
  **Workstream 1B verdict (December 8, 2026; `notes/post-lob-cohesion-and-modular-flow.md`,
  `reviews/ws1b-post-lob-red-leg.md`, W-0035, closing Issue #14):** the cohesive-composite
  route to OP-13 is **closed negatively beyond `𝒮_2`**. `W-0034`'s `♯ ∘ ʃ ≅ ▷` in `𝒮_2`
  depended on `𝒮_2` violating Lawvere's Level-1 primary clause
  (`♯∅ = y a ≇ ∅`). In any cohesive 1-topos or `∞`-topos satisfying
  Aufhebung of becoming (`♯∅ ≃ ∅`), `(♯ ∘ ʃ)(∅) ≃ ∅` (and in any
  differential cohesive `∞`-topos, `&∅ ≃ ∅` follows automatically from
  `♯∅ ≃ ∅`, so `W(∅) ≃ ∅` for every finite differential-cohesive word),
  refuting weak and internal Löb at `⊥` and forbidding guarded fixed-point
  combinators `[W(∅), ∅] → ∅`. In `sSet`, `♯ ∘ ʃ` fails monomorphisms
  (`∂Δ[1] ↪ Δ[1]`), collapses in 2 steps 1-categorically
  (`Disc(2) ↦ coDisc(2) ↦ Δ[0]`), and collapses in 1 step homotopically
  via an explicit extra-degeneracy contracting homotopy on `coDisc(S)`;
  in any cohesive `∞`-topos whose shape is exhibited by an interval `𝔸¹`
  with `[0] ≠ [1] ∈ π₀(Γ(𝔸¹))` (e.g. `Smooth∞Grpd`), `coDisc(A)` is
  `𝔸¹`-contractible for every inhabited `A`, forcing `(♯ ∘ ʃ)²(X) ≃ ∗`
  (`examples/run.mjs` [W-0035]). Only the modal Lawvere sub-question and
  non-cohesive guarded additions remain open.
- **OP-14. Wheeler's clue as a theorem.** State Kheyfets–Wheeler's
  "all law from no law" via ∂∂ = 0 as the theorem it wants to be: the
  brane-scan cocycle conditions (Baez–Huerta; Schreiber's L∞ formulation)
  as the nontrivial solutions of d² = 0 constraints on super-Minkowski
  Chevalley–Eilenberg algebras. *Grade: conjectural. Feeds the Phase 1
  essay and Phase 4; cross-references OP-5, OP-11.*
- **OP-16. The room for two.** Is "containing two independent copies of
  one's own possibility-structure" a formal precondition of
  self-representation? The stones: the 240 unit integral octonions are the
  E8 roots (Coxeter 1946); d = 16 admits exactly two even unimodular
  lattices, E8 ⊕ E8 and D16⁺ (Witt 1941), and heterotic consistency forces
  exactly this pair; Lawvere's diagonal requires a point-surjection
  A → Yᴬ — the universe holding a copy of its own self-transformations
  beside itself. The typed question: a fixed-point or valuation-theoretic
  statement in which second-order possibility (valuing the valuations)
  forces the doubling, with d = 16 as an instance rather than a metaphor.
  Cheapest attacks first: the rootless Leech lattice at d = 24; the generic
  doubling at d = 32 (> 10⁷ classes, King 2003) — any formal claim must
  explain why 16 and not 32, or die. The exponentials-vs-orthogonal-sums
  gap now has a **candidate typing (Aug 20, 2026, W-0006 — "the linear
  bridge")**: for dualizable A the internal hom collapses,
  [A, A] ≅ A* ⊗ A — self-transformation-space as *a copy beside a
  co-copy* — with the ⊕-shadow via hyperbolicization (A ⊕ A* with the
  evaluation pairing; self-duality, i.e. unimodularity, collapsing co-copy
  to copy, giving A ⊕ A at exactly E8); and the regime claim that the
  statement is well-posed only after the ladder's linear/quantum turn. New
  attacks inherited with the typing: the D16⁺/Spin(32)/ℤ₂ necessity
  problem, and the dualizability question (which rung first provides
  duals). A proof that no bridge exists remains an acceptable disposal.
  *Workstream 2 update (Dec 8, 2026; `notes/linear-bridge-attack.md`,
  `W-0006` disposed):* The `W-0006` linear-bridge typing is **refuted and
  disposed** on four independent grounds (7 exploratory checks in
  `examples/run.mjs` [W-0006]): (0) hyperbolicization `H(E₈) = E₈ ⊕ E₈*`
  has signature `(8, 8)` (Witt signature `0`), totally isotropic summands,
  and an explicit `GL₁₆(ℤ)` isometry to `U^{⊕8}` forgetting `E₈`
  completely (never positive-definite `E₈ ⊥ E₈`); (1) `D₁₆⁺` refutes
  doubling necessity in `d = 16` (connected 480-root `D₁₆` graph, no
  rank-8 unimodular sublattice, identical `E₄(q)²` theta series, equally
  heterotic-consistent) and becomes isometric to `E₈ ⊕ E₈` upon adjoining
  `U` (`E₈ ⊕ E₈ ⊕ U ≅ D₁₆⁺ ⊕ U ≅ II_{17,1}`, explicit `GL₁₈(ℤ)` isometry);
  (2) both compact closure and hyperbolicization are dimension-blind across
  `d = 8, 16, 24, 32` (`m_{32} > 4.03 × 10⁷`; `> 1.16 × 10⁹` classes and
  `> 10⁷` rootless per King 2003), with `d = 16` coming externally from
  `26 - 10` conformal anomaly cancellation; and (3) across `W-0019`'s
  base/fibre split, nontrivial dualizability is absent in Cartesian bases
  (`*` only) and in `(\mathrm{Spc}_*, \wedge, S^0)` (`0, S⁰` only), along
  `pistol`'s `Spc → Spc_* → Sp` ladder entering only upon stabilization
  (`Sp`, imposing `A2` and triggering `OP-22`; intermediate `0`-semiadditive
  `CMon(Spc)` supplies only self-dual finite biproducts `1^{\oplus r}`
  without rescuing Pillars 0–2). Red-leg audited in
  `reviews/ws2-linear-bridge-red-leg.md`.
  OP-16 is therefore narrowed: no hyperbolicization or bare-dualizability
  bridge exists, and any surviving formulation must account for both
  `D₁₆⁺` and `d = 16` externally rather than forcing `E₈ ⊕ E₈`.
  *Grade: conjectural (linear-bridge typing refuted/disposed). Thread P4;
  cross-references OP-11, OP-12, OP-17, OP-22; stone S17, W-0003, W-0006
  (disposed), W-0019; `notes/linear-bridge-attack.md`,
  `notes/internal-language-and-room-for-two.md` §5, and
  `notes/direction-review-2026-08-20.md` §4.*
- **OP-17. The triple at the summit (the becoming between the referents).**
  The owner's sharpening of OP-16 (Aug 20, 2026, W-0007): the summit's
  self-reference should *mirror the ladder's own structural setup* — not a
  binary doubling but a ternary form, "the self-reference becomes the
  becoming between the two referents of what has become and what will" —
  with the exceptional trialities hoped to realize it. Candidate typings,
  in order of ownedness: (1) the rung-0 shadow — Ω_𝒮's three-valued bit
  {now, later, never}, the middle value pure deferral (machine-computed,
  spec Prop 0.10, but relative to a supplied stage order); (2) the ladder's
  engine where an essential-subtopos triple supplies unity
  □X → X → ◯X, the object suspended between its two modal referents
  (the inner-shape rung 2 is not another instance of this outer triple);
  (3) the summit candidate — the division-algebra trilinears
  8ₛ ⊗ 8꜀ → 8ᵥ with {Q, Q} = P (Baez–Huerta), *the becoming as the
  vector* (translation carries what-has-become to what-will-become),
  Spin(8) triality as the S₃ symmetrizing referents and becoming; with the
  sub-conjecture of a symmetrization ladder: asymmetric outer triple →
  ambidexterity (ℤ/2, the linear turn) → triality (S₃). Having three
  internal readings is weaker than a symmetry that permutes three slots;
  neither by itself supplies an executed transition or a time orientation.
  The former W-0006 linear-doubling bridge is disposed and is historical
  motivation, not evidence for the middle arrow.   First attacks: E8
  has no outer automorphisms, so the triality must live at the
  Spin(8)/magic-square/𝔥₃(𝕆) level or the phrase is empty; the trilinear
  exists at all four division-algebra rungs (the mirror-of-ascent reading
  survives, summit-exclusivity does not); becoming = translation must
  survive W-0002's variance dictionary; the cheapest full statement is the
  d = 3 real case. *Grade: established (all four first attacks (a)–(d)
  resolved algebraically over exact `ℚ`/`ℤ` in `W-0043`) / open (upward
  functor from `𝒮₂` to `𝔥₃(𝕆)`; dynamical `S₃ → ℤ/2` breaking and arrow of
  time `OP-22`). Thread P4; cross-references OP-13, OP-14, OP-16, OP-22;
  S7, S9, S15, S17; W-0007, W-0043;
  `notes/direction-review-2026-08-20.md` §5,
  `notes/triality-and-summit-triple.md`.*
  **Update (Dec 23, 2026; Thread P Track 3, `notes/triality-and-summit-triple.md`,
  `W-0043`, Issue #29):** All four first attacks (a)–(d) are now resolved
  algebraically over exact `ℚ`/`ℤ` (`examples/src/triality-summit-triple.mjs`,
  `[W-0043]`, red-legged in `reviews/triality-summit-triple-red-leg.md`):
  (a) exhaustive Dynkin search over 31 finite simple types (over `ℂ` /
  compact real forms) isolates `|Out(D₄)| = 6` uniquely vs.
  `Out(F₄) = Out(E₈) = 1`, and in Barton–Sudbery's `248`-dim compact
  `𝔢_{8(-248)} = 𝔏₃(𝕆, 𝕆)` explicit rational inner exponentials
  `Φ_C, Φ_{T₁₂} ∈ Int(𝔢₈)` from `𝔰𝔬(3)_tri = 𝔏₃(ℝ, ℝ)` act as simultaneous
  outer `S₃` triality on both `𝔰𝔬(8)` factors (triality is uniquely outer at
  `D₄` and internalized inside `F₄ ⊂ E₈`); (b) across `ℝ, ℂ, ℍ, 𝕆`,
  `dim 𝔱𝔯𝔦(𝕂) = (0, 2, 9, 28)` (bare-trilinear `(2, 4, 11, 30)`), making `𝕆`
  the unique simple triality algebra (`ℍ` splits into 3 commuting `𝔰𝔲(2)`
  ideals; `d = 3` real rung has `dim 𝔱𝔯𝔦(ℝ) = 0`), while fixing one `e_k`
  breaks `S₃ → ℤ/2` and lifts to three `S₃`-conjugate 45-dim Lorentzian
  subalgebras `𝔰𝔬(9, 1)_k ⊂ 𝔢_{6(-26)}`; (c) `𝒮₂` (`W-0002`, `W-0034`) is
  strictly directed and `S₃` transitivity on `{e₁, e₂, e₃}` blocks an
  invariant Lorentzian frame or time arrow (`OP-22`), so the symmetrization
  ladder is an ordering of symmetry groups rather than an upward functor;
  (d) four standing false controls sharpen the boundary — split `𝔥₃(𝕆_s)`
  keeps `28`-dim `𝔰𝔬(4, 4)` and faithful outer `S₃` (triality does not force
  positivity), sedenions `𝕊₁₆` keep flexible cyclic `Re((xy)z)` yet collapse
  to `16`-dim `𝔤₂ ⊕ 𝔲(1)²`, `d = 3` has `dim 𝔱𝔯𝔦(ℝ) = 0`, and the rootless
  Leech lattice `Λ₂₄` (`det(G) = 1`, `0` roots, `196,560` norm-4 vectors)
  proves rank-24 even unimodularity does not force roots (23 of 24 Niemeier
  lattices have roots, e.g. `E₈³` has 720, whereas `Λ₂₄` has zero roots and
  trivial Weyl group; `S17`). In Track 4B (`W-0045` Theorem 2, Issue #35,
  PR #36), lifting `W-0043`'s inner `S₃ ⊂ Int(𝔢₈)` to non-compact real
  `𝔢_{8(-24)} = 𝔏₃(𝕆_s, 𝕆)` further shows that inner `S₃` rotates the 4D
  Lorentz subalgebra `𝔰𝔬(1,3)` to rank `12` (`15` for all three images) and
  maps bosons `F₀(0,0)` to fermions `F₁(0,0)`, leaving only a `ℤ/2`
  stabilizer `Φ_{T₂₃}` and obstructing an inner `S₃` three-generation family
  symmetry inside `𝔢_{8(-24)}`. What remains open is an upward categorical
  functor from `𝒮₂` to `𝔥₃(𝕆)` and any dynamical mechanism breaking
  `S₃ → ℤ/2` (`OP-22`).

## Foil session (Sept 24, 2026; `notes/no-nothing-no-thing.md`)

- **OP-18. Does descent force 𝕊 over ℤ?** State precisely that counting on
  a site of possibility-spaces which glues along covers must be
  groupoid-valued, so that its group completion is 𝕊 (BPQ) and not ℤ.
  This would turn "𝕊 is initial" from cheap into forced. First test: count
  sections of finite covering spaces. *Grade: conjectural. W-0014.*
- **OP-19. Is reversible becoming forced?** The owner's ontology gives
  pointedness (W-0012). Stability, Σ ⊣ Ω an equivalence, is a second axiom
  (W-0013). Does anything in the ontology, or in Hegel §§176–180, force it,
  or is 𝒮_∗ with the smash product the honest stopping point? If stability
  is granted, what additionally selects the free/initial construction Sp,
  rather than another presentable stable world such as Mod_HR?
  *Grade: open.*
- **OP-20. Height as the dimension of the possibility field theory.** For
  p-groups, height-n cardinality |BG|ₙ equals the untwisted
  Dijkgraaf–Witten number on Tⁿ (W-0018). Do twisted cardinalities
  reproduce twisted Dijkgraaf–Witten (cocycle ω ∈ Hⁿ(BG; U(1)))? And is the
  owner's ontology the (−1) rung of the same ambidexterity ladder in any
  sense stronger than indexing? This is also where amplitudes would first
  enter. The untwisted cardinalities are *counts* (sectors, classes), with
  no inner product, no |ψ|², no ħ. U(1)-twisting is the first place a phase
  appears, so OP-20 doubles as the "counts, not amplitudes" obstacle
  (session T-2026-09-23-A, obstacle 3). *Grade: conjectural.*

### Obstacles to "reality oozing" (owner's challenge, Sept 24, 2026)

*The owner's test: the geometry should "fly off the page" (Wheeler). It
should yield an output about the world that was not put in, such as a
number, a structure (Born rule, signature, arrow of time) or a checkable
prediction. As of this filing the program yields none. The following name
why. The realistic bar is the precedent where stable homotopy has already
met experiment: Kitaev's periodic table (KO Bott periodicity) and the
Freed–Hopkins classification of invertible phases (Anderson dual of the
sphere).*

- **OP-21. Universality versus particularity (the selection problem).**
  𝕊 is initial, so it maps uniquely into every world and singles out none.
  The more forced the object, the less it says about which world. Physics
  enters Sati–Schreiber at a *choice* (4-cohomotopy, S⁴), and nothing in
  the possibility chain makes a choice. What would: a minimal description
  of actuality that leaves one structure up to its declared equivalence.
  A Lawvere-style fixed point, positivity, invariant averaging, or
  self-reference may be part of such a description, but none is assumed
  at the outset. Question: can one state admissible descriptions and
  changes of description so that a specific geometry survives uniquely,
  and can source, becoming, and target then be read internally rather than
  supplied as separate ingredients? This is distinct from the further
  conjecture that the surviving structure's existence is actuality.
  *Grade: open. Cross-refs OP-7, OP-16, OP-17;
  notes/bootstrap-stones.md.*
  **Update (Sept 24, 2026; `notes/shadow-of-the-octonions.md` §4,
  W-0023).** The owner's answer is "objectivity does the choosing," by
  uniqueness "expressed in the right way," not initiality. The first
  candidate was genericity plus extremality (Hitchin: open orbit of
  3-forms in 7d, G₂-holonomy as critical points). It fails as stated.
  There are two open orbits (compact and split G₂), and random 3-forms land
  in the split one (machine-checked). Positivity (a definite metric) is the
  residual choice. Independently, formal reality/Euclidean positivity
  selects the division-octonion Albert algebra over the split Albert
  algebra: an isotropic split octonion produces a nonzero Hermitian X with
  X²=0. Thus positivity rather than genericity does select compact 𝕆 in
  two precise mathematical settings. The sharpened question is whether
  positivity of plausibility forces either the definite orbit or the
  homogeneous self-dual cone. Flagged as a possible pun until typed.
  **Third candidate (Nov 24, 2026; W-0036, card 4).** In the pure-spinor
  superstring nothing is selected: the amplitude integrates over the
  whole space of pure spinors (complex structures, by Cartan) against a
  measure that invariance, cone-consistency and scaling fix uniquely
  (Alday et al., arXiv:2611.29622, App. A.1). So besides "initial" and
  "generic" there is "averaged": objectivity as the unique invariant
  measure on the space of choices. Conjectural; not yet typed for this
  project (notably in tension with `W-0035`'s external `u ∈ S⁶`
  classical-direction choice for `𝔥_3(𝕆)`).
  **Workstream 1 verdict (December 8, 2026; `notes/guarded-hinge-toy-model.md`,
  `reviews/ws1-guarded-hinge-red-leg.md`, W-0034):** the pointed, causal,
  reduced guarded-recursion selection hinge collapses in the set-valued
  toy setting. In `𝒮_{n,*}` and `PSh(ω)_*`, every causal, reduced
  mixed-variance functor `F : 𝒞^op × 𝒞 → 𝒞` (`F(0, 0) ≅ 0`) forces
  `X ≅ F(▷X, ▷X)` to have the unique solution `X ≅ 0` (proved by stage
  induction; verified exhaustively in `𝒮_{2,*}`–`𝒮_{4,*}` up to size
  caps). Nontrivial fixed points require breaking reducedness (e.g.
  `S⁰ ∨ ▷X` recovers `(Ω, ⊤)` from the external seed `S⁰`), breaking
  causality (the reduced left-shift `◀` has 4 solutions in `𝒮_{2,*}` at
  cap 4), or leaving pointedness (`Ω ≅ 1 + ▷Ω`, already rigid in full
  `PSh(ω)`: `|Aut_{PSh(ω)}(Ω)| = 1`). Pointed, causal, reduced set-valued
  guarded self-reference does not solve OP-21.
  **Workstream 1B update (December 8, 2026; `notes/post-lob-cohesion-and-modular-flow.md`,
  W-0035):** finite-dimensional Tomita–Takesaki modular flow in `M_n(ℂ)`
  does **not** solve state selection (every faithful `ρ > 0` produces an
  inner, cocycle-equivalent flow `σ_t^ω(A) = ρ^{it} A ρ^{-it}`), but
  requiring an `Aut(A_𝕂)_0`-covariant state-generated real-time modular
  flow across the four rank-3 Euclidean Jordan algebras **uniquely selects
  `𝔥_3(ℂ)`** (`dim Der(𝔥_3(𝕂))^{H_ρ} = dim 𝔷(𝔥_ρ) = (0, 2, 0, 0)` across
  `ℝ, ℂ, ℍ, 𝕆`, exact rational computation in `examples/run.mjs` [W-0035]).
  **Thread P Track 4A verdict on the third candidate (December 30, 2026;
  `notes/classical-interface-and-selection.md`, `W-0044`, Issue #31):**
  invariant averaging (`W-0036` card 4) is **refuted as a substitute for
  symmetry-breaking selection** inside `𝔥₃(𝕆)`. On `S⁶ = G₂/SU(3)` and
  `𝕆P² = F₄/Spin(9)`, `G₂`/`S₃` averaging annihilates `W-0035`'s modular
  flow `D_u(h)` to first order (leaving only dissipative dephasing `ℒ̄_h`,
  ratio `7 : 3`), `F₄` averaging over exact `259`-pt rational projective
  2-designs replaces idempotent Peirce decoherence with a non-idempotent
  depolarizer `Φ̄^{F₄} = Π₁ + (1/13) Π₂₆` erasing `168/169` of pointer bit
  `e₁` under Petz recovery, and `⋂_k 𝔰𝔬(9, 1)_k = 𝔰𝔬(8)` kills all
  Lorentz boosts. Selection of `u ∈ S⁶`, `e₁ ∈ 𝕆P²`, or a stabilizer rung
  `G ⊂ F₄` remains open.
- **OP-22. Does reversible becoming distinguish a direction of time?**
  Stability (A2, W-0013) makes coming-to-be and ceasing-to-be mutually
  inverse. By itself it selects no orientation and supplies no
  irreversible measurement, but that does not prove that actuality must
  be irreversible or that reversible becoming is impossible. Hegel's
  becoming "destroys itself" and collapses into determinate being (§181);
  one candidate for a directed reading of actuality is therefore the
  information lost under stabilization: the unstable pointed world 𝒮_∗,
  the failure of X → ΩΣX to be an equivalence, and the Freudenthal range.
  Question: does any candidate geometry internally distinguish execution
  from a reversible relation, or does every arrow require an orientation,
  state, frame, or record supplied from outside? Is there a typed sense in
  which "measurement" is the unstable-to-stable comparison map, or its
  failure? *Grade: conjectural. Cross-refs OP-6 (where time lives), OP-19,
  W-0013.*
  **Revision (Sept 24, 2026; `notes/shadow-of-the-octonions.md` §6).** The
  owner: "a reversible actuality being some inconvenient glitch to a
  stable eternity." That names structure Hypothesis H already has. Charges
  live in J-twisted *unstable* 4-cohomotopy. The quaternionic Hopf
  fibration is unstable and stabilizes to ν. Stabilization
  π₇S⁴ ≅ ℤ ⊕ ℤ/12 → π₃ˢ = ℤ/24 is not injective. So "stable for
  possibility, unstable for actuality" is existing structure read in the
  project's terms (the owner's reading, not Sati–Schreiber's claim). What
  remains open is typing measurement via the non-injectivity of
  stabilization, and whether reversible dynamics is the glitch's inside
  view.
  **Workstream 1 boundary (December 8, 2026; `notes/guarded-hinge-toy-model.md`,
  W-0034):** set-valued presheaf truncations `𝒮_{n,*}` and `PSh(ω)_*` do
  not advance OP-22 because stagewise suspension `Σ` is identically `0` in
  `Set_*`; testing irreversible becoming via `X → ΩΣX` requires a genuinely
  homotopical setting.
  **Workstream 1B boundary (December 8, 2026; `notes/post-lob-cohesion-and-modular-flow.md`,
  W-0035):** Tomita–Takesaki modular flow `σ_t^ω` generates intrinsic
  non-commutative thermal equilibrium time (`β = 1` KMS), but remains a
  reversible 1-parameter `*`-automorphism group (`σ_{-t} = σ_t^{-1}`); it
  does not supply irreversible becoming or measurement collapse.
  **Thread P update (December 9, 2026; `notes/thread-p-updating-and-controls.md`,
  W-0037):** Non-selective Peirce decoherence `Φ_{e_i}(ρ) = ∑ P(e_i)ρ`
  supplies genuine irreversibility inside all four Euclidean Jordan
  algebras `𝔥₃(ℝ, ℂ, ℍ, 𝕆)`: it is an idempotent projection with kernel
  dimensions `(3, 6, 12, 24)` and strictly increases Jordan von Neumann
  entropy `S(Φ(ρ)) > S(ρ)` whenever `ρ` has nonzero off-diagonal
  coherence (4-line doubly-stochastic majorization proof + 10,000
  adversarial trials), while exact Jordan–Petz Bayesian inversion
  `ℛ_{ρ,ℰ}(Y) = P(ρ^{1/2}) ℰ†(P(σ^{-1/2})Y)` survives across all four
  algebras (breaking on the non-self-dual square gbit and split `𝔥₃(𝕆_s)`).
  What remains open for OP-22 is what selects the classical measurement
  context `W` / frame `{e_i}` internally rather than externally.
  **Thread P Track 4A update (December 30, 2026; `notes/classical-interface-and-selection.md`,
  `W-0044` [checked], Issue #31):** For every compact stabilizer `G ⊂ F₄` in the
  9-stabilizer superselection lattice, orthogonal Haar projection
  `E_G : 𝔥₃(𝕆) → 𝔥₃(𝕆)^G` is the unique idempotent `G`-invariant unital
  trace-preserving Jordan conditional expectation onto `𝔥₃(𝕆)^G`, obeying
  the universal bimodule law, monotone generalized octonionic Hadamard
  staircase (`27 → 9 → 5 → 3 → 2 → 1`, strict `<` on the open dense locus
  `E_{G_k}(X) ∉ 𝔥₃(𝕆)^{G_{k+1}}`, generalizing `W-0041`'s Peirce Second Law),
  and exact Jordan–Petz sufficiency (`ℛ_{ρ, E_G}(E_G(X)) = E_G(X)` across
  all 9 stabilizers and all 3 `G`-invariant prior regimes: non-diagonal
  complex/real, diagonal `diag(1, 4, 9)`/`diag(1, 4, 4)`, and scalar `I₃`).
  By contrast, `F₄`-invariant averaging `Φ̄^{F₄}` is non-idempotent and
  irreversibly destroys `168/169` of classical records. Thus repeatable
  classical records require symmetry-broken conditional expectations `E_G`
  rather than full `F₄`-invariant averaging, while the dynamical mechanism
  selecting `G` remains open.
  **Thread P Track 5 resolution of the stabilization-kernel comparison (January 1, 2027; `notes/homotopy-bridge-and-stabilization.md`, `W-0046` [checked], Issue #38, `P-02 = partial`):** Exact `ℤ` Pontryagin coproduct `a₁² = 2 a₂` in `H_*(Ω S^{d+1}; ℤ)` rules out space-level retractions `Ω S^{d+1} → S^d` for every even `d ≥ 2`. On homotopy groups, the **Exact Splitting Dichotomy** proves `0 → ℤ⟨[ι_d, ι_d]⟩ → π_{2d−1}(S^d) → π_{d−1}^s → 0` splits in `Ab` **if and only if `d ∉ {2, 4, 8}`**: at `d = 2, 4, 8`, `[ι_d, ι_d] = 2 h_d − τ_d` makes `ker(Σ^∞)` non-split at `p = 2` with **zero** idempotent projections (`2/288/28,800` exhaustive scans; refuting `P-02`'s literal "direct summand" clause while confirming non-idempotence). Over `ℚ`, Sullivan minimal cdgas erase `π_{4k−1}(S^{2k}) ⊗ ℚ → 0` and both untwisted `g² = 0` and twisted RHH `a(λ − a) = 120` 4-cohomotopy quadrics are non-linear and non-convex — establishing a sharp 2×2 separation from `W-0037`/`W-0044`'s linear, idempotent, Jordan–Petz-sufficient Peirce/conditional-expectation channels. What remains open for `OP-22` is the internal dynamical selection of `u ∈ S⁶`, `e₁ ∈ 𝕆P²`, or `G ⊂ F₄`.
- **OP-23. Is the exceptional composition obstruction a shadow of the
  octonion associator?** Octonionic single-system possibility exists as
  the exceptional Jordan algebra 𝔥₃(𝕆). Barnum–Graydon–Wilce show that,
  under their Definition 4.1, an EJA with an exceptional ideal has no
  non-classical partner. Finite classical partners do exist and are forced
  to be classical control: 𝔥₃(𝕆)⊗ℝⁿ ≅ ⊕ₙ𝔥₃(𝕆), with no entangled sector.
  This is an **exceptional composition boundary**, not an ℝ/ℂ/ℍ
  classification: special spin factors remain, while the three-fold
  conclusion belongs to the separate Hilbert/Solèr hypotheses. Cox's
  associativity is only a functional equation on real plausibility values
  and does not touch the octonion product.

  Geometrically, 𝕆's associator carves out ℍ-slices (Harvey–Lawson), and
  the M2 of G₂ compactifications lives on associative cycles. But the two
  obstructions are not presently the same theorem. BGW's proof forces a
  nontrivial composite to be special by a rank argument, then contradicts
  the faithful embedding of the exceptional factor. Harvey–Lawson's
  obstruction is the trilinear octonion associator and its zero locus.
  Central question: *is there a natural map from associator data to the
  failure of special embeddability/composability?* Without such a map,
  “same obstruction” is only a common-cause conjecture. *Grade: open.
  Cross-refs OP-11, OP-12, W-0015, W-0021, W-0022.*
  **Workstream 1B dynamical boundary (December 8, 2026;
  `notes/post-lob-cohesion-and-modular-flow.md`, W-0035):** symmetric /
  imaginary-time cone scaling `P(ρ^{t/2}) ∈ Aut(V⁺)` exists covariantly on
  all four rank-3 Euclidean Jordan cones `𝔥_3(ℝ, ℂ, ℍ, 𝕆)` (failing only
  on non-Euclidean split `𝔥_3(𝕆_s)`), whereas covariant real-time modular
  flow in `Der(𝔥_3(𝕂))` exists **only** on `𝔥_3(ℂ)` (`dim Der^{H_ρ} =
  (0, 2, 0, 0)` across `ℝ, ℂ, ℍ, 𝕆`, sharpening Connes 1974 /
  Alfsen–Shultz 1998 dynamical correspondence).
  **Thread P Track 1 resolution for speciality (December 13, 2026;
  `notes/one-summit-cone-and-updating.md`, W-0040, Issue #23):** the central
  question is answered directly for special embeddability. For the
  `G₂`-equivariant polynomial map `Γ : 𝕆³ → 𝔥₃(𝕆)³`, `(u, v, w) ↦
  (E₂₃(u) + E₁₂(1), e₂ + E₃₁(v) + E₁₂(w), E₂₃(w) + E₃₁(u) + E₁₂(v))`,
  exact 10-variable `ℚ`-polynomial expansion plus `G₂ ⊃ SU(3) ⊃ SU(2)`
  transitivity proves unconditionally for **all `(u, v, w) ∈ 𝕆³`**:
  `diag(G₈(Γ(u, v, w))) = (−½|[u, v, w]|², Re(u)|[u, v, w]|², (½ − Re(u))|[u, v, w]|²)`.
  On any orthonormal frame `(u, v, w)` of a 3-plane `P ⊂ Im 𝕆`,
  `G₈(Γ(u, v, w))_{11} = −½|[u, v, w]|² = −2(1 − φ(u, v, w)²) = −2 sin²θ(P)`
  (`7/28` exact coordinate 3-plane split; `examples/run.mjs` [W-0040]).
  Thus non-vanishing Harvey–Lawson associator is both necessary and
  sufficient for non-speciality (`G₈ ≠ 0`). Honest scope boundaries:
  (i) upgrading non-speciality to BGW Prop. 4.14 non-composability still
  requires JvNW's independent theorem that every EJA of rank `≥ 4` is
  special; and (ii) split `𝔥₃(𝕆_s)` also yields `G₈(Γ(e₁, e₂, e₄))_{11} =
  +2 = −½ N_{𝕆_s}([e₁, e₂, e₄]) ≠ 0`, proving `G₈` detects non-associativity
  independently of Euclidean cone positivity. *Grade: resolved for
  speciality / boundary pinned for BGW composability.*
- **OP-24. The classical system in plain sight.** Barnum–Graydon–Wilce,
  Prop. 4.14: if an exceptional (octonionic) Jordan factor has a
  composite, the partner is a direct sum of ℝ, i.e. finite classical
  probability. Such composites exist and are unique up to canonical
  factorwise isomorphisms: A⊗ℝⁿ ≅ A^⊕n (Definition 4.1; Propositions 4.3
  and 4.9). Their states are classical distributions over labels with an
  A-state conditional on each label; they add no entangled sector. The
  substance is that 𝕆 composes with nothing non-classical within BGW's
  Jordan-algebraic category. The owner's question: *what if we are
  missing a classical system in plain sight?* Candidates:
  - spacetime points (𝔥₃(𝕆)/F₄-bundles over a classical base; cf. W-0019);
  - superselection labels;
  - the measurement record;
  - a chosen direction in Im 𝕆 (fixing one breaks G₂ to SU(3)).
  BGW's “extra classical bit” in complex–complex composites is contextual
  evidence that classical structure may appear in their tensor products,
  not a candidate octonionic interface.

  Reading: classical probability is the only interface to octonionic
  possibility, and its smallest nontrivial instance is the bit S⁰ that survived
  W-0012. A colour-confinement reading ("only singlets are seen" as
  non-composability) is flagged as possibly numerological. Its test lives
  at the level of the algebra of observables, not states. First move: judge
  which BGW axioms are physically forced and whether a weaker acceptable
  composite admits a non-classical exceptional partner. *Grade:
  established (classical composite and no-go) / conjectural (reading).
  W-0025; cross-refs OP-12, OP-23, W-0022.*
  **Addendum (Sept 24, 2026; W-0026).** Coxeter's picture shows the same
  SU(3) at root level. G₂'s 12 roots form a hexagram. The long hexagon is
  A₂ (SU(3)) and the short one is 3 ⊕ 3̄, so 14 = 8 + 6 and, on Im 𝕆,
  7 = 1 + 3 + 3̄. The 1 is the fixed direction: classical *data*, but a
  point of S⁶, not a finite BGW partner. Extending BGW to continuous
  classical labels is itself part of this problem. Machine-checked, except
  the 7-dimensional weight statement, which is recalled.
  **Workstream 1B dynamical lift (December 8, 2026;
  `notes/post-lob-cohesion-and-modular-flow.md`, W-0035):** fixing
  `u ∈ S⁶` (an oriented complex slice `ℂ_u ⊂ 𝕆`) breaks `𝔥_ρ = 𝔰𝔬(8)`
  (dim 28, center 0) inside `Der(𝔥_3(𝕆)) = 𝔣_4` down to
  `𝔥_{ρ, ℂ_u} ≅ 𝔲(1)² ⊕ 𝔰𝔲(3)` (dim 10, center dim 2, derived `𝔰𝔲(3)`
  fixing `ℂ_u` pointwise). Its 2-dim center lifts `𝔥_3(ℂ_u)`'s
  Tomita–Takesaki flow uniquely to a Jordan derivation of all of `𝔥_3(𝕆)`,
  acting on the three `ℂ_u^⊥ ≅ ℂ³` complements with exact triality-forced
  frequencies `β_k = h̄ − h_k = (h₁ + h₂ + h₃)/3 − h_k` (violating
  associative KMS off `𝔥_3(ℂ_u)`), contrasted with `𝔥_3(ℍ)`'s abelian
  `𝔲(1)³` with a 1-dim kernel on `𝔥_3(ℂ_u)` (`examples/run.mjs` [W-0035]).
  **Thread P Track 4A resolution (December 30, 2026; `notes/classical-interface-and-selection.md`,
  `W-0044` [checked], Issue #31, PR #32):** All four Track 4A objectives are resolved
  over exact `ℚ` and `ℚ[i]` (`examples/run.mjs` [W-0044]):
  (1) **BGW axiom audit:** Prop. 4.14 drops Def. 4.1(b) dagger, Def. 4.1(c)
  generation, and local tomography — Layer 1 (EJA composite, Def. 2.1) +
  Layer 2(a) (continuous dynamical non-compact boost equivariance, Def. 4.1(a))
  alone force `B ≅ ℝⁿ` and `⟨π(A × B)⟩ ≅ A^⊕n` (and `AB ≅ A^⊕n` when Def. 4.1(c)
  holds), sharp against both the `F₄ × PU(2)` spectrahedral EJA composite
  `L_X ⊗ Y ⊂ 𝔥₅₄(ℂ)` (entangled, sole failure `Tr₂₇(L_p − L_p²) = 4`) and
  ALPP entangled dynamical GPT cones `C_min ⊊ C_max`.
  (2) **Continuous classical interfaces & averaging vs. selection:** `S⁶ =
  G₂/SU(3)` and `𝕆P² = F₄/Spin(9)` act as continuous classical interfaces,
  and invariant averaging kills first-order modular flow, Lorentz boosts,
  and idempotent classical records (`Φ̄^{F₄} = Π₁ + (1/13) Π₂₆`).
  (3) **`SU(3)_c` & SM observable-algebra boundary:** Closes `W-0026`'s
  Fano-derived weights (`Im 𝕆 = 1 ⊕ 3 ⊕ 3̄`, `𝔤₂ = 2 ⊕ 6_long ⊕ 6_short`),
  unifies `W-0035` (`𝔱_ew == span{D_{e₁}(h)}`), certifies exact `ℤ₃` and
  `ℤ₆` quotients for identity component `Stab_{F₄}(𝔥₃(ℂ_u))_0 =
  (SU(3)_c × SU(3)_ew)/ℤ₃` and `G_SM`, and pins the sharp Reading 1
  (non-chiral `16`, zero RH singlets) vs. Reading 2
  (`Cent_{𝔢_{6(-26)}}(𝔰𝔬(3,1)₁) = 𝔰𝔲(4) ⊕ 𝔰𝔬(1,1)`, zero internal
  `𝔰𝔲(2)_L`, unbroken `u`-preserving `U(3)`) obstruction inside one real
  `𝔥₃(𝕆)`.
  (4) **Cross-track consolidation:** Proves exact 9-stabilizer idempotent
  Jordan conditional expectations `E_G` with monotone generalized Hadamard
  staircase (strict `<` on the open dense locus `E_{G_k}(X) ∉ 𝔥₃(𝕆)^{G_{k+1}}`)
  and Jordan–Petz sufficiency across all 3 `G`-invariant prior regimes,
  proves `W-0042`'s Cayley–Dickson `γ = exp(π H₂) ∈ SU(3)_c` commutes with
  `𝔰𝔲(3)_ew`, closed 6-dim `𝔰𝔬(3,1)₁`, `𝔲(1)_Y` and all 6 `W-0043` `S₃`
  autos, and certifies `W-0041`'s `V_{1/2}(e₁)` non-BPS flat moduli as a
  Reading-2 4D spin-1/2 Weyl spinor (`C₂ = −(3/4) I₁₆`).
  (5) **Dec 31 §5.6 boundary links:** `notes/glennie-luders-filter-decomposition.md`
  (PR #33) bypasses Theorem 1's composite-system BGW wall via a 64-configuration
  single-qutrit spin-1 Lüders–Peirce witness of `G₈` (`1408/15625` on the rational
  witness vs. `0` on special EJAs), yet `γ = exp(π H₂) ∈ T_c ⊂ SU(3)_c` closes
  `𝔍₀ = 𝔥₃(ℍ) ⊃ 𝔥₃(ℂ_{e₁})` under Jordan products and Lüders filters (`Q_GL^{op} ≡ 0`),
  relocating the physical wall from composability to `γ`-odd / color-non-singlet
  access into `𝔍₁ = ℍ^⊥`.
  **Thread P Track 4B resolution (January 1, 2027; `notes/reading-boundary-and-enlargements.md`,
  `W-0045` [checked], Issue #35, PR #36):** Tests every canonical enlargement
  beyond a single real `𝔥₃(𝕆)` over exact `ℚ` and `ℚ[i]` (`examples/run.mjs`
  [W-0045]), establishing a sharp **five-way trade-off** with no finite-dimensional
  exceptional algebra satisfying all five desiderata simultaneously:
  (1) **Complexified `𝔥₃(𝕆)_ℂ` & 56-dim Freudenthal–Tits `ℱ(𝔥₃(𝕆))` (`𝔢_{7(-25)}`):**
  Reading 1 is **completely lifted** on `𝔥₃(𝕆)_ℂ` inside `k₇₉ = 𝔢_{6(-78)} ⊕ 𝔲(1) ⊂ 𝔢_{7(-25)}`
  (all 16 exact `ℚ[i]` eigenvectors of `V_{1/2}(e₁)_ℂ` give one complete chiral
  SM generation with vanishing anomalies and exact `ℤ₆` quotient), whereas
  Reading 2 hits an **exhaustive no-go** inside real `𝔢_{7(-25)}`
  (`Cent(𝔰𝔲(3)_c) = 𝔰𝔲(3,3)`; Dirac branch leaves non-compact `𝔰𝔩(2,ℝ) ⊕ 𝔰𝔬(1,1) ⊕ 𝔲(1)_Y`
  with zero compact `𝔰𝔲(2)_L`, while the unique compact-`𝔰𝔲(2)`-admitting
  Vector branch `𝔰𝔬(3,1)_vec ⊂ 𝔰𝔲(3,1)` has `C₂(C₂ + 2 I₅₆) = 0`, zero spin-1/2).
  (2) **Real 248-dim `𝔢_{8(-24)} = 𝔏₃(𝕆_s, 𝕆)`:** Reading 2 **existence lifts**
  (`𝔰𝔬(1,3) ⊕ 𝔤_SM ⊂ 𝔰𝔬(12,4)₀` on 128 pure spin-1/2 states with `V_{2,1} =
  (16, +1/2) ⊕ (16̄, −1/2)`), yet hits Distler–Garibaldi (2010) Thm. 1.3 /
  Lemma 7.1: exact mirror doubling (`0` net chirality, explicit quaternionic
  anti-involutions `J_a² = −I₁₂₈` across all 3 real forms `a = 1, 3, 5`),
  `128 < 180 < 192` blocking 3 generations, only `1/5` Wilson `D₅ + D₃`
  splittings retaining compact `𝔰𝔬(10)`, and `W-0043` inner `S₃` rotating
  `𝔰𝔬(1,3)` and mixing bosons with fermions.
  (3) **External `SL(2, ℂ)_ext × E_{6(-78)}` / bi-Cayley `W`, Krasnov `Spin(11,3)`,
  Kac–Moody `K(E₁₀)`, and `FC3`:** External `SL(2, ℂ)_ext × E_{6(-78)}` and
  Baez–Bokor–Boyle's positive hermitian bi-Cayley Jordan triple `W` (`4,096`
  triples closed, `12 I₁₆`, `dim_ℝ inn_ℝ(W) = 46`) satisfy `(ToE1)`–`(ToE3)`
  cleanly for `1` chiral generation (`0` antilinear `G_LR` intertwiners) while
  abandoning internal Lorentz, real cone positivity, and internal 3-gen (`24 < 48`
  Peirce overlap wall); Krasnov's `Spin(11,3) ⊂ SO(12,4)₀` achieves a 100%
  chiral `16` on `64_+` at the Coleman–Mandula / ghost price of `40` indefinite
  mixed coset generators `(30, 10, 0)` and `64 < 192`; Meissner–Nicolai `K(E₁₀)`
  (`det A(E₁₀) = −1`, infinite-dim) matches all `48 = 3 × 16` SM electric
  charges (`8` fractionally charged gravitinos, `∑ Q_em = ∑ Q_em³ = 0`) through
  unfaithful finite quotients with conjectural 4D spacetime emergence; and
  classical-bit doubling `FC3` `𝔥₃(𝕆) ⊕ 𝔥₃(𝕆)` (`Der = 𝔣₄ ⊕ 𝔣₄`) keeps the
  Euclidean cone (`dim V^k = 2`) while leaving Reading 1/2 blocked (`52 − 45 = 7 < 10`).
  (4) **Cross-track consolidation:** Unifies `γ ∈ SU(3)_c` and `𝒲` across all
  4 magic-square rungs `M(𝕆, 𝔸_s) ↔ M(𝕆_s, 𝔸_s)` and certifies `dim V^k = 0`
  cone death across all enlargements above `𝔥₃(𝕆)` / `FC3`.
  *Grade: established (BGW boundary, continuous interfaces, averaging
  refutation, 9-stabilizer `E_G` ladder, Reading 1/2 SM obstruction in `𝔥₃(𝕆)`
  and `𝔢_{7(-25)}`, `𝔢_{8(-24)}` Distler–Garibaldi mirror wall, and the
  five-way enlargement trade-off) / open (internal selection of `u, e₁, G`;
  post-Track-4B choice between external `SL(2,ℂ)_ext × E_{6(-78)}` + external
  3-gen flavor, non-S-matrix / broken-CM `Spin(11,3)`, or infinite-dim `K(E₁₀)`
  emergent spacetime).*

## Cohesive versus holomorphic/motivic boundary (Dec 6, 2026)

- **OP-26. Two rising seas: cohesive flux quantization versus
  holomorphic/motivic rigidity.** Does the Lawvere–Schreiber cohesive
  modal ladder (up through Hypothesis H and super-rheonomy) have any
  functorial mechanism that forces holomorphic/motivic rigidity
  (complex structures, Kähler/Calabi–Yau holonomy, Hodge \((2,2)\)
  algebraic cycles), or is complex-algebraic cycle geometry an
  independent, non-forced choice orthogonal to cohesion?

  The sharp testbed is M-theory compactified on a smooth Calabi–Yau
  fourfold \(X\) (e.g. the Fermat sextic in \(\mathbb{CP}^5\)), where
  supersymmetric Minkowski \(G_4\)-fluxes must be primitive \((2,2)\)
  Hodge classes satisfying shifted integral quantization
  (Braun–Valandro 2021; Braun–Fortin–Lopez Garcia–Villaflor Loyola
  2024). Untwisted 4-cohomotopy factors through framed and complex
  cobordism (\(S^4 \to \Omega^\infty\Sigma^4\mathbb{S} \to
  \Omega^\infty\Sigma^4 MU \to K(\mathbb{Z}, 4)\)), so by Totaro (1997)
  its image automatically evades all Atiyah–Hirzebruch torsion
  obstructions to the integral Hodge conjecture (W-0032). Yet on
  torsion-free Calabi–Yau fourfolds \(MU^*(X)\otimes_{MU^*}\mathbb{Z}
  \cong H^*(X,\mathbb{Z})\) filters nothing, non-torsion
  counterexamples already lift to \(MU\), and framed cobordism deals
  with smooth submanifolds rather than algebraic subvarieties.

  **Checkable sub-question (before Phase 4):** On a smooth Calabi–Yau
  fourfold \(X\) with \(c_2(X) \neq 0\), what is the exact image of the
  tangentially \(J\)-twisted 4-cohomotopy character
  \(\pi^4_J(X) \to H^4(X, \mathbb{Z}) + \frac{1}{2}c_2(X)\), how does
  the tangential twist interact with \(MU\)-orientation when torsion is
  present, and does the unstable Whitehead/Hopf obstruction interact at
  all with the finite-index gap between algebraic 2-cycles and
  \(H^{2,2}(X) \cap H^4(X, \mathbb{Z})\)?

  **Disposal criterion:** If the image of \(\pi^4_J(X)\) in
  \(H^4(X, \mathbb{Z}) + \frac{1}{2}c_2(X)\) is blind to the \((p,q)\)
  Hodge filtration (acting uniformly across
  \((4,0)\oplus(2,2)\oplus(0,4)\) classes) and imposes no nontrivial
  divisibility filter beyond quadratic tadpole integrality, then
  Hypothesis H does not soften the Hodge conjecture and the cohesive
  and motivic rising seas remain separate.

  **Update (2026-12-31, `[G01]` RHH test on sextic CY₄s):** Schreiber's
  `[G01]` release (`Completing-11D-Supergravity-I.pdf`, tracked in W-0033
  and cross-linked in W-0032) shows that strict tangential
  \(\mathrm{Sp}(2)\)-Hypothesis H fails curvature-corrected admissibility
  (Rem. 2.1) and replaces it with Renewed Hypothesis H (Def. 2.4). On any
  smooth sextic fourfold \(M \subset \mathbb{CP}^5\) (including the Fermat
  sextic with Braun–Valandro planes), RHH's Prop. 3.16(iii) / Ex. 3.33
  imposes the purely topological Steenrod-square obstruction
  \(\mathrm{Sq}^2\rho_2(a) = 0\), which forces
  \(\langle [G_4] h^2, [M]\rangle\) odd and **excludes every primitive
  \((2,2)\) supersymmetric Becker–Becker flux** on a slab over \(M\) while
  remaining blind to the \((p,q)\) Hodge filtration (independent
  verification of `[G01]` and its Lean archive remains external); as noted
  in `W-0044` §5.6, this smooth-spin quantization supplies no internal
  algebraic selection mechanism on \(S^6\), \(\mathbb{O}\mathrm{P}^2\), or
  Track 4A's stabilizer ladder.
  **Thread P Track 5 resolution of the `[G01]` RHH slab boundary (January 1, 2027; `notes/homotopy-bridge-and-stabilization.md`, `W-0046` [checked], Issues #38 & #39, `P-03 = hit`, `P-04 = partial`):** Exact `ℚ`/`ℤ`/`𝔽₂` verification certifies `[G01]` Rem. 2.1 vs. Def. 2.4 / Prop. 2.5 / Prop. 3.16(iii) / Ex. 3.35, establishes an exact **3-vs-4 parity split** across all 7 smooth CICY₄s in `ℂP^N` (`½⟨c₂ h², [M]⟩ ∈ {45, 55, 63}` odd excluded vs. `{54, 64, 72, 80}` even admitted on slabs), constructs dual source-free (`a b = 120`) algebraic Fermat sextic witnesses (`a_BB` excluded vs. `a_RHH` admitted), and proves **unconditionally** via Meyer's theorem on `T(M₆) = (H^{2,2})⊥ ∩ H⁴(M₆; ℤ)` (`rank 854`, signature `(2, 852)`) that every smooth sextic `M₆` admits non-Hodge RHH-admissible fluxes `a_RHH + w` (`P-03 = hit`; `B(ℤ/2)³` Milnor `Q₁` supplies the torsion `MU` control). Meanwhile `H⁸(BSpin(8); ℚ) = 𝟏_{p₁²} ⊕ 𝟐_{(I₈, e)} ≃_Ψ span{e₁, e₂, e₃}` refutes `P-04`'s full `Out(Spin(8)) = S₃` invariance premise (`Â₂(S_+)[M₆] = 103/8 ≠ 2`, fixing `TM = V₈` breaks `S₃ → ℤ/2`) while confirming zero selection on `S⁶`, `𝕆P²`, or `W-0044`'s 9-stabilizer lattice (`P-04 = partial`). *Grade:
  established (`[G01]` RHH slab parity split, unconditional Meyer-theorem Hodge-filtration blindness on `M₆`, `H⁸(BSpin(8); ℚ) = 𝟏 ⊕ 𝟐` triality, and `W-0044` interface independence; `W-0046`) / open (twisted `MU`
  compatibility on torsion varieties; non-slab CY₄ image; external verification of `[G01]`/`[L08]` Lean archives) / conjectural
  (cohesive-motivic bridge). Cross-refs OP-21, OP-22, OP-24, W-0008, W-0021,
  W-0024, W-0028, W-0031, W-0032, W-0033, W-0044, W-0046.*

