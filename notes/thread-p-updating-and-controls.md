# Thread P: Markov categories, Jordan–Lüders / Petz updating, and standing false controls

*Research note (`W-0037`; transcript `T-2026-12-09-A`, December 9, 2026).
Attacks the untouched base of Thread P (`OP-8`, `OP-9`, `OP-10`), the blank
"Updating on evidence" row of the Rosetta table (`epics/epic-4-rosetta-table.md`),
and the irreversibility boundary (`OP-22`) relative to `W-0035`'s reversible
modular flow. First workstream executed under the updated `AGENTS.md`
adversarial controls: standing false-control battery, 20,000+ randomized
adversarial trials in `examples/src/thread-p-updating.mjs`, and failure-mode-split
blind red-leg review (`reviews/thread-p-updating-red-leg.md`).*

---

## 0. Executive Verdict

1. **`OP-8` (Is \(\Omega \to\) probability monad an Aufhebung?): NO — it is an orthogonal Markov enrichment.**
   On `Set` (restricted to `FinSet` as a relative monad `FinSet -> Set` with Kleisli category \(\mathbf{FinStoch}\)) and on \(\mathcal{S}_2 = \mathrm{Set}^{\to}\), the finite-support distribution monad \(D\) satisfies both level-1 boundary equations \(D(\emptyset) = \emptyset\) and \(D(1) \cong 1\) and commutes with all five level-lattice / guarded modalities (\(\int, \flat, \sharp, \Box_{\mathrm{open}}, \triangleright\)) on \(\mathcal{S}_2\). However, \(D\) is **neither** idempotent (\(\mu_X : D(D(X)) \to D(X)\) is strictly non-injective for \(|X| \ge 2\)) **nor** binary-product-preserving (the fiber of \(\langle D\pi_1, D\pi_2\rangle : D(X \times Y) \to D(X) \times D(Y)\) is classical correlation) **nor** an endomorphism of \(\Omega\). Passing to \(\mathrm{Kl}(D) = \mathbf{FinStoch}\) preserves naturality of `del` (causality) while breaking naturality of `copy` precisely on non-deterministic morphisms. Three standing **false controls** (`D_{\le 1}`, signed quasi-probabilities `FinStoch_±`, and Boolean/possibilistic `FinRel_total` / Fritz's `FinSetMulti`) isolate the exact axioms forcing classical probability \([0,1]\): Markov axioms do **not** force positivity (signed quasi-probabilities satisfy them and break at existence of conditionals), and Markov + all conditionals still does **not** force \([0,1]\) (`FinRel_total` has all conditionals and breaks only at cancellative/non-idempotent addition).
2. **`OP-9` (Markov categories vs. Quantum Monadology): Classical sub-doctrine vs. context-indexed Frobenius copy.**
   Any finite-dimensional GPT state space \(K\) admitting a universal affine broadcasting map \(\Phi : K \to K \otimes_{\max} K\) must be a **finite-dimensional simplex** (6-line elementary proof; verified against \(\mathfrak{h}_2(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\) and the non-quantum square gbit). Thus Fritz/Cho–Jacobs Markov categories cannot house global quantum or Jordan state spaces; Sati–Schreiber's *Quantum Monadology* restores `copy`/`del` **only on a chosen classical measurement context \(W\)** via a Frobenius monad (encoding measurement lifting/collapse, with Born probabilities supplied by the dagger/inner-product structure).
3. **Blank "Updating on evidence" row + `OP-22` (Irreversibility): Jordan–Lüders filters and exact Jordan–Petz Bayesian inversion survive in ALL FOUR \(\mathfrak{h}_3(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\) — including non-associative \(\mathfrak{h}_3(\mathbb{O})\).**
   - Non-selective Peirce decoherence \(\Phi_{\{e_i\}}(\rho) = \sum_{i=1}^3 P(e_i)\rho\) has exact kernel dimensions \((3, 6, 12, 24)\) and **strictly increases Jordan von Neumann entropy** \(S(\Phi(\rho)) > S(\rho)\) whenever \(\rho\) has nonzero off-diagonal coherence (4-line doubly-stochastic majorization proof + 3-line non-associative equality lemma, plus 10,000 adversarial trials). Unlike `W-0035`'s reversible modular automorphisms, updating/decoherence supplies **genuine irreversibility** inside all four Jordan algebras (`OP-22`).
   - Selective Lüders updating \(\mathcal{L}_a(\rho) = P(a^{1/2})\rho / \mathrm{Tr}(a \circ \rho)\) preserves positivity across all four algebras (10,000 adversarial trials), is repeatable on projections \(p\) whenever \(\langle p, \rho \rangle > 0\), and is order-dependent for operator-non-commuting effects (\([L_a, L_b] \neq 0\)).
   - **Exact Jordan–Petz Bayesian inversion:** Because every finite-dimensional Euclidean Jordan algebra has a **self-dual homogeneous positive cone**, for any positive trace-preserving map \(\mathcal{E} : A \to B\) (not assumed completely positive or self-adjoint), the Petz transpose \(\mathcal{R}_{\rho, \mathcal{E}}(Y) := P(\rho^{1/2})\,\mathcal{E}^\dagger(P(\sigma^{-1/2})Y)\) is positive, trace-preserving, and recovers the prior \(\mathcal{R}_{\rho, \mathcal{E}}(\mathcal{E}(\rho)) = \rho\) across **all four \(\mathfrak{h}_3(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\)** (5-line proof + 10,000 certified positive non-self-adjoint channel trials, plus 2,500 trials of complex transposition, which is positive but non-CP by its Choi antisymmetric direction). What uniquely requires \(\mathfrak{h}_3(\mathbb{C})\) is **modularly rotated Petz recovery** \(\mathcal{R}^{[t]}_{\rho,\mathcal{E}} = \sigma^\rho_t \circ \mathcal{R}_{\rho, \mathcal{E}} \circ \sigma^\sigma_{-t}\) (Wilde 2015; \(\beta_0\)-twirled universal map in Junge et al. 2018), via `W-0035` Theorem 3.
     **Evidence-scope correction:** “10,000 non-self-adjoint channel trials” above means 10,000 faithful-interior numerical trials of the certified-positive family, with one implemented non-self-adjoint witness checked per algebra; it is not an exact computation and does not establish that every sampled map is non-self-adjoint. The 2,500 complex-transposition trials separately cover the positive non-CP case.
   - **False controls:** Both constructions break on **split \(\mathfrak{h}_3(\mathbb{O}_s)\)** (no positive cone; nilpotent \(X^2 = 0\)) and on the **square gbit** (intrinsically non-self-dual cone \(C_\square\) under *every* positive-definite inner product; explicit valid PTP channel \(\mathcal{E}\) whose Euclidean adjoint maps \((1,1,1) \in C_\square\) to \((2,0,1) \notin C_\square\)).
4. **`OP-10` (Goyal–Knuth–Skilling pair-amplitude forcing, audited):**
   Across the three 2-dimensional commutative associative real algebras \(\mathbb{R}[u]/(u^2 = \alpha)\) (\(\alpha \in \{-1, 0, +1\}\)), multiplicative quadratic norm \(N_\alpha(xy) = N_\alpha(x)N_\alpha(y)\) holds in all three; split-complex (\(\alpha = +1\)) fails **both** positivity of \(N_{+1}\) and faithfulness/zero-divisor-freeness (\((1+j)(1-j)=0\) kills faithfulness for *every* multiplicative rule \(P\)), dual numbers (\(\alpha = 0\)) fail faithfulness, and \(\mathbb{C}\) (\(\alpha = -1\)) is the unique survivor. Critically, GKS (2010) assumes commutativity only for parallel addition \(\oplus\) (Eq. S1), **not** for series multiplication \(\odot\): consequently, **both \(\mathbb{R}\) (\(\dim = 1\)) and \(\mathbb{H}\) (\(\dim = 4\))** satisfy GKS's algebraic/norm axioms and are excluded in GKS **only** by the explicit dimension-2 pair postulate (whereas `W-0035` separates \(\mathbb{C}\) from \(\mathbb{R}, \mathbb{H}, \mathbb{O}\) dynamically without assuming dimension 2), while \(\mathbb{O}\) violates associativity of \(\odot\) (S3).

---

## 1. Theorem 1 (`OP-8`): The Distribution Monad \(D\) Is Orthogonal to the Modal Ladder

Let \(D : \mathrm{Set} \to \mathrm{Set}\) be the finite-support probability distribution monad,
\[
D(X) := \Bigl\{ p : X \to [0, 1] \;\Big|\; \mathrm{supp}(p) \text{ finite},\ \sum_{x \in X} p(x) = 1 \Bigr\},
\]
with unit \(\eta_X(x) = \delta_x\) and multiplication \(\mu_X(\Phi)(x) = \sum_{p \in D(X)} \Phi(p)\,p(x)\). Restricting to finite sets yields a relative monad \(\mathrm{FinSet} \to \mathrm{Set}\) (for \(|X| \ge 2\), \(D(X) \cong \Delta_{|X|-1}\) is uncountable, not finite) whose Kleisli category is \(\mathbf{FinStoch}\). For the Sierpiński topos \(\mathcal{S}_2 = \mathrm{Set}^{\to}\), define the pointwise lift \(\widetilde{D}(X_0 \xrightarrow{r} X_1) := (D(X_0) \xrightarrow{D(r)} D(X_1))\).

**Theorem 1.**
1. **Boundary preservation and commutation with the \(\mathcal{S}_2\) ladder.** \(D(\emptyset) = \emptyset\) and \(D(1) \cong 1\). Consequently, \(\widetilde{D}\) commutes up to natural isomorphism with all five \(\mathcal{S}_2\) modalities:
   \[
   \widetilde{D} \circ M \cong M \circ \widetilde{D} \qquad \text{for } M \in \{\int, \flat, \sharp, \Box_{\mathrm{open}}, \triangleright\}.
   \]
2. **Obstructions to being an Aufhebung / modality.** \(D\) is **not** a modal-ladder rung, reflective/coreflective modality, or Lawvere–Tierney topology:
   - *Non-idempotence:* for \(|X| \ge 2\), \(\mu_X : D(D(X)) \to D(X)\) is not injective. For \(X = \{0, 1\}\), \(\Phi_1 = \tfrac{1}{2}\delta_{\delta_0} + \tfrac{1}{2}\delta_{\delta_1}\) and \(\Phi_2 = \delta_{\frac{1}{2}\delta_0 + \frac{1}{2}\delta_1}\) are distinct in \(D(D(2))\) with \(\mu_2(\Phi_1) = \mu_2(\Phi_2) = (\tfrac{1}{2}, \tfrac{1}{2})\).
   - *Failure of binary products (= correlation):* for \(|X|, |Y| \ge 2\), the marginal comparison \(\langle D\pi_1, D\pi_2\rangle : D(X \times Y) \to D(X) \times D(Y)\) is surjective but not injective; on \(2 \times 2\), the product distribution \(\tfrac{1}{4}\begin{pmatrix}1 & 1 \\ 1 & 1\end{pmatrix}\) and the correlated distribution \(\tfrac{1}{2}\begin{pmatrix}1 & 0 \\ 0 & 1\end{pmatrix}\) share identical uniform marginals \((\tfrac{1}{2}, \tfrac{1}{2})\).
   - *Classifier exit:* \(D(\Omega_{\mathrm{FinSet}}) = D(2) \cong [0, 1] \not\subseteq \Omega_{\mathrm{FinSet}}\), so \(D\) is not an endomorphism of \(\Omega\).
3. **Markov structure of \(\mathrm{Kl}(D) = \mathbf{FinStoch}\) (Fritz 2020).** In \(\mathbf{FinStoch}\), every object carries a commutative comonoid \((\mathrm{copy}_X, \mathrm{del}_X)\) inherited from \(\mathrm{FinSet}\). Causality (\(\mathrm{del}_Y \circ f = \mathrm{del}_X\)) holds for all morphisms \(f\), whereas \(\mathrm{copy}_Y \circ f = (f \otimes f) \circ \mathrm{copy}_X\) holds **if and only if** \(f\) is deterministic (\(f(x) = \delta_{g(x)}\), since \(p_i^2 = p_i\) and \(\sum_i p_i = 1 \iff p\) is a Dirac delta).

*Proof of (1).* On \(\mathcal{S}_2\), \(\flat(X_0 \to X_1) = (X_0 = X_0)\), \(\int(X_0 \to X_1) = (X_1 = X_1)\), \(\sharp(X_0 \to X_1) = (X_0 \to 1)\), \(\Box_{\mathrm{open}}(X_0 \to X_1) = (\emptyset \to X_1)\), and \(\triangleright(X_0 \to X_1) = (X_1 \to 1)\). Since \(\widetilde{D}\) acts componentwise by \(D\) and \(D(\emptyset) = \emptyset\), \(D(1) \cong 1\), each composite evaluates to the identical pair of sets and restriction map up to the canonical isomorphism \(D(1) \cong 1\). \(\square\)

### Standing False-Control Battery for Theorem 1

| False control | Passes | Exact axiom violated | What this kills |
|---|---|---|---|
| **Sub-distribution monad \(D_{\le 1}\)** | Monadic composition; nonnegative weights | \(D_{\le 1}(\emptyset) = \{0\} \neq \emptyset\); \(D_{\le 1}(1) = [0,1] \neq 1\); `del` not natural | Dropping normalization breaks both level-1 boundary clauses and Markov causality |
| **Signed affine quasi-probabilities \(\mathbf{FinStoch}_\pm\)** (weights in \(\mathbb{R}\) summing to \(1\)) | **All** Markov-category axioms; \(T(\emptyset) = \emptyset\), \(T(1) = 1\); copy-natural \(\iff\) Dirac | **Existence of conditionals / Bayesian inversion** (zero-sum-freeness): \(p = \begin{pmatrix}1 & -1 \\ 1 & 0\end{pmatrix}\) has \(\sum p = 1\) and \(p_X(0) = 0\) yet \(p(0,0) = 1 \neq 0\), so \(p(0,y) = c(y|0)p_X(0)\) is impossible | Kills the claim that Markov-category axioms alone force positivity |
| **Boolean / possibilistic Markov categories (\(\mathbf{FinRel}_{\mathrm{total}}\), i.e., Fritz's \(\mathbf{FinSetMulti}\))** | **All** Markov axioms, zero-sum-freeness, **and all conditionals** (verified exhaustively on all 15 nonempty subsets of \(2 \times 2\)) | **Cancellative / non-idempotent addition** (`1 ∨ 1 = 1` kills Knuth–Skilling strict faithfulness \(a + b > a\)) | Kills the claim that "Markov category + all conditionals" forces real probability \([0,1]\) |

*Machine check:* `examples/src/thread-p-updating.mjs` (`checkOP8DistributionMonadAndFalseControls`, exact `BigInt` rationals + explicit `D_{≤1}` enumeration + exhaustive 15-relation check on \(2 \times 2\) + exact presheaf isomorphism `isIso` across all five modalities `flat, sharp, shape, boxOpen, laterS2` on all 11 objects of `sierpinski.mjs` `testFamily()`).

---

## 2. Theorem 2 (`OP-9`): Universal Affine Broadcasting Forces a Finite-Dimensional Simplex

Let \((V, K, u)\) be a finite-dimensional generalized probabilistic theory (GPT): \(K \subset V\) is a compact convex state space spanning an affine hyperplane \(\{v \in V \mid \langle u, v \rangle = 1\}\) with positive cone \(C = \mathbb{R}_{\ge 0} K\), dual effect cone \(C^* = \{e \in V^* \mid \langle e, v \rangle \ge 0\ \forall v \in C\}\), and maximal tensor product cone \(C \otimes_{\max} C := \{T \in V \otimes V \mid \langle e_1 \otimes e_2, T \rangle \ge 0\ \forall e_1, e_2 \in C^*\}\) with normalized state space \(K \otimes_{\max} K := \{T \in C \otimes_{\max} C \mid \langle u \otimes u, T \rangle = 1\}\).

**Theorem 2 (Barnum–Barrett–Leifer–Wilce 2007; elementary finite-dim proof).**
There exists an affine broadcasting map \(\Phi : K \to K \otimes_{\max} K\) satisfying the marginal conditions
\[
(\mathrm{id} \otimes u)(\Phi(\rho)) = \rho \qquad \text{and} \qquad (u \otimes \mathrm{id})(\Phi(\rho)) = \rho \qquad \forall \rho \in K
\]
**if and only if** \(K\) is a finite-dimensional simplex (i.e., classical finite probability).

*Proof.*
\((\Leftarrow)\) If \(K = \Delta_{n-1}\) has extreme points \(\{\omega_1, \dots, \omega_n\}\), every \(\rho \in K\) has a unique representation \(\rho = \sum_i p_i \omega_i\), so \(\Phi(\rho) := \sum_i p_i (\omega_i \otimes \omega_i)\) is well-defined, affine, lies in \(K \otimes_{\min} K \subseteq K \otimes_{\max} K\), and has both marginals equal to \(\rho\).

\((\Rightarrow)\) Let \(\omega \in \mathrm{ext}(K)\) be an extreme point and set \(T := \Phi(\omega) \in K \otimes_{\max} K\). For any effect \(e \in [0, u]\) (i.e., \(e, u - e \in C^*\)), define the linear functionals \(\tau_e, \tau_{u-e} \in V\) (via \((V^*)^* \cong V\)) by \(\langle f, \tau_e \rangle := \langle e \otimes f, T \rangle\). By definition of \(C \otimes_{\max} C\) and the bipolar theorem \((C^*)^* = C\) (since \(K\) is compact with \(0 \notin K\), making \(C = \mathbb{R}_{\ge 0} K\) closed and pointed), both \(\tau_e\) and \(\tau_{u-e}\) lie in \(C\), and their sum satisfies \(\langle f, \tau_e + \tau_{u-e} \rangle = \langle u \otimes f, T \rangle = \langle f, \omega \rangle\), so \(\tau_e + \tau_{u-e} = \omega\). Since \(\omega\) is extreme in \(K\), the ray \(\mathbb{R}_{\ge 0}\omega\) is an extreme ray of \(C\), forcing \(\tau_e = \lambda(e)\omega\) for a scalar \(\lambda(e) \ge 0\). Evaluating on \(u\) gives \(\lambda(e) = \langle u, \tau_e \rangle = \langle e \otimes u, T \rangle = \langle e, \omega \rangle\). Hence \(\langle e \otimes f, T \rangle = \langle e, \omega \rangle \langle f, \omega \rangle\) for all \(e \in [0, u]\) and \(f \in V^*\). Since \([0, u]\) spans \(V^*\) (as \(K\) is compact convex spanning \(\{u = 1\}\)), \(T = \omega \otimes \omega\).

Now suppose \(K\) is not a simplex. By Carathéodory/Minkowski, there exists an affine dependency among distinct extreme points \(\omega_1, \dots, \omega_m \in \mathrm{ext}(K)\): \(\sum_{r=1}^m c_r \omega_r = 0\) with \(\sum_r c_r = 0\) and not all \(c_r = 0\). Partitioning positive and negative coefficients and rescaling yields a state \(\rho \in K\) with two disjoint-support extreme-point decompositions \(\rho = \sum_{i \in I} p_i \omega_i = \sum_{j \in J} q_j \omega_j\) (\(I \cap J = \emptyset\), \(p_i, q_j > 0\), \(\sum_i p_i = \sum_j q_j = 1\)). Extending \(\Phi\) uniquely to a linear map \(\Phi : V \to V \otimes V\) and iterating linearly via \(\Phi^{(k)} := (\mathrm{id}_V^{\otimes(k-2)} \otimes \Phi) \circ \dots \circ \Phi : V \to V^{\otimes k}\) gives \(\Phi^{(k)}(\omega) = \omega^{\otimes k}\) on every extreme point \(\omega\) (note that \(\Phi^{(k)}\) also preserves \(C^{\otimes_{\max} k}\), though linearity alone suffices), yielding
\[
\sum_{i \in I} p_i\,\omega_i^{\otimes k} = \Phi^{(k)}(\rho) = \sum_{j \in J} q_j\,\omega_j^{\otimes k} \qquad \forall k \ge 1.
\]
Choose a generic linear functional \(h_0 \in V^*\) whose values on the finite set \(\{\omega_1, \dots, \omega_m\}\) are all distinct, and add a positive multiple of \(u\) so that \(h := h_0 + C u\) satisfies \(0 < h(\omega_r)\) for all \(r\) and attains its unique strict maximum \(M := h(\omega_*)\) at a single point \(\omega_*\) (lying in either \(I\) or \(J\); without loss of generality \(\omega_* = \omega_{i_0} \in I\)). Evaluating \(h^{\otimes k}\) on the identity above, dividing by \(M^k\), and letting \(k \to \infty\) yields \(p_{i_0} = 0\) (since every term on the right has \(0 < h(\omega_j)/M < 1\)), a contradiction. \(\square\)

*(Companion \(C^*\)-algebraic 4-line proof, Choi 1974:)* If \(\Phi^* : \mathcal{A} \otimes \mathcal{A} \to \mathcal{A}\) is a 2-positive unital map with \(\Phi^*(a \otimes 1) = a = \Phi^*(1 \otimes a)\), then \(a \otimes 1\) satisfies \(\Phi^*((a \otimes 1)^*(a \otimes 1)) = a^*a = \Phi^*(a \otimes 1)^*\Phi^*(a \otimes 1)\) (and dually), placing \(a \otimes 1\) in Choi's multiplicative domain; hence \(ab = \Phi^*((a \otimes 1)(1 \otimes b)) = \Phi^*((1 \otimes b)(a \otimes 1)) = ba\), so \(\mathcal{A}\) is commutative.

### False Controls and `OP-9` Consequence

- **Jordan Bloch balls \(\mathfrak{h}_2(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\):** All four contain the equatorial disk with \(\tfrac{1}{2}I = \tfrac{1}{2}(w_0 + w_1) = \tfrac{1}{2}(v_0 + v_1)\); evaluating on \(e_0 \otimes e_0\) gives \(\tfrac{1}{2} \neq \tfrac{1}{4}\).
- **Square gbit (PR-box local state space, false control):** Vertices \((\pm 1, \pm 1, 1)\) give \(\tfrac{1}{2}((1,1,1)+(-1,-1,1)) = \tfrac{1}{2}((1,-1,1)+(-1,1,1))\); evaluating on \(e_{x+} \otimes e_{y+}\) gives \(\tfrac{1}{2} \neq 0\).
- **Resolution of `OP-9`:** Fritz/Cho–Jacobs Markov categories cannot house global quantum or Jordan state spaces because universal `copy` forces a simplex. Sati–Schreiber's *The Quantum Monadology* (2023–25, Prop. 2.35/2.37) resolves this structurally: `copy`/`del` is **not** global on quantum states, but lives on a chosen classical measurement context \(W \in \mathrm{Set}\) via the Frobenius monad (base-change ambidexterity on \(W\)-indexed vector spaces, encoding measurement lifting/collapse; Born-rule probabilities then enter via the dagger/inner-product structure).

---

## 3. Theorem 3 (Updating Row & `OP-22`): Jordan–Lüders Filters, Peirce Irreversibility, and Exact Jordan–Petz Bayesian Inversion

Let \(A = \mathfrak{h}_3(\mathbb{K})\) for \(\mathbb{K} \in \{\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\}\), equipped with the Jordan product \(X \circ Y = \tfrac{1}{2}(XY + YX)\), trace inner product \(\langle X, Y \rangle = \mathrm{Tr}(X \circ Y)\), quadratic representation \(P(X)Y = 2 X \circ (X \circ Y) - X^2 \circ Y\), open positive-definite cone \(\Omega_A = \{X^2 \mid X \in A \text{ invertible}\}\), and normalized state space \(\mathcal{S}(A) = \{\rho \in \overline{\Omega}_A \mid \mathrm{Tr}(\rho) = 1\}\) (Faraut–Korányi 1994, Ch. II–III).

Every \(X \in \mathfrak{h}_3(\mathbb{O})\) satisfies the Cayley–Hamilton cubic
\[
X^3 - \mathrm{Tr}(X)\,X^2 + S_2(X)\,X - \det(X)\,I = 0,
\]
with \(S_2(X) = \tfrac{1}{2}(\mathrm{Tr}(X)^2 - \mathrm{Tr}(X^2))\) and Freudenthal determinant \(\det(X) = \alpha_1\alpha_2\alpha_3 - \sum_{i=1}^3 \alpha_i |x_i|^2 + 2\,\mathrm{Re}(x_3 x_1 x_2)\) (verified over exact \(\mathbb{Q}\) on 20 random octonionic matrices in `checkFreudenthalCubicAndCayleyHamilton`). Because \(X\) generates an associative subalgebra \(\mathbb{R}[X] \subseteq A\), functional calculus \(f(X) = c_0 I + c_1 X + c_2 X^2\) (in particular \(a^{1/2}\) and \(\sigma^{-1/2}\) for \(a, \sigma \in \Omega_A\)) is unambiguous even in non-associative \(\mathfrak{h}_3(\mathbb{O})\).

**Theorem 3.**
**(a) Peirce decoherence irreversibility (`OP-22`) and Jordan–Lüders filters across all four \(\mathfrak{h}_3(\mathbb{K})\).**
1. For any Jordan frame of orthogonal primitive idempotents \(\{e_1, e_2, e_3\}\), the non-selective Peirce measurement \(\Phi_{\{e_i\}}(\rho) := \sum_{i=1}^3 P(e_i)\rho\) is an idempotent projection (\(\Phi^2 = \Phi\)) whose kernel is the off-diagonal coherence space \(\bigoplus_{1 \le i < j \le 3} A_{ij}\) of exact real dimension \(3\dim_{\mathbb{R}}\mathbb{K} = (3, 6, 12, 24)\) for \(\mathbb{K} = (\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\).
2. For every state \(\rho \in \mathcal{S}(A)\), the Jordan von Neumann entropy \(S(\rho) := -\sum_{k=1}^3 \lambda_k \log \lambda_k\) satisfies
   \[
   S\bigl(\Phi_{\{e_i\}}(\rho)\bigr) \ge S(\rho),
   \]
   with **strict inequality** whenever \(\rho\) has nonzero off-diagonal coherence in the \(\{e_i\}\) frame.
3. For every effect \(0 \le a \le I\) and state \(\rho \in \mathcal{S}(A)\) with \(\langle a, \rho \rangle > 0\), the selective Jordan–Lüders filter \(\mathcal{L}_a(\rho) := P(a^{1/2})\rho / \langle a, \rho \rangle\) maps into \(\mathcal{S}(A)\) (preserving \(\Omega_A\) when \(a \in \Omega_A\) by Faraut–Korányi Prop. III.2.2, and preserving \(\overline{\Omega}_A\) for general \(a \in \overline{\Omega}_A\) by density/continuity), is repeatable on projections \(p = p^2\) (\(\mathcal{L}_p \circ \mathcal{L}_p = \mathcal{L}_p\) whenever \(\langle p, \rho \rangle > 0\), since \(P(p)^2 = P(p)\)), and is order-dependent (\(\mathcal{L}_b \circ \mathcal{L}_a \neq \mathcal{L}_a \circ \mathcal{L}_b\) for operator-non-commuting effects \([L_a, L_b] \neq 0\); cf. Alfsen–Shultz 2003 Ch. 8–9; Wilce 2019).

*Proof of (a)(2) (non-associativity-free).* By the spectral theorem for Euclidean Jordan algebras, \(\rho = \sum_{k=1}^3 \lambda_k c_k\) for a Jordan frame \(\{c_1, c_2, c_3\}\) and eigenvalues \(\lambda_k \ge 0\). The diagonal entries of \(\Phi_{\{e_i\}}(\rho) = \sum_{i=1}^3 \alpha_i e_i\) are \(\alpha_i = \langle e_i, \rho \rangle = \sum_{k=1}^3 M_{ik} \lambda_k\) where \(M_{ik} := \langle e_i, c_k \rangle\). By self-duality of \(\overline{\Omega}_A\), \(M_{ik} \ge 0\); since \(\sum_k c_k = I = \sum_i e_i\) and \(\mathrm{Tr}(e_i) = \mathrm{Tr}(c_k) = 1\), we have \(\sum_k M_{ik} = 1\) and \(\sum_i M_{ik} = 1\), so \(M\) is **doubly stochastic**. By strict concavity of \(h(t) = -t \log t\) on \([0, 1]\) and Jensen's inequality,
\[
S(\Phi(\rho)) = \sum_{i=1}^3 h\Bigl(\sum_{k=1}^3 M_{ik}\lambda_k\Bigr) \ge \sum_{i,k} M_{ik}\,h(\lambda_k) = \sum_{k=1}^3 h(\lambda_k) = S(\rho).
\]
Equality holds iff for each \(i\), all \(k\) with \(M_{ik} > 0\) share the same eigenvalue \(\lambda_k = \alpha_i\). To show this forces \(\Phi(\rho) = \rho\) without associativity, note the 3-line Euclidean Jordan lemma: for any idempotents \(p, q \in A\) with \(\langle p, q \rangle = 0\), decomposing \(p = p_1 + p_{1/2} + p_0\) in the Peirce decomposition of \(q\) gives \(P(q)p = p_1 = 0\) (as \(P(q)p \in \overline{\Omega}_A\) has trace \(\langle p, q \rangle = 0\)), and then \(0 = \langle p^2, q \rangle = \langle p_{1/2}^2, q \rangle = \tfrac{1}{2}\|p_{1/2}\|^2 \implies p_{1/2} = 0 \implies p \circ q = 0\). Applying this to \(p = e_i\) and each spectral projection \(q_\mu = \sum_{\lambda_k = \mu} c_k\) with \(\mu \neq \alpha_i\) gives \(e_i \circ q_\mu = 0\), hence \(e_i \circ \rho = \alpha_i e_i\) for all \(i\), so \(P(e_i)\rho = \alpha_i e_i\) and \(\rho = \sum_i \alpha_i e_i = \Phi(\rho)\). \(\square\)

**(b) Exact Jordan–Petz Bayesian inversion across all finite-dimensional Euclidean Jordan algebras (in particular all four \(\mathfrak{h}_3(\mathbb{K})\)).**
Let \(\mathcal{E} : A \to B\) be **any** positive (\(\mathcal{E}(\overline{\Omega}_A) \subseteq \overline{\Omega}_B\)), trace-preserving (\(\mathrm{Tr}_B(\mathcal{E}(X)) = \mathrm{Tr}_A(X)\)) linear map between finite-dimensional Euclidean Jordan algebras (not assumed completely positive or self-adjoint), and let \(\rho \in \Omega_A\) be a faithful prior state with \(\sigma := \mathcal{E}(\rho) \in \Omega_B\). Let \(\mathcal{E}^\dagger : B \to A\) be the adjoint under the trace inner products \(\langle \mathcal{E}(X), Y \rangle_B = \langle X, \mathcal{E}^\dagger(Y) \rangle_A\). Define the **Jordan–Petz recovery map**
\[
\mathcal{R}_{\rho, \mathcal{E}}(Y) := P(\rho^{1/2})\,\mathcal{E}^\dagger\bigl(P(\sigma^{-1/2})Y\bigr).
\]
Then \(\mathcal{R}_{\rho, \mathcal{E}} : B \to A\) is **positive**, **trace-preserving**, and **exactly recovers the prior**: \(\mathcal{R}_{\rho, \mathcal{E}}(\mathcal{E}(\rho)) = \rho\) — across all four algebras \(\mathfrak{h}_3(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\), including non-associative \(\mathfrak{h}_3(\mathbb{O})\).

*Proof of (b) (5 lines).*
1. *Positivity:* For invertible \(x \in A^\times\), \(P(x)\) maps \(\Omega_A\) onto \(\Omega_A\) (Faraut–Korányi, Prop. III.2.2) and hence preserves \(\overline{\Omega}_A\) by continuity; both \(\rho^{1/2} \in \Omega_A\) and \(\sigma^{-1/2} \in \Omega_B\) are invertible. Because \(\overline{\Omega}_A, \overline{\Omega}_B\) are **self-dual** (\(\overline{\Omega}_A^* = \overline{\Omega}_A\), \(\overline{\Omega}_B^* = \overline{\Omega}_B\)), \(\mathcal{E}(\overline{\Omega}_A) \subseteq \overline{\Omega}_B \implies \langle \mathcal{E}^\dagger(Y), X \rangle_A = \langle Y, \mathcal{E}(X) \rangle_B \ge 0\) for all \(X \in \overline{\Omega}_A, Y \in \overline{\Omega}_B\), hence \(\mathcal{E}^\dagger(\overline{\Omega}_B) \subseteq \overline{\Omega}_A\). Thus \(\mathcal{R}_{\rho, \mathcal{E}}\) is a composite of three cone-preserving maps.
2. *Trace preservation:* Trace preservation of \(\mathcal{E}\) is equivalent to \(\mathcal{E}^\dagger(I_B) = I_A\). Since \(P(x)\) is symmetric under \(\langle \cdot, \cdot \rangle\) and \(P(x)(I) = x^2\) (inside \(\mathbb{R}[x]\)),
   \[
   \mathrm{Tr}_A\bigl(\mathcal{R}_{\rho, \mathcal{E}}(Y)\bigr) = \langle I_A, P(\rho^{1/2})\mathcal{E}^\dagger(P(\sigma^{-1/2})Y) \rangle_A = \langle \rho, \mathcal{E}^\dagger(P(\sigma^{-1/2})Y) \rangle_A = \langle \sigma, P(\sigma^{-1/2})Y \rangle_B = \langle P(\sigma^{-1/2})\sigma, Y \rangle_B = \langle I_B, Y \rangle_B = \mathrm{Tr}_B(Y),
   \]
   using \(P(\sigma^{-1/2})\sigma = I_B\) inside the associative subalgebra \(\mathbb{R}[\sigma]\).
3. *Prior recovery:* \(\mathcal{R}_{\rho, \mathcal{E}}(\sigma) = P(\rho^{1/2})\,\mathcal{E}^\dagger(P(\sigma^{-1/2})\sigma) = P(\rho^{1/2})\,\mathcal{E}^\dagger(I_B) = P(\rho^{1/2})(I_A) = \rho\). \(\square\)

**(c) Exact boundary with `W-0035` (unrotated vs. modularly rotated Petz recovery).**
Unrotated Jordan–Petz recovery (generalizing Petz 1986/1988) uses only the self-dual cone and quadratic representation and therefore works uniformly across \(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O}\). By contrast, **modularly rotated Petz recovery** \(\mathcal{R}^{[t]}_{\rho,\mathcal{E}} := \sigma^\rho_t \circ \mathcal{R}_{\rho,\mathcal{E}} \circ \sigma^\sigma_{-t}\) (Wilde 2015; \(\beta_0(t)\)-twirled universal approximate-sufficiency map \(\int \beta_0(t)\,\mathcal{R}^{[t/2]}_{\rho,\mathcal{E}}\,dt\) in Junge–Renner–Sutter–Wilde–Winter 2018) requires a covariant state-generated real-time modular flow \(\sigma_t\), which by `W-0035` Theorem 3 exists globally **only in \(\mathfrak{h}_3(\mathbb{C})\)** (\(\dim \mathrm{Der}(\mathfrak{h}_3(\mathbb{K}))^{H_\rho} = (0, 2, 0, 0)\)) and in \(\mathfrak{h}_3(\mathbb{O})\) only relative to a symmetry-breaking direction \(u \in S^6\).

### Standing False Controls for Theorem 3

- **False Control 3A — Square gbit (intrinsically non-self-dual cone \(C_\square = \{(x,y,z) \mid |x| \le z,\ |y| \le z\}\)):**
  Under the standard Euclidean inner product, its dual cone is the rotated diamond \(C_\square^* = \{(a,b,c) \mid |a| + |b| \le c\} \subsetneq C_\square\). The valid measure-and-prepare PTP channel \(\mathcal{E}(v) = \langle e_1, v\rangle s_1 + \langle e_2, v\rangle s_2\) with \(e_1 = \tfrac{1}{2}(1,0,1), e_2 = \tfrac{1}{2}(-1,0,1) \in C_\square^*\) and \(s_1 = (1,1,1), s_2 = (-1,-1,1) \in C_\square\) has Euclidean adjoint \(\mathcal{E}^\dagger(w) = \langle s_1, w\rangle e_1 + \langle s_2, w\rangle e_2\), which maps the valid extreme state \(w = (1,1,1) \in C_\square\) to \(\mathcal{E}^\dagger(1,1,1) = (2,0,1) \notin C_\square\) (\(|2| > 1\)). Moreover, this failure is **intrinsic** (not an artifact of the Euclidean inner product): any symmetric matrix \(B\) mapping the 4 extreme rays \((\pm 1, \pm 1, 1)\) of \(C_\square\) onto positive multiples of the 4 extreme rays \((\pm 1, 0, 1), (0, \pm 1, 1)\) of \(C_\square^*\) has upper-left \(2 \times 2\) block (up to sign/permutation) of form \(\begin{pmatrix}q & q \\ q & -q\end{pmatrix}\) with \(\det = -2q^2 < 0\), never positive-definite (more generally, every polyhedral self-dual cone is simplicial: Barker–Foran 1976). Self-duality is genuinely load-bearing: without it, no inner product keeps \(\mathcal{E}^\dagger\) positive at step 1 of Petz inversion.
- **False Control 3B — Split Albert algebra \(\mathfrak{h}_3(\mathbb{O}_s)\):**
  Indefinite octonion norm yields nonzero nilpotent Hermitian elements \(X^2 = 0\) (`W-0035`, directly invoked inside Check 5), destroying formal reality and the positive-definite cone \(\Omega_A\).

*Machine check:* `examples/src/thread-p-updating.mjs` (`checkJordanLudersAndPeirceIrreversibility` and `checkJordanPetzRecoveryAndFalseControls`): exact `BigInt` Peirce kernel dims `(3, 6, 12, 24)`, **10,000** randomized adversarial Lüders/Peirce trials across \(\mathfrak{h}_3(\mathbb{R}, \mathbb{C}, \mathbb{H}, \mathbb{O})\) (`min ΔS > 0`, 0 positivity violations, non-vacuous repeatability per algebra), **10,000** faithful-interior numerical Jordan–Petz trials of certified-positive channels (with one verified non-self-adjoint witness per algebra) plus **2,500** complex-transposition trials (max prior/trace error \(< 10^{-7}\)); the measure-and-prepare and quadratic components are separately certified on the rank-one quaternionic boundary witness, and a mutation restoring entrywise conjugation as both fields of a component entry (forward and adjoint) is rejected by that same gate; exact \(X^2=3X\) and \(\langle X,\bar X\rangle=-3\) identify the failure, a computed Choi antisymmetric witness certifies non-CP complex transposition, and exact `BigInt` checks cover square-gbit intrinsic non-self-duality and the split \(\mathfrak{h}_3(\mathbb{O}_s)\) nilpotent witness.

---

## 4. Theorem 4 (`OP-10`): Goyal–Knuth–Skilling Audited Against Four False Controls

Goyal–Knuth–Skilling (Phys. Rev. A 81, 022109, 2010) assign a **pair of real numbers** \(z \in \mathbb{R}^2\) to each sequence of outcomes and impose symmetry, associativity, commutativity of **parallel addition \(\oplus\)** (Eq. S1 — *not* commutativity of series multiplication \(\odot\), which is instead constrained via Eqs. S3–S5 and probability consistency in Sec. III.1–III.2), and consistency with probability \(P(z)\) under series/parallel composition to recover complex arithmetic and \(P(z) = |z|^2\).

Up to isomorphism, there are exactly three 2-dimensional commutative associative unital real algebras: \(\mathcal{A}_\alpha := \mathbb{R}[u]/(u^2 = \alpha)\) with \(\alpha \in \{-1, 0, +1\}\) and quadratic norm \(N_\alpha(a + bu) := a^2 - \alpha b^2\).

**Theorem 4 (False-control audit of GKS).**
1. Multiplicativity \(N_\alpha(xy) = N_\alpha(x)N_\alpha(y)\) and commutativity \(xy = yx\) hold in **all three** algebras \(\alpha \in \{-1, 0, +1\}\).
2. Standing false controls isolate each GKS hypothesis:
   - **Split-complex \(\mathcal{A}_{+1} = \mathbb{R}[j]/(j^2 = +1)\):** passes commutativity, associativity, distributivity, and multiplicative quadratic norm \(N_{+1}\); killed by **positivity of \(N_{+1}\)** (\(N_{+1}(j) = -1 < 0\)) **and** by **faithfulness / zero divisors** (\((1 + j)(1 - j) = 0\) forces \(P(1+j) = 0\) or \(P(1-j) = 0\) for *every* multiplicative rule \(P\) with \(P(0) = 0\), including nonnegative \(P(z) = N_{+1}(z)^2\)).
   - **Dual numbers \(\mathcal{A}_0 = \mathbb{R}[\epsilon]/(\epsilon^2 = 0)\):** passes commutativity, associativity, distributivity, multiplicative norm, and non-negativity \(N_0(a+b\epsilon) = a^2 \ge 0\); killed by **faithfulness / non-degeneracy** (\(\epsilon \neq 0\) has \(\epsilon^2 = 0\) and \(N_0(\epsilon) = 0\)).
   - **Real amplitudes \(\mathbb{R}\) (\(\dim = 1\)) and quaternions \(\mathbb{H}\) (\(\dim = 4\)):** **both** satisfy GKS's actual algebraic axioms (commutative \(\oplus\), associative \(\odot\), distributivity, and positive-definite faithful multiplicative norm \(N(xy) = N(x)N(y)\)); in GKS, **both \(\mathbb{R}\) and \(\mathbb{H}\)** are excluded **only** by the explicit **dimension-2 pair postulate** (note that \(\mathbb{H}\) is non-commutative in \(\odot\), which is not ruled out by S1–S5 alone; contrast `W-0035`, which separates \(\mathbb{C}\) from \(\mathbb{R}, \mathbb{H}, \mathbb{O}\) dynamically via covariant modular flow without assuming dimension 2).
   - **Octonions \(\mathbb{O}\) (\(\dim = 8\)):** satisfy Hurwitz's positive-definite multiplicative norm \(N(xy) = N(x)N(y)\); excluded by **associativity of series multiplication \(\odot\)** (Eq. S3) as well as \(\dim \neq 2\).
3. **Verdict on `OP-10`:** Because Theorem 2 rules out universal `copy` for non-simplicial state spaces, GKS cannot be restated inside a Markov category. Its exact algebraic home is **multiplicative norm-preserving composition algebras** (where positivity + faithfulness + associativity + \(\dim = 2\) isolate \(\mathbb{C}\), while dropping \(\dim = 2\) recovers \(\mathbb{R}, \mathbb{C}, \mathbb{H}\) and dropping associativity recovers Hurwitz's \(\mathbb{O}\)).

*Machine check:* `examples/src/thread-p-updating.mjs` (`checkOP10GKSAndFalseControls`).

---

## 5. Primary Sources Audited

- T. Fritz, *A synthetic approach to Markov kernels, conditional independence and theorems on sufficient statistics*, Adv. Math. 370 (2020), 107239, arXiv:1908.07021 (`FinStoch` Ex. 2.5, `FinSetMulti` Ex. 2.6/8.1, `FinStoch_±` Ex. 11.27 & Lemma 11.24).
- H. Barnum, J. Barrett, M. Leifer, A. Wilce, *Generalized No-Broadcasting Theorem*, Phys. Rev. Lett. 99 (2007), 240501, arXiv:0707.0620 (companion quant-ph/0611295).
- M.-D. Choi, *A Schwarz inequality for positive linear maps on \(C^*\)-algebras*, Illinois J. Math. 18 (1974), 565–574 (Cor. 2.8 & Thm. 3.1 multiplicative domain).
- J. Faraut, A. Korányi, *Analysis on Symmetric Cones*, Oxford University Press (1994), Ch. II–III (spectral theorem Thm. III.1.1–1.2, self-duality/homogeneity Thm. III.2.1, quadratic representation \(P(x) \in G(\Omega)\) for invertible \(x\), Prop. III.2.2).
- E. M. Alfsen, F. W. Shultz, *Geometry of State Spaces of Operator Algebras*, Birkhäuser (2003), Ch. 8–9, and A. Wilce, *Conjugates, Filters and Quantum Mechanics*, Quantum 3 (2019), 158 (Jordan–Lüders filters / compressions \(P(a^{1/2})\)).
- G. P. Barker, J. Foran, *Self-dual cones in Euclidean spaces*, Linear Algebra Appl. 13 (1976), 147–155 (polyhedral self-dual cones are simplicial; intrinsic non-self-duality of \(C_\square\)).
- D. Petz, *Sufficient subalgebras and the relative entropy of states of a von Neumann algebra*, Commun. Math. Phys. 105 (1986), 123–131 & Quart. J. Math. 39 (1988), 97–108; M. M. Wilde, *Recoverability in quantum information theory*, Proc. R. Soc. A 471 (2015), 20150338 (rotated Petz maps); M. Junge, R. Renner, D. Sutter, M. M. Wilde, A. Winter, *Universal recovery maps and approximate sufficiency of quantum relative entropy*, Ann. Henri Poincaré 19 (2018), 2955–2978 (\(\beta_0\)-twirled rotated Petz recovery).
- P. Goyal, K. H. Knuth, J. Skilling, *Origin of complex quantum amplitudes and Feynman's rules*, Phys. Rev. A 81 (2010), 022109, arXiv:0907.0909 (Eqs. S1–S5, Sec. III.1–III.2).
- H. Sati, U. Schreiber, *The Quantum Monadology*, arXiv:2310.15735 (Quant. Stud. Math. Found. 12, No. 25, 2025; Prop. 2.35/2.37 context-indexed Frobenius measurement monad).
