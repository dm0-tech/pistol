# Löb excludes nontrivial idempotence and reduced pointed guarded fixed points collapse to 0

- **ID:** W-0034
- **Provenance:** llm-derived (general proofs, finite verifications, and Workstream 1 disposal) + sourced (BMSS12 guarded-recursion theorems)
- **Verification:** machine-computed (exhaustive finite checks in `𝒮_n` and `𝒮_{n,*}` for `n = 2, 3, 4` in `examples/src/guarded-hinge.mjs`, 10 exploratory checks in `examples/run.mjs`); source-audited (BMSS12 Theorems 2.4, 2.7(2), 6.8)
- **Grade:** established (Theorem 1 idempotence–Löb exclusion; Theorem 2 pointed collapse for reduced causal functors; finite `𝒮_n`/`𝒮_{n,*}` computations and `Ω` automorphism counts) / open (non-Löb or homotopical self-reference for OP-21 and OP-22)
- **Sources:** Birkedal–Møgelberg–Schwinghammer–Støvring, *First steps in synthetic guarded domain theory: step-indexing in the topos of trees*, LMCS 8(4:1), 2012 (`doi:10.2168/LMCS-8(4:1)2012`), Theorems 2.4, 2.7(2), and 6.8
- **Transcript:** T-2026-12-08-A
- **Cross-refs:** OP-13 (disposed on cohesive-ladder placement); OP-21 (toy guarded hinge collapses); OP-22 (untouched — set-valued boundary); W-0002; `notes/guarded-hinge-toy-model.md`; `epics/epic-3-constraint-intersection-pivot.md` §4 (Workstream 1); `examples/run.mjs` [W-0034]
- **Status:** draft

## Statement

Three results settle Epic 3 Workstream 1's toy-model test of the guarded "later" modality `▷` in `𝒮_n` and `𝒮_{n,*}` (and in the full topos of trees `PSh(ω)` and `PSh(ω)_*`):

1. **Idempotence–Löb exclusion (OP-13):** In any Heyting algebra `H`, an idempotent map `j : H → H` validating weak Löb (`j(p) ≤ p ⇒ p = ⊤`) must be constant `⊤` (proof: put `p = j(x)`). If `j` is deflationary, `H` collapses (`⊥ = ⊤`). Hence no non-degenerate Lawvere–Tierney topology and none of the cohesive idempotent modalities `♭`, `♯`, `ʃ` can validate weak or internal Löb. In `𝒮_n` (`n = 2, 3, 4`), `▷` is natural but not Lawvere–Tierney; it equals the *pointwise* join of the Lawvere–Tierney topologies below it (counts `3, 5, 8` out of `4, 8, 16`; at stage 2, `♯ ∨ ʃ = ▷`), whereas their join in the lattice of Lawvere–Tierney topologies collapses to degenerate `⊤`.
2. **Pointed fixed-point collapse (OP-21):** For any causal, reduced (`F(0) ≅ 0`) endofunctor `F` on `𝒮_{n,*}` or `PSh(ω)_*`, stage induction forces the guarded fixed-point equation `X ≅ F(▷X)` to have the unique solution `X ≅ 0`. Exhaustive enumeration over `F ∈ {id, Y∨Y, Y×Y, Y∧Y, [Y,Y]_*}` confirms uniqueness of `0` in `𝒮_{2,*}` (cap 4, 41 iso classes), `𝒮_{3,*}` (cap 3, 101 iso classes), and `𝒮_{4,*}` (cap 2, 34 iso classes). Nontrivial fixed points require a non-reduced seed `F(0) ≇ 0`: e.g. `X ≅ S⁰ ∨ ▷X` recovers `(Ω, ⊤)` (`Ω ≅ 1 + ▷Ω` unpointed), with `|Aut(Ω)| = 2` and `|Aut_*(Ω, ⊤)| = 1`.
3. **Set-valued boundary (OP-22):** Stagewise suspension `Σ` is identically `0` in `Set_*`-valued presheaf truncations, so this toy model does not test unstable homotopy, `X → ΩΣX`, or irreversible measurement.

## Context

Workstream 1 of `epics/epic-3-constraint-intersection-pivot.md` treated guarded recursion in `𝒮_n` / `𝒮_{n,*}` as the cheapest self-contained falsification test of whether a Löb-style temporal/self-referential constraint (`▷`) can sit on the cohesive ladder (`OP-13`), select a nontrivial object (`OP-21`), or produce irreversible becoming (`OP-22`). The negative result is clean: `▷` is transverse to idempotent cohesion, reduced pointed guarded fixed points collapse to `0`, and `OP-22` requires a genuinely homotopical setting. This closes the toy Löb hinge without inflating claims and points Workstream 1's follow-up away from set-valued Löb induction.

## What would change the labels

- The algebraic proofs (Theorems 1 and 2) and finite machine checks are established; they would be refuted only by an error in the Heyting-algebra proof, the causal/reduced stage induction, or the `examples/src/guarded-hinge.mjs` implementation.
- Status moves from `draft` to `checked` after an authorship-blind red-leg audit of `notes/guarded-hinge-toy-model.md` and `examples/src/guarded-hinge.mjs` passes with no unresolved breaks.
- Re-opening a positive guarded-selection hinge for `OP-21` or `OP-22` requires leaving one of the hypotheses explicitly broken here: non-reduced seeds (whose origin must then itself be derived), non-causal/non-Löb self-reference, or genuinely homotopical guarded spaces where `Σ` is nontrivial.

## Log

- 2026-12-08 — created from T-2026-12-08-A as Workstream 1 deliverable; proofs written in `notes/guarded-hinge-toy-model.md` and 10 exploratory checks wired in `examples/run.mjs` (`examples/src/guarded-hinge.mjs`); awaiting authorship-blind red-leg review.
