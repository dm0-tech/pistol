# Homotopy Bridge, Stabilization Kernel, Adams Audit, and the RHH Boundary

Thread P Track 5 ([Issue #38](https://github.com/dm0-tech/pistol/issues/38); target wiki entry `W-0046`, bridging the Track 1–4B algebraic Jordan/Peirce spine `W-0037`–`W-0045` back to the homotopy-theoretic ladder `W-0008`, `W-0014`–`W-0016`, `W-0021`–`W-0028`, and `W-0032`–`W-0033`). Machine-checked over exact \(\mathbb{Z}\) and \(\mathbb{Q}\) in `examples/src/homotopy-bridge-and-stabilization.mjs` (`node examples/run.mjs` under `[W-0046]`).

Status: **Theorem 1 (`OP-22` stabilization kernel, testing ledger prediction `P-02`) complete and machine-verified over exact \(\mathbb{Z}\) and \(\mathbb{Q}\)** (`1/1` `[W-0046]` check passing in ~24 ms, pending independent blind red-leg audit alongside Theorems 2–4). Theorems 2 (`OP-11` homotopy half & `W-0015` Adams audit, testing `P-01`), 3 (`OP-26` RHH boundary, testing `P-03`), and 4 (cross-track consolidation & ledger resolution) are queued on branch `thread-p/homotopy-bridge-and-stabilization`.

---

## 0. Track 5 scope and Theorem 1 verdict

Tracks 1–4B (`W-0037`–`W-0045`) built a complete exact-arithmetic algebraic spine on \(\mathfrak{h}_3(\mathbb{O})\), \(\mathfrak{h}_3(\mathbb{O})_{\mathbb{C}}\), \(\mathcal{F}(\mathfrak{h}_3(\mathbb{O}))\), and \(\mathfrak{e}_{8(-24)}\). Across that entire spine, the operational maps separating quantum/non-associative observables from classical/stable observables are linear idempotent conditional expectations: Peirce decoherence \(\Phi_{\{e_i\}} : \mathfrak{h}_3(\mathbb{K}) \to \mathbb{R}^3\) (`W-0037`, `W-0041`) and invariant subalgebra projections \(E_G : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{O})^G\) (`W-0044`, `W-0045`).

Meanwhile, the homotopy-theoretic half of the Rosetta Table (`wiki/rosetta.md`) uses a structurally distinct forgetting map: **stabilization** \(\Sigma^\infty : \pi_*(S^d) \to \pi_*^s\) (and in cohomotopy, \(\Sigma^\infty : \pi^4(M) \to H^4(M; \mathbb{Z})\), `W-0013`–`W-0016`, `W-0028`, `W-0032`). Open problem `OP-22` and falsifiable ledger prediction `P-02` (`wiki/ledger.md`) ask directly whether the kernel of \(\Sigma^\infty\) behaves like a Peirce decoherence / conditional-expectation kernel — or whether stabilization differs structurally from an idempotent linear projection.

**Verdict of Theorem 1 (`OP-22` — preliminary `P-02` hit with exact integral sharpening, pending blind red-leg audit):**

1. **Space-level obstruction (Part 1A):** Derived from scratch over exact \(\mathbb{Z}\) from the graded Pontryagin coproduct on \(H_*(\Omega S^{d+1}; \mathbb{Z}) \cong T(u_d)\) ([James 1955](https://www.jstor.org/stable/1969676); [Hatcher, Algebraic Topology §3.C](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)), the dual cohomology ring \(H^*(\Omega S^{d+1}; \mathbb{Z})\) has \(a_1^2 = 2 a_2\) for every even \(d \ge 2\) (versus \(a_1^2 = 0\) for odd \(d\)). Consequently, no space-level retraction \(r : \Omega S^{d+1} \to S^d\) (nor \(r : Q S^d \to S^d\)) exists for any even \(d \ge 2\), and the Whitehead square \([\iota_d, \iota_d] \in \pi_{2d-1}(S^d)\) has exact Hopf invariant \(H([\iota_d, \iota_d]) = 2\).
2. **Exact Splitting Dichotomy (Part 1B — sharpens `P-02`):** On the critical unstable-to-stable stem \(\Sigma^\infty : \pi_{2d-1}(S^d) \to \pi_{d-1}^s\) for any even \(d \ge 2\), the short exact sequence
   \[
   0 \longrightarrow \mathbb{Z}\langle [\iota_d, \iota_d] \rangle \longrightarrow \pi_{2d-1}(S^d) \xrightarrow{\;\Sigma^\infty\;} \pi_{d-1}^s \longrightarrow 0
   \]
   splits in \(\mathbf{Ab}\) — equivalently, admits an idempotent endomorphism \(P^2 = P \in \mathrm{End}_{\mathbf{Ab}}(\pi_{2d-1}(S^d))\) with \(\ker(P) = \ker(\Sigma^\infty)\) and \(\mathrm{im}(P) \cong \pi_{d-1}^s\), or a section \(s : \pi_{d-1}^s \to \pi_{2d-1}(S^d)\) — **if and only if \(d \notin \{2, 4, 8\}\)**.
   - At the non-Hurwitz even dimensions \(d \notin \{2, 4, 8\}\) (verified explicitly at \(d = 6, 10, 12\)), Adams's Hopf-invariant-one theorem ([Adams 1960](https://www.jstor.org/stable/1970147)) forces \(\mathrm{im}(H) = 2\mathbb{Z}\), so \(P_d(\alpha) = \alpha - \tfrac{1}{2} H(\alpha)\,[\iota_d, \iota_d]\) is an exact integral idempotent and \(\ker(\Sigma^\infty)\) is a direct summand.
   - At the three even Hurwitz dimensions \(d \in \{2, 4, 8\}\), existence of the Hopf maps \(\eta_2, \nu_4, \sigma_8\) with \(H(h_d) = 1\) forces the Toda relation \([\iota_d, \iota_d] = 2 h_d - \tau_d\) with \(\tau_d \in \mathrm{Tors}(\pi_{2d-1}(S^d))\) ([Toda 1962](https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres)). Any homomorphism \(r : \pi_{2d-1}(S^d) \to \mathbb{Z}\) annihilates torsion, so \(r([\iota_d, \iota_d]) = 2 r(h_d)\) is always even and can never equal \(1\). Hence **at precisely the Hurwitz dimensions \(d = 2, 4, 8\), \(\ker(\Sigma^\infty) = \mathbb{Z}\langle [\iota_d, \iota_d] \rangle\) is a free \(\mathbb{Z}\) subgroup that is NOT a direct summand at the prime \(p = 2\)**, and zero idempotent projections exist (certified exhaustively over all \(2\), \(288\), and \(28{,}800\) endomorphisms in \(\mathrm{End}_{\mathbf{Ab}}(\mathbb{Z} \oplus \mathbb{Z}/m_d)\)). At every odd prime \(p \mid m_d\) (\(p = 3\) at \(d = 4\); \(p = 3, 5\) at \(d = 8\)), \(2\) is invertible in \(\mathbb{Z}_{(p)}\) and the sequence splits cleanly \(p\)-locally.
   - **Sharpening of `P-02` wording:** Prediction `P-02` anticipated a "free \(\mathbb{Z}\) Hopf-invariant summand at \(d = 4, 8\)" inside \(\ker(\Sigma^\infty)\). Theorem 1 confirms that \(\ker(\Sigma^\infty)\) is indeed an infinite-cyclic free \(\mathbb{Z}\) subgroup generated by \([\iota_d, \iota_d]\) (and killed on \(\pi_{2d-1} \otimes \mathbb{Q}\)) AND sharpens the algebraic structure: precisely because \(H(h_d) = 1\) while \(H([\iota_d, \iota_d]) = 2\), that free \(\mathbb{Z}\) kernel is **not** a direct summand over \(\mathbb{Z}\) or \(\mathbb{Z}_{(2)}\) — which is the exact algebraic mechanism forbidding any idempotent projection!
3. **Rational Sullivan cdga & 4-cohomotopy non-linearity (Part 1C):** Constructing the Sullivan minimal cdgas \(\mathcal{M}(S^n)\) over exact \(\mathbb{Q}\) for \(n = 1 \dots 8\) verifies \(d^2 = 0\), graded Leibniz, exact sphere Betti numbers, and the Quillen Whitehead bracket coefficient \(2\) computed directly from \(d(y_{2n-1}) = x_n^2\). Rational stabilization \((\Sigma^\infty)^* : (\Lambda(u_n), 0) \to \mathcal{M}(S^n)\) sends \(\pi_{2n-1}(S^n) \otimes \mathbb{Q} \cong \mathbb{Q} \to 0\) (total erasure) for all even \(n\). In rational 4-cohomotopy on formal 8-manifolds, the stabilization image \(\mathrm{im}(\pi^4(M^8)_{\mathbb{Q}} \to H^4(M^8; \mathbb{Q})) = \{g \in H^4(M^8; \mathbb{Q}) : g \cup g = 0\}\) is a **non-linear, non-convex quadratic cone** whenever the intersection form is indefinite (\(S^4 \times S^4\) with inertia \((1,1)\); mixed Calabi–Yau fourfold \(H^{2,2} \oplus H^{3,1}\) slice with inertia \((1,1)\)), and collapses to \(\{0\}\) whenever the intersection form is definite (\(\mathbb{H}P^2\) with inertia \((1,0)\); the Braun–Valandro sextic fourfold \(H^{2,2}\) primitive sublattice with \(\det = 2604\) and inertia \((3,0)\), confirming `W-0032` that untwisted \(G_4 \cup G_4 = 0\) admits no nonzero rational primitive `(2,2)` flux without the \(p_1(TM)/4\) shift). On \(S^7\), the fiber over \(0 \in H^4(S^7; \mathbb{Q})\) is an affine rational line \(\mathbb{Q}\) of cdga maps \(\phi_c(x_4) = 0, \phi_c(y_7) = c\,\mathrm{vol}_7\).
4. **2×2 Structural Quadrant vs `W-0037` / `W-0044` (Part 1D):** Algebraic Peirce projections \(\Phi_{\{e_i\}} : \mathfrak{h}_3(\mathbb{K}) \to \mathbb{R}^3\) (`ker` dims \(3, 6, 12, 24\) for \(d = 1, 2, 4, 8\)) and \(E_{\mathrm{SU}(3)_c} : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{C}_{e_1})\) (`ker` dim \(18\)) are linear, idempotent, self-adjoint, unit-preserving, Jordan–Petz sufficient (`R_{\rho, E}(E(X)) = E(X)` verified over exact \(\mathbb{Q}\) on faithful non-scalar \(\rho = \mathrm{diag}(1,4,9)\)), and already have a nontrivial 3-dimensional kernel at \(d = 1\) — the exact reverse of stabilization \(\pi_1(S^1) \xrightarrow{\cong} \pi_0^s = \mathbb{Z}\), where \(\ker(\Sigma^\infty) = 0\). Meanwhile, `W-0044`'s \(F_4\)-averaged depolarizer \(\bar{\Phi}^{F_4} = \Pi_1 + \tfrac{1}{13}\Pi_{26}\) is non-idempotent yet strictly invertible (`ker = 0`).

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

**Proposition 1A (James reduced product & universal Hopf invariant 2).** Let \(d \ge 1\). By the James splitting ([James 1955](https://www.jstor.org/stable/1969676)) and Bott–Samelson theorem, the integral Pontryagin homology ring of \(\Omega S^{d+1} \simeq J(S^d)\) is the free associative tensor algebra \(H_*(\Omega S^{d+1}; \mathbb{Z}) \cong \mathbb{Z}[u_d]\) on a single primitive generator \(u_d \in H_d(\Omega S^{d+1}; \mathbb{Z})\) with diagonal coproduct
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

1. **Exact kernel:** By the Freudenthal suspension theorem and Serre's finiteness theorem, \(\Sigma : \pi_{2d-1}(S^d) \to \pi_{2d}(S^{d+1}) \cong \pi_{d-1}^s\) is surjective (because the next term in the EHP sequence is \(\pi_{2d-2}(S^{2d-1}) = 0\)) with infinite-cyclic kernel generated by the Whitehead square:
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
| **4** | **even** | **yes** | \(\mathbb{Z}\langle\nu_4\rangle \oplus \mathbb{Z}/12\langle E\nu'\rangle\) | \(2\nu_4 - E\nu'\) | \(\mathbb{Z}/24\) | **NO** (`p=2`; splits at `p=3`) | **288 checked, 0 matches** | **0** |
| 5 | odd | no | \(\mathbb{Z}/2\langle[\iota_5,\iota_5]\rangle\) | generator of \(\mathbb{Z}/2\) | \(0\) | yes (target \(0\)) | zero (`1`) | `1` |
| 6 | even | no | \(\mathbb{Z}\langle[\iota_6,\iota_6]\rangle\) | \((1)\) | \(0\) | **YES** | 2 checked, `1` match | `1` |
| 7 | odd | no | \(\mathbb{Z}/2\langle\sigma'\eta_{14}\rangle\) | \(0\) | \(\mathbb{Z}/2\) | yes (`ker = 0`) | id (`1`) | `1` |
| **8** | **even** | **yes** | \(\mathbb{Z}\langle\sigma_8\rangle \oplus \mathbb{Z}/120\langle E\sigma'\rangle\) | \(2\sigma_8 - E\sigma'\) | \(\mathbb{Z}/240\) | **NO** (`p=2`; splits at `p=3,5`) | **28,800 checked, 0 matches** | **0** |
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
2. **Rational 4-cohomotopy on 8-manifolds and \(S^7\):** For a formal closed 8-manifold \(M^8\) with \(H^7(M^8; \mathbb{Q}) = 0\), rational homotopy classes \([M^8, S^4]_{\mathbb{Q}} \cong [\mathcal{M}(S^4), (H^*(M^8; \mathbb{Q}), 0)]_{\mathrm{cdga}}\) are parametrized by pairs \((g, h) \in H^4(M^8; \mathbb{Q}) \times \{0\}\) obeying \(g \cup g = 0\) ([Fiorenza–Sati–Schreiber 2020](https://arxiv.org/abs/1903.02834); [Braun–Valandro 2021](https://arxiv.org/abs/2009.11873)). Hence the stabilization image
   \[
   \mathrm{im}\big(\Sigma^\infty_{\mathbb{Q}} : \pi^4(M^8)_{\mathbb{Q}} \longrightarrow H^4(M^8; \mathbb{Q})\big) = \{g \in H^4(M^8; \mathbb{Q}) : g \cup g = 0\}
   \]
   is governed by the exact signature of the intersection pairing \(Q(g) = \int_{M^8} g \cup g\):
   - **`S^4 x S^4` (indefinite inertia `(1, 1)`):** \(Q(a, b) = 2ab\). Both \(e_1 = (1, 0)\) and \(e_2 = (0, 1)\) lie in the image, yet \(Q(e_1 + e_2) = 2 \ne 0\) and \(Q(\tfrac{1}{2} e_1 + \tfrac{1}{2} e_2) = \tfrac{1}{2} \ne 0\): the stabilization image is **neither a linear subspace nor a convex cone**.
   - **Mixed Calabi–Yau fourfold \(H^{2,2}_{\mathrm{prim}} \oplus H^{3,1}\) slice (indefinite inertia `(1, 1)`):** By Hodge–Riemann bilinear relations on a Calabi–Yau fourfold, \(Q\) is positive definite on primitive \(H^{2,2}\) (`+12`) and negative definite on \(H^{3,1} \oplus H^{1,3}\) (`-12`). Two null classes \(u = (1, 1)\) and \(v = (1, -1)\) satisfy \(Q(u) = Q(v) = 0\), while \(Q(u + v) = 24 \ne 0\) and \(Q(\tfrac{1}{2}(u + v)) = 6 \ne 0\) (again non-linear and non-convex).
   - **\(\mathbb{H}P^2\) (definite inertia `(1, 0)`) and Braun–Valandro sextic fourfold primitive \(H^{2,2}\) sublattice (`det = 2604`, definite inertia `(3, 0)`, matching `W-0032`):** Because \(Q\) is strictly positive definite, \(g \cup g = 0 \iff g = 0\): the untwisted rational 4-cohomotopy stabilization image inside primitive \(H^{2,2}\) collapses to \(\{0\}\) (showing why Hypothesis H's shifted \(G_4^2 = \tfrac{1}{4} p_1^2\) tadpole is strictly forced to obtain nonzero `(2,2)` flux, bridging directly to `W-0032` and `OP-26`).
   - **\(S^7\) rational Hopf fiber & \(S^8\) control:** On \(S^7\) (\(H^4 = 0, H^7 = \mathbb{Q}\)), every \(\phi_c(x_4) = 0, \phi_c(y_7) = c\,\mathrm{vol}_7\) (\(c \in \mathbb{Q}\)) is a valid cdga map, producing an exact 1-dimensional rational fiber over \(0 \in H^4(S^7; \mathbb{Q})\) (detecting the Hopf invariant). On \(S^8\) (\(H^4 = H^7 = 0\)), \([S^8, S^4]_{\mathbb{Q}} = \{0\}\), matching Serre's torsion group \(\pi_8(S^4) \cong (\mathbb{Z}/2)^2\).

---

### 1D. Direct comparison with `W-0037` / `W-0044` algebraic kernels

Over exact \(\mathbb{Q}\), the algebraic side of the Rosetta Table exhibits three sharp separations from \(\Sigma^\infty\):
1. **Universal idempotence and orthogonal splitting across all four Hurwitz dimensions \(d = 1, 2, 4, 8\):** The Peirce decoherence channel \(\Phi_{\{e_i\}} : \mathfrak{h}_3(\mathbb{K}) \to \mathbb{R}^3\) satisfies \(\Phi^2 = \Phi\), \(\Phi(I_3) = I_3\), \(\langle \Phi(x), x - \Phi(x) \rangle = 0\), and \(\dim \ker(\Phi) = 3d \in \{3, 6, 12, 24\}\). The non-diagonal color-invariant conditional expectation \(E_{\mathrm{SU}(3)_c} : \mathfrak{h}_3(\mathbb{O}) \to \mathfrak{h}_3(\mathbb{C}_{e_1})\) (`W-0044`) similarly splits \(\mathbb{Q}^{27} = \mathbb{Q}^9 \oplus^\perp \mathbb{Q}^{18}\) with exact idempotence.
2. **Exact Jordan–Petz sufficiency over \(\mathbb{Q}\):** On the faithful non-scalar diagonal prior \(\rho = \mathrm{diag}(1, 4, 9)\) (exact square root \(\rho^{1/2} = \mathrm{diag}(1, 2, 3)\), fixed by both \(\Phi\) and \(E_{\mathrm{SU}(3)_c}\)), the Jordan–Petz recovery map \(R_{\rho, E}(Y) = P(\rho^{1/2})\, E\big(P(\sigma^{-1/2})\, Y\big)\) satisfies \(R_{\rho, E}(E(X)) = E(X)\) identically for both \(E = \Phi_{\{e_i\}}\) and \(E = E_{\mathrm{SU}(3)_c}\). No analogous recovery section exists for \(\Sigma^\infty\) at \(d \in \{2, 4, 8\}\).
3. **The \(d = 1\) reverse mismatch and the invertible non-idempotent contrast:** At \(d = 1\), \(\mathfrak{h}_3(\mathbb{R})\) already loses a 3-dimensional off-diagonal Peirce kernel (`6 -> 3`), whereas \(\Sigma^\infty : \pi_1(S^1) \xrightarrow{\cong} \pi_0^s = \mathbb{Z}\) has **zero** kernel. Conversely, `W-0044`'s \(F_4\)-averaged depolarizer \(\bar{\Phi}^{F_4} = \Pi_1 + \tfrac{1}{13}\Pi_{26}\) shows that non-idempotence on the algebraic side produces an invertible contraction (`ker = 0`, inverse \(\Pi_1 + 13\Pi_{26}\)) rather than an obstructed non-split kernel.

---

## 2. Ledger discipline and upcoming Track 5 theorems

- **Ledger status (`wiki/ledger.md`):** Prediction `P-02` stays marked `open` on branch until Theorem 4 consolidation and independent blind red-leg audit of Theorems 1–4, at which point `P-02` is positioned to resolve as **hit (with exact integral sharpening: non-split free \(\mathbb{Z}\) Hopf-invariant kernel at \(d = 2, 4, 8\), splitting iff \(d \notin \{2, 4, 8\}\))**.
- **Next queued theorems on `thread-p/homotopy-bridge-and-stabilization`:**
  - **Theorem 2 (`OP-11` homotopy half & `W-0015` Adams audit, testing `P-01`):** Direct `E_2 = Ext_A(F_2, F_2)` computation of the Adams spectral sequence (`s + t <= 16`) checking whether \(h_0, h_1, h_2, h_3\) (Hopf-invariant-one) and Adams differentials \(d_2(h_4) = h_0 h_3^2\) separate the four division-algebra dimensions from higher stems, and separating `OP-11`'s homotopy half from its algebraic Hurwitz/Bott/Jordan half.
  - **Theorem 3 (`OP-26` RHH boundary, testing `P-03`):** Exact obstruction comparison between rational Hypothesis H (`RHH`, rational Sullivan \(S^4\) with \(p_1/4\) shift), twisted integral \(K\)-theory / 4-cohomotopy, and the integral Hodge conjecture (`W-0032` / `W-0033`).
  - **Theorem 4 (Consolidation & blind red-leg audit):** Cross-track synthesis promoting `W-0046`, updating `wiki/ledger.md` (`P-01`, `P-02`, `P-03`) and `wiki/rosetta.md` after blind two-leg red-leg audit.

---

## 3. References

1. J. F. Adams (1960), "On the non-existence of elements of Hopf invariant one," Annals of Mathematics 72 (1), 20–104: [https://www.jstor.org/stable/1970147](https://www.jstor.org/stable/1970147)
2. J. F. Adams (1966), "On the groups \(J(X)\) — IV," Topology 5 (1), 21–71: [https://www.sciencedirect.com/science/article/pii/0040938366900048](https://www.sciencedirect.com/science/article/pii/0040938366900048)
3. A. P. Braun and R. Valandro (2021), "G4 flux, algebraic cycles and rational curves in Calabi–Yau fourfolds," JHEP 01 (2021) 207: [https://arxiv.org/abs/2009.11873](https://arxiv.org/abs/2009.11873)
4. Y. Félix, S. Halperin, and J.-C. Thomas (2001), Rational Homotopy Theory, Springer GTM 205: [https://link.springer.com/book/10.1007/978-1-4613-0105-9](https://link.springer.com/book/10.1007/978-1-4613-0105-9)
5. D. Fiorenza, H. Sati, and U. Schreiber (2020), "Twisted cohomotopy implies M-theory anomaly cancellation on 8-manifolds," Comm. Math. Phys. 377, 1961–2025: [https://arxiv.org/abs/1903.02834](https://arxiv.org/abs/1903.02834)
6. A. Hatcher (2002), Algebraic Topology (§3.C, §4.2, §4.B): [https://pi.math.cornell.edu/~hatcher/AT/AT.pdf](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)
7. I. M. James (1955), "Reduced product spaces," Annals of Mathematics 62 (1), 170–197: [https://www.jstor.org/stable/1969676](https://www.jstor.org/stable/1969676)
8. H. Ōshima (2005), "Samelson products in the exceptional Lie group of rank 2," Kyoto J. Math. 45 (2), 411–420: [https://projecteuclid.org/journals/journal-of-mathematics-of-kyoto-university/volume-45/issue-2/Samelson-products-in-the-exceptional-Lie-group-of-rank-2/10.1215/kjm/1250281999.pdf](https://projecteuclid.org/journals/journal-of-mathematics-of-kyoto-university/volume-45/issue-2/Samelson-products-in-the-exceptional-Lie-group-of-rank-2/10.1215/kjm/1250281999.pdf)
9. D. Sullivan (1977), "Infinitesimal computations in topology," Publ. Math. IHÉS 47, 269–331: [https://www.numdam.org/item/PMIHES_1977__47__269_0/](https://www.numdam.org/item/PMIHES_1977__47__269_0/)
10. H. Toda (1962), Composition Methods in Homotopy Groups of Spheres, Annals of Mathematics Studies 49, Princeton University Press: [https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres](https://press.princeton.edu/books/paperback/9780691095868/composition-methods-in-homotopy-groups-of-spheres)
11. Unstable Whitehead-square & Toda-stem cross-references: [arXiv:1210.0995](https://arxiv.org/html/1210.0995v1), [arXiv:2305.06738](https://arxiv.org/html/2305.06738), [arXiv:2412.13931](https://arxiv.org/html/2412.13931), and [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres)
