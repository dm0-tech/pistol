# Failure-Mode-Split Blind Red-Leg Review — Thread P Updating, Markov Categories, and Standing False Controls (`W-0037`)

*Date:* 2026-12-09
*Targets reviewed:* `notes/thread-p-updating-and-controls.md`, `examples/src/thread-p-updating.mjs`, `examples/run.mjs` (`[W-0037]`), `wiki/entries/w-0037-thread-p-markov-luders-petz-and-gks.md`, `OPEN-PROBLEMS.md` (`OP-8`, `OP-9`, `OP-10`, `OP-22`), `epics/epic-4-rosetta-table.md`.
*Protocol:* First execution of the updated `AGENTS.md` failure-mode-split blind red-leg gate: two narrow, authorship-blind reviewers run in parallel with disjoint mandates — **Track A** (false-control leaks, hidden assumptions, and adversarial counterexample hunting) and **Track B** (statement-only clean-room reproof of Hinges A & B prior to reading draft proofs, plus primary-source hypothesis audit).

---

## Executive Summary

- **Total findings across both tracks:** **1 Break**, **11 distinct Underpriced items** (8 from Track A, 4 from Track B, with 1 overlap on Theorem 3(a)(3)), **9 Preferences**.
- **Core mathematical survival:** All four theorems (Theorems 1–4) and the substantive verdicts on `OP-8`, `OP-9`, `OP-10`, and `OP-22` **survived**. Both **Hinge A (Theorem 2: universal affine broadcasting forces a finite-dimensional simplex)** and **Hinge B (Theorem 3(b): exact unrotated Jordan–Petz Bayesian inversion across all finite-dimensional Euclidean Jordan algebras, including non-associative \(\mathfrak{h}_3(\mathbb{O})\))** were **independently reproved from statements and definitions alone** in Track B with zero hidden hypotheses.
- **Value of splitting by failure mode:** Track A and Track B overlapped on only 1 of 12 Break/Underpriced findings, showing clear orthogonal coverage between code/false-control adversarial hunting and clean-room/primary-source auditing.
- **Disposition:** Every Break (1/1), every Underpriced item (11/11), and all substantive Preferences were fixed in place prior to promoting `W-0037` to `Status: checked`.

---

## Track A Findings (False-Control Leaks, Hidden Assumptions & Counterexample Hunt)

### Break (1)
- **A-B1 (`notes/thread-p-updating-and-controls.md` §1):** Typed \(D : \mathrm{FinSet} \to \mathrm{FinSet}\), whereas \(D(X) \cong \Delta_{|X|-1}\) is uncountable for \(|X| \ge 2\).
  - *Fix:* Retyped \(D : \mathrm{Set} \to \mathrm{Set}\) (finite-support distribution monad), restricting to a relative monad \(\mathrm{FinSet} \to \mathrm{Set}\) with Kleisli category \(\mathbf{FinStoch}\).

### Underpriced (8)
- **A-U1 (`examples/src/thread-p-updating.mjs`, Check 2):** `checkOP9NoBroadcastingForcesSimplex` was tautological/hardcoded (`void dimK;`, hardcoded `sqLhs = Qhalf`, `marg1 = p`).
  - *Fix:* Replaced with exact rational vector dot products on constructed Bloch vectors/effects in \(\mathbb{Q}^{\dim\mathbb{K}+2}\), actual square-gbit vertex midpoints and covectors, and explicit \(3 \times 3\) diagonal joint matrices \(J_{ij} = p_i\delta_{ij}\) summed over rows/columns.
- **A-U2 (`examples/src/thread-p-updating.mjs`, Check 1):** Omitted `boxOpen`, compared presheaves by cardinality only (`s2SizeEq`) ignoring restriction maps, and hardcoded `subDistEmptySize = 1`.
  - *Fix:* Tested all five modalities (`flat, sharp, shape, boxOpen, laterS2`) via exact presheaf isomorphism (`isIso` from `sierpinski.mjs`), and replaced `D_{≤1}` with an explicit denominator-2 rational sub-distribution enumerator verifying \(|D_{\le 1}(\emptyset)| = 1\), \(|D_{\le 1}(1)| = 3\), and `del` naturality failure (`1/2 ≠ 1`).
- **A-U3 (Theorem 4 split-complex false control):** Isolated \(\mathcal{A}_{+1}\) as failing *only* positivity (an artifact of fixing \(N_{+1}\)), whereas \(\mathcal{A}_{+1}\) also has zero divisors \((1+j)(1-j)=0\) killing faithfulness for *every* multiplicative rule \(P\) (including nonnegative \(P(z) = N_{+1}(z)^2\)). Check 6 also lacked executable assertions for \(\mathbb{R}\).
  - *Fix:* Updated Theorem 4, `W-0037`, `OPEN-PROBLEMS.md`, and Check 6 with both zero-divisor witness \((1+j)(1-j)=0\) and 20-trial executable \(\mathbb{R}\) assertions.
- **A-U4 (Theorem 3 False Control 3A — square gbit inner-product dependence):** Showing \(C_\square^* \subsetneq C_\square\) for the standard Euclidean inner product alone does not rule out self-duality under another positive-definite inner product.
  - *Fix:* Added the explicit intrinsic proof (any symmetric matrix sending primal extreme rays \((\pm 1,\pm 1,1)\) to positive multiples of dual rays \((\pm 1,0,1),(0,\pm 1,1)\) has \(2\times 2\) block determinant \(-2q^2 < 0\); Barker–Foran 1976) both in the note and exhaustively over all 8 opposite-preserving extreme-ray bijections in Check 5.
- **A-U5 (Theorem 3(a)(3) projection invertibility slip — also caught by Track B):** Quantified over invertible effects \(0 < a \le I\) while asserting repeatability on projections \(p\) (nontrivial projections are non-invertible and require \(\langle p, \rho \rangle > 0\); also "non-commuting" should specify operator-non-commuting \([L_a, L_b] \neq 0\)).
  - *Fix:* Rephrased for general effects \(0 \le a \le I\) with \(\langle a, \rho \rangle > 0\), separating invertible \(a\) (Faraut–Korányi Prop. III.2.2) from general \(a \in \overline{\Omega}_A\) (density/continuity) and operator-non-commutativity \([L_a, L_b] \neq 0\).
- **A-U6 (Theorem 3(a)(2) equality case):** Omitted the non-associative Jordan step from \(\langle e_i, c_k \rangle = 0\) to \(e_i \circ \rho = \alpha_i e_i\).
  - *Fix:* Added the self-contained 3-line Euclidean Jordan Peirce lemma (\(\langle p, q \rangle = 0 \implies P(q)p = 0\) and \(\tfrac{1}{2}\|p_{1/2}\|^2 = 0 \implies p \circ q = 0\)).
- **A-U7 (`epics/epic-4-rosetta-table.md` column mismatch):** Placed `OP-8` and `OP-9` inside the "Stable homotopy" column of the "Updating on evidence" row.
  - *Fix:* Moved `OP-8`/`OP-9` into the "Classical probability" column and left "Stable homotopy" honestly blank.
- **A-U8 (`examples/src/thread-p-updating.mjs` Checks 4–5):** Check 5 tested only CP convex combinations (missing non-CP positive maps); Check 4 did not assert `repeatCount > 0`; Check 5 header mentioned split \(\mathfrak{h}_3(\mathbb{O}_s)\) without executing it inside Check 5.
  - *Fix:* Mixed genuinely non-CP matrix transposition / octonion conjugation (\(X \mapsto X^T / \bar{x}_i\)) into all 10,000 Check 5 channels, asserted `repeatCount > 0` per algebra in Check 4, and invoked `checkEuclideanConeScalingVsSplitAlbert()` directly inside Check 5.

---

## Track B Findings (Clean-Room Reproof & Primary-Source Audit)

### Phase 1 — Statement-Only Clean-Room Reproof Verdicts
- **Hinge A (Theorem 2 — Universal affine broadcasting forces a finite-dimensional simplex):** **PROVED from scratch** (extreme-ray cloning via bipolar theorem + linear iteration \(\Phi_n(x) = x^{\otimes n}\) + Vandermonde linear independence; confirms no exposed-point or minimal-tensor assumption is needed, and confirms pure linearity of \(\Phi_n\) suffices).
- **Hinge B (Theorem 3(b) — Exact unrotated Jordan–Petz Bayesian inversion in \(\mathfrak{h}_3(\mathbb{O})\)):** **PROVED from scratch** for general PTP maps \(\mathcal{E} : A \to B\) between any finite-dimensional Euclidean Jordan algebras (zero associativity, zero complete positivity, zero self-adjointness required).

### Phase 2 — Primary-Source & Comparison Findings (0 Breaks, 4 Underpriced)
- **B-U1 (Theorem 3(a)(3) domain slip):** Overlaps A-U5; fixed.
- **B-U2 (Barnum–Hilgert 2019 misattribution):** Barnum–Hilgert (`arXiv:1904.03753`) proves spectrality + strong symmetry, not Jordan–Lüders filters.
  - *Fix:* Replaced with primary sources **Alfsen–Shultz (2003)** (*Geometry of State Spaces of Operator Algebras*, Ch. 8–9) and **Wilce (2019)** (*Quantum* 3, 158).
- **B-U3 (GKS 2010 hypothesis misstatement):** GKS assumes commutativity only for parallel addition \(\oplus\) (Eq. S1), *not* series multiplication \(\odot\). Consequently, **both \(\mathbb{R}\) and \(\mathbb{H}\)** satisfy GKS's algebraic/norm axioms and are excluded only by the explicit \(\dim = 2\) pair postulate; only \(\mathbb{O}\) breaks associativity of \(\odot\) (S3).
  - *Fix:* Corrected Theorem 4, `W-0037`, `OPEN-PROBLEMS.md`, `examples/run.mjs`, and Check 6 (which now verifies associativity of \(\mathbb{H}\) alongside non-commutativity of \(\mathbb{H}\) and non-associativity of \(\mathbb{O}\)).
- **B-U4 (Petz 1986/1988, Wilde 2015, and JRSWW 2018 attribution nuance):** Unrotated transpose map is Petz (1986/1988); single-time rotated Petz maps are Wilde (2015); Junge–Renner–Sutter–Wilde–Winter (2018) establishes the \(\beta_0(t)\)-twirled integral \(\int \beta_0(t)\,\mathcal{R}^{[t/2]}_{\rho,\mathcal{E}}\,dt\).
  - *Fix:* Cited all three accurately in `notes/thread-p-updating-and-controls.md` and `W-0037`.

### Preferences Adopted
- Explicitly noted bipolar theorem \((C^*)^* = C\) and simplified \(\Phi^{(k)}\) iteration to pure linearity in Theorem 2; renamed "Choquet simplex" to "finite-dimensional simplex"; generalized Theorem 3(b) to \(\mathcal{E} : A \to B\); noted Faraut–Korányi Prop. III.2.2 applies to invertible \(x\); fixed `BBWL` → `BBLW` typo and noted Fritz's `FinSetMulti` naming; refined Quantum Monadology attribution (Prop. 2.35/2.37 Frobenius monad + dagger/inner-product Born rule); computed `diagRho` directly via `P(e_1)ρ + P(e_2)ρ + P(e_3)ρ` in Check 4; separated mixture flattening (`μ`) from marginalization (`⟨Dπ₁, Dπ₂⟩`) in the Rosetta table.

---

## Correction disposition — 2026-12-09

**A-U8 reopened.** The review's statement that entrywise
transposition/conjugation is positive in all four algebras was false.  For
\(v=(1,i,j)^T\) and \(X=vv^*\in\mathfrak h_3(\mathbb H)\), exact arithmetic
gives \(X^2=3X\) but \(\langle X,\overline X\rangle=-3\).  Hence
\(\overline X\) is outside the self-dual positive cone.  The witness embeds
unchanged in \(\mathfrak h_3(\mathbb O)\); see W-0038.

The original review is preserved above as the historical record.  Check 5
now uses only certified positive measure-and-prepare and normalized
quadratic-representation channels in its four-algebra trial family.
Positive non-complete-positivity is tested separately by complex matrix
transposition, whose Choi swap operator has value \(-2\) on the
unnormalized antisymmetric vector \(|01\rangle-|10\rangle\).

### Targeted correction reviews

*Reviewed commits:* `ee7ce4f` (replacement implementation) and `67afac6`
(review dispositions).
*Reviewer/tool identities:* Cursor general-purpose agent
`6ad0b4b5-2d41-4fca-af43-c94751d8da1b` (boundary/channel attack) and Cursor
general-purpose agent `d3ba895c-fe5d-4ca2-ba70-2f77b2987c1d`
(statement-only witness rederivation and Choi audit).

- **Track C — boundary/channel attack:** 0 Breaks, 1 Underpriced.  Confirmed
  positivity, trace preservation, implemented adjoints, and faithful outputs
  for the replacement family, and confirmed the quaternionic witness embeds
  in the Albert algebra.  Found that the labels called all 10,000 channels
  non-self-adjoint and the numerical recovery exact, although the code checked
  one non-self-adjoint witness per algebra at tolerance \(10^{-7}\).
- **Track D — clean-room witness and Choi audit:** 0 Breaks, 1 Underpriced.
  Independently recovered repository coordinates
  \(x_1=-k,x_2=j,x_3=-i\), derived \(X^2=3X\) and
  \(\bar Xv=-v\), verified the octonionic embedding and the transpose Petz
  formula, but found the Choi value \(-2\) hardcoded rather than computed.
- **Dispositions:** Evidence labels now say “faithful-interior numerical
  trials” and record one non-self-adjoint witness per algebra.  Check 5 now
  constructs the swap Choi matrix and computes its expectation on
  \(|01\rangle-|10\rangle\).  Both reviewers re-ran their assigned attack
  against the dispositions and reported **0 Breaks, 0 Underpriced**.

**Status:** A-U8 closed by correction.  The theorem survives under its stated
positivity hypothesis; the false computational component remains filed as
W-0038.  No unresolved assumption remains beyond the numerical trials'
explicit faithful-interior scope.

### Mutation-gap follow-up — 2026-12-09

*Reviewed commit:* `11bb29a` (component-wise boundary gate).
*Reviewer/tool identity:* Cursor general-purpose reviewer
`8d25c722-e09c-49b2-a1cb-ecacc1306d53`.

The prior correction proved that entrywise conjugation was not positive, but
its Check 5 mutation still passed when the old component was restored in
both the forward and adjoint implementations. The repair makes the actual
channel from one shared array of component entries and certifies every
admitted component separately on W-0038's rank-one quaternionic boundary
witness. The gate checks positivity, trace preservation through the
implemented adjoint, and the adjoint identity before averaging, so an
interior-state mixture cannot hide a bad summand.

The authorship-blind reviewer ran the focused 10,000-trial check and the full
exploratory suite (`61/61`), then temporarily inserted the legacy
conjugation entry into the actual shared component array with conjugation as
both its forward and adjoint fields. Check 5 failed with
`channel component failed boundary certification:
legacy-entrywise-conjugation`; the reviewer restored a clean worktree.
Result: **0 Breaks, 0 Underpriced, 1 wording Preference**, repaired by
describing one component array with forward/adjoint fields rather than two
literal lists. The remaining numerical scope is unchanged and explicit.
