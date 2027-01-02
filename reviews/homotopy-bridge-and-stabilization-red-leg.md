# Failure-Mode-Split Red-Leg Audit — Thread P Track 5 (`W-0046`, Issues #38 & #39)

- **Audited commit:** `b30a095` (`thread-p/homotopy-bridge-and-stabilization`, pre-audit snapshot containing Theorems 1–4)
- **Targets:** `notes/homotopy-bridge-and-stabilization.md`, `examples/src/homotopy-bridge-and-stabilization.mjs`, `examples/run.mjs` (`[W-0046]`), `examples/README.md`, `wiki/entries/w-0046-homotopy-bridge-and-stabilization.md`, `wiki/INDEX.md`, `wiki/rosetta.md`, `wiki/ledger.md` (`P-01`–`P-04`), `OPEN-PROBLEMS.md` (`OP-11`, `OP-22`, `OP-26`)
- **Protocol:** `AGENTS.md` failure-mode-split authorship-blind sequential two-leg audit on untouched commit `b30a095`:
  - **Track A (`red_leg_track_a_auditor` — Code, False Controls & Counterexample Hunt):** adversarial inspection of every exact-`𝔽₂` / `ℤ` / `ℚ` verifier, linear-algebra kernel (`symInertiaQ`, `smithNormalFormZ`), mutation control, tautology risk, and standing false control (non-Hurwitz `d = 6, 10, 12`, odd `d = 1, 3, 5, 7`, sedenions `𝕊₁₆`, rank-2 spin factors `JSpin_{n+1}`, non-spin `v₂ = h`, odd-`Â` 8-manifolds, `B(ℤ/2)³` torsion `Q₁`, and inner `γ ∈ SU(3)_c`).
  - **Track B (`red_leg_track_b_auditor` — Statement-Only Clean-Room Hinge Reproof & Primary-Source / Ledger Audit):** independent mathematical reproof of all four theorems from `notes/homotopy-bridge-and-stabilization.md` without reading code, plus independent verification of primary citations and `wiki/ledger.md` Rules 1–4 adjudication for `P-01`–`P-04`.
- **Outcome:** All four core mathematical theorems passed clean-room hinge verification. Track A uncovered **4 Breaks** (including a real Schur-complement symmetry bug in `symInertiaQ` and a tautological `smithNormalFormZ([[1n]])` check), **9 Underpriced**, and **3 Preferences** (11 targeted attacks passed cleanly). Track B uncovered **6 Breaks** (3 prose/table mathematical errors and 3 wrong primary-source URLs/titles), **8 Underpriced** (notably requiring `P-02 = partial` alongside `P-04 = partial` under `wiki/ledger.md` Rules 2–3, and upgrading the non-Hodge `P-03` witness from a synthetic model to an unconditional Meyer-theorem proof on `T(M₆)`), and **5 Preferences**. Every single Break, Underpriced item, and Preference from both tracks was repaired in place prior to promoting `W-0046` to `checked` and adjudicating `P-01`–`P-04` in `wiki/ledger.md`.

---

## Track A: Code, False Controls & Counterexample Hunt (`b30a095`)

### Breaks (4 — all fixed)

1. **`A-B1` (`examples/src/homotopy-bridge-and-stabilization.mjs` — `symInertiaQ` Schur-complement symmetry bug):** In both the `1×1` and `2×2` pivot branches of `symInertiaQ`, clearing `A[k][i]` / `A[k+1][i]` inside the `i`-loop mutated pivot rows before reading them in later `i`-iterations for the same pivot step, corrupting inertias on general dense symmetric matrices with off-diagonal fill-in (tested counterexamples: `[[1, 1, 1], [1, 2, 0], [1, 0, 2]]` misreported `(2, 1, 0)` instead of `(3, 0, 0)`, and a `4×4` `2×2`-pivot block `[[0,1,1,0],[1,0,0,1],[1,0,1,0],[0,1,0,1]]` misreported `(2, 2, 0)` instead of `(3, 1, 0)`).
   - **Fix:** Moved zeroing of `A[k][i]` / `A[k+1][i]` after the inner `j`-loop (and deferred clearing until after all Schur-complement reads for that pivot step), added explicit input symmetry assertion rejecting asymmetric matrices, and added all three adversarial counterexample regressions (`3×3` `1×1`-pivot fill-in, `4×4` `2×2`-pivot fill-in, and asymmetric rejection) to Theorem 1.
2. **`A-B2` (Theorem 2D — tautological `smithNormalFormZ([[1n]])` check for `π₇(F₄) = 0`):** Passed a hardcoded `1×1` matrix `[[1n]]` to `smithNormalFormZ` and described `π₇(F₄) = 0` as "certified via exact SNF on the `𝕆P² = F₄/Spin(9)` fibration," which is circular because `|∂| = 1` was hardcoded rather than computed.
   - **Fix:** Removed the fake `smithNormalFormZ([[1n]])` call; explicitly documented `π₇(F₄) = 0` as imported from Mimura (1967, Table p. 131) and cross-checked with the `𝕆P² = S⁸ ∪ e¹⁶` CW exact sequence (`π₇(𝕆P²) = 0`, `π₈(𝕆P²) = ℤ`, `Hom(ℤ/2, ℤ) = 0` forcing `∂` injective with finite cyclic cokernel `ℤ/|∂|`, and Mimura establishing `|∂| = 1`).
3. **`A-B3` (`notes/homotopy-bridge-and-stabilization.md` line 131 — `+12/−12` vs. code `+6/−6`):** Prose stated the mixed CY₄ slice had diagonal entries `+12` and `−12`, whereas the code tested `Q_cy4Mixed = diag(6, −6)` (`Q(u + v) = 6 × 4 = 24`, `Q((u + v)/2) = 6`).
   - **Fix:** Corrected line 131 to `+6` and `−6` (`Q_cy4Mixed = diag(6, −6)`).
4. **`A-B4` (`notes/homotopy-bridge-and-stabilization.md` lines 26, 132 — "primitive `H^{2,2}` sublattice" mislabeling):** Described the rank-3 Braun–Valandro sublattice `{H², Π₁, Π₂}` (`det = 2604`) as "primitive," even though it contains `H²` itself (the primitive hyperplane orthogonal complement has rank 2).
   - **Fix:** Relabeled honestly as the "rank-3 algebraic `H^{2,2}` sublattice spanned by `{H², Π₁, Π₂}`" in both lines 26 and 132.

### Underpriced (9 — all fixed)

1. **`A-U1` (Theorem 2C — `S₁₆` Middle–Moufang breakdown untested directly):** Verified the sedenion zero divisor `(e₃ + e₁₀)(e₆ − e₁₅) = 0` but did not explicitly witness `P(M)(z z†) ≠ (M z)(M z)†` in `S₁₆`.
   - **Fix:** Added a direct `S₁₆` Middle–Moufang intertwining breakdown test across `b = e₁..e₁₅`, verifying explicit failure of `P(M)(z z†) = (M z)(M z)†` in code and notes.
2. **`A-U2` (Theorems 3B & 4B — synthetic `u_{40}, u_{31}` lattice `L₉` presented as literal `M₆` sublattice):** Adjoined orthogonal `u_{40}² = +50, u_{31}² = −50` without distinguishing the synthetic Hodge-signature model from an unconditional theorem on `T(M₆) ⊂ H⁴(M₆; ℤ)`.
   - **Fix:** Relabeled `L₉` honestly as `L_{9,model}` (synthetic Hodge-signature lattice witness) AND added an explicit unconditional **Meyer-theorem certification** on `T(M₆) = (H^{2,2})⊥ ∩ H⁴(M₆; ℤ)` (`rank = 2 + 2 h^{3,1} = 854 ≥ 5`, indefinite signature `(2, 852)`, unconditionally guaranteeing a nonzero integral isotropic transcendental class `w ∈ T(M₆)` so `a_RHH + w` is unconditionally an integral non-Hodge RHH-admissible flux on every smooth sextic `M₆`).
3. **`A-U3` (Theorems 4C & 4D — hardcoded `gamma27` diagonal, literal `det = 1`, and hardcoded `Phi27`):** Hardcoded `gamma27 = diag(1, 1, 1, +1⁴, −1⁴, ...)` and `Phi27 = diag(1, 1, 1, 0²⁴)`, checked `gamma27` on one pseudorandom pair `(tX, tY)`, and computed `detGammaV8` from literal `1n/-1n` constants.
   - **Fix:** Derived `H₂ ∈ 𝔰𝔲(3)_c ⊂ 𝔤₂ ⊂ 𝔰𝔬(8)` directly (`H₂(e₄)=e₅, H₂(e₅)=−e₄, H₂(e₆)=e₇, H₂(e₇)=−e₆`), certified `H₂` satisfies the Jordan derivation Leibniz rule across **all `27 × 27 = 729` basis pairs** while annihilating `𝔥₃(ℂ_{e₁})` pointwise, computed `gamma27 = I₂₇ + 2 H₂² = exp(π H₂)` directly from `H₂`, verified `gamma27` preserves the Jordan product across **all `729` basis pairs**, extracted the actual `8 × 8` matrix `gammaV8` from `gamma27` and computed `detQ(gammaV8) === 1` (with innerness in `Spin(8)` certified by `gamma = exp(π H₂) ∈ SU(3)_c ⊂ G₂ ⊂ Spin(8)`), and derived `Phi27` directly from `jordanQuadQ(8, e_k, -)`.
4. **`A-U4` (Theorem 1D — hardcoded coordinate masks for `Φ` / `E_{SU(3)_c}` and diagonal-only Petz prior):** Used coordinate masking instead of `jordanQuadQ`, and tested `E_{SU(3)_c}` only on diagonal `ρ = diag(1, 4, 9)`.
   - **Fix:** Derived Peirce projections `Φ_{e_i}` directly via `jordanQuadQ(d, e_k, x)`, tested `E_{SU(3)_c}` with genuine `jordanMulQ` / `jordanQuadQ` on a non-diagonal complex prior `ρ^{1/2} = [[2, i, 0], [−i, 3, 0], [0, 0, 4]] ∈ 𝔥₃(ℂ_{e₁})`, and added an invalid non-subalgebra mask `eBadMask` rejected by both bimodule and Petz tests.
5. **`A-U5` (Theorem 1C — `S⁷` rational fiber & `S⁸` control asserted without cdga check):** Hardcoded `S7RationalFiberDim: 1` and `S8RationalImageAndFiberTrivial: true` without invoking `buildSphereSullivan`.
   - **Fix:** Directly verified `d`-commutation of `ϕ_c : ℳ(S⁴) → (H*(S⁷; ℚ), 0)` across `x₄, y₇, x₄²` and 4 distinct `c` values, and directly verified `MS8.bettiNumber(4) === 0`, `MS8.bettiNumber(7) === 0`, `MS8.bettiNumber(8) === 1` on `buildSphereSullivan(8, false)`.
6. **`A-U6` (Theorem 2D — `Math.min(..., 10)` cap in Obstruction 1 `[Der, L₀]` closure):** Capped the outer derivation loop at `10` generators instead of checking all basis derivations and full `[Der, Der] ⊂ Der`.
   - **Fix:** Removed the `Math.min(..., 10)` cap and verified full `[Der, L₀] == L₀` and full `[Der, Der] ⊂ Der` closure over all basis elements.
7. **`A-U7` (Theorems 2B & 3C — shortcut formulas for `ch(E)` and `Â₂(S_+)`):** Hardcoded `ch₂` coefficients in 2B and used the shortcut `2 + (1/10) I₈` for `Â₂(S_+)[M₆]` in 3C.
   - **Fix:** Computed `chFromChern(c₁, c₂)` directly via Newton power-sum identities in 2B, and computed `4 p₂(S_+) = p₁² + 192 I₈(S_+) = −36360` and `Â₂(S_+)[M₆] = (7 p₁² − 4 p₂(S_+)) / 5760 = 74160 / 5760 = 103/8` directly from `(p₁², p₂(S_+))` in 3C.
8. **`A-U8` (`notes` line 24 — `End_Ab` scan wording):** Described the `2 / 288 / 28,800` counts as "all endomorphisms in `End_Ab(ℤ ⊕ ℤ/m_d)`" when `End_Ab(ℤ ⊕ ℤ/m_d)` is countably infinite (`a ∈ ℤ`), whereas the scan exhausts all **idempotent-compatible** endomorphisms (`a² = a ⇒ a ∈ {0, 1}`).
   - **Fix:** Clarified in `notes` line 24 that the scan is exhaustive over all `2 / 288 / 28,800` idempotent-compatible endomorphisms (`a ∈ {0, 1}` forced by `P² = P`).
9. **`A-U9` (Theorem 3A — symbolic `Compact Spin(7) family` labeling):** Presented the 3 algebraic consistency checks `(chi = 66, 144, 300)` alongside explicit geometric constructions like `K3 × K3` and `Hilb²(K3)`.
   - **Fix:** Relabeled clearly as `Symbolic Spin(7) consistency check` (algebraic consistency check of `Â = 1, e(S_+) = 0`, not independent geometric constructions) in both code and `notes` Table 3A.

### Preferences (3 — all addressed)

- **`A-P1`:** Corrected inline comment in Part 3C from `slot 12` to `slot 23 (F_{23}, indices 4..10)`.
- **`A-P2`:** Removed redundant check in Part 1B and replaced `Math.abs(Number(aH2)) % 2 === 0` with exact BigInt `aH2 % 2n === 0n` in Part 3B.
- **`A-P3`:** Preserved and highlighted all 11 passed adversarial attacks (exact `𝔽₂` Milnor cobar `Ext^{1..3}` through `t = 17`, `266`-row rank-`252` `h₀ h₃² ≠ 0` elimination, Bernoulli `|im J|` & `D_{2k}` LTE identity, CICY₄ exact adjunction atlas, Fermat plane intersections `21, −4, 1, 0`, `Sq²` Wu/Cartan proof, `Spin(8)` Cartan triality weights, `18/18` `S₃`-equivariance of `Ψ`, and `B(ℤ/2)³` Milnor `Q₁`).

---

## Track B: Statement-Only Clean-Room Hinge Reproof & Primary-Source / Ledger Audit (`b30a095`)

Track B audited `notes/homotopy-bridge-and-stabilization.md` and `wiki/ledger.md` without reading any JavaScript source file. **All four core theorem hinges passed independent clean-room reproof.**

### Breaks (6 — all fixed)

1. **`B-B1` (`notes` Table 1B, line 104 — wrong generator for `π₁₃(S⁷)` at `d = 7`):** Listed `π₁₃(S⁷) = ℤ/2⟨σ' η₁₄⟩`, which is dimensionally impossible (`σ' ∈ π₁₄(S⁷)` has stem 7, not stem 6; `σ' η₁₄ ∈ π₁₅(S⁷)`). The true generator of `π₁₃(S⁷) ≅ ℤ/2` is `ν₇²`.
   - **Fix:** Corrected line 104 to `ℤ/2⟨ν₇²⟩`.
2. **`B-B2` (`notes` §1B, line 73 — wrong EHP next-term degree):** Wrote the next term in the EHP sequence after `Σ : π_{2d−1}(S^d) → π_{2d}(S^{d+1})` as `π_{2d−2}(S^{2d−1}) = 0` instead of `π_{2d}(S^{2d+1}) = 0` (the Hopf-invariant term for `S^{d+1}` sits in `π_{2d}(S^{2d+1}) = 0`, whereas `π_{2d−2}(S^{2d−1})` belongs to `S^{d−1}`).
   - **Fix:** Corrected line 73 to `π_{2d}(S^{2d+1}) = 0`.
3. **`B-B3` (`notes` §4B, line 362 — wrong Fermat plane intersection geometry for `Π₁, Π₂`):** Claimed `Π₁ = (1,0,0)` and `Π₂ = (0,1,0)` both meet `Π₃ = (1,1,1), Π₄ = (2,2,2), Π₅ = (3,3,3)` transversely at a point. In fact, `Π₁ = (1,0,0)` and `Π₂ = (0,1,0)` match `Π₃ = (1,1,1)` in 1 coordinate (transverse point), but match `Π₄ = (2,2,2)` and `Π₅ = (3,3,3)` in **0** coordinates (disjoint, intersection `0`). The symmetry `Π₁ ↔ Π₂` still preserves `Q` identically!
   - **Fix:** Corrected line 362 to state that `Π₁, Π₂` both meet `Π₀` in a line, meet `Π₃` transversely at a point, and are disjoint from `Π₄, Π₅`.
4. **`B-B4` (`notes` lines 17, 43, 415 — wrong JSTOR URL for James 1955):** Cited `https://www.jstor.org/stable/1969676` (which is a different paper) instead of `https://www.jstor.org/stable/2007107` (I. M. James, *Reduced product spaces*, Ann. of Math. 62 (1955), 170–197).
   - **Fix:** Replaced with `https://www.jstor.org/stable/2007107` at all three occurrences.
5. **`B-B5` (`notes` lines 125, 413 — wrong arXiv ID for Fiorenza–Sati–Schreiber 2020 CMP 377):** Cited `arXiv:1903.02834` instead of `arXiv:1904.10207` (*Twisted cohomotopy implies M-theory anomaly cancellation on 8-manifolds*, Comm. Math. Phys. 377 (2020), 1961–2025).
   - **Fix:** Replaced with `https://arxiv.org/abs/1904.10207` at both occurrences.
6. **`B-B6` (`notes` line 410 — wrong title for Braun–Valandro 2021 `arXiv:2009.11873`):** Wrote `"G4 flux, algebraic cycles and rational curves in Calabi–Yau fourfolds"` instead of the actual title `"G_4 Flux, Algebraic Cycles and Complex Structure Moduli Stabilization"` (JHEP 01 (2021) 207).
   - **Fix:** Corrected the title verbatim in §5.

### Underpriced (8 — all fixed)

1. **`B-U1` (`notes` lines 15, 25, 396 & `wiki/ledger.md` — `P-02` must be adjudicated `partial`, not `hit`):** `P-02` explicitly predicted `"the stabilization kernel contains a free ℤ Hopf-invariant summand at d = 4, 8 ... with no idempotent projection"`. Theorem 1B refutes the literal direct-summand clause (`ker(Σ^∞)` is a non-split free `ℤ` subgroup at `p = 2`, which is why no idempotent projection exists). Under `wiki/ledger.md` Rules 2–3, a split verdict must be scored `partial`, not `hit`.
   - **Fix:** Adjudicated `P-02` as `partial` consistently across `notes/homotopy-bridge-and-stabilization.md` (§0, §4D), `wiki/ledger.md` (with Rule 3 breaking-point note), and `W-0046`.
2. **`B-U2` (`notes` line 223 vs. line 399 — inconsistent `P-04` preliminary status):** Line 223 called `P-04` a `"preliminary hit with refinement"` while Table 4D line 399 called it `partial`.
   - **Fix:** Harmonized both lines (and `wiki/ledger.md`) to `partial` (refuted full `Out(Spin(8)) = S₃` invariance premise + verified `S⁶` / `𝕆P²` / 9-stabilizer interface-independence conclusion).
3. **`B-U3` (`notes` §3B & §4B — unconditional Meyer-theorem proof needed for integral non-Hodge `P-03` witness):** Relying solely on synthetic `u_{40}² = +50, u_{31}² = −50` does not by itself prove an integral isotropic transcendental class exists in `T(M₆) ⊂ H⁴(M₆; ℤ)`.
   - **Fix:** Added the unconditional Meyer-theorem proof (1884) on `T(M₆)` (`rank = 854 ≥ 5`, signature `(2, 852)`) in both code and `notes` §3B/§4B alongside the transparently labeled synthetic `L_{9,model}`.
4. **`B-U4` (`notes` Table 1B, lines 101 & 105 — Toda 2-primary `Eν', Eσ'` vs. full integral torsion generators `τ₄, τ₈`):** Toda's `Eν'` and `Eσ'` generate the 2-primary summands (`ℤ/4` and `ℤ/8`), whereas the full torsion subgroups are `ℤ/12` and `ℤ/120`.
   - **Fix:** Distinguished full integral torsion generators `τ₄ ∈ ℤ/12` (`2`-primary `Eν'`) and `τ₈ ∈ ℤ/120` (`2`-primary `Eσ'`) in Table 1B.
5. **`B-U5` (`notes` Table 4D, line 398 — missing `"on a Hořava–Witten slab"` scope):** Omitted the slab qualification when stating the primitive `(2, 2)` Becker–Becker exclusion on `M₆`.
   - **Fix:** Restored `"on a Hořava–Witten slab"` in Table 4D (matching §3B and `[G01]` Ex. 3.33).
6. **`B-U6` (`wiki/ledger.md` lines 17–18 — swapped `Checked how` placeholders on `P-01` & `P-02`):** `P-01` (`OP-11`) had `"Pending Track 5 Thm 1"` and `P-02` (`OP-22`) had `"Pending Track 5 Thm 2"`, whereas Track 5 implemented `OP-22` as Theorem 1 and `OP-11` as Theorem 2.
   - **Fix:** Recorded the exact checked-how entries (`Theorem 2 + 4A` for `P-01`, `Theorem 1 + 4A/4B` for `P-02`) with commit hashes when updating `wiki/ledger.md`.
7. **`B-U7` (`wiki/ledger.md` Rule 4 — do not quote headline hit rate with `4 < 5` checked predictions):** After adjudicating `P-01`–`P-04`, the tally is **10 committed, 4 checked (`2 hit, 2 partial, 0 miss`)**, which is strictly fewer than `5`.
   - **Fix:** Enforced Rule 4 strictly across `wiki/ledger.md`, `W-0046`, and all summaries (explicit tally recorded, no headline hit-rate percentage quoted).
8. **`B-U8` (`notes` §2D, line 212 — circular SNF claim for `π₇(F₄) = 0`):** Independently flagged the same gap as Track A `A-B2`.
   - **Fix:** Clarified Mimura (1967, Table p. 131) import + `𝕆P²` CW exact-sequence cross-check.

### Preferences (5 — all addressed)

- Cited [Adams & Atiyah 1966](https://academic.oup.com/qjmath/article-abstract/17/1/31/1577232) inline in §2B alongside [Adams 1966, J(X)-IV](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-JX4.pdf).
- Stated the `Spin(8)` orientation convention (`e(S_+) = 0 ⇔ e(V₈) = 24 I₈(V₈)`) explicitly in §3C.
- Explained primitive-root stabilization of `D_m = gcd_{2 ≤ r ≤ 60} r^m(r^m − 1)` in §4A.
- Added the canonical nCatLab URL `https://ncatlab.org/schreiber/files/Completing-11D-Sugra-I_26-12-26.pdf` alongside the archive mirror for `[G01]` in §5.
- Kept `W-0046` prose and `wiki/rosetta.md` free of any unverified `[L08]`/`[G01]` Lean-archive claims (leaving both archives unpacked for external verifiers).

---

## Final Verification Status

After applying every Track A and Track B repair:
- `node examples/run.mjs core`: **34/34** PASS
- `node examples/run.mjs exploratory`: **90/90** PASS (including all `4/4` `[W-0046]` checks in `examples/src/homotopy-bridge-and-stabilization.mjs`)
- `node wiki/lint.mjs && node wiki/lint-test.mjs`: **46** wiki entries, **0** errors, **0** warnings, **PASS**
