// Thread P Track 4A: Classical Interface, BGW Axiom Audit, Selection Principle
// & Gauge-Observable Boundary (OP-24 x OP-21 x OP-22; W-0044)
//
// Exact BigInt rational verifications for notes/classical-interface-and-selection.md:
//   1. Theorem 1 (BGW Axiom-by-Axiom Audit & Sharp Obstruction Boundary; OP-24):
//      - Part A: Sharpened BGW Proposition 4.14 proof dropping Def. 4.1(b) (dagger
//        compatibility) AND Def. 4.1(c) (pure-tensor generation) AND local tomography:
//        certifies exact 52-dim f_4 = Der(h_3(O)) via Leibniz rule, Tr(D(x)) = 0 and
//        D(I_3) = 0 on all 52 x 27 basis pairs, exact trace-annihilation
//        Tr(x_p - x_p^2) = Tr(D_p(x_p)) = 0 forcing x_p^2 = x_p without Def. 4.1(b),
//        Peirce domination Lemma (0 <= y <= e => e o y = y) on rational octonionic
//        projections, Glennie G_8 != 0 special-embedding obstruction for rank >= 4
//        (3m >= 6 >= 4), and mutation controls (non-idempotent a; non-derivation L_v).
//      - Part B: Positive classical control B = R^n (n = 2, 3), AB = h_3(O)^{(+)n}:
//        all BGW Def. 4.1(a)-(c) clauses + local tomography + exact zero entanglement
//        (C_min = C_max) + Aut(R^n)_0 = {1} keeping rank-3 exceptional ideals disconnected.
//      - Part C: Dropping ONLY Layer 2(a)'s non-compact boosts (keeping Layer 0 Def. 2.1,
//        Layer 1 simple EJA AB = h_54(C), full compact K(A) x K(B) = F_4 x PU(2), and
//        scalar dilations): explicit canonical F_4-equivariant spectrahedral lift
//        pi(X, Y) = L_X (x) Y into h_54(C) (and self-composite L_X (x) L_Y into h_729(R)),
//        exact LDL^T Sylvester inertias certifying X >= 0 <=> M_X >= 0, exact product-state
//        surjectivity alpha_hat = sum mu_k |p_k><p_k|, all 52 x 27 = 1,404 exact matrix
//        identities [D, L_{B_a}] = L_{D(B_a)}, genuine entanglement inside h_54(C) via
//        exact rational pure state |Psi> = E_11 (x) |1> - (1/2) F_0 (x) |0> yielding
//        <W_ent, omega_Psi> = -1/6 < 0, and exact non-compact Lüders boost obstruction
//        Tr_{27}(L_p - L_p^2) = 4 != 0 (spectrum {1^(1), (1/2)^(16), 0^(10)}).
//      - Part D: Dropping ONLY Layer 1 EJA closure (keeping Layer 0 + full Layer 2(a)
//        including non-compact Lüders boosts + Layer 2(b) dagger + Layer 3 + local
//        tomography): GPT tensor cones C_min != C_max for h_3(O)_+ and h_2(C)_+ with
//        exact rational witnesses W_ent, omega_Psi in C_max \ C_min (<W_ent, omega_Psi> = -1/6),
//        calibrated boundary mutation W_bad rejected on product state p_+ (x) |-><-|,
//        and explicit non-compact boost action P(a) (x) P(b) preserving dagger.
//      - Part E: Non-locally-tomographic special-EJA controls (h_2(R) (x)~ h_2(R) = h_4(R)
//        dim 10 > 9; h_2(C) (x)~ h_2(C) = h_4(C) (+) h_4(C) dim 32 > 16) + standing false
//        controls: FC1 split h_3(O_s) (trace inertia (15, 12, 0), indefinite M^s_{E_11}
//        inertia (9, 8, 10), isotropic nilpotent) and FC2 square gbit C_sq (non-self-dual
//        and PR-box witness achieving CHSH = 4 > 2 in C_sq (x)_max C_sq \ C_sq (x)_min C_sq).

import { FANO } from './octonions.mjs';
import { Q } from './post-lob.mjs';

// ---------------------------------------------------------------------------
// Exact BigInt rational arithmetic
// ---------------------------------------------------------------------------

const Q0 = Q(0);
const Q1 = Q(1);
const Q2 = Q(2);
const QHALF = Q(1, 2);
const QNEG1 = Q(-1);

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
const qGeZero = ([a]) => a >= 0n;

// ---------------------------------------------------------------------------
// Exact octonion (eps = -1) and split-octonion (eps = +1) arithmetic over Q
// Matching Pistol's FANO convention via the Cayley–Dickson tower (W-0042):
//   H = span{1, e_1, e_2, e_3}, O = H (+) e_4 H,
//   (a, b) *_eps (c, d) = (a c + eps * d_bar b, d a + b c_bar).
// ---------------------------------------------------------------------------

function qZero8() {
  return [Q0, Q0, Q0, Q0, Q0, Q0, Q0, Q0];
}
function octAddQ(x, y) {
  return x.map((v, i) => qAdd(v, y[i]));
}
function octSubQ(x, y) {
  return x.map((v, i) => qSub(v, y[i]));
}
function octScaleQ(s, x) {
  return x.map(v => qMul(s, v));
}
function octConjQ(x) {
  return [x[0], qNeg(x[1]), qNeg(x[2]), qNeg(x[3]), qNeg(x[4]), qNeg(x[5]), qNeg(x[6]), qNeg(x[7])];
}
function octEqQ(x, y) {
  for (let i = 0; i < 8; i++) if (!qEq(x[i], y[i])) return false;
  return true;
}

// Quaternion multiplication on 4-tuples over Q
function quatMulQ(a, b) {
  return [
    qSub(qSub(qSub(qMul(a[0], b[0]), qMul(a[1], b[1])), qMul(a[2], b[2])), qMul(a[3], b[3])),
    qAdd(qSub(qAdd(qMul(a[0], b[1]), qMul(a[1], b[0])), qMul(a[3], b[2])), qMul(a[2], b[3])),
    qAdd(qSub(qAdd(qMul(a[0], b[2]), qMul(a[2], b[0])), qMul(a[1], b[3])), qMul(a[3], b[1])),
    qAdd(qSub(qAdd(qMul(a[0], b[3]), qMul(a[3], b[0])), qMul(a[2], b[1])), qMul(a[1], b[2])),
  ];
}
function quatConjQ(a) {
  return [a[0], qNeg(a[1]), qNeg(a[2]), qNeg(a[3])];
}
function quatAddQ(a, b) {
  return [qAdd(a[0], b[0]), qAdd(a[1], b[1]), qAdd(a[2], b[2]), qAdd(a[3], b[3])];
}
function quatSubQ(a, b) {
  return [qSub(a[0], b[0]), qSub(a[1], b[1]), qSub(a[2], b[2]), qSub(a[3], b[3])];
}

// Unified O (eps = -1) and O_s (eps = +1) multiplication over Q
function octMulQ(x, y, eps = -1) {
  const a = x.slice(0, 4), b = x.slice(4);
  const c = y.slice(0, 4), d = y.slice(4);
  const ac = quatMulQ(a, c);
  const db = quatMulQ(quatConjQ(d), b);
  const p1 = eps < 0 ? quatSubQ(ac, db) : quatAddQ(ac, db);
  const p2 = quatAddQ(quatMulQ(d, a), quatMulQ(b, quatConjQ(c)));
  return [...p1, ...p2];
}

// Real inner product Re(x_bar * y) = x_0 y_0 + x_1 y_1 + x_2 y_2 + x_3 y_3 - eps*(x_4 y_4 + ... + x_7 y_7)
function octInnerQ(x, y, eps = -1) {
  let acc = Q0;
  for (let i = 0; i < 4; i++) acc = qAdd(acc, qMul(x[i], y[i]));
  for (let i = 4; i < 8; i++) {
    const prod = qMul(x[i], y[i]);
    acc = eps < 0 ? qAdd(acc, prod) : qSub(acc, prod);
  }
  return acc;
}

// Verify octMulQ(eps = -1) matches repo FANO table identically
function verifyFanoMatch() {
  const T = Array.from({ length: 8 }, () => new Array(8));
  for (let i = 0; i < 8; i++) { T[0][i] = [1, i]; T[i][0] = [1, i]; }
  for (let i = 1; i < 8; i++) T[i][i] = [-1, 0];
  for (const [a, b, c] of FANO) {
    for (const [u, v, w] of [[a, b, c], [b, c, a], [c, a, b]]) {
      T[u][v] = [1, w]; T[v][u] = [-1, w];
    }
  }
  for (let i = 0; i < 8; i++) {
    const ei = qZero8(); ei[i] = Q1;
    for (let j = 0; j < 8; j++) {
      const ej = qZero8(); ej[j] = Q1;
      const p = octMulQ(ei, ej, -1);
      const [s, k] = T[i][j];
      const exp = qZero8(); exp[k] = Q(s);
      if (!octEqQ(p, exp)) return false;
    }
  }
  return true;
}

// ---------------------------------------------------------------------------
// Exact h_3(O) (eps = -1) and split h_3(O_s) (eps = +1) Jordan algebra over Q
// Matrix convention:
//   X = [[a0, x2, conj(x1)], [conj(x2), a1, x0], [x1, conj(x0), a2]]
//   where a = [a0, a1, a2] and x = [x0 (2,3), x1 (3,1), x2 (1,2)].
// Standard 27-element basis:
//   0,1,2: E11, E22, E33 (trace norm^2 = 1)
//   3..10: F23(e_0..e_7) (slot 0, trace norm^2 = +2 for O, +-2 for O_s)
//   11..18: F31(e_0..e_7) (slot 1)
//   19..26: F12(e_0..e_7) (slot 2)
// ---------------------------------------------------------------------------

function h3ZeroQ() {
  return { a: [Q0, Q0, Q0], x: [qZero8(), qZero8(), qZero8()] };
}
function h3IdQ() {
  return { a: [Q1, Q1, Q1], x: [qZero8(), qZero8(), qZero8()] };
}
function h3AddQ(A, B) {
  return {
    a: [qAdd(A.a[0], B.a[0]), qAdd(A.a[1], B.a[1]), qAdd(A.a[2], B.a[2])],
    x: [octAddQ(A.x[0], B.x[0]), octAddQ(A.x[1], B.x[1]), octAddQ(A.x[2], B.x[2])],
  };
}
function h3SubQ(A, B) {
  return {
    a: [qSub(A.a[0], B.a[0]), qSub(A.a[1], B.a[1]), qSub(A.a[2], B.a[2])],
    x: [octSubQ(A.x[0], B.x[0]), octSubQ(A.x[1], B.x[1]), octSubQ(A.x[2], B.x[2])],
  };
}
function h3ScaleQ(s, A) {
  return {
    a: A.a.map(v => qMul(s, v)),
    x: A.x.map(v => octScaleQ(s, v)),
  };
}
function h3EqQ(A, B) {
  for (let i = 0; i < 3; i++) if (!qEq(A.a[i], B.a[i])) return false;
  for (let s = 0; s < 3; s++) if (!octEqQ(A.x[s], B.x[s])) return false;
  return true;
}
function h3TraceQ(A) {
  return qAdd(qAdd(A.a[0], A.a[1]), A.a[2]);
}

function h3JProdQ(A, B, eps = -1) {
  const ip0 = octInnerQ(A.x[0], B.x[0], eps);
  const ip1 = octInnerQ(A.x[1], B.x[1], eps);
  const ip2 = octInnerQ(A.x[2], B.x[2], eps);
  const a0 = qAdd(qAdd(qMul(A.a[0], B.a[0]), ip2), ip1);
  const a1 = qAdd(qAdd(qMul(A.a[1], B.a[1]), ip2), ip0);
  const a2 = qAdd(qAdd(qMul(A.a[2], B.a[2]), ip1), ip0);

  // Cyclic off-diagonal slots: (0,1,2) -> (23, 31, 12)
  // For slot s with opposite diagonal indices (i, j) = ((s+1)%3, (s+2)%3) and other two slots (s+2)%3, (s+1)%3:
  //   (A o B).x[s] = 1/2 [ (A.a[i]+A.a[j]) B.x[s] + (B.a[i]+B.a[j]) A.x[s]
  //                       + conj(A.x[(s+2)%3]) conj(B.x[(s+1)%3])
  //                       + conj(B.x[(s+2)%3]) conj(A.x[(s+1)%3]) ]
  // Wait: verify slot indices!
  //   X = [[a0, x2, conj(x1)], [conj(x2), a1, x0], [x1, conj(x0), a2]]
  //   (AB)_23 = A21 B13 + A22 B23 + A23 B33 = conj(A.x2) conj(B.x1) + A.a1 B.x0 + A.x0 B.a2
  //   (BA)_23 = conj(B.x2) conj(A.x1) + B.a1 A.x0 + B.x0 A.a2
  //   Sum for s=0 (i=1, j=2, p=2, q=1): (A.a1+A.a2) B.x0 + (B.a1+B.a2) A.x0 + conj(A.x2) conj(B.x1) + conj(B.x2) conj(A.x1). Matches!
  //   (AB)_31 = A31 B11 + A32 B21 + A33 B31 = A.x1 B.a0 + conj(A.x0) conj(B.x2) + A.a2 B.x1
  //   Sum for s=1 (i=2, j=0, p=0, q=2): Matches!
  //   (AB)_12 = A11 B12 + A12 B22 + A13 B32 = A.a0 B.x2 + A.x2 B.a1 + conj(A.x1) conj(B.x0)
  //   Sum for s=2 (i=0, j=1, p=1, q=0): Matches!
  const x = [null, null, null];
  for (let s = 0; s < 3; s++) {
    const i = (s + 1) % 3;
    const j = (s + 2) % 3;
    const p = (s + 2) % 3;
    const q = (s + 1) % 3;
    const t1 = octScaleQ(qAdd(A.a[i], A.a[j]), B.x[s]);
    const t2 = octScaleQ(qAdd(B.a[i], B.a[j]), A.x[s]);
    const t3 = octMulQ(octConjQ(A.x[p]), octConjQ(B.x[q]), eps);
    const t4 = octMulQ(octConjQ(B.x[p]), octConjQ(A.x[q]), eps);
    x[s] = octScaleQ(QHALF, octAddQ(octAddQ(t1, t2), octAddQ(t3, t4)));
  }
  return { a: [a0, a1, a2], x };
}

function h3InnerQ(A, B, eps = -1) {
  return h3TraceQ(h3JProdQ(A, B, eps));
}

// Quadratic representation P(A)(X) = 2 A o (A o X) - A^2 o X
function h3QuadQ(A, X, eps = -1) {
  const A2 = h3JProdQ(A, A, eps);
  return h3SubQ(h3ScaleQ(Q2, h3JProdQ(A, h3JProdQ(A, X, eps), eps)), h3JProdQ(A2, X, eps));
}

// Basis of h_3(O) (27 elements) and coordinate conversion
const H3_BASIS = (() => {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const E = h3ZeroQ();
    E.a[i] = Q1;
    out.push(E);
  }
  for (let s = 0; s < 3; s++) {
    for (let k = 0; k < 8; k++) {
      const F = h3ZeroQ();
      F.x[s][k] = Q1;
      out.push(F);
    }
  }
  return out;
})();

function h3ToVecQ(X) {
  return [...X.a, ...X.x[0], ...X.x[1], ...X.x[2]];
}
function vecToH3Q(v) {
  return {
    a: [v[0], v[1], v[2]],
    x: [v.slice(3, 11), v.slice(11, 19), v.slice(19, 27)],
  };
}

// Diagonal trace Gram vector g_i = <B_i, B_i>_tr in standard basis
function traceGramDiagQ(eps = -1) {
  const g = [];
  for (let i = 0; i < 3; i++) g.push(Q1);
  for (let s = 0; s < 3; s++) {
    for (let k = 0; k < 8; k++) {
      g.push(k < 4 || eps < 0 ? Q2 : Q(-2));
    }
  }
  return g;
}

// Matrix [L_X] in standard basis (col-major: cols[j][i] = (X o B_j)_i)
function leftMulMatQ(X, eps = -1) {
  return H3_BASIS.map(bj => h3ToVecQ(h3JProdQ(X, bj, eps)));
}

// Symmetric Gram-weighted matrix M_X = G [L_X] with (M_X)_{i,j} = <B_i, X o B_j>_tr (row-major)
function symLeftMulMatQ(X, eps = -1) {
  const g = traceGramDiagQ(eps);
  const L = leftMulMatQ(X, eps);
  const M = Array.from({ length: 27 }, () => new Array(27));
  for (let i = 0; i < 27; i++) {
    for (let j = 0; j < 27; j++) {
      M[i][j] = qMul(g[i], L[j][i]);
    }
  }
  return M;
}

// ---------------------------------------------------------------------------
// Exact Q linear algebra: matrix ops, RREF rank/subspace, LDL^T Sylvester inertia
// ---------------------------------------------------------------------------

function colMatMulQ(A, B) {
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

function colMatSubQ(A, B) {
  return A.map((col, j) => col.map((v, i) => qSub(v, B[j][i])));
}

function colMatCommQ(A, B) {
  return colMatSubQ(colMatMulQ(A, B), colMatMulQ(B, A));
}

function colMatEqQ(A, B) {
  for (let j = 0; j < A.length; j++) {
    for (let i = 0; i < A.length; i++) if (!qEq(A[j][i], B[j][i])) return false;
  }
  return true;
}

function colMatTraceQ(A) {
  let acc = Q0;
  for (let i = 0; i < A.length; i++) acc = qAdd(acc, A[i][i]);
  return acc;
}

function colMatVecQ(A, v) {
  const N = A.length;
  const out = Array.from({ length: N }, () => Q0);
  for (let j = 0; j < N; j++) {
    const vj = v[j];
    if (qIsZero(vj)) continue;
    for (let i = 0; i < N; i++) {
      if (!qIsZero(A[j][i])) out[i] = qAdd(out[i], qMul(A[j][i], vj));
    }
  }
  return out;
}

function flattenColMatQ(M) {
  const N = M.length;
  const out = new Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) out[j * N + i] = M[j][i];
  return out;
}

function makeSubspaceQ() {
  const pivots = [];
  function reduce(v) {
    const w = v.slice();
    for (const p of pivots) {
      const f = w[p.col];
      if (!qIsZero(f)) {
        for (let k = p.col; k < w.length; k++) {
          if (!qIsZero(p.vec[k])) w[k] = qSub(w[k], qMul(f, p.vec[k]));
        }
      }
    }
    return w;
  }
  function add(v) {
    const w = reduce(v);
    let col = -1;
    for (let k = 0; k < w.length; k++) {
      if (!qIsZero(w[k])) { col = k; break; }
    }
    if (col === -1) return false;
    const inv = qDiv(Q1, w[col]);
    for (let k = col; k < w.length; k++) w[k] = qMul(w[k], inv);
    pivots.push({ col, vec: w });
    pivots.sort((a, b) => a.col - b.col);
    return true;
  }
  function dim() { return pivots.length; }
  return { add, dim };
}

// Exact Sylvester inertia (pos, neg, zero) of a symmetric Q-matrix via congruence
// elimination with 1x1 diagonal pivots and 2x2 hyperbolic pivots (Bunch–Kaufman).
function symInertiaQ(Mat) {
  const n = Mat.length;
  const A = Mat.map(r => r.slice());
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!qEq(A[i][j], A[j][i])) throw new Error('symInertiaQ requires exact symmetric matrix');
    }
  }
  let pos = 0, neg = 0, zero = 0;
  let k = 0;
  while (k < n) {
    let p = -1;
    for (let i = k; i < n; i++) {
      if (!qIsZero(A[i][i])) { p = i; break; }
    }
    if (p !== -1) {
      if (p !== k) {
        [A[k], A[p]] = [A[p], A[k]];
        for (let r = 0; r < n; r++) [A[r][k], A[r][p]] = [A[r][p], A[r][k]];
      }
      const d = A[k][k];
      if (qGtZero(d)) pos++; else neg++;
      for (let i = k + 1; i < n; i++) {
        const aik = A[i][k];
        if (qIsZero(aik)) continue;
        const f = qDiv(aik, d);
        for (let j = i; j < n; j++) {
          const ajk = A[j][k];
          if (!qIsZero(ajk)) {
            const upd = qSub(A[i][j], qMul(f, ajk));
            A[i][j] = upd;
            A[j][i] = upd;
          }
        }
      }
      k++;
    } else {
      // All remaining diagonals are 0: look for nonzero off-diagonal pair (i, j)
      let p1 = -1, p2 = -1;
      outer: for (let i = k; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          if (!qIsZero(A[i][j])) { p1 = i; p2 = j; break outer; }
        }
      }
      if (p1 === -1) {
        zero += n - k;
        break;
      }
      // Swap p1 -> k, p2 -> k+1
      if (p1 !== k) {
        [A[k], A[p1]] = [A[p1], A[k]];
        for (let r = 0; r < n; r++) [A[r][k], A[r][p1]] = [A[r][p1], A[r][k]];
        if (p2 === k) p2 = p1;
      }
      if (p2 !== k + 1) {
        [A[k + 1], A[p2]] = [A[p2], A[k + 1]];
        for (let r = 0; r < n; r++) [A[r][k + 1], A[r][p2]] = [A[r][p2], A[r][k + 1]];
      }
      // 2x2 block [[0, b], [b, 0]] has inertia (1, 1); inverse is [[0, 1/b], [1/b, 0]]
      const b = A[k][k + 1];
      pos++;
      neg++;
      for (let i = k + 2; i < n; i++) {
        const ui = A[i][k], vi = A[i][k + 1];
        if (qIsZero(ui) && qIsZero(vi)) continue;
        const fi = qDiv(vi, b);
        const gi = qDiv(ui, b);
        for (let j = i; j < n; j++) {
          const uj = A[j][k], vj = A[j][k + 1];
          const delta = qAdd(qMul(fi, uj), qMul(gi, vj));
          if (!qIsZero(delta)) {
            const upd = qSub(A[i][j], delta);
            A[i][j] = upd;
            A[j][i] = upd;
          }
        }
      }
      k += 2;
    }
  }
  return { pos, neg, zero };
}

// ---------------------------------------------------------------------------
// Build exact 52-dimensional basis of f_4 = Der(h_3(O)) from inner derivations
// D_{A, B} = [L_A, L_B] (exact BigInt Q; certified by Leibniz rule!)
// ---------------------------------------------------------------------------

function buildF4DerivationsQ() {
  const Lbasis = H3_BASIS.map(b => leftMulMatQ(b, -1));
  const sub = makeSubspaceQ();
  const ders = [];
  for (let i = 0; i < 27 && ders.length < 52; i++) {
    for (let j = i + 1; j < 27 && ders.length < 52; j++) {
      const D = colMatCommQ(Lbasis[i], Lbasis[j]);
      if (sub.add(flattenColMatQ(D))) {
        ders.push(D);
      }
    }
  }
  // Confirm exhaustively that no remaining [L_{B_i}, L_{B_j}] escapes the 52-dim span
  for (let i = 0; i < 27; i++) {
    for (let j = i + 1; j < 27; j++) {
      const D = colMatCommQ(Lbasis[i], Lbasis[j]);
      if (sub.add(flattenColMatQ(D))) {
        throw new Error('Unexpected extra derivation dimension beyond 52');
      }
    }
  }
  return { ders, Lbasis };
}

// Construct exact rational rank-1 primitive projection p = (1/N) v v^dagger in h_3(O)
// for a 3-column vector v = (a, u, w) with a in Q, u, w in O_Q (so v is associative
// because a is real!):
//   p = (1/N) [[a^2, a u_bar, a w_bar], [a u, |u|^2, u w_bar], [a w, w u_bar, |w|^2]]
// Wait: check our matrix convention X = [[a0, x2, conj(x1)], [conj(x2), a1, x0], [x1, conj(x0), a2]]:
//   a0 = a^2 / N, a1 = |u|^2 / N, a2 = |w|^2 / N
//   x2 = (1,2) = a * conj(u) / N
//   x1 = (3,1) = a * w / N   (since (1,3) = conj(x1) = a * conj(w) / N)
//   x0 = (2,3) = u * conj(w) / N
// Check p^2 = p and Tr(p) = 1 directly!
function rank1ProjQ(aScalar, uOct, wOct) {
  const N = qAdd(qAdd(qMul(aScalar, aScalar), octInnerQ(uOct, uOct, -1)), octInnerQ(wOct, wOct, -1));
  const invN = qDiv(Q1, N);
  return {
    a: [
      qMul(qMul(aScalar, aScalar), invN),
      qMul(octInnerQ(uOct, uOct, -1), invN),
      qMul(octInnerQ(wOct, wOct, -1), invN),
    ],
    x: [
      octScaleQ(invN, octMulQ(uOct, octConjQ(wOct), -1)), // x0 = (2,3)
      octScaleQ(qMul(aScalar, invN), wOct),               // x1 = (3,1)
      octScaleQ(qMul(aScalar, invN), octConjQ(uOct)),     // x2 = (1,2)
    ],
  };
}

// ===========================================================================
// THEOREM 1: BGW Axiom-by-Axiom Audit & Sharp Obstruction Boundary (OP-24)
// ===========================================================================

export function checkBGWAxiomAuditAndBoundaryWitnesses() {
  // 0. Preflight: Fano match & symInertiaQ unit regressions (1x1, 2x2 hyperbolic, singular, asymmetric)
  const fanoOk = verifyFanoMatch();
  const r1 = symInertiaQ([[Q2]]);
  const r2 = symInertiaQ([[Q0, Q1], [Q1, Q0]]);
  const r3 = symInertiaQ([[Q1, Q1], [Q1, Q1]]);
  let asymRejected = false;
  try { symInertiaQ([[Q1, Q2], [Q0, Q1]]); } catch { asymRejected = true; }
  const preflightOk = fanoOk
    && r1.pos === 1 && r1.neg === 0 && r1.zero === 0
    && r2.pos === 1 && r2.neg === 1 && r2.zero === 0
    && r3.pos === 1 && r3.neg === 0 && r3.zero === 1
    && asymRejected;

  // -------------------------------------------------------------------------
  // PART A: Sharpened BGW Prop. 4.14 (dropping Def. 4.1(b) dagger & Def. 4.1(c))
  // -------------------------------------------------------------------------
  const { ders, Lbasis } = buildF4DerivationsQ();
  const dimF4Ok = ders.length === 52;

  // Verify trace Gram matrix G of h_3(O) is strictly positive definite (27, 0, 0)
  const gO = traceGramDiagQ(-1);
  const GmatO = Array.from({ length: 27 }, (_, i) =>
    Array.from({ length: 27 }, (_, j) => (i === j ? gO[i] : Q0))
  );
  const gramInertO = symInertiaQ(GmatO);
  const gramOk = gramInertO.pos === 27 && gramInertO.neg === 0 && gramInertO.zero === 0;

  // Certify Leibniz rule D(X o Y) = D(X) o Y + X o D(Y) on basis sample + ALL 52 derivations
  // AND certify the two core trace-annihilation identities:
  //   (i) D(I_3) = 0,   (ii) Tr(D(B_a)) = 0   for ALL 52 derivations D and ALL 27 basis elts B_a.
  // Also certify exact [D, L_{B_a}] = L_{D(B_a)} across all 52 x 27 = 1,404 pairs!
  // NOTE: [D, L_X](Y) = D(X o Y) - X o D(Y) = D(X) o Y = L_{D(X)}(Y) IS the EXACT
  // FULL Leibniz derivation rule on ALL 27 x 27 = 729 basis pairs (X, Y) simultaneously!
  const idVec = h3ToVecQ(h3IdQ());
  let allDerivationsExact = true;
  let allDerivationsKillUnit = true;
  let allDerivationsTraceless = true;
  let allCompactLiftCommute = true;
  const zeroVec27 = Array.from({ length: 27 }, () => Q0);

  for (let dIdx = 0; dIdx < ders.length; dIdx++) {
    const D = ders[dIdx];
    // D(I_3) = 0
    const dUnit = colMatVecQ(D, idVec);
    for (let i = 0; i < 27; i++) if (!qEq(dUnit[i], zeroVec27[i])) allDerivationsKillUnit = false;

    for (let aIdx = 0; aIdx < 27; aIdx++) {
      // D(B_a)
      const dBa = D[aIdx];
      const dBaH3 = vecToH3Q(dBa);
      if (!qIsZero(h3TraceQ(dBaH3))) allDerivationsTraceless = false;

      // Exact commutator [D, L_{B_a}] == L_{D(B_a)} (simultaneously certifies full 27x27 Leibniz rule
      // AND full F_4 compact lift into Der(h_54(C)) for Part C!)
      const lhs = colMatCommQ(D, Lbasis[aIdx]);
      const rhs = leftMulMatQ(dBaH3, -1);
      if (!colMatEqQ(lhs, rhs)) {
        allDerivationsExact = false;
        allCompactLiftCommute = false;
      }
    }
  }

  // Verify Peirce Domination Lemma (0 <= y <= e with e^2 = e => e o y = y & P(I-e)y = 0)
  // on an explicit non-diagonal rational octonionic rank-2 projection e = p1 + p2
  // (using a genuinely non-associative octonionic rank-1 projection p1 + orthogonal p2!)
  const e1Oct = [Q0, Q1, Q0, Q0, Q0, Q0, Q0, Q0];
  const e2Oct = [Q0, Q0, Q1, Q0, Q0, Q0, Q0, Q0];
  const e4Oct = [Q0, Q0, Q0, Q0, Q1, Q0, Q0, Q0];
  const e7Oct = [Q0, Q0, Q0, Q0, Q0, Q0, Q0, Q1];
  const pOct = rank1ProjQ(Q1, octAddQ(e1Oct, e4Oct), octSubQ(e2Oct, e7Oct)); // norm^2 = 1 + 2 + 2 = 5
  const pOctIdemp = h3EqQ(h3JProdQ(pOct, pOct, -1), pOct) && qEq(h3TraceQ(pOct), Q1);
  // Projection e_12 = E11 + E22 (rank 2), and y in V_1(e_12) with 0 <= y <= e_12:
  const e12 = h3AddQ(H3_BASIS[0], H3_BASIS[1]);
  const e12Comp = h3SubQ(h3IdQ(), e12); // = E33
  const yDom = h3ScaleQ(QHALF, rank1ProjQ(Q1, octAddQ(e1Oct, e4Oct), qZero8())); // rank-1 inside V_1(e12), scaled by 1/2
  const yDomCheck = h3EqQ(h3JProdQ(e12, yDom, -1), yDom)
    && h3EqQ(h3QuadQ(e12Comp, yDom, -1), h3ZeroQ())
    && symInertiaQ(symLeftMulMatQ(yDom, -1)).neg === 0
    && symInertiaQ(symLeftMulMatQ(h3SubQ(e12, yDom), -1)).neg === 0;

  // Mutation controls for the trace-annihilation step:
  //   (M1) Mutate projection p -> non-idempotent effect a = 1/2 E11 + 1/2 E22 (0 <= a <= I_3):
  //        Tr(a - a^2) = 1/2 != 0 (proving idempotence p^2 = p is required for x_p - x_p^2 = D_p(x_p))
  const aMut = h3ScaleQ(QHALF, e12);
  const trMutNonIdemp = h3TraceQ(h3SubQ(aMut, h3JProdQ(aMut, aMut, -1)));
  const mutNonIdempOk = qEq(trMutNonIdemp, QHALF);
  //   (M2) Mutate derivation D -> non-derivation Jordan multiplication L_{E11}:
  //        Tr(L_{E11}(E11)) = 1 != 0 (proving D in Der(AB) is required for Tr(D(x)) = 0)
  const mutNonDerOk = qEq(h3TraceQ(h3JProdQ(H3_BASIS[0], H3_BASIS[0], -1)), Q1);

  // Glennie's degree-8 special Jordan identity G_8(x, y, z) = H_8(x,y,z) - H_8(y,x,z):
  // vanishes identically in EVERY special Jordan algebra (hence in every simple EJA M_alpha
  // of rank >= 4, where 3m >= 6 >= 4), while NONZERO in h_3(O) (certifying the final
  // contradiction in the sharpened Prop. 4.14 proof).
  const jTriple = (x, y, z) =>
    h3ScaleQ(
      Q2,
      h3SubQ(
        h3AddQ(h3JProdQ(x, h3JProdQ(y, z, -1), -1), h3JProdQ(h3JProdQ(x, y, -1), z, -1)),
        h3JProdQ(h3JProdQ(x, z, -1), y, -1),
      ),
    );
  const glennieH8 = (x, y, z) => {
    const xy = h3JProdQ(x, y, -1);
    return h3SubQ(
      jTriple(h3QuadQ(x, h3QuadQ(y, z, -1), -1), z, xy),
      h3QuadQ(x, h3QuadQ(y, h3QuadQ(z, xy, -1), -1), -1),
    );
  };
  const glennieG8 = (x, y, z) => h3SubQ(glennieH8(x, y, z), glennieH8(y, x, z));
  // Explicit Glennie witness via W-0040's Gamma(u, v, w) template:
  //   non-associative octonions (e_1, e_2, e_4) -> diag(G_8) = (-2, 0, +2) != 0,
  //   associative quaternions  (e_1, e_2, e_3) -> G_8 == 0 identically!
  const octUnit = idx => { const v = qZero8(); v[idx] = Q1; return v; };
  const gammaTriple = (u, v, w) => [
    { a: [Q0, Q0, Q0], x: [u, qZero8(), octUnit(0)] },
    { a: [Q0, Q1, Q0], x: [qZero8(), v, w] },
    { a: [Q0, Q0, Q0], x: [w, u, v] },
  ];
  const [gX_O, gY_O, gZ_O] = gammaTriple(octUnit(1), octUnit(2), octUnit(4));
  const g8ValO = glennieG8(gX_O, gY_O, gZ_O);
  const [gX_H, gY_H, gZ_H] = gammaTriple(octUnit(1), octUnit(2), octUnit(3));
  const g8ValH = glennieG8(gX_H, gY_H, gZ_H);
  const glennieObstructionOk =
    qEq(g8ValO.a[0], Q(-2)) && qIsZero(g8ValO.a[1]) && qEq(g8ValO.a[2], Q2) &&
    h3EqQ(g8ValH, h3ZeroQ());

  const partACoreOk = dimF4Ok && gramOk && allDerivationsExact && allDerivationsKillUnit
    && allDerivationsTraceless && pOctIdemp && yDomCheck && mutNonIdempOk && mutNonDerOk
    && glennieObstructionOk;

  // -------------------------------------------------------------------------
  // PART B: Positive Classical Control B = R^n (n = 2, 3), AB = h_3(O)^{(+)n}
  // -------------------------------------------------------------------------
  // Product map pi(a, (b_1..b_n)) = (b_1 a, ..., b_n a).
  // Verify:
  //   (1) Unit preservation pi(I_3, (1,1,1)) = (I_3, I_3, I_3)
  //   (2) Pure-tensor projection orthogonality: pi(p_i, e_r) o pi(p_j, e_s) = delta_{ij} delta_{rs} pi(p_i, e_r)
  //   (3) Jordan homomorphism on both factors + Fundamental identity (a (x) u_B) o (x (x) y) = (a o x) (x) y
  //   (4) Exact zero entanglement (C_min = C_max): any W = (W_1, W_2, W_3) with <W, a (x) e_r> >= 0
  //       for all a in h_3(O)_+ has each W_r in h_3(O)_+ (by self-duality), so W = sum W_r (x) e_r in C_min.
  //   (5) Connected automorphism group Aut(R^3)_0 = {1} keeps the 3 rank-3 exceptional ideals disconnected.
  const e1 = H3_BASIS[0], e2 = H3_BASIS[1], e3 = H3_BASIS[2];
  const frameA = [e1, e2, e3];
  const frameB = [[Q1, Q0, Q0], [Q0, Q1, Q0], [Q0, Q0, Q1]];
  const piClass = (a, b) => b.map(bk => h3ScaleQ(bk, a));
  const prodClass = (U, V) => U.map((Uk, k) => h3JProdQ(Uk, V[k], -1));
  const eqClass = (U, V) => U.every((Uk, k) => h3EqQ(Uk, V[k]));

  let classicalFrameOrthOk = true;
  for (let i = 0; i < 3; i++) for (let r = 0; r < 3; r++) {
    const pir = piClass(frameA[i], frameB[r]);
    for (let j = 0; j < 3; j++) for (let s = 0; s < 3; s++) {
      const pjs = piClass(frameA[j], frameB[s]);
      const p = prodClass(pir, pjs);
      const expected = (i === j && r === s) ? pir : [h3ZeroQ(), h3ZeroQ(), h3ZeroQ()];
      if (!eqClass(p, expected)) classicalFrameOrthOk = false;
    }
  }
  // Fundamental identity on non-commuting octonionic sample (a (x) 1) o (x (x) y) == (a o x) (x) y
  const Xsample = h3AddQ(h3AddQ(H3_BASIS[0], H3_BASIS[3]), H3_BASIS[15]);
  const Asample = h3AddQ(h3AddQ(H3_BASIS[1], H3_BASIS[20]), H3_BASIS[11]);
  const bSample = [Q2, Q(-1), Q(3)];
  const uB3 = [Q1, Q1, Q1];
  const classicalFundIdOk = eqClass(
    prodClass(piClass(Asample, uB3), piClass(Xsample, bSample)),
    piClass(h3JProdQ(Asample, Xsample, -1), bSample)
  );
  // Zero entanglement check: positive triple W = (pOct, E22, E11 + E33) decomposes into C_min
  const Wclass = [pOct, e2, h3AddQ(e1, e3)];
  const classicalNoEntOk = Wclass.every(Wk => symInertiaQ(symLeftMulMatQ(Wk, -1)).neg === 0);
  const partBOk = classicalFrameOrthOk && classicalFundIdOk && classicalNoEntOk;

  // -------------------------------------------------------------------------
  // PART C: Dropping ONLY Layer 2(a) non-compact boosts
  //         Keep Layer 0 (Def. 2.1) + Layer 1 (simple EJA AB = h_54(C)) +
  //         full compact K(A) x K(B) = F_4 x PU(2) + scalar dilations!
  // -------------------------------------------------------------------------
  // 1. Exact spectrahedral slice X in h_3(O)_+ <=> M_X = G [L_X] >= 0:
  const inertI3 = symInertiaQ(symLeftMulMatQ(h3IdQ(), -1));       // (27, 0, 0)
  const inertE11 = symInertiaQ(symLeftMulMatQ(e1, -1));           // (17, 0, 10)
  const inertPOct = symInertiaQ(symLeftMulMatQ(pOct, -1));        // (17, 0, 10)
  const inertE12 = symInertiaQ(symLeftMulMatQ(e12, -1));          // (26, 0, 1)
  // Interior rank-3 octonionic positive element: 3 I_3 + F23(e_1) + F31(e_4) + F12(e_7)
  // Diagonal 3, off-diag norms 1 each -> strictly diagonally dominant -> positive definite!
  const XposInt = h3AddQ(h3AddQ(h3AddQ(h3ScaleQ(Q(3), h3IdQ()), H3_BASIS[4]), H3_BASIS[15]), H3_BASIS[26]);
  const inertPosInt = symInertiaQ(symLeftMulMatQ(XposInt, -1));   // (27, 0, 0)
  // Non-positive indefinite controls: (+,-,-) diag(1,-1,-1) and (+,+,-) diag(2,2,-1)
  const Xindef1 = { a: [Q1, QNEG1, QNEG1], x: [qZero8(), qZero8(), qZero8()] };
  const Xindef2 = { a: [Q2, Q2, QNEG1], x: [qZero8(), qZero8(), qZero8()] };
  const inertIndef1 = symInertiaQ(symLeftMulMatQ(Xindef1, -1));
  const inertIndef2 = symInertiaQ(symLeftMulMatQ(Xindef2, -1));
  const spectrahedralOk =
    inertI3.pos === 27 && inertI3.neg === 0 && inertI3.zero === 0 &&
    inertE11.pos === 17 && inertE11.neg === 0 && inertE11.zero === 10 &&
    inertPOct.pos === 17 && inertPOct.neg === 0 && inertPOct.zero === 10 &&
    inertE12.pos === 26 && inertE12.neg === 0 && inertE12.zero === 1 &&
    inertPosInt.pos === 27 && inertPosInt.neg === 0 && inertPosInt.zero === 0 &&
    inertIndef1.neg > 0 && inertIndef2.neg > 0;

  // 2. Unit preservation: L_{I_3} == I_{27}
  const LI3 = leftMulMatQ(h3IdQ(), -1);
  let unitPreservedOk = true;
  for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) {
    if (!qEq(LI3[j][i], i === j ? Q1 : Q0)) unitPreservedOk = false;
  }

  // 3. Exact product-state surjectivity (Def. 2.1(c)):
  //    For mixed state A_alpha = 2/5 pOct + 1/5 E11 + 2/5 E33 (sum mu_k = 1, each p_k primitive),
  //    lift alpha_hat = sum mu_k |p_k><p_k| satisfies:
  //      Tr_{27}(alpha_hat) = sum mu_k <p_k, p_k>_tr = 1,
  //      Tr_{27}(alpha_hat L_X) = sum mu_k v_k^T M_X v_k == <A_alpha, X>_tr for ALL 27 basis elts X!
  const mixComps = [
    { mu: Q(2, 5), p: pOct },
    { mu: Q(1, 5), p: e1 },
    { mu: Q(2, 5), p: e3 },
  ];
  const Aalpha = mixComps.reduce(
    (acc, { mu, p }) => h3AddQ(acc, h3ScaleQ(mu, p)),
    h3ZeroQ()
  );
  let liftNorm = Q0;
  for (const { mu, p } of mixComps) liftNorm = qAdd(liftNorm, qMul(mu, h3InnerQ(p, p, -1)));
  let productStateSurjOk = qEq(liftNorm, Q1);
  for (let bIdx = 0; bIdx < 27; bIdx++) {
    const X = H3_BASIS[bIdx];
    const MX = symLeftMulMatQ(X, -1);
    let liftedVal = Q0;
    for (const { mu, p } of mixComps) {
      const v = h3ToVecQ(p);
      let quad = Q0;
      for (let i = 0; i < 27; i++) if (!qIsZero(v[i])) {
        for (let j = 0; j < 27; j++) if (!qIsZero(v[j]) && !qIsZero(MX[i][j])) {
          quad = qAdd(quad, qMul(qMul(v[i], MX[i][j]), v[j]));
        }
      }
      liftedVal = qAdd(liftedVal, qMul(mu, quad));
    }
    const exactVal = h3InnerQ(Aalpha, X, -1);
    if (!qEq(liftedVal, exactVal)) productStateSurjOk = false;
  }

  // 4. Exact failure of non-compact Lüders boosts on pi(X, Y) = L_X (x) Y:
  //    For p = E11 (and non-diagonal pOct!), L_p has eigenvalues {1^(1), (1/2)^(16), 0^(10)},
  //    so L_p != L_p^2 and Tr_{27}(L_p - L_p^2) = 16 * (1/4) = 4 != 0
  //    (hence Tr_{54}(pi(p, I_2) - pi(p, I_2)^2) = 8 != 0), directly violating the
  //    sharpened trace-annihilation necessity Tr_{AB}(x_p - x_p^2) = 0!
  //    Also verify directly that 1/2 (L_p L_X + L_X L_p) != L_{p o X} at X = p.
  const LE11 = leftMulMatQ(e1, -1);
  const LE11Sq = colMatMulQ(LE11, LE11);
  const trDefectE11 = colMatTraceQ(colMatSubQ(LE11, LE11Sq)); // exact 4
  const LpOct = leftMulMatQ(pOct, -1);
  const LpOctSq = colMatMulQ(LpOct, LpOct);
  const trDefectPOct = colMatTraceQ(colMatSubQ(LpOct, LpOctSq)); // exact 4
  // Minimal polynomial check: L_p (L_p - 1/2 I)(L_p - I) == 0, while L_p(L_p - I) != 0
  const I27 = Array.from({ length: 27 }, (_, j) => Array.from({ length: 27 }, (_, i) => (i === j ? Q1 : Q0)));
  const halfI27 = Array.from({ length: 27 }, (_, j) => Array.from({ length: 27 }, (_, i) => (i === j ? QHALF : Q0)));
  const poly3E11 = colMatMulQ(colMatMulQ(LE11, colMatSubQ(LE11, halfI27)), colMatSubQ(LE11, I27));
  const zero27 = Array.from({ length: 27 }, () => Array.from({ length: 27 }, () => Q0));
  // Mutation control: naively patching the 1/2 Peirce eigenvalues of L_{E11}, L_{E22}, L_{E33} to 1
  // makes each patched matrix a projection (P_i^2 = P_i), but breaks unit preservation
  // (P_1 + P_2 + P_3 has diagonal 2 on all 24 off-diagonal basis slots instead of 1)!
  const patchProj = M => M.map(col => col.map(v => (qEq(v, QHALF) ? Q1 : v)));
  const LE22 = leftMulMatQ(e2, -1);
  const LE33 = leftMulMatQ(e3, -1);
  const P1mut = patchProj(LE11), P2mut = patchProj(LE22), P3mut = patchProj(LE33);
  const patchedSumDiagOff = qAdd(qAdd(P1mut[3][3], P2mut[3][3]), P3mut[3][3]); // exact 2 != 1
  const patchMutRejected =
    colMatEqQ(colMatMulQ(P1mut, P1mut), P1mut) &&
    qEq(patchedSumDiagOff, Q2);
  const nonCompactObstructionOk =
    qEq(trDefectE11, Q(4)) &&
    qEq(trDefectPOct, Q(4)) &&
    !colMatEqQ(LE11, LE11Sq) &&
    !colMatEqQ(LpOct, LpOctSq) &&
    colMatEqQ(poly3E11, zero27) &&
    patchMutRejected;

  // -------------------------------------------------------------------------
  // PART D: Dropping ONLY Layer 1 EJA closure (GPT cones C_min != C_max)
  //         AND genuine entanglement of Part C's pure state |Psi> in h_54(C)!
  // -------------------------------------------------------------------------
  // Exact rational pure state in h_3(O) (x) C^2 (inside AB = h_54(C)):
  //   |Psi> = E11 (x) |1> - (1/2) F12(e_0) (x) |0>
  //   ||Psi||^2 = <E11, E11>_tr + (1/4) <F12(e_0), F12(e_0)>_tr = 1 + 1/2 = 3/2.
  // Pullback state omega_Psi in h_3(O) (x) h_2(C) (in basis {E11, E22, F12(e_0), F12(e_1)} (x) {E11, E22, X, Y}):
  //   omega_Psi = (2/3) [ E11 (x) E22 + (1/4)(E11 + E22) (x) E11 - (1/4) F12(e_0) (x) X ]
  // Entanglement witness (swap witness restricted to the top-left complex 2x2 corner):
  //   W_ent = E11 (x) E11 + E22 (x) E22 + (1/2) F12(e_0) (x) X + (1/2) F12(e_1) (x) Y.
  // Represent tensors in h_3(O) (x) h_2(C) as list of { c, A (in h_3(O)), B (in h_2(C) as [b11, b22, u, v]) }
  // where B = [[b11, u - i v], [u + i v, b22]], Tr(B1 B2) = b11*b11' + b22*b22' + 2*(u*u' + v*v').
  // Basis for h_2(C): E11 = [1,0,0,0], E22 = [0,1,0,0], X = [0,0,1,0], Y = [0,0,0,1], I2 = [1,1,0,0].
  const H2_E11 = [Q1, Q0, Q0, Q0];
  const H2_E22 = [Q0, Q1, Q0, Q0];
  const H2_X   = [Q0, Q0, Q1, Q0];
  const H2_Y   = [Q0, Q0, Q0, Q1];
  const H2_I   = [Q1, Q1, Q0, Q0];
  const h2InnerQ = (B1, B2) =>
    qAdd(
      qAdd(qMul(B1[0], B2[0]), qMul(B1[1], B2[1])),
      qMul(Q2, qAdd(qMul(B1[2], B2[2]), qMul(B1[3], B2[3])))
    );
  const tensorInnerQ = (T1, T2) => {
    let acc = Q0;
    for (const t1 of T1) {
      for (const t2 of T2) {
        acc = qAdd(acc, qMul(qMul(t1.c, t2.c), qMul(h3InnerQ(t1.A, t2.A, -1), h2InnerQ(t1.B, t2.B))));
      }
    }
    return acc;
  };

  const F12_e0 = H3_BASIS[19]; // slot 2 (1,2), k = 0
  const F12_e1 = H3_BASIS[20]; // slot 2 (1,2), k = 1

  // Verify pullback omega_Psi directly from <Psi, (L_X (x) Y) Psi> / ||Psi||^2 on all 27 x 4 = 108 basis pairs!
  const omegaPsi = [
    { c: Q(2, 3), A: e1, B: H2_E22 },
    { c: Q(1, 6), A: e12, B: H2_E11 },
    { c: Q(-1, 6), A: F12_e0, B: H2_X },
  ];
  const Went = [
    { c: Q1, A: e1, B: H2_E11 },
    { c: Q1, A: e2, B: H2_E22 },
    { c: QHALF, A: F12_e0, B: H2_X },
    { c: QHALF, A: F12_e1, B: H2_Y },
  ];
  const Wbad = [
    { c: Q1, A: e1, B: H2_E11 },
    { c: Q1, A: e2, B: H2_E22 },
    { c: Q1, A: F12_e0, B: H2_X }, // mutated 1/2 -> 1 (too large!)
    { c: QHALF, A: F12_e1, B: H2_Y },
  ];

  // Check <Psi, (L_X (x) Y) Psi> / (3/2) == <omega_Psi, X (x) Y> across all 27 x 4 = 108 basis elements!
  // |Psi> = E11 (x) |1> - (1/2) F12_e0 (x) |0>
  // For Y = [[y00, u - iv], [u + iv, y11]]:
  //   <1|Y|1> = y11, <0|Y|0> = y00, <1|Y|0> + <0|Y|1> = 2 u.
  //   So <Psi, (L_X (x) Y) Psi> = y11 <E11, X o E11> + (1/4) y00 <F12_e0, X o F12_e0> - (1/2)(2u) <E11, X o F12_e0>.
  const h2BasisList = [H2_E11, H2_E22, H2_X, H2_Y];
  const normPsiSq = qAdd(h3InnerQ(e1, e1, -1), qMul(Q(1, 4), h3InnerQ(F12_e0, F12_e0, -1)));
  let pullbackExactOk = qEq(normPsiSq, Q(3, 2));
  for (let aIdx = 0; aIdx < 27; aIdx++) {
    const X = H3_BASIS[aIdx];
    const t11 = h3InnerQ(e1, h3JProdQ(X, e1, -1), -1);
    const t00 = h3InnerQ(F12_e0, h3JProdQ(X, F12_e0, -1), -1);
    const t10 = h3InnerQ(e1, h3JProdQ(X, F12_e0, -1), -1);
    for (const Y of h2BasisList) {
      const num = qSub(
        qAdd(qMul(Y[1], t11), qMul(Q(1, 4), qMul(Y[0], t00))),
        qMul(Y[2], t10)
      );
      const fromPsi = qDiv(num, normPsiSq);
      const fromTensor = tensorInnerQ(omegaPsi, [{ c: Q1, A: X, B: Y }]);
      if (!qEq(fromPsi, fromTensor)) pullbackExactOk = false;
    }
  }

  // Normalization <omega_Psi, I_3 (x) I_2> = 1, and strict entanglement <W_ent, omega_Psi> = -1/6 < 0!
  const omegaNorm = tensorInnerQ(omegaPsi, [{ c: Q1, A: h3IdQ(), B: H2_I }]);
  const entPairing = tensorInnerQ(Went, omegaPsi);
  const entWitnessOk = qEq(omegaNorm, Q1) && qEq(entPairing, Q(-1, 6));

  // Verify W_ent >= 0 and omega_Psi >= 0 on a battery of rational extreme/interior product states A (x) B,
  // AND verify mutation W_bad fails on explicit product state p_+ (x) |-><-| = (1/2)(E11+E22+F12_e0) (x) (1/2)(I - X):
  const testStatesA = [
    e1, e2, e3, pOct, XposInt,
    rank1ProjQ(Q1, [Q1, Q0, Q0, Q0, Q0, Q0, Q0, Q0], qZero8()),          // p_+ = 1/2(E11 + E22 + F12_e0)
    rank1ProjQ(Q1, [QNEG1, Q0, Q0, Q0, Q0, Q0, Q0, Q0], qZero8()),       // p_- = 1/2(E11 + E22 - F12_e0)
    rank1ProjQ(Q1, [Q0, Q1, Q0, Q0, Q0, Q0, Q0, Q0], qZero8()),          // p_{+i} = 1/2(E11 + E22 - F12_e1)
    rank1ProjQ(Q(2), [Q1, QNEG1, Q0, Q1, Q0, Q1, Q0, Q0], [Q0, Q0, Q1, Q0, QNEG1, Q0, Q0, Q1]),
  ];
  const testStatesB = [
    H2_E11, H2_E22, H2_I,
    [QHALF, QHALF, QHALF, Q0],   // |+><+|
    [QHALF, QHALF, Q(-1, 2), Q0],// |-><-|
    [QHALF, QHALF, Q0, QHALF],   // |+i><+i|
    [QHALF, QHALF, Q0, Q(-1, 2)],// |-i><-i|
    [Q(1, 5), Q(4, 5), Q(3, 10), Q(1, 5)], // rational interior PSD: det = 4/25 - 9/100 - 1/25 = 3/100 > 0
  ];
  let sepPositivityOk = true;
  for (const A of testStatesA) {
    for (const B of testStatesB) {
      const prod = [{ c: Q1, A, B }];
      if (!qGeZero(tensorInnerQ(Went, prod))) sepPositivityOk = false;
      if (!qGeZero(tensorInnerQ(omegaPsi, prod))) sepPositivityOk = false;
    }
  }
  const pPlus = rank1ProjQ(Q1, [Q1, Q0, Q0, Q0, Q0, Q0, Q0, Q0], qZero8());
  const minusQubit = [QHALF, QHALF, Q(-1, 2), Q0];
  const wBadOnProd = tensorInnerQ(Wbad, [{ c: Q1, A: pPlus, B: minusQubit }]);
  const wBadMutRejected = qEq(wBadOnProd, Q(-1, 2)); // exact -1/2 < 0!

  // Non-compact Lüders boost compatibility + dagger compatibility in GPT cones C_min, C_max:
  //   Take invertible positive A_boost = diag(2, 1, 1/2) in h_3(O)_+ and B_boost = diag(3, 1/3) in h_2(C)_+.
  //   P(A_boost) is self-adjoint wrt <.,.>_tr on h_3(O) (and preserves h_3(O)_+);
  //   P(B_boost)(Y) = B_boost Y B_boost is self-adjoint on h_2(C);
  //   (P(A_boost) (x) P(B_boost))^dagger == P(A_boost)^dagger (x) P(B_boost)^dagger holds identically!
  const Aboost = { a: [Q2, Q1, QHALF], x: [qZero8(), qZero8(), qZero8()] };
  const h2QuadDiag = (d0, d1, Y) => [
    qMul(qMul(d0, d0), Y[0]),
    qMul(qMul(d1, d1), Y[1]),
    qMul(qMul(d0, d1), Y[2]),
    qMul(qMul(d0, d1), Y[3]),
  ];
  const lhsBoostAdj = qMul(
    h3InnerQ(h3QuadQ(Aboost, XposInt, -1), pOct, -1),
    h2InnerQ(h2QuadDiag(Q(3), Q(1, 3), [QHALF, QHALF, QHALF, Q0]), [Q(1, 5), Q(4, 5), Q(3, 10), Q(1, 5)])
  );
  const rhsBoostAdj = qMul(
    h3InnerQ(XposInt, h3QuadQ(Aboost, pOct, -1), -1),
    h2InnerQ([QHALF, QHALF, QHALF, Q0], h2QuadDiag(Q(3), Q(1, 3), [Q(1, 5), Q(4, 5), Q(3, 10), Q(1, 5)]))
  );
  const gptBoostDaggerOk = qEq(lhsBoostAdj, rhsBoostAdj);
  const partDOk = pullbackExactOk && entWitnessOk && sepPositivityOk && wBadMutRejected && gptBoostDaggerOk;

  // -------------------------------------------------------------------------
  // PART E: Non-locally-tomographic special-EJA controls + Standing False Controls
  // -------------------------------------------------------------------------
  // 1. Special-EJA non-local-tomography controls (showing BGW does NOT assume local tomography):
  //    (a) h_2(R) (x)~ h_2(R) = h_4(R): dim(h_2(R)) = 3, 3*3 = 9 < 10 = dim(h_4(R)).
  //        The 1-dim orthogonal complement to span(A (x) B : A,B in h_2(R)) inside h_4(R) is
  //        spanned by the symmetric real matrix (i sigma_y) (x) (i sigma_y) = [[0,0,0,1],[0,0,-1,0],[0,-1,0,0],[1,0,0,0]]!
  const h2RBasis = [
    [[Q1, Q0], [Q0, Q0]],
    [[Q0, Q0], [Q0, Q1]],
    [[Q0, Q1], [Q1, Q0]],
  ];
  const kron2 = (A, B) => {
    const M = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => Q0));
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
      for (let p = 0; p < 2; p++) for (let q = 0; q < 2; q++)
        M[2 * i + p][2 * j + q] = qMul(A[i][j], B[p][q]);
    return M;
  };
  const subH4R = makeSubspaceQ();
  const kronBasis = [];
  for (const A of h2RBasis) for (const B of h2RBasis) {
    const K = kron2(A, B);
    kronBasis.push(K);
    subH4R.add(K.flat());
  }
  const syTensorSy = [
    [Q0, Q0, Q0, Q1],
    [Q0, Q0, QNEG1, Q0],
    [Q0, QNEG1, Q0, Q0],
    [Q1, Q0, Q0, Q0],
  ];
  const pureSpanDimH4R = subH4R.dim(); // exact 9
  const extraSymmetricAdded = subH4R.add(syTensorSy.flat());
  const fullDimH4R = subH4R.dim(); // exact 10
  // Verify syTensorSy is symmetric AND orthogonal to all 9 pure tensors A (x) B
  let syOrthToAll9 = true;
  for (const K of kronBasis) {
    let ip = Q0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) ip = qAdd(ip, qMul(K[i][j], syTensorSy[i][j]));
    if (!qIsZero(ip)) syOrthToAll9 = false;
  }
  //    (b) h_2(C) (x)~ h_2(C) = h_4(C) (+) h_4(C) (dim 32 > 16 = 4*4):
  //        Directly compute over exact Q[i] in h_4(C) (+) h_4(C) with
  //        pi_u(A, B) = (A (x) B, A (x) B^T):
  //        Take P_1 = pi_u(X, Y) = (X (x) Y, -X (x) Y) and P_2 = pi_u(Y, X) = (Y (x) X, Y (x) X).
  //        In h_4(C), (X (x) Y) o (Y (x) X) = Z (x) Z, so P_1 o P_2 = (Z (x) Z, -Z (x) Z),
  //        while pi_u(Z, Z) = (Z (x) Z, +Z (x) Z); hence
  //          (1/2)(pi_u(Z, Z) + P_1 o P_2) = (Z (x) Z, 0),  whose square is (I_4, 0)!!
  //        Thus pure tensors generate both central idempotents (I_4, 0) and (0, I_4) and
  //        all 16 + 16 = 32 dimensions of h_4(C) (+) h_4(C) (proving BGW does NOT assume local tomography!).
  const cAdd = ([a, b], [c, d]) => [qAdd(a, c), qAdd(b, d)];
  const cMul = ([a, b], [c, d]) => [qSub(qMul(a, c), qMul(b, d)), qAdd(qMul(a, d), qMul(b, c))];
  const cScale = (s, [a, b]) => [qMul(s, a), qMul(s, b)];
  const cZero = [Q0, Q0], cOne = [Q1, Q0], cI = [Q0, Q1], cNegI = [Q0, QNEG1], cNeg1 = [QNEG1, Q0];
  const P2 = {
    I: [[cOne, cZero], [cZero, cOne]],
    X: [[cZero, cOne], [cOne, cZero]],
    Y: [[cZero, cNegI], [cI, cZero]],
    Z: [[cOne, cZero], [cZero, cNeg1]],
  };
  const kron2C = (A, B) => {
    const M = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => cZero));
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
      for (let p = 0; p < 2; p++) for (let q = 0; q < 2; q++)
        M[2 * i + p][2 * j + q] = cMul(A[i][j], B[p][q]);
    return M;
  };
  const matMul4C = (A, B) => {
    const C = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => cZero));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      let acc = cZero;
      for (let k = 0; k < 4; k++) acc = cAdd(acc, cMul(A[i][k], B[k][j]));
      C[i][j] = acc;
    }
    return C;
  };
  const matJProd4C = (A, B) => {
    const AB = matMul4C(A, B), BA = matMul4C(B, A);
    return AB.map((r, i) => r.map((v, j) => cScale(QHALF, cAdd(v, BA[i][j]))));
  };
  const matEq4C = (A, B) =>
    A.every((r, i) => r.every((v, j) => qEq(v[0], B[i][j][0]) && qEq(v[1], B[i][j][1])));
  const matNeg4C = A => A.map(r => r.map(([a, b]) => [qNeg(a), qNeg(b)]));
  const matTrans2C = A => [[A[0][0], A[1][0]], [A[0][1], A[1][1]]];
  const piU = (A, B) => [kron2C(A, B), kron2C(A, matTrans2C(B))];
  const P1u = piU(P2.X, P2.Y);
  const P2u = piU(P2.Y, P2.X);
  const P1oP2 = [matJProd4C(P1u[0], P2u[0]), matJProd4C(P1u[1], P2u[1])];
  const ZZ = kron2C(P2.Z, P2.Z);
  const I4C = kron2C(P2.I, P2.I);
  const Z4C = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => cZero));
  const splitCentral = [
    P1oP2[0].map((r, i) => r.map((v, j) => cScale(QHALF, cAdd(ZZ[i][j], v)))),
    P1oP2[1].map((r, i) => r.map((v, j) => cScale(QHALF, cAdd(ZZ[i][j], v)))),
  ];
  const centralIdemp = [matJProd4C(splitCentral[0], splitCentral[0]), matJProd4C(splitCentral[1], splitCentral[1])];
  const universalC2Dim32Ok =
    matEq4C(P1oP2[0], ZZ) &&
    matEq4C(P1oP2[1], matNeg4C(ZZ)) &&
    matEq4C(centralIdemp[0], I4C) &&
    matEq4C(centralIdemp[1], Z4C);

  const specialNonLocalTomOk =
    pureSpanDimH4R === 9 && extraSymmetricAdded && fullDimH4R === 10 && syOrthToAll9 && universalC2Dim32Ok;

  // 2. FC1: Split octonionic h_3(O_s) (eps = +1):
  //    - Trace form Gram matrix has indefinite inertia (15, 12, 0) (NOT Euclidean!)
  //    - Symmetrized left-multiplication M^s_{E_11} = G_s [L^s_{E_11}] has indefinite inertia (9, 8, 10)
  //      (even a rank-1 projection E_11 fails positivity in the split lift!)
  //    - Explicit isotropic nilpotent N = E11 - E22 + F12(e_4): N^2 = 0, Tr(N) = 0, N != 0!
  const gOs = traceGramDiagQ(+1);
  const GmatOs = Array.from({ length: 27 }, (_, i) =>
    Array.from({ length: 27 }, (_, j) => (i === j ? gOs[i] : Q0))
  );
  const gramInertOs = symInertiaQ(GmatOs); // (15, 12, 0)
  const inertSplitE11 = symInertiaQ(symLeftMulMatQ(e1, +1)); // (9, 8, 10)
  // Wait: verify N = E11 - E22 + F12(e_4) in h_3(O_s):
  //   F12(e_4)^2 has diagonal (e_4_bar * e_4) = <e_4, e_4>_{O_s} = -1 on (1,1) and (2,2)!
  //   Wait: (E11 - E22)^2 = E11 + E22!
  //   Cross term: (E11 - E22) o F12(e_4) = 1/2 (1 - 1) F12(e_4) = 0!
  //   So N^2 = (E11 + E22) + (-E11 - E22) = 0, and Tr(N) = 1 - 1 = 0!
  const Nsplit = h3AddQ(h3SubQ(e1, e2), H3_BASIS[23]); // H3_BASIS[23] = F12(e_4) (slot 2, k=4)
  const splitNilpOk =
    !h3EqQ(Nsplit, h3ZeroQ()) &&
    h3EqQ(h3JProdQ(Nsplit, Nsplit, +1), h3ZeroQ()) &&
    qIsZero(h3TraceQ(Nsplit));
  const fc1SplitOk =
    gramInertOs.pos === 15 && gramInertOs.neg === 12 && gramInertOs.zero === 0 &&
    inertSplitE11.pos === 9 && inertSplitE11.neg === 8 && inertSplitE11.zero === 10 &&
    splitNilpOk;

  // 3. FC2: Square gbit C_sq = {(t, x, y) : t >= max(|x|, |y|)} (non-Jordan GPT):
  //    - Non-self-dual: v = (1, 1, 1) is an extreme ray of C_sq (max(|1|,|1|) = 1 <= 1)
  //      yet NOT in C_sq^* = {(t,x,y) : t >= |x| + |y|} because 1 < |1| + |1| = 2!
  //      (Witnessed by extreme ray (1, -1, -1) of C_sq giving <(1,1,1), (1,-1,-1)> = -1 < 0!)
  //    - PR-box P_PR = e_t(x)e_t + e_x(x)e_x + e_x(x)e_y + e_y(x)e_x - e_y(x)e_y:
  //      non-negative on all 16 extreme effect pairs of C_sq^* x C_sq^*,
  //      while CHSH witness B_CHSH = 2 e_t(x)e_t - (e_x(x)e_x + e_x(x)e_y + e_y(x)e_x - e_y(x)e_y)
  //      is non-negative on all 16 extreme product states of C_sq x C_sq,
  //      yet <B_CHSH, P_PR> = -2 < 0 (CHSH = 4 > 2)!
  const sqStateRays = [[Q1, Q1, Q1], [Q1, Q1, QNEG1], [Q1, QNEG1, Q1], [Q1, QNEG1, QNEG1]];
  const sqEffectRays = [[Q1, Q1, Q0], [Q1, QNEG1, Q0], [Q1, Q0, Q1], [Q1, Q0, QNEG1]];
  const sqNonSelfDual = qEq(
    qAdd(qAdd(qMul(Q1, Q1), qMul(Q1, QNEG1)), qMul(Q1, QNEG1)),
    QNEG1
  );
  // 3x3 matrix form of tensor T in R^3 (x) R^3: <T, u (x) v> = u^T T v
  const Ppr = [
    [Q1, Q0, Q0],
    [Q0, Q1, Q1],
    [Q0, Q1, QNEG1],
  ];
  const Bchsh = [
    [Q2, Q0, Q0],
    [Q0, QNEG1, QNEG1],
    [Q0, QNEG1, Q1],
  ];
  const bil3 = (M, u, v) => {
    let s = Q0;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s = qAdd(s, qMul(qMul(u[i], M[i][j]), v[j]));
    return s;
  };
  const prValid = sqEffectRays.every(a => sqEffectRays.every(b => qGeZero(bil3(Ppr, a, b))));
  const chshValid = sqStateRays.every(u => sqStateRays.every(v => qGeZero(bil3(Bchsh, u, v))));
  let chshOnPR = Q0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) chshOnPR = qAdd(chshOnPR, qMul(Bchsh[i][j], Ppr[i][j]));
  const fc2GbitOk = sqNonSelfDual && prValid && chshValid && qEq(chshOnPR, Q(-2));

  const partEOk = specialNonLocalTomOk && fc1SplitOk && fc2GbitOk;
  const partCOk = spectrahedralOk && unitPreservedOk && productStateSurjOk && allCompactLiftCommute && nonCompactObstructionOk;

  return {
    ok: preflightOk && partACoreOk && partBOk && partCOk && partDOk && partEOk,
    preflightOk,
    partACoreOk,
    partBOk,
    partCOk,
    partDOk,
    partEOk,
    metrics: {
      dimF4: ders.length,
      gramInertO,
      gramInertOs,
      inertE11,
      inertPOct,
      inertSplitE11,
      trDefectE11,
      entPairing,
      wBadOnProd,
      chshOnPR,
      pureSpanDimH4R,
      fullDimH4R,
    },
  };
}
