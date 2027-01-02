# Failure-Mode-Split Red-Leg Audit — Thread P Track 4B (`W-0045`, Issue #35, PR #36)

- **Audited commits:**
  - **Round 1 (Theorems 1–3):** `fbce153` (`thread-p/reading-boundary-and-enlargements`), repaired in `3db7177`
  - **Round 2 (Theorem 4 consolidation):** targeted audit of `checkTrack4bConsolidation()` and `notes/reading-boundary-and-enlargements.md` §5 (`lines 431–502`) & cross-ref `line 396`, repaired in place prior to `W-0045` promotion
- **Targets:** `notes/reading-boundary-and-enlargements.md`, `examples/src/reading-boundary-enlargements.mjs`, `examples/run.mjs` (`[W-0045]`), `examples/README.md`, `wiki/entries/w-0045-reading-boundary-and-enlargements.md`, `wiki/INDEX.md`, `OPEN-PROBLEMS.md` (`OP-12`, `OP-17`, `OP-24`), `epics/epic-4-rosetta-table.md`
- **Protocol:** `AGENTS.md` failure-mode-split authorship-blind red-leg across both rounds:
  - **Track A (Code, False Controls & Counterexample Hunt):** adversarial inspection of every exact-`ℚ` / `ℚ[i]` verifier, mutation control, tautology risk, and standing false control (`FC1` split octonions `𝕆_s`, `FC2` reduced Freudenthal tower `ℝ, ℂ, ℍ`, `FC3` classical-bit doubling `𝔥₃(𝕆) ⊕ 𝔥₃(𝕆)`).
  - **Track B (Statement-Only Clean-Room Hinge Reproof & Primary-Source Audit):** independent mathematical verification of every theorem hinge from definitions and primary arXiv/published sources (Boyle 2020/2026; Baez–Bokor–Boyle 2026; Borsten et al. 2011; Dray–Manogue–Wilson 2013; Marrani et al. 2013; Marrani 2015; Günaydin 2024; Distler–Garibaldi 2010; Wilson 2024/2025; Manogue–Dray–Wilson 2022; Krasnov 2021/2022; Kleinschmidt–Nicolai 2015; Meissner–Nicolai 2018/2025; Coleman–Mandula / Pelc–Horwitz 1996; Haag–Łopuszański–Sohnius 1975; Schwarz 2026; Furey–Hughes 2024/2025).
- **Outcome:** All four core theorems passed clean-room mathematical verification, and all three standing false controls (`FC1`, `FC2`, `FC3`) survived adversarial testing. Every finding from Round 1 (1 Critical/Break, 5 Major/Underpriced, 9 Minor/Preferences) and Round 2 (1 shared Break independently caught by both legs, 6 Underpriced, 4 Preferences) was repaired in place before promoting `W-0045` to `checked`.

---

## Round 1: Theorems 1–3 Blind Audit (`fbce153` → fixed in `3db7177`)

### Breaks / Critical (1 — fixed)

1. **`R1-B1` (Theorem 3C — Meissner–Nicolai `K(E₁₀)` tautological `oneGenYBL` check):** The initial Theorem 3C script hardcoded a `oneGenYBL` array of SM `(Y, B − L)` values and checked anomalies on that array rather than solely on the `K(E₁₀)`-computed `48` and `8` electric-charge multisets (`Q_em`), overclaiming full hypercharge / `B − L` / `SU(3)_c` verification inside the unfaithful quotient.
   - **Fix (`3db7177`):** Removed the tautological `oneGenYBL` array completely; computed `∑ Q_em = 0` and `∑ Q_em³ = 0` directly on the `48`-element fermion and `8`-element gravitino `Q_em` arrays produced by the `K(E₁₀)` shift `𝒥`; and explicitly scoped the notes (`§0` and `§4.3`) to note that full `Y`, `B − L`, and `SU(3)_c` assignments inside the unfaithful quotient are not constructed in code.

### Underpriced / Major (5 — all fixed)

1. **`R1-U1` (Theorem 3D — genuine 54-dim `FC3` classical-bit doubling):** The initial `FC3` check tested `27`-dim `𝔥₃(𝕆)` blocks separately rather than constructing genuine `54 × 54` matrices on `𝔥₃(𝕆) ⊕ 𝔥₃(𝕆)`.
   - **Fix (`3db7177`):** Built the genuine `54 × 54` trace-Gram matrix (exact inertia `(54, 0, 0)`), `104` rank-checked `54 × 54` derivation matrices passing the full `54`-dim Jordan Leibniz rule, certified `L_{I₃} = I₂₇`, and added a cross-copy mixing mutation control explicitly rejected.
2. **`R1-U2` (Theorem 1 — Prop. 1.1(4) `Z₀` eigenspaces on `56`-dim `ℱ(𝔥₃(𝕆))`):** Prose loosely described `Z₀ = Ĩ₃ − Î₃` as having a uniform `−1` eigenvalue on `56`, omitting the `2`-dimensional `−9`-eigenspace (`(I₃, 0, −1, 0)` and `(0, I₃, 0, −1)`).
   - **Fix (`3db7177`):** Verified the exact minimal polynomial `(Z₀² + I₅₆)(Z₀² + 9 I₅₆) = 0` (`Z₀²` eigenvalues `{−1⁵⁴, −9²}`) with both explicit `−9`-eigenvectors in code and corrected Prop. 1.1(4) in `notes/reading-boundary-and-enlargements.md`.
3. **`R1-U3` (Theorem 3D — `§4.4` magic-square row labeling):** Labeled the split-second-factor magic-square row `M(𝕆, ℝ/ℂ/ℍ/𝕆)` instead of `M(𝕆, ℝ/ℂ_s/ℍ_s/𝕆_s)` (which yields `𝔣₄, 𝔢_{6(-26)}, 𝔢_{7(-25)}, 𝔢_{8(-24)}`).
   - **Fix (`3db7177`):** Relabeled the row accurately to split second factors `M(𝕆, ℝ/ℂ_s/ℍ_s/𝕆_s)` throughout `§4.4`.
4. **`R1-U4` (Theorem 3A — bi-Cayley Jordan triple `W = V_{1/2}(e₃)_ℂ` exhaustiveness):** Initial triple-product verification sampled a subset of basis triples and did not directly compute `dim_ℝ 𝔦𝔫𝔫_ℝ(W) = 46`.
   - **Fix (`3db7177`):** Exhaustively verified closure and the Jordan triple identity across all `16³ = 4,096` basis triples (with a dropped-third-term mutation rejected), certified the strictly positive diagonal trace form `12 I₁₆`, and directly computed `dim_ℝ 𝔦𝔫𝔫_ℝ(W) = 46`.
5. **`R1-U5` (Theorem 3B — Krasnov `Spin(11, 3)` explicit multiplet weights):** Verified `64_+ ⊕ 64_-` splitting and `40` indefinite mixed coset generators without directly asserting all `s₁..s₅ = +1` sign projections, all `6` SM multiplets, and identical `(−1, −1)` spin-down weights.
   - **Fix (`3db7177`):** Added direct assertions for `s₁..s₅ = +1`, all `6` SM multiplets, and identical `(−1, −1)` spin-down weights certifying `100%` chiral `16` with zero mirrors.

### Preferences / Minor (9 — all addressed in `3db7177`)

- Expanded KKT 3-grading closure to all `2,133` `[𝔤₀, 𝔤̃]` / `[𝔤₀, 𝔤̂]` pairs and explicit `[𝔨₇₉, 𝔨₇₉]` closure.
- Printed and verified explicit `(c₁, c₂)` color weights on all `16` exact `ℚ[i]` eigenvectors of `V_{1/2}(e₁)_ℂ`.
- Certified all boost brackets and exact `15 + 3`, `66 + 3`, and `133 + 3` ideal splits.
- Certified the full `248 × 248` strictly diagonal `𝔢_{8(-24)}` Killing matrix with exact diagonal set `{±960, ±240}` and exact `𝔰𝔩(2, ℝ)` Casimir minimal polynomial `C(C − 3)(C − 8) = 0` (`248 = 133 + 3 + 56 × 2`).
- Documented the `512`-unknown real-linear system (`0` antilinear `G_{LR}` intertwiners vs. `32` vector-like control), precise quaternionic anti-involution wording (`J_a² = −I₁₂₈`), and explicit prose-only corollary markers where applicable.

---

## Round 2: Targeted Theorem 4 Blind Audit (`checkTrack4bConsolidation()` & `notes` §5)

Two fresh-context authorship-blind agents audited Theorem 4 independently:
- **Track A (`w0045_red_leg_a`):** ran `checkTrack4bConsolidation()` and audited `examples/src/reading-boundary-enlargements.mjs:3243–3838`, `examples/run.mjs:937–938`, `examples/README.md:34`, and `notes` §5 (`lines 431–502`).
- **Track B (`w0045_red_leg_b`):** statement-only clean-room reproof of `notes` §5 (`lines 431–502`) and line `396` without reading code.

### Breaks (1 — independently caught by BOTH Track A and Track B; fixed)

1. **`R2-AB1` (Theorem 4C(2), `notes` line 485 & code comments `lines 3252, 3779` — false "derived ideal" identification of `𝔰𝔬*(12)` inside `𝔢_{7(-25)}^γ`):** Called `66`-dimensional `𝔰𝔬*(12)` the "derived ideal `[𝔢_{7(-25)}^γ, 𝔢_{7(-25)}^γ]`". Because `𝔢_{7(-25)}^γ = 𝔰𝔬*(12) ⊕ 𝔰𝔲(2)_{fix ℍ}` is **semisimple** (both summands are simple, so `[𝔰𝔲(2), 𝔰𝔲(2)] = 𝔰𝔲(2)`), its derived ideal has dimension **`69`**, not `66`. (The code itself computed the correct subspace via `centralizerInQ(e7O.plus, e7Su2Ker)`, i.e., `Cent_{𝔢_{7(-25)}^γ}(𝔰𝔲(2)_{fix ℍ})`.)
   - **Fix:** Replaced "derived ideal `[𝔢_{7(-25)}^γ, 𝔢_{7(-25)}^γ]`" with "complementary simple ideal `𝔰𝔬*(12) = Cent_{𝔢_{7(-25)}^γ}(𝔰𝔲(2)_{fix ℍ})`" (noting explicitly that `[𝔢_{7(-25)}^γ, 𝔢_{7(-25)}^γ]` has dimension `69`) in `notes` line `485` and code comments `lines 3252, 3791–3792`.

### Underpriced (6 — 3 Track A + 3 Track B; all fixed)

1. **`R2-A-U1` (`examples/src/reading-boundary-enlargements.mjs:3635` — `fc3ESu3BimodOk` partial basis loop):** Looped `aIdx` over only `6` of the `18` indices in `fc3ESu3Idxs`, and header comment `line 3250` mentioned a mutation control on `fc3ESu3` when the mutation control was actually on `usp(8)`/`Der₀`.
   - **Fix:** Looped `aIdx` over all `18` indices in `fc3ESu3Idxs` (certifying all `18 × 54 = 972` basis pairs universally) and aligned header comment `lines 3249–3251`.
2. **`R2-A-U2` (`examples/src/reading-boundary-enlargements.mjs:3295–3301` — asymmetric `subspacesEqualQ`):** Checked linear independence of `A` and `rank(A ∪ B) === A.length`, but did not check linear independence of `B`.
   - **Fix:** Added `const rB = rrefBasisQ(B.map(flattenQ)); if (rB.chosen.length !== B.length) return false;` to make `subspacesEqualQ` symmetric.
3. **`R2-A-U3` (`examples/src/reading-boundary-enlargements.mjs:3647–3652` — `usp8Basis` Lie closure):** Verified dimension `36` and compact inertia `(0, 36)` in Part B while relying on `W-0042` for Lie closure.
   - **Fix:** Added explicit exact Lie-closure check `usp8Closed` over all `630` commutator pairs of `usp8Basis` and gated `partBOk` on `usp8Closed`.
4. **`R2-B-U1` (Theorem 4B, `notes` line 462 — quantifier slip `C ≠ {0}` and hedged Haar-averaging argument):** "nonempty `K`-invariant salient convex cone" is satisfied trivially by `C = {0}`, and the parenthetical hedged on interior/closedness.
   - **Fix:** Required **nontrivial** (`C ≠ {0}`) and inserted the clean Carathéodory compact-convex-hull proof (`K · v` compact `⇒ conv(K · v) ⊂ C` compact `⇒ v̄ = ∫_K g · v dμ(g) ∈ conv(K · v) ⊂ C`; `v̄ = 0` contradicts `C ∩ (−C) = {0}`), requiring neither closedness nor nonempty interior.
5. **`R2-B-U2` (Theorem 4D, `notes` lines 470, 491, 495 — unexplained `52 − 45 = 7 < 10` bound):** Stated `52 − 45 = 7 < 10` without explaining why `10` is the threshold.
   - **Fix:** Explicitly stated both `rank(𝔣₄) = 4 < 5 = rank(𝔰𝔬(10))` and that the smallest nontrivial real irrep of `𝔰𝔬(10)` has dimension `10 > 7` (so any `7`-dim complement inside simple `𝔣₄` would be trivial, making `𝔰𝔬(10)` a proper ideal).
6. **`R2-B-U3` (Theorem 4D Table Row 4, `notes` line 498 — Coleman–Mandula cell for `𝔢_{8(-24)}`):** Labeled `Yes (on 𝔤_SM)` without noting the ambient non-compact `𝔢_{8(-24)}`.
   - **Fix:** Clarified to `Yes (on 𝔰𝔬(1, 3) ⊕ 𝔤_SM; ambient 𝔢_{8(-24)} non-compact)`.

### Preferences (4 — 2 Track A + 2 Track B; all addressed)

- **`R2-A-P1`:** Corrected stale inline comment at `line 3729` from `134` to `92 = 1 + C(14, 2)`.
- **`R2-A-P2`:** Kept Part D's quantitative arithmetic cross-checks transparently labeled as cross-checks of Theorem 2–3 numbers alongside the newly computed `detE10 = −1` and all six `dim V^{\mathfrak{k}}` values.
- **`R2-B-P1`:** Harmonized `§0` Table Row 4 (`line 31`) Reading 1 cell from `Lifted (with mirror doubling)` to `No (exact mirror doubling)` to match `§5.4` Row 4.
- **`R2-B-P2`:** Clarified `§5.4` Row 3 (Krasnov `Spin(11, 3)`) salient-cone cell to `No (0; −1 ∈ Spin(3))`.

---

## Final Verification Status

After applying every Round 1 and Round 2 fix:
- `node examples/run.mjs core`: **34/34** PASS
- `node examples/run.mjs exploratory`: **86/86** PASS (including all `4/4` `[W-0045]` checks in `examples/src/reading-boundary-enlargements.mjs`)
- `node wiki/lint.mjs && node wiki/lint-test.mjs`: **45** wiki entries, **0** errors, **0** warnings, **PASS**
