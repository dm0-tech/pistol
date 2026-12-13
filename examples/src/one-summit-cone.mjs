// Thread P Track 1: One-Summit Cone & Updating Test (OP-11 × OP-12 × OP-23 × PR #21; W-0040)
//
// Exact BigInt rational, symbolic polynomial, and floating-point adversarial
// verifications for notes/one-summit-cone-and-updating.md:
//   1. Theorem 1 (Spinor-square lightcones, parity refinement of PR #21, and
//      Hurwitz cutoff vs. sedenions S_16 and split octonions O_s).
//   2. Theorem 2(a)–(b) (Jordan–Lüders filters as orthochronous Lorentz boosts
//      on JSpin_{n+1} vs. square gbit C_□; simultaneous SO_0(n+1,1) × Spin_0(n+1,1)
//      action inside h_3(K)^+ via left alternativity & Middle Moufang, plus exact
//      Freudenthal cubic covariance det(P(a)X) = det(a)^2 det(X)).
//   3. Theorem 3 (Freudenthal pure-state equation X^# = 0 is Baez–Huerta's
//      d = 3, 4, 6, 10 supersymmetry triple & 3-psi's rule, vs. S_16 and O_s).
//   4. Theorem 4 (Direct OP-23 bridge: G_2-equivariant symbolic proof over
//      Q[u0,u1,v0,v1,v2,w0,w1,w2,w3,w4] that diag(G_8(X(u), Y(v,w), Z(u,v,w)))
//      = (-1/2 |[u,v,w]|^2, Re(u)|[u,v,w]|^2, (1/2 - Re(u))|[u,v,w]|^2),
//      all 35 coordinate 3-planes 7/28 split, exact Pythagorean Harvey–Lawson
//      tilt -2(1 - phi^2), and split h_3(O_s) false control).

import { FANO } from './octonions.mjs';
import { Q, h3JordanMul, h3QuadRep } from './post-lob.mjs';

// ---------------------------------------------------------------------------
// Exact BigInt rational arithmetic
// ---------------------------------------------------------------------------

const Q0 = Q(0);
const Q1 = Q(1);
const Q2 = Q(2);
const QHALF = Q(1, 2);

const qAdd = ([a, b], [c, d]) => Q(a * d + c * b, b * d);
const qSub = ([a, b], [c, d]) => Q(a * d - c * b, b * d);
const qMul = ([a, b], [c, d]) => Q(a * c, b * d);
const qNeg = ([a, b]) => [-a, b];
const qEq = ([a, b], [c, d]) => a === c && b === d;
const qIsZero = ([a]) => a === 0n;
const qGtZero = ([a]) => a > 0n;
const qGeZero = ([a]) => a >= 0n;

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s;
  };
}

// ---------------------------------------------------------------------------
// Exact octonion table (matches examples/src/octonions.mjs & post-lob.mjs)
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
const octBasisQ = i => { const r = octZeroQ(); r[i] = Q1; return r; };
const octAddQ = (x, y) => x.map((v, i) => qAdd(v, y[i]));
const octSubQ = (x, y) => x.map((v, i) => qSub(v, y[i]));
const octScaleQ = (c, x) => x.map(v => qMul(c, v));
const octConjQ = x => x.map((v, i) => (i === 0 ? v : qNeg(v)));
const octEqQ = (x, y) => x.every((v, i) => qEq(v, y[i]));
const octIsZeroQ = x => x.every(qIsZero);
const octDotQ = (x, y) => x.reduce((s, v, i) => qAdd(s, qMul(v, y[i])), Q0);
const octNorm2Q = x => octDotQ(x, x);

function octMulQ(x, y) {
  const r = octZeroQ();
  for (let i = 0; i < 8; i++) {
    if (qIsZero(x[i])) continue;
    for (let j = 0; j < 8; j++) {
      if (qIsZero(y[j])) continue;
      const [s, k] = OCT_TABLE[i][j];
      r[k] = qAdd(r[k], qMul([BigInt(s), 1n], qMul(x[i], y[j])));
    }
  }
  return r;
}

const octAssocQ = (x, y, z) => octSubQ(octMulQ(octMulQ(x, y), z), octMulQ(x, octMulQ(y, z)));

function randOctQ(next, dim, bound = 2) {
  const r = octZeroQ();
  for (let i = 0; i < dim; i++) {
    r[i] = Q((next() % (2 * bound + 1)) - bound);
  }
  return r;
}

// Floating-point octonions for boost/eigenvalue tests
const octZeroF = () => new Array(8).fill(0);
const octAddF = (x, y) => x.map((v, i) => v + y[i]);
const octSubF = (x, y) => x.map((v, i) => v - y[i]);
const octScaleF = (c, x) => x.map(v => c * v);
const octConjF = x => x.map((v, i) => (i === 0 ? v : -v));
const octDotF = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);
function octMulF(x, y) {
  const r = octZeroF();
  for (let i = 0; i < 8; i++) {
    if (x[i] === 0) continue;
    for (let j = 0; j < 8; j++) {
      if (y[j] === 0) continue;
      const [s, k] = OCT_TABLE[i][j];
      r[k] += s * x[i] * y[j];
    }
  }
  return r;
}

// ---------------------------------------------------------------------------
// Sedenions S_16 over exact BigInt Q (Cayley-Dickson doubling of O)
//   (a, b)(c, d) = (a c - d* b, d a + b c*), conj(a, b) = (a*, -b)
// ---------------------------------------------------------------------------

const sedZeroQ = () => Array.from({ length: 16 }, () => Q0);
const sedBasisQ = i => { const r = sedZeroQ(); r[i] = Q1; return r; };
const sedAddQ = (x, y) => x.map((v, i) => qAdd(v, y[i]));
const sedSubQ = (x, y) => x.map((v, i) => qSub(v, y[i]));
const sedConjQ = x => [...octConjQ(x.slice(0, 8)), ...x.slice(8, 16).map(qNeg)];
const sedNorm2Q = x => x.reduce((s, v) => qAdd(s, qMul(v, v)), Q0);
function sedMulQ(x, y) {
  const a = x.slice(0, 8), b = x.slice(8, 16);
  const c = y.slice(0, 8), d = y.slice(8, 16);
  const lo = octSubQ(octMulQ(a, c), octMulQ(octConjQ(d), b));
  const hi = octAddQ(octMulQ(d, a), octMulQ(b, octConjQ(c)));
  return [...lo, ...hi];
}
const sedAssocQ = (x, y, z) => sedSubQ(sedMulQ(sedMulQ(x, y), z), sedMulQ(x, sedMulQ(y, z)));

// ---------------------------------------------------------------------------
// Split octonions O_s over exact BigInt Q (Cayley-Dickson of H with +1)
//   (a, b)(c, d) = (a c + d* b, d a + b c*), conj(a, b) = (a*, -b)
//   N_Os(a, b) = |a|^2 - |b|^2 (signature (4, 4))
// ---------------------------------------------------------------------------

const q4MulQ = (a, b) => octMulQ([...a, Q0, Q0, Q0, Q0], [...b, Q0, Q0, Q0, Q0]).slice(0, 4);
const q4ConjQ = a => [a[0], qNeg(a[1]), qNeg(a[2]), qNeg(a[3])];
const q4AddQ = (a, b) => a.map((v, i) => qAdd(v, b[i]));

const osConjQ = x => [...q4ConjQ(x.slice(0, 4)), ...x.slice(4, 8).map(qNeg)];
function osMulQ(x, y) {
  const a = x.slice(0, 4), b = x.slice(4, 8);
  const c = y.slice(0, 4), d = y.slice(4, 8);
  return [...q4AddQ(q4MulQ(a, c), q4MulQ(q4ConjQ(d), b)), ...q4AddQ(q4MulQ(d, a), q4MulQ(b, q4ConjQ(c)))];
}
function osBilinQ(x, y) {
  let s = Q0;
  for (let i = 0; i < 4; i++) s = qAdd(s, qMul(x[i], y[i]));
  for (let i = 4; i < 8; i++) s = qSub(s, qMul(x[i], y[i]));
  return s;
}
const osNormQ = x => osBilinQ(x, x);

// ---------------------------------------------------------------------------
// h_2(K) and h_3(K) helpers over exact BigInt Q
//   In h_3(K), X = { a: [a1, a2, a3], x: [x1, x2, x3] } represents:
//       [[ a1,   x3,  x2* ],
//        [ x3*,  a2,  x1  ],
//        [ x2,   x1*, a3  ]]
//   so V_1 = h_2(K) has A = [[a1, x3], [x3*, a2]],
//      V_{1/2} = K^2 has psi = [u, v]^T = [x2*, x1]^T (so x2 = u*, x1 = v),
//      V_0 = R has gamma = a3.
// ---------------------------------------------------------------------------

const h2DetQ = ({ a1, a2, x }) => qSub(qMul(a1, a2), octNorm2Q(x));
const h2TrQ = ({ a1, a2 }) => qAdd(a1, a2);
const h2TildeQ = ({ a1, a2, x }) => ({ a1: a2, a2: a1, x: octScaleQ(Q(-1), x) });
const h2EqQ = (A, B) => qEq(A.a1, B.a1) && qEq(A.a2, B.a2) && octEqQ(A.x, B.x);

const spinorSquareQ = (u, v) => ({
  a1: octNorm2Q(u),
  a2: octNorm2Q(v),
  x: octMulQ(u, octConjQ(v)),
});

function h2ActSpinorQ(A, [u, v]) {
  return [
    octAddQ(octScaleQ(A.a1, u), octMulQ(A.x, v)),
    octAddQ(octMulQ(octConjQ(A.x), u), octScaleQ(A.a2, v)),
  ];
}

function h3FromPeirceQ(A, [u, v], gamma) {
  return {
    a: [A.a1, A.a2, gamma],
    x: [v, octConjQ(u), A.x],
  };
}

function h3ToPeirceQ(X) {
  return {
    A: { a1: X.a[0], a2: X.a[1], x: X.x[2] },
    psi: [octConjQ(X.x[1]), X.x[0]],
    gamma: X.a[2],
  };
}

const h3AddQ = (X, Y) => ({
  a: X.a.map((v, i) => qAdd(v, Y.a[i])),
  x: X.x.map((v, i) => octAddQ(v, Y.x[i])),
});
const h3SubQ = (X, Y) => ({
  a: X.a.map((v, i) => qSub(v, Y.a[i])),
  x: X.x.map((v, i) => octSubQ(v, Y.x[i])),
});
const h3ScaleQ = (c, X) => ({
  a: X.a.map(v => qMul(c, v)),
  x: X.x.map(v => octScaleQ(c, v)),
});
const h3EqQ = (X, Y) =>
  X.a.every((v, i) => qEq(v, Y.a[i])) &&
  X.x.every((v, i) => octEqQ(v, Y.x[i]));
const h3IsZeroQ = X =>
  X.a.every(qIsZero) && X.x.every(octIsZeroQ);

const h3IdentityQ = () => ({
  a: [Q1, Q1, Q1],
  x: [octZeroQ(), octZeroQ(), octZeroQ()],
});
const h3TraceQ = X => qAdd(qAdd(X.a[0], X.a[1]), X.a[2]);

function h3SharpQ(X) {
  const X2 = h3JordanMul(X, X);
  const tr = h3TraceQ(X);
  const trX2 = h3TraceQ(X2);
  const s2 = qMul(QHALF, qSub(qMul(tr, tr), trX2));
  return h3AddQ(h3SubQ(X2, h3ScaleQ(tr, X)), h3ScaleQ(s2, h3IdentityQ()));
}

function freudenthalDetQ(X) {
  const [a1, a2, a3] = X.a;
  const [x1, x2, x3] = X.x;
  const n1 = octNorm2Q(x1), n2 = octNorm2Q(x2), n3 = octNorm2Q(x3);
  const re123 = octMulQ(octMulQ(x1, x2), x3)[0];
  return qAdd(
    qSub(qSub(qSub(qMul(qMul(a1, a2), a3), qMul(a1, n1)), qMul(a2, n2)), qMul(a3, n3)),
    qMul(Q2, re123),
  );
}

// Split h_3(O_s) Jordan multiplication and sharp
function h3SplitMulQ(A, B) {
  const [a1, a2, a3] = A.a, [x1, x2, x3] = A.x;
  const [b1, b2, b3] = B.a, [y1, y2, y3] = B.x;
  const d1 = osBilinQ(x1, y1), d2 = osBilinQ(x2, y2), d3 = osBilinQ(x3, y3);
  const c1 = qAdd(qAdd(qMul(a1, b1), d3), d2);
  const c2 = qAdd(qAdd(qMul(a2, b2), d3), d1);
  const c3 = qAdd(qAdd(qMul(a3, b3), d2), d1);
  const z1 = octAddQ(
    octAddQ(octScaleQ(qMul(QHALF, qAdd(a2, a3)), y1), octScaleQ(qMul(QHALF, qAdd(b2, b3)), x1)),
    octScaleQ(QHALF, octAddQ(osConjQ(osMulQ(x2, y3)), osConjQ(osMulQ(y2, x3)))),
  );
  const z2 = octAddQ(
    octAddQ(octScaleQ(qMul(QHALF, qAdd(a3, a1)), y2), octScaleQ(qMul(QHALF, qAdd(b3, b1)), x2)),
    octScaleQ(QHALF, octAddQ(osConjQ(osMulQ(x3, y1)), osConjQ(osMulQ(y3, x1)))),
  );
  const z3 = octAddQ(
    octAddQ(octScaleQ(qMul(QHALF, qAdd(a1, a2)), y3), octScaleQ(qMul(QHALF, qAdd(b1, b2)), x3)),
    octScaleQ(QHALF, octAddQ(osConjQ(osMulQ(x1, y2)), osConjQ(osMulQ(y1, x2)))),
  );
  return { a: [c1, c2, c3], x: [z1, z2, z3] };
}

function h3SplitSharpQ(X) {
  const X2 = h3SplitMulQ(X, X);
  const tr = h3TraceQ(X);
  const trX2 = h3TraceQ(X2);
  const s2 = qMul(QHALF, qSub(qMul(tr, tr), trX2));
  return h3AddQ(h3SubQ(X2, h3ScaleQ(tr, X)), h3ScaleQ(s2, h3IdentityQ()));
}

// Glennie's degree-8 special Jordan identity G_8(x, y, z)
function jordanTripleWith(mul, x, y, z) {
  return h3ScaleQ(
    Q2,
    h3SubQ(h3AddQ(mul(x, mul(y, z)), mul(mul(x, y), z)), mul(mul(x, z), y)),
  );
}
function quadRepWith(mul, x, y) {
  return h3SubQ(h3ScaleQ(Q2, mul(x, mul(x, y))), mul(mul(x, x), y));
}
function glennieH8With(mul, x, y, z) {
  const xy = mul(x, y);
  return h3SubQ(
    jordanTripleWith(mul, quadRepWith(mul, x, quadRepWith(mul, y, z)), z, xy),
    quadRepWith(mul, x, quadRepWith(mul, y, quadRepWith(mul, z, xy))),
  );
}
function glennieG8Q(x, y, z, sign = -1) {
  const a = glennieH8With(h3JordanMul, x, y, z);
  const b = glennieH8With(h3JordanMul, y, x, z);
  return sign === -1 ? h3SubQ(a, b) : h3AddQ(a, b);
}
function glennieG8SplitQ(x, y, z) {
  return h3SubQ(glennieH8With(h3SplitMulQ, x, y, z), glennieH8With(h3SplitMulQ, y, x, z));
}

// ---------------------------------------------------------------------------
// Check 1: Theorem 1 — Spinor-square lightcones, parity refinement, Hurwitz
// ---------------------------------------------------------------------------

export function checkSpinorSquareLightconeAndFalseControls() {
  const next = makeRng(20261213);
  const dims = [1, 2, 4, 8];
  let allNullAndCausal = true;
  let allSumsInCone = true;
  let allInteriorDecompose = true;

  for (const dim of dims) {
    for (let t = 0; t < 50; t++) {
      const u1 = randOctQ(next, dim, 3);
      const v1 = randOctQ(next, dim, 3);
      const Q1mat = spinorSquareQ(u1, v1);
      const nonzero1 = !octIsZeroQ(u1) || !octIsZeroQ(v1);
      if (!qIsZero(h2DetQ(Q1mat))) allNullAndCausal = false;
      if (nonzero1 && !qGtZero(h2TrQ(Q1mat))) allNullAndCausal = false;

      const u2 = randOctQ(next, dim, 3);
      const v2 = randOctQ(next, dim, 3);
      const Q2mat = spinorSquareQ(u2, v2);
      const sum = {
        a1: qAdd(Q1mat.a1, Q2mat.a1),
        a2: qAdd(Q1mat.a2, Q2mat.a2),
        x: octAddQ(Q1mat.x, Q2mat.x),
      };
      if (!qGeZero(h2DetQ(sum)) || !qGeZero(h2TrQ(sum))) allSumsInCone = false;
    }

    // Verify spectral 2-square decomposition of interior elements of h_2(K)^+
    // For A = [[a1, x], [x*, a2]] with a1 > 0 and det(A) = a1*a2 - |x|^2 > 0:
    //   A = (1/a1) [a1, x*]^T [a1, x] + (det(A)/a1) [0, 1]^T [0, 1]
    // Wait: using Cholesky-like exact rational factorization over K!
    // Check: s1 = [a1, x*]^T gives s1 s1^dag = [[a1^2, a1 x], [a1 x*, |x|^2]],
    // so (1/a1) s1 s1^dag + (det(A)/a1) e2 = [[a1, x], [x*, |x|^2/a1 + (a1 a2 - |x|^2)/a1]] = A!
    // That holds EXACTLY over Q without even taking square roots (up to positive scalar factors a1, det(A)/a1 > 0)!
    for (let t = 0; t < 20; t++) {
      const x = randOctQ(next, dim, 2);
      const a1 = Q(1 + (next() % 5));
      const nx = octNorm2Q(x);
      // Pick a2 so a1 * a2 > |x|^2
      const a2 = qAdd(Q(1 + (next() % 4)), Q(nx[0] + 1n, a1[0]));
      const A = { a1, a2, x };
      const detA = h2DetQ(A);
      if (!qGtZero(detA)) { allInteriorDecompose = false; break; }
      // s1 = (a1, x*), s2 = (0, 1):
      const c1 = Q(a1[1], a1[0]); // 1/a1 > 0
      const c2 = qMul(detA, c1);  // det(A)/a1 > 0
      const sq1 = spinorSquareQ([a1, ...octZeroQ().slice(1)], octConjQ(x));
      const sq2 = spinorSquareQ(octZeroQ(), octBasisQ(0));
      const recon = {
        a1: qAdd(qMul(c1, sq1.a1), qMul(c2, sq2.a1)),
        a2: qAdd(qMul(c1, sq1.a2), qMul(c2, sq2.a2)),
        x: octAddQ(octScaleQ(c1, sq1.x), octScaleQ(c2, sq2.x)),
      };
      if (!qGtZero(c1) || !qGtZero(c2) || !h2EqQ(recon, A)) allInteriorDecompose = false;
    }

    // Boundary a1 = 0 check: A = diag(0, a2) = a2 * Q((0, 1)) lies on the null sheet,
    // while a1 = 0 with x != 0 has det(A) = -|x|^2 < 0 (outside the causal cone).
    const a2Bnd = Q(3);
    const bndA = { a1: Q0, a2: a2Bnd, x: octZeroQ() };
    const sqBnd = spinorSquareQ(octZeroQ(), octBasisQ(0));
    const reconBnd = { a1: qMul(a2Bnd, sqBnd.a1), a2: qMul(a2Bnd, sqBnd.a2), x: octScaleQ(a2Bnd, sqBnd.x) };
    const badBnd = { a1: Q0, a2: a2Bnd, x: octBasisQ(dim > 1 ? dim - 1 : 0) };
    if (!qIsZero(h2DetQ(bndA)) || !h2EqQ(reconBnd, bndA) || !qGtZero(qNeg(h2DetQ(badBnd)))) {
      allInteriorDecompose = false;
    }
  }

  // Parity refinement of PR #21 sign control:
  // On V = h_2(K) = R^{n+1, 1} of dimension d = n + 2 ∈ {3, 4, 6, 10},
  // compute det(-I_d) directly as the product of the d diagonal entries (-1).
  //   d = 3 (R): det(-id_V) = -1 (improper), so proper time-reversal in SO(2,1)\SO_0(2,1)
  //     needs a spatial reflection (e.g. R = diag(1, -1), β(A) = -R A R^T, det = +1).
  //   d = 4, 6, 10 (C, H, O): det(-id_V) = +1, so -id_V ALREADY lies in SO(n+1, 1)\SO_0(n+1, 1)!
  const parityControl = dims.map(n => {
    const d = n + 2;
    let detNegId = 1;
    for (let i = 0; i < d; i++) detNegId *= -1;
    // Check det(-A) = det(A) and tr(-A) = -tr(A) on a sample future timelike A
    const A = { a1: Q(3), a2: Q(2), x: octBasisQ(0) }; // det = 5 > 0, tr = 5 > 0
    const negA = { a1: qNeg(A.a1), a2: qNeg(A.a2), x: octScaleQ(Q(-1), A.x) };
    return {
      n,
      d,
      detNegId,
      preservesMinkowskiDet: qEq(h2DetQ(negA), h2DetQ(A)),
      flipsFutureToPast: qGtZero(h2TrQ(A)) && qGtZero(qNeg(h2TrQ(negA))),
      needsSpatialReflectionForProperSO: detNegId === -1,
    };
  });
  const parityOk =
    parityControl[0].d === 3 && parityControl[0].detNegId === -1 && parityControl[0].needsSpatialReflectionForProperSO &&
    parityControl.slice(1).every(p => p.detNegId === 1 && !p.needsSpatialReflectionForProperSO) &&
    parityControl.every(p => p.preservesMinkowskiDet && p.flipsFutureToPast);

  // False control 1: Sedenions S_16 zero-divisor breaks nullness!
  // u = e_1 + e_10, v = -e_4 + e_15 => v* = e_4 - e_15, u v* = 0, N(u) = N(v) = 2 => det(Q(s)) = 4 > 0 (strictly timelike)
  const uSed = sedAddQ(sedBasisQ(1), sedBasisQ(10));
  const vSed = sedSubQ(sedBasisQ(15), sedBasisQ(4));
  const uvBarSed = sedMulQ(uSed, sedConjQ(vSed));
  const detSed = qSub(qMul(sedNorm2Q(uSed), sedNorm2Q(vSed)), sedNorm2Q(uvBarSed));
  const sedenionBreaksNull =
    uvBarSed.every(qIsZero) &&
    qEq(sedNorm2Q(uSed), Q(2)) &&
    qEq(sedNorm2Q(vSed), Q(2)) &&
    qEq(detSed, Q(4));

  // False control 2: Split octonions O_s preserve det(Q(s)) = 0 identically,
  // yet fail cone positivity: negative trace, zero-trace nonzero null, signature (5, 5).
  const uOs = [1, 2, -1, 0, 1, -2, 0, 1].map(x => Q(x));
  const vOs = [0, 1, 1, -1, 2, 0, 1, -1].map(x => Q(x));
  const detOs = qSub(qMul(osNormQ(uOs), osNormQ(vOs)), osNormQ(osMulQ(uOs, osConjQ(vOs))));
  const trOs = qAdd(osNormQ(uOs), osNormQ(vOs));
  const uIso = octAddQ(octBasisQ(0), octBasisQ(4)); // N(uIso) = 1 - 1 = 0
  const detIso = qSub(qMul(osNormQ(uIso), osNormQ(uIso)), osNormQ(osMulQ(uIso, osConjQ(uIso))));
  const trIso = qAdd(osNormQ(uIso), osNormQ(uIso));
  const offDiagIso = osMulQ(uIso, osConjQ(uIso));
  const vIso2 = octSubQ(octBasisQ(1), octBasisQ(5));
  const offDiagIso2 = osMulQ(uIso, osConjQ(vIso2));
  const detIso2 = qSub(qMul(osNormQ(uIso), osNormQ(vIso2)), osNormQ(offDiagIso2));
  const trIso2 = qAdd(osNormQ(uIso), osNormQ(vIso2));
  // Compute signature of det(A) = a1*a2 - N_{O_s}(x) directly on the 10-element basis of h_2(O_s)
  // and verify pairwise orthogonality (det(E_p + E_q) = det(E_p) + det(E_q)) over exact Q!
  const h2OsDetQ = A => qSub(qMul(A.a1, A.a2), osNormQ(A.x));
  const h2OsBasis = [
    { a1: Q1, a2: Q1, x: octZeroQ() },         // e_t = I
    { a1: Q1, a2: Q(-1), x: octZeroQ() },      // e_z = diag(1, -1)
    ...Array.from({ length: 8 }, (_, j) => ({ a1: Q0, a2: Q0, x: octBasisQ(j) })),
  ];
  const splitBasisDets = h2OsBasis.map(h2OsDetQ);
  let splitBasisOrthogonal = true;
  for (let p = 0; p < 10; p++) {
    for (let q = p + 1; q < 10; q++) {
      const sumPQ = {
        a1: qAdd(h2OsBasis[p].a1, h2OsBasis[q].a1),
        a2: qAdd(h2OsBasis[p].a2, h2OsBasis[q].a2),
        x: octAddQ(h2OsBasis[p].x, h2OsBasis[q].x),
      };
      if (!qEq(h2OsDetQ(sumPQ), qAdd(splitBasisDets[p], splitBasisDets[q]))) {
        splitBasisOrthogonal = false;
      }
    }
  }
  const splitSigPos = splitBasisDets.filter(d => qGtZero(d)).length;
  const splitSigNeg = splitBasisDets.filter(d => qGtZero(qNeg(d))).length;
  const splitOctControl =
    qIsZero(detOs) && qEq(trOs, Q(-3)) &&
    qIsZero(detIso) && qIsZero(trIso) && octIsZeroQ(offDiagIso) &&
    qIsZero(detIso2) && qIsZero(trIso2) && !octIsZeroQ(offDiagIso2) &&
    splitBasisOrthogonal && splitSigPos === 5 && splitSigNeg === 5;

  return {
    ok: allNullAndCausal && allSumsInCone && allInteriorDecompose && parityOk && sedenionBreaksNull && splitOctControl,
    allNullAndCausal,
    allSumsInCone,
    allInteriorDecompose,
    parityOk,
    sedenionBreaksNull,
    splitOctControl,
  };
}

// ---------------------------------------------------------------------------
// Check 2: Theorem 2 — Jordan–Lüders boosts on JSpin_{n+1} vs. square gbit C_□
//          & simultaneous SO_0(n+1, 1) × Spin_0(n+1, 1) lift in h_3(K)^+
// ---------------------------------------------------------------------------

function jSpinMul(a, b) {
  // JSpin_m = R ⊕ R^m with (t1, v1) ∘ (t2, v2) = (t1 t2 + v1·v2, t1 v2 + t2 v1)
  let dot = 0;
  for (let i = 0; i < a.v.length; i++) dot += a.v[i] * b.v[i];
  return {
    t: a.t * b.t + dot,
    v: a.v.map((vi, i) => a.t * b.v[i] + b.t * vi),
  };
}

function jSpinQuadRep(a, x) {
  // P(a)(x) = 2 a ∘ (a ∘ x) - a^2 ∘ x
  const ax = jSpinMul(a, x);
  const aax = jSpinMul(a, ax);
  const a2x = jSpinMul(jSpinMul(a, a), x);
  return {
    t: 2 * aax.t - a2x.t,
    v: aax.v.map((vi, i) => 2 * vi - a2x.v[i]),
  };
}

function lorentzBoost(eta, nHat, x) {
  const ch = Math.cosh(eta), sh = Math.sinh(eta);
  let xPar = 0;
  for (let i = 0; i < nHat.length; i++) xPar += x.v[i] * nHat[i];
  return {
    t: ch * x.t + sh * xPar,
    v: x.v.map((vi, i) => vi + (sh * x.t + (ch - 1) * xPar) * nHat[i]),
  };
}

function rankOverQ(rows) {
  // Exact BigInt Gaussian elimination rank of an m × k matrix of rationals
  const M = rows.map(r => r.map(v => Q(v)));
  const m = M.length, k = M[0].length;
  let r = 0;
  for (let c = 0; c < k && r < m; c++) {
    let piv = -1;
    for (let i = r; i < m; i++) if (!qIsZero(M[i][c])) { piv = i; break; }
    if (piv === -1) continue;
    [M[r], M[piv]] = [M[piv], M[r]];
    const invPiv = [M[r][c][1], M[r][c][0]];
    for (let j = c; j < k; j++) M[r][j] = qMul(M[r][j], invPiv);
    for (let i = 0; i < m; i++) {
      if (i === r || qIsZero(M[i][c])) continue;
      const f = M[i][c];
      for (let j = c; j < k; j++) M[i][j] = qSub(M[i][j], qMul(f, M[r][j]));
    }
    r++;
  }
  return r;
}

export function checkJordanLudersBoostsAndSpinLift() {
  const next = makeRng(20261214);
  const randUnit = () => ((next() / 0x100000000) * 2 - 1);

  // Part (a): Jordan–Lüders P(e^{1/2}) = sqrt(det e) Λ_boost(η, n̂) across ALL JSpin_{n+1},
  // explicitly including NON-DIVISION n = 3, 5, 6, 7 alongside n = 1, 2, 4, 8!
  let jSpinBoostOk = true;
  let mutatedRapidityRejected = false;
  const testedN = [1, 2, 3, 4, 5, 6, 7, 8]; // m = n + 1 spatial dims => d = n + 2
  for (const n of testedN) {
    const m = n + 1;
    // Scalar boundary r = 0 (lam1 = lam2 = 2.5, eta = 0 => P(e^{1/2}) = lam I)
    const lamSc = 2.5;
    const eSqrtSc = { t: Math.sqrt(lamSc), v: new Array(m).fill(0) };
    const xSc = { t: 1.3, v: Array.from({ length: m }, (_, i) => (i + 1) * 0.25) };
    const pSc = jSpinQuadRep(eSqrtSc, xSc);
    const errSc = Math.max(Math.abs(pSc.t - lamSc * xSc.t), ...pSc.v.map((vi, i) => Math.abs(vi - lamSc * xSc.v[i])));
    if (errSc > 1e-11) jSpinBoostOk = false;

    for (let trial = 0; trial < 20; trial++) {
      const lam1 = 1.2 + (next() % 500) / 100;
      const lam2 = 0.2 + (next() % 90) / 100; // lam1 > lam2 > 0
      const raw = Array.from({ length: m }, randUnit);
      const norm = Math.hypot(...raw) || 1;
      const nHat = raw.map(v => v / norm);
      const e = { t: 0.5 * (lam1 + lam2), v: nHat.map(ni => 0.5 * (lam1 - lam2) * ni) };
      const eSqrt = {
        t: 0.5 * (Math.sqrt(lam1) + Math.sqrt(lam2)),
        v: nHat.map(ni => 0.5 * (Math.sqrt(lam1) - Math.sqrt(lam2)) * ni),
      };
      const detE = lam1 * lam2;
      const eta = 0.5 * Math.log(lam1 / lam2);

      // Test on random vector x ∈ JSpin_m
      const x = { t: 1.5 + randUnit(), v: Array.from({ length: m }, randUnit) };
      const lhs = jSpinQuadRep(eSqrt, x);
      const boostX = lorentzBoost(eta, nHat, x);
      const rhs = { t: Math.sqrt(detE) * boostX.t, v: boostX.v.map(vi => Math.sqrt(detE) * vi) };
      const err = Math.max(Math.abs(lhs.t - rhs.t), ...lhs.v.map((vi, i) => Math.abs(vi - rhs.v[i])));
      if (err > 1e-11) jSpinBoostOk = false;

      // Also check P(e^{1/2})(I) = e
      const pI = jSpinQuadRep(eSqrt, { t: 1, v: new Array(m).fill(0) });
      const errI = Math.max(Math.abs(pI.t - e.t), ...pI.v.map((vi, i) => Math.abs(vi - e.v[i])));
      if (errI > 1e-11) jSpinBoostOk = false;

      // Known-bad mutation: wrong rapidity 2*eta = ln(lam1/lam2) must fail!
      if (n === 8 && trial === 0) {
        const badBoost = lorentzBoost(2 * eta, nHat, x);
        const badErr = Math.abs(lhs.t - Math.sqrt(detE) * badBoost.t);
        mutatedRapidityRejected = badErr > 1e-3;
      }
    }
  }

  // False control: Square gbit cone C_□ = { (t, x, y) : t >= max(|x|, |y|) }
  // Extreme rays are r_1=(1,1,1), r_2=(1,1,-1), r_3=(1,-1,1), r_4=(1,-1,-1).
  // Any connected 1-parameter subgroup exp(s L) ∈ Aut(C_□)_0 must fix each extreme ray
  // as a 1D line, i.e., L r_k = c_k r_k for k = 1..4 (each r_k is an eigenvector of L!).
  // Solve the exact homogeneous linear system L r_k - c_k r_k = 0 over Q in 9+4 = 13 unknowns
  // (9 entries of 3×3 matrix L, 4 eigenvalues c_1..c_4): nullity must be EXACTLY 1 (L = c I)!
  const rays = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1]];
  const eqRows = [];
  for (let k = 0; k < 4; k++) {
    const r = rays[k];
    for (let i = 0; i < 3; i++) {
      const row = new Array(13).fill(0);
      // (L r)_i = L_{i0} r_0 + L_{i1} r_1 + L_{i2} r_2
      for (let j = 0; j < 3; j++) row[3 * i + j] = r[j];
      // - c_k r_i
      row[9 + k] = -r[i];
      eqRows.push(row);
    }
  }
  const rankSq = rankOverQ(eqRows);
  const dimAutSquareCone = 13 - rankSq; // must be 1 (dilations only, zero continuous boosts!)
  const squareConeHasNoBoosts = dimAutSquareCone === 1;

  // Part (b): Exact rational simultaneous SO_0(n+1, 1) × Spin_0(n+1, 1) lift in h_3(K)^+
  // + exact Middle Moufang intertwining P(A)(psi psi^dag) = (A psi)(A psi)^dag
  // + exact Freudenthal cubic covariance det(P(a)X) = det(a)^2 det(X)
  let exactSpinLiftAndMoufangOk = true;
  let middleMoufangDirectOk = true;
  let freudenthalCovOk = true;

  for (const dim of [1, 2, 4, 8]) {
    for (let t = 0; t < 15; t++) {
      const A = {
        a1: Q((next() % 5) - 2),
        a2: Q((next() % 5) - 2),
        x: randOctQ(next, dim, 2),
      };
      const lam = Q(1 + (next() % 3));
      const u = randOctQ(next, dim, 2);
      const v = randOctQ(next, dim, 2);
      const aTilde = h3FromPeirceQ(A, [octZeroQ(), octZeroQ()], lam);

      // 1. Action on V_{1/2}: P(aTilde)(0, psi, 0) = (0, lam * (A psi), 0)
      const Xspin = h3FromPeirceQ({ a1: Q0, a2: Q0, x: octZeroQ() }, [u, v], Q0);
      const Yspin = h3ToPeirceQ(h3QuadRep(aTilde, Xspin));
      const [Au, Av] = h2ActSpinorQ(A, [u, v]);
      if (
        !qIsZero(Yspin.A.a1) || !qIsZero(Yspin.A.a2) || !octIsZeroQ(Yspin.A.x) ||
        !qIsZero(Yspin.gamma) ||
        !octEqQ(Yspin.psi[0], octScaleQ(lam, Au)) ||
        !octEqQ(Yspin.psi[1], octScaleQ(lam, Av))
      ) {
        exactSpinLiftAndMoufangOk = false;
      }

      // 2. Intertwining on V_1: P(A)(psi psi^dag) = (A psi)(A psi)^dag
      const Qpsi = spinorSquareQ(u, v);
      const Xq = h3FromPeirceQ(Qpsi, [octZeroQ(), octZeroQ()], Q0);
      const Yq = h3ToPeirceQ(h3QuadRep(aTilde, Xq));
      const QApsi = spinorSquareQ(Au, Av);
      if (!h2EqQ(Yq.A, QApsi) || !octIsZeroQ(Yq.psi[0]) || !octIsZeroQ(Yq.psi[1]) || !qIsZero(Yq.gamma)) {
        exactSpinLiftAndMoufangOk = false;
      }

      // 3. Direct Middle Moufang check (x v)(u* x) = x (v u*) x in O
      if (dim === 8) {
        const lhsM = octMulQ(octMulQ(A.x, v), octMulQ(octConjQ(u), A.x));
        const rhsM = octMulQ(octMulQ(A.x, octMulQ(v, octConjQ(u))), A.x);
        const rhsM2 = octMulQ(A.x, octMulQ(octMulQ(v, octConjQ(u)), A.x));
        if (!octEqQ(lhsM, rhsM) || !octEqQ(lhsM, rhsM2)) middleMoufangDirectOk = false;
      }
    }
  }

  // Sedenion mutation check: Middle Moufang (x v)(u* x) = (x (v u*)) x FAILS in S_16!
  const xS = sedAddQ(sedBasisQ(1), sedBasisQ(9));
  const vS = sedAddQ(sedBasisQ(2), sedBasisQ(11));
  const uS = sedAddQ(sedBasisQ(4), sedBasisQ(13));
  const lhsSedM = sedMulQ(sedMulQ(xS, vS), sedMulQ(sedConjQ(uS), xS));
  const rhsSedM = sedMulQ(sedMulQ(xS, sedMulQ(vS, sedConjQ(uS))), xS);
  const sedenionBreaksMiddleMoufang = !lhsSedM.every((val, i) => qEq(val, rhsSedM[i]));

  // Exact Freudenthal cubic covariance det(P(a) X) = det(a)^2 det(X) in 27-dim h_3(O) over Q
  for (let t = 0; t < 10; t++) {
    const a = {
      a: [Q((next() % 5) - 2), Q((next() % 5) - 2), Q((next() % 5) - 2)],
      x: [randOctQ(next, 8, 1), randOctQ(next, 8, 1), randOctQ(next, 8, 1)],
    };
    const X = {
      a: [Q((next() % 5) - 2), Q((next() % 5) - 2), Q((next() % 5) - 2)],
      x: [randOctQ(next, 8, 1), randOctQ(next, 8, 1), randOctQ(next, 8, 1)],
    };
    const detA = freudenthalDetQ(a);
    const detX = freudenthalDetQ(X);
    const detPaX = freudenthalDetQ(h3QuadRep(a, X));
    if (!qEq(detPaX, qMul(qMul(detA, detA), detX))) freudenthalCovOk = false;
  }

  // Exact rational composition of two pure boosts P(A ⊕ e3) ∘ P(B ⊕ e3) in h_3(O):
  // Acts on V_{1/2} as nested linear maps psi -> A(B psi) (not a single Hermitian boost;
  // non-commuting boosts generate the 45-dim Spin_0(9, 1) via Thomas/Wigner rotations).
  let boostCompositionOk = true;
  let nonCommutingBoostWitness = false;
  for (let t = 0; t < 10; t++) {
    const A = { a1: Q(3), a2: Q(3), x: randOctQ(next, 8, 1) }; // positive definite when |x|^2 < 9
    const B = { a1: Q(3), a2: Q(3), x: randOctQ(next, 8, 1) };
    const u = randOctQ(next, 8, 1);
    const v = randOctQ(next, 8, 1);
    const aT = h3FromPeirceQ(A, [octZeroQ(), octZeroQ()], Q1);
    const bT = h3FromPeirceQ(B, [octZeroQ(), octZeroQ()], Q1);
    const Xspin = h3FromPeirceQ({ a1: Q0, a2: Q0, x: octZeroQ() }, [u, v], Q0);
    const Yab = h3ToPeirceQ(h3QuadRep(aT, h3QuadRep(bT, Xspin)));
    const Yba = h3ToPeirceQ(h3QuadRep(bT, h3QuadRep(aT, Xspin)));
    const Bpsi = h2ActSpinorQ(B, [u, v]);
    const ABpsi = h2ActSpinorQ(A, Bpsi);
    if (!octEqQ(Yab.psi[0], ABpsi[0]) || !octEqQ(Yab.psi[1], ABpsi[1])) boostCompositionOk = false;
    if (!octEqQ(Yab.psi[0], Yba.psi[0]) || !octEqQ(Yab.psi[1], Yba.psi[1])) nonCommutingBoostWitness = true;
  }

  // Numerical half-rapidity Spin_0(9, 1) boost check in h_3(O)^+:
  // Take A = cosh(eta/2) I + sinh(eta/2) (n_0 sigma_3 + x_n), where n_0^2 + |x_n|^2 = 1.
  let spin91FloatOk = true;
  for (let t = 0; t < 15; t++) {
    const eta = 0.3 + (next() % 150) / 100;
    const raw9 = Array.from({ length: 9 }, randUnit);
    const nrm = Math.hypot(...raw9) || 1;
    const n9 = raw9.map(v => v / nrm);
    const n0 = n9[0];
    const nOct = n9.slice(1); // 8 coords
    const chH = Math.cosh(0.5 * eta), shH = Math.sinh(0.5 * eta);
    const A = { a1: chH + shH * n0, a2: chH - shH * n0, x: octScaleF(shH, nOct) };

    const u = Array.from({ length: 8 }, randUnit);
    const v = Array.from({ length: 8 }, randUnit);
    // Q(psi) = (t, z, y) where t = (|u|^2 + |v|^2)/2, z = (|u|^2 - |v|^2)/2, y = u v*
    const u2 = octDotF(u, u), v2 = octDotF(v, v);
    const qVec = { t: 0.5 * (u2 + v2), v: [0.5 * (u2 - v2), ...octMulF(u, octConjF(v))] };
    const boostedVec = lorentzBoost(eta, n9, qVec);

    // Spinor action A psi (half-rapidity!):
    const Au = octAddF(octScaleF(A.a1, u), octMulF(A.x, v));
    const Av = octAddF(octMulF(octConjF(A.x), u), octScaleF(A.a2, v));
    const Au2 = octDotF(Au, Au), Av2 = octDotF(Av, Av);
    const qApsi = { t: 0.5 * (Au2 + Av2), v: [0.5 * (Au2 - Av2), ...octMulF(Au, octConjF(Av))] };

    const err = Math.max(Math.abs(boostedVec.t - qApsi.t), ...boostedVec.v.map((vi, i) => Math.abs(vi - qApsi.v[i])));
    if (err > 1e-11) spin91FloatOk = false;
  }

  return {
    ok: jSpinBoostOk && mutatedRapidityRejected && squareConeHasNoBoosts &&
      exactSpinLiftAndMoufangOk && middleMoufangDirectOk && sedenionBreaksMiddleMoufang &&
      freudenthalCovOk && boostCompositionOk && nonCommutingBoostWitness && spin91FloatOk,
    jSpinBoostOk,
    mutatedRapidityRejected,
    dimAutSquareCone,
    squareConeHasNoBoosts,
    exactSpinLiftAndMoufangOk,
    middleMoufangDirectOk,
    sedenionBreaksMiddleMoufang,
    freudenthalCovOk,
    boostCompositionOk,
    nonCommutingBoostWitness,
    spin91FloatOk,
  };
}

// ---------------------------------------------------------------------------
// Check 3: Theorem 3 — Freudenthal X^# = 0 is Baez–Huerta's d = 3,4,6,10
//          supersymmetry triple & 3-psi's rule, vs. S_16 and split O_s
// ---------------------------------------------------------------------------

export function checkFreudenthalPureStateIsBaezHuertaFierz() {
  const next = makeRng(20261215);
  let peirceBlockIdentityOk = true;
  let pureStateAnd3PsiOk = true;
  let perturbedMutationRejected = true;

  for (const dim of [1, 2, 4, 8]) {
    for (let t = 0; t < 20; t++) {
      // 1. General Peirce block decomposition of X^#
      const A = {
        a1: Q((next() % 5) - 2),
        a2: Q((next() % 5) - 2),
        x: randOctQ(next, dim, 2),
      };
      const u = randOctQ(next, dim, 2);
      const v = randOctQ(next, dim, 2);
      const gamma = Q((next() % 5) - 2);
      const X = h3FromPeirceQ(A, [u, v], gamma);
      const sharp = h3ToPeirceQ(h3SharpQ(X));

      const Atilde = h2TildeQ(A);
      const Qtilde = h2TildeQ(spinorSquareQ(u, v));
      const expV1 = {
        a1: qSub(qMul(gamma, Atilde.a1), Qtilde.a1),
        a2: qSub(qMul(gamma, Atilde.a2), Qtilde.a2),
        x: octSubQ(octScaleQ(gamma, Atilde.x), Qtilde.x),
      };
      const [tAu, tAv] = h2ActSpinorQ(Atilde, [u, v]);
      const expSpin = [octScaleQ(Q(-1), tAu), octScaleQ(Q(-1), tAv)];
      const expV0 = h2DetQ(A);

      if (
        !h2EqQ(sharp.A, expV1) ||
        !octEqQ(sharp.psi[0], expSpin[0]) ||
        !octEqQ(sharp.psi[1], expSpin[1]) ||
        !qEq(sharp.gamma, expV0)
      ) {
        peirceBlockIdentityOk = false;
      }

      // 2. Rank-1 pure state X_psi with gamma = 1, A = psi psi^dag
      const Qpsi = spinorSquareQ(u, v);
      const Xpsi = h3FromPeirceQ(Qpsi, [u, v], Q1);
      const sharpPsi = h3SharpQ(Xpsi);
      // Verify -tilde(psi psi^dag) psi = ([u, v*, v], [v, u*, u])^T = (0, 0)
      const [f1, f2] = h2ActSpinorQ(h2TildeQ(Qpsi), [u, v]);
      const negF1 = octScaleQ(Q(-1), f1);
      const negF2 = octScaleQ(Q(-1), f2);
      const a1 = octAssocQ(u, octConjQ(v), v);
      const a2 = octAssocQ(v, octConjQ(u), u);
      if (
        !h3IsZeroQ(sharpPsi) ||
        !octEqQ(negF1, a1) || !octEqQ(negF2, a2) ||
        !octIsZeroQ(a1) || !octIsZeroQ(a2)
      ) {
        pureStateAnd3PsiOk = false;
      }
    }

    // Known-bad mutation: perturb A = psi psi^dag -> A + e_1 with nonzero u, v
    const uMut = octBasisQ(0);
    const vMut = octBasisQ(dim > 1 ? dim - 1 : 0);
    const Qmut = spinorSquareQ(uMut, vMut);
    const badA = { a1: qAdd(Qmut.a1, Q1), a2: Qmut.a2, x: Qmut.x };
    const badSharp = h3SharpQ(h3FromPeirceQ(badA, [uMut, vMut], Q1));
    if (h3IsZeroQ(badSharp)) perturbedMutationRejected = false;
  }

  // 3. Polarized symmetric trilinear Baez–Huerta Thm. 11 3-psi's rule on (O^2)^3 over exact Q:
  //    gamma(psi1, psi2)~ psi3 + gamma(psi2, psi3)~ psi1 + gamma(psi3, psi1)~ psi2 = 0
  //    where gamma(psiA, psiB) = (1/2)(psiA psiB^dag + psiB psiA^dag) ∈ h_2(O).
  const polarizedBracketQ = (pA, pB) => {
    const [uA, vA] = pA, [uB, vB] = pB;
    return {
      a1: octDotQ(uA, uB), // (1/2)(uA uB* + uB uA*) = Re(uA uB*) = <uA, uB>
      a2: octDotQ(vA, vB),
      x: octScaleQ(QHALF, octAddQ(octMulQ(uA, octConjQ(vB)), octMulQ(uB, octConjQ(vA)))),
    };
  };
  let polarized3PsiOk = true;
  for (let t = 0; t < 20; t++) {
    const p1 = [randOctQ(next, 8, 2), randOctQ(next, 8, 2)];
    const p2 = [randOctQ(next, 8, 2), randOctQ(next, 8, 2)];
    const p3 = [randOctQ(next, 8, 2), randOctQ(next, 8, 2)];
    const t1 = h2ActSpinorQ(h2TildeQ(polarizedBracketQ(p1, p2)), p3);
    const t2 = h2ActSpinorQ(h2TildeQ(polarizedBracketQ(p2, p3)), p1);
    const t3 = h2ActSpinorQ(h2TildeQ(polarizedBracketQ(p3, p1)), p2);
    const s0 = octAddQ(octAddQ(t1[0], t2[0]), t3[0]);
    const s1 = octAddQ(octAddQ(t1[1], t2[1]), t3[1]);
    if (!octIsZeroQ(s0) || !octIsZeroQ(s1)) polarized3PsiOk = false;
  }

  // 4. Hyperplane at infinity gamma = 0 boundary:
  //    In h_3(O), gamma = 0 & X^# = 0 => psi psi^dag = 0 => psi = 0 and det(A) = 0 (O P^1 ⊂ O P^2);
  //    in split h_3(O_s), nonzero isotropic u = e_0 + e_4, v = 0 yields X != 0, psi != 0, psi psi^dag = 0, X^# = 0 at gamma = 0!
  const Ainf = spinorSquareQ(octBasisQ(1), octBasisQ(5));
  const XinfOct = h3FromPeirceQ(Ainf, [octZeroQ(), octZeroQ()], Q0);
  const uIsoInf = octAddQ(octBasisQ(0), octBasisQ(4)); // N_{O_s}(uIsoInf) = 0
  const XinfSplit = { a: [Q0, Q0, Q0], x: [octZeroQ(), osConjQ(uIsoInf), octZeroQ()] };
  const gammaZeroBoundaryOk =
    h3IsZeroQ(h3SharpQ(XinfOct)) &&
    !h3IsZeroQ(XinfSplit) &&
    h3IsZeroQ(h3SplitSharpQ(XinfSplit));

  // False control 1: Sedenions S_16 break BOTH blocks (and independently break 3-psi's rule!)
  // Witness A (zero divisor): u = e_1 + e_10, v = -e_4 + e_15
  //   det(psi psi^dag) = 4 != 0 AND |[u, v*, v]|^2 = 8 != 0
  const uS1 = sedAddQ(sedBasisQ(1), sedBasisQ(10));
  const vS1 = sedSubQ(sedBasisQ(15), sedBasisQ(4));
  const detS1 = qSub(qMul(sedNorm2Q(uS1), sedNorm2Q(vS1)), sedNorm2Q(sedMulQ(uS1, sedConjQ(vS1))));
  const fierzS1 = sedAssocQ(uS1, sedConjQ(vS1), vS1);
  // Witness B (null det, yet breaks 3-psi's rule!): u = e_1 + e_2, v = e_15 + e_1
  const uS2 = sedAddQ(sedBasisQ(1), sedBasisQ(2));
  const vS2 = sedAddQ(sedBasisQ(15), sedBasisQ(1));
  const detS2 = qSub(qMul(sedNorm2Q(uS2), sedNorm2Q(vS2)), sedNorm2Q(sedMulQ(uS2, sedConjQ(vS2))));
  const fierzS2 = sedAssocQ(uS2, sedConjQ(vS2), vS2);
  const sedenionBreaksFierz =
    qEq(detS1, Q(4)) && qEq(sedNorm2Q(fierzS1), Q(8)) &&
    qIsZero(detS2) && qEq(sedNorm2Q(fierzS2), Q(4));

  // False control 2: Split octonions O_s satisfy X_psi^# = 0 identically (alternative + composition),
  // yet admit negative-trace and nonzero nilpotent (tr = 0, X^2 = 0, X^# = 0) witnesses!
  let splitSatisfiesSharpZero = true;
  for (let t = 0; t < 20; t++) {
    const u = randOctQ(next, 8, 2);
    const v = randOctQ(next, 8, 2);
    const Qos = { a1: osNormQ(u), a2: osNormQ(v), x: osMulQ(u, osConjQ(v)) };
    const Xos = { a: [Qos.a1, Qos.a2, Q1], x: [v, osConjQ(u), Qos.x] };
    if (!h3IsZeroQ(h3SplitSharpQ(Xos))) splitSatisfiesSharpZero = false;
  }
  // Isotropic nilpotent in h_3(O_s): take u = e_4 (N(u) = -1), v = 0 => X = diag(-1, 0, 1) + E_{13}(e_4)
  // Check: tr(X) = -1 + 0 + 1 = 0, X^# = 0, AND X^2 = 0 while X != 0!
  const uNil = octBasisQ(4); // N_Os(e_4) = -1
  const Xnil = { a: [Q(-1), Q0, Q1], x: [octZeroQ(), osConjQ(uNil), octZeroQ()] };
  const splitNilpotentWitness =
    !h3IsZeroQ(Xnil) &&
    qIsZero(h3TraceQ(Xnil)) &&
    h3IsZeroQ(h3SplitSharpQ(Xnil)) &&
    h3IsZeroQ(h3SplitMulQ(Xnil, Xnil));

  return {
    ok: peirceBlockIdentityOk && pureStateAnd3PsiOk && perturbedMutationRejected &&
      polarized3PsiOk && gammaZeroBoundaryOk &&
      sedenionBreaksFierz && splitSatisfiesSharpZero && splitNilpotentWitness,
    peirceBlockIdentityOk,
    pureStateAnd3PsiOk,
    perturbedMutationRejected,
    polarized3PsiOk,
    gammaZeroBoundaryOk,
    sedenionBreaksFierz,
    splitSatisfiesSharpZero,
    splitNilpotentWitness,
  };
}

// ---------------------------------------------------------------------------
// Check 4: Theorem 4 — Direct OP-23 bridge (Harvey–Lawson associator <=> Glennie G_8)
// ---------------------------------------------------------------------------

// Minimal exact 10-variable sparse polynomial ring over Q:
// variables 0..9 = [u0, u1, v0, v1, v2, w0, w1, w2, w3, w4]
const PZERO = new Map();
const pConst = (n, d = 1n) => (n === 0n ? PZERO : new Map([['0000000000', Q(n, d)]]));
const pVar = idx => {
  const a = Array(10).fill('0');
  a[idx] = '1';
  return new Map([[a.join(''), Q1]]);
};
function pAdd(A, B, sign = 1n) {
  const R = new Map(A);
  for (const [k, [n, d]] of B) {
    const c = sign === 1n ? [n, d] : [-n, d];
    if (R.has(k)) {
      const s = qAdd(R.get(k), c);
      if (s[0] === 0n) R.delete(k); else R.set(k, s);
    } else {
      R.set(k, c);
    }
  }
  return R;
}
function pScale(c, A) {
  if (c[0] === 0n || A.size === 0) return PZERO;
  const R = new Map();
  for (const [k, v] of A) R.set(k, qMul(c, v));
  return R;
}
function pMul(A, B) {
  if (A.size === 0 || B.size === 0) return PZERO;
  const R = new Map();
  for (const [ka, va] of A) {
    for (const [kb, vb] of B) {
      let k = '';
      for (let i = 0; i < 10; i++) {
        const deg = (ka.charCodeAt(i) - 48) + (kb.charCodeAt(i) - 48);
        if (deg >= 10) throw new RangeError(`pMul exponent overflow at var ${i}: ${deg}`);
        k += String(deg);
      }
      const prod = qMul(va, vb);
      if (R.has(k)) {
        const s = qAdd(R.get(k), prod);
        if (s[0] === 0n) R.delete(k); else R.set(k, s);
      } else {
        R.set(k, prod);
      }
    }
  }
  return R;
}
function pEq(A, B) {
  if (A.size !== B.size) return false;
  for (const [k, v] of A) {
    if (!B.has(k) || !qEq(v, B.get(k))) return false;
  }
  return true;
}

const poZero = () => Array(8).fill(PZERO);
const poAdd = (x, y) => x.map((v, i) => pAdd(v, y[i], 1n));
const poScale = (c, x) => x.map(v => pScale(c, v));
const poScaleP = (p, x) => x.map(v => pMul(p, v));
const poConj = x => x.map((v, i) => (i === 0 ? v : pScale([-1n, 1n], v)));
const poDot = (x, y) => x.reduce((s, v, i) => pAdd(s, pMul(v, y[i])), PZERO);
function poMul(x, y) {
  const r = poZero();
  for (let i = 0; i < 8; i++) {
    if (x[i].size === 0) continue;
    for (let j = 0; j < 8; j++) {
      if (y[j].size === 0) continue;
      const [s, k] = OCT_TABLE[i][j];
      r[k] = pAdd(r[k], pMul(x[i], y[j]), BigInt(s));
    }
  }
  return r;
}

const ph3Add = (A, B) => ({ a: A.a.map((v, i) => pAdd(v, B.a[i], 1n)), x: A.x.map((v, i) => poAdd(v, B.x[i])) });
const ph3Sub = (A, B) => ({
  a: A.a.map((v, i) => pAdd(v, B.a[i], -1n)),
  x: A.x.map((v, i) => v.map((u, k) => pAdd(u, B.x[i][k], -1n))),
});
const ph3Scale = (c, A) => ({ a: A.a.map(v => pScale(c, v)), x: A.x.map(v => poScale(c, v)) });
function ph3Mul(A, B) {
  const [a1, a2, a3] = A.a, [x1, x2, x3] = A.x;
  const [b1, b2, b3] = B.a, [y1, y2, y3] = B.x;
  const d1 = poDot(x1, y1), d2 = poDot(x2, y2), d3 = poDot(x3, y3);
  const c1 = pAdd(pAdd(pMul(a1, b1), d3), d2);
  const c2 = pAdd(pAdd(pMul(a2, b2), d3), d1);
  const c3 = pAdd(pAdd(pMul(a3, b3), d2), d1);
  const z1 = poAdd(
    poAdd(poScaleP(pScale(QHALF, pAdd(a2, a3)), y1), poScaleP(pScale(QHALF, pAdd(b2, b3)), x1)),
    poScale(QHALF, poAdd(poConj(poMul(x2, y3)), poConj(poMul(y2, x3)))),
  );
  const z2 = poAdd(
    poAdd(poScaleP(pScale(QHALF, pAdd(a3, a1)), y2), poScaleP(pScale(QHALF, pAdd(b3, b1)), x2)),
    poScale(QHALF, poAdd(poConj(poMul(x3, y1)), poConj(poMul(y3, x1)))),
  );
  const z3 = poAdd(
    poAdd(poScaleP(pScale(QHALF, pAdd(a1, a2)), y3), poScaleP(pScale(QHALF, pAdd(b1, b2)), x3)),
    poScale(QHALF, poAdd(poConj(poMul(x1, y2)), poConj(poMul(y1, x2)))),
  );
  return { a: [c1, c2, c3], x: [z1, z2, z3] };
}
const ph3P = (x, y) => ph3Sub(ph3Scale(Q2, ph3Mul(x, ph3Mul(x, y))), ph3Mul(ph3Mul(x, x), y));
const ph3Triple = (x, y, z) =>
  ph3Scale(Q2, ph3Sub(ph3Add(ph3Mul(x, ph3Mul(y, z)), ph3Mul(ph3Mul(x, y), z)), ph3Mul(ph3Mul(x, z), y)));
const ph3H8 = (x, y, z) => {
  const xy = ph3Mul(x, y);
  return ph3Sub(ph3Triple(ph3P(x, ph3P(y, z)), z, xy), ph3P(x, ph3P(y, ph3P(z, xy))));
};
const ph3G8 = (x, y, z) => ph3Sub(ph3H8(x, y, z), ph3H8(y, x, z));

function gammaTemplateQ(u, v, w) {
  return [
    { a: [Q0, Q0, Q0], x: [u, octZeroQ(), octBasisQ(0)] },
    { a: [Q0, Q1, Q0], x: [octZeroQ(), v, w] },
    { a: [Q0, Q0, Q0], x: [w, u, v] },
  ];
}

export function checkHarveyLawsonToGlennieBridge() {
  // 1. Exact symbolic polynomial proof over Q[u0, u1, v0, v1, v2, w0, w1, w2, w3, w4]
  //    By G_2-equivariance, every (u, v, w) ∈ O^3 rotates to this 10-variable slice.
  const uSym = [pVar(0), pVar(1), PZERO, PZERO, PZERO, PZERO, PZERO, PZERO];
  const vSym = [pVar(2), pVar(3), pVar(4), PZERO, PZERO, PZERO, PZERO, PZERO];
  const wSym = [pVar(5), pVar(6), pVar(7), pVar(8), pVar(9), PZERO, PZERO, PZERO];
  const oneSym = [pConst(1n), PZERO, PZERO, PZERO, PZERO, PZERO, PZERO, PZERO];
  const Xsym = { a: [PZERO, PZERO, PZERO], x: [uSym, poZero(), oneSym] };
  const Ysym = { a: [PZERO, pConst(1n), PZERO], x: [poZero(), vSym, wSym] };
  const Zsym = { a: [PZERO, PZERO, PZERO], x: [wSym, uSym, vSym] };
  const gSym = ph3G8(Xsym, Ysym, Zsym);

  // [u, v, w] = 2 u1 v2 w4 e_7 => |[u, v, w]|^2 = 4 u1^2 v2^2 w4^2 (exponent key "0200200002")
  const expDiag0 = new Map([['0200200002', Q(-2)]]);
  const expDiag1 = new Map([['1200200002', Q(4)]]);
  const expDiag2 = new Map([['0200200002', Q(2)], ['1200200002', Q(-4)]]);
  const symbolicIdentityExact =
    pEq(gSym.a[0], expDiag0) &&
    pEq(gSym.a[1], expDiag1) &&
    pEq(gSym.a[2], expDiag2);

  // 2. All 35 coordinate 3-planes of Im(O) over exact Q: exact 7/28 Harvey–Lawson split
  const fanoSet = new Set(FANO.map(t => [...t].sort((a, b) => a - b).join(',')));
  let assocZero = 0, assocNonZero = 0, nonAssocZero = 0, nonAssocNonZero = 0;
  for (let i = 1; i <= 7; i++) {
    for (let j = i + 1; j <= 7; j++) {
      for (let k = j + 1; k <= 7; k++) {
        const isFano = fanoSet.has(`${i},${j},${k}`);
        const [X, Y, Z] = gammaTemplateQ(octBasisQ(i), octBasisQ(j), octBasisQ(k));
        const g = glennieG8Q(X, Y, Z);
        const isZero = h3IsZeroQ(g);
        if (isFano) {
          if (isZero) assocZero++; else assocNonZero++;
        } else {
          if (!isZero && qEq(g.a[0], Q(-2)) && qIsZero(g.a[1]) && qEq(g.a[2], Q(2))) {
            nonAssocNonZero++;
          } else {
            nonAssocZero++;
          }
        }
      }
    }
  }
  const all35PlanesSplit7to28 =
    assocZero === 7 && assocNonZero === 0 && nonAssocZero === 0 && nonAssocNonZero === 28;

  // 3. Generic dense checks inside all 7 Fano quaternionic subalgebras h_3(H') => G_8 === 0
  //    AND mutation check: changing G_8 = H_8(x,y,z) - H_8(y,x,z) to + breaks vanishing on h_3(H')!
  const next = makeRng(20261216);
  let denseQuaternionicZero = true;
  let mutatedSignRejected = false;
  for (const line of FANO) {
    const idxs = [0, ...line];
    const randH = () => {
      const r = octZeroQ();
      for (const id of idxs) r[id] = Q((next() % 5) - 2);
      return r;
    };
    const mkH = () => ({
      a: [Q((next() % 5) - 2), Q((next() % 5) - 2), Q((next() % 5) - 2)],
      x: [randH(), randH(), randH()],
    });
    for (let t = 0; t < 3; t++) {
      const X = mkH(), Y = mkH(), Z = mkH();
      if (!h3IsZeroQ(glennieG8Q(X, Y, Z))) denseQuaternionicZero = false;
      if (!mutatedSignRejected && !h3IsZeroQ(glennieG8Q(X, Y, Z, +1))) mutatedSignRejected = true;
    }
  }

  // 4. Exact Pythagorean Harvey–Lawson calibration tilt over Q:
  //    u = e_1, v = e_2, w(t) = ((1-t^2)/(1+t^2)) e_3 + (2t/(1+t^2)) e_4
  //    has phi(u,v,w) = (1-t^2)/(1+t^2), so G_8(Gamma(u,v,w))_{11} = -2(1 - phi^2) = -2 sin^2(theta)
  let pythagoreanTiltOk = true;
  for (let t = 0; t <= 6; t++) {
    const numC = 1 - t * t, numS = 2 * t, den = 1 + t * t;
    const c = Q(numC, den), s = Q(numS, den);
    const u = octBasisQ(1), v = octBasisQ(2);
    const w = octAddQ(octScaleQ(c, octBasisQ(3)), octScaleQ(s, octBasisQ(4)));
    // phi(u, v, w) = <u v, w> = <e_3, w> = c
    const phiVal = octDotQ(octMulQ(u, v), w);
    const [X, Y, Z] = gammaTemplateQ(u, v, w);
    const g = glennieG8Q(X, Y, Z);
    const expected = qMul(Q(-2), qSub(Q1, qMul(phiVal, phiVal)));
    if (!qEq(phiVal, c) || !qEq(g.a[0], expected) || !qIsZero(g.a[1]) || !qEq(g.a[2], qNeg(expected))) {
      pythagoreanTiltOk = false;
    }
  }

  // 5. Direct exact-Q spot-check on dense 8-component triples (u, v, w) ∈ O^3 and O_s^3
  //    (nonzero real parts and all 7 imaginary components) independently confirming the G_2-reduced identity!
  let dense8CompOctOk = true;
  let dense8CompSplitOk = true;
  for (let t = 0; t < 10; t++) {
    const u = randOctQ(next, 8, 2);
    const v = randOctQ(next, 8, 2);
    const w = randOctQ(next, 8, 2);
    u[0] = Q(1 + (t % 3)); // force nonzero real part Re(u)
    const [X, Y, Z] = gammaTemplateQ(u, v, w);
    const g = glennieG8Q(X, Y, Z);
    const norm2Assoc = octNorm2Q(octAssocQ(u, v, w));
    const exp0 = qMul(Q(-1, 2), norm2Assoc);
    const exp1 = qMul(u[0], norm2Assoc);
    const exp2 = qMul(qSub(QHALF, u[0]), norm2Assoc);
    if (!qEq(g.a[0], exp0) || !qEq(g.a[1], exp1) || !qEq(g.a[2], exp2)) dense8CompOctOk = false;
  }
  for (let t = 0; t < 6; t++) {
    const u = randOctQ(next, 8, 2);
    const v = randOctQ(next, 8, 2);
    const w = randOctQ(next, 8, 2);
    u[0] = Q(1 + (t % 3));
    const [X, Y, Z] = gammaTemplateQ(u, v, w);
    const g = glennieG8SplitQ(X, Y, Z);
    const assocS = octSubQ(osMulQ(osMulQ(u, v), w), osMulQ(u, osMulQ(v, w)));
    const normS = osNormQ(assocS);
    const exp0 = qMul(Q(-1, 2), normS);
    const exp1 = qMul(u[0], normS);
    const exp2 = qMul(qSub(QHALF, u[0]), normS);
    if (!qEq(g.a[0], exp0) || !qEq(g.a[1], exp1) || !qEq(g.a[2], exp2)) dense8CompSplitOk = false;
  }

  // 6. False control: Split octonions h_3(O_s) ALSO break G_8 (with sign flip +2 = -1/2 N_Os([e1,e2,e4]))
  const [Xs, Ys, Zs] = gammaTemplateQ(octBasisQ(1), octBasisQ(2), octBasisQ(4));
  const assocSplit = octSubQ(osMulQ(osMulQ(octBasisQ(1), octBasisQ(2)), octBasisQ(4)), osMulQ(octBasisQ(1), osMulQ(octBasisQ(2), octBasisQ(4))));
  const nSplitAssoc = osNormQ(assocSplit);
  const gSplit = glennieG8SplitQ(Xs, Ys, Zs);
  const splitBreaksG8 =
    qEq(nSplitAssoc, Q(-4)) &&
    qEq(gSplit.a[0], Q(2)) && qIsZero(gSplit.a[1]) && qEq(gSplit.a[2], Q(-2));

  return {
    ok: symbolicIdentityExact && all35PlanesSplit7to28 && denseQuaternionicZero &&
      mutatedSignRejected && pythagoreanTiltOk && dense8CompOctOk && dense8CompSplitOk && splitBreaksG8,
    symbolicIdentityExact,
    all35PlanesSplit7to28,
    denseQuaternionicZero,
    mutatedSignRejected,
    pythagoreanTiltOk,
    dense8CompOctOk,
    dense8CompSplitOk,
    splitBreaksG8,
  };
}
