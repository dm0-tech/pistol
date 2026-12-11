# The triple: self-reference as the becoming between two referents, and the triality hope

- **ID:** W-0007
- **Provenance:** human-conjecture (the ternary form and the triality hope) + llm-derived (the three candidate typings)
- **Verification:** machine-computed (the rung-0 shadow, `examples/run.mjs` [0.10], and exact real-rung spinor-square fixtures, `examples/run.mjs` [W-0007]); source-audited (the real-rung matrix model and spinor bracket against Baez–Huerta §3; compact Spin(8) control against Baez 2002 §2.4); red-legged (`reviews/intrinsic-becoming-real-rung-red-leg.md`: two Breaks and four Underpriced findings repaired); unverified (the summit typing and intrinsic-time interpretation)
- **Grade:** conjectural
- **Sources:** Baez–Huerta, *Division Algebras and Supersymmetry I–II* (arXiv:0909.0551, 1003.3436) — the Lorentzian same-chirality spinor brackets in d = 3, 4, 6, 10 and the 3-ψ identity; Baez, *The Octonions* (arXiv:math/0105155), §2.4 — the compact Spin(8) invariant trilinear, three 8-dimensional representations, and triality; Adams, *Lectures on Exceptional Lie Groups* — Spin(8) triality, E8's trivial outer automorphism group; Barton–Sudbery (math/0203010) — magic square via triality; spec Prop 0.10 (Ω_𝒮), Cor 1.2 (unity of opposites)
- **Transcript:** T-2026-08-20-A; T-2026-12-09-C
- **Cross-refs:** OP-17 (this entry's promotable core); OP-13, OP-14, OP-16, OP-22; S7, S9, S15, S17; W-0002, W-0003, W-0006; spec `00-level-0.md` Prop 0.10, `01-level-1.md` Cor 1.2; `notes/direction-review-2026-08-20.md` §5; `notes/intrinsic-becoming-real-rung.md`; `reviews/intrinsic-becoming-real-rung-red-leg.md`; `examples/src/intrinsic-becoming.mjs`
- **Status:** draft

## Statement

**The proposal (human, verbatim in T-2026-08-20-A):** the summit's
self-reference is likely to *mirror the structural setup of the ladder
ascent* — "the self-reference becomes the becoming (between the two
referents of what has become and what will)" — an intrinsically **ternary**
form, not the binary doubling of W-0003 alone; and the trialities of the
exceptional setting are hoped to cover it. The owner's 2026-12-09
clarification separates two strengths: source, becoming, and target may be
three internal readings of one geometry without there being a symmetry
that permutes three slots. Full triality is a stronger candidate, not the
definition of the wager. W-0006's linear-doubling bridge has since been
disposed and is historical motivation, not evidence.

**Three candidate typings (llm-derived, ordered by how much is already
owned):**

1. **The rung-0 shadow (machine-computed).** The project's first computed
   object already has the ternary form: Ω_𝒮 = ({now, later, never} → {yes,
   no}) — two referents (membership now; membership at the later stage)
   with a middle value, *later*, that is neither: pure deferral, the
   becoming between what has become and what will. One supplied stage
   order yields a three-valued bit (spec Prop 0.10; non-Booleanness
   Cor 0.11). In the guarded reading (W-0002, OP-13) the middle's engine is
   ▷. This is a relative temporal reading, not a derivation of the stage
   structure or an executed transition.
2. **The ladder's own engine (spec-established form, splice untyped).**
   An essential-subtopos triple i₋ ⊣ i* ⊣ i₊ has the unity of opposites
   □X → X → ◯X (spec Cor 1.2): the object X itself is the third thing,
   suspended *between* its two modal referents. The opposition is binary
   only if one forgets the thing between. This is not literally “every
   rung”: `spec/02-level-2.md` proves that the inner-shape rung has its
   fully faithful functor in the middle and is not thereby an outer level.
   The owner's "mirror the ascent" is a candidate pattern across these
   distinct triples, not a theorem that they are instances of one form.
3. **The summit typing (the promotable core).** In Lorentzian d = 3, 4, 6,
   10, the division-algebra construction gives same-chirality brackets
   \(S_\pm\otimes S_\pm\to V\); at d = 10 these are
   16-dimensional real spinors and a 10-dimensional vector module. The
   3-ψ identity makes the super-bracket {Q, Q} = P consistent
   (Baez–Huerta) and generates the brane-scan cocycles (OP-14, S15). Read
   against the proposal: **two spinorial inputs whose bracket is a
   translation vector.** Calling that vector “the becoming” is an
   interpretation; the bracket supplies neither an event that happens nor
   a time orientation. Separately, compact Spin(8) has the invariant
   trilinear \(8_v\otimes8_s\otimes8_c\to\mathbb R\), whose outer \(S_3\)
   permutes the three representation classes. That triality (S7) is the
   stronger S₃ candidate making three roles exchangeable; it is not the
   d = 10 Lorentzian bracket and is distinct from merely reading one
   relation as source, operation, and target. Sub-conjecture (the
   symmetrization ladder): outer-shape triple (F, H distinct, rungs 0–1) →
   ambidexterity (F ≅ H, the linear turn, W-0006's regime) → triality
   (full S₃) — three stages of one symmetrization, mirroring the ascent as
   the owner proposed.

### Real-rung pilot: direction without execution

The scoped test in `notes/intrinsic-becoming-real-rung.md` instantiates one
same-chirality bracket at \(\mathbb K=\mathbb R\). With
\(V=\operatorname{Sym}_2(\mathbb R)\), \(g(A,A)=-\det A\), and the
half-polarized bracket, the diagonal square is
\[
Q(s)=ss^T.
\]
Every nonzero square is a positive-trace null vector, and finite sums fill
the positive-semidefinite cone. The sourced Lorentzian structure plus this
calculation therefore supplies a candidate causal cone, not a derivation of
temporal direction. It does not supply execution, duration, an event, or an
initial condition.

The sign control is decisive: \(Q_-(s)=-ss^T\) selects the opposite sheet,
and \(A\mapsto-A\) is an isometry of the unoriented quadratic space
intertwining the two. They remain equivalent under proper but
time-reversing Lorentz maps; they differ only after \(SO_0(2,1)\), or
equivalently cone-preserving Spin-induced morphisms, are required, which
already supplies a time orientation. The compact Spin(8) control narrowly
shows that triality alone does not reproduce this result without extra
identifications and Lorentzian signature. Finally, the three readings of \(a+b=c\) occur
over both \(\mathbb Z/2\) and \(\mathbb Z/3\), so ternary readability alone
cannot select a structure. These controls narrow, rather than establish,
the intrinsic-time interpretation.

## Context

Posed by the owner in the 2026-08-20 direction review immediately after
accepting W-0006's linear bridge; the owner flagged it as speculative
("not to overweigh the speculative side of things… we'd be lucky if
anything dropped out"). Registered as OP-17 with the countermodels below
as first attacks, per the conjecture-engine discipline. Note the internal
resonance chain: the ternary form appears at rung 0 (Ω_𝒮), in the engine
(adjoint triples), and at the summit candidate (the trilinear) — but
resonance is not yet a theorem, and the chain's links are of very unequal
strength (machine-computed / established-but-unspliced / conjectural).

## What would change the labels

- **Completed scoped upgrade:** the d = 3 (ℝ) diagonal square, polarization,
  equivalence policy, and false controls are now explicit and
  machine-checked in `notes/intrinsic-becoming-real-rung.md` and
  `examples/src/intrinsic-becoming.mjs`. The 3-ψ identity and full triality
  action remain outside this pilot: the tested question is whether the
  square itself supplies temporal direction. If a candidate cannot be
  stated at the real rung, it cannot be trusted at the octonionic one.
  **Reading discipline (owner's correction, T-2026-08-20-A):** the real
  rung is a *falsifier, not a significance meter* — "cannot be stated"
  is fatal, but "states as a triviality" is data, since constructs
  innocuous at ℝ may flower above (the ladder's own base case, ∅ ⊣ ∗ and
  id ⊣ id, is the extreme instance). The protocol is therefore to track
  the statement's **proof-theoretic load** across rungs: record what makes
  it free at ℝ (commutativity + associativity carry the 3-ψ identity
  there), then log which hypothesis dies at each ascent and what inherits
  its load (ℍ: associativity carries it; 𝕆: alternativity/Moufang alone —
  the thinnest support, and the property whose failure past 𝕆 ends the
  ladder). Flowering = load transfer onto thinner axioms; vacuity at the
  bottom is a measurement, not a verdict. Compare 𝔥₃(ℝ) (furniture) vs
  𝔥₃(𝕆) (the unique exceptional Jordan algebra): same construct, all the
  content in where the load sits.
- **Cheapest attacks:** (a) **E8 has no outer automorphisms** — its
  Dynkin diagram is asymmetric, so no S₃ acts *on E8 itself*; the
  trialities live at Spin(8), at the magic square construction, and at
  𝔥₃(𝕆)'s 3 × 3 structure (S9). "Trialities in the E8 setup" must be
  located there or the phrase is empty. (b) The trilinear exists at *all
  four* division-algebra rungs — if the triple marks every rung, it does
  not mark the summit; the claim must become "mirrors the ascent" (the
  owner's actual phrasing — feature, not bug) and lose any
  summit-exclusivity reading. (c) The identification becoming = translation
  must survive the 𝒮/topos-of-trees variance dictionary (W-0002's open
  step zero); if "later" and step-indexing run in opposite variances, the
  rung-0 shadow may be a pun. (d) Leech at d = 24 is a *triple* 8 with no
  roots (S17's own countermodel): if triples are load-bearing, rootless
  tripling needs an account.

## Log

- 2026-08-20 — created (human-conjecture + llm-derived, originating agent,
  T-2026-08-20-A); rung-0 shadow already machine-computed via examples
  [0.10]; summit typing unverified; registered as OP-17; filed alongside
  W-0006.
- 2026-08-20 — upgrade-clause corrected per owner (same session): the
  d = 3 test reframed as falsifier-not-meter; load-tracking protocol
  added ("plenty of things that can be stated at the real rung may look
  innocuous or even vacuous there — only at later rungs might the
  self-same constructs begin to flower").
- 2026-12-09 — clarified the wager (T-2026-12-09-C): three internal
  readings are weaker than a symmetry permuting three slots; no listed
  triple by itself supplies execution or orientation; the inner-shape rung
  is not an outer triple; disposed W-0006 is historical motivation only.
- 2026-12-09 — ran the real-rung intrinsic-time pilot: \(Q(s)=ss^T\)
  supplies a null sheet and positive-sum causal cone, while the
  determinant-preserving sign flip shows that naming the sheet “future”
  still borrows a time orientation; added compact Spin(8) and
  \(\mathbb Z/2\) versus \(\mathbb Z/3\) false controls and exact fixtures.
- 2026-12-09 — authorship-blind red-leg review of commit `95d6fc5`
  (`reviews/intrinsic-becoming-real-rung-red-leg.md`) independently
  rederived the real-rung algebra and found two Breaks and four Underpriced
  items: separated the Lorentzian d = 10 bracket from compact Spin(8)
  triality, corrected Baez §4.1 to §2.4, typed the sign equivalence through
  the proper time-reversing component versus \(SO_0(2,1)\), narrowed the
  fixture and Spin(8) claims, and separated sourced inputs from derived
  cone facts.
