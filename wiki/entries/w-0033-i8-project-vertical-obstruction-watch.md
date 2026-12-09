# The I8 Project: vertical higher-curvature obstruction probe in 11D supergravity

- **ID:** W-0033
- **Provenance:** sourced (Schreiber I8 Project page and X announcement; Giotopoulos–Sati–Schreiber 2024/2026) + human-conjecture (I8 as a distinct vertical-obstruction atlas type) + llm-derived (vertical rigidity probe vs. horizontal instance atlas; verification boundary and OP-26 twisted-supergravity bridge)
- **Verification:** source-audited (public nLab project page and X announcement only); unverified (Dropbox papers, agent scripts, order-2/order-3/2-loop computations)
- **Grade:** claimed (reported order-2 uniqueness, order-3 classical obstruction, and twisted 2-loop finite test) / conjectural (vertical-obstruction atlas framing and OP-26 bridge)
- **Sources:** [Urs Schreiber, *The I8 Project* (nLab, rev. 2026-12-03)](https://ncatlab.org/schreiber/show/The+I8+Project); [Urs Schreiber announcement on X (2026-11-18)](https://x.com/ursschreiber/status/2122973001331438064); [nLab, *I8*](https://ncatlab.org/nlab/show/I8); Grigorios Giotopoulos, Hisham Sati, and Urs Schreiber, *Flux Quantization on 11D Superspace*, JHEP 07 (2024) 082, [arXiv:2403.16456](https://arxiv.org/abs/2403.16456); Grigorios Giotopoulos, Hisham Sati, and Urs Schreiber, *Higher Superspace Supergravity and its IR-Completions* (2026), [arXiv:2607.20312](https://arxiv.org/abs/2607.20312); Bertrand Souères and Dimitrios Tsimpis, *Action principle and the supersymmetrization of Chern-Simons terms in eleven-dimensional supergravity*, Phys. Rev. D 95 (2017) 026013, [arXiv:1612.02021](https://arxiv.org/abs/1612.02021); [hodge-computer/sextics](https://github.com/hodge-computer/sextics) and [formal acceptance contract](https://raw.githubusercontent.com/hodge-computer/sextics/main/formal/README.md) (structural comparison)
- **Transcript:** T-2026-12-07-A
- **Cross-refs:** [W-0030](w-0030-yang-mills-announcement-and-audit-boundary.md); [W-0031](w-0031-k-from-m-small-cyclification.md); [W-0032](w-0032-hypothesis-h-vs-integral-hodge-gap.md); OP-21; OP-26; [AGENTS.md](../../AGENTS.md)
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
established as primary-source statements; all mathematical and physical
claims above remain `claimed` and `unverified` here because none of the
Dropbox writeups or computation scripts were inspected, re-run, or checked
in a proof assistant.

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
  writeups and evidence scripts in a shared Dropbox folder and explicitly
  labels its human vs. AI provenance and unreviewed status. Unlike
  `hodge.computer`'s zero-trust Lean 4 kernel gate
  ([formal acceptance contract](https://raw.githubusercontent.com/hodge-computer/sextics/main/formal/README.md)),
  it relies on exact symbolic / multi-prime arithmetic and cross-agent
  audits rather than machine-checked formal proofs. Independent
  reconstruction of the scripts, conventions, and BV cohomology assumptions
  therefore remains the decisive verification step.
- **Unexpected contact point with OP-26.** Hypothesis H (W-0028, W-0031,
  W-0032) operates in global smooth/cohesive topology, whereas `The I8
  Project` restricts to a contractible local patch to study UV curvature
  corrections. Yet hitting the order-\(\beta^3\) wall immediately pulled
  the computation into **semi-topologically twisted 11D supergravity** — a
  holomorphic-topological sector. Whether the \(\beta^3\) obstruction is
  repaired by twisted holomorphic-topological two-loop anomalies, global
  cohomotopical flux quantization, or a synthesis of both is an informative
  empirical test of how sharply those two worlds separate (OP-26).

## Evidence, scoped

- **Claim:** What `The I8 Project` publicly reports (orders \(\beta^1\)–\(\beta^3\)
  and the twisted 2-loop finite test), its stated agent-only verification
  status, and the structural comparison with horizontal Lean-gated atlases
  and OP-26.
- **Ambient setting and hypotheses:** Dated audit of the public nLab page
  (rev. 2026-12-03) and X announcement (2026-11-18). The underlying physics
  problem is perturbative 11D superspace supergravity on a contractible
  patch deformed by \(\beta I_8(R)\), with the twisted 2-loop test resting
  on stated assumptions relating semi-topologically twisted 11D supergravity
  to protected sectors of the untwisted theory.
- **Conclusion:** Track `The I8 Project` on the watch queue as an active
  vertical-rigidity probe in computational M-theory without treating its
  unreviewed, uninspected calculations as established theorems.
- **Depends on:** Primary nLab page and X post for reported results and
  provenance; Giotopoulos–Sati–Schreiber (2024, 2026) for the underlying
  Bianchi-identity equivalence of plain 11D superspace supergravity;
  `hodge-computer/sextics` formal contract for the architectural contrast.
- **Evidence, with scope:** Source audit of the public nLab exposition,
  paper abstracts quoted on that page, and X thread. Zero inspection of the
  Dropbox PDFs (`I8-project-overview.pdf`, `I8-order-two-paper.pdf`,
  `I8-order-three-paper.pdf`, `I8-two-loop-paper.pdf`,
  `I8-two-loop-S3-note.pdf`) or computation scripts; zero independent
  re-execution or algebraic audit; no red leg.
- **Additional bridge or choice:** Passing from the twisted 2-loop finite
  test to full cancellation of the physical order-\(\beta^3\) BV
  obstruction (Schreiber explicitly notes the twisted test is a necessary
  condition, not a proof of cancellation); connecting local perturbative
  \(\beta^3\) obstructions to global Hypothesis H flux quantization or to
  Pistol's cohesive modal ladder.
- **What this does not establish:** Correctness of the reported order-2
  uniqueness, Souères–Tsimpis triviality, order-3 obstruction, or \(9/512\)
  twisted test; that twisted supergravity resolves the \(\beta^3\)
  obstruction; or any new modal rung or proof-assistant requirement for
  Pistol.
- **Best current counterexample attempt:** None on the uninspected
  calculations themselves. The immediate audit attacks to run when
  inspecting the Dropbox evidence folder are: (a) basis completeness and
  field-redefinition / total-derivative equivalence classes at orders
  \(\beta^1\)–\(\beta^3\) (could a missed local counterterm or non-minimal
  torsion convention remove the reported \(\beta^3\) obstruction?);
  (b) exactness and un-hardcoded independence of the four-prime finite test
  and its 31 conditions; and (c) validity of the physical-vs-twisted
  normalization bridge.

## What would change the labels

- **Upgrade to `source-audited` (internal papers) / `machine-computed`:**
  Inspect the Dropbox papers and scripts directly, independently reproduce
  at least one load-bearing claim (e.g., the Souères–Tsimpis classical
  triviality identity or one prime run of the 31-condition finite test) in
  a clean-room environment, and verify conventions and basis completeness.
- **Upgrade on order-\(\beta^3\) fate:** Publication and independent review
  (human expert or formal kernel verification) of the planned NYUAD cluster
  run — either ruling out two-loop twisted cancellation or confirming the
  necessary condition at full order \(\beta^3\).
- **Refute / narrow:** An independent supergravity audit showing either a
  basis/convention omission that restores local classical continuation at
  \(\beta^3\), or a mismatch between the semi-topologically twisted anomaly
  and the physical untwisted BV obstruction.

## Log

- 2026-12-07 — sourced watch intake from session T-2026-12-07-A prompted by the owner's `hodge.computer` and `I8` Project comparison; public nLab page (rev. 2026-12-03) and X announcement audited; Dropbox papers and scripts not inspected or reproduced; initial status draft.
