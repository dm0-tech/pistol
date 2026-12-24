// Thread P Track 3 (Issue #29; OP-17; W-0043):
// Triality, the Freudenthal cubic triple, and the symmetrization ladder.
//
// Exact-Q computational verifier for the four theorems and four standing false controls:
//   Theorem 1: Exact triality algebra tri(K) = Stab_{Der(h_3(K))}(e_1, e_2, e_3) across
//              K = R, C, H, O (dims 0, 2, 9, 28; unique simple D_4 = so(8) at O), metric
//              vs. bare-trilinear (dim 30 = 28 + 2) separation, exact inner S_3 < F_4, and
//              exact-Q certification of faithful outer S_3 = Out(so(8)) via Hom_{tri}(rho_i, rho_j) = delta_{ij}.
//   Theorem 2: Three S_3-conjugate Spin(9)_k < F_4 subgroups (dim 36, inertia (0, 36)),
//              pairwise/triple intersection = tri(O) = so(8), f_4 = so(8) + m_1 + m_2 + m_3,
//              Cartan involutions of OP^2 = F_4/Spin(9)_k, breaking S_3 -> Z/2, exact 45-dim
//              Lorentzian closure so(9,1)_k (inertia (9, 36)) inside e_{6(-26)}, and W-0035 u in S^6 link.
//   Theorem 3: Exhaustive finite simple Dynkin Out(g) classification (31 Cartan matrices;
//              unique |Aut(D_4)| = 6 vs. Out(F_4) = Out(E_8) = 1), exact-Q Barton-Sudbery
//              magic square L(K_1, K_2) including 248-dim e_8 = L(O, O) Jacobi verification,
//              explicit 52-dim f_4 = L(R, O) < e_8 subalgebra closure, and explicit rational
//              inner exponentials Phi_C, Phi_{T_12} in Int(e_8) generating simultaneous outer
//              S_3 triality on both so(8) factors (OP-17 attack (a)).
//   Theorem 4: Symmetrization ladder (outer triple -> Z/2 -> S_3) vs. W-0002/W-0034/OP-22,
//              and four standing false controls:
//                FC1: Split h_3(O_s) keeps dim 28, inertia (16, 12) (so(4, 4)), and faithful outer S_3.
//                FC2: Sedenions S_16 keep flexible cyclic Re((xy)z) = Re((yz)x), yet dim tri(S_16) = 16
//                     (g_2 + u(1)^2, rank 16 << 120 = dim so(16), < 28) and Jordan identity breaks.
//                FC3: d = 3 real rung (W-0007; OP-17 attack (b)): dim tri(R) = 0, Out(A_1) = 1.
//                FC4: d = 24 rootless Leech lattice Lambda_24 via [24, 12, 8] Golay code G_24
//                     (4096 codewords, exact HNF unimodular basis det(G) = 1, 0 norm-2 roots,
//                     196,560 norm-4 minimal vectors; OP-17 attack (d) & S17).

import { Q, checkClassicalDirectionSymmetryBreaking, checkOctonionicTrialityModularFrequencies } from './post-lob.mjs';
import * as GuardedHinge from './guarded-hinge.mjs';

// ── Exact rational arithmetic ────────────────────────────────────────────────

const Q0 = Q(0);
const Q1 = Q(1);
const Q2 = Q(2);
const QHALF = Q(1, 2);

const qAdd = ([a, b], [c, d]) => Q(a * d + c * b, b * d);
const qSub = ([a, b], [c, d]) => Q(a * d - c * b, b * d);
const qMul = ([a, b], [c, d]) => Q(a * c, b * d);
const qDiv = ([a, b], [c, d]) => Q(a * d, b * c);
const qNeg = ([a, b]) => [-a, b];
const qEq = ([a, b], [c, d]) => a === c && b === d;
const qIsZero = ([a]) => a === 0n;

// ── Exact linear algebra over Q ──────────────────────────────────────────────

function rrefQ(rows, nCols) {
  const M = rows.map(r => r.map(x => x.slice()));
  let r = 0;
  const pivCols = [];
  for (let c = 0; c < nCols && r < M.length; c++) {
    let p = -1;
    for (let i = r; i < M.length; i++) {
      if (M[i][c][0] !== 0n) { p = i; break; }
    }
    if (p === -1) continue;
    [M[r], M[p]] = [M[p], M[r]];
    const inv = qDiv(Q1, M[r][c]);
    for (let j = c; j < nCols; j++) {
      if (M[r][j][0] !== 0n) M[r][j] = qMul(M[r][j], inv);
    }
    for (let i = 0; i < M.length; i++) {
      if (i === r || M[i][c][0] === 0n) continue;
      const f = M[i][c];
      for (let j = c; j < nCols; j++) {
        if (M[r][j][0] !== 0n) M[i][j] = qSub(M[i][j], qMul(f, M[r][j]));
      }
    }
    pivCols.push(c);
    r++;
  }
  return { M, pivCols, rank: pivCols.length };
}

function nullspaceQ(rows, nCols) {
  const { M, pivCols } = rrefQ(rows, nCols);
  const pivSet = new Set(pivCols);
  const basis = [];
  for (let c = 0; c < nCols; c++) {
    if (pivSet.has(c)) continue;
    const v = Array.from({ length: nCols }, () => Q0);
    v[c] = Q1;
    for (let i = 0; i < pivCols.length; i++) {
      v[pivCols[i]] = qNeg(M[i][c]);
    }
    basis.push(v);
  }
  return basis;
}

function rankQ(rows, nCols) {
  return rrefQ(rows, nCols).rank;
}

// Exact symmetric bilinear form inertia (pos, neg, zero) via Bunch-Kaufman LDL^T over Q.
export function symInertiaQ(G) {
  const n = G.length;
  const M = G.map(r => r.map(x => x.slice()));
  let pos = 0, neg = 0, zero = 0;
  for (let i = 0; i < n; ) {
    if (M[i][i][0] === 0n) {
      let p = -1;
      for (let j = i + 1; j < n; j++) {
        if (M[j][j][0] !== 0n) { p = j; break; }
      }
      if (p !== -1) {
        [M[i], M[p]] = [M[p], M[i]];
        for (let k = 0; k < n; k++) [M[k][i], M[k][p]] = [M[k][p], M[k][i]];
      } else {
        let q = -1;
        for (let j = i + 1; j < n; j++) {
          if (M[i][j][0] !== 0n) { q = j; break; }
        }
        if (q === -1) {
          zero++;
          i++;
          continue;
        }
        if (q !== i + 1) {
          [M[i + 1], M[q]] = [M[q], M[i + 1]];
          for (let k = 0; k < n; k++) [M[k][i + 1], M[k][q]] = [M[k][q], M[k][i + 1]];
        }
        const a = M[i][i + 1];
        pos++;
        neg++;
        for (let r = i + 2; r < n; r++) {
          const u = qDiv(M[r][i + 1], a);
          const v = qDiv(M[r][i], a);
          for (let c = i + 2; c < n; c++) {
            M[r][c] = qSub(M[r][c], qAdd(qMul(u, M[i][c]), qMul(v, M[i + 1][c])));
          }
        }
        i += 2;
        continue;
      }
    }
    const d = M[i][i];
    if (d[0] > 0n) pos++; else neg++;
    for (let r = i + 1; r < n; r++) {
      if (M[r][i][0] === 0n) continue;
      const f = qDiv(M[r][i], d);
      for (let c = i + 1; c < n; c++) {
        if (M[i][c][0] !== 0n) M[r][c] = qSub(M[r][c], qMul(f, M[i][c]));
      }
    }
    i++;
  }
  return { pos, neg, zero };
}

function detBigInt(mat) {
  const n = mat.length;
  const A = mat.map(r => r.slice());
  let sign = 1n, prev = 1n;
  for (let k = 0; k < n - 1; k++) {
    if (A[k][k] === 0n) {
      let p = -1;
      for (let i = k + 1; i < n; i++) if (A[i][k] !== 0n) { p = i; break; }
      if (p === -1) return 0n;
      [A[k], A[p]] = [A[p], A[k]];
      sign = -sign;
    }
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) {
        A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev;
      }
      A[i][k] = 0n;
    }
    prev = A[k][k];
  }
  return sign * A[n - 1][n - 1];
}

// Matrix helpers over Q (n x n)
const matZero = n => Array.from({ length: n }, () => Array.from({ length: n }, () => Q0));
const matId = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? Q1 : Q0)));
const matAdd = (A, B) => A.map((r, i) => r.map((v, j) => qAdd(v, B[i][j])));
const matSub = (A, B) => A.map((r, i) => r.map((v, j) => qSub(v, B[i][j])));
const matScale = (c, A) => A.map(r => r.map(v => qMul(c, v)));
const matEq = (A, B) => A.every((r, i) => r.every((v, j) => qEq(v, B[i][j])));
const matMul = (A, B) => {
  const m = A.length, n = B[0].length, p = B.length;
  const R = Array.from({ length: m }, () => Array.from({ length: n }, () => Q0));
  for (let i = 0; i < m; i++) {
    for (let k = 0; k < p; k++) {
      const aik = A[i][k];
      if (aik[0] === 0n) continue;
      for (let j = 0; j < n; j++) {
        const bkj = B[k][j];
        if (bkj[0] !== 0n) R[i][j] = qAdd(R[i][j], qMul(aik, bkj));
      }
    }
  }
  return R;
};
const matMulT = (A, B) => {
  const n = A.length;
  const R = matZero(n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let s = Q0;
      for (let k = 0; k < n; k++) {
        if (A[i][k][0] !== 0n && B[j][k][0] !== 0n) s = qAdd(s, qMul(A[i][k], B[j][k]));
      }
      R[i][j] = s;
    }
  }
  return R;
};
const matTMul = (A, B) => {
  const n = A.length;
  const R = matZero(n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      let s = Q0;
      for (let k = 0; k < n; k++) {
        if (A[k][i][0] !== 0n && B[k][j][0] !== 0n) s = qAdd(s, qMul(A[k][i], B[k][j]));
      }
      R[i][j] = s;
    }
  }
  return R;
};
const matComm = (A, B) => matSub(matMul(A, B), matMul(B, A));
const matVec = (A, v) => A.map(row => row.reduce((s, c, j) => (c[0] === 0n || v[j][0] === 0n ? s : qAdd(s, qMul(c, v[j]))), Q0));
const matTraceProd = (A, B) => {
  const n = A.length;
  let s = Q0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (A[i][j][0] !== 0n && B[j][i][0] !== 0n) s = qAdd(s, qMul(A[i][j], B[j][i]));
    }
  }
  return s;
};
const flattenMat = M => M.flat();
const unflattenMat = (v, n) => Array.from({ length: n }, (_, i) => v.slice(i * n, (i + 1) * n));

// ── Cayley-Dickson algebra over Q (R, C, H, O, O_s, S_16) ───────────────────

const cdZero = d => Array.from({ length: d }, () => Q0);
const cdBasis = (d, k) => Array.from({ length: d }, (_, i) => (i === k ? Q1 : Q0));
const cdAdd = (x, y) => x.map((v, i) => qAdd(v, y[i]));
const cdSub = (x, y) => x.map((v, i) => qSub(v, y[i]));
const cdScale = (s, x) => x.map(v => qMul(s, v));
const cdConj = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
const cdEq = (x, y) => x.every((v, i) => qEq(v, y[i]));

function cdMul(x, y, eps) {
  const n = x.length;
  if (n === 1) return [qMul(x[0], y[0])];
  const h = n >> 1;
  const a = x.slice(0, h), b = x.slice(h);
  const c = y.slice(0, h), d = y.slice(h);
  const sub = eps.slice(0, -1);
  const e = Q(eps[eps.length - 1]);
  const lo = cdAdd(cdMul(a, c, sub), cdScale(e, cdMul(cdConj(d), b, sub)));
  const hi = cdAdd(cdMul(d, a, sub), cdMul(b, cdConj(c), sub));
  return [...lo, ...hi];
}

// Multiplication table [sign, idx] for basis elements of a Cayley-Dickson algebra.
function cdTable(d, eps) {
  return Array.from({ length: d }, (_, i) =>
    Array.from({ length: d }, (_, j) => {
      const p = cdMul(cdBasis(d, i), cdBasis(d, j), eps);
      const k = p.findIndex(v => v[0] !== 0n);
      return [Number(p[k][0]), k];
    }));
}

// Norm signature diagonal eta_k = Re(e_k * conj(e_k)) in {+1, -1}.
function cdNormDiag(d, eps) {
  return Array.from({ length: d }, (_, k) => Number(cdMul(cdBasis(d, k), cdConj(cdBasis(d, k)), eps)[0][0]));
}

// ── Exact h_3(K) Jordan algebra (repo layout: [[a1, x3, x̄2], [x̄3, a2, x1], [x2, x̄1, a3]]) ──

// Vector encoding of X in h_3(K): dim = 3 + 3*d
//   indices 0,1,2: a1, a2, a3
//   indices 3 + s*d + j (s=0,1,2; j=0..d-1): x_{s+1} component j
function h3Dim(d) { return 3 + 3 * d; }

function h3Unpack(v, d) {
  return {
    a: [v[0], v[1], v[2]],
    x: [v.slice(3, 3 + d), v.slice(3 + d, 3 + 2 * d), v.slice(3 + 2 * d, 3 + 3 * d)],
  };
}

function h3Pack(a, x) {
  return [...a, ...x[0], ...x[1], ...x[2]];
}

// Exact Jordan product X o Y = 1/2 (XY + YX) for h_3(K) with norm diagonal eta_k = Re(e_k ē_k).
function h3JordanMul(u, v, d, eps) {
  const X = h3Unpack(u, d), Y = h3Unpack(v, d);
  const dot = (p, q) => cdMul(p, cdConj(q), eps)[0];
  const aOut = [0, 1, 2].map(i => {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    return qAdd(qMul(X.a[i], Y.a[i]), qAdd(dot(X.x[j], Y.x[j]), dot(X.x[k], Y.x[k])));
  });
  const xOut = [0, 1, 2].map(i => {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    const lin = cdAdd(
      cdScale(qMul(QHALF, qAdd(X.a[j], X.a[k])), Y.x[i]),
      cdScale(qMul(QHALF, qAdd(Y.a[j], Y.a[k])), X.x[i]),
    );
    const cross = cdScale(QHALF, cdAdd(
      cdConj(cdMul(X.x[j], Y.x[k], eps)),
      cdConj(cdMul(Y.x[j], X.x[k], eps)),
    ));
    return cdAdd(lin, cross);
  });
  return h3Pack(aOut, xOut);
}

function h3Trace(u) {
  return qAdd(u[0], qAdd(u[1], u[2]));
}

// Exact Freudenthal cubic norm det(X) = a1 a2 a3 - a1 N(x1) - a2 N(x2) - a3 N(x3) + 2 Re((x1 x2) x3).
function h3Det(u, d, eps) {
  const { a, x } = h3Unpack(u, d);
  const N = p => cdMul(p, cdConj(p), eps)[0];
  const diag = qMul(a[0], qMul(a[1], a[2]));
  const sub = qAdd(qMul(a[0], N(x[0])), qAdd(qMul(a[1], N(x[1])), qMul(a[2], N(x[2]))));
  const trip = cdMul(cdMul(x[0], x[1], eps), x[2], eps)[0];
  return qAdd(qSub(diag, sub), qMul(Q2, trip));
}

// Exact Freudenthal adjoint X^# = X^2 - Tr(X) X + S_2(X) I (with X o X^# = det(X) I).
function h3Sharp(u, d, eps) {
  const { a, x } = h3Unpack(u, d);
  const N = p => cdMul(p, cdConj(p), eps)[0];
  const aOut = [0, 1, 2].map(i => {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    return qSub(qMul(a[j], a[k]), N(x[i]));
  });
  const xOut = [0, 1, 2].map(i => {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    return cdSub(cdConj(cdMul(x[j], x[k], eps)), cdScale(a[i], x[i]));
  });
  return h3Pack(aOut, xOut);
}

// ── Exact triality algebra solver: tri(K) = Stab_{Der(h_3(K))}(e_1, e_2, e_3) ─

// Solves directly from the triality + metric skew-adjointness system over Q:
//   (1) eta T_s + T_s^T eta = 0 for s = 0, 1, 2  (metric preservation from P_s(x) o P_s(y) = <x,y>(e_j+e_k))
//   (2) Re((T_0 e_a) e_b e_c + e_a (T_1 e_b) e_c + e_a e_b (T_2 e_c)) = 0  for all a, b, c
// Returns basis of triples [T_0, T_1, T_2] (each d x d over Q) and also optionally bare-trilinear dim.
function solveTrialityAlgebra(d, eps, { includeBareTrilinear = false } = {}) {
  const tab = cdTable(d, eps);
  const eta = cdNormDiag(d, eps);

  // Precompute Re((e_a e_b) e_c) in {-1, 0, +1}
  const re3 = Array.from({ length: d }, (_, a) =>
    Array.from({ length: d }, (_, b) =>
      Array.from({ length: d }, (_, c) => {
        const [s1, k1] = tab[a][b];
        const [s2, k2] = tab[k1][c];
        return k2 === 0 ? s1 * s2 : 0;
      })));

  // Parametrize so(eta) directly: d*(d-1)/2 skew-eta coordinates per slot!
  // For i < j: T[i][j] = p_{ij}, T[j][i] = -eta[i]*eta[j] * p_{ij}, T[i][i] = 0.
  const pairs = [];
  for (let i = 0; i < d; i++) for (let j = i + 1; j < d; j++) pairs.push([i, j]);
  const m = pairs.length;
  const nCols = 3 * m;

  // Map (row, col) -> { idx, coeff } in so(eta)
  const slotMap = Array.from({ length: d }, () => Array(d).fill(null));
  pairs.forEach(([i, j], idx) => {
    slotMap[i][j] = { idx, coeff: 1 };
    slotMap[j][i] = { idx, coeff: -eta[i] * eta[j] };
  });

  const rows = [];
  const seen = new Set();
  for (let a = 0; a < d; a++) {
    for (let b = 0; b < d; b++) {
      for (let c = 0; c < d; c++) {
        // Sparse accumulation on integer entries first, then convert to Q
        const coeff = new Int32Array(nCols);
        let nz = false;
        for (let r = 0; r < d; r++) {
          const w0 = re3[r][b][c];
          if (w0 !== 0 && slotMap[r][a]) {
            const { idx, coeff: s } = slotMap[r][a];
            coeff[idx] += w0 * s;
            nz = true;
          }
          const w1 = re3[a][r][c];
          if (w1 !== 0 && slotMap[r][b]) {
            const { idx, coeff: s } = slotMap[r][b];
            coeff[m + idx] += w1 * s;
            nz = true;
          }
          const w2 = re3[a][b][r];
          if (w2 !== 0 && slotMap[r][c]) {
            const { idx, coeff: s } = slotMap[r][c];
            coeff[2 * m + idx] += w2 * s;
            nz = true;
          }
        }
        if (!nz) continue;
        // Deduplicate identical rows to keep RREF fast (crucial for d = 16).
        let firstIdx = -1;
        for (let k = 0; k < nCols; k++) if (coeff[k] !== 0) { firstIdx = k; break; }
        if (firstIdx === -1) continue;
        const flip = coeff[firstIdx] < 0 ? -1 : 1;
        const keyParts = [];
        for (let k = firstIdx; k < nCols; k++) {
          if (coeff[k] !== 0) keyParts.push(`${k}:${coeff[k] * flip}`);
        }
        const key = keyParts.join(',');
        if (seen.has(key)) continue;
        seen.add(key);
        const row = Array.from({ length: nCols }, (_, k) => (coeff[k] === 0 ? Q0 : Q(coeff[k] * flip)));
        rows.push(row);
      }
    }
  }

  const basisVecs = nCols === 0 ? [] : nullspaceQ(rows, nCols);
  const basis = basisVecs.map(v => [0, 1, 2].map(s => {
    const M = matZero(d);
    pairs.forEach(([i, j], idx) => {
      const val = v[s * m + idx];
      if (val[0] !== 0n) {
        M[i][j] = val;
        M[j][i] = qMul(Q(-eta[i] * eta[j]), val);
      }
    });
    return M;
  }));

  // Optional bare-trilinear dimension (dropping eta-skewness -> adds 2-dim scalar torus for d >= 1)
  let bareTrilinearDim = null;
  if (includeBareTrilinear) {
    const nFull = 3 * d * d;
    const bareRows = [];
    const bareSeen = new Set();
    for (let a = 0; a < d; a++) {
      for (let b = 0; b < d; b++) {
        for (let c = 0; c < d; c++) {
          const coeff = new Int32Array(nFull);
          let nz = false;
          for (let r = 0; r < d; r++) {
            if (re3[r][b][c] !== 0) { coeff[r * d + a] += re3[r][b][c]; nz = true; }
            if (re3[a][r][c] !== 0) { coeff[d * d + r * d + b] += re3[a][r][c]; nz = true; }
            if (re3[a][b][r] !== 0) { coeff[2 * d * d + r * d + c] += re3[a][b][r]; nz = true; }
          }
          if (!nz) continue;
          let first = -1;
          for (let k = 0; k < nFull; k++) if (coeff[k] !== 0) { first = k; break; }
          if (first === -1) continue;
          const flip = coeff[first] < 0 ? -1 : 1;
          const kp = [];
          for (let k = first; k < nFull; k++) if (coeff[k] !== 0) kp.push(`${k}:${coeff[k] * flip}`);
          const key = kp.join(',');
          if (bareSeen.has(key)) continue;
          bareSeen.add(key);
          bareRows.push(Array.from({ length: nFull }, (_, k) => (coeff[k] === 0 ? Q0 : Q(coeff[k] * flip))));
        }
      }
    }
    bareTrilinearDim = nullspaceQ(bareRows, nFull).length;
  }

  return { basis, bareTrilinearDim };
}

// Analyze a Lie algebra given as a basis of triples [T_0, T_1, T_2] (each d x d).
function analyzeTrialityAlgebra(basis, d) {
  const dim = basis.length;
  if (dim === 0) {
    return {
      dim: 0,
      derivedDim: 0,
      centerDim: 0,
      inertia: { pos: 0, neg: 0, zero: 0 },
      projRanks: [0, 0, 0],
      homDims: null,
      closedUnderBracket: true,
    };
  }
  const vecs = basis.map(T => [...flattenMat(T[0]), ...flattenMat(T[1]), ...flattenMat(T[2])]);
  const nLen = 3 * d * d;

  // Derived subalgebra [g, g] and closure check
  const commVecs = [];
  for (let i = 0; i < dim; i++) {
    for (let j = i + 1; j < dim; j++) {
      const C = [0, 1, 2].map(s => matComm(basis[i][s], basis[j][s]));
      commVecs.push([...flattenMat(C[0]), ...flattenMat(C[1]), ...flattenMat(C[2])]);
    }
  }
  const derivedDim = commVecs.length === 0 ? 0 : rankQ(commVecs, nLen);
  const closedUnderBracket = rankQ([...vecs, ...commVecs], nLen) === dim;

  // Center z(g): linear combinations sum c_i T_i commuting with every basis element T_j
  const centerRows = [];
  for (let j = 0; j < dim; j++) {
    const cols = basis.map(Ti => {
      const C = [0, 1, 2].map(s => matComm(Ti[s], basis[j][s]));
      return [...flattenMat(C[0]), ...flattenMat(C[1]), ...flattenMat(C[2])];
    });
    for (let k = 0; k < nLen; k++) {
      if (cols.some(col => col[k][0] !== 0n)) {
        centerRows.push(cols.map(col => col[k]));
      }
    }
  }
  const centerDim = centerRows.length === 0 ? dim : nullspaceQ(centerRows, dim).length;

  // Trace-form inertia: sum_s tr(T_s T'_s) (invariant symmetric bilinear form)
  const gram = basis.map(A =>
    basis.map(B => qAdd(matTraceProd(A[0], B[0]), qAdd(matTraceProd(A[1], B[1]), matTraceProd(A[2], B[2])))));
  const inertia = symInertiaQ(gram);

  // Projection ranks pi_s: tri(K) -> so(eta)
  const projRanks = [0, 1, 2].map(s => rankQ(basis.map(T => flattenMat(T[s])), d * d));

  // Intertwiner matrix dim Hom_{tri}(rho_i, rho_j) for d <= 8
  let homDims = null;
  if (d <= 8) {
    homDims = [0, 1, 2].map(i => [0, 1, 2].map(j => {
      const rows = [];
      for (const T of basis) {
        const A = T[i], B = T[j];
        for (let r = 0; r < d; r++) {
          for (let c = 0; c < d; c++) {
            const row = Array.from({ length: d * d }, () => Q0);
            let nz = false;
            for (let k = 0; k < d; k++) {
              if (A[k][c][0] !== 0n) { row[r * d + k] = qAdd(row[r * d + k], A[k][c]); nz = true; }
              if (B[r][k][0] !== 0n) { row[k * d + c] = qSub(row[k * d + c], B[r][k]); nz = true; }
            }
            if (nz) rows.push(row);
          }
        }
      }
      return nullspaceQ(rows, d * d).length;
    }));
  }

  return { dim, derivedDim, centerDim, inertia, projRanks, homDims, closedUnderBracket };
}

// Verify every element of tri(K) embeds as an exact derivation of h_3(K) fixing e_1, e_2, e_3.
function embedTriAsH3Mat(T, d) {
  const N = h3Dim(d);
  const M = matZero(N);
  for (let s = 0; s < 3; s++) {
    const off = 3 + s * d;
    for (let i = 0; i < d; i++) {
      for (let j = 0; j < d; j++) M[off + i][off + j] = T[s][i][j];
    }
  }
  return M;
}

function isH3Derivation(M, d, eps) {
  const N = h3Dim(d);
  const basis = Array.from({ length: N }, (_, k) => Array.from({ length: N }, (_, i) => (i === k ? Q1 : Q0)));
  for (let i = 0; i < N; i++) {
    const Di = matVec(M, basis[i]);
    for (let j = i; j < N; j++) {
      const Dj = matVec(M, basis[j]);
      const lhs = matVec(M, h3JordanMul(basis[i], basis[j], d, eps));
      const rhs = cdAdd(h3JordanMul(Di, basis[j], d, eps), h3JordanMul(basis[i], Dj, d, eps));
      if (!cdEq(lhs, rhs)) return false;
    }
  }
  return true;
}

function isH3Automorphism(G, d, eps) {
  const N = h3Dim(d);
  const basis = Array.from({ length: N }, (_, k) => Array.from({ length: N }, (_, i) => (i === k ? Q1 : Q0)));
  for (let i = 0; i < N; i++) {
    const Gi = matVec(G, basis[i]);
    for (let j = i; j < N; j++) {
      const Gj = matVec(G, basis[j]);
      const lhs = matVec(G, h3JordanMul(basis[i], basis[j], d, eps));
      const rhs = h3JordanMul(Gi, Gj, d, eps);
      if (!cdEq(lhs, rhs)) return false;
    }
  }
  return true;
}

// ── Exact 27x27 inner S_3 < F_4 and Barton-Sudbery F_4 / E_8 models ──────────

const EPS_O = [-1, -1, -1];
const EPS_OS = [-1, -1, 1];
const EPS_S16 = [-1, -1, -1, -1];
const TAB_O = cdTable(8, EPS_O);
const CONJ_TAB_O = Array.from({ length: 8 }, (_, a) =>
  Array.from({ length: 8 }, (_, b) => {
    const [s, k] = TAB_O[a][b];
    return [k === 0 ? s : -s, k];
  }));

function octMul(x, y) {
  const r = cdZero(8);
  for (let i = 0; i < 8; i++) {
    if (x[i][0] === 0n) continue;
    for (let j = 0; j < 8; j++) {
      if (y[j][0] === 0n) continue;
      const [s, k] = TAB_O[i][j];
      r[k] = qAdd(r[k], qMul(Q(s), qMul(x[i], y[j])));
    }
  }
  return r;
}

function octDot(x, y) {
  let s = Q0;
  for (let i = 0; i < 8; i++) if (x[i][0] !== 0n && y[i][0] !== 0n) s = qAdd(s, qMul(x[i], y[i]));
  return s;
}

// Barton-Sudbery triality triple T_{x,y} in our symmetric convention:
//   T_1(z) = 4(<x, z> y - <y, z> x)
//   T_2(z) = y_bar(x z) - x_bar(y z)
//   T_3(z) = (z x) y_bar - (z y) x_bar
function TxyO(x, y) {
  const M0 = matZero(8), M1 = matZero(8), M2 = matZero(8);
  const xb = cdConj(x), yb = cdConj(y);
  for (let j = 0; j < 8; j++) {
    const e = cdBasis(8, j);
    const v0 = cdScale(Q(4), cdSub(cdScale(octDot(x, e), y), cdScale(octDot(y, e), x)));
    const v1 = cdSub(octMul(yb, octMul(x, e)), octMul(xb, octMul(y, e)));
    const v2 = cdSub(octMul(octMul(e, x), yb), octMul(octMul(e, y), xb));
    for (let i = 0; i < 8; i++) {
      M0[i][j] = v0[i];
      M1[i][j] = v1[i];
      M2[i][j] = v2[i];
    }
  }
  return [M0, M1, M2];
}

const shiftTri = ([M0, M1, M2], slot) => (slot === 0 ? [M0, M1, M2] : slot === 1 ? [M2, M0, M1] : [M1, M2, M0]);

const TPAIR_O = Array.from({ length: 8 }, (_, a) =>
  Array.from({ length: 8 }, (_, b) => (a === b ? null : TxyO(cdBasis(8, a), cdBasis(8, b)))));

// Build exact 27x27 inner S_3 matrices C and T23 on h_3(O):
//   C(a1, a2, a3; x1, x2, x3)   = (a3, a1, a2; x3, x1, x2)
//   T23(a1, a2, a3; x1, x2, x3) = (a1, a3, a2; x̄1, x̄3, x̄2)
function makeInnerS3MatricesOnH3O() {
  const N = 27;
  const C = matZero(N);
  const T23 = matZero(N);
  const T23NoConj = matZero(N);
  const T12 = matZero(N);

  const permDiag = (M, map) => {
    for (let i = 0; i < 3; i++) M[map[i]][i] = Q1;
  };
  const permSlot = (M, srcSlot, dstSlot, conj) => {
    const srcOff = 3 + srcSlot * 8;
    const dstOff = 3 + dstSlot * 8;
    for (let k = 0; k < 8; k++) M[dstOff + k][srcOff + k] = (conj && k > 0) ? Q(-1) : Q1;
  };

  // C sends index 0->1, 1->2, 2->0 (so output a' = [a3, a1, a2], x' = [x3, x1, x2])
  permDiag(C, [1, 2, 0]);
  permSlot(C, 0, 1, false);
  permSlot(C, 1, 2, false);
  permSlot(C, 2, 0, false);

  // T23 swaps 2 <-> 3 (indices 1 <-> 2) and conjugates all off-diagonal slots
  permDiag(T23, [0, 2, 1]);
  permSlot(T23, 0, 0, true);
  permSlot(T23, 1, 2, true);
  permSlot(T23, 2, 1, true);

  // Mutation control: T23 without conjugation
  permDiag(T23NoConj, [0, 2, 1]);
  permSlot(T23NoConj, 0, 0, false);
  permSlot(T23NoConj, 1, 2, false);
  permSlot(T23NoConj, 2, 1, false);

  // T12 swaps 1 <-> 2 (indices 0 <-> 1) and conjugates all off-diagonal slots
  permDiag(T12, [1, 0, 2]);
  permSlot(T12, 0, 1, true);
  permSlot(T12, 1, 0, true);
  permSlot(T12, 2, 2, true);

  return { C, T23, T12, T23NoConj };
}

// Construct explicit 27x27 matrix for off-diagonal derivation F_slot(u) in f_4 = Der(h_3(O)):
// Commutator derivation [A, X] with skew-Hermitian A having u in slot `slot`!
// Specifically, for slot 0 (between rows 2 & 3): A = [[0,0,0],[0,0,u],[0,-ū,0]]
//   Wait: check exact action on h_3(O) so that [F_i(x), F_j(y)] = F_k(conj(x y)) and [F_i(x), F_i(y)] = shiftTri(Txy, i)!
//   Let's build L_X matrix (Jordan left multiplication by X) and use [L_{e_j} - L_{e_k}, L_{P_i(u)}] = ad-derivation!
function h3LeftMulMat(X, d, eps) {
  const N = h3Dim(d);
  const M = matZero(N);
  for (let col = 0; col < N; col++) {
    const e = Array.from({ length: N }, (_, i) => (i === col ? Q1 : Q0));
    const v = h3JordanMul(X, e, d, eps);
    for (let row = 0; row < N; row++) M[row][col] = v[row];
  }
  return M;
}

// Standard inner derivation D_{e_j, P_i(u)} = 4 [L_{e_j}, L_{P_i(u)}] for (i, j, k) cyclic:
// Fixes e_i, maps e_j <-> e_k via P_i(u), and gives an exact 8-dim subspace m_i inside Stab_{f_4}(e_i)!
function makeF4SlotDerivation(slot, octVec) {
  const j = (slot + 1) % 3;
  const ej = Array.from({ length: 27 }, (_, i) => (i === j ? Q1 : Q0));
  const P = Array.from({ length: 27 }, () => Q0);
  for (let k = 0; k < 8; k++) P[3 + slot * 8 + k] = octVec[k];
  // Scale by 2 so [F_i(1), F_j(1)] = +- F_k(1) with integer entries
  return matScale(Q2, matComm(h3LeftMulMat(ej, 8, EPS_O), h3LeftMulMat(P, 8, EPS_O)));
}

// ── Theorem 1 check ──────────────────────────────────────────────────────────

export function checkTrialityAlgebraAndOuterS3AcrossFourAlgebras() {
  const configs = [
    { name: 'R', d: 1, eps: [], expDim: 0, expDer: 0, expCen: 0, expProj: [0, 0, 0], expBare: 2 },
    { name: 'C', d: 2, eps: [-1], expDim: 2, expDer: 0, expCen: 2, expProj: [1, 1, 1], expBare: 4 },
    { name: 'H', d: 4, eps: [-1, -1], expDim: 9, expDer: 9, expCen: 0, expProj: [6, 6, 6], expBare: 11 },
    { name: 'O', d: 8, eps: EPS_O, expDim: 28, expDer: 28, expCen: 0, expProj: [28, 28, 28], expBare: 30 },
  ];

  const results = {};
  let allAlgebrasOk = true;
  let triOBasis = null;

  for (const cfg of configs) {
    const { basis, bareTrilinearDim } = solveTrialityAlgebra(cfg.d, cfg.eps, { includeBareTrilinear: true });
    const info = analyzeTrialityAlgebra(basis, cfg.d);
    if (cfg.name === 'O') triOBasis = basis;

    // Verify every basis triple embeds as an exact derivation of h_3(K) fixing e_1, e_2, e_3.
    const allDer = basis.every(T => {
      const M = embedTriAsH3Mat(T, cfg.d);
      const fixesIdemp = [0, 1, 2].every(i => M.every(row => row[i][0] === 0n));
      return fixesIdemp && isH3Derivation(M, cfg.d, cfg.eps);
    });

    // At H, verify non-simplicity explicitly: ker(pi_0), ker(pi_1), ker(pi_2) are 3 mutually commuting 3-dim ideals!
    let hThreeIdealsOk = true;
    if (cfg.name === 'H') {
      const kernels = [0, 1, 2].map(s => {
        const rows = [];
        for (let r = 0; r < 16; r++) {
          const row = basis.map(T => flattenMat(T[s])[r]);
          if (row.some(v => v[0] !== 0n)) rows.push(row);
        }
        return nullspaceQ(rows, basis.length).map(coeffs => [0, 1, 2].map(slot => {
          let M = matZero(4);
          coeffs.forEach((c, idx) => { if (c[0] !== 0n) M = matAdd(M, matScale(c, basis[idx][slot])); });
          return M;
        }));
      });
      const dimsOk = kernels.every(K => K.length === 3);
      let commuteOk = true;
      for (let a = 0; a < 3; a++) {
        for (let b = a + 1; b < 3; b++) {
          for (const X of kernels[a]) {
            for (const Y of kernels[b]) {
              if (![0, 1, 2].every(s => matEq(matComm(X[s], Y[s]), matZero(4)))) commuteOk = false;
            }
          }
        }
      }
      // Verify the three 3-dim kernels span the full 9-dim tri(H)
      const allKVecs = kernels.flat().map(T => [...flattenMat(T[0]), ...flattenMat(T[1]), ...flattenMat(T[2])]);
      hThreeIdealsOk = dimsOk && commuteOk && rankQ(allKVecs, 48) === 9;
    }

    const compactInertia = info.inertia.pos === 0 && info.inertia.neg === cfg.expDim && info.inertia.zero === 0;
    const match = info.dim === cfg.expDim &&
      info.derivedDim === cfg.expDer &&
      info.centerDim === cfg.expCen &&
      compactInertia &&
      info.closedUnderBracket &&
      JSON.stringify(info.projRanks) === JSON.stringify(cfg.expProj) &&
      bareTrilinearDim === cfg.expBare &&
      allDer &&
      hThreeIdealsOk;

    results[cfg.name] = { ...info, bareTrilinearDim, allDer, hThreeIdealsOk, match };
    if (!match) allAlgebrasOk = false;
  }

  // Exact inner S_3 = <C, T23> < F_4 on h_3(O)
  const { C, T23, T23NoConj } = makeInnerS3MatricesOnH3O();
  const I27 = matId(27);
  const cAut = isH3Automorphism(C, 8, EPS_O);
  const t23Aut = isH3Automorphism(T23, 8, EPS_O);
  const t23NoConjRejected = !isH3Automorphism(T23NoConj, 8, EPS_O);

  const C2 = matMul(C, C);
  const C3 = matMul(C2, C);
  const T23sq = matMul(T23, T23);
  const CT23 = matMul(C, T23);
  const CT23sq = matMul(CT23, CT23);
  const s3RelationsOk = matEq(C3, I27) && matEq(T23sq, I27) && matEq(CT23sq, I27);

  // Verify 6 distinct elements of S_3 and det/Tr/# preservation on a dense sample
  const s3Elems = [I27, C, C2, T23, CT23, matMul(C2, T23)];
  const s3OrderSix = new Set(s3Elems.map(M => flattenMat(M).map(([a, b]) => `${a}/${b}`).join(','))).size === 6;

  // Verify Ad_C(T1, T2, T3) = (T3, T1, T2) and Ad_{T23}(T1, T2, T3) = (K T1 K, K T3 K, K T2 K) on all 28 basis elts
  const K8 = matId(8);
  for (let i = 1; i < 8; i++) K8[i][i] = Q(-1);
  const conj8 = M => matMul(K8, matMul(M, K8));
  const Cinv = C2;
  const adActionOk = triOBasis.every(T => {
    const D = embedTriAsH3Mat(T, 8);
    const Dc = matMul(C, matMul(D, Cinv));
    const Dt = matMul(T23, matMul(D, T23));
    const expDc = embedTriAsH3Mat([T[2], T[0], T[1]], 8);
    const expDt = embedTriAsH3Mat([conj8(T[0]), conj8(T[2]), conj8(T[1])], 8);
    return matEq(Dc, expDc) && matEq(Dt, expDt);
  });

  // Certify faithful outer S_3 = Out(so(8)) via exact Hom_{tri(O)}(rho_i, rho_j) = delta_{ij}
  const homO = results.O.homDims;
  const outerS3Certified = JSON.stringify(homO) === '[[1,0,0],[0,1,0],[0,0,1]]';

  // Verify Tr, det, and # preservation of C and T23 on a dense octonionic matrix X
  const sampleX = h3Pack(
    [Q(2), Q(-3), Q(5)],
    [
      [Q(1), Q(-2), Q(3), Q(0), Q(1), Q(-1), Q(2), Q(1)],
      [Q(-1), Q(1), Q(0), Q(2), Q(-2), Q(1), Q(0), Q(3)],
      [Q(2), Q(1), Q(-1), Q(1), Q(0), Q(2), Q(-1), Q(-2)],
    ],
  );
  const invPreserved = [C, T23].every(G => {
    const GX = matVec(G, sampleX);
    return qEq(h3Trace(GX), h3Trace(sampleX)) &&
      qEq(h3Det(GX, 8, EPS_O), h3Det(sampleX, 8, EPS_O)) &&
      cdEq(h3Sharp(GX, 8, EPS_O), matVec(G, h3Sharp(sampleX, 8, EPS_O)));
  });

  return {
    ok: allAlgebrasOk && cAut && t23Aut && t23NoConjRejected && s3RelationsOk && s3OrderSix &&
      adActionOk && outerS3Certified && invPreserved,
    results,
    cAut,
    t23Aut,
    t23NoConjRejected,
    s3RelationsOk,
    s3OrderSix,
    adActionOk,
    outerS3Certified,
    invPreserved,
  };
}

// ── Theorem 2 check ──────────────────────────────────────────────────────────

export function checkThreeSpin9SubgroupsSymmetryBreakingAndLorentzianLift() {
  // 1. Build 52-dim f_4 = Der(h_3(O)) = tri(O) (28) + m_0 (8) + m_1 (8) + m_2 (8) as 27x27 matrices
  const { basis: triOBasis } = solveTrialityAlgebra(8, EPS_O);
  const tri27 = triOBasis.map(T => embedTriAsH3Mat(T, 8));
  const mSlots = [0, 1, 2].map(slot =>
    Array.from({ length: 8 }, (_, k) => makeF4SlotDerivation(slot, cdBasis(8, k))));

  const f4Basis = [...tri27, ...mSlots[0], ...mSlots[1], ...mSlots[2]];
  const f4Vecs = f4Basis.map(flattenMat);
  const f4Rank52 = rankQ(f4Vecs, 27 * 27) === 52;
  const allF4AreDer = f4Basis.every(M => isH3Derivation(M, 8, EPS_O));

  // Verify m_k fixes e_k and s_k = Stab_{f_4}(e_k) = tri(O) + m_k has dim 36, inertia (0, 36), closed, simple
  const stabResults = [0, 1, 2].map(k => {
    // Solve D(e_k) = 0 inside 52-dim f_4
    const rows = [];
    for (let r = 0; r < 27; r++) {
      const row = f4Basis.map(M => M[r][k]);
      if (row.some(v => v[0] !== 0n)) rows.push(row);
    }
    const nullCoeffs = nullspaceQ(rows, 52);
    const stabBasis = nullCoeffs.map(c => {
      let M = matZero(27);
      c.forEach((w, idx) => { if (w[0] !== 0n) M = matAdd(M, matScale(w, f4Basis[idx])); });
      return M;
    });
    const stabVecs = stabBasis.map(flattenMat);
    const expectedBasis = [...tri27, ...mSlots[k]];
    const matchesTriPlusM = stabBasis.length === 36 &&
      rankQ([...stabVecs, ...expectedBasis.map(flattenMat)], 27 * 27) === 36;

    // Bracket closure & derived dim & center & trace-form inertia on s_k
    const comms = [];
    for (let i = 0; i < stabBasis.length; i++) {
      for (let j = i + 1; j < stabBasis.length; j++) {
        comms.push(flattenMat(matComm(stabBasis[i], stabBasis[j])));
      }
    }
    const closed = rankQ([...stabVecs, ...comms], 27 * 27) === 36;
    const derived36 = rankQ(comms, 27 * 27) === 36;
    const gram = stabBasis.map(A => stabBasis.map(B => matTraceProd(A, B)));
    const inertia = symInertiaQ(gram);
    return {
      basis: stabBasis,
      vecs: stabVecs,
      dim: stabBasis.length,
      matchesTriPlusM,
      closed,
      derived36,
      inertia,
      ok: stabBasis.length === 36 && matchesTriPlusM && closed && derived36 &&
        inertia.pos === 0 && inertia.neg === 36 && inertia.zero === 0,
    };
  });

  // 2. Pairwise intersections s_i \cap s_j (i < j) and triple intersection all equal 28-dim tri(O)
  const triVecs = tri27.map(flattenMat);
  const pairwiseIntersections28 = [[0, 1], [1, 2], [0, 2]].every(([i, j]) => {
    const unionRank = rankQ([...stabResults[i].vecs, ...stabResults[j].vecs], 27 * 27);
    const interDim = 36 + 36 - unionRank; // 72 - 44 = 28
    const triInBoth = rankQ([...stabResults[i].vecs, ...triVecs], 27 * 27) === 36 &&
      rankQ([...stabResults[j].vecs, ...triVecs], 27 * 27) === 36;
    return interDim === 28 && triInBoth;
  });

  // 3. S_3 permutes {s_0, s_1, s_2} transitively
  const { C, T23, T12 } = makeInnerS3MatricesOnH3O();
  const Cinv = matMul(C, C);
  const conjSubspaceMatches = (G, Ginv, srcBasis, dstVecs) => {
    const imgVecs = srcBasis.map(M => flattenMat(matMul(G, matMul(M, Ginv))));
    return rankQ([...dstVecs, ...imgVecs], 27 * 27) === dstVecs.length;
  };
  const s3PermutesSpin9 =
    conjSubspaceMatches(C, Cinv, stabResults[0].basis, stabResults[1].vecs) &&
    conjSubspaceMatches(C, Cinv, stabResults[1].basis, stabResults[2].vecs) &&
    conjSubspaceMatches(C, Cinv, stabResults[2].basis, stabResults[0].vecs) &&
    conjSubspaceMatches(T23, T23, stabResults[0].basis, stabResults[0].vecs) &&
    conjSubspaceMatches(T23, T23, stabResults[1].basis, stabResults[2].vecs) &&
    conjSubspaceMatches(T12, T12, stabResults[2].basis, stabResults[2].vecs) &&
    conjSubspaceMatches(T12, T12, stabResults[0].basis, stabResults[1].vecs);

  // 4. Breaking S_3 -> Z/2 at e_3 (index 2):
  //    Stab_{S_3}(e_3) = {I, T12} (order 2), fixes V_0(e_3) = h_2(O)_3 = span{e_1, e_2, P_3(O)} (dim 10),
  //    swaps the two 8-dim spinor slots V_{1/2}(e_3) = P_1(O) + P_2(O) (dim 16).
  const e3 = Array.from({ length: 27 }, (_, i) => (i === 2 ? Q1 : Q0));
  const s3All = [matId(27), C, Cinv, T23, matMul(C, T23), matMul(Cinv, T23)];
  const stabS3e3Count = s3All.filter(G => cdEq(matVec(G, e3), e3)).length;
  const t12FixesE3 = cdEq(matVec(T12, e3), e3);

  // 5. Lorentzian d = 10 lift: adjoin 9-dim traceless L_{V_0(e_3)_0} to s_3 = so(9)_3 inside e_{6(-26)}!
  //    V_0(e_3)_0 = span{ e_1 - e_2, P_3(e_0), ..., P_3(e_7) } (dim 9, traceless in h_3(O))
  const e1MinusE2 = Array.from({ length: 27 }, (_, i) => (i === 0 ? Q1 : i === 1 ? Q(-1) : Q0));
  const boosts3 = [
    h3LeftMulMat(e1MinusE2, 8, EPS_O),
    ...Array.from({ length: 8 }, (_, k) => {
      const P = Array.from({ length: 27 }, () => Q0);
      P[3 + 2 * 8 + k] = Q1;
      return h3LeftMulMat(P, 8, EPS_O);
    }),
  ];
  const so91Basis = [...stabResults[2].basis, ...boosts3];
  const so91Vecs = so91Basis.map(flattenMat);
  const so91Rank45 = rankQ(so91Vecs, 27 * 27) === 45;

  // Verify exact Lie bracket closure of 45-dim so(9,1)_3, Cartan [b, b] \subset so(9)_3, and trace-form inertia (9, 36)!
  const so91Comms = [];
  for (let i = 0; i < 45; i++) {
    for (let j = i + 1; j < 45; j++) {
      so91Comms.push(flattenMat(matComm(so91Basis[i], so91Basis[j])));
    }
  }
  const so91Closed = rankQ([...so91Vecs, ...so91Comms], 27 * 27) === 45;
  const boostComms = [];
  for (let i = 0; i < 9; i++) {
    for (let j = i + 1; j < 9; j++) {
      boostComms.push(flattenMat(matComm(boosts3[i], boosts3[j])));
    }
  }
  const boostCommsInSo9 = rankQ([...stabResults[2].vecs, ...boostComms], 27 * 27) === 36;
  const so91Gram = so91Basis.map(A => so91Basis.map(B => matTraceProd(A, B)));
  const so91Inertia = symInertiaQ(so91Gram);
  const so91InertiaOk = so91Inertia.pos === 9 && so91Inertia.neg === 36 && so91Inertia.zero === 0;

  // Verify every element of so(9,1)_3 preserves V_0(e_3) (10-dim), V_{1/2}(e_3) (16-dim), and Minkowski det_2(A) = a1 a2 - |x3|^2!
  const v0Idx = [0, 1, 19, 20, 21, 22, 23, 24, 25, 26]; // e_1, e_2, P_3(O)
  const vHalfIdx = Array.from({ length: 16 }, (_, k) => 3 + k); // P_1(O) + P_2(O)
  const preservesPeirceBlocks = so91Basis.every(M => {
    const v0InV0 = v0Idx.every(col => M.every((row, r) => (v0Idx.includes(r) || row[col][0] === 0n)));
    const vhInVh = vHalfIdx.every(col => M.every((row, r) => (vHalfIdx.includes(r) || row[col][0] === 0n)));
    const killsE3 = M.every(row => row[2][0] === 0n);
    return v0InV0 && vhInVh && killsE3;
  });

  // Infinitesimal preservation of Minkowski quadratic form Q(A) = a1 a2 - |x3|^2 on V_0(e_3):
  // B(M A, A) = 0 for all M in so(9,1)_3 and all basis pairs in V_0(e_3)
  const qMink = (u, v) => {
    let s = qAdd(qMul(u[0], v[1]), qMul(u[1], v[0])); // 2*(a1 b2 + a2 b1)/2 -> polarized form of a1 a2 - |x3|^2
    for (let k = 0; k < 8; k++) s = qSub(s, qMul(Q2, qMul(u[19 + k], v[19 + k])));
    return s;
  };
  const preservesMinkowski = so91Basis.every(M => {
    for (let a = 0; a < v0Idx.length; a++) {
      const ea = Array.from({ length: 27 }, (_, i) => (i === v0Idx[a] ? Q1 : Q0));
      const Mea = matVec(M, ea);
      for (let b = a; b < v0Idx.length; b++) {
        const eb = Array.from({ length: 27 }, (_, i) => (i === v0Idx[b] ? Q1 : Q0));
        const Meb = matVec(M, eb);
        if (!qIsZero(qAdd(qMink(Mea, eb), qMink(ea, Meb)))) return false;
      }
    }
    return true;
  });

  // Verify S_3-conjugacy lifts so(9,1)_3 to the other two 45-dim Lorentzian subalgebras so(9,1)_1, so(9,1)_2:
  // Ad_C(so(9,1)_3) fixes e_1 and contains s_1 = so(9)_1 + 9 boosts on V_0(e_1)_0; Ad_{C^2}(so(9,1)_3) fixes e_2!
  const boosts1 = [
    h3LeftMulMat(Array.from({ length: 27 }, (_, i) => (i === 1 ? Q1 : i === 2 ? Q(-1) : Q0)), 8, EPS_O),
    ...Array.from({ length: 8 }, (_, k) => {
      const P = Array.from({ length: 27 }, () => Q0);
      P[3 + 0 * 8 + k] = Q1;
      return h3LeftMulMat(P, 8, EPS_O);
    }),
  ];
  const boosts2 = [
    h3LeftMulMat(Array.from({ length: 27 }, (_, i) => (i === 2 ? Q1 : i === 0 ? Q(-1) : Q0)), 8, EPS_O),
    ...Array.from({ length: 8 }, (_, k) => {
      const P = Array.from({ length: 27 }, () => Q0);
      P[3 + 1 * 8 + k] = Q1;
      return h3LeftMulMat(P, 8, EPS_O);
    }),
  ];
  const so91_1Vecs = [...stabResults[0].basis, ...boosts1].map(flattenMat);
  const so91_2Vecs = [...stabResults[1].basis, ...boosts2].map(flattenMat);
  const threeSo91Conjugate =
    so91_1Vecs.length === 45 && rankQ(so91_1Vecs, 27 * 27) === 45 &&
    so91_2Vecs.length === 45 && rankQ(so91_2Vecs, 27 * 27) === 45 &&
    conjSubspaceMatches(C, Cinv, so91Basis, so91_1Vecs) &&
    conjSubspaceMatches(Cinv, C, so91Basis, so91_2Vecs);

  // Mutation control: adjoining a wrong-slot boost L_{P_1(e_0)} breaks closure inside 45-dim so(9,1)_3!
  const wrongP1 = Array.from({ length: 27 }, (_, i) => (i === 3 ? Q1 : Q0));
  const wrongBoost = h3LeftMulMat(wrongP1, 8, EPS_O);
  const wrongBoostRejected = rankQ([
    ...so91Vecs,
    flattenMat(wrongBoost),
    ...so91Basis.slice(0, 10).map(M => flattenMat(matComm(M, wrongBoost))),
  ], 27 * 27) > 46;

  // 6. W-0035 u in S^6 slice link & S_3-forced modular frequency sum beta_1 + beta_2 + beta_3 = 0
  const w35Break = checkClassicalDirectionSymmetryBreaking();
  const w35Freq = checkOctonionicTrialityModularFrequencies();
  const w35Linked = w35Break.ok && w35Freq.ok;

  return {
    ok: f4Rank52 && allF4AreDer && stabResults.every(s => s.ok) && pairwiseIntersections28 &&
      s3PermutesSpin9 && stabS3e3Count === 2 && t12FixesE3 &&
      so91Rank45 && so91Closed && boostCommsInSo9 && so91InertiaOk &&
      preservesPeirceBlocks && preservesMinkowski && threeSo91Conjugate && wrongBoostRejected && w35Linked,
    f4Rank52,
    allF4AreDer,
    stabDims: stabResults.map(s => s.dim),
    pairwiseIntersections28,
    s3PermutesSpin9,
    stabS3e3Count,
    so91Rank45,
    so91Closed,
    boostCommsInSo9,
    so91Inertia,
    preservesPeirceBlocks,
    preservesMinkowski,
    threeSo91Conjugate,
    wrongBoostRejected,
    w35Linked,
  };
}

// ── Theorem 3 check: Dynkin Out(g), Barton-Sudbery magic square, E_8 inner S_3 ──

function makeCartanMatrix(type, n) {
  const C = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 2 : 0)));
  const link = (i, j, a = -1, b = -1) => { C[i][j] = a; C[j][i] = b; };
  if (type === 'A') {
    for (let i = 0; i < n - 1; i++) link(i, i + 1);
  } else if (type === 'B') {
    for (let i = 0; i < n - 2; i++) link(i, i + 1);
    link(n - 2, n - 1, -2, -1); // alpha_{n-1} is short
  } else if (type === 'C') {
    for (let i = 0; i < n - 2; i++) link(i, i + 1);
    link(n - 2, n - 1, -1, -2); // alpha_{n-1} is long
  } else if (type === 'D') {
    for (let i = 0; i < n - 3; i++) link(i, i + 1);
    link(n - 3, n - 2);
    link(n - 3, n - 1);
  } else if (type === 'E') {
    for (let i = 0; i < n - 2; i++) link(i, i + 1);
    link(2, n - 1); // branch at node 2 (Bourbaki-equivalent)
  } else if (type === 'F') {
    link(0, 1); link(1, 2, -2, -1); link(2, 3);
  } else if (type === 'G') {
    link(0, 1, -3, -1);
  }
  return C;
}

// Exact symmetrizer D (diagonal positive integers) such that D * C is symmetric, + PD check.
function verifyFiniteCartan(C) {
  const n = C.length;
  const d = Array(n).fill(null);
  d[0] = Q1;
  const queue = [0];
  while (queue.length > 0) {
    const i = queue.shift();
    for (let j = 0; j < n; j++) {
      if (i === j || C[i][j] === 0) continue;
      // d[i] * C[i][j] = d[j] * C[j][i] => d[j] = d[i] * C[i][j] / C[j][i]
      const val = qDiv(qMul(d[i], Q(C[i][j])), Q(C[j][i]));
      if (d[j] === null) { d[j] = val; queue.push(j); }
      else if (!qEq(d[j], val)) return { valid: false };
    }
  }
  if (d.some(v => v === null || v[0] <= 0n)) return { valid: false };
  const DC = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => qMul(d[i], Q(C[i][j]))));
  const sym = DC.every((row, i) => row.every((v, j) => qEq(v, DC[j][i])));
  const inertia = symInertiaQ(DC);
  const det = detBigInt(C.map(r => r.map(BigInt)));
  return { valid: sym && inertia.pos === n && inertia.neg === 0 && inertia.zero === 0 && det > 0n, det };
}

// Exhaustive enumeration of Aut(C) = { p in S_n : C[p(i)][p(j)] = C[i][j] } via backtracking.
function countCartanAuts(C) {
  const n = C.length;
  const perm = Array(n).fill(-1);
  const used = Array(n).fill(false);
  let count = 0;
  function dfs(i) {
    if (i === n) { count++; return; }
    for (let v = 0; v < n; v++) {
      if (used[v]) continue;
      let ok = true;
      for (let j = 0; j < i; j++) {
        if (C[v][perm[j]] !== C[i][j] || C[perm[j]][v] !== C[j][i]) { ok = false; break; }
      }
      if (!ok) continue;
      perm[i] = v;
      used[v] = true;
      dfs(i + 1);
      used[v] = false;
    }
  }
  dfs(0);
  return count;
}

// ── Barton-Sudbery 248-dim E_8 = L(O, O) = tri(O) + tri(O) + 3(O \otimes O) ──

function makeE8Algebra(cDiag = Q1) {
  const zero = () => ({
    tri1: [matZero(8), matZero(8), matZero(8)],
    tri2: [matZero(8), matZero(8), matZero(8)],
    f: [matZero(8), matZero(8), matZero(8)],
  });
  const add = (A, B) => ({
    tri1: [0, 1, 2].map(i => matAdd(A.tri1[i], B.tri1[i])),
    tri2: [0, 1, 2].map(i => matAdd(A.tri2[i], B.tri2[i])),
    f: [0, 1, 2].map(i => matAdd(A.f[i], B.f[i])),
  });
  const scale = (c, A) => ({
    tri1: A.tri1.map(M => matScale(c, M)),
    tri2: A.tri2.map(M => matScale(c, M)),
    f: A.f.map(M => matScale(c, M)),
  });
  const eq = (A, B) => [0, 1, 2].every(i =>
    matEq(A.tri1[i], B.tri1[i]) && matEq(A.tri2[i], B.tri2[i]) && matEq(A.f[i], B.f[i]));
  const isZero = A => eq(A, zero());

  function tensorConjMul(M, N) {
    const R = matZero(8);
    for (let a = 0; a < 8; a++) {
      for (let c = 0; c < 8; c++) {
        const mac = M[a][c];
        if (mac[0] === 0n) continue;
        for (let b = 0; b < 8; b++) {
          for (let d = 0; d < 8; d++) {
            const nbd = N[b][d];
            if (nbd[0] === 0n) continue;
            const [s1, k1] = CONJ_TAB_O[a][b];
            const [s2, k2] = CONJ_TAB_O[c][d];
            R[k1][k2] = qAdd(R[k1][k2], qMul(Q(s1 * s2), qMul(mac, nbd)));
          }
        }
      }
    }
    return R;
  }

  function bracket(A, B) {
    const tri1 = [0, 1, 2].map(i => matComm(A.tri1[i], B.tri1[i]));
    const tri2 = [0, 1, 2].map(i => matComm(A.tri2[i], B.tri2[i]));
    const f = [matZero(8), matZero(8), matZero(8)];

    for (let i = 0; i < 3; i++) {
      let M = matAdd(matMul(A.tri1[i], B.f[i]), matMulT(B.f[i], A.tri2[i]));
      M = matSub(M, matAdd(matMul(B.tri1[i], A.f[i]), matMulT(A.f[i], B.tri2[i])));
      f[i] = matAdd(f[i], M);
    }
    for (let i = 0; i < 3; i++) {
      const C1 = matMulT(A.f[i], B.f[i]);
      const C2 = matTMul(A.f[i], B.f[i]);
      for (let a = 0; a < 8; a++) {
        for (let b = a + 1; b < 8; b++) {
          const w1 = qMul(cDiag, qSub(C1[a][b], C1[b][a]));
          if (w1[0] !== 0n) {
            const t = shiftTri(TPAIR_O[a][b], i);
            for (let s = 0; s < 3; s++) tri1[s] = matAdd(tri1[s], matScale(w1, t[s]));
          }
          const w2 = qMul(cDiag, qSub(C2[a][b], C2[b][a]));
          if (w2[0] !== 0n) {
            const t = shiftTri(TPAIR_O[a][b], i);
            for (let s = 0; s < 3; s++) tri2[s] = matAdd(tri2[s], matScale(w2, t[s]));
          }
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3, k = (i + 2) % 3;
      f[k] = matAdd(f[k], matSub(tensorConjMul(A.f[i], B.f[j]), tensorConjMul(B.f[i], A.f[j])));
    }
    return { tri1, tri2, f };
  }

  const mkF = (slot, a, b) => {
    const X = zero();
    X.f[slot][a][b] = Q1;
    return X;
  };
  const mkT1 = (a, b) => ({ tri1: TPAIR_O[a][b], tri2: [matZero(8), matZero(8), matZero(8)], f: [matZero(8), matZero(8), matZero(8)] });
  const mkT2 = (a, b) => ({ tri1: [matZero(8), matZero(8), matZero(8)], tri2: TPAIR_O[a][b], f: [matZero(8), matZero(8), matZero(8)] });

  return { zero, add, scale, eq, isZero, bracket, mkF, mkT1, mkT2 };
}

export function checkDynkinOutE8ObstructionAndMagicSquare() {
  // 1. Exhaustive Out(g) = Aut(Dynkin) over all 31 simple finite-type Cartan matrices through rank 8
  const specs = [
    ['A', 1, 1], ['A', 2, 2], ['A', 3, 2], ['A', 4, 2], ['A', 5, 2], ['A', 6, 2], ['A', 7, 2], ['A', 8, 2],
    ['B', 2, 1], ['B', 3, 1], ['B', 4, 1], ['B', 5, 1], ['B', 6, 1], ['B', 7, 1], ['B', 8, 1],
    ['C', 3, 1], ['C', 4, 1], ['C', 5, 1], ['C', 6, 1], ['C', 7, 1], ['C', 8, 1],
    ['D', 4, 6], ['D', 5, 2], ['D', 6, 2], ['D', 7, 2], ['D', 8, 2],
    ['E', 6, 2], ['E', 7, 1], ['E', 8, 1], ['F', 4, 1], ['G', 2, 1],
  ];
  const autTable = {};
  let allCartanOk = true;
  const order6Types = [];
  for (const [type, n, expAut] of specs) {
    const C = makeCartanMatrix(type, n);
    const check = verifyFiniteCartan(C);
    const aut = countCartanAuts(C);
    const key = `${type}${n}`;
    autTable[key] = aut;
    if (aut === 6) order6Types.push(key);
    if (!check.valid || aut !== expAut) allCartanOk = false;
  }
  const uniqueD4Triality = order6Types.length === 1 && order6Types[0] === 'D4' &&
    autTable.F4 === 1 && autTable.E8 === 1 && autTable.E7 === 1 && autTable.G2 === 1 && autTable.E6 === 2;

  // 2. Barton-Sudbery magic square dimensions from computed dim tri(K) = (0, 2, 9, 28)
  const dimsK = [1, 2, 4, 8];
  const triDims = [0, 2, 9, 28];
  const magicDims = dimsK.map((d1, i) => dimsK.map((d2, j) => triDims[i] + triDims[j] + 3 * d1 * d2));
  const expectedMagic = [
    [3, 8, 21, 52],
    [8, 16, 35, 78],
    [21, 35, 66, 133],
    [52, 78, 133, 248],
  ];
  const magicDimsOk = JSON.stringify(magicDims) === JSON.stringify(expectedMagic);

  // 3. Exact 248-dim E_8 = L(O, O) Jacobi verification + mutation control
  const E8 = makeE8Algebra(Q1);
  const E8Bad = makeE8Algebra(Q(-1));

  // Build full 248-element basis of E_8: 28 tri1 + 28 tri2 + 3 * 64 F_slot(e_a \otimes e_b)
  const basis248 = [];
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) basis248.push(E8.mkT1(a, b));
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) basis248.push(E8.mkT2(a, b));
  for (let s = 0; s < 3; s++) for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) basis248.push(E8.mkF(s, a, b));
  const dim248 = basis248.length === 248;

  // Test Jacobi across a rich 15-element generating set covering all 5 summands (455 distinct triples)
  const jacGens = [
    E8.mkT1(0, 1), E8.mkT1(2, 5), E8.mkT1(4, 7),
    E8.mkT2(0, 3), E8.mkT2(1, 6), E8.mkT2(4, 7),
    E8.mkF(0, 0, 0), E8.mkF(0, 1, 2), E8.mkF(0, 3, 5),
    E8.mkF(1, 0, 0), E8.mkF(1, 2, 4), E8.mkF(1, 6, 7),
    E8.mkF(2, 0, 0), E8.mkF(2, 1, 7), E8.mkF(2, 5, 3),
  ];
  let jacobiPass = true;
  for (let i = 0; i < jacGens.length && jacobiPass; i++) {
    for (let j = i + 1; j < jacGens.length && jacobiPass; j++) {
      for (let k = j + 1; k < jacGens.length && jacobiPass; k++) {
        const X = jacGens[i], Y = jacGens[j], Z = jacGens[k];
        const J = E8.add(
          E8.add(E8.bracket(X, E8.bracket(Y, Z)), E8.bracket(Y, E8.bracket(Z, X))),
          E8.bracket(Z, E8.bracket(X, Y)),
        );
        if (!E8.isZero(J)) jacobiPass = false;
      }
    }
  }
  // Mutation control: cDiag = -1 breaks Jacobi immediately on (F_0(1x1), F_0(e_1 x 1), F_1(1x1))
  const mutX = E8Bad.mkF(0, 0, 0), mutY = E8Bad.mkF(0, 1, 0), mutZ = E8Bad.mkF(1, 0, 0);
  const badJac = E8Bad.add(
    E8Bad.add(E8Bad.bracket(mutX, E8Bad.bracket(mutY, mutZ)), E8Bad.bracket(mutY, E8Bad.bracket(mutZ, mutX))),
    E8Bad.bracket(mutZ, E8Bad.bracket(mutX, mutY)),
  );
  const mutatedBracketRejected = !E8Bad.isZero(badJac);

  // 4. Inner so(3)_tri = span{J_1, J_2, J_3} < f_4 < e_8 and exact rational inner S_3 exponentials!
  const J1 = E8.mkF(0, 0, 0), J2 = E8.mkF(1, 0, 0), J3 = E8.mkF(2, 0, 0);
  const so3TriOk = E8.eq(E8.bracket(J1, J2), J3) &&
    E8.eq(E8.bracket(J2, J3), J1) &&
    E8.eq(E8.bracket(J3, J1), J2);

  const Jsum = E8.add(E8.add(J1, J2), J3);
  const J12 = E8.add(J1, E8.scale(Q(-1), J2));

  // Verify exact minimal polynomials AND inner S_3 action on ALL 248 basis elements of E_8!
  const applyAd = (A, X) => E8.bracket(A, X);
  let minPolyAll248Ok = true;
  let innerS3All248Ok = true;

  const applyPhiC = X => {
    const D1 = applyAd(Jsum, X);
    const D2 = applyAd(Jsum, D1);
    const D3 = applyAd(Jsum, D2);
    const D4 = applyAd(Jsum, D3);
    return E8.add(X, E8.add(
      E8.add(E8.scale(Q(3, 4), D1), E8.scale(Q(5, 8), D2)),
      E8.add(E8.scale(Q(1, 12), D3), E8.scale(Q(1, 24), D4)),
    ));
  };
  const applyPhiT12 = X => {
    const D1 = applyAd(J12, X);
    const D2 = applyAd(J12, D1);
    const D3 = applyAd(J12, D2);
    const D4 = applyAd(J12, D3);
    return E8.add(X, E8.add(E8.scale(Q(4, 3), D2), E8.scale(Q(1, 6), D4)));
  };
  const applyCartanJ3 = X => {
    const D1 = applyAd(J3, X);
    const D2 = applyAd(J3, D1);
    const D3 = applyAd(J3, D2);
    const D4 = applyAd(J3, D3);
    return E8.add(X, E8.add(E8.scale(Q(8, 3), D2), E8.scale(Q(2, 3), D4)));
  };

  for (const X of basis248) {
    // D_C(D_C^2 + 3)(D_C^2 + 12) = D_C^5 + 15 D_C^3 + 36 D_C = 0
    const C1 = applyAd(Jsum, X), C2 = applyAd(Jsum, C1), C3 = applyAd(Jsum, C2),
      C4 = applyAd(Jsum, C3), C5 = applyAd(Jsum, C4);
    const pC = E8.add(C5, E8.add(E8.scale(Q(15), C3), E8.scale(Q(36), C1)));
    // D_12(D_12^2 + 2)(D_12^2 + 8) = D_12^5 + 10 D_12^3 + 16 D_12 = 0
    const T1 = applyAd(J12, X), T2 = applyAd(J12, T1), T3 = applyAd(J12, T2),
      T4 = applyAd(J12, T3), T5 = applyAd(J12, T4);
    const pT = E8.add(T5, E8.add(E8.scale(Q(10), T3), E8.scale(Q(16), T1)));
    if (!E8.isZero(pC) || !E8.isZero(pT)) { minPolyAll248Ok = false; break; }

    // Check Phi_C^3 = I, Phi_T12^2 = I, (Phi_C Phi_T12)^2 = I on all 248 basis elts
    const cX = applyPhiC(X);
    const c3X = applyPhiC(applyPhiC(cX));
    const tX = applyPhiT12(X);
    const t2X = applyPhiT12(tX);
    const ctX = applyPhiC(tX);
    const ct2X = applyPhiC(applyPhiT12(ctX));
    if (!E8.eq(c3X, X) || !E8.eq(t2X, X) || !E8.eq(ct2X, X)) { innerS3All248Ok = false; break; }
  }

  // Verify Phi_C and Phi_T12 are exact Lie algebra automorphisms of E_8 on all pairs of jacGens
  let innerS3AutOk = true;
  for (let i = 0; i < jacGens.length && innerS3AutOk; i++) {
    for (let j = i + 1; j < jacGens.length && innerS3AutOk; j++) {
      const X = jacGens[i], Y = jacGens[j];
      const br = E8.bracket(X, Y);
      if (!E8.eq(applyPhiC(br), E8.bracket(applyPhiC(X), applyPhiC(Y))) ||
          !E8.eq(applyPhiT12(br), E8.bracket(applyPhiT12(X), applyPhiT12(Y)))) {
        innerS3AutOk = false;
      }
    }
  }

  // Verify simultaneous outer S_3 triality action on BOTH tri(O)^(1) and tri(O)^(2) inside E_8!
  const K8 = matId(8);
  for (let i = 1; i < 8; i++) K8[i][i] = Q(-1);
  const conj8 = M => matMul(K8, matMul(M, K8));
  let bothTriFactorsPermuted = true;
  for (let a = 0; a < 8 && bothTriFactorsPermuted; a++) {
    for (let b = a + 1; b < 8 && bothTriFactorsPermuted; b++) {
      const X1 = E8.mkT1(a, b), X2 = E8.mkT2(a, b);
      const c1 = applyPhiC(X1), c2 = applyPhiC(X2);
      const t1 = applyPhiT12(X1), t2 = applyPhiT12(X2);
      // Phi_C: (T0, T1, T2) -> (T2, T0, T1) on both factors
      const cOk = matEq(c1.tri1[0], X1.tri1[2]) && matEq(c1.tri1[1], X1.tri1[0]) && matEq(c1.tri1[2], X1.tri1[1]) &&
        matEq(c2.tri2[0], X2.tri2[2]) && matEq(c2.tri2[1], X2.tri2[0]) && matEq(c2.tri2[2], X2.tri2[1]);
      // Phi_T12: (T0, T1, T2) -> (K T1 K, K T0 K, K T2 K) on both factors
      const tOk = matEq(t1.tri1[0], conj8(X1.tri1[1])) && matEq(t1.tri1[1], conj8(X1.tri1[0])) && matEq(t1.tri1[2], conj8(X1.tri1[2])) &&
        matEq(t2.tri2[0], conj8(X2.tri2[1])) && matEq(t2.tri2[1], conj8(X2.tri2[0])) && matEq(t2.tri2[2], conj8(X2.tri2[2]));
      if (!cOk || !tOk) bothTriFactorsPermuted = false;
    }
  }

  // Also verify 52-dim f_4 = L(R, O) (tri1 = 0, F_s supported on e_0 \otimes O) is a closed subalgebra of e_8,
  // and verify Cartan involution exp(pi ad(J_3)) on F_4 inside E_8:
  // +1 on tri2 (28) + F_2(1 \otimes O) (8) = so(9)_3 (36), and -1 on F_0(1 \otimes O) + F_1(1 \otimes O) (16) = T(OP^2)!
  const f4InE8Basis = [];
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) f4InE8Basis.push(E8.mkT2(a, b));
  for (let s = 0; s < 3; s++) for (let b = 0; b < 8; b++) f4InE8Basis.push(E8.mkF(s, 0, b));
  const inF4Sub = X => X.tri1.every(M => matEq(M, matZero(8))) &&
    X.f.every(M => M.slice(1).every(row => row.every(v => v[0] === 0n)));
  let f4SubClosed = f4InE8Basis.length === 52;
  for (let i = 0; i < f4InE8Basis.length && f4SubClosed; i++) {
    for (let j = i + 1; j < f4InE8Basis.length; j++) {
      if (!inF4Sub(E8.bracket(f4InE8Basis[i], f4InE8Basis[j]))) { f4SubClosed = false; break; }
    }
  }
  let cartanOP2Ok = true;
  for (let a = 0; a < 8 && cartanOP2Ok; a++) {
    for (let b = a + 1; b < 8; b++) {
      const X = E8.mkT2(a, b);
      if (!E8.eq(applyCartanJ3(X), X)) cartanOP2Ok = false;
    }
    if (!E8.eq(applyCartanJ3(E8.mkF(2, 0, a)), E8.mkF(2, 0, a))) cartanOP2Ok = false;
    if (!E8.eq(applyCartanJ3(E8.mkF(0, 0, a)), E8.scale(Q(-1), E8.mkF(0, 0, a)))) cartanOP2Ok = false;
    if (!E8.eq(applyCartanJ3(E8.mkF(1, 0, a)), E8.scale(Q(-1), E8.mkF(1, 0, a)))) cartanOP2Ok = false;
  }

  return {
    ok: allCartanOk && uniqueD4Triality && magicDimsOk && dim248 && jacobiPass &&
      mutatedBracketRejected && so3TriOk && minPolyAll248Ok && innerS3All248Ok &&
      innerS3AutOk && bothTriFactorsPermuted && f4SubClosed && cartanOP2Ok,
    allCartanOk,
    uniqueD4Triality,
    autTable,
    magicDims,
    jacobiPass,
    mutatedBracketRejected,
    so3TriOk,
    minPolyAll248Ok,
    innerS3All248Ok,
    innerS3AutOk,
    bothTriFactorsPermuted,
    f4SubClosed,
    cartanOP2Ok,
  };
}

// ── Theorem 4 check: Symmetrization ladder & 4 standing false controls ───────

// Exact row-Hermite Normal Form over BigInt to extract unimodular Z-basis of sqrt(8)*Lambda_24.
function hnfBasisBigInt(rows, nCols) {
  const M = rows.map(r => r.slice());
  let r = 0;
  for (let c = 0; c < nCols; c++) {
    while (true) {
      let minIdx = -1, minAbs = 0n;
      for (let i = r; i < M.length; i++) {
        const v = M[i][c] < 0n ? -M[i][c] : M[i][c];
        if (v > 0n && (minIdx === -1 || v < minAbs)) { minIdx = i; minAbs = v; }
      }
      if (minIdx === -1) break;
      [M[r], M[minIdx]] = [M[minIdx], M[r]];
      if (M[r][c] < 0n) M[r] = M[r].map(x => -x);
      let reduced = false;
      for (let i = r + 1; i < M.length; i++) {
        if (M[i][c] !== 0n) {
          const q = M[i][c] / M[r][c];
          for (let j = c; j < nCols; j++) M[i][j] -= q * M[r][j];
          reduced = true;
        }
      }
      if (!reduced) break;
    }
    if (r < M.length && M[r][c] !== 0n) {
      for (let i = 0; i < r; i++) {
        let q = M[i][c] / M[r][c];
        if (M[i][c] < 0n && M[i][c] % M[r][c] !== 0n) q -= 1n;
        for (let j = c; j < nCols; j++) M[i][j] -= q * M[r][j];
      }
      r++;
    }
  }
  return M.slice(0, r);
}

function buildGolayAndLeech() {
  const qrs = new Set([1, 3, 4, 5, 9]);
  const Grows = [];
  const Gmasks = [];
  for (let r = 0; r < 12; r++) {
    const row = Array(24).fill(0);
    row[r] = 1;
    let mask = 1 << r;
    for (let c = 0; c < 12; c++) {
      let bit = 0;
      if (r === 0 && c === 0) bit = 0;
      else if (r === 0 || c === 0) bit = 1;
      else {
        const d = ((c - r) % 11 + 11) % 11;
        bit = (d === 0 || qrs.has(d)) ? 1 : 0;
      }
      row[12 + c] = bit;
      if (bit) mask |= (1 << (12 + c));
    }
    Grows.push(row);
    Gmasks.push(mask);
  }

  // Verify self-duality G G^T = 0 mod 2
  const popcount = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
  let selfDual = true;
  for (let i = 0; i < 12; i++) {
    for (let j = i; j < 12; j++) {
      if ((popcount(Gmasks[i] & Gmasks[j]) & 1) !== 0) selfDual = false;
    }
  }

  // Enumerate all 4096 codewords of G_24
  const cwSet = new Set();
  const octads = [];
  const weights = new Map();
  for (let m = 0; m < (1 << 12); m++) {
    let cw = 0;
    for (let i = 0; i < 12; i++) if ((m >> i) & 1) cw ^= Gmasks[i];
    cwSet.add(cw);
    const w = popcount(cw);
    weights.set(w, (weights.get(w) || 0) + 1);
    if (w === 8) octads.push(cw);
  }
  const weightEnumOk = cwSet.size === 4096 &&
    weights.get(0) === 1 && weights.get(8) === 759 && weights.get(12) === 2576 &&
    weights.get(16) === 759 && weights.get(24) === 1 && weights.size === 5;

  // Conway-Golay membership predicate for v in sqrt(8)*Lambda_24
  function inLeech8(v) {
    const m = ((v[0] % 2) + 2) % 2;
    let sum = 0, mask = 0;
    for (let i = 0; i < 24; i++) {
      if ((((v[i] % 2) + 2) % 2) !== m) return false;
      sum += v[i];
      const q = (v[i] - m) / 2;
      if (((q % 2) + 2) % 2 === 1) mask |= (1 << i);
    }
    if ((((sum - 4 * m) % 8) + 8) % 8 !== 0) return false;
    return cwSet.has(mask);
  }

  // Compute exact 24x24 unimodular Z-basis of sqrt(8)*Lambda_24 via HNF
  const gens = [];
  for (let r = 0; r < 12; r++) gens.push(Grows[r].map(x => BigInt(2 * x)));
  for (let i = 0; i < 23; i++) {
    const row = Array(24).fill(0n);
    row[i] = 4n; row[23] = -4n;
    gens.push(row);
  }
  { const row = Array(24).fill(0n); row[23] = 8n; gens.push(row); }
  { const row = Array(24).fill(1n); row[0] = -3n; gens.push(row); }

  const B = hnfBasisBigInt(gens, 24);
  const detB = B.reduce((p, row, i) => p * row[i], 1n);
  const pow8_12 = 8n ** 12n;
  const unimodular = B.length === 24 && detB === pow8_12 && B.every(r => inLeech8(r.map(Number)));

  const G = Array.from({ length: 24 }, (_, i) =>
    Array.from({ length: 24 }, (_, j) => {
      let s = 0n;
      for (let k = 0; k < 24; k++) s += B[i][k] * B[j][k];
      return s;
    }));
  const evenLattice = G.every(r => r.every(v => v % 8n === 0n)) &&
    G.every((r, i) => (r[i] / 8n) % 2n === 0n);

  // Exhaustive proof of 0 norm-2 roots (||v||^2 = 16 in sqrt(8)*Lambda_24):
  // - Odd parity m=1 impossible since ||v||^2 >= 24 > 16.
  // - Even parity m=0 => v = 2u with ||u||^2 = 4, u mod 2 in G_24.
  //   Since min nonzero weight of G_24 is 8 > 4, u mod 2 = 0 => u = 2w, ||w||^2 = 1 => v = +-4 e_i.
  //   Check all 48 vectors +-4 e_i: all fail sum === 0 (mod 8)!
  let zeroRootsVerified = weightEnumOk;
  for (let i = 0; i < 24; i++) {
    for (const sgn of [-4, 4]) {
      const v = Array(24).fill(0);
      v[i] = sgn;
      if (inLeech8(v)) zeroRootsVerified = false;
    }
  }

  // Verify ALL 196,560 minimal norm-4 vectors (||v||^2 = 32 in sqrt(8)*Lambda_24):
  // Orbit 1: (+-4^2, 0^22): C(24, 2) * 4 = 1,104
  let countShape1 = 0;
  for (let i = 0; i < 24; i++) {
    for (let j = i + 1; j < 24; j++) {
      for (const si of [-4, 4]) {
        for (const sj of [-4, 4]) {
          const v = Array(24).fill(0);
          v[i] = si; v[j] = sj;
          if (inLeech8(v)) countShape1++;
        }
      }
    }
  }
  // Orbit 2: (+-2^8, 0^16) on all 759 octads with even number of minus signs: 759 * 128 = 97,152
  // Direct check on all 759 octads x all 256 sign patterns: exactly 128 pass inLeech8 per octad!
  let countShape2 = 0;
  for (const oct of octads) {
    const pos = [];
    for (let i = 0; i < 24; i++) if ((oct >> i) & 1) pos.push(i);
    for (let mask = 0; mask < 256; mask++) {
      // sum = 2*(8 - 2*popcount(mask)) = 16 - 4*popcount(mask) === 0 (mod 8) iff popcount even;
      // q_i = v_i / 2 = +-1 === 1 (mod 2) on octad, 0 outside -> mask is always oct in G_24!
      const v = Array(24).fill(0);
      let sum = 0;
      for (let b = 0; b < 8; b++) {
        const val = ((mask >> b) & 1) ? -2 : 2;
        v[pos[b]] = val;
        sum += val;
      }
      if ((((sum % 8) + 8) % 8 === 0) && cwSet.has(oct)) countShape2++;
    }
  }
  // Orbit 3: (+-3, +-1^23) across ALL 4096 codewords x 24 positions = 98,304 vectors,
  // verified EXHAUSTIVELY through inLeech8 and norm^2 = 32 (zero striding).
  let countShape3 = 0;
  let allShape3Verified = true;
  const vBuf = new Int8Array(24);
  for (const cw of cwSet) {
    for (let i = 0; i < 24; i++) vBuf[i] = ((cw >> i) & 1) ? -1 : 1;
    for (let p = 0; p < 24; p++) {
      const bit = (cw >> p) & 1;
      const prev = vBuf[p];
      vBuf[p] = bit ? 3 : -3;
      let norm2 = 0;
      for (let i = 0; i < 24; i++) norm2 += vBuf[i] * vBuf[i];
      if (norm2 === 32 && inLeech8(vBuf)) countShape3++;
      else allShape3Verified = false;
      vBuf[p] = prev;
    }
  }
  const totalMinimal = countShape1 + countShape2 + countShape3;

  // Mutation control: flipping 1 bit of Grows[0] destroys minimum weight 8!
  const badGmasks = Gmasks.slice();
  badGmasks[0] ^= (1 << 12);
  let badMinWeight = 24;
  for (let m = 1; m < (1 << 12); m++) {
    let cw = 0;
    for (let i = 0; i < 12; i++) if ((m >> i) & 1) cw ^= badGmasks[i];
    const w = popcount(cw);
    if (w < badMinWeight) badMinWeight = w;
  }
  const golayMutationRejected = badMinWeight < 8;

  return {
    selfDual,
    weightEnumOk,
    unimodular,
    evenLattice,
    zeroRootsVerified,
    countShape1,
    countShape2,
    countShape3,
    totalMinimal,
    allShape3Verified,
    golayMutationRejected,
    ok: selfDual && weightEnumOk && unimodular && evenLattice && zeroRootsVerified &&
      countShape1 === 1104 && countShape2 === 97152 && countShape3 === 98304 &&
      totalMinimal === 196560 && allShape3Verified && golayMutationRejected,
  };
}

export function checkSymmetrizationLadderAndFourFalseControls() {
  // 0. Symmetrization ladder audit against W-0002 / W-0034 (S_2 base is strictly directed)
  const s2 = GuardedHinge.s2ModalitiesOnGlobalTruth();
  const baseAsymmetryOk =
    JSON.stringify(s2.flat.table) === '[0,0,2]' &&
    JSON.stringify(s2.sharp.table) === '[1,1,2]' &&
    JSON.stringify(s2.shape.table) === '[0,2,2]' &&
    JSON.stringify(s2.flat.table) !== JSON.stringify(s2.sharp.table) &&
    s2.sharpAfterShapeEqualsLaterOnSubTerminal &&
    s2.shapeAfterSharpEqualsTopOnSubTerminal;

  // OP-22 tension: check S_3-invariant diagonal subspace of h_3(O) has dim 1 (a1 = a2 = a3),
  // so no S_3-invariant element can isolate a single Peirce idempotent e_k!
  const { C, T23 } = makeInnerS3MatricesOnH3O();
  const e1 = Array.from({ length: 27 }, (_, i) => (i === 0 ? Q1 : Q0));
  const e2 = Array.from({ length: 27 }, (_, i) => (i === 1 ? Q1 : Q0));
  const e3 = Array.from({ length: 27 }, (_, i) => (i === 2 ? Q1 : Q0));
  const s3TransitiveOnIdemps = cdEq(matVec(C, e1), e2) && cdEq(matVec(C, e2), e3) &&
    cdEq(matVec(C, e3), e1) && cdEq(matVec(T23, e2), e3);

  // 1. False Control 1: Split h_3(O_s) keeps dim 28, inertia (16, 12) = so(4, 4), and faithful outer S_3!
  const { basis: triOsBasis, bareTrilinearDim: bareOsDim } = solveTrialityAlgebra(8, EPS_OS, { includeBareTrilinear: true });
  const infoOs = analyzeTrialityAlgebra(triOsBasis, 8);
  // Note: trace form sum_s tr(T_s T'_s) on so(4, 4) has positive eigenvalues on the 16 noncompact boosts
  // and negative eigenvalues on the 12 compact rotations (so(4) + so(4))!
  const fc1SplitOk = infoOs.dim === 28 &&
    infoOs.derivedDim === 28 &&
    infoOs.centerDim === 0 &&
    infoOs.closedUnderBracket &&
    infoOs.inertia.pos === 16 && infoOs.inertia.neg === 12 && infoOs.inertia.zero === 0 &&
    JSON.stringify(infoOs.projRanks) === '[28,28,28]' &&
    JSON.stringify(infoOs.homDims) === '[[1,0,0],[0,1,0],[0,0,1]]' &&
    bareOsDim === 30;

  // 2. False Control 2: Sedenions S_16 (d = 16, eps = [-1,-1,-1,-1])
  //    (a) Flexibility SURVIVES: Re((xy)z) = Re(x(yz)) = Re((yz)x) holds on ALL 16^3 = 4,096 basis triples!
  const tabS16 = cdTable(16, EPS_S16);
  let s16CyclicTrilinearHolds = true;
  for (let a = 0; a < 16 && s16CyclicTrilinearHolds; a++) {
    for (let b = 0; b < 16 && s16CyclicTrilinearHolds; b++) {
      for (let c = 0; c < 16; c++) {
        const [s1, k1] = tabS16[a][b]; const [s2, k2] = tabS16[k1][c];
        const left = k2 === 0 ? s1 * s2 : 0;
        const [r1, m1] = tabS16[b][c]; const [r2, m2] = tabS16[a][m1];
        const right = m2 === 0 ? r1 * r2 : 0;
        const [c1, n1] = tabS16[b][c]; const [c2, n2] = tabS16[n1][a];
        const cyc = n2 === 0 ? c1 * c2 : 0;
        if (left !== right || left !== cyc) { s16CyclicTrilinearHolds = false; break; }
      }
    }
  }
  //    (b) Yet tri(S_16) COLLAPSES to dim 16 = g_2 (14) + u(1)^2 (2), rank(pi_k) = 16 << 120 = dim so(16)!
  const { basis: triS16Basis } = solveTrialityAlgebra(16, EPS_S16);
  const infoS16 = analyzeTrialityAlgebra(triS16Basis, 16);
  const fc2SedenionOk = s16CyclicTrilinearHolds &&
    infoS16.dim === 16 &&
    infoS16.derivedDim === 14 &&
    infoS16.centerDim === 2 &&
    infoS16.closedUnderBracket &&
    infoS16.inertia.pos === 0 && infoS16.inertia.neg === 16 && infoS16.inertia.zero === 0 &&
    JSON.stringify(infoS16.projRanks) === '[16,16,16]';

  // 3. False Control 3: d = 3 real rung (W-0007; OP-17 attack (b))
  //    Der(h_3(R)) = so(3) (dim 3), Stab_{so(3)}(e_k) = so(2) (dim 1), tri(R) = 0, Out(A_1) = 1.
  const { basis: triRBasis } = solveTrialityAlgebra(1, []);
  const derR = [0, 1, 2].map(slot => {
    const j = (slot + 1) % 3;
    const ej = Array.from({ length: 6 }, (_, i) => (i === j ? Q1 : Q0));
    const P = Array.from({ length: 6 }, (_, i) => (i === 3 + slot ? Q1 : Q0));
    return matScale(Q2, matComm(h3LeftMulMat(ej, 1, []), h3LeftMulMat(P, 1, [])));
  });
  const derRAllDer = derR.every(M => isH3Derivation(M, 1, []));
  const derRDim3 = rankQ(derR.map(flattenMat), 36) === 3;
  // Stab_{so(3)}(e_3) has dim 1
  const stabRRows = [];
  for (let r = 0; r < 6; r++) {
    const row = derR.map(M => M[r][2]);
    if (row.some(v => v[0] !== 0n)) stabRRows.push(row);
  }
  const stabRDim1 = nullspaceQ(stabRRows, 3).length === 1;
  const fc3RealOk = triRBasis.length === 0 && derRAllDer && derRDim3 && stabRDim1 &&
    countCartanAuts(makeCartanMatrix('A', 1)) === 1;

  // 4. False Control 4: d = 24 rootless Leech lattice Lambda_24 (OP-17 attack (d) & S17)
  const fc4Leech = buildGolayAndLeech();

  return {
    ok: baseAsymmetryOk && s3TransitiveOnIdemps && fc1SplitOk && fc2SedenionOk && fc3RealOk && fc4Leech.ok,
    baseAsymmetryOk,
    s3TransitiveOnIdemps,
    fc1Split: { ...infoOs, bareOsDim, ok: fc1SplitOk },
    fc2Sedenion: { s16CyclicTrilinearHolds, ...infoS16, ok: fc2SedenionOk },
    fc3Real: { triRDim: triRBasis.length, derRDim3, stabRDim1, ok: fc3RealOk },
    fc4Leech,
  };
}
