// Thread P Track 2: Mixed-State det(X) > 0 Brane & Black-Hole Interpretation (OP-12; W-0041)
//
// Exact BigInt rational, Lie-algebra stabilizer, and randomized adversarial
// verifications for notes/mixed-state-branes-and-attractors.md:
//   1. Theorem 1 (Rank & signature stratification of h_3(K) under Str_0 vs. split
//      h_3(O_s): why det(X) > 0 splits into 1/2-BPS (+,+,+) with compact F_{4(-52)}
//      vs. non-BPS (+,-,-) with F_{4(-20)} under E_{6(-26)}, and collapses to a
//      single connected 1/8-BPS orbit E_{6(6)}/F_{4(4)} via an explicit path in
//      E_{6(6)}^0 sending diag(1,1,1) -> diag(-1,-1,1)).
//   2. Theorem 2 (Non-associative Peirce–Schur complement det(X) = gamma det(A -
//      gamma^{-1} psi psi^dagger), Spin_0(n+1,1)-covariant massive-state kinematics,
//      and Sylvester positivity criterion vs. sedenions S_16 and split O_s).
//   3. Theorem 3 (5D N=2 black-hole attractor potential V_BH(Q, h) = 3 Tr(Q, P(h)Q)
//      = 3 ||P(h^{1/2})Q||_F^2 IS Jordan–Lüders whitening: unique 0-moduli attractor
//      on Pistol's (+,+,+) cone vs. 16 exact all-orders flat moduli V_{1/2}(e_1)
//      generating F_{4(-20)}/Spin(9) on (+,-,-) via Shirshov–Cohn P(e^{tY}) = exp(2tL_Y),
//      plus rank-2 runaway and indefinite split h_3(O_s) metric controls).
//   4. Theorem 4 (Bekenstein–Hawking cubic entropy S_BH = pi sqrt(det X) vs. Jordan
//      von Neumann entropy S_vN, and the octonionic Hadamard / Peirce Second Law
//      det(Phi(X)) >= det(X) on h_3(K)^+ vs. exact-Q violations on non-BPS (+,-,-)
//      and split h_3(O_s)).

import { FANO } from './octonions.mjs';
import { Q, h3JordanMul, h3QuadRep } from './post-lob.mjs';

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
const qNum = ([a, b]) => Number(a) / Number(b);

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s;
  };
}

// ---------------------------------------------------------------------------
// Exact octonion table (matches octonions.mjs / post-lob.mjs / one-summit-cone.mjs)
// ---------------------------------------------------------------------------

const OCT_TABLE = (() => {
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

const octZeroQ = () => Array.from({ length: 8 }, () => Q0);
const octRealQ = r => [r, Q0, Q0, Q0, Q0, Q0, Q0, Q0];
const octAddQ = (x, y) => x.map((v, i) => qAdd(v, y[i]));
const octSubQ = (x, y) => x.map((v, i) => qSub(v, y[i]));
const octScaleQ = (s, x) => x.map(v => qMul(s, v));
const octConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
const octEqQ = (x, y) => x.every((v, i) => qEq(v, y[i]));

function octMulQ(x, y) {
  const out = octZeroQ();
  for (let i = 0; i < 8; i++) {
    if (qIsZero(x[i])) continue;
    for (let j = 0; j < 8; j++) {
      if (qIsZero(y[j])) continue;
      const [s, k] = OCT_TABLE[i][j];
      const prod = qMul(x[i], y[j]);
      out[k] = s > 0 ? qAdd(out[k], prod) : qSub(out[k], prod);
    }
  }
  return out;
}

function octNormQ(x) {
  let acc = Q0;
  for (let i = 0; i < 8; i++) acc = qAdd(acc, qMul(x[i], x[i]));
  return acc;
}

// Floating-point octonions for numerical exponential / adversarial sweeps
const octMulF = (x, y) => {
  const out = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 8; i++) {
    if (x[i] === 0) continue;
    for (let j = 0; j < 8; j++) {
      if (y[j] === 0) continue;
      const [s, k] = OCT_TABLE[i][j];
      out[k] += s * x[i] * y[j];
    }
  }
  return out;
};
const octConjF = x => [x[0], -x[1], -x[2], -x[3], -x[4], -x[5], -x[6], -x[7]];
const octAddF = (x, y) => x.map((v, i) => v + y[i]);
const octSubF = (x, y) => x.map((v, i) => v - y[i]);
const octScaleF = (s, x) => x.map(v => s * v);
const octNormF = x => x.reduce((a, v) => a + v * v, 0);

// ---------------------------------------------------------------------------
// Split octonions O_s via Cayley–Dickson on H with l^2 = +1
//   (a, b)(c, d) = (ac + d̄ b, d a + b c̄), conj(a, b) = (ā, -b),
//   N_{O_s}(a, b) = |a|^2 - |b|^2 (signature (4, 4)).
// ---------------------------------------------------------------------------

function quatMulQ(a, b) {
  const [a0, a1, a2, a3] = a;
  const [b0, b1, b2, b3] = b;
  const m = qMul, add = qAdd, sub = qSub;
  return [
    sub(sub(sub(m(a0, b0), m(a1, b1)), m(a2, b2)), m(a3, b3)),
    sub(add(add(m(a0, b1), m(a1, b0)), m(a2, b3)), m(a3, b2)),
    add(sub(add(m(a0, b2), m(a2, b0)), m(a1, b3)), m(a3, b1)),
    sub(add(add(m(a0, b3), m(a3, b0)), m(a1, b2)), m(a2, b1)),
  ];
}
const quatConjQ = ([a0, a1, a2, a3]) => [a0, qNeg(a1), qNeg(a2), qNeg(a3)];
const quatAddQ = (a, b) => a.map((v, i) => qAdd(v, b[i]));

function splitOctMulQ(x, y) {
  const a = x.slice(0, 4), b = x.slice(4, 8);
  const c = y.slice(0, 4), d = y.slice(4, 8);
  const p1 = quatAddQ(quatMulQ(a, c), quatMulQ(quatConjQ(d), b));
  const p2 = quatAddQ(quatMulQ(d, a), quatMulQ(b, quatConjQ(c)));
  return [...p1, ...p2];
}
const splitOctConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
function splitOctNormQ(x) {
  let acc = Q0;
  for (let i = 0; i < 4; i++) acc = qAdd(acc, qMul(x[i], x[i]));
  for (let i = 4; i < 8; i++) acc = qSub(acc, qMul(x[i], x[i]));
  return acc;
}

// ---------------------------------------------------------------------------
// Sedenions S_16 via Cayley–Dickson on O with gamma = -1
// ---------------------------------------------------------------------------

function sedMulQ(x, y) {
  const a = x.slice(0, 8), b = x.slice(8, 16);
  const c = y.slice(0, 8), d = y.slice(8, 16);
  const p1 = octSubQ(octMulQ(a, c), octMulQ(octConjQ(d), b));
  const p2 = octAddQ(octMulQ(d, a), octMulQ(b, octConjQ(c)));
  return [...p1, ...p2];
}
const sedConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
function sedNormQ(x) {
  let acc = Q0;
  for (let i = 0; i < 16; i++) acc = qAdd(acc, qMul(x[i], x[i]));
  return acc;
}
function sedUnitQ(idx) {
  const out = Array.from({ length: 16 }, () => Q0);
  out[idx] = Q1;
  return out;
}

// ---------------------------------------------------------------------------
// Exact h_3(O) and h_3(O_s) operations (matching post-lob.mjs convention:
//   X = { a: [a1, a2, a3], x: [x1, x2, x3] }
//   where x1 = X_{23}, x2 = X_{31}, x3 = X_{12}, so matrix is
//     [[a1,   x3,   x2bar],
//      [x3bar, a2,  x1   ],
//      [x2,   x1bar, a3  ]]
//   Note: in Peirce (A, psi, gamma) notation from W-0040:
//     A = [[a1, x3], [x3bar, a2]], psi = (u, v)^T = (x2bar, x1)^T, gamma = a3,
//     and Re(x3 * v * ubar) = Re(x3 * x1 * x2) = Re(x1 * x2 * x3).)
// ---------------------------------------------------------------------------

function makeH3(a1, a2, a3, x1, x2, x3) {
  return { a: [a1, a2, a3], x: [x1, x2, x3] };
}
function h3DiagQ(a1, a2, a3) {
  return makeH3(a1, a2, a3, octZeroQ(), octZeroQ(), octZeroQ());
}
function h3AddQ(X, Y) {
  return {
    a: X.a.map((v, i) => qAdd(v, Y.a[i])),
    x: X.x.map((v, i) => octAddQ(v, Y.x[i])),
  };
}
function h3SubQ(X, Y) {
  return {
    a: X.a.map((v, i) => qSub(v, Y.a[i])),
    x: X.x.map((v, i) => octSubQ(v, Y.x[i])),
  };
}
function h3ScaleQ(s, X) {
  return {
    a: X.a.map(v => qMul(s, v)),
    x: X.x.map(v => octScaleQ(s, v)),
  };
}
function h3EqQ(X, Y) {
  return X.a.every((v, i) => qEq(v, Y.a[i])) && X.x.every((v, i) => octEqQ(v, Y.x[i]));
}
function h3TraceQ(X) {
  return qAdd(qAdd(X.a[0], X.a[1]), X.a[2]);
}
function h3InnerQ(X, Y) {
  let acc = Q0;
  for (let i = 0; i < 3; i++) acc = qAdd(acc, qMul(X.a[i], Y.a[i]));
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 8; k++) {
      acc = qAdd(acc, qMul(Q2, qMul(X.x[i][k], Y.x[i][k])));
    }
  }
  return acc;
}

function h3DetQ(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const n1 = octNormQ(x1), n2 = octNormQ(x2), n3 = octNormQ(x3);
  const triple = octMulQ(octMulQ(x1, x2), x3)[0]; // Re((x1 x2) x3) = Re(x1 (x2 x3))
  let res = qMul(qMul(a1, a2), a3);
  res = qAdd(res, qMul(Q2, triple));
  res = qSub(res, qMul(a1, n1));
  res = qSub(res, qMul(a2, n2));
  res = qSub(res, qMul(a3, n3));
  return res;
}

function h3AdjointQ(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  return {
    a: [
      qSub(qMul(a2, a3), octNormQ(x1)),
      qSub(qMul(a3, a1), octNormQ(x2)),
      qSub(qMul(a1, a2), octNormQ(x3)),
    ],
    x: [
      octSubQ(octConjQ(octMulQ(x2, x3)), octScaleQ(a1, x1)),
      octSubQ(octConjQ(octMulQ(x3, x1)), octScaleQ(a2, x2)),
      octSubQ(octConjQ(octMulQ(x1, x2)), octScaleQ(a3, x3)),
    ],
  };
}

function h3InvQ(X) {
  const d = h3DetQ(X);
  return h3ScaleQ(qDiv(Q1, d), h3AdjointQ(X));
}

function h3PeirceDecohereQ(X) {
  return h3DiagQ(X.a[0], X.a[1], X.a[2]);
}

// Split h_3(O_s) Jordan multiplication, quadratic representation, det, inner product
function h3SplitJordanMulQ(X, Y) {
  const [a1, a2, a3] = X.a, [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x, [y1, y2, y3] = Y.x;
  const reProd = (u, v) => splitOctMulQ(u, splitOctConjQ(v))[0];
  const aOut = [
    qAdd(qMul(a1, b1), qAdd(reProd(x3, y3), reProd(x2, y2))),
    qAdd(qMul(a2, b2), qAdd(reProd(x3, y3), reProd(x1, y1))),
    qAdd(qMul(a3, b3), qAdd(reProd(x2, y2), reProd(x1, y1))),
  ];
  const half = QHALF;
  const xOut = [
    octAddQ(
      octScaleQ(half, octAddQ(octScaleQ(qAdd(a2, a3), y1), octScaleQ(qAdd(b2, b3), x1))),
      octScaleQ(half, octAddQ(
        splitOctConjQ(splitOctMulQ(x2, y3)),
        splitOctConjQ(splitOctMulQ(y2, x3))
      ))
    ),
    octAddQ(
      octScaleQ(half, octAddQ(octScaleQ(qAdd(a3, a1), y2), octScaleQ(qAdd(b3, b1), x2))),
      octScaleQ(half, octAddQ(
        splitOctConjQ(splitOctMulQ(x3, y1)),
        splitOctConjQ(splitOctMulQ(y3, x1))
      ))
    ),
    octAddQ(
      octScaleQ(half, octAddQ(octScaleQ(qAdd(a1, a2), y3), octScaleQ(qAdd(b1, b2), x3))),
      octScaleQ(half, octAddQ(
        splitOctConjQ(splitOctMulQ(x1, y2)),
        splitOctConjQ(splitOctMulQ(y1, x2))
      ))
    ),
  ];
  return { a: aOut, x: xOut };
}

function h3SplitQuadRepQ(A, X) {
  const AX = h3SplitJordanMulQ(A, X);
  const A2 = h3SplitJordanMulQ(A, A);
  return h3SubQ(h3ScaleQ(Q2, h3SplitJordanMulQ(A, AX)), h3SplitJordanMulQ(A2, X));
}

function h3SplitDetQ(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const n1 = splitOctNormQ(x1), n2 = splitOctNormQ(x2), n3 = splitOctNormQ(x3);
  const triple = splitOctMulQ(splitOctMulQ(x1, x2), x3)[0];
  let res = qMul(qMul(a1, a2), a3);
  res = qAdd(res, qMul(Q2, triple));
  res = qSub(res, qMul(a1, n1));
  res = qSub(res, qMul(a2, n2));
  res = qSub(res, qMul(a3, n3));
  return res;
}

function h3SplitInnerQ(X, Y) {
  let acc = Q0;
  for (let i = 0; i < 3; i++) acc = qAdd(acc, qMul(X.a[i], Y.a[i]));
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 4; k++) acc = qAdd(acc, qMul(Q2, qMul(X.x[i][k], Y.x[i][k])));
    for (let k = 4; k < 8; k++) acc = qSub(acc, qMul(Q2, qMul(X.x[i][k], Y.x[i][k])));
  }
  return acc;
}

// ---------------------------------------------------------------------------
// Basis & exact rational linear algebra for h_3(K) (d in {1, 2, 4, 8})
// ---------------------------------------------------------------------------

function basisForH3(d) {
  const basis = [];
  for (let i = 0; i < 3; i++) {
    const a = [Q0, Q0, Q0];
    a[i] = Q1;
    basis.push({ a, x: [octZeroQ(), octZeroQ(), octZeroQ()] });
  }
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < d; k++) {
      const x = [octZeroQ(), octZeroQ(), octZeroQ()];
      x[slot][k] = Q1;
      basis.push({ a: [Q0, Q0, Q0], x });
    }
  }
  return basis;
}

function h3ToVecQ(X, d) {
  const v = [...X.a];
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < d; k++) v.push(X.x[slot][k]);
  }
  return v;
}

function vecToH3Q(v, d) {
  const a = [v[0], v[1], v[2]];
  const x = [octZeroQ(), octZeroQ(), octZeroQ()];
  let p = 3;
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < d; k++) x[slot][k] = v[p++];
  }
  return { a, x };
}

function basisForTracelessH3(d) {
  const basis = [];
  basis.push(h3DiagQ(Q1, qNeg(Q1), Q0));
  basis.push(h3DiagQ(Q1, Q0, qNeg(Q1)));
  for (let slot = 0; slot < 3; slot++) {
    for (let k = 0; k < d; k++) {
      const x = [octZeroQ(), octZeroQ(), octZeroQ()];
      x[slot][k] = Q1;
      basis.push({ a: [Q0, Q0, Q0], x });
    }
  }
  return basis;
}

// Exact rational Gaussian elimination: rank and nullspace basis of m x n matrix M
function exactRankAndNullspace(M) {
  const m = M.length;
  const n = M[0].length;
  const A = M.map(row => row.slice());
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
    for (let i = 0; i < pivotCols.length; i++) {
      vec[pivotCols[i]] = qNeg(A[i][col]);
    }
    nullBasis.push(vec);
  }
  return { rank: pivotCols.length, nullBasis };
}

// Exact basis of inner derivations Der(h_3(K)) = span{[L_A, L_B]} over Q
// (For every semisimple Jordan algebra over char 0, all derivations are inner.)
function buildDerBasisQ(d, isSplit = false) {
  const B = basisForH3(d);
  const N = B.length;
  const mul = isSplit ? h3SplitJordanMulQ : h3JordanMul;

  // Build matrix of [L_A, L_B] as N x N matrix flattened to N^2 column,
  // selecting a linearly independent basis directly via incremental row reduction.
  const pivotRows = []; // list of { col, vec } in RREF
  const derOps = [];

  function tryAddOperator(applyFn) {
    // Represent operator as vector of length N*N (columns = applyFn(B[j]))
    const cols = B.map(bj => h3ToVecQ(applyFn(bj), d));
    const flat = new Array(N * N);
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) flat[j * N + i] = cols[j][i];
    }
    // Reduce against existing pivots
    const reduced = flat.slice();
    for (const p of pivotRows) {
      const f = reduced[p.col];
      if (!qIsZero(f)) {
        for (let k = p.col; k < N * N; k++) {
          if (!qIsZero(p.vec[k])) reduced[k] = qSub(reduced[k], qMul(f, p.vec[k]));
        }
      }
    }
    let firstNz = -1;
    for (let k = 0; k < N * N; k++) {
      if (!qIsZero(reduced[k])) { firstNz = k; break; }
    }
    if (firstNz === -1) return false;
    const inv = qDiv(Q1, reduced[firstNz]);
    for (let k = firstNz; k < N * N; k++) {
      if (!qIsZero(reduced[k])) reduced[k] = qMul(reduced[k], inv);
    }
    pivotRows.push({ col: firstNz, vec: reduced });
    derOps.push(cols);
    return true;
  }

  const targetDim = d === 1 ? 3 : d === 2 ? 8 : d === 4 ? 21 : 52;
  // Generate [L_{B[i]}, L_{B[j]}] systematically
  for (let i = 0; i < N && derOps.length < targetDim; i++) {
    for (let j = i + 1; j < N && derOps.length < targetDim; j++) {
      const Bi = B[i], Bj = B[j];
      tryAddOperator(X => h3SubQ(mul(Bi, mul(Bj, X)), mul(Bj, mul(Bi, X))));
    }
  }
  return derOps; // array of operators, each N columns (basis images in R^N)
}

function applyMatVecQ(cols, v) {
  const N = v.length;
  const out = Array.from({ length: N }, () => Q0);
  for (let j = 0; j < N; j++) {
    if (qIsZero(v[j])) continue;
    for (let i = 0; i < N; i++) {
      if (!qIsZero(cols[j][i])) out[i] = qAdd(out[i], qMul(v[j], cols[j][i]));
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Floating-point h_3(O) helpers for exponential, eigenvalues, adversarial checks
// ---------------------------------------------------------------------------

function h3ToFloat(X) {
  return {
    a: X.a.map(qNum),
    x: X.x.map(o => o.map(qNum)),
  };
}
function h3AddF(X, Y) {
  return {
    a: X.a.map((v, i) => v + Y.a[i]),
    x: X.x.map((v, i) => octAddF(v, Y.x[i])),
  };
}
function h3SubF(X, Y) {
  return {
    a: X.a.map((v, i) => v - Y.a[i]),
    x: X.x.map((v, i) => octSubF(v, Y.x[i])),
  };
}
function h3ScaleF(s, X) {
  return {
    a: X.a.map(v => s * v),
    x: X.x.map(v => octScaleF(s, v)),
  };
}
function h3JordanMulF(X, Y) {
  const [a1, a2, a3] = X.a, [b1, b2, b3] = Y.a;
  const [x1, x2, x3] = X.x, [y1, y2, y3] = Y.x;
  const reP = (u, v) => u.reduce((s, val, k) => s + val * v[k], 0);
  const aOut = [
    a1 * b1 + reP(x3, y3) + reP(x2, y2),
    a2 * b2 + reP(x3, y3) + reP(x1, y1),
    a3 * b3 + reP(x2, y2) + reP(x1, y1),
  ];
  const xOut = [
    octAddF(
      octScaleF(0.5, octAddF(octScaleF(a2 + a3, y1), octScaleF(b2 + b3, x1))),
      octScaleF(0.5, octAddF(octConjF(octMulF(x2, y3)), octConjF(octMulF(y2, x3))))
    ),
    octAddF(
      octScaleF(0.5, octAddF(octScaleF(a3 + a1, y2), octScaleF(b3 + b1, x2))),
      octScaleF(0.5, octAddF(octConjF(octMulF(x3, y1)), octConjF(octMulF(y3, x1))))
    ),
    octAddF(
      octScaleF(0.5, octAddF(octScaleF(a1 + a2, y3), octScaleF(b1 + b2, x3))),
      octScaleF(0.5, octAddF(octConjF(octMulF(x1, y2)), octConjF(octMulF(y1, x2))))
    ),
  ];
  return { a: aOut, x: xOut };
}
function h3QuadRepF(A, X) {
  return h3SubF(
    h3ScaleF(2, h3JordanMulF(A, h3JordanMulF(A, X))),
    h3JordanMulF(h3JordanMulF(A, A), X)
  );
}
function h3InnerF(X, Y) {
  let s = X.a[0] * Y.a[0] + X.a[1] * Y.a[1] + X.a[2] * Y.a[2];
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 8; k++) s += 2 * X.x[i][k] * Y.x[i][k];
  }
  return s;
}
function h3DetF(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const triple = octMulF(octMulF(x1, x2), x3)[0];
  return a1 * a2 * a3 + 2 * triple - a1 * octNormF(x1) - a2 * octNormF(x2) - a3 * octNormF(x3);
}
function h3TraceF(X) { return X.a[0] + X.a[1] + X.a[2]; }
function h3S2F(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  return a1 * a2 + a2 * a3 + a3 * a1 - octNormF(x1) - octNormF(x2) - octNormF(x3);
}
function h3IdF() {
  const z = [0, 0, 0, 0, 0, 0, 0, 0];
  return { a: [1, 1, 1], x: [z.slice(), z.slice(), z.slice()] };
}
function h3ExpF(Y, terms = 26) {
  let sum = h3IdF();
  let pow = h3IdF();
  let fact = 1;
  for (let n = 1; n <= terms; n++) {
    pow = h3JordanMulF(pow, Y);
    fact *= n;
    sum = h3AddF(sum, h3ScaleF(1 / fact, pow));
  }
  return sum;
}
function h3Exp2LYF(Y, Q0F, terms = 28) {
  let sum = Q0F;
  let cur = Q0F;
  let fact = 1;
  for (let n = 1; n <= terms; n++) {
    cur = h3ScaleF(2, h3JordanMulF(Y, cur));
    fact *= n;
    sum = h3AddF(sum, h3ScaleF(1 / fact, cur));
  }
  return sum;
}
function h3DiffNormF(X, Y) {
  const D = h3SubF(X, Y);
  return Math.sqrt(Math.max(0, h3InnerF(D, D)));
}

// Solve cubic lambda^3 - tr*lambda^2 + s2*lambda - det = 0 for real eigenvalues of X in h_3(O)
// With lambda = t + tr/3: t^3 + p*t + q = 0 where p = s2 - tr^2/3, q = -2*tr^3/27 + tr*s2/3 - det.
function h3EigenvaluesF(X) {
  const tr = h3TraceF(X);
  const s2 = h3S2F(X);
  const det = h3DetF(X);
  const p = s2 - (tr * tr) / 3;
  const q = -(2 * tr * tr * tr) / 27 + (tr * s2) / 3 - det;
  if (p >= -1e-15) {
    const r = tr / 3;
    return [r, r, r];
  }
  const rho = 2 * Math.sqrt(-p / 3);
  const arg = Math.max(-1, Math.min(1, (3 * q) / (p * rho)));
  const phi = Math.acos(arg) / 3;
  const roots = [
    tr / 3 + rho * Math.cos(phi),
    tr / 3 + rho * Math.cos(phi - (2 * Math.PI) / 3),
    tr / 3 + rho * Math.cos(phi - (4 * Math.PI) / 3),
  ];
  roots.sort((a, b) => b - a);
  return roots;
}

function vonNeumannEntropy(eigs) {
  let s = 0;
  for (const l of eigs) {
    if (l > 1e-15) s -= l * Math.log(l);
  }
  return s;
}

// ---------------------------------------------------------------------------
// Check 1: Theorem 1 — Rank & signature stratification of h_3(K) under Str_0
//          vs. split h_3(O_s) (E_{6(-26)} vs. E_{6(6)})
// ---------------------------------------------------------------------------

export function checkOrbitStratificationAndSplitCollapse() {
  const rng = makeRng(202612131);
  const randQ = () => Q(BigInt((rng() % 7) - 3), BigInt(1 + (rng() % 2)));

  // Expected stabilizer dimensions in Str_0(h_3(K)) for the 5 canonical orbits:
  //   d=1 (SL(3,R), dim 8):   Q1=5 (SO(1,2)⋉R^2), Q2a=3 (SO(2)⋉R^2), Q2b=3 (SO(1,1)⋉R^2), Q3a=3 (SO(3)), Q3b=3 (SO(1,2))
  //   d=2 (SL(3,C), dim 16):  Q1=11 ((SO(1,3)×SO(2))⋉R^4), Q2a=8, Q2b=8, Q3a=8 (SU(3)), Q3b=8 (SU(1,2))
  //   d=4 (SU*(6),  dim 35):  Q1=26 ((SO(1,5)×SO(3))⋉R^8), Q2a=21, Q2b=21, Q3a=21 (USp(6)), Q3b=21 (USp(2,4))
  //   d=8 (E6(-26), dim 78):  Q1=61 (Spin(9,1)⋉R^16), Q2a=52 (Spin(9)⋉R^16), Q2b=52 (Spin(8,1)⋉R^16), Q3a=52 (F4(-52)), Q3b=52 (F4(-20))
  const expected = {
    1: { str0: 8,  der: 3,  Q1: 5,  Q2a: 3,  Q2b: 3,  Q3a: 3,  Q3b: 3,  q3bCompact: 1,  q3bNoncompact: 2  },
    2: { str0: 16, der: 8,  Q1: 11, Q2a: 8,  Q2b: 8,  Q3a: 8,  Q3b: 8,  q3bCompact: 4,  q3bNoncompact: 4  },
    4: { str0: 35, der: 21, Q1: 26, Q2a: 21, Q2b: 21, Q3a: 21, Q3b: 21, q3bCompact: 13, q3bNoncompact: 8  },
    8: { str0: 78, der: 52, Q1: 61, Q2a: 52, Q2b: 52, Q3a: 52, Q3b: 52, q3bCompact: 36, q3bNoncompact: 16 },
  };

  const canonicalOrbits = {
    Q1:  h3DiagQ(Q1, Q0, Q0),
    Q2a: h3DiagQ(Q1, Q1, Q0),
    Q2b: h3DiagQ(Q1, qNeg(Q1), Q0),
    Q3a: h3DiagQ(Q1, Q1, Q1),
    Q3b: h3DiagQ(Q1, qNeg(Q1), qNeg(Q1)),
  };

  let allStabilizerDimsOk = true;
  let allRank3CartanSplitsOk = true;
  const report = {};

  for (const d of [1, 2, 4, 8]) {
    const derOps = buildDerBasisQ(d, false);
    const J0 = basisForTracelessH3(d);
    const N = 3 + 3 * d;
    const str0Dim = derOps.length + J0.length;
    if (derOps.length !== expected[d].der || str0Dim !== expected[d].str0) {
      allStabilizerDimsOk = false;
    }

    // Build L_Y operator images for each Y in J0
    const B = basisForH3(d);
    const lyOps = J0.map(Y => B.map(bj => h3ToVecQ(h3JordanMul(Y, bj), d)));
    const allOps = [...derOps, ...lyOps];

    const dims = {};
    for (const [name, Qel] of Object.entries(canonicalOrbits)) {
      const qVec = h3ToVecQ(Qel, d);
      // Columns of M (N x str0Dim) are T_k(Qel)
      const cols = allOps.map(op => applyMatVecQ(op, qVec));
      const M = Array.from({ length: N }, (_, r) => cols.map(c => c[r]));
      const { nullBasis } = exactRankAndNullspace(M);
      dims[name] = nullBasis.length;
      if (nullBasis.length !== expected[d][name]) allStabilizerDimsOk = false;

      // For Q3a and Q3b, verify exact Cartan compact (Der) vs noncompact (L_{J0}) split
      if (name === 'Q3a') {
        const compCount = nullBasis.filter(v => v.slice(derOps.length).every(qIsZero)).length;
        const noncompCount = nullBasis.filter(v => v.slice(0, derOps.length).every(qIsZero)).length;
        if (compCount !== expected[d].der || noncompCount !== 0) allRank3CartanSplitsOk = false;
      }
      if (name === 'Q3b') {
        // Compute separate nullspaces inside Der and inside L_{J0}
        const Mder = Array.from({ length: N }, (_, r) => derOps.map(op => applyMatVecQ(op, qVec)[r]));
        const Mly = Array.from({ length: N }, (_, r) => lyOps.map(op => applyMatVecQ(op, qVec)[r]));
        const cDim = exactRankAndNullspace(Mder).nullBasis.length;
        const ncDim = exactRankAndNullspace(Mly).nullBasis.length;
        if (cDim !== expected[d].q3bCompact || ncDim !== expected[d].q3bNoncompact ||
            cDim + ncDim !== expected[d].Q3b) {
          allRank3CartanSplitsOk = false;
        }
      }
    }
    report[`d=${d}`] = { derDim: derOps.length, str0Dim, ...dims };
  }

  // False control: split h_3(O_s) and E_{6(6)}^0
  // 1) Construct explicit continuous path a(c, s) = [[c, s*e4, 0], [-s*e4, c, 0], [0, 0, 1]]
  //    with c^2 + s^2 = 1 in h_3(O_s). Since N_{O_s}(e4) = -1, det(a(c, s)) = c^2 - (-s^2) = 1.
  //    At (c, s) = (1, 0): P(a) = id.
  //    At (c, s) = (3/5, 4/5): rational intermediate point on path in E_{6(6)}^0.
  //    At (c, s) = (0, 1): P(a)(I) = a^2 = diag(-1, -1, 1)!!
  const e4 = [Q0, Q0, Q0, Q0, Q1, Q0, Q0, Q0];
  const makePathEl = (c, s) => makeH3(c, c, Q1, octZeroQ(), octZeroQ(), octScaleQ(s, e4));
  const pathPoints = [
    [Q1, Q0],
    [Q(3, 5), Q(4, 5)],
    [Q(5, 13), Q(12, 13)],
    [Q0, Q1],
  ];
  let splitPathDetOneOk = true;
  let splitPathPreservesDetOk = true;
  for (const [c, s] of pathPoints) {
    const a = makePathEl(c, s);
    if (!qEq(h3SplitDetQ(a), Q1)) splitPathDetOneOk = false;
    for (let t = 0; t < 12; t++) {
      const X = makeH3(
        randQ(), randQ(), randQ(),
        Array.from({ length: 8 }, randQ),
        Array.from({ length: 8 }, randQ),
        Array.from({ length: 8 }, randQ)
      );
      if (!qEq(h3SplitDetQ(h3SplitQuadRepQ(a, X)), h3SplitDetQ(X))) {
        splitPathPreservesDetOk = false;
      }
    }
  }
  const aFlip = makePathEl(Q0, Q1);
  const splitFlipsItoIndef = h3EqQ(
    h3SplitQuadRepQ(aFlip, h3DiagQ(Q1, Q1, Q1)),
    h3DiagQ(qNeg(Q1), qNeg(Q1), Q1)
  );

  // Also verify compact obstruction: in compact h_3(O), det(a(c, s)) = c^2 - s^2 hits 0 at c = s
  // and at (0, 1) gives det = -1 (NOT +1; P(a)(I) = diag(1, 1, 1) because e4^2 = -1 in O!).
  const compactAtZeroOne = makeH3(Q0, Q0, Q1, octZeroQ(), octZeroQ(), e4);
  const compactFailsFlip = qEq(h3DetQ(compactAtZeroOne), qNeg(Q1)) &&
    h3EqQ(h3QuadRep(compactAtZeroOne, h3DiagQ(Q1, Q1, Q1)), h3DiagQ(Q1, Q1, Q1));

  // Verify split Str_0(h_3(O_s)) = E_{6(6)} has identical stabilizer dim 52 on Q3a and Q3b
  // AND compute exact Killing/trace signature of F_{4(4)} (24 compact, 28 noncompact: 28 - 24 = +4)
  const splitDerOps = buildDerBasisQ(8, true);
  const splitJ0 = basisForTracelessH3(8);
  const B8 = basisForH3(8);
  const splitLyOps = splitJ0.map(Y => B8.map(bj => h3ToVecQ(h3SplitJordanMulQ(Y, bj), 8)));
  const splitAllOps = [...splitDerOps, ...splitLyOps];
  const splitStabDim = Qel => {
    const qVec = h3ToVecQ(Qel, 8);
    const cols = splitAllOps.map(op => applyMatVecQ(op, qVec));
    const M = Array.from({ length: 27 }, (_, r) => cols.map(c => c[r]));
    return exactRankAndNullspace(M).nullBasis.length;
  };
  const splitStabQ3a = splitStabDim(canonicalOrbits.Q3a);
  const splitStabQ3b = splitStabDim(canonicalOrbits.Q3b);
  const splitStabQ1 = splitStabDim(canonicalOrbits.Q1);
  const splitStabQ2a = splitStabDim(canonicalOrbits.Q2a);
  const splitStabQ2b = splitStabDim(canonicalOrbits.Q2b);
  const splitDimsOk = splitDerOps.length === 52 && splitStabQ3a === 52 && splitStabQ3b === 52 &&
    splitStabQ1 === 61 && splitStabQ2a === 52 && splitStabQ2b === 52;

  // Compute exact Cartan signature of Der(h_3(O_s)) = f_{4(4)} using its adjoint trace form
  // tr(D^2) on the 27-dim representation: compact generators have tr(D^2) < 0, noncompact > 0!
  // On our 52 basis matrices D_p, compute the 52x52 symmetric Gram matrix G_{pq} = Tr_{27}(D_p D_q)
  // and diagonalize by exact rational congruence (Sylvester inertia)!
  const G52 = Array.from({ length: 52 }, () => Array.from({ length: 52 }, () => Q0));
  for (let p = 0; p < 52; p++) {
    for (let q = p; q < 52; q++) {
      let tr = Q0;
      for (let i = 0; i < 27; i++) {
        for (let j = 0; j < 27; j++) {
          const dpji = splitDerOps[p][i][j];
          const dqij = splitDerOps[q][j][i];
          if (!qIsZero(dpji) && !qIsZero(dqij)) tr = qAdd(tr, qMul(dpji, dqij));
        }
      }
      G52[p][q] = tr;
      G52[q][p] = tr;
    }
  }
  const f44Sig = exactSymmetricInertia(G52); // should be { pos: 28, neg: 24, zero: 0 } -> 28 - 24 = +4!
  const f44SigOk = f44Sig.pos === 28 && f44Sig.neg === 24 && f44Sig.zero === 0;

  // Verify Cartan bracket closure [p, p] subset k = so(9) for stab(Q3b) = f_{4(-20)}:
  // for all pairs Y1, Y2 in V_{1/2}(e_1) (16 basis elements in h_3(O)),
  // [L_{Y1}, L_{Y2}](e_1) = 0 (hence [L_{Y1}, L_{Y2}] lies in stab_{f_4}(e_1) = so(9))!
  const vHalfBasis = [];
  for (const slot of [1, 2]) {
    for (let k = 0; k < 8; k++) {
      const x = [octZeroQ(), octZeroQ(), octZeroQ()];
      x[slot][k] = Q1;
      vHalfBasis.push({ a: [Q0, Q0, Q0], x });
    }
  }
  const e1Mat = h3DiagQ(Q1, Q0, Q0);
  const zeroMat = h3DiagQ(Q0, Q0, Q0);
  let f420CartanClosureOk = true;
  for (let i = 0; i < vHalfBasis.length; i++) {
    for (let j = i + 1; j < vHalfBasis.length; j++) {
      const Y1 = vHalfBasis[i], Y2 = vHalfBasis[j];
      const br = h3SubQ(
        h3JordanMul(Y1, h3JordanMul(Y2, e1Mat)),
        h3JordanMul(Y2, h3JordanMul(Y1, e1Mat))
      );
      if (!h3EqQ(br, zeroMat)) f420CartanClosureOk = false;
    }
  }

  // Regression test on singular PSD matrix [[1,1,1],[1,2,3],[1,3,5]] (true inertia {pos:2, neg:0, zero:1})
  const inertiaRegression = exactSymmetricInertia([
    [Q1, Q1, Q1],
    [Q1, Q2, Q3],
    [Q1, Q3, Q(5)],
  ]);
  const inertiaRegressionOk = inertiaRegression.pos === 2 &&
    inertiaRegression.neg === 0 && inertiaRegression.zero === 1;

  const ok = allStabilizerDimsOk && allRank3CartanSplitsOk && f420CartanClosureOk &&
    splitPathDetOneOk && splitPathPreservesDetOk && splitFlipsItoIndef &&
    compactFailsFlip && splitDimsOk && f44SigOk && inertiaRegressionOk;

  return {
    ok,
    report,
    allStabilizerDimsOk,
    allRank3CartanSplitsOk,
    f420CartanClosureOk,
    inertiaRegressionOk,
    splitPathDetOneOk,
    splitPathPreservesDetOk,
    splitFlipsItoIndef,
    compactFailsFlip,
    splitStabDims: { Q1: splitStabQ1, Q2a: splitStabQ2a, Q2b: splitStabQ2b, Q3a: splitStabQ3a, Q3b: splitStabQ3b },
    f44TraceFormInertia: f44Sig,
  };
}

// Exact rational congruence diagonalization for symmetric matrices -> { pos, neg, zero }
function exactSymmetricInertia(M) {
  const n = M.length;
  const A = M.map(r => r.slice());
  let pos = 0, neg = 0, zero = 0;
  let i = 0;
  while (i < n) {
    if (!qIsZero(A[i][i])) {
      if (qGtZero(A[i][i])) pos++; else neg++;
      const piv = A[i][i];
      const rowI = A[i].slice();
      for (let r = i + 1; r < n; r++) {
        if (qIsZero(rowI[r])) continue;
        const factor = qDiv(rowI[r], piv);
        for (let c = i + 1; c < n; c++) {
          A[r][c] = qSub(A[r][c], qMul(factor, rowI[c]));
        }
        A[r][i] = Q0;
        A[i][r] = Q0;
      }
      i++;
    } else {
      // Find a nonzero entry in row/col i beyond i
      let j = -1;
      for (let k = i + 1; k < n; k++) {
        if (!qIsZero(A[k][k])) { j = k; break; }
      }
      if (j !== -1) {
        // Swap rows & cols i and j
        [A[i], A[j]] = [A[j], A[i]];
        for (let r = 0; r < n; r++) [A[r][i], A[r][j]] = [A[r][j], A[r][i]];
        continue;
      }
      let off = -1;
      for (let k = i + 1; k < n; k++) {
        if (!qIsZero(A[i][k])) { off = k; break; }
      }
      if (off === -1) {
        zero++;
        i++;
        continue;
      }
      // Congruence adding row/col `off` to row/col `i` makes A[i][i] = 2 A[i][off] != 0
      for (let c = 0; c < n; c++) A[i][c] = qAdd(A[i][c], A[off][c]);
      for (let r = 0; r < n; r++) A[r][i] = qAdd(A[r][i], A[r][off]);
    }
  }
  return { pos, neg, zero };
}

// ---------------------------------------------------------------------------
// Check 2: Theorem 2 — Non-associative Peirce–Schur complement, Spin_0(n+1,1)
//          covariance, Sylvester criterion vs. sedenions S_16 & split O_s
// ---------------------------------------------------------------------------

export function checkPeirceSchurComplementAndKinematics() {
  const rng = makeRng(202612132);
  const randQ = () => Q(BigInt((rng() % 7) - 3), BigInt(1 + (rng() % 2)));
  const randNonZeroQ = () => {
    let v = randQ();
    while (qIsZero(v)) v = randQ();
    return v;
  };
  const randElem = d => {
    const out = octZeroQ();
    for (let k = 0; k < d; k++) out[k] = randQ();
    return out;
  };

  // Given X = { a: [a1, a2, gamma], x: [v, ubar, x] }, Peirce blocks are:
  //   A = [[a1, x], [xbar, a2]], psi = (u, v)^T with u = x2bar, v = x1, gamma = a3
  //   psi psi^dagger = [[|u|^2, u vbar], [v ubar, |v|^2]]
  //   B = A - (1/gamma) psi psi^dagger = [[a1 - |u|^2/gamma, x - (u vbar)/gamma], [..., a2 - |v|^2/gamma]]
  function schurB(X) {
    const [a1, a2, gamma] = X.a;
    const v = X.x[0];
    const u = octConjQ(X.x[1]);
    const x = X.x[2];
    const invG = qDiv(Q1, gamma);
    const b1 = qSub(a1, qMul(invG, octNormQ(u)));
    const b2 = qSub(a2, qMul(invG, octNormQ(v)));
    const bx = octSubQ(x, octScaleQ(invG, octMulQ(u, octConjQ(v))));
    return { b1, b2, bx };
  }
  const h2DetQ = B => qSub(qMul(B.b1, B.b2), octNormQ(B.bx));
  const h2TrQ = B => qAdd(B.b1, B.b2);

  let schurIdentityOk = true;
  for (const d of [1, 2, 4, 8]) {
    for (let t = 0; t < 25; t++) {
      const gamma = randNonZeroQ();
      const X = makeH3(randQ(), randQ(), gamma, randElem(d), randElem(d), randElem(d));
      const detX = h3DetQ(X);
      const B = schurB(X);
      const rhs = qMul(gamma, h2DetQ(B));
      // Also check intermediate form gamma*det(A) - Tr(A_tilde (psi psi^dagger))
      const [a1, a2] = X.a;
      const v = X.x[0], u = octConjQ(X.x[1]), x = X.x[2];
      const detA = qSub(qMul(a1, a2), octNormQ(x));
      const trCross = qSub(
        qAdd(qMul(a2, octNormQ(u)), qMul(a1, octNormQ(v))),
        qMul(Q2, octMulQ(octMulQ(x, v), octConjQ(u))[0])
      );
      const mid = qSub(qMul(gamma, detA), trCross);
      if (!qEq(detX, rhs) || !qEq(detX, mid)) schurIdentityOk = false;
    }
  }

  // Exact rank-1, rank-2, rank-3 witnesses in h_3(O)^+ via Schur complement B:
  //   gamma = 2, psi = (u, v) nonzero dense octonions, A = (1/gamma) psi psi^dagger + B
  const gammaW = Q2;
  const uW = [Q1, Q(-1), Q2, Q0, Q1, Q0, Q(-1), Q1];
  const vW = [Q0, Q2, Q(-1), Q1, Q0, Q1, Q1, Q0];
  const uvBar = octMulQ(uW, octConjQ(vW));
  const psiSqA = {
    b1: qMul(QHALF, octNormQ(uW)),
    b2: qMul(QHALF, octNormQ(vW)),
    bx: octScaleQ(QHALF, uvBar),
  };
  const fromB = B => makeH3(
    qAdd(psiSqA.b1, B.b1),
    qAdd(psiSqA.b2, B.b2),
    gammaW,
    vW,
    octConjQ(uW),
    octAddQ(psiSqA.bx, B.bx)
  );
  // Rank 1: B = 0 -> X^# = 0, det = 0
  const Xrank1 = fromB({ b1: Q0, b2: Q0, bx: octZeroQ() });
  const r1Adj = h3AdjointQ(Xrank1);
  const rank1Ok = qIsZero(h3DetQ(Xrank1)) && h3EqQ(r1Adj, h3DiagQ(Q0, Q0, Q0));

  // Rank 2: B = s2 s2^dagger nonzero null not collinear with psi -> det(X)=0, X^# != 0, det(A) > 0
  const u2 = [Q1, Q0, Q0, Q1, Q0, Q0, Q0, Q0];
  const v2 = [Q0, Q0, Q1, Q0, Q1, Q0, Q0, Q0];
  const Bnull = { b1: octNormQ(u2), b2: octNormQ(v2), bx: octMulQ(u2, octConjQ(v2)) };
  const Xrank2 = fromB(Bnull);
  const detARank2 = qSub(qMul(Xrank2.a[0], Xrank2.a[1]), octNormQ(Xrank2.x[2]));
  const rank2Ok = qIsZero(h2DetQ(Bnull)) && qIsZero(h3DetQ(Xrank2)) &&
    !h3EqQ(h3AdjointQ(Xrank2), h3DiagQ(Q0, Q0, Q0)) && qGtZero(detARank2);

  // Rank 3: B = Bnull + diag(1, 1) strictly timelike -> det(B) > 0, tr(B) > 0, det(X) = gamma*det(B) > 0
  const Btimelike = { b1: qAdd(Bnull.b1, Q1), b2: qAdd(Bnull.b2, Q1), bx: Bnull.bx };
  const Xrank3 = fromB(Btimelike);
  const rank3Ok = qGtZero(h2TrQ(Btimelike)) && qGtZero(h2DetQ(Btimelike)) &&
    qEq(h3DetQ(Xrank3), qMul(gammaW, h2DetQ(Btimelike))) && qGtZero(h3DetQ(Xrank3));

  // Adversarial non-BPS (+,-,-) matrix with gamma > 0 and det(X) > 0:
  // Sylvester catches it via tr(B) < 0!
  const Bneg = { b1: qNeg(Q2), b2: qNeg(Q3), bx: octRealQ(Q1) }; // tr(B) = -5 < 0, det(B) = 6 - 1 = +5 > 0
  const XnonBps = fromB(Bneg);
  const sylvesterCatchesNonBps = qGtZero(XnonBps.a[2]) && qGtZero(h3DetQ(XnonBps)) &&
    qGtZero(h2DetQ(Bneg)) && qLtZero(h2TrQ(Bneg));

  // Spin_0(9,1)-covariance of Schur complement B(P(M + lambda e_3) X) = P(M)(B(X))
  // Pick exact rational unit-det M in h_2(O)^+: M = [[5/3, 4/3 * e_k], [..., 5/3]]?
  // Wait: det(M) = (5/3)^2 - (4/3)^2 = 1! Even better, use a multi-component octonion xM with |xM|^2 = (4/3)^2 = 16/9:
  //   xM = (1/3, 1/3, 1/3, 1/3, 1/3, 1/3, 1/3, 3/3)? Sum of squares = (7 + 9)/9 = 16/9!!
  const xM = [Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q1];
  const m1 = Q(5, 3), m2 = Q(5, 3); // det(M) = 25/9 - 16/9 = 1, tr(M) = 10/3 > 0!
  const lam = Q2;
  const Mlift = makeH3(m1, m2, lam, octZeroQ(), octZeroQ(), xM);
  const Xboosted = h3QuadRep(Mlift, Xrank3);
  const Bboosted = schurB(Xboosted);
  // Compute P(M)(Btimelike) directly in h_2(O) via h3QuadRep on (Btimelike + 0*e_3)
  const Bembed = makeH3(Btimelike.b1, Btimelike.b2, Q0, octZeroQ(), octZeroQ(), Btimelike.bx);
  const Mlift1 = makeH3(m1, m2, Q1, octZeroQ(), octZeroQ(), xM);
  const PMB = h3QuadRep(Mlift1, Bembed);
  const spinCovarianceOk = qEq(Bboosted.b1, PMB.a[0]) && qEq(Bboosted.b2, PMB.a[1]) &&
    octEqQ(Bboosted.bx, PMB.x[2]) && qEq(h2DetQ(Bboosted), h2DetQ(Btimelike));

  // False control 1: Sedenions S_16 break Schur complement by exact defect -det(psi psi^dagger)/gamma
  // Zero-divisor pair: uS = e1 + e10, vS = -e4 + e15 -> uS * conj(vS) = 0, |uS|^2 = 2, |vS|^2 = 2, det(psi psi^dagger) = 4
  const uS = sedUnitQ(1).map((v, i) => qAdd(v, sedUnitQ(10)[i]));
  const vS = sedUnitQ(15).map((v, i) => qSub(v, sedUnitQ(4)[i]));
  const uvBarS = sedMulQ(uS, sedConjQ(vS));
  const detPsiSqS = qSub(qMul(sedNormQ(uS), sedNormQ(vS)), sedNormQ(uvBarS)); // = 4
  // Take A = psi psi^dagger = diag(2, 2) (off-diag uS*conj(vS) = 0), gamma = 1:
  //   Schur complement B = A - (1/gamma) psi psi^dagger = 0 -> gamma * det(B) = 0
  //   Direct cubic form: gamma*det(A) - (a2*|u|^2 + a1*|v|^2 - 2 Re(0)) = 1*4 - (2*2 + 2*2) = -4
  //   Exact defect: direct - schur = -4 - 0 = -4 = -det(psi psi^dagger)/gamma!
  const a1S = sedNormQ(uS), a2S = sedNormQ(vS); // both = 2
  const sedDirect = qSub(qMul(Q1, qSub(qMul(a1S, a2S), sedNormQ(uvBarS))),
    qAdd(qMul(a2S, sedNormQ(uS)), qMul(a1S, sedNormQ(vS))));
  const sedSchur = Q0; // since B = A - psi psi^dagger = 0
  const sedenionBreaksSchur = qEq(detPsiSqS, Q(4)) && qEq(sedDirect, qNeg(Q(4))) &&
    qEq(qSub(sedDirect, sedSchur), qNeg(detPsiSqS));

  // False control 2: Split octonions O_s satisfy Schur complement identically while breaking positivity
  let splitSchurHolds = true;
  for (let t = 0; t < 20; t++) {
    const gS = randNonZeroQ();
    const X = makeH3(
      randQ(), randQ(), gS,
      Array.from({ length: 8 }, randQ),
      Array.from({ length: 8 }, randQ),
      Array.from({ length: 8 }, randQ)
    );
    const v = X.x[0], u = splitOctConjQ(X.x[1]), x = X.x[2];
    const invG = qDiv(Q1, gS);
    const b1 = qSub(X.a[0], qMul(invG, splitOctNormQ(u)));
    const b2 = qSub(X.a[1], qMul(invG, splitOctNormQ(v)));
    const bx = octSubQ(x, octScaleQ(invG, splitOctMulQ(u, splitOctConjQ(v))));
    const detB = qSub(qMul(b1, b2), splitOctNormQ(bx));
    if (!qEq(h3SplitDetQ(X), qMul(gS, detB))) splitSchurHolds = false;
  }
  // Explicit split witness matching note §2.1: B = diag(1, 1) + E_{12}(e4) has tr(B) = 2 > 0, det(B) = 1 - (-1) = 2 > 0,
  // yet for the isotropic spinor w = (1, -e4)^T (w^dagger w = 1 + N(-e4) = 0),
  // B w = (1 - e4^2, -2 e4)^T = (0, -2 e4)^T != 0 and w^dagger B w = (e4)(-2 e4) = -2 < 0!
  const e4 = [Q0, Q0, Q0, Q0, Q1, Q0, Q0, Q0];
  const negE4 = octScaleQ(qNeg(Q1), e4);
  const bSplitTr = Q2;
  const bSplitDet = qSub(Q1, splitOctNormQ(e4)); // = 2
  const wNorm = qAdd(Q1, splitOctNormQ(negE4)); // = 0
  const bw0 = octAddQ(octRealQ(Q1), splitOctMulQ(e4, negE4)); // = 0
  const bw1 = octAddQ(splitOctMulQ(splitOctConjQ(e4), octRealQ(Q1)), negE4); // = -2 e4
  const wBw = octAddQ(splitOctMulQ(octRealQ(Q1), bw0), splitOctMulQ(splitOctConjQ(negE4), bw1)); // = -2
  const splitBreaksPositivity = qGtZero(bSplitTr) && qEq(bSplitDet, Q2) &&
    qIsZero(wNorm) && octEqQ(wBw, octRealQ(Q(-2)));

  const ok = schurIdentityOk && rank1Ok && rank2Ok && rank3Ok && sylvesterCatchesNonBps &&
    spinCovarianceOk && sedenionBreaksSchur && splitSchurHolds && splitBreaksPositivity;

  return {
    ok,
    schurIdentityOk,
    rank1Ok,
    rank2Ok,
    rank3Ok,
    sylvesterCatchesNonBps,
    spinCovarianceOk,
    sedenionBreaksSchur,
    splitSchurHolds,
    splitBreaksPositivity,
  };
}

// ---------------------------------------------------------------------------
// Check 3: Theorem 3 — 5D N=2 black-hole attractor = Jordan–Lüders whitening,
//          0 moduli on 1/2-BPS (+,+,+) vs. 16 exact all-orders flat moduli
//          V_{1/2}(e_1) generating F_{4(-20)}/Spin(9) on non-BPS (+,-,-)
// ---------------------------------------------------------------------------

export function checkBlackHoleAttractorIsLudersWhitening() {
  const rng = makeRng(202612133);
  const randF = () => ((rng() % 1001) - 500) / 500;
  const randQ = () => Q(BigInt((rng() % 5) - 2), 2n);

  // 1) Exact rational verification of GST metric identity:
  //    a_{IJ}(h) = -(1/3) d_X d_Y ln det(h) = (1/3) Tr(X, P(h^{-1}) Y)
  //    Using Taylor expansion of det(h + t X + s Y):
  //      det(h + t X) = d0 + d1*t + d2*t^2 + d3*t^3
  //      -d^2/dt^2 ln det(h + t X)|_{t=0} = (d1/d0)^2 - 2*(d2/d0)
  //    Polarized: -(1/3) d_X d_Y ln det(h) = (1/3) [ (D_X det)(D_Y det)/d0^2 - (D_X D_Y det)/d0 ].
  //    Check on a generic non-diagonal h in h_3(O)^+!
  const uH = [Q(1,2), Q0, Q(-1,2), Q0, Q(1,2), Q0, Q0, Q0];
  const vH = [Q0, Q(1,2), Q0, Q(1,2), Q0, Q(-1,2), Q0, Q0];
  const xH = [Q(1,2), Q(1,2), Q0, Q0, Q0, Q0, Q(1,2), Q0];
  const hGen = makeH3(Q(5), Q(6), Q(7), vH, uH, xH);
  const hGenInv = h3InvQ(hGen);
  const d0 = h3DetQ(hGen);

  let gstMetricIdentityOk = qGtZero(d0);
  const exactNegHessLogDetDiag = X => {
    const p1 = h3DetQ(h3AddQ(hGen, X));
    const pm1 = h3DetQ(h3SubQ(hGen, X));
    const p2 = h3DetQ(h3AddQ(hGen, h3ScaleQ(Q2, X)));
    const d2 = qMul(QHALF, qSub(qAdd(p1, pm1), qMul(Q2, d0)));
    const d3 = qDiv(qSub(qSub(p2, qMul(Q2, p1)), qSub(qMul(Q2, d2), d0)), Q(6));
    const d1 = qSub(qSub(qSub(p1, d0), d2), d3);
    return qSub(qMul(qDiv(d1, d0), qDiv(d1, d0)), qMul(Q2, qDiv(d2, d0)));
  };
  for (let t = 0; t < 10; t++) {
    const X = makeH3(
      randQ(), randQ(), randQ(),
      Array.from({ length: 8 }, randQ),
      Array.from({ length: 8 }, randQ),
      Array.from({ length: 8 }, randQ)
    );
    const Y = makeH3(
      randQ(), randQ(), randQ(),
      Array.from({ length: 8 }, randQ),
      Array.from({ length: 8 }, randQ),
      Array.from({ length: 8 }, randQ)
    );
    // Diagonal check -(1/3) d_X^2 ln det(h) = (1/3) Tr(X, P(h^{-1}) X)
    const diagLhs = qDiv(exactNegHessLogDetDiag(X), Q3);
    const diagRhs = qDiv(h3InnerQ(X, h3QuadRep(hGenInv, X)), Q3);
    // Polarized off-diagonal check -(1/3) d_X d_Y ln det(h) = (1/3) Tr(X, P(h^{-1}) Y)
    const qXY = qMul(QHALF, qSub(
      qSub(exactNegHessLogDetDiag(h3AddQ(X, Y)), exactNegHessLogDetDiag(X)),
      exactNegHessLogDetDiag(Y)
    ));
    const polLhs = qDiv(qXY, Q3);
    const polRhs = qDiv(h3InnerQ(X, h3QuadRep(hGenInv, Y)), Q3);
    if (!qEq(diagLhs, diagRhs) || !qEq(polLhs, polRhs)) gstMetricIdentityOk = false;
  }

  // 1b) Explicit 26-dim hypersurface tangent-pullback check of V_BH = Z^2 + g^{ij} d_i Z d_j Z = 3 Tr(Q, P(h) Q)
  //     on generic dense non-diagonal h in h_3(O)^+ (det h = 1) and generic dense Q in h_3(O)
  const hUnitF = h3ScaleF(Math.pow(qNum(d0), -1 / 3), h3ToFloat(hGen));
  const hUnitInvF = h3ScaleF(Math.pow(qNum(d0), 1 / 3), h3ToFloat(hGenInv));
  const QgenF = {
    a: [1.3, -0.7, 0.9],
    x: Array.from({ length: 3 }, () => Array.from({ length: 8 }, () => 0.4 * randF())),
  };
  const B8F = basisForH3(8).map(h3ToFloat);
  // Build 26 tangent vectors T_i satisfying Tr(h^{-1}, T_i) = 0 by projecting B8F[1..26] against B8F[0] = e_1
  const c0 = h3InnerF(hUnitInvF, B8F[0]);
  const tangents = [];
  for (let i = 1; i < 27; i++) {
    const ci = h3InnerF(hUnitInvF, B8F[i]);
    tangents.push(h3SubF(B8F[i], h3ScaleF(ci / c0, B8F[0])));
  }
  const gMat = Array.from({ length: 26 }, (_, i) => {
    const PhInvTi = h3QuadRepF(hUnitInvF, tangents[i]);
    return Array.from({ length: 26 }, (_, j) => (1 / 3) * h3InnerF(tangents[j], PhInvTi));
  });
  const dZ = tangents.map(T => h3InnerF(T, QgenF));
  // Solve gMat * sol = dZ via Gaussian elimination with partial pivoting
  const aug = gMat.map((row, i) => [...row, dZ[i]]);
  for (let col = 0; col < 26; col++) {
    let piv = col;
    for (let r = col + 1; r < 26; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[piv][col])) piv = r;
    }
    [aug[col], aug[piv]] = [aug[piv], aug[col]];
    const diag = aug[col][col];
    for (let c = col; c <= 26; c++) aug[col][c] /= diag;
    for (let r = 0; r < 26; r++) {
      if (r === col) continue;
      const f = aug[r][col];
      for (let c = col; c <= 26; c++) aug[r][c] -= f * aug[col][c];
    }
  }
  const gradTerm = dZ.reduce((acc, v, i) => acc + v * aug[i][26], 0);
  const Zgen = h3InnerF(hUnitF, QgenF);
  const Vpullback = Zgen * Zgen + gradTerm;
  const Vdirect = 3 * h3InnerF(QgenF, h3QuadRepF(hUnitF, QgenF));
  const pullbackIdentityOk = Math.abs(Vpullback - Vdirect) < 1e-11;

  // 2) Shirshov–Cohn identity P(e^{tY}) Q = exp(2 t L_Y) Q in 27-dim h_3(O)
  let maxShirshovErr = 0;
  for (let t = 0; t < 15; t++) {
    const Y = {
      a: [0.3 * randF(), 0.3 * randF(), 0.3 * randF()],
      x: Array.from({ length: 3 }, () => Array.from({ length: 8 }, () => 0.25 * randF())),
    };
    const Qrand = {
      a: [randF(), randF(), randF()],
      x: Array.from({ length: 3 }, () => Array.from({ length: 8 }, () => randF())),
    };
    const lhs = h3QuadRepF(h3ExpF(Y), Qrand);
    const rhs = h3Exp2LYF(Y, Qrand);
    const err = h3DiffNormF(lhs, rhs);
    if (err > maxShirshovErr) maxShirshovErr = err;
  }
  const shirshovCohnOk = maxShirshovErr < 1e-12;

  // 3) 1/2-BPS (+,+,+) vs. Non-BPS (+,-,-) attractor Hessian across all 4 algebras d in {1, 2, 4, 8}
  //    At h = I, second variation along h(t) = exp(t Y) (Y in J_0) is 12 ||Y o Q||_F^2.
  const expectedHess = {
    1: { bpsPos: 5,  nbpsPos: 3,  nbpsFlat: 2  },
    2: { bpsPos: 8,  nbpsPos: 4,  nbpsFlat: 4  },
    4: { bpsPos: 14, nbpsPos: 6,  nbpsFlat: 8  },
    8: { bpsPos: 26, nbpsPos: 10, nbpsFlat: 16 },
  };
  let hessianSplitOk = true;
  for (const d of [1, 2, 4, 8]) {
    const J0 = basisForTracelessH3(d);
    const m = J0.length;
    const checkOrbitHess = (Qel, expPos, expZero) => {
      const H = Array.from({ length: m }, () => Array.from({ length: m }, () => Q0));
      const prod = J0.map(Y => h3JordanMul(Y, Qel));
      for (let i = 0; i < m; i++) {
        for (let j = i; j < m; j++) {
          const val = qMul(Q(12), h3InnerQ(prod[i], prod[j]));
          H[i][j] = val;
          H[j][i] = val;
        }
      }
      const sig = exactSymmetricInertia(H);
      return sig.pos === expPos && sig.zero === expZero && sig.neg === 0;
    };
    if (!checkOrbitHess(h3DiagQ(Q1, Q1, Q1), expectedHess[d].bpsPos, 0)) hessianSplitOk = false;
    if (!checkOrbitHess(h3DiagQ(Q1, qNeg(Q1), qNeg(Q1)), expectedHess[d].nbpsPos, expectedHess[d].nbpsFlat)) {
      hessianSplitOk = false;
    }
  }

  // 4) Exact Jordan–Lüders whitening on a non-diagonal 1/2-BPS charge Q in h_3(O)^+:
  //    Pick Q = P(A) I with det(A) = 1 -> Q = A^2, det(Q) = 1, Q^{-1} = P(A^{-1}) I = A^{-2},
  //    so h_* = Q^{-1} = A^{-2} has h_*^{1/2} = A^{-1} and P(h_*^{1/2}) Q = I!!
  const Awhit = h3ExpF({
    a: [0.25, -0.1, -0.15],
    x: [
      [0.12, -0.05, 0.08, 0.03, -0.06, 0.04, -0.02, 0.07],
      [-0.07, 0.09, -0.04, 0.06, 0.02, -0.08, 0.05, -0.03],
      [0.05, 0.04, -0.09, -0.02, 0.07, 0.03, -0.06, 0.01],
    ],
  });
  const scaleA = Math.cbrt(h3DetF(Awhit));
  const Aunit = h3ScaleF(1 / scaleA, Awhit); // det(Aunit) = 1
  const Qpos = h3JordanMulF(Aunit, Aunit); // Qpos in h_3(O)^+, det = 1, dense non-diagonal!
  const Ainv = h3ExpF(h3ScaleF(-1, {
    a: [0.25 - Math.log(scaleA), -0.1 - Math.log(scaleA), -0.15 - Math.log(scaleA)],
    x: [
      [0.12, -0.05, 0.08, 0.03, -0.06, 0.04, -0.02, 0.07],
      [-0.07, 0.09, -0.04, 0.06, 0.02, -0.08, 0.05, -0.03],
      [0.05, 0.04, -0.09, -0.02, 0.07, 0.03, -0.06, 0.01],
    ],
  }));
  const hStar = h3JordanMulF(Ainv, Ainv);
  const Qwhitened = h3QuadRepF(Ainv, Qpos);
  const Vbps = 3 * h3InnerF(Qpos, h3QuadRepF(hStar, Qpos));
  const Zbps = h3InnerF(Qpos, hStar);
  const bpsWhiteningOk = Math.abs(h3DetF(Qpos) - 1) < 1e-12 &&
    Math.abs(h3DetF(hStar) - 1) < 1e-12 &&
    h3DiffNormF(Qwhitened, h3IdF()) < 1e-11 &&
    Math.abs(Vbps - 9) < 1e-11 &&
    Math.abs(Vbps - Zbps * Zbps) < 1e-11;

  // Adversarial perturbation check around h_* (300 random traceless directions): V_BH strictly > 9
  let bpsStrictMinOk = true;
  for (let t = 0; t < 300; t++) {
    const raw = [randF(), randF(), randF()];
    const avg = (raw[0] + raw[1] + raw[2]) / 3;
    const Y = {
      a: raw.map(v => 0.15 * (v - avg)),
      x: Array.from({ length: 3 }, () => Array.from({ length: 8 }, () => 0.12 * randF())),
    };
    const hPert = h3QuadRepF(Ainv, h3ExpF(Y));
    const Vpert = 3 * h3InnerF(Qpos, h3QuadRepF(hPert, Qpos));
    if (!(Vpert > Vbps + 1e-8)) bpsStrictMinOk = false;
  }

  // 5) Exact all-orders flatness of all 16 directions V_{1/2}(e_1) on non-BPS Q = diag(1, -1, -1):
  //    (a) Exact Q check on basis directions using rational (c, s) with c^2 - s^2 = 1 (c = 5/3, s = 4/3):
  //        For unit Y in V_{1/2}(e_1) (Y^2 = e_1 + e_2 or e_1 + e_3):
  //          exp(t Y) = (cosh t)(e_1 + e_j) + (sinh t) Y + e_k has det = (cosh^2 t - sinh^2 t)*1 = 1!
  //          With cosh t = 5/3, sinh t = 4/3 (exact Q!), P(exp(t Y))(diag(1,-1,-1)) === diag(1,-1,-1) EXACTLY!
  const Qnbps = h3DiagQ(Q1, qNeg(Q1), qNeg(Q1));
  let exactRationalFlatOk = true;
  for (const slot of [1, 2]) { // slot 1 = (1,3) entry, slot 2 = (1,2) entry -> V_{1/2}(e_1)!
    for (let k = 0; k < 8; k++) {
      const x = [octZeroQ(), octZeroQ(), octZeroQ()];
      x[slot][k] = Q(4, 3);
      const aDiag = slot === 2 ? [Q(5, 3), Q(5, 3), Q1] : [Q(5, 3), Q1, Q(5, 3)];
      const expTY = { a: aDiag, x };
      const exp2TY = h3JordanMul(expTY, expTY);
      const detOk = qEq(h3DetQ(expTY), Q1) && qEq(h3DetQ(exp2TY), Q1);
      const fixedQ = h3EqQ(h3QuadRep(expTY, Qnbps), Qnbps);
      const vConst = qEq(qMul(Q3, h3InnerQ(Qnbps, h3QuadRep(exp2TY, Qnbps))), Q(9));
      if (!detOk || !fixedQ || !vConst) exactRationalFlatOk = false;
    }
  }
  //    (b) General dense 16-component Y in V_{1/2}(e_1) at finite t (50 random trials):
  //        Verify det(h(t)) = 1, P(e^{tY}) Q_nbps = Q_nbps, V_BH = 9 = 9 Z^2, AND mutation off V_{1/2}(e_1) raises V_BH!
  const QnbpsF = h3ToFloat(Qnbps);
  let maxFlatErr = 0;
  let maxFlatVErr = 0;
  for (let t = 0; t < 50; t++) {
    const Y16 = {
      a: [0, 0, 0],
      x: [
        [0, 0, 0, 0, 0, 0, 0, 0], // slot 0 = (2,3) entry = 0
        Array.from({ length: 8 }, () => 0.35 * randF()),
        Array.from({ length: 8 }, () => 0.35 * randF()),
      ],
    };
    const eY = h3ExpF(Y16);
    const hT = h3JordanMulF(eY, eY);
    const moved = h3QuadRepF(eY, QnbpsF);
    const Vflat = 3 * h3InnerF(QnbpsF, h3QuadRepF(hT, QnbpsF));
    const Zflat = h3InnerF(QnbpsF, hT);
    maxFlatErr = Math.max(maxFlatErr, h3DiffNormF(moved, QnbpsF), Math.abs(h3DetF(hT) - 1));
    maxFlatVErr = Math.max(maxFlatVErr, Math.abs(Vflat - 9), Math.abs(Vflat - 9 * Zflat * Zflat));
  }
  const dense16FlatOk = maxFlatErr < 1e-11 && maxFlatVErr < 1e-11;

  //    (c) General non-BPS charge with h_* != I (red-leg B-B1 fix & mutation control):
  //        Q_un = diag(4, -1/2, -1/2) (det = 1), h_* = |Q_un|^{-1} = diag(1/4, 2, 2), h_*^{1/2} = diag(1/2, sqrt(2), sqrt(2)).
  //        Naive h_naive(t) = P(e^{tY}) h_* FAILS (V != 9 because P(e^{tY}) and P(h_*^{1/2}) do not commute),
  //        whereas the exact formula h(t) = P(h_*^{1/2}) e^{2tY} stays identically V_BH = 9 = 9 Z^2 for all t!
  const QunF = { a: [4, -0.5, -0.5], x: [[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]] };
  const hStarUn = { a: [0.25, 2, 2], x: [[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]] };
  const hStarUnHalf = { a: [0.5, Math.SQRT2, Math.SQRT2], x: [[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]] };
  const Y12 = { a: [0, 0, 0], x: [[0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0], [0.5,0,0,0,0,0,0,0]] };
  const eY12 = h3ExpF(Y12);
  const e2Y12 = h3JordanMulF(eY12, eY12);
  const hNaive = h3QuadRepF(eY12, hStarUn);
  const Vnaive = 3 * h3InnerF(QunF, h3QuadRepF(hNaive, QunF)); // ~22.718 != 9
  const hExactGeneral = h3QuadRepF(hStarUnHalf, e2Y12);
  const VexactGeneral = 3 * h3InnerF(QunF, h3QuadRepF(hExactGeneral, QunF));
  const ZexactGeneral = h3InnerF(QunF, hExactGeneral);
  const generalNonBpsFlatOk = Math.abs(Vnaive - 9) > 10 &&
    Math.abs(h3DetF(hExactGeneral) - 1) < 1e-12 &&
    Math.abs(VexactGeneral - 9) < 1e-12 &&
    Math.abs(VexactGeneral - 9 * ZexactGeneral * ZexactGeneral) < 1e-12;

  // Mutation check: moving in the (2,3) block (V_0(e_1), massive!) strictly raises V_BH above 9
  const Ymass = { a: [0, 0, 0], x: [[0.3, 0, 0, 0, 0, 0, 0, 0], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0]] };
  const hMass = h3ExpF(h3ScaleF(2, Ymass));
  const Vmass = 3 * h3InnerF(QnbpsF, h3QuadRepF(hMass, QnbpsF));
  const massiveDirRaisesV = Vmass > 9 + 0.5;

  // 6) False controls:
  //    (a) Rank-2 boundary Q = e_1 + e_2 (det = 0): runaway V_BH(Q, diag(e^{-s}, e^{-s}, e^{2s})) = 6 e^{-2s} -> 0
  const Qr2 = h3ToFloat(h3DiagQ(Q1, Q1, Q0));
  const Vrunaway = [0, 2, 5, 10].map(s => {
    const hs = { a: [Math.exp(-s), Math.exp(-s), Math.exp(2 * s)], x: [[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]] };
    return 3 * h3InnerF(Qr2, h3QuadRepF(hs, Qr2));
  });
  const rank2RunawayOk = Math.abs(Vrunaway[0] - 6) < 1e-12 && Vrunaway[3] < 1e-7;

  //    (b) Split h_3(O_s) metric a_{IJ}(I) = (1/3) Tr(E_I o E_J) is indefinite of signature (15, 12)
  const B8 = basisForH3(8);
  const splitMetricDiag = B8.map(E => h3SplitInnerQ(E, E));
  const splitPosCount = splitMetricDiag.filter(qGtZero).length;
  const splitNegCount = splitMetricDiag.filter(qLtZero).length;
  const splitMetricIndefinite = splitPosCount === 15 && splitNegCount === 12;

  const ok = gstMetricIdentityOk && pullbackIdentityOk && shirshovCohnOk && hessianSplitOk &&
    bpsWhiteningOk && bpsStrictMinOk && exactRationalFlatOk && dense16FlatOk &&
    generalNonBpsFlatOk && massiveDirRaisesV && rank2RunawayOk && splitMetricIndefinite;

  return {
    ok,
    gstMetricIdentityOk,
    pullbackIdentityOk,
    shirshovCohnOk,
    maxShirshovErr,
    hessianSplitOk,
    bpsWhiteningOk,
    bpsStrictMinOk,
    exactRationalFlatOk,
    dense16FlatOk,
    generalNonBpsFlatOk,
    maxFlatErr,
    massiveDirRaisesV,
    rank2RunawayOk,
    splitMetricIndefinite,
    splitMetricSig: { pos: splitPosCount, neg: splitNegCount },
  };
}

// ---------------------------------------------------------------------------
// Check 4: Theorem 4 — Bekenstein–Hawking cubic entropy vs. Jordan von Neumann
//          entropy & the Octonionic Hadamard / Peirce Second Law vs. false controls
// ---------------------------------------------------------------------------

export function checkCubicVsVonNeumannEntropyAndPeirceSecondLaw() {
  const rng = makeRng(202612134);
  const randF = () => ((rng() % 2001) - 1000) / 1000;

  // 1) Non-equivalence on S(h_3(O)):
  //    - Rank-1 pure state X = diag(1, 0, 0): S_BH = 0, S_vN = 0
  //    - Rank-2 boundary X = diag(1/2, 1/2, 0): S_BH = 0, S_vN = ln 2 > 0
  //    - Tracial state X = (1/3) I: S_BH = pi/(3*sqrt(3)), S_vN = ln 3 (unique max for both)
  const sbhR1 = Math.PI * Math.sqrt(Math.max(0, h3DetF(h3ToFloat(h3DiagQ(Q1, Q0, Q0)))));
  const svnR1 = vonNeumannEntropy([1, 0, 0]);
  const sbhR2 = Math.PI * Math.sqrt(Math.max(0, h3DetF(h3ToFloat(h3DiagQ(QHALF, QHALF, Q0)))));
  const svnR2 = vonNeumannEntropy([0.5, 0.5, 0]);
  const sbhMax = Math.PI * Math.sqrt(1 / 27);
  const svnMax = Math.log(3);
  const rankBlindnessOk = sbhR1 === 0 && svnR1 === 0 && sbhR2 === 0 && Math.abs(svnR2 - Math.log(2)) < 1e-14;

  // Unit-determinant Jordan–Lüders boost preserves det(X) (hence S_BH) identically over exact Q
  // while changing Tr(X) and normalized S_vN!
  const xM = [Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q(1,3), Q1];
  const Mboost = makeH3(Q(5,3), Q(5,3), Q1, octZeroQ(), octZeroQ(), xM); // det = 1
  const Xbase = makeH3(Q(2), Q(3), Q(2), octRealQ(QHALF), octZeroQ(), octRealQ(QHALF));
  const Xboosted = h3QuadRep(Mboost, Xbase);
  const rhoBaseF = h3ScaleF(1 / qNum(h3TraceQ(Xbase)), h3ToFloat(Xbase));
  const rhoBoostedF = h3ScaleF(1 / qNum(h3TraceQ(Xboosted)), h3ToFloat(Xboosted));
  const svnBase = vonNeumannEntropy(h3EigenvaluesF(rhoBaseF));
  const svnBoosted = vonNeumannEntropy(h3EigenvaluesF(rhoBoostedF));
  const boostPreservesDetChangesTr = qEq(h3DetQ(Xboosted), h3DetQ(Xbase)) &&
    qGtZero(h3DetQ(Xbase)) && !qEq(h3TraceQ(Xboosted), h3TraceQ(Xbase)) &&
    Math.abs(svnBoosted - svnBase) > 1e-3;

  // 2) Octonionic Hadamard / Peirce Second Law across 2,000 randomized dense interior states
  //    in h_3(R, C, H, O)^+ (500 per algebra):
  //    Generate guaranteed interior states via X = exp(Y) / Tr(exp(Y)) in S(h_3(K)).
  let allHadamardStrictOk = true;
  let allVonNeumannStrictOk = true;
  let allBoundedByMaxOk = true;
  let minDetGain = Infinity;
  let minSvnGain = Infinity;
  let trials = 0;

  for (const d of [1, 2, 4, 8]) {
    for (let t = 0; t < 500; t++) {
      const Y = {
        a: [0.6 * randF(), 0.6 * randF(), 0.6 * randF()],
        x: Array.from({ length: 3 }, () => {
          const o = [0, 0, 0, 0, 0, 0, 0, 0];
          for (let k = 0; k < d; k++) o[k] = 0.35 * randF();
          return o;
        }),
      };
      // Ensure nonzero off-diagonal coherence
      if (Y.x[0][0] === 0) Y.x[0][0] = 0.1;
      const E = h3ExpF(Y, 24);
      const tr = h3TraceF(E);
      const rho = h3ScaleF(1 / tr, E); // unit-trace interior state in S(h_3(K))
      const detRho = h3DetF(rho);
      const detPhi = rho.a[0] * rho.a[1] * rho.a[2];
      const eigs = h3EigenvaluesF(rho);
      // Verify cubic Vieta identities so eigenvalue solver bugs cannot slip through
      if (Math.abs(eigs[0] + eigs[1] + eigs[2] - 1) > 1e-11 ||
          Math.abs(eigs[0] * eigs[1] * eigs[2] - detRho) > 1e-11) {
        allVonNeumannStrictOk = false;
      }
      const svnRho = vonNeumannEntropy(eigs);
      const svnPhi = vonNeumannEntropy(rho.a);
      const sbhRho = Math.PI * Math.sqrt(detRho);
      const detGain = detPhi - detRho;
      const svnGain = svnPhi - svnRho;

      if (!(detRho > 0 && detGain > 0)) allHadamardStrictOk = false;
      if (!(svnGain > 0)) allVonNeumannStrictOk = false;
      if (!(sbhRho <= sbhMax + 1e-12 && svnRho <= svnMax + 1e-12)) allBoundedByMaxOk = false;
      if (detGain < minDetGain) minDetGain = detGain;
      if (svnGain < minSvnGain) minSvnGain = svnGain;
      trials++;
    }
  }

  // Exact equality on diagonal states
  const diagX = h3DiagQ(Q(1,2), Q(1,3), Q(1,6));
  const diagEqualityOk = qEq(h3DetQ(h3PeirceDecohereQ(diagX)), h3DetQ(diagX));

  // 3) False controls (exact Q Second-Law violations, aligned with note §4.1):
  //    (a) Non-BPS (+,-,-) orbit witness 1: X1 = [[0, 1, 0], [1, 0, 0], [0, 0, -1]]
  //        Eigenvalues (1, -1, -1), det(X1) = +1 > 0, Phi(X1) = diag(0, 0, -1) -> det(Phi(X1)) = 0 < 1
  const Xnbps1 = makeH3(Q0, Q0, qNeg(Q1), octZeroQ(), octZeroQ(), octRealQ(Q1));
  const nbpsZeroViolation = qEq(h3DetQ(Xnbps1), Q1) && qEq(h3DetQ(h3PeirceDecohereQ(Xnbps1)), Q0);

  //    (b) Non-BPS (+,-,-) orbit witness 2: X2 = [[-1, 2, 0], [2, -1, 0], [0, 0, -1]]
  //        Eigenvalues (1, -3, -1), det(X2) = +3 > 0, Phi(X2) = diag(-1, -1, -1) -> det(Phi(X2)) = -1 < 0 < 3!
  const Xnbps2 = makeH3(qNeg(Q1), qNeg(Q1), qNeg(Q1), octZeroQ(), octZeroQ(), octRealQ(Q2));
  const nbpsSignFlipViolation = qEq(h3DetQ(Xnbps2), Q3) && qEq(h3DetQ(h3PeirceDecohereQ(Xnbps2)), qNeg(Q1));

  //    (c) Split h_3(O_s) witness with ALL-POSITIVE diagonal entries (1, 1, 1)!
  //        X_s = [[1, e4, 0], [-e4, 1, 0], [0, 0, 1]]: det(X_s) = 1 - (-1) = +2 > 0,
  //        Phi(X_s) = I -> det(Phi(X_s)) = 1 < 2 = det(X_s)!
  const e4 = [Q0, Q0, Q0, Q0, Q1, Q0, Q0, Q0];
  const Xsplit = makeH3(Q1, Q1, Q1, octZeroQ(), octZeroQ(), e4);
  const splitViolation = qEq(h3SplitDetQ(Xsplit), Q2) &&
    qEq(h3SplitDetQ(h3PeirceDecohereQ(Xsplit)), Q1);

  const ok = rankBlindnessOk && boostPreservesDetChangesTr && allHadamardStrictOk &&
    allVonNeumannStrictOk && allBoundedByMaxOk && diagEqualityOk &&
    nbpsZeroViolation && nbpsSignFlipViolation && splitViolation;

  return {
    ok,
    trials,
    rankBlindnessOk,
    boostPreservesDetChangesTr,
    allHadamardStrictOk,
    allVonNeumannStrictOk,
    allBoundedByMaxOk,
    minDetGain,
    minSvnGain,
    diagEqualityOk,
    nbpsZeroViolation,
    nbpsSignFlipViolation,
    splitViolation,
  };
}
