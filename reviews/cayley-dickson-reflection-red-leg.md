# Failure-Mode-Split Red-Leg Audit — Thread P Track 2B (`W-0042`, Issue #27)

- **Audited commit:** `37a2329` (`thread-p/cayley-dickson-reflection`)
- **Targets:** `notes/cayley-dickson-reflection-and-real-forms.md`, `examples/src/cayley-dickson-reflection.mjs`, `examples/run.mjs` (`[W-0042]`), `wiki/entries/w-0042-cayley-dickson-z2-reflection-and-e6-real-forms.md`, `OPEN-PROBLEMS.md` (`OP-12`)
- **Protocol:** `AGENTS.md` failure-mode-split authorship-blind red-leg:
  - **Track A** (`w0042_red_leg_a`): code, false-control, mutation, and counterexample hunt.
  - **Track B** (`w0042_red_leg_b`): statement-only clean-room hinge reproof + primary-source verification.
- **Outcome:** All five mathematical hinges (Theorems 1–4) passed clean-room first-principles verification. Across both tracks, **3 Breaks**, **7 Underpriced items**, and **6 Preferences** were identified and repaired in place before promoting `W-0042` from `draft` to `checked`.

---

## Track A Findings (Code, False Controls & Counterexample Hunt)

### Breaks (1 — fixed)

1. **`A-B1` (`examples/src/cayley-dickson-reflection.mjs:508–516, 546–559`):** `symInertiaQ` zeroed `A[k][i] = Q0` (and `A[k+1][i] = Q0` on 2×2 hyperbolic pivots) *inside* the Schur-complement loop `for (let i = k + 1; i < n; i++)`, corrupting row `k` before subsequent rows `i' > i` read `A[k][j]`. Track A produced explicit exact-`ℚ` counterexamples:
   - 1×1 pivot: `[[1, 2, 2], [2, 5, 5], [2, 5, 6]]` (true inertia `(3, 0, 0)`) returned `(2, 1, 0)`.
   - 2×2 hyperbolic pivot: `[[0, -3, 2, -2], [-3, 0, 0, -3], [2, 0, 0, 0], [-2, -3, 0, 0]]` (`det = 36`, true inertia `(2, 2, 0)`) returned `(2, 1, 1)`.
   - Strongly off-diagonal `h ∈ 𝔥₃(ℍ)⁺` (`a = [4, 4, 4]`, `det = 16`) returned `(9, 6, 0)` on the `15×15` GST block instead of `(15, 0, 0)`. (All 32 basis-Gram calls on the draft commit happened to match fixed `symInertiaQ` only because of block sparsity/diagonal dominance.)
   - *Fix:* Moved row/column zeroing to a dedicated post-loop after the Schur-complement loop on both 1×1 and 2×2 pivot branches; added both matrix counterexamples as permanent regression assertions in Check 1 and added the strongly off-diagonal `hEven2` (`det = 16`) as a second interior modulus in Check 3.

### Underpriced (6 — all fixed)

1. **`A-U1` (Strided & sampled checks):** Removed all loop strides (`i += 3, j += 4`, etc.) in Check 2 so all `78 × 78` graded bracket pairs are checked exhaustively; upgraded Check 1b to test `γ` as a Jordan automorphism over all `27 × 27` basis pairs.
2. **`A-U2` (Early-stop derivation span, Lie closure, Leibniz rule, `det`-invariance):** Removed early-stop bounds in `buildGradedStr0Q` so all `i < j` commutator pairs are spanned; added full graded Lie closure checks (`[g₀, g₀] ⊂ g₀`, `[g₀, g₁] ⊂ g₁`, `[g₁, g₁] ⊂ g₀`, `Der` closure) for both `e_{6(-26)}` and `e_{6(6)}`; added explicit Jordan Leibniz-rule checks on all 52 `Der` basis elements and infinitesimal `det`-invariance `(X^#, M(X)) = 0` checks on all 78 `str₀` basis elements.
3. **`A-U3` (Lie algebra structural identifications):**
   - Check 1: verified `derivedDim(su(2)) = 3` (ruling out abelian `u(1)³`) and `derivedDim(su*(6)) = 35`.
   - Check 4a (`d = 2, 4`): added Lie closure, exhaustive `ℤ₂`-twisted bracket verification for `W`, and explicit `d = 4` decomposition `g₀ = sl(3, ℂ)[(8, 8), der=16] ⊕ u(1)[(0, 1), center=1]`.
   - Check 4c (Hull's `σ`): verified `σ` is a Jordan automorphism over all `27 × 27` pairs, decomposed `46_+ = so(5, 5)[(25, 20), der=45] ⊕ so(1, 1)[(1, 0), center=1]`, and verified `W_σ` keeps `32_-` balanced `(16, 16)` with the `σ`-twisted bracket sign flip.
   - Check 4d: decomposed `Stab_{F₄}(𝔥₃(ℂ_u))` (dim 16, `(0, 16)`) into `su(3)_c = ker(res)` (dim 8, `der = 8`) `⊕ su(3)_{ew} = cent` (dim 8, `der = 8`), and `Stab_{F₄}(𝔥₃(ℍ)) == Der₀` (dim 24, `(0, 24)`) into `usp(2)` (dim 3, `der = 3`) `⊕ usp(6)` (dim 21, `der = 21`).
4. **`A-U4` (Sylvester criterion on `hEven`):** Certified both `hEven` and `hEven2` via all three leading principal minors (`a₁ > 0`, `a₁ a₂ - N(x₃) > 0`, `det > 0`).
5. **`A-U5` (`ℚ[i]` isomorphism & `W` conjugation identity):** Added exact `ℚ[i]` checks of `T_γ(X ∘_{O_s} Y) = T_γ(X) ∘_O T_γ(Y)` and direct entrywise matrix verification of `W(M) = M₀ + i T_γ⁻¹ M₁ T_γ` across all 78 basis matrices of `e_{6(-26)}`.
6. **`A-U6` (Positive controls, `L_{e₁}` eigenspace, mutation controls):** Added `𝔥₃(𝕆)` and `𝔥₃(𝕆_s)` positive Jordan-identity controls + explicit sedenion zero divisor `(e₃ + e₁₀)(e₆ - e₁₅) = 0` in Check 4b; certified `V_{1/2}(e₁)` directly via `L_{e₁}(B) = (1/2) B` in Check 3c; added mutation controls for `Ad_γ` and `[A, B; C, -D]` in Check 2f and `γ`-even boost `L_{E_{12}(e₁)}` (`Tr = +6` in both `𝕆` and `𝕆_s`) in Check 3b.

### Preferences (2 — addressed)

- **`A-P1`:** Added an explicit note in `notes §5` clarifying that on non-simple subalgebras (`sl(3, ℂ) ⊕ u(1)` and `so(5, 5) ⊕ so(1, 1)`), the intrinsic Killing form vanishes on the abelian factor while `Tr_N(MN)` inherited from simple `str₀` faithfully records its compact/noncompact sign.
- **`A-P2`:** Tightened `examples/run.mjs` `[W-0042]` check labels to match every explicitly certified property 1-to-1.

---

## Track B Findings (Statement-Only Clean-Room Hinge Reproof & Primary-Source Audit)

### Clean-Room Hinge Reproof: 5 / 5 PASS

All five mathematical hinges passed independent first-principles verification:
1. `γ(a, b) = (a, -b)` grading, identical 38-dim `g₀ = su*(6) ⊕ su(2)` in `gl(27, ℚ)`, and exact `USp(6) × USp(2)` irreps `14 = Λ²₀(6)` (real) vs. `14' = Λ³₀(6)` (pseudoreal).
2. `W([A, B; C, D]) = [A, -B; C, D] = M₀ + i T_γ⁻¹ M₁ T_γ`, `det_O(T_γ X) = det_{O_s}(X)`, `[W(X₁), W(Y₁)] = -W([X₁, Y₁])`, and `θ₆ = W ∘ (γ ∘ θ_{-26}) ∘ W⁻¹`.
3. Lower Cayley–Dickson rungs `d = 2, 4` (`sl(3, ℝ)`, `sl(3, ℂ) ⊕ u(1)` with inertia `(8, 9)`).
4. Hull's `σ = diag(1, 1, -1)` yielding `46_+ = so(5, 5) ⊕ so(1, 1)` `(26, 20)`, balanced `32_-` `(16, 16)`, and `USp(4, 4)` `(16, 20)` matching Hohm & Samtleben (2019) §4.1 Eq. (4.1).
5. `Stab_{F₄}(𝔥₃(ℂ_u)) = (SU(3)_c × SU(3)_{ew})/ℤ₃` (dim 16) matching Dubois-Violette & Todorov (2019) Eq. (6.1) vs. `Stab_{F₄}(𝔥₃(ℍ)) = (USp(6) × USp(2))/ℤ₂` (dim 24), plus all Theorem 3 numerical observables.

### Breaks (2 — both fixed)

1. **`B-B1` (Primary-source titles in `notes §7`):** Corrected three inaccurate paper titles:
   - `arXiv:2009.01374` (M. Günaydin, `JHEP 06 (2021) 081`) → *Unified non-metric (1,0) tensor-Einstein supergravity theories and (4,0) supergravity in six dimensions*.
   - `arXiv:2209.05004` (M. Günaydin & A. Kidambi, `Fortschr. Phys. 72 (2024) 2300242`) → *Octonionic Magical Supergravity, Niemeier Lattices, and Exceptional & Hilbert Modular Forms*.
   - `arXiv:2312.17212` (M. Chiodaroli, M. Günaydin, H. Johansson & R. Roiban, `JHEP 08 (2024) 007`) → *Non-compact gauge groups, tensor fields and Yang-Mills-Einstein amplitudes*.
2. **`B-B2` (Section pointer in `notes §3`):** Corrected `Günaydin 2020, §2` → `Günaydin 2021, §3, Eqs. (3.1)–(3.15)` for the `E_{6(6)}` vs. `E_{6(-26)}` decompositions (`27, 78, 26, 52`).

### Underpriced (1 — fixed)

1. **`B-U1` (Sufficiency of lower-rung embeddings in `E_{6(6)}`):** Replaced the necessary-only compact-dimension phrasing (`k_div <= 36`) in `notes §5`, `W-0042`, and `OPEN-PROBLEMS.md` with the explicit subgroup chain built by Theorem 1, `SL(3, ℝ) ⊂ SL(3, ℂ) ⊂ SU*(6) ⊂ (E_{6(6)})^γ ⊂ E_{6(6)}`, while keeping `k_div <= 36` strictly as the necessary bound violated at `d = 8` (`52 > 36`).

### Preferences (4 — all addressed)

- **`B-P1`:** Updated `e₄ ℍ` → `ℍ e₄` (`(0, b) = (b, 0) ·_ε (0, 1) = b e₄`) in `notes §2.1`.
- **`B-P2`:** Completed the `27 × 27` proof sketch in `notes §2.2` by noting uniform `ε` scaling of `[L_{A₁}, L_{B₁}]` on `𝔍₁` as well as `𝔍₀`.
- **`B-P3`:** Standardized Dubois-Violette & Todorov to `2019` (`Nucl. Phys. B 938 (2019), 751–761`, `arXiv:1808.08110`, Eq. (6.1)) and `su(3)_{ew}`.
- **`B-P4`:** Cited Ferrara & Günaydin (`hep-th/9708025`, `hep-th/0606108`) inline in `notes §4` and added Hull's companion paper `hep-th/9807127` (*Duality and the Signature of Space-Time*, `JHEP 11 (1998) 017`) alongside `hep-th/9806146`.

---

## Post-Repair Verification

All four repository verification suites pass with zero errors after repairs:
- `node examples/run.mjs core` (`34/34` passed)
- `node examples/run.mjs exploratory` (`74/74` passed, including all 4 hardened `[W-0042]` checks in ~4.9s)
- `node wiki/lint.mjs` (`42 entries, 0 error(s), 0 warning(s)`)
- `node wiki/lint-test.mjs` (`PASS`)
