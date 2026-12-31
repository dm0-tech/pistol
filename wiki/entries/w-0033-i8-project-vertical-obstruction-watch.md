# The I8 Project: vertical higher-curvature obstruction probe in 11D supergravity

- **ID:** W-0033
- **Provenance:** sourced (Schreiber I8 Project page rev. 2026-12-31, X announcements 2026-11-18 and 2026-12-31, `[G01]` 95-page proofs manuscript `Completing-11D-Supergravity-I.pdf`, Giotopoulos–Sati–Schreiber 2024/2026) + human-conjecture (I8 as a distinct vertical-obstruction atlas type) + llm-derived (vertical rigidity probe vs. horizontal instance atlas; verification boundary, RHH closed-spin-8-manifold obstruction audit, and OP-26 bridge)
- **Verification:** source-audited (public nLab project page rev. 2026-12-31, X announcements, and full 95-page `[G01]` proofs manuscript `Completing-11D-Supergravity-I.pdf`); unverified (local `[L01]`–`[L08]` Dropbox papers and scripts, `[G01]` 1.9 MB and `[L08]` 94.5 MB Lean verification archives, `[G02]`/`[G03]` drafts)
- **Grade:** claimed (reported order-2 uniqueness, order-3 classical obstruction, twisted 2-loop finite test, `[L07]`/`[L08]` Lean-verified order-3 local existence at k²β³ = −1, and `[G01]` RHH derivations/Lean archive) / established (mathematical structure of the `[G01]` RHH construction and its closed-spin-8-manifold parity and odd-Â obstructions as stated in the 95-page manuscript, modulo independent verification of the proofs and Lean archive) / conjectural (vertical-obstruction atlas framing and OP-26 bridge)
- **Sources:** [Urs Schreiber, *The I8 Project* (nLab, rev. 2026-12-31)](https://ncatlab.org/schreiber/show/The+I8+Project); [Urs Schreiber announcement on X (2026-11-18)](https://x.com/ursschreiber/status/2122973001331438064); [Urs Schreiber `[G01]` announcement on X (2026-12-31)](https://x.com/UrsSchreiber/status/2138630354994917688); [Aligned News summary of Schreiber's Dec 30 order-3 Lean-verified post](https://alignednews.com/stories/pulse-x-2138405317239042555); Urs Schreiber, *Completing 11D Supergravity (I): Twisted Cohomotopy and Hořava–Witten Theory* — [12-page letter (2026-12-31)](https://ncatlab.org/schreiber/files/Completing-11D-Sugra-I_letter_26-12-31.pdf), [95-page proofs manuscript (2026-12-27)](https://www.dropbox.com/scl/fi/fpnmi96moo8qxkmh74j20/Completing-11D-Supergravity-I.pdf?rlkey=almupdlzotlmn21x6o6kxtn7t&st=alm00zvg&dl=1), and [1.9 MB Lean verification archive (2026-12-26)](https://ncatlab.org/schreiber/files/Completing-11D-Sugra-I_verification_26-12-26.zip); `[L08]` [streamlined Lean-verified order-3 paper](https://www.dropbox.com/scl/fi/uyfjc7r0hkyz48epqj0x0/I8-beta3verified-paper.pdf?rlkey=hi06nt4356lvrzeecnp9q95jd&st=hrcm06p1&dl=1) and [94.5 MB evidence archive](https://www.dropbox.com/scl/fi/u8yuwqmxovibqypmuqah4/I8-beta3verified-evidence.zip?rlkey=svl18ym4ul1hm2wgijg5lvj2e&st=i31s7rtv&dl=1); early drafts of `[G02]` [*Completing 11D Supergravity II*](https://www.dropbox.com/scl/fi/8qp7qeotrkk8kynebe9ma/Completing-11D-Supergravity-II.pdf?rlkey=qg0ie1z6jo6ijxvl4cbkbvm6e&st=7vnabk9d&dl=1) and `[G03]` [*Completing 11D Supergravity III*](https://www.dropbox.com/scl/fi/8o9zolpvmopnzez4r43vv/Completing-11D-Supergravity-III.pdf?rlkey=8vq2mj9853s5zdck1k22c488j&st=aufb2zp1&dl=1); [nLab, *I8*](https://ncatlab.org/nlab/show/I8); Grigorios Giotopoulos, Hisham Sati, and Urs Schreiber, *Flux Quantization on 11D Superspace*, JHEP 07 (2024) 082, [arXiv:2403.16456](https://arxiv.org/abs/2403.16456); Grigorios Giotopoulos, Hisham Sati, and Urs Schreiber, *Higher Superspace Supergravity and its IR-Completions* (2026), [arXiv:2607.20312](https://arxiv.org/abs/2607.20312); Bertrand Souères and Dimitrios Tsimpis, *Action principle and the supersymmetrization of Chern-Simons terms in eleven-dimensional supergravity*, Phys. Rev. D 95 (2017) 026013, [arXiv:1612.02021](https://arxiv.org/abs/1612.02021); [hodge-computer/sextics](https://github.com/hodge-computer/sextics) and [formal acceptance contract](https://raw.githubusercontent.com/hodge-computer/sextics/main/formal/README.md) (structural comparison)
- **Transcript:** T-2026-12-07-A
- **Cross-refs:** [W-0016](w-0016-24-240-and-e8.md); [W-0028](w-0028-s4-born-reading-needs-symmetry-reduction.md); [W-0030](w-0030-yang-mills-announcement-and-audit-boundary.md); [W-0031](w-0031-k-from-m-small-cyclification.md); [W-0032](w-0032-hypothesis-h-vs-integral-hodge-gap.md); OP-21; OP-26; [AGENTS.md](../../AGENTS.md)
- **Status:** draft

## Statement

As of this public-record audit on 2026-12-07, Urs Schreiber's ongoing
[*The I8 Project*](https://ncatlab.org/schreiber/show/The+I8+Project)
(announced on [X, 2026-11-18](https://x.com/ursschreiber/status/2122973001331438064))
uses orchestrated AI agents (an Opus-5.5 control agent coordinating multiple
GPT Codex / Astra agents via disk files, running exact computer arithmetic
and cross-auditing each other) to test whether 11D superspace supergravity
on a contractible patch admits consistent higher-curvature corrections
order by order in the deformation parameter \(\beta \propto \ell_P^6\) of
the electric Bianchi identity

\[
\mathrm{d} G_4 = 0, \qquad
\mathrm{d} G_7 = \tfrac{1}{2} G_4 G_4 + \beta I_8(R), \qquad
I_8 = \tfrac{1}{48}\bigl(p_2 - \tfrac{1}{4} p_1^2\bigr).
\]

The project page publicly reports three main findings, each explicitly
flagged by Schreiber as agent-audited only and not yet reviewed by human
experts or formalized in a proof verifier
([The I8 Project](https://ncatlab.org/schreiber/show/The+I8+Project)):

1. **Order-\(\beta^2\) existence and uniqueness (reported/claimed).**
   The curvature-corrected superspace theory exists through second order in
   \(\beta\) and is unique up to field redefinitions; consistency alone
   fixes the \(D^6 R^4\) coefficient to the string-theory prediction, and
   the second eight-derivative superinvariant of Souères–Tsimpis (2017,
   Eq. 4.15) is shown to be classically trivial about flat space via a local
   field redefinition and total derivative.
2. **Order-\(\beta^3\) classical obstruction (reported/claimed).**
   No local classical continuation solving the classical BV master equation
   exists beyond second order. The obstruction appears at the exact order
   where two-loop quantum corrections first contribute and has the algebraic
   form of a two-loop quantum anomaly.
3. **Twisted supergravity finite test (reported/claimed).**
   After estimating a brute-force physical two-loop anomaly computation at
   roughly \(10^{15}\) CPU-seconds, the project pivoted to semi-topologically
   twisted 11D supergravity and ran an exact finite test across four primes.
   The twisted two-loop term passed all 31 checkable conditions with a
   single rational coefficient \(9/512\), matching the normalization
   required by the physical theory (with three of four prime runs matching
   advance predictions after the normalization was determined on the first
   run), preparing a cluster-scale test at NYU Abu Dhabi.

The public descriptions, provenance disclosures, and workflow facts are
established as primary-source statements; all local mathematical and
physical claims above remain `claimed` and `unverified` here because none
of the local `[L01]`–`[L08]` Dropbox writeups, computation scripts, or
Lean archives were independently re-run or audited.

### Update (2026-12-30/31): Local order-3 claim (`[L08]`) and Global Completion I (`[G01]`, Renewed Hypothesis H)

Between 2026-12-26 and 2026-12-31, [The I8 Project](https://ncatlab.org/schreiber/show/The+I8+Project)
added both a claimed local order-3 completion (`[L07]`/`[L08]`) and a
global charge-quantization track (`[G01]`–`[G03]`):

- **Local completion (`[L08]`, 2026-12-30, unverified here).** The project
  reports a streamlined 476-page Lean-verified proof of order-3 existence
  as a local solution of the renormalized quantum master equation
  (`I8-beta3verified-paper.pdf` plus a 94.5 MB evidence archive), locking
  the local Chern–Simons level \(k\) and curvature coupling \(\beta\) via
  \(k^2 \beta^3 = -1\). Both the paper and Lean archive remain uninspected
  here and are left for external verification.
- **Global completion (`[G01]`, 2026-12-31, 95-page manuscript source-audited).**
  Announced on [X (2026-12-31)](https://x.com/UrsSchreiber/status/2138630354994917688),
  *Completing 11D Supergravity (I): Twisted Cohomotopy and Hořava–Witten
  Theory* comprises a 12-page human-written letter, a 95-page proofs
  manuscript (~1/3 human-written by Schreiber, curated in collaboration
  with GPT-6.3 Astra with comments from Claude Fable 5.2), and a 1.9 MB
  Lean verification archive (not unpacked here), alongside early Dropbox
  drafts of `[G02]` (Cyclification and Twisted K-Theory) and `[G03]`
  (Toroidification and Heterotic T-Duality). Direct inspection of the
  95-page `[G01]` manuscript establishes the following structural turn:
  1. **Original 2020 tangential Hypothesis H fails curvature-corrected
     admissibility (Rem. 2.1).** Strict tangential \(\mathrm{Sp}(2)\)-twisted
     4-Cohomotopy (\(S^4 \sslash \mathrm{Sp}(2) \to B\mathrm{Sp}(2)\))
     forces \(c_4(V) = 24 I_8\), yielding
     \(\mathrm{d}G_7 = \tfrac{1}{2} G_4^2 + 12 I_8 - \tfrac{1}{8}\lambda^2\) —
     both the wrong \(I_8\) coefficient and a spurious
     \(-\tfrac{1}{8}\lambda^2\) summand incompatible with
     \(\mathrm{d}G_7 = \tfrac{1}{2} G_4^2 + \beta I_8\).
  2. **Renewed Hypothesis H ("RHH", Def. 2.4, Prop. 2.5).** Replaces strict
     tangential \(\mathrm{Sp}(2)\)-structure with weakly tangentially
     twisted 4-Cohomotopy
     \(S^4 \sslash \widehat{\mathrm{Spin}(10)} \to B\mathrm{Spin}(10)\),
     constructed by pulling back
     \(B\mathrm{Sp}(2) \to B^4\mathbb{Z} \times B^8\mathbb{Q}\) along
     \((\lambda, a_8^{(\beta)})\) with \(\lambda := \tfrac{1}{2}p_1\) and
     \(a_8^{(\beta)} := \tfrac{1}{4}\lambda^2 + 2\beta I_8\). Its relative
     Sullivan model reproduces
     \(\mathrm{d}G_7 = \tfrac{1}{2} G_4^2 + \beta I_8\) identically for
     any \(\beta \in \mathbb{Q}\) via \(G_4 = g_4 - \tfrac{1}{2}\lambda\).
  3. **Local–global lock (Rem. 1.1, Thm. 3.10).** Globally, requiring the
     universal heterotic Green–Schwarz cofactor to vanish rationally on
     the universal RHH space forces \(\beta = -1\); combined with the
     claimed local order-3 condition \(k^2\beta^3 = -1\), this jointly
     locks \(\beta = -1\) and \(k = 1\).
  4. **Bulk \(V \cong E^{(+)} \oplus E^{(-)}\) splitting, Hořava–Witten
     rigidity, and M2 charge shifts.** Because
     \(S^4 \sslash \mathrm{Sp}(2) \simeq B(\mathrm{Sp}(1)\times\mathrm{Sp}(1))\),
     every bulk RHH field splits the auxiliary quaternionic rank-2 bundle
     into two \(\mathrm{Sp}(1)\)-lines even without boundary walls;
     extending along the long-root inclusion \(\mathrm{Sp}(1)\hookrightarrow E_8\)
     recovers Witten's shifted quantization, boundary \(E_8\times E_8\)
     classes, twisted String structures and plain/dual Green–Schwarz
     trivializations, Hanany–Witten creation via
     \(-[\iota_4,\iota_4] \in \pi_7(S^4)\), M2 tadpole cancellation with
     an order-2 term for odd \(\hat{A}[W]\) (Thm. 4.16, Rem. 4.18), and
     a \(\pi_3^{\mathrm{st}}(S) \cong \mathbb{Z}/24\)-shifted Page period
     \(P \equiv -\tfrac{1}{2}\sigma(c) \pmod{\mathbb{Z}}\) (Thm. 4.10;
     cf. W-0016). Under five explicitly stated compact adjoint
     wall-fermion anomaly assumptions (Rem. 3.28(iii)), Cors. 3.25–3.26
     derive \(G^\circ \cong E_8\) and the long-root inclusion
     \(\mathrm{Sp}(1)\hookrightarrow E_8\) uniquely from the universal
     degree-12 single-wall index identity.
  5. **Sharp closed-spin-8-manifold exclusions (Prop. 3.16, Exs. 3.32–3.35).**
     Because RHH requires both wall bundles to reduce to root
     \(\mathrm{Sp}(1)\) and \(H^6(B\mathrm{Sp}(1);\mathbb{F}_2) = 0\),
     Prop. 3.16(iii) characterizes RHH fields on a connected closed spin
     8-manifold \(M\) at \(\beta = -1\) by \(w_6 = 0\) together with
     \[
     a + b = \lambda, \qquad
     \langle ab, [M]\rangle = 60\hat{A}[M], \qquad
     \mathrm{Sq}^2\rho_2(a) = 0 = \mathrm{Sq}^2\rho_2(b), \qquad
     \hat{A}[M] \in 2\mathbb{Z}.
     \]
     This yields three concrete, falsifiable exclusions that are strictly
     stronger than Hořava–Witten \(E_8 \times E_8\) Green–Schwarz alone:
     - *Smooth sextic CY₄s (Ex. 3.33, pp. 52–54):* On any smooth sextic
       fourfold \(M \subset \mathbb{CP}^5\), \(\mathrm{Sq}^2\rho_2(a) = 0\)
       forces \(\langle [G_4] h^2, [M]\rangle \in 2\mathbb{Z} + 1\) (odd),
       **excluding every primitive \((2,2)\) supersymmetric Becker–Becker
       flux** (\(h \cdot [G_4] = 0\)) on a slab over \(M\). On the Fermat
       sextic, Ex. 3.33(ii)–(v) constructs explicit holomorphic Hermitian
       Yang–Mills \(E_8\)-bundle pairs using Braun–Valandro planes — one
       primitive \((2,2)\) pair excluded by RHH, and one non-primitive pair
       (\(\langle [G_4] h^2 \rangle = 1\)) admitted.
     - *Odd Dirac-index 8-manifolds (Ex. 3.35):* Source-free RHH fields are
       excluded on all compact \(\mathrm{Spin}(7)\) manifolds
       (\(\hat{A} = 1\)) and compact hyperkähler fourfolds (\(\hat{A} = 3\)),
       while \(\mathrm{SU}(4)\) CY₄s (\(\hat{A} = 2\)) remain admissible
       modulo the \(\mathrm{Sq}^2\rho_2\) constraint.
     - *Quintic threefold slabs (Ex. 3.32, Rem. 3.29):* Excludes valid
       \(E_8\)-bundle pairs on \(Q \times T^2\) with \(\mathrm{Sq}^2\rho_2 \neq 0\)
       and odd-degree fluxes on \(S^2 \times Q\).
  6. **Open boundaries acknowledged inside `[G01]`.** The auxiliary
     `[Hopf probe]` M5-brane law is flagged as under revision and excludes
     conventional fluxless M5 wrapping on \(K3 \subset K3 \times T^6\)
     (Rem. 4.23); odd stable classes \(\sigma(c)\) yield half-integral Page
     periods whose compatibility with the single M5-brane anomaly remains
     open (Rem. 4.24); and no propagating bulk \(E_8\) gauge field or
     gaugino dynamics is derived (Rem. 3.28).

## Context

This watch entry records two observations beyond the raw status update:

- **A distinct atlas architecture (vertical rigidity probe vs. horizontal
  instance atlas).** Compared with Ben Diamond's
  [hodge.computer](https://github.com/hodge-computer/sextics) — a horizontal
  atlas where a fixed theorem reduction (`E = F^{q+1} Q` in Lean 4) is
  applied across a catalogue of distinct sextic fourfolds to force reusable
  geometric machinery — `The I8 Project` is a **vertical obstruction
  ladder** on one maximally rigid local theory. Instead of waiting for a
  consensus non-perturbative axiom system for M-theory (OP-21), it starts
  from the undisputed local IR limit (11D superspace supergravity plus
  \(\beta I_8\)) and drives classical consistency until it breaks, letting
  the exact shape of the order-\(\beta^3\) failure diagnose what
  non-classical structure (quantum two-loop anomalies, global flux
  quantization, or new degrees of freedom) M-theory is forced to supply.
- **Verification contrast (with W-0030 and `hodge.computer`).** Unlike the
  withheld artifacts tracked in W-0030, `The I8 Project` exposes its
  writeups and evidence scripts in shared nLab/Dropbox links and explicitly
  labels human vs. AI provenance (noting ~1/3 human authorship on `[G01]`
  and AI-generated, unreviewed status on `[L08]`). As of 2026-12-30/31,
  both `[L08]` (94.5 MB archive) and `[G01]` (1.9 MB archive) now ship
  Lean verification bundles; unlike `hodge.computer`'s independently
  audited zero-trust Lean 4 kernel gate
  ([formal acceptance contract](https://raw.githubusercontent.com/hodge-computer/sextics/main/formal/README.md)),
  these bundles have not yet been unpacked or independently audited here
  (left to external verifiers).
- **Unexpected contact point with OP-26 and W-0032.** Originally (Dec 7),
  `The I8 Project` touched OP-26 only indirectly via the local order-\(\beta^3\)
  pivot into semi-topologically twisted 11D supergravity. With `[G01]`
  (Dec 31), the global completion directly hits `W-0032`'s exact testbed
  (the Fermat sextic fourfold \(M \subset \mathbb{CP}^5\) using
  Braun–Valandro planes): RHH's Steenrod-square obstruction
  \(\mathrm{Sq}^2\rho_2(a) = 0\) is purely topological and blind to the
  \((p,q)\) Hodge filtration, yet excludes every primitive \((2,2)\)
  supersymmetric Becker–Becker flux on a slab over any smooth sextic
  fourfold (Ex. 3.33). Rather than softening the integral Hodge gap, RHH
  creates a sharp, falsifiable tension with primitive \((2,2)\) CY₄ flux
  vacua.

## Evidence, scoped

- **Claim:** What `The I8 Project` publicly reports across both its local
  perturbative track (`[L01]`–`[L08]`) and global completion track
  (`[G01]`–`[G03]`), the mathematical structure and closed-spin-8-manifold
  obstructions audited directly in `[G01]` (`Completing-11D-Supergravity-I.pdf`),
  its stated provenance/verification boundary, and its structural impact
  on `W-0032` / `OP-26`.
- **Ambient setting and hypotheses:** Dated audits of the public nLab page
  (rev. 2026-12-03 and rev. 2026-12-31), X announcements (2026-11-18 and
  2026-12-31), and the 95-page `[G01]` proofs manuscript (2026-12-27).
  The local track studies perturbative 11D superspace supergravity on a
  contractible patch deformed by \(\beta I_8(R)\); the global `[G01]`
  track studies weakly tangentially twisted 4-Cohomotopy
  \(S^4 \sslash \widehat{\mathrm{Spin}(10)} \to B\mathrm{Spin}(10)\) on
  smooth spin manifolds (with Prop. 3.16 / Exs. 3.32–3.35 on connected
  closed spin manifolds of dimension \(d \le 8\) at \(\beta = -1\)).
- **Conclusion:** Keep `The I8 Project` on the watch queue with `[G01]`'s
  RHH construction and sextic-CY₄ / odd-\(\hat{A}\) obstructions
  source-audited from the primary manuscript, while keeping all local
  `[L01]`–`[L08]` computations and both Lean verification archives marked
  `unverified` here until independently checked by external verifiers.
- **Depends on:** Primary nLab page, X posts, and the 95-page `[G01]`
  manuscript (`Rem. 1.1`, `Rem. 2.1`, `Def. 2.4`, `Prop. 2.5`, `Thm. 3.10`,
  `Prop. 3.16`, `Cors. 3.25–3.26`, `Rems. 3.28–3.29`, `Exs. 3.31–3.35`,
  `Thm. 4.10`, `Thm. 4.16`, `Rems. 4.18, 4.23–4.24`); Giotopoulos–Sati–Schreiber
  (2024, 2026) for the underlying Bianchi-identity equivalence of plain
  11D superspace supergravity; `hodge-computer/sextics` formal contract
  for the architectural contrast.
- **Evidence, with scope:** Source audit of the public nLab exposition
  (through 2026-12-31), X announcements, and direct reading of the 95-page
  `[G01]` proofs PDF (`Completing-11D-Supergravity-I.pdf`, including
  `Prop. 3.16` and `Exs. 3.32–3.35`). Zero inspection or re-execution of
  the local Dropbox PDFs (`[L01]`–`[L08]`), computation scripts, `[G02]`/`[G03]`
  drafts, or either Lean archive (`Completing-11D-Sugra-I_verification_26-12-26.zip`,
  `I8-beta3verified-evidence.zip`); no independent reproof of `[G01]`'s
  homotopy-pullback or wall-rigidity theorems; no red leg.
- **Additional bridge or choice:** Independent verification of the `[L08]`
  order-3 existence proof and both Lean archives; resolving `[G01]`'s own
  open items (the `[Hopf probe]` K3 exclusion in Rem. 4.23, odd-stable-class
  M5 anomaly in Rem. 4.24, and missing bulk \(E_8\) dynamics in Rem. 3.28);
  connecting RHH's smooth spin-8-manifold exclusions to Pistol's cohesive
  modal ladder or Thread P.
- **What this does not establish:** Correctness of the local `[L01]`–`[L08]`
  claims or Lean archives; independent verification of `[G01]`'s proofs or
  1.9 MB Lean zip; that RHH is the unique or physically correct global
  completion of 11D supergravity; or any new modal rung or proof-assistant
  requirement for Pistol.
- **Best current counterexample attempt:** On the local track, the
  standing audit questions remain basis completeness, convention
  independence, and independent kernel checking of `[L08]`'s Lean archive.
  On the global `[G01]` track, the paper itself supplies the sharpest
  physical falsification tests: RHH forbids every primitive \((2,2)\)
  supersymmetric flux on a slab over any smooth sextic fourfold
  (Ex. 3.33), forbids source-free fields on compact \(\mathrm{Spin}(7)\)
  and hyperkähler 8-manifolds (Ex. 3.35), and under its provisional
  `[Hopf probe]` law forbids fluxless M5-brane wrapping on
  \(K3 \subset K3 \times T^6\) (Rem. 4.23). If any of these compactifications
  must exist in M-theory without additional sources or bulk modifications,
  RHH (or its root-\(\mathrm{Sp}(1)\) wall reduction) is falsified or
  forced to generalize.

## What would change the labels

- **Upgrade to `machine-computed` / externally kernel-verified:** External
  independent audit of `[L08]`'s 94.5 MB Lean archive and `[G01]`'s 1.9 MB
  Lean archive (confirming zero `sorry`/axiom leaks and faithful target
  definitions), or clean-room reproduction of a load-bearing local claim.
- **Upgrade on `[G01]` global track:** Independent peer review of
  `Completing-11D-Supergravity-I.pdf` (plus `[G02]`/`[G03]`) and resolution
  of Rem. 4.23–4.24 (`[Hopf probe]` / K3 M5 wrapping and odd-\(\sigma(c)\)
  M5 anomaly).
- **Refute / narrow:** An independent audit revealing an error or axiom
  gap in `[L08]` or `[G01]`, or an established M-theory vacuum requiring a
  primitive \((2,2)\) sextic slab flux or source-free \(\mathrm{Spin}(7)\)
  compactification ruled out by Prop. 3.16 / Exs. 3.33, 3.35.

## Log

- 2026-12-07 — sourced watch intake from session T-2026-12-07-A prompted by the owner's `hodge.computer` and `I8` Project comparison; public nLab page (rev. 2026-12-03) and X announcement audited; Dropbox papers and scripts not inspected or reproduced; initial status draft.
- 2026-12-31 — watch update after Schreiber's Dec 30–31 releases: added `[L08]` claimed Lean-verified order-3 local existence (`k²β³ = −1`, unverified here) and direct source audit of the 95-page `[G01]` proofs manuscript (`Completing-11D-Supergravity-I.pdf`, Renewed Hypothesis H, Rem. 2.1 bug in original `Sp(2)`-Hypothesis H, Prop. 3.16 / Exs. 3.32–3.35 sextic CY₄ primitive-\((2,2)\) and odd-\(\hat{A}\) exclusions, and Rems. 4.23–4.24 open gaps); left both Lean archives uninspected for external verifiers; cross-linked into `W-0032` and `OP-26`.
