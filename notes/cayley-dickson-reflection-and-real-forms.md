# Cayley–Dickson \(\mathbb{Z}_2\)-Reflection and the \(E_{6(6)} \leftrightarrow E_{6(-26)}\) Real-Form Bridge (`OP-12`, Track 2B)

- **Status:** Track 2B follow-on note on `OP-12` (companion to `notes/one-summit-cone-and-updating.md` / `W-0040` and `notes/mixed-state-branes-and-attractors.md` / `W-0041`; tracked in [Issue #27](https://github.com/dm0-tech/pistol/issues/27))
- **Wiki anchor:** `W-0042` (`wiki/entries/w-0042-cayley-dickson-z2-reflection-and-e6-real-forms.md`)
- **Executable ledger:** `examples/src/cayley-dickson-reflection.mjs` (4 exact-`ℚ` checks wired as `[W-0042]` in `examples/run.mjs`)
- **Date:** December 13, 2026

## 1. The Question Raised by Track 2 (`W-0041`)

Track 2 (`W-0041`, §6) closed the mixed-state \(\det(X) > 0\) half of `OP-12` at the level of 5D \(\mathcal{N} = 2\) octonionic magical supergravity (\(G = E_{6(-26)}\), \(H = F_{4(-52)}\), scalar manifold \(E_{6(-26)}/F_{4(-52)}\) of dimension \(26\)) while isolating a hard obstruction at the M-theory boundary:

- Compact toroidal reduction of 11D supergravity / M-theory on \(T^6\) yields 5D \(\mathcal{N} = 8\) supergravity with **split** duality group \(E_{6(6)}\) on the split exceptional Jordan algebra \(\mathfrak{h}_3(\mathbb{O}_s)\) and maximal compact subgroup \(\mathrm{USp}(8) = \mathrm{Sp}(4)\) of dimension \(36\).
- Because \(\dim F_{4(-52)} = 52 > 36 = \dim \mathrm{USp}(8)\), compact \(F_{4(-52)}\) cannot embed in \(\mathrm{USp}(8)\), and therefore \(E_{6(-26)}\) cannot embed as a real Lie subgroup of \(E_{6(6)}\). Equivalently, 5D octonionic magical \(\mathcal{N} = 2\) supergravity is **not** a consistent field truncation of 5D \(\mathcal{N} = 8\) supergravity (Borsten, Duff & Lévay 2012, §4.1; Günaydin & Kidambi 2024, §5 & §13).

That negative result raises the exact structural follow-up addressed in this note: **outside field truncation, what exact algebraic device maps the split \(\mathcal{N} = 8\) structure \((\mathfrak{h}_3(\mathbb{O}_s), \mathfrak{e}_{6(6)})\) onto Pistol's compact \(\mathcal{N} = 2\) magical structure \((\mathfrak{h}_3(\mathbb{O}), \mathfrak{e}_{6(-26)})\), and what does it do to every Track 1–2 (`W-0040`, `W-0041`) observable?**

The answer is the **Cayley–Dickson \(\mathbb{Z}_2\)-reflection** \(\gamma: \mathbb{H} \oplus \ell\mathbb{H} \mapsto \mathbb{H} \oplus (-\ell\mathbb{H})\) together with its **Weyl–Berger real-form twist** \(\mathcal{W}\) inside \(\mathfrak{e}_6(\mathbb{C})\) (Yokota 1990, Thm. 3.5.8; Yokota 2009). Over exact \(\mathbb{Q}\), the entire bridge reduces to four theorems and three standing false controls.

---

## 2. Theorem 1 — Exact \(\mathbb{Z}_2\)-Grading of \(\mathfrak{h}_3(\mathbb{O})\), \(\mathfrak{h}_3(\mathbb{O}_s)\), \(\mathfrak{e}_{6(-26)}\), and \(\mathfrak{e}_{6(6)}\)

### 2.1 Unified Cayley–Dickson parameterization matching Pistol's Fano basis

In the exact Fano-plane convention of `examples/src/octonions.mjs` (`FANO = [[1,2,3],[1,4,5],[1,7,6],[2,4,6],[2,5,7],[3,4,7],[3,6,5]]`), the basis \(\{e_0, e_1, e_2, e_3\}\) spans the associative quaternion subalgebra \(\mathbb{H}\) and \(\{e_4, e_5, e_6, e_7\} = \mathbb{H}\,e_4\) spans its orthogonal complement (with \((0, b) = (b, 0) \cdot_\varepsilon (0, 1) = b\,e_4\)). Every product among all \(8 \times 8 = 64\) basis pairs agrees **identically** with the parametric Cayley–Dickson doubling on \(\mathbb{H} \oplus \mathbb{H}\):
\[
(a, b) \cdot_\varepsilon (c, d) \;=\; \bigl(ac + \varepsilon\,\bar d b,\; d a + b \bar c\bigr),
\qquad
\overline{(a, b)} \;=\; (\bar a, -b),
\qquad
N_\varepsilon(a, b) \;=\; |a|^2 - \varepsilon |b|^2,
\]
with \(\varepsilon = -1\) giving the division octonions \(\mathbb{O}\) and \(\varepsilon = +1\) giving the split octonions \(\mathbb{O}_s\) (verified across all 64 basis pairs in `[W-0042]` Check 1).

Define the **Cayley–Dickson \(\mathbb{Z}_2\)-involution**
\[
\gamma(a, b) \;:=\; (a, -b) \qquad (a, b \in \mathbb{H}),
\]
and extend \(\gamma\) entrywise to the 27-dimensional Jordan algebras \(\mathfrak{h}_3(\mathbb{O})\) and \(\mathfrak{h}_3(\mathbb{O}_s)\): \(\gamma(a_1, a_2, a_3; x_1, x_2, x_3) = (a_1, a_2, a_3; \gamma(x_1), \gamma(x_2), \gamma(x_3))\).

### 2.2 Statement and proof

**Theorem 1 (Exact \(\mathbb{Z}_2\)-grading and identical 38-dimensional even subalgebra).**
1. On both \(\mathfrak{h}_3(\mathbb{O})\) (\(\varepsilon = -1\)) and \(\mathfrak{h}_3(\mathbb{O}_s)\) (\(\varepsilon = +1\)), \(\gamma\) is an involutive Jordan automorphism preserving \(\mathrm{Tr}\), Jordan multiplication \(\circ\), the Freudenthal adjoint \(X^\#\), and the cubic determinant \(\det\). Its \(\pm 1\) eigenspace decomposition is
   \[
   \mathfrak{h}_3(\mathbb{O}) \;=\; \mathfrak{J}_0 \oplus \mathfrak{J}_1,
   \qquad
   \mathfrak{h}_3(\mathbb{O}_s) \;=\; \mathfrak{J}_0 \oplus \mathfrak{J}_1^s,
   \qquad
   \mathbf{27} \;=\; \mathbf{15}_+ \oplus \mathbf{12}_-,
   \]
   where the \(+1\) eigenspace \(\mathfrak{J}_0 = \mathfrak{h}_3(\mathbb{H})\) (dimension \(15\)) is **identical** in both algebras and the \(-1\) eigenspace \(\mathfrak{J}_1 \cong \mathfrak{J}_1^s \cong (\mathbf{6}, \mathbf{2})\) (dimension \(12\)) consists of the three off-diagonal \(\ell\mathbb{H}\) slots.
2. Conjugation \(\mathrm{Ad}_\gamma(M) := \gamma M \gamma\) splits both 78-dimensional reduced structure Lie algebras \(\mathfrak{e}_{6(-26)} = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O})) \oplus L_{\mathfrak{h}_3(\mathbb{O})_{\mathrm{tr}=0}}\) and \(\mathfrak{e}_{6(6)} = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}_s)) \oplus L_{\mathfrak{h}_3(\mathbb{O}_s)_{\mathrm{tr}=0}}\) into exact \(\mathbb{Z}_2\)-graded Lie algebras
   \[
   \mathfrak{e}_{6(-26)} \;=\; \mathfrak{g}_0 \oplus \mathfrak{g}_1,
   \qquad
   \mathfrak{e}_{6(6)} \;=\; \mathfrak{g}_0 \oplus \mathfrak{g}_1^s,
   \qquad
   \mathbf{78} \;=\; \mathbf{38}_+ \oplus \mathbf{40}_-,
   \]
   with refined Cartan-aligned block dimensions
   \[
   \mathfrak{g}_0 \;=\; \underbrace{\mathrm{Der}_0}_{24} \;\oplus\; \underbrace{L_0}_{14},
   \qquad
   \mathfrak{g}_1 \;=\; \underbrace{\mathrm{Der}_1}_{28} \;\oplus\; \underbrace{L_1}_{12}.
   \]
3. **Literal subspace identity in \(\mathfrak{gl}(27, \mathbb{Q})\):** In the standard graded coordinate basis of \(\mathbb{R}^{27} = \mathbb{R}^{15}_+ \oplus \mathbb{R}^{12}_-\), \(\mathrm{Der}_0(\mathbb{O}) = \mathrm{Der}_0(\mathbb{O}_s)\) (24-dim) and \(L_0(\mathbb{O}) = L_0(\mathbb{O}_s)\) (14-dim) are **literally the exact same matrix subspaces** of \(\mathfrak{gl}(27, \mathbb{Q})\). Their direct sum \(\mathfrak{g}_0\) splits into two commuting simple ideals
   \[
   \mathfrak{g}_0 \;=\; \mathfrak{su}^*(6) \;\oplus\; \mathfrak{su}(2),
   \qquad
   38 \;=\; 35 + 3,
   \]
   where \(\mathfrak{su}(2) = \ker(\mathrm{res}_{\mathfrak{J}_0} : \mathfrak{g}_0 \to \mathfrak{gl}(\mathfrak{J}_0))\) is compact with trace-form inertia \((0, 3)\) and its centralizer in \(\mathfrak{g}_0\) is \(\mathfrak{su}^*(6) \cong \mathfrak{str}_0(\mathfrak{h}_3(\mathbb{H}))\) with trace-form inertia \((14, 21)\) (matching Yokota 1990, Thm. 3.5.8: \((E_{6(-26)})^\gamma \cong (\mathrm{Sp}(1) \times \mathrm{SU}^*(6))/\mathbb{Z}_2 \cong (E_{6(6)})^\gamma\)).

*Proof sketch.* Because \(\gamma(a, b) = (a, -b)\) satisfies \(\gamma((a,b)\cdot_\varepsilon(c,d)) = (ac + \varepsilon\bar d b, -da - b\bar c) = (a,-b)\cdot_\varepsilon(c,-d)\) and commutes with conjugation, \(\gamma\) is an algebra involution of both \(\mathbb{O}\) and \(\mathbb{O}_s\), hence an entrywise Jordan automorphism of \(\mathfrak{h}_3(\mathbb{O})\) and \(\mathfrak{h}_3(\mathbb{O}_s)\). Crucially, multiplying any \(\gamma\)-even element \((a, 0)\) by either an even element \((c, 0)\) or an odd element \((0, d)\) produces \((ac, 0)\) or \((0, da)\) — **never** invoking the \(\varepsilon\bar d b\) term. Therefore every \(L_{Y_0}\) (\(Y_0 \in \mathfrak{J}_0^{\mathrm{tr}=0}\)) has identical matrix entries for \(\varepsilon = -1\) and \(\varepsilon = +1\), and every commutator \([L_{A_0}, L_{B_0}]\) is identical. Even derivations generated by \([L_{A_1}, L_{B_1}]\) scale uniformly by \(\varepsilon = \pm 1\) on **both** \(\mathfrak{J}_0\) (one even–odd product followed by one odd–odd product) **and** \(\mathfrak{J}_1\) (one odd–odd product followed by one even–odd product), leaving the linear span \(\mathrm{Der}_0 \subset \mathfrak{gl}(27, \mathbb{Q})\) **strictly invariant**. Verified exhaustively over exact \(\mathbb{Q}\) (including full graded Lie closure, Leibniz derivation rule, infinitesimal \(\det\)-invariance, and derived-algebra non-abelianity ruling out \(\mathfrak{u}(1)^3\)) in `[W-0042]` Check 1. \(\square\)

---

## 3. Theorem 2 — Exact Weyl–Berger Reflection \(\mathcal{W}\) and the \((28, 12) \leftrightarrow (12, 28)\) Compactness Swap

Write every \(27 \times 27\) operator \(M \in \mathrm{End}(\mathbb{R}^{15}_+ \oplus \mathbb{R}^{12}_-)\) in \(\gamma\)-graded \(2 \times 2\) block form
\[
M \;=\; \begin{pmatrix} A & B \\ C & D \end{pmatrix},
\qquad
A \in \mathrm{End}(\mathfrak{J}_0),\;\;
B : \mathfrak{J}_1 \to \mathfrak{J}_0,\;\;
C : \mathfrak{J}_0 \to \mathfrak{J}_1,\;\;
D \in \mathrm{End}(\mathfrak{J}_1).
\]
Then \(\mathfrak{g}_0\) consists of block-diagonal matrices (\(B = C = 0\)) and \(\mathfrak{g}_1\) consists of block-off-diagonal matrices (\(A = D = 0\)).

Let \(T_\gamma := \mathrm{diag}(I_{15}, i I_{12}) \in \mathrm{GL}(27, \mathbb{C})\) be the **Cayley–Dickson Wick operator** acting as \(+1\) on \(\mathfrak{J}_0\) and \(+i\) on \(\mathfrak{J}_1\) (equivalently \(\ell \mapsto i\ell\) in \(\mathbb{O} \otimes_{\mathbb{R}} \mathbb{C}\)), and define the **purely rational Weyl–Berger reflection** \(\mathcal{W} : \mathfrak{gl}(27, \mathbb{Q}) \to \mathfrak{gl}(27, \mathbb{Q})\) by
\[
\mathcal{W}\!\begin{pmatrix} A & B \\ C & D \end{pmatrix}
\;:=\;
\begin{pmatrix} A & -B \\ C & D \end{pmatrix}.
\]

**Theorem 2 (Exact Weyl–Berger real-form reflection and Cartan-signature swap).**
1. **Complexified cubic isomorphism:** For all \(X \in \mathfrak{h}_3(\mathbb{O}_s)\),
   \[
   \det_{\mathbb{O}}\bigl(T_\gamma(X)\bigr) \;=\; \det_{\mathbb{O}_s}(X)
   \]
   identically over \(\mathbb{Q}[i]\), because \(T_\gamma\) multiplies odd norms by \(i^2 = -1\) and every nonzero odd contribution to \(2\mathrm{Re}(x_1 x_2 x_3)\) has exactly two odd factors (\(i^2 = -1\)).
2. **Exact rational bijection & \(\mathbb{Z}_2\)-twisted bracket:** On \(\mathfrak{g}_0 \oplus \mathfrak{g}_1\), \(\mathcal{W}(M_0 + M_1) = M_0 + i\,T_\gamma^{-1} M_1 T_\gamma\) maps \(\mathfrak{e}_{6(-26)}\) **bijectively** onto \(\mathfrak{e}_{6(6)}\) over exact \(\mathbb{Q}\), with exact block correspondences \(\mathcal{W}(\mathrm{Der}_1(\mathbb{O})) = \mathrm{Der}_1(\mathbb{O}_s)\) and \(\mathcal{W}(L_1(\mathbb{O})) = L_1(\mathbb{O}_s)\) (in fact \(\mathcal{W}(L_{Y_1}^{(\mathbb{O})}) = L_{Y_1}^{(\mathbb{O}_s)}\) entry-for-entry). For all \(X_0, Y_0 \in \mathfrak{g}_0\) and \(X_1, Y_1 \in \mathfrak{g}_1\),
   \[
   [\mathcal{W}(X_0), \mathcal{W}(Y_0)] = \mathcal{W}([X_0, Y_0]), \quad
   [\mathcal{W}(X_0), \mathcal{W}(Y_1)] = \mathcal{W}([X_0, Y_1]), \quad
   [\mathcal{W}(X_1), \mathcal{W}(Y_1)] = -\,\mathcal{W}([X_1, Y_1]).
   \]
3. **Exact trace-form flip and \((28, 12) \leftrightarrow (12, 28)\) compactness swap:** Under the invariant trace form \(\kappa(M, N) = \mathrm{Tr}_{27}(M N)\) (a positive multiple of the Killing form on simple \(\mathfrak{e}_6\)),
   \[
   \kappa\bigl(\mathcal{W}(M_0), \mathcal{W}(N_0)\bigr) \;=\; +\,\kappa(M_0, N_0),
   \qquad
   \kappa\bigl(\mathcal{W}(M_1), \mathcal{W}(N_1)\bigr) \;=\; -\,\kappa(M_1, N_1),
   \]
   because \(\begin{pmatrix} 0 & -B \\ C & 0 \end{pmatrix}^2 = \begin{pmatrix} -BC & 0 \\ 0 & -CB \end{pmatrix} = -\begin{pmatrix} 0 & B \\ C & 0 \end{pmatrix}^2\). Exact rational \(LDL^T\) congruence yields the four-block inertia table:

| Graded block | \(\mathrm{USp}(6)\times\mathrm{USp}(2)\) irrep | Dim | \(\gamma\) | Inertia in \(\mathfrak{e}_{6(-26)}\) `(noncompact, compact)` | Inertia in \(\mathfrak{e}_{6(6)}\) `(noncompact, compact)` | Role swap under \(\mathcal{W}\) |
| --- | --- | ---: | ---: | --- | --- | --- |
| \(\mathrm{Der}_0\) | \((\mathbf{21},\mathbf{1}) \oplus (\mathbf{1},\mathbf{3})\) | 24 | \(+1\) | `(0, 24)` compact | `(0, 24)` compact | Shared compact \(\mathfrak{usp}(6)\oplus\mathfrak{usp}(2)\) |
| \(L_0\) | \((\mathbf{14},\mathbf{1})\) | 14 | \(+1\) | `(14, 0)` noncompact | `(14, 0)` noncompact | Shared noncompact \(\mathfrak{su}^*(6)/\mathfrak{usp}(6)\) scalars |
| \(\mathrm{Der}_1\) | \((\mathbf{14}',\mathbf{2})\) | 28 | \(-1\) | `(0, 28)` **compact** | `(28, 0)` **noncompact** | Compact \(\mathfrak{f}_4\) \(\longleftrightarrow\) \(\mathcal{N}=8\) scalar coset \(\mathfrak{p}_6\) |
| \(L_1\) | \((\mathbf{6},\mathbf{2})\) | 12 | \(-1\) | `(12, 0)` **noncompact** | `(0, 12)` **compact** | \(\mathcal{N}=2\) scalar coset \(\longleftrightarrow\) compact \(\mathfrak{usp}(8)\) |
| **Total \(\mathfrak{e}_6\)** | \(\mathbf{78}\) | **78** | — | **`(26, 52)` (sig \(-26\))** | **`(42, 36)` (sig \(+6\))** | Signature shift \(-2(28 - 12) = -32\) |

4. **Cartan involution relation and dimension obstruction:** Writing \(\theta_{-26}\) for the Cartan involution of \(\mathfrak{e}_{6(-26)}\) (fixing \(\mathrm{Der} = \mathfrak{f}_{4(-52)}\) and negating \(L_{\mathfrak{J}_{\mathrm{tr}=0}}\)), the transferred involution \(\theta_6 := \mathcal{W} \circ (\gamma \circ \theta_{-26}) \circ \mathcal{W}^{-1}\) is the exact Cartan involution of \(\mathfrak{e}_{6(6)}\):
   - Its \(+1\) eigenspace \(\mathfrak{k}_6 = \mathrm{Der}_0 \oplus L_1^s \cong \mathfrak{usp}(8)\) closes as a 36-dimensional compact Lie subalgebra with trace-form inertia `(0, 36)`.
   - Its \(-1\) eigenspace \(\mathfrak{p}_6 = L_0 \oplus \mathrm{Der}_1^s\) is the 42-dimensional noncompact scalar tangent space of 5D \(\mathcal{N} = 8\) supergravity with inertia `(42, 0)`.
   - Meanwhile, \(\mathrm{Der}(\mathfrak{h}_3(\mathbb{O}_s)) = \mathrm{Der}_0 \oplus \mathrm{Der}_1^s \cong \mathfrak{f}_{4(4)}\) has inertia `(28, 24)` (signature \(+4\)), matching `W-0041` Theorem 1.
   - Because every compact subalgebra of \(\mathfrak{e}_{6(6)}\) conjugates into maximal compact \(\mathfrak{usp}(8)\) (dim \(36\)) while \(\dim \mathfrak{f}_{4(-52)} = 52 > 36\), **no real Lie-subalgebra embedding** \(\mathfrak{e}_{6(-26)} \hookrightarrow \mathfrak{e}_{6(6)}\) exists; \(\mathcal{W}\) is strictly a \(\mathbb{Z}_2\)-graded real-form reflection inside \(\mathfrak{e}_6(\mathbb{C})\) (cf. Günaydin 2021, §3, Eqs. (3.1)–(3.15); Chiodaroli, Günaydin, Johansson & Roiban 2024, §7).

Verified exhaustively over exact \(\mathbb{Q}\) (all \(78 \times 78\) graded bracket pairs and mutation controls) and \(\mathbb{Q}[i]\) (Jordan multiplication isomorphism, cubic determinant, and direct \(M_0 + i T_\gamma^{-1} M_1 T_\gamma\) verification) in `[W-0042]` Check 2. \(\square\)

---

## 4. Theorem 3 — Exact Action of \(\gamma\) and \(\mathcal{W}\) on `OP-12` (`W-0041`) Track 2 Observables

Mapping \(\gamma\) and \(\mathcal{W}\) directly onto Track 2 (`W-0041`) shows with surgical precision which physical structures are **shared** by 5D \(\mathcal{N} = 8\) and 5D octonionic magical \(\mathcal{N} = 2\), and which flip sign **exclusively** on the 12-dimensional \(\gamma\)-odd sector \(\mathfrak{J}_1 \cong (\mathbf{6}, \mathbf{2})\):

**Theorem 3 (Graded dictionary across Track 2 / `W-0041` observables).**
1. **Shared \(\gamma\)-even spine (\(\mathfrak{J}_0 = \mathfrak{h}_3(\mathbb{H})\), dim \(15\)):** Restricting to \(\gamma\)-fixed points \(\mathfrak{J}_0 = \mathfrak{h}_3(\mathbb{H})\) recovers the **quaternionic magical 5D \(\mathcal{N} = 2\) theory** (`G = SU*(6)`, `H = USp(6)`, scalar manifold `SU*(6)/USp(6)` of dim \(14\)), which **is** a consistent truncation of **both** 5D \(\mathcal{N} = 8\) supergravity (via the `USp(6) × USp(2) ⊂ USp(8)` embedding) and 5D octonionic magical \(\mathcal{N} = 2\) supergravity. On \(\mathfrak{J}_0^+\), every Track 1–2 theorem (`X^# = 0` = 6D `3-ψ`'s rule, Peirce–Schur rest mass, positive GST metric, unique Jordan–Lüders whitening attractor `h_* = det(Q)^{1/3} Q^{-1}`, and the Peirce Second Law) holds **identically** in both parent theories.
2. **Exact GST kinetic metric flip on \(\mathfrak{J}_1\):** At every nontrivial \(\gamma\)-even interior modulus \(h \in \mathfrak{h}_3(\mathbb{H})^+\), the scaled GST metric \(a_h(X, Y) = \frac{1}{3}\mathrm{Tr}(X, P(h^{-1}) Y)\) is strictly block-diagonal across \(\mathfrak{J}_0 \oplus \mathfrak{J}_1\), **identical** and positive-definite (`(15, 0)`) on \(\mathfrak{J}_0\) in both \(\mathfrak{h}_3(\mathbb{O})\) and \(\mathfrak{h}_3(\mathbb{O}_s)\), and **exact negative of each other** on \(\mathfrak{J}_1\):
   \[
   a_h^{(\mathbb{O}_s)}\big|_{\mathfrak{J}_1} \;=\; -\,a_h^{(\mathbb{O})}\big|_{\mathfrak{J}_1},
   \]
   producing the exact `(15, 0) + (12, 0) = (27, 0)` vs. `(15, 0) + (0, 12) = (15, 12)` signature contrast found in `W-0041` Theorem 3. (In 5D \(\mathcal{N} = 8\) supergravity, those 12 wrong-sign \(\mathfrak{J}_1\) directions do not become ghosts because \(\mathcal{N} = 8\) couples all 27 vectors with the **positive** \(\mathrm{USp}(8)\)-invariant metric built from the 42 scalars in \(E_{6(6)}/\mathrm{USp}(8)\), not the cubic GST metric of \(\mathfrak{h}_3(\mathbb{O}_s)\).)
3. **Why `W-0041`'s orbit-collapsing element flips between compact rotation and hyperbolic boost:** Take `W-0041` Theorem 1's explicit orbit-collapsing element \(A = E_{12}(e_4) \in \mathfrak{J}_1\) (\(\gamma(A) = -A\)). Under \(\mathcal{W}\),
   \[
   \mathcal{W}\!\bigl(L_A^{(\mathbb{O})}\bigr) \;=\; L_A^{(\mathbb{O}_s)} \;\in\; L_1^s \;\subset\; \mathfrak{usp}(8) \;\subset\; \mathfrak{e}_{6(6)},
   \]
   with exact trace-form identity \(\mathrm{Tr}_{27}(L_A^2) = 3\,(A, A)\) giving:
   - **In \(\mathfrak{e}_{6(6)}\) (`(A, A) = -2`, \(\mathrm{Tr}_{27}(L_A^2) = -6 < 0\)):** \(L_A^{(\mathbb{O}_s)}\) is a **compact \(\mathfrak{usp}(8)\) generator**; its finite exponential \(\exp(2\theta L_A^{(\mathbb{O}_s)}) = P(\cos\theta(e_1+e_2) + \sin\theta\,A + e_3)\) is periodic and rotates \(I \mapsto \mathrm{diag}(-1, -1, 1)\) at \(\theta = \pi/2\), collapsing the two \(\det > 0\) orbits into one connected orbit \(E_{6(6)}/F_{4(4)}\) (Ferrara & Günaydin 1998; 2006).
   - **In \(\mathfrak{e}_{6(-26)}\) (`(A, A) = +2`, \(\mathrm{Tr}_{27}(L_A^2) = +6 > 0\)):** \(L_A^{(\mathbb{O})}\) is a **noncompact scalar-coset boost** in \(L_1 \subset \mathfrak{e}_{6(-26)}/\mathfrak{f}_{4(-52)}\); its finite exponential \(\exp(2 t L_A^{(\mathbb{O})}) = P(\cosh t\,(e_1+e_2) + \sinh t\,A + e_3)\) is a hyperbolic boost (e.g., at \((\cosh t, \sinh t) = (5/4, 3/4)\), \(I \mapsto \mathrm{diag}(17/8, 17/8, 1) + (15/8) E_{12}(e_4)\) with \(\det = 1\) and Sylvester minors \(17/8, 1, 1 > 0\)) that stays **strictly inside** the compact positive cone \(\mathfrak{h}_3(\mathbb{O})^+\) and can never flip eigenvalue signs (Ferrara & Günaydin 2006).
4. **Non-BPS flat moduli & Peirce Second Law grading:** On the \(\gamma\)-even non-BPS charge \(Q_{3b} = \mathrm{diag}(1, -1, -1) \in \mathfrak{J}_0\), the 16-dimensional flat moduli space \(V_{1/2}(e_1) = \ker(L_{e_1} - \tfrac{1}{2}I)\) of `W-0041` Theorem 3 splits evenly under \(\gamma\) as \(16 = 8_+ \oplus 8_-\), where the \(8_+\) even directions generate the quaternionic hyperbolic plane \(\mathbb{H}H^2 = \mathrm{USp}(2, 4)/(\mathrm{USp}(2) \times \mathrm{USp}(4)) \subset \mathbb{O}H^2 = F_{4(-20)}/\mathrm{Spin}(9)\). Likewise, the octonionic Hadamard / Peirce Second Law \(\det(\Phi(X)) \ge \det(X)\) holds identically on \(\mathfrak{J}_0^+\) in both algebras and reverses sign **strictly** when \(\gamma\)-odd perturbations in \(\mathfrak{J}_1^s\) are turned on (e.g., \(X_s = I + E_{12}(e_4)\) has \(\det_{\mathbb{O}}(X_s) = 0\) on the compact cone boundary, whereas \(\det_{\mathbb{O}_s}(X_s) = 2 > 1 = \det(\Phi(X_s))\)).

Verified over exact \(\mathbb{Q}\) (at two Sylvester-certified interior moduli \(h \in \mathfrak{h}_3(\mathbb{H})^+\), including a strongly off-diagonal stress point, plus the \(\gamma\)-even boost mutation control \(L_{E_{12}(e_1)}\)) in `[W-0042]` Check 3. \(\square\)

---

## 5. Theorem 4 — The Cayley–Dickson Reflection Tower and Three Standing False Controls

Applying the **exact same** top-step Cayley–Dickson doubling \(\varepsilon = \pm 1\), \(\gamma\)-involution, and rational Weyl–Berger reflection \(\mathcal{W}\) at every rung \(d \in \{2, 4, 8, 16\}\) proves why \(\mathbb{O}\) is the **unique** real-form fork, and separates \(\gamma\)-reflection cleanly from both spacetime signature flips and Standard Model symmetry breaking.

**Theorem 4 (Cayley–Dickson tower & standing false controls).**
1. **Complete Hurwitz tower (`d = 2, 4, 8`):** (Note: on non-simple subalgebras such as \(\mathfrak{sl}(3,\mathbb{C})\oplus\mathfrak{u}(1)\) and \(\mathfrak{so}(5,5)\oplus\mathfrak{so}(1,1)\), the intrinsic Killing form vanishes on the abelian factor, whereas the invariant trace form \(\mathrm{Tr}_N(MN)\) inherited from simple \(\mathfrak{str}_0\) faithfully records the `(noncompact, compact)` sign of every factor — `(0, 1)` for compact \(\mathfrak{u}(1)\) and `(1, 0)` for noncompact \(\mathfrak{so}(1, 1)\).)

| Rung \(d\) | \(\gamma\)-fixed \(\mathfrak{J}_0\) | Odd \(\mathfrak{J}_1\) | Shared \(\mathfrak{g}_0\) `(pos, neg)` | Division \(\mathfrak{str}_0(\varepsilon = -1)\) `(pos, neg)` | Split \(\mathfrak{str}_0(\varepsilon = +1)\) `(pos, neg)` | Compact dim \(k_{\mathrm{div}}\) vs. \(\dim \mathrm{USp}(8) = 36\) | Embeds in \(E_{6(6)}\)? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| \(d = 2\) (\(\mathbb{C} \leftrightarrow \mathbb{C}_s\)) | \(\mathfrak{h}_3(\mathbb{R})\) (6) | 3 | \(\mathfrak{sl}(3,\mathbb{R})\) `(5, 3)` | \(\mathfrak{sl}(3,\mathbb{C})\) `(8, 8)` | \(\mathfrak{sl}(3,\mathbb{R})^{\oplus 2}\) `(10, 6)` | `8 <= 36` (\(\mathfrak{su}(3)\)) | **Yes** (truncation) |
| \(d = 4\) (\(\mathbb{H} \leftrightarrow \mathbb{H}_s\)) | \(\mathfrak{h}_3(\mathbb{C})\) (9) | 6 | \(\mathfrak{sl}(3,\mathbb{C}) \oplus \mathfrak{u}(1)\) `(8, 9)` | \(\mathfrak{su}^*(6)\) `(14, 21)` | \(\mathfrak{sl}(6,\mathbb{R})\) `(20, 15)` | `21 <= 36` (\(\mathfrak{usp}(6)\)) | **Yes** (truncation) |
| \(d = 8\) (\(\mathbb{O} \leftrightarrow \mathbb{O}_s\)) | \(\mathfrak{h}_3(\mathbb{H})\) (15) | 12 | \(\mathfrak{su}^*(6) \oplus \mathfrak{su}(2)\) `(14, 24)` | \(\mathfrak{e}_{6(-26)}\) `(26, 52)` | \(\mathfrak{e}_{6(6)}\) `(42, 36)` | **`52 > 36`** (\(\mathfrak{f}_{4(-52)}\)) | **No — unique real-form fork** |

   Thus the lower magical \(\mathcal{N} = 2\) theories (\(\mathbb{R}, \mathbb{C}, \mathbb{H}\)) **all** embed directly inside split 5D \(\mathcal{N} = 8\) supergravity as consistent truncations via the explicit subgroup chain built by Theorem 1,
   \[
   \mathrm{SL}(3, \mathbb{R}) \;\subset\; \mathrm{SL}(3, \mathbb{C}) \;\subset\; \mathrm{SU}^*(6) \;\subset\; \bigl(E_{6(6)}\bigr)^\gamma \;\subset\; E_{6(6)},
   \]
   whose compact factors \(\mathrm{SO}(3) \subset \mathrm{SU}(3) \subset \mathrm{USp}(6) \subset \mathrm{USp}(8)\) satisfy the necessary dimension bound \(3, 8, 21 \le 36\); by contrast, \(\mathbb{O}\) is the **unique** rung where the compact maximal subgroup \(\mathrm{F}_{4(-52)}\) violates that bound (`52 > 36`), forcing \(\mathcal{W}\) as a non-truncation real-form reflection.

2. **False control 1 — Sedenion doubling (\(\mathbb{S}_{16} = \mathbb{O} \oplus e_8 \mathbb{O}\), Hurwitz cutoff):** While both \(\mathfrak{h}_3(\mathbb{O})\) and \(\mathfrak{h}_3(\mathbb{O}_s)\) pass the Jordan identity `(X^2 ∘ Y) ∘ X = X^2 ∘ (Y ∘ X)` as positive controls, \(\gamma_{16}(u, v) = (u, -v)\) remains an exact algebra involution of \(\mathbb{S}_{16}\) fixing \(\mathbb{O}\), **yet** \(\mathbb{S}_{16}\) admits explicit zero divisors such as \((e_3 + e_{10})(e_6 - e_{15}) = 0\) and \(\mathfrak{h}_3(\mathbb{S}_{16})\) **fails** the Jordan identity \((X^2 \circ Y) \circ X \neq X^2 \circ (Y \circ X)\) on exact-\(\mathbb{Q}\) matrices, so no Freudenthal cubic or structure Lie algebra \(\mathfrak{str}_0\) exists above \(d = 8\).

3. **False control 2 — Hull's internal Peirce / timelike involution \(\sigma = \mathrm{diag}(1, 1, -1)\) inside \(E_{6(6)}\):** On \(\mathfrak{h}_3(\mathbb{O}_s)\), conjugation by \(\sigma = \mathrm{diag}(1, 1, -1)\) is a *second* exact \(\mathbb{Z}_2\) Jordan automorphism (\(\mathfrak{J} = \mathbf{11}_+ \oplus \mathbf{16}_-\)), decomposing \(\mathfrak{e}_{6(6)}\) as
   \[
   \mathfrak{e}_{6(6)} \;=\; \underbrace{\bigl(\mathfrak{so}(5, 5) \oplus \mathfrak{so}(1, 1)\bigr)}_{\mathbf{46}_+,\;\text{inertia }(26, 20)}
   \;\oplus\;
   \underbrace{\mathbf{32}_-}_{\text{balanced inertia }(16, 16)}.
   \]
   Because the odd eigenspace \(\mathbf{32}_-\) has **balanced** `(16, 16)` inertia (imbalance \(16 - 16 = 0\)), multiplying \(\mathbf{32}_-\) by \(i\) leaves the total Killing signature `(42, 36)` **strictly invariant** (staying inside split \(E_{6(6)}\)!). Composing with the Cartan involution \(\sigma \circ \theta_6\) changes **only the denominator** from compact \(\mathrm{USp}(8)\) (`(0, 36)`) to the noncompact 36-dimensional Lie subalgebra
   \[
   \mathfrak{usp}(4, 4) \;=\; \bigl(\mathfrak{usp}(8) \cap \mathbf{46}_+\bigr)_{(0, 20)} \;\oplus\; \bigl(\mathfrak{p}_6 \cap \mathbf{32}_-\bigr)_{(16, 0)},
   \qquad
   \text{inertia }(16, 20),
   \]
   precisely reproducing Hull's timelike-reduced 5D ExFT coset \(E_{6(6)}/\mathrm{USp}(4, 4)\) (Hull 1998a, 1998b; Keurentjes 2004; Hohm & Samtleben 2019, §4.1 Eq. (4.1)). In contrast, Cayley–Dickson \(\gamma\) has **imbalanced** odd inertia `(28, 12)` (imbalance \(+16\)), so \(\mathcal{W}_\gamma\) shifts the Killing signature by \(-2 \times 16 = -32\) from `+6` to `−26`, changing the **real form of \(G\) itself** while keeping the denominator **compact** (`USp(8) -> F_{4(-52)}`).

4. **False control 3 — Complex \(u \in S^6\) SM-breaking flag (`W-0035`) vs. Quaternionic \(\gamma\)-reflection:** Inside compact \(F_{4(-52)} = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\), choosing a unit imaginary \(u = e_1 \in S^6\) selects the 9-dimensional complex subalgebra \(\mathfrak{h}_3(\mathbb{C}_u) \subset \mathfrak{h}_3(\mathbb{O})\) with stabilizer \(\mathrm{Stab}_{F_4}(\mathfrak{h}_3(\mathbb{C}_u)) = \mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{ew}\) of exact dimension **\(16\)** (two commuting 8-dimensional compact simple ideals, matching \((\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{ew})/\mathbb{Z}_3\) in Dubois-Violette & Todorov 2019, Eq. (6.1) and unlocking the unique triality modular lift in `W-0035`), whereas the quaternionic Cayley–Dickson reflection \(\gamma\) selects \(\mathfrak{h}_3(\mathbb{H}) \subset \mathfrak{h}_3(\mathbb{O})\) with stabilizer \(\mathrm{Stab}_{F_4}(\mathfrak{h}_3(\mathbb{H})) = \mathrm{Der}_0 = \mathfrak{usp}(6) \oplus \mathfrak{usp}(2)\) of exact dimension **\(24\)** (two commuting compact simple ideals of dims \(21\) and \(3\)). The two symmetry-breaking axes are structurally distinct: \(u \in S^6\) is a continuous complex-structure choice inside compact \(F_4\), whereas \(\gamma\) is a discrete \(\mathbb{Z}_2\) real-form bridge between \(E_{6(-26)}\) and \(E_{6(6)}\).

Verified over exact \(\mathbb{Q}\) in `[W-0042]` Check 4. \(\square\)

---

## 6. Honest Physical Boundary for `OP-12`

This note pins down the **exact** algebraic relationship between 5D \(\mathcal{N} = 8\) supergravity (`E_{6(6)}`) and Pistol's compact exceptional Jordan geometry (`E_{6(-26)}`), while enforcing two strict honesty boundaries:

1. **Algebraic real-form reflection \(\neq\) dynamical field truncation:** Because \(\mathcal{W}\) flips the sign of \([\mathfrak{g}_1, \mathfrak{g}_1]\) (multiplying \(\mathfrak{g}_1\) by \(i\) inside \(\mathfrak{e}_6(\mathbb{C})\)), it is **not** a real Lie-algebra homomorphism and does **not** embed the octonionic magical \(\mathcal{N} = 2\) Lagrangian as a consistent truncation of 5D \(\mathcal{N} = 8\) supergravity. Any physical mechanism realizing \(E_{6(-26)}\) from 11D M-theory / string theory must act outside standard toroidal truncation — e.g., via a non-geometric / orbifold / reality-condition projection at the complexified double-copy or ExFT level (cf. Chiodaroli, Günaydin, Johansson & Roiban 2024, §7; Anastasiou, Borsten, Duff, Hughes & Nagy 2014), or via non-M-theory UV completion (Günaydin & Kidambi 2024, §5 & §13).
2. **What is dynamically shared right now:** On the \(\gamma\)-fixed quaternionic spine \(\mathfrak{h}_3(\mathbb{H})\) (dim \(15\), \(\mathrm{SU}^*(6)/\mathrm{USp}(6)\)), **both** theories share an exact, dynamical, consistent truncation in which every Track 1–2 theorem (`W-0040`, `W-0041`) holds identically.

---

## 7. Primary Sources

- I. Yokota, *Realizations of involutive automorphisms \(\sigma\) and \(G^\sigma\) of exceptional linear Lie groups \(G\), Part I, \(G = G_2, F_4\) and \(E_6\)*, Tsukuba J. Math. 14 (1990), 185–223, Thm. 3.5.8 (`https://projecteuclid.org/journals/tsukuba-journal-of-mathematics/volume-14/issue-1/Realizations-of-involutive-automorphisms-sigma-and-Gsigma-of-exceptional-linear/10.21099/tkbjm/1496161328.pdf`).
- I. Yokota, *Exceptional Lie groups*, `arXiv:0902.0431` (`https://arxiv.org/html/0902.0431v1`).
- M. Günaydin, *Unified non-metric \((1,0)\) tensor-Einstein supergravity theories and \((4,0)\) supergravity in six dimensions*, JHEP 06 (2021) 081, `arXiv:2009.01374`, §3 Eqs. (3.1)–(3.15) (`https://arxiv.org/pdf/2009.01374`).
- S. Ferrara & M. Günaydin, *Orbits of Exceptional Groups, Duality and BPS States in String Theory*, Int. J. Mod. Phys. A 13 (1998), 2075–2088, `arXiv:hep-th/9708025` (`https://arxiv.org/pdf/hep-th/9708025v2`).
- S. Ferrara & M. Günaydin, *Orbits and Attractors for N=2 Maxwell-Einstein Supergravity Theories in Five Dimensions*, Nucl. Phys. B 759 (2006), 1–19, `arXiv:hep-th/0606108` (`https://arxiv.org/html/hep-th/0606108`).
- L. Borsten, M. J. Duff & P. Lévay, *The black-hole/qubit correspondence: an up-to-date review*, Class. Quant. Grav. 29 (2012), 224008, `arXiv:1206.3166`, §4.1.
- M. Günaydin & A. Kidambi, *Octonionic Magical Supergravity, Niemeier Lattices, and Exceptional & Hilbert Modular Forms*, Fortschr. Phys. 72 (2024) 2300242, `arXiv:2209.05004`, §5 & §13 (`https://ar5iv.labs.arxiv.org/html/2209.05004`).
- C. M. Hull, *Timelike T-duality, de Sitter space, large N gauge theories and topological field theory*, JHEP 07 (1998) 021, `arXiv:hep-th/9806146` (`https://arxiv.org/pdf/hep-th/9806146v1`) [Hull 1998a]; and *Duality and the Signature of Space-Time*, JHEP 11 (1998) 017, `arXiv:hep-th/9807127` (`https://arxiv.org/pdf/hep-th/9807127`) [Hull 1998b].
- A. Keurentjes, *Time-like T-duality algebra*, JHEP 11 (2004) 034, `arXiv:hep-th/0404174` (`https://arxiv.org/pdf/hep-th/0404174`).
- O. Hohm & H. Samtleben, *The many facets of exceptional field theory*, `arXiv:1905.08312`, §4.1 Eq. (4.1) (`https://arxiv.org/pdf/1905.08312`).
- A. Anastasiou, L. Borsten, M. J. Duff, L. J. Hughes & S. Nagy, *A magic pyramid of supergravities*, JHEP 04 (2014) 178, `arXiv:1312.6523` (`https://arxiv.org/html/1312.6523v2`).
- M. Chiodaroli, M. Günaydin, H. Johansson & R. Roiban, *Non-compact gauge groups, tensor fields and Yang-Mills-Einstein amplitudes*, JHEP 08 (2024) 007, `arXiv:2312.17212`, §7 Eq. (7.3) (`https://arxiv.org/pdf/2312.17212`).
- M. Dubois-Violette & I. Todorov, *Exceptional quantum geometry and particle physics II*, Nucl. Phys. B 938 (2019), 751–761, `arXiv:1808.08110`, Eq. (6.1) (`https://arxiv.org/pdf/1808.08110`).
