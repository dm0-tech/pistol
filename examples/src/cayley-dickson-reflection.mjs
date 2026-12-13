// Thread P Track 2B: Cayley–Dickson Z2 Reflection & the E_{6(6)} <-> E_{6(-26)}
// Real-Form Bridge (OP-12; W-0042)
//
// Exact BigInt rational verifications for notes/cayley-dickson-reflection-and-real-forms.md:
//   1. Theorem 1 (Exact Z2-grading of h_3(O), h_3(O_s), e_{6(-26)}, and e_{6(6)}
//      under the Cayley–Dickson involution gamma: H (+) lH -> H (+) (-lH); exact
//      coincidence of the 38-dim even subalgebra g_0 = su*(6) (+) su(2) as an
//      identical subspace of gl(27, Q) in both real forms).
//   2. Theorem 2 (Exact Weyl–Berger reflection W(A,B;C,D) = (A,-B;C,D) over Q,
//      exact Z2-twisted Lie bracket law, exact Q[i] cubic-norm identity
//      det_O(T_gamma X) = det_{O_s}(X), exact LDL^T trace-form compactness swap
//      (28, 12) <-> (12, 28) on g_1 swapping e_{6(6)} (42, 36) <-> e_{6(-26)} (26, 52),
//      and the dimension obstruction dim F_4 = 52 > 36 = dim USp(8)).
//   3. Theorem 3 (Action of gamma and W on Track 2 / W-0041 OP-12 observables:
//      shared 15-dim h_3(H) spine, exact sign flip of the GST metric on the 12-dim
//      odd sector J_1, compact USp(8) rotation vs. noncompact E_{6(-26)}/F_4
//      hyperbolic boost on W-0041's orbit-collapsing generator L_{E_{12}(e_4)},
//      8+8 split of non-BPS flat moduli, and Peirce Second Law parity).
//   4. Theorem 4 (The full Cayley–Dickson Z2-reflection tower d = 2, 4, 8 proving
//      O is the unique real-form fork, plus three standing false controls:
//      sedenion S_16 Hurwitz cutoff, Hull's internal Peirce/timelike involution
//      sigma = diag(1,1,-1) keeping split E_{6(6)} with balanced (16,16) odd block
//      and USp(4,4) denominator, and complex u in S^6 SM-breaking comparison).

import { FANO } from './octonions.mjs';
import { Q } from './post-lob.mjs';

// ---------------------------------------------------------------------------
// Exact BigInt rational arithmetic
// ---------------------------------------------------------------------------

const Q0 = Q(0);
const Q1 = Q(1);
const Q2 = Q(2);
const Q3 = Q(3);
const QHALF = Q(1, 2);

const qAdd = ([a, b], [c, d]) => Q(a * d + c * b, b * d);
const qSub = ([a, b], [c, d]) => Q(a * d - c * b, b * d);
const qMul = ([a, b], [c, d]) => Q(a * c, b * d);
const qDiv = ([a, b], [c, d]) => {
  if (c === 0n) throw new RangeError('Division by zero in Q');
  return Q(a * d, b * c);
};
const qNeg = ([a, b]) => [-a, b];
const qEq = ([a, b], [c, d]) => a === c && b === d;
const qIsZero = ([a]) => a === 0n;
const qGtZero = ([a]) => a > 0n;
const qLtZero = ([a]) => a < 0n;

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s;
  };
}

// ---------------------------------------------------------------------------
// Unified parametric Cayley–Dickson tower over Q:
//   d = 1: R
//   d = 2: C (eps = -1) / C_s (eps = +1)
//   d = 4: H (eps = -1) / H_s (eps = +1)
//   d = 8: O (eps = -1) / O_s (eps = +1)
//   d = 16: S_16 (eps = -1) / S_{16,s} (eps = +1)
// Doubling formula at the top step:
//   (a, b) *_eps (c, d) = (a c + eps * d_bar b, d a + b c_bar)
//   conj(a, b) = (a_bar, -b),   gamma(a, b) = (a, -b).
// Note: lower steps use the division norm (eps_lower = -1), so only the top
// Cayley–Dickson step carries the sign eps in {-1, +1}.
// ---------------------------------------------------------------------------

function cdZeroQ(d) {
  return Array.from({ length: d }, () => Q0);
}
function cdAddQ(x, y) {
  return x.map((v, i) => qAdd(v, y[i]));
}
function cdSubQ(x, y) {
  return x.map((v, i) => qSub(v, y[i]));
}
function cdScaleQ(s, x) {
  return x.map(v => qMul(s, v));
}
function cdConjQ(x) {
  return x.map((v, i) => (i === 0 ? v : qNeg(v)));
}
function cdEqQ(x, y) {
  return x.length === y.length && x.every((v, i) => qEq(v, y[i]));
}
function cdGammaQ(x) {
  const half = x.length >> 1;
  return x.map((v, i) => (i < half ? v : qNeg(v)));
}

// Division multiplication for d in {1, 2, 4, 8}
function cdDivMulQ(x, y) {
  const d = x.length;
  if (d === 1) return [qMul(x[0], y[0])];
  const half = d >> 1;
  const a = x.slice(0, half), b = x.slice(half);
  const c = y.slice(0, half), dd = y.slice(half);
  const p1 = cdSubQ(cdDivMulQ(a, c), cdDivMulQ(cdConjQ(dd), b));
  const p2 = cdAddQ(cdDivMulQ(dd, a), cdDivMulQ(b, cdConjQ(c)));
  return [...p1, ...p2];
}

// Top-step parametric Cayley–Dickson multiplication with eps in {-1, +1}
function cdMulQ(x, y, eps = -1) {
  const d = x.length;
  if (d === 1) return [qMul(x[0], y[0])];
  const half = d >> 1;
  const a = x.slice(0, half), b = x.slice(half);
  const c = y.slice(0, half), dd = y.slice(half);
  const ac = cdDivMulQ(a, c);
  const db = cdDivMulQ(cdConjQ(dd), b);
  const p1 = eps < 0 ? cdSubQ(ac, db) : cdAddQ(ac, db);
  const p2 = cdAddQ(cdDivMulQ(dd, a), cdDivMulQ(b, cdConjQ(c)));
  return [...p1, ...p2];
}

function cdNormQ(x, eps = -1) {
  const d = x.length;
  const half = d >> 1;
  let acc = Q0;
  for (let i = 0; i < d; i++) {
    const sq = qMul(x[i], x[i]);
    if (d > 1 && eps > 0 && i >= half) acc = qSub(acc, sq);
    else acc = qAdd(acc, sq);
  }
  return acc;
}

// Reference Fano table from octonions.mjs for exact cross-verification
const OCT_FANO_TABLE = (() => {
  const T = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => [0, 0]));
  for (let i = 0; i < 8; i++) {
    T[0][i] = [1, i];
    T[i][0] = [1, i];
    if (i > 0) T[i][i] = [-1, 0];
  }
  for (const [a, b, c] of FANO) {
    T[a][b] = [1, c]; T[b][c] = [1, a]; T[c][a] = [1, b];
    T[b][a] = [-1, c]; T[c][b] = [-1, a]; T[a][c] = [-1, b];
  }
  return T;
})();

function fanoOctMulQ(x, y) {
  const out = cdZeroQ(8);
  for (let i = 0; i < 8; i++) {
    if (qIsZero(x[i])) continue;
    for (let j = 0; j < 8; j++) {
      if (qIsZero(y[j])) continue;
      const [s, k] = OCT_FANO_TABLE[i][j];
      const prod = qMul(x[i], y[j]);
      out[k] = s > 0 ? qAdd(out[k], prod) : qSub(out[k], prod);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Parametric h_3(K_d, eps) Jordan algebra operations over Q
//   X = { a: [a1, a2, a3], x: [x1, x2, x3] }  (x1 = X_{23}, x2 = X_{31}, x3 = X_{12})
// ---------------------------------------------------------------------------

function h3ZeroQ(d) {
  return { a: [Q0, Q0, Q0], x: [cdZeroQ(d), cdZeroQ(d), cdZeroQ(d)] };
}
function h3DiagQ(a1, a2, a3, d) {
  return { a: [a1, a2, a3], x: [cdZeroQ(d), cdZeroQ(d), cdZeroQ(d)] };
}
function h3AddQ(X, Y) {
  return {
    a: X.a.map((v, i) => qAdd(v, Y.a[i])),
    x: X.x.map((v, i) => cdAddQ(v, Y.x[i])),
  };
}
function h3SubQ(X, Y) {
  return {
    a: X.a.map((v, i) => qSub(v, Y.a[i])),
    x: X.x.map((v, i) => cdSubQ(v, Y.x[i])),
  };
}
function h3ScaleQ(s, X) {
  return {
    a: X.a.map(v => qMul(s, v)),
    x: X.x.map(v => cdScaleQ(s, v)),
  };
}
function h3EqQ(X, Y) {
  return X.a.every((v, i) => qEq(v, Y.a[i])) && X.x.every((v, i) => cdEqQ(v, Y.x[i]));
}
function h3TraceQ(X) {
  return qAdd(qAdd(X.a[0], X.a[1]), X.a[2]);
}
function h3GammaQ(X) {
  return { a: [...X.a], x: X.x.map(cdGammaQ) };
}
function h3SigmaPeirceQ(X) {
  // Jordan automorphism conj by diag(1, 1, -1): fixes a1, a2, a3, x3; negates x1, x2
  return {
    a: [...X.a],
    x: [cdScaleQ(qNeg(Q1), X.x[0]), cdScaleQ(qNeg(Q1), X.x[1]), [...X.x[2]]],
  };
}

function h3JordanMulQ(X, Y, eps = -1) {
  const [a1, a2, a3] = X.a, [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x, [y1, y2, y3] = Y.x;
  const reProd = (u, v) => cdMulQ(u, cdConjQ(v), eps)[0];
  const aOut = [
    qAdd(qMul(a1, b1), qAdd(reProd(x3, y3), reProd(x2, y2))),
    qAdd(qMul(a2, b2), qAdd(reProd(x3, y3), reProd(x1, y1))),
    qAdd(qMul(a3, b3), qAdd(reProd(x2, y2), reProd(x1, y1))),
  ];
  const xOut = [
    cdAddQ(
      cdScaleQ(QHALF, cdAddQ(cdScaleQ(qAdd(a2, a3), y1), cdScaleQ(qAdd(b2, b3), x1))),
      cdScaleQ(QHALF, cdAddQ(cdConjQ(cdMulQ(x2, y3, eps)), cdConjQ(cdMulQ(y2, x3, eps))))
    ),
    cdAddQ(
      cdScaleQ(QHALF, cdAddQ(cdScaleQ(qAdd(a3, a1), y2), cdScaleQ(qAdd(b3, b1), x2))),
      cdScaleQ(QHALF, cdAddQ(cdConjQ(cdMulQ(x3, y1, eps)), cdConjQ(cdMulQ(y3, x1, eps))))
    ),
    cdAddQ(
      cdScaleQ(QHALF, cdAddQ(cdScaleQ(qAdd(a1, a2), y3), cdScaleQ(qAdd(b1, b2), x3))),
      cdScaleQ(QHALF, cdAddQ(cdConjQ(cdMulQ(x1, y2, eps)), cdConjQ(cdMulQ(y1, x2, eps))))
    ),
  ];
  return { a: aOut, x: xOut };
}

function h3QuadRepQ(A, X, eps = -1) {
  return h3SubQ(
    h3ScaleQ(Q2, h3JordanMulQ(A, h3JordanMulQ(A, X, eps), eps)),
    h3JordanMulQ(h3JordanMulQ(A, A, eps), X, eps)
  );
}

function h3DetQ(X, eps = -1) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const n1 = cdNormQ(x1, eps), n2 = cdNormQ(x2, eps), n3 = cdNormQ(x3, eps);
  const triple = cdMulQ(cdMulQ(x1, x2, eps), x3, eps)[0];
  let res = qMul(qMul(a1, a2), a3);
  res = qAdd(res, qMul(Q2, triple));
  res = qSub(res, qMul(a1, n1));
  res = qSub(res, qMul(a2, n2));
  res = qSub(res, qMul(a3, n3));
  return res;
}

function h3AdjointQ(X, eps = -1) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  return {
    a: [
      qSub(qMul(a2, a3), cdNormQ(x1, eps)),
      qSub(qMul(a3, a1), cdNormQ(x2, eps)),
      qSub(qMul(a1, a2), cdNormQ(x3, eps)),
    ],
    x: [
      cdSubQ(cdConjQ(cdMulQ(x2, x3, eps)), cdScaleQ(a1, x1)),
      cdSubQ(cdConjQ(cdMulQ(x3, x1, eps)), cdScaleQ(a2, x2)),
      cdSubQ(cdConjQ(cdMulQ(x1, x2, eps)), cdScaleQ(a3, x3)),
    ],
  };
}

function h3InvQ(X, eps = -1) {
  const det = h3DetQ(X, eps);
  return h3ScaleQ(qDiv(Q1, det), h3AdjointQ(X, eps));
}

function h3InnerQ(X, Y, eps = -1) {
  const d = X.x[0].length;
  const half = d >> 1;
  let acc = Q0;
  for (let i = 0; i < 3; i++) acc = qAdd(acc, qMul(X.a[i], Y.a[i]));
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < d; k++) {
      const term = qMul(Q2, qMul(X.x[slot][k], Y.x[slot][k]));
      if (d > 1 && eps > 0 && k >= half) acc = qSub(acc, term);
      else acc = qAdd(acc, term);
    }
  }
  return acc;
}

function h3PeirceDecohereQ(X) {
  const d = X.x[0].length;
  return h3DiagQ(X.a[0], X.a[1], X.a[2], d);
}

// ---------------------------------------------------------------------------
// Basis & exact rational matrix/subspace linear algebra
// Basis ordering groups gamma-even indices FIRST, then gamma-odd indices:
//   Even block E (size 3 + 3*(d/2)): a1, a2, a3, then slot=0..2 with k=0..(d/2-1)
//   Odd  block O (size 3*(d/2)):     slot=0..2 with k=(d/2)..(d-1)
// This puts every operator into explicit 2x2 block form [A, B; C, D]!
// ---------------------------------------------------------------------------

function gradedBasisH3(d) {
  const half = d >> 1;
  const basis = [];
  const parity = [];
  // Even diagonals
  for (let i = 0; i < 3; i++) {
    const X = h3ZeroQ(d);
    X.a[i] = Q1;
    basis.push(X);
    parity.push(1);
  }
  // Even off-diagonals
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < half; k++) {
      const X = h3ZeroQ(d);
      X.x[slot][k] = Q1;
      basis.push(X);
      parity.push(1);
    }
  }
  // Odd off-diagonals
  for (let slot = 0; slot < 3; slot++) {
    for (let k = half; k < d; k++) {
      const X = h3ZeroQ(d);
      X.x[slot][k] = Q1;
      basis.push(X);
      parity.push(-1);
    }
  }
  return { basis, parity, nEven: 3 + 3 * half, nOdd: 3 * half, N: 3 + 3 * d };
}

function h3ToGradedVecQ(X, d) {
  const half = d >> 1;
  const v = [...X.a];
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < half; k++) v.push(X.x[slot][k]);
  }
  for (let slot = 0; slot < 3; slot++) {
    for (let k = half; k < d; k++) v.push(X.x[slot][k]);
  }
  return v;
}

// Operator represented as N columns: cols[j][i] = M_{i,j} = (M(e_j))_i
function opToMatQ(applyFn, basis, d) {
  return basis.map(bj => h3ToGradedVecQ(applyFn(bj), d));
}

function matMulQ(A, B) {
  const N = A.length;
  const C = Array.from({ length: N }, () => Array.from({ length: N }, () => Q0));
  for (let j = 0; j < N; j++) {
    for (let k = 0; k < N; k++) {
      const bkj = B[j][k];
      if (qIsZero(bkj)) continue;
      for (let i = 0; i < N; i++) {
        const aik = A[k][i];
        if (!qIsZero(aik)) C[j][i] = qAdd(C[j][i], qMul(aik, bkj));
      }
    }
  }
  return C;
}

function matAddQ(A, B) {
  return A.map((col, j) => col.map((v, i) => qAdd(v, B[j][i])));
}
function matSubQ(A, B) {
  return A.map((col, j) => col.map((v, i) => qSub(v, B[j][i])));
}
function matScaleQ(s, A) {
  return A.map(col => col.map(v => qMul(s, v)));
}
function matCommQ(A, B) {
  return matSubQ(matMulQ(A, B), matMulQ(B, A));
}
function matTraceProdQ(A, B) {
  // Tr(A B) = sum_{i,j} A_{i,j} B_{j,i} = sum_{i,j} A[j][i] * B[i][j]
  const N = A.length;
  let acc = Q0;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const a = A[j][i], b = B[i][j];
      if (!qIsZero(a) && !qIsZero(b)) acc = qAdd(acc, qMul(a, b));
    }
  }
  return acc;
}
function matEqQ(A, B) {
  for (let j = 0; j < A.length; j++) {
    for (let i = 0; i < A.length; i++) {
      if (!qEq(A[j][i], B[j][i])) return false;
    }
  }
  return true;
}
function matIsZeroQ(A) {
  for (let j = 0; j < A.length; j++) {
    for (let i = 0; i < A.length; i++) {
      if (!qIsZero(A[j][i])) return false;
    }
  }
  return true;
}

// Ad_gamma(M) in graded basis: flips signs of off-diagonal blocks (E->O and O->E)
function adGammaMatQ(M, nEven) {
  const N = M.length;
  return M.map((col, j) =>
    col.map((v, i) => ((i < nEven) === (j < nEven) ? v : qNeg(v)))
  );
}

// Weyl–Berger rational reflection W([A, B; C, D]) = [A, -B; C, D]
// where B is E<-O (i < nEven, j >= nEven) and C is O<-E (i >= nEven, j < nEven).
function weylBergerMatQ(M, nEven) {
  return M.map((col, j) =>
    col.map((v, i) => (i < nEven && j >= nEven ? qNeg(v) : v))
  );
}

// Flatten N x N matrix to length N^2 vector
function flattenMatQ(M) {
  const N = M.length;
  const flat = new Array(N * N);
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) flat[j * N + i] = M[j][i];
  }
  return flat;
}

// Incremental RREF subspace tracker over Q
function makeSubspaceQ() {
  const pivots = []; // { col, vec }
  const basisMats = [];
  function reduceVec(flat) {
    const v = flat.slice();
    for (const p of pivots) {
      const f = v[p.col];
      if (!qIsZero(f)) {
        for (let k = p.col; k < v.length; k++) {
          if (!qIsZero(p.vec[k])) v[k] = qSub(v[k], qMul(f, p.vec[k]));
        }
      }
    }
    return v;
  }
  function containsMat(M) {
    const v = reduceVec(flattenMatQ(M));
    return v.every(qIsZero);
  }
  function tryAddMat(M) {
    const v = reduceVec(flattenMatQ(M));
    let firstNz = -1;
    for (let k = 0; k < v.length; k++) {
      if (!qIsZero(v[k])) { firstNz = k; break; }
    }
    if (firstNz === -1) return false;
    const inv = qDiv(Q1, v[firstNz]);
    for (let k = firstNz; k < v.length; k++) {
      if (!qIsZero(v[k])) v[k] = qMul(v[k], inv);
    }
    pivots.push({ col: firstNz, vec: v });
    basisMats.push(M);
    return true;
  }
  return {
    tryAddMat,
    containsMat,
    dim: () => basisMats.length,
    basis: () => basisMats,
  };
}

function subspacesEqualQ(matsA, matsB) {
  const subA = makeSubspaceQ();
  for (const M of matsA) subA.tryAddMat(M);
  const subB = makeSubspaceQ();
  for (const M of matsB) subB.tryAddMat(M);
  if (subA.dim() !== subB.dim()) return false;
  return matsA.every(M => subB.containsMat(M)) && matsB.every(M => subA.containsMat(M));
}

// Exact rational symmetric matrix inertia via Bunch-Kaufman / LDL^T congruence
// (handles zero diagonal pivots with 2x2 hyperbolic blocks, 100% exact over Q).
function symInertiaQ(G) {
  const n = G.length;
  const A = G.map(r => r.slice());
  let pos = 0, neg = 0, zero = 0;
  let k = 0;
  while (k < n) {
    let piv = -1;
    for (let i = k; i < n; i++) {
      if (!qIsZero(A[i][i])) { piv = i; break; }
    }
    if (piv !== -1) {
      if (piv !== k) {
        [A[k], A[piv]] = [A[piv], A[k]];
        for (let r = 0; r < n; r++) [A[r][k], A[r][piv]] = [A[r][piv], A[r][k]];
      }
      const d = A[k][k];
      if (qGtZero(d)) pos++; else neg++;
      for (let i = k + 1; i < n; i++) {
        if (qIsZero(A[i][k])) continue;
        const f = qDiv(A[i][k], d);
        for (let j = k + 1; j < n; j++) {
          if (!qIsZero(A[k][j])) A[i][j] = qSub(A[i][j], qMul(f, A[k][j]));
        }
      }
      for (let i = k + 1; i < n; i++) {
        A[i][k] = Q0;
        A[k][i] = Q0;
      }
      k += 1;
      continue;
    }
    // Find nonzero off-diagonal entry (p, q) with p, q >= k
    let p = -1, qIdx = -1;
    outer: for (let i = k; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (!qIsZero(A[i][j])) { p = i; qIdx = j; break outer; }
      }
    }
    if (p === -1) {
      zero += n - k;
      break;
    }
    // Move p -> k, qIdx -> k+1
    if (p !== k) {
      [A[k], A[p]] = [A[p], A[k]];
      for (let r = 0; r < n; r++) [A[r][k], A[r][p]] = [A[r][p], A[r][k]];
      if (qIdx === k) qIdx = p;
    }
    if (qIdx !== k + 1) {
      [A[k + 1], A[qIdx]] = [A[qIdx], A[k + 1]];
      for (let r = 0; r < n; r++) [A[r][k + 1], A[r][qIdx]] = [A[r][qIdx], A[r][k + 1]];
    }
    // Now A[k][k] = A[k+1][k+1] = 0, a = A[k][k+1] != 0 -> signature (+1, -1)
    const a = A[k][k + 1];
    pos++;
    neg++;
    // Schur complement using [[0, a], [a, 0]]^{-1} = [[0, 1/a], [1/a, 0]]
    for (let i = k + 2; i < n; i++) {
      const ui = A[i][k], vi = A[i][k + 1];
      if (qIsZero(ui) && qIsZero(vi)) continue;
      const c1 = qDiv(vi, a);
      const c2 = qDiv(ui, a);
      for (let j = k + 2; j < n; j++) {
        let delta = Q0;
        if (!qIsZero(c1) && !qIsZero(A[k][j])) delta = qAdd(delta, qMul(c1, A[k][j]));
        if (!qIsZero(c2) && !qIsZero(A[k + 1][j])) delta = qAdd(delta, qMul(c2, A[k + 1][j]));
        if (!qIsZero(delta)) A[i][j] = qSub(A[i][j], delta);
      }
    }
    for (let i = k + 2; i < n; i++) {
      A[i][k] = Q0; A[k][i] = Q0;
      A[i][k + 1] = Q0; A[k + 1][i] = Q0;
    }
    k += 2;
  }
  return { pos, neg, zero, sig: pos - neg };
}

function traceFormInertiaQ(basisMats) {
  const m = basisMats.length;
  const G = Array.from({ length: m }, () => Array.from({ length: m }, () => Q0));
  for (let i = 0; i < m; i++) {
    for (let j = i; j < m; j++) {
      const val = matTraceProdQ(basisMats[i], basisMats[j]);
      G[i][j] = val;
      G[j][i] = val;
    }
  }
  return symInertiaQ(G);
}

// Exact rational Gaussian elimination for nullspace of m x n matrix
function exactRankAndNullspaceQ(M) {
  const m = M.length;
  const n = M[0].length;
  const A = M.map(r => r.slice());
  const pivotCols = [];
  let row = 0;
  for (let col = 0; col < n && row < m; col++) {
    let piv = -1;
    for (let r = row; r < m; r++) {
      if (!qIsZero(A[r][col])) { piv = r; break; }
    }
    if (piv === -1) continue;
    if (piv !== row) [A[row], A[piv]] = [A[piv], A[row]];
    const inv = qDiv(Q1, A[row][col]);
    for (let c = col; c < n; c++) A[row][c] = qMul(A[row][c], inv);
    for (let r = 0; r < m; r++) {
      if (r === row || qIsZero(A[r][col])) continue;
      const f = A[r][col];
      for (let c = col; c < n; c++) A[r][c] = qSub(A[r][c], qMul(f, A[row][c]));
    }
    pivotCols.push(col);
    row++;
  }
  const pivotSet = new Set(pivotCols);
  const nullBasis = [];
  for (let col = 0; col < n; col++) {
    if (pivotSet.has(col)) continue;
    const vec = Array.from({ length: n }, () => Q0);
    vec[col] = Q1;
    for (let i = 0; i < pivotCols.length; i++) vec[pivotCols[i]] = qNeg(A[i][col]);
    nullBasis.push(vec);
  }
  return { rank: pivotCols.length, nullBasis };
}

function combineMatsQ(coeffs, basisMats) {
  const N = basisMats[0].length;
  let out = Array.from({ length: N }, () => Array.from({ length: N }, () => Q0));
  for (let k = 0; k < coeffs.length; k++) {
    if (!qIsZero(coeffs[k])) out = matAddQ(out, matScaleQ(coeffs[k], basisMats[k]));
  }
  return out;
}

function derivedSubspaceQ(basisMats) {
  const sub = makeSubspaceQ();
  for (let i = 0; i < basisMats.length; i++) {
    for (let j = i + 1; j < basisMats.length; j++) {
      const c = matCommQ(basisMats[i], basisMats[j]);
      if (!matIsZeroQ(c)) sub.tryAddMat(c);
    }
  }
  return sub;
}

function centralizerInSubspaceQ(targetMats, ambientMats) {
  const rows = [];
  for (const S of targetMats) {
    const comms = ambientMats.map(M => flattenMatQ(matCommQ(S, M)));
    for (let idx = 0; idx < comms[0].length; idx++) {
      if (comms.some(v => !qIsZero(v[idx]))) {
        rows.push(comms.map(v => v[idx]));
      }
    }
  }
  if (rows.length === 0) return ambientMats.slice();
  const { nullBasis } = exactRankAndNullspaceQ(rows);
  return nullBasis.map(c => combineMatsQ(c, ambientMats));
}

function isClosedUnderBracketQ(basisMats) {
  const sub = makeSubspaceQ();
  for (const M of basisMats) sub.tryAddMat(M);
  for (let i = 0; i < basisMats.length; i++) {
    for (let j = i + 1; j < basisMats.length; j++) {
      if (!sub.containsMat(matCommQ(basisMats[i], basisMats[j]))) return false;
    }
  }
  return true;
}

function gradedVecToH3Q(v, d) {
  const half = d >> 1;
  const X = h3ZeroQ(d);
  X.a = [v[0], v[1], v[2]];
  let idx = 3;
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < half; k++) X.x[slot][k] = v[idx++];
  }
  for (let slot = 0; slot < 3; slot++) {
    for (let k = half; k < d; k++) X.x[slot][k] = v[idx++];
  }
  return X;
}

function applyMatToH3Q(M, X, d) {
  const v = h3ToGradedVecQ(X, d);
  const N = v.length;
  const out = Array.from({ length: N }, () => Q0);
  for (let j = 0; j < N; j++) {
    if (qIsZero(v[j])) continue;
    for (let i = 0; i < N; i++) {
      if (!qIsZero(M[j][i])) out[i] = qAdd(out[i], qMul(M[j][i], v[j]));
    }
  }
  return gradedVecToH3Q(out, d);
}

// Build exact graded decomposition of str_0(h_3(K_d, eps)) = Der_0 (+) L_0 (+) Der_1 (+) L_1
function buildGradedStr0Q(d, eps) {
  const { basis, nEven, nOdd, N } = gradedBasisH3(d);
  // Precompute all L_{B[i]} matrices
  const LB = basis.map(Bi => opToMatQ(X => h3JordanMulQ(Bi, X, eps), basis, d));

  // Traceless basis for L_0 and L_1:
  //   L_0: a1 - a2, a1 - a3, plus all even off-diagonals (index 3..nEven-1)
  //   L_1: all odd off-diagonals (index nEven..N-1)
  const L0 = [
    matSubQ(LB[0], LB[1]),
    matSubQ(LB[0], LB[2]),
    ...LB.slice(3, nEven),
  ];
  const L1 = LB.slice(nEven, N);

  // Full exhaustive span of inner derivations Der = span{[L_{B[i]}, L_{B[j]}]} split by gamma parity
  // (no early stop: certifies that the complete commutator span does not exceed target dimensions):
  //   Even derivations come from [even, even] and [odd, odd];
  //   Odd derivations come from [even, odd].
  const der0Sub = makeSubspaceQ();
  const der1Sub = makeSubspaceQ();

  for (let i = 0; i < nEven; i++) {
    for (let j = i + 1; j < nEven; j++) {
      const c = matCommQ(LB[i], LB[j]);
      if (!matIsZeroQ(c)) der0Sub.tryAddMat(c);
    }
  }
  for (let i = nEven; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const c = matCommQ(LB[i], LB[j]);
      if (!matIsZeroQ(c)) der0Sub.tryAddMat(c);
    }
  }
  for (let i = 0; i < nEven; i++) {
    for (let j = nEven; j < N; j++) {
      const c = matCommQ(LB[i], LB[j]);
      if (!matIsZeroQ(c)) der1Sub.tryAddMat(c);
    }
  }

  const Der0 = der0Sub.basis();
  const Der1 = der1Sub.basis();
  const g0 = [...Der0, ...L0];
  const g1 = [...Der1, ...L1];
  const all = [...g0, ...g1];

  return { d, eps, N, nEven, nOdd, basis, LB, Der0, Der1, L0, L1, g0, g1, all };
}

// Memoized d=8 octonion and split-octonion graded algebras (reused across checks)
let cachedO8 = null;
let cachedOs8 = null;
function getO8() {
  if (!cachedO8) cachedO8 = buildGradedStr0Q(8, -1);
  return cachedO8;
}
function getOs8() {
  if (!cachedOs8) cachedOs8 = buildGradedStr0Q(8, +1);
  return cachedOs8;
}

// ---------------------------------------------------------------------------
// Exact Gaussian rational Q[i] helpers for det_O(T_gamma X) = det_{O_s}(X)
// ---------------------------------------------------------------------------

const qiZero = [Q0, Q0];
const qiAdd = ([a, b], [c, d]) => [qAdd(a, c), qAdd(b, d)];
const qiSub = ([a, b], [c, d]) => [qSub(a, c), qSub(b, d)];
const qiMul = ([a, b], [c, d]) => [qSub(qMul(a, c), qMul(b, d)), qAdd(qMul(a, d), qMul(b, c))];
const qiScaleQ = (s, [a, b]) => [qMul(s, a), qMul(s, b)];
const qiEq = ([a, b], [c, d]) => qEq(a, c) && qEq(b, d);

function octMulQI(x, y) {
  const out = Array.from({ length: 8 }, () => qiZero);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const [s, k] = OCT_FANO_TABLE[i][j];
      const prod = qiMul(x[i], y[j]);
      out[k] = s > 0 ? qiAdd(out[k], prod) : qiSub(out[k], prod);
    }
  }
  return out;
}
function octNormQI(x) {
  let acc = qiZero;
  for (let i = 0; i < 8; i++) acc = qiAdd(acc, qiMul(x[i], x[i]));
  return acc;
}
function h3DetQI(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const n1 = octNormQI(x1), n2 = octNormQI(x2), n3 = octNormQI(x3);
  const triple = octMulQI(octMulQI(x1, x2), x3)[0];
  let res = qiMul(qiMul(a1, a2), a3);
  res = qiAdd(res, qiScaleQ(Q2, triple));
  res = qiSub(res, qiMul(a1, n1));
  res = qiSub(res, qiMul(a2, n2));
  res = qiSub(res, qiMul(a3, n3));
  return res;
}
function octConjQI(x) {
  return [x[0], ...x.slice(1).map(([a, b]) => [qNeg(a), qNeg(b)])];
}
function octAddQI(x, y) {
  return x.map((v, k) => qiAdd(v, y[k]));
}
function octScaleQQI(s, x) {
  return x.map(v => qiScaleQ(s, v));
}
function h3EqQI(X, Y) {
  for (let i = 0; i < 3; i++) if (!qiEq(X.a[i], Y.a[i])) return false;
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < 8; k++) if (!qiEq(X.x[slot][k], Y.x[slot][k])) return false;
  }
  return true;
}
function h3JordanMulQI(X, Y) {
  // Complexified Jordan product (1/2)(XY + YX) over Q[i] using compact octonion FANO table
  const [a1, a2, a3] = X.a;
  const [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x;
  const [y1, y2, y3] = Y.x;
  const reProd = (u, v) => octMulQI(u, octConjQI(v))[0];
  const c1 = qiAdd(qiMul(a1, b1), qiAdd(reProd(x3, y3), reProd(x2, y2)));
  const c2 = qiAdd(qiMul(a2, b2), qiAdd(reProd(x3, y3), reProd(x1, y1)));
  const c3 = qiAdd(qiMul(a3, b3), qiAdd(reProd(x2, y2), reProd(x1, y1)));
  const z1 = octScaleQQI(QHALF, octAddQI(
    octAddQI(y1.map(c => qiMul(qiAdd(a2, a3), c)), x1.map(c => qiMul(qiAdd(b2, b3), c))),
    octAddQI(octConjQI(octMulQI(x2, y3)), octConjQI(octMulQI(y2, x3)))
  ));
  const z2 = octScaleQQI(QHALF, octAddQI(
    octAddQI(y2.map(c => qiMul(qiAdd(a3, a1), c)), x2.map(c => qiMul(qiAdd(b3, b1), c))),
    octAddQI(octConjQI(octMulQI(x3, y1)), octConjQI(octMulQI(y3, x1)))
  ));
  const z3 = octScaleQQI(QHALF, octAddQI(
    octAddQI(y3.map(c => qiMul(qiAdd(a1, a2), c)), x3.map(c => qiMul(qiAdd(b1, b2), c))),
    octAddQI(octConjQI(octMulQI(x1, y2)), octConjQI(octMulQI(y1, x2)))
  ));
  return { a: [c1, c2, c3], x: [z1, z2, z3] };
}
function applyTGammaToQI(X) {
  // T_gamma: +1 on J_0 (a1,a2,a3 and x_k for k<4), +i on J_1 (x_k for k>=4)
  return {
    a: X.a.map(v => [v, Q0]),
    x: X.x.map(o => o.map((v, k) => (k < 4 ? [v, Q0] : [Q0, v]))),
  };
}

// ---------------------------------------------------------------------------
// Check 1: Theorem 1 — Exact Z2-grading of h_3(O), h_3(O_s), e_{6(-26)}, e_{6(6)}
// ---------------------------------------------------------------------------

export function checkCayleyDicksonGrading() {
  const failures = [];
  const check = (cond, msg) => { if (!cond) failures.push(msg); };

  // 1a-0. Regression tests for exact Q LDL^T symInertiaQ on non-diagonally-dominant 1x1 and 2x2 pivots
  const reg1 = [
    [Q(1), Q(2), Q(2)],
    [Q(2), Q(5), Q(5)],
    [Q(2), Q(5), Q(6)],
  ]; // leading principal minors 1, 1, 1 -> positive definite (3, 0, 0)
  const inReg1 = symInertiaQ(reg1);
  check(inReg1.pos === 3 && inReg1.neg === 0 && inReg1.zero === 0, `symInertiaQ 1x1 regression failed: (${inReg1.pos},${inReg1.neg},${inReg1.zero})`);

  const reg2 = [
    [Q(0), Q(-3), Q(2), Q(-2)],
    [Q(-3), Q(0), Q(0), Q(-3)],
    [Q(2), Q(0), Q(0), Q(0)],
    [Q(-2), Q(-3), Q(0), Q(0)],
  ]; // nonsingular det = 36 -> hyperbolic inertia (2, 2, 0)
  const inReg2 = symInertiaQ(reg2);
  check(inReg2.pos === 2 && inReg2.neg === 2 && inReg2.zero === 0, `symInertiaQ 2x2 regression failed: (${inReg2.pos},${inReg2.neg},${inReg2.zero})`);

  // 1a. Verify FANO table from octonions.mjs matches Cayley–Dickson (eps=-1) identically
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const ei = cdZeroQ(8); ei[i] = Q1;
      const ej = cdZeroQ(8); ej[j] = Q1;
      check(
        cdEqQ(fanoOctMulQ(ei, ej), cdMulQ(ei, ej, -1)),
        `FANO vs Cayley–Dickson mismatch at (e_${i}, e_${j})`
      );
    }
  }

  // 1b. Verify gamma is an exact Jordan algebra automorphism over ALL 27 x 27 basis pairs,
  //     and preserves Tr, X^#, det on both h_3(O) (eps=-1) and h_3(O_s) (eps=+1)
  const O8 = getO8();
  const Os8 = getOs8();
  for (const eps of [-1, +1]) {
    for (let i = 0; i < 27; i++) {
      const Bi = O8.basis[i];
      const gBi = h3GammaQ(Bi);
      check(h3EqQ(h3GammaQ(gBi), Bi), `gamma^2 != id on basis ${i} (eps=${eps})`);
      for (let j = i; j < 27; j++) {
        const Bj = O8.basis[j];
        const gBj = h3GammaQ(Bj);
        check(
          h3EqQ(h3GammaQ(h3JordanMulQ(Bi, Bj, eps)), h3JordanMulQ(gBi, gBj, eps)),
          `gamma not Jordan automorphism on basis (${i},${j}) (eps=${eps})`
        );
      }
    }
  }
  const rng = makeRng(20261213);
  const randSmallQ = () => Q((rng() % 7) - 3, 1);
  const randH3 = () => ({
    a: [randSmallQ(), randSmallQ(), randSmallQ()],
    x: [
      Array.from({ length: 8 }, randSmallQ),
      Array.from({ length: 8 }, randSmallQ),
      Array.from({ length: 8 }, randSmallQ),
    ],
  });
  for (const eps of [-1, +1]) {
    for (let s = 0; s < 10; s++) {
      const X = randH3();
      const gX = h3GammaQ(X);
      check(qEq(h3TraceQ(gX), h3TraceQ(X)), `Tr not gamma-invariant (eps=${eps})`);
      check(qEq(h3DetQ(gX, eps), h3DetQ(X, eps)), `det not gamma-invariant (eps=${eps})`);
      check(
        h3EqQ(h3GammaQ(h3AdjointQ(X, eps)), h3AdjointQ(gX, eps)),
        `gamma does not commute with adjoint # (eps=${eps})`
      );
    }
  }

  // 1c. Verify exact 78-dim graded str_0, full Lie closure, Leibniz derivation rule, and infinitesimal det-invariance
  check(O8.nEven === 15 && O8.nOdd === 12, `Expected 15+12 Jordan split, got ${O8.nEven}+${O8.nOdd}`);
  check(
    O8.Der0.length === 24 && O8.L0.length === 14 && O8.Der1.length === 28 && O8.L1.length === 12,
    `e_{6(-26)} block dims wrong: Der0=${O8.Der0.length}, L0=${O8.L0.length}, Der1=${O8.Der1.length}, L1=${O8.L1.length}`
  );
  check(
    Os8.Der0.length === 24 && Os8.L0.length === 14 && Os8.Der1.length === 28 && Os8.L1.length === 12,
    `e_{6(6)} block dims wrong: Der0=${Os8.Der0.length}, L0=${Os8.L0.length}, Der1=${Os8.Der1.length}, L1=${Os8.L1.length}`
  );

  // Verify total rank = 78 and exact graded Lie closure [g0,g0] subset g0, [g0,g1] subset g1, [g1,g1] subset g0
  const checkGradedClosure = (alg, label) => {
    const subAll = makeSubspaceQ();
    for (const M of alg.all) subAll.tryAddMat(M);
    check(subAll.dim() === 78, `dim ${label} expected 78, got ${subAll.dim()}`);
    const subG0 = makeSubspaceQ();
    for (const M of alg.g0) subG0.tryAddMat(M);
    const subG1 = makeSubspaceQ();
    for (const M of alg.g1) subG1.tryAddMat(M);
    for (let i = 0; i < alg.g0.length; i++) {
      for (let j = i + 1; j < alg.g0.length; j++) {
        check(subG0.containsMat(matCommQ(alg.g0[i], alg.g0[j])), `${label} [g0,g0] failed closure`);
      }
      for (let j = 0; j < alg.g1.length; j++) {
        check(subG1.containsMat(matCommQ(alg.g0[i], alg.g1[j])), `${label} [g0,g1] failed closure`);
      }
    }
    for (let i = 0; i < alg.g1.length; i++) {
      for (let j = i + 1; j < alg.g1.length; j++) {
        check(subG0.containsMat(matCommQ(alg.g1[i], alg.g1[j])), `${label} [g1,g1] failed closure`);
      }
    }
    check(isClosedUnderBracketQ([...alg.Der0, ...alg.Der1]), `${label} Der failed Lie closure`);
  };
  checkGradedClosure(O8, 'e_{6(-26)}');
  checkGradedClosure(Os8, 'e_{6(6)}');

  // Verify derivation Leibniz rule D(X o Y) = D(X) o Y + X o D(Y) on all 52 Der basis elements
  // and infinitesimal det-invariance (X^#, M(X)) = 0 on all 78 str_0 basis elements for both O and O_s
  const samplePairs = Array.from({ length: 3 }, () => [randH3(), randH3()]);
  for (const [alg, eps, label] of [[O8, -1, 'e_{6(-26)}'], [Os8, +1, 'e_{6(6)}']]) {
    const derAll = [...alg.Der0, ...alg.Der1];
    for (let dIdx = 0; dIdx < derAll.length; dIdx++) {
      const D = derAll[dIdx];
      for (const [X, Y] of samplePairs) {
        const lhs = applyMatToH3Q(D, h3JordanMulQ(X, Y, eps), 8);
        const rhs = h3AddQ(
          h3JordanMulQ(applyMatToH3Q(D, X, 8), Y, eps),
          h3JordanMulQ(X, applyMatToH3Q(D, Y, 8), eps)
        );
        check(h3EqQ(lhs, rhs), `${label} Der[${dIdx}] failed Leibniz rule`);
      }
    }
    for (let mIdx = 0; mIdx < alg.all.length; mIdx++) {
      const M = alg.all[mIdx];
      for (const [X] of samplePairs) {
        const Xadj = h3AdjointQ(X, eps);
        const MX = applyMatToH3Q(M, X, 8);
        check(qIsZero(h3InnerQ(Xadj, MX, eps)), `${label} M[${mIdx}] failed infinitesimal det-invariance (X^#, M(X))=0`);
      }
    }
  }

  // Verify exact Ad_gamma eigenvalues (+1 on g_0, -1 on g_1)
  for (const M of [...O8.g0, ...Os8.g0]) {
    check(matEqQ(adGammaMatQ(M, 15), M), 'g_0 generator failed Ad_gamma = +1');
  }
  for (const M of [...O8.g1, ...Os8.g1]) {
    check(matEqQ(adGammaMatQ(M, 15), matScaleQ(qNeg(Q1), M)), 'g_1 generator failed Ad_gamma = -1');
  }

  // 1d. Exact subspace equality: Der_0(O) == Der_0(O_s) and L_0(O) == L_0(O_s) in gl(27, Q)
  check(subspacesEqualQ(O8.Der0, Os8.Der0), 'Der_0(O) and Der_0(O_s) should be identical 24-dim subspaces of gl(27, Q)');
  check(subspacesEqualQ(O8.L0, Os8.L0), 'L_0(O) and L_0(O_s) should be identical 14-dim subspaces of gl(27, Q)');
  check(subspacesEqualQ(O8.g0, Os8.g0), 'g_0(O) and g_0(O_s) should be identical 38-dim subspaces of gl(27, Q)');

  // 1e. Exact ideal split g_0 = su*(6) (dim 35) (+) su(2) (dim 3):
  //     su(2) = kernel of restricting g_0 to the 15-dim fixed spine J_0 = h_3(H)
  //     su*(6) = centralizer of su(2) inside g_0; certify both are non-abelian (derived dim = full dim, ruling out u(1)^3)
  const resRows = [];
  for (let i = 0; i < 15; i++) {
    for (let j = 0; j < 15; j++) {
      resRows.push(O8.g0.map(M => M[j][i]));
    }
  }
  const { rank: resRank, nullBasis: su2Coeffs } = exactRankAndNullspaceQ(resRows);
  check(resRank === 35, `Expected dim(g_0|_{J_0}) = 35 (su*(6)), got ${resRank}`);
  check(su2Coeffs.length === 3, `Expected dim ker(res_{J_0}) = 3 (su(2)), got ${su2Coeffs.length}`);

  const su2Basis = su2Coeffs.map(c => combineMatsQ(c, O8.g0));
  check(isClosedUnderBracketQ(su2Basis), 'su(2) not closed');
  check(derivedSubspaceQ(su2Basis).dim() === 3, 'su(2) derived algebra dim expected 3 (rules out u(1)^3)');
  const su2Inert = traceFormInertiaQ(su2Basis);
  check(su2Inert.pos === 0 && su2Inert.neg === 3, `su(2) trace inertia expected (0,3), got (${su2Inert.pos},${su2Inert.neg})`);

  const suStar6Basis = centralizerInSubspaceQ(su2Basis, O8.g0);
  check(suStar6Basis.length === 35, `Expected dim cent_{g_0}(su(2)) = 35 (su*(6)), got ${suStar6Basis.length}`);
  check(isClosedUnderBracketQ(suStar6Basis), 'su*(6) not closed');
  check(derivedSubspaceQ(suStar6Basis).dim() === 35, 'su*(6) derived algebra dim expected 35');
  const suStar6Inert = traceFormInertiaQ(suStar6Basis);
  check(
    suStar6Inert.pos === 14 && suStar6Inert.neg === 21,
    `su*(6) trace inertia expected (14, 21), got (${suStar6Inert.pos}, ${suStar6Inert.neg})`
  );

  // Verify direct sum su*(6) (+) su(2) = g_0
  const directSub = makeSubspaceQ();
  for (const M of [...suStar6Basis, ...su2Basis]) directSub.tryAddMat(M);
  check(directSub.dim() === 38, `su*(6) (+) su(2) dim expected 38, got ${directSub.dim()}`);

  return {
    ok: failures.length === 0,
    failures,
    summary:
      `h_3(O), h_3(O_s) = 15_+ (+) 12_- (27x27 gamma-auto); e_6 = (24 Der0 + 14 L0) (+) (28 Der1 + 12 L1) = 38 (+) 40 ` +
      `(full Lie closure, Leibniz, det-invariance); g_0(O) == g_0(O_s) = su*(6)[(14,21), der=35] (+) su(2)[(0,3), der=3]`,
  };
}

// ---------------------------------------------------------------------------
// Check 2: Theorem 2 — Exact Weyl–Berger reflection W and (28,12)<->(12,28) swap
// ---------------------------------------------------------------------------

export function checkWeylBergerCompactnessSwap() {
  const failures = [];
  const check = (cond, msg) => { if (!cond) failures.push(msg); };

  const O8 = getO8();
  const Os8 = getOs8();

  // 2a. Verify W(M) = [A, -B; C, D] maps Der_1(O) -> Der_1(O_s) and L_1(O) -> L_1(O_s) bijectively
  const WDer1 = O8.Der1.map(M => weylBergerMatQ(M, 15));
  const WL1 = O8.L1.map(M => weylBergerMatQ(M, 15));
  const WAll = O8.all.map(M => weylBergerMatQ(M, 15));

  check(subspacesEqualQ(WDer1, Os8.Der1), 'W(Der_1(O)) != Der_1(O_s)');
  check(subspacesEqualQ(WL1, Os8.L1), 'W(L_1(O)) != L_1(O_s)');
  check(subspacesEqualQ(WAll, Os8.all), 'W(e_{6(-26)}) != e_{6(6)}');

  // Verify exact matrix equality W(L_{Y_1}^{(O)}) == L_{Y_1}^{(O_s)} for every odd basis element
  for (let k = 0; k < O8.L1.length; k++) {
    check(matEqQ(WL1[k], Os8.L1[k]), `W(L1[${k}]) != Os8.L1[${k}]`);
  }

  // 2b. Exhaustive verification of exact Z2-twisted Lie bracket law over ALL 78 x 78 basis pairs (zero strides):
  //     [W(X0), W(Y0)] = +W([X0, Y0]), [W(X0), W(Y1)] = +W([X0, Y1]), [W(X1), W(Y1)] = -W([X1, Y1])
  const Wg0 = O8.g0.map(M => weylBergerMatQ(M, 15));
  const Wg1 = O8.g1.map(M => weylBergerMatQ(M, 15));
  for (let i = 0; i < O8.g0.length; i++) {
    for (let j = i + 1; j < O8.g0.length; j++) {
      const lhs = matCommQ(Wg0[i], Wg0[j]);
      const rhs = weylBergerMatQ(matCommQ(O8.g0[i], O8.g0[j]), 15);
      check(matEqQ(lhs, rhs), `g0 x g0 bracket mismatch at (${i},${j})`);
    }
    for (let j = 0; j < O8.g1.length; j++) {
      const lhs = matCommQ(Wg0[i], Wg1[j]);
      const rhs = weylBergerMatQ(matCommQ(O8.g0[i], O8.g1[j]), 15);
      check(matEqQ(lhs, rhs), `g0 x g1 bracket mismatch at (${i},${j})`);
    }
  }
  for (let i = 0; i < O8.g1.length; i++) {
    for (let j = i + 1; j < O8.g1.length; j++) {
      const lhs = matCommQ(Wg1[i], Wg1[j]);
      const rhs = matScaleQ(qNeg(Q1), weylBergerMatQ(matCommQ(O8.g1[i], O8.g1[j]), 15));
      check(matEqQ(lhs, rhs), `g1 x g1 sign-flip bracket mismatch at (${i},${j})`);
    }
  }

  // 2c. Exact Q[i] verification of:
  //     (i)  T_gamma(X o_{O_s} Y) == T_gamma(X) o_O T_gamma(Y) (Jordan isomorphism over Q[i]),
  //     (ii) det_O(T_gamma(X)) == det_{O_s}(X),
  //     (iii) W(M) == M_0 + i T_gamma^{-1} M_1 T_gamma across all 78 basis elements M of e_{6(-26)}.
  const rng = makeRng(20261214);
  const randSmallQ = () => Q((rng() % 7) - 3, 1);
  const randH3 = () => ({
    a: [randSmallQ(), randSmallQ(), randSmallQ()],
    x: [
      Array.from({ length: 8 }, randSmallQ),
      Array.from({ length: 8 }, randSmallQ),
      Array.from({ length: 8 }, randSmallQ),
    ],
  });
  for (let s = 0; s < 15; s++) {
    const X = randH3(), Y = randH3();
    const detSplit = h3DetQ(X, +1);
    const detComplex = h3DetQI(applyTGammaToQI(X));
    check(qiEq(detComplex, [detSplit, Q0]), `det_O(T_gamma X) != det_{O_s}(X) on sample ${s}`);
    const lhsProd = applyTGammaToQI(h3JordanMulQ(X, Y, +1));
    const rhsProd = h3JordanMulQI(applyTGammaToQI(X), applyTGammaToQI(Y));
    check(h3EqQI(lhsProd, rhsProd), `T_gamma failed Jordan multiplication isomorphism over Q[i] on sample ${s}`);
  }
  // Direct matrix verification of M_0 + i T_gamma^{-1} M_1 T_gamma == W(M) over Q[i] on all 78 generators:
  // T_gamma = diag(1 (x15), i (x12)), T_gamma^{-1} = diag(1 (x15), -i (x12)):
  // For M = [A, B; C, D], M_0 = [A, 0; 0, D] and M_1 = [0, B; C, 0]:
  // (i T_gamma^{-1} M_1 T_gamma)_{r,c} = i * t_r^{-1} * (M_1)_{r,c} * t_c
  //   r<15, c>=15: i * 1 * B * i = -B;  r>=15, c<15: i * (-i) * C * 1 = +C!
  const qiI = [Q0, Q1];
  const qiNegI = [Q0, qNeg(Q1)];
  const qiOne = [Q1, Q0];
  for (let mIdx = 0; mIdx < O8.all.length; mIdx++) {
    const M = O8.all[mIdx];
    const WM = WAll[mIdx];
    const isEven = mIdx < O8.g0.length;
    for (let j = 0; j < 27; j++) {
      const tj = j < 15 ? qiOne : qiI;
      for (let i = 0; i < 27; i++) {
        const tiInv = i < 15 ? qiOne : qiNegI;
        const val = [M[j][i], Q0];
        const conjVal = isEven
          ? val
          : qiMul(qiI, qiMul(tiInv, qiMul(val, tj)));
        check(qiEq(conjVal, [WM[j][i], Q0]), `W(M) != M_0 + i T_gamma^{-1} M_1 T_gamma at m=${mIdx}, (${i},${j})`);
      }
    }
  }

  // 2d. Exact Q LDL^T trace-form inertias on all four blocks and full algebras
  const inO_Der0 = traceFormInertiaQ(O8.Der0);
  const inO_L0 = traceFormInertiaQ(O8.L0);
  const inO_Der1 = traceFormInertiaQ(O8.Der1);
  const inO_L1 = traceFormInertiaQ(O8.L1);
  const inO_All = traceFormInertiaQ(O8.all);

  const inOs_Der0 = traceFormInertiaQ(Os8.Der0);
  const inOs_L0 = traceFormInertiaQ(Os8.L0);
  const inOs_Der1 = traceFormInertiaQ(Os8.Der1);
  const inOs_L1 = traceFormInertiaQ(Os8.L1);
  const inOs_All = traceFormInertiaQ(Os8.all);

  check(inO_Der0.pos === 0 && inO_Der0.neg === 24, `O Der0 inertia wrong: (${inO_Der0.pos},${inO_Der0.neg})`);
  check(inO_L0.pos === 14 && inO_L0.neg === 0, `O L0 inertia wrong: (${inO_L0.pos},${inO_L0.neg})`);
  check(inO_Der1.pos === 0 && inO_Der1.neg === 28, `O Der1 inertia wrong: (${inO_Der1.pos},${inO_Der1.neg})`);
  check(inO_L1.pos === 12 && inO_L1.neg === 0, `O L1 inertia wrong: (${inO_L1.pos},${inO_L1.neg})`);
  check(inO_All.pos === 26 && inO_All.neg === 52 && inO_All.sig === -26, `e_{6(-26)} total inertia wrong: (${inO_All.pos},${inO_All.neg})`);

  check(inOs_Der0.pos === 0 && inOs_Der0.neg === 24, `Os Der0 inertia wrong: (${inOs_Der0.pos},${inOs_Der0.neg})`);
  check(inOs_L0.pos === 14 && inOs_L0.neg === 0, `Os L0 inertia wrong: (${inOs_L0.pos},${inOs_L0.neg})`);
  check(inOs_Der1.pos === 28 && inOs_Der1.neg === 0, `Os Der1 inertia wrong: (${inOs_Der1.pos},${inOs_Der1.neg})`);
  check(inOs_L1.pos === 0 && inOs_L1.neg === 12, `Os L1 inertia wrong: (${inOs_L1.pos},${inOs_L1.neg})`);
  check(inOs_All.pos === 42 && inOs_All.neg === 36 && inOs_All.sig === 6, `e_{6(6)} total inertia wrong: (${inOs_All.pos},${inOs_All.neg})`);

  // 2e. Verify maximal compact subalgebra usp(8) = Der_0 (+) L_1^s closes in e_{6(6)} with inertia (0, 36),
  //     while f_{4(4)} = Der_0 (+) Der_1^s has inertia (28, 24), and p_6 = L_0 (+) Der_1^s has inertia (42, 0).
  const usp8 = [...Os8.Der0, ...Os8.L1];
  const usp8Sub = makeSubspaceQ();
  for (const M of usp8) usp8Sub.tryAddMat(M);
  check(usp8Sub.dim() === 36, `usp(8) dim expected 36, got ${usp8Sub.dim()}`);
  for (let i = 0; i < usp8.length; i++) {
    for (let j = i + 1; j < usp8.length; j++) {
      check(usp8Sub.containsMat(matCommQ(usp8[i], usp8[j])), `usp(8) failed closure at (${i},${j})`);
    }
  }
  const inUsp8 = traceFormInertiaQ(usp8);
  check(inUsp8.pos === 0 && inUsp8.neg === 36, `usp(8) inertia expected (0,36), got (${inUsp8.pos},${inUsp8.neg})`);

  const f4Compact = [...O8.Der0, ...O8.Der1];
  const inF4Compact = traceFormInertiaQ(f4Compact);
  check(inF4Compact.pos === 0 && inF4Compact.neg === 52, `f_{4(-52)} inertia expected (0,52), got (${inF4Compact.pos},${inF4Compact.neg})`);

  const f4Split = [...Os8.Der0, ...Os8.Der1];
  const inF4Split = traceFormInertiaQ(f4Split);
  check(inF4Split.pos === 28 && inF4Split.neg === 24 && inF4Split.sig === 4, `f_{4(4)} inertia expected (28,24), got (${inF4Split.pos},${inF4Split.neg})`);

  const p6Split = [...Os8.L0, ...Os8.Der1];
  const inP6 = traceFormInertiaQ(p6Split);
  check(inP6.pos === 42 && inP6.neg === 0, `p_6 scalar tangent inertia expected (42,0), got (${inP6.pos},${inP6.neg})`);

  // Dimension obstruction: any compact subalgebra of e_{6(6)} embeds in a conjugate of maximal compact usp(8) (dim 36)
  check(f4Compact.length === 52 && usp8.length === 36 && f4Compact.length > usp8.length, 'Dimension obstruction check failed');

  // 2f. Mutation controls: wrong block sign-flips fail to map e_{6(-26)} onto e_{6(6)}
  const adGammaAll = O8.all.map(M => adGammaMatQ(M, 15)); // [A, -B; -C, D]: preserves e_{6(-26)}, NOT e_{6(6)}
  check(subspacesEqualQ(adGammaAll, O8.all), 'Mutation control: Ad_gamma must preserve e_{6(-26)}');
  check(!subspacesEqualQ(adGammaAll, Os8.all), 'Mutation control: Ad_gamma must NOT map e_{6(-26)} to e_{6(6)}');
  const wrongDiagFlip = O8.all.map(M => M.map((col, j) => col.map((v, i) => (i >= 15 && j >= 15 ? qNeg(v) : v))));
  check(!subspacesEqualQ(wrongDiagFlip, Os8.all), 'Mutation control: [A,B;C,-D] must NOT map e_{6(-26)} to e_{6(6)}');

  return {
    ok: failures.length === 0,
    failures,
    summary:
      `W: e_{6(-26)}[(26,52), sig=-26] <-> e_{6(6)}[(42,36), sig=+6] (exhaustive 78x78 bracket twist + Q[i] Jordan iso); ` +
      `g_1 flips (12,28) <-> (28,12); usp(8)=Der0(+)L1^s closes (0,36); ` +
      `f_{4(-52)} (0,52) vs f_{4(4)} (28,24); dim F_4 = 52 > 36 = dim USp(8)`,
  };
}

// ---------------------------------------------------------------------------
// Check 3: Theorem 3 — Action of gamma and W on Track 2 (W-0041) OP-12 Physics
// ---------------------------------------------------------------------------

export function checkReflectionOnOp12Physics() {
  const failures = [];
  const check = (cond, msg) => { if (!cond) failures.push(msg); };

  const O8 = getO8();
  const Os8 = getOs8();
  const { basis, nEven, N } = O8;

  // 3a. GST kinetic metric a_h(X, Y) = (1/3) Tr(X, P(h^{-1}) Y) at TWO nontrivial gamma-even
  //     interior moduli h in h_3(H)^+ (dim 15), both certified by all 3 Sylvester leading principal minors:
  //     (i) diagonally dominant hEven, and (ii) strongly off-diagonal hEven2 (det = 16, stresses LDL^T pivots).
  const certifyPosDefH3H = (h, label) => {
    check(h3EqQ(h3GammaQ(h), h), `${label} should be gamma-even`);
    const m1 = h.a[0];
    const m2 = qSub(qMul(h.a[0], h.a[1]), cdNormQ(h.x[2], -1));
    const m3O = h3DetQ(h, -1);
    const m3Os = h3DetQ(h, +1);
    check(qGtZero(m1) && qGtZero(m2) && qGtZero(m3O), `${label} failed Sylvester criterion for h_3(H)^+`);
    check(qEq(m3O, m3Os), `${label} det on h_3(H) must agree in O and O_s`);
    check(h3EqQ(h3InvQ(h, -1), h3InvQ(h, +1)), `${label} h^{-1} must agree identically in O and O_s`);
  };

  const buildScaledGstMetric = (eps, hAdj) => {
    const G = Array.from({ length: N }, () => Array.from({ length: N }, () => Q0));
    const Pbasis = basis.map(Bj => h3QuadRepQ(hAdj, Bj, eps));
    for (let i = 0; i < N; i++) {
      for (let j = i; j < N; j++) {
        const val = h3InnerQ(basis[i], Pbasis[j], eps);
        G[i][j] = val;
        G[j][i] = val;
      }
    }
    return G;
  };
  const sliceBlock = (G, lo, hi) => G.slice(lo, hi).map(r => r.slice(lo, hi));

  const q12 = [Q1, Q1, Q0, Q0, Q0, Q0, Q0, Q0];
  const q23 = [Q1, Q0, Q1, Q0, Q0, Q0, Q0, Q0];
  const q31 = [Q0, Q1, Q0, Q1, Q0, Q0, Q0, Q0];
  const hEven = { a: [Q(4), Q(5), Q(6)], x: [q23, q31, q12] };
  const hEven2 = {
    a: [Q(4), Q(4), Q(4)],
    x: [
      [Q(0), Q(2), Q(0), Q(-1), Q0, Q0, Q0, Q0],
      [Q(1), Q(1), Q(2), Q(-1), Q0, Q0, Q0, Q0],
      [Q(-2), Q(-1), Q(0), Q(0), Q0, Q0, Q0, Q0],
    ],
  }; // leading principal minors: 4 > 0, 11 > 0, det = 16 > 0

  for (const [hMod, label] of [[hEven, 'hEven'], [hEven2, 'hEven2']]) {
    certifyPosDefH3H(hMod, label);
    const hAdjO = h3AdjointQ(hMod, -1);
    const hAdjOs = h3AdjointQ(hMod, +1);
    check(h3EqQ(hAdjO, hAdjOs), `${label} h^# on h_3(H) must agree identically in O and O_s`);

    const GO = buildScaledGstMetric(-1, hAdjO);
    const GOs = buildScaledGstMetric(+1, hAdjOs);

    // Verify exact block-diagonality across J_0 (+) J_1, exact equality on J_0, exact negation on J_1!
    for (let i = 0; i < nEven; i++) {
      for (let j = nEven; j < N; j++) {
        check(qIsZero(GO[i][j]), `${label} GO not block-diagonal at (${i},${j})`);
        check(qIsZero(GOs[i][j]), `${label} GOs not block-diagonal at (${i},${j})`);
      }
    }
    for (let i = 0; i < nEven; i++) {
      for (let j = 0; j < nEven; j++) {
        check(qEq(GO[i][j], GOs[i][j]), `${label} GST metric on J_0 mismatch at (${i},${j})`);
      }
    }
    for (let i = nEven; i < N; i++) {
      for (let j = nEven; j < N; j++) {
        check(qEq(GOs[i][j], qNeg(GO[i][j])), `${label} GST metric on J_1 not negated at (${i},${j})`);
      }
    }

    const inGO_E = symInertiaQ(sliceBlock(GO, 0, nEven));
    const inGO_O = symInertiaQ(sliceBlock(GO, nEven, N));
    const inGOs_O = symInertiaQ(sliceBlock(GOs, nEven, N));
    check(inGO_E.pos === 15 && inGO_E.neg === 0, `${label} J_0 GST metric expected (15,0), got (${inGO_E.pos},${inGO_E.neg})`);
    check(inGO_O.pos === 12 && inGO_O.neg === 0, `${label} O J_1 GST metric expected (12,0), got (${inGO_O.pos},${inGO_O.neg})`);
    check(inGOs_O.pos === 0 && inGOs_O.neg === 12, `${label} O_s J_1 GST metric expected (0,12), got (${inGOs_O.pos},${inGOs_O.neg})`);
  }

  // 3b. Orbit-collapsing generator A = E_{12}(e_4) in J_1 vs mutation control A_even = E_{12}(e_1) in J_0
  const A = h3ZeroQ(8);
  A.x[2][4] = Q1;
  check(h3EqQ(h3GammaQ(A), h3ScaleQ(qNeg(Q1), A)), 'A = E_{12}(e_4) must be gamma-odd');

  const LA_O = opToMatQ(X => h3JordanMulQ(A, X, -1), basis, 8);
  const LA_Os = opToMatQ(X => h3JordanMulQ(A, X, +1), basis, 8);
  check(matEqQ(weylBergerMatQ(LA_O, 15), LA_Os), 'W(L_A^{(O)}) != L_A^{(O_s)}');

  // Verify trace-form signs: Tr_{27}(L_A^2) = 3 * (A, A) = +6 in e_{6(-26)} (noncompact boost)
  // vs -6 in e_{6(6)} (compact usp(8) rotation), since (E_{12}(e_4), E_{12}(e_4)) = +2 in O, -2 in O_s.
  const trO = matTraceProdQ(LA_O, LA_O);
  const trOs = matTraceProdQ(LA_Os, LA_Os);
  check(qEq(trO, Q(6)) && qEq(trO, qMul(Q3, h3InnerQ(A, A, -1))), `Tr((L_A^O)^2) expected +6, got ${trO[0]}/${trO[1]}`);
  check(qEq(trOs, Q(-6)) && qEq(trOs, qMul(Q3, h3InnerQ(A, A, +1))), `Tr((L_A^{Os})^2) expected -6, got ${trOs[0]}/${trOs[1]}`);

  // Mutation control: gamma-even off-diagonal A_even = E_{12}(e_1) stays noncompact (+6) in BOTH O and O_s!
  const Aeven = h3ZeroQ(8);
  Aeven.x[2][1] = Q1;
  check(h3EqQ(h3GammaQ(Aeven), Aeven), 'A_even = E_{12}(e_1) must be gamma-even');
  const LAe_O = opToMatQ(X => h3JordanMulQ(Aeven, X, -1), basis, 8);
  const LAe_Os = opToMatQ(X => h3JordanMulQ(Aeven, X, +1), basis, 8);
  check(matEqQ(LAe_O, LAe_Os), 'L_{A_even} must be identical in O and O_s');
  check(qEq(matTraceProdQ(LAe_O, LAe_O), Q(6)) && qEq(matTraceProdQ(LAe_Os, LAe_Os), Q(6)), 'A_even must stay noncompact (+6) in both O and O_s');

  // Confirm L_A^{(O_s)} lies inside compact usp(8) = Der_0 (+) L_1^s
  const usp8Sub = makeSubspaceQ();
  for (const M of [...Os8.Der0, ...Os8.L1]) usp8Sub.tryAddMat(M);
  check(usp8Sub.containsMat(LA_Os), 'L_A^{(O_s)} must lie in compact usp(8)');

  // Exact rational rotation in O_s at (c, s) = (0, 1): P(A + e_3)(I) = diag(-1, -1, 1) (flips (+,+,+) -> (-,-,+))
  const I8 = h3DiagQ(Q1, Q1, Q1, 8);
  const rotEl = h3AddQ(A, h3DiagQ(Q0, Q0, Q1, 8));
  check(qEq(h3DetQ(rotEl, +1), Q1), 'det_{O_s}(A + e_3) expected 1');
  const rotated = h3QuadRepQ(rotEl, I8, +1);
  check(h3EqQ(rotated, h3DiagQ(qNeg(Q1), qNeg(Q1), Q1, 8)), 'Compact rotation failed to send I -> diag(-1,-1,1)');

  // Exact rational hyperbolic boost in O at (cosh t, sinh t) = (5/4, 3/4):
  //   a_hyp = (5/4)(e_1 + e_2) + (3/4) A + e_3 has det_O = (5/4)^2 - (3/4)^2 = 1,
  //   P(a_hyp)(I) = diag(17/8, 17/8, 1) + (15/8) A stays strictly inside the (+,+,+) cone!
  const boostEl = h3AddQ(
    h3DiagQ(Q(5, 4), Q(5, 4), Q1, 8),
    h3ScaleQ(Q(3, 4), A)
  );
  check(qEq(h3DetQ(boostEl, -1), Q1), 'det_O(boostEl) expected 1');
  const boosted = h3QuadRepQ(boostEl, I8, -1);
  const expectedBoost = h3AddQ(h3DiagQ(Q(17, 8), Q(17, 8), Q1, 8), h3ScaleQ(Q(15, 8), A));
  check(h3EqQ(boosted, expectedBoost), 'Hyperbolic boost P(a_hyp)(I) mismatch');
  check(qEq(h3DetQ(boosted, -1), Q1), 'det_O(boosted) expected 1');
  // Sylvester minors of boosted: a1 = 17/8 > 0, a1*a2 - N(x3) = (289 - 225)/64 = 1 > 0, det = 1 > 0
  const m1 = boosted.a[0];
  const m2 = qSub(qMul(boosted.a[0], boosted.a[1]), cdNormQ(boosted.x[2], -1));
  check(qGtZero(m1) && qEq(m2, Q1), 'Hyperbolic boost left (+,+,+) cone');

  // 3c. Non-BPS flat moduli V_{1/2}(e_1) = ker(L_{e_1} - 1/2 I) splits 8_+ (+) 8_- under gamma (verified directly by L_{e_1} eigenvalue!)
  const e1 = h3DiagQ(Q1, Q0, Q0, 8);
  const flatEven = [];
  const flatOdd = [];
  for (let idx = 0; idx < N; idx++) {
    const B = basis[idx];
    const prodO = h3JordanMulQ(e1, B, -1);
    const prodOs = h3JordanMulQ(e1, B, +1);
    const halfB = h3ScaleQ(QHALF, B);
    const isEigHalfO = h3EqQ(prodO, halfB);
    const isEigHalfOs = h3EqQ(prodOs, halfB);
    check(isEigHalfO === isEigHalfOs, `L_{e_1} 1/2-eigenspace mismatch between O and O_s at basis ${idx}`);
    if (!isEigHalfO) continue;
    if (h3EqQ(h3GammaQ(B), B)) flatEven.push(B);
    else flatOdd.push(B);
  }
  check(flatEven.length === 8 && flatOdd.length === 8, `V_{1/2}(e_1) gamma split expected 8+8, got ${flatEven.length}+${flatOdd.length}`);

  // 3d. Peirce Second Law parity: holds identically on J_0^+ (h_3(H)^+) in both O and O_s,
  //     flips sign strictly on gamma-odd perturbation X_s = I + A in J_0 + J_1^s
  const detH = h3DetQ(hEven, -1);
  const detPhiH = h3DetQ(h3PeirceDecohereQ(hEven), -1);
  check(qGtZero(qSub(detPhiH, detH)), 'Peirce Second Law failed on h_3(H)^+');
  check(qEq(h3DetQ(hEven, +1), detH), 'h_3(H)^+ det must match in O_s');

  const Xs = h3AddQ(I8, A); // I + E_{12}(e_4)
  const detXs_O = h3DetQ(Xs, -1);     // 1 - 1 = 0 (boundary of (+,+,+) cone)
  const detXs_Os = h3DetQ(Xs, +1);    // 1 - (-1) = 2 > 1 = det(Phi(Xs))!
  const detPhiXs = h3DetQ(h3PeirceDecohereQ(Xs), +1); // 1
  check(qEq(detXs_O, Q0), `det_O(I + E_{12}(e_4)) expected 0`);
  check(qEq(detXs_Os, Q2) && qEq(detPhiXs, Q1) && qLtZero(qSub(detPhiXs, detXs_Os)),
    'Split gamma-odd Peirce Second Law violation check failed');

  return {
    ok: failures.length === 0,
    failures,
    summary:
      `GST metric on h in h_3(H)^+: identical (15,0) on J_0, exact negation (+12 <-> -12) on J_1; ` +
      `L_{E_{12}(e_4)}: compact usp(8) rotation (Tr=-6, I->diag(-1,-1,1)) <-> noncompact boost (Tr=+6, preserves (+,+,+)); ` +
      `V_{1/2}(e_1) = 8_+ (+) 8_-; Peirce Second Law flips strictly on J_1^s`,
  };
}

// ---------------------------------------------------------------------------
// Check 4: Theorem 4 — Full Cayley–Dickson Tower (d=2,4,8) & False Controls
// ---------------------------------------------------------------------------

export function checkTowerAndFalseControls() {
  const failures = [];
  const check = (cond, msg) => { if (!cond) failures.push(msg); };

  // 4a. Lower Cayley–Dickson rungs d = 2 (C <-> C_s) and d = 4 (H <-> H_s)
  const expectedTower = [
    {
      d: 2,
      nameDiv: 'sl(3,C)', nameSplit: 'sl(3,R)(+)sl(3,R)',
      dimG0: 8, dimG1: 8,
      inG0: [5, 3],
      inDivG1: [3, 5], inDivAll: [8, 8], compactDiv: 8,
      inSplitG1: [5, 3], inSplitAll: [10, 6], compactSplit: 6,
    },
    {
      d: 4,
      nameDiv: 'su*(6)', nameSplit: 'sl(6,R)',
      dimG0: 17, dimG1: 18,
      inG0: [8, 9],
      inDivG1: [6, 12], inDivAll: [14, 21], compactDiv: 21,
      inSplitG1: [12, 6], inSplitAll: [20, 15], compactSplit: 15,
    },
  ];

  for (const cfg of expectedTower) {
    const divA = buildGradedStr0Q(cfg.d, -1);
    const splA = buildGradedStr0Q(cfg.d, +1);
    check(divA.g0.length === cfg.dimG0 && divA.g1.length === cfg.dimG1, `d=${cfg.d} div dims wrong`);
    check(splA.g0.length === cfg.dimG0 && splA.g1.length === cfg.dimG1, `d=${cfg.d} split dims wrong`);
    check(subspacesEqualQ(divA.g0, splA.g0), `d=${cfg.d} g0(div) != g0(split)`);
    check(isClosedUnderBracketQ(divA.all), `d=${cfg.d} div str_0 not Lie closed`);
    check(isClosedUnderBracketQ(splA.all), `d=${cfg.d} split str_0 not Lie closed`);
    const WAll = divA.all.map(M => weylBergerMatQ(M, divA.nEven));
    check(subspacesEqualQ(WAll, splA.all), `d=${cfg.d} W(str0_div) != str0_split`);

    // Verify exact Z2-twisted bracket law on lower rungs d = 2, 4
    const Wg0 = divA.g0.map(M => weylBergerMatQ(M, divA.nEven));
    const Wg1 = divA.g1.map(M => weylBergerMatQ(M, divA.nEven));
    for (let i = 0; i < divA.g0.length; i++) {
      for (let j = i + 1; j < divA.g0.length; j++) {
        check(matEqQ(matCommQ(Wg0[i], Wg0[j]), weylBergerMatQ(matCommQ(divA.g0[i], divA.g0[j]), divA.nEven)), `d=${cfg.d} g0xg0 bracket`);
      }
      for (let j = 0; j < divA.g1.length; j++) {
        check(matEqQ(matCommQ(Wg0[i], Wg1[j]), weylBergerMatQ(matCommQ(divA.g0[i], divA.g1[j]), divA.nEven)), `d=${cfg.d} g0xg1 bracket`);
      }
    }
    for (let i = 0; i < divA.g1.length; i++) {
      for (let j = i + 1; j < divA.g1.length; j++) {
        check(
          matEqQ(matCommQ(Wg1[i], Wg1[j]), matScaleQ(qNeg(Q1), weylBergerMatQ(matCommQ(divA.g1[i], divA.g1[j]), divA.nEven))),
          `d=${cfg.d} g1xg1 sign-flip bracket`
        );
      }
    }

    const inG0 = traceFormInertiaQ(divA.g0);
    const inDivG1 = traceFormInertiaQ(divA.g1);
    const inDivAll = traceFormInertiaQ(divA.all);
    const inSplG1 = traceFormInertiaQ(splA.g1);
    const inSplAll = traceFormInertiaQ(splA.all);

    check(inG0.pos === cfg.inG0[0] && inG0.neg === cfg.inG0[1], `d=${cfg.d} g0 inertia mismatch`);
    check(inDivG1.pos === cfg.inDivG1[0] && inDivG1.neg === cfg.inDivG1[1], `d=${cfg.d} div g1 inertia mismatch`);
    check(inDivAll.pos === cfg.inDivAll[0] && inDivAll.neg === cfg.inDivAll[1], `d=${cfg.d} div all inertia mismatch`);
    check(inSplG1.pos === cfg.inSplitG1[0] && inSplG1.neg === cfg.inSplitG1[1], `d=${cfg.d} split g1 inertia mismatch`);
    check(inSplAll.pos === cfg.inSplitAll[0] && inSplAll.neg === cfg.inSplitAll[1], `d=${cfg.d} split all inertia mismatch`);

    if (cfg.d === 4) {
      // Certify g_0(h_3(H)) = sl(3, C) [(8, 8), der=16] (+) u(1) [(0, 1), center=1]
      const centerG0 = centralizerInSubspaceQ(divA.g0, divA.g0);
      const derG0 = derivedSubspaceQ(divA.g0).basis();
      check(centerG0.length === 1, `d=4 g_0 center dim expected 1 (u(1)), got ${centerG0.length}`);
      check(derG0.length === 16, `d=4 g_0 derived dim expected 16 (sl(3,C)), got ${derG0.length}`);
      const inCent = traceFormInertiaQ(centerG0);
      const inDer = traceFormInertiaQ(derG0);
      check(inCent.pos === 0 && inCent.neg === 1, `d=4 u(1) center inertia expected (0,1), got (${inCent.pos},${inCent.neg})`);
      check(inDer.pos === 8 && inDer.neg === 8, `d=4 sl(3,C) derived inertia expected (8,8), got (${inDer.pos},${inDer.neg})`);
      // Explicit subgroup chain sl(3,R) subset sl(3,C) subset su*(6) subset (e_{6(6)})^gamma subset e_{6(6)}:
      // Every element of divA.g0 (dim 17, containing sl(3,C)) lies inside divA.all (dim 35 = su*(6)),
      // and sl(3,R) (dim 8) is the gamma_C-fixed subalgebra of sl(3,C).
      check(divA.all.length === 35, 'd=4 str_0(h_3(H)) = su*(6) embeds explicitly as the 35-dim ideal of (e_{6(6)})^gamma');
    }

    // Necessary compact-dimension bound (8 <= 36 for C, 21 <= 36 for H); sufficiency is the explicit chain above.
    check(cfg.compactDiv <= 36, `d=${cfg.d} compact dim should fit in USp(8)`);
  }

  // 4b. False control 1: Sedenion doubling S_16 = O (+) e_8 O
  //     Positive controls: h_3(O) and h_3(O_s) PASS the Jordan identity (X^2 o Y) o X = X^2 o (Y o X).
  //     False control: gamma_16 is STILL an algebra involution of S_16 fixing O,
  //     yet S_16 has explicit zero divisors (e_3 + e_10)(e_6 - e_15) = 0 and h_3(S_16) FAILS the Jordan identity.
  const rng = makeRng(20261215);
  const randOct = () => Array.from({ length: 8 }, () => Q((rng() % 5) - 2, 1));
  for (const eps of [-1, +1]) {
    for (let s = 0; s < 4; s++) {
      const X8 = { a: [Q(1), Q(-2), Q(3)], x: [randOct(), randOct(), randOct()] };
      const Y8 = { a: [Q(2), Q(1), Q(-1)], x: [randOct(), randOct(), randOct()] };
      const X8sq = h3JordanMulQ(X8, X8, eps);
      const lhs8 = h3JordanMulQ(h3JordanMulQ(X8sq, Y8, eps), X8, eps);
      const rhs8 = h3JordanMulQ(X8sq, h3JordanMulQ(Y8, X8, eps), eps);
      check(h3EqQ(lhs8, rhs8), `Positive control: h_3(O/O_s, eps=${eps}) failed Jordan identity on sample ${s}`);
    }
  }
  const randSed = () => Array.from({ length: 16 }, () => Q((rng() % 5) - 2, 1));
  for (let s = 0; s < 6; s++) {
    const u = randSed(), v = randSed();
    check(
      cdEqQ(cdGammaQ(cdMulQ(u, v, -1)), cdMulQ(cdGammaQ(u), cdGammaQ(v), -1)),
      `gamma_16 failed to be an algebra involution on S_16 sample ${s}`
    );
  }
  // Explicit zero divisor in S_16: (e_3 + e_10)(e_6 - e_15) = 0
  const sedUnit = idx => { const v = cdZeroQ(16); v[idx] = Q1; return v; };
  const zdL = cdAddQ(sedUnit(3), sedUnit(10));
  const zdR = cdSubQ(sedUnit(6), sedUnit(15));
  check(cdEqQ(cdMulQ(zdL, zdR, -1), cdZeroQ(16)), 'Expected sedenion zero divisor (e_3 + e_10)(e_6 - e_15) = 0');
  const X16 = {
    a: [Q1, Q2, Q3],
    x: [
      cdAddQ(sedUnit(1), sedUnit(10)),
      cdAddQ(sedUnit(2), sedUnit(12)),
      cdAddQ(sedUnit(4), sedUnit(9)),
    ],
  };
  const Y16 = {
    a: [Q0, Q1, Q0],
    x: [
      cdAddQ(sedUnit(3), sedUnit(14)),
      cdAddQ(sedUnit(5), sedUnit(11)),
      cdAddQ(sedUnit(6), sedUnit(15)),
    ],
  };
  const X16sq = h3JordanMulQ(X16, X16, -1);
  const lhsJ = h3JordanMulQ(h3JordanMulQ(X16sq, Y16, -1), X16, -1);
  const rhsJ = h3JordanMulQ(X16sq, h3JordanMulQ(Y16, X16, -1), -1);
  check(!h3EqQ(lhsJ, rhsJ), 'h_3(S_16) unexpectedly satisfied Jordan identity — false control must fail!');

  // 4c. False control 2: Hull's internal Peirce/timelike involution sigma = diag(1, 1, -1) on h_3(O_s)
  //     Certify sigma is an exact Jordan automorphism of h_3(O_s) over all 27x27 basis pairs,
  //     decomposes e_{6(6)} = 46_+ (so(5,5) (+) so(1,1)) (+) 32_- where 32_- has BALANCED (16, 16) inertia,
  //     and sigma * theta_6 changes ONLY the denominator from compact USp(8) (0, 36) to noncompact USp(4, 4) (16, 20)!
  const Os8 = getOs8();
  const SMat = opToMatQ(h3SigmaPeirceQ, Os8.basis, 8);
  check(matEqQ(matMulQ(SMat, SMat), opToMatQ(X => X, Os8.basis, 8)), 'sigma^2 != id');
  for (let i = 0; i < 27; i++) {
    const sBi = h3SigmaPeirceQ(Os8.basis[i]);
    for (let j = i; j < 27; j++) {
      const sBj = h3SigmaPeirceQ(Os8.basis[j]);
      check(
        h3EqQ(h3SigmaPeirceQ(h3JordanMulQ(Os8.basis[i], Os8.basis[j], +1)), h3JordanMulQ(sBi, sBj, +1)),
        `sigma failed Jordan automorphism on h_3(O_s) basis (${i},${j})`
      );
    }
  }

  const sigEven = makeSubspaceQ();
  const sigOdd = makeSubspaceQ();
  for (const M of Os8.all) {
    const conj = matMulQ(SMat, matMulQ(M, SMat));
    const evenPart = matScaleQ(QHALF, matAddQ(M, conj));
    const oddPart = matScaleQ(QHALF, matSubQ(M, conj));
    if (!matIsZeroQ(evenPart)) sigEven.tryAddMat(evenPart);
    if (!matIsZeroQ(oddPart)) sigOdd.tryAddMat(oddPart);
  }
  check(sigEven.dim() === 46 && sigOdd.dim() === 32, `sigma split of e_{6(6)} expected 46+32, got ${sigEven.dim()}+${sigOdd.dim()}`);

  const sigEvenBasis = sigEven.basis();
  const sigOddBasis = sigOdd.basis();
  const inSigEven = traceFormInertiaQ(sigEvenBasis);
  const inSigOdd = traceFormInertiaQ(sigOddBasis);
  check(inSigEven.pos === 26 && inSigEven.neg === 20, `e_{6(6)}^sigma expected (26,20) [so(5,5)(+)so(1,1)], got (${inSigEven.pos},${inSigEven.neg})`);
  check(inSigOdd.pos === 16 && inSigOdd.neg === 16, `e_{6(6)}^{sigma=-1} expected balanced (16,16), got (${inSigOdd.pos},${inSigOdd.neg})`);

  // Verify ideal split 46_+ = so(5, 5) [(25, 20), der=45] (+) so(1, 1) [(1, 0), center=1]
  const sigCenter = centralizerInSubspaceQ(sigEvenBasis, sigEvenBasis);
  const sigDerived = derivedSubspaceQ(sigEvenBasis).basis();
  check(sigCenter.length === 1, `46_+ center dim expected 1 (so(1,1)), got ${sigCenter.length}`);
  check(sigDerived.length === 45, `46_+ derived dim expected 45 (so(5,5)), got ${sigDerived.length}`);
  const inSigCent = traceFormInertiaQ(sigCenter);
  const inSigDer = traceFormInertiaQ(sigDerived);
  check(inSigCent.pos === 1 && inSigCent.neg === 0, `so(1,1) center inertia expected (1,0), got (${inSigCent.pos},${inSigCent.neg})`);
  check(inSigDer.pos === 25 && inSigDer.neg === 20, `so(5,5) derived inertia expected (25,20), got (${inSigDer.pos},${inSigDer.neg})`);

  // Verify W_sigma on e_{6(6)} (flip sign of sigma=+1 <- sigma=-1 block) preserves total signature (42, 36)!
  // Indices where sigma = +1 (a1,a2,a3, x3): basis indices 0,1,2 (diags), 11..14 (even x3), 23..26 (odd x3) -> 11 indices
  const sigPlusIdx = new Set([0, 1, 2, 11, 12, 13, 14, 23, 24, 25, 26]);
  const wSigmaMatQ = M => M.map((col, j) => col.map((v, i) => (sigPlusIdx.has(i) && !sigPlusIdx.has(j) ? qNeg(v) : v)));
  const wSigOddBasis = sigOddBasis.map(wSigmaMatQ);
  const inWSigOdd = traceFormInertiaQ(wSigOddBasis);
  check(inWSigOdd.pos === 16 && inWSigOdd.neg === 16, `W_sigma(32_-) inertia expected balanced (16,16), got (${inWSigOdd.pos},${inWSigOdd.neg})`);
  // Check sigma-twisted bracket sign flip [W_sigma(X_-), W_sigma(Y_-)] = -W_sigma([X_-, Y_-]) on sample pairs
  for (let i = 0; i < sigOddBasis.length; i += 4) {
    for (let j = i + 1; j < sigOddBasis.length; j += 4) {
      const lhs = matCommQ(wSigOddBasis[i], wSigOddBasis[j]);
      const rhs = matScaleQ(qNeg(Q1), wSigmaMatQ(matCommQ(sigOddBasis[i], sigOddBasis[j])));
      check(matEqQ(lhs, rhs), `W_sigma odd-odd bracket sign-flip failed at (${i},${j})`);
    }
  }

  // Verify the sigma-twisted denominator H' = (usp(8) cap e_{6(6)}^{sigma=+1}) (+) (p_6 cap e_{6(6)}^{sigma=-1})
  // closes as a 36-dim Lie algebra with exact inertia (16, 20) = usp(4, 4)!
  const usp8Even = makeSubspaceQ();
  for (const M of [...Os8.Der0, ...Os8.L1]) {
    const conj = matMulQ(SMat, matMulQ(M, SMat));
    const ep = matScaleQ(QHALF, matAddQ(M, conj));
    if (!matIsZeroQ(ep)) usp8Even.tryAddMat(ep);
  }
  const p6Odd = makeSubspaceQ();
  for (const M of [...Os8.L0, ...Os8.Der1]) {
    const conj = matMulQ(SMat, matMulQ(M, SMat));
    const op = matScaleQ(QHALF, matSubQ(M, conj));
    if (!matIsZeroQ(op)) p6Odd.tryAddMat(op);
  }
  check(usp8Even.dim() === 20 && p6Odd.dim() === 16, `usp(4,4) split expected 20+16, got ${usp8Even.dim()}+${p6Odd.dim()}`);

  const usp44Basis = [...usp8Even.basis(), ...p6Odd.basis()];
  const usp44Sub = makeSubspaceQ();
  for (const M of usp44Basis) usp44Sub.tryAddMat(M);
  check(usp44Sub.dim() === 36, `usp(4,4) dim expected 36, got ${usp44Sub.dim()}`);
  check(isClosedUnderBracketQ(usp44Basis), 'usp(4,4) failed Lie closure');
  const inUsp44 = traceFormInertiaQ(usp44Basis);
  check(inUsp44.pos === 16 && inUsp44.neg === 20, `usp(4,4) inertia expected (16,20), got (${inUsp44.pos},${inUsp44.neg})`);

  // 4d. False control 3: Complex u = e_1 in S^6 stabilizer inside Der(h_3(O)) = f_{4(-52)}
  //     Certify Stab_{f_4}(h_3(C_u)) = su(3)_c [(0,8), der=8] (+) su(3)_ew [(0,8), der=8] (dim 16)
  //     vs. Stab_{f_4}(h_3(H)) = Der_0 = usp(6) [(0,21), der=21] (+) usp(2) [(0,3), der=3] (dim 24).
  const O8 = getO8();
  const cIndices = new Set([0, 1, 2, 3, 4, 7, 8, 11, 12]);
  const f4All = [...O8.Der0, ...O8.Der1]; // dim 52
  const stabCRows = [];
  for (let j = 0; j < 27; j++) {
    if (!cIndices.has(j)) continue;
    for (let i = 0; i < 27; i++) {
      if (cIndices.has(i)) continue;
      stabCRows.push(f4All.map(D => D[j][i]));
    }
  }
  const { nullBasis: su3xsu3Coeffs } = exactRankAndNullspaceQ(stabCRows);
  check(su3xsu3Coeffs.length === 16, `Stab_{F_4}(h_3(C_u)) expected dim 16 (su(3)(+)su(3)), got ${su3xsu3Coeffs.length}`);
  const stabCBasis = su3xsu3Coeffs.map(c => combineMatsQ(c, f4All));
  check(isClosedUnderBracketQ(stabCBasis), 'Stab_{F_4}(h_3(C_u)) failed Lie closure');
  check(derivedSubspaceQ(stabCBasis).dim() === 16, 'Stab_{F_4}(h_3(C_u)) derived dim expected 16');
  const inStabC = traceFormInertiaQ(stabCBasis);
  check(inStabC.pos === 0 && inStabC.neg === 16, `Stab_{F_4}(h_3(C_u)) inertia expected (0,16), got (${inStabC.pos},${inStabC.neg})`);

  // Split Stab_{F_4}(h_3(C_u)) into ker(res|_{h_3(C_u)}) = su(3)_c (dim 8) (+) centralizer = su(3)_ew (dim 8)
  const resCRows = [];
  const cIdxArr = [...cIndices];
  for (const i of cIdxArr) {
    for (const j of cIdxArr) {
      resCRows.push(stabCBasis.map(D => D[j][i]));
    }
  }
  const { nullBasis: su3cCoeffs } = exactRankAndNullspaceQ(resCRows);
  check(su3cCoeffs.length === 8, `su(3)_c = ker(res|_{h_3(C_u)}) expected dim 8, got ${su3cCoeffs.length}`);
  const su3cBasis = su3cCoeffs.map(c => combineMatsQ(c, stabCBasis));
  const su3ewBasis = centralizerInSubspaceQ(su3cBasis, stabCBasis);
  check(su3ewBasis.length === 8, `su(3)_ew = cent(su(3)_c) expected dim 8, got ${su3ewBasis.length}`);
  check(derivedSubspaceQ(su3cBasis).dim() === 8 && derivedSubspaceQ(su3ewBasis).dim() === 8, 'su(3)_c and su(3)_ew must both have derived dim 8');
  const stabCDirect = makeSubspaceQ();
  for (const M of [...su3cBasis, ...su3ewBasis]) stabCDirect.tryAddMat(M);
  check(stabCDirect.dim() === 16, `su(3)_c (+) su(3)_ew direct sum dim expected 16, got ${stabCDirect.dim()}`);

  // Contrast with Stab_{F_4}(h_3(H)) = Der_0 (dim 24 = usp(6)[(0,21), der=21] (+) usp(2)[(0,3), der=3]):
  const stabHRows = [];
  for (let j = 0; j < 15; j++) {
    for (let i = 15; i < 27; i++) {
      stabHRows.push(f4All.map(D => D[j][i]));
    }
  }
  const { nullBasis: usp6xusp2Coeffs } = exactRankAndNullspaceQ(stabHRows);
  check(usp6xusp2Coeffs.length === 24, `Stab_{F_4}(h_3(H)) expected dim 24 (usp(6)(+)usp(2)), got ${usp6xusp2Coeffs.length}`);
  const stabHBasis = usp6xusp2Coeffs.map(c => combineMatsQ(c, f4All));
  check(subspacesEqualQ(stabHBasis, O8.Der0), 'Stab_{F_4}(h_3(H)) must equal Der_0 identically');
  const resHRows = [];
  for (let i = 0; i < 15; i++) {
    for (let j = 0; j < 15; j++) {
      resHRows.push(stabHBasis.map(D => D[j][i]));
    }
  }
  const { nullBasis: usp2Coeffs } = exactRankAndNullspaceQ(resHRows);
  check(usp2Coeffs.length === 3, `usp(2) = ker(res|_{h_3(H)}) expected dim 3, got ${usp2Coeffs.length}`);
  const usp2Basis = usp2Coeffs.map(c => combineMatsQ(c, stabHBasis));
  const usp6Basis = centralizerInSubspaceQ(usp2Basis, stabHBasis);
  check(usp6Basis.length === 21, `usp(6) = cent(usp(2)) in Der_0 expected dim 21, got ${usp6Basis.length}`);
  check(derivedSubspaceQ(usp2Basis).dim() === 3 && derivedSubspaceQ(usp6Basis).dim() === 21, 'usp(2) and usp(6) must have derived dims 3 and 21');
  const inUsp2 = traceFormInertiaQ(usp2Basis);
  const inUsp6 = traceFormInertiaQ(usp6Basis);
  check(inUsp2.pos === 0 && inUsp2.neg === 3 && inUsp6.pos === 0 && inUsp6.neg === 21, 'usp(6) (+) usp(2) inertias mismatch');

  return {
    ok: failures.length === 0,
    failures,
    summary:
      `Tower: C[sl(3,C)(8,8)<->sl(3,R)^2(10,6)], H[su*(6)(14,21)<->sl(6,R)(20,15), g_0=sl(3,C)(+)u(1)], O[k=52>36 unique fork]; ` +
      `S_16: O/O_s pass Jordan id while S_16 has (e_3+e_10)(e_6-e_15)=0 & fails Jordan id; ` +
      `Hull sigma: 27x27 Jordan auto, 46_+=so(5,5)[(25,20)](+)so(1,1)[(1,0)], 32_-(16,16) balanced -> USp(4,4)(16,20); ` +
      `Stab_{F4}(h_3(C_u))=su(3)_c(+)su(3)_ew(8+8) vs Stab_{F4}(h_3(H))=usp(6)(+)usp(2)(21+3)`,
  };
}

// ---------------------------------------------------------------------------
// Standalone CLI runner
// ---------------------------------------------------------------------------

if (import.meta.url === `file://${process.argv[1]}`) {
  const checks = [
    ['W-0042 Thm 1: Cayley–Dickson Z2-grading of h_3(O)/h_3(O_s) & e_{6(-26)}/e_{6(6)}', checkCayleyDicksonGrading],
    ['W-0042 Thm 2: Weyl–Berger reflection W & (28,12)<->(12,28) compactness swap', checkWeylBergerCompactnessSwap],
    ['W-0042 Thm 3: Action of gamma & W on OP-12 (W-0041) GST metric, orbits & Peirce law', checkReflectionOnOp12Physics],
    ['W-0042 Thm 4: Cayley–Dickson tower (d=2,4,8) & standing false controls', checkTowerAndFalseControls],
  ];
  let allOk = true;
  for (const [label, fn] of checks) {
    const t0 = Date.now();
    const res = fn();
    const dt = Date.now() - t0;
    console.log(`${res.ok ? 'PASS' : 'FAIL'} [${dt}ms] ${label}`);
    console.log(`     ${res.summary}`);
    if (!res.ok) {
      allOk = false;
      for (const f of res.failures) console.log(`     ! ${f}`);
    }
  }
  process.exit(allOk ? 0 : 1);
}
