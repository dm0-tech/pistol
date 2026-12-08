# Guarded hinge toy model: Löb transversality and pointed fixed-point collapse

*Epic 3 Workstream 1 research note. Disposes the toy-model guarded hinge against OP-13, OP-21, and OP-22.*

- **Status:** Exploratory negative result (Workstream 1 completed; pending red-leg audit).
- **Code:** `examples/src/guarded-hinge.mjs`, wired under `exploratory` in `examples/run.mjs` (`W-0034`, 10 checks).
- **Wiki / Transcript:** `W-0034` (`wiki/entries/w-0034-lob-transverse-and-pointed-collapse.md`), `T-2026-12-08-A`.
- **Open problems touched:** `OP-13` (sharp negative on cohesion-ladder placement), `OP-21` (collapse of reduced causal guarded fixed points), `OP-22` (not advanced by set-valued truncations).

---

## 1. Question and scope

Epic 3 Workstream 1 (`epics/epic-3-constraint-intersection-pivot.md` §4) asked whether adjoining the guarded "later" modality `▷` (Birkedal, Møgelberg, Schwinghammer, Støvring, *First steps in synthetic guarded domain theory: step-indexing in the topos of trees*, LMCS 8(4:1), 2012, `doi:10.2168/LMCS-8(4:1)2012`, hereafter **BMSS12**) to the repository's finite truncations `𝒮_n = PSh({1 < 2 < ··· < n})` and their pointed counterparts `𝒮_{n,*}` does any of three things:

1. **OP-13:** Places `▷` cleanly in or alongside the cohesive / Lawvere–Tierney modal ladder (`♭`, `♯`, `ʃ`, and Grothendieck topologies), or lets any cohesive modality validate a Löb-type axiom.
2. **OP-21:** Produces a nontrivial selection principle in the pointed setting via guarded self-reference `X ≅ F(▷X)`.
3. **OP-22:** Introduces irreversible becoming in a way that tracks the non-equivalence of `Σ ⊣ Ω` or the unstable-to-stable comparison map.

**Headline verdict (collapse).** In both algebraic generality and bounded machine verification (`n = 2, 3, 4`), the toy guarded hinge collapses on the intended positive claims and yields two crisp structural obstructions plus one semantic boundary:

- **Transversality (OP-13):** Löb's rule is algebraically incompatible with nontrivial idempotence in *any* Heyting algebra (Theorem 1). Consequently no non-degenerate Lawvere–Tierney topology, and none of the cohesive idempotent modalities `♭`, `♯`, `ʃ`, validates weak or internal Löb. In `𝒮_n` (`n = 2, 3, 4`), `▷` is the *pointwise* join of the Lawvere–Tierney topologies below it, while their join in the lattice of Lawvere–Tierney topologies collapses to the degenerate top topology `⊤`.
- **Pointed collapse (OP-21):** In `𝒮_{n,*}` and in the full pointed topos of trees `PSh(ω)_*`, every causal reduced endofunctor `F` (i.e. `F(0) ≅ 0`, stagewise independent of higher stages) forces `X ≅ F(▷X)` to have the unique solution `X ≅ 0` (Theorem 2). Non-trivial fixed points arise only from non-reduced `F(0) ≇ 0`, where the selector is the seed `F(0)` rather than `▷` itself (e.g. `X ≅ S⁰ ∨ ▷X` recovers `(Ω, ⊤)` with trivial pointed automorphism group `|Aut_*(Ω, ⊤)| = 1`).
- **Semantic boundary (OP-22):** Because `𝒮_n` and `PSh(ω)` are `Set`-valued presheaf topoi, stagewise suspension `Σ` is trivial (the pushout `0 ← X → 0` in `Set_*` is `0`). Guardedness in `𝒮_{n,*}` does not see unstable homotopy or `X → ΩΣX`; `OP-22` is untouched by this toy model.

---

## 2. Theorem 1: Löb excludes nontrivial idempotence

Let `H` be any Heyting algebra with bottom `⊥`, top `⊤`, meet `∧`, and Heyting implication `⇒`, and let `j : H → H` be a function. Recall the two standard formulations of Löb's principle for `j`:

- **Weak (rule) Löb:** for all `p ∈ H`, if `j(p) ≤ p`, then `p = ⊤`.
- **Internal Löb:** for all `p ∈ H`, `(j(p) ⇒ p) ≤ p` (equivalently, when `j` is inflationary, `(j(p) ⇒ p) = p`, as in BMSS12 Theorem 2.7(2) and Theorem 6.8).

Note that internal Löb implies weak Löb: if `j(p) ≤ p`, then `(j(p) ⇒ p) = ⊤`, so internal Löb gives `⊤ ≤ p`, hence `p = ⊤`.

### Theorem 1 (Idempotence–Löb exclusion)

Let `H` be a Heyting algebra and `j : H → H` an idempotent map (`j(j(x)) = j(x)` for all `x ∈ H`).

1. If `j` validates weak Löb, then `j(x) = ⊤` for all `x ∈ H` (the constant-top / degenerate operator).
2. If in addition `j` is deflationary (`j(x) ≤ x` for all `x ∈ H`), then weak Löb forces `H` itself to be degenerate (`⊥ = ⊤`).
3. In particular, in any non-degenerate topos `ℰ`, **no non-degenerate Lawvere–Tierney topology** (`j : Ω → Ω` preserving `⊤`, `∧`, and satisfying `j ∘ j = j`) and **no deflationary idempotent modality** (such as `♭` on `Sub(*)`) can validate weak or internal Löb.

### Proof

1. Fix any `x ∈ H` and set `p := j(x)`. By idempotence, `j(p) = j(j(x)) = j(x) = p`, so in particular `j(p) ≤ p`. Weak Löb immediately yields `p = ⊤`, i.e. `j(x) = ⊤`.
2. If `j` is deflationary, setting `x = ⊥` gives `⊤ = j(⊥) ≤ ⊥`, so `⊥ = ⊤`.
3. Every Lawvere–Tierney topology on a topos `ℰ` induces an idempotent closure operator on the Heyting algebra `Sub_ℰ(1) = Γ(Ω)` (and at every stage `Ω(U)`). If `j` is non-degenerate, there exists some truth value `x` with `j(x) ≠ ⊤`, refuting weak Löb at `p = j(x)`. Likewise, any deflationary idempotent on a non-degenerate Heyting algebra fails at `p = j(⊥) = ⊥ < ⊤`. □

### Consequence for `OP-13` and the cohesive ladder

The cohesive modalities `♭`, `♯`, `ʃ` on a topos (or on `𝒮_2` in `spec/01-level-1.md` and `spec/02-level-2.md`) are all idempotent. Theorem 1 shows that the obstruction between `▷` and the cohesive ladder is not a finite-stage artifact of `𝒮_2` (where `W-0002` already observed that `▷` is non-idempotent), nor merely a failure of `▷` to equal `♯` or `ʃ`: **no idempotent operator at any rung of any Lawvere–Tierney or cohesive modal ladder can carry a non-degenerate Löb rule**. Guardedness `▷` is structurally transverse to idempotent cohesion.

---

## 3. Theorem 2: Pointed fixed-point collapse for reduced causal functors

Let `𝒮_n = PSh({1 < 2 < ··· < n})` be the `n`-stage truncation of the topos of trees `PSh(ω)` (using the variance convention of BMSS12 §2.1 and `W-0002`, where a presheaf `X` consists of sets `X(1), X(2), …, X(n)` and restriction maps `r_m : X(m) → X(m-1)` for `m ≥ 2`). Let `𝒮_{n,*}` be the category of pointed objects `(X, *_X)` in `𝒮_n` (equivalently presheaves `{1 < ··· < n}^op → Set_*`), with zero object `0 = (* ← * ← ··· ← *)`.

Recall the **later endofunctor** `▷ : 𝒮_{n,*} → 𝒮_{n,*}` (and on `PSh(ω)_*`, BMSS12 §2.1):

- `(▷X)(1) = {*}` (singleton with unique basepoint),
- `(▷X)(m) = X(m - 1)` for `m ≥ 2`, with basepoint `*_{X(m-1)}`,
- restriction `r_2^{▷X} : X(1) → {*}` is the unique map, and `r_m^{▷X} = r_{m-1}^X : X(m-1) → X(m-2)` for `m ≥ 3`.

Call an endofunctor `F : 𝒮_{n,*} → 𝒮_{n,*}` (or on `PSh(ω)_*`):

- **causal** (or *stage-local* / *non-anticipative*) if for every stage `m ≥ 1`, `(F Y)(m)` and its restrictions up to stage `m` depend only on the truncation `Y|_{\le m}` (up to natural isomorphism; this holds for every pointwise construction `id, ∨, ×, ∧` and also for the pointed internal hom `[Y, Y]_*`, because by Yoneda `[Y, Z]_*(m) = Hom_{𝒮_{m,*}}(Y|_{\le m}, Z|_{\le m})`),
- **reduced** if `F(0) ≅ 0`.

### Theorem 2 (Pointed collapse for reduced causal functors)

Let `F` be a causal, reduced endofunctor on `𝒮_{n,*}` (for any `n ≥ 1`) or on `PSh(ω)_*`. Then up to isomorphism, the guarded fixed-point equation

\[
X \cong F(\triangleright X)
\]

has the **unique solution** `X ≅ 0`.

### Proof

By induction on the stage `m ≥ 1`, we show `X|_{\le m} ≅ 0|_{\le m}` (i.e. `|X(k)| = 1` for all `1 ≤ k ≤ m`).

- **Base case (`m = 1`):** By definition of `▷`, `(▷X)(1) = {*} = 0(1)`, so `(▷X)|_{\le 1} = 0|_{\le 1}`. Since `F` is causal and reduced,
  \[
  X(1) \cong (F(\triangleright X))(1) \cong (F(0))(1) \cong 0(1) = \{*\}.
  \]
- **Inductive step (`m → m + 1`):** Assume `X|_{\le m} ≅ 0|_{\le m}`. Then for every `k ≤ m + 1`, `(▷X)(k)` is `{*}` (for `k = 1`) or `X(k - 1) ≅ {*}` (for `2 ≤ k ≤ m + 1`). Hence `(▷X)|_{\le m+1} ≅ 0|_{\le m+1}`. By causality and reducedness of `F`,
  \[
  X|_{\le m+1} \cong (F(\triangleright X))|_{\le m+1} \cong (F(0))|_{\le m+1} \cong 0|_{\le m+1}.
  \]

Thus `X(m)` is a singleton for every stage `m` (`1 ≤ m ≤ n` in `𝒮_{n,*}`, or all `m ≥ 1` in `PSh(ω)_*`), so `X ≅ 0`. □

### Remarks on scope and non-reduced seeds

1. **Relationship to BMSS12 Theorem 2.4 (`fix`).** In `PSh(ω)`, BMSS12 Theorem 2.4 constructs a unique fixed point `fix_X : (▷X → X) → X` for every guarded morphism, and the corresponding contractive functor theorem yields a unique fixed point for every locally contractive endofunctor. Theorem 2 is the pointed specialization of uniqueness: whenever `0` is already a fixed point of `F ∘ ▷` (which is automatic once `F` is reduced, since `▷0 ≅ 0`), uniqueness *forces* `0` to be the *only* fixed point.
2. **Where nontrivial objects actually come from.** To obtain a nontrivial guarded fixed point in `𝒮_{n,*}` or `PSh(ω)_*`, one must break reducedness (`F(0) ≇ 0`). For example, taking `F(Y) = S⁰ ∨ Y` (pointed wedge with the constant 2-element pointed presheaf `S⁰`, so `F(0) = S⁰`) produces the unique fixed point `X ≅ S⁰ ∨ ▷X ≅ (Ω, ⊤)` — the subobject classifier pointed at `⊤` (unpointedly, `Ω ≅ 1 + ▷Ω`, which has `|Aut(Ω)| = 2` from swapping the top two truth values `n` and `n-1`, collapsing to `|Aut_*(Ω, ⊤)| = 1` once `⊤` is fixed). Thus the nontriviality is supplied entirely by the external seed `F(0) = S⁰`; `▷` merely unfolds that seed along the clock.
3. **What Theorem 2 does *not* cover.** Non-causal functors (which peek into future stages `m + 1`), non-pointed functors without a trivial fixed point, or higher-homotopical / ∞-categorical functors where `0` carries nontrivial loop/suspension data are outside Theorem 2's hypotheses.

---

## 4. Machine-checked finite verifications (`examples/src/guarded-hinge.mjs`)

All computations below are implemented in `examples/src/guarded-hinge.mjs` and verified under `node examples/run.mjs exploratory` (10 checks tagged `W-0034`; `core` remains untouched at 34/34).

| Verification | Scope / Cap | Observed Result |
|---|---|---|
| Preflight & mutation rejections | `n = 3` pointed tree & `Ω`-endo; `m = 2` Löb checker | Malformed basepoint (`r[2][0] = 1`) rejected; non-natural `Ω`-map rejected; mutated Löb checker omitting `p = j(0)` falsely accepts `j_closed = [1,1,2]` while `validatesLobRule` rejects it. |
| Internal Heyting implication & strong Löb | `m = 2, 3, 4` on `Ω(m) = {0,…,m}` | `⇒` is natural for `m ≤ 4`; `(▷p ⇒ p) = p` holds identically for all `p ∈ Ω(m)`. |
| Exhaustive monotone idempotents on `Ω(m)` | `m = 2, 3, 4` (all monotone `j` with `j² = j`) | Counts: `8, 21, 55`. Survivors of weak Löb: `1` (constant `⊤` only). Survivors of internal Löb: `1` (constant `⊤` only). Deflationary survivors: `0`. |
| Natural Lawvere–Tierney topologies on `𝒮_n` | `n = 2, 3, 4` (all natural `j : Ω → Ω` with LT axioms) | Total natural LT topologies: `4, 8, 16` (`2^n`). `▷` is natural but not LT. Non-degenerate LT validating Löb: `0`. LT topologies pointwise `≤ ▷`: `3, 5, 8`. Their pointwise join equals `▷` exactly, whereas their join in the LT topology lattice is degenerate `⊤`. |
| `𝒮_2` cohesive modalities via `sierpinski.mjs` | `Sub(*)` in `𝒮_2` (`0, 1, 2`) | Computed directly from `sFlat`, `sSharp`, `sShape`: `♭ = [0,0,2]`, `♯ = [1,1,2]`, `ʃ = [0,2,2]`. All three refute weak and internal Löb. At stage 2, `max(♯(p), ʃ(p)) = ▷(p)` for all `p ∈ {0,1,2}`. |
| Pointed fixed points `X ≅ F(▷X)` for reduced causal `F` | `F ∈ {id, Y∨Y, Y×Y, Y∧Y, [Y,Y]_*}`; `n=2` cap `4` (`41` iso classes), `n=3` cap `3` (`101` iso classes), `n=4` cap `2` (`34` iso classes) | Every functor at every `(n, cap)` has the **unique** fixed point `X ≅ 0`. |
| Non-reduced `X ≅ S⁰ ∨ ▷X` and `Ω ≅ 1 + ▷Ω` | `n = 2` cap `4`, `n = 3` per-stage cap `[2,3,4]`; iteration & `Aut` for `n = 2, 3, 4` | Unique solution `(Ω, ⊤)` in exhaustive search (`n = 2, 3`) and exact match with `(S⁰ ∨ ▷)^n(0)` (`n = 2, 3, 4`). Unpointed `|Aut(Ω)| = 2`, pointed `|Aut_*(Ω, ⊤)| = 1`. |

*Note on the stage-2 formula `♯ ∨ ʃ = ▷`.* In `𝒮_2`, `♯` and `ʃ` are the two nontrivial Lawvere–Tierney topologies below `▷` (`j_closed = [1,1,2]` and `j_open = [0,2,2]`), so their pointwise join is `[1,2,2] = ▷`. For general `n ≥ 2`, `▷` is the pointwise join of the `F_{n+2}` natural LT topologies `≤ ▷` (counts `3, 5, 8` for `n = 2, 3, 4`), while in the lattice of LT topologies (which closes pointwise joins under idempotence) the join is degenerate `⊤`.

---

## 5. Semantic boundary and OP-22

The finite categories `𝒮_n` and `𝒮_{n,*}`, and the full topos of trees `PSh(ω)`, are 1-topoi (sets varying over a poset), not ∞-topoi of spaces. In `Set_*`, the reduced suspension of any pointed set `X` is the pushout `0 ← X → 0`, which is canonically `0`; consequently stagewise `Σ` on `𝒮_{n,*}` is identically `0` and the unit `X → ΩΣX` collapses to the zero map. Nothing in this toy model touches unstable homotopy (`𝒮_*`), the Freudenthal range, or the failure of stabilization (`OP-22`). Any claim that guarded recursion models irreversible measurement or the unstable-to-stable comparison map requires working in a genuinely homotopical guarded setting (e.g. guarded spaces `Fun(ω^op, 𝒮_*)`) where `Σ` is nontrivial — and even there, Theorem 2's argument warns that any reduced causal functor of `▷X` still collapses stagewise to contractible `0`.

---

## 6. Scoped-evidence block

- **Exact claim tested:** Whether adjoining the guarded later modality `▷` to `𝒮_n` / `𝒮_{n,*}` (1) integrates with the cohesive / Lawvere–Tierney ladder (`OP-13`), (2) selects a nontrivial object via pointed guarded self-reference `X ≅ F(▷X)` (`OP-21`), or (3) models irreversible becoming / unstable-to-stable loss (`OP-22`).
- **Model / setting:** Algebraic proofs over arbitrary Heyting algebras (Theorem 1) and over `𝒮_{n,*}` / `PSh(ω)_*` (Theorem 2); exhaustive finite verification in `𝒮_n` and `𝒮_{n,*}` for `n = 2, 3, 4` (`examples/src/guarded-hinge.mjs`).
- **Sources audited:** Birkedal, Møgelberg, Schwinghammer, Støvring, *First steps in synthetic guarded domain theory: step-indexing in the topos of trees*, LMCS 8(4:1), 2012, `doi:10.2168/LMCS-8(4:1)2012` (Theorem 2.4 `fix_X`, Theorem 2.7(2) internal Löb rule, Theorem 6.8 axiomatic Löb induction).
- **Size caps / boundaries:** Pointed fixed-point enumerations are bounded (`n = 2` max stage size 4, `n = 3` max stage size 3 or `[2,3,4]` for `S⁰ ∨ ▷`, `n = 4` max stage size 2); universal conclusions rely on Theorems 1 and 2, not solely on the finite tables. Set-valued `𝒮_{n,*}` does not represent homotopical suspension `Σ`.
- **What is established vs. open:**
  - *Established (proved + machine-checked):* Löb excludes nontrivial idempotence (Theorem 1); `♭`, `♯`, `ʃ` in `𝒮_2` and all non-degenerate LT topologies in `𝒮_n` (`n = 2, 3, 4`) refute Löb; `▷` is the pointwise join of LT topologies `≤ ▷` whose LT-lattice join is `⊤`; reduced causal `X ≅ F(▷X)` collapses uniquely to `0` in `𝒮_{n,*}` and `PSh(ω)_*` (Theorem 2); `X ≅ S⁰ ∨ ▷X` yields `(Ω, ⊤)` with `|Aut(Ω)| = 2` and `|Aut_*(Ω, ⊤)| = 1`.
  - *Disposed / closed negatively:* The naive cohesive-ladder placement of `▷` (`OP-13` sub-question) and reduced pointed guarded selection (`OP-21` toy hinge).
  - *Remains open / untouched:* `OP-22` (not tested in set-valued truncations); whether non-Löb self-referential mechanisms (e.g. non-causal, homotopical, or operator-algebraic modular dynamics) provide a genuine selection principle for `OP-21`.
