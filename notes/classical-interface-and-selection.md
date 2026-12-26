# Classical Interface, BGW Axiom Audit, Selection Principle, and Gauge-Observable Boundary

Thread P Track 4A (`OP-24` × `OP-21` × `OP-22`; [Issue #31](https://github.com/dm0-tech/pistol/issues/31); target wiki entry `W-0044`). Machine-checked over exact \(\mathbb{Q}\) in `examples/src/classical-interface-selection.mjs` (`node examples/run.mjs` under `[W-0044]`).

Status: **Theorem 1 (BGW Axiom Audit — `OP-24`) complete and machine-verified.** Theorems 2–4 (Selection vs. Averaging, `SU(3)_c × SU(3)_ew` Observable-Algebra Boundary, and Track 4A False Controls / `W-0044` Consolidation) follow next on this branch.

---

## 0. Question, scope, and verdict for Theorem 1 (`OP-24`)

`OP-24` (*Is the classical interface of `W-0022`/`W-0025` an artifact of Barnum–Graydon–Wilce's composite axioms or a structural theorem?*) asks which exact hypotheses in Barnum–Graydon–Wilce (2020), *Composites and Categories of Euclidean Jordan Algebras* ([Quantum 4, 359; arXiv:1606.09331](https://arxiv.org/html/1606.09331)), force every Euclidean Jordan algebra (EJA) partner \(B\) of the Albert algebra \(A = \mathfrak{h}_3(\mathbb{O})\) to be classical (\(B \cong \mathbb{R}^n\), BGW Proposition 4.14), and what happens as each axiom layer is weakened one by one.

**Verdict of Theorem 1 (BGW Axiom-by-Axiom Audit):**
The exceptional no-go has an **exact, two-sided knife-edge boundary** — sharper than BGW's stated Definition 4.1:

1. **Three hypotheses are NOT load-bearing for Proposition 4.14:**
   - **Local tomography** is never assumed in BGW Definition 4.1 (it is used only by [Barnum–Wilce 2014](https://arxiv.org/html/1202.4513) and Hanche-Olsen Proposition 3.10 to eliminate \(\mathbb{R}, \mathbb{H}\), and spin factors; BGW's own universal special composites \(\mathfrak{h}_2(\mathbb{R}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{R}) = \mathfrak{h}_4(\mathbb{R})\) of dim \(10 > 9\) and \(\mathfrak{h}_2(\mathbb{C}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_4(\mathbb{C}) \oplus \mathfrak{h}_4(\mathbb{C})\) of dim \(32 > 16\) violate local tomography).
   - **BGW Definition 4.1(c) (generation by pure tensors)** is redundant by BGW Appendix D Proposition D.1 (every weak composite generates a strict composite subalgebra).
   - **BGW Definition 4.1(b) (dagger compatibility \((\phi \otimes \psi)^\dagger = \phi^\dagger \otimes \psi^\dagger\))** is **NOT load-bearing for the exceptional no-go** (new sharpening proved below in §2.1): using only Layer 0 (Def. 2.1) + Layer 1 (\(AB\) is an EJA) + Layer 2(a) (smooth dynamical compatibility \(G(A) \times G(B) \to G(AB)\)), the canonical trace-annihilation identity \(\mathrm{Tr}_{AB}(x_p - x_p^2) = \mathrm{Tr}_{AB}(D_p(x_p)) = 0\) already forces \(x_p^2 = x_p\) and \(a \mapsto \pi(a, u_1)\) to be a faithful Jordan homomorphism \(\mathfrak{h}_3(\mathbb{O}) \hookrightarrow M_\alpha\) into a special simple summand of rank \(\ge 3m \ge 6 \ge 4\), contradicting Glennie's identity \(G_8 \neq 0\). Definition 4.1(b) is needed only for the full off-diagonal Fundamental Identity \((a \otimes u_B) \circ (x \otimes y) = (a \circ x) \otimes y\) classifying special composites.

2. **The EXACT load-bearing core is the simultaneous conjunction of Layer 1 (`AB` is an EJA = homogeneous + self-dual cone via Koecher–Vinberg) AND the non-compact filtering/boost sector `E_{6(-26)} / F_4` of Layer 2(a) (`e^{t L_p} = P(e^{(t/2) p})`):**
   - **Drop ONLY the non-compact boosts of Layer 2(a)** (keep Layer 0 Def. 2.1 + Layer 1 simple special EJA \(AB = \mathfrak{h}_{54}(\mathbb{C})\) + **full compact symmetry \(K(A) \times K(B) = F_4 \times \mathrm{PU}(2)\)** + scalar dilations): the canonical \(F_4\)-equivariant spectrahedral left-multiplication lift \(\pi(X, Y) = L_X \otimes Y : \mathfrak{h}_3(\mathbb{O}) \times \mathfrak{h}_2(\mathbb{C}) \to \mathfrak{h}_{54}(\mathbb{C})\) (and self-composite \(L_X \otimes L_Y \in \mathfrak{h}_{729}(\mathbb{R})\)) **succeeds**, satisfies every clause of Def. 2.1, lifts all \(52 + 3\) compact symmetry generators cleanly into \(\mathrm{Der}(\mathfrak{h}_{54}(\mathbb{C}))\), and even carries **genuinely entangled quantum states** (explicit rational pure state \(|\Psi\rangle = E_{11} \otimes |1\rangle - \tfrac{1}{2} F_{12}(e_0) \otimes |0\rangle\) with \(\langle W_{\mathrm{ent}}, \omega_\Psi \rangle = -\tfrac{1}{6} < 0\)). The sole broken condition is non-compact Lüders filtering \(e^{t L_p}\): for every primitive projection \(p \in \mathfrak{h}_3(\mathbb{O})\), \(L_p\) has spectrum \(\{1^{(1)}, (\tfrac{1}{2})^{(16)}, 0^{(10)}\}\), giving \(\mathrm{Tr}_{27}(L_p - L_p^2) = 4 \neq 0\).
   - **Drop ONLY Layer 1 (`AB` EJA closure)** (keep Layer 0 Def. 2.1 + **full Layer 2(a) including non-compact Lüders boosts** + Layer 2(b) dagger compatibility + Layer 3 generation + local tomography): the GPT tensor cones \(\mathfrak{h}_3(\mathbb{O})_+ \otimes_{\min} \mathfrak{h}_2(\mathbb{C})_+ \subsetneq \mathfrak{h}_3(\mathbb{O})_+ \otimes_{\max} \mathfrak{h}_2(\mathbb{C})_+\) **succeed** (consistent with [Aubrun–Lami–Palazuelos–Plávala 2021](https://arxiv.org/pdf/1911.09663)), with strict non-self-duality certified over exact \(\mathbb{Q}\) by \(W_{\mathrm{ent}}, \omega_\Psi \in C_{\max} \setminus C_{\min}\) (\(\langle W_{\mathrm{ent}}, \omega_\Psi \rangle = -\tfrac{1}{6} < 0\)). No intermediate cone \(C_{\min} \subsetneq C \subsetneq C_{\max}\) can be both self-dual and homogeneous (Koecher–Vinberg would restore Layer 1 and trigger the sharpened no-go).

**Physical reading for Thread P:** The classical interface of `W-0022`/`W-0025` is **neither** an artifact of local tomography **nor** an obstruction to composing reversible compact symmetries \(F_4 \times \mathrm{PU}(2)\) or positive state/effect cones. It is specifically the incompatibility between **symmetric-cone self-duality + homogeneity on the joint system** and **composing non-compact Jordan–Lüders conditioning filters \(e^{t L_p} = P(e^{(t/2) p}) \in E_{6(-26)}/F_4\)** (`W-0037`, `W-0040`, `W-0041`) with any non-classical EJA partner.

---

## 1. Axiom-by-axiom audit table for BGW (2020)

| Layer | Hypothesis (BGW 2020) | Load-bearing for Prop. 4.14? | Exact status when dropped / tested (all verified over exact \(\mathbb{Q}\)) |
|---|---|---|---|
| **Layer 0** | Non-signaling composite (Def. 2.1(a)–(c): positivity, unit \(\pi(u_A, u_B) = u_{AB}\), product states \(\alpha \otimes \beta\)) | Base setting | Admits entangled GPT composites \(C_{\min} \subsetneq C_{\max}\) for every pair of non-classical cones ([Aubrun et al. 2021](https://arxiv.org/pdf/1911.09663)); collapses to \(C_{\min} = C_{\max}\) for classical \(B = \mathbb{R}^n\). |
| **Layer 1** | Ambient EJA closure (`AB` is an EJA \(\iff\) homogeneous + self-dual cone by Koecher–Vinberg) | **YES** (necessary, not sufficient alone) | Drop Layer 1 (keep Layer 0 + full Layer 2(a) + Layer 2(b) + Layer 3 + local tomography): `C_min` and `C_max` for \(\mathfrak{h}_3(\mathbb{O})_+ \otimes \mathfrak{h}_2(\mathbb{C})_+\) satisfy every remaining axiom, breaking self-duality (`W_ent, omega_Psi in C_max \ C_min`, pairing `-1/6`) and homogeneity. |
| **Layer 2(a) — compact** | Compact symmetry lift \(K(A) \times K(B) \to K(AB)\) (`F_4 × PU(2)` + scalar dilations) | **NO** (insufficient to block composites) | Keep Layer 0 + Layer 1 (`AB = \mathfrak{h}_{54}(\mathbb{C})`) + full compact `F_4 × PU(2)` + dilations: \(\pi(X, Y) = L_X \otimes Y\) succeeds with all \(52 \times 27 = 1{,}404\) exact commutator identities \([D, L_{B_a}] = L_{D(B_a)}\) and genuine entanglement (`-1/6 < 0`). |
| **Layer 2(a) — non-compact** | Full dynamical composite (Def. 4.1(a) / Def. 2.3): smooth lift of non-compact Lüders boosts \(e^{t L_p} \in G(A) \setminus K(A)\) (`E_{6(-26)}/F_4`) | **YES — THE EXACT KNIFE-EDGE** (with Layer 1) | Layer 0 + Layer 1 + smooth Layer 2(a) **alone** (without Def. 4.1(b), Def. 4.1(c), or local tomography) force \(x_p^2 = x_p\), faithful Jordan embedding \(\mathfrak{h}_3(\mathbb{O}) \hookrightarrow M_\alpha\) of rank \(\ge 3m \ge 6 \ge 4\), and Glennie \(G_8\) contradiction. On \(\pi = L_X \otimes Y\), fails cleanly via \(\mathrm{Tr}_{27}(L_p - L_p^2) = 4 \neq 0\). |
| **Layer 2(b)** | Dagger compatibility \((\phi \otimes \psi)^\dagger = \phi^\dagger \otimes \psi^\dagger\) (Def. 4.1(b)) | **NO** (for Prop. 4.14; needed only for full Fundamental Identity on \(x \otimes y\)) | Bypassed completely by the 4-line trace-annihilation proof \(\mathrm{Tr}_{AB}(x_p - x_p^2) = \mathrm{Tr}_{AB}(D_p(x_p)) = 0\) (§2.1). |
| **Layer 3** | Pure-tensor generation (Def. 4.1(c)) | **NO** | Redundant by BGW Appendix D Proposition D.1 (weak composites generate strict composite subalgebras). |
| **Extra (not in BGW)** | Local tomography (\(\dim(AB) = \dim(A)\dim(B)\)) | **NO** (never assumed in BGW) | Violated by BGW's own universal special composites \(\mathfrak{h}_2(\mathbb{R}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{R}) = \mathfrak{h}_4(\mathbb{R})\) (`dim 10 > 9`) and \(\mathfrak{h}_2(\mathbb{C}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_4(\mathbb{C}) \oplus \mathfrak{h}_4(\mathbb{C})\) (`dim 32 > 16`). |

---

## 2. Theorem 1: Proofs, boundary witnesses, and false controls

### 2.1 Sharpened BGW Proposition 4.14 (dropping Def. 4.1(b), Def. 4.1(c), and local tomography)

**Theorem 1A (Sharpened Exceptional No-Go).** Let \(A\) and \(B\) be Euclidean Jordan algebras such that \(A\) contains a simple ideal \(A_0 \cong \mathfrak{h}_3(\mathbb{O})\). Suppose \((AB, \pi)\) satisfies only:
1. **Layer 0 (BGW Def. 2.1):** \(\pi : A \times B \to AB\) is bilinear with \(\pi(A_+, B_+) \subseteq AB_+\), \(\pi(u_A, u_B) = u_{AB}\), and for every pair of states \((\alpha, \beta) \in \Omega(A) \times \Omega(B)\) there exists \(\omega \in \Omega(AB)\) with \(\omega(\pi(a, b)) = \alpha(a)\beta(b)\);
2. **Layer 1:** \(AB\) is a finite-dimensional Euclidean Jordan algebra;
3. **Layer 2(a) (smooth BGW Def. 4.1(a)):** there is a smooth group homomorphism \(\otimes : G(A) \times G(B) \to G(AB)\) (where \(G(E) := \mathrm{Aut}_0(E_+)\)) satisfying \((g \otimes h)(\pi(a, b)) = \pi(ga, hb)\).

Neither dagger compatibility (Def. 4.1(b)), nor pure-tensor generation (Def. 4.1(c)), nor local tomography is assumed. Then \(B\) must be **classical** (\(B \cong \mathbb{R}^n\)).

**Proof.** Suppose for contradiction that \(B\) is non-classical; by the Jordan–von Neumann–Wigner classification, \(B = B_0 \oplus B_1\) where \(B_1\) is a simple EJA of rank \(m \ge 2\) (with unit \(u_1\)), and \(A = A_0 \oplus A_1\) with \(A_0 \cong \mathfrak{h}_3(\mathbb{O})\) (unit \(u_0\)).

- **Step 1 (Trace-annihilation forces \(x_p^2 = x_p\) without Def. 4.1(b)).** Let \(p \in A\) be any projection (\(p^2 = p\), \(0 \le p \le u_A\)), and set \(x_p := \pi(p, u_B) \in AB\). By Layer 0, \(0 \le x_p \le \pi(u_A, u_B) = u_{AB}\). The one-parameter family \(\phi_p(t) := e^{t L_p} = P(e^{(t/2) p})\) lies in \(G(A) = \mathrm{Aut}_0(A_+)\). By Layer 2(a), \(\psi_p(t) := \phi_p(t) \otimes \mathrm{id}_B\) is a smooth one-parameter subgroup of \(G(AB)\), so its infinitesimal generator \(Y_p := \psi_p'(0)\) lies in \(\mathrm{Lie}(G(AB)) = \mathfrak{str}(AB) = \mathrm{Der}(AB) \oplus L_{AB}\) (Faraut–Korányi, *Analysis on Symmetric Cones*, Prop. III.5.1 & Ch. III §5). Write \(Y_p = D_p + L_v\) with \(D_p \in \mathrm{Der}(AB)\) and \(v \in AB\).
  - Evaluating at \(u_{AB} = \pi(u_A, u_B)\) and using \(D_p(u_{AB}) = 0\):
    \[
    x_p = \pi(p, u_B) = \pi(L_p u_A, u_B) = Y_p(u_{AB}) = D_p(u_{AB}) + L_v(u_{AB}) = v,
    \]
    so \(Y_p = D_p + L_{x_p}\).
  - Evaluating at \(x_p = \pi(p, u_B)\) and using \(p^2 = p\):
    \[
    x_p = \pi(p^2, u_B) = \pi(L_p p, u_B) = Y_p(x_p) = D_p(x_p) + x_p^2 \implies x_p - x_p^2 = D_p(x_p).
    \]
  - Every derivation \(D \in \mathrm{Der}(AB)\) of an EJA generates Jordan algebra automorphisms \(e^{tD} \in \mathrm{Aut}(AB)\), which preserve the canonical Jordan trace \(\mathrm{Tr}_{AB}\); differentiating \(\mathrm{Tr}_{AB}(e^{tD} z) = \mathrm{Tr}_{AB}(z)\) at \(t = 0\) yields \(\mathrm{Tr}_{AB}(D(z)) = 0\) for all \(z \in AB\). Hence
    \[
    \mathrm{Tr}_{AB}(x_p - x_p^2) = \mathrm{Tr}_{AB}(D_p(x_p)) = 0.
    \]
  - By the spectral theorem in the EJA \(AB\), \(x_p = \sum_k \lambda_k c_k\) with orthogonal primitive idempotents \(c_k\) and \(0 \le \lambda_k \le 1\) (since \(0 \le x_p \le u_{AB}\)). Thus \(\sum_k \lambda_k(1 - \lambda_k) = \mathrm{Tr}_{AB}(x_p - x_p^2) = 0\) with each summand \(\ge 0\), forcing \(\lambda_k \in \{0, 1\}\) for every \(k\). Therefore **`x_p^2 = x_p`** (and \(D_p(x_p) = 0\)). By symmetry, \(x_q := \pi(u_A, q)\) is also a projection in \(AB\) for every projection \(q \in B\).

- **Step 2 (Peirce domination and projection orthogonality).** *Lemma:* In any EJA \(E\), if \(e^2 = e\) and \(0 \le y \le e\), then \(e \circ y = y\) (\(y \in V_1(e)\)).
  *Proof of Lemma:* Set \(e' := u - e\). Write \(y = \sum_j \mu_j d_j\) (\(\mu_j > 0\), \(d_j\) primitive projections). Since \(0 \le y \le e\), \(0 \le \langle y, e' \rangle_{\mathrm{tr}} \le \langle e, e' \rangle_{\mathrm{tr}} = 0\), so \(\langle d_j, e' \rangle_{\mathrm{tr}} = 0\) and hence \(P(e') d_j = 0\) for each \(j\). In the Peirce decomposition \(d_j = d_{j,1} + d_{j,1/2} + d_{j,0}\) for \(e'\), \(d_{j,1} = P(e') d_j = 0\); equating the \(V_1(e')\)-components of \(d_j = d_j^2 = (d_{j,1/2} + d_{j,0})^2\) gives \(P(e')(d_{j,1/2}^2) = 0\), so \(0 = \langle e', d_{j,1/2}^2 \rangle_{\mathrm{tr}} = \langle e' \circ d_{j,1/2}, d_{j,1/2} \rangle_{\mathrm{tr}} = \tfrac{1}{2}\|d_{j,1/2}\|_{\mathrm{tr}}^2\), forcing \(d_{j,1/2} = 0\). Hence \(d_j \in V_0(e') = V_1(e)\) for all \(j\), so \(e \circ y = y\). \(\square\)

  Applying the Lemma to \(p' := u_A - p\) and \(q' := u_B - q\), we obtain \(\pi(p, q) \in V_1(x_p) \cap V_1(x_q)\), \(\pi(p', q) \in V_0(x_p) \cap V_1(x_q)\), \(\pi(p, q') \in V_1(x_p) \cap V_0(x_q)\), and \(\pi(p', q') \in V_0(x_p) \cap V_0(x_q)\). Because \(V_1(e) \circ V_0(e) = 0\) in every Jordan algebra, these four elements are pairwise Jordan-orthogonal and sum to \(u_{AB}\), forcing \(\pi(p, q)^2 = \pi(p, q)\).

- **Step 3 (Faithful Jordan embedding into a special simple summand of rank \(\ge 6\)).** Set \(c_{01} := \pi(u_0, u_1)\) (a projection in \(AB\)) and \(E := V_1(c_{01})\) (an EJA with unit \(c_{01}\)). Choose Jordan frames \(\{p_1, p_2, p_3\}\) of \(A_0 = \mathfrak{h}_3(\mathbb{O})\) and \(\{q_1, \dots, q_m\}\) of \(B_1\) (\(m \ge 2\)). By BGW Lemma 2.2 (an immediate consequence of Def. 2.1(c) product states), \(\pi(a, b) = 0 \implies a = 0\) or \(b = 0\); hence the \(3m \ge 6\) elements \(r_{ij} := \pi(p_i, q_j)\) are **nonzero** pairwise Jordan-orthogonal projections in \(E\) summing to \(c_{01}\). For every \(a \in A_0\) with spectral decomposition \(a = \sum_{i=1}^3 \lambda_i p_i\), the elements \(\pi(p_i, u_1) = \sum_{j=1}^m r_{ij}\) are pairwise orthogonal projections, so \(\pi(a, u_1)^2 = \pi(a^2, u_1)\); polarizing gives a **unital Jordan homomorphism** \(\phi : a \mapsto \pi(a, u_1)\) from \(A_0\) into \(E\).

  Finally, the continuous homomorphism \(\otimes\) maps the **connected** group \(\mathrm{Aut}(A_0)_0 \times \mathrm{Aut}(B_1)_0\) (extended by identity on \(A_1, B_0\)) into the subgroup of \(G(AB)\) fixing \(u_{AB}\) and \(c_{01}\), hence into the **identity component** \(\mathrm{Aut}(E)_0\) (which preserves every simple ideal \(M_\alpha\) of \(E = \bigoplus_\alpha M_\alpha\)). Because \(A_0\) and \(B_1\) are simple of ranks \(3\) and \(m \ge 2\), \(\mathrm{Aut}(A_0)_0 = F_4\) and \(\mathrm{Aut}(B_1)_0\) act transitively on primitive projections of \(A_0\) and \(B_1\) respectively (Faraut–Korányi Thm. IV.2.5), so \(\mathrm{Aut}(E)_0\) acts transitively on \(\{r_{ij}\}\). Picking an ideal \(M_\alpha\) with \(P_\alpha(r_{11}) \neq 0\), transitivity forces \(P_\alpha(r_{ij}) \neq 0\) for all \(3m\) pairs \((i, j)\). Thus \(M_\alpha\) contains \(3m \ge 6 \ge 4\) nonzero pairwise orthogonal projections, so \(\mathrm{rank}(M_\alpha) \ge 4\) and \(M_\alpha\) is **special** by Jordan–von Neumann–Wigner (1934). Yet \(P_\alpha \circ \phi : \mathfrak{h}_3(\mathbb{O}) \to M_\alpha\) is a nonzero (hence injective, as \(\mathfrak{h}_3(\mathbb{O})\) is simple) Jordan homomorphism into a special EJA — contradicting Glennie's identity \(G_8 \neq 0\) (`W-0040` Theorem 4). \(\square\)

### 2.2 Positive classical control (`B = ℝ^n`)

For \(B = \mathbb{R}^n\) (\(n \ge 1\)), \(AB := \mathfrak{h}_3(\mathbb{O})^{\oplus n}\) with \(\pi(a, (b_1, \dots, b_n)) := (b_1 a, \dots, b_n a)\) satisfies **all** of Layer 0, Layer 1, Layer 2(a) (`(g, λ) ↦ (λ_1 g, ..., λ_n g)`), Layer 2(b) (dagger), Layer 3 (generation), and local tomography (`dim = 27n`). It escapes Step 3 because \(\mathbb{R}^n\) has no simple summand of rank \(\ge 2\): \(\mathrm{Aut}(\mathbb{R}^n)_0 = \{1\}\) cannot connect \(e_1\) and \(e_2\), so the projections \(\pi(p_i, e_k)\) stay in disconnected rank-3 exceptional ideals. Moreover, entanglement vanishes identically: if \(W = (W_1, \dots, W_n) \in (\mathfrak{h}_3(\mathbb{O})_+ \otimes_{\min} \mathbb{R}_+^n)^*\), testing against \(a \otimes e_k\) for all \(a \in \mathfrak{h}_3(\mathbb{O})_+\) and using self-duality of \(\mathfrak{h}_3(\mathbb{O})_+\) yields \(W_k \in \mathfrak{h}_3(\mathbb{O})_+\) for each \(k\), so \(W = \sum_k W_k \otimes e_k \in \otimes_{\min}\) (`C_min = C_max`).

### 2.3 Dropping ONLY Layer 2(a)'s non-compact boosts: canonical `F_4 × PU(2)`-equivariant spectrahedral EJA composite

**Theorem 1B (Non-Dynamical Entangled EJA Composite of \(\mathfrak{h}_3(\mathbb{O})\) and \(\mathfrak{h}_2(\mathbb{C})\)).** Equip \(\mathfrak{h}_3(\mathbb{O})\) with its canonical positive-definite trace inner product \(\langle X, Y \rangle_{\mathrm{tr}} = \mathrm{Tr}(X \circ Y)\), and consider the Jordan left-multiplication representation
\[
L : \mathfrak{h}_3(\mathbb{O}) \longrightarrow \mathrm{Sym}(\mathfrak{h}_3(\mathbb{O}), \langle \cdot, \cdot \rangle_{\mathrm{tr}}) \cong \mathfrak{h}_{27}(\mathbb{R}), \qquad X \longmapsto L_X \;\;(L_X(Y) := X \circ Y).
\]
Set \(AB := \mathfrak{h}_{54}(\mathbb{C}) \cong \mathrm{Herm}(\mathbb{C}^{27} \otimes \mathbb{C}^2)\) (a simple special EJA) and define \(\pi(X, Y) := L_X \otimes Y\). Then:

1. **Exact spectrahedral representation (Faraut–Korányi Prop. III.2.2; cf. [Chua 2003](https://epubs.siam.org/doi/10.1137/S1052623402406765)):** If \(X = \sum_{i=1}^3 \lambda_i c_i\) in a Jordan frame \(\{c_1, c_2, c_3\}\), the Peirce decomposition \(\mathfrak{h}_3(\mathbb{O}) = \bigoplus_{i \le j} A_{ij}\) diagonalizes \(L_X\) with exact eigenvalues \(\{\lambda_1^{(1)}, \lambda_2^{(1)}, \lambda_3^{(1)}, (\tfrac{\lambda_1+\lambda_2}{2})^{(8)}, (\tfrac{\lambda_1+\lambda_3}{2})^{(8)}, (\tfrac{\lambda_2+\lambda_3}{2})^{(8)}\}\). Hence \(X \in \mathfrak{h}_3(\mathbb{O})_+ \iff L_X \succeq 0\), establishing Def. 2.1(a) positivity (note: smaller non-\(F_4\)-equivariant PSD lifts of size \(17\) over \(\mathbb{R}\) or \(12\) over \(\mathbb{C}\) also exist, cf. [Saunderson–Parrilo–Willsky 2015](https://dspace.mit.edu/bitstream/handle/1721.1/100895/Saunderson-2015-Semidefinite%20descriptions.pdf?sequence=1&isAllowed=y) and [`RealSeventeen.lean`](https://github.com/macgregor-sudo/finite-quantum-memory/blob/main/src/FiniteMemory/Twelve/FieldLifts/RealSeventeen.lean), whereas \(L_X\) of size \(27\) is completely canonical and \(F_4\)-equivariant).
2. **Unit preservation (Def. 2.1(b)):** \(L_{I_3} = I_{27}\), so \(\pi(I_3, I_2) = I_{27} \otimes I_2 = I_{54} = u_{AB}\).
3. **Product-state surjectivity (Def. 2.1(c)):** For every state \(\alpha \in \Omega(\mathfrak{h}_3(\mathbb{O}))\) with density element \(A_\alpha = \sum_{k=1}^3 \mu_k p_k\) (\(\mu_k \ge 0, \sum \mu_k = 1\), \(p_k\) primitive projections, \(\|p_k\|_{\mathrm{tr}}^2 = 1\)) and every qubit state \(\rho_\beta \in \Omega(\mathfrak{h}_2(\mathbb{C}))\), define \(\hat{\alpha} := \sum_{k=1}^3 \mu_k |p_k\rangle\langle p_k| \in \Omega(\mathfrak{h}_{27}(\mathbb{R}))\). Then \(\mathrm{Tr}_{27}(\hat{\alpha}) = \sum \mu_k \|p_k\|_{\mathrm{tr}}^2 = 1\) and
   \[
   \mathrm{Tr}_{54}\bigl((\hat{\alpha} \otimes \rho_\beta)(L_X \otimes Y)\bigr)
   = \Bigl(\sum_{k=1}^3 \mu_k \langle p_k, X \circ p_k \rangle_{\mathrm{tr}}\Bigr)\,\mathrm{Tr}_2(\rho_\beta Y)
   = \Bigl(\sum_{k=1}^3 \mu_k \mathrm{Tr}(p_k^2 \circ X)\Bigr)\,\beta(Y)
   = \alpha(X)\,\beta(Y).
   \]
   The exact same construction gives a non-dynamical EJA self-composite \(\pi(X, Y) = L_X \otimes L_Y : \mathfrak{h}_3(\mathbb{O}) \times \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_{729}(\mathbb{R})\).
4. **Full compact symmetry `K(A) × K(B) = F_4 × PU(2)` lifts identically into `K(AB) = PU(54)`:** Every \(k \in F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))_0\) is orthogonal wrt \(\langle \cdot, \cdot \rangle_{\mathrm{tr}}\) and satisfies \(k L_X k^\top = L_{kX}\) (infinitesimally, \([D, L_X] = L_{D(X)}\) for every \(D \in \mathfrak{f}_4 = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\)), and scalar dilations lift trivially.
5. **Genuine entanglement inside `AB = \mathfrak{h}_{54}(\mathbb{C})`:** Take the exact rational vector \(|\Psi\rangle := E_{11} \otimes |1\rangle - \tfrac{1}{2} F_{12}(e_0) \otimes |0\rangle \in \mathfrak{h}_3(\mathbb{O}) \otimes \mathbb{C}^2\) (\(\|\Psi\|^2 = 1 + \tfrac{1}{4}\cdot 2 = \tfrac{3}{2}\)). Its pullback state \(\omega_\Psi(X, Y) := \langle \Psi, (L_X \otimes Y)\Psi \rangle / \|\Psi\|^2\) equals the exact rational tensor
   \[
   \omega_\Psi = \frac{2}{3}\left(E_{11} \otimes E_{22} + \frac{1}{4}(E_{11} + E_{22}) \otimes E_{11} - \frac{1}{4} F_{12}(e_0) \otimes X_{\mathrm{Pauli}}\right) \in \mathfrak{h}_3(\mathbb{O})_+ \otimes_{\max} \mathfrak{h}_2(\mathbb{C})_+.
   \]
   Against the swap entanglement witness on the top-left complex \(2 \times 2\) corner,
   \[
   W_{\mathrm{ent}} := E_{11} \otimes E_{11} + E_{22} \otimes E_{22} + \frac{1}{2} F_{12}(e_0) \otimes X_{\mathrm{Pauli}} + \frac{1}{2} F_{12}(e_1) \otimes Y_{\mathrm{Pauli}},
   \]
   Cauchy–Schwarz and AM–GM give \(\langle W_{\mathrm{ent}}, A \otimes B \rangle = d_1 b_{11} + d_2 b_{22} + 2(x_{12,0} u + x_{12,1} v) \ge 0\) for **every** \(A \in \mathfrak{h}_3(\mathbb{O})_+\) and \(B \in \mathfrak{h}_2(\mathbb{C})_+\) (since \(d_1 d_2 \ge |x_{12}|^2 \ge x_{12,0}^2 + x_{12,1}^2\) and \(b_{11} b_{22} \ge u^2 + v^2\)), so \(W_{\mathrm{ent}} \in (\otimes_{\min})^* = \otimes_{\max}\). Yet
   \[
   \langle W_{\mathrm{ent}}, \omega_\Psi \rangle_{\mathrm{tr}} = \frac{1}{6} - \frac{1}{3} = -\frac{1}{6} < 0,
   \]
   certifying that \(\omega_\Psi \in \otimes_{\max} \setminus \otimes_{\min}\) is **genuinely entangled**.
6. **Exact failure mode (solely non-compact Lüders boosts \(e^{t L_p}\)):** For any primitive projection \(p \in \mathfrak{h}_3(\mathbb{O})\), \(L_p\) has eigenvalues \(\{1^{(1)}, (\tfrac{1}{2})^{(16)}, 0^{(10)}\}\) (minimal polynomial \(L_p(L_p - \tfrac{1}{2} I)(L_p - I) = 0\)), so \(L_p^2 \neq L_p\) and \(\mathrm{Tr}_{27}(L_p - L_p^2) = 16 \cdot \tfrac{1}{4} = 4 \neq 0\) (\(\mathrm{Tr}_{54}(\pi(p, I_2) - \pi(p, I_2)^2) = 8 \neq 0\)), directly violating Step 1 of Theorem 1A. Naively patching the \(\tfrac{1}{2}\)-eigenvalues of \(L_{E_{ii}}\) to \(1\) makes each patched matrix idempotent, but breaks unit preservation (\(P_1 + P_2 + P_3\) has diagonal \(2 \neq 1\) on all \(24\) off-diagonal basis slots).

### 2.4 Dropping ONLY Layer 1: GPT tensor cones `C_min ⊊ C_max`

On \(V := \mathfrak{h}_3(\mathbb{O}) \otimes \mathfrak{h}_2(\mathbb{C})\) (\(\dim = 27 \times 4 = 108\)), both \(C_{\min} := \mathfrak{h}_3(\mathbb{O})_+ \otimes_{\min} \mathfrak{h}_2(\mathbb{C})_+\) and \(C_{\max} := (C_{\min})^* = \mathfrak{h}_3(\mathbb{O})_+ \otimes_{\max} \mathfrak{h}_2(\mathbb{C})_+\) satisfy:
- **Layer 0 (Def. 2.1):** positivity, unit \(I_3 \otimes I_2\), product states \(\alpha \otimes \beta\);
- **Full Layer 2(a) (including non-compact Lüders boosts):** \((g, h) \mapsto g \otimes h\) preserves \(C_{\min}\) directly and preserves \(C_{\max} = (C_{\min})^*\) by duality;
- **Layer 2(b) (dagger compatibility):** \((g \otimes h)^\dagger = g^\dagger \otimes h^\dagger\) wrt the product trace inner product;
- **Layer 3 (generation) and local tomography:** \(\dim(V) = 108\).

What fails is **only Layer 1**: `(C_min)^* = C_max \supsetneq C_min` breaks self-duality (certified by both `W_ent` and `omega_Psi` lying in `C_max \ C_min` with `<W_ent, omega_Psi> = -1/6 < 0`, while the boundary mutation `W_bad` raising `1/2 -> 1` on `F_{12}(e_0) ⊗ X` is rejected on product state `p_+ ⊗ |-><-|` with exact value `-1/2 < 0`). Moreover, no intermediate cone `C_min ⊂ C ⊂ C_max` can be simultaneously homogeneous, self-dual, and `G(A) × G(B)`-invariant: Koecher–Vinberg would make `(V, C)` an EJA, triggering Theorem 1A (and for `B = \mathfrak{h}_2(\mathbb{C})` also directly triggering Hanche-Olsen's qubit theorem, BGW Prop. 3.10).

### 2.5 Non-locally-tomographic special-EJA controls and standing false controls

- **Non-local-tomography controls (BGW Cor. 4.16):**
  1. \(\mathfrak{h}_2(\mathbb{R}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{R}) = \mathfrak{h}_4(\mathbb{R})\) (`dim 10 > 9 = 3 × 3`): the \(9\) pure tensors \(A \otimes B\) leave a 1-dimensional orthogonal complement spanned by the symmetric real matrix \((i\sigma_y) \otimes (i\sigma_y)\).
  2. \(\mathfrak{h}_2(\mathbb{C}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_4(\mathbb{C}) \oplus \mathfrak{h}_4(\mathbb{C})\) (`dim 32 > 16 = 4 × 4`) via \(\pi_u(A, B) = (A \otimes B, A \otimes B^\top)\): computing over exact \(\mathbb{Q}[i]\), \(P_1 = \pi_u(X, Y)\) and \(P_2 = \pi_u(Y, X)\) satisfy \(P_1 \circ P_2 = (Z \otimes Z, -Z \otimes Z)\), so \(\bigl[\tfrac{1}{2}(\pi_u(Z, Z) + P_1 \circ P_2)\bigr]^2 = (I_4, 0)\), generating both central idempotents and all \(32\) dimensions from pure tensors without local tomography.
- **FC1 — Split octonionic \(\mathfrak{h}_3(\mathbb{O}_s)\):** Trace Gram matrix has indefinite inertia `(15, 12, 0)` (not Euclidean); the symmetrized left-multiplication matrix \(M^s_{E_{11}} = G_s [L^s_{E_{11}}]\) has indefinite inertia `(9, 8, 10)` even on a rank-1 projection \(E_{11}\); and \(N = E_{11} - E_{22} + F_{12}(e_4) \neq 0\) satisfies \(N^2 = 0, \mathrm{Tr}(N) = 0\), destroying spectral positivity in Step 1.
- **FC2 — Non-Jordan square gbit \(C_\square = \{(t, x, y) : t \ge \max(|x|, |y|)\}\):** Intrinsically non-self-dual (`(1, 1, 1) ∈ C_□`, `<(1,1,1), (1,-1,-1)> = -1 < 0`), and \(C_\square \otimes_{\min} C_\square \subsetneq C_\square \otimes_{\max} C_\square\) is certified over exact \(\mathbb{Q}\) by the PR-box state \(P_{\mathrm{PR}}\) achieving CHSH correlation \(4 > 2\) (`<B_CHSH, P_PR> = -2 < 0`).

### 2.6 Machine verification ledger

`examples/src/classical-interface-selection.mjs` (`checkBGWAxiomAuditAndBoundaryWitnesses`, registered under `[W-0044]` in `examples/run.mjs`) verifies every claim above in 100% exact `BigInt` \(\mathbb{Q}\) arithmetic (0 floating-point steps):
- Preflight Fano match + `symInertiaQ` `1×1`, `2×2` hyperbolic, singular, and asymmetric regressions;
- Exact `52`-dim \(\mathfrak{f}_4 = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\) certified by all `52 × 27 = 1,404` exact matrix identities \([D, L_{B_a}] = L_{D(B_a)}\), `D(I_3) = 0`, and `Tr(D(B_a)) = 0`, plus Peirce domination on rational octonionic projections, Glennie `G_8 = (-2, 0, 2)` vs `0` on `\mathfrak{h}_3(\mathbb{H})`, and non-idempotent / non-derivation mutation controls;
- Classical `B = ℝ^3` control (`C_min = C_max`, Fundamental Identity, frame orthogonality);
- Exact `LDL^T` spectrahedral inertias (`(27,0,0)`, `(17,0,10)`, `(26,0,1)`, indefinite controls), exact product-state surjectivity on all 27 basis elements, `Tr_{27}(L_p - L_p^2) = 4`, minimal polynomial `L_p(L_p - 1/2)(L_p - 1) = 0`, and projection-patch mutation control;
- Exact pullback `\omega_\Psi` verified on all `27 × 4 = 108` basis pairs, `<W_ent, \omega_\Psi> = -1/6`, `72` product-state positivity evaluations, boundary mutation `W_bad = -1/2`, and Lüders boost dagger compatibility;
- Non-local-tomography controls (`dim 10 > 9` and `dim 32 > 16` over exact \(\mathbb{Q}[i]\)), FC1 split `\mathfrak{h}_3(\mathbb{O}_s)`, and FC2 square gbit PR-box (`CHSH = 4 > 2`).

---

## 3. Remaining Track 4A theorems (queued on this branch)

- **Theorem 2 (`OP-21` × `OP-22`):** Selection vs. invariant averaging on \(S^6\) and \(\mathbb{O}\mathrm{P}^2\) (comparing `W-0035` selection against \(G_2\)- / \(F_4\)-invariant Haar averaging and decoherence/einselection on the classical interface).
- **Theorem 3 (`W-0026` × `W-0035` × `W-0042`):** Exact observable-algebra and stabilizer boundary for \(G_2 \to \mathrm{SU}(3)_c\) and \(F_4 \to \mathrm{SU}(3)_c \times \mathrm{SU}(3)_{ew}\).
- **Theorem 4 (Track 4A False Controls & `W-0044` Consolidation):** Unified cross-check against `W-0022`, `W-0025`, `W-0026`, `W-0035`, `W-0037`, `W-0040`, `W-0041`, `W-0042`, `W-0043` and final wiki entry `wiki/entries/w-0044-...md`.

---

## References

- H. Barnum, M. A. Graydon, A. Wilce (2020), *Composites and Categories of Euclidean Jordan Algebras*, Quantum 4, 359, [arXiv:1606.09331](https://arxiv.org/html/1606.09331).
- H. Barnum, A. Wilce (2014), *Local tomography and the Jordan structure of quantum theory*, Found. Phys. 44, 192–212, [arXiv:1202.4513](https://arxiv.org/html/1202.4513).
- G. Aubrun, L. Lami, C. Palazuelos, M. Plávala (2021), *Entangleability of cones*, Geom. Funct. Anal. 31, 181–205, [arXiv:1911.09663](https://arxiv.org/pdf/1911.09663).
- C. B. Chua (2003), *Relating homogeneous cones and positive definite cones via T-algebras*, SIAM J. Optim. 14(2), 500–506, [doi:10.1137/S1052623402406765](https://epubs.siam.org/doi/10.1137/S1052623402406765).
- J. Faraut, A. Korányi (1994), *Analysis on Symmetric Cones*, Oxford University Press.
- J. Saunderson, P. A. Parrilo, A. S. Willsky (2015), *Semidefinite descriptions of the convex hull of rotation matrices*, [MIT DSpace](https://dspace.mit.edu/bitstream/handle/1721.1/100895/Saunderson-2015-Semidefinite%20descriptions.pdf?sequence=1&isAllowed=y).
- R. R. MacGregor (2026), *finite-quantum-memory* (`RealSeventeen.lean`), [GitHub](https://github.com/macgregor-sudo/finite-quantum-memory/blob/main/src/FiniteMemory/Twelve/FieldLifts/RealSeventeen.lean).
