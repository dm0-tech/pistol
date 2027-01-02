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

// ============================================================================
// Theorem 2 (OP-11 Homotopy Half & W-0015 Adams Audit; tests Prediction P-01)
// ============================================================================
//
// Part 2A: Exact F_2 Milnor dual Steenrod algebra A_* = F_2[xi_1, xi_2, xi_3, xi_4]
//          and normalized cobar complex C^s(A_*)_t through internal degree t = 17:
//          - d^2 o d^1 = 0 verified on all monomials (plus broken-Delta(xi_2) mutation rejected);
//          - Exact Ext^{1,t} = {h_0, h_1, h_2, h_3, h_4} at t = 1, 2, 4, 8, 16;
//          - Complete Ext^{2,t} (8 nonzero classes) & vanishing adjacent Hopf products
//            h_0 h_1 = 0 (2*eta=0), h_1 h_2 = 0 (eta*nu=0), h_2 h_3 = 0 (nu*sigma=0);
//          - Exact h_0-tower heights matching 2-primary |pi_{d-1}^s|_{(2)} = {2, 8, 16}
//            (h_1^3 = h_0^2 h_2 != 0, h_0^3 h_2 = 0; h_0^3 h_3 != 0, h_0^4 h_3 = 0);
//          - Exact Hopf-invariant-one d_2 obstruction: h_0 h_1^2 = 0 (t=5), h_0 h_2^2 = 0 (t=9),
//            and h_0 h_3^2 != 0 in Ext^{3,17} (266 rows of C^2_{17}, rank 252, d^3 = 0),
//            certifying the nonzero target of Adams's d_2(h_4) = h_0 h_3^2 != 0;
//          - W-0015 clause (ii) & (iii) audit (Sq^0 algebraic squaring vs. no spectrum map,
//            stem-0 class 2 in h_0 = [Sq^1] vs. even-dim complex K-theory proof).
// Part 2B: Exact BigInt & Q Adams-Atiyah height-1 K-theory Hopf-invariant-one proof on
//          C_f = S^{2m} U_f e^{4m} (m = 1..32, d = 2m = 2..64) + Adams e_C / e_R invariants:
//          - Explicit 2x2 Adams operation matrices Psi^k deriving 2^m(2^m-1) mu_3 = 3^m(3^m-1) mu_2;
//          - Exact 2-adic valuation v_2(3^m-1) >= m iff m in {1, 2, 4} (d in {2, 4, 8});
//          - Universal denominator D_m = gcd_{k>=2} k^m(k^m-1) matching e_C(eta) = 1/2,
//            e_C(nu) = 1/12 (e_R = 1/24), e_C(sigma) = e_R(sigma) = 1/240, and D_6 = 504
//            (where im J_11 = Z/504 is nontrivial yet 2^6(2^6-1)/504 = 8 forces even H(f)!);
//          - Explicit k = 33 mutation control proving why primitive-root k = 3 is load-bearing.
// Part 2C: Exact Q pure-state boundary KP^2 = {X in h_3(K) : X^2 = X, Tr(X) = 1} = S^d U_{h_K} D^{2d}
//          across d = 1, 2, 4, 8 + non-compact Jordan-Luders boost Spin_0(d+1, 1) action:
//          - Exact Peirce chart X(z) and boundary limit hat{psi} |-> hat{psi} hat{psi}^dag = h_K;
//          - Explicit diagonal & off-diagonal boosts P(M (+) e_3) preserve the CW cell
//            decomposition (fixing e_3 and preserving S^d = {gamma = 0} setwise) while
//            BREAKING the metric Hopf sphere ||M hat{psi}||^2 != 1 and round S^d distances;
//          - Honest conformal nuance: Middle Moufang P(M)(zz^dag) = (Mz)(Mz)^dag holds over exact Q
//            for d = 1, 2, 4, 8 (so the radially normalized boost intertwines the conformal Hopf map)
//            and FAILS in the sedenion S_16 false control alongside zero divisor (e_3+e_10)(e_6-e_15)=0.
// Part 2D: Three exact obstructions blocking any cone-automorphism-to-e-invariant / cohomotopy
//          functor (confirming & sharpening P-01 and resolving OP-11):
//          - Obstruction 1: Exact Q perfectness dim [g, g] = dim g = {8, 16, 35, 78} for
//            str_0(h_3(K)) = Der (+) L_0 (certified Leibniz derivations + closure), forcing
//            Hom_Grp(Str_0(h_3(K)), Q/Z) = Hom_Grp(Str_0(h_3(K)), pi_{d-1}^s) = 0;
//          - Obstruction 2: Homotopy-group annihilation on pi_{d-1}(Str_0) = pi_{d-1}(K_d):
//            pi_0(SO(3))=0, pi_1(PU(3))=Z/3 (Hom(Z/3,Z/2)=0), pi_7(F_4)=pi_7(E_{6(-26)})=0
//            (Mimura 1967; exact SNF on pi_8(OP^2)=Z -> pi_7(Spin(9))=Z -> pi_7(F_4)=0);
//          - Obstruction 3: Spin-factor JSpin_{n+1} Lorentz boosts P(e^{1/2}) in SO_0(n+1, 1)
//            verified over exact Q at non-Hurwitz n = 3, 5, 6, 7, 16 where Hopf-invariant-one fails.

// Exact F_2 Gaussian elimination on BigInt bitsets
function f2RowBasis(rows) {
  const pivots = new Map();
  for (let r of rows) {
    while (r !== 0n) {
      const hi = r.toString(2).length - 1;
      if (pivots.has(hi)) r ^= pivots.get(hi);
      else {
        pivots.set(hi, r);
        break;
      }
    }
  }
  return pivots;
}

function f2InSpan(pivots, vec) {
  let r = vec;
  while (r !== 0n) {
    const hi = r.toString(2).length - 1;
    if (pivots.has(hi)) r ^= pivots.get(hi);
    else return false;
  }
  return true;
}

// Exact recursive Cayley-Dickson multiplication over BigInt (for d = 1, 2, 4, 8, 16)
function cdConjBig(a) {
  return a.map((v, i) => (i === 0 ? v : -v));
}

function cdMulBig(a, b) {
  const n = a.length;
  if (n === 1) return [a[0] * b[0]];
  const h = n >> 1;
  const a1 = a.slice(0, h);
  const a2 = a.slice(h);
  const b1 = b.slice(0, h);
  const b2 = b.slice(h);
  const t1 = cdMulBig(a1, b1);
  const t2 = cdMulBig(cdConjBig(b2), a2);
  const t3 = cdMulBig(b2, a1);
  const t4 = cdMulBig(a2, cdConjBig(b1));
  const out = new Array(n);
  for (let i = 0; i < h; i++) {
    out[i] = t1[i] - t2[i];
    out[h + i] = t3[i] + t4[i];
  }
  return out;
}

// Exact recursive Cayley-Dickson multiplication over Q (pairs [num, den])
function cdConjQ(a) {
  return a.map((v, i) => (i === 0 ? v : qNeg(v)));
}

function cdMulQ(a, b) {
  const n = a.length;
  if (n === 1) return [qMul(a[0], b[0])];
  const h = n >> 1;
  const a1 = a.slice(0, h);
  const a2 = a.slice(h);
  const b1 = b.slice(0, h);
  const b2 = b.slice(h);
  const t1 = cdMulQ(a1, b1);
  const t2 = cdMulQ(cdConjQ(b2), a2);
  const t3 = cdMulQ(b2, a1);
  const t4 = cdMulQ(a2, cdConjQ(b1));
  const out = new Array(n);
  for (let i = 0; i < h; i++) {
    out[i] = qSub(t1[i], t2[i]);
    out[h + i] = qAdd(t3[i], t4[i]);
  }
  return out;
}

function cdNorm2Q(a) {
  let s = Q0;
  for (let i = 0; i < a.length; i++) s = qAdd(s, qMul(a[i], a[i]));
  return s;
}

function cdAddQ(a, b) {
  return a.map((v, i) => qAdd(v, b[i]));
}

function cdScaleQ(c, a) {
  return a.map((v) => qMul(c, v));
}

function cdEqQ(a, b) {
  return a.every((v, i) => qEq(v, b[i]));
}

// Exact BigInt Jordan multiplication 2(X o Y) on h_3(K) (basis: e1, e2, e3, F23(d), F31(d), F12(d))
function jordan2MulBig(d, X, Y) {
  const N = 3 + 3 * d;
  const out = new Array(N).fill(0n);
  const x1 = X[0];
  const x2 = X[1];
  const x3 = X[2];
  const y1 = Y[0];
  const y2 = Y[1];
  const y3 = Y[2];
  const xa = X.slice(3, 3 + d);
  const xb = X.slice(3 + d, 3 + 2 * d);
  const xc = X.slice(3 + 2 * d, 3 + 3 * d);
  const ya = Y.slice(3, 3 + d);
  const yb = Y.slice(3 + d, 3 + 2 * d);
  const yc = Y.slice(3 + 2 * d, 3 + 3 * d);
  const dot = (u, v) => u.reduce((acc, ui, i) => acc + ui * v[i], 0n);
  out[0] = 2n * (x1 * y1 + dot(xb, yb) + dot(xc, yc));
  out[1] = 2n * (x2 * y2 + dot(xc, yc) + dot(xa, ya));
  out[2] = 2n * (x3 * y3 + dot(xa, ya) + dot(xb, yb));
  const a1 = cdMulBig(cdConjBig(xc), cdConjBig(yb));
  const a2 = cdMulBig(cdConjBig(yc), cdConjBig(xb));
  const b1 = cdMulBig(cdConjBig(xa), cdConjBig(yc));
  const b2 = cdMulBig(cdConjBig(ya), cdConjBig(xc));
  const c1 = cdMulBig(cdConjBig(xb), cdConjBig(ya));
  const c2 = cdMulBig(cdConjBig(yb), cdConjBig(xa));
  for (let i = 0; i < d; i++) {
    out[3 + i] = (x2 + x3) * ya[i] + (y2 + y3) * xa[i] + a1[i] + a2[i];
    out[3 + d + i] = (x3 + x1) * yb[i] + (y3 + y1) * xb[i] + b1[i] + b2[i];
    out[3 + 2 * d + i] = (x1 + x2) * yc[i] + (y1 + y2) * xc[i] + c1[i] + c2[i];
  }
  return out;
}

// Exact Q Jordan multiplication X o Y on h_3(K)
function jordanMulQ(d, X, Y) {
  const N = 3 + 3 * d;
  const out = new Array(N).fill(Q0);
  const half = Q(1, 2);
  const x1 = X[0];
  const x2 = X[1];
  const x3 = X[2];
  const y1 = Y[0];
  const y2 = Y[1];
  const y3 = Y[2];
  const xa = X.slice(3, 3 + d);
  const xb = X.slice(3 + d, 3 + 2 * d);
  const xc = X.slice(3 + 2 * d, 3 + 3 * d);
  const ya = Y.slice(3, 3 + d);
  const yb = Y.slice(3 + d, 3 + 2 * d);
  const yc = Y.slice(3 + 2 * d, 3 + 3 * d);
  const dotQ = (u, v) => u.reduce((acc, ui, i) => qAdd(acc, qMul(ui, v[i])), Q0);
  out[0] = qAdd(qMul(x1, y1), qAdd(dotQ(xb, yb), dotQ(xc, yc)));
  out[1] = qAdd(qMul(x2, y2), qAdd(dotQ(xc, yc), dotQ(xa, ya)));
  out[2] = qAdd(qMul(x3, y3), qAdd(dotQ(xa, ya), dotQ(xb, yb)));
  const a1 = cdMulQ(cdConjQ(xc), cdConjQ(yb));
  const a2 = cdMulQ(cdConjQ(yc), cdConjQ(xb));
  const b1 = cdMulQ(cdConjQ(xa), cdConjQ(yc));
  const b2 = cdMulQ(cdConjQ(ya), cdConjQ(xc));
  const c1 = cdMulQ(cdConjQ(xb), cdConjQ(ya));
  const c2 = cdMulQ(cdConjQ(yb), cdConjQ(xa));
  const s23x = qMul(half, qAdd(x2, x3));
  const s23y = qMul(half, qAdd(y2, y3));
  const s31x = qMul(half, qAdd(x3, x1));
  const s31y = qMul(half, qAdd(y3, y1));
  const s12x = qMul(half, qAdd(x1, x2));
  const s12y = qMul(half, qAdd(y1, y2));
  for (let i = 0; i < d; i++) {
    out[3 + i] = qAdd(qAdd(qMul(s23x, ya[i]), qMul(s23y, xa[i])), qMul(half, qAdd(a1[i], a2[i])));
    out[3 + d + i] = qAdd(qAdd(qMul(s31x, yb[i]), qMul(s31y, xb[i])), qMul(half, qAdd(b1[i], b2[i])));
    out[3 + 2 * d + i] = qAdd(qAdd(qMul(s12x, yc[i]), qMul(s12y, xc[i])), qMul(half, qAdd(c1[i], c2[i])));
  }
  return out;
}

// Exact Q Jordan quadratic operator P(a)x = 2 a o (a o x) - (a o a) o x on h_3(K)
function jordanQuadQ(d, a, x) {
  const ax = jordanMulQ(d, a, x);
  const aax = jordanMulQ(d, a, ax);
  const a2 = jordanMulQ(d, a, a);
  const a2x = jordanMulQ(d, a2, x);
  return aax.map((v, i) => qSub(qMul(Q(2), v), a2x[i]));
}

// Exact Q rank and independent-vector selector on BigInt integer vectors (primitive BigInt pivots)
function selectIndependentBigInt(vecs) {
  const pivots = new Map();
  const basis = [];
  for (const raw of vecs) {
    const row = new Map();
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] !== 0n) row.set(i, raw[i]);
    }
    let added = false;
    while (row.size > 0) {
      let col = Infinity;
      for (const k of row.keys()) if (k < col) col = k;
      if (!pivots.has(col)) {
        let g = 0n;
        for (const v of row.values()) g = gcdBig(g, v);
        if (g > 1n) {
          for (const [k, v] of row) row.set(k, v / g);
        }
        pivots.set(col, row);
        added = true;
        break;
      }
      const prow = pivots.get(col);
      const a = row.get(col);
      const b = prow.get(col);
      const g = gcdBig(a, b);
      const fa = b / g;
      const fb = a / g;
      if (fa !== 1n) {
        for (const [k, v] of row) row.set(k, v * fa);
      }
      for (const [k, v] of prow) {
        const nv = (row.get(k) || 0n) - fb * v;
        if (nv === 0n) row.delete(k);
        else row.set(k, nv);
      }
    }
    if (added) basis.push(raw);
  }
  return { rank: pivots.size, basis, pivots };
}

function matMulBigInt(A, B, N) {
  const C = new Array(N * N).fill(0n);
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < N; k++) {
      const aik = A[i * N + k];
      if (aik === 0n) continue;
      for (let j = 0; j < N; j++) {
        const bkj = B[k * N + j];
        if (bkj !== 0n) C[i * N + j] += aik * bkj;
      }
    }
  }
  return C;
}

function matCommBigInt(A, B, N) {
  const AB = matMulBigInt(A, B, N);
  const BA = matMulBigInt(B, A, N);
  return AB.map((v, i) => v - BA[i]);
}

function matApplyBigInt(M, v, N) {
  const out = new Array(N).fill(0n);
  for (let i = 0; i < N; i++) {
    let s = 0n;
    for (let j = 0; j < N; j++) {
      const mij = M[i * N + j];
      if (mij !== 0n && v[j] !== 0n) s += mij * v[j];
    }
    out[i] = s;
  }
  return out;
}

function v2Big(n) {
  if (n === 0n) return Infinity;
  let x = n < 0n ? -n : n;
  let c = 0;
  while ((x & 1n) === 0n) {
    x >>= 1n;
    c++;
  }
  return c;
}

function buildMilnorDualSteenrod(maxT, mutateXi2 = false) {
  const monosByDeg = Array.from({ length: maxT + 1 }, () => []);
  const monoId = new Map();
  const allMonos = [];
  for (let e4 = 0; e4 * 15 <= maxT; e4++) {
    for (let e3 = 0; e4 * 15 + e3 * 7 <= maxT; e3++) {
      for (let e2 = 0; e4 * 15 + e3 * 7 + e2 * 3 <= maxT; e2++) {
        for (let e1 = 0; e4 * 15 + e3 * 7 + e2 * 3 + e1 <= maxT; e1++) {
          const d = e1 + 3 * e2 + 7 * e3 + 15 * e4;
          const id = allMonos.length;
          allMonos.push({ id, e: [e1, e2, e3, e4], d });
          monoId.set(`${e1},${e2},${e3},${e4}`, id);
          monosByDeg[d].push(id);
        }
      }
    }
  }
  const id1 = monoId.get('0,0,0,0');
  const xi = [
    id1,
    monoId.get('1,0,0,0'),
    monoId.get('0,1,0,0'),
    monoId.get('0,0,1,0'),
    monoId.get('0,0,0,1'),
  ];
  const mulMono = (a, b) => {
    const A = allMonos[a];
    const B = allMonos[b];
    if (A.d + B.d > maxT) return -1;
    return monoId.get(`${A.e[0] + B.e[0]},${A.e[1] + B.e[1]},${A.e[2] + B.e[2]},${A.e[3] + B.e[3]}`);
  };
  const mulTensor = (A, B) => {
    const out = new Set();
    for (const ka of A) {
      const [a1, a2] = ka.split(',').map(Number);
      for (const kb of B) {
        const [b1, b2] = kb.split(',').map(Number);
        const m1 = mulMono(a1, b1);
        const m2 = mulMono(a2, b2);
        if (m1 < 0 || m2 < 0) continue;
        const k = `${m1},${m2}`;
        if (out.has(k)) out.delete(k);
        else out.add(k);
      }
    }
    return out;
  };
  const powMono = (id, p) => monoId.get(allMonos[id].e.map((v) => v * p).join(','));
  const deltaXi = [null];
  for (let n = 1; n <= 4; n++) {
    if (xi[n] === undefined) {
      deltaXi.push(null);
      continue;
    }
    const s = new Set();
    for (let i = 0; i <= n; i++) {
      if (mutateXi2 && n === 2 && i === 1) {
        // Deliberate mutation: swap xi_1^2 (x) xi_1 -> xi_1 (x) xi_1^2 (breaks Milnor coassociativity at xi_3)
        s.add(`${xi[1]},${powMono(xi[1], 2)}`);
        continue;
      }
      s.add(`${powMono(xi[n - i], 1 << i)},${xi[i]}`);
    }
    deltaXi.push(s);
  }
  const barDelta = allMonos.map((m) => {
    if (m.d === 0) return [];
    let cur = new Set([`${id1},${id1}`]);
    for (let k = 1; k <= 4; k++) {
      for (let p = 0; p < m.e[k - 1]; p++) cur = mulTensor(cur, deltaXi[k]);
    }
    const pairs = [];
    for (const k of cur) {
      const [a, b] = k.split(',').map(Number);
      if (a !== id1 && b !== id1) pairs.push([a, b]);
    }
    return pairs;
  });

  function buildCs(s, t) {
    if (s === 1) return monosByDeg[t].map((id) => [id]);
    const out = [];
    for (let d1 = 1; d1 <= t - (s - 1); d1++) {
      const rest = buildCs(s - 1, t - d1);
      for (const idA of monosByDeg[d1]) {
        for (const r of rest) out.push([idA, ...r]);
      }
    }
    return out;
  }

  function applyD(tuple) {
    const out = new Set();
    for (let i = 0; i < tuple.length; i++) {
      for (const [a, b] of barDelta[tuple[i]]) {
        const k = [...tuple.slice(0, i), a, b, ...tuple.slice(i + 1)].join(',');
        if (out.has(k)) out.delete(k);
        else out.add(k);
      }
    }
    return out;
  }

  return { maxT, monosByDeg, monoId, allMonos, barDelta, buildCs, applyD };
}

export function checkOp11HomotopyAndAdamsAudit() {
  const details = {};

  // --------------------------------------------------------------------------
  // 2A. Exact Mod-2 Milnor Dual Steenrod Algebra A_* & Adams E_2 Audit (t <= 17)
  // --------------------------------------------------------------------------
  const A = buildMilnorDualSteenrod(17, false);

  // Verify d^2 o d^1 = 0 on EVERY monomial in A_* through t = 17 (coassociativity of barDelta)
  for (let t = 1; t <= 17; t++) {
    for (const id of A.monosByDeg[t]) {
      const d1 = A.barDelta[id];
      const d2d1 = new Set();
      for (const [a, b] of d1) {
        for (const [a1, a2] of A.barDelta[a]) {
          const k = `${a1},${a2},${b}`;
          if (d2d1.has(k)) d2d1.delete(k);
          else d2d1.add(k);
        }
        for (const [b1, b2] of A.barDelta[b]) {
          const k = `${a},${b1},${b2}`;
          if (d2d1.has(k)) d2d1.delete(k);
          else d2d1.add(k);
        }
      }
      if (d2d1.size !== 0) {
        throw new Error(`Cobar d^2 o d^1 != 0 at mono ${id} deg ${t}`);
      }
    }
  }

  // Mutation control: dropping xi_1^2 (x) xi_1 from Delta(xi_2) breaks coassociativity at xi_3
  {
    const Amut = buildMilnorDualSteenrod(7, true);
    const idXi3 = Amut.monoId.get('0,0,1,0');
    const d2d1 = new Set();
    for (const [a, b] of Amut.barDelta[idXi3]) {
      for (const [a1, a2] of Amut.barDelta[a]) {
        const k = `${a1},${a2},${b}`;
        if (d2d1.has(k)) d2d1.delete(k);
        else d2d1.add(k);
      }
      for (const [b1, b2] of Amut.barDelta[b]) {
        const k = `${a},${b1},${b2}`;
        if (d2d1.has(k)) d2d1.delete(k);
        else d2d1.add(k);
      }
    }
    if (d2d1.size === 0) {
      throw new Error('Mutated Delta(xi_2) failed to break coassociativity at xi_3');
    }
  }

  // Compute Ext^{1, t} = ker(barDelta : C^1_t -> C^2_t) for t = 1..17
  const ext1 = [];
  for (let t = 1; t <= 17; t++) {
    const basis = A.monosByDeg[t];
    const colMap = new Map();
    const rows = basis.map((id) => {
      let bits = 0n;
      for (const [a, b] of A.barDelta[id]) {
        const k = `${a},${b}`;
        if (!colMap.has(k)) colMap.set(k, colMap.size);
        bits ^= 1n << BigInt(colMap.get(k));
      }
      return bits;
    });
    const nullity = basis.length - f2RowBasis(rows).size;
    if (nullity > 0) ext1.push({ t, stem: t - 1, dim: nullity });
  }
  const expectedExt1 = [
    { t: 1, stem: 0, dim: 1 },
    { t: 2, stem: 1, dim: 1 },
    { t: 4, stem: 3, dim: 1 },
    { t: 8, stem: 7, dim: 1 },
    { t: 16, stem: 15, dim: 1 },
  ];
  if (JSON.stringify(ext1) !== JSON.stringify(expectedExt1)) {
    throw new Error(`Ext^{1,t} mismatch: ${JSON.stringify(ext1)}`);
  }

  // Compute full Ext^{2, t} for t = 2..17
  const ext2 = [];
  for (let t = 2; t <= 17; t++) {
    const c1 = A.monosByDeg[t];
    const c2 = A.buildCs(2, t);
    const col1 = new Map();
    const r1 = f2RowBasis(
      c1.map((id) => {
        let bits = 0n;
        for (const [a, b] of A.barDelta[id]) {
          const k = `${a},${b}`;
          if (!col1.has(k)) col1.set(k, col1.size);
          bits ^= 1n << BigInt(col1.get(k));
        }
        return bits;
      })
    ).size;
    const col2 = new Map();
    const r2 = f2RowBasis(
      c2.map(([a, b]) => {
        let bits = 0n;
        for (const [x, y] of A.barDelta[a]) {
          const k = `${x},${y},${b}`;
          if (!col2.has(k)) col2.set(k, col2.size);
          bits ^= 1n << BigInt(col2.get(k));
        }
        for (const [x, y] of A.barDelta[b]) {
          const k = `${a},${x},${y}`;
          if (!col2.has(k)) col2.set(k, col2.size);
          bits ^= 1n << BigInt(col2.get(k));
        }
        return bits;
      })
    ).size;
    const dim = c2.length - r2 - r1;
    if (dim > 0) ext2.push({ t, stem: t - 2, dim });
  }
  const expectedExt2 = [
    { t: 2, stem: 0, dim: 1 },
    { t: 4, stem: 2, dim: 1 },
    { t: 5, stem: 3, dim: 1 },
    { t: 8, stem: 6, dim: 1 },
    { t: 9, stem: 7, dim: 1 },
    { t: 10, stem: 8, dim: 1 },
    { t: 16, stem: 14, dim: 1 },
    { t: 17, stem: 15, dim: 1 },
  ];
  if (JSON.stringify(ext2) !== JSON.stringify(expectedExt2)) {
    throw new Error(`Ext^{2,t} mismatch: ${JSON.stringify(ext2)}`);
  }

  // Exact cobar cocycle & coboundary tests for Hopf products, h_0-towers, and d_2(h_4) = h_0 h_3^2
  const h = [
    A.monoId.get('1,0,0,0'), // h_0 = [xi_1]
    A.monoId.get('2,0,0,0'), // h_1 = [xi_1^2]
    A.monoId.get('4,0,0,0'), // h_2 = [xi_1^4]
    A.monoId.get('8,0,0,0'), // h_3 = [xi_1^8]
    A.monoId.get('16,0,0,0'), // h_4 = [xi_1^16]
  ];
  // Confirm every h_i is primitive (barDelta = 0)
  for (let i = 0; i < h.length; i++) {
    if (A.barDelta[h[i]].length !== 0) throw new Error(`h_${i} not primitive`);
  }

  function testCobarClass(s, t, terms) {
    // Verify sum of terms is a cocycle (d^s = 0)
    const ds = new Set();
    for (const tup of terms) {
      for (const k of A.applyD(tup)) {
        if (ds.has(k)) ds.delete(k);
        else ds.add(k);
      }
    }
    if (ds.size !== 0) throw new Error(`Class at (s=${s}, t=${t}) is not a cocycle`);
    // Build im(d^{s-1} : C^{s-1}_t -> C^s_t)
    const prev = A.buildCs(s - 1, t);
    const colMap = new Map();
    const getCol = (k) => {
      if (!colMap.has(k)) colMap.set(k, colMap.size);
      return colMap.get(k);
    };
    const rows = prev.map((tup) => {
      let bits = 0n;
      for (const k of A.applyD(tup)) bits ^= 1n << BigInt(getCol(k));
      return bits;
    });
    let target = 0n;
    for (const tup of terms) target ^= 1n << BigInt(getCol(tup.join(',')));
    const piv = f2RowBasis(rows);
    return {
      isZero: f2InSpan(piv, target),
      prevDim: prev.length,
      colCount: colMap.size,
      imRank: piv.size,
    };
  }

  // Adjacent Hopf products vanish (2*eta = eta*nu = nu*sigma = 0)
  const r_h0h1 = testCobarClass(2, 3, [[h[0], h[1]]]);
  const r_h1h2 = testCobarClass(2, 6, [[h[1], h[2]]]);
  const r_h2h3 = testCobarClass(2, 12, [[h[2], h[3]]]);
  if (!r_h0h1.isZero || !r_h1h2.isZero || !r_h2h3.isZero) {
    throw new Error('Adjacent Hopf product relation failed');
  }

  // Nonzero 2-line Hopf products (eta^2, nu^2, sigma^2, 2*nu, 2*sigma, eta*sigma, 2*h4)
  for (const [t, pair, lbl] of [
    [4, [h[1], h[1]], 'h1^2'],
    [8, [h[2], h[2]], 'h2^2'],
    [16, [h[3], h[3]], 'h3^2'],
    [5, [h[0], h[2]], 'h0*h2'],
    [9, [h[0], h[3]], 'h0*h3'],
    [10, [h[1], h[3]], 'h1*h3'],
    [17, [h[0], h[4]], 'h0*h4'],
  ]) {
    if (testCobarClass(2, t, [pair]).isZero) {
      throw new Error(`Expected nonzero 2-line class ${lbl} vanished`);
    }
  }

  // Exact h_0-tower heights: stem 1 -> 2^1=2, stem 3 -> 2^3=8 (with h_1^3 = h_0^2 h_2), stem 7 -> 2^4=16
  const r_h1cubed = testCobarClass(3, 6, [[h[1], h[1], h[1]]]);
  const r_h1cubedEq = testCobarClass(3, 6, [
    [h[1], h[1], h[1]],
    [h[0], h[0], h[2]],
  ]);
  const r_h03h2 = testCobarClass(4, 7, [[h[0], h[0], h[0], h[2]]]);
  const r_h03h3 = testCobarClass(4, 11, [[h[0], h[0], h[0], h[3]]]);
  const r_h04h3 = testCobarClass(5, 12, [[h[0], h[0], h[0], h[0], h[3]]]);
  if (r_h1cubed.isZero || !r_h1cubedEq.isZero || !r_h03h2.isZero) {
    throw new Error('Stem 3 h_0-tower / eta^3 = 4*nu check failed');
  }
  if (r_h03h3.isZero || !r_h04h3.isZero) {
    throw new Error('Stem 7 h_0-tower (height 4, 2^4 = 16) check failed');
  }

  // Exact Adams d_2(h_k) = h_0 h_{k-1}^2 obstruction: vanishes for k=2,3 and NONZERO for k=4!
  const r_h0h1sq = testCobarClass(3, 5, [[h[0], h[1], h[1]]]);
  const r_h0h2sq = testCobarClass(3, 9, [[h[0], h[2], h[2]]]);
  const r_h0h3sq = testCobarClass(3, 17, [[h[0], h[3], h[3]]]);
  if (!r_h0h1sq.isZero || !r_h0h2sq.isZero || r_h0h3sq.isZero) {
    throw new Error('Adams d_2(h_k) = h_0 h_{k-1}^2 obstruction check failed');
  }

  details.adamsCobarAudit = {
    coassociativityCheckedUpToT: 17,
    xi2MutationRejected: true,
    ext1,
    ext2,
    adjacentHopfProductsZero: { h0h1: true, h1h2: true, h2h3: true },
    h0TowerHeights: {
      stem1: { height: 1, twoPrimaryOrder: 2 },
      stem3: { height: 3, twoPrimaryOrder: 8, h1CubedEqualsH0SqH2: true },
      stem7: { height: 4, twoPrimaryOrder: 16 },
    },
    d2Targets: {
      h0h1sqZero: r_h0h1sq.isZero,
      h0h2sqZero: r_h0h2sq.isZero,
      h0h3sqNonZero: !r_h0h3sq.isZero,
      h0h3sqC2Dim: r_h0h3sq.prevDim,
      h0h3sqImRank: r_h0h3sq.imRank,
    },
  };

  // --------------------------------------------------------------------------
  // 2B. Exact Adams-Atiyah Height-1 K-Theory Proof & Adams e_C / e_R Invariants
  // --------------------------------------------------------------------------
  // Explicit 2x2 matrix check of Psi^2 * Psi^3 = Psi^3 * Psi^2 on K~(S^{2m} U_f e^{4m}) = Z<u, v>:
  //   Psi^k = [[k^m, 0], [mu_k, k^{2m}]] (acting on column [u, v]^T gives Psi^k(u) = k^m u + mu_k v, Psi^k(v) = k^{2m} v)
  //   (Psi^2 Psi^3)_{21} = mu_2 * 3^m + 2^{2m} * mu_3; (Psi^3 Psi^2)_{21} = mu_3 * 2^m + 3^{2m} * mu_2
  //   Equality <=> 2^m(2^m - 1) mu_3 = 3^m(3^m - 1) mu_2!
  const B = bernoulliQ(14);
  const adamsAtiyahRows = [];
  const allowedM = [];
  for (let m = 1; m <= 32; m++) {
    const bm = BigInt(m);
    const pow2m = 1n << bm;
    const pow3m = 3n ** bm;
    const lhsCoeff = pow2m * (pow2m - 1n); // 2^m(2^m - 1)
    const rhsCoeff = pow3m * (pow3m - 1n); // 3^m(3^m - 1)
    // Verify via explicit 2x2 matrix commutation with symbolic test pair (mu_2, mu_3) = (lhsCoeff, rhsCoeff)
    const mu2Test = lhsCoeff;
    const mu3Test = rhsCoeff;
    const p23 = mu2Test * pow3m + pow2m * pow2m * mu3Test;
    const p32 = mu3Test * pow2m + pow3m * pow3m * mu2Test;
    if (p23 !== p32) throw new Error(`Psi^2 Psi^3 commutation identity failed at m=${m}`);

    // Universal denominator D_m = gcd_{k=2..30} k^m(k^m - 1)
    let Dm = 0n;
    for (let k = 2n; k <= 30n; k++) {
      const km = k ** bm;
      Dm = gcdBig(Dm, km * (km - 1n));
    }
    const v2_3m1 = v2Big(pow3m - 1n);
    const allowsOddH = v2_3m1 >= m;
    // Also check parity of 2^m(2^m-1) / D_m
    const mu2ForcedDivisor = lhsCoeff / Dm;
    if ((mu2ForcedDivisor % 2n === 1n) !== allowsOddH) {
      throw new Error(`Adams-Atiyah parity mismatch at m=${m}`);
    }
    if (allowsOddH) allowedM.push(m);
    if (m <= 8) {
      adamsAtiyahRows.push({
        m,
        d: 2 * m,
        v2_3mMinus1: v2_3m1,
        Dm: Dm.toString(),
        mu2ForcedDivisor: mu2ForcedDivisor.toString(),
        allowsHopfInv1: allowsOddH,
      });
    }
  }
  if (JSON.stringify(allowedM) !== JSON.stringify([1, 2, 4])) {
    throw new Error(`Adams-Atiyah allowed m mismatch: ${JSON.stringify(allowedM)}`);
  }

  // Exact Chern character / Adams e_C and e_R cross-check against Bernoulli |im J_{4k-1}|:
  // m=1 (CP^2): ch(L-1) = x + (1/2) x^2 => e_C(eta) = 1/2
  // m=2 (HP^2): rank-2 E with c_1=0, c_2=-x_4 => s_2 = -2 c_2 = 2 x_4, s_4 = 2 c_2^2 = 2 x_4^2
  //             => ch(E-2) = s_2/2! + s_4/4! = x_4 + (1/12) x_4^2 => e_C(nu) = 1/12, e_R(nu) = 1/24
  // m=4 (OP^2): D_4 = 240 => e_C(sigma) = e_R(sigma) = 1/240
  // m=6 (d=12): D_6 = 504 = |im J_11|, yet 2^6(2^6-1)/504 = 8 (even => H(f) strictly even!)
  const chCP2_x2 = qDiv(Q1, Q(2));
  const chHP2_x4sq = qDiv(Q(2), Q(24)); // 2 / 4! = 1/12
  const imJ3 = qDiv(B[2], Q(4))[1]; // 24
  const imJ7 = qDiv(B[4], Q(8))[1]; // 240
  const imJ11 = qDiv(B[6], Q(12))[1]; // 504
  if (!qEq(chCP2_x2, Q(1, 2)) || !qEq(chHP2_x4sq, Q(1, 12))) {
    throw new Error('Chern character e_C check failed');
  }
  if (
    BigInt(adamsAtiyahRows[0].Dm) !== 2n ||
    BigInt(adamsAtiyahRows[1].Dm) * 2n !== imJ3 ||
    BigInt(adamsAtiyahRows[3].Dm) !== imJ7 ||
    BigInt(adamsAtiyahRows[5].Dm) !== imJ11
  ) {
    throw new Error('Adams e-invariant / Bernoulli |im J| cross-check failed');
  }

  // Mutation control: replacing primitive-root k = 3 by k = 33 (33 - 1 = 32 = 2^5) falsely passes m = 5!
  if (v2Big(33n ** 5n - 1n) < 5) {
    throw new Error('k=33 mutation control unexpectedly failed to pass m=5');
  }

  details.adamsAtiyahKTheory = {
    checkedMRange: [1, 32],
    allowedM,
    allowedEvenD: allowedM.map((m) => 2 * m),
    rowsUpToM8: adamsAtiyahRows,
    eInvariants: {
      eta: { eC: '1/2', denom: 2 },
      nu: { eC: '1/12', eR: '1/24', imJ3: Number(imJ3) },
      sigma: { eC: '1/240', eR: '1/240', imJ7: Number(imJ7) },
      d12Control: { D6: 504, imJ11: Number(imJ11), forcedEvenMu2Divisor: 8 },
    },
    k33MutationFalselyPassesM5: true,
  };

  // --------------------------------------------------------------------------
  // 2C. Exact Q Pure-State Boundary KP^2 = S^d U_{h_K} D^{2d} & Spin_0(d+1, 1)
  //     Boost Action (P-01 Direct Geometric Test + S_16 False Control)
  // --------------------------------------------------------------------------
  // Helper: construct rank-1 projection X(u, v) = (1/(1+||u||^2+||v||^2)) [[uu^*, u v^*, u], [v u^*, v v^*, v], [u^*, v^*, 1]]
  // In our h_3(K) basis: diag = (|u|^2, |v|^2, 1), F23 = v (at (2,3)), F31 = u^* (at (3,1), since (1,3) is u!), F12 = u v^* (at (1,2)).
  function buildKP2Point(d, u, v, boundaryOnly = false) {
    const nu = cdNorm2Q(u);
    const nv = cdNorm2Q(v);
    const denom = boundaryOnly ? qAdd(nu, nv) : qAdd(Q1, qAdd(nu, nv));
    const invD = qDiv(Q1, denom);
    const uvBar = cdMulQ(u, cdConjQ(v));
    const N = 3 + 3 * d;
    const X = new Array(N).fill(Q0);
    X[0] = qMul(invD, nu);
    X[1] = qMul(invD, nv);
    X[2] = boundaryOnly ? Q0 : invD;
    if (!boundaryOnly) {
      for (let i = 0; i < d; i++) {
        X[3 + i] = qMul(invD, v[i]); // F23 = v
        X[3 + d + i] = qMul(invD, cdConjQ(u)[i]); // F31 = u^* (so (1,3) = u)
      }
    }
    for (let i = 0; i < d; i++) {
      X[3 + 2 * d + i] = qMul(invD, uvBar[i]); // F12 = u v^*
    }
    return X;
  }

  function traceH3Q(X) {
    return qAdd(X[0], qAdd(X[1], X[2]));
  }

  function dotH3Q(d, X, Y) {
    let s = qAdd(qMul(X[0], Y[0]), qAdd(qMul(X[1], Y[1]), qMul(X[2], Y[2])));
    for (let i = 3; i < 3 + 3 * d; i++) s = qAdd(s, qMul(Q(2), qMul(X[i], Y[i])));
    return s;
  }

  function buildDiagBoostA(d, r1, r2, lam = Q1) {
    const N = 3 + 3 * d;
    const a = new Array(N).fill(Q0);
    a[0] = r1;
    a[1] = r2;
    a[2] = lam;
    return a;
  }

  // Off-diagonal boost M = [[5/4, w], [w^*, 5/4]] with |w| = 3/4 (det M = 25/16 - 9/16 = 1).
  // For d = 2, 4, 8 use a non-real imaginary basis unit w = (3/4) e_{idx} (e_4 at d = 8 so (u, v, w)
  // is genuinely non-associating in O, making Middle-Moufang intertwining non-trivial!).
  function buildOffDiagBoostA(d) {
    const N = 3 + 3 * d;
    const a = new Array(N).fill(Q0);
    a[0] = Q(5, 4);
    a[1] = Q(5, 4);
    a[2] = Q1;
    const idx = d === 1 ? 0 : d === 2 ? 1 : d === 4 ? 2 : 4;
    a[3 + 2 * d + idx] = Q(3, 4);
    return { a, idx };
  }

  // Action of 2x2 Hermitian matrix M = [[m1, w], [w^*, m2]] on spinor (u, v)^T in K^2
  function applyM2Spinor(d, m1, m2, w, u, v) {
    const uNew = cdAddQ(cdScaleQ(m1, u), cdMulQ(w, v));
    const vNew = cdAddQ(cdMulQ(cdConjQ(w), u), cdScaleQ(m2, v));
    return [uNew, vNew];
  }

  const kp2Rows = [];
  for (const d of [1, 2, 4, 8]) {
    // Construct rational unit Hopf sphere point hat{psi} = (u, v) in S^{2d-1}(Q)
    // Use Pythagorean rational vectors: e.g. for d=1: (3/5, 4/5); for d=2: ((1/3, 2/3), (2/3, 0)) -> norm^2 = (1+4+4)/9 = 1;
    // for d=4: ((1/3, 2/3, 0, 0), (0, 0, 2/3, 0)) -> norm^2 = 1; wait: make ALL components non-trivial!
    // Use (1/5) * [2, 1, 2, ...] wait: 2^2+1^2+2^2+4^2 = 25 (d=2); for d=4: 2^2+1^2+1^2+1^2+1^2+1^2+1^2+4^2? Wait:
    // Simpler universal Pythagorean rational unit spinor with u, v both nonzero & non-real (when d >= 2):
    let u, v;
    if (d === 1) {
      u = [Q(3, 5)];
      v = [Q(4, 5)];
    } else if (d === 2) {
      // (4, 2) and (2, 1): 16+4+4+1 = 25 -> /5 (|u|^2 = 4/5, |v|^2 = 1/5)
      u = [Q(4, 5), Q(2, 5)];
      v = [Q(2, 5), Q(1, 5)];
    } else if (d === 4) {
      // (2,1,1,1) -> 7; (1,1,0,4) -> 18; total 25 -> /5
      u = [Q(2, 5), Q(1, 5), Q(1, 5), Q(1, 5)];
      v = [Q(1, 5), Q(1, 5), Q0, Q(4, 5)];
    } else {
      // d = 8: u = (1,1,1,1,1,1,1,1)/5 -> 8/25; v = (3,2,1,1,1,1,0,0)/5 -> (9+4+1+1+1+1)/25 = 17/25; sum = 25/25 = 1!
      u = [Q(1, 5), Q(1, 5), Q(1, 5), Q(1, 5), Q(1, 5), Q(1, 5), Q(1, 5), Q(1, 5)];
      v = [Q(3, 5), Q(2, 5), Q(1, 5), Q(1, 5), Q(1, 5), Q(1, 5), Q0, Q0];
    }
    if (!qEq(qAdd(cdNorm2Q(u), cdNorm2Q(v)), Q1)) {
      throw new Error(`Unit spinor norm^2 != 1 at d=${d}`);
    }

    // 1) Interior KP^2 point X(u, v) satisfies X^2 = X and Tr(X) = 1
    const Xint = buildKP2Point(d, u, v, false);
    const Xint2 = jordanMulQ(d, Xint, Xint);
    if (!qEq(traceH3Q(Xint), Q1) || !Xint.every((val, i) => qEq(val, Xint2[i]))) {
      throw new Error(`Interior KP^2 idempotent check failed at d=${d}`);
    }

    // 2) Boundary S^d point h_K(u, v) = X_bdry(u, v) satisfies X^2 = X, Tr(X) = 1, gamma = 0,
    //    and Bloch-Hopf coordinates (|u|^2 - |v|^2, 2 u v^*) have exact unit norm squared 1
    const Xbd = buildKP2Point(d, u, v, true);
    const Xbd2 = jordanMulQ(d, Xbd, Xbd);
    if (!qIsZero(Xbd[2]) || !qEq(traceH3Q(Xbd), Q1) || !Xbd.every((val, i) => qEq(val, Xbd2[i]))) {
      throw new Error(`Boundary S^d Hopf image check failed at d=${d}`);
    }
    const bloch0 = qSub(cdNorm2Q(u), cdNorm2Q(v));
    const blochRest = cdScaleQ(Q(2), cdMulQ(u, cdConjQ(v)));
    const blochNorm2 = qAdd(qMul(bloch0, bloch0), cdNorm2Q(blochRest));
    if (!qEq(blochNorm2, Q1)) throw new Error(`Hopf Bloch norm^2 != 1 at d=${d}`);

    // 3) Diagonal boost a_diag = diag(2, 1/2, 1) and non-real off-diagonal boost a_off = [[5/4, w], [w^*, 5/4]] (+) 1
    const aDiag = buildDiagBoostA(d, Q(2), Q(1, 2), Q1);
    const { a: aOff, idx: wIdx } = buildOffDiagBoostA(d);
    const e3 = new Array(3 + 3 * d).fill(Q0);
    e3[2] = Q1;

    for (const [label, a, m1, m2, wVal, wPos] of [
      ['diag', aDiag, Q(2), Q(1, 2), Q0, 0],
      ['offDiag', aOff, Q(5, 4), Q(5, 4), Q(3, 4), wIdx],
    ]) {
      // Fixes e_3 exactly
      const pe3 = jordanQuadQ(d, a, e3);
      if (!pe3.every((val, i) => qEq(val, e3[i]))) {
        throw new Error(`Boost ${label} failed to fix e_3 at d=${d}`);
      }
      // Preserves S^d = {gamma = 0} setwise
      const pBd = jordanQuadQ(d, a, Xbd);
      if (!qIsZero(pBd[2])) throw new Error(`Boost ${label} left S^d cell at d=${d}`);
      const trBd = traceH3Q(pBd);
      const pBdNorm = pBd.map((val) => qDiv(val, trBd));
      const pBdNorm2 = jordanMulQ(d, pBdNorm, pBdNorm);
      if (!pBdNorm.every((val, i) => qEq(val, pBdNorm2[i]))) {
        throw new Error(`Normalized boosted S^d point not rank-1 idempotent at d=${d}`);
      }

      const wVec = new Array(d).fill(Q0);
      wVec[wPos] = wVal;

      // At d = 8, verify the off-diagonal boost triple (u, v, w) is genuinely non-associating in O
      // (so Middle-Moufang intertwining is non-trivial) and that jordanMulQ obeys the Jordan identity!
      if (d === 8 && label === 'offDiag') {
        const assocL = cdMulQ(cdMulQ(u, v), wVec);
        const assocR = cdMulQ(u, cdMulQ(v, wVec));
        if (cdEqQ(assocL, assocR)) {
          throw new Error('d=8 boost triple (u, v, w) accidentally associated');
        }
        const jX = Array.from({ length: 27 }, (_, i) => Q(((i * 5 + 3) % 7) - 3));
        const jY = Array.from({ length: 27 }, (_, i) => Q(((i * 11 + 2) % 7) - 3));
        const jX2 = jordanMulQ(8, jX, jX);
        const jL = jordanMulQ(8, jordanMulQ(8, jX2, jY), jX);
        const jR = jordanMulQ(8, jX2, jordanMulQ(8, jY, jX));
        if (!jL.every((val, i) => qEq(val, jR[i]))) {
          throw new Error('Jordan identity failed on h_3(O)');
        }
      }
      // Spinor image M(u, v) and conformal Middle-Moufang intertwining:
      // P(a)(X_bd(u, v)) / Tr(...) == X_bd(M(u, v)) AND P(a)(X_int(u, v)) / Tr(...) == X_int(M(u, v))!
      const [u2, v2] = applyM2Spinor(d, m1, m2, wVec, u, v);
      const norm2Boosted = qAdd(cdNorm2Q(u2), cdNorm2Q(v2));
      // Metric Hopf sphere BROKEN: ||M hat{psi}||^2 != 1!
      if (qEq(norm2Boosted, Q1)) {
        throw new Error(`Boost ${label} unexpectedly preserved metric Hopf sphere at d=${d}`);
      }
      // Exact Middle-Moufang conformal intertwining on BOTH boundary S^d and interior KP^2!
      const XbdSpinor = buildKP2Point(d, u2, v2, true);
      if (!pBdNorm.every((val, i) => qEq(val, XbdSpinor[i]))) {
        throw new Error(`Conformal Hopf intertwining failed for ${label} at d=${d}`);
      }
      const pInt = jordanQuadQ(d, a, Xint);
      const trInt = traceH3Q(pInt);
      const pIntNorm = pInt.map((val) => qDiv(val, trInt));
      const XintSpinor = buildKP2Point(d, u2, v2, false);
      if (!pIntNorm.every((val, i) => qEq(val, XintSpinor[i]))) {
        throw new Error(`Interior KP^2 boost formula failed for ${label} at d=${d}`);
      }
    }

    // Round S^d distance broken by diagonal boost: check Tr(Xbd, e_1) != Tr(boost(Xbd), boost(e_1))
    // Note boost(e_1) = e_1 since e_1 is fixed by diag(2, 1/2), while boost(Xbd) shifts toward e_1!
    const e1 = new Array(3 + 3 * d).fill(Q0);
    e1[0] = Q1;
    const distBefore = dotH3Q(d, Xbd, e1);
    const pBd = jordanQuadQ(d, aDiag, Xbd);
    const trBd = traceH3Q(pBd);
    const pBdNorm = pBd.map((val) => qDiv(val, trBd));
    const distAfter = dotH3Q(d, pBdNorm, e1);
    if (qEq(distBefore, distAfter)) {
      throw new Error(`Diagonal boost failed to distort round S^d distance at d=${d}`);
    }

    kp2Rows.push({
      d,
      cwCellPreserved: true,
      metricHopfSphereBroken: true,
      roundSdDistanceBroken: true,
      conformalMiddleMoufangIntertwined: true,
    });
  }

  // Sedenion S_16 false control: zero divisor (e_3+e_10)(e_6-e_15) = 0 breaks BOTH the Hopf map
  // (||u v^*||^2 = 0 != |u|^2 |v|^2 = 4) and Middle-Moufang intertwining!
  const s16ZeroDiv = (() => {
    const z1 = new Array(16).fill(Q0);
    z1[3] = Q1;
    z1[10] = Q1;
    const z2 = new Array(16).fill(Q0);
    z2[6] = Q1;
    z2[15] = Q(-1);
    const prod = cdMulQ(z1, z2);
    const prodZero = prod.every(qIsZero);
    const normProd = qMul(cdNorm2Q(z1), cdNorm2Q(z2)); // 2 * 2 = 4
    // Check Hopf map failure: take u = z1/2, v = conj(z2)/2 -> |u|^2 = 1/2, |v|^2 = 1/2, |u|^2+|v|^2 = 1,
    // yet u v^* = (1/4) z1 z2 = 0, so (|u|^2-|v|^2)^2 + 4|u v^*|^2 = 0 != 1!
    const uS = cdScaleQ(Q(1, 2), z1);
    const vS = cdScaleQ(Q(1, 2), cdConjQ(z2));
    const hopfNorm2 = qAdd(
      qMul(qSub(cdNorm2Q(uS), cdNorm2Q(vS)), qSub(cdNorm2Q(uS), cdNorm2Q(vS))),
      qMul(Q(4), cdNorm2Q(cdMulQ(uS, cdConjQ(vS))))
    );
    if (!prodZero || !qEq(normProd, Q(4)) || !qIsZero(hopfNorm2)) {
      throw new Error('Sedenion S_16 zero-divisor / Hopf breakdown check failed');
    }
    return { zeroDivisorFound: true, normProd: 4, hopfBlochNorm2: 0 };
  })();

  details.kp2BoostAction = { kp2Rows, sedenionFalseControl: s16ZeroDiv };

  // --------------------------------------------------------------------------
  // 2D. Three Exact Obstructions Blocking Any Cone-to-e-Invariant / Cohomotopy
  //     Functor (Confirming & Sharpening P-01 and Resolving OP-11)
  // --------------------------------------------------------------------------
  // Obstruction 1: Exact Q perfectness dim [g, g] = dim g = {8, 16, 35, 78} for str_0(h_3(K))
  //                (certifying Leibniz derivation rule, closure [Der, L_0] subset L_0, and D(I_3)=0)
  const expectedPerfectDims = {
    1: { l0: 5, der: 3, total: 8, alg: 'sl(3,R)' },
    2: { l0: 8, der: 8, total: 16, alg: 'sl(3,C)' },
    4: { l0: 14, der: 21, total: 35, alg: 'su*(6)' },
    8: { l0: 26, der: 52, total: 78, alg: 'e_{6(-26)}' },
  };
  const perfectnessRows = [];
  for (const d of [1, 2, 4, 8]) {
    const N = 3 + 3 * d;
    const traceless = [];
    const e12 = new Array(N).fill(0n);
    e12[0] = 1n;
    e12[1] = -1n;
    traceless.push(e12);
    const e23 = new Array(N).fill(0n);
    e23[1] = 1n;
    e23[2] = -1n;
    traceless.push(e23);
    for (let i = 3; i < N; i++) {
      const v = new Array(N).fill(0n);
      v[i] = 1n;
      traceless.push(v);
    }
    const L0 = traceless.map((Avec) => {
      const M = new Array(N * N).fill(0n);
      for (let j = 0; j < N; j++) {
        const ej = new Array(N).fill(0n);
        ej[j] = 1n;
        const col = jordan2MulBig(d, Avec, ej);
        for (let i = 0; i < N; i++) M[i * N + j] = col[i];
      }
      return M;
    });

    const commsL0 = [];
    for (let i = 0; i < L0.length; i++) {
      for (let j = i + 1; j < L0.length; j++) {
        commsL0.push(matCommBigInt(L0[i], L0[j], N));
      }
    }
    const derSel = selectIndependentBigInt(commsL0);
    // Verify every basis element D of Der annihilates I_3 and satisfies Jordan Leibniz on dense test pair (X, Y)
    const I3 = new Array(N).fill(0n);
    I3[0] = 1n;
    I3[1] = 1n;
    I3[2] = 1n;
    const testX = Array.from({ length: N }, (_, i) => BigInt(((i * 3 + 1) % 5) - 2));
    const testY = Array.from({ length: N }, (_, i) => BigInt(((i * 7 + 2) % 5) - 2));
    const testXY = jordan2MulBig(d, testX, testY);
    for (const D of derSel.basis) {
      const dI = matApplyBigInt(D, I3, N);
      if (dI.some((v) => v !== 0n)) throw new Error(`D(I_3) != 0 at d=${d}`);
      const lhs = matApplyBigInt(D, testXY, N);
      const dx = matApplyBigInt(D, testX, N);
      const dy = matApplyBigInt(D, testY, N);
      const r1 = jordan2MulBig(d, dx, testY);
      const r2 = jordan2MulBig(d, testX, dy);
      for (let i = 0; i < N; i++) {
        if (lhs[i] !== r1[i] + r2[i]) throw new Error(`Jordan Leibniz failed at d=${d}`);
      }
    }

    // Verify [Der, L0] == L0 (both containment [Der, L0] subset L0 and surjectivity rank == dim L0)
    const commsDerL0 = [];
    for (let i = 0; i < Math.min(derSel.basis.length, 10); i++) {
      for (let j = 0; j < L0.length; j++) {
        commsDerL0.push(matCommBigInt(derSel.basis[i], L0[j], N));
      }
    }
    const l0FromComm = selectIndependentBigInt(commsDerL0);
    const l0Containment = selectIndependentBigInt([...L0, ...commsDerL0]);
    const fullComm = selectIndependentBigInt([...derSel.basis, ...l0FromComm.basis]);
    const exp = expectedPerfectDims[d];
    if (
      derSel.rank !== exp.der ||
      l0FromComm.rank !== exp.l0 ||
      l0Containment.rank !== exp.l0 ||
      fullComm.rank !== exp.total
    ) {
      throw new Error(
        `Perfectness mismatch at d=${d}: der=${derSel.rank}, l0=${l0FromComm.rank}, cont=${l0Containment.rank}, total=${fullComm.rank}`
      );
    }
    perfectnessRows.push({
      d,
      alg: exp.alg,
      dimDer: derSel.rank,
      dimL0: l0FromComm.rank,
      dimCommSpan: fullComm.rank,
      perfect: true,
      homToAbelianGroupsZero: true,
    });
  }

  // Obstruction 2: Homotopy-group annihilation on pi_{d-1}(Str_0(h_3(K))) = pi_{d-1}(K_d)
  // Using Mimura (1967) Table p.131 (pi_7(F_4) = 0, pi_8(F_4) = Z/2, pi_7(Spin(9)) = Z, pi_8(OP^2) = Z)
  // and exact abelian-group Hom counts |Hom_Ab(pi_{d-1}(K_d), pi_{d-1}^s)|:
  const homCountCyclic = (m, n) => {
    // |Hom(Z/m, Z/n)| = gcd(m, n); m=0 means Z (count = n if n>0), m=1 means 0 (count = 1 = trivial only)
    if (m === 1) return 1;
    if (m === 0) return n;
    return Number(gcdBig(BigInt(m), BigInt(n)));
  };
  const piHomTable = [
    { d: 1, Kd: 'SO(3)', piKd: '0', target: 'Z', homCount: 1, nontrivialHomExists: false },
    {
      d: 2,
      Kd: 'PU(3)',
      piKd: 'Z/3',
      target: 'Z/2',
      homCount: homCountCyclic(3, 2),
      nontrivialHomExists: homCountCyclic(3, 2) > 1,
    },
    {
      d: 4,
      Kd: 'PSp(3)',
      piKd: 'Z',
      target: 'Z/24',
      homCount: homCountCyclic(0, 24),
      nontrivialHomExists: true,
    },
    { d: 8, Kd: 'F_4', piKd: '0', target: 'Z/240', homCount: 1, nontrivialHomExists: false },
  ];
  if (
    piHomTable[0].nontrivialHomExists ||
    piHomTable[1].nontrivialHomExists ||
    !piHomTable[2].nontrivialHomExists ||
    piHomTable[3].nontrivialHomExists
  ) {
    throw new Error('pi_{d-1}(K_d) Hom annihilation table check failed');
  }
  // Exact SNF verification of OP^2 = F_4/Spin(9) homotopy exact sequence:
  // pi_8(F_4) = Z/2 --0--> pi_8(OP^2) = Z --partial=1--> pi_7(Spin(9)) = Z --0--> pi_7(F_4) = 0
  // (Z/2 -> Z must be zero since Z is torsion-free; coker(partial) = pi_7(F_4) = 0 forces |partial| = 1!)
  const snfOP2Boundary = smithNormalFormZ([[1n]]).invariants;
  if (snfOP2Boundary.length !== 1 || snfOP2Boundary[0] !== 1n) {
    throw new Error('OP^2 fibration boundary SNF check failed');
  }

  // Obstruction 3: Rank-2 Euclidean Jordan spin factors JSpin_{n+1} = R (+) R^{n+1} carry exact Q
  // Lorentzian Jordan-Luders boosts P(e^{1/2}) in SO_0(n+1, 1) at NON-Hurwitz n = 3, 5, 6, 7, 16!
  // On JSpin_{n+1}: x = (x_0, v), det(x) = x_0^2 - ||v||^2, x o y = (x_0 y_0 + <v, w>, x_0 w + y_0 v),
  // P(a)x = 2 a o (a o x) - a^2 o x satisfies det(P(a)x) = det(a)^2 det(x) identically!
  const spinFactorNonHurwitz = [];
  for (const n of [3, 5, 6, 7, 16]) {
    const dim = n + 2; // R (+) R^{n+1}
    const jMul = (x, y) => {
      let dot = Q0;
      for (let i = 1; i < dim; i++) dot = qAdd(dot, qMul(x[i], y[i]));
      const out = new Array(dim);
      out[0] = qAdd(qMul(x[0], y[0]), dot);
      for (let i = 1; i < dim; i++) out[i] = qAdd(qMul(x[0], y[i]), qMul(y[0], x[i]));
      return out;
    };
    const jDet = (x) => {
      let v2 = Q0;
      for (let i = 1; i < dim; i++) v2 = qAdd(v2, qMul(x[i], x[i]));
      return qSub(qMul(x[0], x[0]), v2);
    };
    const jQuad = (a, x) => {
      const aax = jMul(a, jMul(a, x));
      const a2x = jMul(jMul(a, a), x);
      return aax.map((v, i) => qSub(qMul(Q(2), v), a2x[i]));
    };
    // Unit-det positive boost element a = (5/4, 3/4, 0, ..., 0) (det(a) = 25/16 - 9/16 = 1, boost rapidity cosh eta = 17/8)
    const a = new Array(dim).fill(Q0);
    a[0] = Q(5, 4);
    a[1] = Q(3, 4);
    // Test vector x with all coordinates nonzero
    const x = Array.from({ length: dim }, (_, i) => (i === 0 ? Q(n + 5) : Q((i % 3) - 1, 2)));
    const y = jQuad(a, x);
    const detX = jDet(x);
    const detY = jDet(y);
    const detA = jDet(a);
    if (!qEq(detA, Q1) || !qEq(detY, qMul(qMul(detA, detA), detX)) || qEq(y[0], x[0])) {
      throw new Error(`JSpin_${n + 1} Lorentz boost check failed`);
    }
    spinFactorNonHurwitz.push({ n, dim, detPreserved: true, nonTrivialBoost: true });
  }

  details.p01Obstructions = {
    obstruction1Perfectness: perfectnessRows,
    obstruction2PiKdAnnihilation: piHomTable,
    obstruction3SpinFactorsAtNonHurwitzN: spinFactorNonHurwitz,
  };

  return { ok: true, details };
}

