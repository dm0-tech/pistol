# Entrywise conjugation is not positive on quaternionic or octonionic 3×3 Hermitian matrices

- **ID:** W-0038
- **Provenance:** llm-derived
- **Verification:** machine-computed (exact rational quaternionic witness in `examples/src/thread-p-updating.mjs`); red-legged (`reviews/thread-p-updating-red-leg.md`: statement-only coordinate rederivation and independent boundary/channel attack; reviewed commits `ee7ce4f`, `67afac6`; 0 Breaks, 2 Underpriced fixed, re-review 0 Breaks / 0 Underpriced)
- **Grade:** established
- **Sources:** none
- **Transcript:** T-2026-12-09-B
- **Cross-refs:** W-0037 Theorem 3(b); `examples/run.mjs` [W-0037]; `reviews/thread-p-updating-red-leg.md` A-U8
- **Status:** checked

## Statement

Let \(v=(1,i,j)^T\) and \(X=vv^*\in\mathfrak h_3(\mathbb H)\).  Then
\(X^2=3X\), so \(X\) is positive semidefinite, but entrywise quaternionic
conjugation is not positive:
\[
\langle X,\overline X\rangle
=v^*\overline Xv=-3<0.
\]
Since the positive cone of the Euclidean Jordan algebra
\(\mathfrak h_3(\mathbb H)\) is self-dual, \(\overline X\) is not positive.
The same witness embeds in a quaternionic subalgebra of
\(\mathfrak h_3(\mathbb O)\).  Consequently the former W-0037 Check 5
description of this map as a positive Jordan automorphism in all four
algebras was false.

This does not refute W-0037 Theorem 3(b): that theorem assumes the input map
is positive.  It refutes one family formerly advertised as computational
evidence for the theorem.

## Context

W-0037 mixed entrywise conjugation into every randomized Jordan–Petz channel
in order to claim non-completely-positive coverage.  The random full-rank
inputs did not expose this boundary failure.  The corrected check keeps this
rank-one witness as a deterministic regression, uses certified positive
channels uniformly across all four algebras, and tests the positive non-CP
case separately with complex matrix transposition.

## Evidence, scoped

- **Claim:** Entrywise scalar conjugation fails positivity on
  \(\mathfrak h_3(\mathbb H)\) and \(\mathfrak h_3(\mathbb O)\).
- **Ambient setting and hypotheses:** Euclidean Jordan trace inner product;
  the standard quaternionic subalgebra of the octonions.
- **Conclusion:** This map cannot be used as a PTP channel in those two
  columns of W-0037.
- **Depends on:** Self-duality of finite-dimensional Euclidean Jordan cones.
- **Evidence, with scope:** Exact rational code checks \(X^2=3X\) and
  \(\langle X,\overline X\rangle=-3\).  An independent integer-quaternion
  calculation checks \(\overline Xv=-v\).
- **Additional bridge or choice:** None for the counterexample; embedding
  \(\mathbb H\subset\mathbb O\) transports the same matrix to the Albert
  algebra.
- **What this does not establish:** It does not classify arbitrary convex
  mixtures containing conjugation, and it does not attack Jordan–Petz
  recovery for maps satisfying positivity.
- **Best current counterexample attempt:** The displayed rank-one matrix is
  already a counterexample to the old positivity claim.

## What would change the labels

An error in either exact identity or in the self-duality implication would
reopen the claim.  A statement-only independent derivation plus audit of the
repository coordinates would upgrade this correction to red-legged.

## Log

- 2026-12-09 — created from the exact counterexample and W-0037 repair
  (T-2026-12-09-B).
- 2026-12-09 — targeted correction review independently rederived the
  quaternionic coordinates and octonionic embedding; promoted to `checked`
  after both reviewers reported 0 Breaks / 0 Underpriced on re-review.
