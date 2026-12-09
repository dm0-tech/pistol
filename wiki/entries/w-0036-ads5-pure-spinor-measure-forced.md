# A worked "no other way": the AdS₅×S⁵ pure-spinor zero-mode measure is forced by invariance, cone-consistency and scaling, and BRST-inconsistency gives the wrong answer

- **ID:** W-0036
- **Provenance:** sourced (Alday–Fleury–Hansen–Martins–Zavaleta 2026) + human-conjecture (the owner: "light years ahead… light years behind… Wheeler would hate it") + llm-conjecture (the analogy cards)
- **Verification:** source-audited (abstract, §1, §2.1–2.2, §3 opening, §3.5, §5.2, §6, Acknowledgements, App. A.1, App. B opening, App. E opening, read from the arXiv HTML of v1; the rest of the paper was not read); llm-checked (Cartan's description of pure spinors, recalled); not red-legged
- **Grade:** established (what the paper states, at the paper's own standard: a v1 preprint, not yet refereed) / conjectural (every analogy card)
- **Sources:** L. F. Alday, T. Fleury, T. Hansen, L. N. S. Martins, D. Zavaleta, *Scattering amplitudes in AdS₅×S⁵ from the pure spinor superstring*, arXiv:2611.29622v1 [hep-th], 22 Nov 2026; Berkovits (2000) for the formalism and Berkovits (2009) for the superseded measure, as cited there; Cartan, *Leçons sur la théorie des spineurs* (pure spinors; recalled)
- **Transcript:** T-2026-11-24-A
- **Cross-refs:** OP-21 (selection); OP-7 (Wheeler); OP-20 (counts, not amplitudes); W-0012 (collapse); W-0023 (objectivity and orbits); W-0024 (complex structures on S⁶); W-0026 (Weyl-group shadow); W-0028; W-0035 (u ∈ S⁶ symmetry breaking vs. averaging); `notes/epigraphs.md`; `notes/replicating-alday-et-al-2611.29622.md`
- **Status:** draft

## Statement

*What the paper does (sourced).*
- It gives "a BRST-invariant prescription for the integration of zero
  modes in the pure spinor superstring on AdS₅×S⁵", valid "for
  genus-zero amplitudes with arbitrary multiplicity and external states"
  (abstract).
- It performs "the first direct worldsheet computation of two and
  three-point amplitudes of half-BPS supergravity states". The
  normalisation-independent ratio comes out as
  C²ₖ₁ₖ₂ₖ₃ / (Nₖ₁Nₖ₂Nₖ₃) = k₁k₂k₃ / N² (eq. 5.8), which "matches exactly"
  planar 𝒩 = 4 SYM.
- The earlier measure (Berkovits 2009) "is inconsistent, in a subtle way,
  with the BRST symmetry" and gave "vanishing three-point amplitudes for
  massless states, in clear contradiction with the AdS/CFT duality" (§1,
  App. E).
- App. A.1: Lorentz invariance, well-definedness on the pure spinor cone
  and the scaling relation fix the functional uniquely. The proof is a
  multiplicity-one count with the Brauer–Klimyk formula over the Weyl
  group of D₅, checked for j ≤ 9.
- Assumed, not proved: "two and three point worldsheet correlators of
  supergravity states receive no α′ corrections" (§1; "we leave a direct
  proof within the pure spinor formalism for future work").
- App. B: step (i) "yields over 2·10⁸ terms"; the authors "used Claude
  Code (Opus 5.5) to implement a C++ program", "validated against the
  symbolic reference implementation on many examples", using arithmetic
  "in integers modulo a large prime, with reconstruction of rational
  numbers". The sum collapses to one constant, 𝒞₀ = −π⁵/64 (eq. 5.7).

*Analogy cards (each conjectural; graded structural or verbal).*

| # | Paper | Project | Grade of the analogy |
|---|---|---|---|
| 1 | Invariance + consistency on the cone + scaling ⇒ a unique measure (App. A.1). Violate BRST-consistency and the three-point amplitude vanishes. | Cox: consistency ⇒ a unique calculus. The owner's "there is no other way". | **Structural.** Both are uniqueness-from-consistency theorems. No map between them. This is what a *proved* "no other way" looks like in physics: multiplicity one, by Weyl-group count. |
| 2 | Only the ratio C²/N³ is meaningful; the vertex normalisations cancel (eq. 5.8). | Probability as a normalised ratio; "conserved at 1" (W-0028's parent claim). | **Structural, weak.** Normalisation-independence is generic to correlators. |
| 3 | Inverse powers of λ⁺ trivialise the cohomology: Q(θ⁺/λ⁺) = 1, so every closed V is exact (§2.1.4). | W-0012: forcing ∅ ≃ ∗ collapses the world to zero. | **Structural.** Same algebra: if the unit is a boundary, everything is. "Nothing = thing" kills the theory in both settings. |
| 4 | The ghost is a *pure spinor*: λγᵐλ = 0. By Cartan, a projective pure spinor in ten dimensions is a maximal isotropic subspace, i.e. a complex structure, a point of SO(10)/U(5) (recalled; the paper states 11 independent components and 16 patches). The amplitude *integrates over* all of them with the unique invariant measure. | OP-21: 𝕊 is initial and selects nothing. W-0023: genericity fails to select. W-0024/W-0025: a chosen direction or complex structure is "classical data". | **Structural, and the most useful card.** Here objectivity is not selection. It is integration over the whole space of choices against a measure that consistency fixes. A third option for OP-21 besides "initial" and "generic": *averaged*. |
| 5 | Zero modes: 11 from the pure spinor, Weyl anomaly +8, so vertices must supply 11 − 8 = 3 λ's and 16 − 11 = 5 θ's; ⟨λ³θ⁵⟩ is the measure (§2.1.2, §2.1.7). | The repo's number-watching (W-0009, W-0016, W-0027). | **Verbal.** This 11 is the dimension of the D₅ pure-spinor cone, not M-theory's 11. No map known; do not connect without one. |
| 6 | Physical states are BRST cohomology; gauge redundancy is exactness. | The ladder's cohomological reading of charges (Hypothesis H); possibility valued in a cohomology theory. | **Structural, standard.** Not new. |
| 7 | The flux number N and the background AdS₅×S⁵ are inputs. | Sati–Schreiber aim to *derive* flux quantization; the opening question of T-2026-09-23-A was K-theory (RR flux) from M-theory. | **Structural.** This is the precise sense of "light years behind": the paper computes superbly inside a background it does not explain. |

*The owner's two verdicts, typed.*
- **Ahead:** an independent computation of 2·10⁸ terms collapsing to
  −π⁵/64 and reproducing a known gauge-theory number. That is the
  professional form of the project's "oozing" bar: a number the method
  did not put in. (It was known from the dual theory, so the paper tests
  the method, not nature.)
- **Behind, and why Wheeler would hate it:** the background is fixed, the
  observer is absent, the S-matrix is the only observable, N is put in by
  hand, and protection from α′ corrections is imported from the dual
  theory. Nothing is "it from bit". Under OP-7 this is "it from it".

## Context

The owner sent the paper two months after the foil session, with the
verdicts quoted above, and asked for analysis and filing. The project
contains no worldsheet string theory; this entry is a reference point,
not a rung.

## What would change the labels

- **Card 4 upgrade:** state "objectivity = the unique invariant measure
  on the space of choices" as a typed alternative in OP-21 and test it on
  a finite model (average over all complex structures on a small space;
  compare with the initial-object and open-orbit candidates).
- **Card 1 upgrade:** find whether Cox's functional-equation uniqueness
  and a multiplicity-one statement can be put in one framework (e.g. both
  as uniqueness of an invariant functional on a cone). Kill: show the
  resemblance is only the word "unique".
- **Card 3 upgrade:** exhibit the dg-algebra statement and the pointed
  collapse of W-0012 as instances of one lemma.
- **Audit:** read §3.1–3.4, §4, §5.1 and Appendices C, D, F; re-read
  after journal publication, since v1 is unrefereed.
- **Replication:** staged plan in
  `notes/replicating-alday-et-al-2611.29622.md`. The C++ program is not
  released; the per-part zero-mode integrals and the final Mathematica
  assembly are, as CC BY 4.0 ancillary files.

## Log

- 2026-11-24 — created (T-2026-11-24-A); portions of the paper read are listed under Verification; not red-legged.
- 2026-11-24 — replication plan filed (`notes/replicating-alday-et-al-2611.29622.md`). Checked: the C++ code is not released; the ancillary files (`parts2pt.m`, 22 parts; `parts3pt.m`, 25 parts; `integrateXY.nb`) are; App. B.1's prime verified.
- 2026-12-08 — renumbered from `W-0030` to `W-0036` when merging `claude/epic-3-rosetta-table` with `main` (`W-0030`–`W-0035` already assigned); cross-referenced `W-0035` for the direct tension between selecting an external `u ∈ S⁶` direction and Card 4's invariant averaging over choices.
