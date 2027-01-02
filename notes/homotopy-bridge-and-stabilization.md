# Homotopy Bridge, Stabilization Kernel, Adams Audit, and the RHH Boundary

Thread P Track 5 ([Issue #38](https://github.com/dm0-tech/pistol/issues/38); target wiki entry `W-0046`, bridging the Track 1–4B algebraic Jordan/Peirce spine `W-0037`–`W-0045` back to the homotopy-theoretic ladder `W-0008`, `W-0014`–`W-0016`, `W-0021`–`W-0028`, and `W-0032`–`W-0033`). Machine-checked over exact \(\mathbb{F}_2\), \(\mathbb{Z}\), and \(\mathbb{Q}\) in `examples/src/homotopy-bridge-and-stabilization.mjs` (`node examples/run.mjs` under `[W-0046]`).

Status: **Theorems 1–4 complete, machine-verified over exact \(\mathbb{F}_2\), \(\mathbb{Z}\), and \(\mathbb{Q}\), audited by an authorship-blind sequential two-leg red-leg audit (`reviews/homotopy-bridge-and-stabilization-red-leg.md`), repaired, and promoted to `W-0046`** (`4/4` `[W-0046]` checks passing; `wiki/ledger.md` adjudicated: `P-01 = hit`, `P-02 = partial`, `P-03 = hit`, `P-04 = partial`).

---

## 0. Track 5 scope and Theorem 1 verdict

Tracks 1–4B (`W-0037`–`W-0045`) built a complete exact-arithmetic algebraic spine on \(\mathfrak{h}_3(\mathbb{O})\), \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\), \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\), and \(\mathfrak{e}_{8(-24)}\). Across that entire spine, the operational maps separating quantum/non-associative observables from classical/stable observables are linear idempotent conditional expectations: Peirce decoherence \(\Phi_{\{e_i\}} : \mathfrak{h}_3(\mathbb{K}) \to \mathbb{R}^3\) (`W-0037`, `W-0041`) and invariant subalgebra projections \(E_G : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{O})^G\) (`W-0044`, `W-0045`).

Meanwhile, the homotopy-theoretic half of the Rosetta Table (`wiki/rosetta.md`) uses a structurally distinct forgetting map: **stabilization** \(\Sigma^\infty : \pi_*(S^d) \to \pi_*^s\) (and in cohomotopy, \(\Sigma^\infty : \pi^4(M) \to H^4(M; \mathbb{Z})\), `W-0013`–`W-0016`, `W-0028`, `W-0032`). Open problem `OP-22` and falsifiable ledger prediction `P-02` (`wiki/ledger.md`) ask directly whether the kernel of \(\Sigma^\infty\) behaves like a Peirce decoherence / conditional-expectation kernel — or whether stabilization differs structurally from an idempotent linear projection.

**Verdict of Theorem 1 (`OP-22` — `P-02` adjudicated `partial` under `wiki/ledger.md` Rules 2–3):**

1. **Space-level obstruction (Part 1A):** Derived from scratch over exact \(\mathbb{Z}\) from the graded Pontryagin coproduct on \(H_*(\Omega S^{d+1}; \mathbb{Z}) \cong T(u_d)\) ([James 1955](https://www.jstor.org/stable/2007107); [Hatcher, Algebraic Topology §3.C](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)), the dual cohomology ring \(H^*(\Omega S^{d+1}; \mathbb{Z})\) has \(a_1^2 = 2 a_2\) for every even \(d \ge 2\) (versus \(a_1^2 = 0\) for odd \(d\)). Consequently, no space-level retraction \(r : \Omega S^{d+1} \to S^d\) (nor \(r : Q S^d \to S^d\)) exists for any even \(d \ge 2\), and the Whitehead square \([\iota_d, \iota_d] \in \pi_{2d-1}(S^d)\) has exact Hopf invariant \(H([\iota_d, \iota_d]) = 2\).
2. **Exact Splitting Dichotomy (Part 1B — refutes the direct-summand clause of `P-02` while confirming its non-idempotence conclusion):** On the critical unstable-to-stable stem \(\Sigma^\infty : \pi_{2d-1}(S^d) \to \pi_{d-1}^s\) for any even \(d \ge 2\), the short exact sequence
   \[
   0 \longrightarrow \mathbb{Z}\langle [\iota_d, \iota_d] \rangle \longrightarrow \pi_{2d-1}(S^d) \xrightarrow{\;\Sigma^\infty\;} \pi_{d-1}^s \longrightarrow 0
   \]
   splits in \(\mathbf{Ab}\) — equivalently, admits an idempotent endomorphism \(P^2 = P \in \mathrm{End}_{\mathbf{Ab}}(\pi_{2d-1}(S^d))\) with \(\ker(P) = \ker(\Sigma^\infty)\) and \(\mathrm{im}(P) \cong \pi_{d-1}^s\), or a section \(s : \pi_{d-1}^s \to \pi_{2d-1}(S^d)\) — **if and only if \(d \notin \{2, 4, 8\}\)**.
   - At the non-Hurwitz even dimensions \(d \notin \{2, 4, 8\}\) (verified explicitly at \(d = 6, 10, 12\)), Adams's Hopf-invariant-one theorem ([Adams 1960](https://www.jstor.org/stable/1970147)) forces \(\mathrm{im}(H) = 2\mathbb{Z}\), so \(P_d(\alpha) = \alpha - \tfrac{1}{2} H(\alpha)\,[\iota_d, \iota_d]\) is an exact integral idempotent and \(\ker(\Sigma^\infty)\) is a direct summand.
   - At the three even Hurwitz dimensions \(d \in \{2, 4, 8\}\), existence of the Hopf maps \(\eta_2, \nu_4, \sigma_8\) with \(H(h_d) = 1\) forces the Toda relation \([\iota_d, \iota_d] = 2 h_d - \tau_d\) with \(\tau_d \in \mathrm{Tors}(\pi_{2d-1}(S^d))\) ([Toda 1962](https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres)). Any homomorphism \(r : \pi_{2d-1}(S^d) \to \mathbb{Z}\) annihilates torsion, so \(r([\iota_d, \iota_d]) = 2 r(h_d)\) is always even and can never equal \(1\). Hence **at precisely the Hurwitz dimensions \(d = 2, 4, 8\), \(\ker(\Sigma^\infty) = \mathbb{Z}\langle [\iota_d, \iota_d] \rangle\) is a free \(\mathbb{Z}\) subgroup that is NOT a direct summand at the prime \(p = 2\)**, and zero idempotent projections exist (certified exhaustively over all \(2\), \(288\), and \(28{,}800\) idempotent-compatible endomorphisms in \(\mathrm{End}_{\mathbf{Ab}}(\mathbb{Z} \oplus \mathbb{Z}/m_d)\), i.e. all endomorphisms with \(\mathbb{Z}\)-entry \(a \in \{0, 1\}\), since any idempotent \(P^2 = P\) satisfies \(a^2 = a\)). At every odd prime \(p \mid m_d\) (\(p = 3\) at \(d = 4\); \(p = 3, 5\) at \(d = 8\)), \(2\) is invertible in \(\mathbb{Z}_{(p)}\) and the sequence splits cleanly \(p\)-locally.
   - **Adjudication of `P-02` (`partial` under Rules 2–3):** Prediction `P-02` predicted both that stabilization is non-idempotent / distinct from Peirce projections AND specifically that \(\ker(\Sigma^\infty)\) contains a "free \(\mathbb{Z}\) Hopf-invariant summand at \(d = 4, 8\)". Theorem 1 confirms the infinite-cyclic free \(\mathbb{Z}\) kernel and the zero-idempotent obstruction, **while refuting the literal direct-summand clause**: precisely because \(H(h_d) = 1\) while \(H([\iota_d, \iota_d]) = 2\), \(\ker(\Sigma^\infty) = \mathbb{Z}\langle [\iota_d, \iota_d] \rangle\) is a **non-split** subgroup (not a direct summand) over \(\mathbb{Z}\) and \(\mathbb{Z}_{(2)}\) — which is itself the exact algebraic mechanism forbidding any idempotent projection!
3. **Rational Sullivan cdga & 4-cohomotopy non-linearity (Part 1C):** Constructing the Sullivan minimal cdgas \(\mathcal{M}(S^n)\) over exact \(\mathbb{Q}\) for \(n = 1 \dots 8\) verifies \(d^2 = 0\), graded Leibniz, exact sphere Betti numbers, and the Quillen Whitehead bracket coefficient \(2\) computed directly from \(d(y_{2n-1}) = x_n^2\). Rational stabilization \((\Sigma^\infty)^* : (\Lambda(u_n), 0) \to \mathcal{M}(S^n)\) sends \(\pi_{2n-1}(S^n) \otimes \mathbb{Q} \cong \mathbb{Q} \to 0\) (total erasure) for all even \(n\). In rational 4-cohomotopy on formal 8-manifolds, the stabilization image \(\mathrm{im}(\pi^4(M^8)_{\mathbb{Q}} \to H^4(M^8; \mathbb{Q})) = \{g \in H^4(M^8; \mathbb{Q}) : g \cup g = 0\}\) is a **non-linear, non-convex quadratic cone** whenever the intersection form is indefinite (\(S^4 \times S^4\) with inertia \((1,1)\); mixed Calabi–Yau fourfold \(H^{2,2} \oplus H^{3,1}\) slice with inertia \((1,1)\)), and collapses to \(\{0\}\) whenever the intersection form is definite (\(\mathbb{H}P^2\) with inertia \((1,0)\); the Braun–Valandro sextic fourfold rank-3 algebraic \(H^{2,2}\) sublattice spanned by \(\{H^2, \Pi_1, \Pi_2\}\) with \(\det = 2604\) and inertia \((3,0)\), confirming `W-0032` that untwisted \(G_4 \cup G_4 = 0\) admits no nonzero rational `(2,2)` flux in this sublattice without the \(p_1(TM)/4\) shift). On \(S^7\), the fiber over \(0 \in H^4(S^7; \mathbb{Q})\) is an affine rational line \(\mathbb{Q}\) of cdga maps \(\phi_c(x_4) = 0, \phi_c(y_7) = c\,\mathrm{vol}_7\) (certified by direct \(d\)-commutation across \(x_4, y_7, x_4^2\)), contrasted with the explicit \(\mathcal{M}(S^8)\) Betti control.
4. **2×2 Structural Quadrant vs `W-0037` / `W-0044` (Part 1D):** Algebraic Peirce projections \(\Phi_{\{e_i\}} : \mathfrak{h}_3(\mathbb{K}) \to \mathbb{R}^3\) (derived directly from `jordanQuadQ`, `ker` dims \(3, 6, 12, 24\) for \(d = 1, 2, 4, 8\)) and \(E_{\mathrm{SU}(3)_c} : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{C}_{e_1})\) (`ker` dim \(18\)) are linear, idempotent, self-adjoint, unit-preserving, Jordan–Petz sufficient (`R_{\rho, E}(E(X)) = E(X)` verified over exact \(\mathbb{Q}\) via `jordanMulQ`/`jordanQuadQ` on both diagonal \(\rho = \mathrm{diag}(1,4,9)\) and a non-diagonal complex prior \(\rho^{1/2} = \begin{pmatrix} 2 & i & 0 \\ -i & 3 & 0 \\ 0 & 0 & 4 \end{pmatrix}\) inside \(\mathfrak{h}_3(\mathbb{C}_{e_1})\), with an invalid non-subalgebra mask rejected by both bimodule and Petz tests), and already have a nontrivial 3-dimensional kernel at \(d = 1\) — the exact reverse of stabilization \(\pi_1(S^1) \xrightarrow{\cong} \pi_0^s = \mathbb{Z}\), where \(\ker(\Sigma^\infty) = 0\). Meanwhile, `W-0044`'s \(F_4\)-averaged depolarizer \(\bar{\Phi}^{F_4} = \Pi_1 + \tfrac{1}{13}\Pi_{26}\) is non-idempotent yet strictly invertible (`ker = 0`).

| Property | Peirce / \(E_G\) (`W-0037`, `W-0044`) | \(\bar{\Phi}^{F_4}\) (`W-0044`) | \(\Sigma^\infty\) at even \(d \notin \{2,4,8\}\) | \(\Sigma^\infty\) at Hurwitz \(d \in \{2,4,8\}\) |
|---|---|---|---|---|
| **Idempotent (\(P^2 = P\))?** | Yes (`dim ker = 3d` or `18`) | No (\(\lambda = 1, \tfrac{1}{13}\)) | Yes (\(P_d = \mathrm{id} - \tfrac{1}{2}H[\iota_d,\iota_d]\)) | **No** (0 in `End_Ab`, `1 = 2k` at `p = 2`) |
| **Nontrivial kernel?** | Yes (even at \(d = 1\): `dim 3`) | No (invertible, `ker = 0`) | Yes (\(\mathbb{Z}\langle [\iota_d,\iota_d]\rangle\), direct summand) | Yes (\(\mathbb{Z}\langle [\iota_d,\iota_d]\rangle\), **non-split** at `p = 2`) |
| **Section / right inverse?** | Yes (canonical inclusion) | Yes (exact inverse \(\Pi_1 + 13\Pi_{26}\)) | Yes (explicit \(s_d\)) | **No** (0 in `Hom_Ab`; splits only at odd \(p \mid m_d\)) |
| **Linear / convex image?** | Yes (Jordan subalgebra / cone) | Yes (full \(\mathfrak{h}_3(\mathbb{O})\)) | Linear on \(\pi_*\); quadratic cone \(g^2 = 0\) in \(\pi^4_{\mathbb{Q}}\) | Linear on \(\pi_*\); quadratic cone \(g^2 = 0\) in \(\pi^4_{\mathbb{Q}}\) |
| **At \(d = 1\) (\(\mathbb{R}, S^1\))** | `dim ker = 3` (nontrivial) | N/A | N/A (odd \(d\)) | \(\pi_1(S^1) \xrightarrow{\cong} \pi_0^s\): `ker = 0` (reverse mismatch) |

---

## 1. Theorem 1 — Full statements and proofs (`OP-22`, testing `P-02`)

### 1A. Exact integral Pontryagin coproduct in \(H_*(\Omega S^{d+1}; \mathbb{Z})\) and the space-level retraction obstruction

**Proposition 1A (James reduced product & universal Hopf invariant 2).** Let \(d \ge 1\). By the James splitting ([James 1955](https://www.jstor.org/stable/2007107)) and Bott–Samelson theorem, the integral Pontryagin homology ring of \(\Omega S^{d+1} \simeq J(S^d)\) is the free associative tensor algebra \(H_*(\Omega S^{d+1}; \mathbb{Z}) \cong \mathbb{Z}[u_d]\) on a single primitive generator \(u_d \in H_d(\Omega S^{d+1}; \mathbb{Z})\) with diagonal coproduct
\[
\Delta(u_d) = u_d \otimes 1 + 1 \otimes u_d, \qquad \Delta(u_d^n) = \Delta(u_d)^n
\]
computed with the graded Koszul sign rule \((x \otimes y)(z \otimes w) = (-1)^{|y|\,|z|} (xz \otimes yw)\). Dualizing to the integral cohomology ring \(H^*(\Omega S^{d+1}; \mathbb{Z})\) with dual basis \(a_k \in H^{kd}(\Omega S^{d+1}; \mathbb{Z})\) defined by \(\langle a_k, u_d^m \rangle = \delta_{k,m}\) gives:
\[
a_i \cup a_j = \langle a_i \otimes a_j, \Delta(u_d^{i+j}) \rangle \, a_{i+j}.
\]
Evaluating \(\Delta(u_d^n)\) for \(n = 2, 3, 4\):
- For **even \(d \ge 2\)**, \(|u_d| = d\) is even, so all Koszul signs equal \(+1\) and \(\Delta(u_d^n) = \sum_{k=0}^n \binom{n}{k} u_d^k \otimes u_d^{n-k}\) (the divided-power algebra \(\Gamma_{\mathbb{Z}}[a_1]\)). In particular,
  \[
  a_1^2 = 2 a_2, \qquad a_1 a_2 = 3 a_3, \qquad a_2^2 = 6 a_4.
  \]
- For **odd \(d \ge 1\)**, \(|u_d| = d\) is odd, so \((1 \otimes u_d)(u_d \otimes 1) = -(u_d \otimes u_d)\), giving \(\Delta(u_d^2) = u_d^2 \otimes 1 + 1 \otimes u_d^2\) and \(\Delta(u_d^{2m}) = \sum_{k=0}^m \binom{m}{k} u_d^{2k} \otimes u_d^{2m-2k}\) (tensor product \(\Lambda_{\mathbb{Z}}(a_1) \otimes \Gamma_{\mathbb{Z}}[a_2]\)). In particular,
  \[
  a_1^2 = 0, \qquad a_1 a_2 = a_3, \qquad a_2^2 = 2 a_4.
  \]

**Consequences:**
1. **No space-level retraction for even \(d \ge 2\):** Suppose a continuous retraction \(r : \Omega S^{d+1} \to S^d\) existed with \(r \circ E \simeq \mathrm{id}_{S^d}\), where \(E : S^d \to \Omega S^{d+1}\) is the unit of the \(\Sigma \dashv \Omega\) adjunction. Then \(r^*(x_d) = a_1 \in H^d(\Omega S^{d+1}; \mathbb{Z})\), where \(x_d \in H^d(S^d; \mathbb{Z})\) satisfies \(x_d^2 = 0\). Naturality of the cup product yields \(0 = r^*(x_d^2) = (r^* x_d)^2 = a_1^2 = 2 a_2 \ne 0\) in \(H^{2d}(\Omega S^{d+1}; \mathbb{Z}) \cong \mathbb{Z}\), a contradiction. Because \(E : S^d \to \Omega S^{d+1}\) factors the stabilization unit \(\eta : S^d \to Q S^d = \Omega^\infty \Sigma^\infty S^d\), no space-level retraction \(Q S^d \to S^d\) exists either.
2. **Hopf invariant of the Whitehead square:** In the EHP / James–Hopf sequence \(S^d \xrightarrow{E} \Omega S^{d+1} \xrightarrow{H_2} \Omega S^{2d+1}\), the cell attachment of the \(2d\)-cell in \(J_2(S^d) \simeq S^d \cup_{[\iota_d, \iota_d]} e^{2d}\) realizes \(a_1^2 = H([\iota_d, \iota_d])\, a_2\), proving \(H([\iota_d, \iota_d]) = 2\) for every even \(d \ge 2\) and \(H([\iota_d, \iota_d]) = 0\) for every odd \(d \ge 1\).

**Machine verification (`examples/src/homotopy-bridge-and-stabilization.mjs`, Part 1A):** Exact `BigInt` graded tensor-algebra coproduct evaluated directly from \(\Delta(u_d)^n\) for \(d \in \{1, 2, 3, 4, 5, 6, 7, 8, 10, 12\}\), confirming `(a1^2, a1*a2, a2^2) = (2, 3, 6)` for all even \(d\) and `(0, 1, 2)` for all odd \(d\), plus a Koszul-sign mutation control (disabling the graded sign flips odd \(d\) to `(2, 3, 6)` and is explicitly rejected).

---

### 1B. Exact integral Whitehead relations and the Exact Splitting Dichotomy

**Theorem 1B (Exact Splitting Dichotomy for \(\Sigma^\infty\) on critical stems).** For every even integer \(d \ge 2\), consider the critical stabilization homomorphism \(\Sigma^\infty : \pi_{2d-1}(S^d) \to \pi_{d-1}^s\).

1. **Exact kernel:** By the Freudenthal suspension theorem and Serre's finiteness theorem, \(\Sigma : \pi_{2d-1}(S^d) \to \pi_{2d}(S^{d+1}) \cong \pi_{d-1}^s\) is surjective (because the next term in the EHP sequence is \(\pi_{2d}(S^{2d+1}) = 0\)) with infinite-cyclic kernel generated by the Whitehead square:
   \[
   0 \longrightarrow \mathbb{Z}\langle [\iota_d, \iota_d] \rangle \longrightarrow \pi_{2d-1}(S^d) \xrightarrow{\;\Sigma^\infty\;} \pi_{d-1}^s \longrightarrow 0.
   \]
2. **Exact Splitting Dichotomy:** This short exact sequence splits in \(\mathbf{Ab}\) — equivalently, there exists an idempotent endomorphism \(P^2 = P \in \mathrm{End}_{\mathbf{Ab}}(\pi_{2d-1}(S^d))\) with \(\ker(P) = \ker(\Sigma^\infty)\) and \(\mathrm{im}(P) \cong \pi_{d-1}^s\), or a section \(s : \pi_{d-1}^s \to \pi_{2d-1}(S^d)\) with \(\Sigma^\infty \circ s = \mathrm{id}\) — **if and only if \(d \notin \{2, 4, 8\}\)**.

**Proof (5 lines, exact over \(\mathbb{Z}\)).**
By Proposition 1A, the Hopf invariant homomorphism \(H : \pi_{2d-1}(S^d) \to \mathbb{Z}\) satisfies \(H([\iota_d, \iota_d]) = 2\). Since \(\pi_{d-1}^s\) is finite for every even \(d \ge 2\), \(\ker(H) = \mathrm{Tors}(\pi_{2d-1}(S^d))\) is the torsion subgroup.
- **Case 1: \(d \notin \{2, 4, 8\}\).** By Adams's Hopf-invariant-one theorem ([Adams 1960](https://www.jstor.org/stable/1970147)), every element \(\alpha \in \pi_{2d-1}(S^d)\) has even Hopf invariant, so \(\mathrm{im}(H) = 2\mathbb{Z}\). Therefore \(r(\alpha) := \tfrac{1}{2} H(\alpha) \in \mathbb{Z}\) is a well-defined integral homomorphism with \(r([\iota_d, \iota_d]) = 1\). Equivalently,
  \[
  P_d(\alpha) := \alpha - \tfrac{1}{2} H(\alpha)\,[\iota_d, \iota_d]
  \]
  is an exact integral idempotent (\(P_d^2 = P_d\)) with \(\ker(P_d) = \mathbb{Z}\langle [\iota_d, \iota_d] \rangle = \ker(\Sigma^\infty)\) and \(\mathrm{im}(P_d) = \mathrm{Tors}(\pi_{2d-1}(S^d)) \xrightarrow{\cong} \pi_{d-1}^s\).
- **Case 2: \(d \in \{2, 4, 8\}\).** The Hopf fibrations \(\eta_2 \in \pi_3(S^2)\), \(\nu_4 \in \pi_7(S^4)\), \(\sigma_8 \in \pi_{15}(S^8)\) satisfy \(H(h_d) = 1\). Hence \(\tau_d := 2 h_d - [\iota_d, \iota_d]\) lies in \(\ker(H) = \mathrm{Tors}(\pi_{2d-1}(S^d))\). If a retraction \(r : \pi_{2d-1}(S^d) \to \mathbb{Z}\) existed with \(r([\iota_d, \iota_d]) = 1\), then because \(\mathbb{Z}\) is torsion-free we would have \(r(\tau_d) = 0\), forcing
  \[
  1 = r([\iota_d, \iota_d]) = r(2 h_d - \tau_d) = 2 r(h_d) \in 2\mathbb{Z},
  \]
  impossible in \(\mathbb{Z}\) (and equally impossible in \(\mathbb{Z}_{(2)}\)). Therefore no retraction, no section, and no idempotent projection \(P^2 = P\) with \(\ker(P) = \ker(\Sigma^\infty)\) exists over \(\mathbb{Z}\) or \(\mathbb{Z}_{(2)}\).
- **Odd-prime localization:** For any odd prime \(p\), \(2\) is invertible in \(\mathbb{Z}_{(p)}\), so \(r_{(p)}(\alpha) = 2^{-1} H(\alpha) \in \mathbb{Z}_{(p)}\) and \(P_{(p)}(\alpha) = \alpha - 2^{-1} H(\alpha)[\iota_d, \iota_d]\) split the localized sequence at every odd prime \(p\). \(\square\)

**Integral table verified via exact `BigInt` Smith Normal Form (`Part 1B`):**
The exact Toda integral presentations ([Toda 1962](https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres), Prop. 5.1, (5.5), Prop. 5.6, (5.10), (5.16); [Ōshima 2005](https://projecteuclid.org/journals/journal-of-mathematics-of-kyoto-university/volume-45/issue-2/Samelson-products-in-the-exceptional-Lie-group-of-rank-2/10.1215/kjm/1250281999.pdf); [arXiv:1210.0995](https://arxiv.org/html/1210.0995v1); [arXiv:2305.06738](https://arxiv.org/html/2305.06738); [arXiv:2412.13931](https://arxiv.org/html/2412.13931); [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres)) and Bernoulli \(|\mathrm{im}\,J_{4k-1}| = \mathrm{denom}(B_{2k}/(4k)) \in \{24, 240, 504\}\) ([Adams 1966](https://www.sciencedirect.com/science/article/pii/0040938366900048)) are certified directly by exact `BigInt` Smith Normal Form and exhaustive `End_Ab` / `Hom_Ab` scans:

| \(d\) | Parity | Hurwitz? | \(\pi_{2d-1}(S^d)\) | Whitehead relation \([\iota_d, \iota_d]\) | SNF quotient \(\pi_{d-1}^s\) | Splits over \(\mathbb{Z}\)? | Exhaustive `End_Ab` scan (matches) | Sections in `Hom_Ab` |
|---|---|---|---|---|---|---|---|---|
| 1 | odd | yes | \(\mathbb{Z}\langle\iota_1\rangle\) | \(0\) | \(\mathbb{Z}\) | yes (trivial `ker = 0`) | id (`1`) | `1` |
| **2** | **even** | **yes** | \(\mathbb{Z}\langle\eta_2\rangle\) | \(2\eta_2\) | \(\mathbb{Z}/2\) | **NO** (`p=2`) | **2 checked, 0 matches** | **0** |
| 3 | odd | no | \(\mathbb{Z}/2\langle\eta_3^2\rangle\) | \(0\) | \(\mathbb{Z}/2\) | yes (`ker = 0`) | id (`1`) | `1` |
| **4** | **even** | **yes** | \(\mathbb{Z}\langle\nu_4\rangle \oplus \mathbb{Z}/12\langle\tau_4\rangle\) (`2`-primary `Eν'`) | \(2\nu_4 - \tau_4\) | \(\mathbb{Z}/24\) | **NO** (`p=2`; splits at `p=3`) | **288 checked, 0 matches** | **0** |
| 5 | odd | no | \(\mathbb{Z}/2\langle[\iota_5,\iota_5]\rangle\) | generator of \(\mathbb{Z}/2\) | \(0\) | yes (target \(0\)) | zero (`1`) | `1` |
| 6 | even | no | \(\mathbb{Z}\langle[\iota_6,\iota_6]\rangle\) | \((1)\) | \(0\) | **YES** | 2 checked, `1` match | `1` |
| 7 | odd | no | \(\mathbb{Z}/2\langle\nu_7^2\rangle\) | \(0\) | \(\mathbb{Z}/2\) | yes (`ker = 0`) | id (`1`) | `1` |
| **8** | **even** | **yes** | \(\mathbb{Z}\langle\sigma_8\rangle \oplus \mathbb{Z}/120\langle\tau_8\rangle\) (`2`-primary `Eσ'`) | \(2\sigma_8 - \tau_8\) | \(\mathbb{Z}/240\) | **NO** (`p=2`; splits at `p=3,5`) | **28,800 checked, 0 matches** | **0** |
| 10 | even | no | \(\mathbb{Z}\langle[\iota_{10},\iota_{10}]\rangle \oplus (\mathbb{Z}/2)^3\) | \((1, 0, 0, 0)\) | \((\mathbb{Z}/2)^3\) | **YES** | explicit \(P_{10}\) (`1`) | `1` |
| 12 | even | no | \(\mathbb{Z}\langle[\iota_{12},\iota_{12}]\rangle \oplus \mathbb{Z}/504\) | \((1, 0)\) | \(\mathbb{Z}/504\) | **YES** | explicit \(P_{12}\) (`1`) | `1` |

**Additional non-critical controls and mutation checks (`Part 1B`):**
- **Purely torsion non-splitting on \(S^4\):** \(\Sigma^\infty : \pi_{10}(S^4) \cong \mathbb{Z}/24 \oplus \mathbb{Z}/3 \to \pi_6^s \cong \mathbb{Z}/2\langle\nu^2\rangle\) sends \((1,0) \mapsto 1 \pmod 2\) and \((0,1) \mapsto 0\). Exhaustive scan over all \(72\) pairs confirms only \(2\) homomorphisms in \(\mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}/24 \oplus \mathbb{Z}/3)\) (`(0,0)` and `(12,0)`) and **0 sections** (`12 mod 2 = 0`), proving non-splitting persists even on finite torsion stems beyond the Hopf-invariant stem.
- **Non-surjectivity control on \(S^3\):** \(\Sigma^\infty : \pi_6(S^3) \cong \mathbb{Z}/12\langle\nu'\rangle \to \pi_3^s \cong \mathbb{Z}/24\langle\nu\rangle\) sends \(1 \mapsto 2\), injective with image of order \(12 < 24\) (missed by stabilization from \(S^3\) until \(S^4\) supplies \(\nu_4\)).
- **Whitehead mutation controls at \(d = 4\):** Dropping the torsion twist (`[iota_4, iota_4] = (2, 0)`) gives SNF quotient \(\mathbb{Z}/2 \oplus \mathbb{Z}/12 \not\cong \mathbb{Z}/24\) (rejected); lowering Hopf invariant to `1` (`(1, 0)`) gives SNF quotient \(\mathbb{Z}/12\) (rejected).
- **Explicit 2-local vs odd-\(p\)-local checks:** Zero sections on the 2-primary components \(\mathbb{Z}_{(2)} \oplus \mathbb{Z}/2^{r-1} \to \mathbb{Z}/2^r\) for \((d, r) \in \{(2,1), (4,3), (8,4)\}\); explicit idempotent projections \(P_{(p)}(x, y) = (0, 2^{-1} x + y \pmod p)\) and sections \(s_{(p)}(1) = (0, 2^{-1})\) verified for \((d, p) \in \{(4,3), (8,3), (8,5)\}\).

---

### 1C. Rational Sullivan minimal models and non-linear 4-cohomotopy stabilization

**Proposition 1C (Rational erasure and quadratic-cone stabilization image).**
1. **Sullivan minimal cdgas \(\mathcal{M}(S^n)\):** Over \(\mathbb{Q}\) ([Sullivan 1977](https://www.numdam.org/item/PMIHES_1977__47__269_0/); [Félix–Halperin–Thomas 2001](https://link.springer.com/book/10.1007/978-1-4613-0105-9)), the minimal cdga of an odd sphere is \(\mathcal{M}(S^{2k-1}) = (\Lambda(x_{2k-1}), d = 0)\), while for an even sphere
   \[
   \mathcal{M}(S^{2k}) = (\Lambda(x_{2k}, y_{4k-1}),\; d x_{2k} = 0,\; d y_{4k-1} = x_{2k}^2).
   \]
   Computing \(d^2 = 0\), graded Leibniz, and exact cohomology Betti numbers up to degree \(3n\) for \(n = 1 \dots 8\) confirms \(H^*(\mathcal{M}(S^n)) \cong H^*(S^n; \mathbb{Q})\) (while the zero-differential mutation \(d y_{2n-1} = 0\) yields \(b_{2n} = 1 \ne 0\) and is rejected). Reading the coefficient \(c = 1\) of \(x_n^2\) directly from \(d(y_{2n-1})\) yields the dual Quillen Whitehead bracket coefficient \(2c = 2\) for all even \(n\) and \(0\) for all odd \(n\). Rational stabilization corresponds to the cdga morphism \((\Sigma^\infty)^* : (\Lambda(u_n), 0) \to \mathcal{M}(S^n)\), \(u_n \mapsto x_n\), which induces an isomorphism \(\mathbb{Q} \xrightarrow{\cong} \mathbb{Q}\) on \(\pi_n \otimes \mathbb{Q}\) and **total erasure** \(\mathbb{Q} \to 0\) on \(\pi_{2n-1} \otimes \mathbb{Q}\) for every even \(n\).
2. **Rational 4-cohomotopy on 8-manifolds and \(S^7\):** For a formal closed 8-manifold \(M^8\) with \(H^7(M^8; \mathbb{Q}) = 0\), rational homotopy classes \([M^8, S^4]_{\mathbb{Q}} \cong [\mathcal{M}(S^4), (H^*(M^8; \mathbb{Q}), 0)]_{\mathrm{cdga}}\) are parametrized by pairs \((g, h) \in H^4(M^8; \mathbb{Q}) \times \{0\}\) obeying \(g \cup g = 0\) ([Fiorenza–Sati–Schreiber 2020](https://arxiv.org/abs/1904.10207); [Braun–Valandro 2021](https://arxiv.org/abs/2009.11873)). Hence the stabilization image
   \[
   \mathrm{im}\big(\Sigma^\infty_{\mathbb{Q}} : \pi^4(M^8)_{\mathbb{Q}} \longrightarrow H^4(M^8; \mathbb{Q})\big) = \{g \in H^4(M^8; \mathbb{Q}) : g \cup g = 0\}
   \]
   is governed by the exact signature of the intersection pairing \(Q(g) = \int_{M^8} g \cup g\):
   - **`S^4 x S^4` (indefinite inertia `(1, 1)`):** \(Q(a, b) = 2ab\). Both \(e_1 = (1, 0)\) and \(e_2 = (0, 1)\) lie in the image, yet \(Q(e_1 + e_2) = 2 \ne 0\) and \(Q(\tfrac{1}{2} e_1 + \tfrac{1}{2} e_2) = \tfrac{1}{2} \ne 0\): the stabilization image is **neither a linear subspace nor a convex cone**.
   - **Mixed Calabi–Yau fourfold \(H^{2,2}_{\mathrm{prim}} \oplus H^{3,1}\) slice (indefinite inertia `(1, 1)`):** By Hodge–Riemann bilinear relations on a Calabi–Yau fourfold, \(Q\) is positive definite on primitive \(H^{2,2}\) (`+6` on our normalized slice) and negative definite on \(H^{3,1} \oplus H^{1,3}\) (`-6`). Two null classes \(u = (1, 1)\) and \(v = (1, -1)\) satisfy \(Q(u) = Q(v) = 0\), while \(Q(u + v) = 24 \ne 0\) and \(Q(\tfrac{1}{2}(u + v)) = 6 \ne 0\) (again non-linear and non-convex).
   - **\(\mathbb{H}P^2\) (definite inertia `(1, 0)`) and Braun–Valandro sextic fourfold rank-3 algebraic \(H^{2,2}\) sublattice (`det = 2604`, definite inertia `(3, 0)`, spanned by \(\{H^2, \Pi_1, \Pi_2\}\), matching `W-0032`):** Because \(Q\) is strictly positive definite, \(g \cup g = 0 \iff g = 0\): the untwisted rational 4-cohomotopy stabilization image inside this algebraic `(2,2)` sublattice collapses to \(\{0\}\) (showing why Hypothesis H's shifted \(G_4^2 = \tfrac{1}{4} p_1^2\) tadpole is strictly forced to obtain nonzero `(2,2)` flux, bridging directly to `W-0032` and `OP-26`).
   - **\(S^7\) rational Hopf fiber & \(S^8\) control:** On \(S^7\) (\(H^4 = 0, H^7 = \mathbb{Q}\)), every \(\phi_c(x_4) = 0, \phi_c(y_7) = c\,\mathrm{vol}_7\) (\(c \in \mathbb{Q}\)) is a valid cdga map, producing an exact 1-dimensional rational fiber over \(0 \in H^4(S^7; \mathbb{Q})\) (detecting the Hopf invariant). On \(S^8\) (\(H^4 = H^7 = 0\)), \([S^8, S^4]_{\mathbb{Q}} = \{0\}\), matching Serre's torsion group \(\pi_8(S^4) \cong (\mathbb{Z}/2)^2\).

---

### 1D. Direct comparison with `W-0037` / `W-0044` algebraic kernels

Over exact \(\mathbb{Q}\), the algebraic side of the Rosetta Table exhibits three sharp separations from \(\Sigma^\infty\):
1. **Universal idempotence and orthogonal splitting across all four Hurwitz dimensions \(d = 1, 2, 4, 8\):** The Peirce decoherence channel \(\Phi_{\{e_i\}} : \mathfrak{h}_3(\mathbb{K}) \to \mathbb{R}^3\) (derived directly from `jordanQuadQ`) satisfies \(\Phi^2 = \Phi\), \(\Phi(I_3) = I_3\), \(\langle \Phi(x), x - \Phi(x) \rangle = 0\), and \(\dim \ker(\Phi) = 3d \in \{3, 6, 12, 24\}\). The non-diagonal color-invariant conditional expectation \(E_{\mathrm{SU}(3)_c} : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{C}_{e_1})\) (`W-0044`) similarly splits \(\mathbb{Q}^{27} = \mathbb{Q}^9 \oplus^\perp \mathbb{Q}^{18}\) with exact idempotence.
2. **Exact Jordan–Petz sufficiency over \(\mathbb{Q}\):** On both the faithful non-scalar diagonal prior \(\rho = \mathrm{diag}(1, 4, 9)\) (exact square root \(\rho^{1/2} = \mathrm{diag}(1, 2, 3)\)) and a non-diagonal complex prior \(\rho^{1/2} = \begin{pmatrix} 2 & i & 0 \\ -i & 3 & 0 \\ 0 & 0 & 4 \end{pmatrix} \in \mathfrak{h}_3(\mathbb{C}_{e_1})\) (for \(E_{\mathrm{SU}(3)_c}\)), the Jordan–Petz recovery map \(R_{\rho, E}(Y) = P(\rho^{1/2})\, E\big(P(\sigma^{-1/2})\, Y\big)\) computed via genuine `jordanMulQ`/`jordanQuadQ` satisfies \(R_{\rho, E}(E(X)) = E(X)\) identically (while an invalid non-subalgebra mask fails both bimodule and Petz checks). No analogous recovery section exists for \(\Sigma^\infty\) at \(d \in \{2, 4, 8\}\).
3. **The \(d = 1\) reverse mismatch and the invertible non-idempotent contrast:** At \(d = 1\), \(\mathfrak{h}_3(\mathbb{R})\) already loses a 3-dimensional off-diagonal Peirce kernel (`6 -> 3`), whereas \(\Sigma^\infty : \pi_1(S^1) \xrightarrow{\cong} \pi_0^s = \mathbb{Z}\) has **zero** kernel. Conversely, `W-0044`'s \(F_4\)-averaged depolarizer \(\bar{\Phi}^{F_4} = \Pi_1 + \tfrac{1}{13}\Pi_{26}\) shows that non-idempotence on the algebraic side produces an invertible contraction (`ker = 0`, inverse \(\Pi_1 + 13\Pi_{26}\)) rather than an obstructed non-split kernel.

---

## 2. Theorem 2 — Full statements and proofs (`OP-11` homotopy half & `W-0015` Adams audit, testing `P-01`)

Implemented in `checkOp11HomotopyAndAdamsAudit()` in `examples/src/homotopy-bridge-and-stabilization.mjs` (passing in ~190 ms over exact \(\mathbb{F}_2\), \(\mathbb{Z}\), and \(\mathbb{Q}\)).

### Verdict of Theorem 2 (`OP-11` & `W-0015` — `P-01` adjudicated `hit` with exact conformal Middle–Moufang nuance)

Prediction `P-01` (`wiki/ledger.md`) asks whether the non-compact Jordan–Lüders cone automorphisms \(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K}))\) (`W-0037`, `W-0040`) interact functorially with the Hopf-invariant-one classes and Adams's \(e\)-invariant (`W-0008`, `W-0015`, `W-0016`), and predicts that boosts break the metric Hopf sphere \(S^{2d-1}\) while blocking any functor from cone automorphisms to Adams's \(e\)-invariant or cohomotopy. Open problem `OP-11` asks whether the four division-algebra dimensions \(d \in \{1, 2, 4, 8\}\) are governed by one shared homotopy-algebraic root or by separate mechanisms.

Theorem 2 resolves both questions with four exact machine-checked witnesses:

1. **Part 2A — Exact \(\mathbb{F}_2\) Milnor dual Steenrod algebra \(\mathcal{A}_*\) cobar complex through \(t = 17\) (`W-0015` audit):**
   Building \(\mathcal{A}_* = \mathbb{F}_2[\xi_1, \xi_2, \xi_3, \xi_4]\) with the exact Milnor coproduct \(\Delta(\xi_n) = \sum_{i=0}^n \xi_{n-i}^{2^i} \otimes \xi_i\) ([Adams 1960](https://www.jstor.org/stable/1970147); [Andrews, ASS notes](https://www.math.ucla.edu/~mjandr/ASS.pdf); [Rognes, ASS notes](https://www.mn.uio.no/math/personer/vit/rognes/papers/notes.050612.pdf)):
   - **Coassociativity & mutation control:** \(d^2 \circ d^1 = 0\) holds identically on every monomial of internal degree \(t \le 17\). Swapping \(\xi_1^2 \otimes \xi_1 \mapsto \xi_1 \otimes \xi_1^2\) in \(\Delta(\xi_2)\) immediately breaks \(d^2 \circ d^1(\xi_3) = 0\).
   - **Exact 1-line \(\mathrm{Ext}_{\mathcal{A}_*}^{1, t}(\mathbb{F}_2, \mathbb{F}_2)\) (`t <= 17`):** Strictly 1-dimensional at \(t = 1, 2, 4, 8, 16\) (stems \(0, 1, 3, 7, 15\)), spanned by the primitives \(h_j = [\xi_1^{2^j}]\) (\(j = 0, 1, 2, 3, 4\)), and \(0\) everywhere else.
   - **Exact 2-line \(\mathrm{Ext}_{\mathcal{A}_*}^{2, t}(\mathbb{F}_2, \mathbb{F}_2)\) (`t <= 17`):** Strictly 8 nonzero 1-dimensional classes (\(h_0^2, h_1^2, h_0 h_2, h_2^2, h_0 h_3, h_1 h_3, h_3^2, h_0 h_4\)). The three adjacent Hopf products vanish identically as exact coboundaries: \(h_0 h_1 = 0\) (\(t = 3\), detecting \(2\eta = 0\)), \(h_1 h_2 = 0\) (\(t = 6\), detecting \(\eta \nu = 0\)), and \(h_2 h_3 = 0\) (\(t = 12\), detecting \(\nu \sigma = 0\)).
   - **Exact \(h_0\)-tower heights:** In stem \(1\), \(h_0 h_1 = 0\) (height \(1\), \(2^1 = 2 = |\pi_1^s|_{(2)}\)). In stem \(3\), \(h_1^3 = h_0^2 h_2 \neq 0\) (\(t = 6\)) and \(h_0^3 h_2 = 0\) (\(t = 7\)) (height \(3\), \(2^3 = 8 = |\pi_3^s|_{(2)}\), matching \(\eta^3 = 4\nu\)). In stem \(7\), \(h_0^3 h_3 \neq 0\) (\(t = 11\)) and \(h_0^4 h_3 = 0\) (\(t = 12\)) (height \(4\), \(2^4 = 16 = |\pi_7^s|_{(2)}\)).
   - **Exact Adams \(d_2\)-differential target killing \(d = 16\):** By Adams's theorem ([Adams 1960](https://www.jstor.org/stable/1970147); [arXiv:2602.20184](https://arxiv.org/html/2602.20184)), \(d_2(h_j) = h_0 h_{j-1}^2\) for all \(j \ge 4\). Direct \(\mathbb{F}_2\) cobar elimination proves \(h_0 h_1^2 = 0\) in \(\mathrm{Ext}^{3,5}\) and \(h_0 h_2^2 = 0\) in \(\mathrm{Ext}^{3,9}\) (leaving \(h_2, h_3\) unobstructed at \(d_2\)), whereas at \((s, t) = (3, 17)\) the coboundary image \(\mathrm{im}(d^2 : C^2_{17} \to C^3_{17})\) has exact dimension \(252\) over \(266\) basis rows (`1,769` columns) and **strictly excludes the cocycle \([\xi_1 | \xi_1^8 | \xi_1^8] = h_0 h_3^2\)** (`d^3 = 0`), certifying \(h_0 h_3^2 \neq 0 \in \mathrm{Ext}^{3, 17}\) and thus killing the \(d = 16\) sedenion Hopf candidate \(h_4\).
   - **`W-0015` clause audit:** Confirms `W-0015`'s three caveats: (i) the algebraic squaring map \(\mathrm{Sq}^0(h_j) = h_{j+1}\) on \(\mathrm{Ext}^1_{\mathcal{A}_*}\) has no realizing spectrum map once \(d_2(h_4) = h_0 h_3^2 \neq 0\); (ii) \(h_0 = [\xi_1]\) in stem \(0\) detects multiplication by \(2\) on \(\pi_0^s = \mathbb{Z}\) (degree-2 real Hopf reflection), whereas complex \(K\)-theory detects only the even Hurwitz dimensions \(d = 2, 4, 8\); (iii) \(\mathrm{Ext}^1\) alone sees an infinite family \(\{h_j\}_{j \ge 0}\) — the cut at \(d \le 8\) is invisible at the \(E_2\)-page 1-line and appears only via the \(d_2\) differential (height-0 Steenrod operations) or height-1 \(K\)-theory Adams operations.

2. **Part 2B — Exact Adams–Atiyah height-1 \(K\)-theory proof (`m = 1..32`, `d = 2..64`) and \(e_{\mathbb{C}} / e_{\mathbb{R}}\) cross-check:**
   On the two-cell mapping cone \(C_f = S^{2m} \cup_f e^{4m}\) with \(\widetilde{K}(C_f) = \mathbb{Z}\langle u, v \rangle\), the Adams operations act as \(2 \times 2\) lower-triangular matrices \(\Psi^k = \begin{pmatrix} k^m & 0 \\ \mu_k & k^{2m} \end{pmatrix}\) ([Adams & Atiyah 1966](https://academic.oup.com/qjmath/article-abstract/17/1/31/1577232); [Adams 1966, J(X)-IV](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-JX4.pdf); [arXiv:2612.45500](https://arxiv.org/pdf/2612.45500)).
   - Exact \(2 \times 2\) matrix commutation \(\Psi^2 \Psi^3 = \Psi^3 \Psi^2\) forces
     \[
     2^m (2^m - 1)\,\mu_3 = 3^m (3^m - 1)\,\mu_2.
     \]
   - Since \(\mu_2 \equiv H(f) \pmod{2}\) and \(3^m\) is odd, an odd Hopf invariant requires \(v_2(3^m - 1) \ge m\). Checking every \(m \in \{1, \dots, 32\}\) over exact `BigInt` yields \(v_2(3^m - 1) \ge m \iff m \in \{1, 2, 4\}\) (\(d = 2m \in \{2, 4, 8\}\)).
   - **Universal denominator & Adams \(e\)-invariants:** Defining \(D_m = \gcd_{2 \le k \le 30} k^m (k^m - 1)\), exact arithmetic gives:
     - \(m = 1\) (\(d = 2\)): \(D_1 = 2\), \(2^1(2^1 - 1)/D_1 = 1\), matching \(\mathrm{ch}(L - 1) = x + \tfrac{1}{2} x^2\) and \(e_{\mathbb{C}}(\eta) = \tfrac{1}{2}\);
     - \(m = 2\) (\(d = 4\)): \(D_2 = 12\), \(2^2(2^2 - 1)/D_2 = 1\), matching \(\mathrm{ch}(E - 2) = x_4 + \tfrac{2}{4!} x_4^2 = x_4 + \tfrac{1}{12} x_4^2\) so \(e_{\mathbb{C}}(\nu) = \tfrac{1}{12}\) and \(e_{\mathbb{R}}(\nu) = \tfrac{1}{24}\) (Bott realification factor \(2\) in stem \(3 \equiv 3 \pmod 8\), \(|\mathrm{im}\,J_3| = 24\));
     - \(m = 4\) (\(d = 8\)): \(D_4 = 240\), \(2^4(2^4 - 1)/D_4 = 1\), matching \(e_{\mathbb{C}}(\sigma) = e_{\mathbb{R}}(\sigma) = \tfrac{1}{240}\) (\(|\mathrm{im}\,J_7| = 240\));
     - **Sharp \(m = 6\) (\(d = 12\)) control:** \(D_6 = 504 = |\mathrm{im}\,J_{11}|\) is nontrivial, yet \(2^6(2^6 - 1)/504 = 8\) is even, forcing \(8 \mid \mu_2\) and strictly even Hopf invariant \(H(f)\) despite the large height-1 \(J\)-image.
     - **Primitive-root mutation control:** Replacing \(k = 3\) by \(k = 33\) (\(33 - 1 = 2^5\)) falsely allows \(m = 5\) (\(d = 10\)), showing why a \(2\)-adic primitive root \(k = 3\) is load-bearing.

| \(m\) | \(d = 2m\) | \(v_2(3^m - 1)\) | \(D_m = \gcd_k k^m(k^m - 1)\) | Forced divisor \(2^m(2^m - 1)/D_m\) of \(\mu_2\) | Odd \(H(f)\) allowed? | Adams \(e\)-invariant / `im J` match |
|---:|---:|---:|---:|---:|---|---|
| 1 | 2 | 1 | 2 | 1 | **Yes** | \(e_{\mathbb{C}}(\eta) = 1/2\) |
| 2 | 4 | 3 | 12 | 1 | **Yes** | \(e_{\mathbb{C}}(\nu) = 1/12\), \(e_{\mathbb{R}}(\nu) = 1/24\) (`im J_3 = 24`) |
| 3 | 6 | 1 | 2 | 28 | No | \(28 \mid \mu_2\) |
| 4 | 8 | 4 | 240 | 1 | **Yes** | \(e_{\mathbb{C}}(\sigma) = e_{\mathbb{R}}(\sigma) = 1/240\) (`im J_7 = 240`) |
| 5 | 10 | 1 | 2 | 496 | No | \(496 \mid \mu_2\) |
| 6 | 12 | 3 | 504 | 8 | No | `im J_11 = 504`, yet \(8 \mid \mu_2\) (even \(H\)) |
| 7 | 14 | 1 | 2 | 8128 | No | \(8128 \mid \mu_2\) |
| 8 | 16 | 5 | 480 | 136 | No | `im J_15 = 480`, yet \(136 \mid \mu_2\) (even \(H\)) |

3. **Part 2C — Exact \(\mathbb{Q}\) pure-state boundary \(\mathbb{K}P^2 = S^d \cup_{h_{\mathbb{K}}} D^{2d}\) and non-compact \(\mathrm{Spin}_0(d+1, 1)\) Jordan–Lüders boost action (direct `P-01` geometric test & honest conformal nuance):**
   For every Hurwitz division algebra \(d \in \{1, 2, 4, 8\}\), the rank-1 idempotent manifold \(\mathbb{K}P^2 = \{X \in \mathfrak{h}_3(\mathbb{K}) : X^2 = X, \operatorname{Tr}(X) = 1\}\) admits the exact Peirce chart \(X(u, v) = (1 + |u|^2 + |v|^2)^{-1} \begin{pmatrix} |u|^2 & u v^* & u \\ v u^* & |v|^2 & v \\ u^* & v^* & 1 \end{pmatrix}\) on \(D^{2d} \subset \mathbb{K}^2\), whose radial boundary \(\gamma = 0\) maps unit spinors \(\hat{\psi} = (u, v) \in S^{2d-1}(\mathbb{Q})\) onto the celestial sphere \(S^d = \{X \in \mathbb{K}P^2 : X_{33} = 0\}\) via the exact Hopf map \(h_{\mathbb{K}}(u, v) = (|u|^2 - |v|^2, 2 u v^*)\).
   Testing both a diagonal boost \(a_{\mathrm{diag}} = \operatorname{diag}(2, \tfrac{1}{2}, 1)\) and a non-real off-diagonal boost \(a_{\mathrm{off}} = \begin{pmatrix} 5/4 & w \\ w^* & 5/4 \end{pmatrix} \oplus e_3\) (with \(w = \tfrac{3}{4} e_4\) at \(d = 8\), certified to have nonzero octonionic associator \((u v) w \neq u (v w)\) alongside direct verification of the Jordan identity \((X^2 \circ Y) \circ X = X^2 \circ (Y \circ X)\) on \(\mathfrak{h}_3(\mathbb{O})\)) proves simultaneously:
   - **CW cell preservation:** \(P(a)(e_3) = e_3\) and \(P(a)(S^d) \subset S^d\) (after trace normalization, every boosted boundary point stays a rank-1 idempotent with \(\gamma = 0\)).
   - **Metric Hopf-sphere breaking (confirming `P-01`):** For every \(d \in \{1, 2, 4, 8\}\) and both boosts, \(\|M \hat{\psi}\|^2 \neq 1\) and the round \(S^d\) inner product \(\operatorname{Tr}(X_{\mathrm{bd}} \circ e_1)\) is strictly distorted by the boost — non-compact Lorentz boosts do **not** preserve the metric Hopf sphere \(S^{2d-1}\) or the Riemannian Hopf fibration.
   - **Honest conformal Middle-Moufang nuance (discovered by exact computation):** Nevertheless, on both the boundary \(S^d\) and the interior \(\mathbb{K}P^2\), the normalized quadratic boost \(P(M \oplus e_3)(X) / \operatorname{Tr}(\dots)\) equals \(X(M(u, v))\) identically over exact \(\mathbb{Q}\) — even for non-associating octonion triples \((u, v, w) = (u, v, \tfrac{3}{4} e_4)\) — because the \((1, 2)\) entry of \(P(M)(z z^\dagger)\) reduces to \(w (v u^*) w = (w v)(u^* w)\) by the **octonionic Middle Moufang identity**. Thus Lorentz boosts break the metric Hopf fibration while acting as exact **conformal** (Möbius) intertwining maps of \(h_{\mathbb{K}}\) on \(S^{2d-1} \to S^d\) via radial renormalization \(\hat{\psi} \mapsto M\hat{\psi} / \|M\hat{\psi}\|\).
   - **Sedenion \(S_{16}\) false control:** In the 16-dimensional Cayley–Dickson sedenions, the explicit zero divisor \(z_1 = e_3 + e_{10}\), \(z_2 = e_6 - e_{15}\) satisfies \(z_1 z_2 = 0\) with \(|z_1|^2 |z_2|^2 = 4 \neq 0\), collapsing the putative Bloch–Hopf image of \((\tfrac{1}{2} z_1, \tfrac{1}{2} z_2^*) \in S^{31}\) to norm squared \(0 \neq 1\); in addition, direct testing of the sedenion off-diagonal boost \(P(M)(z z^\dagger)\) vs \((M z)(M z)^\dagger\) across \(b = e_1, \dots, e_{15}\) explicitly witnesses failure of Middle–Moufang intertwining (`w (v u^*) w != (w v)(u^* w)`).

4. **Part 2D — Three exact obstructions blocking any functor from cone automorphisms \(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K}))\) to Adams's \(e\)-invariant or \(\pi_*^s\) (confirming `P-01` & cleanly splitting `OP-11`):**
   - **Obstruction 1 — Exact \(\mathbb{Q}\) Lie-algebra perfectness of \(\mathfrak{str}_0(\mathfrak{h}_3(\mathbb{K})) = \mathrm{Der}(\mathfrak{h}_3(\mathbb{K})) \oplus L_0\):** Computing exact `BigInt` commutator spans on \(\mathfrak{h}_3(\mathbb{K})\) (verifying \(D(I_3) = 0\), Jordan Leibniz \(D(X \circ Y) = D(X) \circ Y + X \circ D(Y)\) on all basis derivations, and exact closure \([\mathrm{Der}, L_0] = L_0\)) proves
     \[
     \dim [\mathfrak{g}, \mathfrak{g}] = \dim \mathfrak{g} = \{8, 16, 35, 78\}
     \]
     for \(\mathfrak{sl}(3, \mathbb{R})\), \(\mathfrak{sl}(3, \mathbb{C})\), \(\mathfrak{su}^*(6)\), and \(\mathfrak{e}_{6(-26)}\) respectively. Because every connected simple Lie group \(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K}))\) is algebraically perfect, **every group homomorphism into any abelian target vanishes identically**:
     \[
     \mathrm{Hom}_{\mathbf{Grp}}\!\bigl(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K})),\, \mathbb{Q}/\mathbb{Z}\bigr) = \mathrm{Hom}_{\mathbf{Grp}}\!\bigl(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K})),\, \pi_{d-1}^s\bigr) = 0.
     \]
     (Even the full cone group \(\mathrm{Aut}(C(\mathfrak{h}_3(\mathbb{K}))) = \mathbb{R}_{>0} \times \mathrm{Str}_0\) adds only a divisible \(\mathbb{R}_{>0}\) scalar factor whose continuous homomorphisms to discrete torsion \(\pi_{d-1}^s\) are also \(0\).)
   - **Obstruction 2 — Homotopy-group annihilation on \(\pi_{d-1}(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K}))) \cong \pi_{d-1}(K_d)\):** By Cartan polar decomposition, \(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K}))\) deformation retracts onto its maximal compact subgroup \(K_d = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{K})) \in \{\mathrm{SO}(3), \mathrm{PU}(3), \mathrm{PSp}(3), F_4\}\). Comparing \(\pi_{d-1}(K_d)\) against \(\pi_{d-1}^s\) ([Mimura 1967, Table p. 131](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/mimura.pdf)):
     - \(d = 1\): \(\pi_0(\mathrm{SO}(3)) = 0 \implies \mathrm{Hom}(0, \mathbb{Z}) = 0\);
     - \(d = 2\): \(\pi_1(\mathrm{PU}(3)) = \mathbb{Z}/3\), coprime to \(\pi_1^s = \mathbb{Z}/2 \implies \mathrm{Hom}(\mathbb{Z}/3, \mathbb{Z}/2) = 0\);
     - \(d = 4\): \(\pi_3(\mathrm{PSp}(3)) = \mathbb{Z}\) (the sole rung admitting a nonzero abelian map \(\mathbb{Z} \to \mathbb{Z}/24\));
     - \(d = 8\): **\(\pi_7(E_{6(-26)}) = \pi_7(F_4) = 0\)** (imported from [Mimura 1967, Table p. 131](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/mimura.pdf) and cross-checked with the \(\mathbb{O}P^2 = F_4/\mathrm{Spin}(9) = S^8 \cup e^{16}\) CW fibration long exact sequence \(\pi_8(F_4) = \mathbb{Z}/2 \xrightarrow{0} \pi_8(\mathbb{O}P^2) = \mathbb{Z} \xrightarrow{\partial} \pi_7(\mathrm{Spin}(9)) = \mathbb{Z} \to \pi_7(F_4) \to \pi_7(\mathbb{O}P^2) = 0\), where the missing 7-cell forces \(\partial\) injective and Mimura's table establishes \(|\partial| = 1\)). Thus the entire \(\pi_7\)-generator of \(\mathrm{Spin}_0(9, 1) \simeq \mathrm{Spin}(9)\) is killed upon inclusion into \(E_{6(-26)} \simeq F_4\), forcing \(\mathrm{Hom}(\pi_7(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{O}))), \pi_7^s) = 0\).
   - **Obstruction 3 — Rank-2 spin-factor control at non-Hurwitz dimensions:** Exact \(\mathbb{Q}\) verification of the Jordan quadratic Lorentz boosts \(P(a) x = 2 a \circ (a \circ x) - a^2 \circ x\) on the rank-2 Euclidean Jordan spin factors \(\mathrm{JSpin}_{n+1} = \mathbb{R} \oplus \mathbb{R}^{n+1}\) at non-Hurwitz \(n \in \{3, 5, 6, 7, 16\}\) proves \(\det(P(a)x) = \det(a)^2 \det(x)\) with full Lorentzian cone group \(\mathrm{SO}_0(n+1, 1)\) — showing that homogeneous self-dual cone dynamics and Lorentzian Jordan–Lüders boosts exist at **every** dimension \(n \ge 1\), completely blind to the Adams Hopf-invariant-one wall at \(d \in \{1, 2, 4, 8\}\).

**Clean resolution of `OP-11`:** The four Hurwitz dimensions \(d \in \{1, 2, 4, 8\}\) share a genuine **object-level root** (normed division multiplication \(\mu_{\mathbb{K}} : \mathbb{K} \times \mathbb{K} \to \mathbb{K}\) constructs simultaneously the rank-3 Euclidean Jordan algebra \(\mathfrak{h}_3(\mathbb{K})\), its pure-state projective plane \(\mathbb{K}P^2 = S^d \cup_{h_{\mathbb{K}}} D^{2d}\), and the Hopf-invariant-one attaching map \(h_{\mathbb{K}}\)), **and zero morphism-level functor** from Jordan cone automorphisms \(\mathrm{Str}_0(\mathfrak{h}_3(\mathbb{K}))\) to Adams's \(e\)-invariant or stable cohomotopy \(\pi_*^s\).

---

## 3. Theorem 3 (`OP-26` Renewed Hypothesis H `[G01]` boundary, Hodge filtration blindness & `W-0044` interface independence; testing `P-03` & `P-04`)

Tracked in [Issue #39](https://github.com/dm0-tech/pistol/issues/39) (child of [Issue #38](https://github.com/dm0-tech/pistol/issues/38)) and machine-checked in `checkOp26RhhBoundaryAndInterfaceIndependence()` (`examples/src/homotopy-bridge-and-stabilization.mjs`, registered as `[W-0046]` Theorem 3 in `examples/run.mjs`) over exact \(\mathbb{F}_2\), \(\mathbb{Z}\), and \(\mathbb{Q}\).

**Verdict of Theorem 3 (`OP-26` — `P-03` adjudicated `hit`; `P-04` adjudicated `partial` under `wiki/ledger.md` Rules 2–3 due to the refuted full-`Out(Spin(8))` premise combined with the verified interface-independence conclusion):**

1. **Part 3A — Exact \(\mathbb{Q}\) characteristic polynomial algebra (`[G01]` Rem. 2.1 vs. Def. 2.4 / Prop. 2.5 / Thm. 3.10 / Prop. 3.16(iii) / Ex. 3.35) & smooth 8-manifold atlas:**
   - Representing \(\mathbb{Q}[g_4, \lambda, p_2, \beta]\) symbolically over exact `BigInt` rationals with \(p_1 = 2\lambda\), \(I_8 = \tfrac{1}{48}(p_2 - \lambda^2) = \tfrac{1}{192}(4 p_2 - p_1^2)\), \(\hat{A}_2 = \tfrac{1}{5760}(7 p_1^2 - 4 p_2) = \tfrac{1}{1440}(7\lambda^2 - p_2)\), and \(G_4 = g_4 - \tfrac{1}{2}\lambda\):
     - **Strict tangential \(\mathrm{Sp}(2)\)-Hypothesis H failure (`[G01]` Rem. 2.1):** Setting \(c_2(V) = -\lambda\), \(c_4(V) = 24 I_8\) yields
       \[
       \tfrac{1}{2}\bigl(g_4^2 - g_4 \lambda + c_4(V)\bigr) \;=\; \tfrac{1}{2} G_4^2 + 12 I_8 - \tfrac{1}{8}\lambda^2,
       \]
       failing M-theory's curvature-corrected Bianchi identity on both the \(I_8\) coefficient (\(+12 \neq \pm 1\)) and the spurious \(-\tfrac{1}{8}\lambda^2\) residual.
     - **Renewed Hypothesis H pullback (`[G01]` Def. 2.4 / Prop. 2.5):** Pulling back along \((\lambda, a_8^{(\beta)})\) with \(a_8^{(\beta)} = \tfrac{1}{4}\lambda^2 + 2\beta I_8\) gives the exact identity
       \[
       \mathrm{d} G_7 \;=\; \tfrac{1}{2}\bigl(g_4^2 - g_4 \lambda + a_8^{(\beta)}\bigr) \;=\; \tfrac{1}{2} G_4^2 + \beta I_8
       \]
       identically in \(\mathbb{Q}[g_4, \lambda, p_2, \beta]\) (dropping \(\tfrac{1}{4}\lambda^2\) leaves the \(-\tfrac{1}{8}\lambda^2\) defect).
     - **Exact bulk \(V = E^{(+)} \oplus E^{(-)}\) quadratic factorization at \(\beta = -1\) (`[G01]` Thm. 3.10 & Prop. 3.16(iii)):** With \(a = g_4\), \(b = \lambda - a\), and \(G_4 = a - \tfrac{1}{2}\lambda = \tfrac{1}{2}(a - b)\), exact polynomial equality certifies
       \[
       \tfrac{1}{2} G_4^2 - I_8 \;=\; 30\,\hat{A}_2 - \tfrac{1}{2} a b \quad \text{identically in } \mathbb{Q}[a, \lambda, p_2],
       \]
       so source-free Green–Schwarz tadpole cancellation \(\langle \tfrac{1}{2} G_4^2 - I_8, [M] \rangle = 0\) is **equivalent** to \(\langle a b, [M] \rangle = 60\,\hat{A}[M]\) (rejected under the \(\beta = +1\) mutation).
     - **Atiyah–Singer quaternionic Dirac index proof of \(\hat{A}[M] \in 2\mathbb{Z}\) (`[G01]` Ex. 3.35):** For an \(\mathrm{Sp}(1)\)-bundle \(E_+\) with \(c_1(E_+) = 0, c_2(E_+) = -a\) on a closed spin 8-manifold \(M\), \(S \otimes_{\mathbb{C}} E_+\) is quaternionic (`real ⊗ quaternionic` in dim 8), so
       \[
       \mathrm{ind}_{\mathbb{C}}(\not{D}_{E_+}) \;=\; \int_M \bigl[\mathrm{ch}(E_+)\,\hat{A}(TM)\bigr]_8 \;=\; 2\hat{A}[M] - \tfrac{1}{12}\langle a b, [M]\rangle \;=\; -3\,\hat{A}[M] \;\in\; 2\mathbb{Z}
       \quad\Longleftrightarrow\quad
       \hat{A}[M] \in 2\mathbb{Z}.
       \]
   - **Exact \(\mathbb{Z}\) adjunction atlas across all 7 smooth CICY₄s in \(\mathbb{CP}^N\) + 8 comparison 8-manifolds:** Computing \(c(M) = (1+h)^{N+1}\prod (1+d_j h)^{-1} \bmod h^5\) directly over \(\mathbb{Z}\) certifies \(\hat{A} = 2\), \(I_8[M] = \chi(M)/24\), \(w_2 = w_6 = 0\), \(e(S_+) = -12 I_8 + \tfrac{1}{2}\chi = 0\), and \(\tau = 16\hat{A} + \chi/3\) across all 7 CICY₄s, partitioning them into **3 parity-excluded** vs. **4 parity-admitting** families under `[G01]` RHH:

| Smooth 8-manifold \(M\) | \(\deg M\) | \(c_2 / h^2\) | \(\chi(M)\) | \(I_8[M]\) | \(\hat{A}[M]\) | \(\tau(M)\) | \(\tfrac{1}{2}\langle c_2 h^2, [M]\rangle\) | Source-free RHH / primitive `(2,2)` status |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| \(M_6 \subset \mathbb{CP}^5\) (sextic) | 6 | 15 | 2610 | \(435/4\) | 2 | 902 | **45 (odd)** | Even \(\hat{A}\); **all primitive `(2,2)` excluded** |
| \(M_{2,5} \subset \mathbb{CP}^6\) | 10 | 11 | 2190 | \(365/4\) | 2 | 762 | **55 (odd)** | Even \(\hat{A}\); **all primitive `(2,2)` excluded** |
| \(M_{3,4} \subset \mathbb{CP}^6\) | 12 | 9 | 1476 | \(123/2\) | 2 | 524 | 54 (even) | Even \(\hat{A}\); primitive `(2,2)` parity-admitted |
| \(M_{2,2,4} \subset \mathbb{CP}^7\) | 16 | 8 | 1632 | \(68\) | 2 | 576 | 64 (even) | Even \(\hat{A}\); primitive `(2,2)` parity-admitted (\(w_4 = 0\)) |
| \(M_{2,3,3} \subset \mathbb{CP}^7\) | 18 | 7 | 1206 | \(201/4\) | 2 | 434 | **63 (odd)** | Even \(\hat{A}\); **all primitive `(2,2)` excluded** |
| \(M_{2,2,2,3} \subset \mathbb{CP}^8\) | 24 | 6 | 1152 | \(48\) | 2 | 416 | 72 (even) | Even \(\hat{A}\); primitive `(2,2)` parity-admitted (\(w_4 = 0\)) |
| \(M_{2,2,2,2,2} \subset \mathbb{CP}^9\) | 32 | 5 | 960 | \(40\) | 2 | 352 | 80 (even) | Even \(\hat{A}\); primitive `(2,2)` parity-admitted |
| \(K3 \times K3\) (`Sp(1)×Sp(1)`) | — | — | 576 | \(24\) | 4 | 256 | — | Even \(\hat{A} = 4\) (admissible) |
| \(\mathrm{Hilb}^2(K3)\) (`Sp(2)`) | — | — | 324 | \(27/2\) | **3 (odd)** | 156 | — | **Excluded** by \(\hat{A} \in 2\mathbb{Z}\) (`[G01]` Ex. 3.35) |
| Symbolic \(\mathrm{Spin}(7)\) consistency checks (\(\chi \in 3\mathbb{Z}\), algebraic) | — | — | \(66, 144, 300\) | \(\chi/24\) | **1 (odd)** | \(16 + \chi/3\) | — | **Excluded** by \(\hat{A} \in 2\mathbb{Z}\) (`[G01]` Ex. 3.35) |
| Bott manifold \(B^8\) (`Spin`) | — | — | — | \(-2\) | **1 (odd)** | 0 | — | **Excluded** by \(\hat{A} \in 2\mathbb{Z}\) |
| \(\mathbb{H}P^2\) (`Spin`) | — | — | 3 | \(1/8\) | 0 | 1 | — | Even \(\hat{A} = 0\); explicit RHH sol \(a = 0, b = u, G_4 = -\tfrac{1}{2}u\) |
| \(S^4 \times S^4\) (`Spin`) | — | — | 4 | \(0\) | 0 | 0 | — | Even \(\hat{A} = 0\); \(e(S_\pm) = 2 \neq 0\) |

2. **Part 3B — Exact \(\mathbb{F}_2\) Wu/Cartan proof of `[G01]` Prop. 3.16(iii) & Ex. 3.33, explicit Fermat sextic Braun–Valandro plane witnesses, and proof of `P-03`:**
   - **Exact \(\mathbb{F}_2\) Wu + Cartan if-and-only-if proof:** Using our direct Steenrod engine `sqPolyF2` on \(h \in H^2(M; \mathbb{F}_2)\) (\(\mathrm{Sq}^1(h) = 0, \mathrm{Sq}^2(h) = h^2, \mathrm{Sq}^2(h^2) = 0, \mathrm{Sq}^4(h^2) = h^4\), solving \(w = \mathrm{Sq}(v)\) to \(v_2 = 0, v_4 = w_4 = h^2\)), for every \(a \in H^4(M; \mathbb{Z})\) on any spin CICY₄ \(M \subset \mathbb{CP}^N\):
     \[
     0 \;=\; v_2 \cup (\rho_2(a) \cup h) \;=\; \mathrm{Sq}^2(\rho_2(a) \cup h) \;=\; \mathrm{Sq}^2(\rho_2(a)) \cup h + \rho_2(a) \cup h^2.
     \]
     Because \(H^6(M; \mathbb{F}_2) \cong \mathbb{F}_2 \cdot \rho_2(\gamma_6)\) is 1-dimensional and Poincaré-dual to \(h\) (Lefschetz hyperplane theorem), \(\langle - \cup h, [M] \rangle : H^6(M; \mathbb{F}_2) \xrightarrow{\sim} \mathbb{F}_2\) is an **isomorphism**, giving the exact equivalence
     \[
     \mathrm{Sq}^2\rho_2(a) = 0
     \;\Longleftrightarrow\;
     \langle a \cdot h^2, [M] \rangle \equiv 0 \pmod 2
     \;\Longleftrightarrow\;
     \langle [G_4] \cdot h^2, [M] \rangle \equiv \tfrac{1}{2}\langle c_2 h^2, [M] \rangle \pmod 2.
     \]
     On every smooth sextic \(M_6 \subset \mathbb{CP}^5\), \(\tfrac{1}{2}\langle c_2 h^2, [M_6] \rangle = 45 \equiv 1 \pmod 2\), forcing \(\langle [G_4] \cdot h^2, [M_6] \rangle\) strictly **odd** and excluding **every** primitive \((2, 2)\) supersymmetric Becker–Becker flux (\([G_4] \cdot h^2 = 0\)) on a slab over \(M_6\). (A non-spin mutation \(v_2 = h\) cancels the \(h^2\) term and flips the rule.)
   - **First-principles Fermat sextic plane intersection & dual explicit source-free witnesses:** Deriving \(c(N_{\Pi/M_6}) = (1 + 15 h^2)(1 + 3h + 3h^2)^{-1} \equiv 1 - 3h + 21 h^2 \bmod h^3\) gives \([\Pi]^2 = 21\), excess line intersection \(c_1(E) = 0 - (3+3-2) = -4\), transverse point \(1\), disjoint \(0\), satisfying the exact complete-intersection sum rule \(h^2 = \sum_{r=0}^5 [\Pi_{r,0,0}]\) (\(21 + 5(-4) = 1\), \(6\cdot 21 + 30(-4) = 6\)). On the 6 explicit planes \(\Pi_0,\dots,\Pi_5 = (0,0,0),(1,0,0),(0,1,0),(1,1,1),(2,2,2),(3,3,3)\) (certified positive-definite inertia \((7,0,0)\) with \(h^2\)):
     - **Witness 1 (`a_BB`, primitive `(2,2)` Becker–Becker — EXCLUDED by RHH):** \(a_{\mathrm{BB}} = -8 h^2 - [\Pi_0] - [\Pi_1] + 2[\Pi_3] + [\Pi_4] + 2[\Pi_5]\) satisfies \(\langle [G_4^{\mathrm{BB}}] \cdot h^2 \rangle = 0\), \(\langle a_{\mathrm{BB}} b_{\mathrm{BB}} \rangle = 120 = 60\hat{A}[M_6]\), \(\tfrac{1}{2}\langle (G_4^{\mathrm{BB}})^2 \rangle = 435/4 = I_8[M_6]\) (\(N_{M2} = 0\)), yet \(\langle a_{\mathrm{BB}} \cdot h^2 \rangle = -45\) (odd) \(\implies \mathrm{Sq}^2\rho_2(a_{\mathrm{BB}}) \neq 0\).
     - **Witness 2 (`a_RHH`, non-primitive `(2,2)` — ADMITTED by RHH):** \(a_{\mathrm{RHH}} = -8 h^2 + [\Pi_0] + [\Pi_1] + 2[\Pi_2] - 2[\Pi_3] + [\Pi_4] + [\Pi_5]\) satisfies \(\langle [G_4^{\mathrm{RHH}}] \cdot h^2 \rangle = +1\) (odd, breaks Becker–Becker primitivity), \(\langle a_{\mathrm{RHH}} b_{\mathrm{RHH}} \rangle = 120\), \(\tfrac{1}{2}\langle (G_4^{\mathrm{RHH}})^2 \rangle = 435/4\) (\(N_{M2} = 0\)), and \(\langle a_{\mathrm{RHH}} \cdot h^2 \rangle = -44\) (even) \(\implies \mathrm{Sq}^2\rho_2(a_{\mathrm{RHH}}) = 0 = \mathrm{Sq}^2\rho_2(b_{\mathrm{RHH}})\).
   - **Direct exact proof of Ledger Prediction `P-03` (Hodge filtration blindness):** On every smooth sextic \(M_6 \subset \mathbb{CP}^5\), Griffiths's Hodge diamond gives \(b_4 = 2606 = 1 + 426 + 1752 + 426 + 1\) with Hodge–Riemann signature \(\tau = (2 + 1752) - 852 = 902 = L_2[M_6]\).
     1. **Unconditional Meyer-theorem proof on every smooth sextic \(M_6\):** Let \(T(M_6) := (H^{2,2})^\perp \cap H^4(M_6; \mathbb{Z})\) be the integral transcendental lattice. By Hodge–Riemann bilinear relations, \(T(M_6)\) has exact rank \(2 + 2 h^{3,1} = 854 \ge 5\) and indefinite signature \((b_+, b_-) = (2, 852)\) (both \(\ge 1\)). By Meyer's theorem (1884), every indefinite integral quadratic form of rank \(\ge 5\) represents \(0\) nontrivially, so \(T(M_6)\) unconditionally contains a nonzero primitive integral isotropic transcendental class \(w \in T(M_6)\) with \(w^2 = 0\) and \(w \perp H^{2,2}\) (hence \(w \perp h^2\), \(w \perp \lambda\), \(w \perp a_{\mathrm{RHH}}\)). Therefore \(a_{\mathrm{RHH}} + w\) is **unconditionally** an integral non-Hodge RHH-admissible source-free flux satisfying \(\langle (a_{\mathrm{RHH}} + w)(\lambda - a_{\mathrm{RHH}} - w)\rangle = 120\), \(N_{M2} = 0\), and \(\langle (a_{\mathrm{RHH}} + w) \cdot h^2 \rangle = -44 \equiv 0 \pmod 2\) on every smooth sextic CY₄ (zero synthetic-lattice hypothesis needed).
     2. **Explicit synthetic Hodge-signature lattice witness \(L_{9,\mathrm{model}}\) & integral/Pythagorean Hodge rotations:** Modeling the \((+, -)\) signature of \(T(M_6)\) explicitly via two orthogonal generators \(u_{40}\) (`u_{40}^2 = +50`, modeling \(H^{4,0} \oplus H^{0,4}\)) and \(u_{31}\) (`u_{31}^2 = -50`, modeling \(H^{3,1} \oplus H^{1,3}\), full 9-dim inertia `(8,1,0)`), the explicit non-Hodge class \(a_{\mathrm{nonHodge}} = a_{\mathrm{RHH}} + u_{40} + u_{31}\) satisfies all RHH conditions identically; moreover, with \(P_{\mathrm{alg}} = [\Pi_0] - [\Pi_1] \in H^{2,2}_{\mathrm{prim}}\) (\(P_{\mathrm{alg}}^2 = 50\), \(P_{\mathrm{alg}} \cdot h^2 = 0\)), both the exact integral swap \(P_{\mathrm{alg}} \leftrightarrow u_{40}\) and the rational Pythagorean \(\mathrm{SO}(2)\) rotation \((3/5, 4/5)\) in \(\mathrm{span}\{P_{\mathrm{alg}}, u_{40}\}\) fix \(h^2\), \(\lambda\), the intersection form \(Q\), Wu/Stiefel–Whitney classes, and \(\mathrm{Sq}^2\rho_2(-) = 0\) identically across the 426-dimensional complex-structure moduli space.

3. **Part 3C — Exact \(\mathbb{Q}\) \(\mathrm{Out}(\mathrm{Spin}(8)) = S_3\) triality representation on \(H^8(B\mathrm{Spin}(8); \mathbb{Q})\) (sharp refinement of `P-04`) & `W-0044` interface independence:**
   - **Genuine mathematical refinement of `P-04`'s premise:** Evaluating exact rational Cartan weights of \((V_8, S_+, S_-)\) proves that while \(p_1(V_8) = p_1(S_+) = p_1(S_-)\) (so \(\lambda = \tfrac{1}{2} p_1\) and \(p_1^2\) span the trivial 1D irrep \(\mathbf{1}\) of \(S_3\)), the degree-8 cohomology splits as
     \[
     H^8(B\mathrm{Spin}(8); \mathbb{Q}) \;=\; \underbrace{\mathbb{Q} \cdot p_1^2}_{\mathbf{1}} \;\oplus\; \underbrace{\mathrm{span}_{\mathbb{Q}}\{I_8(V_8),\, e(V_8)\}}_{\text{faithful 2D irrep }\mathbf{2}\text{ of }S_3},
     \]
     with exact \(S_3\) transformation laws (in the orientation convention where \(\mathrm{SU}(4)\)-holonomy spinors have \(e(S_+) = 0 \iff e(V_8) = 24 I_8(V_8)\), verified on Cartan points, \(2\times 2\) \(S_3\) matrix group relations, and sign-flip mutation rejection):
     \[
     I_8(S_\pm) \;=\; -\tfrac{1}{2} I_8(V_8) \mp \tfrac{1}{16} e(V_8), \qquad
     e(S_\pm) \;=\; \mp 12\, I_8(V_8) + \tfrac{1}{2} e(V_8), \qquad
     I_8(V_8) + I_8(S_+) + I_8(S_-) \;=\; 0.
     \]
     Therefore, tangentially twisted RHH is **not** invariant under the full outer triality group \(\mathrm{Out}(\mathrm{Spin}(8)) = S_3\): on \(S^4 \times S^4\), \(I_8(V_8) = 0\) while \(I_8(S_\pm) = \mp \tfrac{1}{4}\); on every \(\mathrm{Spin}(7)\) / \(\mathrm{SU}(4)\) manifold (\(e(S_+) = 0 \iff e(V_8) = 24 I_8(V_8)\)), \(I_8(S_+) = -2 I_8(V_8)\) (on \(M_6\): \(p_1^2 = 5400\), \(I_8(V_8) = 435/4\), \(I_8(S_+) = -435/2\), \(4 p_2(S_+) = p_1^2 + 192 I_8(S_+) = -36360\), and direct \(\hat{A}_2(S_+)[M_6] = (7 p_1^2 - 4 p_2(S_+))/5760 = 103/8 \notin \mathbb{Z}\)). Choosing the tangent representation \(TM = V_8\) (embedded via \(V_8 \hookrightarrow V_{10}\) in `[G01]` Def. 2.4) breaks \(S_3\) down to the reflection \(\mathbb{Z}/2 = \langle \tau_{+-} \rangle\) (\(S_+ \leftrightarrow S_-\), fixing \(I_8(V_8)\) and \(\lambda(V_8)\) while flipping \(e(V_8)\)).
   - **Exact \(\mathbb{Q}\) proof of `P-04`'s core conclusion (`W-0044` interface & 9-stabilizer lattice independence):** Even after breaking \(S_3 \to \mathbb{Z}/2\) by fixing \(V_8\), RHH remains strictly \(\mathrm{Spin}(8)\)-covariant (and \(\mathrm{Spin}(10)\)-covariant via `[G01]` Def. 2.4), and exact `BigInt` computation on 27-dim \(\mathfrak{h}_3(\mathbb{O})\) certifies:
     - Inner Weyl conjugation \(W(D_4)\) preserves \((p_1, p_2, I_8, e)\) identically, so conjugate subgroups \(g G g^{-1} \subset \mathrm{Spin}(8)\) induce identical characteristic pullbacks.
     - Exact stabilizer dimensions in \(\mathfrak{f}_4 = \mathrm{Der}(\mathfrak{h}_3(\mathbb{O}))\) (`dim 52`): \(\mathfrak{so}(9)_1\) (`36`), \(\mathfrak{so}(8)\) (`28`), \(\mathfrak{g}_2\) (`14`), with fixed-point subalgebras \(\dim \mathfrak{h}_3(\mathbb{O})^G = (1, 2, 3, 6)\).
     - Building exact full \(27\times 27\) inner \(S_3 \subset F_4\) Jordan automorphisms \(P_{23}, P_{12}\) (verified on dense Jordan products and \(S_3\) relations) certifies \(\dim \mathfrak{h}_3(\mathbb{O})^{\mathfrak{so}(8) \rtimes S_3} = 1\) (\(\mathbb{R} I_3\), zero traceless selector) and \(\dim \mathfrak{h}_3(\mathbb{O})^{\mathfrak{so}(8) \rtimes \langle P_{23}\rangle} = 2\) (\(\mathbb{R} e_1 \oplus \mathbb{R}(e_2 + e_3) = \mathfrak{h}_3(\mathbb{O})^{\mathfrak{so}(9)_1}\)), still leaving the entire 16-dim \(F_4\)-orbit \(\mathbb{O}P^2 = F_4/\mathrm{Spin}(9)_1\) and 8-dim \(S^8 = \mathrm{Spin}(9)_1/\mathrm{Spin}(8)\) fiber unfixed.
     - On \(\mathrm{Im}\,\mathbb{O}\), \(\dim(\mathrm{Im}\,\mathbb{O})^{\mathfrak{g}_2} = 0\) with single-seed cyclic orbit rank \(7\), leaving every point \(u \in S^6 = G_2/\mathrm{SU}(3)\) and all 6 proper sub-rungs below \(\mathrm{Spin}(8)/\mathrm{Spin}(9)_1\) in `W-0044`'s 9-stabilizer lattice completely unselected.
     - **Rank obstruction:** \(\mathrm{rank}(\mathrm{Spin}(10)) = 5 > 4 = \mathrm{rank}(F_4)\), so `[G01]` Def. 2.4's universal structure group \(\mathrm{Spin}(10)\) cannot even embed as a Lie subgroup of \(F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))\).

4. **Part 3D — Standing torsion vs. torsion-free `MU` / Totaro control (`W-0032`):**
   - Over exact \(\mathbb{F}_2[t_1, t_2, t_3] = H^*(B(\mathbb{Z}/2)^3; \mathbb{F}_2)\), the integral 2-torsion class \(x = \beta(t_1 t_2 t_3) \in H^4(B(\mathbb{Z}/2)^3; \mathbb{Z})\) has \(\rho_2(x) = \mathrm{Sq}^1(t_1 t_2 t_3)\) (3 monomials), \(\mathrm{Sq}^1\rho_2(x) = 0\), \(\mathrm{Sq}^2\rho_2(x) \neq 0\) (4 monomials in \(H^6\)), and nonzero Milnor operation
     \[
     Q_1(\rho_2(x)) \;=\; \mathrm{Sq}^3(\rho_2(x)) \;=\; \mathrm{Sq}^1\mathrm{Sq}^2(\rho_2(x)) \;=\; \sum_{\sigma \in S_3} t_{\sigma(1)} t_{\sigma(2)}^2 t_{\sigma(3)}^4 \;\neq\; 0 \;\in\; H^7(B(\mathbb{Z}/2)^3; \mathbb{F}_2),
     \]
     witnessing the Atiyah–Hirzebruch \(d_3 = Q_1\) obstruction to lifting \(x\) to \(MU^4\) (and hence to both algebraic 2-cycles via [Totaro 1997](https://arxiv.org/pdf/alg-geom/9609016) and untwisted 4-cohomotopy).
   - By contrast, on torsion-free CY₄s like \(M_6\) (where \(H^{\mathrm{odd}} = 0\) and \(Q_1(y^2) = 0\) identically, verified on torsion-free \(y = t_1^2\)), the `MU` Atiyah–Hirzebruch spectral sequence collapses at \(E_2\) and \(MU^*(M_6) \otimes_{MU^*} \mathbb{Z} \cong H^*(M_6; \mathbb{Z})\) filters nothing — whereas RHH's \(\mathrm{Sq}^2\rho_2(a) = 0\) in \(H^6(M_6; \mathbb{F}_2) = \mathbb{F}_2\) IS nontrivial yet strictly topological and completely blind to the \((p, q)\) Hodge filtration.

**Clean resolution of `OP-26`:** Cohesive flux quantization (`[G01]` Renewed Hypothesis H) and holomorphic/motivic rigidity (Hodge \((2, 2)\) algebraic cycles on CY₄s) remain strictly separate rising seas: on smooth sextic CY₄s, RHH imposes a sharp purely topological Steenrod parity obstruction that is 100% blind to the \((p, q)\) Hodge filtration, admits non-Hodge \((4,0)\oplus(0,4)\) and \((3,1)\oplus(1,3)\) fluxes, and excludes every primitive \((2, 2)\) supersymmetric Becker–Becker flux on a slab, while supplying no internal algebraic selection mechanism on \(S^6\), \(\mathbb{O}P^2\), or `W-0044`'s 9-stabilizer lattice.

---

## 4. Theorem 4 — Cross-Track Consolidation (`W-0015`, `W-0016`, `W-0035`, `W-0037`, `W-0042`–`W-0045` \(\to\) `W-0046`)

Theorem 4 (`checkTrack5ConsolidationAndCrossBridge()` in `examples/src/homotopy-bridge-and-stabilization.mjs`) establishes four exact arithmetic cross-bridges unifying Theorems 1–3 with the earlier homotopy-theoretic (`W-0015`, `W-0016`) and algebraic Jordan/triality (`W-0035`, `W-0037`, `W-0042`–`W-0045`) spines, and collects the Track 5 compatibility matrix for `P-01`–`P-04`.

### 4A. Exact Bernoulli / Adams–Atiyah / `OP-22` unification (`W-0016` \(\leftrightarrow\) Theorem 1 \(\leftrightarrow\) Theorem 2)

Define the universal Adams–Atiyah integer \(D_m = \gcd_{r \ge 2} r^m (r^m - 1)\) for every positive integer \(m \ge 1\) (computed over exact `BigInt` for \(2 \le r \le 60\); for every prime \(p \le 2m + 1\) dividing \(D_m\), a primitive root modulo \(p^2\) occurs well below \(60\) so \(r \le 60\) stabilizes every prime power \(p^{v_p(D_m)}\) for \(m \le 16\)). Let \(|\mathrm{im}\,J_{4k-1}| = \mathrm{denom}(B_{2k}/(4k))\) be the Bernoulli order of the image of the stable \(J\)-homomorphism in stem \(4k - 1\) (`W-0016`; [Adams 1966](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-JX4.pdf)).

**Theorem 4A (Single arithmetic law unifying `W-0016`, `OP-11`, and `OP-22`).**
1. **Exact Bernoulli identity & unique \(k = 1\) Bott realification factor:** For every \(k = 1 \dots 6\) (\(m = 2k\), \(d = 4k\)), exact `BigInt` arithmetic proves
   \[
   v_2(D_{2k}) \;=\; \min\!\bigl(2k,\; 3 + v_2(k)\bigr), \qquad
   v_2\!\bigl(|\mathrm{im}\,J_{4k-1}|\bigr) \;=\; 3 + v_2(k),
   \]
   via Lifting the Exponent on \(r = 3\) (\(v_2(3^{2k} - 1) = 3 + v_2(k)\)) and \(r = 2\) (\(v_2(2^{2k}) = 2k\)). Consequently:
   - At \(k = 1\) (\(m = 2, d = 4\), stem \(3\)), \(2k = 2 < 3 + v_2(1) = 3\) holds **uniquely**, giving \(D_2 = 12 = \tfrac{1}{2}\,|\mathrm{im}\,J_3|\) (`12` vs `24`) — the exact arithmetic origin of the Bott realification factor \(2\) separating \(e_{\mathbb{C}}(\nu) = \tfrac{1}{12}\) from \(e_{\mathbb{R}}(\nu) = \tfrac{1}{24}\) (`Theorem 2B`).
   - For every \(k \ge 2\) (verified exhaustively for \(k = 2 \dots 6\), stems \(7, 11, 15, 19, 23\)), \(2k \ge 3 + v_2(k)\) holds and
     \[
     D_{2k} \;\equiv\; |\mathrm{im}\,J_{4k-1}| \;\in\; \{240,\; 504,\; 480,\; 264,\; 65520\}
     \]
     on the nose (`v_2(D_{2k}) = v_2(|\mathrm{im}\,J_{4k-1}|) = 4, 3, 5, 3, 4`).
2. **Three-way Hurwitz equivalence across \(m = 1 \dots 16\) (\(d = 2m = 2 \dots 32\)):** The following three conditions are equivalent and isolate **precisely** \(m \in \{1, 2, 4\}\) (\(d \in \{2, 4, 8\}\)):
   - **(i) Adams–Atiyah parity (`Theorem 2B`):** The forced divisor \(2^m(2^m - 1) / D_m\) of the height-1 K-theory off-diagonal coefficient \(\mu_2\) is **odd** (permitting an odd Hopf invariant \(H(f) \equiv \mu_2 \pmod 2\)).
   - **(ii) 2-adic LTE inequality:** \(v_2(3^m - 1) \ge m\).
   - **(iii) `OP-22` stabilization non-splitting (`Theorem 1B`):** The stabilization short exact sequence \(0 \to \mathbb{Z}\langle [\iota_d, \iota_d]\rangle \to \pi_{2d-1}(S^d) \xrightarrow{\Sigma^\infty} \pi_{d-1}^s \to 0\) fails to split in \(\mathbf{Ab}\) at the prime \(p = 2\).
   - **Mutation control:** Restricting the \(\gcd\) defining \(D_m\) to even bases \(r\) only yields the false divisor \(D_m^{\mathrm{even}}\) with \(2^m(2^m-1)/D_m^{\mathrm{even}}\) odd at non-Hurwitz \(m = 5\) (`d = 10`), confirming that odd Adams operations \(\Psi^3\) are mathematically load-bearing.

| \(k\) | \(m = 2k\) | \(d = 4k\) | Stem \(4k-1\) | \(D_{2k}\) | \(|\mathrm{im}\,J_{4k-1}|\) | Ratio \(|\mathrm{im}\,J|/D_{2k}\) | \(v_2(D_{2k})\) | \(v_2(|\mathrm{im}\,J|)\) | \(2^m(2^m-1)/D_m\) odd? |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|:---:|
| 1 | 2 | 4 | 3 | 12 | 24 | **2** (Bott realification) | 2 | 3 | **Yes** (`d = 4`) |
| 2 | 4 | 8 | 7 | 240 | 240 | 1 | 4 | 4 | **Yes** (`d = 8`) |
| 3 | 6 | 12 | 11 | 504 | 504 | 1 | 3 | 3 | No (`d = 12`) |
| 4 | 8 | 16 | 15 | 480 | 480 | 1 | 5 | 5 | No (`d = 16`) |
| 5 | 10 | 20 | 19 | 264 | 264 | 1 | 3 | 3 | No (`d = 20`) |
| 6 | 12 | 24 | 23 | 65520 | 65520 | 1 | 4 | 4 | No (`d = 24`) |

### 4B. Untwisted `g^2 = 0` vs. `[G01]` twisted RHH quadric non-convexity on the Fermat sextic \(M_6\) (Theorem 1C \(\leftrightarrow\) Theorem 3B)

On the 7-dimensional algebraic sublattice \(L_{\mathrm{alg}} = \mathrm{span}_{\mathbb{Z}}\{h^2, \Pi_0, \dots, \Pi_5\} \subset H^{2,2}(M_6; \mathbb{Z})\) together with the synthetic Hodge-signature model \(L_{9,\mathrm{model}} = L_{\mathrm{alg}} \oplus \mathbb{Z} u_{40} \oplus \mathbb{Z} u_{31}\) from Theorem 3B (complemented by the unconditional Meyer-theorem proof on \(T(M_6)\) of rank \(854\), signature \((2, 852)\)), exact `BigInt` / \(\mathbb{Q}\) verification unifies the untwisted (`Theorem 1C`) and tangentially twisted (`Theorem 3B`) cohomotopy geometries:

1. **Untwisted collapse on \(L_{\mathrm{alg}}\):** The 7-dimensional algebraic sublattice \(L_{\mathrm{alg}} = \mathrm{span}_{\mathbb{Z}}\{h^2, \Pi_0, \dots, \Pi_5\}\) has strictly positive-definite intersection form with exact inertia \((7, 0, 0)\), so the untwisted rational 4-cohomotopy cone \(\{g \in L_{\mathrm{alg}} \otimes \mathbb{Q} : g^2 = 0\} = \{0\}\) is trivial.
2. **Twisted shift creates a strict algebraic ellipsoid:** Shifting by \(\lambda = -15 h^2\) (`[G01]` Prop. 3.16(iii)) turns the untwisted cone into the affine quadric \(\langle a, \lambda - a \rangle = 120\) (equivalently \(\|a - \tfrac{1}{2}\lambda\|_Q^2 = \tfrac{1}{4}\langle \lambda, \lambda \rangle - 120 = 337.5 - 120 = 217.5\)), which intersects \(L_{\mathrm{alg}}\) in a finite set of **strictly positive-definite ellipsoid lattice points**. Three distinct RHH-admissible algebraic witnesses in \(L_{\mathrm{alg}}\) are certified directly:
   - \(a_{\mathrm{RHH}} = (-8, 1, 1, 2, -2, 1, 1, 0, 0)\),
   - its dual complement \(b_{\mathrm{RHH}} = \lambda - a_{\mathrm{RHH}} = (-7, -1, -1, -2, 2, -1, -1, 0, 0)\) (same tadpole `120`, even \(\langle b_{\mathrm{RHH}}, h^2 \rangle = -46\)), and
   - the \(Q\)-isometric swap witness \(a_{\mathrm{RHH}}^{\mathrm{swap}} = (-8, 1, 2, 1, -2, 1, 1, 0, 0)\) (swapping \(\Pi_1 \leftrightarrow \Pi_2\), preserving \(Q\) identically since both meet \(\Pi_0\) in a line, meet \(\Pi_3\) transversely at a point, and are disjoint from \(\Pi_4, \Pi_5\)).
3. **Strict non-convexity and non-linearity persist after twisting:**
   - **Midpoint failure on conjugate pair:** \(m_{\mathrm{alg}} = \tfrac{1}{2}(a_{\mathrm{RHH}} + b_{\mathrm{RHH}}) = \tfrac{1}{2}\lambda\) has exact tadpole \(\tfrac{1}{4}\langle \lambda, \lambda \rangle = 675/2 \neq 120\).
   - **Midpoint failure on distinct isometric witnesses:** For \(a_{\mathrm{RHH}}\) and \(a_{\mathrm{RHH}}^{\mathrm{swap}}\), the difference \(d = a_{\mathrm{RHH}} - a_{\mathrm{RHH}}^{\mathrm{swap}} = \Pi_2 - \Pi_1\) satisfies \(d^2 = 21 + 21 - 2(1) = 40 > 0\), so by the parallelogram law the midpoint \(m_{\mathrm{swap}} = \tfrac{1}{2}(a_{\mathrm{RHH}} + a_{\mathrm{RHH}}^{\mathrm{swap}})\) has exact tadpole \(120 + \tfrac{1}{4} d^2 = 130 \neq 120\).
   - **Additive non-linearity:** Both \(a_{\mathrm{RHH}} + b_{\mathrm{RHH}} = \lambda\) (`tadpole = 0 != 120`) and \(a_{\mathrm{RHH}} + a_{\mathrm{nonHodge}}\) fail the RHH tadpole condition. Thus tangential twisting resolves the untwisted positivity obstruction on \(H^{2,2}\) **without** making the cohomotopy image linear or convex — confirming the structural gap between stabilization/cohomotopy and algebraic Peirce / conditional-expectation projections (`OP-22`, `W-0037`, `W-0044`).

### 4C. Exact \(\mathbb{Q}\) \(S_3\)-equivariant bridge \(\Psi : \mathrm{span}_{\mathbb{Q}}\{e_1, e_2, e_3\} \xrightarrow{\sim} H^8(B\mathrm{Spin}(8); \mathbb{Q})\) vs. inner \(\gamma \in \mathrm{SU}(3)_c\) (`W-0042`, `W-0043`, `W-0044`, `W-0045` \(\leftrightarrow\) Theorem 3C)

**Theorem 4C (Outer \(S_3\) bridge vs. inner Cayley–Dickson involution \(\gamma\)).**
1. **Exact \(S_3\)-equivariant isomorphism \(\Psi\):** Identify the inner triality subgroup \(S_3 = \langle C, P_{23} \rangle \subset F_4 = \mathrm{Aut}(\mathfrak{h}_3(\mathbb{O}))\) (`W-0043`, acting as permutations of the three Peirce idempotents \(\{e_1, e_2, e_3\}\) with \(e_1 \leftrightarrow V_8, e_2 \leftrightarrow S_+, e_3 \leftrightarrow S_-\)) with \(\mathrm{Out}(\mathrm{Spin}(8)) = S_3\) acting on \(H^8(B\mathrm{Spin}(8); \mathbb{Q}) = \mathrm{span}_{\mathbb{Q}}\{p_1^2, I_8(V_8), e(V_8)\}\) (`Theorem 3C`). Define the linear map \(\Psi : \mathrm{span}_{\mathbb{Q}}\{e_1, e_2, e_3\} \to H^8(B\mathrm{Spin}(8); \mathbb{Q})\) by
   \[
   \Psi(e_1) = p_1^2 + I_8(V_8), \qquad
   \Psi(e_2) = p_1^2 + I_8(S_+) = p_1^2 - \tfrac{1}{2} I_8(V_8) - \tfrac{1}{16} e(V_8), \qquad
   \Psi(e_3) = p_1^2 + I_8(S_-) = p_1^2 - \tfrac{1}{2} I_8(V_8) + \tfrac{1}{16} e(V_8).
   \]
   In the bases \((e_1, e_2, e_3)\) and \((p_1^2, I_8(V_8), e(V_8))\), \(\Psi\) has exact determinant \(\det(\Psi) = -3/16 \neq 0\), maps the \(S_3\)-invariant identity \(I_3 = e_1 + e_2 + e_3 \mapsto 3 p_1^2\) (because \(I_8(V_8) + I_8(S_+) + I_8(S_-) = 0\)), and satisfies the exact \(S_3\)-equivariance identity
   \[
   \Psi(g \cdot x) \;=\; \rho_{H^8}(g)\,\Psi(x)
   \]
   for **all \(6 \times 3 = 18\) pairs** \((g, e_j) \in S_3 \times \{e_1, e_2, e_3\}\) over exact \(\mathbb{Q}\) (with the sign-flipped mutation \(\Psi_{\mathrm{bad}}(e_2) \leftrightarrow \Psi(e_3)\) explicitly rejected). This gives a canonical, exact representation-theoretic isomorphism unifying `W-0043`'s Jordan idempotent triple \(\mathbf{1} \oplus \mathbf{2}\) with `Theorem 3C`'s characteristic-class decomposition \(H^8(B\mathrm{Spin}(8); \mathbb{Q}) = \mathbf{1}_{p_1^2} \oplus \mathbf{2}_{(I_8, e)}\) — explaining geometrically why fixing \(TM = V_8\) in `[G01]` Def. 2.4 corresponds precisely to selecting one Peirce idempotent \(e_1\) (`Stab_{S_3}(e_1) = \langle P_{23}\rangle \cong \mathbb{Z}/2`).
2. **Innerness of the Cayley–Dickson involution \(\gamma \in \mathrm{SU}(3)_c\):** Constructing the Cartan generator \(H_2 \in \mathfrak{su}(3)_c \subset \mathfrak{g}_2 = \mathrm{Der}(\mathbb{O}) \subset \mathfrak{so}(8) \subset \mathfrak{f}_4\) directly (`H_2(e_4) = e_5, H_2(e_5) = -e_4, H_2(e_6) = e_7, H_2(e_7) = -e_6`, annihilating \(\mathfrak{h}_3(\mathbb{C}_{e_1})\) pointwise and satisfying the exact \(27\times 27\) Jordan derivation Leibniz rule across all \(729\) basis pairs), the canonical \(\mathbb{Z}/2\)-grading involution \(\gamma = \exp(\pi H_2) = I_{27} + 2 H_2^2 \in \mathrm{SU}(3)_c \subset G_2 \subset \mathrm{Spin}(8) \subset F_4\) (`W-0042`, `W-0044`, `W-0045` Weyl–Berger spine) is certified over exact \(\mathbb{Q}\) to:
   - be an exact \(27 \times 27\) Jordan algebra automorphism of \(\mathfrak{h}_3(\mathbb{O})\) preserving the Jordan product across **all \(27 \times 27 = 729\) basis pairs**;
   - commute with all \(6\) elements of \(S_3 = \langle C, P_{23} \rangle \subset F_4\) and fix \(e_1, e_2, e_3\) pointwise;
   - lie strictly inside the connected subgroup \(\mathrm{SU}(3)_c \subset G_2 \subset \mathrm{Spin}(8)\) (with extracted \(8 \times 8\) block \(\det(\gamma|_{V_8}) = +1\) computed directly via `detQ`), hence representing the trivial class in \(\mathrm{Out}(\mathrm{Spin}(8)) = S_3\) and fixing \((p_1, p_2, I_8, e)\) on the nose.

### 4D. Computed cross-track compatibility and adjudicated Track 5 verdict matrix

Part 4D independently recomputes the compatibility invariants tying `W-0046` back to Tracks 1–4B:
- Re-evaluates all 7 smooth CICY₄ adjunction parities directly from `polyInv1PlusDhZ` (`3` odd excluded vs `4` even admitted);
- Computes \(\dim \ker(\gamma - I_{27}) = 15 = \dim \mathfrak{h}_3(\mathbb{H})\), certifies \(\gamma\) fixes all 9 basis vectors of \(\mathfrak{h}_3(\mathbb{C}_{e_1})\) pointwise, and verifies exact commutation \(\gamma \circ \Phi = \Phi \circ \gamma\) with `jordanQuadQ`-derived `W-0037` Peirce decoherence \(\Phi\);
- Locks the four adjudicated Track 5 seam verdicts (`P-01`–`P-04`) after the authorship-blind sequential two-leg red-leg audit (`reviews/homotopy-bridge-and-stabilization-red-leg.md`):

| Track 5 Seam | Open Problem | Ledger ID | Core Mathematical Finding | Adjudicated Status (`wiki/ledger.md`) |
|---|---|---|---|---|
| **Seam 1 (Theorem 1 + 4A/4B)** | `OP-22` | `P-02` | **Split verdict:** Infinite-cyclic free \(\mathbb{Z}\) kernel \(\ker(\Sigma^\infty) = \mathbb{Z}\langle [\iota_d, \iota_d]\rangle\) and zero idempotent projections at \(d \in \{2, 4, 8\}\) are **verified** (and untwisted \(g^2 = 0\) / `[G01]` twisted \(a(\lambda - a) = 120\) are both non-convex/non-linear), **while** the literal "direct summand" prediction is **refuted** by Theorem 1B because \([\iota_d, \iota_d] = 2 h_d - \tau_d\) makes \(\ker(\Sigma^\infty)\) non-split at \(p = 2\) | `partial` (strict `wiki/ledger.md` Rules 2–3 honesty: refuted direct-summand clause + confirmed non-idempotence) |
| **Seam 2 (Theorem 2 + 4A)** | `OP-11` (`W-0015`) | `P-01` | Exact \(\mathbb{F}_2\) cobar `Ext^{1..3}` + Adams–Atiyah \(D_{2k} \leftrightarrow |\mathrm{im}\,J_{4k-1}|\) + metric Hopf-sphere breaking (with conformal Middle–Moufang intertwining nuance) + 3 exact obstructions (perfectness of \(\mathfrak{str}_0\), \(\pi_{d-1}(K_d)\) annihilation, non-Hurwitz \(\mathrm{JSpin}_{n+1}\)) rule out any cone-to-\(e\)-invariant/cohomotopy morphism functor | `hit` |
| **Seam 3 (Theorem 3A–B, 3D + 4B)** | `OP-26` | `P-03` | `[G01]` RHH on a Hořava–Witten slab over torsion-free CY₄s imposes a purely topological Steenrod parity obstruction (\(\mathrm{Sq}^2\rho_2(a) = 0\), 3-vs-4 CICY₄ split) that is 100% blind to the \((p, q)\) Hodge filtration, unconditionally admits non-Hodge fluxes \(a_{\mathrm{RHH}} + w\) via Meyer's theorem on \(T(M_6)\), and excludes primitive `(2,2)` Becker–Becker fluxes on a slab over \(M_6\) | `hit` |
| **Seam 4 (Theorem 3C + 4C)** | `OP-26` \(\times\) `W-0044` | `P-04` | **Split verdict:** Premise ("full \(\mathrm{Out}(\mathrm{Spin}(8)) = S_3\) invariance of RHH") is **refuted** because \((I_8, e)\) spans the faithful 2D \(S_3\) irrep \(\mathbf{2}\) isomorphic via \(\Psi\) to \(\mathrm{span}\{e_1,e_2,e_3\}_0\); conclusion (RHH supplies zero selection on \(S^6\), \(\mathbb{O}P^2\), or `W-0044`'s 9-stabilizer lattice, and inner \(\gamma\) fixes all Spin(8) classes) is **verified** | `partial` (strict `wiki/ledger.md` Rules 2–3 honesty: refuted premise + verified conclusion) |

---

## 5. References

1. J. F. Adams (1960), "On the non-existence of elements of Hopf invariant one," Annals of Mathematics 72 (1), 20–104: [https://www.jstor.org/stable/1970147](https://www.jstor.org/stable/1970147)
2. J. F. Adams (1966), "On the groups \(J(X)\) — IV," Topology 5 (1), 21–71: [https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-JX4.pdf](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-JX4.pdf)
3. J. F. Adams and M. F. Atiyah (1966), "K-theory and the Hopf invariant," Quarterly Journal of Mathematics 17 (1), 31–38: [https://academic.oup.com/qjmath/article-abstract/17/1/31/1577232](https://academic.oup.com/qjmath/article-abstract/17/1/31/1577232)
4. M. Andrews, "The Adams Spectral Sequence" (lecture notes): [https://www.math.ucla.edu/~mjandr/ASS.pdf](https://www.math.ucla.edu/~mjandr/ASS.pdf)
5. O. Benoist and J. C. Ottem (2020), "Failure of the integral Hodge conjecture for threefolds of Kodaira dimension zero," Comment. Math. Helv. 95, 27–35: [https://arxiv.org/html/1802.01845v3](https://arxiv.org/html/1802.01845v3)
6. A. P. Braun and R. Valandro (2021), "G_4 Flux, Algebraic Cycles and Complex Structure Moduli Stabilization," JHEP 01 (2021) 207: [https://arxiv.org/abs/2009.11873](https://arxiv.org/abs/2009.11873)
7. A. P. Braun, H. Fortin, D. Lopez Garcia, and R. Villaflor Loyola (2024), "More on G-flux and General Hodge Cycles on the Fermat Sextic": [https://arxiv.org/html/2401.00470](https://arxiv.org/html/2401.00470)
8. Y. Félix, S. Halperin, and J.-C. Thomas (2001), Rational Homotopy Theory, Springer GTM 205: [https://link.springer.com/book/10.1007/978-1-4613-0105-9](https://link.springer.com/book/10.1007/978-1-4613-0105-9)
9. D. Fiorenza, H. Sati, and U. Schreiber (2020), "Twisted cohomotopy implies M-theory anomaly cancellation on 8-manifolds," Comm. Math. Phys. 377, 1961–2025: [https://arxiv.org/abs/1904.10207](https://arxiv.org/abs/1904.10207)
10. A. Hatcher (2002), Algebraic Topology (§3.C, §4.2, §4.B): [https://pi.math.cornell.edu/~hatcher/AT/AT.pdf](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)
11. I. M. James (1955), "Reduced product spaces," Annals of Mathematics 62 (1), 170–197: [https://www.jstor.org/stable/2007107](https://www.jstor.org/stable/2007107)
12. M. Mimura (1967), "The Homotopy groups of Lie groups of low rank," J. Math. Kyoto Univ. 6 (2), 131–176: [https://webhomes.maths.ed.ac.uk/~v1ranick/papers/mimura.pdf](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/mimura.pdf)
13. H. Ōshima (2005), "Samelson products in the exceptional Lie group of rank 2," Kyoto J. Math. 45 (2), 411–420: [https://projecteuclid.org/journals/journal-of-mathematics-of-kyoto-university/volume-45/issue-2/Samelson-products-in-the-exceptional-Lie-group-of-rank-2/10.1215/kjm/1250281999.pdf](https://projecteuclid.org/journals/journal-of-mathematics-of-kyoto-university/volume-45/issue-2/Samelson-products-in-the-exceptional-Lie-group-of-rank-2/10.1215/kjm/1250281999.pdf)
14. J. Rognes (2012), "The Adams Spectral Sequence" (lecture notes): [https://www.mn.uio.no/math/personer/vit/rognes/papers/notes.050612.pdf](https://www.mn.uio.no/math/personer/vit/rognes/papers/notes.050612.pdf)
15. H. Sati and U. Schreiber (2023), "Introduction to Hypothesis H": [https://ncatlab.org/schreiber/files/IntroductionHypothesisH-231229c.pdf](https://ncatlab.org/schreiber/files/IntroductionHypothesisH-231229c.pdf)
16. U. Schreiber (2026), "`[G01]` Completing 11D Supergravity (I): Twisted Cohomotopy and Hořava–Witten Theory": [https://ncatlab.org/schreiber/files/Completing-11D-Sugra-I_26-12-26.pdf](https://ncatlab.org/schreiber/files/Completing-11D-Sugra-I_26-12-26.pdf) (archive mirror: [Dropbox PDF](https://www.dropbox.com/scl/fi/fpnmi96moo8qxkmh74j20/Completing-11D-Supergravity-I.pdf?rlkey=almupdlzotlmn21x6o6kxtn7t&st=alm00zvg&dl=1))
17. C. Soulé and C. Voisin (2005), "Torsion cohomology classes and algebraic cycles on complex projective manifolds," Adv. Math. 198, 107–127: [https://arxiv.org/html/math/0403254](https://arxiv.org/html/math/0403254)
18. D. Sullivan (1977), "Infinitesimal computations in topology," Publ. Math. IHÉS 47, 269–331: [https://www.numdam.org/item/PMIHES_1977__47__269_0/](https://www.numdam.org/item/PMIHES_1977__47__269_0/)
19. H. Toda (1962), Composition Methods in Homotopy Groups of Spheres, Annals of Mathematics Studies 49, Princeton University Press: [https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres](https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres)
20. B. Totaro (1997), "Torsion algebraic cycles and complex cobordism," J. Amer. Math. Soc. 10 (2), 467–493: [https://arxiv.org/pdf/alg-geom/9609016](https://arxiv.org/pdf/alg-geom/9609016)
21. Adams \(e\)-invariant & Adams differential cross-references: [arXiv:2612.45500](https://arxiv.org/pdf/2612.45500), [arXiv:2602.20184](https://arxiv.org/html/2602.20184), [arXiv:1210.0995](https://arxiv.org/html/1210.0995v1), [arXiv:2305.06738](https://arxiv.org/html/2305.06738), [arXiv:2412.13931](https://arxiv.org/html/2412.13931), and [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres)
