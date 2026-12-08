// Workstream 2 (Epic 3): Attacking the linear bridge W-0006 (OP-16 x W-0019).
//
// Machine-computes from first principles (exact BigInt arithmetic):
// 1. Exact unimodular even positive-definite Gram matrices for E8, E8+E8, and D16+.
// 2. Hyperbolicization obstruction: H(E8) = E8 + E8* with canonical evaluation form
//    (pulled back via g : E8 ~= E8*) has signature (8, 8), Witt signature 0, is
//    totally isotropic on both summands, and admits an explicit unimodular integer
//    isometry P in GL_16(Z) with P^T G_hyp P = U^{+8} (forgetting E8 completely).
// 3. Root systems & indecomposability: E8+E8 has 480 roots in 2 orthogonal components
//    (240 + 240); D16+ has 480 roots in 1 connected component (irreducible D16),
//    proving D16+ contains no rank-8 even unimodular sublattice; both match
//    E4(q)^2 = 1 + 480 q + 61920 q^2 through norm^2 = 4.
// 4. Explicit unimodular integer isometry M in GL_18(Z) verifying
//    E8 + E8 + U ~= D16+ + U (the Narain / Ginsparg T-duality collapse in II_{17,1}).
// 5. Exact Smith-Minkowski-Siegel mass formula for d = 8, 16, 24, 32 from
//    Bernoulli numbers: verifies Witt's classification in d = 8 and d = 16
//    (zero residual mass beyond E8+E8 and D16+) and m_32 > 4.03e7.
// 6. Exhaustive finite dualizability checks in Cartesian S_2 (only * is dualizable)
//    and pointed S_{2,*} / Set_* under smash product (only 0 and S^0 are dualizable).

import { rat, bernoulli, e8CountByNorm } from './stable.mjs';
import {
  obj as sObj, terminal as sTerminal, testFamily, homs as sHoms,
  isomorphic as sIsomorphic,
} from './sierpinski.mjs';
import {
  zeroPointedTree, constantS0Tree, smashFunctor, pointedNaturalMaps,
  enumeratePointedTreesUpToCap, isomorphicPointed,
} from './guarded-hinge.mjs';

// ---- 1. Exact BigInt matrix & rational helpers -----------------------------

const ratAdd = ([a, b], [c, d]) => rat(a * d + c * b, b * d);
const ratMul = ([a, b], [c, d]) => rat(a * c, b * d);
const ratAbs = ([a, b]) => [a < 0n ? -a : a, b];
const ratEq = ([a, b], [c, d]) => a === c && b === d;

const factorialBig = (n) => {
  let r = 1n;
  for (let i = 2n; i <= BigInt(n); i += 1n) r *= i;
  return r;
};

export function matMulBig(A, B) {
  const m = A.length;
  const k = B.length;
  const n = B[0].length;
  const C = Array.from({ length: m }, () => new Array(n).fill(0n));
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < n; j += 1) {
      let s = 0n;
      for (let t = 0; t < k; t += 1) s += A[i][t] * B[t][j];
      C[i][j] = s;
    }
  }
  return C;
}

export function matTranspose(A) {
  const m = A.length;
  const n = A[0].length;
  const T = Array.from({ length: n }, () => new Array(m));
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < n; j += 1) T[j][i] = A[i][j];
  }
  return T;
}

export const congruenceBig = (P, G) => matMulBig(matMulBig(matTranspose(P), G), P);

export function matEqBig(A, B) {
  if (A.length !== B.length || A[0].length !== B[0].length) return false;
  for (let i = 0; i < A.length; i += 1) {
    for (let j = 0; j < A[0].length; j += 1) {
      if (A[i][j] !== B[i][j]) return false;
    }
  }
  return true;
}

// Exact integer determinant via fraction-free Bareiss elimination.
export function detBigInt(M) {
  const n = M.length;
  const A = M.map((row) => row.map((v) => BigInt(v)));
  let sign = 1n;
  let prevPivot = 1n;

  for (let k = 0; k < n; k += 1) {
    let pivotRow = k;
    while (pivotRow < n && A[pivotRow][k] === 0n) pivotRow += 1;
    if (pivotRow === n) return 0n;
    if (pivotRow !== k) {
      [A[k], A[pivotRow]] = [A[pivotRow], A[k]];
      sign = -sign;
    }
    const pivot = A[k][k];
    for (let i = k + 1; i < n; i += 1) {
      for (let j = k + 1; j < n; j += 1) {
        A[i][j] = (A[i][j] * pivot - A[i][k] * A[k][j]) / prevPivot;
      }
      A[i][k] = 0n;
    }
    prevPivot = pivot;
  }
  return sign * A[n - 1][n - 1];
}

// Exact inverse of a unimodular (|det| === 1) integer matrix via Gauss-Jordan over Q.
export function invertUnimodular(M) {
  const n = M.length;
  const det = detBigInt(M);
  if (det !== 1n && det !== -1n) {
    throw new Error(`Matrix is not unimodular (det = ${det})`);
  }
  const aug = M.map((row, i) => [
    ...row.map((v) => rat(v)),
    ...Array.from({ length: n }, (_, j) => rat(i === j ? 1n : 0n)),
  ]);
  const ratDiv = ([a, b], [c, d]) => rat(a * d, b * c);
  const ratSub = ([a, b], [c, d]) => rat(a * d - c * b, b * d);

  for (let col = 0; col < n; col += 1) {
    let piv = col;
    while (piv < n && aug[piv][col][0] === 0n) piv += 1;
    if (piv !== col) [aug[col], aug[piv]] = [aug[piv], aug[col]];
    const pv = aug[col][col];
    for (let j = col; j < 2 * n; j += 1) aug[col][j] = ratDiv(aug[col][j], pv);
    for (let r = 0; r < n; r += 1) {
      if (r === col || aug[r][col][0] === 0n) continue;
      const factor = aug[r][col];
      for (let j = col; j < 2 * n; j += 1) {
        aug[r][j] = ratSub(aug[r][j], ratMul(factor, aug[col][j]));
      }
    }
  }
  return aug.map((row) =>
    row.slice(n).map(([num, den]) => {
      if (den !== 1n) throw new Error('Expected integral inverse for unimodular matrix');
      return num;
    }),
  );
}

// Leading principal minors (Sylvester's criterion for positive definiteness).
export function isPositiveDefinite(G) {
  for (let k = 1; k <= G.length; k += 1) {
    const sub = G.slice(0, k).map((row) => row.slice(0, k));
    if (detBigInt(sub) <= 0n) return false;
  }
  return true;
}

// Exact signature (nPos, nNeg, nZero) of a symmetric integer matrix via
// symmetric congruence diagonalization over Q (Sylvester's law of inertia).
export function symmetricSignature(G) {
  const n = G.length;
  const A = G.map((row) => row.map((v) => rat(v)));
  const ratSub = ([a, b], [c, d]) => rat(a * d - c * b, b * d);
  const ratDiv = ([a, b], [c, d]) => rat(a * d, b * c);

  let pos = 0;
  let neg = 0;
  let zero = 0;
  let k = 0;

  while (k < n) {
    // Find nonzero diagonal entry at or below k.
    let piv = -1;
    for (let i = k; i < n; i += 1) {
      if (A[i][i][0] !== 0n) {
        piv = i;
        break;
      }
    }
    if (piv !== -1) {
      if (piv !== k) {
        [A[k], A[piv]] = [A[piv], A[k]];
        for (let r = 0; r < n; r += 1) [A[r][k], A[r][piv]] = [A[r][piv], A[r][k]];
      }
      const d = A[k][k];
      if (d[0] > 0n) pos += 1;
      else neg += 1;
      for (let i = k + 1; i < n; i += 1) {
        const factor = ratDiv(A[i][k], d);
        if (factor[0] === 0n) continue;
        for (let j = k + 1; j < n; j += 1) {
          A[i][j] = ratSub(A[i][j], ratMul(factor, A[k][j]));
        }
      }
      for (let i = k + 1; i < n; i += 1) {
        A[i][k] = rat(0n);
        A[k][i] = rat(0n);
      }
      k += 1;
      continue;
    }

    // All remaining diagonal entries are 0; look for nonzero off-diagonal A[p][q].
    let p = -1;
    let q = -1;
    outer: for (let i = k; i < n; i += 1) {
      for (let j = i + 1; j < n; j += 1) {
        if (A[i][j][0] !== 0n) {
          p = i;
          q = j;
          break outer;
        }
      }
    }
    if (p === -1) {
      zero += n - k;
      break;
    }
    // Replace row/col p by (row p + row q) to create nonzero diagonal 2*A[p][q].
    for (let j = k; j < n; j += 1) A[p][j] = ratAdd(A[p][j], A[q][j]);
    for (let i = k; i < n; i += 1) A[i][p] = ratAdd(A[i][p], A[i][q]);
  }
  return { pos, neg, zero, index: pos - neg };
}

export const isEvenLattice = (G) =>
  G.every((row, i) => row[i] % 2n === 0n && row.every((v, j) => v === G[j][i]));

export function blockDiag(...blocks) {
  const total = blocks.reduce((acc, B) => acc + B.length, 0);
  const M = Array.from({ length: total }, () => new Array(total).fill(0n));
  let offset = 0;
  for (const B of blocks) {
    for (let i = 0; i < B.length; i += 1) {
      for (let j = 0; j < B.length; j += 1) {
        M[offset + i][offset + j] = BigInt(B[i][j]);
      }
    }
    offset += B.length;
  }
  return M;
}

// ---- 2. Standard bases & Gram matrices for E8, E8+E8, D16+, U, H(E8) -------
// For any multiple of 8 (n = 8 gives E8 = D8+; n = 16 gives D16+):
// Store 2 * basis vectors as integers (so half-integers are exact).
// Rows 0..n-3: 2(e_i - e_{i+1})
// Row n-2:     2(e_{n-2} + e_{n-1})  (0-indexed: e_{n-3} + e_{n-2})
// Row n-1:     (1, 1, ..., 1) = 2 * (1/2, ..., 1/2).
export function dnPlusScaledBasis(n) {
  if (n % 8 !== 0 || n < 8) throw new Error(`D_n+ requires 8 | n, got ${n}`);
  const rows = [];
  for (let i = 0; i < n - 2; i += 1) {
    const v = new Array(n).fill(0n);
    v[i] = 2n;
    v[i + 1] = -2n;
    rows.push(v);
  }
  const penultimate = new Array(n).fill(0n);
  penultimate[n - 3] = 2n;
  penultimate[n - 2] = 2n;
  rows.push(penultimate);
  rows.push(new Array(n).fill(1n));
  return rows;
}

export function gramFromScaledBasis(rows) {
  const m = rows.length;
  const n = rows[0].length;
  const G = Array.from({ length: m }, () => new Array(m).fill(0n));
  for (let i = 0; i < m; i += 1) {
    for (let j = 0; j < m; j += 1) {
      let dot4 = 0n;
      for (let c = 0; c < n; c += 1) dot4 += rows[i][c] * rows[j][c];
      if (dot4 % 4n !== 0n) {
        throw new Error(`Non-integral inner product at (${i}, ${j}): ${dot4}/4`);
      }
      G[i][j] = dot4 / 4n;
    }
  }
  return G;
}

export const gramE8 = () => gramFromScaledBasis(dnPlusScaledBasis(8));
export const gramE8PlusE8 = () => {
  const G8 = gramE8();
  return blockDiag(G8, G8);
};
export const gramD16Plus = () => gramFromScaledBasis(dnPlusScaledBasis(16));
export const gramU = () => [
  [0n, 1n],
  [1n, 0n],
];

// Hyperbolicization H(A) = A + A* with canonical evaluation pairing, pulled back
// to A + A along the unimodular isomorphism g : A ~= A*: [[0, G], [G, 0]].
export function hyperbolicPullbackGram(G) {
  const r = G.length;
  const H = Array.from({ length: 2 * r }, () => new Array(2 * r).fill(0n));
  for (let i = 0; i < r; i += 1) {
    for (let j = 0; j < r; j += 1) {
      H[i][r + j] = G[i][j];
      H[r + i][j] = G[i][j];
    }
  }
  return H;
}

// Canonical split hyperbolic form U^{+r} = [[0, I_r], [I_r, 0]].
export function splitHyperbolicGram(r) {
  const H = Array.from({ length: 2 * r }, () => new Array(2 * r).fill(0n));
  for (let i = 0; i < r; i += 1) {
    H[i][r + i] = 1n;
    H[r + i][i] = 1n;
  }
  return H;
}

// Explicit unimodular integer isometry P in GL_{2r}(Z) transforming
// hyperbolicPullbackGram(G) into U^{+r} for any unimodular G:
// P = [[I_r, 0], [0, G^{-1}]].
export function hyperbolicIsometryToSplitU(G) {
  const r = G.length;
  const Ginv = invertUnimodular(G);
  const P = Array.from({ length: 2 * r }, () => new Array(2 * r).fill(0n));
  for (let i = 0; i < r; i += 1) {
    P[i][i] = 1n;
    for (let j = 0; j < r; j += 1) P[r + i][r + j] = Ginv[i][j];
  }
  return P;
}

// ---- 3. Root systems, connectivity, and norm-4 theta verification ----------

// Enumerate all roots (norm^2 = 2, represented as 2*x integer vectors of norm^2 = 8)
// for E8, E8+E8, and D16+ directly from coordinate definitions.
export function enumerateE8Roots() {
  const roots = [];
  // Integer roots: +/- e_i +/- e_j -> +/- 2 in two coords.
  for (let i = 0; i < 8; i += 1) {
    for (let j = i + 1; j < 8; j += 1) {
      for (const si of [-2, 2]) {
        for (const sj of [-2, 2]) {
          const v = new Array(8).fill(0);
          v[i] = si;
          v[j] = sj;
          roots.push(v);
        }
      }
    }
  }
  // Half-integer roots: (+/- 1)^8 with even number of -1s (sum = 0 mod 4).
  for (let mask = 0; mask < 256; mask += 1) {
    const v = new Array(8);
    let negs = 0;
    for (let i = 0; i < 8; i += 1) {
      if ((mask >> i) & 1) {
        v[i] = -1;
        negs += 1;
      } else {
        v[i] = 1;
      }
    }
    if (negs % 2 === 0) roots.push(v);
  }
  return roots;
}

export function enumerateE8PlusE8Roots() {
  const r8 = enumerateE8Roots();
  const z8 = new Array(8).fill(0);
  return [
    ...r8.map((v) => [...v, ...z8]),
    ...r8.map((v) => [...z8, ...v]),
  ];
}

export function enumerateD16PlusRoots() {
  // In D16+, every half-integer vector has norm^2 >= 16*(1/4) = 4 > 2,
  // so roots (norm^2 = 2) are purely the integer D16 roots +/- e_i +/- e_j.
  const roots = [];
  for (let i = 0; i < 16; i += 1) {
    for (let j = i + 1; j < 16; j += 1) {
      for (const si of [-2, 2]) {
        for (const sj of [-2, 2]) {
          const v = new Array(16).fill(0);
          v[i] = si;
          v[j] = sj;
          roots.push(v);
        }
      }
    }
  }
  return roots;
}

// Connected component sizes of the root graph (edge iff u . v != 0).
export function rootGraphComponentSizes(roots) {
  const m = roots.length;
  const dim = roots[0].length;
  const visited = new Array(m).fill(false);
  const compSizes = [];

  for (let start = 0; start < m; start += 1) {
    if (visited[start]) continue;
    const queue = [start];
    visited[start] = true;
    let size = 0;
    while (queue.length > 0) {
      const u = queue.pop();
      size += 1;
      const ru = roots[u];
      for (let v = 0; v < m; v += 1) {
        if (visited[v]) continue;
        const rv = roots[v];
        let dot = 0;
        for (let c = 0; c < dim; c += 1) dot += ru[c] * rv[c];
        if (dot !== 0) {
          visited[v] = true;
          queue.push(v);
        }
      }
    }
    compSizes.push(size);
  }
  return compSizes.sort((a, b) => b - a);
}

// Independent count of norm^2 = 4 vectors in E8+E8 vs D16+ (comparing to E4(q)^2).
export function countNorm4Comparison() {
  // E8 counts via stable.mjs (enumerates norm 2 and norm 4 directly in R^8).
  const e8 = e8CountByNorm(4);
  const e8Norm2 = e8.get(2); // 240
  const e8Norm4 = e8.get(4); // 2160
  const e8PlusE8Norm2 = 2 * e8Norm2;
  const e8PlusE8Norm4 = 2 * e8Norm4 + e8Norm2 * e8Norm2;

  // D16+ norm^2 = 4 vectors in ambient R^16 (exact combinatorial enumeration):
  // (a) +/- 2 e_i: 2 * 16 = 32
  // (b) +/- e_i +/- e_j +/- e_k +/- e_l (i<j<k<l): C(16,4) * 2^4 = 1820 * 16 = 29120
  // (c) (+/- 1/2)^16 with even number of minus signs: 2^15 = 32768
  // Verify no other integer/half-integer norm^2 = 4 patterns exist in D16+:
  // - Integer patterns summing squares to 4 with even coordinate sum:
  //   only (2, 0^15) [sum even] and (1^4, 0^12) [sum even].
  // - Half-integer patterns summing (2k+1)^2 to 16: only (1^16), with even # of minuses.
  const d16Norm2 = enumerateD16PlusRoots().length;
  let d16Int4 = 2 * 16; // +/- 2 e_i
  let c164 = 0;
  for (let a = 0; a < 16; a += 1) {
    for (let b = a + 1; b < 16; b += 1) {
      for (let c = b + 1; c < 16; c += 1) {
        for (let d = c + 1; d < 16; d += 1) c164 += 1;
      }
    }
  }
  d16Int4 += c164 * 16;
  const d16Half4 = 2 ** 15;
  const d16Norm4 = d16Int4 + d16Half4;

  // E4(q)^2 = (1 + 240 q + 2160 q^2 + ...)^2
  const e4SqQ1 = 480;
  const e4SqQ2 = 2 * 2160 + 240 * 240;

  return {
    e8PlusE8Norm2,
    e8PlusE8Norm4,
    d16Norm2,
    d16Norm4,
    e4SqQ1,
    e4SqQ2,
    thetaMatchesThroughQ2:
      e8PlusE8Norm2 === d16Norm2 &&
      d16Norm2 === e4SqQ1 &&
      e8PlusE8Norm4 === d16Norm4 &&
      d16Norm4 === e4SqQ2,
  };
}

// ---- 4. Explicit GL_18(Z) isometry E8 + E8 + U ~= D16+ + U ----------------
// Build an explicit 18x18 unimodular integer change-of-basis matrix M such that
// M^T (G_{E8+E8} + U) M === G_{D16+} + U.
//
// Construction in ambient coordinates (x in R^16, u = a e + b f in U):
// Both E8+E8+U and D16++U sit inside Q^16 + U with inner product
//   <(x, a, b), (y, c, d)> = x.y + a*d + b*c.
// Pick the primitive isotropic vector w = (c, 2, -2) in E8+E8+U, where
// c = (2 e_1, 2 e_9) in E8+E8 has c.c = 8, so w.w = 8 + 2*(2)*(-2) = 0.
// Pick y = ((0^8, (1/2)^8), 0, 0) in E8+E8+U: y.y = 2, w.y = 1.
// Set w' = y - (y.y / 2) w = y - w, so w'.w' = 0 and w.w' = 1.
// Then U' = Z w + Z w' is a hyperbolic plane inside E8+E8+U, and its orthogonal
// complement M_perp = {w, w'}^perp is isometric to D16+!
// Below we express a D16+ basis + {w, w'} explicitly in the standard basis of
// E8+E8+U and certify M in GL_18(Z) by exact BigInt congruence.
export function explicitIsometryE8E8UtoD16PlusU() {
  // Ambient inner product on 2*R^16 x Z^2:
  // vector v = { x2: BigInt[16], a: BigInt, b: BigInt } where x = x2/2.
  const dot = (u, v) => {
    let s4 = 0n;
    for (let i = 0; i < 16; i += 1) s4 += u.x2[i] * v.x2[i];
    if (s4 % 4n !== 0n) throw new Error('Non-integral ambient dot product');
    return s4 / 4n + u.a * v.b + u.b * v.a;
  };
  const addV = (u, v, scale = 1n) => ({
    x2: u.x2.map((val, i) => val + scale * v.x2[i]),
    a: u.a + scale * v.a,
    b: u.b + scale * v.b,
  });

  // Basis of E8+E8+U in ambient representation (18 vectors):
  const b8 = dnPlusScaledBasis(8);
  const z8 = new Array(8).fill(0n);
  const e8e8uBasis = [
    ...b8.map((r) => ({ x2: [...r, ...z8], a: 0n, b: 0n })),
    ...b8.map((r) => ({ x2: [...z8, ...r], a: 0n, b: 0n })),
    { x2: new Array(16).fill(0n), a: 1n, b: 0n },
    { x2: new Array(16).fill(0n), a: 0n, b: 1n },
  ];

  // Express any vector v in E8+E8+U in coordinates of e8e8uBasis via G^{-1} (B . v):
  const Gsrc = blockDiag(gramE8PlusE8(), gramU());
  const GsrcInv = invertUnimodular(Gsrc);
  const coordsInSrc = (v) => {
    const dots = e8e8uBasis.map((bi) => dot(bi, v));
    return GsrcInv.map((row) =>
      row.reduce((acc, val, j) => acc + val * dots[j], 0n),
    );
  };

  // Construct the explicit D16+ + U basis inside E8+E8+U:
  // First take w = ((2e_1, 2e_9), 2, -2) and w' = ((0, s_8), 0, 0) - w.
  const cVec = new Array(16).fill(0n);
  cVec[0] = 4n; // 2 * (2 e_1)
  cVec[8] = 4n; // 2 * (2 e_9)
  const w = { x2: cVec, a: 2n, b: -2n };
  const s8Right = { x2: [...z8, ...new Array(8).fill(1n)], a: 0n, b: 0n };
  const wPrime = addV(s8Right, w, -1n);

  // Project any vector v in Q^16 + U onto {w, w'}^perp:
  // proj(v) = v - (v.w') w - (v.w) w'.
  // Notice: for any u in D16+ (with coordinates ordered so that e_1 <-> e_1,
  // e_9 <-> e_9), look at the map sending x in R^16 to:
  //   iota(x) = (x, (x.c)/2? ) — explicitly, let's place the 16 orthogonal
  //   coordinate directions directly!
  // Let delta = (e_1, e_9) = c/2 (norm^2 = 2). For any vector z in R^16 with
  // z in (1/2)Z^16, consider v_z = (z, a, b) orthogonal to w and w':
  //   v_z . w = z.c + 2b - 2a = 0  =>  a - b = (z.c)/2
  //   v_z . w' = z.s_8Right - (z.c + 2b - 2a) = z.s_8Right.
  // Even cleaner: define the explicit isometry phi : R^16 -> {w, w'}^perp by
  // shifting along e_1, e_9 and using the standard reflection / glue vector!
  // Wait: let's build the 16 standard D16+ basis vectors directly inside {w, w'}^perp!
  // First verify the 16 orthonormal vectors f_1..f_16 in ({w, w'}^perp) tensor Q:
  //   For i in {1..7}:  f_i = e_{i+1} (coords 1..7, orthogonal to e_1 and s8Right!)
  //   Wait: f_0 = e_1 has e_1.c = 2, e_1.s8Right = 0 -> lift to (e_1, 1, 0) -> norm^2 = 1,
  //     dot with w = 2 + 0 - 2 = 0, dot with w' = 0 - 0 = 0!
  //   For i in {1..7}:  f_i = (e_{i+1}, 0, 0) -> norm^2 = 1, dot w = 0, dot w' = 0!
  //   Now on the right block (coords 8..15), we need 8 orthonormal vectors orthogonal
  //   to w and w'! Note e_9 has e_9.c = 2, e_9.s8Right = 1/2.
  //   Reflect the right block across s8Right (norm^2 = 2, reflection R(x) = x - (x.s8) s8)
  //   or simply lift each e_j (j = 8..15):
  //   Let u_j = (e_j, a_j, b_j) for j = 8..15:
  //   Actually, projecting any x in R^16 orthogonal to s8Right and c:
  //   Take the 16 standard basis vectors of Q^16 lifted to Q^16 + Q U via:
  //   For j in 0..7:
  //     j = 0:     f_0 = (e_1, 1, 0)         [dot w = 0, dot w' = 0, norm^2 = 1]
  //     j = 1..7:  f_j = (e_{j+1}, 0, 0)     [dot w = 0, dot w' = 0, norm^2 = 1]
  //   For j = 8..15: start with g_j = e_j in right block; we want g_j' perp s8Right?
  //   NO — s8Right is NOT orthogonal to the right block, w' = s8Right - w HAS a
  //   component along (0, -2, 2)!
  //   Check dot((e_j, a, b), w) = (j===8 ? 2 : 0) + 2b - 2a = 0,
  //   and   dot((e_j, a, b), w') = 1/2 - 0 = 1/2 (NOT 0).
  //   So replace (e_j, a, b) by h_j = (e_j, a, b) - (1/2) w = (e_j - e_1 - e_9, a - 1, b + 1)!
  //   Check h_j . h_k for j, k in 8..15:
  //   Since w^2 = 0 and (e_j, a, b).w = 0, subtracting ANY multiple of w preserves
  //   ALL inner products!!
  //   CHECK THAT!! For j = 8: (e_9, 1, 0) has dot w = 0, dot f_0 = 0 (Wait: (e_1,1,0).(e_9,1,0) = 0 + 0 = 0!!),
  //   norm^2 = 1! And subtracting (1/2) w gives:
  //     f_8 = (e_9, 1, 0) - (1/2) w = (-e_1, 0, 1)!!
  //   CHECK f_8 = (-e_1, 0, 1):
  //     f_8 . f_8 = 1 + 0 = 1!
  //     f_8 . f_0 = (-e_1, 0, 1) . (e_1, 1, 0) = -1 + 1 = 0!!
  //     f_8 . w   = -2 + 2 = 0!!
  //     f_8 . w'  = 0 - 0 = 0!!
  //   AND FOR j = 9..15: (e_j, 0, 0) has dot w = 0, dot w' = 1/2, so
  //     f_j = (e_j, 0, 0) - (1/2) w = (e_j - e_1 - e_9, -1, 1)!
  //   CHECK ALL PAIRWISE DOT PRODUCTS OF f_0..f_15:
  //     - f_j . f_k (j, k >= 9): ((e_j,0,0) - w/2).((e_k,0,0) - w/2) = delta_{jk} - 0 - 0 + 0 = delta_{jk}!!
  //     - f_8 . f_j (j >= 9): ((e_9,1,0) - w/2).((e_j,0,0) - w/2) = 0!!
  //     - f_0 . f_j (j >= 9): (e_1,1,0).((e_j,0,0) - w/2) = 0!!
  //   OH! ALL 16 VECTORS f_0..f_15 ARE EXACTLY ORTHONORMAL AND ORTHOGONAL TO {w, w'}!!
  //   Now check which lattice D16+ basis in {f_0..f_15} lands INSIDE E8+E8+U!
  const f = [];
  // f_0 = (e_1, 1, 0)
  {
    const x2 = new Array(16).fill(0n);
    x2[0] = 2n;
    f.push({ x2, a: 1n, b: 0n });
  }
  // f_1..f_7 = (e_{j+1}, 0, 0)
  for (let j = 1; j <= 7; j += 1) {
    const x2 = new Array(16).fill(0n);
    x2[j] = 2n;
    f.push({ x2, a: 0n, b: 0n });
  }
  // f_8 = (-e_1, 0, 1)
  {
    const x2 = new Array(16).fill(0n);
    x2[0] = -2n;
    f.push({ x2, a: 0n, b: 1n });
  }
  // f_9..f_15 = (e_j - e_1 - e_9, -1, 1)
  for (let j = 9; j <= 15; j += 1) {
    const x2 = new Array(16).fill(0n);
    x2[j] = 2n;
    x2[0] = -2n;
    x2[8] = -2n;
    f.push({ x2, a: -1n, b: 1n });
  }

  // Check D16+ basis expressed in f_0..f_15:
  // Wait: check if (1/2) sum_{j=0}^{15} f_j lands in E8+E8+U!
  // Let's compute both signs of f_8 if needed (replacing f_8 -> -f_8 preserves orthonormality
  // and flips the spinor chirality between D16+ and D16-!).
  const trySpinor = (flipF8) => {
    const basisF = f.map((vec, idx) =>
      idx === 8 && flipF8
        ? { x2: vec.x2.map((v) => -v), a: -vec.a, b: -vec.b }
        : vec,
    );
    const d16Scaled = dnPlusScaledBasis(16);
    const targetBasis = d16Scaled.map((row) => {
      let x2 = new Array(16).fill(0n);
      let a2 = 0n;
      let b2 = 0n;
      for (let j = 0; j < 16; j += 1) {
        if (row[j] === 0n) continue;
        for (let c = 0; c < 16; c += 1) x2[c] += row[j] * basisF[j].x2[c];
        a2 += row[j] * basisF[j].a;
        b2 += row[j] * basisF[j].b;
      }
      if (a2 % 2n !== 0n || b2 % 2n !== 0n || x2.some((v) => v % 2n !== 0n)) {
        return null;
      }
      return { x2: x2.map((v) => v / 2n), a: a2 / 2n, b: b2 / 2n };
    });
    if (targetBasis.some((v) => v === null)) return null;
    // Check that every vector actually lies in E8+E8+U (i.e. integer coordinates in src basis).
    targetBasis.push(w, wPrime);
    // Check all inner products against e8e8uBasis are integers (unimodularity guarantees membership!).
    for (const v of targetBasis) {
      for (const bi of e8e8uBasis) {
        let s4 = 0n;
        for (let c = 0; c < 16; c += 1) s4 += bi.x2[c] * v.x2[c];
        if (s4 % 4n !== 0n) return null;
      }
    }
    const cols = targetBasis.map((v) => coordsInSrc(v));
    const M = matTranspose(cols); // columns are target basis vectors in source basis
    return M;
  };

  const M = trySpinor(false) || trySpinor(true);
  if (!M) {
    throw new Error('Failed to construct explicit E8+E8+U ~= D16++U isometry');
  }
  const Gtgt = blockDiag(gramD16Plus(), gramU());
  const detM = detBigInt(M);
  const transformed = congruenceBig(M, Gsrc);
  return {
    M,
    detM,
    isUnimodular: detM === 1n || detM === -1n,
    congruenceExact: matEqBig(transformed, Gtgt),
  };
}

// ---- 5. Exact Smith-Minkowski-Siegel mass formula for d = 8, 16, 24, 32 ----
// m_{8k} = (|B_{4k}| / (8k)) * prod_{j=1}^{4k-1} (|B_{2j}| / (4j)).
export function evenUnimodularMass(dim) {
  if (dim % 8 !== 0 || dim < 8) throw new Error(`Requires 8 | dim, got ${dim}`);
  const k = dim / 8;
  const B = bernoulli(8 * k);
  let m = ratMul(ratAbs(B[4 * k]), rat(1n, BigInt(8 * k)));
  for (let j = 1; j <= 4 * k - 1; j += 1) {
    m = ratMul(m, ratMul(ratAbs(B[2 * j]), rat(1n, BigInt(4 * j))));
  }
  return m;
}

export function verifyMassFormulaLandscape() {
  const autE8 = 696729600n; // |W(E8)| = 2^14 * 3^5 * 5^2 * 7
  const autE8PlusE8 = 2n * autE8 * autE8; // factor 2 swaps the two E8 summands
  const autD16Plus = (1n << 15n) * factorialBig(16); // |W(D16)| = 2^15 * 16!

  const m8 = evenUnimodularMass(8);
  const m16 = evenUnimodularMass(16);
  const m24 = evenUnimodularMass(24);
  const m32 = evenUnimodularMass(32);

  const d8Exact = ratEq(m8, rat(1n, autE8));
  const d16Sum = ratAdd(rat(1n, autE8PlusE8), rat(1n, autD16Plus));
  const d16Exact = ratEq(m16, d16Sum);
  // Lower bound on number of d = 32 classes: every lattice has |Aut| >= 2 (-id), so # >= ceil(2 * m_32).
  const m32Floor = m32[0] / m32[1];
  const minClasses32 = (2n * m32[0] + m32[1] - 1n) / m32[1];

  return {
    m8,
    m16,
    m24,
    m32,
    d8Exact,
    d16Exact,
    m32Floor,
    minClasses32,
  };
}

// ---- 6. Exhaustive dualizability in Cartesian S_2 and pointed S_{2,*} / Set_* ---

// Cartesian product in S_2 (sierpinski.mjs representation).
function sProd(A, B) {
  const X0 = [];
  const X1 = [];
  const xi = {};
  for (const a of A.X0) {
    for (const b of B.X0) {
      const k = `${a}|${b}`;
      X0.push(k);
      xi[k] = `${A.xi[a]}|${B.xi[b]}`;
    }
  }
  for (const a of A.X1) {
    for (const b of B.X1) X1.push(`${a}|${b}`);
  }
  return sObj(X0, X1, xi);
}

// Check whether object A in S_2 is dualizable for Cartesian product x (unit = *),
// testing candidate duals B from the given pool.
// In ANY Cartesian monoidal category, ev : B x A -> * is unique, so the triangle
// (id_A x ev) o (coev x id_A) : A -> A x B x A -> A sends every element to coev_1(*).
export function checkCartesianDualizableInS2() {
  const family = testFamily();
  const dualizable = [];
  for (const A of family) {
    // Check directly against all B in family: does there exist coev : * -> A x B
    // such that the triangle composite equals id_A?
    let hasDual = false;
    for (const B of family) {
      const AB = sProd(A, B);
      const coevs = sHoms(sTerminal, AB);
      for (const coev of coevs) {
        // coev.f0['*'] = `${a0}|${b0}`, coev.f1['*'] = `${a1}|${b1}`.
        const a0 = coev.f0['*'].split('|')[0];
        const a1 = coev.f1['*'].split('|')[0];
        const idMatches =
          A.X0.every((x) => x === a0) && A.X1.every((y) => y === a1);
        if (idMatches) {
          hasDual = true;
          break;
        }
      }
      if (hasDual) break;
    }
    if (hasDual) dualizable.push(A);
  }
  return {
    objectsChecked: family.length,
    dualizableCount: dualizable.length,
    allDualizableAreTerminal: dualizable.every((X) => sIsomorphic(X, sTerminal)),
  };
}

// Exhaustive smash-product dualizability check in S_{n,*} (n = 1 is Set_*; n = 2 is S_{2,*}).
// Checks whether A in pool admits B in pool, eta : S^0 -> A ^ B, eps : B ^ A -> S^0
// satisfying both triangle identities:
//   (id_A ^ eps) o (eta ^ id_A) = id_A   and   (eps ^ id_B) o (id_B ^ eta) = id_B.
export function checkSmashDualizableInPointedTrees(n, maxSize) {
  const pool = enumeratePointedTreesUpToCap(n, maxSize);
  const zero = zeroPointedTree(n);
  const s0 = constantS0Tree(n);

  const smashIdx = (a, b, sB) => (a === 0 || b === 0 ? 0 : 1 + (a - 1) * (sB - 1) + (b - 1));
  const unsmashIdx = (idx, sB) => {
    if (idx === 0) return [0, 0];
    const k = idx - 1;
    const width = sB - 1;
    return [1 + Math.floor(k / width), 1 + (k % width)];
  };

  const dualizable = [];
  for (const A of pool) {
    let found = false;
    for (const B of pool) {
      const AB = smashFunctor(A, B);
      const BA = smashFunctor(B, A);
      const etas = pointedNaturalMaps(s0, AB, n);
      const epss = pointedNaturalMaps(BA, s0, n);
      for (const eta of etas) {
        for (const eps of epss) {
          // Check triangle 1 on A at every stage m = 1..n:
          // a -> (a0, b0, a) -> (a0, eps(b0, a)) -> a0 if eps(b0, a) === 1 else 0.
          let ok1 = true;
          for (let m = 1; m <= n && ok1; m += 1) {
            const [a0, b0] = unsmashIdx(eta[m][1], B.sizes[m]);
            for (let a = 0; a < A.sizes[m]; a += 1) {
              const ba = smashIdx(b0, a, A.sizes[m]);
              const out = eps[m][ba] === 1 ? a0 : 0;
              if (out !== a) {
                ok1 = false;
                break;
              }
            }
          }
          if (!ok1) continue;
          // Check triangle 2 on B at every stage m = 1..n:
          // b -> (b, a0, b0) -> (eps(b, a0), b0) -> b0 if eps(b, a0) === 1 else 0.
          let ok2 = true;
          for (let m = 1; m <= n && ok2; m += 1) {
            const [a0, b0] = unsmashIdx(eta[m][1], B.sizes[m]);
            for (let b = 0; b < B.sizes[m]; b += 1) {
              const ba = smashIdx(b, a0, A.sizes[m]);
              const out = eps[m][ba] === 1 ? b0 : 0;
              if (out !== b) {
                ok2 = false;
                break;
              }
            }
          }
          if (ok1 && ok2) {
            found = true;
            break;
          }
        }
        if (found) break;
      }
      if (found) break;
    }
    if (found) dualizable.push(A);
  }

  return {
    stages: n,
    maxSize,
    objectsChecked: pool.length,
    dualizableCount: dualizable.length,
    onlyZeroAndS0:
      dualizable.length === 2 &&
      dualizable.some((X) => isomorphicPointed(X, zero)) &&
      dualizable.some((X) => isomorphicPointed(X, s0)),
  };
}
