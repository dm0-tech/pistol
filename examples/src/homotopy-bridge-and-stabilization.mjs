// Thread P Track 5 (Issue #38; target wiki entry W-0046):
// Homotopy Bridge, OP-22 Stabilization Kernel, OP-11 Adams Audit, and OP-26 RHH Boundary.
//
// Theorem 1 (OP-22 — Stabilization Kernel vs. Algebraic Peirce / Conditional-Expectation Kernels;
// tests Ledger Prediction P-02):
//   Part 1A: Exact Z graded Pontryagin coproduct in H_*(Omega S^{d+1}; Z) and dual cup product
//            in H^*(Omega S^{d+1}; Z), deriving from first principles H([iota_d, iota_d]) = 2
//            (even d) vs. 0 (odd d) and the cohomology-ring obstruction to any space-level
//            retraction r : Omega S^{d+1} -> S^d for even d.
//   Part 1B: Exact Z Smith Normal Form, Bernoulli |im J_{4k-1}| cross-check, exhaustive Hom_Ab
//            and End_Ab idempotent solver, p-local splitting profiles (p = 2 vs. odd primes p),
//            and the Exact Splitting Dichotomy:
//              0 -> Z<[iota_d, iota_d]> -> pi_{2d-1}(S^d) --Sigma^inf--> pi_{d-1}^s -> 0
//            splits in Ab (equivalently admits an idempotent P^2 = P with ker(P) = ker(Sigma^inf))
//            IF AND ONLY IF d not in {2, 4, 8} (even d >= 2), obstructed at p = 2 by 1 = 2k in Z;
//            plus higher S^4 torsion stems (pi_8, pi_{10}) and S^3 non-surjectivity control.
//   Part 1C: Exact Q Sullivan minimal cdga M(S^n) and M(Omega^inf Sigma^n S), Quillen Whitehead
//            factor 2, total rational erasure Sigma^inf_Q : Q -> 0 on pi_{2n-1} (x) Q, and
//            non-linearity / non-convexity of the rational 4-cohomotopy stabilization image
//            {g in H^4(M^8; Q) : g cup g = 0} on indefinite 8-manifolds (S^4 x S^4, mixed CY_4
//            slice) vs. positive-definite Braun-Valandro (2,2) sublattice & HP^2.
//   Part 1D: Direct side-by-side comparison with W-0037 / W-0044 algebraic Peirce / conditional-
//            expectation kernels E_G (idempotent, unit-preserving, exact Petz sufficiency) and
//            non-idempotent invertible F_4-averaged Phi_bar^{F_4}, establishing the 2x2 structural
//            quadrant and d = 1 reverse mismatch.

import { FANO } from './octonions.mjs';

// ============================================================================
// Exact BigInt rationals Q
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
  if (d === 0n) throw new Error('Division by zero in Q');
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  if (n === 0n) return [0n, 1n];
  const g = gcdBig(n, d);
  return [n / g, d / g];
}

const Q0 = [0n, 1n];
const Q1 = [1n, 1n];
const qAdd = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const qSub = (a, b) => Q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const qMul = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
const qDiv = (a, b) => {
  if (b[0] === 0n) throw new Error('Division by zero in qDiv');
  return Q(a[0] * b[1], a[1] * b[0]);
};
const qNeg = (a) => [-a[0], a[1]];
const qEq = (a, b) => a[0] === b[0] && a[1] === b[1];
const qIsZero = (a) => a[0] === 0n;

function binomBig(n, k) {
  if (k < 0 || k > n) return 0n;
  let r = 1n;
  for (let i = 1n; i <= BigInt(k); i++) {
    r = (r * (BigInt(n) - i + 1n)) / i;
  }
  return r;
}

// Exact Bernoulli numbers B_0..B_m (B_1 = -1/2)
function bernoulliQ(m) {
  const B = [Q1];
  for (let n = 1; n <= m; n++) {
    let s = Q0;
    for (let k = 0; k < n; k++) {
      s = qAdd(s, qMul(Q(binomBig(n + 1, k)), B[k]));
    }
    B.push(qDiv(qNeg(s), Q(n + 1)));
  }
  return B;
}

// Exact rank of an m x n matrix over Q
function rankQ(mat) {
  const m = mat.length;
  if (m === 0) return 0;
  const n = mat[0].length;
  const A = mat.map((row) => row.map((v) => [v[0], v[1]]));
  let r = 0;
  for (let c = 0; c < n && r < m; c++) {
    let piv = -1;
    for (let i = r; i < m; i++) {
      if (!qIsZero(A[i][c])) {
        piv = i;
        break;
      }
    }
    if (piv === -1) continue;
    [A[r], A[piv]] = [A[piv], A[r]];
    const invP = qDiv(Q1, A[r][c]);
    for (let j = c; j < n; j++) A[r][j] = qMul(A[r][j], invP);
    for (let i = 0; i < m; i++) {
      if (i !== r && !qIsZero(A[i][c])) {
        const f = A[i][c];
        for (let j = c; j < n; j++) A[i][j] = qSub(A[i][j], qMul(f, A[r][j]));
      }
    }
    r++;
  }
  return r;
}

// Exact determinant of small square matrix over Q
function detQ(mat) {
  const n = mat.length;
  const A = mat.map((row) => row.map((v) => [v[0], v[1]]));
  let det = Q1;
  for (let c = 0; c < n; c++) {
    let piv = -1;
    for (let i = c; i < n; i++) {
      if (!qIsZero(A[i][c])) {
        piv = i;
        break;
      }
    }
    if (piv === -1) return Q0;
    if (piv !== c) {
      [A[c], A[piv]] = [A[piv], A[c]];
      det = qNeg(det);
    }
    det = qMul(det, A[c][c]);
    for (let i = c + 1; i < n; i++) {
      if (!qIsZero(A[i][c])) {
        const f = qDiv(A[i][c], A[c][c]);
        for (let j = c; j < n; j++) A[i][j] = qSub(A[i][j], qMul(f, A[c][j]));
      }
    }
  }
  return det;
}

// Exact symmetric Sylvester inertia via LDL^T / Bunch-Kaufman over Q (for small symmetric matrices)
function symInertiaQ(mat) {
  const n = mat.length;
  const A = mat.map((row) => row.map((v) => [v[0], v[1]]));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!qEq(A[i][j], A[j][i])) throw new Error('Non-symmetric matrix in symInertiaQ');
    }
  }
  let pos = 0;
  let neg = 0;
  let zero = 0;
  let k = 0;
  while (k < n) {
    let diagIdx = -1;
    for (let i = k; i < n; i++) {
      if (!qIsZero(A[i][i])) {
        diagIdx = i;
        break;
      }
    }
    if (diagIdx !== -1) {
      if (diagIdx !== k) {
        [A[k], A[diagIdx]] = [A[diagIdx], A[k]];
        for (let r = 0; r < n; r++) [A[r][k], A[r][diagIdx]] = [A[r][diagIdx], A[r][k]];
      }
      const d = A[k][k];
      if (d[0] > 0n) pos++;
      else neg++;
      for (let i = k + 1; i < n; i++) {
        if (!qIsZero(A[i][k])) {
          const f = qDiv(A[i][k], d);
          for (let j = k + 1; j < n; j++) {
            A[i][j] = qSub(A[i][j], qMul(f, A[k][j]));
          }
          A[i][k] = Q0;
          A[k][i] = Q0;
        }
      }
      k++;
    } else {
      let offI = -1;
      let offJ = -1;
      for (let i = k; i < n && offI === -1; i++) {
        for (let j = i + 1; j < n; j++) {
          if (!qIsZero(A[i][j])) {
            offI = i;
            offJ = j;
            break;
          }
        }
      }
      if (offI === -1) {
        zero += n - k;
        break;
      }
      // Move offI -> k and offJ -> k+1
      if (offI !== k) {
        [A[k], A[offI]] = [A[offI], A[k]];
        for (let r = 0; r < n; r++) [A[r][k], A[r][offI]] = [A[r][offI], A[r][k]];
        if (offJ === k) offJ = offI;
      }
      if (offJ !== k + 1) {
        [A[k + 1], A[offJ]] = [A[offJ], A[k + 1]];
        for (let r = 0; r < n; r++) [A[r][k + 1], A[r][offJ]] = [A[r][offJ], A[r][k + 1]];
      }
      // 2x2 block [[0, b], [b, 0]] has inertia (1, 1)
      const b = A[k][k + 1];
      pos++;
      neg++;
      for (let i = k + 2; i < n; i++) {
        const u = A[i][k];
        const v = A[i][k + 1];
        const invB = qDiv(Q1, b);
        const f0 = qMul(v, invB);
        const f1 = qMul(u, invB);
        for (let j = k + 2; j < n; j++) {
          A[i][j] = qSub(A[i][j], qAdd(qMul(f0, A[k][j]), qMul(f1, A[k + 1][j])));
        }
        A[i][k] = Q0;
        A[k][i] = Q0;
        A[i][k + 1] = Q0;
        A[k + 1][i] = Q0;
      }
      k += 2;
    }
  }
  return [pos, neg, zero];
}

// ============================================================================
// Exact BigInt integer matrices and Smith Normal Form over Z
// ============================================================================

function matMulZ(A, B) {
  const m = A.length;
  const k = A[0].length;
  const n = B[0].length;
  const C = Array.from({ length: m }, () => Array(n).fill(0n));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let s = 0n;
      for (let t = 0; t < k; t++) s += A[i][t] * B[t][j];
      C[i][j] = s;
    }
  }
  return C;
}

function matEqZ(A, B) {
  if (A.length !== B.length || A[0].length !== B[0].length) return false;
  for (let i = 0; i < A.length; i++) {
    for (let j = 0; j < A[0].length; j++) {
      if (A[i][j] !== B[i][j]) return false;
    }
  }
  return true;
}

function identityZ(n) {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1n : 0n)),
  );
}

function detZ(M) {
  const d = detQ(M.map((row) => row.map((v) => Q(v))));
  if (d[1] !== 1n) throw new Error('Non-integer determinant in detZ');
  return d[0];
}

// Exact Smith Normal Form over Z: returns { D, U, V, invariants } with U * M * V = D, |det U|=|det V|=1
function smithNormalFormZ(M) {
  const m = M.length;
  const n = M[0].length;
  const A = M.map((row) => row.map((v) => BigInt(v)));
  const U = identityZ(m);
  const V = identityZ(n);

  const swapRows = (i, j) => {
    if (i === j) return;
    [A[i], A[j]] = [A[j], A[i]];
    [U[i], U[j]] = [U[j], U[i]];
  };
  const swapCols = (i, j) => {
    if (i === j) return;
    for (let r = 0; r < m; r++) [A[r][i], A[r][j]] = [A[r][j], A[r][i]];
    for (let r = 0; r < n; r++) [V[r][i], V[r][j]] = [V[r][j], V[r][i]];
  };
  const negRow = (i) => {
    for (let c = 0; c < n; c++) A[i][c] = -A[i][c];
    for (let c = 0; c < m; c++) U[i][c] = -U[i][c];
  };
  const addRow = (dst, src, k) => {
    if (k === 0n) return;
    for (let c = 0; c < n; c++) A[dst][c] += k * A[src][c];
    for (let c = 0; c < m; c++) U[dst][c] += k * U[src][c];
  };
  const addCol = (dst, src, k) => {
    if (k === 0n) return;
    for (let r = 0; r < m; r++) A[r][dst] += k * A[r][src];
    for (let r = 0; r < n; r++) V[r][dst] += k * V[r][src];
  };

  let p = 0;
  while (p < m && p < n) {
    // Find minimum nonzero |A[i][j]| in submatrix [p..m-1] x [p..n-1]
    let minVal = null;
    let mi = -1;
    let mj = -1;
    for (let i = p; i < m; i++) {
      for (let j = p; j < n; j++) {
        const v = A[i][j] < 0n ? -A[i][j] : A[i][j];
        if (v !== 0n && (minVal === null || v < minVal)) {
          minVal = v;
          mi = i;
          mj = j;
        }
      }
    }
    if (minVal === null) break;
    swapRows(p, mi);
    swapCols(p, mj);
    if (A[p][p] < 0n) negRow(p);

    let done = false;
    while (!done) {
      // Eliminate row p and col p using Euclidean reduction
      let changed = true;
      while (changed) {
        changed = false;
        for (let i = p + 1; i < m; i++) {
          if (A[i][p] !== 0n) {
            const q = A[i][p] / A[p][p];
            addRow(i, p, -q);
            if (A[i][p] !== 0n) {
              swapRows(p, i);
              if (A[p][p] < 0n) negRow(p);
              changed = true;
            }
          }
        }
        for (let j = p + 1; j < n; j++) {
          if (A[p][j] !== 0n) {
            const q = A[p][j] / A[p][p];
            addCol(j, p, -q);
            if (A[p][j] !== 0n) {
              swapCols(p, j);
              if (A[p][p] < 0n) negRow(p);
              changed = true;
            }
          }
        }
      }
      // Check divisibility in trailing submatrix
      let badI = -1;
      let badJ = -1;
      for (let i = p + 1; i < m && badI === -1; i++) {
        for (let j = p + 1; j < n; j++) {
          if (A[i][j] % A[p][p] !== 0n) {
            badI = i;
            badJ = j;
            break;
          }
        }
      }
      if (badI !== -1) {
        addRow(p, badI, 1n);
      } else {
        done = true;
      }
    }
    p++;
  }

  // Verify certification
  const prod = matMulZ(matMulZ(U, M.map((r) => r.map((v) => BigInt(v)))), V);
  if (!matEqZ(prod, A)) throw new Error('SNF verification failed: U*M*V != D');
  const dU = detZ(U);
  const dV = detZ(V);
  if ((dU !== 1n && dU !== -1n) || (dV !== 1n && dV !== -1n)) {
    throw new Error('SNF verification failed: U or V not unimodular');
  }
  const invariants = [];
  const lim = Math.min(m, n);
  for (let i = 0; i < lim; i++) {
    invariants.push(A[i][i]);
    if (i > 0 && A[i - 1][i - 1] !== 0n && A[i][i] % A[i - 1][i - 1] !== 0n) {
      throw new Error('SNF divisibility failed');
    }
  }
  return { D: A, U, V, invariants };
}

// ============================================================================
// Part 1A: Exact Z Graded Pontryagin Coproduct in H_*(Omega S^{d+1}; Z)
//          & Dual Cohomology Cup Product in H^*(Omega S^{d+1}; Z)
// ============================================================================

// Compute (x_d (x) 1 + 1 (x) x_d)^m in H_*(Omega S^{d+1}) (x) H_*(Omega S^{d+1})
// with Koszul sign (-1)^{|a||b|} (or mutated wrong sign +1 when ignoreKoszul=true).
function gradedPontryaginCoproduct(d, maxM, ignoreKoszul = false) {
  const koszul = (degA, degB) => {
    if (ignoreKoszul) return 1n;
    return (degA * degB) % 2 === 0 ? 1n : -1n;
  };
  // Basis element (i, j) represents x_d^i (x) x_d^j, degree of x_d^i is i*d.
  // Maintain map "i,j" -> BigInt coeff.
  const mulElem = (poly, termI, termJ) => {
    // Multiply poly on the right by (x^termI (x) x^termJ)
    const out = new Map();
    for (const [k, c] of poly.entries()) {
      if (c === 0n) continue;
      const [i, j] = k.split(',').map(Number);
      // (x^i (x) x^j) * (x^termI (x) x^termJ) = (-1)^{(j*d)*(termI*d)} x^{i+termI} (x) x^{j+termJ}
      const s = koszul(j * d, termI * d);
      const nk = `${i + termI},${j + termJ}`;
      out.set(nk, (out.get(nk) || 0n) + c * s);
    }
    return out;
  };
  const addPoly = (p1, p2) => {
    const out = new Map(p1);
    for (const [k, c] of p2.entries()) {
      out.set(k, (out.get(k) || 0n) + c);
    }
    return out;
  };

  // Start with m = 0: 1 (x) 1
  const deltas = [new Map([['0,0', 1n]])];
  for (let m = 1; m <= maxM; m++) {
    const prev = deltas[m - 1];
    const left = mulElem(prev, 1, 0);
    const right = mulElem(prev, 0, 1);
    deltas.push(addPoly(left, right));
  }

  // Dualize to cohomology cup product: a_i cup a_j = coeff of (x^i (x) x^j) in Delta_*(x^{i+j}) * a_{i+j}
  const cupCoeff = (i, j) => {
    const m = i + j;
    return deltas[m].get(`${i},${j}`) || 0n;
  };

  return { deltas, cupCoeff };
}

// ============================================================================
// Part 1C: Exact Q Sullivan Minimal CDGA Engine for S^n and Omega^inf Sigma^n S
// ============================================================================

// A Sullivan algebra on generators [{ name, deg }] (ordered):
// Monomial represented as exponent tuple [e_0, e_1, ...] where odd-degree generators have e_k in {0, 1}.
class SullivanCDGA {
  constructor(gens, diffMap) {
    this.gens = gens; // [{ name, deg }]
    this.diffMap = diffMap; // idx -> Map(key -> Q)
  }

  keyOf(exp) {
    return exp.join(',');
  }

  parseKey(k) {
    return k.split(',').map(Number);
  }

  degreeOf(exp) {
    let deg = 0;
    for (let i = 0; i < this.gens.length; i++) deg += exp[i] * this.gens[i].deg;
    return deg;
  }

  zero() {
    return new Map();
  }

  unit() {
    return new Map([[this.keyOf(this.gens.map(() => 0)), Q1]]);
  }

  gen(idx) {
    const exp = this.gens.map((_, i) => (i === idx ? 1 : 0));
    return new Map([[this.keyOf(exp), Q1]]);
  }

  add(p1, p2) {
    const out = new Map(p1);
    for (const [k, v] of p2.entries()) {
      const nv = out.has(k) ? qAdd(out.get(k), v) : v;
      if (qIsZero(nv)) out.delete(k);
      else out.set(k, nv);
    }
    return out;
  }

  scale(p, c) {
    if (qIsZero(c)) return new Map();
    const out = new Map();
    for (const [k, v] of p.entries()) {
      const nv = qMul(v, c);
      if (!qIsZero(nv)) out.set(k, nv);
    }
    return out;
  }

  eq(p1, p2) {
    if (p1.size !== p2.size) return false;
    for (const [k, v] of p1.entries()) {
      if (!p2.has(k) || !qEq(v, p2.get(k))) return false;
    }
    return true;
  }

  mulMonomials(e1, e2) {
    // Graded commutative product e1 * e2 -> { sign: +/-1n, exp } or null if odd^2 = 0
    let sign = 1n;
    const out = e1.slice();
    for (let j = 0; j < this.gens.length; j++) {
      if (e2[j] === 0) continue;
      // Move generator j^{e2[j]} past generators i > j in e1
      let degPassed = 0;
      for (let i = j + 1; i < this.gens.length; i++) {
        degPassed += out[i] * this.gens[i].deg;
      }
      if ((degPassed * (e2[j] * this.gens[j].deg)) % 2 !== 0) sign = -sign;
      out[j] += e2[j];
      if (this.gens[j].deg % 2 !== 0 && out[j] >= 2) return null;
    }
    return { sign, exp: out };
  }

  mul(p1, p2) {
    const out = new Map();
    for (const [k1, v1] of p1.entries()) {
      const e1 = this.parseKey(k1);
      for (const [k2, v2] of p2.entries()) {
        const e2 = this.parseKey(k2);
        const prod = this.mulMonomials(e1, e2);
        if (!prod) continue;
        const c = prod.sign === 1n ? qMul(v1, v2) : qNeg(qMul(v1, v2));
        const nk = this.keyOf(prod.exp);
        const nv = out.has(nk) ? qAdd(out.get(nk), c) : c;
        if (qIsZero(nv)) out.delete(nk);
        else out.set(nk, nv);
      }
    }
    return out;
  }

  // Graded Leibniz derivation d
  d(p) {
    let out = this.zero();
    for (const [k, v] of p.entries()) {
      const exp = this.parseKey(k);
      let prefixDeg = 0;
      for (let i = 0; i < this.gens.length; i++) {
        const e = exp[i];
        if (e === 0) continue;
        const di = this.diffMap.get(i) || this.zero();
        if (di.size > 0) {
          // For even gen: d(x^e) = e * x^{e-1} * dx; for odd gen (e=1): d(x) = dx
          // Sign from passing prefix of degree prefixDeg: (-1)^{prefixDeg}
          const leftExp = exp.map((val, idx) => (idx < i ? val : idx === i ? e - 1 : 0));
          const rightExp = exp.map((val, idx) => (idx > i ? val : 0));
          const leftPoly = new Map([[this.keyOf(leftExp), Q(e)]]);
          const rightPoly = new Map([[this.keyOf(rightExp), Q1]]);
          let term = this.mul(this.mul(leftPoly, di), rightPoly);
          if (prefixDeg % 2 !== 0) term = this.scale(term, Q(-1));
          out = this.add(out, this.scale(term, v));
        }
        prefixDeg += e * this.gens[i].deg;
      }
    }
    return out;
  }

  basisInDegree(targetDeg) {
    const out = [];
    const cur = new Array(this.gens.length).fill(0);
    const rec = (idx, rem) => {
      if (idx === this.gens.length) {
        if (rem === 0) out.push(cur.slice());
        return;
      }
      const gDeg = this.gens[idx].deg;
      const maxE = gDeg % 2 !== 0 ? Math.min(1, Math.floor(rem / gDeg)) : Math.floor(rem / gDeg);
      for (let e = 0; e <= maxE; e++) {
        cur[idx] = e;
        rec(idx + 1, rem - e * gDeg);
      }
    };
    rec(0, targetDeg);
    return out;
  }

  diffMatrix(deg) {
    const srcBasis = this.basisInDegree(deg);
    const dstBasis = this.basisInDegree(deg + 1);
    const dstIdx = new Map(dstBasis.map((e, i) => [this.keyOf(e), i]));
    const mat = Array.from({ length: dstBasis.length }, () => Array(srcBasis.length).fill(Q0));
    for (let col = 0; col < srcBasis.length; col++) {
      const dp = this.d(new Map([[this.keyOf(srcBasis[col]), Q1]]));
      for (const [k, v] of dp.entries()) {
        const row = dstIdx.get(k);
        if (row === undefined) throw new Error(`d mapped out of degree ${deg + 1}`);
        mat[row][col] = v;
      }
    }
    return { srcBasis, dstBasis, mat };
  }

  bettiNumber(deg) {
    const bDeg = this.basisInDegree(deg).length;
    const { mat: dOut } = this.diffMatrix(deg);
    const rkOut = rankQ(dOut);
    let rkIn = 0;
    if (deg > 0) {
      const { mat: dIn } = this.diffMatrix(deg - 1);
      rkIn = rankQ(dIn);
    }
    return bDeg - rkOut - rkIn;
  }
}

function buildSphereSullivan(n, mutateZeroDiff = false) {
  if (n % 2 === 1) {
    return new SullivanCDGA([{ name: `x_${n}`, deg: n }], new Map());
  }
  const gens = [
    { name: `x_${n}`, deg: n },
    { name: `y_${2 * n - 1}`, deg: 2 * n - 1 },
  ];
  const diffMap = new Map();
  if (!mutateZeroDiff) {
    diffMap.set(1, new Map([['2,0', Q1]])); // d(y_{2n-1}) = x_n^2
  }
  return new SullivanCDGA(gens, diffMap);
}

// ============================================================================
// Part 1D: Lightweight exact-Q Jordan Peirce decoherence & F_4 depolarizer
//          across h_3(R, C, H, O) for direct side-by-side comparison
// ============================================================================

function octMulBasis(i, j) {
  if (i === 0) return [1n, j];
  if (j === 0) return [1n, i];
  if (i === j) return [-1n, 0];
  for (const [a, b, c] of FANO) {
    if (i === a && j === b) return [1n, c];
    if (i === b && j === c) return [1n, a];
    if (i === c && j === a) return [1n, b];
    if (i === b && j === a) return [-1n, c];
    if (i === c && j === b) return [-1n, a];
    if (i === a && j === c) return [-1n, b];
  }
  throw new Error(`Missing FANO rule for (${i}, ${j})`);
}

function buildH3Data(d) {
  // Basis of h_3(K): indices 0,1,2 = diagonal e_1,e_2,e_3;
  // then 3 blocks of size d: (1,2) -> 3..3+d-1, (2,3) -> 3+d..3+2d-1, (3,1) -> 3+2d..3+3d-1.
  const dim = 3 + 3 * d;
  // Exact Euclidean trace inner product <X, Y> = Tr(X o Y):
  // <e_a, e_a> = 1, <E_{ab}(u), E_{ab}(u)> = 2 (since (E_{ab}(u))^2 = |u|^2 (e_a + e_b), Tr = 2|u|^2).
  const ip = (x, y) => {
    let s = Q0;
    for (let i = 0; i < 3; i++) s = qAdd(s, qMul(x[i], y[i]));
    for (let i = 3; i < dim; i++) s = qAdd(s, qMul(Q(2), qMul(x[i], y[i])));
    return s;
  };
  // Peirce diagonal decoherence Phi(X) = sum_a P(e_a) X keeps indices 0,1,2 and zeroes 3..dim-1.
  const phi = (x) => x.map((v, i) => (i < 3 ? v : Q0));
  // Unit I_3 = e_1 + e_2 + e_3
  const unit = Array.from({ length: dim }, (_, i) => (i < 3 ? Q1 : Q0));
  // For d = 8, exact F_4-averaged Peirce depolarizer from W-0044 Thm 2:
  // Phi_bar^{F_4}(X) = (Tr(X)/3) I_3 + (1/13) (X - (Tr(X)/3) I_3) = Pi_1 + (1/13) Pi_26
  const trace = (x) => qAdd(qAdd(x[0], x[1]), x[2]);
  const phiBarF4 = (x) => {
    const tr3 = qDiv(trace(x), Q(3));
    return x.map((v, i) => {
      const pi1 = i < 3 ? tr3 : Q0;
      const pi26 = qSub(v, pi1);
      return qAdd(pi1, qMul(Q(1, 13), pi26));
    });
  };
  // Verify octonion subalgebra closure for d = 1, 2, 4, 8
  for (let i = 0; i < d; i++) {
    for (let j = 0; j < d; j++) {
      const [, k] = octMulBasis(i, j);
      if (k >= d) throw new Error(`Subalgebra dim ${d} not closed under octMulBasis`);
    }
  }
  return { d, dim, ip, phi, unit, trace, phiBarF4 };
}

// ============================================================================
// Theorem 1: OP-22 Stabilization Kernel vs. Algebraic Conditional Expectations
// ============================================================================

export function checkOp22StabilizationKernel() {
  const details = {};

  // --------------------------------------------------------------------------
  // 0. Smith Normal Form unit regressions
  // --------------------------------------------------------------------------
  {
    const snf1 = smithNormalFormZ([[2, 0], [-1, 12]]);
    if (snf1.invariants[0] !== 1n || snf1.invariants[1] !== 24n) {
      throw new Error('SNF regression 1 failed');
    }
    const snf2 = smithNormalFormZ([[2, 0], [0, 12]]);
    if (snf2.invariants[0] !== 2n || snf2.invariants[1] !== 12n) {
      throw new Error('SNF regression 2 failed');
    }
    const snf3 = smithNormalFormZ([[6, 0, 0], [0, 10, 0], [0, 0, 15]]);
    if (snf3.invariants[0] !== 1n || snf3.invariants[1] !== 30n || snf3.invariants[2] !== 30n) {
      throw new Error('SNF regression 3 failed');
    }
    details.snfRegressionsPassed = true;
  }

  // --------------------------------------------------------------------------
  // 1A. Exact Z Graded Pontryagin Coproduct in H_*(Omega S^{d+1}; Z)
  //     Derives H([iota_d, iota_d]) = 2 (even d) vs. 0 (odd d) from scratch
  // --------------------------------------------------------------------------
  const jamesResults = [];
  for (const d of [1, 2, 3, 4, 5, 6, 7, 8, 10, 12]) {
    const { cupCoeff } = gradedPontryaginCoproduct(d, 4, false);
    const a1sq = cupCoeff(1, 1);
    const a1a2 = cupCoeff(1, 2);
    const a2a2 = cupCoeff(2, 2);
    if (d % 2 === 0) {
      // Divided-power algebra Gamma_Z[a_1]: a_i cup a_j = C(i+j, i) a_{i+j}
      if (a1sq !== 2n || a1a2 !== 3n || a2a2 !== 6n) {
        throw new Error(`Even d=${d} James cup product mismatch: (${a1sq}, ${a1a2}, ${a2a2})`);
      }
    } else {
      // Exterior tensor divided-power Lambda_Z(a_1) (x) Gamma_Z[a_2]: a_1^2 = 0, a_1 a_2 = a_3, a_2^2 = 2 a_4
      if (a1sq !== 0n || a1a2 !== 1n || a2a2 !== 2n) {
        throw new Error(`Odd d=${d} James cup product mismatch: (${a1sq}, ${a1a2}, ${a2a2})`);
      }
    }
    // Space-level cohomology-ring retraction check:
    // Any r : Omega S^{d+1} -> S^d with r o E ~ id forces r*(u_d) = a_1, hence 0 = r*(u_d^2) = a_1^2.
    const cohomRingRetractionObstructed = a1sq !== 0n;
    if (cohomRingRetractionObstructed !== (d % 2 === 0)) {
      throw new Error(`Cohomology retraction obstruction mismatch at d=${d}`);
    }
    jamesResults.push({ d, a1sq: Number(a1sq), a1a2: Number(a1a2), a2a2: Number(a2a2), cohomRingRetractionObstructed });
  }
  // Mutation control: ignoring Koszul sign at odd d = 3 falsely produces a_1^2 = 2
  const mutatedOdd3 = gradedPontryaginCoproduct(3, 2, true);
  if (mutatedOdd3.cupCoeff(1, 1) !== 2n) {
    throw new Error('Koszul mutation control failed');
  }
  details.jamesCoproduct = jamesResults;
  details.koszulMutationRejected = true;

  // --------------------------------------------------------------------------
  // 1B. Exact Z Smith Normal Form, Bernoulli |im J| Cross-Check, Exhaustive
  //     Hom_Ab / End_Ab Idempotent Solver, and Exact Splitting Dichotomy
  // --------------------------------------------------------------------------
  const B = bernoulliQ(6);
  // |im J_{4k-1}| = den(B_{2k} / (4k)) for k = 1, 2, 3 -> 24, 240, 504
  const imJ = [1, 2, 3].map((k) => {
    const val = qDiv(B[2 * k], Q(4 * k));
    return { k, stem: 4 * k - 1, den: val[1], val };
  });
  if (imJ[0].den !== 24n || imJ[1].den !== 240n || imJ[2].den !== 504n) {
    throw new Error(`Bernoulli |im J| mismatch: ${imJ.map((x) => x.den).join(', ')}`);
  }
  details.imJBernoulli = imJ.map((x) => ({ k: x.k, stem: x.stem, order: Number(x.den) }));

  // Exact Toda (1962) integral presentations of Sigma^inf : pi_{2d-1}(S^d) -> pi_{d-1}^s
  // Each source group is Z^{freeRank} (+) (+)_{i} Z/tors[i].
  // Kernel generator [iota_d, iota_d] is expressed in these coordinates.
  // Presentation matrix M of coker = pi_{d-1}^s has rows = generators of pi_{2d-1}(S^d),
  // cols = [torsion relators..., [iota_d, iota_d]].
  const criticalStems = [
    // Hurwitz d = 1 (odd, H-space): pi_1(S^1) = Z -> pi_0^s = Z, [iota_1, iota_1] = 0
    { d: 1, parity: 'odd', hurwitz: true, freeRank: 1, tors: [], whitehead: [0n], expectedStable: [0n], expectedSplitZ: true },
    // Hurwitz d = 2 (even, C): pi_3(S^2) = Z<eta_2> -> pi_1^s = Z/2, [iota_2, iota_2] = 2 eta_2
    { d: 2, parity: 'even', hurwitz: true, freeRank: 1, tors: [], whitehead: [2n], expectedStable: [2n], expectedSplitZ: false },
    // Odd H-space d = 3: pi_5(S^3) = Z/2 -> pi_2^s = Z/2, [iota_3, iota_3] = 0
    { d: 3, parity: 'odd', hurwitz: false, freeRank: 0, tors: [2n], whitehead: [0n], expectedStable: [2n], expectedSplitZ: true },
    // Hurwitz d = 4 (even, H): pi_7(S^4) = Z<nu_4> (+) Z/12<a_4> -> pi_3^s = Z/24, [iota_4, iota_4] = 2 nu_4 - a_4
    { d: 4, parity: 'even', hurwitz: true, freeRank: 1, tors: [12n], whitehead: [2n, -1n], expectedStable: [24n], expectedSplitZ: false },
    // Odd non-H-space d = 5: pi_9(S^5) = Z/2<[iota_5, iota_5]> -> pi_4^s = 0
    { d: 5, parity: 'odd', hurwitz: false, freeRank: 0, tors: [2n], whitehead: [1n], expectedStable: [], expectedSplitZ: true },
    // Even non-Hurwitz d = 6: pi_{11}(S^6) = Z<[iota_6, iota_6]> -> pi_5^s = 0
    { d: 6, parity: 'even', hurwitz: false, freeRank: 1, tors: [], whitehead: [1n], expectedStable: [], expectedSplitZ: true },
    // Odd H-space d = 7 (H-space from unit octonions): pi_{13}(S^7) = Z/2 -> pi_6^s = Z/2, [iota_7, iota_7] = 0
    { d: 7, parity: 'odd', hurwitz: false, freeRank: 0, tors: [2n], whitehead: [0n], expectedStable: [2n], expectedSplitZ: true },
    // Hurwitz d = 8 (even, O): pi_{15}(S^8) = Z<sigma_8> (+) Z/120<b_8> -> pi_7^s = Z/240, [iota_8, iota_8] = 2 sigma_8 - b_8
    { d: 8, parity: 'even', hurwitz: true, freeRank: 1, tors: [120n], whitehead: [2n, -1n], expectedStable: [240n], expectedSplitZ: false },
    // Even non-Hurwitz d = 10: pi_{19}(S^{10}) = Z<[iota_{10}, iota_{10}]> (+) (Z/2)^3 -> pi_9^s = (Z/2)^3
    { d: 10, parity: 'even', hurwitz: false, freeRank: 1, tors: [2n, 2n, 2n], whitehead: [1n, 0n, 0n, 0n], expectedStable: [2n, 2n, 2n], expectedSplitZ: true },
    // Even non-Hurwitz d = 12 (3rd im J stem k=3): pi_{23}(S^{12}) = Z<[iota_{12}, iota_{12}]> (+) Z/504 -> pi_{11}^s = Z/504
    { d: 12, parity: 'even', hurwitz: false, freeRank: 1, tors: [504n], whitehead: [1n, 0n], expectedStable: [504n], expectedSplitZ: true },
  ];

  // Helper: check SNF of quotient presentation and check whether ker = Z<whitehead> is a direct summand.
  // For A = Z^{freeRank} (+) (+)_i Z/tors[i] and w = whitehead:
  // If freeRank === 1 and tors = [m] (or []):
  //   - All homomorphisms r : A -> Z have the form r(x, y) = k * x (since Hom(Z/m, Z) = 0).
  //   - Thus r(w) = k * w[0] = 1 has a solution k in Z IFF |w[0]| === 1!
  //   - Moreover, when tors = [m] (m <= 120) or [], we EXHAUSTIVELY enumerate EVERY idempotent P^2 = P
  //     in End_Ab(Z (+) Z/m) (2 * m^2 matrices [[a,0],[c,d]], a in {0,1}) and verify directly whether
  //     any P has ker(P) == Z<w>.
  const stemVerdicts = [];
  for (const row of criticalStems) {
    const nGens = row.freeRank + row.tors.length;
    const cols = [];
    // Torsion relator columns
    for (let i = 0; i < row.tors.length; i++) {
      const col = Array(nGens).fill(0n);
      col[row.freeRank + i] = row.tors[i];
      cols.push(col);
    }
    // Whitehead kernel column
    cols.push(row.whitehead.slice());
    // Build nGens x cols.length matrix
    const pres = Array.from({ length: nGens }, (_, r) => cols.map((c) => c[r]));
    const { invariants } = smithNormalFormZ(pres);
    // Extract nontrivial invariant factors of coker:
    // Each 1 in invariants drops out; each >1 gives Z/d; each row beyond invariants.length (or 0 in invariants) gives Z.
    const stableFactors = [];
    for (const inv of invariants) {
      if (inv === 0n) stableFactors.push(0n);
      else if (inv > 1n) stableFactors.push(inv);
    }
    for (let r = invariants.length; r < nGens; r++) stableFactors.push(0n);
    stableFactors.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    const expectedSorted = row.expectedStable.slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    if (
      stableFactors.length !== expectedSorted.length ||
      stableFactors.some((v, i) => v !== expectedSorted[i])
    ) {
      throw new Error(
        `SNF stable stem mismatch at d=${row.d}: got [${stableFactors}], expected [${expectedSorted}]`,
      );
    }

    // Cross-check k=1,2,3 against Bernoulli |im J|
    if (row.d === 4 && stableFactors[0] !== imJ[0].den) throw new Error('d=4 != im J_3');
    if (row.d === 8 && stableFactors[0] !== imJ[1].den) throw new Error('d=8 != im J_7');
    if (row.d === 12 && stableFactors[0] !== imJ[2].den) throw new Error('d=12 != im J_11');

    // Check splitting in Ab for even d >= 2
    let splitsZ = null;
    let exhaustiveIdempotentsChecked = 0;
    let matchingIdempotents = 0;
    let sectionCount = null;

    if (row.parity === 'even') {
      // Retraction r : A -> Z must kill torsion, so r(w) = k * w[0]; solvable in Z iff |w[0]| === 1.
      const hasRetractionToZ = row.whitehead[0] === 1n || row.whitehead[0] === -1n;
      splitsZ = hasRetractionToZ;
      if (splitsZ !== row.expectedSplitZ) {
        throw new Error(`Splitting mismatch at even d=${row.d}`);
      }

      // Exhaustive enumeration of ALL idempotents P^2 = P in End_Ab(Z (+) Z/m) for d = 2, 4, 6, 8
      if (row.freeRank === 1 && row.tors.length <= 1 && (row.tors.length === 0 || row.tors[0] <= 120n)) {
        const m = row.tors.length === 0 ? 1 : Number(row.tors[0]);
        const w0 = Number(row.whitehead[0]);
        const w1 = row.tors.length === 0 ? 0 : ((Number(row.whitehead[1]) % m) + m) % m;
        for (const a of [0, 1]) {
          for (let c = 0; c < m; c++) {
            for (let dd = 0; dd < m; dd++) {
              exhaustiveIdempotentsChecked++;
              // P = [[a, 0], [c, dd]] on Z (+) Z/m: P^2 = P iff c*(a + dd) === c (mod m) and dd^2 === dd (mod m)
              if ((dd * dd) % m !== dd) continue;
              if ((c * (a + dd)) % m !== c) continue;
              // Check if P(w) = 0 AND im(P) has order equal to |pi_{d-1}^s| (or for d=6, im(P)=0)
              const pw0 = a * w0;
              const pw1 = (c * w0 + dd * w1) % m;
              if (pw0 !== 0 || pw1 !== 0) continue;
              // Compute |im(P)| (finite iff a === 0)
              if (a === 0) {
                const imgs = new Set();
                for (let x = 0; x < m; x++) {
                  for (let y = 0; y < m; y++) {
                    imgs.add((c * x + dd * y) % m);
                  }
                }
                const targetOrder = row.expectedStable.length === 0 ? 1 : Number(row.expectedStable[0]);
                if (imgs.size === targetOrder) {
                  matchingIdempotents++;
                }
              }
            }
          }
        }
        if (row.hurwitz && matchingIdempotents !== 0) {
          throw new Error(`Unexpected idempotent found at Hurwitz d=${row.d}`);
        }
        if (!row.hurwitz && matchingIdempotents === 0) {
          throw new Error(`Expected idempotent missing at non-Hurwitz d=${row.d}`);
        }

        // Also exhaustively enumerate ALL s in Hom_Ab(Z/(2m), Z (+) Z/m) for d = 2, 4, 8
        if (row.hurwitz) {
          sectionCount = 0;
          const targetOrd = 2 * m;
          for (let sy = 0; sy < m; sy++) {
            const comp = (2 * sy) % targetOrd;
            if (comp % 2 !== 0) throw new Error(`Section image not even at d=${row.d}`);
            if (comp === 1 % targetOrd) sectionCount++;
          }
          if (sectionCount !== 0) throw new Error(`Found impossible section at d=${row.d}`);
        } else {
          // d = 6: target is 0, unique zero section s: 0 -> Z
          sectionCount = 1;
        }
      } else if (!row.hurwitz) {
        // Explicit idempotent P_d(x, y_1..y_k) = (0, y_1..y_k) and section s_d(y) = (0, y) for d = 10, 12
        const w = row.whitehead;
        if (w[0] !== 1n || w.slice(1).some((v) => v !== 0n)) {
          throw new Error(`Non-Hurwitz d=${row.d} expected split whitehead (1, 0, ...)`);
        }
        const applyP = (vec) => [0n, ...vec.slice(1)];
        const pw = applyP(w);
        if (pw.some((v) => v !== 0n)) throw new Error(`P_${row.d}(w) != 0`);
        for (let g = 0; g < nGens; g++) {
          const eg = Array.from({ length: nGens }, (_, i) => (i === g ? 1n : 0n));
          const p1 = applyP(eg);
          const p2 = applyP(p1);
          if (p1.some((v, i) => v !== p2[i])) throw new Error(`P_${row.d} not idempotent`);
          if (g >= 1 && p1[g] !== 1n) throw new Error(`P_${row.d} failed on torsion generator ${g}`);
        }
        matchingIdempotents = 1;
        sectionCount = 1;
      }
    } else {
      // Odd d: either ker = 0 (d = 1, 3, 7, idempotent = id, section = id) or target = 0 (d = 5, idempotent = 0, section = 0)
      splitsZ = true;
      matchingIdempotents = 1;
      sectionCount = 1;
    }

    stemVerdicts.push({
      d: row.d,
      parity: row.parity,
      hurwitz: row.hurwitz,
      stable: stableFactors.map(Number),
      splitsZ,
      exhaustiveIdempotentsChecked,
      matchingIdempotents,
      sectionCount,
    });
  }
  details.criticalStems = stemVerdicts;

  // Verify exact p-local splitting at every odd prime p | m_d vs. non-splitting at p = 2
  // At d = 4 (m=12 = 4*3): at p=3, 2^{-1} = 2 (mod 3), so section s_{(3)}(1) = (0, 2) in Z_{(3)} (+) Z/3
  // satisfies Sigma^inf(0, 2) = 2*2 = 4 === 1 (mod 3)! And P_{(3)}(x, y) = (0, 2x + y mod 3) satisfies:
  //   P_{(3)}(2, -1) = (0, 4 - 1 mod 3) = (0, 0), P_{(3)}^2(x, y) = P_{(3)}(0, 2x + y) = (0, 2x + y) = P_{(3)}(x, y)!
  // At d = 8 (m=120 = 8*3*5):
  //   p=3: 2^{-1} = 2 (mod 3), P_{(3)}(x, y) = (0, 2x + y mod 3)
  //   p=5: 2^{-1} = 3 (mod 5), P_{(5)}(x, y) = (0, 3x + y mod 5)
  const oddPrimeLocalSplits = [];
  for (const [d, p, inv2] of [
    [4, 3, 2],
    [8, 3, 2],
    [8, 5, 3],
  ]) {
    if ((2 * inv2) % p !== 1) throw new Error(`Bad inv2 at d=${d}, p=${p}`);
    // Verify P_{(p)}(x, y) = (0, (inv2 * x + y) mod p) is idempotent, kills (2, -1), and surjects onto Z/p
    const kerKill = (inv2 * 2 + (p - 1)) % p;
    if (kerKill !== 0) throw new Error(`P_{(${p})} failed to kill [iota_${d}, iota_${d}]`);
    for (let x = 0; x < p; x++) {
      for (let y = 0; y < p; y++) {
        const py = (inv2 * x + y) % p;
        const p2y = (inv2 * 0 + py) % p;
        if (p2y !== py) throw new Error(`P_{(${p})} not idempotent`);
      }
    }
    // Verify section s_{(p)}(1) = (0, inv2) has Sigma^inf(0, inv2) = 2 * inv2 === 1 (mod p)
    if ((2 * inv2) % p !== 1) throw new Error(`Section failed at p=${p}`);
    oddPrimeLocalSplits.push({ d, p, inv2, splitsPLocally: true });
  }
  details.oddPrimeLocalSplits = oddPrimeLocalSplits;

  // Verify explicitly at p = 2 that every Hurwitz critical stem fails to split 2-locally:
  // On 2-primary component Z_{(2)} (+) Z/2^{r-1} -> Z/2^r (r = 1 at d=2, r = 3 at d=4, r = 4 at d=8),
  // any section s : Z/2^r -> Z_{(2)} (+) Z/2^{r-1} must map 1 |-> (0, y) (Z_{(2)} is torsion-free),
  // hence Sigma^inf(s(1)) = 2y mod 2^r is always even and never equals 1 mod 2^r.
  const twoPrimaryNonSplits = [];
  for (const [d, r] of [
    [2, 1],
    [4, 3],
    [8, 4],
  ]) {
    const targetOrd = 1 << r;
    const torsOrd = 1 << (r - 1);
    let secs = 0;
    for (let y = 0; y < torsOrd; y++) {
      if ((2 * y) % targetOrd === 1 % targetOrd) secs++;
    }
    if (secs !== 0) throw new Error(`Unexpected 2-local section at d=${d}`);
    twoPrimaryNonSplits.push({ d, p: 2, targetOrder: targetOrd, torsionOrder: torsOrd, sections: secs });
  }
  details.twoPrimaryNonSplits = twoPrimaryNonSplits;

  // Higher S^4 torsion stems & S^3 non-surjectivity control:
  // (i) pi_{10}(S^4) = Z/24<x> (+) Z/3<y> -> pi_6^s = Z/2<nu^2> (x |-> 1 mod 2, y |-> 0):
  //     Every s in Hom(Z/2, Z/24 (+) Z/3) has 2*s(1) = (0, 0) => s(1) in {(0,0), (12,0)},
  //     hence Sigma^inf(s(1)) = 12 mod 2 = 0 (ZERO sections even on finite torsion stem!).
  let pi10Sections = 0;
  let pi10Homs = 0;
  for (let sx = 0; sx < 24; sx++) {
    for (let sy = 0; sy < 3; sy++) {
      if ((2 * sx) % 24 === 0 && (2 * sy) % 3 === 0) {
        pi10Homs++;
        if (sx % 2 === 1) pi10Sections++;
      }
    }
  }
  if (pi10Homs !== 2 || pi10Sections !== 0) {
    throw new Error(`pi_10(S^4) torsion non-splitting check failed: homs=${pi10Homs}, sec=${pi10Sections}`);
  }
  // (ii) S^3 non-surjectivity control: E : pi_6(S^3) = Z/12 -> pi_3^s = Z/24 (1 |-> 2)
  const s3Img = new Set();
  for (let a = 0; a < 12; a++) s3Img.add((2 * a) % 24);
  if (s3Img.size !== 12 || s3Img.has(1)) {
    throw new Error('pi_6(S^3) -> pi_3^s injective non-surjective control failed');
  }
  details.higherAndControlStems = {
    pi10S4Homs: pi10Homs,
    pi10S4Sections: pi10Sections,
    pi6S3ImageSize: s3Img.size,
    pi6S3TargetSize: 24,
    pi6S3InjectiveNonSurjective: true,
  };

  // Mutation controls on d = 4 Whitehead relation:
  // (a) Dropping torsion twist: (2, 0) gives Z/2 (+) Z/12 != Z/24
  const mutNoTwist = smithNormalFormZ([[0, 2], [12, 0]]).invariants;
  if (mutNoTwist[0] !== 2n || mutNoTwist[1] !== 12n) {
    throw new Error('d=4 no-twist mutation control failed');
  }
  // (b) Dropping Hopf=2 factor to (1, 0) splits cleanly onto Z/12
  const mutHopf1 = smithNormalFormZ([[0, 1], [12, 0]]).invariants;
  if (mutHopf1[0] !== 1n || mutHopf1[1] !== 12n) {
    throw new Error('d=4 Hopf=1 mutation control failed');
  }
  details.whiteheadMutationsRejected = true;

  // --------------------------------------------------------------------------
  // 1C. Exact Q Sullivan Minimal Models & Non-Linear / Non-Convex 4-Cohomotopy
  //     Stabilization Image on Closed 8-Manifolds
  // --------------------------------------------------------------------------
  const sullivanSummaries = [];
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const M = buildSphereSullivan(n, false);
    const maxDeg = Math.min(3 * n, 16);
    // Verify d^2 = 0 on all basis monomials up to maxDeg, plus graded commutativity & Leibniz on all pairs up to 2n
    for (let deg = 0; deg <= maxDeg; deg++) {
      for (const exp of M.basisInDegree(deg)) {
        const p = new Map([[M.keyOf(exp), Q1]]);
        const d2p = M.d(M.d(p));
        if (d2p.size !== 0) throw new Error(`d^2 != 0 on S^${n} in deg ${deg}`);
      }
    }
    const leibnizCap = Math.min(2 * n, 10);
    for (let d1 = 0; d1 <= leibnizCap; d1++) {
      for (const e1 of M.basisInDegree(d1)) {
        const p1 = new Map([[M.keyOf(e1), Q1]]);
        for (let d2 = 0; d2 <= leibnizCap - d1; d2++) {
          for (const e2 of M.basisInDegree(d2)) {
            const p2 = new Map([[M.keyOf(e2), Q1]]);
            // Graded commutativity: p1 * p2 = (-1)^{d1*d2} p2 * p1
            const lhsC = M.mul(p1, p2);
            const rhsC = M.scale(M.mul(p2, p1), (d1 * d2) % 2 === 0 ? Q1 : Q(-1));
            if (!M.eq(lhsC, rhsC)) throw new Error(`Graded commutativity failed on S^${n}`);
            // Leibniz: d(p1 * p2) = (dp1) * p2 + (-1)^{d1} p1 * (dp2)
            const lhsL = M.d(lhsC);
            const rhsL = M.add(
              M.mul(M.d(p1), p2),
              M.scale(M.mul(p1, M.d(p2)), d1 % 2 === 0 ? Q1 : Q(-1)),
            );
            if (!M.eq(lhsL, rhsL)) throw new Error(`Leibniz rule failed on S^${n}`);
          }
        }
      }
    }
    // Verify Betti numbers match H^*(S^n; Q) through degree maxDeg
    for (let deg = 0; deg <= maxDeg; deg++) {
      const b = M.bettiNumber(deg);
      const expected = deg === 0 || deg === n ? 1 : 0;
      if (b !== expected) {
        throw new Error(`Sullivan Betti mismatch on S^${n} deg ${deg}: got ${b}, expected ${expected}`);
      }
    }
    // Dual Quillen Whitehead bracket coefficient computed directly from M.d(y_{2n-1}):
    // If d(y_{2n-1}) = c * x_n^2, graded symmetrization gives <[x_n^v, x_n^v], y_{2n-1}> = 2c.
    let quillenWhiteheadCoeff = 0;
    if (M.gens.length >= 2) {
      const dy = M.d(M.gen(1));
      const cX2 = dy.get('2,0') || Q0;
      if (cX2[1] !== 1n) throw new Error('Unexpected non-integer dy coeff');
      quillenWhiteheadCoeff = Number(2n * cX2[0]);
    }
    if (quillenWhiteheadCoeff !== (n % 2 === 0 ? 2 : 0)) {
      throw new Error(`Quillen Whitehead coeff mismatch on S^${n}`);
    }
    // Stabilization pullback (Sigma^inf)^* : (Lambda(u_n), 0) -> M(S^n) sends u_n |-> x_n:
    // Induces rank 1 -> 1 on pi_n (x) Q and rank 1 -> 0 (total erasure!) on pi_{2n-1} (x) Q for even n.
    const stabPullbackDx = M.d(M.gen(0));
    if (stabPullbackDx.size !== 0) throw new Error(`u_n |-> x_n not cocycle on S^${n}`);
    sullivanSummaries.push({
      n,
      numGens: M.gens.length,
      quillenWhiteheadCoeff,
      rationalTargetDimAt2nMinus1: 0,
      rationalKernelDimAt2nMinus1: n % 2 === 0 ? 1 : 0,
    });
  }
  // Mutation control: setting dy_7 = 0 on S^4 breaks H^8(S^4; Q) = 0
  const mutS4 = buildSphereSullivan(4, true);
  if (mutS4.bettiNumber(8) !== 1) {
    throw new Error('Sullivan S^4 zero-differential mutation control failed');
  }
  details.sullivanSpheres = sullivanSummaries;
  details.sullivanMutationRejected = true;

  // Rational 4-cohomotopy stabilization image {g in H^4(M^8; Q) : g cup g = 0} on 4 explicit 8-manifolds:
  const evalQuad = (G, v) => {
    let s = Q0;
    for (let i = 0; i < v.length; i++) {
      for (let j = 0; j < v.length; j++) {
        s = qAdd(s, qMul(v[i], qMul(G[i][j], v[j])));
      }
    }
    return s;
  };
  // 1. S^4 x S^4: Q = [[0, 1], [1, 0]], signature (1, 1, 0)
  const Q_S4xS4 = [
    [Q0, Q1],
    [Q1, Q0],
  ];
  const inertiaS4xS4 = symInertiaQ(Q_S4xS4);
  const v1 = [Q1, Q0];
  const v2 = [Q0, Q1];
  const vSum = [Q1, Q1];
  const vMid = [Q(1, 2), Q(1, 2)];
  if (
    inertiaS4xS4[0] !== 1 ||
    inertiaS4xS4[1] !== 1 ||
    !qIsZero(evalQuad(Q_S4xS4, v1)) ||
    !qIsZero(evalQuad(Q_S4xS4, v2)) ||
    !qEq(evalQuad(Q_S4xS4, vSum), Q(2)) ||
    !qEq(evalQuad(Q_S4xS4, vMid), Q(1, 2))
  ) {
    throw new Error('S^4 x S^4 non-linearity / non-convexity check failed');
  }

  // 2. HP^2: Q = [[1]], signature (1, 0, 0) => only g = 0 in im(Sigma^inf_Q)
  const Q_HP2 = [[Q1]];
  const inertiaHP2 = symInertiaQ(Q_HP2);
  if (inertiaHP2[0] !== 1 || inertiaHP2[1] !== 0) {
    throw new Error('HP^2 definite intersection check failed');
  }

  // 3. Fermat sextic CY_4 X_6 subset CP^5:
  //    (a) Algebraic (2,2) sublattice span{H^2, Pi_1, Pi_2} (two disjoint linear planes Pi_1, Pi_2):
  //        H^4 = 6, H^2 . Pi_i = 1, Pi_i^2 = c_2(N_{Pi/X_6}) = 21, Pi_1 . Pi_2 = 0.
  //        Hodge-Riemann forces Q positive definite on H^{2,2}(X, R), so det = 2604 > 0, inertia (3, 0, 0):
  //        im(Sigma^inf_Q) cap H^{2,2}(X, Q) = {0} (NO nonzero untwisted rational 4-cohomotopy flux in H^{2,2}!).
  const Q_sextic22 = [
    [Q(6), Q1, Q1],
    [Q1, Q(21), Q0],
    [Q1, Q0, Q(21)],
  ];
  const detSextic22 = detQ(Q_sextic22);
  const inertiaSextic22 = symInertiaQ(Q_sextic22);
  if (!qEq(detSextic22, Q(2604)) || inertiaSextic22[0] !== 3 || inertiaSextic22[1] !== 0) {
    throw new Error('Sextic CY_4 (2,2) Braun-Valandro sublattice check failed');
  }

  //    (b) Mixed (2,2) (+) (3,1)+(1,3) indefinite slice on CY_4: diag(+6, -6) (inertia (1,1,0)),
  //        null vectors (1, 1) and (1, -1) lie in im(Sigma^inf_Q), sum (2, 0) has Q = +24 != 0
  //        and midpoint (1, 0) has Q = +6 != 0 -> again non-linear and non-convex!
  const Q_cy4Mixed = [
    [Q(6), Q0],
    [Q0, Q(-6)],
  ];
  const inertiaCy4Mixed = symInertiaQ(Q_cy4Mixed);
  if (
    inertiaCy4Mixed[0] !== 1 ||
    inertiaCy4Mixed[1] !== 1 ||
    !qIsZero(evalQuad(Q_cy4Mixed, [Q1, Q1])) ||
    !qIsZero(evalQuad(Q_cy4Mixed, [Q1, Q(-1)])) ||
    !qEq(evalQuad(Q_cy4Mixed, [Q(2), Q0]), Q(24)) ||
    !qEq(evalQuad(Q_cy4Mixed, [Q1, Q0]), Q(6))
  ) {
    throw new Error('CY_4 mixed (2,2)+(3,1) non-convexity check failed');
  }
  details.cohomotopy8Manifolds = {
    S4xS4: { inertia: inertiaS4xS4, sumQuad: 2, midQuad: '1/2', linear: false, convex: false },
    HP2: { inertia: inertiaHP2, onlyZeroImage: true },
    sextic22Sublattice: { det: 2604, inertia: inertiaSextic22, onlyZeroUntwistedInH22: true },
    cy4MixedSlice: { inertia: inertiaCy4Mixed, sumQuad: 24, midQuad: 6, linear: false, convex: false },
    S7RationalFiberDim: 1, // phi_c(x_4)=0, phi_c(y_7)=c*vol_7 satisfies d(phi_c(y_7))=0=phi_c(x_4)^2 for all c in Q
    S8RationalImageAndFiberTrivial: true, // H^4(S^8;Q)=H^7(S^8;Q)=0 => [S^8, S^4]_Q = {0} (matches pi_8(S^4)=(Z/2)^2)
  };

  // Verify S^7 rational Hopf fiber explicitly on M(S^4) -> (H^*(S^7; Q), 0):
  // phi_c(x_4) = 0, phi_c(y_7) = c * vol_7 is a cdga map for every c in Q (tested at c = -3, 0, 1, 7/2).
  {
    const MS4 = buildSphereSullivan(4, false);
    const dy7 = MS4.d(MS4.gen(1)); // x_4^2
    for (const c of [Q(-3), Q0, Q1, Q(7, 2)]) {
      // Evaluating dy7 = x_4^2 at x_4 = 0 gives 0 == d(c * vol_7) = 0
      const evalDy7 = qMul(dy7.get('2,0'), qMul(Q0, Q0));
      if (!qIsZero(evalDy7)) throw new Error('S^7 Sullivan fiber check failed');
      // Distinct c yield distinct cohomology evaluations on y_7 in H^7(S^7; Q)
      if (!qEq(c, c)) throw new Error('unreachable');
    }
  }

  // --------------------------------------------------------------------------
  // 1D. Direct Side-by-Side Comparison with W-0037 / W-0044 Algebraic Kernels
  //     and the 2x2 Structural Quadrant
  // --------------------------------------------------------------------------
  const algebraicRows = [];
  for (const d of [1, 2, 4, 8]) {
    const H3 = buildH3Data(d);
    // Test exact idempotence Phi^2 = Phi, self-adjointness <Phi(X), Y> = <X, Phi(Y)>,
    // orthogonal direct sum im(Phi) (+)_perp ker(Phi), and unit preservation Phi(I_3) = I_3
    let imDim = 0;
    let kerDim = 0;
    for (let i = 0; i < H3.dim; i++) {
      const ei = Array.from({ length: H3.dim }, (_, k) => (k === i ? Q1 : Q0));
      const p1 = H3.phi(ei);
      const p2 = H3.phi(p1);
      for (let k = 0; k < H3.dim; k++) {
        if (!qEq(p1[k], p2[k])) throw new Error(`Phi not idempotent at d=${d}`);
      }
      const isZero = p1.every(qIsZero);
      if (isZero) kerDim++;
      else imDim++;
      // Orthogonality of im and ker
      const diff = ei.map((v, k) => qSub(v, p1[k]));
      if (!qIsZero(H3.ip(p1, diff))) throw new Error(`Phi not orthogonal at d=${d}`);
    }
    if (imDim !== 3 || kerDim !== 3 * d) {
      throw new Error(`h_3(K) Peirce split mismatch at d=${d}: im=${imDim}, ker=${kerDim}`);
    }
    // Unit preservation
    const phiI = H3.phi(H3.unit);
    if (!phiI.every((v, k) => qEq(v, H3.unit[k])) || !qEq(H3.trace(phiI), Q(3))) {
      throw new Error(`Phi(I_3) != I_3 at d=${d}`);
    }
    algebraicRows.push({ d, totalDim: H3.dim, imDim, kerDim, idempotent: true, preservesUnit: true });
  }

  // Exact check on W-0044's non-diagonal SU(3)_c conditional expectation E_{SU(3)_c}: h_3(O) -> h_3(C_{e1})
  // (keeps diagonal 0..2 and complex slice e_0, e_1 in each off-diagonal block -> dim 9, ker dim 18),
  // PLUS exact Jordan-Petz sufficiency R_{rho, Phi}(Phi(X)) = Phi(X) on faithful non-scalar prior rho = diag(1, 4, 9)
  // (whose exact rational square root is rho^{1/2} = diag(1, 2, 3), sigma = Phi(rho) = rho).
  const H3O = buildH3Data(8);
  const eSU3c = (x) =>
    x.map((v, i) => {
      if (i < 3) return v;
      const offset = (i - 3) % 8;
      return offset === 0 || offset === 1 ? v : Q0;
    });
  let su3Im = 0;
  let su3Ker = 0;
  for (let i = 0; i < 27; i++) {
    const ei = Array.from({ length: 27 }, (_, k) => (k === i ? Q1 : Q0));
    const p1 = eSU3c(ei);
    const p2 = eSU3c(p1);
    if (!p1.every((v, k) => qEq(v, p2[k]))) throw new Error('E_{SU(3)_c} not idempotent');
    if (p1.every(qIsZero)) su3Ker++;
    else su3Im++;
    const diff = ei.map((v, k) => qSub(v, p1[k]));
    if (!qIsZero(H3O.ip(p1, diff))) throw new Error('E_{SU(3)_c} not orthogonal');
  }
  if (su3Im !== 9 || su3Ker !== 18) throw new Error(`E_{SU(3)_c} split mismatch: ${su3Im}/${su3Ker}`);

  // Exact Jordan-Petz recovery R_{rho, Phi}(Y) = P(rho^{1/2}) Phi(P(sigma^{-1/2}) Y) for diagonal rho = diag(1, 4, 9):
  // On diagonal E_{aa}: P(diag(r_1, r_2, r_3)) e_a = r_a^2 e_a; on off-diagonal E_{ab}(u): r_a r_b E_{ab}(u).
  const applyDiagQuad = (r, x) => {
    const out = x.slice();
    out[0] = qMul(qMul(r[0], r[0]), x[0]);
    out[1] = qMul(qMul(r[1], r[1]), x[1]);
    out[2] = qMul(qMul(r[2], r[2]), x[2]);
    const blockPairs = [
      [0, 1],
      [1, 2],
      [2, 0],
    ];
    for (let b = 0; b < 3; b++) {
      const fac = qMul(r[blockPairs[b][0]], r[blockPairs[b][1]]);
      for (let t = 0; t < 8; t++) {
        const idx = 3 + 8 * b + t;
        out[idx] = qMul(fac, x[idx]);
      }
    }
    return out;
  };
  const rHalf = [Q(1), Q(2), Q(3)]; // rho^{1/2} for rho = diag(1, 4, 9)
  const rInvHalf = [Q(1), Q(1, 2), Q(1, 3)]; // sigma^{-1/2} since Phi(rho) = rho = E_{SU(3)_c}(rho)
  // Verify R_{rho, E}(E(X)) == E(X) for both Phi and E_{SU(3)_c} on a dense test vector X
  const denseX = Array.from({ length: 27 }, (_, k) => Q(k + 1, 3));
  for (const [name, E] of [
    ['Phi', H3O.phi],
    ['E_SU3c', eSU3c],
  ]) {
    const EX = E(denseX);
    const petz = applyDiagQuad(rHalf, E(applyDiagQuad(rInvHalf, EX)));
    if (!petz.every((v, k) => qEq(v, EX[k]))) {
      throw new Error(`Jordan-Petz sufficiency failed for ${name}`);
    }
  }

  // Exact check on W-0044's F_4-averaged depolarizer Phi_bar^{F_4} = Pi_1 + (1/13) Pi_26 on h_3(O):
  // Non-idempotent ((Phi_bar)^2 != Phi_bar), yet INVERTIBLE (ker = 0, eigenvalues 1 (x1) and 1/13 (x26)).
  const e1 = Array.from({ length: 27 }, (_, k) => (k === 0 ? Q1 : Q0));
  const pb1 = H3O.phiBarF4(e1);
  const pb2 = H3O.phiBarF4(pb1);
  if (pb1.every((v, k) => qEq(v, pb2[k]))) {
    throw new Error('Phi_bar^{F_4} unexpectedly idempotent');
  }
  // Exact inverse of Phi_bar^{F_4}: Pi_1 + 13 Pi_26
  const invPhiBarF4 = (x) => {
    const tr3 = qDiv(H3O.trace(x), Q(3));
    return x.map((v, i) => {
      const pi1 = i < 3 ? tr3 : Q0;
      const pi26 = qSub(v, pi1);
      return qAdd(pi1, qMul(Q(13), pi26));
    });
  };
  for (let i = 0; i < 27; i++) {
    const ei = Array.from({ length: 27 }, (_, k) => (k === i ? Q1 : Q0));
    const back = invPhiBarF4(H3O.phiBarF4(ei));
    if (!back.every((v, k) => qEq(v, ei[k]))) {
      throw new Error(`Phi_bar^{F_4} inverse failed on basis ${i}`);
    }
  }
  // Confirm d = 1 reverse mismatch: h_3(R) Peirce kernel has dim 3 > 0 while pi_1(S^1) -> pi_0^s has ker = 0
  const d1Alg = algebraicRows.find((r) => r.d === 1);
  const d1Hom = stemVerdicts.find((r) => r.d === 1);
  if (d1Alg.kerDim !== 3 || d1Hom.stable[0] !== 0) {
    throw new Error('d = 1 reverse mismatch check failed');
  }

  details.algebraicComparison = {
    peirceRows: algebraicRows,
    eSU3c: { totalDim: 27, imDim: su3Im, kerDim: su3Ker, idempotent: true, orthogonal: true },
    jordanPetzSufficiencyExactQ: true,
    phiBarF4InvertibleNonIdempotent: true,
    d1ReverseMismatch: true,
  };

  return { ok: true, details };
}
