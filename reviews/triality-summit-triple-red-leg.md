# Failure-Mode-Split Red-Leg Audit — Thread P Track 3 (`W-0043`, Issue #29, `OP-17`)

- **Audited commit:** `96cb066` (`thread-p/triality-summit-triple`)
- **Targets:** `notes/triality-and-summit-triple.md`, `examples/src/triality-summit-triple.mjs`, `examples/run.mjs` (`[W-0043]`), `wiki/entries/w-0043-triality-freudenthal-triple-and-symmetrization-ladder.md`, `OPEN-PROBLEMS.md` (`OP-17`), `epics/epic-4-rosetta-table.md`
- **Protocol:** `AGENTS.md` failure-mode-split authorship-blind red-leg:
  - **Track A** (`w0043_red_leg_a`): code, false-control, mutation, and adversarial counterexample hunt.
  - **Track B** (`w0043_red_leg_b`): statement-only clean-room hinge reproof + primary-source verification against Baez (2002) and Barton–Sudbery (2003).
- **Outcome:** All three clean-room mathematical hinges and every primary-source theorem/lemma/equation citation passed first-principles verification, and Track A found zero mathematical counterexamples or false-control leaks across 300-trial `symInertiaQ` fuzzing, direct `Stab_Der` solves, dense random `E₈` tests, derived-ideal checks, and exhaustive square-partition verification. Across both tracks, **3 Breaks**, **13 Underpriced items**, and **9 Preferences** were identified and repaired in place before promoting `W-0043` from `draft` to `checked`.

---

## Track A Findings (Code, False Controls & Counterexample Hunt)

### Breaks (1 — fixed)

1. **`A-B1` (`examples/src/triality-summit-triple.mjs`, Leech Orbit 2):** The draft constructed vector `v` in Orbit 2 (`759 × 128 = 97,152` octad vectors of shape `(±2)⁸, 0¹⁶`) as dead code and tested the tautological condition `cwSet.has(oct)` instead of calling `inLeech8(v)` and checking `norm2Of(v) === 32`.
   - *Fix:* Replaced the tautological check with genuine `norm2Of(v) === 32 && inLeech8(v)` across all three orbits (`1,104 + 97,152 + 98,304 = 196,560` minimal norm-4 vectors).

### Underpriced (6 — all fixed)

1. **`A-U1` (Theorem 1 reverse inclusion `Stab_{Der(𝔥₃(𝕂))}(e₁, e₂, e₃) ⊆ 𝔱𝔯𝔦(𝕂)`):** Draft only verified forward inclusion `𝔱𝔯𝔦(𝕂) ⊆ Stab_{Der}`.
   - *Fix:* Added `solveDirectH3DerivationsDim(d, eps, { fixIdemps: true })` solving the full Leibniz derivation system directly over `ℚ` for `ℝ, ℂ, ℍ` (`dims 0, 2, 9`), paired with the complete Peirce-equivalence proof for all composition algebras (including `𝕆` and `𝕆_s`) in `notes §2`.
2. **`A-U2` (Theorem 2 `𝔣₄` closure & `𝔰_k` simplicity):** Draft lacked explicit bracket-closure check of the 52-dim `𝔣₄` span, explicit `center(𝔰_k) = 0`, and `[𝔱𝔯𝔦(𝕆), 𝔪_k] = 𝔪_k` check (needed to distinguish simple `𝔰𝔬(9)` from non-simple `𝔰𝔬(8) ⊕ 𝔰𝔲(3)`), and needed explicit attribution of `dim Der(𝔥₃(𝕆)) = 52` to Barton–Sudbery Thm. 4.1.
   - *Fix:* Added all three machine checks in Check 2, cited Barton–Sudbery Thm. 4.1 in `notes §3`, and solved `dim Der(𝔥₃(ℝ)) = 3` directly over `ℚ` in Check 4.
3. **`A-U3` (Theorem 2 `V_{1/2}(e₃)` spinor representation & `T₁₂` action on `V₀(e₃)`):** Draft prose conflated the irreducible 16-dim `Spin(9,1)` Majorana–Weyl spinor `V_{1/2}(e₃)` with its `8_s ⊕ 8_c` decomposition upon restriction to transverse `Spin(8)`, and wrote that `T₁₂` "fixes" `V₀(e₃)` rather than preserving `V₀(e₃)` *setwise* (swapping `e₁ ↔ e₂` and conjugating `P₃(𝕆)`). Draft also omitted testing `isH3Automorphism(T₁₂)`, `T₁₂ = C T₂₃ = C⁻¹ T₂₃ C`, and explicit `P₁ ↔ P₂` slot swaps.
   - *Fix:* Added full `T₁₂` Jordan-automorphism, group-relation, setwise `V₀(e₃)`, and `P₁ ↔ P₂` swap assertions in Checks 1 & 2, and corrected prose across `notes`, `W-0043`, and `epic-4-rosetta-table.md`.
4. **`A-U4` (Theorem 3 `𝔢₈` checks):** Draft checked tautological `dim248 === 248`, omitted verifying that `{T_{e_a, e_b}}` spans all `28` dimensions of `𝔱𝔯𝔦(𝕆)`, omitted antisymmetry, dense random Jacobi/automorphism tests, `[𝔢₈, 𝔢₈] = 248`, compact Killing form diagonals, minimal polynomial of `ad(J₃)`, bracket preservation of `exp(π ad(J₃))`, and `k = 1, 2` Cartan involutions.
   - *Fix:* Verified `rank = 28` span of `T_{e_a, e_b}`, full `248 × 248` antisymmetry, `455` basis + `20` dense random Jacobi triples, `[𝔢₈, 𝔢₈] = 248`, negative-definite Killing diagonals (`−960` on `tri1, tri2`; `−240` on `F_i`), degree-5 minimal polynomials `D_k(D_k² + 1)(D_k² + 4) = 0`, dense random bracket preservation for `Φ_C`, `Φ_{T₁₂}`, and `exp(π ad(J_k))`, and `𝕆P²` Cartan involutions across all `k = 1, 2, 3`.
5. **`A-U5` (FC1 & FC2 certification):** Draft omitted `isH3Derivation` / `isH3Automorphism` checks on split `𝔥₃(𝕆_s)`, omitted certifying that the 14-dim derived ideal of `𝔱𝔯𝔦(𝕊₁₆)` equals diagonal `Der(𝕆) = 𝔤₂` (ruling out `𝔰𝔲(3) ⊕ 𝔰𝔲(2)²`), and cited `W-0042` instead of witnessing `𝕊₁₆` Jordan failure directly.
   - *Fix:* Added all `28` `isH3Derivation` + `C, T₂₃, T₁₂` `isH3Automorphism` checks on `𝔥₃(𝕆_s)`, certified `[𝔱𝔯𝔦(𝕊₁₆), 𝔱𝔯𝔦(𝕊₁₆)] == diag(Der(𝕆))` (`rank 14`) directly, and added an explicit `𝔥₃(𝕊₁₆)` Jordan-identity failure witness in Check 4.
6. **`A-U6` (FC4 square-partition exhaustiveness):** Draft did not programmatically certify that no other uniform-parity coordinate square shapes exist at norms `16` (`||v||² = 2`) or `32` (`||v||² = 4`).
   - *Fix:* Added `enumerateUniformParitySquareShapes` in Check 4 verifying every uniform-parity integer square partition at `16` and `32` (confirming `0` valid norm-2 shapes and exactly the `3` norm-4 shapes).

### Preferences (4 — addressed)

- **`A-P1`:** Added an explicit symmetry guard (`A[i][j] === A[j][i]`) to `symInertiaQ` plus `1×1`, `2×2` hyperbolic (`(1, 2, 0)`), singular PSD (`(2, 0, 1)`), and asymmetric-rejection regressions at the top of Check 1.
- **`A-P2`:** Explicitly verified upper-triangularity of the HNF matrix `B` and documented `G_Λ = (1/8) B Bᵀ` (`det(B) = 8¹² ⇒ det(G_Λ) = 1`) in code and `notes §5.2`.
- **`A-P3`:** Strengthened `wrongBoostRejected` to test commutators against all `45` elements of `so91Basis` (not just the first 8).
- **`A-P4`:** Verified `gamma27` (`W-0042`'s Cayley–Dickson `ℤ₂`-reflection) commutes with `C`, `T₂₃`, and `T₁₂` in Check 1.

---

## Track B Findings (Clean-Room Hinge Reproof & Primary-Source Audit)

### Clean-Room Hinge Verdicts (3/3 passed)

- **Hinge 1 (Triality algebra & `+2` bare-trilinear torus):** Independently rederived from the Peirce block rules and Barton–Sudbery Lemma 4.1 (`arXiv:math/0203010`); dimensions `(0, 2, 9, 28)` and bare-trilinear `(2, 4, 11, 30)`, `S₃` action on `𝔱𝔯𝔦(𝕆)`, and faithful outer `S₃ = Out(𝔰𝔬(8))` all confirmed exact.
- **Hinge 2 (Barton–Sudbery `𝔢₈ = 𝔏₃(𝕆, 𝕆)` & rational inner exponentials):** Independently rederived the exact branching `248 = (1,14,1) ⊕ (1,1,14) ⊕ (3,1,1) ⊕ (3,7,7) ⊕ (5,7,1) ⊕ (5,1,7)` under `𝔰𝔬(3)_tri ⊕ 𝔤₂⁽¹⁾ ⊕ 𝔤₂⁽²⁾` proving maximum spin `j = 2` (exact degree-5 minimal polynomials), Lagrange-interpolated the exact rational coefficients of `Φ_C`, `Φ_{T₁₂}`, and `exp(π ad(J_k))`, and confirmed exact cyclic sign and simultaneous outer triality on both `𝔰𝔬(8)` factors.
- **Hinge 3 (Leech lattice `Λ₂₄` unimodularity, rootlessness & minimal count):** Independently rederived even unimodularity (`det(G_Λ) = 1`), zero norm-2 roots, and exhaustive square-partition count `1,104 + 97,152 + 98,304 = 196,560`.

### Primary-Source Audit

Verified directly against primary arXiv sources:
- **Baez (2002), `arXiv:math/0105155`:** §2.4 (normed trialities, `Out(Spin(8)) ≅ S₃`), §3.4 (`𝔥₃(𝕆)`), §4.1 (`G₂` & `S⁶`), §4.2 (`F₄ = Aut(𝔥₃(𝕆))`, `𝕆P² = F₄/Spin(9)`, Theorem 5), §4.3 (Magic Square) — all verified exact.
- **Barton & Sudbery (2003), `arXiv:math/0203010`:** §4.1 Lemma 4.1 (`+2` scaling torus), Lemma 4.2 & Eq. (4.3) (`T_{x,y}`), Lemma 4.3 (`θ`), Theorem 4.1 & Eq. (4.11) (`𝔥₃(𝕆)` cyclic layout); §4.3 Theorem 4.4 & Eqs. (4.22)–(4.26) (triality magic square `𝔏₃(𝕂₁, 𝕂₂)`) — all verified exact (preprint numbering noted).

### Breaks (2 — fixed)

1. **`B-B1` (`notes/triality-and-summit-triple.md` §0 line 30):** Falsely claimed equivalence of `Out(𝔤) = Aut(Dynkin)` with *"compact connected simple Lie groups"*, which is refuted by `SO(8)` itself (`Out(SO(8)) ≅ ℤ/2`, not `S₃`, because the `ℤ/2` center quotient fixes the vector node `8_v`).
   - *Fix:* Corrected to *"compact real simple Lie algebras, or simply connected (equivalently adjoint) compact simple Lie groups"*, explicitly citing `Out(SO(8)) ≅ ℤ/2` as the caveat.
2. **`B-B2` (`epics/epic-4-rosetta-table.md` line 66):** Marked *"✗ no upward functor from `𝒮₂` to `𝔥₃(𝕆)` ... T: W-0043"*, contradicting `W-0043`'s `open` grade and the Rosetta table's `✗` = proved-obstruction convention.
   - *Fix:* Replaced `✗` on the upward functor with *"upward functor from `𝒮₂` to `𝔥₃(𝕆)` open (unconstructed)"*, keeping `✗` strictly on the proved `Λ₂₄` rootlessness countermodel (`T: W-0043`) and qualifying `Out(A₁) = 1` over `ℂ`/compact `𝔰𝔲(2)`.

### Underpriced (7 — all fixed)

1. **`B-U1`:** Scoped `Out(𝔤) = Aut(Dynkin)` to finite-dimensional simple Lie algebras over `ℂ` and compact real forms, explicitly noting non-compact real forms can have larger `Out` (`|Out(𝔰𝔩(2, ℝ))| = 2`, `|Out(𝔰𝔬(4, 4))| = 24 ≅ S₄`).
2. **`B-U2`:** Tightened Theorem 1(4)'s intertwiner proof in `notes §2` (scalar extension `dim_ℝ Hom = dim_ℚ Hom = δ_{ij}`, explicit inner intertwiner `U_i = ∏ exp(ρ_i(X_m))`, uniform proof for all 5 nontrivial `σ ∈ S₃` including `ρ₂ ∘ Ad_{T₂₃} = κ ∘ ρ₃ ∘ κ ≅ ρ₃`, and the necessity of `π_k : 𝔱𝔯𝔦(𝕆) → 𝔰𝔬(8)` isomorphism to distinguish `𝕆` from `ℍ`).
3. **`B-U3`:** Added three concise analytic proofs to `notes`: (i) 5-line Peirce equivalence of `Stab_{Der(𝔥₃(𝕂))}(e_i) = 𝔱𝔯𝔦(𝕂)` + Barton–Sudbery Lemma 4.1 derivation of the `+2` bare-trilinear torus; (ii) `𝔰𝔬(3)_tri ⊕ 𝔤₂⁽¹⁾ ⊕ 𝔤₂⁽²⁾` branching of `248` explaining `j ≤ 2`, with honest labeling of `455 + 20` Jacobi checks as regression against Barton–Sudbery Thm. 4.4; (iii) short analytic square-partition exhaustiveness proof for `Λ₂₄` norms `16` and `32`.
4. **`B-U4`:** Named the compact real forms (`𝔣_{4(-52)}, 𝔢_{6(-78)}, 𝔢_{7(-133)}, 𝔢_{8(-248)}`) explicitly in Theorem 3's magic square and distinguished compact `𝔢_{6(-78)} = 𝔏₃(ℂ, 𝕆)` from Theorem 2's noncompact `𝔢_{6(-26)} = 𝔏₃(ℂ_s, 𝕆)`.
5. **`B-U5`:** Tightened FC4 Leech prose across `notes`, `W-0043`, `OPEN-PROBLEMS.md`, and `epic-4-rosetta-table.md`: rank-24 even unimodularity does not force roots (23 of 24 Niemeier lattices have roots, e.g. `E₈³` has `720`, whereas `Λ₂₄` is rootless — zero roots, trivial Weyl reflection group, no non-abelian rank-24 current algebra in the associated lattice VOA).
6. **`B-U6`:** Cited Barton–Sudbery §4.1 Lemma 4.2 (`Eq. (4.3)`) for `T_{x,y}` in `notes`, `W-0043`, and `wiki/INDEX.md`.
7. **`B-U7`:** Added the explicit `AGENTS.md` universal-property tuple for Theorem 1's `𝕆`-uniqueness (category of finite-dimensional real normed division algebras up to algebra isomorphism; positive-definite Euclidean norm excludes split `𝕆_s`).

### Preferences (5 — addressed)

- **`B-P1`:** Added inline citations across `notes §§1–5` (Baez §3.4/§4.1/§4.3, Baez–Huerta 2010, Conway–Sloane 1999 Ch. 4 §11 & Ch. 10, Faraut–Korányi 1994 Ch. III–IV, and Schafer 1954 for `𝕊₁₆` flexibility & `Der(𝕊₁₆) = 𝔤₂`).
- **`B-P2`:** Noted `arXiv:math/0203010` preprint equation numbering and harmonized `𝔏₃(𝕂₁, 𝕂₂)` notation.
- **`B-P3`:** Updated `OP-17` in `OPEN-PROBLEMS.md` to a split `established / open` grade.
- **`B-P4`:** Added explicit `T₁₂ = C T₂₃ = C⁻¹ T₂₃ C` relation in `notes §§2–3` and verified it in `examples/src/triality-summit-triple.mjs`.
- **`B-P5`:** Tightened `examples/run.mjs` and `examples/README.md` descriptions to reflect every repaired check 1-to-1.

---

## Remaining Open Assumptions (for owner review / future work)

1. **No upward categorical functor from `𝒮₂` to `𝔥₃(𝕆)`:** The symmetrization ladder (`outer triple → ℤ/2 → S₃`) remains an organizational ordering of symmetry groups rather than a constructed functor from the cohesive/guarded modal base (`spec/00–02`).
2. **No dynamical `S₃ → ℤ/2` symmetry-breaking mechanism or arrow of time (`OP-22`):** Neither `F₄` nor `E_{6(-26)}` selects which of the three `S₃`-conjugate idempotents `e_k`, which complex unit `u ∈ S⁶` (`W-0035`), or which time orientation (`W-0040`) is realized.
