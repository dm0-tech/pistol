// Thread P Track 4B (Issue #35; target wiki entry W-0045):
// Lifting the Reading 1 / Reading 2 Wall Beyond One Real h_3(O).
//
// Theorem 1: Complexification h_3(O)_C (E_6(-78) subset E_6(C)) and the 56-dim
// Freudenthal-Tits triple system F(h_3(O)) (E_7(-25), dim 133), over exact BigInt Q and Q[i].
//
// Key exact results certified below:
//   (1) Explicit 133-dim e_{7(-25)} on 56-dim F(h_3(O)) = h_3(O) (+) h_3(O) (+) R (+) R:
//       Kantor-Koecher-Tits 3-grading closure, exact symplectic Omega and quartic I_4
//       invariance (with mutation rejections), trace-form Sylvester inertia (54, 79, 0)
//       (signature -25), maximal compact k_79 = e_{6(-78)} (+) u(1) with center Z_0 = tilde(I_3) - hat(I_3).
//   (2) Reading 1 COMPLETELY LIFTED on h_3(O)_C via compact e_{6(-78)} subset k_79 subset e_{7(-25)}:
//       exact Wick rotation of W-0044's so(3,1)_1 = su(2)_ew (+) B_{3,1} into compact
//       su(2)_L (+) su(2)_R subset so(10)_1, Cent_{so(10)_1}(su(3)_c) = su(2)_L (+) su(2)_R (+) u(1)_{B-L} (dim 7),
//       Cent_{e_{6(-78)}}(su(3)_c) = su(3)_L (+) su(3)_R (dim 16, trinification),
//       all 16 exact Q[i] simultaneous eigenvectors of V_{1/2}(e_1)_C = 16 giving one complete
//       chiral SM generation (Q_L, L_L, u_R^c, d_R^c, nu_R^c, e_R^c) with anomaly sums = 0
//       and exact Z_6 quotient, plus exact e_6(C) Lorentz-vs-weak trade-off:
//       diagonal so(3,1)_1 leaves abelian C^2 (zero su(2)_L), while chiral sl(2,C)_R leaves
//       su(3)_c (+) su(2)_L (+) u(1)_{B-L} at the exact cost C_2(su(2)_R) = 0 on all 8 SU(2)_L-doublets.
//   (3) Reading 2 EXHAUSTIVE NO-GO inside real e_{7(-25)} on 56-dim F(h_3(O)):
//       Cent_{e_{7(-25)}}(su(3)_c) = su(3,3) (dim 35, inertia (18, 17, 0));
//       Cent_{e_{7(-25)}}(so(3,1)_1) = so(7,1) (+) sl(2,R) (dim 31 = 28 + 3, inertia (9, 22, 0));
//       Cent_{e_{7(-25)}}(so(3,1)_1 (+) su(3)_c) = sl(2,R) (+) so(1,1) (+) u(1)_Y (dim 5, inertia (3, 2, 0),
//       maximal compact = abelian u(1)^2, ZERO compact su(2)_L);
//       explicit construction of the UNIQUE compact-su(2)-admitting Lorentz branch
//       so(3,1)_vec subset su(3,1) subset su(3,3) (Cent with su(3)_c = compact su(2)_R (+) u(1), (0,4))
//       with exact Casimir minimal polynomial C_2(C_2 + 2 I_56) = 0 (36 spin-1 + 20 spin-0,
//       ZERO spin-1/2 fermions on 56), contrasting Dirac C_2(C_2 + 3/4 I)(C_2 + 2 I) = 0 (32 spin-1/2).
//   (4) False controls: FC1 split e_{7(7)} on F(h_3(O_s)) (dim 133, inertia (70, 63, 0),
//       non-compact color su(2,1) (4,4), compact dim 63 < 78 = dim e_{6(-78)}) and
//       FC2 reduced Freudenthal tower R, C, H -> sp(6,R) (21, (12,9)), su(3,3) (35, (18,17)),
//       so*(12) (66, (30,36)).

import { FANO } from './octonions.mjs';

// ============================================================================
// Exact BigInt rationals Q and Gaussian rationals Q[i]
// ============================================================================

function gcdBig(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function Q(n, d = 1n) {
  if (typeof n === 'number') n = BigInt(n);
  if (typeof d === 'number') d = BigInt(d);
  if (d === 0n) throw new Error('division by zero in Q');
  if (n === 0n) return { n: 0n, d: 1n };
  if (d < 0n) { n = -n; d = -d; }
  const g = gcdBig(n, d);
  return { n: n / g, d: d / g };
}

const Q0 = Q(0), Q1 = Q(1), Q2 = Q(2), QNEG1 = Q(-1), QHALF = Q(1, 2);
const qAdd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
const qSub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const qMul = (a, b) => Q(a.n * b.n, a.d * b.d);
const qDiv = (a, b) => Q(a.n * b.d, a.d * b.n);
const qNeg = a => ({ n: -a.n, d: a.d });
const qIsZero = a => a.n === 0n;
const qEq = (a, b) => a.n === b.n && a.d === b.d;

const C = (re, im = Q0) => ({ re, im });
const C0 = C(Q0, Q0), C1 = C(Q1, Q0), CI = C(Q0, Q1);
const cAdd = (a, b) => C(qAdd(a.re, b.re), qAdd(a.im, b.im));
const cSub = (a, b) => C(qSub(a.re, b.re), qSub(a.im, b.im));
const cMul = (a, b) => C(qSub(qMul(a.re, b.re), qMul(a.im, b.im)), qAdd(qMul(a.re, b.im), qMul(a.im, b.re)));
const cNeg = a => C(qNeg(a.re), qNeg(a.im));
const cIsZero = a => qIsZero(a.re) && qIsZero(a.im);
const cEq = (a, b) => qEq(a.re, b.re) && qEq(a.im, b.im);
const cDiv = (a, b) => {
  const den = qAdd(qMul(b.re, b.re), qMul(b.im, b.im));
  if (qIsZero(den)) throw new Error('division by zero in Q[i]');
  return C(
    qDiv(qAdd(qMul(a.re, b.re), qMul(a.im, b.im)), den),
    qDiv(qSub(qMul(a.im, b.re), qMul(a.re, b.im)), den),
  );
};

// ============================================================================
// Linear algebra over exact Q and Q[i]
// ============================================================================

const matZeroQ = n => Array.from({ length: n }, () => Array(n).fill(Q0));
const matIdQ = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? Q1 : Q0));
const matAddQ = (A, B) => A.map((r, i) => r.map((v, j) => qAdd(v, B[i][j])));
const matSubQ = (A, B) => A.map((r, i) => r.map((v, j) => qSub(v, B[i][j])));
const matScaleQ = (c, A) => A.map(r => r.map(v => qMul(c, v)));
function matMulQ(A, B) {
  const m = A.length, k = B.length, n = B[0].length;
  const Cmat = Array.from({ length: m }, () => Array(n).fill(Q0));
  for (let i = 0; i < m; i++) {
    for (let t = 0; t < k; t++) {
      const ait = A[i][t];
      if (qIsZero(ait)) continue;
      for (let j = 0; j < n; j++) {
        if (!qIsZero(B[t][j])) Cmat[i][j] = qAdd(Cmat[i][j], qMul(ait, B[t][j]));
      }
    }
  }
  return Cmat;
}
const matCommQ = (A, B) => matSubQ(matMulQ(A, B), matMulQ(B, A));
const matIsZeroQ = A => A.every(r => r.every(qIsZero));
const flattenQ = M => { const v = []; for (const r of M) for (const x of r) v.push(x); return v; };
const unflattenQ = (v, n) => { const M = []; for (let i = 0; i < n; i++) M.push(v.slice(i * n, (i + 1) * n)); return M; };

function rrefBasisQ(vecs) {
  if (!vecs.length) return { chosen: [], rows: [], pivots: [] };
  const d = vecs[0].length;
  const rows = [], pivots = [], chosen = [];
  for (const orig of vecs) {
    const v = orig.slice();
    for (let r = 0; r < rows.length; r++) {
      const p = pivots[r], f = v[p];
      if (!qIsZero(f)) {
        const rr = rows[r];
        for (let j = p; j < d; j++) v[j] = qSub(v[j], qMul(f, rr[j]));
      }
    }
    let p = -1;
    for (let j = 0; j < d; j++) if (!qIsZero(v[j])) { p = j; break; }
    if (p !== -1) {
      const inv = qDiv(Q1, v[p]);
      for (let j = p; j < d; j++) v[j] = qMul(v[j], inv);
      rows.push(v);
      pivots.push(p);
      chosen.push(orig);
    }
  }
  return { chosen, rows, pivots };
}

function inSpanQ(rref, vec) {
  const v = vec.slice();
  for (let r = 0; r < rref.rows.length; r++) {
    const p = rref.pivots[r], f = v[p];
    if (!qIsZero(f)) {
      const rr = rref.rows[r];
      for (let j = p; j < v.length; j++) v[j] = qSub(v[j], qMul(f, rr[j]));
    }
  }
  return v.every(qIsZero);
}

function symInertiaQ(G) {
  const n = G.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!qEq(G[i][j], G[j][i])) throw new Error('symInertiaQ requires symmetric matrix');
    }
  }
  const A = G.map(r => r.slice());
  let pos = 0, neg = 0, zero = 0, i = 0;
  while (i < n) {
    let p = -1;
    for (let k = i; k < n; k++) if (!qIsZero(A[k][k])) { p = k; break; }
    if (p !== -1) {
      if (p !== i) {
        [A[i], A[p]] = [A[p], A[i]];
        for (let r = 0; r < n; r++) { const t = A[r][i]; A[r][i] = A[r][p]; A[r][p] = t; }
      }
      const d = A[i][i];
      if (d.n > 0n) pos++; else neg++;
      for (let r = i + 1; r < n; r++) {
        if (qIsZero(A[r][i])) continue;
        const f = qDiv(A[r][i], d);
        for (let c = i + 1; c < n; c++) {
          if (!qIsZero(A[i][c])) A[r][c] = qSub(A[r][c], qMul(f, A[i][c]));
        }
      }
      i++;
    } else {
      let r1 = -1, c1 = -1;
      outer: for (let r = i; r < n; r++) {
        for (let c = r + 1; c < n; c++) {
          if (!qIsZero(A[r][c])) { r1 = r; c1 = c; break outer; }
        }
      }
      if (r1 === -1) { zero += (n - i); break; }
      if (r1 !== i) {
        [A[i], A[r1]] = [A[r1], A[i]];
        for (let r = 0; r < n; r++) { const t = A[r][i]; A[r][i] = A[r][r1]; A[r][r1] = t; }
        if (c1 === i) c1 = r1;
      }
      if (c1 !== i + 1) {
        [A[i + 1], A[c1]] = [A[c1], A[i + 1]];
        for (let r = 0; r < n; r++) { const t = A[r][i + 1]; A[r][i + 1] = A[r][c1]; A[r][c1] = t; }
      }
      pos++; neg++;
      const b = A[i][i + 1];
      for (let r = i + 2; r < n; r++) {
        const u = A[r][i], v = A[r][i + 1];
        if (qIsZero(u) && qIsZero(v)) continue;
        const f1 = qDiv(v, b), f2 = qDiv(u, b);
        for (let c = i + 2; c < n; c++) {
          const sub = qAdd(qMul(f1, A[i][c]), qMul(f2, A[i + 1][c]));
          if (!qIsZero(sub)) A[r][c] = qSub(A[r][c], sub);
        }
      }
      i += 2;
    }
  }
  return [pos, neg, zero];
}

function traceGramQ(mats) {
  const sp = mats.map(M => {
    const e = [];
    for (let i = 0; i < M.length; i++) {
      for (let j = 0; j < M[0].length; j++) if (!qIsZero(M[i][j])) e.push([i, j, M[i][j]]);
    }
    return e;
  });
  const n = mats.length;
  const G = Array.from({ length: n }, () => Array(n).fill(Q0));
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      let s = Q0;
      for (const [r, c, v] of sp[i]) {
        if (!qIsZero(mats[j][c][r])) s = qAdd(s, qMul(v, mats[j][c][r]));
      }
      G[i][j] = s; G[j][i] = s;
    }
  }
  return G;
}

function centralizerInQ(basisMats, targetMats) {
  if (!basisMats.length) return [];
  const n = basisMats.length, dim = basisMats[0].length;
  const rows = [], pivots = [];
  const addRow = row => {
    const v = row.slice();
    for (let r = 0; r < rows.length; r++) {
      const p = pivots[r], f = v[p];
      if (!qIsZero(f)) {
        const rr = rows[r];
        for (let j = p; j < n; j++) v[j] = qSub(v[j], qMul(f, rr[j]));
      }
    }
    let p = -1;
    for (let j = 0; j < n; j++) if (!qIsZero(v[j])) { p = j; break; }
    if (p !== -1) {
      const inv = qDiv(Q1, v[p]);
      for (let j = p; j < n; j++) v[j] = qMul(v[j], inv);
      rows.push(v);
      pivots.push(p);
    }
  };
  for (const T of targetMats) {
    const comms = basisMats.map(M => matCommQ(T, M));
    for (let i = 0; i < dim; i++) {
      for (let j = 0; j < dim; j++) {
        let any = false;
        for (let b = 0; b < n; b++) if (!qIsZero(comms[b][i][j])) { any = true; break; }
        if (!any) continue;
        addRow(comms.map(Cm => Cm[i][j]));
        if (rows.length === n) break;
      }
      if (rows.length === n) break;
    }
  }
  for (let r = rows.length - 1; r >= 0; r--) {
    const p = pivots[r];
    for (let r2 = 0; r2 < r; r2++) {
      const f = rows[r2][p];
      if (!qIsZero(f)) for (let j = p; j < n; j++) rows[r2][j] = qSub(rows[r2][j], qMul(f, rows[r][j]));
    }
  }
  const pivSet = new Set(pivots);
  const out = [];
  for (let f = 0; f < n; f++) {
    if (pivSet.has(f)) continue;
    const v = Array(n).fill(Q0);
    v[f] = Q1;
    for (let r = 0; r < rows.length; r++) v[pivots[r]] = qNeg(rows[r][f]);
    const M = matZeroQ(dim);
    for (let b = 0; b < n; b++) {
      if (qIsZero(v[b])) continue;
      const Mb = basisMats[b];
      for (let i = 0; i < dim; i++) {
        for (let j = 0; j < dim; j++) if (!qIsZero(Mb[i][j])) M[i][j] = qAdd(M[i][j], qMul(v[b], Mb[i][j]));
      }
    }
    out.push(M);
  }
  return out;
}

function nullspaceColsQ(mats, colIdxs) {
  const n = mats.length, dim = mats[0].length;
  const rows = [], pivots = [];
  const addRow = row => {
    const v = row.slice();
    for (let r = 0; r < rows.length; r++) {
      const p = pivots[r], f = v[p];
      if (!qIsZero(f)) {
        const rr = rows[r];
        for (let j = p; j < n; j++) v[j] = qSub(v[j], qMul(f, rr[j]));
      }
    }
    let p = -1;
    for (let j = 0; j < n; j++) if (!qIsZero(v[j])) { p = j; break; }
    if (p !== -1) {
      const inv = qDiv(Q1, v[p]);
      for (let j = p; j < n; j++) v[j] = qMul(v[j], inv);
      rows.push(v);
      pivots.push(p);
    }
  };
  for (const idx of colIdxs) {
    for (let i = 0; i < dim; i++) {
      if (mats.some(M => !qIsZero(M[i][idx]))) addRow(mats.map(M => M[i][idx]));
    }
  }
  for (let r = rows.length - 1; r >= 0; r--) {
    const p = pivots[r];
    for (let r2 = 0; r2 < r; r2++) {
      const f = rows[r2][p];
      if (!qIsZero(f)) for (let j = p; j < n; j++) rows[r2][j] = qSub(rows[r2][j], qMul(f, rows[r][j]));
    }
  }
  const pivSet = new Set(pivots);
  const out = [];
  for (let f = 0; f < n; f++) {
    if (pivSet.has(f)) continue;
    const v = Array(n).fill(Q0);
    v[f] = Q1;
    for (let r = 0; r < rows.length; r++) v[pivots[r]] = qNeg(rows[r][f]);
    const M = matZeroQ(dim);
    for (let b = 0; b < n; b++) {
      if (qIsZero(v[b])) continue;
      for (let i = 0; i < dim; i++) {
        for (let j = 0; j < dim; j++) if (!qIsZero(mats[b][i][j])) M[i][j] = qAdd(M[i][j], qMul(v[b], mats[b][i][j]));
      }
    }
    out.push(M);
  }
  return out;
}

// Q[i] matrix helpers (27x27 complexified h_3(O)_C)
const realToCMat = M => M.map(r => r.map(v => C(v, Q0)));
const imagToCMat = M => M.map(r => r.map(v => C(Q0, v)));
const cMatZero = n => Array.from({ length: n }, () => Array(n).fill(C0));
const cMatAdd = (A, B) => A.map((r, i) => r.map((v, j) => cAdd(v, B[i][j])));
const cMatSub = (A, B) => A.map((r, i) => r.map((v, j) => cSub(v, B[i][j])));
const cMatScale = (s, A) => A.map(r => r.map(v => cMul(s, v)));
function cMatMul(A, B) {
  const n = A.length;
  const R = cMatZero(n);
  for (let i = 0; i < n; i++) {
    for (let t = 0; t < n; t++) {
      const ait = A[i][t];
      if (cIsZero(ait)) continue;
      for (let j = 0; j < n; j++) if (!cIsZero(B[t][j])) R[i][j] = cAdd(R[i][j], cMul(ait, B[t][j]));
    }
  }
  return R;
}
const cMatComm = (A, B) => cMatSub(cMatMul(A, B), cMatMul(B, A));
const cMatIsZero = A => A.every(r => r.every(cIsZero));
const cMatVec = (M, v) => M.map(r => {
  let s = C0;
  for (let j = 0; j < v.length; j++) if (!cIsZero(r[j]) && !cIsZero(v[j])) s = cAdd(s, cMul(r[j], v[j]));
  return s;
});
function cTraceGramRealQ(mats) {
  const n = mats.length, d = mats[0].length;
  const G = Array.from({ length: n }, () => Array(n).fill(Q0));
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      let s = C0;
      for (let r = 0; r < d; r++) {
        for (let c = 0; c < d; c++) {
          if (!cIsZero(mats[i][r][c]) && !cIsZero(mats[j][c][r])) {
            s = cAdd(s, cMul(mats[i][r][c], mats[j][c][r]));
          }
        }
      }
      if (!qIsZero(s.im)) throw new Error('expected real trace in compact real form');
      G[i][j] = s.re; G[j][i] = s.re;
    }
  }
  return G;
}

// Solve centralizer over R of real/compact Q[i] basis matrices
function centralizerRealOfCMats(basisMats, targetMats) {
  const n = basisMats.length, d = basisMats[0].length;
  const rows = [], pivots = [];
  const addRow = row => {
    const v = row.slice();
    for (let r = 0; r < rows.length; r++) {
      const p = pivots[r], f = v[p];
      if (!qIsZero(f)) {
        const rr = rows[r];
        for (let j = p; j < n; j++) v[j] = qSub(v[j], qMul(f, rr[j]));
      }
    }
    let p = -1;
    for (let j = 0; j < n; j++) if (!qIsZero(v[j])) { p = j; break; }
    if (p !== -1) {
      const inv = qDiv(Q1, v[p]);
      for (let j = p; j < n; j++) v[j] = qMul(v[j], inv);
      rows.push(v);
      pivots.push(p);
    }
  };
  for (const T of targetMats) {
    const comms = basisMats.map(M => cMatComm(T, M));
    for (let i = 0; i < d; i++) {
      for (let j = 0; j < d; j++) {
        if (comms.some(Cm => !qIsZero(Cm[i][j].re))) addRow(comms.map(Cm => Cm[i][j].re));
        if (comms.some(Cm => !qIsZero(Cm[i][j].im))) addRow(comms.map(Cm => Cm[i][j].im));
        if (rows.length === n) break;
      }
      if (rows.length === n) break;
    }
  }
  for (let r = rows.length - 1; r >= 0; r--) {
    const p = pivots[r];
    for (let r2 = 0; r2 < r; r2++) {
      const f = rows[r2][p];
      if (!qIsZero(f)) for (let j = p; j < n; j++) rows[r2][j] = qSub(rows[r2][j], qMul(f, rows[r][j]));
    }
  }
  const pivSet = new Set(pivots);
  const out = [];
  for (let f = 0; f < n; f++) {
    if (pivSet.has(f)) continue;
    const v = Array(n).fill(Q0);
    v[f] = Q1;
    for (let r = 0; r < rows.length; r++) v[pivots[r]] = qNeg(rows[r][f]);
    const M = cMatZero(d);
    for (let b = 0; b < n; b++) {
      if (qIsZero(v[b])) continue;
      const Mb = basisMats[b], vb = C(v[b], Q0);
      for (let i = 0; i < d; i++) {
        for (let j = 0; j < d; j++) if (!cIsZero(Mb[i][j])) M[i][j] = cAdd(M[i][j], cMul(vb, Mb[i][j]));
      }
    }
    out.push(M);
  }
  return out;
}

// Compute C-dimension of complexified centralizer Cent_{g_C}(targets) via Q[i] Gaussian elimination
function complexCentralizerDim(cBasisMats, targetMats) {
  const n = cBasisMats.length, d = cBasisMats[0].length;
  const rows = [], pivots = [];
  const addRow = row => {
    const v = row.slice();
    for (let r = 0; r < rows.length; r++) {
      const p = pivots[r], f = v[p];
      if (!cIsZero(f)) {
        const rr = rows[r];
        for (let j = p; j < n; j++) v[j] = cSub(v[j], cMul(f, rr[j]));
      }
    }
    let p = -1;
    for (let j = 0; j < n; j++) if (!cIsZero(v[j])) { p = j; break; }
    if (p !== -1) {
      const inv = cDiv(C1, v[p]);
      for (let j = p; j < n; j++) v[j] = cMul(v[j], inv);
      rows.push(v);
      pivots.push(p);
    }
  };
  for (const T of targetMats) {
    const comms = cBasisMats.map(M => cMatComm(T, M));
    for (let i = 0; i < d; i++) {
      for (let j = 0; j < d; j++) {
        if (comms.some(Cm => !cIsZero(Cm[i][j]))) addRow(comms.map(Cm => Cm[i][j]));
        if (rows.length === n) break;
      }
      if (rows.length === n) break;
    }
  }
  return n - rows.length;
}

function cRankQ(vecs) {
  const d = vecs[0].length;
  const rows = [], pivots = [];
  for (const orig of vecs) {
    const v = orig.slice();
    for (let r = 0; r < rows.length; r++) {
      const p = pivots[r], f = v[p];
      if (!cIsZero(f)) {
        const rr = rows[r];
        for (let j = p; j < d; j++) v[j] = cSub(v[j], cMul(f, rr[j]));
      }
    }
    let p = -1;
    for (let j = 0; j < d; j++) if (!cIsZero(v[j])) { p = j; break; }
    if (p !== -1) {
      const inv = cDiv(C1, v[p]);
      for (let j = p; j < d; j++) v[j] = cMul(v[j], inv);
      rows.push(v);
      pivots.push(p);
    }
  }
  return rows.length;
}

// ============================================================================
// Parametric Albert / h_3(K) & Freudenthal-Tits triple system F(h_3(K))
// Supports K in { R (d=1), C (d=2), H (d=4), O (d=8), O_s (d=8 split) }
// ============================================================================

function buildCompositionMul(kind) {
  if (kind === 'R') return { d: 1, mul: [[[1, 0]]], nsign: [1] };
  if (kind === 'C') {
    return {
      d: 2,
      mul: [[[1, 0], [1, 1]], [[1, 1], [-1, 0]]],
      nsign: [1, 1],
    };
  }
  if (kind === 'H') {
    return {
      d: 4,
      mul: [
        [[1, 0], [1, 1], [1, 2], [1, 3]],
        [[1, 1], [-1, 0], [1, 3], [-1, 2]],
        [[1, 2], [-1, 3], [-1, 0], [1, 1]],
        [[1, 3], [1, 2], [-1, 1], [-1, 0]],
      ],
      nsign: [1, 1, 1, 1],
    };
  }
  const T = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => [0, 0]));
  for (let i = 0; i < 8; i++) { T[0][i] = [1, i]; T[i][0] = [1, i]; }
  if (kind === 'O') {
    for (let i = 1; i < 8; i++) T[i][i] = [-1, 0];
    for (const [a, b, c] of FANO) {
      T[a][b] = [1, c]; T[b][c] = [1, a]; T[c][a] = [1, b];
      T[b][a] = [-1, c]; T[c][b] = [-1, a]; T[a][c] = [-1, b];
    }
    return { d: 8, mul: T, nsign: [1, 1, 1, 1, 1, 1, 1, 1] };
  }
  if (kind === 'Os') {
    const HM = [
      [[1, 0], [1, 1], [1, 2], [1, 3]],
      [[1, 1], [-1, 0], [1, 3], [-1, 2]],
      [[1, 2], [-1, 3], [-1, 0], [1, 1]],
      [[1, 3], [1, 2], [-1, 1], [-1, 0]],
    ];
    const hc = idx => idx === 0 ? 1 : -1;
    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        if (x < 4 && y < 4) T[x][y] = HM[x][y];
        else if (x < 4 && y >= 4) { const [s, k] = HM[y - 4][x]; T[x][y] = [s, k + 4]; }
        else if (x >= 4 && y < 4) { const [s, k] = HM[x - 4][y]; T[x][y] = [s * hc(y), k + 4]; }
        else { const [s, k] = HM[y - 4][x - 4]; T[x][y] = [s * hc(y - 4), k]; }
      }
    }
    return { d: 8, mul: T, nsign: [1, 1, 1, 1, -1, -1, -1, -1] };
  }
  throw new Error(`unknown composition algebra: ${kind}`);
}

function buildFreudenthalSystem(kind) {
  const { d, mul, nsign } = buildCompositionMul(kind);
  const dimJ = 3 + 3 * d;
  const dimF = 2 * dimJ + 2;

  const kMul = (x, y) => {
    const r = Array(d).fill(Q0);
    for (let i = 0; i < d; i++) {
      if (qIsZero(x[i])) continue;
      for (let j = 0; j < d; j++) {
        if (qIsZero(y[j])) continue;
        const [s, k] = mul[i][j];
        const p = qMul(x[i], y[j]);
        r[k] = s > 0 ? qAdd(r[k], p) : qSub(r[k], p);
      }
    }
    return r;
  };
  const kConj = x => x.map((v, i) => i === 0 ? v : qNeg(v));
  const kAdd = (x, y) => x.map((v, i) => qAdd(v, y[i]));
  const kSub = (x, y) => x.map((v, i) => qSub(v, y[i]));
  const kScale = (c, x) => x.map(v => qMul(c, v));
  const kDot = (x, y) => {
    let s = Q0;
    for (let i = 0; i < d; i++) {
      const p = qMul(x[i], y[i]);
      s = nsign[i] > 0 ? qAdd(s, p) : qSub(s, p);
    }
    return s;
  };
  const kNorm = x => kDot(x, x);

  const vecToH3 = v => ({
    d: [v[0], v[1], v[2]],
    x1: v.slice(3, 3 + d),
    x2: v.slice(3 + d, 3 + 2 * d),
    x3: v.slice(3 + 2 * d, 3 + 3 * d),
  });
  const h3ToVec = M => [...M.d, ...M.x1, ...M.x2, ...M.x3];
  const h3Tr = M => qAdd(qAdd(M.d[0], M.d[1]), M.d[2]);
  const h3Dot = (A, B) => {
    let s = qAdd(qAdd(qMul(A.d[0], B.d[0]), qMul(A.d[1], B.d[1])), qMul(A.d[2], B.d[2]));
    s = qAdd(s, qMul(Q2, kDot(A.x1, B.x1)));
    s = qAdd(s, qMul(Q2, kDot(A.x2, B.x2)));
    s = qAdd(s, qMul(Q2, kDot(A.x3, B.x3)));
    return s;
  };
  const h3Prod = (A, B) => {
    const d0 = qAdd(qAdd(qMul(A.d[0], B.d[0]), kDot(A.x3, B.x3)), kDot(A.x2, B.x2));
    const d1 = qAdd(qAdd(qMul(A.d[1], B.d[1]), kDot(A.x3, B.x3)), kDot(A.x1, B.x1));
    const d2 = qAdd(qAdd(qMul(A.d[2], B.d[2]), kDot(A.x1, B.x1)), kDot(A.x2, B.x2));
    const x1 = kScale(QHALF, kAdd(
      kAdd(kScale(qAdd(A.d[1], A.d[2]), B.x1), kScale(qAdd(B.d[1], B.d[2]), A.x1)),
      kAdd(kMul(kConj(A.x3), kConj(B.x2)), kMul(kConj(B.x3), kConj(A.x2))),
    ));
    const x2 = kScale(QHALF, kAdd(
      kAdd(kScale(qAdd(A.d[2], A.d[0]), B.x2), kScale(qAdd(B.d[2], B.d[0]), A.x2)),
      kAdd(kMul(kConj(A.x1), kConj(B.x3)), kMul(kConj(B.x1), kConj(A.x3))),
    ));
    const x3 = kScale(QHALF, kAdd(
      kAdd(kScale(qAdd(A.d[0], A.d[1]), B.x3), kScale(qAdd(B.d[0], B.d[1]), A.x3)),
      kAdd(kMul(kConj(A.x2), kConj(B.x1)), kMul(kConj(B.x2), kConj(A.x1))),
    ));
    return { d: [d0, d1, d2], x1, x2, x3 };
  };
  const h3Cross = (A, B) => {
    const P = h3Prod(A, B), tA = h3Tr(A), tB = h3Tr(B);
    const cI = qSub(qMul(tA, tB), h3Dot(A, B));
    return {
      d: [0, 1, 2].map(i => qAdd(qSub(qSub(qMul(Q2, P.d[i]), qMul(tA, B.d[i])), qMul(tB, A.d[i])), cI)),
      x1: kSub(kSub(kScale(Q2, P.x1), kScale(tA, B.x1)), kScale(tB, A.x1)),
      x2: kSub(kSub(kScale(Q2, P.x2), kScale(tA, B.x2)), kScale(tB, A.x2)),
      x3: kSub(kSub(kScale(Q2, P.x3), kScale(tA, B.x3)), kScale(tB, A.x3)),
    };
  };
  const h3Sharp = A => ({
    d: [
      qSub(qMul(A.d[1], A.d[2]), kNorm(A.x1)),
      qSub(qMul(A.d[2], A.d[0]), kNorm(A.x2)),
      qSub(qMul(A.d[0], A.d[1]), kNorm(A.x3)),
    ],
    x1: kSub(kMul(kConj(A.x3), kConj(A.x2)), kScale(A.d[0], A.x1)),
    x2: kSub(kMul(kConj(A.x1), kConj(A.x3)), kScale(A.d[1], A.x2)),
    x3: kSub(kMul(kConj(A.x2), kConj(A.x1)), kScale(A.d[2], A.x3)),
  });
  const h3Det = A => {
    const t1 = qMul(qMul(A.d[0], A.d[1]), A.d[2]);
    const t2 = qMul(Q2, kMul(kMul(A.x1, A.x2), A.x3)[0]);
    const t3 = qAdd(qAdd(qMul(A.d[0], kNorm(A.x1)), qMul(A.d[1], kNorm(A.x2))), qMul(A.d[2], kNorm(A.x3)));
    return qSub(qAdd(t1, t2), t3);
  };

  const EJ = Array.from({ length: dimJ }, (_, a) => {
    const v = Array(dimJ).fill(Q0);
    v[a] = Q1;
    return vecToH3(v);
  });
  const GRAM = [Q1, Q1, Q1, ...Array.from({ length: 3 * d }, (_, k) => Q(2 * nsign[k % d]))];
  const matL = H => {
    const M = matZeroQ(dimJ);
    for (let j = 0; j < dimJ; j++) {
      const col = h3ToVec(h3Prod(H, EJ[j]));
      for (let i = 0; i < dimJ; i++) M[i][j] = col[i];
    }
    return M;
  };
  const matCross = H => {
    const M = matZeroQ(dimJ);
    for (let j = 0; j < dimJ; j++) {
      const col = h3ToVec(h3Cross(H, EJ[j]));
      for (let i = 0; i < dimJ; i++) M[i][j] = col[i];
    }
    return M;
  };

  const Ls = EJ.map(matL);
  const derGens = [];
  for (let a = 0; a < dimJ; a++) {
    for (let b = a + 1; b < dimJ; b++) derGens.push(flattenQ(matCommQ(Ls[a], Ls[b])));
  }
  const derMats = rrefBasisQ(derGens).chosen.map(v => unflattenQ(v, dimJ));
  const L0Mats = [
    matL(vecToH3([Q1, QNEG1, Q0, ...Array(3 * d).fill(Q0)])),
    matL(vecToH3([Q0, Q1, QNEG1, ...Array(3 * d).fill(Q0)])),
    ...Ls.slice(3),
  ];

  const embedDer = D => {
    const M = matZeroQ(dimF);
    for (let i = 0; i < dimJ; i++) {
      for (let j = 0; j < dimJ; j++) {
        M[i][j] = D[i][j];
        M[dimJ + i][dimJ + j] = D[i][j];
      }
    }
    return M;
  };
  const embedL0 = L => {
    const M = matZeroQ(dimF);
    for (let i = 0; i < dimJ; i++) {
      for (let j = 0; j < dimJ; j++) {
        M[i][j] = L[i][j];
        M[dimJ + i][dimJ + j] = qNeg(L[i][j]);
      }
    }
    return M;
  };
  const H0 = (() => {
    const M = matZeroQ(dimF);
    for (let i = 0; i < dimJ; i++) { M[i][i] = Q1; M[dimJ + i][dimJ + i] = QNEG1; }
    M[2 * dimJ][2 * dimJ] = Q(-3);
    M[2 * dimJ + 1][2 * dimJ + 1] = Q(3);
    return M;
  })();
  const tildes = Array.from({ length: dimJ }, (_, a) => {
    const M = matZeroQ(dimF), Cm = matCross(EJ[a]);
    for (let i = 0; i < dimJ; i++) for (let j = 0; j < dimJ; j++) M[i][dimJ + j] = Cm[i][j];
    M[dimJ + a][2 * dimJ] = Q1;
    M[2 * dimJ + 1][a] = GRAM[a];
    return M;
  });
  const hats = Array.from({ length: dimJ }, (_, b) => {
    const M = matZeroQ(dimF), Cm = matCross(EJ[b]);
    M[b][2 * dimJ + 1] = Q1;
    for (let i = 0; i < dimJ; i++) for (let j = 0; j < dimJ; j++) M[dimJ + i][j] = Cm[i][j];
    M[2 * dimJ][dimJ + b] = GRAM[b];
    return M;
  });

  const OM = matZeroQ(dimF);
  for (let i = 0; i < dimJ; i++) { OM[i][dimJ + i] = GRAM[i]; OM[dimJ + i][i] = qNeg(GRAM[i]); }
  OM[2 * dimJ][2 * dimJ + 1] = Q1;
  OM[2 * dimJ + 1][2 * dimJ] = QNEG1;

  const lieBasis = [...derMats.map(embedDer), ...L0Mats.map(embedL0), H0, ...tildes, ...hats];

  // Differential dI_4|_p(dp) of I_4(X, Y, xi, eta) = 4<X#, Y#> - 4 xi det(X) - 4 eta det(Y) - (<X, Y> - xi eta)^2
  const dI4 = (p, dp, flipSign = false) => {
    const X = vecToH3(p.slice(0, dimJ)), Y = vecToH3(p.slice(dimJ, 2 * dimJ));
    const xi = p[2 * dimJ], eta = p[2 * dimJ + 1];
    const dX = vecToH3(dp.slice(0, dimJ)), dY = vecToH3(dp.slice(dimJ, 2 * dimJ));
    const dxi = dp[2 * dimJ], deta = dp[2 * dimJ + 1];
    const Xs = h3Sharp(X), Ys = h3Sharp(Y);
    const dXs = h3Cross(X, dX), dYs = h3Cross(Y, dY);
    const t1 = qMul(Q(4), qAdd(h3Dot(dXs, Ys), h3Dot(Xs, dYs)));
    const t2 = qMul(Q(4), qAdd(qMul(dxi, h3Det(X)), qMul(xi, h3Dot(Xs, dX))));
    const t3 = qMul(Q(4), qAdd(qMul(deta, h3Det(Y)), qMul(eta, h3Dot(Ys, dY))));
    const S = qSub(h3Dot(X, Y), qMul(xi, eta));
    const dS = qSub(qAdd(h3Dot(dX, Y), h3Dot(X, dY)), qAdd(qMul(dxi, eta), qMul(xi, deta)));
    const t4 = qMul(Q2, qMul(S, dS));
    const res = qSub(qSub(t1, t2), t3);
    return flipSign ? qAdd(res, t4) : qSub(res, t4);
  };

  return {
    d, dimJ, dimF, GRAM, EJ, Ls, derMats, L0Mats, H0, tildes, hats, OM, lieBasis,
    embedDer, embedL0, vecToH3, h3ToVec, h3Cross, h3Sharp, h3Det, h3Dot, dI4,
  };
}

// ============================================================================
// Theorem 1: Complexified h_3(O)_C (E_6(-78) subset E_6(C)) &
// 56-dim Freudenthal-Tits F(h_3(O)) (E_7(-25))
// ============================================================================

export function checkComplexifiedAndFreudenthalE7Boundary() {
  const details = {};

  // 0. Preflight: symInertiaQ regressions & Pistol Fano match
  const regPos = symInertiaQ([[Q2, Q0], [Q0, Q(-3)]]);
  const regHyp = symInertiaQ([[Q0, Q1], [Q1, Q0]]);
  const regSing = symInertiaQ([[Q0, Q0], [Q0, Q0]]);
  let asymThrew = false;
  try { symInertiaQ([[Q1, Q1], [Q0, Q1]]); } catch { asymThrew = true; }
  const preflightOk =
    regPos[0] === 1 && regPos[1] === 1 && regPos[2] === 0 &&
    regHyp[0] === 1 && regHyp[1] === 1 && regHyp[2] === 0 &&
    regSing[0] === 0 && regSing[1] === 0 && regSing[2] === 2 &&
    asymThrew &&
    FANO.length === 7 && FANO[0][0] === 1 && FANO[0][1] === 2 && FANO[0][2] === 3;
  details.preflightOk = preflightOk;

  // 1. Construct 56-dim F(h_3(O)) and 133-dim e_{7(-25)} over exact Q
  const E7 = buildFreudenthalSystem('O');
  const e7DimOk = E7.derMats.length === 52 && E7.L0Mats.length === 26 && E7.lieBasis.length === 133 &&
    rrefBasisQ(E7.lieBasis.map(flattenQ)).chosen.length === 133;

  // 1a. Symplectic preservation Omega * M symmetric for all 133 generators (+ broken Omega mutation)
  const checkSymp = (OM, mats) => mats.every(M => {
    const S = matMulQ(OM, M);
    for (let i = 0; i < S.length; i++) {
      for (let j = i + 1; j < S.length; j++) if (!qEq(S[i][j], S[j][i])) return false;
    }
    return true;
  });
  const sympOk = checkSymp(E7.OM, E7.lieBasis);
  const brokenOM = E7.OM.map(r => r.slice());
  brokenOM[54][55] = QNEG1; brokenOM[55][54] = Q1;
  const brokenSympRejected = !checkSymp(brokenOM, E7.lieBasis);

  // 1b. Quartic invariant dI_4|_p(M p) = 0 on all 133 generators at dense rational test points (+ mutation)
  const testPts = [
    Array.from({ length: 56 }, (_, k) => Q(((k * 7 + 3) % 5) - 2)),
    Array.from({ length: 56 }, (_, k) => Q(((k * 11 + 5) % 7) - 3, 2)),
  ];
  const matVecQ = (M, v) => M.map(row => {
    let s = Q0;
    for (let j = 0; j < v.length; j++) if (!qIsZero(row[j]) && !qIsZero(v[j])) s = qAdd(s, qMul(row[j], v[j]));
    return s;
  });
  const quarticOk = testPts.every(p => E7.lieBasis.every(M => qIsZero(E7.dI4(p, matVecQ(M, p), false))));
  const quarticMutRejected = !E7.lieBasis.every(M => qIsZero(E7.dI4(testPts[0], matVecQ(M, testPts[0]), true)));

  // 1c. Kantor-Koecher-Tits 3-grading closure of all 133 generators:
  //   g_{-1} = tilde (27), g_0 = f_4 (+) L_0 (+) R H_0 (79), g_{+1} = hat (27).
  let ttZero = true, hhZero = true;
  for (let a = 0; a < 27; a++) {
    for (let b = a + 1; b < 27; b++) {
      if (!matIsZeroQ(matCommQ(E7.tildes[a], E7.tildes[b]))) ttZero = false;
      if (!matIsZeroQ(matCommQ(E7.hats[a], E7.hats[b]))) hhZero = false;
    }
  }
  // Exact check of ALL 729 [tilde_a, hat_b] in g_0 = f_4 (+) L_0 (+) R H_0 via block structure:
  //   any M in g_0 is block-diagonal (M_XX, M_YY, -3c, +3c) with (M_XX+M_YY)/2 in f_4 and (M_XX-M_YY)/2 - c I_27 in L_0.
  const rrefF4 = rrefBasisQ(E7.derMats.map(flattenQ));
  const rrefL0 = rrefBasisQ(E7.L0Mats.map(flattenQ));
  const I27 = matIdQ(27);
  let thInG0 = true;
  for (let a = 0; a < 27 && thInG0; a++) {
    for (let b = 0; b < 27; b++) {
      const Cm = matCommQ(E7.tildes[a], E7.hats[b]);
      // Verify off-diagonal blocks vanish identically
      for (let i = 0; i < 27 && thInG0; i++) {
        for (let j = 0; j < 27; j++) {
          if (!qIsZero(Cm[i][27 + j]) || !qIsZero(Cm[27 + i][j])) { thInG0 = false; break; }
        }
        if (!qIsZero(Cm[i][54]) || !qIsZero(Cm[i][55]) || !qIsZero(Cm[27 + i][54]) || !qIsZero(Cm[27 + i][55]) ||
            !qIsZero(Cm[54][i]) || !qIsZero(Cm[55][i]) || !qIsZero(Cm[54][27 + i]) || !qIsZero(Cm[55][27 + i])) {
          thInG0 = false; break;
        }
      }
      if (!thInG0 || !qIsZero(Cm[54][55]) || !qIsZero(Cm[55][54]) || !qEq(Cm[54][54], qNeg(Cm[55][55]))) {
        thInG0 = false; break;
      }
      const cScal = qDiv(Cm[55][55], Q(3));
      const Dblk = matZeroQ(27), Lblk = matZeroQ(27);
      for (let i = 0; i < 27; i++) {
        for (let j = 0; j < 27; j++) {
          Dblk[i][j] = qMul(QHALF, qAdd(Cm[i][j], Cm[27 + i][27 + j]));
          Lblk[i][j] = qSub(qMul(QHALF, qSub(Cm[i][j], Cm[27 + i][27 + j])), qMul(cScal, I27[i][j]));
        }
      }
      if (!inSpanQ(rrefF4, flattenQ(Dblk)) || !inSpanQ(rrefL0, flattenQ(Lblk))) { thInG0 = false; break; }
    }
  }
  // Exact structural check that [g_0, tilde_a] = tilde_v (determined by col 54) and [g_0, hat_b] = hat_w (col 55)
  const checkIsTilde = M => {
    const coeffs = Array.from({ length: 27 }, (_, a) => M[27 + a][54]);
    const recon = matZeroQ(56);
    for (let a = 0; a < 27; a++) {
      if (qIsZero(coeffs[a])) continue;
      const Ta = E7.tildes[a];
      for (let i = 0; i < 56; i++) for (let j = 0; j < 56; j++) if (!qIsZero(Ta[i][j])) recon[i][j] = qAdd(recon[i][j], qMul(coeffs[a], Ta[i][j]));
    }
    return matIsZeroQ(matSubQ(M, recon));
  };
  const checkIsHat = M => {
    const coeffs = Array.from({ length: 27 }, (_, b) => M[b][55]);
    const recon = matZeroQ(56);
    for (let b = 0; b < 27; b++) {
      if (qIsZero(coeffs[b])) continue;
      const Hb = E7.hats[b];
      for (let i = 0; i < 56; i++) for (let j = 0; j < 56; j++) if (!qIsZero(Hb[i][j])) recon[i][j] = qAdd(recon[i][j], qMul(coeffs[b], Hb[i][j]));
    }
    return matIsZeroQ(matSubQ(M, recon));
  };
  // Check ALL 79 g_0 generators on a spanning set (e_1, e_2, e_3, E23(1), E23(e1), E31(e2), E12(e4)) + spot-check all 27 on sample g_0
  const sampleIdx = [0, 1, 2, 3, 4, 13, 23];
  let g0TildeOk = true, g0HatOk = true;
  for (let g = 0; g < 79 && g0TildeOk && g0HatOk; g++) {
    for (const a of sampleIdx) {
      if (!checkIsTilde(matCommQ(E7.lieBasis[g], E7.tildes[a]))) g0TildeOk = false;
      if (!checkIsHat(matCommQ(E7.lieBasis[g], E7.hats[a]))) g0HatOk = false;
    }
  }
  const g0Sample = [0, 10, 51, 52, 55, 78];
  for (const g of g0Sample) {
    for (let a = 0; a < 27; a++) {
      if (!checkIsTilde(matCommQ(E7.lieBasis[g], E7.tildes[a]))) g0TildeOk = false;
      if (!checkIsHat(matCommQ(E7.lieBasis[g], E7.hats[a]))) g0HatOk = false;
    }
  }
  const kktClosureOk = ttZero && hhZero && thInG0 && g0TildeOk && g0HatOk;

  // 1d. Trace-form Sylvester inertia of e_{7(-25)} = (54, 79, 0) & maximal compact k_79 = e_{6(-78)} (+) u(1)
  const e7Inertia = symInertiaQ(traceGramQ(E7.lieBasis));
  const k79 = [...E7.lieBasis.slice(0, 52), ...Array.from({ length: 27 }, (_, a) => matSubQ(E7.tildes[a], E7.hats[a]))];
  const k79Inertia = symInertiaQ(traceGramQ(k79));
  const k79Center = centralizerInQ(k79, k79);
  const Z0 = matSubQ(matAddQ(matAddQ(E7.tildes[0], E7.tildes[1]), E7.tildes[2]),
                     matAddQ(matAddQ(E7.hats[0], E7.hats[1]), E7.hats[2]));
  const Z0Central = k79.every(M => matIsZeroQ(matCommQ(Z0, M)));
  const Z0sq = matMulQ(Z0, Z0);
  const I56 = matIdQ(56);
  const Z0sqP1 = matAddQ(Z0sq, I56);
  const Z0sqP9 = matAddQ(Z0sq, matScaleQ(Q(9), I56));
  const Z0MinPolyOk = matIsZeroQ(matMulQ(Z0sqP1, Z0sqP9)) &&
    (56 - rrefBasisQ(Z0sqP1).chosen.length === 54) &&
    (56 - rrefBasisQ(Z0sqP9).chosen.length === 2);
  const e7RealFormOk =
    e7Inertia[0] === 54 && e7Inertia[1] === 79 && e7Inertia[2] === 0 &&
    k79Inertia[0] === 0 && k79Inertia[1] === 79 && k79Inertia[2] === 0 &&
    k79Center.length === 1 && Z0Central && Z0MinPolyOk;

  details.e7Construction = {
    e7DimOk, sympOk, brokenSympRejected, quarticOk, quarticMutRejected,
    kktClosureOk, e7Inertia, k79Inertia, Z0MinPolyOk,
  };

  // ==========================================================================
  // 2. PART A: Reading 1 COMPLETELY LIFTED on h_3(O)_C via compact e_{6(-78)}
  // ==========================================================================

  // Canonical color su(3)_c = Stab_{f_4}(h_3(C_{e_1})) (dim 8) & so(9)_1 = Stab_{f_4}(e_1) (dim 36)
  const su3c_27 = nullspaceColsQ(E7.derMats, [0, 1, 2, 3, 4, 11, 12, 19, 20]);
  const so9_1_27 = nullspaceColsQ(E7.derMats, [0]);
  // 9-dim traceless h_2(O)_0 inside V_0(e_1) = span{e_2 - e_3, E23(e_0..e_7)}
  const h2O0_L = [E7.L0Mats[1], ...E7.Ls.slice(3, 11)];

  // Compact e_{6(-78)} = f_4 (+) i L_0 (dim 78) and compact so(10)_1 = so(9)_1 (+) i L_{h_2(O)_0} (dim 45) on C^27
  const e6CompactC = [...E7.derMats.map(realToCMat), ...E7.L0Mats.map(imagToCMat)];
  const so10CompactC = [...so9_1_27.map(realToCMat), ...h2O0_L.map(imagToCMat)];
  const su3cC = su3c_27.map(realToCMat);
  const so10Inertia = symInertiaQ(cTraceGramRealQ(so10CompactC));

  // Exact centralizers inside compact so(10)_1 and e_{6(-78)}
  const centSu3_so10 = centralizerRealOfCMats(so10CompactC, su3cC); // su(2)_L (+) su(2)_R (+) u(1)_{B-L}, dim 7
  const centSu3_so10Inertia = symInertiaQ(cTraceGramRealQ(centSu3_so10));
  const centSu3_e6c = centralizerRealOfCMats(e6CompactC, su3cC); // su(3)_L (+) su(3)_R, dim 16
  const centSu3_e6cInertia = symInertiaQ(cTraceGramRealQ(centSu3_e6c));

  // Exact Wick rotation of W-0044's 4D Lorentz so(3,1)_1 = su(2)_ew (+) B_{3,1} into su(2)_L (+) su(2)_R:
  //   Rx = -[L_{E23(e1)}, L_{e2-e3}], Ry = -[L_{e2-e3}, L_{E23(1)}], Rz = -[L_{E23(1)}, L_{E23(e1)}]
  //   Kx = L_{E23(1)}, Ky = L_{E23(e1)}, Kz = L_{e2-e3}
  const Rx = matScaleQ(QNEG1, matCommQ(E7.Ls[4], E7.L0Mats[1]));
  const Ry = matScaleQ(QNEG1, matCommQ(E7.L0Mats[1], E7.Ls[3]));
  const Rz = matScaleQ(QNEG1, matCommQ(E7.Ls[3], E7.Ls[4]));
  const Kx = E7.Ls[3], Ky = E7.Ls[4], Kz = E7.L0Mats[1];
  const Rvec = [Rx, Ry, Rz], Kvec = [Kx, Ky, Kz];
  const L_su2 = [0, 1, 2].map(a => cMatScale(C(QHALF, Q0), cMatAdd(realToCMat(Rvec[a]), imagToCMat(Kvec[a]))));
  const R_su2 = [0, 1, 2].map(a => cMatScale(C(QHALF, Q0), cMatSub(realToCMat(Rvec[a]), imagToCMat(Kvec[a]))));

  const lrBracketOk =
    cMatIsZero(cMatSub(cMatComm(L_su2[0], L_su2[1]), L_su2[2])) &&
    cMatIsZero(cMatSub(cMatComm(L_su2[1], L_su2[2]), L_su2[0])) &&
    cMatIsZero(cMatSub(cMatComm(L_su2[2], L_su2[0]), L_su2[1])) &&
    cMatIsZero(cMatSub(cMatComm(R_su2[0], R_su2[1]), R_su2[2])) &&
    cMatIsZero(cMatSub(cMatComm(R_su2[1], R_su2[2]), R_su2[0])) &&
    cMatIsZero(cMatSub(cMatComm(R_su2[2], R_su2[0]), R_su2[1])) &&
    L_su2.every(A => R_su2.every(B => cMatIsZero(cMatComm(A, B)))) &&
    L_su2.every(A => su3cC.every(B => cMatIsZero(cMatComm(A, B)))) &&
    R_su2.every(A => su3cC.every(B => cMatIsZero(cMatComm(A, B))));

  // Exact Cartan generators of su(3)_c (+) su(2)_L (+) su(2)_R (+) u(1)_{B-L}:
  //   Center of centSu3_so10 is 1-dim u(1)_{B-L}; calibrate on F31(e_0) to B-L = +1 (for nu_R^c / e_R^c)
  //   and flip T_{3R} sign (equivalently conjugate R_su2 -> -R_su2^* via outer automorphism of su(2)_R)
  //   so Y = T_{3R} + (1/2)(B-L) matches textbook left-handed Weyl SM hypercharges!
  const u1BL_list = centralizerRealOfCMats(centSu3_so10, centSu3_so10);
  // Real Cartan of su(3)_c fixing e_1: find 2-dim Cartan inside su(3)_c commuting with H1_c (blocks (2,3),(4,5),(6,7))
  // Construct H1_c, H2_c explicitly from su(3)_c by solving for the 2-dim subspace preserving (e_2,e_3), (e_4,e_5), (e_6,e_7)!
  const su3cCartan = (() => {
    // An element D in su(3)_c is diagonal on C^3 = (e2+i e3, e4+i e5, e6-i e7) iff D maps each pair into itself on x1 (indices 5..10)
    const rows = [], pivots = [];
    const n = su3c_27.length;
    const pairs = [[5, 6], [7, 8], [9, 10]];
    const addRow = row => {
      const v = row.slice();
      for (let r = 0; r < rows.length; r++) {
        const p = pivots[r], f = v[p];
        if (!qIsZero(f)) { const rr = rows[r]; for (let j = p; j < n; j++) v[j] = qSub(v[j], qMul(f, rr[j])); }
      }
      let p = -1; for (let j = 0; j < n; j++) if (!qIsZero(v[j])) { p = j; break; }
      if (p !== -1) { const inv = qDiv(Q1, v[p]); for (let j = p; j < n; j++) v[j] = qMul(v[j], inv); rows.push(v); pivots.push(p); }
    };
    for (let p1 = 0; p1 < 3; p1++) {
      for (let p2 = 0; p2 < 3; p2++) {
        if (p1 === p2) continue;
        for (const r of pairs[p1]) for (const c of pairs[p2]) {
          if (su3c_27.some(M => !qIsZero(M[r][c]))) addRow(su3c_27.map(M => M[r][c]));
        }
      }
    }
    for (let r = rows.length - 1; r >= 0; r--) {
      const p = pivots[r];
      for (let r2 = 0; r2 < r; r2++) {
        const f = rows[r2][p];
        if (!qIsZero(f)) for (let j = p; j < n; j++) rows[r2][j] = qSub(rows[r2][j], qMul(f, rows[r][j]));
      }
    }
    const pivSet = new Set(pivots), out = [];
    for (let f = 0; f < n; f++) {
      if (pivSet.has(f)) continue;
      const v = Array(n).fill(Q0); v[f] = Q1;
      for (let r = 0; r < rows.length; r++) v[pivots[r]] = qNeg(rows[r][f]);
      const M = matZeroQ(27);
      for (let b = 0; b < n; b++) if (!qIsZero(v[b])) {
        for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) if (!qIsZero(su3c_27[b][i][j])) M[i][j] = qAdd(M[i][j], qMul(v[b], su3c_27[b][i][j]));
      }
      out.push(M);
    }
    return out;
  })();

  // Normalize C1_op, C2_op (Hermitian i * H_c) so weights on q1=(e2-i e3), q2=(e4-i e5), q3=(e6+i e7) are (1,0), (-1,1), (0,-1)
  const hA = su3cCartan[0], hB = su3cCartan[1];
  // On (e2,e3) -> (5,6): M[6][5] = a1; on (e4,e5) -> (7,8): M[8][7] = a2; on (e6,e7) -> (9,10): M[10][9] = a3
  // Solve linear combinations for (1, -1, 0) and (0, 1, -1) on (M[6][5], M[8][7], -M[10][9]) (note e1*e7=e6 => e6+i e7 has opposite sign)
  const det2 = qSub(qMul(hA[6][5], hB[8][7]), qMul(hA[8][7], hB[6][5]));
  const solveColorH = (t1, t2) => {
    const cA = qDiv(qSub(qMul(t1, hB[8][7]), qMul(t2, hB[6][5])), det2);
    const cB = qDiv(qSub(qMul(hA[6][5], t2), qMul(hA[8][7], t1)), det2);
    return matAddQ(matScaleQ(cA, hA), matScaleQ(cB, hB));
  };
  // Conjugate sign so Q_L (on F31, F12) carries color 3 = {(1,0), (-1,1), (0,-1)} and u_R^c, d_R^c carry 3bar
  const C1_op = imagToCMat(solveColorH(QNEG1, Q1));   // i * H_1
  const C2_op = imagToCMat(solveColorH(Q0, QNEG1));   // i * H_2
  const T3L_op = cMatScale(CI, L_su2[2]);             // i * L_z
  const T3R_op = cMatScale(cNeg(CI), R_su2[2]);       // -i * R'_z (textbook LH Weyl convention)
  // Normalize U_{B-L} uniquely from u1BL_list[0] on lepton F31(e_0 - i e_1) so its B-L eigenvalue is -1 (L_L doublet)!
  const U_raw = u1BL_list[0];
  const makeVec27 = pairs => {
    const v = Array(27).fill(C0);
    for (const [idx, val] of pairs) v[idx] = val;
    return v;
  };
  const vLL_test = makeVec27([[11, C1], [12, cNeg(CI)]]); // F31(1 - i e1)
  const Uv = cMatVec(U_raw, vLL_test);
  const lamRaw = cDiv(Uv[11], vLL_test[11]); // pure imaginary
  const BL_op = cMatScale(cDiv(C(QNEG1, Q0), lamRaw), U_raw); // exact Hermitian B-L operator!
  const Y_op = cMatAdd(T3R_op, cMatScale(C(QHALF, Q0), BL_op)); // Y = T_{3R} + (1/2)(B - L)

  // All 16 exact simultaneous eigenvectors spanning V_{1/2}(e_1)_C (indices 11..26):
  const basis16 = [
    // Q_L: 6 states (color 3, T3L = +-1/2, T3R = 0, B-L = +1/3, Y = +1/6)
    { label: 'Q_L(r,u)', v: makeVec27([[13, C1], [14, cNeg(CI)]]) },
    { label: 'Q_L(g,u)', v: makeVec27([[15, C1], [16, cNeg(CI)]]) },
    { label: 'Q_L(b,u)', v: makeVec27([[17, C1], [18, CI]]) },
    { label: 'Q_L(r,d)', v: makeVec27([[21, C1], [22, cNeg(CI)]]) },
    { label: 'Q_L(g,d)', v: makeVec27([[23, C1], [24, cNeg(CI)]]) },
    { label: 'Q_L(b,d)', v: makeVec27([[25, C1], [26, CI]]) },
    // L_L: 2 states (color 1, T3L = +-1/2, T3R = 0, B-L = -1, Y = -1/2)
    { label: 'L_L(nu)', v: makeVec27([[11, C1], [12, cNeg(CI)]]) },
    { label: 'L_L(e)',  v: makeVec27([[19, C1], [20, CI]]) },
    // u_R^c: 3 states (color 3bar, T3L = 0, T3R = -1/2, B-L = -1/3, Y = -2/3)
    { label: 'u_R^c(r)', v: makeVec27([[21, C1], [22, CI]]) },
    { label: 'u_R^c(g)', v: makeVec27([[23, C1], [24, CI]]) },
    { label: 'u_R^c(b)', v: makeVec27([[25, C1], [26, cNeg(CI)]]) },
    // d_R^c: 3 states (color 3bar, T3L = 0, T3R = +1/2, B-L = -1/3, Y = +1/3)
    { label: 'd_R^c(r)', v: makeVec27([[13, C1], [14, CI]]) },
    { label: 'd_R^c(g)', v: makeVec27([[15, C1], [16, CI]]) },
    { label: 'd_R^c(b)', v: makeVec27([[17, C1], [18, cNeg(CI)]]) },
    // nu_R^c & e_R^c: 2 states (color 1, T3L = 0, T3R = +-1/2, B-L = +1, Y = 0, +1)
    { label: 'nu_R^c', v: makeVec27([[19, C1], [20, cNeg(CI)]]) },
    { label: 'e_R^c',  v: makeVec27([[11, C1], [12, CI]]) },
  ];

  const getEigQ = (M, v) => {
    const w = cMatVec(M, v);
    let lam = null;
    for (let i = 0; i < v.length; i++) {
      if (!cIsZero(v[i])) {
        const r = cDiv(w[i], v[i]);
        if (lam === null) lam = r;
        else if (!cEq(lam, r)) return null;
      } else if (!cIsZero(w[i])) return null;
    }
    return lam && qIsZero(lam.im) ? lam.re : null;
  };

  const smStates = basis16.map(s => ({
    label: s.label,
    c1: getEigQ(C1_op, s.v),
    c2: getEigQ(C2_op, s.v),
    t3L: getEigQ(T3L_op, s.v),
    t3R: getEigQ(T3R_op, s.v),
    bl: getEigQ(BL_op, s.v),
    y: getEigQ(Y_op, s.v),
  }));
  const all16EigenOk = cRankQ(basis16.map(s => s.v)) === 16 &&
    smStates.every(s => s.c1 !== null && s.c2 !== null && s.t3L !== null && s.t3R !== null && s.bl !== null && s.y !== null);

  // Verify exact multiplet counts, SM hypercharges, anomaly cancellation sums, and Z_6 quotient!
  const countMatch = (pred) => smStates.filter(pred).length;
  const q16CountsOk =
    countMatch(s => qEq(s.y, Q(1, 6)) && qEq(s.bl, Q(1, 3)) && !qIsZero(s.t3L) && qIsZero(s.t3R)) === 6 &&
    countMatch(s => qEq(s.y, Q(-1, 2)) && qEq(s.bl, QNEG1) && !qIsZero(s.t3L) && qIsZero(s.t3R)) === 2 &&
    countMatch(s => qEq(s.y, Q(-2, 3)) && qEq(s.bl, Q(-1, 3)) && qIsZero(s.t3L) && qEq(s.t3R, Q(-1, 2))) === 3 &&
    countMatch(s => qEq(s.y, Q(1, 3)) && qEq(s.bl, Q(-1, 3)) && qIsZero(s.t3L) && qEq(s.t3R, Q(1, 2))) === 3 &&
    countMatch(s => qEq(s.y, Q0) && qEq(s.bl, Q1) && qIsZero(s.t3L) && qEq(s.t3R, Q(-1, 2))) === 1 &&
    countMatch(s => qEq(s.y, Q1) && qEq(s.bl, Q1) && qIsZero(s.t3L) && qEq(s.t3R, Q(1, 2))) === 1;

  // Anomaly cancellation directly from computed hypercharges: Tr(Y)=0, Tr(Y^3)=0, Tr_{SU(2)_L}(Y)=0, Tr_{SU(3)_c}(Y)=0
  const sumY = smStates.reduce((acc, s) => qAdd(acc, s.y), Q0);
  const sumY3 = smStates.reduce((acc, s) => qAdd(acc, qMul(s.y, qMul(s.y, s.y))), Q0);
  const sumY_L = smStates.filter(s => !qIsZero(s.t3L)).reduce((acc, s) => qAdd(acc, s.y), Q0);
  const sumY_c = smStates.filter(s => !qIsZero(s.c1) || !qIsZero(s.c2)).reduce((acc, s) => qAdd(acc, s.y), Q0);
  // Z_6 center condition: (c1 + 2 c2)/3 + T3L + Y in Z (note: on 3, c1+2c2 = 1 mod 3; on 3bar, -1 mod 3; on 1, 0)
  const z6Ok = smStates.every(s => {
    const triality = qDiv(qAdd(s.c1, qMul(Q2, s.c2)), Q(3));
    const phase = qAdd(qAdd(triality, s.t3L), s.y);
    return phase.d === 1n;
  });
  const smAnomaliesOk = qIsZero(sumY) && qIsZero(sumY3) && qIsZero(sumY_L) && qIsZero(sumY_c) && z6Ok;

  // Exact e_6(C) Lorentz-vs-weak trade-off:
  //   (i) Diagonal so(3,1)_1 = span{R_a, K_a} in e_6(C):
  //       dim_C Cent_{e_6(C)}(so(3,1)_1) = 16 (sl(4,C) (+) C),
  //       dim_C Cent_{e_6(C)}(so(3,1)_1 (+) su(3)_c) = 2 (abelian C^2, ZERO su(2)_L!).
  const e6BasisC = [...E7.derMats.map(realToCMat), ...E7.L0Mats.map(realToCMat)]; // C-basis of e_6(C), dim_C = 78
  const so31_diagC = [...Rvec.map(realToCMat), ...Kvec.map(realToCMat)];
  const dimC_centSo31 = complexCentralizerDim(e6BasisC, so31_diagC);
  const dimC_centSo31Su3c = complexCentralizerDim(e6BasisC, [...so31_diagC, ...su3cC]);

  //   (ii) Chiral Lorentz sl(2,C)_R = su(2)_R (+) i su(2)_R:
  //        commutes with su(3)_c (+) su(2)_L (+) u(1)_{B-L},
  //        BUT its rotational Casimir C_2(su(2)_R) = sum (R'_a)^2 vanishes identically on ALL 8 SU(2)_L-doublets!
  const C2_R = cMatAdd(cMatAdd(cMatMul(R_su2[0], R_su2[0]), cMatMul(R_su2[1], R_su2[1])), cMatMul(R_su2[2], R_su2[2]));
  const chiralDoubletsScalarOk = basis16.slice(0, 8).every(s => qIsZero(getEigQ(C2_R, s.v))) &&
    basis16.slice(8, 16).every(s => qEq(getEigQ(C2_R, s.v), Q(-3, 4)));

  const reading1LiftOk =
    su3c_27.length === 8 && so9_1_27.length === 36 &&
    so10Inertia[0] === 0 && so10Inertia[1] === 45 && so10Inertia[2] === 0 &&
    centSu3_so10.length === 7 && centSu3_so10Inertia[0] === 0 && centSu3_so10Inertia[1] === 7 &&
    centSu3_e6c.length === 16 && centSu3_e6cInertia[0] === 0 && centSu3_e6cInertia[1] === 16 &&
    lrBracketOk && u1BL_list.length === 1 && all16EigenOk && q16CountsOk && smAnomaliesOk &&
    dimC_centSo31 === 16 && dimC_centSo31Su3c === 2 && chiralDoubletsScalarOk;

  details.reading1Lift = {
    so10Inertia,
    centSu3_so10Dim: centSu3_so10.length,
    centSu3_e6cDim: centSu3_e6c.length,
    all16EigenOk, q16CountsOk, smAnomaliesOk,
    dimC_centSo31, dimC_centSo31Su3c, chiralDoubletsScalarOk,
  };

  // ==========================================================================
  // 3. PART B: Reading 2 EXHAUSTIVE NO-GO inside real e_{7(-25)} on 56-dim F(h_3(O))
  // ==========================================================================

  const su3c_56 = su3c_27.map(E7.embedDer);
  const su3ew_27 = centralizerInQ(E7.derMats, su3c_27);
  const su3ew_56 = su3ew_27.map(E7.embedDer);
  const so31_spin_56 = [...Rvec.map(E7.embedDer), ...Kvec.map(E7.embedL0)];

  // 3a. Exact rational centralizers inside 133-dim e_{7(-25)}
  const centSu3c_e7 = centralizerInQ(E7.lieBasis, su3c_56); // su(3,3), dim 35, (18, 17, 0)
  const centSu3c_e7Inertia = symInertiaQ(traceGramQ(centSu3c_e7));
  const centSu3c_e7Center = centralizerInQ(centSu3c_e7, centSu3c_e7);
  const k17 = centralizerInQ(k79, su3c_56); // su(3)_L (+) su(3)_R (+) u(1), dim 17, (0, 17, 0)
  const k17Inertia = symInertiaQ(traceGramQ(k17));

  const centSu3ew_e7 = centralizerInQ(E7.lieBasis, su3ew_56); // su(3)_c (+) sl(2,R), dim 11, (2, 9, 0)
  const centSu3ew_e7Inertia = symInertiaQ(traceGramQ(centSu3ew_e7));

  const centSo31_e7 = centralizerInQ(E7.lieBasis, so31_spin_56); // so(7,1) (+) sl(2,R), dim 31, (9, 22, 0)
  const centSo31_e7Inertia = symInertiaQ(traceGramQ(centSo31_e7));
  const centSo31_e7Center = centralizerInQ(centSo31_e7, centSo31_e7);

  // Explicit 3-dim ideal sl(2, R) = span{tilde(e_1), hat(e_1), [tilde(e_1), hat(e_1)]} inside Cent(so(3,1)_1)
  const sl2R_ideal = [E7.tildes[0], E7.hats[0], matCommQ(E7.tildes[0], E7.hats[0])];
  const sl2R_inertia = symInertiaQ(traceGramQ(sl2R_ideal));
  const rrefSl2 = rrefBasisQ(sl2R_ideal.map(flattenQ));
  const sl2R_isIdeal = sl2R_ideal.every(X => centSo31_e7.every(Y => inSpanQ(rrefSl2, flattenQ(matCommQ(X, Y)))));
  const so71_56 = centralizerInQ(centSo31_e7, sl2R_ideal); // dim 28, (7, 21, 0)
  const so71_inertia = symInertiaQ(traceGramQ(so71_56));

  // Joint centralizer Cent_{e_{7(-25)}}(so(3,1)_1 (+) su(3)_c) = sl(2,R) (+) so(1,1) (+) u(1)_Y (dim 5, (3, 2, 0))
  const centSpinAndColor = centralizerInQ(centSu3c_e7, so31_spin_56);
  const centSpinAndColorInertia = symInertiaQ(traceGramQ(centSpinAndColor));
  const centSpinAndColorCenter = centralizerInQ(centSpinAndColor, centSpinAndColor);
  const centSpinAndColorCompact = centralizerInQ(k17, so31_spin_56); // dim 2, abelian u(1)^2!
  const centSpinAndColorCompactAbelian = centSpinAndColorCompact.every(A =>
    centSpinAndColorCompact.every(B => matIsZeroQ(matCommQ(A, B))),
  );

  // 3b. Casimir spectrum of spinorial so(3,1)_1 on ALL 56 dimensions:
  //     C2_spin * (C2_spin + 3/4 I) * (C2_spin + 2 I) = 0 -> j=0: 18, j=1/2: 32, j=1: 6.
  const Jspin = Rvec.map(E7.embedDer);
  const C2_spin = matAddQ(matAddQ(matMulQ(Jspin[0], Jspin[0]), matMulQ(Jspin[1], Jspin[1])), matMulQ(Jspin[2], Jspin[2]));
  const C2s_p34 = matAddQ(C2_spin, matScaleQ(Q(3, 4), I56));
  const C2s_p2 = matAddQ(C2_spin, matScaleQ(Q2, I56));
  const spinCasimirOk =
    matIsZeroQ(matMulQ(matMulQ(C2_spin, C2s_p34), C2s_p2)) &&
    (56 - rrefBasisQ(C2_spin).chosen.length === 18) &&
    (56 - rrefBasisQ(C2s_p34).chosen.length === 32) &&
    (56 - rrefBasisQ(C2s_p2).chosen.length === 6);

  // 3c. Explicit construction of the UNIQUE compact-su(2)-admitting Lorentz branch inside su(3,3):
  //     vector embedding so(3,1)_vec subset su(3,1) subset su(3,3) = Cent_{e_{7(-25)}}(su(3)_c).
  //     Split compact so(3)_L (+) so(3)_R via S_k = 4 [L_i, L_j] and Ta_k = tilde(a_k) - hat(a_k):
  const T56 = idx => matSubQ(E7.tildes[idx], E7.hats[idx]);
  const S1 = matScaleQ(Q(4), E7.embedDer(matCommQ(E7.Ls[11], E7.Ls[19])));
  const S2 = matScaleQ(Q(4), E7.embedDer(matCommQ(E7.Ls[19], E7.Ls[3])));
  const S3 = matScaleQ(Q(4), E7.embedDer(matCommQ(E7.Ls[3], E7.Ls[11])));
  const Ta = [T56(4), T56(12), T56(20)];
  const Rp = [matScaleQ(QHALF, matAddQ(S1, Ta[0])), matScaleQ(QHALF, matAddQ(S2, Ta[1])), matScaleQ(QHALF, matAddQ(S3, Ta[2]))];
  const Rm = [matScaleQ(QHALF, matSubQ(S1, Ta[0])), matScaleQ(QHALF, matSubQ(S2, Ta[1])), matScaleQ(QHALF, matSubQ(S3, Ta[2]))];
  const centRp_k17 = centralizerInQ(k17, Rp); // su(3)_R (+) u(1), dim 9
  const su3R_gens = [];
  for (let i = 0; i < centRp_k17.length; i++) {
    for (let j = i + 1; j < centRp_k17.length; j++) su3R_gens.push(flattenQ(matCommQ(centRp_k17[i], centRp_k17[j])));
  }
  const su3R = rrefBasisQ(su3R_gens).chosen.map(v => unflattenQ(v, 56));
  const cartanR = centralizerInQ(su3R, [Rm[2]]);
  const t0 = traceGramQ([Rm[2], cartanR[0]])[0][1];
  const t1 = traceGramQ([Rm[2], cartanR[1]])[0][1];
  const H_perp = qIsZero(t0) ? cartanR[0] : (qIsZero(t1) ? cartanR[1] : matSubQ(matScaleQ(t1, cartanR[0]), matScaleQ(t0, cartanR[1])));
  const u2R = centralizerInQ(su3R, [H_perp]); // dim 4, compact (0, 4)
  const su2R_gens = [];
  for (let i = 0; i < u2R.length; i++) {
    for (let j = i + 1; j < u2R.length; j++) su2R_gens.push(flattenQ(matCommQ(u2R[i], u2R[j])));
  }
  const su2R = rrefBasisQ(su2R_gens).chosen.map(v => unflattenQ(v, 56)); // dim 3, compact (0, 3)

  // Cent_{su(3,3)}(su(2)_R) = su(3,1) (+) u(1) (dim 16, inertia (6, 10, 0))
  const su31_u1 = centralizerInQ(centSu3c_e7, su2R);
  const su31_u1Inertia = symInertiaQ(traceGramQ(su31_u1));
  const G56 = [...E7.GRAM, ...E7.GRAM, Q1, Q1];
  const cartanInv56 = M => {
    const R = matZeroQ(56);
    for (let i = 0; i < 56; i++) {
      for (let j = 0; j < 56; j++) if (!qIsZero(M[j][i])) R[i][j] = qNeg(qDiv(qMul(G56[j], M[j][i]), G56[i]));
    }
    return R;
  };
  const p_su31 = rrefBasisQ(su31_u1.map(M => flattenQ(matScaleQ(QHALF, matSubQ(M, cartanInv56(M)))))).chosen.map(v => unflattenQ(v, 56));
  const kerRp3 = centralizerInQ(p_su31, [Rp[2]]);
  const bz = kerRp3[0];
  const bx = matCommQ(Rp[1], bz);
  const by = matCommQ(Rp[2], bx);
  const so31_vec = [...Rp, bx, by, bz];
  const so31_vecInertia = symInertiaQ(traceGramQ(so31_vec));
  const rrefVec6 = rrefBasisQ(so31_vec.map(flattenQ));
  let vecClosed = rrefVec6.chosen.length === 6;
  for (let i = 0; i < 6 && vecClosed; i++) {
    for (let j = i + 1; j < 6; j++) {
      if (!inSpanQ(rrefVec6, flattenQ(matCommQ(so31_vec[i], so31_vec[j])))) { vecClosed = false; break; }
    }
  }
  const centVecAndColor = centralizerInQ(centSu3c_e7, so31_vec); // compact su(2)_R (+) u(1), dim 4, (0, 4, 0)
  const centVecAndColorInertia = symInertiaQ(traceGramQ(centVecAndColor));
  const centVecFull = centralizerInQ(E7.lieBasis, so31_vec); // su(3,1) (+) su(2), dim 18, (6, 12, 0)
  const centVecFullInertia = symInertiaQ(traceGramQ(centVecFull));

  // Casimir spectrum of vectorial so(3,1)_vec on ALL 56 dimensions:
  //   C2_vec * (C2_vec + 2 I_56) = 0 -> l=0: 20, l=1: 36, ZERO j=1/2 spinors!
  const C2_vec = matAddQ(matAddQ(matMulQ(Rp[0], Rp[0]), matMulQ(Rp[1], Rp[1])), matMulQ(Rp[2], Rp[2]));
  const C2v_p2 = matAddQ(C2_vec, matScaleQ(Q2, I56));
  const vecCasimirOk =
    matIsZeroQ(matMulQ(C2_vec, C2v_p2)) &&
    (56 - rrefBasisQ(C2_vec).chosen.length === 20) &&
    (56 - rrefBasisQ(C2v_p2).chosen.length === 36);

  const reading2NoGoOk =
    centSu3c_e7.length === 35 && centSu3c_e7Inertia[0] === 18 && centSu3c_e7Inertia[1] === 17 && centSu3c_e7Center.length === 0 &&
    k17.length === 17 && k17Inertia[0] === 0 && k17Inertia[1] === 17 &&
    centSu3ew_e7.length === 11 && centSu3ew_e7Inertia[0] === 2 && centSu3ew_e7Inertia[1] === 9 &&
    centSo31_e7.length === 31 && centSo31_e7Inertia[0] === 9 && centSo31_e7Inertia[1] === 22 && centSo31_e7Center.length === 0 &&
    sl2R_inertia[0] === 2 && sl2R_inertia[1] === 1 && sl2R_isIdeal &&
    so71_56.length === 28 && so71_inertia[0] === 7 && so71_inertia[1] === 21 &&
    centSpinAndColor.length === 5 && centSpinAndColorInertia[0] === 3 && centSpinAndColorInertia[1] === 2 &&
    centSpinAndColorCenter.length === 2 && centSpinAndColorCompact.length === 2 && centSpinAndColorCompactAbelian &&
    spinCasimirOk &&
    su3R.length === 8 && su2R.length === 3 &&
    su31_u1.length === 16 && su31_u1Inertia[0] === 6 && su31_u1Inertia[1] === 10 &&
    vecClosed && so31_vecInertia[0] === 3 && so31_vecInertia[1] === 3 &&
    centVecAndColor.length === 4 && centVecAndColorInertia[0] === 0 && centVecAndColorInertia[1] === 4 &&
    centVecFull.length === 18 && centVecFullInertia[0] === 6 && centVecFullInertia[1] === 12 &&
    vecCasimirOk;

  details.reading2NoGo = {
    centSu3c_e7Inertia, k17Inertia, centSu3ew_e7Inertia, centSo31_e7Inertia,
    sl2R_inertia, so71_inertia, centSpinAndColorInertia,
    centSpinAndColorCompactDim: centSpinAndColorCompact.length,
    spinCasimirOk,
    so31_vecInertia, centVecAndColorInertia, centVecFullInertia, vecCasimirOk,
  };

  // ==========================================================================
  // 4. Standing False Controls (FC1 split e_{7(7)}, FC2 reduced R, C, H tower)
  // ==========================================================================

  // FC1: Split e_{7(7)} on F(h_3(O_s)) (dim 56)
  const E7s = buildFreudenthalSystem('Os');
  const e7sInertia = symInertiaQ(traceGramQ(E7s.lieBasis));
  const f4sInertia = symInertiaQ(traceGramQ(E7s.derMats));
  const e7sSympOk = checkSymp(E7s.OM, E7s.lieBasis);
  const splitColor = nullspaceColsQ(E7s.derMats, [0, 1, 2, 3, 4, 11, 12, 19, 20]);
  const splitColorInertia = symInertiaQ(traceGramQ(splitColor));
  const fc1SplitOk =
    E7s.lieBasis.length === 133 && e7sInertia[0] === 70 && e7sInertia[1] === 63 && e7sInertia[2] === 0 &&
    f4sInertia[0] === 28 && f4sInertia[1] === 24 && f4sInertia[2] === 0 &&
    e7sSympOk &&
    splitColor.length === 8 && splitColorInertia[0] === 4 && splitColorInertia[1] === 4 && splitColorInertia[2] === 0;

  // FC2: Reduced Freudenthal tower R, C, H -> sp(6,R), su(3,3), so*(12)
  const FR = buildFreudenthalSystem('R');
  const FC = buildFreudenthalSystem('C');
  const FH = buildFreudenthalSystem('H');
  const inR = symInertiaQ(traceGramQ(FR.lieBasis));
  const inC = symInertiaQ(traceGramQ(FC.lieBasis));
  const inH = symInertiaQ(traceGramQ(FH.lieBasis));
  const fc2TowerOk =
    FR.dimF === 14 && FR.lieBasis.length === 21 && inR[0] === 12 && inR[1] === 9 && inR[2] === 0 && checkSymp(FR.OM, FR.lieBasis) &&
    FC.dimF === 20 && FC.lieBasis.length === 35 && inC[0] === 18 && inC[1] === 17 && inC[2] === 0 && checkSymp(FC.OM, FC.lieBasis) &&
    FH.dimF === 32 && FH.lieBasis.length === 66 && inH[0] === 30 && inH[1] === 36 && inH[2] === 0 && checkSymp(FH.OM, FH.lieBasis);

  details.falseControls = {
    fc1SplitOk, e7sInertia, splitColorInertia,
    fc2TowerOk, inR, inC, inH,
  };

  const ok = preflightOk && e7DimOk && sympOk && brokenSympRejected && quarticOk && quarticMutRejected &&
    kktClosureOk && e7RealFormOk && reading1LiftOk && reading2NoGoOk && fc1SplitOk && fc2TowerOk;
  return { ok, details };
}
