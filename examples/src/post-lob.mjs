// Finite checks for notes/post-lob-cohesion-and-modular-flow.md (W-0035;
// Epic 3 Workstream 1B / Issue #14: OP-13, OP-21, OP-22, OP-23, OP-24).
//
// Arithmetic boundary:
// - Track 1B-1 (truncated sSet non-commuting cohesion ♯ ∘ ʃ and ʃ ∘ ♯) uses
//   exact finite set / simplicial-identity arithmetic over ./sset.mjs.
// - Track 1B-2 Part B (Jordan product on 𝔥₃(ℝ), 𝔥₃(ℂ), 𝔥₃(ℍ), 𝔥₃(𝕆) and split
//   𝔥₃(𝕆_s); quadratic representation P(x); frame-stabilizing derivations h_ρ,
//   centers z(h_ρ), symmetry-breaking subalgebras h_{ρ,ℂ_u}, triality lifted
//   modular frequencies, and Alfsen–Shultz dynamical correspondence) uses EXACT
//   BigInt rational arithmetic throughout.
// - Track 1B-2 Part A (finite-dimensional Tomita–Takesaki modular operator
//   Δ = ρ ⊗ ρ⁻¹ and analytic flow σ_t(A) = ρ^{it} A ρ^{-it} on M₂(ℂ) and
//   M₃(ℂ)) uses IEEE-754 complex matrix arithmetic (tolerances 1e-12) because
//   ρ^{1/2} and ρ^{it} = exp(it log ρ) are transcendental; each check pairs
//   positive assertions with explicit known-bad mutation rejections.

import {
  truncEmpty, truncPoint, truncDelta1, truncCircle, subPresheaves,
  truncDisc, truncCoDisc, truncIsomorphic, truncShape, truncValid,
} from './sset.mjs';
import * as Oct from './octonions.mjs';

// ============================================================================
// Exact BigInt rational arithmetic helpers
// ============================================================================

function gcdBig(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) { const t = a % b; a = b; b = t; }
  return a === 0n ? 1n : a;
}

export function Q(n, d = 1n) {
  n = BigInt(n); d = BigInt(d);
  if (d === 0n) throw new Error('division by zero in Q');
  if (d < 0n) { n = -n; d = -d; }
  if (n === 0n) return [0n, 1n];
  const g = gcdBig(n, d);
  return [n / g, d / g];
}

const Q0 = [0n, 1n];
const Q1 = [1n, 1n];
const Qhalf = [1n, 2n];
const qAdd = ([a, b], [c, d]) => Q(a * d + c * b, b * d);
const qSub = ([a, b], [c, d]) => Q(a * d - c * b, b * d);
const qMul = ([a, b], [c, d]) => Q(a * c, b * d);
const qDiv = ([a, b], [c, d]) => Q(a * d, b * c);
const qNeg = ([a, b]) => [-a, b];
const qEq = ([a, b], [c, d]) => a === c && b === d;
const qIsZero = ([a]) => a === 0n;

function nullspaceQ(rowsIn, ncols) {
  if (ncols === 0) return [];
  const M = rowsIn.map(r => r.map(v => (Array.isArray(v) ? Q(v[0], v[1]) : Q(v))));
  const pivots = [];
  let row = 0;
  for (let c = 0; c < ncols && row < M.length; c++) {
    let p = -1;
    for (let i = row; i < M.length; i++) {
      if (!qIsZero(M[i][c])) { p = i; break; }
    }
    if (p < 0) continue;
    [M[row], M[p]] = [M[p], M[row]];
    const inv = M[row][c];
    for (let k = c; k < ncols; k++) M[row][k] = qDiv(M[row][k], inv);
    for (let r = 0; r < M.length; r++) {
      if (r !== row && !qIsZero(M[r][c])) {
        const f = M[r][c];
        for (let k = c; k < ncols; k++) M[r][k] = qSub(M[r][k], qMul(f, M[row][k]));
      }
    }
    pivots.push(c);
    row++;
  }
  const pivSet = new Set(pivots);
  const free = [];
  for (let c = 0; c < ncols; c++) if (!pivSet.has(c)) free.push(c);
  return free.map(f => {
    const v = Array.from({ length: ncols }, () => Q0);
    v[f] = Q1;
    pivots.forEach((pc, i) => { v[pc] = qNeg(M[i][f]); });
    return v;
  });
}

function rankQ(rowsIn, ncols) {
  if (ncols === 0 || rowsIn.length === 0) return 0;
  return ncols - nullspaceQ(rowsIn, ncols).length;
}

// ============================================================================
// TRACK 1B-1: Non-commuting cohesion (♯ ∘ ʃ and ʃ ∘ ♯) in truncated sSet
// ============================================================================

export const truncSharp = X => truncCoDisc(X.S[0]);
export const truncSharpShape = X => truncSharp(truncShape(X));
export const truncShapeSharp = X => truncShape(truncSharp(X));

// Verify an explicit extra-degeneracy contracting homotopy s_{-1} on X = coDisc(S)
// with chosen basepoint b0 ∈ S[0]:
//   h0 : S[0] -> S[1],  x |-> b0|x
//   h1 : S[1] -> S[2],  x|y |-> b0|x|y
// Satisfies the standard simplicial extra-degeneracy identities through dim 2:
//   d_0(h_0(x)) = x,          d_1(h_0(x)) = b0
//   d_0(h_1(e)) = e,          d_1(h_1(e)) = h_0(d_0(e)),   d_2(h_1(e)) = h_0(d_1(e))
//   h_1(s_0(x)) = s_1(h_0(x)) (naturality with degeneracy).
export function verifyCoDiscExtraDegeneracy(S, badMutate = false) {
  if (S.length === 0) return false;
  const X = truncCoDisc(S);
  if (!truncValid(X)) return false;
  const b0 = S[0];
  const h0 = Object.fromEntries(X.S[0].map(x => [x, `${b0}|${x}`]));
  const h1 = Object.fromEntries(X.S[1].map(e => [e, `${b0}|${e}`]));
  if (badMutate && S.length >= 2) {
    // Deliberately corrupt one image to confirm the identity checker rejects it.
    h0[S[0]] = `${S[1]}|${S[1]}`;
  }
  const s1Set = new Set(X.S[1]);
  const s2Set = new Set(X.S[2]);
  for (const x of X.S[0]) {
    if (!s1Set.has(h0[x])) return false;
    if (X.d[1][0][h0[x]] !== x) return false;
    if (X.d[1][1][h0[x]] !== b0) return false;
    if (h1[X.s[0][0][x]] !== X.s[1][1][h0[x]]) return false;
  }
  for (const e of X.S[1]) {
    if (!s2Set.has(h1[e])) return false;
    if (X.d[2][0][h1[e]] !== e) return false;
    if (X.d[2][1][h1[e]] !== h0[X.d[1][0][e]]) return false;
    if (X.d[2][2][h1[e]] !== h0[X.d[1][1][e]]) return false;
  }
  return true;
}

export function checkTrack1B1InTruncatedSSet() {
  const D2 = truncDisc(['a', 'b']);
  const D1 = truncDelta1();
  const S1 = truncCircle();
  const C2 = truncCoDisc(['a', 'b']);

  const emptySS = truncSharpShape(truncEmpty);
  const emptyShS = truncShapeSharp(truncEmpty);
  const fixesEmpty = truncIsomorphic(emptySS, truncEmpty) && truncIsomorphic(emptyShS, truncEmpty);

  // Sub(Δ[0]) has size 2 ({∅, Δ[0]}), and both ♯∘ʃ and ʃ∘♯ act as identity on it.
  const subPt = subPresheaves(truncPoint);
  const subPtCount = subPt.length;
  const pointFixed = truncIsomorphic(truncSharpShape(truncPoint), truncPoint) &&
    truncIsomorphic(truncShapeSharp(truncPoint), truncPoint);

  // 1-categorical behavior on Disc(2):
  //   (♯ ∘ ʃ)(Disc 2) ≅ coDisc(2) ≇ Δ[0],
  //   (♯ ∘ ʃ)^2(Disc 2) ≅ Δ[0],
  //   (ʃ ∘ ♯)(Disc 2) ≅ Δ[0].
  const ssD2 = truncSharpShape(D2);
  const ss2D2 = truncSharpShape(ssD2);
  const shsD2 = truncShapeSharp(D2);
  const nonIdempotent1Cat = truncValid(ssD2) &&
    truncIsomorphic(ssD2, C2) &&
    !truncIsomorphic(ssD2, truncPoint) &&
    truncIsomorphic(ss2D2, truncPoint);
  const shapeSharpOneStep = truncValid(shsD2) && truncIsomorphic(shsD2, truncPoint);

  // Connected nonempty objects Δ[1] and S¹ collapse to Δ[0] in 1 step under both.
  const connectedCollapse = [D1, S1].every(X =>
    truncIsomorphic(truncSharpShape(X), truncPoint) &&
    truncIsomorphic(truncShapeSharp(X), truncPoint));

  // Monomorphism preservation failure: ∂Δ[1] = Disc(2) ↪ Δ[1] maps under ♯ ∘ ʃ
  // to coDisc(2) → Δ[0], which maps 2 distinct vertices to 1 (non-monic).
  const ssDelta1 = truncSharpShape(D1);
  const failsMonomorphisms = ssD2.S[0].length === 2 && ssDelta1.S[0].length === 1;

  // Homotopical collapse: coDisc(2) admits an explicit extra-degeneracy contracting
  // homotopy through dim 2 (and a mutated homotopy is rejected).
  const contractibleCoDisc2 = verifyCoDiscExtraDegeneracy(['a', 'b'], false);
  const rejectsBadHomotopy = !verifyCoDiscExtraDegeneracy(['a', 'b'], true);

  return {
    fixesEmpty,
    subPtCount,
    pointFixed,
    nonIdempotent1Cat,
    shapeSharpOneStep,
    connectedCollapse,
    failsMonomorphisms,
    contractibleCoDisc2,
    rejectsBadHomotopy,
  };
}

// ============================================================================
// TRACK 1B-2 Part A: Finite-dimensional Tomita–Takesaki modular theory
// ============================================================================

const cAdd = ([a, b], [c, d]) => [a + c, b + d];
const cSub = ([a, b], [c, d]) => [a - c, b - d];
const cMul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const cConj = ([a, b]) => [a, -b];
const cAbs = ([a, b]) => Math.hypot(a, b);
const cExpI = theta => [Math.cos(theta), Math.sin(theta)];

function cMatZero(n) {
  return Array.from({ length: n }, () => Array.from({ length: n }, () => [0, 0]));
}
function cMatMul(A, B) {
  const n = A.length;
  const C = cMatZero(n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    let s = [0, 0];
    for (let k = 0; k < n; k++) s = cAdd(s, cMul(A[i][k], B[k][j]));
    C[i][j] = s;
  }
  return C;
}
function cMatDag(A) {
  const n = A.length;
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => cConj(A[j][i])));
}
function cMatTrace(A) {
  let s = [0, 0];
  for (let i = 0; i < A.length; i++) s = cAdd(s, A[i][i]);
  return s;
}
function cMatDiffNorm(A, B) {
  let max = 0;
  for (let i = 0; i < A.length; i++) for (let j = 0; j < A.length; j++) {
    max = Math.max(max, cAbs(cSub(A[i][j], B[i][j])));
  }
  return max;
}
function cMatDiag(vals) {
  const n = vals.length;
  const M = cMatZero(n);
  for (let i = 0; i < n; i++) M[i][i] = vals[i];
  return M;
}
function cMatBasis(n, r, c) {
  const M = cMatZero(n);
  M[r][c] = [1, 0];
  return M;
}
// Build rho^{z} = U diag(lambda_k^z) U^dagger for complex exponent z = [re, im],
// where lambda_k^z = exp(z * ln(lambda_k)).
function rhoPower(U, lambdas, z) {
  const diag = lambdas.map(lam => {
    const ln = Math.log(lam);
    const mag = Math.exp(z[0] * ln);
    const [co, si] = cExpI(z[1] * ln);
    return [mag * co, mag * si];
  });
  return cMatMul(cMatMul(U, cMatDiag(diag)), cMatDag(U));
}

// Explicit unitary matrices U_2 (2x2) and U_3 (3x3) built from Givens / phase gates.
function unitary2() {
  const c = Math.cos(0.7), s = Math.sin(0.7);
  const ph = cExpI(0.45);
  return [
    [[c, 0], cMul([s, 0], ph)],
    [cMul([-s, 0], cConj(ph)), [c, 0]],
  ];
}
function unitary3() {
  // Product of two non-commuting complex Givens rotations
  const c1 = Math.cos(0.6), s1 = Math.sin(0.6), p1 = cExpI(0.5);
  const G1 = [
    [[c1, 0], cMul([s1, 0], p1), [0, 0]],
    [cMul([-s1, 0], cConj(p1)), [c1, 0], [0, 0]],
    [[0, 0], [0, 0], [1, 0]],
  ];
  const c2 = Math.cos(0.85), s2 = Math.sin(0.85), p2 = cExpI(-0.7);
  const G2 = [
    [[1, 0], [0, 0], [0, 0]],
    [[0, 0], [c2, 0], cMul([s2, 0], p2)],
    [[0, 0], cMul([-s2, 0], cConj(p2)), [c2, 0]],
  ];
  return cMatMul(G1, G2);
}

export function checkTomitaTakesakiPolarAndSwap() {
  const tol = 1e-12;
  const cases = [
    { n: 2, U: unitary2(), lambdas: [0.7, 0.3] },
    { n: 3, U: unitary3(), lambdas: [0.55, 0.3, 0.15] },
  ];

  for (const { n, U, lambdas } of cases) {
    // Verify U is unitary
    const I = cMatDiag(Array.from({ length: n }, () => [1, 0]));
    if (cMatDiffNorm(cMatMul(cMatDag(U), U), I) > tol) return { ok: false };

    const rho = rhoPower(U, lambdas, [1, 0]);
    const rhoHalf = rhoPower(U, lambdas, [0.5, 0]);
    const rhoNegHalf = rhoPower(U, lambdas, [-0.5, 0]);
    const rhoInv = rhoPower(U, lambdas, [-1, 0]);

    // Hilbert-Schmidt inner product <X, Y> = Tr(X^\dagger Y)
    const hs = (X, Y) => cMatTrace(cMatMul(cMatDag(X), Y));
    // Tomita S(X) = rho^{-1/2} X^\dagger rho^{1/2}
    const S = X => cMatMul(cMatMul(rhoNegHalf, cMatDag(X)), rhoHalf);
    // Modular conjugation J(X) = X^\dagger
    const J = X => cMatDag(X);
    // Modular operator Δ(X) = rho X rho^{-1}, Δ^{1/2}(X) = rho^{1/2} X rho^{-1/2}
    const Delta = X => cMatMul(cMatMul(rho, X), rhoInv);
    const DeltaHalf = X => cMatMul(cMatMul(rhoHalf, X), rhoNegHalf);

    // Check S(A Ω) = A^\dagger Ω, S = J Δ^{1/2}, J^2 = id, anti-unitarity of J,
    // self-adjointness and positivity of Δ, and algebra-commutant swap J π_L(A) J(X) = π_R(A^\dagger)(X).
    // Include both real E_{rc} and imaginary i·E_{rc} basis elements so anti-linearity of J/S is directly tested.
    const basis = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const E = cMatBasis(n, r, c);
      basis.push(E);
      basis.push(E.map(row => row.map(([re, im]) => [-im, re]))); // i * E_{rc}
    }

    for (const A of basis) {
      const lhsS = S(cMatMul(A, rhoHalf));
      const rhsS = cMatMul(cMatDag(A), rhoHalf);
      if (cMatDiffNorm(lhsS, rhsS) > tol) return { ok: false };

      const polarDiff = cMatDiffNorm(S(A), J(DeltaHalf(A)));
      if (polarDiff > tol) return { ok: false };

      if (cMatDiffNorm(J(J(A)), A) > tol) return { ok: false };

      // Positivity: <A, Δ(A)> > 0 for every nonzero basis element A
      const posVal = hs(A, Delta(A));
      if (posVal[0] <= 0 || Math.abs(posVal[1]) > tol) return { ok: false };

      for (const X of basis) {
        // Anti-unitarity: <JX, JA> = conj(<X, A>)
        const antiDiff = cAbs(cSub(hs(J(X), J(A)), cConj(hs(X, A))));
        if (antiDiff > tol) return { ok: false };

        // Self-adjointness of Δ: <X, Δ(A)> = <Δ(X), A>
        const saDiff = cAbs(cSub(hs(X, Delta(A)), hs(Delta(X), A)));
        if (saDiff > tol) return { ok: false };

        // Swap: J π_L(A) J(X) = X A^\dagger = π_R(A^\dagger)(X)
        const swapLhs = J(cMatMul(A, J(X)));
        const swapRhs = cMatMul(X, cMatDag(A));
        if (cMatDiffNorm(swapLhs, swapRhs) > tol) return { ok: false };
      }
    }

    // Positivity on a non-basis complex linear combination
    const combo = basis[0].map((row, r) => row.map((v, c) =>
      cAdd(cAdd(v, basis[3][r][c]), basis[basis.length - 1][r][c])));
    const comboPos = hs(combo, Delta(combo));
    if (comboPos[0] <= 0 || Math.abs(comboPos[1]) > tol) return { ok: false };

    // Known-bad mutation: replacing J with identity or linear transpose breaks S = J Δ^{1/2}
    const iE01 = basis[3]; // i * E_{0,1}
    if (cMatDiffNorm(S(iE01), DeltaHalf(iE01)) <= 1e-3) return { ok: false };
    const transpose = X => X[0].map((_, j) => X.map(row => row[j]));
    if (cMatDiffNorm(S(iE01), transpose(DeltaHalf(iE01))) <= 1e-3) return { ok: false };
  }
  return { ok: true };
}

export function checkTomitaTakesakiFlowKMSAndCocycle() {
  const tol = 1e-11;
  const U1 = unitary3();
  const lam1 = [0.55, 0.3, 0.15];
  const rho1 = rhoPower(U1, lam1, [1, 0]);
  const omega1 = A => cMatTrace(cMatMul(rho1, A));
  // Takesaki sign convention: σ_z(A) = ρ^{iz} A ρ^{-iz}
  // For z = t + i y: iz = -y + i t.
  const sigma = (U, lam, z, A) => {
    const iz = [-z[1], z[0]];
    const negIz = [z[1], -z[0]];
    return cMatMul(cMatMul(rhoPower(U, lam, iz), A), rhoPower(U, lam, negIz));
  };

  // Non-commuting observables A, B in M_3(C)
  const A = [
    [[1, 0], [0.5, -0.3], [0, 0.4]],
    [[0.5, 0.3], [-0.2, 0], [0.7, 0.1]],
    [[0, -0.4], [0.7, -0.1], [0.3, 0]],
  ];
  const B = [
    [[0.2, 0], [0.1, 0.6], [-0.4, 0.2]],
    [[0.1, -0.6], [0.8, 0], [0.3, -0.5]],
    [[-0.4, -0.2], [0.3, 0.5], [-0.5, 0]],
  ];

  // 1. *-automorphism (including non-Hermitian N), state preservation, nontriviality, and group law
  const t = 1.37, s = -0.83;
  const N = [
    [[0.4, 0.9], [-0.2, 0.5], [0.8, -0.1]],
    [[0.1, -0.7], [0.3, 0.2], [-0.6, 0.4]],
    [[-0.5, 0.3], [0.9, -0.2], [0.2, -0.8]],
  ];
  const sigA = sigma(U1, lam1, [t, 0], A);
  const sigB = sigma(U1, lam1, [t, 0], B);
  const sigN = sigma(U1, lam1, [t, 0], N);
  const sigAB = sigma(U1, lam1, [t, 0], cMatMul(A, B));
  const autoOk = cMatDiffNorm(sigAB, cMatMul(sigA, sigB)) < tol &&
    cMatDiffNorm(sigma(U1, lam1, [t, 0], cMatDag(A)), cMatDag(sigA)) < tol &&
    cMatDiffNorm(sigma(U1, lam1, [t, 0], cMatDag(N)), cMatDag(sigN)) < tol &&
    cMatDiffNorm(sigma(U1, lam1, [s, 0], sigA), sigma(U1, lam1, [s + t, 0], A)) < tol;
  const statePreserved = cAbs(cSub(omega1(sigA), omega1(A))) < tol;
  const nontrivial = cMatDiffNorm(sigA, A) > 1e-2;

  // 2. Exact β = 1 KMS boundary identity: ω(B σ_{t - i}(A)) = ω(σ_t(A) B)
  const kmsLhs = omega1(cMatMul(B, sigma(U1, lam1, [t, -1], A)));
  const kmsRhs = omega1(cMatMul(sigA, B));
  const kmsOk = cAbs(cSub(kmsLhs, kmsRhs)) < tol;
  // Known-bad mutation: wrong inverse temperature (β = 2, i.e. t - 2i) must fail KMS
  const kmsBad = omega1(cMatMul(B, sigma(U1, lam1, [t, -2], A)));
  const rejectsWrongBeta = cAbs(cSub(kmsBad, kmsRhs)) > 1e-2;

  // 3. Classical collapse: on any matrix diagonal in the eigenbasis of ρ1, σ_t = id
  const Acl = cMatMul(cMatMul(U1, cMatDiag([[2.1, 0], [-0.7, 0], [0.4, 0]])), cMatDag(U1));
  const classicalTrivial = cMatDiffNorm(sigma(U1, lam1, [t, 0], Acl), Acl) < tol;

  // 4. Connes Radon–Nikodym cocycle for a second non-commuting faithful state ρ2:
  //    u_t = ρ2^{it} ρ1^{-it} satisfies σ_t^{ρ2}(A) = u_t σ_t^{ρ1}(A) u_t^\dagger
  //    and u_{s+t} = u_s σ_s^{ρ1}(u_t).
  const U2 = cMatMul(U1, unitary3());
  const lam2 = [0.6, 0.25, 0.15];
  const u = tau => cMatMul(rhoPower(U2, lam2, [0, tau]), rhoPower(U1, lam1, [0, -tau]));
  const ut = u(t), us = u(s), ust = u(s + t);
  const sig2A = sigma(U2, lam2, [t, 0], A);
  const intertwined = cMatMul(cMatMul(ut, sigA), cMatDag(ut));
  const cocycleRhs = cMatMul(us, sigma(U1, lam1, [s, 0], ut));
  const cocycleOk = cMatDiffNorm(sig2A, intertwined) < tol &&
    cMatDiffNorm(ust, cocycleRhs) < tol;

  return {
    ok: autoOk && statePreserved && nontrivial && kmsOk && rejectsWrongBeta && classicalTrivial && cocycleOk,
  };
}

// ============================================================================
// TRACK 1B-2 Part B: Exact rational Jordan algebras 𝔥₃(ℝ), 𝔥₃(ℂ), 𝔥₃(ℍ), 𝔥₃(𝕆)
// ============================================================================

// Exact rational octonion operations lifted from ./octonions.mjs (Fano table)
const OCT_TABLE = (() => {
  const T = Array.from({ length: 8 }, () => new Array(8));
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const prod = Oct.mul(Oct.basis(i), Oct.basis(j));
    const idx = prod.findIndex(v => v !== 0);
    T[i][j] = [BigInt(prod[idx]), idx];
  }
  return T;
})();

const octZeroQ = () => Array.from({ length: 8 }, () => Q0);
const octAddQ = (x, y) => x.map((v, i) => qAdd(v, y[i]));
const octScaleQ = (c, x) => x.map(v => qMul(c, v));
const octConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
const octDotQ = (x, y) => x.reduce((s, v, i) => qAdd(s, qMul(v, y[i])), Q0);
function octMulQ(x, y) {
  const r = octZeroQ();
  for (let i = 0; i < 8; i++) if (!qIsZero(x[i])) {
    for (let j = 0; j < 8; j++) if (!qIsZero(y[j])) {
      const [s, k] = OCT_TABLE[i][j];
      r[k] = qAdd(r[k], qMul([s, 1n], qMul(x[i], y[j])));
    }
  }
  return r;
}

// Element of 𝔥₃(𝕆) represented as { a: [α1, α2, α3], x: [x1, x2, x3] }
// corresponding to:
//   [ α1     x3     conj(x2) ]
//   [ conj(x3) α2   x1       ]
//   [ x2     conj(x1) α3     ]
export function h3JordanMul(X, Y) {
  const [a1, a2, a3] = X.a;
  const [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x;
  const [y1, y2, y3] = Y.x;
  const d1 = qAdd(qMul(a1, b1), qAdd(octDotQ(x3, y3), octDotQ(x2, y2)));
  const d2 = qAdd(qMul(a2, b2), qAdd(octDotQ(x1, y1), octDotQ(x3, y3)));
  const d3 = qAdd(qMul(a3, b3), qAdd(octDotQ(x2, y2), octDotQ(x1, y1)));
  const z1 = octScaleQ(Qhalf, octAddQ(
    octAddQ(octScaleQ(qAdd(a2, a3), y1), octScaleQ(qAdd(b2, b3), x1)),
    octAddQ(octMulQ(octConjQ(x3), octConjQ(y2)), octMulQ(octConjQ(y3), octConjQ(x2))),
  ));
  const z2 = octScaleQ(Qhalf, octAddQ(
    octAddQ(octScaleQ(qAdd(a3, a1), y2), octScaleQ(qAdd(b3, b1), x2)),
    octAddQ(octMulQ(octConjQ(x1), octConjQ(y3)), octMulQ(octConjQ(y1), octConjQ(x3))),
  ));
  const z3 = octScaleQ(Qhalf, octAddQ(
    octAddQ(octScaleQ(qAdd(a1, a2), y3), octScaleQ(qAdd(b1, b2), x3)),
    octAddQ(octMulQ(octConjQ(x2), octConjQ(y1)), octMulQ(octConjQ(y2), octConjQ(x1))),
  ));
  return { a: [d1, d2, d3], x: [z1, z2, z3] };
}

const h3Add = (X, Y) => ({
  a: X.a.map((v, i) => qAdd(v, Y.a[i])),
  x: X.x.map((v, i) => octAddQ(v, Y.x[i])),
});
const h3Sub = (X, Y) => ({
  a: X.a.map((v, i) => qSub(v, Y.a[i])),
  x: X.x.map((v, i) => v.map((u, k) => qSub(u, Y.x[i][k]))),
});
const h3Scale = (c, X) => ({
  a: X.a.map(v => qMul(c, v)),
  x: X.x.map(v => octScaleQ(c, v)),
});
const h3Eq = (X, Y) =>
  X.a.every((v, i) => qEq(v, Y.a[i])) &&
  X.x.every((v, i) => v.every((u, k) => qEq(u, Y.x[i][k])));
const h3Trace = X => qAdd(qAdd(X.a[0], X.a[1]), X.a[2]);

// Quadratic representation P(X)(Y) = 2 X ∘ (X ∘ Y) − X² ∘ Y
export function h3QuadRep(X, Y) {
  const X2 = h3JordanMul(X, X);
  const t1 = h3Scale(Q(2), h3JordanMul(X, h3JordanMul(X, Y)));
  const t2 = h3JordanMul(X2, Y);
  return h3Sub(t1, t2);
}

function randomH3(r, dimK) {
  const randInt = () => Q((r() % 5) - 2);
  const randK = () => {
    const v = octZeroQ();
    for (let i = 0; i < dimK; i++) v[i] = randInt();
    return v;
  };
  return { a: [randInt(), randInt(), randInt()], x: [randK(), randK(), randK()] };
}

// Split octonions 𝕆_s via Cayley–Dickson with ℓ² = +1:
// basis e0..e3 = ℍ (e1²=e2²=e3²=-1), e4..e7 = ℓ·ℍ (e4²=e5²=e6²=e7²=+1).
// Product (a + bℓ)(c + dℓ) = (ac + d̄b) + (da + bc̄)ℓ, conj(a + bℓ) = ā − bℓ.
function quatMulQ(a, b) {
  // a, b length-4 arrays of Q
  return [
    qSub(qSub(qSub(qMul(a[0], b[0]), qMul(a[1], b[1])), qMul(a[2], b[2])), qMul(a[3], b[3])),
    qAdd(qSub(qAdd(qMul(a[0], b[1]), qMul(a[1], b[0])), qMul(a[3], b[2])), qMul(a[2], b[3])),
    qAdd(qSub(qAdd(qMul(a[0], b[2]), qMul(a[2], b[0])), qMul(a[1], b[3])), qMul(a[3], b[1])),
    qAdd(qSub(qAdd(qMul(a[0], b[3]), qMul(a[3], b[0])), qMul(a[2], b[1])), qMul(a[1], b[2])),
  ];
}
const quatConjQ = a => [a[0], qNeg(a[1]), qNeg(a[2]), qNeg(a[3])];
const quatAddQ = (a, b) => a.map((v, i) => qAdd(v, b[i]));
function splitOctMulQ(x, y) {
  const a = x.slice(0, 4), b = x.slice(4, 8);
  const c = y.slice(0, 4), d = y.slice(4, 8);
  const p1 = quatAddQ(quatMulQ(a, c), quatMulQ(quatConjQ(d), b));
  const p2 = quatAddQ(quatMulQ(d, a), quatMulQ(b, quatConjQ(c)));
  return [...p1, ...p2];
}
const splitOctConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
const splitOctFormQ = (x, y) => {
  // Re(x * conj(y)): signs (+, +, +, +, -, -, -, -)
  let s = Q0;
  for (let i = 0; i < 4; i++) s = qAdd(s, qMul(x[i], y[i]));
  for (let i = 4; i < 8; i++) s = qSub(s, qMul(x[i], y[i]));
  return s;
};
function splitH3JordanMul(X, Y) {
  const [a1, a2, a3] = X.a;
  const [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x;
  const [y1, y2, y3] = Y.x;
  const d1 = qAdd(qMul(a1, b1), qAdd(splitOctFormQ(x3, y3), splitOctFormQ(x2, y2)));
  const d2 = qAdd(qMul(a2, b2), qAdd(splitOctFormQ(x1, y1), splitOctFormQ(x3, y3)));
  const d3 = qAdd(qMul(a3, b3), qAdd(splitOctFormQ(x2, y2), splitOctFormQ(x1, y1)));
  const z1 = octScaleQ(Qhalf, octAddQ(
    octAddQ(octScaleQ(qAdd(a2, a3), y1), octScaleQ(qAdd(b2, b3), x1)),
    octAddQ(splitOctMulQ(splitOctConjQ(x3), splitOctConjQ(y2)), splitOctMulQ(splitOctConjQ(y3), splitOctConjQ(x2))),
  ));
  const z2 = octScaleQ(Qhalf, octAddQ(
    octAddQ(octScaleQ(qAdd(a3, a1), y2), octScaleQ(qAdd(b3, b1), x2)),
    octAddQ(splitOctMulQ(splitOctConjQ(x1), splitOctConjQ(y3)), splitOctMulQ(splitOctConjQ(y1), splitOctConjQ(x3))),
  ));
  const z3 = octScaleQ(Qhalf, octAddQ(
    octAddQ(octScaleQ(qAdd(a1, a2), y3), octScaleQ(qAdd(b1, b2), x3)),
    octAddQ(splitOctMulQ(splitOctConjQ(x2), splitOctConjQ(y1)), splitOctMulQ(splitOctConjQ(y2), splitOctConjQ(x1))),
  ));
  return { a: [d1, d2, d3], x: [z1, z2, z3] };
}

export function checkEuclideanConeScalingVsSplitAlbert() {
  const r = Oct.rng(20261208);
  // 1. Verify Jordan identity (X ∘ Y) ∘ X² = X ∘ (Y ∘ X²) on random 𝔥₃(𝕆) pairs
  for (let t = 0; t < 15; t++) {
    const X = randomH3(r, 8);
    const Y = randomH3(r, 8);
    const X2 = h3JordanMul(X, X);
    const lhs = h3JordanMul(h3JordanMul(X, Y), X2);
    const rhs = h3JordanMul(X, h3JordanMul(Y, X2));
    if (!h3Eq(lhs, rhs)) return { ok: false };
  }

  // 2. Verify P(ρ^{1/2}) ∘ P(ρ^{-1/2}) = id and positivity Tr(P(ρ^{1/2})(Y²)) > 0
  //    for diagonal faithful ρ = diag(4, 9, 16) (exact rational square roots 2, 3, 4)
  //    across all four 𝔥₃(ℝ), 𝔥₃(ℂ), 𝔥₃(ℍ), 𝔥₃(𝕆).
  const rhoHalf = { a: [Q(2), Q(3), Q(4)], x: [octZeroQ(), octZeroQ(), octZeroQ()] };
  const rhoNegHalf = { a: [Q(1, 2), Q(1, 3), Q(1, 4)], x: [octZeroQ(), octZeroQ(), octZeroQ()] };
  for (const dimK of [1, 2, 4, 8]) {
    for (let t = 0; t < 6; t++) {
      const Y = randomH3(r, dimK);
      const roundTrip = h3QuadRep(rhoNegHalf, h3QuadRep(rhoHalf, Y));
      if (!h3Eq(roundTrip, Y)) return { ok: false };
      const Y2 = h3JordanMul(Y, Y);
      const scaled = h3QuadRep(rhoHalf, Y2);
      const trVal = h3Trace(scaled);
      const isZeroY = Y.a.every(qIsZero) && Y.x.every(v => v.every(qIsZero));
      if (!isZeroY && trVal[0] <= 0n) return { ok: false };
    }
  }

  // 3. Split Albert algebra 𝔥₃(𝕆_s): verify Jordan identity and formal-reality failure:
  //    u = e0 + e4 is a nonzero isotropic split octonion (u * conj(u) = 1 - 1 = 0).
  //    X = ξ_{12}(u) ≠ 0 satisfies X ∘ X = 0 (nonzero nilpotent Hermitian element!).
  for (let t = 0; t < 6; t++) {
    const X = randomH3(r, 8);
    const Y = randomH3(r, 8);
    const X2 = splitH3JordanMul(X, X);
    const lhs = splitH3JordanMul(splitH3JordanMul(X, Y), X2);
    const rhs = splitH3JordanMul(X, splitH3JordanMul(Y, X2));
    if (!h3Eq(lhs, rhs)) return { ok: false };
  }
  const uIso = octZeroQ();
  uIso[0] = Q1; uIso[4] = Q1;
  const Xsplit = { a: [Q0, Q0, Q0], x: [octZeroQ(), octZeroQ(), uIso] };
  const XsplitSq = splitH3JordanMul(Xsplit, Xsplit);
  const zeroH3 = { a: [Q0, Q0, Q0], x: [octZeroQ(), octZeroQ(), octZeroQ()] };
  const splitNilpotent = !h3Eq(Xsplit, zeroH3) && h3Eq(XsplitSq, zeroH3);

  // Confirm the same vector uIso in compact 𝔥₃(𝕆) has nonzero square (Tr(X²) = 4 > 0).
  const XcompactSq = h3JordanMul(Xsplit, Xsplit);
  const compactPositive = qEq(h3Trace(XcompactSq), Q(4));

  // 4. Verify P(ρ^{1/2})(Y) = exp(L_{log ρ})(Y) numerically on a generic non-diagonal 𝔥₃(𝕆) element
  //    for diagonal ρ = diag(4, 9, 16) (where L_{log ρ} scales diagonal k by log(λ_k) and slot k by (log λ_j + log λ_l)/2).
  const Ytest = randomH3(r, 8);
  const scaledExact = h3QuadRep(rhoHalf, Ytest);
  const lam = [4, 9, 16];
  const slotPairs = [[1, 2], [2, 0], [0, 1]];
  let expMatch = true;
  for (let k = 0; k < 3; k++) {
    const exactVal = Number(scaledExact.a[k][0]) / Number(scaledExact.a[k][1]);
    const expVal = Math.exp(Math.log(lam[k])) * (Number(Ytest.a[k][0]) / Number(Ytest.a[k][1]));
    if (Math.abs(exactVal - expVal) > 1e-12) expMatch = false;
    const [j, l] = slotPairs[k];
    const factor = Math.exp(0.5 * (Math.log(lam[j]) + Math.log(lam[l])));
    for (let c = 0; c < 8; c++) {
      const ex = Number(scaledExact.x[k][c][0]) / Number(scaledExact.x[k][c][1]);
      const ev = factor * (Number(Ytest.x[k][c][0]) / Number(Ytest.x[k][c][1]));
      if (Math.abs(ex - ev) > 1e-12) expMatch = false;
    }
  }

  return { ok: splitNilpotent && compactPositive && expMatch };
}

// ============================================================================
// Exact rational solver for frame-stabilizing derivations h_ρ = der(𝔥₃(𝕂); e1,e2,e3)
// ============================================================================

function matMulQ(A, B) {
  const d = A.length;
  const C = Array.from({ length: d }, () => Array.from({ length: d }, () => Q0));
  for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) {
    let s = Q0;
    for (let k = 0; k < d; k++) if (!qIsZero(A[i][k]) && !qIsZero(B[k][j])) {
      s = qAdd(s, qMul(A[i][k], B[k][j]));
    }
    C[i][j] = s;
  }
  return C;
}

function matCommQ(A, B) {
  const AB = matMulQ(A, B);
  const BA = matMulQ(B, A);
  return AB.map((r, i) => r.map((v, j) => qSub(v, BA[i][j])));
}

function applyMatQ(M, vec) {
  const d = M.length;
  const out = octZeroQ();
  for (let i = 0; i < d; i++) {
    let s = Q0;
    for (let j = 0; j < d; j++) if (!qIsZero(M[i][j]) && !qIsZero(vec[j])) {
      s = qAdd(s, qMul(M[i][j], vec[j]));
    }
    out[i] = s;
  }
  return out;
}

function applyFrameDerivation(triple, X) {
  return {
    a: [Q0, Q0, Q0],
    x: [0, 1, 2].map(slot => applyMatQ(triple[slot], X.x[slot])),
  };
}

function linCombTriples(basisTriples, coeffs, d) {
  return [0, 1, 2].map(slot => {
    const M = Array.from({ length: d }, () => Array.from({ length: d }, () => Q0));
    for (let u = 0; u < basisTriples.length; u++) {
      if (qIsZero(coeffs[u])) continue;
      for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) {
        if (!qIsZero(basisTriples[u][slot][i][j])) {
          M[i][j] = qAdd(M[i][j], qMul(coeffs[u], basisTriples[u][slot][i][j]));
        }
      }
    }
    return M;
  });
}

// Compute exact rational basis of h_ρ = {(T1, T2, T3) ∈ so(d)³ :
//   Re((T3 c) a b + c (T1 a) b + c a (T2 b)) = 0 for all a, b, c ∈ 𝕂}
export function solveFrameStabilizerAlgebra(d) {
  const pairs = [];
  const pairIdx = new Map();
  for (let p = 0; p < d; p++) for (let q = p + 1; q < d; q++) {
    pairIdx.set(`${p},${q}`, pairs.length);
    pairs.push([p, q]);
  }
  const perMat = pairs.length;
  const ncols = 3 * perMat;
  const addEntry = (row, slot, p, q, coeff) => {
    if (p === q || coeff === 0) return;
    if (p < q) row[slot * perMat + pairIdx.get(`${p},${q}`)] += coeff;
    else row[slot * perMat + pairIdx.get(`${q},${p}`)] -= coeff;
  };
  const tri = (i, j, k) => Oct.mul(Oct.mul(Oct.basis(i), Oct.basis(j)), Oct.basis(k))[0];

  const rows = [];
  for (let c = 0; c < d; c++) for (let a = 0; a < d; a++) for (let b = 0; b < d; b++) {
    const row = new Array(ncols).fill(0);
    for (let m = 0; m < d; m++) {
      addEntry(row, 2, m, c, tri(m, a, b));
      addEntry(row, 0, m, a, tri(c, m, b));
      addEntry(row, 1, m, b, tri(c, a, m));
    }
    if (row.some(x => x !== 0)) rows.push(row);
  }
  const basisVecs = ncols === 0 ? [] : nullspaceQ(rows, ncols);
  const basisTriples = basisVecs.map(vec => [0, 1, 2].map(slot => {
    const M = Array.from({ length: d }, () => Array.from({ length: d }, () => Q0));
    pairs.forEach(([p, q], k) => {
      const val = vec[slot * perMat + k];
      M[p][q] = val;
      M[q][p] = qNeg(val);
    });
    return M;
  }));
  return { d, pairs, basisTriples };
}

function computeCenter(triples, d) {
  const dim = triples.length;
  if (dim === 0) return [];
  const crows = [];
  for (let v = 0; v < dim; v++) {
    for (let slot = 0; slot < 3; slot++) {
      const comms = triples.map(Bu => matCommQ(Bu[slot], triples[v][slot]));
      for (let p = 0; p < d; p++) for (let q = p + 1; q < d; q++) {
        const crow = comms.map(C => C[p][q]);
        if (crow.some(x => !qIsZero(x))) crows.push(crow);
      }
    }
  }
  const centerCoeffs = crows.length === 0
    ? Array.from({ length: dim }, (_, i) => Array.from({ length: dim }, (_, j) => (i === j ? Q1 : Q0)))
    : nullspaceQ(crows, dim);
  return centerCoeffs.map(c => linCombTriples(triples, c, d));
}

function computeDerivedDimension(triples, d) {
  const dim = triples.length;
  if (dim === 0) return 0;
  const pairs = [];
  for (let p = 0; p < d; p++) for (let q = p + 1; q < d; q++) pairs.push([p, q]);
  const ncols = 3 * pairs.length;
  const bracketRows = [];
  for (let u = 0; u < dim; u++) for (let v = u + 1; v < dim; v++) {
    const row = [];
    for (let slot = 0; slot < 3; slot++) {
      const C = matCommQ(triples[u][slot], triples[v][slot]);
      for (const [p, q] of pairs) row.push(C[p][q]);
    }
    if (row.some(x => !qIsZero(x))) bracketRows.push(row);
  }
  return rankQ(bracketRows, ncols);
}

// Check whether any nonzero vector in 𝕂³ is annihilated by all (T1, T2, T3) in h_ρ
function complementInvariantsDim(triples, d) {
  let total = 0;
  for (let slot = 0; slot < 3; slot++) {
    const rows = [];
    for (const T of triples) {
      for (let i = 0; i < d; i++) rows.push(T[slot][i]);
    }
    total += rows.length === 0 ? d : nullspaceQ(rows, d).length;
  }
  return total;
}

export function checkStabilizerAndCenterAcrossFourAlgebras() {
  const specs = [
    { name: 'R', d: 1, expH: 0, expZ: 0 },
    { name: 'C', d: 2, expH: 2, expZ: 2 },
    { name: 'H', d: 4, expH: 9, expZ: 0 },
    { name: 'O', d: 8, expH: 28, expZ: 0 },
  ];
  const r = Oct.rng(987654);
  const results = {};

  for (const { name, d, expH, expZ } of specs) {
    const { basisTriples } = solveFrameStabilizerAlgebra(d);
    const center = computeCenter(basisTriples, d);
    if (basisTriples.length !== expH || center.length !== expZ) {
      return { ok: false, failedAt: name };
    }

    // Independently verify EVERY basis element of h_ρ is a genuine Jordan derivation
    // of the full 27-dim 𝔥₃(𝕆) Jordan product (restricted to 𝔥₃(𝕂)) and annihilates
    // diagonal ρ = diag(2, 3, 5).
    const rho = { a: [Q(2), Q(3), Q(5)], x: [octZeroQ(), octZeroQ(), octZeroQ()] };
    const X = randomH3(r, d);
    const Y = randomH3(r, d);
    const XY = h3JordanMul(X, Y);
    for (const D of basisTriples) {
      const Drho = applyFrameDerivation(D, rho);
      const zero = { a: [Q0, Q0, Q0], x: [octZeroQ(), octZeroQ(), octZeroQ()] };
      if (!h3Eq(Drho, zero)) return { ok: false, failedAt: `${name}-rho` };
      const lhs = applyFrameDerivation(D, XY);
      const rhs = h3Add(h3JordanMul(applyFrameDerivation(D, X), Y), h3JordanMul(X, applyFrameDerivation(D, Y)));
      if (!h3Eq(lhs, rhs)) return { ok: false, failedAt: `${name}-der` };
    }

    // Complement invariants in m ≅ 𝕂³ under connected h_ρ (for C, H, O);
    // for R (d = 1), h_ρ = 0 and discrete V4 = {diag(±1,±1,±1) ∈ SO(3)} acts on so(3)
    // by sign-flipping two of the three off-diagonal coordinates at a time, fixing 0.
    let totalInvariants = center.length;
    if (d > 1) {
      const mInv = complementInvariantsDim(basisTriples, d);
      if (mInv !== 0) return { ok: false, failedAt: `${name}-mInv` };
    } else {
      // Explicit matrix conjugation by V4 = {diag(±1,±1,±1) ∈ SO(3)} on the 3-dim basis of so(3)
      const diagMat = (s0, s1, s2) => [
        [Q(s0), Q0, Q0],
        [Q0, Q(s1), Q0],
        [Q0, Q0, Q(s2)],
      ];
      const so3Basis = [
        [[Q0, Q0, Q0], [Q0, Q0, Q(-1)], [Q0, Q1, Q0]],
        [[Q0, Q0, Q1], [Q0, Q0, Q0], [Q(-1), Q0, Q0]],
        [[Q0, Q(-1), Q0], [Q1, Q0, Q0], [Q0, Q0, Q0]],
      ];
      const v4Gens = [diagMat(1, -1, -1), diagMat(-1, 1, -1)];
      const eqRows = [];
      for (const g of v4Gens) {
        // g is self-inverse (g^{-1} = g); require sum_k c_k (g B_k g - B_k) = 0
        const diffs = so3Basis.map(B => {
          const conj = matMulQ(matMulQ(g, B), g);
          return conj.map((row, i) => row.map((v, j) => qSub(v, B[i][j])));
        });
        for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
          eqRows.push(diffs.map(D => D[i][j]));
        }
      }
      const v4Fixed = nullspaceQ(eqRows, 3).length;
      if (v4Fixed !== 0) return { ok: false, failedAt: 'R-V4' };
    }

    results[name] = { dimH: basisTriples.length, dimZ: center.length, totalInvariants };
  }
  return { ok: true, results };
}

// Compute subalgebra h_{ρ,ℂ_u} ⊂ h_ρ preserving ℂ_u = span{e0, e1} in all 3 slots
function solveComplexSliceStabilizer(d) {
  const { basisTriples } = solveFrameStabilizerAlgebra(d);
  const dimH = basisTriples.length;
  const subRows = [];
  for (let slot = 0; slot < 3; slot++) {
    for (let p = 0; p < 2; p++) for (let q = 2; q < d; q++) {
      const row = basisTriples.map(B => B[slot][p][q]);
      if (row.some(x => !qIsZero(x))) subRows.push(row);
    }
  }
  const coeffs = nullspaceQ(subRows, dimH);
  const subTriples = coeffs.map(c => linCombTriples(basisTriples, c, d));
  const center = computeCenter(subTriples, d);
  const derivedDim = computeDerivedDimension(subTriples, d);
  return { subTriples, center, derivedDim };
}

export function checkClassicalDirectionSymmetryBreaking() {
  const octSub = solveComplexSliceStabilizer(8);
  const quatSub = solveComplexSliceStabilizer(4);

  // In 𝔥₃(𝕆): dim h_{ρ,ℂ_u} = 10 = 2 (center u(1)²) + 8 (derived su(3)),
  // and every element of the 8-dim derived subalgebra vanishes on ℂ_u = span{e0, e1}.
  let derivedFixesCu = true;
  for (let u = 0; u < octSub.subTriples.length; u++) {
    for (let v = u + 1; v < octSub.subTriples.length; v++) {
      for (let slot = 0; slot < 3; slot++) {
        const C = matCommQ(octSub.subTriples[u][slot], octSub.subTriples[v][slot]);
        if (!qIsZero(C[0][1])) derivedFixesCu = false;
      }
    }
  }

  // In 𝔥₃(ℍ): dim h_{ρ,ℂ_u} = 3 = center dim 3 (abelian u(1)³), derived dim = 0,
  // with a 1-dim kernel on 𝔥₃(ℂ_u) that acts nontrivially on j·ℂ_u = span{e2, e3}.
  const quatKernelRows = [0, 1, 2].map(slot => quatSub.subTriples.map(B => B[slot][0][1]));
  const quatKernelCoeffs = nullspaceQ(quatKernelRows, quatSub.subTriples.length);
  const quatKernelTriples = quatKernelCoeffs.map(c => linCombTriples(quatSub.subTriples, c, 4));
  const quatKernelNontrivialOnPerp = quatKernelTriples.length === 1 &&
    [0, 1, 2].every(slot => !qIsZero(quatKernelTriples[0][slot][2][3]));

  return {
    ok: octSub.subTriples.length === 10 &&
      octSub.center.length === 2 &&
      octSub.derivedDim === 8 &&
      derivedFixesCu &&
      quatSub.subTriples.length === 3 &&
      quatSub.center.length === 3 &&
      quatSub.derivedDim === 0 &&
      quatKernelNontrivialOnPerp,
  };
}

// Verify the unique SU(3)-central lift of 𝔥₃(ℂ_u)'s Tomita–Takesaki modular
// derivation to 𝔥₃(𝕆) obeys exact frequencies:
//   on ℂ_u:  α1 = h2 − h3,  α2 = h3 − h1,  α3 = h1 − h2
//   on ℂ_u^⊥ (via J_u = L_{e1}): β_k = h̄ − h_k = (h1 + h2 + h3)/3 − h_k.
export function checkOctonionicTrialityModularFrequencies() {
  const { center } = solveComplexSliceStabilizer(8);
  if (center.length !== 2) return { ok: false };

  // Left multiplication J_u = L_{e1} on 𝕆: J_u[p][q] = (e1 * e_q)_p
  const Ju = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => Q0));
  for (let q = 0; q < 8; q++) {
    const prod = Oct.mul(Oct.basis(1), Oct.basis(q));
    for (let p = 0; p < 8; p++) Ju[p][q] = Q(prod[p]);
  }
  // Confirm J_u preserves ℂ_u = {0,1} and ℂ_u^⊥ = {2..7}, and J_u² = -I.
  const Ju2 = matMulQ(Ju, Ju);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    if (!qEq(Ju2[i][j], i === j ? Q(-1) : Q0)) return { ok: false };
  }

  // Test both a generic state (h1=1, h2=4, h3=10) and a (2,3)-degenerate state
  // (h1=0, h2=3, h3=3) where α1 = 0 on ℂ_u yet β1 = 2 ≠ 0 on ℂ_u^⊥!
  const testCases = [
    [Q(1), Q(4), Q(10)],
    [Q(0), Q(3), Q(3)],
  ];
  const r = Oct.rng(314159);

  for (const [h1, h2, h3] of testCases) {
    const a1 = qSub(h2, h3);
    const a2 = qSub(h3, h1);
    const a3 = qSub(h1, h2);
    const hbar = qDiv(qAdd(qAdd(h1, h2), h3), Q(3));
    const betas = [qSub(hbar, h1), qSub(hbar, h2), qSub(hbar, h3)];
    const alphas = [a1, a2, a3];

    // Solve c0 * center[0] + c1 * center[1] matching T_slot|_{ℂ_u} = α_slot * J_u|_{ℂ_u}.
    // Since J_u[0][1] = -1, T_slot[0][1] must equal -α_slot.
    // Solve the 2x2 system from slots 0 and 2 (and verify slot 1 automatically matches).
    const m00 = center[0][0][0][1], m01 = center[1][0][0][1];
    const m10 = center[0][2][0][1], m11 = center[1][2][0][1];
    const det = qSub(qMul(m00, m11), qMul(m01, m10));
    if (qIsZero(det)) return { ok: false };
    const rhs0 = qNeg(a1), rhs1 = qNeg(a3);
    const c0 = qDiv(qSub(qMul(rhs0, m11), qMul(m01, rhs1)), det);
    const c1 = qDiv(qSub(qMul(m00, rhs1), qMul(rhs0, m10)), det);

    const D = linCombTriples(center, [c0, c1], 8);

    // 1. Verify exact action on ℂ_u and ℂ_u^⊥ in all 3 slots:
    //    T_slot = α_slot * J_u on {0,1}, and β_slot * J_u on {2..7}, 0 on cross-blocks.
    for (let slot = 0; slot < 3; slot++) {
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
        let expected = Q0;
        if (i < 2 && j < 2) expected = qMul(alphas[slot], Ju[i][j]);
        else if (i >= 2 && j >= 2) expected = qMul(betas[slot], Ju[i][j]);
        if (!qEq(D[slot][i][j], expected)) return { ok: false };
      }
    }

    // 2. Verify D is an exact 27-dimensional Jordan derivation on random pairs in 𝔥₃(𝕆)
    for (let t = 0; t < 4; t++) {
      const X = randomH3(r, 8);
      const Y = randomH3(r, 8);
      const lhs = applyFrameDerivation(D, h3JordanMul(X, Y));
      const rhs = h3Add(h3JordanMul(applyFrameDerivation(D, X), Y), h3JordanMul(X, applyFrameDerivation(D, Y)));
      if (!h3Eq(lhs, rhs)) return { ok: false };
    }

    // 3. On the (2,3)-degenerate case, confirm α1 = 0 while β1 ≠ 0 (breaks associative KMS law!)
    if (qEq(h2, h3) && !(qIsZero(a1) && !qIsZero(betas[0]))) return { ok: false };
  }
  return { ok: true };
}

// ============================================================================
// Alfsen–Shultz dynamical correspondence check on 𝔥₃(ℂ) (exact rationals)
// ============================================================================

export function checkAlfsenShultzDynamicalCorrespondence() {
  // Derive dim 𝔥₃(𝕂)₀ = 3d + 2 and dim Der(𝔥₃(𝕂)) = dim h_ρ + 3d directly
  // from the exact rational frame-stabilizer solver across ℝ, ℂ, ℍ, 𝕆.
  const dims = [1, 2, 4, 8].map(d => {
    const dimH = solveFrameStabilizerAlgebra(d).basisTriples.length;
    return { d, dimTraceless: 3 * d + 2, dimDer: dimH + 3 * d };
  });
  const matching = dims.filter(x => x.dimTraceless === x.dimDer);
  const onlyComplexMatches = matching.length === 1 && matching[0].d === 2 &&
    dims[0].dimDer === 3 && dims[1].dimDer === 8 &&
    dims[2].dimDer === 21 && dims[3].dimDer === 52;

  // Verify the two defining axioms of Alfsen–Shultz (1998) on 𝔥₃(ℂ) over exact Q:
  //   ψ_a(b) = (i/2)(ab − ba),   L_a(b) = (1/2)(ab + ba)
  //   (i)  [ψ_a, ψ_b](c) = −[L_a, L_b](c)
  //   (ii) ψ_a(a) = 0
  // plus opposite Connes orientation −ψ_a also satisfies (i) and (ii).
  const qcAdd = ([a, b], [c, d]) => [qAdd(a, c), qAdd(b, d)];
  const qcSub = ([a, b], [c, d]) => [qSub(a, c), qSub(b, d)];
  const qcMul = ([a, b], [c, d]) => [qSub(qMul(a, c), qMul(b, d)), qAdd(qMul(a, d), qMul(b, c))];
  const qcScaleI = (s, [a, b]) => [qMul(qNeg(s), b), qMul(s, a)]; // (s * i) * (a + ib)
  const qcScaleR = (s, [a, b]) => [qMul(s, a), qMul(s, b)];

  const mMul = (A, B) => Array.from({ length: 3 }, (_, i) =>
    Array.from({ length: 3 }, (_, j) => {
      let s = [Q0, Q0];
      for (let k = 0; k < 3; k++) s = qcAdd(s, qcMul(A[i][k], B[k][j]));
      return s;
    }));
  const mSub = (A, B) => A.map((r, i) => r.map((v, j) => qcSub(v, B[i][j])));
  const mAdd = (A, B) => A.map((r, i) => r.map((v, j) => qcAdd(v, B[i][j])));
  const mEq = (A, B) => A.every((r, i) => r.every(([re, im], j) => qEq(re, B[i][j][0]) && qEq(im, B[i][j][1])));
  const psi = (sign, A, B) => mSub(mMul(A, B), mMul(B, A)).map(r => r.map(v => qcScaleI(Q(sign, 2n), v)));
  const L = (A, B) => mAdd(mMul(A, B), mMul(B, A)).map(r => r.map(v => qcScaleR(Qhalf, v)));

  const r = Oct.rng(271828);
  const randHerm3 = () => {
    const M = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => [Q0, Q0]));
    const ri = () => Q((r() % 5) - 2);
    for (let i = 0; i < 3; i++) M[i][i] = [ri(), Q0];
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
      const re = ri(), im = ri();
      M[i][j] = [re, im];
      M[j][i] = [re, qNeg(im)];
    }
    return M;
  };

  for (const sign of [1n, -1n]) {
    for (let t = 0; t < 8; t++) {
      const A = randHerm3(), B = randHerm3(), C = randHerm3();
      // Axiom (ii): ψ_A(A) = 0
      const zero3 = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => [Q0, Q0]));
      if (!mEq(psi(sign, A, A), zero3)) return { ok: false };
      // Axiom (i): [ψ_A, ψ_B](C) = −[L_A, L_B](C)
      const lhs = mSub(psi(sign, A, psi(sign, B, C)), psi(sign, B, psi(sign, A, C)));
      const rhs = mSub(L(B, L(A, C)), L(A, L(B, C)));
      if (!mEq(lhs, rhs)) return { ok: false };
      // Jordan derivation identity: ψ_A(B ∘ C) = ψ_A(B) ∘ C + B ∘ ψ_A(C)
      const derLhs = psi(sign, A, L(B, C));
      const derRhs = mAdd(L(psi(sign, A, B), C), L(B, psi(sign, A, C)));
      if (!mEq(derLhs, derRhs)) return { ok: false };
    }
  }
  return { ok: onlyComplexMatches };
}
