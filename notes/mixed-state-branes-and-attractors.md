# Mixed-State `det(X) > 0` Brane & Black-Hole Interpretation (Thread P, Track 2)

*Status: Track 2 research note for `OP-12` (opened as [Issue #25](https://github.com/dm0-tech/pistol/issues/25)).
Follow-on to Track 1 (`notes/one-summit-cone-and-updating.md`, `W-0040`, Issue #23),
where the pure-state boundary `X^# = 0` of the exceptional Jordan algebra
`𝔥₃(𝕆)` was identified with Baez–Huerta's `d = 3, 4, 6, 10` supersymmetry
triple and Jordan–Lüders filters were identified with orthochronous Lorentz and
`Spin₀(n+1, 1)` boosts. This note resolves the mixed-state interior
(`det(X) > 0`) half of `OP-12` at the algebraic, supergravity-attractor, and
entropy levels, while explicitly recording the M-theory truncation boundary
between compact `E_{6(-26)}` (`𝔥₃(𝕆)`) and split `E_{6(6)}` (`𝔥₃(𝕆_s)`).*

*Executable ledger: four exploratory checks under `[W-0041]` in
`examples/src/mixed-state-branes.mjs` and `examples/run.mjs`.*

---

## 0. Summary and the Honest M-Theory Boundary

Track 1 (`W-0040`) answered half of `OP-12`: on the rank-1 pure-state boundary
`X^# = 0` of `𝔥₃(𝕂)` (`𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`), the affine chart `γ = 1` of
`𝕂P²` reproduces Baez–Huerta's `d = 3, 4, 6, 10` spinor lightcone and
`3-ψ`'s Fierz identity. That left the bulk of the possibility cone open:
**what does a full-rank interior mixed state `X ∈ 𝔥₃(𝕆)⁺` (`det(X) > 0`) mean
on the geometric / brane / supergravity side, what does `det(X)` measure, and
how do Jordan–Lüders filtering and Peirce decoherence (`W-0037`) translate into
gravitational dynamics and entropy?**

This note establishes four theorems (all proved algebraically and verified over
exact `ℚ` and randomized adversarial trials in
`examples/src/mixed-state-branes.mjs`) and one sharp physical boundary:

1. **Theorem 1 (Orbit Stratification & the `E_{6(-26)}` vs. `E_{6(6)}` Split):**
   Under the reduced structure group `Str₀(𝔥₃(𝕂))` (`SL(3, ℝ)`, `SL(3, ℂ)`,
   `SU*(6)`, `E_{6(-26)}`), the rank-3 charge space `det(Q) > 0` does **not**
   form a single orbit. Over compact positive-definite `𝕂`, Sylvester inertia
   splits `det(Q) > 0` into exactly **two** disjoint `Str₀`-orbits:
   - the **positive-definite interior cone `𝔥₃(𝕂)⁺`** (signature `(+, +, +)`,
     `1/2`-BPS black-hole charge orbit in 5D `N = 2` magical supergravity),
     with compact stabilizer `Aut(𝔥₃(𝕂))` (`SO(3), PSU(3), USp(6)/ℤ₂, F_{4(-52)}`,
     Lie-algebra dimensions `3, 8, 21, 52`, Cartan split `(k, p) = (d_Aut, 0)`);
   - the **indefinite non-BPS cone** (signature `(+, −, −)`, `det(Q) > 0` but
     `Q ∉ 𝔥₃(𝕂)⁺`), with noncompact stabilizer `SO₀(1, 2), SU(1, 2), USp(2, 4),
     F_{4(-20)}` (Lie-algebra dimensions `3, 8, 21, 52`, Cartan split
     `(k, p) = (1, 2), (4, 4), (13, 8), (36, 16)` with `[𝔭, 𝔭] ⊂ 𝔨 = 𝔰𝔬(9)` at
     `𝕂 = 𝕆`).
   By contrast, on the **split octonionic** false control `𝔥₃(𝕆_s)` (the
   charge space of 5D `N = 8` supergravity / 11D M-theory compactified on `T⁶`,
   with U-duality group `E_{6(6)}`), an explicit rational path in `E_{6(6)}^0`
   rotates `diag(1, 1, 1)` smoothly into `diag(−1, −1, 1)` while preserving
   `det` identically, collapsing the two `det > 0` orbits into a **single**
   `1/8`-BPS orbit `E_{6(6)} / F_{4(4)}` (where exact rational trace-form
   inertia of `Der(𝔥₃(𝕆_s))` gives `(28, 24)`, signature `+4`).
2. **Theorem 2 (Non-Associative Peirce–Schur Complement & 10D/11D Massive
   Kinematics):** On the `γ ≠ 0` affine chart of `𝔥₃(𝕂)`, the Freudenthal cubic
   factors identically—even over non-associative `𝕆`—as the Peirce–Schur
   complement
   \[
   \det(X) = \gamma\,\det(B),\qquad B := A - \gamma^{-1}\,\psi\psi^\dagger \in \mathfrak{h}_2(\mathbb{K}).
   \]
   Inside the positive cone (`γ > 0`), `B` is the residual 10D (`d = 3, 4, 6, 10`)
   momentum/brane vector left after subtracting the null spinor-square momentum
   `γ⁻¹ ψψ†`:
   - `rank 1` (`X^# = 0`): `B = 0` (pure massless superparticle / single-brane
     BPS state);
   - `rank 2` (`X^# ≠ 0, det(X) = 0`): `B ∈ ∂𝔥₂(𝕂)⁺ \ {0}` (lightlike
     two-charge residual, zero 5D black-hole horizon area);
   - `rank 3` (`det(X) > 0, X ∈ 𝔥₃(𝕂)⁺`): `B ∈ int(𝔥₂(𝕂)⁺)` is strictly
     **timelike**, with squared invariant rest mass `M_B² = det(B) = det(X)/γ > 0`
     (a three-charge massive bound state / macroscopic 5D black hole).
   Moreover, `B(X)` is strictly `Spin₀(n+1, 1)`-covariant under Jordan–Lüders
   boosts `P(M ⊕ λ e₃)`, Sylvester positivity catches non-BPS `(+, −, −)` states
   via `tr(B) < 0` despite `det(B) > 0`, **sedenions `𝕊₁₆`** violate the Schur
   identity by `−det(ψψ†)/γ = −4`, and **split `𝕆_s`** preserve the Schur
   identity while losing positivity.
3. **Theorem 3 (5D `N = 2` Black-Hole Attractor = Jordan–Lüders Whitening &
   Exact All-Orders Flat Moduli):** In Günaydin–Sierra–Townsend (GST) very
   special geometry (`a_{IJ}(h) = −(1/3) ∂_I ∂_J ln det(h)` on the scalar
   hypersurface `det(h) = 1`, `h ∈ 𝔥₃(𝕂)⁺`), the exact Jordan identity
   `a_{IJ}(h) = (1/3) Tr(E_I, P(h⁻¹) E_J)` rewrites the 5D black-hole effective
   potential as the squared Frobenius norm of the Jordan–Lüders-filtered charge:
   \[
   V_{\mathrm{BH}}(Q, h) = 3\,\mathrm{Tr}\!\bigl(Q, P(h) Q\bigr) = 3\,\bigl\|P(h^{1/2}) Q\bigr\|_F^2.
   \]
   Therefore:
   - On every **interior mixed state (`1/2`-BPS, `(+, +, +)`)**, the attractor
     minimum is unique and equals the exact **Jordan–Lüders whitening filter**
     `h_* = det(Q)^{1/3} Q⁻¹`, sending `Q ↦ P(h_*^{1/2}) Q = det(Q)^{1/3} I`
     with `V_BH(Q, h_*) = 9 det(Q)^{2/3} = Z²` and strictly positive-definite
     scalar Hessian of rank `(5, 8, 14, 26)` (`0` flat directions).
   - On every **non-BPS `det(Q) > 0` state (`(+, −, −)`)**, the critical point
     `h_* = det(Q)^{1/3} |Q|⁻¹` sends `Q ↦ det(Q)^{1/3} diag(1, −1, −1)` with
     `V_BH = 9 det(Q)^{2/3} = 9 Z²` (`∂_i Z ≠ 0`, broken supersymmetry, yet
     identical horizon entropy `S_BH = π √det(Q)`), and the Hessian has
     `(3, 4, 6, 10)` massive modes plus `(2, 4, 8, 16)` **exact all-orders flat
     moduli** `h(t) = P(e^{tY}) h_*` (`Y ∈ V_{1/2}(e₁)`). By Shirshov–Cohn,
     `P(e^{tY}) Q = exp(2t L_Y) Q = Q` holds to all orders in `t`, generating
     the rank-1 noncompact hyperbolic planes `ℝH², ℂH², ℍH², 𝕆H² =
     F_{4(-20)}/Spin(9)` — the exact noncompact symmetric-space duals of the
     pure-state projective planes `𝕂P²`.
   - Rank-2 states (`det(Q) = 0`) have **no** interior critical point (runaway
     `V_BH → 0` toward the cone boundary `∂𝔥₃(𝕂)⁺`), and split `𝔥₃(𝕆_s)` has an
     indefinite ambient metric of signature `(15, 12)` (unphysical ghost kinetic
     terms for a single `N = 2` vector multiplet sector).
4. **Theorem 4 (Non-Identification of `S_BH` vs. `S_vN`, and the Octonionic
   Peirce Second Law):** It is tempting to conflate the 5D Bekenstein–Hawking
   entropy `S_BH(X) = π √det(X)` with the Jordan von Neumann entropy
   `S_vN(ρ) = −∑ λ_i ln λ_i` of a normalized mixed state `ρ = X / Tr(X)`. That
   conflation is **false**: `S_BH` is `E_{6(-26)}`-invariant, blind to rank 1
   versus rank 2 (`S_BH = 0` on both, whereas `S_vN = 0` on rank 1 and `ln 2` on
   symmetric rank 2), and strictly invariant under unit-determinant Jordan–Lüders
   boosts that change `Tr(X)` and `S_vN`. What *does* hold is a **positive
   monotonicity bridge** — the **octonionic Hadamard / Peirce Second Law**:
   under Peirce decoherence `Φ(X) = ∑_{i=1}^3 P(e_i) X = diag(x_{11}, x_{22},
   x_{33})` (`W-0037`), every interior state `X ∈ 𝔥₃(𝕂)⁺` satisfies
   \[
   \det(\Phi(X)) = x_{11} x_{22} x_{33} \ge \det(X) \qquad\text{and}\qquad S_{\mathrm{BH}}(\Phi(X)) \ge S_{\mathrm{BH}}(X),
   \]
   with strict inequality whenever any off-diagonal entry is nonzero,
   simultaneously with strict increase `S_vN(Φ(ρ)) > S_vN(ρ)`. Both inequalities
   fail on non-BPS `(+, −, −)` states (`det 1 → 0` and `det 3 → −1`) and on the
   split octonionic false control `𝔥₃(𝕆_s)` (`det 2 → 1` even with diagonal
   `(1, 1, 1)`).

### The Honest M-Theory Truncation Boundary

Track 2 uncovers a structural fork that must be stated plainly rather than
glossed over:

- **What matches `𝔥₃(𝕆)⁺` verbatim:** The **5D `N = 2` octonionic magical
  Maxwell–Einstein supergravity** of Günaydin, Sierra & Townsend (1983, 1984)
  has scalar manifold `E_{6(-26)} / F_{4(-52)}` (the unit-determinant slice of
  the compact positive cone `𝔥₃(𝕆)⁺`) and 27-dimensional vector-multiplet
  charge space `𝔥₃(𝕆)`. In this theory, **every** interior mixed state of
  `W-0037`'s possibility calculus (`det(X) > 0, X ∈ 𝔥₃(𝕆)⁺`) is literally a
  `1/2`-BPS three-charge 5D black-hole charge configuration, and Jordan–Lüders
  whitening is literally its radial horizon attractor.
- **Where standard 11D M-theory on `T⁶` diverges:** Standard 11D M-theory
  compactified on `T⁶` yields **5D `N = 8` supergravity**, whose U-duality
  group is the **split** real form `E_{6(6)}` acting on the **split** Albert
  algebra `𝔥₃(𝕆_s)` (Ferrara & Günaydin 1998, §2 Eq. (2-8) and Table 1;
  Borsten, Duff, Ferrara, Marrani & Rubens 2014, §II.B Thm. 1). As Borsten,
  Duff & Lévay (2012, §4.1) emphasize, the `ℝ, ℂ, ℍ` magical `N = 2` theories
  (`SL(3, ℝ), SL(3, ℂ), SU*(6)`) all arise as consistent truncations of 5D
  `N = 8` supergravity (hence of 11D M-theory on `T⁶`), whereas the **octonionic**
  magical `E_{6(-26)}` theory does **not** truncate from `N = 8` `E_{6(6)}`
  (its maximal compact subgroup `F_{4(-52)}` is not a subgroup of `N = 8`'s
  `USp(8)`, and `𝔥₃(𝕆)` is formally real while `𝔥₃(𝕆_s)` is not).
- **Consequence for Pistol:** Formal reality / cone positivity (`W-0023`,
  `W-0037`) forces the compact form `E_{6(-26)}` on `𝔥₃(𝕆)⁺`, which aligns
  directly with **5D `N = 2` octonionic magical supergravity** and with
  Baez–Huerta's 10D/11D division-algebraic spinor geometry (`W-0040`), **not**
  with the split `E_{6(6)}` U-duality of toroidal `T⁶` compactifications of
  11D M-theory. Bridging compact `E_{6(-26)}` to a UV-complete M-theory
  compactification (or to Hypothesis H) remains an open physics problem
  (Günaydin 2024, §6).

---

## 1. Theorem 1: Rank & Signature Stratification of `𝔥₃(𝕂)` vs. Split `𝔥₃(𝕆_s)`

Let `J = 𝔥₃(𝕂)` (`𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`, `dim_ℝ 𝕂 = d ∈ {1, 2, 4, 8}`,
`dim_ℝ J = 3d + 3 ∈ {6, 9, 15, 27}`), with Freudenthal cubic norm
`det(X) = a₁ a₂ a₃ − a₁ |x₁|² − a₂ |x₂|² − a₃ |x₃|² + 2 Re(x₁ x₂ x₃)`
(matching `W-0037` and `W-0040` under the cyclic off-diagonal indexing
`x₁ = X₂₃, x₂ = X₃₁, x₃ = X₁₂`) and reduced structure Lie algebra
\[
\mathfrak{str}_0(J) := \mathrm{Der}(J) \oplus \{L_Y : Y \in J,\; \mathrm{Tr}(Y) = 0\}.
\]
Every `D ∈ Der(J)` annihilates `det` (since `Aut(J)` preserves `det`), and every
traceless Jordan multiplication `L_Y` (`Tr(Y) = 0`) annihilates `det` because
`d(det)_X(L_Y X) = Tr(X^#, Y ∘ X) = Tr(Y, X ∘ X^#) = Tr(Y, det(X) I) = det(X) Tr(Y) = 0`.
Thus `Str₀(J)` is the connected identity component of the cubic-norm isometry
group: `SL(3, ℝ)` (dim 8), `SL(3, ℂ)` (dim 16), `SU*(6)` (dim 35), and
`E_{6(-26)}` (dim 78).

### 1.1 Exact `Str₀`-Orbit Classification (Theorem 1)

**Theorem 1.** *Let `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}` (`d = 1, 2, 4, 8`). Every nonzero
element `Q ∈ 𝔥₃(𝕂)` is `Aut(𝔥₃(𝕂))`-conjugate to a real diagonal matrix
`diag(λ₁, λ₂, λ₃)` (Jordan–von Neumann–Wigner spectral theorem), and under the
reduced structure group `Str₀(𝔥₃(𝕂))` the nonzero elements partition into
**five** disjoint families of orbits (up to overall sign `Q ↦ −Q`, which flips
`det(Q) ↦ −det(Q)`):*

| Orbit | Representative `Q` | Invariants | `dim stab(Q)` for `d = 1, 2, 4, 8` | Stabilizer at `𝕂 = 𝕆` | Cartan split `(k, p)` at `d = 1, 2, 4, 8` | 5D `N = 2` supergravity reading |
|---|---|---|---|---|---|---|
| `Q₁` (rank 1, pure) | `diag(1, 0, 0)` | `Q^# = 0, det = 0` | `5, 11, 26, 61` | `Spin(9, 1) ⋉ ℝ^{16}` | — (non-reductive) | `1/2`-BPS small / massless state (`W-0040` Thm. 3) |
| `Q_{2a}` (rank 2, definite) | `diag(1, 1, 0)` | `Q^# ≠ 0, det = 0`, `(+, +, 0)` | `3, 8, 21, 52` | `Spin(9) ⋉ ℝ^{16}` | — (non-reductive) | `1/2`-BPS two-charge critical / small black hole (`S_BH = 0`) |
| `Q_{2b}` (rank 2, indefinite) | `diag(1, −1, 0)` | `Q^# ≠ 0, det = 0`, `(+, −, 0)` | `3, 8, 21, 52` | `Spin(8, 1) ⋉ ℝ^{16}` | — (non-reductive) | non-BPS two-charge small black hole (`S_BH = 0`) |
| `Q_{3a}` (rank 3, positive) | `diag(1, 1, 1)` | `det(Q) > 0`, `(+, +, +)` | `3, 8, 21, 52` | **`F_{4(-52)}`** (compact) | `(3, 0), (8, 0), (21, 0), (52, 0)` | **`1/2`-BPS macroscopic black hole** (`S_BH = π √det(Q)`, `0` flat moduli) |
| `Q_{3b}` (rank 3, indefinite) | `diag(1, −1, −1)` | `det(Q) > 0`, `(+, −, −)` | `3, 8, 21, 52` | **`F_{4(-20)}`** (noncompact) | `(1, 2), (4, 4), (13, 8), (36, 16)` | **non-BPS macroscopic black hole** (`S_BH = π √det(Q)`, `2d` flat moduli) |

*Proof of the rank-3 Cartan split and `𝔣_{4(-20)}` structure.* Let
`D + L_Y ∈ 𝔰𝔱𝔯₀(J)` with `D ∈ Der(J)` and `Y ∈ J₀` (`Tr(Y) = 0`).
1. **At `Q_{3a} = I`:** Since `D(I) = 0` for every derivation `D`,
   `(D + L_Y)(I) = Y = 0 ⇔ Y = 0`. Thus `stab_{𝔰𝔱𝔯₀}(I) = Der(J)` — purely
   compact of dimension `(3, 8, 21, 52)` (`SO(3), PSU(3), USp(6)/ℤ₂, F_{4(-52)}`),
   matching Ferrara & Günaydin (2006, §4 Eqs. (4-14)–(4-17)) and Borsten et al.
   (2014, §II.C Table II).
2. **At `Q_{3b} = J := diag(1, −1, −1) = 2 e₁ − I`:** Write
   `J = V₁(e₁) ⊕ V_{1/2}(e₁) ⊕ V₀(e₁)` for the Peirce decomposition relative to
   `e₁ = diag(1, 0, 0)`, where `L_{e₁}` has eigenvalues `(1, 1/2, 0)`. Then
   `L_J = 2 L_{e₁} − id` acts as `+1` on `V₁(e₁)`, **`0` on `V_{1/2}(e₁)`**,
   and `−1` on `V₀(e₁)`. Consequently:
   - `D(J) = 2 D(e₁)` lies in `V_{1/2}(e₁)` (since `D(e₁) = D(e₁²) = 2 e₁ ∘ D(e₁)`),
     so `D(J) = 0 ⇔ D ∈ stab_{Der(J)}(e₁)` (compact subalgebra `𝔨`:
     `𝔰𝔬(2), 𝔲(2), 𝔰𝔭(1) ⊕ 𝔰𝔭(2), 𝔰𝔬(9)` of dimensions `1, 4, 13, 36`).
   - `L_Y(J) = Y ∘ J` vanishes on `V_{1/2}(e₁)` identically, and is nondegenerate
     on `V₁(e₁) ⊕ V₀(e₁)`. Because `D(J) ∈ V_{1/2}(e₁)` while `L_Y(J) ∈ V₁(e₁) ⊕
     V₀(e₁)` are orthogonal Peirce summands, `(D + L_Y)(J) = 0` holds iff **both**
     `D(e₁) = 0` (`D ∈ 𝔨`) and `Y ∈ V_{1/2}(e₁)` (`L_Y ∈ 𝔭`, traceless,
     `dim 𝔭 = 2d = 2, 4, 8, 16`).
   - For any `Y₁, Y₂ ∈ V_{1/2}(e₁)`, `[L_{Y₁}, L_{Y₂}] ∈ Der(J)` (standard
     Jordan inner derivation identity), and since `L_{Y_i}(e₁) = ½ Y_i`,
     `[L_{Y₁}, L_{Y₂}](e₁) = ½(Y₁ ∘ Y₂ − Y₂ ∘ Y₁) = 0` by commutativity of `∘`.
     Hence `[𝔭, 𝔭] ⊂ 𝔨 = stab_{Der(J)}(e₁)`, giving the exact Cartan
     decomposition `stab_{𝔰𝔱𝔯₀}(J) = 𝔨 ⊕ 𝔭` with signature `dim 𝔭 − dim 𝔨`:
     `2 − 1 = +1` (`𝔰𝔬(1, 2)`), `4 − 4 = 0` (`𝔰𝔲(1, 2)`), `8 − 13 = −5`
     (`𝔰𝔭(1, 2)`), and `16 − 36 = −20` (`𝔣_{4(-20)}`). ∎

Why do `Q_{3a}` and `Q_{3b}` never merge inside `Str₀(𝔥₃(𝕂))`? Because `Str₀`
is connected and preserves `det(X) ≠ 0`, any continuous path in `Str₀` preserves
the number of positive eigenvalues of `X` (a continuous eigenvalue crossing zero
would force `det = 0`). Thus Sylvester's law of inertia is a topological invariant
of `Str₀(𝔥₃(𝕂))`-orbits — the algebraic reason compact positivity splits
`det > 0` into two physically distinct black-hole classes (`1/2`-BPS vs. non-BPS).

### 1.2 False Control: Split-Octonionic Collapse in `𝔥₃(𝕆_s)` (`E_{6(6)}`)

Replace compact `𝕆` by the **split octonions `𝕆_s`** (norm signature `(4, 4)`
with `e₄² = +1`, `N(e₄) = −1`, `ē₄ = −e₄`). On `𝔥₃(𝕆_s)`, the determinant
formula is formally unchanged, but `|x|²` is now indefinite `N_{𝕆_s}(x)`.
Define the 1-parameter family of matrices in `SL(2, ℂ_{e₄}) ⊕ 1 ⊂ E_{6(6)}^0`
parametrized over exact `ℚ` by Pythagorean triples `(c, s)` with `c² + s² = 1`:
\[
a(c, s) := \begin{pmatrix} c & s\,e_4 & 0 \\ -s\,e_4 & c & 0 \\ 0 & 0 & 1 \end{pmatrix}.
\]
Because `{1, e₄}` generates a commutative associative **split-complex** subalgebra
of `𝕆_s` with `e₄² = +1` and `ē₄ = −e₄`, the congruence map
`X ↦ a(c, s) X a(c, s)†` is well-defined and associative on the `(1, 2)` block,
lies in the connected identity component `E_{6(6)}^0` (`a(1, 0) = I`,
`det(a(c, s)) = c² + s² e₄² = c² + s² = 1` over `𝕆_s`, and preserves
`det_{𝔥₃(𝕆_s)}(X)` identically), and maps the identity matrix to
\[
a(c, s)\,I\,a(c, s)^\dagger = \mathrm{diag}\!\bigl(c^2 - s^2,\; c^2 - s^2,\; 1\bigr).
\]
At `(c, s) = (0, 1)` (reached continuously via `(cos θ, sin θ)` at `θ = π/2`),
this sends `diag(1, 1, 1) ↦ diag(−1, −1, 1)` — **collapsing the `(+, +, +)` and
`(+, −, −)` `det > 0` strata into a single connected `E_{6(6)}`-orbit**
`E_{6(6)} / F_{4(4)}` (Ferrara & Günaydin 1998, Table 1; Borsten et al. 2014,
§II.B Thm. 1).

By contrast, on compact `𝔥₃(𝕆)` (`e₄² = −1, N(e₄) = +1`), the same matrix has
`a(0, 1) I a(0, 1)† = diag(1, 1, 1) = I` (ordinary compact rotation, unable to
flip signs). Furthermore, computing the exact rational Killing/trace form
`G_{ab} = Tr_{27}(D_a D_b)` on an exact 52-dimensional `ℚ`-basis of
`Der(𝔥₃(𝕆_s))` yields inertia `(28 positive, 24 negative, 0 zero)`, giving
signature `28 − 24 = +4`, uniquely certifying `Der(𝔥₃(𝕆_s)) = 𝔣_{4(4)}`
(maximal compact `𝔲𝔰𝔭(6) ⊕ 𝔲𝔰𝔭(2)` of dimension `21 + 3 = 24`) in sharp contrast
to compact `Der(𝔥₃(𝕆)) = 𝔣_{4(-52)}` (`(0, 52)`).

*Machine verification (`examples/src/mixed-state-branes.mjs`,
`checkOrbitStratificationAndSplitCollapse`):* exact `ℚ` stabilizer kernels across
all 5 orbits × 4 algebras (`d = 1, 2, 4, 8`), exact Cartan splits and
`[L_{Y₁}, L_{Y₂}](e₁) = 0` on all `16` basis directions of `V_{1/2}(e₁)` at
`𝕂 = 𝕆`, exact rational `E_{6(6)}^0` path preserving `det` on random `𝔥₃(𝕆_s)`
matrices and rotating `I ↦ diag(−1, −1, 1)`, and exact `52 × 52` rational
inertia `(28, 24, 0)` of `𝔣_{4(4)}`.

---

## 2. Theorem 2: Non-Associative Peirce–Schur Complement & 10D/11D Massive Kinematics

Write an arbitrary element `X ∈ 𝔥₃(𝕂)` in its Peirce decomposition relative to
the primitive idempotent `e₃ = diag(0, 0, 1)` (`W-0040`, §3):
\[
X = \begin{pmatrix} A & \psi \\ \psi^\dagger & \gamma \end{pmatrix}, \qquad
A = \begin{pmatrix} a_1 & x_3 \\ \bar{x}_3 & a_2 \end{pmatrix} \in \mathfrak{h}_2(\mathbb{K}), \quad
\psi = \begin{pmatrix} \bar{x}_2 \\ x_1 \end{pmatrix} \in \mathbb{K}^2, \quad
\gamma = a_3 \in \mathbb{R}.
\]
Here `A ∈ 𝔥₂(𝕂) ≅ ℝ^{n+1, 1}` (`n = d ∈ {1, 2, 4, 8}`) is the 10D
(`d = 3, 4, 6, 10`) vector block and `ψ ∈ 𝕂²` is the chiral Majorana–Weyl spinor
block. For any `M ∈ 𝔥₂(𝕂)`, let `M̃ := tr(M) I₂ − M` be its trace-reversed
cofactor (`M M̃ = det(M) I₂`).

**Theorem 2 (Non-Associative Peirce–Schur Complement & Rest-Mass Stratification).**
*Let `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}` (`d = 1, 2, 4, 8`) and let `X ∈ 𝔥₃(𝕂)` have `γ ≠ 0`.
Define the Peirce–Schur complement*
\[
B(X) := A - \gamma^{-1}\,\psi\psi^\dagger \in \mathfrak{h}_2(\mathbb{K}).
\]
*Then:*
1. *(Exact Schur identity, even over non-associative `𝕆`)*
   \[
   \det(X) \;=\; \gamma\,\det(A) - \mathrm{Tr}\!\bigl(\tilde{A}\,(\psi\psi^\dagger)\bigr) \;=\; \gamma\,\det\!\bigl(A - \gamma^{-1}\psi\psi^\dagger\bigr) \;=\; \gamma\,\det(B(X)).
   \]
2. *(Exact Sylvester positivity & kinematic rank stratification for `γ > 0`)*
   - `X ∈ 𝔥₃(𝕂)⁺` (interior mixed state / `1/2`-BPS `(+, +, +)`) if and only if
     `γ > 0`, `tr(B) > 0`, and `det(B) > 0` — equivalently `B(X) ∈ int(𝔥₂(𝕂)⁺)`
     is **strictly future-timelike** in `ℝ^{n+1, 1}`, with invariant squared
     rest mass
     \[
     M_B^2 \;:=\; \det(B(X)) \;=\; \frac{\det(X)}{\gamma} \;>\; 0.
     \]
   - `X ∈ ∂𝔥₃(𝕂)⁺` of **rank 2** (`det(X) = 0, X^# ≠ 0`) iff `γ > 0`, `tr(B) > 0`,
     and `det(B) = 0` — i.e. `B(X)` is **nonzero future-null** (a second
     independent massless momentum added to `γ⁻¹ ψψ†`).
   - `X ∈ ∂𝔥₃(𝕂)⁺` of **rank 1** (`X^# = 0`, `W-0040` Thm. 3) iff `B(X) = 0`,
     i.e. `A = γ⁻¹ ψψ†` (pure massless Baez–Huerta spinor-square momentum).
   - Non-BPS indefinite states `(+, −, −)` with `γ > 0, det(X) > 0` satisfy
     `det(B) > 0` yet `tr(B) < 0` (**past-timelike** residual `B ∈ −int(𝔥₂(𝕂)⁺)`),
     sharply caught by Sylvester positivity.
3. *(`Spin₀(n+1, 1)` covariance under Jordan–Lüders boosts)* For any
   positive-definite `M ∈ 𝔥₂(𝕂)⁺` and `λ > 0`, the Peirce boost
   `P(M ⊕ λ e₃)` from `W-0040` Thm. 2 satisfies
   \[
   B\!\bigl(P(M \oplus \lambda e_3)\,X\bigr) \;=\; P(M)\bigl(B(X)\bigr),
   \]
   so `B(X)` transforms covariantly as a `d`-dimensional Lorentz vector under
   `P(M)` (`SO₀(n+1, 1)` when `det(M) = 1`), independently of `λ`!

*Proof.*
1. Expand `det(A − γ⁻¹ ψψ†)` in `𝔥₂(𝕂)` using `det(M + N) = det(M) + Tr(M̃ N) +
   det(N)` (valid on every 2×2 Hermitian matrix over any alternative algebra
   because `det(M) = m₁₁ m₂₂ − N(m₁₂)` is quadratic):
   \[
   \gamma\,\det(A - \gamma^{-1}\psi\psi^\dagger) \;=\; \gamma\,\det(A) - \mathrm{Tr}\!\bigl(\tilde{A}\,(\psi\psi^\dagger)\bigr) + \gamma^{-1}\det(\psi\psi^\dagger).
   \]
   By Hurwitz composition (`W-0040` Thm. 1), `det(ψψ†) = N(u) N(v) − N(u v̄) ≡ 0`
   identically! Now expand `Tr(Ã (ψψ†))` with `u = x̄₂, v = x₁`:
   \[
   \mathrm{Tr}\!\bigl(\tilde{A}\,(\psi\psi^\dagger)\bigr)
   = a_2 |u|^2 + a_1 |v|^2 - 2\,\mathrm{Re}\!\bigl(x_3 (v \bar{u})\bigr)
   = a_2 |x_2|^2 + a_1 |x_1|^2 - 2\,\mathrm{Re}\!\bigl(x_3 (x_1 x_2)\bigr).
   \]
   Because `Re((ab)c) = Re(a(bc)) = Re(c(ab))` holds identically in every
   alternative algebra (`𝕆` included), `Re(x₃ (x₁ x₂)) = Re(x₁ x₂ x₃)`, giving
   \[
   \gamma\,\det(A) - \mathrm{Tr}\!\bigl(\tilde{A}\,(\psi\psi^\dagger)\bigr)
   = a_3(a_1 a_2 - |x_3|^2) - a_2|x_2|^2 - a_1|x_1|^2 + 2\,\mathrm{Re}(x_1 x_2 x_3)
   = \det(X).
   \]
2. Since `X` is positive-definite iff its `e₃`-corner `γ > 0` and its Schur
   complement `B ∈ 𝔥₂(𝕂)` is positive-definite (for `X` in the open cone
   `𝔥₃(𝕂)⁺`, every quadratic form `Tr(Y², X) > 0` restricts to `B` on
   `Y = [V, −γ⁻¹ V ψ; −γ⁻¹ (V ψ)†, …]` via the Freudenthal identity
   `det(X + t e_i)` — equivalently, by Faraut–Korányi Prop. VI.3.1, the leading
   principal minors `Δ₁ = γ > 0`, `Δ₂ = γ a₁ − |x₂|² > 0`, `Δ₃ = det(X) > 0`
   match Sylvester's criterion on `B`: `B₁₁ = a₁ − γ⁻¹|x₂|² > 0` and
   `det(B) = det(X)/γ > 0`, which is equivalent to `tr(B) > 0` and `det(B) > 0`).
   For rank 1 (`X^# = 0`), `W-0040` Thm. 3 gives `A = γ⁻¹ ψψ† ⇔ B = 0`. For rank
   2 (`det(X) = 0, X^# ≠ 0`), `det(B) = 0` with `B ≠ 0` (since `B = 0` forces
   `X^# = 0` by `W-0040` Thm. 3).
3. By `W-0040` Thm. 2(b), `P(M ⊕ λ e₃)` sends `(A, ψ, γ) ↦ (P(M) A, λ M ψ,
   λ² γ)`, and the Middle Moufang identity gives `(M ψ)(M ψ)† = P(M)(ψ ψ†)`.
   Therefore:
   \[
   B\!\bigl(P(M \oplus \lambda e_3)\,X\bigr)
   = P(M) A - (\lambda^2 \gamma)^{-1} (\lambda M \psi)(\lambda M \psi)^\dagger
   = P(M) A - \gamma^{-1} P(M)(\psi\psi^\dagger)
   = P(M)\bigl(B(X)\bigr). \qquad \square
   \]

### 2.1 Standing False Controls for Theorem 2

- **Sedenions `𝕊₁₆`:** Taking `γ = 1` and the zero-divisor spinor
  `u = e₁ + e₁₀, v = −e₄ + e₁₅` (`u v̄ = 0`, `N(u) = N(v) = 2`, so
  `det(ψψ†) = 4 ≠ 0`) with `A = ψψ†` gives `B = 0` (`det(B) = 0`) yet
  `det(X) = γ det(A) − Tr(Ã (ψψ†)) = −det(ψψ†) = −4 ≠ 0`! The Schur complement
  fails precisely because Hurwitz composition (`det(ψψ†) = 0`) breaks at dim 16.
- **Split octonions `𝕆_s`:** Because `𝕆_s` is an alternative composition algebra,
  the Schur identity `det(X) = γ det(A − γ⁻¹ ψψ†)` holds **identically** over
  `𝕆_s`, yet Sylvester positivity breaks completely: taking `γ = 1`, `ψ = 0`,
  and `A = diag(1, 1) + E₁₂(e₄)` (`N_{𝕆_s}(e₄) = −1`) gives `tr(B) = 2 > 0` and
  `det(B) = 1 − (−1) = 2 > 0`, while the Hermitian matrix `B` is **not**
  positive-definite in the split norm (an isotropic spinor `w = (1, −e₄)ᵀ`
  annihilates `B` or yields negative norm forms).

**Physical takeaway for `OP-12`:** Moving from the pure-state boundary `X^# = 0`
(`W-0040`) into the mixed-state interior `det(X) > 0` turns a massless 10D
spinor-square state (`B = 0`) into a **massive 10D/11D composite** whose
invariant rest mass squared is `M_B² = det(X)/γ > 0`, decomposing any full-rank
mixed state canonically into a massless spinor-square ray `γ⁻¹ ψψ†` plus a
covariant future-timelike residual `B ∈ int(𝔥₂(𝕂)⁺)` (equivalently, a sum of
three mutually non-collinear null brane charges in 5D/10D).

*Machine verification (`examples/src/mixed-state-branes.mjs`,
`checkPeirceSchurComplementAndKinematics`):* exact `ℚ` Schur identity across
`d = 1, 2, 4, 8` (12 random matrices each), exact rank-1/2/3 kinematic
witnesses, Sylvester detection of non-BPS `(+, −, −)`, exact `ℚ` `Spin₀(9, 1)`
covariance `B(P(M ⊕ λ e₃) X) = P(M)(B(X))`, exact sedenion Schur defect `−4`,
and split `𝕆_s` Schur-without-positivity control.

---

## 3. Theorem 3: 5D `N = 2` Black-Hole Attractor = Jordan–Lüders Whitening

In 5D `N = 2` Maxwell–Einstein supergravity coupled to `n_V = dim J − 1` vector
multiplets (`n_V = 5, 8, 14, 26` for `J = 𝔥₃(ℝ, ℂ, ℍ, 𝕆)`), the real scalar
fields `h ∈ 𝔥₃(𝕂)⁺` live on the cubic hypersurface `det(h) = 1`, which is the
symmetric space `Str₀(J) / Aut(J)` (`SL(3, ℝ)/SO(3)`, `SL(3, ℂ)/SU(3)`,
`SU*(6)/USp(6)`, `E_{6(-26)}/F_{4(-52)}`). By Günaydin, Sierra & Townsend (1983,
1984) and Ferrara & Günaydin (2006, Eqs. (2-2)–(2-3), (3-14)–(3-15)), the
vector-kinetic metric on the ambient cone `𝔥₃(𝕂)⁺` is
\[
a_{IJ}(h) := -\frac{1}{3}\,\frac{\partial^2}{\partial h^I \partial h^J}\,\ln \det(h),
\]
the central charge is `Z(Q, h) = Tr(h, Q)` (proportional to `h^I q_I`), and the
effective black-hole potential governing the radial attractor flow of the scalar
moduli `h` toward the horizon of an extremal black hole with electric charge
`Q ∈ 𝔥₃(𝕂)` is
\[
V_{\mathrm{BH}}(Q, h) \;=\; Z^2 + g^{ij}\,\partial_i Z\,\partial_j Z \;=\; a^{IJ}(h)\,q_I q_J
\]
(where `g_{ij}` is the pullback of `a_{IJ}` to `det(h) = 1` and `q_I = Tr(E_I, Q)`
in an orthonormal basis `Tr(E_I, E_J) = δ_{IJ}` of `𝔥₃(𝕂)`).

**Theorem 3 (Black-Hole Attractor = Jordan–Lüders Whitening + Exact All-Orders
Flat Moduli).** *Let `J = 𝔥₃(𝕂)` (`𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`, `d = 1, 2, 4, 8`) with
inner product `⟨X, Y⟩ = Tr(X ∘ Y)`.*

1. *(Exact GST metric = inverse Jordan–Lüders operator)* At every interior point
   `h ∈ 𝔥₃(𝕂)⁺` and for all `X, Y ∈ 𝔥₃(𝕂)`,
   \[
   a_h(X, Y) := -\frac{1}{3}\,D_X D_Y \ln \det(h) \;=\; \frac{1}{3}\,\mathrm{Tr}\!\bigl(X,\,P(h^{-1}) Y\bigr).
   \]
   Consequently, the inverse metric is `a_h⁻¹ = 3 P(h) = 3 P(h^{1/2})²`, and the
   5D black-hole effective potential equals three times the squared Frobenius
   norm of the **Jordan–Lüders-filtered charge `P(h^{1/2}) Q`**:
   \[
   V_{\mathrm{BH}}(Q, h) \;=\; 3\,\mathrm{Tr}\!\bigl(Q,\,P(h) Q\bigr) \;=\; 3\,\bigl\|P(h^{1/2})\,Q\bigr\|_F^2.
   \]
2. *(Global lower bound & uniqueness on `1/2`-BPS interior states `(+, +, +)`)*
   For every charge `Q` with `det(Q) > 0` and every `h ∈ 𝔥₃(𝕂)⁺` with
   `det(h) = 1`, let `μ₁, μ₂, μ₃ ∈ ℝ` be the eigenvalues of `W := P(h^{1/2}) Q`.
   Since `det(W) = det(h) det(Q) = det(Q) > 0`, AM–GM on `(μ₁², μ₂², μ₃²)` yields
   \[
   V_{\mathrm{BH}}(Q, h) \;=\; 3\bigl(\mu_1^2 + \mu_2^2 + \mu_3^2\bigr) \;\ge\; 9\,(\mu_1^2 \mu_2^2 \mu_3^2)^{1/3} \;=\; 9\,\det(Q)^{2/3},
   \]
   with equality **if and only if** `μ₁² = μ₂² = μ₃² = det(Q)^{2/3}`, i.e.
   `W² = det(Q)^{2/3} I`.
   - When `Q ∈ 𝔥₃(𝕂)⁺` (`1/2`-BPS, signature `(+, +, +)`), `W = P(h^{1/2}) Q` is
     positive-definite, so `W² = det(Q)^{2/3} I` forces `W = det(Q)^{1/3} I`,
     which has the **unique** solution
     \[
     h_* \;=\; \det(Q)^{1/3}\,Q^{-1} \;\in\; \mathfrak{h}_3(\mathbb{K})^+.
     \]
     Thus the `1/2`-BPS horizon attractor **is** the unique Jordan–Lüders
     whitening filter sending `Q` to the maximally mixed state `det(Q)^{1/3} I`!
     At `h_*`: `Z = Tr(h_*, Q) = 3 det(Q)^{1/3}`, `V_BH(Q, h_*) = 9 det(Q)^{2/3}
     = Z²` (`∂_i Z = 0`, preserving half of supersymmetry), and the Hessian of
     `V_BH` on the `(3d + 2)`-dimensional hypersurface `det(h) = 1` is strictly
     positive-definite (`(5, 8, 14, 26)` massive modes, `0` flat directions).
3. *(Exact all-orders flat moduli on non-BPS `det(Q) > 0` states `(+, −, −)`)*
   When `Q` has signature `(+, −, −)` with `det(Q) > 0`, diagonalize `Q` in its
   Peirce frame as `diag(λ₁, −λ₂, −λ₃)` (`λ_i > 0`). Then `W = P(h^{1/2}) Q`
   also has signature `(+, −, −)`, so equality `W² = det(Q)^{2/3} I` holds iff
   `W = det(Q)^{1/3} (2 u - I)` for some primitive idempotent `u ∈ 𝕂P²`
   (signature `(+, −, −)`). The base critical point `h_* = det(Q)^{1/3} |Q|⁻¹`
   satisfies `W_* = det(Q)^{1/3} diag(1, −1, −1)`, `Z = −det(Q)^{1/3}`, and
   `V_BH(Q, h_*) = 9 det(Q)^{2/3} = 9 Z²` (`∂_i Z ≠ 0`, broken supersymmetry,
   yet the **same** minimum value `9 det(Q)^{2/3}` and horizon entropy
   `S_BH = π √det(Q)`).
   Moreover, the Hessian at `h_*` has `(3, 4, 6, 10)` strictly positive modes
   (`V₁(e₁) ⊕ V₀(e₁)` traceless) and **`(2, 4, 8, 16)` exact all-orders flat
   moduli** `h(t) = P(e^{t Y}) h_*` for `Y ∈ V_{1/2}(e₁)`: by the
   **Shirshov–Cohn theorem**, any two-generator Jordan subalgebra of `𝔥₃(𝕆)` is
   special, whence `P(e^{t Y}) X = exp(2 t L_Y) X` identically; since
   `L_Y(diag(1, −1, −1)) = 0` for all `Y ∈ V_{1/2}(e₁)`,
   \[
   P(e^{t Y})\,W_* \;=\; \exp(2 t L_Y)\,W_* \;=\; W_* \qquad \forall\, t \in \mathbb{R},\; Y \in V_{1/2}(e_1),
   \]
   keeping `V_BH(Q, P(e^{t Y}) h_*) = 9 det(Q)^{2/3}` **identically constant to
   all orders**! These `2d` flat directions generate the noncompact symmetric
   space `stab(Q_{3b}) / K = F_{4(-20)} / Spin(9) ≅ 𝕆H²` (and `ℝH², ℂH², ℍH²` for
   `d = 1, 2, 4`) — the exact noncompact duals of the pure-state projective
   planes `𝕂P²` (matching Ferrara & Günaydin 2006, §4 Eqs. (4-19)–(4-23)).
4. *(Rank-2 runaway & split `𝔥₃(𝕆_s)` false control)*
   - For rank-2 charges (`det(Q) = 0`), the AM–GM lower bound drops to `0`: for
     `Q = diag(1, 1, 0)` and `h(t) = diag(e^{-t}, e^{-t}, e^{2t})` (`det h = 1`),
     `V_BH(Q, h(t)) = 6 e^{-2t} → 0` as `t → +∞`, confirming there is **no**
     interior finite-area attractor.
   - For split `𝔥₃(𝕆_s)`, `a_{IJ}(I) = (1/3) Tr(E_I, E_J)` has exact signature
     `(15 positive, 12 negative)` (since `3` diagonals + `3 × 4` positive-norm
     octonion directions = `15`, and `3 × 4` negative-norm directions = `12`),
     giving an **indefinite** kinetic metric with 12 ghost modes — confirming
     why `N = 2` vector-multiplet scalar geometry requires the compact positive
     cone `𝔥₃(𝕆)⁺` (whereas 5D `N = 8` embeds `E_{6(6)}/USp(8)` of dim 42, not
     `E_{6(6)}/F_{4(4)}` of dim 26, as its scalar manifold).

*Proof of Part 1.* By Faraut & Korányi (1994, Prop. II.3.3 & Prop. III.4.2),
`D_X \ln \det(h) = \mathrm{Tr}(h^{-1}, X)` and
`D_Y(h^{-1}) = -P(h^{-1}) Y`. Differentiating once more gives
`D_Y D_X \ln \det(h) = \mathrm{Tr}(-P(h^{-1}) Y, X) = -\mathrm{Tr}(X, P(h^{-1}) Y)`,
so `a_h(X, Y) = -(1/3) D_X D_Y \ln \det(h) = (1/3) \mathrm{Tr}(X, P(h^{-1}) Y)`.
Since `P(h)` is self-adjoint for `Tr` and `P(h) P(h^{-1}) = id` with
`P(h) = P(h^{1/2})²` on `𝔥₃(𝕂)⁺` (`W-0037`), `a_h⁻¹ = 3 P(h)` and
`V_BH(Q, h) = 3 Tr(Q, P(h) Q) = 3 Tr(P(h^{1/2}) Q, P(h^{1/2}) Q) = 3 ‖P(h^{1/2}) Q‖_F²`.
For the Hessian at `h_* = I` along traceless tangent directions `δh = Y ∈ J₀`
(`h(ε) = e^{ε Y} = I + ε Y + ½ ε² Y² + O(ε³)` stays on `det(h) = 1` identically!):
using Shirshov–Cohn `P(e^{ε Y}) Q = exp(2 ε L_Y) Q = Q + 2 ε (Y ∘ Q) + 2 ε²
(Y ∘ (Y ∘ Q)) + O(ε³)`, we obtain the exact second variation
\[
\left.\frac{d^2}{d\varepsilon^2}\right|_{\varepsilon=0} V_{\mathrm{BH}}\!\bigl(Q, e^{\varepsilon Y}\bigr)
= 12\,\mathrm{Tr}\!\bigl(Q,\,Y \circ (Y \circ Q)\bigr)
= 12\,\|Y \circ Q\|_F^2 \;\ge\; 0!
\]
- For `Q = I`: `Y ∘ I = Y`, so the Hessian is `12 ‖Y‖_F² > 0` on **all** `3d + 2`
  traceless directions (`(5, 8, 14, 26)` positive, `0` flat).
- For `Q = diag(1, −1, −1)`: `Y ∘ Q = 0` iff `Y ∈ V_{1/2}(e₁)` (`2d = 2, 4, 8, 16`
  flat directions) and `Y ∘ Q = ±Y` on `V₁(e₁) ⊕ V₀(e₁)` traceless (`d + 2 =
  3, 4, 6, 10` strictly positive directions with Hessian `12 ‖Y‖_F²`)! ∎

*Machine verification (`examples/src/mixed-state-branes.mjs`,
`checkBlackHoleAttractorIsLudersWhitening`):* exact `ℚ` diagonal and polarized
off-diagonal GST metric identity on generic dense non-diagonal `h ∈ 𝔥₃(𝕆)⁺`,
Shirshov–Cohn `P(e^{tY}) Q = exp(2 t L_Y) Q` (`maxErr < 5 × 10⁻¹⁵`), exact `ℚ`
Hessian inertia across all 4 algebras, dense non-diagonal `Q ∈ 𝔥₃(𝕆)⁺` whitening
+ 300 adversarial perturbations strictly `> 9`, exact-`ℚ` all-orders flatness
(`cosh = 5/3, sinh = 4/3`) on all 16 basis directions of `V_{1/2}(e₁)` plus 50
dense 16-component trials (`maxFlatErr < 4 × 10⁻¹⁵`), massive `(2, 3)` mutation
strictly raising `V_BH`, rank-2 runaway `V_BH → 0`, and split `𝔥₃(𝕆_s)` ambient
signature `(15, 12)`.

---

## 4. Theorem 4: Cubic Entropy `S_BH` vs. von Neumann Entropy `S_vN` & the Octonionic Peirce Second Law

In 5D `N = 2` magical supergravity, the macroscopic Bekenstein–Hawking horizon
entropy of an extremal black hole of charge `X ∈ 𝔥₃(𝕂)` (`det(X) ≥ 0`) is
\[
S_{\mathrm{BH}}(X) \;=\; \pi\,\sqrt{\det(X)}
\]
(Ferrara & Günaydin 1998, §3; 2006, §4). Meanwhile, in `W-0037`'s possibility
calculus, an interior state `X ∈ 𝔥₃(𝕂)⁺` normalized to unit trace
`ρ = X / Tr(X)` has real eigenvalues `λ₁, λ₂, λ₃ > 0` (`∑ λ_i = 1`) and Jordan
von Neumann entropy
\[
S_{\mathrm{vN}}(\rho) \;=\; -\sum_{i=1}^3 \lambda_i \ln \lambda_i \;\in\; [0, \ln 3].
\]
How are `S_BH` and `S_vN` related?

**Theorem 4 (Non-Identification + Octonionic Hadamard / Peirce Second Law).**

1. *(Non-identification: `S_BH` is NOT `S_vN`)*
   - **Rank blindness:** `S_BH` vanishes identically on both rank-1 pure states
     (`X = diag(1, 0, 0)`, `S_vN = 0`) and rank-2 mixed states
     (`X = diag(1/2, 1/2, 0)`, `S_vN = ln 2 > 0`).
   - **Symmetry mismatch:** `S_BH(X)` is strictly invariant under all
     unit-determinant Jordan–Lüders boosts `X ↦ P(a) X` (`a ∈ 𝔥₃(𝕂)⁺,
     det(a) = 1`, inside `E_{6(-26)}`), whereas `Tr(P(a) X)` and `S_vN` of the
     renormalized state `P(a) X / Tr(P(a) X)` change non-trivially (for
     `X = I/3` and `a = diag(2, 1/2, 1)`, `det(P(a) X) = det(X) = 1/27` is
     unchanged, while `Tr` jumps from `1` to `7/4` and `S_vN` drops from
     `ln 3 ≈ 1.0986` to `< 0.90`).
   - **Maximal-mixture coincidence:** On the normalized trace-1 simplex
     `Tr(ρ) = 1, ρ ∈ 𝔥₃(𝕂)⁺`, AM–GM gives `det(ρ) = λ₁ λ₂ λ₃ ≤ 1/27`, so
     `S_BH(ρ) ≤ π / (3√3)` and `S_vN(ρ) ≤ ln 3` attain their unique global
     maximum at the **same** maximally mixed state `ρ = I/3` (which is also the
     `1/2`-BPS attractor image of Theorem 3).
2. *(Positive bridge — Octonionic Hadamard Inequality / Peirce Second Law)*
   Let `Φ(X) := ∑_{i=1}^3 P(e_i) X = diag(x_{11}, x_{22}, x_{33})` be the
   complete Peirce decoherence channel (`W-0037`). For **every** interior mixed
   state `X ∈ 𝔥₃(𝕂)⁺` (`𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`):
   \[
   \det(\Phi(X)) \;=\; x_{11} x_{22} x_{33} \;\ge\; \det(X) \qquad \Longrightarrow \qquad S_{\mathrm{BH}}(\Phi(X)) \;\ge\; S_{\mathrm{BH}}(X),
   \]
   with **strict** inequality whenever `X` has any nonzero off-diagonal entry —
   holding **simultaneously** with `S_vN(Φ(ρ)) > S_vN(ρ)` (`W-0037`)!

*Proof of the Octonionic Hadamard Inequality.* Let `X ∈ 𝔥₃(𝕂)⁺` with diagonal
entries `a₁, a₂, a₃ > 0` and off-diagonal entries `x₁, x₂, x₃ ∈ 𝕂`. By
Theorem 2 (Peirce–Schur complement at `γ = a₃ > 0`),
\[
\det(X) \;=\; a_3\,\det(B),\qquad B := \begin{pmatrix} a_1 - a_3^{-1}|x_2|^2 & x_3 - a_3^{-1}\bar{x}_2 \bar{x}_1 \\ \bar{x}_3 - a_3^{-1} x_1 x_2 & a_2 - a_3^{-1}|x_1|^2 \end{pmatrix} \in \mathrm{int}\bigl(\mathfrak{h}_2(\mathbb{K})^+\bigr).
\]
Because `B` is positive-definite, both diagonal entries of `B` are strictly
positive (`0 < a₁ − a₃⁻¹|x₂|² ≤ a₁` and `0 < a₂ − a₃⁻¹|x₁|² ≤ a₂`) and its
off-diagonal norm satisfies `|b₁₂|² ≥ 0`. Therefore:
\[
\det(X) \;=\; a_3\Bigl[\bigl(a_1 - a_3^{-1}|x_2|^2\bigr)\bigl(a_2 - a_3^{-1}|x_1|^2\bigr) - |b_{12}|^2\Bigr]
\;\le\; a_3\,\bigl(a_1 - a_3^{-1}|x_2|^2\bigr)\bigl(a_2 - a_3^{-1}|x_1|^2\bigr)
\;\le\; a_1 a_2 a_3 \;=\; \det(\Phi(X)).
\]
Equality holds if and only if `|x₂|² = 0`, `|x₁|² = 0`, and `|b₁₂|² = |x₃|² = 0`,
i.e., if and only if `X` is already diagonal (`X = Φ(X)`). Notice that this
proof uses **only** positivity of `B` and Theorem 2's Schur identity — never
associativity of `𝕆`! ∎

### 4.1 Standing False Controls for Theorem 4

- **Non-BPS `(+, −, −)` states break the Peirce Second Law:**
  - `X₁ = [[0, 1, 0], [1, 0, 0], [0, 0, −1]]` has signature `(+, −, −)` and
    `det(X₁) = +1 > 0`, yet `Φ(X₁) = diag(0, 0, −1)` has **`det(Φ(X₁)) = 0 < 1`**!
  - `X₂ = [[−1, 2, 0], [2, −1, 0], [0, 0, −1]]` has eigenvalues `(+1, −3, −1)`
    (signature `(+, −, −)`) and `det(X₂) = +3 > 0`, yet `Φ(X₂) = diag(−1, −1, −1)`
    has **`det(Φ(X₂)) = −1 < 0`** (even flipping the sign of `det`)!
- **Split octonions `𝔥₃(𝕆_s)` break the Peirce Second Law even with all
  diagonal entries `+1`:**
  - Taking `X_s = I + E₁₂(e₄)` (`a = (1, 1, 1)`, `x₃ = e₄` with `N_{𝕆_s}(e₄) = −1`)
    gives `det(X_s) = 1 − (−1) = 2`, whereas `Φ(X_s) = I` has **`det(Φ(X_s)) = 1
    < 2`**!

**Physical takeaway for `OP-12`:** Peirce decoherence (`W-0037` — the
irreversible measurement / actuality transition of `OP-22`) is **simultaneously**
a second law for Jordan von Neumann information entropy `S_vN` and a second law
for 5D Bekenstein–Hawking black-hole horizon area `S_BH = π √det(X)` — and this
area-increase theorem holds **exclusively** on the compact positive-definite
(`1/2`-BPS) interior cone `𝔥₃(𝕂)⁺`, breaking on both non-BPS `(+, −, −)` states
and split `𝔥₃(𝕆_s)`.

*Machine verification (`examples/src/mixed-state-branes.mjs`,
`checkCubicVsVonNeumannEntropyAndPeirceSecondLaw`):* rank-1 vs. rank-2 blindness
witness, unit-det Lüders boost invariance of `det` vs. shift of `Tr`/`S_vN`,
2,000 dense interior trials across `𝔥₃(ℝ, ℂ, ℍ, 𝕆)⁺` (with cubic Vieta
verification `|∑ λ_i − 1| < 10⁻¹¹` and `|∏ λ_i − det| < 10⁻¹¹`) all satisfying
strict `det(Φ(ρ)) > det(ρ)` (`minDetGain > 1.5 × 10⁻⁴`) and strict
`S_vN(Φ(ρ)) > S_vN(ρ)` (`minSvnGain > 1.4 × 10⁻³`), diagonal equality check,
plus exact non-BPS `(1 → 0, 3 → −1)` and split `𝔥₃(𝕆_s)` `(2 → 1)` counterexamples.

---

## 5. Standing False-Control Ledger

| False control | Thm. 1 (Orbits) | Thm. 2 (Schur / Mass) | Thm. 3 (Attractor / Metric) | Thm. 4 (`S_BH` & Peirce 2nd Law) |
|---|---|---|---|---|
| **Compact `𝔥₃(𝕆)⁺` (`1/2`-BPS `(+,+,+)`)** | Compact `F_{4(-52)}` `(52, 0)` | Exact Schur, `B ∈ int(𝔥₂⁺)` timelike | Unique whitening `h_* = det^{1/3} Q⁻¹`, `0` flat moduli | Strict Hadamard & `ΔS_vN > 0` |
| **Non-BPS `det > 0` `(+, −, −)` in `𝔥₃(𝕆)`** | Noncompact `F_{4(-20)}` `(36, 16)` | Exact Schur, `tr(B) < 0` (past-timelike) | `16`-dim exact flat moduli `𝕆H² = F_{4(-20)}/Spin(9)`, `V = 9Z²` | **FAILS:** `det 1 → 0` and `3 → −1` |
| **Rank-2 boundary (`det = 0, X^# ≠ 0`)** | Non-reductive `Spin(9) ⋉ ℝ^{16}` | Exact Schur, `B` null (`M_B² = 0`) | **FAILS:** runaway `V_BH → 0` | `S_BH = 0` blind to `S_vN = ln 2` |
| **Split `𝔥₃(𝕆_s)` (`E_{6(6)}`, 5D `N = 8`)** | **COLLAPSES:** `I ↦ diag(−1,−1,1)` in `E_{6(6)}^0`; `𝔣_{4(4)}` `(28, 24)` | Schur holds; positivity **FAILS** | **FAILS:** indefinite metric `(15, 12)` | **FAILS:** `det 2 → 1` on `I + E₁₂(e₄)` |
| **Sedenions `𝕊₁₆`** | Not Jordan | **FAILS:** Schur defect `−det(ψψ†)/γ = −4` | Not Jordan | Not Jordan |

---

## 6. What Remains Open in `OP-12` (and `OP-11`)

With Track 1 (`W-0040`) and Track 2 (`W-0041`) complete, the algebraic and 5D
`N = 2` supergravity sides of `OP-12` are resolved on both the pure-state
boundary (`X^# = 0` = Baez–Huerta `3-ψ`'s rule) and the mixed-state interior
(`det(X) > 0, X ∈ 𝔥₃(𝕆)⁺` = massive 10D Schur residual `M_B² = det(X)/γ`,
`1/2`-BPS 5D magical black hole whose attractor is Jordan–Lüders whitening and
whose horizon area obeys the Peirce Second Law). Three concrete questions remain
open:

1. **Compact `E_{6(-26)}` vs. 11D M-theory UV completion (`OP-12` residual):**
   Because 11D M-theory on `T⁶` gives split `E_{6(6)}` on `𝔥₃(𝕆_s)` rather than
   compact `E_{6(-26)}` on `𝔥₃(𝕆)⁺` (Borsten–Duff–Lévay 2012, §4.1; Günaydin
   2024, §6), finding a UV-complete M-theory / string-theory origin of the
   octonionic magical `N = 2` supergravity (or explaining why compact `𝔥₃(𝕆)⁺`
   selects a non-toroidal compactification) remains open.
2. **Jordan–Petz recovery on black-hole microstates (`OP-12` × `W-0037`):**
   Jordan–Lüders filtering is now identified with radial horizon attraction
   (Theorem 3), and Peirce decoherence with horizon-area increase (Theorem 4).
   Whether unrotated Jordan–Petz recovery `ℛ_{ρ, ℰ}` (`W-0037`) corresponds to
   a gravitational bulk-reconstruction / entanglement-wedge recovery map in 5D
   magical supergravity is uninvestigated.
3. **Homotopy / Hypothesis H bridge (`OP-11` remaining half):** Linking the
   Jordan-algebraic summit `𝔥₃(𝕆)⁺` to Adams's Hopf-invariant-one classes
   (`W-0015`) and Sati–Schreiber's Hypothesis H (`W-0028`, `W-0032`) remains the
   open homotopy half of `OP-11`.

---

## 7. Primary Sources

- **L. Borsten, M. J. Duff, S. Ferrara, A. Marrani & W. Rubens**, *Explicit Orbit
  Classification of Reducible Jordan Algebras and Freudenthal Triple Systems*,
  Comm. Math. Phys. 325 (2014), 17–39,
  [`arXiv:1108.0424`](https://arxiv.org/pdf/1108.0424) (§II.B Thm. 1 Table I for
  `D = 5, N = 8` `E_{6(6)}`; §II.C Thm. 2 Table II for `D = 5, N = 2` magical
  `J_3^{𝕆, ℍ, ℂ, ℝ}`).
- **L. Borsten, M. J. Duff & P. Lévay**, *The black-hole/qubit correspondence:
  an up-to-date review*, Class. Quant. Grav. 29 (2012), 224008,
  [`arXiv:1206.3166`](https://ar5iv.labs.arxiv.org/html/1206.3166) (§4.1
  Eqs. (4.2)–(4.5), truncation boundary between `ℝ, ℂ, ℍ` vs. `𝕆` magical
  supergravities and `N = 8`).
- **J. Faraut & A. Korányi**, *Analysis on Symmetric Cones*, Oxford Mathematical
  Monographs (1994), Ch. II–III (Props. II.3.3–II.3.4, III.4.2; Hessian of
  `−ln det` and quadratic representation `P(h)`), Ch. VI (Prop. VI.3.1,
  principal minors / Sylvester criterion).
- **S. Ferrara & M. Günaydin**, *Orbits of Exceptional Groups, Duality and BPS
  States in String Theory*, Int. J. Mod. Phys. A 13 (1998), 2075–2088,
  [`arXiv:hep-th/9708025`](https://arxiv.org/html/hep-th/9708025v2) (Table 1;
  §2 Eqs. (2-8)–(2-10); §3 Eq. (3-1); §4 Eqs. (4-7)–(4-9)).
- **S. Ferrara & M. Günaydin**, *Orbits and Attractors for N=2 Maxwell-Einstein
  Supergravity Theories in Five Dimensions*, Nucl. Phys. B 759 (2006), 1–19,
  [`arXiv:hep-th/0606108`](https://arxiv.org/html/hep-th/0606108)
  (Eqs. (2-2)–(2-3), (3-14)–(3-15), §4 Eqs. (4-14)–(4-23), (5-2)).
- **M. Günaydin**, *Octonionic Magical Supergravity, Niemeier Lattices, and
  Exceptional & Hilbert Modular Forms*, Fortschr. Phys. 72 (2024), 2300258,
  [`arXiv:2209.05004`](https://ar5iv.labs.arxiv.org/html/2209.05004) (§6
  Eqs. (6.22)–(6.35)).
- **M. Günaydin, G. Sierra & P. K. Townsend**, *Exceptional supergravity
  theories and the magic square*, Phys. Lett. B 133 (1983), 72–76
  ([ScienceDirect](https://www.sciencedirect.com/science/article/pii/0370269383901089));
  *The geometry of N = 2 Maxwell–Einstein supergravity and Jordan algebras*,
  Nucl. Phys. B 242 (1984), 244–268.
