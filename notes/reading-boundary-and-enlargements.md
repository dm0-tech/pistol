# Lifting the Reading 1 / Reading 2 Wall Beyond One Real \(\mathfrak{h}_3(\mathbb{O})\)

Thread P Track 4B ([Issue #35](https://github.com/dm0-tech/pistol/issues/35); target wiki entry `W-0045`, building on `W-0044` / Track 4A). Machine-checked over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) in `examples/src/reading-boundary-enlargements.mjs` (`node examples/run.mjs` under `[W-0045]`).

Status: **Theorems 1 and 2 complete and machine-verified over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\)**; Theorems 3–4 planned on this branch (`thread-p/reading-boundary-and-enlargements`) per [Issue #35](https://github.com/dm0-tech/pistol/issues/35).

---

## 0. Question, scope, and verdicts for Theorems 1–2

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
| Real 248-dim \(\mathfrak{e}_{8(-24)} = L_3(\mathbb{O}_s, \mathbb{O})\) (Theorem 2) | **Lifted (with mirror doubling)** — compact \(\mathfrak{so}(10) \subset \mathfrak{so}(11,1) \subset \mathfrak{so}(12,4)_0 \subset \mathfrak{e}_{8(-24)}\) realizes all `16` SM Weyl states in \(V_{2,1}\) | **EXISTENCE LIFTED, CHIRALITY & 3-GEN BLOCKED** — \(\mathfrak{so}(1,3) \oplus \mathfrak{g}_{\mathrm{SM}} \subset \mathfrak{so}(12,4)_0\) acts on `128` pure spin-\(\tfrac{1}{2}\) states (`C_2 = -3/4 I_{128}`), **breaking Theorem 1's existence wall**, yet hits [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2) **Theorem 1.3 / Lemma 7.1**: \(V_{2,1} = (\mathbf{16}, +\tfrac{1}{2}) \oplus (\overline{\mathbf{16}}, -\tfrac{1}{2})\) has exact net chiral index `0` and explicit quaternionic involution \(J_a^2 = -I_{128}\) commuting with all of \(G_{\max}\) across all 3 real-form index-1 cases (`a = 1, 3, 5`); only `1` of Wilson's `5` \(D_5 + D_3\) splittings keeps compact \(\mathfrak{so}(10)\); `128 < 180 < 192` blocks 3 independent generations; and `W-0043` inner \(S_3\) rotates \(\mathfrak{so}(1,3)\) to rank `12` (`15` for all 3) and mixes bosons \(F_0\) with fermions \(F_1, F_2\) |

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

## 3. Theorem 2: Real \(\mathfrak{e}_{8(-24)} = L_3(\mathbb{O}_s, \mathbb{O})\), the Distler–Garibaldi chirality wall, and the `W-0043` inner \(S_3\) obstruction

Theorem 1 proved that Reading 2 fails exhaustively inside \(\mathfrak{e}_{7(-25)}\) because \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c) = \mathfrak{su}(3, 3)\) cannot simultaneously accommodate a `(2, 2)` Dirac spinor \(\mathfrak{so}(3,1)\) and a compact `(0, 2)` weak \(\mathfrak{su}(2)_L\). Theorem 2 advances to the final finite-dimensional exceptional rung — the real quaternionic/semi-split form \(\mathfrak{e}_{8(-24)}\) (`dim 248`, signature `-24`, maximal compact \(\mathfrak{k}_{136} = \mathfrak{e}_{7(-133)} \oplus \mathfrak{su}(2)\)) — studied in [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2) ([Commun. Math. Phys. 298, 419–436](https://link.springer.com/article/10.1007/s00220-010-1006-y)), [Manogue–Dray–Wilson 2022](https://arxiv.org/html/2204.05310v2) ([J. Math. Phys. 63, 081703](https://pubs.aip.org/aip/jmp/article/63/8/081703/2845955/Octions-An-E8-description-of-the-Standard-Model)), [Wilson–Dray–Manogue 2023](https://arxiv.org/abs/2204.04996), [Chester–Marrani–Rios 2023](https://ui.adsabs.harvard.edu/abs/2023Parti...6..144C/abstract) ([arXiv:2002.02391](http://export.arxiv.org/pdf/2002.02391)), and [Wilson 2024](https://arxiv.org/html/2407.18279v3) / [2024b](https://arxiv.org/pdf/2404.18938) / [2025](https://arxiv.org/html/2507.16517v1). All claims below are machine-certified over exact `BigInt` \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) in `checkE8Minus24DistlerGaribaldiAndTriality()`.

---

### 3.1 Exact Barton–Sudbery construction of all three real forms of \(E_8\) and embedding of Theorem 1

Generalizing `W-0043` Theorem 3's compact Barton–Sudbery magic-square algebra \(L_3(\mathbb{O}, \mathbb{O}) = \mathfrak{e}_{8(-248)}\) to any pair of 8-dimensional composition algebras \((\mathbb{A}_1, \mathbb{A}_2)\) with norm metrics \(\eta_1, \eta_2 \in \{\pm 1\}^8\) gives
\[
L_3(\mathbb{A}_1, \mathbb{A}_2) = \mathfrak{tri}(\mathbb{A}_1) \oplus \mathfrak{tri}(\mathbb{A}_2) \oplus \bigoplus_{s=0}^{2} F_s(\mathbb{A}_1 \otimes \mathbb{A}_2) \qquad (28 + 28 + 64 + 64 + 64 = 248),
\]
where the generalized Barton–Sudbery Lemma 4.2 triality triples \(T^{(\mathbb{A})}_{x, y} = (T_0, T_1, T_2)\) satisfy \(T_0(z) = 4(\langle x, z \rangle_\eta y - \langle y, z \rangle_\eta x)\), \(T_1(z) = \bar{y}(xz) - \bar{x}(yz)\), \(T_2(z) = (zx)\bar{y} - (zy)\bar{x}\), and \([F_s(x_1 \otimes x_2), F_s(y_1 \otimes y_2)] = \langle x_2, y_2 \rangle_{\eta_2} \mathrm{shift}_s(T^{(1)}_{x_1, y_1}) + \langle x_1, y_1 \rangle_{\eta_1} \mathrm{shift}_s(T^{(2)}_{x_2, y_2})\). All structure constants in this `248`-element basis are exact half-integers (stored as exact `BigInt` integers \(2\,\mathrm{ad}\)).

**Proposition 3.1 (exact \(\mathbb{Q}\) certification of all three real forms of \(E_8\), \(\mathfrak{so}(12, 4)_0 \oplus S_+^{12, 4}\), and Theorem 1's \(\mathfrak{e}_{7(-25)}\)).**
With compact octonions \(\mathbb{O}\) (\(\eta = (+^8)\)) and split octonions \(\mathbb{O}_s\) (\(\eta = (+^4, -^4)\)):
1. **Target real form \(\mathfrak{e}_{8(-24)} = L_3(\mathbb{O}_s, \mathbb{O})\):** Passes exact antisymmetry, structured (`560` triples) + dense PRNG (`20` triples) Jacobi checks (with `cDiag = -1` mutation rejected immediately), exact perfectness \([\mathfrak{e}_{8(-24)}, \mathfrak{e}_{8(-24)}] = \mathfrak{e}_{8(-24)}\) (all `248` basis vectors explicitly realized as brackets), and full `248 × 248` exact Killing matrix \(K_{ij} = \mathrm{tr}(\mathrm{ad}(e_i)\mathrm{ad}(e_j))\) with **`0` nonzero off-diagonal entries**, exact diagonal values \(\{\pm 960, \pm 240\}\), and exact Sylvester inertia **`(112, 136, 0)`** (signature `-24`). Its `136` negative-Killing basis vectors and `112` positive-Killing basis vectors satisfy the exact Cartan decomposition \([\mathfrak{k}_{136}, \mathfrak{k}_{136}] \subset \mathfrak{k}_{136}\), \([\mathfrak{k}_{136}, \mathfrak{p}_{112}] \subset \mathfrak{p}_{112}\), \([\mathfrak{p}_{112}, \mathfrak{p}_{112}] \subset \mathfrak{k}_{136}\) with \(\mathfrak{k}_{136} = \mathfrak{e}_{7(-133)} \oplus \mathfrak{su}(2)\).
2. **Standing real-form false controls:**
   - **FC1 — Split \(\mathfrak{e}_{8(8)} = L_3(\mathbb{O}_s, \mathbb{O}_s)\):** Exact Jacobi + full `248 × 248` strictly diagonal Killing matrix (`0` off-diagonal nonzeros) with exact inertia **`(128, 120, 0)`** (signature `+8`, maximal compact \(\mathfrak{so}(16)\)).
   - **FC2 — Compact \(\mathfrak{e}_{8(-248)} = L_3(\mathbb{O}, \mathbb{O})\):** Full `248 × 248` strictly diagonal Killing matrix (`0` off-diagonal nonzeros) with exact inertia **`(0, 248, 0)`** (signature `-248`, strictly negative-definite — zero non-compact boosts and hence zero \(\mathfrak{so}(1, 3)\) embeddings, certifying [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2), §1).
3. **Maximal \(\mathbb{Z}_2\)-graded subalgebra \(\mathfrak{so}(12, 4)_0 \oplus S_+^{12, 4}\):** Setting \(E_{a, b} = -\tfrac{1}{4} T_1(a, b)\), \(E_{8+a, 8+b} = -\tfrac{1}{4} T_2(a, b)\), and \(E_{a, 8+b} = -\tfrac{1}{2} F_0(a, b)\) (`0 <= a, b < 8`) satisfies **all `3,360` exact bivector brackets** \([E_{IJ}, E_{JK}] = \eta_{16}[J]\, E_{IK}\) on \(\mathbb{R}^{12, 4} = \mathbb{O}_s \oplus \mathbb{O}\) (and identically on \(\mathfrak{so}(8, 8)_0 \subset \mathfrak{e}_{8(8)}\)). Its Killing inertia is **`(48, 72, 0)`** (\(\mathfrak{k}_{72} = \mathfrak{so}(12) \oplus \mathfrak{so}(4)\)), and its complement \(S_+^{12, 4} = F_1(\mathbb{O}_s \otimes \mathbb{O}) \oplus F_2(\mathbb{O}_s \otimes \mathbb{O})\) (`dim 128`, inertia **`(64, 64, 0)`**) satisfies the exact symmetric-space grading \([120, 128] \subset 128\), \([128, 128] \subset 120\).
4. **Explicit link to Theorem 1 (\(\mathfrak{e}_{7(-25)} \oplus \mathfrak{sl}(2, \mathbb{R}) \subset \mathfrak{e}_{8(-24)}\)):** The self-dual long-root subalgebra \(\mathfrak{sl}(2, \mathbb{R}) = \mathrm{span}\{E_{0,1} + E_{4,5},\, E_{0,4} + E_{1,5},\, E_{0,5} - E_{1,4}\} \subset \mathfrak{so}(2, 2) \subset \mathfrak{tri}(\mathbb{O}_s)\) (exact inertia `(2, 1, 0)`) has exact `248`-dimensional centralizer of dimension **`133`** and Killing inertia **`(54, 79, 0)`** (signature `-25`) — realizing Theorem 1's Freudenthal conformal algebra \(\mathfrak{e}_{7(-25)}\) explicitly inside \(\mathfrak{e}_{8(-24)}\) with `248 = 133 + 3 + (56 × 2)`.

---

### 3.2 Reading 2 existence lift AND the exact Distler–Garibaldi chirality / mirror wall

In [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2) (**Definition 1.2**), a ToE subgroup \(\mathrm{SL}(2, \mathbb{C}) \cdot G \subset E\) must satisfy: **(ToE1)** \(G\) is connected, reductive, compact, and centralizes \(\mathrm{SL}(2, \mathbb{C})\); **(ToE2)** \(V_{m, n} = 0\) for \(m + n > 4\) (no higher-spin exotics/gravitinos); **(ToE3)** the left-handed Weyl fermion representation \(V_{2, 1}\) is complex (chiral, i.e., admits no antilinear involution \(J\) with \(J^2 = \pm I\)). By **Proposition 6.1** and **Table (1.5)**, every (ToE2)-compliant embedding of \(\mathrm{SL}(2, \mathbb{C})\) in a real form of \(E_8\) has Dynkin index `1` and centralizer \(\mathfrak{spin}(12 - a, a)\) with \(a \in \{1, 3\}\) in \(\mathfrak{e}_{8(-24)}\) and \(a = 5\) in split \(\mathfrak{e}_{8(8)}\).

**Theorem 3.2 (Reading 2 existence lift vs. exact Distler–Garibaldi Theorem 1.3 / Lemma 7.1 mirror wall).**
Over exact `BigInt` \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) across all three index-1 real-form cases:

1. **Case DG-1 (`a = 1`, \(\mathfrak{so}(1, 3) \subset \mathfrak{so}(12, 4)_0 \subset \mathfrak{e}_{8(-24)}\)):**
   Embed \(\mathfrak{so}(1, 3)\) on axes `{0 (+), 4 (-), 5 (-), 6 (-)}` (exact Lorentz brackets and inertia `(3, 3, 0)`).
   - **Exact centralizer in all `248` dims:** \(\mathrm{Cent}_{\mathfrak{e}_{8(-24)}}(\mathfrak{so}(1, 3)) = \mathfrak{so}(11, 1)\), exact dimension **`66`**, exact Killing inertia **`(11, 55, 0)`**, maximal compact \(G_{\max} = \mathrm{Spin}(11)\) (`dim 55`), matching Proposition 6.1 (`a = 1`).
   - **Exact `(ToE2)` spin spectrum across all `248` dims:** On `120`-dim \(\mathfrak{so}(12, 4)_0\), the rotational Casimir \(C_2(\mathfrak{so}(3))\) is strictly diagonal with eigenvalues `0` (`78` = `66` scalars + `12` timelike vector components) and `-2` (`42` = `6` spin-connection + `36` spacelike vector components); on `128`-dim \(S_+^{12, 4}\), **all `128` real dimensions satisfy \(C_2(\mathfrak{so}(3)) = -\tfrac{3}{4} I_{128}\)** (pure spin-\(\tfrac{1}{2}\) Weyl fermions, zero higher spins `m + n > 4`).
   - **Reading 2 existence lift:** On the `10` positive-norm axes `{1, 2, 3, 9, 10, 11, 12, 13, 14, 15}` inside \(\mathfrak{so}(11, 1)\), explicit compact \(\mathfrak{g}_{\mathrm{SM}} = \mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_L \oplus \mathfrak{u}(1)_Y \subset \mathfrak{so}(10)\) (`dim 12`, exact inertia **`(0, 12, 0)`**) closes cleanly and commutes identically with \(\mathfrak{so}(1, 3)\). Exact \(\mathbb{Q}[i]\) 8-Cartan simultaneous diagonalization (`R_3 = E_{4,5}`, `K_3 = E_{0,6}`, `5` compact \(\mathfrak{so}(10)\) Cartans, and non-compact `H_{1,1} = E_{7,8}`) splits the `128` complexified spinors into `128` 1-dimensional weight spaces, with left-handed Weyl space \(V_{2,1}\) (`32` complex states per spin component) decomposing under \(\mathfrak{so}(10) \oplus \mathfrak{so}(1, 1)\) as **exactly**:
     \[
     V_{2,1} = \bigl(\mathbf{16},\,+\tfrac{1}{2}\bigr) \oplus \bigl(\overline{\mathbf{16}},\,-\tfrac{1}{2}\bigr).
     \]
     The `H_{1,1} = +\tfrac{1}{2}` sector contains **every single one of the `16` Standard Model Weyl states** — \((\mathbf{3}, \mathbf{2})_{+1/6} \oplus (\overline{\mathbf{3}}, \mathbf{1})_{-2/3} \oplus (\overline{\mathbf{3}}, \mathbf{1})_{+1/3} \oplus (\mathbf{1}, \mathbf{2})_{-1/2} \oplus (\mathbf{1}, \mathbf{1})_{+1} \oplus (\mathbf{1}, \mathbf{1})_0\) — **breaking Theorem 1's Reading 2 existence obstruction**.
   - **Exact Distler–Garibaldi chirality / mirror wall:** Simultaneously, the `H_{1,1} = -\tfrac{1}{2}` sector of the exact same left-handed space \(V_{2,1}\) contains **all `16` mirror / anti-generation partners** — \((\overline{\mathbf{3}}, \mathbf{2})_{-1/6} \oplus (\mathbf{3}, \mathbf{1})_{+2/3} \oplus (\mathbf{3}, \mathbf{1})_{-1/3} \oplus (\mathbf{1}, \mathbf{2})_{+1/2} \oplus (\mathbf{1}, \mathbf{1})_{-1} \oplus (\mathbf{1}, \mathbf{1})_0\). Hence on compact \(\mathfrak{so}(10)\) and \(\mathfrak{g}_{\mathrm{SM}}\), every weight satisfies `mult(w) === mult(-w)` (**net chiral index `N(R) - N(\overline{R}) = 1 - 1 = 0` for every SM multiplet**). Moreover, the explicit closed-form antilinear operator
     \[
     J_1 = (2 E_{4, 6})(2 E_{0, 7}) \circ \mathrm{conj}
     \]
     preserves \(V_{2,1}\) (`M_1 R_3 = -R_3 M_1`, `M_1 K_3 = +K_3 M_1`), satisfies **`J_1^2 = -I_{128}`** (quaternionic structure, certifying **Lemma 7.1** directly), commutes identically with **all `55` compact generators of \(G_{\max} = \mathrm{Spin}(11)\)** (hence with every compact subgroup \(G \subset \mathrm{Spin}(11)\)), and **anticommutes** with the non-compact generator `H_{1,1} = E_{7, 8}` (explicitly implementing the mirror isomorphism \((\mathbf{16}, +\tfrac{1}{2}) \xrightarrow{\sim} (\overline{\mathbf{16}}, -\tfrac{1}{2})\)). The only operator separating \(\mathbf{16}\) from \(\overline{\mathbf{16}}\) inside \(\mathrm{Cent}_{\mathfrak{e}_{8(-24)}}(\mathfrak{so}(1,3))\) is non-compact \(\mathfrak{so}(1, 1)\), which violates `(ToE1)`.

2. **Case DG-2 (`a = 3`, \(\mathfrak{so}(3, 1) \subset \mathfrak{so}(12, 4)_0 \subset \mathfrak{e}_{8(-24)}\)):**
   Embed \(\mathfrak{so}(3, 1)\) on axes `{0 (+), 1 (+), 2 (+), 4 (-)}`. Exact `248`-dim centralizer is \(\mathfrak{so}(9, 3)\) (`dim 66`, inertia **`(27, 39, 0)`**, maximal compact \(G_{\max} = \mathrm{Spin}(9) \times \mathrm{Spin}(3)\) of dim `39`); all `128` spinors satisfy \(C_2 = -\tfrac{3}{4} I_{128}\); `V_{2,1}` (`32` complex) decomposes under Remark 7.2's \((\mathrm{SU}(3) \times \mathrm{SU}(2)_1 \times \mathrm{SU}(2)_2 \times \mathrm{U}(1)) / \mathbb{Z}_6\) as \((\mathbf{3}, \mathbf{2}, \mathbf{2})_{+1/6} \oplus (\overline{\mathbf{3}}, \mathbf{2}, \mathbf{2})_{-1/6} \oplus (\mathbf{1}, \mathbf{2}, \mathbf{2})_{+1/2} \oplus (\mathbf{1}, \mathbf{2}, \mathbf{2})_{-1/2}\) (`12 + 12 + 4 + 4 = 32`), strictly self-conjugate (`mult(w) === mult(-w)`); and the explicit antilinear operator \(J_2 = (2 E_{0,2})(2 E_{4,5})(2 E_{4,6})(2 E_{4,7}) \circ \mathrm{conj}\) preserves \(V_{2,1}\), satisfies **`J_2^2 = -I_{128}`**, and commutes with all `39` compact generators of \(\mathrm{Spin}(9) \times \mathrm{Spin}(3)\).

3. **Case DG-3 / FC1 (`a = 5`, \(\mathfrak{so}(3, 1) \subset \mathfrak{so}(8, 8)_0 \subset \mathfrak{e}_{8(8)}\)):**
   Embed \(\mathfrak{so}(3, 1)\) on `{0 (+), 1 (+), 2 (+), 4 (-)}` in split \(\mathfrak{e}_{8(8)}\). Exact `248`-dim centralizer is \(\mathfrak{so}(7, 5)\) (`dim 66`, inertia **`(35, 31, 0)`**, maximal compact \(G_{\max} = \mathrm{Spin}(7) \times \mathrm{Spin}(5)\) of dim `31`); all `128` spinors satisfy \(C_2 = -\tfrac{3}{4} I_{128}\); `V_{2,1}` (`32` complex) is strictly self-conjugate on compact Pati–Salam \(\mathfrak{so}(6) \oplus \mathfrak{so}(4) \subset \mathfrak{so}(7) \oplus \mathfrak{so}(5)\); and the explicit antilinear operator \(J_3 = (2 E_{0,2})(2 E_{4,3})(2 E_{4,8})(2 E_{4,9})(2 E_{4,10})(2 E_{4,11}) \circ \mathrm{conj}\) preserves \(V_{2,1}\), satisfies **`J_3^2 = -I_{128}`**, and commutes with all `31` compact generators of \(\mathrm{Spin}(7) \times \mathrm{Spin}(5)\).

| Distler–Garibaldi case | Real form \(E\) | Exact \(\mathrm{Cent}_E(\mathfrak{so}(1,3))\) & inertia | \(G_{\max}\) (`dim`) | Exact \(V_{2,1}\) (`32` complex) | Explicit Lemma 7.1 \(J_a\) (`J_a^2 = -I_{128}`) |
|---|---|---|---|---|---|
| **DG-1 (`a = 1`)** | \(\mathfrak{e}_{8(-24)}\) | \(\mathfrak{so}(11, 1)\), `(11, 55, 0)` | \(\mathrm{Spin}(11)\) (`55`) | \((\mathbf{16}, +\tfrac{1}{2}) \oplus (\overline{\mathbf{16}}, -\tfrac{1}{2})\); net chirality `0` | \((2 E_{4,6})(2 E_{0,7}) \circ \mathrm{conj}\) (commutes w/ all `55`, flips \(H_{1,1}\)) |
| **DG-2 (`a = 3`)** | \(\mathfrak{e}_{8(-24)}\) | \(\mathfrak{so}(9, 3)\), `(27, 39, 0)` | \(\mathrm{Spin}(9) \times \mathrm{Spin}(3)\) (`39`) | Remark 7.2 \((\mathbf{3}+\overline{\mathbf{3}}+\mathbf{1}+\mathbf{1}) \otimes (\mathbf{2}, \mathbf{2})\); net chirality `0` | \((2 E_{0,2}) \prod_{q \in \{5,6,7\}} (2 E_{4,q}) \circ \mathrm{conj}\) (commutes w/ all `39`) |
| **DG-3 / FC1 (`a = 5`)** | \(\mathfrak{e}_{8(8)}\) | \(\mathfrak{so}(7, 5)\), `(35, 31, 0)` | \(\mathrm{Spin}(7) \times \mathrm{Spin}(5)\) (`31`) | Self-conjugate Pati–Salam \(\mathbf{16} \oplus \overline{\mathbf{16}}\); net chirality `0` | \((2 E_{0,2}) \prod_{q \in \{3,8..11\}} (2 E_{4,q}) \circ \mathrm{conj}\) (commutes w/ all `31`) |
| **FC2 (compact)** | \(\mathfrak{e}_{8(-248)}\) | None (zero boosts) | \(\mathfrak{e}_{8(-248)}\) (`248`) | No \(\mathfrak{so}(1,3)\) embedding | N/A |

---

### 3.3 Wilson's five \(D_5 + D_3\) real-form splittings of \(\mathfrak{so}(12, 4)\) and the three-generation dimension wall

[Wilson 2025](https://arxiv.org/html/2507.16517v1) (building on [Manogue–Dray–Wilson 2022](https://arxiv.org/html/2204.05310v2) and [Wilson 2024](https://arxiv.org/html/2407.18279v3)) surveys the five real-form \(D_5 \oplus D_3\) subalgebras of \(\mathfrak{so}(12, 4) \subset \mathfrak{e}_{8(-24)}\). Constructing all five directly from `E_{IJ}` inside \(\mathfrak{so}(12, 4)_0 \subset \mathfrak{e}_{8(-24)}\) certifies their exact Killing inertias:

| \(D_5 \oplus D_3 \subset \mathfrak{so}(12, 4)_0\) | \(D_5\) inertia | \(D_3\) inertia | Compact \(\mathfrak{so}(10)\)? | \(\mathfrak{so}(1, 3) \subset D_3\)? | Distler–Garibaldi status |
|---|---|---|---|---|---|
| \(\mathfrak{so}(10) \oplus \mathfrak{so}(2, 4)\) | `(0, 45, 0)` | `(8, 7, 0)` | **Yes (unique)** | Yes (`a = 1`) | Hits **DG-1**: exact mirror doubling `N(R) - N(\overline{R}) = 0` |
| \(\mathfrak{so}(9, 1) \oplus \mathfrak{so}(3, 3)\) | `(9, 36, 0)` | `(9, 6, 0)` | No | Yes (`a = 1` or `3`) | Non-compact GUT; any compact SM subgroup hits DG-1/DG-2 (`0` net chirality) |
| \(\mathfrak{so}(8, 2) \oplus \mathfrak{so}(4, 2)\) | `(16, 29, 0)` | `(8, 7, 0)` | No | Yes (`a = 3`) | Non-compact GUT; any compact SM subgroup hits DG-2 (`0` net chirality) |
| \(\mathfrak{so}(7, 3) \oplus \mathfrak{so}(5, 1)\) | `(21, 24, 0)` | `(5, 10, 0)` | No | Yes (`a = 3`) | Wilson (2024/2025) preferred split: non-compact GUT; compact SM hits DG-2 (`0` net chirality) |
| \(\mathfrak{so}(6, 4) \oplus \mathfrak{so}(6)\) | `(24, 21, 0)` | `(0, 15, 0)` | No | **No** | Non-compact GUT and compact \(D_3\) has zero Lorentz boosts |

Alongside the one-generation chirality obstruction, **Section 2.7** of [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2) establishes an unconditional dimension wall for three generations inside any real form of \(E_8\): three linearly independent chiral SM generations (`15` Weyl fermions each, or `16` with \(\nu_R\)) require \(2 \times 2 \times 45 = 180\) real spinor degrees of freedom (`192` with \(3\,\nu_R\)), whereas the maximum \((-1)\)-eigenspace dimension in any real form of \(E_8\) is **`128`** (`128 < 180 < 192`). Consequently, proposals seeking three generations inside \(\mathfrak{e}_{8(-24)}\) ([Manogue–Dray–Wilson 2022](https://arxiv.org/html/2204.05310v2); [Chester–Marrani–Rios 2023](https://ui.adsabs.harvard.edu/abs/2023Parti...6..144C/abstract); [Wilson 2024](https://arxiv.org/html/2407.18279v3)) evade Distler–Garibaldi only by leaving the representation theory of a `(ToE1)`–`(ToE3)` subgroup — using non-compact gauge factors, non-commuting "overlapping" generation subspaces inside a single `128`-dimensional pot, or mixing bosons and fermions across non-commuting triality frames.

---

### 3.4 Exact `W-0043` inner \(S_3\) triality obstruction inside real \(\mathfrak{e}_{8(-24)}\)

Because \(1 \in \mathbb{O}_s\) and \(1 \in \mathbb{O}\) both have norm \(+1\), the three generators \(J_1 = F_0(1 \otimes 1)\), \(J_2 = F_1(1 \otimes 1)\), \(J_3 = F_2(1 \otimes 1)\) retain exact negative Killing norm \(K(J_k, J_k) = -240 < 0\) inside real \(\mathfrak{e}_{8(-24)}\), spanning the compact triality subalgebra \(\mathfrak{so}(3)_{\mathrm{tri}} \subset \mathfrak{k}_{136}\).

**Proposition 3.3 (diagonal outer-triality / Lorentz-incompatibility obstruction in \(\mathfrak{e}_{8(-24)}\)).**
Porting `W-0043` Theorem 3's exact rational exponentials \(\Phi_C = \exp\bigl(\tfrac{2\pi}{3\sqrt{3}}\,\mathrm{ad}(J_1 + J_2 + J_3)\bigr)\), \(\Phi_{T_{12}} = \exp\bigl(\tfrac{\pi}{\sqrt{2}}\,\mathrm{ad}(J_1 - J_2)\bigr)\), and \(\Phi_{T_{23}} = \exp\bigl(\tfrac{\pi}{\sqrt{2}}\,\mathrm{ad}(J_2 - J_3)\bigr)\) verbatim to real \(\mathfrak{e}_{8(-24)}\) certifies over exact \(\mathbb{Q}\):
1. **Exact degree-5 minimal polynomials and \(S_3\) automorphism group on all `248` basis vectors:** \(D_C(D_C^2 + 3)(D_C^2 + 12) = 0\), \(D_{12}(D_{12}^2 + 2)(D_{12}^2 + 8) = 0\), \(\Phi_C^3 = I\), \(\Phi_{T_{12}}^2 = I\), \((\Phi_C \Phi_{T_{12}})^2 = I\), and all three maps preserve the \(\mathfrak{e}_{8(-24)}\) Lie bracket identically.
2. **Boson–fermion mixing under \(\Phi_C\):** \(\Phi_C\) permutes the three `120`-dim \(\mathfrak{so}(12, 4)_k\) subalgebras cyclically (`F_0(1 \otimes 1) \mapsto F_1(1 \otimes 1) \mapsto F_2(1 \otimes 1) \mapsto F_0(1 \otimes 1)`), mapping bosonic vector generators of \(\mathfrak{so}(12, 4)_0\) directly into spin-\(\tfrac{1}{2}\) fermionic generators of \(S_+^{12, 4} = F_1 \oplus F_2\).
3. **Failure to commute with 4D Lorentz \(\mathfrak{so}(1, 3)\):** Because \(\mathrm{Out}(E_8) = 1\), the inner \(S_3\) acts **diagonally** as outer triality on both \(\mathfrak{so}(4, 4) = \mathfrak{tri}(\mathbb{O}_s)\) and \(\mathfrak{so}(8) = \mathfrak{tri}(\mathbb{O})\). Applied to the DG-1 Lorentz subalgebra \(\mathfrak{so}(1, 3) \subset \mathfrak{so}(4, 4)\):
   \[
   \dim \mathfrak{so}(1, 3) = 6, \qquad
   \dim\bigl(\mathfrak{so}(1, 3) + \Phi_C(\mathfrak{so}(1, 3))\bigr) = 12, \qquad
   \dim\bigl(\mathfrak{so}(1, 3) + \Phi_C(\mathfrak{so}(1, 3)) + \Phi_C^2(\mathfrak{so}(1, 3))\bigr) = 15.
   \]
   Only the order-2 transposition \(\Phi_{T_{23}}\) (stabilizer of slot `0`: \(F_0(1 \otimes 1) \mapsto -F_0(1 \otimes 1)\), \(F_1(1 \otimes 1) \leftrightarrow -F_2(1 \otimes 1)\)) preserves \(\mathfrak{so}(12, 4)_0\) and \(\mathfrak{so}(1, 3)\) (`rank = 6`). Thus the inner \(S_3\) triality of \(\mathfrak{e}_{8(-24)}\) **cannot** serve as a Lorentz-commuting 3-generation flavor symmetry.

---

## 4. Handoff to Theorem 3 (external spacetime tensoring, composite routes, and Thread P verdict)

Theorems 1 and 2 together close the entire finite-dimensional exceptional Lie ladder above a single real \(\mathfrak{h}_3(\mathbb{O})\):
- \(\mathfrak{f}_4 \subset \mathfrak{e}_{6(-26)}\) (`W-0044`): blocks both Reading 1 (non-chiral real `16`) and Reading 2 (zero internal \(\mathfrak{su}(2)_L\)).
- \(\mathfrak{e}_{6(-78)} \subset \mathfrak{e}_{7(-25)}\) (Theorem 1): completely lifts Reading 1 (one full chiral SM generation on \(\mathbf{16} \subset \mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\)), but exhaustively blocks Reading 2 across all \(\mathfrak{so}(3,1) \hookrightarrow \mathfrak{su}(3,3)\) branches.
- \(\mathfrak{e}_{8(-24)} = L_3(\mathbb{O}_s, \mathbb{O})\) (Theorem 2): breaks Reading 2's existence wall (simultaneous \(\mathfrak{so}(1,3) \oplus \mathfrak{g}_{\mathrm{SM}}\) with `128` pure spin-\(\tfrac{1}{2}\) states), yet immediately hits the exact Distler–Garibaldi quaternionic mirror wall (`net chirality = 0`), the 3-generation dimension wall (`128 < 180`), and the `W-0043` inner-\(S_3\) Lorentz-incompatibility wall.

Theorem 3 will therefore audit the remaining structural routes outside a single real finite-dimensional Lie group \(E_8\): external spacetime-times-internal tensoring \(\mathrm{SL}(2, \mathbb{C}) \times E_{6(-78)}\) (Krasnov / Boyle / Baez–Bokor–Boyle / Furey–Hughes / Todorov–Drenska) versus infinite-dimensional / graded / superalgebraic enlargements (\(\mathfrak{e}_9, \mathfrak{e}_{10}, \mathfrak{e}_{11}\) and super-exceptional M-theory), and determine what genuinely survives for Thread P.

