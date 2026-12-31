# Classical Interface, BGW Axiom Audit, Selection Principle, and Gauge-Observable Boundary

Thread P Track 4A (`OP-24` × `OP-21` × `OP-22`; [Issue #31](https://github.com/dm0-tech/pistol/issues/31); target wiki entry `W-0044`). Machine-checked over exact \(\mathbb{Q}\) in `examples/src/classical-interface-selection.mjs` (`node examples/run.mjs` under `[W-0044]`).

Status: **Theorems 1–4 complete, machine-verified over exact \(\mathbb{Q}\) and \(\mathbb{Q}[i]\), and audited under failure-mode-split authorship-blind red-leg review** (`reviews/classical-interface-selection-red-leg.md`); wiki entry `W-0044` promoted to `checked`.

---

## 0. Question, scope, and verdict for Theorem 1 (`OP-24`)

`OP-24` (*Is the classical interface of `W-0022`/`W-0025` an artifact of Barnum–Graydon–Wilce's composite axioms or a structural theorem?*) asks which exact hypotheses in Barnum–Graydon–Wilce (2020), *Composites and Categories of Euclidean Jordan Algebras* ([Quantum 4, 359; arXiv:1606.09331](https://arxiv.org/html/1606.09331)), force every Euclidean Jordan algebra (EJA) partner \(B\) of the Albert algebra \(A = \mathfrak{h}_3(\mathbb{O})\) to be classical (\(B \cong \mathbb{R}^n\), BGW Proposition 4.14), and what happens as each axiom layer is weakened one by one.

**Verdict of Theorem 1 (BGW Axiom-by-Axiom Audit):**
The exceptional no-go has an **exact, two-sided knife-edge boundary** — sharper than BGW's stated Definition 4.1:

1. **Three hypotheses are NOT load-bearing for Proposition 4.14:**
   - **Local tomography** is never assumed in BGW Definition 4.1 (it is used only by [Barnum–Wilce 2014](https://arxiv.org/html/1202.4513) and BGW Proposition 3.10, quoting Hanche-Olsen 1983 Thm. 5.5, to eliminate \(\mathbb{R}, \mathbb{H}\), and spin factors; BGW's own universal special composites \(\mathfrak{h}_2(\mathbb{R}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{R}) = \mathfrak{h}_4(\mathbb{R})\) of dim \(10 > 9\) and \(\mathfrak{h}_2(\mathbb{C}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_4(\mathbb{C}) \oplus \mathfrak{h}_4(\mathbb{C})\) of dim \(32 > 16\) violate local tomography).
   - **BGW Definition 4.1(c) (generation by pure tensors)** is redundant for ruling out non-classical \(B\) by BGW Appendix D Proposition D.1 (every weak composite generates a strict composite subalgebra, forcing \(B \cong \mathbb{R}^n\) and \(\langle \pi(A \times B) \rangle \cong \mathfrak{h}_3(\mathbb{O})^{\oplus n}\); only the stronger ambient equality \(AB \cong \mathfrak{h}_3(\mathbb{O})^{\oplus n}\) uses Def. 4.1(c), since without generation \(AB\) may carry ungenerated extra summands such as \(AB = \mathfrak{h}_3(\mathbb{O}) \oplus \mathfrak{h}_3(\mathbb{O})\) with \(B = \mathbb{R}\), \(\pi(a, b) = (ba, ba)\)).
   - **BGW Definition 4.1(b) (dagger compatibility \((\phi \otimes \psi)^\dagger = \phi^\dagger \otimes \psi^\dagger\))** is **NOT load-bearing for the exceptional no-go** (new sharpening proved below in §2.1): using only Layer 0 (Def. 2.1) + Layer 1 (\(AB\) is an EJA) + Layer 2(a) (continuous, hence smooth, dynamical compatibility \(G(A) \times G(B) \to G(AB)\)), the canonical trace-annihilation identity \(\mathrm{Tr}_{AB}(x_p - x_p^2) = \mathrm{Tr}_{AB}(D_p(x_p)) = 0\) already forces \(x_p^2 = x_p\) and \(a \mapsto \pi(a, u_1)\) to be a faithful Jordan homomorphism \(\mathfrak{h}_3(\mathbb{O}) \hookrightarrow M_\alpha\) into a special simple summand of rank \(\ge 3m \ge 6 \ge 4\), contradicting Glennie's identity \(G_8 \neq 0\). Definition 4.1(b) is needed only for the full off-diagonal Fundamental Identity \((a \otimes u_B) \circ (x \otimes y) = (a \circ x) \otimes y\) classifying special composites.

2. **The EXACT load-bearing core is the simultaneous conjunction of Layer 1 (`AB` is an EJA = homogeneous + self-dual cone via Koecher–Vinberg) AND the non-compact filtering/boost sector `E_{6(-26)} / F_4` of Layer 2(a) (`e^{t L_p} = P(e^{(t/2) p})`):**
   - **Drop ONLY the non-compact boosts of Layer 2(a)** (keep Layer 0 Def. 2.1 + Layer 1 simple special EJA \(AB = \mathfrak{h}_{54}(\mathbb{C})\) + **full compact symmetry \(K(A) \times K(B) = F_4 \times \mathrm{PU}(2)\)** + scalar dilations): the canonical \(F_4\)-equivariant spectrahedral left-multiplication lift \(\pi(X, Y) = L_X \otimes Y : \mathfrak{h}_3(\mathbb{O}) \times \mathfrak{h}_2(\mathbb{C}) \to \mathfrak{h}_{54}(\mathbb{C})\) (and self-composite \(L_X \otimes L_Y \in \mathfrak{h}_{729}(\mathbb{R})\)) **succeeds**, satisfies every clause of Def. 2.1, lifts all \(52 + 3\) compact symmetry generators cleanly into \(\mathrm{Der}(\mathfrak{h}_{54}(\mathbb{C}))\), and even carries **genuinely entangled quantum states** (explicit rational pure state \(|\Psi\rangle = E_{11} \otimes |1\rangle - \tfrac{1}{2} F_{12}(e_0) \otimes |0\rangle\) with \(\langle W_{\mathrm{ent}}, \omega_\Psi \rangle = -\tfrac{1}{6} < 0\)). The sole broken condition is non-compact Lüders filtering \(e^{t L_p}\): for every primitive projection \(p \in \mathfrak{h}_3(\mathbb{O})\), \(L_p\) has spectrum \(\{1^{(1)}, (\tfrac{1}{2})^{(16)}, 0^{(10)}\}\), giving \(\mathrm{Tr}_{27}(L_p - L_p^2) = 4 \neq 0\).
   - **Drop ONLY Layer 1 (`AB` EJA closure)** (keep Layer 0 Def. 2.1 + **full Layer 2(a) including non-compact Lüders boosts** + Layer 2(b) dagger compatibility + Layer 3 generation + local tomography): the GPT tensor cones \(\mathfrak{h}_3(\mathbb{O})_+ \otimes_{\min} \mathfrak{h}_2(\mathbb{C})_+ \subsetneq \mathfrak{h}_3(\mathbb{O})_+ \otimes_{\max} \mathfrak{h}_2(\mathbb{C})_+\) **succeed** (consistent with [Aubrun–Lami–Palazuelos–Plávala 2021](https://arxiv.org/pdf/1911.09663)), with strict non-self-duality certified over exact \(\mathbb{Q}\) by \(W_{\mathrm{ent}}, \omega_\Psi \in C_{\max} \setminus C_{\min}\) (\(\langle W_{\mathrm{ent}}, \omega_\Psi \rangle = -\tfrac{1}{6} < 0\)). No intermediate cone \(C_{\min} \subsetneq C \subsetneq C_{\max}\) can be simultaneously self-dual, homogeneous, and \(G(A) \times G(B)\)-invariant (Koecher–Vinberg would restore Layer 1 alongside Layer 2(a) and trigger the sharpened no-go).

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
3. **Layer 2(a) (continuous, hence smooth, BGW Def. 4.1(a)):** there is a continuous (hence smooth, as a homomorphism of Lie groups) group homomorphism \(\otimes : G(A) \times G(B) \to G(AB)\) (where \(G(E) := \mathrm{Aut}_0(E_+)\)) satisfying \((g \otimes h)(\pi(a, b)) = \pi(ga, hb)\).

Neither dagger compatibility (Def. 4.1(b)), nor pure-tensor generation (Def. 4.1(c)), nor local tomography is assumed. Then \(B\) must be **classical** (\(B \cong \mathbb{R}^n\), with generated subalgebra \(\langle \pi(A \times B) \rangle \cong A^{\oplus n}\)).

**Proof.** Suppose for contradiction that \(B\) is non-classical; by the Jordan–von Neumann–Wigner classification, \(B = B_0 \oplus B_1\) where \(B_1\) is a simple EJA of rank \(m \ge 2\) (with unit \(u_1\)), and \(A = A_0 \oplus A_1\) with \(A_0 \cong \mathfrak{h}_3(\mathbb{O})\) (unit \(u_0\)).

- **Step 1 (Trace-annihilation forces \(x_p^2 = x_p\) without Def. 4.1(b)).** Let \(p \in A\) be any projection (\(p^2 = p\), \(0 \le p \le u_A\)), and set \(x_p := \pi(p, u_B) \in AB\). By Layer 0, \(0 \le x_p \le \pi(u_A, u_B) = u_{AB}\). The one-parameter family \(\phi_p(t) := e^{t L_p} = P(e^{(t/2) p})\) lies in \(G(A) = \mathrm{Aut}_0(A_+)\). By Layer 2(a), \(\psi_p(t) := \phi_p(t) \otimes \mathrm{id}_B\) is a continuous (hence smooth) one-parameter subgroup of \(G(AB)\), so its infinitesimal generator \(Y_p := \psi_p'(0)\) lies in \(\mathrm{Lie}(G(AB)) = \mathfrak{str}(AB) = \mathrm{Der}(AB) \oplus L_{AB}\) (Faraut–Korányi, *Analysis on Symmetric Cones*, Theorem III.5.1 & Ch. III §5). Write \(Y_p = D_p + L_v\) with \(D_p \in \mathrm{Der}(AB)\) and \(v \in AB\).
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

1. **Exact spectrahedral representation (Faraut–Korányi Theorem III.2.1 & Theorem IV.2.1; cf. [Chua 2003](https://epubs.siam.org/doi/10.1137/S1052623402406765)):** If \(X = \sum_{i=1}^3 \lambda_i c_i\) in a Jordan frame \(\{c_1, c_2, c_3\}\), the Peirce decomposition \(\mathfrak{h}_3(\mathbb{O}) = \bigoplus_{i \le j} A_{ij}\) diagonalizes \(L_X\) with exact eigenvalues \(\{\lambda_1^{(1)}, \lambda_2^{(1)}, \lambda_3^{(1)}, (\tfrac{\lambda_1+\lambda_2}{2})^{(8)}, (\tfrac{\lambda_1+\lambda_3}{2})^{(8)}, (\tfrac{\lambda_2+\lambda_3}{2})^{(8)}\}\). Hence \(X \in \mathfrak{h}_3(\mathbb{O})_+ \iff L_X \succeq 0\), establishing Def. 2.1(a) positivity (note: smaller non-\(F_4\)-equivariant PSD lifts exist — e.g. a size-\(17\) real slice and a size-\(12\) complex *projected* / existentially quantified PSD lift, cf. Yin / [MacGregor 2026, `RealSeventeen.lean`](https://github.com/macgregor-sudo/finite-quantum-memory/blob/main/src/FiniteMemory/Twelve/FieldLifts/RealSeventeen.lean) — whereas \(L_X\) of size \(27\) is a direct canonical \(F_4\)-equivariant spectrahedral slice with no auxiliary variables).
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

What fails is **only Layer 1**: `(C_min)^* = C_max \supsetneq C_min` breaks self-duality (certified by both `W_ent` and `omega_Psi` lying in `C_max \ C_min` with `<W_ent, omega_Psi> = -1/6 < 0`, while the boundary mutation `W_bad` raising `1/2 -> 1` on `F_{12}(e_0) ⊗ X` is rejected on product state `p_+ ⊗ |-><-|` with exact value `-1/2 < 0`). Moreover, no intermediate cone `C_min ⊂ C ⊂ C_max` can be simultaneously homogeneous, self-dual, and `G(A) × G(B)`-invariant: Koecher–Vinberg would make `(V, C)` an EJA, triggering Theorem 1A (and for `B = \mathfrak{h}_2(\mathbb{C})` also directly triggering Hanche-Olsen's qubit theorem, BGW Prop. 3.10 quoting Hanche-Olsen 1983 Thm. 5.5).

### 2.5 Non-locally-tomographic special-EJA controls and standing false controls

- **Non-local-tomography controls (BGW §3.4 Table 2):**
  1. \(\mathfrak{h}_2(\mathbb{R}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{R}) = \mathfrak{h}_4(\mathbb{R})\) (`dim 10 > 9 = 3 × 3`): the \(9\) pure tensors \(A \otimes B\) leave a 1-dimensional orthogonal complement spanned by the symmetric real matrix \((i\sigma_y) \otimes (i\sigma_y)\).
  2. \(\mathfrak{h}_2(\mathbb{C}) \tilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_4(\mathbb{C}) \oplus \mathfrak{h}_4(\mathbb{C})\) (`dim 32 > 16 = 4 × 4`) via \(\pi_u(A, B) = (A \otimes B, A \otimes B^\top)\): computing over exact \(\mathbb{Q}[i]\), \(P_1 = \pi_u(X, Y)\) and \(P_2 = \pi_u(Y, X)\) satisfy \(P_1 \circ P_2 = (Z \otimes Z, -Z \otimes Z)\), so \(\bigl[\tfrac{1}{2}(\pi_u(Z, Z) + P_1 \circ P_2)\bigr]^2 = (I_4, 0)\), generating both central idempotents and all \(32\) dimensions from pure tensors without local tomography.
- **FC1 — Split octonionic \(\mathfrak{h}_3(\mathbb{O}_s)\):** Trace Gram matrix has indefinite inertia `(15, 12, 0)` (not Euclidean); the symmetrized left-multiplication matrix \(M^s_{E_{11}} = G_s [L^s_{E_{11}}]\) has indefinite inertia `(9, 8, 10)` even on a rank-1 projection \(E_{11}\); and \(N = E_{11} - E_{22} + F_{12}(e_4) \neq 0\) satisfies \(N^2 = 0, \mathrm{Tr}(N) = 0\), destroying spectral positivity in Step 1.
- **FC2 — Non-Jordan square gbit \(C_\square = \{(t, x, y) : t \ge \max(|x|, |y|)\}\):** Intrinsically non-self-dual under *every* inner product (Barker–Foran 1976: a 3-dim polyhedral cone with 4 extreme rays is never self-dual; witnessed in standard coordinates by `(1, 1, 1) ∈ C_□`, `<(1,1,1), (1,-1,-1)> = -1 < 0`), and \(C_\square \otimes_{\min} C_\square \subsetneq C_\square \otimes_{\max} C_\square\) is certified over exact \(\mathbb{Q}\) by the PR-box state \(P_{\mathrm{PR}}\) achieving CHSH correlation \(4 > 2\) (`<B_CHSH, P_PR> = -2 < 0`).

### 2.6 Machine verification ledger

`examples/src/classical-interface-selection.mjs` (`checkBGWAxiomAuditAndBoundaryWitnesses`, registered under `[W-0044]` in `examples/run.mjs`) verifies every claim above in 100% exact `BigInt` \(\mathbb{Q}\) arithmetic (0 floating-point steps):
- Preflight Fano match + `symInertiaQ` `1×1`, `2×2` hyperbolic, singular, and asymmetric regressions;
- Exact `52`-dim \(\mathfrak{f}_4 = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\) certified by all `52 × 27 = 1,404` exact matrix identities \([D, L_{B_a}] = L_{D(B_a)}\), `D(I_3) = 0`, and `Tr(D(B_a)) = 0`, plus Peirce domination on rational octonionic projections, Glennie `G_8 = (-2, 0, 2)` vs `0` on `\mathfrak{h}_3(\mathbb{H})`, and non-idempotent / non-derivation mutation controls;
- Classical `B = ℝ^3` control (`C_min = C_max`, Fundamental Identity, frame orthogonality);
- Exact `LDL^T` spectrahedral inertias (`(27,0,0)`, `(17,0,10)`, `(26,0,1)`, indefinite controls), exact product-state surjectivity on all 27 basis elements, `Tr_{27}(L_p - L_p^2) = 4`, minimal polynomial `L_p(L_p - 1/2)(L_p - 1) = 0`, and projection-patch mutation control;
- Exact pullback `\omega_\Psi` verified on all `27 × 4 = 108` basis pairs, `<W_ent, \omega_\Psi> = -1/6`, `72` product-state positivity evaluations, boundary mutation `W_bad = -1/2`, and Lüders boost dagger compatibility;
- Non-local-tomography controls (`dim 10 > 9` and `dim 32 > 16` over exact \(\mathbb{Q}[i]\)), FC1 split `\mathfrak{h}_3(\mathbb{O}_s)`, and FC2 square gbit PR-box (`CHSH = 4 > 2`).

---

## 3. Theorem 2: Continuous classical interfaces and selection vs. invariant averaging on \(S^6\) and \(\mathbb{O}\mathrm{P}^2\) (`OP-21` × `OP-22` × `OP-24`)

### 3.0 Question and verdict

`OP-21`'s third candidate (`W-0036`, card 4, inspired by [Alday et al., arXiv:2611.29622](https://arxiv.org/abs/2611.29622), integrating over pure spinors \(\mathrm{SO}(10)/\mathrm{U}(5)\)) asks whether **invariant averaging** over the homogeneous space of choices against the unique \(G\)-invariant probability measure can substitute for external symmetry breaking (`u ∈ S^6 = G_2/SU(3)` in `W-0026`/`W-0035`, `p ∈ OP^2 = F_4/Spin(9)` in `W-0040`/`W-0043`, or a Jordan frame `F = {e_1, e_2, e_3} ∈ F_4/Spin(8)` in `W-0037`/`W-0041`). Concurrently, `OP-24` asks how BGW's finite classical composite \(\mathfrak{h}_3(\mathbb{O}) \otimes \mathbb{R}^n\) extends to continuous classical parameter manifolds \(X = S^6\) and \(X = \mathbb{O}\mathrm{P}^2\).

**Verdict of Theorem 2 (Refutation of Invariant Averaging as a Substitute for Selection on `OP-21`/`OP-22`):**

| Target structure | Single selected datum (`x ∈ X`) | Invariant Haar / Weyl average (`∫_X dμ_G`) | Exact verdict |
|---|---|---|---|
| **Continuous classical interface** (`OP-24`) | Superselection fiber evaluation \(\mathrm{ev}_x : C(X, \mathfrak{h}_3(\mathbb{O})) \to \mathfrak{h}_3(\mathbb{O})\) (`C(X)` central, zero entanglement) | Integrating out \(x\) via \(\mu_G\) projects onto \(G\)-invariants only | Keeping \(X\) as a **classical context** preserves fiberwise selection; integrating \(X\) out destroys it. |
| **`W-0035` modular time** \(D_u(h) \in \mathfrak{tri}(\mathbb{O})\) | Reversible 1-parameter automorphism \(e^{t D_u(h)} \in \mathrm{Spin}(8) \subset F_4\) (oscillatory modular time) | \(\int_{S^6} D_u(h)\, d\mu_{G_2} = 0\); \(\frac{1}{6}\sum_{G \in S_3} \mathrm{Ad}_G(D_u(h)) = 0\) | **First-order modular time is annihilated identically.** |
| **Quadratic modular diffusion** \(D_u(h)^2\) | Skew-squared generator \(-2 Q(h)\) on \(\mathbb{C}_u\), \(-2 Q(h)\) on \(\mathbb{C}_u^\perp\) (equipartition) | \(\mathcal{L}_h = \int_{S^6} D_u(h)^2\, d\mu_{G_2} \preceq 0\); \(\overline{\mathcal{L}}_h = \mathrm{diag}(0^{(3)}, (-\frac{Q}{3})^{(3)}, (-\frac{Q}{7})^{(21)})\); \(\mathrm{Tr} = -4 Q(h)\) | **Survives at 2nd order** as pure **irreversible off-diagonal dephasing** (ratio \(7:3\)) — still conditioned on the selected frame \(\{e_i\}\). |
| **Lorentzian frame & boosts** (`W-0043` \(\mathfrak{so}(9,1)_k\)) | 10D Lorentzian Peirce block \(V_0(e_k) \cong \mathbb{R}^{1,9}\) + 45-dim \(\mathfrak{so}(9,1)_k\) | \(\int_{\mathbb{O}\mathrm{P}^2} p\, d\mu_{F_4} = \tfrac{1}{3} I_3\); \(\int L_{p - \frac{1}{3}I} = 0\); \(\bigcap_k \mathfrak{so}(9,1)_k = \mathfrak{so}(8)\) (`dim 28`, 0 boosts); \(\sum_k \mathfrak{so}(9,1)_k = \mathfrak{e}_{6(-26)}\) (`dim 78`) | **Lorentzian signature & boosts vanish under intersection** (compact \(\mathfrak{so}(8)\)) **and wash out under span** (\(\mathfrak{e}_{6(-26)}\)); only quadratic Casimir \(\int (L_{p-\frac{1}{3}I})^2 = \tfrac{2}{9}\Pi_{\mathbf{1}} + \tfrac{8}{117}\Pi_{\mathbf{26}}\) (`Tr = 2`) survives. |
| **Peirce decoherence & classical records** (`W-0037`/`W-0041` \(\Phi_{\mathcal{F}}\)) | Rank-3 **idempotent** projection \(\Phi_{\mathcal{F}}^2 = \Phi_{\mathcal{F}}\) (`ker dim 24`), stabilizing a repeatable classical 3-simplex \(\Delta_2\) | \(\overline{\Phi}^{F_4} = \Pi_{\mathbf{1}} + \tfrac{1}{13}\Pi_{\mathbf{26}}\) (full rank **27**, invertible, **not idempotent**, unique fixed point \(\rho_{\max} = \tfrac{1}{3} I_3\)) | **Entropy production survives** (strict majorization, e.g. purity \(\tfrac{7}{18} \to \tfrac{1015}{3042}\)), **but repeatable classical pointer records are erased completely.** |

**Why pure-spinor averaging (`W-0036`) works where Thread P averaging fails:** In pure-spinor superstring amplitudes, the target quantity is a **\(G\)-invariant scalar** (an S-matrix amplitude), analogous to the surviving Casimir invariants \(\mathrm{Tr}_{27}(D_u(h)^2) = -4 Q(h)\), \(\mathrm{Tr}_{27}((L_{p-\frac{1}{3}I})^2) = 2\), or the isotropic depolarizing ratio \(\lambda_d = \tfrac{2}{2 + 3d}\). By contrast, modular flow (`7 ⊗ V_std`), Lorentzian frame selection (`26`), and idempotent projective records (`rank 3`, nonlinear condition \(\Phi^2 = \Phi\)) live in **non-trivial irreps** or non-convex projection manifolds; invariant averaging therefore **cannot** substitute for symmetry breaking on `OP-21` or `OP-22`.

---

### 3.1 Continuous classical interfaces and homogeneous bundle geometry (`S^6`, `OP^2`, `F_4/Spin(8)`)

1. **Continuous extension of BGW's finite classical composite:** For any compact Hausdorff space \(X\), the JB-algebra \(C(X, \mathfrak{h}_3(\mathbb{O})) \cong C(X) \widehat{\otimes}_\varepsilon \mathfrak{h}_3(\mathbb{O})\) (Hanche-Olsen–Størmer, *Jordan Operator Algebras*, §3.1) extends BGW's finite classical composite \(\mathfrak{h}_3(\mathbb{O})^{\oplus n} = C(\{1,\dots,n\}, \mathfrak{h}_3(\mathbb{O}))\). Its center is \(Z(C(X, \mathfrak{h}_3(\mathbb{O}))) \cong C(X, \mathbb{R})\), its factor representations are point evaluations \(\mathrm{ev}_x\) (`x ∈ X`), and every state decomposes as a classical Radon probability measure \(\mu\) on \(X\) together with a measurable field of fiber states \(x \mapsto \rho(x) \in \Omega(\mathfrak{h}_3(\mathbb{O}))\) (zero entanglement between \(X\) and \(\mathfrak{h}_3(\mathbb{O})\)). Restricting to any finite \(N\)-point subset \(X_N \subset X\) (in particular, the exact rational \(t\)-designs constructed in §§3.2–3.4 below) yields a surjective Jordan homomorphism \(C(X, \mathfrak{h}_3(\mathbb{O})) \twoheadrightarrow \mathfrak{h}_3(\mathbb{O})^{\oplus N}\).

2. **Exact stabilizer and tangent-space contrast between \(S^6\) and \(\mathbb{O}\mathrm{P}^2\) (certified over exact \(\mathbb{Q}\)):**
   - **Cayley projective plane \(\mathbb{O}\mathrm{P}^2 = F_4/\mathrm{Spin}(9)\) (`dim 16`):** At \(e_3 \in \mathbb{O}\mathrm{P}^2\), \(\mathfrak{f}_4 = \mathfrak{so}(9)_3 \oplus \mathfrak{p}_{e_3}\) (`52 = 36 + 16`) is a **rank-1 compact symmetric space** with exact Cartan bracket \([\mathfrak{p}_{e_3}, \mathfrak{p}_{e_3}] = \mathfrak{so}(9)_3\) (`rank 36`) and isotropy-irreducible tangent action \([\mathfrak{so}(9)_3, \mathfrak{p}_{e_3}] = \mathfrak{p}_{e_3}\) (`rank 16`). On the Albert fiber, \(\mathrm{Spin}(9)_3\) decomposes \(\mathfrak{h}_3(\mathbb{O})\) into exact irreps
     \[
     \mathfrak{h}_3(\mathbb{O}) = \mathbf{1}_{e_3} \;\oplus\; \mathbf{1}_{I_3 - e_3} \;\oplus\; \mathbf{9}_{V_0(e_3)_0} \;\oplus\; \mathbf{16}_{V_{1/2}(e_3)} \qquad (27 = 1 + 1 + 9 + 16).
     \]
   - **Jordan frame flag manifold \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O})) = F_4/\mathrm{Spin}(8)\) (`dim 24`):** Fibers over \(\mathbb{O}\mathrm{P}^2\) via the symmetric-space celestial sphere \(S^8 = \mathrm{Spin}(9)/\mathrm{Spin}(8) \hookrightarrow F_4/\mathrm{Spin}(8) \twoheadrightarrow \mathbb{O}\mathrm{P}^2\) (`24 = 8 + 16`), with \(\mathfrak{so}(9)_3 = \mathfrak{tri}(\mathbb{O}) \oplus \mathfrak{q}_{S^8}\) (`36 = 28 + 8`) and \([\mathfrak{q}_{S^8}, \mathfrak{q}_{S^8}] \subseteq \mathfrak{tri}(\mathbb{O})\).
   - **Complex-direction sphere \(S^6 = G_2/\mathrm{SU}(3)\) (`dim 6`):** Inside \(\mathfrak{tri}(\mathbb{O}) \subset \mathfrak{f}_4\), the diagonal derivation subalgebra \(\mathfrak{g}_2 = \mathrm{Stab}_{\mathfrak{f}_4}(\mathfrak{h}_3(\mathbb{R}))\) (`dim 14`, acting identically on all three octonionic slots) splits at \(u = e_1 \in S^6\) as \(\mathfrak{g}_2 = \mathfrak{su}(3) \oplus \mathfrak{m}_{S^6}\) (`14 = 8 + 6`). Unlike \(\mathbb{O}\mathrm{P}^2\), \(S^6\) is **isotropy-irreducible (`[\mathfrak{su}(3), \mathfrak{m}_{S^6}] = \mathfrak{m}_{S^6}`) yet strictly non-symmetric (nearly Kähler)** with non-vanishing torsion \([\mathfrak{m}_{S^6}, \mathfrak{m}_{S^6}] \not\subseteq \mathfrak{su}(3)\). The almost-complex structure \(J_{e_1} = L_{e_1}|_{e_1^\perp}\) commutes with all 8 generators of \(\mathfrak{su}(3)\) and fails to commute with \(\mathfrak{m}_{S^6}\); on the fiber, \(\mathfrak{h}_3(\mathbb{O})^{\mathfrak{su}(3)} = \mathfrak{h}_3(\mathbb{C}_{e_1})\) (`dim 9`).

---

### 3.2 Exact \(G_2 \times S_3\) decomposition of \(\mathfrak{tri}(\mathbb{O})\) and averaging of `W-0035`'s modular flow

**Theorem 2A (Exact Linearity, \(G_2 \times S_3\) Decomposition, and Averaging of \(D_u(h)\)).** For any \(u \in S^6 \subset \mathrm{Im}\,\mathbb{O}\) and any modular log-spectrum \(h = (h_1, h_2, h_3)\) (`\bar{h} = \tfrac{1}{3}(h_1 + h_2 + h_3)`, \(\alpha = (h_2 - h_3, h_3 - h_1, h_1 - h_2)\), \(\beta_s = \bar{h} - h_s\)), the `W-0035` lifted modular derivation \(D_u(h) \in \mathfrak{tri}(\mathbb{O}) \subset \mathfrak{f}_4\) has the exact slotwise formula
\[
D_u(h)\Big|_{\text{slot } s}(x) = \beta_s\, u x + (\alpha_s - \beta_s)\bigl(\langle 1, x \rangle u - \langle u, x \rangle 1\bigr) \qquad (s = 1, 2, 3),
\]
which is **exact linear** in \(u \in \mathrm{Im}\,\mathbb{O}\) and in \(h \in \mathbb{R}^3 / \mathbb{R}(1,1,1)\). Consequently:

1. **Exact \(G_2 \times S_3\)-isomorphism:** The map \((u, h) \mapsto D_u(h)\) is \(G_2 \times S_3\)-equivariant (`[X, D_u(h)] = D_{X(u)}(h)` for all \(X \in \mathfrak{g}_2\); \(\mathrm{Ad}_G(D_u(h)) = D_u(G \cdot h)\) for all \(G \in S_3\)) and yields the exact Killing-orthogonal decomposition
   \[
   \mathfrak{tri}(\mathbb{O}) \;\cong\; \bigl(\mathfrak{g}_2 \otimes \mathbf{1}_{S_3}\bigr) \;\oplus\; \bigl(\mathrm{Im}\,\mathbb{O} \otimes V_{\mathrm{std}}(S_3)\bigr) \qquad (28 = 14 \cdot 1 + 7 \cdot 2).
   \]
2. **First-order annihilation:** Because \(\mathbf{7}^{G_2} = \{0\}\) and \(V_{\mathrm{std}}^{S_3} = \{0\}\) (and \(D_{-u}(h) = -D_u(h)\)), both the \(G_2\)-Haar average over \(S^6\) and the \(S_3\)-Weyl average vanish identically:
   \[
   \int_{S^6} D_u(h)\, d\mu_{G_2}(u) = 0, \qquad \frac{1}{6}\sum_{G \in S_3} \mathrm{Ad}_G\bigl(D_u(h)\bigr) = D_u(\bar{h}, \bar{h}, \bar{h}) = 0.
   \]
3. **Second-order quadratic Casimir & dissipative dephasing survivor:** Setting \(Q(h) := (h_1 - h_2)^2 + (h_2 - h_3)^2 + (h_3 - h_1)^2 = \sum \alpha_s^2 = 3\sum \beta_s^2\), the Hilbert–Schmidt norm is **independent of \(u \in S^6\) and \(S_3\)-invariant** with exact equipartition between \(\mathbb{C}_u\) (`2`-dim) and \(\mathbb{C}_u^\perp\) (`6`-dim):
   \[
   \mathrm{Tr}_{27}\bigl(D_u(h)^2\bigr) = -2\sum_{s=1}^3 \alpha_s^2 - 6\sum_{s=1}^3 \beta_s^2 = -2 Q(h) - 2 Q(h) = -4 Q(h).
   \]
   Because \(u \mapsto D_u(h)^2\) is homogeneous quadratic in \(u \in S^6\) and \(\int_{S^6} u_a u_b\, d\mu_{G_2}(u) = \tfrac{1}{7}\delta_{ab}\), the exact \(G_2\)-averaged second-order operator \(\mathcal{L}_h := \int_{S^6} D_u(h)^2\, d\mu_{G_2}(u) = \tfrac{1}{7}\sum_{a=1}^7 D_{e_a}(h)^2\) is **self-adjoint negative semidefinite** (`\preceq 0`) with exact diagonal eigenvalues \(0\) on \(\mathbb{R}^3\), \(-\alpha_s^2\) on \(\mathbb{R}\cdot 1_s\), and \(-\tfrac{\alpha_s^2 + 6\beta_s^2}{7}\) on \(\mathrm{Im}\,\mathbb{O}_s\). Averaging further over \(S_3\) gives
   \[
   \overline{\mathcal{L}}_h := \frac{1}{6}\sum_{G \in S_3} \mathrm{Ad}_G(\mathcal{L}_h)
   = \mathrm{diag}\!\left(0^{(3)},\; \Bigl(-\frac{1}{3} Q(h)\Bigr)^{(3)}_{\mathfrak{h}_3(\mathbb{R})_{\mathrm{off}}},\; \Bigl(-\frac{1}{7} Q(h)\Bigr)^{(21)}_{\mathrm{Im}\,\mathbb{O}^3}\right)
   \]
   (exact trace \(-Q(h) - 3 Q(h) = -4 Q(h)\); exact real-to-imaginary damping ratio \(7:3\)).

*Proof sketch.* Checking \(x = 1\), \(x = u\), and \(x \in \mathbb{C}_u^\perp\) directly confirms \(\beta_s u x + (\alpha_s - \beta_s)(\langle 1, x\rangle u - \langle u, x\rangle 1)\) equals \(\alpha_s L_u(x)\) on \(\mathbb{C}_u\) and \(\beta_s L_u(x)\) on \(\mathbb{C}_u^\perp\). Linearity in \(u\) and the Leibniz rule for \(X \in \mathrm{Der}(\mathbb{O}) = \mathfrak{g}_2\) give \([X, L_u] = L_{X(u)}\) and \([X, u \wedge 1] = X(u) \wedge 1\), hence \([X, D_u(h)] = D_{X(u)}(h)\). Since \(\dim \mathrm{Im}\,\mathbb{O} \otimes V_{\mathrm{std}} = 14\) and \(\mathfrak{g}_2\) (`14`) is non-isomorphic to \(\mathbf{7} \oplus \mathbf{7}\), the two spaces are Killing-orthogonal and exhaust \(\dim \mathfrak{tri}(\mathbb{O}) = 28\). The remaining formulas follow directly from \(\int_{S^6} u_a u_b\, d\mu = \tfrac{1}{7}\delta_{ab}\) and \(\sum \beta_s^2 = \tfrac{1}{3} Q(h)\). \(\square\)

---

### 3.3 Exact \(F_4\)-Haar averaging on \(\mathbb{O}\mathrm{P}^2\) and \(\mathcal{F} = F_4/\mathrm{Spin}(8)\), rational 2-designs, and Lorentzian frame duality

**Theorem 2B (Unconditional Schur Formula, Exact Rational 2-Design on \(\mathbb{O}\mathrm{P}^2(\mathbb{Q})\), Peirce Depolarization, and \(\mathfrak{so}(9,1)_k\) Duality).**

1. **Unconditional real-type irreducibility of \(\mathfrak{h}_3(\mathbb{O})_0\) (`26`):** Under \(\mathfrak{so}(9)_3 \subset \mathfrak{f}_4\), \(\ker(\mathfrak{so}(9)_3|_{\mathfrak{h}_3(\mathbb{O})_0}) = \mathbb{R}(e_3 - \tfrac{1}{3} I_3)\) is **1-dimensional**, and the \(\mathfrak{f}_4\)-cyclic span of \(v_0 := e_3 - \tfrac{1}{3} I_3\) has exact dimension **26**. Hence every \(M \in \mathrm{End}_{\mathfrak{f}_4}(\mathfrak{h}_3(\mathbb{O})_0)\) satisfies \(M(v_0) = \lambda v_0 \implies M = \lambda I_{26}\), proving \(\dim \mathrm{End}_{\mathfrak{f}_4}(\mathfrak{h}_3(\mathbb{O})) = 2\) (spanned by \(\Pi_{\mathbf{1}}(X) = \tfrac{1}{3}\mathrm{Tr}(X) I_3\) and \(\Pi_{\mathbf{26}} = I_{27} - \Pi_{\mathbf{1}}\)). Consequently, for **every** \(T \in \mathrm{End}(\mathfrak{h}_3(\mathbb{O}))\):
   \[
   \overline{T}^{F_4} := \int_{F_4} g\, T\, g^{-1}\, d\mu_{F_4}(g) = c_{\mathbf{1}}(T)\,\Pi_{\mathbf{1}} + c_{\mathbf{26}}(T)\,\Pi_{\mathbf{26}},
   \qquad c_{\mathbf{1}}(T) = \frac{\langle I_3, T(I_3)\rangle_{\mathrm{tr}}}{3},
   \qquad c_{\mathbf{26}}(T) = \frac{\mathrm{Tr}_{27}(T) - c_{\mathbf{1}}(T)}{26}.
   \]
2. **Exact 259-point weighted rational projective 2-design on \(\mathbb{O}\mathrm{P}^2(\mathbb{Q})\):** Take the **3** diagonal primitive idempotents \(\{e_1, e_2, e_3\}\) with total weight \(w_{\mathrm{diag}} = \tfrac{1}{13}\) (each \(\tfrac{1}{39}\)) together with the **256** balanced rational primitive idempotents
   \[
   p_*(x_0, x_1) := \frac{1}{3}\bigl(I_3 + F_{23}(x_0) + F_{31}(x_1) + F_{12}(\overline{x_0 x_1})\bigr) \qquad \bigl(x_0, x_1 \in \{\pm e_0, \dots, \pm e_7\}\bigr)
   \]
   with total weight \(w_{\mathrm{bal}} = \tfrac{12}{13}\) (each \(\tfrac{3}{832}\)). By alternativity of \(\mathbb{O}\), every \(p_*(x_0, x_1)\) satisfies \(p_*^2 = p_*\) and \(\mathrm{Tr}(p_*) = 1\) identically. Their weighted discrete averages match ALL FOUR exact \(F_4\)-Haar integrals identically:
   \[
   \int_{\mathbb{O}\mathrm{P}^2} p\, d\mu_{F_4}(p) = \frac{1}{3} I_3, \qquad
   \int_{\mathbb{O}\mathrm{P}^2} L_{p - \frac{1}{3} I_3}\, d\mu_{F_4}(p) = 0,
   \]
   \[
   \overline{\Phi}^{F_4} := \int_{F_4/\mathrm{Spin}(8)} \Phi_{\mathcal{F}}\, d\mu_{F_4}(\mathcal{F}) = 3 \int_{\mathbb{O}\mathrm{P}^2} |p\rangle\langle p|\, d\mu_{F_4}(p) = \Pi_{\mathbf{1}} + \frac{1}{13}\Pi_{\mathbf{26}},
   \]
   \[
   \int_{\mathbb{O}\mathrm{P}^2} \bigl(L_{p - \frac{1}{3} I_3}\bigr)^2\, d\mu_{F_4}(p) = \frac{2}{9}\Pi_{\mathbf{1}} + \frac{8}{117}\Pi_{\mathbf{26}} \qquad (\mathrm{Tr}_{27} = 2).
   \]
   Perturbing the weight ratio \(w_{\mathrm{diag}} : w_{\mathrm{bal}} = 1 : 12\) to uniform weights (`1/259` each) breaks \(\mathfrak{f}_4\)-invariance immediately.
3. **Destruction of repeatable classical records vs. survival of entropy production (`OP-22`):** A single selected Jordan frame \(\mathcal{F} = \{e_1, e_2, e_3\}\) defines the rank-3 **idempotent** Peirce projection \(\Phi_{\mathcal{F}} = \sum_{k=1}^3 |e_k\rangle\langle e_k|\) (`\Phi_{\mathcal{F}}^2 = \Phi_{\mathcal{F}}`, kernel dim 24), which stabilizes every diagonal classical record \(\rho_{\mathrm{diag}} = \mathrm{diag}(p_1, p_2, p_3)\) identically. By contrast, \(\overline{\Phi}^{F_4} = \Pi_{\mathbf{1}} + \tfrac{1}{13}\Pi_{\mathbf{26}}\) has full rank **27** (invertible), is **not idempotent** (`(\overline{\Phi}^{F_4})^2 = \Pi_{\mathbf{1}} + \tfrac{1}{169}\Pi_{\mathbf{26}}`), and has the **unique** trace-1 fixed point \(\rho_{\max} = \tfrac{1}{3} I_3\). On \(\rho_{\mathrm{diag}} = \mathrm{diag}(\tfrac{1}{2}, \tfrac{1}{3}, \tfrac{1}{6})\) (purity \(\tfrac{7}{18}\)), \(\Phi_{\mathcal{F}}(\rho_{\mathrm{diag}}) = \rho_{\mathrm{diag}}\), whereas \(\overline{\Phi}^{F_4}(\rho_{\mathrm{diag}}) = \mathrm{diag}(\tfrac{9}{26}, \tfrac{1}{3}, \tfrac{25}{78})\) strictly shrinks purity to \(\tfrac{1015}{3042} < \tfrac{7}{18}\) (strict majorization \(\implies\) higher entropy, zero repeatable record).
4. **Exact \(S_3\) intersection vs. span duality for `W-0043`'s three Lorentzian subalgebras \(\mathfrak{so}(9,1)_k\):** Each \(\mathfrak{so}(9,1)_k = \mathfrak{so}(9)_k \oplus \mathcal{B}_k\) (`\dim = 36 + 9 = 45`, \(\mathcal{B}_k = \{L_v : v \in V_0(e_k) \cap \mathfrak{h}_3(\mathbb{O})_0\}\)) satisfies:
   \[
   \mathfrak{so}(9,1)_i \cap \mathfrak{so}(9,1)_j = \bigcap_{k=1}^3 \mathfrak{so}(9,1)_k = \mathfrak{so}(8) \;\;(\dim 28,\;\text{ZERO boosts}),
   \qquad
   \sum_{k=1}^3 \mathfrak{so}(9,1)_k = \mathfrak{e}_{6(-26)} \;\;(\dim 78).
   \]
   Likewise \(\tfrac{1}{3}\sum_{k=1}^3 L_{e_k - \frac{1}{3} I_3} = 0\).

---

### 3.4 Unified load-tracking across \(\mathbb{K} \in \{\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\}\) and standing false controls

Across all four division algebras \(\mathbb{K}\) (`d = \dim_{\mathbb{R}} \mathbb{K} \in \{1, 2, 4, 8\}\), plus the classical limit \(d = 0\) for \(\mathbb{R}^3\)), the exact same \((3 + 4d^2)\)-point weighted rational projective 2-design (`w_{\mathrm{diag}} = \tfrac{2}{2 + 3d}`, `w_{\mathrm{bal}} = \tfrac{3d}{2 + 3d}`) and the exact same 2-line Schur proof on the \((2 + 3d)\)-dimensional traceless irrep \(\mathfrak{h}_3(\mathbb{K})_0\) yield:

| Algebra \(\mathfrak{h}_3(\mathbb{K})\) | \(d\) | \(\dim \mathfrak{h}_3(\mathbb{K})\) | \(\dim \mathrm{Der}\) | Rational 2-design points \(3 + 4d^2\) | Depolarizing ratio \(\lambda_d = \tfrac{2}{2 + 3d}\) |
|---|---|---|---|---|---|
| Classical \(\mathbb{R}^3\) (FC3) | \(0\) | \(3\) | \(0\) | \(3\) | \(1\) (\(\Phi = \mathrm{id}\), records intact) |
| \(\mathfrak{h}_3(\mathbb{R})\) | \(1\) | \(6\) | \(3\) (\(\mathfrak{so}(3)\)) | \(7\) | \(2/5\) |
| \(\mathfrak{h}_3(\mathbb{C})\) | \(2\) | \(9\) | \(8\) (\(\mathfrak{su}(3)\)) | \(19\) | \(1/4\) |
| \(\mathfrak{h}_3(\mathbb{H})\) (FC2) | \(4\) | \(15\) | \(21\) (\(\mathfrak{sp}(3)\)) | \(67\) | \(1/7\) |
| \(\mathfrak{h}_3(\mathbb{O})\) | \(8\) | \(27\) | \(52\) (\(\mathfrak{f}_4\)) | \(259\) | \(1/13\) |

**Standing false controls for Theorem 2:**
- **FC1 — Split octonions \(\mathbb{O}_s\):** Non-compact \(G_{2(2)}\) and \(F_{4(4)}\) have infinite Haar volume (no invariant probability measure), and \(\mathrm{Im}\,\mathbb{O}_s\) splits into three norm orbits: spacelike \(u_{\mathrm{space}} = e_1\) (`N_s = +1, u^2 = -1`), timelike \(u_{\mathrm{time}} = e_4\) (`N_s = -1, u^2 = +1`, split-complex rather than complex), and null \(u_{\mathrm{null}} = e_1 + e_5\) (`N_s = 0, u^2 = 0`, nilpotent \(L_u\)).
- **FC2 — Quaternionic \(\mathfrak{h}_3(\mathbb{H})\):** Fixing \(u = e_1 \in S^2\) gives abelian \(\mathrm{Stab}_{\mathfrak{tri}(\mathbb{H})}(\mathbb{C}_{e_1}) \cong \mathfrak{u}(1)^3\) (`dim 3`) with a **1-dim free kernel** on \(j \cdot \mathbb{C}_{e_1}\) (unlike \(\mathbb{O}\)'s unique lift with center dim 2), and \(\mathfrak{h}_3(\mathbb{H})\) admits non-classical BGW composites (Theorem 1).
- **FC3 — Classical \(\mathbb{R}^3\) (`d = 0`):** \(\mathrm{Der}(\mathbb{R}^3) = 0\), \(\Phi = I_3\) (`\lambda_0 = 1`), and the discrete \(S_3\) permutation average equals \(\tfrac{1}{3} J_3\) (annihilating \(e_1 - e_2\)).

### 3.5 Machine verification ledger for Theorem 2

`examples/src/classical-interface-selection.mjs` (`checkSelectionVsInvariantAveraging`, registered as Theorem 2 under `[W-0044]` in `examples/run.mjs`) verifies Parts A–E in 100% exact `BigInt` \(\mathbb{Q}\) arithmetic (`1.5 s`):
- Part A: `so(9)_k` (`36`), `p_{e3}` (`16`), `[p, p] = so(9)_3` (`rank 36`), `[so(9)_3, p] = p` (`rank 16`), `S^8` fiber `q_{S^8}` (`8`, `[q, q] ⊂ tri(O)`), Peirce fiber split `27 = 1 + 1 + 9 + 16`; diagonal `g_2` (`14`), `su(3)` (`8`), `m_{S^6}` (`6`), non-symmetric torsion `[m, m] ⊄ su(3)`, `J_{e1}` commutant, and `h_3(O)^{su(3)} = h_3(C_{e1})` (`dim 9`).
- Part B: All 6 `S_3` Jordan autos certified; `D_u(h) ∈ tri(O)` certified on `e_1..e_7` + rational `u_gen = (1/3)(2e_1+2e_2+e_3)`; exact `28 = 14 + 14` Killing-orthogonal split `tri(O) = g_2 ⊕ (Im O ⊗ V_std)` + all `98` exact `[X, D_u(h)] = D_{X(u)}(h)` identities; first-order zero on both the 14-point axial and independent 56-point non-axial `S^6(Q)` designs + `S_3`; exact `Tr(D_u(h)^2) = -4 Q(h) = -504`, exact diagonal `L_h`, and `Lbar_h` eigenvalues `(0, -42, -18)` (ratio `7:3`).
- Part C: Unconditional Schur check (`dim ker(so(9)_3|_{26}) = 1`, `f_4`-cyclic rank `26`); all `259` rational primitive idempotents certified (`p^2 = p, Tr = 1`) matching all four `F_4`-Haar integrals identically + commuting with all `52` generators of `f_4`; uniform-weight mutation rejected; classical-record purity contrast (`7/18 -> 1015/3042`); `S_3` duality `dim(so(9,1)_i ∩ so(9,1)_j) = 28` (`tri(O)`) and `dim(∑ so(9,1)_k) = 78` (`e_{6(-26)}`).
- Part D: Exact Schur + `(3 + 4d^2)`-point rational 2-designs across `R, C, H, O` (`7, 19, 67, 259`; `lambda_d = 2/5, 1/4, 1/7, 1/13`).
- Part E: FC1 split `O_s` 3 orbits (`u_space^2 = -1, u_time^2 = +1, u_null^2 = 0`), FC2 `h_3(H)` 1-dim free kernel, FC3 classical `R^3` (`Der = 0, lambda_0 = 1, S_3` average `= (1/3) J_3`).

---

## 4. Theorem 3: Exact observable-algebra and stabilizer boundary for \(G_2 \to \mathrm{SU}(3)_c\) and \(F_4 \to (\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3\) (`OP-24` × `W-0026` × `W-0035` × `W-0042` × `W-0043`)

### 4.0 Question and verdict

`OP-24` and `W-0026` ask what fixing a complex direction \(u \in S^6 \subset \mathrm{Im}\,\mathbb{O}\) (and, jointly, a Peirce idempotent \(e_1 \in \mathbb{O}\mathrm{P}^2\) from `W-0043`) actually forces at the level of **observable algebras, superselection sectors, commutants, and gauge symmetries** — and where genuine Jordan/Lie-algebra theorems stop and Standard Model numerology begins.

**Verdict of Theorem 3 (Exact Algebraic Gains vs. Exact Obstructions):**

1. **Closing `W-0026` from the Fano table:** Diagonalizing explicit exact-\(\mathbb{Q}\) Cartan generators \(H_1, H_2 \in \mathfrak{su}(3)_c = \mathrm{Stab}_{\mathfrak{g}_2}(e_1)\) directly from Pistol's octonion table certifies \(\mathrm{Im}\,\mathbb{O} \otimes \mathbb{C} = \mathbf{1} \oplus \mathbf{3} \oplus \overline{\mathbf{3}}\) (`7 = 1 + 3 + 3`) and \(\mathfrak{g}_2 \otimes \mathbb{C} = \mathfrak{t}_c \oplus \mathbf{6}_{\mathrm{long}} \oplus \mathbf{6}_{\mathrm{short}}\) (`|\alpha_{\mathrm{long}}|^2 / |\alpha_{\mathrm{short}}|^2 = 3`). The missing \(\mathrm{U}(1)\) diagonal rotation \(J_{\mathrm{diag}}\) fails the octonionic Leibniz rule on \(e_2 e_4 = e_6\) with exact cubic determinant defect \(3 e_7 \neq 0\), explaining algebraically why the stabilizer is \(\mathrm{SU}(3)_c\) rather than \(\mathrm{U}(3)\).
2. **Exact `W-0035` × `W-0042` unification:** Inside \(\mathfrak{f}_4\), \(\mathfrak{su}(3)_c\) and \(\mathfrak{su}(3)_{\mathrm{ew}}\) are exact mutual centralizers (`dim 8` each, zero center, no extra \(\mathfrak{u}(1)\)), giving the Borel–de Siebenthal maximal subgroup \((\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3 \subset F_4\). Intersecting with the frame stabilizer \(\mathfrak{tri}(\mathbb{O}) = \mathfrak{so}(8)\) proves that **the 2-dimensional Cartan subalgebra \(\mathfrak{t}_{\mathrm{ew}} = \mathfrak{su}(3)_{\mathrm{ew}} \cap \mathfrak{tri}(\mathbb{O})\) coincides identically with `W-0035`'s lifted modular-flow space \(\mathrm{span}\{D_{e_1}(h)\}\)** — explaining `W-0035`'s triality frequency law (`\alpha_s = h_j - h_l` vs. `\beta_s = \bar{h} - h_s`) as the root vs. fundamental weight relation of \(\mathfrak{su}(3)_{\mathrm{ew}}\) on \(\mathbf{(1, 8)} \oplus \mathbf{(3, 3)}\).
3. **The sharp Standard Model boundary (two mutually incompatible physical readings of the same exact 12-dim intersection):** Note that the full stabilizer \(\mathrm{Stab}_{F_4}(\mathfrak{h}_3(\mathbb{C}_u)) = \bigl((\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3\bigr) \rtimes \mathbb{Z}_2\) is **disconnected** (the outer \(\mathbb{Z}_2\) is complex conjugation \(c \in G_2\) swapping \(u \leftrightarrow -u\); [Baez–Schwahn 2026](https://arxiv.org/pdf/2606.15235) Thm. 1 & §3). Intersecting its **identity component** \(\mathrm{Stab}_{F_4}(\mathfrak{h}_3(\mathbb{C}_u))_0 = (\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3\) (`dim 16`) with \(\mathrm{Stab}_{F_4}(e_1) = \mathrm{Spin}(9)_1\) (`dim 36`) — equivalently, stabilizing the oriented nested quantum pair \(\mathfrak{h}_2(\mathbb{C}_u) \subset \mathfrak{h}_3(\mathbb{C}_u) \subset \mathfrak{h}_3(\mathbb{O})\) ([Todorov–Drenska 2018](https://arxiv.org/pdf/1805.06739); [Todorov–Dubois-Violette 2018](https://arxiv.org/abs/1806.09450); [Baez–Schwahn 2026](https://arxiv.org/pdf/2606.15235), building on the \(\mathfrak{h}_3(\mathbb{C}) \subset \mathfrak{h}_3(\mathbb{O})\) setting of [Dubois-Violette 2016](https://arxiv.org/html/1604.01247v2)) — produces the **exact** Standard Model gauge group \(G_{\mathrm{SM}} = (\mathrm{SU}(3)_c \times \mathrm{SU}(2)_{\mathrm{ew}} \times \mathrm{U}(1)_Y)/\mathbb{Z}_6\) (`dim 12`) with exact hypercharges \((0, \pm\tfrac{1}{3}, \pm\tfrac{1}{2}, \pm\tfrac{1}{6})\) (the full disconnected intersection carries the additional \(\rtimes \mathbb{Z}_2\) conjugation). **However, inside the single real Albert algebra \(\mathfrak{h}_3(\mathbb{O})\) with structure group \(E_{6(-26)}\), two readings collide:**

| Property | Reading 1: Internal-only SM gauge ([Dubois-Violette 2016](https://arxiv.org/html/1604.01247v2), [Todorov–Drenska 2018](https://arxiv.org/pdf/1805.06739)) | Reading 2: Spacetime-unified (`W-0040`/`W-0043`, \(V_0(e_1) \cong \mathbb{R}^{1,9}\)) |
|---|---|---|
| Role of \(\mathfrak{su}(2)_{\mathrm{ew}}\) | Treated as internal weak isospin \(\mathrm{SU}(2)_L\) (4D spacetime added externally) | **Forced to be 4D spatial spin** \(\mathrm{SO}(3) \subset \mathrm{SO}_0(3, 1) \cong \mathrm{SL}(2, \mathbb{C})/\mathbb{Z}_2\) acting on \(\mathfrak{h}_2(\mathbb{C}_u) \cong \mathbb{R}^{1,3}\) |
| Commutant of 4D Lorentz \(\mathfrak{so}(3, 1)_1\) | External (not inside \(\mathfrak{e}_{6(-26)}\)) | \(\mathrm{Cent}_{\mathfrak{so}(9,1)_1}(\mathfrak{so}(3,1)_1) = \mathfrak{su}(4)\) (`dim 15`, Pati–Salam); \(\mathrm{Cent}_{\mathfrak{e}_{6(-26)}}(\mathfrak{so}(3,1)_1) = \mathfrak{su}(4) \oplus \mathfrak{so}(1,1)\) (`dim 16`) — **ZERO internal \(\mathfrak{su}(2)_L\)**; fixing \(u \in S^6\) leaves unbroken \(\mathfrak{su}(3)_c \oplus \mathfrak{u}(1)_Y\) (`dim 9`) |
| Fermion sector \(V_{1/2}(e_1)\) (`16` real dims) | **Strictly non-chiral / vector-like:** \((\mathbf{3}, \mathbf{2})_{+1/6} \oplus (\overline{\mathbf{3}}, \mathbf{2})_{-1/6} \oplus (\mathbf{1}, \mathbf{2})_{-1/2} \oplus (\mathbf{1}, \mathbf{2})_{+1/2}\); **zero** \(\mathrm{SU}(2)\)-singlets (`u_R, d_R, e_R, \nu_R` absent), no \(|Y| = \tfrac{2}{3}\) or \(|Y| = 1\) anywhere in \(\mathfrak{h}_3(\mathbb{O})\) | **Genuinely 4D-chiral:** one 4D Weyl spinor in Pati–Salam \(\mathbf{4} = \mathbf{3}_{+1/6} \oplus \mathbf{1}_{-1/2}\) (`Y = \tfrac{1}{2}(B - L)`) plus CPT conjugate — **half** a generation (single weak-isospin component) |
| Vector sector \(V_0(e_1)\) (`10` real dims) | Mixes real \(\mathrm{SU}(2)\) triplet \((\mathbf{1}, \mathbf{3})_0\) (not a complex Higgs doublet) with color triplet \((\mathbf{3}, \mathbf{1})_{-1/3} \oplus (\overline{\mathbf{3}}, \mathbf{1})_{+1/3}\) | Splits cleanly into **4D Minkowski spacetime** \(\mathfrak{h}_2(\mathbb{C}_u) \cong \mathbb{R}^{1,3}\) (`Y = 0`) + 6 compact internal directions \(\mathbb{C}_u^\perp \cong \mathbb{R}^6\) (`Y = \pm\tfrac{1}{3}`) |

---

### 4.1 Exact \(G_2 \to \mathrm{SU}(3)_c\) Cartan decomposition, cubic obstruction, and \(W(G_2) = D_6\) shadow

Fix \(u = e_1 \in S^6\). In Pistol's Fano table (`[1,2,3], [1,4,5], [1,7,6], [2,4,6], [2,5,7], [3,4,7], [3,6,5]`), left multiplication \(J_{e_1} = L_{e_1}|_{e_1^\perp}\) pairs \(\mathbb{C}_{e_1}^\perp\) into three oriented complex planes \(P_1 = (e_2, e_3)\), \(P_2 = (e_4, e_5)\), \(P_3 = (e_7, e_6)\).

1. **Exact Cartan basis & cubic determinant obstruction:** Defining the octonionic Leibniz defect \(\delta_D(a, b) := D(a)b + aD(b) - D(ab)\), a plane rotation \(D(\theta_1, \theta_2, \theta_3)\) sending \(e_2 \mapsto \theta_1 e_3\), \(e_4 \mapsto \theta_2 e_5\), \(e_7 \mapsto \theta_3 e_6\) satisfies \(\delta_D(e_2, e_4) = 0\) on \(e_2 e_4 = e_6\) iff \((\theta_1 + \theta_2) e_7 = -\theta_3 e_7\), i.e., \(\theta_1 + \theta_2 + \theta_3 = 0\). Hence \(H_1 = D(1, -1, 0)\) and \(H_2 = D(0, 1, -1)\) form a commuting Cartan basis of \(\mathfrak{su}(3)_c \subset \mathfrak{g}_2\), while the diagonal \(\mathrm{U}(1)\) rotation \(J_{\mathrm{diag}} = D(1, 1, 1)\) fails Leibniz on \(e_2 e_4 = e_6\) with exact cubic defect \(\delta_{J_{\mathrm{diag}}}(e_2, e_4) = 3 e_7 \neq 0\).
2. **Exact weight & root spectra over \(\mathbb{Q}[i]\):**
   - On \(\mathrm{Im}\,\mathbb{O} \otimes \mathbb{C}\): zero weight \(e_1\) (`dim 1`), \(\mathbf{3}\) weights \((+i, 0), (-i, +i), (0, -i)\) summing to \((0, 0)\), and \(\overline{\mathbf{3}}\) negatives — directly machine-verifying `W-0026`'s `7 = 1 + 3 + 3̄` from the octonion table.
   - On \(\mathfrak{g}_2 \otimes \mathbb{C}\): `2` Cartan generators, `6` long roots \(\pm(2i, -i), \pm(-i, 2i), \pm(i, i)\) lying strictly inside \(\mathfrak{su}(3)_c \otimes \mathbb{C}\), and `6` short roots inside \(\mathfrak{m}_{S^6} \otimes \mathbb{C}\) matching the 6 non-zero weights of \(\mathrm{Im}\,\mathbb{O} \otimes \mathbb{C}\) identically, with exact Killing squared-length ratio \(|\alpha_{\mathrm{long}}|^2 / |\alpha_{\mathrm{short}}|^2 = 3\).
3. **Weyl-group shadow (`W-0026` boundary):** The diagonal sign map \(c = \mathrm{diag}(+1, -1, +1, -1, +1, -1, +1, -1)\) on \(\mathbb{O}\) preserves all 64 octonion products (`c ∈ G_2`), satisfies \(c H_a c^{-1} = -H_a\) (representing the central Weyl involution \(-1 \in W(G_2) = D_6\), swapping \(e_1 \leftrightarrow -e_1\) and \(\mathbf{3} \leftrightarrow \overline{\mathbf{3}}\)), and induces complex conjugation on \(\mathfrak{h}_3(\mathbb{C}_{e_1})\); together with the certified order-3 permutation \(p \in \mathrm{SU}(3)_c\) (`P_1 \to P_2 \to P_3 \to P_1`), it generates the discrete classical orientation context \(X_2 = \{+e_1, -e_1\} \subset S^6\), while confirming honestly that \(W(G_2)\) is a torus automorphism group rather than a BGW tensor factor.

---

### 4.2 Exact \(F_4 \to (\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3\), `W-0035` unification, and commutant algebra

1. **Mutual centralizers & `W-0035` Unification Theorem:** Over exact \(\mathbb{Q}\), \(\mathrm{Stab}_{\mathfrak{f}_4}(\mathfrak{h}_3(\mathbb{C}_{e_1}))\) (`dim 16`, compact inertia `(0, 16)`, derived dim `16`) decomposes as \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}\) with exact mutual centralizers inside all of \(\mathfrak{f}_4\):
   \[
   \mathrm{Cent}_{\mathfrak{f}_4}(\mathfrak{su}(3)_c) = \mathfrak{su}(3)_{\mathrm{ew}} \;\;(\dim 8), \qquad
   \mathrm{Cent}_{\mathfrak{f}_4}(\mathfrak{su}(3)_{\mathrm{ew}}) = \mathfrak{su}(3)_c \;\;(\dim 8).
   \]
   Intersecting with \(\mathfrak{tri}(\mathbb{O}) = \mathrm{Stab}_{\mathfrak{f}_4}(\{e_1, e_2, e_3\})\) (`dim 28`) gives
   \[
   \bigl(\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}\bigr) \cap \mathfrak{tri}(\mathbb{O}) = \mathfrak{su}(3)_c \oplus \mathfrak{t}_{\mathrm{ew}} \;\;(\dim 10),
   \qquad \mathfrak{t}_{\mathrm{ew}} = \mathrm{span}_{\mathbb{R}}\bigl\{D_{e_1}(h) : h \in \mathbb{R}^3/\mathbb{R}(1,1,1)\bigr\} \;\;(\dim 2).
   \]
   Choosing \(E_1 = D_{e_1}(-1, 1, 0)\) and \(E_2 = D_{e_1}(0, -1, 1)\) yields a 4-dimensional maximal torus \(\mathfrak{t}_c \oplus \mathfrak{t}_{\mathrm{ew}} = \mathrm{span}\{H_1, H_2, E_1, E_2\}\) of \(\mathfrak{f}_4\).
2. **Exact 4-Cartan weights & \(\mathbb{Z}_3\) global quotient:** Simultaneous diagonalization over exact \(\mathbb{Q}[i]\) certifies:
   \[
   \mathfrak{h}_3(\mathbb{O}) \otimes \mathbb{C} = (\mathbf{1}, \mathbf{1}) \oplus (\mathbf{1}, \mathbf{8}) \oplus (\mathbf{3}, \mathbf{3}) \oplus (\overline{\mathbf{3}}, \overline{\mathbf{3}}) \qquad (1 + 8 + 9 + 9 = 27),
   \]
   \[
   \mathfrak{f}_4 \otimes \mathbb{C} = (\mathbf{8}, \mathbf{1}) \oplus (\mathbf{1}, \mathbf{8}) \oplus (\mathbf{3}, \overline{\mathbf{6}}) \oplus (\overline{\mathbf{3}}, \mathbf{6}) \qquad (8 + 8 + 18 + 18 = 52),
   \]
   with zero weight multiplicity on the wrong pairings \((\mathbf{3}, \overline{\mathbf{3}})\) in `27` and \((\mathbf{3}, \mathbf{6})\) in `52`. Every weight \((w_c, w_{\mathrm{ew}})\) of both `27` and `52` satisfies the exact triality congruence \(t(w_c) - t(w_{\mathrm{ew}}) \equiv 0 \pmod{3}\) (`t(a, b) := a + 2b \bmod 3`), proving the diagonal center \(\mathbb{Z}_3 = \{(\omega^k, \omega^{-k})\}\) acts trivially on both \(\mathfrak{h}_3(\mathbb{O})\) and \(\mathfrak{f}_4\).
3. **Exact commutant & lifted \(\mathrm{U}(1)\) derivation obstruction:** Unconditional exact-\(\mathbb{Q}\) Schur verification (`dim End_{su(3)_ew}(8) = 1` directly on `64` variables; `dim ker((su(2)_c ⊕ su(2)_ew)|_{18}) = 2` with cyclic span `18`) proves
   \[
   \mathrm{End}_{\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}}\bigl(\mathfrak{h}_3(\mathbb{O})\bigr) \;\cong\; \mathbb{R} \oplus \mathbb{R} \oplus \mathbb{C} \qquad (\dim = 1 + 1 + 2 = 4).
   \]
   The fourth commutant generator \(J_{\mathrm{col}}\) (`J_{e_1}` on \(\mathfrak{h}_3(\mathbb{C}_{e_1})^\perp\), `0` on \(\mathfrak{h}_3(\mathbb{C}_{e_1})\)) commutes with all 16 generators of \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}\), **yet fails the Jordan Leibniz rule** \(\delta_D(A, B) := D(A) \circ B + A \circ D(B) - D(A \circ B)\) on \(F_{23}(e_2) \circ F_{31}(e_4) = -\tfrac{1}{2} F_{12}(e_6)\) with exact defect \(\delta_{J_{\mathrm{col}}}(F_{23}(e_2), F_{31}(e_4)) = -\tfrac{3}{2} F_{12}(e_7) \neq 0\).

---

### 4.3 Exact Standard Model intersection, \(\mathbb{Z}_6\) quotient, and 4D-Lorentz vs. internal-\(\mathrm{SU}(2)_L\) obstruction

1. **Exact `12`-dim intersection & \(\mathbb{Z}_6\) quotient:** Intersecting \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}\) with \(\mathfrak{so}(9)_1 = \mathrm{Stab}_{\mathfrak{f}_4}(e_1)\) (`dim 36`) gives \(\mathfrak{g}_{12} = \mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_{\mathrm{ew}} \oplus \mathfrak{u}(1)_Y\) (`dim 12`, compact `(0, 12)`, derived `11`, center `1`), with canonical hypercharge \(Y_6 = \tfrac{1}{6} D_{e_1}(2, -1, -1) \in \mathfrak{t}_{\mathrm{ew}}\) and \(T_{3,\mathrm{ew}} = \tfrac{1}{2} D_{e_1}(0, -1, 1)\). Across all 27 weight vectors under \((H_1, H_2, T_{3,\mathrm{ew}}, Y_6)\), the phase \(\tfrac{1}{3} t(w_c) + T_{3,\mathrm{ew}} + Y_6 \in \mathbb{Z}\) is an exact integer (while dropping either \(\tfrac{1}{3} t(w_c)\) or \(T_{3,\mathrm{ew}}\) fails integrality on \((\mathbf{3}, \mathbf{2})_{+1/6}\)), certifying the exact effective group \((\mathrm{SU}(3)_c \times \mathrm{SU}(2)_{\mathrm{ew}} \times \mathrm{U}(1)_Y)/\mathbb{Z}_6\).
2. **Sharp Reading 1 vs. Reading 2 boundary:**
   - **Under Reading 1 (internal-only):** Every state in \(V_{1/2}(e_1)\) (`16` real dims) satisfies \(T_{3,\mathrm{ew}}^2 = -\tfrac{1}{4} I_{16}\) (all \(\mathrm{SU}(2)_{\mathrm{ew}}\)-doublets, **zero** right-handed singlets `u_R, d_R, e_R, \nu_R`), every weight appears in conjugate pairs (`(\pm\tfrac{1}{6}), (\pm\tfrac{1}{2})`), and no state in \(\mathfrak{h}_3(\mathbb{O})\) carries \(|Y| = \tfrac{2}{3}\) or \(|Y| = 1\).
   - **Under Reading 2 (spacetime-unified):** Adjoining the 3 traceless boosts \(\mathcal{B}_{3,1} = L_{\mathfrak{h}_2(\mathbb{C}_{e_1})_0}\) on \(V_0(e_1)^{\mathfrak{su}(3)_c} = \mathfrak{h}_2(\mathbb{C}_{e_1}) \cong \mathbb{R}^{1,3}\) closes the 6-dim 4D Lorentz algebra \(\mathfrak{so}(3, 1)_1 = \mathfrak{su}(2)_{\mathrm{ew}} \oplus \mathcal{B}_{3,1}\) (inertia `(3, 3)`, \([\mathfrak{su}(2)_{\mathrm{ew}}, \mathcal{B}_{3,1}] = \mathcal{B}_{3,1}\), \([\mathcal{B}_{3,1}, \mathcal{B}_{3,1}] = \mathfrak{su}(2)_{\mathrm{ew}}\)). Thus \(\mathfrak{su}(2)_{\mathrm{ew}}\) **IS** 4D spatial spin, and exact centralizers certify:
     \[
     \mathrm{Cent}_{\mathfrak{so}(9,1)_1}\bigl(\mathfrak{so}(3,1)_1\bigr) = \mathfrak{su}(4) \;\;(\dim 15,\;(0,15)), \qquad
     \mathrm{Cent}_{\mathfrak{e}_{6(-26)}}\bigl(\mathfrak{so}(3,1)_1\bigr) = \mathfrak{su}(4) \oplus \mathfrak{so}(1,1) \;\;(\dim 16,\;(1,15)),
     \]
     \[
     \mathrm{Cent}_{\mathfrak{so}(9,1)_1}\bigl(\mathfrak{su}(3)_c\bigr) = \mathfrak{so}(3,1)_1 \oplus \mathfrak{u}(1)_Y \;\;(\dim 7,\;(3,4)),
     \]
     leaving **no internal \(\mathfrak{su}(2)_L\) anywhere in \(\mathfrak{e}_{6(-26)}\)** and isolating unbroken \(\mathrm{U}(3) = (\mathrm{SU}(3)_c \times \mathrm{U}(1)_Y)/\mathbb{Z}_3\) (`dim 9`) as the exact \(u\)-preserving (`F_4`-compact) 4D-Lorentz-commuting internal symmetry. Simultaneous \((R_z = T_{3,\mathrm{ew}},\, K_z = L_{e_2 - e_3},\, Y_6)\) weight diagonalization on \(V_{1/2}(e_1)_{\mathbb{C}} = F_{31,\mathbb{C}} \oplus F_{12,\mathbb{C}}\) directly certifies the exact 4D Weyl chiral pairing \(\mathbf{2}_L \otimes (\mathbf{3}_{+1/6} \oplus \mathbf{1}_{-1/2}) \oplus \mathbf{2}_R \otimes (\overline{\mathbf{3}}_{-1/6} \oplus \mathbf{1}_{+1/2})\) (`R_z \cdot K_z = -\tfrac{1}{4}` vs. `+\tfrac{1}{4}`).

---

### 4.4 Exact observable-algebra superselection lattice and standing false controls (`FC1`–`FC3`)

Every stabilizer \(\mathfrak{g} \subset \mathfrak{f}_4\) defines a Jordan-closed fixed-point observable subalgebra \(\mathfrak{h}_3(\mathbb{O})^{\mathfrak{g}}\) certified over exact \(\mathbb{Q}\):

| Stabilizer \(\mathfrak{g} \subset \mathfrak{f}_4\) | \(\dim \mathfrak{g}\) | Fixed-point observable algebra \(\mathfrak{h}_3(\mathbb{O})^{\mathfrak{g}}\) | \(\dim\) | Jordan center \(\dim\) | Structure |
|---|---:|---|---:|---:|---|
| \(\mathfrak{f}_4\) | 52 | \(\mathbb{R} I_3\) | 1 | 1 | Trivial scalar |
| \(\mathfrak{su}(3)_c \oplus \mathfrak{su}(3)_{\mathrm{ew}}\) | 16 | \(\mathbb{R} I_3\) | 1 | 1 | Trivial scalar |
| \(\mathfrak{so}(9)_1\) | 36 | \(\mathbb{R} e_1 \oplus \mathbb{R}(e_2 + e_3) \cong \mathbb{R}^2\) | 2 | 2 | Classical bit |
| \(\mathfrak{g}_{12} = \mathfrak{su}(3)_c \oplus \mathfrak{su}(2)_{\mathrm{ew}} \oplus \mathfrak{u}(1)_Y\) | 12 | \(\mathbb{R} e_1 \oplus \mathbb{R}(e_2 + e_3) \cong \mathbb{R}^2\) | 2 | 2 | Classical bit |
| \(\mathfrak{so}(8) = \mathfrak{tri}(\mathbb{O})\) | 28 | \(\mathrm{span}\{e_1, e_2, e_3\} \cong \mathbb{R}^3\) | 3 | 3 | Classical Peirce 3-simplex |
| \(\mathfrak{su}(3)_c \oplus \mathfrak{t}_{\mathrm{ew}}\) | 10 | \(\mathrm{span}\{e_1, e_2, e_3\} \cong \mathbb{R}^3\) | 3 | 3 | Classical Peirce 3-simplex |
| \(\mathfrak{u}(3) = \mathfrak{su}(3)_c \oplus \mathfrak{u}(1)_Y\) | 9 | \(\mathbb{R} e_1 \oplus \mathfrak{h}_2(\mathbb{C}_{e_1})\) | 5 | **2** | **Classical-quantum superselection sum** (bit \(\oplus\) qubit/4D Minkowski) |
| \(\mathfrak{g}_2\) | 14 | \(\mathfrak{h}_3(\mathbb{R})\) | 6 | 1 | Special real qutrit |
| \(\mathfrak{su}(3)_c\) | 8 | \(\mathfrak{h}_3(\mathbb{C}_{e_1})\) | 9 | 1 | **Special complex qutrit** (Jordan op-commutant in \(\mathfrak{h}_3(\mathbb{O})\) is \(\mathbb{R} I_3\), dim 1) |

**Standing false controls for Theorem 3:**
- **FC1 — Split \(\mathfrak{h}_3(\mathbb{O}_s)\) (`eps = +1`):** Certified Leibniz derivations \(\mathfrak{f}_{4(4)}\) (`dim 52`, inertia `(28, 24)`) and \(\mathfrak{g}_{2(2)}\) (`dim 14`, `(8, 6)`). Fixing spacelike \(e_1\) (`e_1^2 = -1`) yields **non-compact color** \(\mathrm{Stab}_{\mathfrak{g}_{2(2)}}(e_1) = \mathfrak{su}(2, 1)\) (`(4, 4)`) and \(\mathrm{Stab}_{\mathfrak{f}_{4(4)}}(\mathfrak{h}_3(\mathbb{C}_{e_1})) = \mathfrak{su}(2, 1) \oplus \mathfrak{su}(3)\) (`(4, 12)`). Fixing timelike \(e_4\) (`e_4^2 = +1`, split-complex \(\mathbb{C}_s\)) yields \(\mathrm{Stab}_{\mathfrak{g}_{2(2)}}(e_4) = \mathfrak{sl}(3, \mathbb{R})\) (`(5, 3)`) and \(\mathrm{Stab}_{\mathfrak{f}_{4(4)}}(\mathfrak{h}_3(\mathbb{C}_s)) = \mathfrak{sl}(3, \mathbb{R}) \oplus \mathfrak{sl}(3, \mathbb{R})\) (`(10, 6)`).
- **FC2 — Quaternionic \(\mathfrak{h}_3(\mathbb{H})\) (`dim 15`, \(\mathrm{Der} = \mathfrak{sp}(3)\) `dim 21`):** \(\mathrm{Stab}_{\mathfrak{sp}(3)}(\mathfrak{h}_3(\mathbb{C}_{e_1})) = \mathfrak{u}(3) = \mathfrak{su}(3) \oplus \mathfrak{u}(1)\) (`dim 9`, compact `(0, 9)`, center `1`, derived `8`) with restriction kernel \(\mathfrak{u}(1)\) (`dim 1`, **no \(\mathrm{SU}(3)_c\)** — \(J_{\mathrm{col}}\) is a genuine derivation here!) and irreducible `6`-dim skew-symmetric complement \(j \cdot \mathbb{C}_{e_1}^3\).
- **FC3 — Complex \(\mathfrak{h}_3(\mathbb{C})\) (BGW's extra classical bit):** Once \(\mathrm{SU}(3)_c\)-invariance drops \(\mathfrak{h}_3(\mathbb{O})\) to special \(\mathfrak{h}_3(\mathbb{C}_{e_1})\), non-classical BGW composites exist: over exact \(\mathbb{Q}[i]\), the Jordan closure of \(\{(X \otimes Y, X \otimes Y^T)\}\) generates all `72` dimensions of \(\mathfrak{h}_3(\mathbb{C}) \widetilde{\otimes} \mathfrak{h}_2(\mathbb{C}) = \mathfrak{h}_6(\mathbb{C}) \oplus \mathfrak{h}_6(\mathbb{C})\) (`72 > 9 \times 4 = 36`), carrying both the exact `2`-dim central classical bit \(\mathbb{R}^2 = \mathrm{span}\{(I_6, 0), (0, I_6)\}\) and genuinely entangled states (Bell projector \(P_{\Phi^+}\) with rank-1 PSD inertia `(1, 0, 5)` and partial-transpose inertia `(3, 1, 2)`). Thus BGW's \(\mathbb{Z}_2\) classical bit (complex conjugation \(i_A = \pm i_B\), lifted to \(c = -1 \in W(G_2)\) on \(S^6\)) coexists with full entanglement in \(\mathfrak{h}_3(\mathbb{C})\), whereas \(\mathfrak{h}_3(\mathbb{O})\) remains strictly non-composable with any non-classical EJA.

### 4.5 Machine verification ledger for Theorem 3

`examples/src/classical-interface-selection.mjs` (`checkSu3ObservableAlgebraBoundary`, registered as Theorem 3 under `[W-0044]` in `examples/run.mjs`) verifies Parts A–E in 100% exact `BigInt` \(\mathbb{Q}\) and \(\mathbb{Q}[i]\) arithmetic (`2.1 s`).

---

## 5. Theorem 4: Track 4A cross-track consolidation (`W-0022`–`W-0043` \(\to\) `W-0044`)

### 5.1 Exact 9-stabilizer Jordan conditional expectation ladder, generalized Hadamard staircase, and Jordan–Petz sufficiency

For every compact stabilizer \(G \subset F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))\) in Theorem 3's 9-stabilizer lattice, Haar averaging \(E_G(X) = \int_G g(X)\,d\mu_G(g)\) coincides identically with the exact orthogonal projection \(E_G : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{O})^G\) with respect to the \(F_4\)-invariant Euclidean trace inner product \(\langle X, Y \rangle = \mathrm{Tr}(X \circ Y)\) (`gram = [1, 1, 1, 2, ..., 2]`). Over exact \(\mathbb{Q}\), `checkTrack4aConsolidation()` certifies:

1. **Jordan conditional expectation axioms across all 9 stabilizers:** Every \(E_G\) is unital (\(E_G(I_3) = I_3\)), trace-preserving (\(\mathrm{Tr}(E_G(X)) = \mathrm{Tr}(X)\)), self-adjoint (\(\langle E_G(X), Y \rangle = \langle X, E_G(Y) \rangle\)), idempotent (\(E_G^2 = E_G\)), and obeys the **exact universal Jordan bimodule law**
   \[
   E_G(A \circ X) = A \circ E_G(X) \qquad \forall\,A \in \mathfrak{h}_3(\mathbb{O})^G,\; X \in \mathfrak{h}_3(\mathbb{O})
   \]
   (certified exhaustively over all `27` elements of `H3_BASIS`), while projecting onto non-subalgebra mutations — both `E_mut` (9-dim `h3CIdxs` with index `20` replaced by `5`) and `E_bad2` (5-dim `span(e_1, e_2, e_3, F_{23}(e_3), F_{31}(e_5))`) — preserves unitality and self-adjointness yet **fails** the universal bimodule law.
2. **Exact idempotent filtration & generalized octonionic Hadamard staircase (`W-0037` × `W-0041`):** Along the nested chain of compact stabilizers \(1 \subset \mathrm{SU}(3)_c \subset \mathrm{U}(3) \subset \mathrm{Spin}(8) \subset \mathrm{Spin}(9)_1 \subset F_4\), the projections satisfy exact factorization \(E_{\mathrm{coarse}} \circ E_{\mathrm{fine}} = E_{\mathrm{fine}} \circ E_{\mathrm{coarse}} = E_{\mathrm{coarse}}\) and — because \(\log\det\) is strictly concave on \(\mathfrak{h}_3(\mathbb{O})^+\) and \(F_4\)-invariant — every interior state \(X \in \mathrm{int}(\mathfrak{h}_3(\mathbb{O})_+)\) obeys the **monotone determinant staircase** (generalizing `W-0041`'s Peirce Second Law `det(Φ(X)) ≥ det(X)` and non-decreasing `S_BH = π√det(X)` at every symmetry-coarsening step):
   \[
   0 < \det(X) \le \det\bigl(E_{\mathrm{SU}(3)_c}(X)\bigr) \le \det\bigl(E_{\mathrm{U}(3)}(X)\bigr) \le \det\bigl(E_{\mathrm{Spin}(8)}(X)\bigr) \le \det\bigl(E_{\mathrm{Spin}(9)_1}(X)\bigr) \le \det\bigl(E_{F_4}(X)\bigr) = \Bigl(\frac{\mathrm{Tr}(X)}{3}\Bigr)^3,
   \]
   with **strict inequality `<` at step `k`** if and only if \(E_{G_k}(X) \notin \mathfrak{h}_3(\mathbb{O})^{G_{k+1}}\) (i.e. on an open dense interior locus; e.g. an interior state with \(d_1 = (d_2 + d_3)/2\) satisfies \(E_{\mathrm{Spin}(9)_1}(X) = E_{F_4}(X)\) and gives exact equality on the final step). Certified over exact \(\mathbb{Q}\) (cross-checked against Newton's trace identity and Cayley–Hamilton) with strict `<` on all `50` steps of a 10-trial deterministic adversarial interior check plus an explicit equality-step witness `X_eq`.
3. **Exact Jordan–Petz sufficiency across all 9 stabilizers vs. `F_4`-averaged erasure (`W-0037` × Theorem 2):** For every faithful \(G\)-invariant interior prior \(\rho \in (\mathfrak{h}_3(\mathbb{O})^G)^+\) — tested across **all 9 stabilizers and all three invariant prior regimes**:
   - non-diagonal complex/real priors for \(\mathrm{SU}(3)_c, \mathrm{U}(3)\) (\(\rho^{1/2} = \left[\begin{smallmatrix}2&0&0\\0&3&1+e_1\\0&1-e_1&2\end{smallmatrix}\right]\)) and \(G_2\) (\(\rho^{1/2} = \left[\begin{smallmatrix}3&1&0\\1&2&0\\0&0&2\end{smallmatrix}\right]\)),
   - diagonal priors \(\rho = \mathrm{diag}(1, 4, 9)\) for the \(\mathbb{R}^3\)-fixing stabilizers \(\{\mathrm{Spin}(8),\, \mathrm{SU}(3)_c \times T^2_{\mathrm{ew}}\}\) and \(\rho = \mathrm{diag}(1, 4, 4)\) (\(d_2 = d_3\) forced) for \(\{\mathrm{Spin}(9)_1,\, G_{\mathrm{SM}}\}\),
   - scalar prior \(\rho = I_3\) (unique invariant ray) for \(\{F_4,\, (\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3\}\) —
   the quadratic bimodule identity \(E_G(P(\rho^{1/2}) X) = P(\rho^{1/2}) E_G(X)\) and the scale-invariant Jordan–Petz recovery map \(\mathcal{R}_{\rho, E_G}(Y) = P(\rho^{1/2}) E_G(P(\rho^{-1/2}) Y)\) satisfy \(\mathcal{R}_{\rho, E_G}(E_G(X)) = \mathcal{R}_{\rho, E_G}(X) = E_G(X)\) identically on ambient \(X\) (while the non-subalgebra mutation `E_mut` **fails** Petz recovery on the non-diagonal prior \(\rho_{\mathrm{U}(3)} \in \mathrm{Im}(E_{\mathrm{mut}})\)). By contrast, Theorem 2's \(F_4\)-averaged Peirce channel \(\overline{\Phi}^{F_4} = \Pi_1 + \tfrac{1}{13} \Pi_{26}\) is **non-idempotent** (\((\overline{\Phi}^{F_4})^2 = \Pi_1 + \tfrac{1}{169}\Pi_{26}\)) and its Petz recovery on the classical pointer bit \(e_1\) yields \(\mathcal{R}_{I/3, \overline{\Phi}^{F_4}}(\overline{\Phi}^{F_4}(e_1)) = \tfrac{1}{3} I_3 + \tfrac{1}{169}(e_1 - \tfrac{1}{3} I_3)\) (`(57/169)` vs. `1`), irreversibly erasing `168/169` of the classical record.

### 5.2 Exact `W-0042` × `W-0043` × `W-0044` compatibility: Cayley–Dickson \(\gamma \in \mathrm{SU}(3)_c\)

In Pistol's Cayley–Dickson realization \(\mathbb{O} = \mathbb{H} \oplus \mathbb{H} e_4\), `W-0042`'s \(\mathbb{Z}_2\)-reflection \(\gamma(a, b) = (a, -b)\) fixes \(\mathbb{C}_{e_1} = \mathbb{R} \oplus \mathbb{R} e_1\) and the complex plane \(P_1 = (e_2, e_3)\) while negating \(P_2 = (e_4, e_5)\) and \(P_3 = (e_7, e_6)\). Consequently, with Theorem 3's Cartan generator \(H_2 = D(0, 1, -1) \in \mathfrak{su}(3)_c\) (satisfying \(H_2^3 + H_2 = 0\)):
\[
\gamma = \exp(\pi H_2) = I_{27} + 2 H_2^2 \;\in\; T_c \subset \mathrm{SU}(3)_c \subset G_2 \subset F_4.
\]
Machine verification over exact \(\mathbb{Q}\) certifies that \(\gamma\):
- fixes \(\mathfrak{h}_3(\mathbb{C}_{e_1})\) pointwise and commutes identically with **all** of \(\mathfrak{su}(3)_{\mathrm{ew}}\) (`8`), \(\mathfrak{so}(3, 1)_1\) (`6`), \(\mathfrak{u}(1)_Y\) (`1`), and all `6` elements of `W-0043`'s inner \(S_3 \subset F_4\);
- grades the Theorem 3 algebras cleanly as \(\mathfrak{su}(3)_c = \mathbf{4}_+(\mathfrak{su}(2) \oplus \mathfrak{u}(1)) \oplus \mathbf{4}_-\), \(\mathfrak{g}_2 = \mathbf{6}_+(\mathfrak{so}(4),\;\text{`W-0025`}) \oplus \mathbf{8}_-\), \(\mathfrak{g}_{12} = \mathbf{8}_+ \oplus \mathbf{4}_-\), and \(\mathfrak{f}_4 = \mathbf{24}_+ \oplus \mathbf{28}_-\) (matching `W-0042`'s \(\mathrm{Der}_0 \oplus \mathrm{Der}_1\)).

### 5.3 Exact `W-0041` × `W-0044` bridge and standing false controls

- **Non-BPS flat moduli = 4D spin-1/2 Weyl spinor:** Under the canonical \(\mathfrak{su}(2)_{\mathrm{ew}}\) generators \(J_x = [L_{E_{23}(e_1)}, L_{e_2 - e_3}]\), \(J_y = [L_{e_2 - e_3}, L_{E_{23}(1)}]\), \(J_z = [L_{E_{23}(1)}, L_{E_{23}(e_1)}]\) (`[J_a, J_b] = \pm \varepsilon_{abc} J_c`), the quadratic Casimir \(C_2 = J_x^2 + J_y^2 + J_z^2\) acts as **\(-\tfrac{3}{4} I_{16}\)** (`j = \tfrac{1}{2}`) identically on `W-0041`'s 16-dim non-BPS flat-modulus tangent space \(V_{1/2}(e_1)\) (with exact `8_+ \oplus 8_-` \(\gamma\)-split) and as **\(-2 I_3\)** (`l = 1`) on the 3-dim spatial vector subspace \(\mathrm{span}\{e_2 - e_3, E_{23}(1), E_{23}(e_1)\} \subset \mathfrak{h}_2(\mathbb{C}_{e_1})_0\).
- **FC1 (Split \(\mathfrak{h}_3(\mathbb{O}_s)\)):** On \(X_s = I_3 + E_{23}(e_4)\), \(\det_{\mathbb{O}_s}(X_s) = 2\) while both \(E_{\mathrm{SU}(3)_c}(X_s) = I_3\) and \(E_{\mathrm{Spin}(8)}(X_s) = I_3\) drop \(\det_{\mathbb{O}_s}\) strictly from `2` to `1`, refuting the generalized Hadamard staircase when Euclidean positivity fails.
- **FC2 (Quaternionic \(\mathfrak{h}_3(\mathbb{H})\)):** \(E_{\mathrm{U}(1)} : \mathfrak{h}_3(\mathbb{H}) \to \mathfrak{h}_3(\mathbb{C}_{e_1})\) (`15 -> 9`) satisfies idempotency, the bimodule law, and strict Hadamard increase (`det` grows strictly), yet its stabilizer kernel is 1-dim abelian \(\mathfrak{u}(1)\) with **no** non-abelian \(\mathrm{SU}(3)_c\).

### 5.4 Universal-property tuples (`AGENTS.md` discipline) and open boundaries

| Claim | Ambient category & allowed morphisms | Chosen inputs | Exact freedom removed | Residual open boundary |
|---|---|---|---|---|
| **Theorem 1** (BGW classical-only partner) | Finite-dim EJAs with positive unital bilinear composites obeying BGW Def. 2.1 + Def. 4.1(a) (Layer 1 + Layer 2(a) continuous `G(A) × G(B)` equivariance) | One factor \(A\) containing \(\mathfrak{h}_3(\mathbb{O})\) | Eliminates all non-classical EJA partners \(B\); forces \(B \cong \mathbb{R}^n\) and generated subalgebra \(\langle\pi(A \times B)\rangle \cong A^{\oplus n}\) (and ambient \(AB \cong A^{\oplus n}\) if Def. 4.1(c) holds) | Dropping Layer 2(a) boosts admits spectrahedral EJA composite in \(\mathfrak{h}_{54}(\mathbb{C})\); dropping Layer 1 admits entangled GPT cones |
| **Theorem 2** (Averaging vs. selection) | Compact homogeneous interfaces \(S^6 = G_2/\mathrm{SU}(3)\), \(\mathbb{O}\mathrm{P}^2 = F_4/\mathrm{Spin}(9)\) with \(G\)-invariant Haar integration | Compact Lie actions \(G_2 \curvearrowright S^6\), \(F_4 \curvearrowright \mathbb{O}\mathrm{P}^2\), \(S_3 \curvearrowright \{e_1, e_2, e_3\}\) | Eliminates all first-order modular flows, Lorentz boosts, and idempotent classical projections under invariant averaging (`\lambda_d = 2/(2+3d)`) | No internal mechanism in \(F_4\) or \(E_{6(-26)}\) selects \(u \in S^6\) or \(e_k \in \mathbb{O}\mathrm{P}^2\) (`OP-21`, `OP-22`) |
| **Theorem 3** (Stabilizer & SM boundary) | Real Lie subalgebras of \(\mathfrak{f}_4 \subset \mathfrak{e}_{6(-26)}\) stabilizing oriented nested Jordan subalgebras \(\mathfrak{h}_2(\mathbb{C}_u) \subset \mathfrak{h}_3(\mathbb{C}_u) \subset \mathfrak{h}_3(\mathbb{O})\) | One unit \(u \in S^6\) and one primitive idempotent \(e_1 \in \mathbb{O}\mathrm{P}^2\) | Uniquely determines identity component \(\mathrm{Stab}_{F_4}(\mathfrak{h}_3(\mathbb{C}_u))_0 = (\mathrm{SU}(3)_c \times \mathrm{SU}(3)_{\mathrm{ew}})/\mathbb{Z}_3\), \(G_{\mathrm{SM}}\) (`\mathbb{Z}_6`), full 4D Lorentz commutant \(\mathrm{Cent}_{\mathfrak{e}_{6(-26)}}(\mathfrak{so}(3,1)_1) = \mathfrak{su}(4) \oplus \mathfrak{so}(1,1)\) (`dim 16`), and its \(u\)-preserving compact sub-commutant \(\mathrm{U}(3)\) (`dim 9`) | Single real \(\mathfrak{h}_3(\mathbb{O})\) cannot host both 4D Lorentz \(\mathfrak{so}(3,1)_1\) and internal \(\mathfrak{su}(2)_L\) simultaneously (requires enlarging beyond one real Albert algebra, e.g. complexified/tripled \(J_3(\mathbb{O}) \otimes \mathbb{C}\) or \(E_8\)) |
| **Theorem 4** (Conditional expectation ladder) | **Idempotent** unital trace-preserving positive linear projections onto \(\mathfrak{h}_3(\mathbb{O})^G\) invariant under compact \(G \subset F_4\) (without idempotence + fixed range, convex combinations \((1-\lambda)\mathrm{id} + \lambda E_G\) and \((1-t)E_G + t E_{F_4}\) also survive) | Compact stabilizer \(G \subset F_4\) | Uniquely fixes \(E_G\) as the orthogonal Jordan conditional expectation onto \(\mathfrak{h}_3(\mathbb{O})^G\) with monotone Hadamard staircase (strict on the open dense locus \(E_{G_k}(X) \notin \mathfrak{h}_3(\mathbb{O})^{G_{k+1}}\)) and exact Petz sufficiency | Dynamical selection of which stabilizer rung \(G\) (or interface `u, e_1`) is realized remains open (`OP-21`, `OP-22`, `OP-24`) |

### 5.5 Machine verification ledger for Theorem 4

`examples/src/classical-interface-selection.mjs` (`checkTrack4aConsolidation`, registered as Theorem 4 under `[W-0044]` in `examples/run.mjs`) verifies Parts A–C in 100% exact `BigInt` \(\mathbb{Q}\) arithmetic (`0.45 s`).

### 5.6 Connections to merged `main` additions (PR #33 and PR #34, Dec 30–31, 2026)

Two additions landed on `main` after Track 4A's red-leg freeze and sharpen the boundary around Theorems 1–4 without altering any of the four checked theorems above:

1. **Single-qutrit Glennie \(G_8\) Lüders-filter bypass vs. the \(\gamma \in \mathrm{SU}(3)_c\) wall (`notes/glennie-luders-filter-decomposition.md`, PR #33).**
   - *Bypassing Theorem 1's composite-system wall:* Theorem 1 shows that Layer 1 + Layer 2(a) non-compact boosts forbid any non-classical EJA composite \(\mathfrak{h}_3(\mathbb{O}) \otimes B\), blocking multi-party Bell/entanglement witnesses of octonionic exceptionality (\(G_8 \neq 0\)). `notes/glennie-luders-filter-decomposition.md` (Props. 1–3) demonstrates that this no-tensoring wall does not prevent a **single-qutrit** operational witness of \(G_8\): via the coordinate-free contraction \(\langle G_8(A, B, C), C \rangle = 3\,Q_{\mathrm{GL}}^{\mathrm{op}}(A, B, C)\) and the spin-1 Lüders–Peirce dictionary (\(U_X = 2 U_{\Pi_+} + 2 U_{\Pi_-} - U_{\Pi_+ + \Pi_-}\) and \(X \circ Y = \tfrac{1}{2}(U_{\Pi_+} - U_{I-\Pi_+} - U_{\Pi_-} + U_{I-\Pi_-})\)), \(Q_{\mathrm{GL}}^{\mathrm{op}}\) decomposes into 64 single-qutrit QND projective Lüders-filter configurations, vanishing identically in every special EJA and attaining \(1408/15625\) on the exact rational spin-1 witness (note: §4 of that sidebar uses the cyclic Fano table \(e_1 e_2 = e_4\), related by an explicit imaginary-unit relabeling to `examples/src/octonions.mjs`'s Cayley–Dickson Fano table \(e_1 e_2 = e_3\) used in §5.2).
   - *Dual obstruction via Theorem 3 and §5.2:* Because `W-0042`'s Cayley–Dickson \(\mathbb{Z}_2\)-reflection \(\gamma = \exp(\pi H_2) \in T_c \subset \mathrm{SU}(3)_c \subset F_4\) (§5.2) fixes the associative quaternionic slice \(\mathfrak{J}_0 = \mathfrak{h}_3(\mathbb{H}) \supset \mathfrak{h}_3(\mathbb{C}_{e_1})\) and commutes with all of \(\mathfrak{su}(3)_{\mathrm{ew}}\) and \(\mathfrak{so}(3,1)_1\), any operational control algebra confined to the \(\gamma\)-even sector \(\mathfrak{J}_0\) — and a fortiori any \(\mathrm{SU}(3)_c\)-invariant observable subalgebra \(\mathfrak{h}_3(\mathbb{O})^{\mathrm{SU}(3)_c} = \mathfrak{h}_3(\mathbb{C}_{e_1})\) from Theorem 3's 9-stabilizer superselection lattice — is closed under Jordan products and Lüders filters and forces \(Q_{\mathrm{GL}}^{\mathrm{op}} \equiv 0\). The single-qutrit protocol therefore relocates the physical boundary from **composability** (Theorem 1) to **\(\gamma\)-odd / color-non-singlet operational access** into \(\mathfrak{J}_1 = \mathbb{H}^\perp\).
2. **External watch boundary: `[G01]` Renewed Hypothesis H (`W-0033`, `W-0032`, `OP-26`, PR #34).**
   - Urs Schreiber's Dec 30–31 `[L08]`/`[G01]` watch update on `The I8 Project` (`W-0033`, Lean archives left unverified externally) replaces strict tangential \(\mathrm{Sp}(2)\)-Hypothesis H (`Rem. 2.1`) with Renewed Hypothesis H (`Completing-11D-Supergravity-I.pdf`, `Def. 2.4`). On smooth sextic CY₄ slabs \(M \subset \mathbb{CP}^5\), `[G01]` Prop. 3.16(iii) / Ex. 3.33 imposes the purely topological Steenrod-square rule \(\mathrm{Sq}^2\rho_2(a) = 0\), forcing \(\langle [G_4] h^2, [M]\rangle\) odd and excluding all primitive \((2,2)\) supersymmetric Becker–Becker fluxes while remaining blind to the \((p,q)\) Hodge filtration (`W-0032`, `OP-26`).
   - *Boundary with Theorems 2–4:* `[G01]`'s global C-field quantization operates in smooth 11D spin topology (`BSpin(10)`/`BSp(2)`) and provides **no** internal algebraic selection mechanism for \(u \in S^6\), \(e_1 \in \mathbb{O}\mathrm{P}^2\), or a stabilizer rung \(G \subset F_4\) in §5.4's universal-property table. Together, Track 4A and `W-0032`/`W-0033` reinforce from opposite sides that neither invariant averaging inside \(\mathfrak{h}_3(\mathbb{O})\) (Theorem 2) nor smooth cohomotopical flux quantization supplies holomorphic/complex structure selection on its own.

---

## References

- H. Barnum, M. A. Graydon, A. Wilce (2020), *Composites and Categories of Euclidean Jordan Algebras*, Quantum 4, 359, [arXiv:1606.09331](https://arxiv.org/html/1606.09331).
- H. Barnum, A. Wilce (2014), *Local tomography and the Jordan structure of quantum theory*, Found. Phys. 44, 192–212, [arXiv:1202.4513](https://arxiv.org/html/1202.4513).
- G. Aubrun, L. Lami, C. Palazuelos, M. Plávala (2021), *Entangleability of cones*, Geom. Funct. Anal. 31, 181–205, [arXiv:1911.09663](https://arxiv.org/pdf/1911.09663).
- L. F. Alday, T. Fleury, T. Hansen, L. N. S. Martins, D. Zavaleta (2026), *Scattering amplitudes in \(\mathrm{AdS}_5 \times S^5\) from the pure spinor superstring*, [arXiv:2611.29622](https://arxiv.org/abs/2611.29622).
- J. C. Baez (2002), *The Octonions*, Bull. Amer. Math. Soc. 39, 145–205, [arXiv:math/0105155](https://arxiv.org/abs/math/0105155).
- J. C. Baez, P. Schwahn (2026), *The Standard Model Gauge Group from the Exceptional Jordan Algebra*, [arXiv:2606.15235](https://arxiv.org/pdf/2606.15235).
- M. Dubois-Violette (2016), *Exceptional quantum geometry and particle physics*, Nucl. Phys. B 912, 426–449, [arXiv:1604.01247](https://arxiv.org/html/1604.01247v2).
- I. Todorov, S. Drenska (2018), *Octonions, exceptional Jordan algebra, and the role of the group \(F_4\) in particle physics*, Adv. Appl. Clifford Algebras 28, 82, [arXiv:1805.06739](https://arxiv.org/pdf/1805.06739).
- I. Todorov, M. Dubois-Violette (2018), *Deducing the symmetry of the Standard Model from the automorphism and structure groups of the exceptional Jordan algebra*, Int. J. Mod. Phys. A 33, 1850118, [arXiv:1806.09450](https://arxiv.org/abs/1806.09450).
- C. B. Chua (2003), *Relating homogeneous cones and positive definite cones via T-algebras*, SIAM J. Optim. 14(2), 500–506, [doi:10.1137/S1052623402406765](https://epubs.siam.org/doi/10.1137/S1052623402406765).
- G. P. Barker, J. Foran (1976), *Self-dual cones in Euclidean spaces*, Linear Algebra Appl. 13(1–2), 147–155.
- J. Faraut, A. Korányi (1994), *Analysis on Symmetric Cones*, Oxford University Press.
- H. Hanche-Olsen (1983), *JB-algebras with tensor products are \(C^*\)-algebras*, Operator Algebras and their Connections with Topology and Ergodic Theory (Lecture Notes in Math. 1132, Springer, 1985), 223–229; H. Hanche-Olsen, E. Størmer (1984), *Jordan Operator Algebras*, Pitman.
- R. R. MacGregor (2026), *finite-quantum-memory* (`RealSeventeen.lean`), [GitHub](https://github.com/macgregor-sudo/finite-quantum-memory/blob/main/src/FiniteMemory/Twelve/FieldLifts/RealSeventeen.lean).
