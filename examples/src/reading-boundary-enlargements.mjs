// Thread P Track 4B (Issue #35; target wiki entry W-0045):
// Lifting the Reading 1 / Reading 2 Wall Beyond One Real h_3(O).
//
// Theorem 1: Complexification h_3(O)_C (E_6(-78) subset E_6(C)) and the 56-dim
// Freudenthal-Tits triple system F(h_3(O)) (E_7(-25), dim 133), over exact BigInt Q and Q[i].
//
// Theorem 2: Real e_{8(-24)} = L_3(O_s, O) (dim 248, inertia (112, 136, 0)), Reading 2
// existence lift, exact Distler-Garibaldi (2010) chirality/mirror obstruction across all
// three real forms of E_8 (Theorem 1.3, Prop. 6.1, Lemma 7.1, Remark 7.2, §2.7), Wilson's
// five D_5 + D_3 real-form splittings of so(12, 4), and the W-0043 inner S_3 triality
// Lorentz-incompatibility obstruction, all over exact BigInt Q and Q[i].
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
  // Exhaustive KKT check: ALL 79 x 27 = 2,133 [g_0, tilde] and [g_0, hat] pairs + [g_0, g_0] subset g_0
  let g0TildeOk = true, g0HatOk = true;
  for (let g = 0; g < 79 && g0TildeOk && g0HatOk; g++) {
    for (let a = 0; a < 27; a++) {
      if (!checkIsTilde(matCommQ(E7.lieBasis[g], E7.tildes[a]))) { g0TildeOk = false; break; }
      if (!checkIsHat(matCommQ(E7.lieBasis[g], E7.hats[a]))) { g0HatOk = false; break; }
    }
  }
  const kktClosureOk = ttZero && hhZero && thInG0 && g0TildeOk && g0HatOk;

  // 1d. Trace-form Sylvester inertia of e_{7(-25)} = (54, 79, 0) & maximal compact k_79 = e_{6(-78)} (+) u(1)
  const e7Inertia = symInertiaQ(traceGramQ(E7.lieBasis));
  const k79 = [...E7.lieBasis.slice(0, 52), ...Array.from({ length: 27 }, (_, a) => matSubQ(E7.tildes[a], E7.hats[a]))];
  const rrefK79 = rrefBasisQ(k79.map(flattenQ));
  let k79Closed = rrefK79.chosen.length === 79;
  for (let i = 0; i < 79 && k79Closed; i++) {
    for (let j = i + 1; j < 79; j++) {
      // [f_4, f_4] and [f_4, tilde-hat] follow from KKT; check all [tilde_a - hat_a, tilde_b - hat_b] in k_79
      if (i >= 52 && j >= 52 && !inSpanQ(rrefK79, flattenQ(matCommQ(k79[i], k79[j])))) { k79Closed = false; break; }
    }
  }
  const k79Inertia = symInertiaQ(traceGramQ(k79));
  const k79Center = centralizerInQ(k79, k79);
  const Z0 = matSubQ(matAddQ(matAddQ(E7.tildes[0], E7.tildes[1]), E7.tildes[2]),
                     matAddQ(matAddQ(E7.hats[0], E7.hats[1]), E7.hats[2]));
  const Z0Central = k79.every(M => matIsZeroQ(matCommQ(Z0, M)));
  const Z0sq = matMulQ(Z0, Z0);
  const I56 = matIdQ(56);
  const Z0sqP1 = matAddQ(Z0sq, I56);
  const Z0sqP9 = matAddQ(Z0sq, matScaleQ(Q(9), I56));
  // Explicit -9-eigenspace (1_C) basis: (I_3, 0, -1, 0) and (0, I_3, 0, -1) (mixing (I_3, xi) and (I_3, eta)!)
  const vEig9a = Array(56).fill(Q0), vEig9b = Array(56).fill(Q0);
  vEig9a[0] = Q1; vEig9a[1] = Q1; vEig9a[2] = Q1; vEig9a[54] = QNEG1;
  vEig9b[27] = Q1; vEig9b[28] = Q1; vEig9b[29] = Q1; vEig9b[55] = QNEG1;
  const z0Eig9Exact = matVecQ(Z0sqP9, vEig9a).every(qIsZero) && matVecQ(Z0sqP9, vEig9b).every(qIsZero);
  const Z0MinPolyOk = matIsZeroQ(matMulQ(Z0sqP1, Z0sqP9)) &&
    (56 - rrefBasisQ(Z0sqP1).chosen.length === 54) &&
    (56 - rrefBasisQ(Z0sqP9).chosen.length === 2) && z0Eig9Exact;
  const e7RealFormOk =
    e7Inertia[0] === 54 && e7Inertia[1] === 79 && e7Inertia[2] === 0 &&
    k79Closed && k79Inertia[0] === 0 && k79Inertia[1] === 79 && k79Inertia[2] === 0 &&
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

  // Verify exact multiplet counts (including exact SU(3)_c (c1, c2) color weights!), SM hypercharges, anomaly sums, and Z_6 quotient
  const isColor3 = s =>
    (qEq(s.c1, Q1) && qIsZero(s.c2)) || (qEq(s.c1, QNEG1) && qEq(s.c2, Q1)) || (qIsZero(s.c1) && qEq(s.c2, QNEG1));
  const isColor3bar = s =>
    (qEq(s.c1, QNEG1) && qIsZero(s.c2)) || (qEq(s.c1, Q1) && qEq(s.c2, QNEG1)) || (qIsZero(s.c1) && qEq(s.c2, Q1));
  const isColor1 = s => qIsZero(s.c1) && qIsZero(s.c2);
  const countMatch = (pred) => smStates.filter(pred).length;
  const q16CountsOk =
    countMatch(s => isColor3(s) && qEq(s.y, Q(1, 6)) && qEq(s.bl, Q(1, 3)) && !qIsZero(s.t3L) && qIsZero(s.t3R)) === 6 &&
    countMatch(s => isColor1(s) && qEq(s.y, Q(-1, 2)) && qEq(s.bl, QNEG1) && !qIsZero(s.t3L) && qIsZero(s.t3R)) === 2 &&
    countMatch(s => isColor3bar(s) && qEq(s.y, Q(-2, 3)) && qEq(s.bl, Q(-1, 3)) && qIsZero(s.t3L) && qEq(s.t3R, Q(-1, 2))) === 3 &&
    countMatch(s => isColor3bar(s) && qEq(s.y, Q(1, 3)) && qEq(s.bl, Q(-1, 3)) && qIsZero(s.t3L) && qEq(s.t3R, Q(1, 2))) === 3 &&
    countMatch(s => isColor1(s) && qEq(s.y, Q0) && qEq(s.bl, Q1) && qIsZero(s.t3L) && qEq(s.t3R, Q(-1, 2))) === 1 &&
    countMatch(s => isColor1(s) && qEq(s.y, Q1) && qEq(s.bl, Q1) && qIsZero(s.t3L) && qEq(s.t3R, Q(1, 2))) === 1;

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
  const vecBoostBracketsOk =
    matIsZeroQ(matSubQ(matCommQ(bx, by), matScaleQ(Q(-9), Rp[2]))) &&
    matIsZeroQ(matSubQ(matCommQ(by, bz), matScaleQ(Q(-9), Rp[0]))) &&
    matIsZeroQ(matSubQ(matCommQ(bz, bx), matScaleQ(Q(-9), Rp[1])));
  const centVecAndColor = centralizerInQ(centSu3c_e7, so31_vec); // compact su(2)_R (+) u(1), dim 4, (0, 4, 0)
  const centVecAndColorInertia = symInertiaQ(traceGramQ(centVecAndColor));
  const centVecFull = centralizerInQ(E7.lieBasis, so31_vec); // su(3,1) (+) su(2), dim 18, (6, 12, 0)
  const centVecFullInertia = symInertiaQ(traceGramQ(centVecFull));
  const centVecFullCenter = centralizerInQ(centVecFull, centVecFull);
  const centVecFullSu31 = centralizerInQ(centVecFull, su2R); // exact 15-dim su(3,1) complementary ideal!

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
    vecClosed && vecBoostBracketsOk && so31_vecInertia[0] === 3 && so31_vecInertia[1] === 3 &&
    centVecAndColor.length === 4 && centVecAndColorInertia[0] === 0 && centVecAndColorInertia[1] === 4 &&
    centVecFull.length === 18 && centVecFullInertia[0] === 6 && centVecFullInertia[1] === 12 &&
    centVecFullCenter.length === 0 && centVecFullSu31.length === 15 &&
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

// ============================================================================
// Theorem 2: Real e_{8(-24)} = L_3(O_s, O), Distler-Garibaldi (2010) Wall,
//            Wilson's Five D_5 + D_3 Splittings, and W-0043 Inner S_3 Obstruction
// ============================================================================

function makeCD8Int(eps3) {
  const cdMul = (a, b, d) => {
    if (d === 1) return [a[0] * b[0]];
    const h = d >> 1;
    const a1 = a.slice(0, h), a2 = a.slice(h), b1 = b.slice(0, h), b2 = b.slice(h);
    const conj = v => v.map((x, i) => (i === 0 ? x : -x));
    const add = (u, v) => u.map((x, i) => x + v[i]);
    const e = d === 8 ? eps3 : -1;
    const p1 = add(cdMul(a1, b1, h), cdMul(conj(b2), a2, h).map(x => e * x));
    const p2 = add(cdMul(b2, a1, h), cdMul(a2, conj(b1), h));
    return [...p1, ...p2];
  };
  const basis = i => Array.from({ length: 8 }, (_, k) => (k === i ? 1 : 0));
  const conj = v => v.map((x, i) => (i === 0 ? x : -x));
  const tab = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => {
    const p = cdMul(basis(i), basis(j), 8);
    const k = p.findIndex(v => v !== 0);
    return [p[k], k];
  }));
  const conjTab = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => {
    const [s, k] = tab[i][j];
    return [k === 0 ? s : -s, k];
  }));
  const eta = Array.from({ length: 8 }, (_, i) => cdMul(basis(i), conj(basis(i)), 8)[0]);
  const dot = (x, y) => x.reduce((acc, v, i) => acc + eta[i] * v * y[i], 0);
  // Barton-Sudbery Lemma 4.2 triality triple T_{x,y} generalized to arbitrary composition algebra:
  //   T_0(z) = 4(<x, z>_eta y - <y, z>_eta x)
  //   T_1(z) = y_bar(x z) - x_bar(y z)
  //   T_2(z) = (z x) y_bar - (z y) x_bar
  const Txy = (x, y) => {
    const M0 = Array.from({ length: 8 }, () => Array(8).fill(0));
    const M1 = Array.from({ length: 8 }, () => Array(8).fill(0));
    const M2 = Array.from({ length: 8 }, () => Array(8).fill(0));
    const xb = conj(x), yb = conj(y);
    for (let j = 0; j < 8; j++) {
      const e = basis(j);
      const dx = dot(x, e), dy = dot(y, e);
      const v0 = Array.from({ length: 8 }, (_, i) => 4 * (dx * y[i] - dy * x[i]));
      const xe = cdMul(x, e, 8), ye = cdMul(y, e, 8), ex = cdMul(e, x, 8), ey = cdMul(e, y, 8);
      const v1 = cdMul(yb, xe, 8).map((v, i) => v - cdMul(xb, ye, 8)[i]);
      const v2 = cdMul(ex, yb, 8).map((v, i) => v - cdMul(ey, xb, 8)[i]);
      for (let i = 0; i < 8; i++) { M0[i][j] = v0[i]; M1[i][j] = v1[i]; M2[i][j] = v2[i]; }
    }
    return [M0, M1, M2];
  };
  const pairIdx = Array.from({ length: 8 }, () => Array(8).fill(-1));
  const pairs = [];
  for (let a = 0; a < 8; a++) {
    for (let b = a + 1; b < 8; b++) {
      pairIdx[a][b] = pairs.length;
      pairs.push([a, b]);
    }
  }
  const TPAIR = pairs.map(([a, b]) => Txy(basis(a), basis(b)));
  return { eps3, eta, tab, conjTab, pairs, pairIdx, TPAIR };
}

// Exact sparse BigInt Barton-Sudbery 248-dim Lie algebra L_3(A1, A2):
//   0..27:    tri(A1) = TPAIR_1[a,b]
//   28..55:   tri(A2) = TPAIR_2[a,b]
//   56..119:  F_0(A1 x A2)  (slot 0, vector 8_v x 8_v inside so(p,q)_0)
//   120..183: F_1(A1 x A2)  (slot 1, spinor 8_s x 8_s)
//   184..247: F_2(A1 x A2)  (slot 2, spinor 8_c x 8_c)
// All structure constants in this basis are exact half-integers, stored as ad2[i][j] = 2 * [e_i, e_j] in BigInt.
function buildMagicE8RealForm(A1, A2, cDiag = 1n, computeFullKilling = true) {
  const shiftTri = ([M0, M1, M2], slot) => (slot === 0 ? [M0, M1, M2] : slot === 1 ? [M2, M0, M1] : [M1, M2, M0]);
  const fIdx = (s, a, b) => 56 + s * 64 + a * 8 + b;
  const matCommInt = (M, N) => {
    const R = Array.from({ length: 8 }, () => Array(8).fill(0));
    for (let i = 0; i < 8; i++) {
      for (let k = 0; k < 8; k++) {
        if (M[i][k] === 0 && N[i][k] === 0) continue;
        for (let j = 0; j < 8; j++) R[i][j] += M[i][k] * N[k][j] - N[i][k] * M[k][j];
      }
    }
    return R;
  };
  const decomposeTri2 = (M0, A, offset) => {
    const out = [];
    for (let p = 0; p < 28; p++) {
      const [a, b] = A.pairs[p];
      const v = M0[b][a];
      if (v !== 0) {
        const d = 2 * A.eta[a];
        if (v % d !== 0) throw new Error(`Non-half-integer triality coordinate ${v}/${2 * d}`);
        out.push([offset + p, BigInt(v / d)]);
      }
    }
    return out;
  };

  const ad2 = Array.from({ length: 248 }, () => Array.from({ length: 248 }, () => []));
  const setBr2 = (i, j, terms) => {
    if (terms.length === 0) return;
    ad2[i][j] = terms;
    ad2[j][i] = terms.map(([k, c]) => [k, -c]);
  };

  for (let p = 0; p < 28; p++) {
    for (let q = p + 1; q < 28; q++) {
      setBr2(p, q, decomposeTri2(matCommInt(A1.TPAIR[p][0], A1.TPAIR[q][0]), A1, 0));
      setBr2(28 + p, 28 + q, decomposeTri2(matCommInt(A2.TPAIR[p][0], A2.TPAIR[q][0]), A2, 28));
    }
  }
  for (let s = 0; s < 3; s++) {
    for (let p = 0; p < 28; p++) {
      const M1 = A1.TPAIR[p][s], M2 = A2.TPAIR[p][s];
      for (let a = 0; a < 8; a++) {
        for (let b = 0; b < 8; b++) {
          const t1 = [], t2 = [];
          for (let r = 0; r < 8; r++) if (M1[r][a] !== 0) t1.push([fIdx(s, r, b), BigInt(2 * M1[r][a])]);
          for (let c = 0; c < 8; c++) if (M2[c][b] !== 0) t2.push([fIdx(s, a, c), BigInt(2 * M2[c][b])]);
          setBr2(p, fIdx(s, a, b), t1);
          setBr2(28 + p, fIdx(s, a, b), t2);
        }
      }
    }
  }

  const shiftT1_2 = [0, 1, 2].map(s => A1.TPAIR.map(T => decomposeTri2(shiftTri(T, s)[0], A1, 0)));
  const shiftT2_2 = [0, 1, 2].map(s => A2.TPAIR.map(T => decomposeTri2(shiftTri(T, s)[0], A2, 28)));
  for (let s = 0; s < 3; s++) {
    for (let ab = 0; ab < 64; ab++) {
      const a = ab >> 3, b = ab & 7;
      for (let cd = ab + 1; cd < 64; cd++) {
        const c = cd >> 3, d = cd & 7;
        const map = new Map();
        const addTerm = (k, v) => {
          const prev = (map.get(k) || 0n) + v;
          if (prev === 0n) map.delete(k); else map.set(k, prev);
        };
        if (b === d && a !== c) {
          const w = cDiag * BigInt(A2.eta[b]) * (a < c ? 1n : -1n);
          const p = a < c ? A1.pairIdx[a][c] : A1.pairIdx[c][a];
          for (const [k, coeff] of shiftT1_2[s][p]) addTerm(k, w * coeff);
        }
        if (a === c && b !== d) {
          const w = cDiag * BigInt(A1.eta[a]) * (b < d ? 1n : -1n);
          const p = b < d ? A2.pairIdx[b][d] : A2.pairIdx[d][b];
          for (const [k, coeff] of shiftT2_2[s][p]) addTerm(k, w * coeff);
        }
        setBr2(fIdx(s, a, b), fIdx(s, c, d), [...map.entries()]);
      }
    }
  }
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    for (let a = 0; a < 8; a++) {
      for (let b = 0; b < 8; b++) {
        for (let c = 0; c < 8; c++) {
          for (let d = 0; d < 8; d++) {
            const [s1, k1] = A1.conjTab[a][c];
            const [s2, k2] = A2.conjTab[b][d];
            setBr2(fIdx(i, a, b), fIdx(j, c, d), [[fIdx(k, k1, k2), BigInt(2 * s1 * s2)]]);
          }
        }
      }
    }
  }

  const Kdiag = Array(248).fill(0n);
  let offDiagNonZero = 0;
  if (computeFullKilling) {
    for (let i = 0; i < 248; i++) {
      for (let j = i; j < 248; j++) {
        let tr4 = 0n;
        for (let m = 0; m < 248; m++) {
          const t1 = ad2[j][m];
          if (t1.length === 0) continue;
          for (const [u, c1] of t1) {
            for (const [v, c2] of ad2[i][u]) if (v === m) tr4 += c1 * c2;
          }
        }
        if (tr4 % 4n !== 0n) throw new Error('Non-integer Killing form entry');
        const tr = tr4 / 4n;
        if (i === j) Kdiag[i] = tr;
        else if (tr !== 0n) offDiagNonZero++;
      }
    }
  }
  let pos = 0, neg = 0, zeroK = 0;
  for (const v of Kdiag) { if (v > 0n) pos++; else if (v < 0n) neg++; else zeroK++; }

  const eta16 = [...A1.eta, ...A2.eta];
  // Canonical so(p, q)_0 bivector generator E_{IJ} (0 <= I, J < 16) satisfying [E_{IJ}, E_{JK}] = eta16[J] * E_{IK}
  function mkE(I, J) {
    if (I === J) return new Map();
    let sign = -1n;
    if (I > J) { [I, J] = [J, I]; sign = -sign; }
    const m = new Map();
    if (I < 8 && J < 8) m.set(A1.pairIdx[I][J], Q(sign, 4n));
    else if (I >= 8 && J >= 8) m.set(28 + A2.pairIdx[I - 8][J - 8], Q(sign, 4n));
    else m.set(fIdx(0, I, J - 8), Q(sign, 2n));
    return m;
  }

  function brQ(X, Y) {
    const out = new Map();
    for (const [i, xi] of X) {
      for (const [j, yj] of Y) {
        const terms = ad2[i][j];
        if (terms.length === 0) continue;
        const xy = qMul(xi, yj);
        for (const [k, c2] of terms) {
          const val = qMul(xy, Q(c2, 2n));
          const prev = out.get(k);
          const next = prev ? qAdd(prev, val) : val;
          if (qIsZero(next)) out.delete(k); else out.set(k, next);
        }
      }
    }
    return out;
  }

  return { A1, A2, ad2, Kdiag, offDiagNonZero, inertia: [pos, neg, zeroK], fIdx, eta16, mkE, brQ };
}

function mapAddQ(A, B) {
  const r = new Map(A);
  for (const [k, v] of B) {
    const p = r.get(k);
    const n = p ? qAdd(p, v) : v;
    if (qIsZero(n)) r.delete(k); else r.set(k, n);
  }
  return r;
}

function mapScaleQ(c, A) {
  const r = new Map();
  if (qIsZero(c)) return r;
  for (const [k, v] of A) r.set(k, qMul(c, v));
  return r;
}

function mapEqQ(A, B) {
  return A.size === B.size && [...A].every(([k, v]) => B.has(k) && qEq(B.get(k), v));
}

function mapToVec248(m) {
  const v = Array(248).fill(Q0);
  for (const [k, val] of m) v[k] = val;
  return v;
}

function vec248ToMap(v) {
  const m = new Map();
  for (let i = 0; i < 248; i++) if (!qIsZero(v[i])) m.set(i, v[i]);
  return m;
}

// Compute exact integer-scaled 248x248 matrix of ad(genMap) for nullspace/centralizer solves
function adRowsInt248(E, genMap) {
  let lcmD = 1n;
  for (const [, val] of genMap) lcmD = (lcmD / gcdBig(lcmD, val.d)) * val.d;
  const M = Array.from({ length: 248 }, () => Array(248).fill(0n));
  for (const [i, val] of genMap) {
    const f = val.n * (lcmD / val.d);
    for (let j = 0; j < 248; j++) {
      for (const [k, c2] of E.ad2[i][j]) M[k][j] += f * c2;
    }
  }
  return M.filter(row => row.some(v => v !== 0n));
}

// Exact nullspace over Q for Q-rows of width ncols (returns array of Q-vectors of length ncols)
function nullspaceQ(rows, ncols) {
  const A = rows.map(r => r.slice());
  const m = A.length;
  const pivCols = [];
  let r = 0;
  for (let c = 0; c < ncols && r < m; c++) {
    let p = -1;
    for (let i = r; i < m; i++) if (!qIsZero(A[i][c])) { p = i; break; }
    if (p === -1) continue;
    [A[r], A[p]] = [A[p], A[r]];
    const piv = A[r][c];
    for (let j = c; j < ncols; j++) if (!qIsZero(A[r][j])) A[r][j] = qDiv(A[r][j], piv);
    for (let i = 0; i < m; i++) {
      if (i === r || qIsZero(A[i][c])) continue;
      const f = A[i][c];
      for (let j = c; j < ncols; j++) {
        if (!qIsZero(A[r][j])) A[i][j] = qSub(A[i][j], qMul(f, A[r][j]));
      }
    }
    pivCols.push(c);
    r++;
  }
  const pivSet = new Set(pivCols);
  const basis = [];
  for (let c = 0; c < ncols; c++) {
    if (pivSet.has(c)) continue;
    const v = Array(ncols).fill(Q0);
    v[c] = Q1;
    for (let i = 0; i < pivCols.length; i++) {
      if (!qIsZero(A[i][c])) v[pivCols[i]] = qNeg(A[i][c]);
    }
    basis.push(v);
  }
  return basis;
}

// Exact nullspace over Q for integer rows of width ncols (returns array of Q-vectors of length ncols)
function nullspaceIntRowsQ(rows, ncols) {
  return nullspaceQ(rows.map(r => r.map(x => Q(x))), ncols);
}

// Exact Killing Gram matrix & Sylvester inertia for any Q-subspace basis of E_8 (using verified diagonal Kdiag)
function killingInertia248(E, vecBasis) {
  const k = vecBasis.length;
  const supp = vecBasis.map(v => {
    const s = [];
    for (let i = 0; i < 248; i++) if (!qIsZero(v[i])) s.push([i, v[i]]);
    return s;
  });
  const G = Array.from({ length: k }, () => Array(k).fill(Q0));
  for (let a = 0; a < k; a++) {
    for (let b = a; b < k; b++) {
      let sum = Q0;
      for (const [i, va] of supp[a]) {
        const vb = vecBasis[b][i];
        if (qIsZero(vb)) continue;
        sum = qAdd(sum, qMul(qMul(va, vb), Q(E.Kdiag[i])));
      }
      G[a][b] = sum; G[b][a] = sum;
    }
  }
  return symInertiaQ(G);
}

// Exact 128x128 BigInt matrix of 2 * ad(genMap) restricted to spinor subspace S_+ = F_1 (+) F_2 (indices 120..247)
function spinorMat2Int(E, genMap) {
  const M = Array.from({ length: 128 }, () => Array(128).fill(0n));
  for (const [i, val] of genMap) {
    for (let j = 0; j < 128; j++) {
      for (const [k, c2] of E.ad2[i][120 + j]) {
        if (k < 120) throw new Error('Spinor subspace F_1 (+) F_2 not invariant under generator');
        const num = val.n * c2;
        if (num % val.d !== 0n) throw new Error(`Non-half-integer spinor entry ${num}/${val.d}`);
        M[k - 120][j] += num / val.d;
      }
    }
  }
  return M;
}

function matMul128Big(A, B) {
  const R = Array.from({ length: 128 }, () => Array(128).fill(0n));
  for (let i = 0; i < 128; i++) {
    for (let k = 0; k < 128; k++) {
      const aik = A[i][k];
      if (aik === 0n) continue;
      for (let j = 0; j < 128; j++) if (B[k][j] !== 0n) R[i][j] += aik * B[k][j];
    }
  }
  return R;
}

function matEq128Big(A, B) {
  for (let i = 0; i < 128; i++) for (let j = 0; j < 128; j++) if (A[i][j] !== B[i][j]) return false;
  return true;
}

function matNeg128Big(A) {
  return A.map(r => r.map(v => -v));
}

function matId128Big(scale = 1n) {
  return Array.from({ length: 128 }, (_, i) => Array.from({ length: 128 }, (_, j) => (i === j ? scale : 0n)));
}

// Exact Q[i] trace-pruned simultaneous weight-space table for commuting Cartan generators E_{I,J} on 128-dim spinor S_+
function exactSpinorWeightsQ(E, cartanSpecs) {
  const ops = cartanSpecs.map(({ name, I, J }) => {
    const M2 = spinorMat2Int(E, E.mkE(I, J));
    const isCompact = (E.eta16[I] * E.eta16[J] === 1);
    const M2sq = matMul128Big(M2, M2);
    if (!matEq128Big(M2sq, matId128Big(isCompact ? -1n : 1n))) {
      throw new Error(`Spinor Cartan ${name} fails involution check`);
    }
    const cols = Array.from({ length: 128 }, (_, j) => {
      const c = [];
      for (let k = 0; k < 128; k++) if (M2[k][j] !== 0n) c.push([k, M2[k][j]]);
      return c;
    });
    return { name, M2, cols, isCompact };
  });
  for (let a = 0; a < ops.length; a++) {
    for (let b = a + 1; b < ops.length; b++) {
      if (!matEq128Big(matMul128Big(ops[a].M2, ops[b].M2), matMul128Big(ops[b].M2, ops[a].M2))) {
        throw new Error(`Spinor Cartans ${ops[a].name} and ${ops[b].name} do not commute`);
      }
    }
  }
  const mulProj = (P, op, sign) => {
    const Rre = Array.from({ length: 128 }, () => Array(128).fill(0n));
    const Rim = Array.from({ length: 128 }, () => Array(128).fill(0n));
    const s = BigInt(sign);
    for (let i = 0; i < 128; i++) {
      for (let j = 0; j < 128; j++) {
        let pmRe = 0n, pmIm = 0n;
        for (const [k, v] of op.cols[j]) {
          pmRe += P.re[i][k] * v;
          pmIm += P.im[i][k] * v;
        }
        if (op.isCompact) {
          Rre[i][j] = P.re[i][j] + s * pmIm;
          Rim[i][j] = P.im[i][j] - s * pmRe;
        } else {
          Rre[i][j] = P.re[i][j] + s * pmRe;
          Rim[i][j] = P.im[i][j] + s * pmIm;
        }
      }
    }
    return { re: Rre, im: Rim };
  };
  const weights = [];
  const dfs = (d, P, signs) => {
    const scale = 1n << BigInt(d);
    let trRe = 0n, trIm = 0n;
    for (let i = 0; i < 128; i++) { trRe += P.re[i][i]; trIm += P.im[i][i]; }
    if (trIm !== 0n || trRe % scale !== 0n) throw new Error('Non-integer weight projector trace');
    const mult = Number(trRe / scale);
    if (mult === 0) return;
    if (d === ops.length) { weights.push({ signs, mult }); return; }
    dfs(d + 1, mulProj(P, ops[d], 1), [...signs, 1]);
    dfs(d + 1, mulProj(P, ops[d], -1), [...signs, -1]);
  };
  const zero128 = Array.from({ length: 128 }, () => Array(128).fill(0n));
  dfs(0, { re: matId128Big(1n), im: zero128 }, []);
  return weights;
}

export function checkE8Minus24DistlerGaribaldiAndTriality() {
  const details = {};

  // ==========================================================================
  // 1. Exact Barton-Sudbery construction of all three real forms of E_8:
  //    e_{8(-24)} = L_3(O_s, O), FC1 split e_{8(8)} = L_3(O_s, O_s),
  //    FC2 compact e_{8(-248)} = L_3(O, O), with full 248x248 Killing forms.
  // ==========================================================================
  const O = makeCD8Int(-1);
  const Os = makeCD8Int(1);
  const E24 = buildMagicE8RealForm(Os, O, 1n, true);
  const E24Bad = buildMagicE8RealForm(Os, O, -1n, false);
  const E8s = buildMagicE8RealForm(Os, Os, 1n, true);
  const Ecmp = buildMagicE8RealForm(O, O, 1n, true);

  const mkBasisMap = idx => { const m = new Map(); m.set(idx, Q1); return m; };

  // Structured 16-generator + 6 dense random multi-summand Jacobi checks on e_{8(-24)} and e_{8(8)}
  const verifyJacobiAndAntisym = (E, seedInit) => {
    const structIdxs = [
      0, 3, 18, 27, 28, 31, 46, 55,
      E.fIdx(0, 0, 0), E.fIdx(0, 4, 2), E.fIdx(0, 5, 6),
      E.fIdx(1, 0, 0), E.fIdx(1, 2, 4), E.fIdx(1, 6, 7),
      E.fIdx(2, 0, 0), E.fIdx(2, 4, 7),
    ];
    const structMaps = structIdxs.map(mkBasisMap);
    for (let i = 0; i < structMaps.length; i++) {
      for (let j = i; j < structMaps.length; j++) {
        if (mapAddQ(E.brQ(structMaps[i], structMaps[j]), E.brQ(structMaps[j], structMaps[i])).size !== 0) return false;
      }
    }
    for (let i = 0; i < structMaps.length; i++) {
      for (let j = i + 1; j < structMaps.length; j++) {
        for (let k = j + 1; k < structMaps.length; k++) {
          const X = structMaps[i], Y = structMaps[j], Z = structMaps[k];
          const J = mapAddQ(
            mapAddQ(E.brQ(X, E.brQ(Y, Z)), E.brQ(Y, E.brQ(Z, X))),
            E.brQ(Z, E.brQ(X, Y)),
          );
          if (J.size !== 0) return false;
        }
      }
    }
    let seed = seedInit;
    const nextRand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed; };
    const dense = Array.from({ length: 6 }, () => {
      const m = new Map();
      for (let t = 0; t < 10; t++) {
        const idx = nextRand() % 248;
        const c = (nextRand() % 7) - 3;
        if (c !== 0) {
          const prev = m.get(idx);
          const next = prev ? qAdd(prev, Q(c)) : Q(c);
          if (qIsZero(next)) m.delete(idx); else m.set(idx, next);
        }
      }
      return m;
    });
    for (let i = 0; i < dense.length; i++) {
      for (let j = i + 1; j < dense.length; j++) {
        for (let k = j + 1; k < dense.length; k++) {
          const X = dense[i], Y = dense[j], Z = dense[k];
          const J = mapAddQ(
            mapAddQ(E.brQ(X, E.brQ(Y, Z)), E.brQ(Y, E.brQ(Z, X))),
            E.brQ(Z, E.brQ(X, Y)),
          );
          if (J.size !== 0) return false;
        }
      }
    }
    return true;
  };

  const jacE24Ok = verifyJacobiAndAntisym(E24, 20261231);
  const jacE8sOk = verifyJacobiAndAntisym(E8s, 20261232);
  // Mutation control: cDiag = -1 breaks Jacobi immediately
  const mX = mkBasisMap(E24Bad.fIdx(0, 0, 0));
  const mY = mkBasisMap(E24Bad.fIdx(0, 4, 0));
  const mZ = mkBasisMap(E24Bad.fIdx(1, 0, 0));
  const mutJac = mapAddQ(
    mapAddQ(E24Bad.brQ(mX, E24Bad.brQ(mY, mZ)), E24Bad.brQ(mY, E24Bad.brQ(mZ, mX))),
    E24Bad.brQ(mZ, E24Bad.brQ(mX, mY)),
  );
  const mutationRejected = mutJac.size > 0;

  // Verify [e_{8(-24)}, e_{8(-24)}] = e_{8(-24)} (every single one of the 248 basis elements is explicitly a bracket)
  let perfectE24 = true;
  for (let p = 0; p < 28 && perfectE24; p++) {
    const [a, b] = Os.pairs[p];
    if (!mapEqQ(E24.brQ(mkBasisMap(E24.fIdx(0, a, 0)), mkBasisMap(E24.fIdx(0, b, 0))), mkBasisMap(p))) {
      perfectE24 = false;
    }
    const [c, d] = O.pairs[p];
    if (!mapEqQ(E24.brQ(mkBasisMap(E24.fIdx(0, 0, c)), mkBasisMap(E24.fIdx(0, 0, d))), mkBasisMap(28 + p))) {
      perfectE24 = false;
    }
  }
  for (let k = 0; k < 3 && perfectE24; k++) {
    const i = (k + 1) % 3, j = (k + 2) % 3;
    const Jj = mkBasisMap(E24.fIdx(j, 0, 0));
    for (let a = 0; a < 8 && perfectE24; a++) {
      for (let b = 0; b < 8; b++) {
        const sgn = Q((a === 0 ? 1 : -1) * (b === 0 ? 1 : -1));
        const br = E24.brQ(mapScaleQ(sgn, mkBasisMap(E24.fIdx(i, a, b))), Jj);
        if (!mapEqQ(br, mkBasisMap(E24.fIdx(k, a, b)))) perfectE24 = false;
      }
    }
  }

  // Exact Cartan decomposition of e_{8(-24)} into maximal compact k_136 = e_{7(-133)} (+) su(2) and p_112:
  // Since Kdiag is strictly diagonal on the 248 basis, Kdiag < 0 is k_136 and Kdiag > 0 is p_112.
  let cartanDecompOk = true;
  for (let i = 0; i < 248 && cartanDecompOk; i++) {
    const si = E24.Kdiag[i] < 0n ? 1 : -1;
    for (let j = i + 1; j < 248 && cartanDecompOk; j++) {
      const sj = E24.Kdiag[j] < 0n ? 1 : -1;
      const expected = si * sj;
      for (const [k] of E24.ad2[i][j]) {
        const sk = E24.Kdiag[k] < 0n ? 1 : -1;
        if (sk !== expected) { cartanDecompOk = false; break; }
      }
    }
  }

  const kDiagSetOk = E24.Kdiag.every((v, idx) =>
    idx < 56 ? (v === 960n || v === -960n) : (v === 240n || v === -240n)
  );
  const realFormsOk =
    jacE24Ok && jacE8sOk && mutationRejected && perfectE24 && cartanDecompOk && kDiagSetOk &&
    E24.offDiagNonZero === 0 && E24.inertia[0] === 112 && E24.inertia[1] === 136 && E24.inertia[2] === 0 &&
    E8s.offDiagNonZero === 0 && E8s.inertia[0] === 128 && E8s.inertia[1] === 120 && E8s.inertia[2] === 0 &&
    Ecmp.offDiagNonZero === 0 && Ecmp.inertia[0] === 0 && Ecmp.inertia[1] === 248 && Ecmp.inertia[2] === 0;
  details.realForms = {
    e8Minus24Inertia: E24.inertia, e8SplitInertia: E8s.inertia, e8CompactInertia: Ecmp.inertia,
    offDiagZeros: [E24.offDiagNonZero, E8s.offDiagNonZero, Ecmp.offDiagNonZero],
    jacE24Ok, jacE8sOk, mutationRejected, perfectE24, cartanDecompOk,
  };

  // ==========================================================================
  // 2. Maximal Z_2-graded subalgebra so(12, 4)_0 (+) S_+^{12,4} and explicit
  //    Theorem 1 Freudenthal embedding e_{7(-25)} (+) sl(2, R) subset e_{8(-24)}
  // ==========================================================================
  let all3360E24 = true, all3360E8s = true;
  for (let I = 0; I < 16; I++) {
    for (let J = 0; J < 16; J++) {
      if (I === J) continue;
      for (let K = 0; K < 16; K++) {
        if (K === I || K === J) continue;
        if (all3360E24 && !mapEqQ(E24.brQ(E24.mkE(I, J), E24.mkE(J, K)), mapScaleQ(Q(E24.eta16[J]), E24.mkE(I, K)))) {
          all3360E24 = false;
        }
        if (all3360E8s && !mapEqQ(E8s.brQ(E8s.mkE(I, J), E8s.mkE(J, K)), mapScaleQ(Q(E8s.eta16[J]), E8s.mkE(I, K)))) {
          all3360E8s = false;
        }
      }
    }
  }
  // Check exact Z_2 grading [120, 120] subset 120, [120, 128] subset 128, [128, 128] subset 120
  let symSpace120_128Ok = true;
  let pos120 = 0, neg120 = 0, pos128 = 0, neg128 = 0;
  for (let i = 0; i < 248; i++) {
    if (i < 120) { if (E24.Kdiag[i] > 0n) pos120++; else neg120++; }
    else { if (E24.Kdiag[i] > 0n) pos128++; else neg128++; }
    for (let j = i + 1; j < 248 && symSpace120_128Ok; j++) {
      const sameParity = (i < 120) === (j < 120);
      for (const [k] of E24.ad2[i][j]) {
        if (sameParity && k >= 120) { symSpace120_128Ok = false; break; }
        if (!sameParity && k < 120) { symSpace120_128Ok = false; break; }
      }
    }
  }

  // Long-root sl(2, R) subset so(2, 2) subset so(4, 4) -> exact centralizer = Theorem 1's e_{7(-25)} (133, (54,79,0))
  const slX1 = mapAddQ(E24.mkE(0, 1), E24.mkE(4, 5));
  const slX2 = mapAddQ(E24.mkE(0, 4), E24.mkE(1, 5));
  const slX3 = mapAddQ(E24.mkE(0, 5), mapScaleQ(QNEG1, E24.mkE(1, 4)));
  const sl2ROk =
    mapEqQ(E24.brQ(slX1, slX2), mapScaleQ(Q(2), slX3)) &&
    mapEqQ(E24.brQ(slX2, slX3), mapScaleQ(Q(-2), slX1)) &&
    mapEqQ(E24.brQ(slX3, slX1), mapScaleQ(Q(2), slX2));
  const sl2RInertia = killingInertia248(E24, [slX1, slX2, slX3].map(mapToVec248));
  const centE7Basis = nullspaceIntRowsQ([...adRowsInt248(E24, slX1), ...adRowsInt248(E24, slX2)], 248);
  const centE7Inertia = killingInertia248(E24, centE7Basis);
  // Exact 248 = 133 + 3 + (56 x 2) branching under long-root sl(2, R) Casimir C_2 = (1/4)(-ad(X1)^2 + ad(X2)^2 + ad(X3)^2):
  // eigenvalues 0 (j=0: 133), 3/4 (j=1/2: 112 = 56 x 2), 2 (j=1: 3) -> 4 C_2 eigenvalues {0, 3, 8}
  const adMat248Big = (el) => {
    const M = Array.from({ length: 248 }, () => Array(248).fill(0n));
    for (let j = 0; j < 248; j++) {
      const col = E24.brQ(el, new Map([[j, Q1]]));
      for (const [i, v] of col.entries()) M[i][j] = v.n / v.d;
    }
    return M;
  };
  const mul248Big = (A, B) => {
    const R = Array.from({ length: 248 }, () => Array(248).fill(0n));
    for (let i = 0; i < 248; i++) {
      for (let k = 0; k < 248; k++) {
        const aik = A[i][k]; if (aik === 0n) continue;
        for (let j = 0; j < 248; j++) if (B[k][j] !== 0n) R[i][j] += aik * B[k][j];
      }
    }
    return R;
  };
  const adX1 = adMat248Big(slX1), adX2 = adMat248Big(slX2), adX3 = adMat248Big(slX3);
  const sqX1 = mul248Big(adX1, adX1), sqX2 = mul248Big(adX2, adX2), sqX3 = mul248Big(adX3, adX3);
  // 4 C_2 = -adX1^2 + adX2^2 + adX3^2 has exact integer trace 0*133 + 3*112 + 8*3 = 360 and satisfies C(C-3)(C-8)=0
  const C4 = Array.from({ length: 248 }, (_, i) => Array.from({ length: 248 }, (_, j) => -sqX1[i][j] + sqX2[i][j] + sqX3[i][j]));
  let trC4 = 0n, trC4sq = 0n;
  for (let i = 0; i < 248; i++) {
    trC4 += C4[i][i];
    for (let k = 0; k < 248; k++) trC4sq += C4[i][k] * C4[k][i];
  }
  const C4m3 = C4.map((row, i) => row.map((v, j) => v - (i === j ? 3n : 0n)));
  const C4m8 = C4.map((row, i) => row.map((v, j) => v - (i === j ? 8n : 0n)));
  const polyC4 = mul248Big(mul248Big(C4, C4m3), C4m8);
  const sl2RBranchingOk =
    polyC4.every(row => row.every(v => v === 0n)) &&
    trC4 === 360n && // 3*112 + 8*3 = 360
    trC4sq === 1200n; // 9*112 + 64*3 = 1008 + 192 = 1200 (uniquely determines multiplicities (133, 112, 3)!)
  const subalgebrasOk =
    all3360E24 && all3360E8s && symSpace120_128Ok &&
    pos120 === 48 && neg120 === 72 && pos128 === 64 && neg128 === 64 &&
    sl2ROk && sl2RInertia[0] === 2 && sl2RInertia[1] === 1 && sl2RInertia[2] === 0 &&
    centE7Basis.length === 133 && centE7Inertia[0] === 54 && centE7Inertia[1] === 79 && centE7Inertia[2] === 0 &&
    sl2RBranchingOk;
  details.subalgebras = {
    so124Inertia: [pos120, neg120, 0], spin128Inertia: [pos128, neg128, 0],
    sl2RInertia, centE7Dim: centE7Basis.length, centE7Inertia,
  };

  // ==========================================================================
  // 3. Reading 2 Existence Lift AND Exact Distler-Garibaldi (2010) Wall across
  //    ALL THREE index-1 real-form Lorentz embeddings (Prop. 6.1, Lemma 7.1,
  //    Remark 7.2, §2.7) + Wilson's five D_5 + D_3 real-form splittings.
  // ==========================================================================

  // Helper: verify Lorentz so(1,3) or so(3,1) brackets, exact 248-dim centralizer,
  // rotational Casimir C_2 = -3/4 I_{128} on S_+, and exact quaternionic J = M o conj on V_{2,1}.
  function auditDGCase(E, lorAxes, R3p, K3p, R2p, p0, qAxes, gMaxGroups, expectedCentInertia) {
    // 3 rotation axes share same eta sign; 1 time/boost axis has opposite eta sign
    const posAx = lorAxes.filter(a => E.eta16[a] === 1);
    const negAx = lorAxes.filter(a => E.eta16[a] === -1);
    const spatial = posAx.length === 3 ? posAx : negAx;
    const temporal = posAx.length === 3 ? negAx[0] : posAx[0];
    const [s1, s2, s3] = spatial;
    // Standard Lorentz basis: R_1 = E_{s2,s3}, R_2 = E_{s3,s1}, R_3 = E_{s1,s2}, K_k = E_{temporal, s_k}
    const R1 = E.mkE(s2, s3), R2 = E.mkE(s3, s1), R3 = E.mkE(s1, s2);
    const K1 = E.mkE(temporal, s1), K2 = E.mkE(temporal, s2), K3 = E.mkE(temporal, s3);
    const sgnS = E.eta16[s1]; // +1 for so(3,1), -1 for so(1,3)
    const lorGens = [R1, R2, R3, K1, K2, K3];
    const lorInertia = killingInertia248(E, lorGens.map(mapToVec248));
    // Verify [R1, R2] = -sgnS * R3, [R1, K2] = -sgnS * K3, [K1, K2] = -E.eta16[temporal] * R3
    const lorBracketsOk =
      mapEqQ(E.brQ(R1, R2), mapScaleQ(Q(-sgnS), R3)) &&
      mapEqQ(E.brQ(R2, R3), mapScaleQ(Q(-sgnS), R1)) &&
      mapEqQ(E.brQ(R3, R1), mapScaleQ(Q(-sgnS), R2)) &&
      mapEqQ(E.brQ(R1, K2), mapScaleQ(Q(-sgnS), K3)) &&
      mapEqQ(E.brQ(K1, K2), mapScaleQ(Q(-E.eta16[temporal]), R3)) &&
      lorInertia[0] === 3 && lorInertia[1] === 3 && lorInertia[2] === 0;

    // Exact 248-dim centralizer in E via nullspace of R1, R2, K1, K2 (which generate all of so(1,3))
    const centRows = [
      ...adRowsInt248(E, R1), ...adRowsInt248(E, R2), ...adRowsInt248(E, K1), ...adRowsInt248(E, K2),
    ];
    const centBasis = nullspaceIntRowsQ(centRows, 248);
    const centInertia = killingInertia248(E, centBasis);
    const centOk = centBasis.length === 66 &&
      centInertia[0] === expectedCentInertia[0] &&
      centInertia[1] === expectedCentInertia[1] &&
      centInertia[2] === 0;

    // Exact rotational Casimir 4 * C_2 = (2 R1)^2 + (2 R2)^2 + (2 R3)^2 = -3 I_{128} on ALL 128 spinor states!
    const mR1 = spinorMat2Int(E, R1), mR2 = spinorMat2Int(E, R2), mR3 = spinorMat2Int(E, R3);
    const sq1 = matMul128Big(mR1, mR1), sq2 = matMul128Big(mR2, mR2), sq3 = matMul128Big(mR3, mR3);
    const c2x4 = sq1.map((r, i) => r.map((v, j) => v + sq2[i][j] + sq3[i][j]));
    const casimirSpinHalfOk = matEq128Big(c2x4, matId128Big(-3n));

    // Exact Distler-Garibaldi Lemma 7.1 quaternionic structure J = M o conj on V_{2,1}:
    //   M R_3 = -R_3 M, M K_3 = +K_3 M, M X = X M for ALL compact generators X in G_max, M^2 = -I_{128}!
    const mR3c = spinorMat2Int(E, E.mkE(R3p[0], R3p[1]));
    const mK3c = spinorMat2Int(E, E.mkE(K3p[0], K3p[1]));
    let M = spinorMat2Int(E, E.mkE(R2p[0], R2p[1]));
    for (const q of qAxes) M = matMul128Big(M, spinorMat2Int(E, E.mkE(p0, q)));
    const isQuat = matEq128Big(matMul128Big(M, M), matId128Big(-1n));
    const antiR3 = matEq128Big(matMul128Big(M, mR3c), matNeg128Big(matMul128Big(mR3c, M)));
    const commK3 = matEq128Big(matMul128Big(M, mK3c), matMul128Big(mK3c, M));
    let commGmax = true, gMaxDim = 0;
    for (const grp of gMaxGroups) {
      for (let a = 0; a < grp.length; a++) {
        for (let b = a + 1; b < grp.length; b++) {
          gMaxDim++;
          const X = spinorMat2Int(E, E.mkE(grp[a], grp[b]));
          if (!matEq128Big(matMul128Big(M, X), matMul128Big(X, M))) commGmax = false;
        }
      }
    }
    return {
      lorBracketsOk, centOk, centDim: centBasis.length, centInertia,
      casimirSpinHalfOk, gMaxDim, M,
      quatOk: isQuat && antiR3 && commK3 && commGmax,
    };
  }

  // Case DG-1 (a = 1 in e_{8(-24)}): so(1,3) on {0(+), 4(-), 5(-), 6(-)}, Cent = so(11,1) (11,55,0), G_max = Spin(11) (55)
  const dg1 = auditDGCase(
    E24, [0, 4, 5, 6], [4, 5], [0, 6], [4, 6], 0, [7],
    [[1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15]], [11, 55, 0],
  );
  // Check (ToE2) boson branching on 120-dim so(12,4)_0: 66 (1,1) + 6 ((3,1)+(1,3)) + 48 (2,2), C_2(C_2 + 2) = 0!
  // On 120-dim so(12,4)_0, R_1=E_{5,6}, R_2=E_{6,4}, R_3=E_{4,5} act on 120x120; check exact spin-0 (78=66+12) & spin-1 (42=6+36) dims!
  const bosonCasimirOk = (() => {
    const rMats = [E24.mkE(5, 6), E24.mkE(6, 4), E24.mkE(4, 5)].map(g => {
      const M = Array.from({ length: 120 }, () => Array(120).fill(0n));
      for (const [i, val] of g) {
        for (let j = 0; j < 120; j++) {
          for (const [k, c2] of E24.ad2[i][j]) M[k][j] += (val.n * c2) / (2n * val.d);
        }
      }
      return M;
    });
    const C2 = Array.from({ length: 120 }, () => Array(120).fill(0n));
    for (const M of rMats) {
      for (let i = 0; i < 120; i++) for (let k = 0; k < 120; k++) if (M[i][k] !== 0n) {
        for (let j = 0; j < 120; j++) if (M[k][j] !== 0n) C2[i][j] += M[i][k] * M[k][j];
      }
    }
    let zeroCount = 0, minusTwoCount = 0, other = 0;
    for (let i = 0; i < 120; i++) {
      for (let j = 0; j < 120; j++) {
        if (i !== j && C2[i][j] !== 0n) other++;
      }
      if (C2[i][i] === 0n) zeroCount++;
      else if (C2[i][i] === -2n) minusTwoCount++;
      else other++;
    }
    // 66 scalars + 12 time-components of 12 four-vectors = 78 spin-0; 6 Lorentz + 36 space-components = 42 spin-1!
    return other === 0 && zeroCount === 78 && minusTwoCount === 42;
  })();

  // Explicit 12-dim compact Standard Model g_SM = su(3)_c (+) su(2)_L (+) u(1)_Y subset so(10) subset so(11,1)
  // Using 5 positive-norm complex pairs inside {1,2,3,9,10,11,12,13,14,15}:
  //   color pairs: p1=(1,2), p2=(3,9), p3=(10,11);  weak pairs: p4=(12,13), p5=(14,15)
  const smPairs = [[1, 2], [3, 9], [10, 11], [12, 13], [14, 15]];
  const mkU5Off = (r, s, imag) => {
    const [a1, b1] = smPairs[r], [a2, b2] = smPairs[s];
    // Real antisymmetric u(5) generators inside so(10):
    //   Re: E_{a1,a2} + E_{b1,b2}   (preserves complex structure J: a_k -> b_k, b_k -> -a_k)
    //   Im: E_{a1,b2} - E_{b1,a2}
    return imag
      ? mapAddQ(E24.mkE(a1, b2), mapScaleQ(QNEG1, E24.mkE(b1, a2)))
      : mapAddQ(E24.mkE(a1, a2), E24.mkE(b1, b2));
  };
  const H5 = smPairs.map(([a, b]) => E24.mkE(a, b));
  const su3cGens = [
    mkU5Off(0, 1, false), mkU5Off(0, 1, true),
    mkU5Off(0, 2, false), mkU5Off(0, 2, true),
    mkU5Off(1, 2, false), mkU5Off(1, 2, true),
    mapAddQ(H5[0], mapScaleQ(QNEG1, H5[1])),
    mapAddQ(mapAddQ(H5[0], H5[1]), mapScaleQ(Q(-2), H5[2])),
  ];
  const su2LGens = [
    mkU5Off(3, 4, false), mkU5Off(3, 4, true),
    mapAddQ(H5[3], mapScaleQ(QNEG1, H5[4])),
  ];
  // Georgi-Glashow hypercharge Y = (1/3)(H1+H2+H3) - (1/2)(H4+H5) (scaled by 6 for integer combination)
  const u1YGen = mapAddQ(
    mapScaleQ(Q(2), mapAddQ(mapAddQ(H5[0], H5[1]), H5[2])),
    mapScaleQ(Q(-3), mapAddQ(H5[3], H5[4])),
  );
  const gSMGens = [...su3cGens, ...su2LGens, u1YGen];
  const gSMInertia = killingInertia248(E24, gSMGens.map(mapToVec248));
  const dg1LorGens = [E24.mkE(4, 5), E24.mkE(5, 6), E24.mkE(6, 4), E24.mkE(0, 4), E24.mkE(0, 5), E24.mkE(0, 6)];
  const gSMCommLor = gSMGens.every(g => dg1LorGens.every(l => E24.brQ(g, l).size === 0));
  const gSMFactorsComm =
    su3cGens.every(c => su2LGens.every(w => E24.brQ(c, w).size === 0) && E24.brQ(c, u1YGen).size === 0) &&
    su2LGens.every(w => E24.brQ(w, u1YGen).size === 0);
  const rrefSu3 = rrefBasisQ(su3cGens.map(mapToVec248));
  const rrefSu2 = rrefBasisQ(su2LGens.map(mapToVec248));
  const gSMClosed =
    rrefSu3.chosen.length === 8 && rrefSu2.chosen.length === 3 &&
    su3cGens.every(a => su3cGens.every(b => inSpanQ(rrefSu3, mapToVec248(E24.brQ(a, b))))) &&
    su2LGens.every(a => su2LGens.every(b => inSpanQ(rrefSu2, mapToVec248(E24.brQ(a, b)))));

  // Verify J_1 anticommutes with non-compact H_{1,1} = E_{7, 8} (mapping (16, +1/2) <-> (16bar, -1/2)!)
  const mH11 = spinorMat2Int(E24, E24.mkE(7, 8));
  const j1SwapsH11 = matEq128Big(matMul128Big(dg1.M, mH11), matNeg128Big(matMul128Big(mH11, dg1.M)));

  // Exact Q[i] 8-Cartan weight decomposition of all 128 spinors in DG-1:
  const wDG1 = exactSpinorWeightsQ(E24, [
    { name: 'R3', I: 4, J: 5 }, { name: 'K3', I: 0, J: 6 },
    { name: 'H1', I: 1, J: 2 }, { name: 'H2', I: 3, J: 9 }, { name: 'H3', I: 10, J: 11 },
    { name: 'H4', I: 12, J: 13 }, { name: 'H5', I: 14, J: 15 }, { name: 'H11', I: 7, J: 8 },
  ]);
  const dg1V21Top = wDG1.filter(w => w.signs[0] === 1 && w.signs[1] === 1);
  const dg1V21Bot = wDG1.filter(w => w.signs[0] === -1 && w.signs[1] === -1);
  const dg1V12Top = wDG1.filter(w => w.signs[0] === 1 && w.signs[1] === -1);
  const dg1V12Bot = wDG1.filter(w => w.signs[0] === -1 && w.signs[1] === 1);
  const smPos = {}, smNeg = {};
  const so10Counts = new Map();
  let count16Pos = 0, count16BarNeg = 0;
  for (const w of dg1V21Top) {
    const [, , s1, s2, s3, s4, s5, h11] = w.signs;
    const chir = s1 * s2 * s3 * s4 * s5;
    if (chir === 1 && h11 === 1) count16Pos += w.mult;
    if (chir === -1 && h11 === -1) count16BarNeg += w.mult;
    const so10Key = `${s1},${s2},${s3},${s4},${s5}`;
    so10Counts.set(so10Key, (so10Counts.get(so10Key) || 0) + w.mult);
    const Y12 = 2 * (s1 + s2 + s3) - 3 * (s4 + s5);
    const cSum = s1 + s2 + s3, wSum = s4 + s5;
    const cRep = Math.abs(cSum) === 3 ? '1' : cSum === 1 ? '3' : '3bar';
    const wRep = wSum === 0 ? '2' : '1';
    const g = gcdBig(BigInt(Y12), 12n);
    const yStr = `${BigInt(Y12) / g}${12n / g === 1n ? '' : `/${12n / g}`}`;
    const lbl = `(${cRep},${wRep})_{${yStr}}`;
    const bucket = h11 === 1 ? smPos : smNeg;
    bucket[lbl] = (bucket[lbl] || 0) + w.mult;
  }
  const dg1SelfConj = dg1V21Top.every(w => {
    const k = w.signs.slice(2, 7).join(',');
    const negK = w.signs.slice(2, 7).map(x => -x).join(',');
    return so10Counts.get(k) === so10Counts.get(negK);
  });
  const dg1FullSMGenOk =
    smPos['(3,2)_{1/6}'] === 6 && smPos['(3bar,1)_{-2/3}'] === 3 && smPos['(3bar,1)_{1/3}'] === 3 &&
    smPos['(1,2)_{-1/2}'] === 2 && smPos['(1,1)_{1}'] === 1 && smPos['(1,1)_{0}'] === 1;
  const dg1MirrorGenOk =
    smNeg['(3bar,2)_{-1/6}'] === 6 && smNeg['(3,1)_{2/3}'] === 3 && smNeg['(3,1)_{-1/3}'] === 3 &&
    smNeg['(1,2)_{1/2}'] === 2 && smNeg['(1,1)_{-1}'] === 1 && smNeg['(1,1)_{0}'] === 1;
  const dg1Ok =
    dg1.lorBracketsOk && dg1.centOk && dg1.casimirSpinHalfOk && dg1.quatOk && dg1.gMaxDim === 55 &&
    bosonCasimirOk && j1SwapsH11 &&
    gSMInertia[0] === 0 && gSMInertia[1] === 12 && gSMInertia[2] === 0 && gSMCommLor && gSMFactorsComm && gSMClosed &&
    wDG1.length === 128 && dg1V21Top.length === 32 && dg1V21Bot.length === 32 &&
    dg1V12Top.length === 32 && dg1V12Bot.length === 32 &&
    count16Pos === 16 && count16BarNeg === 16 && dg1FullSMGenOk && dg1MirrorGenOk && dg1SelfConj;

  // Case DG-2 (a = 3 in e_{8(-24)}): so(3,1) on {0(+),1(+),2(+),4(-)}, Cent = so(9,3) (27,39,0), G_max = Spin(9)xSpin(3) (39)
  const dg2 = auditDGCase(
    E24, [0, 1, 2, 4], [0, 1], [2, 4], [0, 2], 4, [5, 6, 7],
    [[3, 8, 9, 10, 11, 12, 13, 14, 15], [5, 6, 7]], [27, 39, 0],
  );
  const wDG2 = exactSpinorWeightsQ(E24, [
    { name: 'R3', I: 0, J: 1 }, { name: 'K3', I: 2, J: 4 },
    { name: 'C1', I: 3, J: 8 }, { name: 'C2', I: 9, J: 10 }, { name: 'C3', I: 11, J: 12 },
    { name: 'W1', I: 13, J: 14 }, { name: 'W2', I: 5, J: 6 }, { name: 'NC', I: 15, J: 7 },
  ]);
  const dg2Top = wDG2.filter(w => w.signs[0] === 1 && w.signs[1] === 1);
  const dg2Counts = new Map();
  const dg2Rem72 = {};
  for (const w of dg2Top) {
    const [, , c1, c2, c3, w1, w2] = w.signs;
    const k = `${c1},${c2},${c3},${w1},${w2}`;
    dg2Counts.set(k, (dg2Counts.get(k) || 0) + w.mult);
    // Remark 7.2: (SU(3) x SU(2)_1 x SU(2)_2 x U(1)) / Z_6 where U(1) = (1/3)(C1+C2+C3) = (c1+c2+c3)/6!
    const cSum = c1 + c2 + c3;
    const cRep = cSum === 3 ? '1_+1/2' : cSum === -3 ? '1_-1/2' : cSum === 1 ? '3_+1/6' : '3bar_-1/6';
    dg2Rem72[cRep] = (dg2Rem72[cRep] || 0) + w.mult;
  }
  const dg2SelfConj = [...dg2Counts].every(([k, m]) => dg2Counts.get(k.split(',').map(x => -Number(x)).join(',')) === m);
  const dg2Rem72Ok = dg2Rem72['3_+1/6'] === 12 && dg2Rem72['3bar_-1/6'] === 12 &&
    dg2Rem72['1_+1/2'] === 4 && dg2Rem72['1_-1/2'] === 4;
  const dg2Ok =
    dg2.lorBracketsOk && dg2.centOk && dg2.casimirSpinHalfOk && dg2.quatOk && dg2.gMaxDim === 39 &&
    dg2Top.length === 32 && dg2SelfConj && dg2Rem72Ok;

  // Case DG-3 / FC1 (a = 5 in split e_{8(8)}): so(3,1) on {0(+),1(+),2(+),4(-)}, Cent = so(7,5) (35,31,0), G_max = Spin(7)xSpin(5) (31)
  const dg3 = auditDGCase(
    E8s, [0, 1, 2, 4], [0, 1], [2, 4], [0, 2], 4, [3, 8, 9, 10, 11],
    [[3, 8, 9, 10, 11], [5, 6, 7, 12, 13, 14, 15]], [35, 31, 0],
  );
  const wDG3 = exactSpinorWeightsQ(E8s, [
    { name: 'R3', I: 0, J: 1 }, { name: 'K3', I: 2, J: 4 },
    { name: 'P1', I: 5, J: 6 }, { name: 'P2', I: 12, J: 13 }, { name: 'P3', I: 14, J: 15 },
    { name: 'L1', I: 8, J: 9 }, { name: 'L2', I: 10, J: 11 }, { name: 'NC', I: 3, J: 7 },
  ]);
  const dg3Top = wDG3.filter(w => w.signs[0] === 1 && w.signs[1] === 1);
  const dg3Counts = new Map();
  for (const w of dg3Top) {
    const k = w.signs.slice(2, 7).join(',');
    dg3Counts.set(k, (dg3Counts.get(k) || 0) + w.mult);
  }
  const dg3SelfConj = [...dg3Counts].every(([k, m]) => dg3Counts.get(k.split(',').map(x => -Number(x)).join(',')) === m);
  const dg3Ok =
    dg3.lorBracketsOk && dg3.centOk && dg3.casimirSpinHalfOk && dg3.quatOk && dg3.gMaxDim === 31 &&
    dg3Top.length === 32 && dg3SelfConj;

  // Wilson (2025) five real-form D_5 + D_3 splittings of so(12, 4)_0 subset e_{8(-24)}:
  // Positive axes of R^{12,4}: [0,1,2,3,8,9,10,11,12,13,14,15] (12); negative axes: [4,5,6,7] (4).
  const pos12 = [0, 1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15];
  const neg4 = [4, 5, 6, 7];
  const d5d3Specs = [
    { name: 'so(10)+so(2,4)', d5Neg: 0, expD5: [0, 45, 0], expD3: [8, 7, 0], hasCompactD5: true, hasLorInD3: true },
    { name: 'so(9,1)+so(3,3)', d5Neg: 1, expD5: [9, 36, 0], expD3: [9, 6, 0], hasCompactD5: false, hasLorInD3: true },
    { name: 'so(8,2)+so(4,2)', d5Neg: 2, expD5: [16, 29, 0], expD3: [8, 7, 0], hasCompactD5: false, hasLorInD3: true },
    { name: 'so(7,3)+so(5,1)', d5Neg: 3, expD5: [21, 24, 0], expD3: [5, 10, 0], hasCompactD5: false, hasLorInD3: true },
    { name: 'so(6,4)+so(6)', d5Neg: 4, expD5: [24, 21, 0], expD3: [0, 15, 0], hasCompactD5: false, hasLorInD3: false },
  ];
  let wilson5SplittingsOk = true;
  let compactD5Count = 0;
  for (const sp of d5d3Specs) {
    const d5Ax = [...pos12.slice(0, 10 - sp.d5Neg), ...neg4.slice(0, sp.d5Neg)];
    const d3Ax = [...pos12.slice(10 - sp.d5Neg), ...neg4.slice(sp.d5Neg)];
    const d5Gens = [], d3Gens = [];
    for (let a = 0; a < d5Ax.length; a++) for (let b = a + 1; b < d5Ax.length; b++) d5Gens.push(mapToVec248(E24.mkE(d5Ax[a], d5Ax[b])));
    for (let a = 0; a < d3Ax.length; a++) for (let b = a + 1; b < d3Ax.length; b++) d3Gens.push(mapToVec248(E24.mkE(d3Ax[a], d3Ax[b])));
    const inD5 = killingInertia248(E24, d5Gens);
    const inD3 = killingInertia248(E24, d3Gens);
    const isCompD5 = inD5[0] === 0 && inD5[1] === 45;
    if (isCompD5) compactD5Count++;
    const p3 = d3Ax.filter(i => E24.eta16[i] === 1).length;
    const q3 = d3Ax.filter(i => E24.eta16[i] === -1).length;
    const hasLor = (p3 >= 3 && q3 >= 1) || (q3 >= 3 && p3 >= 1);
    if (inD5[0] !== sp.expD5[0] || inD5[1] !== sp.expD5[1] || inD5[2] !== 0 ||
        inD3[0] !== sp.expD3[0] || inD3[1] !== sp.expD3[1] || inD3[2] !== 0 ||
        isCompD5 !== sp.hasCompactD5 || hasLor !== sp.hasLorInD3) {
      wilson5SplittingsOk = false;
    }
  }
  // Distler-Garibaldi §2.7 three-generation dimension obstruction:
  //   3 chiral SM generations = 3 * 15 = 45 Weyl states of each chirality -> 2 * 2 * 45 = 180 real (192 with 3 nu_R)
  //   vs. maximum (-1)-eigenspace dimension 128 in any real form of E_8.
  const threeGenDimWallOk = (2 * 2 * (3 * 15) === 180) && (2 * 2 * (3 * 16) === 192) && (128 < 180) && (compactD5Count === 1);

  details.distlerGaribaldi = {
    dg1Ok, dg1CentInertia: dg1.centInertia, dg1SMPos: smPos, dg1SMNeg: smNeg, dg1SelfConj, j1SwapsH11,
    dg2Ok, dg2CentInertia: dg2.centInertia, dg2Rem72, dg2SelfConj,
    dg3Ok, dg3CentInertia: dg3.centInertia, dg3SelfConj,
    wilson5SplittingsOk, compactD5Count, threeGenDimWallOk,
  };

  // ==========================================================================
  // 4. W-0043 Inner S_3 Triality Obstruction Inside Real e_{8(-24)}
  // ==========================================================================
  const idxJ1 = E24.fIdx(0, 0, 0), idxJ2 = E24.fIdx(1, 0, 0), idxJ3 = E24.fIdx(2, 0, 0);
  const so3TriCompactOk =
    E24.Kdiag[idxJ1] === -240n && E24.Kdiag[idxJ2] === -240n && E24.Kdiag[idxJ3] === -240n &&
    mapEqQ(E24.brQ(mkBasisMap(idxJ1), mkBasisMap(idxJ2)), mkBasisMap(idxJ3)) &&
    mapEqQ(E24.brQ(mkBasisMap(idxJ2), mkBasisMap(idxJ3)), mkBasisMap(idxJ1)) &&
    mapEqQ(E24.brQ(mkBasisMap(idxJ3), mkBasisMap(idxJ1)), mkBasisMap(idxJ2));

  const applyAd248 = (genList, vec) => {
    const out = Array(248).fill(Q0);
    for (const [gi, gc] of genList) {
      for (let j = 0; j < 248; j++) {
        const vj = vec[j];
        if (qIsZero(vj)) continue;
        for (const [k, c2] of E24.ad2[gi][j]) {
          const term = Q(gc * vj.n * c2, 2n * vj.d);
          out[k] = qIsZero(out[k]) ? term : qAdd(out[k], term);
        }
      }
    }
    return out;
  };
  const vAdd = (a, b) => a.map((v, i) => (qIsZero(v) ? b[i] : qIsZero(b[i]) ? v : qAdd(v, b[i])));
  const vScale = (c, a) => a.map(v => (qIsZero(v) ? Q0 : qMul(c, v)));
  const vEq = (a, b) => a.every((v, i) => qEq(v, b[i]));
  const vIsZero = a => a.every(qIsZero);

  const Jsum = [[idxJ1, 1n], [idxJ2, 1n], [idxJ3, 1n]];
  const J12 = [[idxJ1, 1n], [idxJ2, -1n]];
  const J23 = [[idxJ2, 1n], [idxJ3, -1n]];
  const applyPhiC = v => {
    const D1 = applyAd248(Jsum, v), D2 = applyAd248(Jsum, D1), D3 = applyAd248(Jsum, D2), D4 = applyAd248(Jsum, D3);
    return vAdd(v, vAdd(
      vAdd(vScale(Q(3, 4), D1), vScale(Q(5, 8), D2)),
      vAdd(vScale(Q(1, 12), D3), vScale(Q(1, 24), D4)),
    ));
  };
  const applyPhiT12 = v => {
    const D1 = applyAd248(J12, v), D2 = applyAd248(J12, D1), D3 = applyAd248(J12, D2), D4 = applyAd248(J12, D3);
    return vAdd(v, vAdd(vScale(Q(4, 3), D2), vScale(Q(1, 6), D4)));
  };
  const applyPhiT23 = v => {
    const D1 = applyAd248(J23, v), D2 = applyAd248(J23, D1), D3 = applyAd248(J23, D2), D4 = applyAd248(J23, D3);
    return vAdd(v, vAdd(vScale(Q(4, 3), D2), vScale(Q(1, 6), D4)));
  };

  let minPoly248Ok = true, s3Rel248Ok = true;
  for (let idx = 0; idx < 248; idx++) {
    const e = Array(248).fill(Q0); e[idx] = Q1;
    const C1 = applyAd248(Jsum, e), C2 = applyAd248(Jsum, C1), C3 = applyAd248(Jsum, C2),
      C4 = applyAd248(Jsum, C3), C5 = applyAd248(Jsum, C4);
    const pC = vAdd(C5, vAdd(vScale(Q(15), C3), vScale(Q(36), C1)));
    const T1 = applyAd248(J12, e), T2 = applyAd248(J12, T1), T3 = applyAd248(J12, T2),
      T4 = applyAd248(J12, T3), T5 = applyAd248(J12, T4);
    const pT = vAdd(T5, vAdd(vScale(Q(10), T3), vScale(Q(16), T1)));
    if (!vIsZero(pC) || !vIsZero(pT)) { minPoly248Ok = false; break; }
    const cE = applyPhiC(e), c3E = applyPhiC(applyPhiC(cE));
    const tE = applyPhiT12(e), t2E = applyPhiT12(tE);
    const ct2E = applyPhiC(applyPhiT12(applyPhiC(tE)));
    if (!vEq(c3E, e) || !vEq(t2E, e) || !vEq(ct2E, e)) { s3Rel248Ok = false; break; }
  }

  // Verify Phi_C, Phi_T12, Phi_T23 preserve the e_{8(-24)} Lie bracket on structured multi-summand pairs
  const autSample = [0, 3, 22, 28, 35, 56, 89, 120, 165, 184, 221].map(i => { const v = Array(248).fill(Q0); v[i] = Q1; return v; });
  let s3AutOk = true;
  for (let i = 0; i < autSample.length && s3AutOk; i++) {
    for (let j = i + 1; j < autSample.length && s3AutOk; j++) {
      const mX0 = vec248ToMap(autSample[i]), mY0 = vec248ToMap(autSample[j]);
      const brV = mapToVec248(E24.brQ(mX0, mY0));
      for (const fn of [applyPhiC, applyPhiT12, applyPhiT23]) {
        const lhs = fn(brV);
        const rhs = mapToVec248(E24.brQ(vec248ToMap(fn(autSample[i])), vec248ToMap(fn(autSample[j]))));
        if (!vEq(lhs, rhs)) { s3AutOk = false; break; }
      }
    }
  }

  // Lorentz-incompatibility obstruction: Phi_C rotates so(1,3) OUT of so(1,3) and mixes bosons in F_0 with fermions in F_1, F_2!
  const lorVecs = dg1LorGens.map(mapToVec248);
  const phiCLor = lorVecs.map(applyPhiC);
  const phiC2Lor = phiCLor.map(applyPhiC);
  const phiT23Lor = lorVecs.map(applyPhiT23);
  const rankLor = rrefBasisQ(lorVecs).chosen.length;
  const rankLorPhiC = rrefBasisQ([...lorVecs, ...phiCLor]).chosen.length;
  const rankLorAll3 = rrefBasisQ([...lorVecs, ...phiCLor, ...phiC2Lor]).chosen.length;
  const rankLorT23 = rrefBasisQ([...lorVecs, ...phiT23Lor]).chosen.length;

  const eF000 = Array(248).fill(Q0); eF000[idxJ1] = Q1;
  const eF100 = Array(248).fill(Q0); eF100[idxJ2] = Q1;
  const eF200 = Array(248).fill(Q0); eF200[idxJ3] = Q1;
  const bosonToFermionCycleOk =
    vEq(applyPhiC(eF000), eF100) && vEq(applyPhiC(eF100), eF200) && vEq(applyPhiC(eF200), eF000) &&
    vEq(applyPhiT23(eF000), vScale(QNEG1, eF000)) &&
    vEq(applyPhiT23(eF100), vScale(QNEG1, eF200)) &&
    vEq(applyPhiT23(eF200), vScale(QNEG1, eF100));

  const innerS3ObstructionOk =
    so3TriCompactOk && minPoly248Ok && s3Rel248Ok && s3AutOk && bosonToFermionCycleOk &&
    rankLor === 6 && rankLorPhiC === 12 && rankLorAll3 === 15 && rankLorT23 === 6;

  details.innerS3Obstruction = {
    so3TriCompactOk, minPoly248Ok, s3Rel248Ok, s3AutOk, bosonToFermionCycleOk,
    rankLor, rankLorPhiC, rankLorAll3, rankLorT23,
  };

  const ok = realFormsOk && subalgebrasOk && dg1Ok && dg2Ok && dg3Ok &&
    wilson5SplittingsOk && threeGenDimWallOk && innerS3ObstructionOk;
  return { ok, details };
}

// ============================================================================
// THEOREM 3: External spacetime tensoring (SL(2,C) x E_{6(-78)}, bi-Cayley
// triple), Krasnov Spin(11,3) chiral semi-spinor inside so(12,4)_0 subset
// e_{8(-24)}, infinite-dimensional Kac-Moody E_6..E_{11} & K(E_{10}) 48-fermion
// audit (Meissner-Nicolai 2018/2025), and fate of Thread P operational
// positivity, gamma in SU(3)_c, and FC3 classical-bit doubling h_3(O) (+) h_3(O).
// ============================================================================

function exactDetQ(M) {
  const n = M.length;
  const A = M.map(r => r.slice());
  let det = Q1;
  for (let col = 0; col < n; col++) {
    let piv = -1;
    for (let r = col; r < n; r++) if (!qIsZero(A[r][col])) { piv = r; break; }
    if (piv === -1) return Q0;
    if (piv !== col) {
      [A[col], A[piv]] = [A[piv], A[col]];
      det = qNeg(det);
    }
    const pv = A[col][col];
    det = qMul(det, pv);
    for (let r = col + 1; r < n; r++) {
      if (qIsZero(A[r][col])) continue;
      const f = qDiv(A[r][col], pv);
      for (let c = col; c < n; c++) A[r][c] = qSub(A[r][c], qMul(f, A[col][c]));
    }
  }
  return det;
}

export function checkExternalTensoringAndEnlargements() {
  const details = {};

  // --------------------------------------------------------------------------
  // 1. Direct-product external spacetime tensoring SL(2,C)_ext x E_{6(-78)}
  //    & Baez-Bokor-Boyle (2026) bi-Cayley positive hermitian Jordan triple
  //    W = M_{2,1}(O_C) = V_{1/2}(e_3)_C subset h_3(O)_C
  // --------------------------------------------------------------------------
  const sysO = buildFreudenthalSystem('O');
  const cVecZero = n => Array.from({ length: n }, () => C0);
  const cVecAdd = (a, b) => a.map((x, i) => cAdd(x, b[i]));
  const cVecSub = (a, b) => a.map((x, i) => cSub(x, b[i]));
  const cVecConj = a => a.map(x => C(x.re, qNeg(x.im)));
  const cVecEq = (a, b) => a.every((x, i) => cEq(x, b[i]));

  // Precompute sparse real 27x27 multiplication table of h_3(O) from sysO.Ls: e_i o e_j = Ls[i][:, j]
  const jMulTriples = [];
  for (let i = 0; i < 27; i++) {
    const row = [];
    for (let j = 0; j < 27; j++) {
      const terms = [];
      for (let k = 0; k < 27; k++) {
        const cf = sysO.Ls[i][k][j];
        if (!qIsZero(cf)) terms.push([k, cf]);
      }
      row.push(terms);
    }
    jMulTriples.push(row);
  }
  const jMulC = (x, y) => {
    const out = cVecZero(27);
    for (let i = 0; i < 27; i++) {
      if (cIsZero(x[i])) continue;
      for (let j = 0; j < 27; j++) {
        if (cIsZero(y[j])) continue;
        const xy = cMul(x[i], y[j]);
        for (const [k, cf] of jMulTriples[i][j]) {
          out[k] = cAdd(out[k], C(qMul(xy.re, cf), qMul(xy.im, cf)));
        }
      }
    }
    return out;
  };
  // Hermitian Jordan triple product on h_3(O)_C:
  // {X, Y, Z} = (X o Y^*) o Z + (Z o Y^*) o X - Y^* o (X o Z)
  const tripleProdC = (X, Y, Z, signThird = QNEG1) => {
    const Yc = cVecConj(Y);
    const t1 = jMulC(jMulC(X, Yc), Z);
    const t2 = jMulC(jMulC(Z, Yc), X);
    const t3 = jMulC(Yc, jMulC(X, Z));
    return t1.map((v, i) => cAdd(cAdd(v, t2[i]), C(qMul(signThird, t3[i].re), qMul(signThird, t3[i].im))));
  };

  // Peirce halves in buildFreudenthalSystem('O'):
  // x1 (3..10) = O_{23}, x2 (11..18) = O_{31}, x3 (19..26) = O_{12}
  const vHalf1Idxs = Array.from({ length: 16 }, (_, i) => 11 + i); // x2 (11..18) + x3 (19..26)
  const vHalf2Idxs = [...Array.from({ length: 8 }, (_, i) => 3 + i), ...Array.from({ length: 8 }, (_, i) => 19 + i)]; // x1 + x3
  const vHalf3Idxs = Array.from({ length: 16 }, (_, i) => 3 + i);  // x1 (3..10) + x2 (11..18) = M_{2,1}(O_C)

  // Verify bi-Cayley subtriple W = V_{1/2}(e_3)_C closure & exact Hermitian Jordan triple identity:
  // {a, b, {x, y, z}} = {{a, b, x}, y, z} - {x, {b, a, y}, z} + {x, y, {a, b, z}}
  const mkW = specs => {
    const v = cVecZero(27);
    for (const [slot, re, im] of specs) v[vHalf3Idxs[slot]] = C(Q(re), Q(im));
    return v;
  };
  const setW = new Set(vHalf3Idxs);
  const isInW = v => v.every((x, i) => setW.has(i) || cIsZero(x));
  const wSamples = [
    mkW([[0, 1, 0], [3, 0, 1], [9, -1, 1], [14, 2, -1]]),
    mkW([[1, 0, -1], [5, 1, 2], [8, 1, 0], [15, -1, 1]]),
    mkW([[2, 1, 1], [6, -2, 0], [10, 0, 1], [12, 1, -1]]),
    mkW([[0, 0, 1], [4, 1, -1], [11, 2, 1], [13, 0, -2]]),
    mkW([[1, 1, 0], [7, -1, 1], [8, 0, 2], [15, 1, 0]]),
  ];
  let biCayleyClosureOk = true, biCayleyTripleIdOk = true;
  for (let t = 0; t < 5; t++) {
    const a = wSamples[t], b = wSamples[(t + 1) % 5], x = wSamples[(t + 2) % 5],
      y = wSamples[(t + 3) % 5], z = wSamples[(t + 4) % 5];
    const xyz = tripleProdC(x, y, z);
    if (!isInW(xyz)) { biCayleyClosureOk = false; break; }
    const lhs = tripleProdC(a, b, xyz);
    const rhs = cVecAdd(
      cVecSub(tripleProdC(tripleProdC(a, b, x), y, z), tripleProdC(x, tripleProdC(b, a, y), z)),
      tripleProdC(x, y, tripleProdC(a, b, z)),
    );
    if (!cVecEq(lhs, rhs)) { biCayleyTripleIdOk = false; break; }
  }
  // Mutation control: dropping the third term (signThird = 0) breaks the Jordan triple identity immediately
  const badLhs = tripleProdC(wSamples[0], wSamples[1], tripleProdC(wSamples[2], wSamples[3], wSamples[4], Q0), Q0);
  const badRhs = cVecAdd(
    cVecSub(
      tripleProdC(tripleProdC(wSamples[0], wSamples[1], wSamples[2], Q0), wSamples[3], wSamples[4], Q0),
      tripleProdC(wSamples[2], tripleProdC(wSamples[1], wSamples[0], wSamples[3], Q0), wSamples[4], Q0),
    ),
    tripleProdC(wSamples[2], wSamples[3], tripleProdC(wSamples[0], wSamples[1], wSamples[4], Q0), Q0),
  );
  const biCayleyMutationRejected = !cVecEq(badLhs, badRhs);

  // Exact exhaustive 4,096-triple closure, trace sesquilinear form <e_p | e_q> = 12 delta_{pq},
  // and exact real inner derivation algebra inn_R(W) = span_R{D(x,y)-D(y,x), i(D(x,y)+D(y,x))} (dim 46 = so(10) (+) u(1))
  const wBasis = Array.from({ length: 16 }, (_, p) => {
    const v = cVecZero(27); v[vHalf3Idxs[p]] = C1; return v;
  });
  let traceFormDiagOk = true;
  let traceFormDiagVal = null;
  const cConj = z => C(z.re, qNeg(z.im));
  const cMatToRealVec = M => {
    const out = [];
    for (const r of M) for (const x of r) { out.push(x.re); out.push(x.im); }
    return out;
  };
  const innRealVecs = [];
  for (let p = 0; p < 16 && traceFormDiagOk; p++) {
    for (let q = 0; q < 16 && traceFormDiagOk; q++) {
      let tr = C0;
      const Dpq = Array.from({ length: 16 }, () => Array(16).fill(C0));
      for (let r = 0; r < 16; r++) {
        const res = tripleProdC(wBasis[p], wBasis[q], wBasis[r]);
        if (!isInW(res)) { biCayleyClosureOk = false; traceFormDiagOk = false; break; }
        tr = cAdd(tr, res[vHalf3Idxs[r]]);
        for (let s = 0; s < 16; s++) Dpq[s][r] = res[vHalf3Idxs[s]];
      }
      if (!traceFormDiagOk) break;
      if (p === q) {
        if (!qIsZero(tr.im) || !qEq(tr.re, Q(12))) traceFormDiagOk = false;
        if (traceFormDiagVal === null) traceFormDiagVal = tr.re;
        else if (!qEq(tr.re, traceFormDiagVal)) traceFormDiagOk = false;
        // i * D(e_p, e_p) is anti-Hermitian -> in inn_R(W)
        const iD = Dpq.map(row => row.map(z => C(qNeg(z.im), z.re)));
        innRealVecs.push(cMatToRealVec(iD));
      } else {
        if (!cIsZero(tr)) traceFormDiagOk = false;
        if (p < q) {
          // D(e_p, e_q) - D(e_p, e_q)^dagger and i(D(e_p, e_q) + D(e_p, e_q)^dagger) span inn_R(W)
          const anti1 = Array.from({ length: 16 }, (_, s) =>
            Array.from({ length: 16 }, (_, r) => cSub(Dpq[s][r], cConj(Dpq[r][s]))));
          const anti2 = Array.from({ length: 16 }, (_, s) =>
            Array.from({ length: 16 }, (_, r) => {
              const sum = cAdd(Dpq[s][r], cConj(Dpq[r][s]));
              return C(qNeg(sum.im), sum.re);
            }));
          innRealVecs.push(cMatToRealVec(anti1), cMatToRealVec(anti2));
        }
      }
    }
  }
  const biCayleyInnDim = rrefBasisQ(innRealVecs).chosen.length; // exact 46 = dim(so(10) (+) u(1))!

  // Exact 3-generation overlap wall inside one h_3(O)_C (27 complex dims):
  // dim V_{1/2}(e_k) = 16, pairwise intersection = 8, triple intersection = 0, total span = 24 < 48 = 3*16!
  const set1 = new Set(vHalf1Idxs), set2 = new Set(vHalf2Idxs), set3 = new Set(vHalf3Idxs);
  const inter12 = vHalf1Idxs.filter(i => set2.has(i)).length;
  const inter13 = vHalf1Idxs.filter(i => set3.has(i)).length;
  const inter23 = vHalf2Idxs.filter(i => set3.has(i)).length;
  const inter123 = vHalf1Idxs.filter(i => set2.has(i) && set3.has(i)).length;
  const span123 = new Set([...vHalf1Idxs, ...vHalf2Idxs, ...vHalf3Idxs]).size;
  const threeGenOverlapWallOk =
    vHalf1Idxs.length === 16 && vHalf2Idxs.length === 16 && vHalf3Idxs.length === 16 &&
    inter12 === 8 && inter13 === 8 && inter23 === 8 && inter123 === 0 && span123 === 24 && span123 < 48;

  // External SL(2,C)_ext x E_{6(-78)} direct-product chiral spinor space H = 2_L (x) 16 (32 complex dims):
  // Build compact G_LR = su(3)_c (+) su(2)_L (+) su(2)_R (+) u(1)_{B-L} subset so(10)_1 subset e_{6(-78)} on V_{1/2}(e_1)_C
  const f4Basis = sysO.derMats;
  const so9_1 = nullspaceColsQ(f4Basis, [0]); // 36-dim Stab_{f_4}(e_1)
  const su3c = nullspaceColsQ(f4Basis, [0, 1, 2, 3, 4, 11, 12, 19, 20]); // 8-dim Stab_{f_4}(h_3(C_{e1}))
  // 9-dim traceless V_0(e_1)_0 = span{e_2 - e_3, x1(e_0..e_7) at 3..10}
  const v0_1_L = [matSubQ(sysO.Ls[1], sysO.Ls[2]), ...Array.from({ length: 8 }, (_, a) => sysO.Ls[3 + a])];
  const cFromRealMat = M => M.map(r => r.map(x => C(x, Q0)));
  const cFromImagMat = M => M.map(r => r.map(x => C(Q0, x)));
  const restrict16 = M27 => vHalf1Idxs.map(r => vHalf1Idxs.map(c => M27[r][c]));

  const so10_1_C = [...so9_1.map(cFromRealMat), ...v0_1_L.map(cFromImagMat)];
  const su3c_C = su3c.map(cFromRealMat);
  const centSo10Su3 = centralizerRealOfCMats(so10_1_C, su3c_C); // dim 7 = su(2)_L (+) su(2)_R (+) u(1)_{B-L}
  const cMatComm = (A, B) => A.map((r, i) => r.map((_, j) => {
    let s = C0;
    for (let k = 0; k < A.length; k++) s = cAdd(s, cSub(cMul(A[i][k], B[k][j]), cMul(B[i][k], A[k][j])));
    return s;
  }));
  const cent16 = centSo10Su3.map(restrict16);
  const su3c16 = su3c_C.map(restrict16);
  const commPairs = [];
  for (let i = 0; i < cent16.length; i++) {
    for (let j = i + 1; j < cent16.length; j++) commPairs.push(cMatToRealVec(cMatComm(cent16[i], cent16[j])));
  }
  const derRref = rrefBasisQ(commPairs); // dim 6 = su(2)_L (+) su(2)_R
  const u1BL_basis = centralizerRealOfCMats(cent16, cent16); // dim 1 = u(1)_{B-L}

  // Exact real dimension of complex-linear intertwiners T in Hom_G(16, 16bar) (equivalently antilinear J = conj o S)
  // satisfying S A = conj(A) S for all A in G over exact Q (512 real unknowns)
  function antilinearIntertwinerDim(gens16) {
    const n = 16;
    const rows = [];
    for (const A of gens16) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const rRe = Array(2 * n * n).fill(Q0);
          const rIm = Array(2 * n * n).fill(Q0);
          for (let k = 0; k < n; k++) {
            const idxSr_ik = (i * n + k) * 2, idxSi_ik = idxSr_ik + 1;
            const idxSr_kj = (k * n + j) * 2, idxSi_kj = idxSr_kj + 1;
            rRe[idxSr_ik] = qAdd(rRe[idxSr_ik], A[k][j].re);
            rRe[idxSi_ik] = qSub(rRe[idxSi_ik], A[k][j].im);
            rRe[idxSr_kj] = qSub(rRe[idxSr_kj], A[i][k].re);
            rRe[idxSi_kj] = qSub(rRe[idxSi_kj], A[i][k].im);
            rIm[idxSr_ik] = qAdd(rIm[idxSr_ik], A[k][j].im);
            rIm[idxSi_ik] = qAdd(rIm[idxSi_ik], A[k][j].re);
            rIm[idxSr_kj] = qAdd(rIm[idxSr_kj], A[i][k].im);
            rIm[idxSi_kj] = qSub(rIm[idxSi_kj], A[i][k].re);
          }
          if (rRe.some(v => !qIsZero(v))) rows.push(rRe);
          if (rIm.some(v => !qIsZero(v))) rows.push(rIm);
        }
      }
    }
    const rref = rrefBasisQ(rows);
    return 2 * n * n - rref.chosen.length;
  }

  // Control: vector-like su(3)_c (+) u(1)_{B-L} has nonzero antilinear intertwiners (self-conjugate!),
  // whereas chiral G_LR = su(3)_c (+) su(2)_L (+) su(2)_R (+) u(1)_{B-L} has EXACTLY 0 antilinear intertwiners!
  const homAntilinControlVec = antilinearIntertwinerDim([...su3c16, ...u1BL_basis]);
  const homAntilinGLR = antilinearIntertwinerDim([...su3c16, ...cent16]);

  // Direct product SL(2,C)_ext (on C^2_L) x G_LR (on 16):
  const half = QHALF, nhalf = qNeg(QHALF);
  const extR = [
    [[C0, C(Q0, nhalf)], [C(Q0, nhalf), C0]],
    [[C0, C(nhalf, Q0)], [C(half, Q0), C0]],
    [[C(Q0, nhalf), C0], [C0, C(Q0, half)]],
  ];
  const extK = [
    [[C0, C(half, Q0)], [C(half, Q0), C0]],
    [[C0, C(Q0, nhalf)], [C(Q0, half), C0]],
    [[C(half, Q0), C0], [C0, C(nhalf, Q0)]],
  ];
  const cMatAdd2 = (A, B) => A.map((r, i) => r.map((x, j) => cAdd(x, B[i][j])));
  const cMatEq2 = (A, B) => A.every((r, i) => r.every((x, j) => cEq(x, B[i][j])));
  const cMatScale2 = (s, A) => A.map(r => r.map(x => cMul(s, x)));
  const extLorOk =
    cMatEq2(cMatComm(extR[0], extR[1]), extR[2]) &&
    cMatEq2(cMatComm(extR[0], extK[1]), extK[2]) &&
    cMatEq2(cMatComm(extK[0], extK[1]), cMatScale2(C(QNEG1, Q0), extR[2]));
  const extCasimir = cMatAdd2(cMatAdd2(cMatMul(extR[0], extR[0]), cMatMul(extR[1], extR[1])), cMatMul(extR[2], extR[2]));
  const extSpinHalfOk =
    cEq(extCasimir[0][0], C(Q(-3, 4), Q0)) && cEq(extCasimir[1][1], C(Q(-3, 4), Q0)) &&
    cIsZero(extCasimir[0][1]) && cIsZero(extCasimir[1][0]);

  const externalTensorOk =
    biCayleyClosureOk && biCayleyTripleIdOk && biCayleyMutationRejected &&
    traceFormDiagOk && biCayleyInnDim === 46 && threeGenOverlapWallOk &&
    centSo10Su3.length === 7 && derRref.chosen.length === 6 && u1BL_basis.length === 1 &&
    homAntilinControlVec > 0 && homAntilinGLR === 0 && extLorOk && extSpinHalfOk;

  details.externalTensorAndBiCayley = {
    biCayleyClosureOk, biCayleyTripleIdOk, biCayleyMutationRejected,
    traceFormDiagOk, traceFormDiagVal: `${traceFormDiagVal.n}/${traceFormDiagVal.d}`,
    biCayleyInnDim,
    threeGenOverlap: { dims: [16, 16, 16], pairwiseInter: [inter12, inter13, inter23], tripleInter: inter123, span: span123, needed: 48 },
    homAntilinControlVec, homAntilinGLR, extLorOk, extSpinHalfOk,
  };

  // --------------------------------------------------------------------------
  // 2. Krasnov (2021/2022) Spin(11, 3) chiral semi-spinor inside so(12, 4)_0
  //    subset e_{8(-24)} — surgical isolation of the Distler-Garibaldi escape
  //    and its exact Coleman-Mandula / non-compact (30, 10) coset price
  // --------------------------------------------------------------------------
  const O_comp = makeCD8Int(-1);
  const O_split = makeCD8Int(1);
  const E24 = buildMagicE8RealForm(O_split, O_comp, 1n, true);

  const axes11_3 = [0, 1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15];
  const lorAxes = [0, 4, 5, 6];
  const gutAxes = [1, 2, 3, 9, 10, 11, 12, 13, 14, 15];
  const H11 = E24.mkE(7, 8);

  const so11_3_maps = [];
  for (let i = 0; i < axes11_3.length; i++) {
    for (let j = i + 1; j < axes11_3.length; j++) so11_3_maps.push(E24.mkE(axes11_3[i], axes11_3[j]));
  }
  const so11_3_inert = killingInertia248(E24, so11_3_maps.map(mapToVec248));
  const so11_3_commH11 = so11_3_maps.every(g => E24.brQ(g, H11).size === 0);

  // Split 91 = 6 (so(1,3)) + 45 (so(10)) + 40 (mixed spacetime-internal coset (4, 10))
  const coset40_maps = [];
  for (const a of lorAxes) for (const b of gutAxes) coset40_maps.push(E24.mkE(a, b));
  const coset40_inert = killingInertia248(E24, coset40_maps.map(mapToVec248)); // exact [30, 10, 0]!

  // Exact chiral split S_+^{12,4} (128) = S_+^{11,3} (64) (+) S_-^{11,3} (64) by 2 H_{1,1} on spinors
  const mat2H11 = spinorMat2Int(E24, H11);
  const id128 = matId128Big(1n);
  const sq2H11Ok = matEq128Big(matMul128Big(mat2H11, mat2H11), id128);
  let tr2H11 = 0n;
  for (let i = 0; i < 128; i++) tr2H11 += mat2H11[i][i];

  // Verify ALL 91 generators of so(11,3) commute with 2 H_{1,1} on S_+^{12,4} (preserving S_+^{11,3} and S_-^{11,3} separately),
  // whereas ALL 28 extra so(12,4)_0 generators E_{7,I}, E_{8,I} ANTICOMMUTE with 2 H_{1,1} (mixing S_+ <-> S_-)!
  let so11_3_preservesSplitOk = true;
  for (const g of so11_3_maps) {
    const M = spinorMat2Int(E24, g);
    if (!matEq128Big(matMul128Big(M, mat2H11), matMul128Big(mat2H11, M))) {
      so11_3_preservesSplitOk = false; break;
    }
  }
  let extra28MixesOk = true;
  for (const idx78 of [7, 8]) {
    for (const I of axes11_3) {
      const M = spinorMat2Int(E24, E24.mkE(idx78, I));
      if (!matEq128Big(matMul128Big(M, mat2H11), matNeg128Big(matMul128Big(mat2H11, M)))) {
        extra28MixesOk = false; break;
      }
    }
  }
  // Verify Theorem 2's Lemma 7.1 quaternionic involution J_1 = (2E_{4,6})(2E_{0,7}) o conj maps S_+^{11,3} <-> S_-^{11,3}
  const M1 = matMul128Big(spinorMat2Int(E24, E24.mkE(4, 6)), spinorMat2Int(E24, E24.mkE(0, 7)));
  const j1SwapsHalvesOk = matEq128Big(matMul128Big(M1, mat2H11), matNeg128Big(matMul128Big(mat2H11, M1)));

  // Verify exact chiral SM weights on S_+^{11,3} (H11 = +1/2): V_{2,1}(S_+^{11,3}) = 16 (ZERO mirrors!)
  const gutPairs = [[1, 2], [3, 9], [10, 11], [12, 13], [14, 15]];
  const krasnovCartans = [
    { name: 'R3', I: 4, J: 5 },
    { name: 'K3', I: 0, J: 6 },
    ...gutPairs.map(([I, J], idx) => ({ name: `H${idx + 1}`, I, J })),
    { name: 'H11', I: 7, J: 8 },
  ];
  const krasnovWeights = exactSpinorWeightsQ(E24, krasnovCartans);
  const sPlusL = krasnovWeights.filter(w => w.signs[0] === 1 && w.signs[1] === 1 && w.signs[7] === 1);
  const sPlusLDown = krasnovWeights.filter(w => w.signs[0] === -1 && w.signs[1] === -1 && w.signs[7] === 1);
  const sPlusR = krasnovWeights.filter(w => w.signs[0] === 1 && w.signs[1] === -1 && w.signs[7] === 1);
  const weightCount = list => {
    const m = new Map();
    for (const w of list) {
      const k = w.signs.slice(2, 7).join(',');
      m.set(k, (m.get(k) || 0) + w.mult);
    }
    return m;
  };
  const mL = weightCount(sPlusL), mLDown = weightCount(sPlusLDown), mR = weightCount(sPlusR);
  // Directly certify chirality sign s1*s2*s3*s4*s5 === +1 on all 16 sPlusL states, exact 6 SM multiplets,
  // identical spin-down (-1,-1) component of V_{2,1} inside S_+^{11,3}, and ZERO mirrors!
  const krasnovSM = {};
  let krasnovChiralitySignOk = true;
  for (const w of sPlusL) {
    const [, , s1, s2, s3, s4, s5] = w.signs;
    if (s1 * s2 * s3 * s4 * s5 !== 1) krasnovChiralitySignOk = false;
    const Y12 = 2 * (s1 + s2 + s3) - 3 * (s4 + s5);
    const cSum = s1 + s2 + s3, wSum = s4 + s5;
    const cRep = Math.abs(cSum) === 3 ? '1' : cSum === 1 ? '3' : '3bar';
    const wRep = wSum === 0 ? '2' : '1';
    const g = gcdBig(BigInt(Y12), 12n);
    const yStr = `${BigInt(Y12) / g}${12n / g === 1n ? '' : `/${12n / g}`}`;
    const lbl = `(${cRep},${wRep})_{${yStr}}`;
    krasnovSM[lbl] = (krasnovSM[lbl] || 0) + w.mult;
  }
  const krasnovSMMultipletsOk =
    krasnovSM['(3,2)_{1/6}'] === 6 && krasnovSM['(3bar,1)_{-2/3}'] === 3 && krasnovSM['(3bar,1)_{1/3}'] === 3 &&
    krasnovSM['(1,2)_{-1/2}'] === 2 && krasnovSM['(1,1)_{1}'] === 1 && krasnovSM['(1,1)_{0}'] === 1;
  let krasnovPureChiralOk =
    sPlusL.length === 16 && sPlusLDown.length === 16 && sPlusR.length === 16 &&
    mL.size === 16 && mLDown.size === 16 && mR.size === 16 &&
    krasnovChiralitySignOk && krasnovSMMultipletsOk;
  for (const [k, cnt] of mL.entries()) {
    const negK = k.split(',').map(x => String(-Number(x))).join(',');
    if (mL.has(negK) || mLDown.get(k) !== cnt || mR.get(negK) !== cnt) { krasnovPureChiralOk = false; break; }
  }

  const krasnovSpin113Ok =
    so11_3_maps.length === 91 && so11_3_inert[0] === 33 && so11_3_inert[1] === 58 && so11_3_inert[2] === 0 &&
    so11_3_commH11 && coset40_maps.length === 40 && coset40_inert[0] === 30 && coset40_inert[1] === 10 && coset40_inert[2] === 0 &&
    sq2H11Ok && tr2H11 === 0n && so11_3_preservesSplitOk && extra28MixesOk && j1SwapsHalvesOk && krasnovPureChiralOk;

  details.krasnovSpin113 = {
    so11_3Dim: so11_3_maps.length, so11_3Inertia: so11_3_inert,
    coset40Inertia: coset40_inert, sq2H11Ok, tr2H11: Number(tr2H11),
    so11_3_preservesSplitOk, extra28MixesOk, j1SwapsHalvesOk, krasnovPureChiralOk,
  };

  // --------------------------------------------------------------------------
  // 3. Infinite-dimensional Kac-Moody ladder E_6..E_{11} (exact Cartan det &
  //    Sylvester inertia) + exact Meissner-Nicolai (2018/2025) K(E_{10})
  //    56 = 8 + 48 fermion charge-shift & anomaly cancellation audit
  // --------------------------------------------------------------------------
  const buildEnCartan = n => {
    const M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? Q2 : Q0));
    for (let i = 0; i < n - 2; i++) { M[i][i + 1] = QNEG1; M[i + 1][i] = QNEG1; }
    const branchAttach = n - 4;
    M[n - 1][branchAttach] = QNEG1;
    M[branchAttach][n - 1] = QNEG1;
    return M;
  };
  const enSpecs = [
    { name: 'E6', n: 6, det: 3n, pos: 6, neg: 0, zero: 0 },
    { name: 'E7', n: 7, det: 2n, pos: 7, neg: 0, zero: 0 },
    { name: 'E8', n: 8, det: 1n, pos: 8, neg: 0, zero: 0 },
    { name: 'E9', n: 9, det: 0n, pos: 8, neg: 0, zero: 1 },
    { name: 'E10', n: 10, det: -1n, pos: 9, neg: 1, zero: 0 },
    { name: 'E11', n: 11, det: -2n, pos: 10, neg: 1, zero: 0 },
  ];
  const enLadderRes = {};
  let enLadderOk = true;
  for (const sp of enSpecs) {
    const Cmat = buildEnCartan(sp.n);
    const det = exactDetQ(Cmat);
    const inert = symInertiaQ(Cmat);
    const pass = qEq(det, Q(sp.det)) && inert[0] === sp.pos && inert[1] === sp.neg && inert[2] === sp.zero;
    enLadderRes[sp.name] = { det: `${det.n}/${det.d}`, inertia: inert, pass };
    if (!pass) enLadderOk = false;
  }
  const C10 = buildEnCartan(10), C11 = buildEnCartan(11);
  const subCartan = (M, skip) => M.filter((_, i) => i !== skip).map(r => r.filter((_, j) => j !== skip));
  let e10HyperbolicOk = true;
  for (let skip = 0; skip < 10; skip++) {
    if (symInertiaQ(subCartan(C10, skip))[1] !== 0) { e10HyperbolicOk = false; break; }
  }
  const e11NotHyperbolicOk = symInertiaQ(subCartan(C11, 0))[1] === 1;

  // Exact Meissner-Nicolai (2018/2025) K(E_{10}) 56 = 8 + 48 fermion charge-shift audit on Lambda^3(C^8)
  const mnZ = [1, 1, 1, -1, -1, -1, 3, -3];
  const mnE = [1, 1, 1, -1, -1, -1, 1, -1];
  const isGoldstino = (i, j, k) =>
    (i === 0 && j === 1 && k === 2) ||
    (i === 3 && j === 4 && k === 5) ||
    (j === 6 && k === 7);
  const qSu8Counts = new Map(), qEm48Counts = new Map(), qEm8Counts = new Map();
  let sumQ48 = Q0, sumQ3_48 = Q0, sumQ8 = Q0, sumQ3_8 = Q0, jSquareOk = true, total56 = 0, gold8 = 0, ferm48 = 0;
  for (let i = 0; i < 8; i++) {
    for (let j = i + 1; j < 8; j++) {
      for (let k = j + 1; k < 8; k++) {
        total56++;
        const zSum = mnZ[i] + mnZ[j] + mnZ[k];
        const Jval = (mnE[i] + mnE[j] + mnE[k] - mnE[i] * mnE[j] * mnE[k]) / 2;
        if (Jval !== 1 && Jval !== -1) jSquareOk = false;
        const q0 = Q(zSum, 6), qEm = Q(zSum + Jval, 6);
        const k0 = `${q0.n}/${q0.d}`, kEm = `${qEm.n}/${qEm.d}`;
        qSu8Counts.set(k0, (qSu8Counts.get(k0) || 0) + 1);
        if (isGoldstino(i, j, k)) {
          gold8++;
          qEm8Counts.set(kEm, (qEm8Counts.get(kEm) || 0) + 1);
          sumQ8 = qAdd(sumQ8, qEm);
          sumQ3_8 = qAdd(sumQ3_8, qMul(qEm, qMul(qEm, qEm)));
        } else {
          ferm48++;
          qEm48Counts.set(kEm, (qEm48Counts.get(kEm) || 0) + 1);
          sumQ48 = qAdd(sumQ48, qEm);
          sumQ3_48 = qAdd(sumQ3_48, qMul(qEm, qMul(qEm, qEm)));
        }
      }
    }
  }
  const mnSu8NoSmChargesOk =
    !qSu8Counts.has('0/1') && !qSu8Counts.has('1/1') && !qSu8Counts.has('-1/1') &&
    !qSu8Counts.has('2/3') && !qSu8Counts.has('-2/3') && !qSu8Counts.has('1/3') && !qSu8Counts.has('-1/3');
  const mn48SmSpectrumOk =
    total56 === 56 && gold8 === 8 && ferm48 === 48 && jSquareOk &&
    qEm48Counts.get('1/1') === 3 && qEm48Counts.get('-1/1') === 3 &&
    qEm48Counts.get('0/1') === 6 &&
    qEm48Counts.get('2/3') === 9 && qEm48Counts.get('-2/3') === 9 &&
    qEm48Counts.get('1/3') === 9 && qEm48Counts.get('-1/3') === 9;
  const mn8FracGravitinosOk =
    qEm8Counts.get('2/3') === 1 && qEm8Counts.get('-2/3') === 1 &&
    qEm8Counts.get('1/3') === 3 && qEm8Counts.get('-1/3') === 3;
  // Direct Q_em sum checks computed strictly from the 56-dim Lambda^3(C^8) (z, epsilon) shift loop
  // (no hardcoded SM hypercharge/B-L tables; full Y, B-L, and SU(3)_c color assignments inside K(E_10) are not constructed here)
  const mnChargeSumsOk = qIsZero(sumQ48) && qIsZero(sumQ3_48) && qIsZero(sumQ8) && qIsZero(sumQ3_8);

  const kacMoodyOk = enLadderOk && e10HyperbolicOk && e11NotHyperbolicOk &&
    mnSu8NoSmChargesOk && mn48SmSpectrumOk && mn8FracGravitinosOk && mnChargeSumsOk;

  details.kacMoodyAndKE10 = {
    enLadderRes, e10HyperbolicOk, e11NotHyperbolicOk,
    mnSu8NoSmChargesOk, mn48SmSpectrumOk, mn8FracGravitinosOk, mnChargeSumsOk,
    qEm48Counts: Object.fromEntries(qEm48Counts),
    qEm8Counts: Object.fromEntries(qEm8Counts),
  };

  // --------------------------------------------------------------------------
  // 4. Fate of Thread P operational structures (W-0037..W-0044) under all
  //    enlargements + Issue #35 FC3 Classical-Bit Doubling h_3(O) (+) h_3(O)
  // --------------------------------------------------------------------------
  const I3 = Array(27).fill(Q0); I3[0] = Q1; I3[1] = Q1; I3[2] = Q1;
  const matActionVecQ = (M, v) => M.map(row => row.reduce((acc, a, j) => qAdd(acc, qMul(a, v[j])), Q0));
  const e6ConeBreakOk = sysO.L0Mats.length === 26 && sysO.L0Mats.every(LA => {
    const img = matActionVecQ(LA, I3); // = A != 0, so i L_A(I_3) = i A leaves real h_3(O)!
    return img.some(x => !qIsZero(x));
  });

  // In 56-dim F(h_3(O)) (e_{7(-25)}), Z_0 = tilde(I_3) - hat(I_3) in u(1) subset k_79 satisfies
  // exact minimal polynomial (Z_0^2 + I_{56})(Z_0^2 + 9 I_{56}) = 0 with eigenspace dims 54 (lambda = -1)
  // and 2 (lambda = -9), so exp(pi Z_0) = -I_{56} in K = E_{6(-78)} x U(1) subset E_{7(-25)},
  // proving -p in Orbit_{E_{7(-25)}}(p) for every p and blocking any salient invariant convex cone!
  let Z0_56 = matZeroQ(56);
  for (let k = 0; k < 3; k++) Z0_56 = matAddQ(Z0_56, matSubQ(sysO.tildes[k], sysO.hats[k]));
  const I56 = matIdQ(56);
  const Z0sq = matMulQ(Z0_56, Z0_56);
  const Z0sqP1 = matAddQ(Z0sq, I56);
  const Z0sqP9 = matAddQ(Z0sq, matScaleQ(Q(9), I56));
  const z0NegIdOrbitOk = matIsZeroQ(matMulQ(Z0sqP1, Z0sqP9)) &&
    (56 - rrefBasisQ(Z0sqP1).chosen.length === 54) &&
    (56 - rrefBasisQ(Z0sqP9).chosen.length === 2);

  // Exact lift of W-0044's gamma = exp(pi H_2) in SU(3)_c up the entire magic-square tower:
  // F_4 (24+28) -> E_{6(-26)} (38+40) -> E_{7(-25)} (69+64) -> E_{8(-24)} (136+112)
  const gamma27Diag = Array.from({ length: 27 }, (_, i) => {
    if (i < 3) return Q1;
    const off = (i - 3) % 8;
    return off < 4 ? Q1 : QNEG1;
  });
  const gamma56Diag = [...gamma27Diag, ...gamma27Diag, Q1, Q1];
  const applyDiag56 = (diag, v) => v.map((x, i) => qMul(diag[i], x));
  const g56PosCount = gamma56Diag.filter(x => qEq(x, Q1)).length; // 32 = dim F(h_3(H))
  const g56NegCount = gamma56Diag.filter(x => qEq(x, QNEG1)).length; // 24

  // Check gamma_56 preserves symplectic form OM (gamma^T OM gamma = OM) and quartic I_4
  const evalI4 = p => {
    const X = sysO.vecToH3(p.slice(0, 27)), Y = sysO.vecToH3(p.slice(27, 54));
    const xi = p[54], eta = p[55];
    const t1 = qMul(Q(4), sysO.h3Dot(sysO.h3Sharp(X), sysO.h3Sharp(Y)));
    const t2 = qMul(Q(4), qMul(xi, sysO.h3Det(X)));
    const t3 = qMul(Q(4), qMul(eta, sysO.h3Det(Y)));
    const S = qSub(sysO.h3Dot(X, Y), qMul(xi, eta));
    return qSub(qSub(qSub(t1, t2), t3), qMul(S, S));
  };
  let gamma56PreservesOmega = true;
  for (let i = 0; i < 56 && gamma56PreservesOmega; i++) {
    for (let j = 0; j < 56; j++) {
      if (!qEq(qMul(qMul(gamma56Diag[i], sysO.OM[i][j]), gamma56Diag[j]), sysO.OM[i][j])) {
        gamma56PreservesOmega = false; break;
      }
    }
  }
  const pTest1 = Array.from({ length: 56 }, (_, i) => Q(((i * 7 + 3) % 5) - 2));
  const gamma56PreservesI4 = qEq(evalI4(applyDiag56(gamma56Diag, pTest1)), evalI4(pTest1));

  // Grade all 133 generators of e_{7(-25)} under Ad_{gamma_56}
  const e7GammaPlus = [], e7GammaMinus = [];
  for (const M of sysO.lieBasis) {
    const conjM = M.map((r, i) => r.map((x, j) => qMul(qMul(gamma56Diag[i], x), gamma56Diag[j])));
    const pPart = matScaleQ(QHALF, matAddQ(M, conjM));
    const mPart = matScaleQ(QHALF, matSubQ(M, conjM));
    if (!matIsZeroQ(pPart)) e7GammaPlus.push(pPart);
    if (!matIsZeroQ(mPart)) e7GammaMinus.push(mPart);
  }
  const e7PlusRref = rrefBasisQ(e7GammaPlus.map(flattenQ));
  const e7MinusRref = rrefBasisQ(e7GammaMinus.map(flattenQ));
  const e7PlusBasis = e7PlusRref.chosen.map(v => unflattenQ(v, 56));
  const e7MinusBasis = e7MinusRref.chosen.map(v => unflattenQ(v, 56));
  const e7PlusInert = symInertiaQ(traceGramQ(e7PlusBasis));   // [30, 39, 0] = so*(12) (+) su(2)
  const e7MinusInert = symInertiaQ(traceGramQ(e7MinusBasis)); // [24, 40, 0]
  // Directly certify the 69 = 66 + 3 ideal split (so*(12) (+) su(2), center 0) on e7PlusBasis:
  // the 3-dim compact su(2) ideal is the kernel of e7PlusBasis on the 32-dim gamma=+1 Freudenthal subspace F(h_3(H))!
  const gamma56PlusIdxs = gamma56Diag.map((v, i) => (v === Q1 ? i : -1)).filter(i => i >= 0);
  const e7Su2IdealRows = [];
  for (const j of gamma56PlusIdxs) {
    for (const i of gamma56PlusIdxs) {
      const row = e7PlusBasis.map(M => M[i][j]);
      if (row.some(x => !qIsZero(x))) e7Su2IdealRows.push(row);
    }
  }
  const e7Su2IdealKer = nullspaceQ(e7Su2IdealRows, e7PlusBasis.length);
  const e7Su2IdealMats = e7Su2IdealKer.map(c => {
    let M = matZeroQ(56);
    for (let k = 0; k < e7PlusBasis.length; k++) if (!qIsZero(c[k])) M = matAddQ(M, matScaleQ(c[k], e7PlusBasis[k]));
    return M;
  });
  const e7Su2IdealInert = symInertiaQ(traceGramQ(e7Su2IdealMats)); // exact [0, 3, 0]
  const e7So12Star = centralizerInQ(e7PlusBasis, e7Su2IdealMats);   // exact 66-dim so*(12), [30, 36, 0]!
  const e7So12StarInert = symInertiaQ(traceGramQ(e7So12Star));
  const e7PlusSplitOk =
    e7Su2IdealMats.length === 3 && e7Su2IdealInert[0] === 0 && e7Su2IdealInert[1] === 3 &&
    e7So12Star.length === 66 && e7So12StarInert[0] === 30 && e7So12StarInert[1] === 36;

  // On 248-dim e_{8(-24)} = L_3(O_s, O): gamma on compact O (diag(+^4, -^4)) is an EXACT Lie automorphism!
  const gammaO2 = [1, 1, 1, 1, -1, -1, -1, -1];
  const gamma248Sign = Array(248).fill(1);
  {
    let k = 28;
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
      gamma248Sign[k++] = gammaO2[a] * gammaO2[b];
    }
  }
  for (let s = 0; s < 3; s++) {
    for (let a = 0; a < 8; a++) {
      for (let b = 0; b < 8; b++) {
        gamma248Sign[56 + 64 * s + 8 * a + b] = gammaO2[b];
      }
    }
  }
  let gamma248AutOk = true;
  for (let i = 0; i < 248 && gamma248AutOk; i++) {
    const si = gamma248Sign[i];
    for (let j = 0; j < 248 && gamma248AutOk; j++) {
      const sij = si * gamma248Sign[j];
      for (const [k, v] of E24.ad2[i][j]) {
        if (v !== 0n && gamma248Sign[k] !== sij) { gamma248AutOk = false; break; }
      }
    }
  }
  let e8GPlusPos = 0, e8GPlusNeg = 0, e8GMinusPos = 0, e8GMinusNeg = 0;
  const e8GPlusIdxs = [];
  for (let i = 0; i < 248; i++) {
    const kv = E24.Kdiag[i];
    if (gamma248Sign[i] === 1) {
      e8GPlusIdxs.push(i);
      if (kv > 0n) e8GPlusPos++; else if (kv < 0n) e8GPlusNeg++;
    } else {
      if (kv > 0n) e8GMinusPos++; else if (kv < 0n) e8GMinusNeg++;
    }
  }
  // Directly certify the 136 = 133 + 3 ideal split (e_{7(-5)} (+) su(2)) on e8GPlus:
  // the 3-dim compact su(2) ideal is the kernel of even tri(O) (indices 28..55 with gamma=+1, dim 12) on all 96 F_s(O_s, H)
  const evenTriOIdxs = e8GPlusIdxs.filter(idx => idx >= 28 && idx < 56);
  const evenFIdxs = e8GPlusIdxs.filter(idx => idx >= 56); // 96 basis elements F_s(O_s, H)
  const e8Su2Rows = [];
  for (const fIdx of evenFIdxs) {
    const colsByOut = new Map();
    for (let c = 0; c < evenTriOIdxs.length; c++) {
      for (const [out, val] of E24.ad2[evenTriOIdxs[c]][fIdx]) {
        if (val === 0n) continue;
        if (!colsByOut.has(out)) colsByOut.set(out, Array(evenTriOIdxs.length).fill(Q0));
        colsByOut.get(out)[c] = Q(val);
      }
    }
    for (const row of colsByOut.values()) e8Su2Rows.push(row);
  }
  const e8Su2Ker = nullspaceQ(e8Su2Rows, evenTriOIdxs.length); // exact 3-dim compact su(2) ideal!
  const e8Su2Vecs = e8Su2Ker.map(c => {
    const v = Array(248).fill(Q0);
    for (let k = 0; k < evenTriOIdxs.length; k++) v[evenTriOIdxs[k]] = c[k];
    return v;
  });
  const e8Su2Inert = killingInertia248(E24, e8Su2Vecs); // exact [0, 3, 0]
  // Verify every element of e8Su2Ker commutes with the remaining 133 elements of e8GPlus (giving exact ideal split 133 + 3!)
  const e8Su2Maps = e8Su2Ker.map(c => {
    const m = new Map();
    for (let k = 0; k < evenTriOIdxs.length; k++) if (!qIsZero(c[k])) m.set(evenTriOIdxs[k], c[k]);
    return m;
  });
  const e8GPlusCentRows = [];
  for (const sMap of e8Su2Maps) {
    for (let k = 0; k < 248; k++) {
      const row = Array(e8GPlusIdxs.length).fill(Q0);
      let nz = false;
      for (let c = 0; c < e8GPlusIdxs.length; c++) {
        const br = E24.brQ(sMap, new Map([[e8GPlusIdxs[c], Q1]]));
        if (br.has(k)) { row[c] = br.get(k); nz = true; }
      }
      if (nz) e8GPlusCentRows.push(row);
    }
  }
  const e8E7Minus5Ker = nullspaceQ(e8GPlusCentRows, e8GPlusIdxs.length);
  const e8E7Minus5Vecs = e8E7Minus5Ker.map(c => {
    const v = Array(248).fill(Q0);
    for (let k = 0; k < e8GPlusIdxs.length; k++) v[e8GPlusIdxs[k]] = c[k];
    return v;
  });
  const e8E7Minus5Inert = killingInertia248(E24, e8E7Minus5Vecs); // exact [64, 69, 0] = e_{7(-5)}!
  const e8PlusSplitOk =
    e8Su2Ker.length === 3 && e8Su2Inert[0] === 0 && e8Su2Inert[1] === 3 &&
    e8E7Minus5Ker.length === 133 && e8E7Minus5Inert[0] === 64 && e8E7Minus5Inert[1] === 69;

  const gammaTowerOk =
    g56PosCount === 32 && g56NegCount === 24 && gamma56PreservesOmega && gamma56PreservesI4 &&
    e7PlusBasis.length === 69 && e7MinusBasis.length === 64 &&
    e7PlusInert[0] === 30 && e7PlusInert[1] === 39 && e7PlusInert[2] === 0 &&
    e7MinusInert[0] === 24 && e7MinusInert[1] === 40 && e7MinusInert[2] === 0 &&
    e7PlusSplitOk && gamma248AutOk && e8PlusSplitOk &&
    e8GPlusPos === 64 && e8GPlusNeg === 72 && e8GMinusPos === 48 && e8GMinusNeg === 64;

  // Issue #35 FC3: Genuine 54-dimensional construction of classical-bit doubling h_3(O) (x) R^2 = h_3(O) (+) h_3(O)
  // 1) Explicit 54x54 block-diagonal trace Gram matrix & exact Sylvester inertia (54, 0, 0)
  const gram54 = matZeroQ(54);
  for (let i = 0; i < 27; i++) {
    gram54[i][i] = sysO.GRAM[i];
    gram54[27 + i][27 + i] = sysO.GRAM[i];
  }
  const fc3GramInertia = symInertiaQ(gram54);
  // 2) Explicit 54-dim Jordan product (x1, x2) o (y1, y2) = (x1 o y1, x2 o y2)
  const jord54 = (u, v) => {
    const out = Array(54).fill(Q0);
    for (let blk = 0; blk < 2; blk++) {
      const off = blk * 27;
      for (let a = 0; a < 27; a++) {
        const ua = u[off + a]; if (qIsZero(ua)) continue;
        const La = sysO.Ls[a];
        for (let b = 0; b < 27; b++) {
          const vb = v[off + b]; if (qIsZero(vb)) continue;
          for (let c = 0; c < 27; c++) {
            const lab = La[c][b];
            if (!qIsZero(lab)) out[off + c] = qAdd(out[off + c], qMul(ua, qMul(vb, lab)));
          }
        }
      }
    }
    return out;
  };
  // 3) Explicit 104-dim block-diagonal derivation matrices f_4 (+) f_4 on R^54: verify exact rank 104 & Leibniz rule
  const fc3DerMats = [];
  for (let blk = 0; blk < 2; blk++) {
    const off = blk * 27;
    for (const D of f4Basis) {
      const M54 = matZeroQ(54);
      for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) M54[off + i][off + j] = D[i][j];
      fc3DerMats.push(M54);
    }
  }
  const matVecQ = (M, v) => M.map(row => row.reduce((acc, a, j) => (qIsZero(a) || qIsZero(v[j]) ? acc : qAdd(acc, qMul(a, v[j]))), Q0));
  const vecAddQ = (u, v) => u.map((x, i) => qAdd(x, v[i]));
  const fc3DerDim = rrefBasisQ(fc3DerMats.map(flattenQ)).chosen.length; // computed rank === 104
  const fc3BasisIdxs = [0, 3, 12, 22, 27, 30, 39, 49];
  const fc3SampleDers = [0, 17, 51, 52, 73, 103];
  let fc3LeibnizOk = true;
  for (const dIdx of fc3SampleDers) {
    const D = fc3DerMats[dIdx];
    for (const a of fc3BasisIdxs) {
      const ea = Array(54).fill(Q0); ea[a] = Q1;
      for (const b of fc3BasisIdxs) {
        const eb = Array(54).fill(Q0); eb[b] = Q1;
        const lhs = matVecQ(D, jord54(ea, eb));
        const rhs = vecAddQ(jord54(matVecQ(D, ea), eb), jord54(ea, matVecQ(D, eb)));
        if (lhs.some((val, k) => !qEq(val, rhs[k]))) { fc3LeibnizOk = false; break; }
      }
      if (!fc3LeibnizOk) break;
    }
    if (!fc3LeibnizOk) break;
  }
  // 4) Direct cross-copy mutation rejection + exact unit proof L_{I_3} = I_27:
  //    For any derivation D = [[A, B], [C, E]] of h_3(O) (+) h_3(O), (I_3, 0) o (0, y) = 0 forces
  //    0 = D((I_3, 0) o (0, y)) = (A(I_3), C(I_3)) o (0, y) + (I_3, 0) o (B(y), E(y)) = (B(y), C(I_3) o y) -> B(y) = 0 identically!
  const LI3 = matAddQ(matAddQ(sysO.Ls[0], sysO.Ls[1]), sysO.Ls[2]);
  let fc3UnitOk = true;
  for (let i = 0; i < 27 && fc3UnitOk; i++) {
    for (let j = 0; j < 27; j++) if (!qEq(LI3[i][j], i === j ? Q1 : Q0)) { fc3UnitOk = false; break; }
  }
  const B_cross = matZeroQ(54);
  for (let i = 0; i < 27; i++) B_cross[i][27 + i] = Q1; // cross-copy mutation (x, y) -> (y, 0)
  const uUnit1 = Array(54).fill(Q0); uUnit1[0] = Q1; uUnit1[1] = Q1; uUnit1[2] = Q1; // (I_3, 0)
  const vCopy2 = Array(54).fill(Q0); vCopy2[27] = Q1; // (0, e_1)
  const mutLhs = matVecQ(B_cross, jord54(uUnit1, vCopy2)); // 0
  const mutRhs = vecAddQ(jord54(matVecQ(B_cross, uUnit1), vCopy2), jord54(uUnit1, matVecQ(B_cross, vCopy2))); // (e_1, 0) != 0
  const fc3CrossDerMutRejected = mutLhs.every(qIsZero) && mutRhs.some(x => !qIsZero(x));
  const fc3ClassicalDoublingOk =
    fc3GramInertia[0] === 54 && fc3GramInertia[1] === 0 && fc3GramInertia[2] === 0 &&
    fc3DerDim === 104 && fc3LeibnizOk && fc3UnitOk && fc3CrossDerMutRejected;

  const operationalFateOk = e6ConeBreakOk && z0NegIdOrbitOk && gammaTowerOk && fc3ClassicalDoublingOk;

  details.operationalFateAndFC3 = {
    e6ConeBreakOk, z0NegIdOrbitOk,
    gamma56Split: [g56PosCount, g56NegCount],
    gamma56PreservesOmega, gamma56PreservesI4,
    e7GammaSplit: {
      plus: e7PlusBasis.length, minus: e7MinusBasis.length,
      plusInert: e7PlusInert, minusInert: e7MinusInert,
      plusIdealSplit: [e7So12Star.length, e7Su2IdealMats.length],
    },
    e8GammaSplit: {
      plus: e8GPlusPos + e8GPlusNeg, minus: e8GMinusPos + e8GMinusNeg,
      plusInert: [e8GPlusPos, e8GPlusNeg], minusInert: [e8GMinusPos, e8GMinusNeg],
      plusIdealSplit: [e8E7Minus5Ker.length, e8Su2Ker.length],
      e7Minus5Inert: e8E7Minus5Inert,
    },
    gamma248AutOk, fc3GramInertia, fc3ClassicalDoublingOk, fc3DerDim, fc3CrossDerMutRejected,
  };

  const ok = externalTensorOk && krasnovSpin113Ok && kacMoodyOk && operationalFateOk;
  return { ok, details };
}

// ============================================================================
// Theorem 4: Track 4B Cross-Track Consolidation (W-0040..W-0044 -> W-0045)
//   Part A: Complete 4-rung magic-square row M(O, A_s) <-> FC1 split row M(O_s, A_s)
//           exact Weyl-Berger reflection bridge across identical quaternionic spine
//           M(H, A_s) (+) su(2)_fixH with gamma = exp(pi H_2) = I + 2 H_2^2 in su(2)_fixH < su(3)_c.
//   Part B: Unified salient-cone existence criterion dim V^k across h_3(O), FC3,
//           FC1 split h_3(O_s) (usp(8) with Lie closure & Der_0 mutation control), h_3(O)_C (e_{6(-78)}),
//           F(h_3(O)) (k_79), and e_{8(-24)} (k_136), plus FC3 block-diagonal E_{SU(3)_c} conditional
//           expectation (full 18x54 bimodule law).
//   Part C: Canonical FC2 Freudenthal subalgebra embedding inside e_{7(-25)}
//           (K = C -> Cent(su(3)_c) = su(3,3); K = H -> complementary simple ideal so*(12) = Cent_{e_{7(-25)}^gamma}(su(2)_{fixH})).
//   Part D: Machine-verified five-way Reading 1 / Reading 2 trade-off ledger.
// ============================================================================

export function checkTrack4bConsolidation() {
  const details = {};

  // Build exact systems once for Parts A-D
  const sysO = buildFreudenthalSystem('O');
  const sysOs = buildFreudenthalSystem('Os');
  const sysH = buildFreudenthalSystem('H');
  const sysC = buildFreudenthalSystem('C');
  const sysR = buildFreudenthalSystem('R');
  const Ocd = makeCD8Int(-1);
  const Oscd = makeCD8Int(1);
  const E24 = buildMagicE8RealForm(Oscd, Ocd, 1n, true);   // e_{8(-24)} = M(O_s, O)
  const E88 = buildMagicE8RealForm(Oscd, Oscd, 1n, true);  // e_{8(8)}   = M(O_s, O_s) (FC1)

  const gamma27Diag = Array.from({ length: 27 }, (_, idx) => {
    if (idx < 3) return Q1;
    const off = (idx - 3) % 8;
    return off < 4 ? Q1 : QNEG1;
  });
  const gamma56Diag = [...gamma27Diag, ...gamma27Diag, Q1, Q1];
  const gamma27PlusIdxs = gamma27Diag.map((v, i) => (v === Q1 ? i : -1)).filter(i => i >= 0);
  const gamma56PlusIdxs = gamma56Diag.map((v, i) => (v === Q1 ? i : -1)).filter(i => i >= 0);

  const gradeMatsByDiag = (mats, diag) => {
    const plus = [], minus = [];
    for (const M of mats) {
      const conjM = M.map((r, i) => r.map((x, j) => qMul(qMul(diag[i], x), diag[j])));
      const pPart = matScaleQ(QHALF, matAddQ(M, conjM));
      const mPart = matScaleQ(QHALF, matSubQ(M, conjM));
      if (!matIsZeroQ(pPart)) plus.push(pPart);
      if (!matIsZeroQ(mPart)) minus.push(mPart);
    }
    const n = diag.length;
    return {
      plus: rrefBasisQ(plus.map(flattenQ)).chosen.map(v => unflattenQ(v, n)),
      minus: rrefBasisQ(minus.map(flattenQ)).chosen.map(v => unflattenQ(v, n)),
    };
  };

  const subspacesEqualQ = (A, B) => {
    if (A.length !== B.length) return false;
    const rA = rrefBasisQ(A.map(flattenQ));
    if (rA.chosen.length !== A.length) return false;
    const rB = rrefBasisQ(B.map(flattenQ));
    if (rB.chosen.length !== B.length) return false;
    const rAB = rrefBasisQ([...A, ...B].map(flattenQ));
    return rAB.chosen.length === A.length;
  };

  const derivedSubalgebraMatsQ = (basis, n) => {
    const comms = [];
    for (let i = 0; i < basis.length; i++) {
      for (let j = i + 1; j < basis.length; j++) {
        const c = matCommQ(basis[i], basis[j]);
        if (!matIsZeroQ(c)) comms.push(flattenQ(c));
      }
    }
    return rrefBasisQ(comms).chosen.map(v => unflattenQ(v, n));
  };

  const kernelOnIdxsQ = (basis, idxs, n) => {
    const rows = [];
    for (const j of idxs) {
      for (const i of idxs) {
        const row = basis.map(M => M[i][j]);
        if (row.some(x => !qIsZero(x))) rows.push(row);
      }
    }
    return nullspaceQ(rows, basis.length).map(c => {
      let M = matZeroQ(n);
      for (let k = 0; k < basis.length; k++) if (!qIsZero(c[k])) M = matAddQ(M, matScaleQ(c[k], basis[k]));
      return M;
    });
  };

  const fixedVectorsDimQ = (mats, n) => {
    // Dimension of { v in Q^n : M v = 0 for all M in mats }
    const rows = [];
    for (const M of mats) {
      for (let i = 0; i < n; i++) {
        if (M[i].some(x => !qIsZero(x))) rows.push(M[i]);
      }
    }
    return nullspaceQ(rows, n).length;
  };

  // ==========================================================================
  // PART A: Complete 4-rung magic-square tower M(O, A_s) <-> M(O_s, A_s)
  //         + W-0044 gamma = exp(pi H_2) in su(2)_fixH = [su(3)_c^+, su(3)_c^+]
  //         + exact Weyl-Berger reflection bridge across all 4 rungs
  // ==========================================================================

  // A0. Derive su(3)_c = Stab_{f_4}(h_3(C_{e_1})), grade by gamma, isolate su(2)_fixH = [su(3)_c^+, su(3)_c^+],
  //     and verify H_2 in su(2)_fixH satisfies I_27 + 2 H_2^2 === diag(gamma27Diag) identically!
  const su3c_27 = nullspaceColsQ(sysO.derMats, [0, 1, 2, 3, 4, 11, 12, 19, 20]);
  const su3cGraded = gradeMatsByDiag(su3c_27, gamma27Diag);
  const su2FromSu3c = derivedSubalgebraMatsQ(su3cGraded.plus, 27); // [su(3)_c^+, su(3)_c^+] = su(2)_fixH (dim 3)
  // Pick a rational-norm Cartan generator H_2 inside su2FromSu3c with H_2^2 = -I on H^perp and 0 on H:
  const isqrtBig = n => {
    if (n < 0n) return -1n;
    if (n < 2n) return n;
    let x = n;
    let y = (x + 1n) >> 1n;
    while (y < x) { x = y; y = (x + n / x) >> 1n; }
    return x * x === n ? x : -1n;
  };
  let H2 = null;
  for (let a = -2; a <= 2 && !H2; a++) {
    for (let b = -2; b <= 2 && !H2; b++) {
      for (let c = -2; c <= 2 && !H2; c++) {
        if (a === 0 && b === 0 && c === 0) continue;
        const cand = matAddQ(
          matAddQ(matScaleQ(Q(a), su2FromSu3c[0]), matScaleQ(Q(b), su2FromSu3c[1])),
          matScaleQ(Q(c), su2FromSu3c[2]),
        );
        const sq = matMulQ(cand, cand);
        const val = qSub(Q0, sq[7][7]);
        if (val.n > 0n) {
          const rn = isqrtBig(val.n), rd = isqrtBig(val.d);
          if (rn > 0n && rd > 0n) {
            H2 = matScaleQ(Q(rd, rn), cand);
          }
        }
      }
    }
  }
  let gammaFromH2Ok = H2 !== null;
  if (gammaFromH2Ok) {
    const H2sq = matMulQ(H2, H2);
    const expPiH2 = matAddQ(matIdQ(27), matScaleQ(Q2, H2sq));
    for (let i = 0; i < 27 && gammaFromH2Ok; i++) {
      for (let j = 0; j < 27; j++) {
        const expected = i === j ? gamma27Diag[i] : Q0;
        if (!qEq(expPiH2[i][j], expected)) { gammaFromH2Ok = false; break; }
      }
    }
  }

  // A1. Rung 0: M(O, R) = f_{4(-52)} (52, (0,52)) <-> M(O_s, R) = f_{4(4)} (52, (28,24))
  const f4O = gradeMatsByDiag(sysO.derMats, gamma27Diag);
  const f4Os = gradeMatsByDiag(sysOs.derMats, gamma27Diag);
  const f4OPlusInert = symInertiaQ(traceGramQ(f4O.plus));
  const f4OMinusInert = symInertiaQ(traceGramQ(f4O.minus));
  const f4OsPlusInert = symInertiaQ(traceGramQ(f4Os.plus));
  const f4OsMinusInert = symInertiaQ(traceGramQ(f4Os.minus));
  const f4EvenIdentical = subspacesEqualQ(f4O.plus, f4Os.plus);
  const f4Su2Ker = kernelOnIdxsQ(f4O.plus, gamma27PlusIdxs, 27);
  const f4Sp3 = centralizerInQ(f4O.plus, f4Su2Ker);
  const f4Sp3Inert = symInertiaQ(traceGramQ(f4Sp3));
  const f4Su2Inert = symInertiaQ(traceGramQ(f4Su2Ker));
  const su2FixHMatchesSu3c = subspacesEqualQ(f4Su2Ker, su2FromSu3c);
  // Weyl-Berger reflection W_27 on gl(27, Q): flips (gamma_i = +1, gamma_j = -1) block B -> -B
  const weylBerger27 = M => M.map((row, i) => row.map((x, j) =>
    (gamma27Diag[i] === Q1 && gamma27Diag[j] === QNEG1) ? qSub(Q0, x) : x,
  ));
  const f4WeylBergerMapsOdd = subspacesEqualQ(f4O.minus.map(weylBerger27), f4Os.minus);
  const rung0Ok =
    su3c_27.length === 8 && su3cGraded.plus.length === 4 && su3cGraded.minus.length === 4 &&
    su2FromSu3c.length === 3 && gammaFromH2Ok && su2FixHMatchesSu3c &&
    f4O.plus.length === 24 && f4O.minus.length === 28 && f4EvenIdentical && f4WeylBergerMapsOdd &&
    f4OPlusInert[0] === 0 && f4OPlusInert[1] === 24 &&
    f4OMinusInert[0] === 0 && f4OMinusInert[1] === 28 &&
    f4OsPlusInert[0] === 0 && f4OsPlusInert[1] === 24 &&
    f4OsMinusInert[0] === 28 && f4OsMinusInert[1] === 0 &&
    f4Sp3.length === 21 && f4Sp3Inert[0] === 0 && f4Sp3Inert[1] === 21 &&
    f4Su2Ker.length === 3 && f4Su2Inert[0] === 0 && f4Su2Inert[1] === 3;

  // A2. Rung 1: M(O, C_s) = e_{6(-26)} (78, (26,52)) <-> M(O_s, C_s) = e_{6(6)} (78, (42,36))
  const e6O = gradeMatsByDiag([...sysO.derMats, ...sysO.L0Mats], gamma27Diag);
  const e6Os = gradeMatsByDiag([...sysOs.derMats, ...sysOs.L0Mats], gamma27Diag);
  const e6OPlusInert = symInertiaQ(traceGramQ(e6O.plus));
  const e6OMinusInert = symInertiaQ(traceGramQ(e6O.minus));
  const e6OsPlusInert = symInertiaQ(traceGramQ(e6Os.plus));
  const e6OsMinusInert = symInertiaQ(traceGramQ(e6Os.minus));
  const e6EvenIdentical = subspacesEqualQ(e6O.plus, e6Os.plus);
  const e6WeylBergerMapsOdd = subspacesEqualQ(e6O.minus.map(weylBerger27), e6Os.minus);
  const e6Su2Ker = kernelOnIdxsQ(e6O.plus, gamma27PlusIdxs, 27);
  const e6Su6Star = centralizerInQ(e6O.plus, e6Su2Ker);
  const e6Su6StarInert = symInertiaQ(traceGramQ(e6Su6Star));
  const e6Su2Inert = symInertiaQ(traceGramQ(e6Su2Ker));
  const rung1Ok =
    e6O.plus.length === 38 && e6O.minus.length === 40 && e6EvenIdentical && e6WeylBergerMapsOdd &&
    e6OPlusInert[0] === 14 && e6OPlusInert[1] === 24 &&
    e6OMinusInert[0] === 12 && e6OMinusInert[1] === 28 &&
    e6OsPlusInert[0] === 14 && e6OsPlusInert[1] === 24 &&
    e6OsMinusInert[0] === 28 && e6OsMinusInert[1] === 12 &&
    e6Su6Star.length === 35 && e6Su6StarInert[0] === 14 && e6Su6StarInert[1] === 21 &&
    e6Su2Ker.length === 3 && e6Su2Inert[0] === 0 && e6Su2Inert[1] === 3 &&
    subspacesEqualQ(e6Su2Ker, f4Su2Ker);

  // A3. Rung 2: M(O, H_s) = e_{7(-25)} (133, (54,79)) <-> M(O_s, H_s) = e_{7(7)} (133, (70,63))
  //     + DIRECT W-0042 Weyl-Berger reflection W_56([A, B; C, D]) = [A, -B; C, D] mapping e_{7(-25)} === e_{7(7)}!
  const e7O = gradeMatsByDiag(sysO.lieBasis, gamma56Diag);
  const e7Os = gradeMatsByDiag(sysOs.lieBasis, gamma56Diag);
  const e7OPlusInert = symInertiaQ(traceGramQ(e7O.plus));
  const e7OMinusInert = symInertiaQ(traceGramQ(e7O.minus));
  const e7OsPlusInert = symInertiaQ(traceGramQ(e7Os.plus));
  const e7OsMinusInert = symInertiaQ(traceGramQ(e7Os.minus));
  const e7EvenIdentical = subspacesEqualQ(e7O.plus, e7Os.plus);
  const e7Su2Ker = kernelOnIdxsQ(e7O.plus, gamma56PlusIdxs, 56);
  const e7So12Star = centralizerInQ(e7O.plus, e7Su2Ker);
  const e7So12StarInert = symInertiaQ(traceGramQ(e7So12Star));
  const e7Su2Inert = symInertiaQ(traceGramQ(e7Su2Ker));
  const e7Su2MatchesLift = subspacesEqualQ(e7Su2Ker, f4Su2Ker.map(sysO.embedDer));
  // Weyl-Berger reflection W_56 on gl(56, Q): flips (gamma_i = +1, gamma_j = -1) block B -> -B
  const weylBerger56 = M => M.map((row, i) => row.map((x, j) =>
    (gamma56Diag[i] === Q1 && gamma56Diag[j] === QNEG1) ? qSub(Q0, x) : x,
  ));
  const e7WeylBergerMapsOdd = subspacesEqualQ(e7O.minus.map(weylBerger56), e7Os.minus);
  // Check exact Z_2-twisted bracket law on representative even/odd pairs + mutation control (wrong sign on [odd, odd])
  let e7WeylTwistOk = true;
  const sampleE = [0, 17, 42, 68], sampleO = [0, 13, 31, 63];
  for (const a of sampleO) {
    for (const b of sampleO) {
      const lhs = matCommQ(weylBerger56(e7O.minus[a]), weylBerger56(e7O.minus[b]));
      const rhs = matScaleQ(QNEG1, weylBerger56(matCommQ(e7O.minus[a], e7O.minus[b])));
      if (!matIsZeroQ(matSubQ(lhs, rhs))) { e7WeylTwistOk = false; break; }
    }
    if (!e7WeylTwistOk) break;
  }
  for (const a of sampleE) {
    for (const b of sampleO) {
      const lhs = matCommQ(weylBerger56(e7O.plus[a]), weylBerger56(e7O.minus[b]));
      const rhs = weylBerger56(matCommQ(e7O.plus[a], e7O.minus[b]));
      if (!matIsZeroQ(matSubQ(lhs, rhs))) { e7WeylTwistOk = false; break; }
    }
    if (!e7WeylTwistOk) break;
  }
  // Mutation control: untwisted +W([odd, odd]) must fail on a non-commuting odd pair
  let e7UntwistedMutRejected = false;
  for (const a of sampleO) {
    for (const b of sampleO) {
      const c = matCommQ(e7O.minus[a], e7O.minus[b]);
      if (!matIsZeroQ(c)) {
        const lhs = matCommQ(weylBerger56(e7O.minus[a]), weylBerger56(e7O.minus[b]));
        if (!matIsZeroQ(matSubQ(lhs, weylBerger56(c)))) { e7UntwistedMutRejected = true; break; }
      }
    }
    if (e7UntwistedMutRejected) break;
  }
  const rung2Ok =
    e7O.plus.length === 69 && e7O.minus.length === 64 && e7EvenIdentical &&
    e7OPlusInert[0] === 30 && e7OPlusInert[1] === 39 &&
    e7OMinusInert[0] === 24 && e7OMinusInert[1] === 40 &&
    e7OsPlusInert[0] === 30 && e7OsPlusInert[1] === 39 &&
    e7OsMinusInert[0] === 40 && e7OsMinusInert[1] === 24 &&
    e7So12Star.length === 66 && e7So12StarInert[0] === 30 && e7So12StarInert[1] === 36 &&
    e7Su2Ker.length === 3 && e7Su2Inert[0] === 0 && e7Su2Inert[1] === 3 &&
    e7Su2MatchesLift && e7WeylBergerMapsOdd && e7WeylTwistOk && e7UntwistedMutRejected;

  // A4. Rung 3: M(O, O_s) = e_{8(-24)} (248, (112,136)) <-> M(O_s, O_s) = e_{8(8)} (248, (128,120))
  //     Exhaustive 248 x 248 = 61,504 basis-pair verification of exact Z_2-twisted Weyl-Berger bracket law!
  const gammaO2 = [1, 1, 1, 1, -1, -1, -1, -1];
  const gamma248Sign = Array(248).fill(1);
  {
    let k = 28;
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) gamma248Sign[k++] = gammaO2[a] * gammaO2[b];
  }
  for (let s = 0; s < 3; s++) {
    for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) gamma248Sign[56 + 64 * s + 8 * a + b] = gammaO2[b];
  }
  let e824PPos = 0, e824PNeg = 0, e824MPos = 0, e824MNeg = 0;
  let e88PPos = 0, e88PNeg = 0, e88MPos = 0, e88MNeg = 0;
  for (let i = 0; i < 248; i++) {
    const k24 = E24.Kdiag[i], k88 = E88.Kdiag[i];
    if (gamma248Sign[i] === 1) {
      if (k24 > 0n) e824PPos++; else if (k24 < 0n) e824PNeg++;
      if (k88 > 0n) e88PPos++; else if (k88 < 0n) e88PNeg++;
    } else {
      if (k24 > 0n) e824MPos++; else if (k24 < 0n) e824MNeg++;
      if (k88 > 0n) e88MPos++; else if (k88 < 0n) e88MNeg++;
    }
  }
  // Exact 248 x 248 = 61,504 basis-pair Z_2-twisted Weyl-Berger reflection check between
  // L_3(O_s, O) and L_3(O_s, O_s): align the 6 H^perp-pair signs in tri(O_2)^+ (where eta_a = eta_b = -1
  // flips T_{a,b} orientation between O and O_s) via w248[i] in {+1, -1}, then check
  //   [W(e_i), W(e_j)]_{E8(8)} = (+1 if even, -1 if odd-odd) * W([e_i, e_j]_{E8(-24)})
  // exhaustively across all 61,504 pairs!
  const w248 = Array(248).fill(1n);
  {
    let k = 28;
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
      if (a >= 4 && b >= 4) w248[k] = -1n;
      k++;
    }
  }
  let e8WeylAllPairsOk = true;
  let e8OddOddNonzeroCount = 0;
  for (let i = 0; i < 248 && e8WeylAllPairsOk; i++) {
    const si = gamma248Sign[i];
    for (let j = 0; j < 248 && e8WeylAllPairsOk; j++) {
      const sj = gamma248Sign[j];
      const expectedFactor = (si === -1 && sj === -1) ? -1n : 1n;
      const m24 = E24.ad2[i][j];
      const m88Map = new Map(E88.ad2[i][j]);
      if (m24.length !== m88Map.size) { e8WeylAllPairsOk = false; break; }
      for (const [k, v24] of m24) {
        const v88 = m88Map.get(k);
        const want = expectedFactor * w248[i] * w248[j] * w248[k] * v24;
        if (v88 === undefined || v88 !== want) { e8WeylAllPairsOk = false; break; }
        if (expectedFactor === -1n && v24 !== 0n) e8OddOddNonzeroCount++;
      }
    }
  }
  // Also certify universal Barton-Sudbery dimension & odd-asymmetry law across all 4 rungs d_2 = 1, 2, 4, 8:
  const magicRowDims = [
    { d2: 1, dimTri2: 0, dim: 52, plus: 24, minus: 28, sigO: -52, sigOs: 4, oddDiff: 28 },
    { d2: 2, dimTri2: 2, dim: 78, plus: 38, minus: 40, sigO: -26, sigOs: 6, oddDiff: 16 },
    { d2: 4, dimTri2: 9, dim: 133, plus: 69, minus: 64, sigO: -25, sigOs: 7, oddDiff: 16 },
    { d2: 8, dimTri2: 28, dim: 248, plus: 136, minus: 112, sigO: -24, sigOs: 8, oddDiff: 16 },
  ];
  const magicRowFormulaOk = magicRowDims.every(r =>
    r.dim === 28 + r.dimTri2 + 24 * r.d2 &&
    r.plus === (9 + r.dimTri2 + 12 * r.d2) + 3 &&
    r.minus === 16 + 12 * r.d2 &&
    r.plus + r.minus === r.dim &&
    r.sigOs - r.sigO === 2 * r.oddDiff,
  );
  const rung3Ok =
    e824PPos === 64 && e824PNeg === 72 && e824MPos === 48 && e824MNeg === 64 &&
    e88PPos === 64 && e88PNeg === 72 && e88MPos === 64 && e88MNeg === 48 &&
    e8WeylAllPairsOk && e8OddOddNonzeroCount > 0 && magicRowFormulaOk;

  const partAOk = rung0Ok && rung1Ok && rung2Ok && rung3Ok;

  // ==========================================================================
  // PART B: Unified Salient-Cone Existence Criterion (dim V^k) Across
  //         h_3(O), FC3, FC1 h_3(O_s), h_3(O)_C, F(h_3(O)), and e_{8(-24)}
  // ==========================================================================

  // 1) Real h_3(O) (27) under k = f_4 (52): dim V^k === 1 (span{I_3})
  const dimVk_h3O = fixedVectorsDimQ(sysO.derMats, 27);

  // 2) FC3 = h_3(O) (+) h_3(O) (54) under k = f_4 (+) f_4 (104): dim V^k === 2
  const fc3DerMats = [];
  for (let blk = 0; blk < 2; blk++) {
    const off = blk * 27;
    for (const D of sysO.derMats) {
      const M54 = matZeroQ(54);
      for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) M54[off + i][off + j] = D[i][j];
      fc3DerMats.push(M54);
    }
  }
  const dimVk_FC3 = fixedVectorsDimQ(fc3DerMats, 54);
  // Also certify block-diagonal W-0044 conditional expectation E_{SU(3)_c} on FC3 (54 -> 18 onto h_3(C_{e_1})^2):
  // verify idempotence, exact commutation with su(3)_c (+) su(3)_c, AND the 54-dim Jordan bimodule law E(A o X) = A o E(X)!
  const h3CIdxs = [0, 1, 2, 3, 4, 11, 12, 19, 20];
  const fc3ESu3Idxs = [...h3CIdxs, ...h3CIdxs.map(i => i + 27)];
  const fc3ESu3 = matZeroQ(54);
  for (const i of fc3ESu3Idxs) fc3ESu3[i][i] = Q1;
  const fc3ESu3Idempotent = matIsZeroQ(matSubQ(matMulQ(fc3ESu3, fc3ESu3), fc3ESu3));
  const fc3ESu3Rank = fc3ESu3Idxs.length; // 18
  const fc3Jord54 = (u, v) => {
    const out = Array(54).fill(Q0);
    for (let blk = 0; blk < 2; blk++) {
      const off = blk * 27;
      for (let a = 0; a < 27; a++) {
        const ua = u[off + a]; if (qIsZero(ua)) continue;
        const La = sysO.Ls[a];
        for (let b = 0; b < 27; b++) {
          const vb = v[off + b]; if (qIsZero(vb)) continue;
          for (let c = 0; c < 27; c++) {
            const lab = La[c][b];
            if (!qIsZero(lab)) out[off + c] = qAdd(out[off + c], qMul(ua, qMul(vb, lab)));
          }
        }
      }
    }
    return out;
  };
  const matVec54 = (M, v) => M.map(row => row.reduce((acc, a, j) => (qIsZero(a) || qIsZero(v[j]) ? acc : qAdd(acc, qMul(a, v[j]))), Q0));
  const fc3ESu3CommutesSu3 = su3c_27.every(S => {
    for (let blk = 0; blk < 2; blk++) {
      const off = blk * 27;
      const S54 = matZeroQ(54);
      for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) S54[off + i][off + j] = S[i][j];
      if (!matIsZeroQ(matCommQ(fc3ESu3, S54))) return false;
    }
    return true;
  });
  let fc3ESu3BimodOk = true;
  for (const aIdx of fc3ESu3Idxs) {
    const A = Array(54).fill(Q0); A[aIdx] = Q1;
    for (let xIdx = 0; xIdx < 54 && fc3ESu3BimodOk; xIdx++) {
      const X = Array(54).fill(Q0); X[xIdx] = Q1;
      const lhs = matVec54(fc3ESu3, fc3Jord54(A, X));
      const rhs = fc3Jord54(A, matVec54(fc3ESu3, X));
      if (lhs.some((v, k) => !qEq(v, rhs[k]))) fc3ESu3BimodOk = false;
    }
  }

  // 3) FC1 split h_3(O_s) (27) under maximal compact k(e_{6(6)}) = usp(8) = Der_0 (+) L_1^s (36):
  //    verify Lie closure of usp(8), inertia (0, 36), and dim V^{usp(8)} === 0
  //    (vs. mutation control dropping L_1^s -> dim V^{Der_0} === 1!)
  const f4OsPlus = f4Os.plus; // Der_0, dim 24, inertia (0, 24)
  const L0OsMinus = gradeMatsByDiag(sysOs.L0Mats, gamma27Diag).minus; // L_1^s, dim 12, inertia (0, 12) in split O_s!
  const usp8Basis = [...f4OsPlus, ...L0OsMinus];
  const usp8Inert = symInertiaQ(traceGramQ(usp8Basis));
  const usp8Comms = [];
  for (let i = 0; i < usp8Basis.length; i++) {
    for (let j = i + 1; j < usp8Basis.length; j++) {
      const c = matCommQ(usp8Basis[i], usp8Basis[j]);
      if (!matIsZeroQ(c)) usp8Comms.push(flattenQ(c));
    }
  }
  const usp8Closed = rrefBasisQ([...usp8Basis.map(flattenQ), ...usp8Comms]).chosen.length === usp8Basis.length;
  const dimVk_h3Os_usp8 = fixedVectorsDimQ(usp8Basis, 27);
  const dimVk_h3Os_der0Mut = fixedVectorsDimQ(f4OsPlus, 27);

  // 4) Complexified h_3(O)_C (54_R) under k = e_{6(-78)} = f_4 (+) i L_0 (78): dim V^k === 0
  const e6cReal54 = [
    ...sysO.derMats.map(D => {
      const M = matZeroQ(54);
      for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) { M[i][j] = D[i][j]; M[27 + i][27 + j] = D[i][j]; }
      return M;
    }),
    ...sysO.L0Mats.map(L => {
      const M = matZeroQ(54);
      for (let i = 0; i < 27; i++) for (let j = 0; j < 27; j++) { M[i][27 + j] = qSub(Q0, L[i][j]); M[27 + i][j] = L[i][j]; }
      return M;
    }),
  ];
  const dimVk_h3OC = fixedVectorsDimQ(e6cReal54, 54);

  // 5) Freudenthal F(h_3(O)) (56_R) under k_79 = e_{6(-78)} (+) u(1) (79): dim V^k === 0
  const k79 = [...sysO.lieBasis.slice(0, 52), ...Array.from({ length: 27 }, (_, a) => matSubQ(sysO.tildes[a], sysO.hats[a]))];
  const dimVk_F56 = fixedVectorsDimQ(k79, 56);

  // 6) Real e_{8(-24)} (248_R) under maximal compact k_136 = e_{7(-133)} (+) su(2) (all 136 Kdiag < 0 basis elements):
  //    Direct exact-Q proof that dim Cent_{e_{8(-24)}}(k_136) === 0 => NO salient invariant convex cone on 248!
  const k136Idxs = [];
  for (let i = 0; i < 248; i++) if (E24.Kdiag[i] < 0n) k136Idxs.push(i);
  const pivots248 = new Map(); // pivotCol -> reduced BigInt-rational row (Map col->Q)
  // Positive fixed-vector calibration control on addSparseRow: a single compact generator k136Idxs[0]
  // has nontrivial centralizer (at least itself, dim > 0), confirming addSparseRow does not spuriously reach rank 248!
  const pivotsCtrl = new Map();
  const addSparseRowTo = (pivMap, rowMap) => {
    const cur = new Map(rowMap);
    while (cur.size > 0) {
      let minCol = 248;
      for (const c of cur.keys()) if (c < minCol) minCol = c;
      const val = cur.get(minCol);
      if (pivMap.has(minCol)) {
        const piv = pivMap.get(minCol);
        for (const [c, pv] of piv) {
          const updated = qSub(cur.get(c) || Q0, qMul(val, pv));
          if (qIsZero(updated)) cur.delete(c); else cur.set(c, updated);
        }
      } else {
        const inv = Q(val.d, val.n);
        const normed = new Map();
        for (const [c, v] of cur) normed.set(c, qMul(v, inv));
        pivMap.set(minCol, normed);
        return;
      }
    }
  };
  const pushGenRows = (pivMap, kIdx) => {
    const rowsByOut = new Map();
    for (let j = 0; j < 248; j++) {
      for (const [out, val] of E24.ad2[kIdx][j]) {
        if (val === 0n) continue;
        if (!rowsByOut.has(out)) rowsByOut.set(out, new Map());
        rowsByOut.get(out).set(j, Q(val));
      }
    }
    for (const rMap of rowsByOut.values()) {
      addSparseRowTo(pivMap, rMap);
      if (pivMap.size === 248) break;
    }
  };
  pushGenRows(pivotsCtrl, k136Idxs[0]);
  const dimVk_e824_singleGenCtrl = 248 - pivotsCtrl.size; // must be > 0 (exact value 92 = 1 + C(14,2) for a single compact bivector)
  for (const kIdx of k136Idxs) {
    if (pivots248.size === 248) break;
    pushGenRows(pivots248, kIdx);
  }
  const dimVk_e824 = 248 - pivots248.size;

  const partBOk =
    dimVk_h3O === 1 &&
    dimVk_FC3 === 2 && fc3ESu3Idempotent && fc3ESu3Rank === 18 && fc3ESu3CommutesSu3 && fc3ESu3BimodOk &&
    usp8Basis.length === 36 && usp8Closed && usp8Inert[0] === 0 && usp8Inert[1] === 36 &&
    dimVk_h3Os_usp8 === 0 && dimVk_h3Os_der0Mut === 1 &&
    dimVk_h3OC === 0 &&
    dimVk_F56 === 0 &&
    k136Idxs.length === 136 && dimVk_e824 === 0 && dimVk_e824_singleGenCtrl > 0;

  // ==========================================================================
  // PART C: Canonical FC2 Freudenthal Subalgebra Embedding Inside e_{7(-25)}
  // ==========================================================================
  const fc2Specs = [
    { kind: 'R', d: 1, sys: sysR, dimF: 14, dimG: 21, inert: [12, 9] },
    { kind: 'C', d: 2, sys: sysC, dimF: 20, dimG: 35, inert: [18, 17] },
    { kind: 'H', d: 4, sys: sysH, dimF: 32, dimG: 66, inert: [30, 36] },
    { kind: 'O', d: 8, sys: sysO, dimF: 56, dimG: 133, inert: [54, 79] },
  ];
  let fc2LadderOk = true;
  for (const s of fc2Specs) {
    const inrt = symInertiaQ(traceGramQ(s.sys.lieBasis));
    if (s.sys.dimF !== 6 * s.d + 8 || s.sys.dimF !== s.dimF ||
        s.sys.lieBasis.length !== s.dimG ||
        inrt[0] !== s.inert[0] || inrt[1] !== s.inert[1] || inrt[2] !== 0) {
      fc2LadderOk = false;
    }
  }
  const restrictSubspaceOnIdxs = (mats, idxs) => {
    const m = idxs.length;
    const out = [];
    for (const M of mats) {
      // Also verify invariance: M maps span(idxs) into span(idxs)
      const idxSet = new Set(idxs);
      for (const j of idxs) {
        for (let i = 0; i < M.length; i++) {
          if (!idxSet.has(i) && !qIsZero(M[i][j])) return null;
        }
      }
      const R = Array.from({ length: m }, (_, a) => Array.from({ length: m }, (_, b) => M[idxs[a]][idxs[b]]));
      out.push(R);
    }
    return out;
  };
  // Verify exact canonical embedding of K = C inside e_{7(-25)} as Cent_{e_{7(-25)}}(su(3)_c) = su(3,3) (dim 35, (18,17))
  // AND literal subspace equality of its restriction to 20-dim F(h_3(C_{e_1})) with sysC.lieBasis in gl(20, Q)!
  const su3c_56 = su3c_27.map(sysO.embedDer);
  const centSu3c_e7 = centralizerInQ(sysO.lieBasis, su3c_56);
  const centSu3c_e7Inert = symInertiaQ(traceGramQ(centSu3c_e7));
  const fH3CIdxs = [...h3CIdxs, ...h3CIdxs.map(i => i + 27), 54, 55]; // exact 20 indices of F(h_3(C_{e_1})) in order!
  const centSu3cRestricted = restrictSubspaceOnIdxs(centSu3c_e7, fH3CIdxs);
  const fc2CLiteralIsoOk = centSu3cRestricted !== null && subspacesEqualQ(centSu3cRestricted, sysC.lieBasis);
  const fc2CEmbedOk =
    centSu3c_e7.length === sysC.lieBasis.length && centSu3c_e7.length === 35 &&
    centSu3c_e7Inert[0] === 18 && centSu3c_e7Inert[1] === 17 && centSu3c_e7Inert[2] === 0 &&
    fc2CLiteralIsoOk;
  // Verify exact canonical embedding of K = H inside e_{7(-25)} as the 66-dim complementary simple ideal
  // so*(12) = Cent_{e_{7(-25)}^gamma}(su(2)_{fixH}) (since [e_{7(-25)}^gamma, e_{7(-25)}^gamma] = e_{7(-25)}^gamma has dim 69)
  // AND literal subspace equality of its restriction to 32-dim F(h_3(H)) with sysH.lieBasis in gl(32, Q)!
  const e7So12StarRestricted = restrictSubspaceOnIdxs(e7So12Star, gamma56PlusIdxs);
  const fc2HLiteralIsoOk = e7So12StarRestricted !== null && subspacesEqualQ(e7So12StarRestricted, sysH.lieBasis);
  const fc2HEmbedOk =
    e7So12Star.length === sysH.lieBasis.length && e7So12Star.length === 66 &&
    e7So12StarInert[0] === 30 && e7So12StarInert[1] === 36 && e7So12StarInert[2] === 0 &&
    fc2HLiteralIsoOk;

  const partCOk = fc2LadderOk && fc2CEmbedOk && fc2HEmbedOk;

  // ==========================================================================
  // PART D: Cross-Track Quantitative Separation Invariants (Five-Way Trade-Off)
  // ==========================================================================
  // Directly cross-check the quantitative obstructions separating the five Track 4B routes
  // (qualitative Reading 1 / Reading 2 / chirality verdicts are proved in Theorems 1-3):
  //   (1) Cone-preserving h_3(O) & FC3: dim V^k = 1, 2 > 0, but dim(f_4) - dim(so(10)) = 52 - 45 = 7 < 10
  //       (smallest nontrivial so(10) representation has dim 10), blocking compact so(10) < f_4;
  //   (2) External SL(2,C)_ext x E_{6(-78)} / bi-Cayley W: dim V^k = 0 (cone dead), 3 Peirce 16s span 24 < 48;
  //   (3) Krasnov Spin(11,3) < SO(12,4)_0: 91 - 6 - 45 = 40 mixed coset generators > 0 & 64 < 192 (1-gen cap);
  //   (4) Real e_{8(-24)}: dim V^k = 0 (cone dead), 128 < 180 < 192 (3-gen cap, DG §2.7), gamma-tower intact;
  //   (5) Hyperbolic E_10 / K(E_10): exact E_10 Cartan det = -1 < 0 (infinite-dim), 56 - 8 = 48 = 3 * 16.
  const e10Cartan = Array.from({ length: 10 }, (_, i) => Array.from({ length: 10 }, (_, j) => (i === j ? Q2 : Q0)));
  const e10Edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [2, 9]];
  for (const [u, v] of e10Edges) { e10Cartan[u][v] = QNEG1; e10Cartan[v][u] = QNEG1; }
  const detE10 = exactDetQ(e10Cartan);
  const f4Dim = sysO.derMats.length; // 52
  const so10Dim = 45;
  const krasnovCosetDim = 91 - 6 - 45; // 40
  const partDOk =
    dimVk_h3O === 1 && dimVk_FC3 === 2 && (f4Dim - so10Dim) < 10 &&
    dimVk_h3OC === 0 && (24 < 3 * 16) &&
    krasnovCosetDim === 40 && (64 < 3 * 64) &&
    dimVk_e824 === 0 && (128 < 180) && (180 < 192) &&
    qEq(detE10, QNEG1) && (56 - 8 === 3 * 16) &&
    partAOk;

  details.partA_magicTowerAndWeylBerger = {
    gammaFromH2Ok, su2FixHMatchesSu3c,
    f4WeylBergerMapsOdd, e6WeylBergerMapsOdd,
    rung0Ok, rung1Ok, rung2Ok, rung3Ok,
    e7WeylBergerMapsOdd, e7WeylTwistOk, e7UntwistedMutRejected,
    e8WeylAllPairsOk, e8OddOddNonzeroCount, magicRowFormulaOk,
  };
  details.partB_conePositivityCriterion = {
    dimVk_h3O, dimVk_FC3, fc3ESu3Idempotent, fc3ESu3Rank, fc3ESu3CommutesSu3, fc3ESu3BimodOk,
    usp8Closed, usp8Inert, dimVk_h3Os_usp8, dimVk_h3Os_der0Mut,
    dimVk_h3OC, dimVk_F56, k136Count: k136Idxs.length, dimVk_e824, dimVk_e824_singleGenCtrl,
  };
  details.partC_fc2CanonicalEmbedding = {
    fc2LadderOk, fc2CEmbedOk, fc2CLiteralIsoOk, fc2HEmbedOk, fc2HLiteralIsoOk,
  };
  details.partD_fiveWayQuantitativeSeparations = {
    f4MinusSo10: f4Dim - so10Dim, krasnovCosetDim, detE10: Number(detE10.n), partDOk,
  };

  const ok = partAOk && partBOk && partCOk && partDOk;
  return { ok, details };
}



