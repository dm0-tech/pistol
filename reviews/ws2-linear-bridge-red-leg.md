# Authorship-Blind Red-Leg Audit — Epic 3 Workstream 2 (`W-0006` / `OP-16` × `W-0019`)

- **Reviewed branch / initial commit:** `epic-3/ws2-linear-bridge-attack`, commit `1c00c3238d18a83454f2639ea53c0d9a47e4a75f`
- **Reviewer:** `/root/ws2_red_leg` (`gemini_neon`, read-only authorship-blind audit)
- **Date:** 2026-12-08
- **Verdict:** **CONDITIONAL PASS** — disposal of `W-0006` and all four core mathematical obstructions stand; `examples/src/linear-bridge.mjs` verified bug-free; 2 Breaks, 3 Underpriced items, and 2 Preferences identified and resolved in the follow-up repair commit.

---

## Commands independently verified by red leg

- `node examples/run.mjs core` → `34/34` passed
- `node examples/run.mjs exploratory` → `47/47` passed (all 7 `[W-0006]` checks)
- `node wiki/lint.mjs` → `34 entries, 0 error(s), 0 warning(s)`
- `node wiki/lint-test.mjs` → `PASS stale INDEX labels are rejected`
- Independent read-only Node probes verifying `detBigInt` with row swaps, `rat` sign normalization, `symmetricSignature` on indefinite/degenerate forms, `M * M^{-1} = I_{18}` for `explicitIsometryE8E8UtoD16PlusU`, membership of all 480 `D₁₆⁺` roots in `span(dnPlusScaledBasis(16))`, exact Smith–Minkowski–Siegel mass values `m_8, m_{16}, m_{24}, m_{32}`, and `smashIdx`/`smashFunctor` index alignment.

---

## Findings and Dispositions

### Breaks (2 — all resolved)

1. **B-1 — False terminology: "Witt index `0`" instead of "signature `0` / Witt class `0`"**
   - **Locations:** `notes/linear-bridge-attack.md` lines 46, 173; `examples/run.mjs` line 721.
   - **Issue:** For `H(E₈) ≅ U^{⊕8}` of signature `(8, 8)`, the Witt index (maximal dimension of a totally isotropic subspace) is `8`, not `0`; what vanishes is the signature (`n_+ - n_- = 0`) and Witt class in `W(ℤ) ≅ ℤ`.
   - **Disposition (FIXED):** Replaced `Witt index 0` with `signature / Witt class 0, Witt index 8` in `notes/linear-bridge-attack.md` and `examples/run.mjs`.

2. **B-2 — Missing mixed-stage `η_1(1)` case split in Theorem 4 for `𝒮_{n,*}`**
   - **Location:** `notes/linear-bridge-attack.md` line 152.
   - **Issue:** In `𝒮_{n,*}`, a natural map `η : S^0 → X ∧ Y` can vanish at stage `1` while being nonzero at higher stages (e.g., on `▷S^0`), so `i` and `r` are not natural unless one first splits on `η_1(1)`.
   - **Disposition (FIXED):** Added the explicit 2-branch split on `η_1(1)` in `notes/linear-bridge-attack.md` (`η_1(1) = 0 ⇒ X(1) = {0} ⇒ ε = 0 ⇒ X ≅ 0`; `η_1(1) ≠ 0 ⇒ η_m(1) = [x_m, y_m] ≠ 0` at every stage `m`, yielding well-defined natural `i, r` with `i ∘ r = id_X` and constant `(r ∘ i)_m(1)`).

### Underpriced (3 — all resolved)

3. **U-1 — Section 5.3 overclaimed nontrivial dualizability enters *only* after stabilization (`A2`)**
   - **Locations:** `notes/linear-bridge-attack.md`, `wiki/entries/w-0006-linear-bridge.md`, `OPEN-PROBLEMS.md`, `wiki/log.md`.
   - **Issue:** Intermediate `0`-semiadditive `CMon(Spc)` (`W-0018`) already makes finite biproducts `1^{⊕r}` self-dual without inverting `Σ` (`A2`).
   - **Disposition (FIXED):** Scoped the `OP-22` collision explicitly to `pistol`'s two-step modal ladder `Spc → Spc_* → Sp` (`W-0012 → W-0013`) and added an explicit `0`-semiadditivity scope note on `CMon(Spc)` (whose self-dual finite biproducts `1^{⊕r}` leave Pillars 0–2 untouched).

4. **U-2 — Incomplete citations for Spanier–Whitehead duality (`Sp^{dual} = Sp^ω`)**
   - **Locations:** `notes/linear-bridge-attack.md`, `wiki/entries/w-0006-linear-bridge.md`.
   - **Issue:** Groth Def. 4.24 and May (*Adv. Math.* 163 (2001), 1–16, Def. 2.3) define dualizability rather than proving `Sp^{dual} = Sp^ω`, and Groth §5.3 is on tensor products of presentable `∞`-categories.
   - **Disposition (FIXED):** Cited Groth Def. 4.24 and full May (*Adv. Math.* 163 (2001), 1–16, Def. 2.3) for the definition of dualizability, and cited Dold–Puppe (1980), Lewis–May–Steinberger (1986, Ch. III §1), and May (*Adv. Math.* 163 (2001), Example 2.5(i)) specifically for `Sp^{dual} = Sp^ω` (wedge summands of finite CW spectra).

5. **U-3 — Factor-of-2 inaccuracy in Proposition 1 over `ℤ[1/2]`**
   - **Location:** `notes/linear-bridge-attack.md` line 44.
   - **Issue:** `(u, v) = (a + b, a - b)` gives `E₈(1/2) ⊥ E₈(-1/2)` over `ℤ[1/2]`; rescaling to `E₈(+1) ⊥ E₈(-1)` requires `√2` (valid over `ℝ`, not `ℤ[1/2]`).
   - **Disposition (FIXED):** Stated `E₈(1/2) ⊥ E₈(-1/2)` over `ℤ[1/2]` and rescaling by `√2` over `ℝ` to `E₈(+1) ⊥ E₈(-1)`.

### Preferences (2 — all resolved)

6. **P-1 — "primitive isotropic plane" → "hyperbolic plane spanned by primitive isotropic vectors"** (`notes/linear-bridge-attack.md` line 85): fixed.
7. **P-2 — Consistency and precision polishes:** harmonized `Nikulin 1980 [Russian original 1979]`; replaced `"measure-zero subset"` with `"negligible fraction (3 unordered pairs out of > 1.16 × 10⁹)"`; replaced `"root-graph BFS components"` with `"root-graph connected components"`; updated `minClasses32` in `examples/src/linear-bridge.mjs` / `examples/run.mjs` / `notes/linear-bridge-attack.md` to the exact integer ceiling `⌈2 m_{32}⌉ = 80,618,466`.
