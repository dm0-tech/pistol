# Executable examples (P0.5)

Plain-code computations of every finite-model claim marked ⚙ in the spec's
claim ledgers (`spec/00-level-0.md` §8, `spec/01-level-1.md` §8, and the
draft `spec/02-level-2.md` §7). No proof assistant, no dependencies —
Node ≥ 18 only.

```
node examples/run.mjs              # all groups (default)
node examples/run.mjs core         # spec 00–02 finite-model checks
node examples/run.mjs exploratory  # OP/wiki research computations
```

Each enabled check prints its ledger item; each group gets a separate
pass/fail summary, and the run exits nonzero on any enabled failure. `core`
does not run or make claims for the exploratory bridges. Per the honesty
mechanism (PHASE-0-PLAN.md), a mismatch between a script and the spec is a
spec bug to be filed, never silently patched around.

## What is computed, and how honestly

| Module | Contents |
|---|---|
| `src/sierpinski.mjs` | Finite 𝒮 = Set^→ implementation: hom-set enumeration and iso testing for supplied finite objects, the four levels' modalities (□₀/◯₀, open, ♭/♯, max), rung-2 Π₀/ʃ and products, subobjects, Ω = (3 → 2) with classifier and pullback |
| `src/topologies.mjs` | All Grothendieck topologies on the walking arrow {a → b}, enumerated **from the axioms** (maximality, stability, transitivity over honest sieve pullbacks) — not from the spec's derived shortcuts — so the "exactly four" claim is independently confirmed |
| `src/sset.mjs` | Truncated simplicial sets (dims ≤ 2): Δ[0], Δ[1], the simplicial circle Δ[1]/∂Δ[1], sub-presheaf enumeration (Ω₀ = 2, Ω₁ = 5), Disc/coDisc, π₀/ʃ/♭ and pointwise products, level-wise iso testing, and validation of represented domains, codomains and simplicial identities |
| `src/guarded.mjs` | Bounded OP-13 experiment: independently enumerated finite-chain sieves; Ω and predicate-level later in 2/3/4-stage truncations; the exact stage-2/stage-1 dictionary with repo 𝒮; an object-level witness that the later endofunctor is non-idempotent |
| `src/intrinsic-becoming.mjs` | Exact W-0007/OP-17 real-rung fixtures: the spinor square in `Sym₂(ℝ)`, its null-sheet and causal-cone image, a spacelike mixed bracket, the sign/orientation control, and `ℤ/2` vs. `ℤ/3` showing that three readable roles do not select a structure |
| `src/one-summit-cone.mjs` | Thread P Track 1 (`W-0040`, Issue #23): exact `ℚ` spinor-square lightcones (`a₁ = 0` boundary), Cholesky interior generation, and `d = 3` vs. `4, 6, 10` parity refinement vs. sedenions `𝕊₁₆` & split `𝕆_s` (computed 10-basis `(5,5)` signature); Jordan–Lüders boosts on `JSpin_{n+1}` (`n = 1..8`, scalar `r = 0`) vs. square gbit `dim Aut₀ = 1` + boost composition, Middle Moufang `Spin₀` lift & Freudenthal cubic covariance in `𝔥₃(𝕆)`; Freudenthal `X^# = 0` = diagonal + polarized Baez–Huerta `3-ψ`'s rule + `γ = 0` boundary; and 10-variable exact symbolic `ℚ`-polynomial proof of `diag(G₈(Γ(u, v, w)))` linking Harvey–Lawson's associator to Glennie's `G₈` (`7/28` coordinate 3-plane split, dense 8-component `𝕆³`/`𝕆_s³` spot-checks, and split `𝔥₃(𝕆_s)` control) |
| `src/mixed-state-branes.mjs` | Thread P Track 2 (`W-0041`, Issue #25): exact `ℚ` `Str₀` orbit stabilizer kernels across 5 orbits × 4 algebras (`ℝ, ℂ, ℍ, 𝕆`), Cartan splits `(52, 0)` vs. `(36, 16)` with `[𝔭, 𝔭] ⊂ 𝔰𝔬(9)`, explicit rational `E_{6(6)}^0` path rotating `I ↦ diag(−1, −1, 1)` on split `𝔥₃(𝕆_s)`, exact `52×52` `ℚ` inertia `(28, 24)` of `𝔣_{4(4)}` & dense singular PSD inertia regression; exact `ℚ` non-associative Peirce–Schur complement `det(X) = γ det(A − γ⁻¹ ψψ†)`, `Spin₀(9, 1)` covariance, Sylvester detection of non-BPS `(+, −, −)`, sedenion `𝕊₁₆` defect `−4` on `A = ψψ†` & split `𝕆_s` control (`w† B w = −2 < 0`); exact `ℚ` diagonal & polarized GST metric `a_{IJ}(h) = (1/3) Tr(E_I, P(h⁻¹) E_J)` + 26-dim hypersurface pullback `Z² + g^{ij} ∂_i Z ∂_j Z`, Shirshov–Cohn `P(e^{tY}) Q = exp(2t L_Y) Q`, unique `1/2`-BPS Jordan–Lüders whitening attractor, exact all-orders `2n`-dim non-BPS flat moduli `h(t) = P(h_*^{1/2}) e^{2tY}` (`𝕂H²`, `F_{4(-20)}/Spin(9)` at `𝕆`) with `h_* ≠ I` mutation control, rank-2 runaway & split `(15, 12)` indefinite metric; and `S_BH` vs. `S_vN` non-identification (incl. boosted `ΔS_vN`) + 2,000-trial octonionic Hadamard / Peirce Second Law with cubic Vieta check & non-BPS/split counterexamples |
| `src/cayley-dickson-reflection.mjs` | Thread P Track 2B (`W-0042`, Issue #27): exact `ℚ` 64-pair verification of Pistol's `FANO` table against Cayley–Dickson `ε = −1`, exact `γ`-grading `27 = 15_+ ⊕ 12_-` and `78 = 38_+ ⊕ 40_-` with literal matrix-subspace identity `𝔤₀(𝕆) == 𝔤₀(𝕆_s) = 𝔰𝔲*(6)[(14, 21)] ⊕ 𝔰𝔲(2)[(0, 3)]`; exact `ℚ` Weyl–Berger reflection `𝒲([A, B; C, D]) = [A, −B; C, D]` with `ℤ₂`-twisted bracket flip, exact `ℚ[i]` `det_𝕆(T_γ X) = det_{𝕆_s}(X)`, exact `LDLᵀ` compactness swap `(12, 28) ↔ (28, 12)` swapping `𝔢_{6(-26)} (26, 52) ↔ 𝔢_{6(6)} (42, 36)` and closing `𝔲𝔰𝔭(8) = Der₀ ⊕ L₁^s (0, 36)` vs. `𝔣_{4(4)} (28, 24)`; exact `ℚ` Track 2 observable dictionary (GST metric negation on `𝔍₁`, `L_{E₁₂(e₄)}` compact `𝔲𝔰𝔭(8)` rotation vs. noncompact boost, `8 + 8` split of `V_{1/2}(e₁)`, Peirce Second Law parity); and the Cayley–Dickson tower `d = 2, 4, 8` plus sedenion `𝕊₁₆`, Hull `σ = diag(1, 1, −1)` (`USp(4, 4)`), and `u ∈ S⁶` false controls |
| `src/triality-summit-triple.mjs` | Thread P Track 3 (`W-0043`, Issue #29; `OP-17`): exact `ℚ` `symInertiaQ` regressions + triality algebra `𝔱𝔯𝔦(𝕂) = Stab_{Der(𝔥₃(𝕂))}(e₁, e₂, e₃)` across `ℝ, ℂ, ℍ, 𝕆` (dims `0, 2, 9, 28`, direct `Stab_Der` solves for `ℝ, ℂ, ℍ`; bare-trilinear dims `2, 4, 11, 30`; non-simple `ℍ = 𝔰𝔲(2)³`; unique simple `D₄ = 𝔰𝔬(8)` at `𝕆`), exact `27×27` inner `S₃ = ⟨C, T₂₃, T₁₂ = C T₂₃⟩ ⊂ F₄` commuting with `W-0042` `γ` (unconjugated `T₂₃` rejected) & exact `Hom_{𝔱𝔯𝔦(𝕆)}(ρ_i, ρ_j) = δ_{ij}` certifying faithful outer `S₃ = Out(𝔰𝔬(8))`; exact `52`-dim Lie-closed `𝔣₄ = 𝔰𝔬(8) ⊕ 𝔪₁ ⊕ 𝔪₂ ⊕ 𝔪₃`, three `S₃`-conjugate `36`-dim `Spin(9)_k` subgroups (`center = 0`, `[𝔱𝔯𝔦(𝕆), 𝔪_k] = 𝔪_k` rank `8`) intersecting in `28`-dim `𝔰𝔬(8)`, `S₃ → ℤ/2` breaking at `e₃` (`T₁₂` preserving `V₀(e₃)` setwise & swapping transverse `Spin(8)` slots inside irreducible 16-dim `Spin(9,1)` spinor `V_{1/2}(e₃)`), exact `45`-dim Lorentzian `𝔰𝔬(9, 1)_k` closure (`(9, 36)` inertia, Minkowski `det₂` preservation, wrong-slot boost rejected across all `45` gens) & `W-0035` link; exhaustive `31`-type finite simple Dynkin `Out(𝔤)` classification over `ℂ`/compact isolating `|Aut(D₄)| = 6` vs. `Out(F₄) = Out(E₈) = 1`, exact `248`-dim Barton–Sudbery compact `𝔢_{8(-248)} = 𝔏₃(𝕆, 𝕆)` (`T_{x,y}` span rank `28`, antisymmetry, `[𝔢₈, 𝔢₈] = 248`, compact Killing diagonals `−960/−240`, `455 + 20` Jacobi regression with `cDiag = −1` rejected, closed `52`-dim `𝔣_{4(-52)} ⊂ 𝔢₈`), and explicit rational inner exponentials `Φ_C, Φ_{T₁₂}, exp(π ad(J_k)) ∈ Int(𝔢₈)` (degree-5 minimal polynomials on all `248` basis elements + dense random bracket preservation) realizing simultaneous outer `S₃` triality on both `𝔰𝔬(8)` factors + `𝕆P²` Cartan involutions for `k = 1, 2, 3`; and symmetrization ladder (`𝒮₂` base asymmetry & `OP-22` transitivity) plus 4 standing false controls (split `𝔥₃(𝕆_s)` keeping `28`-dim certified Jordan derivations `𝔰𝔬(4, 4)`, Jordan autos `C/T₂₃/T₁₂` & outer `S₃`, sedenion `𝕊₁₆` keeping cyclic `Re((xy)z)` on all `4,096` triples while `𝔱𝔯𝔦(𝕊₁₆)` collapses to `16`-dim `𝔤₂ ⊕ 𝔲(1)²` with derived ideal certified equal to diagonal `Der(𝕆) = 𝔤₂` & direct Jordan failure, `d = 3` real rung with direct `dim Der(𝔥₃(ℝ)) = 3`, and `[24, 12, 8]` Golay/Leech lattice `Λ₂₄` with exact upper-triangular HNF unimodular `G = (1/8) B Bᵀ` (`det(G) = 1`), exhaustive square-partition check for norms `16` & `32`, `0` roots, and all `196,560` norm-4 vectors genuinely verified through `norm2 === 32 && inLeech8`) |
| `src/classical-interface-selection.mjs` | Thread P Track 4A (`W-0044`, Issue #31, PR #32; `OP-24` × `OP-21` × `OP-22`): exact `ℚ`/`ℚ[i]` BGW axiom audit (sharpened Prop. 4.14 dropping dagger/generation/local tomography, non-diagonal octonionic rank-2 Peirce domination & `V_{1/2}` PSD break, direct `dim Der(ℝ³) = 0`, `F₄ × PU(2)` spectrahedral EJA composite `L_X ⊗ Y ⊂ 𝔥₅₄(ℂ)` with entanglement `⟨W_ent, ω_Ψ⟩ = −1/6`, ALPP dynamical entangled GPT cone `C_min ⊊ C_max` with non-diagonal octonionic/complex boost dagger checks, non-locally-tomographic `𝔥₂(ℝ)`/`𝔥₂(ℂ)` composites, `𝔥₃(𝕆_s)` & square-gbit PR-box controls); continuous classical interfaces `𝕆P² = F₄/Spin(9)` vs. `S⁶ = G₂/SU(3)` (single-seed cyclic isotropy irreducibility), `28 = 14 ⊕ 14` `G₂ × S₃` split of `𝔱𝔯𝔦(𝕆)`, first-order `G₂`/`S₃` annihilation of `W-0035`'s `D_u(h)` vs. dissipative dephasing (`7:3`), exact `(3 + 4 d²)`-pt rational projective 2-designs (`7, 19, 67, 259` pts, `λ_d = 2/(2 + 3d)`) proving `Φ̄^{F₄}` non-idempotent record erasure, & `⋂_k 𝔰𝔬(9,1)_k = 𝔰𝔬(8)` vs. `∑_k = 𝔢_{6(-26)}`; Fano-derived `Im 𝕆 = 1 ⊕ 3 ⊕ 3̄` & `𝔤₂ = 2 ⊕ 6_long ⊕ 6_short` (`W-0026`), `Cent_{𝔣₄}(𝔰𝔲(3)_c) = 𝔰𝔲(3)_ew`, `W-0035` unification `𝔱_ew == span{D_{e₁}(h)}`, exact `ℤ₃`/computed `ℤ₆` quotients for `(SU(3)_c × SU(3)_ew)/ℤ₃` & `G_SM`, Reading 1 (non-chiral `16`) vs. Reading 2 (direct `(R_z, K_z, Y_6)` chiral pairing, `Cent_{𝔢_{6(-26)}}(𝔰𝔬(3,1)₁) = 𝔰𝔲(4) ⊕ 𝔰𝔬(1,1)`, zero internal `𝔰𝔲(2)_L`), 9-stabilizer superselection lattice (`dims 1,2,3,5,6,9`), full-scan/1,404-pair Leibniz split `𝔣_{4(4)}`, & BGW extra-bit `𝔥₃(ℂ) ⊗̃ 𝔥₂(ℂ)`; and Theorem 4 consolidation: 9-stabilizer Jordan conditional expectations `E_G` (universal 27-basis bimodule law rejecting `E_mut` & `E_bad2`, idempotent filtration, monotone generalized octonionic Hadamard staircase `27 → 9 → 5 → 3 → 2 → 1` with strict `<` on all 50 steps of 10-trial adversarial check + equality-locus witness `X_eq`, exact Jordan–Petz sufficiency across all 9 stabilizers & all 3 `G`-invariant prior regimes rejecting `E_mut` vs. `Φ̄^{F₄}` erasing `168/169` of `e₁`), `W-0042` identity `γ = exp(π H₂) ∈ SU(3)_c` commuting with `𝔰𝔲(3)_ew`, closed 6-dim `𝔰𝔬(3,1)₁`, `𝔲(1)_Y` & all 6 `W-0043` `S₃` autos, and `W-0041` `V_{1/2}(e₁)` spin-1/2 Casimir `−(3/4) I₁₆` |
| `src/reading-boundary-enlargements.mjs` | Thread P Track 4B (`W-0045`, Issue #35, PR #36; `OP-24` × `OP-12` × `OP-17`): exact `ℚ`/`ℚ[i]` verification of lifting the `W-0044` Reading 1 / Reading 2 wall beyond one real `𝔥₃(𝕆)`: Theorem 1 explicit 133-dim `𝔢_{7(-25)}` on 56-dim `ℱ(𝔥₃(𝕆))` (exhaustive KKT 3-grading closure, `Ω`/`I₄` invariance, `k₇₉ = 𝔢_{6(-78)} ⊕ 𝔲(1)`), complete Reading 1 chirality lift on `𝔥₃(𝕆)_ℂ` (all 16 `V_{1/2}(e₁)_ℂ` eigenvectors with explicit `(c₁, c₂)` color weights, zero anomaly sums, exact `ℤ₆` quotient) vs. exhaustive Reading 2 no-go inside real `𝔢_{7(-25)}` (`Cent(𝔰𝔬(3,1)₁ ⊕ 𝔰𝔲(3)_c) = 𝔰𝔩(2, ℝ) ⊕ 𝔰𝔬(1, 1) ⊕ 𝔲(1)_Y`, zero compact `𝔰𝔲(2)_L`; unique compact-`𝔰𝔲(2)`-admitting `𝔰𝔬(3,1)_vec ⊂ 𝔰𝔲(3,3)` has zero spin-1/2 vs. Dirac 32); Theorem 2 exact 248-dim `𝔢_{8(-24)} = 𝔏₃(𝕆_s, 𝕆)` vs. `𝔢_{8(8)}` & `𝔢_{8(-248)}`, exact `𝔰𝔬(12,4)₀ ⊕ S_+^{12,4}` & long-root `𝔰𝔩(2, ℝ)` centralizer `== 𝔢_{7(-25)}`, Reading 2 existence lift (`(16, +1/2) ⊕ (16̄, −1/2)`), exact Distler–Garibaldi (2010) mirror doubling & Lemma 7.1/Rem. 7.2 quaternionic anti-involutions `J_a² = −I₁₂₈` across all 3 real forms (`a = 1, 3, 5`), Wilson 5 `D₅ + D₃` splittings & 3-gen wall `128 < 180 < 192`, and `W-0043` inner `S₃` rotating `𝔰𝔬(1,3)` & mixing bosons/fermions; Theorem 3 external `SL(2, ℂ)_ext × E_{6(-78)}` (0 antilinear `G_LR` intertwiners), Baez–Bokor–Boyle bi-Cayley Jordan triple `W` (4,096 triples, trace `12 I₁₆`, `dim_ℝ inn_ℝ(W) = 46`, 3-gen Peirce overlap `24 < 48`), Krasnov `Spin(11, 3) ⊂ SO(12, 4)₀` chiral slice (100% chiral `16` at price of 40 indefinite mixed coset gens `(30, 10, 0)` & `64 < 192`), Kac–Moody `E₆..E₁₁` Cartan dets `(+3..−2)` & Meissner–Nicolai `K(E₁₀)` `56 = 8 + 48` electric charges, cone death vs. 4-rung `γ` lift & `FC3` `𝔥₃(𝕆) ⊕ 𝔥₃(𝕆)` (`Der = 𝔣₄ ⊕ 𝔣₄`); and Theorem 4 consolidation: 4-rung Weyl–Berger reflection bridge `M(𝕆, 𝔸_s) ↔ M(𝕆_s, 𝔸_s)` (`61,504` basis pairs on `𝔢_{8(-24)} ↔ 𝔢_{8(8)}`), unified `dim V^k` salient-cone existence criterion across all 6 modules (incl. exact rank-248 proof `dim Cent_{𝔢_{8(-24)}}(k₁₃₆) = 0`), literal `gl(20, ℚ)` / `gl(32, ℚ)` `FC2` Freudenthal subalgebra isomorphisms inside `𝔢_{7(-25)}`, and five-way quantitative separation invariants |
| `src/homotopy-bridge-and-stabilization.mjs` | Thread P Track 5 (`W-0046`, Issues #38 & #39; `OP-22` × `OP-11` × `OP-26`): exact `𝔽₂`/`ℤ`/`ℚ` verification of Theorem 1 (`OP-22` Pontryagin coproduct `a₁² = 2 a₂`, `symInertiaQ` & `smithNormalFormZ` regressions, Exact Splitting Dichotomy `splits iff d ∉ {2, 4, 8}`, exhaustive `2/288/28,800` idempotent-compatible `End_Ab`/`Hom_Ab` scans, Sullivan minimal cdgas `ℳ(S^n)` with `S⁷` cdga & `S⁸` Betti checks, rational 4-cohomotopy `g² = 0` vs. Braun–Valandro rank-3 algebraic `{H², Π₁, Π₂}` `det = 2604`, and `jordanQuadQ`-derived Peirce `Φ` + non-diagonal complex Petz `E_{SU(3)_c}`), Theorem 2 (`OP-11` / `W-0015` exact `𝔽₂` Milnor cobar `Ext^{1..3}` through `t = 17` with `266`-row rank-`252` `h₀ h₃² ≠ 0`, Adams–Atiyah height-1 `K`-theory `m = 1..32` & Newton-identity `chFromChern`, `Spin₀(d+1, 1)` boosts on `𝕂P²` breaking metric Hopf sphere while preserving conformal Middle–Moufang intertwining vs. `𝕊₁₆` breakdown, and 3 exact obstructions: full-closure `str₀` perfectness `{8, 16, 35, 78}`, `π_{d−1}(K_d)` annihilation, non-Hurwitz `JSpin_{n+1}` boosts), Theorem 3 (`OP-26` `[G01]` Rem. 2.1 / Def. 2.4 / Prop. 3.16(iii) / Ex. 3.35 polynomial & Dirac-index audit, 7-CICY₄ 3-vs-4 parity split + 8 comparison 8-manifolds, `𝔽₂` Wu/Cartan proof on `M₆`, Fermat sextic dual `a_BB`/`a_RHH` witnesses, unconditional Meyer-theorem proof on `T(M₆)` + `L_{9,model}` Hodge rotations, exact `ℚ` `Spin(8)` triality `H⁸(BSpin(8); ℚ) = 𝟏 ⊕ 𝟐` with direct `p₂(S_+)` `Â₂(S_+)[M₆] = 103/8`, `W-0044` interface independence, and `B(ℤ/2)³` Milnor `Q₁`), and Theorem 4 (Bernoulli / Adams–Atiyah / `OP-22` unification `D_{2k} ≡ |im J_{4k−1}|`, twisted RHH ellipsoid non-convexity, `18/18` `S₃`-equivariant `Ψ : span{e₁, e₂, e₃} ≃ H⁸(BSpin(8); ℚ)` vs. `H₂`-derived `γ = exp(π H₂)` verified on all `729` basis pairs with `det(γ|_{V₈}) = +1`, and cross-track compatibility) |
| `run.mjs` | The check battery, one line per ledger item |

Adjunction claims are checked at the level of hom-set cardinalities against
the closed-form counts (e.g. |Hom(♭X, Y)| = |X₀ → Y₀|) over all 121 pairs
from an 11-object bounded family. Equal cardinalities are evidence, not a
constructed transposition or naturality proof; those live in the spec. The
family contains every map between the chosen canonical sets of cardinality
0, 1, or 2 and is not quotiented by isomorphism, so it includes duplicate
arrow shapes. The classifier check verifies both round trips of
Sub(X) ↔ Hom(X, Ω) elementwise **for those 11 objects**, not for all finite
arrows.

The topology enumeration and guarded finite-chain sieve enumeration derive
their candidates from closure axioms and are independent of the claimed
counts. By contrast, modality constructors and several sSet checks are
bounded formula-regression tests: agreement with the spec catches code/spec
drift but is not independent derivation.

The rung-2 Sierpiński checks cover the same 11-object family and all 121
ordered pairs for the inner adjunction's hom-set cardinalities. The sSet
π₀/product checks use only four named finite truncations and test the
canonical comparison, not only cardinality. They regress the formulas and
scope boundary; the coordinate-at-a-time zigzag proof of
`π₀(X × Y) ≅ π₀X × π₀Y` is in `spec/02-level-2.md`, not established by
this finite sample. The product-comparison property alone does not validate
the component implementation: the independent `π₀(Disc 2)=2` assertion is
the control that rejects indiscriminate component collapse.

## Scope (approved)

Everything here is finite or truncated. sSet claims are computed in
dimensions ≤ 2 only; the scripts never claim the infinite case
(PHASE-0-PLAN.md, P0.5 scope note). The mathematical core is written to be
shared with the P0.4 explorer.

The `core` group consists only of the spec 00–02 checks and the sSet model
preflight. The `exploratory` group contains OP-13 and the W-0014–W-0027
research computations, including randomized finite samples. Default `all`
runs both but reports their outcomes separately.

The exploratory semantic-boundary checks are deliberately negative in
scope. They compute that repository `flat` distinguishes Δ[0] from Δ[1],
and that repository `shape = Disc π₀` identifies a point with the truncated
simplicial circle despite the circle model's nondegenerate loop edge.
External homotopy theory supplies the weak equivalence Δ[0] ≃ Δ[1] and the
circle's loop information; the script does not compute weak equivalences,
π₁, holonomy, or differential cohesion. See
`notes/flat-u1-connections-on-circle.md`.

The guarded-recursion module is deliberately a **bounded kill test**, not a
new verification programme. It independently enumerates the finite sieves,
reproduces Birkedal et al.'s predicate formula
`later(k) = min(m,k+1)`, pins the variance dictionary, and separately gives
a component-cardinality witness that the later **endofunctor** is not
idempotent. It therefore rules out identifying that endofunctor with any
idempotent level modality. The script does not test Löb's rule, a guarded
fixed-point theorem, or a classification relative to the open level; those
remain source-backed or open.

License: MIT (see `LICENSE-MIT`), as with all code in this repo.
