# Lifting the Reading 1 / Reading 2 Wall Beyond One Real \(\mathfrak{h}_3(\mathbb{O})\)

Thread P Track 4B ([Issue #35](https://github.com/dm0-tech/pistol/issues/35); target wiki entry `W-0045`, building on `W-0044` / Track 4A). Machine-checked over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) in `examples/src/reading-boundary-enlargements.mjs` (`node examples/run.mjs` under `[W-0045]`).

Status: **Theorem 1 complete and machine-verified over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\)**; Theorems 2–4 planned on this branch (`thread-p/reading-boundary-and-enlargements`) per [Issue #35](https://github.com/dm0-tech/pistol/issues/35).

---

## 0. Question, scope, and verdict for Theorem 1

Track 4A (`W-0044`, Theorem 3) proved that inside a single real exceptional Jordan algebra \(\mathfrak{h}_3(\mathbb{O})\), the canonical symmetry intersection
\[
\mathfrak{g}_{12} = (\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}) \cap \mathfrak{so}(9)_1 = \mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_{\mathrm{ew}} \oplus \mathfrak{u}(1)_Y \subset \mathfrak{f}_4
\]
splits across a sharp two-reading wall:

- **Reading 1 (internal gauge on real \(\mathfrak{h}_3(\mathbb{O})\)):** \(\mathfrak{g}_{12}\) acts on the real \(16\)-dimensional Peirce spinor \(V_{1/2}(e_1) = F_{31}(\mathbb{O}) \oplus F_{12}(\mathbb{O})\) as a non-chiral real representation (zero right-handed \(\mathrm{SU}(2)\)-singlets and zero hypercharges \(|Y| = \tfrac{2}{3}, 1\)).
- **Reading 2 (4D Lorentz + internal gauge inside real \(\mathfrak{e}_{6(-26)}\)):** \(\mathfrak{su}(2)_{\mathrm{ew}}\) is literally the spatial rotation subalgebra \(\mathfrak{so}(3) \subset \mathfrak{so}(3,1)_1 = \mathfrak{su}(2)_{\mathrm{ew}} \oplus \mathcal{B}_{3,1} \subset \mathfrak{so}(9,1)_1 \subset \mathfrak{e}_{6(-26)}\), so \(\mathrm{Cent}_{\mathfrak{e}_{6(-26)}}(\mathfrak{so}(3,1)_1) = \mathfrak{su}(4) \oplus \mathfrak{so}(1,1)\) leaves **zero** internal weak \(\mathfrak{su}(2)_L\).

**Theorem 1 tests the first two canonical enlargements above a single real \(\mathfrak{h}_3(\mathbb{O})\):**
1. **Complexification \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) with compact \(\mathfrak{e}_{6(-78)} \subset \mathfrak{e}_6(\mathbb{C})\)** ([Boyle 2020 / J. Math. Phys. 67, 071701, 2026](https://arxiv.org/html/2006.16265v2); [Baez–Bokor–Boyle 2026](https://arxiv.org/pdf/2607.10833); [Schwarz 2026](https://arxiv.org/html/2612.46696v1)), and
2. **The \(56\)-dimensional Freudenthal–Tits triple system \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O})) = \mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O}) \oplus \mathbb{R} \oplus \mathbb{R}\) with real conformal symmetry \(\mathfrak{e}_{7(-25)}\)** (`dim 133`, maximal compact \(\mathfrak{k}_{79} = \mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1)\); [Borsten–Duff–Ferrara–Marrani–Rubens 2011](https://arxiv.org/pdf/1108.0908); [Dray–Manogue–Wilson 2013](https://arxiv.org/pdf/1311.0341v1); [Marrani–Qiu–Shih–Tagliaferro–Zumino 2013](https://arxiv.org/pdf/1208.0013); [Marrani 2015](https://arxiv.org/pdf/1509.01031v1); [Günaydin 2024](https://arxiv.org/pdf/2411.04049v1)).

**Verdict of Theorem 1 (asymmetric lift vs exhaustive real \(\mathfrak{e}_{7(-25)}\) wall):**

| Enlargement | Reading 1 (chiral internal SM generation) | Reading 2 (simultaneous 4D Lorentz \(\mathfrak{so}(3,1)\) + compact \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_Y\) + spin-\(\tfrac{1}{2}\) fermions) |
|---|---|---|
| Real \(\mathfrak{h}_3(\mathbb{O})\), \(\mathfrak{f}_4 \subset \mathfrak{e}_{6(-26)}\) (`W-0044`) | **Blocked** (non-chiral real `16`, no RH singlets, no \(|Y|=\tfrac{2}{3},1\)) | **Blocked** (`Cent(so(3,1)_1) = su(4) + so(1,1)`, zero internal \(\mathfrak{su}(2)_L\)) |
| Complexified \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\), compact \(\mathfrak{e}_{6(-78)} \subset \mathfrak{e}_6(\mathbb{C})\) | **COMPLETELY LIFTED** — exact Wick rotation of \(\mathfrak{so}(3,1)_1\) yields compact \(\mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \oplus \mathfrak{u}(1)_{B-L} \subset \mathfrak{so}(10)_1 \subset \mathfrak{e}_{6(-78)}\); all `16` exact \(\mathbb{Q}[i]\) eigenvectors of \(V_{1/2}(e_1)_{\mathbb{C}}\) give one complete chiral SM generation with \(\sum Y = \sum Y^3 = \sum_L Y = \sum_c Y = 0\) and exact \(\mathbb{Z}_6\) center | **Blocked** — diagonal \(\mathfrak{so}(3,1)_1 \subset \mathfrak{e}_6(\mathbb{C})\) leaves abelian \(\mathbb{C}^2\) with \(\mathfrak{su}(3)_c\) (zero \(\mathfrak{su}(2)_L\)); chiral \(\mathfrak{sl}(2,\mathbb{C})_R\) spares compact \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_{B-L}\) at the exact cost \(C_2(\mathfrak{su}(2)_R) = 0\) on all `8` \(\mathrm{SU}(2)_L\)-doublets (making \(Q_L, L_L\) spin-0 scalars) |
| Real 56-dim \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\), \(\mathfrak{e}_{7(-25)}\) (`dim 133`) | **COMPLETELY LIFTED** inside maximal compact \(\mathfrak{k}_{79} = \mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1) \subset \mathfrak{e}_{7(-25)}\), where center \(Z_0 = \tilde{I}_3 - \hat{I}_3\) supplies the exact complex structure on \(\mathbf{56}_{\mathbb{R}} = \mathbf{27}_{\mathbb{C}} \oplus \mathbf{1}_{\mathbb{C}}\) | **EXHAUSTIVELY BLOCKED** — \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c) = \mathfrak{su}(3,3)\) (`dim 35`, inertia `(18,17)`). Every embedding \(\mathfrak{so}(3,1) \hookrightarrow \mathfrak{su}(3,3)\) falls into exactly three classes on \(\mathbb{C}^{3,3}\): (i) **Dirac** `(2,2)+(1,1)` (`32` spin-\(\tfrac{1}{2}\) states on `56`, but centralizer is non-compact \(\mathfrak{sl}(2,\mathbb{R}) \oplus \mathfrak{so}(1,1) \oplus \mathfrak{u}(1)_Y\), maximal compact abelian \(\mathfrak{u}(1)^2\), zero compact \(\mathfrak{su}(2)_L\)); (ii) **Vector** `(3,1)+(0,2)` (compact centralizer \(\mathfrak{su}(2)_R \oplus \mathfrak{u}(1)\), but Casimir \(C_2(C_2 + 2 I_{56}) = 0\): `36` spin-1 + `20` spin-0 and **zero** spin-\(\tfrac{1}{2}\) fermions); (iii) **Adjoint** `(3,3)` (zero \(\mathfrak{su}(2)\) and zero spin-\(\tfrac{1}{2}\)) |

**Structural takeaway for Thread P:** Enlarging one real \(\mathfrak{h}_3(\mathbb{O})\) to complexified \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) or real \(56\)-dimensional \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) **solves Reading 1 completely** (and realizes Boyle's compact \(\mathfrak{e}_{6(-78)}\) canonically inside the maximal compact \(\mathfrak{k}_{79} \subset \mathfrak{e}_{7(-25)}\)), yet **fails Reading 2 unconditionally** across all embeddings of \(\mathfrak{so}(3,1)\) commuting with \(\mathfrak{su}(3)_c\). In real \(\mathfrak{e}_{7(-25)}\), the extra \(3\)-dimensional symmetry commuting with spinorial \(\mathfrak{so}(3,1)_1 \oplus \mathfrak{su}(3)_c\) is the **non-compact 4D electric-magnetic S-duality algebra \(\mathfrak{sl}(2, \mathbb{R}) = \mathrm{span}\{\tilde{e}_1, \hat{e}_1, [\tilde{e}_1, \hat{e}_1]\}\)** — not compact electroweak \(\mathfrak{su}(2)_L\). Simultaneous spin-\(\tfrac{1}{2}\) Lorentz covariance and compact \(\mathrm{SM} = \mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_Y\) therefore requires stepping beyond \(\mathfrak{e}_{7(-25)}\) to Theorem 2 (\(\mathfrak{e}_{8(-24)}\) / Distler–Garibaldi / \(S_3\) triality) or external spacetime tensoring (Theorem 3).

---

## 1. Exact \(\mathbb{Q}\) construction of \(56\)-dim \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) and \(133\)-dim \(\mathfrak{e}_{7(-25)}\)

Let \(\mathfrak{h}_3(\mathbb{O})\) carry the `W-0040`–`W-0044` Pistol Fano basis (`27` elements: \(e_1, e_2, e_3\), \(F_{23}(e_0\dots e_7)\), \(F_{31}(e_0\dots e_7)\), \(F_{12}(e_0\dots e_7)\)) with trace inner product \(\langle A, B \rangle = \mathrm{Tr}(A \circ B)\) (`GRAM27 = diag(1, 1, 1, 2, ..., 2)`), Freudenthal cross product
\[
A \times B = 2(A \circ B) - \mathrm{Tr}(A) B - \mathrm{Tr}(B) A + (\mathrm{Tr}(A)\mathrm{Tr}(B) - \langle A, B \rangle) I_3,
\]
adjoint \(A^\# = \tfrac{1}{2}(A \times A)\), and cubic norm \(\det(A) = \tfrac{1}{3}\langle A, A^\# \rangle\).

Define the \(56\)-dimensional real Freudenthal–Tits triple system
\[
\mathcal{F}(\mathfrak{h}_3(\mathbb{O})) = \mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O}) \oplus \mathbb{R} \oplus \mathbb{R} \ni p = (X, Y, \xi, \eta),
\]
equipped with the skew-symmetric symplectic form and degree-4 Freudenthal quartic invariant ([Borsten et al. 2011](https://arxiv.org/pdf/1108.0908), §2; [Dray–Manogue–Wilson 2013](https://arxiv.org/pdf/1311.0341v1), §2; [Marrani et al. 2013](https://arxiv.org/pdf/1208.0013), §2):
\[
\Omega\bigl((X_1, Y_1, \xi_1, \eta_1), (X_2, Y_2, \xi_2, \eta_2)\bigr) = \langle X_1, Y_2 \rangle - \langle Y_1, X_2 \rangle + \xi_1 \eta_2 - \eta_1 \xi_2,
\]
\[
I_4(X, Y, \xi, \eta) = 4\langle X^\#, Y^\# \rangle - 4 \xi \det(X) - 4 \eta \det(Y) - \bigl(\langle X, Y \rangle - \xi \eta\bigr)^2.
\]

The Kantor–Koecher–Tits 3-graded Lie algebra \(\mathfrak{e}_{7(-25)} = \mathfrak{g}_{-1} \oplus \mathfrak{g}_0 \oplus \mathfrak{g}_{+1}\) (`27 + 79 + 27 = 133`) acts by explicit exact-rational \(56 \times 56\) matrices:
- **\(\mathfrak{f}_4 = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\) (`52` dims):** \(D \mapsto (D X,\, D Y,\, 0,\, 0)\).
- **Traceless Jordan multiplications \(L_A\) (`26` dims, \(\mathrm{Tr}(A) = 0\)):** \(L_A \mapsto (L_A X,\, -L_A Y,\, 0,\, 0)\).
- **Grading element \(H_0\) (`1` dim):** \(H_0(X, Y, \xi, \eta) = (X,\, -Y,\, -3\xi,\, +3\eta)\).
- **\(\mathfrak{g}_{-1} = \{\tilde{A} : A \in \mathfrak{h}_3(\mathbb{O})\}\) (`27` dims):** \(\tilde{A}(X, Y, \xi, \eta) = (A \times Y,\, \xi A,\, 0,\, \langle A, X \rangle)\).
- **\(\mathfrak{g}_{+1} = \{\hat{B} : B \in \mathfrak{h}_3(\mathbb{O})\}\) (`27` dims):** \(\hat{B}(X, Y, \xi, \eta) = (\eta B,\, B \times X,\, \langle B, Y \rangle,\, 0)\).

**Proposition 1.1 (exact \(\mathbb{Q}\) certification of \(\mathfrak{e}_{7(-25)}\) and \(\mathfrak{k}_{79} = \mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1)\)).**
Over exact `BigInt` \(\mathbb{Q}\) in `checkComplexifiedAndFreudenthalE7Boundary()`:
1. The `133` explicit matrices are linearly independent and close under the Kantor–Koecher–Tits 3-grading: \([\tilde{A}, \tilde{B}] = 0\) (all `351` pairs), \([\hat{A}, \hat{B}] = 0\) (all `351` pairs), all `729` commutators \([\tilde{A}, \hat{B}]\) lie in \(\mathfrak{g}_0 = \mathfrak{f}_4 \oplus L_{\mathfrak{h}_3(\mathbb{O})_0} \oplus \mathbb{R} H_0\), and \([\mathfrak{g}_0, \tilde{\mathfrak{h}}_3] \subset \tilde{\mathfrak{h}}_3\), \([\mathfrak{g}_0, \hat{\mathfrak{h}}_3] \subset \hat{\mathfrak{h}}_3\).
2. Every generator \(M\) preserves \(\Omega\) identically (\((\Omega M)^T = \Omega M\); negating the \(\xi\eta\) sign of \(\Omega\) is rejected) and annihilates the Freudenthal quartic invariant \(dI_4|_p(M p) = 0\) at dense rational test points \(p \in \mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) (flipping the quartic sign in \(I_4\) is rejected).
3. The exact trace-form Sylvester inertia of \(\mathfrak{e}_{7(-25)}\) on \(\mathbb{R}^{56}\) is **`(54, 79, 0)`**, certifying the non-compact real form \(\mathfrak{e}_{7(-25)}\) of signature \(54 - 79 = -25\).
4. The maximal compact subalgebra \(\mathfrak{k}_{79} = \mathfrak{f}_4 \oplus \{\tilde{A} - \hat{A} : A \in \mathfrak{h}_3(\mathbb{O})\}\) has exact inertia **`(0, 79, 0)`** and a `1`-dimensional center spanned by \(Z_0 = \tilde{I}_3 - \hat{I}_3\). Its square satisfies the exact minimal polynomial \((Z_0^2 + I_{56})(Z_0^2 + 9 I_{56}) = 0\) with eigenspace dimensions `54` (complexifying \(\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O}) \cong \mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) via \(J = Z_0|_{54}\)) and `2` (complexifying \(\mathbb{R} \oplus \mathbb{R} \cong \mathbb{C}\) via \(\tfrac{1}{3} Z_0|_2\)). Hence \(\mathfrak{k}_{79} = \mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1)\), canonically embedding Boyle's compact \(\mathfrak{e}_{6(-78)}\) inside \(\mathfrak{e}_{7(-25)}\) with \(\mathbf{56}_{\mathbb{R}} \cong \mathbf{27}_{\mathbb{C}} \oplus \mathbf{1}_{\mathbb{C}}\).

---

## 2. Theorem 1 proofs: Reading 1 lift, Reading 2 exhaustive no-go, and false controls

### 2.1 Part A: Reading 1 completely lifted on \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) via compact \(\mathfrak{e}_{6(-78)}\)

Complexifying the `27`-dimensional Jordan module \(\mathfrak{h}_3(\mathbb{O}) \mapsto \mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) replaces the non-compact real form \(\mathfrak{e}_{6(-26)} = \mathfrak{f}_4 \oplus L_{\mathfrak{h}_3(\mathbb{O})_0}\) (inertia `(26, 52, 0)`) by its compact dual
\[
\mathfrak{e}_{6(-78)} = \mathfrak{f}_4 \oplus i L_{\mathfrak{h}_3(\mathbb{O})_0} \subset \mathfrak{e}_6(\mathbb{C}) \qquad (\dim = 78,\ \text{inertia } (0, 78, 0)),
\]
equivalently realized over \(\mathbb{R}\) inside \(\mathfrak{k}_{79} \subset \mathfrak{e}_{7(-25)}\) as \(\mathfrak{f}_4 \oplus \{\tilde{A} - \hat{A} : \mathrm{Tr}(A) = 0\}\).

**Proposition 2.1 (Wick rotation of `W-0044`'s \(\mathfrak{so}(3,1)_1\) and complete chiral SM generation on \(V_{1/2}(e_1)_{\mathbb{C}}\)).**
Fix the primitive idempotent \(e_1 \in \mathfrak{h}_3(\mathbb{O})\) and unit imaginary octonion \(u = e_1 \in S^6\) (determining color \(\mathfrak{su}(3)_c = \mathrm{Stab}_{\mathfrak{f}_4}(\mathfrak{h}_3(\mathbb{C}_{e_1}))\) of dimension `8`). Over exact \(\mathbb{Q}[i]\):
1. Stabilizing \(e_1\) inside \(\mathfrak{e}_{6(-78)}\) gives compact \(\mathfrak{so}(10)_1 = \mathfrak{so}(9)_1 \oplus i L_{\mathfrak{h}_2(\mathbb{O})_0}\) (`dim 45`, trace-form inertia `(0, 45, 0)`).
2. `W-0044`'s 4D Lorentz subalgebra \(\mathfrak{so}(3,1)_1 = \mathrm{span}\{R_a, K_a\}\) (`R_x = -[L_{E_{23}(e_1)}, L_{e_2-e_3}]`, `R_y = -[L_{e_2-e_3}, L_{E_{23}(1)}]`, `R_z = -[L_{E_{23}(1)}, L_{E_{23}(e_1)}]`, `K_x = L_{E_{23}(1)}`, `K_y = L_{E_{23}(e_1)}`, `K_z = L_{e_2-e_3}`) Wick-rotates into two commuting compact \(\mathfrak{su}(2)\) factors inside \(\mathfrak{so}(10)_1\):
   \[
   L_a = \tfrac{1}{2}(R_a + i K_a), \qquad R'_a = \tfrac{1}{2}(R_a - i K_a) \qquad (a = 1, 2, 3),
   \]
   satisfying \([L_a, L_b] = \varepsilon_{abc} L_c\), \([R'_a, R'_b] = \varepsilon_{abc} R'_c\), \([L_a, R'_b] = 0\), and commuting with all `8` generators of \(\mathfrak{su}(3)_c\).
3. Exact centralizers inside compact \(\mathfrak{so}(10)_1\) and \(\mathfrak{e}_{6(-78)}\) recover the Pati–Salam left-right algebra and Boyle's trinification ([Boyle 2020/2026](https://arxiv.org/html/2006.16265v2), §3; [Baez–Bokor–Boyle 2026](https://arxiv.org/pdf/2607.10833), §4):
   \[
   \mathrm{Cent}_{\mathfrak{so}(10)_1}(\mathfrak{su}(3)_c) = \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \oplus \mathfrak{u}(1)_{B-L} \quad (\dim 7,\ (0,7)),
   \]
   \[
   \mathrm{Cent}_{\mathfrak{e}_{6(-78)}}(\mathfrak{su}(3)_c) = \mathfrak{su}(3)_L \oplus \mathfrak{su}(3)_R \quad (\dim 16,\ (0,16)).
   \]
4. With Hermitian Cartan operators \((C_1, C_2)\) for \(\mathfrak{su}(3)_c\), \(T_{3L} = i L_z\), \(T_{3R} = -i R'_z\), normalized \(B - L\) spanning the `1`-dim center of \(\mathrm{Cent}_{\mathfrak{so}(10)_1}(\mathfrak{su}(3)_c)\), and \(Y = T_{3R} + \tfrac{1}{2}(B - L)\), the `16`-dimensional complex Peirce spinor \(V_{1/2}(e_1)_{\mathbb{C}} = F_{31}(\mathbb{O})_{\mathbb{C}} \oplus F_{12}(\mathbb{O})_{\mathbb{C}}\) decomposes into `16` linearly independent exact \(\mathbb{Q}[i]\) simultaneous eigenvectors reproducing **one complete chiral Standard Model generation** (with right-handed neutrino):

| Multiplet | Exact \(\mathbb{Q}[i]\) eigenvectors in \(V_{1/2}(e_1)_{\mathbb{C}}\) | \(\mathfrak{su}(3)_c\) | \(T_{3L}\) | \(T_{3R}\) | \(B - L\) | \(Y = T_{3R} + \tfrac{1}{2}(B-L)\) | Count |
|---|---|---|---|---|---|---|---|
| \(Q_L\) | \(F_{31}(e_2 - i e_3),\, F_{31}(e_4 - i e_5),\, F_{31}(e_6 + i e_7)\) and \(F_{12}(\cdots)\) | \(\mathbf{3}\) | \(\pm \tfrac{1}{2}\) | \(0\) | \(+\tfrac{1}{3}\) | \(+\tfrac{1}{6}\) | `6` |
| \(L_L\) | \(F_{31}(1 - i e_1),\ F_{12}(1 + i e_1)\) | \(\mathbf{1}\) | \(\pm \tfrac{1}{2}\) | \(0\) | \(-1\) | \(-\tfrac{1}{2}\) | `2` |
| \(u_R^c\) | \(F_{12}(e_2 + i e_3),\, F_{12}(e_4 + i e_5),\, F_{12}(e_6 - i e_7)\) | \(\overline{\mathbf{3}}\) | \(0\) | \(-\tfrac{1}{2}\) | \(-\tfrac{1}{3}\) | \(-\tfrac{2}{3}\) | `3` |
| \(d_R^c\) | \(F_{31}(e_2 + i e_3),\, F_{31}(e_4 + i e_5),\, F_{31}(e_6 - i e_7)\) | \(\overline{\mathbf{3}}\) | \(0\) | \(+\tfrac{1}{2}\) | \(-\tfrac{1}{3}\) | \(+\tfrac{1}{3}\) | `3` |
| \(\nu_R^c\) | \(F_{12}(1 - i e_1)\) | \(\mathbf{1}\) | \(0\) | \(-\tfrac{1}{2}\) | \(+1\) | \(0\) | `1` |
| \(e_R^c\) | \(F_{31}(1 + i e_1)\) | \(\mathbf{1}\) | \(0\) | \(+\tfrac{1}{2}\) | \(+1\) | \(+1\) | `1` |

Every Standard Model gauge and gravitational anomaly sum vanishes identically on the computed weight table (\(\sum Y = \sum Y^3 = \sum_{T_{3L}\neq 0} Y = \sum_{\mathbf{3},\overline{\mathbf{3}}} Y = 0\)), and all `16` states satisfy the exact \(\mathbb{Z}_6\) center integrality law \(\tfrac{1}{3}(C_1 + 2 C_2) + T_{3L} + Y \in \mathbb{Z}\). Every Reading 1 defect of `W-0044` (missing right-handed singlets, missing \(|Y| = \tfrac{2}{3}, 1\)) is completely lifted.

**Proposition 2.2 (exact Lorentz-vs-weak trade-off inside \(\mathfrak{e}_6(\mathbb{C})\)).**
Complexification does NOT lift Reading 2 inside \(\mathfrak{e}_6(\mathbb{C})\):
1. **Diagonal Lorentz \(\mathfrak{so}(3,1)_1 = \mathrm{span}\{R_a, K_a\} \subset \mathfrak{e}_{6(-26)} \subset \mathfrak{e}_6(\mathbb{C})\):** \(\dim_{\mathbb{C}} \mathrm{Cent}_{\mathfrak{e}_6(\mathbb{C})}(\mathfrak{so}(3,1)_1) = 16\) (\(\mathfrak{sl}(4,\mathbb{C}) \oplus \mathbb{C}\)), and \(\dim_{\mathbb{C}} \mathrm{Cent}_{\mathfrak{e}_6(\mathbb{C})}(\mathfrak{so}(3,1)_1 \oplus \mathfrak{su}(3)_c) = 2\) (abelian \(\mathbb{C}^2\) — **zero** internal \(\mathfrak{su}(2)_L\)).
2. **Chiral Lorentz \(\mathfrak{sl}(2, \mathbb{C})_R = \mathfrak{su}(2)_R \oplus i \mathfrak{su}(2)_R \subset \mathfrak{so}(10, \mathbb{C})\)** (as tested in [Boyle 2020/2026](https://arxiv.org/html/2006.16265v2) and [Schwarz 2026](https://arxiv.org/html/2612.46696v1)): commutes with compact \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_{B-L}\) (`dim 12`), **at the exact cost** that its rotational Casimir \(C_2(\mathfrak{su}(2)_R) = \sum_{a=1}^3 (R'_a)^2\) satisfies
   \[
   C_2(\mathfrak{su}(2)_R)\big|_{Q_L \oplus L_L} = 0, \qquad C_2(\mathfrak{su}(2)_R)\big|_{u_R^c \oplus d_R^c \oplus \nu_R^c \oplus e_R^c} = -\tfrac{3}{4} I_8,
   \]
   forcing all `8` left-handed \(\mathrm{SU}(2)_L\)-doublets (\(Q_L, L_L\)) to be spin-0 Lorentz scalars rather than spin-\(\tfrac{1}{2}\) fermions.

---

### 2.2 Part B: Reading 2 exhaustive no-go inside real \(\mathfrak{e}_{7(-25)}\) on \(56\)-dim \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\)

**Proposition 2.3 (exact \(\mathbb{Q}\) centralizers in \(133\)-dim \(\mathfrak{e}_{7(-25)}\)).**
Over exact \(\mathbb{Q}\) on \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\):
1. \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c) = \mathfrak{su}(3, 3)\): exact dimension `35`, center `0`, trace-form inertia **`(18, 17, 0)`**, maximal compact subalgebra inside \(\mathfrak{k}_{79}\) of dimension `17`, inertia `(0, 17, 0)` (\(\mathfrak{su}(3)_L \oplus \mathfrak{su}(3)_R \oplus \mathfrak{u}(1)\)). On the \(\mathfrak{su}(3)_c\)-invariant subspace \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))^{\mathfrak{su}(3)_c} = \mathcal{F}(\mathfrak{h}_3(\mathbb{C}_{e_1}))\) (`dim 20`), this is literally the Freudenthal conformal algebra of \(\mathfrak{h}_3(\mathbb{C}_{e_1})\) acting on \(\mathbf{20} = \Lambda^3(\mathbb{C}^{3,3})\), while the full `56` branches as \(\mathbf{56}_{\mathbb{C}} = (\mathbf{3}, \overline{\mathbf{6}}) \oplus (\overline{\mathbf{3}}, \mathbf{6}) \oplus (\mathbf{1}, \mathbf{20})\).
2. \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_{\mathrm{ew}}) = \mathfrak{su}(3)_c \oplus \mathfrak{sl}(2, \mathbb{R})\): exact dimension `11`, inertia `(2, 9, 0)` (zero \(\mathfrak{so}(3,1)\)).
3. \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{so}(3,1)_1) = \mathfrak{so}(7, 1) \oplus \mathfrak{sl}(2, \mathbb{R})\): exact dimension `31`, center `0`, inertia **`(9, 22, 0)`**, splitting into the explicit `3`-dimensional non-compact ideal
   \[
   \mathfrak{sl}(2, \mathbb{R})_{\mathrm{S\text{-}dual}} = \mathrm{span}\{\tilde{e}_1,\ \hat{e}_1,\ [\tilde{e}_1, \hat{e}_1]\} \qquad (\text{inertia } (2, 1, 0))
   \]
   and its `28`-dimensional centralizer \(\mathfrak{so}(7, 1)\) (inertia `(7, 21, 0)`).
4. Intersecting with \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c)\):
   \[
   \mathrm{Cent}_{\mathfrak{e}_{7(-25)}}\bigl(\mathfrak{so}(3,1)_1 \oplus \mathfrak{su}(3)_c\bigr) = \mathfrak{sl}(2, \mathbb{R})_{\mathrm{S\text{-}dual}} \oplus \mathfrak{so}(1, 1) \oplus \mathfrak{u}(1)_Y \qquad (\dim 5,\ \text{inertia } (3, 2, 0),\ \text{center } 2),
   \]
   whose maximal compact subalgebra inside \(\mathfrak{k}_{79}\) is **`2`-dimensional and abelian** (\(\mathfrak{u}(1)^2\)) — **zero compact \(\mathfrak{su}(2)_L\)**.

**Theorem 2.4 (exhaustive spin-vs-compact-\(\mathfrak{su}(2)\) dichotomy for ALL \(\mathfrak{so}(3,1) \subset \mathfrak{e}_{7(-25)}\) commuting with \(\mathfrak{su}(3)_c\)).**
Let \(\rho : \mathfrak{so}(3,1) \hookrightarrow \mathfrak{e}_{7(-25)}\) be any Lie algebra embedding commuting with the canonical octonionic color algebra \(\mathfrak{su}(3)_c \subset \mathfrak{g}_2 \subset \mathfrak{f}_4 \subset \mathfrak{e}_{7(-25)}\). Then \(\rho(\mathfrak{so}(3,1)) \subset \mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c) = \mathfrak{su}(3, 3)\). Since \(\mathfrak{so}(3,1)\) is simple, its defining \(6\)-dimensional complex representation on the Hermitian space \(V = \mathbb{C}^{3,3}\) (signature `(3, 3)`) is completely reducible into self-conjugate irreps \((j, j)\) (dimension \((2j+1)^2\)) and conjugate pairs \((j_A, j_B) \oplus (j_B, j_A)\) (dimension \(2(2j_A+1)(2j_B+1)\), whose invariant Hermitian form is necessarily neutral of signature \((d, d)\)). The only available summand dimensions \(\le 6\) are `1` (`(0,0)`), `4` (vector `(\tfrac{1}{2}, \tfrac{1}{2})` of signature `(3,1)` or `(1,3)`, or Dirac `(\tfrac{1}{2},0)\oplus(0,\tfrac{1}{2})` of signature `(2,2)`), and `6` (adjoint `(1,0)\oplus(0,1)` of signature `(3,3)`). Hence every non-trivial embedding \(\rho : \mathfrak{so}(3,1) \hookrightarrow \mathfrak{su}(3, 3)\) falls into **exactly three mutually exclusive classes**:

1. **Class D (Dirac spinor: \(\mathbf{6} = (\tfrac{1}{2}, 0) \oplus (0, \tfrac{1}{2}) \oplus (0,0)^{\oplus 2}\), signature \((2,2) \oplus (1,1)\)).**
   Realized by `W-0044`'s \(\mathfrak{so}(3,1)_1 \subset \mathfrak{su}(2,2) \subset \mathfrak{su}(3,3)\). Its rotational Casimir on \(\mathbb{R}^{56}\) satisfies the exact minimal polynomial
   \[
   C_2^{\mathrm{spin}}\bigl(C_2^{\mathrm{spin}} + \tfrac{3}{4} I_{56}\bigr)\bigl(C_2^{\mathrm{spin}} + 2 I_{56}\bigr) = 0
   \]
   with exact multiplicities \(j=0 : 18\), **\(j=\tfrac{1}{2} : 32\)**, \(j=1 : 6\). Because subtracting `(2, 2)` from `(3, 3)` **forces** the trivial complement \((0,0)^{\oplus 2}\) to have indefinite signature `(1, 1)`, the centralizer inside \(\mathfrak{su}(3,3)\) is **necessarily** non-compact \(\mathfrak{su}(1,1) \oplus \mathfrak{so}(1,1) \oplus \mathfrak{u}(1) \cong \mathfrak{sl}(2,\mathbb{R}) \oplus \mathfrak{so}(1,1) \oplus \mathfrak{u}(1)\) — admitting **zero compact \(\mathfrak{su}(2)_L\)**.

2. **Class V (Vector: \(\mathbf{6} = (\tfrac{1}{2}, \tfrac{1}{2}) \oplus (0,0)^{\oplus 2}\), signature \((3,1) \oplus (0,2)\) or \((1,3) \oplus (2,0)\)).**
   Explicitly constructed over exact \(\mathbb{Q}\) inside \(\mathfrak{su}(3,1) \subset \mathfrak{su}(3,3)\) in `checkComplexifiedAndFreudenthalE7Boundary()` (splitting compact \(\mathfrak{so}(3)_L \oplus \mathfrak{so}(3)_R\) via \(S_k = 4[L_i, L_j]\) and \(T_{a_k} = \tilde{a}_k - \hat{a}_k\) into \(R^\pm_k = \tfrac{1}{2}(S_k \pm T_{a_k})\), isolating compact \(\mathfrak{su}(2)_R \subset \mathfrak{su}(3)_R\), and closing \(\mathfrak{so}(3,1)_{\mathrm{vec}}\) inside \(\mathrm{Cent}_{\mathfrak{su}(3,3)}(\mathfrak{su}(2)_R) = \mathfrak{su}(3,1) \oplus \mathfrak{u}(1)\)). Its exact centralizer with \(\mathfrak{su}(3)_c\) is **compact \(\mathfrak{su}(2)_R \oplus \mathfrak{u}(1)\)** (`dim 4`, inertia `(0, 4, 0)`), and its full centralizer in \(\mathfrak{e}_{7(-25)}\) is \(\mathfrak{su}(3,1) \oplus \mathfrak{su}(2)\) (`dim 18`, inertia `(6, 12, 0)`). **Fatal obstruction:** because \((\tfrac{1}{2}, \tfrac{1}{2})\) and \((0,0)\) are both integer-spin representations of \(\mathrm{SO}_0(3,1)\) (trivial on \(-1 \in \mathrm{SL}(2,\mathbb{C})\)), every tensor and exterior power — including \(\mathbf{56} \subset (\mathbf{3},\overline{\mathbf{6}}) \oplus (\overline{\mathbf{3}},\mathbf{6}) \oplus (\mathbf{1},\Lambda^3\mathbf{6})\) and \(\mathbf{133}\) — carries **strictly integer spin**. Machine-certified on all `56` dimensions:
   \[
   C_2^{\mathrm{vec}}\bigl(C_2^{\mathrm{vec}} + 2 I_{56}\bigr) = 0, \qquad l = 0 : 20,\quad l = 1 : 36,\quad j = \tfrac{1}{2} : \mathbf{0}.
   \]

3. **Class A (Adjoint: \(\mathbf{6} = (1,0) \oplus (0,1)\), signature `(3, 3)`).**
   Zero trivial complement (centralizer inside \(\mathfrak{su}(3,3)\) is `1`-dimensional abelian) and strictly integer spin (zero compact \(\mathfrak{su}(2)\) and zero spin-\(\tfrac{1}{2}\) states).

**Corollary.** No real Lie subalgebra of \(\mathfrak{e}_{7(-25)}\) commuting with \(\mathfrak{su}(3)_c\) can simultaneously contain 4D Lorentz \(\mathfrak{so}(3,1)\) acting with spin-\(\tfrac{1}{2}\) fermions on \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) and a compact weak \(\mathfrak{su}(2)_L\).

---

### 2.3 Standing false controls for Theorem 1

1. **FC1 — Split \(\mathfrak{e}_{7(7)}\) on \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}_s))\) (`dim 56`, 4D \(\mathcal{N} = 8\) supergravity):**
   Constructed over exact \(\mathbb{Q}\) using the `W-0042` split-octonion Cayley–Dickson multiplication (`l^2 = +1`, norm signature `(4, 4)`). Certifies:
   - \(\mathfrak{f}_{4(4)} = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}_s))\): `dim 52`, inertia **`(28, 24, 0)`** (signature `+4`).
   - \(\mathfrak{e}_{7(7)}\): `dim 133`, inertia **`(70, 63, 0)`** (signature `+7`), preserving the split symplectic form \(\Omega_s\) on `56`.
   - **Double failure:** (a) maximal compact \(\mathfrak{k}(\mathfrak{e}_{7(7)}) = \mathfrak{su}(8)\) has dimension `63 < 78 = \dim \mathfrak{e}_{6(-78)}`, so Boyle's compact \(\mathfrak{e}_{6(-78)}\) does not even embed in \(\mathfrak{e}_{7(7)}\); (b) the octonionic color stabilizer \(\mathrm{Stab}_{\mathfrak{f}_{4(4)}}(\mathfrak{h}_3(\mathbb{C}_{e_1}))\) has dimension `8` and inertia **`(4, 4, 0)` = non-compact \(\mathfrak{su}(2, 1)\)** rather than compact \(\mathfrak{su}(3)_c\). Moreover, even for a compact \(\mathfrak{su}(3) \subset \mathfrak{su}(8) = \mathfrak{k}(\mathfrak{e}_{7(7)})\), the centralizer \(\mathfrak{su}(5, 1)\) (compact part \(\mathfrak{su}(5) \oplus \mathfrak{u}(1)\), dim `25`) has \(\min(5, 1) = 1 < 2\) and cannot even embed a single `(2, 2)` Dirac spinor \(\mathfrak{so}(3,1)\).

2. **FC2 — Reduced Freudenthal magic-square tower \(\mathcal{F}(\mathfrak{h}_3(\mathbb{K}))\) for \(\mathbb{K} = \mathbb{R}, \mathbb{C}, \mathbb{H}\):**
   Certified over exact \(\mathbb{Q}\) by the identical Freudenthal–Tits constructor:

| \(\mathbb{K}\) | \(\dim \mathfrak{h}_3(\mathbb{K})\) | \(\dim \mathcal{F}(\mathfrak{h}_3(\mathbb{K}))\) | Conformal Lie algebra | Exact dim & inertia | Maximal compact \(\mathfrak{k}\) | Status vs Theorem 1 |
|---|---|---|---|---|---|---|
| \(\mathbb{R}\) | `6` | `14` | \(\mathfrak{sp}(6, \mathbb{R})\) | `21`, `(12, 9, 0)` | \(\mathfrak{u}(3)\) (`9`) | No \(\mathfrak{su}(3)_c\), no chiral `16` |
| \(\mathbb{C}\) | `9` | `20` | \(\mathfrak{su}(3, 3)\) | `35`, `(18, 17, 0)` | \(\mathfrak{su}(3)^2 \oplus \mathfrak{u}(1)\) (`17`) | Literally \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c)\); zero color algebra |
| \(\mathbb{H}\) | `15` | `32` | \(\mathfrak{so}^*(12)\) | `66`, `(30, 36, 0)` | \(\mathfrak{u}(6)\) (`36`) | Only `1`-dim \(\mathfrak{u}(1)\) color kernel (`W-0044`), no \(\mathfrak{su}(3)_c\) |
| \(\mathbb{O}\) | `27` | `56` | \(\mathfrak{e}_{7(-25)}\) | `133`, `(54, 79, 0)` | \(\mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1)\) (`79`) | Unique rung lifting Reading 1 (`16`); Reading 2 exhaustively blocked |

---

## 3. Handoff to Theorem 2 (\(\mathfrak{e}_{8(-24)}\), Distler–Garibaldi, and \(S_3\) triality)

Theorem 1 isolates the exact remaining algebraic question for Thread P Track 4B: inside \(\mathfrak{e}_{7(-25)}\), the centralizer \(\mathrm{Cent}(\mathfrak{su}(3)_c) = \mathfrak{su}(3, 3)\) is too small in definite signature to hold both a `(2, 2)` Dirac spinor \(\mathfrak{so}(3,1)\) and a compact `(0, 2)` weak \(\mathfrak{su}(2)_L\) simultaneously. Theorem 2 will test the next and final exceptional rung — real \(\mathfrak{e}_{8(-24)}\) (`dim 248`, inertia `(112, 136, 0)`, maximal compact \(\mathfrak{e}_{7(-133)} \oplus \mathfrak{su}(2)\), containing \(\mathfrak{so}(12, 4)\) and \(\mathfrak{e}_{7(-25)} \oplus \mathfrak{sl}(2, \mathbb{R})\)) — against the Distler–Garibaldi chirality no-go theorem ([Distler–Garibaldi 2010](https://arxiv.org/pdf/0905.2658)) and `W-0043` \(S_3\) triality.
