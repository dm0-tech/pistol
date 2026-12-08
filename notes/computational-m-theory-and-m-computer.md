# Sidebar / Future Research Note: Computational M-Theory Atlases and a Hypothetical `m.computer`

*Exploratory sidebar note (December 7, 2026), derived from session
`T-2026-12-07-A` (tracked alongside W-0033). Descriptive and speculative —
not canon, not a roadmap commitment, and no change to decision N6
(proof-assistant formalization remains descoped in `pistol` until at least
the Phase 2 gate). Every structural claim below is graded in the project's
frozen vocabulary (`established` / `claimed` / `conjectural` / `open`).*

## 1. The template: why `hodge.computer` works

Ben Diamond's [hodge.computer](https://github.com/hodge-computer/sextics)
(targeting Voisin's subcase of the generalized Hodge conjecture: whether
the involution-invariant cohomology \(H^4(X, \mathbb{Q})^\tau\) of a smooth
sextic fourfold \(X = (F=0) \subset \mathbb{CP}^5\) is supported on a
divisor) illustrates three design ingredients that make an AI-assisted
mathematical attack actually productive rather than a confabulation
amplifier ([Ben Diamond announcement on X](https://x.com/benediamond/status/2111128500610519487);
[formal acceptance contract](https://raw.githubusercontent.com/hodge-computer/sextics/main/formal/README.md)):

1. **Mathematical compression upfront (`established` as architecture).**
   Rather than pointing agents directly at Hodge theory, Diamond proved a
   Griffiths-residue reduction turning divisor support into an explicit
   rational-vector-field / polynomial witness contract: for fixed
   \((F, q, A)\), exhibit homogeneous \(D\) (coprime to \(F\)),
   \(N_0, \dots, N_5\), and \(Q\) such that
   \[
   A D^2 - q D \sum_i N_i \partial_i F
   + F\Bigl(D \sum_i \partial_i N_i - \sum_i N_i \partial_i D\Bigr)
   = F^{q+1} Q.
   \]
   Lean 4 checks the protected existential theorem
   `HodgeComputer.HasCertificate F q A` in isolation under only standard
   axioms (`propext`, `Classical.choice`, `Quot.sound`).
2. **Concrete instances forcing general machinery (`established` as observed workflow).**
   Because both explicit polynomial witnesses and nonconstructive proofs
   are accepted for `HasCertificate`, hard instances force contributors and
   agents to build reusable algebraic-geometry libraries under
   `Constructions/` — rational-cover residue calculus, elliptic
   contractions, moving lines on cubic threefolds, and scheme-level
   algebraic Čech–de Rham cohomology ([PR #149](https://github.com/hodge-computer/sextics/pull/149);
   [PR #275](https://github.com/hodge-computer/sextics/pull/275)) — which
   already feed back into family-level theorems (e.g. GHC for all smooth
   sextics invariant under an order-64 symmetry group in
   [PR #269](https://github.com/hodge-computer/sextics/pull/269)).
3. **Target-mismatch protection (`established` as architecture).**
   A companion repository ([hodge-computer/statement](https://github.com/hodge-computer/statement))
   formalizes Grothendieck's amended GHC (with the ordinary Hodge
   conjecture derived as a 15-line specialization) in zero-`sorry` Lean 4,
   guarding against the exact formalized-target vs. intended-problem gap
   flagged in `pistol`'s `W-0030`.

## 2. Why M-theory needs a split into two atlas types

A full attack on M-theory almost certainly confronts a vast maze of
mathematical substructure, but with one structural difference from the
Hodge conjecture: Hodge has had a fixed statement since 1950 (and
Grothendieck's 1969 GHC amendment), whereas M-theory has **no consensus
non-perturbative definition** (Hypothesis H, BFSS/IKKT matrix models,
6d \((2,0)\) SCFTs, \(E_{10}/E_{11}\), and F-theory/CY4 geometry are
competing or partial windows; cf. OP-21).

Consequently, a hypothetical `m.computer` cannot start with a single
top-level `HasCertificate` predicate for "M-theory." Instead, two distinct
computational atlas architectures appear viable (`conjectural` taxonomy):

### A. Horizontal instance atlases (closest to `hodge.computer`)

Fix a concrete reduction inside one mathematical arena of M-theory and
build a graded catalogue of instances whose solutions force reusable
machinery:

1. **CY4 \(G_4\)-flux, tadpole, and cohomotopy-lift atlas (direct contact with `W-0032` / `OP-26`).**
   Fix a catalogue of Calabi–Yau fourfolds (including the same sextic
   hypersurfaces in \(\mathbb{CP}^5\) studied by Braun–Fortin–Lopez
   Garcia–Villaflor Loyola 2024 and `hodge.computer`) and candidate
   primitive \((2,2)\) flux classes satisfying shifted integral
   quantization \(G_4 + \frac{1}{2}c_2(X) \in H^4(X, \mathbb{Z})\) and the
   D3-tadpole bound \(\frac{1}{2}\int_X G_4 \wedge G_4 \le \frac{\chi(X)}{24}\).
   Certify algebraic-cycle realizations, finite-index divisibility gaps, or
   (non-)liftability along tangentially \(J\)-twisted 4-cohomotopy
   \(\pi^4_J(X) \to H^4(X, \mathbb{Z}) + \frac{1}{2}c_2(X)\).
2. **Spectral-sequence, bordism, and anomaly-cancellation atlas (direct contact with `W-0031`).**
   Convert concrete Adams / Atiyah–Hirzebruch / twisted K-theory /
   twisted-cohomotopy differential computations and spin/string bordism
   anomaly checks into kernel-checkable or reproducible algebraic-topology
   instances, systematically closing the "substantial spectral-sequence
   computations left to the reader" gap flagged in `W-0031`.
3. **Super-\(L_\infty\) cocycle and calibrated-geometry certificates (contact with `W-0021`).**
   Formalize exact Chevalley–Eilenberg / super-\(L_\infty\) Maurer–Cartan
   identities (the super-rational M-brane bouquet), \(G_2\)/\(\mathrm{Spin}(7)\)
   associative-slice calibration identities, and higher-derivative
   automorphic / \(E_{10}/E_{11}\) representation-theoretic identities
   whose witnesses are finite polynomial or differential-graded-algebra
   objects.

### B. Vertical obstruction-chasing ladders (Urs Schreiber's `The I8 Project`)

A second, fundamentally different atlas type is already underway in Urs
Schreiber's [*The I8 Project*](https://ncatlab.org/schreiber/show/The+I8+Project)
("Steps in Computational M-Theory", announced on
[X, 2026-11-18](https://x.com/ursschreiber/status/2122973001331438064);
tracked as a watch entry in `W-0033`):

- Instead of cataloguing many spaces horizontally, it takes **one
  maximally rigid undisputed IR object** — 11D superspace supergravity on a
  contractible patch deformed by the electric source \(\beta I_8(R)\) in
  \(\mathrm{d}G_7 = \frac{1}{2}G_4 G_4 + \beta I_8(R)\) — and pushes local
  classical consistency vertically, order by order in \(\beta \propto \ell_P^6\).
- This sidesteps the missing-axiom problem: rather than guessing a UV
  formulation upfront, superspace Bianchi rigidity acts as an obstruction
  detector. Reportedly (currently `claimed / unverified`, agent-audited
  only and not human-reviewed or proof-checked; see `W-0033`), local
  classical continuation succeeds uniquely through \(\beta^2\) (fixing
  \(D^6 R^4\)) and **breaks at \(\beta^3\)** with the algebraic shape of a
  two-loop quantum anomaly, forcing a computational pivot into
  semi-topologically twisted 11D supergravity.
- Notably for `OP-26`, that \(\beta^3\) pivot bridges local smooth
  supergravity into a holomorphic-topological twisted sector — raising the
  concrete question of whether the repair to local classical supergravity
  comes from twisted holomorphic-topological quantum anomalies, global
  cohomotopical flux quantization, or both (`open`).

## 3. Verification spectrum and trade-offs

Comparing existing efforts highlights a sharp trade-off between
**expressive reach** and **zero-trust verification**:

| Regime | Example | Primary check | Main strength | Main risk |
|---|---|---|---|---|
| Kernel-gated horizontal atlas | [`hodge.computer`](https://github.com/hodge-computer/sextics) | Lean 4 kernel replay (`HasCertificate`, standard axioms only) + formalized statement | Zero-trust acceptance; forces reusable proof libraries | Requires upfront reduction into a Lean-tractable elementary contract |
| Symbolic-arithmetic vertical probe | [`The I8 Project`](https://ncatlab.org/schreiber/show/The+I8+Project) (`W-0033`) | Exact multi-prime / symbolic computer algebra + cross-auditing AI agents; public Dropbox scripts | Reaches massive 11D spinor/tensor BV computations far beyond current Lean libraries | No kernel gate or human review yet; vulnerable to basis-completeness or convention slips until independently reconstructed |
| Closed announcement | Yang-Mills claim (`W-0030`) | Withheld artifacts | None publicly auditable | Uncheckable target-mismatch and proof validity |
| Conceptual + finite-model discipline | `pistol` (`AGENTS.md`) | Pen-and-paper canon + executable finite models (`examples/run.mjs`) + authorship-blind red legs | High agility on *which* foundational ladder/axioms to pursue; cheap countermodel detection | Does not scale to thousand-term tensor contractions or degree-thousands polynomial certificates |

## 4. Relationship to `pistol` (why this stays a sidebar for now)

`pistol` and a hypothetical `m.computer` are complementary rather than
competing (`conjectural` scoping):

- **`pistol` works vertically on conceptual selection:** deciding which
  foundational structures are forced versus chosen (`OP-21`–`OP-26`),
  keeping definitions explicit, and preventing premature formalization of
  the wrong target (decision N6, `W-0030`, `W-0032`).
- **A future `m.computer` would work once a sharp reduction is locked in:**
  either horizontally (a Lean-gated atlas of CY4 flux/cohomotopy or
  spectral-sequence certificates) or vertically (an independently audited
  or formalized version of `The I8 Project`'s perturbative obstruction
  ladder).

Revisit this note only if (a) Phase 2's formalization-framework review
reopens decision N6, (b) `OP-26` yields a concrete, finite algebraic
certificate contract on CY4 fourfolds comparable to Diamond's
`HasCertificate`, or (c) independent verification of `W-0033` clarifies the
order-\(\beta^3\) twisted-supergravity obstruction.
