# Guarded hinge toy model: Löb–idempotence exclusion, cohesive factorization, and pointed fixed-point collapse

*Epic 3 Workstream 1 research note. Disposes the toy-model guarded hinge against OP-13, OP-21, and OP-22, updated after authorship-blind red-leg audit (`reviews/ws1-guarded-hinge-red-leg.md`).*

- **Status:** Exploratory result, red-leg audited and repaired (Workstream 1 completed).
- **Code:** `examples/src/guarded-hinge.mjs`, wired under `exploratory` in `examples/run.mjs` (`W-0034`, 11 checks).
- **Wiki / Transcript / Audit:** `W-0034` (`wiki/entries/w-0034-lob-transverse-and-pointed-collapse.md`), `T-2026-12-08-A`, `reviews/ws1-guarded-hinge-red-leg.md`.
- **Open problems touched:** `OP-13` (individual idempotents ruled out; positive non-commuting cohesive factorization `▷ ≅ ♯ ∘ ʃ` in `𝒮_2` and `▷ = j_0 ∘ ··· ∘ j_{n-1}` in `𝒮_n` established), `OP-21` (collapse of pointed, causal, reduced guarded fixed points), `OP-22` (not advanced by set-valued truncations).

---

## 1. Question and scope

Epic 3 Workstream 1 (`epics/epic-3-constraint-intersection-pivot.md` §4) asked whether adjoining the guarded "later" modality `▷` (Birkedal, Møgelberg, Schwinghammer, Støvring, *First steps in synthetic guarded domain theory: step-indexing in the topos of trees*, LMCS 8(4:1), 2012, `doi:10.2168/LMCS-8(4:1)2012`, hereafter **BMSS12**) to the repository's finite truncations `𝒮_n = PSh({1 < 2 < ··· < n})` and their pointed counterparts `𝒮_{n,*}` does any of three things:

1. **OP-13:** Places `▷` in a typed relation to the cohesive / Lawvere–Tierney modal ladder (`♭`, `♯`, `ʃ`, and Grothendieck topologies), or lets any cohesive modality validate a Löb-type axiom.
2. **OP-21:** Produces a nontrivial selection principle in the pointed setting via guarded self-reference `X ≅ F(▷X, ▷X)`.
3. **OP-22:** Introduces irreversible becoming in a way that tracks the non-equivalence of `Σ ⊣ Ω` or the unstable-to-stable comparison map.

**Headline verdict.** In both algebraic generality and bounded machine verification (`n = 2, 3, 4, 5`), the toy guarded hinge yields two sharp obstructions, one positive non-commuting cohesive factorization, and one semantic boundary:

- **Individual idempotence excluded, non-commuting composite realizes `▷` (OP-13):** Löb's rule is algebraically incompatible with nontrivial idempotence in *any* Heyting algebra (Theorem 1). Consequently no single non-degenerate Lawvere–Tierney topology and none of the individual cohesive modalities `♭`, `♯`, `ʃ` validates weak or internal Löb. However, **non-commuting composition bypasses Theorem 1**: in `𝒮_2`, the object-level composite of the two idempotent cohesive modalities `♯` (`◯_closed`) and `ʃ` (`◯_open`) is naturally isomorphic to the later endofunctor itself (`♯ ∘ ʃ ≅ ▷`, while `ʃ ∘ ♯ ≅ ∗`), and for every `n ≥ 2` in `𝒮_n`, `▷ = j_0 ∘ j_1 ∘ ··· ∘ j_{n-1}` is the exact non-commuting ordered composite of the `n` atomic Lawvere–Tierney topologies (while `♯_n ∘ ʃ_n = ▷^{n-1}`).
- **Pointed collapse for causal reduced functors (OP-21):** In `𝒮_{n,*}` and in the full pointed topos of trees `PSh(ω)_*`, every causal reduced mixed-variance functor `F : 𝒞^op × 𝒞 → 𝒞` (`F(0, 0) ≅ 0`) forces `X ≅ F(▷X, ▷X)` to have the unique solution `X ≅ 0` (Theorem 2). Nontrivial fixed points arise only by breaking reducedness (e.g. `X ≅ S⁰ ∨ ▷X` recovers `(Ω, ⊤)`, where the selector is the external seed `S⁰`), breaking causality (e.g. the reduced left-shift `◀` admits 4 solutions in `𝒮_{2,*}` up to size cap 4), or leaving pointedness (`Ω ≅ 1 + ▷Ω`, which is already rigid in full `PSh(ω)`: `|Aut_{PSh(ω)}(Ω)| = 1`, whereas `|Aut_{𝒮_n}(Ω)| = 2` is a top-stage boundary artifact of finite `𝒮_n`).
- **Semantic boundary (OP-22):** Because `𝒮_n` and `PSh(ω)` are `Set`-valued presheaf topoi, stagewise suspension `Σ` is trivial (the pushout `0 ← X → 0` in `Set_*` is `0`). Guardedness in `𝒮_{n,*}` does not see unstable homotopy (`Spc_*`) or `X → ΩΣX`; `OP-22` is untouched by this toy model.

---

## 2. Theorem 1: Löb excludes individual idempotents, while non-commuting composition generates `▷`

Let `H` be any Heyting algebra with bottom `⊥`, top `⊤`, meet `∧`, and Heyting implication `⇒`, and let `j : H → H` be an arbitrary function (not assumed monotone). Recall the two standard formulations of Löb's principle for `j`:

- **Weak (rule) Löb:** for all `p ∈ H`, if `j(p) ≤ p`, then `p = ⊤`.
- **Internal Löb:** for all `p ∈ H`, `(j(p) ⇒ p) ≤ p`.

Because `p ∧ a ≤ p` holds in every Heyting algebra, `p ≤ (a ⇒ p)` holds unconditionally; hence internal Löb is unconditionally equivalent to the equality `(j(p) ⇒ p) = p` (and in the internal logic of `PSh(ω)` corresponds to BMSS12 Theorem 2.7(2), p. 7: `∀p : Ω. (▷p → p) → p`, and axiomatic Löb induction, BMSS12 Theorem 6.8, p. 27: `∀p : Prop. (▷p → p) → p`). Internal Löb implies weak Löb: if `j(p) ≤ p`, then `(j(p) ⇒ p) = ⊤`, so internal Löb gives `⊤ ≤ p`, hence `p = ⊤`.

### Theorem 1 (Idempotence–Löb exclusion)

Let `H` be a Heyting algebra and `j : H → H` an idempotent map (`j(j(x)) = j(x)` for all `x ∈ H`).

1. If `j` validates weak Löb, then `j(x) = ⊤` for all `x ∈ H` (the constant-top / degenerate operator).
2. If in addition `j` is deflationary (`j(x) ≤ x` for all `x ∈ H`), then weak Löb forces `H` itself to be degenerate (`⊥ = ⊤`).
3. In particular, in any non-degenerate elementary topos `ℰ`, **no non-degenerate Lawvere–Tierney topology** (`j : Ω → Ω` preserving `⊤`, `∧`, and satisfying `j ∘ j = j`) and **no deflationary idempotent modality on `Sub_ℰ(1)`** (such as `♭` on `Sub_ℰ(1)`) can validate weak or internal Löb.

### Proof

1. Fix any `x ∈ H` and set `p := j(x)`. By idempotence, `j(p) = j(j(x)) = j(x) = p`, so in particular `j(p) ≤ p`. Weak Löb immediately yields `p = ⊤`, i.e. `j(x) = ⊤`.
2. If `j` is deflationary, setting `x = ⊥` gives `⊤ = j(⊥) ≤ ⊥`, so `⊥ = ⊤`.
3. Every Lawvere–Tierney topology `j : Ω → Ω` on `ℰ` induces an idempotent closure operator on the Heyting algebra `Sub_ℰ(U) = Hom_ℰ(U, Ω)` for every object `U ∈ ℰ`, in particular on `Sub_ℰ(1) = Γ(Ω)`. If `j` is non-degenerate, then `j ∘ ⊥ ≠ ⊤` in `Sub_ℰ(1)`: indeed, if `j ∘ ⊥ = ⊤`, then monotonicity of `j` (which follows from preservation of `∧`) would give `⊤ ∘ !_U = j ∘ ⊥ ∘ !_U ≤ j ∘ u` for every `u : U → Ω`, forcing `j = ⊤ ∘ !_Ω`. Thus `p := j(⊥) ∈ Sub_ℰ(1)` satisfies `j(p) = p < ⊤`, refuting weak (and hence internal) Löb. Likewise, any deflationary idempotent on a non-degenerate Heyting algebra `Sub_ℰ(1)` fails at `p = j(⊥) = ⊥ < ⊤`. □

*External vs. internal modality action.* In a cohesive topos, `♯` restricts to an internal Lawvere–Tierney topology `Ω → Ω`, whereas `♭` generally acts only externally on `Sub_ℰ(1)` (in `𝒮_2`, `♭ = [0, 0, 2]` on `Sub(*)` admits **no** natural extension `Ω → Ω`; verified exhaustively in `guarded-hinge.mjs`), and `ʃ` need not preserve general monomorphisms outside special models such as `𝒮_2` (e.g. `ʃ` fails to preserve `∂Δ[1] ↣ Δ[1]` in `sSet`). Theorem 1(1)–(2) applies to both internal `Ω → Ω` operators and external Heyting-algebra operators on `Sub_ℰ(1)`.

### Proposition 1 (Positive non-commuting cohesive factorization and LT lattice position in `𝒮_n`)

1. **Cohesive factorization in `𝒮_2`:** Under the `W-0002` dictionary `X_0 = X(2)`, `X_1 = X(1)`, the later endofunctor on `𝒮_2` is `▷(X_0 → X_1) = (X_1 → 1)`. For every object `X ∈ 𝒮_2`, the non-commuting composite of the two idempotent cohesive modalities `♯` (`◯_closed`) and `ʃ` (`◯_open`) satisfies
   \[
   \sharp(\int X) = \sharp(X_1 = X_1) = (X_1 \to 1) \cong \triangleright X,
   \qquad
   \int(\sharp X) = \int(X_0 \to 1) = (1 = 1) \cong \ast.
   \]
   On `Ω`, `j_{\mathrm{closed}} \circ j_{\mathrm{open}} = \triangleright`, while `j_{\mathrm{open}} \circ j_{\mathrm{closed}} = \top`. Non-commutativity of `♯` and `ʃ` is precisely what breaks idempotence and produces the Löb operator `▷` in `𝒮_2`.
2. **Atomic Lawvere–Tierney factorization and Fibonacci count in `𝒮_n` (`n ≥ 1`):** Let `j : Ω → Ω` be a natural Lawvere–Tierney topology on `𝒮_n`. Naturality forces `j_m(x) = \min(m, j_n(x))` for all `1 ≤ m ≤ n`, and `j_n` is uniquely determined by its fixed-point set `S ⊆ {0, …, n}` with `n ∈ S` (`2^n` total natural LT topologies).
   - For each `k ∈ {0, …, n-1}`, let `j_k` be the atomic natural LT topology fixing `{0, …, n} \setminus \{k\}` (sending `k ↦ k + 1` at stage `n`). Then at every stage `1 ≤ m ≤ n`, the non-commuting ordered composite equals `▷`:
     \[
     (j_0 \circ j_1 \circ \cdots \circ j_{n-1})_m = \triangleright_m,
     \]
     while the extremal cohesive pair `♯_n` (fixing `{n-1, n}`) and `ʃ_n` (fixing `{0, n}`) satisfies `(\sharp_n \circ \int_n)_n = \triangleright_n^{\,n-1}`.
   - A natural LT topology `j` satisfies `j ≤ ▷` pointwise iff its complement `{0, …, n-1} \setminus S` contains no two consecutive integers (otherwise `j_n` would jump by at least `2`). By standard Fibonacci recursion with `F_1 = F_2 = 1`, there are exactly `F_{n+2}` such topologies (`2, 3, 5, 8, 13, 21` for `n = 1, …, 6`).
   - Since each atomic `j_k` satisfies `j_k ≤ ▷` and `(j_k)_m(k) = \min(m, k+1) = \triangleright_m(k)`, the **pointwise join** of the LT topologies `≤ ▷` equals `▷` identically.
   - Any idempotent closure operator `k ≥ ▷` satisfies `k_m(0) ≥ \triangleright_m^m(0) = m = \top_m`, so the join of the LT topologies `≤ ▷` in the **lattice of Lawvere–Tierney topologies** collapses to degenerate `⊤`. □

### Consequence for `OP-13`

No single idempotent modality at any rung of a cohesive or Lawvere–Tierney ladder can validate Löb's rule (Theorem 1). At the same time, `▷` is **not** isolated from cohesion in `𝒮_2` or `𝒮_n`: it arises canonically as the non-commuting composite `♯ ∘ ʃ` in `𝒮_2` and as `j_0 ∘ ··· ∘ j_{n-1}` in `𝒮_n` (Proposition 1). Thus `OP-13`'s individual-modality question is disposed negatively, while its typed-relation question receives a concrete positive factorization at finite stages.

---

## 3. Theorem 2: Pointed fixed-point collapse for causal reduced mixed-variance functors

Let `𝒮_n = PSh({1 < 2 < ··· < n})` be the `n`-stage truncation of the topos of trees `PSh(ω)` (BMSS12 §2.1 and `W-0002` variance convention: stage `m` is the step-budget index, with restrictions `r_m : X(m) → X(m - 1)` mapping from higher step-budget stages / earlier Kripke worlds to smaller step-budget stages / later Kripke worlds). Let `𝒮_{n,*}` be the category of pointed presheaves `{1 < ··· < n}^op → Set_*`, with zero object `0 = (* ← * ← ··· ← *)`.

Recall the **later endofunctor** `▷ : 𝒮_{n,*} → 𝒮_{n,*}` (and on `PSh(ω)_*`, BMSS12 §2.1):

- `(▷X)(1) = {*}` (singleton with unique basepoint),
- `(▷X)(m) = X(m - 1)` for `m ≥ 2`, with basepoint `*_{X(m-1)}`,
- restriction `r_2^{▷X} : X(1) → {*}` is unique, and `r_m^{▷X} = r_{m-1}^X` for `m ≥ 3`.

Let `𝒞` be either `𝒮_{n,*}` (`n ≥ 1`) or `PSh(ω)_*`, and let `i_m^* : 𝒞 → 𝒮_{m,*}` denote truncation to stages `{1, …, m}` (`Y|_{\le m} := i_m^*(Y)`). Call a mixed-variance functor `F : 𝒞^op × 𝒞 → 𝒞` (covering covariant endofunctors `Y ↦ F(Y)` by ignoring the first variable, as well as the pointed internal hom `(Y, Z) ↦ [Y, Z]_*`):

- **causal** (truncation-respecting) if for every stage `m ≥ 1` and all objects `Y_1, Y_2, Z_1, Z_2 ∈ 𝒞`,
  \[
  Y_1|_{\le m} \cong Z_1|_{\le m} \ \text{ and } \ Y_2|_{\le m} \cong Z_2|_{\le m}
  \;\Longrightarrow\;
  F(Y_1, Y_2)|_{\le m} \cong F(Z_1, Z_2)|_{\le m}
  \]
  (equivalently, on isomorphisms, `i_m^* ∘ F` factors through `i_m^* × i_m^*`; this holds automatically for every pointwise construction `id, ∨, ×, ∧` and also for the pointed internal hom `[Y, Z]_*`, because by Yoneda `[Y, Z]_*(m) = Hom_{𝒮_{m,*}}(Y|_{\le m}, Z|_{\le m})`),
- **reduced** if `F(0, 0) ≅ 0`.

### Theorem 2 (Pointed collapse for causal reduced mixed-variance functors)

Let `F : 𝒞^op × 𝒞 → 𝒞` be a causal, reduced mixed-variance functor on `𝒞 = 𝒮_{n,*}` (`n ≥ 1`) or `𝒞 = PSh(ω)_*`. Then up to pointed isomorphism, the guarded fixed-point equation

\[
X \cong F(\triangleright X, \triangleright X)
\]

has the **unique solution** `X ≅ 0`.

### Proof

By induction on the stage `m ≥ 1`, we show `X|_{\le m} ≅ 0|_{\le m}` (i.e. `|X(k)| = 1` for all `1 ≤ k ≤ m`).

- **Base case (`m = 1`):** By definition of `▷`, `(▷X)(1) = {*} = 0(1)`, so `(▷X)|_{\le 1} = 0|_{\le 1}`. Since `F` is causal and reduced,
  \[
  X|_{\le 1} \cong F(\triangleright X, \triangleright X)|_{\le 1} \cong F(0, 0)|_{\le 1} \cong 0|_{\le 1}.
  \]
- **Inductive step (`m → m + 1`):** Assume `X|_{\le m} ≅ 0|_{\le m}`. Then for every `k ≤ m + 1`, `(▷X)(k)` is `{*}` (for `k = 1`) or `X(k - 1) ≅ {*}` (for `2 ≤ k ≤ m + 1`), so `(▷X)|_{\le m+1} ≅ 0|_{\le m+1}`. By causality and reducedness of `F`,
  \[
  X|_{\le m+1} \cong F(\triangleright X, \triangleright X)|_{\le m+1} \cong F(0, 0)|_{\le m+1} \cong 0|_{\le m+1}.
  \]

Thus `X(m)` is a singleton for every stage `m` (`1 ≤ m ≤ n` in `𝒮_{n,*}`, or all `m ≥ 1` in `PSh(ω)_*`), so `X ≅ 0`. □

### Remarks on scope, BMSS12 Theorem 2.14, and automorphism rigidity of `Ω`

1. **Relationship to BMSS12 Theorems 2.4 and 2.14.** In unpointed `PSh(ω)`, BMSS12 Theorem 2.4 (p. 7) constructs `fix_X : (▷X → X) → X` for contractive *morphisms*, while **Theorem 2.14** (p. 10) proves that every strong (`S`-enriched) locally contractive mixed-variance functor `F : S^op × S → S` (Definition 2.12, p. 9) has a unique fixed point `X ≅ F(X, X)` up to isomorphism. Theorem 2 above is an elementary pointed analogue that does not even require `S`-enrichment/strength: causality plus `F(0, 0) ≅ 0` directly forces `X ≅ 0` by stage induction.
2. **Breaking reducedness vs. breaking causality.**
   - *Non-reduced seeds (`F(0, 0) ≇ 0`):* Taking `F(Y, Z) = S⁰ ∨ Z` (where `S⁰` is the constant 2-element pointed presheaf, so `F(0, 0) = S⁰`) yields the unique pointed fixed point `X ≅ S⁰ ∨ ▷X ≅ (Ω, ⊤)`. The nontriviality is supplied by the external seed `S⁰`; `▷` unfolds that seed along the step-index clock.
   - *Non-causal functors:* Dropping causality immediately breaks uniqueness even for reduced functors. On `𝒮_{n,*}`, the reduced left-shift `(◀Y)(m) = Y(m + 1)` for `m < n` and `(◀Y)(n) = {*}` peeks at higher step-budget stages `m + 1` (earlier Kripke worlds); then `◀(▷X)` recovers `X|_{\le n-1}` at stages `1..n-1` and `{*}` at stage `n`, admitting 4 fixed points in `𝒮_{2,*}` up to size cap 4 (`examples/run.mjs` [W-0034]).
3. **Automorphism rigidity of `Ω ≅ 1 + ▷Ω` (`𝒮_n` vs. `PSh(ω)`).**
   - In every finite truncation `𝒮_n` (`n ≥ 1`), unpointed `Ω` has **`|Aut_{𝒮_n}(Ω)| = 2`**: the non-identity automorphism swaps the top two truth values `n` and `n - 1` at stage `n` while acting as the **identity on all stages `1, …, n - 1`**. Fixing the basepoint `⊤` collapses this to `|Aut_{𝒮_{n,*}}(Ω, ⊤)| = 1`.
   - In the full topos of trees `PSh(ω)`, **`|Aut_{PSh(ω)}(Ω)| = 1`** (already rigid unpointed!). Proof: for every `m ≥ 1`, the restriction `r_{m+1} : Ω(m + 1) → Ω(m)` has a unique fiber of size 2 (namely `{m, m + 1}` over `m ∈ Ω(m)`), while all other fibers have size 1; hence every automorphism of `Ω` in `PSh(ω)` fixes `m ∈ Ω(m)` for every `m ≥ 1`, which forces it to fix `{m, m + 1}` elementwise at `m + 1` and by downward induction every element at every stage. Thus `|Aut_{𝒮_n}(Ω)| = 2` is strictly a top-stage boundary artifact of finite truncation, not a `ℤ/2` symmetry of `Ω` in `PSh(ω)`.

---

## 4. Machine-checked finite verifications (`examples/src/guarded-hinge.mjs`)

All computations below are implemented in `examples/src/guarded-hinge.mjs` and verified under `node examples/run.mjs exploratory` (11 checks tagged `W-0034`; `core` remains untouched at 34/34).

| Verification | Scope / Cap | Observed Result |
|---|---|---|
| Preflight & mutation rejections | `n = 3` pointed tree & `Ω`-endo | Malformed basepoint (`r[2][0] = 1`) rejected; non-natural `Ω`-map rejected. |
| Internal Heyting implication & strong Löb | `m = 2, 3, 4` on `Ω(m) = {0,…,m}` | `⇒` is natural for `m ≤ 4`; `(▷p ⇒ p) = p` holds identically for all `p ∈ Ω(m)`. |
| Exhaustive idempotents on `Ω(m)` | `m = 2, 3, 4` (all idempotents & monotone idempotents) | All idempotents: `10, 41, 196`; monotone idempotents: `8, 21, 55`. Survivors of weak or internal Löb: `1` (constant `⊤` only). Deflationary survivors: `0`. |
| Natural Lawvere–Tierney topologies on `𝒮_n` | `n = 2, 3, 4` (all natural `j : Ω → Ω` with LT axioms) | Total natural LT topologies: `4, 8, 16` (`2^n`). `▷` is natural but not LT. Non-degenerate LT validating Löb: `0`. LT topologies pointwise `≤ ▷`: `3, 5, 8` (`F_{n+2}`). Their pointwise join equals `▷`, whereas their LT-lattice join is degenerate `⊤`. |
| `𝒮_2` cohesive modalities & factorization (`sierpinski.mjs`) | `Sub(*)` and all `11` objects of `testFamily()` | `♭ = [0,0,2]`, `♯ = [1,1,2]`, `ʃ = [0,2,2]` all refute weak/internal Löb on `Sub(*)`; `♭` admits **no** natural extension `Ω → Ω`; **positive factorization** `♯(ʃ(X)) ≅ ▷X` on all 11 objects and on `Sub(*)`, while `ʃ(♯(X)) ≅ ∗`. |
| Atomic LT factorization in `𝒮_n` | `n = 2, 3, 4, 5` | Every atomic `j_k` is a natural LT topology; ordered composite `j_0 ∘ j_1 ∘ ··· ∘ j_{n-1} = ▷` at every stage `m ≤ n`; `♯_n ∘ ʃ_n = ▷^{n-1}`. |
| Smash-hom adjunction | `𝒮_{2,*}` cap 2 (`125` triples) + `𝒮_{3,*}` 4-object slice (`64` triples) | `|Hom_*(Z ∧ A, B)| = |Hom_*(Z, [A, B]_*)|` holds on all checked triples (certifying `pointedInternalHom`). |
| Pointed fixed points `X ≅ F(▷X, ▷X)` (causal vs. non-causal) | `F ∈ {id, ∨, ×, ∧, [−,−]_*}`; `n=2` cap `4` (`41` classes), `n=3` cap `3` (`101` classes), `n=4` cap `2` (`34` classes); plus non-causal `◀` in `𝒮_{2,*}` cap `4` | Every causal reduced `F` has the **unique** solution `X ≅ 0`. Non-causal reduced `◀` admits `4` solutions in `𝒮_{2,*}` cap `4`. |
| Non-reduced `X ≅ S⁰ ∨ ▷X` and `Ω` rigidity | `n = 2` cap `4`, `n = 3` per-stage cap `[2,3,4]`; iteration & `Aut` for `n = 2, 3, 4` | Unique solution `(Ω, ⊤)` in exhaustive search (`n = 2, 3`) and exact match with `(S⁰ ∨ ▷)^n(0)` (`n = 2, 3, 4`). Unpointed `|Aut_{𝒮_n}(Ω)| = 2` acts as identity on stages `1..n-1` (confirming `|Aut_{PSh(ω)}(Ω)| = 1`); pointed `|Aut_*(Ω, ⊤)| = 1`. |

---

## 5. Semantic boundary and OP-22

The finite categories `𝒮_n` and `𝒮_{n,*}`, and the full topos of trees `PSh(ω)`, are 1-topoi (sets varying over a poset), not ∞-topoi of spaces. In `Set_*`, the reduced suspension of any pointed set `X` is the pushout `0 ← X → 0`, which is canonically `0`; consequently stagewise `Σ` on `𝒮_{n,*}` is identically `0` and the unit `X → ΩΣX` collapses to the zero map. Nothing in this toy model touches unstable homotopy (`Spc_*`), the Freudenthal range, or the failure of stabilization (`OP-22`). Any claim that guarded recursion models irreversible measurement or the unstable-to-stable comparison map requires working in a genuinely homotopical guarded setting (e.g. guarded spaces `Fun(ω^op, Spc_*)`) where `Σ` is nontrivial — and even there, Theorem 2's stage-induction obstruction warns that any reduced causal functor of `▷X` (including `Σ ∘ ▷` and `ΩΣ ∘ ▷`) still collapses stagewise to contractible `0`.

---

## 6. Evidence, scoped

- **Claim:** In `𝒮_n`, `𝒮_{n,*}`, `PSh(ω)`, and `PSh(ω)_*`: (1) no single idempotent modality or non-degenerate Lawvere–Tierney topology validates weak or internal Löb, whereas non-commuting cohesive/LT composites realize `▷` (`♯ ∘ ʃ ≅ ▷` in `𝒮_2`, `j_0 ∘ ··· ∘ j_{n-1} = ▷` in `𝒮_n`); (2) every causal reduced mixed-variance functor `F` forces `X ≅ F(▷X, ▷X)` to collapse uniquely to `0`; (3) set-valued truncations do not advance `OP-22`.
- **Ambient setting and hypotheses:** Arbitrary Heyting algebras and non-degenerate elementary topoi (Theorem 1); `𝒮_n` (`n ≥ 1`) with `W-0002` variance dictionary (Proposition 1); pointed `𝒮_{n,*}` and `PSh(ω)_*` with causal reduced mixed-variance `F : 𝒞^op × 𝒞 → 𝒞` (Theorem 2).
- **Conclusion:** Individual cohesive modalities cannot carry Löb, though their non-commuting composite in `𝒮_2` does; pointed, causal, reduced set-valued guarded self-reference yields no nontrivial selector for `OP-21`; `OP-22` is untouched.
- **Depends on:** `W-0002` (`𝒮_2` variance dictionary); `spec/01-level-1.md` and `spec/02-level-2.md` (`♭`, `♯`, `ʃ`, Grothendieck topologies in `𝒮_2`); BMSS12 (LMCS 8(4:1), 2012: Theorems 2.4, 2.7(2), Definition 2.12, Theorem 2.14, Theorem 6.8).
- **Evidence, with scope:** Self-contained algebraic proofs (Theorems 1–2, Proposition 1, `|Aut_{PSh(ω)}(Ω)| = 1`); exhaustive finite machine verification (`examples/src/guarded-hinge.mjs`, 11 exploratory checks in `examples/run.mjs`); primary-source audit of BMSS12; authorship-blind red-leg audit and repair (`reviews/ws1-guarded-hinge-red-leg.md`).
- **Additional bridge or choice:** Passing from `𝒮_n` to higher cohesive ∞-topoi or genuinely homotopical guarded spaces `Fun(ω^op, Spc_*)` (for `OP-22`), or replacing Löb induction with non-causal / non-reduced / operator-algebraic self-reference (for `OP-21`), requires new structure not supplied here.
- **What this does not establish:** Does not rule out (a) non-commuting composites of cohesive modalities generating guarded/Löb dynamics (in fact `♯ ∘ ʃ ≅ ▷` in `𝒮_2` demonstrates the opposite), (b) unpointed, non-reduced, or non-causal guarded fixed points, or (c) homotopical irreversibility in `Spc_*` (`OP-22`).
- **Best current counterexample attempt:** (1) For `OP-13`: `♯ ∘ ʃ ≅ ▷` in `𝒮_2` (and `j_0 ∘ ··· ∘ j_{n-1} = ▷` in `𝒮_n`) breaks the naive claim that `▷` is disconnected from cohesion — found by the red leg and incorporated as Proposition 1. (2) For Theorem 2: dropping causality via the reduced left-shift `◀` yields 4 fixed points in `𝒮_{2,*}` at cap 4 (machine-checked); dropping reducedness via `S⁰ ∨ ▷X` yields `(Ω, ⊤)` (machine-checked).
