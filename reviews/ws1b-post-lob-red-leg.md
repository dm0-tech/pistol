# Red-Leg Audit: Epic 3 Workstream 1B (Post-Löb Cohesion & Tomita–Takesaki / Euclidean Jordan Modular Flow)

- **Target commit:** `bb38a84` on branch `epic-3/ws1b-post-lob`
- **Auditor:** Independent, authorship-blind read-only `gemini_neon` agent (`/root/ws1b_red_leg`)
- **Date:** 2026-12-08
- **Scope:** `notes/post-lob-cohesion-and-modular-flow.md`, `examples/src/post-lob.mjs`, `examples/run.mjs` (`[W-0035]`), `wiki/entries/w-0035-post-lob-cohesion-and-modular-flow.md`, `wiki/transcripts/T-2026-12-08-C.md`, `wiki/INDEX.md`, `wiki/log.md`, `wiki/transcripts/README.md`, `OPEN-PROBLEMS.md`

## Verdict

**pass-with-repairs**

All headline mathematical statements (Theorems 1–4, Section 3, Section 4.1) are true and survived independent counterexample attacks and exact rational/numerical recomputation, all primary-source citations check out to exact theorem/equation numbers, and all repository test suites pass (`core` 34/34, `exploratory` 55/55, `wiki/lint.mjs` 0 errors / 0 warnings, `wiki/lint-test.mjs` PASS). However, commit `bb38a84` contains **4 concrete Breaks** (3 mathematical proof errors in `notes/post-lob-cohesion-and-modular-flow.md` and 1 false/premature audit claim in `wiki/transcripts/T-2026-12-08-C.md`) plus 8 underpriced gaps and 4 preferences, all repaired in place after this audit.

---

## Breaks

### B-1. Wrong formula for `&∅` in Theorem 1(3) (`notes/post-lob-cohesion-and-modular-flow.md`, line 40)

Line 40 claimed `(&∅)(U × 𝔻) = ∅(ℜ(U × 𝔻)) = ∅(U) = ∅`. That formula is for `ℑ`, not `&`. In a differential cohesive `(∞,1)`-topos with `i_! ⊣ i^* ⊣ i_* ⊣ i^!`, `ℜ = i_! i^*`, `ℑ = i_* i^*`, and `& = i_* i^!`, so `(ℑ X)(U × 𝔻) = X(U)` whereas `(& X)(U × 𝔻) = (i^! X)(U) ≃ Map(ℑ(U), X)`. Better yet, `&∅ ≃ ∅` follows automatically from `♯∅ ≃ ∅` in any differential cohesive `(∞,1)`-topos: `Γ_{H_th}(&∅) ≃ Map_{H_th}(∗, ∅) ≃ ∅`, so the `♯`-unit gives `&∅ → ♯(&∅) ≃ coDisc(∅) ≃ ∅`, forcing `&∅ ≃ ∅` by strictness of the initial object.

### B-2. False Jordan derivation polynomial chain rule in Theorem 3(1) (`notes/post-lob-cohesion-and-modular-flow.md`, line 143)

Line 143 claimed every Jordan derivation satisfies `D(p(ρ)) = p'(ρ) ∘ D(ρ)`. That identity is false for `deg(p) ≥ 3` even in associative `𝔥_2(ℝ)` (counterexample: `p(x) = x³`, `ρ = diag(λ₁, λ₂)` with `λ₁ ≠ λ₂`, nonzero `D ∈ 𝔰𝔬(2)` gives discrepancy `-(1/2)(λ₁ - λ₂)² D(ρ) ≠ 0`, because `[L_ρ, L_{D(ρ)}] ≠ 0`). Replace with the general induction: `D(ρ) = 0 ⇒ D(ρ^{k+1}) = D(ρ) ∘ ρ^k + ρ ∘ D(ρ^k) = 0 ⇒ D(p(ρ)) = 0` for every polynomial `p`.

### B-3. Wrong indices in spanning inner derivations of `𝔪` in Theorem 3 proof (`notes/post-lob-cohesion-and-modular-flow.md`, line 158)

Line 158 wrote `[L_{e_i}, L_{ξ_{jk}(v)}]`. With distinct `{i, j, k} = {1, 2, 3}`, `[L_{e_i}, L_{ξ_{jk}(v)}] = 0` identically on `𝔥_3(𝕂)`. Replace with `[L_{e_j}, L_{ξ_{jk}(v)}]` (`j ≠ k`), which equals `-[L_{e_k}, L_{ξ_{jk}(v)}]` and is nonzero for all `v ≠ 0`.

### B-4. Premature audit claim and non-existent file reference in `wiki/transcripts/T-2026-12-08-C.md` (line 19)

Line 19 asserted as completed fact at commit `bb38a84` that the red-leg audit (`reviews/ws1b-post-lob-red-leg.md`) had already been run and incorporated before that file existed. Resolved by archiving this report and incorporating all repairs before marking `W-0035` `Status: checked`.

---

## Underpriced

- **U-1 (Theorem 2(3) 0-truncation & site-free proof):** Partitioning `|U| = U_{t≠0} ⊔ U_{t=0}` requires `𝔸¹` to be 0-truncated (or `[0] ≠ [1] ∈ π₀(Γ(𝔸¹))`). Replaced with the 3-line site-free adjunction proof: `Map_𝐇(coDisc(A) × 𝔸¹, coDisc(A)) ≃ Map_{∞Grpd}(A × Γ(𝔸¹), A)`, splitting `Γ(𝔸¹) ≃ C_0 ⊔ C_{≠0}` whenever `[0] ≠ [1] ∈ π₀(Γ(𝔸¹))`.
- **U-2 (Theorem 1 object-to-Heyting bridge):** Explicitly connect object-level `W(∅) ≃ ∅` to induced subobject operators `F_W(⊥) = ⊥` (e.g., on `Sub(1)` or via image/pullback) and to the object-level impossibility of a guarded fixed-point combinator `fix_∅ : [W(∅), ∅] → ∅` (`∗ ≃ [∅, ∅] → ∅`).
- **U-3 (Classical collapse wording):** Clarify "commutative subalgebra commuting with `ρ` (or in any commutative ambient algebra)" in the Executive Summary, `W-0035`, and `examples/run.mjs`.
- **U-4 (`2-step nilpotent` check label):** Rename `examples/run.mjs` Check 1 label to `collapses in 2 steps 1-categorically on Disc(2)` (`(♯ ∘ ʃ)²(Disc 2) ≅ Δ[0] ≠ ∅`).
- **U-5 (Hardcoded subchecks in `examples/src/post-lob.mjs`):** Compute `V₄` conjugation explicitly on `𝔰𝔬(3)` basis matrices (`Ad_g(D) = g D g⁻¹`) and derive `dimDer` / `dimTraceless` in Check 8 directly from `solveFrameStabilizerAlgebra(d)` rather than a hardcoded table.
- **U-6 (Real-only basis in Check 2):** Include `i E_{rc}` / non-real matrices in `checkTomitaTakesakiPolarAndSwap` so anti-linearity of `J` and `S` is directly tested.
- **U-7 (`W-0035` arithmetic-boundary phrasing):** Note that symmetric-cone scaling in Check 4 uses exact `BigInt` rational arithmetic (not double precision).
- **U-8 (`spec/01-level-1.md` citation precision):** Cite `spec/01-level-1.md` D0.4 / Lemma 1.5 for general Level-1 Aufhebung and Prop 1.11 specifically for `sSet`.

---

## Preferences

- **P-1:** Add the `n = 0` boundary identity `d_1 h_0 = const_{s_0}` to Theorem 2(2).
- **P-2:** Add self-adjointness / complex-combination positivity checks on `Δ` in Check 2 and a non-Hermitian `*`-automorphism check in Check 3.
- **P-3:** Verify the Jordan identity on `splitH3JordanMul` and numerical `P(ρ^{t/2}) = exp(t L_{log ρ})` on non-diagonal `𝔥_3(𝕆)` in Check 4, plus the Jordan derivation identity `ψ_A(B ∘ C) = ψ_A(B) ∘ C + B ∘ ψ_A(C)` in Check 8.
- **P-4:** Add a concise 4-line analytic proof of `β_1 + β_2 + β_3 = 0` and `β_k = h̄ − h_k` (plus why `ℍ` lacks the sum constraint) inside Theorem 4.

---

## Verified cleanly

- All 4 test/lint suites (`core` 34/34, `exploratory` 55/55, `wiki/lint.mjs` 35 entries / 0 errors, `wiki/lint-test.mjs` PASS).
- Lemma 1, Theorem 1(1)–(2), Theorem 2(1)–(2), Section 3 (every Tomita–Takesaki sign and KMS/cocycle identity), Section 4.1 (`P(ρ^{t/2}) = exp(t L_{log ρ})` and split Albert nilpotent), Theorem 3 (`dim 𝔥_ρ = (0, 2, 9, 28)` and `dim Der^{H_ρ} = dim 𝔷(𝔥_ρ) = (0, 2, 0, 0)`), Theorem 4 (`u ∈ S⁶` breaking `𝔰𝔬(8) → 𝔲(1)² ⊕ 𝔰𝔲(3)`, exact frequencies `α_k = h_j − h_l` and `β_k = h̄ − h_k`, and `𝔥_3(ℍ)` contrast), and all primary-source citations (Connes 1974 Thm 5.8, Connes–Rovelli 1994 eq. (8)/fn. 3/eq. (29), Alfsen–Shultz 1998 Thm 1/Cor 2, Faraut–Korányi 1994 Ch. II–III, Baez 2002 §3.4 & §4.2, nLab differential cohesion).
