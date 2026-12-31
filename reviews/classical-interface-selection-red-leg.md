# Failure-Mode-Split Red-Leg Audit — Thread P Track 4A (`W-0044`, Issue #31, PR #32, `OP-24` × `OP-21` × `OP-22`)

- **Audited commit:** `b304df3` (`thread-p/classical-interface-and-selection`)
- **Targets:** `notes/classical-interface-and-selection.md`, `examples/src/classical-interface-selection.mjs`, `examples/run.mjs` (`[W-0044]`), `examples/README.md`, `wiki/entries/w-0044-classical-interface-and-selection.md`, `wiki/INDEX.md`, `OPEN-PROBLEMS.md` (`OP-21`, `OP-22`, `OP-24`), `epics/epic-4-rosetta-table.md`
- **Protocol:** `AGENTS.md` failure-mode-split authorship-blind red-leg:
  - **Track A** (`w0044_red_leg_a`): code, false-control, mutation, and adversarial counterexample hunt.
  - **Track B** (`w0044_red_leg_b`): statement-only clean-room hinge reproof + primary-source verification against Barnum–Graydon–Wilce (2020), Barnum–Wilce (2014), Aubrun–Lami–Palazuelos–Plávala (2021), Baez (2002), Baez–Schwahn (2026), Dubois-Violette (2016), Todorov–Drenska (2018), Todorov–Dubois-Violette (2018), Faraut–Korányi (1994), Hanche-Olsen (1983), and MacGregor (2026).
- **Outcome:** All four core mathematical theorems passed independent clean-room reproof directly from Pistol's Fano table, and all five standing false-control regimes (`𝔥₃(𝕆_s)`, `𝔥₃(ℍ)`, `ℝ³`, square gbit `C_□`, BGW complex extra bit `𝔥₃(ℂ) ⊗̃ 𝔥₂(ℂ)`) survived adversarial probes. Across both tracks, **8 Breaks** (`3` Track A + `5` Track B), **11 Underpriced items** (`6` Track A + `5` Track B), and **7 Preferences** (`3` Track A + `4` Track B) were identified and repaired in place before promoting `W-0044` from `draft` to `checked`.

---

## Track A Findings (Code, False Controls & Counterexample Hunt)

### Breaks (3 — all fixed)

1. **`A-B1` (`examples/src/classical-interface-selection.mjs`, Theorem 4 `so31Basis` construction):** `intersectMatSubspacesQ(su3ewBasis, so9Basis)` produces 4-dim `𝔲(2)_ew = 𝔰𝔲(2)_ew ⊕ 𝔲(1)_ew`, not 3-dim `𝔰𝔲(2)_ew`, so adjoining the 3 boosts gave a 7-dim `𝔰𝔬(3,1)₁ ⊕ 𝔲(1)` span labeled `so31Basis` without asserting dimension `6`, Lie closure, or zero center.
   - *Fix:* Applied `derivedSubalgebraQ(intersectMatSubspacesQ(su3ewBasis, so9Basis))` to isolate exact 3-dim `𝔰𝔲(2)_ew`, and asserted `su2ewBasis.length === 3`, `so31Basis.length === 6`, `isLieClosedQ(so31Basis)`, and `centralizerInBasisQ(so31Basis, so31Basis).length === 0`.
2. **`A-B2` (`examples/src/classical-interface-selection.mjs`, Theorem 4 Jordan–Petz check):** Tested only 5 of 9 stabilizers (`su3c`, `u3`, `g2`, `so8`, `su3c_tew`), tested only a diagonal prior `diag(1, 4, 9)` (for which `E_mut` also trivially passed Petz recovery!), skipped ambient `denseX` recovery and scale invariance, and computed `petzRecPhiBarE1` as `PhiBarF4^2(e_1)` instead of directly via `h3QuadQ`.
   - *Fix:* Extended Jordan–Petz sufficiency and quadratic bimodule `E_G(P(ρ^{1/2}) X) = P(ρ^{1/2}) E_G(X)` to **all 9 stabilizers** across **all 3 `G`-invariant prior regimes**: non-diagonal complex `rhoHalfU3 = [[2,0,0],[0,3,1+e₁],[0,1−e₁,2]]` for `su3c`/`u3`, non-diagonal real `rhoHalfG2 = [[3,1,0],[1,2,0],[0,0,2]]` for `g2`, diagonal `diag(1,4,9)` for `so8`/`su3c_tew` and `diag(1,4,4)` for `so9_1`/`g12`, and scalar `I₃` for `su3x2`/`f4`. Verified `E_G(ρ) = ρ`, `h3IsPosDefQ(ρ)`, recovery on both `E_G(denseX)` and ambient `denseX`, scale invariance `ℛ_{c ρ, E} = ℛ_{ρ, E}`, **discriminating rejection of `E_mut` on `rhoHalfU3 ∈ Im(E_mut)`**, and direct `applyPetzQ` (`h3QuadQ`) evaluation of `petzRecPhiBarE1`.
3. **`A-B3` (`examples/src/classical-interface-selection.mjs`, Theorem 4 bimodule check):** Tested `E_G(A ∘ X) = A ∘ E_G(X)` on only 2 sparse vectors (`denseX` and a single off-diagonal element), which a 5-dim non-subalgebra projection `E_bad2` (`span(e₁, e₂, e₃, F₂₃(e₃), F₃₁(e₅))`) could bypass.
   - *Fix:* Upgraded `bimodOk` to loop over **all 27 basis elements** of `H3_BASIS` (universal exact proof by bilinearity), and added `E_bad2` alongside `E_mut` as rejected non-subalgebra mutation controls.

### Underpriced (6 — all fixed)

1. **`A-U1` (`examples/src/classical-interface-selection.mjs`, Theorem 1):** Peirce domination tested only diagonal `e₁₂ = E₁₁ + E₂₂` (missing non-diagonal octonionic rank-2 domination and `V_{1/2}` PSD break), `Aut(ℝ³)_0 = {1}` was asserted without solving `Der(ℝ³) = 0`, GPT boost dagger compatibility tested only diagonal boosts, and square-gbit non-self-duality hardcoded `true` without computing the inner product.
   - *Fix:* Added genuine non-diagonal octonionic rank-2 projection `e2OctProj = I₃ − pOct`, `yDomOct = P(e2OctProj)(E₁₁)`, and `dim V_{1/2}(e2OctProj) = 16` with PSD-breaking `V_{1/2}` perturbation; directly solved the 27×9 linear Leibniz system proving `dim Der(ℝ³) = 0` plus indefinite-triple rejection for `C_min = C_max`; tested non-diagonal octonionic `AboostND` and complex `BboostND` boosts across multiple pairs; and computed `dot3Q(sqStateRays[0], sqStateRays[3]) = −1` explicitly.
2. **`A-U2` (`examples/src/classical-interface-selection.mjs`, Theorem 4 Hadamard staircase):** The 10-trial adversarial staircase used `qGeZero` (weak `≥`) instead of strict `<` (`qGtZero`) on generic interior points, and had no witness verifying the exact equality locus.
   - *Fix:* Enforced strict `qGtZero` on all `50` steps of the 10-trial interior check (`X_t = Y_t² + diag(1, 1 + (t+1)/17, 1 + (2t+3)/19)`), and added explicit equality-locus witness `X_eq = diag(6/5, 9/10, 3/2) + (1/5)(F₂₃(e₁) + F₃₁(e₄) + F₁₂(e₇))` certifying `det(E_{G_{k+1}}(X)) == det(E_{G_k}(X)) ⇔ E_{G_k}(X) == E_{G_{k+1}}(X)`.
3. **`A-U3` (`examples/src/classical-interface-selection.mjs`, Theorem 2 isotropy irreducibility & FC3):** Checking only the aggregate span `[𝔥, 𝔪]` cannot distinguish an irreducible module from a direct sum `𝔪₁ ⊕ 𝔪₂` of two nontrivial irreps; and FC3 hardcoded `Q(2, 2) === Q1` instead of computing `Φ_{ℝ³}`.
   - *Fix:* Upgraded both `𝕆P²` and `S⁶` checks to single-seed cyclic span (`span({P} ∪ [𝔰𝔬(9)_3, P])` has dim `16` for every basis seed `P`, and `span({M} ∪ [𝔰𝔲(3), M])` has dim `6` for every basis seed `M`); computed `Φ_{ℝ³} = ∑ L_k² = I₃` directly in FC3.
4. **`A-U4` (`examples/src/classical-interface-selection.mjs`, Theorem 3 `adjointMatOnBasisQ` & Lie closure):** `adjointMatOnBasisQ` solved only on pivot rows without verifying zero residual on all remaining rows (so a non-invariant operator would be silently projected), and `so91_1Basis`/`e6Basis` lacked explicit `isLieClosedQ` assertions.
   - *Fix:* Added exact zero-residual verification across all `N²` rows in `adjointMatOnBasisQ` (throwing on any mismatch) and asserted `isLieClosedQ(so91_1Basis)` and `isLieClosedQ(e6Basis)`.
5. **`A-U5` (`examples/src/classical-interface-selection.mjs`, Theorem 3 split `𝔣_{4(4)}` early-break & strides):** `buildSplitF4DerivationsQ` broke early at `dim === 52`, and `f44LeibnizOk` strided `dIdx += 3`, `a += 3`.
   - *Fix:* Scanned all `351` `[L_a, L_b]` pairs without early termination (`dim === 52` exact) and removed all strides in `f44LeibnizOk` (certifying all `52 × 27 = 1,404` pairs).
6. **`A-U6` (`examples/src/classical-interface-selection.mjs`, Theorem 3 `ℤ₆` mutation & Reading-2 chirality):** `z6NotSmaller` checked hardcoded fractions rather than evaluating directly over `smWeightSpecs`, and Reading-2 chiral pairing `2_L ⊗ (3_{+1/6} ⊕ 1_{-1/2}) ⊕ 2_R ⊗ (3̄_{-1/6} ⊕ 1_{+1/2})` on `V_{1/2}(e₁)_ℂ` was stated in prose without direct simultaneous `(R_z, K_z, Y_6)` weight verification.
   - *Fix:* Computed `z3CandidateFails` and `z2CandidateFails` directly over `smWeightSpecs`, and added direct simultaneous `(R_z = T_{3,\mathrm{ew}}, K_z = L_{e_2 - e_3}, Y_6)` weight diagonalization on `F_{31,ℂ} ⊕ F_{12,ℂ}` certifying the exact chiral pairing (`R_z · K_z = −1/4` vs. `+1/4`).

### Preferences (3 — all addressed)

- **`A-P1`:** Removed dead variable `jRaw1` in Theorem 4 Part C (`checkTrack4aConsolidation`).
- **`A-P2`:** Fixed the sign comment on canonical `𝔰𝔲(2)_ew` generators (`[J_a, J_b] = ± ε_{abc} J_c`, exact orientation documented).
- **`A-P3`:** Harmonized `examples/run.mjs` and `examples/README.md` descriptions 1-to-1 with every strengthened check.

---

## Track B Findings (Clean-Room Hinge Reproof & Primary-Source Audit)

### Clean-Room Hinge Verdicts (4/4 passed)

- **Hinge 1 (Theorem 1 — BGW sharpened Prop. 4.14 & sharp Layer 1 / Layer 2(a) boundary):** Independently rederived that `BGW Def. 2.1 + Def. 4.1(a)` (continuous `G(A) × G(B)` equivariance) force `B ≅ ℝⁿ` and `⟨π(A × B)⟩ ≅ A^{⊕n}` via Faraut–Korányi Thm. III.5.1, Peirce domination, and JvNW rank-`≥ 4` speciality without Def. 4.1(b), Def. 4.1(c), or local tomography; confirmed `π(X, Y) = L_X ⊗ Y ⊂ 𝔥₅₄(ℂ)` has `Tr₂₇(L_p − L_p²) = 4` and `⟨W_ent, ω_Ψ⟩ = −1/6 < 0`.
- **Hinge 2 (Theorem 2 — Continuous interfaces & invariant averaging):** Independently rederived `28 = 14 ⊕ 14` `G₂ × S₃` decomposition, first-order annihilation `∫ D_u(h) = 0` vs. Casimir `Tr(D_u²) = −4 Q(h)`, `(3 + 4 d²)`-point projective 2-designs with `λ_d = 2/(2 + 3d)`, and `⋂_k 𝔰𝔬(9, 1)_k = 𝔰𝔬(8)` vs. `∑_k = 𝔢_{6(-26)}`.
- **Hinge 3 (Theorem 3 — `SU(3)_c`, `(SU(3)_c × SU(3)_ew)/ℤ₃`, `G_SM`, and Reading 1/2 boundary):** Independently recomputed Cartan weights from Pistol's Fano table (`Im 𝕆 = 1 ⊕ 3 ⊕ 3̄`, `𝔤₂ = 2 ⊕ 6_long ⊕ 6_short`, Killing ratio `3`), mutual centralizers `𝔰𝔲(3)_c` & `𝔰𝔲(3)_ew`, `𝔱_ew == span{D_{e₁}(h)}`, `ℤ₃` & `ℤ₆` quotients, and `Cent_{𝔢_{6(-26)}}(𝔰𝔬(3,1)₁) = 𝔰𝔲(4) ⊕ 𝔰𝔬(1,1)` leaving zero internal `𝔰𝔲(2)_L`.
- **Hinge 4 (Theorem 4 — 9-stabilizer conditional expectations, Hadamard staircase, `γ ∈ SU(3)_c`, and `V_{1/2}(e₁)` spin-1/2):** Independently verified the 9-stabilizer orthogonal conditional expectation axioms, `log det` strict concavity giving `≤` with exact equality biconditional `E_{G_k}(X) ∈ 𝔥₃(𝕆)^{G_{k+1}}`, `γ = exp(π H₂) = I₂₇ + 2 H₂² ∈ T_c`, and `C₂|_{V_{1/2}(e₁)} = −(3/4) I₁₆`.

### Primary-Source Audit

Verified directly against primary arXiv / published sources:
- **BGW (2020), `arXiv:1606.09331`:** Def. 2.1, Prop. 3.10 (quoting Hanche-Olsen 1983 Thm. 5.5), §3.4 Table 2, Def. 4.1(a)–(c), Props. 4.3, 4.9, 4.14.
- **BW (2014), `arXiv:1202.4513`; ALPP (2021), `arXiv:1911.09663`; Alday–Fleury–Hansen–Martins–Zavaleta (2026), `arXiv:2611.29622`.**
- **Baez (2002), `arXiv:math/0105155`; Baez–Schwahn (2026), `arXiv:2606.15235` Thm. 1 & §3; Dubois-Violette (2016), `arXiv:1604.01247`; Todorov–Drenska (2018), `arXiv:1805.06739`; Todorov–Dubois-Violette (2018), `arXiv:1806.09450`.**
- **Faraut–Korányi (1994), Thms. III.2.1, III.5.1, IV.2.1; Barker–Foran (1976); Chua (2003); Hanche-Olsen (1983) Thm. 5.5; MacGregor (2026) `RealSeventeen.lean`.**

### Breaks (5 — all fixed)

1. **`B-B1` (`w-0044` line 14; `notes` §0, §2.1, §5.4):** Dropping BGW Def. 4.1(c) (generation) forces `B ≅ ℝⁿ` and the **generated subalgebra** `⟨π(A × B)⟩ ≅ A^{⊕n}`, NOT ambient `AB ≅ A^{⊕n}` (counterexample: `A = 𝔥₃(𝕆)`, `B = ℝ`, `AB = 𝔥₃(𝕆) ⊕ 𝔥₃(𝕆)`, `π(a, b) = (ba, ba)`).
   - *Fix:* Corrected across `notes` (§0, §2.1, §5.4), `W-0044`, and `OPEN-PROBLEMS.md` to state `⟨π(A × B)⟩ ≅ A^{⊕n}` (and ambient `AB ≅ A^{⊕n}` when Def. 4.1(c) holds).
2. **`B-B2` (`notes` §4.0 line 289, §5.4; `W-0044`; `OPEN-PROBLEMS.md`; `epic-4-rosetta-table.md`):** Wrote `Stab_{F₄}(𝔥₃(ℂ_u)) = (SU(3)_c × SU(3)_ew)/ℤ₃`, omitting that the full stabilizer is **disconnected** `((SU(3)_c × SU(3)_ew)/ℤ₃) ⋊ ℤ₂` via Weyl conjugation `c ∈ G₂` (explicitly highlighted in Baez–Schwahn 2026 Thm. 1 & §3).
   - *Fix:* Specified the **identity component** `Stab_{F₄}(𝔥₃(ℂ_u))_0 = (SU(3)_c × SU(3)_ew)/ℤ₃` (noting the outer `⋊ ℤ₂` conjugation in the full stabilizer) across all documents.
3. **`B-B3` (`notes` §5.4 Theorem 4 row):** Stated uniqueness of `E_G` among all `G`-invariant UTP positive maps on `𝔥₃(𝕆)`, which is refuted by convex combinations `(1 − λ) id + λ E_G` and `(1 − t) E_G + t E_{F₄}`.
   - *Fix:* Restricted Theorem 4's ambient morphisms in `notes §5.4`, `W-0044`, `OPEN-PROBLEMS.md`, and `epic-4-rosetta-table.md` to **idempotent** `G`-invariant UTP positive linear projections onto `𝔥₃(𝕆)^G`, explicitly noting the non-idempotent / coarser convex counterexamples.
4. **`B-B4` (`notes` §5.4 Theorem 1 row):** Cited nonexistent `BGW Def. 4.1(d)` (BGW Def. 4.1 only has clauses `(a)`, `(b)`, `(c)`).
   - *Fix:* Replaced with `BGW Def. 2.1 + Def. 4.1(a)`.
5. **`B-B5` (`notes` §5.4 Theorem 3 row):** Described `U(3)` as the "4D Lorentz `𝔰𝔬(3,1)₁` commutant", whereas the full commutant in `𝔢_{6(-26)}` is `Cent_{𝔢_{6(-26)}}(𝔰𝔬(3,1)₁) = 𝔰𝔲(4) ⊕ 𝔰𝔬(1,1)` (`dim 16`) and `U(3)` (`dim 9`) is its `u`-preserving (`F₄`-compact) sub-commutant.
   - *Fix:* Stated both the full 16-dim commutant `𝔰𝔲(4) ⊕ 𝔰𝔬(1,1)` and its 9-dim `u`-preserving compact sub-commutant `U(3)` explicitly.

### Underpriced (5 — all fixed)

1. **`B-U1` (Attribution of size-17 real / size-12 complex Albert PSD lifts):** Misattributed the Albert-cone PSD lifts to Saunderson–Parrilo–Willsky (2015) (which treats `conv(SO(n))`, not `𝔥₃(𝕆)⁺`), and omitted MacGregor (2026) from `W-0044` `Provenance`/`Sources`.
   - *Fix:* Removed Saunderson–Parrilo–Willsky (2015), credited Yin / MacGregor (2026) (`RealSeventeen.lean`), added MacGregor (2026) to `W-0044`, and distinguished projected PSD lifts from direct spectrahedral slices.
2. **`B-U2` (Jordan–Petz `G`-invariant prior regimes):** Prose implied `ρ = diag(1, 4, 9)` is `G`-invariant for all 9 stabilizers, whereas `Spin(9)_1` / `G_SM` force `d₂ = d₃` (e.g. `diag(1, 4, 4)`) and `F₄` / `(SU(3)_c × SU(3)_ew)/ℤ₃` admit only scalar `I₃`.
   - *Fix:* Documented and machine-verified all three `G`-invariant prior regimes across all 9 stabilizers in code (`A-B2`), `notes §5.1`, `W-0044`, `OPEN-PROBLEMS.md`, and `epic-4-rosetta-table.md`.
3. **`B-U3` (Hadamard staircase equality locus):** Stated strict `<` for every dense interior state without carving out the exact equality locus `E_{G_k}(X) ∈ 𝔥₃(𝕆)^{G_{k+1}}` (e.g. `d₁ = (d₂ + d₃)/2`).
   - *Fix:* Stated the monotone staircase `≤` universally with strict `<` iff `E_{G_k}(X) ∉ 𝔥₃(𝕆)^{G_{k+1}}`, certified by both the 50-step strict adversarial check and the explicit equality-step witness `X_eq` (`A-U2`).
4. **`B-U4` (Primary-source theorem/section labels):** Fixed Faraut–Korányi `Prop. III.5.1` → **Theorem III.5.1**, `Prop. III.2.2` → **Theorem III.2.1** & **Theorem IV.2.1**, "Hanche-Olsen Proposition 3.10" → **BGW Prop. 3.10** quoting **Hanche-Olsen (1983) Thm. 5.5**, `BGW Cor. 4.16` → **BGW §3.4 Table 2**, and credited `Spin(9) ∩ (SU(3)×SU(3))/ℤ₃ = G_SM` to **Todorov–Dubois-Violette (2018)** / **Todorov–Drenska (2018)** / **Baez–Schwahn (2026)** (crediting **Dubois-Violette (2016)** for the `𝔥₃(ℂ) ⊂ 𝔥₃(𝕆)` setting).
5. **`B-U5` (`W-0044` 9-stabilizer fixed-point dimensions):** Replaced `(dim 1, 2, 3, 5, 9, 27)` (missing `dim 6` for `G₂` and erroneously including `27` for the trivial group) with `(dim 1, 2, 3, 5, 6, 9)`.

### Preferences (4 — all addressed)

- **`B-P1`:** Explicitly defined the octonionic Leibniz defect `δ_D(a, b) := D(a)b + aD(b) − D(ab)` and Jordan Leibniz defect `δ_D(A, B) := D(A) ∘ B + A ∘ D(B) − D(A ∘ B)` in `notes §§4.1–4.2`.
- **`B-P2`:** Added the Barker–Foran (1976) intrinsic non-self-duality reference for the square-gbit cone `C_□` in `notes §2.5`, References, and `W-0044`.
- **`B-P3`:** Stated "continuous (hence smooth)" uniformly in Theorem 1A (`notes §2.1`).
- **`B-P4`:** Replaced the `inspirehep.net` link for Todorov–Dubois-Violette (2018) with canonical `https://arxiv.org/abs/1806.09450`.

---

## Re-Verification After Repairs

All four repository verification suites re-ran cleanly after applying every Track A and Track B repair:
- `node examples/run.mjs core`: `34/34` passed.
- `node examples/run.mjs exploratory`: `82/82` passed (all 4 `[W-0044]` checks green in exact `BigInt` `ℚ`/`ℚ[i]` arithmetic).
- `node wiki/lint.mjs`: `44` entries checked, `0` errors, `0` warnings.
- `node wiki/lint-test.mjs`: `PASS stale INDEX labels are rejected`.
