# Attacking the linear bridge (`W-0006` / `OP-16` × `W-0019`)

*Epic 3, Workstream 2 (`epics/epic-3-constraint-intersection-pivot.md` §4). Verdict: **dispose `W-0006`** (`Status: disposed`). The proposed "linear bridge" from compact closure `[A, A] ≅ A* ⊗ A` via hyperbolicization `A ⊕ A*` to orthogonal doubling `E₈ ⊕ E₈` fails on four independent grounds: (0) hyperbolicization produces the wrong signature `(8, 8)` (Witt index `8`, signature / Witt class `0`) and forgets `E₈`'s form completely (`H(E₈) ≅ U^{⊕8}`); (1) `D₁₆⁺` refutes any necessity claim for `A ⊕ A` in `d = 16`, and `S¹` compactification collapses both to `II_{17,1}`; (2) both compact closure and hyperbolicization are dimension-blind, while positive-definite even unimodular lattices explode beyond `d = 16` (`24` at `d = 24`, `> 1.16 × 10⁹` at `d = 32`); and (3) across `W-0019`'s base/fibre architecture (`Spc → Spc_* → Sp`), nontrivial dualizability is absent in every Cartesian base and in unstable pointed spaces `Spc_*`, entering along `pistol`'s two-step modal ladder only upon stabilization (`Sp`, activating `OP-22`'s reversible-becoming obstruction — while intermediate `0`-semiadditive `CMon(Spc)` supplies only self-dual finite biproducts `1^{⊕r}` without rescuing Pillars 0–2).*

*Machine verification: `examples/src/linear-bridge.mjs`, wired as 7 exploratory checks under `[W-0006]` in `examples/run.mjs` (`core` untouched at 34/34).*

---

## 1. The target claim (`W-0006`)

`W-0006` proposed a three-step typed bridge for `OP-16` ("the room for two") to cross `W-0003`'s exponential-versus-orthogonal-sum gap:

1. **Step 1 (compact closure):** For any dualizable object `A` in a symmetric monoidal category, `[A, B] ≅ A* ⊗ B`, hence `[A, A] ≅ A* ⊗ A` ("a copy beside a co-copy"; Kelly–Laplaza, JPAA 19, 1980).
2. **Step 2 (the `⊕`-shadow via hyperbolicization):** Because `E₈* ⊗ E₈` has rank `64` rather than `16`, `W-0006` proposed replacing the tensor with the hyperbolicization `H(A) = A ⊕ A*` carrying the canonical evaluation pairing, claiming that unimodularity (`E₈ ≅ E₈*`) collapses `A ⊕ A*` to the literal orthogonal double `E₈ ⊕ E₈`.
3. **Step 3 (the regime claim):** The doubling is well-posed only after the ladder's linear/quantum turn, where dualizability first becomes available.

Per `epics/epic-3-constraint-intersection-pivot.md` §4 (Workstream 2), the disposal criterion is explicit: if none of the three attacks can be answered by a clean typed theorem — specifically if `D₁₆⁺` cannot be excluded on structural grounds, if `d = 16` is not singled out mathematically, or if hyperbolicization/dualizability fails to carry the claimed bridge — then `W-0006` is disposed (`Status: disposed`) and `OP-16` is narrowed accordingly.

---

## 2. Pillar 0 — The hyperbolicization signature and forgetfulness obstruction (kills Step 2 directly)

Before even testing `D₁₆⁺` or `d = 32`, Step 2 fails on elementary bilinear algebra.

**Proposition 1 (Hyperbolicization forgets the form and has Witt signature `0`).** Let `(A, b_A)` be any free finite-rank `ℤ`-module of rank `r` equipped with a unimodular symmetric bilinear form `b_A : A × A → ℤ` (Gram matrix `G ∈ GL_r(ℤ)`). Let `H(A) = A ⊕ A*` be its hyperbolicization equipped with the canonical evaluation symmetric bilinear form
\[
b_H((a_1, \varphi_1), (a_2, \varphi_2)) = \varphi_1(a_2) + \varphi_2(a_1).
\]
Then:
1. In any dual bases of `A` and `A*`, the Gram matrix of `b_H` is `U^{⊕r} = \begin{pmatrix} 0 & I_r \\ I_r & 0 \end{pmatrix}`, which is independent of `b_A`.
2. Even if one identifies `A* ≅ A` via the unimodular adjoint isomorphism `g : A \xrightarrow{\sim} A*`, `g(a)(a') = b_A(a, a')`, the pulled-back form on `A ⊕ A` has Gram matrix
\[
G_H = \begin{pmatrix} 0 & G \\ G & 0 \end{pmatrix},
\]
which satisfies three invariants incompatible with the positive-definite orthogonal direct sum `A ⊥ A` (Gram matrix `\mathrm{diag}(G, G)`):
   - **Signature `(r, r)` instead of `(2r, 0)`:** For `A = E₈` (`r = 8`), `H(E₈)` is indefinite of signature `(8, 8)` (Witt signature `0`), whereas `E₈ ⊕ E₈` is positive definite of signature `(16, 0)` (Witt signature `16`).
   - **Totally isotropic summands, cross-paired rather than orthogonal:** Both `A ⊕ 0` and `0 ⊕ A*` are totally isotropic (`b_H(x, y) = 0` for all `x, y` in the same summand) and maximally non-orthogonal to each other, whereas in `E₈ ⊥ E₈` both summands are definite and mutually orthogonal.
   - **Explicit erasure of `E₈`:** Because `G ∈ GL_r(ℤ)` is unimodular, `G^{-1}` has strictly integer entries, so `P = \begin{pmatrix} I_r & 0 \\ 0 & G^{-1} \end{pmatrix} \in \mathrm{GL}_{2r}(\mathbb{Z})` satisfies
\[
P^T \begin{pmatrix} 0 & G \\ G & 0 \end{pmatrix} P = \begin{pmatrix} 0 & I_r \\ I_r & 0 \end{pmatrix} = U^{\oplus r}.
\]
Thus `H(E₈) ≅ U^{⊕8} ≅ H(ℤ⁸)` integrally: hyperbolicization depends only on the underlying abelian group `ℤ⁸` and erases the `E₈` inner product completely.

*Proof.* Every claim follows by direct matrix multiplication: `P^T G_H P = \begin{pmatrix} I_r & 0 \\ 0 & G^{-1} \end{pmatrix} \begin{pmatrix} 0 & G \\ G & 0 \end{pmatrix} \begin{pmatrix} I_r & 0 \\ 0 & G^{-1} \end{pmatrix} = \begin{pmatrix} 0 & I_r \\ I_r & 0 \end{pmatrix}` since `G = G^T`. Over `ℤ[1/2]`, the orthogonal change of basis `(u, v) = (a + b, a - b)` gives `2 b_A(a, b) = \tfrac{1}{2} b_A(u, u) - \tfrac{1}{2} b_A(v, v)`, diagonalizing `G_H` to `E₈(\tfrac{1}{2}) \perp E₈(-\tfrac{1}{2})`, which rescales by `\sqrt{2}` over `ℝ` to `E₈(+1) \perp E₈(-1)`, confirming signature `(8, 8)`, signature (`n_+ - n_-`) `0`, Witt class `0`, and Witt index `8`. ∎

*Machine verification (`examples/run.mjs` [W-0006]):* Exact `BigInt` Gram matrix construction (`gramE8`, `hyperbolicPullbackGram`, `hyperbolicIsometryToSplitU`), exact Sylvester congruence signature `(8, 8)` (signature `n_+ - n_- = 0`, Witt class `0`, Witt index `8`), vanishing of both `8 × 8` diagonal blocks, `det(P) = 1`, and exact equality `P^T G_H P = U^{⊕8}`.

**Consequence for `W-0006`:** Step 2 conflates the *underlying module* `E₈ ⊕ E₈* ≅ E₈ ⊕ E₈` (which holds for every unimodular lattice of every rank, and forgets the bilinear form) with the *orthogonal direct sum of positive-definite lattices* `E₈ ⊥ E₈`. No canonical bilinear pairing constructed from evaluation on `A ⊕ A*` yields a definite orthogonal double.

---

## 3. Pillar 1 — Attack 1: `D₁₆⁺` refutes necessity, and `II_{17,1}` erases the distinction

Even if one discards hyperbolicization and asks purely whether positive-definite even unimodular geometry in `d = 16` forces an orthogonal double `A ⊕ A`, the second rank-16 lattice `D₁₆⁺` (associated to the heterotic gauge group `\mathrm{Spin}(32)/\mathbb{Z}_2`) kills necessity cleanly.

### 3.1 Lattice structure and indecomposability of `D₁₆⁺`

In `ℝ^{16}`, define
\[
D_{16} = \left\{ x \in \mathbb{Z}^{16} : \sum_{i=1}^{16} x_i \equiv 0 \pmod 2 \right\}, \qquad
D_{16}^+ = D_{16} \cup \left(D_{16} + \left(\tfrac{1}{2}, \dots, \tfrac{1}{2}\right)\right).
\]
For any multiple of `8` (`n = 8k`), the vectors `b_i = e_i - e_{i+1}` (`1 ≤ i ≤ n - 2`), `b_{n-1} = e_{n-2} + e_{n-1}`, and `b_n = (\tfrac{1}{2}, \dots, \tfrac{1}{2})` form a `ℤ`-basis of `D_n^+` with `\det = 1`, integral inner products, and diagonal norms `2, \dots, 2, n/4 \in 2\mathbb{Z}` (`n = 8` gives `E₈ = D₈⁺`; `n = 16` gives `D₁₆⁺`).

**Proposition 2 (`D₁₆⁺` is indecomposable and contains no rank-8 even unimodular sublattice).**
1. Both `E₈ ⊕ E₈` and `D₁₆⁺` are positive-definite even unimodular lattices of rank `16`, both have exactly `480` roots (vectors of squared norm `2`), and both have identical theta series `\Theta_{E_8 \oplus E_8}(q) = \Theta_{D_{16}^+}(q) = E_4(q)^2 = 1 + 480 q + 61920 q^2 + \cdots` (since `\dim M_8(\mathrm{SL}_2(\mathbb{Z})) = 1`; Witt 1941, Milnor 1964).
2. In `E₈ ⊕ E₈`, the root graph (vertices = roots, edge iff `u \cdot v \neq 0`) splits into **two mutually orthogonal connected components** of size `240` each (`E₈ ⊥ E₈`).
3. In `D₁₆⁺`, every half-integer vector has squared norm `\ge 16 \cdot \tfrac{1}{4} = 4 > 2`, so the `480` roots are precisely the `\binom{16}{2} \cdot 4 = 480` integer vectors `\pm e_i \pm e_j` (`1 \le i < j \le 16`), whose root graph is **connected** (the irreducible root system `D₁₆`).
4. Consequently, `D₁₆⁺` is orthogonally indecomposable and **contains no rank-8 even unimodular sublattice `L` whatsoever**: if `L \subset D_{16}^+` were unimodular of rank `8`, unimodularity would force an orthogonal splitting `D_{16}^+ = L \perp L^\perp` with `L, L^\perp` even unimodular of rank `8`, hence `L \cong L^\perp \cong E₈` (by Witt's `d = 8` uniqueness) and `D_{16}^+ \cong E₈ ⊕ E₈`, contradicting the connectedness of `D₁₆⁺`'s root graph.

*Machine verification (`examples/run.mjs` [W-0006]):* Exact `BigInt` Gram matrices confirm `\det = 1`, evenness, and signature `(16, 0)` for both `E₈ ⊕ E₈` and `D₁₆⁺` (rejecting a mutated Gram matrix); direct coordinate enumeration confirms `480` roots in components `[240, 240]` vs. `[480]` and identical norm² = 4 counts `61920 = 2 \cdot 2160 + 240^2 = 32 + 29120 + 32768`, matching `E_4(q)^2`. Moreover, the exact Smith–Minkowski–Siegel mass at `d = 16`,
\[
m_{16} = \frac{691}{277667181515243520000} = \frac{1}{2 \cdot |W(E_8)|^2} + \frac{1}{2^{15} \cdot 16!},
\]
is verified as an exact `BigInt` rational identity (`d16Exact: true`), independently certifying Witt's 1941 theorem that `E₈ ⊕ E₈` and `D₁₆⁺` exhaust all rank-16 even unimodular lattices with zero residual mass.

### 3.2 Physical equivalence and T-duality collapse in `II_{17,1}`

In 10D heterotic string theory, Gross–Harvey–Martinec–Rohm (PRL 54, 1985; Nucl. Phys. B 256, 1985) show that modular invariance and anomaly cancellation admit *both* `E₈ ⊕ E₈` and `D₁₆⁺` on equal footing: neither is excluded by consistency. Even more strikingly, compactifying on a single circle `S¹` adjoins one hyperbolic plane `U = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}`, passing to indefinite even unimodular lattices of signature `(17, 1)`. By the Milnor–Serre uniqueness theorem for indefinite even unimodular lattices (Serre, *A Course in Arithmetic*, Ch. V §2.2, Thm. 5; Nikulin, *Math. USSR Izv.* 14 (1980) [Russian original 1979], Thm. 1.1.1), there is a **unique** even unimodular lattice of signature `(17, 1)` up to isometry, `II_{17,1}`:
\[
E_8 \oplus E_8 \oplus U \;\cong\; D_{16}^+ \oplus U \;\cong\; II_{17,1}.
\]
Physically, the `E₈ × E₈` and `\mathrm{Spin}(32)/\mathbb{Z}_2` heterotic theories sit on the *same* connected Narain moduli space in `9` dimensions and are exchanged by `T`-duality (Narain 1986; Narain–Sarmadi–Witten, Nucl. Phys. B 279, 1987; Ginsparg, Phys. Rev. D 35, 648, 1987).

*Machine verification (`examples/run.mjs` [W-0006]):* `explicitIsometryE8E8UtoD16PlusU()` constructs an explicit unimodular integer matrix `M \in \mathrm{GL}_{18}(\mathbb{Z})` (`\det(M) = -1`) via the hyperbolic plane spanned by primitive isotropic vectors `w = ((2e_1, 2e_9), 2, -2)` and `w' = ((0, s_8), 0, 0) - w` (`w^2 = (w')^2 = 0`, `w \cdot w' = 1`) in `E₈ ⊕ E₈ ⊕ U`, and verifies by exact `BigInt` matrix multiplication that
\[
M^T (G_{E_8 \oplus E_8} \oplus U) M = G_{D_{16}^+} \oplus U,
\]
while rejecting a mutated matrix.

**Consequence for Attack 1:** `D₁₆⁺` is neither a double nor even contains an `E₈` summand, is isospectral to `E₈ ⊕ E₈`, yields an equally consistent 10D heterotic string, and becomes isometric to `E₈ ⊕ E₈` after adjoining a single `U`. Any necessity claim for `A ⊕ A` in `d = 16` is dead.

---

## 4. Pillar 2 — Attack 2: Dimension-blindness across `d = 8, 16, 24, 32`

Neither Step 1 nor Step 2 of `W-0006` contains any mechanism that selects `d = 16`:

- **Step 1 (`[A, A] ≅ A* ⊗ A`)** holds for every dualizable object `A` of every rank `r \ge 0` (every finite-dimensional vector space over any field, every finitely generated projective module, every finite spectrum).
- **Step 2 (`H(A) = A ⊕ A*`)** produces `U^{⊕r}` for every rank `r \ge 0`, with no obstruction or specialness at `r = 8` (`2r = 16`).
- **Even externally imposing positive-definite even unimodularity** restricts only to `8 \mid d` (via Milgram's Gauss-sum theorem / signature `\equiv 0 \pmod 8`) and gives the following landscape:

| Dimension `d` | Positive-definite even unimodular classes | Doubling / root behavior | Exact mass `m_d` (`examples/run.mjs` [W-0006]) |
|---|---|---|---|
| `8` | `1` (`E₈`) | Indecomposable — **not** a double | `m_8 = 1 / 696{,}729{,}600 = 1 / |W(E_8)|` |
| `16` | `2` (`E₈ ⊕ E₈`, `D₁₆⁺`) | One double, one indecomposable non-double | `m_{16} = 691 / 277{,}667{,}181{,}515{,}243{,}520{,}000` (exact sum of both) |
| `24` | `24` (Niemeier 1973) | Includes `E₈^{⊕3}`, `E₈ ⊕ D₁₆⁺`, `21` other root lattices, and the **rootless** Leech lattice `\Lambda_{24}` | `m_{24} \approx 7.937 \times 10^{-15}` |
| `32` | `> 1.16 \times 10^9` total; `> 10^7` rootless (King 2003) | Vast majority indecomposable and rootless; doubles `L_{16} ⊕ L_{16}'` are a negligible fraction (`3` unordered pairs out of `> 1.16 \times 10^9`) | `m_{32} > 4.0309 \times 10^7 \implies \ge 80{,}618{,}466` naive lower bound from `|\mathrm{Aut}| \ge 2` |

The Smith–Minkowski–Siegel mass formula,
\[
m_{8k} = \sum_{[L]} \frac{1}{|\mathrm{Aut}(L)|} = \frac{|B_{4k}|}{8k} \prod_{j=1}^{4k-1} \frac{|B_{2j}|}{4j},
\]
already forces `m_{32} > 4.03 \times 10^7` (machine-computed directly from exact `BigInt` Bernoulli numbers in `examples/src/linear-bridge.mjs`), hence at least `\lceil 2 m_{32} \rceil = 80,618,466` classes from `|\mathrm{Aut}(L)| \ge 2` alone. Oliver D. King (*Math. Comp.* 72(242), 2003, `doi:10.1090/S0025-5718-02-01455-2`) refined this by root-system stratification to prove there are at least `1,162,109,024` even unimodular lattices in `d = 32` — including more than `10^7` with **no roots at all**.

Where does `d = 16` actually come from in heterotic string theory? Solely from **external 2D conformal anomaly cancellation**: matching the left-moving bosonic critical dimension `26` against the right-moving superstring critical dimension `10` leaves `c_L = 26 - 10 = 16` chiral bosons on a 16-torus, whose 1-loop modular invariance requires an even unimodular rank-16 lattice (GHMR 1985). Nothing in compact closure, dualizability, or hyperbolicization singles out `16`.

---

## 5. Pillar 3 — Attack 3: Dualizability across `W-0019`'s base/fibre split and conflict with `OP-22`

Step 3 of `W-0006` claims that the bridge activates at the ladder's "linear/quantum turn," where dualizable objects first appear. Testing dualizability across `W-0019`'s architecture (Cartesian base `\mathbf{H}` below; pointed unstable spaces `\mathrm{Spc}_*` / `\mathcal{S}_{n,*}` in between; stable fibres `\mathrm{Sp}(\mathbf{H}/X)` above) gives a sharp three-tier theorem — and exposes a direct collision with `OP-22`.

### 5.1 Tier 0 — Cartesian base (`\mathbf{H}`): only `*` is dualizable

**Proposition 3 (Dualizability in a Cartesian monoidal category).** Let `(\mathcal{C}, \times, *)` be any Cartesian monoidal category (including `\mathrm{Set}`, `\mathcal{S}_n`, `\mathrm{sSet}`, and any `1`-topos or `\infty`-topos `\mathbf{H}`). An object `A \in \mathcal{C}` is dualizable for `\times` if and only if `A \cong *`.

*Proof.* Suppose `(A^*, \eta : * \to A \times A^*, \varepsilon : A^* \times A \to *)` is a duality datum for `A`. Because `*` is terminal, `\varepsilon = !_{A^* \times A}` is the unique map to `*`, and `\eta = \langle c_1, c_2 \rangle` for morphisms `c_1 : * \to A`, `c_2 : * \to A^*`. The left triangle composite
\[
A \xrightarrow{\;\eta \times \mathrm{id}_A\;} A \times A^* \times A \xrightarrow{\;\mathrm{id}_A \times \varepsilon\;} A \times * \xrightarrow{\;\sim\;} A
\]
is simply `c_1 \circ !_A : A \to * \to A` (the constant map at `c_1`). By the triangle identity, `c_1 \circ !_A = \mathrm{id}_A`. Since `!_A \circ c_1 = \mathrm{id}_*` by terminality of `*`, `c_1` and `!_A` are mutual inverses, so `A \cong *`. (In an `\infty`-category, the exact same argument holds in `\mathrm{Ho}(\mathcal{C})`, which is a Cartesian monoidal `1`-category.) ∎

*Machine verification (`examples/run.mjs` [W-0006]):* Exhaustive check over the 11-object `testFamily()` in Cartesian `\mathcal{S}_2` confirms that only `*` is dualizable for `\times`.

### 5.2 Tier 1 — Unstable pointed setting (`\mathrm{Spc}_*`, `\mathrm{Set}_*`, `\mathcal{S}_{n,*}`): only `0` and `S⁰` are dualizable

Does pointing (`W-0012`, passing from `\times` to the smash product `\wedge` with unit `S^0`) already introduce nontrivial duals? **No.**

**Theorem 4 (Dualizable objects of `(\mathrm{Spc}_*, \wedge, S^0)`).** In the homotopy category `\mathrm{Ho}(\mathrm{Spc}_*)` of pointed spaces under the smash product `\wedge` (and identically in `\mathrm{Set}_*` and `\mathcal{S}_{n,*}` for every `n \ge 1`), an object `X` is dualizable if and only if `X \simeq 0` (contractible / basepoint) or `X \simeq S^0`.

*Proof.* Model `\mathrm{Ho}(\mathrm{Spc}_*)` by pointed CW complexes in compactly generated weak Hausdorff pointed spaces (`CGWH_*`, where `\wedge` is symmetric monoidal and the point-set smash product of CW complexes computes the derived smash product). Suppose `\eta : S^0 \to X \wedge Y` and `\varepsilon : Y \wedge X \to S^0` satisfy `(\mathrm{id}_X \wedge \varepsilon) \circ (\eta \wedge \mathrm{id}_X) \simeq \mathrm{id}_X`. Because `S^0 = \{*, 1\}` is discrete with two points, `\eta` is determined by the single point `p = \eta(1) \in X \wedge Y`:
1. If `p = *` (or lies in the basepoint path component of `X \wedge Y`), then `\eta \simeq 0`, so `\mathrm{id}_X \simeq 0`, hence `X \simeq 0`.
2. Otherwise `p = [x_0, y_0]` for unique `x_0 \in X \setminus \{*\}`, `y_0 \in Y \setminus \{*\}`. Define pointed continuous maps `i : S^0 \to X` by `i(1) = x_0` and `r : X \to S^0` by `r(x) = \varepsilon([y_0, x])`. For every `x \in X`,
\[
\bigl((\mathrm{id}_X \wedge \varepsilon) \circ (\eta \wedge \mathrm{id}_X)\bigr)(x) = [x_0, \varepsilon([y_0, x])] = \begin{cases} x_0 & \text{if } \varepsilon([y_0, x]) = 1, \\ * & \text{if } \varepsilon([y_0, x]) = *, \end{cases} = (i \circ r)(x).
\]
Hence `i \circ r \simeq \mathrm{id}_X`. Now consider `r \circ i : S^0 \to S^0`. Since `S^0` is discrete with two points, there are only two pointed maps `S^0 \to S^0`:
   - If `(r \circ i)(1) = *`, then `\mathrm{id}_X \simeq i \circ r \simeq i \circ (r \circ i) \circ r = 0`, so `X \simeq 0`.
   - If `(r \circ i)(1) = 1`, then `r \circ i = \mathrm{id}_{S^0}`, so `r` and `i` are inverse homotopy equivalences and `X \simeq S^0`.

In `\mathcal{S}_{n,*}`, split first on `\eta_1(1)` at stage `1` (where `S^0` is the constant 2-element tree with identity restrictions):
- If `\eta_1(1) = 0`, the triangle identity at stage `1` forces `\mathrm{id}_{X(1)} = 0`, hence `X(1) = \{0\}`. Then for every stage `m \ge 1` and all `y \in Y(m), x \in X(m)`, `r_{m,1}([y, x]) = [r_{m,1}(y), 0] = 0`, so naturality of `\varepsilon : Y \wedge X \to S^0` against `S^0`'s identity restriction forces `\varepsilon_m([y, x]) = 0` at every stage `m`; hence `\varepsilon = 0` and `X \cong 0`.
- If `\eta_1(1) \neq 0`, naturality of `\eta` (`r_{m,1}(\eta_m(1)) = \eta_1(1) \neq 0`) forces `\eta_m(1) = [x_m, y_m] \neq 0` at every stage `m = 1..n` with `r_{m,m-1}(x_m) = x_{m-1}` and `r_{m,m-1}(y_m) = y_{m-1}`. Thus `i_m(1) = x_m` and `r_m(x) = \varepsilon_m([y_m, x])` define natural pointed maps `i : S^0 \to X` and `r : X \to S^0` with `i \circ r = \mathrm{id}_X`. By naturality with `S^0`'s identity restriction, `(r \circ i)_m(1)` is constant across all `m = 1..n`: if `(r \circ i)_1(1) = 0`, then `X \cong 0`; if `(r \circ i)_1(1) = 1`, then `r \circ i = \mathrm{id}_{S^0}` and `X \cong S^0`. ∎

*Machine verification (`examples/run.mjs` [W-0006]):* Exhaustive enumeration of all `(A, B, \eta, \varepsilon)` pairs in `\mathrm{Set}_*` (cap 4, 4 objects) and `\mathcal{S}_{2,*}` (cap 3, 16 isomorphism classes) confirms that **only `0` and `S⁰`** are dualizable under `\wedge`.

### 5.3 Tier 2 — Stable fibres (`\mathrm{Sp}` and `\mathrm{Sp}(\mathbf{H}/X)`) and the `OP-22` collision

Along `pistol`'s two-step modal ladder `\mathrm{Spc} \to \mathrm{Spc}_* \to \mathrm{Sp}` (`W-0012` → `W-0013`), nontrivial dualizability enters **only upon stabilization** — passing from `\mathrm{Spc}_*` to `\mathrm{Sp}` (where `\Sigma` is inverted; for the general definition of dualizable objects in symmetric monoidal categories / `\infty`-categories see Groth, *A Short Course on `\infty`-Categories*, Def. 4.24 and May, *Picard groups, Grothendieck rings, and Burnside rings of categories*, *Adv. Math.* 163 (2001), 1–16, Def. 2.3; in `\mathrm{Sp}`, the dualizable objects are precisely the compact/finite spectra `\mathrm{Sp}^\omega` — i.e., wedge summands of finite CW spectra — by Spanier–Whitehead duality, Dold–Puppe 1980, Lewis–May–Steinberger 1986 Ch. III §1, and May *Adv. Math.* 163 (2001), Example 2.5(i)) or, fibrewise over a base space `B`, to parametrized spectra `\mathrm{Sp}(\mathrm{Spc}/B) \simeq \mathrm{Fun}(B^{\mathrm{op}}, \mathrm{Sp})` (where an object is dualizable iff every fibre `X_b \in \mathrm{Sp}` is a dualizable spectrum, Ando–Blumberg–Gepner, *Geom. Topol.* 22(7), 2018, `doi:10.2140/gt.2018.22.3761`, Lemma 4.2 — and analogously in linear fibres `\mathrm{FinVect}_k` over a general base `\mathbf{H}` in `W-0019`'s architecture).

*Scope note on `0`-semiadditivity (`W-0018`):* Between `\mathrm{Spc}_*` and `\mathrm{Sp}` on the ambidexterity ladder sits the `0`-semiadditive category `\mathrm{CMon}(\mathrm{Spc})` (commutative `E_\infty`-monoids / finite biproducts without additive inverses). In any `0`-semiadditive symmetric monoidal category, every finite biproduct `1^{\oplus r}` of the monoidal unit is already self-dual (`\eta(1) = \sum_{i=1}^r e_i \otimes e_i`, `\varepsilon(e_i \otimes e_j) = \delta_{ij}`) *without* inverting `\Sigma` (`A2`). However, that yields only trivial diagonal copies of the unit (and still fails Pillars 0–2 completely), whereas obtaining nontrivial geometric/homotopical duals along `W-0012` → `W-0013` requires full stabilization `\mathrm{Sp}`.

This sharpens the exact interaction with `OP-22` ("irreversible becoming vs. `A2`"):
1. **Direct collision at the `W-0012 → W-0013` entry gate:** Reaching nontrivial dualizability along `pistol`'s `Spc → Spc_* → Sp` ladder requires imposing `A2` (invertible suspension `\Sigma \simeq \Omega^{-1}`, `W-0013`). That is *literally* the time-reversibility axiom `OP-22` flags as erasing irreversibility and measurement. Consequently, Step 3 of `W-0006` cannot be invoked at `Spc` or `Spc_*`, and invoking it in `Sp` lands squarely inside `OP-22`'s reversibility wall (while stopping at `0`-semiadditive `\mathrm{CMon}(\mathrm{Spc})` gives only self-dual finite biproducts `1^{\oplus r}` with no lattice/root structure).
2. **Distinction to keep sharp (not conflated):** *Inside* a compact closed / rigid category such as `\mathrm{Sp}^\omega` or `\mathrm{FinVect}_k`, dualizability itself forces an involutive contravariant equivalence `(-)^* : \mathcal{C}^{\mathrm{op}} \xrightarrow{\sim} \mathcal{C}` (`A \simeq A^{**}`), **not** invertibility of individual morphisms — projections, cokernels, and traces remain non-invertible. The `OP-22` obstruction comes from the *stabilization step* (`\Sigma` invertible) needed to reach nontrivial dualizability from `(\mathrm{Spc}_*, \wedge)`, not from dualizability making morphisms invertible.

---

## 6. Disposal verdict and narrowing of `OP-16`

Every leg of `W-0006`'s bridge fails under attack:

| Component of `W-0006` | Status after Workstream 2 | Concrete obstruction |
|---|---|---|
| Step 1 (`[A, A] ≅ A* ⊗ A` for dualizable `A`) | True standard fact (Kelly–Laplaza 1980), **but does not bridge to `E₈ ⊕ E₈`** | Rank `64 \neq 16` for `E₈`; completely dimension-blind (`\forall r \ge 0`) |
| Step 2 (`⊕`-shadow via hyperbolicization `A ⊕ A*`) | **Refuted** (Proposition 1) | Signature `(8, 8)` (signature / Witt class `0`, Witt index `8`), isotropic summands, explicit `GL₁₆(ℤ)` isometry `H(E₈) ≅ U^{⊕8}` forgets `E₈` |
| Necessity of `A ⊕ A` at `d = 16` | **Refuted** (Proposition 2 & `GL₁₈(ℤ)` isometry) | `D₁₆⁺` is indecomposable (connected 480-root `D₁₆` graph, no rank-8 unimodular sublattice), isospectral (`E₄²`), heterotic-consistent, and `E₈ ⊕ E₈ ⊕ U ≅ D₁₆⁺ ⊕ U` |
| Selection of `d = 16` over `d = 8, 24, 32` | **Refuted** (mass formula + King 2003) | `d = 8` indecomposable; `d = 24` has rootless `\Lambda_{24}`; `d = 32` has `> 1.16 \times 10^9` classes (`> 10^7` rootless); `16` comes externally from `26 - 10` anomaly cancellation |
| Step 3 (regime claim at the linear turn) | **Located, and collides with `OP-22`** (Proposition 3, Theorem 4) | Dualizability is trivial in Cartesian base (`*` only) and in `\mathrm{Spc}_*` (`0, S⁰` only); entering `\mathrm{Sp}` requires `A2` (reversible `\Sigma`), activating `OP-22` |

**Action taken:**
- **`W-0006` is disposed (`Status: disposed`)** with its refutation preserved as an archival lesson (matching `W-0020`'s pattern).
- **`OP-16` ("the room for two") is narrowed:** The "copy beside a co-copy via hyperbolicization" typing is closed. What remains of `OP-16` (if anything is kept open) cannot ask for a necessity proof of `E₈ ⊕ E₈` over `D₁₆⁺`, cannot rely on hyperbolicization, and must either explain `d = 16` and the `E₈ ⊕ E₈` / `D₁₆⁺` pair from an external anomaly/modular-invariance constraint (rather than dualizability alone) or retire `OP-16` altogether in favor of `OP-17` / `OP-21` / `OP-22`.

---

## 7. Evidence, scoped

- **Claim:** `W-0006`'s linear bridge (`[A, A] ≅ A* ⊗ A` → hyperbolicization `A ⊕ A*` → `E₈ ⊕ E₈` at the linear turn) fails on signature/forgetfulness, `D₁₆⁺` necessity, `d = 8..32` dimension-blindness, and base/fibre dualizability vs. `OP-22`; `W-0006` is disposed.
- **Ambient setting and hypotheses:** Unimodular symmetric bilinear forms over `ℤ` (Props. 1–2); indefinite even unimodular lattices of signature `(17, 1)` (Sec. 3.2); Smith–Minkowski–Siegel mass formula for positive-definite even unimodular lattices of rank `8k` (Sec. 4); arbitrary Cartesian monoidal categories (Prop. 3); `\mathrm{Ho}(\mathrm{Spc}_*)`, `\mathrm{Set}_*`, and `\mathcal{S}_{n,*}` under `\wedge` (Thm. 4); `\mathrm{Sp}` and `\mathrm{Sp}(\mathbf{H}/X)` (Sec. 5.3).
- **Conclusion:** Step 2 produces `U^{⊕8}` of signature `(8, 8)` (signature / Witt class `0`, Witt index `8`) rather than `E₈ ⊥ E₈`; `D₁₆⁺` refutes doubling necessity in `d = 16` and merges with `E₈ ⊕ E₈` in `II_{17,1}`; neither compact closure nor hyperbolicization selects `d = 16` over `d = 8, 24, 32`; nontrivial dualizability is absent in Cartesian bases and in `(\mathrm{Spc}_*, \wedge)` and along `pistol`'s `Spc → Spc_* → Sp` ladder enters only with stabilization (`\mathrm{Sp}`), triggering `OP-22` (while intermediate `0`-semiadditive `\mathrm{CMon}(\mathrm{Spc})` gives only self-dual finite biproducts `1^{\oplus r}`).
- **Depends on:** Kelly–Laplaza, *JPAA* 19 (1980), 193–213 (`doi:10.1016/0022-4049(80)90101-2`); Witt, *Abh. Math. Sem. Univ. Hamburg* 14 (1941), 323–337 (`doi:10.1007/BF02940750`); Serre, *A Course in Arithmetic* (GTM 7, 1973), Ch. V §2.2; Nikulin, *Math. USSR Izv.* 14 (1980) [Russian 1979], Thm. 1.1.1; Gross–Harvey–Martinec–Rohm, *Phys. Rev. Lett.* 54 (1985), 502–505 (`doi:10.1103/PhysRevLett.54.502`) and *Nucl. Phys. B* 256 (1985), 253–284 (`doi:10.1016/0550-3213(85)90394-3`); Narain–Sarmadi–Witten, *Nucl. Phys. B* 279 (1987), 369–379; Ginsparg, *Phys. Rev. D* 35 (1987), 648–654 (`doi:10.1103/PhysRevD.35.648`); King, *Math. Comp.* 72(242) (2003), 839–863 (`doi:10.1090/S0025-5718-02-01455-2`, [arXiv:math/0012231](https://arxiv.org/html/math/0012231v3)); Groth, *A Short Course on `\infty`-Categories*, Def. 4.24; May, *Picard groups, Grothendieck rings, and Burnside rings of categories*, *Adv. Math.* 163 (2001), 1–16, Def. 2.3 & Example 2.5(i); Dold–Puppe (1980); Lewis–May–Steinberger (1986), Ch. III §1; Ando–Blumberg–Gepner, *Geom. Topol.* 22(7) (2018), 3761–3825 (`doi:10.2140/gt.2018.22.3761`), Lemma 4.2.
- **Evidence, with scope:** Self-contained proofs of Propositions 1–3 and Theorem 4 above; 7 exact `BigInt` and exhaustive finite checks in `examples/src/linear-bridge.mjs` wired under `[W-0006]` in `examples/run.mjs` (Gram matrices, Sylvester signatures, explicit `GL₁₆(ℤ)` isometry `H(E₈) ≅ U^{⊕8}`, root-graph connected components `[240, 240]` vs. `[480]`, norm-4 count `61920`, explicit `GL₁₈(ℤ)` isometry `E₈ ⊕ E₈ ⊕ U ≅ D₁₆⁺ ⊕ U`, exact Smith–Minkowski–Siegel mass at `d = 8, 16, 32`, exhaustive dualizability in `\mathcal{S}_2`, `\mathrm{Set}_*`, and `\mathcal{S}_{2,*}`, plus mutation-rejection checks); primary-source verification of all cited results; authorship-blind red-leg audit and repair (`reviews/ws2-linear-bridge-red-leg.md`).
- **Additional bridge or choice:** None needed for the refutation. Any future resurrection of `OP-16` would need a genuinely different typing (neither hyperbolicization nor bare dualizability) that explains why `d = 16` and why both `E₈ ⊕ E₈` and `D₁₆⁺` appear.
- **What this does not establish:** Does not refute `W-0003`'s historical observation that `d = 16` admits `E₈ ⊕ E₈` alongside `D₁₆⁺`, does not refute Kelly–Laplaza's compact-closure isomorphism `[A, B] ≅ A* ⊗ B` inside rigid categories, and does not dispose of `OP-17` (the ternary / triality sharpening) or `W-0019` (base/fibre ontology split).
- **Best current counterexample attempt:** Could one rescue Step 2 by replacing the evaluation pairing on `A ⊕ A*` with the *direct sum* of `b_A` and `b_A^{-1}` (`b_A \perp b_A^{-1}`)? That requires *already* fixing a definite inner product `b_A` (rather than obtaining the pairing from evaluation/duality), still gives `A ⊥ A` for *every* unimodular lattice of *every* rank (`d = 8, 16, 24, 32, \dots`), and still fails to exclude `D₁₆⁺` or explain `d = 16`. Could one rescue Step 3 by working in a non-Cartesian, non-pointed linear category (like `\mathrm{FinVect}_k` or `\mathrm{Hilb}_{\mathrm{fd}}`) directly without passing through `\mathrm{Sp}`? That drops the modal-ladder derivation of the linear turn (`W-0012` → `W-0013`) and still leaves Steps 1–2 and Attacks 1–2 intact.
