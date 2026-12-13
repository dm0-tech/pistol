# Failure-Mode-Split Red-Leg Audit — Thread P Track 2 (`W-0041`, Issue #25)

- **Audited commit:** `2f9899f` (`thread-p/mixed-state-op12`)
- **Targets:** `notes/mixed-state-branes-and-attractors.md`, `examples/src/mixed-state-branes.mjs`, `examples/run.mjs` (`[W-0041]`), `wiki/entries/w-0041-mixed-state-branes-attractors-and-peirce-second-law.md`, `OPEN-PROBLEMS.md` (`OP-12`), `epics/epic-4-rosetta-table.md`
- **Protocol:** `AGENTS.md` failure-mode-split authorship-blind red-leg:
  - **Track A** (`red_leg_track_a_code_controls`): false-control, counterexample, and executable code verification hunt.
  - **Track B** (`red_leg_track_b_hinge_sources`): statement-only clean-room hinge reproof (executed before reading the note's proofs) + primary-source verification.
- **Outcome:** All four core theorems passed clean-room mathematical verification. Across both tracks, **8 Breaks**, **7 Underpriced items**, and **5 Preferences** were identified and repaired in place before promoting `W-0041` from `draft` to `checked`.

---

## Track A Findings (Code, False Controls & Counterexample Hunt)

### Breaks (3 — all fixed)

1. **`A-B1` (`examples/src/mixed-state-branes.mjs:855-865`):** `exactSymmetricInertia(M)` mirrored `A[c][r] = A[r][c]` inside the elimination loop, double-subtracting off-diagonal entries on dense matrices (returning `{ pos: 3, neg: 0, zero: 0 }` instead of `{ pos: 2, neg: 0, zero: 1 }` on the singular PSD matrix `[[1, 1, 1], [1, 2, 3], [1, 3, 5]]`). Although sparsity prevented error on `G52` and the Hessians, the routine was buggy.
   - *Fix:* Snapshotted `const rowI = A[i].slice()` before elimination, removed the mirroring loop, and added an explicit regression test on `[[1, 1, 1], [1, 2, 3], [1, 3, 5]]` inside Check 1 (`inertiaRegressionOk`).
2. **`A-B2` (`notes/mixed-state-branes-and-attractors.md:246`):** Claimed `a(c, s) I a(c, s)† = diag(c² − s², c² − s², 1)`, omitting the nonzero off-diagonal entries `±2 c s e₄` (since `a(c, s)† = a(c, s)` is Hermitian). Track A also verified over exact `ℚ` that `(a X) a = a (X a) = P(a)(X)` holds across all 27 dimensions of `𝔥₃(𝕆_s)` and that `h3SplitJordanMulQ` satisfies the Jordan identity.
   - *Fix:* Replaced with `P(a(c, s))(I) = a(c, s)² = [[c² − s², 2 c s e₄, 0], [−2 c s e₄, c² − s², 0], [0, 0, 1]]`, diagonal at `(1, 0)` and `(0, 1)`.
3. **`A-B3` (`notes/mixed-state-branes-and-attractors.md:519, 523`):** Quoted `maxErr < 5 × 10⁻¹⁵` and `maxFlatErr < 4 × 10⁻¹⁵` whereas the actual run produced `5.96 × 10⁻¹⁵` and `5.33 × 10⁻¹⁵`.
   - *Fix:* Updated both bounds to `< 10⁻¹⁴` (matching `W-0041` and actual run `maxShirshovErr = 4.46 × 10⁻¹⁵`, `maxFlatErr = 5.33 × 10⁻¹⁵`).

### Underpriced (5 — all fixed)

- **`A-U1`:** Swapped `Q2a` / `Q2b` labels in `examples/src/mixed-state-branes.mjs` to match Table 1.1 (`Q2a = diag(1, 1, 0)`, `Q2b = diag(1, −1, 0)`).
- **`A-U2`:** Clarified in §1.2 that on compact `𝔥₃(𝕆)`, `det(a(c, s)) = c² − s²` vanishes at `c = s = 1/√2` (singular) and `a(0, 1)` is a `det = −1` Hermitian involution (`a(0, 1)² = I`), not a compact rotation.
- **`A-U3`:** Replaced Check 2's trivial split norm check with explicit construction of `B = diag(1, 1) + E₁₂(e₄)` (`tr = 2, det = 2`) and isotropic spinor `w = (1, −e₄)ᵀ` (`w† w = 0`, `B w = (0, −2 e₄)ᵀ ≠ 0`, `w† B w = −2 < 0`), and corrected the corresponding hedge in §2.1.
- **`A-U4`:** Added an explicit 26-dimensional hypersurface tangent-pullback check of `V_BH = Z² + g^{ij} ∂_i Z ∂_j Z = 3 Tr(Q, P(h) Q)` on generic dense non-diagonal `h ∈ 𝔥₃(𝕆)⁺` (`det h = 1`) and generic `Q` in Check 3 (`pullbackIdentityOk`), and explicitly evaluated `S_vN` on both base and unit-det-boosted normalized states in Check 4 (`|ΔS_vN| > 10⁻³`).
- **`A-U5`:** Aligned Check 2's trial count (`25` per algebra, not `12`), sedenion witness (`A = ψ ψ†`, `B = 0`, `det(X) = −4`), Check 4's non-BPS witnesses (`X₁ = [[0, 1, 0], [1, 0, 0], [0, 0, −1]]`, `X₂ = [[−1, 2, 0], [2, −1, 0], [0, 0, −1]]`), and `OPEN-PROBLEMS.md`'s sedenion defect phrasing.

### Preferences (3 — all addressed)

- **`A-P1`:** Disambiguated `n = dim_ℝ 𝕂 ∈ {1, 2, 4, 8}` vs. spacetime dimension `D = n + 2 ∈ {3, 4, 6, 10}`.
- **`A-P2`:** Unified symplectic notation (`USp(6)`, `USp(2, 4)` with Lie algebras `𝔰𝔭(3)`, `𝔰𝔭(1, 2)` and maximal compact `𝔰𝔭(1) ⊕ 𝔰𝔭(2)`) and wrote `|Q|⁻¹` instead of `‖Q‖⁻¹` in `W-0041`.
- **`A-P3`:** Removed the informal parenthetical before the Faraut–Korányi principal-minors proof in Theorem 2(2), and simplified `2n` in `mixed-state-branes.mjs`.

---

## Track B Findings (Statement-Only Clean-Room Reproof & Primary-Source Audit)

### Breaks (5 — all fixed)

1. **`B-B1` (Math — `W-0041:16`, `notes:95-97, 467-476`):** Claimed `h(t) = P(e^{t Y}) h_*` (`Y ∈ V_{1/2}(e₁)`) is an all-orders flat modulus and `P(e^{t Y}) Q = Q` for *every* non-BPS `det(Q) > 0` charge. Track B produced an explicit counterexample (`Q = diag(4, −1/2, −1/2)`, `h_* = diag(1/4, 2, 2)`, `Y = E_{12}(1)`, `t = 0.5`: `V_BH(Q, P(e^{t Y}) h_*) = 22.718 ≠ 9`), because `P(e^{t Y})` and `P(h_*^{1/2})` do not commute when `h_* ≠ I`.
   - *Fix:* Corrected to the exact general formula `h(t) = P(h_*^{1/2}) e^{2 t Y} = P(h_*^{1/2}) P(e^{t Y}) I` (`Y ∈ V_{1/2}(e₁)` for the unique positive spectral idempotent `e₁` of `Q`), proving flatness via the fundamental identity `P(P(a) b) = P(a) P(b) P(a)` and Shirshov–Cohn `P(e^{t Y}) W_* = W_*` on the whitened charge `W_* = P(h_*^{1/2}) Q`. Added an explicit mutation control in Check 3 (`generalNonBpsFlatOk`) verifying that naive `P(e^{t Y}) h_*` fails (`≈ 22.718`) while `P(h_*^{1/2}) e^{2 t Y}` stays identically `9 = 9 Z²`.
2. **`B-B2` (Primary source — Borsten et al.):** Conflated `arXiv:1108.0424` (*Small Orbits*, Phys. Rev. D 85 (2012), 086002, containing §II.B `N = 8` Table I & §II.C `N = 2` Magic Table II) with `arXiv:1108.0908` (*Explicit Orbit Classification of Reducible Jordan Algebras and Freudenthal Triple Systems*, Comm. Math. Phys. 325 (2014), 17–39).
   - *Fix:* Corrected the title, journal, year, and URL to *Small Orbits*, Phys. Rev. D 85 (2012), 086002 (`arXiv:1108.0424`) everywhere.
3. **`B-B3` (Primary source — Ferrara & Günaydin `hep-th/0606108`):** Wrong equation numbers for `V_BH` (`Eqs. (4-1)–(4-4)`, not `(3-14)–(3-15)`), compact `Aut(J)` stabilizer (`§3 Eq. (3-18) & Table 3`, not `(4-14)–(4-17)` which derive `V_BPS = Z²` and `V_NBPS = 9 Z²`), and non-BPS flat moduli (`§4 Eqs. (4-19)–(4-23)` give `SO(9)` branching and attractor equations; quadratic masslessness is `§5 Eq. (5-12)`, with higher-order flatness explicitly left open in that paper and proved to all orders here via Shirshov–Cohn).
   - *Fix:* Updated every equation and section citation accurately across the note and `W-0041`.
4. **`B-B4` (Primary source — `arXiv:2209.05004`):** Omitted coauthor Abhiram Kidambi, misquoted article ID (`2300258` → `2300242`), and cited `§6` instead of `§5` (and `§13`) for the M-theory/string-theory embedding of octonionic magical supergravity (`§6` covers 5D black-hole orbits).
   - *Fix:* Corrected to M. Günaydin & A. Kidambi, Fortschr. Phys. 72 (2024), 2300242, `arXiv:2209.05004`, §5 & §13 (and §6 for 5D orbits).
5. **`B-B5` (Primary source — Faraut & Korányi 1994):** Cited `Prop. VI.3.1` (actually Lemma VI.3.1 on nilpotency of `2 z □ c`) instead of Ch. VI.3 (Theorem VI.3.5 / Proposition VI.3.8 / Proposition VI.3.10) for Gauss decomposition / principal-minors positivity. (Props. II.3.3 & III.4.2 verified correct.)
   - *Fix:* Corrected to Ch. VI.3 (Thm. VI.3.5 / Props. VI.3.8 & VI.3.10).

### Underpriced (2 — both fixed)

- **`B-U1`:** Upgraded §1.2's proof that `a(cos θ, sin θ) ∈ E_{6(6)}^0` acts well-definedly and preserves `det` across all 27 dimensions of `𝔥₃(𝕆_s)` using `A = [[0, e₄, 0], [−e₄, 0, 0], [0, 0, 0]] ∈ 𝔥₃(𝕆_s)`, Artin's theorem, and `P(exp(θ A)) = exp(2 θ L_A) ∈ E_{6(6)}^0`.
- **`B-U2`:** Standardized group-level notation across Theorem 1 (`SU(3), USp(6)` and `SU(1, 2), USp(2, 4)` at covering-group level, noting faithful `Str₀` center quotients `PSU(3), USp(6)/ℤ₂` and `PSU(1, 2), USp(2, 4)/ℤ₂`, plus full `SL(3, ℝ)` stabilizer `SO(1, 2)` vs. identity component `SO₀(1, 2)`).

### Preferences (2 — both addressed)

- **`B-P1`:** Fixed `d`-dimensional vs. `(n + 2)`-dimensional Lorentz vector typo in Theorem 2(3).
- **`B-P2`:** Noted the exact normalization relation between our unrescaled pullback `g_{ij} = a_{IJ} ∂_i h^I ∂_j h^J` (`V_BH = Z² + g^{ij} ∂_i Z ∂_j Z`) and GST / `hep-th/0606108` Eqs. (2-4)–(2-5), (4-3)–(4-4) (`g_{xy} = (3/2) a_{IJ} ∂_x h^I ∂_y h^J`, giving `V_BH = Z² + (3/2) g^{xy} ∂_x Z ∂_y Z` with the same `V_BPS = Z²` and `V_NBPS = 9 Z²`).

---

## Re-Verification After Repairs

All four verifiers run clean after applying every fix above:
- `node examples/run.mjs core`: `34/34` passed.
- `node examples/run.mjs exploratory`: `70/70` passed (including strengthened `[W-0041]` checks: `inertiaRegressionOk`, explicit split `w† B w = −2`, 26-dim tangent-pullback `pullbackIdentityOk`, general non-BPS `h_* ≠ I` `generalNonBpsFlatOk` mutation control, and boosted `ΔS_vN` verification).
- `node wiki/lint.mjs`: `41 entries, 0 error(s), 0 warning(s)`.
- `node wiki/lint-test.mjs`: `PASS stale INDEX labels are rejected`.
