# Epic 4 — The Rosetta table: analogies scored by what they predict

*Gate-A brief. Status: **D1 (`wiki/rosetta.md`) and D2 (`wiki/ledger.md`) shipped (2027-01-01)** with Gate-A decisions `D-A1` (two separated tables: division algebras vs. chromatic/homotopical/physics ladder) and `D-A4` (dedicated Type IIB pure-spinor column) ratified and linted in `wiki/lint.mjs`; D3 blind card-lift testing remains optional/deferred.
Originally drafted 2026-11-25 as Epic 3 from the foil session's advice
(transcript T-2026-11-24-A) and the owner's reply: "systematizing analogies in
verified rows of a Rosetta table goes beyond mere guess and verify since
the table indicates dimensions over which new structures may be found."
Renumbered to Epic 4 and refreshed on 2026-12-08 after
[`epics/epic-3-constraint-intersection-pivot.md`](epic-3-constraint-intersection-pivot.md)
occupied Epic 3 on `main` and completed Workstreams 1, 1B, and 2
(`W-0034`, `W-0006` disposed, `W-0035`).*

## Objective

Turn the wiki's analogies from a list into an instrument. The project's
filters work on *facts* (labels, machine checks, red legs). It has no
filter on *analogies*, and models produce resonant analogies almost for
free, so fluency is no evidence. This epic adds the missing filter:

1. a **Rosetta table** whose verified cells are theorems and whose blank
   cells are the conjectures;
2. a **prediction ledger** that scores each analogy by what it predicted
   and whether that held;
3. a **blind-test protocol** (optional at Gate A) that measures whether a
   card helps a fresh model predict a checkable cell.

Note on scope relative to Epic 3:
[`epics/epic-3-constraint-intersection-pivot.md`](epic-3-constraint-intersection-pivot.md)
already runs direct mathematical falsification plus authorship-blind
red-leg audits on active conjectures (`W-0034`, `W-0006` disposal,
`W-0035`). Epic 4 is complementary rather than duplicative: if approved,
D1 (the typed Rosetta matrix) and D2 (the append-only prediction ledger)
summarize which cells are theorems vs. obstructions vs. open questions,
while D3 (blind card-lift testing) can be accepted or descoped at Gate A.

The precedent is Weil's three-column dictionary (number fields, function
fields, Riemann surfaces): analogy reached deep mathematics there because
one column held theorems where another held blanks.

## D1. The table

Lives at `wiki/rosetta.md`. Columns are *settings*; rows are *concepts*.
Every cell is one of:

- **T** — a theorem, with a wiki entry or citation that says it;
- **R** — a reading: a proposed filling, conjectural, with its entry;
- **✗** — a known obstruction, with its theorem;
- **blank** — nothing known to the project. A blank is a question.

A cell may be filled as **T** only by a `sourced` or `machine-computed`
entry. An **R** never upgrades by being repeated.

### Seed (from W-0001–W-0045; cells to be audited at kickoff)

| Concept | Classical probability | Quantum (ℂ) | Quaternionic (ℍ) | Octonionic (𝕆) | Stable homotopy | M-theory / Hypothesis H |
|---|---|---|---|---|---|---|
| **What is conserved at 1** | the sum (ℓ¹). T: Aaronson's island, W-0028 | the magnitude (ℓ²). T: same | the norm. T: Hurwitz | the norm, multiplicative. T: Hurwitz | the unit; ring maps preserve it. T (initiality of 𝕊); R as "certainty": W-0013 | blank |
| **Composing independents** | product rule. T: Cox | tensor product, plus a classical bit (`𝔥₃(ℂ) ⊗̃ 𝔥₂(ℂ) = 𝔥₆(ℂ) ⊕ 𝔥₆(ℂ)`, dim `72 > 36`, NPT Bell witness). T: BGW, W-0044 | composites exist (`Stab_{Sp(3)}(𝔥₃(ℂ)) = U(3)`, `ker = U(1)`). T: BGW, W-0044 | ✗ no non-classical EJA partner under Layer 1 + Layer 2(a) boosts (drops dagger, generation & local tomography); sharp against `F₄ × PU(2)` spectrahedral `L_X ⊗ Y ⊂ 𝔥₅₄(ℂ)` & ALPP entangled GPT cones. T: BGW, ALPP, W-0022, W-0044 | smash product (T); ✗ unstable smash/Cartesian dualizability (W-0006 disposed) | blank |
| **State space of the smallest system** | two points (the bit S⁰). R: W-0012 | S² = ℂP¹, the Bloch sphere. T | S⁴ = ℍP¹. T; also two-qubit base: Mosseri–Dandoloff, W-0028 | S⁸ = 𝕆P¹. T; fibration not principal, machine-checked | the classes 2, η, ν, σ. T: Adams, W-0015 | C-field charge in 4-cohomotopy (maps to S⁴). Sourced hypothesis; mismatch with the Born reading established: W-0028 |
| **Real-time modular flow / dynamics** | ✗ trivial (commutative `M_n` / diagonal `ρ` gives `σ_t^ω = id`). T: W-0035 | unique `Aut(𝔥₃(ℂ))₀`-covariant state-generated modular flow (`dim Der^{H_ρ} = 2`, Tomita–Takesaki KMS `β = 1`). T: W-0035 | ✗ `dim Der(𝔥₃(ℍ))^{H_ρ} = 0` (no nontrivial covariant modular generator). T: W-0035 | ✗ `dim Der(𝔥₃(𝕆))^{H_ρ} = 0` globally & `∫_{S⁶} D_u = ∫_{S₃} D_u = 0` (averaging kills flow, leaving dissipative dephasing `7:3`); T: `u ∈ S⁶` breaks `𝔰𝔬(8) → 𝔲(1)² ⊕ 𝔰𝔲(3)` with `𝔱_ew = 𝔰𝔲(3)_ew ∩ 𝔱𝔯𝔦(𝕆) == span{D_u(h)}`. W-0035, W-0044 | blank | blank (OP-24: physical mechanism selecting `u ∈ S⁶`) |
| **Counting a symmetric possibility BG** | 1/\|G\|. T: Baez–Dolan, W-0018 | 1, for p-groups at height 1. T: W-0018 | #conjugacy classes, p-groups at height 2. T: W-0018 (*column mismatch: heights are not division algebras; see Risks*) | blank | \|Hom(ℤ_pⁿ,G)\|/\|G\|. T: BMCSY | n-torus Dijkgraaf–Witten number. R: W-0018, OP-20 |
| **Updating on evidence** | Bayes' rule / Markov disintegration (`FinStoch`; `FinStoch_±` fails conditionals; `FinRel_total` idempotent `+`; universal `copy` forces a simplex: OP-9; `D` orthogonal to modal ladder: OP-8). T: Cox, Fritz, W-0037 | Lüders filter `P(a^{1/2})ρ/⟨a,ρ⟩` (= `√det(a) Λ_boost(η, n̂)` in `SO₀(3,1)` + `Spin₀(3,1)` lift via `𝔥₃(ℂ)` + 5D `N=2` horizon attractor whitening `h_* = det^{1/3} Q⁻¹`), exact Petz inversion, **and** modularly rotated Petz recovery (`W-0035`, `W-0037`, `W-0040`, `W-0041`). T: W-0037, W-0040, W-0041 | Jordan–Lüders filter (= `√det(a) Λ_boost` + `Spin₀(5,1)` lift + 5D `N=2` attractor whitening), `E_{U(1)}` conditional expectation (`15 → 9`, abelian `ker`), & exact unrotated Jordan–Petz inversion; ✗ global rotated Petz. T: W-0037, W-0035, W-0040, W-0041, W-0044 | Jordan–Lüders filter (`SO₀(9,1)` + `Spin₀(9,1)` + attractor whitening), 9-stabilizer idempotent Jordan conditional expectations `E_G : 𝔥₃(𝕆) → 𝔥₃(𝕆)^G` with universal bimodule law & exact Jordan–Petz sufficiency across all 3 `G`-invariant prior regimes (non-diagonal complex/real, `diag(1,4,9)`/`diag(1,4,4)`, `I₃`), vs. `F₄`-averaged `Φ̄^{F₄} = Π₁ + (1/13) Π₂₆` erasing `168/169` of pointer bit `e₁`. T: W-0037, W-0040, W-0041, W-0044 | blank | 5D `N = 2` magical black-hole attractor `V_BH = 3 ‖P(h^{1/2}) Q‖_F²` = Jordan–Lüders whitening (T: W-0041; boundary: `E_{6(-26)}` vs. split `E_{6(6)}` 11D M-theory on `T⁶`); Jordan–Petz bulk-reconstruction & Quantum Monadology measurement monad open (OP-9, OP-12) |
| **Pure-state / spacetime cone & mixed `det > 0` bulk** | classical simplex `ℝ_{≥0}^n` (T: W-0037); *note column mismatch:* real-quantum rebit `𝔥₂(ℝ)⁺` (`d = 3`, `Q(s) = s sᵀ`, `−id_V` improper) is non-classical (`W-0007`, `W-0040`); `det > 0` `SL(3,ℝ)` non-BPS flat moduli `ℝH²` (`dim 2`, W-0041) | `𝔥₂(ℂ)⁺ ≅ ℝ^{3,1}_+` (`d = 4`); affine `X^# = 0` = `d = 4` `3-ψ`'s rule; `det > 0` Peirce–Schur `M_B² = det/γ`, `1/2`-BPS `SU(3)` vs. non-BPS `ℂH²` (`dim 4`); truncates from `E_{6(6)}` (`k=8≤36`). T: Baez–Huerta, W-0040, W-0041, W-0042 | `𝔥₂(ℍ)⁺ ≅ ℝ^{5,1}_+` (`d = 6`); affine `X^# = 0` = `d = 6` `3-ψ`'s rule; `det > 0` Peirce–Schur `M_B² = det/γ`, `1/2`-BPS `USp(6)` vs. non-BPS `ℍH²` (`dim 8`); shared `γ`-even spine `SU*(6)/USp(6)` (`k=21≤36`) inside both `E_{6(6)}` & `E_{6(-26)}`. T: Baez–Huerta, Yokota, W-0040, W-0041, W-0042 | `𝔥₂(𝕆)⁺ ≅ ℝ^{9,1}_+` (`d = 10`); affine `X^# = 0` = `d = 10` `3-ψ`'s rule; `G₈(Γ)_{11} = −2(1−φ²)`; `det > 0` Peirce–Schur `M_B² = det/γ`, `1/2`-BPS `F₄(−52)` vs. non-BPS `𝕆H² = F₄(−20)/Spin(9)` (`dim 16`, Reading-2 4D spin-1/2 Weyl spinor `C₂ = −(3/4) I₁₆`); unique real-form fork (`k=52>36`) bridged to `E_{6(6)}` by `𝒲` with `γ = exp(π H₂) ∈ SU(3)_c`. T: Baez–Huerta, Glennie, FG06, Yokota, W-0040, W-0041, W-0042, W-0044 | blank (OP-11 homotopy half: Adams classes `2, η, ν, σ` vs. `𝔥₃(𝕆)⁺`) | Baez–Huerta `d = 3,4,6,10` SYM / brane scan (`X^# = 0`, T: W-0040) + 5D `N = 2` magical black holes (`det > 0`, `S_BH = π√det`, T: W-0041); ✗ compact `E_{6(-26)}` does not truncate from split `E_{6(6)}` 11D M-theory on `T⁶` (BDL12, W-0041), bridged by `γ ∈ SU(3)_c` + `𝒲` (T: W-0042, W-0044) |
| **What does the selecting** | invariance under a transformation group. T as method: Jaynes, W-0017 | covariant modular flow selects `𝔥₃(ℂ)` over `ℝ, ℍ, 𝕆`, but finite-dim Tomita–Takesaki selects no state `ρ`. T: W-0035 | ✗ excluded by covariant modular flow (W-0035) | positivity selects compact 𝕆 (T: W-0023, W-0041); ✗ invariant averaging (`W-0036` card 4) refuted as selection substitute (kills `D_u(h)`, kills Lorentz boosts `⋂ 𝔰𝔬(9,1)_k = 𝔰𝔬(8)`, erases classical records `λ_d = 2/(2+3d)`); internal selection of `u ∈ S⁶, e₁ ∈ 𝕆P²` open (T: W-0035, W-0044) | nothing: 𝕊 is initial (OP-21); ✗ pointed causal reduced guarded fixed points collapse to `0` (W-0034); ✗ linear-bridge doubling disposed (W-0006) | integration over all pure spinors with a forced measure. Sourced: Alday et al., W-0036 (type IIB, not M-theory) |
| **Irreversibility / actuality** | mixture flattening / coarse-graining (non-injective `μ : D(D(X)) → D(X)` and marginalization `⟨Dπ₁, Dπ₂⟩`). T: W-0037 | Peirce decoherence `Φ_{e_i}` (`ker` dim 6, strict `ΔS_vN > 0` & Hadamard `ΔS_BH > 0`); ✗ finite-dim Tomita–Takesaki `*`-automorphisms are reversible (`W-0035`). T: W-0037, W-0041 | Peirce decoherence `Φ_{e_i}` (`ker` dim 12, strict `ΔS_vN > 0` & Hadamard `ΔS_BH > 0`). T: W-0037, W-0041 | 9-stabilizer conditional expectations `E_G` give monotone generalized octonionic Hadamard staircase (`27 → 9 → 5 → 3 → 2 → 1`, strict `ΔS_BH > 0` whenever `E_{G_k}(X) ∉ 𝔥₃(𝕆)^{G_{k+1}}`, exact Petz sufficiency) exclusively on compact `𝔥₃(𝕆)⁺` (fails on split `𝔥₃(𝕆_s)` `det: 2 → 1`); `F₄`-averaging `Φ̄^{F₄}` is non-idempotent. T: W-0037, W-0041, W-0044 | stabilization forgets (not injective). T; R as "actuality": OP-22; ✗ set-valued guarded recursion leaves OP-22 untouched (W-0034) | charges live unstably (R: OP-22); 5D `N = 2` generalized Hadamard / Peirce Second Law increases `S_BH = π√det(X)` monotonically (strictly on open dense locus) along `E_G` coarsening on `1/2`-BPS states (T: W-0041, W-0044) |
| **Triality / `S₃` summit symmetry (`OP-17`)** | ✗ directed `𝒮₂` base (`♭ ≠ ♯`, `♯ ∘ ʃ ≠ ʃ ∘ ♯`); real rung `dim 𝔱𝔯𝔦(ℝ) = 0`, `Out(A₁) = 1` (over `ℂ` / compact `𝔰𝔲(2)`). T: W-0002, W-0007, W-0034, W-0043 | `dim 𝔱𝔯𝔦(ℂ) = 2` (abelian `𝔲(1)²`, center 2, `rank π_k = 1`). T: W-0035, W-0043 | `dim 𝔱𝔯𝔦(ℍ) = 9` (non-simple `𝔰𝔲(2)³`, 3 commuting 3-dim ideal kernels, `rank π_k = 6`). T: W-0043 | **unique simple** `𝔱𝔯𝔦(𝕆) = 𝔰𝔬(8) = D₄` (`dim 28`, `Out(D₄) = S₃` over `ℂ`/compact); 3 `S₃`-conjugate `Spin(9)_k` & `𝔰𝔬(9,1)_k`; internalized in `Int(F₄) ⊂ Int(E₈)` via rational `Φ_C, Φ_{T₁₂}` (✗ not positivity-forcing: `𝕆_s` keeps `𝔰𝔬(4,4)` & outer `S₃`; ✗ collapses in `𝕊₁₆` to `16`-dim `𝔤₂ ⊕ 𝔲(1)²`). T: Baez, Barton–Sudbery, W-0043 | upward functor from `𝒮₂` to `𝔥₃(𝕆)` open (unconstructed); ✗ `d = 24` rootless Leech lattice `Λ₂₄` (`det(G) = 1`, `0` roots, `196,560` norm-4 vectors) refutes rank-24 even unimodularity forcing roots (23/24 Niemeier lattices have roots, `Λ₂₄` has none). T: W-0043 | `S₃ → ℤ/2` breaking at `e_k` selects `d = 10` Lorentzian `𝔰𝔬(9,1)_k` + irreducible 16-dim `Spin(9,1)` spinor (`8_s ⊕ 8_c` under transverse `Spin(8)`) (`T: W-0043`); dynamical breaking & time arrow open (`OP-22`) |
| **Classical interface & gauge-observable boundary (`OP-24`)** | finite `ℝⁿ` (`Aut(ℝⁿ)₀ = 1`, zero entanglement `C_min = C_max`); `λ_0 = 1`; `FC3` `𝔥₃(𝕆) ⊕ 𝔥₃(𝕆)` keeps cone (`dim V^k = 2`) with `Der = 𝔣₄ ⊕ 𝔣₄` (rank `4 < 5`, Reading 1/2 still blocked). T: BGW, W-0044, W-0045 | `𝔥₃(ℂ)` (`dim 9`, `Aut = PU(3)`), `Stab_{PU(3)}(e₁) = U(2)`, BGW extra bit in `𝔥₃(ℂ) ⊗̃ 𝔥₂(ℂ)`; `FC2` `ℱ(𝔥₃(ℂ))` embeds canonically as `Cent_{𝔢_{7(-25)}}(𝔰𝔲(3)_c) = 𝔰𝔲(3,3)` (`gl(20, ℚ)` literal iso). T: BGW, W-0044, W-0045 | `Stab_{Sp(3)}(𝔥₃(ℂ)) = U(3)` (`ker = U(1)`, no `SU(3)_c`); `λ_4 = 1/7`; `FC2` `ℱ(𝔥₃(ℍ))` embeds canonically as `Cent_{𝔢_{7(-25)}^γ}(𝔰𝔲(2)_{fix ℍ}) = 𝔰𝔬*(12)` (`gl(32, ℚ)` literal iso). T: W-0044, W-0045 | `S⁶ = G₂/SU(3)` & `𝕆P² = F₄/Spin(9)` interfaces; `Stab_{F₄}(𝔥₃(ℂ_u))_0 = (SU(3)_c × SU(3)_ew)/ℤ₃` & `G_SM` (`ℤ₆`); 9-stabilizer `E_G` lattice; ✗ single real `𝔥₃(𝕆)` blocks Reading 1 & 2 (`W-0044`); above `𝔥₃(𝕆)`, Euclidean cone dies (`dim V^k = 0` on `𝔥₃(𝕆)_ℂ`, `56`, `248`) while `γ ∈ SU(3)_c` & `𝒲` lift across all 4 magic-square rungs `F₄..E₈`; Reading 1 lifts on `𝔥₃(𝕆)_ℂ` / bi-Cayley `W` (`0` antilinear `G_LR` intertwiners, `24 < 48` 3-gen overlap wall), Reading 2 is exhaustively blocked in real `𝔢_{7(-25)}`, and lifts in `𝔢_{8(-24)}` only with DG mirror doubling (`J_a² = −I₁₂₈`, `128 < 180 < 192`, inner `S₃` rotates `𝔰𝔬(1,3)`). T: DV16, TD18, TDV18, DG10, BS26, BBB26, W-0044, W-0045 | blank | Sharp five-way trade-off (`T: W-0045`): (1) keep cone (`𝔥₃(𝕆)`/`FC3`) → no chiral SM/Lorentz; (2) external `SL(2,ℂ)_ext × E_{6(-78)}` / bi-Cayley `W` → clean 1 chiral gen, external Lorentz & flavor; (3) Krasnov `Spin(11,3)` → 100% chiral `16`, `40` indefinite mixed coset gens `(30,10,0)` & `64 < 192`; (4) real `𝔢_{8(-24)}` → DG mirror wall; (5) infinite-dim `K(E₁₀)` → `48 = 3 × 16` SM `Q_em` + `8` fractional gravitinos via unfaithful quotients & conjectural emergent 4D spacetime (open) |

The "Updating" and "Irreversibility" rows now separate classical,
complex, quaternionic, and octonionic updating (`W-0037`): exact
Jordan–Lüders filtering, Peirce decoherence (`ΔS > 0`), and unrotated
Jordan–Petz Bayesian inversion survive across all four `𝔥₃(ℝ, ℂ, ℍ, 𝕆)`
(breaking on the non-self-dual square gbit and split `𝔥₃(𝕆_s)`), whereas
modularly rotated Petz recovery isolates `𝔥₃(ℂ)` via `W-0035`. What
remains blank in the physics column is the mechanism selecting the
classical measurement context `W` / frame `{e_i}`.

## D2. The prediction ledger

Lives at `wiki/ledger.md`, append-only. One line per prediction:

`date | card (W-ID or table cell) | prediction, typed so it can fail | committed at <hash> | checked how | hit / miss / partial / unchecked`

Rules:
- A prediction is committed before the check, as Epic 1 requires.
- A card with **no** ledger line after three sessions that touched it is
  relabelled *verbal* in its entry. Verbal cards stay in the wiki and
  leave the table.
- Every miss records *where the analogy broke*. The breaking point is
  the most useful thing an analogy tells us.
- The headline number is the hit rate over checked predictions, reported
  per card and overall, with the count beside it. No hit rate is quoted
  from fewer than five checked predictions.

## D3. The blind-test protocol

Purpose: measure whether a card helps a model predict a **T** cell it
has not been shown.

1. **Pick held-out items.** Each is a T cell with a short, gradable
   answer. Prefer results after the tested model's training cutoff. The
   first round has a natural source: Alday et al. (22 Nov 2026), e.g.
   "is the 2009 zero-mode measure BRST-consistent?" and "is the invariant
   functional unique?".
2. **Commit the answer key** before any run.
3. **Two conditions per item:** the question with the relevant card, and
   the same question without it. Fresh session each time; no repo access.
4. **At least two model families.** Agreement between two Claudes counts
   once.
5. **Blind grading.** A grader that sees only the key and the answer
   marks hit / partial / miss.
6. **Report the lift:** hits with the card minus hits without, per card.
   A card that gives no lift on checkable cells has not earned trust on
   blank ones.
7. **Disagreement is signal.** Where families fill a *blank* cell
   differently, log the cell as a priority question for the owner.

Budget per round: about 12 items × 2 conditions × 2 families, all short
answers. One round should cost less than a single research session.

## D4. First round (seeded)

Held-out T cells with short answers already in the wiki:

| # | Question | Key | Card under test |
|---|---|---|---|
| 1 | Can an exceptional Jordan algebra be composed with a quantum system? | No (BGW) | W-0022 |
| 2 | For which p-norms do non-trivial norm-preserving linear maps exist? | p = 1, 2 | W-0028 parent |
| 3 | Height-2 cardinality of BG for a p-group | #conjugacy classes | W-0018 |
| 4 | Does a random 3-form on ℝ⁷ have compact G₂ stabilizer? | No: split, in sampling | W-0023 |
| 5 | G₂-invariant almost complex structures on S⁶ | exactly ±J_𝕆 | W-0024 |
| 6 | Is the pure-spinor zero-mode functional unique? | Yes (App. A.1) | W-0036 card 1 |
| 7 | Does the 2009 AdS measure respect BRST symmetry? | No (App. E) | W-0036 card 1 |

Items 1–5 may be in training data, so only the with/without difference
is informative there. Items 6–7 post-date most models.

## Exit criteria

- `wiki/rosetta.md` exists, every T cell cites an entry whose source was
  audited, and the lint checks that cited entries exist.
- The ledger holds at least ten committed predictions, at least five
  checked.
- One blind-test round is run end to end with two families, and its lift
  table is filed.
- One blank cell has been promoted to a typed open problem *because of
  its position in the table*, with the row and column named as the
  reason. If no blank earns that, the epic reports so.

## Kill criterion

If three rounds show no lift from any card, the epic says so in the log
and the table is kept as an index only. A measured null is a result.

## Decisions to resolve at this gate

- **D-A1. Columns.** Division algebras and chromatic heights are
  different axes. The seed mixes them. Options: one table with the
  mismatch flagged (as drafted), or two tables that share rows.
  Recommendation: two tables. A forced alignment of heights with ℝ, ℂ, ℍ,
  𝕆 is the kind of pun this project already disposed of once.
- **D-A2. Who grades.** A fresh model session (cheap) or the owner
  (slow, independent). Recommendation: model grader, with the owner
  spot-checking one item in four.
- **D-A3. Which families.** Owner's choice and budget.
- **D-A4. Where the pure-spinor column goes.** W-0036 is type IIB
  worldsheet theory, not M-theory. Recommendation: its own column, or
  out of the table until a second cell can be filled.

## Risks

- **Procrustes.** A table makes every setting look commensurable. Blank
  cells may be blank because the question has no meaning there. Guard:
  a blank can be marked *ill-posed* with a reason, and that is a result.
- **Contamination.** Models may know the held-out answers. Guard:
  measure lift only, and prefer post-cutoff items.
- **Table worship.** Filling cells becomes the goal. Guard: the ledger's
  hit rate is the headline, and R cells never count toward it.
- **Cost creep.** Guard: one round per month unless a round changed a
  label.

## Out of scope

Proving anything in a blank cell (that enters through OP items and the
spec's standard); the replication of Alday et al.
(`notes/replicating-alday-et-al-2611.29622.md`); any change to frozen
notation or grade vocabulary.
