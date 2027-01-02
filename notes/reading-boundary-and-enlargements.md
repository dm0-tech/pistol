# Lifting the Reading 1 / Reading 2 Wall Beyond One Real \(\mathfrak{h}_3(\mathbb{O})\)

Thread P Track 4B ([Issue #35](https://github.com/dm0-tech/pistol/issues/35); target wiki entry `W-0045`, building on `W-0044` / Track 4A). Machine-checked over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) in `examples/src/reading-boundary-enlargements.mjs` (`node examples/run.mjs` under `[W-0045]`).

Status: **Theorems 1–4 complete and machine-verified over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\)** (`examples/src/reading-boundary-enlargements.mjs`, `4/4` `[W-0045]` checks passing); Theorems 1–3 audited by an independent two-leg blind red-leg review (`3db7177`, all findings resolved) and Theorem 4 audited in `reviews/reading-boundary-enlargements-red-leg.md` for `W-0045` promotion on [PR #36](https://github.com/dm0-tech/pistol/pull/36) ([Issue #35](https://github.com/dm0-tech/pistol/issues/35)).

---

## 0. Question, scope, and verdicts for Theorems 1–4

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
| Real 248-dim \(\mathfrak{e}_{8(-24)} = L_3(\mathbb{O}_s, \mathbb{O})\) (Theorem 2) | **No (exact mirror doubling)** — compact \(\mathfrak{so}(10) \subset \mathfrak{so}(11,1) \subset \mathfrak{so}(12,4)_0 \subset \mathfrak{e}_{8(-24)}\) realizes all `16` SM Weyl states in \(V_{2,1}\), but always paired with their exact mirror \(\overline{\mathbf{16}}\) | **EXISTENCE LIFTED, CHIRALITY & 3-GEN BLOCKED** — \(\mathfrak{so}(1,3) \oplus \mathfrak{g}_{\mathrm{SM}} \subset \mathfrak{so}(12,4)_0\) acts on `128` pure spin-\(\tfrac{1}{2}\) states (`C_2 = -3/4 I_{128}`), **breaking Theorem 1's existence wall**, yet hits [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2) **Theorem 1.3 / Lemma 7.1**: \(V_{2,1} = (\mathbf{16}, +\tfrac{1}{2}) \oplus (\overline{\mathbf{16}}, -\tfrac{1}{2})\) has exact net chiral index `0` and explicit quaternionic anti-involution \(J_a^2 = -I_{128}\) commuting with all of \(G_{\max}\) across all 3 real-form index-1 cases (`a = 1, 3, 5`); only `1` of Wilson's `5` \(D_5 + D_3\) splittings keeps compact \(\mathfrak{so}(10)\); `128 < 180 < 192` blocks 3 independent generations; and `W-0043` inner \(S_3\) rotates \(\mathfrak{so}(1,3)\) to rank `12` (`15` for all 3) and mixes bosons \(F_0\) with fermions \(F_1, F_2\) |
| External direct product \(\mathrm{SL}(2,\mathbb{C})_{\mathrm{ext}} \times E_{6(-78)}\) and bi-Cayley triple \(W = V_{1/2}(e_3)_{\mathbb{C}}\) (Theorem 3A) | **COMPLETELY LIFTED (1 gen)** — positive hermitian Jordan triple \(W\) (all `4,096` triples closed, `12 I_16` trace form, `\dim_{\mathbb{R}}\mathfrak{inn}_{\mathbb{R}}(W) = 46`; [Baez–Bokor–Boyle 2026](https://arxiv.org/html/2607.10833v1)) realizes one chiral \(\mathbf{16}\) with `0` antilinear \(G_{LR}\) intertwiners (`32` for vector-like \(\mathfrak{su}(3)_c \oplus \mathfrak{u}(1)_{B-L}\) control) | **LIFTED BY EXTERNAL TENSORING (1 gen only; 3-gen blocked in one \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\))** — satisfies `(ToE1)`–`(ToE3)` and Coleman–Mandula cleanly by keeping Lorentz external (`C_2 = -3/4 I_2`), **abandoning** internal spacetime-matter unification and real Euclidean cone positivity (`26/26` \(i L_A\) leave \(\mathfrak{h}_3(\mathbb{O})^+\)); 3 Peirce `16`s overlap (`pairwise 8`, `triple 0`, `span 24 < 48`) |
| Krasnov \(\mathrm{Spin}(11, 3) \subset \mathrm{SO}(12, 4)_0\) chiral semi-spinor \(S_+^{11,3}\) (`64`) (Theorem 3B) | **COMPLETELY LIFTED (1 gen)** — isolating `2 H_{1,1} = 2 E_{7,8}` inside Theorem 2's \(\mathfrak{so}(12,4)_0\) splits \(S_+^{12,4} = 64_+ \oplus 64_-\), yielding `100%` chiral \(\mathbf{16}\) with **zero** mirror fermions | **CHIRALITY LIFTED AT COLEMAN–MANDULA / GHOST & 1-GEN COST** — drops the `28` extra \(\mathfrak{so}(12,4)_0\) generators and Theorem 2's \(J_1\) that swapped \(64_+ \leftrightarrow 64_-\), but leaves `40` mixed spacetime-internal coset generators with indefinite Killing inertia **`(30, 10, 0)`** (violating Coleman–Mandula in an S-matrix gauge theory) and caps capacity at `1` generation (`64 < 192`) |
| Infinite-dimensional \(K(E_{10})\) / Meissner–Nicolai `56 = 8 + 48` (Theorem 3C) | **3-GEN SM ELECTRIC-CHARGE MULTISET REPRODUCED (pointwise)** — exact Cartan ladder `E_6..E_11` (`det +3,+2,+1,0,-1,-2`; `E_10` hyperbolic `(9,1,0)`); outside \(\mathrm{SU}(8)\), the `K(E_10)` shift \(\mathcal{J}\) maps `48 = 56 - 8` fermions to ALL `48 = 3 x 16` SM electric charges with \(\sum Q_{\mathrm{em}} = \sum Q_{\mathrm{em}}^3 = 0\) ([Meissner–Nicolai 2025](https://arxiv.org/html/2503.13155)); full `Y`, `B-L`, and `SU(3)_c` assignments inside the unfaithful quotient are not constructed in our code | **OPEN / CONJECTURAL (unfaithful quotients & emergent spacetime)** — predicts `8` fractionally charged gravitinos (`+-2/3, +-1/3`), relies on finite-dimensional **unfaithful** quotients (not subgroups of \(K(E_{10})\)), leaves 4D spacetime / Lorentz emergence conjectural, and breaks finite-dimensional Jordan cone positivity |
| Classical-bit doubling \(\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O}) = \mathfrak{h}_3(\mathbb{O}) \otimes \mathbb{R}^2\) (`FC3`, Theorem 3D) | **Blocked** — keeps Euclidean cone positivity `(54, 0, 0)`, `W-0044` conditional expectation lattice, and \(\gamma\), but traps \(\mathrm{Der} = \mathfrak{f}_4 \oplus \mathfrak{f}_4\) (`dim 104`, zero compact \(\mathfrak{so}(10)\)) | **Blocked** — duplicating the classical pointer bit adds no chiral spinor coupling and leaves Reading 2's obstruction untouched |

**Structural takeaway for Thread P (Theorems 1–3):** The Reading 1 / Reading 2 wall is not an artifact of stopping at one real \(\mathfrak{h}_3(\mathbb{O})\). Across the entire finite-dimensional exceptional Lie ladder (`F_4 -> E_{6(-26)} -> E_{6(-78)} -> E_{7(-25)} -> E_{8(-24)}`), **no** finite-dimensional enlargement simultaneously preserves (a) Euclidean Jordan cone positivity (`W-0040`/`W-0044`), (b) internal 4D Lorentz + compact SM gauge covariance (`(ToE1)`–`(ToE2)`), (c) nonzero net chiral index (`(ToE3)`), and (d) three linearly independent generations (`192` real spinor states). Escaping the Distler–Garibaldi mirror wall requires leaving a single finite-dimensional real \(E_8\) via one of three explicitly priced exits — **external spacetime tensoring** (`SL(2,C)_ext x E_{6(-78)}` / bi-Cayley Jordan triple `W`, giving 1 chiral generation at the cost of externalizing Lorentz and losing the real cone), **Krasnov's non-compact \(\mathrm{Spin}(11,3)\)** (giving 1 chiral generation at the cost of `40` indefinite Coleman–Mandula/ghost coset generators), or **infinite-dimensional \(K(E_{10})\)** (giving the exact `48 = 3 x 16` SM charge spectrum and `8` fractionally charged gravitinos via unfaithful quotients with conjectural spacetime emergence). By contrast, `W-0044`'s color involution \(\gamma = \exp(\pi H_2) \in \mathrm{SU}(3)_c\) is **invariant across the entire magic-square tower**, slicing every octonionic real form down to its exact quaternionic sibling times \(\mathfrak{su}(2)\): `F_4 -> sp(3)+su(2)`, `E_{6(-26)} -> su*(6)+su(2)`, `E_{7(-25)} -> so*(12)+su(2)`, `E_{8(-24)} -> e_{7(-5)}+su(2)`.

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
1. The `133` explicit matrices are linearly independent and close exhaustively under the Kantor–Koecher–Tits 3-grading: \([\tilde{A}, \tilde{B}] = 0\) (all `351` pairs), \([\hat{A}, \hat{B}] = 0\) (all `351` pairs), all `729` commutators \([\tilde{A}, \hat{B}]\) lie in \(\mathfrak{g}_0 = \mathfrak{f}_4 \oplus L_{\mathfrak{h}_3(\mathbb{O})_0} \oplus \mathbb{R} H_0\), and all `79 × 27 = 2,133` pairs satisfy \([\mathfrak{g}_0, \tilde{\mathfrak{h}}_3] \subset \tilde{\mathfrak{h}}_3\) and \([\mathfrak{g}_0, \hat{\mathfrak{h}}_3] \subset \hat{\mathfrak{h}}_3\).
2. Every generator \(M\) preserves \(\Omega\) identically (\((\Omega M)^T = \Omega M\); negating the \(\xi\eta\) sign of \(\Omega\) is rejected) and annihilates the Freudenthal quartic invariant \(dI_4|_p(M p) = 0\) at dense rational test points \(p \in \mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) (flipping the quartic sign in \(I_4\) is rejected).
3. The exact trace-form Sylvester inertia of \(\mathfrak{e}_{7(-25)}\) on \(\mathbb{R}^{56}\) is **`(54, 79, 0)`**, certifying the non-compact real form \(\mathfrak{e}_{7(-25)}\) of signature \(54 - 79 = -25\).
4. The maximal compact subalgebra \(\mathfrak{k}_{79} = \mathfrak{f}_4 \oplus \{\tilde{A} - \hat{A} : A \in \mathfrak{h}_3(\mathbb{O})\}\) closes under the Lie bracket (`[\mathfrak{k}_{79}, \mathfrak{k}_{79}] \subset \mathfrak{k}_{79}`), has exact inertia **`(0, 79, 0)`**, and has a `1`-dimensional center spanned by \(Z_0 = \tilde{I}_3 - \hat{I}_3\). Its square satisfies the exact minimal polynomial \((Z_0^2 + I_{56})(Z_0^2 + 9 I_{56}) = 0\) with exact eigenspace decomposition: the `2`-dimensional \((-9)\)-eigenspace (`\mathbf{1}_{\mathbb{C}}`, complexified by \(\tfrac{1}{3} Z_0|_2\)) is \(\mathrm{span}\{(I_3, 0, -1, 0),\, (0, I_3, 0, -1)\}\), and the `54`-dimensional \((-1)\)-eigenspace (`\mathbf{27}_{\mathbb{C}}`, complexified by \(Z_0|_{54}\)) is \((\mathfrak{h}_3(\mathbb{O})_0 \oplus \mathfrak{h}_3(\mathbb{O})_0) \oplus \mathrm{span}\{(I_3, 0, 3, 0),\, (0, I_3, 0, 3)\}\) (note that \(Z_0\) couples the \(\mathrm{Tr}(X) I_3\) trace direction to the \(\mathbb{R} \oplus \mathbb{R}\) scalars rather than acting diagonally on the KKT coordinate summands). Hence \(\mathfrak{k}_{79} = \mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1)\), canonically embedding Boyle's compact \(\mathfrak{e}_{6(-78)}\) inside \(\mathfrak{e}_{7(-25)}\) with \(\mathbf{56}_{\mathbb{R}} \cong \mathbf{27}_{\mathbb{C}} \oplus \mathbf{1}_{\mathbb{C}}\).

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
   Explicitly constructed over exact \(\mathbb{Q}\) inside \(\mathfrak{su}(3,1) \subset \mathfrak{su}(3,3)\) in `checkComplexifiedAndFreudenthalE7Boundary()` (splitting compact \(\mathfrak{so}(3)_L \oplus \mathfrak{so}(3)_R\) via \(S_k = 4[L_i, L_j]\) and \(T_{a_k} = \tilde{a}_k - \hat{a}_k\) into \(R^\pm_k = \tfrac{1}{2}(S_k \pm T_{a_k})\), isolating compact \(\mathfrak{su}(2)_R \subset \mathfrak{su}(3)_R\), and certifying all \(\mathfrak{so}(3,1)_{\mathrm{vec}}\) rotation-boost and boost-boost brackets inside \(\mathrm{Cent}_{\mathfrak{su}(3,3)}(\mathfrak{su}(2)_R) = \mathfrak{su}(3,1) \oplus \mathfrak{u}(1)\)). Its exact centralizer with \(\mathfrak{su}(3)_c\) is **compact \(\mathfrak{su}(2)_R \oplus \mathfrak{u}(1)\)** (`dim 4`, inertia `(0, 4, 0)`), and its full centralizer in \(\mathfrak{e}_{7(-25)}\) has exact dimension `18`, center `0`, inertia `(6, 12, 0)`, and directly verified ideal split \(\mathfrak{su}(3,1) \oplus \mathfrak{su}(2)\) (`15` with inertia `(6, 9, 0)` + `3` with inertia `(0, 3, 0)`). **Fatal obstruction:** because \((\tfrac{1}{2}, \tfrac{1}{2})\) and \((0,0)\) are both integer-spin representations of \(\mathrm{SO}_0(3,1)\) (trivial on \(-1 \in \mathrm{SL}(2,\mathbb{C})\)), every tensor and exterior power — including \(\mathbf{56} \subset (\mathbf{3},\overline{\mathbf{6}}) \oplus (\overline{\mathbf{3}},\mathbf{6}) \oplus (\mathbf{1},\Lambda^3\mathbf{6})\) and \(\mathbf{133}\) — carries **strictly integer spin**. Machine-certified on all `56` dimensions:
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
   - **Double failure:** (a) maximal compact \(\mathfrak{k}(\mathfrak{e}_{7(7)}) = \mathfrak{su}(8)\) has dimension `63 < 78 = \dim \mathfrak{e}_{6(-78)}`, so Boyle's compact \(\mathfrak{e}_{6(-78)}\) does not even embed in \(\mathfrak{e}_{7(7)}\); (b) the octonionic color stabilizer \(\mathrm{Stab}_{\mathfrak{f}_{4(4)}}(\mathfrak{h}_3(\mathbb{C}_{e_1}))\) has dimension `8` and inertia **`(4, 4, 0)` = non-compact \(\mathfrak{su}(2, 1)\)** rather than compact \(\mathfrak{su}(3)_c\). As a structural Lie-theoretic corollary (not separately computed in our script), even for a compact \(\mathfrak{su}(3) \subset \mathfrak{su}(8) = \mathfrak{k}(\mathfrak{e}_{7(7)})\), the centralizer \(\mathfrak{su}(5, 1)\) (compact part \(\mathfrak{su}(5) \oplus \mathfrak{u}(1)\), dim `25`) has \(\min(5, 1) = 1 < 2\) and cannot even embed a single `(2, 2)` Dirac spinor \(\mathfrak{so}(3,1)\).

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
4. **Explicit link to Theorem 1 (\(\mathfrak{e}_{7(-25)} \oplus \mathfrak{sl}(2, \mathbb{R}) \subset \mathfrak{e}_{8(-24)}\)):** The self-dual long-root subalgebra \(\mathfrak{sl}(2, \mathbb{R}) = \mathrm{span}\{E_{0,1} + E_{4,5},\, E_{0,4} + E_{1,5},\, E_{0,5} - E_{1,4}\} \subset \mathfrak{so}(2, 2) \subset \mathfrak{tri}(\mathbb{O}_s)\) (exact inertia `(2, 1, 0)`) has exact `248`-dimensional centralizer of dimension **`133`** and Killing inertia **`(54, 79, 0)`** (signature `-25`) — realizing Theorem 1's Freudenthal conformal algebra \(\mathfrak{e}_{7(-25)}\) explicitly inside \(\mathfrak{e}_{8(-24)}\); its rescaled Casimir \(4 C_2(\mathfrak{sl}(2,\mathbb{R}))\) satisfies the exact minimal polynomial \(C(C - 3)(C - 8) = 0\) with \(\mathrm{Tr}(4 C_2) = 360\) and \(\mathrm{Tr}((4 C_2)^2) = 1200\), uniquely certifying the exact branching `248 = 133 + 3 + (56 × 2)`.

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

Alongside the one-generation chirality obstruction, **Section 2.7** of [Distler–Garibaldi 2010](https://arxiv.org/html/0905.2658v2) establishes an unconditional dimension wall for three generations inside any real form of \(E_8\) (cited from Distler–Garibaldi §2.7 and matching our constructed `128`-dimensional spinor spaces in \(\mathfrak{e}_{8(-24)}\) and \(\mathfrak{e}_{8(8)}\)): three linearly independent chiral SM generations (`15` Weyl fermions each, or `16` with \(\nu_R\)) require \(2 \times 2 \times 45 = 180\) real spinor degrees of freedom (`192` with \(3\,\nu_R\)), whereas the maximum \((-1)\)-eigenspace dimension in any real form of \(E_8\) is **`128`** (`128 < 180 < 192`). Consequently, proposals seeking three generations inside \(\mathfrak{e}_{8(-24)}\) ([Manogue–Dray–Wilson 2022](https://arxiv.org/html/2204.05310v2); [Chester–Marrani–Rios 2023](https://ui.adsabs.harvard.edu/abs/2023Parti...6..144C/abstract); [Wilson 2024](https://arxiv.org/html/2407.18279v3)) evade Distler–Garibaldi only by leaving the representation theory of a `(ToE1)`–`(ToE3)` subgroup — using non-compact gauge factors, non-commuting "overlapping" generation subspaces inside a single `128`-dimensional pot, or mixing bosons and fermions across non-commuting triality frames.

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

## 4. Theorem 3: External spacetime tensoring, chiral non-\(E_8\) enlargements, Kac–Moody / \(K(E_{10})\) routes, and the operational fate of Thread P

Theorems 1 and 2 closed the entire finite-dimensional exceptional Lie ladder above a single real \(\mathfrak{h}_3(\mathbb{O})\): \(\mathfrak{f}_4 \subset \mathfrak{e}_{6(-26)}\) blocks both readings, \(\mathfrak{e}_{6(-78)} \subset \mathfrak{e}_{7(-25)}\) lifts Reading 1 but exhaustively blocks Reading 2, and \(\mathfrak{e}_{8(-24)}\) lifts Reading 2 existence but immediately hits the exact Distler–Garibaldi quaternionic mirror wall (`net chirality = 0`), the `128 < 180 < 192` three-generation cap, and the `W-0043` inner-\(S_3\) Lorentz-incompatibility wall.

Theorem 3 (`checkExternalTensoringAndEnlargements()` in `examples/src/reading-boundary-enlargements.mjs`) audits over exact `BigInt` \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) the four structural routes left outside a single finite-dimensional real \(E_8\), together with the exact fate of Thread P's operational structures (`W-0040`/`W-0044` Euclidean cone positivity, `9`-stabilizer conditional expectation lattice, and \(\gamma = \exp(\pi H_2) \in \mathrm{SU}(3)_c\)) and Issue #35's false control `FC3`.

---

### 4.1 Pillar A: External spacetime tensoring \(\mathrm{SL}(2, \mathbb{C})_{\mathrm{ext}} \times E_{6(-78)}\), Baez–Bokor–Boyle bi-Cayley Jordan triple, and the 3-generation overlap wall

The cleanest escape from both Theorem 1's \(\mathfrak{e}_{7(-25)}\) Reading 2 no-go and Theorem 2's \(\mathfrak{e}_{8(-24)}\) mirror wall is to **refuse** to embed 4D Lorentz inside the internal exceptional Lie algebra at all, forming instead the Coleman–Mandula-compliant direct product ([Coleman–Mandula 1967 / Pelc–Horwitz 1996](https://arxiv.org/pdf/hep-th/9605147); [Haag–Łopuszański–Sohnius 1975](https://ncatlab.org/nlab/show/Haag%E2%80%93%C5%81opusza%C5%84ski%E2%80%93Sohnius+theorem)):
\[
G_{\mathrm{ext}} = \mathrm{SL}(2, \mathbb{C})_{\mathrm{ext}} \times E_{6(-78)} \supset \mathrm{SL}(2, \mathbb{C})_{\mathrm{ext}} \times \mathrm{Spin}(10) \supset \mathrm{SL}(2, \mathbb{C})_{\mathrm{ext}} \times G_{\mathrm{SM}},
\]
acting on the tensor-product Weyl spinor space
\[
\mathcal{H}_F = \bigl(\mathbb{C}^2_L \otimes W\bigr) \oplus \bigl(\overline{\mathbb{C}^2_R} \otimes \overline{W}\bigr), \qquad W = V_{1/2}(e_3)_{\mathbb{C}} \cong M_{2,1}(\mathbb{O}_{\mathbb{C}}) \cong \mathbf{16} \subset \mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}.
\]
This is the structural locus of [Boyle (2020 / J. Math. Phys. 67, 071701, 2026)](https://arxiv.org/html/2006.16265v2) (where the complexified Cayley plane \((\mathbb{C} \otimes \mathbb{O})\mathbb{P}^2\) has tangent space \((\mathbb{C} \otimes \mathbb{O})^2 = \mathbf{16}\), geometrically parallel to external Minkowski spacetime \(M_4 = \mathrm{ISO}(3,1)/\mathrm{SO}(3,1)\) without explicit \(\mathrm{SL}(2,\mathbb{C})\) unification) and [Baez–Bokor–Boyle (2026)](https://arxiv.org/html/2607.10833v1), who replace the Euclidean Jordan algebra \(\mathfrak{h}_3(\mathbb{O})\) by the doubly exceptional **bi-Cayley positive hermitian Jordan triple** \(W = M_{2,1}(\mathbb{O}_{\mathbb{C}}) \cong V_{1/2}(e_3)_{\mathbb{C}}\) with triple product
\[
\{X, Y, Z\} = (X \circ Y^*) \circ Z + (Z \circ Y^*) \circ X - Y^* \circ (X \circ Z),
\]
where \(Y^*\) is complex conjugation on \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) (preserving the real slice \(\mathfrak{h}_3(\mathbb{O})\)) and \(\circ\) is the complex-bilinear Jordan product of \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\).

**Proposition 4.1 (exact \(\mathbb{Q}[i]\) certification of external \(\mathrm{SL}(2, \mathbb{C})_{\mathrm{ext}} \times E_{6(-78)}\), bi-Cayley triple positivity, and the 3-generation overlap wall).**
Over exact `BigInt` \(\mathbb{Q}[i]\) in `checkExternalTensoringAndEnlargements()`:
1. **Clean `(ToE1)`–`(ToE3)` chirality and spin-\(\tfrac{1}{2}\) certification:** On \(\mathbb{C}^2_L\) the external Lorentz generators \(R_a^{\mathrm{ext}} = -\tfrac{i}{2}\sigma_a\) and \(K_a^{\mathrm{ext}} = -\tfrac{1}{2}\sigma_a\) satisfy the exact \(\mathfrak{so}(3,1)\) brackets with rotation Casimir \(\sum_a (R_a^{\mathrm{ext}})^2 = -\tfrac{3}{4} I_2\). On the `16`-dimensional complex Peirce spinor \(V_{1/2}(e_1)_{\mathbb{C}}\), solving the exact `512`-unknown real linear system (`16 x 16` complex matrix \(T\) with `512` real entries) for antilinear intertwiners \(T \in \mathrm{Hom}_G(\mathbf{16}, \overline{\mathbf{16}})\) (`T M = M^* T` for all \(M \in \mathfrak{g}\)) gives:
   - **Vector-like control** \(\mathfrak{g}_{\mathrm{vec}} = \mathfrak{su}(3)_c \oplus \mathfrak{u}(1)_{B-L}\): \(\dim_{\mathbb{R}} \mathrm{Hom}_{\mathfrak{g}_{\mathrm{vec}}}(\mathbf{16}, \overline{\mathbf{16}}) = 32 > 0\) (non-chiral / self-conjugate).
   - **Chiral Pati–Salam / Left–Right subalgebra** \(\mathfrak{g}_{LR} = \mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \oplus \mathfrak{u}(1)_{B-L} \subset \mathfrak{so}(10)_1\): **`\dim_{\mathbb{R}} \mathrm{Hom}_{\mathfrak{g}_{LR}}(\mathbf{16}, \overline{\mathbf{16}}) = 0`** identically. Thus \(\mathbb{C}^2_L \otimes \mathbf{16}\) is strictly chiral with zero mirror fermions (`net chiral index = 1`).
2. **Exact Baez–Bokor–Boyle bi-Cayley positive hermitian Jordan triple:** On the `16`-complex-dimensional subspace \(W = V_{1/2}(e_3)_{\mathbb{C}} = F_{23}(\mathbb{O})_{\mathbb{C}} \oplus F_{31}(\mathbb{O})_{\mathbb{C}}\):
   - **Exhaustive closure:** \(\{e_p, e_q, e_r\} \in W\) holds across **all `16 × 16 × 16 = 4,096` basis triples** of \(W\).
   - **Jordan triple identity:** \(\{a, b, \{x, y, z\}\} = \{\{a, b, x\}, y, z\} - \{x, \{b, a, y\}, z\} + \{x, y, \{a, b, z\}\}\) holds identically on complex Gaussian-rational test vectors (and a mutation control dropping the third term \(-Y^* \circ (X \circ Z)\) fails the identity immediately).
   - **Strictly positive-definite trace sesquilinear form and exact `46`-dim inner structure algebra:** Evaluating the exact trace form \(\langle e_p \mid e_q \rangle = \mathrm{Tr}_W\bigl(z \mapsto \{e_p, e_q, z\}\bigr)\) across all `16 × 16 = 256` basis pairs directly certifies
     \[
     \langle e_p \mid e_q \rangle = 12\,\delta_{pq} \qquad (p, q = 1, \dots, 16),
     \]
     strictly positive-definite over \(\mathbb{Q}\), and computing the exact real rank of the skew-Hermitian span of inner derivations \(\{i(D_{e_p, e_q} + D_{e_q, e_p}),\, D_{e_p, e_q} - D_{e_q, e_p}\}\) directly certifies \(\dim_{\mathbb{R}} \mathfrak{inn}_{\mathbb{R}}(W) = 46 = \dim(\mathfrak{so}(10) \oplus \mathfrak{u}(1))\) ([Baez–Bokor–Boyle 2026](https://arxiv.org/html/2607.10833v1)) with zero floating-point error.
3. **Exact 3-generation overlap wall inside a single \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\):** [Boyle (2026)](https://arxiv.org/html/2006.16265v2) (§6) and [Furey–Hughes (2025)](https://arxiv.org/abs/2409.17948) explore three triality-related \(\mathrm{Spin}(10)\) embeddings stabilizing \(e_1, e_2, e_3\) inside one \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\). Over exact \(\mathbb{Q}\), the three `16`-complex-dimensional Peirce spinor subspaces \(V_{1/2}(e_1)_{\mathbb{C}}, V_{1/2}(e_2)_{\mathbb{C}}, V_{1/2}(e_3)_{\mathbb{C}}\) satisfy:
   \[
   \dim_{\mathbb{C}} V_{1/2}(e_k)_{\mathbb{C}} = 16, \qquad
   \dim_{\mathbb{C}}\bigl(V_{1/2}(e_j)_{\mathbb{C}} \cap V_{1/2}(e_k)_{\mathbb{C}}\bigr) = 8 \quad (j \neq k), \qquad
   \dim_{\mathbb{C}}\bigcap_{k=1}^3 V_{1/2}(e_k)_{\mathbb{C}} = 0,
   \]
   \[
   \dim_{\mathbb{C}}\bigl(V_{1/2}(e_1)_{\mathbb{C}} + V_{1/2}(e_2)_{\mathbb{C}} + V_{1/2}(e_3)_{\mathbb{C}}\bigr) = 24 < 48 = 3 \times 16.
   \]
   The three Peirce spinors share `8`-dimensional pairwise overlaps (`F_{23}, F_{31}, F_{12}`) and span only the `24`-dimensional off-diagonal sector of \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\), exactly half the `48` complex states needed for three linearly independent chiral generations. Realizing three generations under external tensoring therefore requires an **additional** external flavor factor (e.g. \(W^{\oplus 3}\) or a separate flavor symmetry) — matching the explicit open status in [Baez–Bokor–Boyle (2026)](https://arxiv.org/html/2607.10833v1).

---

### 4.2 Pillar B: Krasnov's \(\mathrm{Spin}(11, 3)\) chiral semi-spinor inside \(\mathfrak{so}(12, 4)_0 \subset \mathfrak{e}_{8(-24)}\) and its Coleman–Mandula / ghost price

[Krasnov (2021 / J. Math. Phys. 63, 031701, 2022)](https://arxiv.org/html/2104.01786v1) (building on [Krasnov 2021](https://arxiv.org/html/1912.11282v2)) proposes a non-compact finite-dimensional Lie group that **does** unify 4D Lorentz \(\mathrm{Spin}(1, 3)\) and compact \(\mathrm{Spin}(10)\) on a **purely chiral** semi-spinor without mirror fermions: \(\mathrm{Spin}(11, 3)\) acting on its `64`-real-dimensional Majorana–Weyl semi-spinor \(S_+^{11,3} = \mathbb{O} \otimes \tilde{\mathbb{O}}\).

Because \(\mathfrak{so}(11, 3) \subset \mathfrak{so}(12, 4)_0 \subset \mathfrak{e}_{8(-24)}\), we can surgically isolate Krasnov's exact algebra and semi-spinor **directly inside Theorem 2's exact \(\mathbb{Q}\) model of \(\mathfrak{e}_{8(-24)}\)** — pinpointing to the exact generator why \(\mathrm{Spin}(11, 3)\) evades Distler–Garibaldi's mirror doubling and what exact physical price it pays.

**Proposition 4.2 (surgical isolation of Krasnov's \(\mathrm{Spin}(11, 3)\) inside \(\mathfrak{so}(12, 4)_0 \subset \mathfrak{e}_{8(-24)}\)).**
Inside Theorem 2's `120`-dimensional \(\mathfrak{so}(12, 4)_0 = \mathrm{span}\{E_{I, J} : 0 \le I < J \le 15\}\) (signature `(12+, 4-)` on `0..15`, with `0..3, 8..15` positive and `4..7` negative), dropping the single hyperbolic plane \(\{7, 8\}\) of Theorem 2's non-compact boost \(H_{1,1} = E_{7, 8}\) isolates the `14`-dimensional subspace of signature `(11+, 3-)` on `\{0, 1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15\}`. Over exact `BigInt` \(\mathbb{Q}\):
1. **Exact \(\mathfrak{so}(11, 3)\) subalgebra and inertia:** Dropping indices `7` (`-`) and `8` (`+`) leaves the `91`-dimensional subalgebra
   \[
   \mathfrak{so}(11, 3) = \mathrm{span}\{E_{I, J} : I < J,\ I, J \notin \{7, 8\}\} \subset \mathfrak{so}(12, 4)_0
   \]
   with exact Killing inertia **`(33, 58, 0)`** (`33` non-compact boosts, `58` compact rotations; `58 - 33 = 25`), containing both Theorem 2's DG-1 Lorentz algebra \(\mathfrak{so}(1, 3)\) on `\{0, 4, 5, 6\}` (`1+`, `3-`) and compact \(\mathfrak{so}(10)\) on `\{1, 2, 3, 9, 10, 11, 12, 13, 14, 15\}` (`10+`).
2. **Exact chiral split of \(S_+^{12, 4}\) by \(2 H_{1, 1} = 2 E_{7, 8}\):** On the `128`-dimensional semi-spinor \(S_+^{12, 4} = F_1 \oplus F_2\), the operator \(2 H_{1, 1} = 2 E_{7, 8}\) satisfies \((2 H_{1, 1})^2 = I_{128}\) and \(\mathrm{Tr}(2 H_{1, 1}) = 0\), splitting
   \[
   S_+^{12, 4} = S_+^{11, 3} \oplus S_-^{11, 3} \qquad (128 = 64_+ \oplus 64_-).
   \]
   - Every one of the `91` generators of \(\mathfrak{so}(11, 3)\) commutes with \(2 H_{1, 1}\) (`0/91` cross-block entries), preserving \(S_+^{11, 3}\) (`64`) and \(S_-^{11, 3}\) (`64`) separately.
   - All `28` remaining non-\(H_{1,1}\) generators of \(\mathfrak{so}(12, 4)_0\) (`E_{I, 7}, E_{I, 8}` for \(I \notin \{7, 8\}\)) **anticommute** with \(2 H_{1, 1}\), swapping \(S_+^{11, 3} \leftrightarrow S_-^{11, 3}\).
   - Theorem 2's Distler–Garibaldi Lemma 7.1 quaternionic anti-involution \(J_1 = (2 E_{4, 6})(2 E_{0, 7}) \circ \mathrm{conj}\) **anticommutes** with \(2 H_{1, 1}\), swapping \(S_+^{11, 3} \leftrightarrow S_-^{11, 3}\).
3. **100% pure chirality on \(S_+^{11, 3}\):** Restricting Theorem 2's `V_{2,1}` (`32` complex Weyl states = `(\mathbf{16}, +\tfrac{1}{2}) \oplus (\overline{\mathbf{16}}, -\tfrac{1}{2})`) to the `+1`-eigenspace \(S_+^{11, 3}\) directly certifies `s_1 s_2 s_3 s_4 s_5 = +1` on all `16` spin-up states (with `0` states in \(\overline{\mathbf{16}}\)), recovers all `6` exact Standard Model left-handed Weyl multiplets (`Q_L:6, u_R^c:3, d_R^c:3, L_L:2, e_R^c:1, \nu_R^c:1`), and verifies the identical `16`-weight multiset on the `(-1, -1)` spin-down component of \(S_+^{11, 3}\). Thus Distler–Garibaldi's mirror wall in \(\mathfrak{e}_{8(-24)}\) is caused precisely by completing \(\mathfrak{so}(11, 3)\) to \(\mathfrak{so}(12, 4)_0\) (adding the `28` swapping generators and the `128` spinorial generators of \(E_8\)), which forces \(S_+^{11, 3}\) and its mirror \(S_-^{11, 3}\) to appear together.
4. **The exact Coleman–Mandula / ghost & 1-generation price:** Inside \(\mathfrak{so}(11, 3)\) (`dim 91`), removing the `6`-dim Lorentz \(\mathfrak{so}(1, 3)\) and `45`-dim compact \(\mathfrak{so}(10)\) leaves **`40` mixed spacetime-internal coset generators** (`4 \times 10 = 40`, i.e., `E_{a, b}` mixing a Lorentz index with an internal \(\mathrm{SO}(10)\) index) whose exact Killing inertia is **`(30, 10, 0)`** (`30` non-compact, `10` compact — strictly indefinite). In any 4D relativistic S-matrix gauge theory built directly on \(\mathrm{Spin}(11, 3)\), those `40` mixed generators violate the [Coleman–Mandula theorem](https://arxiv.org/pdf/hep-th/9605147) (and produce ghost kinetic signs from the indefinite `(30, 10)` Killing metric) unless broken / realized non-dynamically as a gravitational/frame symmetry (as in Krasnov's non-gauge / Plebanski gravity interpretation). Moreover, \(S_+^{11, 3}\) has real dimension `64`, capping capacity at **one** chiral generation (`64 < 192` needed for three generations).

---

### 4.3 Pillar C: Infinite-dimensional Kac–Moody ladder \(E_6 \dots E_{11}\) and Meissner–Nicolai's \(K(E_{10})\) `56 = 8 + 48` mechanism

To reach **three** chiral generations (`48` Weyl fermions = `3 x 16`) without external flavor duplication, [Kleinschmidt–Nicolai (2015)](https://arxiv.org/html/1504.01586), [Meissner–Nicolai (2018)](https://arxiv.org/pdf/1804.09606), and [Meissner–Nicolai (JHEP 08 (2025) 054)](https://arxiv.org/html/2503.13155) climb beyond finite-dimensional \(E_8\) to the infinite-dimensional hyperbolic Kac–Moody algebra \(E_{10}\) and its involutory maximal compact subalgebra \(K(E_{10})\), reviving Gell-Mann's `1983` `48 = 56 - 8` fermion count from 4D \(\mathcal{N} = 8\) supergravity (`56` spin-\(\tfrac{1}{2}\) fermions minus `8` Goldstinos absorbed by the `8` massive gravitinos).

**Proposition 4.3 (exact `BigInt` Cartan ladder `E_6..E_11` and Meissner–Nicolai `56 = 8 + 48` charge/anomaly audit).**
Over exact `BigInt` \(\mathbb{Q}\) in `checkExternalTensoringAndEnlargements()`:
1. **Exact Kac–Moody Cartan determinant & Sylvester inertia ladder (`E_6..E_{11}`):** Extending the \(E_8\) Dynkin diagram along its long leg yields Cartan matrices \(A(E_n)\) with exact determinant \(\det A(E_n) = 9 - n\) and exact Sylvester inertia:
   | Algebra | Rank \(n\) | \(\det A(E_n)\) | Sylvester inertia `(pos, neg, zero)` | Kac–Moody type |
   |---|---:|---:|---|---|
   | \(E_6\) | `6` | `+3` | `(6, 0, 0)` | Finite-dimensional |
   | \(E_7\) | `7` | `+2` | `(7, 0, 0)` | Finite-dimensional |
   | \(E_8\) | `8` | `+1` | `(8, 0, 0)` | Finite-dimensional (last positive-definite) |
   | \(E_9 = E_8^{(1)}\) | `9` | `0` | `(8, 0, 1)` | Affine (positive semidefinite) |
   | \(E_{10}\) | `10` | `-1` | `(9, 1, 0)` | **Hyperbolic** (every proper subdiagram finite or affine; verified across all `10` principal minors) |
   | \(E_{11}\) | `11` | `-2` | `(10, 1, 0)` | **Lorentzian, non-hyperbolic** (deleting the outer node leaves `E_{10}`, which has det `-1 < 0`) |
2. **Exact Gell-Mann / Meissner–Nicolai `56 = 8 + 48` electric-charge audit:** Inside 4D \(\mathcal{N}=8\) supergravity's \(\mathrm{SU}(8)\) R-symmetry (`\mathbf{56} = \Lambda^3 \mathbf{8}`), using the exact [Meissner–Nicolai (2025)](https://arxiv.org/html/2503.13155) diagonal \(\mathrm{SU}(3)_c \times \mathrm{U}(1)_{\mathrm{em}}\) embedding \(z = (+1,+1,+1,-1,-1,-1,+3,-3)\) and sign vector \(\epsilon = (+1,+1,+1,-1,-1,-1,+1,-1)\):
   - **Pure \(\mathrm{SU}(8)\) failure:** Under the traceless \(\mathrm{SU}(8)\) generator \(Q_{\mathrm{SU}(8)}(i,j,k) = \tfrac{1}{6}(z_i + z_j + z_k)\), **none** of the `48` non-Goldstino states reproduce Standard Model quark/lepton electric charges (all charges are shifted by \(\pm \tfrac{1}{6}\)).
   - **Exact \(K(E_{10})\) shift \(\mathcal{J}\):** Adding the extra \(K(E_{10}) \setminus \mathrm{SU}(8)\) generator \(\mathcal{J}(i,j,k) = \tfrac{1}{2}(\epsilon_i + \epsilon_j + \epsilon_k - \epsilon_i \epsilon_j \epsilon_k) \in \{\pm 1\}\) gives \(Q_{\mathrm{em}} = \tfrac{1}{6}(z_i + z_j + z_k + \mathcal{J})\), which reproduces **every single one** of the `48 = 3 x 16` Standard Model Weyl fermion electric charges:
     \[
     Q_{\mathrm{em}}(48) = \bigl\{\,+\tfrac{1}{3}: 9,\ -\tfrac{1}{3}: 9,\ +\tfrac{2}{3}: 9,\ -\tfrac{2}{3}: 9,\ +1: 3,\ -1: 3,\ 0: 6\,\bigr\}
     \]
     with directly verified vanishing electric-charge sums \(\sum Q_{\mathrm{em}} = \sum Q_{\mathrm{em}}^3 = 0\) on both the `48`-fermion and `8`-Goldstino sets (full weak hypercharge \(Y\), \(B - L\), and \(\mathrm{SU}(3)_c\) color assignments inside the unfaithful \(K(E_{10})\) quotient are cited from [Meissner–Nicolai 2025](https://arxiv.org/html/2503.13155) and not constructed in our code).
   - **Sharp falsifiable prediction (`8` fractionally charged gravitinos):** On the `8` Goldstinos (`(i,j,k)` absorbed by the `8` spin-\(\tfrac{3}{2}\) gravitinos), the same shift produces fractional electric charges
     \[
     Q_{\mathrm{em}}(8) = \bigl\{\,+\tfrac{2}{3}: 1,\ -\tfrac{2}{3}: 1,\ +\tfrac{1}{3}: 3,\ -\tfrac{1}{3}: 3\,\bigr\}.
     \]
3. **Explicit structural caveats (verbatim from [Meissner–Nicolai 2025](https://arxiv.org/html/2503.13155)):** Unlike Theorem 1–2's faithful Lie-algebra representations, the \(K(E_{10})\) realization on the `56` fermions (and `320` gravitino components) passes through finite-dimensional **unfaithful quotients** (\(\mathfrak{G}_D = \mathrm{SO}(32)\), \(\mathfrak{G}_{RS} = \mathrm{SO}(288, 32) \supset \mathrm{SO}(224) \supset \mathrm{U}(2) \times \mathrm{SU}(56)\)) which are **not** subgroups of \(K(E_{10})\). The charge matching is strictly **pointwise/kinematical** (at a single spatial point in the \(E_{10}\) cosmological billiard); full 4D spacetime / Lorentz emergence, local \(\mathrm{SU}(2)_L\) electroweak dynamics, and finite-dimensional Jordan positivity remain open conjectures.

---

### 4.4 Pillar D: Fate of Thread P's operational structures (`W-0040`/`W-0044`) and Issue #35 False Control `FC3`

Finally, Theorem 3 audits what happens to every Thread P operational invariant proved in `W-0040`–`W-0044` as one leaves a single real \(\mathfrak{h}_3(\mathbb{O})\).

**Proposition 4.4 (cone death, magic-square \(\gamma\)-tower universality, and `FC3` classical-bit doubling).**
Over exact `BigInt` \(\mathbb{Q}\) in `checkExternalTensoringAndEnlargements()`:
1. **Death of Euclidean Jordan cone positivity above \(\mathfrak{h}_3(\mathbb{O})\):**
   - **On \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) (`E_{6(-78)}`):** All `26` imaginary Jordan multiplications \(i L_A\) (`\mathrm{Tr}(A) = 0`) map real positive elements \(I_3 \in \mathfrak{h}_3(\mathbb{O})^+\) into nonzero pure-imaginary elements `i A \notin \mathfrak{h}_3(\mathbb{O})` (`26/26` break the real slice). The maximal subalgebra of \(\mathfrak{e}_{6(-78)}\) preserving the real Euclidean Jordan cone \(\mathfrak{h}_3(\mathbb{O})^+\) is strictly \(\mathfrak{f}_4\) — where Reading 1 is blocked.
   - **On `56`-dim \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) (`E_{7(-25)}`):** The central generator \(Z_0 = \tilde{I}_3 - \hat{I}_3 \in \mathfrak{u}(1) \subset \mathfrak{k}_{79} \subset \mathfrak{e}_{7(-25)}\) satisfies the exact minimal polynomial \((Z_0^2 + I_{56})(Z_0^2 + 9 I_{56}) = 0\) with eigenspace dimensions `54` (`\lambda = -1`) and `2` (`\lambda = -9`). Therefore \(\exp(\pi Z_0) = -I_{56} \in K \subset E_{7(-25)}\), so \(-p \in \mathrm{Orbit}_{E_{7(-25)}}(p)\) for every \(p \in \mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\). **No** salient (\(C \cap (-C) = \{0\}\)) \(E_{7(-25)}\)-invariant convex cone can exist on \(\mathbf{56}\).
   - **On `248`-dim \(\mathfrak{e}_{8(-24)}\):** In addition to the structural fact that \(-I\) lies in the Weyl group \(W(E_8)\), Theorem 4 (§5.2) directly proves over exact `BigInt` \(\mathbb{Q}\) that \(\dim \mathrm{Cent}_{\mathfrak{e}_{8(-24)}}(\mathfrak{k}_{136}) = 0\) across all `136` compact generators of \(\mathfrak{k}_{136} = \mathfrak{e}_{7(-133)} \oplus \mathfrak{su}(2)\) (with a single-generator control of dimension `92`), certifying that the adjoint module carries no salient invariant convex cone and that `W-0044`'s `9`-stabilizer Jordan conditional-expectation lattice \(E_G : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{O})^G\) does not extend to an order-preserving Jordan projection on \(\mathbf{56}\) or \(\mathbf{248}\).
2. **Exact universality of `W-0044`'s color involution \(\gamma = \exp(\pi H_2) \in \mathrm{SU}(3)_c\) across the entire magic-square tower:**
   In sharp contrast to cone positivity, `W-0044` Theorem 4's involutive automorphism \(\gamma = \exp(\pi H_2) \in \mathrm{SU}(3)_c\) (acting as `+1` on \(\mathbb{H} = \mathrm{span}\{e_0, e_1, e_2, e_3\}\) and `-1` on \(\mathbb{H}^\perp = \mathrm{span}\{e_4, e_5, e_6, e_7\}\)) lifts **canonically** up the entire non-compact split-second-factor octonionic row \(M(\mathbb{O}, \mathbb{A}_s)\) of the Freudenthal–Tits magic square, preserving \(\Omega\), \(I_4\), and the full \(\mathfrak{e}_{8(-24)}\) Lie bracket identically, and grading every octonionic real form into its exact **quaternionic-row sibling times compact \(\mathfrak{su}(2)\)** plus the exact quaternionic spinor/Freudenthal module times \(\mathbf{2}\):

   | Magic-square level | Octonionic real form | Exact \(\gamma\)-split \(\mathfrak{g}_+ \oplus \mathfrak{g}_-\) | Exact Killing inertia of \(\mathfrak{g}_+\) | Exact Killing inertia of \(\mathfrak{g}_-\) | Identification of \(\mathfrak{g}_+\) (quaternionic row \(\times \mathfrak{su}(2)\)) |
   |---|---|---|---|---|---|
   | \(M(\mathbb{O}, \mathbb{R})\) (`W-0044`) | \(\mathfrak{f}_4\) (`52`) | `24_+ + 28_-` | `(0, 24, 0)` | `(0, 28, 0)` | \(\mathfrak{sp}(3) \oplus \mathfrak{su}(2)\) |
   | \(M(\mathbb{O}, \mathbb{C}_s)\) (`W-0044`) | \(\mathfrak{e}_{6(-26)}\) (`78`) | `38_+ + 40_-` | `(14, 24, 0)` | `(12, 28, 0)` | \(\mathfrak{su}^*(6) \oplus \mathfrak{su}(2)\) |
   | \(M(\mathbb{O}, \mathbb{H}_s)\) (Thm 1/3) | \(\mathfrak{e}_{7(-25)}\) (`133`) | `69_+ + 64_-` | `(30, 39, 0)` | `(24, 40, 0)` | \(\mathfrak{so}^*(12) \oplus \mathfrak{su}(2)\) (`66 (30,36) + 3 (0,3)`; `56 = 32_+ + 24_-`) |
   | \(M(\mathbb{O}, \mathbb{O}_s)\) (Thm 2/3) | \(\mathfrak{e}_{8(-24)}\) (`248`) | `136_+ + 112_-` | `(64, 72, 0)` | `(48, 64, 0)` | \(\mathfrak{e}_{7(-5)} \oplus \mathfrak{su}(2)\) (`133 (64,69) + 3 (0,3)`) |

   Every positive and negative inertia sum checks to the last integer (`30+24=54`, `39+40=79`; `64+48=112`, `72+64=136`), and both the `69 = 66 + 3` (`\mathfrak{so}^*(12) \oplus \mathfrak{su}(2)`) and `136 = 133 + 3` (`\mathfrak{e}_{7(-5)} \oplus \mathfrak{su}(2)`) ideal splits are directly certified via exact nullspaces and centralizers. Thus the `W-0044` observable-algebra boundary \(\gamma \in \mathrm{SU}(3)_c\) is a **tower-wide symmetry invariant** even where Euclidean Jordan cone positivity disappears.
3. **Issue #35 False Control `FC3` — classical-bit doubling \(\mathfrak{h}_3(\mathbb{O}) \otimes \mathbb{R}^2 = \mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})\) (`dim 54`):**
   Motivated by `W-0044` Theorem 3's BGW composite \(\mathfrak{h}_3(\mathbb{C}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_6(\mathbb{C}) \oplus \mathfrak{h}_6(\mathbb{C})\), our script constructs the genuine `54`-dimensional Jordan algebra \(\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})\) explicitly:
   - Its `54 × 54` trace Gram matrix has exact Sylvester inertia **`(54, 0, 0)`** (preserving Euclidean Jordan cone positivity, the `9`-stabilizer conditional expectation lattice, and \(\gamma\)).
   - Its `104` explicit block-diagonal `54 × 54` derivation matrices have computed rank **`104`** and satisfy the `54`-dimensional Jordan Leibniz identity identically, certifying
     \[
     \mathrm{Der}\bigl(\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})\bigr) = \mathfrak{f}_4 \oplus \mathfrak{f}_4 \qquad (\dim = 104).
     \]
   - Exact unitality \(L_{I_3} = I_{27}\) on each simple factor forces any cross-copy block \(B\) of a derivation \(D = \begin{pmatrix} A & B \\ C & E \end{pmatrix}\) to vanish via \(0 = D\bigl((I_3, 0) \circ (0, y)\bigr) = (B(y),\, C(I_3) \circ y)\), and an explicit cross-copy mutation \(B_{\mathrm{cross}} : (x, y) \mapsto (y, 0)\) is directly rejected on \((I_3, 0) \circ (0, e_1) = 0\).
   Because \(\mathfrak{f}_4 \oplus \mathfrak{f}_4\) has maximal simple factor rank `4 < 5` (zero compact \(\mathfrak{so}(10)\)), classical-bit doubling leaves Reading 1's chirality wall and Reading 2's Lorentz-weak wall completely intact. Thus preserving the real Euclidean cone via classical-bit doubling cannot bypass the `W-0044` boundary.

---

### 4.5 Consolidated Theorem 3 verdict for Thread P

Theorem 3 completes the structural map of all routes above one real \(\mathfrak{h}_3(\mathbb{O})\). The **five-way trade-off** is sharp and machine-verified:
1. **Keep the real Euclidean Jordan cone** (`\mathfrak{h}_3(\mathbb{O})` or `FC3` `\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})`) \(\implies\) Reading 1 and Reading 2 both remain blocked (`W-0044`, Theorem 3D).
2. **Keep finite-dimensional internal symmetry + chirality (1 gen), give up the real cone and internal Lorentz** (`\mathrm{SL}(2,\mathbb{C})_{\mathrm{ext}} \times E_{6(-78)}` / bi-Cayley positive hermitian Jordan triple `W`) \(\implies\) clean `(ToE1)`–`(ToE3)` and strictly positive trace form `12 I_{16}`, but Lorentz is external and `3` generations require an external flavor factor (`24 < 48` overlap wall; Theorem 3A).
3. **Keep finite-dimensional internal Lorentz + compact SM + 1 chiral generation, give up Coleman–Mandula / gauge positivity** (Krasnov \(\mathrm{Spin}(11,3) \subset \mathrm{SO}(12,4)_0\)) \(\implies\) `100%` chiral `16` with zero mirrors, at the exact price of `40` indefinite mixed coset generators `(30, 10, 0)` and a `1`-generation cap (`64 < 192`; Theorem 3B).
4. **Keep finite-dimensional exceptional unification at \(E_8\)** (\(\mathfrak{e}_{8(-24)}\)) \(\implies\) Reading 2 existence holds, but Distler–Garibaldi forces `0` net chirality (`J_a^2 = -I_{128}`), `128 < 180` blocks `3` generations, and `W-0043` inner \(S_3\) rotates \(\mathfrak{so}(1,3)\) and mixes bosons with fermions (Theorem 2).
5. **Reach `3` generations (`48 = 3 x 16`) inside one exceptional symmetry tower** (Meissner–Nicolai \(K(E_{10})\)) \(\implies\) exact `48` SM electric charges (`\sum Q_{\mathrm{em}} = \sum Q_{\mathrm{em}}^3 = 0`), at the cost of infinite-dimensional Kac–Moody symmetry, unfaithful finite quotients (full `Y`, `B - L`, and `SU(3)_c` assignments not constructed here), `8` fractionally charged gravitinos, and conjectural 4D spacetime emergence (Theorem 3C).

---

## 5. Theorem 4: Cross-Track Consolidation (`W-0040`–`W-0044` \(\to\) `W-0045`) & Universal-Property Table

Theorem 4 (`checkTrack4bConsolidation()` in `examples/src/reading-boundary-enlargements.mjs`, `[W-0045]` Check 4 in `examples/run.mjs`) consolidates Theorems 1–3 with `W-0040`–`W-0044` over exact `BigInt` \(\mathbb{Q}\) into four unified invariants: (A) the complete 4-rung Weyl–Berger reflection bridge unifying `W-0042` and `W-0044`'s \(\gamma \in \mathrm{SU}(3)_c\) across the entire split-second-factor magic-square row; (B) a single exact-rational salient-cone existence criterion \(\dim V^{\mathfrak{k}}\) separating all six candidate modules; (C) literal canonical matrix-subspace embeddings of the `FC2` Freudenthal subalgebras inside \(\mathfrak{e}_{7(-25)}\); and (D) the cross-track universal-property table locking the five-way Reading 1 / Reading 2 trade-off.

---

### 5.1 Part A: The complete 4-rung Weyl–Berger reflection bridge \(M(\mathbb{O}, \mathbb{A}_s) \leftrightarrow M(\mathbb{O}_s, \mathbb{A}_s)\)

**Theorem 4A (magic-square universality of \(\gamma \in \mathrm{SU}(3)_c\) and the 4-rung Weyl–Berger bridge).**
Over exact `BigInt` \(\mathbb{Q}\):
1. **Color-group origin of the Cayley–Dickson spine (`W-0042` \(\times\) `W-0044` \(\to\) `W-0045`):** Grading `W-0044`'s `8`-dimensional color algebra \(\mathfrak{su}(3)_c = \mathrm{Stab}_{\mathfrak{g}_2}(e_1)\) under the Cayley–Dickson involution \(\gamma = \mathrm{diag}(+1^{15}, -1^{12})\) splits \(\mathfrak{su}(3)_c = 4_+ \oplus 4_-\) with derived ideal
   \[
   \mathfrak{su}(2)_{\mathrm{fix}\mathbb{H}} := [\mathfrak{su}(3)_c^+,\, \mathfrak{su}(3)_c^+] \equiv \ker\bigl(\mathfrak{f}_4^+\big|_{\mathfrak{h}_3(\mathbb{H})}\bigr) \qquad (\dim = 3,\ \text{inertia }(0, 3)).
   \]
   Evaluating \(I_{27} + 2 H_2^2\) on the canonical Cartan element \(H_2 \in \mathfrak{su}(2)_{\mathrm{fix}\mathbb{H}}\) reproduces \(\gamma\) identically (`gammaFromH2Ok === true`, `su2FixHMatchesSu3c === true`). The compact \(\mathfrak{su}(2)_{\mathrm{fix}\mathbb{H}}\) factor inside the \(\gamma\)-even subalgebra at every rung of the magic square is therefore **literally** the quaternionic color subgroup \([\mathfrak{su}(3)_c^+, \mathfrak{su}(3)_c^+] \subset \mathrm{SU}(3)_c\).
2. **Exact 4-rung Weyl–Berger reflection bridge between \(M(\mathbb{O}, \mathbb{A}_s)\) and `FC1` split \(M(\mathbb{O}_s, \mathbb{A}_s)\):**
   At every rung \(\mathbb{A}_s \in \{\mathbb{R}, \mathbb{C}_s, \mathbb{H}_s, \mathbb{O}_s\}\) (`dim A = 1, 2, 4, 8`), \(\gamma\) grades the octonionic real form \(\mathfrak{g}(\mathbb{O}, \mathbb{A}_s) = \mathfrak{g}_+ \oplus \mathfrak{g}_-\) and its `FC1` split-octonion twin \(\mathfrak{g}(\mathbb{O}_s, \mathbb{A}_s) = \mathfrak{g}_+^s \oplus \mathfrak{g}_-^s\) over the **literally identical** \(\gamma\)-even quaternionic spine \(\mathfrak{g}_+ = \mathfrak{g}_+^s = M(\mathbb{H}, \mathbb{A}_s) \oplus \mathfrak{su}(2)_{\mathrm{fix}\mathbb{H}}\), while an explicit rational Weyl–Berger reflection \(\mathcal{W}\) maps \(\mathfrak{g}_- \xrightarrow{\sim} \mathfrak{g}_-^s\) bijectively, negates the odd Killing inertia `(p_-, q_-) <-> (q_-, p_-)`, and twists \([\mathfrak{g}_-, \mathfrak{g}_-]\) by `-1`:

   | Rung | \(\mathbb{A}_s\) (`d`) | \(M(\mathbb{O}, \mathbb{A}_s)\) (dim, total inertia) | `FC1` split \(M(\mathbb{O}_s, \mathbb{A}_s)\) (total inertia) | Identical \(\gamma\)-even spine \(\mathfrak{g}_+ = \mathfrak{g}_+^s\) | Odd-sector inertia swap \(\mathfrak{g}_- \leftrightarrow \mathfrak{g}_-^s\) | Weyl–Berger map \(\mathcal{W}\) certified over exact \(\mathbb{Q}\) |
   |---|---|---|---|---|---|---|
   | `0` | \(\mathbb{R}\) (`1`) | \(\mathfrak{f}_{4(-52)}\) (`52`, `(0, 52)`) | \(\mathfrak{f}_{4(4)}\) (`(28, 24)`) | \(\mathfrak{sp}(3)[(0,21)] \oplus \mathfrak{su}(2)[(0,3)]\) (`24`) | `(0, 28) <-> (28, 0)` | \(\mathcal{W}_{27}([A,B;C,D]) = [A,-B;C,D]\) (`f4WeylBergerMapsOdd`) |
   | `1` | \(\mathbb{C}_s\) (`2`) | \(\mathfrak{e}_{6(-26)}\) (`78`, `(26, 52)`) | \(\mathfrak{e}_{6(6)}\) (`(42, 36)`) | \(\mathfrak{su}^*(6)[(14,21)] \oplus \mathfrak{su}(2)[(0,3)]\) (`38`) | `(12, 28) <-> (28, 12)` | \(\mathcal{W}_{27}([A,B;C,D]) = [A,-B;C,D]\) (`e6WeylBergerMapsOdd`, `W-0042`) |
   | `2` | \(\mathbb{H}_s\) (`4`) | \(\mathfrak{e}_{7(-25)}\) (`133`, `(54, 79)`) | \(\mathfrak{e}_{7(7)}\) (`(70, 63)`) | \(\mathfrak{so}^*(12)[(30,36)] \oplus \mathfrak{su}(2)[(0,3)]\) (`69`) | `(24, 40) <-> (40, 24)` | \(\mathcal{W}_{56}([A,B;C,D]) = [A,-B;C,D]\), `ℤ₂`-twisted bracket + untwisted mutation rejected |
   | `3` | \(\mathbb{O}_s\) (`8`) | \(\mathfrak{e}_{8(-24)}\) (`248`, `(112, 136)`) | \(\mathfrak{e}_{8(8)}\) (`(128, 120)`) | \(\mathfrak{e}_{7(-5)}[(64,69)] \oplus \mathfrak{su}(2)[(0,3)]\) (`136`) | `(48, 64) <-> (64, 48)` | \(\mathcal{W}_{248}\) across **all `248 × 248 = 61,504` basis pairs** (`11,424` nonzero odd-odd terms flipping sign identically) |

   Across all four rungs, the Barton–Sudbery odd dimensions obey `dim g_- = 28, 40, 64, 112` (literally `16 + 12 d` for `d = 1, 2, 4, 8`), and the odd-sector signature shift `q_- - p_-` equals `28` at Rung `0` and `16` identically across Rungs `1, 2, 3`, explaining why the split form gains `+16` non-compact generators at each of `E_6, E_7, E_8` (`26 -> 42`, `54 -> 70`, `112 -> 128`). Thus `W-0042`'s Weyl–Berger reflection bridge is not an accidental `5D` phenomenon at `E_6`: it is a **4-rung tower isomorphism** uniting all of `F_4, E_6, E_7, E_8` with `W-0044`'s color involution \(\gamma \in \mathrm{SU}(3)_c\).

---

### 5.2 Part B: Unified exact-\(\mathbb{Q}\) salient-cone existence criterion \(\dim V^{\mathfrak{k}}\)

For any compact connected Lie group \(K\) acting linearly on a finite-dimensional real vector space \(V\), the existence of a **nontrivial** (\(C \neq \{0\}\)) \(K\)-invariant **salient** convex cone \(C \subset V\) (`C cap (-C) = {0}`) requires a nonzero \(K\)-fixed vector, without assuming closedness or nonempty interior: pick any \(v \in C \setminus \{0\}\); since the orbit \(K \cdot v\) is compact, its convex hull \(\mathrm{conv}(K \cdot v) \subset C\) is compact by Carathéodory's theorem, so the Haar average \(\bar{v} = \int_K (g \cdot v)\,d\mu(g)\) lies in \(\mathrm{conv}(K \cdot v) \subset C\) and is \(K\)-fixed; if \(\bar{v} = 0\), then \(0 = \sum_{j=1}^m \lambda_j (g_j \cdot v)\) (`\lambda_j > 0`, `m \ge 2`) gives \(0 \neq \lambda_1 (g_1 \cdot v) = -\sum_{j=2}^m \lambda_j (g_j \cdot v) \in C \cap (-C)\), contradicting salience. Hence \(\dim V^{\mathfrak{k}} = 0\) is an **exact algebraic obstruction** forbidding any nontrivial salient \(K\)-invariant convex cone on \(V\).

**Theorem 4B (exact \(\dim V^{\mathfrak{k}}\) cone cutoff across all six Track 4B modules).**
Direct exact-`BigInt` \(\mathbb{Q}\) nullspace computation of \(V^{\mathfrak{k}} = \{v \in V : X v = 0\ \forall X \in \mathfrak{k}\}\) across all six candidate modules gives:

| Module \(V\) | Real dim | Maximal compact \(\mathfrak{k}\) (`dim`) | Exact computed \(\dim V^{\mathfrak{k}}\) | Salient \(K\)-invariant cone? | Controls & operational status |
|---|---|---|---|---|---|
| \(\mathfrak{h}_3(\mathbb{O})\) (`W-0040`–`W-0044`) | `27` | \(\mathfrak{f}_{4(-52)}\) (`52`) | **`1`** (`ℝ · I_3`) | **Yes** (`\mathfrak{h}_3(\mathbb{O})^+`) | Full `W-0044` `9`-stabilizer `E_G` lattice & Jordan–Petz sufficiency |
| `FC3` \(\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})\) | `54` | \(\mathfrak{f}_{4(-52)} \oplus \mathfrak{f}_{4(-52)}\) (`104`) | **`2`** (`ℝ(I_3,0) ⊕ ℝ(0,I_3)`) | **Yes** (`\mathfrak{h}_3(\mathbb{O})^+ \times \mathfrak{h}_3(\mathbb{O})^+`) | Block-diagonal `E_{SU(3)_c}` (`rank 18`) certified idempotent, commuting with \(\mathfrak{su}(3)_c^2\), and obeying all `18 × 54 = 972` basis-pair `54`-dim Jordan bimodule checks; Reading 1/2 still blocked (`rank(f_4) = 4 < 5 = rank(so(10))`, and `52 - 45 = 7 < 10`, smaller than the minimal `10`-dim nontrivial real irrep of \(\mathfrak{so}(10)\)) |
| `FC1` split \(\mathfrak{h}_3(\mathbb{O}_s)\) | `27` | \(\mathfrak{usp}(8) = \mathrm{Der}_0 \oplus L_1^s\) (`36`, `(0, 36)`, Lie-closed) | **`0`** | **No** | Mutation control dropping \(L_1^s\) gives \(\dim V^{\mathrm{Der}_0} = 1\) (`I_3` is rotated out by compact \(L_1^s\), matching `W-0041` / `W-0042` orbit collapse) |
| \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) (Theorem 1) | `54` | \(\mathfrak{e}_{6(-78)}\) (`78`) | **`0`** | **No** | All `26` \(i L_A\) leave real \(\mathfrak{h}_3(\mathbb{O})^+\); `W-0044` cone positivity dead |
| \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\) (Theorem 1) | `56` | \(\mathfrak{k}_{79} = \mathfrak{e}_{6(-78)} \oplus \mathfrak{u}(1)\) (`79`) | **`0`** | **No** | Independently killed by \(\exp(\pi Z_0) = -I_{56} \in K_{79}\) |
| \(\mathfrak{e}_{8(-24)}\) (Theorem 2) | `248` | \(\mathfrak{k}_{136} = \mathfrak{e}_{7(-133)} \oplus \mathfrak{su}(2)\) (`136`) | **`0`** (`rank 248`) | **No** | Exact sparse-RREF over `BigInt` \(\mathbb{Q}\) across all `136` compact generators; single-generator calibration control gives \(\dim = 92 > 0\) |

This cleanly closes the parenthetical structural remark in §4.4: **every single non-classical enlargement above \(\mathfrak{h}_3(\mathbb{O})\) (and `FC1` split \(\mathfrak{h}_3(\mathbb{O}_s)\)) has \(\dim V^{\mathfrak{k}} = 0\) over exact \(\mathbb{Q}\)**, whereas **only** \(\mathfrak{h}_3(\mathbb{O})\) (`dim 1`) and its classical-bit doubling `FC3` (`dim 2`) retain a salient invariant cone.

---

### 5.3 Part C: Canonical `FC2` Freudenthal subalgebra isomorphisms inside \(\mathfrak{e}_{7(-25)}\)

**Theorem 4C (literal canonical embeddings of the `FC2` Freudenthal ladder inside \(\mathfrak{e}_{7(-25)}\)).**
Over exact `BigInt` \(\mathbb{Q}\), the `FC2` Freudenthal–Tits ladder \(\mathcal{F}(\mathfrak{h}_3(\mathbb{K}))\) (`dim = 6d + 8 = 14, 20, 32, 56`; symmetry algebras \(\mathfrak{sp}(6, \mathbb{R})\) (`21`, `(12, 9)`), \(\mathfrak{su}(3, 3)\) (`35`, `(18, 17)`), \(\mathfrak{so}^*(12)\) (`66`, `(30, 36)`), \(\mathfrak{e}_{7(-25)}\) (`133`, `(54, 79)`)) embeds **canonically and literally** inside \(\mathfrak{e}_{7(-25)}\) via the two `W-0044` / `W-0042` color symmetries:
1. **`K = C` (`W-0044` color centralizer):** \(\mathrm{Cent}_{\mathfrak{e}_{7(-25)}}(\mathfrak{su}(3)_c)\) (`dim 35`, inertia `(18, 17)`) preserves the `20`-dimensional complex Freudenthal subspace \(\mathcal{F}(\mathfrak{h}_3(\mathbb{C}_{e_1})) \subset \mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\), and its restriction to \(\mathcal{F}(\mathfrak{h}_3(\mathbb{C}_{e_1}))\) is **literally equal** as a `35`-dimensional matrix subspace of \(\mathfrak{gl}(20, \mathbb{Q})\) to the independently built `FC2` symmetry algebra `sysC.lieBasis` (`fc2CLiteralIsoOk === true`).
2. **`K = H` (`W-0042` / `W-0044` \(\gamma\)-even spine):** Inside the `69`-dimensional semisimple \(\gamma\)-even subalgebra \(\mathfrak{e}_{7(-25)}^\gamma = \mathfrak{so}^*(12) \oplus \mathfrak{su}(2)_{\mathrm{fix}\mathbb{H}}\) (whose derived ideal is all `69` dimensions since both summands are simple), the `66`-dimensional complementary simple ideal \(\mathfrak{so}^*(12) = \mathrm{Cent}_{\mathfrak{e}_{7(-25)}^\gamma}(\mathfrak{su}(2)_{\mathrm{fix}\mathbb{H}})\) (inertia `(30, 36)`) preserves the `32`-dimensional quaternionic Freudenthal subspace \(\mathcal{F}(\mathfrak{h}_3(\mathbb{H})) \subset \mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\), and its restriction to \(\mathcal{F}(\mathfrak{h}_3(\mathbb{H}))\) is **literally equal** as a `66`-dimensional matrix subspace of \(\mathfrak{gl}(32, \mathbb{Q})\) to the independently built `FC2` symmetry algebra `sysH.lieBasis` (`fc2HLiteralIsoOk === true`).

---

### 5.4 Part D: Cross-Track Universal-Property Table (`W-0040`–`W-0045`) and the Five-Way Boundary

Collecting Theorems 1–4 alongside `W-0040`–`W-0044` yields the complete Track 4B decision ledger (cross-checked in Part D of `checkTrack4bConsolidation()` via the five quantitative obstructions: `52 - 45 = 7 < 10` — below the minimal `10`-dim nontrivial real irrep of \(\mathfrak{so}(10)\), forcing any `7`-dim complement inside simple \(\mathfrak{f}_4\) to be trivial, complementing `rank(f_4) = 4 < 5 = rank(so(10))`; `24 < 48`; `91 - 6 - 45 = 40` mixed coset generators; `128 < 180 < 192`; and \(\det A(E_{10}) = -1\)):

| Route / Enlargement | Salient cone (\(\dim V^{\mathfrak{k}}\)) | \(\gamma \in \mathrm{SU}(3)_c\) 4-rung tower & \(\mathcal{W}\) | Reading 1: chiral SM `16` (1 gen) | Reading 2: internal \(\mathfrak{so}(1,3) \oplus \mathfrak{g}_{\mathrm{SM}}\) on spin-\(\tfrac{1}{2}\) | Coleman–Mandula / positive gauge metric | `3` generations (`48` Weyl states) | Exact quantitative wall |
|---|---|---|---|---|---|---|---|
| **1. One real \(\mathfrak{h}_3(\mathbb{O})\) or `FC3` \(\mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})\)** (`W-0040`–`W-0044`, Thm 3D/4B) | **Yes** (`1` / `2`) | **Yes** (Rungs `0, 1`) | **No** | **No** | **Yes** | **No** | `rank(f_4) = 4 < 5 = rank(so(10))` and `52 - 45 = 7 < 10` (min nontrivial \(\mathfrak{so}(10)\) real irrep) |
| **2. External \(\mathrm{SL}(2,\mathbb{C})_{\mathrm{ext}} \times E_{6(-78)}\) & bi-Cayley \(W\)** (Thm 1, 3A, 4B) | **No** (`0`) | **Yes** (`\mathfrak{k}_{79}` inside Rung `2`) | **Yes** (`0` antilinear \(G_{LR}\) intertwiners) | **External only** (no internal Lorentz) | **Yes** (satisfies `(ToE1)`–`(ToE3)`) | **No** inside one \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) | 3 Peirce `16`s span `24 < 48` (requires external flavor factor) |
| **3. Krasnov \(\mathrm{Spin}(11, 3) \subset \mathrm{SO}(12, 4)_0\) on \(S_+^{11,3}\)** (Thm 3B) | **No** (`0`; `-1 \in \mathrm{Spin}(3)`) | Breaks \(\mathfrak{e}_{8(-24)}\) | **Yes** (`100%` chiral `16`, `0` mirrors) | **Yes** (internal `64`-dim semi-spinor) | **No** (indefinite coset) | **No** (`1`-gen cap) | `40` mixed coset gens `(30, 10, 0)` & `64 < 192` |
| **4. Real \(\mathfrak{e}_{8(-24)} = L_3(\mathbb{O}_s, \mathbb{O})\)** (Thm 2, 4A/4B) | **No** (`0`) | **Yes** (Rung `3`, all `61,504` pairs) | **No** (exact mirror doubling) | **Existence yes**, chirality **no** (`J_a^2 = -I_{128}`) | **Yes** (on \(\mathfrak{so}(1,3) \oplus \mathfrak{g}_{\mathrm{SM}}\); ambient \(\mathfrak{e}_{8(-24)}\) non-compact) | **No** | DG mirror wall `0` net chirality, `128 < 180 < 192`, inner \(S_3\) rotates \(\mathfrak{so}(1,3)\) |
| **5. Hyperbolic \(E_{10}\) / \(K(E_{10})\)** (Meissner–Nicolai, Thm 3C) | **No** | Infinite-dim | **Pointwise `48` \(Q_{\mathrm{em}}\)** (unfaithful quotient) | **Open / conjectural** (emergent 4D) | **Open / unfaithful** | **Yes** (`56 - 8 = 48 = 3 \times 16`) | \(\det A(E_{10}) = -1\) (infinite-dim), `8` fractional gravitinos |

**Consolidated Thread P Track 4B verdict:** **No single finite-dimensional exceptional algebra satisfies all five desiderata simultaneously.** Keeping the operational Euclidean Jordan cone (\(\dim V^{\mathfrak{k}} \ge 1\)) traps one at \(\mathfrak{h}_3(\mathbb{O})\) or classical-bit copies (`FC3`), where both Reading 1 and Reading 2 remain blocked. Lifting Reading 1 cleanly requires abandoning the real cone for complexified \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\) / bi-Cayley \(W\) with **external** spacetime \(\mathrm{SL}(2, \mathbb{C})_{\mathrm{ext}}\) (giving `1` clean chiral generation and leaving `3` generations to an external flavor factor), whereas forcing **internal** 4D Lorentz inside a finite-dimensional real Lie algebra forces a binary choice between **mirror doubling** (real \(\mathfrak{e}_{8(-24)}\), Distler–Garibaldi) and **indefinite Coleman–Mandula-violating mixed cosets** (Krasnov \(\mathrm{Spin}(11, 3)\)). Reaching `3` generations inside a single exceptional symmetry tower requires leaving finite-dimensional Lie algebras altogether for infinite-dimensional hyperbolic \(K(E_{10})\) with unfaithful finite quotients and conjectural spacetime emergence. Throughout all four finite-dimensional rungs (`F_4, E_6, E_7, E_8`), however, `W-0044`'s color involution \(\gamma = \exp(\pi H_2) \in \mathrm{SU}(3)_c\) and `W-0042`'s Weyl–Berger reflection bridge \(\mathcal{W}\) remain exact universal invariants linking the compact-octonionic row \(M(\mathbb{O}, \mathbb{A}_s)\) to the split-octonionic row \(M(\mathbb{O}_s, \mathbb{A}_s)\).

---

## References

- J. C. Baez, E. Bokor, L. Boyle (2026), "Bi-Cayley Jordan triples and one generation of Standard Model fermions", [arXiv:2607.10833](https://arxiv.org/html/2607.10833v1).
- L. Borsten, M. J. Duff, S. Ferrara, A. Marrani, W. Rubens (2011), "Small orbits", Phys. Rev. D 85, 086002, [arXiv:1108.0908](https://arxiv.org/pdf/1108.0908).
- L. Boyle (2020 / 2026), "The Standard Model, the exceptional Jordan algebra, and triality", J. Math. Phys. 67, 071701, [arXiv:2006.16265](https://arxiv.org/html/2006.16265v2).
- D. Chester, A. Marrani, M. Rios (2023), "Beyond the Standard Model with six-dimensional spacetime", Particles 6, 144–172, [arXiv:2002.02391](http://export.arxiv.org/pdf/2002.02391).
- S. Coleman, J. Mandula (1967) / O. Pelc, L. P. Horwitz (1996), "Generalization of the Coleman–Mandula theorem to higher dimension", J. Math. Phys. 38, 139–172, [arXiv:hep-th/9605147](https://arxiv.org/pdf/hep-th/9605147).
- J. Distler, S. Garibaldi (2010), "There is no 'Theory of Everything' inside \(E_8\)", Commun. Math. Phys. 298, 419–436, [arXiv:0905.2658](https://arxiv.org/html/0905.2658v2).
- T. Dray, C. A. Manogue, R. A. Wilson (2013), "A symplectic representation of \(E_7\)", Comment. Math. Univ. Carolin. 55, 387–399, [arXiv:1311.0341](https://arxiv.org/pdf/1311.0341v1).
- N. Furey, M. J. Hughes (2024 / 2025), "Three generations, two unbroken gauge symmetries, and one eight-dimensional algebra", [arXiv:2409.17948](https://arxiv.org/abs/2409.17948).
- M. Günaydin (2024), "Exceptional symmetries, Jordan algebras, and supergravity", [arXiv:2411.04049](https://arxiv.org/pdf/2411.04049v1).
- R. Haag, J. T. Łopuszański, M. Sohnius (1975), "All possible generators of supersymmetries of the S-matrix", Nucl. Phys. B 88, 257–274, [nLab summary](https://ncatlab.org/nlab/show/Haag%E2%80%93%C5%81opusza%C5%84ski%E2%80%93Sohnius+theorem).
- A. Kleinschmidt, H. Nicolai (2015), "Standard model fermions and \(K(E_{10})\)", Phys. Lett. B 747, 251–254, [arXiv:1504.01586](https://arxiv.org/html/1504.01586).
- K. Krasnov (2021), "\(\mathrm{SO}(9)\) characterization of the Standard Model gauge group", J. Math. Phys. 62, 021703, [arXiv:1912.11282](https://arxiv.org/html/1912.11282v2).
- K. Krasnov (2021 / 2022), "\(\mathrm{Spin}(11, 3)\), particles and octonions", J. Math. Phys. 63, 031701, [arXiv:2104.01786](https://arxiv.org/html/2104.01786v1).
- C. A. Manogue, T. Dray, R. A. Wilson (2022), "Octions: An \(E_8\) description of the Standard Model", J. Math. Phys. 63, 081703, [arXiv:2204.05310](https://arxiv.org/html/2204.05310v2).
- A. Marrani, C.-X. Qiu, S.-Y. D. Shih, A. Tagliaferro, B. Zumino (2013), "Freudenthal gauge theory", JHEP 03 (2013) 132, [arXiv:1208.0013](https://arxiv.org/pdf/1208.0013).
- A. Marrani (2015), "Freudenthal duality in gravity: from groups of type \(E_7\) to pre-homogeneous spaces", [arXiv:1509.01031](https://arxiv.org/pdf/1509.01031v1).
- K. A. Meissner, H. Nicolai (2018), "Standard model fermions and infinite-dimensional R-symmetries", Phys. Rev. Lett. 121, 091601, [arXiv:1804.09606](https://arxiv.org/pdf/1804.09606).
- K. A. Meissner, H. Nicolai (2025), "Standard model fermions and \(K(E_{10})\)", JHEP 08 (2025) 054, [arXiv:2503.13155](https://arxiv.org/html/2503.13155).
- J. H. Schwarz (2026), "Exceptional structures and chiral fermions", [arXiv:2612.46696](https://arxiv.org/html/2612.46696v1).
- R. A. Wilson, T. Dray, C. A. Manogue (2023), "An octonionic construction of \(E_8\) and the Lie algebra magic square", Innov. Incidence Geom. 20, 611–634, [arXiv:2204.04996](https://arxiv.org/abs/2204.04996).
- R. A. Wilson (2024), "Subgroups of Clifford algebras and \(E_8\)", [arXiv:2407.18279](https://arxiv.org/html/2407.18279v3) / [arXiv:2404.18938](https://arxiv.org/pdf/2404.18938).
- R. A. Wilson (2025), "Real forms of \(D_5 + D_3\) in \(\mathfrak{e}_{8(-24)}\)", [arXiv:2507.16517](https://arxiv.org/html/2507.16517v1).

