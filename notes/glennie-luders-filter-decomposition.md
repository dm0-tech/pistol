# Sidebar Note: Operational Single-Qutrit Lüders-Filter Decomposition of Glennie's \(G_8\)

Sidebar technical note (December 30, 2026), extracting the single algebraic construction worth retaining from Luke Hutchison's [lukehutch/gr-qc](https://github.com/lukehutch/gr-qc) (`06_octonionic_reality/lean/OctonionicReality/GlennieQutritProtocol.lean`, commit `c49d924`). This note is explicitly walled off from the broader claims of that repository (Bell/Born, numerology, and consciousness), and records only the Jordan-algebraic identities independently proved and verified over \(\mathbb{Q}\) below. Graded in `pistol`'s frozen vocabulary (`established` / `claimed` / `conjectural` / `open`).

**Cross-references:** `W-0040` (Theorem 4: Glennie \(G_8\) and Harvey–Lawson associator), `W-0042` (Cayley–Dickson \(\mathbb{Z}_2\)-reflection \(\gamma \in F_4\)), `W-0037` (Jordan–Lüders updating \(P(a) = U_a\)), `W-0044` (Theorem 1: Barnum–Graydon–Wilce no-tensoring wall; open in PR #32).

---

## 1. Scalar Contraction \(\langle G_8(A, B, C), C \rangle = 3\,Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, C)\) (`established`)

In `W-0040`'s convention (Glennie 1966; McCrimmon 2004; `examples/src/one-summit-cone.mjs`), let \(J\) be any Jordan algebra equipped with an associative symmetric bilinear form \(\langle a \circ b, c \rangle = \langle a, b \circ c \rangle\) (for \(\mathfrak{h}_3(\mathbb{O})\), \(\langle X, Y \rangle = \mathrm{Tr}(X \circ Y)\)). Write \(L_a(x) = a \circ x\), \(U_a(x) = P(a)(x) = 2 a \circ (a \circ x) - a^2 \circ x\), and the Jordan triple product
\[
\{a, b, c\} = 2\bigl((a \circ b) \circ c + (b \circ c) \circ a - (a \circ c) \circ b\bigr).
\]
Glennie's degree-8 special Jordan identity is \(G_8(x, y, z) = H_8(x, y, z) - H_8(y, x, z)\), where
\[
H_8(x, y, z) = \{U_x U_y z, z, x \circ y\} - U_x U_y U_z(x \circ y).
\]
Define the scalar sequential-filter commutator
\[
Q_{\mathrm{GL}}^{\mathrm{op}}(x, y, z) := \bigl\langle z,\; (U_y U_x - U_x U_y) U_z(x \circ y) \bigr\rangle.
\]

**Proposition 1 (Universal trace contraction, coordinate-free proof).** In every Jordan algebra with an associative symmetric bilinear form,
\[
\langle G_8(x, y, z),\, z \rangle = 3\,Q_{\mathrm{GL}}^{\mathrm{op}}(x, y, z).
\]

**Proof.**
1. By associativity \(\langle a \circ b, c \rangle = \langle a, b \circ c \rangle\), each \(L_a\) is self-adjoint, hence \(U_a = 2 L_a^2 - L_{a^2}\) is self-adjoint: \(\langle U_a u, v \rangle = \langle u, U_a v \rangle\).
2. Contracting \(\{a, z, b\}\) against \(z\) collapses the triple product to \(U_z\):
   \[
   \begin{aligned}
   \langle \{a, z, b\},\, z \rangle
   &= 2\langle (a \circ z) \circ b,\, z \rangle + 2\langle (z \circ b) \circ a,\, z \rangle - 2\langle (a \circ b) \circ z,\, z \rangle \\
   &= 2\langle a,\, z \circ (b \circ z) \rangle + 2\langle a,\, (z \circ b) \circ z \rangle - 2\langle a,\, b \circ z^2 \rangle \\
   &= 2\bigl\langle a,\, 2 z \circ (z \circ b) - z^2 \circ b \bigr\rangle
    = 2\langle a,\, U_z(b) \rangle.
   \end{aligned}
   \]
3. Setting \(a = U_x U_y z\) and \(b = x \circ y\) in \(H_8(x, y, z)\) and applying self-adjointness of \(U_x, U_y\) gives
   \[
   \begin{aligned}
   \langle H_8(x, y, z),\, z \rangle
   &= 2\langle U_x U_y z,\, U_z(x \circ y) \rangle - \langle U_x U_y U_z(x \circ y),\, z \rangle \\
   &= \bigl\langle z,\, (2 U_y U_x - U_x U_y) U_z(x \circ y) \bigr\rangle.
   \end{aligned}
   \]
4. Antisymmetrizing in \(x \leftrightarrow y\) yields
   \[
   \langle G_8(x, y, z),\, z \rangle
   = \bigl\langle z,\, (2 U_y U_x - U_x U_y - 2 U_x U_y + U_y U_x) U_z(x \circ y) \bigr\rangle
   = 3\,Q_{\mathrm{GL}}^{\mathrm{op}}(x, y, z). \qquad \square
   \]

**Relation to `W-0040`'s \(\Gamma(u, v, w)\) witness.** On `W-0040`'s map \(\Gamma(e_1, e_2, e_3) = (X, Y, Z)\), \(G_8(X, Y, Z) = \mathrm{diag}(-2, 0, 2)\) is diagonal while \(Z\) is purely off-diagonal, so \(\langle G_8(X, Y, Z), Z \rangle = 0\) and \(Q_{\mathrm{GL}}^{\mathrm{op}}(X, Y, Z) = 0\). Detecting \(G_8\) through the self-contraction \(Q_{\mathrm{GL}}^{\mathrm{op}}\) therefore requires choosing \((A, B, C)\) whose \(G_8\) image has nonzero overlap with \(C\) itself (Section 4).

---

## 2. Universal Associative Null (`established`)

**Proposition 2.** In every associative algebra \(R\) equipped with a cyclic linear trace \(\mathrm{Tr}(XY) = \mathrm{Tr}(YX)\) (in particular every finite-dimensional \(\mathbb{R}, \mathbb{C}, \mathbb{H}\) matrix algebra and every special Euclidean Jordan algebra), \(Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, C) = 0\) identically for all \(A, B, C \in R\).

**Proof.** With \(A \circ B = \tfrac{1}{2}(AB + BA)\) and \(U_X(Y) = X Y X\),
\[
\mathrm{Tr}\bigl(C U_B U_A U_C(A \circ B)\bigr)
= \tfrac{1}{2}\mathrm{Tr}\bigl((CBA)(CABCAB)\bigr) + \tfrac{1}{2}\mathrm{Tr}\bigl((CBACBA)(CAB)\bigr).
\]
By cyclicity \(\mathrm{Tr}(XY) = \mathrm{Tr}(YX)\), moving \((CBA)\) to the right in the first term and \((CAB)\) to the left in the second term gives
\[
\tfrac{1}{2}\mathrm{Tr}\bigl((CABCAB)(CBA)\bigr) + \tfrac{1}{2}\mathrm{Tr}\bigl((CAB)(CBACBA)\bigr)
= \mathrm{Tr}\bigl(C U_A U_B U_C(A \circ B)\bigr),
\]
so the difference vanishes identically. \(\square\)

---

## 3. Spin-1 Lüders–Peirce Filter Decomposition and BGW Bypass (`established`)

Let \(X \in \mathfrak{h}_3(\mathbb{O})\) be a spin-1 observable: \(X^3 = X\), with mutually orthogonal rank-1 spectral projectors \(\Pi_\pm = \tfrac{1}{2}(X^2 \pm X)\) (\(\Pi_+^2 = \Pi_+\), \(\Pi_-^2 = \Pi_-\), \(\Pi_+ \circ \Pi_- = 0\)), null projector \(\Pi_0 = I - \Pi_+ - \Pi_-\), and \(X = \Pi_+ - \Pi_-\).

**Proposition 3 (Lüders–Peirce spin-1 dictionary).** For all \(X, Y \in \mathfrak{h}_3(\mathbb{O})\) (indeed in any unital Jordan algebra), setting \(\Pi_\pm = \tfrac{1}{2}(X^2 \pm X)\):
1. **Quadratic filter from rank-1 and coherent rank-2 projectors:**
   \[
   U_X(Y) = 2 U_{\Pi_+}(Y) + 2 U_{\Pi_-}(Y) - U_{\Pi_+ + \Pi_-}(Y).
   \]
2. **Jordan multiplication from complementary projective filters:**
   \[
   X \circ Y = \tfrac{1}{2}\bigl(U_{\Pi_+}(Y) - U_{I - \Pi_+}(Y) - U_{\Pi_-}(Y) + U_{I - \Pi_-}(Y)\bigr).
   \]

**Proof.**
1. By bilinearity of \(U_{P, Q}(Y) = \{P, Y, Q\}\), the quadratic representation obeys the parallelogram law \(U_{P+Q} + U_{P-Q} = 2 U_P + 2 U_Q\). Setting \(P = \Pi_+\) and \(Q = \Pi_-\) gives \(P - Q = X\) and \(U_X = 2 U_{\Pi_+} + 2 U_{\Pi_-} - U_{\Pi_+ + \Pi_-}\).
2. For any \(P\), expanding \(U_{I-P}(Y) = 2(I-P) \circ ((I-P) \circ Y) - (I-P)^2 \circ Y = Y - 2 P \circ Y + U_P(Y)\) yields \(U_P - U_{I-P} = 2 L_P - I\). Subtracting the identity for \(P = \Pi_-\) from \(P = \Pi_+\) cancels \(I\) and leaves \(2(L_{\Pi_+} - L_{\Pi_-}) = 2 L_X\). \(\square\)

**Why this bypasses `W-0044`'s BGW no-tensoring wall.** Barnum–Graydon–Wilce Prop. 4.14 (`W-0022`, sharpened in `W-0044` Theorem 1) forbids non-classical EJA tensor composites \(\mathfrak{h}_3(\mathbb{O}) \otimes B\), obstructing multi-party Bell/entanglement witnesses of octonionic exceptionality. Proposition 3 expresses \(Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, C)\) entirely in terms of **single-qutrit** pure-state preparations, sequential projective Lüders filters (`W-0037`), and classical linear combination:

- **Preparation (2 settings):** Prepare pure rank-1 eigenstate \(\rho \in \{\Pi_+^B, \Pi_-^B\}\), decomposing \(B = \Pi_+^B - \Pi_-^B\).
- **Step 1 (\(L_A\), 2 binary QND instruments):** Apply \(\{\Pi_+^A, I - \Pi_+^A\}\) or \(\{\Pi_-^A, I - \Pi_-^A\}\), weighted by \(\pm \tfrac{1}{2}\).
- **Step 2 (\(U_C\), 2 QND instruments):** Apply either the fine 3-outcome instrument \(\{\Pi_+^C, \Pi_-^C, \Pi_0^C\}\) (weighting \(\Pi_\pm^C\) by \(+2\)) or the coarse coherent rank-2 instrument \(\{\Pi_+^C + \Pi_-^C, \Pi_0^C\}\) (weighting \(\Pi_+^C + \Pi_-^C = I - \Pi_0^C\) by \(-1\)).
- **Steps 3–4 (\(U_B U_A - U_A U_B\), \(2 \times 2 \times 2\) settings):** Apply the same fine/coarse instrument choice for \(A\) and \(B\) in both orderings \((B \text{ after } A)\) minus \((A \text{ after } B)\).
- **Readout (1 fixed measurement):** Measure \(C = \Pi_+^C - \Pi_-^C\) via \(\{\Pi_+^C, \Pi_0^C, \Pi_-^C\}\).

Multiplying the independent instrument choices yields \(2^6 = 64\) QND configurations (864 raw signed sequential outcome probabilities).

**Why coherent rank-2 filters and qutrits are mandatory (`established`):**
- **Rank-1 renewal blindness:** For any primitive rank-1 idempotent \(P\), Peirce-1 renewal \(U_P(Y) = \langle P, Y \rangle P\) forces
  \[
  Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, P)
  = \langle P, A \circ B \rangle \bigl(\langle P, U_B U_A P \rangle - \langle P, U_A U_B P \rangle\bigr)
  = \langle P, A \circ B \rangle \bigl(\langle U_B P, U_A P \rangle - \langle U_A P, U_B P \rangle\bigr) = 0.
  \]
  Hence replacing the coherent rank-2 projector \(U_{\Pi_+ + \Pi_-}\) with incoherent rank-1 projections kills the signal completely.
- **Binary-spectrum and qubit blindness:** Because \(Q_{\mathrm{GL}}^{\mathrm{op}}\) is degree-3 homogeneous in each argument's eigenvalues and vanishes whenever any observable has only two distinct eigenvalues (which splits into rank-1 plus identity shift), each argument factors through the cubic Vandermonde determinant \(\Delta(\lambda_1, \lambda_2, \lambda_3) = (\lambda_1-\lambda_2)(\lambda_2-\lambda_3)(\lambda_3-\lambda_1)\). Equivalently, qubits \(\mathfrak{h}_2(\mathbb{O}) \cong \mathrm{JSpin}_9\) are special (embedding into \(\mathrm{Sym}_{16}(\mathbb{R})\) via \(\mathrm{Cl}(9,0)\)) and cannot witness \(G_8\).

---

## 4. Exact Rational Witness in Pistol's `FANO` Convention and the `W-0042` \(\gamma\)-Wall

In `pistol`'s cyclic Fano table `(124, 235, 346, 457, 561, 672, 713)` (where \(e_1 e_2 = e_4\)), the associative quaternionic slice is \(\mathbb{H}_0 = \mathrm{span}\{1, e_1, e_2, e_4\}\) and its orthogonal complement is \(\mathbb{H}_0^\perp = \mathrm{span}\{e_3, e_5, e_6, e_7\}\). Adapting Hutchison's rational spin-1 witness to this Fano basis:
\[
\begin{aligned}
A &= \tfrac{4}{5} E_{23}(1) + \tfrac{3}{5} E_{12}(e_1), \\
B &= \tfrac{4}{5} E_{31}(1) + \tfrac{3}{5} E_{12}(e_2), \\
C(\phi_\perp) &= \tfrac{2}{3} E_{23}(\cos\phi_\perp\,e_4 + \sin\phi_\perp\,e_3) + \tfrac{2}{3} E_{31}(e_2) + \tfrac{1}{3} E_{12}(1).
\end{aligned}
\]

**Independently verified exact rational checks (`established`):**
- \(A^3 = A\), \(B^3 = B\), and \(C(\phi_\perp)^3 = C(\phi_\perp)\) for all \(\cos^2\phi_\perp + \sin^2\phi_\perp = 1\), with rank-1 idempotents \(\Pi_\pm = \tfrac{1}{2}(X^2 \pm X)\) of trace \(1\).
- Proposition 3 holds identically on \((A, B, C(\phi_\perp))\) over \(\mathbb{Q}\).
- Associative slice (\(\phi_\perp = 0\), \(C(0) \in \mathfrak{h}_3(\mathbb{H}_0)\)): \(Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, C(0)) = 0\).
- Maximal non-associative tilt (\(\phi_\perp = \pi/2\)):
  \[
  Q_{\mathrm{GL}}^{\mathrm{op}}\bigl(A, B, C(\pi/2)\bigr) = \frac{1408}{15625} = 0.090112,
  \qquad
  \bigl\langle G_8\bigl(A, B, C(\pi/2)\bigr),\, C(\pi/2) \bigr\rangle = \frac{4224}{15625} = 3 \cdot \frac{1408}{15625}.
  \]
- Rational intermediate tilt (\(\cos\phi_\perp = \tfrac{3}{5}\), \(\sin\phi_\perp = \tfrac{4}{5}\)):
  \[
  Q_{\mathrm{GL}}^{\mathrm{op}} = \frac{22528}{390625} = \frac{1408}{15625}\sin^2\phi_\perp.
  \]
- Total \(S_3\)-antisymmetry on the witness: \(Q_{\mathrm{GL}}^{\mathrm{op}}(B, A, C) = Q_{\mathrm{GL}}^{\mathrm{op}}(C, B, A) = Q_{\mathrm{GL}}^{\mathrm{op}}(A, C, B) = -\tfrac{1408}{15625}\).
- Rank-1 annihilation verified directly on non-diagonal \(P = \Pi_+^A\): \(Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, \Pi_+^A) = Q_{\mathrm{GL}}^{\mathrm{op}}(C, B, \Pi_+^A) = 0\).
- (Source-reported, not re-optimized independently here: global maximum \(4/27 \approx 0.148148\) over the normalized spin-1 family in `GlennieQutritProtocol.lean`.)

**Exact contact with `W-0042` (Cayley–Dickson \(\mathbb{Z}_2\)-reflection \(\gamma\)) (`established` algebraically; physical realization `open`):**

Let \(\gamma \in F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))\) be `W-0042`'s entrywise Cayley–Dickson reflection (`+1` on \(\mathbb{H}_0 = \mathrm{span}\{1, e_1, e_2, e_4\}\), `-1` on \(\mathbb{H}_0^\perp = \mathrm{span}\{e_3, e_5, e_6, e_7\}\); called \(\hat{\tau}\) in `GlennieQutritProtocol.lean`). Because \(\gamma\) is an automorphism of \((\circ, U_X, \langle\cdot,\cdot\rangle)\):
1. \(Q_{\mathrm{GL}}^{\mathrm{op}}(\gamma A, \gamma B, \gamma C) = Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, C)\) identically (verified exactly at \(\cos\phi_\perp = \tfrac{3}{5}, \sin\phi_\perp = \tfrac{4}{5}\)), forcing evenness in \(\phi_\perp\) (\(\sin^2\phi_\perp\)).
2. The \(\gamma\)-even fixed subalgebra \(\mathfrak{J}_0 = \mathfrak{h}_3(\mathbb{H}_0)\) is strictly closed under all Jordan products and projective Lüders filters \(U_X\).

**Honest boundary:** While Proposition 3 cleanly circumvents the composite-system BGW obstruction (`W-0044`), `W-0042`'s \(\gamma\)-parity immediately erects a dual physical wall: any control algebra confined to the associative \(\gamma\)-even sector \(\mathfrak{h}_3(\mathbb{H}_0)\) (including all standard electromagnetic / \(\mathrm{U}(1)\)-complex qutrit gates) remains closed inside \(\phi_\perp = 0\) and yields \(Q_{\mathrm{GL}}^{\mathrm{op}} \equiv 0\). Actually realizing a nonzero \(Q_{\mathrm{GL}}^{\mathrm{op}}\) in a physical qutrit would require an operational \(\gamma\)-odd coupling into \(\mathfrak{J}_1 = \mathbb{H}_0^\perp\) — which remains completely `open`.

---

## References

- C. M. Glennie, *Some identities valid in special Jordan algebras but not valid in all Jordan algebras*, Pacific J. Math. 16(1) (1966), 47–59.
- K. McCrimmon, *A Taste of Jordan Algebras* (Springer, 2004), Appendix B.5.
- H. Barnum, M. A. Graydon & A. Wilce, *Composites and categories of Euclidean Jordan algebras*, Quantum 4 (2020), 359, arXiv:1606.09331.
- L. Hutchison, `06_octonionic_reality/lean/OctonionicReality/GlennieQutritProtocol.lean` in [lukehutch/gr-qc](https://github.com/lukehutch/gr-qc) (commit `c49d924`, Dec 2026) — source of the spin-1 Lüders–Peirce decomposition and rational witness family; all other claims of that repository excluded from this note.
