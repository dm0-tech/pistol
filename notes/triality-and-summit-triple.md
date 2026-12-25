# Triality, the Freudenthal cubic triple, and the symmetrization ladder

*Thread P Track 3 (`OP-17`; [Issue #29](https://github.com/dm0-tech/pistol/issues/29); wiki entry `W-0043`). Machine-checked over exact \(\mathbb{Q}\) and \(\mathbb{Z}\) in `examples/src/triality-summit-triple.mjs` (`node examples/run.mjs` under `[W-0043]`).*

---

## 0. Question, scope, and verdict

`OP-17` (*The triple at the summit — the becoming between the referents*, originated in `W-0007` / `T-2026-08-20-A`) asks whether the modal ladder's asymmetric outer triple \(\Box X \to X \to \bigcirc X\) culminates at the exceptional summit in a symmetrized ternary structure governed by \(\mathrm{Spin}(8)\) triality, with a conjectured symmetrization ladder
\[
\text{asymmetric outer triple } (\Box \to \mathrm{id} \to \bigcirc)
\;\longrightarrow\;
\mathbb{Z}/2
\;\longrightarrow\;
S_3.
\]
Four explicit first attacks were already filed in `OP-17` / `W-0007`:
- **(a) The \(E_8\) obstruction:** \(E_8\) has trivial outer automorphism group (\(\mathrm{Out}(E_8) = 1\)), so any outer \(S_3\) triality must live at the \(\mathrm{Spin}(8)\) / Freudenthal \(\mathfrak{h}_3(\mathbb{O})\) / Barton–Sudbery magic-square level — or the phrase is empty.
- **(b) The lower-rung control:** The division-algebra trilinear exists at all four normed division algebras \(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\), so bare trilinear symmetry is not summit-exclusive (the cheapest control is the \(d = 3\) real rung of `W-0007` / `PR #21`).
- **(c) Variance and base asymmetry:** Any "becoming = translation" reading must survive `W-0002`'s variance dictionary on \(\mathcal{S}_2\) (`X_0 = X(2) \to X_1 = X(1)`, non-invertible \(\triangleright\), asymmetric \(\flat \neq \sharp\)) and `OP-22`'s arrow-of-time boundary, without leaning on the disposed linear-doubling bridge `W-0006`.
- **(d) The \(d = 24\) rootless control (`S17`):** Bare \(3 \times 8\) lattice tripling does not automatically produce exceptional Lie symmetry — the rootless Leech lattice \(\Lambda_{24}\) is an even unimodular rank-24 lattice with zero roots.

**Verdict (four theorems + four standing false controls):**
1. **Theorem 1** establishes the exact triality algebra \(\mathfrak{tri}(\mathbb{K}) = \mathrm{Stab}_{\mathrm{Der}(\mathfrak{h}_3(\mathbb{K}))}(e_1, e_2, e_3)\) across \(\mathbb{K} \in \{\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\}\) (`dim = 0, 2, 9, 28`) and separates metric-preserving Jordan triality (`dim 28` at \(\mathbb{O}\)) from bare-trilinear invariance (`dim 30 = 28 + 2`, adding the traceless diagonal scaling torus inside \(\mathfrak{e}_{6(-26)}\)). It certifies that **\(\mathbb{O}\) is the unique normed division algebra whose triality algebra is simple (\(\mathfrak{so}(8) = D_4\))** with faithful projections \(\pi_k : \mathfrak{tri}(\mathbb{O}) \xrightarrow{\sim} \mathfrak{so}(8)\), constructs exact \(27 \times 27\) inner \(S_3 = \langle C, T_{23} \rangle \subset \mathrm{SO}(3) \subset F_4\) (commuting with `W-0042`'s Cayley–Dickson reflection \(\gamma\)), and proves faithful outer \(S_3 \cong \mathrm{Out}(\mathfrak{so}(8))\) over exact \(\mathbb{Q}\) via \(\dim_{\mathbb{R}} \mathrm{Hom}_{\mathfrak{tri}(\mathbb{O})}(\rho_i, \rho_j) = \delta_{ij}\).
2. **Theorem 2** constructs the three \(S_3\)-conjugate \(\mathrm{Spin}(9)_k \subset F_4\) subgroups (`dim 36`, center `0`, inertia `(0, 36)`, with \([\mathfrak{tri}(\mathbb{O}), \mathfrak{m}_k] = \mathfrak{m}_k\)), proves their pairwise and triple intersections all equal \(28\)-dim \(\mathfrak{tri}(\mathbb{O}) = \mathfrak{so}(8)\) with \(\mathfrak{f}_4 = \mathfrak{so}(8) \oplus \mathfrak{m}_1 \oplus \mathfrak{m}_2 \oplus \mathfrak{m}_3\) (`52 = 28 + 8 + 8 + 8`), shows that fixing one idempotent \(e_k\) breaks \(S_3 \to \mathbb{Z}/2\) and lifts to three \(S_3\)-conjugate \(45\)-dim Lorentzian subalgebras \(\mathfrak{so}(9,1)_k \subset \mathfrak{e}_{6(-26)}\) (inertia `(9, 36)` preserving the Minkowski block \(V_0(e_k) \cong \mathbb{R}^{9,1}\) and the irreducible 16-dim \(\mathrm{Spin}(9,1)\) Majorana–Weyl spinor \(V_{1/2}(e_k)\), which splits as \(8_s \oplus 8_c\) on restriction to transverse \(\mathrm{Spin}(8)\)), and verifies exact \(S_3\)-equivariance \(\operatorname{Ad}_G(D(h)) = D(G \cdot h)\) and inner time reversal \(\operatorname{Ad}_{T_{13}}(D(1,2,3)) = -D(1,2,3)\) on `W-0035`'s \(u \in S^6\) modular-flow lift (separating linear \(S_3\)-equivariance \(\beta_k = d\bar{h} + c(\bar{h} - h_k)\) from shift-invariance/\(\mathfrak{tri}(\mathbb{O})\) killing \(d = 0\) and \(\mathfrak{tri}(\mathbb{O})\) pinning \(c = +1\) via `d = 1`, `c = -1`, and single-slot mutation controls).
3. **Theorem 3** exhaustively classifies \(\mathrm{Out}(\mathfrak{g}) = \mathrm{Aut}(\mathrm{Dynkin})\) across all \(31\) finite-type simple Cartan matrices through rank \(8\) (confirming \(|\mathrm{Out}(D_4)| = 6\) uniquely over \(\mathbb{C}\) and compact real forms while \(\mathrm{Out}(F_4) = \mathrm{Out}(E_8) = 1\)), constructs the exact-\(\mathbb{Q}\) Barton–Sudbery \(248\)-dim compact Lie algebra \(\mathfrak{e}_{8(-248)} = \mathfrak{L}_3(\mathbb{O}, \mathbb{O}) = \mathfrak{tri}(\mathbb{O})^{(1)} \oplus \mathfrak{tri}(\mathbb{O})^{(2)} \oplus 3(\mathbb{O} \otimes \mathbb{O})\) (verifying antisymmetry, `rank = 28` span of \(T_{x,y}\), \([\mathfrak{e}_8, \mathfrak{e}_8] = 248\), compact Killing diagonals, and Jacobi regression), and exhibits **explicit rational inner exponentials \(\Phi_C, \Phi_{T_{12}} \in \mathrm{Int}(\mathfrak{e}_8)\)** generated by \(\mathfrak{so}(3)_{\mathrm{tri}} = \mathfrak{L}_3(\mathbb{R}, \mathbb{R}) \subset \mathfrak{f}_4 \subset \mathfrak{e}_8\) that realize the full outer \(S_3\) triality simultaneously on both \(\mathfrak{so}(8)\) factors — resolving `OP-17` attack (a) completely.
4. **Theorem 4** audits the symmetrization ladder against `W-0002`/`W-0034`/`OP-22` (the base \(\mathcal{S}_2\) is strictly directed and \(S_3\)-transitivity actively prevents selecting a single Lorentzian frame or time arrow without breaking \(S_3 \to \mathbb{Z}/2\)) and tests four standing false controls: **FC1** split \(\mathfrak{h}_3(\mathbb{O}_s)\) (retains `dim 28`, inertia `(16, 12)` = \(\mathfrak{so}(4,4)\), and faithful outer \(S_3\), proving triality does **not** force Euclidean positivity), **FC2** sedenions \(\mathbb{S}_{16}\) (retains cyclic flexibility \(\mathrm{Re}((xy)z) = \mathrm{Re}((yz)x)\) on all \(4{,}096\) basis triples, yet \(\mathfrak{tri}(\mathbb{S}_{16})\) collapses to `16`-dim \(\mathfrak{g}_2 \oplus \mathfrak{u}(1)^2\) with derived ideal explicitly verified as diagonal \(\mathrm{Der}(\mathbb{O}) = \mathfrak{g}_2\) alongside direct Jordan-identity failure), **FC3** the \(d = 3\) real rung (`dim tri(ℝ) = 0`, `dim Der(h_3(ℝ)) = 3`, `Out(A₁) = 1`), and **FC4** the rootless Leech lattice \(\Lambda_{24}\) (exact `[24, 12, 8]` Golay code \(\mathcal{G}_{24}\), exact HNF unimodular \(\mathbb{Z}\)-basis \(B\) with \(G_\Lambda = \tfrac{1}{8} B B^\top\), \(\det(G_\Lambda) = 1\), `0` norm-2 roots, exhaustive square-partition check, and all `196,560` minimal norm-4 vectors verified through `inLeech8`).

**Universal-property / forcing discipline (per `AGENTS.md`):**
- *Where outer \(S_3\) uniqueness lives (Lie-algebra level):* in the category of finite-dimensional simple Lie algebras over \(\mathbb{C}\) (equivalently compact real simple Lie algebras, or simply connected / equivalently adjoint compact simple Lie groups, or irreducible finite-type Cartan matrices with diagram automorphisms), \(\mathrm{Out}(\mathfrak{g}) = \mathrm{Aut}(\mathfrak{g})/\mathrm{Int}(\mathfrak{g})\) has order \(6\) (\(\cong S_3\)) **if and only if** \(\mathfrak{g} \cong D_4 = \mathfrak{so}(8)\). Two scope caveats are essential: (i) for non-simply-connected compact Lie groups, the center quotient can break diagram symmetry — notably \(\mathrm{SO}(8) = \mathrm{Spin}(8)/(\mathbb{Z}/2)_v\) itself has \(\mathrm{Out}(\mathrm{SO}(8)) \cong \mathbb{Z}/2\), not \(S_3$; (ii) non-compact real forms can admit larger outer automorphism groups than their complexifications (for instance \(|\mathrm{Out}(\mathfrak{sl}(2, \mathbb{R}))| = 2\) via \(\mathrm{Ad}_{\mathrm{diag}(1,-1)}\), and \(|\mathrm{Out}(\mathfrak{so}(4,4))| = 24 \cong S_4\) including parity/time-reversal reflections outside \(\mathrm{SO}_0(4,4)\)).
- *Where \(\mathbb{O}\)-uniqueness of simple \(\mathfrak{tri}(\mathbb{K})\) lives (division-algebra level):* in the category of finite-dimensional real normed division algebras (Euclidean positive-definite multiplicative norm \(N(xy) = N(x)N(y)\)) up to \(\mathbb{R}\)-algebra isomorphism (`Hurwitz: {ℝ, ℂ, ℍ, 𝕆}`), \(\mathfrak{tri}(\mathbb{K})\) is a nonzero simple Lie algebra (equivalently \(\pi_k : \mathfrak{tri}(\mathbb{K}) \xrightarrow{\sim} \mathfrak{so}(d)\) are isomorphisms) **if and only if** \(\mathbb{K} \cong \mathbb{O}\). Dropping the positive-definite norm hypothesis immediately admits split \(\mathbb{O}_s\) (FC1).
- *What triality does NOT force:* It does **not** select the compact real form \(\mathfrak{so}(8)\) over split \(\mathfrak{so}(4,4)\) (FC1 refutes that — Euclidean formal reality / positivity from `W-0023` & `W-0041` is an independent hypothesis), it does **not** lift to an outer automorphism of \(F_4\) or \(E_8\) (Theorem 3 proves it becomes strictly inner inside \(\mathrm{Int}(\mathfrak{f}_4) \subset \mathrm{Int}(\mathfrak{e}_8)\)), and it does **not** supply an arrow of time or a mechanism breaking \(S_3 \to \mathbb{Z}/2\) (`OP-22` remains open).

---

## 1. Conventions and repo layout

Throughout Pistol (`examples/src/post-lob.mjs`, `examples/src/cayley-dickson-reflection.mjs`, matching Baez 2002 §3.4, Faraut–Korányi 1994 Ch. III–IV, and Barton & Sudbery 2003 `arXiv:math/0203010` Eq. (4.11)), elements of the Hermitian \(3 \times 3\) matrix algebra \(\mathfrak{h}_3(\mathbb{K})\) over a composition algebra \(\mathbb{K}\) (dimension \(d \in \{1, 2, 4, 8\}\)) are parametrized by \((a_1, a_2, a_3; x_1, x_2, x_3) \in \mathbb{R}^3 \oplus \mathbb{K}^3\):
\[
X \;=\;
\begin{pmatrix}
a_1 & x_3 & \bar{x}_2 \\
\bar{x}_3 & a_2 & x_1 \\
x_2 & \bar{x}_1 & a_3
\end{pmatrix}
\;=\;
a_1 e_1 + a_2 e_2 + a_3 e_3 + P_1(x_1) + P_2(x_2) + P_3(x_3).
\]
Its Jordan product \(X \circ Y = \tfrac{1}{2}(XY + YX)\) has off-diagonal cyclic block rule
\[
P_i(x) \circ P_j(y) = \tfrac{1}{2} P_k\!\bigl(\overline{xy}\bigr) = \tfrac{1}{2} P_k(\bar{y}\bar{x}) \qquad \bigl((i,j,k)\text{ cyclic}\bigr),
\]
diagonal norm rule \(P_i(x) \circ P_i(y) = \langle x, y \rangle_{\mathbb{K}} (e_j + e_k)\) with \(\langle x, y \rangle_{\mathbb{K}} = \mathrm{Re}(x\bar{y})\), trace \(\mathrm{Tr}(X) = a_1 + a_2 + a_3\), Freudenthal adjoint
\[
X^\# \;=\; \sum_{i=1}^3 \bigl(a_j a_k - N(x_i)\bigr)\, e_i \;+\; \sum_{i=1}^3 P_i\!\bigl(\overline{x_j x_k} - a_i x_i\bigr),
\]
and Freudenthal cubic norm
\[
\det(X) \;=\; a_1 a_2 a_3 - a_1 N(x_1) - a_2 N(x_2) - a_3 N(x_3) + 2\,\mathrm{Re}\!\bigl((x_1 x_2) x_3\bigr).
\]
In this cyclic layout, the three off-diagonal slots \((x_1, x_2, x_3)\) enter the cubic trilinear \(t(x_1, x_2, x_3) = \mathrm{Re}((x_1 x_2) x_3)\) **completely symmetrically** (up to conjugation on odd permutations).

---

## 2. Theorem 1 — Exact triality algebra \(\mathfrak{tri}(\mathbb{K})\) across \(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\) and faithful outer \(S_3\)

### Definition (Symmetric triality algebra)
For any Cayley–Dickson algebra \(\mathbb{K}\) of dimension \(d\) with norm quadratic form \(N(x) = \mathrm{Re}(x\bar{x})\) (diagonal metric \(\eta = \mathrm{diag}(\eta_0, \dots, \eta_{d-1})\)), define the **metric-preserving triality Lie algebra**
\[
\mathfrak{tri}(\mathbb{K}) \;=\; \Bigl\{\, (T_1, T_2, T_3) \in \mathfrak{so}(\eta)^3 \;:\; \mathrm{Re}\!\bigl((T_1 x_1) x_2 x_3 + x_1 (T_2 x_2) x_3 + x_1 x_2 (T_3 x_3)\bigr) = 0 \;\; \forall\, x_1, x_2, x_3 \in \mathbb{K} \,\Bigr\}.
\]
For the four Hurwitz composition algebras (\(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\), and split \(\mathbb{O}_s\)), \(\mathfrak{tri}(\mathbb{K})\) coincides identically with the frame-stabilizer derivation subalgebra
\[
\mathfrak{tri}(\mathbb{K}) \;=\; \mathrm{Stab}_{\mathrm{Der}(\mathfrak{h}_3(\mathbb{K}))}(e_1, e_2, e_3),
\]
acting on \(\mathfrak{h}_3(\mathbb{K})\) by \(D(a_1, a_2, a_3; x_1, x_2, x_3) = (0, 0, 0; T_1 x_1, T_2 x_2, T_3 x_3)\).

*Proof of Peirce equivalence (both inclusions, for all composition algebras \(\mathbb{K}\)):* Any derivation \(D \in \mathrm{Der}(\mathfrak{h}_3(\mathbb{K}))\) with \(D(e_i) = 0\) commutes with every \(L_{e_i}\) (since \(D(e_i \circ X) = e_i \circ D(X)\)), hence preserves each joint Peirce space \(P_i(\mathbb{K}) = \{X : e_i \circ X = 0,\, e_j \circ X = e_k \circ X = \tfrac{1}{2} X\}\). Thus \(D\) acts as a triple of linear maps \((T_1, T_2, T_3) \in \mathfrak{gl}(\mathbb{K})^3\) on \((P_1, P_2, P_3)\) and annihilates \(\mathrm{span}\{e_1, e_2, e_3\}\). Applying Leibniz to the two remaining nonzero block rules (Faraut–Korányi Ch. IV): (i) \(D(P_i(x) \circ P_i(y)) = 0\) yields \(\langle T_i x, y \rangle + \langle x, T_i y \rangle = 0\), i.e. \(T_i \in \mathfrak{so}(\eta)\); (ii) \(D(P_1(x) \circ P_2(y)) = \tfrac{1}{2} P_3(\overline{T_1 x \cdot y + x \cdot T_2 y}) = \tfrac{1}{2} P_3(T_3(\overline{xy}))\) is equivalent, by pairing with any \(z \in \mathbb{K}\) under the nondegenerate symmetric bilinear form \(\langle u, v \rangle = \mathrm{Re}(u\bar{v})\) and using \(T_3 \in \mathfrak{so}(\eta)\) together with \(\mathrm{Re}(\overline{w}\bar{z}) = \mathrm{Re}(zw)\), to \(\mathrm{Re}((T_1 x) y z + x (T_2 y) z + x y (T_3 z)) = 0\). Conversely, any \((T_1, T_2, T_3) \in \mathfrak{tri}(\mathbb{K})\) satisfies both block rules and hence is a Jordan derivation fixing \(e_1, e_2, e_3\). Over \(\mathbb{K} \in \{\mathbb{R}, \mathbb{C}, \mathbb{H}\}\), the script also solves \(\mathrm{Stab}_{\mathrm{Der}(\mathfrak{h}_3(\mathbb{K}))}(e_1, e_2, e_3)\) directly from the full Leibniz equations over \(\mathbb{Q}\) and matches \(\dim \mathfrak{tri}(\mathbb{K}) = (0, 2, 9)\) without assuming the Peirce reduction.

**Crucial distinction (metric preservation vs. bare trilinear invariance):** If one drops the metric-skewness constraint \(T_i \in \mathfrak{so}(\eta)\) (which in \(\mathfrak{h}_3(\mathbb{K})\) comes from preserving \(P_i(x) \circ P_i(y) = \langle x, y \rangle(e_j + e_k)\)) and imposes **only** infinitesimal invariance of the trilinear form \(\mathrm{Re}((x_1 x_2) x_3)\), then the 2-dimensional traceless scalar torus
\[
\bigl\{\,(\alpha I, \beta I, -(\alpha + \beta) I) \;:\; \alpha, \beta \in \mathbb{R}\,\bigr\}
\]
enters the nullspace, enlarging the dimension by exactly \(+2\) at every rung (`2, 4, 11, 30`). Explicitly (cf. Barton & Sudbery 2003 `arXiv:math/0203010` §4.1 Lemma 4.1): any bare-trilinear triple \((A_1, A_2, A_3) \in \mathfrak{gl}(\mathbb{K})^3\) decomposes uniquely into a traceless-diagonal-scaling part \((\alpha I, \beta I, -(\alpha+\beta) I)\) — obtained from the diagonal Jordan multiplications \(L_{a_1 e_1 + a_2 e_2 + a_3 e_3}\) (\(\sum a_i = 0\)) inside \(\mathfrak{str}_0(\mathfrak{h}_3(\mathbb{K}))\), which preserve the projective rays \([e_i]\) (`L_{diag_0}(e_i) = a_i e_i`) and act on \(P_i(\mathbb{K})\) as \(\tfrac{1}{2}(a_j + a_k) I = -\tfrac{1}{2} a_i I\) — plus a metric-preserving remainder \((T_1, T_2, T_3) \in \mathfrak{tri}(\mathbb{K})\). (For \(\mathbb{K} = \mathbb{O}\), those two extra dimensions lie inside \(\mathfrak{e}_{6(-26)} \setminus \mathfrak{f}_4\).)

### Theorem 1 (Exact load-tracking across \(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\) and outer \(S_3\))
Solving the exact rational linear system over \(\mathbb{Q}\) (`checkTrialityAlgebraAndOuterS3AcrossFourAlgebras` in `examples/src/triality-summit-triple.mjs`) establishes:

| Algebra \(\mathbb{K}\) | \(d\) | \(\dim \mathfrak{tri}(\mathbb{K})\) | Bare trilinear dim | Lie structure of \(\mathfrak{tri}(\mathbb{K})\) | Derived dim | Center dim | Trace inertia | \(\mathrm{rank}(\pi_k)\) | \(\dim \ker(\pi_k)\) | Simple? |
|---|---:|---:|---:|---|---:|---:|---|---:|---:|---|
| \(\mathbb{R}\) | 1 | **0** | 2 | \(0\) (trivial) | 0 | 0 | \((0, 0)\) | 0 | 0 | No (trivial) |
| \(\mathbb{C}\) | 2 | **2** | 4 | \(\mathfrak{u}(1) \oplus \mathfrak{u}(1)\) (abelian torus) | 0 | 2 | \((0, 2)\) | 1 | 1 | No (abelian) |
| \(\mathbb{H}\) | 4 | **9** | 11 | \(\mathfrak{su}(2) \oplus \mathfrak{su}(2) \oplus \mathfrak{su}(2)\) | 9 | 0 | \((0, 9)\) | 6 | 3 | No (3 commuting 3-dim ideals) |
| \(\mathbb{O}\) | 8 | **28** | 30 | **\(\mathfrak{so}(8) = D_4\)** | 28 | 0 | \((0, 28)\) | **28** | **0** | **Yes — unique simple** |

1. **Non-simplicity at \(\mathbb{H}\):** The three kernels \(\ker(\pi_1), \ker(\pi_2), \ker(\pi_3)\) are explicitly computed over \(\mathbb{Q}\) to be three pairwise commuting 3-dimensional ideals spanning all \(9\) dimensions of \(\mathfrak{tri}(\mathbb{H}) \cong \mathfrak{su}(2)^{\oplus 3}\); each \(\pi_k : \mathfrak{tri}(\mathbb{H}) \to \mathfrak{so}(4) \cong \mathfrak{su}(2) \oplus \mathfrak{su}(2)\) projects onto two of the three \(\mathfrak{su}(2)\) factors and annihilates the third.
2. **Uniqueness of simple triality at \(\mathbb{O}\):** Only at \(d = 8\) are all three projections \(\pi_k : \mathfrak{tri}(\mathbb{O}) \xrightarrow{\sim} \mathfrak{so}(8)\) Lie algebra isomorphisms (\(\mathrm{rank}(\pi_k) = 28\), \(\ker(\pi_k) = 0\)).
3. **Exact \(27 \times 27\) inner \(S_3 = \langle C, T_{23} \rangle \subset \mathrm{SO}(3) \subset F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))\):**
   \[
   C(a_1, a_2, a_3;\; x_1, x_2, x_3) = (a_3, a_1, a_2;\; x_3, x_1, x_2), \qquad
   T_{23}(a_1, a_2, a_3;\; x_1, x_2, x_3) = (a_1, a_3, a_2;\; \bar{x}_1, \bar{x}_3, \bar{x}_2),
   \]
   and \(T_{12} = C T_{23} = C^{-1} T_{23} C : (a_1, a_2, a_3;\; x_1, x_2, x_3) \mapsto (a_2, a_1, a_3;\; \bar{x}_2, \bar{x}_1, \bar{x}_3)\), corresponding to conjugation by the signed permutation matrices \(P_C, -R_{23}, -R_{12} \in \mathrm{SO}(3) \subset F_4\). All three are exact \(27 \times 27\) Jordan automorphisms of \(\mathfrak{h}_3(\mathbb{O})\) preserving \(\mathrm{Tr}\), \(\#\), and \(\det\), satisfying \(C^3 = T_{23}^2 = (C T_{23})^2 = I\) (6 distinct elements) and commuting with `W-0042`'s Cayley–Dickson \(\mathbb{Z}_2\)-reflection \(\gamma\). Removing conjugation from \(T_{23}\) immediately breaks the Jordan multiplication law (explicit mutation control).
4. **Faithful outer \(S_3 \cong \mathrm{Out}(\mathfrak{so}(8))\) over exact \(\mathbb{Q}\):** Conjugating \(\mathfrak{tri}(\mathbb{O})\) by \(C\) and \(T_{23}\) inside \(F_4\) acts on every \((T_1, T_2, T_3) \in \mathfrak{tri}(\mathbb{O})\) by
   \[
   \mathrm{Ad}_C(T_1, T_2, T_3) = (T_3, T_1, T_2), \qquad
   \mathrm{Ad}_{T_{23}}(T_1, T_2, T_3) = (\kappa T_1 \kappa,\, \kappa T_3 \kappa,\, \kappa T_2 \kappa),
   \]
   where \(\kappa(x) = \bar{x}\) is octonionic conjugation (\(\kappa^2 = I\)). Computing the exact rational intertwiner dimensions between the three 8-dimensional representations \(\rho_i = \pi_i\) of \(\mathfrak{tri}(\mathbb{O})\) yields (and by flat scalar extension from \(\mathbb{Q}\) to \(\mathbb{R}\), since all representation matrices are rational):
   \[
   \dim_{\mathbb{R}} \mathrm{Hom}_{\mathfrak{tri}(\mathbb{O})}(\rho_i, \rho_j) \;=\; \dim_{\mathbb{Q}} \mathrm{Hom}_{\mathfrak{tri}(\mathbb{O})}(\rho_i, \rho_j) \;=\; \delta_{ij} \qquad (i, j \in \{1, 2, 3\}).
   \]
   Any inner automorphism \(\alpha \in \mathrm{Int}(\mathfrak{tri}(\mathbb{O}))\) is a finite product \(\prod_m \exp(\mathrm{ad}(X_m))\), so on every representation \(\rho_i\) the invertible linear operator \(U_i = \prod_m \exp(\rho_i(X_m)) \in \mathrm{GL}_8(\mathbb{R})\) intertwines \(\rho_i \circ \alpha = U_i \rho_i U_i^{-1} \cong \rho_i\). By contrast, for every nontrivial \(\sigma \in S_3\) there is an index \(i \in \{1, 2, 3\}\) with \(j = \sigma^{-1}(i) \neq i\), and by the \(\mathrm{Ad}\) formulas above \(\rho_i \circ \mathrm{Ad}_\sigma\) equals either \(\rho_j\) (for \(\sigma \in \{C, C^2\}\)) or \(\kappa \circ \rho_j \circ \kappa \cong \rho_j\) (for the three transpositions \(\sigma \in \{T_{23}, T_{12}, T_{13}\}\), where \(\kappa \in \mathrm{O}(8)\) is an explicit isomorphism). Since \(\mathrm{Hom}_{\mathfrak{tri}(\mathbb{O})}(\rho_i, \rho_j) = 0\) for \(i \neq j\), \(\rho_i \circ \mathrm{Ad}_\sigma \not\cong \rho_i\) for all five nontrivial \(\sigma \in S_3\). Hence no nontrivial \(\sigma \in S_3\) is inner, so \(S_3 \hookrightarrow \mathrm{Out}(\mathfrak{so}(8))\) is injective (and surjective by Theorem 3, since \(|\mathrm{Out}(D_4)| = 6\)). Note that the isomorphism \(\pi_k : \mathfrak{tri}(\mathbb{O}) \xrightarrow{\sim} \mathfrak{so}(8)\) is essential to distinguish \(\mathbb{O}\) from \(\mathbb{H}\), where \(\mathrm{Hom}_{\mathfrak{tri}(\mathbb{H})}(\rho_i, \rho_j) = \delta_{ij}\) also holds on the non-simple algebra \(\mathfrak{su}(2)^{\oplus 3}\) (`S_3` permutes three commuting simple factors rather than acting as outer automorphisms of one simple algebra).

*Primary-source alignment:* Baez (2002) `arXiv:math/0105155` §2.4 (normed trialities and \(\mathrm{Out}(\mathrm{Spin}(8)) \cong S_3\)), §4.2 (Theorem 5); Barton & Sudbery (2003) `arXiv:math/0203010` §4.1 Theorem 4.1 & Lemma 4.3.

---

## 3. Theorem 2 — Three \(S_3\)-conjugate \(\mathrm{Spin}(9)_k \subset F_4\) subgroups, breaking \(S_3 \to \mathbb{Z}/2\), and the Lorentzian \(d = 10\) lift

Inside \(\mathfrak{f}_4 = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\) (dimension \(52\) by Barton & Sudbery 2003 `arXiv:math/0203010` §4.1 Theorem 4.1; our script explicitly checks that the \(52\) constructed operators are Jordan derivations, linearly independent, and Lie-bracket closed), each off-diagonal slot \(k \in \{1, 2, 3\}\) defines an 8-dimensional derivation subspace \(\mathfrak{m}_k = \{ 2 [L_{e_{k+1}}, L_{P_k(u)}] : u \in \mathbb{O} \}\) fixing \(e_k\).

### Theorem 2 (Exact `ℚ` verification in `checkThreeSpin9SubgroupsSymmetryBreakingAndLorentzianLift`)
1. **Three \(S_3\)-conjugate \(\mathfrak{so}(9)_k\) stabilizers:** For each \(k \in \{1, 2, 3\}\), solving \(D(e_k) = 0\) inside \(\mathfrak{f}_4\) yields the \(36\)-dimensional subalgebra
   \[
   \mathfrak{s}_k \;=\; \mathrm{Stab}_{\mathfrak{f}_4}(e_k) \;=\; \mathfrak{tri}(\mathbb{O}) \oplus \mathfrak{m}_k \;\cong\; \mathfrak{so}(9),
   \]
   with derived dimension \(36\), explicit center \(0\), compact trace-form inertia \((0, 36)\), and \([\mathfrak{tri}(\mathbb{O}), \mathfrak{m}_k] = \mathfrak{m}_k\) (rank \(8\), directly ruling out the non-simple 36-dim alternative \(\mathfrak{so}(8) \oplus \mathfrak{su}(3)\)). Inner \(S_3 = \langle C, T_{23} \rangle \subset F_4\) permutes \(\{\mathfrak{s}_1, \mathfrak{s}_2, \mathfrak{s}_3\}\) transitively (`Ad_C(s₁) = s₂`, `Ad_C(s₂) = s₃`, `Ad_{T₂₃}(s₁) = s₁`, `Ad_{T₂₃}(s₂) = s₃`, `Ad_{T₁₂}(s₃) = s₃`, `Ad_{T₁₂}(s₁) = s₂`).
2. **Pairwise and triple intersections = \(\mathfrak{tri}(\mathbb{O})\):**
   \[
   \mathfrak{s}_1 \cap \mathfrak{s}_2 \;=\; \mathfrak{s}_2 \cap \mathfrak{s}_3 \;=\; \mathfrak{s}_3 \cap \mathfrak{s}_1 \;=\; \mathfrak{s}_1 \cap \mathfrak{s}_2 \cap \mathfrak{s}_3 \;=\; \mathfrak{tri}(\mathbb{O}) \;\cong\; \mathfrak{so}(8) \quad (\dim 28),
   \]
   giving the \(S_3\)-equivariant decomposition \(\mathfrak{f}_4 = \mathfrak{so}(8) \oplus \mathfrak{m}_1 \oplus \mathfrak{m}_2 \oplus \mathfrak{m}_3\) (`52 = 28 + 8 + 8 + 8`, matching Baez 2002 §4.2 Theorem 5). For each \(k \in \{1, 2, 3\}\), the inner involution \(\exp(\pi\,\mathrm{ad}(J_k)) = I + \tfrac{8}{3}\mathrm{ad}(J_k)^2 + \tfrac{2}{3}\mathrm{ad}(J_k)^4\) (Theorem 3) acts as \(+1\) on \(\mathfrak{s}_k\) (`36`) and \(-1\) on \(\bigoplus_{j \neq k} \mathfrak{m}_j\) (`16`), realizing the exact symmetric-space Cartan involution of the octonionic projective plane \(\mathbb{O}\mathrm{P}^2 = F_4/\mathrm{Spin}(9)_k\).
3. **Symmetry breaking \(S_3 \to \mathbb{Z}/2\) and three \(S_3\)-conjugate \(45\)-dim Lorentzian lifts \(\mathfrak{so}(9,1)_k \subset \mathfrak{e}_{6(-26)}\):**
   - Fixing the third idempotent \(e_3\) breaks \(S_3\) to its order-2 stabilizer \(\mathrm{Stab}_{S_3}(e_3) = \langle T_{12} \rangle \cong \mathbb{Z}/2\), where \(T_{12} = C T_{23} = C^{-1} T_{23} C\) is a certified \(27 \times 27\) Jordan automorphism.
   - Under the Peirce decomposition \(\mathfrak{h}_3(\mathbb{O}) = \mathbb{R} e_3 \oplus V_0(e_3) \oplus V_{1/2}(e_3)\) (`27 = 1 + 10 + 16`; Faraut–Korányi Ch. IV), \(T_{12}\) preserves the Minkowski block \(V_0(e_3) = \mathfrak{h}_2(\mathbb{O})_3 = \mathrm{span}\{e_1, e_2, P_3(\mathbb{O})\} \cong \mathbb{R}^{9,1}\) (`dim 10`) **setwise** (swapping \(e_1 \leftrightarrow e_2\) and conjugating \(P_3(x_3) \mapsto P_3(\bar{x}_3)\), i.e. a spatial reflection on \(V_0(e_3)\) rather than pointwise fixation). On the \(16\)-dimensional space \(V_{1/2}(e_3) = P_1(\mathbb{O}) \oplus P_2(\mathbb{O})\), which is a single **irreducible \(16\)-dimensional Majorana–Weyl spinor** of \(\mathrm{Spin}(9, 1)_3\) (Baez–Huerta 2010) and decomposes as \(8_s \oplus 8_c\) only upon restriction to the transverse \(\mathrm{Spin}(8) = \mathfrak{tri}(\mathbb{O})\), \(T_{12}\) swaps the two transverse \(\mathrm{Spin}(8)\) chiral slots \(P_1(x) \leftrightarrow P_2(\bar{x})\).
   - Inside the \(78\)-dim reduced structure algebra \(\mathfrak{e}_{6(-26)} = \mathfrak{f}_4 \oplus L_{\mathfrak{h}_3(\mathbb{O})_0}\), adjoining the \(9\)-dim traceless Jordan multiplications \(\mathfrak{b}_3 = L_{V_0(e_3)_0} = \mathrm{span}\{L_{e_1 - e_2}, L_{P_3(e_0)}, \dots, L_{P_3(e_7)}\}\) to \(\mathfrak{s}_3 = \mathfrak{so}(9)_3\) closes an exact **\(45\)-dimensional Lie subalgebra**:
     \[
     \mathfrak{so}(9, 1)_3 \;=\; \mathfrak{s}_3 \oplus \mathfrak{b}_3 \;\subset\; \mathfrak{e}_{6(-26)}, \qquad [\mathfrak{b}_3, \mathfrak{b}_3] \subset \mathfrak{s}_3,
     \]
     with exact trace-form inertia \((9, 36)\) (9 noncompact boosts, 36 compact rotations). Every \(M \in \mathfrak{so}(9, 1)_3\) annihilates \(e_3\), preserves \(V_0(e_3)\) and \(V_{1/2}(e_3)\), and infinitesimally preserves the Minkowski quadratic form \(\det_2(A) = a_1 a_2 - |x_3|^2\) on \(V_0(e_3)\) (connecting directly to Track 1 `W-0040` Theorem 2's \(\mathrm{Spin}_0(9,1)\) lift!). Conjugating by \(C\) and \(C^2\) produces the other two \(S_3\)-conjugate \(45\)-dim Lorentzian subalgebras \(\mathfrak{so}(9, 1)_1, \mathfrak{so}(9, 1)_2 \subset \mathfrak{e}_{6(-26)}\). Adjoining a wrong-slot boost \(L_{P_1(1)}\) immediately breaks closure against all \(45\) basis elements (mutation control).
4. **Link to `W-0035` (`u \in S^6` slice, exact \(S_3\)-equivariance, and inner time reversal):** Further choosing a complex unit \(u \in S^6 \subset \mathrm{Im}\,\mathbb{O}\) (cf. Baez 2002 §4.1 for \(G_2\) acting transitively on \(S^6\)) breaks \(\mathfrak{tri}(\mathbb{O}) = \mathfrak{so}(8)\) (`dim 28`, center `0`) to \(\mathfrak{u}(1)^2 \oplus \mathfrak{su}(3)\) (`dim 10`, center `2`), unlocking the unique \(\mathrm{SU}(3)\)-central modular-flow lift \(D(h_1, h_2, h_3) \in \mathfrak{tri}(\mathbb{O})\) acting as \(\alpha_k J_u\) on \(\mathbb{C}_u\) (\(\alpha = (h_2 - h_3, h_3 - h_1, h_1 - h_2)\)) and \(\beta_k J_u\) on \(\mathbb{C}_u^\perp\) (\(\beta_k = \bar{h} - h_k\), `W-0035` Theorem 4). Because \(\kappa J_u \kappa = -J_u\) on \(\mathbb{C}_u\) and \(\kappa J_u \kappa = +J_u\) on \(\mathbb{C}_u^\perp\), \(D(h)\) obeys exact \(S_3\)-equivariance \(\operatorname{Ad}_G(D(h)) = D(G \cdot h)\) for all six \(G \in S_3 = \langle C, T_{23} \rangle \subset F_4\) (verified over exact `ℚ` on generic \(h = (1, 4, 10)\)). For a symmetric spectrum \(h = (1, 2, 3)\), the inner transposition \(T_{13} = C^{-1} T_{23} \in S_3 \subset F_4\) maps \((1, 2, 3) \mapsto (3, 2, 1)\) and reverses the modular generator identically: \(\operatorname{Ad}_{T_{13}}(D(1, 2, 3)) = D(3, 2, 1) = -D(1, 2, 3)\) (exact inner time reversal \(t \mapsto -t\), reinforcing `OP-22`'s symmetry-breaking requirement). Three mutation controls isolate the exact Schur-Lemma logical split behind \(\beta_k = \bar{h} - h_k\) (since \(\kappa J_u \kappa = +J_u\) on \(\mathbb{C}_u^\perp\), \(S_3\) acts on \(\beta\) by \(\mathbb{R}^3 \cong \mathbf{1} \oplus V_{\mathrm{std}}\), so linear \(S_3\)-equivariance alone gives the 2-parameter family \(\beta_k(h) = d\,\bar{h} + c\,(\bar{h} - h_k)\)): (i) setting \((c, d) = (1, 1)\) *preserves* \(S_3\)-equivariance across all six \(G \in S_3\) yet breaks shift invariance \(D(h + \lambda\mathbf{1}) = D(h)\) and fails \(\mathfrak{tri}(\mathbb{O})\) membership and Leibniz (since \(\mathfrak{tri}(\mathbb{O})\) enforces \(\beta_1 + \beta_2 + \beta_3 = 0 \Rightarrow d = 0\) on \(\mathbb{C}_u^\perp\)); (ii) setting \((c, d) = (-1, 0)\) *preserves* both \(S_3\)-equivariance and shift invariance yet fails \(\mathfrak{tri}(\mathbb{O})\) membership and Leibniz (the mixed relation \(\alpha_1 + \beta_2 - \beta_3 = 0\) uniquely pins \(c = +1\)); (iii) negating \(\beta_1\) alone gives a mutated family \(D_{\mathrm{bad}}(h)\) that fails \(\mathfrak{tri}(\mathbb{O})\), Leibniz, and its own \(S_3\)-equivariance \(\operatorname{Ad}_C(D_{\mathrm{bad}}(h)) \neq D_{\mathrm{bad}}(C \cdot h)\) simultaneously.

---

## 4. Theorem 3 — \(\mathrm{Out}(\mathrm{Dynkin})\) classification, the Barton–Sudbery magic square, and the \(E_8\) innerness obstruction (`OP-17` attack (a))

### Theorem 3 (Exact `ℚ` verification in `checkDynkinOutE8ObstructionAndMagicSquare`)
1. **Exhaustive \(\mathrm{Out}(\mathfrak{g}) = \mathrm{Aut}(\mathrm{Dynkin})\) classification (over \(\mathbb{C}\) and compact real forms):** Across all \(31\) finite-type simple Cartan matrices through rank \(8\) (`A₁..A₈, B₂..B₈, C₃..C₈, D₄..D₈, E₆, E₇, E₈, F₄, G₂`), exact symmetrizer positive-definiteness (`symInertiaQ`) and exhaustive permutation search for \(P C P^{-1} = C\) confirm:
   - \(|\mathrm{Out}(A_1)| = 1\); \(|\mathrm{Out}(A_n)| = 2\) (\(n \ge 2\));
   - \(|\mathrm{Out}(B_n)| = |\mathrm{Out}(C_n)| = 1\);
   - **\(|\mathrm{Out}(D_4)| = 6\) (\(\cong S_3\)) — unique among all finite-dimensional simple Lie algebras over \(\mathbb{C}\) (and compact real simple Lie algebras)**;
   - \(|\mathrm{Out}(D_n)| = 2\) (\(n \ge 5\));
   - \(|\mathrm{Out}(E_6)| = 2\); **\(|\mathrm{Out}(E_7)| = |\mathrm{Out}(E_8)| = |\mathrm{Out}(F_4)| = |\mathrm{Out}(G_2)| = 1\)**.
   (All higher ranks \(A_n, B_n, C_n, D_n\) for \(n \ge 9\) have fixed Dynkin-graph topologies of automorphism orders \(2, 1, 1, 2\) respectively. Non-compact real forms can have larger \(\mathrm{Out}\); see §0.)

2. **Barton–Sudbery compact triality magic square (`arXiv:math/0203010`, §4.3 Theorem 4.4, Eqs. (4.22)–(4.26); cf. Baez 2002 §4.3):**
   *(Equation numbers follow the `arXiv:math/0203010` preprint.)* For any pair of normed division algebras \((\mathbb{K}_1, \mathbb{K}_2) \in \{\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\}^2\), the **compact** Lie algebra
   \[
   \mathfrak{L}_3(\mathbb{K}_1, \mathbb{K}_2) \;=\; \mathfrak{tri}(\mathbb{K}_1) \oplus \mathfrak{tri}(\mathbb{K}_2) \oplus 3(\mathbb{K}_1 \otimes \mathbb{K}_2)
   \]
   has exact dimension \(\dim \mathfrak{tri}(\mathbb{K}_1) + \dim \mathfrak{tri}(\mathbb{K}_2) + 3 d_1 d_2\), reproducing the compact Freudenthal–Tits magic square:
   \[
   \begin{pmatrix}
   3 & 8 & 21 & 52 \\
   8 & 16 & 35 & 78 \\
   21 & 35 & 66 & 133 \\
   52 & 78 & 133 & 248
   \end{pmatrix}
   \;=\;
   \begin{pmatrix}
   \mathfrak{so}(3) & \mathfrak{su}(3) & \mathfrak{sp}(3) & \mathfrak{f}_{4(-52)} \\
   \mathfrak{su}(3) & \mathfrak{su}(3)^2 & \mathfrak{su}(6) & \mathfrak{e}_{6(-78)} \\
   \mathfrak{sp}(3) & \mathfrak{su}(6) & \mathfrak{so}(12) & \mathfrak{e}_{7(-133)} \\
   \mathfrak{f}_{4(-52)} & \mathfrak{e}_{6(-78)} & \mathfrak{e}_{7(-133)} & \mathfrak{e}_{8(-248)}
   \end{pmatrix}.
   \]
   Note the real-form distinction: the magic square with two positive-definite division algebras yields **compact** \(\mathfrak{e}_{6(-78)} = \mathfrak{L}_3(\mathbb{C}, \mathbb{O})\) and compact \(\mathfrak{e}_{8(-248)} = \mathfrak{L}_3(\mathbb{O}, \mathbb{O})\), whereas Theorem 2's Lorentzian structure algebra \(\mathfrak{e}_{6(-26)} = \mathfrak{str}_0(\mathfrak{h}_3(\mathbb{O}))\) is the noncompact split-complex entry \(\mathfrak{L}_3(\mathbb{C}_s, \mathbb{O})\).

   In our symmetric triality convention (matching Pistol's `h_3(O)` layout), for \(x, y \in \mathbb{O}\) define the triality triple \(T_{x,y} = (T_1, T_2, T_3) \in \mathfrak{tri}(\mathbb{O})\) (Barton & Sudbery `arXiv:math/0203010` §4.1 Lemma 4.2, Eq. (4.3)) by
   \[
   T_1(z) = 4\bigl(\langle x, z \rangle y - \langle y, z \rangle x\bigr), \qquad
   T_2(z) = \bar{y}(xz) - \bar{x}(yz), \qquad
   T_3(z) = (zx)\bar{y} - (zy)\bar{x},
   \]
   with cyclic shift \(\sigma_1(T) = (T_1, T_2, T_3)\), \(\sigma_2(T) = (T_3, T_1, T_2)\), \(\sigma_3(T) = (T_2, T_3, T_1)\). Then on \(\mathfrak{e}_{8(-248)} = \mathfrak{L}_3(\mathbb{O}, \mathbb{O})\) (`248 = 28 + 28 + 192`), the exact integer-coefficient brackets
   - \([T^{(1)}, F_i(x \otimes y)] = F_i((T_i^{(1)} x) \otimes y)\), \([T^{(2)}, F_i(x \otimes y)] = F_i(x \otimes (T_i^{(2)} y))\),
   - \([F_i(x_1 \otimes y_1), F_i(x_2 \otimes y_2)] = \langle y_1, y_2 \rangle\,\sigma_i(T_{x_1, x_2})^{(1)} + \langle x_1, x_2 \rangle\,\sigma_i(T_{y_1, y_2})^{(2)}\),
   - \([F_i(x_1 \otimes y_1), F_j(x_2 \otimes y_2)] = F_k(\overline{x_1 x_2} \otimes \overline{y_1 y_2})\) for \((i, j, k)\) cyclic
   satisfy the Lie algebra axioms by Barton–Sudbery Theorem 4.4, and our script verifies directly over exact \(\mathbb{Q}\): (i) `rank = 28` span of \(\{T_{e_a, e_b}\}\) inside \(\mathfrak{tri}(\mathbb{O})\); (ii) exact antisymmetry across all \(248 \times 248\) pairs; (iii) exact Jacobi regression across \(455\) basis triples spanning all \(5\) summands plus \(20\) dense random \(248\)-dim triples (mutating `cDiag = +1 → −1` breaks Jacobi immediately); (iv) exact derived span \([\mathfrak{e}_8, \mathfrak{e}_8] = 248\) and negative-definite Killing diagonal entries (`−960` on \(\mathfrak{tri}(\mathbb{O})^{(1)}, \mathfrak{tri}(\mathbb{O})^{(2)}\); `−240` on all \(F_i(e_a \otimes e_b)\), certifying compactness); and (v) closure of the \(52\)-dim subalgebra \(\mathfrak{f}_{4(-52)} = \mathfrak{L}_3(\mathbb{R}, \mathbb{O})\) (`tri1 = 0`, `F_i` supported on `1 \otimes \mathbb{O}`).

3. **Resolution of `OP-17` attack (a) — exact rational inner \(S_3 \subset \mathrm{Int}(\mathfrak{e}_8)\):**
   Inside \(\mathfrak{L}_3(\mathbb{R}, \mathbb{R}) = \mathfrak{so}(3)_{\mathrm{tri}} \subset \mathfrak{f}_4 \subset \mathfrak{e}_8\), the three generators \(J_i = F_i(1 \otimes 1)\) (\(i = 1, 2, 3\)) satisfy \([J_i, J_j] = \varepsilon_{ijk} J_k\). Under the subalgebra \(\mathfrak{so}(3)_{\mathrm{tri}} \oplus \mathfrak{g}_2^{(1)} \oplus \mathfrak{g}_2^{(2)} \subset \mathfrak{e}_8\), the adjoint representation branches as
   \[
   248 \;=\; (1, 14, 1) \oplus (1, 1, 14) \oplus (3, 1, 1) \oplus (3, 7, 7) \oplus (5, 7, 1) \oplus (5, 1, 7) \quad (14 + 14 + 3 + 147 + 35 + 35 = 248),
   \]
   so the maximum \(\mathfrak{so}(3)_{\mathrm{tri}}\) spin is \(j = 2\) (weights \(m \in \{0, \pm 1, \pm 2\}\)). Consequently, setting \(D_C = \mathrm{ad}(J_1 + J_2 + J_3)\), \(D_{12} = \mathrm{ad}(J_1 - J_2)\), and \(D_k = \mathrm{ad}(J_k)\) (\(k = 1, 2, 3\)), we verify on **all \(248\) basis elements of \(\mathfrak{e}_8\)** the exact rational degree-\(5\) minimal polynomials:
   \[
   D_C(D_C^2 + 3)(D_C^2 + 12) = 0, \qquad D_{12}(D_{12}^2 + 2)(D_{12}^2 + 8) = 0, \qquad D_k(D_k^2 + 1)(D_k^2 + 4) = 0.
   \]
   Because every eigenvalue of \(D_C\) (resp. \(D_{12}\), \(D_k\)) is an integer multiple \(m \in \{0, \pm 1, \pm 2\}\) of \(i\sqrt{3}\) (resp. \(i\sqrt{2}\), \(i\)), the transcendental exponentials evaluate to **exact rational polynomials in \(\mathrm{ad}\)** with zero square roots or trigonometric approximations:
   \[
   \Phi_C \;=\; \exp\!\left(\frac{2\pi}{3\sqrt{3}}\,D_C\right) \;=\; I + \frac{3}{4} D_C + \frac{5}{8} D_C^2 + \frac{1}{12} D_C^3 + \frac{1}{24} D_C^4 \;\in\; \mathrm{Int}(\mathfrak{e}_8),
   \]
   \[
   \Phi_{T_{12}} \;=\; \exp\!\left(\frac{\pi}{\sqrt{2}}\,D_{12}\right) \;=\; I + \frac{4}{3} D_{12}^2 + \frac{1}{6} D_{12}^4 \;\in\; \mathrm{Int}(\mathfrak{e}_8),
   \]
   \[
   \Theta_k \;=\; \exp(\pi\,D_k) \;=\; I + \frac{8}{3} D_k^2 + \frac{2}{3} D_k^4 \;\in\; \mathrm{Int}(\mathfrak{e}_8) \qquad (k = 1, 2, 3).
   \]
   Verified identically on all \(248\) basis elements of \(\mathfrak{e}_8\) (plus dense random \(248\)-dim bracket-preservation checks):
   - \(\Phi_C^3 = \Phi_{T_{12}}^2 = (\Phi_C \Phi_{T_{12}})^2 = \Theta_k^2 = I\), and \(\Phi_C, \Phi_{T_{12}}, \Theta_k\) all preserve the \(\mathfrak{e}_8\) Lie bracket;
   - on **both** \(\mathfrak{tri}(\mathbb{O})^{(1)}\) and \(\mathfrak{tri}(\mathbb{O})^{(2)}\) simultaneously, \(\Phi_C(T_1, T_2, T_3) = (T_3, T_1, T_2)\) and \(\Phi_{T_{12}}(T_1, T_2, T_3) = (\kappa T_2 \kappa,\, \kappa T_1 \kappa,\, \kappa T_3 \kappa)\);
   - for each \(k = 1, 2, 3\), \(\Theta_k\) restricts on \(\mathfrak{f}_4 = \mathfrak{L}_3(\mathbb{R}, \mathbb{O})\) to the exact Cartan involution of \(\mathbb{O}\mathrm{P}^2 = F_4/\mathrm{Spin}(9)_k\) (`+1` on \(36\)-dim \(\mathfrak{so}(9)_k\), `−1` on \(16\)-dim complement).

   **Interpretation:** Attack (a) of `OP-17` is sharper than a mere negative remark. Triality does **not** disappear at \(F_4\) or \(E_8\): it is **absorbed from outer into inner**. What is an *outer* \(S_3\) symmetry on \(\mathrm{Spin}(8) \subset F_4\) (and on \(\mathrm{Spin}(8) \times \mathrm{Spin}(8) \subset E_8\)) becomes literally generated by the **inner** \(\mathrm{SO}(3)_{\mathrm{tri}} = \exp(\mathfrak{L}_3(\mathbb{R}, \mathbb{R}))\) subgroup inside \(\mathrm{Int}(F_4) \subset \mathrm{Int}(E_8)\). Thus any claim of an *outer* \(S_3\) symmetry of \(E_8\) itself is false (\(\mathrm{Out}(E_8) = 1\)), whereas the **location** of outer \(S_3\) triality is uniquely \(\mathfrak{tri}(\mathbb{O}) = D_4 \subset F_4 \subset E_8\), where the ambient exceptional groups internalize it.

---

## 5. Theorem 4 — Audit of the symmetrization ladder and four standing false controls

### 5.1 Audit of the symmetrization ladder (`outer triple → ℤ/2 → S₃`)
1. **Base rung \(\mathcal{S}_2\) (`W-0002`, `W-0034`):** On \(\Omega_{\mathcal{S}_2} = \{\mathrm{never}, \mathrm{later}, \mathrm{now}\}\) (`[0, 1, 2]`), the modalities computed from `sierpinski.mjs` satisfy \(\flat = [0, 0, 2] \neq [1, 1, 2] = \sharp\), \(\int = [0, 2, 2]\), \(\sharp \circ \int = \triangleright = [1, 2, 2] \neq [2, 2, 2] = \int \circ \sharp\), and \(\triangleright\) is non-invertible (\(\triangleright(1) = \triangleright(2) = 2\)). Thus the base outer triple \(\Box X \to X \to \bigcirc X\) is **strictly directed**, with zero \(\mathbb{Z}/2\) or \(S_3\) permutation symmetry.
2. **Replacing the disposed middle rung (`W-0006`):** Because the linear-doubling bridge `W-0006` is disposed (`notes/linear-bridge-attack.md`), it is **not** evidence for the middle \(\mathbb{Z}/2\) step. Instead, two genuinely established \(\mathbb{Z}/2\) involutions exist on the summit algebra itself: (i) **Theorem 2's idempotent stabilizer** \(\mathrm{Stab}_{S_3}(e_3) = \langle T_{12} \rangle \cong \mathbb{Z}/2\) swapping the two transverse \(\mathrm{Spin}(8)\) chiral spinor slots \(P_1(\mathbb{O}) \leftrightarrow P_2(\mathbb{O})\) while preserving the Lorentzian vector block \(V_0(e_3) \cong \mathbb{R}^{9,1}\) setwise (direction **downward** by symmetry breaking \(S_3 \to \mathbb{Z}/2\)), and (ii) **Track 2B's Cayley–Dickson \(\mathbb{Z}_2\)-reflection \(\gamma\)** (`W-0042`), which splits \(27 = 15_+ \oplus 12_-\) and bridges \(E_{6(-26)} \leftrightarrow E_{6(6)}\) (orthogonal to \(S_3\), commuting with \(C\), \(T_{23}\), and \(T_{12}\), verified explicitly over \(\mathbb{Q}\)). Neither proves a dynamical "upward symmetrization" mechanism turning \(\Box \to \mathrm{id} \to \bigcirc\) into \(S_3\); the ladder is an **ordering of symmetry groups** (`1 ⊂ ℤ/2 ⊂ S₃`), not an established functor from \(\mathcal{S}_2\) to \(\mathfrak{h}_3(\mathbb{O})\).
3. **`OP-22` arrow-of-time tension:** Because \(S_3 = \langle C, T_{23} \rangle\) acts transitively on \(\{e_1, e_2, e_3\}\) and on the three \(\mathrm{Spin}(9)_k\) / \(\mathrm{Spin}_0(9, 1)_k\) embeddings, any \(S_3\)-invariant state on \(\mathfrak{h}_3(\mathbb{O})\) has equal diagonal weights \(a_1 = a_2 = a_3\) and **cannot** isolate a single Lorentzian frame \(V_0(e_k) \cong \mathbb{R}^{9,1}\), a distinguished becoming slot, or a time orientation. Recovering Lorentzian kinematics requires breaking \(S_3 \to \mathbb{Z}/2\) (selecting \(e_k\)) and supplying the time-orientation policy identified in `W-0007` / `W-0040`.

### 5.2 Four standing false controls (`checkSymmetrizationLadderAndFourFalseControls`)

| # | False control | Exact `ℚ`/`ℤ` result | Hypothesis violated & what it rules out |
|---|---|---|---|
| **FC1** | **Split Albert \(\mathfrak{h}_3(\mathbb{O}_s)\)** (`ε = (-1, -1, +1)`) | \(\dim \mathfrak{tri}(\mathbb{O}_s) = \mathbf{28}\) (bare trilinear `30`), all `28` certified Jordan derivations, \(C, T_{23}, T_{12}\) certified Jordan automorphisms, trace inertia **\((16, 12)\)** = \(\mathfrak{so}(4, 4)\), \(\mathrm{rank}(\pi_k) = 28\), \(\dim \mathrm{Hom}_{\mathfrak{tri}(\mathbb{O}_s)}(\rho_i, \rho_j) = \delta_{ij}\) (faithful **outer \(S_3\) survives**!) | Violates **Euclidean positivity / formal reality** (`W-0023`, `W-0041`). Proves that \(S_3\) triality alone does **not** select compact \(\mathfrak{so}(8)\) or Euclidean \(\mathfrak{h}_3(\mathbb{O})\) over split \(\mathfrak{so}(4,4)\) / \(\mathfrak{h}_3(\mathbb{O}_s)\). |
| **FC2** | **Sedenions \(\mathbb{S}_{16}\)** (`ε = (-1,-1,-1,-1)`) | **Surprise:** cyclic flexibility \(\mathrm{Re}((xy)z) = \mathrm{Re}(x(yz)) = \mathrm{Re}((yz)x)\) **still holds on all \(16^3 = 4{,}096\) basis triples** (Schafer 1954)! Yet \(\dim \mathfrak{tri}(\mathbb{S}_{16}) = \mathbf{16}\) (derived `14` explicitly certified equal to diagonal \(\mathrm{Der}(\mathbb{O}) = \mathfrak{g}_2\) — ruling out \(\mathfrak{su}(3) \oplus \mathfrak{su}(2)^2\) — plus `2`-dim center, inertia `(0, 16)`, i.e. \(\mathfrak{g}_2 \oplus \mathfrak{u}(1)^2\), \(\mathrm{rank}(\pi_k) = 16 \ll 120 = \dim \mathfrak{so}(16)\) and \(< 28\)); direct Jordan-identity failure witness verified in this module. | Violates **alternativity / composition-algebra norm multiplicativity** (zero divisors). Rules out claiming cyclic trilinear symmetry alone is octonion-exclusive, while showing exact triality symmetry collapses catastrophically above \(\mathbb{O}\). |
| **FC3** | **\(d = 3\) real rung \(\mathfrak{h}_3(\mathbb{R})\)** (`W-0007`; `OP-17` attack (b)) | \(\dim \mathfrak{tri}(\mathbb{R}) = \mathbf{0}\), \(\dim \mathrm{Der}(\mathfrak{h}_3(\mathbb{R})) = 3\) (\(\mathfrak{so}(3)\), solved directly over \(\mathbb{Q}\)), \(\mathrm{Stab}_{\mathfrak{so}(3)}(e_k) = \mathfrak{so}(2)\) (`dim 1`), \(|\mathrm{Out}(A_1)| = 1\) (over \(\mathbb{C}\) / compact \(\mathfrak{su}(2)\)). | Confirms `OP-17` attack (b): bare \(S_3\) permutation of a real trilinear \(x_1 x_2 x_3\) exists already at \(d = 3\) (`W-0007`), so **only** simple non-abelian outer \(S_3\) triality (`D_4 = so(8)`) is summit-exclusive. |
| **FC4** | **\(d = 24\) rootless Leech lattice \(\Lambda_{24}\)** (`OP-17` attack (d) & `S17`; Conway–Sloane 1999 Ch. 4 §11 & Ch. 10) | Exact `[24, 12, 8]` self-dual extended binary Golay code \(\mathcal{G}_{24}\) (`4,096` codewords, exact weight enumerator \(1 + 759 x^8 + 2576 x^{12} + 759 x^{16} + x^{24}\); 1-bit mutation breaks min weight `8`). Exact upper-triangular \(24 \times 24\) HNF \(\mathbb{Z}\)-basis \(B\) of \(\sqrt{8}\Lambda_{24}\) has \(\det(B) = 8^{12}\), giving Gram matrix \(G_\Lambda = \tfrac{1}{8} B B^\top\) with \(\det(G_\Lambda) = 1\) (even unimodular), **exact `0` norm-2 roots** (vs. \(E_8^{\oplus 3}\)'s `720` roots), exhaustive square-partition check for norms `16` & `32`, and **all `196,560` minimal norm-4 vectors** (`1,104 + 97,152 + 98,304`) certified directly via `norm2 === 32 && inLeech8(v)`. | Violates **root-system / Jordan-cubic structure**: rank-24 even unimodularity does **not** force roots (23 of the 24 Niemeier lattices have roots, e.g. \(E_8^{\oplus 3}\) has `720`, whereas \(\Lambda_{24}\) is rootless — zero roots, trivial Weyl reflection group, and no non-abelian rank-24 current algebra in the associated lattice VOA). Proves bare \(24 = 3 \times 8\) lattice tripling alone does not force exceptional Lie symmetry (`S17` control). |

*Short analytic proof of square-partition exhaustiveness in FC4 (machine-checked by `enumerateUniformParitySquareShapes`):* Every \(x \in \sqrt{8}\Lambda_{24}\) has uniform coordinate parity (`x_i ≡ 0` or `1 mod 2` for all \(i\)) and satisfies \(\|x\|^2 = 8\|v\|^2\).
- **Norm \(2\) (\(\|x\|^2 = 16\)):** Odd coordinates have \(\sum x_i^2 \ge 24 > 16\), impossible. Even coordinates (`x_i = 2 y_i`, \(\sum y_i^2 = 4\)) must have `y_i ∈ {0, ±1, ±2}`: either `(±4, 0^{23})` (violates \(\sum x_i \equiv 0 \pmod 8\)) or `(±2)^4, 0^{20}` (support size \(4\), impossible since every nonzero Golay codeword in \(\mathcal{G}_{24}\) has weight \(\ge 8\)). Hence **\(0\) roots**.
- **Norm \(4\) (\(\|x\|^2 = 32\)):** Odd coordinates must have \(\sum x_i^2 = 32\) with \(24\) odd squares: replacing one `1` by `3` adds `8`, so the unique odd shape is `((±3)^1, (±1)^{23})` (`24 × 2^{12} = 98,304` vectors: one sign bit fixed by \(\sum x_i \equiv 4m \pmod 8\), remaining signs determined by \(\mathcal{G}_{24}\)). Even coordinates (`\sum y_i^2 = 8`) have shapes: `((±4)^2, 0^{22})` (`\binom{24}{2} \cdot 2^2 = 1,104` vectors, all with \(\sum x_i \equiv 0 \pmod 8\)); `((±2)^8, 0^{16})` (`759 \cdot 2^7 = 97,152` vectors supported on weight-8 octads with even minus-sign count); whereas `(±4, (±2)^4, 0^{19})` and `(±4, (±2)^2, ...)` fail the Golay min-weight `8` or parity-sum constraints (all `1,104 + 97,152 + 98,304 = 196,560` vectors pass `norm2 === 32 && inLeech8(v)`).

---

## 6. What remains open on `OP-17` and `OP-22`

- **Resolved algebraically:** Every attack (a)–(d) of `OP-17` now has a typed theorem and exact-\(\mathbb{Q}/\mathbb{Z}\) verification: outer \(S_3\) lives uniquely at \(\mathfrak{tri}(\mathbb{O}) = D_4\), becomes strictly inner via \(\mathrm{SO}(3)_{\mathrm{tri}} \subset \mathrm{Int}(F_4) \subset \mathrm{Int}(E_8)\), breaks \(S_3 \to \mathbb{Z}/2\) upon selecting one Peirce idempotent \(e_k\) to yield the \(d = 10\) Lorentzian lift \(\mathfrak{so}(9,1)_k \subset \mathfrak{e}_{6(-26)}\), and is sharply separated from split \(\mathbb{O}_s\), sedenions \(\mathbb{S}_{16}\), \(d = 3\), and rootless \(\Lambda_{24}\).
- **Still open (do not conflate with Theorems 1–4):**
  1. **No upward functor from \(\mathcal{S}_2\) to \(\mathfrak{h}_3(\mathbb{O})\):** The symmetrization ladder `outer triple → ℤ/2 → S₃` is an organizational comparison of symmetry groups, not a derived categorical functor connecting the modal ladder (`spec/00–02`) to the exceptional Jordan algebra.
  2. **Dynamical breaking of \(S_3 \to \mathbb{Z}/2\) and arrow of time (`OP-22`):** Nothing inside `F_4` or `E_{6(-26)}` selects which of the three \(S_3\)-conjugate idempotents \(e_k\) (or which complex unit \(u \in S^6\) in `W-0035`, or which time orientation in `W-0040`) becomes distinguished.

---

## 7. Primary sources audited

1. **J. C. Baez** (2002), *The Octonions*, Bull. Amer. Math. Soc. 39 (2002), 145–205, `arXiv:math/0105155` — §2.4 (normed trialities, \(\mathrm{Out}(\mathrm{Spin}(8)) \cong S_3\)), §3.4 (\(\mathfrak{h}_3(\mathbb{O})\)), §4.1 (\(G_2\)), §4.2 (\(F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))\), \(\mathbb{O}\mathrm{P}^2 = F_4/\mathrm{Spin}(9)\), Theorem 5), §4.3 (Magic Square).
2. **C. H. Barton & A. Sudbery** (2003), *Magic squares and matrix models of Lie algebras*, Adv. Math. 180 (2003), 596–647, `arXiv:math/0203010` — §4.1 Lemma 4.1, Lemma 4.2 & Eq. (4.3) (\(T_{x,y}\)), Lemma 4.3 (\(\theta\)), Theorem 4.1 & Eq. (4.11); §4.3 Theorem 4.4 & Eqs. (4.22)–(4.26) (triality magic square \(\mathfrak{L}_3(\mathbb{K}_1, \mathbb{K}_2)\); equation numbering follows `arXiv:math/0203010`).
3. **J. C. Baez & J. Huerta** (2010), *Division algebras and supersymmetry I*, `arXiv:0909.0551` — \(d = 3, 4, 6, 10\) spinor-vector trilinears (`W-0040`).
4. **J. H. Conway & N. J. A. Sloane** (1999), *Sphere Packings, Lattices and Groups* (3rd ed., Springer) — Ch. 4 §11 & Ch. 10 (extended binary Golay code \(\mathcal{G}_{24}\), Leech lattice \(\Lambda_{24}\) unimodularity, rootlessness, and \(196{,}560\) minimal vectors).
5. **J. Faraut & A. Korányi** (1994), *Analysis on Symmetric Cones* (Oxford Univ. Press) — Ch. III–IV (Peirce decomposition of Euclidean Jordan algebras).
6. **R. D. Schafer** (1954), *On the algebras formed by the Cayley–Dickson process*, Amer. J. Math. 76 (1954), 435–446 — flexibility of all Cayley–Dickson algebras (including \(\mathbb{S}_{16}\)) and \(\mathrm{Der}(\mathbb{S}_{16}) \cong \mathfrak{g}_2\).
