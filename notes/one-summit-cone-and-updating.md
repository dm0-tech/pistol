# Thread P Track 1: One-Summit Cone & Updating Test (`OP-11 × OP-12 × OP-23 × PR #21`)

*Research note accompanying [`W-0040`](../wiki/entries/w-0040-one-summit-cone-luders-fierz-and-glennie.md) and tracking [Issue #23](https://github.com/dm0-tech/pistol/issues/23). Every computational claim is machine-checked in [`examples/src/one-summit-cone.mjs`](../examples/src/one-summit-cone.mjs) and registered under `[W-0040]` in `examples/run.mjs`.*

## 1. Executive verdict

Thread P asks whether the **possibility/updating cone** (`W-0037`) and the **spacetime/supersymmetry cone** (Baez–Huerta `d = 3, 4, 6, 10` brane scan, `OP-11`, `OP-12`, and `PR #21`'s real-rung pilot `notes/intrinsic-becoming-real-rung.md`) are two parallel analogies or literally the same mathematical object — and whether `OP-23`'s octonionic non-composability is a formal shadow of Harvey–Lawson's octonion associator.

The test returns **four exact theorems** and **four standing false-control separations**:

1. **Theorem 1 (Spinor-square lightcone, parity refinement of `PR #21`, and Hurwitz cutoff):** Across the four normed division algebras `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}` (`n = dim 𝕂 ∈ {1, 2, 4, 8}`, `d = n + 2 ∈ {3, 4, 6, 10}`), the spinor square `Q(s) = s s† ∈ 𝔥₂(𝕂)` satisfies `det(Q(s)) = N(u)N(v) − N(u v̄)`, so nullness `det(Q(s)) ≡ 0` is equivalent to the Hurwitz composition law. Nonzero spinor squares exhaust the positive-trace null boundary `∂𝔥₂(𝕂)⁺ \ {0}` and positive sums of at most two squares generate the closed future lightcone `𝔥₂(𝕂)⁺ ⊂ ℝ^{n+1, 1}`. Refining `PR #21`'s real-rung sign control: `det(−id_V) = (−1)^d`, so at `d = 3` (odd) reversing future and past while staying in `SO(2, 1) \ SO₀(2, 1)` requires an additional spatial reflection (`β(A) = −R A Rᵀ`), whereas at `d = 4, 6, 10` (even) `−id_V` already lies in `SO(n+1, 1) \ SO₀(n+1, 1)`. False controls: **sedenions `𝕊₁₆`** break nullness on zero-divisor pairs (`det = 4 > 0`, strictly timelike), while **split octonions `𝕆_s`** preserve `det(Q(s)) ≡ 0` yet lose cone positivity (negative and zero-trace nonzero spinor squares; signature `(5, 5)` on `𝔥₂(𝕆_s)`).
2. **Theorem 2 (Jordan–Lüders filters ARE orthochronous Lorentz boosts + simultaneous `Spin₀(n+1, 1)` lift inside `𝔥₃(𝕂)⁺` via Middle Moufang):**
   - *(a) Spin-factor universality and honest non-exclusivity:* On **every** Euclidean spin factor `JSpin_{n+1} ≅ ℝ ⊕ ℝ^{n+1}` (`n ≥ 1`), for any strictly positive interior effect `e ∈ int(V⁺)` with eigenvalues `λ₁ ≥ λ₂ > 0`, the unnormalized Jordan–Lüders filter `P(e^{1/2})` from `W-0037` equals `√det(e) · Λ_boost(η, n̂) ∈ ℝ_{>0} × SO₀(n+1, 1)` with exact rapidity `η = ½ ln(λ₁/λ₂)`. This holds for **all** `n ≥ 1` (including non-division `n = 3, 5, 6, 7`), so the boost identification alone does **not** select `d = 3, 4, 6, 10`. Two independent gates cut `JSpin_{n+1}` down to `n ∈ {1, 2, 4, 8}`: (i) null spinor-square factorization `Q(s) = s s†` (Hurwitz, Theorem 1) and (ii) embeddability as a rank-2 Peirce corner `V₁` of a rank-3 Euclidean Jordan algebra `𝔥₃(𝕂)` (Jordan–von Neumann–Wigner 1934). False control: the **square gbit cone `C_□`** has `dim Aut(C_□)₀ = 1` (positive dilations only, finite dihedral symmetry `D₄` on the cross-section, zero continuous boosts).
   - *(b) Simultaneous vector/spinor boost inside `𝔥₃(𝕂)⁺`:* Under the Peirce decomposition `𝔥₃(𝕂) = V₁ ⊕ V_{1/2} ⊕ V₀ = 𝔥₂(𝕂) ⊕ 𝕂² ⊕ ℝ` relative to `e₁ + e₂`, a single Jordan–Lüders filter `P(ã)` with `ã = A ⊕ λ e₃` (`A ∈ 𝔥₂(𝕂)⁺` positive definite, `det(A) = 1`, `λ > 0`) acts as `Λ_boost(η, n̂) ∈ SO₀(n+1, 1)` on `V₁`, as `λ (A ψ)` on `V_{1/2}` (exact half-rapidity `Spin₀(n+1, 1)` pure spinor boost at `λ = 1`, using left alternativity `x(x̄ u) = |x|² u`), and intertwines the spinor square `P(A)(ψ ψ†) = (A ψ)(A ψ)†` identically even over non-associative `𝕆` via the **Middle Moufang Identity** `(x v)(ū x) = x(v ū)x` (which breaks in `𝕊₁₆`). Single pure boosts `{P(A ⊕ e₃) : A ∈ 𝔥₂(𝕂)⁺, det(A) = 1}` form the `(n+1)`-dimensional symmetric space of pure boosts (`SO₀(n+1, 1)/SO(n+1)`), while their finite compositions `P(A₁ ⊕ e₃) ∘ ⋯ ∘ P(A_k ⊕ e₃)` generate the full `Spin₀(n+1, 1)` group (acting as nested linear maps `ψ ↦ A₁(⋯(A_k ψ)⋯)` on `V_{1/2}`); including positive rescalings `λ > 0` with `λ det(A) = 1` generates the Levi subgroup `ℝ_{>0} × Spin₀(n+1, 1)` of the maximal parabolic stabilizing `ℝ e₃` inside `E_{6(-26)}` (at `𝕂 = 𝕆`). General interior filters `P(ã)` preserve the Freudenthal cubic up to scaling, `det(P(ã) X) = det(ã)² det(X)`, generating `ℝ_{>0} × E_{6(-26)}` on `𝔥₃(𝕆)⁺`.
3. **Theorem 3 (`OP-12`: Freudenthal pure-state equation `X^# = 0` IS Baez–Huerta's `d = 3, 4, 6, 10` supersymmetry triple):** For any `X = [[A, ψ], [ψ†, γ]] ∈ 𝔥₃(𝕂)`, the Freudenthal adjoint `X^# := X² − tr(X)X + S₂(X)I` has exact Peirce decomposition
   \[
   X^\# \;=\; \begin{pmatrix} \gamma \widetilde{A} - \widetilde{\psi\psi^\dagger} & -\widetilde{A}\psi \\ -(\widetilde{A}\psi)^\dagger & \det(A) \end{pmatrix},
   \]
   where `M̃ := tr(M) I − M` on `𝔥₂(𝕂)`. On the affine slice `γ = 1` (chart of `𝕂P² = {X ∈ 𝔥₃(𝕂)⁺ : X^# = 0, tr(X) = 1}`), `X^# = 0` is equivalent to the exact Baez–Huerta supersymmetry triple: (i) `A = ψ ψ†` (spinor square), (ii) `det(ψ ψ†) = 0` (Hurwitz nullness), and (iii) `−(ψ ψ†)~ ψ = ([u, v̄, v], [v, ū, u])ᵀ = 0` (Baez–Huerta 2010, §4 Theorem 10 "3-`ψ`'s rule", equivalent in characteristic `0` by polarization to Theorem 11's symmetric trilinear identity underlying `δL = divergence` for `d = 3, 4, 6, 10` classical super-Yang–Mills in Part I and the super-Minkowski `L_∞`-algebra `d² = 0` 3-cocycle in Baez–Huerta 2011, Part II). On the complementary hyperplane at infinity `γ = 0`, `X^# = 0` forces `ψ = 0, det(A) = 0` (`𝕂P¹ ⊂ 𝕂P²`) over positive-definite `𝕂`, whereas split `𝕆_s` admits nonzero isotropic `ψ` with `ψ ψ† = 0`. Thus the **pure-state variety** `𝕂P²` of the rank-3 possibility algebra `𝔥₃(𝕂)` and the **Baez–Huerta supersymmetry constraint** are literally the same algebraic equation. False controls: **sedenions `𝕊₁₆`** break both the scalar and spinor blocks (and break the 3-`ψ`'s rule even on pairs where `det = 0`), whereas **split octonions `𝕆_s`** satisfy `X^# = 0` identically (alternative + multiplicative norm) while failing cone positivity (`tr(X) = 0, X² = 0, X ≠ 0` isotropic nilpotent).
4. **Theorem 4 (Direct answer to `OP-23`: `G₂`-equivariant exact polynomial map from Harvey–Lawson associator data to Glennie's special-Jordan obstruction `G₈`):** Define the `G₂`-equivariant polynomial map `Γ : 𝕆³ → 𝔥₃(𝕆)³`, `(u, v, w) ↦ (X(u), Y(v, w), Z(u, v, w))`, by
   \[
   X(u) = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & u \\ 0 & \bar{u} & 0 \end{pmatrix}, \qquad
   Y(v,w) = \begin{pmatrix} 0 & w & \bar{v} \\ \bar{w} & 1 & 0 \\ v & 0 & 0 \end{pmatrix}, \qquad
   Z(u,v,w) = \begin{pmatrix} 0 & v & \bar{u} \\ \bar{v} & 0 & w \\ u & \bar{w} & 0 \end{pmatrix}.
   \]
   Evaluating Glennie's degree-8 special Jordan identity `G₈(x, y, z) = H₈(x, y, z) − H₈(y, x, z)` symbolically over `ℚ[u₀, u₁, v₀, v₁, v₂, w₀, w₁, w₂, w₃, w₄]` and applying `G₂`-equivariance certifies unconditionally for **all** `(u, v, w) ∈ 𝕆³`:
   \[
   \operatorname{diag}\Bigl(G_8\bigl(\Gamma(u,v,w)\bigr)\Bigr) \;=\; \Bigl(-\tfrac{1}{2}|[u,v,w]|^2,\;\; \operatorname{Re}(u)\,|[u,v,w]|^2,\;\; \bigl(\tfrac{1}{2} - \operatorname{Re}(u)\bigr)|[u,v,w]|^2\Bigr).
   \]
   In particular, for any orthonormal frame `(u, v, w)` of an oriented 3-plane `P ⊂ Im 𝕆` with Harvey–Lawson calibration angle `φ(u, v, w) = cos θ`, Harvey–Lawson's identity `φ² + ¼|[u,v,w]|² = 1` gives
   \[
   G_8\bigl(\Gamma(u,v,w)\bigr)_{11} \;=\; -\tfrac{1}{2}|[u,v,w]|^2 \;=\; -2\bigl(1 - \varphi(u,v,w)^2\bigr) \;=\; -2\sin^2\theta(P).
   \]
   Hence, for every 3-plane `P ⊂ Im 𝕆`, the following are equivalent: (1) `P` is Harvey–Lawson associative (`φ|_P = ±vol_P`); (2) `[x, y, z] ≡ 0` on `P` (`ℝ ⊕ P ≅ ℍ'` associative); (3) `G₈ ≡ 0` on the Jordan subalgebra `J(P) ⊂ 𝔥₃(𝕆)` generated by `P` (specifically `𝔥₃(ℝ ⊕ P) ≅ 𝔥₃(ℍ)` when `P` is associative, or the Jordan subalgebra generated by `Γ(u, v, w)`); (4) `J(P)` is special (and, when `P` is associative, `𝔥₃(ℝ ⊕ P)` is BGW-composable with non-classical quantum systems, whereas any non-associative `P` generates all of `𝕆` and hence exceptional `𝔥₃(𝕆)`). Across all 35 coordinate 3-planes of `Im 𝕆`, `G₈(Γ(e_i, e_j, e_k))` vanishes on exactly the 7 Fano lines and gives `diag = (−2, 0, +2)` on all 28 non-associative 3-planes (confirmed also on dense 8-component triples in `𝕆³` and `𝕆_s³`). **Honest boundary:** (i) upgrading non-speciality (`G₈ ≠ 0`) to Barnum–Graydon–Wilce Prop. 4.14 non-composability still requires the separate Jordan–von Neumann–Wigner fact that every EJA of rank `≥ 4` is special; and (ii) **split `𝔥₃(𝕆_s)`** also breaks `G₈` (`G₈(Γ(e₁, e₂, e₄))_{11} = +2 = −½ N_{𝕆_s}([e₁, e₂, e₄]) ≠ 0`), proving that `G₈` detects **non-associativity**, whereas cone positivity is gated independently by formal reality (`W-0023`, `W-0035`, `W-0037`).

---

## 2. Standing false-control matrix

Every claim is tested against the four standing false controls that separate the gates:

| Gate / Property | `𝔥₂(𝕂)⁺ ↪ 𝔥₃(𝕂)⁺` (`𝕂 = ℝ,ℂ,ℍ,𝕆`) | Non-division `JSpin_{n+1}` (`n=3,5,6,7`) | Square gbit `C_□` | Split `𝔥₃(𝕆_s)` | Sedenions `𝕊₁₆` |
|---|---|---|---|---|---|
| Positive future cone + Jordan–Lüders filters | **Yes** | **Yes** | **No** (`C_□` non-self-dual, `W-0037`; `dim Aut₀ = 1`) | **No** (sig `(5,5)`, isotropic nilpotents) | N/A (not a Jordan cone) |
| `P(e^{1/2}) = √det(e) Λ_boost(η, n̂)` | **Yes** | **Yes** (proves non-exclusivity of boost gate alone) | **No** (zero continuous boosts) | **No** | N/A |
| Null spinor square `det(s s†) ≡ 0` (Hurwitz) | **Yes** (`d = 3,4,6,10`) | **No** (no `n`-dim normed division algebra) | **No** | **Yes** (`det ≡ 0`, indefinite trace) | **No** (zero-divisor `det = 4 > 0`) |
| Simultaneous `Spin₀` lift via Middle Moufang | **Yes** | **No** (no rank-3 EJA embedding, JvNW) | **No** | **Yes** (algebraic, indefinite) | **No** (breaks Middle Moufang) |
| Freudenthal–Fierz pure-state triple `X^# = 0` (`3-ψ`'s rule) | **Yes** | **No** (no rank-3 Freudenthal cubic) | **No** | **Yes** (includes nilpotent `X² = 0, tr = 0`) | **No** (breaks both scalar & spinor blocks) |
| Non-zero Glennie `G₈` (associator obstruction) | **Only at `𝕆`** (`G₈ ≡ 0` on `ℝ,ℂ,ℍ`) | **No** (`JSpin` is special via Clifford algebra) | N/A | **Yes** (`G₈_{11} = +2 = −½ N([e₁,e₂,e₄])`) | N/A (not Jordan) |

**Punchline of the matrix:** No single gate isolates the octonionic summit `𝔥₃(𝕆)⁺` on its own.
- Cone positivity + continuous Jordan–Lüders boosts separate symmetric cones from polytope gbits (`C_□`) and indefinite split forms (`𝕆_s`), but admit **all** Euclidean spin factors `JSpin_{n+1}`.
- Alternative composition algebra / `X^# = 0` cuts the dimension to `d = 3, 4, 6, 10` (killing `𝕊₁₆` and non-division `JSpin_{n+1}`), but still admits indefinite split `𝕆_s`.
- Glennie `G₈ ≠ 0` isolates non-associative rank-3 Jordan algebras (cutting out `ℝ, ℂ, ℍ`), but still admits split `𝔥₃(𝕆_s)`.
- **Only their intersection** — formal reality / positive cone + null spinor-square / rank-3 Freudenthal cubic + non-vanishing associator — selects the compact octonionic Albert cone `𝔥₃(𝕆)⁺` as the unique exceptional summit of both ladders.

---

## 3. Proofs

### 3.1 Proof of Theorem 1 (Spinor-square lightcone, parity refinement, and Hurwitz cutoff)

Let `𝕂` be a finite-dimensional real algebra with involution `x ↦ x̄` such that `x + x̄ ∈ ℝ` and `N(x) := x x̄ = x̄ x ∈ ℝ`. For `s = (u, v)ᵀ ∈ 𝕂²`, define the `2 × 2` Hermitian matrix
\[
Q(s) \;=\; s s^\dagger \;=\; \begin{pmatrix} N(u) & u\bar{v} \\ v\bar{u} & N(v) \end{pmatrix} \in \mathfrak{h}_2(\mathbb{K}).
\]
Identifying `A = [[a₁, x], [x̄, a₂]] ∈ 𝔥₂(𝕂)` with Minkowski coordinates `(t, z, x) ∈ ℝ ⊕ ℝ ⊕ 𝕂` via `a₁ = t + z`, `a₂ = t − z`, the quadratic determinant is
\[
\det(A) \;=\; a_1 a_2 - N(x) \;=\; t^2 - z^2 - N(x).
\]
For `A = Q(s)`,
\[
\det\bigl(Q(s)\bigr) \;=\; N(u)N(v) - N(u\bar{v}).
\]
Hence `det(Q(s)) = 0` for all `s ∈ 𝕂²` if and only if `N(u w) = N(u) N(w)` for all `u, w ∈ 𝕂` (setting `w = v̄`), i.e., `(𝕂, N)` is a **composition algebra**. Requiring in addition that `N` be **positive definite** (`N(x) > 0` for `x ≠ 0`) forces `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}` by Hurwitz's theorem (1898; Baez 2002 §1.1 Thm. 1 & §2.3; Baez–Huerta 2010 §2).

Under positive definiteness of `N`:
- For every `s ≠ 0`, `tr(Q(s)) = |u|² + |v|² > 0` and `det(Q(s)) = 0`, so `Q(s)` lies on the positive-trace future null boundary `∂𝔥₂(𝕂)⁺ \ {0}`.
- Conversely, every `A = [[a₁, x], [x̄, a₂]] ∈ ∂𝔥₂(𝕂)⁺ \ {0}` has `a₁, a₂ ≥ 0`, `a₁ + a₂ > 0`, and `a₁ a₂ = |x|²`. If `a₁ > 0`, set `u = √a₁ ∈ ℝ` and `v = x̄ / √a₁`; then `|u|² = a₁`, `|v|² = |x|²/a₁ = a₂`, and `u v̄ = x`, so `A = Q(s)`. If `a₁ = 0`, then `x = 0` and `a₂ > 0`, so `s = (0, √a₂)ᵀ` gives `A = Q(s)`.
- For any interior point `A ∈ int(𝔥₂(𝕂)⁺)` (`a₁ > 0`, `det(A) > 0`), the exact rational decomposition
  \[
  A \;=\; \frac{1}{a_1} Q\begin{pmatrix} a_1 \\ \bar{x} \end{pmatrix} \;+\; \frac{\det(A)}{a_1} Q\begin{pmatrix} 0 \\ 1 \end{pmatrix}
  \]
  expresses `A` as a positive sum of two spinor squares (absorbing `√(1/a₁)` and `√(det(A)/a₁)` into the spinors gives `A = Q(s₁) + Q(s₂)`), and conversely the sum of any two future null vectors is future causal (`tr ≥ 0`, `det ≥ 0` by reverse Cauchy–Schwarz).

**Parity refinement of `PR #21`:** Reversing the future cone `𝔥₂(𝕂)⁺` into the past cone `−𝔥₂(𝕂)⁺` via `−id_V : A ↦ −A` preserves `det(−A) = det(A)` on `V = 𝔥₂(𝕂) ≅ ℝ^{n+1, 1}` (`dim V = d = n + 2`). Its linear determinant is `det(−id_V) = (−1)^d`.
- At `d = 3` (`𝕂 = ℝ`, odd), `det(−id_V) = −1`, so `−id_V ∈ O(2, 1) \ SO(2, 1)` is improper; staying inside the proper time-reversing component `SO(2, 1) \ SO₀(2, 1)` requires composing with a spatial reflection (`R = diag(1, −1)`, `β(A) = −R A Rᵀ`, `det β = +1`), matching `notes/intrinsic-becoming-real-rung.md`.
- At `d = 4, 6, 10` (`𝕂 = ℂ, ℍ, 𝕆`, even), `det(−id_V) = +1`, so `(id_S, −id_V)` ALREADY lies in `SO(n+1, 1) \ SO₀(n+1, 1)` and swaps the future and past cones without any spatial reflection.

**False controls:**
- *Sedenions `𝕊₁₆`:* `u = e₁ + e₁₀`, `v = −e₄ + e₁₅` (`v̄ = e₄ − e₁₅`) satisfy `u v̄ = 0` while `N(u) = N(v) = 2`, giving `Q(s) = diag(2, 2)` with `det(Q(s)) = 4 > 0` (strictly timelike, violating nullness).
- *Split octonions `𝕆_s`:* Cayley–Dickson doubling of `ℍ` with `+1` yields an alternative composition algebra of signature `(4, 4)` (`N(a, b) = |a|² − |b|²`), so `det(Q(s)) ≡ 0` still holds identically; however `tr(Q(s)) = N(u) + N(v)` takes negative values (`u = (1,2,−1,0,1,−2,0,1)`, `v = (0,1,1,−1,2,0,1,−1)` gives `tr = −3`) and zero values for nonzero `Q(s)` (`u = e₀ + e₄`, `v = e₁ − e₅` gives `N(u) = N(v) = 0`, `u v̄ ≠ 0`, `tr = 0`, `det = 0`), while `det(A) = t² − z² − (x₀² + x₁² + x₂² + x₃²) + (x₄² + x₅² + x₆² + x₇²)` has signature `(5, 5)`, destroying the future lightcone.

---

### 3.2 Proof of Theorem 2 (Jordan–Lüders filters as Lorentz boosts & simultaneous `Spin₀` lift via Middle Moufang)

#### Part (a): Spin-factor universality (`JSpin_{n+1}`, all `n ≥ 1`) vs. square gbit `C_□`

Let `V = JSpin_m = ℝ ⊕ ℝ^m` (`m = n + 1 ≥ 2`) with Jordan product `(t₁, v₁) ∘ (t₂, v₂) = (t₁ t₂ + v₁·v₂, t₁ v₂ + t₂ v₁)`, identity `I = (1, 0)`, determinant `det(t, v) = t² − |v|²`, and positive cone `V⁺ = {(t, v) : t ≥ |v|}` (Faraut–Korányi 1994, Ch. I–III).

Take any interior element `e = (t₀, r n̂) ∈ int(V⁺)` with `|n̂| = 1`, `t₀ > r ≥ 0`. Its Jordan eigenvalues are `λ₁ = t₀ + r ≥ λ₂ = t₀ − r > 0`, with `det(e) = λ₁ λ₂`. Its unique positive Jordan square root is
\[
e^{1/2} \;=\; (\det e)^{1/4}\bigl(\cosh(\eta/2),\; \sinh(\eta/2)\,\hat{n}\bigr), \qquad \eta \;=\; \frac{1}{2}\ln\frac{\lambda_1}{\lambda_2},
\]
since `(cosh(η/2), sinh(η/2) n̂)² = (cosh²(η/2) + sinh²(η/2), 2 cosh(η/2) sinh(η/2) n̂) = (cosh η, sinh η n̂)` and `√(λ₁ λ₂) cosh η = ½(λ₁ + λ₂) = t₀`, `√(λ₁ λ₂) sinh η = ½(λ₁ − λ₂) = r`.

Set `a := (det e)^{-1/4} e^{1/2} = (c, s n̂)` with `c = cosh(η/2)`, `s = sinh(η/2)` (`c² − s² = 1`). For any `x = (t, x_∥ n̂ + x_⊥) ∈ V` (`x_⊥ ⊥ n̂`):
- `a ∘ x = (c t + s x_∥,\; (s t + c x_∥) n̂ + c x_⊥)`,
- `a ∘ (a ∘ x) = ((c² + s²) t + 2 c s x_∥,\; (2 c s t + (c² + s²) x_∥) n̂ + c² x_⊥)`,
- `a² = (c² + s², 2 c s n̂) = (cosh η, sinh η n̂)`, so `a² ∘ x = (cosh(η) t + sinh(η) x_∥,\; (sinh(η) t + cosh(η) x_∥) n̂ + cosh(η) x_⊥)`.

Therefore the Jordan quadratic representation `P(a)x := 2 a ∘ (a ∘ x) − a² ∘ x` equals
\[
P(a)(t,\; x_\parallel \hat{n} + x_\perp) \;=\; \Bigl(\cosh(\eta) t + \sinh(\eta) x_\parallel,\;\; \bigl(\sinh(\eta) t + \cosh(\eta) x_\parallel\bigr)\hat{n} + (2c^2 - (c^2 + s^2)) x_\perp\Bigr).
\]
Because `2 c² − (c² + s²) = c² − s² = 1`, `P(a)` fixes `x_⊥` identically and boosts `(t, x_∥)` by rapidity `η`: `P(a) = Λ_boost(η, n̂) ∈ SO₀(m, 1)`. By homogeneity `P(α a) = α² P(a)`,
\[
P(e^{1/2}) \;=\; \sqrt{\det(e)}\,\Lambda_{\mathrm{boost}}(\eta, \hat{n}) \;\in\; \mathbb{R}_{>0} \times \mathrm{SO}_0(n+1, 1).
\]
Note the exact scope: this proof uses **only** the Euclidean spin-factor axioms and holds for **every** `n ≥ 1` (including non-division `n = 3, 5, 6, 7`, machine-checked in `examples/src/one-summit-cone.mjs`). Thus Jordan–Lüders filters being orthochronous boosts is universal across all spin factors and does not by itself force `n ∈ {1, 2, 4, 8}`. Cutting `JSpin_{n+1}` to `n ∈ {1, 2, 4, 8}` requires either Theorem 1 (null spinor squares, Hurwitz) or embeddability as a rank-2 Peirce corner of a rank-3 Euclidean Jordan algebra (Jordan–von Neumann–Wigner 1934).

*False control — Square gbit cone `C_□`:* `C_□ = {(t, x, y) ∈ ℝ³ : t ≥ max(|x|, |y|)}` has exactly four extreme rays `r₁..r₄ = (1, ±1, ±1)`. Every linear automorphism `g ∈ Aut(C_□)` permutes those four extreme rays; hence any element `L ∈ 𝔤 = Lie(Aut(C_□)₀)` in the Lie algebra of the connected identity component fixes each extreme ray as a 1-dimensional line: `L r_k = c_k r_k` (`k = 1..4`). Because `r₁ + r₄ = r₂ + r₃ = (2, 0, 0)`, applying `L` forces `c₁ r₁ + c₄ r₄ = c₂ r₂ + c₃ r₃`; comparing the `x`- and `y`-coordinates yields `c₁ = c₂ = c₃ = c₄ =: c`, so `L = c I` on `span{r₁, r₂, r₃, r₄} = ℝ³`. Thus `Aut(C_□)₀ = ℝ_{>0} · I` (`dim = 1`, verified by exact rational rank 12 in 13 unknowns), with finite `D₄` symmetry on the cross-section and **zero continuous Lorentz boosts**.

#### Part (b): Simultaneous `SO₀(n+1, 1) × Spin₀(n+1, 1)` lift inside `𝔥₃(𝕂)⁺` via Middle Moufang

Embed `𝔥₂(𝕂)⁺ ↪ 𝔥₃(𝕂)⁺` as the Peirce-1 space `V₁` of the idempotent `c = e₁ + e₂`:
\[
\mathfrak{h}_3(\mathbb{K}) \;=\; V_1 \oplus V_{1/2} \oplus V_0 \;=\; \mathfrak{h}_2(\mathbb{K}) \oplus \mathbb{K}^2 \oplus \mathbb{R}, \qquad
X \;=\; \begin{pmatrix} B & \psi \\ \psi^\dagger & \gamma \end{pmatrix}.
\]
Take any `ã = A ⊕ λ e₃ ∈ V₁ ⊕ V₀` (`A = [[a₁, x], [x̄, a₂]] ∈ 𝔥₂(𝕂)`, `λ ∈ ℝ`).

1. **Action on `V_{1/2}` (spinor sector):** For `X_ψ = [[0, ψ], [ψ†, 0]] ∈ V_{1/2}`, direct Jordan multiplication gives `ã ∘ X_ψ = ½ [[0, (A + λ I) ψ], [((A + λ I) ψ)†, 0]]`. Applying `ã ∘ (·)` once more yields `ã ∘ (ã ∘ X_ψ) = ¼ [[0, (A + λ I)((A + λ I) ψ)], [⋯, 0]]`. For `ψ = (u, v)ᵀ`,
   \[
   A(A\psi) \;=\; \begin{pmatrix} a_1^2 u + a_1 x v + x(\bar{x} u) + a_2 x v \\ a_1 \bar{x} u + \bar{x}(x v) + a_2 \bar{x} u + a_2^2 v \end{pmatrix}
   \;=\; \begin{pmatrix} (a_1^2 + |x|^2) u + (a_1 + a_2) x v \\ (a_1 + a_2)\bar{x} u + (a_2^2 + |x|^2) v \end{pmatrix} \;=\; (A^2)\psi,
   \]
   using **left alternativity** `x(x̄ u) = |x|² u` and `x̄(x v) = |x|² v` (which holds across all four `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`). Hence
   \[
   P(\tilde{a})(X_\psi) \;=\; 2\tilde{a}\circ(\tilde{a}\circ X_\psi) - \tilde{a}^2\circ X_\psi \;=\; \frac{1}{2}\Bigl((A + \lambda I)^2 - (A^2 + \lambda^2 I)\Bigr)\psi \;=\; \lambda\,(A\psi).
   \]
   When `A ∈ 𝔥₂(𝕂)⁺` has `det(A) = 1` (`A = cosh(η/2) I + sinh(η/2) n̂·σ`) and `λ = 1`, `P(ã)` acts simultaneously as the full-rapidity boost `Λ_boost(η, n̂) ∈ SO₀(n+1, 1)` on `V₁ = 𝔥₂(𝕂)` and as the exact **half-rapidity spinor boost** `ψ ↦ A ψ` in `Spin₀(n+1, 1)` on `V_{1/2} = 𝕂²`.

2. **Intertwining with the spinor square via Middle Moufang:** For any `A = [[a₁, x], [x̄, a₂]] ∈ 𝔥₂(𝕂)` and `ψ = (u, v)ᵀ ∈ 𝕂²`, compute the entries of `(A ψ)(A ψ)†`:
   - `(1, 1)` entry: `|a₁ u + x v|² = a₁² |u|² + |x|² |v|² + 2 a₁ Re(u (v̄ x̄)) = a₁² |u|² + |x|² |v|² + 2 a₁ Re((u v̄) x̄)` because the associator in an alternative algebra is purely imaginary (`Re([u, v̄, x̄]) = 0`).
   - `(2, 2)` entry: symmetrically `|x̄ u + a₂ v|² = |x|² |u|² + a₂² |v|² + 2 a₂ Re(x (v ū))`.
   - `(1, 2)` entry:
     \[
     (a_1 u + x v)(\bar{u} x + a_2 \bar{v})
     \;=\; a_1 u(\bar{u} x) + a_1 a_2 u\bar{v} + (x v)(\bar{u} x) + a_2 (x v)\bar{v}
     \;=\; a_1 |u|^2 x + a_2 |v|^2 x + a_1 a_2 u\bar{v} + x(v\bar{u})x,
     \]
     using left/right alternativity `u(ū x) = |u|² x`, `(x v) v̄ = |v|² x`, and the **Middle Moufang Identity** `(x v)(ū x) = x(v ū)x` (Schafer 1966, Ch. III). Meanwhile, direct Jordan expansion of `P(A)(B) = 2 A ∘ (A ∘ B) − A² ∘ B` for `B = [[b₁, w], [w̄, b₂]] ∈ 𝔥₂(𝕂)` gives the `(1, 2)` entry `P(A)(B)_{12} = a₁ a₂ w + (a₁ b₁ + a₂ b₂) x + (2⟨x, w⟩ x − |x|² w) = a₁ a₂ w + (a₁ b₁ + a₂ b₂) x + x w̄ x` (rewriting `2⟨x, w⟩ x − |x|² w = x w̄ x` via right alternativity `(w x̄) x = |x|² w`). Setting `B = [[|u|², u v̄], [v ū, |v|²]] = ψ ψ†` matches every term identically:
     \[
     P(A)(\psi \psi^\dagger) \;=\; (A \psi)(A \psi)^\dagger \qquad \forall\, A \in \mathfrak{h}_2(\mathbb{K}),\; \psi \in \mathbb{K}^2.
     \]
   In `𝕊₁₆`, the Middle Moufang identity fails (`(x v)(ū x) ≠ (x(v ū)) x` for `x = e₁ + e₉, v = e₂ + e₁₁, u = e₄ + e₁₃`).

3. **Full rank-3 covariance and group generation (`Spin₀(9, 1) ⊂ E_{6(-26)}`):** On all of `𝔥₃(𝕆)`, the quadratic representation satisfies the Freudenthal cubic covariance `det(P(a) X) = det(a)² det(X)` (Faraut–Korányi 1994, Prop. III.4.2; checked over exact `ℚ` in `examples/src/one-summit-cone.mjs`). Thus every interior Jordan–Lüders filter `P(e^{1/2})` lies in `Aut(𝔥₃(𝕆)⁺) = ℝ_{>0} × E_{6(-26)}`. Notice the exact group-theoretic structure: the individual pure boosts `{P(A ⊕ e₃) : A ∈ 𝔥₂(𝕆)⁺, det(A) = 1}` form the 9-dimensional symmetric space `SO₀(9, 1)/SO(9)` (not a subgroup; two non-commuting boosts compose as `ψ ↦ A₁(A₂ ψ)`, generating Thomas/Wigner rotations in `Spin(9)`). Their **finite compositions** `P(A₁ ⊕ e₃) ∘ ⋯ ∘ P(A_k ⊕ e₃)` generate the full 45-dimensional group `Spin₀(9, 1) ⊂ E_{6(-26)}` acting simultaneously on `V₁ = ℝ^{9, 1}` and `V_{1/2} = S_+ ≅ 𝕆²`; adjoining positive dilations `P(A ⊕ λ e₃)` with `λ det(A) = 1` (`λ > 0`) generates the 46-dimensional Levi subgroup `ℝ_{>0} × Spin₀(9, 1)` of the maximal parabolic stabilizing the null ray `ℝ e₃`.

---

### 3.3 Proof of Theorem 3 (`OP-12`: Freudenthal pure-state equation `X^# = 0` IS Baez–Huerta's supersymmetry triple)

In any rank-3 Euclidean Jordan algebra `𝔥₃(𝕂)` (`𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`), the Freudenthal adjoint is the quadratic map
\[
X^\# \;=\; X^2 - \operatorname{tr}(X)\,X + S_2(X)\,I, \qquad S_2(X) \;=\; \frac{1}{2}\bigl(\operatorname{tr}(X)^2 - \operatorname{tr}(X^2)\bigr).
\]
Write `X = [[A, ψ], [ψ†, γ]]` with `A = [[a₁, x], [x̄, a₂]] ∈ 𝔥₂(𝕂)`, `ψ = (u, v)ᵀ ∈ 𝕂²`, `γ ∈ ℝ`. Computing `X²` entrywise:
- `tr(X) = a₁ + a₂ + γ`;
- `S₂(X) = (a₁ a₂ − |x|²) + γ(a₁ + a₂) − (|u|² + |v|²) = det(A) + γ tr(A) − tr(ψ ψ†)`;
- `(3, 3)` entry of `X^#`: `(|u|² + |v|² + γ²) − (a₁ + a₂ + γ) γ + det(A) + γ(a₁ + a₂) − (|u|² + |v|²) = det(A)`;
- `V₁` block of `X^#`: using `A² − tr(A) A + det(A) I₂ = 0` (Cayley–Hamilton on `𝔥₂(𝕂)`),
  \[
  (X^\#)_{V_1} \;=\; (A^2 + \psi\psi^\dagger) - (\operatorname{tr}(A) + \gamma) A + \bigl(\det(A) + \gamma\operatorname{tr}(A) - \operatorname{tr}(\psi\psi^\dagger)\bigr) I_2 \;=\; \gamma\widetilde{A} - \widetilde{\psi\psi^\dagger},
  \]
  where `M̃ := tr(M) I₂ − M = [[m₂, −z], [−z̄, m₁]]`;
- `V_{1/2}` spinor block of `X^#`:
  \[
  (X^\#)_{V_{1/2}} \;=\; (A\psi + \gamma\psi) - (\operatorname{tr}(A) + \gamma)\psi \;=\; (A - \operatorname{tr}(A) I_2)\psi \;=\; -\widetilde{A}\psi.
  \]
Hence, **identically** on `𝔥₃(𝕂)`:
\[
X^\# \;=\; \begin{pmatrix} \gamma\widetilde{A} - \widetilde{\psi\psi^\dagger} & -\widetilde{A}\psi \\ -(\widetilde{A}\psi)^\dagger & \det(A) \end{pmatrix}.
\]
Specializing to the affine pure-state chart `γ = 1` (every rank-1 projection with `X_{33} > 0` is a unique positive multiple of a matrix with `γ = 1`, parametrizing the open cell `𝕂² ⊂ 𝕂P²` of pure states of `𝔥₃(𝕂)`):
- `(V₁ = 0)` `⇔` `Ã = (ψ ψ†)~` `⇔` `A = ψ ψ†` (the spinor-square map `Q(ψ)`).
- `(V₀ = 0)` `⇔` `det(ψ ψ†) = N(u)N(v) − N(u v̄) = 0` (Hurwitz composition law).
- `(V_{1/2} = 0)` `⇔` `−(ψ ψ†)~ ψ = 0`. Expanding componentwise for `ψ = (u, v)ᵀ`:
  \[
  -\widetilde{\psi\psi^\dagger}\psi \;=\; -\begin{pmatrix} |v|^2 & -u\bar{v} \\ -v\bar{u} & |u|^2 \end{pmatrix}\begin{pmatrix} u \\ v \end{pmatrix}
  \;=\; \begin{pmatrix} (u\bar{v})v - u(\bar{v}v) \\ (v\bar{u})u - v(\bar{u}u) \end{pmatrix}
  \;=\; \begin{pmatrix} [u, \bar{v}, v] \\ [v, \bar{u}, u] \end{pmatrix}.
  \]
  This vanishes identically across `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}` by right alternativity (Artin's theorem). In Baez–Huerta (2010, §4 Theorems 10–11, `arXiv:0909.0551`), trace reversal is defined with the opposite sign `Ã_BH := A − tr(A) I₂ = −Ã`, so `(ψ · ψ) ψ = 2 Ã_BH(ψ ψ†) ψ = −2 (ψ ψ†)~ ψ`. Hence our Freudenthal spinor block `−(ψ ψ†)~ ψ = 0` is literally Theorem 10's **"3-`ψ`'s rule"** `½(ψ · ψ) ψ = 0`. Over `ℝ` (characteristic `0`, `3! = 6 ≠ 0`), vanishing on the diagonal `ψ₁ = ψ₂ = ψ₃ = ψ` is equivalent by full polarization to Theorem 11's symmetric trilinear identity `γ(ψ₁, ψ₂)~ ψ₃ + γ(ψ₂, ψ₃)~ ψ₁ + γ(ψ₃, ψ₁)~ ψ₂ = 0` (`γ(ψ_a, ψ_b) = ½(ψ_a ψ_b† + ψ_b ψ_a†)`, directly verified over exact `ℚ` on `(𝕆²)³` in `examples/src/one-summit-cone.mjs`), which yields `tri ψ = 0` / supersymmetry (`δL = divergence`) of classical super-Yang–Mills in `d = 3, 4, 6, 10` (Baez–Huerta 2010, §4) and the super-Minkowski `L_∞`-algebra `d² = 0` 3-cocycle condition (Baez–Huerta 2011, `arXiv:1003.3436`).

*Hyperplane at infinity (`γ = 0`):* On the complementary projective boundary `γ = 0` of `𝕂P²`, the Peirce block identity gives `X^# = [[−(ψ ψ†)~, −Ã ψ], [−(Ã ψ)†, det(A)]]`. Over positive-definite `𝕂 ∈ {ℝ, ℂ, ℍ, 𝕆}`, `(ψ ψ†)~ = 0 ⇒ |u|² = |v|² = 0 ⇒ ψ = 0`, leaving `det(A) = 0` (the projective line `𝕂P¹ ⊂ 𝕂P²` at infinity). By contrast, over split `𝕆_s`, nonzero isotropic `ψ = (e₀ + e₄, 0)ᵀ` satisfies `ψ ψ† = 0`, yielding nonzero `X` with `X^# = 0` and `ψ ≠ 0` even at `γ = 0`.

**False controls:**
- *Sedenions `𝕊₁₆`:* On `u = e₁ + e₁₀, v = −e₄ + e₁₅`, both `det(ψ ψ†) = 4 ≠ 0` and `|[u, v̄, v]|² = 8 ≠ 0`. Even when `det` happens to vanish (`u = e₁ + e₂, v = e₁₅ + e₁`, `det = 0`), the 3-`ψ`'s rule fails independently (`|[u, v̄, v]|² = 4 ≠ 0`).
- *Split octonions `𝕆_s`:* Because `𝕆_s` is an alternative composition algebra, the exact same algebraic proof yields `X_ψ^# = 0` identically for **all** `ψ ∈ 𝕆_s²` — yet `X_ψ` need not be positive semidefinite: for `u = e₄` (`N_{𝕆_s}(e₄) = −1`), `v = 0`, `X_ψ = diag(−1, 0, 1) + E₁₃(e₄)` satisfies `X_ψ ≠ 0`, `X_ψ^# = 0`, `tr(X_ψ) = 0`, and `X_ψ² = 0` (nonzero Hermitian nilpotent). Thus `X^# = 0` alone is the **alternative composition gate**; Euclidean cone positivity (`tr(X) > 0` for all nonzero `X^# = 0`) is the separate formal-reality gate that eliminates `𝕆_s`.

---

### 3.4 Proof of Theorem 4 (Direct `OP-23` bridge: Harvey–Lawson associator `⇔` Glennie `G₈` obstruction)

Recall **Glennie's degree-8 identity** `G₈(x, y, z)` (Glennie 1966, §4 / Theorem 4(a); McCrimmon 2004, Colloquial Survey, §I.3 / §I.9, & App. B.5): with Jordan triple product `{x, y, z} := 2(x ∘ (y ∘ z) + (x ∘ y) ∘ z − (x ∘ z) ∘ y)` and quadratic operator `P(x)y = 2 x ∘ (x ∘ y) − x² ∘ y`, set
\[
H_8(x, y, z) \;=\; \bigl\{P(x)P(y)z,\; z,\; x \circ y\bigr\} \;-\; P(x)P(y)P(z)(x \circ y), \qquad
G_8(x, y, z) \;=\; H_8(x, y, z) - H_8(y, x, z).
\]
In **every special Jordan algebra** (i.e., any Jordan subalgebra of `A⁺` for an associative algebra `A`), `P(a)b = a b a`, `{a, b, c} = a b c + c b a`, and `x ∘ y = ½(xy + yx)`. Expanding both terms in `A` cancels the mixed words identically:
\[
H_8(x, y, z) \;=\; \tfrac{1}{2}\bigl(x y z y x z x y + x y z y x z y x + x y z x y z y x + y x z x y z y x\bigr) - \tfrac{1}{2}\bigl(x y z x y z y x + x y z y x z y x\bigr) \;=\; \tfrac{1}{2}\bigl(x y z y x z x y + y x z x y z y x\bigr),
\]
which is manifestly symmetric under `x ↔ y`. Hence `G₈(x, y, z) = H₈(x, y, z) − H₈(y, x, z) ≡ 0` in every special Jordan algebra (Glennie 1966, §4 / Theorem 4(a); also verified on dense random matrices in all seven quaternionic subalgebras `𝔥₃(ℍ') ⊂ 𝔥₃(𝕆)` over exact `ℚ`). Thus `G₈ ≡ 0` is a necessary condition for speciality.

Now define the polynomial map `Γ : 𝕆³ → 𝔥₃(𝕆)³`, `(u, v, w) ↦ (X(u), Y(v, w), Z(u, v, w))`, by
\[
X(u) = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & u \\ 0 & \bar{u} & 0 \end{pmatrix}, \qquad
Y(v,w) = \begin{pmatrix} 0 & w & \bar{v} \\ \bar{w} & 1 & 0 \\ v & 0 & 0 \end{pmatrix}, \qquad
Z(u,v,w) = \begin{pmatrix} 0 & v & \bar{u} \\ \bar{v} & 0 & w \\ u & \bar{w} & 0 \end{pmatrix}.
\]

**Lemma (`G₂`-canonical reduction):** Every automorphism `σ ∈ G₂ = Aut(𝕆)` fixes `1 ∈ 𝕆` and induces an entrywise Jordan automorphism `σ̃ ∈ F₄ = Aut(𝔥₃(𝕆))` fixing every real diagonal entry. Since `G₈` is a Jordan polynomial,
\[
\tilde{\sigma}\bigl(G_8(\Gamma(u,v,w))\bigr) \;=\; G_8\bigl(\Gamma(\sigma u, \sigma v, \sigma w)\bigr),
\]
so the three real diagonal entries `G₈(Γ(u, v, w))_{ii}` (`i = 1, 2, 3`) are **`G₂`-invariant real polynomials** on `𝕆³`. Moreover, for any `(u, v, w) ∈ 𝕆³`:
1. `G₂` acts transitively on the unit 6-sphere `S⁶ ⊂ Im 𝕆`, so some `σ₁ ∈ G₂` maps `u` into `span{1, e₁}`: `σ₁(u) = u₀ + u₁ e₁`.
2. The stabilizer `SU(3) = Stab_{G₂}(e₁)` acts transitively on the unit 5-sphere `S⁵ ⊂ e₁^⊥ ∩ Im 𝕆`, so some `σ₂ ∈ SU(3)` fixes `σ₁(u)` and maps `σ₁(v)` into `span{1, e₁, e₂}`: `σ₂σ₁(v) = v₀ + v₁ e₁ + v₂ e₂`.
3. The stabilizer `SU(2) = Stab_{G₂}(e₁, e₂)` fixes `e₁, e₂`, and `e₃ = e₁ e₂`, and acts transitively on the unit 3-sphere `S³ ⊂ span{e₁, e₂, e₃}^⊥ ∩ Im 𝕆`, so some `σ₃ ∈ SU(2)` fixes `σ₂σ₁(u), σ₂σ₁(v)` and maps `σ₂σ₁(w)` into `span{1, e₁, e₂, e₃, e₄}`: `σ₃σ₂σ₁(w) = w₀ + w₁ e₁ + w₂ e₂ + w₃ e₃ + w₄ e₄`.

On this 10-parameter canonical slice, `{1, e₁, e₂, e₃} ≅ ℍ` is associative and the associator is alternating and vanishes on `ℝ`, so
\[
[u, v, w] \;=\; [u_1 e_1,\; v_2 e_2,\; w_4 e_4] \;=\; u_1 v_2 w_4 [e_1, e_2, e_4] \;=\; 2 u_1 v_2 w_4 e_7 \;\implies\; |[u, v, w]|^2 \;=\; 4 u_1^2 v_2^2 w_4^2.
\]
Direct exact symbolic computation in the 10-variable polynomial ring `ℚ[u₀, u₁, v₀, v₁, v₂, w₀, w₁, w₂, w₃, w₄]` (executed in `examples/src/one-summit-cone.mjs`, ~0.35 s, zero floating-point approximation) yields **identically**:
\[
G_8(\Gamma(u,v,w))_{11} = -2 u_1^2 v_2^2 w_4^2, \qquad
G_8(\Gamma(u,v,w))_{22} = 4 u_0 u_1^2 v_2^2 w_4^2, \qquad
G_8(\Gamma(u,v,w))_{33} = (2 - 4 u_0) u_1^2 v_2^2 w_4^2.
\]
Since `|[u, v, w]|²` and `Re(u) = u₀` are `G₂`-invariants that match `4 u₁² v₂² w₄²` and `u₀` on the canonical slice, `G₂`-equivariance certifies unconditionally for **all `(u, v, w) ∈ 𝕆³`**:
\[
\operatorname{diag}\Bigl(G_8\bigl(\Gamma(u,v,w)\bigr)\Bigr) \;=\; \Bigl(-\tfrac{1}{2}|[u,v,w]|^2,\;\; \operatorname{Re}(u)\,|[u,v,w]|^2,\;\; \bigl(\tfrac{1}{2} - \operatorname{Re}(u)\bigr)|[u,v,w]|^2\Bigr).
\]

**Corollary (Equivalence for 3-planes `P ⊂ Im 𝕆` and Harvey–Lawson calibration defect):**
Let `P ⊂ Im 𝕆` be any 3-plane with orthonormal frame `(u, v, w)`. By Harvey–Lawson's identity `φ(u, v, w)² + ¼|[u, v, w]|² = |u ∧ v ∧ w|² = 1` (`W-0021`),
\[
G_8\bigl(\Gamma(u,v,w)\bigr)_{11} \;=\; -\tfrac{1}{2}|[u,v,w]|^2 \;=\; -2\bigl(1 - \varphi(u,v,w)^2\bigr) \;=\; -2\sin^2\theta(P),
\]
where `cos θ(P) = φ(u, v, w)`. Therefore the following four conditions on a 3-plane `P ⊂ Im 𝕆` are equivalent:
1. `P` is Harvey–Lawson associative (`|φ|_P| = 1`);
2. `[x, y, z] = 0` for all `x, y, z ∈ P` (equivalently `ℝ ⊕ P ≅ ℍ'` is an associative quaternion subalgebra, closed under multiplication because `xy = −⟨x,y⟩ + x × y` and `x × y ∈ P` when `|φ(u,v,w)| = 1`);
3. `G₈ ≡ 0` on the Jordan subalgebra generated by `P` inside `𝔥₃(𝕆)` (specifically `𝔥₃(ℝ ⊕ P)` when `P` is closed, or the Jordan subalgebra generated by `Γ(u, v, w)`);
4. That Jordan subalgebra is special (and, when `P` is associative, `𝔥₃(ℝ ⊕ P) ≅ 𝔥₃(ℍ)` is BGW-composable with non-classical quantum systems via `𝔥₃(ℍ) ⊗ 𝔥_m(ℂ)` etc., whereas stepping off `P` generates all of `𝕆` and hence exceptional `𝔥₃(𝕆)`, which has no non-classical BGW partner by Barnum–Graydon–Wilce Prop. 4.14).

*Honest scope boundary:*
- Theorem 4 solves `OP-23`'s central question — exhibiting a canonical `G₂`-equivariant map `Γ` from Harvey–Lawson associator data to the special-Jordan obstruction `G₈`, proving that the associator is both necessary and sufficient for non-speciality.
- However, deducing **BGW non-composability** (`W-0022`) from `G₈ ≠ 0` still requires the independent Jordan–von Neumann–Wigner theorem that every Euclidean Jordan algebra of rank `≥ 4` is special (since a BGW composite `𝔥₃(𝕆) ⊗ B` with non-classical `B` of rank `≥ 2` would have rank `≥ 6 ≥ 4`, hence be special and force `G₈ ≡ 0` on its faithful subalgebra `𝔥₃(𝕆)`).
- Moreover, **split octonions `𝕆_s`** give `G₈(Γ(e₁, e₂, e₄))_{11} = +2 = −½ N_{𝕆_s}([e₁, e₂, e₄]) ≠ 0` (exact `ℚ` check), confirming that `G₈ ≠ 0` is purely a non-associativity obstruction, independent of Euclidean cone positivity.

---

## 4. What this moves in `OPEN-PROBLEMS.md`

- **`OP-11` (One summit or two?):** **Substantially unified (partial resolution, exact boundary mapped).** The possibility-updating cone (`W-0037`) and the Baez–Huerta spacetime/spinor cone (`d = 3, 4, 6, 10`) are literally the **same symmetric cone** `𝔥₂(𝕂)⁺ ↪ 𝔥₃(𝕂)⁺`, and the Jordan–Lüders filter `P(e^{1/2})` is literally the orthochronous Lorentz boost `√det(e) Λ_boost(η, n̂)` together with its half-rapidity `Spin₀(n+1, 1)` lift via Middle Moufang. What remains open in `OP-11` is connecting this exact algebraic cone identification to the **homotopy/cohomotopy side** (Adams Hopf-invariant-one classes `2, η, ν, σ` in `π_* 𝕊` and Sati–Schreiber's Hypothesis H).
- **`OP-12` (The exceptional Jordan algebra's other face):** **Sharpened and answered at the pure-state / Fierz level.** The affine pure-state equation `X^# = 0` (`γ = 1`) of `𝔥₃(𝕂)` IS Baez–Huerta's `d = 3, 4, 6, 10` supersymmetry triple (spinor square + Hurwitz nullness + `3-ψ`'s Fierz rule). What remains open is whether mixed states (`X^# ≠ 0`, `det(X) > 0`, 27-dim `E_{6(-26)}` orbits) and Jordan–Petz updating have a direct worldvolume/brane-scan interpretation (e.g., 11D M2/M5 or BPS black-hole entropy invariants `I₃ = det(X)`).
- **`OP-23` (Is the exceptional composition obstruction a shadow of the octonion associator?):** **Resolved for speciality; boundary pinned for BGW composability.** The `G₂`-equivariant map `Γ : 𝕆³ → 𝔥₃(𝕆)³` maps the Harvey–Lawson associator defect directly onto Glennie's special-Jordan obstruction via `G₈(Γ(u, v, w))_{11} = −½ |[u, v, w]|² = −2(1 − φ(u, v, w)²)`. Non-associativity is both necessary and sufficient for non-speciality; upgrading non-speciality to BGW non-composability additionally uses JvNW's rank-`≥ 4` speciality theorem, while cone positivity is an independent formal-reality gate (`𝕆_s` false control).

---

## 5. Sources

- J. C. Baez, *The Octonions*, Bull. Amer. Math. Soc. 39 (2002), 145–205, [arXiv:math/0105155](https://arxiv.org/abs/math/0105155) (§1.1 Thm. 1, §2.3, §3.4).
- J. C. Baez & J. Huerta, *Division Algebras and Supersymmetry I*, Proc. Symp. Pure Math. 81 (2010), 65–80, [arXiv:0909.0551](https://arxiv.org/html/0909.0551) (§2–§4, Theorems 10–11 "3-`ψ`'s rule").
- J. C. Baez & J. Huerta, *Division Algebras and Supersymmetry II*, Adv. Theor. Math. Phys. 15 (2011), 1373–1410, [arXiv:1003.3436](https://arxiv.org/abs/1003.3436) (super-Minkowski `L_∞`-algebra `d² = 0` 3-cocycle).
- C. M. Glennie, *Some identities valid in special Jordan algebras but not valid in all Jordan algebras*, Pacific J. Math. 16(1) (1966), 47–59, [Project Euclid](https://projecteuclid.org/journals/pacific-journal-of-mathematics/volume-16/issue-1/Some-identities-valid-in-special-Jordan-algebras-but-not-valid/pjm/1102995084.pdf) (§4 / Theorem 4(a)).
- K. McCrimmon, *A Taste of Jordan Algebras*, Springer (2004), [Ch. I lecture draft](https://galileoandeinstein.phys.virginia.edu/Elec_Mag/17_7410_Lectures/mccrimmon_jordan.pdf) (Colloquial Survey, §I.3 / §I.9, & App. B.5).
- R. K. S. Hankin, *Jordan algebra in R*, [arXiv:2303.06062v1](https://arxiv.org/html/2303.06062v1) (Glennie `H₈, G₈` notation check).
- J. Faraut & A. Korányi, *Analysis on Symmetric Cones*, Oxford University Press (1994), Ch. I–III (spin factors, quadratic representation `P`, determinant covariance Prop. III.4.2).
- P. Jordan, J. von Neumann & E. Wigner, *On an algebraic generalization of the quantum mechanical formalism*, Ann. of Math. 35 (1934), 29–64.
- R. Harvey & H. B. Lawson Jr., *Calibrated geometries*, Acta Math. 148 (1982), 47–157 (associative 3-planes and `φ² + ¼|[x,y,z]|² = vol²`).
- H. Barnum, M. A. Graydon & A. Wilce, *Composites and Categories of Euclidean Jordan Algebras*, Quantum 4 (2020), 359, [arXiv:1606.09331](https://arxiv.org/abs/1606.09331) (Def. 4.1, Prop. 4.14).
- R. D. Schafer, *An Introduction to Nonassociative Algebras*, Academic Press (1966), Ch. III (Moufang identities in alternative algebras).
